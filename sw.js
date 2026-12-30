/* The iPhone web app's service worker: every file of one build, cached together and served without a network.
   scripts/build-web-app.mjs fills in the two values. Nothing is cached while the app runs. */
const VERSION = 'db977c53492b98c0';
const FILES = ["assets/Newsreader-Italic-kJKFiXvB.woff2","assets/Newsreader-QgSkXHhL.ttf","assets/PublicSans-C_1_ajHm.ttf","assets/boot-appearance.js","assets/esm-C4h1cpgM.js","assets/index-Bxq-w1JE.js","assets/index-DMR-qFT4.css","assets/receipt-jpeg-check-C3awpx9Q.js","assets/web-CbUMaV3J.js","assets/web-D54ow4IL.js","assets/web-D9r3c90b.js","assets/web-DzRwg1rp.js","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/wealthquill.svg","index.html","manifest.webmanifest","web-app.css","web-app.js"];
const PREFIX = 'wealthquill-app-';
const CACHE = PREFIX + VERSION;

// No skipWaiting: an open page must never get files of another build, so a new one takes over after the app is closed.
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(file => new Request(file, { cache: 'reload' })))));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(names => Promise.all(names.filter(name => name.startsWith(PREFIX) && name !== CACHE).map(name => caches.delete(name))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(caches.open(CACHE).then(async cache => {
    const cached = request.mode === 'navigate'
      ? await cache.match('./index.html')
      : await cache.match(request, { ignoreSearch: true });
    return cached ?? fetch(request);
  }));
});
