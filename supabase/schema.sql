-- Run this once in Supabase SQL Editor (https://supabase.com/dashboard -> SQL Editor)
-- Creates one compact table for syncing per-subject Study Hub progress across devices.

create table if not exists public.study_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  subject_id text not null,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, subject_id)
);

alter table public.study_progress enable row level security;

drop policy if exists "Users read own progress" on public.study_progress;
create policy "Users read own progress"
  on public.study_progress for select
  using (auth.uid() = user_id);

drop policy if exists "Users insert own progress" on public.study_progress;
create policy "Users insert own progress"
  on public.study_progress for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users update own progress" on public.study_progress;
create policy "Users update own progress"
  on public.study_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users delete own progress" on public.study_progress;
create policy "Users delete own progress"
  on public.study_progress for delete
  using (auth.uid() = user_id);
