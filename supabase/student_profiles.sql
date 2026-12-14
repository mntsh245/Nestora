-- NESTORA student profiles. Run in Supabase SQL Editor AFTER supabase/helpdesk.sql
-- (reuses helpdesk_is_admin()).
--
-- Only the EDITABLE parts live here. Name, college, branch and year come from the verified
-- signup and are read-only in the app, so nobody can change them to impersonate someone.
-- Profiles are private: only the owner (and an admin) can read a row.

create table if not exists student_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  headline text check (char_length(headline) <= 80),
  bio text check (char_length(bio) <= 300),
  skills text[] not null default '{}' check (cardinality(skills) <= 15),
  interests text[] not null default '{}' check (cardinality(interests) <= 10),
  links jsonb not null default '[]'::jsonb check (pg_column_size(links) < 2000),
  projects jsonb not null default '[]'::jsonb check (pg_column_size(projects) < 4000),
  updated_at timestamptz not null default now()
);

alter table student_profiles enable row level security;

create policy sp_select_own on student_profiles for select using (user_id = auth.uid() or helpdesk_is_admin());
create policy sp_insert_own on student_profiles for insert with check (user_id = auth.uid());
create policy sp_update_own on student_profiles for update using (user_id = auth.uid()) with check (user_id = auth.uid());