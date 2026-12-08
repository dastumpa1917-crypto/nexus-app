-- Allow text-only posts in public.media_posts without requiring a non-empty media column
alter table public.media_posts
  alter column media drop not null;
