// ============================================================
// Dialog-Komponenten (Songs, Jahre, Bewertung, Einstellungen, JSON)
// ============================================================
import { useEffect, useRef, useState } from 'react';
import { CN, COUNTRIES, SHOWS } from './data.js';
import { RD_CACHE, contestType, esc, idx, parseStyleString, pc, resolveBgImage, typeSuffix } from './helpers.js';
import { Flag, TypePick } from './ui.jsx';

// ============================================================
// BILDAUSWAHL (Hintergrundbild) – alle Bilder aus dem Ordner "Bilder"
// ============================================================
/* global __ESC_BILDER__ */
const ALL_BILDER = typeof __ESC_BILDER__ !== "undefined" ? __ESC_BILDER__ : [];

const BgImagePicker = ({ value, onPick, onClose }) => {
  const ref = useRef(null);
  const [q, setQ] = useState("");
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);
  const cur = (value || "").replace(/^\.?\/+/, "").replace(/^Bilder\//, "");
  const list = ALL_BILDER.filter((n) => n.toLowerCase().includes(q.trim().toLowerCase()));
  const tile = (active) => ({
    position: "relative", display: "flex", flexDirection: "column", gap: 6, padding: 6, borderRadius: 14, cursor: "pointer", textAlign: "left",
    background: active ? "rgba(255,209,102,0.10)" : "rgba(255,255,255,0.03)",
    border: active ? "2px solid var(--gold)" : "1px solid rgba(148,94,255,0.3)",
    boxShadow: active ? "0 0 18px rgba(255,209,102,0.25)" : "none",
  });
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
      style={{ width: "min(980px, 94vw)", maxHeight: "88vh", padding: 0, border: "1px solid rgba(148,94,255,0.35)", borderRadius: 22, background: "linear-gradient(180deg, #1a0f33, #0c0618)", color: "var(--ink)", boxShadow: "0 30px 80px rgba(0,0,0,0.6)", overflow: "hidden" }}
    >
      <div style={{ display: "flex", flexDirection: "column", maxHeight: "88vh" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 18px", borderBottom: "1px solid rgba(148,94,255,0.2)" }}>
          <h3 style={{ margin: 0, flex: 1, color: "var(--gold)", fontSize: "1rem", letterSpacing: "0.06em", textTransform: "uppercase" }}>Hintergrundbild wählen</h3>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Suchen…" style={{ maxWidth: 220 }} />
          <button className="ghost sm" onClick={onClose} title="Schließen">✕</button>
        </div>
        <div style={{ overflowY: "auto", padding: 16, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: 12 }}>
          <button onClick={() => onPick("")} style={tile(!cur)}>
            <div style={{ height: 100, borderRadius: 10, display: "grid", placeItems: "center", background: "repeating-linear-gradient(135deg, rgba(255,255,255,0.03) 0 10px, transparent 10px 20px)", color: "var(--muted)", fontSize: "1.6rem" }}>∅</div>
            <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--muted)" }}>Kein Bild</span>
          </button>
          {list.map((n) => (
            <button key={n} onClick={() => onPick(n)} title={n} style={tile(cur === n)}>
              <img src={resolveBgImage(n)} alt="" loading="lazy" style={{ width: "100%", height: 100, objectFit: "cover", borderRadius: 10, display: "block", background: "#0a0516" }} />
              <span style={{ fontSize: "0.76rem", fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{n}</span>
              {cur === n && <span style={{ position: "absolute", top: 10, right: 10, width: 24, height: 24, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--gold)", color: "#1a1204", fontWeight: 900, fontSize: "0.8rem" }}>✓</span>}
            </button>
          ))}
          {ALL_BILDER.length === 0 && (
            <p style={{ gridColumn: "1 / -1", color: "var(--muted)", fontSize: "0.85rem" }}>Keine Bilder gefunden. Lege Bilder in den Ordner „Bilder“ und starte die App neu.</p>
          )}
        </div>
      </div>
    </dialog>
  );
};

// ============================================================
// COUNTRY SEARCH COMPONENT
// ============================================================
export const CountrySearch = ({ value, onSelect }) => {
  const [text, setText] = useState(value || "");
  const [open, setOpen] = useState(false);
  const [cc, setCc] = useState("");
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { setText(value || ""); }, [value]);

  useEffect(() => {
    const handler = (ev) => {
      if (containerRef.current && !containerRef.current.contains(ev.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const filtered = COUNTRIES.filter((c) => c[1].toLowerCase().indexOf((text || "").toLowerCase()) !== -1);

  return (
    <div className="search-dropdown-container" ref={containerRef}>
      <input
        ref={inputRef}
        placeholder="Land suchen..." value={text} autoComplete="off"
        onChange={(ev) => { setText(ev.target.value); setCc(""); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)}
        style={{ width: "100%" }}
      />
      <div className={"search-dropdown-results" + (open ? " active" : "")}>
        {filtered.length ? filtered.map((c) => (
          <div
            key={c[0]}
            className="search-dropdown-item"
            onMouseDown={(ev) => {
              ev.preventDefault();
              setText(c[1]); setCc(c[0]); setOpen(false);
              if (onSelect) onSelect(c[0], c[1]);
            }}
          >
            <Flag cc={c[0]} /> <span>{esc(c[1])}</span>
          </div>
        )) : <div className="search-dropdown-item" style={{ color: "var(--muted)" }}>Kein Land gefunden</div>}
      </div>
    </div>
  );
};

// ============================================================
// SUB-DIALOG COMPONENTS
// ============================================================

// ---- NewYearDialog ----
export const NewYearDialog = ({ onSave, onClose }) => {
  const [year, setYear] = useState(new Date().getFullYear());
  const [cType, setCType] = useState("esc");
  const [city, setCity] = useState("");
  return (
    <>
      <h3>Add New Contest</h3>
      <label>Year<input type="number" value={year} onChange={(e) => setYear(e.target.value)} /></label>
      <label style={{ marginBottom: 0 }}>Typ</label>
      <TypePick value={cType} onChange={setCType} />
      <label>Host City<input value={city} onChange={(e) => setCity(e.target.value)} /></label>
      <div className="actions">
        <button className="ghost" onClick={onClose}>Cancel</button>
        <button className="primary" onClick={() => onSave({ year, suffix: typeSuffix(cType), city })}>Create</button>
      </div>
    </>
  );
};

// ---- EditYearDialog (All-in-One) ----
export const EditYearDialog = ({ S, year, onSaveAll, onAddShow, onRemoveShow, onSetSlots, onSetType, onDelYear, onClose }) => {
  const [city, setCity] = useState(year.city || "");
  const [cc, setCc] = useState(year.hostCc || "");
  const [ccName, setCcName] = useState(year.hostCc ? (CN[year.hostCc] || "") : "");
  const [venue, setVenue] = useState(year.venue || "");
  const [capacity, setCapacity] = useState(year.capacity || "");
  const initType = contestType(year);
  const [cType, setCType] = useState(initType);
  
  const d = year.showDates || {};
  const [sf1, setSf1] = useState(d.sf1 || "");
  const [sf2, setSf2] = useState(d.sf2 || "");
  const [final, setFinal] = useState(d.final || "");
  const [sf1Time, setSf1Time] = useState(d.sf1Time || "21:00");
  const [sf2Time, setSf2Time] = useState(d.sf2Time || "21:00");
  const [finalTime, setFinalTime] = useState(d.finalTime || "21:00");

  // Hintergrundbild (Pfad aus dem /Bilder/-Ordner)
  const [bgImage, setBgImage] = useState(year.bgImage || "");
  const [bgOk, setBgOk] = useState(true);
  const [bgPicker, setBgPicker] = useState(false);
  const usedImages = Array.from(new Set(S.years.map((yy) => yy.bgImage).filter(Boolean)));

  // Split-Werte für die drei Shows (Anzahl Songs in der ersten Hälfte)
  const [splitVals, setSplitVals] = useState(() => {
    const s = year.splitAfter || {};
    return {
      sf1: s.sf1 !== undefined ? s.sf1 : "",
      sf2: s.sf2 !== undefined ? s.sf2 : "",
      final: s.final !== undefined ? s.final : "",
    };
  });

  // Anzahl der Positionen je Show (lokal, wird beim Speichern übernommen)
  const [slotCounts, setSlotCounts] = useState(() => ({
    sf1: (year.shows.sf1 || []).length,
    sf2: (year.shows.sf2 || []).length,
    final: (year.shows.final || []).length,
  }));

  const handleSave = () => {
    if (cType !== initType && onSetType) onSetType(cType);
    onSetSlots(slotCounts);
    onSaveAll(city, cc, {
      sf1, sf2, final,
      sf1Time: sf1 ? sf1Time : "",
      sf2Time: sf2 ? sf2Time : "",
      finalTime: final ? finalTime : "",
    }, bgImage.trim(), venue.trim(), String(capacity).trim());
    // splitAfter separat speichern (wird durch onSaveAll nicht abgedeckt)
    if (typeof window !== "undefined" && window.__saveSplitAfter) {
      window.__saveSplitAfter(splitVals);
    }
  };

  const renderDateRow = (label, dateVal, setDateVal, timeVal, setTimeVal) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label style={{ margin: 0 }}>{label}</label>
      <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 8 }}>
        <input type="date" value={dateVal} onChange={(e) => setDateVal(e.target.value)} />
        <input
          type="time"
          value={timeVal}
          onChange={(e) => setTimeVal(e.target.value)}
          style={{ width: 100, textAlign: "center" }}
        />
      </div>
    </div>
  );

  const renderSlotRow = (showKey, label) => {
    const orig = (year.shows[showKey] || []).length;
    const val = slotCounts[showKey];
    const filled = (year.shows[showKey] || []).filter((e) => e.songId).length;
    const btnStyle = { width: 34, height: 34, padding: 0, display: "grid", placeItems: "center", fontSize: "1.1rem", lineHeight: 1 };
    return (
      <div key={showKey} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "8px 12px", background: "rgba(0,0,0,0.25)", borderRadius: 10, border: "1px solid rgba(148,94,255,0.15)" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 1, minWidth: 0 }}>
          <span style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: "0.85rem", color: "var(--ink)" }}>{label}</span>
          <span style={{ fontSize: "0.7rem", color: val < filled ? "#ffb3c1" : "var(--muted)", fontWeight: 500 }}>
            {val < filled ? "Achtung: Songs auf entfernten Plätzen gehen verloren" : (val === orig ? "Positionen" : "vorher " + orig + " · wird beim Speichern geändert")}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button className="ghost sm" style={btnStyle} disabled={val <= 1} onClick={() => setSlotCounts((p) => ({ ...p, [showKey]: Math.max(1, p[showKey] - 1) }))}>−</button>
          <span style={{ minWidth: 34, textAlign: "center", fontFamily: "var(--number-font)", fontSize: "1.2rem", color: "var(--gold)", textShadow: "0 0 8px rgba(255,209,102,0.35)" }}>{val}</span>
          <button className="ghost sm" style={btnStyle} onClick={() => setSlotCounts((p) => ({ ...p, [showKey]: p[showKey] + 1 }))}>＋</button>
        </div>
      </div>
    );
  };

  const renderSplitRow = (showKey, label) => {
    const list = year.shows[showKey] || [];
    if (list.length < 2) return null;
    const max = list.length - 1;
    const defaultVal = Math.floor(list.length / 2);
    // Wenn der State noch leer ist, zeigen wir den Default-Wert als Placeholder-Hinweis an
    const rawVal = splitVals[showKey];
    const displayVal = rawVal === "" || rawVal === undefined
      ? defaultVal
      : rawVal;

    return (
      <div key={showKey} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "8px 12px", background: "rgba(0,0,0,0.25)", borderRadius: 10, border: "1px solid rgba(148,94,255,0.15)" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 1, minWidth: 0 }}>
          <span style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: "0.85rem", color: "var(--ink)" }}>{label}</span>
          <span style={{ fontSize: "0.7rem", color: "var(--muted)", fontWeight: 500 }}>{list.length} Songs · 1. Hälfte bis Nr.</span>
        </div>
        <input
          type="number" min="1" max={max}
          value={displayVal}
          onChange={(e) => {
            // Wert ungefiltert als String speichern, damit Tippen funktioniert
            setSplitVals((prev) => ({ ...prev, [showKey]: e.target.value }));
          }}
          onBlur={(e) => {
            // Beim Verlassen der Zelle klemmen wir auf gültigen Bereich
            const v = parseInt(e.target.value);
            if (isNaN(v) || v < 1) setSplitVals((prev) => ({ ...prev, [showKey]: "1" }));
            else if (v > max) setSplitVals((prev) => ({ ...prev, [showKey]: String(max) }));
          }}
          style={{
            width: 56, height: 34, textAlign: "center", padding: 0,
            fontFamily: "var(--number-font)", fontSize: "1.05rem", fontWeight: 400,
            color: "var(--gold)",
            background: "linear-gradient(180deg, #2b1e0a 0%, #1a1106 50%, #0a0702 100%)",
            border: "1.5px solid rgba(255,209,102,0.55)",
            borderRadius: 8,
            boxShadow: "inset 0 1px 0 rgba(255,230,150,0.15), inset 0 -2px 4px rgba(0,0,0,0.7), 0 0 10px rgba(255,209,102,0.1)",
            textShadow: "0 0 8px rgba(255,209,102,0.35)",
          }}
        />
      </div>
    );
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <h3 style={{ margin: 0, fontSize: "1.4rem", textAlign: "center" }}>Wettbewerb bearbeiten</h3>
      
      {/* Sektion: Wettbewerb-Typ */}
      <div style={{ background: "rgba(0,0,0,0.2)", padding: 16, borderRadius: 16, border: "1px solid rgba(148,94,255,0.15)" }}>
        <h4 style={{ margin: "0 0 4px", color: "var(--gold)", fontSize: "0.9rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>Wettbewerb-Typ</h4>
        <TypePick value={cType} onChange={setCType} />
      </div>

      {/* Sektion 1: Ort & Land */}
      <div style={{ background: "rgba(0,0,0,0.2)", padding: 16, borderRadius: 16, border: "1px solid rgba(148,94,255,0.15)" }}>
        <h4 style={{ margin: "0 0 12px", color: "var(--gold)", fontSize: "0.9rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>Austragungsort</h4>
        <label style={{ position: "relative", zIndex: 20, marginBottom: 12 }}>
          Land (Flagge)
          <CountrySearch value={ccName} onSelect={(v, name) => { setCc(v); setCcName(name); }} />
        </label>
        <label style={{ marginBottom: 0 }}>
          Stadt
          <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="z.B. Basel" />
        </label>
        <label style={{ marginTop: 12, marginBottom: 0 }}>
          Halle
          <input value={venue} onChange={(e) => setVenue(e.target.value)} placeholder="z.B. St. Jakobshalle" />
        </label>
        <label style={{ marginTop: 12, marginBottom: 0 }}>
          Kapazität
          <input value={capacity} onChange={(e) => setCapacity(e.target.value)} placeholder="z.B. 12.400 Plätze" />
        </label>
      </div>

      {/* Sektion: Hintergrundbild */}
      <div style={{ background: "rgba(0,0,0,0.2)", padding: 16, borderRadius: 16, border: "1px solid rgba(148,94,255,0.15)" }}>
        <h4 style={{ margin: "0 0 12px", color: "var(--gold)", fontSize: "0.9rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>Hintergrundbild</h4>
        <button className="ghost" onClick={() => setBgPicker(true)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: 8, borderRadius: 12, textAlign: "left" }}>
          <span style={{ width: 72, height: 44, flex: "none", borderRadius: 8, overflow: "hidden", background: "#0a0516", border: "1px solid rgba(148,94,255,0.35)", display: "grid", placeItems: "center", color: "var(--muted)" }}>
            {bgImage.trim() ? <img src={resolveBgImage(bgImage)} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /> : "∅"}
          </span>
          <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontWeight: 600 }}>{bgImage.trim() || "Kein Bild gewählt"}</span>
          <span style={{ color: "var(--gold)", fontWeight: 700, fontSize: "0.85rem" }}>Bild wählen ›</span>
        </button>
        {bgPicker && (
          <BgImagePicker
            value={bgImage}
            onPick={(n) => { setBgImage(n); setBgOk(true); setBgPicker(false); }}
            onClose={() => setBgPicker(false)}
          />
        )}

        {bgImage.trim() && (
          <div style={{ position: "relative", height: 120, marginTop: 12, borderRadius: 12, overflow: "hidden", border: "1px solid rgba(148,94,255,0.35)", background: "#0a0516", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06), 0 4px 12px rgba(0,0,0,0.4)" }}>
            {bgOk ? (
              <img
                src={resolveBgImage(bgImage)}
                alt="Vorschau"
                onLoad={() => setBgOk(true)}
                onError={() => setBgOk(false)}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            ) : (
              <div style={{ height: "100%", display: "grid", placeItems: "center", color: "var(--muted)", fontSize: "0.8rem", fontWeight: 600 }}>
                Bild nicht gefunden
              </div>
            )}
          </div>
        )}

        {usedImages.length > 0 && (
          <div style={{ marginTop: 12 }}>
            <div style={{ fontSize: "0.65rem", fontWeight: 800, color: "var(--muted)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 6 }}>Bereits verwendet</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {usedImages.map((p) => (
                <button
                  key={p}
                  onClick={() => { setBgImage(p); setBgOk(true); }}
                  title={p}
                  style={{ width: 64, height: 40, padding: 0, borderRadius: 8, overflow: "hidden", background: "#0a0516", border: bgImage.trim() === p ? "2px solid var(--gold)" : "1px solid rgba(148,94,255,0.35)" }}
                >
                  <img src={resolveBgImage(p)} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                </button>
              ))}
            </div>
          </div>
        )}

        {bgImage.trim() && (
          <button className="ghost sm danger" style={{ marginTop: 12 }} onClick={() => { setBgImage(""); setBgOk(true); }}>Bild entfernen</button>
        )}
      </div>

      {/* Sektion 2: Show-Daten */}
      <div style={{ background: "rgba(0,0,0,0.2)", padding: 16, borderRadius: 16, border: "1px solid rgba(148,94,255,0.15)" }}>
        <h4 style={{ margin: "0 0 12px", color: "var(--gold)", fontSize: "0.9rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>Show-Daten</h4>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {year.shows.sf1 && renderDateRow("Semi-final 1", sf1, setSf1, sf1Time, setSf1Time)}
          {year.shows.sf2 && renderDateRow("Semi-final 2", sf2, setSf2, sf2Time, setSf2Time)}
          {year.shows.final && renderDateRow("Grand Final", final, setFinal, finalTime, setFinalTime)}
        </div>
      </div>

      {/* Sektion: Positionen hinzufügen / entfernen */}
      {(year.shows.sf1 || year.shows.sf2 || year.shows.final) && (
        <div style={{ background: "rgba(0,0,0,0.2)", padding: 16, borderRadius: 16, border: "1px solid rgba(148,94,255,0.15)" }}>
          <h4 style={{ margin: "0 0 12px", color: "var(--gold)", fontSize: "0.9rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>Positionen</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {year.shows.sf1 && renderSlotRow("sf1", "Semi-final 1")}
            {year.shows.sf2 && renderSlotRow("sf2", "Semi-final 2")}
            {year.shows.final && renderSlotRow("final", "Grand Final")}
          </div>
          <p style={{ margin: "10px 0 0", fontSize: "0.7rem", color: "var(--muted)", fontStyle: "italic" }}>
            Fügt Positionen am Ende hinzu bzw. entfernt die letzten. Wird mit „Speichern“ übernommen.
          </p>
        </div>
      )}

      {/* NEUE Sektion 3: Hälften-Aufteilung */}
      {(year.shows.sf1 || year.shows.sf2 || year.shows.final) && (
        <div style={{ background: "rgba(0,0,0,0.2)", padding: 16, borderRadius: 16, border: "1px solid rgba(148,94,255,0.15)" }}>
          <h4 style={{ margin: "0 0 12px", color: "var(--gold)", fontSize: "0.9rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>Hälften-Aufteilung</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {renderSplitRow("sf1", "Semi-final 1")}
            {renderSplitRow("sf2", "Semi-final 2")}
            {renderSplitRow("final", "Grand Final")}
          </div>
          <p style={{ margin: "10px 0 0", fontSize: "0.7rem", color: "var(--muted)", fontStyle: "italic" }}>
            Bestimmt, nach wie vielen Songs die zweite Spalte beginnt (1st / 2nd Half).
          </p>
        </div>
      )}

      {/* Sektion 4: Shows verwalten (Gefährlich) */}
      <div style={{ background: "rgba(255,77,109,0.05)", padding: 16, borderRadius: 16, border: "1px solid rgba(255,77,109,0.2)" }}>
        <h4 style={{ margin: "0 0 12px", color: "#ffb3c1", fontSize: "0.9rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>Shows & Aktionen</h4>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {year.shows.sf1 ? <button className="ghost sm danger" onClick={() => onRemoveShow("sf1")}>− SF1</button> : <button className="ghost sm" onClick={() => onAddShow("sf1")}>＋ SF1</button>}
          {year.shows.sf2 ? <button className="ghost sm danger" onClick={() => onRemoveShow("sf2")}>− SF2</button> : <button className="ghost sm" onClick={() => onAddShow("sf2")}>＋ SF2</button>}
          {year.shows.final ? <button className="ghost sm danger" onClick={() => onRemoveShow("final")}>− Final</button> : <button className="ghost sm" onClick={() => onAddShow("final")}>＋ Final</button>}
          <div style={{ flexBasis: "100%", height: 1, background: "rgba(255,255,255,0.1)", margin: "8px 0" }} />
          <button className="ghost sm danger" onClick={onDelYear} style={{ width: "100%", justifyContent: "center" }}>Kompletten Contest löschen</button>
        </div>
      </div>

      <div className="actions" style={{ marginTop: 0, paddingTop: 16 }}>
        <button className="ghost" onClick={onClose} style={{ flex: 1 }}>Schließen</button>
        <button className="primary" onClick={handleSave} style={{ flex: 2, padding: "12px" }}>Speichern</button>
      </div>
    </div>
  );
};

// ---- EditCityDialog ----
export const EditCityDialog = ({ year, onSave, onClose }) => {
  const [city, setCity] = useState(year.city || "");
  const [cc, setCc] = useState(year.hostCc || "");
  const [ccName, setCcName] = useState(year.hostCc ? (CN[year.hostCc] || "") : "");
  return (
    <>
      <h3>Host City & Country</h3>
      <label style={{ position: "relative", zIndex: 20 }}>
        Country (Flagge)
        <CountrySearch value={ccName} onSelect={(v, name) => { setCc(v); setCcName(name); }} />
      </label>
      <label style={{ position: "relative", zIndex: 1 }}>
        City
        <input value={city} onChange={(e) => setCity(e.target.value)} />
      </label>
      <div className="actions">
        <button className="ghost" onClick={onClose}>Cancel</button>
        <button className="primary" onClick={() => onSave(city, cc)}>Save</button>
      </div>
    </>
  );
};

// ---- EditDatesDialog ----
export const EditDatesDialog = ({ year, onSave, onClose }) => {
  // showDates-Struktur: { sf1: "2025-05-13", sf1Time: "21:00", sf2: ..., final: ... }
  const d = year.showDates || {};
  const [sf1, setSf1] = useState(d.sf1 || "");
  const [sf2, setSf2] = useState(d.sf2 || "");
  const [final, setFinal] = useState(d.final || "");
  const [sf1Time, setSf1Time] = useState(d.sf1Time || "21:00");
  const [sf2Time, setSf2Time] = useState(d.sf2Time || "21:00");
  const [finalTime, setFinalTime] = useState(d.finalTime || "21:00");

  const renderRow = (label, dateVal, setDateVal, timeVal, setTimeVal) => (
    <label>
      {label}
      <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 8 }}>
        <input type="date" value={dateVal} onChange={(e) => setDateVal(e.target.value)} />
        <input
          type="time"
          value={timeVal}
          onChange={(e) => setTimeVal(e.target.value)}
          style={{ width: 110, textAlign: "center" }}
          title="Uhrzeit (Standard: 21:00)"
        />
      </div>
    </label>
  );

  return (
    <>
      <h3>Show-Daten</h3>
      <p className="hint" style={{ marginBottom: 16 }}>
        Trage ein, wann welche Show stattfindet. Standard-Uhrzeit: 21:00 Uhr. Der Countdown auf der Startseite nutzt diese Zeit.
      </p>
      {year.shows.sf1 && renderRow("Semi-final 1", sf1, setSf1, sf1Time, setSf1Time)}
      {year.shows.sf2 && renderRow("Semi-final 2", sf2, setSf2, sf2Time, setSf2Time)}
      {year.shows.final && renderRow("Grand Final", final, setFinal, finalTime, setFinalTime)}
      <div className="actions">
        <button className="ghost" onClick={onClose}>Cancel</button>
        <button className="primary" onClick={() => onSave({
          sf1, sf2, final,
          sf1Time: sf1 ? sf1Time : "",
          sf2Time: sf2 ? sf2Time : "",
          finalTime: final ? finalTime : "",
        })}>Save</button>
      </div>
    </>
  );
};

// ---- EditNoDialog ----
export const EditNoDialog = ({ entry, songById, onSave, onClose }) => {
  const s = songById(entry.songId);
  const cur = (entry.customNo !== undefined && entry.customNo !== null && entry.customNo !== "") ? entry.customNo : idx(entry.id);
  const isAutoFinal = (entry.autoFinal !== undefined) ? entry.autoFinal : (s && ["de","fr","it","es","gb","kr"].indexOf(s.cc) !== -1);
  const [customNo, setCustomNo] = useState(cur);
  const [autoFinal, setAutoFinal] = useState(isAutoFinal);

  return (
    <>
      <h3>Running Order & Status</h3>
      <label>Custom Position / Number (z.B. 6 oder 6.5)
        <input value={customNo} onChange={(e) => setCustomNo(e.target.value)} />
      </label>
      <label style={{ flexDirection: "row", alignItems: "center", gap: 12, marginTop: 16, cursor: "pointer", background: "var(--panel2-solid)", padding: 12, borderRadius: 12, border: "1px solid var(--line)" }}>
        <input type="checkbox" checked={autoFinal} onChange={(e) => setAutoFinal(e.target.checked)} />
        <span style={{ color: "var(--ink)", fontWeight: 600 }}>Auto Qualifier (AQ)</span>
      </label>
      <div className="actions">
        <button className="ghost" onClick={onClose}>Cancel</button>
        <button className="primary" onClick={() => onSave(entry.id, customNo, autoFinal)}>Save</button>
      </div>
    </>
  );
};

// ---- PickerDialog ----
export const PickerDialog = ({ entryId, S, CN, songById, year, onPick, onNewSong, onEditSong, onDeleteSong, onClose }) => {
  const [q, setQ] = useState("");
  const filtered = S.songs.filter((x) => (!year || Number(x.year) === Number(year)) && (CN[x.cc] + " " + x.artist + " " + x.title).toLowerCase().indexOf(q.toLowerCase()) !== -1);
  return (
    <>
      <div className="pk-head">
        <h3>Song auswählen</h3>
        {year ? <span className="pk-year">{year}</span> : null}
      </div>
      <div className="pk-search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
        <input placeholder="Land, Interpret oder Titel suchen …" value={q} onChange={(e) => setQ(e.target.value)} autoFocus />
      </div>
      <div id="plist" className="pk-list">
        {filtered.length ? filtered.map((x) => (
          <div key={x.id} className="prow pk-row">
            <button className="sphere-btn pk-pick" onClick={() => onPick(x.id)}>
              <Flag cc={x.cc} />
              <span className="pk-txt"><b>{esc(x.title)}</b><small>{esc(x.artist)}</small></span>
            </button>
            <button className="sphere-btn sm pk-del" title="Song löschen" aria-label="Song löschen" onClick={() => onDeleteSong(x.id)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" /></svg>
            </button>
          </div>
        )) : <p className="empty">Keine Songs gefunden.</p>}
      </div>
      <div className="actions pk-actions">
        <button className="sphere-btn" onClick={onClose}>Schließen</button>
        <button className="sphere-btn on" onClick={onNewSong}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14" /></svg>
          Neuer Song
        </button>
      </div>
    </>
  );
};

// ---- SongDialog ----
export const SongDialog = ({ song, defaultYear, editId, assign, onSave, onClose, onDelete, S, setS, save }) => {
  const [cc, setCc] = useState(song ? song.cc : "");
  const [ccName, setCcName] = useState(song ? (CN[song.cc] || "") : "");
  const [artist, setArtist] = useState(song ? song.artist : "");
  const [title, setTitle] = useState(song ? song.title : "");
  const [year, setYear] = useState(song && song.year ? song.year : defaultYear);
  const [boycotted, setBoycotted] = useState(() => {
    return !!(editId && S.boycotted && S.boycotted[editId]);
  });
  
  // Lokale Kopie der Ratings für diesen Song (nur wenn editId existiert)
  const [localRatings, setLocalRatings] = useState(() => {
    if (!editId || !S.ratings[editId]) return {};
    return { ...S.ratings[editId] };
  });

  const handleRatingChange = (jurId, val) => {
    const num = parseInt(val);
    setLocalRatings((prev) => {
      const next = { ...prev };
      if (!num || num < 1 || num > 10) delete next[jurId];
      else next[jurId] = num;
      return next;
    });
  };

  const handleSave = () => {
    onSave({ artist, title, cc, year: parseInt(year) || new Date().getFullYear(), editId, assign, boycotted });
    
    // Ratings speichern (nur wenn editId existiert UND nicht boykottiert)
    if (editId && !boycotted) {
      setS((prev) => {
        const next = { ...prev, ratings: { ...prev.ratings } };
        next.ratings[editId] = { ...localRatings };
        if (Object.keys(next.ratings[editId]).length === 0) delete next.ratings[editId];
        save(next);
        return next;
      });
    }
  };

  return (
    <>
      <h3>{song ? "Edit Song" : "New Song"}</h3>
      <label style={{ position: "relative", zIndex: 20 }}>
        Country
        <CountrySearch value={ccName} onSelect={(v, name) => { setCc(v); setCcName(name); }} />
      </label>
      <label style={{ position: "relative", zIndex: 1 }}>
        Artist
        <input value={artist} onChange={(e) => setArtist(e.target.value)} />
      </label>
      <label style={{ position: "relative", zIndex: 1 }}>
        Song Title
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
      </label>
      <label style={{ position: "relative", zIndex: 1 }}>
        Year
        <input type="number" value={year} onChange={(e) => setYear(e.target.value)} />
      </label>

      {/* Boykott-Toggle (nur beim Bearbeiten eines existierenden Songs) */}
      {editId && (
        <label style={{ flexDirection: "row", alignItems: "center", gap: 12, marginTop: 16, marginBottom: 8, cursor: "pointer", background: boycotted ? "rgba(255,77,109,0.1)" : "var(--panel2-solid)", padding: 12, borderRadius: 12, border: boycotted ? "1px solid rgba(255,77,109,0.6)" : "1px solid var(--line)", transition: "all 0.2s ease" }}>
          <input type="checkbox" checked={boycotted} onChange={(e) => setBoycotted(e.target.checked)} />
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <span style={{ color: boycotted ? "#ffb3c1" : "var(--ink)", fontWeight: 700 }}>🚫 Boykott – keine Punkte</span>
            <span style={{ fontSize: "0.75rem", color: "var(--muted)", fontWeight: 500 }}>Dieser Song bekommt von uns keine Punkte und wird überall als boykottiert markiert.</span>
          </div>
        </label>
      )}

      {/* Punkte-Bereich (nur beim Bearbeiten eines existierenden Songs, nicht bei Boykott) */}
      {editId && !boycotted && (
        <>
          <hr style={{ border: 0, borderTop: "1px solid var(--line)", margin: "20px 0 16px" }} />
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: "0.9rem", color: "var(--ink)", marginBottom: 8 }}>
              Punkte (global für diesen Song)
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
              {S.jury.map((jur) => {
                const val = localRatings[jur.id];
                return (
                  <div key={jur.id} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    <label style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--muted)", letterSpacing: "0.05em", textTransform: "uppercase", margin: 0 }}>
                      {esc(jur.name)}
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      placeholder="–"
                      value={val !== undefined ? val : ""}
                      onChange={(e) => handleRatingChange(jur.id, e.target.value)}
                      style={{ 
                        width: "100%", 
                        textAlign: "center", 
                        fontFamily: "var(--number-font)", 
                        fontSize: "1.4rem",
                        color: "var(--gold)",
                        background: "linear-gradient(180deg, #2b1e0a 0%, #1a1106 50%, #0a0702 100%)",
                        border: "1.5px solid rgba(255, 209, 102, 0.55)",
                        borderRadius: 12,
                        padding: "8px 0",
                        boxShadow: "inset 0 1px 0 rgba(255, 230, 150, 0.15), inset 0 -2px 4px rgba(0, 0, 0, 0.7), 0 0 14px rgba(255, 209, 102, 0.08)",
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      <div className="actions">
        {onDelete && <button className="ghost danger" style={{ marginRight: "auto" }} onClick={onDelete}>🗑 Löschen</button>}
        <button className="ghost" onClick={onClose}>Cancel</button>
        <button className="primary" onClick={handleSave}>Save</button>
      </div>
    </>
  );
};

// ---- RatingDialog ----
export const RatingDialog = ({ isAdmin, entry, jurId, S, me, jname, songById, getRatings, onSave, onClose, currentYearId }) => {
  const s = songById(entry.songId);
  const r = getRatings(entry);
  const activeJuryId = isAdmin ? (jurId || "j3") : me;
  const val = r[activeJuryId];
  const activeName = jname(activeJuryId);
  const songBoycotted = !!(entry.songId && S.boycotted && S.boycotted[entry.songId]);

  const rdKey = entry.id + "|" + activeJuryId;
  const [rdFresh] = useState(() => !(RD_CACHE.key === rdKey && Date.now() - RD_CACHE.t < 700));
  const [localVal, setLocalVal] = useState(!rdFresh ? RD_CACHE.val : (val !== undefined && val !== null ? val : null));

  // ✕-Tipp gibt es nur in den Semi-Finals
  let showKey = null;
  for (const yy of S.years) {
    for (const shk in yy.shows) {
      if (yy.shows[shk].some((en) => en.id === entry.id)) showKey = shk;
    }
  }
  const isAQEntry = (entry.autoFinal !== undefined) ? entry.autoFinal : !!(s && ["de","fr","it","es","gb","kr"].indexOf(s.cc) !== -1);
  const canTipNq = (showKey === "sf1" || showKey === "sf2") && !isAQEntry;
  const [ringReady, setRingReady] = useState(!rdFresh);
  useEffect(() => { const t = setTimeout(() => setRingReady(true), 120); return () => clearTimeout(t); }, []);
  const [nqTip, setNqTip] = useState(!rdFresh ? RD_CACHE.nq : !!(S.qualPred && S.qualPred[entry.id] && S.qualPred[entry.id][activeJuryId] === false));
  useEffect(() => {
    RD_CACHE.key = rdKey; RD_CACHE.val = localVal; RD_CACHE.nq = nqTip; RD_CACHE.t = Date.now();
  });
  useEffect(() => {
    const iv = setInterval(() => { RD_CACHE.t = Date.now(); }, 200);
    return () => { clearInterval(iv); RD_CACHE.t = Date.now(); };
  }, []);

  useEffect(() => {
    if (!isAdmin) return;
    const handleKeyDown = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      let key = e.key;
      if (key === "0") key = "10";
      const num = parseInt(key);
      if (num >= 1 && num <= 10) {
        setLocalVal(num);
        setTimeout(() => { onSave(entry.id, activeJuryId, num); }, 150);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [me, entry.id, activeJuryId, onSave]);

  if (!s) return null;

  const flagUrl = `https://flagcdn.com/${s.cc}.svg`;

  // ---------- BOYKOTT-VIEW ----------
  if (songBoycotted) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "stretch" }}>
        <div style={{ position: "relative", overflow: "hidden", borderRadius: 20, border: "1.5px solid rgba(255,77,109,0.5)", background: "linear-gradient(135deg, rgba(80,15,30,0.55) 0%, rgba(30,8,16,0.95) 100%)", padding: "28px 24px", textAlign: "center", marginBottom: 18, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1), 0 0 28px rgba(255,77,109,0.25)" }}>
          <div style={{ fontSize: "3.6rem", marginBottom: 8, filter: "drop-shadow(0 0 18px rgba(255,77,109,0.6))" }}>🚫</div>
          <div style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: "1.3rem", color: "#ffb3c1", marginBottom: 8, letterSpacing: "-0.01em" }}>
            Dieser Song ist boykottiert
          </div>
          <div style={{ fontSize: "0.92rem", color: "var(--muted)", lineHeight: 1.5, maxWidth: 360, margin: "0 auto" }}>
            Für <b style={{ color: "#ffd6ea" }}>{esc(s.title)}</b> werden von uns keine Punkte vergeben.
          </div>
        </div>
        <button className="primary" onClick={onClose} style={{ padding: "14px 32px", fontSize: "1rem", fontWeight: 800, borderRadius: 14 }}>
          Verstanden
        </button>
      </div>
    );
  }

  // 12 Punkte pro Juror nur einmal pro Jahr: gibt es schon einen anderen Song mit 12?
  let twelveTaken = null;
  for (const yy of S.years) {
    if (!Object.keys(yy.shows).some((k) => yy.shows[k].some((en) => en.id === entry.id))) continue;
    for (const k in yy.shows) {
      for (const en of yy.shows[k]) {
        if (!en.songId || en.songId === entry.songId) continue;
        if (getRatings(en)[activeJuryId] === 12) { twelveTaken = songById(en.songId); break; }
      }
      if (twelveTaken) break;
    }
  }
  const twelveLocked = !!twelveTaken && localVal !== 12;

  const displayVal = localVal;
  const hasVal = displayVal !== null && displayVal !== undefined;
  const isActive12 = displayVal === 12;

  // ---------- KACHEL-BUTTON (1-10) ----------
  const glossStyle = { position: "absolute", left: 0, right: 0, top: 0, height: "46%", borderRadius: "inherit", background: "linear-gradient(180deg, rgba(255,255,255,0.26) 0%, rgba(255,255,255,0) 100%)", pointerEvents: "none" };
  const renderScoreBtn = (p) => {
    const isActive = displayVal === p;
    const colorStyle = parseStyleString(pc(p));
    return (
      <button
        key={p}
        className="rd-tile"
        onClick={() => setLocalVal(displayVal === p ? null : p)}
        style={{
          ...colorStyle,
          animationDelay: (p * 0.025) + "s",
          position: "relative",
          width: "100%",
          aspectRatio: "1 / 1.08",
          fontFamily: "var(--number-font)",
          fontSize: "1.95rem",
          borderRadius: 16,
          overflow: "hidden",
          border: isActive ? "2px solid #fff" : "1px solid rgba(255,255,255,0.18)",
          cursor: "pointer",
          display: "grid",
          placeItems: "center",
          padding: 0,
          opacity: hasVal && !isActive ? 0.42 : 1,
          filter: hasVal && !isActive ? "saturate(0.7)" : "none",
          transition: "opacity 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease, filter 0.15s ease",
          transform: isActive ? "translateY(-3px) scale(1.04)" : undefined,
          boxShadow: isActive
            ? "0 0 0 2px rgba(255,255,255,0.85) inset, 0 12px 26px rgba(0,0,0,0.6), 0 0 28px rgba(255,255,255,0.35)"
            : "inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -3px 6px rgba(0,0,0,0.22), 0 4px 10px rgba(0,0,0,0.45)",
          outline: "none",
          zIndex: isActive ? 2 : 1,
        }}
        onMouseEnter={(ev) => { if (!isActive) { ev.currentTarget.style.opacity = "1"; ev.currentTarget.style.filter = "none"; } }}
        onMouseLeave={(ev) => { if (!isActive) { ev.currentTarget.style.opacity = hasVal ? "0.42" : "1"; ev.currentTarget.style.filter = hasVal ? "saturate(0.7)" : "none"; } }}
      >
        <span aria-hidden="true" style={glossStyle} />
        <span style={{ position: "relative", zIndex: 1, lineHeight: 1, textShadow: "0 2px 6px rgba(0,0,0,0.35)" }}>{p}</span>
      </button>
    );
  };

  const ringCol = displayVal === 12 ? "#d8b4fe" : displayVal === 10 ? "#ffd166" : "#ff2d95";
  const ringDeg = hasVal ? Math.round((displayVal / 12) * 360) : 0;
  const medalColor = displayVal === 12 ? "#e9d5ff" : displayVal === 10 ? "var(--gold)" : "#fff";
  const glowCol = displayVal === 12 ? "rgba(216,180,254,0.24)" : displayVal === 10 ? "rgba(255,209,102,0.22)" : hasVal ? "rgba(255,45,149,0.18)" : "rgba(148,94,255,0.14)";

  return (
    <div className={rdFresh ? "" : "rd-still"} style={{ display: "flex", flexDirection: "column", alignItems: "stretch" }}>
      <style>{`
        .rd-still .rd-in,.rd-still .rd-tile,.rd-still .rd-pop{animation:none}
        @property --rd-deg{syntax:"<angle>";inherits:false;initial-value:0deg}
        @property --rd-col{syntax:"<color>";inherits:false;initial-value:#ff2d95}
        @keyframes rdIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
        @keyframes rdPop{0%{transform:scale(.6);opacity:.3}60%{transform:scale(1.14)}100%{transform:scale(1);opacity:1}}
        @keyframes rdShine{0%,55%{transform:translateX(-130%) skewX(-20deg)}100%{transform:translateX(420%) skewX(-20deg)}}
        .rd-in{animation:rdIn .34s ease-out backwards}
        .rd-d1{animation-delay:.06s}.rd-d2{animation-delay:.12s}.rd-d3{animation-delay:.18s}
        .rd-tile{animation:rdIn .3s ease-out backwards}
        .rd-tile:hover{transform:translateY(-2px)}
        .rd-tile:active{transform:scale(.96) !important}
        .rd-pop{display:inline-block;animation:rdPop .28s ease-out}
        .rd-shine{position:absolute;top:0;bottom:0;left:0;width:28%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);animation:rdShine 5s ease-in-out infinite;pointer-events:none;will-change:transform}
        @media (prefers-reduced-motion:reduce){.rd-in,.rd-tile,.rd-pop,.rd-shine{animation:none}}
      `}</style>

      {/* ============ KOPF: Flagge rechts, Titel/Interpret links ============ */}
      <div
        className="rd-in"
        style={{
          position: "relative",
          overflow: "hidden",
          borderRadius: 22,
          border: "1px solid rgba(255,255,255,0.1)",
          background: "radial-gradient(90% 140% at 100% 0%, rgba(148,94,255,0.24) 0%, transparent 60%), linear-gradient(135deg, #1a0d34 0%, #080413 100%)",
          padding: "24px 24px 22px",
          marginBottom: 12,
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12), 0 18px 44px rgba(0,0,0,0.6)",
        }}
      >
        <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 24, right: 24, height: 1, background: "linear-gradient(90deg, transparent, rgba(255,209,102,0.85), transparent)", pointerEvents: "none" }} />
        <div aria-hidden="true" style={{ position: "absolute", bottom: 0, left: 24, right: 24, height: 1, background: "linear-gradient(90deg, transparent, rgba(148,94,255,0.5), transparent)", pointerEvents: "none" }} />
        <div
          aria-hidden="true"
          style={{
            position: "absolute", top: 0, bottom: 0, right: 0, width: "70%",
            backgroundImage: `url('https://flagcdn.com/w320/${s.cc}.png')`,
            backgroundSize: "cover", backgroundPosition: "center",
            opacity: 0.6,
            WebkitMaskImage: "linear-gradient(to left, #000 0%, transparent 100%)",
            maskImage: "linear-gradient(to left, #000 0%, transparent 100%)",
            pointerEvents: "none",
          }}
        />
        <div
          aria-hidden="true"
          style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(8,4,18,0.65) 0%, rgba(8,4,18,0) 78%)", pointerEvents: "none" }}
        />
        <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "3px 12px 3px 4px", borderRadius: 999,
              background: "rgba(0,0,0,0.35)", border: "1px solid rgba(255,209,102,0.45)",
              fontFamily: "var(--display)", fontSize: "0.64rem", fontWeight: 800,
              letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--gold)",
              backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)",
            }}>
              <span style={{ width: 20, height: 20, borderRadius: "50%", display: "grid", placeItems: "center", background: "linear-gradient(135deg, #ffe08a, #e0a82e)", color: "#3a2400", fontSize: "0.68rem", fontWeight: 900, letterSpacing: 0 }}>
                {esc(String(activeName || "?").charAt(0).toUpperCase())}
              </span>
              {esc(activeName)}
            </span>
          </div>
          <h2 style={{ margin: "4px 0 0", fontFamily: "var(--display)", fontSize: "clamp(1.6rem, calc(3.6 * var(--vw)), 2.1rem)", fontWeight: 800, letterSpacing: "-0.03em", color: "#fff", lineHeight: 1.08, textShadow: "0 2px 8px rgba(0,0,0,0.9)" }}>
            {esc(s.title)}
          </h2>
          <p style={{ margin: 0, fontFamily: "var(--display)", fontSize: "clamp(0.88rem, calc(1.6 * var(--vw)), 1.02rem)", fontWeight: 500, color: "#eadffb", lineHeight: 1.35, textShadow: "0 1px 4px rgba(0,0,0,0.9)" }}>
            {esc(s.artist)}
            <span style={{ margin: "0 9px", color: "rgba(255,255,255,0.35)" }}>·</span>
            <span style={{ color: "var(--gold)", fontWeight: 700 }}>{esc(CN[s.cc] || s.cc.toUpperCase())}</span>
          </p>
        </div>
      </div>

      {/* ============ PUNKTE ============ */}
      <div
        className="rd-in rd-d1"
        style={{
          borderRadius: 22,
          position: "relative",
          border: "1px solid rgba(148,94,255,0.3)",
          background: `radial-gradient(110% 60% at 50% 0%, ${glowCol} 0%, transparent 65%), linear-gradient(160deg, rgba(28,16,56,0.94) 0%, rgba(9,5,20,0.98) 100%)`,
          padding: "18px 16px 18px",
          marginBottom: 12,
          transition: "background 0.3s ease",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.09), 0 14px 36px rgba(0,0,0,0.55)",
        }}
      >
        {/* Medaille */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 22, marginTop: 4 }}>
          <div style={{
            width: 150, height: 150, borderRadius: "50%", flexShrink: 0, padding: 7, boxSizing: "border-box",
            background: "conic-gradient(from 0deg, var(--rd-col) 0deg var(--rd-deg), rgba(255,255,255,0.09) var(--rd-deg) 360deg)",
            "--rd-deg": (ringReady ? ringDeg : 0) + "deg",
            "--rd-col": ringCol,
            transition: "--rd-deg 0.5s cubic-bezier(0.4, 0, 0.2, 1), --rd-col 0.5s ease, box-shadow 0.4s ease",
            boxShadow: hasVal ? `0 0 38px ${glowCol}, 0 0 0 1px rgba(255,255,255,0.06), 0 10px 26px rgba(0,0,0,0.55)` : "0 0 0 1px rgba(255,255,255,0.06), 0 10px 26px rgba(0,0,0,0.55)",
          }}>
            <div style={{
              position: "relative", width: "100%", height: "100%", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
              background: "radial-gradient(circle at 50% 28%, #34205f 0%, #0c061c 75%)",
              boxShadow: "inset 0 3px 14px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.12), inset 0 0 0 1px rgba(255,255,255,0.05)",
            }}>
              <span aria-hidden="true" style={{ position: "absolute", top: 7, left: "18%", right: "18%", height: "34%", borderRadius: "50%", background: "linear-gradient(180deg, rgba(255,255,255,0.14), rgba(255,255,255,0))", pointerEvents: "none" }} />
              <span key={String(displayVal)} className="rd-pop" style={{ position: "relative", fontFamily: "var(--number-font)", fontSize: "4.6rem", lineHeight: 1, color: hasVal ? medalColor : "var(--muted-dim)", textShadow: hasVal ? `0 0 26px ${ringCol}, 0 3px 8px rgba(0,0,0,0.7)` : "none" }}>
                {hasVal ? displayVal : "–"}
              </span>
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 9, marginBottom: 9 }}>
          {[1, 2, 3, 4, 5].map(renderScoreBtn)}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 9, marginBottom: 16 }}>
          {[6, 7, 8, 9, 10].map(renderScoreBtn)}
        </div>

        {/* Trenner */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
          <div style={{ flex: 1, height: 1, background: "linear-gradient(90deg, transparent, rgba(216,180,254,0.45))" }} />
          <span style={{ fontFamily: "var(--display)", fontSize: "0.6rem", fontWeight: 800, letterSpacing: "0.24em", textTransform: "uppercase", color: "#d8b4fe" }}>Höchste Wertung</span>
          <div style={{ flex: 1, height: 1, background: "linear-gradient(270deg, transparent, rgba(216,180,254,0.45))" }} />
        </div>

        {/* 12 Punkte */}
        <button
          className="rd-tile"
          disabled={twelveLocked}
          onClick={() => { if (!twelveLocked) setLocalVal(displayVal === 12 ? null : 12); }}
          style={{
            animationDelay: "0.3s",
            ...parseStyleString(pc(12)),
            position: "relative",
            width: "100%",
            height: 70,
            fontFamily: "var(--number-font)",
            fontSize: "2.3rem",
            borderRadius: 18,
            overflow: "hidden",
            border: isActive12 ? "2px solid #fff" : "1px solid rgba(233,213,255,0.6)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            padding: "0 20px",
            opacity: hasVal && !isActive12 ? 0.5 : 1,
            ...(twelveLocked ? { filter: "grayscale(1)", opacity: 0.35, cursor: "not-allowed" } : null),
            transition: "opacity 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease",
            transform: isActive12 ? "translateY(-2px)" : undefined,
            boxShadow: isActive12
              ? "0 0 0 2px rgba(255,255,255,0.9) inset, 0 14px 30px rgba(0,0,0,0.6), 0 0 38px rgba(216,180,254,0.65)"
              : "inset 0 1px 0 rgba(255,255,255,0.28), inset 0 -3px 8px rgba(0,0,0,0.3), 0 5px 14px rgba(0,0,0,0.45)",
            outline: "none",
          }}
          onMouseEnter={(ev) => { if (!isActive12 && !twelveLocked) ev.currentTarget.style.opacity = "1"; }}
          onMouseLeave={(ev) => { if (!isActive12 && !twelveLocked) ev.currentTarget.style.opacity = hasVal ? "0.5" : "1"; }}
        >
          <span aria-hidden="true" style={glossStyle} />
          <span aria-hidden="true" className="rd-shine" />
          <span style={{ lineHeight: 1, position: "relative", textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}>12</span>
          <span style={{
            position: "relative",
            fontFamily: "var(--display)", fontSize: "0.7rem", fontWeight: 900, letterSpacing: "0.2em",
            textTransform: "uppercase", padding: "5px 12px", borderRadius: 999,
            background: "rgba(0,0,0,0.38)", border: "1px solid rgba(255,255,255,0.45)", color: "#fff", lineHeight: 1,
          }}>★ Douze Points</span>
        </button>

        {twelveLocked && (
          <div style={{ marginTop: 12, textAlign: "center", fontSize: "0.8rem", lineHeight: 1.4, color: "var(--muted)" }}>
            Die 12 Punkte hast du schon an <b style={{ color: "#fff" }}>{esc(twelveTaken.title)}</b> ({esc(CN[twelveTaken.cc] || twelveTaken.cc.toUpperCase())}) vergeben – du kannst keine 12 Punkte mehr geben.
          </div>
        )}

        {hasVal && (
          <div style={{ display: "flex", justifyContent: "center", marginTop: 14 }}>
            <button
              onClick={() => setLocalVal(null)}
              style={{
                background: "transparent", border: "1px solid rgba(148,94,255,0.28)", borderRadius: 999,
                padding: "5px 16px", color: "var(--muted)", fontFamily: "var(--display)", fontSize: "0.68rem",
                fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer",
              }}
            >
              × Auswahl löschen
            </button>
          </div>
        )}
      </div>

      {/* ============ ✕-TIPP (nur Semi-Finals) ============ */}
      {canTipNq && (
        <button
          type="button"
          className="rd-in rd-d2"
          onClick={() => setNqTip((v) => !v)}
          style={{
            width: "100%", display: "flex", alignItems: "center", gap: 12,
            padding: "12px 14px", marginBottom: 12, borderRadius: 16,
            cursor: "pointer", textAlign: "left", color: "inherit",
            border: nqTip ? "1.5px solid rgba(255,77,109,0.7)" : "1px solid rgba(255,255,255,0.12)",
            background: nqTip ? "linear-gradient(135deg, rgba(255,77,109,0.2) 0%, rgba(60,10,22,0.6) 100%)" : "linear-gradient(160deg, rgba(26,15,52,0.7) 0%, rgba(10,5,22,0.85) 100%)",
            boxShadow: nqTip ? "0 0 24px rgba(255,77,109,0.18)" : "inset 0 1px 0 rgba(255,255,255,0.06)",
          }}
        >
          <span style={{
            width: 34, height: 34, borderRadius: "50%", flexShrink: 0,
            display: "grid", placeItems: "center", fontWeight: 900, fontSize: "0.95rem", color: "#fff",
            background: nqTip ? "linear-gradient(135deg, #ff4d6d, #dc2626)" : "rgba(255,255,255,0.1)",
          }}>✕</span>
          <span style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}>
            <span style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: "0.92rem", color: nqTip ? "#ffd1d9" : "var(--ink)" }}>Ausscheiden tippen</span>
            <span style={{ fontSize: "0.74rem", color: "var(--muted)" }}>Ich glaube, der Song kommt nicht ins Finale</span>
          </span>
          <span style={{
            position: "relative", width: 42, height: 24, borderRadius: 999, flexShrink: 0,
            background: nqTip ? "#dc2626" : "rgba(255,255,255,0.15)",
            transition: "background 0.15s ease",
          }}>
            <span style={{
              position: "absolute", top: 2, left: nqTip ? 20 : 2, width: 20, height: 20, borderRadius: "50%",
              background: "#fff", boxShadow: "0 1px 3px rgba(0,0,0,0.5)", transition: "left 0.15s ease",
            }} />
          </span>
        </button>
      )}

      {/* ============ BUTTONS ============ */}
      <div className="rd-in rd-d3" style={{ display: "grid", gridTemplateColumns: "1fr 1.8fr", gap: 12 }}>
        <button className="rd-cancel" onClick={onClose}>
          Abbrechen
        </button>
        <button className="rd-save" onClick={() => onSave(entry.id, activeJuryId, localVal, canTipNq ? nqTip : undefined)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 12.5 9.5 18 20 6.5" /></svg>
          <span>Speichern</span>
        </button>
      </div>
    </div>
  );
};

