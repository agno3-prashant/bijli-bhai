-- Prompt 2: profiles, role helpers, electrician apply / availability RPCs, RLS.
-- Additive. Does not change reviews, contact numbers, or the public catalogue.
-- Run AFTER 20261020_marketplace_foundation.sql.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Identity: one profile per auth user. Role is never taken from client metadata.
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role text not null default 'customer'
    check (role in ('customer', 'electrician', 'admin')),
  full_name text,
  phone text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists profiles_role_idx on public.profiles (role);

alter table public.electricians
  add column if not exists phone text;

-- ---------------------------------------------------------------------------
-- Role helpers (security definer so RLS does not recurse)
-- ---------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create or replace function public.current_electrician_id()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select id from public.electricians where user_id = auth.uid() limit 1;
$$;

create or replace function public.current_customer_id()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select id from public.customers where user_id = auth.uid() limit 1;
$$;

revoke all on function public.is_admin() from public;
revoke all on function public.current_electrician_id() from public;
revoke all on function public.current_customer_id() from public;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.current_electrician_id() to authenticated;
grant execute on function public.current_customer_id() to authenticated;

-- ---------------------------------------------------------------------------
-- New auth user → customer profile only. Never honor raw_user_meta_data.role.
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name text;
  v_phone text;
begin
  v_name := nullif(trim(coalesce(new.raw_user_meta_data->>'full_name', '')), '');
  v_phone := nullif(trim(coalesce(new.raw_user_meta_data->>'phone', '')), '');

  insert into public.profiles (id, role, full_name, phone)
  values (new.id, 'customer', v_name, v_phone)
  on conflict (id) do nothing;

  insert into public.customers (user_id, full_name, phone)
  values (new.id, v_name, v_phone)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Profiles cannot self-promote to admin / electrician.
create or replace function public.protect_profile_role()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role is distinct from old.role and not public.is_admin() then
    raise exception 'CANNOT_CHANGE_ROLE';
  end if;
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists profiles_protect_role on public.profiles;
create trigger profiles_protect_role
  before update on public.profiles
  for each row execute procedure public.protect_profile_role();

-- Privileged electrician columns are not granted to the authenticated role.
-- Availability / verification / assignment change only via security-definer RPCs.

