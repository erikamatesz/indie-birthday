-- Indie Birthday: rode este arquivo no SQL Editor do Supabase.

create table if not exists public.birthdays (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  day smallint not null check (day between 1 and 31),
  month smallint not null check (month between 1 and 12),
  year smallint check (year between 1900 and 2100),
  color text not null default 'pink',
  created_at timestamptz not null default now()
);

create index if not exists birthdays_user_id_idx on public.birthdays (user_id);

alter table public.birthdays enable row level security;

-- Cada pessoa só enxerga e altera os próprios aniversários.
drop policy if exists "select own" on public.birthdays;
create policy "select own" on public.birthdays
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "insert own" on public.birthdays;
create policy "insert own" on public.birthdays
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "update own" on public.birthdays;
create policy "update own" on public.birthdays
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "delete own" on public.birthdays;
create policy "delete own" on public.birthdays
  for delete to authenticated using ((select auth.uid()) = user_id);
