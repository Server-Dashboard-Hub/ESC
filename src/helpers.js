// ============================================================
// Reine Hilfsfunktionen & State-Umwandlung (Firebase-Baum <-> App-State) – ändert sich praktisch nie
// ============================================================
import { KEY } from './data.js';

// Standard-Hallen (greifen, wenn in der Datenbank keine Halle/Kapazität steht)
export const VENUE_DEFAULTS = {
  "2027_main": ["Arena Burgas", "geplant ca. 12.000 Zuschauer"],
  "2026_main": ["Stadthalle", "ca. 11.000 Zuschauer"],
  "2026_junior": ["MFCC", "ca. 4.000 Zuschauer"],
  "2026_asia": ["IdeaLive Arena", "über 4.000 Zuschauer"],
  "2025_main": ["St. Jakobshalle", "6.500 Zuschauer"],
  "2025_junior": ["Gymnastic Hall", "knapp 1.300 Zuschauer"],
  "2024_main": ["Malmö Arena", "ca. 7.500 Zuschauer"],
  "2024_junior": ["Caja Mágica", "knapp 7.000 Zuschauer"],
  "2023_main": ["M&S Bank Arena", "ca. 6.000 Zuschauer"],
  "2023_junior": ["Palais Nikaïa", "ca. 5.000 Zuschauer"],
  "2022_main": ["PalaOlimpico", "ca. 7.000 Zuschauer"],
  "2022_junior": ["Demirchyan Arena", "6.000 Plätze"],
  "2021_main": ["Rotterdam Ahoy", "3.500 Zuschauer"],
  "2021_junior": ["Seine Musicale", "ca. 4.250 Zuschauer"],
};


export const esc = (s) => String(s ? s : "");

export const idx = (id) => +String(id).split("-").pop();