-- ---------------------------------------------------------------------------
-- Electrician apply (authenticated). Role flip happens only here.
-- ---------------------------------------------------------------------------
create or replace function public.apply_as_electrician(
  p_display_name text,
  p_phone text,
  p_city text,
  p_locality text,
  p_service_radius_km numeric,
  p_years_experience numeric,
  p_skills text[],
  p_areas text[]
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid := auth.uid();
  v_electrician_id uuid;
  v_name text := nullif(trim(coalesce(p_display_name, '')), '');
  v_phone text := nullif(trim(coalesce(p_phone, '')), '');
  v_city text := nullif(trim(coalesce(p_city, '')), '');
  v_allowed_skills text[] := array[
    'switch-socket', 'fan', 'light', 'mcb-db', 'wiring',
    'inverter', 'inspection', 'emergency', 'ac'
  ];
  v_skill text;
  v_area text;
begin
  if v_user_id is null then
    raise exception 'NOT_AUTHENTICATED';
  end if;
  if v_name is null or v_phone is null or v_city is null then
    raise exception 'PROFILE_INCOMPLETE';
  end if;
  if p_skills is null or coalesce(array_length(p_skills, 1), 0) = 0 then
    raise exception 'SKILLS_REQUIRED';
  end if;
  if p_areas is null or coalesce(array_length(p_areas, 1), 0) = 0 then
    raise exception 'AREAS_REQUIRED';
  end if;

  foreach v_skill in array p_skills loop
    if not (v_skill = any (v_allowed_skills)) then
      raise exception 'INVALID_SKILL';
    end if;
  end loop;

  insert into public.profiles (id, role, full_name, phone)
  values (v_user_id, 'electrician', v_name, v_phone)
  on conflict (id) do update
    set role = 'electrician',
        full_name = excluded.full_name,
        phone = excluded.phone,
        updated_at = now();

  update public.customers
  set full_name = v_name, phone = v_phone, updated_at = now()
  where user_id = v_user_id;

  insert into public.electricians (
    user_id, display_name, phone, city, locality,
    service_radius_km, years_experience, verification_status, active, availability_status
  )
  values (
    v_user_id, v_name, v_phone, v_city, nullif(trim(coalesce(p_locality, '')), ''),
    coalesce(p_service_radius_km, 8), p_years_experience,
    'APPLIED', false, 'OFFLINE'
  )
  on conflict (user_id) do update
    set display_name = excluded.display_name,
        phone = excluded.phone,
        city = excluded.city,
        locality = excluded.locality,
        service_radius_km = excluded.service_radius_km,
        years_experience = excluded.years_experience,
        updated_at = now()
  returning id into v_electrician_id;

  delete from public.electrician_skills where electrician_id = v_electrician_id;
  foreach v_skill in array p_skills loop
    insert into public.electrician_skills (electrician_id, skill_slug)
    values (v_electrician_id, v_skill)
    on conflict do nothing;
  end loop;

  delete from public.electrician_areas where electrician_id = v_electrician_id;
  foreach v_area in array p_areas loop
    v_area := nullif(trim(v_area), '');
    if v_area is not null then
      insert into public.electrician_areas (electrician_id, area_name)
      values (v_electrician_id, v_area)
      on conflict do nothing;
    end if;
  end loop;

  insert into public.audit_logs (actor_user_id, actor_role, action, entity_type, entity_id, metadata)
  values (
    v_user_id, 'electrician', 'apply_as_electrician', 'electrician', v_electrician_id,
    jsonb_build_object('city', v_city, 'skills', p_skills, 'areas', p_areas)
  );

  return jsonb_build_object('ok', true, 'electrician_id', v_electrician_id);
end;
$$;

-- ---------------------------------------------------------------------------
-- Availability: client may only request ONLINE / OFFLINE / PAUSED.
-- BUSY is set only by accept_booking_offer.
-- ---------------------------------------------------------------------------
create or replace function public.set_electrician_availability(p_status text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid := auth.uid();
  v_row public.electricians%rowtype;
  v_status text := upper(trim(coalesce(p_status, '')));
begin
  if v_user_id is null then
    raise exception 'NOT_AUTHENTICATED';
  end if;
  if v_status not in ('ONLINE', 'OFFLINE', 'PAUSED') then
    raise exception 'INVALID_AVAILABILITY';
  end if;

  select * into v_row
  from public.electricians
  where user_id = v_user_id
  for update;

  if not found then
    raise exception 'NOT_ELECTRICIAN';
  end if;

  if v_row.availability_status = 'BUSY' or v_row.current_job_id is not null then
    raise exception 'ELECTRICIAN_BUSY';
  end if;

  if v_status = 'ONLINE' then
    if v_row.verification_status <> 'VERIFIED' or v_row.active is not true then
      raise exception 'ELECTRICIAN_NOT_ELIGIBLE';
    end if;
  end if;

  if v_status = 'PAUSED' and v_row.availability_status <> 'ONLINE' then
    raise exception 'NOT_ONLINE';
  end if;

  update public.electricians
  set availability_status = v_status, updated_at = now()
  where id = v_row.id;

  insert into public.audit_logs (actor_user_id, actor_role, action, entity_type, entity_id, metadata)
  values (
    v_user_id, 'electrician', 'set_availability', 'electrician', v_row.id,
    jsonb_build_object('from', v_row.availability_status, 'to', v_status)
  );

  return jsonb_build_object('ok', true, 'availability_status', v_status);
end;
$$;

-- Admin-only verification / activation. First admin is promoted in SQL, not the client.
create or replace function public.admin_set_electrician_status(
  p_electrician_id uuid,
  p_verification_status text,
  p_active boolean
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_status text := upper(trim(coalesce(p_verification_status, '')));
  v_row public.electricians%rowtype;
begin
  if auth.uid() is null then
    raise exception 'NOT_AUTHENTICATED';
  end if;
  if not public.is_admin() then
    raise exception 'NOT_ADMIN';
  end if;
  if v_status not in ('APPLIED', 'UNDER_REVIEW', 'VERIFIED', 'REJECTED', 'SUSPENDED') then
    raise exception 'INVALID_VERIFICATION';
  end if;

  select * into v_row from public.electricians where id = p_electrician_id for update;
  if not found then
    raise exception 'NOT_FOUND';
  end if;

  update public.electricians
  set verification_status = v_status,
      active = coalesce(p_active, false),
      availability_status = case
        when v_status in ('REJECTED', 'SUSPENDED') or coalesce(p_active, false) is not true
          then 'OFFLINE'
        else availability_status
      end,
      updated_at = now()
  where id = p_electrician_id;

  insert into public.audit_logs (actor_user_id, actor_role, action, entity_type, entity_id, reason, metadata)
  values (
    auth.uid(), 'admin', 'admin_set_electrician_status', 'electrician', p_electrician_id,
    v_status,
    jsonb_build_object('active', p_active)
  );

  return jsonb_build_object('ok', true);
end;
$$;

revoke all on function public.apply_as_electrician(text, text, text, text, numeric, numeric, text[], text[]) from public;
revoke all on function public.set_electrician_availability(text) from public;
revoke all on function public.admin_set_electrician_status(uuid, text, boolean) from public;
grant execute on function public.apply_as_electrician(text, text, text, text, numeric, numeric, text[], text[]) to authenticated;
grant execute on function public.set_electrician_availability(text) to authenticated;
grant execute on function public.admin_set_electrician_status(uuid, text, boolean) to authenticated;

-- ---------------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.marketplace_settings enable row level security;
alter table public.customers enable row level security;
alter table public.electricians enable row level security;
alter table public.electrician_skills enable row level security;
alter table public.electrician_areas enable row level security;
alter table public.bookings enable row level security;
alter table public.booking_offers enable row level security;
alter table public.booking_assignments enable row level security;
alter table public.booking_status_history enable row level security;
alter table public.quotes enable row level security;
alter table public.notifications enable row level security;
alter table public.audit_logs enable row level security;

-- Profiles
drop policy if exists profiles_select_own on public.profiles;
create policy profiles_select_own
  on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_admin());

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own
  on public.profiles for update to authenticated
  using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

-- Customers
drop policy if exists customers_select_own on public.customers;
create policy customers_select_own
  on public.customers for select to authenticated
  using (user_id = auth.uid() or public.is_admin());

drop policy if exists customers_update_own on public.customers;
create policy customers_update_own
  on public.customers for update to authenticated
  using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid() or public.is_admin());

-- Electricians
drop policy if exists electricians_select_own on public.electricians;
create policy electricians_select_own
  on public.electricians for select to authenticated
  using (user_id = auth.uid() or public.is_admin());

drop policy if exists electricians_update_own on public.electricians;
create policy electricians_update_own
  on public.electricians for update to authenticated
  using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid() or public.is_admin());

