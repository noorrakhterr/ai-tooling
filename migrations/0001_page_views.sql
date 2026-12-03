create table if not exists page_views (
  id uuid primary key default gen_random_uuid(),
  "userEmail" text not null,
  page text not null,
  created_at timestamptz not null default now()
);
