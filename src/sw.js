/* Nexus service worker v3.3: PWA installability + notifications + Web Push (subpath safe). */
const SW_VERSION = 'nexus-v3.3';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== SW_VERSION).map(k => caches.delete(k)))).catch(() => {}).then(() => self.clients.claim())
));
self.addEventListener('fetch', () => {});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const id = e.notification.data && e.notification.data.id;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) { try { c.postMessage({ nx: 'notif', id }); } catch (x) {} return c.focus(); }
    return self.clients.openWindow('./');
  }));
});

self.addEventListener('push', e => {
  e.waitUntil((async () => {
    let payload = {};
    try { payload = e.data ? e.data.json() : {}; } catch (x) {}
    const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (cs.some(c => c.visibilityState === 'visible') && payload.type !== 'call') return;
    const title = payload.title || 'Nexus';
    const body = payload.body || 'New activity on Nexus';
    return self.registration.showNotification(title, { body, icon: 'icon-512.png', badge: 'icon-512.png', tag: 'nx', renotify: true });
  })());
});
