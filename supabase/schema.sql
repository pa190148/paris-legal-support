-- Run in Supabase: SQL Editor > New query
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  firm text,
  service text,
  message text not null,
  status text not null default 'new'
);

-- Lock the table down: only the server (service role key) can touch it.
alter table public.inquiries enable row level security;
-- No policies = no access for anon/authenticated roles. Service role bypasses RLS.
