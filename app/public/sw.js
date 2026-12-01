// Service worker de BAGIS: guarda en el equipo lo que el mapa ya descargó. En la siguiente visita
// las teselas, tipografías, ciudad 3D y fotos satelitales salen del propio equipo, sin red, y la
// página abre aunque no haya conexión.
//
//   código (assets con hash)       del equipo; nunca cambia
//   teselas y ciudad 3D (?v=…)     del equipo; una revisión nueva cambia la URL
//   tipografías y fotos de Esri    del equipo; con tope de fotos para no llenar el celular
//   worker de MapLibre             la copia al instante y se renueva por detrás
//   página y JSON pequeños         de la red, y del equipo si no hay conexión
const VERSION = 'bagis-v2';
const CODIGO = `${VERSION}-codigo`;
const DATOS = `${VERSION}-datos`;
const FOTOS = `${VERSION}-fotos`;
const PAGINA = `${VERSION}-pagina`;
const MAX_FOTOS = 600;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(PAGINA)
      .then((c) => c.addAll(['./', './portada.webp', './portada-movil.webp', './icono-96.webp']))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

/** Solo respuestas completas: una respuesta parcial (206) no se puede guardar. */
const guardable = (r) => r.status === 200 || r.type === 'opaque';

/** Del equipo si está; si no, de la red y se guarda. */
async function primeroEquipo(request, nombre, tope) {
  const cache = await caches.open(nombre);
  const guardada = await cache.match(request);
  if (guardada) return guardada;
  const respuesta = await fetch(request);
  if (guardable(respuesta)) {
    // Guardar nunca debe romper la respuesta: si falla, el mapa igual recibe su archivo.
    cache.put(request, respuesta.clone()).then(() => tope && recortar(cache, tope), () => {});
  }
  return respuesta;
}

/** De la red; si falla, la última copia guardada. */
async function primeroRed(request, nombre) {
  const cache = await caches.open(nombre);
  try {
    const respuesta = await fetch(request);
    if (guardable(respuesta)) cache.put(request, respuesta.clone()).catch(() => {});
    return respuesta;
  } catch (error) {
    const guardada = await cache.match(request);
    if (guardada) return guardada;
    throw error;
  }
}

/** La copia guardada al instante, y por detrás se baja la nueva para la próxima vez. */
async function copiaYRenueva(event, request, nombre) {
  const cache = await caches.open(nombre);
  const guardada = await cache.match(request);
  const nueva = fetch(request).then((r) => {
    if (guardable(r)) cache.put(request, r.clone()).catch(() => {});
    return r;
  });
  if (guardada) {
    event.waitUntil(nueva.catch(() => undefined));
    return guardada;
  }
  return nueva;
}

/** Borra las fotos más antiguas cuando pasan del tope. */
async function recortar(cache, tope) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - tope; i++) await cache.delete(keys[i]);
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  // Pedidos por partes (Range, como los de un PMTiles) van directo a la red, sin tocarlos.
  if (request.method !== 'GET' || request.headers.has('range')) return;
  const url = new URL(request.url);

  if (url.hostname === 'server.arcgisonline.com')
    return event.respondWith(primeroEquipo(request, FOTOS, MAX_FOTOS));
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com')
    return event.respondWith(primeroEquipo(request, CODIGO));
  if (url.origin !== self.location.origin || !url.pathname.startsWith('/bagis/')) return;

  const ruta = url.pathname;
  if (ruta.includes('/assets/')) return event.respondWith(primeroEquipo(request, CODIGO));
  // Teselas y ciudad 3D llevan la revisión en ?v=; las tipografías no cambian.
  if (ruta.endsWith('.bin') && (url.searchParams.has('v') || ruta.includes('/fuentes/')))
    return event.respondWith(primeroEquipo(request, DATOS));
  if (/\.(webp|png|svg)$/.test(ruta)) return event.respondWith(primeroEquipo(request, CODIGO));
  // Worker de MapLibre (sin hash en el nombre): se usa la copia y se renueva por detrás.
  if (ruta.endsWith('maplibre-gl-worker.js')) return event.respondWith(copiaYRenueva(event, request, CODIGO));
  // Página, ciudad.json, correcciones y buscador: siempre lo último, con copia para sin conexión.
  // Todo lo demás pasa sin tocar.
  if (request.mode === 'navigate' || ruta.endsWith('.json') || ruta.endsWith('.webmanifest'))
    event.respondWith(primeroRed(request, PAGINA));
});
