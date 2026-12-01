import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Compilación de la librería: dist/bagis.js y dist/bagis.css. React, MapLibre y las demás
// dependencias quedan fuera del paquete: las instala el proyecto que usa bagis.
const externo = [
  'react',
  'react-dom',
  'react/jsx-runtime',
  'maplibre-gl',
  'pmtiles',
  'lucide-react',
  '@radix-ui/react-dropdown-menu',
];

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2022',
    outDir: 'dist',
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: {
      entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
      formats: ['es'],
      fileName: () => 'bagis.js',
      cssFileName: 'bagis',
    },
    rolldownOptions: {
      external: (id) => externo.some((e) => id === e || id.startsWith(`${e}/`)),
    },
  },
});
