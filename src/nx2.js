'use strict';
/* ================= Nexus 2.3: Stories + Server upgrade ================= */
NICON.story = '📖';
const SBG = { g1: 'linear-gradient(135deg,#8B5CF6,#EC4899)', g2: 'linear-gradient(135deg,#22D3EE,#8B5CF6)', g3: 'linear-gradient(135deg,#F97316,#EC4899)', g4: 'linear-gradient(135deg,#22C55E,#0EA5E9)', g5: 'linear-gradient(135deg,#111827,#4B5563)', g6: 'linear-gradient(135deg,#F43F5E,#F59E0B)', g7: 'linear-gradient(135deg,#6366F1,#0F172A)', g8: 'linear-gradient(135deg,#FDE047,#F472B6)' };
const sbg = b => SBG[b] || (/^#[0-9a-fA-F]{6}$/.test(b || '') ? b : SBG.g1);
const ST = { data: null, at: 0, loading: null };
async function loadStories(force) {
  if (!S.me || isSusp()) return ST.data;
  if (!force && ST.data && Date.now() - ST.at < 45000) return ST.data;
  if (ST.loading) return ST.loading;
  ST.loading = api('/stories').then(d => { ST.data = d; ST.at = Date.now(); paintStoryBars(); try { if (typeof ppPreload === 'function') [d.mine, ...(d.users || [])].filter(Boolean).forEach(gg => (gg.stories || []).forEach(x => { if (x.kind === 'post' && x.post && !x.post.unavailable) ppPreload(x.post.kind === 'photo' ? x.post.media : x.post.thumb); })); } catch {} return d; }).catch(() => ST.data).finally(() => { ST.loading = null; });
  return ST.loading;
}
function storyBar() {
  if (!S.me || isSusp()) return '';
  const d = ST.data || { mine: null, users: [] };
  const mine = d.mine;
  const me = `<div class="sb-it mine" data-sbme="1"><span class="sb-ring ${mine ? 'seen own' : 'none'}">${avatar(S.me, 58, false, 'var(--bg)')}</span><button class="sb-add" data-sbadd="1" aria-label="Add to your story">+</button><small>${mine ? 'Your story' : 'Your story +'}</small></div>`;
  const others = d.users.map(g => `<button class="sb-it" data-sbu="${g.user.id}"><span class="sb-ring ${g.unseen ? '' : 'seen'}">${avatar(g.user, 58, false, 'var(--bg)')}</span><small>${esc(g.user.display_name)}</small></button>`).join('');
  return `<div class="sbar" aria-label="Stories">${me}${others}${!ST.data ? '<div class="sb-it ghost"><span class="sb-ring seen"></span><small>…</small></div>' : ''}</div>`;
}
function bindStoryBar(root) {
  root.querySelectorAll('.sbar [data-sbu]').forEach(b => b.onclick = () => openStoryUser(+b.dataset.sbu));
  root.querySelectorAll('.sbar [data-sbadd]').forEach(b => b.onclick = e => { e.stopPropagation(); storyComposer(); });
  root.querySelectorAll('.sbar [data-sbme]').forEach(b => b.onclick = e => { if (e.target.closest('[data-sbadd]')) return; ST.data?.mine ? openStoryUser(S.me.id) : storyComposer(); });
}
function paintStoryBars() {
  document.querySelectorAll('.sbar').forEach(el => { const t = document.createElement('div'); t.innerHTML = storyBar(); const n = t.firstElementChild; if (!n) return; n.scrollLeft = el.scrollLeft; el.replaceWith(n); bindStoryBar(n.parentElement || document); });
}
function injectStoryBar(scroller) {
  if (!scroller || scroller.querySelector('.sbar') || isSusp()) return;
  scroller.insertAdjacentHTML('afterbegin', storyBar()); bindStoryBar(scroller); loadStories();
}
(function () {
  const _rp = renderPanel;
  renderPanel = function () { const r = _rp.apply(this, arguments); try { if (S.rail === 'home') injectStoryBar(document.querySelector('#panel .scroll')); } catch (e) { console.warn(e); } return r; };
  const _df = drawFeed;
  drawFeed = function () { const r = _df.apply(this, arguments); try { injectStoryBar($('#feed')); } catch (e) { console.warn(e); } return r; };
  setInterval(() => { if (S.me && document.visibilityState === 'visible' && document.querySelector('.sbar')) loadStories(); }, 60000);
})();

/* ----- composer ----- */
function storyComposer() {
  if (isSusp()) return toast('You are suspended, stories are locked for now');
  const keys = Object.keys(SBG); let bg = 'g1', file = null, kind = 'text', dur = 0, url = null;
  const el = document.createElement('div'); el.className = 'viewer scmp';
  el.innerHTML = `<div class="sc-top"><button class="sc-x" data-x="close" aria-label="Close">✕</button><b>New story</b><span class="grow"></span><button class="sc-bgb" data-x="bg" aria-label="Change color">🎨</button></div>
    <div class="sc-stage" style="background:${sbg(bg)}"><div class="sc-media"></div><textarea class="sc-text" maxlength="200" placeholder="Type something…"></textarea></div>
    <div class="sc-bottom"><div class="sc-tools"><button class="sc-tool" data-x="pick">📷<span>Photo / Video</span></button><button class="sc-tool on" data-x="txt">Aa<span>Text</span></button></div>
    <div class="sc-note">👥 Only your friends can see it · disappears in 24 h</div>
    <div class="sc-prog hidden"><i></i></div>
    <button class="btn full sc-share" data-x="share">Share to story ✨</button></div>
    <input type="file" accept="image/*,video/mp4,video/webm,video/quicktime" class="hidden" id="scfile">`;
  app.appendChild(el);
  const stage = el.querySelector('.sc-stage'), media = el.querySelector('.sc-media'), ta = el.querySelector('.sc-text'), fi = el.querySelector('#scfile');
  const setMode = k => { kind = k; el.classList.toggle('hasmedia', k !== 'text'); ta.placeholder = k === 'text' ? 'Type something…' : 'Add a caption…'; el.querySelectorAll('.sc-tool').forEach(b => b.classList.toggle('on', (b.dataset.x === 'txt') === (k === 'text'))); stage.style.background = k === 'text' ? sbg(bg) : '#000'; };
  const close = () => { if (url) URL.revokeObjectURL(url); el.remove(); };
  el.querySelector('[data-x=close]').onclick = close;
  el.querySelector('[data-x=bg]').onclick = () => { bg = keys[(keys.indexOf(bg) + 1) % keys.length]; if (kind === 'text') stage.style.background = sbg(bg); };
  el.querySelector('[data-x=txt]').onclick = () => { file = null; media.innerHTML = ''; setMode('text'); ta.focus(); };
  el.querySelector('[data-x=pick]').onclick = () => fi.click();
  fi.onchange = async () => {
    const f = fi.files[0]; fi.value = ''; if (!f) return;
    const isV = f.type.startsWith('video/');
    if (!isV && !f.type.startsWith('image/')) return toast('Pick a photo or a video');
    if (isV && f.size > 25 * 1024 * 1024) return toast('Video too big (max 25 MB)');
    if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(f);
    if (isV) {
      const v = document.createElement('video'); v.src = url; v.muted = true; v.playsInline = true; v.loop = true; v.autoplay = true;
      try { await new Promise((res, rej) => { v.onloadedmetadata = res; v.onerror = rej; setTimeout(res, 6000); }); } catch { return toast('Could not read this video'); }
      dur = isFinite(v.duration) ? v.duration : 0;
      if (dur > 30.5) return toast(`Video is ${Math.round(dur)} s. Stories can be max 30 seconds ✂️`);
      media.innerHTML = ''; media.appendChild(v); v.play().catch(() => {}); file = f; setMode('video');
    } else { media.innerHTML = `<img src="${url}" alt="">`; file = f; dur = 0; setMode('photo'); }
  };
  el.querySelector('[data-x=share]').onclick = async e => {
    const btn = e.currentTarget; if (btn.disabled) return;
    const text = ta.value.trim();
    if (kind === 'text' && !text) return toast('Write something first ✍️');
    btn.disabled = true; btn.textContent = 'Posting…';
    const pr = el.querySelector('.sc-prog'); 
    try {
      let mediaUrl = '';
      if (kind !== 'text') {
        pr.classList.remove('hidden');
        let blob = file, type = file.type;
        if (kind === 'photo') { const img = await loadImg(file); const s = Math.min(1, 1440 / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .86)); type = 'image/jpeg'; }
        if (type === 'video/quicktime' || !type) type = type || 'video/mp4';
        const up = await xhrUpload('/story/upload', blob, type, r => { pr.firstElementChild.style.width = Math.round(r * 100) + '%'; btn.textContent = `Uploading… ${Math.round(r * 100)}%`; });
        mediaUrl = up.url;
      }
      await api('/story', { body: { kind, media: mediaUrl, text, bg, dur } });
      close(); toast('Story posted ✨ Friends can see it for 24 h'); await loadStories(true);
    } catch (x) { toast(x.message); btn.disabled = false; btn.textContent = 'Share to story ✨'; pr.classList.add('hidden'); }
  };
  setTimeout(() => ta.focus(), 50);
}

