// Responde al instante desde la copia local y la actualiza en segundo plano:
// un cambio publicado se ve la segunda vez que se abre la app.
const CACHE = 'sereno-6';
const ARCHIVOS = [
  './', 'style.css', 'app.js', 'logic.js', 'contenido.js', 'perfil.js', 'chevron.svg', 'manifest.webmanifest',
  'fonts/erode-300.woff2', 'fonts/satoshi-400.woff2', 'fonts/satoshi-500.woff2',
  'sonidos/lluvia.m4a', 'sonidos/olas.m4a', 'sonidos/viento.m4a', 'sonidos/cuenco.m4a',
  'iconos/luna-180.png', 'iconos/luna-192.png', 'iconos/luna-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS.map((a) => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting()));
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

const AVISOS = [
  '¿Qué momento de hoy te gustaría no olvidar?',
  '¿Qué dejaste sin decir hoy?',
  '¿En qué se te fue la energía hoy?',
  '¿Qué te sorprendió de ti hoy?',
  '¿Qué sigue dando vueltas en tu cabeza?',
  '¿Qué fue más fácil de lo que esperabas?',
  '¿Cómo está tu día, de verdad?',
];
self.addEventListener('push', (e) => e.waitUntil(self.registration.showNotification('Sereno', {
  body: AVISOS[Math.floor(Date.now() / 864e5) % AVISOS.length], icon: 'iconos/luna-192.png', tag: 'sereno',
})));
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async ([abierta]) => {
    if (!abierta) return self.clients.openWindow('./#diario');
    abierta.postMessage('diario');
    return abierta.focus();
  }));
});
