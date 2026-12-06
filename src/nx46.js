/* Nexus v40 (NX40G): 🎮 Mini games in chat — ❌⭕ Tic-tac-toe, 🔗 Word chain, 🧠 Quiz battle.
   🎮 button next to the message box → pick a game → a live game card in the chat (moves sync for everyone). Namespace NX40G. */
(function () {
  if (window.NX40G) return; const G = window.NX40G = { st: {}, loading: {} };
  const h = s => (typeof esc === 'function' ? esc(s) : String(s == null ? '' : s));
  const css = document.createElement('style');
  css.textContent = `.nx40g{margin-top:8px;padding:12px;border-radius:18px;background:linear-gradient(160deg,rgba(139,92,246,.22),rgba(236,72,153,.14));border:1px solid rgba(255,255,255,.16);max-width:290px;min-width:240px}
.nx40g .gh{display:flex;align-items:center;gap:6px;font-weight:800;font-size:14px;margin-bottom:8px}.nx40g .gh small{margin-left:auto;font-weight:600;opacity:.7;font-size:11px}
.nx40g .st{font-size:13px;margin:6px 0;opacity:.95}
.nx40g .ttt{display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;margin:6px 0}
.nx40g .ttt button{width:64px;height:64px;border-radius:14px;border:1px solid rgba(255,255,255,.18);background:rgba(0,0,0,.25);color:#fff;font-size:30px;font-weight:900;cursor:pointer}
.nx40g .ttt button.win{background:linear-gradient(135deg,#22c55e,#16a34a)}.nx40g .ttt button:disabled{cursor:default}
.nx40g .wl{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0}.nx40g .wl span{padding:3px 8px;border-radius:999px;background:rgba(255,255,255,.1);font-size:12px}
.nx40g .wl span.me{background:rgba(139,92,246,.45)}
.nx40g .row{display:flex;gap:6px}.nx40g input{flex:1;min-width:0;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.25);color:#fff;padding:8px 10px;font:inherit}
.nx40g .gb{border:0;border-radius:12px;padding:8px 12px;font:inherit;font-weight:800;font-size:13px;cursor:pointer;background:linear-gradient(135deg,#8B5CF6,#EC4899);color:#fff}
.nx40g .gb.sec{background:rgba(255,255,255,.12)}
.nx40g .opts{display:grid;gap:6px;margin-top:6px}.nx40g .opts button{text-align:left;border:1px solid rgba(255,255,255,.16);background:rgba(0,0,0,.22);color:#fff;border-radius:12px;padding:8px 10px;font:inherit;font-size:13px;cursor:pointer}
.nx40g .sc{font-size:12px;opacity:.9;margin-top:6px;line-height:1.5}.nx40g .rv{font-size:12px;line-height:1.5;margin-top:4px}
.nx40gp .gi{display:flex;align-items:center;gap:12px;width:100%;padding:12px;border-radius:16px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.06);color:inherit;font:inherit;text-align:left;margin-bottom:8px;cursor:pointer}
.nx40gp .gi .e{font-size:28px}.nx40gp .gi small{display:block;opacity:.7}
#cgame{font-size:19px}`;
  document.head.appendChild(css);
  const nm = (g, id) => '@' + (g.names[id] || 'player');
  const meId = () => (typeof S !== 'undefined' && S.me ? S.me.id : 0);
  function card(g) {
    const me = meId(); const over = g.status !== 'open';
    if (g.kind === 'ttt') {
      const mine = g.x === me ? 1 : g.o === me ? 2 : 0;
      let st = over ? (g.draw ? '🤝 Draw!' : `🏆 ${nm(g, g.winner)} wins!`) : !g.o ? (g.x === me ? 'Waiting for someone to tap a square…' : 'Tap a square to join as ⭕') : g.turn === me ? '👉 Your turn' : `${nm(g, g.turn)}'s turn`;
      if (g.status === 'ended') st = 'Game ended';
      const cells = g.board.map((v, i) => `<button data-gm="${i}" class="${g.line && g.line.includes(i) ? 'win' : ''}" ${over || v || (g.o && g.turn !== me) || (!mine && g.o) ? 'disabled' : ''}>${v === 1 ? '❌' : v === 2 ? '⭕' : ''}</button>`).join('');
      return `<div class="gh">❌⭕ Tic-tac-toe <small>${nm(g, g.x)} ❌ vs ${g.o ? nm(g, g.o) + ' ⭕' : '…'}</small></div><div class="ttt">${cells}</div><div class="st">${h(st)}</div>${!over && (mine || g.by === me) ? '<button class="gb sec" data-gend>End</button>' : ''}`;
    }
    if (g.kind === 'chain') {
      const sc = Object.entries(g.score || {}).sort((a, b) => b[1] - a[1]).map(([u, p]) => `${nm(g, +u)} ${p}`).join(' · ');
      const top = Object.entries(g.score || {}).sort((a, b) => b[1] - a[1])[0];
      return `<div class="gh">🔗 Word chain <small>${g.n}/${g.max} words</small></div><div class="wl">${g.words.map(w => `<span class="${w.u === me ? 'me' : ''}">${h(w.w)}</span>`).join('') || '<span>Start with any word!</span>'}</div>
        ${over ? `<div class="st">🏁 Done!${top ? ' 🏆 ' + h(nm(g, +top[0])) + ' wins' : ''}</div>` : `<div class="st">${g.next ? 'Next word starts with <b>' + h(g.next.toUpperCase()) + '</b>' : 'Say any word'}${g.last_user === me && g.players.length > 1 ? ' · wait for a friend' : ''}</div><div class="row"><input data-gw placeholder="${g.next ? h(g.next.toUpperCase()) + '…' : 'a word'}" maxlength="20" autocomplete="off"><button class="gb" data-gws>Go</button></div>`}
        ${sc ? `<div class="sc">⭐ ${h(sc)}</div>` : ''}`;
    }
    if (g.kind === 'quiz') {
      const sc = Object.entries(g.score || {}).sort((a, b) => b[1] - a[1]).map(([u, p]) => `${nm(g, +u)} ${p}/${g.total}${g.done[u] ? ' ✓' : ''}`).join(' · ');
      let body = '';
      if (g.q && !over) body = `<div class="st">Question ${g.q.i + 1}/${g.total}</div><b style="font-size:14px">${h(g.q.text)}</b><div class="opts">${g.q.opts.map((o, i) => `<button data-ga="${i}">${'ABCD'[i]}) ${h(o)}</button>`).join('')}</div>`;
      else if (g.review) body = `<div class="st">${over ? '🏁 Quiz over' : '✅ You finished! Waiting for others…'}</div><div class="rv">${g.review.map((r, i) => `${r.ok ? '✅' : '❌'} ${i + 1}. ${h(r.right)}`).join('<br>')}</div>`;
      else body = '<div class="st">🏁 Quiz over</div>';
      return `<div class="gh">🧠 Quiz battle <small>${g.total} questions</small></div>${body}${sc ? `<div class="sc">🏆 ${h(sc)}</div>` : ''}`;
    }
    return '';
  }
  function paintOne(id) {
    const g = G.st[id]; if (!g) return;
    document.querySelectorAll(`.nx40g[data-g40="${id}"]`).forEach(el => {
      const hv = card(g); if (el._h === hv) return; const keep = el.querySelector('[data-gw]'); const typed = keep ? keep.value : ''; const foc = keep && document.activeElement === keep;
      el._h = hv; el.innerHTML = hv; const ni = el.querySelector('[data-gw]'); if (ni && typed) ni.value = typed; if (ni && foc) ni.focus();
    });
  }
  async function load(ids) {
    ids = ids.filter(i => !G.loading[i]); if (!ids.length) return; ids.forEach(i => G.loading[i] = 1);
    try { const d = await api('/v40/g?ids=' + ids.join(',')); for (const g of d.games || []) { G.st[g.id] = g; paintOne(g.id); } } catch (e) {} finally { ids.forEach(i => delete G.loading[i]); }
  }
  G.load = load;
  async function act(id, path, body) {
    try { const d = await api('/v40/g/' + id + '/' + path, { body }); G.st[id] = d.game; paintOne(id); if (d.note) toast(d.note); if (path === 'answer') toast(d.right ? '✅ Right!' : '❌ It was: ' + d.answer); return d; } catch (e) { toast(e.message); }
  }
  // put a card under every game message
  function hydrate() {
    if (typeof S === 'undefined' || !S.chat) return; const box = document.getElementById('msgs'); if (!box) return; const need = [];
    box.querySelectorAll('.msg[data-mid]').forEach(el => {
      if (el.querySelector('.nx40g')) return; const m = (S.chat.msgs || []).find(x => String(x.id) === el.dataset.mid); if (!m || !m.meta || m.meta.indexOf('g40') < 0) return;
      let mt = {}; try { mt = JSON.parse(m.meta); } catch (e) {} if (!mt.g40) return;
      const c = document.createElement('div'); c.className = 'nx40g'; c.dataset.g40 = mt.g40.id; c.innerHTML = '<div class="st">Loading game…</div>';
      const host = el.querySelector('.bubble, .txt, .body') ? (el.querySelector('.bubble, .txt, .body').parentElement) : el; host.appendChild(c);
      if (G.st[mt.g40.id]) { c._h = ''; paintOne(mt.g40.id); } else need.push(mt.g40.id);
    });
    if (need.length) load([...new Set(need)]);
  }
  let ht = 0; new MutationObserver(() => { if (ht) return; ht = requestAnimationFrame(() => { ht = 0; try { hydrate(); addBtn(); } catch (e) {} }); }).observe(document.body, { childList: true, subtree: true });
  document.addEventListener('click', e => {
    const card = e.target.closest && e.target.closest('.nx40g'); if (!card) return; const id = +card.dataset.g40; const b = e.target.closest('button'); if (!b) return; e.stopPropagation();
    if (b.dataset.gm != null) act(id, 'move', { i: +b.dataset.gm });
    else if (b.dataset.ga != null) act(id, 'answer', { i: G.st[id].q.i, a: +b.dataset.ga });
    else if (b.dataset.gws != null) { const i = card.querySelector('[data-gw]'); const w = (i.value || '').trim(); if (!w) return; act(id, 'word', { w }).then(d => { if (d) { const ni = card.querySelector('[data-gw]'); if (ni) { ni.value = ''; ni.focus(); } } }); }
    else if (b.dataset.gend != null) act(id, 'end', {});
  }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches && e.target.matches('.nx40g [data-gw]')) { e.preventDefault(); e.stopPropagation(); const b = e.target.closest('.nx40g').querySelector('[data-gws]'); if (b) b.click(); } }, true);
  // live updates
  if (typeof onEvent === 'function') {
    const o = onEvent;
    const nw = function (ev, d) { if (ev === 'g40') { try { if (d && d.id && document.querySelector(`.nx40g[data-g40="${d.id}"]`)) load([d.id]); } catch (e) {} return; } return o.apply(this, arguments); };
    try { onEvent = nw; } catch (e) {} window.onEvent = nw;
  }
  // 🎮 button in the composer
  function addBtn() {
    const comp = document.getElementById('comp'); if (!comp || comp.querySelector('#cgame') || typeof S === 'undefined' || !S.chat) return;
    if (S.chat.chan && (S.chat.chan.type === 'voice')) return;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'cbtn'; b.id = 'cgame'; b.setAttribute('aria-label', 'Play a game'); b.textContent = '🎮';
    b.onclick = e => { e.preventDefault(); picker(); }; const img = comp.querySelector('#cimg'); if (img) img.after(b); else comp.prepend(b);
  }
  function picker() {
    const cid = S.chat && S.chat.id; if (!cid) return;
    const v = sheet(`<div class="nx40gp"><h2>🎮 Play a game</h2><p class="sub">Everyone in this chat can see and play.</p>
      <button class="gi" data-k="ttt"><span class="e">❌⭕</span><span><b>Tic-tac-toe</b><small>${S.chat.conv && S.chat.conv.type === 'dm' ? 'You vs your friend' : 'First to tap joins as ⭕'}</small></span></button>
      <button class="gi" data-k="chain"><span class="e">🔗</span><span><b>Word chain</b><small>Next word starts with the last letter</small></span></button>
      <button class="gi" data-k="quiz"><span class="e">🧠</span><span><b>Quiz battle</b><small>5 questions, top score wins</small></span></button></div>`);
    v.querySelectorAll('[data-k]').forEach(b => b.onclick = async () => { v.close(); try { const d = await api('/v40/g/new', { body: { kind: b.dataset.k, conv_id: cid } }); G.st[d.game.id] = d.game; try { await loadMessages(false); } catch (e) {} } catch (x) { toast(x.message); } });
  }
  G.picker = picker;
})();
