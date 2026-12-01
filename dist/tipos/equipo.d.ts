/** true en equipos con 2 GB de memoria o menos, o con 2 núcleos o menos. */
export declare function equipoLiviano(): boolean;
/**
 * Resolución de dibujo. En equipos modestos se baja (la pantalla completa cuesta 4 a 9 veces más
 * píxeles en un celular). En pantallas de baja densidad con buen equipo se dibuja a 1.5x para que
 * los bordes de calles y edificios salgan suaves y no dentados.
 */
export declare function resolucionMapa(liviano?: boolean): number;
