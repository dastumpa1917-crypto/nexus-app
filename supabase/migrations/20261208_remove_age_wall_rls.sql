-- Remove age_group restrictions from RLS policies so any authenticated user
-- (u18 or 18+) can view profiles, send friend requests, DM, and interact across age groups.
-- Run in Supabase Dashboard -> SQL Editor (or via `supabase db push`).

-- 1. Profiles: any authenticated non-blocked user can view profiles
drop policy if exists "profiles_select_same_age" on public.profiles;
drop policy if exists "profiles_select_all_authenticated" on public.profiles;
create policy "profiles_select_all_authenticated" on public.profiles
  for select to authenticated
  using (not public.is_blocked(auth.uid(), id));

-- 2. Friend Requests: allow requests between any non-blocked authenticated users
drop policy if exists "fr_insert_same_age" on public.friend_requests;
drop policy if exists "fr_insert_authenticated" on public.friend_requests;
create policy "fr_insert_authenticated" on public.friend_requests
  for insert to authenticated
  with check (
    auth.uid() = from_user
    and from_user <> to_user
    and not public.is_blocked(from_user, to_user)
  );

-- 3. Quickls / Stories: visible to self and friends regardless of age_group
drop policy if exists "quickls_select_friends" on public.quickls;
create policy "quickls_select_friends" on public.quickls
  for select to authenticated
  using (user_id = auth.uid() or public.are_friends(auth.uid(), user_id));

drop policy if exists "quickls_insert_own" on public.quickls;
create policy "quickls_insert_own" on public.quickls
  for insert to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "quickls_update_friends" on public.quickls;
create policy "quickls_update_friends" on public.quickls
  for update to authenticated
  using (user_id = auth.uid() or public.are_friends(auth.uid(), user_id));

-- 4. Notes: visible to self and friends regardless of age_group
drop policy if exists "notes_select_friends" on public.notes;
create policy "notes_select_friends" on public.notes
  for select to authenticated
  using (user_id = auth.uid() or public.are_friends(auth.uid(), user_id));

drop policy if exists "notes_upsert_own" on public.notes;
create policy "notes_upsert_own" on public.notes
  for insert to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "notes_update_own" on public.notes;
create policy "notes_update_own" on public.notes
  for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 5. Media Posts & Comments: public or friends/self regardless of age_group
drop policy if exists "media_posts_select" on public.media_posts;
create policy "media_posts_select" on public.media_posts
  for select to authenticated
  using (
    not public.is_blocked(auth.uid(), user_id)
    and (
      visibility = 'public'
      or user_id = auth.uid()
      or public.are_friends(auth.uid(), user_id)
    )
  );

drop policy if exists "media_posts_insert_own" on public.media_posts;
create policy "media_posts_insert_own" on public.media_posts
  for insert to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "media_posts_update_counts" on public.media_posts;
create policy "media_posts_update_counts" on public.media_posts
  for update to authenticated
  using (not public.is_blocked(auth.uid(), user_id));

drop policy if exists "post_comments_select" on public.post_comments;
create policy "post_comments_select" on public.post_comments
  for select to authenticated
  using (
    exists (
      select 1 from public.media_posts mp
      where mp.id = post_id
        and not public.is_blocked(auth.uid(), mp.user_id)
        and (
          mp.visibility = 'public'
          or mp.user_id = auth.uid()
          or public.are_friends(auth.uid(), mp.user_id)
        )
    )
  );

-- 6. Open Media Videos & Comments: public or friends/self regardless of age_group
drop policy if exists "open_media_select" on public.open_media_videos;
create policy "open_media_select" on public.open_media_videos
  for select to authenticated
  using (
    not public.is_blocked(auth.uid(), user_id)
    and (
      visibility = 'public'
      or user_id = auth.uid()
      or public.are_friends(auth.uid(), user_id)
    )
  );

drop policy if exists "open_media_insert_own" on public.open_media_videos;
create policy "open_media_insert_own" on public.open_media_videos
  for insert to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "open_media_update_metrics" on public.open_media_videos;
create policy "open_media_update_metrics" on public.open_media_videos
  for update to authenticated
  using (not public.is_blocked(auth.uid(), user_id));

drop policy if exists "video_comments_select" on public.video_comments;
create policy "video_comments_select" on public.video_comments
  for select to authenticated
  using (
    exists (
      select 1 from public.open_media_videos v
      where v.id = video_id
        and not public.is_blocked(auth.uid(), v.user_id)
        and (
          v.visibility = 'public'
          or v.user_id = auth.uid()
          or public.are_friends(auth.uid(), v.user_id)
        )
    )
  );
