-- Medlink GCC initial schema.
-- Run this once in the Supabase SQL editor for a fresh project.
-- Tables are ordered so each FK target exists before the referring table.

-- ============ ENUMS ============
create type doctor_status as enum (
  'new', 'reviewed', 'matched', 'placed', 'not_a_fit', 'archived'
);
create type hospital_status as enum (
  'new', 'reviewed', 'active', 'filled', 'archived'
);
create type role_status as enum (
  'draft', 'live', 'paused', 'filled', 'archived'
);
create type moh_status as enum (
  'licensed_kuwait', 'licensed_saudi', 'licensed_uae',
  'licensed_qatar', 'licensed_bahrain', 'licensed_oman',
  'eligible', 'not_yet'
);
create type urgency_level as enum (
  'urgent', '1_3_months', '3_6_months', 'building_bench'
);
create type country_code as enum (
  'kuwait', 'saudi', 'uae', 'qatar', 'bahrain', 'oman', 'other'
);

-- ============ HOSPITALS (referenced by roles) ============
create table hospitals (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  contact_name text not null,
  contact_role text,
  company_name text not null,
  email text not null,
  phone text not null,
  country country_code not null,
  specialty_needed text not null,
  urgency urgency_level not null,
  budget text,
  role_description text not null,
  confidential boolean not null default false,

  status hospital_status not null default 'new',
  internal_notes text
);

create index idx_hospitals_status on hospitals(status);
create index idx_hospitals_created on hospitals(created_at desc);

-- ============ ROLES (public listings; referenced by doctors) ============
create table roles (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  slug text unique not null,
  title text not null,
  specialty text not null,
  city text not null,
  country country_code not null,
  short_description text not null,
  full_description text,
  is_confidential boolean default true,
  display_company text,
  is_featured boolean default false,
  status role_status not null default 'draft',
  hospital_id uuid references hospitals(id) on delete set null,
  display_order int default 0
);

create index idx_roles_status on roles(status);
create index idx_roles_order on roles(display_order, created_at desc);

-- ============ DOCTORS ============
create table doctors (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  name text not null,
  email text not null,
  phone text not null,
  country country_code not null,
  specialty text not null,
  experience text not null,
  moh_status moh_status not null,
  languages text not null,
  preferred_locations text,
  notes text,

  status doctor_status not null default 'new',
  source text default 'website',
  internal_notes text,
  cv_url text,

  matched_role_id uuid references roles(id) on delete set null
);

create index idx_doctors_status on doctors(status);
create index idx_doctors_specialty on doctors(specialty);
create index idx_doctors_created on doctors(created_at desc);

-- ============ AUTO-UPDATE TIMESTAMPS ============
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger doctors_updated before update on doctors
  for each row execute function set_updated_at();
create trigger hospitals_updated before update on hospitals
  for each row execute function set_updated_at();
create trigger roles_updated before update on roles
  for each row execute function set_updated_at();

-- ============ RLS POLICIES ============
alter table doctors enable row level security;
alter table hospitals enable row level security;
alter table roles enable row level security;

-- PUBLIC: only roles with status='live' are readable
create policy "Public can read live roles"
  on roles for select
  using (status = 'live');

-- PUBLIC: anonymous can insert doctor / hospital submissions.
-- (API routes use the service-role client, so this is belt-and-suspenders.)
create policy "Anyone can submit doctor profile"
  on doctors for insert
  with check (true);

create policy "Anyone can submit hospital intake"
  on hospitals for insert
  with check (true);

-- ADMIN: any authenticated user can manage everything.
-- (v1 has a single admin user — no role separation needed yet.)
create policy "Authenticated can read all doctors"
  on doctors for select to authenticated using (true);
create policy "Authenticated can update doctors"
  on doctors for update to authenticated using (true);
create policy "Authenticated can delete doctors"
  on doctors for delete to authenticated using (true);

create policy "Authenticated can read all hospitals"
  on hospitals for select to authenticated using (true);
create policy "Authenticated can update hospitals"
  on hospitals for update to authenticated using (true);
create policy "Authenticated can delete hospitals"
  on hospitals for delete to authenticated using (true);

create policy "Authenticated can manage roles"
  on roles for all to authenticated using (true) with check (true);

-- ============ STORAGE: CV uploads ============
insert into storage.buckets (id, name, public)
values ('cvs', 'cvs', false)
on conflict (id) do nothing;

create policy "Anyone can upload CV"
  on storage.objects for insert
  with check (bucket_id = 'cvs');

create policy "Authenticated can read CVs"
  on storage.objects for select to authenticated
  using (bucket_id = 'cvs');

-- ============ SEED DATA ============
insert into roles (slug, title, specialty, city, country, short_description, display_company, is_confidential, is_featured, status, display_order) values
  ('dermatologist-kuwait-aesthetic', 'Dermatologist — Aesthetic Injectables', 'Dermatology', 'Kuwait City', 'kuwait', 'Leading private medical group · Strong demand · Confidential', 'Leading private medical group', true, true, 'live', 1),
  ('general-dentist-riyadh', 'General Dentist', 'Dentistry', 'Riyadh', 'saudi', 'Multi-branch dental group · MOH license required', 'Multi-branch dental group', true, false, 'live', 2),
  ('obgyn-dubai', 'OB/GYN Consultant', 'OB/GYN', 'Dubai', 'uae', 'Women''s health center · Arabic strongly preferred', 'Women''s health center', true, false, 'live', 3),
  ('orthodontist-kuwait', 'Orthodontist', 'Orthodontics', 'Kuwait City', 'kuwait', 'Specialty dental group · Full-time, established practice', 'Specialty dental group', true, false, 'live', 4),
  ('plastic-surgeon-doha', 'Plastic Surgeon', 'Plastic Surgery', 'Doha', 'qatar', 'Aesthetic surgery clinic · Confidential search', 'Aesthetic surgery clinic', true, false, 'live', 5),
  ('pediatrician-abudhabi', 'Pediatrician', 'Pediatrics', 'Abu Dhabi', 'uae', 'Family medical center · New facility opening', 'Family medical center', true, false, 'live', 6);
