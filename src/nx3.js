/* Nexus v2.4 — account recovery (all names start with rc; do not reuse app.js names) */
(function () {
  const st = document.createElement('style');
  st.textContent = `
  .rc-forgot{background:none;border:0;color:var(--accent,#a78bfa);font:inherit;font-size:13px;font-weight:700;padding:8px 2px 0;cursor:pointer;display:block;margin-left:auto}
  .rc-forgot.rc-big{display:block;width:100%;margin:12px 0 0;padding:12px;border-radius:14px;background:linear-gradient(135deg,rgba(168,85,247,.18),rgba(236,72,153,.18));border:1px solid rgba(168,85,247,.45);color:#fff;font-size:15px;text-align:center;animation:rcPop .35s ease}
  @keyframes rcPop{0%{transform:scale(.94);opacity:0}100%{transform:none;opacity:1}}
  .rc-steps{display:flex;gap:6px;margin:4px 0 14px}.rc-steps i{flex:1;height:4px;border-radius:4px;background:rgba(255,255,255,.12)}.rc-steps i.on{background:linear-gradient(90deg,#a855f7,#ec4899)}
  .rc-code{font:700 22px/1.2 'Space Grotesk',monospace;letter-spacing:6px;text-align:center;text-transform:uppercase}
  .rc-ways{margin:6px 0 12px;padding:0;list-style:none}.rc-ways li{display:flex;gap:10px;align-items:flex-start;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.07);font-size:14px;color:var(--dim,#bbb)}.rc-ways li b{color:var(--text,#fff)}.rc-ways li span:first-child{font-size:18px}
  .rc-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}.rc-grid div{font:700 16px 'Space Grotesk',monospace;letter-spacing:1px;text-align:center;padding:10px 4px;border-radius:12px;background:rgba(255,255,255,.06);border:1px dashed rgba(168,85,247,.5)}
  .rc-badge{display:inline-block;font-size:11px;font-weight:800;padding:3px 8px;border-radius:99px;margin-left:6px;vertical-align:middle}.rc-ok{background:rgba(34,197,94,.18);color:#4ade80}.rc-warn{background:rgba(245,158,11,.18);color:#fbbf24}.rc-soon{background:rgba(148,163,184,.18);color:#cbd5e1}
  .rc-big-code{font:800 40px/1 'Space Grotesk',monospace;letter-spacing:8px;text-align:center;margin:14px 0;background:linear-gradient(90deg,#a855f7,#ec4899);-webkit-background-clip:text;background-clip:text;color:transparent}
  .rc-row{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap}`;
  document.head.appendChild(st);
})();
const rcEye = id => `<button type="button" class="eye" data-eye="${id}" aria-label="Show password">👁️</button>`;
function rcWireEyes(w) { w.querySelectorAll('[data-eye]').forEach(b => b.onclick = () => { const i = $('#' + b.dataset.eye, w); const s = i.type === 'password'; i.type = s ? 'text' : 'password'; b.textContent = s ? '🙈' : '👁️'; }); }

// shown under the login button after 2 wrong tries
function rcOnLoginFail(un) {
  const b = $('#rcforgot'); if (!b) return;
  b.classList.add('rc-big'); b.textContent = '🔑 Forgot password? Reset it here';
}

