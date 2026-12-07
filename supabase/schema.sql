-- Enable PostGIS for geospatial queries ("masjids within X km")
create extension if not exists postgis;

-- Masjids table
create table if not exists public.masjids (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  address text not null,
  barangay text not null,
  city text not null default 'Tagum City',
  latitude double precision not null,
  longitude double precision not null,
  location geography(Point, 4326) generated always as (
    st_setsrid(st_makepoint(longitude, latitude), 4326)::geography
  ) stored,
  verified boolean not null default false,
  is_community_hub boolean not null default false,
  rating numeric(2,1) not null default 4.5,
  review_count integer not null default 0,
  highlight_label text,
  capacity integer,
  amenities text[] not null default '{}',
  fajr_iqamah text,
  dhuhr_iqamah text,
  asr_iqamah text,
  maghrib_iqamah text,
  isha_iqamah text,
  jumuah_time text,
  created_at timestamptz not null default now()
);

create index if not exists masjids_location_idx on public.masjids using gist (location);

-- User saved masjids
create table if not exists public.saved_masjids (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  masjid_id uuid references public.masjids(id) on delete cascade not null,
  created_at timestamptz not null default now(),
  unique(user_id, masjid_id)
);

-- Community reports / iqamah updates
create table if not exists public.masjid_reports (
  id uuid primary key default gen_random_uuid(),
  masjid_id uuid references public.masjids(id) on delete set null,
  masjid_name text not null,
  report_type text not null check (report_type in ('new_masjid', 'iqamah_update', 'facility_correction')),
  details text not null,
  submitted_by uuid references auth.users(id) on delete set null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

-- Row Level Security
alter table public.masjids enable row level security;
alter table public.saved_masjids enable row level security;
alter table public.masjid_reports enable row level security;

create policy "Anyone can read masjids"
  on public.masjids for select using (true);

create policy "Users manage their own saved masjids"
  on public.saved_masjids for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Anyone can submit a masjid report"
  on public.masjid_reports for insert
  with check (true);

-- RPC: Find nearby masjids within radius_km
create or replace function public.nearby_masjids(
  user_lat double precision,
  user_lng double precision,
  radius_km double precision default 5.0
)
returns table (
  id uuid,
  name text,
  address text,
  barangay text,
  city text,
  latitude double precision,
  longitude double precision,
  verified boolean,
  is_community_hub boolean,
  rating numeric,
  review_count integer,
  highlight_label text,
  capacity integer,
  amenities text[],
  asr_iqamah text,
  distance_km double precision
)
language sql
stable
as $$
  select
    m.id,
    m.name,
    m.address,
    m.barangay,
    m.city,
    m.latitude,
    m.longitude,
    m.verified,
    m.is_community_hub,
    m.rating,
    m.review_count,
    m.highlight_label,
    m.capacity,
    m.amenities,
    m.asr_iqamah,
    round((st_distance(m.location, st_setsrid(st_makepoint(user_lng, user_lat), 4326)::geography) / 1000.0)::numeric, 2)::double precision as distance_km
  from public.masjids m
  where st_dwithin(
    m.location,
    st_setsrid(st_makepoint(user_lng, user_lat), 4326)::geography,
    radius_km * 1000.0
  )
  order by distance_km asc;
$$;
