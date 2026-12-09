// ============================================================
// Stabile Basis-Styles (Battle-Tabelle, Grundlayout, Gewinner/Live-Slide) – ändert sich selten
// ============================================================

// ============================================================
// BATTLE TABLE — fixes Layout (kein Verschieben mehr möglich)
// ============================================================
export const BATTLE_TABLE_CSS = `
/* ===== BATTLE TABLE — TRANSPARENT ===== */
.battle-table {
  background: linear-gradient(145deg, rgba(25,14,52,0.68) 0%, rgba(10,5,22,0.78) 100%) !important;
  table-layout: fixed !important;
  border-collapse: separate !important;
  border-spacing: 0 !important;
  border: 1px solid rgba(94,58,168,0.3) !important;
  border-radius: 18px !important;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.05), 0 8px 24px rgba(0,0,0,0.4) !important;
  overflow: hidden !important;
}
.battle-table thead tr th {
  background: transparent !important;
  border-bottom: none !important;
  height: 40px !important;
  position: relative;
}
.battle-table tbody tr,
.battle-table tbody td {
  background: transparent !important;
  border-bottom: none !important;
  height: 54px !important; 
  padding: 0 4px !important; 
  vertical-align: middle !important;
  position: relative;
}

/* Sanfter Fade für die horizontalen Trennlinien in der Battle-Tabelle */
.battle-table thead tr th::after {
  content: "";
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 1px;
  background: linear-gradient(to right, transparent, var(--line) 15%, var(--line) 85%, transparent);
  pointer-events: none;
}
.battle-table tbody tr td::after {
  content: "";
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 1px;
  background: linear-gradient(to right, transparent, rgba(94, 58, 168, 0.2) 15%, rgba(94, 58, 168, 0.2) 85%, transparent);
  pointer-events: none;
}
.battle-table tbody tr:hover td {
  background: rgba(255, 255, 255, 0.03) !important;
}

/* WICHTIG: Der Flaggen-Overlay im ersten <td> soll nicht die ganze Zelle füllen */
.battle-table tbody tr td:first-child > div:first-child {
  /* das ist der Flaggen-Gradient-Wrapper — bleibt, aber wir brauchen keinen BG-Div mehr */
}

.battle-input {
  width: 38px !important;
  height: 38px !important;
  text-align: center;
  background: var(--panel2-solid) !important;
  border: 1px solid var(--line) !important;
  border-radius: 8px;
  padding: 0;
  font-family: var(--number-font);
  font-size: 1.4rem !important;
  color: var(--ink);
  display: block;
  margin: 0 auto;
  transition: all 0.2s ease;
}
.battle-input.dup { border-color: var(--red); color: #ffb3c1; }
.battle-input:focus { outline: none; border-color: var(--gold); }

/* Edle Podiums-Farben für die Tipps (unabhängig davon, wem sie gehören) */
.battle-input.podium-1 {
  background: linear-gradient(180deg, rgba(255,209,102,0.15) 0%, rgba(40,24,82,0.9) 100%) !important;
  border: 1.5px solid rgba(255,209,102,0.8) !important;
  color: var(--gold) !important;
  box-shadow: 0 0 14px rgba(255,209,102,0.3), inset 0 1px 0 rgba(255,255,255,0.15) !important;
  text-shadow: 0 0 8px rgba(255,209,102,0.5);
}
.battle-input.podium-2 {
  background: linear-gradient(180deg, rgba(229,229,229,0.12) 0%, rgba(40,24,82,0.9) 100%) !important;
  border: 1.5px solid rgba(229,229,229,0.6) !important;
  color: #e5e5e5 !important;
  box-shadow: 0 0 12px rgba(229,229,229,0.2), inset 0 1px 0 rgba(255,255,255,0.1) !important;
  text-shadow: 0 0 6px rgba(255,255,255,0.4);
}
.battle-input.podium-3 {
  background: linear-gradient(180deg, rgba(205,127,50,0.15) 0%, rgba(40,24,82,0.9) 100%) !important;
  border: 1.5px solid rgba(205,127,50,0.7) !important;
  color: #e5a56b !important;
  box-shadow: 0 0 12px rgba(205,127,50,0.25), inset 0 1px 0 rgba(255,255,255,0.1) !important;
  text-shadow: 0 0 6px rgba(205,127,50,0.4);
}

/* ===== ECHTER PLATZ (rechts) — edler "Stempel"-Look, hebt sich von den Tipps ab ===== */
.actual-place-input {
  width: 46px !important;
  height: 42px !important;
  font-size: 1.3rem !important;
  font-weight: 800 !important;
  font-family: var(--number-font) !important;
  text-align: center !important;
  border-radius: 10px !important;
  padding: 0 !important;
  color: #ffecb3 !important;
  background: linear-gradient(180deg, #3a2a10 0%, #1a1106 50%, #0a0702 100%) !important;
  border: 2px solid rgba(255, 209, 102, 0.7) !important;
  box-shadow: 
    inset 0 1px 0 rgba(255, 230, 150, 0.3),
    inset 0 -2px 6px rgba(0, 0, 0, 0.8),
    0 0 12px rgba(255, 209, 102, 0.15) !important;
  text-shadow: 0 0 10px rgba(255, 209, 102, 0.5) !important;
  transition: all 0.2s ease !important;
}

.actual-place-input:focus {
  outline: none !important;
  border-color: #fff6cc !important;
  box-shadow: 
    inset 0 1px 0 rgba(255, 230, 150, 0.4),
    inset 0 -2px 6px rgba(0, 0, 0, 0.8),
    0 0 20px rgba(255, 209, 102, 0.6) !important;
}

.actual-place-input.actual-1 {
  background: linear-gradient(180deg, #ffecb3 0%, #ffd166 40%, #d4a017 100%) !important;
  color: #2a1a00 !important;
  border: 2px solid #fff6cc !important;
  box-shadow: 
    inset 0 2px 0 rgba(255,255,255,0.7),
    inset 0 -3px 6px rgba(150,90,0,0.5),
    0 0 24px rgba(255, 209, 102, 0.7),
    0 4px 12px rgba(180, 120, 0, 0.4) !important;
  text-shadow: 0 1px 0 rgba(255,255,255,0.5) !important;
  font-size: 1.5rem !important;
}

.actual-place-input.actual-2 {
  background: linear-gradient(180deg, #ffffff 0%, #e5e5e5 40%, #a3a3a3 100%) !important;
  color: #1d1d1d !important;
  border: 2px solid #ffffff !important;
  box-shadow: 
    inset 0 2px 0 rgba(255,255,255,0.9),
    inset 0 -3px 6px rgba(80,80,80,0.4),
    0 0 20px rgba(229, 229, 229, 0.5),
    0 4px 12px rgba(0,0,0,0.4) !important;
  text-shadow: 0 1px 0 rgba(255,255,255,0.6) !important;
  font-size: 1.5rem !important;
}

.actual-place-input.actual-3 {
  background: linear-gradient(180deg, #f5c896 0%, #e5a56b 40%, #a0522d 100%) !important;
  color: #2a1500 !important;
  border: 2px solid #f5c896 !important;
  box-shadow: 
    inset 0 2px 0 rgba(255,255,255,0.5),
    inset 0 -3px 6px rgba(100,50,10,0.5),
    0 0 20px rgba(205, 127, 50, 0.5),
    0 4px 12px rgba(0,0,0,0.4) !important;
  text-shadow: 0 1px 0 rgba(255,255,255,0.4) !important;
  font-size: 1.5rem !important;
}

.battle-diff-cell {
  display: inline-block !important;
  width: 38px !important;
  height: 38px !important;
  line-height: 38px !important;
  text-align: center !important;
  border-radius: 8px !important;
  font-family: var(--number-font) !important;
  font-size: 1.4rem !important;
  padding: 0 !important;
  vertical-align: middle !important;
}
.battle-table th.col-tipp, .battle-table td.col-tipp { width: 50px !important; text-align: center; }
.battle-table th.col-abw, .battle-table td.col-abw { width: 50px !important; text-align: center; }
.battle-table th.col-place, .battle-table td.col-place { width: 50px !important; text-align: center; }

/* === Live Prediction Battle – Einblend-Animation === */
@keyframes livePredEnter {
  0%   { opacity: 0; transform: translateY(14px) scale(0.99); }
  60%  { opacity: 1; }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes livePredBubble {
  0%   { opacity: 0; transform: translateY(8px) scale(0.94); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes livePredTable {
  0%   { opacity: 0; transform: translateY(10px); }
  100% { opacity: 1; transform: translateY(0); }
}

.live-pred-enter {
  animation: livePredEnter 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.live-pred-bubble {
  animation: livePredBubble 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}
.live-pred-table {
  animation: livePredTable 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: 0.15s;
}

/* === Duplikat-Markierung für den Platz-Input === */
.actual-place-input.dup {
  border-color: var(--red) !important;
  color: #ffb3c1 !important;
  box-shadow:
    inset 0 1px 0 rgba(255, 200, 200, 0.15),
    inset 0 -2px 6px rgba(0, 0, 0, 0.7),
    0 0 16px rgba(255, 77, 109, 0.5) !important;
}
.actual-place-input.dup:focus {
  border-color: #ff6b85 !important;
  box-shadow:
    inset 0 1px 0 rgba(255, 200, 200, 0.2),
    inset 0 -2px 6px rgba(0, 0, 0, 0.7),
    0 0 22px rgba(255, 77, 109, 0.75) !important;
}

/* ===== PREDICTIONS & SCOREBOARD — NEUES DESIGN ===== */
.pd-top { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px; margin-bottom: 22px; }

/* Podium / Rangliste */
.pd-podium { display: flex; gap: 12px; flex-wrap: wrap; max-width: 1250px; margin: 0 auto 26px; }
.pd-pod {
  flex: 1 1 170px; max-width: 300px; position: relative;
  display: flex; align-items: center; gap: 14px; padding: 14px 18px;
  border-radius: 18px;
  background: linear-gradient(145deg, rgba(30,18,60,0.92) 0%, rgba(15,8,32,0.97) 100%);
  border: 1px solid rgba(94,58,168,0.4);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.05), 0 6px 18px rgba(0,0,0,0.4);
}
.pd-pod.p1 {
  flex: 1.4 1 240px;
  border: 1.5px solid rgba(255,209,102,0.75);
  background: linear-gradient(145deg, rgba(80,50,20,0.55) 0%, rgba(15,8,32,0.97) 100%);
  box-shadow: inset 0 1px 0 rgba(255,230,150,0.25), 0 0 28px rgba(255,209,102,0.25), 0 6px 18px rgba(0,0,0,0.5);
}
.pd-pod.p2 { border-color: rgba(229,229,229,0.55); }
.pd-pod.p3 { border-color: rgba(205,127,50,0.6); }
.pd-pod-medal { font-size: 1.7rem; line-height: 1; flex-shrink: 0; filter: drop-shadow(0 2px 6px rgba(0,0,0,0.6)); }
.pd-pod-rank { font-family: var(--number-font); font-size: 1.5rem; color: var(--muted); width: 28px; text-align: center; flex-shrink: 0; }
.pd-pod-info { display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1; }
.pd-pod-name { font-family: var(--display); font-weight: 800; font-size: 1rem; color: var(--ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.pd-pod-sub { font-family: var(--display); font-size: 0.6rem; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted-dim); white-space: nowrap; }
.pd-pod.p1 .pd-pod-sub { color: var(--gold); }
.pd-pod-score { font-family: var(--number-font); font-size: 2.1rem; line-height: 1; color: var(--cyan); text-shadow: 0 0 12px rgba(34,211,238,0.35); }
.pd-pod.p1 .pd-pod-score { font-size: 2.6rem; color: var(--gold); text-shadow: 0 0 16px rgba(255,209,102,0.5); }

/* Board + Zeilen */
.pd-scroll { overflow-x: auto; padding: 4px 4px 8px; }
.pd-board { display: flex; flex-direction: column; gap: 8px; min-width: 860px; max-width: 1250px; margin: 0 auto; }
.pd-grid {
  display: grid;
  grid-template-columns: minmax(230px, 1.7fr) repeat(var(--jc, 4), minmax(104px, 1fr)) 84px;
  column-gap: 8px; align-items: center;
}
.pd-head {
  padding: 0 14px;
  font-family: var(--display); font-size: 0.68rem; font-weight: 800;
  letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted);
}
.pd-head > div { text-align: center; }
.pd-head small { display: block; font-size: 0.52rem; letter-spacing: 0.1em; color: var(--muted-dim); margin-top: 1px; }

.pd-row {
  position: relative; overflow: hidden; padding: 7px 14px; border-radius: 16px;
  background: linear-gradient(180deg, rgba(38,21,74,0.94) 0%, rgba(19,10,39,0.95) 55%, rgba(10,5,20,0.97) 100%);
  border: 1px solid rgba(148,94,255,0.3);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.1), inset 0 -2px 4px rgba(0,0,0,0.5), 0 4px 14px rgba(0,0,0,0.45);
  transition: border-color 0.2s ease-out, box-shadow 0.2s ease-out;
}
.pd-row::before {
  content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 300px;
  background-image: var(--flag-url); background-size: cover; background-position: center;
  opacity: 0.7;
  mask-image: linear-gradient(to right, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 100%);
  -webkit-mask-image: linear-gradient(to right, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 100%);
  pointer-events: none; z-index: 0;
}
.pd-row > * { position: relative; z-index: 1; }
.pd-row:hover {
  border-color: rgba(168,85,247,0.65);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.14), inset 0 -2px 4px rgba(0,0,0,0.5), 0 8px 22px rgba(0,0,0,0.55), 0 0 18px rgba(168,85,247,0.12);
}
.pd-row.pd-gold {
  border-color: rgba(255,209,102,0.85);
  background: linear-gradient(160deg, rgba(58,42,16,0.96) 0%, rgba(26,17,6,0.97) 60%, rgba(13,8,3,0.98) 100%);
  box-shadow: inset 0 1px 0 rgba(255,230,150,0.3), 0 0 24px rgba(255,209,102,0.35), 0 4px 14px rgba(0,0,0,0.5);
}
.pd-row.pd-silver { border-color: rgba(229,229,229,0.6); }
.pd-row.pd-bronze { border-color: rgba(205,127,50,0.7); }

.pd-song { display: flex; align-items: center; gap: 12px; min-width: 0; }
.pd-cc {
  font-family: var(--display); font-size: 0.6rem; font-weight: 800;
  background: rgba(5,3,15,0.85); color: var(--ink);
  padding: 3px 6px; border-radius: 5px; border: 1px solid rgba(255,255,255,0.18);
  letter-spacing: 0.1em; flex-shrink: 0;
}
.pd-song-text { display: flex; flex-direction: column; min-width: 0; line-height: 1.15; }
.pd-song-title {
  font-family: var(--display); font-weight: 700; font-size: 0.92rem; color: var(--ink);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  text-shadow: 0 1px 3px rgba(0,0,0,0.9);
}
.pd-gold .pd-song-title { color: #fff3d1; }
.pd-song-artist {
  font-size: 0.75rem; color: #cfc3ee; font-weight: 500;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  text-shadow: 0 1px 3px rgba(0,0,0,0.9);
}
.pd-cell { display: flex; align-items: center; justify-content: center; gap: 6px; }
.pd-cell .hidden-pred { width: 38px; text-align: center; }

/* Scoreboard */
.sc-toolbar { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px; max-width: 1250px; margin: 0 auto 18px; }
.sc-jurors { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; max-width: 1250px; margin: 0 auto 22px; }
.sc-juror {
  display: flex; flex-direction: column; align-items: center; gap: 2px;
  min-width: 150px; padding: 10px 20px; border-radius: 16px;
  background: linear-gradient(145deg, rgba(30,18,60,0.95) 0%, rgba(15,8,32,0.98) 100%);
  border: 1px solid rgba(94,58,168,0.4);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3);
}
.sc-juror-name { font-family: var(--display); font-size: 0.68rem; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted); }
.sc-juror-pts { font-family: var(--number-font); font-size: 1.7rem; line-height: 1.1; }
.sc-juror-pts small { font-family: var(--display); font-size: 0.6rem; font-weight: 800; letter-spacing: 0.1em; color: var(--muted-dim); margin-left: 4px; }
.sc-juror-nq { font-size: 0.68rem; font-weight: 700; }

.sc-grid {
  display: grid;
  grid-template-columns: 48px minmax(220px, 1.7fr) repeat(var(--jc, 4), 44px) 64px 64px 86px;
  column-gap: 10px; align-items: center;
}
.sc-rank {
  width: 34px; height: 34px; display: grid; place-items: center; border-radius: 50%;
  font-family: var(--number-font); font-size: 1.1rem; color: var(--muted);
  background: rgba(5,3,15,0.6); border: 1px solid rgba(255,255,255,0.1);
}
.pd-gold .sc-rank { color: #2a1a00; background: linear-gradient(160deg, #ffecb3, #ffd166 60%, #d4a017); border-color: #fff6cc; box-shadow: 0 0 14px rgba(255,209,102,0.5); }
.pd-silver .sc-rank { color: #1d1d1d; background: linear-gradient(160deg, #ffffff, #a3a3a3); border-color: #ffffff; }
.pd-bronze .sc-rank { color: #2a1500; background: linear-gradient(160deg, #f5c896, #a0522d); border-color: #f5c896; }

.sc-tile {
  position: relative; width: 44px; height: 44px; display: grid; place-items: center;
  border-radius: 12px; font-family: var(--number-font); font-size: 1.3rem; line-height: 1;
}
.sc-tile.empty {
  background: rgba(5,3,15,0.5); color: var(--muted-dim);
  border: 1px dashed rgba(255,255,255,0.12); font-family: var(--body); font-size: 0.9rem;
}
.sc-nq {
  position: absolute; bottom: -5px; right: -5px;
  font-family: var(--display); font-size: 0.5rem; font-weight: 900; letter-spacing: 0.06em;
  padding: 1px 5px; border-radius: 999px; line-height: 1.4;
  background: linear-gradient(135deg, #ff4d6d, #dc2626); color: #fff;
  border: 1px solid rgba(255,255,255,0.3); text-shadow: none;
  box-shadow: 0 1px 4px rgba(0,0,0,0.6);
}
.sc-num { text-align: center; font-family: var(--number-font); font-size: 1.35rem; color: var(--cyan); }
.sc-avg { color: var(--ink); }
.pd-gold .sc-num { color: var(--gold); text-shadow: 0 0 10px rgba(255,209,102,0.4); }
.sc-place { text-align: center; font-family: var(--display); font-weight: 700; color: var(--ink); }

/* ===== KOMPAKTE ZEILEN + PERSONEN-SPALTEN (überschreibt die Werte weiter oben) ===== */
.pd-board { gap: 5px; }
.pd-row { padding: 3px 12px; border-radius: 12px; }
.pd-song { gap: 10px; }
.pd-cc { font-size: 0.55rem; padding: 2px 5px; }
.pd-song-text { line-height: 1.1; }
.pd-song-title { font-size: 0.84rem; }
.pd-song-artist { font-size: 0.68rem; }

/* Predictions: jede Person = eigene farbige Spalte (Tipp + Abw. zusammen) */
.pd-grid {
  grid-template-columns: minmax(210px, 1.6fr) repeat(var(--jc, 4), minmax(92px, 1fr)) 60px;
  column-gap: 8px;
}
.pd-head { padding: 0 13px; }
.pd-head-j {
  display: flex; flex-direction: column; align-items: center; gap: 2px;
  padding: 4px 6px 3px; border-radius: 10px;
  background: rgba(var(--pc, 148,94,255), 0.16);
  border: 1px solid rgba(var(--pc, 148,94,255), 0.5);
}
.pd-head-j b {
  font-family: var(--display); font-size: 0.7rem; font-weight: 800;
  letter-spacing: 0.12em; text-transform: uppercase;
  color: rgb(var(--pc, 148,94,255));
  max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.pd-head-j span {
  display: grid; grid-template-columns: 36px 36px; column-gap: 4px; justify-content: center;
  font-size: 0.5rem; letter-spacing: 0.1em; color: var(--muted);
}
.pd-head-j i { font-style: normal; text-align: center; }
.pd-cell {
  display: grid; grid-template-columns: 36px 36px; column-gap: 4px;
  justify-content: center; align-items: center;
  padding: 2px 5px; border-radius: 10px;
  background: rgba(var(--pc, 148,94,255), 0.1);
  border: 1px solid rgba(var(--pc, 148,94,255), 0.38);
}
.pd-cell .battle-input { width: 36px !important; height: 28px !important; font-size: 1.05rem !important; border-radius: 7px; }
.pd-cell .battle-diff-cell { width: 36px !important; height: 28px !important; line-height: 24px !important; font-size: 1.05rem !important; border-radius: 7px !important; }
.pd-cell .hidden-pred { width: 36px; font-size: 0.9rem; }
.pd-place { display: flex; justify-content: center; align-items: center; }
.pd-row .pd-place .actual-place-input { width: 42px !important; height: 30px !important; font-size: 1.05rem !important; border-radius: 8px !important; }

/* Scoreboard: kompaktere Zeilen */
.sc-grid {
  grid-template-columns: 38px minmax(200px, 1.7fr) repeat(var(--jc, 4), 36px) 60px 56px 80px;
  column-gap: 8px;
}
.sc-rank { width: 26px; height: 26px; font-size: 0.95rem; }
.sc-tile { width: 36px; height: 30px; border-radius: 9px; font-size: 1.1rem; }
.sc-nq { font-size: 0.45rem; bottom: -4px; right: -4px; padding: 0 4px; }
.sc-num { font-size: 1.15rem; }

/* ===== PREDICTIONS: Tipp-Kachel vs. Abweichungs-Kachel ===== */
.pd-cell { grid-template-columns: 36px 28px; column-gap: 14px; position: relative; }
.pd-head-j span { grid-template-columns: 36px 28px; column-gap: 14px; }
.pd-cell::after {
  content: "›"; position: absolute; left: calc(50% + 4px); top: 50%;
  transform: translate(-50%, -52%);
  font-family: var(--display); font-size: 0.95rem; font-weight: 800; line-height: 1;
  color: rgba(var(--pc, 148,94,255), 0.9); pointer-events: none;
}
.pd-cell .battle-input {
  border-color: rgba(var(--pc, 148,94,255), 0.75) !important;
  background: rgba(8,4,20,0.78) !important;
  color: #fff;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.08), inset 0 -2px 4px rgba(0,0,0,0.5), 0 0 8px rgba(var(--pc, 148,94,255), 0.18);
}
.pd-cell .battle-input.podium-1 { background: linear-gradient(180deg, rgba(255,209,102,0.2) 0%, rgba(40,24,82,0.9) 100%) !important; border-color: rgba(255,209,102,0.85) !important; }
.pd-cell .battle-input.podium-2 { background: linear-gradient(180deg, rgba(229,229,229,0.16) 0%, rgba(40,24,82,0.9) 100%) !important; border-color: rgba(229,229,229,0.7) !important; }
.pd-cell .battle-input.podium-3 { background: linear-gradient(180deg, rgba(205,127,50,0.2) 0%, rgba(40,24,82,0.9) 100%) !important; border-color: rgba(205,127,50,0.8) !important; }
.pd-cell .battle-input.dup { border-color: var(--red) !important; }
.pd-cell .battle-diff-cell {
  display: inline-grid !important; place-items: center;
  width: 28px !important; height: 28px !important; line-height: 1 !important;
  border-radius: 50% !important; font-size: 0.95rem !important;
  border: 1.5px dashed rgba(255,255,255,0.16);
}

/* ===== FESTE ZEILENHÖHE (kein Springen bei leeren/boykottierten Songs) ===== */
.pd-row.pd-grid { height: 44px; }
.pd-row.sc-grid { height: 40px; }
.sc-num, .sc-place, .sc-rank { line-height: 1; }
.pd-song-text { overflow: hidden; }
.pd-song-title, .pd-song-artist { line-height: 1.15; }
.pd-song-title span { font-size: 0.7rem; line-height: 1; margin-right: 5px; }

/* ===== ✕-SYMBOL (statt NQ) ===== */
.xmark {
  display: inline-grid; place-items: center; width: 14px; height: 14px; border-radius: 50%; flex-shrink: 0;
  font-size: 0.5rem; font-weight: 900; line-height: 1; color: #fff;
  background: linear-gradient(135deg, #ff4d6d, #dc2626);
  box-shadow: 0 1px 4px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.3);
}
.sc-juror-nq { display: inline-flex; align-items: center; gap: 6px; }
.sc-nq { width: 14px; height: 14px; padding: 0; display: grid; place-items: center; border-radius: 50%; font-size: 0.55rem; line-height: 1; }
`;

