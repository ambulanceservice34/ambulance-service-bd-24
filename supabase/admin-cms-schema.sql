-- =====================================================================
-- Ambulance Service BD 24 — WordPress-Style Admin CMS Schema
-- =====================================================================

-- 1. Site Settings & Homepage Sections (single row id = 'main')
create table if not exists public.site_settings (
  id text primary key default 'main',
  brand_name_en text not null default 'Ambulance Service BD 24',
  brand_name_bn text not null default 'অ্যাম্বুলেন্স সার্ভিস বিডি ২৪',
  tagline_en text not null default 'Fast ambulance. Fare confirmed first.',
  tagline_bn text not null default 'দ্রুত অ্যাম্বুলেন্স। রওনা দেওয়ার আগেই ভাড়া নিশ্চিত।',
  phone_display text not null default '01793-249305',
  phone_raw text not null default '+8801793249305',
  address_en text not null default 'Maghbazar, Dhaka 1217, Bangladesh',
  address_bn text not null default 'মগবাজার, ঢাকা ১২১৭, বাংলাদেশ',
  short_address_en text not null default 'Maghbazar, Dhaka 1217',
  short_address_bn text not null default 'মগবাজার, ঢাকা ১২১৭',
  plus_code text not null default 'QC23+6G Dhaka',
  hours_en text not null default 'Open 24 hours, 7 days a week',
  hours_bn text not null default 'দিনরাত ২৪ ঘণ্টা, সপ্তাহে ৭ দিন খোলা',
  hours_short_en text not null default 'Open 24 hours, 7 days',
  hours_short_bn text not null default '২৪ ঘণ্টা খোলা, ৭ দিন',
  google_maps_url text not null default 'https://www.google.com/maps/search/?api=1&query=Maghbazar+Dhaka+1217+Bangladesh',
  google_directions_url text not null default 'https://www.google.com/maps/dir/?api=1&destination=Maghbazar,+Dhaka+1217,+Bangladesh',
  google_reviews_url text not null default 'https://search.google.com/local/reviews?placeid=ChIJ4RUtzdyTfYcR3KkqAqu2f3E',
  facebook_url text not null default 'https://www.facebook.com/AmbulanceBD24Service',
  x_url text not null default 'https://x.com/BdAmbulance',
  youtube_url text not null default 'https://www.youtube.com/@ambulancebd24',
  seo_title text not null default 'Ambulance Service in Dhaka: 01793-249305 | Ambulance Service BD 24',
  seo_description text not null default 'Fast 24/7 emergency ambulance service in Dhaka from Maghbazar. ICU, NICU, AC, Freezer Van and Inter-District Ambulance. Fare confirmed first. Call 01793-249305.',
  sections jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 2. Ambulance Services (Dynamic CRUD)
create table if not exists public.ambulance_services (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  short_label_en text not null,
  short_label_bn text not null,
  title_en text not null,
  title_bn text not null,
  description_en text not null,
  description_bn text not null,
  bullets_en jsonb not null default '[]'::jsonb,
  bullets_bn jsonb not null default '[]'::jsonb,
  hero_badge text not null default '24/7 Emergency',
  hero_title text not null,
  hero_lead text not null,
  details_intro text not null default '',
  equipment_list jsonb not null default '[]'::jsonb,
  fare_note text not null default '',
  image_url text not null default '/images/ac-ambulance.jpg',
  blob_class text not null default 'blob-a',
  sort_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. FAQs (Bilingual CRUD)
create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question_en text not null,
  answer_en text not null,
  question_bn text not null,
  answer_bn text not null,
  sort_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

-- 4. Hospitals (Bilingual CRUD)
create table if not exists public.hospitals (
  id uuid primary key default gen_random_uuid(),
  name_en text not null,
  area_en text not null,
  name_bn text not null,
  area_bn text not null,
  sort_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

-- 5. Blog Posts / Guides (WordPress-style Posts)
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  lang text not null default 'en' check (lang in ('en', 'bn')),
  category text not null default 'Guide',
  read_time text not null default '3 min read',
  excerpt text not null,
  sections jsonb not null default '[]'::jsonb,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. Admin Users (secure scrypt password hashes)
create table if not exists public.admin_users (
  id uuid primary key default gen_random_uuid(),
  username text unique not null,
  display_name text not null default 'Site Administrator',
  password_hash text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Enable RLS on all tables
alter table public.site_settings enable row level security;
alter table public.ambulance_services enable row level security;
alter table public.faqs enable row level security;
alter table public.hospitals enable row level security;
alter table public.blog_posts enable row level security;
alter table public.admin_users enable row level security;

-- Public read policies for published content
do $$ begin
  if not exists (select 1 from pg_policies where tablename = 'site_settings' and policyname = 'Public read site_settings') then
    create policy "Public read site_settings" on public.site_settings for select to anon, authenticated using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename = 'ambulance_services' and policyname = 'Public read published services') then
    create policy "Public read published services" on public.ambulance_services for select to anon, authenticated using (published = true);
  end if;
  if not exists (select 1 from pg_policies where tablename = 'faqs' and policyname = 'Public read published faqs') then
    create policy "Public read published faqs" on public.faqs for select to anon, authenticated using (published = true);
  end if;
  if not exists (select 1 from pg_policies where tablename = 'hospitals' and policyname = 'Public read published hospitals') then
    create policy "Public read published hospitals" on public.hospitals for select to anon, authenticated using (published = true);
  end if;
  if not exists (select 1 from pg_policies where tablename = 'blog_posts' and policyname = 'Public read published blog_posts') then
    create policy "Public read published blog_posts" on public.blog_posts for select to anon, authenticated using (published = true);
  end if;
end $$;

-- Explicit role grants
grant usage on schema public to anon, authenticated, service_role;
grant all on table public.site_settings to service_role;
grant select on table public.site_settings to anon, authenticated;
grant all on table public.ambulance_services to service_role;
grant select on table public.ambulance_services to anon, authenticated;
grant all on table public.faqs to service_role;
grant select on table public.faqs to anon, authenticated;
grant all on table public.hospitals to service_role;
grant select on table public.hospitals to anon, authenticated;
grant all on table public.blog_posts to service_role;
grant select on table public.blog_posts to anon, authenticated;
grant all on table public.admin_users to service_role;
