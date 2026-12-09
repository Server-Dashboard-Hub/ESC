// ============================================================
// Kleine, stabile UI-Bausteine (Flagge, Typ-Abzeichen, ESC-Intro)
// ============================================================
import { useEffect, useState } from 'react';
import { contestType } from './helpers.js';

// ---------- FLAG COMPONENT ----------
export const Flag = ({ cc }) => (
  <img
    className="flag" data-cc={cc}
    src={`https://flagcdn.com/w40/${cc}.png`}
    srcSet={`https://flagcdn.com/w40/${cc}.png 1x, https://flagcdn.com/w80/${cc}.png 2x`}
    width="22" height="15" alt={cc.toUpperCase()}
    loading="lazy" decoding="async"
    onError={(e) => {
      const i = e.target;
      if (!i.dataset.s) { i.dataset.s = 1; i.removeAttribute("srcset"); i.src = `https://flagcdn.com/w40/${cc}.png`; return; }
      const sp = document.createElement("span");
      sp.textContent = cc.toUpperCase().split("").map((c) => String.fromCodePoint(127397 + c.charCodeAt(0))).join("") + " ";
      i.replaceWith(sp);
    }}
  />
);

// Schlichte SVG-Icons für die Wettbewerb-Typen (statt Emojis)
export const TypeIcon = ({ t, size = 14 }) => {
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  if (t === "other") return <svg {...p}><rect x="4" y="4" width="7" height="7" rx="2" /><rect x="13" y="4" width="7" height="7" rx="2" /><rect x="4" y="13" width="7" height="7" rx="2" /><rect x="13" y="13" width="7" height="7" rx="2" /></svg>;
  if (t === "asia") return <svg {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3c2.6 2.7 4 5.7 4 9s-1.4 6.3-4 9c-2.6-2.7-4-5.7-4-9s1.4-6.3 4-9z" /></svg>;
  if (t === "junior") return <svg {...p} fill="currentColor"><path d="M12 3.2l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.6 6.8 19.4l1-5.9L3.5 9.4l5.9-.8z" /></svg>;
  return <svg {...p}><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0" /><path d="M12 18v3" /></svg>;
};

// Schönes Typ-Abzeichen statt "(Asia)" im Text
export const typeBadge = (y) => {
  if (!y) return null;
  const t = contestType(y);
  const sfx = String(y.suffix || "").trim();
  if (t === "esc" && !sfx) return null;
  const cls = t === "asia" ? "ct-asia" : t === "junior" ? "ct-junior" : "ct-custom";
  const txt = t === "asia" ? "Asia" : t === "junior" ? "Junior" : sfx;
  return <span className={"ct-badge " + cls}>{(t === "asia" || t === "junior") && <TypeIcon t={t} size={12} />}{txt}</span>;
};

// Auswahl-Karten für den Wettbewerb-Typ (Dialoge)
export const TypePick = ({ value, onChange }) => (
  <div className="ct-pick">
    {[["esc", "Eurovision"], ["asia", "Asia"], ["junior", "Junior"]].map((t) => (
      <button type="button" key={t[0]} className={"ct-opt ct-opt-" + t[0] + (value === t[0] ? " on" : "")} onClick={() => onChange(t[0])}>
        <span><TypeIcon t={t[0]} size={22} /></span>{t[1]}
      </button>
    ))}
  </div>
);

// ---- ESC-Intro: einmal pro Seitenaufruf ----
export let ESC_INTRO_SHOWN = false;

export const EscIntro = () => {
  const [show, setShow] = useState(!ESC_INTRO_SHOWN);
  useEffect(() => {
    if (!show) return;
    ESC_INTRO_SHOWN = true;
    const t = setTimeout(() => setShow(false), 2250);
    return () => clearTimeout(t);
  }, [show]);
  if (!show) return null;
  return (
    <div className="esc-intro" onClick={() => setShow(false)} aria-hidden="true">
      <div className="esc-intro-glow" />
      <img className="esc-intro-logo" src="./ESCLOGO.png" alt="" />
    </div>
  );
};

// ---- Halle + Kapazität (kleine Info-Zeile) ----
export const VenueInfo = ({ y, className = "" }) => {
  if (!y || !y.venue) return null;
  return (
    <div className={"venue-info " + className}>
      <span className="venue-name">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 20h18" /><path d="M5 20V10c0-3 3.1-5 7-5s7 2 7 5v10" /><path d="M9 20v-5h6v5" /></svg>
        <span>{y.venue}</span>
      </span>
      {y.capacity ? (
        <span className="venue-cap">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3.2" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><path d="M16 5a3.2 3.2 0 0 1 0 6" /><path d="M18 14.3c1.8.8 3 2.6 3 4.7" /></svg>
          {y.capacity}
        </span>
      ) : null}
    </div>
  );
};
