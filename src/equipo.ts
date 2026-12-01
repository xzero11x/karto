// Equipos modestos (celulares de 1 o 2 GB): el mapa se dibuja más liviano y sin la ciudad 3D.

/** Memoria declarada por el navegador en GB (solo Chrome y Android la informan). */
const memoria = () =>
  typeof navigator === 'undefined'
    ? undefined
    : (navigator as Navigator & { deviceMemory?: number }).deviceMemory;

/** true en equipos con 2 GB de memoria o menos, o con 2 núcleos o menos. */
export function equipoLiviano(): boolean {
  if (typeof navigator === 'undefined') return false;
  const gb = memoria();
  if (gb !== undefined && gb <= 2) return true;
  return (navigator.hardwareConcurrency ?? 8) <= 2;
}

/** Resolución de dibujo: la pantalla completa cuesta 4 a 9 veces más píxeles en un celular. */
export function resolucionMapa(liviano = equipoLiviano()): number {
  const dpr = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  return Math.min(dpr, liviano ? 1.25 : 2);
}
