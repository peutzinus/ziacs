/* Versi lama halaman /ziacs/ memasang service worker di sini. File ini menghapusnya sendiri
   (aplikasi sekarang di /ziacs/app/ dan /ziacs/inv/, masing-masing punya service worker sendiri). */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k.indexOf('ziacs-launcher-v') === 0; }).map(function (k) { return caches.delete(k); })); })
    .then(function () { return self.registration.unregister(); }));
});
