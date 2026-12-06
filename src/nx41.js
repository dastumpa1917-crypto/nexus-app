/* Nexus v40 (NX40RF): ↻ refresh button on every main screen and list + pull-to-refresh on phones.
   Reloads only that screen's data (no full page reload). Namespace NX40RF / nx40rf*. */
(function () {
  if (window.NX40RF) return; const R = window.NX40RF = { busy: false };
  const css = document.createElement('style');
  css.textContent = `.nx40rf{width:32px;height:32px;flex:none;border-radius:50%;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.08);color:inherit;font-size:17px;line-height:1;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);padding:0;margin-left:4px}
.nx40rf:active{transform:scale(.9)}.nx40rf.spin span{display:inline-block;animation:nx40spin .7s linear infinite}
@keyframes nx40spin{to{transform:rotate(360deg)}}
.nx40rf-abs{position:absolute;z-index:6}
.nx40rf-hs{overflow-x:auto;overflow-y:hidden;scrollbar-width:none}.nx40rf-hs::-webkit-scrollbar{display:none}.nx40rf-hs>*{flex-shrink:0}
.nx40ptr{position:fixed;left:50%;top:10px;transform:translate(-50%,-60px);z-index:400;width:38px;height:38px;border-radius:50%;background:rgba(30,30,44,.92);border:1px solid rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;font-size:20px;color:#fff;transition:transform .15s;pointer-events:none;box-shadow:0 6px 20px rgba(0,0,0,.4)}
.nx40ptr.go span{animation:nx40spin .7s linear infinite;display:inline-block}`;
  document.head.appendChild(css);
  const tst = m => { try { toast(m); } catch (e) {} };
  const top = () => { const v = [...document.querySelectorAll('.veil')].pop(); return v || null; };

  // what is on screen right now → how to reload it
  function ctx() {
    const pbx = [...document.querySelectorAll('.pbx')].pop(); if (pbx) return 'pb';
    const shop = document.querySelector('.nxps-shop,#nxpsS'); if (shop && shop.isConnected && shop.offsetParent) return 'shop';
    if (document.getElementById('chat')) return 'chat';
    const scr = document.querySelector('.screen'); if (scr) return 'scr:' + scr.id;
    return 'tab:' + (typeof S !== 'undefined' ? S.tab : 'chat');
  }
  R.ctx = ctx;
  async function refresh(where) {
    if (R.busy) return; R.busy = true; const w = where || ctx();
    document.querySelectorAll('.nx40rf').forEach(b => b.classList.add('spin'));
    try {
      if (w === 'notifs') { await loadNotifs(); const v = top(); if (v) v.close(); notifSheet(); }
      else if (w === 'pb') { await pbLoad(); try { pbDrawQuests(); } catch (e) {} try { pbDrawStore(); } catch (e) {} try { window.NX40Q && NX40Q.paint && NX40Q.paint(true); } catch (e) {} }
      else if (w === 'chat') { const c = S.chat; if (c) { c.msgs = []; c.lastId = 0; c.seen = 0; await loadMessages(true); } sync(true); }
      else if (w === 'scr:nxmu') { const M = window.NXMU; try { M.likedLoaded = false; } catch (e) {} if (window.nxmuOpen) nxmuOpen(); }
      else if (w === 'scr:nxow') { if (window.nxowOpen) await nxowOpen(); }
      else if (w.startsWith('tab:')) {
        await sync(true);
        if (S.tab === 'chat') { try { await loadStories(true); } catch (e) {} try { window.NX39C && NX39C.loadNotes(true); } catch (e) {} try { window.NXNM && NXNM.paint && NXNM.paint(true); } catch (e) {} }
        if (S.tab === 'media' && S.media) S.media.posts = null;
        if (S.tab === 'openmedia' && S.om) { S.om.posts = null; }
        if (S.tab === 'friends') { try { drawFriends(await getFriends()); } catch (e) {} }
        try { loadNotifs(); } catch (e) {} try { pbLoad(); } catch (e) {} try { window.NX40ST && NX40ST.load(true); } catch (e) {}
        renderTab();
      }
      tst('↻ Refreshed');
    } catch (e) { tst('Could not refresh, try again'); }
    finally { R.busy = false; setTimeout(() => document.querySelectorAll('.nx40rf').forEach(b => b.classList.remove('spin')), 300); }
  }
  R.refresh = refresh;
  const mk = (where, cls) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'nx40rf' + (cls ? ' ' + cls : ''); b.setAttribute('aria-label', 'Refresh'); b.title = 'Refresh'; b.innerHTML = '<span>↻</span>'; b.dataset.rf = where || ''; b.onclick = e => { e.stopPropagation(); e.preventDefault(); refresh(where || undefined); }; return b; };

  function inject() {
    if (typeof S === 'undefined' || !S.me) return;
    const m = document.getElementById('main');
    if (m) {
      m.querySelectorAll('.phead, .omhead, .mhead').forEach(hd => { if (hd.querySelector('.nx40rf') || hd.closest('.screen')) return; const drf = hd.querySelector('#drf'); if (drf && drf.offsetParent) return; if (drf) { /* v40 wrap-up fix: Discovery's old refresh button is hidden by styles.css, so add the ↻ here and let this crowded header scroll sideways on phones */ hd.classList.add('nx40rf-hs'); const ol = hd.querySelector('#onlc'); const b = mk(); if (ol) ol.after(b); else hd.appendChild(b); return; } const q = hd.querySelector('.nxhp-q, .bellbtn'); const b = mk(); if (q) hd.insertBefore(b, q); else hd.appendChild(b); });
      const sh = m.querySelector('#panel > .server-head'); if (sh && !m.querySelector('#panel > .nx40rf')) { const pn = sh.parentElement; pn.style.position = 'relative'; const b = mk('', 'nx40rf-abs'); b.style.top = '9px'; b.style.right = '40px'; sh.after(b); }
      const pb = m.querySelector('.prof-banner'); if (pb && !pb.querySelector('.nx40rf')) { pb.style.position = pb.style.position || 'relative'; const b = mk('', 'nx40rf-abs'); b.style.top = '10px'; b.style.left = '10px'; b.style.background = 'rgba(0,0,0,.35)'; pb.appendChild(b); }
    }
    const ch = document.querySelector('#chat > .shead'); if (ch && !ch.querySelector('.nx40rf')) { const mn = ch.querySelector('#cmenu'); const b = mk('chat'); if (mn) ch.insertBefore(b, mn); else ch.appendChild(b); }
    const mu = document.querySelector('#nxmu > .shead'); if (mu && !mu.querySelector('.nx40rf')) { const sr = mu.querySelector('#nxmusr'); const b = mk('scr:nxmu'); if (sr) mu.insertBefore(b, sr); else mu.appendChild(b); }
    const ow = document.querySelector('#nxow .shead, #nxow .nxhd'); if (ow && !ow.querySelector('.nx40rf')) ow.appendChild(mk('scr:nxow'));
    document.querySelectorAll('.pbx > .ph').forEach(ph => { if (ph.querySelector('.nx40rf')) return; const c = ph.querySelector('.pbchip'); const b = mk('pb'); if (c) ph.insertBefore(b, c); else ph.appendChild(b); });
  }
  R.inject = inject;
  let qt = 0; const sched = () => { if (qt) return; qt = requestAnimationFrame(() => { qt = 0; try { inject(); } catch (e) {} }); };
  const startObs = () => { const a = document.getElementById('app'); if (!a) return setTimeout(startObs, 800); if (a._nx40rf) return; a._nx40rf = 1; new MutationObserver(sched).observe(a, { childList: true, subtree: true }); sched(); };
  startObs();

  // notifications sheet: ↻ next to "Mark all read"
  if (typeof notifSheet === 'function') {
    const o = notifSheet;
    const nw = function () { const r = o.apply(this, arguments); try { const v = top(); const h = v && v.querySelector('.sheet h3'); if (h && !v.querySelector('.nx40rf')) h.parentElement.appendChild(mk('notifs')); } catch (e) {} return r; };
    try { notifSheet = nw; } catch (e) {} window.notifSheet = nw;
  }

  // pull-to-refresh (touch): pull down from the top of a scrolled-to-top list
  const ind = document.createElement('div'); ind.className = 'nx40ptr'; ind.innerHTML = '<span>↻</span>'; document.body.appendChild(ind);
  let y0 = null, dy = 0, sc = null;
  const scroller = el => { for (let e = el; e && e !== document.body; e = e.parentElement) { const st = getComputedStyle(e); if (/(auto|scroll)/.test(st.overflowY) && e.scrollHeight > e.clientHeight + 2) return e; } return null; };
  document.addEventListener('touchstart', e => {
    if (e.touches.length !== 1 || R.busy) return; const t = e.target;
    if (t.closest && t.closest('.veil, input, textarea, .nxyt-mini, .nxmu-mini, #msgs, .nxc, .nxe, .viewer, .rail')) { y0 = null; return; }
    sc = scroller(t); if (sc && sc.scrollTop > 0) { y0 = null; return; }
    y0 = e.touches[0].clientY; dy = 0;
  }, { passive: true });
  document.addEventListener('touchmove', e => { if (y0 == null) return; dy = e.touches[0].clientY - y0; if (sc && sc.scrollTop > 0) { y0 = null; ind.style.transform = 'translate(-50%,-60px)'; return; } if (dy > 0) { const d = Math.min(dy * .5, 70); ind.style.transform = `translate(-50%,${d - 50}px) rotate(${dy * 2}deg)`; } }, { passive: true });
  document.addEventListener('touchend', () => { if (y0 == null) return; const go = dy > 90; y0 = null; if (go) { ind.classList.add('go'); ind.style.transform = 'translate(-50%,20px)'; refresh().finally(() => { ind.classList.remove('go'); ind.style.transform = 'translate(-50%,-60px)'; }); } else ind.style.transform = 'translate(-50%,-60px)'; }, { passive: true });
  // #msgs (an open chat) has its own "load older" scroll at the top; pull there only when already at the very top
  document.addEventListener('touchstart', e => { const m = e.target.closest && e.target.closest('#msgs'); if (!m || m.scrollTop > 0 || R.busy) return; y0 = e.touches[0].clientY; dy = 0; sc = m; }, { passive: true });
})();