function rcForgotSheet(prefill) {
  let ident = String(prefill || '').trim().replace(/^@/, ''); let emailOn = false; let ticket = '', who = '';
  const w = sheet('<div id="rcbody"></div>');
  const body = $('#rcbody', w);
  const steps = n => `<div class="rc-steps">${[1, 2, 3].map(i => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</div>`;
  const step1 = () => {
    body.innerHTML = `${steps(1)}<h2>Forgot password? 🔑</h2><p class="sub">No stress. Type your username (or the recovery email you added).</p>
      <form id="rcf1"><label class="f" for="rcid">Username or email</label><input class="in" id="rcid" autocapitalize="none" autocomplete="username" placeholder="username or name@gmail.com" value="${esc(ident)}">
      <div class="err" id="rcerr"></div><button class="btn full" id="rcgo1">Next</button></form>`;
    const f = $('#rcf1', w); const i = $('#rcid', w); if (!ident) i.focus();
    f.onsubmit = async e => {
      e.preventDefault(); ident = i.value.trim().replace(/^@/, ''); if (!ident) return $('#rcerr', w).textContent = 'Type your username or email';
      const b = $('#rcgo1', w); b.disabled = true; b.textContent = 'Checking…';
      try { const d = await api('/recover/start', { body: { ident } }); emailOn = !!d.email_on; step2(); } catch (x) { $('#rcerr', w).textContent = x.message; b.disabled = false; b.textContent = 'Next'; }
    };
  };
  const step2 = () => {
    body.innerHTML = `${steps(2)}<h2>Type your code</h2><p class="sub">For <b>${esc(ident)}</b>. Use any ONE of these:</p>
      <ul class="rc-ways">
        ${emailOn ? `<li><span>📧</span><span><b>Email code</b> — if you added a recovery email, we sent a 6-digit code. Check Spam too. Works 10 min.</span></li>` : `<li><span>📧</span><span><b>Email codes</b> — coming soon <span class="rc-badge rc-soon">soon</span></span></li>`}
        <li><span>🧾</span><span><b>Backup code</b> — one of the 8 codes you saved (like <b>AB2C-DE3F</b>). Each works once.</span></li>
        <li><span>🛡️</span><span><b>Code from an Elder</b> — ask the Nexus Owner or an Elder you know. They can give you a 6-digit code.</span></li>
      </ul>
      <form id="rcf2"><input class="in rc-code" id="rccode" inputmode="text" autocomplete="one-time-code" maxlength="12" placeholder="CODE">
      <div class="err" id="rcerr"></div><button class="btn full" id="rcgo2">Check code</button></form>
      <button class="rc-forgot" id="rcback" style="margin:10px auto 0">← Change username</button>`;
    $('#rccode', w).focus();
    $('#rcback', w).onclick = step1;
    $('#rcf2', w).onsubmit = async e => {
      e.preventDefault(); const code = $('#rccode', w).value.trim(); if (!code) return $('#rcerr', w).textContent = 'Type the code';
      const b = $('#rcgo2', w); b.disabled = true; b.textContent = 'Checking…';
      try { const d = await api('/recover/check', { body: { ident, code } }); ticket = d.ticket; who = d.username; step3(); }
      catch (x) { $('#rcerr', w).textContent = x.message; b.disabled = false; b.textContent = 'Check code'; }
    };
  };
  const step3 = () => {
    body.innerHTML = `${steps(3)}<h2>New password ✨</h2><p class="sub">Code OK ✅ Now make a new password for <b>@${esc(who)}</b>.</p>
      <form id="rcf3"><label class="f" for="rcnp">New password (min 6)</label><div class="pwrap"><input class="in" type="password" id="rcnp" autocomplete="new-password">${rcEye('rcnp')}</div>
      <label class="f" for="rcnp2">Repeat new password</label><div class="pwrap"><input class="in" type="password" id="rcnp2" autocomplete="new-password">${rcEye('rcnp2')}</div>
      <div class="err" id="rcerr"></div><button class="btn full" id="rcgo3">Save & log in</button></form><p class="sub">All other phones get logged out.</p>`;
    rcWireEyes(w); $('#rcnp', w).focus();
    $('#rcf3', w).onsubmit = async e => {
      e.preventDefault(); const np = $('#rcnp', w).value; const er = $('#rcerr', w);
      if (np.length < 6) return er.textContent = 'Password must be at least 6 characters';
      if (np !== $('#rcnp2', w).value) return er.textContent = 'Passwords do not match';
      const b = $('#rcgo3', w); b.disabled = true; b.textContent = 'Saving…';
      try { const d = await api('/recover/reset', { body: { ticket, new: np } }); w.close(); S.rcFails = 0; if (S.me) { S.token = d.token; localStorage.setItem('nx_token', d.token); try { apkToken(d.token); } catch {} toast('Password changed ✅'); setTimeout(() => location.reload(), 900); } else { afterLogin(d, false); setTimeout(() => toast('Password changed ✅ You are logged in'), 300); } }
      catch (x) { er.textContent = x.message; b.disabled = false; b.textContent = 'Save & log in'; }
    };
  };
  step1();
  return w;
}

