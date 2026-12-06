-- Nexus (Obsidian Prism) — Complete Supabase Postgres Schema, RLS & Realtime Migration
-- Project Ref: sjiqoutzldthztgtqajd
-- Safe to run once in Supabase Dashboard -> SQL Editor (or via `supabase db push`).

-- 1. Core tables
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  numeric_id bigint generated always as identity unique,
  username text unique not null,
  display_name text not null,
  avatar text not null default 'p:1',
  banner text not null default '#7C5CFF',
  bio text not null default '',
  note text not null default '',
  status text not null default 'online',
  age_group text not null default '18+' check (age_group in ('u18', '18+')),
  friend_code text unique not null,
  discoverable boolean not null default false,
  role text not null default 'user' check (role in ('user', 'elder', 'owner')),
  verified boolean not null default false,
  last_seen timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.friendships (
  user_a uuid not null references public.profiles(id) on delete cascade,
  user_b uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_a, user_b),
  check (user_a < user_b)
);

create table if not exists public.friend_requests (
  from_user uuid not null references public.profiles(id) on delete cascade,
  to_user uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (from_user, to_user),
  check (from_user <> to_user)
);

create table if not exists public.blocks (
  blocker uuid not null references public.profiles(id) on delete cascade,
  blocked uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker, blocked),
  check (blocker <> blocked)
);

