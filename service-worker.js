/* build 2026-06-09d */
/* Sword & Sigil — offline service worker (cache-first). */
const CACHE = 'sns-v2.4';
const ASSETS = [
  './', './index.html', './manifest.webmanifest', './css/styles.css',
  './js/rng.js',
  './js/data/beings.js', './js/data/names.js', './js/data/traits.js', './js/data/items.js',
  './js/data/magic.js', './js/data/talents.js', './js/data/monsters.js', './js/data/world.js', './js/data/story.js',
  './js/gen/generators.js',
  './js/engine/character.js', './js/engine/combat.js', './js/engine/story.js', './js/engine/state.js',
  './js/ui/art.js', './js/ui/assets.js', './js/ui/creatures.js', './js/ui/ui.js', './js/app.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'
];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
    if (res && res.status === 200 && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match('./index.html'))));
});
