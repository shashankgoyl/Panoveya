-- =============================================================================
-- SpotVibe — "Our Work" shoots
-- Run this ONCE in Supabase: SQL Editor → New query → paste → Run.
-- Safe to re-run. (It is also included at the end of supabase/schema.sql.)
--
-- Each row in `shoots` becomes a page on the website at /work/<slug>, and is
-- listed on /work and on the matching industry page. Only rows with
-- published = true are shown. Changes appear on the site within a few minutes.
-- =============================================================================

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
grant select, insert, update, delete on public.shoots to service_role;

-- Public image bucket for shoot cover photos.
-- Upload in Storage → shoots, then "Get URL" and paste it into cover_image_url.
insert into storage.buckets (id, name, public)
values ('shoots', 'shoots', true)
on conflict (id) do nothing;
