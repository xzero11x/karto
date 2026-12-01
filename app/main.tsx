import { StrictMode, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import type { GeoJSONSource, Map as MapLibreMap } from 'maplibre-gl';
import { Compass, Crosshair, Minus, Plus, Search, SlidersHorizontal } from 'lucide-react';
import {
  Bagis,
  capasRecortadas,
  nivelEquipo,
  loadMapRuntime,
  WORKER_URL,
  MAP_THEMES,
  THEME_NAMES,
  type MapTheme,
  type Modo3d,
  type Seleccion,
  type Vista,
} from '../src';
import { ETIQUETA, TITULO, valor } from '../src/componentes/ficha';
import 'maplibre-gl/dist/maplibre-gl.css';
import '../src/estilos.css';
import './app.css';

// Los datos del mapa se publican junto a la página, en ./datos/.
const DATOS = './datos/';
const CENTRO: [number, number] = [-78.5317, -5.6391];

type Entrada = { n: string; t: string; p?: [number, number]; b?: [number, number, number, number] };

const VISTAS: { id: Vista; texto: string }[] = [
  { id: '2d', texto: 'Plano' },
  { id: '2.5d', texto: 'Relieve' },
  { id: '3d', texto: '3D libre' },
];
const NOMBRE_TEMA: Record<MapTheme, string> = {
  bagua: 'A color',
  positron: 'Claro',
  bright: 'Vivo',
  liberty: 'Clásico',
  dark: 'Nocturno',
  fjord: 'Azul',
  mono: 'Gris',
};

// Valores de Overture y OpenStreetMap en castellano.
const TRADUCCION: Record<string, string> = {
  road: "vía", footway: "peatonal", path: "sendero", pedestrian: "peatonal", steps: "escalera",
  residential: "residencial", primary: "principal", secondary: "secundaria", tertiary: "terciaria",
  trunk: "troncal", unclassified: "sin clasificar", service: "de servicio", track: "trocha",
  living_street: "calle de convivencia", cycleway: "ciclovía", building: "edificación",
  house: "vivienda", commercial: "comercial", retail: "comercio", industrial: "industrial",
  church: "templo", school: "colegio", hospital: "hospital", civic: "cívico",
  observada: "observada", estimada: "estimada", simulada: "modelada",
};
const traducir = (k: string, v: unknown) => {
  const t = valor(k, v);
  return TRADUCCION[String(v)] ?? t;
};

const SATELITE =
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
// Con la foto satelital se apagan los rellenos del suelo y las sombras dibujadas.
const SUELO = [
  'bm-terreno', 'bm-cobertura', 'bm-veredas', 'bm-manzanas', 'bm-bermas', 'bm-equipamientos',
  'bm-usos', 'bm-usos-borde', 'bm-manzanas-borde', 'bm-agua-area',
];
const HUELLAS = ['bm-edificios', 'bm-complemento', 'bm-agregados'];
const ARBOLES = ['bm-arboles', 'bm-arboles-sombra'];
const TENUE = 0.12;

// MapLibre (el código más pesado) se pide de inmediato, a la par que los datos de la ciudad.
void loadMapRuntime(WORKER_URL(DATOS));

// Lo que va pasando mientras el mapa se arma: siempre hay algo que cambia en pantalla.
const PASOS = [
  { desde: 0, texto: 'Abriendo el mapa de Bagua' },
  { desde: 1800, texto: 'Trayendo calles y manzanas' },
  { desde: 4500, texto: 'Ubicando edificios y lugares' },
  { desde: 9000, texto: 'La conexión va lenta, ya casi está' },
];

/** Portada mientras el mapa carga. Se desvanece apenas el mapa está listo. */
function Portada({ visible }: { visible: boolean }) {
  const [paso, setPaso] = useState(0);
  const [montada, setMontada] = useState(true);
  useEffect(() => {
    const relojes = PASOS.slice(1).map((p, i) => window.setTimeout(() => setPaso(i + 1), p.desde));
    return () => relojes.forEach((r) => window.clearTimeout(r));
  }, []);
  useEffect(() => {
    if (visible) return;
    const r = window.setTimeout(() => setMontada(false), 320);
    return () => window.clearTimeout(r);
  }, [visible]);
  if (!montada) return null;
  return (
    <div className="portada" data-saliendo={!visible} role="status" aria-live="polite">
      <picture>
        <source media="(max-width: 760px)" srcSet="./portada-movil.webp" />
        <img src="./portada.webp" alt="" fetchPriority="high" decoding="async" />
      </picture>
      <div className="portada-aviso">
        <img src="./icono-96.webp" alt="" width={40} height={40} />
        <div>
          <p className="portada-texto">{PASOS[paso]!.texto}</p>
          <div className="portada-barra" aria-hidden="true">
            <span style={{ transform: `scaleX(${(paso + 1) / (PASOS.length + 1)})` }} />
          </div>
        </div>
      </div>
    </div>
  );
}

const sinTildes = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

function Buscador({ mapa }: { mapa: MapLibreMap | null }) {
  const [indice, setIndice] = useState<Entrada[]>([]);
  const [texto, setTexto] = useState('');
  const [activo, setActivo] = useState(0);
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    fetch('./buscar.json')
      .then((r) => (r.ok ? r.json() : []))
      .then(setIndice)
      .catch(() => setIndice([]));
  }, []);

  const resultados = useMemo(() => {
    const q = sinTildes(texto.trim());
    if (q.length < 2) return [];
    const empieza: Entrada[] = [];
    const contiene: Entrada[] = [];
    for (const e of indice) {
      const n = sinTildes(e.n);
      if (n.startsWith(q)) empieza.push(e);
      else if (n.includes(q)) contiene.push(e);
    }
    return [...empieza, ...contiene].slice(0, 8);
  }, [texto, indice]);

  const ir = (e: Entrada) => {
    setTexto(e.n);
    setAbierto(false);
    if (!mapa) return;
    const fuente = mapa.getSource('app-busqueda') as GeoJSONSource | undefined;
    if (e.p) {
      fuente?.setData({ type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: e.p } });
      mapa.flyTo({ center: e.p, zoom: 18, duration: 900, essential: true });
    } else if (e.b) {
      fuente?.setData({ type: 'FeatureCollection', features: [] });
      mapa.fitBounds(
        [
          [e.b[0], e.b[1]],
          [e.b[2], e.b[3]],
        ],
        { padding: 60, maxZoom: 18, duration: 900 },
      );
    }
  };

  return (
    <div className="buscador">
      <label htmlFor="buscar" className="buscador-etiqueta">
        Buscar en Bagua
      </label>
      <div className="buscador-campo">
        <Search size={18} aria-hidden="true" />
        <input
          id="buscar"
          type="search"
          autoComplete="off"
          placeholder="Calle, colegio, hotel..."
          value={texto}
          role="combobox"
          aria-expanded={abierto && resultados.length > 0}
          aria-controls="buscar-lista"
          onChange={(ev) => {
            setTexto(ev.target.value);
            setActivo(0);
            setAbierto(true);
          }}
          onFocus={() => setAbierto(true)}
          onBlur={() => setTimeout(() => setAbierto(false), 150)}
          onKeyDown={(ev) => {
            if (ev.key === 'ArrowDown') {
              ev.preventDefault();
              setActivo((a) => Math.min(a + 1, resultados.length - 1));
            } else if (ev.key === 'ArrowUp') {
              ev.preventDefault();
              setActivo((a) => Math.max(a - 1, 0));
            } else if (ev.key === 'Enter' && resultados[activo]) ir(resultados[activo]);
            else if (ev.key === 'Escape') setAbierto(false);
          }}
        />
      </div>
      {abierto && texto.trim().length >= 2 && (
        <ul id="buscar-lista" className="buscador-lista" role="listbox">
          {resultados.length === 0 && <li className="buscador-vacio">Sin resultados para «{texto}»</li>}
          {resultados.map((e, i) => (
            <li key={`${e.n}-${i}`} role="option" aria-selected={i === activo}>
              <button type="button" onMouseDown={(ev) => ev.preventDefault()} onClick={() => ir(e)}>
                <span>{e.n}</span>
                <small>{e.t}</small>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Detalle({ seleccion }: { seleccion: Seleccion | null }) {
  if (!seleccion)
    return <p className="detalle-vacio">Toca un edificio, una calle o un lugar para ver sus datos.</p>;
  const nombre = seleccion.propiedades.nombre;
  const filas = Object.entries(seleccion.propiedades).filter(
    ([k, v]) => k in ETIQUETA && k !== 'nombre' && v !== null && v !== '' && v !== undefined,
  );
  return (
    <div className="detalle" aria-live="polite">
      <p className="detalle-tipo">{TITULO[seleccion.tabla]}</p>
      <h2>{typeof nombre === 'string' && nombre ? nombre : 'Sin nombre'}</h2>
      {filas.length > 0 && (
        <dl>
          {filas.map(([k, v]) => (
            <div key={k}>
              <dt>{ETIQUETA[k]}</dt>
              <dd>{traducir(k, v)}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

function App() {
  const [mapa, setMapa] = useState<MapLibreMap | null>(null);
  const [tema, setTema] = useState<MapTheme>('bagua');
  const [vista, setVista] = useState<Vista>('2d');
  const [modo3d, setModo3d] = useState<Modo3d>('clasico');
  const [seleccion, setSeleccion] = useState<Seleccion | null>(null);
  const [panel, setPanel] = useState(false);
  const [satelite, setSatelite] = useState(true);
  const nivel = useMemo(() => nivelEquipo(), []);
  const recorte = useMemo(() => capasRecortadas(nivel), [nivel]);
  const cargando = !mapa;

  // Marca del resultado de búsqueda, encima de todo.
  useEffect(() => {
    if (!mapa) return;
    const agregar = () => {
      if (mapa.getSource('app-busqueda')) return;
      mapa.addSource('app-busqueda', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
      mapa.addLayer({
        id: 'app-busqueda',
        type: 'circle',
        source: 'app-busqueda',
        paint: {
          'circle-radius': 9,
          'circle-color': '#e9b949',
          'circle-stroke-color': '#14523f',
          'circle-stroke-width': 3,
        },
      });
    };
    // Créditos plegados detrás del botón i: no tapan el mapa.
    const plegar = () =>
      mapa.getContainer().querySelector(".maplibregl-ctrl-attrib")?.classList.remove("maplibregl-compact-show");
    plegar();
    mapa.once("idle", plegar);
    if (mapa.isStyleLoaded()) agregar();
    mapa.on('styledata', agregar);
    return () => {
      mapa.off('styledata', agregar);
    };
  }, [mapa]);

  // Foto satelital bajo calles y edificios: el suelo, los techos y los árboles reales.
  const opacidades = useRef(new Map<string, unknown>());
  useEffect(() => {
    if (!mapa) return;
    const aplicar = () => {
      if (!mapa.getLayer('bm-vias-borde')) return;
      if (!mapa.getSource('app-satelite')) {
        mapa.addSource('app-satelite', {
          type: 'raster',
          tiles: [SATELITE],
          // Fuera de equipos potentes, teselas de 512: un cuarto de pedidos y de dibujos.
          tileSize: nivel === 'alto' ? 256 : 512,
          // En Bagua Esri solo tiene foto hasta el zoom 17; más cerca devuelve un relleno blanco.
          maxzoom: 17,
          attribution: 'Imágenes © Esri, Maxar, Earthstar Geographics',
        });
        mapa.addLayer(
          { id: 'app-satelite', type: 'raster', source: 'app-satelite', paint: { 'raster-fade-duration': 0 } },
          'bm-vias-borde',
        );
      }
      // Solo se toca lo que cambia: cada cambio vuelve a disparar styledata.
      const ver = (capa: string, visible: boolean) => {
        const v = visible ? 'visible' : 'none';
        if (recorte.has(capa)) return;
        if (mapa.getLayer(capa) && (mapa.getLayoutProperty(capa, 'visibility') ?? 'visible') !== v)
          mapa.setLayoutProperty(capa, 'visibility', v);
      };
      ver('app-satelite', satelite);
      for (const capa of SUELO) ver(capa, !satelite);
      const ciudad = vista !== '2d' && modo3d === 'ciudad';
      ver('bm-edificios-sombra', !satelite && !ciudad);
      for (const capa of ARBOLES) ver(capa, !satelite && vista !== '2d' && !ciudad);
      // Huellas casi transparentes para ver el techo real, pero se pueden seguir tocando.
      for (const capa of HUELLAS) {
        if (!mapa.getLayer(capa)) continue;
        const actual = mapa.getPaintProperty(capa, 'fill-opacity');
        if (satelite && actual !== TENUE) {
          opacidades.current.set(capa, actual);
          mapa.setPaintProperty(capa, 'fill-opacity', TENUE);
        } else if (!satelite && actual === TENUE && opacidades.current.has(capa)) {
          mapa.setPaintProperty(capa, 'fill-opacity', opacidades.current.get(capa) as number);
        }
      }
    };
    aplicar();
    mapa.on('styledata', aplicar);
    return () => {
      mapa.off('styledata', aplicar);
    };
  }, [mapa, satelite, tema, vista, modo3d, nivel, recorte]);

  const ciudadDetallada = modo3d === 'ciudad';
  return (
    <div className="app" data-panel={panel ? 'abierto' : 'cerrado'}>
      <aside className="panel" aria-label="Panel de BAGIS">
        <header className="marca">
          <img className="marca-icono" src="./icono-96.webp" alt="" width={44} height={44} />
          <h1>BAGIS</h1>
          <p>Mapa urbano de Bagua, Amazonas</p>
          <button
            type="button"
            className="panel-alternar"
            aria-expanded={panel}
            aria-controls="panel-opciones"
            onClick={() => setPanel((p) => !p)}
          >
            <SlidersHorizontal size={18} aria-hidden="true" />
            {panel ? 'Ocultar' : 'Opciones'}
          </button>
        </header>

        <Buscador mapa={mapa} />

        <div id="panel-opciones" className="panel-opciones">
          <section aria-labelledby="t-detalle">
            <h2 id="t-detalle" className="titulo-seccion">
              Selección
            </h2>
            <Detalle seleccion={seleccion} />
          </section>

          <section aria-labelledby="t-vista">
            <h2 id="t-vista" className="titulo-seccion">
              Vista
            </h2>
            <div className="segmentos" role="group" aria-labelledby="t-vista">
              {VISTAS.map((v) => (
                <button key={v.id} type="button" aria-pressed={vista === v.id} onClick={() => setVista(v.id)}>
                  {v.texto}
                </button>
              ))}
            </div>
            <label className="interruptor">
              <input type="checkbox" checked={satelite} onChange={(ev) => setSatelite(ev.target.checked)} />
              <span>Foto satelital, con el suelo y los techos reales</span>
            </label>
            <label className="interruptor">
              <input
                type="checkbox"
                checked={ciudadDetallada}
                onChange={(ev) => {
                  setModo3d(ev.target.checked ? 'ciudad' : 'clasico');
                  if (ev.target.checked && vista === '2d') setVista('3d');
                }}
              />
              <span>Ciudad detallada, con techos, árboles y tráfico</span>
            </label>
          </section>

          <section aria-labelledby="t-tema">
            <h2 id="t-tema" className="titulo-seccion">
              Estilo del mapa
            </h2>
            <div className="temas" role="radiogroup" aria-labelledby="t-tema">
              {THEME_NAMES.map((t) => {
                const p = MAP_THEMES[t].palette;
                return (
                  <button
                    key={t}
                    type="button"
                    role="radio"
                    aria-checked={tema === t}
                    onClick={() => setTema(t)}
                  >
                    <span
                      className="muestra"
                      aria-hidden="true"
                      style={{
                        background: `linear-gradient(135deg, ${p.fondo} 0 45%, ${p.edificio} 45% 70%, ${p.troncal} 70%)`,
                      }}
                    />
                    {NOMBRE_TEMA[t]}
                  </button>
                );
              })}
            </div>
          </section>

          <footer className="pie">
            Cartografía de Overture Maps y OpenStreetMap. Hecho por{' '}
            <a href="https://raser.pe/">RASER</a>.
          </footer>
        </div>
      </aside>

      <main className="lienzo">
        <Bagis
          datos={DATOS}
          tema={tema}
          onTema={setTema}
          vista={vista}
          onVista={setVista}
          modo3d={modo3d}
          onModo3d={setModo3d}
          controles={false}
          selectorTema={false}
          leyenda={false}
          ficha={false}
          onSeleccion={(s) => {
            setSeleccion(s);
            if (s) setPanel(true);
          }}
          onMapa={setMapa}
        />
        <Portada visible={cargando} />
        <div className="mandos" role="toolbar" aria-label="Navegación del mapa">
          <button type="button" aria-label="Acercar" disabled={!mapa} onClick={() => mapa?.zoomIn()}>
            <Plus size={18} />
          </button>
          <button type="button" aria-label="Alejar" disabled={!mapa} onClick={() => mapa?.zoomOut()}>
            <Minus size={18} />
          </button>
          <button
            type="button"
            aria-label="Volver a la Plaza de Armas"
            disabled={!mapa}
            onClick={() => mapa?.flyTo({ center: CENTRO, zoom: 16.2, duration: 900, essential: true })}
          >
            <Crosshair size={18} />
          </button>
          <button
            type="button"
            aria-label="Norte arriba"
            disabled={!mapa}
            onClick={() => mapa?.easeTo({ bearing: 0, duration: 600 })}
          >
            <Compass size={18} />
          </button>
        </div>
      </main>
    </div>
  );
}

// Guarda en el equipo lo ya descargado: la próxima visita abre al instante y sin conexión.
if (import.meta.env.PROD && 'serviceWorker' in navigator)
  window.addEventListener('load', () => {
    void navigator.serviceWorker.register('./sw.js').catch(() => undefined);
  });

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
