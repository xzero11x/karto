// Pasa teselas.pmtiles de cada ciudad a archivos sueltos datos/<ciudad>/teselas/{z}/{x}/{y}.bin.
// Con archivos sueltos y extensión .bin, Cloudflare los guarda en su nodo más cercano (Lima para
// Bagua) y cada tesela llega sin ir hasta el servidor. Un PMTiles se lee por rangos de bytes, y
// esos pedidos van siempre al servidor. Cada archivo va comprimido con gzip (el servidor lo
// entrega con Content-Encoding: gzip). Escribe en ciudad.json la carpeta y los zooms.
//
//   node herramientas/teselas-estaticas.mjs [ciudad]
import {
  existsSync,
  mkdirSync,
  openSync,
  readdirSync,
  readFileSync,
  readSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { gzipSync } from 'node:zlib';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PMTiles } from 'pmtiles';

const RAIZ = fileURLToPath(new URL('../datos', import.meta.url));
const ciudad = process.argv[2] ?? 'bagua';
const dir = path.join(RAIZ, ciudad);
const fd = openSync(path.join(dir, 'teselas.pmtiles'), 'r');
const archivo = new PMTiles({
  getKey: () => ciudad,
  getBytes: async (offset, length) => {
    const b = Buffer.alloc(length);
    readSync(fd, b, 0, length, offset);
    return { data: b.buffer.slice(b.byteOffset, b.byteOffset + length) };
  },
});
const h = await archivo.getHeader();
const perfil = JSON.parse(readFileSync(path.join(dir, 'ciudad.json'), 'utf8'));
const [[w, s], [e, n]] = perfil.limites;
const tx = (lng, z) => Math.floor(((lng + 180) / 360) * 2 ** z);
const ty = (lat, z) => {
  const r = (lat * Math.PI) / 180;
  return Math.floor(((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * 2 ** z);
};

const salida = path.join(dir, 'teselas');
rmSync(salida, { recursive: true, force: true });
let total = 0;
let bytes = 0;
for (let z = h.minZoom; z <= h.maxZoom; z++)
  for (let x = tx(w, z); x <= tx(e, z); x++)
    for (let y = ty(n, z); y <= ty(s, z); y++) {
      const t = await archivo.getZxy(z, x, y);
      if (!t?.data?.byteLength) continue;
      const ruta = path.join(salida, String(z), String(x));
      mkdirSync(ruta, { recursive: true });
      writeFileSync(path.join(ruta, `${y}.bin`), gzipSync(Buffer.from(t.data), { level: 9 }));
      total++;
      bytes += t.data.byteLength;
    }
perfil.teselas = { carpeta: 'teselas', minzoom: h.minZoom, maxzoom: h.maxZoom };

// Paquete de la ciudad 3D, comprimido y con extensión .bin por la misma razón.
if (existsSync(path.join(dir, 'ciudad3d.json'))) {
  writeFileSync(
    path.join(dir, 'ciudad3d.bin'),
    gzipSync(readFileSync(path.join(dir, 'ciudad3d.json')), { level: 9 }),
  );
  perfil.ciudad3dArchivo = 'ciudad3d.bin';
}

// Tipografías del mapa (compartidas): cada .pbf se copia comprimido como .bin.
const fuentes = path.join(RAIZ, 'fuentes');
for (const familia of readdirSync(fuentes, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name))
  for (const rango of readdirSync(path.join(fuentes, familia)).filter((f) => f.endsWith('.pbf')))
    writeFileSync(
      path.join(fuentes, familia, rango.replace(/.pbf$/, '.bin')),
      gzipSync(readFileSync(path.join(fuentes, familia, rango)), { level: 9 }),
    );
writeFileSync(path.join(dir, 'ciudad.json'), `${JSON.stringify(perfil, null, 2)}\n`);
console.log(`${ciudad}: ${total} teselas (z${h.minZoom}-${h.maxZoom}), ${(bytes / 1e6).toFixed(1)} MB`);