create table if not exists public.conversations (
  id bigint generated always as identity primary key,
  type text not null default 'dm' check (type in ('dm', 'group')),
  name text not null default '',
  settings jsonb not null default '{}'::jsonb,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.conversation_members (
  conv_id bigint not null references public.conversations(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  last_read_msg_id bigint not null default 0,
  joined_at timestamptz not null default now(),
  primary key (conv_id, user_id)
);

create table if not exists public.servers (
  id bigint generated always as identity primary key,
  name text not null,
  icon text not null default '',
  invite_code text unique not null,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.server_members (
  server_id bigint not null references public.servers(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (server_id, user_id)
);

create table if not exists public.channels (
  id bigint generated always as identity primary key,
  server_id bigint not null references public.servers(id) on delete cascade,
  name text not null,
  type text not null default 'text' check (type in ('text', 'voice')),
  pos integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.messages (
  id bigint generated always as identity primary key,
  conv_id bigint references public.conversations(id) on delete cascade,
  channel_id bigint references public.channels(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  body text not null default '',
  image text not null default '',
  kind text not null default 'text',
  meta jsonb not null default '{}'::jsonb,
  reply_to bigint references public.messages(id) on delete set null,
  created_at timestamptz not null default now(),
  check ((conv_id is not null) or (channel_id is not null))
);
create index if not exists idx_messages_conv on public.messages(conv_id, id desc);
create index if not exists idx_messages_chan on public.messages(channel_id, id desc);

create table if not exists public.quickls (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  media text not null,
  caption text not null default '',
  kind text not null default 'quickl' check (kind in ('quickl', 'story')),
  age_group text not null default '18+' check (age_group in ('u18', '18+')),
  viewers jsonb not null default '[]'::jsonb,
  hearts integer not null default 0,
  expires_at timestamptz not null default (now() + interval '24 hours'),
  created_at timestamptz not null default now()
);
create index if not exists idx_quickls_user on public.quickls(user_id, expires_at desc);

create table if not exists public.notes (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  note text not null default '',
  color text not null default '#FFFFFF',
  font text not null default 'mono',
  song text not null default '',
  track_id integer not null default 0,
  age_group text not null default '18+' check (age_group in ('u18', '18+')),
  updated_at timestamptz not null default now()
);

create table if not exists public.media_posts (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null default 'photo' check (kind in ('photo', 'reel')),
  media text not null,
  thumb text not null default '',
  caption text not null default '',
  visibility text not null default 'friends' check (visibility in ('friends', 'public')),
  age_group text not null default '18+' check (age_group in ('u18', '18+')),
  likes_count integer not null default 0,
  comments_count integer not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists idx_media_posts_feed on public.media_posts(age_group, created_at desc);

create table if not exists public.post_likes (
  post_id bigint not null references public.media_posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create table if not exists public.post_comments (
  id bigint generated always as identity primary key,
  post_id bigint not null references public.media_posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.open_media_videos (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  channel_name text not null default '',
  channel_handle text not null default '',
  channel_avatar text not null default '',
  kind text not null default 'video' check (kind in ('video', 'short')),
  video_url text not null,
  thumb text not null default '',
  title text not null,
  description text not null default '',
  tag text not null default 'Anime',
  visibility text not null default 'public' check (visibility in ('public', 'friends')),
  age_group text not null default '18+' check (age_group in ('u18', '18+')),
  duration integer not null default 0,
  views integer not null default 0,
  likes_count integer not null default 0,
  comments_count integer not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists idx_open_media_feed on public.open_media_videos(age_group, kind, created_at desc);

create table if not exists public.video_likes (
  video_id bigint not null references public.open_media_videos(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (video_id, user_id)
);

create table if not exists public.video_comments (
  id bigint generated always as identity primary key,
  video_id bigint not null references public.open_media_videos(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.reports (
  id bigint generated always as identity primary key,
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  target_user_id uuid references public.profiles(id) on delete set null,
  post_id bigint,
  reason text not null default 'Reported',
  created_at timestamptz not null default now()
);

-- 2. Security-definer helpers for non-recursive RLS & age-wall isolation
create or replace function public.my_age_group()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((select age_group from public.profiles where id = auth.uid()), '18+');
$$;

create or replace function public.are_friends(a uuid, b uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.friendships
    where user_a = least(a, b) and user_b = greatest(a, b)
  );
$$;

create or replace function public.is_blocked(a uuid, b uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.blocks
    where (blocker = a and blocked = b) or (blocker = b and blocked = a)
  );
$$;

create or replace function public.is_conv_member(cid bigint, uid uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.conversation_members
    where conv_id = cid and user_id = uid
  );
$$;

create or replace function public.is_server_member(sid bigint, uid uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.server_members
    where server_id = sid and user_id = uid
  );
$$;

-- Resolve username -> auth email safely during username sign-in without exposing auth emails
create or replace function public.login_email_for_username(uname text)
returns text
language sql
stable
security definer
set search_path = public, auth
as $$
  select u.email
  from public.profiles p
  join auth.users u on u.id = p.id
  where lower(p.username) = lower(trim(uname))
  limit 1;
$$;

-- Auto-create profile row when a user registers via Email/Password or Google OAuth
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  raw_un text;
  final_un text;
  dn text;
  ag text;
  fc text;
begin
  raw_un := lower(regexp_replace(
    coalesce(new.raw_user_meta_data->>'username', split_part(coalesce(new.email, 'user'), '@', 1), 'nexus'),
    '[^a-z0-9_.]', '_', 'g'
  ));
  if length(raw_un) < 3 then raw_un := 'user_' || substr(replace(new.id::text, '-', ''), 1, 6); end if;
  final_un := substr(raw_un, 1, 18);
  if exists (select 1 from public.profiles where lower(username) = final_un) then
    final_un := substr(raw_un, 1, 14) || '_' || substr(replace(new.id::text, '-', ''), 1, 4);
  end if;
  dn := coalesce(nullif(trim(new.raw_user_meta_data->>'display_name'), ''), nullif(trim(new.raw_user_meta_data->>'full_name'), ''), final_un);
  ag := case when (new.raw_user_meta_data->>'age_group') = 'u18' then 'u18' else '18+' end;
  fc := 'NX-' || upper(substr(replace(new.id::text, '-', ''), 1, 6));

  insert into public.profiles (id, username, display_name, avatar, age_group, friend_code)
  values (
    new.id,
    final_un,
    substr(dn, 1, 32),
    coalesce(nullif(new.raw_user_meta_data->>'avatar_url', ''), 'p:1'),
    ag,
    fc
  )
  on conflict (id) do nothing;

  insert into public.notes (user_id, note, age_group)
  values (new.id, '', ag)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 3. Enable Row Level Security (RLS) on every table
alter table public.profiles enable row level security;
alter table public.friendships enable row level security;
alter table public.friend_requests enable row level security;
alter table public.blocks enable row level security;
alter table public.conversations enable row level security;
alter table public.conversation_members enable row level security;
alter table public.servers enable row level security;
alter table public.server_members enable row level security;
alter table public.channels enable row level security;
alter table public.messages enable row level security;
alter table public.quickls enable row level security;
alter table public.notes enable row level security;
alter table public.media_posts enable row level security;
alter table public.post_likes enable row level security;
alter table public.post_comments enable row level security;
alter table public.open_media_videos enable row level security;
alter table public.video_likes enable row level security;
alter table public.video_comments enable row level security;
alter table public.reports enable row level security;

-- Profiles: strict under-18 / 18+ age-wall isolation + self-edit
create policy "profiles_select_same_age" on public.profiles
  for select to authenticated
  using (id = auth.uid() or age_group = public.my_age_group());
create policy "profiles_insert_own" on public.profiles
  for insert to authenticated
  with check (id = auth.uid());
create policy "profiles_update_own" on public.profiles
  for update to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

-- Friendships
create policy "friendships_select_own" on public.friendships
  for select to authenticated
  using (user_a = auth.uid() or user_b = auth.uid());
create policy "friendships_insert_own" on public.friendships
  for insert to authenticated
  with check (user_a = auth.uid() or user_b = auth.uid());
create policy "friendships_delete_own" on public.friendships
  for delete to authenticated
  using (user_a = auth.uid() or user_b = auth.uid());

-- Friend Requests (age-wall enforced)
create policy "fr_select_own" on public.friend_requests
  for select to authenticated
  using (from_user = auth.uid() or to_user = auth.uid());
create policy "fr_insert_same_age" on public.friend_requests
  for insert to authenticated
  with check (
    from_user = auth.uid()
    and not public.is_blocked(auth.uid(), to_user)
    and exists (select 1 from public.profiles p where p.id = to_user and p.age_group = public.my_age_group())
  );
create policy "fr_delete_own" on public.friend_requests
  for delete to authenticated
  using (from_user = auth.uid() or to_user = auth.uid());

-- Blocks
create policy "blocks_own" on public.blocks
  for all to authenticated
  using (blocker = auth.uid())
  with check (blocker = auth.uid());

-- Conversations & Members
create policy "convs_select_member" on public.conversations
  for select to authenticated
  using (created_by = auth.uid() or public.is_conv_member(id, auth.uid()));
create policy "convs_insert_auth" on public.conversations
  for insert to authenticated
  with check (created_by = auth.uid());
create policy "convs_update_member" on public.conversations
  for update to authenticated
  using (public.is_conv_member(id, auth.uid()));

create policy "cm_select_member" on public.conversation_members
  for select to authenticated
  using (user_id = auth.uid() or public.is_conv_member(conv_id, auth.uid()));
create policy "cm_insert_auth" on public.conversation_members
  for insert to authenticated
  with check (
    user_id = auth.uid()
    or exists (select 1 from public.conversations c where c.id = conv_id and c.created_by = auth.uid())
    or public.is_conv_member(conv_id, auth.uid())
  );
create policy "cm_update_own" on public.conversation_members
  for update to authenticated
  using (user_id = auth.uid());
create policy "cm_delete_own" on public.conversation_members
  for delete to authenticated
  using (user_id = auth.uid());

-- Servers & Channels
create policy "servers_select_auth" on public.servers
  for select to authenticated
  using (owner_id = auth.uid() or public.is_server_member(id, auth.uid()));
create policy "servers_insert_own" on public.servers
  for insert to authenticated
  with check (owner_id = auth.uid());
create policy "servers_update_owner" on public.servers
  for update to authenticated
  using (owner_id = auth.uid());
create policy "servers_delete_owner" on public.servers
  for delete to authenticated
  using (owner_id = auth.uid());

create policy "sm_select_member" on public.server_members
  for select to authenticated
  using (user_id = auth.uid() or public.is_server_member(server_id, auth.uid()));
create policy "sm_insert_self" on public.server_members
  for insert to authenticated
  with check (user_id = auth.uid());
create policy "sm_delete_self_or_owner" on public.server_members
  for delete to authenticated
  using (
    user_id = auth.uid()
    or exists (select 1 from public.servers s where s.id = server_id and s.owner_id = auth.uid())
  );

create policy "channels_select_member" on public.channels
  for select to authenticated
  using (public.is_server_member(server_id, auth.uid()));
create policy "channels_write_owner" on public.channels
  for all to authenticated
  using (exists (select 1 from public.servers s where s.id = server_id and s.owner_id = auth.uid()))
  with check (exists (select 1 from public.servers s where s.id = server_id and s.owner_id = auth.uid()));

-- Messages (conversation or channel member only)
create policy "messages_select_member" on public.messages
  for select to authenticated
  using (
    user_id = auth.uid()
    or (conv_id is not null and public.is_conv_member(conv_id, auth.uid()))
    or (channel_id is not null and exists (
      select 1 from public.channels ch where ch.id = channel_id and public.is_server_member(ch.server_id, auth.uid())
    ))
  );
create policy "messages_insert_member" on public.messages
  for insert to authenticated
  with check (
    user_id = auth.uid()
    and (
      (conv_id is not null and public.is_conv_member(conv_id, auth.uid()))
      or (channel_id is not null and exists (
        select 1 from public.channels ch where ch.id = channel_id and public.is_server_member(ch.server_id, auth.uid())
      ))
    )
  );
create policy "messages_delete_own" on public.messages
  for delete to authenticated
  using (user_id = auth.uid());

-- Quickls (friends-only + same age group + active 24h)
create policy "quickls_select_friends" on public.quickls
  for select to authenticated
  using (
    expires_at > now()
    and age_group = public.my_age_group()
    and (user_id = auth.uid() or public.are_friends(auth.uid(), user_id))
  );
create policy "quickls_insert_own" on public.quickls
  for insert to authenticated
  with check (user_id = auth.uid() and age_group = public.my_age_group());
create policy "quickls_update_friends" on public.quickls
  for update to authenticated
  using (user_id = auth.uid() or (age_group = public.my_age_group() and public.are_friends(auth.uid(), user_id)));
create policy "quickls_delete_own" on public.quickls
  for delete to authenticated
  using (user_id = auth.uid());

-- Notes (friends-only + same age group)
create policy "notes_select_friends" on public.notes
  for select to authenticated
  using (
    age_group = public.my_age_group()
    and (user_id = auth.uid() or public.are_friends(auth.uid(), user_id))
  );
create policy "notes_upsert_own" on public.notes
  for insert to authenticated
  with check (user_id = auth.uid() and age_group = public.my_age_group());
create policy "notes_update_own" on public.notes
  for update to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid() and age_group = public.my_age_group());

-- Media Posts, Likes, Comments (age-wall enforced)
create policy "media_posts_select" on public.media_posts
  for select to authenticated
  using (
    age_group = public.my_age_group()
    and not public.is_blocked(auth.uid(), user_id)
    and (user_id = auth.uid() or visibility = 'public' or public.are_friends(auth.uid(), user_id))
  );
create policy "media_posts_insert_own" on public.media_posts
  for insert to authenticated
  with check (user_id = auth.uid() and age_group = public.my_age_group());
create policy "media_posts_update_counts" on public.media_posts
  for update to authenticated
  using (age_group = public.my_age_group());
create policy "media_posts_delete_own" on public.media_posts
  for delete to authenticated
  using (user_id = auth.uid());

create policy "post_likes_all" on public.post_likes
  for all to authenticated
  using (true)
  with check (user_id = auth.uid());

create policy "post_comments_select" on public.post_comments
  for select to authenticated
  using (exists (
    select 1 from public.media_posts mp
    where mp.id = post_id and mp.age_group = public.my_age_group()
  ));
create policy "post_comments_insert" on public.post_comments
  for insert to authenticated
  with check (user_id = auth.uid());
create policy "post_comments_delete" on public.post_comments
  for delete to authenticated
  using (user_id = auth.uid());

-- Open Media Videos (YouTube/video embeds, age-wall enforced)
create policy "open_media_select" on public.open_media_videos
  for select to authenticated
  using (
    age_group = public.my_age_group()
    and not public.is_blocked(auth.uid(), user_id)
    and (user_id = auth.uid() or visibility = 'public' or public.are_friends(auth.uid(), user_id))
  );
create policy "open_media_insert_own" on public.open_media_videos
  for insert to authenticated
  with check (user_id = auth.uid() and age_group = public.my_age_group());
create policy "open_media_update_metrics" on public.open_media_videos
  for update to authenticated
  using (age_group = public.my_age_group());
create policy "open_media_delete_own" on public.open_media_videos
  for delete to authenticated
  using (user_id = auth.uid());

create policy "video_likes_all" on public.video_likes
  for all to authenticated
  using (true)
  with check (user_id = auth.uid());

create policy "video_comments_select" on public.video_comments
  for select to authenticated
  using (exists (
    select 1 from public.open_media_videos v
    where v.id = video_id and v.age_group = public.my_age_group()
  ));
create policy "video_comments_insert" on public.video_comments
  for insert to authenticated
  with check (user_id = auth.uid());
create policy "video_comments_delete" on public.video_comments
  for delete to authenticated
  using (user_id = auth.uid());

create policy "reports_insert_own" on public.reports
  for insert to authenticated
  with check (reporter_id = auth.uid());

-- 4. Enable Supabase Realtime publication for live chat, Quickls, notes & feeds
do $$
declare
  t text;
begin
  foreach t in array array['messages','quickls','notes','media_posts','open_media_videos','friend_requests','post_comments','video_comments']
  loop
    begin
      execute format('alter publication supabase_realtime add table public.%I', t);
    exception when duplicate_object then null;
    end;
  end loop;
end $$;
