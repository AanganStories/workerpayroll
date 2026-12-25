const CACHE_NAME = 'seleryworker-shell-v10';
const APP_SHELL = [
  './',
  './index.html',
  './app.html',
  './offline.html',
  './manifest.webmanifest',
  './assets/js/sheets.js?v=20261225-online-v3',
  './assets/css/login.css?v=20261225-pwa',
  './assets/css/app.css?v=20261225-simple-loading-v3',
  './assets/js/auth.js?v=20261225-backend',
  './assets/js/login.js?v=20261225-user-errors-v1',
  './assets/js/app.js?v=20261225-sync-retry-v3',
  './assets/js/pwa.js?v=20261225-pwa-v2',
  './assets/seleryworker-logo.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(key => key.startsWith('seleryworker-shell-') && key !== CACHE_NAME)
        .map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () => {
          const url = new URL(request.url);
          url.search = '';
          return (await caches.match(url.href)) || caches.match('./index.html');
        })
    );
    return;
  }

  event.respondWith(
    caches.match(request)
      .then(cached => cached || fetch(request))
  );
});
