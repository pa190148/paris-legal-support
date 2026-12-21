-- Run in Supabase: SQL Editor > New query
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  firm text,
  state text,
  service text,
  message text not null,
  status text not null default 'new'
);

-- Lock the table down: only the server (service role key) can touch it.
alter table public.inquiries enable row level security;
-- No policies = no access for anon/authenticated roles. Service role bypasses RLS.

-- If the table already exists from before this column was added, run this once:
alter table public.inquiries add column if not exists state text;
