// Nexus v3.3 PART 1 — Owner Dashboard (globals nxow*). Owner only; the server checks owner id+role on every /mod/ow/* call.
(function () {
  const NXOW_AGE = { u15: 'Under 15', '15': '15', '16_17': '16–17', '18p': '18+', '': '—' };
  const nxowIsOwner = () => S.me && S.me.role === 'owner';
  const nxowDate = t => t ? new Date(t).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
  const nxowSeen = t => !t ? 'never' : (Date.now() - t < 120e3 ? '🟢 online' : ago(t));
  const nxowRole = u => u.role === 'owner' ? '👑 Owner' : u.role === 'elder' ? '🛡️ Elder' : 'Member';
  window.nxowOpen = async function nxowOpen() {
    if (!nxowIsOwner()) return toast('Only the Owner can open this');
    const scr = openScreen('nxow');
    let st = null, list = [], more = false, total = 0, q = '', f = 'all', sort = 'new', off = 0, busy = false;
    const card = (n, l, c) => `<div class="nxow-st"><b style="color:${c || 'var(--text)'}">${Number(n || 0).toLocaleString('en-IN')}</b><small>${l}</small></div>`;
    const row = u => `<button class="nxow-u" data-u="${u.id}">${avatar(u, 40, false)}<span class="nxow-ut"><span class="nxow-un">${esc(u.display_name)} ${rb(u)}${u.banned ? ' <span class="nxow-tag ban">BANNED</span>' : u.susp_until ? ' <span class="nxow-tag sus">SUSP</span>' : ''}</span>
      <small>@${esc(u.username)} · ${nxowRole(u)} · ${NXOW_AGE[u.age] || '—'}</small>
      <small>Joined ${nxowDate(u.created_at)} · ${nxowSeen(u.last_seen)}${u.reports_n ? ` · <span style="color:#f23f43">🚩 ${u.reports_n}</span>` : ''}</small></span>
      <span class="nxow-coin">🪙 ${Number(u.bal || 0).toLocaleString('en-IN')}</span></button>`;
    const draw = () => {
      scr.innerHTML = `<div class="shead"><button class="back" id="nxowback" aria-label="Back">${IC.back}</button><span class="ttl"><b>👑 Owner Dashboard</b><small>Only you can see this</small></span><button class="iconbtn" id="nxowrel" aria-label="Refresh">⟳</button></div>
      <div class="nxow-body">
        <div class="nxow-grid">${st ? card(st.users, 'Total users', '#5865F2') + card(st.active_today, 'Active today', '#23a55a') + card(st.active_7d, 'Active 7 days', '#23a55a') + card(st.new_today, 'New today', '#f0b232')
          + card(st.messages, 'Messages', '') + card(st.posts, 'Posts', '') + card(st.elders, 'Elders', '#5865F2') + card(st.reports_open, 'Open reports', st.reports_open ? '#f23f43' : '')
          + card(st.new_7d, 'New 7 days', '') + card(st.messages_today, 'Messages today', '') + card(st.banned_n, 'Banned', '') + card(st.parabits_total, 'Parabits in wallets', '#f0b232') : '<p class="note">Loading stats…</p>'}</div>
        <button class="btn full" id="nxowhits" style="margin:12px 0 4px">🎵 Manage Playlists (YouTube)</button>
        <button class="btn full sec" id="nxowsongs" style="margin:4px 0 4px">🎵 Song tab: added songs (reports · hide · remove)</button>
        <div class="nxow-h">Users <small>${total ? total + ' found' : ''}</small></div>
        <input class="in" id="nxowq" placeholder="🔍 Search username or name" value="${esc(q)}" autocomplete="off">
        <div class="nxow-chips">${[['all', 'All'], ['today', 'Active today'], ['new', 'New'], ['elders', 'Elders'], ['banned', 'Banned'], ['minor', 'Under 18'], ['adult', '18+']].map(([k, l]) => `<button class="nxow-chip${f === k ? ' on' : ''}" data-f="${k}">${l}</button>`).join('')}</div>
        <div class="nxow-chips">Sort: ${[['new', 'Newest'], ['seen', 'Last seen'], ['coins', 'Parabits'], ['name', 'A–Z']].map(([k, l]) => `<button class="nxow-chip sm${sort === k ? ' on' : ''}" data-s="${k}">${l}</button>`).join('')}</div>
        <div id="nxowlist">${list.map(row).join('') || (busy ? '<p class="note">Loading…</p>' : '<p class="note">No users</p>')}</div>
        ${more ? '<button class="btn full sec" id="nxowmore">Load more</button>' : ''}
        <button class="btn full sec" id="nxowold" style="margin-top:10px">🛡️ Open Elders Panel (reports, log)</button>
      </div>`;
      scr.querySelector('#nxowback').onclick = () => { closeScreen(scr); renderTab(); };
      scr.querySelector('#nxowrel').onclick = () => { loadStats(); loadUsers(true); };
      { const sb = scr.querySelector('#nxowsongs'); if (sb) sb.onclick = () => { try { window.nxsgManage && window.nxsgManage(); } catch (e) {} }; }
      { const hb = scr.querySelector('#nxowhits'); if (hb) hb.onclick = () => { try { window.nxhitsManage && window.nxhitsManage(); } catch (e) {} }; }
      scr.querySelector('#nxowold').onclick = () => eldersPanel();
      const qi = scr.querySelector('#nxowq'); let tm;
      qi.oninput = () => { clearTimeout(tm); tm = setTimeout(() => { q = qi.value.trim(); loadUsers(true, true); }, 300); };
      scr.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { f = b.dataset.f; loadUsers(true); });
      scr.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { sort = b.dataset.s; loadUsers(true); });
      const mb = scr.querySelector('#nxowmore'); if (mb) mb.onclick = () => { off += 50; loadUsers(false); };
      scr.querySelectorAll('[data-u]').forEach(b => b.onclick = () => nxowUser(list.find(x => x.id === Number(b.dataset.u)), () => { loadStats(); loadUsers(true); }));
    };
    const keepFocus = fn => { const had = document.activeElement && document.activeElement.id === 'nxowq'; const pos = had ? document.activeElement.selectionStart : 0; fn(); if (had) { const i = scr.querySelector('#nxowq'); i.focus(); try { i.setSelectionRange(pos, pos); } catch (e) {} } };
    const loadStats = async () => { try { st = await api('/mod/ow/stats'); } catch (x) { toast(x.message); } keepFocus(draw); };
    const loadUsers = async (reset) => {
      if (reset) { off = 0; list = []; } busy = true;
      try { const d = await api(`/mod/ow/users?q=${encodeURIComponent(q)}&f=${f}&sort=${sort}&off=${off}`); list = reset ? d.users : list.concat(d.users); more = d.more; total = d.total; } catch (x) { toast(x.message); }
      busy = false; keepFocus(draw);
    };
    draw(); loadStats(); loadUsers(true);
  };
  window.nxowUser = function nxowUser(u, after) {
    if (!u) return;
    const me = u.id === S.me.id, isO = u.role === 'owner';
    const v = sheet(`<div style="display:flex;gap:12px;align-items:center">${avatar(u, 56, false)}<div style="min-width:0"><h2 style="margin:0">${esc(u.display_name)} ${rb(u)}</h2><div class="sub" style="margin:2px 0">@${esc(u.username)} · ${nxowRole(u)}</div></div></div>
      <div class="nxow-kv">
        <div><small>Joined</small><b>${nxowDate(u.created_at)}</b></div><div><small>Last seen</small><b>${nxowSeen(u.last_seen)}</b></div>
        <div><small>Age group</small><b>${NXOW_AGE[u.age] || '—'}</b></div><div><small>Parabits</small><b>🪙 ${Number(u.bal || 0).toLocaleString('en-IN')}</b></div>
        <div><small>Reports on them</small><b>${u.reports_n || 0}</b></div><div><small>Status</small><b>${u.banned ? '🔨 Banned' : u.susp_until ? '⛔ Suspended' : '✅ OK'}</b></div>
      </div>
      ${isO || me ? '<p class="note">👑 This is you, the Owner.</p>' : ''}
      <div class="mgroup">
        ${!isO ? `<button class="mitem" id="nxowel"><span style="font-size:18px">🛡️</span><span class="grow">${u.role === 'elder' ? 'Remove Elder' : 'Make Elder'}</span></button>` : ''}
        <button class="mitem" id="nxowpb"><span style="font-size:18px">🪙</span><span class="grow">Give / take Parabits</span></button>
        ${!isO ? (u.banned ? `<button class="mitem" id="nxowban" data-a="unban"><span style="font-size:18px">✅</span><span class="grow">Unban</span></button>` : `<button class="mitem danger" id="nxowban" data-a="ban"><span style="font-size:18px">🔨</span><span class="grow">Ban account</span></button>`) : ''}
        <button class="mitem" id="nxowrep"><span style="font-size:18px">🚩</span><span class="grow">View reports</span><span class="chev">›</span></button>
        ${!isO ? `<button class="mitem" id="nxowmore2"><span style="font-size:18px">⚙️</span><span class="grow">More actions (warn, suspend, reset code, tick)</span><span class="chev">›</span></button>` : ''}
        <button class="mitem" id="nxowprof"><span style="font-size:18px">👤</span><span class="grow">Open profile</span><span class="chev">›</span></button>
      </div><div class="err" id="nxowerr"></div>`);
    const er = m => { const e = v.querySelector('#nxowerr'); if (e) e.textContent = m; };
    const done = (m) => { v.close(); toast(m); after && after(); };
    const el = v.querySelector('#nxowel'); if (el) el.onclick = async () => {
      const role = u.role === 'elder' ? '' : 'elder';
      if (!(await NXUI.confirm(role ? `Make @${u.username} an Elder? They can see reports and suspend/ban normal users.` : `Remove @${u.username} from Elders?`))) return;
      try { await api('/mod/role', { body: { user_id: u.id, role } }); done(role ? 'Now an Elder 🛡️' : 'Elder removed'); } catch (x) { er(x.message); }
    };
    v.querySelector('#nxowpb').onclick = async () => {
      const a = (await NXUI.ask(`Parabits for @${u.username}\nType an amount: 500 to give, -500 to take away (max 10000)`)); if (a == null) return;
      const amount = Math.trunc(Number(a)); if (!amount) return er('Type a number like 500 or -500');
      const reason = (await NXUI.ask('Reason (they see it):', amount > 0 ? 'Gift from the Owner' : 'Removed by the Owner')); if (reason == null) return;
      try { const r = await api('/mod/pb/grant', { body: { user_id: u.id, amount, reason } }); done(`${amount > 0 ? '+' : ''}${amount} Parabits · now 🪙 ${r.bal}`); } catch (x) { er(x.message); }
    };
    const bn = v.querySelector('#nxowban'); if (bn) bn.onclick = async () => {
      const action = bn.dataset.a; let reason = '';
      if (action === 'ban') { reason = (await NXUI.ask(`Ban @${u.username}? They will not be able to log in.\nReason:`, '')); if (reason == null) return; }
      try { await api('/mod/act', { body: { user_id: u.id, action, reason } }); done(action === 'ban' ? 'Banned 🔨' : 'Unbanned ✅'); } catch (x) { er(x.message); }
    };
    v.querySelector('#nxowrep').onclick = () => { v.close(); nxowReports(u); };
    const m2 = v.querySelector('#nxowmore2'); if (m2) m2.onclick = () => { v.close(); modUserSheet(u.id, null, after); };
    v.querySelector('#nxowprof').onclick = () => { v.close(); profileSheet(u.id); };
  };
  window.nxowReports = async function nxowReports(u) {
    const v = sheet(`<h2>🚩 Reports · @${esc(u.username)}</h2><div id="nxowr"><p class="note">Loading…</p></div>`);
    try {
      const d = await api('/mod/ow/reports/' + u.id);
      const it = (r, who) => `<div class="nxow-rep"><div><b>${esc(who)}</b> <small>${ago(r.created_at)}</small> <span class="nxow-tag ${r.status === 'done' ? 'ok' : 'sus'}">${r.status === 'done' ? 'closed' : 'open'}</span></div><div>${esc(r.reason || '(no reason)')}</div>${r.action ? `<small>Action: ${esc(r.action)}${r.handled_name ? ' by @' + esc(r.handled_name) : ''}</small>` : ''}</div>`;
      v.querySelector('#nxowr').innerHTML = `<div class="nxow-h">Reports about them (${d.against.length})</div>${d.against.map(r => it(r, 'from @' + (r.reporter_name || 'deleted'))).join('') || '<p class="note">None 👍</p>'}
        <div class="nxow-h">Reports they made (${d.made.length})</div>${d.made.map(r => it(r, 'about @' + (r.target_name || 'deleted'))).join('') || '<p class="note">None</p>'}
        <p class="note">Open the Elders Panel → Reports to act on a report.</p>`;
    } catch (x) { v.querySelector('#nxowr').innerHTML = `<p class="err">${esc(x.message)}</p>`; }
  };
  // entry points: a button at the top of the Elders Panel and in Settings (Owner only)
  const nxowInject = () => {
    if (!nxowIsOwner()) return;
    const adm = document.querySelector('#admin .shead');
    if (adm && !document.getElementById('nxowbtn')) adm.insertAdjacentHTML('afterend', '<button class="btn full" id="nxowbtn" style="margin:10px 14px 0;width:calc(100% - 28px)">👑 Open Owner Dashboard</button>');
    const b = document.getElementById('nxowbtn'); if (b && !b.dataset.w) { b.dataset.w = 1; b.onclick = () => nxowOpen(); }
    const it = document.querySelector('.mitem[data-x="admin"]');
    if (it && !document.getElementById('nxowset')) {
      it.insertAdjacentHTML('beforebegin', `<button class="mitem" id="nxowset"><span style="font-size:18px">📊</span><span class="grow">Owner Dashboard<br><small style="color:var(--dim)">Users, stats, Elders, Parabits</small></span><span class="chev">›</span></button>`);
      document.getElementById('nxowset').onclick = e => { e.stopPropagation(); nxowOpen(); };
    }
  };
  new MutationObserver(() => { try { nxowInject(); } catch (e) {} }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  const css = document.createElement('style'); css.textContent = `
  #nxow{overflow-y:auto}.nxow-body{padding:10px 14px 110px}
  .nxow-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
  @media(min-width:560px){.nxow-grid{grid-template-columns:repeat(4,1fr)}}
  .nxow-st{background:var(--bg2,#16161d);border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:2px}
  .nxow-st b{font-size:22px;font-family:'Space Grotesk',sans-serif}.nxow-st small{color:var(--dim,#999);font-size:12px}
  .nxow-h{font-weight:800;margin:16px 0 8px;font-size:15px}.nxow-h small{color:var(--dim);font-weight:500;margin-left:6px}
  .nxow-chips{display:flex;gap:6px;overflow-x:auto;margin:8px 0;align-items:center;font-size:12px;color:var(--dim);scrollbar-width:none}
  .nxow-chip{flex:none;border:1px solid rgba(255,255,255,.12);background:transparent;color:var(--text,#fff);border-radius:999px;padding:6px 11px;font:inherit;font-size:13px;cursor:pointer}
  .nxow-chip.sm{padding:4px 9px;font-size:12px}.nxow-chip.on{background:#5865F2;border-color:#5865F2;color:#fff}
  .nxow-u{display:flex;gap:10px;align-items:center;width:100%;text-align:left;background:transparent;border:0;border-bottom:1px solid rgba(255,255,255,.06);padding:10px 2px;color:inherit;font:inherit;cursor:pointer}
  .nxow-ut{flex:1;min-width:0;display:flex;flex-direction:column}.nxow-ut small{color:var(--dim);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .nxow-un{font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nxow-coin{font-weight:700;color:#f0b232;font-size:13px;flex:none}
  .nxow-tag{font-size:10px;font-weight:800;border-radius:6px;padding:1px 5px;vertical-align:middle}.nxow-tag.ban{background:#f23f43;color:#fff}.nxow-tag.sus{background:#f0b232;color:#000}.nxow-tag.ok{background:#23a55a;color:#fff}
  .nxow-kv{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:14px 0}.nxow-kv div{background:var(--bg2,#16161d);border-radius:12px;padding:8px 10px;display:flex;flex-direction:column}.nxow-kv small{color:var(--dim);font-size:11px}
  .nxow-rep{border-bottom:1px solid rgba(255,255,255,.06);padding:8px 0;display:flex;flex-direction:column;gap:2px}.nxow-rep small{color:var(--dim)}`;
  document.head.appendChild(css);
})();
