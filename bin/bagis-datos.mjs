#!/usr/bin/env node
// Copia los datos de bagis a una carpeta pública, para proyectos que no usan Vite.
//   npx bagis-datos public/bagis            todas las ciudades
//   npx bagis-datos public/bagis bagua      solo las indicadas
import path from 'node:path';
import { ciudadesDisponibles, copiarDatos } from '../vite.mjs';

const [destino, ...ciudades] = process.argv.slice(2);
if (!destino) {
  console.log('Uso: bagis-datos <carpeta> [ciudad…]');
  console.log(`Ciudades: ${ciudadesDisponibles().join(', ')}`);
  process.exit(1);
}
const copiadas = copiarDatos(path.resolve(destino), {
  ciudades: ciudades.length ? ciudades : undefined,
});
console.log(`bagis: datos copiados en ${destino} (${copiadas.join(', ')})`);
