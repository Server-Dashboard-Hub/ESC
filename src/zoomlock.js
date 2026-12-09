// Haelt die Seite bei Browser-Zoom und jeder Fensterbreite gleich gross:
// Das Layout hat eine feste Breite (REF) und wird per CSS-zoom genau auf die Fensterbreite skaliert.
// Gilt nur fuer Geraete mit Maus (pointer:fine); Touch-Geraete behalten das responsive Layout.
const REF = 1900;
const isDesktop = () => window.matchMedia('(pointer:fine)').matches;

function applyZoomLock() {
  const root = document.documentElement;
  root.style.zoom = '';
  if (!isDesktop()) { root.classList.remove('zl'); return; }
  root.classList.add('zl');
  const w = root.clientWidth;
  if (w < 50) return;
  root.style.zoom = (w / REF).toFixed(4);
}

applyZoomLock();
window.addEventListener('resize', applyZoomLock);
window.addEventListener('load', applyZoomLock);

/** Aktueller Skalierungsfaktor. Maus-Koordinaten (clientX/Y, getBoundingClientRect) durch diesen Wert teilen, um CSS-Pixel zu erhalten. */
export const getZoom = () => parseFloat(document.documentElement.style.zoom) || 1;
