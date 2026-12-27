/* Nexus Supabase Client & Realtime Adapter (100% independent Supabase backend)
   Public client config ONLY — never place secret or service_role keys here. */
(function () {
  'use strict';
  if (window.NXSB) return;

  const SUPABASE_URL = 'https://sjiqoutzldthztgtqajd.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_Y-bIcM5F3q3FV6ZWiTTAQQ_V9StRbgD';

  const create = window.supabase && window.supabase.createClient;
  const sb = create ? create(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  }) : null;

  const uuidByNum = new Map();
  const numByUuid = new Map();
  const profByUuid = new Map();
  const profByNum = new Map();
  let rtChannel = null;
  let meRow = null;
  const myChKey = () => 'nx_my_channel_' + (meRow ? meRow.id : 'anon');

  function parseCosmeticsObj(row, fallbackMeta) {
    let base = {};
    const raw = row && row.cosmetics;
    if (raw && typeof raw === 'object') base = { ...raw };
    else if (typeof raw === 'string' && raw.trim().startsWith('{')) {
      try { base = JSON.parse(raw); } catch {}
    }
    const metaCos = (fallbackMeta && typeof fallbackMeta === 'object') ? fallbackMeta : {};
    return {
      avatar_frame: String((row && row.avatar_frame) || base.avatar_frame || metaCos.avatar_frame || ''),
      name_plate: String((row && row.name_plate) || base.name_plate || metaCos.name_plate || ''),
      profile_effect: String((row && row.profile_effect) || base.profile_effect || metaCos.profile_effect || '')
    };
  }

  function mapProf(row) {
    if (!row) return null;
    const cos = parseCosmeticsObj(row, row._metaCosmetics);
    const p = {
      id: Number(row.numeric_id),
      _uuid: row.id,
      username: row.username || 'user',
      display_name: row.display_name || row.username || 'PARADOX',
      avatar: row.avatar || 'p:1',
      banner: row.banner || '#7C5CFF',
      bio: row.bio || '',
      note: row.note || '',
      status: row.status || 'online',
      age_group: row.age_group || '18+',
      friend_code: row.friend_code || ('NX-' + String(row.id || '').slice(0, 6).toUpperCase()),
      discoverable: row.discoverable ? 1 : 0,
      role: row.role || 'user',
      verified: !!row.verified,
      avatar_frame: cos.avatar_frame,
      name_plate: cos.name_plate,
      profile_effect: cos.profile_effect,
      cosmetics: cos,
      last_seen: row.last_seen ? Date.parse(row.last_seen) : Date.now(),
      created_at: row.created_at ? Date.parse(row.created_at) : Date.now()
    };
    if (p.id && p._uuid) {
      uuidByNum.set(p.id, p._uuid);
      numByUuid.set(p._uuid, p.id);
      profByUuid.set(p._uuid, p);
      profByNum.set(p.id, p);
    }
    return p;
  }

  async function fetchProfilesByUuids(uuids) {
    const missing = [...new Set((uuids || []).filter(Boolean))].filter(u => !profByUuid.has(u));
    if (missing.length && sb) {
      const { data } = await sb.from('profiles').select('*').in('id', missing);
      (data || []).forEach(mapProf);
    }
    return uuids.map(u => profByUuid.get(u)).filter(Boolean);
  }

  async function fetchProfileByNumOrUuid(id) {
    if (!id) return null;
    if (typeof id === 'string' && id.includes('-')) {
      if (profByUuid.has(id)) return profByUuid.get(id);
      const { data } = await sb.from('profiles').select('*').eq('id', id).maybeSingle();
      return data ? mapProf(data) : null;
    }
    const n = Number(id);
    if (profByNum.has(n)) return profByNum.get(n);
    const { data } = await sb.from('profiles').select('*').eq('numeric_id', n).maybeSingle();
    return data ? mapProf(data) : null;
  }

  async function ensureMe(sessionArg) {
    if (!sb) throw new Error('Supabase client failed to load');
    const session = sessionArg && sessionArg.user ? sessionArg : (await sb.auth.getSession()).data?.session;
    if (!session || !session.user) { meRow = null; return null; }
    const u = session.user;
    let { data, error } = await sb.from('profiles').select('*').eq('id', u.id).maybeSingle();
    if (!data) {
      const meta = u.user_metadata || {};
      const rawName = meta.username || meta.preferred_username || (u.email || '').split('@')[0] || meta.full_name || meta.name || 'user';
      const base = String(rawName).toLowerCase().replace(/[^a-z0-9_.]/g, '_').replace(/_+/g, '_').replace(/^[_.]+|[_.]+$/g, '').slice(0, 16) || 'user';
      const un = (base.length >= 3 ? base : 'user_' + base) + '_' + u.id.replace(/-/g, '').slice(0, 4);
      const displayName = String(meta.display_name || meta.full_name || meta.name || (u.email || '').split('@')[0] || base).trim().slice(0, 32) || 'PARADOX';
      const row = {
        id: u.id,
        username: un,
        display_name: displayName,
        avatar: meta.avatar_url || meta.picture || 'p:1',
        age_group: meta.age_group === 'u18' ? 'u18' : '18+',
        friend_code: 'NX-' + u.id.replace(/-/g, '').slice(0, 6).toUpperCase()
      };
      let ins = await sb.from('profiles').upsert(row, { onConflict: 'id' }).select('*').maybeSingle();
      if (!ins.data && ins.error) {
        row.username = 'u_' + u.id.replace(/-/g, '').slice(0, 12);
        ins = await sb.from('profiles').upsert(row, { onConflict: 'id' }).select('*').maybeSingle();
      }
      data = ins.data || (await sb.from('profiles').select('*').eq('id', u.id).maybeSingle()).data;
      if (data) {
        await sb.from('notes').upsert({ user_id: u.id, note: '', age_group: data.age_group || '18+' }, { onConflict: 'user_id' }).then(() => {}, () => {});
      }
    }
    if (!data) throw new Error(error?.message || 'Could not load your profile. Make sure the Supabase SQL schema is applied.');
    if (u.user_metadata && u.user_metadata.nx_cosmetics) data._metaCosmetics = u.user_metadata.nx_cosmetics;
    meRow = data;
    return mapProf(data);
  }

  /* ---------- Client-side <canvas> WebP compression (~150 KB target) ---------- */
  async function compressWebP(file, maxDim = 1280, square = false, targetBytes = 155000) {
    if (!file) return null;
    if (typeof file === 'string') return file;
    if (file.type === 'image/gif' && file.size <= targetBytes) {
      return await new Promise((res, rej) => {
        const fr = new FileReader();
        fr.onload = () => res(String(fr.result));
        fr.onerror = () => rej(new Error('Could not read image'));
        fr.readAsDataURL(file);
      });
    }
    const objUrl = URL.createObjectURL(file);
    try {
      const img = await new Promise((res, rej) => {
        const im = new Image();
        im.onload = () => res(im);
        im.onerror = () => rej(new Error('Could not decode image'));
        im.src = objUrl;
      });
      let w = img.naturalWidth || img.width || 640;
      let h = img.naturalHeight || img.height || 640;
      let sx = 0, sy = 0, sw = w, sh = h;
      if (square) {
        const m = Math.min(w, h);
        sx = (w - m) / 2; sy = (h - m) / 2; sw = sh = m; w = h = m;
      }
      let scale = Math.min(1, maxDim / Math.max(w, h));
      let cw = Math.max(64, Math.round(w * scale));
      let ch = Math.max(64, Math.round(h * scale));
      const c = document.createElement('canvas');
      const ctx = c.getContext('2d');
      const encode = (width, height, q, mime) => {
        c.width = width; c.height = height;
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, width, height);
        return c.toDataURL(mime, q);
      };
      let out = '';
      const qualities = [0.84, 0.72, 0.60, 0.48, 0.36];
      const maxLen = Math.round(targetBytes * 1.37);
      for (const q of qualities) {
        out = encode(cw, ch, q, 'image/webp');
        if (!out.startsWith('data:image/webp')) out = encode(cw, ch, q, 'image/jpeg');
        if (out.length <= maxLen) break;
      }
      if (out.length > maxLen) {
        cw = Math.max(64, Math.round(cw * 0.72));
        ch = Math.max(64, Math.round(ch * 0.72));
        out = encode(cw, ch, 0.55, 'image/webp');
        if (!out.startsWith('data:image/webp')) out = encode(cw, ch, 0.55, 'image/jpeg');
      }
      return out;
    } finally {
      URL.revokeObjectURL(objUrl);
    }
  }

  /* ---------- YouTube & direct video URL parser for Open Media ---------- */
  function parseVideoUrl(rawUrl) {
    const s = String(rawUrl || '').trim();
    if (!s) return null;
    const m = s.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/|live\/)|youtu\.be\/|music\.youtube\.com\/watch\?v=)([A-Za-z0-9_-]{11})/);
    if (m) {
      const id = m[1];
      return {
        isYouTube: true,
        ytId: id,
        media: 'https://www.youtube.com/watch?v=' + id,
        embedUrl: 'https://www.youtube-nocookie.com/embed/' + id + '?playsinline=1&rel=0',
        thumb: 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'
      };
    }
    return { isYouTube: false, media: s, embedUrl: '', thumb: '' };
  }

  /* ---------- Instagram Reel URL parser & public.media_reels helpers ---------- */
  function parseReelUrl(rawUrl) {
    const clean = String(rawUrl || '').trim().split('#')[0].split('?')[0];
    if (!clean) return null;
    const m = clean.match(/(?:https?:\/\/)?(?:www\.|m\.)?instagram\.com\/(reel|reels|p)\/([A-Za-z0-9_-]{4,64})\/?/i);
    if (!m) return null;
    const code = m[2];
    const segment = m[1].toLowerCase() === 'p' ? 'p' : 'reel';
    return {
      code,
      segment,
      originalUrl: 'https://www.instagram.com/' + segment + '/' + code + '/',
      embedUrl: 'https://www.instagram.com/reel/' + code + '/embed/captioned/'
    };
  }

  function mapReel(row, fallbackUser) {
    const profRaw = Array.isArray(row.profiles) ? row.profiles[0] : row.profiles;
    const prof = profRaw ? mapProf(Object.assign({ id: row.user_id }, profRaw)) : (profByUuid.get(row.user_id) || fallbackUser || { id: 0, _uuid: row.user_id, username: 'paradox', display_name: 'PARADOX', avatar: 'p:1', role: 'user', verified: false });
    const parsed = parseReelUrl(row.original_url || ('https://www.instagram.com/reel/' + row.reel_code + '/'));
    const code = row.reel_code || (parsed ? parsed.code : '');
    const originalUrl = (row.original_url || '').split('?')[0] || ('https://www.instagram.com/reel/' + code + '/');
    return {
      id: row.id,
      user_uuid: row.user_id,
      reel_code: code,
      original_url: originalUrl,
      embed_url: 'https://www.instagram.com/reel/' + encodeURIComponent(code) + '/embed/captioned/',
      caption: row.caption || '',
      created_at: row.created_at ? Date.parse(row.created_at) : Date.now(),
      user: prof
    };
  }

  async function listReels() {
    if (!sb) return [];
    try {
      await ensureMe();
      const { data, error } = await sb
        .from('media_reels')
        .select('id,user_id,reel_code,original_url,caption,created_at,profiles(id,numeric_id,username,display_name,avatar,role,verified)')
        .order('created_at', { ascending: false })
        .limit(40);
      if (error) return [];
      const missing = (data || []).filter(r => !r.profiles && !profByUuid.has(r.user_id)).map(r => r.user_id);
      if (missing.length) await fetchProfilesByUuids(missing);
      return (data || []).map(r => mapReel(r));
    } catch {
      return [];
    }
  }

  async function createReel(rawUrl, caption) {
    const me = await ensureMe();
    if (!me || !meRow) throw new Error('Please log in');
    const parsed = parseReelUrl(rawUrl);
    if (!parsed) throw new Error('Paste a valid Instagram Reel link (instagram.com/reel/... or /p/...)');
    const cap = String(caption || '').trim().slice(0, 500);
    const { data, error } = await sb
      .from('media_reels')
      .insert({
        user_id: meRow.id,
        reel_code: parsed.code,
        original_url: parsed.originalUrl,
        caption: cap
      })
      .select('id,user_id,reel_code,original_url,caption,created_at')
      .single();
    if (error) throw new Error(error.message);
    return mapReel(data, me);
  }

  async function deleteReel(id) {
    const me = await ensureMe();
    if (!me || !meRow) throw new Error('Please log in');
    let q = sb.from('media_reels').delete().eq('id', id);
    if (meRow.role !== 'owner') q = q.eq('user_id', meRow.id);
    const { error } = await q;
    if (error) throw new Error(error.message);
    return { ok: true };
  }

  async function myFriendUuids() {
    if (!meRow) return [];
    const { data } = await sb.from('friendships').select('user_a,user_b').or(`user_a.eq.${meRow.id},user_b.eq.${meRow.id}`);
    return (data || []).map(r => (r.user_a === meRow.id ? r.user_b : r.user_a));
  }

  async function myBlockUuids() {
    if (!meRow) return new Set();
    const { data } = await sb.from('blocks').select('blocker,blocked').or(`blocker.eq.${meRow.id},blocked.eq.${meRow.id}`);
    const out = new Set();
    (data || []).forEach(r => out.add(r.blocker === meRow.id ? r.blocked : r.blocker));
    return out;
  }

  function mapMsg(row) {
    const p = profByUuid.get(row.user_id);
    return {
      id: Number(row.id),
      conv_id: Number(row.conv_id || row.channel_id),
      user_id: p ? p.id : 0,
      body: row.body || '',
      image: row.image || '',
      kind: row.kind || 'text',
      meta: typeof row.meta === 'string' ? row.meta : JSON.stringify(row.meta || {}),
      reply_to: row.reply_to ? Number(row.reply_to) : null,
      created_at: row.created_at ? Date.parse(row.created_at) : Date.now()
    };
  }

  function isServerChannelId(cid) {
    return typeof S !== 'undefined' && Array.isArray(S.servers) && S.servers.some(sv => (sv.channels || []).some(ch => Number(ch.id) === Number(cid)));
  }

  function mapMediaPost(r, user, liked) {
    let rawMedia = r.media == null ? '' : String(r.media);
    let images = [];
    if (typeof rawMedia === 'string' && rawMedia.startsWith('[')) {
      try {
        const arr = JSON.parse(rawMedia);
        if (Array.isArray(arr)) images = arr.filter(Boolean).map(String);
      } catch {}
    }
    if (!images.length && rawMedia) images = [rawMedia];
    const media = images[0] || '';
    const isText = (!media && !!r.caption);
    const rawThumb = String(r.thumb || '').trim();
    const repMatch = /^rep:(\d+)$/.exec(rawThumb);
    const replyToId = repMatch ? Number(repMatch[1]) : 0;
    const isTagLike = !replyToId && rawThumb && !/^(https?:|data:|blob:)/i.test(rawThumb);
    const joinedProf = Array.isArray(r.profiles) ? r.profiles[0] : r.profiles;
    const resolvedUser = joinedProf
      ? mapProf(Object.assign({ id: r.user_id }, joinedProf))
      : (user || profByUuid.get(r.user_id) || { id: 0, _uuid: r.user_id, username: 'paradox', display_name: 'PARADOX', avatar: 'p:1', role: 'user', verified: false });
    const detectedReel = !isText && (r.kind === 'reel' || !!parseReelUrl(media) || !!parseVideoUrl(media)?.isYouTube || /\.(mp4|webm|mov)(\?|$)/i.test(media));
    return {
      id: Number(r.id),
      user_uuid: r.user_id,
      kind: isText ? 'text' : (detectedReel ? 'reel' : (r.kind || 'photo')),
      media,
      images: isText ? [] : images,
      thumb: isText || isTagLike || replyToId ? '' : rawThumb,
      tag: isText ? (replyToId ? '' : rawThumb) : (isTagLike ? rawThumb.replace(/^#/, '') : ''),
      caption: r.caption || '',
      visibility: r.visibility === 'public' ? 'public' : 'friends',
      likes: r.likes_count || 0,
      comments: r.comments_count || 0,
      liked: !!liked,
      _replyToId: replyToId || 0,
      created_at: Date.parse(r.created_at),
      user: resolvedUser
    };
  }

  /* ---------- Roulette / Mach mode (NX42RL via Supabase Realtime Presence + Broadcast) ---------- */
  const RL_ICE = [
    'What song has been stuck in your head this week?',
    'Coffee, tea, or iced something?',
    'Best movie or series you watched recently?',
    'What are you hyped for right now?',
    'If you could teleport anywhere for 1 hour, where?',
    'Night owl or early bird?'
  ];
  const rlState = {
    active: false,
    pool: 'friends',
    mode: 'voice',
    queueAt: 0,
    match: null,
    lastPartner: null,
    lastEndAt: 0,
    blocked: new Set(),
    ch: null,
    ready: false,
    myFriends: [],
    myServers: [],
    myBlk: new Set(),
    bracket: null
  };

  function rlDobKey(uuid) { return 'nx_rl_dob_' + (uuid || meRow?.id || 'anon'); }
  function rlAgeFromDob(dob) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dob || ''));
    if (!m) return null;
    const now = new Date();
    let age = now.getFullYear() - Number(m[1]);
    const mm = now.getMonth() + 1 - Number(m[2]);
    if (mm < 0 || (mm === 0 && now.getDate() < Number(m[3]))) age--;
    return age;
  }
  function rlGateForMe() {
    if (!meRow) return { ok: false, bracket: 'all', staff: false, who: 'everyone', lock: 'no_profile' };
    const staff = meRow.role === 'owner' || meRow.role === 'elder';
    return { ok: true, bracket: 'all', staff, who: 'everyone' };
  }
  async function myServerIds() {
    if (!meRow) return [];
    const { data } = await sb.from('server_members').select('server_id').eq('user_id', meRow.id);
    return [...new Set((data || []).map(r => Number(r.server_id)))];
  }
  function rlMatchId(a, b, ts) {
    const s = [a, b].sort().join(':') + ':' + ts;
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return 100000 + (Math.abs(h) % 800000000);
  }
  function rlEmit(payload) {
    if (typeof onEvent === 'function') {
      try { onEvent('rl42', payload); } catch {}
    }
  }
  async function rlSyncPresence() {
    if (!rlState.ch || !rlState.ready || !meRow) return;
    await rlState.ch.track({
      uuid: meRow.id,
      numId: mapProf(meRow).id,
      pool: rlState.pool,
      mode: rlState.mode,
      servers: rlState.myServers,
      matchedWith: rlState.match ? rlState.match.other._uuid : null,
      ts: rlState.queueAt
    }).catch(() => {});
  }
  async function rlAcceptPeer(peerUuid, matchId, initiator, ice) {
    if (!meRow || !rlState.active || rlState.match) return null;
    await fetchProfilesByUuids([peerUuid]);
    const other = profByUuid.get(peerUuid);
    if (!other) return null;
    const isFriend = rlState.myFriends.includes(peerUuid);
    const strict = rlState.pool === 'servers';
    const match = {
      id: Number(matchId),
      other,
      friends: isFriend,
      strict,
      initiator: !!initiator,
      their_cam: false,
      ice: ice || RL_ICE[Number(matchId) % RL_ICE.length]
    };
    rlState.match = match;
    rlState.lastPartner = peerUuid;
    await rlSyncPresence();
    return match;
  }
  function rlTryMatch() {
    if (!rlState.ch || !rlState.active || rlState.match || !meRow) return null;
    const pres = rlState.ch.presenceState() || {};
    const friendSet = new Set(rlState.myFriends);
    const srvSet = new Set(rlState.myServers);
    const candidates = [];
    for (const [key, list] of Object.entries(pres)) {
      const p = Array.isArray(list) ? list[0] : list;
      if (!p || !p.uuid || p.uuid === meRow.id) continue;
      if (p.matchedWith) continue;
      if (p.pool !== rlState.pool || p.mode !== rlState.mode) continue;
      if (rlState.blocked.has(p.uuid) || rlState.myBlk.has(p.uuid)) continue;
      if (rlState.lastPartner === p.uuid && Date.now() - rlState.lastEndAt < 2500) continue;
      const poolOk = rlState.pool === 'friends'
        ? friendSet.has(p.uuid)
        : (Array.isArray(p.servers) && p.servers.some(sid => srvSet.has(Number(sid))));
      if (!poolOk) continue;
      candidates.push(p);
    }
    if (!candidates.length) return null;
    candidates.sort((a, b) => (a.uuid < b.uuid ? -1 : 1));
    const peer = candidates[0];
    // Deterministic initiator lowers race condition: lexicographically smaller UUID sends the match invite
    if (meRow.id < peer.uuid) {
      const mid = rlMatchId(meRow.id, peer.uuid, Date.now());
      const ice = RL_ICE[mid % RL_ICE.length];
      rlAcceptPeer(peer.uuid, mid, true, ice).then(match => {
        if (!match) return;
        rlState.ch?.send({
          type: 'broadcast',
          event: 'rl42',
          payload: {
            to: peer.uuid,
            from: meRow.id,
            action: 'match',
            matchId: mid,
            pool: rlState.pool,
            mode: rlState.mode,
            ice
          }
        }).catch(() => {});
        rlEmit({ action: 'match', match });
      });
    }
    return null;
  }
  async function ensureRlChannel() {
    if (!sb || !meRow) return;
    if (rlState.ch && rlState.bracket === 'all') return;
    if (rlState.ch) {
      await sb.removeChannel(rlState.ch).catch(() => {});
      rlState.ch = null;
      rlState.ready = false;
    }
    rlState.bracket = 'all';
    const ch = sb.channel('nx-rl-all', {
      config: { presence: { key: meRow.id }, broadcast: { self: false } }
    });
    ch.on('presence', { event: 'sync' }, () => { rlTryMatch(); })
      .on('presence', { event: 'join' }, () => { rlTryMatch(); })
      .on('presence', { event: 'leave' }, ({ leftPresences }) => {
        if (!rlState.match || !Array.isArray(leftPresences)) return;
        const leftMePeer = leftPresences.some(p => p && p.uuid === rlState.match?.other?._uuid);
        if (leftMePeer) {
          const id = rlState.match.id;
          rlState.match = null;
          rlState.lastEndAt = Date.now();
          rlSyncPresence();
          rlEmit({ action: 'end', id, why: 'leave' });
        }
      })
      .on('broadcast', { event: 'rl42' }, async ({ payload }) => {
        if (!payload || !meRow || (payload.to && payload.to !== meRow.id)) return;
        if (payload.action === 'match') {
          if (!rlState.active || rlState.match) return;
          if (payload.pool !== rlState.pool || payload.mode !== rlState.mode) return;
          if (rlState.blocked.has(payload.from) || rlState.myBlk.has(payload.from)) return;
          const match = await rlAcceptPeer(payload.from, payload.matchId, false, payload.ice);
          if (match) rlEmit({ action: 'match', match });
          return;
        }
        if (payload.action === 'end') {
          if (rlState.match && Number(rlState.match.id) === Number(payload.id)) {
            rlState.match = null;
            rlState.lastEndAt = Date.now();
            await rlSyncPresence();
            rlEmit({ action: 'end', id: Number(payload.id), why: payload.why || 'leave' });
          }
          return;
        }
        if (payload.action === 'sig' || payload.action === 'cam') {
          if (rlState.match && Number(rlState.match.id) === Number(payload.id)) {
            rlEmit(payload);
          }
        }
      });
    await new Promise(res => {
      let settled = false;
      const done = () => { if (!settled) { settled = true; res(); } };
      ch.subscribe(status => {
        if (status === 'SUBSCRIBED') { rlState.ready = true; done(); }
        else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') done();
      });
      setTimeout(done, 2500);
    });
    rlState.ch = ch;
  }
  async function rlLeave(why = 'leave') {
    const cur = rlState.match;
    if (cur && rlState.ch) {
      await rlState.ch.send({
        type: 'broadcast',
        event: 'rl42',
        payload: { to: cur.other._uuid, id: cur.id, action: 'end', why }
      }).catch(() => {});
    }
    rlState.active = false;
    rlState.match = null;
    if (rlState.ch && sb) {
      await rlState.ch.untrack().catch(() => {});
      await sb.removeChannel(rlState.ch).catch(() => {});
      rlState.ch = null;
      rlState.ready = false;
    }
  }

  let lastSeenBeat = 0;
  async function buildSync() {
    const me = await ensureMe();
    if (!me) throw new Error('Please log in');
    if (Date.now() - lastSeenBeat > 60000) {
      lastSeenBeat = Date.now();
      sb.from('profiles').update({ last_seen: new Date().toISOString() }).eq('id', meRow.id).then(() => {}, () => {});
    }

    const [cmRes, smRes, reqRes] = await Promise.all([
      sb.from('conversation_members').select('conv_id,last_read_msg_id').eq('user_id', meRow.id),
      sb.from('server_members').select('server_id').eq('user_id', meRow.id),
      sb.from('friend_requests').select('from_user', { count: 'exact', head: true }).eq('to_user', meRow.id)
    ]);

    const convIds = (cmRes.data || []).map(r => r.conv_id);
    const readMap = new Map((cmRes.data || []).map(r => [r.conv_id, Number(r.last_read_msg_id || 0)]));
    let convs = [];
    if (convIds.length) {
      const [cRows, allMem, lastMsgs] = await Promise.all([
        sb.from('conversations').select('*').in('id', convIds),
        sb.from('conversation_members').select('conv_id,user_id').in('conv_id', convIds),
        sb.from('messages').select('*').in('conv_id', convIds).order('id', { ascending: false }).limit(80)
      ]);
      const memberUuids = (allMem.data || []).map(m => m.user_id);
      await fetchProfilesByUuids(memberUuids);
      const lastByConv = new Map();
      (lastMsgs.data || []).forEach(m => { if (!lastByConv.has(m.conv_id)) lastByConv.set(m.conv_id, m); });
      convs = (cRows.data || []).map(c => {
        const mems = (allMem.data || []).filter(m => m.conv_id === c.id).map(m => profByUuid.get(m.user_id)).filter(Boolean);
        const lm = lastByConv.get(c.id);
        const lr = readMap.get(c.id) || 0;
        const unread = lm && lm.user_id !== meRow.id && Number(lm.id) > lr ? 1 : 0;
        return {
          id: Number(c.id),
          type: c.type || 'dm',
          name: c.name || '',
          settings: c.settings || {},
          members: mems,
          unread,
          last: lm ? {
            id: Number(lm.id),
            body: lm.body || '',
            image: !!lm.image,
            kind: lm.kind || 'text',
            meta: typeof lm.meta === 'string' ? lm.meta : JSON.stringify(lm.meta || {}),
            user_id: profByUuid.get(lm.user_id)?.id || 0,
            name: profByUuid.get(lm.user_id)?.display_name || '',
            created_at: Date.parse(lm.created_at)
          } : null
        };
      }).sort((a, b) => (b.last?.id || 0) - (a.last?.id || 0));
    }

    const srvIds = (smRes.data || []).map(r => r.server_id);
    let servers = [];
    if (srvIds.length) {
      const [sRows, chRows] = await Promise.all([
        sb.from('servers').select('*').in('id', srvIds),
        sb.from('channels').select('*').in('server_id', srvIds).order('pos', { ascending: true }).order('id', { ascending: true })
      ]);
      const owners = await fetchProfilesByUuids((sRows.data || []).map(s => s.owner_id));
      void owners;
      servers = (sRows.data || []).map(s => ({
        id: Number(s.id),
        name: s.name,
        icon: s.icon || '',
        invite_code: s.invite_code,
        owner_id: profByUuid.get(s.owner_id)?.id || 0,
        channels: (chRows.data || []).filter(ch => ch.server_id === s.id).map(ch => ({
          id: Number(ch.id),
          server_id: Number(s.id),
          name: ch.name,
          type: ch.type || 'text'
        }))
      }));
    }

    return {
      me,
      convs,
      servers,
      pending_requests: reqRes.count || 0,
      discover: me.discoverable,
      ann: null,
      mod_open: 0,
      notices: []
    };
  }

  /* ---------- Supabase API Router for Nexus modules ---------- */
  async function request(path, opts = {}) {
    if (!sb) throw new Error('Supabase client unavailable');
    const [cleanPath, queryStr = ''] = String(path).split('?');
    const params = new URLSearchParams(queryStr);
    const body = opts.body || {};
    const method = (opts.method || (opts.body !== undefined || opts.raw ? 'POST' : 'GET')).toUpperCase();

    // Auth & Session
    if (cleanPath === '/login') {
      let email = String(body.email || body.username || '').trim();
      if (!email) throw new Error('Type your email or username');
      if (!email.includes('@')) {
        const { data: foundEmail, error: rpcErr } = await sb.rpc('login_email_for_username', { uname: email });
        if (rpcErr || !foundEmail) throw new Error('No account found for that username — try your email');
        email = foundEmail;
      }
      const { data, error } = await sb.auth.signInWithPassword({ email, password: body.password || '' });
      if (error) throw new Error(error.message);
      const me = await ensureMe();
      return { token: data.session.access_token, me };
    }

    const authRedirectUrl = () => (typeof window !== 'undefined' && window.location && window.location.origin)
      ? (window.location.origin + '/')
      : 'https://open-nexus.is-a.dev/';

    if (cleanPath === '/signup') {
      const email = String(body.email || '').trim();
      const username = String(body.username || '').trim().toLowerCase();
      if (!email || !email.includes('@')) throw new Error('Enter a valid email address');
      if (!/^[a-z0-9_.]{3,24}$/.test(username)) throw new Error('Username: 3-24 letters, numbers, _ or .');
      const { data: existing } = await sb.from('profiles').select('id').ilike('username', username).maybeSingle();
      if (existing) throw new Error('@' + username + ' is already taken');
      const ageGroup = body.age_group === 'u18' ? 'u18' : '18+';
      const { data, error } = await sb.auth.signUp({
        email,
        password: body.password || '',
        options: {
          emailRedirectTo: authRedirectUrl(),
          data: { username, display_name: (body.display_name || username).trim(), age_group: ageGroup }
        }
      });
      if (error) throw new Error(error.message);
      if (!data.session) throw new Error('Account created! Check your email to confirm, then log in.');
      const me = await ensureMe();
      return { token: data.session.access_token, me };
    }

    if (cleanPath === '/logout') {
      stopRealtime();
      await sb.auth.signOut();
      meRow = null;
      return { ok: true };
    }

    if (cleanPath === '/username/suggest') {
      const name = String(params.get('name') || '').trim();
      const u = String(params.get('u') || '').trim().toLowerCase();
      let check = null;
      if (u) {
        if (!/^[a-z0-9_.]{3,24}$/.test(u)) check = { available: false, reason: '3-24 letters, numbers, _ or .' };
        else {
          const { data } = await sb.from('profiles').select('id').ilike('username', u).maybeSingle();
          check = data ? { available: false, username: u, reason: 'taken' } : { available: true, username: u };
        }
      }
      const base = (u || name || 'nexus').toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 14) || 'nexus';
      const suggestions = [base + '_' + Math.floor(10 + Math.random() * 89), base + '.nx', base + '2026'];
      return { check, suggestions };
    }

    // Media upload via client-side <canvas> WebP (~150 KB)
    if (cleanPath === '/upload') {
      const blobOrFile = opts.raw;
      if (!blobOrFile) throw new Error('Nothing to upload');
      const dataUrl = await compressWebP(blobOrFile, 1280, false, 155000);
      return { url: dataUrl };
    }

    // Ensure authenticated user for all remaining endpoints
    const me = await ensureMe();
    if (!me) {
      if (cleanPath === '/config' || cleanPath === '/o48/pub') return { google_client_id: '', ads: [] };
      throw new Error('Please log in');
    }

    if (cleanPath === '/me') {
      if (method === 'GET') return { me, discover: me.discoverable };
      const patch = {};
      if (body.display_name !== undefined) patch.display_name = String(body.display_name).trim().slice(0, 32);
      if (body.bio !== undefined) patch.bio = String(body.bio).slice(0, 240);
      if (body.note !== undefined) patch.note = String(body.note).slice(0, 60);
      if (body.avatar !== undefined) patch.avatar = String(body.avatar);
      if (body.banner !== undefined) patch.banner = String(body.banner);
      if (body.status !== undefined) patch.status = String(body.status);
      if (body.discoverable !== undefined) patch.discoverable = !!body.discoverable;
      if (body.age_group === 'u18' || body.age_group === '18+') patch.age_group = body.age_group;
      if (body.cosmetics && typeof body.cosmetics === 'object') {
        const nextCos = parseCosmeticsObj({ ...meRow, cosmetics: body.cosmetics });
        if ('avatar_frame' in meRow) patch.avatar_frame = nextCos.avatar_frame;
        if ('name_plate' in meRow) patch.name_plate = nextCos.name_plate;
        if ('profile_effect' in meRow) patch.profile_effect = nextCos.profile_effect;
        if ('cosmetics' in meRow) patch.cosmetics = nextCos;
      }
      const { data, error } = await sb.from('profiles').update(patch).eq('id', meRow.id).select('*').single();
      if (error) throw new Error(error.message);
      meRow = data;
      return { me: mapProf(data), discover: data.discoverable ? 1 : 0 };
    }

    if (cleanPath === '/cosmetics/equip') {
      const next = await updateCosmetics(body || {});
      return { ok: true, cosmetics: next, me: typeof S !== 'undefined' ? S.me : mapProf(meRow) };
    }

    if (cleanPath === '/sync') return await buildSync();

    if (cleanPath === '/online') {
      const since = new Date(Date.now() - 5 * 60e3).toISOString();
      const { count } = await sb.from('profiles').select('id', { count: 'exact', head: true }).gte('last_seen', since);
      return { online: Math.max(1, count || 1) };
    }

    // Friends & Blocks
    if (cleanPath === '/friends') {
      const [frUuids, inRes, outRes, blkSet] = await Promise.all([
        myFriendUuids(),
        sb.from('friend_requests').select('from_user').eq('to_user', meRow.id),
        sb.from('friend_requests').select('to_user').eq('from_user', meRow.id),
        myBlockUuids()
      ]);
      const inUuids = (inRes.data || []).map(r => r.from_user);
      const outUuids = (outRes.data || []).map(r => r.to_user);
      await fetchProfilesByUuids([...frUuids, ...inUuids, ...outUuids, ...blkSet]);
      return {
        friends: frUuids.map(u => profByUuid.get(u)).filter(Boolean),
        incoming: inUuids.map(u => profByUuid.get(u)).filter(Boolean),
        outgoing: outUuids.map(u => profByUuid.get(u)).filter(Boolean),
        blocked: [...blkSet].map(u => profByUuid.get(u)).filter(Boolean)
      };
    }

    if (cleanPath === '/friends/add') {
      const code = String(body.code || body.query || '').trim();
      let q = sb.from('profiles').select('*');
      if (code.toUpperCase().startsWith('NX-')) q = q.ilike('friend_code', code);
      else q = q.ilike('username', code.replace(/^@/, ''));
      const { data: target } = await q.maybeSingle();
      if (!target) throw new Error('No Nexus user found with that code');
      if (target.id === meRow.id) throw new Error('That is your own code');
      mapProf(target);
      const { data: rev } = await sb.from('friend_requests').select('*').eq('from_user', target.id).eq('to_user', meRow.id).maybeSingle();
      if (rev) {
        await sb.from('friend_requests').delete().eq('from_user', target.id).eq('to_user', meRow.id);
        const [a, b] = meRow.id < target.id ? [meRow.id, target.id] : [target.id, meRow.id];
        await sb.from('friendships').upsert({ user_a: a, user_b: b });
        return { msg: `You and ${target.display_name} are now friends! 🎉` };
      }
      const { error } = await sb.from('friend_requests').upsert({ from_user: meRow.id, to_user: target.id });
      if (error) throw new Error(error.message);
      return { msg: `Friend request sent to ${target.display_name}` };
    }

    if (cleanPath === '/friends/request') {
      const target = await fetchProfileByNumOrUuid(body.user_id);
      if (!target) throw new Error('User unavailable');
      const { data: rev } = await sb.from('friend_requests').select('*').eq('from_user', target._uuid).eq('to_user', meRow.id).maybeSingle();
      if (rev) {
        await sb.from('friend_requests').delete().eq('from_user', target._uuid).eq('to_user', meRow.id);
        const [a, b] = meRow.id < target._uuid ? [meRow.id, target._uuid] : [target._uuid, meRow.id];
        await sb.from('friendships').upsert({ user_a: a, user_b: b });
        return { msg: 'You are now friends! 🎉' };
      }
      const { error } = await sb.from('friend_requests').upsert({ from_user: meRow.id, to_user: target._uuid });
      if (error) throw new Error(error.message);
      return { msg: 'Friend request sent ✓' };
    }

    if (cleanPath === '/friends/respond') {
      const target = await fetchProfileByNumOrUuid(body.user_id);
      if (!target) throw new Error('User not found');
      await sb.from('friend_requests').delete().eq('from_user', target._uuid).eq('to_user', meRow.id);
      await sb.from('friend_requests').delete().eq('from_user', meRow.id).eq('to_user', target._uuid);
      if (body.accept) {
        const [a, b] = meRow.id < target._uuid ? [meRow.id, target._uuid] : [target._uuid, meRow.id];
        await sb.from('friendships').upsert({ user_a: a, user_b: b });
      } else if (body.block) {
        await sb.from('blocks').upsert({ blocker: meRow.id, blocked: target._uuid });
      }
      return { ok: true };
    }

    if (cleanPath === '/friends/remove') {
      const target = await fetchProfileByNumOrUuid(body.user_id);
      if (target) {
        const [a, b] = meRow.id < target._uuid ? [meRow.id, target._uuid] : [target._uuid, meRow.id];
        await sb.from('friendships').delete().eq('user_a', a).eq('user_b', b);
      }
      return { ok: true };
    }

    if (cleanPath === '/block') {
      const target = await fetchProfileByNumOrUuid(body.user_id);
      if (!target) return { ok: true };
      if (body.unblock) await sb.from('blocks').delete().eq('blocker', meRow.id).eq('blocked', target._uuid);
      else await sb.from('blocks').upsert({ blocker: meRow.id, blocked: target._uuid });
      return { ok: true };
    }

    if (cleanPath === '/discover/people') {
      const [frUuids, outRes, inRes, blk, pRes] = await Promise.all([
        myFriendUuids(),
        sb.from('friend_requests').select('to_user').eq('from_user', meRow.id),
        sb.from('friend_requests').select('from_user').eq('to_user', meRow.id),
        myBlockUuids(),
        sb.from('profiles').select('*').eq('discoverable', true).neq('id', meRow.id).order('last_seen', { ascending: false }).limit(30)
      ]);
      const frSet = new Set(frUuids);
      const outSet = new Set((outRes.data || []).map(r => r.to_user));
      const inSet = new Set((inRes.data || []).map(r => r.from_user));
      const people = (pRes.data || [])
        .filter(r => !frSet.has(r.id) && !blk.has(r.id))
        .map(r => {
          const p = mapProf(r);
          p.requested = outSet.has(r.id);
          p.wants_you = inSet.has(r.id);
          p.is_new = Date.now() - p.created_at < 3 * 86400e3;
          return p;
        });
      return { people };
    }

    if (cleanPath.startsWith('/user/') && cleanPath.endsWith('/posts')) {
      const uid = cleanPath.split('/')[2];
      const target = await fetchProfileByNumOrUuid(uid);
      if (!target) return { posts: [] };
      const [frUuids, blkSet, mpRes, omRes] = await Promise.all([
        myFriendUuids(),
        myBlockUuids(),
        sb.from('media_posts').select('*').eq('user_id', target._uuid).order('id', { ascending: false }).limit(60),
        sb.from('open_media_videos').select('*').eq('user_id', target._uuid).order('id', { ascending: false }).limit(30)
      ]);
      if (blkSet.has(target._uuid) && target._uuid !== meRow.id) return { posts: [] };
      const canSeeFriends = target._uuid === meRow.id || frUuids.includes(target._uuid);
      const photos = (mpRes.data || [])
        .filter(r => canSeeFriends || r.visibility === 'public')
        .map(r => ({ ...mapMediaPost(r, target, false), user_id: target.id }));
      const vids = (omRes.data || [])
        .filter(r => canSeeFriends || r.visibility === 'public')
        .map(r => ({
          id: 100000000 + Number(r.id), _vidId: Number(r.id), kind: r.kind || 'video', media: r.video_url,
          thumb: r.thumb || '', title: r.title, caption: r.description || '', tag: r.tag || 'Anime',
          views: r.views || 0, likes: r.likes_count || 0, comments: r.comments_count || 0,
          created_at: Date.parse(r.created_at), user: target, user_id: target.id
        }));
      return { posts: [...photos, ...vids].sort((a, b) => b.created_at - a.created_at) };
    }

    if (cleanPath.startsWith('/user/')) {
      const uid = cleanPath.split('/')[2];
      const u = await fetchProfileByNumOrUuid(uid);
      if (!u) throw new Error('User not found');
      const [frUuids, blk, inRes, outRes] = await Promise.all([
        myFriendUuids(),
        myBlockUuids(),
        sb.from('friend_requests').select('*').eq('from_user', u._uuid).eq('to_user', meRow.id).maybeSingle(),
        sb.from('friend_requests').select('*').eq('from_user', meRow.id).eq('to_user', u._uuid).maybeSingle()
      ]);
      const isFriend = frUuids.includes(u._uuid);
      return { user: { ...u, is_friend: isFriend, blocked: blk.has(u._uuid), wants_you: !!inRes.data, requested: !!outRes.data } };
    }

    // DMs, Groups, Servers & Messages
    if (cleanPath === '/dm') {
      const target = await fetchProfileByNumOrUuid(body.user_id);
      if (!target) throw new Error('Friend not found');
      const { data: myConvs } = await sb.from('conversation_members').select('conv_id').eq('user_id', meRow.id);
      const myIds = (myConvs || []).map(r => r.conv_id);
      if (myIds.length) {
        const { data: shared } = await sb.from('conversation_members').select('conv_id').eq('user_id', target._uuid).in('conv_id', myIds);
        const sharedIds = (shared || []).map(r => r.conv_id);
        if (sharedIds.length) {
          const { data: existingDm } = await sb.from('conversations').select('id').eq('type', 'dm').in('id', sharedIds).limit(1).maybeSingle();
          if (existingDm) return { id: Number(existingDm.id) };
        }
      }
      const { data: created, error } = await sb.from('conversations').insert({ type: 'dm', created_by: meRow.id }).select('*').single();
      if (error) throw new Error(error.message);
      await sb.from('conversation_members').insert([
        { conv_id: created.id, user_id: meRow.id },
        { conv_id: created.id, user_id: target._uuid }
      ]);
      return { id: Number(created.id) };
    }

    if (cleanPath === '/group') {
      const name = String(body.name || 'Group').trim().slice(0, 40);
      const memIds = (body.members || []).map(id => uuidByNum.get(Number(id))).filter(Boolean);
      const { data: created, error } = await sb.from('conversations').insert({ type: 'group', name, created_by: meRow.id }).select('*').single();
      if (error) throw new Error(error.message);
      const rows = [...new Set([meRow.id, ...memIds])].map(uid => ({ conv_id: created.id, user_id: uid }));
      await sb.from('conversation_members').insert(rows);
      return { id: Number(created.id) };
    }

    if (cleanPath === '/server') {
      const name = String(body.name || 'My Server').trim().slice(0, 40);
      const inv = 'NXS-' + Math.random().toString(36).slice(2, 8).toUpperCase();
      const { data: srv, error } = await sb.from('servers').insert({ name, icon: body.icon || '', invite_code: inv, owner_id: meRow.id }).select('*').single();
      if (error) throw new Error(error.message);
      await sb.from('server_members').insert({ server_id: srv.id, user_id: meRow.id });
      await sb.from('channels').insert({ server_id: srv.id, name: 'general', type: 'text', pos: 0 });
      return { id: Number(srv.id) };
    }

    if (cleanPath === '/server/join') {
      const code = String(body.code || '').trim().toUpperCase();
      const { data: srv } = await sb.from('servers').select('*').ilike('invite_code', code).maybeSingle();
      if (!srv) throw new Error('Invalid server invite code');
      await sb.from('server_members').upsert({ server_id: srv.id, user_id: meRow.id });
      return { id: Number(srv.id) };
    }

    if (cleanPath.startsWith('/server/') && cleanPath.endsWith('/members')) {
      const sid = Number(cleanPath.split('/')[2]);
      const [{ data: srv }, { data: mems }] = await Promise.all([
        sb.from('servers').select('*').eq('id', sid).maybeSingle(),
        sb.from('server_members').select('user_id').eq('server_id', sid)
      ]);
      const profs = await fetchProfilesByUuids((mems || []).map(m => m.user_id));
      await fetchProfilesByUuids(srv ? [srv.owner_id] : []);
      return { members: profs, owner_id: srv ? profByUuid.get(srv.owner_id)?.id : 0 };
    }

    if (cleanPath.startsWith('/server/') && cleanPath.endsWith('/channel')) {
      const sid = Number(cleanPath.split('/')[2]);
      const { data, error } = await sb.from('channels').insert({ server_id: sid, name: String(body.name || 'chat').trim().slice(0, 30), type: body.type === 'voice' ? 'voice' : 'text' }).select('*').single();
      if (error) throw new Error(error.message);
      return { id: Number(data.id) };
    }

    if (cleanPath.startsWith('/conv/') && cleanPath.endsWith('/messages')) {
      const cid = Number(cleanPath.split('/')[2]);
      const isChan = isServerChannelId(cid);
      const col = isChan ? 'channel_id' : 'conv_id';

      if (method === 'GET') {
        let q = sb.from('messages').select('*').eq(col, cid);
        const after = Number(params.get('after') || 0);
        const before = Number(params.get('before') || 0);
        if (after) q = q.gt('id', after).order('id', { ascending: true }).limit(80);
        else if (before) q = q.lt('id', before).order('id', { ascending: false }).limit(50);
        else q = q.order('id', { ascending: false }).limit(50);

        const { data: rows, error } = await q;
        if (error) throw new Error(error.message);
        const ordered = after ? (rows || []) : (rows || []).reverse();
        const users = await fetchProfilesByUuids(ordered.map(r => r.user_id));
        let conv = { id: cid, type: isChan ? 'channel' : 'dm', name: '', settings: {}, members: users };
        if (!isChan) {
          const [cRes, cmRes] = await Promise.all([
            sb.from('conversations').select('*').eq('id', cid).maybeSingle(),
            sb.from('conversation_members').select('user_id').eq('conv_id', cid)
          ]);
          const mems = await fetchProfilesByUuids((cmRes.data || []).map(m => m.user_id));
          if (cRes.data) conv = { id: cid, type: cRes.data.type, name: cRes.data.name, settings: cRes.data.settings || {}, members: mems };
        }
        const messages = ordered.map(mapMsg);
        const lastId = messages.length ? messages[messages.length - 1].id : 0;
        return { conv, users, messages, seen: lastId };
      }

      // Send message
      let image = body.image || '';
      const payload = {
        [col]: cid,
        user_id: meRow.id,
        body: String(body.body || '').slice(0, 2000),
        image,
        kind: body.kind || (image ? 'image' : 'text'),
        meta: body.meta ? (typeof body.meta === 'string' ? JSON.parse(body.meta) : body.meta) : {},
        reply_to: body.reply_to ? Number(body.reply_to) : null
      };
      const { data: ins, error } = await sb.from('messages').insert(payload).select('*').single();
      if (error) throw new Error(error.message);
      return { message: mapMsg(ins) };
    }

    if (cleanPath.startsWith('/conv/') && cleanPath.endsWith('/read')) {
      const cid = Number(cleanPath.split('/')[2]);
      if (!isServerChannelId(cid) && body.last) {
        await sb.from('conversation_members').update({ last_read_msg_id: Number(body.last) }).eq('conv_id', cid).eq('user_id', meRow.id);
      }
      return { ok: true };
    }

    if (cleanPath.startsWith('/conv/') && cleanPath.endsWith('/typing')) {
      const cid = Number(cleanPath.split('/')[2]);
      if (rtChannel) {
        rtChannel.send({ type: 'broadcast', event: 'typing', payload: { conv_id: cid, user_id: me.id, name: me.display_name } }).catch(() => {});
      }
      return { ok: true };
    }

    if (cleanPath.startsWith('/conv/') && cleanPath.endsWith('/settings')) {
      const cid = Number(cleanPath.split('/')[2]);
      const { data: c } = await sb.from('conversations').select('settings').eq('id', cid).maybeSingle();
      const next = { ...(c?.settings || {}), ...(body || {}) };
      await sb.from('conversations').update({ settings: next }).eq('id', cid);
      return { settings: next };
    }

    if (cleanPath.startsWith('/message/') && cleanPath.endsWith('/delete')) {
      const mid = Number(cleanPath.split('/')[2]);
      await sb.from('messages').delete().eq('id', mid).eq('user_id', meRow.id);
      return { ok: true };
    }

    // Notes (v72)
    if (cleanPath === '/v72/notes') {
      const frUuids = await myFriendUuids();
      const allowed = [meRow.id, ...frUuids];
      await fetchProfilesByUuids(allowed);
      const { data: rows } = await sb.from('notes').select('*').in('user_id', allowed);
      const byUid = new Map((rows || []).map(r => [r.user_id, r]));
      const notes = allowed.map(uid => {
        const u = profByUuid.get(uid);
        if (!u) return null;
        const r = byUid.get(uid) || {};
        return {
          user: u,
          note: r.note || '',
          color: r.color || '#FFFFFF',
          font: r.font || 'mono',
          song: r.song || '',
          track: r.track_id || 0,
          mine: uid === meRow.id
        };
      }).filter(Boolean);
      return { notes };
    }

    if (cleanPath === '/v72/note') {
      const text = String(body.note || '').trim().slice(0, 60);
      await sb.from('notes').upsert({
        user_id: meRow.id,
        note: text,
        color: body.color || '#FFFFFF',
        font: body.font || 'mono',
        age_group: meRow.age_group,
        updated_at: new Date().toISOString()
      });
      await sb.from('profiles').update({ note: text }).eq('id', meRow.id);
      return { ok: true };
    }

    if (cleanPath === '/v75/note/song') {
      await sb.from('notes').upsert({
        user_id: meRow.id,
        song: String(body.song || '').slice(0, 40),
        track_id: Number(body.track || 0),
        age_group: meRow.age_group,
        updated_at: new Date().toISOString()
      });
      return { ok: true };
    }

    if (cleanPath === '/v72/note/report') {
      const target = await fetchProfileByNumOrUuid(body.user_id);
      await sb.from('reports').insert({ reporter_id: meRow.id, target_user_id: target?._uuid || null, reason: 'Note report' });
      return { msg: 'Report saved' };
    }

    // Quickls & Stories (quickls table)
    if (cleanPath === '/snaps/inbox' || cleanPath === '/stories') {
      const frUuids = await myFriendUuids();
      const allowed = [meRow.id, ...frUuids];
      const nowIso = new Date().toISOString();
      const { data: rows } = await sb.from('quickls').select('*').in('user_id', allowed).gt('expires_at', nowIso).order('id', { ascending: false });
      await fetchProfilesByUuids((rows || []).map(r => r.user_id));
      if (cleanPath === '/snaps/inbox') {
        const snaps = (rows || []).filter(r => r.kind === 'quickl' && r.user_id !== meRow.id).map(r => ({
          id: Number(r.id),
          user: profByUuid.get(r.user_id),
          caption: r.caption || '',
          media: r.media,
          hearts: r.hearts || 0,
          created_at: Date.parse(r.created_at)
        }));
        return { snaps };
      }
      const byUser = new Map();
      (rows || []).filter(r => r.kind === 'story').forEach(r => {
        const list = byUser.get(r.user_id) || [];
        list.push({ id: Number(r.id), media: r.media, caption: r.caption || '', type: 'image', created_at: Date.parse(r.created_at), viewers: r.viewers || [] });
        byUser.set(r.user_id, list);
      });
      return {
        mine: byUser.get(meRow.id) || null,
        users: [...byUser.entries()].filter(([uid]) => uid !== meRow.id).map(([uid, items]) => ({ user: profByUuid.get(uid), items }))
      };
    }

    if (cleanPath === '/snaps/mine') {
      const { data: rows } = await sb.from('quickls').select('*').eq('user_id', meRow.id).order('id', { ascending: false }).limit(60);
      return {
        snaps: (rows || []).map(r => ({
          id: Number(r.id),
          media: r.media,
          caption: r.caption || '',
          hearts: r.hearts || 0,
          viewers: r.viewers || [],
          created_at: Date.parse(r.created_at)
        }))
      };
    }

    if (cleanPath === '/snap' || cleanPath === '/story') {
      const media = body.image || body.media;
      if (!media) throw new Error('No image to share');
      const kind = cleanPath === '/story' ? 'story' : 'quickl';
      const { data: ins, error } = await sb.from('quickls').insert({
        user_id: meRow.id,
        media,
        caption: String(body.caption || '').slice(0, 140),
        kind,
        age_group: meRow.age_group
      }).select('*').single();
      if (error) throw new Error(error.message);
      const fr = await myFriendUuids();
      return { id: Number(ins.id), sent: fr.length };
    }

    if (cleanPath.startsWith('/snap/') && cleanPath.endsWith('/open')) {
      const sid = Number(cleanPath.split('/')[2]);
      const { data: r } = await sb.from('quickls').select('*').eq('id', sid).maybeSingle();
      if (!r) throw new Error('This Quickl is gone');
      return { url: r.media };
    }

    if (cleanPath.startsWith('/snap/') && cleanPath.endsWith('/heart')) {
      const sid = Number(cleanPath.split('/')[2]);
      const { data: r } = await sb.from('quickls').select('hearts').eq('id', sid).maybeSingle();
      const next = Math.max(0, (r?.hearts || 0) + (body.on ? 1 : -1));
      await sb.from('quickls').update({ hearts: next }).eq('id', sid);
      return { ok: true, hearts: next };
    }

    if ((cleanPath.startsWith('/snap/') || cleanPath.startsWith('/story/')) && cleanPath.endsWith('/delete')) {
      const sid = Number(cleanPath.split('/')[2]);
      await sb.from('quickls').delete().eq('id', sid).eq('user_id', meRow.id);
      return { ok: true };
    }

    // Media Feed (media_posts)
    if (cleanPath === '/feed') {
      const beforeId = Number(params.get('before') || 0);
      const scope = params.get('scope') || 'all';
      const buildQuery = withJoin => {
        const sel = withJoin ? '*, profiles(id,numeric_id,username,display_name,avatar,role,verified)' : '*';
        let q = sb.from('media_posts').select(sel).order('id', { ascending: false }).limit(80);
        if (beforeId > 0) q = q.lt('id', beforeId);
        return q;
      };
      let [feedRes, frUuids, blkSet] = await Promise.all([buildQuery(true), myFriendUuids(), myBlockUuids()]);
      if (feedRes.error) {
        feedRes = await buildQuery(false);
        if (feedRes.error) throw new Error(feedRes.error.message);
      }
      const friendSet = new Set(frUuids);
      const visible = (feedRes.data || []).filter(r => {
        if (blkSet.has(r.user_id)) return false;
        const canSee = r.visibility === 'public' || r.user_id === meRow.id || friendSet.has(r.user_id);
        if (!canSee) return false;
        if (scope === 'public') return r.visibility === 'public';
        if (scope === 'friends') return r.visibility === 'friends';
        return true;
      }).slice(0, 50);
      const ids = visible.map(r => r.id);
      const missingProfiles = visible.filter(r => !r.profiles).map(r => r.user_id);
      const [_, lkRes] = await Promise.all([
        missingProfiles.length ? fetchProfilesByUuids(missingProfiles) : Promise.resolve(),
        ids.length ? sb.from('post_likes').select('post_id').eq('user_id', meRow.id).in('post_id', ids) : Promise.resolve({ data: [] })
      ]);
      const likedSet = new Set((lkRes.data || []).map(x => Number(x.post_id)));
      const posts = visible.map(r => mapMediaPost(r, profByUuid.get(r.user_id), likedSet.has(Number(r.id))));
      // Hydrate quoted Media Chat replies
      const byId = new Map(posts.map(p => [p.id, p]));
      const needParents = [...new Set(posts.map(p => p._replyToId).filter(id => id && !byId.has(id)))];
      if (needParents.length) {
        const { data: pRows } = await sb.from('media_posts').select('*').in('id', needParents);
        await fetchProfilesByUuids((pRows || []).map(r => r.user_id));
        (pRows || []).forEach(r => byId.set(Number(r.id), mapMediaPost(r, profByUuid.get(r.user_id), false)));
      }
      posts.forEach(p => {
        if (!p._replyToId) return;
        const t = byId.get(p._replyToId);
        p.reply = t
          ? { id: t.id, kind: t.kind, media: t.media, thumb: t.thumb, n: (t.images || []).length || 1, caption: t.caption, tag: t.tag, user: t.user }
          : { id: p._replyToId, gone: true };
      });
      return { posts };
    }

    if (cleanPath === '/post') {
      if (body.kind === 'video' || body.kind === 'short') {
        const parsed = parseVideoUrl(body.media);
        const videoUrl = parsed ? parsed.media : String(body.media || '');
        const thumb = body.thumb || (parsed && parsed.thumb) || '';
        const ch = JSON.parse(localStorage.getItem(myChKey()) || 'null') || { name: me.display_name, handle: me.username, avatar: me.avatar };
        const { data: ins, error } = await sb.from('open_media_videos').insert({
          user_id: meRow.id,
          channel_name: ch.name,
          channel_handle: ch.handle,
          channel_avatar: ch.avatar || '',
          kind: body.kind,
          video_url: videoUrl,
          thumb,
          title: String(body.title || 'Untitled').slice(0, 120),
          description: String(body.caption || '').slice(0, 1000),
          tag: body.tag || 'Anime',
          visibility: body.visibility === 'friends' ? 'friends' : 'public',
          age_group: meRow.age_group,
          duration: Math.round(Number(body.duration || 0))
        }).select('*').single();
        if (error) throw new Error(error.message);
        return { id: 100000000 + Number(ins.id) };
      }
      const imgs = Array.isArray(body.images) ? body.images.filter(Boolean).map(String) : [];
      const isText = body.kind === 'text';
      const mediaVal = isText
        ? ''
        : (imgs.length > 1 ? JSON.stringify(imgs) : String(body.media != null ? body.media : (imgs[0] || '')).trim());
      const capVal = String(body.caption || '').slice(0, 1000);
      if (!mediaVal && !capVal.trim()) throw new Error('Write a message or attach media first');
      const cleanTag = String(body.tag || '').trim().replace(/^#/, '').slice(0, 32);
      const replyId = body.reply_to ? Number(body.reply_to) : 0;
      const thumbVal = isText
        ? (replyId ? ('rep:' + replyId) : String(body.bg || ''))
        : (cleanTag || String(body.thumb || ''));
      const postKind = body.kind === 'reel' || parseReelUrl(mediaVal) || parseVideoUrl(mediaVal)?.isYouTube || /\.(mp4|webm|mov)(\?|$)/i.test(mediaVal)
        ? 'reel'
        : 'photo';
      const rowPayload = {
        user_id: meRow.id,
        kind: postKind,
        media: mediaVal || null,
        thumb: thumbVal,
        caption: capVal,
        visibility: body.visibility === 'public' ? 'public' : 'friends',
        age_group: meRow.age_group
      };
      let { data: ins, error } = await sb.from('media_posts').insert(rowPayload).select('*').single();
      if (error && /not-null|null value/i.test(error.message || '')) {
        const retry = await sb.from('media_posts').insert({ ...rowPayload, media: '' }).select('*').single();
        ins = retry.data;
        error = retry.error;
      }
      if (error) throw new Error(error.message);
      return { id: Number(ins.id), post: mapMediaPost(ins, me, false) };
    }

    if (cleanPath.startsWith('/post/') && cleanPath.endsWith('/like')) {
      const rawId = Number(cleanPath.split('/')[2]);
      if (rawId >= 100000000) {
        const vid = rawId - 100000000;
        const { data: ex } = await sb.from('video_likes').select('*').eq('video_id', vid).eq('user_id', meRow.id).maybeSingle();
        if (ex) await sb.from('video_likes').delete().eq('video_id', vid).eq('user_id', meRow.id);
        else await sb.from('video_likes').insert({ video_id: vid, user_id: meRow.id });
        const { count } = await sb.from('video_likes').select('*', { count: 'exact', head: true }).eq('video_id', vid);
        await sb.from('open_media_videos').update({ likes_count: count || 0 }).eq('id', vid);
        return { liked: !ex, likes: count || 0 };
      }
      const { data: ex } = await sb.from('post_likes').select('*').eq('post_id', rawId).eq('user_id', meRow.id).maybeSingle();
      if (ex) await sb.from('post_likes').delete().eq('post_id', rawId).eq('user_id', meRow.id);
      else await sb.from('post_likes').insert({ post_id: rawId, user_id: meRow.id });
      const { count } = await sb.from('post_likes').select('*', { count: 'exact', head: true }).eq('post_id', rawId);
      await sb.from('media_posts').update({ likes_count: count || 0 }).eq('id', rawId);
      return { liked: !ex, likes: count || 0 };
    }

    if (cleanPath.startsWith('/post/') && cleanPath.endsWith('/comment')) {
      const rawId = Number(cleanPath.split('/')[2]);
      const cBody = String(body.body || '').trim().slice(0, 500);
      if (rawId >= 100000000) {
        const vid = rawId - 100000000;
        const { data: ins, error } = await sb.from('video_comments').insert({ video_id: vid, user_id: meRow.id, body: cBody }).select('*').single();
        if (error) throw new Error(error.message);
        const { count } = await sb.from('video_comments').select('*', { count: 'exact', head: true }).eq('video_id', vid);
        await sb.from('open_media_videos').update({ comments_count: count || 0 }).eq('id', vid);
        return { comment: { id: 100000000 + Number(ins.id), body: cBody, created_at: Date.parse(ins.created_at), user: me } };
      }
      const { data: ins, error } = await sb.from('post_comments').insert({ post_id: rawId, user_id: meRow.id, body: cBody }).select('*').single();
      if (error) throw new Error(error.message);
      const { count } = await sb.from('post_comments').select('*', { count: 'exact', head: true }).eq('post_id', rawId);
      await sb.from('media_posts').update({ comments_count: count || 0 }).eq('id', rawId);
      return { comment: { id: Number(ins.id), body: cBody, created_at: Date.parse(ins.created_at), user: me } };
    }

    if (cleanPath.startsWith('/post/') && cleanPath.endsWith('/view')) {
      const rawId = Number(cleanPath.split('/')[2]);
      if (rawId >= 100000000) {
        const vid = rawId - 100000000;
        const { data: r } = await sb.from('open_media_videos').select('views').eq('id', vid).maybeSingle();
        await sb.from('open_media_videos').update({ views: (r?.views || 0) + 1 }).eq('id', vid);
      }
      return { ok: true };
    }

    if (cleanPath.startsWith('/post/') && cleanPath.endsWith('/delete')) {
      const rawId = Number(cleanPath.split('/')[2]);
      if (rawId >= 100000000) {
        let q = sb.from('open_media_videos').delete().eq('id', rawId - 100000000);
        if (meRow.role !== 'owner') q = q.eq('user_id', meRow.id);
        await q;
      } else {
        let q = sb.from('media_posts').delete().eq('id', rawId);
        if (meRow.role !== 'owner') q = q.eq('user_id', meRow.id);
        await q;
      }
      return { ok: true };
    }

    if (cleanPath.startsWith('/post/')) {
      const rawId = Number(cleanPath.split('/')[2]);
      if (rawId >= 100000000) {
        const vid = rawId - 100000000;
        const { data: rows } = await sb.from('video_comments').select('*').eq('video_id', vid).order('id', { ascending: true });
        await fetchProfilesByUuids((rows || []).map(r => r.user_id));
        return { comments: (rows || []).map(r => ({ id: 100000000 + Number(r.id), body: r.body, created_at: Date.parse(r.created_at), user: profByUuid.get(r.user_id) || me })) };
      }
      const [{ data: rows }, { data: postRow }] = await Promise.all([
        sb.from('post_comments').select('*').eq('post_id', rawId).order('id', { ascending: true }),
        sb.from('media_posts').select('*').eq('id', rawId).maybeSingle()
      ]);
      await fetchProfilesByUuids([...(rows || []).map(r => r.user_id), ...(postRow ? [postRow.user_id] : [])]);
      return {
        post: postRow ? mapMediaPost(postRow, profByUuid.get(postRow.user_id), false) : null,
        comments: (rows || []).map(r => ({ id: Number(r.id), body: r.body, created_at: Date.parse(r.created_at), user: profByUuid.get(r.user_id) || me }))
      };
    }

    if (cleanPath.startsWith('/comment/') && cleanPath.endsWith('/delete')) {
      const cid = Number(cleanPath.split('/')[2]);
      if (cid >= 100000000) await sb.from('video_comments').delete().eq('id', cid - 100000000);
      else await sb.from('post_comments').delete().eq('id', cid);
      return { ok: true };
    }

    // Open Media (open_media_videos)
    if (cleanPath === '/videos') {
      const kind = params.get('kind') === 'short' ? 'short' : 'video';
      const tag = params.get('tag') || 'All';
      const qStr = (params.get('q') || '').trim().toLowerCase();
      let q = sb.from('open_media_videos').select('*').eq('kind', kind).order('id', { ascending: false }).limit(40);
      if (tag && tag !== 'All') q = q.eq('tag', tag);
      const { data: rows, error } = await q;
      if (error) throw new Error(error.message);
      await fetchProfilesByUuids((rows || []).map(r => r.user_id));
      const ids = (rows || []).map(r => r.id);
      const { data: lks } = ids.length ? await sb.from('video_likes').select('video_id').eq('user_id', meRow.id).in('video_id', ids) : { data: [] };
      const lkSet = new Set((lks || []).map(x => Number(x.video_id)));
      const posts = (rows || [])
        .filter(r => !qStr || String(r.title || '').toLowerCase().includes(qStr) || String(r.channel_name || '').toLowerCase().includes(qStr) || String(r.tag || '').toLowerCase().includes(qStr))
        .map(r => {
          const u = profByUuid.get(r.user_id) || me;
          return {
            id: 100000000 + Number(r.id),
            kind: r.kind,
            media: r.video_url,
            thumb: r.thumb || '',
            title: r.title,
            caption: r.description || '',
            tag: r.tag || 'Anime',
            duration: r.duration || 0,
            views: r.views || 0,
            likes: r.likes_count || 0,
            comments: r.comments_count || 0,
            liked: lkSet.has(Number(r.id)),
            created_at: Date.parse(r.created_at),
            user_id: u.id,
            user: u,
            channel: { id: u.id, name: r.channel_name || u.display_name, handle: r.channel_handle || u.username, avatar: r.channel_avatar || u.avatar, banner: u.banner }
          };
        });
      return { posts };
    }

    if (cleanPath === '/channel/me') {
      const ch = JSON.parse(localStorage.getItem(myChKey()) || 'null');
      return { channel: ch };
    }

    if (cleanPath === '/channel') {
      const ch = {
        id: me.id,
        name: String(body.name || me.display_name + ' TV').trim().slice(0, 40),
        handle: String(body.handle || me.username + '_tv').trim().toLowerCase().slice(0, 24),
        description: String(body.description || '').slice(0, 300),
        avatar: body.avatar || me.avatar,
        banner: body.banner || '#7C5CFF',
        subs: 0,
        mine: true
      };
      localStorage.setItem(myChKey(), JSON.stringify(ch));
      return { channel: ch };
    }

    if (cleanPath.startsWith('/channel/')) {
      const cid = Number(cleanPath.split('/')[2]);
      const u = await fetchProfileByNumOrUuid(cid) || me;
      const { data: rows } = await sb.from('open_media_videos').select('*').eq('user_id', u._uuid).order('id', { ascending: false });
      const mapped = (rows || []).map(r => ({
        id: 100000000 + Number(r.id), kind: r.kind, media: r.video_url, thumb: r.thumb || '', title: r.title,
        caption: r.description || '', tag: r.tag, views: r.views || 0, likes: r.likes_count || 0, comments: r.comments_count || 0,
        created_at: Date.parse(r.created_at), user_id: u.id, user: u
      }));
      const mineCh = u.id === me.id ? JSON.parse(localStorage.getItem(myChKey()) || 'null') : null;
      return {
        channel: mineCh || { id: u.id, name: mapped[0]?.channel_name || u.display_name, handle: u.username, avatar: u.avatar, banner: u.banner, subs: 0, mine: u.id === me.id },
        videos: mapped.filter(v => v.kind === 'video'),
        shorts: mapped.filter(v => v.kind === 'short')
      };
    }

    if (cleanPath === '/report') {
      const target = body.user_id ? await fetchProfileByNumOrUuid(body.user_id) : null;
      await sb.from('reports').insert({ reporter_id: meRow.id, target_user_id: target?._uuid || null, post_id: body.post_id ? Number(body.post_id) : null, reason: String(body.reason || 'Reported') });
      return { ok: true };
    }

    // Roulette / Mach mode (NX42RL)
    if (cleanPath === '/v42/rl/info') {
      const [frUuids, srvIds] = await Promise.all([myFriendUuids(), myServerIds()]);
      rlState.myFriends = frUuids;
      rlState.myServers = srvIds;
      const gate = rlGateForMe();
      return {
        friends: frUuids.length,
        servers: srvIds.length,
        locked: !gate.ok,
        need_age: false,
        gate
      };
    }

    if (cleanPath === '/v43/rl/dob') {
      const dob = String(body.dob || '').trim();
      const age = rlAgeFromDob(dob);
      if (age == null || age < 5 || age > 120) throw new Error('Pick a valid birthday');
      localStorage.setItem(rlDobKey(meRow.id), dob);
      const gate = rlGateForMe();
      return { gate };
    }

    if (cleanPath === '/v42/rl/start') {
      const gate = rlGateForMe();
      if (!gate.ok) return { state: 'off', locked: true, gate };
      const [frUuids, srvIds, blkSet] = await Promise.all([myFriendUuids(), myServerIds(), myBlockUuids()]);
      rlState.pool = body.pool === 'servers' ? 'servers' : 'friends';
      rlState.mode = body.mode === 'video' ? 'video' : 'voice';
      rlState.active = true;
      rlState.match = null;
      rlState.queueAt = Date.now();
      rlState.myFriends = frUuids;
      rlState.myServers = srvIds;
      rlState.myBlk = blkSet;
      await ensureRlChannel();
      await rlSyncPresence();
      rlTryMatch();
      return rlState.match ? { state: 'matched', match: rlState.match } : { state: 'waiting' };
    }

    if (cleanPath === '/v42/rl/poll') {
      if (!rlState.active) return { state: 'off' };
      if (!rlState.match) rlTryMatch();
      return rlState.match ? { state: 'matched', match: rlState.match } : { state: 'waiting' };
    }

    if (cleanPath === '/v42/rl/leave') {
      await rlLeave('leave');
      return { ok: true };
    }

    if (cleanPath.startsWith('/v42/rl/m/')) {
      const parts = cleanPath.split('/');
      const mid = Number(parts[4]);
      const action = parts[5] || '';
      const cur = rlState.match;
      const peerUuid = cur && Number(cur.id) === mid ? cur.other._uuid : null;

      if (action === 'next') {
        if (peerUuid && rlState.ch) {
          await rlState.ch.send({ type: 'broadcast', event: 'rl42', payload: { to: peerUuid, id: mid, action: 'end', why: 'skip' } }).catch(() => {});
        }
        rlState.match = null;
        rlState.lastEndAt = Date.now();
        await rlSyncPresence();
        rlTryMatch();
        return rlState.match ? { state: 'matched', match: rlState.match } : { state: 'waiting' };
      }

      if (action === 'sig' && peerUuid && rlState.ch) {
        await rlState.ch.send({ type: 'broadcast', event: 'rl42', payload: { to: peerUuid, id: mid, action: 'sig', sig: body.sig } }).catch(() => {});
        return { ok: true };
      }

      if (action === 'cam' && peerUuid && rlState.ch) {
        await rlState.ch.send({ type: 'broadcast', event: 'rl42', payload: { to: peerUuid, id: mid, action: 'cam', on: !!body.on } }).catch(() => {});
        return { ok: true };
      }

      if (action === 'report') {
        if (peerUuid) {
          rlState.blocked.add(peerUuid);
          if (rlState.ch) await rlState.ch.send({ type: 'broadcast', event: 'rl42', payload: { to: peerUuid, id: mid, action: 'end', why: 'report' } }).catch(() => {});
          const { data: rep } = await sb.from('reports').insert({
            reporter_id: meRow.id,
            target_user_id: peerUuid,
            reason: String(body.reason || 'Roulette report')
          }).select('id').maybeSingle();
          rlState.match = null;
          return { report_id: rep ? Number(rep.id) : Date.now() };
        }
        return { report_id: Date.now() };
      }

      if (action === 'why') {
        if (peerUuid || body.reason) {
          await sb.from('reports').insert({
            reporter_id: meRow.id,
            target_user_id: peerUuid || null,
            reason: 'Roulette detail: ' + String(body.reason || '')
          }).catch(() => {});
        }
        return { ok: true };
      }

      if (action === 'block') {
        if (peerUuid) {
          rlState.blocked.add(peerUuid);
          if (rlState.ch) await rlState.ch.send({ type: 'broadcast', event: 'rl42', payload: { to: peerUuid, id: mid, action: 'end', why: 'block' } }).catch(() => {});
          await sb.from('blocks').upsert({ blocker: meRow.id, blocked: peerUuid });
        }
        rlState.match = null;
        return { ok: true };
      }
      return { ok: true };
    }

    if (cleanPath === '/mod/v43/dob') {
      return { set: false, age: null };
    }
    if (cleanPath === '/mod/v44/rlgrp') {
      const target = body.user_id ? await fetchProfileByNumOrUuid(body.user_id) : null;
      const isStaff = target && (target.role === 'owner' || target.role === 'elder');
      return { staff: !!isStaff, grp: target?.age_group === '18+' ? 'adult' : 'minor', can_reset: false };
    }
    if (cleanPath === '/mod/remove') {
      if (meRow.role !== 'owner' && meRow.role !== 'elder') throw new Error('Staff only');
      const typ = String(body.type || ''), tid = Number(body.id || 0);
      if (typ === 'post' && tid) {
        if (tid >= 100000000) await sb.from('open_media_videos').delete().eq('id', tid - 100000000);
        else await sb.from('media_posts').delete().eq('id', tid);
      } else if (typ === 'comment' && tid) {
        if (tid >= 100000000) await sb.from('video_comments').delete().eq('id', tid - 100000000);
        else await sb.from('post_comments').delete().eq('id', tid);
      } else if (typ === 'story' && tid) {
        await sb.from('quickls').delete().eq('id', tid);
      } else if (typ === 'server' && tid && meRow.role === 'owner') {
        await sb.from('servers').delete().eq('id', tid);
      }
      return { ok: true };
    }

    // Safe defaults for legacy auxiliary modules so UI tabs never console-error
    if (cleanPath === '/notifs') return { notifs: [], unread: 0 };
    if (cleanPath === '/v40/prefs') return { prefs: {} };
    if (cleanPath === '/v40/streaks') return { streaks: {} };
    if (cleanPath === '/v55/plus') return { active: false, perks: [] };
    if (cleanPath === '/pb/me') return { balance: 0, streak: 1 };
    if (cleanPath === '/v65/emoji') return { emojis: [] };
    if (cleanPath === '/v75/tracks') return { tracks: [] };
    if (cleanPath === '/mu/liked_ids') return { ids: [] };
    if (cleanPath === '/mu/trending') return { items: [] };
    if (cleanPath === '/hl/archive' || cleanPath.startsWith('/hl/user/')) return { highlights: [], items: [] };
    return { ok: true };
  }

  async function updateCosmetics(input) {
    if (!sb || !meRow) {
      await ensureMe().catch(() => null);
    }
    if (!meRow) return { avatar_frame: '', name_plate: '', profile_effect: '' };
    const cur = parseCosmeticsObj(meRow, meRow._metaCosmetics);
    const next = {
      avatar_frame: input.avatar_frame !== undefined ? String(input.avatar_frame || '') : cur.avatar_frame,
      name_plate: input.name_plate !== undefined ? String(input.name_plate || '') : cur.name_plate,
      profile_effect: input.profile_effect !== undefined ? String(input.profile_effect || '') : cur.profile_effect
    };
    meRow._metaCosmetics = next;
    const patch = {};
    if ('avatar_frame' in meRow) patch.avatar_frame = next.avatar_frame;
    if ('name_plate' in meRow) patch.name_plate = next.name_plate;
    if ('profile_effect' in meRow) patch.profile_effect = next.profile_effect;
    if ('cosmetics' in meRow) patch.cosmetics = next;
    if (Object.keys(patch).length && sb) {
      try {
        const { data, error } = await sb.from('profiles').update(patch).eq('id', meRow.id).select('*').single();
        if (!error && data) {
          data._metaCosmetics = next;
          meRow = data;
        }
      } catch {}
    } else {
      Object.assign(meRow, next);
    }
    const mapped = mapProf(meRow);
    if (typeof S !== 'undefined' && S.me && mapped && S.me.id === mapped.id) {
      S.me = { ...S.me, ...mapped };
    }
    if (sb && sb.auth && sb.auth.updateUser) {
      sb.auth.updateUser({ data: { nx_cosmetics: next } }).catch(() => {});
    }
    return next;
  }

  /* ---------- Supabase Realtime WebSockets (Messages, Feeds, Quickls, Notes) ---------- */
  let rtReconnBound = false;
  function startRealtime() {
    if (!sb || !meRow || rtChannel) return;
    if (!rtReconnBound && typeof window !== 'undefined') {
      rtReconnBound = true;
      window.addEventListener('online', () => {
        if (sb && meRow && !rtChannel) startRealtime();
      });
    }
    const ch = sb.channel('nexus-live')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, async payload => {
        const row = payload.new;
        if (!row) return;
        const users = await fetchProfilesByUuids([row.user_id]);
        const m = mapMsg(row);
        const isChan = !!row.channel_id;
        if (isChan) {
          if (typeof S !== 'undefined' && S.chat && S.chat.chan && S.chat.id === m.conv_id && typeof onEvent === 'function') {
            onEvent('msg', { m, u: users[0] });
          } else if (typeof syncSoon === 'function') syncSoon(250);
          return;
        }
        if (typeof onEvent === 'function') onEvent('msg', { m, u: users[0] });
      })
      .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'messages' }, payload => {
        const old = payload.old;
        if (!old || typeof onEvent !== 'function') return;
        if (!old.channel_id || (typeof S !== 'undefined' && S.chat?.chan && S.chat.id === Number(old.channel_id))) {
          onEvent('del', { id: Number(old.id), conv_id: Number(old.conv_id || old.channel_id) });
        }
      })
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'profiles' }, payload => {
        const row = payload.new;
        if (!row) return;
        const mapped = mapProf(row);
        if (mapped && meRow && row.id === meRow.id) {
          meRow = { ...meRow, ...row };
          if (typeof S !== 'undefined' && S.me) S.me = { ...S.me, ...mapped };
        }
        if (window.NXCosmetics && typeof window.NXCosmetics.decorateAll === 'function') {
          requestAnimationFrame(() => window.NXCosmetics.decorateAll());
        }
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'media_reels' }, () => {
        if (typeof S !== 'undefined' && S.tab === 'media' && typeof refreshMediaFeed === 'function') {
          refreshMediaFeed();
        }
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'media_posts' }, () => {
        if (typeof S === 'undefined') return;
        if (S.tab === 'media') {
          if (document.getElementById('mcwfeed') && typeof mcwLoad === 'function') mcwLoad(true);
          else if (typeof refreshMediaFeed === 'function') refreshMediaFeed();
        } else if (S.media) {
          S.media.posts = null;
        }
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'open_media_videos' }, () => {
        if (typeof S !== 'undefined') {
          S.om && (S.om.posts = null);
          if (S.tab === 'openmedia' && typeof renderOpenMediaTab === 'function') renderOpenMediaTab(document.getElementById('main'));
        }
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'quickls' }, () => {
        if (window.NX67 && NX67.loadMine) NX67.loadMine(true).then(() => NX67.paint && NX67.paint()).catch(() => {});
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'notes' }, () => {
        if (window.NX72 && NX72.load) NX72.load(true).then(() => { if (S.tab === 'chat' && !S.chat && typeof renderPanel === 'function') renderPanel(); }).catch(() => {});
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'friend_requests' }, () => {
        if (typeof syncSoon === 'function') syncSoon(200);
      })
      .on('broadcast', { event: 'typing' }, ({ payload }) => {
        if (payload && payload.user_id !== (typeof S !== 'undefined' && S.me?.id) && typeof onEvent === 'function') onEvent('typing', payload);
      });
    rtChannel = ch;
    ch.subscribe(status => {
      if (rtChannel !== ch) return;
      if (status === 'SUBSCRIBED') {
        if (typeof RT !== 'undefined') { RT.up = true; RT.lastOk = Date.now(); RT.failN = 0; }
      } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') {
        if (typeof RT !== 'undefined') { RT.up = false; RT.failN = (RT.failN || 0) + 1; }
        if (status === 'CLOSED') rtChannel = null;
      }
    });
  }

  function stopRealtime() {
    rlLeave('leave').catch(() => {});
    const ch = rtChannel;
    rtChannel = null;
    if (ch && sb) {
      sb.removeChannel(ch).catch(() => {});
    }
    if (typeof RT !== 'undefined') RT.up = false;
  }

  function getRedirectUrl() {
    if (typeof window !== 'undefined' && window.location && window.location.origin) {
      return window.location.origin + '/';
    }
    return 'https://open-nexus.is-a.dev/';
  }

  async function signInWithOAuth(provider, extraOptions) {
    if (!sb) throw new Error('Supabase client failed to load');
    const { data, error } = await sb.auth.signInWithOAuth({
      provider: provider || 'google',
      options: Object.assign({ redirectTo: getRedirectUrl() }, extraOptions || {})
    });
    if (error) throw new Error(error.message);
    return data;
  }

  window.NXSB = {
    url: SUPABASE_URL,
    key: SUPABASE_PUBLISHABLE_KEY,
    client: sb,
    getRedirectUrl,
    signInWithOAuth,
    ensureMe,
    updateCosmetics,
    profileById: id => profByNum.get(Number(id)) || null,
    compressWebP,
    parseVideoUrl,
    parseReelUrl,
    listReels,
    createReel,
    deleteReel,
    request,
    startRealtime,
    stopRealtime
  };
  window.nxCompressWebP = compressWebP;
  window.nxParseVideoUrl = parseVideoUrl;
  window.nxParseReelUrl = parseReelUrl;
})();
