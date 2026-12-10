/* Massi Fars · sw.js (وەشانی کۆتایی)
   ئەپەکە چیتر service worker بەکارناهێنێت. ئەم فایلە تەنها بۆ ئەوەیە کە لای ئەو بەکارهێنەرانەی
   service workerـی کۆنیان دامەزراندووە، خۆی دابمەزرێت، هەموو cache ی کۆن بسڕێتەوە و خۆی لابەرێت.
   دوای ماوەیەک (نموونە مانگێک) دەتوانیت ئەم فایلەش لەسەر GitHub بسڕیتەوە. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    try { const ks = await caches.keys(); await Promise.all(ks.map(function (k) { return caches.delete(k); })); } catch (x) {}
    try { await self.registration.unregister(); } catch (x) {}
  })());
});
