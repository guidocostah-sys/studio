// Service Worker básico para permitir a instalação PWA
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Responde com a rede por padrão
  event.respondWith(fetch(event.request).catch(() => {
    return caches.match(event.request);
  }));
});