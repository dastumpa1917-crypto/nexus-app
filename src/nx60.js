// Nexus v48 — 👑 FULL Owner Dashboard (namespace NX60 / CSS nx60-*). Owner only: every /o48/* call is checked on the server.
// Also for everyone: maintenance screen, feature switches (hide Roulette / Discovery / Media / Open Media), welcome + help texts, "not for sale" shop items.
// 🔒 Locked (not built anywhere): under-18 / 18+ separation, reading private DMs / calls / voice notes, paid Lucky Box, changing someone's age, seeing passwords / emails / codes.
(function () {
  if (window.NX60) return; const NX60 = window.NX60 = { v: 48, pub: null, tab: 'stats' };
  const $e = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const isOwner = () => S.me && S.me.role === 'owner';
  const staff = () => S.me && (S.me.role === 'owner' || S.me.role === 'elder');
  const n0 = n => Number(n || 0).toLocaleString('en-IN');
  const when = t => t ? new Date(t).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) : '—';
  const AGE = { u15: 'Under 15', '15': '15', '16_17': '16–17', '18p': '18+', '': 'not set' };
  const css = document.createElement('style'); css.id = 'nx60css';
  css.textContent = `
  .nx60-b{padding:10px 12px 90px;overflow-y:auto;flex:1;background:linear-gradient(180deg,#0B0612,#07070d)}
  .nx60-tabs{display:flex;gap:6px;overflow-x:auto;padding:8px 12px;border-bottom:1px solid rgba(139,92,246,.2);background:#07070d;scrollbar-width:none}
  .nx60-tabs::-webkit-scrollbar{display:none}
  .nx60-tabs button{flex:0 0 auto;border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:8px 13px;background:#0B0612;color:var(--text,#fff);font-weight:600;font-size:13px;transition:transform 140ms}
  .nx60-tabs button.on{background:linear-gradient(135deg,#8B5CF6,#E11D48);border-color:transparent;color:#fff;box-shadow:0 6px 18px rgba(139,92,246,.32)}
  .nx60-card{background:linear-gradient(180deg,rgba(19,14,34,.92),rgba(11,6,18,.96));border:1px solid rgba(139,92,246,.2);border-radius:18px;padding:14px;margin:10px 0;box-shadow:0 12px 28px rgba(0,0,0,.4)}
  .nx60-card h4{margin:0 0 8px;font-size:15px}
  .nx60-card .sub{color:var(--dim,#aaa);font-size:12.5px;margin:0 0 8px}
  .nx60-row{display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px solid rgba(255,255,255,.06)}
  .nx60-row:first-of-type{border-top:0}
  .nx60-row .g{flex:1;min-width:0}
  .nx60-row small{display:block;color:var(--dim,#aaa);font-size:11.5px;overflow:hidden;text-overflow:ellipsis}
  .nx60-num{width:84px;padding:7px 8px;border-radius:9px;border:1px solid rgba(139,92,246,.28);background:#07070d;color:var(--text,#fff);font-size:14px}
  .nx60-sw{position:relative;width:46px;height:26px;flex:0 0 46px;border-radius:13px;border:0;background:#262038;transition:.2s}
  .nx60-sw:after{content:'';position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:.2s}
  .nx60-sw.on{background:linear-gradient(135deg,#8B5CF6,#E11D48)}.nx60-sw.on:after{left:23px}
  .nx60-lock{border:1.5px dashed #E11D48;background:rgba(225,29,72,.08)}
  .nx60-lock li{margin:6px 0;font-size:13px}
  .nx60-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .nx60-st{background:linear-gradient(160deg,rgba(139,92,246,.14),rgba(11,6,18,.96));border:1px solid rgba(139,92,246,.22);border-radius:16px;padding:14px 12px}
  .nx60-st b{display:block;font-size:24px}.nx60-st small{color:var(--dim,#aaa)}
  .nx60-btns{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
  .nx60-btns .btn{flex:1 1 45%;min-width:130px;padding:10px 8px;font-size:13px}
  .nx60-tag{display:inline-block;border-radius:6px;padding:1px 6px;font-size:10.5px;font-weight:700;margin-left:4px;background:#4e5058;color:#fff}
  .nx60-tag.r{background:#E11D48}.nx60-tag.g{background:#23a55a}.nx60-tag.y{background:#f0b232;color:#111}
  .nx60-maint{position:fixed;inset:0;z-index:9999;background:#07070d;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:30px}
  .nx60-maint b{font-size:22px;margin:12px 0 6px}
  .nx60-offit{opacity:.45;position:relative}.nx60-offit:after{content:'Not for sale';position:absolute;top:6px;right:6px;background:#da373c;color:#fff;font-size:10px;border-radius:6px;padding:1px 5px}
  .nx60-help{margin:10px 12px;padding:12px;border-radius:12px;background:rgba(88,101,242,.15);font-size:13.5px;white-space:pre-wrap}
  .nx60-wel{margin-top:6px;font-size:13.5px;opacity:.9;white-space:pre-wrap}
  .nx60-ta{width:100%;min-height:70px;box-sizing:border-box}
  .nx60-undo{border:0;border-radius:9px;padding:6px 10px;background:#5865f2;color:#fff;font-size:12px;font-weight:600}
  `;
  document.head.appendChild(css);
  const sw = (on, attr) => `<button class="nx60-sw${on ? ' on' : ''}" ${attr} role="switch" aria-checked="${on ? 'true' : 'false'}"></button>`;
  const flip = b => { b.classList.toggle('on'); b.setAttribute('aria-checked', b.classList.contains('on')); };

  // ---------------- public part: for everyone ----------------
  let hideCss = document.createElement('style'); hideCss.id = 'nx60hide'; document.head.appendChild(hideCss);
  NX60.applyPub = function () {
    const p = NX60.pub; if (!p) return;
    const f = p.features || {}; const rules = [];
    if (!staff()) {
      if (f.discovery === false) rules.push('nav.bottom button[data-tab="discover"]{display:none!important}');
      if (f.openmedia === false) rules.push('nav.bottom button[data-tab="openmedia"]{display:none!important}');
      if (f.media === false) rules.push('nav.bottom button[data-tab="media"]{display:none!important}');
      if (f.roulette === false) rules.push('.nx44-rlrow{display:none!important}');
    }
    hideCss.textContent = rules.join('\n');
    if (!staff() && S.tab && ((S.tab === 'discover' && f.discovery === false) || (S.tab === 'openmedia' && f.openmedia === false) || (S.tab === 'media' && f.media === false) || (S.tab === 'roulette' && f.roulette === false))) { S.tab = 'chat'; try { renderTab(); } catch (e) {} }
    let m = document.getElementById('nx60maint');
    if (p.maintenance && S.me && !staff()) {
      if (!m) { m = document.createElement('div'); m.id = 'nx60maint'; m.className = 'nx60-maint'; document.body.appendChild(m); }
      m.innerHTML = `<div style="font-size:54px">🛠️</div><b>Nexus is under maintenance</b><div style="opacity:.85;max-width:320px">${$e(p.maint_msg || 'We are making Nexus better. Back soon!')}</div><button class="btn" style="margin-top:18px" id="nx60mre">Try again</button>`;
      m.querySelector('#nx60mre').onclick = () => NX60.loadPub(true);
    } else if (m) m.remove();
    decorate();
  };
  NX60.loadPub = async function (force) {
    if (!force && NX60.pub && Date.now() - NX60.pub.at < 120e3) return NX60.pub;
    try { const d = typeof api === 'function' ? await api('/o48/pub') : {}; NX60.pub = { ...d, at: Date.now() }; NX60.applyPub(); } catch (e) {}
    return NX60.pub;
  };
  function decorate() {
    const p = NX60.pub; if (!p) return;
    const au = document.querySelector('.auth .brand');
    if (au && p.texts && p.texts.welcome && !au.querySelector('.nx60-wel')) { const d = document.createElement('div'); d.className = 'nx60-wel'; d.textContent = p.texts.welcome; au.appendChild(d); }
    ['help', 'nxhp'].forEach(id => { const s = document.getElementById(id); if (s && p.texts && p.texts.help && !s.querySelector('.nx60-help')) { const h = s.querySelector('.shead'); if (!h) return; const d = document.createElement('div'); d.className = 'nx60-help'; d.textContent = '📌 ' + p.texts.help; h.after(d); } });
    const off = new Set(p.off_items || []);
    document.querySelectorAll('[data-it]').forEach(el => el.classList.toggle('nx60-offit', off.has(el.dataset.it) && !/owned|equip/i.test(el.textContent || '')));
    // Owner: entry in Settings, right under the Elders Panel row
    if (isOwner()) { const ep = document.querySelector('.mitem[data-x="admin"]'); if (ep && !ep.parentElement.querySelector('.nx60-entry')) { const b = document.createElement('button'); b.className = 'mitem nx60-entry'; b.innerHTML = '<span style="font-size:18px">👑</span><span class="grow">Owner Dashboard<br><small style="color:var(--dim)">Edit everything: users, economy, servers, bots, app</small></span><span class="chev">›</span>'; b.onclick = e => { e.stopPropagation(); const v = b.closest('.veil'); if (v) { if (v.close) v.close(); else v.remove(); } NX60.open(); }; ep.after(b); } }
  }
  let dt = 0; new MutationObserver(() => { if (dt) return; dt = setTimeout(() => { dt = 0; decorate(); }, 150); }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  NX60.loadPub(true); setInterval(() => NX60.loadPub(true), 120e3);
  // a 503 "maintenance" from any request shows the screen right away
  try { const of = window.fetch; window.fetch = async function () { const r = await of.apply(this, arguments); try { if (r.status === 503 && String(arguments[0] || '').startsWith('/api/') && !String(arguments[0]).startsWith('/api/o48/pub')) setTimeout(() => NX60.loadPub(true), 50); } catch (e) {} return r; }; } catch (e) {}

  // ---------------- 👑 the dashboard ----------------
  const TABS = [['stats', '📊 Stats'], ['users', '👥 Users'], ['econ', '🪙 Economy'], ['content', '📝 Content'], ['servers', '🏠 Servers'], ['bots', '🤖 Bots'], ['studio', '🎛️ All-in-One'], ['app', '⚙️ App'], ['plus', '⭐ Plus'], ['log', '📜 Log'], ['safety', '🔒 Safety']];
  let ALL = null;
  const lockCard = () => `<div class="nx60-card nx60-lock"><h4>🔒 Safety rules (locked)</h4><p class="sub">These keep kids safe. Nobody can turn them off, not even the Owner.</p><ul style="padding-left:18px;margin:0">${(ALL && ALL.safety || []).map(s => `<li>${$e(s)}</li>`).join('')}</ul></div>`;
  NX60.open = async function (tab) {
    if (!isOwner()) return toast('Only the Owner can open this');
    if (tab) NX60.tab = tab;
    const scr = openScreen('nx60'); scr.style.display = 'flex'; scr.style.flexDirection = 'column';
    scr.innerHTML = `<div class="shead"><button class="back" id="nx60back" aria-label="Back">${IC.back}</button><span class="ttl"><b>👑 Owner Dashboard</b><small>Only you · every change is logged</small></span><button class="iconbtn" id="nx60rel" aria-label="Refresh">⟳</button></div>
      <div class="nx60-tabs">${TABS.map(([k, l]) => `<button data-t="${k}" class="${NX60.tab === k ? 'on' : ''}">${l}</button>`).join('')}</div><div class="nx60-b" id="nx60b"><p class="note">Loading…</p></div>`;
    scr.querySelector('#nx60back').onclick = () => { closeScreen(scr); renderTab(); };
    scr.querySelector('#nx60rel').onclick = () => NX60.open();
    scr.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { NX60.tab = b.dataset.t; scr.querySelectorAll('[data-t]').forEach(x => x.classList.toggle('on', x === b)); b.scrollIntoView({ inline: 'center', block: 'nearest' }); paint(scr); });
    try { ALL = await api('/o48/all'); } catch (x) { scr.querySelector('#nx60b').innerHTML = `<p class="note">${$e(x.message)}</p>`; return; }
    const on = scr.querySelector('.nx60-tabs .on'); if (on) on.scrollIntoView({ inline: 'center', block: 'nearest' });
    paint(scr);
  };
  async function paint(scr) {
    const b = scr.querySelector('#nx60b'); if (!b) return; const t = NX60.tab;
    try { await ({ stats: pStats, users: pUsers, econ: pEcon, content: pContent, servers: pServers, bots: pBots, app: pApp, log: pLog, safety: pSafety, studio: b => (window.NX80OWN ? NX80OWN.render(b) : (b.innerHTML = '<p class="note">Loading…</p>')), plus: b => (window.NX55P ? NX55P.ownerPanel(b) : (b.innerHTML = '<p class="note">Loading…</p>')) })[t](b, scr); } catch (x) { b.innerHTML = `<p class="note">${$e(x.message)}</p>`; }
  }
  async function pStats(b) {
    b.innerHTML = '<p class="note">Loading stats…</p>'; const s = await api('/o48/stats');
    const c = (v, l, col) => `<div class="nx60-st"><b style="color:${col || 'inherit'}">${n0(v)}</b><small>${l}</small></div>`;
    b.innerHTML = `<div class="nx60-grid">${c(s.users, 'Users', '#5865F2')}${c(s.active_today, 'Active today', '#23a55a')}${c(s.messages_today, 'Messages today', '')}${c(s.parabits_total, 'Parabits in circulation', '#f0b232')}${c(s.new_today, 'New today', '')}${c(s.active_7d, 'Active 7 days', '')}${c(s.servers, 'Servers', '')}${c(s.reports_open, 'Open reports', s.reports_open ? '#f23f43' : '')}${c(s.elders, 'Elders', '')}${c(s.banned_n, 'Banned', '')}</div>` + lockCard();
  }
  // ---- users ----
  let uq = '', ulist = [];
  async function pUsers(b) {
    b.innerHTML = `<input class="in" id="nx60uq" placeholder="🔍 Search username or name" value="${$e(uq)}" autocomplete="off"><div id="nx60ul"><p class="note">Loading…</p></div>`;
    const qi = b.querySelector('#nx60uq'); let tm; qi.oninput = () => { clearTimeout(tm); tm = setTimeout(() => { uq = qi.value.trim(); load(); }, 300); };
    const load = async () => { const d = await api('/o48/users?q=' + encodeURIComponent(uq)); ulist = d.users; const l = b.querySelector('#nx60ul'); if (!l) return;
      l.innerHTML = `<p class="sub" style="color:var(--dim)">${n0(d.total)} users</p>` + (ulist.map(u => `<button class="nxow-u" data-u="${u.id}" style="width:100%">${avatar(u, 40, false)}<span class="nxow-ut"><span class="nxow-un">${$e(u.display_name)}${u.role === 'owner' ? ' 👑' : u.role === 'elder' ? ' 🛡️' : ''}${u.verified ? ' ✅' : ''}${u.banned ? '<span class="nx60-tag r">BANNED</span>' : u.susp_until > Date.now() ? '<span class="nx60-tag y">MUTED</span>' : ''}</span><small>@${$e(u.username)} · ${AGE[u.age || ''] || '—'} · 🪙 ${n0(u.bal)}</small></span></button>`).join('') || '<p class="note">Nobody found</p>');
      l.querySelectorAll('[data-u]').forEach(x => x.onclick = () => NX60.user(Number(x.dataset.u))); };
    await load();
  }
  NX60.user = async function (id) {
    const scr = openScreen('nx60u'); scr.style.display = 'flex'; scr.style.flexDirection = 'column';
    const back = () => NX60.open('users');
    scr.innerHTML = `<div class="shead"><button class="back" id="nx60uback" aria-label="Back">${IC.back}</button><span class="ttl"><b>User</b><small>👑 Owner Dashboard</small></span></div><div class="nx60-b" id="nx60ub"><p class="note">Loading…</p></div>`;
    scr.querySelector('#nx60uback').onclick = back;
    let d; try { d = await api('/o48/user/' + id); } catch (x) { scr.querySelector('#nx60ub').innerHTML = `<p class="note">${$e(x.message)}</p>`; return; }
    const u = d.user; const me = u.id === S.me.id; const isO = u.role === 'owner';
    const muted = u.susp_until > Date.now();
    const B = scr.querySelector('#nx60ub');
    const LED = { ad: '📺 Ad', quest: '🏆 Quest', buy: '🛒 Shop', bundle: '🛒 Bundle', gift: '🎁 Gift sent', gift_in: '🎁 Gift got', grant: '👑 Staff', lucky: '🎁 Lucky Box', pt_send: '➡️ Sent', pt_recv: '⬅️ Got', bt_sub: '🤖 Bot' };
    B.innerHTML = `
      <div class="nx60-card" style="display:flex;gap:12px;align-items:center">${avatar(u, 56, false)}<div class="g" style="flex:1;min-width:0"><b style="font-size:17px">${$e(u.display_name)}</b>${u.verified ? ' ✅' : ''}<br><small style="color:var(--dim)">@${$e(u.username)} · ${isO ? '👑 Owner' : u.role === 'elder' ? '🛡️ Elder' : 'Member'}${u.banned ? ' · <span style="color:#f23f43">BANNED</span>' : ''}${muted ? ' · <span style="color:#f0b232">MUTED until ' + when(u.susp_until) + '</span>' : ''}</small><br><small style="color:var(--dim)">Joined ${when(u.created_at)} · seen ${u.last_seen ? ago(u.last_seen) : 'never'} · 🚩 ${d.reports_against} against</small></div></div>
      <div class="nx60-card"><h4>✏️ Profile</h4>
        <label class="f">Display name</label><input class="in" id="nx60dn" maxlength="32" value="${$e(u.display_name)}">
        <label class="f">Bio</label><textarea class="in nx60-ta" id="nx60bio" maxlength="190">${$e(d.user.bio || '')}</textarea>
        <div class="nx60-row"><span class="g">🔒 Age: <b>${AGE[d.age] || d.age}</b><small>Locked — nobody can change someone else's age</small></span></div>
        <button class="btn full" id="nx60save">Save profile</button></div>
      <div class="nx60-card"><h4>🏅 Badges & role</h4>
        <div class="nx60-row"><span class="g">✅ Verified</span>${sw(u.verified, 'data-v="1"')}</div>
        ${isO ? '' : `<div class="nx60-row"><span class="g">🛡️ Elder (mod)</span>${sw(u.role === 'elder', 'data-el="1"')}</div>`}
        ${d.badges.map(x => `<div class="nx60-row"><span class="g">${x.emoji} ${$e(x.name)}<small>${x.worn ? 'Wearing it' : x.owned ? 'Owns it' : ''}</small></span>${sw(x.owned, `data-bd="${x.id}"`)}</div>`).join('')}</div>
      <div class="nx60-card"><h4>🪙 Parabits: ${n0(d.bal)}</h4><p class="sub">Add or take away. A reason is required; it is logged and can be undone.</p>
        <div style="display:flex;gap:6px"><input class="nx60-num" id="nx60amt" type="number" inputmode="numeric" placeholder="+100 / -50"><input class="in" id="nx60rsn" placeholder="Reason" style="flex:1;margin:0"></div>
        <button class="btn full" id="nx60pb" style="margin-top:8px">Apply</button>
        <details style="margin-top:8px"><summary>📜 Transaction history (${d.ledger.length})</summary>${d.ledger.map(l => `<div class="nx60-row"><span class="g">${LED[l.reason] || l.reason}<small>${$e(l.note)} · ${when(l.created_at)}</small></span><b style="color:${l.delta >= 0 ? '#23a55a' : '#f23f43'}">${l.delta >= 0 ? '+' : ''}${n0(l.delta)}</b></div>`).join('') || '<p class="note">Nothing yet</p>'}</details></div>
      ${isO || me ? '' : `<div class="nx60-card"><h4>⚖️ Actions</h4><div class="nx60-btns">
        ${u.banned ? '<button class="btn" data-a="unban">✅ Unban</button>' : '<button class="btn" style="background:#da373c" data-a="ban">⛔ Ban</button>'}
        ${muted ? '<button class="btn sec" data-a="unsuspend">🔊 Unmute</button>' : '<button class="btn sec" data-a="suspend">🔇 Mute (suspend)</button>'}
        <button class="btn sec" data-a="warn">⚠️ Warn</button><button class="btn sec" data-a="reset">🔑 Reset password code</button></div></div>`}
      <div class="nx60-card"><h4>🖼️ Public posts (${d.posts.length})</h4>${d.posts.map(p => `<div class="nx60-row"><span class="g">${p.kind === 'text' ? '💬' : p.kind === 'video' ? '🎬' : p.kind === 'short' ? '📱' : '🖼️'} ${$e((p.title || p.caption || p.kind).slice(0, 80))}<small>${when(p.created_at)} · ❤️ ${p.likes} · 💬 ${p.comments}</small></span><button class="iconbtn" data-dp="${p.id}" aria-label="Delete post">🗑</button></div>`).join('') || '<p class="note">No public posts</p>'}</div>
      <div class="nx60-card"><h4>💬 Public comments (${d.comments.length})</h4>${d.comments.map(c => `<div class="nx60-row"><span class="g">${$e(c.body.slice(0, 100))}<small>${when(c.created_at)}</small></span><button class="iconbtn" data-dc="${c.id}" aria-label="Delete comment">🗑</button></div>`).join('') || '<p class="note">No public comments</p>'}</div>
      ${d.servers.length ? `<div class="nx60-card"><h4>🏠 Servers</h4>${d.servers.map(s => `<div class="nx60-row"><span class="g">${$e(s.name)}${s.owner_id === u.id ? ' <span class="nx60-tag g">OWNER</span>' : ''}</span></div>`).join('')}</div>` : ''}
      <div class="nx60-card nx60-lock"><h4>🔒 Private stuff stays private</h4><p class="sub" style="margin:0">Their DMs, calls, voice notes, password, email and backup codes are not shown here. Reports show only the message the reporter attached.</p></div>`;
    const again = () => NX60.user(id);
    const run = async (fn, okMsg) => { try { await fn(); toast(okMsg); again(); } catch (x) { toast(x.message); } };
    B.querySelector('#nx60save').onclick = () => run(() => api('/o48/user/' + id + '/edit', { body: { display_name: B.querySelector('#nx60dn').value, bio: B.querySelector('#nx60bio').value } }), 'Profile saved ✓');
    const v = B.querySelector('[data-v]'); v.onclick = () => run(() => api('/mod/verify', { body: { user_id: id, on: !u.verified } }), u.verified ? 'Tick removed' : 'Verified ✅');
    const el = B.querySelector('[data-el]'); if (el) el.onclick = () => run(() => api('/mod/role', { body: { user_id: id, role: u.role === 'elder' ? '' : 'elder' } }), u.role === 'elder' ? 'Elder removed' : 'Now an Elder 🛡️');
    B.querySelectorAll('[data-bd]').forEach(x => x.onclick = () => { const has = x.classList.contains('on'); run(() => api('/o48/user/' + id + '/badge', { body: { item: x.dataset.bd, on: !has } }), has ? 'Badge taken away' : 'Badge given 🏅'); });
    B.querySelector('#nx60pb').onclick = () => { const amt = Math.trunc(Number(B.querySelector('#nx60amt').value)); const reason = B.querySelector('#nx60rsn').value.trim(); if (!amt) return toast('Type an amount like 100 or -50'); run(() => api('/o48/user/' + id + '/pb', { body: { amount: amt, reason } }), (amt > 0 ? '+' : '') + amt + ' Parabits ✓'); };
    B.querySelectorAll('[data-a]').forEach(x => x.onclick = async () => {
      const a = x.dataset.a;
      if (a === 'reset') { try { const r = await api('/mod/reset_code', { body: { user_id: id, reason: 'Owner Dashboard' } }); await NXUI.alert(`Reset code for @${r.username}: ${r.code}\n\nGive it only to them. It works for 30 minutes.`); } catch (e2) { toast(e2.message); } return; }
      let body = { user_id: id, action: a };
      if (a === 'ban' || a === 'warn' || a === 'suspend') { const r = await NXUI.ask(a === 'warn' ? 'Warning message:' : 'Reason (they will see it):', ''); if (r == null) return; body.reason = r; }
      if (a === 'suspend') { const m = await NXUI.ask('Mute for how many minutes? (60 = 1 hour, 1440 = 1 day)', '60'); if (m == null) return; body.minutes = Number(m); }
      if (a === 'ban' && !(await NXUI.confirm('Ban @' + u.username + '?'))) return;
      run(() => api('/mod/act', { body }), 'Done ✓');
    });
    B.querySelectorAll('[data-dp],[data-dc]').forEach(x => x.onclick = async () => { const isP = !!x.dataset.dp; if (!(await NXUI.confirm(isP ? 'Delete this public post?' : 'Delete this comment?'))) return; run(() => api('/mod/remove', { body: { type: isP ? 'post' : 'comment', id: Number(x.dataset.dp || x.dataset.dc), reason: 'Owner Dashboard' } }), 'Deleted 🗑'); });
  };
  // ---- economy ----
  async function pEcon(b, scr) {
    const E = ALL.econ;
    const sec = (id, title, sub, inner) => `<div class="nx60-card" data-sec="${id}"><h4>${title}</h4>${sub ? `<p class="sub">${sub}</p>` : ''}${inner}<div class="nx60-btns"><button class="btn" data-save="${id}">Save</button><button class="btn sec" data-reset="${id}">Default</button></div></div>`;
    const num = (k, v, w) => `<input class="nx60-num" type="number" inputmode="numeric" data-k="${k}" value="${v}"${w ? ` style="width:${w}px"` : ''}>`;
    const SLOT = { ring: 'PFP animations', frame: 'Frames', bubble: 'Message effects', profile: 'Profile animations', deco: 'Decorations', effect: 'Profile effects', badge: 'Badges', theme: 'Themes', nameplate: 'Nameplates', pfx: 'PFP effects', pframe: 'Profile frames' };
    const bySlot = {}; E.items.forEach(i => (bySlot[i.slot] = bySlot[i.slot] || []).push(i));
    b.innerHTML =
      sec('ad', '📺 Ads', 'Parabits per ad and how many ads a day.', `<div class="nx60-row"><span class="g">Reward per ad<small>default ${E.ad.base.reward}</small></span>${num('reward', E.ad.reward)}</div><div class="nx60-row"><span class="g">Ads per day<small>default ${E.ad.base.cap}</small></span>${num('cap', E.ad.cap)}</div>`) +
      sec('box', '🎁 Daily Lucky Box', '🔒 Always FREE (no paid entry). Users always see these chances. Chances must add up to 100 %.', E.box.map((r, i) => `<div class="nx60-row" data-i="${i}"><span class="g">${r.emoji} ${r.kind === 'pb' ? 'Parabits' : 'Animation (if they own all: Parabits)'}</span>${num('amt', r.kind === 'pb' ? r.amt : r.fallback, 70)}<span>🪙</span>${num('w', r.w, 58)}<span>%</span></div>`).join('') + `<p class="sub" id="nx60boxsum"></p>`) +
      sec('quests', '🏆 Daily quests', '', E.quests.map(q => `<div class="nx60-row"><span class="g">${$e(q.title)}<small>default ${q.base}</small></span>${num(q.id, q.reward)}</div>`).join('')) +
      sec('gift', '🎁 Send-Parabits limits', 'Friends only, same age group (🔒 locked).', `<div class="nx60-row"><span class="g">Min per send</span>${num('min', E.gift.min)}</div><div class="nx60-row"><span class="g">Max per send</span>${num('max', E.gift.max)}</div><div class="nx60-row"><span class="g">Max per day</span>${num('day', E.gift.day)}</div>`) +
      sec('bundles', '📦 Bundles', 'Price · on sale', E.bundles.map(x => `<div class="nx60-row" data-id="${x.id}"><span class="g">${x.emoji} ${$e(x.name)}<small>default ${n0(x.base)}</small></span>${num('price', x.price)}${sw(!x.off, 'data-on="1"')}</div>`).join('')) +
      Object.keys(bySlot).map(s => sec('items', '🛒 Shop · ' + (SLOT[s] || s), 'Price · on sale (things people already own stay theirs)', bySlot[s].map(x => `<div class="nx60-row" data-id="${x.id}"><span class="g">${x.emoji} ${$e(x.name)}<small>default ${n0(x.base)}</small></span>${num('price', x.price)}${sw(!x.off, 'data-on="1"')}</div>`).join(''))).join('');
    b.querySelectorAll('.nx60-sw').forEach(x => x.onclick = () => flip(x));
    const boxSum = () => { const s = [...b.querySelectorAll('[data-sec="box"] [data-k="w"]')].reduce((a, x) => a + (Number(x.value) || 0), 0); const el = b.querySelector('#nx60boxsum'); el.textContent = 'Total: ' + s + ' %' + (s === 100 ? ' ✓' : ' (must be 100)'); el.style.color = s === 100 ? '#23a55a' : '#f23f43'; };
    b.querySelectorAll('[data-sec="box"] input').forEach(x => x.oninput = boxSum); boxSum();
    const read = card => { const id = card.dataset.sec; const g = (el, k) => Number(el.querySelector(`[data-k="${k}"]`).value);
      if (id === 'box') return [...card.querySelectorAll('[data-i]')].map(r => { const amt = g(r, 'amt'); return { w: g(r, 'w'), amt, fallback: amt }; });
      if (id === 'items' || id === 'bundles') { const v = {}; b.querySelectorAll(`[data-sec="${id}"] [data-id]`).forEach(r => { v[r.dataset.id] = { price: g(r, 'price'), off: !r.querySelector('.nx60-sw').classList.contains('on') }; }); return v; }
      const v = {}; card.querySelectorAll('[data-k]').forEach(x => v[x.dataset.k] = Number(x.value)); return v; };
    b.querySelectorAll('[data-save]').forEach(x => x.onclick = async () => { const card = x.closest('[data-sec]'); try { const r = await api('/o48/econ', { body: { section: card.dataset.sec, value: read(card) } }); ALL.econ = r.econ; toast('Saved ✓ (live for everyone)'); NX60.loadPub(true); } catch (e2) { toast(e2.message); } });
    b.querySelectorAll('[data-reset]').forEach(x => x.onclick = async () => { const s = x.dataset.reset; if (!(await NXUI.confirm('Put this back to the default?'))) return; try { const r = await api('/o48/econ/reset', { body: { section: s } }); ALL.econ = r.econ; toast('Back to default ✓'); paint(scr); } catch (e2) { toast(e2.message); } });
  }
  // ---- content ----
  async function pContent(b) {
    const a = ALL.announcement; const tx = (ALL.pub && ALL.pub.texts) || {};
    b.innerHTML = `<div class="nx60-card"><h4>📢 Announcement banner</h4><p class="sub">Shows at the top of the app for everyone.</p><textarea class="in nx60-ta" id="nx60ann" maxlength="300" placeholder="e.g. New update is live! 🎉">${$e(a && a.text || '')}</textarea><div class="nx60-btns"><button class="btn" id="nx60annp">Post banner</button><button class="btn sec" id="nx60annc">Remove banner</button></div></div>
      <div class="nx60-card"><h4>📝 App texts</h4><label class="f">Welcome text (login screen)</label><textarea class="in nx60-ta" id="nx60wel" maxlength="300">${$e(tx.welcome || '')}</textarea><label class="f">Help text (top of Nexus Help)</label><textarea class="in nx60-ta" id="nx60hlp" maxlength="600">${$e(tx.help || '')}</textarea><button class="btn full" id="nx60txs">Save texts</button></div>
      <div class="nx60-card"><h4>🧰 More tools</h4><div class="nx60-btns"><button class="btn sec" id="nx60ha">📣 House ads</button><button class="btn sec" id="nx60rp">🚩 Reports queue</button><button class="btn sec" id="nx60lg">📜 Mod log</button><button class="btn sec" id="nx60old">🧰 Classic tools (playlists, paid servers, bot subs, keys)</button></div></div>`;
    b.querySelector('#nx60annp').onclick = async () => { try { await api('/o48/announce', { body: { text: b.querySelector('#nx60ann').value } }); toast('Banner posted 📢'); ALL = await api('/o48/all'); } catch (e2) { toast(e2.message); } };
    b.querySelector('#nx60annc').onclick = async () => { try { await api('/o48/announce', { body: { text: '' } }); b.querySelector('#nx60ann').value = ''; toast('Banner removed'); ALL = await api('/o48/all'); } catch (e2) { toast(e2.message); } };
    b.querySelector('#nx60txs').onclick = async () => { try { const r = await api('/o48/texts', { body: { welcome: b.querySelector('#nx60wel').value, help: b.querySelector('#nx60hlp').value } }); ALL.pub = r.pub; toast('Texts saved ✓'); NX60.loadPub(true); } catch (e2) { toast(e2.message); } };
    b.querySelector('#nx60ha').onclick = () => { eldersPanel(); let n = 0; const iv = setInterval(() => { const h = document.querySelector('.nx46-hae'); if (h || ++n > 40) { clearInterval(iv); if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }, 150); };
    b.querySelector('#nx60rp').onclick = () => eldersPanel();
    b.querySelector('#nx60lg').onclick = () => { NX60.open('log'); };
    b.querySelector('#nx60old').onclick = () => { if (NX60.classic) NX60.classic(); };
  }
  // ---- servers ----
  let sq = '';
  async function pServers(b) {
    b.innerHTML = `<input class="in" id="nx60sq" placeholder="🔍 Search servers" value="${$e(sq)}" autocomplete="off"><div id="nx60sl"><p class="note">Loading…</p></div>`;
    const qi = b.querySelector('#nx60sq'); let tm; qi.oninput = () => { clearTimeout(tm); tm = setTimeout(() => { sq = qi.value.trim(); load(); }, 300); };
    const load = async () => { const d = await api('/o48/servers?q=' + encodeURIComponent(sq)); const l = b.querySelector('#nx60sl'); if (!l) return;
      l.innerHTML = `<p class="sub" style="color:var(--dim)">${n0(d.total)} servers</p>` + (d.servers.map(s => `<div class="nx60-card" data-s="${s.id}"><b>${$e(s.name)}</b>${s.featured ? '<span class="nx60-tag y">⭐ FEATURED</span>' : ''}${s.public ? '<span class="nx60-tag g">DISCOVERY</span>' : ''}<small style="display:block;color:var(--dim)">👑 @${$e(s.owner_username || '?')} · 👥 ${s.members} · made ${when(s.created_at)}</small>
        <div class="nx60-btns"><button class="btn sec" data-sa="rename">✏️ Rename</button><button class="btn sec" data-sa="owner">👑 Transfer</button>${s.public ? `<button class="btn sec" data-sa="feat">${s.featured ? '⭐ Unfeature' : '⭐ Feature'}</button>` : ''}<button class="btn sec" style="color:#f23f43" data-sa="del">🗑 Delete</button></div></div>`).join('') || '<p class="note">No servers</p>');
      l.querySelectorAll('[data-sa]').forEach(x => x.onclick = async () => { const card = x.closest('[data-s]'); const sid = Number(card.dataset.s); const s = d.servers.find(z => z.id === sid); const a = x.dataset.sa;
        try {
          if (a === 'rename') { const n = await NXUI.ask('New name:', s.name); if (n == null) return; await api('/o48/server/' + sid, { body: { name: n } }); toast('Renamed ✓'); }
          if (a === 'owner') { const n = await NXUI.ask('New owner username (must be a member):', ''); if (!n) return; await api('/o48/server/' + sid, { body: { owner: n } }); toast('Owner changed ✓'); }
          if (a === 'feat') { await api('/o48/server/' + sid, { body: { featured: !s.featured } }); toast(s.featured ? 'Not featured' : 'Featured on Discovery ⭐'); }
          if (a === 'del') { if (!(await NXUI.confirm(`Delete "${s.name}" for everyone? This can't be undone.`))) return; await api('/mod/remove', { body: { type: 'server', id: sid, reason: 'Owner Dashboard' } }); toast('Server deleted'); }
          load();
        } catch (e2) { toast(e2.message); } }); };
    await load();
  }
  // ---- bots ----
  async function pBots(b) {
    const bots = ALL.econ.bots;
    b.innerHTML = `<div class="nx60-card" data-sec="bots"><h4>🤖 Bots (whole app)</h4><p class="sub">Off = nobody can add it and it stops answering in every server. Price is Parabits per month.</p>${bots.map(x => `<div data-id="${x.key}" style="padding:8px 0;border-top:1px solid rgba(255,255,255,.06)"><div class="nx60-row" style="border:0"><span class="g">${x.emoji} <b>${$e(x.name)}</b><small>default ${n0(x.base)} / month</small></span><input class="nx60-num" type="number" data-k="price" value="${x.price}">${sw(!x.off, 'data-on="1"')}</div><textarea class="in nx60-ta" data-k="desc" maxlength="200" style="min-height:52px">${$e(x.desc)}</textarea></div>`).join('')}<div class="nx60-btns"><button class="btn" id="nx60bs">Save bots</button><button class="btn sec" id="nx60br">Default</button></div></div>`;
    b.querySelectorAll('.nx60-sw').forEach(x => x.onclick = () => flip(x));
    b.querySelector('#nx60bs').onclick = async () => { const v = {}; b.querySelectorAll('[data-id]').forEach(r => { v[r.dataset.id] = { price: Number(r.querySelector('[data-k=price]').value), desc: r.querySelector('[data-k=desc]').value, off: !r.querySelector('.nx60-sw').classList.contains('on') }; }); try { const r = await api('/o48/econ', { body: { section: 'bots', value: v } }); ALL.econ = r.econ; toast('Bots saved ✓'); } catch (e2) { toast(e2.message); } };
    b.querySelector('#nx60br').onclick = async () => { try { const r = await api('/o48/econ/reset', { body: { section: 'bots' } }); ALL.econ = r.econ; toast('Bots back to default'); pBots(b); } catch (e2) { toast(e2.message); } };
  }
  // ---- app settings ----
  async function pApp(b) {
    const f = ALL.flags || {}; const off = f.off || {};
    b.innerHTML = `<div class="nx60-card"><h4>⚙️ App settings</h4>
      <div class="nx60-row"><span class="g">🛠️ Maintenance mode<small>Everyone except you and Elders sees a maintenance screen</small></span>${sw(!!f.maintenance, 'data-f="maintenance"')}</div>
      <input class="in" id="nx60mm" maxlength="200" placeholder="Maintenance message (optional)" value="${$e(f.maint_msg || '')}">
      <div class="nx60-row"><span class="g">📝 New sign-ups<small>Off = nobody new can make an account</small></span>${sw(f.signups !== false, 'data-f="signups"')}</div></div>
      <div class="nx60-card"><h4>🧩 Features</h4><p class="sub">Off = hidden and locked for members (you and Elders still see it).</p>${Object.entries(ALL.features).map(([k, l]) => `<div class="nx60-row"><span class="g">${l}</span>${sw(!off[k], `data-ft="${k}"`)}</div>`).join('')}</div>
      <button class="btn full" id="nx60fs">Save settings</button>${lockCard()}`;
    b.querySelectorAll('.nx60-sw').forEach(x => x.onclick = () => flip(x));
    b.querySelector('#nx60fs').onclick = async () => { const g = s => b.querySelector(s).classList.contains('on'); const offs = {}; b.querySelectorAll('[data-ft]').forEach(x => { if (!x.classList.contains('on')) offs[x.dataset.ft] = true; });
      if (g('[data-f="maintenance"]') && !(f.maintenance) && !(await NXUI.confirm('Turn ON maintenance? Members will be locked out until you turn it off.'))) return;
      try { const r = await api('/o48/flags', { body: { maintenance: g('[data-f="maintenance"]'), maint_msg: b.querySelector('#nx60mm').value, signups: g('[data-f="signups"]'), off: offs } }); ALL.flags = r.flags; ALL.pub = r.pub; toast('Settings saved ✓'); NX60.loadPub(true); } catch (e2) { toast(e2.message); } };
  }
  // ---- mod log with undo ----
  async function pLog(b) {
    b.innerHTML = '<p class="note">Loading…</p>'; let off = 0, rows = [];
    const draw = more => { b.innerHTML = `<p class="sub" style="color:var(--dim)">Every change by you and the Elders. ↩️ Undo puts it back where possible (deleted things are gone).</p>` + rows.map(l => `<div class="nx60-card" style="padding:10px"><div class="nx60-row" style="border:0"><span class="g"><b>${l.actor_role === 'owner' ? '👑' : '🛡️'} @${$e(l.actor_name || '?')}</b> · ${$e(l.action.replace(/^o48_/, '').replace(/_/g, ' '))}${l.target_name ? ' → @' + $e(l.target_name) : ''}<small>${$e(l.detail || '')}</small><small>${when(l.created_at)}</small></span>${l.undone ? '<span class="nx60-tag">undone</span>' : l.can_undo ? `<button class="nx60-undo" data-un="${l.id}">↩️ Undo</button>` : ''}</div></div>`).join('') + (more ? '<button class="btn full sec" id="nx60lm">Load more</button>' : '');
      b.querySelectorAll('[data-un]').forEach(x => x.onclick = async () => { if (!(await NXUI.confirm('Undo this change?'))) return; try { const r = await api('/o48/undo', { body: { log_id: Number(x.dataset.un) } }); toast('Undone ✓ ' + (r.what || '')); off = 0; rows = []; load(); try { ALL = await api('/o48/all'); } catch (e) {} } catch (e2) { toast(e2.message); } });
      const lm = b.querySelector('#nx60lm'); if (lm) lm.onclick = () => { off += 100; load(); }; };
    const load = async () => { const d = await api('/o48/log?off=' + off); rows = rows.concat(d.log); draw(d.more); };
    await load();
  }
  async function pSafety(b) { b.innerHTML = lockCard() + `<div class="nx60-card"><h4>Why locked?</h4><p class="sub" style="margin:0">Most people on Nexus are kids. These rules stop adults from reaching them privately and keep money games out. They are built into the server, so no setting, Elder or bug can switch them off.</p></div>`; }
  // the old Owner Dashboard button now opens this one; the old screen stays as "Classic tools"
  const hook = () => { if (window.nxowOpen && !window.nxowOpen.nx60) { NX60.classic = window.nxowOpen; const f = function () { return NX60.open(); }; f.nx60 = 1; window.nxowOpen = f; } };
  hook(); setTimeout(hook, 1500);
})();
