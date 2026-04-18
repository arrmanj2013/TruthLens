create table if not exists public.user_scores (
  user_id uuid primary key,
  email text not null,
  attempted_count integer not null default 0,
  correct_count integer not null default 0,
  score_points integer not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.user_scores enable row level security;

create policy "Users can read leaderboard"
on public.user_scores
for select
using (true);

create policy "Users can insert own score row"
on public.user_scores
for insert
with check (auth.uid() = user_id);

create policy "Users can update own score row"
on public.user_scores
for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);
