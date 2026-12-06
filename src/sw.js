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
    let payload = {};
    try { payload = e.data ? e.data.json() : {}; } catch (x) {}
    const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (cs.some(c => c.visibilityState === 'visible') && payload.type !== 'call') return;
    const title = payload.title || 'Nexus';
    const body = payload.body || 'New activity on Nexus';
    return self.registration.showNotification(title, { body, icon: '/icon-192.png', badge: '/icon-192.png', tag: 'nx', renotify: true });
  })());
});
