-- Add cross-user profile cosmetic columns for Nexus Motion Studio
-- (avatar_frame, name_plate, profile_effect, and jsonb cosmetics bundle).
-- Safe to run multiple times in Supabase Dashboard -> SQL Editor.

alter table public.profiles
  add column if not exists avatar_frame text not null default '',
  add column if not exists name_plate text not null default '',
  add column if not exists profile_effect text not null default '',
  add column if not exists cosmetics jsonb not null default '{}'::jsonb;
