-- Record public.media_reels table, RLS policies, and Realtime publications
-- so migrations match the live Supabase project (sjiqoutzldthztgtqajd).
-- Safe to run multiple times in Supabase Dashboard -> SQL Editor.

create table if not exists public.media_reels (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  reel_code text not null,
  original_url text not null,
  caption text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists idx_media_reels_created on public.media_reels(created_at desc);

alter table public.media_reels enable row level security;

drop policy if exists "media_reels_select_auth" on public.media_reels;
create policy "media_reels_select_auth" on public.media_reels
  for select to authenticated
  using (not public.is_blocked(auth.uid(), user_id));

drop policy if exists "media_reels_insert_own" on public.media_reels;
create policy "media_reels_insert_own" on public.media_reels
  for insert to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "media_reels_delete_own_or_owner" on public.media_reels;
create policy "media_reels_delete_own_or_owner" on public.media_reels
  for delete to authenticated
  using (
    auth.uid() = user_id
    or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'owner')
  );

do $$
declare
  t text;
begin
  foreach t in array array['profiles','media_reels']
  loop
    begin
      execute format('alter publication supabase_realtime add table public.%I', t);
    exception when duplicate_object then null;
    end;
  end loop;
end $$;
