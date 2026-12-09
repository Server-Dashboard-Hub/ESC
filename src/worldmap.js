// ============================================================
// Weltkarte: Geodaten laden, Projektion, Farbskala – ändert sich praktisch nie
// ============================================================

// ---- Weltkarte: Daten, Projektion, Farben ----
export let MAP_GEO = null;

export let MAP_GEO_PROMISE = null;

export const loadMapGeo = () => {
  if (MAP_GEO) return Promise.resolve(MAP_GEO);
  if (!MAP_GEO_PROMISE) {
    const urls = [
      "https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@master/geojson/ne_50m_admin_0_countries.geojson",
      "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson",
    ];
    MAP_GEO_PROMISE = (async () => {
      for (const u of urls) {
        try {
          const r = await fetch(u);
          if (!r.ok) continue;
          MAP_GEO = await r.json();
          return MAP_GEO;
        } catch (err) { /* nächste URL */ }
      }
      MAP_GEO_PROMISE = null;
      return null;
    })();
  }
  return MAP_GEO_PROMISE;
};

export const MAP_ZONES = {
  eu: { lon0: -25, lon1: 50, lat0: 30, lat1: 71.5 },
  world: { lon0: -170, lon1: 180, lat0: -56, lat1: 80 },
};

export const MAP_MICRO = { mt: [14.4, 35.9], sm: [12.46, 43.94], ad: [1.52, 42.55], mc: [7.42, 43.73], li: [9.55, 47.16] };

export const mapMerc = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI / 180) / 2));

export const MAP_PATH_CACHE = {};

export const buildMapPaths = (zone) => {
  if (MAP_PATH_CACHE[zone]) return MAP_PATH_CACHE[zone];
  if (!MAP_GEO) return null;
  const z = MAP_ZONES[zone];
  const W = 1000;
  const k = W / ((z.lon1 - z.lon0) * Math.PI / 180);
  const yTop = mapMerc(z.lat1), yBot = mapMerc(z.lat0);
  const H = Math.round(k * (yTop - yBot));
  const px = (lon) => (lon - z.lon0) * Math.PI / 180 * k;
  const py = (lat) => (yTop - mapMerc(Math.max(-84, Math.min(84, lat)))) * k;
  const feats = [];
  MAP_GEO.features.forEach((f) => {
    const p = f.properties || {};
    const cc = String(p.ISO_A2_EH && p.ISO_A2_EH !== "-99" ? p.ISO_A2_EH : (p.ISO_A2 || "")).toLowerCase();
    const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
    let d = "";
    polys.forEach((poly) => {
      let minLon = 999, maxLon = -999, minLat = 999, maxLat = -999;
      poly[0].forEach((pt) => {
        if (pt[0] < minLon) minLon = pt[0]; if (pt[0] > maxLon) maxLon = pt[0];
        if (pt[1] < minLat) minLat = pt[1]; if (pt[1] > maxLat) maxLat = pt[1];
      });
      if (maxLon < z.lon0 || minLon > z.lon1 || maxLat < z.lat0 || minLat > z.lat1) return;
      if (cc === "fr" && (minLon < -20 || maxLon > 30)) return; // Französisch-Guayana & Co. ausblenden
      poly.forEach((ring) => {
        let seg = "", lx = -1e9, ly = -1e9, cnt = 0;
        ring.forEach((pt, i) => {
          const x = px(pt[0]), y = py(pt[1]);
          if (i && i < ring.length - 1 && (x - lx) * (x - lx) + (y - ly) * (y - ly) < 0.3) return;
          seg += (cnt ? "L" : "M") + x.toFixed(1) + "," + y.toFixed(1);
          lx = x; ly = y; cnt++;
        });
        if (cnt > 2) d += seg + "Z";
      });
    });
    if (d) feats.push({ cc, name: p.NAME || cc, d });
  });
  MAP_PATH_CACHE[zone] = { W, H, feats, px, py };
  return MAP_PATH_CACHE[zone];
};

export const MAP_STOPS = [[0, [230, 58, 46]], [0.5, [245, 245, 245]], [1, [71, 178, 101]]];

export const mapColor = (t) => {
  t = Math.max(0, Math.min(1, t));
  for (let i = 1; i < MAP_STOPS.length; i++) {
    if (t <= MAP_STOPS[i][0]) {
      const a = MAP_STOPS[i - 1], b = MAP_STOPS[i];
      const u = (t - a[0]) / (b[0] - a[0]);
      const c = a[1].map((v, j) => Math.round(v + (b[1][j] - v) * u));
      return "rgb(" + c[0] + "," + c[1] + "," + c[2] + ")";
    }
  }
  return "rgb(71,178,101)";
};

export const ratingColor = (avg) => mapColor((avg - 1) / 9);

// ---- Einzelne Länder als eingeblendete Mini-Karte (z. B. Australien, Kanada) ----
export const MAP_INSET_CACHE = {};

export const buildMapInset = (cc) => {
  if (MAP_INSET_CACHE[cc]) return MAP_INSET_CACHE[cc];
  if (!MAP_GEO) return null;
  const feat = MAP_GEO.features.find((f) => {
    const p = f.properties || {};
    const c = String(p.ISO_A2_EH && p.ISO_A2_EH !== "-99" ? p.ISO_A2_EH : (p.ISO_A2 || "")).toLowerCase();
    return c === cc;
  });
  if (!feat) return null;
  const polys = feat.geometry.type === "Polygon" ? [feat.geometry.coordinates] : feat.geometry.coordinates;
  const bb = (poly) => {
    let a = 999, b = -999, c = 999, d = -999;
    poly[0].forEach((pt) => { if (pt[0] < a) a = pt[0]; if (pt[0] > b) b = pt[0]; if (pt[1] < c) c = pt[1]; if (pt[1] > d) d = pt[1]; });
    return { a, b, c, d, area: (b - a) * (d - c) };
  };
  const boxes = polys.map(bb);
  const big = Math.max(...boxes.map((x) => x.area));
  const keep = polys.filter((_, i) => boxes[i].area >= big * 0.04);
  const kb = keep.map(bb);
  const lon0 = Math.min(...kb.map((x) => x.a)), lon1 = Math.max(...kb.map((x) => x.b));
  const lat0 = Math.min(...kb.map((x) => x.c)), lat1 = Math.max(...kb.map((x) => x.d));
  const yTop = mapMerc(lat1), yBot = mapMerc(lat0);
  const spanX = (lon1 - lon0) * Math.PI / 180, spanY = yTop - yBot;
  const k = 150 / Math.max(spanX, spanY * 1.6);
  const W = Math.max(40, Math.round(spanX * k)), H = Math.max(30, Math.round(spanY * k));
  const px = (lon) => (lon - lon0) * Math.PI / 180 * k;
  const py = (lat) => (yTop - mapMerc(Math.max(-84, Math.min(84, lat)))) * k;
  let d = "";
  keep.forEach((poly) => {
    poly.forEach((ring) => {
      let seg = "", lx = -1e9, ly = -1e9, cnt = 0;
      ring.forEach((pt, i) => {
        const x = px(pt[0]), y = py(pt[1]);
        if (i && i < ring.length - 1 && (x - lx) * (x - lx) + (y - ly) * (y - ly) < 0.3) return;
        seg += (cnt ? "L" : "M") + x.toFixed(1) + "," + y.toFixed(1);
        lx = x; ly = y; cnt++;
      });
      if (cnt > 2) d += seg + "Z";
    });
  });
  MAP_INSET_CACHE[cc] = d ? { W, H, d, name: (feat.properties || {}).NAME || cc } : null;
  return MAP_INSET_CACHE[cc];
};
