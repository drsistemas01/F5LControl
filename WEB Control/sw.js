// Service worker de F5X Control: hace instalable la web (PWA) y la deja arrancar sin red.
// - HTML / navegación: NETWORK-FIRST siempre por la red (cache:'no-store'), así una web nueva se ve al
//   recargar y el ?v= de la recarga obligatoria funciona. Solo cae al caché si no hay red.
// - Solo los ASSETS conocidos (manifest + íconos) van cache-first. El HTML nunca se sirve de caché con red.
// - NUNCA se intercepta: version.json, archivos .bin (firmware), pedidos a otros orígenes ni métodos != GET.
// Subir CACHE en un cambio de assets purga el caché viejo.
const CACHE = 'f5xcontrol-v1';
const HTML = './index.html';
const ASSETS = ['./manifest.json', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];   // cache-first (el HTML NO)

self.addEventListener('install', (e) => {
  // El HTML es OBLIGATORIO: si no se puede precargar, el install falla y sigue el SW/caché anterior
  // (así nunca queda una app instalada sin HTML para abrir sin red). Los íconos/manifest, tolerantes.
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all([
    fetch(new Request(HTML, { cache: 'reload' })).then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return c.put(HTML, r); }),
    ...ASSETS.map((a) => fetch(new Request(a, { cache: 'reload' })).then((r) => { if (r.ok) return c.put(a, r); }).catch(() => {}))
  ])));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;                                   // solo GET
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;                    // cross-origin (GitHub, API…) directo a la red
  if (/\/version\.json$/i.test(url.pathname) || /\.bin$/i.test(url.pathname)) return;   // nunca en caché

  // HTML / navegación → network-first forzando red; cae al caché solo sin red.
  // Con ?v= (recarga de actualización) NUNCA cae al caché: sin red falla, no se reabre la web vieja.
  if (req.mode === 'navigate' || req.destination === 'document') {
    const key = new URL(HTML, self.location.href).toString();   // se guarda sin el ?v=
    const esRecargaUpd = url.searchParams.has('v');
    const esEntrada = (url.href.split(/[?#]/)[0] === key) || (url.href.split(/[?#]/)[0] === new URL('./', self.location.href).href);   // solo la página de la app reemplaza el HTML guardado
    e.respondWith(
      fetch(req, { cache: 'no-store' })
        .then((r) => { if (r.ok && esEntrada && /text\/html/i.test(r.headers.get('content-type') || '')) { const cp = r.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(key, cp))); } return r; })
        .catch(() => esRecargaUpd ? Response.error() : caches.match(key).then((r) => r || Response.error()))
    );
    return;
  }

  // Assets conocidos (manifest + íconos) → cache-first; cualquier otra cosa (incluido un fetch de index.html,
  // ej. 'bajar la web' con ?t=) pasa directo a la red
  const conocido = ASSETS.some((a) => new URL(a, self.location.href).href === url.origin + url.pathname);
  if (!conocido) return;
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((r) => r || fetch(req)));
});
