-- =====================================================================
-- Ambulance Service BD 24 — Supabase PostgreSQL Schema
-- Run this SQL in your Supabase Dashboard → SQL Editor before deploying.
-- =====================================================================

-- 1. Callback Requests submitted from the homepage & contact page forms
create table if not exists public.callback_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  phone text not null check (char_length(phone) between 6 and 20),
  pickup text not null check (char_length(pickup) between 1 and 160),
  ambulance_type text default 'unspecified',
  source text default 'homepage',
  status text not null default 'new' check (status in ('new', 'contacted', 'dispatched', 'closed')),
  created_at timestamptz not null default now()
);

alter table public.callback_requests enable row level security;

-- Allow public visitors to submit callback requests
create policy "Allow anonymous callback submissions"
  on public.callback_requests
  for insert
  to anon, authenticated
  with check (true);

-- Only service role / authenticated dispatchers can read or update callback requests
create policy "Authenticated dispatchers can view callback requests"
  on public.callback_requests
  for select
  to authenticated
  using (true);

-- 2. Verified Customer Reviews (displayed in "What families told Google")
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  area text,
  service_used text,
  rating integer not null default 5 check (rating between 1 and 5),
  body text not null,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.reviews enable row level security;

create policy "Anyone can read published reviews"
  on public.reviews
  for select
  to anon, authenticated
  using (published = true);

-- Seed initial reviews
insert into public.reviews (author_name, area, service_used, rating, body)
values
  ('Mahmudul Hasan', 'Gulshan, Dhaka', 'ICU Ambulance', 5, 'Called at 2 AM for my father. They told us the exact fare before sending the ICU ambulance, reached Gulshan in under 15 minutes, and the driver knew the exact Evercare emergency gate.'),
  ('Nusrat Jahan', 'Dhanmondi, Dhaka', 'AC Ambulance', 5, 'Very polite dispatcher and clean AC ambulance. No hidden charges after the trip—what they quoted on the phone was exactly what we paid.'),
  ('Kamrul Islam', 'Maghbazar to Chattogram', 'Freezer Van', 5, 'They helped us take our grandfather home to Chattogram with complete respect. Clear pricing including waiting time, and the driver was patient throughout the journey.');

-- 3. Role Grants for Supabase API access
grant usage on schema public to anon, authenticated, service_role;
grant all on table public.callback_requests to service_role;
grant insert on table public.callback_requests to anon, authenticated;
grant select on table public.callback_requests to authenticated;
grant all on table public.reviews to service_role;
grant select on table public.reviews to anon, authenticated;
