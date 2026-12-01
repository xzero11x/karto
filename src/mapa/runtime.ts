// MapLibre y el protocolo PMTiles se cargan bajo demanda y se registran una sola vez.
let pmtilesRegistered = false;
let workerSet = false;

/** Carga MapLibre, fija su worker (la primera vez) y registra el protocolo pmtiles://. */
export async function loadMapRuntime(workerUrl: string) {
  const [maplibre, pmtiles] = await Promise.all([import('maplibre-gl'), import('pmtiles')]);
  if (!workerSet) {
    maplibre.setWorkerUrl(workerUrl);
    // MapLibre usa un solo worker fuera de Safari: todas las teselas se procesan en fila. Con 2 o
    // 3 se reparten y el mapa aparece antes y responde mejor al moverse.
    const nucleos = typeof navigator === 'undefined' ? 4 : navigator.hardwareConcurrency || 4;
    maplibre.setWorkerCount(Math.min(3, Math.max(2, Math.floor(nucleos / 2))));
    workerSet = true;
  }
  if (!pmtilesRegistered) {
    maplibre.addProtocol('pmtiles', new pmtiles.Protocol().tile);
    pmtilesRegistered = true;
  }
  return maplibre;
}
