-- 0001_init.sql
-- Run this entire file in the Supabase SQL Editor (Dashboard > SQL Editor > New query).

-- 1. profiles table -----------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  subscription_status text not null default 'free' check (subscription_status in ('free', 'active')),
  stripe_customer_id text,
  stripe_subscription_id text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- 2. Auto-create profile row on signup -----------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 3. watchlist_items table ------------------------------------------------
create table if not exists public.watchlist_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  symbol text not null,
  name text not null,
  created_at timestamptz not null default now(),
  unique (user_id, symbol)
);

alter table public.watchlist_items enable row level security;

create policy "Users can view their own watchlist items"
  on public.watchlist_items for select
  using (auth.uid() = user_id);

create policy "Users can insert their own watchlist items"
  on public.watchlist_items for insert
  with check (auth.uid() = user_id);

create policy "Users can delete their own watchlist items"
  on public.watchlist_items for delete
  using (auth.uid() = user_id);
