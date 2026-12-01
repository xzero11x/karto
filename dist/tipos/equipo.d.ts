export type NivelEquipo = 'bajo' | 'medio' | 'alto';
export declare function nivelEquipo(): NivelEquipo;
/** true en equipos de 2 GB o menos (sin la ciudad 3D detallada). */
export declare function equipoLiviano(): boolean;
/**
 * Resolución de dibujo. En equipos modestos se baja (la pantalla completa cuesta 4 a 9 veces más
 * píxeles en un celular). Con buen equipo y pantalla de baja densidad se dibuja a 1.5x para que
 * los bordes salgan suaves.
 */
export declare function resolucionMapa(nivel?: NivelEquipo): number;
/**
 * Capas que se apagan para ahorrar dibujo. Cada una suma llamadas de dibujo por cuadro y casi no
 * se nota: sombras duplicadas, ejes de vía, bordes de usos del suelo y rótulos secundarios.
 * En equipos bajos también se apagan los bordes de los edificios.
 */
export declare function capasRecortadas(nivel?: NivelEquipo): Set<string>;
