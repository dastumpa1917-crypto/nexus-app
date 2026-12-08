// nx21.js — Part 6: real push notifications (Web Push, free). Namespace: nxwp*
(function () {
  const isApk = !!window.NexusAndroid;
  const ok = !isApk && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window && window.isSecureContext;
  window.nxwpSupported = ok;
  const u8 = b64 => { const p = '='.repeat((4 - b64.length % 4) % 4); const s = atob((b64 + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(s, c => c.charCodeAt(0)); };
  let busy = false;
  async function nxwpSubscribe(quiet) {
    if (!ok || busy || typeof S === 'undefined' || !S.token) return false;
    if (Notification.permission !== 'granted') return false;
    busy = true;
    try {
      const baseScope = window.location.origin + (window.location.pathname.endsWith('/') ? window.location.pathname : window.location.pathname.replace(/[^/]*$/, ''));
      const swUrl = new URL('sw.js', baseScope).href;
      let reg = await navigator.serviceWorker.getRegistration(baseScope);
      if (!reg) reg = await navigator.serviceWorker.register(swUrl, { scope: baseScope });
      reg = await navigator.serviceWorker.ready;
      let sub = await reg.pushManager.getSubscription();
      const { key } = await api('/wp/key');
      if (sub && sub.options && sub.options.applicationServerKey) {
        const cur = btoa(String.fromCharCode(...new Uint8Array(sub.options.applicationServerKey))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
        if (cur !== key) { await sub.unsubscribe(); sub = null; }
      }
      if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: u8(key) });
      await api('/wp/sub', { body: { endpoint: sub.endpoint } });
      localStorage.setItem('nxwp_on', '1');
      return true;
    } catch (e) { if (!quiet) toast('Could not turn on push: ' + (e && e.message || 'error'), 3000); return false; }
    finally { busy = false; }
  }
  async function nxwpOff() {
    try { const baseScope = window.location.origin + (window.location.pathname.endsWith('/') ? window.location.pathname : window.location.pathname.replace(/[^/]*$/, '')); const reg = await navigator.serviceWorker.getRegistration(baseScope); const sub = reg && await reg.pushManager.getSubscription(); if (sub) { await api('/wp/unsub', { body: { endpoint: sub.endpoint } }).catch(() => {}); await sub.unsubscribe(); } } catch (e) {}
    localStorage.setItem('nxwp_on', '0');
  }
  async function nxwpEnable() {
    if (!ok) { toast(isApk ? 'In the Nexus app, alerts work while the app is open. Use the website in Chrome for full push.' : 'This browser does not support push notifications', 3500); return; }
    let perm = Notification.permission;
    if (perm === 'denied') { toast('Notifications are blocked. Allow them in your browser settings (🔒 next to the address).', 4000); return; }
    if (perm !== 'granted') perm = await Notification.requestPermission();
    if (perm !== 'granted') { toast('Alerts are off'); return; }
    if (await nxwpSubscribe(false)) toast('🔔 Push notifications on', 1800);
  }
  window.nxwpSubscribe = nxwpSubscribe; window.nxwpEnable = nxwpEnable; window.nxwpOff = nxwpOff;
  // Auto: once logged in with permission already granted, keep this device subscribed (unless user turned it off)
  let tries = 0;
  const auto = setInterval(() => { tries++; if (tries > 30) clearInterval(auto); if (typeof S !== 'undefined' && S.me && S.token) { clearInterval(auto); if (ok && Notification.permission === 'granted' && localStorage.getItem('nxwp_on') !== '0') nxwpSubscribe(true); } }, 2000);
  // When the user grants permission anywhere in the app, subscribe
  if (ok && navigator.permissions && navigator.permissions.query) navigator.permissions.query({ name: 'notifications' }).then(st => { st.onchange = () => { if (st.state === 'granted' && localStorage.getItem('nxwp_on') !== '0') nxwpSubscribe(true); }; }).catch(() => {});
  // Settings row: "Push notifications" toggle (added under "Enable mic, camera & notifications")
  function addRow() {
    const anchor = document.querySelector('[data-x=nxperm]');
    if (!anchor || document.getElementById('nxwprow')) return;
    const on = ok && Notification.permission === 'granted' && localStorage.getItem('nxwp_on') === '1';
    const b = document.createElement('button'); b.id = 'nxwprow'; b.className = 'mitem';
    b.innerHTML = `<span style="font-size:18px">🔔</span><span class="grow">Push notifications<br><small style="color:var(--dim)">${ok ? (on ? 'On: alerts even when Nexus is closed' : 'Get alerts even when Nexus is closed') : (isApk ? 'Works on the website in Chrome. The app shows alerts while it is open.' : 'Not supported in this browser')}</small></span><b style="color:${on ? '#3ba55d' : 'var(--dim)'};font-size:13px">${on ? 'ON' : 'OFF'}</b>`;
    b.onclick = async () => { if (on) { await nxwpOff(); toast('Push notifications off'); } else await nxwpEnable(); b.remove(); addRow(); };
    anchor.parentNode.insertBefore(b, anchor.nextSibling);
  }
  window.nxwpAddRow = addRow;
  if (typeof window.settingsSheet === 'function') { const o = window.settingsSheet; window.settingsSheet = settingsSheet = function () { const r = o.apply(this, arguments); try { addRow(); } catch (e) {} return r; }; }
})();
