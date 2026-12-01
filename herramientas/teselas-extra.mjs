// Corta alturas.geojson y complemento.geojson de cada ciudad en teselas vectoriales
// (datos/<ciudad>/extra/{z}/{x}/{y}.bin comprimidas con gzip, zooms 15 a 16). El mapa pide solo las teselas a la vista
// y las lee en su worker: no hay que descargar ni leer 11 MB de GeoJSON en el hilo principal.
// También guarda en ciudad.json cuántas alturas hay de cada tipo.
//
//   node herramientas/teselas-extra.mjs [ciudad]
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import geojsonvt from 'geojson-vt';
import vtpbf from 'vt-pbf';

const RAIZ = fileURLToPath(new URL('../datos', import.meta.url));
const ciudad = process.argv[2] ?? 'bagua';
const dir = path.join(RAIZ, ciudad);
const ZMIN = 15;
const ZMAX = 16;

const capas = {};
for (const [capa, archivo] of [
  ['alturas', 'alturas.geojson'],
  ['complemento', 'complemento.geojson'],
]) {
  const ruta = path.join(dir, archivo);
  if (!existsSync(ruta)) continue;
  const datos = JSON.parse(readFileSync(ruta, 'utf8'));
  capas[capa] = {
    datos,
    indice: geojsonvt(datos, {
      maxZoom: ZMAX,
      indexMaxZoom: ZMAX,
      indexMaxPoints: 0,
      tolerance: 1,
      extent: 4096,
      buffer: 32,
    }),
  };
}

const salida = path.join(dir, 'extra');
rmSync(salida, { recursive: true, force: true });

// Teselas que cubren los límites de la ciudad en cada zoom.
const perfil = JSON.parse(readFileSync(path.join(dir, 'ciudad.json'), 'utf8'));
const [[w, s], [e, n]] = perfil.limites;
const tx = (lng, z) => Math.floor(((lng + 180) / 360) * 2 ** z);
const ty = (lat, z) => {
  const r = (lat * Math.PI) / 180;
  return Math.floor(((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * 2 ** z);
};

let archivos = 0;
let bytes = 0;
for (let z = ZMIN; z <= ZMAX; z++)
  for (let x = tx(w, z); x <= tx(e, z); x++)
    for (let y = ty(n, z); y <= ty(s, z); y++) {
      const layers = {};
      for (const [capa, { indice }] of Object.entries(capas)) {
        const t = indice.getTile(z, x, y);
        if (t && t.features.length) layers[capa] = t;
      }
      if (!Object.keys(layers).length) continue;
      const buf = vtpbf.fromGeojsonVt(layers, { version: 2, extent: 4096 });
      const ruta = path.join(salida, String(z), String(x));
      mkdirSync(ruta, { recursive: true });
      writeFileSync(path.join(ruta, `${y}.bin`), gzipSync(buf, { level: 9 }));
      archivos++;
      bytes += buf.length;
    }

// Conteo de alturas por tipo para el aviso del mapa (antes se contaba leyendo todo el GeoJSON).
if (capas.alturas && perfil.alturas) {
  const conteo = { estimada: 0, simulada: 0 };
  for (const f of capas.alturas.datos.features) {
    const tipo = f.properties?.tipo;
    if (tipo in conteo) conteo[tipo]++;
  }
  perfil.alturas.conteo = conteo;
}
perfil.teselasExtra = 'extra';
writeFileSync(path.join(dir, 'ciudad.json'), `${JSON.stringify(perfil, null, 2)}\n`);
console.log(`${ciudad}: ${archivos} teselas, ${(bytes / 1e6).toFixed(1)} MB`);
