
// Service Worker essencial para tornar o app instalável
const CACHE_NAME = 'mentalidade-digital-v1';
const ASSETS = [
  '/',
  '/login',
  '/dashboard',
  '/app_icon_192.png',
  '/app_icon_512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener('fetch', (event) => {
  // O ouvinte de fetch é obrigatório para o botão de instalação aparecer
  event.respondWith(
    fetch(event.request).catch(() => {
      return caches.match(event.request);
    })
  );
});
