// Nexus v3.3 PART 5 — free password recovery extras (globals nxrp*): Ask an Elder + 2 trusted friends. Backup codes = existing Account recovery (nx3).
(function () {
  // ---- forgot-password sheet: two more ways ----
  function nxrpForgotInject() {
    const f = document.getElementById('rcf2'); if (!f || document.getElementById('nxrpways')) return;
    const body = f.closest('#rcbody'); const ident = ((body && body.querySelector('.sub b')) || {}).textContent || '';
    f.insertAdjacentHTML('afterend', `<div id="nxrpways" class="nxrp-ways"><div class="nxrp-or">No code? Try these (free)</div>
      <button class="btn full sec" id="nxrptf">🤝 Ask my 2 trusted friends</button>
      <button class="btn full sec" id="nxrpel" style="margin-top:8px">🛡️ Ask an Elder to help me</button></div>`);
    document.getElementById('nxrptf').onclick = () => nxrpTfFlow(body, ident);
    document.getElementById('nxrpel').onclick = () => nxrpAskFlow(body, ident);
  }
  function nxrpAskFlow(body, ident) {
    body.innerHTML = `<h2>🛡️ Ask an Elder</h2><p class="sub">The Owner and Elders will see your request in their panel. Tell them something only you would know so they can check it's you (like your class or a friend's name). They will give you a 6-digit code <b>in person</b>.</p>
      <label class="f" for="nxrpu">Your username</label><input class="in" id="nxrpu" autocapitalize="none" value="${esc(ident)}">
      <label class="f" for="nxrpm">Message for the Elders</label><textarea class="in" id="nxrpm" maxlength="300" rows="3" placeholder="Hi, I'm Rohan from 9B, I forgot my password"></textarea>
      <div class="err" id="nxrperr"></div><button class="btn full" id="nxrpsend">Send request</button>`;
    body.querySelector('#nxrpsend').onclick = async () => {
      const b = body.querySelector('#nxrpsend'); b.disabled = true;
      try { await api('/recover/ask', { body: { ident: body.querySelector('#nxrpu').value.trim(), message: body.querySelector('#nxrpm').value.trim() } });
        body.innerHTML = `<div style="text-align:center;padding:10px 0"><div style="font-size:46px">📨</div><h2>Request sent</h2><p class="sub">When an Elder gives you a 6-digit code, open “Forgot password?” again and type it in. The code works for 30 minutes.</p><button class="btn full" data-close>OK</button></div>`; }
      catch (x) { body.querySelector('#nxrperr').textContent = x.message; b.disabled = false; }
    };
  }
  function nxrpTfFlow(body, ident) {
    body.innerHTML = `<h2>🤝 Trusted friends</h2><p class="sub">If you picked 2 trusted friends in Settings, they each get a request. When <b>both</b> approve in their app, you can set a new password here.</p>
      <label class="f" for="nxrpu2">Your username</label><input class="in" id="nxrpu2" autocapitalize="none" value="${esc(ident)}">
      <div class="err" id="nxrperr"></div><button class="btn full" id="nxrpgo">Send to my trusted friends</button>`;
    body.querySelector('#nxrpgo').onclick = async () => {
      const u = body.querySelector('#nxrpu2').value.trim(); let d;
      try { d = await api('/recover/tf/start', { body: { ident: u } }); } catch (x) { body.querySelector('#nxrperr').textContent = x.message; return; }
      const tok = d.token; let stop = false; const t0 = Date.now();
      body.innerHTML = `<div style="text-align:center"><div style="font-size:46px">⏳</div><h2>Waiting for your friends</h2><p class="sub">Tell your 2 trusted friends to open Nexus and tap <b>Approve</b>. Keep this screen open (30 min max).</p>
        <div class="nxrp-dots" id="nxrpst"><i></i><i></i></div><p class="note" id="nxrpmsg">0 of 2 approved</p><button class="btn full sec" id="nxrpcancel">Cancel</button></div>`;
      body.querySelector('#nxrpcancel').onclick = () => { stop = true; body.closest('.veil')?.close?.(); };
      const poll = async () => {
        if (stop || !body.isConnected) return;
        let s; try { s = await api('/recover/tf/status', { body: { token: tok } }); } catch (x) { setTimeout(poll, 6000); return; }
        if (s.ticket) return nxrpNewPw(body, s.ticket, s.username);
        if (s.declined || s.expired || Date.now() - t0 > 31 * 60e3) { body.innerHTML = `<div style="text-align:center"><div style="font-size:46px">${s.declined ? '🙅' : '⌛'}</div><h2>${s.declined ? 'A friend said it was not you' : 'Request expired'}</h2><p class="sub">Try again, or ask an Elder.</p><button class="btn full" data-close>OK</button></div>`; return; }
        const n = s.approved || 0; const m = body.querySelector('#nxrpmsg'); if (m) m.textContent = n + ' of 2 approved';
        body.querySelectorAll('#nxrpst i').forEach((i, k) => i.classList.toggle('on', k < n));
        setTimeout(poll, 4000);
      };
      poll();
    };
  }
  function nxrpNewPw(body, ticket, username) {
    body.innerHTML = `<h2>✅ Approved! New password</h2><p class="sub">For <b>@${esc(username || '')}</b>. Pick a new password you will remember.</p>
      <input class="in" id="nxrpnp" type="password" autocomplete="new-password" placeholder="New password (6+ characters)"><div class="err" id="nxrperr"></div><button class="btn full" id="nxrpsave">Save & log in</button>`;
    body.querySelector('#nxrpsave').onclick = async () => {
      try { const d = await api('/recover/reset', { body: { ticket, new: body.querySelector('#nxrpnp').value } }); localStorage.setItem('nx_token', d.token); toast('Password changed ✅'); setTimeout(() => location.reload(), 600); }
      catch (x) { body.querySelector('#nxrperr').textContent = x.message; }
    };
  }
  // ---- Settings: trusted friends + approve requests ----
  window.nxrpTrust = async function () {
    let d; try { d = await api('/tf/me'); } catch (x) { return toast(x.message); }
    const v = sheet(`<h2>🤝 Trusted friends</h2><div id="nxrptb"></div>`);
    const box = v.querySelector('#nxrptb');
    const draw = async () => {
      box.innerHTML = `${d.requests.length ? `<div class="nxrp-req"><b>🔑 Someone needs your help</b>${d.requests.map(r => `<div class="nxrp-rq">${avatar(r.user, 36, false)}<span class="grow"><b>${esc(r.user.display_name)}</b> is locked out<br><small>Only approve if you checked it's really them (in person or a call).${r.others_ok ? ' Their other friend already approved.' : ''}</small></span></div><div class="nxrp-act"><button class="btn sm" data-ap="${r.id}">✅ Approve</button><button class="btn sm sec" data-no="${r.id}">🙅 Not them</button></div>`).join('')}</div>` : ''}
        <p class="sub">If you forget your password, these 2 friends can approve a reset for you. Both must approve. Pick friends you trust in real life.</p>
        <div class="nxrp-cur">${d.trusted.length ? d.trusted.map(u => `<span class="nxrp-chip">${avatar(u, 24, false)} ${esc(u.display_name)}</span>`).join('') : '<span class="note">No trusted friends yet</span>'}</div>
        <button class="btn full sec" id="nxrppick">${d.trusted.length ? 'Change trusted friends' : 'Pick 2 trusted friends'}</button>
        <button class="btn full sec" id="nxrpbk" style="margin-top:8px">🧾 Backup codes (8 one-time codes)</button>`;
      box.querySelectorAll('[data-ap],[data-no]').forEach(b => b.onclick = async () => {
        const ok = !!b.dataset.ap; if (ok && !(await NXUI.confirm('Did you check it is really them? Approving helps them set a new password.'))) return;
        try { await api('/tf/approve', { body: { id: +(b.dataset.ap || b.dataset.no), ok } }); toast(ok ? 'Approved ✅' : 'Declined'); d = await api('/tf/me'); draw(); } catch (x) { toast(x.message); }
      });
      box.querySelector('#nxrpbk').onclick = () => { v.close(); if (typeof rcRecoverySheet === 'function') rcRecoverySheet(); };
      box.querySelector('#nxrppick').onclick = async () => {
        let fr; try { fr = (await api('/friends')).friends || []; } catch (x) { return toast(x.message); }
        const sel = new Set(d.trusted.map(u => u.id));
        box.innerHTML = `<p class="sub">Pick exactly 2 friends.</p><div class="nxrp-list">${fr.map(u => `<label class="nxrp-fr"><input type="checkbox" value="${u.id}" ${sel.has(u.id) ? 'checked' : ''}>${avatar(u, 32, false)}<span class="grow">${esc(u.display_name)}<br><small>@${esc(u.username)}</small></span></label>`).join('') || '<p class="note">Add some friends first.</p>'}</div>
          <label class="f" for="nxrppw">Your password (to confirm it's you)</label><input class="in" id="nxrppw" type="password" autocomplete="current-password">
          <div class="err" id="nxrperr2"></div><button class="btn full" id="nxrpsv">Save</button>${d.trusted.length ? '<button class="btn full sec" id="nxrpclr" style="margin-top:8px">Remove trusted friends</button>' : ''}`;
        box.querySelectorAll('.nxrp-fr input').forEach(c => c.onchange = () => { const on = [...box.querySelectorAll('.nxrp-fr input:checked')]; if (on.length > 2) { c.checked = false; toast('Only 2'); } });
        const save = async ids => { try { const r = await api('/tf/set', { body: { password: box.querySelector('#nxrppw').value, friend_ids: ids } }); d.trusted = r.trusted; toast(ids.length ? 'Trusted friends saved 🤝' : 'Removed'); draw(); } catch (x) { box.querySelector('#nxrperr2').textContent = x.message; } };
        box.querySelector('#nxrpsv').onclick = () => save([...box.querySelectorAll('.nxrp-fr input:checked')].map(c => +c.value));
        const clr = box.querySelector('#nxrpclr'); if (clr) clr.onclick = () => save([]);
      };
    };
    draw();
  };
  function nxrpSettings() {
    const help = document.querySelector('.mitem[data-x="help"]'); if (!help || document.getElementById('nxrpset')) return;
    help.insertAdjacentHTML('beforebegin', `<button class="mitem" id="nxrpset"><span style="font-size:18px">🤝</span><span class="grow">Trusted friends<br><small style="color:var(--dim)">Get back in if you forget your password</small></span><span class="chev">›</span></button>`);
    document.getElementById('nxrpset').onclick = e => { e.stopPropagation(); nxrpTrust(); };
  }
  if (typeof openNotif === 'function') { const o = openNotif; window.openNotif = openNotif = function (n) { if (n && n.link === 'tfreq') return nxrpTrust(); return o.apply(this, arguments); }; }
  // ---- Elders Panel: reset requests ----
  window.nxrpAsks = async function () {
    const v = sheet(`<h2>🔑 Password reset requests</h2><div id="nxrpal"><p class="note">Loading…</p></div>`);
    const load = async () => {
      let d; try { d = await api('/mod/rc/asks'); } catch (x) { v.querySelector('#nxrpal').innerHTML = `<p class="err">${esc(x.message)}</p>`; return; }
      const box = v.querySelector('#nxrpal');
      box.innerHTML = d.asks.length ? d.asks.map(a => `<div class="nxrp-ask ${a.status}"><div style="display:flex;gap:8px;align-items:center">${avatar(a.user, 34, false)}<span class="grow"><b>${esc(a.user.display_name)}</b> <small>@${esc(a.user.username)} · ${ago(a.created_at)}</small></span><span class="nxrp-st">${a.status === 'open' ? '🟠 open' : a.status === 'done' ? '✅ done' : '✖ dismissed'}</span></div>
        <div class="nxrp-msg">“${esc(a.msg)}”</div>${a.status === 'open' ? `<div class="nxrp-act"><button class="btn sm" data-code="${a.user.id}" data-ask="${a.id}">🔑 Make reset code</button><button class="btn sm sec" data-dis="${a.id}">Dismiss</button></div><div class="nxrp-code" id="nxrpc${a.id}"></div>` : `<small style="color:var(--dim)">by @${esc(a.handled_name)}</small>`}</div>`).join('')
        : '<p class="note">No requests 👍</p>';
      box.querySelectorAll('[data-code]').forEach(b => b.onclick = async () => {
        if (!(await NXUI.confirm('Only make a code if you are sure this is really them (in person or on a call). Make a code?'))) return;
        try { const r = await api('/mod/reset_code', { body: { user_id: +b.dataset.code, reason: 'Reset request #' + b.dataset.ask } });
          await api('/mod/rc/ask_done', { body: { id: +b.dataset.ask, status: 'done' } });
          v.querySelector('#nxrpc' + b.dataset.ask).innerHTML = `<div class="nxrp-big">${esc(r.code)}</div><small>Give this code to @${esc(r.username)} in person. Works 30 min, once.</small>`; b.remove();
        } catch (x) { toast(x.message); }
      });
      box.querySelectorAll('[data-dis]').forEach(b => b.onclick = async () => { try { await api('/mod/rc/ask_done', { body: { id: +b.dataset.dis, status: 'dismissed' } }); load(); } catch (x) { toast(x.message); } });
    };
    load();
  };
  let nxrpN = null, nxrpT = 0;
  function nxrpPanel() {
    const hd = document.querySelector('#admin .shead'); if (!hd || !isStaffMe() || document.getElementById('nxrpbtn')) return;
    const after = document.getElementById('nxowbtn') || hd;
    after.insertAdjacentHTML('afterend', `<button class="btn full sec" id="nxrpbtn" style="margin:8px 14px 0;width:calc(100% - 28px)">🔑 Password reset requests<span id="nxrpcnt"></span></button>`);
    document.getElementById('nxrpbtn').onclick = () => nxrpAsks();
    if (Date.now() - nxrpT > 20000) { nxrpT = Date.now(); api('/mod/rc/asks').then(d => { nxrpN = d.open; const c = document.getElementById('nxrpcnt'); if (c && d.open) c.textContent = ' (' + d.open + ')'; }).catch(() => {}); }
    else if (nxrpN) { const c = document.getElementById('nxrpcnt'); if (c) c.textContent = ' (' + nxrpN + ')'; }
  }
  new MutationObserver(() => { try { nxrpForgotInject(); nxrpSettings(); nxrpPanel(); } catch (e) {} }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  const css = document.createElement('style'); css.textContent = `
  .nxrp-ways{margin-top:14px}.nxrp-or{text-align:center;color:var(--dim);font-size:12px;margin:6px 0 8px}
  .nxrp-dots{display:flex;gap:10px;justify-content:center;margin:12px 0}.nxrp-dots i{width:18px;height:18px;border-radius:50%;background:#333;transition:.3s}.nxrp-dots i.on{background:#23a55a}
  .nxrp-req{background:rgba(240,178,50,.12);border:1px solid rgba(240,178,50,.35);border-radius:14px;padding:10px;margin-bottom:12px}
  .nxrp-rq{display:flex;gap:10px;align-items:center;margin-top:8px}.nxrp-rq small{color:var(--dim)}.nxrp-act{display:flex;gap:8px;margin-top:8px}
  .nxrp-cur{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.nxrp-chip{display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,.06);border-radius:999px;padding:4px 10px 4px 4px}
  .nxrp-list{max-height:260px;overflow-y:auto}.nxrp-fr{display:flex;gap:10px;align-items:center;padding:7px 2px;border-bottom:1px solid rgba(255,255,255,.06)}.nxrp-fr small{color:var(--dim)}
  .nxrp-ask{border-bottom:1px solid rgba(255,255,255,.07);padding:10px 0}.nxrp-ask.dismissed,.nxrp-ask.done{opacity:.6}.nxrp-msg{margin:6px 0;font-style:italic}.nxrp-st{font-size:12px}
  .nxrp-big{font:800 32px 'Space Grotesk',monospace;letter-spacing:6px;text-align:center;background:rgba(88,101,242,.15);border-radius:12px;padding:10px;margin:8px 0 4px}`;
  document.head.appendChild(css);
})();
