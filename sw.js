/* Massi Fars · Service Worker — تەنها بۆ ئاگادارکردنەوە (Push).
   نوێکردنەوەی ئەپ چیتر پشت بەم فایلە نابەستێت؛ index.html خۆی وەشانی نوێ دەدۆزێتەوە. */
const VERSION = '1.0.0.0';
const SCOPE = self.registration.scope;
async function tell(msg) {
  try {
    const cs = await self.clients.matchAll({ includeUncontrolled: true, type: 'window' });
    cs.forEach(function (c) { c.postMessage(msg); });
  } catch (e) {}
}
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function () {});   /* بێ دەستکاری: هەموو داواکارییەک ڕاستەوخۆ دەچێتە ئینتەرنێت */
/* ===== V1.0.26/27 · Push / ئاگادارکردنەوە (Supabase send-push) ===== */
self.addEventListener('push', function (e) {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : '' }; }
  const urgent = !!d.urgent;
  e.waitUntil(self.registration.showNotification(d.title || 'Massi Fars', {
    body: d.body || '', tag: d.tag || undefined, renotify: !!d.tag,
    icon: 'icon-192.png', badge: 'icon-192.png', dir: 'rtl', lang: 'ku',
    vibrate: urgent ? [200, 100, 200, 100, 200] : [120, 60, 120],
    requireInteraction: urgent, data: { url: d.url || './' }
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  let url = SCOPE;
  try { url = new URL((e.notification.data && e.notification.data.url) || './', SCOPE).href; } catch (x) {}
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cs) {
    for (const c of cs) { if ('focus' in c) { c.postMessage({ type: 'MF_PUSH_OPEN', url: url }); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
self.addEventListener('pushsubscriptionchange', function (e) {
  e.waitUntil(tell({ type: 'MF_PUSH_RESUB' }));
});
