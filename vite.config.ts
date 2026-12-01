import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { bagis } from './vite.mjs';

// Demo para desarrollar el mapa: `npm run dev`. La librería se compila con vite.lib.config.ts.
export default defineConfig({
  root: 'demo',
  plugins: [react(), bagis()],
  server: { port: 5180 },
});
