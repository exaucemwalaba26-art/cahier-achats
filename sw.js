const CACHE_NAME = 'cahier-achats-v1';
const urls = ['index.html', 'planifier.html', 'historique.html', 'style.css', 'script.js', 'historique.js', 'manifest.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(urls)));
});

self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
