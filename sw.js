import { deck } from './deck.js';

const scope = new URL(self.registration.scope);
const cachePrefix = 'silver-grove-tarot:' + scope.pathname + ':';
const cacheName = cachePrefix + 'v13';
const indexUrl = new URL('index.html', scope).href;
const precacheUrls = new Set([
  'index.html',
  'styles.css?v=13',
  'app.js?v=8',
  'install.js',
  'manifest.webmanifest',
  'deck.js',
  'deck-he.js',
  'locale.js?v=8',
  'reading-content.js?v=4',
  'reading-he.js?v=4',
  'reading-compose.js?v=1',
  'reading-cards-en.js',
  'reading-cards-he.js',
  'reading-worker.js?v=4',
  'reflection-questions.js?v=5',
  'assets/grove.svg',
  'assets/grove-silver.webp',
  'assets/card-back-silver.webp',
  'assets/hero-moon.webp',
  'assets/eb-garamond-normal.woff2',
  'assets/eb-garamond-italic.woff2',
  'assets/frank-ruhl-libre-hebrew.woff2',
  'assets/icons/apple-touch-icon.png?v=3',
  'assets/icons/tarot-favicon-32.png?v=3',
  'assets/icons/icon-192.png?v=3',
  'assets/icons/icon-512.png?v=3',
  'assets/icons/icon-maskable-512.png?v=3',
  ...deck.map(card => 'assets/tarot/' + card.id + '.webp'),
].map(path => new URL(path, scope).href));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll([...precacheUrls].map(url => new Request(url, { cache: 'reload' })))
  ));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(cachePrefix) && key !== cacheName)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || request.headers.has('range')) return;
  const url = new URL(request.url);
  if (url.origin !== scope.origin) return;
  const isHome = request.mode === 'navigate'
    && (url.pathname === scope.pathname || url.pathname === new URL(indexUrl).pathname);
  const cacheKey = isHome ? indexUrl : request.url;
  if (!precacheUrls.has(cacheKey)) return;

  event.respondWith(fetch(request).catch(async () => {
    const cache = await caches.open(cacheName);
    return await cache.match(cacheKey) ?? Response.error();
  }));
});
