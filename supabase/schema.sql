-- =============================================================================
-- SpotVibe website — Supabase schema
-- Run this ONCE in Supabase: Dashboard → SQL Editor → New query → paste → Run.
-- Safe to re-run: it only creates what is missing.
--
-- Security model: Row Level Security is ON for every table and there are NO
-- policies for the public (anon / authenticated) roles, so browsers can never
-- read or write these tables directly. Only the website's server writes to
-- them, using the secret (service role) key kept in Vercel environment
-- variables. You view the data in the Supabase dashboard (Table Editor).
-- =============================================================================

-- 1. Business enquiries (the "Get a Free Quote" form) -------------------------
create table if not exists public.business_enquiries (
  id               uuid primary key default gen_random_uuid(),
  created_at       timestamptz not null default now(),
  name             text not null,
  business_name    text not null,
  business_type    text not null,
  location         text not null,
  email            text not null,
  phone            text not null,
  service_required text not null,
  package_interest text,
  venue_size       text,
  message          text,
  consent          boolean not null default false,
  email_status     text not null default 'pending',   -- sent | not_configured | failed | pending
  source_page      text,
  country          text,
  submission_id    text unique                         -- prevents duplicate rows on double-submit
);

-- 2. Photographer applications ----------------------------------------------
create table if not exists public.photographer_applications (
  id             uuid primary key default gen_random_uuid(),
  created_at     timestamptz not null default now(),
  full_name      text not null,
  email          text not null,
  phone          text not null,
  location       text not null,
  experience     text not null,
  equipment      text not null,
  portfolio_url  text,
  availability   text not null,
  consent        boolean not null default false,
  email_status   text not null default 'pending',
  source_page    text,
  country        text,
  submission_id  text unique
);

-- 3. Site analytics: page views and clicks -----------------------------------
create table if not exists public.site_events (
  id            bigint generated always as identity primary key,
  created_at    timestamptz not null default now(),
  event_type    text not null check (event_type in ('page_view', 'click')),
  path          text not null,               -- page the event happened on, e.g. /contact
  label         text,                        -- clicks: button/link text, e.g. "Get a Free Quote"
  href          text,                        -- clicks: where a link points
  element       text,                        -- clicks: a | button
  referrer      text,                        -- page_view: where the visitor came from
  utm_source    text,
  utm_medium    text,
  utm_campaign  text,
  visitor_id    text,                        -- random anonymous id per browser (no personal data)
  session_id    text,                        -- random id per browser tab session
  device        text,                        -- mobile | tablet | desktop
  country       text,
  city          text,
  screen_width  integer
);

create index if not exists business_enquiries_created_at_idx on public.business_enquiries (created_at desc);
create index if not exists photographer_applications_created_at_idx on public.photographer_applications (created_at desc);
create index if not exists site_events_created_at_idx on public.site_events (created_at desc);
create index if not exists site_events_type_path_idx on public.site_events (event_type, path);

-- Lock the tables down: RLS on, no public policies, no public grants.
alter table public.business_enquiries        enable row level security;
alter table public.photographer_applications enable row level security;
alter table public.site_events               enable row level security;

revoke all on public.business_enquiries        from anon, authenticated;
revoke all on public.photographer_applications from anon, authenticated;
revoke all on public.site_events               from anon, authenticated;

-- The website's server key (service_role) needs explicit table grants on newer
-- Supabase projects; without them every insert fails with 403.
grant usage on schema public to service_role;
grant select, insert, update, delete on public.business_enquiries, public.photographer_applications, public.site_events to service_role;
grant usage, select on all sequences in schema public to service_role;

-- 4. Ready-made reports (open them in Table Editor → Views) -------------------
-- security_invoker = true makes the views obey the tables' RLS, so they are
-- not readable by the public either.

create or replace view public.report_daily_traffic
with (security_invoker = true) as
select
  (created_at at time zone 'Asia/Kolkata')::date               as day,
  count(*) filter (where event_type = 'page_view')              as page_views,
  count(distinct visitor_id) filter (where event_type = 'page_view') as unique_visitors,
  count(*) filter (where event_type = 'click')                  as clicks
from public.site_events
group by 1
order by 1 desc;

create or replace view public.report_top_pages
with (security_invoker = true) as
select
  path,
  count(*)                   as page_views,
  count(distinct visitor_id) as unique_visitors,
  max(created_at)            as last_viewed