async function rcRecoverySheet() {
  let d; try { d = await api('/recovery'); } catch (x) { return toast(x.message); }
  const w = sheet('<div id="rcbody"></div>');
  const body = $('#rcbody', w);
  const draw = (codes) => {
    const em = d.email ? (d.email_verified ? '<span class="rc-badge rc-ok">✓ Verified</span>' : '<span class="rc-badge rc-warn">Not verified</span>') : '';
    body.innerHTML = `<h2>Account recovery 🛟</h2><p class="sub">If you ever forget your password, these get you back in. Set them up now.</p>
      <h4 class="mh">🧾 Backup codes <span class="rc-badge ${d.backup_left ? 'rc-ok' : 'rc-warn'}">${d.backup_made ? d.backup_left + ' of 8 left' : 'Not made'}</span></h4>
      <div class="pcard">${codes ? `<p class="sub"><b>Save these now!</b> Screenshot or write them down. You will not see them again. Each one works once.</p><div class="rc-grid" id="rcgrid">${codes.map(c => `<div>${esc(c)}</div>`).join('')}</div><div class="rc-row"><button class="btn sm" id="rccopy">📋 Copy all</button><button class="btn sm sec" id="rcdone">I saved them ✓</button></div>`
        : `<p class="sub">8 one-time codes. On the login screen tap “Forgot password?” and type one. ${d.backup_made ? 'Making new codes stops the old ones.' : ''}</p>
        <label class="f" for="rcpw1">Your current password</label><div class="pwrap"><input class="in" type="password" id="rcpw1" autocomplete="current-password">${rcEye('rcpw1')}</div>
        <div class="err" id="rcerr1"></div><button class="btn sm" id="rcmk">${d.backup_made ? '🔄 Make new codes' : '✨ Make my backup codes'}</button>`}</div>
      <h4 class="mh">📧 Recovery email ${em}</h4>
      <div class="pcard"><p class="sub">${d.email ? 'Saved: <b>' + esc(d.email) + '</b>' : 'Add your Gmail or any email.'}${d.email_sending ? '' : '<br>Email codes are <b>coming soon</b> <span class="rc-badge rc-soon">soon</span> — your email is saved and will work once they switch on.'}</p>
        <label class="f" for="rcem">Email</label><input class="in" id="rcem" type="email" inputmode="email" autocapitalize="none" placeholder="name@gmail.com" value="${esc(d.email)}">
        <label class="f" for="rcpw2">Your current password</label><div class="pwrap"><input class="in" type="password" id="rcpw2" autocomplete="current-password">${rcEye('rcpw2')}</div>
        <div class="err" id="rcerr2"></div><div class="rc-row"><button class="btn sm" id="rcems">${d.email_sending ? 'Save & send code' : 'Save email'}</button></div>
        ${d.email && !d.email_verified && d.email_sending ? `<label class="f" for="rcvc">6-digit code from the email</label><input class="in rc-code" id="rcvc" inputmode="numeric" maxlength="6" placeholder="000000"><div class="err" id="rcerr3"></div><button class="btn sm" id="rcver">Verify</button>` : ''}</div>
      <h4 class="mh">📱 Phone number <span class="rc-badge rc-soon">SMS coming soon</span></h4>
      <div class="pcard"><p class="sub">Saved for later. Nexus can't send SMS codes yet.</p>
        <input class="in" id="rcph" type="tel" inputmode="tel" placeholder="+91 98765 43210" value="${esc(d.phone)}"><div class="err" id="rcerr4"></div><button class="btn sm sec" id="rcphs">Save number</button></div>
      <p class="note">Locked out with nothing saved? Ask the Owner or an Elder for a reset code.</p><button class="btn full sec" data-close>Done</button>`;
    rcWireEyes(w);
    const mk = $('#rcmk', w); if (mk) mk.onclick = async () => { try { const r = await api('/recovery/codes', { body: { password: $('#rcpw1', w).value } }); d = r; draw(r.codes); } catch (x) { $('#rcerr1', w).textContent = x.message; } };
    const cp = $('#rccopy', w); if (cp) cp.onclick = async () => { const t = 'Nexus backup codes (@' + S.me.username + '):\n' + codes.join('\n'); try { await navigator.clipboard.writeText(t); toast('Copied 📋'); } catch { toast('Long-press to copy'); } };
    const dn = $('#rcdone', w); if (dn) dn.onclick = () => draw();
    $('#rcems', w).onclick = async () => { try { const r = await api('/recovery/email', { body: { email: $('#rcem', w).value.trim(), password: $('#rcpw2', w).value } }); d = r; draw(); toast(r.sent ? 'Code sent 📧 check your email' : (r.why || 'Email saved ✓')); } catch (x) { $('#rcerr2', w).textContent = x.message; } };
    const vb = $('#rcver', w); if (vb) vb.onclick = async () => { try { d = await api('/recovery/email/verify', { body: { code: $('#rcvc', w).value } }); draw(); toast('Email verified ✅'); } catch (x) { $('#rcerr3', w).textContent = x.message; } };
    $('#rcphs', w).onclick = async () => { try { d = await api('/recovery/phone', { body: { phone: $('#rcph', w).value } }); draw(); toast('Number saved ✓'); } catch (x) { $('#rcerr4', w).textContent = x.message; } };
  };
  draw();
}

