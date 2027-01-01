/* The iPhone web app's service worker: every file of one build, cached together and served without a network.
   scripts/build-web-app.mjs fills in the two values. Nothing is cached while the app runs. */
const VERSION = 'de8ea53f658d0d94';
const FILES = ["assets/Newsreader-Italic-kJKFiXvB.woff2","assets/Newsreader-QgSkXHhL.ttf","assets/PublicSans-C_1_ajHm.ttf","assets/account-lists-workbook-CP6sj1bI.js","assets/boot-appearance.js","assets/esm-CmGYn_YD.js","assets/example-book-Bd4ZCrP0.js","assets/index--62nbPSo.css","assets/index-DHFv8uuZ.js","assets/pdf-text-BfuHETDE.js","assets/pdf.min-CzWvCkeF.js","assets/pdf.worker.min-Lbl8fs2N.js","assets/pdf.worker.min-oUJiSXDd.js","assets/receipt-jpeg-check-C3awpx9Q.js","assets/tax-list-workbook-CcQ768q1.js","assets/web-B39PMosE.js","assets/web-B5nIRk3a.js","assets/web-BkGHqBRT.js","assets/web-DV9Ybonu.js","assets/workbook-CvBDHHms.js","assets/xlsx-DS-7g3Cj.js","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/wealthquill.svg","index.html","manifest.webmanifest","web-app.css","web-app.js"];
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
