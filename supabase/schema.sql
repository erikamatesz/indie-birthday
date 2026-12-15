-- Indie Birthday: rode este arquivo no SQL Editor do Supabase.

create table if not exists public.birthdays (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  day smallint not null check (day between 1 and 31),
  month smallint not null check (month between 1 and 12),
  year smallint check (year between 1900 and 2100),
  color text not null default 'pink',
  relationship text check (char_length(relationship) <= 40),
  gifts text check (char_length(gifts) <= 500),
  whatsapp text check (whatsapp ~ '^[0-9]{8,15}$'),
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

-- Campos opcionais (v2). Se você já tinha rodado este arquivo antes,
-- pode rodá-lo inteiro de novo: tudo aqui é idempotente.
alter table public.birthdays add column if not exists relationship text check (char_length(relationship) <= 40);
alter table public.birthdays add column if not exists gifts text check (char_length(gifts) <= 500);
alter table public.birthdays add column if not exists whatsapp text check (whatsapp ~ '^[0-9]{8,15}$');

-- Relações unificadas (v3): uma entrada para os dois gêneros
-- (Amiga / Amigo = Friend). Converte os códigos antigos; rodar de novo não faz nada.
update public.birthdays set relationship = case relationship
    when 'friend_m' then 'friend'
    when 'friend_f' then 'friend'
    when 'best_friend_m' then 'best_friend'
    when 'best_friend_f' then 'best_friend'
    when 'cousin_m' then 'cousin'
    when 'cousin_f' then 'cousin'
    when 'neighbor_m' then 'neighbor'
    when 'neighbor_f' then 'neighbor'
    when 'teacher_m' then 'teacher'
    when 'teacher_f' then 'teacher'
  end
where relationship in (
  'friend_m', 'friend_f', 'best_friend_m', 'best_friend_f', 'cousin_m',
  'cousin_f', 'neighbor_m', 'neighbor_f', 'teacher_m', 'teacher_f'
);

-- v4: permite que a pessoa exclua a própria conta pelo app (Configurações > Excluir minha conta).
-- Apagar o usuário em auth.users também apaga os aniversários dele (on delete cascade).
create or replace function public.delete_own_account()
returns void
language sql
security definer
set search_path = ''
as $$
  delete from auth.users where id = auth.uid();
$$;

revoke all on function public.delete_own_account() from public, anon;
grant execute on function public.delete_own_account() to authenticated;