// Elders Panel → user → "Password reset code"
function rcElderCode(u) {
  const w = sheet(`<h2>🔑 Reset code for @${esc(u.username)}</h2><p class="sub">Only do this if you are SURE it is really them (they told you in person, or on a call). The code lets them set a new password.</p>
    <label class="f" for="rcrs">How did they prove it's them?</label><input class="in" id="rcrs" maxlength="200" placeholder="e.g. asked me in class"><div class="err" id="rcer"></div>
    <button class="btn full" id="rcmake">Make reset code</button><div id="rcout"></div>`);
  $('#rcmake', w).onclick = async () => {
    try {
      const r = await api('/mod/reset_code', { body: { user_id: u.id, reason: $('#rcrs', w).value.trim() } });
      $('#rcmake', w).remove();
      $('#rcout', w).innerHTML = `<div class="rc-big-code">${esc(r.code)}</div><p class="sub" style="text-align:center">Works once, for 30 minutes.<br>Tell them: Log in → <b>Forgot password?</b> → type <b>${esc(r.username)}</b> → type this code.</p><button class="btn full sec" data-close>Done</button>`;
    } catch (x) { $('#rcer', w).textContent = x.message; }
  };
}

// Elders Panel → Owner tab card
function rcMailCardHtml() {
  return `<h4 class="mh">📧 Email codes</h4><div class="pcard" id="rcmail"><p class="sub" id="rcmst">Checking…</p>
    <p class="sub">To send reset codes by email, add a free email-sending account (resend.com or brevo.com — an adult has to sign up). Until then people use backup codes or a code from an Elder.</p>
    <select class="in" id="rcmp"><option value="">Off</option><option value="resend">Resend</option><option value="brevo">Brevo</option></select>
    <input class="in" id="rcmf" placeholder="Sender email (verified in that account)" autocapitalize="none" style="margin-top:8px">
    <input class="in" id="rcmk" type="password" placeholder="API key" autocomplete="off" style="margin-top:8px">
    <input class="in" id="rcmt" placeholder="Send a test to (your email)" autocapitalize="none" style="margin-top:8px">
    <div class="err" id="rcmerr"></div><button class="btn sm" id="rcmsave">Save</button></div>`;
}
async function rcWireMail(scr) {
  const box = $('#rcmail', scr); if (!box) return;
  try { const r = await api('/admin/mail', { body: { read: true } }); $('#rcmst', box).innerHTML = r.on ? `✅ On — <b>${esc(r.provider)}</b> from ${esc(r.from)}` : '⚪ Off — no email account added'; if (r.on) { $('#rcmp', box).value = r.provider; $('#rcmf', box).value = r.from; } } catch (x) { $('#rcmst', box).textContent = x.message; }
  $('#rcmsave', box).onclick = async () => {
    try { const r = await api('/admin/mail', { body: { provider: $('#rcmp', box).value, from: $('#rcmf', box).value.trim(), key: $('#rcmk', box).value.trim(), test_to: $('#rcmt', box).value.trim() } });
      toast(r.test ? (r.test.ok ? 'Saved ✓ Test email sent 📧' : 'Saved, but test failed: ' + r.test.why) : 'Saved ✓'); rcWireMail(scr);
    } catch (x) { $('#rcmerr', box).textContent = x.message; }
  };
}
