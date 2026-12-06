-- Prompts 3–6: booking create, dispatch, lifecycle, admin assign.
-- Run after 20261020_marketplace_prompt2_auth.sql.

create or replace function public.booking_reference()
returns text language plpgsql as $$
begin
  return 'BB-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6));
end;
$$;

create or replace function public.dispatch_booking(p_booking_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_booking public.bookings%rowtype;
  v_radius numeric := 8;
  v_batch int := 4;
  v_timeout int := 45;
  v_max int := 3;
  v_count int := 0;
  r record;
begin
  select value::numeric into v_radius from marketplace_settings where key = 'dispatch_radius_km';
  select value::int into v_batch from marketplace_settings where key = 'offer_batch_size';
  select value::int into v_timeout from marketplace_settings where key = 'offer_timeout_seconds';
  select value::int into v_max from marketplace_settings where key = 'max_dispatch_attempts';

  select * into v_booking from bookings where id = p_booking_id for update;
  if not found then raise exception 'BOOKING_NOT_FOUND'; end if;
  if v_booking.status not in ('REQUESTED', 'SEARCHING', 'OFFERED', 'NO_ELECTRICIAN_FOUND') then
    return;
  end if;

  update booking_offers
  set status = 'EXPIRED', responded_at = now()
  where booking_id = p_booking_id and status = 'PENDING' and expires_at <= now();

  if exists (select 1 from booking_assignments where booking_id = p_booking_id and status = 'ACTIVE') then
    return;
  end if;

  if v_booking.dispatch_attempt >= v_max then
    update bookings set status = 'NO_ELECTRICIAN_FOUND', updated_at = now() where id = p_booking_id;
    insert into booking_status_history (booking_id, from_status, to_status, actor_role)
    values (p_booking_id, v_booking.status, 'NO_ELECTRICIAN_FOUND', 'system');
    return;
  end if;

  update bookings set dispatch_attempt = dispatch_attempt + 1, status = 'SEARCHING', updated_at = now()
  where id = p_booking_id;

  for r in
    select e.id
    from electricians e
    where e.verification_status = 'VERIFIED'
      and e.active
      and e.availability_status = 'ONLINE'
      and e.current_job_id is null
      and not exists (
        select 1 from booking_offers o
        where o.booking_id = p_booking_id and o.electrician_id = e.id and o.status = 'PENDING'
      )
    limit v_batch
  loop
    insert into booking_offers (booking_id, electrician_id, expires_at)
    values (p_booking_id, r.id, now() + make_interval(secs => v_timeout));
    v_count := v_count + 1;
  end loop;

  if v_count = 0 then
    if (select dispatch_attempt from bookings where id = p_booking_id) >= v_max then
      update bookings set status = 'NO_ELECTRICIAN_FOUND', updated_at = now() where id = p_booking_id;
    end if;
  else
    update bookings set status = 'OFFERED', updated_at = now() where id = p_booking_id;
  end if;
end;
$$;

create or replace function public.create_booking(
  p_service_slug text,
  p_issue_text text,
  p_timing text,
  p_scheduled_for timestamptz,
  p_city text,
  p_locality text,
  p_pincode text,
  p_landmark text,
  p_address_text text,
  p_latitude double precision,
  p_longitude double precision,
  p_customer_name text,
  p_customer_mobile text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_customer_id uuid;
  v_booking public.bookings%rowtype;
  v_ref text;
begin
  if p_timing not in ('NOW', 'SCHEDULED') then raise exception 'INVALID_STATUS'; end if;
  if p_timing = 'SCHEDULED' and (p_scheduled_for is null or p_scheduled_for <= now()) then
    raise exception 'SCHEDULED_TIME_INVALID';
  end if;
  if auth.uid() is not null then
    select id into v_customer_id from customers where user_id = auth.uid();
    if v_customer_id is null then
      insert into customers (user_id, full_name, phone)
      values (auth.uid(), p_customer_name, p_customer_mobile)
      returning id into v_customer_id;
    end if;
  end if;

  v_ref := public.booking_reference();
  insert into bookings (
    reference, customer_id, service_slug, issue_text, timing, scheduled_for,
    locality, city, pincode, landmark, address_text, latitude, longitude,
    customer_name, customer_mobile, status
  ) values (
    v_ref, v_customer_id, p_service_slug, p_issue_text, p_timing, p_scheduled_for,
    p_locality, p_city, p_pincode, p_landmark, p_address_text, p_latitude, p_longitude,
    p_customer_name, p_customer_mobile, case when p_timing = 'NOW' then 'SEARCHING' else 'REQUESTED' end
  ) returning * into v_booking;

  insert into booking_status_history (booking_id, to_status, actor_role)
  values (v_booking.id, v_booking.status, 'customer');

  if p_timing = 'NOW' then
    perform public.dispatch_booking(v_booking.id);
    select * into v_booking from bookings where id = v_booking.id;
  end if;

  return jsonb_build_object('booking', to_jsonb(v_booking));
end;
$$;

create or replace function public.get_booking_view(p_reference text, p_mobile text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_booking public.bookings%rowtype;
  v_elec jsonb;
  v_assigned boolean := false;
  v_offered boolean := false;
  v_owner boolean := false;
  v_payload jsonb;
begin
  select * into v_booking from bookings where reference = p_reference;
  if not found then raise exception 'BOOKING_NOT_FOUND'; end if;

  v_owner := (
    (auth.uid() is null and p_mobile is not null and v_booking.customer_mobile is not distinct from p_mobile)
    or (v_booking.customer_id is not null and v_booking.customer_id = public.current_customer_id())
  );
  v_assigned := exists (
    select 1 from booking_assignments
    where booking_id = v_booking.id
      and electrician_id = public.current_electrician_id()
      and status = 'ACTIVE'
  );
  v_offered := exists (
    select 1 from booking_offers
    where booking_id = v_booking.id
      and electrician_id = public.current_electrician_id()
      and status = 'PENDING'
  );

  if not (public.is_admin() or v_owner or v_assigned or v_offered) then
    raise exception 'NOT_AUTHORIZED';
  end if;

  select jsonb_build_object(
    'display_name', e.display_name,
    'profile_photo', e.profile_photo,
    'average_rating', e.average_rating,
    'completed_jobs_count', e.completed_jobs_count
  ) into v_elec
  from booking_assignments a
  join electricians e on e.id = a.electrician_id
  where a.booking_id = v_booking.id and a.status = 'ACTIVE'
  limit 1;

  v_payload := to_jsonb(v_booking);
  if v_offered and not v_assigned and not v_owner and not public.is_admin() then
    v_payload := v_payload
      - 'address_text' - 'landmark' - 'pincode'
      - 'customer_name' - 'customer_mobile'
      - 'latitude' - 'longitude';
    v_elec := null;
  end if;

  return jsonb_build_object('booking', v_payload, 'electrician', v_elec);
end;
$$;

create or replace function public.decline_booking_offer(p_offer_id uuid, p_reason text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_eid uuid := public.current_electrician_id();
  v_offer public.booking_offers%rowtype;
begin
  if v_eid is null then raise exception 'NOT_ELECTRICIAN'; end if;
  select * into v_offer from booking_offers where id = p_offer_id and electrician_id = v_eid for update;
  if not found or v_offer.status <> 'PENDING' then raise exception 'OFFER_NOT_PENDING'; end if;
  update booking_offers set status = 'DECLINED', responded_at = now(), decline_reason = p_reason where id = p_offer_id;
  if not exists (select 1 from booking_offers where booking_id = v_offer.booking_id and status = 'PENDING') then
    perform public.dispatch_booking(v_offer.booking_id);
  end if;
end;
$$;

create or replace function public.advance_booking_status(p_booking_id uuid, p_to_status text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_eid uuid := public.current_electrician_id();
  v_booking public.bookings%rowtype;
begin
  if v_eid is null then raise exception 'NOT_ELECTRICIAN'; end if;
  select * into v_booking from bookings where id = p_booking_id for update;
  if not exists (
    select 1 from booking_assignments
    where booking_id = p_booking_id and electrician_id = v_eid and status = 'ACTIVE'
  ) then raise exception 'NOT_AUTHORIZED'; end if;

  if (v_booking.status, p_to_status) not in (
    ('ASSIGNED', 'ELECTRICIAN_ON_THE_WAY'),
    ('ELECTRICIAN_ON_THE_WAY', 'ARRIVED'),
    ('ARRIVED', 'INSPECTION'),
    ('INSPECTION', 'WORK_IN_PROGRESS'),
    ('QUOTE_APPROVED', 'WORK_IN_PROGRESS'),
    ('WORK_IN_PROGRESS', 'COMPLETED')
  ) then raise exception 'INVALID_STATUS'; end if;

  update bookings set status = p_to_status, updated_at = now() where id = p_booking_id;
  insert into booking_status_history (booking_id, from_status, to_status, actor_role, actor_id)
  values (p_booking_id, v_booking.status, p_to_status, 'electrician', v_eid);

  if p_to_status = 'COMPLETED' then
    update booking_assignments set status = 'COMPLETED', released_at = now()
    where booking_id = p_booking_id and status = 'ACTIVE';
    update electricians
    set availability_status = 'ONLINE', current_job_id = null, completed_jobs_count = completed_jobs_count + 1, updated_at = now()
    where id = v_eid;
  end if;
  select * into v_booking from bookings where id = p_booking_id;
  return jsonb_build_object('booking', to_jsonb(v_booking));
end;
$$;

create or replace function public.create_quote(
  p_booking_id uuid,
  p_labour_amount numeric,
  p_material_amount numeric,
  p_fees_amount numeric,
  p_discount_amount numeric,
  p_notes text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_eid uuid := public.current_electrician_id();
  v_ver int;
begin
  if v_eid is null then raise exception 'NOT_ELECTRICIAN'; end if;
  if not exists (
    select 1 from booking_assignments
    where booking_id = p_booking_id and electrician_id = v_eid and status = 'ACTIVE'
  ) then raise exception 'NOT_AUTHORIZED'; end if;
  update quotes set status = 'SUPERSEDED' where booking_id = p_booking_id and status = 'PENDING';
  select coalesce(max(version), 0) + 1 into v_ver from quotes where booking_id = p_booking_id;
  insert into quotes (booking_id, version, labour_amount, material_amount, fees_amount, discount_amount, total_amount, notes)
  values (
    p_booking_id, v_ver, p_labour_amount, p_material_amount, p_fees_amount, p_discount_amount,
    p_labour_amount + p_material_amount + coalesce(p_fees_amount,0) - coalesce(p_discount_amount,0), p_notes
  );
  update bookings set status = 'QUOTE_PENDING', updated_at = now() where id = p_booking_id;
  return public.get_booking_view((select reference from bookings where id = p_booking_id), null);
end;
$$;

drop function if exists public.approve_quote(uuid);
create or replace function public.approve_quote(p_quote_id uuid, p_mobile text default null)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_quote public.quotes%rowtype;
  v_booking public.bookings%rowtype;
begin
  select * into v_quote from quotes where id = p_quote_id for update;
  if not found or v_quote.status <> 'PENDING' then raise exception 'QUOTE_NOT_PENDING'; end if;
  select * into v_booking from bookings where id = v_quote.booking_id;
  if not (
    public.is_admin()
    or (v_booking.customer_id is not null and v_booking.customer_id = public.current_customer_id())
    or (p_mobile is not null and v_booking.customer_mobile is not distinct from p_mobile)
  ) then raise exception 'NOT_AUTHORIZED'; end if;
  update quotes set status = 'APPROVED' where id = p_quote_id;
  update bookings set status = 'QUOTE_APPROVED', updated_at = now() where id = v_quote.booking_id;
  return public.get_booking_view(v_booking.reference, p_mobile);
end;
$$;

drop function if exists public.cancel_booking(uuid, text);
create or replace function public.cancel_booking(p_booking_id uuid, p_reason text, p_mobile text default null)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_booking public.bookings%rowtype;
begin
  select * into v_booking from bookings where id = p_booking_id for update;
  if not found then raise exception 'BOOKING_NOT_FOUND'; end if;
  if not (
    public.is_admin()
    or (v_booking.customer_id is not null and v_booking.customer_id = public.current_customer_id())
    or (p_mobile is not null and v_booking.customer_mobile is not distinct from p_mobile)
  ) then raise exception 'NOT_AUTHORIZED'; end if;
  if v_booking.status in ('COMPLETED', 'CANCELLED') then raise exception 'BOOKING_CLOSED'; end if;
  update booking_offers set status = 'CANCELLED', responded_at = now()
  where booking_id = p_booking_id and status = 'PENDING';
  update booking_assignments set status = 'CANCELLED', released_at = now()
  where booking_id = p_booking_id and status = 'ACTIVE';
  update electricians e
  set availability_status = 'ONLINE', current_job_id = null, updated_at = now()
  from booking_assignments a
  where a.booking_id = p_booking_id and a.electrician_id = e.id and a.status = 'CANCELLED';
  update bookings set status = 'CANCELLED', updated_at = now() where id = p_booking_id;
  insert into booking_status_history (booking_id, from_status, to_status, actor_role, reason)
  values (p_booking_id, v_booking.status, 'CANCELLED', coalesce(case when public.is_admin() then 'admin' end, 'customer'), p_reason);
  return public.get_booking_view(v_booking.reference, v_booking.customer_mobile);
end;
$$;

create or replace function public.admin_assign_booking(p_booking_id uuid, p_electrician_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_booking public.bookings%rowtype;
  v_elec public.electricians%rowtype;
begin
  if not public.is_admin() then raise exception 'NOT_ADMIN'; end if;
  select * into v_booking from bookings where id = p_booking_id for update;
  select * into v_elec from electricians where id = p_electrician_id for update;
  if not found then raise exception 'NOT_FOUND'; end if;
  if v_elec.verification_status <> 'VERIFIED' or v_elec.active is not true then
    raise exception 'ELECTRICIAN_NOT_ELIGIBLE';
  end if;
  if v_elec.current_job_id is not null then raise exception 'ELECTRICIAN_BUSY'; end if;

  begin
    insert into booking_assignments (booking_id, electrician_id, status)
    values (p_booking_id, p_electrician_id, 'ACTIVE');
  exception when unique_violation then
    raise exception 'ALREADY_ASSIGNED';
  end;

  update booking_offers set status = 'CANCELLED', responded_at = now()
  where booking_id = p_booking_id and status = 'PENDING';
  update bookings set status = 'ASSIGNED', updated_at = now() where id = p_booking_id;
  update electricians set availability_status = 'BUSY', current_job_id = p_booking_id, updated_at = now()
  where id = p_electrician_id;
  insert into booking_status_history (booking_id, from_status, to_status, actor_role, reason)
  values (p_booking_id, v_booking.status, 'ASSIGNED', 'admin', 'manual assign');
  return public.get_booking_view(v_booking.reference, v_booking.customer_mobile);
end;
$$;

create or replace function public.admin_retry_dispatch(p_booking_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then raise exception 'NOT_ADMIN'; end if;
  update bookings set dispatch_attempt = greatest(dispatch_attempt - 1, 0) where id = p_booking_id;
  perform public.dispatch_booking(p_booking_id);
  return public.get_booking_view((select reference from bookings where id = p_booking_id), null);
end;
$$;

create or replace function public.list_my_bookings()
returns jsonb language sql security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('booking', to_jsonb(b)) order by b.created_at desc), '[]'::jsonb)
  from bookings b
  where b.customer_id = public.current_customer_id();
$$;

create or replace function public.list_my_pending_offers()
returns jsonb language sql security definer set search_path = public as $$
  select coalesce(jsonb_agg(
    to_jsonb(o) || jsonb_build_object(
      'booking', jsonb_build_object(
        'id', b.id,
        'reference', b.reference,
        'service_slug', b.service_slug,
        'issue_text', b.issue_text,
        'timing', b.timing,
        'locality', b.locality,
        'city', b.city,
        'status', b.status,
        'created_at', b.created_at
      )
    )
  ), '[]'::jsonb)
  from booking_offers o
  join bookings b on b.id = o.booking_id
  where o.electrician_id = public.current_electrician_id()
    and o.status = 'PENDING'
    and o.expires_at > now();
$$;

create or replace function public.admin_list_bookings()
returns jsonb language sql security definer set search_path = public as $$
  select case when public.is_admin() then coalesce(jsonb_agg(jsonb_build_object('booking', to_jsonb(b)) order by b.created_at desc), '[]'::jsonb)
              else '[]'::jsonb end
  from bookings b;
$$;

revoke all on function public.create_booking(text,text,text,timestamptz,text,text,text,text,text,double precision,double precision,text,text) from public;
revoke all on function public.dispatch_booking(uuid) from public, anon, authenticated;
grant execute on function public.create_booking(text,text,text,timestamptz,text,text,text,text,text,double precision,double precision,text,text) to anon, authenticated;
grant execute on function public.get_booking_view(text,text) to anon, authenticated;
grant execute on function public.decline_booking_offer(uuid,text) to authenticated;
grant execute on function public.advance_booking_status(uuid,text) to authenticated;
grant execute on function public.create_quote(uuid,numeric,numeric,numeric,numeric,text) to authenticated;
grant execute on function public.approve_quote(uuid, text) to anon, authenticated;
grant execute on function public.cancel_booking(uuid, text, text) to anon, authenticated;
grant execute on function public.admin_assign_booking(uuid,uuid) to authenticated;
grant execute on function public.admin_retry_dispatch(uuid) to authenticated;
grant execute on function public.list_my_bookings() to authenticated;
grant execute on function public.list_my_pending_offers() to authenticated;
grant execute on function public.admin_list_bookings() to authenticated;
