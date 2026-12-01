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

/**
 * Resolución de dibujo. En equipos modestos se baja (la pantalla completa cuesta 4 a 9 veces más
 * píxeles en un celular). En pantallas de baja densidad con buen equipo se dibuja a 1.5x para que
 * los bordes de calles y edificios salgan suaves y no dentados.
 */
export function resolucionMapa(liviano = equipoLiviano()): number {
  const dpr = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  if (liviano) return Math.min(dpr, 1.25);
  return Math.min(Math.max(dpr, 1.5), 2);
}
