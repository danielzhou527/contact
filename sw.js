// sw.js 內容
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open('contact-store').then((cache) => cache.addAll([
      './index.html',
      './manifest.json',
      // 如果有圖示也要加進來
    ]))
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => response || fetch(e.request))
  );
});