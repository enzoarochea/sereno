// Responde al instante desde la copia local y la actualiza en segundo plano:
// un cambio publicado se ve la segunda vez que se abre la app.
const CACHE = 'sereno-2';
const ARCHIVOS = [
  './', 'style.css', 'app.js', 'logic.js', 'contenido.js', 'chevron.svg', 'manifest.webmanifest',
  'fonts/erode-300.woff2', 'fonts/satoshi-400.woff2', 'fonts/satoshi-500.woff2',
  'sonidos/lluvia.m4a', 'sonidos/olas.m4a', 'sonidos/viento.m4a', 'sonidos/cuenco.m4a',
  'iconos/180.png', 'iconos/192.png', 'iconos/512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => e.waitUntil(caches.keys()
  .then((ks) => Promise.all(ks.filter((k) => k.startsWith('sereno-') && k !== CACHE).map((k) => caches.delete(k))))
  .then(() => self.clients.claim())));

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const pedido = e.request.mode === 'navigate' ? './' : e.request;
  const red = caches.open(CACHE).then(async (c) => {
    const r = await fetch(pedido, { cache: 'no-cache' });
    if (r.ok) await c.put(pedido, r.clone());
    return r;
  });
  e.waitUntil(red.catch(() => {}));
  e.respondWith(caches.open(CACHE).then((c) => c.match(pedido)).then((r) => r ?? red));
});
