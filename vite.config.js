import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';

// Alle Bilder aus dem Ordner "Bilder" (fuer die Bildauswahl beim Hintergrundbild).
// Neue Bilder: Dev-Server neu starten bzw. neu bauen (upload.ps1 macht das automatisch).
const BILDER = (() => {
  try {
    return fs.readdirSync(new URL('./Bilder', import.meta.url))
      .filter((f) => /\.(png|jpe?g|webp|gif|avif|svg)$/i.test(f))
      .sort((a, b) => a.localeCompare(b, 'de', { numeric: true }));
  } catch { return []; }
})();

export default defineConfig({
  plugins: [react({ babel: { compact: true } })], // compact: verhindert die [BABEL]-Meldung bei der großen App.jsx
  define: { __ESC_BILDER__: JSON.stringify(BILDER) },
  base: '/ESC/', // WICHTIG: Der Name deines GitHub-Repositories!
  build: {
    sourcemap: false,
    // React in eine eigene Datei: bleibt bei App-Updates im Browser-Cache
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
        },
      },
    },
  },
});
