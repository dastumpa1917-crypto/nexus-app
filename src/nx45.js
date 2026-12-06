/* Nexus v40 (NX40Q): ⏰ Hourly quests (were daily; Paradox 12:53 AM) that earn Parabits (chat, DM a friend, post/story, listen to songs, play a mini game).
   Lives on the Parabits → Quests screen. The server counts and pays (one claim per quest per day, max 70 P a day). Namespace NX40Q. */
(function () {
  if (window.NX40Q) return; const Q = window.NX40Q = { st: null, at: 0, acc: {}, sent: {} };
  const h = s => (typeof esc === 'function' ? esc(s) : String(s == null ? '' : s));
  const css = document.createElement('style');
  css.textContent = `.nx40q{margin:4px 0 14px}.nx40q-h{display:flex;align-items:center;gap:8px;font-weight:800;font-size:15px;margin:6px 2px 8px}.nx40q-h small{font-weight:600;opacity:.65;font-size:11px;margin-left:auto}
.nx40q-it{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);margin-bottom:8px}
.nx40q-it .ic{font-size:22px;width:30px;text-align:center}.nx40q-it .tt{flex:1;min-width:0}.nx40q-it .tt b{display:block;font-size:14px}.nx40q-it .bar{height:6px;border-radius:9px;background:rgba(255,255,255,.1);margin-top:6px;overflow:hidden}
.nx40q-it .bar i{display:block;height:100%;background:linear-gradient(90deg,#f59e0b,#facc15);border-radius:9px}.nx40q-it small{opacity:.7;font-size:12px}
.nx40q-it button{border:0;border-radius:12px;padding:8px 12px;font:inherit;font-weight:800;font-size:13px;cursor:pointer;background:linear-gradient(135deg,#f59e0b,#facc15);color:#1a1300;white-space:nowrap}
.nx40q-it button[disabled]{background:rgba(255,255,255,.1);color:inherit;opacity:.7;cursor:default}.nx40q-it.done{opacity:.6}`;
  document.head.appendChild(css);
  async function load() { try { Q.st = await api('/v40/q'); Q.at = Date.now(); } catch (e) {} return Q.st; }
  Q.load = load;
  const cd = ms => { ms = Math.max(0, ms); const m = Math.floor(ms / 60e3), sec = Math.floor(ms / 1000) % 60; return m + ':' + String(sec).padStart(2, '0'); };
  setInterval(() => { document.querySelectorAll('.nx40q-cd').forEach(e => { const left = +e.dataset.at - Date.now(); e.textContent = 'resets in ' + cd(left); if (left <= 0 && !Q.rl) { Q.rl = 1; setTimeout(() => { Q.rl = 0; Q.paint(true); }, 2500); } }); }, 1000);
  function html(st) {
    if (!st) return '<div class="nx40q"><div class="nx40q-h">⏰ Hourly quests</div><div class="pb-note">Loading…</div></div>';
    const it = q => { const pct = Math.round(q.have / q.n * 100); const ready = q.have >= q.n && !q.claimed;
      return `<div class="nx40q-it ${q.claimed ? 'done' : ''}"><span class="ic">${q.icon}</span><span class="tt"><b>${h(q.t)}</b><small>${q.have}/${q.n} · +${q.p} P</small><div class="bar"><i style="width:${pct}%"></i></div></span>${q.claimed ? '<button disabled>✓ Got it</button>' : `<button data-q40="${q.k}" ${ready ? '' : 'disabled'}>${ready ? 'Claim +' + q.p : 'Go'}</button>`}</div>`; };
    const b = st.bonus;
    return `<div class="nx40q"><div class="nx40q-h">⏰ Hourly quests <small><span class="nx40q-cd" data-at="${st.resets_at - st.now + Date.now()}">resets in ${cd(st.resets_at - st.now)}</span> · up to ${st.max} P an hour</small></div>${st.quests.map(it).join('')}
      <div class="nx40q-it ${b.claimed ? 'done' : ''}"><span class="ic">🌟</span><span class="tt"><b>Finish all 5</b><small>bonus +${b.p} P</small></span>${b.claimed ? '<button disabled>✓ Got it</button>' : `<button data-q40="bonus" ${b.ready ? '' : 'disabled'}>${b.ready ? 'Claim +' + b.p : 'Locked'}</button>`}</div></div>`;
  }
  const GO = { chat10: () => { S.tab = 'chat'; renderTab(); }, dm1: () => { S.tab = 'chat'; S.rail = 'home'; renderTab(); }, post1: () => { S.tab = 'media'; renderTab(); }, play3: () => { if (window.nxmuOpen) nxmuOpen(); }, game1: () => { S.tab = 'chat'; S.rail = 'home'; renderTab(); try { toast('Open a chat → 🎮 to play'); } catch (e) {} } };
  function paint(force) {
    const pbQ = [...document.querySelectorAll('.pbx')].find(x => /Quests/.test((x.querySelector('.ph b') || {}).textContent || '')); if (!pbQ) return;
    const sc = pbQ.querySelector('.sc'); if (!sc) return;
    let box = sc.querySelector('#nx40q'); if (!box) { box = document.createElement('div'); box.id = 'nx40q'; const hero = sc.querySelector('.pb-hero'); if (hero) hero.after(box); else sc.prepend(box); box._h = ''; }
    sc.querySelectorAll('.pb-h').forEach(x => { if (x.textContent.trim() === 'Daily quests') x.textContent = 'More rewards'; });
    const hh = html(Q.st); if (box._h !== hh) { box._h = hh; box.innerHTML = hh; }
    box.querySelectorAll('[data-q40]').forEach(b => b.onclick = async () => { const k = b.dataset.q40; const q = Q.st && Q.st.quests.find(x => x.k === k);
      if (b.disabled) return;
      if (q && q.have < q.n) { const pb = [...document.querySelectorAll('.pbx')]; pb.forEach(x => x.remove()); (GO[k] || (() => {}))(); return; }
      b.disabled = true; try { const r = await api('/v40/q/claim', { body: { k } }); Q.st = r.state; if (r.added) { try { pbGain(r.added); } catch (e) {} } try { await pbLoad(); } catch (e) {} paint(true); } catch (x) { toast(x.message); b.disabled = false; } });
    // "Go" buttons stay tappable even before the quest is done
    box.querySelectorAll('[data-q40][disabled]').forEach(b => { const q = Q.st && Q.st.quests.find(x => x.k === b.dataset.q40); if (q && q.have < q.n) b.disabled = false; });
  }
  Q.paint = async function (force) { if (force || !Q.st || Date.now() - Q.at > 10000) await load(); paint(true); };
  if (typeof pbDrawQuests === 'function') {
    const o = pbDrawQuests;
    const nw = function () { const r = o.apply(this, arguments); try { paint(); if (!Q.st || Date.now() - Q.at > 10000) load().then(() => paint(true)); } catch (e) {} return r; };
    try { pbDrawQuests = nw; } catch (e) {} window.pbDrawQuests = nw;
  }
  // 🎵 count a song after 30 s of playing (YouTube, Nexus songs, Audius, Originals)
  setInterval(() => {
    try { if (typeof S === 'undefined' || !S.me || !window.NX40AP) return; const c = NX40AP.cur(); if (!c) return;
      const playing = c.eng === 'yt' ? (window.NXYT && NXYT.st === 1) : (window.NXMU && NXMU.audio && !NXMU.audio.paused);
      if (!playing || Q.sent[c.t]) return; Q.acc[c.t] = (Q.acc[c.t] || 0) + 5;
      if (Q.acc[c.t] >= 30) { Q.sent[c.t] = 1; api('/v40/q/play', { body: { track: c.t } }).then(() => { Q.at = 0; }).catch(() => {}); } } catch (e) {}
  }, 5000);
})();
