/* Nexus v67 — Snap-shots row (namespace NX67, CSS nx67-*). Built from the sketch: a row at the top of Home called "Everyone's Snap-shots".
   First tile = your own snap (tap = take a new one; double-tap = who saw it, archive, delete) or "Add your snap pic" when you have none in the last 24 h.
   Then one tile per friend snap you have not opened yet. Tap one → full screen with "Show photo" (opening it is the one view, as before).
   Camera: "Tap to add text" puts the caption on the photo itself. Friends only (the server decides who gets a snap; nothing here changes that).
   No photo is drawn in the row. Camera photos stay non-downloadable (blob image, no drag, no context menu). The server is untouched. */
(function () {
  if (window.NX67) return; const N = window.NX67 = {};
  const css = `
.nx67{padding:4px 0 6px}
.nx67-h{font-size:13px;font-weight:800;letter-spacing:.2px;color:var(--dim,#94a3b8);padding:6px 14px 6px}
.nx67-row{display:flex;gap:10px;overflow-x:auto;padding:0 14px 6px;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.nx67-row::-webkit-scrollbar{display:none}
.nx67-t{flex:none;width:92px;height:138px;border-radius:18px;border:0;padding:8px 6px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;color:#fff;background:#1f1d2b;position:relative;overflow:hidden;text-align:center;-webkit-touch-callout:none;user-select:none;-webkit-user-select:none}
.nx67-t .nx67-av{display:flex;align-items:center;justify-content:center;margin-top:6px;border-radius:50%;padding:3px}
.nx67-t .nx67-n{font-size:12px;font-weight:800;line-height:1.15;max-width:86px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.nx67-t .nx67-k{font-size:11px;font-weight:700;opacity:.8}
.nx67-fr{background:linear-gradient(160deg,#8B5CF6,#EC4899 70%,#F97316)}
.nx67-fr .nx67-ring{background:linear-gradient(135deg,#FACC15,#EC4899,#8B5CF6);padding:3px}
.nx67-own{background:linear-gradient(160deg,#22D3EE,#8B5CF6)}
.nx67-add{background:#17161f;border:2px dashed #ffffff55;justify-content:center;gap:10px}
.nx67-plus{width:50px;height:50px;border-radius:50%;background:linear-gradient(135deg,#8B5CF6,#EC4899);display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:700;line-height:1}
.nx67-ghost{opacity:.4}
.nx67-add .nx67-n{white-space:normal;line-height:1.2;max-width:84px}
.nx67-v{position:fixed;inset:0;z-index:131;background:#000;color:#fff;display:flex;flex-direction:column;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.nx67-v .nx67-gate{flex:1;margin:12px;border-radius:22px;border:0;color:#fff;background:linear-gradient(160deg,#1f1d2b,#0B0B10);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;font-size:15px}
.nx67-v .nx67-gate span{font-size:44px}.nx67-v .nx67-gate b{font-size:20px}.nx67-v .nx67-gate small{opacity:.7}
.nx67-v .nx67-gate b{padding:10px 22px;border-radius:999px;background:linear-gradient(135deg,#8B5CF6,#EC4899)}
.nx67-v .ph{flex:1;display:flex;align-items:center;justify-content:center;position:relative;min-height:0}
.nx67-v .ph img{max-width:100%;max-height:100%;object-fit:contain;pointer-events:none;-webkit-user-drag:none;border-radius:14px}
.nx67-v .cap{position:absolute;left:50%;top:14px;transform:translateX(-50%);background:#000a;padding:8px 14px;border-radius:14px;font-weight:800;max-width:86%;text-align:center;font-size:18px;text-shadow:0 2px 6px #000}
.nx67-v .hd{display:flex;align-items:center;gap:10px;padding:10px 12px}.nx67-v .hd b{font-size:15px}.nx67-v .hd small{opacity:.7}
.nx67-v .ft{padding:8px 12px calc(env(safe-area-inset-bottom,0px) + 12px);display:flex;flex-direction:column;gap:10px}
.nx67-v .re{display:flex;justify-content:space-around}.nx67-v .re button{border:0;background:none;font-size:28px}
.nx67-v .rp{display:flex;gap:8px}.nx67-v .rp input{flex:1;background:#ffffff14;border:1px solid #ffffff2a;border-radius:999px;padding:11px 14px;color:#fff;font:600 14px inherit;outline:none}
.nx67-v .rp button,.nx67-v .nx67-next{border:0;border-radius:999px;padding:11px 16px;font-weight:800;color:#fff;background:linear-gradient(135deg,#8B5CF6,#EC4899)}
.nx67-v .nx67-next{align-self:flex-end}
.nx67-pv{position:relative;border-radius:14px;overflow:hidden;background:#000;max-height:330px}
.nx67-pv img{width:100%;max-height:330px;object-fit:contain;display:block;pointer-events:none;-webkit-user-drag:none}
.nx67-tt{position:absolute;left:50%;top:12px;transform:translateX(-50%);border:0;border-radius:999px;padding:8px 16px;font-weight:800;color:#fff;background:#000b;font-size:14px;white-space:nowrap}
.nx67-cv{position:absolute;left:0;right:0;top:12px;text-align:center;font-size:20px;font-weight:900;color:#fff;text-shadow:0 2px 6px #000;padding:0 14px;pointer-events:none;word-wrap:break-word}
`;
  const st = document.createElement('style'); st.id = 'nx67-css'; st.textContent = css; document.head.appendChild(st);
  const DAY = 864e5;
  N.mine = { at: 0, data: null, busy: false };
  N.loadMine = async function (force) {
    if (N.mine.busy) return N.mine.data;
    if (!force && N.mine.data && Date.now() - N.mine.at < 30000) return N.mine.data;
    N.mine.busy = true;
    try { const d = await api('/snaps/mine'); N.mine.data = d.snaps || []; } catch (e) { N.mine.data = N.mine.data || []; }
    N.mine.at = Date.now(); N.mine.busy = false; return N.mine.data;
  };
  N.latest = function () { return (N.mine.data || []).find(s => s.created_at > Date.now() - DAY) || null; };
  const inbox = () => (typeof NXS !== 'undefined' && NXS.inbox) ? NXS.inbox : [];
  N.html = function () {
    const mineS = N.latest(); const loaded = N.mine.data !== null;
    const own = !loaded ? `<div class="nx67-t nx67-add nx67-ghost" aria-hidden="true"><span class="nx67-plus">+</span><span class="nx67-n">…</span></div>`
      : mineS ? `<button class="nx67-t nx67-own" data-own aria-label="Your snap"><span class="nx67-av">${avatar(S.me, 56, false, 'var(--bg)').replace(/data-pv=/g, 'data-nopv=')}</span><span class="nx67-n" data-uid="${S.me.id}">Your snap</span><span class="nx67-k">👁 ${mineS.viewers.length}/${mineS.sent}</span></button>`
      : `<button class="nx67-t nx67-add" data-own aria-label="Add your snap pic"><span class="nx67-plus">+</span><span class="nx67-n">Add your snap pic</span></button>`;
    const fr = inbox().map(s => `<button class="nx67-t nx67-fr" data-sid="${s.id}" aria-label="Snap from ${esc(s.user.display_name)}"><span class="nx67-av nx67-ring">${avatar({ ...s.user, status: 'offline' }, 56, false, 'var(--bg)').replace(/data-pv=/g, 'data-nopv=')}</span><span class="nx67-n" data-uid="${s.user.id}">${esc(s.user.display_name)}</span><span class="nx67-k">Tap to see</span></button>`).join('');
    return `<div class="nx67" data-nx67><div class="nx67-h">Everyone's Snap-shots</div><div class="nx67-row">${own}${fr}</div></div>`;
  };
  N.bind = function (root) {
    const el = root && root.querySelector && root.querySelector('[data-nx67]'); if (!el) return;
    const own = el.querySelector('[data-own]'); if (own) own.onclick = () => N.ownTap();
    el.querySelectorAll('[data-sid]').forEach(b => b.onclick = () => N.show(+b.dataset.sid));
  };
  N.paint = function () {
    const els = [...document.querySelectorAll('[data-nx67]')];
    if (window.NX68 && NX68.hidden()) { els.forEach(el => el.remove()); document.body.classList.remove('nx67on'); return; }
    document.body.classList.toggle('nx67on', els.length > 0);
    els.forEach(el => {
      const h = N.html(); if (el.dataset.h === h) return;
      const t = document.createElement('div'); t.innerHTML = h; const n = t.firstElementChild; n.dataset.h = h;
      const sx = el.querySelector('.nx67-row') ? el.querySelector('.nx67-row').scrollLeft : 0;
      const scr = el.parentElement; el.replaceWith(n); if (n.querySelector('.nx67-row')) n.querySelector('.nx67-row').scrollLeft = sx; N.bind(scr);
    });
  };
  N.inject = function (scroller) {
    if (!scroller || !S || !S.me || scroller.querySelector('[data-nx67]')) return;
    if (window.NX68 && NX68.hidden()) return; // v68: Hide Instants takes the row away too
    if (typeof isSusp === 'function' && isSusp()) return;
    const t = document.createElement('div'); t.innerHTML = N.html(); const n = t.firstElementChild; n.dataset.h = N.html();
    scroller.insertAdjacentElement('afterbegin', n); N.bind(scroller); document.body.classList.add('nx67on');
    N.loadMine(false).then(() => N.paint()).catch(() => {});
  };
  // double-tap your own tile = check it; one tap = take a new snap
  let lastOwn = 0, ownT = null;
  N.ownTap = function () {
    const now = Date.now();
    if (now - lastOwn < 350 && N.latest()) { clearTimeout(ownT); ownT = null; lastOwn = 0; return N.mineSheet(); }
    lastOwn = now; clearTimeout(ownT);
    ownT = setTimeout(() => { ownT = null; lastOwn = 0; nxsTake(); }, 330);
  };
  N.mineSheet = async function () {
    await N.loadMine(true); const s = N.latest(); if (!s) return nxsTake();
    const v = sheet(`<h2>⚡ Your snap</h2>
      <p class="sub">Seen by ${s.viewers.length} of ${s.sent} friend${s.sent === 1 ? '' : 's'}. Friends can see it once. It is gone after 24 h if nobody opens it.</p>
      <div class="mgroup">${s.viewers.map(x => `<div class="mopt">👁 ${esc(x.display_name)} <small style="color:var(--dim)">· ${typeof ago === 'function' ? ago(x.at) : ''}</small></div>`).join('') || '<p class="sub">Nobody yet</p>'}</div>
      <button class="btn full sec" id="nx67arc" style="margin-top:10px">🗂️ My archive</button>
      <button class="btn full sec" id="nx67del" style="margin-top:8px">🗑️ Delete this snap</button>`);
    v.querySelector('#nx67arc').onclick = () => { v.close(); nxsArchive(); };
    v.querySelector('#nx67del').onclick = async () => { if (!(await NXUI.confirm('Delete this snap?'))) return; try { await api(`/snap/${s.id}/delete`, { body: {} }); v.close(); N.mine.at = 0; await N.loadMine(true); N.paint(); toast('Deleted'); } catch (x) { toast(x.message); } };
  };
  // full screen friend snap: "Show photo" first; opening it is the one view
  N.show = async function (sid) {
    const list = inbox().slice(); let i = list.findIndex(s => s.id === sid); if (i < 0) return;
    const apk = !!(window.NexusAndroid && window.NexusAndroid.secure); if (apk) { try { window.NexusAndroid.secure(true); } catch (e) {} }
    const el = document.createElement('div'); el.className = 'nx67-v'; app.appendChild(el);
    let url = null;
    const close = () => { if (url) URL.revokeObjectURL(url); url = null; el.remove(); if (apk) { try { window.NexusAndroid.secure(false); } catch (e) {} } nxsLoad(true).then(() => N.paint()).catch(() => {}); };
    el.nxBack = close;
    const next = () => { i++; if (i >= list.length) return close(); if (url) { URL.revokeObjectURL(url); url = null; } draw(); };
    const reply = async t => { const s = list[i]; try { const d = await api('/dm', { body: { user_id: s.user.id } }); await api(`/conv/${d.id}/messages`, { body: { body: t + '  (reply to your ⚡ ' + NXC_SNAP_LABEL + ')', cid: 'sr' + Date.now() } }); toast('Sent to ' + s.user.display_name); } catch (x) { toast(x.message); } };
    const draw = () => {
      const s = list[i];
      el.innerHTML = `<div class="hd">${avatar({ ...s.user, status: 'offline' }, 34, false).replace(/data-pv=/g, 'data-nopv=')}<span style="flex:1"><b>${esc(s.user.display_name)}</b> <small>· ${typeof ago === 'function' ? ago(s.created_at) : ''}</small></span><button class="nx68-rep" data-rep aria-label="Report this instant">⚠️ Report</button><button class="nxc-b" data-x aria-label="Close">✕</button></div>
        <div class="ph" data-ph><button class="nx67-gate" data-go><span>👀</span><b>Show photo</b><small>You can see it once · can’t be saved</small></button></div>
        <div class="ft" data-ft><div class="re"><button class="nx69-heart" data-heart type="button" aria-label="Heart this instant">♥</button>${['😂', '😍', '🔥', '😮', '😢', '👏'].map(e => `<button data-r="${e}">${e}</button>`).join('')}</div><div class="rp"><input placeholder="Reply to ${esc(s.user.display_name)}…" maxlength="300"><button data-s>Send</button></div><button class="nx67-next" data-n>${i + 1 < list.length ? 'Next ›' : 'Done'}</button></div>`;
      el.querySelector('[data-x]').onclick = close;
      el.querySelector('[data-rep]').onclick = () => { if (window.NX68) NX68.report(s); };
      el.querySelector('[data-n]').onclick = next;
      el.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { reply(b.dataset.r); next(); });
      const inp = el.querySelector('.rp input'); el.querySelector('[data-s]').onclick = () => { const t = inp.value.trim(); if (!t) return; reply(t); next(); };
      el.querySelector('[data-go]').onclick = () => openIt(s);
      // v69: a heart goes to the sender's count only (friends only; the server checks who received it); the viewer stays open
      const hb = el.querySelector('[data-heart]'); if (hb) hb.onclick = async () => { const on = !hb.classList.contains('on'); hb.classList.toggle('on', on); try { await api(`/snap/${s.id}/heart`, { body: { on } }); } catch (x) { hb.classList.toggle('on', !on); toast(x.message); } };
    };
    const openIt = async s => {
      const ph = el.querySelector('[data-ph]'); ph.innerHTML = '<i class="nxv-spin" style="position:absolute"></i>';
      try {
        const d = await api(`/snap/${s.id}/open`, { body: {} });
        const r = await fetch(d.url, { cache: 'no-store', credentials: 'same-origin', headers: S.token ? { authorization: 'Bearer ' + S.token } : {} }); if (!r.ok) throw new Error('This snap is gone');
        url = URL.createObjectURL(await r.blob());
        if (!el.isConnected || list[i] !== s) return;
        const p2 = el.querySelector('[data-ph]'); p2.innerHTML = `<img class="nx69-pic" alt="Snap" draggable="false" src="${url}">${s.caption ? `<div class="cap">${esc(s.caption)}</div>` : ''}`;
        p2.addEventListener('contextmenu', e => e.preventDefault());
      } catch (x) { const p2 = el.querySelector('[data-ph]'); if (p2) p2.innerHTML = `<p style="opacity:.7">${esc(x.message)}</p>`; }
    };
    el.addEventListener('contextmenu', e => e.preventDefault());
    draw();
  };
  // camera preview: "Tap to add text" writes the caption on the photo itself
  window.nxsTake = async function () {
    const r = await nxcCamera({ photo: true, video: false, instant: 'friends', snap: true }); if (!r || !r.file) return;
    const u = URL.createObjectURL(r.file);
    const v = sheet(`<h2>⚡ ${NXC_SNAP_LABEL}</h2>
      <div class="nx67-pv"><img src="${u}" alt="" draggable="false"><button class="nx67-tt" id="nx67tt" type="button">Tap to add text</button><div class="nx67-cv" id="nx67cv"></div></div>
      <input class="in" id="nxscap" maxlength="120" placeholder="Add text to your snap… (optional)" style="margin-top:10px">
      <p class="note">👥 Goes to all your friends · they can see it once · gone after 24 h if not seen · you keep it in your private archive.</p>
      <div class="err" id="nxserr"></div><button class="btn full" id="nxsgo">Share to friends ⚡</button><button class="btn full sec" id="nxsarc" style="margin-top:8px">🗂️ My ${NXC_SNAP_LABEL} archive</button>`, () => URL.revokeObjectURL(u));
    const cap = $('#nxscap', v), tt = $('#nx67tt', v), cv = $('#nx67cv', v);
    tt.onclick = () => cap.focus();
    cap.oninput = () => { cv.textContent = cap.value; tt.style.display = cap.value ? 'none' : ''; };
    $('#nxsarc', v).onclick = () => { v.close(); nxsArchive(); };
    $('#nxsgo', v).onclick = async () => {
      const g = $('#nxsgo', v); g.disabled = true; g.textContent = 'Sending…';
      try { const url = await uploadImage(r.file, 1440); const d = await api('/snap', { body: { image: url, caption: cap.value } }); v.close(); toast(`${NXC_SNAP_LABEL} sent to ${d.sent} friend${d.sent === 1 ? '' : 's'} ⚡`); N.mine.at = 0; N.loadMine(true).then(() => N.paint()).catch(() => {}); }
      catch (x) { $('#nxserr', v).textContent = x.message; g.disabled = false; g.textContent = 'Try again'; }
    };
  };
  // hooks: the Home row sits above the stories bar (and in the feed); it repaints when the snap list changes
  const oInj = window.injectStoryBar;
  if (typeof oInj === 'function') window.injectStoryBar = function (scroller) { const r = oInj.apply(this, arguments); try { N.inject(scroller); } catch (e) { console.warn(e); } return r; };
  const oFab = window.nxcSnapFab;
  if (typeof oFab === 'function') window.nxcSnapFab = function (repaint) { const r = oFab.apply(this, arguments); try { N.paint(); } catch (e) {} return r; };
})();
