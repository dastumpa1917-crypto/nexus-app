// Nexus v39 — Settings → 🧾 Transaction history (read-only Parabits ins and outs). Namespace NXTX.
(function () {
  const NXTX = window.NXTX = {};
  const h = s => (typeof esc === 'function' ? esc(s) : String(s == null ? '' : s));
  const L = { ad: ['📺', 'Watched an ad'], quest: ['🏆', 'Quest reward'], buy: ['🛍️', 'Shop purchase'], gift_out: ['🎁', 'Gift sent'], gift: ['🎁', 'Gift sent (Shop)'], bundle: ['📦', 'Bundle purchase'], gift_in: ['🎁', 'Gift received'], pt_send: ['📤', 'Parabits sent'], pt_recv: ['📥', 'Parabits received'],
    bt_sub: ['🤖', 'Bot / Alex subscription'], pv_join: ['🔐', 'Joined a paid server'], pv_earn: ['💰', 'Paid server earnings'], pv_refund: ['↩️', 'Refund'], pv_refund_out: ['↩️', 'Refund paid out'], owner_refill: ['👑', 'Owner refill'], grant: ['👑', 'Granted by the Owner'], owner_grant: ['👑', 'Granted by the Owner'], taken: ['⛔', 'Taken by the Owner'], streak: ['🔥', 'Streak bonus'], daily: ['📅', 'Daily reward'] };
  const lab = r => L[r] || (/ad/.test(r) ? L.ad : /quest/.test(r) ? L.quest : /gift/.test(r) ? L.gift_in : /grant/.test(r) ? L.grant : ['🪙', r.replace(/_/g, ' ')]);
  const css = document.createElement('style'); css.textContent = `
  .nxtx-row{display:flex;align-items:center;gap:10px;padding:10px 4px;border-bottom:1px solid rgba(255,255,255,.06)}.nxtx-ic{width:36px;height:36px;border-radius:12px;background:rgba(255,255,255,.06);display:grid;place-items:center;font-size:18px;flex:none}
  .nxtx-row .tt{flex:1;min-width:0}.nxtx-row .tt b{display:block;font-size:14px}.nxtx-row .tt small{display:block;color:var(--dim,#888);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .nxtx-amt{font-weight:800;font-variant-numeric:tabular-nums}.nxtx-amt.p{color:#22c55e}.nxtx-amt.m{color:#f43f5e}.nxtx-amt.z{color:var(--dim,#888)}
  .nxtx-head{display:flex;justify-content:space-between;align-items:center;padding:6px 2px 10px;color:var(--muted,#bbb);font-size:13px}`;
  document.head.appendChild(css);
  const when = t => { const d = new Date(t); return d.toLocaleDateString([], { day: 'numeric', month: 'short', year: d.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined }) + ' · ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); };
  NXTX.open = async function () {
    const v = sheet(`<h2>🧾 Transaction history</h2><div data-b><div class="nxmu-empty">Loading…</div></div>`);
    const b = v.querySelector('[data-b]'); let items = [], more = false, since = null, bal = 0;
    const row = x => { const [ic, t] = lab(x.reason); const cls = x.delta > 0 ? 'p' : x.delta < 0 ? 'm' : 'z';
      return `<div class="nxtx-row"><span class="nxtx-ic">${ic}</span><span class="tt"><b>${h(t)}</b><small>${x.note ? h(x.note) + ' · ' : ''}${when(x.at)}</small></span><span class="nxtx-amt ${cls}">${x.delta > 0 ? '+' : x.delta < 0 ? '−' : ''}${Math.abs(x.delta)}</span></div>`; };
    const draw = () => { b.innerHTML = `<div class="nxtx-head"><span>Balance: <b style="color:var(--text)">${bal}</b> Parabits</span><span>${since ? 'Since ' + new Date(since).toLocaleDateString() : ''}</span></div>` +
      (items.length ? items.map(row).join('') : '<div class="nxmu-empty">No Parabits moves yet.</div>') +
      (more ? '<button class="btn full sec" data-more style="margin-top:10px">Show older</button>' : '') +
      '<p class="note" style="margin-top:12px">🔒 Read-only. This list can\'t be edited or deleted. It shows every Parabits move recorded in your wallet ledger.</p>';
      const m = b.querySelector('[data-more]'); if (m) m.onclick = () => load(items[items.length - 1].id); };
    const load = async before => { try { const d = await api('/pb/history' + (before ? '?before=' + before : '')); items = items.concat(d.items); more = d.more; since = d.since; bal = d.bal; draw(); } catch (e) { b.innerHTML = `<div class="nxmu-empty">😕 ${h(e.message)}</div>`; } };
    load();
  };
  if (typeof settingsSheet === 'function') {
    const o = settingsSheet;
    const nw = function () { const v = o.apply(this, arguments); try { const st = v && v.querySelector ? v : [...document.querySelectorAll('.veil')].pop(); const ref = st && (st.querySelector('[data-x=rcrec]') || st.querySelector('.mgroup .mitem')); if (ref && !st.querySelector('[data-x=nxtx]')) { const btn = document.createElement('button'); btn.className = 'mitem'; btn.dataset.x = 'nxtx'; btn.innerHTML = '<span style="font-size:18px">🧾</span><span class="grow">Transaction history<br><small style="color:var(--dim)">All your Parabits ins and outs</small></span><span class="chev">›</span>'; btn.onclick = e => { e.stopPropagation(); NXTX.open(); }; ref.insertAdjacentElement('afterend', btn); } } catch (e) {} return v; };
    try { settingsSheet = nw; } catch (e) {} window.settingsSheet = nw;
  }
})();