-- Skills / areas
drop policy if exists electrician_skills_own on public.electrician_skills;
create policy electrician_skills_own
  on public.electrician_skills for all to authenticated
  using (electrician_id = public.current_electrician_id() or public.is_admin())
  with check (electrician_id = public.current_electrician_id() or public.is_admin());

drop policy if exists electrician_areas_own on public.electrician_areas;
create policy electrician_areas_own
  on public.electrician_areas for all to authenticated
  using (electrician_id = public.current_electrician_id() or public.is_admin())
  with check (electrician_id = public.current_electrician_id() or public.is_admin());

-- Bookings: customer own, electrician assigned or offered, admin all.
-- Status writes stay on security-definer RPCs (accept / later job lifecycle).
drop policy if exists bookings_select_scoped on public.bookings;
create policy bookings_select_scoped
  on public.bookings for select to authenticated
  using (
    public.is_admin()
    or customer_id = public.current_customer_id()
    or exists (
      select 1 from public.booking_assignments a
      where a.booking_id = bookings.id
        and a.electrician_id = public.current_electrician_id()
    )
    or exists (
      select 1 from public.booking_offers o
      where o.booking_id = bookings.id
        and o.electrician_id = public.current_electrician_id()
    )
  );

drop policy if exists booking_offers_select_own on public.booking_offers;
create policy booking_offers_select_own
  on public.booking_offers for select to authenticated
  using (electrician_id = public.current_electrician_id() or public.is_admin());

