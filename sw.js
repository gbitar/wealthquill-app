/* The iPhone web app's service worker: every file of one build, cached together and served without a network.
   scripts/build-web-app.mjs fills in the two values. Nothing is cached while the app runs. */
const VERSION = 'b93b82f425d9f448';
const FILES = ["assets/Newsreader-Italic-kJKFiXvB.woff2","assets/Newsreader-QgSkXHhL.ttf","assets/PublicSans-C_1_ajHm.ttf","assets/account-lists-workbook-VqFGY0tb.js","assets/boot-appearance.js","assets/esm-Cj87Z5Lw.js","assets/example-book-BaVj6mI5.js","assets/index-D2GS8AvP.js","assets/index-DnmGB1OD.css","assets/pdf-text-DoUc-6Pj.js","assets/pdf.min-CzWvCkeF.js","assets/pdf.worker.min-Lbl8fs2N.js","assets/pdf.worker.min-oUJiSXDd.js","assets/receipt-jpeg-check-C3awpx9Q.js","assets/tax-list-workbook-DI1hu8A4.js","assets/web-Cf2UwziW.js","assets/web-Cw8K5FnE.js","assets/web-DAwIfHo1.js","assets/web-Dd1ledAf.js","assets/workbook-CvID2pZs.js","assets/xlsx-DS-7g3Cj.js","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/wealthquill.svg","index.html","manifest.webmanifest","web-app.css","web-app.js"];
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
