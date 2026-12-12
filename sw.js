/* Offline shell for the bearing lookup app. Bump VERSION when the files change. */
const VERSION = 'bearing-v2';
const SHELL = [
    './',
    './index.html',
    './main.css',
    './main.js',
    './manifest.webmanifest',
    './icons/icon-192.png',
    './icons/icon-512.png',
    './icons/icon-192-maskable.png',
    './icons/icon-512-maskable.png',
    './icons/apple-touch-icon.png',
    './icons/favicon-32.png',
    './assets/2L3TNOC4.woff2',
    './assets/6HBTCF3E.woff2',
    './assets/7UAGB34N.woff2',
    './assets/DCUCO6EG.woff2',
    './assets/E34RMFMI.woff2',
    './assets/EDUFJISK.woff2',
    './assets/ESVYJHOG.woff2',
    './assets/GWBPHQBQ.woff2',
    './assets/KZYIEKM3.woff2',
    './assets/PQNVRRKH.otf',
    './assets/RK4X2PXO.woff2',
    './assets/WM77GZQE.ttf',
    './assets/ZITNQAWX.woff2'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(VERSION)
            .then((cache) => cache.addAll(SHELL))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((key) => key !== VERSION).map((key) => caches.delete(key))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.method !== 'GET') return;
    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return;

    // A navigation always answers with the cached app shell; the app reads ?q= from the address itself.
    if (request.mode === 'navigate') {
        event.respondWith(
            caches.match('./index.html').then((cached) => cached || fetch(request))
        );
        return;
    }

    event.respondWith(
        caches.match(request, { ignoreSearch: false }).then((cached) => {
            if (cached) return cached;
            return fetch(request).then((response) => {
                if (response.ok) {
                    const copy = response.clone();
                    caches.open(VERSION).then((cache) => cache.put(request, copy));
                }
                return response;
            });
        })
    );
});
