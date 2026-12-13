-- NESTORA community group links. Run in Supabase SQL Editor AFTER supabase/helpdesk.sql
-- (this file reuses the helpdesk_is_admin() function created there).
-- As with the HelpDesk, students can only READ and REPORT directly. Adding a group goes through
-- our server route, which checks that the link is a real group invite link and filters the text.

create table if not exists community_groups (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references auth.users(id) on delete cascade,
  author_name text not null,
  author_year int,
  platform text not null check (platform in ('whatsapp','telegram','discord')),
  invite_url text not null unique,
  name text not null check (char_length(name) between 4 and 80),
  description text not null check (char_length(description) between 10 and 400),
  category text not null check (category in ('college','branch','year','subject','hostel','club','hackathon','placements','other')),
  college_domain text not null,                 -- e.g. bbditm.ac.in, taken from the poster's verified email
  open_to_all boolean not null default false,   -- false = only students of the same college can see it
  is_featured boolean not null default false,   -- set true yourself for official college groups
  status text not null default 'visible' check (status in ('visible','hidden','removed')),
  created_at timestamptz not null default now()
);

create table if not exists community_group_reports (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references community_groups(id) on delete cascade,
  reporter_id uuid not null references auth.users(id) on delete cascade,
  reason text not null check (reason in ('scam','adult','harassment','spam','dead','other')),
  details text check (char_length(details) <= 500),
  created_at timestamptz not null default now(),
  unique (group_id, reporter_id)
);

create index if not exists community_groups_created on community_groups (created_at desc);

alter table community_groups enable row level security;
alter table community_group_reports enable row level security;

-- You see: your own listings, groups of your own college, and groups marked "open to all colleges".
create policy g_select on community_groups for select using (
  author_id = auth.uid()
  or helpdesk_is_admin()
  or (
    status = 'visible'
    and (open_to_all or college_domain = lower(split_part(coalesce(auth.jwt() ->> 'email', ''), '@', 2)))
  )
);
create policy g_admin_update on community_groups for update
  using (helpdesk_is_admin()) with check (helpdesk_is_admin());

create policy gr_insert on community_group_reports for insert with check (reporter_id = auth.uid());
create policy gr_admin_select on community_group_reports for select using (helpdesk_is_admin());

-- Auto-hide: 2 different reporters for scam / adult / harassment, 3 for everything else.
-- An admin can restore a group by setting status back to 'visible'.
create or replace function community_after_report() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  n int;
  needed int := case when new.reason in ('scam','adult','harassment') then 2 else 3 end;
begin
  select count(distinct reporter_id) into n from community_group_reports where group_id = new.group_id;
  if n >= needed then
    update community_groups set status = 'hidden' where id = new.group_id and status = 'visible';
  end if;
  return new;
end $$;

drop trigger if exists community_reports_hide on community_group_reports;
create trigger community_reports_hide after insert on community_group_reports
  for each row execute function community_after_report();

-- Lets the person who shared a group remove it (they cannot un-hide a reported one).
create or replace function remove_my_group(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  update community_groups set status = 'removed' where id = p_id and author_id = auth.uid();
  if not found then raise exception 'not allowed'; end if;
end $$;

grant execute on function remove_my_group(uuid) to authenticated;

/* Mark an official college group as featured (shows first, with an "Official" badge):
update community_groups set is_featured = true where invite_url = 'https://chat.whatsapp.com/XXXXXXXX';
*/