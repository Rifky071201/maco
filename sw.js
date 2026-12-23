/* Menyimpan tampilan MACO agar cepat terbuka. Versi terbaru dari GitHub selalu didahulukan.
   Data outsale tidak disimpan di sini. */
var NAMA = 'maco-2';
self.addEventListener('install', function (e) { e.waitUntil(caches.open(NAMA).then(function (c) { return c.addAll(['./', 'manifest.json', 'icon-192.png']); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n.indexOf('maco-') === 0 && n !== NAMA; }).map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var host = new URL(e.request.url).hostname;
  if (e.request.method !== 'GET') return;
  // Pustaka peta dan huruf tidak berubah, jadi cukup diunduh sekali.
  if (host === 'cdnjs.cloudflare.com' || host === 'fonts.googleapis.com' || host === 'fonts.gstatic.com') {
    e.respondWith(caches.match(e.request.url).then(function (ada) { return ada || fetch(e.request.url, { mode: 'cors', credentials: 'omit' }).then(function (r) { if (r.ok) { var s = r.clone(); e.waitUntil(caches.open(NAMA).then(function (c) { return c.put(e.request.url, s); })); } return r; }); }));
    return;
  }
  if (host !== location.hostname) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(function (r) {
    if (r.ok) { var s = r.clone(); e.waitUntil(caches.open(NAMA).then(function (c) { return c.put(e.request, s); })); }
    return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || Response.error(); }); }));
});