from public.site_events
where event_type = 'page_view'
group by path
order by page_views desc;

create or replace view public.report_top_clicks
with (security_invoker = true) as
select
  label,
  href,
  path                       as clicked_on_page,
  count(*)                   as clicks,
  count(distinct visitor_id) as unique_visitors,
  max(created_at)            as last_clicked
from public.site_events
where event_type = 'click'
group by label, href, path
order by clicks desc;

create or replace view public.report_traffic_sources
with (security_invoker = true) as
select
  coalesce(nullif(utm_source, ''), nullif(split_part(regexp_replace(referrer, '^https?://(www\.)?', ''), '/', 1), ''), 'direct') as source,
  count(*)                   as page_views,
  count(distinct visitor_id) as unique_visitors
from public.site_events
where event_type = 'page_view'
group by 1
order by page_views desc;

revoke all on public.report_daily_traffic   from anon, authenticated;
revoke all on public.report_top_pages       from anon, authenticated;
revoke all on public.report_top_clicks      from anon, authenticated;
revoke all on public.report_traffic_sources from anon, authenticated;


-- 5. "Our Work" shoots (also available alone in supabase/shoots.sql) --------------
create table if not exists public.shoots (
  id               uuid primary key default gen_random_uuid(),
  created_at       timestamptz not null default now(),
  published        boolean not null default false,   -- tick to show it on the website
  slug             text not null unique
                   check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),  -- web address, e.g. zoco-cafe-barakhamba
  business_name    text not null,                    -- e.g. Zoco Cafe
  category         text not null default 'restaurants-cafes'
                   check (category in (
                     'restaurants-cafes', 'gyms-fitness', 'hostels-coliving', 'salons-spas',
                     'coworking-spaces', 'hotels-resorts', 'wedding-venues', 'real-estate',
                     'retail-showrooms', 'education-institutions', 'other'
                   )),
  area             text,                             -- e.g. Barakhamba Road, Connaught Place
  city             text not null default 'New Delhi',
  shoot_date       date,
  summary          text,                             -- one line shown on cards
  description      text,                             -- longer text on the shoot's own page
  cover_image_url  text,                             -- public image URL (see storage bucket below)
  maps_url         text,                             -- link to the business / 360° view on Google Maps
  maps_embed_src   text,                             -- optional: the src="…" from Google Maps "Embed a map"
  tour_3d_url      text,                             -- optional: share link of the 3D tour (Insta360 / Ricoh app)
  instagram_url    text,
  youtube_url      text,
  website_url      text,
  sort_order       integer not null default 0        -- higher numbers show first
);

-- Added later: 3D tour link. Safe to run again on an existing table.
alter table public.shoots add column if not exists tour_3d_url text;

create index if not exists shoots_published_idx on public.shoots (published, sort_order desc, shoot_date desc);

-- Lock it down: only the website's server (secret key) reads it; you edit it in the dashboard.
alter table public.shoots enable row level security;
revoke all on public.shoots from anon, authenticated;

-- Public image bucket for shoot cover photos.
-- Upload in Storage → shoots, then "Get URL" and paste it into cover_image_url.
insert into storage.buckets (id, name, public)
values ('shoots', 'shoots', true)
on conflict (id) do nothing;

-- Reports are read with the server key.
grant select on public.report_daily_traffic, public.report_top_pages, public.report_top_clicks, public.report_traffic_sources to service_role;

-- Referral partners (/partners form)
create table if not exists public.partner_applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null, email text not null, phone text not null,
  location text not null, profession text not null,
  referral text, message text,
  consent boolean not null default false,
  email_status text, source_page text, country text, submission_id text unique
);
alter table public.partner_applications enable row level security;
revoke all on public.partner_applications from anon, authenticated;
grant select, insert, update, delete on public.partner_applications to service_role;

-- Free Google Maps listing checks (/free-listing-check form)
create table if not exists public.listing_checks (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  business_name text not null, maps_url text not null, business_type text not null,
  location text not null, name text not null, phone text not null, email text,
  consent boolean not null default false, status text not null default 'new',
  email_status text, source_page text, country text, submission_id text unique
);
alter table public.listing_checks enable row level security;
revoke all on public.listing_checks from anon, authenticated;
grant select, insert, update, delete on public.listing_checks to service_role;
