'use strict';
/* ================= Nexus 2.5: Instagram-style profile posts (all globals start with pp) ================= */
(function ppStyle() {
  const s = document.createElement('style');
  s.textContent = `
.ppv{position:fixed;inset:0;z-index:80;background:#000;display:flex;flex-direction:column;animation:ppIn .18s ease}
@keyframes ppIn{from{opacity:0;transform:scale(.98)}to{opacity:1;transform:none}}
.ppv-top{position:absolute;top:0;left:0;right:0;z-index:3;display:flex;align-items:center;gap:8px;padding:calc(env(safe-area-inset-top,0px) + 10px) 12px 10px;background:linear-gradient(#000a,#0000)}
.ppv-top .ppv-n{color:#fff;font-weight:700;font-size:14px;opacity:.85}
.ppv-btn{width:38px;height:38px;border-radius:50%;border:0;background:#ffffff1f;color:#fff;font-size:18px;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(8px)}
.ppv-track{flex:1;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior:contain}
.ppv-track::-webkit-scrollbar{display:none}
.ppv-slide{flex:0 0 100%;width:100%;height:100%;scroll-snap-align:center;position:relative;display:flex;align-items:center;justify-content:center}
.ppv-slide img,.ppv-slide video{max-width:100%;max-height:100%;object-fit:contain}
.ppv-mute{position:absolute;right:14px;top:calc(env(safe-area-inset-top,0px) + 62px);z-index:2}
.ppv-info{position:absolute;left:0;right:0;bottom:0;padding:40px 14px calc(env(safe-area-inset-bottom,0px) + 14px);background:linear-gradient(#0000,#000c 45%);color:#fff}
.ppv-who{display:flex;align-items:center;gap:8px;margin-bottom:6px}.ppv-who b{font-size:15px}.ppv-who small{opacity:.7}
.ppv-cap{font-size:14px;line-height:1.35;max-height:5.4em;overflow:auto;margin-bottom:10px;word-break:break-word}
.ppv-acts{display:flex;gap:6px;align-items:center}
.ppv-acts button{display:flex;align-items:center;gap:5px;border:0;background:#ffffff1a;color:#fff;border-radius:999px;padding:8px 12px;font-weight:700;font-size:13px;backdrop-filter:blur(8px)}
.ppv-acts button.liked{background:linear-gradient(135deg,#ff3d6e,#8B5CF6)}
.ppv-acts .grow{flex:1}
.ppgrid .ppcell video{width:100%;height:100%;object-fit:cover;pointer-events:none}
.pp-newbar{display:flex;gap:8px;align-items:center;margin:4px 0 10px}
.pp-newbtn{flex:1;border:0;border-radius:14px;padding:12px;font-weight:800;color:#fff;background:linear-gradient(135deg,#8B5CF6,#EC4899);box-shadow:0 6px 20px #8b5cf640}
.ppsc{position:relative;z-index:6;width:min(84%,340px);border-radius:22px;overflow:hidden;background:#17131f;box-shadow:0 20px 60px #0009;border:1px solid #ffffff22}
.ppsc-media{position:relative;aspect-ratio:4/5;background:linear-gradient(160deg,#2a1f45,#17131f);display:flex;align-items:center;justify-content:center}.ppsc-play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:54px;height:54px;border-radius:50%;background:#0008;color:#fff;display:flex;align-items:center;justify-content:center;font-size:22px;pointer-events:none}.ppsc-kind{position:absolute;left:10px;top:10px;background:#000a;color:#fff;font-size:12px;font-weight:800;padding:3px 8px;border-radius:99px}
.ppsc-media img,.ppsc-media video{width:100%;height:100%;object-fit:cover}
.ppsc-by{display:flex;align-items:center;gap:8px;padding:10px 12px;color:#fff}.ppsc-by b{font-size:14px}
.ppsc-cap{padding:0 12px 10px;color:#ddd;font-size:13px}
.ppsc-open{display:block;width:calc(100% - 24px);margin:0 12px 12px;border:0;border-radius:12px;padding:10px;font-weight:800;color:#fff;background:linear-gradient(135deg,#8B5CF6,#EC4899)}
.ppsc-na{padding:40px 20px;text-align:center;color:#bbb;font-weight:700}
.pp-vis{font-size:12px;opacity:.75}
.ppv ~ .veil,.viewer.sv ~ .veil{z-index:95}
.toast{z-index:100}
`;
  document.head.appendChild(s);
})();

