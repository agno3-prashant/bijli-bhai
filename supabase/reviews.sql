-- Run in the existing Supabase project. Public reads only APPROVED rows.
-- Anon can insert PENDING reviews only.

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  mobile text not null,
  locality text not null,
  service text not null,
  electrician_name text,
  rating smallint not null check (rating between 1 and 5),
  review_text text not null,
  feedback_tags text[] not null default '{}',
  status text not null default 'PENDING' check (status in ('PENDING', 'APPROVED', 'REJECTED')),
  created_at timestamptz not null default now(),
  published_at timestamptz
);

alter table public.reviews add column if not exists booking_id text;

alter table public.reviews enable row level security;

drop policy if exists "public_read_approved_reviews" on public.reviews;
create policy "public_read_approved_reviews"
  on public.reviews for select
  using (status = 'APPROVED');

drop policy if exists "public_insert_pending_reviews" on public.reviews;
create policy "public_insert_pending_reviews"
  on public.reviews for insert
  with check (status = 'PENDING');

-- Admin queue. Requires public.profiles.role = 'admin' (marketplace auth SQL).
-- Public clients still cannot read PENDING rows or change status directly.

create or replace function public.review_actor_is_admin()
returns boolean
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if to_regclass('public.profiles') is null or auth.uid() is null then
    return false;
  end if;
  return exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
end;
$$;

create or replace function public.admin_list_reviews()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.review_actor_is_admin() then
    raise exception 'NOT_ADMIN';
  end if;
  return coalesce((
    select jsonb_agg(to_jsonb(r) order by r.created_at desc)
    from public.reviews r
    where r.status = 'PENDING'
  ), '[]'::jsonb);
end;
$$;

create or replace function public.admin_set_review_status(p_id uuid, p_status text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.review_actor_is_admin() then
    raise exception 'NOT_ADMIN';
  end if;
  if p_status not in ('APPROVED', 'REJECTED') then
    raise exception 'INVALID_STATUS';
  end if;
  update public.reviews
  set status = p_status,
      published_at = case when p_status = 'APPROVED' then now() else null end
  where id = p_id;
  if not found then
    raise exception 'REVIEW_NOT_FOUND';
  end if;
end;
$$;

revoke all on function public.review_actor_is_admin() from public;
revoke all on function public.admin_list_reviews() from public;
revoke all on function public.admin_set_review_status(uuid, text) from public;
grant execute on function public.admin_list_reviews() to authenticated;
grant execute on function public.admin_set_review_status(uuid, text) to authenticated;