/* ----- viewer ----- */
async function openStoryUser(uid, storyId) {
  let d = await loadStories(!ST.data || Date.now() - ST.at > 10000);
  if (!d) return toast('Could not load stories');
  const list = [...(d.mine ? [d.mine] : []), ...d.users];
  let gi = list.findIndex(g => g.user.id === uid);
  if (gi < 0) { d = await loadStories(true); const l2 = [...(d?.mine ? [d.mine] : []), ...(d?.users || [])]; gi = l2.findIndex(g => g.user.id === uid); if (gi < 0) return toast('This story is gone (stories last 24 h)'); list.splice(0, list.length, ...l2); }
  // own story: only own; friends: continue through friends
  const groups = uid === S.me.id ? [list[gi]] : list.filter(g => g.user.id !== S.me.id);
  storyViewer(groups, Math.max(0, groups.findIndex(g => g.user.id === uid)), storyId);
}
function storyViewer(groups, gi, startId) {
  document.querySelector('.sv')?.remove();
  const el = document.createElement('div'); el.className = 'viewer sv'; app.appendChild(el);
  let g, si = 0, t0 = 0, elapsed = 0, paused = false, len = 5000, vid = null, raf = 0, closed = false;
  const firstUnseen = gg => { const i = gg.stories.findIndex(s => !s.seen); return i < 0 ? 0 : i; };
  const close = () => { if (closed) return; closed = true; cancelAnimationFrame(raf); if (vid) { vid.pause(); vid.src = ''; } el.classList.add('out'); setTimeout(() => el.remove(), 180); paintStoryBars(); };
  const pause = on => { paused = on; if (vid) on ? vid.pause() : vid.play().catch(() => {}); if (!on) t0 = performance.now() - elapsed; el.classList.toggle('paused', on); };
  const next = () => { if (si < g.stories.length - 1) show(gi, si + 1); else if (gi < groups.length - 1) show(gi + 1, firstUnseen(groups[gi + 1])); else close(); };
  const prev = () => { if (si > 0) show(gi, si - 1); else if (gi > 0) show(gi - 1, 0); else show(gi, 0); };
  function show(ngi, nsi) {
    gi = ngi; g = groups[gi]; si = nsi; const s = g.stories[si]; if (!s) return close();
    const mine = g.user.id === S.me.id;
    if (vid) { vid.pause(); vid.src = ''; vid = null; }
    el.innerHTML = `<div class="sv-bars">${g.stories.map((x, i) => `<i><b style="width:${i < si ? 100 : 0}%"></b></i>`).join('')}</div>
      <div class="sv-head">${avatar(g.user, 34, false, '#000')}<span class="sv-who"><b>${esc(mine ? 'Your story' : g.user.display_name)}</b>${rb(g.user)}<small>${ago(s.created_at)}</small></span><span class="grow"></span><button class="sv-btn" data-x="menu" aria-label="More">⋯</button><button class="sv-btn" data-x="close" aria-label="Close">✕</button></div>
      <div class="sv-stage" style="${s.kind === 'text' ? 'background:' + sbg(s.bg) : ''}">${s.kind === 'photo' ? `<img src="${esc(s.media)}" alt="story">` : s.kind === 'video' ? `<video src="${esc(s.media)}" playsinline preload="auto"></video>` : s.kind === 'post' && typeof ppStoryCardHtml === 'function' ? ppStoryCardHtml(s) : `<div class="sv-txt">${esc(s.text)}</div>`}${s.kind !== 'text' && s.text ? `<div class="sv-cap">${esc(s.text)}</div>` : ''}${s.credit ? `<div class="sv-credit">↻ @${esc(s.credit.username)}</div>` : ''}<div class="sv-tap l"></div><div class="sv-tap r"></div></div>
      <div class="sv-foot">${mine ? `<button class="sv-seen" data-x="seen">👁 Seen by ${s.views || 0}</button><span class="grow"></span><button class="sv-btn" data-x="add" aria-label="Add story">＋</button><button class="sv-btn" data-x="del" aria-label="Delete story">🗑</button>`
        : `<div class="sv-emo">${['😂', '😮', '😍', '😢', '🔥', '👏'].map(e => `<button data-emo="${e}">${e}</button>`).join('')}</div><form class="sv-reply"><input placeholder="Reply to ${esc(g.user.display_name)}…" maxlength="500" aria-label="Reply"><button class="sv-send" aria-label="Send">➤</button></form>`}</div>`;
    const bars = el.querySelectorAll('.sv-bars b');
    len = 5000; elapsed = 0; t0 = performance.now(); paused = false; el.classList.remove('paused');
    if (s.kind === 'video') {
      vid = el.querySelector('video'); len = Math.max(1000, (s.dur || 15) * 1000);
      vid.onloadedmetadata = () => { if (isFinite(vid.duration) && vid.duration > 0) len = vid.duration * 1000; };
      vid.onended = () => { if (!closed) next(); };
      vid.play().catch(() => { vid.muted = true; vid.play().catch(() => {}); });
    }
    if (!mine && !s.seen) { s.seen = 1; g.unseen = g.stories.some(x => !x.seen); api(`/story/${s.id}/view`, { body: {} }).catch(() => {}); }
    cancelAnimationFrame(raf);
    const tick = () => {
      if (closed || !el.isConnected) { if (vid) { vid.pause(); } closed = true; return; }
      if (!paused) {
        elapsed = vid && vid.duration ? vid.currentTime * 1000 : performance.now() - t0;
        const pc = Math.min(100, elapsed / len * 100); if (bars[si]) bars[si].style.width = pc + '%';
        if (!vid && elapsed >= len) return next();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    bindFoot(s, mine);
    try { if (typeof ppPreload === 'function') groups.forEach(gg => gg.stories.forEach(x => { if (x.kind === 'post' && x.post && !x.post.unavailable) ppPreload(x.post.kind === 'photo' ? x.post.media : x.post.thumb); })); } catch {}
    const ppo = el.querySelector('[data-ppopen]'); if (ppo) ppo.onclick = ev => { ev.stopPropagation(); close(); ppOpenPost(+ppo.dataset.ppopen); };
  }
  function bindFoot(s, mine) {
    el.querySelector('[data-x=close]').onclick = close;
    el.querySelector('[data-x=menu]').onclick = () => { pause(true); storyMenu(s, g, mine, () => { pause(false); }, () => { removeLocal(s); }); };
    if (mine) {
      el.querySelector('[data-x=seen]').onclick = () => { pause(true); storyViewersSheet(s, () => pause(false)); };
      el.querySelector('[data-x=add]').onclick = () => { close(); storyComposer(); };
      el.querySelector('[data-x=del]').onclick = async () => { pause(true); if (!(await NXUI.confirm('Delete this story?'))) return pause(false); try { await api(`/story/${s.id}/delete`, { body: {} }); toast('Story deleted'); removeLocal(s); } catch (x) { toast(x.message); pause(false); } };
    } else {
      const f = el.querySelector('.sv-reply'), inp = f.querySelector('input');
      inp.onfocus = () => pause(true); inp.onblur = () => { if (!inp.value) pause(false); };
      f.onsubmit = async e => { e.preventDefault(); const text = inp.value.trim(); if (!text) return; inp.value = ''; inp.blur(); try { await api(`/story/${s.id}/reply`, { body: { text } }); toast('Reply sent to DM ✓'); } catch (x) { toast(x.message); } pause(false); };
      el.querySelectorAll('[data-emo]').forEach(b => b.onclick = async ev => { ev.stopPropagation(); flyEmoji(b.dataset.emo); try { await api(`/story/${s.id}/reply`, { body: { emoji: b.dataset.emo } }); toast('Sent ' + b.dataset.emo); } catch (x) { toast(x.message); } });
    }
  }
  function removeLocal(s) {
    g.stories = g.stories.filter(x => x.id !== s.id); ST.at = 0;
    if (!g.stories.length) { groups.splice(gi, 1); if (!groups.length) { loadStories(true); return close(); } show(Math.min(gi, groups.length - 1), 0); }
    else show(gi, Math.min(si, g.stories.length - 1));
    loadStories(true);
  }
  function flyEmoji(e) { const s = document.createElement('div'); s.className = 'sv-fly'; s.textContent = e; el.appendChild(s); setTimeout(() => s.remove(), 1200); }
  // gestures: tap left/right, hold to pause, swipe down to close
  let sx = 0, sy = 0, st = 0, holdT = 0, held = false, down = false;
  el.addEventListener('pointerdown', e => {
    if (e.target.closest('.sv-foot, .sv-head, .ppsc-open')) return;
    down = true; sx = e.clientX; sy = e.clientY; st = Date.now(); held = false;
    holdT = setTimeout(() => { held = true; pause(true); }, 220);
  });
  el.addEventListener('pointermove', e => { if (!down) return; const dy = e.clientY - sy; if (dy > 10) { clearTimeout(holdT); el.style.transform = `translateY(${Math.max(0, dy)}px)`; el.style.opacity = String(Math.max(.3, 1 - dy / 500)); } });
  const up = e => {
    if (!down) return; down = false; clearTimeout(holdT);
    const dy = e.clientY - sy, dx = e.clientX - sx;
    el.style.transform = ''; el.style.opacity = '';
    if (dy > 90) return close();
    if (held) { pause(false); return; }
    if (Math.abs(dx) > 60) return dx < 0 ? next() : prev();
    if (Date.now() - st < 400 && Math.abs(dy) < 20) { const r = el.getBoundingClientRect(); (e.clientX - r.left) < r.width * 0.33 ? prev() : next(); }
  };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', e => { down = false; clearTimeout(holdT); el.style.transform = ''; el.style.opacity = ''; if (held) pause(false); });
  el.addEventListener('contextmenu', e => e.preventDefault());
  const s0 = startId ? groups[gi].stories.findIndex(s => s.id === startId) : -1;
  show(gi, s0 >= 0 ? s0 : (groups[gi].user.id === S.me.id ? 0 : firstUnseen(groups[gi])));
  el._close = close;
  return el;
}
function storyMenu(s, g, mine, onClose, onRemoved) {
  const v = sheet(`<h2>Story</h2><div class="mgroup">
      ${mine ? `<button class="mitem danger" data-x="del">${IC.trash}<span class="grow">Delete story</span></button>` : `<button class="mitem" data-x="prof">${IC.user}<span class="grow">View profile</span></button><button class="mitem danger" data-x="rep">🚩<span class="grow">Report story</span></button>`}
      ${!mine && isStaffMe() ? `<button class="mitem danger" data-x="rm">🛡️<span class="grow">Remove story (Elders)</span></button>` : ''}</div>
      <p class="note">👥 Stories are friends-only and disappear after 24 h.</p>`, onClose);
  const on = (x, f) => { const b = v.querySelector(`[data-x=${x}]`); if (b) b.onclick = f; };
  on('del', async () => { if (!(await NXUI.confirm('Delete this story?'))) return; try { await api(`/story/${s.id}/delete`, { body: {} }); v.close(); toast('Story deleted'); onRemoved(); } catch (x) { toast(x.message); } });
  on('prof', () => { v.close(); document.querySelector('.sv')?._close?.(); profileSheet(g.user.id); });
  on('rep', async () => { const reason = (await NXUI.ask('Why are you reporting this story?')); if (reason === null) return; try { const d = await api('/report', { body: { story_id: s.id, user_id: g.user.id, reason: reason || 'Story' } }); v.close(); toast(d.msg || 'Reported'); } catch (x) { toast(x.message); } });
  on('rm', async () => { const reason = (await NXUI.ask('Reason (shown in the mod log):', '')); if (reason === null) return; try { await api('/mod/remove', { body: { type: 'story', id: s.id, reason } }); v.close(); toast('Story removed 🛡️'); onRemoved(); } catch (x) { toast(x.message); } });
}
async function storyViewersSheet(s, onClose) {
  let d; try { d = await api(`/story/${s.id}/viewers`); } catch (x) { toast(x.message); return onClose && onClose(); }
  sheet(`<h2>👁 Seen by ${d.viewers.length}</h2>${d.viewers.length ? d.viewers.map(u => `<div class="row" style="margin:0">${avatar(u, 38, false)}<span class="t"><span class="n">${esc(u.display_name)}</span><span class="s">${ago(u.seen_at)}</span></span>${u.react ? `<span style="font-size:22px">${esc(u.react)}</span>` : ''}</div>`).join('') : '<div class="empty"><div class="big">👀</div>No views yet</div>'}`, onClose);
}
// DM bubble for story replies
function storyQuote(mt, mine) {
  const st = mt.story; if (!st) return '';
  const thumb = st.kind === 'photo' && st.media ? `<img src="${esc(st.media)}" alt="">` : st.kind === 'video' ? '<span class="sq-ic">🎬</span>' : `<span class="sq-ic" style="background:${sbg(st.bg)}">Aa</span>`;
  return `<div class="squote">${thumb}<span><small>${st.react ? (mine ? 'You reacted to their story' : 'Reacted to your story') : (mine ? 'You replied to their story' : 'Replied to your story')}</small>${st.text ? `<b>${esc(st.text)}</b>` : ''}</span></div>`;
}
(function () {
  const _mh = msgHtml;
  msgHtml = function (m, prev, c) {
    let h = _mh.apply(this, arguments);
    try { if (m.kind === 'text' && m.meta && m.meta.includes('"story"')) { const mt = metaOf(m); if (mt.story) h = h.replace('<div class="txt', storyQuote(mt, m.user_id === S.me.id) + '<div class="txt'); } } catch (e) {}
    return h;
  };
  const _on = openNotif;
  openNotif = function (n) { const l = n && n.link || ''; if (l.startsWith('story:')) return openStoryUser(+l.slice(6)); return _on.apply(this, arguments); };
})();

/* ================= Server upgrade: roles, categories, voice rooms ================= */
const PERM = { CHAN: 1, KICK: 2, MSGS: 4, EVERY: 8 };
const PERM_LABEL = [[1, '📁 Manage channels', 'Create, rename, delete and move channels'], [2, '👢 Kick / ban members', 'Remove people from the server'], [4, '🧹 Manage messages', 'Delete other people’s messages'], [8, '📣 Mention @everyone', 'Ping everyone in the server']];
const srvOf = id => S.servers.find(x => String(x.id) === String(id));
const can = (s, bit) => !!s && (s.owner_id === S.me.id || ((s.perms || 0) & bit));
const SM = {}; // server member cache: sid -> { at, byId, roles }
async function srvMembers(sid, force) {
  const c = SM[sid]; if (!force && c && Date.now() - c.at < 60000) return c;
  const d = await api(`/server/${sid}/members`);
  const byId = {}; for (const u of d.members) byId[u.id] = u;
  return (SM[sid] = { at: Date.now(), byId, roles: d.roles, members: d.members, owner_id: d.owner_id, my_perms: d.my_perms });
}
function topRole(sm, uid) { const u = sm && sm.byId[uid]; if (!u || !u.roles || !u.roles.length) return null; return sm.roles.find(r => u.roles.includes(r.id)) || null; }
function roleColor(sid, uid) { const r = topRole(SM[sid], uid); return r ? r.color : ''; }

function chanBtn(s, c) {
  if (c.type === 'voice') {
    const inRoom = c.voice || []; const here = VC.id === c.id;
    return `<button class="chan vchan ${here ? 'on' : ''}" data-voice="${c.id}"><span class="hash">${IC.speaker}</span><span class="grow">${esc(c.name)}</span>${inRoom.length ? `<span class="vcount">${inRoom.length}/6</span>` : ''}</button>
      ${inRoom.map(u => `<div class="vuser" data-vsp="${u.id}">${avatar(u, 22, false)}<span class="grow" style="${roleColor(s.id, u.id) ? 'color:' + roleColor(s.id, u.id) : ''}">${esc(u.display_name)}</span>${u.deaf ? '<i title="Deafened">🔇</i>' : u.muted ? `<i title="Muted">${sz(IC.micOff, 14)}</i>` : ''}</div>`).join('')}`;
  }
  return `<button class="chan ${c.unread ? 'unread' : ''}" data-chan="${c.id}"><span class="hash">#</span><span class="grow">${esc(c.name)}</span>${c.unread ? '<span style="width:8px;height:8px;background:#fff;border-radius:50%"></span>' : ''}</button>`;
}
function renderServerPanel(p, s) {
  const mc = can(s, PERM.CHAN);
  const cats = [...(s.cats || [])].sort((a, b) => a.position - b.position || a.id - b.id);
  const catIds = new Set(cats.map(c => c.id));
  const byPos = (a, b) => a.position - b.position || a.id - b.id;
  const loose = s.channels.filter(c => !c.category_id || !catIds.has(c.category_id));
  const text = loose.filter(c => c.type === 'text').sort(byPos), voice = loose.filter(c => c.type === 'voice').sort(byPos);
  const plus = (cat, type) => mc ? `<button class="iconbtn" style="width:26px;height:26px" data-newch="${cat || ''}" data-ty="${type}" aria-label="New channel">${IC.plus}</button>` : '';
  let html = `<button class="server-head" data-act="serverMenu" style="width:100%;text-align:left"><span class="grow">${esc(s.name)}<small>${s.member_count} Member${s.member_count > 1 ? 's' : ''} • ${esc(s.invite_code)}</small></span><span class="chev-d">⌄</span></button>
    <div class="scroll">
    <button class="invite-card" data-act="invite" style="width:calc(100% - 24px);text-align:left">${sz(IC.addUser, 26, 'color:var(--accent2)')}<span style="flex:1"><b>Invite friends</b><br><small style="color:var(--dim)">Code: ${esc(s.invite_code)}</small></span></button>`;
  if (text.length || mc) html += `<div class="sect"><span class="grow">Text Channels</span>${plus('', 'text')}</div>` + text.map(c => chanBtn(s, c)).join('');
  if (voice.length || mc) html += `<div class="sect"><span class="grow">Voice Channels</span>${plus('', 'voice')}</div>` + voice.map(c => chanBtn(s, c)).join('');
  for (const cat of cats) {
    const closed = !!prefs['cat' + cat.id]; const ch = s.channels.filter(c => c.category_id === cat.id).sort(byPos);
    const unread = ch.some(c => c.unread);
    html += `<div class="sect catsec"><button class="cathead grow" data-cat="${cat.id}"><span class="cchev ${closed ? 'shut' : ''}">⌄</span>${esc(cat.name)}${closed && unread ? ' <span class="cdot"></span>' : ''}</button>${plus(cat.id, 'text')}</div>`;
    if (!closed) html += ch.map(c => chanBtn(s, c)).join('') || '<div class="cempty">No channels yet</div>';
    else html += ch.filter(c => c.type === 'voice' && c.voice && c.voice.length).map(c => chanBtn(s, c)).join('');
  }
  html += `<button class="chan" data-act="members"><span class="hash">${sz(IC.friends, 20)}</span><span class="grow">Members</span></button></div>`;
  p.innerHTML = html;
  p.querySelectorAll('[data-chan]').forEach(b => b.onclick = () => openChat(+b.dataset.chan, s));
  p.querySelectorAll('[data-voice]').forEach(b => b.onclick = () => joinVoice(s, s.channels.find(c => c.id === +b.dataset.voice)));
  p.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { const k = 'cat' + b.dataset.cat; if (prefs[k]) delete prefs[k]; else prefs[k] = 1; savePrefs(); renderPanel(); });
  p.querySelectorAll('[data-newch]').forEach(b => b.onclick = e => { e.stopPropagation(); newChannelSheet(s, +b.dataset.newch || null, b.dataset.ty); });
  bindActs(p, s);
  if (!SM[s.id] || Date.now() - SM[s.id].at > 60000) srvMembers(s.id).then(() => { if (String(S.rail) === String(s.id) && !S.chat) { /* repaint names with role colours */ p.querySelectorAll('.vuser[data-vsp]').forEach(e => { const col = roleColor(s.id, +e.dataset.vsp); if (col) e.querySelector('.grow').style.color = col; }); } }).catch(() => {});
  paintSpeaking();
}
newChannelSheet = function (s, catId = null, type0 = 'text') {
  let type = type0 === 'voice' ? 'voice' : 'text';
  const cats = s.cats || [];
  const v = sheet(`<h2>Create Channel</h2><div class="seg"><button data-t="text" class="${type === 'text' ? 'on' : ''}"># Text</button><button data-t="voice" class="${type === 'voice' ? 'on' : ''}">🔊 Voice</button></div>
    <label class="f" for="cname">Channel name</label><input class="in" id="cname" maxlength="30" placeholder="${type === 'voice' ? 'Chill Room' : 'new-channel'}">
    ${cats.length ? `<label class="f" for="ccat">Category</label><select class="in" id="ccat"><option value="">No category</option>${cats.map(c => `<option value="${c.id}" ${c.id === catId ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select>` : ''}
    <p class="note" id="cvnote" style="${type === 'voice' ? '' : 'display:none'}">🔊 Voice rooms: up to 6 people talk together. Works best on WiFi.</p>
    <div class="err" id="cerr"></div><button class="btn full" id="cmk">Create Channel</button>`);
  v.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { type = b.dataset.t; v.querySelectorAll('[data-t]').forEach(x => x.classList.toggle('on', x === b)); $('#cvnote', v).style.display = type === 'voice' ? '' : 'none'; });
  $('#cmk', v).onclick = async () => { try { const cat = $('#ccat', v)?.value || null; const d = await api(`/server/${s.id}/channel`, { body: { name: $('#cname', v).value, type, category_id: cat ? +cat : null } }); v.close(); await sync(true); renderTab(); if (type === 'text') openChat(d.id, srvOf(s.id)); } catch (x) { $('#cerr', v).textContent = x.message; } };
};
serverMenu = function (s) {
  s = srvOf(s.id) || s; const owner = s.owner_id === S.me.id; const mc = can(s, PERM.CHAN);
  const v = sheet(`<h2>${esc(s.name)}</h2>
    <div class="mgroup"><button class="mitem" data-x="invite">${IC.addUser}<span class="grow">Invite friends</span></button>
      <button class="mitem" data-x="members">${IC.friends}<span class="grow">Members</span></button>
      ${mc ? `<button class="mitem" data-x="chan">${IC.plus}<span class="grow">Create channel</span></button><button class="mitem" data-x="cat">📁<span class="grow">Create category</span></button>` : ''}
      ${owner ? `<button class="mitem" data-x="settings">${IC.gear}<span class="grow">Server settings</span><span class="chev">›</span></button>` : mc ? `<button class="mitem" data-x="settings">${IC.edit}<span class="grow">Channels & categories</span><span class="chev">›</span></button>` : ''}</div>
    <div class="mgroup">${owner ? `<button class="mitem danger" data-x="del">${IC.trash}<span class="grow">Delete server</span></button>` : `<button class="mitem danger" data-x="leave">${IC.out}<span class="grow">Leave server</span></button>`}</div>`);
  const on = (x, f) => { const b = v.querySelector(`[data-x=${x}]`); if (b) b.onclick = () => { v.close(); f(); }; };
  on('invite', () => inviteSheet(s)); on('members', () => membersSheet(s)); on('chan', () => newChannelSheet(s)); on('settings', () => serverSettings(s.id));
  on('cat', async () => { const n = (await NXUI.ask('Category name (like “Gaming” or “Homework”)')); if (!n) return; try { await api(`/server/${s.id}/cat`, { body: { name: n } }); await sync(true); renderTab(); toast('Category created 📁'); } catch (x) { toast(x.message); } });
  on('del', async () => { if (!(await NXUI.confirm(`Delete "${s.name}" for everyone? This can't be undone.`))) return; if (VC.sid === s.id) leaveVoice(); await api(`/server/${s.id}/delete`, { body: {} }); S.rail = 'home'; await sync(true); renderTab(); toast('Server deleted'); });
  on('leave', async () => { if (!(await NXUI.confirm(`Leave "${s.name}"?`))) return; if (VC.sid === s.id) leaveVoice(); await api(`/server/${s.id}/leave`, { body: {} }); S.rail = 'home'; await sync(true); renderTab(); });
};
membersSheet = async function (s) {
  s = srvOf(s.id) || s;
  let d; try { d = await srvMembers(s.id, true); } catch (x) { return toast(x.message); }
  const online = u => u.status && u.status !== 'offline';
  const groups = []; const used = new Set();
  for (const r of d.roles) { const ms = d.members.filter(u => !used.has(u.id) && online(u) && topRole(d, u.id)?.id === r.id); ms.forEach(u => used.add(u.id)); if (ms.length) groups.push([r.name, r.color, ms]); }
  const on = d.members.filter(u => !used.has(u.id) && online(u)); on.forEach(u => used.add(u.id)); if (on.length) groups.push(['Online', '', on]);
  const off = d.members.filter(u => !used.has(u.id)); if (off.length) groups.push(['Offline', '', off]);
  const row = u => { const r = topRole(d, u.id); return `<button class="row mrow ${online(u) ? '' : 'off'}" data-u="${u.id}" style="margin:0;width:100%">${avatar(u, 38)}<span class="t"><span class="n" style="${r ? 'color:' + esc(r.color) : ''}">${esc(u.display_name)}${u.id === d.owner_id ? ' 👑' : ''}</span><span class="s">${(u.roles || []).map(id => d.roles.find(x => x.id === id)).filter(Boolean).map(x => `<i class="rpill" style="--rc:${esc(x.color)}">${esc(x.name)}</i>`).join('') || (u.note ? '💭 ' + esc(u.note) : '@' + esc(u.username))}</span></span></button>`; };
  const v = sheet(`<h2>Members — ${d.members.length}</h2>${groups.map(([n, col, ms]) => `<div class="sect" style="${col ? 'color:' + esc(col) : ''}">${esc(n)} — ${ms.length}</div>${ms.map(row).join('')}`).join('')}`);
  v.querySelectorAll('[data-u]').forEach(b => b.onclick = () => { v.close(); memberActions(s, d.byId[+b.dataset.u]); });
};
function memberActions(s, u) {
  s = srvOf(s.id) || s; const owner = s.owner_id === S.me.id; const sm = SM[s.id];
  const isMe = u.id === S.me.id, isOwnerT = u.id === s.owner_id;
  const canKick = !isMe && !isOwnerT && can(s, PERM.KICK);
  const v = sheet(`<div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">${avatar(u, 54)}<div><h2 style="margin:0">${esc(u.display_name)}${isOwnerT ? ' 👑' : ''}</h2><small style="color:var(--dim)">@${esc(u.username)}</small></div></div>
    ${owner && sm.roles.length ? `<div class="sect" style="padding-left:0">Roles</div><div class="rolepick">${sm.roles.map(r => `<label class="rchk"><input type="checkbox" data-r="${r.id}" ${(u.roles || []).includes(r.id) ? 'checked' : ''}><i style="background:${esc(r.color)}"></i><span>${esc(r.name)}</span></label>`).join('')}</div>` : owner ? '<p class="note">Create roles in Server settings → Roles.</p>' : ''}
    <div class="mgroup"><button class="mitem" data-x="prof">${IC.user}<span class="grow">View profile</span></button>
    ${canKick ? `<button class="mitem danger" data-x="kick">👢<span class="grow">Kick from server</span></button><button class="mitem danger" data-x="ban">⛔<span class="grow">Ban from server</span></button>` : ''}</div>`);
  v.querySelectorAll('[data-r]').forEach(cb => cb.onchange = async () => { try { await api(`/server/${s.id}/role_assign`, { body: { user_id: u.id, role_id: +cb.dataset.r, on: cb.checked } }); u.roles = cb.checked ? [...(u.roles || []), +cb.dataset.r] : (u.roles || []).filter(x => x !== +cb.dataset.r); SM[s.id].at = 0; toast(cb.checked ? 'Role given ✓' : 'Role removed'); } catch (x) { cb.checked = !cb.checked; toast(x.message); } });
  const on = (x, f) => { const b = v.querySelector(`[data-x=${x}]`); if (b) b.onclick = f; };
  on('prof', () => { v.close(); if (isMe) { S.tab = 'profile'; renderTab(); } else profileSheet(u.id, s); });
  on('kick', async () => { if (!(await NXUI.confirm(`Kick ${u.display_name} from ${s.name}? They can join again with an invite.`))) return; try { await api(`/server/${s.id}/kick`, { body: { user_id: u.id } }); v.close(); toast('Kicked 👢'); SM[s.id].at = 0; sync(true); } catch (x) { toast(x.message); } });
  on('ban', async () => { if (!(await NXUI.confirm(`Ban ${u.display_name} from ${s.name}? They can't join again unless you unban them.`))) return; try { await api(`/server/${s.id}/ban`, { body: { user_id: u.id } }); v.close(); toast('Banned ⛔'); SM[s.id].at = 0; sync(true); } catch (x) { toast(x.message); } });
}

/* ----- server settings page ----- */
async function serverSettings(sid) {
  let s = srvOf(sid); if (!s) return;
  const owner = s.owner_id === S.me.id;
  const scr = openScreen('srvset'); scr.classList.add('sset');
  let bans = [];
  const close = () => { scr.remove(); renderTab(); };
  async function draw() {
    s = srvOf(sid); if (!s) return close();
    const cats = [...(s.cats || [])].sort((a, b) => a.position - b.position || a.id - b.id);
    const chOf = cid => s.channels.filter(c => (c.category_id || null) === cid && (cid === null || cats.some(k => k.id === cid))).sort((a, b) => a.position - b.position || a.id - b.id);
    const loose = s.channels.filter(c => !c.category_id || !cats.some(k => k.id === c.category_id)).sort((a, b) => (a.type === b.type ? 0 : a.type === 'text' ? -1 : 1) || a.position - b.position || a.id - b.id);
    const chRow = c => `<div class="ssrow"><span class="ssic">${c.type === 'voice' ? '🔊' : '#'}</span><span class="grow">${esc(c.name)}</span><button class="ssb" data-up="${c.id}" aria-label="Move up">▲</button><button class="ssb" data-dn="${c.id}" aria-label="Move down">▼</button><button class="ssb" data-mv="${c.id}" aria-label="Move to category">📁</button><button class="ssb" data-rn="${c.id}" aria-label="Rename">✎</button><button class="ssb red" data-dl="${c.id}" aria-label="Delete">✕</button></div>`;
    scr.innerHTML = `<div class="shead"><button class="back" data-x="back" aria-label="Back">${IC.back}</button><span class="ttl"><b>${owner ? 'Server settings' : 'Channels'}</b><small>${esc(s.name)}</small></span></div>
    <div class="scroll sscroll">
    ${owner ? `<div class="sscard"><div class="sshead">✨ Overview</div>
      <div style="display:flex;align-items:center;gap:14px"><button class="ssicon" data-x="icon" style="background:${s.icon ? 'var(--bg)' : esc(s.color)}">${serverIcon(s)}<i>✎</i></button>
      <div style="flex:1"><input class="in" id="ssname" maxlength="40" value="${esc(s.name)}" aria-label="Server name"></div></div>
      ${colorRow(s.color)}<button class="btn full" data-x="save">Save</button><input type="file" accept="image/*" class="hidden" id="ssfile"></div>
    <div class="sscard"><div class="sshead">🔗 Invite link</div><div style="display:flex;align-items:center;gap:10px"><span class="code grow">${esc(s.invite_code)}</span><button class="btn sm sec" data-x="copy">${sz(IC.copy, 16)} Copy</button></div>
      <button class="btn full sec" data-x="newcode" style="margin-top:8px">Make a new code</button></div>
    <div class="sscard"><div class="sshead">🎭 Roles <span class="grow"></span><button class="btn sm" data-x="newrole">+ Role</button></div>
      ${(s.roles || []).length ? s.roles.map(r => `<div class="ssrow"><i class="rdot" style="background:${esc(r.color)}"></i><span class="grow"><b style="color:${esc(r.color)}">${esc(r.name)}</b><small class="permsum">${PERM_LABEL.filter(([b]) => r.perms & b).map(([, l]) => l.split(' ')[0]).join(' ') || 'No special powers'}</small></span><button class="ssb" data-er="${r.id}" aria-label="Edit">✎</button><button class="ssb red" data-dr="${r.id}" aria-label="Delete">✕</button></div>`).join('') : '<p class="note">No roles yet. Make one like “Mod” 🛡️ or “VIP” ⭐, then give it to members (Members → tap a name).</p>'}</div>` : ''}
    <div class="sscard"><div class="sshead">📁 Categories & channels <span class="grow"></span><button class="btn sm sec" data-x="newcat">+ Category</button><button class="btn sm" data-x="newch">+ Channel</button></div>
      <div class="sscat">No category</div>${loose.map(chRow).join('') || '<p class="note">—</p>'}
      ${cats.map((k, i) => `<div class="sscat"><span class="grow">📁 ${esc(k.name)}</span><button class="ssb" data-cup="${k.id}" aria-label="Move up">▲</button><button class="ssb" data-cdn="${k.id}" aria-label="Move down">▼</button><button class="ssb" data-crn="${k.id}" aria-label="Rename">✎</button><button class="ssb red" data-cdl="${k.id}" aria-label="Delete">✕</button></div>${chOf(k.id).map(chRow).join('') || '<p class="note">Empty — use 📁 on a channel to move it here.</p>'}`).join('')}
    </div>
    ${owner ? `<div class="sscard"><div class="sshead">⛔ Banned</div><div id="ssbans"><p class="note">Loading…</p></div></div>
    <div class="sscard"><button class="btn full red" data-x="delsrv">Delete server</button></div>` : ''}
    </div>`;
    const q = (sel, f) => scr.querySelectorAll(sel).forEach(b => b.onclick = () => f(b));
    const run = async (fn, okMsg) => { try { await fn(); if (okMsg) toast(okMsg); await sync(true); draw(); } catch (x) { toast(x.message); } };
    q('[data-x=back]', close);
    let color = s.color, icon = s.icon;
    if (owner) {
      bindColors(scr, c => { color = c; });
      q('[data-x=icon]', () => $('#ssfile', scr).click());
      $('#ssfile', scr).onchange = async e => { const f = e.target.files[0]; if (!f) return; try { toast('Uploading…'); icon = await uploadImage(f, 256, true); await api(`/server/${sid}/update`, { body: { name: s.name, color, icon } }); await sync(true); draw(); toast('Icon updated ✓'); } catch (x) { toast(x.message); } };
      q('[data-x=save]', () => run(() => api(`/server/${sid}/update`, { body: { name: $('#ssname', scr).value, color, icon } }), 'Saved ✓'));
      q('[data-x=copy]', () => copy(s.invite_code));
      q('[data-x=newcode]', async () => { if ((await NXUI.confirm('Make a new code? The old one stops working.'))) run(() => api(`/server/${sid}/newinvite`, { body: {} }), 'New code ✓'); });
      q('[data-x=newrole]', () => roleSheet(s, null, draw));
      q('[data-er]', b => roleSheet(s, s.roles.find(r => r.id === +b.dataset.er), draw));
      q('[data-dr]', async b => { const r = s.roles.find(x => x.id === +b.dataset.dr); if ((await NXUI.confirm(`Delete role “${r.name}”? Members lose it.`))) run(() => api(`/server/${sid}/role_delete`, { body: { id: r.id } }), 'Role deleted'); });
      q('[data-x=delsrv]', async () => { if (!(await NXUI.confirm(`Delete "${s.name}" for everyone? This can't be undone.`))) return; if (VC.sid === sid) leaveVoice(); await api(`/server/${sid}/delete`, { body: {} }); S.rail = 'home'; scr.remove(); await sync(true); renderTab(); toast('Server deleted'); });
      api(`/server/${sid}/bans`).then(d => { bans = d.bans; const el = $('#ssbans', scr); if (!el) return; el.innerHTML = bans.length ? bans.map(u => `<div class="ssrow">${avatar(u, 30, false)}<span class="grow">${esc(u.display_name)}</span><button class="btn sm sec" data-ub="${u.id}">Unban</button></div>`).join('') : '<p class="note">Nobody is banned 🎉</p>'; el.querySelectorAll('[data-ub]').forEach(b => b.onclick = () => run(() => api(`/server/${sid}/unban`, { body: { user_id: +b.dataset.ub } }), 'Unbanned')); }).catch(() => {});
    }
    // ordering: build one flat list (loose first, then categories in order) and save it
    const flat = () => { const out = []; loose.forEach(c => out.push({ id: c.id, category_id: null })); cats.forEach(k => chOf(k.id).forEach(c => out.push({ id: c.id, category_id: k.id }))); return out; };
    const saveOrder = (chs, cs) => run(() => api(`/server/${sid}/order`, { body: { channels: chs, cats: cs || cats.map(k => k.id) } }));
    const moveCh = (id, d) => { const f = flat(); const i = f.findIndex(x => x.id === id); const grp = f.filter(x => x.category_id === f[i].category_id); const gi = grp.findIndex(x => x.id === id); const gj = gi + d; if (gj < 0 || gj >= grp.length) return; const j = f.indexOf(grp[gj]); [f[i], f[j]] = [f[j], f[i]]; saveOrder(f); };
    q('[data-up]', b => moveCh(+b.dataset.up, -1)); q('[data-dn]', b => moveCh(+b.dataset.dn, 1));
    q('[data-mv]', b => { const c = s.channels.find(x => x.id === +b.dataset.mv); const v = sheet(`<h2>Move #${esc(c.name)}</h2><div class="mgroup"><button class="mitem" data-to="">No category</button>${cats.map(k => `<button class="mitem" data-to="${k.id}">📁 ${esc(k.name)}</button>`).join('')}</div>`); v.querySelectorAll('[data-to]').forEach(x => x.onclick = () => { v.close(); const f = flat().filter(y => y.id !== c.id); f.push({ id: c.id, category_id: x.dataset.to ? +x.dataset.to : null }); saveOrder(f); }); });
    q('[data-rn]', async b => { const c = s.channels.find(x => x.id === +b.dataset.rn); const n = (await NXUI.ask('New name for ' + c.name, c.name)); if (n) run(() => api(`/server/${sid}/rename_channel`, { body: { channel_id: c.id, name: n } }), 'Renamed ✓'); });
    q('[data-dl]', async b => { const c = s.channels.find(x => x.id === +b.dataset.dl); if ((await NXUI.confirm('Delete ' + (c.type === 'voice' ? '🔊 ' : '#') + c.name + (c.type === 'text' ? ' and all its messages?' : '?')))) run(() => api(`/server/${sid}/delete_channel`, { body: { channel_id: c.id } }), 'Deleted'); });
    q('[data-x=newcat]', async () => { const n = (await NXUI.ask('Category name (like “Gaming”)')); if (n) run(() => api(`/server/${sid}/cat`, { body: { name: n } }), 'Category created 📁'); });
    q('[data-x=newch]', () => newChannelSheet(s));
    q('[data-crn]', async b => { const k = cats.find(x => x.id === +b.dataset.crn); const n = (await NXUI.ask('Rename category', k.name)); if (n) run(() => api(`/server/${sid}/cat`, { body: { id: k.id, name: n } }), 'Renamed ✓'); });
    q('[data-cdl]', async b => { const k = cats.find(x => x.id === +b.dataset.cdl); if ((await NXUI.confirm(`Delete category “${k.name}”? Its channels stay (moved to No category).`))) run(() => api(`/server/${sid}/cat_delete`, { body: { id: k.id } }), 'Category deleted'); });
    const moveCat = (id, d) => { const ids = cats.map(k => k.id); const i = ids.indexOf(id), j = i + d; if (j < 0 || j >= ids.length) return; [ids[i], ids[j]] = [ids[j], ids[i]]; saveOrder(flat(), ids); };
    q('[data-cup]', b => moveCat(+b.dataset.cup, -1)); q('[data-cdn]', b => moveCat(+b.dataset.cdn, 1));
  }
  serverSettings.redraw = draw;
  draw();
}
function roleSheet(s, r, after) {
  let color = r ? r.color : '#5865F2'; let perms = r ? r.perms : 0;
  const v = sheet(`<h2>${r ? 'Edit role' : 'New role'}</h2>
    <label class="f" for="rname">Role name</label><input class="in" id="rname" maxlength="24" placeholder="Mod" value="${esc(r ? r.name : '')}">
    <label class="f">Color</label>${colorRow(color)}
    <label class="f">What can this role do?</label>
    ${PERM_LABEL.map(([b, l, d]) => `<label class="ptog"><span class="grow"><b>${l}</b><small>${d}</small></span><input type="checkbox" data-p="${b}" ${perms & b ? 'checked' : ''}><i class="sw"></i></label>`).join('')}
    <div class="err" id="rerr"></div><button class="btn full" id="rsave">${r ? 'Save role' : 'Create role'}</button>`);
  bindColors(v, c => { color = c; });
  $('#rsave', v).onclick = async () => {
    perms = 0; v.querySelectorAll('[data-p]').forEach(cb => { if (cb.checked) perms |= +cb.dataset.p; });
    try { await api(`/server/${s.id}/role`, { body: { id: r ? r.id : undefined, name: $('#rname', v).value, color, perms } }); v.close(); SM[s.id] && (SM[s.id].at = 0); await sync(true); after && after(); toast(r ? 'Role saved ✓' : 'Role created 🎭'); } catch (x) { $('#rerr', v).textContent = x.message; }
  };
}

/* ----- role colours + @everyone in chat ----- */
(function () {
  const _mh = msgHtml;
  msgHtml = function (m, prev, c) {
    let h = _mh.apply(this, arguments);
    try {
      if (c && c.server) {
        const col = roleColor(c.server.id, m.user_id);
        if (col) h = h.replace(`<b data-uid="${m.user_id}">`, `<b data-uid="${m.user_id}" style="color:${col}">`);
        if (m.meta && m.meta.includes('"everyone"') && m.user_id !== S.me.id) h = h.replace('<div class="msg ', '<div class="msg mentioned ');
      }
    } catch (e) {}
    return h;
  };
  const _oc = openChat;
  openChat = async function (id, server) {
    const r = await _oc.apply(this, arguments);
    if (server) { const fresh = !SM[server.id] || Date.now() - SM[server.id].at > 60000; srvMembers(server.id).then(() => { if (fresh && S.chat && S.chat.id === id) drawMessages(false); }).catch(() => {}); }
    return r;
  };
})();

/* ----- voice rooms (WebRTC mesh, max 6) ----- */
const VC = { id: null, sid: null, name: '', stream: null, pcs: new Map(), peers: new Map(), muted: false, deaf: false, speaker: true, ping: null, actx: null, meter: null, levels: {}, joining: false };
async function joinVoice(s, c) {
  if (!c) return;
  if (VC.id === c.id) return openVoiceScreen();
  if (CALL.id) return toast('Finish your call first 📞');
  if (VC.joining) return;
  if (!navigator.mediaDevices?.getUserMedia || !window.RTCPeerConnection) return toast('Voice rooms are not supported on this device');
  if (VC.id) await leaveVoice(true);
  VC.joining = true;
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
  catch (e) { VC.joining = false; return mediaErr(e, 'mic'); }
  let d;
  try { d = await api(`/server/${s.id}/vjoin`, { body: { channel_id: c.id, muted: VC.muted, deaf: VC.deaf } }); }
  catch (x) { VC.joining = false; stream.getTracks().forEach(t => t.stop()); return toast(x.message); }
  Object.assign(VC, { id: c.id, sid: s.id, name: c.name, sname: s.name, stream, joining: false });
  stream.getAudioTracks().forEach(t => t.enabled = !VC.muted && !VC.deaf);
  VC.peers.clear(); VC.peers.set(S.me.id, { user: S.me, muted: VC.muted, deaf: VC.deaf, me: true, st: 'connected' });
  for (const p of d.peers) { VC.peers.set(p.user.id, { user: p.user, muted: p.muted, deaf: p.deaf, st: 'connecting' }); vcMakePeer(p.user.id, true); }
  setVoiceList(s.id, c.id, true);
  VC.ping = setInterval(voicePing, 15000);
  startMeter();
  apkSpeaker(VC.speaker); apkInCall(true);
  try { if (window.NexusAndroid && window.NexusAndroid.callState) window.NexusAndroid.callState(JSON.stringify({ id: 0, state: 'active', muted: VC.muted, speaker: VC.speaker, video: false, name: '🔊 ' + c.name })); } catch {}
  joinBeep(true);
  openVoiceScreen(); paintVcBar(); renderPanelSoft();
}
function vcMakePeer(uid, initiator) {
  const old = VC.pcs.get(uid); if (old) { try { old.pc.close(); } catch {} old.audio?.remove(); }
  const pc = new RTCPeerConnection(ICE); const ent = { pc, q: [], audio: null, stream: null, initiator };
  VC.pcs.set(uid, ent);
  VC.stream.getTracks().forEach(t => pc.addTrack(t, VC.stream));
  pc.onicecandidate = e => { if (e.candidate) vsig(uid, { c: e.candidate }); };
  pc.ontrack = e => {
    const st = e.streams[0] || new MediaStream([e.track]); ent.stream = st;
    if (!ent.audio) { ent.audio = document.createElement('audio'); ent.audio.autoplay = true; ent.audio.playsInline = true; ent.audio.className = 'vcaudio'; document.body.appendChild(ent.audio); }
    ent.audio.srcObject = st; ent.audio.muted = VC.deaf; ent.audio.play().catch(() => {});
    meterAdd(uid, st);
  };
  pc.onconnectionstatechange = () => {
    const p = VC.peers.get(uid); if (!p) return;
    const s = pc.connectionState; p.st = s === 'connected' ? 'connected' : s === 'failed' ? 'failed' : s === 'disconnected' ? 'reconnecting' : 'connecting';
    if (s === 'failed' && initiator && !ent.retried) { ent.retried = true; pc.restartIce?.(); pc.createOffer({ iceRestart: true }).then(o => pc.setLocalDescription(o)).then(() => vsig(uid, { sdp: pc.localDescription })).catch(() => {}); }
    paintVoiceScreen();
  };
  if (initiator) pc.createOffer().then(o => pc.setLocalDescription(o)).then(() => vsig(uid, { sdp: pc.localDescription })).catch(e => console.warn('offer', e));
  return ent;
}
function vsig(to, sig) { if (!VC.id) return; api(`/server/${VC.sid}/vsig`, { body: { channel_id: VC.id, to, sig: JSON.parse(JSON.stringify(sig)) } }).catch(() => {}); }
async function onVcSignal(d) {
  if (!VC.id || d.conv_id !== VC.id || d.from === S.me.id) return;
  let ent = VC.pcs.get(d.from); const sig = d.sig || {};
  if (!VC.peers.has(d.from)) { VC.peers.set(d.from, { user: { id: d.from, display_name: '…' }, muted: false, deaf: false, st: 'connecting' }); refreshPeerInfo(d.from); }
  try {
    if (sig.sdp) {
      if (sig.sdp.type === 'offer') { if (!ent || ent.initiator || ent.pc.signalingState !== 'stable') ent = vcMakePeer(d.from, false); await ent.pc.setRemoteDescription(sig.sdp); const a = await ent.pc.createAnswer(); await ent.pc.setLocalDescription(a); vsig(d.from, { sdp: ent.pc.localDescription }); }
      else if (ent) await ent.pc.setRemoteDescription(sig.sdp);
      if (ent) { for (const c of ent.q) await ent.pc.addIceCandidate(c).catch(() => {}); ent.q = []; }
    } else if (sig.c && ent) {
      if (ent.pc.remoteDescription) await ent.pc.addIceCandidate(sig.c).catch(() => {}); else ent.q.push(sig.c);
    }
  } catch (e) { console.warn('vc sig', e); }
}
async function refreshPeerInfo(uid) { try { const d = await api('/user/' + uid); const p = VC.peers.get(uid); if (p) { p.user = d.user; paintVoiceScreen(); } } catch {} }
function dropPeer(uid) { const e = VC.pcs.get(uid); if (e) { try { e.pc.close(); } catch {} e.audio?.remove(); } VC.pcs.delete(uid); VC.peers.delete(uid); delete VC.levels[uid]; if (VC.meter) delete VC.meter.nodes[uid]; }
async function leaveVoice(silent) {
  if (!VC.id) return;
  const sid = VC.sid, cid = VC.id;
  clearInterval(VC.ping); VC.ping = null;
  for (const uid of [...VC.pcs.keys()]) dropPeer(uid);
  VC.peers.clear();
  VC.stream?.getTracks().forEach(t => t.stop()); VC.stream = null;
  if (VC.meter) { clearInterval(VC.meter.t); VC.meter = null; }
  VC.id = null; VC.sid = null;
  api(`/server/${sid}/vleave`, { body: {} }).catch(() => {});
  setVoiceList(sid, cid, false);
  apkInCall(false); try { window.NexusAndroid?.callState?.(JSON.stringify({ id: 0, state: 'idle' })); } catch {}
  if (!silent) joinBeep(false);
  document.querySelector('.vcr')?.remove(); paintVcBar(); renderPanelSoft();
}
async function voicePing() {
  if (!VC.id) return;
  try { const d = await api(`/server/${VC.sid}/vping`, { body: { channel_id: VC.id } }); if (d.gone) { toast('You were disconnected from the voice room'); leaveVoice(true); return; }
    const ids = new Set(d.peers.map(p => p.user_id)); for (const uid of [...VC.peers.keys()]) if (uid !== S.me.id && !ids.has(uid)) dropPeer(uid); paintVoiceScreen(); } catch {}
}
function setVoiceList(sid, cid, add, user = S.me, st = {}) {
  const s = srvOf(sid); const c = s && s.channels.find(x => x.id === cid); if (!c) return;
  c.voice = (c.voice || []).filter(u => u.id !== user.id);
  if (add) c.voice.push({ id: user.id, username: user.username, display_name: user.display_name || user.username, avatar: user.avatar, muted: !!st.muted, deaf: !!st.deaf });
}
function renderPanelSoft() { if (S.tab === 'chat' && !S.chat && S.rail !== 'home') { const sc = document.querySelector('#panel .scroll')?.scrollTop; renderPanel(); const n = document.querySelector('#panel .scroll'); if (n && sc) n.scrollTop = sc; } }
function onVcEvent(d) {
  if (d.action === 'sig') return onVcSignal(d);
  const s = srvOf(d.server_id);
  if (d.action === 'join') {
    if (s) { for (const c of s.channels) if (c.voice) c.voice = c.voice.filter(u => u.id !== d.user.id); setVoiceList(d.server_id, d.conv_id, true, d.user, d); }
    if (VC.id === d.conv_id && d.user.id !== S.me.id) { VC.peers.set(d.user.id, { user: d.user, muted: d.muted, deaf: d.deaf, st: 'connecting' }); joinBeep(true, true); paintVoiceScreen(); }
  } else if (d.action === 'leave') {
    if (s) for (const c of s.channels) if (c.voice && (!d.conv_id || c.id === d.conv_id)) c.voice = c.voice.filter(u => u.id !== d.user_id);
    if (d.user_id === S.me.id && VC.sid === d.server_id && (!d.conv_id || d.conv_id === VC.id)) { if (!d.conv_id) { toast('You were removed from the server'); leaveVoice(true); } }
    else if (VC.peers.has(d.user_id) && (!d.conv_id || d.conv_id === VC.id)) { dropPeer(d.user_id); joinBeep(false, true); paintVoiceScreen(); }
  } else if (d.action === 'state') {
    const c = s && s.channels.find(x => x.id === d.conv_id); const u = c && (c.voice || []).find(x => x.id === d.user_id); if (u) { u.muted = d.muted; u.deaf = d.deaf; }
    const p = VC.peers.get(d.user_id); if (p && VC.id === d.conv_id) { p.muted = d.muted; p.deaf = d.deaf; paintVoiceScreen(); }
  }
  renderPanelSoft();
}
function vcSetMute(m) {
  if (!VC.id) return; if (VC.deaf && !m) VC.deaf = false;
  VC.muted = m; VC.stream?.getAudioTracks().forEach(t => t.enabled = !VC.muted && !VC.deaf);
  for (const e of VC.pcs.values()) if (e.audio) e.audio.muted = VC.deaf;
  const me = VC.peers.get(S.me.id); if (me) { me.muted = VC.muted; me.deaf = VC.deaf; }
  setVoiceList(VC.sid, VC.id, true, S.me, VC);
  api(`/server/${VC.sid}/vstate`, { body: { channel_id: VC.id, muted: VC.muted, deaf: VC.deaf } }).catch(() => {});
  try { window.NexusAndroid?.callState?.(JSON.stringify({ id: 0, state: 'active', muted: VC.muted, speaker: VC.speaker, video: false, name: '🔊 ' + VC.name })); } catch {}
  paintVoiceScreen(); paintVcBar(); renderPanelSoft();
}
function vcSetDeaf(dd) { VC.deaf = dd; if (dd) VC.muted = true; vcSetMute(VC.muted); }
function vcSpeaker() { VC.speaker = !VC.speaker; apkSpeaker(VC.speaker); toast(VC.speaker ? '🔊 Speaker on' : '📱 Earpiece'); paintVoiceScreen(); }
// speaking indicator: local analysers on every stream
function startMeter() {
  try { VC.actx ||= new (window.AudioContext || window.webkitAudioContext)(); VC.actx.resume?.(); } catch { return; }
  VC.meter = { nodes: {}, t: null };
  meterAdd(S.me.id, VC.stream);
  VC.meter.t = setInterval(() => {
    if (!VC.meter) return; let changed = false;
    for (const [uid, n] of Object.entries(VC.meter.nodes)) {
      n.an.getByteTimeDomainData(n.buf); let sum = 0; for (let i = 0; i < n.buf.length; i++) { const v = (n.buf[i] - 128) / 128; sum += v * v; }
      const rms = Math.sqrt(sum / n.buf.length); const p = VC.peers.get(+uid);
      if (rms > 0.012) n.last = Date.now();
      const speaking = Date.now() - (n.last || 0) < 350 && !(p && (p.muted || p.deaf)) && !(+uid === S.me.id && (VC.muted || VC.deaf));
      if (!!VC.levels[uid] !== speaking) { VC.levels[uid] = speaking; changed = true; }
    }
    if (changed) paintSpeaking();
  }, 150);
}
function meterAdd(uid, stream) {
  if (!VC.meter || !VC.actx || !stream || !stream.getAudioTracks().length) return;
  try { const src = VC.actx.createMediaStreamSource(stream); const an = VC.actx.createAnalyser(); an.fftSize = 512; src.connect(an); VC.meter.nodes[uid] = { an, buf: new Uint8Array(an.fftSize), src }; } catch (e) { console.warn('meter', e); }
}
function paintSpeaking() { document.querySelectorAll('[data-vsp]').forEach(e => e.classList.toggle('speaking', !!(VC.id && VC.levels[e.dataset.vsp]))); }
let beepCtx = null;
function joinBeep(up, soft) { try { beepCtx ||= new (window.AudioContext || window.webkitAudioContext)(); const o = beepCtx.createOscillator(), g = beepCtx.createGain(); const t = beepCtx.currentTime; o.frequency.setValueAtTime(up ? 520 : 780, t); o.frequency.exponentialRampToValueAtTime(up ? 880 : 420, t + .15); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(soft ? .05 : .09, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .22); o.connect(g).connect(beepCtx.destination); o.start(t); o.stop(t + .25); } catch {} }
function openVoiceScreen() {
  if (!VC.id) return;
  let el = document.querySelector('.vcr'); if (!el) { el = document.createElement('div'); el.className = 'viewer vcr'; app.appendChild(el); }
  paintVoiceScreen(); paintVcBar();
}
function paintVoiceScreen() {
  const el = document.querySelector('.vcr'); if (!el || !VC.id) return;
  const peers = [...VC.peers.values()];
  const failed = peers.some(p => p.st === 'failed');
  el.innerHTML = `<div class="vcr-top"><button class="vcr-min" data-x="min" aria-label="Minimize">${IC.back}</button><span class="vcr-t"><b>🔊 ${esc(VC.name)}</b><small>${esc(VC.sname || '')} · ${peers.length}/6</small></span></div>
    <div class="vcr-grid n${Math.min(peers.length, 6)}">${peers.map(p => `<div class="vtile ${p.st !== 'connected' ? 'wait' : ''}" data-vsp="${p.user.id}"><span class="vav">${avatar(p.user, 76, false, 'var(--bg3)')}</span><b>${esc(p.me ? 'You' : (p.user.display_name || p.user.username || '…'))}</b><small>${p.deaf ? '🔇 Deafened' : p.muted ? '🎙️ Muted' : p.st === 'connected' ? '' : p.st === 'failed' ? '⚠️ Can’t connect' : 'Connecting…'}</small>${p.muted || p.deaf ? `<i class="vmi">${sz(IC.micOff, 14)}</i>` : ''}</div>`).join('')}</div>
    ${peers.length === 1 ? '<p class="vcr-note">Waiting for friends to join… 👀</p>' : ''}
    ${failed ? '<p class="vcr-note warn">⚠️ Some people can’t connect. Voice works best when everyone is on WiFi; on mobile data it may fail.</p>' : '<p class="vcr-note">📶 Works best on WiFi</p>'}
    <div class="vcr-ctl">
      <button class="cbw" data-x="mute"><span class="cb ${VC.muted ? 'off' : ''}">${VC.muted ? IC.micOff : IC.mic}</span><small>${VC.muted ? 'Unmute' : 'Mute'}</small></button>
      <button class="cbw" data-x="deaf"><span class="cb ${VC.deaf ? 'off' : ''}" style="font-size:22px">${VC.deaf ? '🔇' : '🎧'}</span><small>${VC.deaf ? 'Undeafen' : 'Deafen'}</small></button>
      ${apkHasSpeaker() ? `<button class="cbw" data-x="spk"><span class="cb ${VC.speaker ? 'on' : ''}">${IC.speaker}</span><small>Speaker</small></button>` : ''}
      <button class="cbw" data-x="leave"><span class="cb red">${IC.hang}</span><small>Leave</small></button></div>`;
  const on = (x, f) => { const b = el.querySelector(`[data-x=${x}]`); if (b) b.onclick = f; };
  on('min', () => { el.remove(); paintVcBar(); });
  on('mute', () => vcSetMute(!VC.muted)); on('deaf', () => vcSetDeaf(!VC.deaf)); on('spk', vcSpeaker); on('leave', () => leaveVoice());
  paintSpeaking();
}
function paintVcBar() {
  let bar = document.querySelector('.vcbar');
  if (!VC.id || document.querySelector('.vcr')) { bar?.remove(); return; }
  if (!bar) { bar = document.createElement('div'); bar.className = 'vcbar'; app.appendChild(bar); }
  bar.innerHTML = `<button class="vcb-main" data-x="open"><span class="vcb-dot"></span><span class="grow"><b>Voice connected</b><small>🔊 ${esc(VC.name)} · ${esc(VC.sname || '')}</small></span></button><button class="vcb-btn ${VC.muted ? 'off' : ''}" data-x="mute" aria-label="Mute">${VC.muted ? IC.micOff : IC.mic}</button><button class="vcb-btn red" data-x="leave" aria-label="Leave">${IC.hang}</button>`;
  bar.querySelector('[data-x=open]').onclick = openVoiceScreen; bar.querySelector('[data-x=mute]').onclick = () => vcSetMute(!VC.muted); bar.querySelector('[data-x=leave]').onclick = () => leaveVoice();
}
(function () {
  const _ev = onEvent;
  onEvent = function (ev, d) { if (ev === 'vc') { try { onVcEvent(d); } catch (e) { console.warn('vc', e); } return; } return _ev.apply(this, arguments); };
  const _ca = window.nexusCallAction;
  window.nexusCallAction = function (a) { if (VC.id && !CALL.id) { if (a === 'mute') vcSetMute(!VC.muted); else if (a === 'speaker') vcSpeaker(); else if (a === 'hangup') leaveVoice(); return; } return _ca.apply(this, arguments); };
  const _sc = startCall;
  startCall = async function () { if (VC.id) { if (!(await NXUI.confirm('Leave the voice room to start a call?'))) return; await leaveVoice(true); } return _sc.apply(this, arguments); };
  window.addEventListener('pagehide', () => { if (VC.id) navigator.sendBeacon && fetch(`/api/server/${VC.sid}/vleave`, { method: 'POST', keepalive: true, headers: { authorization: 'Bearer ' + S.token, 'content-type': 'application/json' }, body: '{}' }).catch(() => {}); });
  const _sync = sync;
  sync = async function () { const r = await _sync.apply(this, arguments); try { if (VC.id && !srvOf(VC.sid)) { toast('You are no longer in that server'); leaveVoice(true); } if (VC.id) { const c = srvOf(VC.sid)?.channels.find(x => x.id === VC.id); if (c) setVoiceList(VC.sid, VC.id, true, S.me, VC); } paintVcBar(); } catch (e) {} return r; };
})();