// ---- SettingsDialog ----
export const SettingsDialog = ({ S, currentUser, isRealAdmin, adminViewOff, setAdminViewOff, onSaveNames, onImport, onExport, onOpenJson, onClose, showToast, autoHardReset, updateS }) => {
  const canEdit = !!currentUser;
  const [values, setValues] = useState(() => {
    const m = {};
    S.jury.forEach((j) => m[j.id] = j.name);
    return m;
  });

  const handleImport = (ev) => {
    const f = ev.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const imported = JSON.parse(r.result);
        onImport(imported);
      } catch (e) {
        showToast("Invalid file", "error");
      }
    };
    r.readAsText(f);
  };

  const handleSave = () => {
    const inputs = S.jury.map((j) => ({ dataset: { jn: j.id }, value: values[j.id] || "" }));
    onSaveNames(inputs);
  };

  return (
    <>
      <h3>Settings</h3>
      {!canEdit && (
        <p className="hint" style={{ color: "var(--red)", fontWeight: 600, background: "rgba(255,77,109,0.1)", padding: "10px 14px", borderRadius: 10, border: "1px solid rgba(255,77,109,0.3)", marginBottom: 16 }}>
          ⚠️ Logge dich mit Google ein, um Export/Import/JSON zu nutzen.
        </p>
      )}
      {S.jury.map((j) => (
        <label key={j.id}>
          {j.id.toUpperCase()} Name
          <input value={values[j.id] || ""} onChange={(e) => setValues((v) => ({ ...v, [j.id]: e.target.value }))} />
        </label>
      ))}

      {/* NEU: Admin-Modus Toggle */}
      {isRealAdmin && (
        <label style={{ flexDirection: "row", alignItems: "center", gap: 12, marginTop: 16, cursor: "pointer", background: "rgba(255,255,255,0.05)", padding: "12px", borderRadius: 12, border: "1px solid var(--line)" }}>
          <input 
            type="checkbox" 
            checked={!adminViewOff} 
            onChange={(e) => {
              const newVal = !e.target.checked;
              setAdminViewOff(newVal);
              localStorage.setItem("esc-admin-view-off", newVal ? "true" : "false");
            }} 
          />
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <span style={{ color: "var(--ink)", fontWeight: 600 }}>Admin-Modus</span>
            <span style={{ fontSize: "0.75rem", color: "var(--muted)", fontWeight: 500 }}>Erlaubt das Bearbeiten von Tipps anderer Juroren.</span>
          </div>
        </label>
      )}

      <hr style={{ border: 0, borderTop: "1px solid var(--line)", margin: "20px 0" }} />
      
      <label style={{ flexDirection: "row", alignItems: "center", gap: 12, cursor: "pointer", background: "rgba(255,255,255,0.05)", padding: "12px", borderRadius: 12, border: "1px solid var(--line)" }}>
        <input 
          type="checkbox" 
          checked={autoHardReset} 
          onChange={(e) => {
            const checked = e.target.checked;
            updateS((prev) => ({ ...prev, autoHardReset: checked }));
          }} 
        />
        <span style={{ color: "var(--ink)", fontWeight: 600 }}>Auto-Hard-Reset beim Laden (Cache leeren)</span>
      </label>
      <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
        {/* Export Button */}
        <button 
          onClick={onExport} 
          disabled={!canEdit}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            padding: "8px 10px",
            borderRadius: 10,
            background: "linear-gradient(145deg, rgba(26,14,52,0.95) 0%, rgba(12,6,26,0.98) 100%)",
            border: "1px solid rgba(148,94,255,0.25)",
            color: canEdit ? "var(--ink)" : "var(--muted)",
            fontWeight: 600,
            fontSize: "0.8rem",
            whiteSpace: "nowrap",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)",
            cursor: canEdit ? "pointer" : "not-allowed",
            opacity: canEdit ? 1 : 0.4,
            transition: "all 0.15s ease",
          }}
          onMouseEnter={(e) => { if (canEdit) { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.borderColor = "rgba(148,94,255,0.5)"; e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.08), 0 6px 16px rgba(0,0,0,0.4)"; } }}
          onMouseLeave={(e) => { if (canEdit) { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(148,94,255,0.25)"; e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)"; } }}
        >
          <span style={{ fontSize: "1rem" }}>📤</span> Export
        </button>
        
        {/* Import Button */}
        <label 
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            padding: "8px 10px",
            borderRadius: 10,
            background: "linear-gradient(145deg, rgba(26,14,52,0.95) 0%, rgba(12,6,26,0.98) 100%)",
            border: "1px solid rgba(148,94,255,0.25)",
            color: canEdit ? "var(--ink)" : "var(--muted)",
            fontWeight: 600,
            fontSize: "0.8rem",
            whiteSpace: "nowrap",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)",
            cursor: canEdit ? "pointer" : "not-allowed",
            opacity: canEdit ? 1 : 0.4,
            transition: "all 0.15s ease",
            margin: 0,
          }}
          onMouseEnter={(e) => { if (canEdit) { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.borderColor = "rgba(148,94,255,0.5)"; e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.08), 0 6px 16px rgba(0,0,0,0.4)"; } }}
          onMouseLeave={(e) => { if (canEdit) { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(148,94,255,0.25)"; e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)"; } }}
        >
          <span style={{ fontSize: "1rem" }}>📥</span> Import
          <input type="file" style={{ display: "none" }} disabled={!canEdit} onChange={handleImport} />
        </label>

        {/* JSON Button */}
        <button 
          onClick={onOpenJson} 
          disabled={!canEdit}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            padding: "8px 10px",
            borderRadius: 10,
            background: "linear-gradient(145deg, rgba(26,14,52,0.95) 0%, rgba(12,6,26,0.98) 100%)",
            border: "1px solid rgba(148,94,255,0.25)",
            color: canEdit ? "var(--ink)" : "var(--muted)",
            fontWeight: 600,
            fontSize: "0.8rem",
            whiteSpace: "nowrap",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)",
            cursor: canEdit ? "pointer" : "not-allowed",
            opacity: canEdit ? 1 : 0.4,
            transition: "all 0.15s ease",
          }}
          onMouseEnter={(e) => { if (canEdit) { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.borderColor = "rgba(148,94,255,0.5)"; e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.08), 0 6px 16px rgba(0,0,0,0.4)"; } }}
          onMouseLeave={(e) => { if (canEdit) { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(148,94,255,0.25)"; e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)"; } }}
        >
          <span style={{ fontSize: "1rem" }}>💻</span> JSON
        </button>
      </div>
      <div className="actions">
        <button className="ghost" onClick={onClose}>Close</button>
        <button className="primary" onClick={handleSave}>Save</button>
      </div>
    </>
  );
};

// ---- JsonDialog ----
export const JsonDialog = ({ S, onSave, onBack, onClose }) => {
  const [text, setText] = useState(JSON.stringify(S, null, 2));
  return (
    <>
      <h3>JSON Editor</h3>
      <p className="hint">Bearbeite den gesamten JSON-State direkt hier:</p>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ width: "100%", height: 320, fontFamily: "monospace", background: "var(--panel2-solid)", color: "var(--ink)", border: "1px solid var(--line)", borderRadius: 12, padding: 14, resize: "vertical", fontSize: "0.85rem", lineHeight: 1.5 }}
      />
      <div className="actions">
        <button className="ghost" onClick={onBack}>Zurück</button>
        <button className="primary" onClick={() => onSave(text)}>Speichern & Anwenden</button>
      </div>
    </>
  );
};