// Bild-Pfad auflösen: "esc2026asia.png" oder "/Bilder/esc2026asia.png" -> "./Bilder/esc2026asia.png"
export const resolveBgImage = (p) => {
  if (!p) return "";
  const v = String(p).trim();
  if (!v) return "";
  if (/^https?:\/\//i.test(v)) return v;
  const clean = v.replace(/^\.?\/+/, "").replace(/^Bilder\//, "");
  return "./Bilder/" + clean;
};

// ---------- POINT COLOR (pc) ----------
// Merkt sich den Zustand des Bewertungs-Popups, falls die App es neu aufbaut (kein erneutes Einblenden)
export const RD_CACHE = { key: null, t: 0, val: null, nq: false };

export const pc = (p) => {
  // Die 12: Königliches Lila mit hellem Glow (edel, ohne Animationen)
  if (Number(p) === 12) {
    return "background:linear-gradient(160deg, #d8b4fe 0%, #a855f7 30%, #6b21a8 80%, #3b0764 100%);" +
      "color:rgba(255,255,255,0.8);text-shadow:0 0 2px rgba(0,0,0,0.95), 0 1px 2px rgba(0,0,0,0.9), 1px 0 0 rgba(0,0,0,0.55), -1px 0 0 rgba(0,0,0,0.55), 0 0 6px rgba(0,0,0,0.55);" +
      "border:1.5px solid #f3e8ff;" +
      "box-shadow:0 0 20px rgba(168,85,247,0.6), 0 4px 12px rgba(59,7,100,0.6), inset 0 1px 0 rgba(255,255,255,0.5), inset 0 -2px 5px rgba(0,0,0,0.5);";
  }
  
  // Die 10: Gold, Glow und Tiefe
  if (Number(p) === 10) {
    return "background:linear-gradient(160deg, #ffecb3 0%, #ffd166 50%, #f5b93a 100%);" +
      "color:rgba(255,255,255,0.8);text-shadow:0 0 2px rgba(0,0,0,0.95), 0 1px 2px rgba(0,0,0,0.9), 1px 0 0 rgba(0,0,0,0.55), -1px 0 0 rgba(0,0,0,0.55), 0 0 6px rgba(0,0,0,0.55);" +
      "border:1.5px solid #fff4c9;" +
      "box-shadow:0 0 18px rgba(255,209,102,0.55), 0 3px 10px rgba(180,120,0,0.35), inset 0 1.5px 0 rgba(255,255,255,0.7), inset 0 -2px 5px rgba(150,90,0,0.35);";
  }

  // Basisfarben (etwas satter für edleren Look)
  const colors = {
    1: "#e0233c", 2: "#ec5a4a", 3: "#f28d80", 4: "#f8bfb5", 5: "#f5f5f5",
    6: "#d0ebdc", 7: "#a4dcb6", 8: "#62c68a", 9: "#1aa85e"
  };
  
  // Dunklere Versionen der Farben für den Verlauf
  const darkColors = {
    1: "#8f0f26", 2: "#b8352a", 3: "#c25f52", 4: "#d4968b", 5: "#c9c9c9",
    6: "#8dc0a1", 7: "#66b283", 8: "#3a9f60", 9: "#0b7a40"
  };

  // Border-Farben (dunkler & farbiger – kein weißer Rand mehr)
  const borderColors = {
    1: "#ff6a7e", 2: "#ff9a8c", 3: "#ffb5aa", 4: "#ffd7d0", 5: "#b0b0b0",
    6: "#e0f4e8", 7: "#bbe9ca", 8: "#8cdaa9", 9: "#4fd48a"
  };

  const bg = colors[p] || "#f5f5f5";
  const darkBg = darkColors[p] || "#c9c9c9";
  const borderCol = borderColors[p] || "#b0b0b0";
  const textColor = "rgba(255,255,255,0.8)";

  return `background: linear-gradient(160deg, ${bg} 0%, ${darkBg} 100%);` +
    `color: ${textColor};` +
    // Der neue, edle Schatten: Ein dunkler Schatten direkt unter dem Text für Kontrast, plus ein feiner weißer Glow oben für den 3D-Look
    `text-shadow: 0 0 2px rgba(0,0,0,0.95), 0 1px 2px rgba(0,0,0,0.9), 1px 0 0 rgba(0,0,0,0.55), -1px 0 0 rgba(0,0,0,0.55), 0 0 6px rgba(0,0,0,0.55);` +
    `border: 1.5px solid ${borderCol};` +
    // Der Box-Schatten sorgt dafür, dass die Kachel selbst noch etwas tiefer und runder wirkt
    `box-shadow: 0 4px 12px rgba(0,0,0,0.5), 0 2px 4px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.5), inset 0 -3px 6px rgba(0,0,0,0.3);`;
};

// ---------- HELPERS ----------
export const fresh = () => ({
  jury: [{id:"j1",name:"Livin"},{id:"j2",name:"Tabi"},{id:"j3",name:"Poki"},{id:"j4",name:"Kiri"}],
  songs: [], years: [], ratings: {}, pred: {}, qualPred: {}, liveState: {},
  battleHidden: false,
  autoHardReset: false,
  livePredictionMode: false,
  boycotted: {}
});

export const loadState = () => {
  try {
    const d = JSON.parse(localStorage.getItem(KEY));
    if (d && d.jury) { d.qualPred = d.qualPred || {}; d.liveState = d.liveState || {}; return d; }
  } catch (e) {}
  return fresh();
};

export const sortShowsList = (list) => {
  return list.sort((a, b) => {
    const na = (a.customNo !== undefined && a.customNo !== null && a.customNo !== "") ? parseFloat(a.customNo) : idx(a.id);
    const nb = (b.customNo !== undefined && b.customNo !== null && b.customNo !== "") ? parseFloat(b.customNo) : idx(b.id);
    if (!isNaN(na) && !isNaN(nb)) return na - nb;
    return String(na).localeCompare(String(nb));
  });
};

export const toTree = (S) => {
  const t = { jury:{}, songs:{}, years:{}, ratings:S.ratings, pred:S.pred, qualPred:S.qualPred, liveState:S.liveState, battleHidden: S.battleHidden || false, autoHardReset: S.autoHardReset || false, livePredictionMode: S.livePredictionMode || false, boycotted: S.boycotted || {} };
  for (let i = 0; i < S.jury.length; i++) t.jury[S.jury[i].id] = { name: S.jury[i].name };
  for (let i = 0; i < S.songs.length; i++) { const x = S.songs[i]; t.songs[x.id] = { cc: x.cc, artist: x.artist, title: x.title, year: x.year }; }
  for (let i = 0; i < S.years.length; i++) {
    const y = S.years[i];
    const o = { year: y.year, suffix: y.suffix, city: y.city, hostCc: y.hostCc, venue: y.venue, capacity: y.capacity, splitAfter: y.splitAfter, showDates: y.showDates, bgImage: y.bgImage, shows: {} };
    for (const sh in y.shows) {
      o.shows[sh] = {};
      const shList = y.shows[sh];
      for (let k = 0; k < shList.length; k++) {
        const e = shList[k];
        o.shows[sh][e.id] = { e: 1, n: e.customNo, songId: e.songId, place: e.place, dq: e.dq, autoFinal: e.autoFinal };
      }
    }
    t.years[y.id] = o;
  }
  return t;
};

export const flat = (o, p, out) => {
  p = p || ""; out = out || {};
  for (const k in o) {
    const v = o[k], q = p ? p + "/" + k : k;
    if (v && typeof v === "object") flat(v, q, out);
    else if (v !== undefined && v !== null && v !== "") out[q] = v;
  }
  return out;
};

export const fromTree = (t) => {
  const r = fresh(), ju = t.jury || {};
  for (let i = 0; i < r.jury.length; i++) {
    if (ju[r.jury[i].id] && ju[r.jury[i].id].name) r.jury[i].name = ju[r.jury[i].id].name;
  }
  r.songs = [];
  const tSongs = t.songs || {};
  for (const id in tSongs) {
    if (tSongs.hasOwnProperty(id)) r.songs.push(Object.assign({ id }, tSongs[id]));
  }
  r.years = [];
  const tYears = t.years || {};
  for (const id in tYears) {
    if (tYears.hasOwnProperty(id)) {
      const o = tYears[id]; const shows = {};
      if (o.shows) {
        for (const sh in o.shows) {
          if (o.shows.hasOwnProperty(sh)) {
            const shObj = o.shows[sh] || {}; const arr = [];
            for (const id2 in shObj) {
              if (shObj.hasOwnProperty(id2)) {
                const e = shObj[id2];
                arr.push({ id: id2, songId: e.songId, place: e.place, customNo: e.n, dq: e.dq, autoFinal: e.autoFinal });
              }
            }
            sortShowsList(arr); shows[sh] = arr;
          }
        }
      }
      r.years.push({ id, year: +o.year || +id.split("_")[0], suffix: o.suffix || "", city: o.city, hostCc: o.hostCc, venue: o.venue || (VENUE_DEFAULTS[id] || [])[0], capacity: o.capacity || (VENUE_DEFAULTS[id] || [])[1], splitAfter: o.splitAfter, showDates: o.showDates || {}, bgImage: o.bgImage, shows });
    }
  }
  r.years.sort((a, b) => b.year - a.year || b.id.localeCompare(a.id));
  r.ratings = t.ratings || {}; r.pred = t.pred || {}; r.qualPred = t.qualPred || {}; r.liveState = t.liveState || {};
  r.battleHidden = !!t.battleHidden;
  r.autoHardReset = !!t.autoHardReset;
  r.livePredictionMode = !!t.livePredictionMode;
  r.boycotted = t.boycotted || {};
  return r;
};

// Farbverlauf für Battle-Abweichungen (besseres System)
export const pcDiff = (d) => {
  if (d >= 20) return "background: linear-gradient(135deg, #ff0000, #800000); color: #fff; border: 2.5px solid #ff6666; text-shadow: 0 1px 3px rgba(0,0,0,0.8); box-shadow: 0 0 15px rgba(255,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.3);";
  if (d >= 15) return "background: linear-gradient(135deg, #d90000, #660000); color: #fff; border: 2.5px solid #ff4d4d; text-shadow: 0 1px 3px rgba(0,0,0,0.8); box-shadow: 0 4px 12px rgba(217,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.3);";
  if (d >= 11) return "background: linear-gradient(135deg, #b45309, #78350f); color: #fff; border: 2.5px solid #f59e0b; text-shadow: 0 1px 3px rgba(0,0,0,0.8); box-shadow: 0 4px 12px rgba(180,83,9,0.4), inset 0 1px 0 rgba(255,255,255,0.2);";
  if (d >= 8)  return "background: linear-gradient(135deg, #f97316, #c2410c); color: #fff; border: 2.5px solid #fdba74; text-shadow: 0 1px 3px rgba(0,0,0,0.8); box-shadow: 0 4px 12px rgba(249,115,22,0.4), inset 0 1px 0 rgba(255,255,255,0.3);";
  if (d >= 5)  return "background: linear-gradient(135deg, #facc15, #ca8a04); color: #422006; border: 2.5px solid #fef08a; text-shadow: 0 1px 2px rgba(255,255,255,0.6); box-shadow: 0 4px 12px rgba(250,204,21,0.4), inset 0 1px 0 rgba(255,255,255,0.5);";
  if (d >= 3)  return "background: linear-gradient(135deg, #86efac, #22c55e); color: #052e16; border: 2.5px solid #bbf7d0; text-shadow: 0 1px 2px rgba(255,255,255,0.6); box-shadow: 0 4px 12px rgba(34,197,94,0.4), inset 0 1px 0 rgba(255,255,255,0.5);";
  return "background: linear-gradient(135deg, #4ade80, #16a34a); color: #fff; border: 2.5px solid #86efac; text-shadow: 0 1px 3px rgba(0,0,0,0.6); box-shadow: 0 4px 12px rgba(22,163,74,0.4), inset 0 1px 0 rgba(255,255,255,0.4);";
};

// AVG-Anzeige: ab 10 nur "10", Schrift passt sich der Länge an
export const fmtAvg = (a) => (a >= 9.95 && a <= 10.1 ? "10" : a.toFixed(1));

export const avgFont = (t) => (t.length >= 4 ? "0.85rem" : undefined);

export const escH = (x) => String(x == null ? "" : x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// ---- Wettbewerbs-Typ (über das Suffix): normaler ESC, Asia, Junior ----
export const contestType = (y) => {
  const t = String((y && y.suffix) || "").toLowerCase();
  if (t.indexOf("junior") !== -1 || t.indexOf("jesc") !== -1) return "junior";
  if (t.indexOf("asia") !== -1) return "asia";
  return "esc";
};

export const CONTEST_TYPES = [["esc", "Eurovision"], ["asia", "Asia"], ["junior", "Junior"]];

export const typeSuffix = (t) => (t === "asia" ? "Asia" : t === "junior" ? "Junior" : "");

// ============================================================
// UTIL: Style-String zu React-Style-Objekt
// ============================================================
export function parseStyleString(str) {
  if (!str) return {};
  const obj = {};
  str.split(";").forEach((rule) => {
    const [key, ...rest] = rule.split(":");
    if (!key || !rest.length) return;
    const prop = key.trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    obj[prop] = rest.join(":").trim();
  });
  return obj;
}
