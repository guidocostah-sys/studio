
/**
 * Service Worker para habilitar a instalação do PWA.
 * Necessário para que o navegador mostre o prompt de instalação.
 */
self.addEventListener('install', (event) => {
  console.log('Service Worker: Instalado');
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  console.log('Service Worker: Ativado');
});

self.addEventListener('fetch', (event) => {
  // Ouvinte de fetch necessário para critérios de instalação do PWA
});
