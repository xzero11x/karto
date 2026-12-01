import type { StyleSpecification } from 'maplibre-gl';
import { type MapTheme } from './themes';
import { type Origen } from '../config';
export declare const SOURCE = "overture";
/** Capas consultables al tocar el mapa, de la más específica a la más general, y el tipo de elemento. */
export declare const SELECTABLE_LAYERS: {
    layer: string;
    tabla: 'lugar' | 'conector' | 'red_vial' | 'edificio' | 'edificio_complemento' | 'agua' | 'uso_suelo' | 'equipamiento' | 'manzana' | 'terreno';
}[];
/** Fuente de teselas con las capas «alturas» y «complemento» (si la ciudad las trae). */
export declare const EXTRA = "bm-extra";
/** Estilo completo del mapa para un tema. Todas las líneas doblan y terminan en curva, sin puntas. */
export declare function buildStyle(theme?: MapTheme, origen?: Origen): StyleSpecification;
