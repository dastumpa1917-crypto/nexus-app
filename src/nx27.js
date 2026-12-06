// Nexus v38 — 🎁 Send Parabits to a friend (NXPT). Server checks friends, age group, 1–500, 1000/day and the balance in one transaction.
(function () {
  const NXPT = window.NXPT = {};
  const css = document.createElement('style');
  css.textContent = `.nxpt-amt{font-size:34px;font-weight:900;text-align:center;width:100%;background:transparent;border:0;border-bottom:2px solid #8B5CF655;color:var(--text,#fff);padding:6px 0;outline:none}
.nxpt-q{display:flex;gap:8px;justify-content:center;margin:12px 0}.nxpt-q button{border:1px solid #ffffff22;background:#ffffff10;color:var(--text,#fff);border-radius:99px;padding:7px 14px;font-weight:800}
.nxpt-who{display:flex;align-items:center;gap:10px;margin:6px 0 12px}.nxpt-meta{text-align:center;color:var(--dim,#aaa);font-size:13px;margin-top:6px}
.nxpt-btn{display:flex;align-items:center;justify-content:center;gap:6px}.nxpt-h{display:flex;justify-content:space-between;padding:9px 2px;border-bottom:1px solid #ffffff12;font-size:14px}.nxpt-h b.p{color:#34d399}.nxpt-h b.m{color:#f87171}
.up-actions .nxpt-pbtn{background:linear-gradient(135deg,#f59e0b,#ec4899);color:#fff}`;
  document.head.appendChild(css);
  NXPT.open = async function (u) {
    if (!u || !u.id) return;
    let info = { bal: 0, sent_today: 0, min: 1, max: 500, day_cap: 1000 };
    try { info = await api('/pt/info'); } catch (x) { return toast(x.message); }
    const left = Math.max(0, info.day_cap - info.sent_today);
    const v = sheet(`<h2>🎁 Send Parabits</h2>
      <div class="nxpt-who">${avatar({ ...u, status: 'offline' }, 40, false)}<div><b>${esc(u.display_name || u.username || '')}</b>${u.username ? `<br><small style="color:var(--dim)">@${esc(u.username)}</small>` : ''}</div></div>
      <input class="nxpt-amt" id="nxptamt" type="number" inputmode="numeric" min="1" max="${info.max}" step="1" placeholder="0" aria-label="Amount">
      <div class="nxpt-q">${[10, 50, 100, 500].map(n => `<button type="button" data-q="${n}">${n}</button>`).join('')}</div>
      <div class="nxpt-meta">You have <b>${info.bal}</b> Parabits · ${left} left to send today<br>1–${info.max} per send · friends only</div>
      <div class="err" id="nxpterr"></div>
      <button class="btn full nxpt-btn" id="nxptgo" style="margin-top:12px">Send 🎁</button>
      <button class="btn full sec" id="nxpthist" style="margin-top:8px">📜 Parabits history</button>`);
    const inp = v.querySelector('#nxptamt'), err = v.querySelector('#nxpterr');
    v.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { inp.value = b.dataset.q; err.textContent = ''; });
    v.querySelector('#nxpthist').onclick = () => { v.close(); NXPT.history(); };
    v.querySelector('#nxptgo').onclick = async () => {
      const n = Number(inp.value); err.textContent = '';
      if (!Number.isInteger(n) || n < 1 || n > info.max) return err.textContent = `Enter a whole number from 1 to ${info.max}`;
      if (n > info.bal) return err.textContent = `Not enough Parabits (you have ${info.bal})`;
      if (n > left) return err.textContent = `Daily limit: ${left} left today`;
      const name = u.display_name || u.username;
      const yes = typeof nxpsConfirm === 'function' ? await nxpsConfirm(`Send ${n} Parabits to ${name}?`, `This can't be undone. You'll have ${info.bal - n} left.`, `Yes, send ${n} 🎁`, 'Cancel') : (await NXUI.confirm(`Send ${n} Parabits to ${name}?`));
      if (!yes) return;
      const btn = v.querySelector('#nxptgo'); btn.disabled = true; btn.textContent = 'Sending…';
      try { const r = await api('/pt/send', { body: { to: u.id, amount: n } }); v.close(); toast(`🎁 Sent ${n} Parabits to ${name}!`); try { if (typeof pbLoad === 'function') pbLoad(); } catch (e) {} if (typeof pbGain === 'function') { try { pbGain(-n); } catch (e) {} } }
      catch (x) { err.textContent = x.message; btn.disabled = false; btn.textContent = 'Send 🎁'; }
    };
    setTimeout(() => inp.focus(), 150);
  };
  NXPT.history = async function () {
    let d; try { d = await api('/pb/me'); } catch (x) { return toast(x.message); }
    const lab = { pt_send: '🎁 Sent', pt_recv: '🎁 Received', ad: '📺 Ad', buy: '🛍️ Bought', bundle: '📦 Bundle', gift: '🎁 Gift', gift_in: '🎁 Gift', quest: '🏆 Quest', owner_refill: '👑 Refill', grant: '✨ Grant', pt_srv_join: '🏰 Server entry', pt_srv_in: '🏰 Server entry', pt_srv_refund: '↩️ Refund', pt_srv_refund_out: '↩️ Refund' };
    sheet(`<h2>📜 Parabits history</h2><p class="sub">Balance: <b>${d.bal}</b> Parabits</p>${(d.history || []).length ? d.history.map(h => `<div class="nxpt-h"><span>${lab[h.reason] || '🪙 ' + esc(h.reason)}<br><small style="color:var(--dim)">${esc(h.note || '')} · ${ago(h.created_at)}</small></span><b class="${h.delta >= 0 ? 'p' : 'm'}">${h.delta > 0 ? '+' : ''}${h.delta}</b></div>`).join('') : '<p class="sub">Nothing yet.</p>'}`);
  };
  // 1) friend's profile: a "🎁 Send Parabits" button next to Message
  if (typeof profileSheet === 'function') {
    const orig = profileSheet;
    window.profileSheet = profileSheet = async function (uid, server) {
      const r = await orig.apply(this, arguments);
      try {
        if (uid && S.me && uid !== S.me.id) {
          const pages = document.querySelectorAll('.upage'); const pg = pages[pages.length - 1];
          const acts = pg && pg.querySelector('.up-actions');
          if (acts && acts.querySelector('[data-x=msg]') && !acts.querySelector('.nxpt-pbtn')) {
            const b = document.createElement('button'); b.className = 'btn nxpt-pbtn'; b.textContent = '🎁 Send Parabits';
            const nm = pg.querySelector('.prof-name'), un = pg.querySelector('.prof-user');
            b.onclick = () => NXPT.open({ id: uid, display_name: nm ? nm.textContent : '', username: un ? un.textContent.replace(/^@/, '') : '', avatar: '' });
            acts.appendChild(b);
          }
        }
      } catch (e) {}
      return r;
    };
  }
  // 2) in a DM: the chat menu gets "🎁 Send Parabits"
  new MutationObserver(ms => {
    for (const m of ms) for (const n of m.addedNodes) {
      if (!(n instanceof HTMLElement) || !n.classList.contains('veil')) continue;
      const prof = n.querySelector('[data-x=profile]'); if (!prof || n.querySelector('.nxpt-mi')) continue;
      try {
        if (!S.chat || !S.chat.conv || S.chat.conv.type !== 'dm') continue;
        const o = typeof other === 'function' ? other(S.chat.conv) : null; if (!o) continue;
        const b = document.createElement('button'); b.className = 'mitem nxpt-mi'; b.innerHTML = '<span style="font-size:18px">🎁</span><span class="grow">Send Parabits<br><small style="color:var(--dim)">Gift coins to your friend</small></span><span class="chev">›</span>';
        b.onclick = () => { n.remove(); NXPT.open(o); };
        prof.parentNode.insertBefore(b, prof.nextSibling);
      } catch (e) {}
    }
  }).observe(document.getElementById('app') || document.body, { childList: true });
  // notifications for transfers open the history
  if (typeof openNotif === 'function') { const o2 = openNotif; window.openNotif = openNotif = function (n) { if (n && n.type === 'pt') return NXPT.history(); return o2.apply(this, arguments); }; }
  try { if (typeof NICON === 'object') NICON.pt = '🎁'; } catch (e) {}
})();