const PP_MAX_SEC = 60, PP_MAX_MB = 40;
const ppIsGrid = p => p && (p.kind === 'photo' || p.kind === 'reel');
function ppThumb(p) { return p.kind === 'photo' ? p.media : p.thumb; }
function ppCellHtml(p, i) {
  const t = ppThumb(p);
  const inner = t ? `<img src="${esc(t)}" alt="" loading="lazy">` : (p.kind === 'reel' ? `<video src="${esc(p.media)}#t=0.5" muted playsinline preload="metadata"></video>` : '<span style="font-size:26px">🎬</span>');
  const lab = p.kind === 'reel' ? '🎞 Reel' : p.kind === 'short' ? '⚡ Short' : p.kind === 'video' ? '▶ Video' : '';
  return `<button class="ppcell" data-ppi="${i}" aria-label="Open post">${inner}${lab ? `<span class="ppk">${lab}</span>` : ''}</button>`;
}
function ppOpenFromGrid(posts, p) {
  if (ppIsGrid(p)) { const list = posts.filter(ppIsGrid); return ppViewer(list, list.indexOf(p)); }
  if (p.kind === 'short') return openShorts(posts.filter(x => x.kind === 'short'), posts.filter(x => x.kind === 'short').indexOf(p));
  return openVideo(p);
}
// own profile: grid of my posts + new post button (+ channel row kept)
function ppProfileMine(box, posts) {
  const grid = posts.filter(ppIsGrid), vids = posts.filter(p => !ppIsGrid(p));
  box.innerHTML = `<div class="sect" style="padding-left:0">📸 My posts — ${grid.length}</div>
    <div class="pp-newbar"><button class="pp-newbtn" id="ppnew">＋ New post</button></div>
    ${grid.length ? `<div class="ppgrid">${grid.map(ppCellHtml).join('')}</div>` : `<p class="sub">No posts yet. Share a photo or a short video (max ${PP_MAX_SEC}s).</p>`}
    <div class="sect" style="padding-left:0">🎬 My channel</div>
    ${S.myChannel ? `<button class="pcard" id="pfch" style="display:flex;align-items:center;gap:10px;width:100%;text-align:left;margin-top:0">${chAvatar(S.myChannel, 40)}<span style="flex:1"><b>${esc(S.myChannel.name)}</b><br><small style="color:var(--dim)">@${esc(S.myChannel.handle)} · ${vids.length} videos</small></span><span class="chev">›</span></button>` : `<p class="sub">No channel yet. <button class="linkbtn" id="pfstudio">Create one in Creator Studio</button></p>`}`;
  box.querySelectorAll('[data-ppi]').forEach(b => b.onclick = () => ppViewer(grid, +b.dataset.ppi));
  $('#ppnew', box).onclick = ppNewPost;
  const pc = $('#pfch', box); if (pc) pc.onclick = () => openChannel(S.myChannel.id);
  const a2 = $('#pfstudio', box); if (a2) a2.onclick = creatorStudio;
}
function ppPickFile() { return new Promise(res => { const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*,video/mp4,video/webm,video/quicktime,video/*'; i.onchange = () => res(i.files[0] || null); i.click(); }); }
async function ppNewPost() {
  const f = await ppPickFile(); if (!f) return;
  const isVid = /^video\//.test(f.type) || /\.(mp4|webm|mov)$/i.test(f.name || '');
  let info = null;
  if (isVid) {
    if (f.size > PP_MAX_MB * 1024 * 1024) return toast(`Video too big (max ${PP_MAX_MB} MB)`);
    toast('Checking video…');
    info = await videoInfo(f);
    if (info.duration > PP_MAX_SEC + 0.5) return toast(`Videos can be max ${PP_MAX_SEC} seconds (this one is ${Math.round(info.duration)}s)`);
  }
  const url = URL.createObjectURL(f); let vis = 'friends';
  const v = sheet(`<h2>New post</h2>
    ${isVid ? `<video src="${url}" playsinline muted loop autoplay style="width:100%;max-height:300px;object-fit:contain;border-radius:12px;background:#000"></video>` : `<img src="${url}" alt="preview" style="width:100%;max-height:300px;object-fit:contain;border-radius:12px;background:#000">`}
    <textarea class="in" id="ppcap" maxlength="1000" placeholder="Write a caption… (optional)" style="margin-top:10px"></textarea>
    <label class="f">Who can see it?</label><div class="seg"><button data-v="friends" class="on">👥 Friends only</button><button data-v="public">🌍 Everyone</button></div>
    <p class="note" id="ppvisnote">Only your friends can see this post.</p>
    <div class="progress hidden" id="ppprog"><i></i></div><div class="err" id="pperr"></div><button class="btn full" id="ppgo">Share post</button>`);
  v.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { vis = b.dataset.v; v.querySelectorAll('[data-v]').forEach(x => x.classList.toggle('on', x === b)); $('#ppvisnote', v).textContent = vis === 'public' ? 'Everyone on Nexus can see this post (blocked people never can).' : 'Only your friends can see this post.'; });
  $('#ppgo', v).onclick = async () => {
    const btn = $('#ppgo', v); btn.disabled = true; btn.textContent = 'Uploading…'; $('#pperr', v).textContent = '';
    try {
      const caption = $('#ppcap', v).value;
      if (!isVid) {
        const media = await uploadImage(f, 1440);
        await api('/post', { body: { kind: 'photo', media, caption, visibility: vis } });
      } else {
        const bar = $('#ppprog', v); bar.classList.remove('hidden');
        let thumb = ''; if (info && info.blob) thumb = (await api('/upload', { raw: info.blob, type: 'image/jpeg' })).url;
        const type = /webm/i.test(f.type || f.name) ? 'video/webm' : /quicktime|\.mov$/i.test(f.type || f.name) ? 'video/quicktime' : 'video/mp4';
        const up = await xhrUpload('/upload_video', f, type, r => { bar.firstElementChild.style.width = Math.round(r * 100) + '%'; btn.textContent = `Uploading… ${Math.round(r * 100)}%`; });
        await api('/post', { body: { kind: 'reel', media: up.url, thumb, caption, visibility: vis, duration: info ? info.duration : 0 } });
      }
      v.close(); toast('Posted! 📸'); S.media.posts = null;
      if (S.tab === 'media' || S.tab === 'profile') renderTab();
      if (typeof drawProfileContent === 'function') drawProfileContent();
    } catch (x) { $('#pperr', v).textContent = x.message; btn.disabled = false; btn.textContent = 'Share post'; }
  };
}
// full-screen viewer: swipe left/right between posts
function ppViewer(list, start) {
  if (!list || !list.length) return;
  document.querySelector('.ppv')?.remove();
  const el = document.createElement('div'); el.className = 'ppv'; app.appendChild(el);
  let cur = Math.max(0, start || 0), muted = true;
  const close = () => { el.querySelectorAll('video').forEach(x => x.pause()); el.remove(); window.removeEventListener('popstate', onPop); };
  const onPop = () => close();
  try { history.pushState({ ppv: 1 }, ''); window.addEventListener('popstate', onPop); } catch {}
  const slide = (p, i) => `<div class="ppv-slide" data-i="${i}">
      ${p.kind === 'reel' ? `<video src="${esc(p.media)}" ${p.thumb ? `poster="${esc(p.thumb)}"` : ''} playsinline loop muted preload="metadata"></video>` : `<img src="${esc(p.media)}" alt="${esc(p.caption || 'post')}">`}
      <div class="ppv-info">
        <div class="ppv-who">${avatar({ ...p.user, status: 'offline' }, 32, false)}<b>${esc(p.user.display_name)}</b>${rb(p.user)}<small>${fbDate(p.created_at)}</small><span class="pp-vis">${p.visibility === 'public' ? '🌍' : '👥'}</span></div>
        ${p.caption ? `<div class="ppv-cap">${linkify(p.caption)}</div>` : ''}
        <div class="ppv-acts"><button data-pplike="${i}" class="${p.liked ? 'liked' : ''}" aria-label="Like">❤️ <span>${fmtNum(p.likes || 0)}</span></button><button data-ppcm="${i}" aria-label="Comments">💬 <span>${fmtNum(p.comments || 0)}</span></button><button data-ppshr="${i}" aria-label="Share">↗ Share</button><span class="grow"></span><button data-ppdl="${i}" aria-label="Save">⬇</button><button data-ppmenu="${i}" aria-label="More">⋯</button></div>
      </div></div>`;
  const draw = () => {
    el.innerHTML = `<div class="ppv-top"><button class="ppv-btn" data-ppx aria-label="Close">✕</button><span class="ppv-n" id="ppvn"></span><span class="grow"></span><button class="ppv-btn" data-ppmute aria-label="Sound">🔇</button></div>
      <div class="ppv-track">${list.map(slide).join('')}</div>`;
    const tr = el.querySelector('.ppv-track');
    tr.scrollLeft = cur * tr.clientWidth;
    el.querySelector('[data-ppx]').onclick = () => { try { history.back(); } catch { close(); } setTimeout(() => el.isConnected && close(), 300); };
    const mb = el.querySelector('[data-ppmute]'); mb.onclick = () => { muted = !muted; mb.textContent = muted ? '🔇' : '🔊'; el.querySelectorAll('video').forEach(x => x.muted = muted); };
    let tmo = 0; tr.onscroll = () => { clearTimeout(tmo); tmo = setTimeout(() => { const n = Math.round(tr.scrollLeft / tr.clientWidth); if (n !== cur) { cur = n; play(); } }, 90); };
    const P = i => list[+i];
    el.querySelectorAll('[data-pplike]').forEach(b => b.onclick = async () => {
      const p = P(b.dataset.pplike); p.liked = !p.liked; p.likes = (p.likes || 0) + (p.liked ? 1 : -1); b.classList.toggle('liked', p.liked); b.querySelector('span').textContent = fmtNum(p.likes);
      try { const d = await api(`/post/${p.id}/like`, { body: {} }); p.liked = d.liked; p.likes = d.likes; b.classList.toggle('liked', p.liked); b.querySelector('span').textContent = fmtNum(p.likes); } catch (x) { toast(x.message); }
    });
    el.querySelectorAll('[data-ppcm]').forEach(b => b.onclick = () => { const p = P(b.dataset.ppcm); commentsSheet(p, () => { b.querySelector('span').textContent = fmtNum(p.comments || 0); }); });
    el.querySelectorAll('[data-ppshr]').forEach(b => b.onclick = () => shareSheet(P(b.dataset.ppshr)));
    el.querySelectorAll('[data-ppdl]').forEach(b => b.onclick = () => doDownload(P(b.dataset.ppdl).media));
    el.querySelectorAll('[data-ppmenu]').forEach(b => b.onclick = () => { const i = +b.dataset.ppmenu; postMenu(P(i), () => { list.splice(i, 1); if (!list.length) return close(); cur = Math.min(i, list.length - 1); draw(); if (typeof drawProfileContent === 'function') drawProfileContent(); }); });
    play();
  };
  const play = () => {
    const n = el.querySelector('#ppvn'); if (n) n.textContent = list.length > 1 ? `${cur + 1} / ${list.length}` : '';
    el.querySelectorAll('.ppv-slide').forEach(s => { const v = s.querySelector('video'); if (!v) return; if (+s.dataset.i === cur) { v.muted = muted; v.play().catch(() => { v.muted = true; v.play().catch(() => {}); }); } else v.pause(); });
    const p = list[cur]; if (p && p.kind === 'reel' && !p._v) { p._v = 1; api(`/post/${p.id}/view`, { body: {} }).catch(() => {}); }
  };
  draw();
  requestAnimationFrame(() => { const tr = el.querySelector('.ppv-track'); if (tr) tr.scrollLeft = cur * tr.clientWidth; });
  return el;
}
// v38: open a shared post by its real kind (shorts/videos play in a <video>, photos as images), like the feed does
async function ppOpenPost(id) {
  let p;
  try { p = (await api('/post/' + id)).post; } catch (x) { return toast("This post isn't available"); }
  if (!p || !p.media) return toast("This post isn't available");
  if (p.kind === 'photo') return typeof openPostSheet === 'function' ? openPostSheet(p) : ppViewer([p], 0);
  if (p.kind === 'short' && typeof openShorts === 'function') return openShorts([p], 0);
  if (p.kind === 'video' && typeof openVideo === 'function') return openVideo(p);
  ppViewer([p], 0);
}
const ppSeen = new Set();
function ppPreload(u) { if (!u || ppSeen.has(u)) return; ppSeen.add(u); const i = new Image(); i.decoding = 'async'; i.src = u; }
// "Add to your story" from any post
async function ppAddToStory(p) {
  try { await api('/story', { body: { kind: 'post', post_id: p.id } }); toast('Added to your story ⭐'); if (typeof loadStories === 'function') loadStories(true); }
  catch (x) { toast(x.message); }
}
// story stage for a shared post
function ppStoryCardHtml(s) {
  const p = s.post;
  if (!p || p.unavailable) return `<div class="ppsc"><div class="ppsc-na">🔒 This post isn't available</div></div>`;
  const t = ppThumb(p); const isVid = p.kind !== 'photo';
  const bg = t ? ` style="background:#17131f url('${esc(t)}') center/cover no-repeat"` : '';
  const lab = p.kind === 'short' ? '⚡ Short' : p.kind === 'video' ? '▶ Video' : p.kind === 'reel' ? '🎞 Reel' : '';
  return `<div class="ppsc"><div class="ppsc-media"${bg}>${t ? `<img src="${esc(t)}" alt="" decoding="sync" fetchpriority="high">` : isVid ? `<video src="${esc(p.media)}#t=0.1" muted playsinline autoplay loop preload="auto"></video>` : ''}${isVid ? `<span class="ppsc-play">▶</span>` : ''}${lab ? `<span class="ppsc-kind">${lab}</span>` : ''}</div>
    <div class="ppsc-by">${avatar({ ...p.user, status: 'offline' }, 26, false)}<b>@${esc(p.user.username || p.user.display_name)}</b></div>
    ${p.caption ? `<div class="ppsc-cap">${esc(p.caption)}</div>` : ''}<button class="ppsc-open" data-ppopen="${p.id}">View post</button></div>`;
}
