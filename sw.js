/* Service Worker — JamLife (PWA Offline + Notificações) */
const CACHE_NAME = 'jamlife-v18';
const ASSETS = [
    './',
    './index.html',
    './style.css',
    './app.js',
    './cloud-sync.js',
    './vitrola3d.js',
    './vitrola3d.css',
    './vendor/three.module.min.js',
    './vendor/addons/CSS3DRenderer.js',
    './vendor/addons/RoundedBoxGeometry.js',
    './vendor/addons/RoomEnvironment.js',
    './manifest.json',
    './img/banner-fm.jpg',
    './img/perfil-tecladista.jpg',
    './img/perfil-fm.jpg',
    './img/fm-logo.png',
    './img/mjbeats-logo.png',
    './img/mj-moonwalk.gif',
    './img/phil-drums.gif',
    './img/fm-stage.gif',
    './img/icon-192.png',
    './img/icon-512.png'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) =>
            Promise.allSettled(ASSETS.map((url) => cache.add(url).catch(() => {})))
        )
    );
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
        )
    );
    self.clients.claim();
});

self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;
    const url = new URL(event.request.url);
    if (url.origin !== self.location.origin) return;

    // Network-first: sempre entrega a versão mais nova do app (o cache-first antigo prendia
    // usuários do PWA em app.js/style.css desatualizados); o cache só é usado offline.
    event.respondWith(
        fetch(event.request)
            .then((res) => {
                if (res && res.status === 200) {
                    const clone = res.clone();
                    caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
                }
                return res;
            })
            .catch(() => caches.match(event.request).then((cached) => {
                if (cached) return cached;
                if (event.request.mode === 'navigate') return caches.match('./index.html');
                return Response.error();
            }))
    );
});

self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    event.waitUntil(
        self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
            if (clients.length > 0) return clients[0].focus();
            return self.clients.openWindow('./index.html');
        })
    );
});
