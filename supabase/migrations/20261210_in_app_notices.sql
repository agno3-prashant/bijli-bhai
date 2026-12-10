-- In-app notices only. Does not send SMS, WhatsApp, or push.
-- Run after 20261022_marketplace_booking_dispatch.sql.

create or replace function public.enqueue_notice(
  p_user_id uuid,
  p_booking_id uuid,
  p_electrician_id uuid,
  p_kind text,
  p_title text,
  p_body text,
  p_href text
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_user_id is null then
    return;
  end if;
  insert into public.notifications (user_id, booking_id, electrician_id, kind, payload)
  values (
    p_user_id,
    p_booking_id,
    p_electrician_id,
    p_kind,
    jsonb_build_object('title', p_title, 'body', p_body, 'href', p_href)
  );
end;
$$;

create or replace function public.notify_booking_status()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user uuid;
  v_body text;
begin
  if tg_op = 'UPDATE' and new.status is not distinct from old.status then
    return new;
  end if;
  if new.status not in ('ASSIGNED', 'QUOTE_PENDING', 'COMPLETED', 'CANCELLED', 'NO_ELECTRICIAN_FOUND') then
    return new;
  end if;
  select c.user_id into v_user from public.customers c where c.id = new.customer_id;
  v_body := case new.status
    when 'ASSIGNED' then 'Electrician mil gaya'
    when 'QUOTE_PENDING' then 'Estimate approval pending'
    when 'COMPLETED' then 'Kaam complete'
    when 'CANCELLED' then 'Cancel ho gaya'
    else 'Abhi nearby electrician available nahi mila'
  end;
  perform public.enqueue_notice(
    v_user,
    new.id,
    null,
    'booking_update',
    coalesce(new.reference, 'Booking'),
    v_body,
    '/booking/' || coalesce(new.reference, '')
  );
  return new;
end;
$$;

drop trigger if exists bookings_notify_status on public.bookings;
create trigger bookings_notify_status
  after insert or update of status on public.bookings
  for each row execute function public.notify_booking_status();

create or replace function public.notify_job_offer()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user uuid;
  v_booking public.bookings%rowtype;
begin
  if new.status <> 'PENDING' then
    return new;
  end if;
  select user_id into v_user from public.electricians where id = new.electrician_id;
  select * into v_booking from public.bookings where id = new.booking_id;
  perform public.enqueue_notice(
    v_user,
    new.booking_id,
    new.electrician_id,
    'job_offer',
    'Nayi job',
    concat_ws(', ', v_booking.locality, v_booking.city),
    '/electrician'
  );
  return new;
end;
$$;

drop trigger if exists offers_notify_pending on public.booking_offers;
create trigger offers_notify_pending
  after insert on public.booking_offers
  for each row execute function public.notify_job_offer();

create or replace function public.notify_electrician_applied()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.verification_status <> 'APPLIED' then
    return new;
  end if;
  if tg_op = 'UPDATE' and old.verification_status = 'APPLIED' then
    return new;
  end if;
  insert into public.notifications (user_id, electrician_id, kind, payload)
  select p.id,
         new.id,
         'electrician_applied',
         jsonb_build_object(
           'title', 'Naya electrician',
           'body', new.display_name || ' ne apply kiya.',
           'href', '/admin'
         )
  from public.profiles p
  where p.role = 'admin';
  return new;
end;
$$;

drop trigger if exists electricians_notify_applied on public.electricians;
create trigger electricians_notify_applied
  after insert or update of verification_status on public.electricians
  for each row execute function public.notify_electrician_applied();

create or replace function public.list_my_notices()
returns jsonb
language sql
security definer
set search_path = public
as $$
  select coalesce(jsonb_agg(row_to_json(n) order by n.created_at desc), '[]'::jsonb)
  from (
    select
      id,
      kind,
      payload->>'title' as title,
      payload->>'body' as body,
      payload->>'href' as href,
      read_at,
      created_at
    from public.notifications
    where user_id = auth.uid()
    order by created_at desc
    limit 20
  ) n;
$$;

create or replace function public.mark_notice_read(p_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is null then
    raise exception 'NOT_AUTHENTICATED';
  end if;
  update public.notifications
  set read_at = now()
  where id = p_id and user_id = auth.uid() and read_at is null;
end;
$$;

revoke all on function public.enqueue_notice(uuid, uuid, uuid, text, text, text, text) from public, anon, authenticated;
revoke all on function public.notify_booking_status() from public, anon, authenticated;
revoke all on function public.notify_job_offer() from public, anon, authenticated;
revoke all on function public.notify_electrician_applied() from public, anon, authenticated;
revoke all on function public.list_my_notices() from public;
revoke all on function public.mark_notice_read(uuid) from public;
grant execute on function public.list_my_notices() to authenticated;
grant execute on function public.mark_notice_read(uuid) to authenticated;
