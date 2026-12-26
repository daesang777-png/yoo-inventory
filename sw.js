/* 앱 설치용. 화면 파일은 항상 인터넷의 최신 것을 먼저 쓰고, 연결이 안 될 때만 저장해 둔 것을 씀.
 * 재고 자료(script.google.com)는 손대지 않음 → 재고는 저장해 두지 않으며 인터넷이 있어야 보임 */
var C = 'yoo-inventory-app';
self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(function (c) { return c.addAll(['./', 'manifest.json', 'icon-192.png', 'icon-512.png']); }));
});
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || r.url.indexOf(self.registration.scope) !== 0) return;
  e.respondWith(fetch(r.url, { cache: 'no-cache' }).then(function (res) {
    if (res.ok) { var k = res.clone(); e.waitUntil(caches.open(C).then(function (c) { return c.put(r.mode === 'navigate' ? './' : r.url, k); })); }
    return res;
  }).catch(function () {
    return caches.match(r.mode === 'navigate' ? './' : r.url).then(function (m) { return m || Response.error(); });
  }));
});