export function injectBattleStyles() {
  // Style einmalig einfügen  
  if (typeof document !== "undefined" && !document.getElementById("battle-table-css")) {  
    const s = document.createElement("style");  
    s.id = "battle-table-css";  
    s.textContent = BATTLE_TABLE_CSS;  
    document.head.appendChild(s);  
  }
}

// Basis-CSS Teil A (Header, Bubbles, Themes)
export const BASE_CSS_A = `
:root{
  --bg:#05030d;
  --panel:rgba(22,13,46,0.92);
  --panel-solid:#160d2e;
  --panel2:rgba(34,19,66,0.85);
  --panel2-solid:#221342;
  --line:rgba(94,58,168,0.35);
  --line-strong:rgba(148,94,255,0.55);
  --ink:#f7f4ff;
  --muted:#a596d8;
  --muted-dim:#6f5fa3;
  --pink:#ff2d95;
  --cyan:#22d3ee;
  --violet:#a855f7;
  --gold:#ffd166;
  --green:#4ade80;
  --red:#ff4d6d;
  --blue:#3b82f6;
  --display:"Sora","Segoe UI",system-ui,sans-serif;
  --body:"Inter",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
  --number-font:"Protest Strike",sans-serif;
  --r-sm:10px; --r-md:16px; --r-lg:22px; --r-xl:28px;
  --shadow-panel:0 12px 32px rgba(0,0,0,0.5);
}
*{box-sizing:border-box}

::-webkit-scrollbar { width: 11px; height: 11px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, var(--violet), var(--pink));
  border-radius: 12px; border: 3px solid var(--bg);
}
::-webkit-scrollbar-thumb:hover { background: linear-gradient(180deg, var(--pink), var(--cyan)); }

html{background:var(--bg);scrollbar-width:none;-ms-overflow-style:none}
html::-webkit-scrollbar{display:none;width:0;height:0}
body{
  margin:0;font-family:var(--body);color:var(--ink);
  min-height:100vh;line-height:1.5;overflow-x:hidden;
  background:
    radial-gradient(1000px 500px at 50% -10%, rgba(255,45,149,.14), transparent 60%),
    radial-gradient(800px 450px at 90% 30%, rgba(168,85,247,.12), transparent 65%),
    var(--bg);
  
  /* NEU: Verhindert das blaue Markieren von Text beim Klicken/Ziehen */
  user-select: none;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
}

/* Erlaubt die Textauswahl wieder in Eingabefeldern (Inputs, Textareas) */
input, textarea {
  user-select: auto;
  -webkit-user-select: auto;
  -moz-user-select: auto;
  -ms-user-select: auto;
}

#app { transition: opacity 0.25s ease-out; }
#app.enter { animation: yearEnterAnim 0.35s ease-out backwards; }
@keyframes yearEnterAnim {
  0% { opacity: 0; transform: translateY(10px); }
  100% { opacity: 1; transform: none; }
}

@keyframes fadeUp { from{opacity:0; transform:translateY(6px);} to{opacity:1; transform:translateY(0);} }
@keyframes popIn { from{opacity:0; transform:scale(0.92);} to{opacity:1; transform:scale(1);} }
@keyframes pulse-dot {
  0%, 100% { box-shadow: 0 0 0 0 rgba(255,45,149,0.7); }
  50% { box-shadow: 0 0 0 8px rgba(255,45,149,0); }
}
@keyframes flashUpdate {
  0% { background-color: rgba(255,209,102,0.6); box-shadow: 0 0 20px rgba(255,209,102,0.9); transform: scale(1.06); }
  100% { background-color: transparent; box-shadow: none; transform: scale(1); }
}
@keyframes goldShine {
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
}
@keyframes liveBoxFlash {
  0% { border-color: var(--gold); box-shadow: 0 0 0 0 rgba(255,209,102,0.8), inset 0 0 20px rgba(255,209,102,0.4); transform: scale(1); }
  30% { border-color: #fff6cc; box-shadow: 0 0 32px 10px rgba(255,209,102,1), inset 0 0 30px rgba(255,209,102,0.6); transform: scale(1.06); }
  60% { border-color: var(--gold); box-shadow: 0 0 20px 4px rgba(255,209,102,0.6), inset 0 0 15px rgba(255,209,102,0.3); transform: scale(1.02); }
  100% { border-color: rgba(255,255,255,0.15); box-shadow: 0 4px 16px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1); transform: scale(1); }
}
.live-box-flash { animation: liveBoxFlash 1.4s ease-out; }
.flash-update { animation: flashUpdate 1.4s ease-out; }
@keyframes goldGlowPulse {
  0%, 100% { box-shadow:0 0 12px rgba(255,209,102,0.55), inset 0 1px 0 rgba(255,255,255,0.7), inset 0 -2px 4px rgba(180,120,0,0.25); }
  50%      { box-shadow:0 0 18px rgba(255,220,120,0.75), inset 0 1px 0 rgba(255,255,255,0.8), inset 0 -2px 4px rgba(180,120,0,0.3); }
}
.tile[data-flash-key] {
  box-shadow: 0 2px 8px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.35), inset 0 -2px 6px rgba(0,0,0,0.15);
  background-image: linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 55%, rgba(0,0,0,0.12) 100%);
  background-blend-mode: overlay;
}
.tile[data-flash-key]:hover { box-shadow: 0 4px 14px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.45); }

.wrap{max-width:1600px;margin:0 auto;padding:0 20px 100px;position:relative;z-index:1}

/* ===== HEADER — clean, ohne Kachel ===== */
header{
  display:flex;
  justify-content:flex-end;
  align-items:center;
  gap:12px;
  flex-wrap:wrap;
  padding: 8px 0; /* Kein seitliches Padding, damit es mit dem Content fluchtet */
  margin: 8px 0 0;
  position: relative;
  background: transparent;
  border: none;
  box-shadow: none;
}

/* Wenn im Jahr: Header bleibt auch rechtsbündig */
header.header-with-logo {
  justify-content: flex-end;
}

.who{
  display:flex;
  align-items:center;
  gap:10px;
  color:var(--muted);
  font-size:.9rem;
  flex-wrap:wrap;
}

select, input, textarea{
  font:inherit;color:var(--ink);
  background:var(--panel2-solid);
  border:1px solid var(--line);
  border-radius:12px;padding:10px 14px;max-width:100%;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
select:hover, input:hover, textarea:hover { border-color: var(--line-strong); }
select:focus, input:focus, textarea:focus {
  outline:none;border-color:var(--pink);
  box-shadow:0 0 0 3px rgba(255,45,149,0.15);
}
button:focus-visible{outline:2px solid var(--gold);outline-offset:3px}

input[type=number]::-webkit-inner-spin-button,
input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
input[type=number] { -moz-appearance: textfield; }

input[type="checkbox"] {
  appearance: none; -webkit-appearance: none; width: 22px; height: 22px;
  background: var(--panel2-solid);border: 1.5px solid var(--line-strong);
  border-radius: 7px; cursor: pointer;display: inline-grid; place-content: center;
  transition: all 0.15s ease; vertical-align: middle; margin: 0; flex-shrink:0;
}
input[type="checkbox"]:checked {
  background: linear-gradient(135deg, var(--pink), var(--violet));
  border-color: var(--pink);
}
input[type="checkbox"]::before {
  content: ""; width: 11px; height: 6px;
  border-left: 2.5px solid #fff; border-bottom: 2.5px solid #fff;
  transform: rotate(-45deg) scale(0);transition: transform 0.15s ease-in-out; margin-top: -3px;
}
input[type="checkbox"]:checked::before { transform: rotate(-45deg) scale(1); }

button{
  font:inherit;cursor:pointer;border-radius:999px;
  border:1px solid var(--line);
  background:var(--panel2-solid);color:var(--ink);
  padding:9px 20px;font-weight:600;
  transition: transform .15s ease-out, box-shadow .15s ease-out, background-color .15s ease-out, border-color .15s ease-out, opacity .15s ease-out;
}
button:hover:not(:disabled){
  border-color:var(--line-strong);
  box-shadow:0 4px 12px rgba(255,45,149,.15);
}
button:active:not(:disabled){transform:scale(.96)}
button.primary{
  background:linear-gradient(135deg, #ff2d95 0%, #a855f7 100%);
  border-color:transparent;color:#fff;font-weight:700;
}
button.primary:hover:not(:disabled){filter:brightness(1.1)}
button.ghost{background:transparent}
button.danger{color:#ffb3c1;border-color:rgba(255,77,109,0.35)}
button.danger:hover:not(:disabled){border-color:var(--red);background:rgba(255,77,109,0.1)}
button.sm { padding: 5px 13px; font-size: 0.82rem; }
button:disabled{opacity:.35;cursor:not-allowed;transform:none!important;box-shadow:none!important}

.hero{
  font-family:var(--display);font-weight:800;
  font-size:clamp(2.4rem,calc(7 * var(--vw)),5rem);line-height:1.08;
  margin:52px 0 28px;letter-spacing:-0.03em;text-align:center;
  background:linear-gradient(135deg, #ff2d95 0%, #ffd166 35%, #a855f7 65%, #22d3ee 100%);
  background-size:200% 200%;
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
}

h2{font-family:var(--display);font-size:1.5rem;margin:0;letter-spacing:-0.015em;font-weight:800}
h3{font-family:var(--display);margin:0 0 12px;font-weight:700;letter-spacing:-0.01em}
.hint{color:var(--muted);margin:0 0 14px;font-size:.9rem;line-height:1.55}
.yeartitle{
  font-family:var(--display);font-weight:800;
  font-size:clamp(1.9rem,calc(4.8 * var(--vw)),3.2rem);
  margin:14px 0;letter-spacing:-0.025em;text-align:center;
  background:linear-gradient(135deg, #fff 0%, var(--gold) 60%, var(--pink) 100%);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
}

/* === Host-Pill (Jahr / Stadt / Flagge) REWORKED === */
.host-pill {
  display: inline-flex;
  align-items: center;
  margin: 12px auto 32px;
  padding: 10px 24px 10px 12px;
  background: linear-gradient(145deg, rgba(20, 10, 45, 0.95) 0%, rgba(10, 5, 22, 0.98) 100%);
  border: 1px solid rgba(148, 94, 255, 0.3);
  border-radius: 999px;
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.06),
    0 8px 24px rgba(0,0,0,0.5),
    0 0 20px rgba(168,85,247,0.1);
  position: relative;
}
.host-pill-flag {
  width: 46px; height: 46px;
  display: grid; place-items: center;
  background: rgba(0,0,0,0.4);
  border-radius: 50%;
  border: 1.5px solid rgba(148, 94, 255, 0.4);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.1), 0 0 16px rgba(168, 85, 247, 0.2);
  overflow: hidden;
  flex-shrink: 0;
}
.host-pill-flag img.flag {
  width: 32px !important; height: 22px !important;
  border-radius: 4px !important;
  box-shadow: 0 2px 6px rgba(0,0,0,0.6) !important;
}
.host-pill-divider {
  width: 1px;
  height: 28px;
  background: linear-gradient(to bottom, transparent, rgba(148, 94, 255, 0.3), transparent);
  margin: 0 16px;
}
.host-pill-text {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  line-height: 1.15;
  gap: 2px;
}
.host-pill-cc {
  font-family: var(--display);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.15em;
  color: var(--violet);
  text-transform: uppercase;
  text-shadow: 0 0 8px rgba(168, 85, 247, 0.4);
}
.host-pill-city {
  font-family: var(--display);
  font-size: 1.15rem;
  font-weight: 800;
  letter-spacing: -0.01em;
  color: #ffffff;
  text-shadow: 0 2px 4px rgba(0,0,0,0.8);
}

/* ===== JAHR + HOST BUBBLE (kombiniert, groß, zentriert) ===== */
.year-host-bubble {
  display: inline-flex;
  align-items: center;
  gap: 20px;
  padding: 12px 34px 12px 26px;
  background:
    radial-gradient(circle at 20% 0%, rgba(168, 85, 247, 0.15) 0%, transparent 55%),
    radial-gradient(circle at 80% 100%, rgba(255, 45, 149, 0.08) 0%, transparent 55%),
    linear-gradient(145deg, rgba(25, 13, 52, 0.98) 0%, rgba(10, 5, 22, 1) 100%);
  border: 1px solid rgba(168, 85, 247, 0.4);
  border-radius: 999px;
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.08),
    inset 0 -2px 8px rgba(0,0,0,0.4),
    0 16px 40px rgba(0,0,0,0.55),
    0 0 36px rgba(168,85,247,0.18);
  margin: 0 auto;
  max-width: 100%;
  flex-wrap: wrap;
  justify-content: center;
  transition: all 0.25s ease;
}
.year-host-bubble:hover {
  border-color: rgba(255, 209, 102, 0.65);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.14),
    inset 0 -2px 8px rgba(0,0,0,0.4),
    0 20px 48px rgba(0,0,0,0.65),
    0 0 48px rgba(255, 209, 102, 0.28),
    0 0 64px rgba(168, 85, 247, 0.3);
  transform: translateY(-2px);
}

/* Flagge mittig als Hintergrund, links und rechts minimal ausgeblendet (beide Jahres-Bubbles) */
.year-host-bubble, .year-pin-bubble { isolation: isolate; position: relative; }
.year-host-bubble::before, .year-pin-bubble::before {
  content: "";
  position: absolute;
  top: 0; bottom: 0; right: 0;
  height: 100%;
  aspect-ratio: 3 / 2;
  border-radius: 0 999px 999px 0;
  z-index: -1;
  pointer-events: none;
  background-image: linear-gradient(rgba(8, 4, 18, 0.4), rgba(8, 4, 18, 0.4)), var(--flag-url, none);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  -webkit-mask-image: linear-gradient(270deg, #000 0%, #000 40%, transparent 100%);
  mask-image: linear-gradient(270deg, #000 0%, #000 40%, transparent 100%);
}

/* Edles Hover-Popup über dem Jahr */
.year-host-hover-popup {
  position: absolute;
  top: -38px;
  left: 50%;
  transform: translateX(-50%) translateY(10px);
  background: rgba(10, 5, 22, 0.95);
  border: 1px solid rgba(148, 94, 255, 0.4);
  padding: 6px 14px;
  border-radius: 8px;
  color: var(--muted);
  font-size: 0.75rem;
  font-weight: 700;
  font-family: var(--display);
  letter-spacing: 0.05em;
  opacity: 0;
  pointer-events: none;
  transition: all 0.2s ease;
  box-shadow: 0 4px 16px rgba(0,0,0,0.6);
  white-space: nowrap;
}
.year-host-bubble:hover .year-host-hover-popup {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}
.year-host-bubble-empty {
  gap: 14px;
  padding: 14px 28px;
}

/* Jahr als edler Präfix in der Bubble */
.year-host-year {
  font-family: var(--display);
  font-weight: 800;
  font-size: clamp(2rem, calc(4 * var(--vw)), 3rem);
  letter-spacing: -0.03em;
  line-height: 1;
  background: linear-gradient(135deg, #ffffff 0%, var(--gold) 55%, var(--pink) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 2px 8px rgba(0,0,0,0.4);
  white-space: nowrap;
}

/* Eleganter Trenner zwischen Jahr und Host */
.year-host-divider {
  width: 1px;
  height: 42px;
  background: linear-gradient(to bottom, transparent, rgba(148, 94, 255, 0.5), transparent);
  flex-shrink: 0;
}

/* Flagge im Kreis — PRÄSENT, edler Farbverlauf, kräftiger Glow */
.year-host-flag {
  width: 58px;
  height: 58px;
  display: grid;
  place-items: center;
  background:
    radial-gradient(circle at 30% 25%, rgba(255,255,255,0.18) 0%, transparent 55%),
    linear-gradient(145deg, rgba(60, 35, 110, 0.95) 0%, rgba(20, 10, 45, 1) 100%);
  border-radius: 50%;
  border: 2px solid rgba(168, 85, 247, 0.75);
  box-shadow:
    inset 0 2px 0 rgba(255,255,255,0.18),
    inset 0 -3px 8px rgba(0,0,0,0.5),
    0 6px 18px rgba(0,0,0,0.6),
    0 0 24px rgba(168, 85, 247, 0.55),
    0 0 40px rgba(168, 85, 247, 0.25);
  overflow: hidden;
  flex-shrink: 0;
  position: relative;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}
.year-host-bubble:hover .year-host-flag {
  transform: scale(1.06);
  border-color: rgba(255, 209, 102, 0.9);
  box-shadow:
    inset 0 2px 0 rgba(255,255,255,0.22),
    inset 0 -3px 8px rgba(0,0,0,0.5),
    0 8px 24px rgba(0,0,0,0.7),
    0 0 32px rgba(255, 209, 102, 0.55),
    0 0 56px rgba(168, 85, 247, 0.35);
}
.year-host-flag img.flag {
  width: 46px !important;
  height: 32px !important;
  border-radius: 6px !important;
  box-shadow:
    0 2px 8px rgba(0,0,0,0.75),
    0 0 0 1.5px rgba(255,255,255,0.28) !important;
  transition: transform 0.25s ease;
}
.year-host-bubble:hover .year-host-flag img.flag {
  transform: scale(1.05);
}

/* Land + Stadt rechts vom Trenner */
.year-host-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  line-height: 1.15;
  gap: 2px;
}
.year-host-cc {
  font-family: var(--display);
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.15em;
  color: var(--violet);
  text-transform: uppercase;
  text-shadow: 0 0 8px rgba(168, 85, 247, 0.4);
}
.year-host-city {
  font-family: var(--display);
  font-size: 1.3rem;
  font-weight: 800;
  letter-spacing: -0.01em;
  color: #ffffff;
  text-shadow: 0 2px 4px rgba(0,0,0,0.8);
}

/* Halle + Kapazität */
.venue-info{display:flex !important;flex-direction:column !important;align-items:flex-start;flex-wrap:nowrap;gap:5px;font-family:var(--display);min-width:0}
.venue-name{display:inline-flex;align-items:center;gap:7px;font-size:.92rem;font-weight:700;letter-spacing:.01em;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.85);min-width:0}
.venue-name svg{flex-shrink:0;width:15px;height:15px;color:var(--gold,#ffd166)}
.venue-name span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.venue-cap{display:inline-flex;align-self:inherit;width:fit-content;align-items:center;gap:6px;padding:3px 11px 3px 9px;border-radius:999px;font-size:.78rem;font-weight:700;letter-spacing:.02em;color:#fff;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);text-shadow:0 1px 2px rgba(0,0,0,.7);white-space:nowrap}
.venue-cap svg{width:14px;height:14px;opacity:.95}
.venue-yc{align-items:center;text-align:center;width:100%;gap:3px;margin-top:3px}
.venue-yc .venue-name{justify-content:center;max-width:100%;font-size:.78rem}
.venue-yc .venue-name svg{width:13px;height:13px}
.venue-yc .venue-cap{font-size:.66rem;padding:2px 9px 2px 7px}
.venue-up,.venue-hc{margin-top:7px}
.yc-hostcol{display:flex;flex-direction:column;align-items:center;gap:7px;min-width:0;max-width:100%;grid-column:1}
.yc-hostcol .yc-h{max-width:100%}
/* Jahres-Header: links unter dem Ort */
.year-host-text .venue-in-bubble{flex-direction:column;align-items:flex-start;gap:5px;margin-top:6px}
.year-host-text .venue-name{font-size:.95rem}

/* ===== ANGEPINNTE JAHRES-PILLE (erscheint, sobald die große Bubble aus dem Bild ist) ===== */
.year-pinbar {
  position: fixed;
  top: 12px; left: 0; right: 0;
  z-index: 60;
  display: flex;
  justify-content: center;
  pointer-events: none;
  opacity: 0;
  transform: translateY(-140%);
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.year-pinbar.is-visible {
  opacity: 1;
  transform: translateY(0);
}
.year-pinbar.is-visible .year-pin-bubble {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 22px;
  background:
    radial-gradient(circle at 12% 0%, rgba(168, 85, 247, 0.2) 0%, transparent 60%),
    linear-gradient(145deg, rgba(14, 7, 30, 0.82) 0%, rgba(5, 2, 12, 0.88) 100%);
  -webkit-backdrop-filter: blur(8px) saturate(1.4);
  backdrop-filter: blur(8px) saturate(1.4);
  border: 1px solid rgba(168, 85, 247, 0.38);
  border-radius: 999px;
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.1),
    0 8px 24px rgba(0,0,0,0.6),
    0 0 18px rgba(168, 85, 247, 0.12);
  cursor: pointer;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
.year-pin-bubble:hover {
  border-color: rgba(255, 209, 102, 0.5);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.22),
    0 8px 24px rgba(0,0,0,0.4),
    0 0 18px rgba(255, 209, 102, 0.14);
}
.year-pin-flag {
  width: 28px; height: 28px;
  display: grid; place-items: center;
  background: linear-gradient(145deg, rgba(60, 35, 110, 0.9) 0%, rgba(20, 10, 45, 1) 100%);
  border: 1px solid rgba(168, 85, 247, 0.6);
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  box-shadow: inset 0 0 0 1px rgba(0,0,0,0.25);
}
.year-pin-year {
  font-family: var(--display);
  font-weight: 800;
  font-size: 1.1rem;
  letter-spacing: -0.02em;
  line-height: 1;
  background: linear-gradient(135deg, #ffffff 0%, var(--gold) 60%, var(--pink) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  white-space: nowrap;
}
.year-pin-divider {
  width: 1px; height: 16px;
  background: linear-gradient(to bottom, transparent, rgba(148, 94, 255, 0.55), transparent);
  flex-shrink: 0;
}
.year-pin-text {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 7px;
  line-height: 1;
  height: 100%;
}
.year-pin-cc {
  font-family: var(--display);
  font-size: 0.58rem;
  font-weight: 800;
  letter-spacing: 0.16em;
  color: rgba(255, 255, 255, 0.62);
  text-transform: uppercase;
  line-height: 1;
  display: block;
  margin: 0;
  padding: 0;
}
.year-pin-city {
  font-family: var(--display);
  font-size: 0.85rem;
  font-weight: 800;
  letter-spacing: -0.005em;
  color: #fff;
  white-space: nowrap;
  line-height: 1;
  display: block;
  margin: 0;
  padding: 0;
}

.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:16px;margin-top:22px}
.card{
  background:var(--panel);border:1px solid var(--line);
  border-radius:var(--r-lg);padding:18px;
  box-shadow:var(--shadow-panel);
}

.yearcard{
  cursor:pointer;display:flex;flex-direction:column;gap:6px;
  padding:26px;min-height:140px;justify-content:center;
  transition:transform 0.2s ease-out, box-shadow 0.2s ease-out, border-color 0.2s ease-out;
  background: linear-gradient(145deg, rgba(30,18,60,0.95) 0%, rgba(15,8,32,0.98) 100%) !important;
  border: 1px solid rgba(168,85,247,0.15) !important;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.05), 0 8px 24px rgba(0,0,0,0.4) !important;
}
.yearcard:hover {
  border-color: rgba(255,45,149,0.4) !important;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.1), 0 12px 32px rgba(0,0,0,0.6), 0 0 20px rgba(255,45,149,0.15) !important;
  transform:translateY(-4px);
}
.yearcard b{
  font-family:var(--display);font-size:2.3rem;font-weight:800;
  background:linear-gradient(135deg, #fff 0%, var(--gold) 100%);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
  letter-spacing:-0.02em;
}
.yearcard span{color:var(--muted);font-size:.95rem;font-weight:500}

/* === Upcoming-Jahr: sanftes Gold-Glow === */
.yearcard.yearcard-upcoming {
  border: 1.5px solid rgba(255, 209, 102, 0.65) !important;
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.08),
    0 10px 32px rgba(0,0,0,0.55),
    0 0 28px rgba(255, 209, 102, 0.28) !important;
  background: linear-gradient(145deg, rgba(45,28,80,0.98) 0%, rgba(20,10,40,1) 100%) !important;
  position: relative;
}
.yearcard.yearcard-upcoming:hover {
  border-color: rgba(255, 209, 102, 0.95) !important;
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.12),
    0 14px 38px rgba(0,0,0,0.65),
    0 0 40px rgba(255, 209, 102, 0.45) !important;
}

.yearcard-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  font-family: var(--display);
  font-size: 0.66rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: #1d1d1d;
  background: linear-gradient(135deg, #ffd166 0%, #ffae00 100%);
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid #fff6cc;
  box-shadow: 0 2px 8px rgba(255,209,102,0.5), inset 0 1px 0 rgba(255,255,255,0.5);
  text-transform: uppercase;
}

/* === Live-Jahr: roter Rahmen-Glow === */
.yearcard.yearcard-live {
  border: 2px solid var(--red) !important;
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.1),
    0 0 24px rgba(255,77,109,0.55),
    0 0 48px rgba(255,77,109,0.25) !important;
  background: linear-gradient(145deg, rgba(80,15,30,0.6) 0%, rgba(30,8,16,0.95) 100%) !important;
  position: relative;
}
.yearcard.yearcard-live:hover {
  border-color: #ff6b85 !important;
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.15),
    0 0 36px rgba(255,77,109,0.85),
    0 0 72px rgba(255,77,109,0.4) !important;
}

.yearcard-live-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  display: inline-flex;
  align-items: center;
  font-family: var(--display);
  font-size: 0.66rem;
  font-weight: 900;
  letter-spacing: 0.12em;
  color: #fff;
  background: linear-gradient(135deg, #ff4d6d 0%, #d90000 100%);
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid #ffb3c1;
  box-shadow: 0 0 14px rgba(255,77,109,0.9), inset 0 1px 0 rgba(255,255,255,0.3);
  text-transform: uppercase;
}

/* Wenn BEIDES (upcoming UND live) → live gewinnt */
.yearcard.yearcard-live.yearcard-upcoming {
  border-color: var(--red) !important;
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.1),
    0 0 32px rgba(255,77,109,0.7),
    0 0 56px rgba(255,209,102,0.25) !important;
}
.yearcard.yearcard-live.yearcard-upcoming .yearcard-badge {
  display: none;
}

.fab{
  position:fixed;bottom:32px;right:32px;width:66px;height:66px;border-radius:50%;
  background:linear-gradient(135deg, var(--pink) 0%, var(--violet) 100%);
  color:#fff;font-size:2.3rem;display:grid;place-items:center;border:none;
  box-shadow:0 8px 24px rgba(255,45,149,0.5);z-index:100;cursor:pointer;padding:0;margin:0;font-weight:300;
  transition:transform 0.2s ease-out, box-shadow 0.2s ease-out;
}
.fab:hover{transform:scale(1.08) rotate(90deg);box-shadow:0 12px 32px rgba(255,45,149,0.7)}

`;

