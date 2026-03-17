// Service Worker básico para habilitar PWA
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Um fetch listener é obrigatório para que o Chrome mostre o botão "Instalar"
});
