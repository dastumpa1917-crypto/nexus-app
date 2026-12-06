/* Nexus service worker v2.7: shows notifications + Web Push (no caching, no fetch handler). */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const id = e.notification.data && e.notification.data.id;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) { try { c.postMessage({ nx: 'notif', id }); } catch (x) {} return c.focus(); }
    return self.clients.openWindow('/');
  }));
});

// Part 6: Web Push. The push carries no data; ask the server what happened using this device's own push address.
self.addEventListener('push', e => {
  e.waitUntil((async () => {
    let n = null, unread = 0;
    try {
      const sub = await self.registration.pushManager.getSubscription();
      if (sub) { const r = await fetch('/api/wp/peek', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ endpoint: sub.endpoint }) }); const j = await r.json(); n = j.n; unread = j.unread || 0; }
    } catch (x) {}
    const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (cs.some(c => c.visibilityState === 'visible') && n && n.type !== 'call') return; // app is open: in-app alert already shows it
    const title = (n && n.title) || 'Nexus';
    const body = (n && n.body) || (unread ? `You have ${unread} new notification${unread > 1 ? 's' : ''}` : 'Something new on Nexus');
    return self.registration.showNotification(title, { body, icon: '/icon-192.png', badge: '/icon-192.png', tag: n ? 'nx-' + (n.type === 'msg' ? (n.link || 'msg') : n.id) : 'nx', renotify: true, requireInteraction: !!(n && n.type === 'call'), data: { id: n && n.id, link: n && n.link } });
  })());
});