// Basis-CSS Teil B (Gewinner-Look, Live-Slide, Responsive)
export const BASE_CSS_B = `/* === WINNER (Platz 1) — edler dunkler Gold-Look === */
.row.winner{
  border: 1.5px solid rgba(255, 209, 102, 0.9);
  background:
    linear-gradient(160deg,
      #3a2a10 0%,
      #2b1e0a 35%,
      #1a1106 70%,
      #0d0803 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 230, 150, 0.35),
    inset 0 -2px 5px rgba(0,0,0,0.7),
    0 0 24px rgba(255, 209, 102, 0.5),
    0 0 56px rgba(255, 209, 102, 0.22),
    0 6px 20px rgba(0,0,0,0.6);
}
.row.winner:hover {
  border-color: #fff6cc;
  background:
    linear-gradient(160deg,
      #4a3618 0%,
      #352512 35%,
      #21170a 70%,
      #100a04 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 230, 150, 0.45),
    inset 0 -2px 5px rgba(0,0,0,0.7),
    0 0 32px rgba(255, 209, 102, 0.7),
    0 0 72px rgba(255, 209, 102, 0.3),
    0 8px 24px rgba(0,0,0,0.65);
}
.row.winner::before {
  /* Flagge im Originalfarben-Look (nur etwas satter) */
  opacity: 1;
  filter: saturate(1.15) brightness(1.05);
}
.row.winner .meta b{
  background:linear-gradient(135deg, #ffecb3 0%, #ffd166 40%, #ffae00 100%);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
  text-shadow: none;
}
.row.winner .meta > span:first-child {
  color: #fff3d1;
  text-shadow: 0 1px 3px rgba(0,0,0,0.95);
}
.row.winner .no {
  color: var(--gold);
  border-color: rgba(255, 209, 102, 0.7);
  background: linear-gradient(145deg, #3a2a10 0%, #1a1106 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 230, 150, 0.3),
    0 0 14px rgba(255, 209, 102, 0.45);
  opacity: 1;
}
.row.winner .cc-code {
  background: rgba(40, 26, 6, 0.95);
  border-color: rgba(255, 209, 102, 0.4);
  color: #fff3d1;
}
.row.out { 
  background: linear-gradient(180deg, #1a102e 0%, #0d0718 100%); 
  border-color: rgba(94, 58, 168, 0.2); 
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.05), inset 0 -2px 4px rgba(0,0,0,0.6);
  filter: saturate(0.7); /* leicht entsättigt, aber voll lesbar */
}
.row.out::before { filter: grayscale(1) !important; opacity: 0.45 !important; }
.row.out .meta span, .row.out .no, .row.out .cc-code { opacity: 1 !important; }
.row.out .meta > span:first-child { color: #d9d0f0; }
.row.out .row-content { opacity: 1; }
.row.out .pl { opacity: 1 !important; filter: none !important; }
.row.out .pl input {
  color: #8d8a99;
  background: linear-gradient(180deg, #1a1822 0%, #0f0d15 100%);
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.04), inset 0 -2px 4px rgba(0,0,0,0.6);
  text-shadow: none;
}
.row.dq{ opacity:0.3;filter:grayscale(1); background:rgba(255,77,109,0.06); border-color:rgba(255,77,109,0.4); border-left-width:3px; }
.row.autofinal-row{border-color:rgba(52,211,153,0.7)}
.row.aq-row { 
  background: linear-gradient(180deg, rgba(6, 78, 59, 0.6) 0%, rgba(4, 44, 34, 0.75) 50%, rgba(5, 12, 12, 0.96) 100%) !important;
  border-color: rgba(52, 211, 153, 0.7) !important;
  box-shadow: 
    inset 4px 0 0 #34d399,
    inset 0 1px 0 rgba(110, 231, 183, 0.18),
    inset 0 -2px 4px rgba(0, 0, 0, 0.6),
    0 4px 14px rgba(16, 185, 129, 0.18);
}
.row.aq-row:hover {
  border-color: rgba(110, 231, 183, 0.95) !important;
  box-shadow: 
    inset 4px 0 0 #6ee7b7,
    inset 0 1px 0 rgba(110, 231, 183, 0.25),
    inset 0 -2px 4px rgba(0, 0, 0, 0.6),
    0 8px 20px rgba(0, 0, 0, 0.5),
    0 0 24px rgba(16, 185, 129, 0.35);
}

.live-mode-banner{ background:var(--panel); border-radius:var(--r-xl);padding:24px;margin-bottom:22px; box-shadow:var(--shadow-panel); display:flex;flex-direction:column;gap:16px; border:1px solid var(--line); }
.live-header{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--line);padding-bottom:16px;flex-wrap:wrap;gap:12px}
.live-header h2{color:#fff;margin:0;font-size:1.3rem;display:flex;align-items:center;gap:12px}
.live-dot{ display:inline-block;width:12px;height:12px;border-radius:50%; background:var(--red); animation:pulse-dot 1.6s ease-in-out infinite; }
.live-current-card{ background: linear-gradient(135deg, rgba(255,209,102,0.1) 0%, rgba(255,45,149,0.05) 50%, rgba(34,211,238,0.05) 100%), rgba(22,13,46,0.6); border:1.5px solid rgba(255,209,102,0.4); border-radius:20px;padding:28px; display:flex;align-items:center;justify-content:space-between; flex-wrap:wrap;gap:18px; position:relative;overflow:hidden; box-shadow:0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.15); }
.live-cc-badge { position: absolute; top: 50%; left: 24px; transform: translateY(-50%); font-family: var(--display); font-size: 0.9rem; font-weight: 800; background: rgba(5,3,15,0.85); color: var(--ink); padding: 6px 12px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.2); letter-spacing: 0.1em; z-index: 2; }
/* ===== LIVE SONG SLIDE — Richtung: vorwärts (▶) = raus links, rein von rechts ===== */
.live-song-stage {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: 26px;
  min-height: 280px;
}

.live-song-slide {
  width: 100%;
  /* will-change entfernt, um RAM/GPU zu sparen */
}

/* Vorwärts: neuer Song kommt von rechts rein */
.live-song-slide.from-right {
  animation: slideInFromRight 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes slideInFromRight {
  0%   { opacity: 0; transform: translateX(80px); }
  100% { opacity: 1; transform: translateX(0); }
}

/* Rückwärts: neuer Song kommt von links rein */
.live-song-slide.from-left {
  animation: slideInFromLeft 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes slideInFromLeft {
  0%   { opacity: 0; transform: translateX(-80px); }
  100% { opacity: 1; transform: translateX(0); }
}

/* Jury-Boxen + Queue gleiten sanft nach (gestaffelt) */
.live-flow-jury {
  animation: liveFlowSoft 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: 0.05s;
}
@keyframes liveFlowSoft {
  0%   { opacity: 0; transform: translateY(10px); }
  100% { opacity: 1; transform: translateY(0); }
}

.live-flow-queue {
  animation: liveFlowSoft 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: 0.1s;
}
.live-current-card::before{ content:""; position:absolute;top:0;left:0;right:0;bottom:0;width:100%; background-image:var(--live-flag-url); background-size:cover;background-position:center; mask-image:radial-gradient(circle at center, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 70%); -webkit-mask-image:radial-gradient(circle at center, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 70%); opacity:0.35; pointer-events:none; z-index: 0; }
@keyframes liveFlagFade { 0% { opacity: 0.15; transform: scale(1); } 100% { opacity: 0.45; transform: scale(1.02); } }
.live-current-place { display: inline-flex; align-items: center; gap: 6px; padding: 4px 12px; border-radius: 999px; font-family: var(--display); font-size: 0.85rem; font-weight: 800; letter-spacing: 0.04em; margin-bottom: 10px; background: rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.25); color: #fff; }
.live-current-place.gold { background: linear-gradient(135deg,#ffd166,#ffae00); color:#1d1d1d; border-color:#fff6cc; }
.live-current-place.silver { background: linear-gradient(135deg,#e5e5e5,#a3a3a3); color:#1d1d1d; border-color:#fff; }
.live-current-place.bronze { background: linear-gradient(135deg,#e5a56b,#cd7f32); color:#1d1d1d; border-color:#f5c896; }
.live-jury-box { flex: 1; min-width: 110px; border-radius: 18px; padding: 16px 12px; text-align: center; border: 1.5px solid rgba(255,255,255,0.15); transition: transform 0.15s ease-out, box-shadow 0.15s ease-out, border-color 0.15s ease-out; position: relative; overflow: hidden; background: rgba(34,19,66,0.5); box-shadow: 0 4px 16px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1); }
.live-jury-box .jury-name { font-size: 0.82rem; font-weight: 800; letter-spacing: 0.05em; text-transform: uppercase; margin-bottom: 8px; text-shadow: 0 1px 3px rgba(0,0,0,0.5); }
.live-jury-box .live-big-number { font-family: var(--number-font); font-size: 2.8rem; letter-spacing: 0.03em; display: inline-block; line-height: 1; padding: 2px 10px; border-radius: 10px; text-shadow: 0 2px 6px rgba(0,0,0,0.4); }
.live-jury-box.editable { cursor: pointer; }
.live-jury-box.editable:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(0,0,0,0.4); }
.live-jury-box.editable:active { transform: scale(0.97); }
.live-queue-grid{ display:flex;gap:10px;overflow-x:auto;padding-bottom:12px; }
.live-queue-item{ background: linear-gradient(135deg, rgba(25,14,52,0.95) 0%, rgba(12,6,28,0.98) 100%); border:1px solid rgba(94,58,168,0.3); border-radius:12px;padding:10px 14px; min-width:150px;cursor:pointer;flex-shrink:0; transition:all 0.15s ease; position:relative;overflow:hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.3); }
.live-queue-item:hover{ border-color:var(--pink); background: linear-gradient(135deg, rgba(35,20,70,1) 0%, rgba(18,9,40,1) 100%); box-shadow: 0 6px 16px rgba(0,0,0,0.4); }
.live-queue-item.active{ border-color:var(--gold); background: linear-gradient(135deg, rgba(45,28,85,1) 0%, rgba(22,13,46,1) 100%); box-shadow: 0 0 16px rgba(255,209,102,0.15), inset 0 1px 0 rgba(255,255,255,0.1); }
.live-queue-item.active::before{ content:"";position:absolute;top:0;left:0;bottom:0;width:4px; background:var(--gold); }
.queue-pop { animation: queuePop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1); }
@keyframes queuePop { 0% { transform: scale(1); } 40% { transform: scale(1.08); box-shadow: 0 0 24px rgba(255,209,102,0.9); } 100% { transform: scale(1); box-shadow: none; } }
.live-big-number{ cursor:pointer;display:inline-block;line-height:1; transition:transform 0.15s ease-out, color 0.15s ease-out; font-family:var(--number-font);letter-spacing:0.03em; }
.live-big-number:hover{transform:scale(1.08)}
.live-big-number:active{transform:scale(0.95)}
.live-fallback { background:linear-gradient(135deg, rgba(255,45,149,0.1) 0%, var(--panel) 60%); border:2px solid var(--pink); border-radius:var(--r-xl);padding:36px 28px; text-align:center;max-width:600px;margin:40px auto; box-shadow:0 0 40px rgba(255,45,149,0.2); }
.live-fallback h2 { font-size:1.5rem;margin:0 0 8px; display:flex;align-items:center;justify-content:center;gap:12px; }
.live-fallback p { color:var(--muted);margin:0 0 24px; }
.live-fallback-shows { display:flex;gap:12px;justify-content:center;flex-wrap:wrap; }
.live-fallback-shows button { font-family:var(--display);font-weight:700;font-size:1.1rem; padding:16px 28px;min-width:180px; background:linear-gradient(135deg, var(--pink), var(--violet)); border:none;color:#fff; }
.live-fallback-shows button:hover { filter:brightness(1.1); transform:translateY(-2px); }

.battle-podium-winner { border-radius: var(--r-xl); padding: 36px 28px; display: flex; flex-direction: column; align-items: center; gap: 10px; position: relative; overflow: hidden; border: 2px solid var(--gold); background: linear-gradient(135deg, rgba(255,209,102,0.15) 0%, rgba(22,13,46,0.95) 70%); box-shadow: 0 0 48px rgba(255,209,102,0.35), 0 0 16px rgba(255,209,102,0.5); margin-bottom: 16px; }
.battle-podium-winner::before { content:""; position:absolute;top:0;left:-100%;right:0;bottom:0; background: linear-gradient(90deg, transparent, rgba(255,209,102,0.15), transparent); animation: goldShine 3s ease-in-out infinite; pointer-events:none; }
.battle-podium-winner .medal { font-size: 3.2rem; line-height: 1; filter: drop-shadow(0 0 16px rgba(255,209,102,0.9)); }
.battle-podium-winner .name { font-family: var(--display); font-weight: 800; font-size: 1.5rem; color: var(--ink); }
.battle-podium-winner .score { font-family: var(--number-font); font-size: 3rem; background: linear-gradient(135deg, #ffd166 0%, #ffae00 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; letter-spacing: 0.03em; }
.battle-podium-winner .label { font-size: 0.78rem; color: var(--gold); text-transform: uppercase; letter-spacing: 0.12em; font-weight: 800; }
.battle-runner-ups { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; }
.battle-runner-up { border-radius: var(--r-lg); padding: 18px 16px; display: flex; flex-direction: column; align-items: center; gap: 6px; background: var(--panel2-solid); border: 1px solid var(--line); }
.battle-runner-up .medal { font-size: 1.6rem; }
.battle-runner-up .name { font-family: var(--display); font-weight: 700; font-size: 1rem; color: var(--ink); }
.battle-runner-up .score { font-family: var(--number-font); font-size: 1.5rem; color: var(--cyan); }
.battle-runner-up .label { font-size: 0.7rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.08em; font-weight: 700; }
.hidden-pred { color: var(--muted-dim); font-family: var(--number-font); letter-spacing: 3px; user-select: none; font-size: 1.1rem; }
.battle-row { position: relative; background: rgba(22,13,46,0.6); }
.battle-row td { position: relative; z-index: 1; border-bottom: 3px solid rgba(30,18,60,0.9) !important; }
.battle-row::before { content: "";position: absolute;left: 0;top: 0;bottom: 0;width: 180px; background-image: var(--flag-url); background-size: cover;background-position: center; opacity: 0.85; mask-image: linear-gradient(to right, rgba(0,0,0,1) 35%, rgba(0,0,0,0) 100%); -webkit-mask-image: linear-gradient(to right, rgba(0,0,0,1) 35%, rgba(0,0,0,0) 100%); pointer-events: none;z-index: 0; }
.battle-row:hover { background: rgba(255,45,149,0.05); }

.sb-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  background: linear-gradient(145deg, rgba(25,14,52,0.68) 0%, rgba(10,5,22,0.78) 100%);
  border: 1px solid rgba(94,58,168,0.3);
  border-radius: 18px;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.05), 0 8px 24px rgba(0,0,0,0.4);
}
.sb-table th, .sb-table td { padding: 6px 10px; border-bottom: none; vertical-align: middle; background: transparent !important; position: relative; }
.sb-table th { text-align: left; font-family: var(--display); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--muted); padding: 10px; background: transparent !important; }

/* Sanfter Fade für die horizontalen Trennlinien */
.sb-table thead tr th::after {
  content: "";
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 1px;
  background: linear-gradient(to right, transparent, var(--line) 15%, var(--line) 85%, transparent);
  pointer-events: none;
}
.sb-table tbody tr td::after {
  content: "";
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 1px;
  background: linear-gradient(to right, transparent, rgba(94,58,168,0.35) 15%, rgba(94,58,168,0.35) 85%, transparent);
  pointer-events: none;
}
.sb-table td.sb-rank-cell { font-family: var(--number-font); font-size: 1.2rem; color: var(--muted); text-align: center; width: 40px; }
.sb-table tr.sb-top1 td.sb-rank-cell { color: var(--gold); text-shadow: 0 0 12px rgba(255,209,102,0.5); }
.sb-table tr.sb-top2 td.sb-rank-cell { color: #e5e5e5; }
.sb-table tr.sb-top3 td.sb-rank-cell { color: #cd7f32; }
.sb-song-cell { display: flex; align-items: center; gap: 8px; }
.sb-song-cell .flag { width: 22px; height: 15px; border-radius: 3px; }
.sb-song-info { display: flex; flex-direction: row; align-items: baseline; gap: 6px; }
.sb-title { font-family: var(--display); font-weight: 700; font-size: 0.9rem; color: var(--ink); }
.sb-artist { font-size: 0.75rem; color: var(--muted); font-weight: 500; }
.sb-country { display: none; }
.sb-score-cell { text-align: center; width: 50px; }
.sb-score-cell b { font-family: var(--number-font); font-size: 1.3rem; color: var(--cyan); }
.sb-table tr.sb-top1 .sb-score-cell b { color: var(--gold); }

#toast-container{ position:fixed;bottom:24px;left:50%;transform:translateX(-50%); z-index:99999;display:flex;flex-direction:column;gap:10px; pointer-events:none; }
.toast{ background:var(--panel-solid); border:1px solid var(--line-strong); color:var(--ink); padding:14px 24px;border-radius:999px; font-weight:700;font-size:0.9rem; box-shadow:0 12px 32px rgba(0,0,0,0.6); animation:popIn 0.25s ease-out; display:flex;align-items:center;gap:10px; pointer-events:auto; }
.toast.success{border-color:rgba(74,222,128,0.6)}
.toast.error{border-color:rgba(255,77,109,0.6)}

@media (max-width:700px) and (pointer:coarse){
  .wrap{padding:0 14px 80px}
  .hero{margin:36px 0 24px}
  .main-actions button{min-width:0;flex:1 1 100%;max-width:none}
  .live-mode-banner{padding:18px}
  dialog{padding:22px}
}
`;
