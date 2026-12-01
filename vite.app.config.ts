import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { bagis } from './vite.mjs';

// La web de BAGIS (raser.pe/bagis/): `npm run app` para desarrollar, `npm run app:build` para publicar.
// Rutas relativas: la carpeta dist-app/ funciona colgada de cualquier ruta.
export default defineConfig({
  root: 'app',
  base: './',
  plugins: [react(), bagis({ base: '/datos/', ciudades: ['bagua'] })],
  server: { host: '127.0.0.1', port: 5181 },
  build: { outDir: '../dist-app', emptyOutDir: true, target: 'es2022' },
});
