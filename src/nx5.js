/* Nexus v2.6 — permissions step, call permission check, Android app download, browser notifications.
   Every global here starts with nxp (an earlier build broke calls through a name clash). */
const NXP_APK = { v: '2.5', url: '/download/nexus.apk' };
const nxpIsAndroid = /Android/i.test(navigator.userAgent);
function nxpInApk() { return /NexusApp/.test(navigator.userAgent) || !!window.NexusAndroid; }
function nxpApkJson() { try { return JSON.parse(window.NexusAndroid.permissions()); } catch (e) { return null; } }
async function nxpState() {
  const st = { mic: 'prompt', cam: 'prompt', notif: 'prompt' };
  if (nxpInApk()) {
    const p = nxpApkJson();
    const ls = k => localStorage.getItem('nxp_' + k) === 'denied';
    if (p) { st.mic = p.mic ? 'granted' : (ls('mic') ? 'denied' : 'prompt'); st.cam = p.camera ? 'granted' : (ls('cam') ? 'denied' : 'prompt'); st.notif = ('notif' in p) ? (p.notif ? 'granted' : (ls('notif') ? 'denied' : 'prompt')) : 'app'; }
    return st;
  }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { st.mic = st.cam = 'unsupported'; }
  else {
    for (const [k, n] of [['mic', 'microphone'], ['cam', 'camera']]) {
      try { st[k] = (await navigator.permissions.query({ name: n })).state; }
      catch (e) { st[k] = localStorage.getItem('nxp_' + k) || 'prompt'; }
    }
  }
  st.notif = ('Notification' in window) ? (Notification.permission === 'default' ? 'prompt' : Notification.permission) : 'unsupported';
  return st;
}
function nxpChip(s) {
  const m = { granted: ['✓ On', '#3ddc84'], denied: ['✕ Blocked', '#ff6b6b'], prompt: ['Not yet', '#f5c542'], unsupported: ['Not supported here', '#9aa0a6'], app: ['Set by the app', '#9aa0a6'] }[s] || ['?', '#9aa0a6'];
  return `<span class="nxp-chip" style="color:${m[1]};border-color:${m[1]}55">${m[0]}</span>`;
}
function nxpHelpHtml() {
  if (nxpInApk()) return `<p class="sub">Blocked? Tap <b>Open Settings</b> → Permissions → allow <b>Microphone</b>, <b>Camera</b> and <b>Notifications</b>, then come back.</p>`;
  const ios = /iPhone|iPad/i.test(navigator.userAgent);
  if (ios) return `<p class="sub"><b>How to unblock (iPhone):</b> tap <b>aA</b> in the Safari address bar → Website Settings → allow Camera and Microphone. Or iPhone Settings → Safari → Camera / Microphone → Allow.</p>`;
  return `<p class="sub"><b>How to unblock:</b> tap the 🔒 or ⓘ next to the address (or ⋮ → Settings → Site settings) → <b>Permissions</b> → allow Microphone, Camera and Notifications → reload Nexus.<br>Added Nexus to your home screen? Long-press its icon → App info → Permissions.</p>`;
}
async function nxpAskMedia(kind) {
  const c = kind === 'cam' ? { video: true } : kind === 'mic' ? { audio: true } : { audio: true, video: true };
  try {
    const s = await navigator.mediaDevices.getUserMedia(c); s.getTracks().forEach(t => t.stop());
    if (c.audio) localStorage.setItem('nxp_mic', 'granted'); if (c.video) localStorage.setItem('nxp_cam', 'granted');
    return 'granted';
  } catch (e) {
    const n = (e && e.name) || '';
    if (n === 'NotAllowedError' || n === 'SecurityError' || n === 'PermissionDeniedError') { if (c.audio) localStorage.setItem('nxp_mic', 'denied'); if (c.video) localStorage.setItem('nxp_cam', 'denied'); return 'denied'; }
    if (kind === 'both') { const a = await nxpAskMedia('mic'); await nxpAskMedia('cam'); return a; }
    return n || 'error';
  }
}
async function nxpAskNotif() {
  if (nxpInApk()) { try { if (window.NexusAndroid.askPermissions) { window.NexusAndroid.askPermissions(); setTimeout(() => { const p = nxpApkJson(); if (p && 'notif' in p && !p.notif) localStorage.setItem('nxp_notif', 'denied'); }, 6000); return 'asked'; } window.NexusAndroid.openSettings(); } catch (e) {} return 'asked'; }
  if (!('Notification' in window)) return 'unsupported';
  try { const r = await Notification.requestPermission(); if (r === 'granted') nxpSwReady(); return r; } catch (e) { return 'error'; }
}
function nxpApkBtnHtml() {
  return (nxpIsAndroid && !nxpInApk()) ? `<a class="btn full sec nxp-dl" href="${NXP_APK.url}" download="Nexus-v${NXP_APK.v}.apk" style="margin-top:8px;text-decoration:none;display:block;text-align:center">📲 Get the Nexus app v${NXP_APK.v} (best for calls)</a>` : '';
}
async function nxpPermSheet(opts) {
  opts = opts || {};
  const v = sheet(`<h2>🎙️ Enable mic, camera & notifications</h2>
    <p class="sub">${esc(opts.reason || 'Nexus needs your microphone for calls and voice messages, your camera for video calls, and notifications so you see calls and messages.')}</p>
    <div class="mgroup nxp-rows"></div><div class="nxp-help"></div>
    <button class="btn full nxp-all">Enable all</button>${nxpApkBtnHtml()}
    <button class="btn full sec" data-close style="margin-top:8px">Done</button>`);
  v.classList.add('nxp-sheet');
  const rows = v.querySelector('.nxp-rows'), help = v.querySelector('.nxp-help');
  async function draw() {
    const st = await nxpState();
    const row = (k, ic, name, sub) => `<div class="mitem nxp-row" data-k="${k}"><span style="font-size:18px">${ic}</span><span class="grow">${name}<br><small style="color:var(--dim)">${sub}</small></span>${nxpChip(st[k])}${st[k] === 'granted' || st[k] === 'unsupported' || st[k] === 'app' ? '' : `<button class="btn sm nxp-one" data-k="${k}">${st[k] === 'denied' ? 'Fix' : 'Allow'}</button>`}</div>`;
    rows.innerHTML = row('mic', '🎤', 'Microphone', 'Calls & voice messages') + row('cam', '📷', 'Camera', 'Video calls & photos') + row('notif', '🔔', 'Notifications', 'See calls & messages');
    const anyDenied = ['mic', 'cam', 'notif'].some(k => st[k] === 'denied');
    help.innerHTML = anyDenied ? nxpHelpHtml() + (nxpInApk() && window.NexusAndroid && window.NexusAndroid.openSettings ? '<button class="btn full sec nxp-set">Open Settings</button>' : '') : '';
    const os = help.querySelector('.nxp-set'); if (os) os.onclick = () => { try { window.NexusAndroid.openSettings(); } catch (e) {} };
    const allOk = ['mic', 'cam', 'notif'].every(k => ['granted', 'unsupported', 'app'].includes(st[k]));
    const ab = v.querySelector('.nxp-all'); if (ab) { ab.textContent = allOk ? 'All set ✓' : 'Enable all'; ab.disabled = allOk; }
    rows.querySelectorAll('.nxp-one').forEach(b => b.onclick = async () => {
      const k = b.dataset.k; const cur = (await nxpState())[k];
      if (cur === 'denied') { help.innerHTML = nxpHelpHtml(); if (nxpInApk()) { try { window.NexusAndroid.openSettings(); } catch (e) {} } else if (k !== 'notif') { await nxpAskMedia(k); } draw(); return; }
      if (k === 'notif') await nxpAskNotif(); else await nxpAskMedia(k);
      draw();
    });
    return st;
  }
  v.querySelector('.nxp-all').onclick = async () => {
    const st = await nxpState();
    const np = st.notif === 'prompt' ? nxpAskNotif() : null; // ask inside the tap
    if (st.mic !== 'granted' || st.cam !== 'granted') await nxpAskMedia('both');
    if (np) await np;
    const after = await draw();
    if (after.mic === 'granted') toast('Mic ready ✓');
  };
  draw();
  if (nxpInApk()) { const t = setInterval(() => { if (!document.body.contains(v)) return clearInterval(t); draw(); }, 2000); }
  return v;
}
/* calls: check before starting / answering; show the sheet instead of failing silently */
if (typeof startCall === 'function') {
  const nxpStartCall0 = startCall;
  startCall = async function (user, video) {
    if (!nxpInApk()) { const st = await nxpState(); if (st.mic === 'denied' || st.mic === 'unsupported' || (video && st.cam === 'denied')) return nxpPermSheet({ reason: `To call, Nexus needs your ${video && st.cam === 'denied' ? 'camera and microphone' : 'microphone'}. It's blocked right now.` }); }
    return nxpStartCall0.apply(this, arguments);
  };
}
if (typeof acceptCall === 'function') {
  const nxpAcceptCall0 = acceptCall;
  acceptCall = async function () {
    if (!nxpInApk()) { const st = await nxpState(); if (st.mic === 'denied' || st.mic === 'unsupported') { nxpPermSheet({ reason: 'To answer calls, Nexus needs your microphone. It is blocked in this browser — unblock it below, then reload.' }); return; } }
    return nxpAcceptCall0.apply(this, arguments);
  };
}
if (typeof mediaErr === 'function') {
  const nxpMediaErr0 = mediaErr;
  mediaErr = function (e, what) {
    const n = (e && e.name) || '';
    if (n === 'NotAllowedError' || n === 'SecurityError' || n === 'PermissionDeniedError') {
      const need = what === 'cam' ? 'camera' : what === 'both' ? 'microphone and camera' : 'microphone';
      return nxpPermSheet({ reason: `Nexus can't use your ${need} — permission is off. Turn it on below.` });
    }
    return nxpMediaErr0.apply(this, arguments);
  };
}
/* the old one-time ask is replaced by a friendlier check: once a day, only when something is missing */
if (typeof maybeAskMediaPerms === 'function') {
  maybeAskMediaPerms = async function () {
    try {
      if (!S.me || nxpInApk()) return;
      const last = +localStorage.getItem('nxp_asked') || 0; if (Date.now() - last < 20 * 3600e3) return;
      const st = await nxpState();
      if (['mic', 'notif'].every(k => ['granted', 'unsupported'].includes(st[k]))) return;
      if (document.querySelector('.veil')) return setTimeout(maybeAskMediaPerms, 5000);
      localStorage.setItem('nxp_asked', String(Date.now()));
      nxpPermSheet({ reason: 'One quick step so calls and alerts work: allow your microphone, camera and notifications.' });
    } catch (e) {}
  };
}
/* browser notifications: Android Chrome only allows them through a service worker */
let nxpSwReg = null;
function nxpSwReady() {
  if (nxpInApk() || !('serviceWorker' in navigator) || !window.isSecureContext) return Promise.resolve(null);
  return navigator.serviceWorker.register('/sw.js').then(r => (nxpSwReg = r)).catch(() => null);
}
const nxpNotifMap = {};
function nxpNotify(n) {
  const opts = { body: n.body || '', icon: 'icon-192.png', badge: 'icon-192.png', tag: 'nx' + n.id, data: { id: n.id } };
  nxpNotifMap[n.id] = n;
  if (nxpSwReg && nxpSwReg.showNotification) { nxpSwReg.showNotification(n.title, opts).catch(() => {}); return; }
  try { const nn = new Notification(n.title, opts); nn.onclick = () => { window.focus(); openNotif(n); nn.close(); }; }
  catch (e) { nxpSwReady().then(r => { if (r) r.showNotification(n.title, opts).catch(() => {}); }); }
}
if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', ev => { const d = ev.data || {}; if (d.nx === 'notif' && nxpNotifMap[d.id]) { try { openNotif(nxpNotifMap[d.id]); } catch (e) {} } });
if ('Notification' in window && Notification.permission === 'granted') nxpSwReady();
/* Android browser: offer the real app */
function nxpBanner() {
  if (!nxpIsAndroid || nxpInApk() || document.querySelector('.nxp-banner')) return;
  if (Date.now() - (+localStorage.getItem('nxp_ban_x') || 0) < 3 * 86400e3) return;
  const b = document.createElement('div'); b.className = 'nxp-banner';
  b.innerHTML = `<span class="nxp-bi">📲</span><span class="grow"><b>Get the Nexus app</b><small>for calls & notifications · v${NXP_APK.v}</small></span><a class="btn sm" href="${NXP_APK.url}" download="Nexus-v${NXP_APK.v}.apk">Download</a><button class="nxp-bx" aria-label="Close">✕</button>`;
  b.querySelector('.nxp-bx').onclick = () => { localStorage.setItem('nxp_ban_x', String(Date.now())); b.remove(); };
  b.querySelector('a').addEventListener('click', () => { setTimeout(() => { try { toast('Downloading Nexus v' + NXP_APK.v + '… open it from your notifications to install'); } catch (e) {} }, 300); });
  document.body.appendChild(b);
}
(function nxpCss() {
  const s = document.createElement('style');
  s.textContent = `.nxp-chip{font-size:11px;font-weight:700;border:1px solid;border-radius:999px;padding:3px 8px;white-space:nowrap;margin-left:6px}
.nxp-row{gap:10px}.nxp-row .btn.sm{margin-left:6px}.nxp-help .sub{margin-top:10px}
.nxp-banner{position:fixed;left:10px;right:10px;top:calc(env(safe-area-inset-top,0px) + 8px);z-index:90;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:16px;background:rgba(24,22,40,.92);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(160,140,255,.35);box-shadow:0 10px 30px rgba(0,0,0,.45);color:#fff;font-size:13px}
.nxp-banner .grow{flex:1;display:flex;flex-direction:column;line-height:1.25}.nxp-banner small{color:#b9b4d6;font-size:11px}.nxp-banner .nxp-bi{font-size:22px}
.nxp-banner .btn.sm{text-decoration:none;white-space:nowrap}.nxp-bx{background:none;border:0;color:#b9b4d6;font-size:16px;padding:4px 6px;cursor:pointer}`;
  document.head.appendChild(s);
})();
setTimeout(nxpBanner, 1200);
