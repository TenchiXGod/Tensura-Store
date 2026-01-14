-- Create users metadata table (links to auth.users)
create table if not exists public.users (
  id uuid primary key references auth.users on delete cascade,
  role text not null default 'user',
  created_at timestamptz default now()
);

-- Files metadata
create table if not exists public.files (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  path text not null,
  category text,
  size bigint,
  uploader_id uuid references auth.users,
  download_count integer default 0,
  created_at timestamptz default now()
);

-- Downloads history
create table if not exists public.downloads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users,
  file_id uuid references public.files,
  downloaded_at timestamptz default now()
);

-- Indexes
create index if not exists idx_files_category on public.files(category);
create index if not exists idx_downloads_user on public.downloads(user_id);
