-- =========================================================
-- Portfolio database: run this ONCE in Supabase → SQL Editor
-- Security model:
--   * Everyone (visitors) can READ portfolio content.
--   * Only users listed in public.admins can CREATE / UPDATE / DELETE.
--   * Visitors can only INSERT contact messages, never read them.
-- =========================================================

create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.admins enable row level security;
create policy "admins can see themselves" on public.admins for select to authenticated using (user_id = auth.uid());

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

create table if not exists public.profile (
  id int primary key default 1 check (id = 1),           -- single row
  name text not null default '', roles text[] not null default '{}',
  intro text default '', bio_lead text default '', bio_body text default '',
  location text default '', programme text default '', languages text default '', availability text default '',
  email text default '', linkedin_url text default '', github_user text default '',
  photo_url text default '', resume_url text default '',
  song_title text default '', song_desc text default '', song_url text default '',
  updated_at timestamptz default now()
);

create table if not exists public.qualities (
  id bigint generated always as identity primary key,
  title text not null, icon text default 'sparkles', example text default '', sort int default 0
);
create table if not exists public.education (
  id bigint generated always as identity primary key,
  period text default '', title text not null, institution text default '',
  tags text[] default '{}', points text[] default '{}', sort int default 0
);
create table if not exists public.projects (
  id bigint generated always as identity primary key,
  title text not null, category text default 'other' check (category in ('web','mobile','design','data','other')),
  icon text default 'folder-open', year text default '', role text default '', team text default '',
  summary text default '', detail text default '', tools text[] default '{}',
  image_url text default '', link_url text default '', sort int default 0
);
create table if not exists public.skills (
  id bigint generated always as identity primary key,
  name text not null, grp text default 'technical' check (grp in ('technical','design','tool','learning')),
  level int default 50 check (level between 0 and 100), evidence text default '', sort int default 0
);
create table if not exists public.certificates (
  id bigint generated always as identity primary key,
  title text not null, issuer text default '', year text default '',
  icon text default 'award', image_url text default '', sort int default 0,
  category text not null default 'certification' check (category in ('certification','award','competition')),
  description text default ''
);
create table if not exists public.hobbies (
  id bigint generated always as identity primary key,
  title text not null, icon text default 'sparkles', description text default '', sort int default 0
);
create table if not exists public.gallery (
  id bigint generated always as identity primary key,
  caption text default '', image_url text default '', sort int default 0
);
create table if not exists public.messages (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 2 and 80),
  email text not null check (char_length(email) <= 120 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  subject text not null check (char_length(subject) <= 60),
  message text not null check (char_length(message) between 10 and 600),
  is_read boolean default false,
  created_at timestamptz default now()
);

-- Row Level Security: public read, admin write
do $$
declare t text;
begin
  foreach t in array array['profile','qualities','education','projects','skills','certificates','hobbies','gallery'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy "public read" on public.%I for select to anon, authenticated using (true)', t);
    execute format('create policy "admin insert" on public.%I for insert to authenticated with check (public.is_admin())', t);
    execute format('create policy "admin update" on public.%I for update to authenticated using (public.is_admin()) with check (public.is_admin())', t);
    execute format('create policy "admin delete" on public.%I for delete to authenticated using (public.is_admin())', t);
  end loop;
end $$;

alter table public.messages enable row level security;
create policy "anyone can send" on public.messages for insert to anon, authenticated
  with check (is_read = false);
create policy "admin reads messages" on public.messages for select to authenticated using (public.is_admin());
create policy "admin updates messages" on public.messages for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin deletes messages" on public.messages for delete to authenticated using (public.is_admin());

-- Explicit API permissions (needed when "Grant API access to new tables automatically" is off).
-- These only open the door; the row level security policies above decide what each role may actually do.
grant usage on schema public to anon, authenticated;
grant select on public.profile, public.qualities, public.education, public.projects, public.skills,
  public.certificates, public.hobbies, public.gallery to anon, authenticated;
grant insert, update, delete on public.profile, public.qualities, public.education, public.projects, public.skills,
  public.certificates, public.hobbies, public.gallery to authenticated;
grant insert on public.messages to anon, authenticated;
grant select, update, delete on public.messages to authenticated;
grant select on public.admins to authenticated;
grant usage on all sequences in schema public to anon, authenticated;
grant execute on function public.is_admin() to anon, authenticated;

-- Storage bucket for images, résumé and song clip (public read, admin write)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 15728640,
  array['image/png','image/jpeg','image/webp','image/gif','image/svg+xml','application/pdf','audio/mpeg','audio/mp4','audio/ogg','audio/wav'])
on conflict (id) do nothing;
create policy "admin uploads media" on storage.objects for insert to authenticated with check (bucket_id = 'media' and public.is_admin());
create policy "admin updates media" on storage.objects for update to authenticated using (bucket_id = 'media' and public.is_admin());
create policy "admin deletes media" on storage.objects for delete to authenticated using (bucket_id = 'media' and public.is_admin());
