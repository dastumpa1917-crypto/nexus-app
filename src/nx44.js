/* Nexus v40 (NX40ST): 🔥 Streaks with friends (daily DM streak, like Snapchat). Both of you send a DM on the same day (India time), days in a row.
   🔥N next to the friend in Chats and in the DM header; ⏳ when today's part is still missing. Namespace NX40ST. */
(function () {
  if (window.NX40ST) return; const T = window.NX40ST = { map: {}, at: 0 };
  const css = document.createElement('style');
  css.textContent = `.nx40st{display:inline-flex;align-items:center;gap:1px;margin-left:6px;font-size:12px;font-weight:800;color:#fdba74;vertical-align:middle;white-space:nowrap}
.nx40st.risk{color:#fca5a5}.nx40st-h{font-size:11px;font-weight:800;color:#fdba74;margin-left:6px}
.nx40st-info{margin:6px auto;padding:6px 12px;border-radius:999px;background:rgba(249,115,22,.16);border:1px solid rgba(249,115,22,.35);font-size:12px;width:max-content;max-width:92%;text-align:center}`;
  document.head.appendChild(css);
  const badge = id => { const s = T.map[id]; if (!s || !s.n) return ''; return `<span class="nx40st ${s.risk && !s.today ? 'risk' : ''}" title="${s.n} day streak${s.risk && !s.today ? ' (send a message today to keep it)' : ''}">🔥${s.n}${s.risk && !s.today ? '⏳' : ''}</span>`; };
  T.badge = badge;
  async function load(force) {
    if (typeof S === 'undefined' || !S.me) return; if (!force && Date.now() - T.at < 45000) return; T.at = Date.now();
    try { const d = await api('/v40/streaks'); const sig = JSON.stringify(d.streaks); if (sig !== T.sig) { T.sig = sig; T.map = d.streaks || {}; paint(); } } catch (e) {}
  }
  T.load = load;
  function paint() {
    try { document.querySelectorAll('#main .row[data-conv]').forEach(r => { const c = (S.convs || []).find(x => String(x.id) === r.dataset.conv); if (!c || c.type !== 'dm') return; const o = other(c); const n = r.querySelector('.n'); if (!n) return; const b = n.querySelector('.nx40st'); const h = badge(o.id); if (b) { if (b.outerHTML !== h) { b.remove(); if (h) n.insertAdjacentHTML('beforeend', h); } } else if (h) n.insertAdjacentHTML('beforeend', h); }); } catch (e) {}
    try { const c = S.chat; const t = document.getElementById('cttl'); if (c && !c.chan && c.conv && c.conv.type === 'dm' && t) { const o = other(c.conv); const s = T.map[o.id]; let el = t.querySelector('.nx40st-h'); const txt = s && s.n ? `🔥 ${s.n} day streak${s.risk && !s.today ? ' ⏳' : ''} · ` : '';
        if (txt) { if (!el) { el = document.createElement('span'); el.className = 'nx40st-h'; const sm = t.querySelector('small'); if (sm) { el.style.marginLeft = '0'; el.style.marginRight = '6px'; sm.prepend(el); } else t.appendChild(el); } if (el.textContent !== txt) el.textContent = txt; } else if (el) el.remove(); } } catch (e) {}
  }
  T.paint = paint;
  // after I send a DM: the server says if the streak just went up
  if (typeof api === 'function') {
    const o = api;
    const nw = async function (path, opt) { const d = await o.call(this, path, opt); try { if (opt && opt.body && /^\/conv\/\d+\/messages$/.test(path) && d && d.message && d.message.v40s) { const st = d.message.v40s; if (st.up) { toast(st.n === 1 ? '🔥 Streak started! Chat every day to keep it' : `🔥 ${st.n} day streak!`); } T.at = 0; load(true); } } catch (e) {} return d; };
    try { api = nw; } catch (e) {} window.api = nw;
  }
  new MutationObserver(() => { if (T._p) return; T._p = requestAnimationFrame(() => { T._p = 0; paint(); }); }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  setInterval(() => load(false), 15000); setTimeout(() => load(true), 2000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') load(true); });
})();
