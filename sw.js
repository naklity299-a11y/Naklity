/* نخلتي — Service Worker للإشعارات بس (ما يخزّن شي) */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : '' }; }
  const ar = (d.lang || 'ar') !== 'en';
  e.waitUntil(self.registration.showNotification(d.title || (ar ? 'نخلتي' : 'Nakhlati'), {
    body: d.body || '',
    tag: d.tag || 'nk',
    icon: 'icon.png',
    badge: 'icon.png',
    dir: ar ? 'rtl' : 'ltr',
    lang: ar ? 'ar' : 'en',
    data: { url: d.url || './' }
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) { if (c.url.startsWith(self.registration.scope)) { await c.focus(); return; } }
    await self.clients.openWindow(url);
  })());
});
