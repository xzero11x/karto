// Presupuesto de dibujo según el equipo. Tres niveles:
//   bajo  2 GB o menos: resolución 1, sin suavizado de bordes, ciudad 3D sin sombras ni peatones.
//   medio 4 GB o menos o pantalla táctil: resolución hasta 1.25 y ciudad 3D sin sombras.
//   alto  el resto: resolución 1.5 a 2 y ciudad 3D completa.
// Además el mapa mide los cuadros al moverse y baja la calidad si no llega a ~25 por segundo.

export type NivelEquipo = 'bajo' | 'medio' | 'alto';

/** Memoria declarada por el navegador en GB (solo Chrome y Android la informan). */
const memoria = () =>
  typeof navigator === 'undefined'
    ? undefined
    : (navigator as Navigator & { deviceMemory?: number }).deviceMemory;

export function nivelEquipo(): NivelEquipo {
  if (typeof navigator === 'undefined') return 'alto';
  // Solo cuenta la memoria que informa el navegador: Safari (iPhone) y Brave disfrazan los
  // núcleos y un iPhone moderno quedaría como equipo bajo. Sin dato, pantalla táctil = medio.
  const gb = memoria();
  if (gb !== undefined && gb <= 2) return 'bajo';
  const tactil = typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches;
  if ((gb !== undefined && gb <= 4) || tactil) return 'medio';
  return 'alto';
}

/** true en equipos de 2 GB o menos. */
export function equipoLiviano(): boolean {
  return nivelEquipo() === 'bajo';
}

/**
 * Resolución de dibujo. En equipos modestos se baja (la pantalla completa cuesta 4 a 9 veces más
 * píxeles en un celular). Con buen equipo y pantalla de baja densidad se dibuja a 1.5x para que
 * los bordes salgan suaves.
 */
export function resolucionMapa(nivel: NivelEquipo = nivelEquipo()): number {
  const dpr = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  if (nivel === 'bajo') return Math.min(dpr, 1);
  if (nivel === 'medio') return Math.min(dpr, 1.25);
  return Math.min(Math.max(dpr, 1.5), 2);
}

/**
 * Capas que se apagan para ahorrar dibujo. Cada una suma llamadas de dibujo por cuadro y casi no
 * se nota: sombras duplicadas, ejes de vía, bordes de usos del suelo y rótulos secundarios.
 * En equipos bajos también se apagan los bordes de los edificios.
 */
export function capasRecortadas(nivel: NivelEquipo = nivelEquipo()): Set<string> {
  if (nivel === 'alto') return new Set();
  const medio = [
    'bm-alturas-sombra',
    'bm-edificios-sombra',
    'bm-arboles-sombra',
    'bm-vias-eje',
    'bm-usos-borde',
    'bm-manzanas-borde',
    'bm-agua-texto-area',
    'bm-terreno-texto',
  ];
  if (nivel === 'medio') return new Set(medio);
  return new Set([...medio, 'bm-edificios-borde', 'bm-complemento-borde', 'bm-agregados-borde']);
}
