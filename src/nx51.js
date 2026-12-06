/* Nexus v40 (NX40EV): 📅 Server events — countdown, RSVP (✅ Going / 🤔 Maybe), reminders. Card in the server panel, event cards in chat. Namespace NX40EV. */
(function () {
  if (window.NX40EV) return; const V = window.NX40EV = { bySrv: {}, ev: {}, mine: [], skew: 0 };
  const h = s => (typeof esc === 'function' ? esc(s) : String(s == null ? '' : s));
  const tst = m => { try { toast(m); } catch (e) {} };
  const css = document.createElement('style');
  css.textContent = `.nx40ev-card{display:flex;align-items:center;gap:10px;margin:8px 10px;padding:10px;border-radius:16px;background:linear-gradient(135deg,rgba(245,158,11,.22),rgba(236,72,153,.14));border:1px solid rgba(255,255,255,.16);cursor:pointer;color:inherit;width:calc(100% - 20px);text-align:left;font:inherit}
.nx40ev-card .e{font-size:26px;width:44px;height:44px;border-radius:10px;background:rgba(0,0,0,.25);display:grid;place-items:center;flex:none}.nx40ev-card .tt{flex:1;min-width:0}.nx40ev-card b,.nx40ev-card small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nx40ev-card small{opacity:.8;font-size:12px}
.nx40ev-cd{font-variant-numeric:tabular-nums;font-weight:800}
.nx40ev-it{padding:12px;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);margin-bottom:10px}
.nx40ev-it .hd{display:flex;gap:10px;align-items:center}.nx40ev-it .hd .e{font-size:28px}.nx40ev-it .hd b{display:block;font-size:15px}.nx40ev-it .hd small{opacity:.75;font-size:12px}
.nx40ev-it .cdbig{margin:8px 0;font-size:20px;font-weight:900;font-variant-numeric:tabular-nums;color:#fbbf24}
.nx40ev-it .rs{display:flex;gap:6px;margin-top:8px}.nx40ev-it .rs button{flex:1;border:1px solid rgba(255,255,255,.18);border-radius:12px;padding:8px;background:rgba(0,0,0,.2);color:inherit;font:inherit;font-weight:800;font-size:13px;cursor:pointer}
.nx40ev-it .rs button.on{background:linear-gradient(135deg,#22c55e,#16a34a);border-color:transparent}.nx40ev-it .rs button.on.mb{background:linear-gradient(135deg,#f59e0b,#d97706)}
.nx40ev-it .ds{font-size:13px;opacity:.9;margin-top:6px;white-space:pre-wrap}.nx40ev-it .who{font-size:12px;opacity:.75;margin-top:6px}
.nx40ev-msg{margin-top:8px;max-width:300px;min-width:240px}
.nx40ev-f label{display:block;font-size:12px;font-weight:800;opacity:.8;margin:10px 0 4px}.nx40ev-f .emo{display:flex;gap:6px;flex-wrap:wrap}.nx40ev-f .emo button{font-size:22px;border:1px solid rgba(255,255,255,.15);border-radius:12px;background:rgba(0,0,0,.2);padding:4px 8px;cursor:pointer}.nx40ev-f .emo button.on{background:rgba(139,92,246,.5)}
.nx40ev-f input,.nx40ev-f textarea,.nx40ev-f select{width:100%;box-sizing:border-box}`;
  document.head.appendChild(css);
  const nowS = () => Date.now() + V.skew;
  function cd(at) { let ms = at - nowS(); if (ms <= 0) return ms > -2 * 3600e3 ? '🔴 LIVE now' : 'Ended'; const d = Math.floor(ms / 864e5); ms -= d * 864e5; const hh = Math.floor(ms / 3600e3); ms -= hh * 3600e3; const mm = Math.floor(ms / 60e3); const ss = Math.floor(ms / 1000) % 60;
    return 'in ' + (d ? d + 'd ' + hh + 'h ' + mm + 'm' : hh ? hh + 'h ' + mm + 'm ' + String(ss).padStart(2, '0') + 's' : mm + 'm ' + String(ss).padStart(2, '0') + 's'); }
  const when = at => new Date(at).toLocaleString(undefined, { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
  setInterval(() => document.querySelectorAll('.nx40ev-cd[data-at]').forEach(e => { e.textContent = cd(+e.dataset.at); }), 1000);
  const keep = e => { if (!e) return e; if (e.now) V.skew = e.now - Date.now(); V.ev[e.id] = e; return e; };
  function evHtml(e, can) {
    const me = (typeof S !== 'undefined' && S.me) ? S.me.id : 0; const over = e.status !== 'on';
    return `<div class="nx40ev-it" data-ev="${e.id}"><div class="hd"><span class="e">${h(e.emoji || '📅')}</span><span><b>${h(e.title)}</b><small>${h(when(e.starts_at))}${e.server ? ' · ' + h(e.server) : ''}</small></span></div>
      ${over ? '<div class="cdbig" style="color:#f87171">❌ Cancelled</div>' : `<div class="cdbig nx40ev-cd" data-at="${e.starts_at}">${cd(e.starts_at)}</div>`}
      ${e.descr ? `<div class="ds">${h(e.descr)}</div>` : ''}
      <div class="who">✅ ${e.going} going${e.maybe ? ' · 🤔 ' + e.maybe + ' maybe' : ''}${e.going_names && e.going_names.length ? ' — ' + e.going_names.map(n => '@' + h(n)).join(', ') : ''}</div>
      ${over ? '' : `<div class="rs"><button data-rs="going" class="${e.mine === 'going' ? 'on' : ''}">✅ Going</button><button data-rs="maybe" class="mb ${e.mine === 'maybe' ? 'on' : ''}">🤔 Maybe</button>${(e.by === me || can) ? '<button data-rs="cancel" style="flex:.6">✕ Cancel</button>' : ''}</div>`}</div>`;
  }
  async function rsvp(id, ans) { try { const d = ans === 'cancel' ? await api('/v40/sev/e/' + id + '/cancel', { body: {} }) : await api('/v40/sev/e/' + id + '/rsvp', { body: { ans: V.ev[id] && V.ev[id].mine === ans ? 'none' : ans } }); keep(d.event); tst(ans === 'cancel' ? 'Event cancelled' : d.event.mine === 'going' ? '✅ You\'re going! We\'ll remind you' : d.event.mine === 'maybe' ? '🤔 Marked maybe' : 'RSVP removed'); refreshAll(); } catch (e) { tst(e.message); } }
  V.rsvp = rsvp;
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.nx40ev-it [data-rs]'); if (!b) return; e.stopPropagation(); const id = +b.closest('[data-ev]').dataset.ev; if (b.dataset.rs === 'cancel') { NXUI.confirm('Cancel this event for everyone?').then(y => { if (y) rsvp(id, 'cancel'); }); } else rsvp(id, b.dataset.rs); }, true);
  // ---------- server panel card ----------
  async function loadSrv(sid) { try { const d = await api('/v40/sev/' + sid); d.events.forEach(keep); V.bySrv[sid] = { ...d, at: Date.now() }; } catch (e) { V.bySrv[sid] = { events: [], can_create: false, at: Date.now() }; } return V.bySrv[sid]; }
  function paintCard() {
    if (typeof S === 'undefined' || !S.me || S.tab !== 'chat' || S.rail === 'home') return; const sid = Number(S.rail); if (!sid) return;
    const sc = document.querySelector('#panel > .scroll'); if (!sc) return;
    let c = sc.querySelector('.nx40ev-card'); if (!c) { c = document.createElement('button'); c.type = 'button'; c.className = 'nx40ev-card'; const lt = sc.querySelector('.nx40lt-card') || sc.querySelector('.invite-card'); if (lt) lt.after(c); else sc.prepend(c); c.onclick = () => openSheet(sid); c._h = ''; }
    const d = V.bySrv[sid]; const nx = d && d.events.find(e => e.status === 'on' && e.starts_at > nowS() - 2 * 3600e3);
    const hv = nx ? `<span class="e">${h(nx.emoji || '📅')}</span><span class="tt"><b>📅 ${h(nx.title)}</b><small><span class="nx40ev-cd" data-at="${nx.starts_at}">${cd(nx.starts_at)}</span> · ✅ ${nx.going} going${d.events.length > 1 ? ' · +' + (d.events.length - 1) + ' more' : ''}</small></span>` : `<span class="e">📅</span><span class="tt"><b>📅 Events</b><small>${d && d.can_create ? 'Plan a game night, a listening party…' : 'No events yet'}</small></span>`;
    if (c._h !== hv) { c._h = hv; c.innerHTML = hv; }
    if (!d || Date.now() - d.at > 30000) { V.bySrv[sid] = d || { events: [], at: Date.now() }; V.bySrv[sid].at = Date.now(); loadSrv(sid).then(paintCard); }
  }
  let pt = 0; new MutationObserver(() => { if (pt) return; pt = requestAnimationFrame(() => { pt = 0; try { paintCard(); hydrate(); } catch (e) {} }); }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  // ---------- sheet ----------
  let sh = null, shSid = 0;
  function sheetHtml(sid) { const d = V.bySrv[sid] || { events: [] };
    return `<div class="nx40ev-s"><h2>📅 Events</h2>${d.can_create ? '<button class="btn" data-new style="width:100%;margin-bottom:12px">➕ New event</button>' : ''}${d.events.length ? d.events.map(e => evHtml(e, d.can_create)).join('') : '<p class="sub">No upcoming events.</p>'}</div>`; }
  function paintSheet() { if (!sh || !sh.isConnected) return; const b = sh.querySelector('.nx40ev-s'); if (b) { b.outerHTML = sheetHtml(shSid); bindSheet(); } }
  function bindSheet() { const n = sh.querySelector('[data-new]'); if (n) n.onclick = () => { sh.close(); newForm(shSid); }; }
  async function openSheet(sid) { shSid = sid; sh = sheet(sheetHtml(sid), () => { sh = null; }); bindSheet(); await loadSrv(sid); paintSheet(); }
  V.open = openSheet;
  function newForm(sid) {
    const srv = (S.servers || []).find(x => x.id === sid) || {}; const chans = (srv.channels || []);
    const d0 = new Date(Date.now() + 3600e3); d0.setMinutes(0, 0, 0); const pad = n => String(n).padStart(2, '0'); const loc = x => `${x.getFullYear()}-${pad(x.getMonth() + 1)}-${pad(x.getDate())}T${pad(x.getHours())}:${pad(x.getMinutes())}`;
    const E = ['📅', '🎮', '🎧', '🎉', '🏏', '📚', '🎤', '🍕', '🎬', '🏆'];
    const v = sheet(`<div class="nx40ev-f"><h2>➕ New event</h2><label>Emoji</label><div class="emo">${E.map((x, i) => `<button type="button" data-em="${x}" class="${i ? '' : 'on'}">${x}</button>`).join('')}</div>
      <label>Name</label><input class="in" id="nx40evt" maxlength="80" placeholder="e.g. Game night 🎮"><label>When</label><input class="in" id="nx40evw" type="datetime-local" value="${loc(d0)}" min="${loc(new Date())}">
      <label>Where (optional)</label><select class="in" id="nx40evc"><option value="">— anywhere in the server —</option>${chans.map(c => `<option value="${c.id}">${c.type === 'voice' ? '🔊' : '#'} ${h(c.name)}</option>`).join('')}</select>
      <label>About (optional)</label><textarea class="in" id="nx40evd" rows="3" maxlength="400" placeholder="What's happening?"></textarea>
      <button class="btn" id="nx40evgo" style="width:100%;margin-top:14px">Create event</button></div>`);
    let em = '📅'; v.querySelectorAll('[data-em]').forEach(b => b.onclick = () => { em = b.dataset.em; v.querySelectorAll('[data-em]').forEach(x => x.classList.toggle('on', x === b)); });
    v.querySelector('#nx40evgo').onclick = async () => { const title = v.querySelector('#nx40evt').value.trim(); const at = new Date(v.querySelector('#nx40evw').value).getTime(); if (!title) return tst('Give it a name'); if (!(at > 0)) return tst('Pick a time');
      try { const d = await api('/v40/sev/' + sid + '/new', { body: { title, emoji: em, starts_at: at, channel_id: +v.querySelector('#nx40evc').value || null, descr: v.querySelector('#nx40evd').value } }); keep(d.event); v.close(); tst('📅 Event created!'); await loadSrv(sid); openSheet(sid); } catch (e) { tst(e.message); } };
  }
  V.newForm = newForm;
  // ---------- event cards in chat ----------
  function hydrate() {
    if (typeof S === 'undefined' || !S.chat) return; const box = document.getElementById('msgs'); if (!box) return; const need = [];
    box.querySelectorAll('.msg[data-mid]').forEach(el => { if (el.querySelector('.nx40ev-msg')) return; const m = (S.chat.msgs || []).find(x => String(x.id) === el.dataset.mid); if (!m || !m.meta || m.meta.indexOf('"sev"') < 0) return;
      let mt = {}; try { mt = JSON.parse(m.meta); } catch (e) {} if (!mt.sev) return; const c = document.createElement('div'); c.className = 'nx40ev-msg'; c.dataset.sevid = mt.sev.id; const host = el.querySelector('.body') || el; host.appendChild(c);
      if (V.ev[mt.sev.id]) paintMsg(mt.sev.id); else need.push(mt.sev.id); });
    [...new Set(need)].forEach(id => api('/v40/sev/e/' + id).then(d => { keep(d.event); paintMsg(id); }).catch(() => {}));
  }
  function paintMsg(id) { const e = V.ev[id]; if (!e) return; document.querySelectorAll(`.nx40ev-msg[data-sevid="${id}"]`).forEach(c => { const hv = evHtml(e, false); if (c._h !== hv) { c._h = hv; c.innerHTML = hv; } }); }
  function refreshAll() { Object.keys(V.ev).forEach(paintMsg); const sid = Number(S.rail); if (sid && V.bySrv[sid]) { V.bySrv[sid].events = V.bySrv[sid].events.map(e => V.ev[e.id] || e); const c = document.querySelector('.nx40ev-card'); if (c) c._h = ''; paintCard(); } paintSheet(); }
  if (typeof onEvent === 'function') { const o = onEvent; const nw = function (ev, d) { if (ev === 'sev40') { try { api('/v40/sev/e/' + d.id).then(x => { keep(x.event); if (V.bySrv[d.server_id]) loadSrv(d.server_id).then(refreshAll); else refreshAll(); }).catch(() => {}); } catch (e) {} return; } return o.apply(this, arguments); }; try { onEvent = nw; } catch (e) {} window.onEvent = nw; }
  // my upcoming events (also triggers the server's reminders) + a heads-up toast when one I RSVP'd starts
  const told = {};
  async function mine() { if (typeof S === 'undefined' || !S.me) return; try { const d = await api('/v40/sev/mine'); V.mine = d.events.map(keep);
    for (const e of V.mine) { if (!e.mine) continue; const left = e.starts_at - nowS(); if (left <= 0 && left > -10 * 60e3 && !told[e.id + 's']) { told[e.id + 's'] = 1; tst('🔔 Starting now: ' + e.emoji + ' ' + e.title); } else if (left > 0 && left <= 15 * 60e3 && !told[e.id + 'r']) { told[e.id + 'r'] = 1; tst('⏰ ' + e.emoji + ' ' + e.title + ' starts in ' + Math.ceil(left / 60e3) + ' min'); } } refreshAll(); } catch (e) {} }
  V.mineLoad = mine; setTimeout(mine, 8000); setInterval(mine, 60000);
})();
