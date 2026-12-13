-- NESTORA HelpDesk. Run once in Supabase: SQL Editor -> New query -> paste -> Run.
-- Design rule: students can READ and REPORT directly, but they can only WRITE questions and
-- answers through our server route (which filters content, rate limits and applies sanctions).
-- That is why there are no insert policies on questions/answers.

create extension if not exists pgcrypto;

create or replace function helpdesk_is_admin() returns boolean
language sql stable as $$
  select coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin'
$$;

/* ---------- Tables ---------- */

create table if not exists helpdesk_questions (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references auth.users(id) on delete cascade,
  author_name text not null,
  author_year int,
  is_anonymous boolean not null default false,
  mentors_only boolean not null default false,
  category text not null check (category in ('academics','tech','projects','campus','placements','wellbeing')),
  title text not null check (char_length(title) between 10 and 150),
  body text not null check (char_length(body) between 20 and 3000),
  accepted_answer_id uuid,
  status text not null default 'visible' check (status in ('visible','hidden','removed')),
  created_at timestamptz not null default now()
);

create table if not exists helpdesk_answers (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references helpdesk_questions(id) on delete cascade,
  author_id uuid not null references auth.users(id) on delete cascade,
  author_name text not null,
  author_year int,
  body text not null check (char_length(body) between 5 and 3000),
  helpful_count int not null default 0,
  status text not null default 'visible' check (status in ('visible','hidden','removed')),
  created_at timestamptz not null default now()
);

create table if not exists helpdesk_votes (
  answer_id uuid not null references helpdesk_answers(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  primary key (answer_id, user_id)
);

create table if not exists helpdesk_reports (
  id uuid primary key default gen_random_uuid(),
  target_type text not null check (target_type in ('question','answer')),
  target_id uuid not null,
  reporter_id uuid not null references auth.users(id) on delete cascade,
  reason text not null check (reason in ('harassment','sexual','abuse','spam','harmful','other')),
  details text check (char_length(details) <= 500),
  created_at timestamptz not null default now(),
  unique (target_type, target_id, reporter_id)
);

create table if not exists helpdesk_sanctions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  strikes int not null default 0,
  muted_until timestamptz,
  banned boolean not null default false,
  updated_at timestamptz not null default now()
);

create index if not exists helpdesk_q_created on helpdesk_questions (created_at desc);
create index if not exists helpdesk_a_question on helpdesk_answers (question_id);

/* ---------- Row level security ---------- */

alter table helpdesk_questions enable row level security;
alter table helpdesk_answers   enable row level security;
alter table helpdesk_votes     enable row level security;
alter table helpdesk_reports   enable row level security;
alter table helpdesk_sanctions enable row level security;

-- Base question table: only the author or an admin can read it directly.
-- Everyone else reads the safe view below (which hides who asked anonymously).
create policy q_select_own_or_admin on helpdesk_questions for select
  using (author_id = auth.uid() or helpdesk_is_admin());
create policy q_admin_update on helpdesk_questions for update
  using (helpdesk_is_admin()) with check (helpdesk_is_admin());

create policy a_select on helpdesk_answers for select
  using (status = 'visible' or author_id = auth.uid() or helpdesk_is_admin());
create policy a_admin_update on helpdesk_answers for update
  using (helpdesk_is_admin()) with check (helpdesk_is_admin());

create policy v_select_own on helpdesk_votes for select using (user_id = auth.uid());
create policy v_insert on helpdesk_votes for insert with check (
  user_id = auth.uid()
  and not exists (select 1 from helpdesk_answers a where a.id = answer_id and a.author_id = auth.uid())
);
create policy v_delete_own on helpdesk_votes for delete using (user_id = auth.uid());

create policy r_insert on helpdesk_reports for insert with check (reporter_id = auth.uid());
create policy r_admin_select on helpdesk_reports for select using (helpdesk_is_admin());

-- helpdesk_sanctions has no policies on purpose: only the server (service role) can touch it.

/* ---------- Public view: hides identity of anonymous askers ---------- */
-- This view runs with the owner's rights so it can show visible questions to everyone.
-- Supabase may show a "security definer view" notice. That is intended here.

create or replace view helpdesk_questions_public as
select
  q.id,
  case when q.is_anonymous then null else q.author_id end as author_id,
  case when q.is_anonymous then 'Anonymous student' else q.author_name end as author_name,
  case when q.is_anonymous then null else q.author_year end as author_year,
  q.is_anonymous,
  q.mentors_only,
  q.category,
  q.title,
  q.body,
  q.accepted_answer_id,
  q.created_at,
  (q.author_id = auth.uid()) as is_mine,
  (select count(*) from helpdesk_answers a where a.question_id = q.id and a.status = 'visible') as answer_count
from helpdesk_questions q
where q.status = 'visible';

grant select on helpdesk_questions_public to authenticated;

/* ---------- Triggers and functions ---------- */

-- Keep helpful_count in sync with votes.
create or replace function helpdesk_sync_votes() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    update helpdesk_answers set helpful_count = helpful_count + 1 where id = new.answer_id;
  else
    update helpdesk_answers set helpful_count = greatest(helpful_count - 1, 0) where id = old.answer_id;
  end if;
  return null;
end $$;

drop trigger if exists helpdesk_votes_sync on helpdesk_votes;
create trigger helpdesk_votes_sync after insert or delete on helpdesk_votes
  for each row execute function helpdesk_sync_votes();

-- Auto-hide: 2 different reporters for harassment/sexual content, 3 for everything else.
-- Hidden content stays hidden until an admin reviews it (set status back to 'visible' to restore).
create or replace function helpdesk_after_report() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  n int;
  needed int := case when new.reason in ('harassment','sexual') then 2 else 3 end;
begin
  select count(distinct reporter_id) into n
  from helpdesk_reports where target_type = new.target_type and target_id = new.target_id;

  if n >= needed then
    if new.target_type = 'question' then
      update helpdesk_questions set status = 'hidden' where id = new.target_id and status = 'visible';
    else
      update helpdesk_answers set status = 'hidden' where id = new.target_id and status = 'visible';
    end if;
  end if;
  return new;
end $$;

drop trigger if exists helpdesk_reports_hide on helpdesk_reports;
create trigger helpdesk_reports_hide after insert on helpdesk_reports
  for each row execute function helpdesk_after_report();

-- Only the person who asked can mark an answer as accepted.
create or replace function accept_answer(p_question uuid, p_answer uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  update helpdesk_questions set accepted_answer_id = p_answer
  where id = p_question and author_id = auth.uid()
    and exists (select 1 from helpdesk_answers a where a.id = p_answer and a.question_id = p_question);
  if not found then raise exception 'not allowed'; end if;
end $$;

grant execute on function accept_answer(uuid, uuid) to authenticated;

/* ---------- Make yourself the admin ---------- */
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
where email = 'cloudplatform345@gmail.com';

-- Reports waiting for review (keep commented):
-- select r.created_at, r.target_type, r.target_id, r.reason, r.details from helpdesk_reports r order by created_at desc;