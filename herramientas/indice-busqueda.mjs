// Índice del buscador de BAGIS: lugares con nombre y calles, desde datos-fuente/<ciudad>/.
// Uso: node herramientas/indice-busqueda.mjs [ciudad] → app/public/buscar.json
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const ciudad = process.argv[2] ?? 'bagua';
const leer = (capa) =>
  readFileSync(`datos-fuente/${ciudad}/${capa}.geojsonl`, 'utf8')
    .split('\n')
    .filter(Boolean)
    .map((l) => JSON.parse(l));

const CATEGORIA = [
  [/restaurant|food|bakery|cafe|cupcake|bar_/, 'Comida'],
  [/hotel|hostel|lodging/, 'Hospedaje'],
  [/school|college|university|education/, 'Educación'],
  [/hospital|clinic|dental|pharmacy|health|veterinar/, 'Salud'],
  [/store|shop|market/, 'Comercio'],
  [/park|plaza|sport|gym|stadium/, 'Recreación'],
  [/government|community|social/, 'Servicio público'],
  [/worship|religious|church/, 'Templo'],
  [/travel|transport|bus|tour/, 'Transporte y viajes'],
];
const categoria = (c = '') => CATEGORIA.find(([re]) => re.test(c))?.[1] ?? 'Lugar';
const r5 = (n) => Math.round(n * 1e5) / 1e5;

const items = [];
for (const f of leer('lugares')) {
  const { nombre, categoria: c } = f.properties;
  if (!nombre || f.geometry?.type !== 'Point') continue;
  const [x, y] = f.geometry.coordinates;
  items.push({ n: nombre, t: categoria(c), p: [r5(x), r5(y)] });
}

// Una calle puede venir en varios tramos: se juntan por nombre en un solo encuadre.
const calles = new Map();
for (const f of leer('calles_rotulo')) {
  const { nombre, tipo } = f.properties;
  if (!nombre) continue;
  const lineas = f.geometry.type === 'LineString' ? [f.geometry.coordinates] : f.geometry.coordinates;
  const b = calles.get(nombre) ?? { t: tipo === 'ruta' ? 'Carretera' : 'Calle', b: [180, 90, -180, -90] };
  for (const linea of lineas)
    for (const [x, y] of linea) {
      b.b = [Math.min(b.b[0], x), Math.min(b.b[1], y), Math.max(b.b[2], x), Math.max(b.b[3], y)];
    }
  calles.set(nombre, b);
}
for (const [n, { t, b }] of calles) items.push({ n, t, b: b.map(r5) });

items.sort((a, b) => a.n.localeCompare(b.n, 'es'));
mkdirSync('app/public', { recursive: true });
writeFileSync('app/public/buscar.json', JSON.stringify(items));
console.log(`buscar.json: ${items.length} entradas`);
