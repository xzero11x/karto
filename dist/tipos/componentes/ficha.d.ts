import type { Seleccion, Tabla } from '../tipos';
export declare const TITULO: Record<Tabla, string>;
export declare const ETIQUETA: Record<string, string>;
export declare function valor(clave: string, v: unknown): string | undefined;
export declare function Ficha({ seleccion, onCerrar }: {
    seleccion: Seleccion;
    onCerrar: () => void;
}): import("react").JSX.Element;
