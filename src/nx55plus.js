/* Nexus v55 — NEXUS PLUS (namespace NX55P, CSS nx55p-*). A 30-day pass bought with Parabits only (no real money).
   Plus adds: a Nexus Plus badge, a name colour on the profile, app accent colours, 4,000-character messages and 12 MB photos.
   The server (worker.js, block v55) is the one that checks the pass and the price; this file only shows and asks. Free users see nothing new. */
(function () {
  if (window.NX55P) return;
  const P = window.NX55P = { st: null, at: 0, last: null };
  const COL = { rose: ['Rose', '#f43f5e'], amber: ['Amber', '#f59e0b'], lime: ['Lime', '#84cc16'], sky: ['Sky', '#38bdf8'], violet: ['Violet', '#a78bfa'], white: ['White', '#f8fafc'] };
  const ACC = { violet: ['Violet', '#8b5cf6'], teal: ['Teal', '#14b8a6'], coral: ['Coral', '#fb7185'], gold: ['Gold', '#eab308'] };
  const LS_ACC = 'nx55p_accent';
  const esc2 = s => (typeof esc === 'function' ? esc(s) : String(s == null ? '' : s));
  const n0 = n => Number(n || 0).toLocaleString();
  const tst = m => { try { toast(m); } catch (e) {} };
  // styles (one small block, namespaced)
  const css = document.createElement('style');
  css.textContent = `.nx55p-pill{display:inline-flex;align-items:center;gap:4px;border-radius:999px;padding:2px 9px;font-size:12px;font-weight:800;color:#fde68a;background:rgba(245,158,11,.16);border:1px solid #f59e0b88;margin-left:6px;vertical-align:middle}
.nx55p-card{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.nx55p-card .grow{flex:1;min-width:150px}
.nx55p-card small{color:var(--dim);font-weight:700}
.nx55p-sw{width:34px;height:34px;border-radius:50%;border:3px solid transparent;cursor:pointer;padding:0;box-shadow:0 0 0 1px #0006 inset}
.nx55p-sw.on{border-color:#fff}
.nx55p-row{display:flex;gap:10px;flex-wrap:wrap;margin:8px 0 14px}
.nx55p-perks{list-style:none;padding:0;margin:10px 0 14px}.nx55p-perks li{padding:8px 0;border-bottom:1px solid var(--line);font-size:14px}
.nx55p-perks b{color:var(--text)}.nx55p-perks small{display:block;color:var(--dim)}
.nx55p-off{opacity:.55;pointer-events:none}`;
  document.head.appendChild(css);
  // ---- state (cached 20 s; the server is the one that answers) ----
  P.get = async function (force) {
    if (!force && P.st && Date.now() - P.at < 20e3) return P.st;
    try { P.st = await api('/v55/plus'); P.at = Date.now(); } catch (e) { P.st = P.st || null; }
    applyAccent(); return P.st;
  };
  function isPlus() { return !!(P.st && P.st.plus && P.st.plus.active); }
  function applyAccent() {
    const root = document.documentElement;
    const a = localStorage.getItem(LS_ACC) || '';
    if (isPlus() && ACC[a]) root.style.setProperty('--accent', ACC[a][1]); else root.style.removeProperty('--accent');
  }
  // ---- badge + name colour on profiles ----
  const withTitle = (el, name) => el && el.setAttribute('data-nx55p', name);
  function decorate() {
    // own profile tab (not inside someone else's profile page)
    const own = [...document.querySelectorAll('#main .prof-body')].find(b => !b.closest('.upage'));
    if (own) {
      if (!own.querySelector('.nx55p-card') && P.st) {
        const card = document.createElement('div'); card.className = 'pcard nx55p-card'; card.innerHTML = plusCardHtml();
        const orbs = own.querySelector('.pcard.orbs'); if (orbs) orbs.insertAdjacentElement('afterend', card); else own.prepend(card);
        const b = card.querySelector('[data-nx55p-open]'); if (b) b.onclick = () => openPlus();
      }
      const name = own.querySelector('.prof-name');
      if (name && isPlus() && !name.querySelector('.nx55p-pill')) name.insertAdjacentHTML('beforeend', '<span class="nx55p-pill">👑 Plus</span>');
      if (name) name.style.color = (isPlus() && P.st.prefs && COL[P.st.prefs.name_color]) ? COL[P.st.prefs.name_color][1] : ''; if (name && window.NX65) NX65.name(name, (isPlus() && P.st.prefs && COL[P.st.prefs.name_color]) ? COL[P.st.prefs.name_color][1] : '');
      const badges = own.querySelector('.badges');
      if (badges && isPlus() && !badges.querySelector('.nx55p-bdg')) badges.insertAdjacentHTML('afterbegin', '<span class="bdg2 nx55p-bdg" style="border-color:#f59e0b88;color:#fbbf24">👑 Plus Crown</span>');
    }
    // someone else's profile page (the user last fetched on it)
    const pg = document.querySelector('.upage');
    if (pg && P.last) {
      const name = pg.querySelector('.prof-name');
      if (name && P.last.plus && !name.querySelector('.nx55p-pill')) name.insertAdjacentHTML('beforeend', '<span class="nx55p-pill">👑 Plus</span>');
      if (name) name.style.color = P.last.plus && /^#[0-9a-f]{6}$/i.test(P.last.name_color || '') ? P.last.name_color : ''; if (name && window.NX65) NX65.name(name, P.last.plus && /^#[0-9a-f]{6}$/i.test(P.last.name_color || '') ? P.last.name_color : '');
      const badges = pg.querySelector('.badges');
      if (badges && P.last.plus && !badges.querySelector('.nx55p-bdg')) badges.insertAdjacentHTML('afterbegin', '<span class="bdg2 nx55p-bdg" style="border-color:#f59e0b88;color:#fbbf24">👑 Plus Crown</span>');
    }
  }
  function plusCardHtml() {
    const s = P.st; if (!s) return '';
    if (isPlus()) return `<span class="grow"><small>Nexus Plus</small><br><b>👑 Active · ${s.plus.days_left} day${s.plus.days_left === 1 ? '' : 's'} left</b></span><button class="btn sec" data-nx55p-open>Customise</button>`;
    if (!s.cfg || !s.cfg.on) return `<span class="grow"><small>Nexus Plus</small><br><b>⭐ Nexus Plus</b></span>`;
    return `<span class="grow"><small>Nexus Plus · ${n0(s.cfg.price)} Parabits · ${s.cfg.days} days</small><br><b>⭐ Get Nexus Plus</b></span><button class="btn" data-nx55p-open>See it</button>`;
  }
  // wrap api() once, to remember the profile the person just opened (the server's answer carries plus + name colour)
  const _api = window.api;
  if (typeof _api === 'function') {
    window.api = async function (path) {
      const r = await _api.apply(this, arguments);
      try { if (/^\/user\/\d+$/.test(String(path)) && r && r.user) P.last = { id: r.user.id, plus: !!r.user.plus, name_color: r.user.name_color || '' }; } catch (e) {}
      return r;
    };
  }
  let raf = 0;
  const schedule = () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; try { decorate(); } catch (e) {} }); };
  // ---- Nexus Plus sheet ----
  function perksHtml(s) {
    const lim = s.limits || {};
    return `<ul class="nx55p-perks">
      <li><b>👑 Plus Crown badge</b><small>Shows on your profile and on the profile people open. Your name can shimmer in your colour.</small></li>
      <li><b>🎨 Name colour</b><small>Pick a colour for your name on your profile.</small></li>
      <li><b>🌈 App colour</b><small>Pick an accent colour for the app's buttons and highlights. Saved on this device.</small></li>
      <li><b>✍️ Longer messages</b><small>Up to 4,000 characters. Free: 2,000.</small></li>
      <li><b>🖼️ Bigger photos</b><small>Up to 12 MB. Free: ${(lim.photo_mb && !isPlus()) ? lim.photo_mb : 6} MB.</small></li>
      <li><b>😀 Plus emoji pack</b><small>Add your own emojis to a shared pack and use them in any chat. Up to 10 from you.</small></li>
      <li><b>🎞️ Animated avatar and moving banner</b><small>GIF pictures up to 3 MB. Free: still pictures.</small></li>
      <li><b>🎥 HD calls</b><small>Your video goes out at up to 1080p, 60 fps when your phone can. Free: 640×480.</small></li>
      <li><b>☁️ Cloud Vault</b><small>A private place for your photos, videos and audio: 1 GB, up to 50 MB a file. Only you can open it.</small></li>
      <li><b>👑 Free themes</b><small>The premium themes, profile looks and badges in the Shop are yours free while Plus is on.</small></li>
    </ul>`;
  }
  async function openPlus() {
    const s = await P.get(true); if (!s) return tst('Nexus Plus is not available right now');
    const plus = isPlus(); const price = s.cfg.price;
    const colourRow = plus ? `<label class="f">Name colour</label><div class="nx55p-row" id="nx55pnc">${['', ...Object.keys(COL)].map(k => `<button class="nx55p-sw ${((s.prefs && s.prefs.name_color) || '') === k ? 'on' : ''}" data-nc="${k}" style="background:${k ? COL[k][1] : 'var(--card)'}" aria-label="${k ? COL[k][0] : 'No colour'}"></button>`).join('')}</div>
      <label class="f">App colour (this device)</label><div class="nx55p-row" id="nx55pac">${['', ...Object.keys(ACC)].map(k => `<button class="nx55p-sw ${(localStorage.getItem(LS_ACC) || '') === k ? 'on' : ''}" data-ac="${k}" style="background:${k ? ACC[k][1] : 'var(--card)'}" aria-label="${k ? ACC[k][0] : 'Default'}"></button>`).join('')}</div>` : '';
    const v = sheet(`<h2>⭐ Nexus Plus</h2>
      <p class="sub" style="color:var(--dim)">Paid with Parabits only. No real money. Lasts ${s.cfg.days} days.</p>
      ${perksHtml(s)}${plus ? '<div class="nx55p-row"><button class="btn sec" id="nx65vault">☁️ Cloud Vault</button><button class="btn sec" id="nx65pack">😀 Plus emoji pack</button><button class="btn sec" id="nx65gif">🎞️ Animated avatar</button><button class="btn sec" id="nx65bgif">🎞️ Moving banner</button></div>' : ''}
      ${plus ? `<p class="note" style="margin:4px 0 12px">⭐ Active · ${s.plus.days_left} day${s.plus.days_left === 1 ? '' : 's'} left</p>${colourRow}` : ''}
      ${!s.cfg.on && !plus ? '<p class="note">Nexus Plus is paused right now.</p>' : ''}
      <button class="btn full ${(!s.cfg.on) ? 'nx55p-off' : ''}" id="nx55pbuy">${plus ? 'Extend by ' + s.cfg.days + ' days · ' + n0(price) + ' Parabits' : 'Get Nexus Plus · ' + n0(price) + ' Parabits'}</button>
      <p class="sub" style="color:var(--dim);margin-top:10px">You have ${n0(s.bal)} Parabits.${s.bal < price ? ' Earn more in Quests.' : ''}</p>`);
    const buy = v.querySelector('#nx55pbuy');
    if (plus && window.NX65) NX65.wirePlus(v);
    buy.onclick = async () => {
      const ok = await NXUI.confirm(`${plus ? 'Extend' : 'Get'} Nexus Plus for ${s.cfg.days} days for ${n0(price)} Parabits?`);
      if (!ok) return;
      try { const r = await api('/v55/plus/buy', { body: {} }); tst('⭐ Nexus Plus is on for ' + r.days_left + ' days'); v.close(); await P.get(true); decorate(); if (typeof renderTab === 'function') { try { renderTab(); } catch (e) {} } }
      catch (x) { tst(x.message); }
    };
    if (plus) {
      v.querySelectorAll('[data-nc]').forEach(b => b.onclick = async () => { try { await api('/v55/plus/prefs', { body: { name_color: b.dataset.nc } }); await P.get(true); v.querySelectorAll('[data-nc]').forEach(x => x.classList.toggle('on', x === b)); decorate(); } catch (x) { tst(x.message); } });
      v.querySelectorAll('[data-ac]').forEach(b => b.onclick = async () => { localStorage.setItem(LS_ACC, b.dataset.ac); applyAccent(); v.querySelectorAll('[data-ac]').forEach(x => x.classList.toggle('on', x === b)); try { await api('/v55/plus/prefs', { body: { accent: b.dataset.ac } }); } catch (x) {} });
    }
  }
  P.openPlus = openPlus;
  // ---- Owner Dashboard tab: price, length, on/off, grant, take back ----
  P.ownerPanel = async function (b) {
    b.innerHTML = '<p class="note">Loading Nexus Plus…</p>';
    const s = await P.get(true); if (!s) { b.innerHTML = '<p class="note">Could not load Nexus Plus.</p>'; return; }
    const o = !!s.owner;
    b.innerHTML = `<div class="nx55p-card" style="margin-bottom:12px"><span class="grow"><small>Nexus Plus</small><br><b>${s.cfg.on ? 'On' : 'Paused'} · ${n0(s.cfg.price)} Parabits · ${s.cfg.days} days</b></span></div>
      <label class="f">Sold right now</label>
      <div class="nx55p-row"><button class="btn ${s.cfg.on ? '' : 'sec'}" data-on="1">On</button><button class="btn ${s.cfg.on ? 'sec' : ''}" data-on="0">Paused</button></div>
      <label class="f" for="nx55pprice">Price (Parabits)</label><input class="in" id="nx55pprice" inputmode="numeric" value="${s.cfg.price}">
      <label class="f" for="nx55pdays">Length (days)</label><input class="in" id="nx55pdays" inputmode="numeric" value="${s.cfg.days}">
      <button class="btn full" id="nx55psave" style="margin-top:10px">Save Nexus Plus settings</button>
      <h4 style="margin:18px 0 6px">Cloud Vault (counts only)</h4><p class="note" id="nx65own"></p><h4 style="margin:18px 0 6px">Creator submissions</h4><div id="nx66own"></div><h4 style="margin:18px 0 6px">Give or take back</h4>
      <label class="f" for="nx55pwho">Username</label><input class="in" id="nx55pwho" autocapitalize="none" placeholder="@username">
      <label class="f" for="nx55pd">Days to give</label><input class="in" id="nx55pd" inputmode="numeric" value="30">
      <div class="nx55p-row"><button class="btn" id="nx55pgive">Give Nexus Plus</button><button class="btn red" id="nx55ptake">Take back</button></div>
      <p class="note" id="nx55pmsg"></p>`;
    if (!o) { b.querySelectorAll('input,button[data-on],#nx55psave').forEach(x => x.disabled = true); b.querySelector('#nx55pmsg').textContent = 'Settings are for the Owner. You can give or take back passes on test accounts only.'; }
    if (window.NX65) NX65.ownerStats(b.querySelector('#nx65own'));
    if (window.NX66) NX66.ownerPanel(b.querySelector('#nx66own')); // v66 creator review queue (Owner only)
    let on = s.cfg.on;
    b.querySelectorAll('[data-on]').forEach(x => x.onclick = () => { on = x.dataset.on === '1'; b.querySelectorAll('[data-on]').forEach(y => y.className = (y === x ? 'btn' : 'btn sec')); });
    const msg = t => { b.querySelector('#nx55pmsg').textContent = t; };
    b.querySelector('#nx55psave').onclick = async () => {
      try { const r = await api('/mod/v55/plus/config', { body: { on, price: Number(b.querySelector('#nx55pprice').value), days: Number(b.querySelector('#nx55pdays').value) } }); msg('Saved: ' + (r.cfg.on ? 'on' : 'paused') + ', ' + n0(r.cfg.price) + ' Parabits, ' + r.cfg.days + ' days.'); await P.get(true); }
      catch (x) { msg(x.message); }
    };
    const who = async () => { const q = b.querySelector('#nx55pwho').value.trim().replace(/^@/, ''); if (!q) { msg('Type a username first.'); return null; } const d = await api('/o48/users?q=' + encodeURIComponent(q)); const u = (d.users || []).find(x => (x.username || '').toLowerCase() === q.toLowerCase()); if (!u) { msg('No user called @' + q); return null; } return u; };
    b.querySelector('#nx55pgive').onclick = async () => { try { const u = await who(); if (!u) return; const r = await api('/mod/v55/plus/grant', { body: { user_id: u.id, days: Number(b.querySelector('#nx55pd').value) || 30 } }); msg('@' + u.username + ' has Nexus Plus for ' + r.days_left + ' days.'); } catch (x) { msg(x.message); } };
    b.querySelector('#nx55ptake').onclick = async () => { try { const u = await who(); if (!u) return; if (!(await NXUI.confirm('Take Nexus Plus back from @' + u.username + '?'))) return; await api('/mod/v55/plus/grant', { body: { user_id: u.id, revoke: true } }); msg('Taken back from @' + u.username + '.'); } catch (x) { msg(x.message); } };
  };
  // ---- start ----
  function start() {
    new MutationObserver(schedule).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
    setTimeout(() => { P.get(false).then(schedule).catch(() => {}); }, 1200);
    schedule();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
