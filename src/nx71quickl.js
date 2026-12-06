/* Nexus v71 — Quickl changes on top of v70 (namespace NX71, CSS nx71*). Server, worker.js and the age rules are untouched.
   1) Camera: the top bar and round buttons are plain dark (no frosted glass, no backdrop blur).
   2) Four-dot button (top-left, on the camera and the feed): opens "All your Quickl": your own posts, then the friends' posts you can see.
   3) The corner button opens the Quickl FEED first (friends' posts). The camera opens from the camera button in the feed's top-left.
   4) On the camera, a horizontal swipe over the viewfinder changes the filter (next / previous). The shutter is not in that area and stays instant.
   Friends only. Every photo still goes through the v70 flow and the kid-safe check; posts are still view-once and cannot be saved. */
(function () {
  if (window.NX71) return; const N = window.NX71 = {};
  const css = `
.nx70-cam .nx70-rb:not(.on),.nx70-cam .nx70-aa:not(.on),.nx70-cam .nx70-amt,.nx70-cam .nx70-chip:not(.on),.nx70-cam .nx70-tools input,.nx70-cam .nx70-tools .nx70-tr button:not(.pri),#nx70-badge{background:#120A1A!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
.nx70-cam .nx70-top,.nx70-cam .nx70-top *{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
.nx71-tl{display:flex;gap:8px;align-items:center}
.nx71-dots{width:40px;height:40px;padding:0}
.nx71-fl{justify-self:start;margin-left:6px;height:40px;border-radius:999px;border:1px solid rgba(255,255,255,.08);background:#120A1A;color:#FFF;padding:0 14px 0 12px;display:flex;align-items:center;gap:6px;white-space:nowrap;font:800 13px "Plus Jakarta Sans",system-ui,sans-serif;-webkit-backdrop-filter:none;backdrop-filter:none;-webkit-tap-highlight-color:transparent}
.nx71-fl:disabled{opacity:.5}
.nx71-fl.on{background:linear-gradient(135deg,#FACC15,#F97316);color:#111;border-color:transparent}
.nx71-fl span[aria-hidden]{font-size:15px}
.nx71-dots svg,.nx71-btn svg{width:18px;height:18px;display:block}
.nx71-ov{position:fixed;inset:0;z-index:125;background:#0B0612;color:#FFF;display:flex;flex-direction:column;font-family:"Plus Jakarta Sans",Inter,system-ui,sans-serif;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;animation:nx71in .18s ease;overflow:hidden}
.nx71-ov.nx71-up{z-index:126}
@keyframes nx71in{from{opacity:0}to{opacity:1}}
.nx71-top{display:grid;grid-template-columns:92px 1fr 92px;align-items:center;padding:calc(env(safe-area-inset-top,0px) + 10px) 14px 8px;flex:none}
.nx71-tr{display:flex;justify-content:flex-end}
.nx71-btn{width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.08);background:#120A1A;color:#FFF;padding:0;display:flex;align-items:center;justify-content:center;font-size:17px;flex:none;-webkit-tap-highlight-color:transparent}
.nx71-title{text-align:center;font-weight:800;font-size:19px;letter-spacing:-.4px;text-shadow:0 0 8px rgba(139,92,246,.4);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nx71-lbl{padding:8px 16px 6px;font-size:12px;font-weight:800;letter-spacing:.4px;color:#9CA3AF;text-transform:uppercase;text-shadow:0 0 8px rgba(139,92,246,.4);flex:none}
.nx71-list{flex:1;overflow-y:auto;padding:0 14px calc(env(safe-area-inset-bottom,0px) + 24px);-webkit-overflow-scrolling:touch}
.nx71-card{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;padding:14px;margin-bottom:10px;border-radius:20px;border:1px solid rgba(255,255,255,.08);background:#120A1A;color:#FFF;text-align:left;font:inherit;-webkit-tap-highlight-color:transparent}
.nx71-cn{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}
.nx71-cn b{font-weight:800;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nx71-cn small{font-size:12px;color:#9CA3AF;text-shadow:0 0 8px rgba(139,92,246,.4)}
.nx71-new{width:10px;height:10px;border-radius:50%;background:#EC4899;box-shadow:0 0 10px rgba(236,72,153,.6);flex:none}
.nx71-empty{min-height:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;text-align:center;color:#9CA3AF;font-size:15px}
.nx71-empty b{color:#FFF;font-size:18px}
.nx71-cta{border:0;border-radius:999px;padding:12px 22px;font-weight:800;color:#FFF;background:linear-gradient(135deg,#8B5CF6,#EC4899);font-size:15px;margin-top:6px}
.nx71-grid{flex:1;overflow-y:auto;padding:0 12px calc(env(safe-area-inset-bottom,0px) + 24px);-webkit-overflow-scrolling:touch}
.nx71-gl{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:12px}
.nx71-gl .nx71-none{grid-column:1/-1;color:#9CA3AF;font-size:13px;padding:6px 4px}
.nx71-tile{position:relative;aspect-ratio:1/1;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,.08);background:#120A1A;padding:0;color:#FFF;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font:inherit;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
.nx71-tile img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;-webkit-user-drag:none}
.nx71-tile .nx71-m{position:absolute;right:6px;bottom:5px;font-size:11px;font-weight:800;text-shadow:0 1px 4px #000}
.nx71-lock{background:linear-gradient(160deg,#8B5CF6,#EC4899 75%)}
.nx71-lock span{font-size:24px}
.nx71-lock small{font-size:10px;font-weight:800;padding:0 6px;text-align:center;line-height:1.15}
.nx71-view{position:fixed;inset:0;z-index:128;background:#0B0612;display:flex;flex-direction:column;color:#FFF;font-family:"Plus Jakarta Sans",Inter,system-ui,sans-serif;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.nx71-view .ph{flex:1;display:flex;align-items:center;justify-content:center;min-height:0;padding:10px;position:relative}
.nx71-view .ph img{max-width:100%;max-height:100%;object-fit:contain;border-radius:20px;pointer-events:none;-webkit-user-drag:none}
.nx71-view .cap{padding:0 16px 6px;text-align:center;font-weight:800}
.nx71-view .ft{padding:6px 16px calc(env(safe-area-inset-bottom,0px) + 16px);text-align:center;color:#9CA3AF;font-size:13px}
.nx71-tag{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:5;padding:8px 16px;border-radius:999px;background:#120A1A;border:1px solid rgba(255,255,255,.08);color:#FFF;font:800 15px "Plus Jakarta Sans",system-ui,sans-serif;letter-spacing:.4px;text-shadow:0 0 8px rgba(139,92,246,.4);pointer-events:none;white-space:nowrap;animation:nx71tag .9s ease both}
@keyframes nx71tag{0%{opacity:0}15%{opacity:1}75%{opacity:1}100%{opacity:0}}
`;
  const st = document.createElement('style'); st.id = 'nx71-css'; st.textContent = css; document.head.appendChild(st);
  const DOTS = '<svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="4.5" cy="4.5" r="2.2" fill="currentColor"/><circle cx="13.5" cy="4.5" r="2.2" fill="currentColor"/><circle cx="4.5" cy="13.5" r="2.2" fill="currentColor"/><circle cx="13.5" cy="13.5" r="2.2" fill="currentColor"/></svg>';
  const CAM = '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2 6h3l1.5-2h5L13 6h3v9H2z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="9" cy="10.5" r="2.6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  const BACK = '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M11 3L5 9l6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  let feedEl = null, gridEl = null, camFromFeed = false, feedSig = '', urls = [];
  const inbox = () => (typeof NXS !== 'undefined' && NXS.inbox) ? NXS.inbox : [];
  const authz = () => (S.token ? { authorization: 'Bearer ' + S.token } : {});
  const pv = h => String(h).replace(/data-pv=/g, 'data-nopv=');
  const tops = (x) => `<div class="nx71-top">${x}</div>`;

  // ---------- the four-dot button and the camera button (top-left) ----------
  function dotsBtn(cls) { const b = document.createElement('button'); b.type = 'button'; b.className = 'nx71-btn nx71-dots ' + (cls || ''); b.setAttribute('aria-label', 'All your Quickl'); b.innerHTML = DOTS; return b; }

  // ---------- the feed: friends' posts first ----------
  function renderFeed() {
    if (!feedEl) return; const list = feedEl.querySelector('[data-list]');
    const items = inbox(); feedSig = items.map(s => s.id).join(',');
    if (window.NX68 && NX68.hidden && NX68.hidden()) { list.innerHTML = '<div class="nx71-empty"><b>Quickl is hidden on this phone</b><span>Turn it back on in Settings.</span></div>'; return; }
    if (!items.length) { list.innerHTML = '<div class="nx71-empty"><b>No new Quickl from friends</b><span>When a friend posts, it shows here. Tap it once to see it.</span><button class="nx71-cta" type="button" data-cam2>Take a Quickl</button></div>'; const c = list.querySelector('[data-cam2]'); if (c) c.onclick = openCam; return; }
    list.innerHTML = items.map(s => { const nm = esc(s.user.display_name); return `<button class="nx71-card" type="button" data-sid="${s.id}" aria-label="Quickl from ${nm}">${pv(avatar({ ...s.user, status: 'offline' }, 48, false))}<span class="nx71-cn"><b>${nm}</b><small>${typeof ago === 'function' ? ago(s.created_at) : 'new'} · tap to see once</small></span><i class="nx71-new"></i></button>`; }).join('');
    list.querySelectorAll('[data-sid]').forEach(b => b.onclick = () => { if (window.NX67) NX67.show(+b.dataset.sid); });
  }
  function feedVisible(v) { if (feedEl) feedEl.style.display = v ? 'flex' : 'none'; }
  function closeFeed() { if (feedEl) feedEl.remove(); feedEl = null; camFromFeed = false; }
  N.openFeed = function () {
    if (typeof S === 'undefined' || !S.me) return;
    if (!(feedEl && feedEl.isConnected)) {
      feedEl = document.createElement('div'); feedEl.className = 'nx71-ov nx71-feed nxsv';
      feedEl.innerHTML = tops(`<div class="nx71-tl" data-tl></div><span class="nx71-title">Quickl</span><div class="nx71-tr"><button class="nx71-btn" type="button" data-x aria-label="Close">✕</button></div>`) + '<div class="nx71-lbl">From your friends</div><div class="nx71-list" data-list></div>';
      const tl = feedEl.querySelector('[data-tl]'); const d = dotsBtn(); d.onclick = () => N.openGrid(); tl.appendChild(d);
      const c = document.createElement('button'); c.type = 'button'; c.className = 'nx71-btn'; c.setAttribute('aria-label', 'Open camera'); c.innerHTML = CAM; c.onclick = openCam; tl.appendChild(c);
      feedEl.querySelector('[data-x]').onclick = closeFeed; feedEl.nxBack = closeFeed;
      (document.getElementById('app') || document.body).appendChild(feedEl);
    }
    feedVisible(true); renderFeed();
    try { nxsLoad(true).then(renderFeed).catch(() => {}); } catch (e) {}
  };

  // ---------- the camera: opened from the feed's camera button; decorated after v70 builds it ----------
  function openCam() {
    if (typeof S === 'undefined' || !S.me) return;
    if (feedEl && feedEl.isConnected) { feedVisible(false); camFromFeed = true; }
    NX70.open();
    if (!document.querySelector('.nx70-cam') && camFromFeed) { camFromFeed = false; feedVisible(true); }
  }
  N.openCam = openCam;
  function decorate(el) {
    el.dataset.nx71 = '1';
    const top = el.querySelector('.nx70-top'); const x = top && top.querySelector('[data-x]');
    if (top && x) { const wrap = document.createElement('div'); wrap.className = 'nx71-tl'; top.insertBefore(wrap, x); wrap.appendChild(x); const d = dotsBtn(); wrap.appendChild(d); d.onclick = () => { x.click(); N.openGrid(); }; }
    // flash: bottom-left, a labelled on/off pill that switches the camera torch where the phone has one
    const flT = top && top.querySelector('[data-flash]');
    if (flT) { const sp = document.createElement('span'); sp.style.width = '40px'; sp.style.display = 'inline-block'; flT.replaceWith(sp); }
    const cell = el.querySelector('.nx70-bot') && el.querySelector('.nx70-bot').firstElementChild;
    const trk = () => { const v = el.querySelector('video'); const s = v && v.srcObject; return s && s.getVideoTracks ? s.getVideoTracks()[0] || null : null; };
    const canTorch = t => { try { const c = t && t.getCapabilities ? t.getCapabilities() : null; return !!(c && c.torch); } catch (e) { return false; } };
    const fb = document.createElement('button'); fb.type = 'button'; fb.className = 'nx71-fl'; fb.setAttribute('aria-label', 'Flash');
    fb.innerHTML = '<span aria-hidden="true">⚡</span><span data-fl-t>Flash off</span>';
    let lastT = null;
    const paintFl = () => { const t = trk(); const sup = canTorch(t); const on = fb.classList.contains('on'); const tx = fb.querySelector('[data-fl-t]'); const want = !sup ? 'No flash' : on ? 'Flash on' : 'Flash off'; if (tx.textContent !== want) tx.textContent = want; fb.disabled = !sup; fb.setAttribute('aria-pressed', on ? 'true' : 'false'); };
    fb.onclick = async () => { const t = trk(); if (!canTorch(t)) return paintFl(); const on = !fb.classList.contains('on'); try { await t.applyConstraints({ advanced: [{ torch: on }] }); fb.classList.toggle('on', on); } catch (e) { fb.classList.remove('on'); } paintFl(); };
    if (cell) cell.replaceWith(fb); else (top || el).appendChild(fb);
    el._nx71 = { tick() { const t = trk(); if (t !== lastT) { lastT = t; fb.classList.remove('on'); } paintFl(); } };
    el._nx71.tick();
    const vf = el.querySelector('[data-vf]'); if (!vf) return;
    let x0 = 0, y0 = 0, on = false, n = 0;
    const step = dir => {
      const tools = el.querySelector('[data-tools]'); if (tools && !tools.hidden) return;
      const btns = [...el.querySelectorAll('.nx70-fi')]; if (!btns.length) return;
      let i = btns.findIndex(b => b.classList.contains('on')); if (i < 0) i = 0;
      const nb = btns[(i + dir + btns.length) % btns.length]; nb.click();
      const tag = document.createElement('div'); tag.className = 'nx71-tag'; tag.textContent = nb.querySelector('span').textContent; vf.appendChild(tag); setTimeout(() => tag.remove(), 950);
    };
    vf.addEventListener('pointerdown', e => { n++; if (n > 1 || (e.target.closest && e.target.closest('.nx70-txt,.nx70-aa,.nx70-err'))) { on = false; return; } on = true; x0 = e.clientX; y0 = e.clientY; });
    vf.addEventListener('pointerup', e => { if (on && n === 1) { const dx = e.clientX - x0, dy = e.clientY - y0; if (Math.abs(dx) >= 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) step(dx < 0 ? 1 : -1); } n = Math.max(0, n - 1); if (!n) on = false; });
    vf.addEventListener('pointercancel', () => { n = Math.max(0, n - 1); on = false; });
  }

  // ---------- All your Quickl: your posts, then the friends' posts you can see ----------
  function revokeAll() { urls.forEach(u => { try { URL.revokeObjectURL(u); } catch (e) {} }); urls = []; }
  async function thumb(tile, s) {
    try {
      const r = s.media.startsWith('data:') ? await fetch(s.media) : await fetch(s.media, { cache: 'no-store', credentials: 'same-origin', headers: authz() }); if (!r.ok) return;
      const u = URL.createObjectURL(await r.blob()); urls.push(u);
      const img = document.createElement('img'); img.alt = ''; img.draggable = false; img.src = u; img.addEventListener('contextmenu', e => e.preventDefault());
      tile.insertBefore(img, tile.firstChild);
    } catch (e) {}
  }
  N.openGrid = async function () {
    if (typeof S === 'undefined' || !S.me) return;
    if (feedEl && feedEl.isConnected) feedVisible(true);
    if (gridEl) gridEl.remove();
    gridEl = document.createElement('div'); gridEl.className = 'nx71-ov nx71-up nx71-all nxsv';
    gridEl.innerHTML = tops(`<div class="nx71-tl"><button class="nx71-btn" type="button" data-back aria-label="Back">${BACK}</button></div><span class="nx71-title">All your Quickl</span><span></span>`) + '<div class="nx71-grid" data-body><div class="nx71-lbl">Yours</div><div class="nx71-gl" data-mine><div class="nx71-none">Loading…</div></div><div class="nx71-lbl">From friends</div><div class="nx71-gl" data-fr></div></div>';
    const close = () => { revokeAll(); if (gridEl) gridEl.remove(); gridEl = null; };
    gridEl.querySelector('[data-back]').onclick = close; gridEl.nxBack = close;
    (document.getElementById('app') || document.body).appendChild(gridEl);
    const fr = gridEl.querySelector('[data-fr]');
    fr.innerHTML = inbox().map(s => `<button class="nx71-tile nx71-lock" type="button" data-sid="${s.id}" aria-label="Quickl from ${esc(s.user.display_name)}"><span>👀</span><small>${esc(s.user.display_name)}<br>tap to see once</small></button>`).join('') || '<div class="nx71-none">No new posts from friends.</div>';
    fr.querySelectorAll('[data-sid]').forEach(b => b.onclick = () => { if (window.NX67) NX67.show(+b.dataset.sid); });
    let mine = []; try { mine = (window.NX67 ? await NX67.loadMine(true) : []) || []; } catch (e) {}
    if (!gridEl || gridEl.dataset.dead) return;
    const ml = gridEl.querySelector('[data-mine]');
    if (!mine.length) { ml.innerHTML = '<div class="nx71-none">Nothing posted yet. Your posts show here for a year.</div>'; return; }
    ml.innerHTML = mine.map(s => `<button class="nx71-tile" type="button" data-own="${s.id}" aria-label="Your Quickl"><span class="nx71-m">👁 ${s.viewers.length}</span></button>`).join('');
    ml.querySelectorAll('[data-own]').forEach(b => { const s = mine.find(x => String(x.id) === b.dataset.own); b.onclick = () => openOwn(s); thumb(b, s); });
  };
  function openOwn(s) {
    if (!s) return;
    const v = document.createElement('div'); v.className = 'nx71-view nxsv'; let u = null;
    const close = () => { if (u) { try { URL.revokeObjectURL(u); } catch (e) {} } v.remove(); };
    v.nxBack = close; v.addEventListener('contextmenu', e => e.preventDefault());
    const n = s.viewers.length, of = s.sent;
    v.innerHTML = tops(`<div class="nx71-tl"></div><span class="nx71-title">Your Quickl</span><div class="nx71-tr"><button class="nx71-btn" type="button" data-x aria-label="Close">✕</button></div>`) + `<div class="ph" data-ph><i class="nxv-spin" style="position:absolute"></i></div>${s.caption ? `<div class="cap">${esc(s.caption)}</div>` : ''}<div class="ft">Seen by ${n} of ${of} friend${of === 1 ? '' : 's'} · only you see this</div>`;
    v.querySelector('[data-x]').onclick = close;
    (document.getElementById('app') || document.body).appendChild(v);
    (s.media.startsWith('data:') ? fetch(s.media) : fetch(s.media, { cache: 'no-store', credentials: 'same-origin', headers: authz() })).then(r => { if (!r.ok) throw new Error('gone'); return r.blob(); }).then(b => {
      if (!v.isConnected) return; u = URL.createObjectURL(b); const ph = v.querySelector('[data-ph]'); ph.innerHTML = '';
      const img = document.createElement('img'); img.alt = ''; img.draggable = false; img.src = u; img.addEventListener('contextmenu', e => e.preventDefault()); ph.appendChild(img);
    }).catch(() => { const ph = v.querySelector('[data-ph]'); if (ph) ph.innerHTML = '<p style="color:#9CA3AF">This Quickl could not be opened.</p>'; });
  }

  // ---------- wiring: corner button opens the feed; camera opened by anyone gets the new top-left and swipe ----------
  // the count on the corner button: unseen friend posts (v70 read a global that is not on window, so it showed none)
  function wireCorner() {
    const b = document.getElementById('nxsnapfab'); if (!b) return;
    b.onclick = () => N.openFeed();
    b.setAttribute('aria-label', 'Quickl');
    const n = inbox().length; const bd = b.querySelector('.bd'); const cur = bd ? bd.textContent : '';
    if (String(n) !== cur) { if (bd) bd.remove(); if (n) { const s = document.createElement('span'); s.className = 'bd'; s.textContent = String(n); b.appendChild(s); } }
  }
  const oFab = window.nxcSnapFab;
  if (typeof oFab === 'function') window.nxcSnapFab = function () { const r = oFab.apply(this, arguments); try { wireCorner(); } catch (e) { console.warn(e); } return r; };
  window.nxsTake = openCam;
  wireCorner();
  setInterval(() => {
    const c = document.querySelector('.nx70-cam');
    if (c && !c.dataset.nx71) { try { decorate(c); } catch (e) { console.warn(e); } }
    if (c && c._nx71) { try { c._nx71.tick(); } catch (e) {} }
    if (!c && camFromFeed) { camFromFeed = false; feedVisible(true); renderFeed(); }
    if (feedEl && feedEl.isConnected && feedEl.style.display !== 'none' && !c) { const sig = inbox().map(s => s.id).join(','); if (sig !== feedSig) renderFeed(); }
  }, 350);
  N.closeFeed = closeFeed;
})();
