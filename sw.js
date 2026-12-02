const CACHE_NAME = 'keshplus-v1';
const ASSETS = [
  '/KeshPlus/',
  '/KeshPlus/index.html',
  '/KeshPlus/manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request).catch(() => caches.match('/KeshPlus/index.html'));
    })
  );
});
