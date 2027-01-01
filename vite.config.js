import { defineConfig } from 'vite';

const port = Number(process.env.PORT) || 3100;

// Brickhaven builds to a fully relative dist/ so the same bundle works from a
// LAN server, a static file host, or inside the Capacitor Android shell.
export default defineConfig({
  base: './',
  server: { host: '0.0.0.0', port, strictPort: true },
  preview: { host: '0.0.0.0', port, strictPort: true },
  build: {
    target: 'es2020',
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    chunkSizeWarningLimit: 1500,
  },
});