drop policy if exists booking_assignments_select_scoped on public.booking_assignments;
create policy booking_assignments_select_scoped
  on public.booking_assignments for select to authenticated
  using (
    public.is_admin()
    or electrician_id = public.current_electrician_id()
    or exists (
      select 1 from public.bookings b
      where b.id = booking_assignments.booking_id
        and b.customer_id = public.current_customer_id()
    )
  );

drop policy if exists booking_history_select_scoped on public.booking_status_history;
create policy booking_history_select_scoped
  on public.booking_status_history for select to authenticated
  using (
    public.is_admin()
    or exists (
      select 1 from public.bookings b
      where b.id = booking_status_history.booking_id
        and (
          b.customer_id = public.current_customer_id()
          or exists (
            select 1 from public.booking_assignments a
            where a.booking_id = b.id
              and a.electrician_id = public.current_electrician_id()
          )
        )
    )
  );

drop policy if exists quotes_select_scoped on public.quotes;
create policy quotes_select_scoped
  on public.quotes for select to authenticated
  using (
    public.is_admin()
    or exists (
      select 1 from public.bookings b
      where b.id = quotes.booking_id
        and (
          b.customer_id = public.current_customer_id()
          or exists (
            select 1 from public.booking_assignments a
            where a.booking_id = b.id
              and a.electrician_id = public.current_electrician_id()
              and a.status = 'ACTIVE'
          )
        )
    )
  );

drop policy if exists notifications_own on public.notifications;
create policy notifications_own
  on public.notifications for select to authenticated
  using (user_id = auth.uid() or electrician_id = public.current_electrician_id() or public.is_admin());

drop policy if exists audit_logs_admin on public.audit_logs;
create policy audit_logs_admin
  on public.audit_logs for select to authenticated
  using (public.is_admin());

drop policy if exists marketplace_settings_read on public.marketplace_settings;
create policy marketplace_settings_read
  on public.marketplace_settings for select to authenticated
  using (true);

drop policy if exists marketplace_settings_admin_write on public.marketplace_settings;
create policy marketplace_settings_admin_write
  on public.marketplace_settings for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Admin operational access
drop policy if exists admin_all_electricians on public.electricians;
create policy admin_all_electricians
  on public.electricians for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists admin_all_bookings on public.bookings;
create policy admin_all_bookings
  on public.bookings for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists admin_all_offers on public.booking_offers;
create policy admin_all_offers
  on public.booking_offers for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists admin_all_assignments on public.booking_assignments;
create policy admin_all_assignments
  on public.booking_assignments for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Column grants: authenticated cannot write privileged electrician / role fields.
revoke all on public.electricians from anon, public;
revoke insert, delete, truncate on public.electricians from authenticated;
grant select on public.electricians to authenticated;
grant update (
  display_name, profile_photo, city, locality, latitude, longitude,
  service_radius_km, years_experience, phone, updated_at
) on public.electricians to authenticated;

revoke all on public.profiles from anon, public;
grant select on public.profiles to authenticated;
grant update (full_name, phone, updated_at) on public.profiles to authenticated;

revoke insert, update, delete on public.bookings from anon, public, authenticated;
grant select on public.bookings to authenticated;

revoke insert, update, delete on public.booking_offers from anon, public, authenticated;
grant select on public.booking_offers to authenticated;

revoke insert, update, delete on public.booking_assignments from anon, public, authenticated;
grant select on public.booking_assignments to authenticated;

grant select, insert, delete on public.electrician_skills to authenticated;
grant select, insert, delete on public.electrician_areas to authenticated;
grant select, update (full_name, phone, updated_at) on public.customers to authenticated;

-- Promote the first admin in the SQL editor after signup:
--   update public.profiles set role = 'admin' where id = '<auth user uuid>';
