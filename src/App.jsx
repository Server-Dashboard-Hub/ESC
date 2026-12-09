// ============================================================
// ESC SCOREBOARD — React-Version (1:1 Port)
// Alles optisch & funktional identisch zur index.html-Version.
// ============================================================

import { useEffect, useRef, useState, useCallback, Fragment } from 'react';
import { ALLOWED_USERS, CN, DEF_N, JCOL, KEY, MEKEY, SHOWS, firebaseConfig, getIso3 } from './data.js';
import { EditCityDialog, EditDatesDialog, EditNoDialog, EditYearDialog, JsonDialog, NewYearDialog, PickerDialog, RatingDialog, SettingsDialog, SongDialog } from './dialogs.jsx';
import { CONTEST_TYPES, avgFont, contestType, esc, escH, flat, fmtAvg, fresh, fromTree, idx, loadState, parseStyleString, pc, pcDiff, resolveBgImage, sortShowsList, toTree, typeSuffix } from './helpers.js';
import { BASE_CSS_A, BASE_CSS_B, BATTLE_TABLE_CSS, injectBattleStyles } from './styles.js';
import { EscIntro, Flag, TypeIcon, typeBadge, VenueInfo } from './ui.jsx';
import { MAP_GEO, MAP_MICRO, buildMapPaths, buildMapInset, loadMapGeo, mapColor, ratingColor } from './worldmap.js';

// ============================================================
// GLOBAL STYLES (aus deiner index.html — 1:1)
// ============================================================
const GLOBAL_STYLES = BASE_CSS_A + `/* ============ HOME PAGE REWORK ============ */

.home-hero {
  text-align: center;
  padding: 64px 0 36px;
  position: relative;
}
.home-hero-logo {
  display: block;
  margin: 0 auto;
  height: clamp(90px, calc(14 * var(--vw)), 170px);
  width: auto;
  max-width: 100%;
  object-fit: contain;
  filter:
    drop-shadow(0 4px 20px rgba(0,0,0,0.5))
    drop-shadow(0 0 24px rgba(255,45,149,0.15))
    drop-shadow(0 0 8px rgba(255,209,102,0.15));
  /* Kein Verzerren, keine harten Kanten */
}
.home-hero-sub {
  font-family: var(--display);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted-dim);
  margin: 14px 0 0;
}

.home-actions {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  justify-content: center;
  margin: 0 auto 48px;
  max-width: 760px;
}
.home-action-btn {
  flex: 1;
  min-width: 220px;
  max-width: 360px;
  padding: 10px 18px; /* Flacher */
  border-radius: 14px;
  background: linear-gradient(145deg, rgba(26,14,52,0.95) 0%, rgba(12,6,26,0.98) 100%);
  border: 1px solid rgba(148,94,255,0.2);
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.05), 
    0 4px 12px rgba(0,0,0,0.35);
  display: flex;
  align-items: center;
  gap: 14px;
  text-align: left;
  cursor: pointer;
  transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
}
.home-action-btn:hover {
  transform: translateY(-2px);
  border-color: rgba(168,85,247,0.45);
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.08), 
    0 8px 20px rgba(0,0,0,0.5), 
    0 0 16px rgba(168,85,247,0.12);
}
.home-action-primary {
  background: linear-gradient(145deg, rgba(70,18,80,0.85) 0%, rgba(25,8,45,0.98) 100%);
  border-color: rgba(255,45,149,0.35);
}
.home-action-primary:hover {
  border-color: rgba(255,45,149,0.6);
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.1), 
    0 8px 20px rgba(0,0,0,0.5), 
    0 0 20px rgba(255,45,149,0.2);
}
.home-action-icon {
  font-size: 1.4rem;
  line-height: 1;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%);
  border: 1px solid rgba(255,255,255,0.08);
  display: grid;
  place-items: center;
  filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5));
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.1);
}
.home-action-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}
.home-action-text b {
  font-family: var(--display);
  font-size: 0.98rem;
  font-weight: 800;
  color: var(--ink);
  letter-spacing: -0.01em;
  text-shadow: 0 1px 2px rgba(0,0,0,0.5);
}
.home-action-text small {
  font-size: 0.75rem;
  color: var(--muted);
  font-weight: 500;
  opacity: 0.9;
}

.home-section-label {
  display: flex;
  align-items: center;
  gap: 10px;
  max-width: 1400px;
  margin: 0 auto 16px;
  padding: 0 4px;
  font-family: var(--display);
  font-weight: 800;
  font-size: 0.74rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted);
}
.home-section-count {
  font-size: 0.66rem;
  background: var(--panel2-solid);
  color: var(--gold);
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid rgba(255,209,102,0.25);
  letter-spacing: 0.05em;
}

/* ===== UPCOMING HERO (großer Block oben) ===== */
.upcoming-hero {
  position: relative;
  overflow: hidden;
  cursor: pointer;
  max-width: 1400px;
  margin: 0 auto 24px;
  border-radius: 22px;
  border: 1px solid rgba(255,209,102,0.6);
  background-color: #1a0f33; /* Fallback */
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.12),
    inset 0 -2px 10px rgba(0,0,0,0.4),
    0 14px 40px rgba(0,0,0,0.55),
    0 0 32px rgba(255,209,102,0.18);
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}
.upcoming-hero:hover {
  transform: translateY(-3px);
  border-color: #ffd166;
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.16),
    inset 0 -2px 10px rgba(0,0,0,0.4),
    0 18px 44px rgba(0,0,0,0.65),
    0 0 48px rgba(255,209,102,0.4);
}

/* Text-Bereich: KEIN eigener Hintergrund, nur Schatten für Lesbarkeit */
.upcoming-hero-inner {
  position: relative;
  z-index: 1;
  padding: 22px 28px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  text-shadow: 0 2px 8px rgba(0,0,0,0.9), 0 0 30px rgba(0,0,0,0.7);
}

/* === FLAGGE FÜR UPCOMING-HERO === */
.upcoming-hero-flag-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background-size: contain !important;
  background-position: center center;
  background-repeat: no-repeat;
  opacity: 0.85;
  filter: saturate(1.15) contrast(1.05);
  pointer-events: none;
  z-index: 0;
  transition: opacity 0.3s ease;
  mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 12%, rgba(0,0,0,1) 30%, rgba(0,0,0,1) 70%, rgba(0,0,0,0.35) 88%, transparent 100%);
  -webkit-mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 12%, rgba(0,0,0,1) 30%, rgba(0,0,0,1) 70%, rgba(0,0,0,0.35) 88%, transparent 100%);
}
.upcoming-hero:hover .upcoming-hero-flag-bg {
  opacity: 1;
}
.upcoming-hero-top {
  display: flex;
  align-items: center;
  gap: 8px;
}
.upcoming-hero-badge {
  font-family: var(--display);
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 4px 12px;
  border-radius: 999px;
  background: linear-gradient(135deg, #ffd166 0%, #ffae00 100%);
  color: #1d1d1d;
  border: 1px solid #fff6cc;
  box-shadow: 0 2px 10px rgba(255,209,102,0.6), inset 0 1px 0 rgba(255,255,255,0.6);
}

.upcoming-hero-body {
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}
.upcoming-hero-left {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
.upcoming-hero-year {
  font-family: var(--display);
  font-size: 2.4rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1;
  color: #ffffff;
  text-shadow: 0 2px 10px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.6);
}
.upcoming-hero-host {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  font-size: 1.6rem;
  font-weight: 800;
  color: var(--ink);
  margin-top: 6px;
  text-shadow: 0 2px 6px rgba(0,0,0,0.5);
}
.upcoming-hero-bigflag {
  width: 52px !important;
  height: 36px !important;
  object-fit: cover;
  border-radius: 5px !important;
  box-shadow: 0 4px 14px rgba(0,0,0,0.55), 0 0 0 2px rgba(255,255,255,0.25) !important;
}

.upcoming-hero-dates {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-left: auto;
}
.upcoming-date-chip {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 8px 14px;
  border-radius: 12px;
  background: rgba(0,0,0,0.35);
  border: 1px solid rgba(255,209,102,0.3);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.05);
  min-width: 74px;
}
.upcoming-date-label {
  font-family: var(--display);
  font-size: 0.58rem;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--gold);
  opacity: 0.9;
}
.upcoming-date-value {
  font-family: var(--display);
  font-size: 0.92rem;
  font-weight: 800;
  color: #fff3d1;
  letter-spacing: 0.01em;
}
.upcoming-date-empty {
  font-family: var(--display);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--muted);
  font-style: italic;
  padding: 8px 14px;
  border-radius: 10px;
  background: rgba(0,0,0,0.25);
  border: 1px dashed rgba(255,209,102,0.25);
}

.upcoming-hero-stats {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-left: 8px;
}

/* ===== ALL-CONTESTS GRID ===== */
.home-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: 18px;
  max-width: 1400px;
  margin: 0 auto;
}

/* === Karte — CLEAN & ELEGANT (volle Flagge im BG) === */
.home-card {
  position: relative;
  cursor: pointer;
  overflow: hidden;
  border-radius: 16px;
  padding: 16px 16px 14px;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #2a1749 0%, #1a0f33 55%, #120a24 100%);
  border: 1px solid rgba(148,94,255,0.22);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.06),
    0 8px 24px rgba(0,0,0,0.45);
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
  min-height: 128px;
}

.home-card:hover {
  transform: translateY(-3px);
  border-color: rgba(168,85,247,0.55);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.1),
    0 14px 32px rgba(0,0,0,0.6),
    0 0 22px rgba(168,85,247,0.15);
}

/* Flaggen-BG: volle Fläche, edler Fade, überall sichtbar */
.home-card-flag {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  opacity: 0.95;
  filter: saturate(1.15) contrast(1.05);
  pointer-events: none;
  z-index: 0;
  transition: opacity 0.3s ease, transform 0.4s ease;
}
.home-card-flag::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(10,5,22,0.9) 0%, rgba(10,5,22,0.6) 45%, rgba(10,5,22,0.12) 100%);
}
.home-card:hover .home-card-flag {
  opacity: 1;
  transform: scale(1.04);
}

/* Body */
.home-card-body {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  flex: 1;
  position: relative;
  z-index: 1;
}

.home-card-year {
  font-family: var(--display);
  font-size: 1.65rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1;
  color: #f7f4ff;
  background: linear-gradient(135deg, #ffffff 0%, #ffe9b8 50%, #ffd166 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0 2px 4px rgba(0,0,0,0.9)) drop-shadow(0 0 10px rgba(0,0,0,0.6));
}

.home-card-host {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.82rem;
  font-weight: 600;
  color: #ffffff;
  letter-spacing: 0.01em;
  margin-top: 2px;
  text-shadow: 0 1px 4px rgba(0,0,0,0.95), 0 0 10px rgba(0,0,0,0.7);
}
.home-card-host img.flag { display: none; }

/* Top-Badge (Live) */
.home-card-top {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 3;
  display: flex;
  justify-content: flex-end;
  pointer-events: none;
}

.home-badge {
  font-family: var(--display);
  font-size: 0.6rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 3px 9px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  pointer-events: auto;
}
.home-badge-live {
  background: linear-gradient(135deg, #ff4d6d 0%, #d90000 100%);
  color: #fff;
  border: 1px solid #ffb3c1;
  box-shadow: 0 0 12px rgba(255,77,109,0.9), inset 0 1px 0 rgba(255,255,255,0.3);
}
.home-badge-dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: #fff; box-shadow: 0 0 6px #fff;
}

/* Footer: Stats */
.home-card-footer {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 14px;
  position: relative;
  z-index: 1;
}
.home-card-stat {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 3px 8px;
  height: 26px;
  box-sizing: border-box;
  background: linear-gradient(145deg, rgba(20,10,45,0.85) 0%, rgba(10,5,22,0.95) 100%);
  border: 1px solid rgba(255,209,102,0.25);
  border-radius: 6px;
  line-height: 1;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.06), 0 2px 6px rgba(0,0,0,0.4);
}
.home-card-stat-val {
  font-family: var(--number-font);
  font-size: 0.95rem;
  color: var(--gold);
  letter-spacing: 0.02em;
  line-height: 1;
  white-space: nowrap;
  text-shadow: 0 0 10px rgba(255,209,102,0.4);
}
.home-card-stat-lbl {
  font-family: var(--display);
  font-size: 0.5rem;
  font-weight: 800;
  color: rgba(255,209,102,0.7);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  white-space: nowrap;
}
.home-card-stat-divider { 
  display: block;
  width: 1px; 
  height: 14px; 
  background: linear-gradient(to bottom, transparent, rgba(148,94,255,0.4), transparent); 
  margin: 0 2px;
}

/* === UPCOMING — edler Gold-Glow === */
.home-card.is-upcoming {
  border: 1px solid rgba(255,209,102,0.55);
  background:
    linear-gradient(165deg, rgba(58,38,95,0.95) 0%, rgba(30,18,55,1) 55%, rgba(15,8,30,1) 100%);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.1),
    inset 0 -2px 8px rgba(0,0,0,0.4),
    0 12px 34px rgba(0,0,0,0.55),
    0 0 28px rgba(255,209,102,0.18);
}
.home-card.is-upcoming::after {
  background: linear-gradient(90deg, transparent, rgba(255,209,102,0.4), transparent);
}
.home-card.is-upcoming:hover {
  border-color: #ffd166;
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.15),
    inset 0 -2px 8px rgba(0,0,0,0.4),
    0 16px 42px rgba(0,0,0,0.65),
    0 0 44px rgba(255,209,102,0.4);
  transform: translateY(-4px);
}
.home-card.is-upcoming .home-card-year {
  background: linear-gradient(135deg, #ffffff 0%, #ffd166 45%, #ffae00 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.home-card.is-upcoming .home-card-flag {
  opacity: 0.16;
}
.home-card.is-upcoming:hover .home-card-flag {
  opacity: 0.24;
}

/* === LIVE — roter Rahmen-Glow (clean) === */
.home-card.is-live {
  border-color: var(--red);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.08),
    0 0 24px rgba(255,77,109,0.45),
    0 0 48px rgba(255,77,109,0.2),
    0 8px 24px rgba(0,0,0,0.5);
}
.home-card.is-live:hover {
  border-color: #ff6b85;
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.12),
    0 0 36px rgba(255,77,109,0.75),
    0 0 72px rgba(255,77,109,0.3),
    0 14px 32px rgba(0,0,0,0.6);
}

/* Live + Upcoming → Live dominiert */
.home-card.is-live.is-upcoming {
  border-color: var(--red);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.1),
    inset 0 -2px 8px rgba(0,0,0,0.4),
    0 0 36px rgba(255,77,109,0.6),
    0 0 60px rgba(255,209,102,0.2);
}
.home-card.is-live.is-upcoming .home-badge-upcoming { display: none; }

/* ===== HOME: Feinschliff & Animationen (nur transform/opacity) ===== */
@keyframes escLogoIn{0%{opacity:0;transform:scale(.8) translateY(8px)}100%{opacity:1;transform:none}}
@keyframes escFadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes escAura{0%,100%{opacity:.55;transform:translate(-50%,-50%) scale(1)}50%{opacity:.95;transform:translate(-50%,-50%) scale(1.08)}}
@keyframes escPop{0%{opacity:0;transform:scale(.35)}22%{opacity:1;transform:scale(1.08)}34%{transform:scale(.98)}42%,70%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.12)}}
@keyframes escDim{0%{opacity:1}20%,70%{opacity:.08}100%{opacity:1}}

.home-hero::before{
  content:"";position:absolute;left:50%;top:50%;width:min(760px,92%);height:280px;
  transform:translate(-50%,-50%);
  background:radial-gradient(closest-side, rgba(255,45,149,.22), rgba(148,94,255,.11) 55%, transparent);
  animation:escAura 7s ease-in-out infinite;pointer-events:none;z-index:0;
}
.home-hero > *{position:relative;z-index:1}
.home-hero-logo{animation:escLogoIn .9s cubic-bezier(.2,.9,.3,1.15) backwards;transition:transform .45s ease}
.home-hero-logo:hover{transform:scale(1.035)}
.home-hero-sub{display:flex;align-items:center;justify-content:center;gap:14px;animation:escFadeUp .7s ease-out .35s backwards}
.home-hero-sub::before,.home-hero-sub::after{content:"";width:clamp(28px,calc(8 * var(--vw)),90px);height:1px;background:linear-gradient(90deg,transparent,rgba(255,209,102,.6))}
.home-hero-sub::after{transform:scaleX(-1)}

.home-action-btn{position:relative;overflow:hidden;animation:escFadeUp .5s ease-out backwards}
.home-actions .home-action-btn:nth-child(1){animation-delay:.45s}
.home-actions .home-action-btn:nth-child(2){animation-delay:.55s}
.home-actions .home-action-btn:nth-child(3){animation-delay:.65s}
.home-action-btn::after{content:"";position:absolute;top:0;bottom:0;left:0;width:35%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.14),transparent);transform:translateX(-150%) skewX(-20deg);transition:transform .7s ease;pointer-events:none}
.home-action-btn:hover::after{transform:translateX(420%) skewX(-20deg)}
.home-action-icon{transition:transform .28s cubic-bezier(.34,1.56,.64,1)}
.home-action-btn:hover .home-action-icon{transform:scale(1.14) rotate(-6deg)}
.home-action-btn:active{transform:scale(.98)}

.home-section-label::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(148,94,255,.4),transparent)}

.home-card{animation:escFadeUp .55s ease-out backwards}
.home-card:nth-child(1){animation-delay:0.05s}
.home-card:nth-child(2){animation-delay:0.10s}
.home-card:nth-child(3){animation-delay:0.15s}
.home-card:nth-child(4){animation-delay:0.20s}
.home-card:nth-child(5){animation-delay:0.25s}
.home-card:nth-child(6){animation-delay:0.30s}
.home-card:nth-child(7){animation-delay:0.35s}
.home-card:nth-child(8){animation-delay:0.40s}
.home-card:nth-child(9){animation-delay:0.45s}
.home-card:nth-child(n+10){animation-delay:.5s}

/* ESC-Intro: Logo einmal bildschirmfüllend beim Laden */
@keyframes escIntroBg{0%{opacity:0}12%{opacity:1}78%{opacity:1}100%{opacity:0}}
@keyframes escIntroLogo{0%{opacity:0;transform:scale(.55)}22%{opacity:1;transform:scale(1.06)}32%{transform:scale(.98)}40%,80%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.15)}}
.esc-intro{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;cursor:pointer;
  background:radial-gradient(80% 70% at 50% 50%, #1b0d38 0%, #05030f 75%);animation:escIntroBg 2.2s ease forwards}
.esc-intro-glow{position:absolute;left:50%;top:50%;width:min(900px,calc(95 * var(--vw)));height:min(520px,70vh);transform:translate(-50%,-50%);
  background:radial-gradient(closest-side, rgba(255,45,149,.3), rgba(148,94,255,.14) 55%, transparent);pointer-events:none}
.esc-intro-logo{position:relative;width:min(560px,calc(72 * var(--vw)));height:auto;max-height:60vh;object-fit:contain;
  filter:drop-shadow(0 6px 28px rgba(0,0,0,.6)) drop-shadow(0 0 30px rgba(255,45,149,.25));
  animation:escIntroLogo 2.2s cubic-bezier(.2,.9,.3,1) forwards}

@media (prefers-reduced-motion:reduce){
  .home-hero::before,.home-hero-logo,.home-hero-sub,.home-action-btn,.home-card{animation:none}
  .esc-intro{display:none}
}

/* ===== Medaillen-Sticker Platz 1-3 ===== */
@keyframes medalPop{0%{opacity:0;transform:scale(.3) rotate(-40deg)}100%{opacity:1;transform:scale(1) rotate(-12deg)}}
.pl{position:relative}
.pl.medal-1{--mc:#ffd166;--mg:rgba(255,209,102,.75)}
.pl.medal-2{--mc:#d5dbe6;--mg:rgba(200,210,230,.6)}
.pl.medal-3{--mc:#d9894a;--mg:rgba(217,137,74,.65)}
.row .pl.medal-1 input{background:linear-gradient(160deg,#fff3c4 0%,#ffd166 48%,#d9a024 100%);color:#3a2400;border-color:#fff4c9;text-shadow:0 1px 0 rgba(255,255,255,.55);box-shadow:inset 0 1px 0 rgba(255,255,255,.7),inset 0 -3px 6px rgba(150,90,0,.35),0 3px 12px rgba(0,0,0,.5),0 0 18px var(--mg)}
.row .pl.medal-2 input{background:linear-gradient(160deg,#fbfcff 0%,#cfd6e2 48%,#8f9aab 100%);color:#1d2430;border-color:#f2f5fa;text-shadow:0 1px 0 rgba(255,255,255,.6);box-shadow:inset 0 1px 0 rgba(255,255,255,.8),inset 0 -3px 6px rgba(70,80,100,.35),0 3px 12px rgba(0,0,0,.5),0 0 16px var(--mg)}
.row .pl.medal-3 input{background:linear-gradient(160deg,#fbd3ae 0%,#d9894a 50%,#9a5524 100%);color:#2d1400;border-color:#f7c9a0;text-shadow:0 1px 0 rgba(255,255,255,.4);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),inset 0 -3px 6px rgba(90,40,0,.4),0 3px 12px rgba(0,0,0,.5),0 0 16px var(--mg)}
.medal-sticker{position:absolute;left:-10px;top:-8px;width:24px;height:24px;border-radius:50%;background-size:cover;background-position:center;border:2px solid var(--mc);box-shadow:0 2px 6px rgba(0,0,0,.65),0 0 10px var(--mg);transform:rotate(-12deg);z-index:3;pointer-events:none;animation:medalPop .55s cubic-bezier(.34,1.56,.64,1) backwards}
.row.row-medal-2{border-color:rgba(205,213,228,.5)}
.row.row-medal-3{border-color:rgba(217,137,74,.5)}

/* ===== Weltkarte ===== */
@keyframes mapIn{from{opacity:0}to{opacity:1}}
.home-actions{max-width:1000px}
.home-actions .home-action-btn{min-width:200px}
.home-actions .home-action-btn:nth-child(4){animation-delay:.75s}
.map-segs{display:inline-flex;gap:2px;padding:3px;border-radius:999px;background:var(--panel2);border:1px solid var(--line)}
.map-seg{border:none;background:transparent;color:var(--muted);font-family:var(--display);font-weight:700;font-size:.78rem;padding:6px 14px;border-radius:999px;cursor:pointer;transition:background .2s,color .2s,transform .15s}
.map-seg:hover{color:var(--ink)}
.map-seg:active{transform:scale(.95)}
.map-seg.on{background:linear-gradient(135deg,#a855f7,#ff2d95);color:#fff;box-shadow:0 2px 10px rgba(255,45,149,.35)}
.map-layout{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:18px;margin-top:14px;align-items:start;animation:escFadeUp .5s ease-out backwards}
@media (max-width:1000px) and (pointer:coarse){.map-layout{grid-template-columns:1fr}}
.map-panel{position:relative;border-radius:22px;overflow:hidden;padding:12px 12px 8px;border:1px solid rgba(94,58,168,.4);background:radial-gradient(80% 90% at 50% 35%,rgba(44,24,92,.92),rgba(8,4,20,.98));box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 14px 36px rgba(0,0,0,.5)}
.map-svg{display:block;width:100%;height:auto}
.map-c{fill:rgba(255,255,255,.05);stroke:rgba(255,255,255,.12);stroke-width:.6;stroke-linejoin:round;transition:filter .15s,stroke .15s;animation:mapIn .6s ease-out backwards}
.map-c.has{stroke:rgba(255,255,255,.4);cursor:pointer}
.map-c.has:hover,.map-c.hl{filter:brightness(1.3) drop-shadow(0 0 6px rgba(255,255,255,.4));stroke:#fff;stroke-width:1.3}
.map-micro{stroke-width:1.2}
.map-loading{display:grid;place-items:center;min-height:320px;color:var(--muted);font-family:var(--display);font-weight:600;letter-spacing:.04em}
.map-tip{position:absolute;left:0;top:0;pointer-events:none;opacity:0;transition:opacity .12s;z-index:5;width:230px;padding:10px 12px;border-radius:12px;background:rgba(10,5,22,.93);border:1px solid rgba(255,209,102,.4);box-shadow:0 10px 26px rgba(0,0,0,.6);font-size:.76rem;line-height:1.35}
.map-tip.on{opacity:1}
.map-tip .mt-head{display:flex;align-items:center;gap:8px;margin-bottom:4px}
.map-tip .mt-head img{width:22px;height:15px;object-fit:cover;border-radius:3px}
.map-tip .mt-head b{font-family:var(--display);font-size:.9rem}
.map-tip .mt-avg{font-family:var(--number-font);font-size:1.7rem;color:#fff;line-height:1.1}
.map-tip .mt-avg small{font-family:var(--display);font-size:.6rem;color:var(--muted);letter-spacing:.1em;text-transform:uppercase}
.map-tip .mt-row{color:var(--muted)}
.map-tip .mt-dim{color:var(--muted-dim)}
.map-tip .mt-best{margin-top:5px;font-weight:700;color:#fff}
.map-tip .mt-best span{font-weight:500;color:var(--muted)}
.map-tip .mt-hint{margin-top:6px;font-size:.66rem;color:var(--muted-dim);letter-spacing:.04em}
.map-legend{display:flex;align-items:center;gap:10px;margin-top:6px;padding:0 6px;font-family:var(--display);font-size:.7rem;font-weight:700;color:var(--muted)}
.map-legend i{flex:1;height:8px;border-radius:99px;background:linear-gradient(90deg,#e63a2e,#f5f5f5,#47b265)}
.map-side{border-radius:22px;padding:14px;border:1px solid rgba(94,58,168,.4);background:linear-gradient(160deg,rgba(28,16,56,.94),rgba(9,5,20,.98));box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 14px 36px rgba(0,0,0,.5)}
.map-side-title{font-family:var(--display);font-weight:800;font-size:.72rem;letter-spacing:.18em;text-transform:uppercase;color:var(--gold);margin:2px 4px 10px}
.map-rank{display:flex;align-items:center;gap:10px;padding:7px 8px;border-radius:12px;cursor:pointer;animation:escFadeUp .4s ease-out backwards;transition:background .15s,transform .15s}
.map-rank:hover{background:rgba(148,94,255,.14);transform:translateX(3px)}
.map-rank-n{width:20px;text-align:center;font-family:var(--number-font);color:var(--muted-dim);font-size:.95rem}
.map-rank img{width:26px;height:18px;object-fit:cover;border-radius:4px;box-shadow:0 1px 4px rgba(0,0,0,.5)}
.map-rank-name{flex:1;min-width:0;font-weight:600;font-size:.85rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.map-rank b{font-family:var(--number-font);font-weight:400;font-size:1.05rem}
@media (prefers-reduced-motion:reduce){.map-c,.map-layout,.map-rank{animation:none}}

.map-svg{max-height:78vh}

/* ===== GOLD EDITION (nur Live-Modus beim Grand Final) ===== */
@keyframes goldIn{from{opacity:0}to{opacity:1}}
@keyframes goldSweep{0%,40%{transform:translateX(-120%)}100%{transform:translateX(120%)}}
body.gold-edition{
  --pink:#ffb92e;--violet:#d9a441;--cyan:#ffe08a;
  --line:rgba(255,209,102,.28);--line-strong:rgba(255,209,102,.55);
  --muted:#d9c79a;--muted-dim:#9c8a5c;
  --panel:rgba(30,22,8,.86);--panel-solid:#1b1408;--panel2:rgba(46,34,10,.86);--panel2-solid:#2d2209;
  background:
    radial-gradient(1000px 520px at 50% -10%, rgba(255,209,102,.2), transparent 60%),
    radial-gradient(800px 450px at 90% 30%, rgba(255,174,0,.1), transparent 65%),
    radial-gradient(700px 400px at 5% 80%, rgba(255,209,102,.07), transparent 65%),
    #0a0703;
}
body.gold-edition::before{
  content:"";position:fixed;top:0;left:0;right:0;height:2px;z-index:9999;pointer-events:none;
  background:linear-gradient(90deg,transparent,#ffd166,#fff3c4,#ffd166,transparent);
  box-shadow:0 0 18px rgba(255,209,102,.7);animation:goldIn .8s ease-out backwards;
}
body.gold-edition::after{
  content:"★  GOLD EDITION  ★";position:fixed;bottom:12px;left:50%;transform:translateX(-50%);z-index:9999;pointer-events:none;
  padding:4px 16px;border-radius:999px;font-family:var(--display);font-size:.6rem;font-weight:800;letter-spacing:.3em;color:#ffd166;
  background:rgba(10,7,3,.88);border:1px solid rgba(255,209,102,.5);box-shadow:0 0 18px rgba(255,209,102,.25);
  animation:goldIn 1s ease-out .2s backwards;
}
body.gold-edition .row{
  background:linear-gradient(180deg,#32250a 0%,#18110a 50%,#0a0703 100%);
  border-color:rgba(255,209,102,.38);
  box-shadow:inset 0 1px 0 rgba(255,236,179,.16),inset 0 -2px 4px rgba(0,0,0,.6),0 6px 16px rgba(0,0,0,.5);
}
body.gold-edition .row:hover{border-color:rgba(255,209,102,.8);box-shadow:inset 0 1px 0 rgba(255,236,179,.2),inset 0 -2px 4px rgba(0,0,0,.6),0 10px 30px rgba(0,0,0,.6),0 0 26px rgba(255,209,102,.22)}
body.gold-edition .row-right{background:rgba(12,8,2,.55);border-color:rgba(255,209,102,.14)}
body.gold-edition .year-host-bubble,body.gold-edition .year-pin-bubble{
  border-color:rgba(255,209,102,.55);
  box-shadow:inset 0 1px 0 rgba(255,236,179,.15),0 16px 40px rgba(0,0,0,.55),0 0 38px rgba(255,209,102,.28);
}
body.gold-edition button.primary{background:linear-gradient(135deg,#ffe08a 0%,#e0a82e 100%);color:#2a1a00;text-shadow:0 1px 0 rgba(255,255,255,.4)}
body.gold-edition .tabs button.final-tab.on{box-shadow:0 0 22px rgba(255,209,102,.55)}
body.gold-edition dialog{
  border-color:rgba(255,209,102,.5);
  background:radial-gradient(circle at 20% 0%,rgba(255,209,102,.14),transparent 60%),linear-gradient(165deg,#2a1f0a 0%,#120c04 100%);
}
body.gold-edition .tw,body.gold-edition .panel{border-color:rgba(255,209,102,.3)}
@media (prefers-reduced-motion:reduce){body.gold-edition::before,body.gold-edition::after{animation:none}}

/* ===== GLOBALE FEINSCHLIFF-ANIMATIONEN (nur transform/opacity) ===== */
@keyframes rowSweep{0%,35%{transform:translateX(-130%) skewX(-20deg)}100%{transform:translateX(480%) skewX(-20deg)}}
.list .row{animation:escFadeUp .4s ease-out backwards}
.list .row:nth-child(1){animation-delay:0.00s}
.list .row:nth-child(2){animation-delay:0.04s}
.list .row:nth-child(3){animation-delay:0.08s}
.list .row:nth-child(4){animation-delay:0.12s}
.list .row:nth-child(5){animation-delay:0.16s}
.list .row:nth-child(6){animation-delay:0.20s}
.list .row:nth-child(7){animation-delay:0.24s}
.list .row:nth-child(8){animation-delay:0.28s}
.list .row:nth-child(9){animation-delay:0.32s}
.list .row:nth-child(10){animation-delay:0.36s}
.list .row:nth-child(n+11){animation-delay:.4s}
.row.winner::after{content:"";position:absolute;top:0;bottom:0;left:0;width:26%;background:linear-gradient(100deg,transparent,rgba(255,236,179,.13),transparent);transform:translateX(-130%) skewX(-20deg);animation:rowSweep 7s ease-in-out infinite;pointer-events:none;z-index:0}
button.primary{position:relative;overflow:hidden}
button.primary::after{content:"";position:absolute;top:0;bottom:0;left:0;width:35%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.28),transparent);transform:translateX(-150%) skewX(-20deg);transition:transform .6s ease;pointer-events:none}
button.primary:hover:not(:disabled)::after{transform:translateX(420%) skewX(-20deg)}
button.primary:hover:not(:disabled),button.ghost:hover:not(:disabled){transform:translateY(-1px)}
button.primary:active:not(:disabled),button.ghost:active:not(:disabled){transform:scale(.96)}
.tw{animation:escFadeUp .45s ease-out backwards}
.tw tbody tr{animation:escFadeUp .4s ease-out backwards}
.tw tbody tr:nth-child(1){animation-delay:0.08s}
.tw tbody tr:nth-child(2){animation-delay:0.12s}
.tw tbody tr:nth-child(3){animation-delay:0.16s}
.tw tbody tr:nth-child(4){animation-delay:0.20s}
.tw tbody tr:nth-child(5){animation-delay:0.24s}
.tw tbody tr:nth-child(6){animation-delay:0.28s}
.tw tbody tr:nth-child(7){animation-delay:0.32s}
.tw tbody tr:nth-child(8){animation-delay:0.36s}
.tw tbody tr:nth-child(9){animation-delay:0.40s}
.tw tbody tr:nth-child(10){animation-delay:0.44s}
.tw tbody tr:nth-child(11){animation-delay:0.48s}
.tw tbody tr:nth-child(12){animation-delay:0.52s}
.tw tbody tr:nth-child(n+13){animation-delay:.56s}
.year-host-bubble{animation:escLogoIn .6s cubic-bezier(.2,.9,.3,1.15) backwards}
@media (prefers-reduced-motion:reduce){.list .row,.row.winner::after,.tw,.tw tbody tr,.year-host-bubble{animation:none}button.primary::after{transition:none}}

/* ===== Hauptmenü-Kacheln: neuer Inhalt ===== */
@property --hc-deg{syntax:"<angle>";inherits:true;initial-value:0deg}
@keyframes hcRing{from{--hc-deg:0deg}}
.home-card{min-height:168px}
.home-card-body{justify-content:center}
.hc-main{display:flex;align-items:center;justify-content:space-between;gap:14px;width:100%}
.hc-left{display:flex;flex-direction:column;align-items:flex-start;min-width:0;flex:1}
.hc-left .home-card-year{font-size:2.35rem !important}
.hc-line{width:38px;height:2px;margin:7px 0 9px;border-radius:2px;background:linear-gradient(90deg,#ffd166,rgba(255,209,102,0));transition:width .35s ease}
.home-card:hover .hc-line{width:84px}
.hc-host{display:inline-flex;align-items:center;gap:8px;max-width:100%;padding:4px 13px 4px 5px;border-radius:999px;background:rgba(10,5,22,.58);border:1px solid rgba(255,255,255,.14);font-family:var(--display);font-size:.8rem;font-weight:700;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.85)}
.hc-host span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hc-host-flag{width:24px;height:24px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 1.5px rgba(255,255,255,.35);flex-shrink:0}
.hc-winner{display:flex;align-items:center;gap:10px;margin-top:10px;max-width:100%;padding:6px 14px 6px 6px;border-radius:16px;background:linear-gradient(135deg,rgba(255,209,102,.17),rgba(10,5,22,.72));border:1px solid rgba(255,209,102,.36);box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 3px 10px rgba(0,0,0,.4);transition:border-color .25s,box-shadow .25s}
.home-card:hover .hc-winner{border-color:rgba(255,209,102,.7);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 4px 14px rgba(0,0,0,.5),0 0 18px rgba(255,209,102,.2)}
.hc-coin{position:relative;width:32px;height:32px;border-radius:50%;flex-shrink:0;background-size:cover;background-position:center;border:2px solid #ffd166;box-shadow:0 0 12px rgba(255,209,102,.5),0 2px 6px rgba(0,0,0,.6);transition:transform .35s cubic-bezier(.34,1.56,.64,1)}
.hc-coin::after{content:"🏆";position:absolute;right:-7px;bottom:-7px;font-size:.78rem;filter:drop-shadow(0 1px 2px rgba(0,0,0,.8))}
.home-card:hover .hc-coin{transform:rotate(-10deg) scale(1.1)}
.hc-winner-text{display:flex;flex-direction:column;min-width:0;line-height:1.15}
.hc-winner-text small{font-family:var(--display);font-size:.5rem;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:rgba(255,209,102,.85)}
.hc-winner-text b{font-family:var(--display);font-size:.82rem;font-weight:800;color:#fff3d1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 3px rgba(0,0,0,.85)}
.hc-winner-text i{font-style:normal;font-size:.66rem;color:rgba(255,255,255,.62);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hc-nowinner{margin-top:10px;font-size:.7rem;font-weight:600;font-style:italic;color:var(--muted);opacity:.75;text-shadow:0 1px 3px rgba(0,0,0,.85)}
.hc-side{display:flex;flex-direction:column;align-items:center;gap:8px;flex-shrink:0}
.hc-ring{width:76px;height:76px;border-radius:50%;padding:5px;box-sizing:border-box;background:conic-gradient(from 0deg,var(--c) 0deg var(--hc-deg),rgba(255,255,255,.1) var(--hc-deg) 360deg);box-shadow:0 4px 14px rgba(0,0,0,.55),0 0 18px color-mix(in srgb,var(--c) 30%,transparent);animation:hcRing 1.1s cubic-bezier(.3,.8,.3,1) .25s backwards;transition:transform .3s ease}
.home-card:hover .hc-ring{transform:scale(1.07)}
.hc-ring-in{width:100%;height:100%;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 30%,#241346 0%,#09051a 80%);box-shadow:inset 0 2px 8px rgba(0,0,0,.7),inset 0 1px 0 rgba(255,255,255,.08)}
.hc-ring-in b{font-family:var(--number-font);font-weight:400;font-size:1.45rem;line-height:1}
.hc-ring-in small{font-family:var(--display);font-size:.46rem;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:var(--muted);margin-top:2px}
.hc-count{font-family:var(--display);font-size:.66rem;font-weight:700;color:var(--muted);padding:3px 10px;border-radius:999px;background:rgba(10,5,22,.6);border:1px solid rgba(255,255,255,.1);white-space:nowrap}
.hc-count span{color:var(--gold)}
@media (prefers-reduced-motion:reduce){.hc-ring{animation:none}}

/* ===== Upcoming-Kachel: Gold-Style ===== */
@keyframes upPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
.upcoming-hero{animation:escFadeUp .6s ease-out backwards;min-height:200px}
.upcoming-hero::after{content:"";position:absolute;top:0;bottom:0;left:0;width:22%;background:linear-gradient(100deg,transparent,rgba(255,236,179,.13),transparent);transform:translateX(-130%) skewX(-20deg);animation:rowSweep 8s ease-in-out 1s infinite;pointer-events:none;z-index:2}
.upcoming-hero-badge{display:inline-block;animation:upPulse 2.6s ease-in-out infinite}
.up-inner{padding:24px 28px 22px !important;display:flex;flex-direction:column;gap:16px}
.up-top{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.up-main{display:flex;align-items:stretch;justify-content:space-between;gap:22px;flex-wrap:wrap}
.up-left{display:flex;flex-direction:column;align-items:flex-start;min-width:0;flex:1 1 320px}
.up-year{font-family:var(--display);font-size:clamp(3rem,calc(6 * var(--vw)),4.6rem);font-weight:800;letter-spacing:-.04em;line-height:.95;background:linear-gradient(135deg,#ffffff 0%,#ffe9b8 45%,#ffd166 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 3px 8px rgba(0,0,0,.85));text-shadow:none}
.up-line{width:64px;height:3px;margin:10px 0 12px;transition:width .35s ease}
.upcoming-hero:hover .up-line{width:140px}
.up-host{display:inline-flex;align-items:center;gap:12px;padding:6px 20px 6px 7px;border-radius:999px;background:rgba(10,5,22,.64);border:1px solid rgba(255,209,102,.42);font-family:var(--display);font-weight:800;font-size:1.25rem;color:#fff;text-shadow:0 2px 6px rgba(0,0,0,.6)}
.up-host img{width:38px;height:38px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px rgba(255,209,102,.75),0 2px 10px rgba(0,0,0,.6)}
.up-shows{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}
.up-show{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:8px 14px;border-radius:14px;background:rgba(10,5,22,.62);border:1px solid rgba(148,94,255,.35);color:var(--ink);cursor:pointer;text-align:left;box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 2px 8px rgba(0,0,0,.35);transition:transform .18s ease,border-color .18s ease,box-shadow .18s ease}
.up-show:hover{transform:translateY(-2px);border-color:rgba(255,209,102,.85);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 6px 18px rgba(0,0,0,.5),0 0 16px rgba(255,209,102,.22)}
.up-show.is-final{border-color:rgba(255,209,102,.55);background:linear-gradient(145deg,rgba(255,209,102,.2),rgba(10,5,22,.72))}
.up-show-label{font-family:var(--display);font-size:.6rem;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--gold)}
.up-show-date{font-family:var(--display);font-size:.88rem;font-weight:700;color:#fff3d1}
.up-right{display:flex;flex-direction:column;align-items:flex-end;justify-content:center;gap:14px}
.up-countdown{padding:12px 16px;border-radius:18px;background:rgba(10,5,22,.68);border:1px solid rgba(255,209,102,.45);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 8px 24px rgba(0,0,0,.5),0 0 22px rgba(255,209,102,.14)}
.up-cd-label{font-family:var(--display);font-size:.62rem;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:var(--gold);margin-bottom:8px;text-align:center}
.up-cd-boxes{display:flex;gap:8px}
.up-cd-box{min-width:62px;padding:8px 6px 6px;border-radius:12px;text-align:center;background:linear-gradient(180deg,#2c1e08,#0e0903);border:1px solid rgba(255,209,102,.35);box-shadow:inset 0 1px 0 rgba(255,236,179,.18),inset 0 -2px 6px rgba(0,0,0,.6);animation:escLogoIn .55s cubic-bezier(.2,.9,.3,1.15) backwards}
.up-cd-box b{display:block;font-family:var(--number-font);font-weight:400;font-size:2rem;line-height:1;color:#ffd166;text-shadow:0 0 14px rgba(255,209,102,.5)}
.up-cd-box small{font-family:var(--display);font-size:.5rem;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:var(--muted)}
.up-stats{display:flex;align-items:center;gap:10px}
.up-stats .hc-ring{width:62px;height:62px;padding:4px}
.up-stats .hc-ring-in b{font-size:1.2rem}
.upcoming-hero:hover .hc-ring{transform:scale(1.07)}
@media (max-width:800px) and (pointer:coarse){.up-right{align-items:flex-start}}
@media (prefers-reduced-motion:reduce){.upcoming-hero,.upcoming-hero::after,.upcoming-hero-badge,.up-cd-box{animation:none}}

/* ===== Wettbewerb-Typ: Abzeichen & Auswahl ===== */
.ct-badge{display:inline-flex;align-items:center;gap:5px;padding:3px 11px;border-radius:999px;font-family:var(--display);font-size:.6rem;font-weight:800;letter-spacing:.16em;text-transform:uppercase;vertical-align:middle;white-space:nowrap;border:1px solid;-webkit-text-fill-color:currentColor;text-shadow:none;filter:none}
.ct-asia{color:#ffd9b0;background:linear-gradient(135deg,rgba(255,106,61,.3),rgba(60,14,10,.72));border-color:rgba(255,140,90,.65);box-shadow:0 0 14px rgba(255,106,61,.28)}
.ct-junior{color:#c9f4ff;background:linear-gradient(135deg,rgba(34,211,238,.28),rgba(8,30,50,.72));border-color:rgba(34,211,238,.65);box-shadow:0 0 14px rgba(34,211,238,.28)}
.ct-custom{color:var(--gold);background:rgba(255,209,102,.12);border-color:rgba(255,209,102,.45)}
.up-yearrow{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.up-yearrow .ct-badge{font-size:.78rem;padding:6px 15px}
.hc-yearrow{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.year-host-bubble .ct-badge{font-size:.62rem}
.year-pin-bubble .ct-badge{font-size:.5rem;padding:2px 8px}
h2 .ct-badge{font-size:.7rem;margin-left:12px}
.ct-pick{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0 14px}
.ct-opt{display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 8px;border-radius:14px;background:rgba(255,255,255,.04);border:1px solid rgba(148,94,255,.25);color:var(--muted);font-family:var(--display);font-weight:800;font-size:.78rem;cursor:pointer;transition:transform .18s ease,border-color .18s ease,background .18s ease,box-shadow .18s ease,color .18s ease}
.ct-opt span{font-size:1.35rem;line-height:1}
.ct-opt:hover{transform:translateY(-2px);color:var(--ink)}
.ct-opt.on{color:#fff}
.ct-opt.on.ct-opt-esc{border-color:#ff2d95;background:linear-gradient(145deg,rgba(255,45,149,.28),rgba(40,16,70,.85));box-shadow:0 0 18px rgba(255,45,149,.32)}
.ct-opt.on.ct-opt-asia{border-color:#ff8a5c;background:linear-gradient(145deg,rgba(255,106,61,.3),rgba(60,14,10,.85));box-shadow:0 0 18px rgba(255,106,61,.32)}
.ct-opt.on.ct-opt-junior{border-color:#22d3ee;background:linear-gradient(145deg,rgba(34,211,238,.28),rgba(8,30,50,.85));box-shadow:0 0 18px rgba(34,211,238,.32)}

/* ===== Typ-Looks: Asia (Orange) & Junior (Cyan) klar unterscheidbar ===== */
.home-section-label{margin-top:6px}
.home-grid + .home-section-label{margin-top:38px}
.sec-ico{font-size:1rem;line-height:1}
.home-section-label.sec-esc{color:#ffb3d9}
.home-section-label.sec-esc::after{background:linear-gradient(90deg,rgba(255,45,149,.45),transparent)}
.home-section-label.sec-asia{color:#ffb089}
.home-section-label.sec-asia::after{background:linear-gradient(90deg,rgba(255,138,92,.55),transparent)}
.home-section-label.sec-junior{color:#8eeaff}
.home-section-label.sec-junior::after{background:linear-gradient(90deg,rgba(34,211,238,.55),transparent)}

.home-card.type-asia::after,.home-card.type-junior::after{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;z-index:3;pointer-events:none}
.home-card.type-asia::after{background:linear-gradient(180deg,#ff8a5c,#ffd166)}
.home-card.type-junior::after{background:linear-gradient(180deg,#22d3ee,#ffe14d)}
.home-card.type-asia::before,.home-card.type-junior::before{content:"";position:absolute;right:-6px;bottom:-22px;font-size:7rem;line-height:1;opacity:.1;z-index:1;pointer-events:none}
.home-card.type-asia::before{content:"";width:120px;height:120px;right:-14px;bottom:-26px;background:#ff8a5c;opacity:.1;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.4' stroke-linecap='round'%3E%3Ccircle cx='12' cy='12' r='9'/%3E%3Cpath d='M3 12h18'/%3E%3Cpath d='M12 3c2.6 2.7 4 5.7 4 9s-1.4 6.3-4 9c-2.6-2.7-4-5.7-4-9s1.4-6.3 4-9z'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.4' stroke-linecap='round'%3E%3Ccircle cx='12' cy='12' r='9'/%3E%3Cpath d='M3 12h18'/%3E%3Cpath d='M12 3c2.6 2.7 4 5.7 4 9s-1.4 6.3-4 9c-2.6-2.7-4-5.7-4-9s1.4-6.3 4-9z'/%3E%3C/svg%3E") center/contain no-repeat}
.home-card.type-junior::before{content:"";width:120px;height:120px;right:-14px;bottom:-26px;background:#22d3ee;opacity:.1;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 3.2l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.6 6.8 19.4l1-5.9L3.5 9.4l5.9-.8z'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 3.2l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.6 6.8 19.4l1-5.9L3.5 9.4l5.9-.8z'/%3E%3C/svg%3E") center/contain no-repeat}

.home-card.type-asia{border-color:rgba(255,140,90,.5);background:linear-gradient(180deg,#3d1c12 0%,#24120c 55%,#140a07 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 8px 24px rgba(0,0,0,.45),0 0 20px rgba(255,106,61,.1)}
.home-card.type-asia:hover{border-color:rgba(255,165,115,.9);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 14px 32px rgba(0,0,0,.6),0 0 28px rgba(255,106,61,.3)}
.home-card.type-asia .home-card-year{background:linear-gradient(135deg,#ffffff 0%,#ffd9b0 45%,#ff8a5c 100%);-webkit-background-clip:text;background-clip:text}
.home-card.type-asia .hc-line{background:linear-gradient(90deg,#ff8a5c,rgba(255,138,92,0))}

.home-card.type-junior{border-color:rgba(34,211,238,.5);background:linear-gradient(180deg,#0f2d3b 0%,#0a1c28 55%,#060e16 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 8px 24px rgba(0,0,0,.45),0 0 20px rgba(34,211,238,.1)}
.home-card.type-junior:hover{border-color:rgba(90,230,250,.9);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 14px 32px rgba(0,0,0,.6),0 0 28px rgba(34,211,238,.3)}
.home-card.type-junior .home-card-year{background:linear-gradient(135deg,#ffffff 0%,#c9f4ff 45%,#22d3ee 100%);-webkit-background-clip:text;background-clip:text}
.home-card.type-junior .hc-line{background:linear-gradient(90deg,#22d3ee,rgba(34,211,238,0))}

.upcoming-hero.type-asia{border-color:rgba(255,140,90,.75);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 14px 40px rgba(0,0,0,.55),0 0 34px rgba(255,106,61,.24)}
.upcoming-hero.type-asia .up-year{background:linear-gradient(135deg,#ffffff 0%,#ffd9b0 45%,#ff8a5c 100%);-webkit-background-clip:text;background-clip:text}
.upcoming-hero.type-asia .up-line{background:linear-gradient(90deg,#ff8a5c,rgba(255,138,92,0))}
.upcoming-hero.type-asia .up-host,.upcoming-hero.type-asia .up-countdown{border-color:rgba(255,140,90,.5)}
.upcoming-hero.type-junior{border-color:rgba(34,211,238,.75);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 14px 40px rgba(0,0,0,.55),0 0 34px rgba(34,211,238,.24)}
.upcoming-hero.type-junior .up-year{background:linear-gradient(135deg,#ffffff 0%,#c9f4ff 45%,#22d3ee 100%);-webkit-background-clip:text;background-clip:text}
.upcoming-hero.type-junior .up-line{background:linear-gradient(90deg,#22d3ee,rgba(34,211,238,0))}
.upcoming-hero.type-junior .up-host,.upcoming-hero.type-junior .up-countdown{border-color:rgba(34,211,238,.5)}

.year-host-bubble.type-asia,.year-pin-bubble.type-asia{border-color:rgba(255,140,90,.6);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 16px 40px rgba(0,0,0,.55),0 0 34px rgba(255,106,61,.24)}
.year-host-bubble.type-junior,.year-pin-bubble.type-junior{border-color:rgba(34,211,238,.6);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 16px 40px rgba(0,0,0,.55),0 0 34px rgba(34,211,238,.24)}

/* ===== Hauptmenü: Typen nebeneinander (3 Spalten) ===== */
.home-types{display:grid;gap:26px;align-items:start;max-width:1400px;margin:0 auto}
.home-col{min-width:0}
.home-col .home-section-label{margin-top:0}
.home-col .home-grid{grid-template-columns:1fr;gap:16px}
@media (max-width:1100px) and (pointer:coarse){.home-types{grid-template-columns:1fr !important}}
.home-col .home-grid + .home-section-label{margin-top:38px}

/* ===== SONG LIBRARY (neu) ===== */
.lib-back{display:inline-flex;align-items:center;gap:8px;padding:9px 18px 9px 14px;border-radius:999px;background:linear-gradient(145deg,rgba(40,24,82,.95),rgba(20,10,45,1));border:1px solid rgba(148,94,255,.35);color:var(--ink);font-weight:700;font-size:.85rem;cursor:pointer;box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 2px 8px rgba(0,0,0,.35);transition:transform .15s ease,border-color .15s ease,box-shadow .15s ease}
.lib-back span{font-size:1rem;line-height:1}
.lib-back:hover{transform:translateX(-2px);border-color:rgba(168,85,247,.7);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 4px 14px rgba(0,0,0,.4),0 0 18px rgba(168,85,247,.2)}
.lib-layout{display:grid;grid-template-columns:290px minmax(0,1fr);gap:24px;align-items:start;margin-top:18px}
.lib-panel{position:sticky;top:14px;display:flex;flex-direction:column;gap:16px;padding:20px;border-radius:24px;background:linear-gradient(160deg,rgba(40,24,82,.7),rgba(10,5,22,.92));border:1px solid rgba(148,94,255,.3);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 12px 34px rgba(0,0,0,.5);animation:escFadeUp .5s ease-out backwards}
.lib-panel .lib-title-h{font-size:1.9rem}
.lib-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.lib-stat{display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px 4px;border-radius:14px;background:rgba(10,5,22,.6);border:1px solid rgba(255,209,102,.22)}
.lib-stat b{font-family:var(--number-font);font-weight:400;font-size:1.35rem;color:var(--gold);text-shadow:0 0 10px rgba(255,209,102,.35)}
.lib-stat small{font-family:var(--display);font-size:.55rem;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.lib-fl{display:flex;flex-direction:column;gap:7px}
.lib-fl label{font-family:var(--display);font-size:.6rem;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:var(--muted)}
.lib-panel .lib-search{flex:none}
.lib-panel .lib-select{width:100%}
.lib-panel .map-segs{display:flex;flex-wrap:wrap;gap:6px}
.lib-panel .map-seg{flex:1 1 auto}
.lib-content{min-width:0}
.lib-group{margin-bottom:24px}
.lib-ghead{display:flex;align-items:center;gap:12px;margin:0 0 10px 4px}
.lib-ghead img{width:30px;height:21px;border-radius:5px;object-fit:cover;box-shadow:0 0 0 1px rgba(255,255,255,.25)}
.lib-ghead h3{margin:0;font-family:var(--display);font-size:1.15rem;font-weight:800;letter-spacing:-.01em;color:#fff}
.lib-gcount{font-family:var(--number-font);font-size:.85rem;padding:2px 10px;border-radius:999px;color:var(--gold);background:rgba(255,209,102,.1);border:1px solid rgba(255,209,102,.25)}
.lib-ghead i{flex:1;height:1px;background:linear-gradient(90deg,rgba(255,209,102,.35),transparent)}
.lib-list{display:flex;flex-direction:column;gap:10px}
.row.lib-r{grid-template-columns:76px minmax(0,1fr) auto}
.lib-yr{display:flex;align-items:center;justify-content:center;height:34px;border-radius:10px;font-family:var(--number-font);font-size:1.2rem;letter-spacing:.02em;color:var(--gold);background:linear-gradient(145deg,rgba(255,209,102,.16),rgba(5,3,15,.75));border:1px solid rgba(255,209,102,.5);text-shadow:0 0 12px rgba(255,209,102,.5);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 2px 8px rgba(0,0,0,.45)}
.row.lib-r .cc-code{left:100px}
.row.lib-r .meta,.row.lib-r .lib-chips{padding-left:56px}
.row.lib-r .lib-chips{padding-left:56px}
.lib-chips{display:flex;align-items:center;flex-wrap:wrap;gap:6px;padding-left:96px;min-height:18px}
.lib-chips:empty{display:none}
.lib-stage{font-family:var(--display);font-size:.62rem;font-weight:800;letter-spacing:.06em;padding:2px 10px;border-radius:999px;color:#d9d3ea;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);white-space:nowrap}
.lib-stage[data-k="win"]{color:#3a2400;background:linear-gradient(135deg,#fff3c4,#ffd166);border-color:#fff4c9;box-shadow:0 0 12px rgba(255,209,102,.5)}
.lib-stage[data-k="final"]{color:#b9f5d4;background:rgba(52,211,153,.14);border-color:rgba(52,211,153,.55)}
.lib-stage[data-k="out"]{color:#ffb3c1;background:rgba(255,77,109,.14);border-color:rgba(255,77,109,.5)}
.lib-stage[data-k="open"]{color:#c9c2e6;background:rgba(148,94,255,.14);border-color:rgba(148,94,255,.45)}
.lib-stage[data-k="none"]{opacity:.6}
.lib-row-sp{display:none}
.row.type-asia{background:linear-gradient(180deg,#4a2315 0%,#241008 55%,#120804 100%);border-color:rgba(255,140,90,.55)}
.row.type-asia:hover{border-color:rgba(255,165,115,.95);box-shadow:inset 0 1px 0 rgba(255,255,255,.15),0 10px 30px rgba(0,0,0,.6),0 0 24px rgba(255,106,43,.22)}
.row.type-junior{background:linear-gradient(180deg,#123a4d 0%,#0a1f2c 55%,#050f17 100%);border-color:rgba(34,211,238,.55)}
.row.type-junior:hover{border-color:rgba(90,230,250,.95);box-shadow:inset 0 1px 0 rgba(255,255,255,.15),0 10px 30px rgba(0,0,0,.6),0 0 24px rgba(34,211,238,.22)}
.row.lib-r{padding:7px 12px;gap:12px}
.row.lib-r .row-content{min-height:34px;gap:2px}
.row.lib-r .row-right{padding:2px 8px}
.lib-pl{display:flex;flex-direction:column;align-items:center;justify-content:center;width:46px;height:44px;border-radius:11px;background:rgba(5,3,15,.6);border:1px solid rgba(255,255,255,.14);color:#d9d3ea}
.lib-pl small{font-family:var(--display);font-size:.42rem;font-weight:800;letter-spacing:.16em;opacity:.7}
.lib-pl b{font-family:var(--number-font);font-weight:400;font-size:1.25rem;line-height:1}
.lib-pl[data-p="1"]{background:linear-gradient(160deg,#fff3c4,#ffd166 48%,#d9a024);color:#3a2400;border-color:#fff4c9;box-shadow:0 0 14px rgba(255,209,102,.55),inset 0 1px 0 rgba(255,255,255,.7)}
.lib-pl[data-p="2"]{background:linear-gradient(160deg,#fbfcff,#cfd6e2 48%,#8f9aab);color:#1d2430;border-color:#f2f5fa;box-shadow:0 0 12px rgba(200,210,230,.45),inset 0 1px 0 rgba(255,255,255,.8)}
.lib-pl[data-p="3"]{background:linear-gradient(160deg,#fbd3ae,#d9894a 50%,#9a5524);color:#2d1400;border-color:#f7c9a0;box-shadow:0 0 12px rgba(217,137,74,.5),inset 0 1px 0 rgba(255,255,255,.6)}
.lib-pl[data-p="1"] small,.lib-pl[data-p="2"] small,.lib-pl[data-p="3"] small{opacity:.85}
/* ===== Ausgeschieden / Disqualifiziert: großes X ===== */
body .row.dq{opacity:1;filter:saturate(.7);background:linear-gradient(180deg,#1a102e 0%,#0d0718 100%);border-color:rgba(94,58,168,.2)}
body .row.dq::before{filter:grayscale(1)!important;opacity:.45!important}
/* ===== Ländercode ===== */
body .cc-code{font-family:var(--display);font-size:.7rem;font-weight:800;letter-spacing:.16em;padding:4px 0 4px 3px;border-radius:999px;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.95),0 0 8px rgba(0,0,0,.6);background:rgba(5,3,15,.3);border:none;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.6),0 2px 8px rgba(0,0,0,.4);-webkit-backdrop-filter:none;backdrop-filter:none}
body .row .no{width:34px;height:34px;border-radius:50%;font-family:var(--display);font-size:.74rem;font-weight:700;letter-spacing:.02em;color:rgba(255,255,255,.72);opacity:1;background:rgba(5,3,15,.38);border:none;box-shadow:inset 0 0 0 1px rgba(255,255,255,.2);-webkit-backdrop-filter:none;backdrop-filter:none}
body .row .no:hover{color:var(--gold);box-shadow:inset 0 0 0 1px rgba(255,209,102,.7);background:rgba(5,3,15,.55)}
.pl.flag-only{--mc:rgba(255,255,255,.55);--mg:rgba(0,0,0,.45)}
body .row{padding:10px 12px}
.ltpk{position:absolute;top:-8px;left:50%;right:auto;transform:translateX(-50%);z-index:10;width:22px;height:15px;border-radius:999px;display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:.58rem;font-weight:800;letter-spacing:.08em;line-height:1;padding-left:.08em;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.7);background:rgba(8,4,20,.62);border:none;box-shadow:inset 0 0 0 1px rgba(255,255,255,.38),0 2px 6px rgba(0,0,0,.5);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);pointer-events:auto;transition:color .15s ease,box-shadow .15s ease}
.ltpk:hover{color:var(--gold);box-shadow:inset 0 0 0 1px rgba(255,209,102,.8),0 2px 8px rgba(0,0,0,.55)}
/* ===== Hauptleiste: Semi-final / Final / Predictions / Scoreboard / Statistics ===== */
body .tabs:not(.tabs-small){padding:5px;gap:5px;border-radius:999px;background:linear-gradient(145deg,rgba(26,14,56,.96),rgba(10,5,24,.98));border:1px solid rgba(148,94,255,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.07),inset 0 -6px 14px rgba(0,0,0,.25),0 10px 28px rgba(0,0,0,.45)}
body .tabs:not(.tabs-small) button{position:relative;border-radius:999px;padding:10px 18px;font-size:.88rem;font-weight:600;letter-spacing:.03em;text-transform:none;color:rgba(255,255,255,.5);border:1px solid transparent;background:transparent;transition:color .25s ease,background .25s ease,box-shadow .25s ease,border-color .25s ease}
body .tabs:not(.tabs-small) button:hover:not(.on){color:rgba(255,255,255,.9);background:rgba(255,255,255,.06)}
body .tabs:not(.tabs-small) button.on{color:#fff;font-weight:800;background:radial-gradient(120% 140% at 50% 0%,rgba(168,125,255,.5) 0%,rgba(98,56,200,.38) 55%,rgba(52,26,120,.5) 100%);border-color:rgba(190,160,255,.55);box-shadow:inset 0 1px 0 rgba(255,255,255,.28),inset 0 -4px 10px rgba(30,10,80,.45),0 6px 18px rgba(0,0,0,.45),0 0 22px rgba(139,92,246,.35);text-shadow:0 1px 3px rgba(0,0,0,.5)}
body .tabs:not(.tabs-small) button.final-tab{color:rgba(255,209,102,.75);background:transparent;border-color:transparent}
body .tabs:not(.tabs-small) button.final-tab:hover:not(.on){color:var(--gold);background:rgba(255,209,102,.08)}
body .tabs:not(.tabs-small) button.final-tab.on{color:#ffe29a;background:radial-gradient(120% 140% at 50% 0%,rgba(255,224,150,.5) 0%,rgba(214,150,40,.34) 55%,rgba(110,70,16,.5) 100%);border-color:rgba(255,221,140,.65);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),inset 0 -4px 10px rgba(90,50,0,.4),0 6px 18px rgba(0,0,0,.45),0 0 24px rgba(255,209,102,.32);text-shadow:0 1px 3px rgba(60,30,0,.55)}
/* ===== Predictions: NQ-Kachel links vom Tipp (Halbfinals ab 2027) ===== */
body .pd-board.tri .pd-grid{grid-template-columns:64px minmax(320px,2.2fr) repeat(var(--jc,4), minmax(166px,1fr))}
.pd-nq-tile{position:absolute;left:7px;top:50%;transform:translateY(-50%);width:36px;height:28px;display:flex;align-items:center;justify-content:center;border-radius:7px;background:linear-gradient(180deg,rgba(255,46,87,.5),rgba(120,8,36,.75));border:1px solid rgba(255,90,120,.85);box-shadow:inset 0 1px 0 rgba(255,255,255,.22),inset 0 -2px 4px rgba(0,0,0,.35),0 0 10px rgba(255,46,87,.4)}
.pd-nq-tile svg{filter:drop-shadow(0 1px 1px rgba(0,0,0,.5))}
/* ===== Predictions: Tipps verbergen (Admin) ===== */
.pd-hide-btn{display:inline-flex;align-items:center;gap:8px;height:34px;padding:0 16px 0 13px;border-radius:999px;font-size:.8rem;font-weight:700;letter-spacing:.02em;color:rgba(255,255,255,.7);background:linear-gradient(145deg,rgba(30,18,60,.95),rgba(15,8,32,.98));border:1px solid rgba(148,94,255,.4);box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 4px 12px rgba(0,0,0,.3);transition:color .2s ease,box-shadow .2s ease,background .2s ease}
.pd-hide-btn:hover{color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 4px 14px rgba(0,0,0,.35),0 0 14px rgba(139,92,246,.25)}
.pd-hide-btn.on{color:#fff;background:linear-gradient(135deg,rgba(255,45,149,.55),rgba(124,58,237,.6));border-color:rgba(255,140,200,.55);box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 4px 14px rgba(0,0,0,.4),0 0 18px rgba(255,45,149,.3)}
.pd-hide-btn svg{flex-shrink:0}
/* ===== Bewertungs-Dialog: Abbrechen / Speichern ===== */
body .rd-cancel,body .rd-save{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:52px;border-radius:999px;font-family:var(--display);font-size:.9rem;font-weight:800;letter-spacing:.06em;cursor:pointer;transition:transform .15s ease,box-shadow .2s ease,border-color .2s ease,color .2s ease}
body .rd-cancel{color:rgba(255,255,255,.65);background:linear-gradient(145deg,rgba(30,18,60,.9),rgba(12,6,26,.95));border:1px solid rgba(148,94,255,.3);box-shadow:inset 0 1px 0 rgba(255,255,255,.06)}
body .rd-cancel:hover{color:#fff;border-color:rgba(190,160,255,.6);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 0 16px rgba(139,92,246,.25)}
body .rd-save{color:#fff;background:linear-gradient(135deg,#ff2d95 0%,#a855f7 100%);border:1px solid rgba(255,255,255,.35);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 0 -3px 8px rgba(80,10,90,.35),0 10px 26px rgba(255,45,149,.38)}
body .rd-save:hover{transform:translateY(-1px);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),inset 0 -3px 8px rgba(80,10,90,.35),0 14px 30px rgba(255,45,149,.5)}
body .rd-save:active,body .rd-cancel:active{transform:scale(.97)}
body .rd-save svg{filter:drop-shadow(0 1px 2px rgba(0,0,0,.35))}
body .row-right .avg.avg-ring{width:48px;min-width:48px;padding:0;border-left:none;display:flex;align-items:center;justify-content:center}
/* ===== PREDICTIONS: Premium-Look ===== */
body .pd-top{margin-bottom:26px;padding-bottom:16px;border-bottom:1px solid transparent;border-image:linear-gradient(90deg,rgba(168,125,255,.55),rgba(255,209,102,.35) 40%,transparent) 1}
body .pd-top h2{font-family:var(--display);font-size:2rem;font-weight:800;letter-spacing:-.02em;background:linear-gradient(100deg,#fff 20%,#d8b4fe 60%,#ffd166 100%);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}
body .pd-top .hint{color:rgba(255,255,255,.55)}
body .pd-podium{gap:14px;align-items:stretch}
body .pd-pod{padding:16px 20px;border-radius:22px;background:linear-gradient(160deg,rgba(40,24,82,.92),rgba(12,6,26,.98));border:1px solid rgba(148,94,255,.32);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 10px 26px rgba(0,0,0,.45)}
body .pd-pod.p1{position:relative;overflow:hidden;background:linear-gradient(135deg,#f9e29a 0%,#e8b94a 38%,#c8922a 70%,#a8741c 100%);border-color:rgba(255,240,190,.9);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 -2px 6px rgba(120,70,0,.35),0 0 34px rgba(255,209,102,.3),0 12px 28px rgba(0,0,0,.5)}
body .pd-pod.p1::before{content:"";position:absolute;inset:0;background:linear-gradient(115deg,rgba(255,255,255,.38) 0%,rgba(255,255,255,0) 42%);pointer-events:none}
body .pd-pod.p1>*{position:relative;z-index:1}
body .pd-pod.p1 .pd-pod-name{color:#2a1a00;text-shadow:0 1px 0 rgba(255,255,255,.35)}
body .pd-pod.p1 .pd-pod-sub{color:rgba(60,36,0,.75)}
body .pd-pod.p1 .pd-pod-score{color:#2a1a00;text-shadow:0 1px 0 rgba(255,255,255,.4)}
body .pd-pod.p1 .pd-medal-n{color:#f9e29a;background:linear-gradient(145deg,#3a2406,#1c1002);box-shadow:inset 0 1px 0 rgba(255,236,179,.35),0 3px 8px rgba(60,30,0,.5)}
body .pd-pod.p2{background:linear-gradient(160deg,rgba(150,150,170,.2),rgba(12,6,26,.98) 70%);border-color:rgba(226,226,240,.6)}
body .pd-pod.p3{background:linear-gradient(160deg,rgba(176,106,40,.28),rgba(12,6,26,.98) 70%);border-color:rgba(205,127,50,.7)}
.pd-medal-n{width:40px;height:40px;border-radius:50%;flex-shrink:0;display:grid;place-items:center;font-family:var(--number-font);font-size:1.35rem;line-height:1;color:#2a1a00;background:linear-gradient(145deg,#fff1c2,#ffd166 55%,#c88a10);box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 0 16px rgba(255,209,102,.45),0 3px 8px rgba(0,0,0,.5)}
.pd-pod.p2 .pd-medal-n{color:#1d1d26;background:linear-gradient(145deg,#ffffff,#d4d4e0 55%,#8d8da0);box-shadow:inset 0 1px 0 rgba(255,255,255,.8),0 0 14px rgba(226,226,240,.3),0 3px 8px rgba(0,0,0,.5)}
.pd-pod.p3 .pd-medal-n{color:#2a1200;background:linear-gradient(145deg,#f7c79a,#cd7f32 55%,#7a4515);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 0 14px rgba(205,127,50,.35),0 3px 8px rgba(0,0,0,.5)}
body .pd-pod-score{font-size:2.3rem}
body .pd-board{gap:9px}
body .pd-head{font-size:.64rem;letter-spacing:.2em;color:rgba(255,255,255,.5)}
body .pd-row{padding:7px 16px;border-radius:20px;border-color:rgba(148,94,255,.26)}
body .pd-row.pd-grid{height:54px;padding-top:0;padding-bottom:0;align-items:center}
body .pd-row.pd-grid::before{width:170px;opacity:.5;-webkit-mask-image:linear-gradient(to right,rgba(0,0,0,.9) 0%,rgba(0,0,0,0) 100%);mask-image:linear-gradient(to right,rgba(0,0,0,.9) 0%,rgba(0,0,0,0) 100%)}
body .pd-row:hover{border-color:rgba(190,150,255,.6);transform:translateY(-1px)}
body .pd-row.pd-gold{box-shadow:inset 5px 0 0 #ffd166,inset 0 1px 0 rgba(255,230,150,.3),0 0 26px rgba(255,209,102,.28),0 4px 14px rgba(0,0,0,.5)}
body .pd-row.pd-silver{box-shadow:inset 5px 0 0 #dcdce8,inset 0 1px 0 rgba(255,255,255,.2),0 4px 14px rgba(0,0,0,.45)}
body .pd-row.pd-bronze{box-shadow:inset 5px 0 0 #cd7f32,inset 0 1px 0 rgba(255,220,180,.2),0 4px 14px rgba(0,0,0,.45)}
body .pd-song-title{font-size:.98rem;letter-spacing:.005em}
body .pd-cell{border-radius:14px}
body .pd-row .pd-place .actual-place-input{width:46px !important;height:34px !important;border-radius:10px !important;font-size:1.15rem !important}
/* Rahmen um Tipp + Abw.: eng um den Inhalt, zentriert in der Spalte */
body .pd-cell{width:fit-content;justify-self:center;padding:3px 10px}
body .pd-board.tri .pd-cell{padding-left:50px}
body .pd-board.tri .pd-head-j span{padding-left:40px}
/* ===== PREDICTIONS: durchgehende Spalten (Song | Juroren | Platz) mit Verlauf; Inhalt liegt darüber ===== */
body .pd-cols{gap:0;position:relative}
body .pd-cols.tri{min-width:1190px}
body .pd-cols .pd-colbg{position:absolute;inset:0;padding:0;column-gap:16px;align-items:stretch;pointer-events:none;z-index:0;background:none;border:none}
body .pd-cols .pd-colbg > span{display:block;border-radius:20px;background:linear-gradient(180deg,#160b31 0%,#120a2a 55%,#0d0620 100%);border:1px solid rgba(255,255,255,.07);box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 10px 28px rgba(0,0,0,.5)}
body .pd-cols .pd-head.pd-grid{position:relative;z-index:1;margin-bottom:0;padding:0;column-gap:16px;align-items:stretch}
body .pd-cols .pd-head.pd-grid > *{background:none;border:none;box-shadow:none;border-radius:0;padding:12px 10px 8px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}
body .pd-cols .pd-grid{grid-template-columns:64px minmax(320px,2.6fr) repeat(var(--jc,4), minmax(100px,1fr))}
body .pd-cols.tri .pd-grid{grid-template-columns:64px minmax(320px,2.2fr) repeat(var(--jc,4), minmax(166px,1fr))}
body .pd-cols .pd-colbg > span:nth-child(2){background:none;border-color:transparent;box-shadow:none}
body .pd-cols .pd-head.pd-grid > :nth-child(2){align-self:stretch;height:auto;padding:12px 16px 8px;border-radius:16px;background:linear-gradient(180deg,#160b31 0%,#120a2a 55%,#0d0620 100%);border:1px solid rgba(255,255,255,.07);box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 10px 28px rgba(0,0,0,.5)}
body .pd-cols .pd-row.pd-grid{position:relative;z-index:1;height:54px;padding:0;background:none;border:none;box-shadow:none;overflow:visible;column-gap:16px;align-items:stretch;transform:none}
body .pd-cols .pd-row.pd-grid::before{display:none}
body .pd-cols .pd-row.pd-grid:hover{transform:none;box-shadow:none;border:none}
body .pd-cols .pd-row.pd-grid > *{background:linear-gradient(90deg,transparent,rgba(255,255,255,.1) 50%,transparent) center bottom / calc(100% - 24px) 1px no-repeat;border:none;border-radius:0;box-shadow:none}
body .pd-cols .pd-row.pd-grid:last-child > :not(.pd-song){background:none}
body .pd-cols .pd-row > .pd-song{position:relative;overflow:hidden;align-self:center;height:50px;padding:0 16px;border-radius:16px;background:linear-gradient(180deg,#160b31 0%,#120a2a 55%,#0d0620 100%);border:1px solid rgba(255,255,255,.07);box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 10px 28px rgba(0,0,0,.5)}
body .pd-cols .pd-row > .pd-song::before{content:"";position:absolute;top:0;bottom:0;left:0;width:60%;background-image:var(--flag-url);background-size:cover;background-position:center;opacity:.5;-webkit-mask-image:linear-gradient(to right,#000,transparent);mask-image:linear-gradient(to right,#000,transparent);pointer-events:none}
body .pd-cols .pd-row > .pd-song > *{position:relative;z-index:1}
body .pd-cols .pd-row > .pd-cell{width:auto;justify-self:stretch;height:auto;align-self:stretch;padding:0 10px}
body .pd-cols.tri .pd-row > .pd-cell{padding-left:50px}
body .pd-cols.tri .pd-row > .pd-cell::after{left:calc(50% + 24px)}
body .pd-cols .pd-row.pd-gold > .pd-song{box-shadow:inset 5px 0 0 #ffd166}
body .pd-cols .pd-row.pd-silver > .pd-song{box-shadow:inset 5px 0 0 #dcdce8}
body .pd-cols .pd-row.pd-bronze > .pd-song{box-shadow:inset 5px 0 0 #cd7f32}
/* Predictions: keine farbigen Juror-Rahmen mehr */
body .pd-cols .pd-head-j b{color:#fff}
body .pd-cols .pd-cell::after{color:rgba(255,255,255,.4)}
body .pd-cols .pd-cell .battle-input:not(.podium-1):not(.podium-2):not(.podium-3):not(.dup):not(.nqtip){border-color:rgba(255,255,255,.2) !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.06),inset 0 -2px 4px rgba(0,0,0,.5) !important}
body .pd-cols .pd-cell .battle-input.nqtip{border-color:#ff2e57 !important}
/* Predictions: größere Tipp- und Abw.-Kacheln (40x40), Zeilenhöhe bleibt */
body .pd-cols .pd-cell{grid-template-columns:40px 40px;column-gap:14px}
body .pd-cols .pd-head-j span{grid-template-columns:40px 40px;column-gap:14px}
body .pd-cols .pd-cell::after{left:50%}
body .pd-cols .pd-cell .battle-input{width:40px !important;height:40px !important;border-radius:11px !important;font-size:1.2rem !important}
body .pd-cols .pd-cell .battle-diff-cell{width:40px !important;height:40px !important;line-height:1 !important;border-radius:11px !important;font-size:1.2rem !important;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box}
body .pd-cols .pd-cell .pd-nq-tile{width:40px;height:40px;border-radius:11px}
body .pd-cols.tri .pd-row > .pd-cell{padding-left:58px}
body .pd-cols.tri .pd-row > .pd-cell::after{left:calc(50% + 24px)}
body .pd-cols.tri .pd-head-j span{padding-left:48px}
/* Predictions: Platz/Song-Header weg, Platz-Kacheln höher */
body .pd-cols .pd-head.pd-grid{min-height:56px}
body .pd-cols .pd-head.pd-grid > :nth-child(-n+2){visibility:hidden}
body .pd-cols .pd-colbg > span:first-child{margin-top:56px}
body .pd-cols .pd-row .pd-place .actual-place-input{width:44px !important;height:46px !important;border-radius:12px !important;font-size:1.25rem !important}
.pd-last-badge{width:40px;height:40px;border-radius:50%;flex-shrink:0;display:grid;place-items:center;color:#ffb3c1;background:linear-gradient(145deg,rgba(80,15,30,.7),rgba(20,8,16,.9));border:1px solid rgba(255,77,109,.45);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 3px 8px rgba(0,0,0,.5)}
/* ===== Asia / Junior: schönere Darstellung ===== */
body .ct-badge{gap:6px;padding:4px 12px 4px 9px;font-size:.58rem;letter-spacing:.18em;backdrop-filter:blur(2px)}
body .ct-badge svg{flex-shrink:0;filter:drop-shadow(0 0 4px currentColor)}
body .ct-badge.ct-asia{color:#ffe2c6;background:linear-gradient(135deg,rgba(255,138,92,.34),rgba(60,14,10,.78));border-color:rgba(255,160,115,.7);box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 0 14px rgba(255,106,61,.25)}
body .ct-badge.ct-junior{color:#d6f7ff;background:linear-gradient(135deg,rgba(34,211,238,.32),rgba(8,30,50,.78));border-color:rgba(90,230,250,.7);box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 0 14px rgba(34,211,238,.25)}
body .sec-ico{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;font-size:0;border:1px solid currentColor;background:rgba(255,255,255,.05);box-shadow:inset 0 1px 0 rgba(255,255,255,.14)}
body .home-section-label.sec-asia .sec-ico{background:linear-gradient(145deg,rgba(255,138,92,.28),rgba(60,14,10,.6));box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 0 14px rgba(255,106,61,.28)}
body .home-section-label.sec-junior .sec-ico{background:linear-gradient(145deg,rgba(34,211,238,.26),rgba(8,30,50,.6));box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 0 14px rgba(34,211,238,.28)}
body .ct-opt span{display:grid;place-items:center;height:26px}
body .ct-opt.on.ct-opt-asia span{color:#ffb089}
body .ct-opt.on.ct-opt-junior span{color:#8eeaff}
body .ct-opt.on.ct-opt-esc span{color:#ffb3d9}

/* ===== Typ-Abzeichen im Jahr: sitzt auf dem oberen Rand, zwischen Jahr und Ort ===== */
body .year-host-divider{position:static}
body .year-host-divider .ct-badge{position:absolute;top:0;left:50%;transform:translate(-50%,-50%);z-index:5;font-size:.56rem;padding:4px 12px 4px 9px;background-color:#120a24;box-shadow:0 4px 12px rgba(0,0,0,.5)}
body .year-host-divider .ct-badge.ct-asia{background:linear-gradient(135deg,rgba(255,138,92,.34),rgba(60,14,10,.78)),#1a0d10}
body .year-host-divider .ct-badge.ct-junior{background:linear-gradient(135deg,rgba(34,211,238,.32),rgba(8,30,50,.78)),#08141c}
/* ===== Scoreboard-Zeilen: Titel & Interpret nebeneinander, enger ===== */
body .pd-board:not(.pd-cols){gap:4px}
body .pd-row.sc-grid{height:38px;padding-top:0;padding-bottom:0;align-items:center}
body .pd-row.sc-grid .pd-song{align-self:center;align-items:center}
body .pd-row.sc-grid .pd-song-text{flex-direction:row;align-items:baseline;gap:10px;overflow:hidden;white-space:nowrap}
body .pd-row.sc-grid .pd-song-title{line-height:1.2;font-size:.95rem;flex:0 1 auto;min-width:0}
body .pd-row.sc-grid .pd-song-artist{line-height:1.2;font-size:.72rem;flex:0 1 auto;min-width:0;opacity:.85}
/* ===== Scoreboard: Spalten weiter auseinander, Ø-Kreis, saubere Zentrierung (auch Boykott-Zeilen) ===== */
body .sc-grid{grid-template-columns:38px minmax(200px,1.7fr) repeat(var(--jc,4),52px) 64px 76px 84px;column-gap:14px}
body .pd-row.sc-grid > *{align-self:center;margin:0}
body .pd-row.sc-grid .sc-num,body .pd-row.sc-grid .sc-place{display:flex;align-items:center;justify-content:center;height:100%;line-height:1;padding:0}
body .pd-row.sc-grid{grid-template-rows:minmax(0,1fr);align-content:center}
body .pd-row.sc-grid .sc-avg{display:flex;align-items:center;justify-content:center;padding:0}
body .pd-row.sc-grid .sc-avg .avg,body .pd-row.sc-grid .sc-avg .avg-ring{min-width:0;width:100%;height:100%;margin:0;padding:0;display:flex;align-items:center;justify-content:center;transform:none}
body .pd-row.sc-grid .sc-avg .avg-ring > div{transform:scale(.8);margin:0 auto;flex-shrink:0}
/* ===== Predictions: schmale Zeilen wie im Scoreboard ===== */
body .pd-cols .pd-row.pd-grid{height:40px}
body .pd-cols .pd-row > .pd-song{height:36px;border-radius:12px;padding:0 12px}
body .pd-cols .pd-cell{grid-template-columns:32px 32px;column-gap:12px}
body .pd-cols .pd-head-j span{grid-template-columns:32px 32px;column-gap:12px}
body .pd-cols .pd-cell .battle-input{width:32px !important;height:32px !important;border-radius:9px !important;font-size:1.02rem !important}
body .pd-cols .pd-cell .battle-diff-cell{width:32px !important;height:32px !important;border-radius:9px !important;font-size:1.02rem !important}
body .pd-cols .pd-cell .pd-nq-tile{width:32px;height:32px;border-radius:9px}
body .pd-cols.tri .pd-row > .pd-cell{padding-left:46px}
body .pd-cols.tri .pd-row > .pd-cell::after{left:calc(50% + 20px)}
body .pd-cols.tri .pd-head-j span{padding-left:36px}
body .pd-cols .pd-row .pd-place .actual-place-input{width:40px !important;height:34px !important;border-radius:10px !important;font-size:1.1rem !important}
body .pd-cols .pd-row .pd-song-title{font-size:.92rem}
/* ===== Predictions: Interpret neben dem Titel + eigene Bewertung (Ø) rechts ===== */
body .pd-cols .pd-row .pd-song-text{flex-direction:row;align-items:baseline;gap:10px;white-space:nowrap;overflow:hidden;min-width:0;flex:1 1 auto}
body .pd-cols .pd-row .pd-song-title{flex:0 1 auto;min-width:0}
body .pd-cols .pd-row .pd-song-artist{flex:0 1 auto;min-width:0;font-size:.72rem;opacity:.85}
body .pd-cols .pd-row .pd-song-avg{margin-left:auto;display:flex;align-items:center;justify-content:center;width:34px;height:34px;flex-shrink:0}
body .pd-cols .pd-row .pd-song-avg .avg,body .pd-cols .pd-row .pd-song-avg .avg-ring{min-width:0;padding:0;margin:0;display:flex;align-items:center;justify-content:center}
body .pd-cols .pd-row .pd-song-avg .avg-ring > div{transform:scale(.8);flex-shrink:0}
/* ===== Predictions: eigene Spalte "Bewertung" neben dem Song ===== */
body .pd-cols{--rw:calc(var(--jc,4)*32px + (var(--jc,4) - 1)*6px + 28px)}
body .pd-cols .pd-grid{grid-template-columns:64px minmax(300px,2.4fr) var(--rw) repeat(var(--jc,4), minmax(100px,1fr))}
body .pd-cols.tri .pd-grid{grid-template-columns:64px minmax(300px,2.2fr) var(--rw) repeat(var(--jc,4), minmax(166px,1fr))}
body .pd-cols .pd-head.pd-grid > :nth-child(3){visibility:visible;text-align:center;align-self:center}
body .pd-cols .pd-rates{display:flex;align-items:center;justify-content:center;gap:6px}
body .pd-cols .pd-rate{width:32px;height:32px;border-radius:9px;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;font-family:var(--number-font);font-size:1.02rem;line-height:1}
body .pd-cols .pd-rate-empty{background:none;color:var(--muted-dim);opacity:.45;font-family:var(--body);font-size:.9rem}
/* ===== Predictions: edlere Spalten mit Tiefe, Platz ohne Hintergrund direkt am Song ===== */
body .pd-cols .pd-colbg{column-gap:14px}
body .pd-cols .pd-colbg > span:nth-child(n+3){border-radius:24px;border:1px solid rgba(170,130,255,.18);background:radial-gradient(120% 60px at 50% 0%,rgba(150,100,255,.16),transparent 70%),linear-gradient(180deg,#241548 0%,#150b30 38%,#0d0620 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),inset 0 -22px 34px rgba(0,0,0,.38),inset 0 0 0 1px rgba(0,0,0,.35),0 16px 36px rgba(0,0,0,.55),0 0 28px rgba(110,60,255,.1)}
body .pd-cols .pd-colbg > span:first-child{background:none;border-color:transparent;box-shadow:none}
body .pd-cols .pd-grid{column-gap:14px}
body .pd-cols .pd-row > .pd-place{justify-self:end;width:auto}
body .pd-cols .pd-row .pd-place .actual-place-input{width:38px !important;height:38px !important;border-radius:50% !important;font-size:1.1rem !important;text-align:center}
body .pd-cols .pd-row .pd-place .actual-place-input:not(.actual-1):not(.actual-2):not(.actual-3):not(.dup){background:linear-gradient(145deg,#2c1a58,#140a2c) !important;border:1px solid rgba(190,160,255,.35) !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.14),inset 0 -2px 5px rgba(0,0,0,.5),0 3px 8px rgba(0,0,0,.45) !important;color:#fff !important}
/* ===== Predictions: Tipp-Kachel im Look des Platz-Kreises ===== */
body .pd-cols .pd-cell{grid-template-columns:36px 36px;column-gap:12px}
body .pd-cols .pd-head-j span{grid-template-columns:36px 36px;column-gap:12px}
body .pd-cols .pd-cell .battle-input,body .pd-cols .pd-cell .battle-diff-cell,body .pd-cols .pd-cell .pd-nq-tile{width:36px !important;height:36px !important;border-radius:50% !important;font-size:1.08rem !important}
body .pd-cols .pd-cell .pd-nq-tile{width:36px;height:36px;border-radius:50%}
body .pd-cols .pd-cell .battle-input:not(.podium-1):not(.podium-2):not(.podium-3):not(.dup):not(.nqtip){background:linear-gradient(145deg,#2c1a58,#140a2c) !important;border:1px solid rgba(190,160,255,.35) !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.14),inset 0 -2px 5px rgba(0,0,0,.5),0 3px 8px rgba(0,0,0,.45) !important;color:#fff !important}
body .pd-cols .pd-cell .battle-input.podium-1,body .pd-cols .pd-cell .battle-input.podium-2,body .pd-cols .pd-cell .battle-input.podium-3{box-shadow:inset 0 1px 0 rgba(255,255,255,.16),inset 0 -2px 5px rgba(0,0,0,.45),0 3px 8px rgba(0,0,0,.45) !important}
body .pd-cols.tri .pd-row > .pd-cell{padding-left:52px}
body .pd-cols.tri .pd-row > .pd-cell::after{left:calc(50% + 22px)}
body .pd-cols.tri .pd-head-j span{padding-left:42px}
/* ===== Predictions: Kachel-Hintergrund als glänzende dunkle Kugel ===== */
body .pd-cols .pd-cell .battle-input:not(.podium-1):not(.podium-2):not(.podium-3):not(.dup):not(.nqtip),body .pd-cols .pd-row .pd-place .actual-place-input:not(.actual-1):not(.actual-2):not(.actual-3):not(.dup){background:radial-gradient(circle at 34% 22%,rgba(210,190,255,.34) 0%,rgba(120,90,220,.18) 26%,transparent 52%),radial-gradient(circle at 50% 120%,rgba(90,60,200,.45) 0%,transparent 60%),linear-gradient(160deg,#1d1245 0%,#0b0622 100%) !important;border-color:rgba(200,175,255,.4) !important}
/* ===== Tab-Leiste oben: glänzende dunkle Kugel-Optik wie die Tipp-Kacheln ===== */
body .tabs:not(.tabs-small) button{color:rgba(255,255,255,.62);background:radial-gradient(110% 90% at 30% 0%,rgba(210,190,255,.26) 0%,rgba(120,90,220,.12) 32%,transparent 58%),radial-gradient(90% 120% at 50% 130%,rgba(90,60,200,.38) 0%,transparent 62%),linear-gradient(160deg,#1d1245 0%,#0b0622 100%);border:1px solid rgba(200,175,255,.26);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),inset 0 -3px 7px rgba(0,0,0,.5),0 3px 8px rgba(0,0,0,.4)}
body .tabs:not(.tabs-small) button:hover:not(.on){color:#fff;border-color:rgba(210,185,255,.5);background:radial-gradient(110% 90% at 30% 0%,rgba(220,200,255,.34) 0%,rgba(130,100,230,.16) 32%,transparent 58%),radial-gradient(90% 120% at 50% 130%,rgba(100,70,215,.46) 0%,transparent 62%),linear-gradient(160deg,#241656 0%,#0e0828 100%)}
body .tabs:not(.tabs-small) button.on{color:#fff;border-color:rgba(215,190,255,.7);background:radial-gradient(110% 90% at 30% 0%,rgba(235,220,255,.5) 0%,rgba(150,115,245,.26) 34%,transparent 60%),radial-gradient(90% 120% at 50% 130%,rgba(120,85,235,.62) 0%,transparent 64%),linear-gradient(160deg,#35208a 0%,#150b42 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.34),inset 0 -3px 8px rgba(20,8,70,.55),0 5px 14px rgba(0,0,0,.45),0 0 20px rgba(139,92,246,.4)}
body .tabs:not(.tabs-small) button.final-tab{color:rgba(255,222,150,.85);border-color:rgba(255,215,130,.32);background:radial-gradient(110% 90% at 30% 0%,rgba(255,236,180,.26) 0%,rgba(214,150,40,.12) 32%,transparent 58%),radial-gradient(90% 120% at 50% 130%,rgba(200,130,20,.34) 0%,transparent 62%),linear-gradient(160deg,#2e1f08 0%,#120a02 100%)}
body .tabs:not(.tabs-small) button.final-tab:hover:not(.on){color:#ffe9b0;border-color:rgba(255,225,150,.55)}
body .tabs:not(.tabs-small) button.final-tab.on{color:#fff0c2;border-color:rgba(255,226,150,.8);background:radial-gradient(110% 90% at 30% 0%,rgba(255,244,205,.5) 0%,rgba(230,170,50,.26) 34%,transparent 60%),radial-gradient(90% 120% at 50% 130%,rgba(220,150,30,.55) 0%,transparent 64%),linear-gradient(160deg,#5c3f0c 0%,#241503 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.36),inset 0 -3px 8px rgba(70,40,0,.5),0 5px 14px rgba(0,0,0,.45),0 0 22px rgba(255,209,102,.36)}
/* ===== Header-Buttons, Online, Datum, Juror-Karten: glänzende Kugel-Optik ===== */
body header .who{width:100%}
body .who-left{display:flex;align-items:center;gap:10px;margin-right:auto;flex-wrap:wrap}
body .hd-btn,body .hd-pill,body .tb-date,body .sc-juror{background:radial-gradient(110% 90% at 30% 0%,rgba(210,190,255,.24) 0%,rgba(120,90,220,.11) 32%,transparent 58%),radial-gradient(90% 120% at 50% 130%,rgba(90,60,200,.36) 0%,transparent 62%),linear-gradient(160deg,#1d1245 0%,#0b0622 100%) !important;border:1px solid rgba(200,175,255,.3) !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.14),inset 0 -3px 7px rgba(0,0,0,.5),0 6px 16px rgba(0,0,0,.45) !important}
body .hd-btn{border-radius:999px !important;color:#fff}
body .hd-btn:hover{border-color:rgba(215,190,255,.6) !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.2),inset 0 -3px 7px rgba(0,0,0,.45),0 8px 20px rgba(0,0,0,.5),0 0 18px rgba(139,92,246,.3) !important}
body .tb-date{padding:9px 24px 9px 10px !important;gap:16px !important}
body .tb-date-ico{width:32px;height:32px;display:grid;place-items:center;border-radius:50%;color:#e5d8ff;flex-shrink:0;background:radial-gradient(circle at 34% 22%,rgba(230,215,255,.4) 0%,rgba(130,100,230,.2) 30%,transparent 56%),linear-gradient(160deg,#2a1a63 0%,#0e0828 100%);border:1px solid rgba(200,175,255,.45);box-shadow:inset 0 1px 0 rgba(255,255,255,.2),inset 0 -2px 5px rgba(0,0,0,.5),0 0 14px rgba(139,92,246,.3)}
body .sc-juror{border-radius:22px;padding:12px 26px;gap:3px}
/* ===== ANIMATIONEN: länger, weicher, mehrstufig (überall) ===== */
@keyframes escFadeUp{0%{opacity:0;transform:translateY(30px) scale(.985)}100%{opacity:1;transform:none}}
@keyframes escRise{0%{opacity:0;transform:translateY(22px) scale(.985)}100%{opacity:1;transform:none}}
@keyframes escPodIn{0%{opacity:0;transform:translateY(26px) scale(.94)}60%{opacity:1;transform:translateY(-3px) scale(1.012)}100%{opacity:1;transform:none}}
@keyframes tabReveal{0%{opacity:0;transform:perspective(1500px) rotateX(9deg) translateY(46px) scale(.97)}55%{opacity:1}100%{opacity:1;transform:none}}
@keyframes tabSweep{0%{opacity:0;transform:translateX(-70%) scaleX(.6)}20%{opacity:1}100%{opacity:0;transform:translateX(70%) scaleX(1.1)}}
@keyframes tabWash{0%{opacity:0}22%{opacity:1}100%{opacity:0}}
@keyframes escPageIn{0%{opacity:0;transform:perspective(1500px) rotateX(6deg) translateY(28px) scale(.985)}100%{opacity:1;transform:none}}
.tab-body{position:relative;transform-origin:50% 0;animation:tabReveal 1.1s cubic-bezier(.16,1,.3,1) backwards}
.tab-body::before{content:"";position:absolute;left:6%;right:6%;top:-6px;height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,rgba(190,160,255,.95),rgba(255,209,102,.8),transparent);box-shadow:0 0 18px rgba(160,120,255,.8),0 0 36px rgba(255,209,102,.25);pointer-events:none;opacity:0;animation:tabSweep 1.5s ease-out both}
.tab-body::after{content:"";position:absolute;left:0;right:0;top:-30px;height:230px;background:radial-gradient(60% 100% at 50% 0%,rgba(150,110,255,.2),transparent 72%);pointer-events:none;opacity:0;animation:tabWash 1.5s ease-out both}
body #app.enter{transform-origin:50% 0;animation:escPageIn 1s cubic-bezier(.16,1,.3,1) backwards}
/* Karten / Zeilen / Podium in Wellen einblenden */
.tab-body .pd-row,.tab-body .list .row,.tab-body .sc-juror,.tab-body .pd-pod,.tab-body .tw tbody tr{animation:escRise .9s cubic-bezier(.16,1,.3,1) backwards}
.tab-body .pd-pod{animation-name:escPodIn;animation-duration:1s}
.tab-body .sc-juror{animation-duration:.9s}
.tab-body .pd-row:nth-child(1){animation-delay:0.0s}
.tab-body .pd-row:nth-child(2){animation-delay:0.05s}
.tab-body .pd-row:nth-child(3){animation-delay:0.1s}
.tab-body .pd-row:nth-child(4){animation-delay:0.15s}
.tab-body .pd-row:nth-child(5){animation-delay:0.2s}
.tab-body .pd-row:nth-child(6){animation-delay:0.25s}
.tab-body .pd-row:nth-child(7){animation-delay:0.3s}
.tab-body .pd-row:nth-child(8){animation-delay:0.35s}
.tab-body .pd-row:nth-child(9){animation-delay:0.4s}
.tab-body .pd-row:nth-child(10){animation-delay:0.45s}
.tab-body .pd-row:nth-child(11){animation-delay:0.5s}
.tab-body .pd-row:nth-child(12){animation-delay:0.55s}
.tab-body .pd-row:nth-child(13){animation-delay:0.6s}
.tab-body .pd-row:nth-child(14){animation-delay:0.65s}
.tab-body .pd-row:nth-child(15){animation-delay:0.7s}
.tab-body .pd-row:nth-child(16){animation-delay:0.75s}
.tab-body .pd-row:nth-child(17){animation-delay:0.8s}
.tab-body .pd-row:nth-child(18){animation-delay:0.85s}
.tab-body .pd-row:nth-child(n+19){animation-delay:0.9s}
.tab-body .list .row:nth-child(1){animation-delay:0.0s}
.tab-body .list .row:nth-child(2){animation-delay:0.05s}
.tab-body .list .row:nth-child(3){animation-delay:0.1s}
.tab-body .list .row:nth-child(4){animation-delay:0.15s}
.tab-body .list .row:nth-child(5){animation-delay:0.2s}
.tab-body .list .row:nth-child(6){animation-delay:0.25s}
.tab-body .list .row:nth-child(7){animation-delay:0.3s}
.tab-body .list .row:nth-child(8){animation-delay:0.35s}
.tab-body .list .row:nth-child(9){animation-delay:0.4s}
.tab-body .list .row:nth-child(10){animation-delay:0.45s}
.tab-body .list .row:nth-child(11){animation-delay:0.5s}
.tab-body .list .row:nth-child(12){animation-delay:0.55s}
.tab-body .list .row:nth-child(13){animation-delay:0.6s}
.tab-body .list .row:nth-child(14){animation-delay:0.65s}
.tab-body .list .row:nth-child(15){animation-delay:0.7s}
.tab-body .list .row:nth-child(16){animation-delay:0.75s}
.tab-body .list .row:nth-child(17){animation-delay:0.8s}
.tab-body .list .row:nth-child(18){animation-delay:0.85s}
.tab-body .list .row:nth-child(n+19){animation-delay:0.9s}
.tab-body .pd-pod:nth-child(1){animation-delay:0.0s}
.tab-body .pd-pod:nth-child(2){animation-delay:0.12s}
.tab-body .pd-pod:nth-child(3){animation-delay:0.24s}
.tab-body .pd-pod:nth-child(4){animation-delay:0.36s}
.tab-body .pd-pod:nth-child(5){animation-delay:0.48s}
.tab-body .pd-pod:nth-child(6){animation-delay:0.6s}
.tab-body .pd-pod:nth-child(n+7){animation-delay:0.7s}
.tab-body .sc-juror:nth-child(1){animation-delay:0.0s}
.tab-body .sc-juror:nth-child(2){animation-delay:0.08s}
.tab-body .sc-juror:nth-child(3){animation-delay:0.16s}
.tab-body .sc-juror:nth-child(4){animation-delay:0.24s}
.tab-body .sc-juror:nth-child(5){animation-delay:0.32s}
.tab-body .sc-juror:nth-child(6){animation-delay:0.4s}
.tab-body .sc-juror:nth-child(n+7){animation-delay:0.5s}
.tab-body .tw tbody tr:nth-child(1){animation-delay:0.0s}
.tab-body .tw tbody tr:nth-child(2){animation-delay:0.04s}
.tab-body .tw tbody tr:nth-child(3){animation-delay:0.08s}
.tab-body .tw tbody tr:nth-child(4){animation-delay:0.12s}
.tab-body .tw tbody tr:nth-child(5){animation-delay:0.16s}
.tab-body .tw tbody tr:nth-child(6){animation-delay:0.2s}
.tab-body .tw tbody tr:nth-child(7){animation-delay:0.24s}
.tab-body .tw tbody tr:nth-child(8){animation-delay:0.28s}
.tab-body .tw tbody tr:nth-child(9){animation-delay:0.32s}
.tab-body .tw tbody tr:nth-child(10){animation-delay:0.36s}
.tab-body .tw tbody tr:nth-child(11){animation-delay:0.4s}
.tab-body .tw tbody tr:nth-child(12){animation-delay:0.44s}
.tab-body .tw tbody tr:nth-child(13){animation-delay:0.48s}
.tab-body .tw tbody tr:nth-child(14){animation-delay:0.52s}
.tab-body .tw tbody tr:nth-child(15){animation-delay:0.56s}
.tab-body .tw tbody tr:nth-child(16){animation-delay:0.6s}
.tab-body .tw tbody tr:nth-child(n+17){animation-delay:0.7s}
/* Startseite: längere Einblendungen */
body .home-hero-logo{animation-duration:1.4s}
body .home-hero-sub{animation-duration:1.1s;animation-delay:.5s}
body .home-action-btn{animation-duration:.95s;animation-timing-function:cubic-bezier(.16,1,.3,1)}
body .home-card{animation-duration:1s;animation-timing-function:cubic-bezier(.16,1,.3,1)}
body .upcoming-hero{animation-duration:1.1s;animation-timing-function:cubic-bezier(.16,1,.3,1)}
body .map-layout,body .map-rank{animation-timing-function:cubic-bezier(.16,1,.3,1)}
body .home-card:nth-child(1){animation-delay:0.0s}
body .home-card:nth-child(2){animation-delay:0.07s}
body .home-card:nth-child(3){animation-delay:0.14s}
body .home-card:nth-child(4){animation-delay:0.21s}
body .home-card:nth-child(5){animation-delay:0.28s}
body .home-card:nth-child(6){animation-delay:0.35s}
body .home-card:nth-child(7){animation-delay:0.42s}
body .home-card:nth-child(8){animation-delay:0.49s}
body .home-card:nth-child(9){animation-delay:0.56s}
body .home-card:nth-child(n+10){animation-delay:0.7s}
@media (prefers-reduced-motion:reduce){.tab-body::before,.tab-body::after{display:none}.tab-body,body #app.enter,.tab-body .pd-row,.tab-body .list .row,.tab-body .sc-juror,.tab-body .pd-pod,.tab-body .tw tbody tr{animation:none}}
/* ===== Scroll-Performance: feste Hintergrundebene auf eigener GPU-Ebene ===== */
.page-bg{transform:translateZ(0);will-change:transform;backface-visibility:hidden}
.year-pinbar{will-change:transform,opacity}
.pd-scroll{contain:layout paint}
/* ===== Startseite: "Other" (Asia + Junior) und gleich hohe Jahreskacheln ===== */
.home-section-label.sec-other{color:#d9ccff}
.home-section-label.sec-other::after{background:linear-gradient(90deg,rgba(190,160,255,.55),transparent)}
body .home-section-label.sec-other .sec-ico{background:linear-gradient(145deg,rgba(150,115,245,.28),rgba(30,16,70,.6));box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 0 14px rgba(139,92,246,.3)}
body .home-card{height:196px;min-height:196px}
/* ===== Scroll-Performance: teure Zeilen auf eigene Ebene (einmal zeichnen, dann nur verschieben) ===== */
.list .row,.pd-row,.pd-pod,.sc-juror,.home-card,.pd-colbg > span{will-change:transform}
/* ===== Startseite: Jahres-Zeilen, Other-Karten halbiert (zwei passen neben eine Hauptkarte) ===== */
.home-split{display:grid;gap:16px 26px;align-items:stretch;max-width:1400px;margin:0 auto}
.home-split .home-section-label{margin:0 0 -4px}
.home-cell{display:flex;flex-direction:column;gap:16px;min-width:0}
.home-split .home-card{width:100%;flex-shrink:0}
@media (max-width:1100px) and (pointer:coarse){.home-split{grid-template-columns:minmax(0,1fr) !important}}
/* ===== Startseite: Jahres-Kacheln mit allen Contests des Jahres ===== */
.yc-list{max-width:1640px;margin:0 auto}
.yc-list .home-section-label{margin:0 0 14px}
.yc{position:relative;display:grid;grid-template-columns:270px minmax(0,1fr);gap:0;margin-bottom:26px;background:none;border:none;box-shadow:none;border-radius:0;overflow:visible}
.upcoming-hero{max-width:1640px}
.yc::after{content:none}
.yc-year{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:10px;background:none;border:none;box-shadow:none}
.yc-year::after{content:"";position:absolute;right:8px;top:18%;bottom:18%;width:1px;background:linear-gradient(180deg,transparent,rgba(255,209,102,.55),transparent)}
.yc-year small{padding:0;border:none;background:none}
.yc-year b{font-family:var(--number-font);font-weight:400;font-size:4.2rem;line-height:1;letter-spacing:.02em;background:linear-gradient(135deg,#fff 0%,#e2d4ff 45%,#ffd166 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;text-shadow:0 4px 18px rgba(0,0,0,.4)}
.yc-year small{font-family:var(--display);font-size:.58rem;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:var(--muted)}
.yc-tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;padding:0 0 0 34px;min-width:0}
.yc-tile{position:relative;min-width:0;min-height:200px;border-radius:18px;padding:16px 18px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;overflow:hidden;border:1px solid rgba(148,94,255,.3);background:linear-gradient(180deg,#2a1749 0%,#1a0f33 55%,#120a24 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 8px 22px rgba(0,0,0,.5);transition:transform .22s ease,border-color .22s ease,box-shadow .22s ease}
.yc-tile>*:not(.home-card-flag){position:relative;z-index:1}
.yc-tile:hover .home-card-flag{opacity:1;transform:scale(1.04)}
.yc-tile .hc-winner{background:linear-gradient(135deg,rgba(255,209,102,.2),rgba(10,5,22,.75))}
.yc-foot .hc-ring{width:76px;height:76px;padding:5px}
.yc-tile:hover{transform:translateY(-2px);border-color:rgba(215,190,255,.6);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 12px 26px rgba(0,0,0,.55),0 0 22px rgba(139,92,246,.25)}
.yc-tile.yc-asia{border-color:rgba(255,160,115,.55)}
.yc-tile.yc-asia:hover{border-color:rgba(255,175,130,.9);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 12px 26px rgba(0,0,0,.55),0 0 22px rgba(255,106,61,.28)}
.yc-tile.yc-junior{border-color:rgba(90,230,250,.5)}
.yc-tile.yc-junior:hover{border-color:rgba(110,235,252,.9);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 12px 26px rgba(0,0,0,.55),0 0 22px rgba(34,211,238,.28)}
.yc-top{display:flex;align-items:center;justify-content:space-between;gap:8px}
.yc-type{display:inline-flex;align-items:center;gap:6px;font-family:var(--display);font-size:.62rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#e6dcff;white-space:nowrap}
.yc-asia .yc-type{color:#ffd9b8}.yc-junior .yc-type{color:#c9f4ff}
.yc-foot{display:flex;align-items:flex-end;justify-content:space-between;gap:10px}
.yc-foot .hc-winner{margin-top:0;min-width:0;flex:1 1 auto}
.yc-foot .hc-nowinner{margin-top:0}
.yc-foot .hc-ring-in b{font-size:1.45rem}
.yc-tile .hc-host{align-self:flex-start}
.yc-lock{position:absolute;inset:0;z-index:5;display:grid;place-items:center;color:#ffd166;background:linear-gradient(145deg,rgba(10,5,22,.85),rgba(20,10,45,.92));-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}
@media (max-width:820px) and (pointer:coarse){.yc{grid-template-columns:1fr}.yc-year{flex-direction:row;gap:12px;padding:0 0 10px}.yc-year::after{display:none}.yc-tiles{padding:0;grid-template-columns:1fr}}
/* ===== Jahres-Kacheln: Premium-Feinschliff ===== */
.yc-tile{height:216px;min-height:0;padding:16px 18px;border-radius:22px;border:1px solid rgba(200,175,255,.24);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),inset 0 -30px 40px rgba(0,0,0,.25),0 10px 26px rgba(0,0,0,.55)}
.yc-tile::before{content:"";position:absolute;top:0;bottom:0;left:-45%;width:34%;z-index:2;pointer-events:none;background:linear-gradient(100deg,transparent,rgba(255,255,255,.1),transparent);transform:translateX(0) skewX(-20deg);transition:transform 1s cubic-bezier(.2,.8,.2,1)}
.yc-tile:hover::before{transform:translateX(480%) skewX(-20deg)}
.yc-tile::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:2;background:linear-gradient(180deg,rgba(255,255,255,.07),transparent 26%,transparent 72%,rgba(0,0,0,.28))}
.yc-tile.yc-asia{border-color:rgba(255,170,125,.5)}
.yc-tile.yc-junior{border-color:rgba(100,230,250,.5)}
.yc-tile:hover{transform:translateY(-3px)}
.yc-type{padding:5px 13px 5px 9px;border-radius:999px;background:rgba(10,5,22,.6);border:1px solid rgba(255,255,255,.16);box-shadow:inset 0 1px 0 rgba(255,255,255,.1);color:#d8c9ff}
.yc-type svg{color:#cdb8ff}
.yc-asia .yc-type svg{color:#ffb98a}.yc-junior .yc-type svg{color:#7fe7fb}
.yc-tile .hc-host{font-size:1rem;padding:5px 16px 5px 6px;gap:10px;background:rgba(10,5,22,.62);border-color:rgba(255,255,255,.18)}
.yc-tile .hc-host-flag{width:28px;height:28px}
.yc-foot{height:70px;align-items:center;flex:0 0 auto}
.yc-foot .hc-winner{height:62px;padding:6px 18px 6px 7px;border-radius:18px;gap:12px;background:linear-gradient(135deg,rgba(255,209,102,.26),rgba(10,5,22,.8));border-color:rgba(255,209,102,.45)}
.yc-foot .hc-coin{width:46px;height:46px}
.yc-foot .hc-coin::after{content:none}
.yc-foot .hc-winner-text b{font-size:.95rem}
.yc-foot .hc-winner-text i{font-size:.72rem}
.yc-foot .hc-winner-text small{font-size:.54rem}
.yc-nowin{display:flex;align-items:center;gap:10px;height:62px;padding:0 18px 0 14px;border-radius:18px;border:1px dashed rgba(255,255,255,.22);background:rgba(10,5,22,.5);color:rgba(255,255,255,.55);font-family:var(--display);font-size:.76rem;font-weight:700;letter-spacing:.04em}
.yc-foot .hc-ring{width:70px;height:70px;padding:5px}
.yc-foot .hc-ring-in b{font-size:1.35rem}
.yc-year b{font-size:4.6rem;filter:drop-shadow(0 6px 16px rgba(139,92,246,.35))}
.yc-year small{color:rgba(255,255,255,.5)}
/* ===== Jahres-Kacheln v3: Stadt als Titel, Sieger als Zeile ===== */
.yc-tile{height:180px;padding:16px 18px 15px;justify-content:space-between}
.yc-tile::after{background:linear-gradient(180deg,rgba(255,255,255,.06),transparent 24%,transparent 45%,rgba(6,3,16,.55))}
.yc-top{align-items:flex-start}
.yc-topl{display:flex;flex-direction:column;align-items:flex-start;gap:8px}
.yc-type{padding:0;border:none;background:none;box-shadow:none;font-size:.64rem;letter-spacing:.2em;color:rgba(255,255,255,.72);text-shadow:0 1px 4px rgba(0,0,0,.8)}
.yc-top .hc-ring{width:58px;height:58px;padding:4px;flex-shrink:0}
.yc-top .hc-ring-in b{font-size:1.15rem}
.yc-bottom{position:relative;z-index:3;display:flex;flex-direction:column;gap:9px;min-width:0}
.yc-host{display:flex;align-items:center;gap:11px;min-width:0}
.yc-host-flag{width:30px;height:30px;border-radius:50%;object-fit:cover;flex-shrink:0;box-shadow:0 0 0 1.5px rgba(255,255,255,.4),0 3px 10px rgba(0,0,0,.55)}
.yc-city{font-family:var(--display);font-size:1.55rem;font-weight:800;letter-spacing:-.02em;line-height:1.05;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.85);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.yc-win{display:flex;align-items:center;gap:10px;min-width:0;padding-top:9px;border-top:1px solid rgba(255,255,255,.14)}
.yc-win-lbl{flex-shrink:0;font-family:var(--display);font-size:.5rem;font-weight:800;letter-spacing:.22em;text-transform:uppercase;color:#ffd166}
.yc-win-txt{display:flex;align-items:baseline;gap:8px;min-width:0;white-space:nowrap;overflow:hidden}
.yc-win-txt b{font-family:var(--display);font-size:.84rem;font-weight:700;color:#fff3d1;overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 4px rgba(0,0,0,.85)}
.yc-win-txt i{font-style:normal;font-size:.72rem;color:rgba(255,255,255,.55);overflow:hidden;text-overflow:ellipsis}
.yc-win-none .yc-win-lbl{color:rgba(255,255,255,.4)}
.yc-win-none i{font-style:italic;color:rgba(255,255,255,.45)}
/* ===== Jahres-Kacheln v4: Sieger als goldene Karte ===== */
.yc-tile{height:208px}
.yc-city{font-size:1.4rem}
.yc-bottom{gap:10px}
.yc-win{position:relative;display:flex;align-items:center;gap:12px;padding:7px 16px 7px 8px;border-top:none;border-radius:16px;background:linear-gradient(120deg,rgba(255,209,102,.3) 0%,rgba(255,170,60,.12) 45%,rgba(10,5,22,.78) 100%);border:1px solid rgba(255,209,102,.5);box-shadow:inset 0 1px 0 rgba(255,244,214,.3),0 4px 14px rgba(0,0,0,.45),0 0 18px rgba(255,209,102,.12)}
.yc-win-coin{width:38px;height:38px;border-radius:50%;flex-shrink:0;background-size:cover;background-position:center;border:2px solid #ffd166;box-shadow:0 0 12px rgba(255,209,102,.55),0 2px 6px rgba(0,0,0,.6)}
.yc-win-txt{display:flex;flex-direction:column;align-items:flex-start;gap:1px;min-width:0;line-height:1.15}
.yc-win-txt small{font-family:var(--display);font-size:.5rem;font-weight:800;letter-spacing:.24em;text-transform:uppercase;color:#ffd166}
.yc-win-txt b{max-width:100%;font-family:var(--display);font-size:1rem;font-weight:800;color:#fff3d1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 5px rgba(0,0,0,.85)}
.yc-win-txt i{max-width:100%;font-style:normal;font-size:.72rem;color:rgba(255,255,255,.65);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.yc-win-none{height:54px;background:rgba(10,5,22,.5);border:1px dashed rgba(255,255,255,.22);box-shadow:none;padding-left:16px}
.yc-win-none small{color:rgba(255,255,255,.4)}
.yc-win-none i{font-style:italic;font-size:.8rem;color:rgba(255,255,255,.5)}
/* Sieger-Zeile nebeneinander */
.yc-tile{height:190px}
.yc-win{padding:6px 16px 6px 7px}
.yc-win-txt{flex-direction:row;align-items:baseline;gap:10px;flex:1 1 auto;white-space:nowrap}
.yc-win-txt small{flex-shrink:0}
.yc-win-txt b{flex:0 1 auto;min-width:0}
.yc-win-txt i{flex:1 1 0;min-width:0}
.yc-win-none{height:50px}
/* ===== Jahres-Kacheln v5: Krone, Ort oben rechts, Ring unten ===== */
.yc-tile{height:176px}
.yc-type{font-size:.8rem;letter-spacing:.26em;color:#fff}
.yc-top{align-items:flex-start}
.yc-bottom{flex-direction:row;align-items:center;gap:12px}
.yc-bottom .hc-ring{width:60px;height:60px;padding:4px;flex-shrink:0}
.yc-bottom .hc-ring-in b{font-size:1.2rem}
.yc-win{flex:1 1 auto;min-width:0}
.yc-host{display:flex;align-items:center;gap:10px;padding:5px 16px 5px 5px;border-radius:999px;background:rgba(10,5,22,.62);border:1px solid rgba(255,255,255,.2);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 4px 14px rgba(0,0,0,.45);max-width:62%}
.yc-host-flag{width:32px;height:32px;border-radius:50%;object-fit:cover;flex-shrink:0;box-shadow:0 0 0 2px rgba(255,255,255,.45),0 2px 8px rgba(0,0,0,.55)}
.yc-host-txt{display:flex;flex-direction:column;min-width:0;line-height:1.1}
.yc-host-txt b{font-family:var(--display);font-size:1rem;font-weight:800;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.yc-host-txt small{font-family:var(--display);font-size:.54rem;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.55);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.yc-crown{flex-shrink:0;align-self:center;color:#ffd166;filter:drop-shadow(0 0 6px rgba(255,209,102,.7)) drop-shadow(0 1px 2px rgba(0,0,0,.7))}
.yc-win-none .yc-crown{color:rgba(255,255,255,.35);filter:none}
/* ===== Jahres-Kacheln v6: kompakt, ruhig ===== */
.yc{grid-template-columns:200px minmax(0,1fr);margin-bottom:16px}
.yc-year b{font-size:3.8rem}
.yc-tiles{gap:12px;padding-left:26px}
.yc-tile{height:128px;min-height:0;padding:12px 18px;justify-content:center;border-radius:18px}
.yc-tile::after{background:linear-gradient(90deg,rgba(8,4,20,.55),transparent 75%)}
.yc-main{display:flex;align-items:center;justify-content:space-between;gap:14px;min-width:0}
.yc-info{display:flex;flex-direction:column;gap:6px;min-width:0;flex:1}
.yc-topl{display:flex;align-items:center;gap:8px}
.yc-type{font-size:.62rem;letter-spacing:.24em;color:rgba(255,255,255,.7)}
.yc-h{display:flex;align-items:center;gap:9px;min-width:0}
.yc-h-flag{width:24px;height:24px;border-radius:50%;object-fit:cover;flex-shrink:0;box-shadow:0 0 0 1.5px rgba(255,255,255,.4),0 2px 8px rgba(0,0,0,.55)}
.yc-h b{font-family:var(--display);font-size:1.25rem;font-weight:800;letter-spacing:-.01em;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 2px 8px rgba(0,0,0,.8)}
.yc-h small{font-family:var(--display);font-size:.54rem;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.5);white-space:nowrap}
.yc-w{display:flex;align-items:center;gap:8px;min-width:0;white-space:nowrap}
.yc-w .yc-crown{align-self:center}
.yc-w b{font-family:var(--display);font-size:.9rem;font-weight:800;color:#ffe3a3;overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 4px rgba(0,0,0,.85)}
.yc-w i{font-style:normal;font-size:.72rem;color:rgba(255,255,255,.55);overflow:hidden;text-overflow:ellipsis}
.yc-w-none i{font-style:italic;color:rgba(255,255,255,.4)}
.yc-main .hc-ring{width:56px;height:56px;padding:4px;flex-shrink:0}
.yc-main .hc-ring-in b{font-size:1.1rem}
@media (max-width:820px) and (pointer:coarse){.yc-tile{height:auto;min-height:116px}}
/* Asia/Junior Badge oben rechts */
.yc-badge{position:absolute;top:9px;left:12px;z-index:4;display:inline-flex;align-items:center;gap:5px;padding:2px 8px 2px 6px;border-radius:999px;font-family:var(--display);font-size:.54rem;font-weight:800;letter-spacing:.16em;text-transform:uppercase;background:rgba(10,5,22,.7);border:1px solid rgba(255,255,255,.2);box-shadow:0 2px 6px rgba(0,0,0,.45)}
.yc-badge svg{width:11px;height:11px}
.yc-topl{position:absolute;top:9px;right:14px;z-index:4}
.yc-asia .yc-badge{color:#ffd0aa;border-color:rgba(255,160,115,.6)}
.yc-asia .yc-badge svg{color:#ffa572}
.yc-junior .yc-badge{color:#c4f3ff;border-color:rgba(100,230,250,.6)}
.yc-junior .yc-badge svg{color:#5fe3fb}
/* Startseiten-Kacheln: hellere Texte */
.yc-tile::after{background:linear-gradient(90deg,rgba(8,4,20,.55),transparent 75%)}
.yc-h b{color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.9),0 2px 12px rgba(0,0,0,.7)}
.yc-h small{color:rgba(255,255,255,.9);text-shadow:0 1px 3px rgba(0,0,0,.9)}
.yc-w b{color:#fff0c2;text-shadow:0 1px 2px rgba(0,0,0,.9),0 2px 10px rgba(0,0,0,.7)}
.yc-w i{color:rgba(255,255,255,.88);text-shadow:0 1px 3px rgba(0,0,0,.9)}
.yc-w-none i{color:rgba(255,255,255,.75)}
.yc-w-none .yc-crown{color:rgba(255,255,255,.6)}
.yc-year small{color:rgba(255,255,255,.75)}
.yc-badge{color:#fff}
.yc-asia .yc-badge{color:#ffe2c8}.yc-junior .yc-badge{color:#dcf8ff}
/* Fix: Badge nicht über die ganze Breite, Text über dem Verlauf */
.yc-tile>.yc-badge{position:absolute;align-self:auto;width:auto;z-index:4}
.yc-tile>.yc-topl{position:absolute;width:auto;z-index:4}
.yc-tile::after{z-index:0}
/* Hellerer Hintergrund + Sieger-Land */
.yc-tile .home-card-flag::after{background:linear-gradient(90deg,rgba(10,5,22,.6) 0%,rgba(10,5,22,.34) 55%,rgba(10,5,22,.06) 100%)}
.yc-tile::after{background:linear-gradient(90deg,rgba(8,4,20,.18),transparent 70%)}
.yc-tile .home-card-flag{filter:saturate(1.15) brightness(1.05)}
.yc-w-cc{flex-shrink:0;display:inline-flex;align-items:center;gap:6px;padding:2px 9px 2px 3px;border-radius:999px;background:rgba(10,5,22,.55);border:1px solid rgba(255,209,102,.4);font-family:var(--display);font-size:.62rem;font-weight:700;letter-spacing:.06em;color:#fff0c2}
.yc-w-cc img{width:15px;height:15px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 1px rgba(255,255,255,.4)}
/* ===== Jahres-Kacheln v7: goldene Sieger-Karte ===== */
.yc-tile{height:150px}
.yc-info{gap:9px}
.yc-w{display:flex;align-items:center;gap:12px;padding:7px 16px 7px 8px;border-radius:16px;white-space:normal;background:linear-gradient(120deg,rgba(255,209,102,.36) 0%,rgba(70,44,6,.74) 55%,rgba(16,9,4,.82) 100%);border:1px solid rgba(255,209,102,.62);box-shadow:inset 0 1px 0 rgba(255,244,214,.38),0 6px 18px rgba(0,0,0,.5),0 0 20px rgba(255,209,102,.14);max-width:100%}
.yc-w-crown{width:36px;height:36px;border-radius:50%;flex-shrink:0;display:grid;place-items:center;background:radial-gradient(circle at 35% 25%,#fff0b8,#e5aa28 72%);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 0 14px rgba(255,209,102,.55),0 2px 6px rgba(0,0,0,.55)}
.yc-w-crown .yc-crown{color:#4a2f00;filter:none}
.yc-w-body{display:flex;flex-direction:column;gap:3px;min-width:0;line-height:1.15}
.yc-w b{font-size:1rem;color:#fff4d6}
.yc-w-sub{display:flex;align-items:center;gap:8px;min-width:0;white-space:nowrap}
.yc-w-sub i{overflow:hidden;text-overflow:ellipsis;color:rgba(255,255,255,.9)}
.yc-w-none{background:rgba(10,5,22,.62);border:1px dashed rgba(255,255,255,.3);box-shadow:none;padding:7px 16px 7px 8px}
.yc-w-none .yc-w-crown{background:rgba(255,255,255,.12);box-shadow:none}
.yc-w-none .yc-w-crown .yc-crown{color:rgba(255,255,255,.65)}
.yc-w-none i{color:rgba(255,255,255,.8)}
.yc-h b{font-size:1.3rem}
/* ===== Jahres-Kacheln v8: flach, alles nebeneinander ===== */
.yc-tile{height:98px;padding:10px 16px;border-radius:16px}
.yc-info{gap:8px}
.yc-h{gap:9px}
.yc-h-flag{width:22px;height:22px}
.yc-h b{font-size:1.12rem}
.yc-h small{font-size:.56rem;display:inline-flex;align-items:center;gap:8px}
.yc-h small::before{content:"";width:3px;height:3px;border-radius:50%;background:rgba(255,255,255,.55)}
.yc-w{gap:9px;padding:3px 12px 3px 3px;border-radius:999px;align-self:flex-start;max-width:100%}
.yc-w-crown{width:25px;height:25px}
.yc-w-crown .yc-crown{width:14px;height:14px}
.yc-w-body{flex-direction:row;align-items:center;gap:10px;flex:1 1 auto;min-width:0}
.yc-w b{font-size:.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:0 1 auto;min-width:0}
.yc-w-sub{flex:1 1 0;min-width:0;gap:9px}
.yc-w-sub i{font-size:.72rem;flex:1 1 0;min-width:0}
.yc-w-cc{padding:1px 8px 1px 2px;font-size:.58rem}
.yc-w-cc img{width:13px;height:13px}
.yc-w-none{padding:3px 12px 3px 3px}
.yc-main .hc-ring{width:48px;height:48px;padding:4px}
.yc-main .hc-ring-in b{font-size:.98rem}
.yc-tile>.yc-badge{top:6px;left:10px;padding:1px 7px 1px 5px}
.yc-tile>.yc-topl{top:6px;right:12px}
/* ===== Jahres-Block v9: Jahr oben mittig, Junior | Main | Asia ===== */
.yc{display:block;margin-bottom:26px}
.yc-year{flex-direction:row;justify-content:center;gap:22px;padding:0 0 12px}
.yc-year::before,.yc-year::after{content:"";position:static;inset:auto;display:block;width:auto;height:1px;flex:1;background:linear-gradient(90deg,transparent,rgba(255,209,102,.5))}
.yc-year::after{background:linear-gradient(270deg,transparent,rgba(255,209,102,.5))}
.yc-year b{font-size:3.4rem}
.yc-tiles{display:flex;gap:14px;padding:0;align-items:stretch}
.yc-tile{height:116px;min-width:0}
.yc-tile.yc-junior{order:1;flex:0 0 27%}
.yc-tile.yc-esc{order:2;flex:1 1 0}
.yc-tile.yc-asia{order:3;flex:0 0 27%}
.yc-noesc .yc-tile{flex:1 1 0}
.yc-esc .yc-h b{font-size:1.5rem}
.yc-esc .yc-h-flag{width:28px;height:28px}
.yc-esc .yc-h small{font-size:.62rem}
.yc-esc .yc-w b{font-size:1rem}
.yc-esc .yc-w-crown{width:28px;height:28px}
.yc-esc .yc-main .hc-ring{width:60px;height:60px}
.yc-esc .yc-main .hc-ring-in b{font-size:1.2rem}
@media (max-width:820px) and (pointer:coarse){.yc-tiles{flex-direction:column}.yc-tile.yc-junior,.yc-tile.yc-asia,.yc-tile.yc-esc{flex:0 0 auto}}
/* ===== Jahres-Kacheln v10: zentriert, Badge ragt oben heraus ===== */
.yc-tiles{margin-top:12px}
.yc-tile{height:150px;overflow:visible}
.yc-tile .home-card-flag{border-radius:inherit}
.yc-tile::before{display:none}
.yc-tile::after{border-radius:inherit}
.yc-lock{border-radius:inherit}
.yc-tile>.yc-main{position:static;justify-content:center;text-align:center}
.yc-info{flex:0 1 auto;align-items:center;gap:14px;max-width:100%}
.yc-h{justify-content:center}
.yc-w{align-self:center}
.yc-main .hc-ring{position:absolute;top:10px;right:12px;z-index:3}
.yc-tile>.yc-badge{top:0;left:50%;right:auto;transform:translate(-50%,-50%);padding:3px 12px 3px 9px;font-size:.58rem;background:#0d0721;box-shadow:0 3px 10px rgba(0,0,0,.55)}
.yc-tile>.yc-topl{top:10px;left:12px;right:auto}
/* Austragungsort: immer gut sichtbar (Glas-Pille) */
.yc-h{padding:5px 18px 5px 5px;border-radius:999px;background:linear-gradient(135deg,rgba(24,12,52,.82),rgba(8,4,20,.88));border:1px solid rgba(255,255,255,.26);box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 6px 18px rgba(0,0,0,.55);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);max-width:100%}
.yc-h-flag{width:30px;height:30px;box-shadow:0 0 0 2px rgba(255,255,255,.55),0 2px 8px rgba(0,0,0,.6)}
.yc-h b{font-size:1.2rem;color:#fff;text-shadow:none}
.yc-h small{color:rgba(255,255,255,.72);text-shadow:none;font-size:.6rem}
.yc-esc .yc-h b{font-size:1.45rem}
.yc-esc .yc-h-flag{width:36px;height:36px}
/* Main-Kachel immer gleich groß und mittig */
.yc-tiles{display:grid;grid-template-columns:27% minmax(0,1fr) 27%;grid-template-rows:auto;gap:14px}
.yc-tile.yc-junior{grid-column:1;grid-row:1}
.yc-tile.yc-esc{grid-column:2;grid-row:1}
.yc-tile.yc-asia{grid-column:3;grid-row:1}
.yc-tiles.yc-noesc{display:flex}
@media (max-width:820px) and (pointer:coarse){.yc-tiles,.yc-tiles.yc-noesc{display:flex;flex-direction:column}.yc-tile.yc-junior,.yc-tile.yc-esc,.yc-tile.yc-asia{grid-column:auto;grid-row:auto}}
/* ===== Jahres-Kacheln v11: Ort links, Sieger rechts, Ø-Kreis unten mittig ===== */
.yc{margin-bottom:46px}
.yc-tile{height:150px;padding:14px 14px 20px}
.yc-tile>.yc-main{width:100%;justify-content:stretch}
.yc-info{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;width:100%;flex:1 1 auto;align-items:stretch;max-width:none}
.yc-h{grid-column:1;flex-direction:column;justify-content:center;align-items:center;gap:5px;padding:10px 12px;border-radius:16px;text-align:center;align-self:stretch;min-width:0}
.yc-h small::before{display:none}
.yc-h b{max-width:100%;font-size:1.1rem}
.yc-esc .yc-h b{font-size:1.3rem}
.yc-w{grid-column:2;flex-direction:column;justify-content:center;align-items:center;gap:6px;padding:10px 12px;border-radius:16px;text-align:center;align-self:stretch;min-width:0}
.yc-w-crown{width:28px;height:28px}
.yc-esc .yc-w-crown{width:30px;height:30px}
.yc-w-body{flex-direction:column;align-items:center;gap:3px;flex:0 0 auto;max-width:100%;min-width:0}
.yc-w b{max-width:100%;font-size:.95rem}
.yc-esc .yc-w b{font-size:1.05rem}
.yc-w-sub{flex-direction:column;align-items:center;gap:5px;flex:none;max-width:100%}
.yc-w-sub i{flex:none;max-width:100%;font-size:.72rem}
.yc-w-none{padding:10px 12px}
.yc-main .hc-ring{position:absolute;top:auto;right:auto;left:50%;bottom:0;transform:translate(-50%,50%);z-index:5;width:54px;height:54px;box-shadow:0 0 0 5px rgba(8,4,20,.96),0 4px 14px rgba(0,0,0,.6)}
.yc-esc .yc-main .hc-ring{width:62px;height:62px}
.yc-tile>.yc-topl{top:8px;left:12px;right:auto}
.yc-topl{top:8px;left:12px;right:auto}
/* ===== Jahres-Kacheln v12: leicht, Mitte frei ===== */
.yc-tile{height:128px;padding:12px 16px 18px}
.yc-tile .home-card-flag::after{background:linear-gradient(90deg,rgba(8,4,20,.74) 0%,rgba(8,4,20,.4) 28%,rgba(8,4,20,0) 48%,rgba(8,4,20,0) 52%,rgba(8,4,20,.4) 72%,rgba(8,4,20,.74) 100%)}
.yc-tile::after{background:none}
.yc-info{display:flex;justify-content:space-between;align-items:center;gap:16px;grid-template-columns:none}
.yc-h,.yc-w{background:none;border:none;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;padding:0;border-radius:0;align-self:center;max-width:46%;min-width:0}
.yc-h{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto auto;column-gap:10px;row-gap:1px;align-items:center;text-align:left}
.yc-h-flag{grid-row:1/3;grid-column:1;width:32px;height:32px}
.yc-esc .yc-h-flag{width:38px;height:38px}
.yc-h b{grid-column:2;grid-row:1;font-size:1.05rem;text-shadow:0 1px 3px rgba(0,0,0,.9),0 2px 12px rgba(0,0,0,.7)}
.yc-esc .yc-h b{font-size:1.3rem}
.yc-h small{grid-column:2;grid-row:2;color:rgba(255,255,255,.82);text-shadow:0 1px 3px rgba(0,0,0,.9)}
.yc-w{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:10px;align-items:center;text-align:right}
.yc-w-crown{grid-column:2;grid-row:1;width:30px;height:30px}
.yc-esc .yc-w-crown{width:36px;height:36px}
.yc-w-body{grid-column:1;grid-row:1;align-items:flex-end;gap:2px;min-width:0}
.yc-w b{font-size:.92rem;color:#ffe3a3;text-shadow:0 1px 3px rgba(0,0,0,.9),0 2px 10px rgba(0,0,0,.7)}
.yc-esc .yc-w b{font-size:1.08rem}
.yc-w-sub{flex-direction:column;align-items:flex-end;gap:3px}
.yc-w-sub i{color:rgba(255,255,255,.9);text-shadow:0 1px 3px rgba(0,0,0,.9)}
.yc-w-none .yc-w-crown{background:rgba(255,255,255,.14)}
.yc-w-none i{color:rgba(255,255,255,.8);text-shadow:0 1px 3px rgba(0,0,0,.9)}
.yc-main .hc-ring{width:50px;height:50px}
.yc-esc .yc-main .hc-ring{width:58px;height:58px}
/* Fix v12: Zeilenrichtung */
.yc-tile>.yc-main{justify-content:flex-start}
.yc-tile .yc-info{flex-direction:row;flex-wrap:nowrap;justify-content:space-between;align-items:center;width:100%}
/* Sieger-Land aus, Junior/Asia breiter */
.yc-w-cc{display:none}
.yc-tiles{grid-template-columns:31% minmax(0,1fr) 31%}
/* ===== Startseiten-Buttons: zentriert, clean ===== */
.home-actions{gap:16px;max-width:980px;margin-bottom:44px}
.home-actions .home-action-btn{--ac:167,139,250;flex:1 1 0;min-width:200px;max-width:320px;flex-direction:column;justify-content:center;align-items:center;gap:9px;text-align:center;padding:16px 20px 14px;min-height:108px;border-radius:20px;border:1px solid rgba(var(--ac),.3);background:radial-gradient(110% 90% at 50% 0%,rgba(var(--ac),.17),transparent 66%),linear-gradient(160deg,#1a1040 0%,#0a0620 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 10px 26px rgba(0,0,0,.5)}
.home-actions .home-action-btn.ha-lib{--ac:255,95,176}
.home-actions .home-action-btn.ha-stats{--ac:255,209,102}
.home-actions .home-action-btn.ha-map{--ac:52,217,195}
.home-actions .home-action-btn:hover{transform:translateY(-3px);border-color:rgba(var(--ac),.7);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 14px 32px rgba(0,0,0,.55),0 0 24px rgba(var(--ac),.2)}
.home-actions .home-action-icon{width:42px;height:42px;border-radius:50%;font-size:0;color:rgb(var(--ac));background:radial-gradient(circle at 50% 25%,rgba(var(--ac),.28),rgba(var(--ac),.08));border:1px solid rgba(var(--ac),.5);filter:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 0 16px rgba(var(--ac),.25)}
.home-actions .home-action-icon svg{width:21px;height:21px}
.home-actions .home-action-text{align-items:center;text-align:center;gap:2px}
.home-actions .home-action-text b{font-size:1.05rem;letter-spacing:.01em;color:#fff}
.home-actions .home-action-text small{font-size:.72rem;letter-spacing:.04em;color:rgba(255,255,255,.62)}
/* Startseiten-Buttons: schmale Kugel-Pillen wie Semi/Grand Final */
.home-actions{gap:12px;margin-bottom:40px}
.home-actions .home-action-btn{flex:0 1 auto;min-width:176px;max-width:none;min-height:0;flex-direction:row;justify-content:center;align-items:center;gap:10px;padding:10px 26px;border-radius:999px;color:rgba(255,255,255,.9);background:radial-gradient(110% 90% at 30% 0%,rgba(210,190,255,.26) 0%,rgba(120,90,220,.12) 32%,transparent 58%),radial-gradient(90% 120% at 50% 130%,rgba(90,60,200,.38) 0%,transparent 62%),linear-gradient(160deg,#1d1245 0%,#0b0622 100%);border:1px solid rgba(200,175,255,.26);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),inset 0 -3px 7px rgba(0,0,0,.5),0 3px 8px rgba(0,0,0,.4)}
.home-actions .home-action-btn:hover{transform:translateY(-2px);color:#fff;border-color:rgba(210,185,255,.5);background:radial-gradient(110% 90% at 30% 0%,rgba(220,200,255,.34) 0%,rgba(130,100,230,.16) 32%,transparent 58%),radial-gradient(90% 120% at 50% 130%,rgba(100,70,215,.46) 0%,transparent 62%),linear-gradient(160deg,#241656 0%,#0e0828 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.2),inset 0 -3px 7px rgba(0,0,0,.5),0 6px 16px rgba(0,0,0,.45),0 0 18px rgba(139,92,246,.3)}
.home-actions .home-action-icon{width:auto;height:auto;border:none;background:none;box-shadow:none;border-radius:0;color:#cdb8ff}
.home-actions .home-action-icon svg{width:17px;height:17px}
.home-actions .home-action-text{flex-direction:row;align-items:center}
.home-actions .home-action-text b{font-size:.92rem;font-weight:700;letter-spacing:.03em;text-shadow:none}
.home-actions .home-action-text small{display:none}
.home-actions .home-action-btn>div{border-radius:999px !important}
/* ===== SPHERE-BTN: wiederverwendbarer Kugel-Pillen-Button =====
   Benutzung: <button className="sphere-btn">Text</button>
   Varianten:  sphere-btn on   (aktiv)   |   sphere-btn gold   (Gold)   |   sphere-btn sm   (kleiner)
   Optional ein <svg> vor dem Text (wird automatisch 17px und hell-violett). */
body .sphere-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:10px 26px;border-radius:999px;font-size:.92rem;font-weight:700;letter-spacing:.03em;text-transform:none;line-height:1.2;white-space:nowrap;cursor:pointer;color:rgba(255,255,255,.9);background:radial-gradient(110% 90% at 30% 0%,rgba(210,190,255,.26) 0%,rgba(120,90,220,.12) 32%,transparent 58%),radial-gradient(90% 120% at 50% 130%,rgba(90,60,200,.38) 0%,transparent 62%),linear-gradient(160deg,#1d1245 0%,#0b0622 100%);border:1px solid rgba(200,175,255,.26);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),inset 0 -3px 7px rgba(0,0,0,.5),0 3px 8px rgba(0,0,0,.4);transition:transform .18s ease,color .2s ease,border-color .2s ease,box-shadow .2s ease,background .2s ease}
body .sphere-btn svg{width:17px;height:17px;flex-shrink:0;color:#cdb8ff}
body .sphere-btn:hover:not(.on){transform:translateY(-2px);color:#fff;border-color:rgba(210,185,255,.5);background:radial-gradient(110% 90% at 30% 0%,rgba(220,200,255,.34) 0%,rgba(130,100,230,.16) 32%,transparent 58%),radial-gradient(90% 120% at 50% 130%,rgba(100,70,215,.46) 0%,transparent 62%),linear-gradient(160deg,#241656 0%,#0e0828 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.2),inset 0 -3px 7px rgba(0,0,0,.5),0 6px 16px rgba(0,0,0,.45),0 0 18px rgba(139,92,246,.3)}
body .sphere-btn.on{color:#fff;border-color:rgba(215,190,255,.7);background:radial-gradient(110% 90% at 30% 0%,rgba(235,220,255,.5) 0%,rgba(150,115,245,.26) 34%,transparent 60%),radial-gradient(90% 120% at 50% 130%,rgba(120,85,235,.62) 0%,transparent 64%),linear-gradient(160deg,#35208a 0%,#150b42 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.34),inset 0 -3px 8px rgba(20,8,70,.55),0 5px 14px rgba(0,0,0,.45),0 0 20px rgba(139,92,246,.4)}
body .sphere-btn.gold{color:rgba(255,222,150,.92);border-color:rgba(255,215,130,.34);background:radial-gradient(110% 90% at 30% 0%,rgba(255,236,180,.26) 0%,rgba(214,150,40,.12) 32%,transparent 58%),radial-gradient(90% 120% at 50% 130%,rgba(200,130,20,.34) 0%,transparent 62%),linear-gradient(160deg,#2e1f08 0%,#120a02 100%)}
body .sphere-btn.gold svg{color:#ffd166}
body .sphere-btn.gold:hover:not(.on){color:#ffe9b0;border-color:rgba(255,225,150,.6);background:radial-gradient(110% 90% at 30% 0%,rgba(255,240,195,.34) 0%,rgba(224,160,45,.16) 32%,transparent 58%),radial-gradient(90% 120% at 50% 130%,rgba(210,140,25,.44) 0%,transparent 62%),linear-gradient(160deg,#3a280a 0%,#161003 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.22),inset 0 -3px 7px rgba(70,40,0,.5),0 6px 16px rgba(0,0,0,.45),0 0 18px rgba(255,209,102,.3)}
body .sphere-btn.gold.on{color:#fff0c2;border-color:rgba(255,226,150,.8);background:radial-gradient(110% 90% at 30% 0%,rgba(255,244,205,.5) 0%,rgba(230,170,50,.26) 34%,transparent 60%),radial-gradient(90% 120% at 50% 130%,rgba(220,150,30,.55) 0%,transparent 64%),linear-gradient(160deg,#5c3f0c 0%,#241503 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.36),inset 0 -3px 8px rgba(70,40,0,.5),0 5px 14px rgba(0,0,0,.45),0 0 22px rgba(255,209,102,.36)}
body .sphere-btn.sm{padding:7px 18px;font-size:.8rem;gap:8px}
body .sphere-btn.sm svg{width:14px;height:14px}
body .sphere-btn:disabled{opacity:.5;cursor:not-allowed;transform:none}
/* ===== Weltkarte: Kugel-Buttons, Mini-Karten ===== */
.map-tab .map-segs{background:none;border:none;padding:0;gap:8px;border-radius:0}
.map-tab .map-segs .sphere-btn{padding:7px 18px;font-size:.8rem}
.map-insets{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;padding:10px 8px 6px}
.map-inset{width:176px;padding:10px 12px 9px;border-radius:18px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:7px;border:1px solid rgba(200,175,255,.22);background:radial-gradient(110% 90% at 30% 0%,rgba(210,190,255,.16),transparent 58%),linear-gradient(160deg,#1a1040,#0a0620);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 4px 12px rgba(0,0,0,.4);transition:transform .18s ease,border-color .18s ease}
.map-inset:hover{transform:translateY(-2px);border-color:rgba(215,190,255,.55)}
.map-inset-svg{display:block;width:100%;height:74px}
.map-inset-lab{display:flex;align-items:center;gap:7px;max-width:100%;font-family:var(--display);font-size:.74rem;font-weight:700;color:#fff}
.map-inset-lab img{width:18px;height:12px;object-fit:cover;border-radius:2px;flex-shrink:0}
.map-inset-lab span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.map-inset-lab b{font-family:var(--number-font);font-weight:400;font-size:.95rem}
/* Boykott-Song auf Platz 1: goldener Rahmen/Sticker wie bei jedem Sieger */
.pl.flag-only.medal-1{--mc:#ffd166;--mg:rgba(255,209,102,.75)}
/* ===== Platz-Kachel in der Hauptansicht: runder Kugel-Look wie im Predictions-Tab ===== */
body .row .pl input{width:48px;height:48px;border-radius:50%;font-size:1.4rem;text-align:center;color:#fff;text-shadow:none;background:radial-gradient(circle at 34% 22%,rgba(210,190,255,.34) 0%,rgba(120,90,220,.18) 26%,transparent 52%),radial-gradient(circle at 50% 120%,rgba(90,60,200,.45) 0%,transparent 60%),linear-gradient(160deg,#1d1245 0%,#0b0622 100%);border:1px solid rgba(200,175,255,.4);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),inset 0 -2px 5px rgba(0,0,0,.5),0 3px 8px rgba(0,0,0,.45)}
body .row .pl input:hover:not(:disabled):not(:focus){border-color:rgba(215,190,255,.7)}
body .row .pl input:focus{border-color:#e4d4ff;box-shadow:inset 0 1px 0 rgba(255,255,255,.2),inset 0 -2px 5px rgba(0,0,0,.5),0 0 0 3px rgba(139,92,246,.3);transform:none}
body .row .pl.medal-1 input{background:linear-gradient(180deg,#ffecb3 0%,#ffd166 40%,#d4a017 100%);color:#2a1a00;border:2px solid #fff6cc;box-shadow:inset 0 2px 0 rgba(255,255,255,.7),inset 0 -3px 6px rgba(150,90,0,.5),0 0 24px rgba(255,209,102,.7),0 4px 12px rgba(180,120,0,.4);text-shadow:0 1px 0 rgba(255,255,255,.5)}
body .row .pl.medal-2 input{background:linear-gradient(180deg,#ffffff 0%,#e5e5e5 40%,#a3a3a3 100%);color:#1d1d1d;border:2px solid #fff;box-shadow:inset 0 2px 0 rgba(255,255,255,.9),inset 0 -3px 6px rgba(80,80,80,.4),0 0 20px rgba(229,229,229,.5),0 4px 12px rgba(0,0,0,.4);text-shadow:0 1px 0 rgba(255,255,255,.6)}
body .row .pl.medal-3 input{background:linear-gradient(180deg,#f5c896 0%,#e5a56b 40%,#a0522d 100%);color:#2a1500;border:2px solid #f5c896;box-shadow:inset 0 2px 0 rgba(255,255,255,.5),inset 0 -3px 6px rgba(100,50,10,.5),0 0 20px rgba(205,127,50,.5),0 4px 12px rgba(0,0,0,.4);text-shadow:0 1px 0 rgba(255,255,255,.4)}
body .row .pl input.dup{border-color:var(--red);color:#ffb3c1;box-shadow:inset 0 1px 0 rgba(255,200,200,.15),inset 0 -2px 4px rgba(0,0,0,.7),0 0 16px rgba(255,77,109,.4)}
body .row .pl .medal-sticker{width:26px;height:26px;left:-12px;top:-9px}
/* Platz mit automatischem Punkt hinter der Zahl */
body .row .pl input:not(:focus):not(:placeholder-shown){color:transparent !important;text-shadow:none !important}
.pl .pl-val{position:absolute;top:0;left:0;right:0;height:48px;display:flex;align-items:center;justify-content:center;font-family:var(--number-font);font-size:1.4rem;line-height:1;color:#fff;pointer-events:none;z-index:2}
.pl.medal-1 .pl-val{color:#2a1a00;text-shadow:0 1px 0 rgba(255,255,255,.5)}
.pl.medal-2 .pl-val{color:#1d1d1d;text-shadow:0 1px 0 rgba(255,255,255,.6)}
.pl.medal-3 .pl-val{color:#2a1500;text-shadow:0 1px 0 rgba(255,255,255,.4)}
.pl input:focus ~ .pl-val{display:none}
.pl .pl-val i{font-style:normal;display:block;width:0;overflow:visible;white-space:nowrap}
/* Zweistellig: "23." als Ganzes mittig; ausgeschiedene Songs: Zahl grau */
.pl .pl-val.two i{width:auto}
.pl .pl-val.two{font-size:1.3rem}
body .row.out .pl input{background:linear-gradient(180deg,#1a1822 0%,#0f0d15 100%);border:1px solid rgba(255,255,255,.12);box-shadow:inset 0 1px 0 rgba(255,255,255,.04),inset 0 -2px 4px rgba(0,0,0,.6)}
body .row.out .pl .pl-val{color:#8d8a99;text-shadow:none}
/* ===== Letzter Platz: dunkelrote Kugel mit Warn-Marker ===== */
body .row .pl.last-pl input{background:radial-gradient(circle at 34% 22%,rgba(255,150,160,.32) 0%,rgba(220,60,80,.16) 26%,transparent 52%),radial-gradient(circle at 50% 120%,rgba(200,40,60,.5) 0%,transparent 60%),linear-gradient(160deg,#3a0f1a 0%,#16060b 100%);border:1px solid rgba(255,110,130,.55);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),inset 0 -2px 5px rgba(0,0,0,.55),0 0 14px rgba(255,77,109,.35),0 3px 8px rgba(0,0,0,.45)}
body .row .pl.last-pl .pl-val{color:#ffc2cc}
body .row .pl.last-pl::after{content:"";position:absolute;left:-6px;top:-5px;width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 35% 25%,#ff8a9c 0%,#d6304a 55%,#7d1226 100%);border:1.5px solid #ffd0d6;box-shadow:0 2px 5px rgba(0,0,0,.6);z-index:4;pointer-events:none}
body .row .pl.last-pl::before{content:"";position:absolute;left:0;top:0;width:0;height:0;margin:-1px 0 0 0;border-left:3px solid transparent;border-right:3px solid transparent;border-top:5px solid #fff;transform:translate(0,0);left:-1px;top:2px;z-index:5;pointer-events:none}
/* ===== Jahres-Kacheln (Startseite): kein Rahmen ===== */
body .yc-tile,body .yc-tile:hover,body .yc-tile.yc-asia,body .yc-tile.yc-asia:hover,body .yc-tile.yc-junior,body .yc-tile.yc-junior:hover{border-color:transparent;box-shadow:inset 0 1px 0 rgba(255,255,255,.1),inset 0 -30px 40px rgba(0,0,0,.25),0 10px 26px rgba(0,0,0,.55)}
/* ===== Startseite: Ort-Schrift mit weichem Schatten (kein harter Rand) ===== */
body .yc-tile .yc-h b,body .yc-tile .yc-h small{text-shadow:none}
body .yc-tile .yc-h{filter:drop-shadow(0 0 7px rgba(0,0,0,.55))}
/* ===== 1st / 2nd Half Beschriftung ===== */
.half-lbl{display:flex;align-items:center;gap:10px;font-family:var(--display);font-size:.68rem;font-weight:800;letter-spacing:.22em;text-transform:uppercase;color:rgba(255,255,255,.55)}
.half-lbl b{font-size:.95rem;letter-spacing:0;color:var(--gold);font-weight:900;margin-right:-8px}
.half-lbl span{color:rgba(255,255,255,.55)}
.half-lbl::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(255,255,255,.28),transparent)}
.half-lbl.half-r::after{display:none}
.half-lbl.half-r::before{content:"";flex:1;height:1px;background:linear-gradient(270deg,rgba(255,255,255,.28),transparent)}
/* ===== Scoreboard Placement: Auto-Qualifier-Block ===== */
.sc-sep{display:flex;align-items:center;gap:10px;margin:8px 4px 10px;font-family:var(--display);font-size:.64rem;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#6ee7b7}
.sc-sep small{font-size:.54rem;letter-spacing:.12em;font-weight:700;color:var(--muted)}
.sc-sep::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(52,211,153,.5),transparent)}
.sc-sep.sc-sep-open{color:var(--gold)}
.sc-sep.sc-sep-open::after{background:linear-gradient(90deg,rgba(255,209,102,.5),transparent)}
.sc-gap{height:34px}
.sc-aq-box{border:1px solid rgba(52,211,153,.4);border-radius:16px;padding:8px 8px 4px;background:linear-gradient(180deg,rgba(52,211,153,.07),rgba(52,211,153,.015));box-shadow:0 0 22px rgba(52,211,153,.08)}
.sc-aq-box .sc-sep{margin:2px 6px 8px}
/* ===== Platz-Kachel schmaler, AQ & Ausgeschieden klarer ===== */
.aq-pl{width:46px;height:50px;justify-content:center;gap:2px}
.aq-pl .aq-check{width:28px;height:28px;font-size:.95rem;box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 0 0 2px rgba(5,40,30,.9),0 0 16px rgba(52,211,153,.8)}
.aq-pl .aq-cap{font-family:var(--display);font-size:.5rem;font-weight:800;letter-spacing:.16em;line-height:1;color:#6ee7b7;margin:0}
body .row.aq-row{border-color:#6ee7b7 !important;box-shadow:inset 5px 0 0 #34d399,inset 0 1px 0 rgba(110,231,183,.3),inset 0 -2px 4px rgba(0,0,0,.6),0 4px 14px rgba(16,185,129,.35),0 0 20px rgba(52,211,153,.22) !important}
body .row.out{border-color:rgba(148,94,255,.4);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),inset 0 -2px 4px rgba(0,0,0,.6),0 6px 16px rgba(0,0,0,.5)}
body .row.out:hover{border-color:rgba(168,85,247,.7)}
.ltpk-wrap{border-radius:12px;transition:box-shadow .25s ease}
.ltpk-wrap[data-s="ok"]{border-radius:12px;box-shadow:0 0 0 2px #0a0514,0 0 0 4px #4ade80,0 0 16px 3px rgba(74,222,128,.65)}
.ltpk-wrap[data-s="bad"]{border-radius:12px;box-shadow:0 0 0 2px #0a0514,0 0 0 4px #ff2e57,0 0 16px 3px rgba(255,46,87,.7)}
.ltpk[data-s="ok"]{color:#04230f;text-shadow:0 1px 0 rgba(255,255,255,.35);background:linear-gradient(180deg,#8cf5b4 0%,#34d17a 55%,#169a52 100%);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.65),inset 0 -1px 2px rgba(0,60,25,.45),0 0 0 1px rgba(10,5,22,.85),0 2px 8px rgba(0,0,0,.55),0 0 12px rgba(74,222,128,.7)}
.ltpk[data-s="bad"]{color:#fff;text-shadow:0 1px 1px rgba(90,0,20,.6);background:linear-gradient(180deg,#ff8aa0 0%,#f03a5f 55%,#bb1a3b 100%);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 -1px 2px rgba(90,0,20,.5),0 0 0 1px rgba(10,5,22,.85),0 2px 8px rgba(0,0,0,.55),0 0 12px rgba(255,77,109,.7)}
.ltpk[data-s="pend"]{color:#b9c0cf;text-decoration:line-through;text-decoration-thickness:1.5px}
.lib-actions{display:flex;flex-direction:column;gap:4px;opacity:.55;transition:opacity .2s}
.row:hover .lib-actions{opacity:1}
.lib-actions button{padding:3px 9px;min-width:0}
.lib-row-dummy{display:none}
@media (max-width:700px) and (pointer:coarse){.row.lib-r{grid-template-columns:1fr}.row.lib-r .cc-code{position:static;transform:none}.row.lib-r .meta,.row.lib-r .lib-chips{padding-left:0}.lib-yr{width:76px}.lib-actions{flex-direction:row;opacity:1}}
.lib-year{font-family:var(--number-font);font-size:1rem;color:var(--gold);text-shadow:0 0 10px rgba(255,209,102,.4)}
.lib-boy{font-family:var(--display);font-size:.58rem;font-weight:800;letter-spacing:.1em;color:#ffb3c1;background:rgba(120,10,30,.55);border:1px solid rgba(255,90,120,.5);padding:3px 8px;border-radius:999px}
.lib-cc{padding:2px 10px;border-radius:999px;background:rgba(10,5,22,.6);border:1px solid rgba(255,255,255,.2);color:#fff;font-size:.72rem;font-weight:700;cursor:pointer;transition:border-color .2s,background .2s}
.lib-cc:hover{border-color:rgba(255,209,102,.7);background:rgba(255,209,102,.1)}
.lib-place{font-family:var(--number-font);font-size:.82rem;padding:1px 9px;border-radius:999px;color:#d9d3ea;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18)}
.lib-place[data-p="1"]{color:#2a1c00;background:linear-gradient(135deg,#ffe28a,#f2b21c);border-color:#ffd166}
.lib-place[data-p="2"]{color:#1d2430;background:linear-gradient(135deg,#f1f5fa,#aab4c2);border-color:#dfe6ee}
.lib-place[data-p="3"]{color:#2b1405;background:linear-gradient(135deg,#f0b27a,#b8692f);border-color:#e0954f}
.lib-banner{display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-bottom:18px;padding:16px 20px;border-radius:20px;background:linear-gradient(135deg,rgba(40,24,82,.85),rgba(14,8,30,.95));border:1px solid rgba(255,209,102,.35);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 10px 28px rgba(0,0,0,.45);animation:escFadeUp .4s ease-out backwards}
.lib-banner img{width:76px;height:52px;border-radius:10px;object-fit:cover;box-shadow:0 0 0 1px rgba(255,255,255,.25),0 6px 16px rgba(0,0,0,.5)}
.lib-banner-main{flex:1 1 200px;min-width:0}
.lib-banner-main h3{margin:0;font-family:var(--display);font-size:1.5rem;font-weight:800;letter-spacing:-.02em}
.lib-banner-main p{margin:3px 0 0;font-size:.85rem;color:var(--muted)}
.lib-banner-kpi{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 16px;border-radius:14px;background:rgba(10,5,22,.55);border:1px solid rgba(255,255,255,.1)}
.lib-banner-kpi b{font-family:var(--number-font);font-weight:400;font-size:1.6rem;color:var(--gold)}
.lib-banner-kpi small{font-family:var(--display);font-size:.5rem;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.lib-more{display:flex;justify-content:center;margin:6px 0 24px}
@media (max-width:900px) and (pointer:coarse){.lib-layout{grid-template-columns:1fr}.lib-panel{position:static}}
@media (prefers-reduced-motion:reduce){.lib-panel,.lib-row{animation:none}}
.lib-search{flex:1 1 260px;display:flex;align-items:center;gap:10px;padding:0 16px;border-radius:14px;background:var(--panel2-solid);border:1px solid var(--line);transition:border-color .2s,box-shadow .2s}
.lib-search:focus-within{border-color:rgba(255,209,102,.6);box-shadow:0 0 0 3px rgba(255,209,102,.12)}
.lib-search input{flex:1;min-width:0;background:transparent;border:none;outline:none;padding:12px 0;box-shadow:none}
.lib-select{width:150px;background:var(--panel2-solid);border:1px solid var(--line);padding:12px 16px;border-radius:14px;font-weight:600}
.lib-empty{display:grid;place-items:center;gap:6px;padding:60px 20px;border-radius:22px;border:1px dashed rgba(148,94,255,.3);background:var(--panel);text-align:center;color:var(--muted);animation:escFadeUp .5s ease-out backwards}
.lib-empty p{margin:0}

@media (max-width:700px) and (pointer:coarse) {
  .home-hero { padding: 40px 0 24px; }
  .home-grid { grid-template-columns: 1fr; }
  .home-action-btn { max-width: none; }
}

/* ===== EDLE DUNKLE TABS ===== */
.tabs {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin: 0 0 8px;
  padding: 6px;
  background: linear-gradient(145deg, rgba(20, 10, 45, 0.95) 0%, rgba(10, 5, 22, 0.98) 100%);
  border: 1px solid rgba(94, 58, 168, 0.3);
  border-radius: 999px;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.05), 0 8px 24px rgba(0,0,0,0.4);
}

.tabs button {
  background: transparent;
  border: 1px solid transparent;
  font-weight: 600;
  font-size: 0.9rem;
  padding: 8px 20px;
  border-radius: 999px;
  color: var(--muted);
  transition: all 0.2s ease;
  /* Einheitliche Breite für alle Tabs, breit genug für "Semi-final 1" */
  width: 130px; 
  text-align: center;
  white-space: nowrap;
  /* overflow: hidden und text-overflow: ellipsis entfernt */
}

.tabs button:hover:not(.on) {
  background: rgba(255, 255, 255, 0.04);
  color: var(--ink);
}

.tabs button.on {
  background: linear-gradient(145deg, rgba(40, 24, 82, 0.95) 0%, rgba(20, 10, 45, 1) 100%);
  border-color: rgba(148, 94, 255, 0.4);
  color: #fff;
  font-weight: 800;
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.1),
    0 4px 12px rgba(0,0,0,0.5),
    0 0 16px rgba(168, 85, 247, 0.15);
  text-shadow: 0 1px 3px rgba(0,0,0,0.5);
}

/* Ausnahme für die kleinen Steuerungs-Pillen (Points/NQ, Order/Placement) */
.tabs.tabs-small {
  padding: 3px !important;
  gap: 4px !important;
  height: 34px !important; /* Kompakter */
  box-sizing: border-box !important;
}
.tabs.tabs-small button {
  width: auto !important;
  padding: 0 16px !important;
  font-size: 0.82rem !important;
  height: 26px !important; /* Macht die Buttons exakt so hoch wie den Text in den Bubbles */
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  line-height: 1 !important;
}

/* Goldener Glow für das Grand Final */
.tabs button.final-tab {
  color: rgba(255, 209, 102, 0.7);
}
.tabs button.final-tab:hover:not(.on) {
  color: var(--gold);
  background: rgba(255, 209, 102, 0.05);
}
.tabs button.final-tab.on {
  background: linear-gradient(145deg, rgba(80, 50, 20, 0.9) 0%, rgba(40, 24, 82, 0.95) 100%);
  border-color: rgba(255, 209, 102, 0.5);
  color: var(--gold);
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.15),
    0 4px 12px rgba(0,0,0,0.5),
    0 0 20px rgba(255, 209, 102, 0.2);
  text-shadow: 0 0 10px rgba(255, 209, 102, 0.4);
}

/* Der Live-Button in der Tab-Leiste (falls verwendet) */
.tabs button.live-active {
  border: 1.5px solid var(--red) !important;
  background: linear-gradient(145deg, rgba(80, 15, 30, 0.8) 0%, rgba(30, 8, 16, 0.95) 100%) !important;
  color: #fff !important;
  box-shadow: 0 0 16px rgba(255, 77, 109, 0.4), inset 0 0 10px rgba(255, 77, 109, 0.2) !important;
}
.edle-slider {
  background: linear-gradient(145deg, rgba(30,18,60,0.95) 0%, rgba(15,8,32,0.98) 100%) !important;
  border: 1px solid rgba(94,58,168,0.4) !important;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3) !important;
}
.tabs button.live-active {
  border: 2px solid var(--red) !important;
  background: linear-gradient(135deg, rgba(255,77,109,0.2) 0%, rgba(255,45,149,0.1) 100%) !important;
  color: #fff !important;
  box-shadow: 0 0 16px rgba(255,77,109,0.8), inset 0 0 10px rgba(255,77,109,0.4) !important;
  /* Animationen entfernt für Performance */
  position: relative;
  overflow: hidden;
}
/* ::after (der shine-Effekt) und die keyframes werden nicht mehr gebraucht */
.tabs button.final-tab{border-color:rgba(255,209,102,0.4);color:var(--gold);font-weight:700}
.tabs button.final-tab.on{
  background:linear-gradient(135deg, var(--gold) 0%, #ffae00 100%);
  color:var(--bg);border-color:transparent;
}

.list{display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:12px}
@media (max-width:1300px) and (pointer:coarse){.list{grid-template-columns:1fr}}

.row{
  position:relative;overflow:hidden;
  display:grid;grid-template-columns:38px 1fr auto;gap:14px;
  /* NEU: Hellerer Verlauf (oben Lila, unten tiefes Schwarz-Blau) */
  background: linear-gradient(180deg, #26154a 0%, #130a27 50%, #0a0514 100%);
  /* NEU: Feine violette Kante, die sich abhebt */
  border: 1px solid rgba(148, 94, 255, 0.35);
  border-radius:var(--r-md);padding:12px 14px;align-items:center;
  animation: fadeUp 0.25s ease-out backwards;
  transition: border-color 0.2s ease-out, box-shadow 0.2s ease-out, transform 0.2s ease-out;
  /* Stärkerer Glanz oben, tieferer Schatten unten */
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.12), 
    inset 0 -2px 4px rgba(0,0,0,0.6),
    0 6px 16px rgba(0,0,0,0.5);
}
.row:hover{
  border-color: rgba(168, 85, 247, 0.7);
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.15), 
    inset 0 -2px 4px rgba(0,0,0,0.6),
    0 10px 30px rgba(0,0,0,0.6),
    0 0 24px rgba(168, 85, 247, 0.15); /* Glow beim Hovern */
  transform: translateY(-2px);
}
.row::before {
  content: "";position: absolute;left: 0;top: 0;bottom: 0;width: 240px;
  background-image: var(--flag-url);
  background-size: cover;background-position: center;
  opacity: 0.85;
  mask-image: linear-gradient(to right, rgba(0,0,0,1) 35%, rgba(0,0,0,0) 100%);
  -webkit-mask-image: linear-gradient(to right, rgba(0,0,0,1) 35%, rgba(0,0,0,0) 100%);
  pointer-events: none;z-index: 0;
}
.row > * { position: relative; z-index: 1; }
.cc-code{
  position: absolute;top: 50%;left: 54px;transform: translateY(-50%);
  font-family: var(--display);font-size: 0.6rem;font-weight: 800;
  background: rgba(5,3,15,0.85);color: var(--ink);
  width: 42px;padding: 3px 0;text-align: center;border-radius: 5px;
  border: 1px solid rgba(255,255,255,0.18);
  letter-spacing: 0.1em;z-index: 2;
}
@media (max-width:700px) and (pointer:coarse){ .row{grid-template-columns:1fr;gap:10px} .pl{justify-self:start!important} }

.no{
  font-family:var(--display);font-weight:700;font-size:0.78rem;
  color:var(--muted);background: rgba(5,3,15,0.55);
  border-radius:9px;width:38px;height:38px;
  display:flex;align-items:center;justify-content:center;
  cursor:pointer;border:1px solid rgba(255,255,255,0.08);flex-shrink:0;
  opacity:0.7;
  transition: color 0.15s, border-color 0.15s, background-color 0.15s, opacity 0.15s;
}
.no:hover{border-color:var(--gold);color:var(--gold);background:rgba(5,3,15,0.9);opacity:1}

.row-content{
  display:flex;flex-direction:column;gap:6px;min-width:0;
  align-items:flex-end;text-align:right;
  min-height: 48px;justify-content: center;
}
.meta{
  display:flex;align-items:center;justify-content:flex-end;gap:8px;
  text-shadow: 0 1px 3px rgba(0,0,0,0.95);
  font-family: var(--display);
  min-width: 0;max-width: 100%;flex-wrap: nowrap;padding-left: 90px;
}
.meta > span:first-child {
  font-size: clamp(0.68rem, calc(calc(1.35 * var(--vw)) - 0.15rem), 1.02rem);
  font-weight: 700;letter-spacing: -0.01em;line-height: 1.2;
  min-width: 0;flex-shrink: 1;
  white-space: normal;overflow: hidden;
  display: -webkit-box;-webkit-line-clamp: 2;-webkit-box-orient: vertical;
}
.meta b{ font-size: 1em;font-weight: 800;letter-spacing: -0.01em; }

/* ===== SONG-KACHEL: übersichtlichere Anordnung ===== */
/* Titel + Interpret linksbündig, zweizeilig; Wertungen als eigene Gruppe rechts */
.row-content { align-items: flex-start; text-align: left; }
.row .meta { justify-content: flex-start; padding-left: 96px; }
.row .meta > span:first-child {
  display: flex; flex-direction: column; gap: 2px;
  -webkit-line-clamp: unset; overflow: visible;
}
.row .meta-title {
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  font-size: clamp(0.8rem, calc(calc(1.2 * var(--vw)) - 0.05rem), 1.08rem);
  font-weight: 800; letter-spacing: -0.01em; line-height: 1.15;
}
.row .meta-artist {
  display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  font-size: clamp(0.68rem, calc(calc(0.95 * var(--vw)) - 0.05rem), 0.85rem);
  font-weight: 600; color: rgba(255,255,255,0.62); letter-spacing: 0.01em;
}
.row-right {
  padding: 6px 8px 6px 10px;
  background: rgba(5, 3, 15, 0.45);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.04);
}
.row-right .avg { box-sizing: border-box; flex: none; width: 42px; min-width: 42px; padding-left: 6px; border-left: 1px solid rgba(255,255,255,0.1); text-align: center; }
.row-right .avg b { font-size: 1.1rem; white-space: nowrap; font-variant-numeric: tabular-nums; }

/* Schmalere Song-Kacheln */
.row { padding: 7px 12px; gap: 12px; }
.row-content { min-height: 40px; }
.row .no { width: 34px; height: 34px; }
.row-right { padding: 4px 8px 4px 8px; gap: 8px !important; }
.aq-check {
  width: 30px; height: 30px; border-radius: 50%;
  display: grid; place-items: center;
  font-size: 1rem; font-weight: 900; line-height: 1; color: #03170f;
  background: linear-gradient(135deg, #6ee7b7 0%, #34d399 55%, #059669 100%);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.5), 0 0 14px rgba(52,211,153,0.55), 0 2px 6px rgba(0,0,0,0.4);
  text-shadow: 0 1px 0 rgba(255,255,255,0.35);
}
/* Ländercode: feste Breite 42px ab x=54 -> Chips ab x=99. Titel beginnt in der 2. Spalte (ab x=62): Abstand = Chip-Ende (99 + n*18 - 2) + 3 - 62 */
.row .meta-title { -webkit-line-clamp: 1; }
.nq-chip {
  width: 21px; height: 26px; border-radius: 999px;
  display: inline-flex; align-items: center; justify-content: center;
  font-family: var(--display); font-size: 0.6rem; font-weight: 900; line-height: 1;
  border: 1.5px solid rgba(255,255,255,0.4);
  box-shadow: 0 1px 4px rgba(0,0,0,0.7), 0 0 8px rgba(0,0,0,0.35);
  text-shadow: 0 1px 1px rgba(0,0,0,0.35);
  flex-shrink: 0;
}
.nq-chip-empty { visibility: hidden; }

.flag{
  width:22px;height:15px;object-fit:cover;border-radius:3px;
  box-shadow:0 0 0 1px rgba(255,255,255,.22);
  vertical-align:middle;display:inline-block;flex-shrink:0;
}
.stats{ display:flex;align-items:center;gap:8px;flex-wrap:wrap; }
.tiles{display:flex;gap:4px}

.tile{
  width:46px;height:50px;border-radius:12px;
  display:flex;align-items:center;justify-content:center;
  border:2.5px solid #4b5563;
  padding:0;line-height:1;font-family:inherit;
  overflow:hidden;cursor:pointer;
  transition: transform 0.15s ease-out, box-shadow 0.15s ease-out;
  flex-shrink: 0;position:relative;
}
.tile:not(.empty):not(.readonly):hover{transform:translateY(-2px);box-shadow:0 4px 12px rgba(0,0,0,0.35)}
.tile:not(.empty):not(.readonly):active{transform:scale(0.95)}
.tile.readonly{cursor:default;pointer-events:none}
.tile-header-letter {
  width: 46px;height: 30px;
  display: flex;align-items: center;justify-content: center;
  font-family: var(--display);font-weight: 800;font-size: 0.92rem;
  color: var(--ink);
  background: linear-gradient(145deg, rgba(40,24,82,0.95) 0%, rgba(20,10,45,1) 100%);
  border: 1.5px solid rgba(148,94,255,0.45);
  border-radius: 8px;letter-spacing: 0.06em;
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.08),
    inset 0 -2px 4px rgba(0,0,0,0.35),
    0 2px 6px rgba(0,0,0,0.35);
  position: relative;
  transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
  cursor: default;
}
.tile-header-letter::before {
  content: "";
  position: absolute; left: 8px; right: 8px; bottom: -1px; height: 2px;
  background: linear-gradient(90deg, transparent, var(--violet), transparent);
  border-radius: 2px; opacity: 0.7;
}
.tile-header-letter:hover {
  transform: translateY(-1px);
  border-color: var(--gold);
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.12),
    inset 0 -2px 4px rgba(0,0,0,0.35),
    0 4px 12px rgba(255,209,102,0.25);
}
.tile-header-letter.tile-header-me {
  color: var(--gold);
  border-color: var(--gold);
  background: linear-gradient(145deg, rgba(255,209,102,0.18) 0%, rgba(30,18,60,0.95) 100%);
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.15),
    0 0 12px rgba(255,209,102,0.35),
    0 2px 6px rgba(0,0,0,0.35);
}
.tile-header-letter.tile-header-me::before {
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
  opacity: 1;
}
.tile-value {
  font-family: var(--number-font);font-size: 1.5rem;font-weight: 400;
  letter-spacing: 0.02em;line-height: 1;margin: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  font-style: normal;
}
.tile.nq-tip-tile .tile-value {
  font-family: var(--display);font-size: 0.95rem;font-weight: 800;letter-spacing: 0.04em;
}
.tile.empty{background:var(--panel2-solid);color:var(--muted)}
.tile.aq-tile{
  background: linear-gradient(180deg, #1e40af 0%, #1e3a8a 50%, #0f1c4a 100%) !important;
  color: #dbeafe !important;
  border: 1.5px solid rgba(96, 165, 250, 0.7) !important;
  cursor: default;
  pointer-events: none;
  box-shadow: 
    inset 0 1px 0 rgba(147, 197, 253, 0.35),
    inset 0 -2px 4px rgba(0, 0, 0, 0.5),
    0 3px 10px rgba(0, 0, 0, 0.4),
    0 0 14px rgba(59, 130, 246, 0.35);
  text-shadow: 0 0 8px rgba(147, 197, 253, 0.6);
}
.tile.aq-tile .tile-value {
  font-family: var(--display);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.06em;
}
.tile.me{
  border-color: var(--gold);
  box-shadow: 
    0 0 14px rgba(255,209,102,0.55),
    0 3px 10px rgba(0,0,0,0.4),
    inset 0 1px 0 rgba(255,255,255,0.45),
    inset 0 -2px 5px rgba(0,0,0,0.2);
}
.tile.tip-hidden { opacity: 0; pointer-events: none; transform: scale(0.92); transition: opacity 0.15s ease, transform 0.15s ease; }
.row:hover .tile.tip-hidden { opacity: 1; pointer-events: auto; transform: scale(1); }
.tile.tip-permanently-hidden { opacity: 0; pointer-events: none; transform: scale(0.92); }

.avg{display:flex;flex-direction:column;align-items:center;gap:0;min-width:46px}
.avg b{font-family:var(--display);font-size:1.1rem;font-weight:800;color:var(--cyan)}
.avg small{font-size:0.55rem;color:var(--muted-dim);letter-spacing:.1em;font-weight:700;font-family:var(--display)}

.pl{ display:flex;flex-direction:column;align-items:center;gap:3px;justify-self:end; }
.pl input{
  width: 46px;height: 50px;text-align: center;
  font-family: var(--number-font);font-size: 1.5rem;font-weight: 400;
  color: var(--gold);
  /* Edler Verlauf: dunkles Gold-Braun oben → fast schwarz unten */
  background: linear-gradient(180deg, #2b1e0a 0%, #1a1106 50%, #0a0702 100%);
  /* Dünnere, edlere Gold-Border */
  border: 1.5px solid rgba(255, 209, 102, 0.55);
  border-radius: 12px;padding: 0;
  transition: box-shadow 0.2s ease, border-color 0.2s ease, transform 0.15s ease;
  letter-spacing: 0.02em;
  /* Glas-Look: Highlight oben + Schatten unten */
  box-shadow: 
    inset 0 1px 0 rgba(255, 230, 150, 0.15),
    inset 0 -2px 4px rgba(0, 0, 0, 0.7),
    0 3px 10px rgba(0, 0, 0, 0.5),
    0 0 14px rgba(255, 209, 102, 0.08);
  text-shadow: 0 0 10px rgba(255, 209, 102, 0.35);
}

.pl input:hover:not(:disabled):not(:focus) {
  border-color: rgba(255, 209, 102, 0.85);
  box-shadow: 
    inset 0 1px 0 rgba(255, 230, 150, 0.2),
    inset 0 -2px 4px rgba(0, 0, 0, 0.7),
    0 4px 12px rgba(0, 0, 0, 0.5),
    0 0 18px rgba(255, 209, 102, 0.18);
}

.pl input:focus {
  outline: none;
  border-color: #fff6cc;
  box-shadow: 
    inset 0 1px 0 rgba(255, 230, 150, 0.25),
    inset 0 -2px 4px rgba(0, 0, 0, 0.7),
    0 0 20px rgba(255, 209, 102, 0.55),
    0 0 40px rgba(255, 209, 102, 0.25);
  transform: scale(1.03);
}

.pl input.dup {
  border-color: var(--red);
  color: #ffb3c1;
  box-shadow: 
    inset 0 1px 0 rgba(255, 200, 200, 0.15),
    inset 0 -2px 4px rgba(0, 0, 0, 0.7),
    0 0 16px rgba(255, 77, 109, 0.4);
}
.pl small{
  font-size: 0.55rem;
  color: var(--gold);
  font-weight: 800;
  letter-spacing: .12em;
  font-family: var(--display);
  text-shadow: 0 0 6px rgba(255,209,102,0.35);
  opacity: 0.85;
}

.actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}

table{width:100%;border-collapse:separate;border-spacing:0;}
th,td{padding:4px 4px;text-align:left;border-bottom:1px solid var(--line);vertical-align:middle}
.battle-table th:first-child {
  width: 180px !important;min-width: 180px !important;max-width: 180px !important;
  display: table-cell !important;
}
th{
  color:var(--muted);font-weight:600;font-size:.78rem;
  letter-spacing:0.05em;text-transform:uppercase;
  background:rgba(0,0,0,0.2);
  position: sticky;top: 0;z-index: 1;
}
tbody tr{transition:background 0.1s ease}
tbody tr:hover{background:rgba(255,45,149,0.05)}
tbody tr:last-child td{border-bottom:none}
.tw{
  overflow-x:auto;background:var(--panel);
  border:1px solid var(--line);border-radius:var(--r-lg);
  padding:8px 12px;box-shadow:var(--shadow-panel);
}
td.c,th.c{text-align:center}
.cell{
  display:inline-block;min-width:34px;padding:4px 8px;
  border-radius:9px;font-family:var(--number-font);
  font-size:1.05rem;text-align:center;font-weight:400;letter-spacing:0.02em;
}
td input[type=number]{width:70px}
.dup{border-color:var(--red);color:#ffb3c1}

.seg{display:flex;gap:6px;flex-wrap:wrap;margin:14px 0}
.seg button{font-size:0.85rem}
.seg button.on{
  background:linear-gradient(135deg, var(--pink) 0%, var(--violet) 100%);
  border-color:transparent;font-weight:700;color:#fff;
}

.autofinal{
  display: inline-flex;
  align-items: center;
  gap: 3px;
  background: linear-gradient(135deg, #6ee7b7 0%, #34d399 55%, #059669 100%);
  color: #03170f;
  border-radius: 6px;
  padding: 2px 8px;
  font-size: 0.8rem;
  font-weight: 900;
  margin-left: 6px;
  white-space: nowrap;
  flex-shrink: 0;
  letter-spacing: 0.08em;
  box-shadow: 
    inset 0 1px 0 rgba(255, 255, 255, 0.5),
    0 0 12px rgba(52, 211, 153, 0.6),
    0 2px 4px rgba(0, 0, 0, 0.4);
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.35);
}
.autofinal::before {
  content: none;
  font-size: 0.7rem;
  color: #0b1220;
  opacity: 0.9;
}

dialog{
  background: 
    radial-gradient(circle at 20% 0%, rgba(168, 85, 247, 0.15), transparent 60%),
    radial-gradient(circle at 80% 100%, rgba(255, 45, 149, 0.08), transparent 60%),
    linear-gradient(165deg, #1e1136 0%, #120a24 100%);
  color: var(--ink);
  border: 1px solid rgba(148, 94, 255, 0.45);
  border-radius: var(--r-xl);
  padding: 32px;
  width: min(480px, calc(94 * var(--vw)));
  animation: dialogEnter 0.28s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  box-shadow: 
    0 24px 60px rgba(0,0,0,0.8),
    0 0 0 1px rgba(255,209,102,0.08),
    0 0 40px rgba(168, 85, 247, 0.15),
    inset 0 1px 0 rgba(255,255,255,0.08);
  position: fixed !important;
  top: 50% !important;
  left: 50% !important;
  transform: translate(-50%, -50%) !important;
  margin: 0 !important;
  max-height: 90vh;
  overflow-y: auto;
}

dialog::-webkit-scrollbar { width: 8px; }
dialog::-webkit-scrollbar-track { background: transparent; }
dialog::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, var(--violet), var(--pink));
  border-radius: 12px;
  border: 2px solid transparent;
}

dialog.wide { width: min(560px, calc(94 * var(--vw))); }

dialog::backdrop {
  background: radial-gradient(circle at 50% 50%, rgba(22, 13, 46, 0.6), rgba(3, 1, 10, 0.92));
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  animation: fadeIn 0.25s ease;
}

@keyframes fadeIn { from{opacity:0} to{opacity:1} }

@keyframes dialogEnter {
  0% { 
    opacity: 0; 
    transform: translate(-50%, -45%) scale(0.95); 
  }
  100% { 
    opacity: 1; 
    transform: translate(-50%, -50%) scale(1); 
  }
}

dialog h2, dialog h3 {
  font-family: var(--display);
  letter-spacing: -0.02em;
  background: linear-gradient(135deg, #fff 0%, var(--gold) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 16px;
}

dialog label{
  display:flex;flex-direction:column;gap:6px;
  margin-bottom:14px;color:var(--muted);
  font-size:.86rem;font-weight:600;letter-spacing:0.02em;
}
dialog input,dialog select{width:100%}

dialog .actions {
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid rgba(148, 94, 255, 0.2);
}

.preset-grid{display:grid;grid-template-columns:repeat(3, 1fr);gap:10px;margin:14px 0 18px}
.preset-btn{
  background:var(--panel2-solid);border:1px solid var(--line);
  border-radius:var(--r-md);padding:14px;
  font-family:var(--display);font-weight:700;color:var(--ink);
  cursor:pointer;text-align:center;font-size:1.05rem;
  transition:all 0.15s ease;
}
.preset-btn:hover{border-color:var(--pink);background:rgba(255,45,149,.1)}

.empty{color:var(--muted);padding:24px 0;text-align:center;font-style:italic}
.sm-group{display:flex;gap:4px;margin-left:auto;flex-shrink:0}
.prow{display:flex;gap:6px;align-items:center;border-bottom:1px solid var(--line)}
.prow:last-child{border-bottom:none}
.pbtn{
  flex:1;display:flex;gap:12px;align-items:center;text-align:left;
  background:transparent;border:0;padding:11px 6px;font-size:0.95rem;
  border-radius:0;transition:background 0.15s ease;
}
.pbtn:hover{background:rgba(255,45,149,0.08)}
.pbtn small{color:var(--muted)}
#plist{max-height:55vh;overflow:auto;margin:12px 0;padding-right:8px;}

.search-dropdown-container { position: relative; width: 100%; }
.search-dropdown-results {
  position: absolute;top: 100%;left: 0;right: 0;
  max-height: 220px;overflow-y: auto;
  background: var(--panel-solid);
  border: 1px solid var(--line-strong);
  border-radius: 14px;z-index: 9999;margin-top: 6px;
  box-shadow: 0 12px 32px rgba(0,0,0,0.7);
  display: none;animation: popIn 0.15s ease;
}
.search-dropdown-results.active { display: block; }
.search-dropdown-item {
  padding: 10px 16px;display: flex;align-items: center;gap: 10px;
  cursor: pointer;font-size: 0.92rem;
  transition: background 0.1s ease;
  border-bottom:1px solid rgba(50,25,95,0.4);
}
.search-dropdown-item:last-child{border-bottom:none}
.search-dropdown-item:hover {
  background: linear-gradient(90deg, rgba(255,45,149,0.15) 0%, rgba(168,85,247,0.1) 100%);
  color: var(--gold);
}

.ov-grid-side{display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:20px;margin-top:16px}
@media (max-width:1200px) and (pointer:coarse){.ov-grid-side{grid-template-columns:1fr}}
.ov-column{
  background: linear-gradient(145deg, rgba(25,14,52,0.95) 0%, rgba(10,5,22,0.98) 100%);
  border:1px solid rgba(94,58,168,0.3);
  border-radius:var(--r-lg);padding:16px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.03);
}
.ov-col-title{
  font-family:var(--display);font-weight:800;font-size:1.05rem;
  background:linear-gradient(135deg, rgba(255,45,149,0.1) 0%, rgba(168,85,247,0.05) 100%);
  border:1px solid rgba(168,85,247,0.2);border-radius:12px;padding:10px;
  text-align:center;margin-bottom:16px;color:var(--ink);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.05);
}
.ov-row-item{display:flex;align-items:center;gap:12px;margin-bottom:6px;}
.ov-pts{display:flex;gap:3px;flex-shrink:0;}
.ov-pt{
  width:30px;height:30px;display:grid;place-items:center;
  font-family:var(--number-font);font-size:0.95rem;
  border-radius:8px;background: rgba(5,3,15,0.6);
  border:1px solid rgba(94,58,168,0.2);
  letter-spacing:0.02em;
  box-shadow: inset 0 2px 4px rgba(0,0,0,0.4);
}
.ov-pill {
  background: linear-gradient(90deg, rgba(34,19,66,0.8) 0%, rgba(22,13,46,0.9) 100%) !important;
  border: 1px solid rgba(94,58,168,0.3) !important;
}
.ov-pt.none{color:var(--muted);opacity:0.4}
.ov-pill{
  flex:1;height:30px;border-radius:8px;
  background:var(--panel2-solid);border:1px solid var(--line);
  color:var(--ink);display:flex;align-items:center;
  padding:0 9px;font:700 0.75rem var(--display);
  overflow:hidden;min-width:0;gap:6px;max-width:340px;
}
.ov-pill .song-info{display:flex;align-items:center;gap:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;width:100%;min-width:0}
.ov-pill .song-info span{overflow:hidden;text-overflow:ellipsis;font-size:0.68rem;font-weight:500;color:var(--muted);font-family:var(--body)}
.ov-pill .song-info b{font-size:0.72rem;color:var(--ink);font-weight:700;font-family:var(--display)}
.ov-pill.out{opacity:1;filter:grayscale(0.7)}
.ov-pill .flag{width:16px;height:11px;object-fit:cover;border-radius:2px;flex-shrink:0;}
.ov-place{width:32px;text-align:center;font-weight:800;color:var(--gold);font-size:0.82rem;font-family:var(--display);flex-shrink:0;}

` + BASE_CSS_B;

// ============================================================
// STYLE INJECTION — fügt CSS beim ersten Render ins <head> ein
// ============================================================
function injectStyles() {
  const old = document.getElementById('esc-global-styles');
  if (old) old.remove();
  const style = document.createElement('style');
  style.id = 'esc-global-styles';
  style.textContent = GLOBAL_STYLES;
  document.head.appendChild(style);
}
injectStyles();
injectBattleStyles();




 


















// Ø-Kreis: Ring füllt sich bis Ø 10 (voll); darüber (nur durch eine 12) kommt ein äußerer lila Ring
const AVG_STOPS = ["#e0233c", "#e0233c", "#ec5a4a", "#f28d80", "#f8bfb5", "#f5f5f5", "#d0ebdc", "#a4dcb6", "#62c68a", "#1aa85e", "#ffd166", "#ffd166", "#a855f7"];
const avgRingInfo = (avg) => {
  const hx = (h) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16));
  const av = Math.max(1, Math.min(12, avg));
  const lo = Math.floor(av), hi = Math.min(12, lo + 1), tt = av - lo;
  const c1 = hx(AVG_STOPS[lo]), c2 = hx(AVG_STOPS[hi]);
  const rgb = c1.map((v, k) => Math.round(v + (c2[k] - v) * tt)).join(",");
  return { rgb, deg: Math.round(Math.min(avg / 10, 1) * 360), over: avg > 10 ? Math.round(Math.min((avg - 10) / 2, 1) * 360) : 0 };
};
const AvgRing = ({ avg }) => {
  if (avg == null) {
    return (
      <div className="avg avg-ring" title="Noch kein Durchschnitt">
        <div style={{ width: 40, height: 40, borderRadius: "50%", boxSizing: "border-box", border: "2px dashed rgba(148,94,255,0.28)", display: "grid", placeItems: "center", color: "var(--muted-dim)", fontFamily: "var(--number-font)", fontSize: "0.95rem" }}>–</div>
      </div>
    );
  }
  const t = fmtAvg(avg);
  const { rgb, deg, over } = avgRingInfo(avg);
  const ring = (
    <div style={{ width: 40, height: 40, borderRadius: "50%", padding: 3, boxSizing: "border-box", flexShrink: 0, "--hc-deg": deg + "deg", background: `conic-gradient(from 0deg, rgb(${rgb}) 0deg var(--hc-deg), rgba(255,255,255,0.12) var(--hc-deg) 360deg)`, animation: "hcRing 1.1s cubic-bezier(.3,.8,.3,1) .15s backwards", boxShadow: `0 0 12px rgba(${rgb},0.35), 0 3px 8px rgba(0,0,0,0.5)` }}>
      <div style={{ width: "100%", height: "100%", borderRadius: "50%", display: "grid", placeItems: "center", background: "radial-gradient(circle at 50% 28%, #34205f 0%, #0c061c 80%)", boxShadow: "inset 0 2px 6px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.1)" }}>
        <span style={{ fontFamily: "var(--number-font)", fontSize: t.length >= 4 ? "0.74rem" : "1.02rem", lineHeight: 1, color: `rgb(${rgb})`, textShadow: `0 0 8px rgba(${rgb},0.5), 0 1px 3px rgba(0,0,0,0.7)` }}>{t}</span>
      </div>
    </div>
  );
  return (
    <div className="avg avg-ring" title={"Ø " + avg.toFixed(2)}>
      {over > 0 ? (
        <div style={{ width: 46, height: 46, borderRadius: "50%", padding: 3, boxSizing: "border-box", "--hc-deg": over + "deg", background: "conic-gradient(from 0deg, #c084fc 0deg var(--hc-deg), rgba(255,255,255,0.1) var(--hc-deg) 360deg)", animation: "hcRing 1.1s cubic-bezier(.3,.8,.3,1) .15s backwards", boxShadow: "0 0 14px rgba(168,85,247,0.55)" }}>{ring}</div>
      ) : ring}
    </div>
  );
};

export default function App() {
  // ============================================================
  // STATE
  // ============================================================
  // Cache-Buster für CSS (zwingt den Browser, die neuesten Styles zu laden)
  useEffect(() => {
    const s = document.getElementById("battle-table-css");
    if (s) s.remove();
    const style = document.createElement("style");
    style.id = "battle-table-css-" + Date.now();
    style.textContent = BATTLE_TABLE_CSS;
    document.head.appendChild(style);
  }, []);

  const [S, setS] = useState(loadState);
  const [me, setMe] = useState(() => localStorage.getItem(MEKEY) || null); // null = kein Login
  const [isRealAdmin, setIsRealAdmin] = useState(false); // Wird erst nach Login gesetzt
  const [adminViewOff, setAdminViewOff] = useState(() => localStorage.getItem("esc-admin-view-off") === "true");
  
  // WICHTIG: isAdmin ist nur true, wenn man wirklich eingeloggt ist (currentUser vorhanden)
  const [currentUser, setCurrentUser] = useState(null);
  const isAdmin = !!currentUser && isRealAdmin && !adminViewOff;
  const [liveDirection, setLiveDirection] = useState(1); // 1 = vorwärts (▶), -1 = rückwärts (◀)
  const [ui, setUi] = useState({
    view: "home", yearId: null, tab: "sf1", subTab: "points", sortMode: "order",
    ovSubTab: "semis", sbShow: "final", sbSort: "ratings", editMode: false,
    q: "", libYear: "", compareCc: null, enter: false
  });
  const [dialog, setDialog] = useState({ open: false, mode: null, payload: null });
  const [toasts, setToasts] = useState([]);
  // Wird true, sobald die Seite (egal in welchem Container) etwas runtergescrollt ist -> angepinnte Jahres-Leiste
  const [mapGeo, setMapGeo] = useState(MAP_GEO);
  const [mapErr, setMapErr] = useState(false);
  useEffect(() => {
    if (ui.view !== "map" || mapGeo) return;
    let alive = true;
    loadMapGeo().then((g) => { if (!alive) return; if (g) { setMapErr(false); setMapGeo(g); } else setMapErr(true); });
    return () => { alive = false; };
  }, [ui.view, mapGeo]);
  // Gold-Edition: nur im Live-Modus beim Grand Final
  const goldEdition = false; // Gold-Edition deaktiviert
  useEffect(() => {
    document.body.classList.toggle("gold-edition", goldEdition);
    return () => { document.body.classList.remove("gold-edition"); };
  }, [goldEdition]);
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    let ticking = false;
    const run = () => {
      ticking = false;
      const b = document.querySelector(".year-host-bubble");
      setIsScrolled(!!b && b.getBoundingClientRect().bottom < 12);
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(run);
    };
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("resize", onScroll);
    const t = requestAnimationFrame(onScroll);
    return () => {
      cancelAnimationFrame(t);
      window.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", onScroll);
    };
  }, [ui.yearId, ui.view, ui.tab]);
    
  const [onlineUsers, setOnlineUsers] = useState({});
  // autoHardReset wird aus S (Firebase) gelesen, nicht aus localStorage
  const autoHardReset = !!S.autoHardReset;

  // ============================================================
  // REFS
  // ============================================================
  const lastFlatRef = useRef({});
  const dbRefRef = useRef(null);
  const initializedRef = useRef(false);
  const appRef = useRef(null);
  const dialogRef = useRef(null);
  const prevRatingsRef = useRef(S.ratings);
  const prevPredRef = useRef(S.pred);
  const pendingConfirmRef = useRef(null);
  // Live-Modus Tastatur: wird pro Render von renderLiveMode gesetzt (sonst null)
  const liveKeyRef = useRef(null);
  liveKeyRef.current = null;
  useEffect(() => {
    const onKey = (ev) => {
      if (!liveKeyRef.current) return;
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      const t = ev.target;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
      liveKeyRef.current(ev);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // ============================================================
  // DERIVED HELPERS
  // ============================================================
  const yearObj = useCallback((id) => S.years.find((y) => y.id === id) || null, [S.years]);
  // ============================================================
  // URL-Routing: #/2026, #/2026/final, #/2026_asia/sf1, #/library, #/stats, #/map
  // ============================================================
  const [routeReady, setRouteReady] = useState(false);
  const routeYearsRef = useRef([]);
  routeYearsRef.current = S.years;
  useEffect(() => {
    const TABS = ["sf1", "sf2", "final", "overview", "battle", "sb", "stats"];
    const parse = () => {
      const p = window.location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map((x) => { try { return decodeURIComponent(x); } catch (e) { return x; } });
      if (!p.length) return { view: "home" };
      if (["library", "stats", "map"].includes(p[0])) return { view: p[0] };
      return { view: "year", yearId: /_/.test(p[0]) ? p[0] : p[0] + "_main", tab: TABS.includes(p[1]) ? p[1] : null };
    };
    const apply = (r) => {
      const y = r.view === "year" ? routeYearsRef.current.find((x) => x.id === r.yearId) : null;
      if (r.view === "year" && !y) return false;
      setUi((u) => {
        if (r.view !== "year") return (u.view === r.view && !u.yearId) || (u.view === r.view && r.view !== "home") ? u : { ...u, view: r.view, yearId: null, enter: false };
        const tab = r.tab || (y.shows.sf1 ? "sf1" : y.shows.sf2 ? "sf2" : y.shows.final ? "final" : "overview");
        if (u.view === "year" && u.yearId === r.yearId) return u.tab === tab ? u : { ...u, tab };
        return { ...u, view: "year", yearId: r.yearId, tab, subTab: "points", sortMode: "order", ovSubTab: "semis", enter: false };
      });
      return true;
    };
    let pending = parse();
    const tryInit = () => {
      if (!pending) return;
      if (apply(pending)) { pending = null; setRouteReady(true); }
    };
    tryInit();
    const t = setTimeout(() => { pending = null; setRouteReady(true); }, 5000);
    const iv = setInterval(() => { if (!pending) clearInterval(iv); else tryInit(); }, 300);
    const onPop = () => { pending = null; setRouteReady(true); apply(parse()); };
    window.addEventListener("popstate", onPop);
    return () => { clearTimeout(t); clearInterval(iv); window.removeEventListener("popstate", onPop); };
  }, []);
  useEffect(() => {
    if (!routeReady) return;
    let h = "#/";
    if (ui.view === "year" && ui.yearId) h = "#/" + ui.yearId.replace(/_main$/, "") + (ui.tab ? "/" + ui.tab : "");
    else if (["library", "stats", "map"].includes(ui.view)) h = "#/" + ui.view;
    const cur = window.location.hash;
    if (cur === h || (h === "#/" && !cur)) return;
    try {
      const url = window.location.pathname + window.location.search + h;
      if (cur && h.startsWith(cur + "/")) window.history.replaceState(null, "", url);
      else window.history.pushState(null, "", url);
    } catch (e) {}
  }, [routeReady, ui.view, ui.yearId, ui.tab]);

  const songById = useCallback((id) => S.songs.find((s) => s.id === id) || null, [S.songs]);
  const jname = useCallback((id) => {
    const j = S.jury.find((x) => x.id === id);
    return j ? j.name : id;
  }, [S.jury]);
  const findEntry = useCallback((id) => {
    for (const y of S.years) {
      for (const sh in y.shows) {
        const found = y.shows[sh].find((e) => e.id === id);
        if (found) return found;
      }
    }
    return null;
  }, [S.years]);
  const getRatings = useCallback((e) => {
    if (!e) return {};
    if (e.songId && S.ratings[e.songId]) return S.ratings[e.songId];
    if (S.ratings[e.id]) return S.ratings[e.id];
    return {};
  }, [S.ratings]);
  const getQualPred = useCallback((e) => {
    if (!e) return {};
    const base = S.qualPred[e.id] || {};
    // Ab 2027: Halbfinal-Tipps sind Platz-Tipps. Platz 11 oder schlechter = automatisch NQ
    for (const yy of S.years) {
      if (+yy.year < 2027) continue;
      const inSemi = (yy.shows.sf1 && yy.shows.sf1.some((x) => x.id === e.id)) || (yy.shows.sf2 && yy.shows.sf2.some((x) => x.id === e.id));
      if (!inSemi) continue;
      const pr = S.pred[e.id];
      if (!pr) return base;
      const out = { ...base };
      for (const jid in pr) if (pr[jid] > 0) out[jid] = pr[jid] <= 10;
      return out;
    }
    return base;
  }, [S.qualPred, S.years, S.pred]);

  // Boykott-Status eines Songs (songId-basiert, damit's songweit gilt)
  const isBoycotted = useCallback((songId) => {
    if (!songId) return false;
    return !!(S.boycotted && S.boycotted[songId]);
  }, [S.boycotted]);

  // ============================================================
  // TOASTS
  // ============================================================
  const showToast = useCallback((msg, type) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, msg, type: type || "" }]);
    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, 2600);
  }, []);

  // ============================================================
  // DIALOG CONTROL
  // ============================================================
  const openDialog = useCallback((mode, payload = {}) => {
    setDialog({ open: true, mode, payload });
  }, []);
  const closeDialog = useCallback(() => {
    setDialog({ open: false, mode: null, payload: null });
  }, []);

  // Sync dialog.open with native <dialog>
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    
    if (dialog.open && !d.open) {
      // Scroll-Position speichern, bevor das Dialog geöffnet wird
      const scrollY = window.scrollY;
      
      try { 
        d.showModal(); 
      } catch (e) {}
      
      // Nach dem Öffnen die Scroll-Position wiederherstellen
      requestAnimationFrame(() => {
        window.scrollTo({ top: scrollY, left: 0, behavior: "instant" });
      });
      
      // Body-Scroll blockieren, während Dialog offen ist
      document.body.style.overflow = "hidden";
    }
    
    if (!dialog.open && d.open) {
      try { d.close(); } catch (e) {}
      
      // Body-Scroll wieder freigeben
      document.body.style.overflow = "";
    }
  }, [dialog.open]);

  // ============================================================
  // SAVE + PUSH TO FIREBASE
  // ============================================================
  const push = useCallback((nextState) => {
    const dbRef = dbRefRef.current;
    if (!dbRef) return;
    const cur = flat(toTree(nextState));
    const patch = {};
    for (const k in cur) if (cur[k] !== lastFlatRef.current[k]) patch[k] = cur[k];
    for (const k in lastFlatRef.current) if (!(k in cur)) patch[k] = null;
    if (!Object.keys(patch).length) return;
    lastFlatRef.current = cur;
    window.__isPushing = true;
    dbRef.update(patch)
      .catch((err) => console.warn("Firebase push error:", err))
      .finally(() => {
        setTimeout(() => { window.__isPushing = false; }, 500);
      });
  }, []);

  const pushLeaf = useCallback((path, value) => {
    const dbRef = dbRefRef.current;
    if (!dbRef) return;
    if (value === null || value === undefined) {
      dbRef.child(path).remove().catch(() => {});
      delete lastFlatRef.current[path];
    } else {
      dbRef.child(path).set(value).catch(() => {});
      lastFlatRef.current[path] = value;
    }
  }, []);

  const save = useCallback((nextState) => {
    // Ohne Login nichts speichern
    if (!currentUser) return;
    try { localStorage.setItem(KEY, JSON.stringify(nextState)); } catch (e) {}
    push(nextState);
  }, [push, currentUser]);

  const updateS = useCallback((updater) => {
    // Ohne Login darf nichts geändert werden
    if (!currentUser) {
      showToast("Bitte einloggen, um Änderungen vorzunehmen!", "error");
      return;
    }
    setS((prev) => {
      const next = typeof updater === "function" ? updater(prev) : { ...prev, ...updater };
      save(next);
      return next;
    });
  }, [save, currentUser, showToast]);

  // ============================================================
  // PULL FROM FIREBASE
  // ============================================================
  // Sammelt eingehende Firebase-Änderungen und wendet sie in einem Micro-Batch an
  const pendingChangesRef = useRef({});
  const debounceTimerRef = useRef(null);

  const handleLeafChange = useCallback((path, snap, removed) => {
    const key = snap.key;
    const val = removed ? null : snap.val();

    const targetName = path === "ratings" ? "ratings" : path === "pred" ? "pred" : path === "qualPred" ? "qualPred" : null;
    if (!targetName) return;

    // Wenn wir selbst gerade schreiben, ignorieren wir das Echo
    if (window.__isPushing) return;

    if (!pendingChangesRef.current[targetName]) pendingChangesRef.current[targetName] = {};
    pendingChangesRef.current[targetName][key] = { val, removed };

    // 30ms Debounce = für das Auge sofort, aber bündelt Lastspitzen
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    debounceTimerRef.current = setTimeout(() => {
      const changes = pendingChangesRef.current;
      pendingChangesRef.current = {};

      setS((prev) => {
        let next = prev;
        let changed = false;

        for (const targetName in changes) {
          const currentTarget = prev[targetName] || {};
          const target = { ...currentTarget };
          let targetChanged = false;

          for (const key in changes[targetName]) {
            const { val, removed } = changes[targetName][key];
            const currentKeyVal = target[key];

            // Kein Unterschied? → überspringen
            if (removed && currentKeyVal === undefined) continue;
            if (!removed && (val === null || val === undefined) && currentKeyVal === undefined) continue;
            if (!removed && val && typeof val === "object" && currentKeyVal) {
              let objChanged = false;
              for (const k in val) {
                if (currentKeyVal[k] !== val[k]) { objChanged = true; break; }
              }
              if (!objChanged) continue;
            }
            if (!removed && typeof val !== "object" && currentKeyVal === val) continue;

            if (removed || val === null || val === undefined) {
              delete target[key];
            } else if (typeof val === "object") {
              target[key] = Object.assign({}, currentKeyVal || {}, val);
            } else {
              target[key] = val;
            }
            targetChanged = true;
          }

          if (targetChanged) {
            if (!changed) { next = { ...prev }; changed = true; }
            next[targetName] = target;
          }
        }

        if (!changed) return prev;
        try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) {}
        return next;
      });
    }, 30); // <-- 30ms: fühlt sich sofort an, bündelt trotzdem
  }, []);

  // Cleanup: Timer bei Unmount aufräumen
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, []);

  const pullFromFirebase = useCallback((first) => {
    if (!window.firebase) return;
    if (dbRefRef.current) return;
    const dbRef = window.firebase.database().ref();
    dbRefRef.current = dbRef;

    dbRef.once("value").then((snapshot) => {
      const t = snapshot.val();
      if (!t) {
        if (first === true) {
          const initial = fresh();
          lastFlatRef.current = flat(toTree(initial));
          dbRef.update(lastFlatRef.current).catch(() => {});
        }
        return;
      }
      const f = flat(t);
      const parsed = fromTree(t);
      setS(parsed);
      lastFlatRef.current = f;
      try { localStorage.setItem(KEY, JSON.stringify(parsed)); } catch (e) {}
    }).catch((err) => {
      console.warn("Firebase pull Fehler:", err);
    });

    ["ratings", "pred", "qualPred"].forEach((path) => {
      dbRef.child(path).on("child_added", (snap) => handleLeafChange(path, snap, false));
      dbRef.child(path).on("child_changed", (snap) => handleLeafChange(path, snap, false));
      dbRef.child(path).on("child_removed", (snap) => handleLeafChange(path, snap, true));
    });

    // Live-Sync für years (enthält place, customNo, dq, autoFinal etc.)
    dbRef.child("years").on("value", (snap) => {
      if (window.__isPushing) return;
      const t = snap.val();
      if (!t) return;
      setS((prev) => {
        // Aus dem Firebase-Tree die Jahre rekonstruieren
        const newYears = [];
        for (const id in t) {
          const o = t[id];
          const shows = {};
          if (o.shows) {
            for (const sh in o.shows) {
              const shObj = o.shows[sh] || {};
              const arr = [];
              for (const eid in shObj) {
                const e = shObj[eid];
                arr.push({ id: eid, songId: e.songId, place: e.place, customNo: e.n, dq: e.dq, autoFinal: e.autoFinal });
              }
              sortShowsList(arr);
              shows[sh] = arr;
            }
          }
          newYears.push({
            id,
            year: +o.year || +id.split("_")[0],
            suffix: o.suffix || "",
            city: o.city,
            hostCc: o.hostCc,
            venue: o.venue,
            capacity: o.capacity,
            splitAfter: o.splitAfter,
            showDates: o.showDates || {},
            bgImage: o.bgImage,
            shows,
          });
        }
        newYears.sort((a, b) => b.year - a.year || b.id.localeCompare(a.id));

        if (JSON.stringify(prev.years) === JSON.stringify(newYears)) return prev;
        const next = { ...prev, years: newYears };
        try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) {}
        return next;
      });
    });

    dbRef.child("liveState").on("value", (snap) => {
      const newVal = snap.val() || {};
      setS((prev) => {
        // Nur bei tatsächlicher Änderung neu rendern
        const prevStr = JSON.stringify(prev.liveState);
        const newStr = JSON.stringify(newVal);
        if (prevStr === newStr) return prev;
        const next = { ...prev, liveState: newVal };
        try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) {}
        return next;
      });
    });
    dbRef.child("battleHidden").on("value", (snap) => {
      const newVal = !!snap.val();
      setS((prev) => {
        if (prev.battleHidden === newVal) return prev;
        const next = { ...prev, battleHidden: newVal };
        try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) {}
        return next;
      });
    });
    dbRef.child("autoHardReset").on("value", (snap) => {
      const newVal = !!snap.val();
      setS((prev) => {
        if (prev.autoHardReset === newVal) return prev;
        const next = { ...prev, autoHardReset: newVal };
        try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) {}
        return next;
      });
    });
    dbRef.child("livePredictionMode").on("value", (snap) => {
      const newVal = !!snap.val();
      setS((prev) => {
        if (prev.livePredictionMode === newVal) return prev;
        const next = { ...prev, livePredictionMode: newVal };
        try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) {}
        return next;
      });
    });
    dbRef.child("boycotted").on("value", (snap) => {
      const newVal = snap.val() || {};
      setS((prev) => {
        const prevStr = JSON.stringify(prev.boycotted || {});
        const newStr = JSON.stringify(newVal);
        if (prevStr === newStr) return prev;
        const next = { ...prev, boycotted: newVal };
        try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) {}
        return next;
      });
    });
  }, [handleLeafChange]);

  // ============================================================
  // FIREBASE INIT (einmal)
  // ============================================================
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    if (!window.firebase) {
      console.warn("Firebase SDK not loaded yet");
      return;
    }

    try {
      if (!window.firebase.apps.length) window.firebase.initializeApp(firebaseConfig);
      window.firebase.auth().onAuthStateChanged((user) => {
        if (user) {
          const email = (user.email || "").toLowerCase();
          if (ALLOWED_USERS.hasOwnProperty(email)) {
            setCurrentUser(user);
            const userInfo = ALLOWED_USERS[email];
            const newMe = userInfo.id;
            const newIsAdmin = !!userInfo.isAdmin;
            setMe(newMe);
            setIsRealAdmin(newIsAdmin);
            localStorage.setItem(MEKEY, newMe);
            localStorage.setItem("esc-is-admin", newIsAdmin ? "true" : "false");
            localStorage.setItem("esc-joined", "true");
            pullFromFirebase(true);
            
          } else {
            window.firebase.auth().signOut().then(() => {
              setCurrentUser(null);
              openDialog("alert", {
                title: "Zugriff verweigert",
                text: "Das Google-Konto (" + email + ") ist nicht freigeschaltet!"
              });
            });
            return;
          }
        } else {
          setCurrentUser(null);
        }
      });
    } catch (err) {
      console.warn("Firebase Init Fehler:", err);
    }
    // eslint-disable-next-line
  }, []);

  // ============================================================
  // AUTH ACTIONS
  // ============================================================
  const loginGoogle = useCallback(() => {
    if (!window.firebase) return;
    const provider = new window.firebase.auth.GoogleAuthProvider();
    window.firebase.auth().signInWithPopup(provider).then((result) => {
      const email = (result.user.email || "").toLowerCase();
      if (!ALLOWED_USERS.hasOwnProperty(email)) {
        window.firebase.auth().signOut();
        openDialog("alert", { title: "Zugriff verweigert", text: "Das Konto " + email + " ist nicht in der Whitelist." });
      } else {
        showToast("Willkommen, " + (result.user.displayName || email) + "!", "success");
      }
    }).catch((error) => {
      openDialog("alert", { title: "Login Fehler", text: error.message });
    });
  }, [openDialog, showToast]);

  const logoutGoogle = useCallback(() => {
    if (!window.firebase) return;
    window.firebase.auth().signOut().then(() => {
      setCurrentUser(null);
    });
  }, []);

  // ============================================================
  // UI HELPERS
  // ============================================================
  const initials = useCallback(() => {
    const first = S.jury.map((j) => (j.name.trim()[0] || "?").toUpperCase());
    return first.map((c, i) => {
      const count = first.filter((x) => x === c).length;
      return count > 1 ? c + (i + 1) : c;
    });
  }, [S.jury]);

  const isLiveActive = useCallback(() => {
    if (!ui.yearId || !ui.tab) return false;
    const st = S.liveState[ui.yearId];
    return st && st.activeTab === ui.tab;
  }, [ui.yearId, ui.tab, S.liveState]);

  const getLiveIndex = useCallback(() => {
    if (!ui.yearId) return 0;
    const st = S.liveState[ui.yearId];
    return (st && st.index !== undefined) ? st.index : 0;
  }, [ui.yearId, S.liveState]);

  // ============================================================
  // ENTER ANIMATION
  // ============================================================
  useEffect(() => {
    if (!ui.enter || !appRef.current) return;
    const el = appRef.current;
    el.classList.remove("enter");
    void el.offsetWidth;
    el.classList.add("enter");
    setUi((u) => ({ ...u, enter: false }));
  }, [ui.enter]);

  // ============================================================
  // FLASH-ANIMATION (bei Änderung von ratings/pred)
  // ============================================================
  useEffect(() => {
    const prevR = prevRatingsRef.current, prevP = prevPredRef.current;
    const changed = [];

    for (const songId in S.ratings) {
      for (const juryId in S.ratings[songId]) {
        if (!prevR[songId] || prevR[songId][juryId] !== S.ratings[songId][juryId]) {
          changed.push("rating_" + songId + "_" + juryId);
        }
      }
    }
    for (const entryId in S.pred) {
      for (const juryId in S.pred[entryId]) {
        if (!prevP[entryId] || prevP[entryId][juryId] !== S.pred[entryId][juryId]) {
          changed.push("pred_" + entryId + "_" + juryId);
        }
      }
    }

    prevRatingsRef.current = S.ratings;
    prevPredRef.current = S.pred;

    if (!changed.length) return;
    const targets = new Set(changed);
    // Debounce: Wenn schnell hintereinander, nur einmal triggern
    if (window.__flashTimer) clearTimeout(window.__flashTimer);
    window.__flashTimer = setTimeout(() => {
      document.querySelectorAll("[data-flash-key]").forEach((el) => {
        if (targets.has(el.getAttribute("data-flash-key"))) {
          el.classList.add("flash-update");
          setTimeout(() => el.classList.remove("flash-update"), 1400);
        }
      });
      document.querySelectorAll("[data-live-flash-key]").forEach((el) => {
        if (targets.has(el.getAttribute("data-live-flash-key"))) {
          el.classList.add("live-box-flash");
          setTimeout(() => el.classList.remove("live-box-flash"), 1400);
        }
      });
    }, 100);
  }, [S.ratings, S.pred]);

  // ============================================================
  // FIRST-JOIN-WELCOME
  // ============================================================
  // 1. Willkommens-Popup entfernt – Zuordnung erfolgt automatisch via Google-Account

  // ============================================================
  // COUNTDOWN-TICKER (alle 60 Sekunden neu rendern)
  // ============================================================
  const [, setCountdownTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setCountdownTick((t) => t + 1), 60000);
    return () => clearInterval(id);
  }, []);



  // 2. Auto-Hard-Reset (Cache leeren) – reagiert live auf Firebase-Änderungen
  // DEAKTIVIERT: Wir lassen die URL sauber. Der Cache kann über den 🔄 Button geleert werden.

  // ============================================================
  // PRÄSENZ — Simpel & zuverlässig (Firebase onDisconnect)
  // ============================================================
  useEffect(() => {
    if (!window.firebase || !window.firebase.database) return;
    if (!currentUser) return;

    const myId = localStorage.getItem(MEKEY);
    if (!myId) return;

    const db = window.firebase.database();
    const presenceRef = db.ref("presence");
    const myPresenceRef = presenceRef.child(myId);
    const connectedRef = db.ref(".info/connected");

    let heartbeatInterval = null;

    // setOnline: schreibt den aktuellen Status + registriert onDisconnect NEU
    const setOnline = () => {
      myPresenceRef.onDisconnect().remove().then(() => {
        myPresenceRef.set({
          online: true,
          time: Date.now(),
          photoURL: currentUser.photoURL || null,
        }).catch(() => {});
      }).catch(() => {});
    };

    // 1) Reconnect-Handling: sobald die Verbindung (wieder) steht, registriere onDisconnect neu
    const handleConnected = (snap) => {
      if (snap.val() === true) {
        setOnline();
      }
    };
    connectedRef.on("value", handleConnected);

    // 2) Heartbeat: aktualisiert "time" alle 30s, damit Geister-Einträge erkannt werden
    heartbeatInterval = setInterval(() => {
      // Nur schreiben, wenn wir (laut Firebase) noch verbunden sind
      if (db.ref(".info/connected") && connectedRef) {
        myPresenceRef.update({ time: Date.now() }).catch(() => {});
      }
    }, 30000);

    // 3) Live-Listener mit Wert-Vergleich
    // Der Heartbeat (alle 30s pro Nutzer) ändert nur "time". Damit nicht jedes Mal die ganze App neu
    // gerendert wird, speichern wir nur die Aktiven (ohne time) und rendern nur, wenn sich wirklich etwas ändert.
    let rawPresence = {};
    const recomputePresence = () => {
      const now = Date.now();
      const next = {};
      Object.keys(rawPresence).forEach((u) => {
        const e = rawPresence[u];
        if (!e) return;
        if (e.time && (now - e.time) >= 90000) return;
        next[u] = { online: true, photoURL: e.photoURL || null };
      });
      setOnlineUsers((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
    };
    const handlePresenceUpdate = (snap) => {
      rawPresence = snap.val() || {};
      recomputePresence();
    };
    presenceRef.on("value", handlePresenceUpdate);
    const ghostIv = setInterval(recomputePresence, 20000);

    // 4) Beim Schließen sofort offline melden (falls möglich)
    const handleUnload = () => { myPresenceRef.remove().catch(() => {}); };
    window.addEventListener("beforeunload", handleUnload);
    window.addEventListener("pagehide", handleUnload);

    // 5) Tab-Wechsel: sobald der Tab wieder sichtbar wird, Presence „auffrischen"
    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        setOnline();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      connectedRef.off("value", handleConnected);
      presenceRef.off("value", handlePresenceUpdate);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("beforeunload", handleUnload);
      window.removeEventListener("pagehide", handleUnload);
      if (heartbeatInterval) clearInterval(heartbeatInterval);
      clearInterval(ghostIv);
      myPresenceRef.remove().catch(() => {});
    };
  }, [currentUser]);

  // ============================================================
  // ACTION HANDLER (dein `A` aus Original)
  // ============================================================
  const A = {};

  // ============================================================
  // ACTION-HANDLERS (alle Aktionen aus Original `A`)
  // ============================================================

  // A_selectWho entfernt — Nutzer werden automatisch via Google-Account zugewiesen.

  const A_toggleEditMode = () => setUi((u) => ({ ...u, editMode: !u.editMode }));

  const A_toggleBattleHidden = () => {
    if (!currentUser) { showToast("Bitte einloggen!", "error"); return; }
    updateS((prev) => ({ ...prev, battleHidden: !prev.battleHidden }));
  };

  const A_toggleLiveMode = () => {
    if (!ui.yearId) return;
    const y = yearObj(ui.yearId);
    if (!y.shows[ui.tab]) { showToast("Live-Modus geht nur in einer Show!", "error"); return; }
    updateS((prev) => {
      const next = { ...prev, liveState: { ...prev.liveState } };
      const cur = next.liveState[ui.yearId] || { activeTab: null, index: 0 };
      
      if (cur.activeTab === ui.tab) {
        next.liveState[ui.yearId] = { ...cur, activeTab: null };
      } else {
        // NEU: Beim Starten des Live-Modus immer den Prediction-Modus ausschalten
        next.livePredictionMode = false; 
        next.liveState[ui.yearId] = { ...cur, activeTab: ui.tab, index: 0 };
      }
      return next;
    });
  };

  const A_setLiveIndex = (idxVal) => {
    if (!ui.yearId) return;
    const cur = getLiveIndex();
    setLiveDirection(idxVal > cur ? 1 : -1); // Klick in der Queue → Richtung je nach Ziel
    updateS((prev) => {
      const next = { ...prev, liveState: { ...prev.liveState } };
      next.liveState[ui.yearId] = { ...(next.liveState[ui.yearId] || { activeTab: ui.tab }), index: parseInt(idxVal) || 0 };
      return next;
    });
  };

  const A_nextLive = () => {
    if (!ui.yearId) return;
    const y = yearObj(ui.yearId), l = y.shows[ui.tab] || [];
    if (!l.length) return;
    setLiveDirection(1); // vorwärts → neuer Song fliegt von rechts rein
    const cur = getLiveIndex(), nextIdx = (cur + 1) % l.length;
    updateS((prev) => {
      const next = { ...prev, liveState: { ...prev.liveState } };
      next.liveState[ui.yearId] = { ...(next.liveState[ui.yearId] || { activeTab: ui.tab }), index: nextIdx };
      return next;
    });
  };

  const A_prevLive = () => {
    if (!ui.yearId) return;
    const y = yearObj(ui.yearId), l = y.shows[ui.tab] || [];
    if (!l.length) return;
    setLiveDirection(-1); // rückwärts → neuer Song fliegt von links rein
    const cur = getLiveIndex(), prevIdx = (cur - 1 + l.length) % l.length;
    updateS((prev) => {
      const next = { ...prev, liveState: { ...prev.liveState } };
      next.liveState[ui.yearId] = { ...(next.liveState[ui.yearId] || { activeTab: ui.tab }), index: prevIdx };
      return next;
    });
  };

  const A_toggleQual = (eId, jurId) => {
    updateS((prev) => {
      const next = { ...prev, qualPred: { ...prev.qualPred } };
      next.qualPred[eId] = { ...(next.qualPred[eId] || {}) };
      if (next.qualPred[eId][jurId] === undefined) next.qualPred[eId][jurId] = false;
      else delete next.qualPred[eId][jurId];
      return next;
    });
  };

  const A_home = () => setUi((u) => ({ ...u, yearId: null, view: "home", enter: true }));

  const A_openYear = (id) => {
    const y = yearObj(id);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    setUi((u) => ({
      ...u,
      yearId: id, view: "year",
      tab: y && y.shows.sf1 ? "sf1" : (y && y.shows.sf2 ? "sf2" : (y && y.shows.final ? "final" : "overview")),
      subTab: "points", sortMode: "order", ovSubTab: "semis", editMode: false, enter: true
    }));
  };

  const A_openLibraryView = () => setUi((u) => ({ ...u, view: "library", enter: true }));
  const A_openStats = () => setUi((u) => ({ ...u, view: "stats", enter: true }));
  const A_openMap = () => setUi((u) => ({ ...u, view: "map", enter: true }));

  const A_delSongMain = (id) => {
    openDialog("confirm", {
      title: "Delete Song",
      text: "Delete from library?",
      onYes: () => {
        updateS((prev) => ({ ...prev, songs: prev.songs.filter((x) => x.id !== id) }));
      }
    });
  };

  const A_tab = (tab) => setUi((u) => ({
    ...u, tab, subTab: "points", sortMode: "order", ovSubTab: "semis", editMode: false, enter: false
  }));

  const A_delYear = () => {
    const y = yearObj(ui.yearId);
    openDialog("confirm", {
      title: "Contest löschen",
      text: "Willst du diesen kompletten Contest löschen?",
      onYes: () => {
        updateS((prev) => ({ ...prev, years: prev.years.filter((x) => x !== y) }));
        setUi((u) => ({ ...u, yearId: null, view: "home", enter: true }));
      }
    });
  };

  const A_addShow = (sh) => {
    const y = yearObj(ui.yearId);
    if (y && !y.shows[sh]) {
      updateS((prev) => ({
        ...prev,
        years: prev.years.map((yy) => {
          if (yy.id !== ui.yearId) return yy;
          const count = DEF_N[sh] || 25;
          const arr = [];
          for (let i = 1; i <= count; i++) arr.push({ id: yy.id + "-" + sh + "-" + i });
          return { ...yy, shows: { ...yy.shows, [sh]: arr } };
        })
      }));
    }
  };

  const A_removeShow = (sh) => {
    openDialog("confirm", {
      title: "Show entfernen",
      text: "Möchtest du " + SHOWS[sh] + " wirklich entfernen? Alle Tipps und Einträge gehen verloren.",
      onYes: () => {
        updateS((prev) => ({
          ...prev,
          years: prev.years.map((yy) => {
            if (yy.id !== ui.yearId) return yy;
            const shows = { ...yy.shows };
            delete shows[sh];
            return { ...yy, shows };
          })
        }));
        setUi((u) => {
          const y = yearObj(ui.yearId);
          if (!y) return u;
          const newTab = u.tab === sh
            ? (y.shows.sf1 ? "sf1" : y.shows.sf2 ? "sf2" : y.shows.final ? "final" : "overview")
            : u.tab;
          const newSbShow = u.sbShow === sh
            ? (y.shows.final ? "final" : Object.keys(y.shows).filter((k) => k !== sh)[0])
            : u.sbShow;
          return { ...u, tab: newTab, sbShow: newSbShow };
        });
      }
    });
  };

  const A_moveUp = (sh, pos) => {
    pos = +pos;
    if (pos <= 0) return;
    updateS((prev) => ({
      ...prev,
      years: prev.years.map((yy) => {
        if (yy.id !== ui.yearId) return yy;
        const list = [...(yy.shows[sh] || [])];
        const tmp = list[pos]; list[pos] = list[pos - 1]; list[pos - 1] = tmp;
        return { ...yy, shows: { ...yy.shows, [sh]: list } };
      })
    }));
  };

  const A_moveDown = (sh, pos) => {
    pos = +pos;
    const y = yearObj(ui.yearId), l = y.shows[sh] || [];
    if (pos >= l.length - 1) return;
    updateS((prev) => ({
      ...prev,
      years: prev.years.map((yy) => {
        if (yy.id !== ui.yearId) return yy;
        const list = [...(yy.shows[sh] || [])];
        const tmp = list[pos]; list[pos] = list[pos + 1]; list[pos + 1] = tmp;
        return { ...yy, shows: { ...yy.shows, [sh]: list } };
      })
    }));
  };

  const A_addSlot = (sh) => {
    updateS((prev) => ({
      ...prev,
      years: prev.years.map((yy) => {
        if (yy.id !== ui.yearId) return yy;
        const list = [...(yy.shows[sh] || [])];
        list.push({ id: yy.id + "-" + sh + "-" + (list.length + 1) });
        return { ...yy, shows: { ...yy.shows, [sh]: list } };
      })
    }));
  };

  const A_delSlot = (sh) => {
    updateS((prev) => ({
      ...prev,
      years: prev.years.map((yy) => {
        if (yy.id !== ui.yearId) return yy;
        const list = [...(yy.shows[sh] || [])];
        if (list.length <= 0) return yy;
        list.pop();
        return { ...yy, shows: { ...yy.shows, [sh]: list } };
      })
    }));
  };

  // Wettbewerb-Typ (Eurovision / Asia / Junior) über das Suffix setzen
  const A_setYearType = (type) => {
    const suffix = typeSuffix(type);
    updateS((prev) => ({ ...prev, years: prev.years.map((yy) => (yy.id === ui.yearId ? { ...yy, suffix } : yy)) }));
  };

  // Setzt die Anzahl der Positionen je Show (hinzufügen am Ende / entfernen am Ende)
  const A_setSlotCounts = (counts) => {
    updateS((prev) => ({
      ...prev,
      years: prev.years.map((yy) => {
        if (yy.id !== ui.yearId) return yy;
        const shows = { ...yy.shows };
        for (const sh of ["sf1", "sf2", "final"]) {
          if (!shows[sh] || counts[sh] === undefined) continue;
          const target = Math.max(1, parseInt(counts[sh]) || 1);
          const list = [...shows[sh]];
          while (list.length > target) list.pop();
          while (list.length < target) {
            let n = list.length + 1;
            while (list.some((e) => e.id === yy.id + "-" + sh + "-" + n)) n++;
            list.push({ id: yy.id + "-" + sh + "-" + n });
          }
          shows[sh] = list;
        }
        return { ...yy, shows };
      })
    }));
  };

  const A_toggleDq = (eId) => {
    updateS((prev) => ({
      ...prev,
      years: prev.years.map((yy) => {
        const shows = {};
        for (const sh in yy.shows) {
          shows[sh] = yy.shows[sh].map((e) => e.id === eId ? { ...e, dq: !e.dq } : e);
        }
        return { ...yy, shows };
      })
    }));
  };

  // ============================================================
  // SAVE-HELPERS (aufgerufen aus Dialogen)
  // ============================================================

  const saveEditNo = (eId, customNo, autoFinal) => {
    updateS((prev) => ({
      ...prev,
      years: prev.years.map((yy) => {
        const shows = {};
        for (const sh in yy.shows) {
          const list = yy.shows[sh].map((e) => {
            if (e.id !== eId) return e;
            const newE = { ...e };
            if (customNo === "" || parseFloat(customNo) === idx(e.id)) delete newE.customNo;
            else newE.customNo = !isNaN(parseFloat(customNo)) ? parseFloat(customNo) : customNo;
            newE.autoFinal = autoFinal;
            if (autoFinal) delete newE.place;
            return newE;
          });
          sortShowsList(list);
          shows[sh] = list;
        }
        return { ...yy, shows };
      })
    }));
    closeDialog();
  };

  const saveSong = (data) => {
    const { artist, title, cc, year, editId, assign, boycotted } = data;
    if (!artist || !title || !cc) return;

    updateS((prev) => {
      const next = { ...prev, songs: [...prev.songs], boycotted: { ...(prev.boycotted || {}) } };
      let songId;

      if (editId) {
        const i = next.songs.findIndex((x) => x.id === editId);
        if (i !== -1) {
          next.songs[i] = { ...next.songs[i], artist, title, cc, year };
          songId = editId;
        }
      } else {
        songId = "s" + Date.now().toString(36);
        next.songs.push({ id: songId, cc, artist, title, year });
      }

      // Boykott setzen / entfernen
      if (songId) {
        if (boycotted) {
          next.boycotted[songId] = true;
          // Falls Boykott aktiviert: alle bestehenden Ratings für diesen Song löschen
          if (next.ratings[songId]) {
            next.ratings = { ...next.ratings };
            delete next.ratings[songId];
          }
        } else {
          delete next.boycotted[songId];
        }
      }

      if (assign) {
        next.years = next.years.map((yy) => {
          const shows = {};
          for (const sh in yy.shows) {
            shows[sh] = yy.shows[sh].map((e) => e.id === assign ? { ...e, songId } : e);
          }
          return { ...yy, shows };
        });
      }
      return next;
    });

    if (assign && !boycotted) {
      closeDialog();
      setTimeout(() => openDialog("rating", { eId: assign, jurId: me }), 50);
    } else {
      closeDialog();
    }
  };

  const saveNewYear = (data) => {
    const { year, suffix, city } = data;
    const yNum = parseInt(year);
    if (!yNum) return;
    const id = yNum + (suffix ? "_" + suffix.toLowerCase() : "_main");
    if (yearObj(id)) return;
    const shows = {};
    for (const sh of ["sf1", "sf2", "final"]) {
      shows[sh] = [];
      for (let i = 1; i <= DEF_N[sh]; i++) shows[sh].push({ id: id + "-" + sh + "-" + i });
    }
    updateS((prev) => {
      const next = { ...prev, years: [...prev.years, { id, year: yNum, suffix, city: city || undefined, shows }] };
      next.years.sort((a, b) => b.year - a.year);
      return next;
    });
    closeDialog();
    setUi((u) => ({ ...u, yearId: id, view: "year", tab: "sf1", subTab: "points", sortMode: "order", ovSubTab: "semis", enter: true }));
  };

  const saveCity = (city, cc) => {
    updateS((prev) => ({
      ...prev,
      years: prev.years.map((yy) => yy.id === ui.yearId ? { ...yy, city: city || undefined, hostCc: cc || undefined } : yy)
    }));
    closeDialog();
  };

  const saveShowDates = (dates) => {
    updateS((prev) => ({
      ...prev,
      years: prev.years.map((yy) => yy.id === ui.yearId ? { ...yy, showDates: dates } : yy)
    }));
    closeDialog();
  };

  // NEU: Speichert Ort UND Dates in einem einzigen Update
  const saveYearSettings = (city, cc, dates, bgImage, venue, capacity) => {
    updateS((prev) => ({
      ...prev,
      years: prev.years.map((yy) => {
        if (yy.id !== ui.yearId) return yy;
        const nextYear = { ...yy };
        // Ort
        nextYear.city = city || undefined;
        nextYear.hostCc = cc || undefined;
        // Dates
        nextYear.showDates = dates;
        // Hintergrundbild (nur der Pfad)
        nextYear.bgImage = bgImage || undefined;
        nextYear.venue = venue || undefined;
        nextYear.capacity = capacity || undefined;
        return nextYear;
      })
    }));
    closeDialog();
  };

  // Hilfsfunktion: splitAfter für alle Shows speichern
  window.__saveSplitAfter = (splitVals) => {
    updateS((prev) => ({
      ...prev,
      years: prev.years.map((yy) => {
        if (yy.id !== ui.yearId) return yy;
        const splitAfter = { ...(yy.splitAfter || {}) };
        for (const sh of ["sf1", "sf2", "final"]) {
          const raw = splitVals[sh];
          if (raw === "" || raw === null || raw === undefined) {
            delete splitAfter[sh];
            continue;
          }
          const list = yy.shows[sh] || [];
          const n = parseInt(raw);
          if (isNaN(n) || list.length < 2) {
            delete splitAfter[sh];
            continue;
          }
          splitAfter[sh] = Math.min(Math.max(n, 1), list.length - 1);
        }
        return { ...yy, splitAfter };
      })
    }));
  };

  const saveNames = (inputs) => {
    const map = {};
    inputs.forEach((inp) => {
      const val = inp.value.trim();
      if (val) map[inp.dataset.jn] = val;
    });
    updateS((prev) => ({
      ...prev,
      jury: prev.jury.map((j) => map[j.id] ? { ...j, name: map[j.id] } : j)
    }));
    closeDialog();
  };

  const saveRawJson = (rawText) => {
    if (!currentUser) { showToast("Bitte einloggen!", "error"); return; }
    try {
      const imported = JSON.parse(rawText);
      updateS((prev) => {
        const next = { ...prev };
        if (imported.jury) next.jury = imported.jury;
        if (imported.songs) next.songs = imported.songs;
        if (imported.years) {
          next.years = imported.years;
          next.years.sort((a, b) => b.year - a.year || b.id.localeCompare(a.id));
        }
        if (imported.ratings) next.ratings = imported.ratings;
        if (imported.pred) next.pred = imported.pred;
        if (imported.qualPred) next.qualPred = imported.qualPred;
        if (imported.liveState) next.liveState = imported.liveState;
        return next;
      });
      closeDialog();
      showToast("JSON aktualisiert!", "success");
    } catch (e) {
      openDialog("alert", { title: "Fehler", text: "Ungültiges JSON-Format: " + e.message });
    }
  };

  const importData = (imported) => {
    updateS((prev) => {
      const next = { ...prev };
      const juryMap = {}; next.jury.forEach((j) => juryMap[j.id] = j);
      if (imported.jury) imported.jury.forEach((j) => juryMap[j.id] = j);
      next.jury = Object.values(juryMap);

      const songMap = {}; next.songs.forEach((s) => songMap[s.id] = s);
      if (imported.songs) imported.songs.forEach((s) => songMap[s.id] = s);
      next.songs = Object.values(songMap);

      const yearMap = {}; next.years.forEach((y) => yearMap[y.id] = y);
      if (imported.years) imported.years.forEach((y) => yearMap[y.id] = y);
      next.years = Object.values(yearMap).sort((a, b) => b.year - a.year || b.id.localeCompare(a.id));

      ["ratings", "pred", "qualPred", "liveState"].forEach((k) => {
        next[k] = { ...(next[k] || {}) };
        if (imported[k]) {
          for (const id in imported[k]) {
            if (imported[k].hasOwnProperty(id)) next[k][id] = Object.assign({}, next[k][id] || {}, imported[k][id]);
          }
        }
      });
      return next;
    });
    closeDialog();
    showToast("Daten erfolgreich importiert!", "success");
  };

  const saveRatingAndClose = () => {
    if (modalTempEntryId && modalTempJurId) {
      const e = findEntry(modalTempEntryId);
      const key = (e && e.songId) ? e.songId : modalTempEntryId;
      const path = "ratings/" + key + "/" + modalTempJurId;

      updateS((prev) => {
        const next = { ...prev, ratings: { ...prev.ratings } };
        next.ratings[key] = { ...(next.ratings[key] || {}) };
        if (modalTempRating === null) delete next.ratings[key][modalTempJurId];
        else next.ratings[key][modalTempJurId] = modalTempRating;
        return next;
      });

      if (modalTempRating === null) pushLeaf(path, null);
      else pushLeaf(path, modalTempRating);
    }
    closeDialog();
  };

  const exportData = () => {
    if (!currentUser) { showToast("Bitte einloggen!", "error"); return; }
    const blob = new Blob([JSON.stringify(S, null, 1)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "esc.json";
    a.click();
  };

  // Confirm-Callback-Helper (für openConfirm)
  const confirmYes = () => {
    const cb = pendingConfirmRef.current || (dialog.payload && dialog.payload.onYes);
    closeDialog();
    if (cb) setTimeout(cb, 30);
  };
  // ============================================================
  // RENDER: HEADER
  // ============================================================
  const renderHeader = () => {
    const currentName = "👤 " + esc(jname(me));

    // Wer ist online – edle Avatar-Leiste mit Google-Avataren (Fallback: Initiale)
    // Filter: nur User, deren "time" nicht älter als 90 Sekunden ist → keine Geister-User
    const nowMs = Date.now();
    const activeUsers = Object.keys(onlineUsers).filter((u) => {
      const entry = onlineUsers[u];
      if (!entry) return false;
      if (!entry.time) return true; // Fallback: wenn kein time gesetzt ist, trotzdem zeigen
      return (nowMs - entry.time) < 90000;
    });
    const onlineHtml = activeUsers.length > 0 ? (
      <div
        className="hd-pill"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          background: "linear-gradient(145deg, rgba(20,10,45,0.95) 0%, rgba(10,5,22,0.98) 100%)",
          padding: "4px 12px 4px 8px",
          borderRadius: 999,
          border: "1px solid rgba(148,94,255,0.35)",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 24px rgba(0,0,0,0.5), 0 0 20px rgba(168,85,247,0.12)",
          marginRight: 10,
          height: 38,
        }}
      >
        {/* Live-Punkt (grün = online, semantisch korrekt) */}
        <span
          title="Online"
          style={{
            display: "inline-block",
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "var(--green)",
            boxShadow: "0 0 8px var(--green), 0 0 14px rgba(74,222,128,0.5)",
            flexShrink: 0,
          }}
        />

        {/* Avatar-Reihe (überlappend) */}
        <div style={{ display: "inline-flex", alignItems: "center", paddingLeft: 4 }}>
          {activeUsers.map((u, i) => {
            const av = onlineUsers[u] && onlineUsers[u].photoURL;
            const initial = jname(u).charAt(0).toUpperCase();
            return (
              <div
                key={u}
                title={jname(u) + " · Online"}
                style={{
                  position: "relative",
                  width: 28,
                  height: 28,
                  marginLeft: i === 0 ? 0 : -8,
                  zIndex: activeUsers.length - i,
                  transition: "transform 0.15s ease",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.zIndex = 999; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.zIndex = activeUsers.length - i; }}
              >
                {/* Buchstabe als Fallback (immer vorhanden, wird vom Bild überdeckt) */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "50%",
                    background:
                      "linear-gradient(145deg, #ffd166 0%, #ffae00 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.78rem",
                    fontWeight: 900,
                    fontFamily: "var(--display)",
                    color: "#1d1d1d",
                    border: "2px solid #0a0516",
                    boxSizing: "border-box",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.5)",
                  }}
                >
                  {initial}
                </div>

                {/* Google-Avatar (liegt drüber, wenn vorhanden & geladen) */}
                {av && (
                  <img
                    src={av}
                    alt={jname(u)}
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      objectFit: "cover",
                      border: "2px solid #0a0516",
                      display: "block",
                      zIndex: 1,
                      background: "var(--panel2-solid)",
                      boxShadow: "0 1px 4px rgba(0,0,0,0.5)",
                    }}
                    onError={(e) => { e.target.style.display = "none"; }}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Anzahl – jetzt im Violett-Look */}
        <span
          style={{
            fontFamily: "var(--display)",
            fontSize: "0.72rem",
            fontWeight: 800,
            letterSpacing: "0.08em",
            color: "var(--violet)",
            textShadow: "0 0 8px rgba(168,85,247,0.4)",
            whiteSpace: "nowrap",
          }}
        >
          {activeUsers.length} online
        </span>
      </div>
    ) : null;

    // Einheitliche Button-Basis im edlen Violett-Look
    const headerBtnStyle = {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      padding: "6px 14px",
      borderRadius: 999,
      fontWeight: 700,
      fontSize: "0.78rem",
      letterSpacing: "0.01em",
      background: "linear-gradient(145deg, rgba(20,10,45,0.95) 0%, rgba(10,5,22,0.98) 100%)",
      border: "1px solid rgba(148,94,255,0.35)",
      color: "var(--ink)",
      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 24px rgba(0,0,0,0.5), 0 0 20px rgba(168,85,247,0.12)",
      cursor: "pointer",
      transition: "transform 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease",
      height: 38,
      boxSizing: "border-box",
    };

    const authHtml = currentUser ? (
      <div className="hd-pill" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "linear-gradient(145deg, rgba(20,10,45,0.95) 0%, rgba(10,5,22,0.98) 100%)", padding: "4px 6px 4px 14px", borderRadius: 999, border: "1px solid rgba(148,94,255,0.35)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 24px rgba(0,0,0,0.5), 0 0 20px rgba(168,85,247,0.12)", height: 38, boxSizing: "border-box" }}>
        <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "#fff", textShadow: "0 1px 3px rgba(0,0,0,0.7)", whiteSpace: "nowrap" }}>{esc(currentUser.displayName || currentUser.email)}</span>
        <button
          className="ghost sm danger"
          onClick={logoutGoogle}
          style={{
            padding: "5px 12px",
            fontSize: "0.72rem",
            fontWeight: 700,
            borderRadius: 999,
            background: "rgba(255,77,109,0.1)",
            border: "1px solid rgba(255,77,109,0.35)",
            color: "#ffb3c1",
            cursor: "pointer",
            transition: "all 0.15s ease",
            margin: 0,
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,77,109,0.2)"; e.currentTarget.style.borderColor = "rgba(255,77,109,0.6)"; e.currentTarget.style.color = "#fff"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,77,109,0.1)"; e.currentTarget.style.borderColor = "rgba(255,77,109,0.35)"; e.currentTarget.style.color = "#ffb3c1"; }}
        >
          Logout
        </button>
      </div>
    ) : (
      <button
        onClick={loginGoogle}
        style={{
          ...headerBtnStyle,
          background: "linear-gradient(145deg, rgba(66,133,244,0.25) 0%, rgba(20,10,45,0.98) 100%)",
          border: "1px solid rgba(66,133,244,0.55)",
          color: "#fff",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.borderColor = "rgba(66,133,244,0.9)"; e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.12), 0 8px 24px rgba(0,0,0,0.5), 0 0 20px rgba(66,133,244,0.35)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(66,133,244,0.55)"; e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 24px rgba(0,0,0,0.5), 0 0 20px rgba(168,85,247,0.12)"; }}
      >
        <svg style={{ width: 15, height: 15, fill: "currentColor" }} viewBox="0 0 24 24">
          <path d="M21.35 11.1h-9.17v2.98h5.37c-.24 1.25-.97 2.31-2.07 3.03v2.49h3.33c1.95-1.8 3.08-4.45 3.08-7.5 0-.67-.06-1.33-.17-1.95z"/>
          <path d="M12.18 21c2.75 0 5.06-.91 6.75-2.49l-3.33-2.49c-.91.61-2.08.97-3.42.97-2.63 0-4.86-1.78-5.66-4.17H3.04v2.57C4.74 18.76 8.21 21 12.18 21z"/>
          <path d="M6.52 12.82c-.2-.61-.32-1.26-.32-1.93s.12-1.32.32-1.93V6.39H3.04C2.37 7.72 2 9.21 2 10.89s.37 3.17 1.04 4.5l3.48-2.57z"/>
          <path d="M12.18 4.78c1.5 0 2.85.52 3.91 1.52l2.93-2.93C17.23 1.67 14.92.78 12.18.78 8.21.78 4.74 3.02 3.04 6.39l3.48 2.57c.8-2.39 3.03-4.17 5.66-4.17z"/>
        </svg> Google Login
      </button>
    );

    const isHome = !ui.yearId && ui.view === "home";
    return (
      <header className={isHome ? "" : "header-with-logo"}>
        <div className="who">
          <div className="who-left">
          {!isHome && (
            <button
              className="hd-btn"
              onClick={A_home}
              title="Zur Startseite"
              aria-label="Startseite"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 14px 6px 12px",
                borderRadius: 12,
                fontWeight: 700,
                fontSize: "0.78rem",
                letterSpacing: "0.01em",
                background: "linear-gradient(145deg, rgba(20,10,45,0.95) 0%, rgba(10,5,22,0.98) 100%)",
                border: "1px solid rgba(148,94,255,0.35)",
                color: "var(--ink)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 24px rgba(0,0,0,0.5), 0 0 20px rgba(168,85,247,0.12)",
                cursor: "pointer",
                transition: "transform 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease",
                height: 38,
                boxSizing: "border-box",
                marginRight: "auto",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.borderColor = "rgba(168,85,247,0.8)"; e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.12), 0 10px 28px rgba(0,0,0,0.6), 0 0 24px rgba(168,85,247,0.35)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(148,94,255,0.35)"; e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 24px rgba(0,0,0,0.5), 0 0 20px rgba(168,85,247,0.12)"; }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.6))" }}>
                <path d="M3 9.5L12 3l9 6.5" />
                <path d="M5 10v10a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V10" />
              </svg>
              <span>Home</span>
            </button>
          )}

          {onlineHtml}
          </div>
          {authHtml}

          {currentUser && (
            <>
              <button
                className="hd-btn"
                onClick={() => openDialog("settings")}
                title="Settings, Export, Import"
                style={headerBtnStyle}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.borderColor = "rgba(148,94,255,0.7)"; e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.12), 0 8px 24px rgba(0,0,0,0.5), 0 0 24px rgba(168,85,247,0.3)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(148,94,255,0.35)"; e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 24px rgba(0,0,0,0.5), 0 0 20px rgba(168,85,247,0.12)"; }}
              >
                <span style={{ fontSize: "1rem" }}>⚙️</span> Settings
              </button>
            </>
          )}
        </div>
      </header>
    );
  };

  // ============================================================
  // RENDER: HOME
  // ============================================================
  const renderHome = () => {
    const sortedYears = [...S.years].sort((a, b) => b.year - a.year || b.id.localeCompare(a.id));

    // ---- "Nächstes" Jahr ermitteln (bis 4h nach der Show-Zeit) ----
    const now = new Date();
    const todayStr = now.toISOString().slice(0, 10);

    // Höchste Show-Zeit eines Jahres bestimmen (sf1 / sf2 / final mit Uhrzeit)
    // und daraus die "Show-Ende-Zeit" berechnen (Show-Zeit + 4 Stunden).
    const getYearEndTime = (y) => {
      const d = y.showDates || {};
      const build = (iso, time) => {
        if (!iso) return null;
        const t = time || "21:00";
        const dt = new Date(iso + "T" + t + ":00");
        return isNaN(dt) ? null : dt;
      };
      const candidates = [
        build(d.sf1, d.sf1Time),
        build(d.sf2, d.sf2Time),
        build(d.final, d.finalTime),
      ].filter(Boolean);
      if (!candidates.length) return null;
      const latest = new Date(Math.max(...candidates.map((x) => x.getTime())));
      // +4 Stunden nach Show-Beginn = Show vorbei
      return new Date(latest.getTime() + 4 * 60 * 60 * 1000);
    };

    let upcomingId = null;
    const upcomingCandidates = [];
    for (const y of sortedYears) {
      const endTime = getYearEndTime(y);
      if (endTime && now.getTime() <= endTime.getTime()) {
        // Nur wenn noch nicht vorbei (4h-Fenster)
        upcomingCandidates.push({ y, sortKey: endTime.getTime() });
      }
    }
    if (upcomingCandidates.length) {
      upcomingCandidates.sort((a, b) => a.sortKey - b.sortKey);
      upcomingId = upcomingCandidates[0].y.id;
    }

    const hasLiveActive = (yearObj) => {
      const st = S.liveState[yearObj.id];
      if (!(st && st.activeTab)) return false;
      // Live-Badge verschwindet nach 4h nach Show-Zeit
      const endTime = getYearEndTime(yearObj);
      if (endTime && now.getTime() > endTime.getTime()) return false;
      return true;
    };

    // Ø-Punkte-Berechnung:
    // Summe aller abgegebenen Punktzahlen ÷ Anzahl aller abgegebenen Bewertungen.
    //
    // Beispiele:
    //   - 1 Song, 4 Jurys (8,8,8,8) → 32 / 4 = 8.0
    //   - 1 Song, 2 Jurys (4,8)     → 12 / 2 = 6.0
    //   - 10 Songs, je 2 Jurys     → Summe aller 20 Werte / 20
    //
    // Wichtig: Songs, die in mehreren Shows vorkommen (z.B. Semi + Final),
    // werden nur EINMAL gezählt, damit sich Punkte nicht doppeln.
    const yearStats = (y) => {
      const uniqueSongIds = new Set();
      let totalPoints = 0;
      let totalRatingsCount = 0;

      for (const sh in y.shows) {
        const list = y.shows[sh] || [];
        for (let k = 0; k < list.length; k++) {
          const entry = list[k];
          if (!entry.songId) continue;
          if (uniqueSongIds.has(entry.songId)) continue; // Song schon gezählt
          uniqueSongIds.add(entry.songId);

          const ratings = getRatings(entry);
          for (const jur of S.jury) {
            const v = ratings[jur.id];
            if (v !== undefined && v !== null) {
              totalPoints += v;
              totalRatingsCount++;
            }
          }
        }
      }

      const count = uniqueSongIds.size;
      const avg = totalRatingsCount > 0 ? (totalPoints / totalRatingsCount) : 0;

      return { avg, count };
    };

    const fmtDate = (iso) => {
      if (!iso) return "";
      const d = new Date(iso + "T00:00:00");
      if (isNaN(d)) return iso;
      const months = ["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"];
      return d.getDate() + ". " + months[d.getMonth()];
    };

    const upcomingYear = upcomingId ? sortedYears.find((y) => y.id === upcomingId) : null;

    return (
      <>
        <div className="home-hero">
          <img
            src="./ESCLOGO.png"
            alt="Eurovision Song Contest"
            className="home-hero-logo"
          />
          <p className="home-hero-sub">Scoreboard · Predictions · Live Mode</p>
        </div>

        <div className="home-actions">
          <button 
            onClick={() => {
              if (!currentUser) { showToast("Bitte einloggen, um die Song Library zu öffnen!", "error"); return; }
              A_openLibraryView();
            }} 
            className="home-action-btn home-action-primary ha-lib sphere-btn"
            style={{ position: "relative", cursor: currentUser ? "pointer" : "not-allowed" }}
          >
            <span className="home-action-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l11-2v13" /><circle cx="6.5" cy="18" r="2.5" /><circle cx="17.5" cy="16" r="2.5" /></svg></span>
            <span className="home-action-text">
              <b>Song Library</b>
              <small>Alle Songs</small>
            </span>
            {!currentUser && (
              <div style={{
                position: "absolute", inset: 0, zIndex: 5, display: "flex", alignItems: "center", justifyContent: "center",
                background: "linear-gradient(145deg, rgba(10,5,22,0.85) 0%, rgba(20,10,45,0.92) 100%)",
                backdropFilter: "blur(4px)", WebkitBackdropFilter: "blur(4px)", borderRadius: 18,
                color: "#ffd166", filter: "drop-shadow(0 0 14px rgba(255,209,102,0.5))",
              }}><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></svg></div>
            )}
          </button>
          <button 
            onClick={() => {
              if (!currentUser) { showToast("Bitte einloggen, um die Statistiken zu öffnen!", "error"); return; }
              A_openStats();
            }} 
            className="home-action-btn ha-stats sphere-btn"
            style={{ position: "relative", cursor: currentUser ? "pointer" : "not-allowed" }}
          >
            <span className="home-action-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M5 20V11M12 20V4M19 20v-6" /></svg></span>
            <span className="home-action-text">
              <b>Statistiken</b>
              <small>Rekorde & Vergleiche</small>
            </span>
            {!currentUser && (
              <div style={{
                position: "absolute", inset: 0, zIndex: 5, display: "flex", alignItems: "center", justifyContent: "center",
                background: "linear-gradient(145deg, rgba(10,5,22,0.85) 0%, rgba(20,10,45,0.92) 100%)",
                backdropFilter: "blur(4px)", WebkitBackdropFilter: "blur(4px)", borderRadius: 18,
                color: "#ffd166", filter: "drop-shadow(0 0 14px rgba(255,209,102,0.5))",
              }}><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></svg></div>
            )}
          </button>
          <button 
            onClick={() => {
              if (!currentUser) { showToast("Bitte einloggen, um die Weltkarte zu öffnen!", "error"); return; }
              A_openMap();
            }} 
            className="home-action-btn ha-map sphere-btn"
            style={{ position: "relative", cursor: currentUser ? "pointer" : "not-allowed" }}
          >
            <span className="home-action-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" /></svg></span>
            <span className="home-action-text">
              <b>Weltkarte</b>
              <small>Ø-Punkte je Land</small>
            </span>
            {!currentUser && (
              <div style={{
                position: "absolute", inset: 0, zIndex: 5, display: "flex", alignItems: "center", justifyContent: "center",
                background: "linear-gradient(145deg, rgba(10,5,22,0.85) 0%, rgba(20,10,45,0.92) 100%)",
                backdropFilter: "blur(4px)", WebkitBackdropFilter: "blur(4px)", borderRadius: 18,
                color: "#ffd166", filter: "drop-shadow(0 0 14px rgba(255,209,102,0.5))",
              }}><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></svg></div>
            )}
          </button>
        </div>

        {/* === UPCOMING HERO === */}
        {upcomingYear && (() => {
          const uy = upcomingYear;
          const uStats = yearStats(uy);
          const uLive = hasLiveActive(uy);
          const uD = uy.showDates || {};
          const uFlag = resolveBgImage(uy.bgImage) || (uy.hostCc ? `https://flagcdn.com/${uy.hostCc}.svg` : "");
          const uLabel = String(uy.year);

          // Countdown bis zur nächsten anstehenden Show
          // Countdown in Berliner Uhrzeit (Wanduhr), unabhängig von der Zeitzone des Browsers
          const nowD = (() => {
            const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Berlin", hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }).formatToParts(new Date());
            const g = (k) => Number(parts.find((x) => x.type === k).value);
            return new Date(Date.UTC(g("year"), g("month") - 1, g("day"), g("hour"), g("minute"), g("second")));
          })();
          const buildTarget = (iso, time) => {
            if (!iso) return null;
            const [yy, mm, dd] = iso.split("-").map(Number);
            const [hh, mi] = (time || "21:00").split(":").map(Number);
            const r = new Date(Date.UTC(yy, mm - 1, dd, hh || 0, mi || 0));
            return isNaN(r) ? null : r;
          };
          const candidates = [
            { d: buildTarget(uD.sf1, uD.sf1Time), label: "bis SF1" },
            { d: buildTarget(uD.sf2, uD.sf2Time), label: "bis SF2" },
            { d: buildTarget(uD.final, uD.finalTime), label: "bis zum Grand Final" },
          ].filter((c) => c.d && c.d.getTime() > nowD.getTime())
           .sort((a, b) => a.d - b.d);

          let countdown = null;
          if (candidates.length) {
            const target = candidates[0];
            const diffMs = target.d.getTime() - nowD.getTime();
            const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
            const minutes = Math.floor((diffMs / (1000 * 60)) % 60);
            countdown = { days, hours, minutes, label: target.label };
          }

          return (
            <div 
              className={"upcoming-hero" + (contestType(uy) !== "esc" ? " type-" + contestType(uy) : "")} 
              onClick={() => {
                if (!currentUser) {
                  showToast("Bitte einloggen, um einen Contest zu öffnen!", "error");
                  return;
                }
                A_openYear(uy.id);
              }}
              style={{ position: "relative", minHeight: "160px", cursor: currentUser ? "pointer" : "not-allowed" }}
            >
              {/* Edler, cleaner Hintergrund */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(135deg, #1a0f33 0%, #2a1749 50%, #120a24 100%)",
                  zIndex: 0,
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "radial-gradient(circle at 20% 50%, rgba(168,85,247,0.15) 0%, transparent 60%)",
                  zIndex: 0,
                }}
              />
              
              {/* Bild / Flagge als kompletter Hintergrund, links abgedunkelt für den Text */}
              {uFlag && (
                <>
                  <img
                    src={uFlag}
                    alt=""
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center",
                      opacity: 1,
                      filter: "saturate(1.15) contrast(1.05)",
                      pointerEvents: "none",
                      zIndex: 0,
                    }}
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(90deg, rgba(10,5,22,0.88) 0%, rgba(10,5,22,0.55) 50%, rgba(10,5,22,0.18) 100%)",
                      pointerEvents: "none",
                      zIndex: 0,
                    }}
                  />
                </>
              )}

              <div className="upcoming-hero-inner up-inner" style={{ position: "relative", zIndex: 1 }}>
                <div className="up-top">
                  <span className="upcoming-hero-badge">⚡ Upcoming</span>
                  {uLive && (
                    <span className="home-badge home-badge-live">
                      <span className="home-badge-dot"></span>LIVE
                    </span>
                  )}
                </div>

                <div className="up-main">
                  <div className="up-left">
                    <div className="up-yearrow"><div className="up-year">{esc(uLabel)}</div>{typeBadge(uy)}</div>
                    <div className="hc-line up-line" />
                    {(uy.city || uy.hostCc) && (
                      <div className="up-host">
                        {uy.hostCc && (
                          <img
                            src={`https://flagcdn.com/w80/${uy.hostCc}.png`}
                            alt={uy.hostCc.toUpperCase()}
                            onError={(ev) => { ev.currentTarget.style.display = "none"; }}
                          />
                        )}
                        <span>{esc(uy.city || CN[uy.hostCc] || "")}</span>
                      </div>
                    )}
                    <VenueInfo y={uy} className="venue-up" />
                    <div className="up-shows">
                      {["sf1", "sf2", "final"].map((showKey) => {
                        if (!uy.shows[showKey]) return null;
                        const isFinal = showKey === "final";
                        const dt = uD[showKey];
                        const tm = uD[showKey + "Time"];
                        return (
                          <button
                            key={showKey}
                            className={"up-show" + (isFinal ? " is-final" : "")}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (!currentUser) {
                                showToast("Bitte einloggen, um die Show zu öffnen!", "error");
                                return;
                              }
                              A_openYear(uy.id);
                              setTimeout(() => setUi((u) => ({ ...u, tab: showKey })), 50);
                            }}
                          >
                            <span className="up-show-label">{isFinal ? "Grand Final" : (showKey === "sf1" ? "Semi-Final 1" : "Semi-Final 2")}</span>
                            <span className="up-show-date">{dt ? fmtDate(dt) + (tm ? " · " + tm : "") : "Datum offen"}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="up-right">
                    {countdown && (
                      <div className="up-countdown">
                        <div className="up-cd-label">⏳ {countdown.label}</div>
                        <div className="up-cd-boxes">
                          {[[countdown.days, "Tage"], [countdown.hours, "Std"], [countdown.minutes, "Min"]].map((c, i) => (
                            <div key={c[1]} className="up-cd-box" style={{ animationDelay: (0.2 + i * 0.1) + "s" }}>
                              <b>{String(c[0]).padStart(2, "0")}</b>
                              <small>{c[1]}</small>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="up-stats">
                      <div
                        className="hc-ring"
                        style={{
                          "--c": uStats.count ? ratingColor(uStats.avg) : "rgba(255,255,255,0.25)",
                          "--hc-deg": (uStats.count ? Math.round(Math.min(uStats.avg / 12, 1) * 360) : 0) + "deg",
                        }}
                      >
                        <div className="hc-ring-in">
                          <b style={{ color: uStats.count ? ratingColor(uStats.avg) : "var(--muted-dim)" }}>{uStats.count ? uStats.avg.toFixed(1) : "–"}</b>
                          <small>Ø Pts</small>
                        </div>
                      </div>
                      <div className="hc-count"><span>♪</span> {uStats.count} {uStats.count === 1 ? "Song" : "Songs"}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Schloss-Overlay für Upcoming */}
              {!currentUser && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    zIndex: 5,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "linear-gradient(145deg, rgba(10,5,22,0.85) 0%, rgba(20,10,45,0.92) 100%)",
                    backdropFilter: "blur(4px)",
                    WebkitBackdropFilter: "blur(4px)",
                    borderRadius: 22,
                    fontSize: "4rem",
                    filter: "drop-shadow(0 0 24px rgba(255,209,102,0.6))",
                  }}
                >
                  🔒
                </div>
              )}
            </div>
          );
        })()}

        {sortedYears.length ? (
          <>
            {(() => {
              const mainYears = sortedYears.filter((y) => y.id !== upcomingId && contestType(y) === "esc");
              const otherYears = sortedYears.filter((y) => y.id !== upcomingId && contestType(y) !== "esc");
              const yearNums = [...new Set([...mainYears, ...otherYears].map((y) => y.year))].sort((a, b) => b - a);
              const renderCard = (y, half) => {
                const label = String(y.year);
                const stats = yearStats(y);
                const isLive = hasLiveActive(y);
                const flagUrl = resolveBgImage(y.bgImage) || (y.hostCc ? `https://flagcdn.com/${y.hostCc}.svg` : "");

                // Grand-Final-Gewinner ermitteln (place === 1)
                const finalEntries = y.shows.final || [];
                const winnerEntry = finalEntries.find((e) => e.place === 1 && e.songId);
                const winnerSong = winnerEntry ? songById(winnerEntry.songId) : null;

                return (
                  <div
                    key={y.id}
                    className={"home-card" + (half ? " is-half" : "") + (isLive ? " is-live" : "") + (contestType(y) !== "esc" ? " type-" + contestType(y) : "")}
                    onClick={() => {
                      if (!currentUser) {
                        showToast("Bitte einloggen, um einen Contest zu öffnen!", "error");
                        return;
                      }
                      A_openYear(y.id);
                    }}
                    style={{
                      cursor: currentUser ? "pointer" : "not-allowed",
                      padding: "14px 16px 12px",
                    }}
                  >
                    {/* Flagge als voller Hintergrund */}
                    <div
                      className="home-card-flag"
                      style={{
                        backgroundImage: flagUrl ? `url('${flagUrl}')` : "linear-gradient(135deg, #3b2367, #1a1033)",
                      }}
                    />

                    {isLive && (
                      <div className="home-card-top">
                        <span className="home-badge home-badge-live">
                          <span className="home-badge-dot"></span>LIVE
                        </span>
                      </div>
                    )}

                    <div className="home-card-body">
                      <div className="hc-main">
                        <div className="hc-left">
                          <div className="hc-yearrow"><div className="home-card-year">{esc(label)}</div>{typeBadge(y)}</div>
                          <div className="hc-line" />
                          {(y.city || y.hostCc) && (
                            <div className="hc-host">
                              {y.hostCc && (
                                <img
                                  className="hc-host-flag"
                                  src={`https://flagcdn.com/w80/${y.hostCc}.png`}
                                  alt={y.hostCc.toUpperCase()}
                                  onError={(ev) => { ev.currentTarget.style.display = "none"; }}
                                />
                              )}
                              <span>{esc(y.city || CN[y.hostCc] || "")}</span>
                            </div>
                          )}
                          <VenueInfo y={y} className="venue-hc" />
                          {winnerSong ? (
                            <div className="hc-winner">
                              <span className="hc-coin" style={{ backgroundImage: `url('https://flagcdn.com/w80/${winnerSong.cc}.png')` }} />
                              <span className="hc-winner-text">
                                <small>Sieger</small>
                                <b>{esc(winnerSong.title)}</b>
                                <i>{esc(winnerSong.artist)} · {esc(CN[winnerSong.cc] || winnerSong.cc.toUpperCase())}</i>
                              </span>
                            </div>
                          ) : (
                            <div className="hc-nowinner">Noch kein Sieger</div>
                          )}
                        </div>
                        <div className="hc-side">
                          <div
                            className="hc-ring"
                            style={{
                              "--c": stats.count ? ratingColor(stats.avg) : "rgba(255,255,255,0.25)",
                              "--hc-deg": (stats.count ? Math.round(Math.min(stats.avg / 12, 1) * 360) : 0) + "deg",
                            }}
                          >
                            <div className="hc-ring-in">
                              <b style={{ color: stats.count ? ratingColor(stats.avg) : "var(--muted-dim)" }}>{stats.count ? stats.avg.toFixed(1) : "–"}</b>
                              <small>Ø Pts</small>
                            </div>
                          </div>
                          <div className="hc-count"><span>♪</span> {stats.count} {stats.count === 1 ? "Song" : "Songs"}</div>
                        </div>
                      </div>
                    </div>

                    {/* FETTES SCHLOSS-OVERLAY wenn nicht eingeloggt */}
                    {!currentUser && (
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          zIndex: 5,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          background: "linear-gradient(145deg, rgba(10,5,22,0.85) 0%, rgba(20,10,45,0.92) 100%)",
                          backdropFilter: "blur(4px)",
                          WebkitBackdropFilter: "blur(4px)",
                          borderRadius: 14,
                          fontSize: "3.2rem",
                          filter: "drop-shadow(0 0 20px rgba(255,209,102,0.6))",
                          transition: "opacity 0.2s ease",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = "linear-gradient(145deg, rgba(20,10,45,0.75) 0%, rgba(40,24,82,0.85) 100%)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "linear-gradient(145deg, rgba(10,5,22,0.85) 0%, rgba(20,10,45,0.92) 100%)";
                        }}
                      >
                        🔒
                      </div>
                    )}
                  </div>
                );
              };
              // Jahres-Kacheln: großes Jahr links, rechts daneben alle Contests dieses Jahres
              const typeName = (t) => (t === "asia" ? "Asia" : t === "junior" ? "Junior" : "Main");
              const typeOrder = (y) => (contestType(y) === "esc" ? 0 : contestType(y) === "junior" ? 1 : 2);
              const renderTile = (y) => {
                const t = contestType(y);
                const stats = yearStats(y);
                const isLive = hasLiveActive(y);
                const flagUrl = resolveBgImage(y.bgImage) || (y.hostCc ? `https://flagcdn.com/${y.hostCc}.svg` : "");
                const finalEntries = y.shows.final || [];
                const winnerEntry = finalEntries.find((e) => e.place === 1 && e.songId);
                const winnerSong = winnerEntry ? songById(winnerEntry.songId) : null;
                return (
                  <div
                    key={y.id}
                    className={"yc-tile yc-" + t + (isLive ? " is-live" : "")}
                    style={{ cursor: currentUser ? "pointer" : "not-allowed", "--flag-url": flagUrl ? `url('${flagUrl}')` : "none" }}
                    onClick={() => {
                      if (!currentUser) { showToast("Bitte einloggen, um einen Contest zu öffnen!", "error"); return; }
                      A_openYear(y.id);
                    }}
                  >
                    <div className="home-card-flag" style={{ backgroundImage: flagUrl ? `url('${flagUrl}')` : "linear-gradient(135deg, #3b2367, #1a1033)" }} />
                    {t !== "esc" && <span className="yc-badge"><TypeIcon t={t} size={13} />{typeName(t)}</span>}
                    <div className="yc-main">
                      <div className="yc-info">
                        {isLive && <div className="yc-topl"><span className="home-badge home-badge-live"><span className="home-badge-dot"></span>LIVE</span></div>}
                        {(y.city || y.hostCc) && (
                          <div className="yc-hostcol">
                          <div className="yc-h">
                            {y.hostCc && <img className="yc-h-flag" src={`https://flagcdn.com/w80/${y.hostCc}.png`} alt={y.hostCc.toUpperCase()} onError={(ev) => { ev.currentTarget.style.display = "none"; }} />}
                            <b>{esc(y.city || CN[y.hostCc] || "")}</b>
                            {y.city && y.hostCc && CN[y.hostCc] && <small>{esc(CN[y.hostCc])}</small>}
                          </div>
                          <VenueInfo y={y} className="venue-yc" />
                          </div>
                        )}
                        {winnerSong ? (
                          <div className="yc-w">
                            <span className="yc-w-crown"><svg className="yc-crown" width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M2.5 7.5l4.8 4.2L12 4l4.7 7.7 4.8-4.2-1.9 11H4.4L2.5 7.5z" /><rect x="4.4" y="20" width="15.2" height="1.8" rx=".9" /></svg></span>
                            <span className="yc-w-body">
                              <b>{esc(winnerSong.title)}</b>
                              <span className="yc-w-sub">
                                <i>{esc(winnerSong.artist)}</i>
                                {CN[winnerSong.cc] && (
                                  <span className="yc-w-cc">
                                    <img src={`https://flagcdn.com/w40/${winnerSong.cc}.png`} alt="" onError={(ev) => { ev.currentTarget.style.display = "none"; }} />
                                    {esc(CN[winnerSong.cc])}
                                  </span>
                                )}
                              </span>
                            </span>
                          </div>
                        ) : (
                          <div className="yc-w yc-w-none">
                            <span className="yc-w-crown"><svg className="yc-crown" width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M2.5 7.5l4.8 4.2L12 4l4.7 7.7 4.8-4.2-1.9 11H4.4L2.5 7.5z" /><rect x="4.4" y="20" width="15.2" height="1.8" rx=".9" /></svg></span>
                            <span className="yc-w-body"><i>noch kein Sieger</i></span>
                          </div>
                        )}
                      </div>
                      <div className="hc-ring" style={{ "--c": stats.count ? ratingColor(stats.avg) : "rgba(255,255,255,0.25)", "--hc-deg": (stats.count ? Math.round(Math.min(stats.avg / 12, 1) * 360) : 0) + "deg" }}>
                        <div className="hc-ring-in">
                          <b style={{ color: stats.count ? ratingColor(stats.avg) : "var(--muted-dim)" }}>{stats.count ? stats.avg.toFixed(1) : "–"}</b>
                        </div>
                      </div>
                    </div>
                    {!currentUser && (
                      <div className="yc-lock"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></svg></div>
                    )}
                  </div>
                );
              };
              return (
                <div className="yc-list">
                  {yearNums.map((yr) => {
                    const list = [...mainYears, ...otherYears].filter((y) => y.year === yr).sort((a, b) => typeOrder(a) - typeOrder(b) || b.id.localeCompare(a.id));
                    return (
                      <div key={yr} className="yc">
                        <div className="yc-year">
                          <b>{yr}</b>
                        </div>
                        <div className={"yc-tiles" + (list.some((x) => contestType(x) === "esc") ? "" : " yc-noesc")}>{list.map(renderTile)}</div>
                      </div>
                    );
                  })}
                </div>
              );
            })()}
          </>
        ) : (
          <p className="empty">No Eurovision contest added yet. Use the ＋ button in the bottom right corner.</p>
        )}
      </>
    );
  };

  // ============================================================
  // RENDER: LIVE FALLBACK (wenn Live aktiv aber anderer Tab)
  // ============================================================
  const renderLiveFallback = (y) => {
    return (
      <div className="live-fallback">
        <h2><span className="live-dot"></span> Live Modus ist aktiv</h2>
        <p>Wähle eine Show aus, um beizutreten:</p>
        <div className="live-fallback-shows">
          {y.shows.sf1 && <button onClick={() => A_tab("sf1")}>Semi-final 1</button>}
          {y.shows.sf2 && <button onClick={() => A_tab("sf2")}>Semi-final 2</button>}
          {y.shows.final && <button onClick={() => A_tab("final")}>Grand Final</button>}
        </div>
      </div>
    );
  };

  // ============================================================
  // RENDER: LIVE MODE
  // ============================================================
  const renderLiveMode = (sh) => {
    const y = yearObj(ui.yearId);
    const list = y.shows[sh] || [];
    if (list.length === 0) return renderLiveFallback(y);

    let liveIdx = getLiveIndex();
    if (liveIdx >= list.length) liveIdx = 0;
    const currentEntry = list[liveIdx];
    const currentSongObj = songById(currentEntry.songId);
    const isCurrentAQ = (currentEntry.autoFinal !== undefined)
      ? currentEntry.autoFinal
      : (currentSongObj && ["de","fr","it","es","gb","kr"].indexOf(currentSongObj.cc) !== -1);

    let actualStartNumber = 0;
    let displayNumber = "➔";
    if (sh === "final") {
      displayNumber = liveIdx + 1;
    } else if (!isCurrentAQ) {
      for (let i = 0; i <= liveIdx; i++) {
        const itemSong = songById(list[i].songId);
        const isAQ = (list[i].autoFinal !== undefined)
          ? list[i].autoFinal
          : (itemSong && ["de","fr","it","es","gb","kr"].indexOf(itemSong.cc) !== -1);
        if (!isAQ) actualStartNumber++;
      }
      displayNumber = actualStartNumber;
    }
    const s = songById(currentEntry.songId);
    const r = getRatings(currentEntry);

    let semiPlace = null, finalPlace = null;
    if (sh === "sf1" || sh === "sf2") {
      if (currentEntry.place) semiPlace = currentEntry.place;
    } else if (s) {
      if (y.shows.sf1) {
        const sf1Entry = y.shows.sf1.find((e) => e.songId === s.id);
        if (sf1Entry && sf1Entry.place) semiPlace = sf1Entry.place;
      }
      if (!semiPlace && y.shows.sf2) {
        const sf2Entry = y.shows.sf2.find((e) => e.songId === s.id);
        if (sf2Entry && sf2Entry.place) semiPlace = sf2Entry.place;
      }
    }
    if (s && y.shows.final) {
      const finEntry = y.shows.final.find((e) => e.songId === s.id);
      if (finEntry && finEntry.place) finalPlace = finEntry.place;
    }

    // === LIVE: Predictions-Tab dieser Show (für alle sichtbar) ===
    if (S.livePredictionMode) {
      return (
        <div>
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 6 }}>
            <button className="pd-hide-btn" onClick={() => updateS((prev) => ({ ...prev, livePredictionMode: false }))}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
              <span>Zurück zum Live-Modus</span>
            </button>
          </div>
          {renderBattle(sh)}
        </div>
      );
    }

    // === LIVE-AUSWERTUNG (Ranking der Show nach Ø-Punkten) ===
    if (S.livePredictionMode) {
      const recap = list.map((e) => {
        const songObj = songById(e.songId);
        if (!songObj || e.dq) return null;
        const boy = isBoycotted(e.songId);
        const rr = boy ? {} : getRatings(e);
        const vals = S.jury.map((j) => rr[j.id]).filter((v) => v);
        const sum = vals.reduce((a, b) => a + b, 0);
        return { e, songObj, rr, boy, sum, avg: vals.length ? sum / vals.length : null };
      }).filter(Boolean);

      recap.sort((a, b) => ((b.avg !== null ? b.avg : -1) - (a.avg !== null ? a.avg : -1)) || (b.sum - a.sum));

      let rankCounter = 0, prevAvg;
      recap.forEach((x, i) => {
        if (i === 0 || x.avg !== prevAvg) rankCounter++;
        x.rank = rankCounter;
        prevAvg = x.avg;
      });

      const ratedCount = recap.filter((x) => x.avg !== null).length;
      const top3 = recap.filter((x) => x.avg !== null).slice(0, 3);
      const medals = ["🥇", "🥈", "🥉"];
      const recapLab = initials();

      const recapJT = {};
      S.jury.forEach((j) => { recapJT[j.id] = 0; });
      recap.forEach((x) => S.jury.forEach((j) => { if (x.rr[j.id]) recapJT[j.id] += x.rr[j.id]; }));

      return (
        <div>
          <div className="pd-top">
            <div>
              <h2 style={{ margin: "0 0 4px" }}>📊 Live-Auswertung · {SHOWS[sh]}</h2>
              <p className="hint" style={{ margin: 0 }}>{ratedCount} von {list.length} Songs bewertet – unser Ranking dieser Show nach Ø-Punkten.</p>
            </div>
            <button
              onClick={() => updateS((prev) => ({ ...prev, livePredictionMode: false }))}
              style={{
                padding: "7px 16px", fontSize: "0.85rem", fontWeight: 700,
                background: "var(--panel2-solid)", borderColor: "var(--line)",
                color: "var(--muted)", borderRadius: 999, cursor: "pointer",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = "var(--pink)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "var(--muted)"; e.currentTarget.style.borderColor = "var(--line)"; }}
            >
              ← Zurück zum Live-Modus
            </button>
          </div>

          {top3.length > 0 && (
            <div className="pd-podium">
              {top3.map((x, ri) => (
                <div key={x.e.id} className={"pd-pod" + (ri === 0 ? " p1" : ri === 1 ? " p2" : " p3")}>
                  <span className="pd-pod-medal">{medals[ri]}</span>
                  <div className="pd-pod-info">
                    <span className="pd-pod-name">{esc(x.songObj.title)}</span>
                    <span className="pd-pod-sub">{esc(CN[x.songObj.cc] || x.songObj.cc.toUpperCase())} · Ø {x.avg.toFixed(1)}</span>
                  </div>
                  <span className="pd-pod-score">{x.sum}</span>
                </div>
              ))}
            </div>
          )}

          <div className="sc-jurors">
            {S.jury.map((j) => (
              <div key={j.id} className="sc-juror">
                <span className="sc-juror-name">{esc(j.name)}</span>
                <span className="sc-juror-pts" style={{ color: "var(--cyan)" }}>{recapJT[j.id]}<small>PTS</small></span>
              </div>
            ))}
          </div>

          <div className="pd-scroll">
            <div className="pd-board" style={{ "--jc": String(S.jury.length) }}>
              <div className="pd-head sc-grid">
                <div>#</div>
                <div style={{ textAlign: "left" }}>Song</div>
                {recapLab.map((c, i) => <div key={"rh-" + i} title={S.jury[i] ? S.jury[i].name : ""}>{c}</div>)}
                <div>Total</div>
                <div>Ø</div>
                <div>Place</div>
              </div>
              {recap.map((x) => {
                const rk = x.rank;
                const cls = "pd-row sc-grid" + (x.avg === null ? "" : (rk === 1 ? " pd-gold" : rk === 2 ? " pd-silver" : rk === 3 ? " pd-bronze" : ""));
                return (
                  <div key={x.e.id} className={cls} style={{ "--flag-url": `url('https://flagcdn.com/${x.songObj.cc}.svg')` }}>
                    <div className="sc-rank">{x.avg === null ? "–" : rk}</div>
                    <div className="pd-song">
                      <span className="pd-cc">{esc(getIso3(x.songObj.cc))}</span>
                      <div className="pd-song-text">
                        <span className="pd-song-title">
                          {x.boy && <span style={{ marginRight: 6 }}>🚫</span>}
                          {esc(x.songObj.title)}
                        </span>
                        <span className="pd-song-artist">{esc(x.songObj.artist)}</span>
                      </div>
                    </div>
                    {S.jury.map((j) => {
                      const p = x.rr[j.id];
                      return (
                        <div key={j.id} style={{ display: "flex", justifyContent: "center" }}>
                          <span className={"sc-tile" + (p ? "" : " empty")} style={p ? parseStyleString(pc(p)) : undefined}>{p ? p : "–"}</span>
                        </div>
                      );
                    })}
                    <div className="sc-num">{x.avg === null ? "–" : x.sum}</div>
                    <div className="sc-num sc-avg">{x.avg === null ? "–" : x.avg.toFixed(1)}</div>
                    <div className="sc-place">{x.e.place ? x.e.place + "." : "–"}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    // ALT (ungenutzt, kann gelöscht werden): altes Live Prediction Battle
    if (false) {
      const predRows = list.map((e) => {
        const songObj = songById(e.songId);
        if (!songObj) return null;
        const pred = S.pred[e.id] || {};
        const act = e.place;
        return { e, songObj, pred, act };
      }).filter(Boolean);

      // Nach Platz aufsteigend sortieren (1 oben)
      predRows.sort((a, b) => {
        const pa = (a.act !== undefined && a.act !== null) ? a.act : 9999;
        const pb = (b.act !== undefined && b.act !== null) ? b.act : 9999;
        if (pa !== pb) return pa - pb;
        return a.songObj.title.localeCompare(b.songObj.title);
      });

      const placeDupCount = {};
      predRows.forEach(({ act }) => {
        if (act !== undefined && act !== null) {
          placeDupCount[act] = (placeDupCount[act] || 0) + 1;
        }
      });

      const usedPlaces = new Set();
      predRows.forEach(({ act }) => {
        if (act !== undefined && act !== null) usedPlaces.add(act);
      });
      const missingPlaces = [];
      for (let p = 1; p <= predRows.length; p++) {
        if (!usedPlaces.has(p)) missingPlaces.push(p);
      }
      const assignedCount = usedPlaces.size;
      const halfFilled = assignedCount > 0 && assignedCount >= Math.ceil(predRows.length / 2);

      const jurorScores = {};
      S.jury.forEach((j) => { jurorScores[j.id] = { sum: 0, count: 0, fullHits: 0 }; });
      predRows.forEach(({ e, pred, act }) => {
        if (act === undefined || act === null) return;
        S.jury.forEach((j) => {
          const v = pred[j.id];
          if (v !== undefined && v !== null) {
            const d = Math.abs(v - act);
            jurorScores[j.id].sum += d;
            jurorScores[j.id].count++;
            if (d === 0) jurorScores[j.id].fullHits++;
          }
        });
      });
      const rankedJurors = S.jury.slice().sort((a, b) => {
        const aData = jurorScores[a.id];
        const bData = jurorScores[b.id];
        const aHas = aData.count > 0;
        const bHas = bData.count > 0;
        if (aHas && !bHas) return -1;
        if (!aHas && bHas) return 1;
        if (!aHas && !bHas) return 0;
        return aData.sum - bData.sum;
      });

      return (
        <div className="live-pred-enter">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
            <div>
              <h2 style={{ margin: "0 0 4px" }}>🎯 Live Prediction Battle</h2>
              <p className="hint" style={{ margin: 0 }}>Trage die echten Plätze ein – wer tippt am besten? 🎯 = Volltreffer.</p>
            </div>
            <button
              onClick={() => updateS((prev) => ({ ...prev, livePredictionMode: false }))}
              style={{
                padding: "7px 16px", fontSize: "0.85rem", fontWeight: 700,
                background: "var(--panel2-solid)", borderColor: "var(--line)",
                color: "var(--muted)", borderRadius: 999, cursor: "pointer",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = "var(--pink)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "var(--muted)"; e.currentTarget.style.borderColor = "var(--line)"; }}
            >
              ← Zurück zum Live-Modus
            </button>
          </div>

          <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", justifyContent: "center", marginBottom: 24 }}>
            {rankedJurors.map((j, idx) => {
              const score = jurorScores[j.id];
              const isLeader = idx === 0 && score.count > 0;
              const hasData = score.count > 0;
              const medal = idx === 0 ? "🥇" : null;
              const placeNumber = (idx === 1 || idx === 2 || idx === 3) && hasData ? (idx + 1) + "." : null;

              const palette = idx === 0 && hasData
                ? { border: "#ffecb3", glow: "rgba(255,209,102,0.85)", bg: "linear-gradient(135deg, #ffd166 0%, #e0a400 40%, #8a5a00 100%)", accent: "#fff6cc", numberColor: "#1d0f00", numberGlow: "0 0 14px rgba(255,246,204,0.9), 0 2px 0 rgba(255,255,255,0.35), 0 2px 4px rgba(0,0,0,0.6)", extraShadow: "inset 0 2px 0 rgba(255,255,255,0.55), inset 0 -3px 8px rgba(120,70,0,0.55), 0 8px 24px rgba(0,0,0,0.55), 0 0 32px rgba(255,209,102,0.65)", padding: "10px 22px" }
                : idx === 1 && hasData
                ? { border: "rgba(255,255,255,0.6)", glow: "rgba(229,229,229,0.4)", bg: "linear-gradient(145deg, rgba(255,255,255,0.12) 0%, rgba(30,18,60,0.95) 60%, rgba(15,8,32,1) 100%)", accent: "#e5e5e5", numberColor: "#fff", numberGlow: "0 0 12px rgba(229,229,229,0.6), 0 2px 4px rgba(0,0,0,0.6)", extraShadow: "inset 0 1px 0 rgba(255,255,255,0.12)", padding: "8px 18px" }
                : idx === 2 && hasData
                ? { border: "rgba(205,127,50,0.75)", glow: "rgba(205,127,50,0.45)", bg: "linear-gradient(145deg, rgba(205,127,50,0.16) 0%, rgba(30,18,60,0.95) 60%, rgba(15,8,32,1) 100%)", accent: "#cd7f32", numberColor: "#fff", numberGlow: "0 0 12px rgba(205,127,50,0.6), 0 2px 4px rgba(0,0,0,0.6)", extraShadow: "inset 0 1px 0 rgba(255,255,255,0.1)", padding: "8px 18px" }
                : idx === 3 && hasData
                ? { border: "rgba(34,211,238,0.7)", glow: "rgba(34,211,238,0.45)", bg: "linear-gradient(145deg, rgba(34,211,238,0.14) 0%, rgba(30,18,60,0.95) 60%, rgba(15,8,32,1) 100%)", accent: "#22d3ee", numberColor: "#fff", numberGlow: "0 0 12px rgba(34,211,238,0.65), 0 2px 4px rgba(0,0,0,0.6)", extraShadow: "inset 0 1px 0 rgba(255,255,255,0.1)", padding: "8px 18px" }
                : { border: "rgba(94,58,168,0.4)", glow: "rgba(94,58,168,0.18)", bg: "linear-gradient(145deg, rgba(30,18,60,0.95) 0%, rgba(15,8,32,0.98) 100%)", accent: "var(--cyan)", numberColor: hasData ? "#fff" : "var(--muted-dim)", numberGlow: "0 2px 4px rgba(0,0,0,0.6)", extraShadow: "inset 0 1px 0 rgba(255,255,255,0.05)", padding: "8px 18px" };

              return (
                <div
                  key={j.id}
                  className="live-pred-bubble"
                  style={{
                    position: "relative", minWidth: 170, padding: palette.padding,
                    borderRadius: 16, background: palette.bg, border: `1.5px solid ${palette.border}`,
                    boxShadow: `0 6px 18px rgba(0,0,0,0.4), 0 0 22px ${palette.glow}, ${palette.extraShadow}`,
                    display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between",
                    gap: 14, animationDelay: (idx * 0.06) + "s",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
                    {medal && hasData && (
                      <span style={{ fontSize: "1.35rem", lineHeight: 1, filter: "drop-shadow(0 0 10px rgba(255,246,204,0.95)) drop-shadow(0 2px 4px rgba(0,0,0,0.8))", flexShrink: 0 }}>{medal}</span>
                    )}
                    {placeNumber && (
                      <span style={{ fontFamily: "var(--number-font)", fontSize: "1.15rem", lineHeight: 1, color: palette.accent, textShadow: `0 0 10px ${palette.glow}, 0 2px 4px rgba(0,0,0,0.6)`, flexShrink: 0, letterSpacing: "0.02em" }}>{placeNumber}</span>
                    )}
                    <span style={{ fontFamily: "var(--display)", fontSize: idx === 0 ? "0.72rem" : "0.66rem", fontWeight: 800, letterSpacing: "0.14em", textTransform: "uppercase", color: palette.accent, opacity: 0.95, filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.6))", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{esc(j.name)}</span>
                  </div>
                  <span style={{ fontFamily: "var(--number-font)", fontSize: idx === 0 ? "2.3rem" : "1.9rem", fontWeight: 400, letterSpacing: "0.03em", lineHeight: 1, color: palette.numberColor, textShadow: hasData ? palette.numberGlow : "none", flexShrink: 0 }}>{hasData ? score.sum : "–"}</span>
                </div>
              );
            })}
          </div>

          <div className="live-pred-table" style={{ maxWidth: 1250, margin: "0 auto" }}>
            <table className="sb-table battle-table" style={{ width: "100%", tableLayout: "fixed" }}>
              <thead>
                <tr>
                  <th style={{ paddingLeft: 15 }}>Song</th>
                  {S.jury.map(j => <th key={"pp-h-g-" + j.id} className="c col-tipp">{esc(j.name)}</th>)}
                  {S.jury.map(j => <th key={"pp-h-d-" + j.id} className="c col-abw">{esc(j.name)}</th>)}
                  <th className="c col-place">Platz</th>
                </tr>
              </thead>
              <tbody>
                {predRows.map(({ e, songObj, pred, act }) => {
                  const rowFlagStyle = songObj.cc ? { "--flag-url": `url('https://flagcdn.com/${songObj.cc}.svg')` } : {};
                  return (
                    <tr key={"pp-" + e.id}>
                      <td style={{ ...rowFlagStyle, position: "relative", overflow: "hidden", padding: 0, borderBottom: "1px solid var(--line)" }}>
                        <div style={{ position: "absolute", left: 0, top: "4px", bottom: "4px", width: "200px", backgroundImage: "var(--flag-url)", backgroundSize: "cover", backgroundPosition: "center", maskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,1) 25%, rgba(0,0,0,1) 60%, transparent 100%)", WebkitMaskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,1) 25%, rgba(0,0,0,1) 60%, transparent 100%)", opacity: 0.65, pointerEvents: "none", zIndex: 0, borderRadius: "6px" }} />
                        <div className="cc-code" style={{ position: "absolute", left: 38, top: "50%", transform: "translateY(-50%)", zIndex: 1, margin: 0 }}>{esc(getIso3(songObj.cc))}</div>
                        <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "flex-end", textAlign: "right", padding: "8px 10px", minHeight: 54 }}>
                          <div className="sb-title" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", textShadow: "0 1px 3px rgba(0,0,0,0.9)", lineHeight: "1.1", fontSize: "0.9rem" }}>{esc(songObj.title)}</div>
                          <div className="sb-artist" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", textShadow: "0 1px 3px rgba(0,0,0,0.9)", lineHeight: "1.1", fontSize: "0.75rem" }}>{esc(songObj.artist)}</div>
                        </div>
                      </td>
                      {S.jury.map(j => {
                        const v = pred[j.id];
                        const isOwn = j.id === me;
                        const canEdit = isOwn || isAdmin;
                        return (
                          <td key={"pp-g-" + j.id} className="col-tipp" style={{ textAlign: "center", verticalAlign: "middle" }}>
                            <input
                              type="number" min="1" max={list.length}
                              key={"live-pred-" + e.id + "-" + j.id + "-" + ((v !== undefined && v !== null) ? v : "none")}
                              defaultValue={(v !== undefined && v !== null) ? v : ""}
                              className="battle-input"
                              readOnly={!canEdit}
                              disabled={!canEdit}
                              onBlur={(ev) => {
                                const val = parseInt(ev.target.value);
                                updateS((prev) => {
                                  const next = { ...prev, pred: { ...prev.pred } };
                                  next.pred[e.id] = { ...(next.pred[e.id] || {}) };
                                  if (val > 0) next.pred[e.id][j.id] = val; else delete next.pred[e.id][j.id];
                                  return next;
                                });
                              }}
                              onKeyDown={(ev) => {
                                if (ev.key === "Enter") ev.currentTarget.blur();
                              }}
                              style={{ width: 45, height: 34, fontSize: "1rem", opacity: canEdit ? 1 : 0.5, background: canEdit ? undefined : "transparent", border: canEdit ? undefined : "1px solid transparent" }}
                            />
                          </td>
                        );
                      })}
                      {S.jury.map(j => {
                        const v = pred[j.id];
                        let diffCell = <span style={{ color: "var(--muted)" }}>–</span>;
                        if (v !== undefined && v !== null && act !== undefined && act !== null) {
                          const d = Math.abs(v - act);
                          if (d === 0) diffCell = <span className="battle-diff-cell" style={parseStyleString(pc(10))}>🎯</span>;
                          else diffCell = <span className="battle-diff-cell" style={parseStyleString(pcDiff(d))}>{d}</span>;
                        }
                        return <td key={"pp-d-" + j.id} className="col-abw" style={{ verticalAlign: "middle" }}>{diffCell}</td>;
                      })}
                      <td className="col-place" style={{ verticalAlign: "middle" }}>
                        <input
                          type="number" min="1" max={list.length}
                          key={"place-" + e.id + "-" + (act !== undefined && act !== null ? act : "none")}
                          defaultValue={(act !== undefined && act !== null) ? act : ""}
                          onBlur={(ev) => {
                            const val = parseInt(ev.target.value);
                            updateS((prev) => {
                              const next = { ...prev, years: prev.years.map((yy) => {
                                if (yy.id !== ui.yearId) return yy;
                                const shows = { ...yy.shows };
                                shows[sh] = shows[sh].map((en) => {
                                  if (en.id !== e.id) return en;
                                  const nE = { ...en };
                                  if (val > 0) nE.place = val; else delete nE.place;
                                  return nE;
                                });
                                return { ...yy, shows };
                              })};
                              return next;
                            });
                          }}
                          onKeyDown={(ev) => {
                            if (ev.key === "Enter") ev.currentTarget.blur();
                          }}
                          className={
                            "actual-place-input" +
                            (act === 1 ? " actual-1" : act === 2 ? " actual-2" : act === 3 ? " actual-3" : "") +
                            (act !== undefined && act !== null && placeDupCount[act] > 1 ? " dup" : "")
                          }
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {halfFilled && missingPlaces.length > 0 && (
            <div
              style={{
                maxWidth: 1250, margin: "16px auto 0",
                display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: 6,
                padding: "6px 14px", borderRadius: 999,
                background: "rgba(10, 5, 22, 0.6)",
                border: "1px solid rgba(94, 58, 168, 0.25)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03)",
                opacity: 0.85,
              }}
            >
              <span style={{ fontFamily: "var(--display)", fontSize: "0.58rem", fontWeight: 800, letterSpacing: "0.16em", textTransform: "uppercase", color: "rgba(165, 150, 216, 0.6)", marginRight: 2 }}>
                Fehlt noch
              </span>
              {missingPlaces.map((p) => (
                <span
                  key={p}
                  style={{
                    fontFamily: "var(--number-font)", fontSize: "0.85rem", lineHeight: 1,
                    color: "rgba(255, 209, 102, 0.65)", padding: "2px 7px", borderRadius: 6,
                    letterSpacing: "0.02em", textShadow: "0 0 6px rgba(255,209,102,0.2)",
                    background: "rgba(255, 209, 102, 0.05)", border: "1px solid rgba(255, 209, 102, 0.15)",
                  }}
                >
                  {p}
                </span>
              ))}
            </div>
          )}
        </div>
      );
    }

    // ---- Jury-Boxen ----
    const liveBoycotted = isBoycotted(currentEntry.songId);
    const liveQp = getQualPred(currentEntry);
    const SH = "0 0 2px rgba(0,0,0,0.95), 0 1px 2px rgba(0,0,0,0.9), 1px 0 0 rgba(0,0,0,0.55), -1px 0 0 rgba(0,0,0,0.55), 0 0 6px rgba(0,0,0,0.55)";
    const juryBoxes = S.jury.map((jur) => {
      const val = r[jur.id];
      const isMe = !liveBoycotted && ((jur.id === me) || (isAdmin && jur.id === "j3"));
      const hasVal = !liveBoycotted && val !== undefined && val !== null;
      const flashKey = currentEntry.songId ? "rating_" + currentEntry.songId + "_" + jur.id : "";
      // Hat dieser Juror den Song als NQ getippt? -> kleines X in der Ecke
      const tippedNQ = sh !== "final" && !isCurrentAQ && !liveBoycotted && liveQp[jur.id] === false;

      const fill = hasVal ? parseStyleString(pc(val)) : {
        background: "linear-gradient(160deg, rgba(44,26,90,0.9) 0%, rgba(12,6,26,0.98) 100%)",
        border: "1.5px solid rgba(148,94,255,0.32)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.07), 0 8px 22px rgba(0,0,0,0.45)",
        color: "rgba(255,255,255,0.35)",
      };

      return (
        <div
          key={jur.id}
          className={"live-jury-box" + (isMe ? " editable" : "")}
          data-live-flash-key={flashKey || undefined}
          style={{
            flex: 1, minWidth: 130, minHeight: 168, borderRadius: 26, position: "relative", overflow: "hidden",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start",
            padding: "18px 12px 20px", textAlign: "center",
            ...fill,
            ...(isMe ? { boxShadow: (fill.boxShadow ? fill.boxShadow + ", " : "") + "0 0 0 2px #0a0514, 0 0 0 4px #ffd166, 0 0 22px 2px rgba(255,209,102,0.5)" } : null),
            cursor: isMe ? "pointer" : "default",
            transition: "transform 0.18s ease, box-shadow 0.18s ease",
          }}
          onClick={isMe ? () => openDialog("rating", { eId: currentEntry.id, jurId: jur.id }) : undefined}
          onMouseEnter={(e) => { if (isMe) e.currentTarget.style.transform = "translateY(-4px)"; }}
          onMouseLeave={(e) => { if (isMe) e.currentTarget.style.transform = "translateY(0)"; }}
          title={liveBoycotted ? "Boykott – keine Punkte" : (isMe ? "Punkte ändern" : undefined)}
        >
          {/* Glanz oben */}
          <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: 0, height: "46%", background: "linear-gradient(180deg, rgba(255,255,255,0.16), rgba(255,255,255,0))", pointerEvents: "none" }} />

          <div style={{ position: "relative", fontFamily: "var(--display)", fontSize: "0.7rem", fontWeight: 800, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.88)", textShadow: SH }}>
            {esc(jur.name)}
          </div>

          <div style={{ position: "relative", flex: 1, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--number-font)", fontSize: "4rem", lineHeight: 1, letterSpacing: "0.02em", color: hasVal ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.3)", textShadow: hasVal ? SH : "none" }}>
            {liveBoycotted ? "–" : (hasVal ? val : "–")}
          </div>

          {tippedNQ && (
            <div title={esc(jur.name) + " tippt: Not Qualified"} style={{ position: "absolute", top: 9, right: 9, width: 26, height: 26, borderRadius: "50%", display: "grid", placeItems: "center", background: "rgba(8,4,20,0.72)", border: "1.5px solid rgba(255,255,255,0.5)", boxShadow: "0 2px 8px rgba(0,0,0,0.5)", backdropFilter: "blur(6px)", zIndex: 3 }}>
              <svg width="11" height="11" viewBox="0 0 14 14" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round"><path d="M2.5 2.5l9 9M11.5 2.5l-9 9" /></svg>
            </div>
          )}
        </div>
      );
    });

    // Tastatur: ← → wechseln den Song, Leertaste öffnet die eigene Bewertung
    liveKeyRef.current = (ev) => {
      if (dialog.open || S.livePredictionMode) return;
      if (ev.key === "ArrowRight") { ev.preventDefault(); A_nextLive(); }
      else if (ev.key === "ArrowLeft") { ev.preventDefault(); A_prevLive(); }
      else if ((ev.key === " " || ev.code === "Space") && !liveBoycotted && currentSongObj) {
        const mine = S.jury.find((j) => j.id === me) || (isAdmin ? S.jury.find((j) => j.id === "j3") : null);
        if (mine) { ev.preventDefault(); openDialog("rating", { eId: currentEntry.id, jurId: mine.id }); }
      }
    };

    // Summe & Ø des aktuellen Songs
    const liveVals = liveBoycotted ? [] : S.jury.map((j) => r[j.id]).filter((v) => v);
    const liveSum = liveVals.reduce((a, b) => a + b, 0);
    const liveAvg = liveVals.length ? liveSum / liveVals.length : null;
    const liveSpread = liveVals.length >= 2 ? Math.max(...liveVals) - Math.min(...liveVals) : null;
    const liveMood = liveSpread === null ? null : (liveSpread <= 1 ? "Einigkeit" : (liveSpread >= 6 ? "Spaltung" : null));

    // ---- Place badges ----
    const placeBadges = [];
    if (semiPlace) {
      const p = parseInt(semiPlace);
      const cls = p === 1 ? "gold" : (p === 2 ? "silver" : (p === 3 ? "bronze" : ""));
      const semiLabel = sh === "sf1" ? "SF1" : "SF2";
      placeBadges.push(
        <div key="semi" className={"live-current-place " + cls} style={{ marginRight: 8, flexDirection: "column", padding: "6px 14px", lineHeight: 1.1 }}>
          <span style={{ fontSize: "0.6rem", opacity: 0.8 }}>{semiLabel}</span>
          <span>{semiPlace}.</span>
        </div>
      );
    }
    if (finalPlace) {
      const p = parseInt(finalPlace);
      const cls = p === 1 ? "gold" : (p === 2 ? "silver" : (p === 3 ? "bronze" : ""));
      placeBadges.push(
        <div key="final" className={"live-current-place " + cls} style={{ flexDirection: "column", padding: "6px 14px", lineHeight: 1.1 }}>
          <span style={{ fontSize: "0.6rem", opacity: 0.8 }}>GF</span>
          <span>{finalPlace}.</span>
        </div>
      );
    }

    // ---- Queue ----
    const queue = list.map((item, i) => {
      const songItem = songById(item.songId);
      const isSel = i === liveIdx;

      const isAQItem = (() => {
        if (sh === "final") return false;
        const sItem = songById(list[i].songId);
        return (list[i].autoFinal !== undefined)
          ? list[i].autoFinal
          : (sItem && ["de","fr","it","es","gb","kr"].indexOf(sItem.cc) !== -1);
      })();

      const startNumber = (() => {
        if (sh === "final") return i + 1;
        if (isAQItem) return "AQ";
        let num = 0;
        for (let k = 0; k <= i; k++) {
          const prevSong = songById(list[k].songId);
          const prevIsAQ = (list[k].autoFinal !== undefined)
            ? list[k].autoFinal
            : (prevSong && ["de","fr","it","es","gb","kr"].indexOf(prevSong.cc) !== -1);
          if (!prevIsAQ) num++;
        }
        return num;
      })();

      const isNextItem = isSel && !!songItem;

      return (
        <div
          key={item.id}
          onClick={() => A_setLiveIndex(i)}
          title={songItem ? `${songItem.title} – ${songItem.artist}` : "Kein Song"}
          className={isSel ? "queue-pop" : ""}
          style={{
            position: "relative", width: isNextItem ? 280 : 100, height: 100, borderRadius: 22, cursor: "pointer",
            backgroundColor: "#0a0516",
            border: isSel ? "2.5px solid var(--gold)" : "1.5px solid rgba(148,94,255,0.35)",
            boxShadow: isSel
              ? "inset 0 2px 0 rgba(255,255,255,0.25), inset 0 -2px 8px rgba(0,0,0,0.5), 0 0 28px rgba(255,209,102,0.7), 0 0 48px rgba(255,209,102,0.3), 0 6px 16px rgba(0,0,0,0.55)"
              : "inset 0 1px 0 rgba(255,255,255,0.06), 0 3px 10px rgba(0,0,0,0.4)",
            transition: "all 0.2s ease", overflow: "hidden", flexShrink: 0,
          }}
          onMouseEnter={(e) => {
            if (!isSel) {
              e.currentTarget.style.borderColor = "rgba(168,85,247,0.75)";
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.1), 0 8px 20px rgba(0,0,0,0.5), 0 0 18px rgba(168,85,247,0.25)";
            }
          }}
          onMouseLeave={(e) => {
            if (!isSel) {
              e.currentTarget.style.borderColor = "rgba(148,94,255,0.3)";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.06), 0 3px 10px rgba(0,0,0,0.35)";
            }
          }}
        >
          {songItem && (
            <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: `url('https://flagcdn.com/w160/${songItem.cc}.png')`, backgroundSize: "cover", backgroundPosition: "center", filter: isSel ? "saturate(1.25) contrast(1.1) brightness(1.05)" : "saturate(1.1) contrast(1.05) brightness(0.85)", transition: "filter 0.2s ease", pointerEvents: "none", zIndex: 0 }} />
          )}
          <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: isSel ? "radial-gradient(circle at 50% 40%, rgba(255,209,102,0.15) 0%, rgba(20,10,45,0.55) 55%, rgba(10,5,22,0.95) 100%)" : "radial-gradient(circle at 50% 40%, rgba(0,0,0,0.05) 0%, rgba(10,5,22,0.55) 60%, rgba(5,3,15,0.95) 100%)", pointerEvents: "none", zIndex: 1, transition: "background 0.2s ease" }} />
          <div style={{ position: "absolute", top: 4, left: 4, fontSize: "0.6rem", fontWeight: 900, fontFamily: "var(--display)", padding: "2px 6px", borderRadius: 6, background: isSel ? "linear-gradient(135deg, #ffd166, #ffae00)" : "rgba(5,3,15,0.85)", color: isSel ? "#1d1d1d" : "var(--ink)", border: isSel ? "1px solid #fff6cc" : "1px solid rgba(255,255,255,0.2)", letterSpacing: "0.04em", lineHeight: 1.2, zIndex: 3, boxShadow: isSel ? "0 0 10px rgba(255,209,102,0.6)" : "0 1px 3px rgba(0,0,0,0.6)" }}>{startNumber}</div>
          {isNextItem && (
            <>
              <div style={{ position: "absolute", top: 6, right: 8, zIndex: 4, padding: "2px 9px", borderRadius: 999, fontFamily: "var(--display)", fontSize: "0.52rem", fontWeight: 800, letterSpacing: "0.18em", color: "#fff", background: "rgba(8,4,20,0.75)", border: "1px solid rgba(255,255,255,0.3)" }}>AKTUELL</div>
              <div style={{ position: "absolute", left: 12, right: 12, bottom: 10, zIndex: 4, textAlign: "left", minWidth: 0 }}>
                <div style={{ fontWeight: 800, fontSize: "1rem", lineHeight: 1.15, color: "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", textShadow: "0 1px 3px rgba(0,0,0,0.95), 0 0 10px rgba(0,0,0,0.8)" }}>{esc(songItem.title)}</div>
                <div style={{ fontSize: "0.76rem", lineHeight: 1.2, color: "#e6dcf7", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", textShadow: "0 1px 3px rgba(0,0,0,0.95), 0 0 8px rgba(0,0,0,0.8)" }}>{esc(songItem.artist)}</div>
              </div>
            </>
          )}
          {songItem && !isNextItem && (
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 7, textAlign: "center", zIndex: 3, fontFamily: "var(--display)", fontSize: "0.62rem", fontWeight: 800, letterSpacing: "0.16em", color: isSel ? "#fff6cc" : "rgba(255,255,255,0.85)", textShadow: "0 1px 3px rgba(0,0,0,0.95), 0 0 8px rgba(0,0,0,0.8)" }}>{esc(getIso3(songItem.cc))}</div>
          )}
          {isAQItem && !isSel && (
            <div style={{ position: "absolute", bottom: 4, right: 4, fontSize: "0.55rem", fontWeight: 900, fontFamily: "var(--display)", padding: "1px 5px", borderRadius: 4, background: "linear-gradient(135deg, #3b82f6, #1e40af)", color: "#dbeafe", border: "1px solid rgba(96,165,250,0.7)", letterSpacing: "0.08em", lineHeight: 1.2, zIndex: 3, boxShadow: "0 0 6px rgba(59,130,246,0.5)" }}>AQ</div>
          )}
          {isSel && (
            <div style={{ position: "absolute", bottom: 0, right: 0, width: 0, height: 0, borderStyle: "solid", borderWidth: "0 0 20px 20px", borderColor: "transparent transparent var(--gold) transparent", zIndex: 4 }} />
          )}
        </div>
      );
    });

    // ---- Current Song Display ----
    let currentSongDisplay;
    if (s) {
      currentSongDisplay = (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", width: "100%", position: "relative", zIndex: 1, paddingTop: 10 }}>
          <div className="live-cc-badge">{esc(getIso3(s.cc))}</div>
          <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            {placeBadges.length > 0 && (
              <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap", justifyContent: "center" }}>{placeBadges}</div>
            )}
            <div style={{ fontSize: "0.78rem", color: "var(--gold)", fontWeight: 800, marginBottom: 8, letterSpacing: "0.12em", textTransform: "uppercase", textShadow: "0 1px 2px rgba(0,0,0,0.8), 0 0 8px rgba(255,209,102,0.3)" }}>
              {sh === "final" ? `● Now Playing · Startnummer ${displayNumber}` : (isCurrentAQ ? "● Now Playing · Auto Qualifier" : `● Now Playing · Startnummer ${displayNumber}`)}
            </div>
            <h2 style={{ fontSize: "2.5rem", margin: "0 0 6px", paddingBottom: "4px", fontWeight: 800, letterSpacing: "-0.02em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", color: "#fff", lineHeight: 1.2, textShadow: "0 1px 2px rgba(0,0,0,0.85)" }}>{esc(s.title)}</h2>
            <p style={{ fontSize: "1.2rem", color: "#d8cdf0", margin: 0, paddingBottom: "6px", fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: 1.3, textShadow: "0 1px 2px rgba(0,0,0,0.8)" }}>{esc(s.artist)} · {esc(CN[s.cc] || s.cc.toUpperCase())}</p>
          </div>
        </div>
      );
    } else {
      currentSongDisplay = (
        <div style={{ flex: 1, textAlign: "center", padding: 14 }}>
          <h3>Startnummer {liveIdx + 1}</h3>
          <p className="empty" style={{ margin: "4px 0 14px" }}>Kein Song zugewiesen.</p>
          <button className="primary" onClick={() => openDialog("picker", { entryId: currentEntry.id })}>＋ Song hinzufügen</button>
        </div>
      );
    }

    const liveFlagUrl = s ? "https://flagcdn.com/" + s.cc + ".svg" : "";

    return (
      <>
        <div className="live-mode-banner" style={{ padding: "0", background: "transparent", border: "none", boxShadow: "none" }}>
          <div style={{ position: "relative" }}>
            <div
              key={liveIdx}
              className={"live-song-slide " + (liveDirection > 0 ? "from-right" : "from-left")}
              style={{
                position: "relative",
                minHeight: "300px",
                borderRadius: 28,
                overflow: "hidden",
                border: "1.5px solid rgba(255,209,102,0.55)",
                boxShadow:
                  "inset 0 2px 0 rgba(255,255,255,0.12), inset 0 -4px 24px rgba(0,0,0,0.6), inset 0 0 60px rgba(255,209,102,0.08), 0 16px 40px rgba(0,0,0,0.6), 0 0 48px rgba(255,209,102,0.18)",
                backgroundColor: "#0a0516",
              }}
            >
              {s && (
                <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: liveFlagUrl ? `url('${liveFlagUrl}')` : "none", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat", filter: "saturate(1.25) contrast(1.08) brightness(0.95)", pointerEvents: "none", zIndex: 0 }} />
              )}
              <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, rgba(5,3,15,0.35) 0%, rgba(5,3,15,0.7) 60%, rgba(5,3,15,0.92) 100%)", pointerEvents: "none", zIndex: 1 }} />
              <div style={{ position: "absolute", top: 16, left: 18, zIndex: 5, display: "inline-flex", alignItems: "center", gap: 8, padding: "5px 12px 5px 10px", borderRadius: 999, background: "rgba(5,3,15,0.7)", border: "1px solid rgba(255,45,149,0.35)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08), 0 2px 8px rgba(0,0,0,0.4)", pointerEvents: "none" }}>
                <div className="live-dot" style={{ width: 10, height: 10, border: "2px solid var(--bg)", boxShadow: "0 0 10px rgba(255,45,149,0.9), 0 0 20px rgba(255,45,149,0.4)" }} title="Live" />
                <span style={{ fontFamily: "var(--display)", fontWeight: 900, fontSize: "0.7rem", letterSpacing: "0.16em", color: "var(--red)", textShadow: "0 0 8px rgba(255,45,149,0.8)" }}>LIVE</span>
              </div>
              <div style={{ position: "absolute", top: 16, right: 16, display: "flex", gap: 10, zIndex: 5 }}>
                <button
                  onClick={A_prevLive}
                  title="Vorheriger Song"
                  style={{
                    width: 46, height: 46, borderRadius: "50%",
                    background: "linear-gradient(145deg, rgba(40,24,82,0.85) 0%, rgba(10,5,22,0.95) 100%)",
                    color: "#fff", fontWeight: 800, fontSize: "1.05rem",
                    border: "1.5px solid rgba(255,209,102,0.35)",
                    cursor: "pointer", display: "grid", placeItems: "center", padding: 0,
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12), 0 6px 18px rgba(0,0,0,0.55)",
                    backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)",
                    transition: "transform 0.18s ease, border-color 0.18s ease, background 0.18s ease, box-shadow 0.18s ease",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px) scale(1.05)"; e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.background = "linear-gradient(145deg, rgba(255,209,102,0.28) 0%, rgba(40,24,82,0.95) 100%)"; e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.2), 0 8px 22px rgba(0,0,0,0.6), 0 0 22px rgba(255,209,102,0.45)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0) scale(1)"; e.currentTarget.style.borderColor = "rgba(255,209,102,0.35)"; e.currentTarget.style.background = "linear-gradient(145deg, rgba(40,24,82,0.85) 0%, rgba(10,5,22,0.95) 100%)"; e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.12), 0 6px 18px rgba(0,0,0,0.55)"; }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.6))" }}>
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <button
                  onClick={A_nextLive}
                  title="Nächster Song"
                  style={{
                    width: 46, height: 46, borderRadius: "50%",
                    background: "linear-gradient(145deg, rgba(255,209,102,0.22) 0%, rgba(30,18,60,0.95) 100%)",
                    color: "#fff", fontWeight: 800, fontSize: "1.05rem",
                    border: "1.5px solid rgba(255,209,102,0.55)",
                    cursor: "pointer", display: "grid", placeItems: "center", padding: 0,
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.15), 0 6px 18px rgba(0,0,0,0.55), 0 0 16px rgba(255,209,102,0.15)",
                    backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)",
                    transition: "transform 0.18s ease, border-color 0.18s ease, background 0.18s ease, box-shadow 0.18s ease",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px) scale(1.05)"; e.currentTarget.style.borderColor = "#fff6cc"; e.currentTarget.style.background = "linear-gradient(145deg, rgba(255,209,102,0.35) 0%, rgba(40,24,82,0.95) 100%)"; e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.25), 0 8px 22px rgba(0,0,0,0.6), 0 0 28px rgba(255,209,102,0.55)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0) scale(1)"; e.currentTarget.style.borderColor = "rgba(255,209,102,0.55)"; e.currentTarget.style.background = "linear-gradient(145deg, rgba(255,209,102,0.22) 0%, rgba(30,18,60,0.95) 100%)"; e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.15), 0 6px 18px rgba(0,0,0,0.55), 0 0 16px rgba(255,209,102,0.15)"; }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.6))" }}>
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
              <div style={{ position: "relative", zIndex: 2, padding: "64px 40px 44px", minHeight: "300px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
                {s ? (
                  <>
                    {/* Titel + Artist exakt mittig über absolute Positionierung */}
                    <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, width: "calc(100% - 80px)", maxWidth: "100%" }}>
                      <h2 style={{ fontSize: "clamp(2rem, calc(4.5 * var(--vw)), 3rem)", margin: 0, fontWeight: 800, letterSpacing: "-0.025em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", color: "#fff", lineHeight: 1.15, maxWidth: "100%", filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.55)) drop-shadow(0 2px 10px rgba(0,0,0,0.65)) drop-shadow(0 4px 24px rgba(0,0,0,0.5))" }}>{esc(s.title)}</h2>
                      <p style={{ fontSize: "clamp(0.95rem, calc(1.6 * var(--vw)), 1.15rem)", color: "#e6dcf7", margin: 0, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: 1.4, maxWidth: "100%", filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.55)) drop-shadow(0 2px 8px rgba(0,0,0,0.6)) drop-shadow(0 4px 18px rgba(0,0,0,0.45))" }}>{esc(s.artist)}<span style={{ color: "var(--muted)", margin: "0 8px" }}>·</span>{esc(CN[s.cc] || s.cc.toUpperCase())}</p>
                    </div>
                  </>
                ) : (
                  <div style={{ textAlign: "center", padding: 14 }}>
                    <h3>Startnummer {liveIdx + 1}</h3>
                    <p className="empty" style={{ margin: "4px 0 14px" }}>Kein Song zugewiesen.</p>
                    <button className="primary" onClick={() => openDialog("picker", { entryId: currentEntry.id })}>＋ Song hinzufügen</button>
                  </div>
                )}

                {/* META – Startnummer unten LINKS */}
                {s && (
                  <div
                    style={{
                      position: "absolute",
                      left: 24,
                      bottom: 22,
                      zIndex: 3,
                    }}
                  >
                    {/* Startnummer / AQ – goldene Pill */}
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "8px 16px", borderRadius: 999, background: "linear-gradient(135deg, rgba(255,209,102,0.22) 0%, rgba(30,18,60,0.92) 100%)", border: "1.5px solid rgba(255,209,102,0.6)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12), 0 6px 18px rgba(0,0,0,0.55), 0 0 22px rgba(255,209,102,0.2)", backdropFilter: "blur(4px)", WebkitBackdropFilter: "blur(4px)" }}>
                      <span style={{ fontFamily: "var(--display)", fontSize: "0.62rem", fontWeight: 800, letterSpacing: "0.14em", color: "var(--gold)", textTransform: "uppercase", opacity: 0.85, filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.7))" }}>{sh === "final" ? "Startnr." : (isCurrentAQ ? "Status" : "Startnr.")}</span>
                      <span style={{ fontFamily: "var(--number-font)", fontSize: "1.5rem", fontWeight: 400, letterSpacing: "0.04em", color: "#fff", lineHeight: 1, filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.7)) drop-shadow(0 0 10px rgba(255,209,102,0.5))" }}>{sh === "final" ? displayNumber : (isCurrentAQ ? "AQ" : displayNumber)}</span>
                    </div>
                  </div>
                )}

                {/* Total & Ø unten MITTE */}
                {s && liveAvg !== null && (
                  <div style={{ position: "absolute", left: "50%", bottom: 18, transform: "translateX(-50%)", zIndex: 3, display: "flex", alignItems: "center", gap: 10 }}>
                    {(() => {
                      const stops = ["#e0233c", "#e0233c", "#ec5a4a", "#f28d80", "#f8bfb5", "#f5f5f5", "#d0ebdc", "#a4dcb6", "#62c68a", "#1aa85e", "#ffd166", "#ffd166", "#a855f7"];
                      const hx = (h) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16));
                      const av = Math.max(1, Math.min(12, liveAvg));
                      const lo = Math.floor(av), hi = Math.min(12, lo + 1), tt = av - lo;
                      const c1 = hx(stops[lo]), c2 = hx(stops[hi]);
                      const aRGB = c1.map((v, k) => Math.round(v + (c2[k] - v) * tt));
                      const aCol = "rgb(" + aRGB.join(",") + ")";
                      const aDeg = Math.round(Math.min(liveAvg / 10, 1) * 360);
                      const overDeg = liveAvg > 10 ? Math.round(Math.min((liveAvg - 10) / 2, 1) * 360) : 0;
                      const aTxt = fmtAvg(liveAvg);
                      return (
                        <>
                          <div style={{ alignSelf: "center", display: "inline-flex", alignItems: "baseline", gap: 8, padding: "7px 18px", borderRadius: 999, background: "rgba(8,4,20,0.72)", border: "1px solid rgba(255,255,255,0.22)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1), 0 6px 16px rgba(0,0,0,0.5)", backdropFilter: "blur(8px)" }}>
                            <span style={{ fontFamily: "var(--display)", fontSize: "0.58rem", fontWeight: 800, letterSpacing: "0.16em", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>Total</span>
                            <span style={{ fontFamily: "var(--number-font)", fontSize: "1.45rem", lineHeight: 1, color: "#fff" }}>{liveSum}</span>
                          </div>
                          {overDeg > 0 ? (
                            <div title={"Durchschnitt – über 10 dank 12 Punkten"} style={{ width: 74, height: 74, borderRadius: "50%", padding: 3, boxSizing: "border-box", flexShrink: 0, background: `conic-gradient(from 0deg, #c084fc 0deg ${overDeg}deg, rgba(255,255,255,0.1) ${overDeg}deg 360deg)`, boxShadow: "0 0 22px rgba(168,85,247,0.55)" }}>
                          <div style={{ width: "100%", height: "100%", borderRadius: "50%", padding: 4, boxSizing: "border-box", flexShrink: 0, background: `conic-gradient(from 0deg, ${aCol} 0deg ${aDeg}deg, rgba(255,255,255,0.12) ${aDeg}deg 360deg)`, boxShadow: `0 0 18px rgba(${aRGB.join(",")},0.4), 0 8px 20px rgba(0,0,0,0.55)` }}>
                            <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: "50%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "radial-gradient(circle at 50% 28%, #34205f 0%, #0c061c 78%)", boxShadow: "inset 0 3px 12px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.12)" }}>
                              <span style={{ fontFamily: "var(--number-font)", fontSize: aTxt.length >= 4 ? "1.15rem" : "1.5rem", lineHeight: 1, color: aCol, textShadow: `0 0 14px rgba(${aRGB.join(",")},0.55), 0 2px 5px rgba(0,0,0,0.75)` }}>{aTxt}</span>
                              <span style={{ fontFamily: "var(--display)", fontSize: "0.4rem", fontWeight: 800, letterSpacing: "0.2em", color: "rgba(255,255,255,0.55)", marginTop: 1 }}>Ø</span>
                            </div>
                          </div>
                            </div>
                          ) : (
                          <div title="Durchschnitt" style={{ width: 64, height: 64, borderRadius: "50%", padding: 4, boxSizing: "border-box", flexShrink: 0, background: `conic-gradient(from 0deg, ${aCol} 0deg ${aDeg}deg, rgba(255,255,255,0.12) ${aDeg}deg 360deg)`, boxShadow: `0 0 18px rgba(${aRGB.join(",")},0.4), 0 8px 20px rgba(0,0,0,0.55)` }}>
                            <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: "50%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "radial-gradient(circle at 50% 28%, #34205f 0%, #0c061c 78%)", boxShadow: "inset 0 3px 12px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.12)" }}>
                              <span style={{ fontFamily: "var(--number-font)", fontSize: aTxt.length >= 4 ? "1.15rem" : "1.5rem", lineHeight: 1, color: aCol, textShadow: `0 0 14px rgba(${aRGB.join(",")},0.55), 0 2px 5px rgba(0,0,0,0.75)` }}>{aTxt}</span>
                              <span style={{ fontFamily: "var(--display)", fontSize: "0.4rem", fontWeight: 800, letterSpacing: "0.2em", color: "rgba(255,255,255,0.55)", marginTop: 1 }}>Ø</span>
                            </div>
                          </div>
                          )}
                        </>
                      );
                    })()}
                    {liveMood && (
                      <div title={"Spanne: " + liveSpread + " Punkte"} style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "7px 16px", borderRadius: 999, fontFamily: "var(--display)", fontSize: "0.6rem", fontWeight: 800, letterSpacing: "0.16em", textTransform: "uppercase", color: liveMood === "Einigkeit" ? "#bbf7d0" : "#fecdd3", background: liveMood === "Einigkeit" ? "rgba(22,101,52,0.55)" : "rgba(136,19,55,0.55)", border: "1px solid " + (liveMood === "Einigkeit" ? "rgba(134,239,172,0.6)" : "rgba(253,164,175,0.6)"), boxShadow: "0 6px 16px rgba(0,0,0,0.5), 0 0 14px " + (liveMood === "Einigkeit" ? "rgba(74,222,128,0.25)" : "rgba(255,77,109,0.25)"), backdropFilter: "blur(8px)" }}>
                        <span style={{ width: 7, height: 7, borderRadius: "50%", background: liveMood === "Einigkeit" ? "#4ade80" : "#ff4d6d" }} />
                        {liveMood}
                      </div>
                    )}
                  </div>
                )}

                {/* META – Platz-Badges unten RECHTS */}
                {s && placeBadges.length > 0 && (
                  <div
                    style={{
                      position: "absolute",
                      right: 24,
                      bottom: 22,
                      zIndex: 3,
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      flexWrap: "wrap",
                      justifyContent: "flex-end",
                    }}
                  >
                    {placeBadges.map((badge, bi) => {
                      const badgeClass = badge.props.className || "";
                      const isGold = badgeClass.includes("gold");
                      const isSilver = badgeClass.includes("silver");
                      const isBronze = badgeClass.includes("bronze");
                      const palette = isGold ? { grad: "linear-gradient(135deg, #ffd166 0%, #ffae00 100%)", fg: "#1d1d1d", br: "#fff6cc", glow: "rgba(255,209,102,0.55)" } : isSilver ? { grad: "linear-gradient(135deg, #ffffff 0%, #a3a3a3 100%)", fg: "#1d1d1d", br: "#ffffff", glow: "rgba(229,229,229,0.45)" } : isBronze ? { grad: "linear-gradient(135deg, #f5c896 0%, #cd7f32 100%)", fg: "#2a1500", br: "#f5c896", glow: "rgba(205,127,50,0.5)" } : { grad: "linear-gradient(135deg, rgba(40,24,82,0.95) 0%, rgba(20,10,45,1) 100%)", fg: "#fff", br: "rgba(255,255,255,0.25)", glow: "rgba(0,0,0,0.4)" };
                      const label = badge.props.children[0]?.props?.children || "";
                      const value = badge.props.children[1]?.props?.children || "";
                      return (
                        <div key={bi} style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 999, background: palette.grad, border: `1.5px solid ${palette.br}`, boxShadow: `inset 0 1px 0 rgba(255,255,255,0.35), 0 6px 18px rgba(0,0,0,0.55), 0 0 20px ${palette.glow}` }}>
                          <span style={{ fontFamily: "var(--display)", fontSize: "0.62rem", fontWeight: 800, letterSpacing: "0.14em", textTransform: "uppercase", color: palette.fg, opacity: 0.85 }}>{label}</span>
                          <span style={{ fontFamily: "var(--number-font)", fontSize: "1.4rem", lineHeight: 1, color: palette.fg, letterSpacing: "0.02em" }}>{value}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div key={"jury-" + liveIdx} className="live-flow-jury" style={{ display: "flex", gap: 10, marginTop: 16, flexWrap: "wrap" }}>{juryBoxes}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 40, marginBottom: 18, paddingBottom: 12, borderBottom: "1px solid rgba(148,94,255,0.2)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 3, height: 22, borderRadius: 3, background: "linear-gradient(to bottom, var(--gold), var(--pink))", boxShadow: "0 0 10px rgba(255,209,102,0.5)" }} />
            <h3 style={{ margin: 0, fontSize: "1.25rem", letterSpacing: "-0.01em" }}>Running Order</h3>
          </div>
          <span style={{ fontSize: "0.7rem", fontWeight: 800, color: "var(--gold)", background: "rgba(255,209,102,0.08)", padding: "4px 12px", borderRadius: 999, border: "1px solid rgba(255,209,102,0.3)", letterSpacing: "0.08em", textShadow: "0 0 8px rgba(255,209,102,0.35)" }}>{list.length} Songs</span>
        </div>
        <div key={"queue-" + liveIdx} className="live-flow-queue" style={{ display: "flex", flexWrap: "wrap", gap: 12, paddingTop: 8, paddingBottom: 12, justifyContent: "flex-start", alignItems: "center" }}>
          {queue}
        </div>

      </>
    );
  };

  // ============================================================
  // RENDER: YEAR VIEW (mit Show-Tabs, Live-Toggle, Battle, SB)
  // ============================================================
  const renderYearView = () => {
    const y = yearObj(ui.yearId);
    if (!y) return renderHome();

    // Falls aktiver Tab nicht existiert → Fallback
    let activeTab = ui.tab;
    if (!y.shows[activeTab] && activeTab !== "overview" && activeTab !== "battle" && activeTab !== "sb" && activeTab !== "stats") {
      activeTab = y.shows.sf1 ? "sf1" : (y.shows.sf2 ? "sf2" : (y.shows.final ? "final" : "overview"));
    }

    const liveActive = isLiveActive();

    // ---- Body ----
    let body;
    if (y.shows[activeTab] && liveActive) body = renderLiveMode(activeTab);
    else if (y.shows[activeTab]) body = renderShowView(activeTab);
    else if (activeTab === "overview") body = renderOverviewTab();
    else if (activeTab === "battle") body = renderBattle();
    else if (activeTab === "sb") body = renderScoreboard();
    else if (activeTab === "stats") body = renderYearStats(y);

    const titleLabel = String(y.year);
    const hasSf1 = !!y.shows.sf1, hasSf2 = !!y.shows.sf2, hasFinal = !!y.shows.final;

    // ---- Kombinierte Host + Jahr-Bubble ----
    const hasHost = !!(y.city || y.hostCc);

    const yearHostBubble = (
      <div 
        className={"year-host-bubble" + (contestType(y) !== "esc" ? " type-" + contestType(y) : "")} 
        onClick={() => openDialog("editYear")}
        style={{ cursor: "pointer", position: "relative", "--flag-url": y.hostCc ? `url('https://flagcdn.com/w320/${y.hostCc}.png')` : "none" }}
      >
        <span className="year-host-year">{esc(titleLabel)}</span>{!hasHost && typeBadge(y)}
        {hasHost && (
          <>
            <div className="year-host-divider">{typeBadge(y)}</div>
            <div className="year-host-text">
              {y.hostCc && <span className="year-host-cc">{esc(CN[y.hostCc] || y.hostCc.toUpperCase())}</span>}
              {y.city && <span className="year-host-city">{esc(y.city)}</span>}
              <VenueInfo y={y} className="venue-in-bubble" />
            </div>
          </>
        )}
        {/* Hover-Popup für den Hinweis */}
        <div className="year-host-hover-popup">
          ✏️ Klicken zum Bearbeiten
        </div>
      </div>
    );

    // ---- Pfeil-Buttons neben der Jahr+Ort-Bubble ----
    // Helper: alle Jahre chronologisch sortiert (ältestes zuerst)
    const sortedYearsAsc = [...S.years].sort((a, b) => a.year - b.year || a.id.localeCompare(b.id));
    const currentIdx = sortedYearsAsc.findIndex((yy) => yy.id === y.id);
    const prevYear = currentIdx > 0 ? sortedYearsAsc[currentIdx - 1] : null;
    const nextYear = currentIdx >= 0 && currentIdx < sortedYearsAsc.length - 1 ? sortedYearsAsc[currentIdx + 1] : null;

    // Einheitlicher runder Pfeil-Button
    const makeArrowBtn = (direction, targetYear, size = 52) => {
      const isDisabled = !targetYear;
      const icon = direction === "prev" ? (
        <svg width={size < 48 ? 16 : 20} height={size < 48 ? 16 : 20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.6))" }}>
          <polyline points="15 18 9 12 15 6" />
        </svg>
      ) : (
        <svg width={size < 48 ? 16 : 20} height={size < 48 ? 16 : 20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.6))" }}>
          <polyline points="9 18 15 12 9 6" />
        </svg>
      );
      const label = direction === "prev"
        ? (targetYear ? "Vorheriges Jahr (" + targetYear.year + ")" : "Kein früheres Jahr")
        : (targetYear ? "Nächstes Jahr (" + targetYear.year + ")" : "Kein späteres Jahr");

      return (
        <button
          onClick={() => {
            if (!targetYear) return;
            setUi((u) => ({ ...u, yearId: targetYear.id, view: "year", tab: (targetYear.shows.sf1 ? "sf1" : (targetYear.shows.sf2 ? "sf2" : (targetYear.shows.final ? "final" : "overview"))), subTab: "points", sortMode: "order", ovSubTab: "semis", editMode: false, enter: true }));
          }}
          disabled={isDisabled}
          title={label}
          aria-label={label}
          style={{
            display: "inline-grid",
            placeItems: "center",
            width: size,
            height: size,
            padding: 0,
            borderRadius: "50%",
            background: "linear-gradient(145deg, rgba(20,10,45,0.95) 0%, rgba(10,5,22,0.98) 100%)",
            border: "1px solid rgba(148,94,255,0.35)",
            color: "#fff",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 24px rgba(0,0,0,0.5), 0 0 20px rgba(168,85,247,0.12)",
            cursor: isDisabled ? "not-allowed" : "pointer",
            opacity: isDisabled ? 0.3 : 1,
            transition: "transform 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease, opacity 0.15s ease",
            flexShrink: 0,
          }}
          onMouseEnter={(e) => {
            if (isDisabled) return;
            e.currentTarget.style.transform = direction === "prev" ? "translateX(-2px)" : "translateX(2px)";
            e.currentTarget.style.borderColor = "rgba(168,85,247,0.8)";
            e.currentTarget.style.background = "linear-gradient(145deg, rgba(40,24,82,0.98) 0%, rgba(20,10,45,1) 100%)";
            e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.12), 0 10px 28px rgba(0,0,0,0.6), 0 0 28px rgba(168,85,247,0.35)";
          }}
          onMouseLeave={(e) => {
            if (isDisabled) return;
            e.currentTarget.style.transform = "translateX(0)";
            e.currentTarget.style.borderColor = "rgba(148,94,255,0.35)";
            e.currentTarget.style.background = "linear-gradient(145deg, rgba(20,10,45,0.95) 0%, rgba(10,5,22,0.98) 100%)";
            e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 24px rgba(0,0,0,0.5), 0 0 20px rgba(168,85,247,0.12)";
          }}
        >
          {icon}
        </button>
      );
    };

    const yearPinBar = (
      <div className={"year-pinbar" + (isScrolled ? " is-visible" : "")}>
        <div className={"year-pin-bubble" + (contestType(y) !== "esc" ? " type-" + contestType(y) : "")} onClick={() => openDialog("editYear")} title="Klicken zum Bearbeiten" style={{ "--flag-url": y.hostCc ? `url('https://flagcdn.com/w320/${y.hostCc}.png')` : "none" }}>
          <span className="year-pin-year">{esc(titleLabel)}</span>{typeBadge(y)}
          {hasHost && <div className="year-pin-divider"></div>}
          {hasHost && (
            <div className="year-pin-text">
              {y.hostCc && <span className="year-pin-cc">{esc(CN[y.hostCc] || y.hostCc.toUpperCase())}</span>}
              {y.city && <span className="year-pin-city">{esc(y.city)}</span>}
            </div>
          )}
        </div>
      </div>
    );

    const headerSection = (
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <img
          src="./ESCLOGO.png"
          alt="Eurovision Song Contest"
          style={{
            display: "block",
            margin: "0 auto 16px",
            height: 90,
            width: "auto",
            filter: "drop-shadow(0 4px 16px rgba(0,0,0,0.5)) drop-shadow(0 0 16px rgba(255,45,149,0.15)) drop-shadow(0 0 6px rgba(255,209,102,0.15))",
          }}
        />
        <div style={{ display: "inline-flex", alignItems: "center", gap: 14, paddingTop: 18 }}>
          {makeArrowBtn("prev", prevYear)}
          {yearHostBubble}
          {makeArrowBtn("next", nextYear)}
        </div>
      </div>
    );

    const liveBtnStyle = liveActive
      ? { 
          background: "rgba(255,255,255,0.04)", 
          color: "var(--muted)", 
          borderColor: "rgba(148,94,255,0.25)", 
          fontWeight: 600, 
          fontSize: "0.82rem",
          padding: "7px 14px",
          opacity: 0.75,
        }
      : { 
          background: "linear-gradient(135deg, rgba(255,45,149,0.14) 0%, rgba(168,85,247,0.1) 100%)", 
          color: "#ffd6ea", 
          borderColor: "rgba(255,45,149,0.35)", 
          fontWeight: 700,
          fontSize: "0.85rem",
          padding: "8px 18px",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08), 0 2px 8px rgba(255,45,149,0.12)",
        };

    const st = S.liveState[ui.yearId] || {};
    const liveActiveTab = st.activeTab;

    const showTabs = (
      <div className="tabs">
        {hasSf1 && <button style={{ width: 130 }} className={(ui.tab === "sf1" ? "on" : "") + (liveActiveTab === "sf1" ? " live-active" : "")} onClick={() => A_tab("sf1")}>Semi-final 1</button>}
        {hasSf2 && <button style={{ width: 130 }} className={(ui.tab === "sf2" ? "on" : "") + (liveActiveTab === "sf2" ? " live-active" : "")} onClick={() => A_tab("sf2")}>Semi-final 2</button>}
        {hasFinal && <button style={{ width: 130 }} className={(ui.tab === "final" ? "on" : "") + (liveActiveTab === "final" ? " live-active" : "") + " final-tab"} onClick={() => A_tab("final")}>Grand Final</button>}
      </div>
    );

    // Datum formatieren für die Mitte
    const fmtTabDate = (iso) => {
      if (!iso) return "";
      const d = new Date(iso + "T00:00:00");
      if (isNaN(d)) return "";
      const months = ["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"];
      return d.getDate() + ". " + months[d.getMonth()] + " " + d.getFullYear();
    };
    const dates = y.showDates || {};
    const activeDate = dates[ui.tab] || null;

    const tabNav = (
      <div style={{ marginBottom: 20 }}>
        
        {/* Eine durchgehende Leiste: Links Show-Tabs, Mitte Live, Rechts Stats-Tabs */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16, width: "100%" }}>
          
          {/* LINKS: Show-Tabs (nimmt 1/3 Platz ein) */}
          <div style={{ flex: 1, display: "flex", justifyContent: "flex-start" }}>{showTabs}</div>

          {/* MITTE: Live-Modus Button (zentriert) */}
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 10, flexShrink: 0 }}>
            {y.shows[ui.tab] && liveActive && (
              <button className={"pd-hide-btn" + (S.livePredictionMode ? " on" : "")} onClick={() => updateS((prev) => ({ ...prev, livePredictionMode: !prev.livePredictionMode }))} title="Predictions dieser Show für alle anzeigen" style={{ height: 38 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.2" fill="currentColor" /></svg>
                <span>Predictions</span>
              </button>
            )}
            {y.shows[ui.tab] && (
              <button 
                onClick={A_toggleLiveMode} 
                style={liveBtnStyle}
                onMouseEnter={(e) => {
                  if (liveActive) {
                    e.currentTarget.style.opacity = "1";
                    e.currentTarget.style.borderColor = "rgba(255,77,109,0.6)";
                    e.currentTarget.style.color = "#ffb3c1";
                  } else {
                    e.currentTarget.style.transform = "translateY(-1px)";
                    e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.12), 0 4px 14px rgba(255,45,149,0.22)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (liveActive) {
                    e.currentTarget.style.opacity = "0.75";
                    e.currentTarget.style.borderColor = "rgba(148,94,255,0.25)";
                    e.currentTarget.style.color = "var(--muted)";
                  } else {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.08), 0 2px 8px rgba(255,45,149,0.12)";
                  }
                }}
                title={liveActive ? "Live-Modus verlassen" : "Live-Modus starten"}
              >
                {liveActive ? (
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6, opacity: 0.9 }}>
                    <span style={{ fontSize: "0.7rem", letterSpacing: "0.1em" }}>●</span>
                    <span style={{ fontSize: "0.78rem", letterSpacing: "0.04em" }}>Live verlassen</span>
                  </span>
                ) : (
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
                    <span style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: "var(--red)", boxShadow: "0 0 8px var(--red)" }}></span>
                    <span style={{ letterSpacing: "0.03em" }}>Live Mode</span>
                  </span>
                )}
              </button>
            )}
          </div>

          {/* RECHTS: Stats-Tabs (nimmt 1/3 Platz ein) */}
          <div style={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
            <div className="tabs">
              <button style={{ width: 130 }} className={ui.tab === "battle" ? "on" : ""} onClick={() => A_tab("battle")}>Predictions</button>
              <button style={{ width: 130 }} className={ui.tab === "sb" ? "on" : ""} onClick={() => A_tab("sb")}>Scoreboard</button>
              <button style={{ width: 130 }} className={ui.tab === "stats" ? "on" : ""} onClick={() => A_tab("stats")}>Statistics</button>
            </div>
          </div>
        </div>

        {/* Datum + Uhrzeit: edler Badge im Stil der Jahr+Ort-Bubble */}
        {(ui.tab === "sf1" || ui.tab === "sf2" || ui.tab === "final") && dates[ui.tab] && (
          <div style={{ textAlign: "center", margin: "14px 0 12px" }}>
            <div className="tb-date" style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              padding: "8px 20px 8px 10px",
              borderRadius: 999,
              background: "linear-gradient(145deg, rgba(20,10,45,0.95) 0%, rgba(10,5,22,0.98) 100%)",
              border: "1px solid rgba(148,94,255,0.35)",
              boxShadow:
                "inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 24px rgba(0,0,0,0.5), 0 0 20px rgba(168,85,247,0.12)",
              transition: "all 0.2s ease",
            }}>
              {/* Icon */}
              <div className="tb-date-ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="3" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg></div>

              {/* Datum */}
              <span style={{
                fontFamily: "var(--display)",
                fontSize: "1rem",
                fontWeight: 800,
                letterSpacing: "-0.01em",
                color: "#ffffff",
                textShadow: "0 2px 4px rgba(0,0,0,0.8)",
                whiteSpace: "nowrap",
              }}>
                {fmtTabDate(dates[ui.tab])}
              </span>

              {/* Eleganter Trenner */}
              <div style={{
                width: 1,
                height: 22,
                background: "linear-gradient(to bottom, transparent, rgba(148,94,255,0.5), transparent)",
                flexShrink: 0,
              }} />

              {/* Uhrzeit */}
              <span style={{
                display: "inline-flex",
                alignItems: "baseline",
                gap: 6,
                whiteSpace: "nowrap",
              }}>
                <span style={{
                  fontFamily: "var(--number-font)",
                  fontSize: "1.05rem",
                  color: "var(--violet)",
                  letterSpacing: "0.03em",
                  textShadow: "0 0 8px rgba(168,85,247,0.4)",
                  lineHeight: 1,
                }}>
                  {(dates[ui.tab + "Time"] || "21:00")}
                </span>
                <span style={{
                  fontFamily: "var(--display)",
                  fontSize: "0.6rem",
                  fontWeight: 800,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "var(--violet)",
                  textShadow: "0 0 8px rgba(168,85,247,0.4)",
                }}>Uhr</span>
              </span>
            </div>
          </div>
        )}

        {/* Trennlinie */}
        <div style={{ borderBottom: "1px solid var(--line)", marginBottom: 16 }} />
      </div>
    );

    return (
      <>
        {yearPinBar}
        {headerSection}
        {tabNav}
        <div className="tab-body" key={ui.tab}>{body}</div>
      </>
    );
  };

  // ============================================================
  // RENDER: SWITCHER (Scoreboard Show-Auswahl)
  // ============================================================
  const renderSwitcher = () => {
    const y = yearObj(ui.yearId);
    if (!y) return null;
    const btns = [];
    for (const sh in SHOWS) {
      if (y.shows[sh]) {
        btns.push(
          <button key={sh} className={ui.sbShow === sh ? "on" : ""} onClick={() => setUi((u) => ({ ...u, sbShow: sh }))}>{SHOWS[sh]}</button>
        );
      }
    }
    btns.push(
      <button key="all" className={ui.sbShow === "all" ? "on" : ""} onClick={() => setUi((u) => ({ ...u, sbShow: "all" }))}>All Songs</button>
    );
    return <div className="seg">{btns}</div>;
  };

      // ============================================================
  // RENDER: YEAR STATS TAB
  // ============================================================
  const renderYearStats = (y) => {
    const jury = S.jury;
    const jColor = (id) => {
      const i = jury.findIndex((j) => j.id === id);
      return JCOL[(i < 0 ? 0 : i) % JCOL.length];
    };
    const titleLabel = String(y.year);

    const sectionTitle = (text, first) => (
      <div style={{ display: "flex", alignItems: "center", gap: 12, margin: first ? "0 0 16px" : "34px 0 16px" }}>
        <div style={{ width: 3, height: 20, borderRadius: 3, background: "linear-gradient(to bottom, var(--gold), var(--pink))", boxShadow: "0 0 10px rgba(255,209,102,0.5)" }} />
        <h3 style={{ margin: 0, fontSize: "1.1rem", letterSpacing: "-0.01em" }}>{text}</h3>
      </div>
    );
    const subHead = (text, color) => (
      <div style={{ fontFamily: "var(--display)", fontSize: "0.72rem", fontWeight: 800, letterSpacing: "0.14em", textTransform: "uppercase", color: color || "var(--muted)", margin: "0 0 8px 4px" }}>{text}</div>
    );
    const StatCard = ({ icon, title, value, subtitle, accent }) => (
      <div style={{
        background: "linear-gradient(145deg, rgba(30,18,60,0.95) 0%, rgba(15,8,32,0.98) 100%)",
        border: `1px solid ${accent || "rgba(94,58,168,0.4)"}`,
        borderRadius: 18,
        padding: "16px 18px",
        display: "flex",
        flexDirection: "column",
        gap: 6,
        boxShadow: accent
          ? `inset 0 1px 0 rgba(255,255,255,0.06), 0 4px 16px rgba(0,0,0,0.4), 0 0 16px ${accent}22`
          : "inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: "1.3rem", filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.5))" }}>{icon}</span>
          <span style={{ fontSize: "0.68rem", fontWeight: 800, color: "var(--muted)", letterSpacing: "0.12em", textTransform: "uppercase" }}>{title}</span>
        </div>
        <div style={{ fontFamily: "var(--display)", fontSize: "1.4rem", fontWeight: 800, color: accent || "var(--ink)", letterSpacing: "-0.01em", lineHeight: 1.2, textShadow: accent ? `0 0 12px ${accent}66` : "none" }}>{value}</div>
        {subtitle && <div style={{ fontSize: "0.76rem", color: "var(--muted)", fontWeight: 500, lineHeight: 1.35 }}>{subtitle}</div>}
      </div>
    );
    const pageHead = (
      <div style={{ textAlign: "center", margin: "8px 0 26px" }}>
        <h2 style={{ margin: "0 0 6px", fontSize: "1.9rem" }}>📊 Statistiken {titleLabel}{typeBadge(y)}</h2>
        <p className="hint" style={{ margin: 0 }}>Rekorde, Profile und Vergleiche aus diesem Wettbewerb.</p>
      </div>
    );

    // ---------- Songs des Jahres (jeder Song nur einmal, ohne DQ) ----------
    const seen = new Set();
    const songs = [];
    for (const shKey in y.shows) {
      for (const entry of (y.shows[shKey] || [])) {
        if (!entry.songId || entry.dq || seen.has(entry.songId)) continue;
        const song = songById(entry.songId);
        if (!song) continue;
        seen.add(entry.songId);
        const boy = isBoycotted(entry.songId);
        const rr = boy ? {} : getRatings(entry);
        const pts = [];
        jury.forEach((j) => { if (rr[j.id]) pts.push({ jid: j.id, v: rr[j.id] }); });
        const sum = pts.reduce((a, p) => a + p.v, 0);
        songs.push({ song, entry, boy, pts, sum, avg: pts.length ? sum / pts.length : null });
      }
    }
    const rated = songs.filter((s) => s.pts.length > 0);

    if (!rated.length) {
      return (
        <>
          {pageHead}
          <div style={{ padding: "26px 20px", borderRadius: 18, textAlign: "center", color: "var(--muted)", fontSize: "0.95rem", background: "linear-gradient(145deg, rgba(25,14,52,0.95) 0%, rgba(10,5,22,0.98) 100%)", border: "1px dashed rgba(148,94,255,0.3)" }}>
            Noch keine Bewertungen in diesem Jahr – sobald Punkte eingetragen sind, erscheinen hier die Statistiken.
          </div>
        </>
      );
    }

    const byAvg = (a, b) => (b.avg - a.avg) || (b.sum - a.sum);
    const ranked = rated.slice().sort(byAvg);
    const VALS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12];

    const allVals = [];
    rated.forEach((s) => s.pts.forEach((p) => allVals.push(p.v)));
    const totalRatings = allVals.length;
    const overallAvg = allVals.reduce((a, b) => a + b, 0) / totalRatings;
    const twelves = allVals.filter((v) => v === 12).length;
    const overallDist = {};
    VALS.forEach((v) => { overallDist[v] = 0; });
    allVals.forEach((v) => { if (overallDist[v] !== undefined) overallDist[v]++; });
    const maxDist = Math.max(1, ...VALS.map((v) => overallDist[v]));

    // ---------- Rekorde ----------
    const best = ranked[0];
    const worst = ranked.length > 1 ? ranked[ranked.length - 1] : null;
    let mostTwelves = null, mostOnes = null;
    rated.forEach((s) => {
      const c12 = s.pts.filter((p) => p.v === 12).length;
      const c1 = s.pts.filter((p) => p.v === 1).length;
      if (c12 > 0 && (!mostTwelves || c12 > mostTwelves.c)) mostTwelves = { s, c: c12 };
      if (c1 > 0 && (!mostOnes || c1 > mostOnes.c)) mostOnes = { s, c: c1 };
    });
    const spreadOf = (s) => {
      const hi = s.pts.reduce((m, p) => (p.v > m.v ? p : m), s.pts[0]);
      const lo = s.pts.reduce((m, p) => (p.v < m.v ? p : m), s.pts[0]);
      return { spread: hi.v - lo.v, hi, lo };
    };
    let polar = null, agreed = null;
    rated.filter((s) => s.pts.length >= 2).forEach((s) => {
      const sp = spreadOf(s);
      if (!polar || sp.spread > polar.sp.spread) polar = { s, sp };
      if (!agreed || sp.spread < agreed.sp.spread || (sp.spread === agreed.sp.spread && s.pts.length > agreed.s.pts.length)) agreed = { s, sp };
    });
    const over40 = ranked.filter((s) => s.sum >= 40);
    const over35 = ranked.filter((s) => s.sum >= 35).length;
    const under15 = ranked.filter((s) => s.sum < 15).length;

    const recordCards = [];
    recordCards.push({ icon: "👑", title: "Höchste Wertung", value: "Ø " + best.avg.toFixed(1), subtitle: best.song.title + " – " + best.song.artist + " · " + best.sum + " Pts", accent: "var(--gold)" });
    if (worst) recordCards.push({ icon: "📉", title: "Niedrigste Wertung", value: "Ø " + worst.avg.toFixed(1), subtitle: worst.song.title + " – " + worst.song.artist + " · " + worst.sum + " Pts", accent: "#ff6b9d" });
    if (mostTwelves) recordCards.push({ icon: "💜", title: "Meiste 12er", value: mostTwelves.c + " × 12", subtitle: mostTwelves.s.song.title + " – " + mostTwelves.s.song.artist, accent: "var(--violet)" });
    if (mostOnes) recordCards.push({ icon: "💔", title: "Meiste 1er", value: mostOnes.c + " × 1", subtitle: mostOnes.s.song.title + " – " + mostOnes.s.song.artist, accent: "#f97316" });
    if (polar) recordCards.push({ icon: "⚡", title: "Polarisierendster Song", value: "±" + polar.sp.spread, subtitle: polar.s.song.title + " · " + jname(polar.sp.hi.jid) + " " + polar.sp.hi.v + " vs. " + jname(polar.sp.lo.jid) + " " + polar.sp.lo.v, accent: "var(--pink)" });
    if (agreed && polar && agreed.s.song.id !== polar.s.song.id) recordCards.push({ icon: "🤝", title: "Einigster Song", value: agreed.sp.spread === 0 ? "Einstimmig" : "±" + agreed.sp.spread, subtitle: agreed.s.song.title + " · " + agreed.s.pts.length + " Bewertungen", accent: "var(--green)" });
    recordCards.push({ icon: "💯", title: "Punkte-Club", value: over35 + (over35 === 1 ? " Song" : " Songs"), subtitle: "ab 35 Pts · davon " + over40.length + " ab 40", accent: "var(--cyan)" });
    recordCards.push({ icon: "🧊", title: "Keller", value: under15 + (under15 === 1 ? " Song" : " Songs"), subtitle: "unter 15 Pts", accent: "#93c5fd" });

    // ---------- Top 5 / Flop 3 ----------
    const flop = ranked.length > 5 ? ranked.slice(Math.max(5, ranked.length - 3)).reverse() : [];
    const songRow = (x, rank, mode) => {
      const top1 = mode === "top" && rank === 1;
      return (
        <div key={x.song.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 12px", borderRadius: 12, background: top1 ? "linear-gradient(135deg, rgba(255,209,102,0.16) 0%, rgba(15,8,32,0.95) 100%)" : "rgba(10,5,22,0.55)", border: top1 ? "1px solid rgba(255,209,102,0.45)" : "1px solid rgba(94,58,168,0.3)" }}>
          <span style={{ fontFamily: "var(--number-font)", fontSize: "1.1rem", width: 24, textAlign: "center", color: top1 ? "var(--gold)" : (mode === "top" ? "var(--muted)" : "#ffb3c1") }}>{rank}</span>
          <Flag cc={x.song.cc} />
          <div style={{ minWidth: 0, flex: 1, display: "flex", flexDirection: "column", lineHeight: 1.2 }}>
            <span style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: "0.86rem", color: "var(--ink)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{esc(x.song.title)}</span>
            <span style={{ fontSize: "0.7rem", color: "var(--muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{esc(x.song.artist)}</span>
          </div>
          <div style={{ textAlign: "right", lineHeight: 1.1 }}>
            <div style={{ fontFamily: "var(--number-font)", fontSize: "1.15rem", color: top1 ? "var(--gold)" : "var(--cyan)" }}>{x.avg.toFixed(1)}</div>
            <div style={{ fontSize: "0.58rem", fontWeight: 700, color: "var(--muted-dim)", letterSpacing: "0.08em" }}>Σ {x.sum}</div>
          </div>
        </div>
      );
    };

    // ---------- Jury-Profile ----------
    const profiles = jury.map((j) => {
      const mine = [];
      rated.forEach((s) => {
        const p = s.pts.find((q) => q.jid === j.id);
        if (p) mine.push({ s, v: p.v });
      });
      const n = mine.length;
      const avg = n ? mine.reduce((a, m) => a + m.v, 0) / n : null;
      const dist = {};
      VALS.forEach((v) => { dist[v] = 0; });
      mine.forEach((m) => { if (dist[m.v] !== undefined) dist[m.v]++; });
      const hi = n ? mine.reduce((m, x) => (x.v > m.v ? x : m), mine[0]) : null;
      const lo = n ? mine.reduce((m, x) => (x.v < m.v ? x : m), mine[0]) : null;
      let dSum = 0, dN = 0;
      mine.forEach((m) => {
        const others = m.s.pts.filter((q) => q.jid !== j.id);
        if (others.length) {
          dSum += Math.abs(m.v - others.reduce((a, q) => a + q.v, 0) / others.length);
          dN++;
        }
      });
      return { j, n, avg, dist, hi, lo, quirk: dN ? dSum / dN : null };
    });
    const withData = profiles.filter((p) => p.n > 0);
    const strictest = withData.length > 1 ? withData.reduce((m, p) => (p.avg < m.avg ? p : m)) : null;
    const generous = withData.length > 1 ? withData.reduce((m, p) => (p.avg > m.avg ? p : m)) : null;
    const avgBadges = !!(strictest && generous && strictest.avg !== generous.avg);
    const quirkList = withData.filter((p) => p.quirk !== null);
    const quirkiest = quirkList.length > 1 ? quirkList.reduce((m, p) => (p.quirk > m.quirk ? p : m)) : null;

    const profileCard = (p) => {
      const col = jColor(p.j.id);
      const maxC = Math.max(1, ...VALS.map((v) => p.dist[v]));
      const badges = [];
      if (avgBadges && strictest.j.id === p.j.id) badges.push("🧊 Strengster");
      if (avgBadges && generous.j.id === p.j.id) badges.push("🎁 Großzügigster");
      if (quirkiest && quirkiest.j.id === p.j.id) badges.push("🦄 Eigensinnigster");
      const stat = (label, value) => (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "6px 4px", borderRadius: 10, background: "rgba(0,0,0,0.28)" }}>
          <span style={{ fontFamily: "var(--number-font)", fontSize: "1.25rem", lineHeight: 1, color: `rgb(${col})` }}>{value}</span>
          <span style={{ fontSize: "0.52rem", fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)" }}>{label}</span>
        </div>
      );
      return (
        <div key={p.j.id} style={{ borderRadius: 18, padding: "14px 16px 12px", background: `linear-gradient(145deg, rgba(${col},0.12) 0%, rgba(15,8,32,0.98) 70%)`, border: `1px solid rgba(${col},0.45)`, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 16px rgba(0,0,0,0.4)", display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: "1rem", color: `rgb(${col})` }}>{esc(p.j.name)}</span>
            {badges.map((b) => (
              <span key={b} style={{ fontSize: "0.62rem", fontWeight: 800, padding: "2px 8px", borderRadius: 999, color: "var(--ink)", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.14)" }}>{b}</span>
            ))}
          </div>
          {p.n === 0 ? (
            <div style={{ fontSize: "0.8rem", color: "var(--muted)", fontStyle: "italic" }}>Noch keine Bewertungen.</div>
          ) : (
            <>
              <div style={{ display: "flex", gap: 8 }}>
                {stat("Ø Punkte", p.avg.toFixed(1))}
                {stat("Bewertungen", p.n)}
                {stat("Eigensinn", p.quirk === null ? "–" : "±" + p.quirk.toFixed(1))}
              </div>
              <div>
                <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 44 }}>
                  {VALS.map((v) => {
                    const c = p.dist[v];
                    return (
                      <div key={v} title={c + "× " + v} style={{ flex: 1, height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center" }}>
                        <div style={{ width: "100%", height: c ? Math.max(14, (c / maxC) * 100) + "%" : "3px", borderRadius: 4, background: c ? parseStyleString(pc(v)).background : "rgba(255,255,255,0.08)" }} />
                      </div>
                    );
                  })}
                </div>
                <div style={{ display: "flex", gap: 3, marginTop: 3 }}>
                  {VALS.map((v) => <span key={v} style={{ flex: 1, textAlign: "center", fontSize: "0.5rem", fontWeight: 700, color: "var(--muted-dim)" }}>{v}</span>)}
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 3, fontSize: "0.74rem", color: "var(--muted)", lineHeight: 1.3 }}>
                <div>⬆ Höchste: <b style={{ color: "var(--ink)" }}>{esc(p.hi.s.song.title)}</b> ({p.hi.v})</div>
                {p.lo.s.song.id !== p.hi.s.song.id && <div>⬇ Tiefste: <b style={{ color: "var(--ink)" }}>{esc(p.lo.s.song.title)}</b> ({p.lo.v})</div>}
              </div>
            </>
          )}
        </div>
      );
    };

    // ---------- Punkteverteilung ----------
    const distChart = (
      <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 120, padding: "0 4px" }}>
        {VALS.map((v) => {
          const c = overallDist[v];
          return (
            <div key={v} style={{ flex: 1, height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", gap: 4 }}>
              <span style={{ fontFamily: "var(--number-font)", fontSize: "0.9rem", lineHeight: 1, color: c ? "var(--ink)" : "var(--muted-dim)" }}>{c}</span>
              <div style={{ width: "100%", height: c ? Math.max(8, (c / maxDist) * 62) + "%" : "3px", borderRadius: 6, background: c ? parseStyleString(pc(v)).background : "rgba(255,255,255,0.08)" }} />
              <span style={{ fontFamily: "var(--display)", fontSize: "0.7rem", fontWeight: 800, color: "var(--muted)" }}>{v}</span>
            </div>
          );
        })}
      </div>
    );

    // ---------- Shows im Vergleich ----------
    const showStats = Object.keys(SHOWS).filter((k) => y.shows[k]).map((k) => {
      const seenS = new Set();
      let tot = 0, c = 0, ratedS = 0, bestS = null;
      (y.shows[k] || []).forEach((e) => {
        if (!e.songId || e.dq || seenS.has(e.songId)) return;
        const sObj = songs.find((x) => x.song.id === e.songId);
        if (!sObj || sObj.pts.length === 0) return;
        seenS.add(e.songId);
        ratedS++;
        sObj.pts.forEach((p) => { tot += p.v; c++; });
        if (!bestS || sObj.avg > bestS.avg || (sObj.avg === bestS.avg && sObj.sum > bestS.sum)) bestS = sObj;
      });
      return { key: k, avg: c ? tot / c : null, count: c, ratedS, total: (y.shows[k] || []).length, bestS };
    }).filter((x) => x.avg !== null);

    // ---------- Geschmacks-Match ----------
    const pairs = [];
    for (let a = 0; a < jury.length; a++) {
      for (let b = a + 1; b < jury.length; b++) {
        let sum = 0, n = 0;
        rated.forEach((s) => {
          const pa = s.pts.find((q) => q.jid === jury[a].id);
          const pb = s.pts.find((q) => q.jid === jury[b].id);
          if (pa && pb) { sum += Math.abs(pa.v - pb.v); n++; }
        });
        if (n > 0) pairs.push({ a: jury[a], b: jury[b], diff: sum / n, n });
      }
    }
    pairs.sort((p, q) => p.diff - q.diff);
    const pairRow = (p) => {
      let c;
      if (p.diff < 1.5) c = "74,222,128";
      else if (p.diff < 3) c = "34,211,238";
      else if (p.diff < 4.5) c = "255,209,102";
      else if (p.diff < 6) c = "249,115,22";
      else c = "255,77,109";
      const dot = (id) => <span style={{ width: 9, height: 9, borderRadius: "50%", background: `rgb(${jColor(id)})`, boxShadow: `0 0 6px rgba(${jColor(id)},0.7)`, flexShrink: 0 }} />;
      return (
        <div key={p.a.id + "-" + p.b.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "9px 14px", borderRadius: 12, background: `rgba(${c},0.08)`, border: `1px solid rgba(${c},0.35)` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7, minWidth: 170, fontSize: "0.84rem", fontWeight: 700, color: "var(--ink)" }}>
            {dot(p.a.id)}{esc(p.a.name)}<span style={{ color: "var(--muted-dim)" }}>×</span>{dot(p.b.id)}{esc(p.b.name)}
          </div>
          <div style={{ flex: 1, height: 6, borderRadius: 999, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
            <div style={{ width: Math.max(6, 100 - p.diff * 10) + "%", height: "100%", borderRadius: 999, background: `rgb(${c})` }} />
          </div>
          <div style={{ fontFamily: "var(--number-font)", fontSize: "1.05rem", color: `rgb(${c})`, minWidth: 48, textAlign: "right" }}>{p.diff.toFixed(2)}</div>
          <div style={{ fontSize: "0.62rem", fontWeight: 700, color: "var(--muted-dim)", minWidth: 54, textAlign: "right" }}>{p.n} Songs</div>
        </div>
      );
    };

    // ---------- Wir vs. Europa (Grand Final) ----------
    const finalEntries = y.shows.final || [];
    const cmp = rated.map((s) => {
      const fe = finalEntries.find((e) => e.songId === s.song.id && !e.dq);
      return fe && fe.place ? { ...s, place: fe.place } : null;
    }).filter(Boolean);
    let cmpInfo = null;
    if (cmp.length >= 4) {
      const byUs = cmp.slice().sort(byAvg);
      const byReal = cmp.slice().sort((a, b) => a.place - b.place);
      const ourRank = {}, realRank = {};
      byUs.forEach((s, i) => { ourRank[s.song.id] = i + 1; });
      byReal.forEach((s, i) => { realRank[s.song.id] = i + 1; });
      const diffs = cmp.map((s) => ({ s, d: realRank[s.song.id] - ourRank[s.song.id], our: ourRank[s.song.id] }));
      const avgAbs = diffs.reduce((a, x) => a + Math.abs(x.d), 0) / diffs.length;
      const loved = diffs.reduce((m, x) => (x.d > m.d ? x : m), diffs[0]);
      const lessLoved = diffs.reduce((m, x) => (x.d < m.d ? x : m), diffs[0]);
      const ourTop3 = byUs.slice(0, 3).map((s) => s.song.id);
      const hits = byReal.slice(0, 3).filter((s) => ourTop3.indexOf(s.song.id) !== -1).length;
      cmpInfo = { n: cmp.length, avgAbs, loved, lessLoved, hits, ourWinner: byUs[0] };
    }

    // ---------- Prediction-Check (Grand Final) ----------
    const predRows = finalEntries.filter((e) => e.songId && !e.dq && e.place !== undefined && e.place !== null);
    const predStats = jury.map((j) => {
      let sum = 0, n = 0, exact = 0, bad = null;
      predRows.forEach((e) => {
        const v = (S.pred[e.id] || {})[j.id];
        if (v === undefined || v === null) return;
        const d = Math.abs(v - e.place);
        sum += d; n++;
        if (d === 0) exact++;
        if (!bad || d > bad.d) bad = { d, e, v };
      });
      return { j, sum, n, exact, bad, avg: n ? sum / n : null };
    });
    const predActive = predStats.filter((p) => p.n > 0);
    const predWinner = predActive.length > 1 ? predActive.reduce((m, p) => (p.avg < m.avg ? p : m)) : null;

    // ---------- ✕-Tipps (Semis) ----------
    const xStats = jury.map((j) => {
      let correct = 0, total = 0;
      ["sf1", "sf2"].forEach((k) => (y.shows[k] || []).forEach((e) => {
        if (e.place === undefined || e.place === null) return;
        if (getQualPred(e)[j.id] === false) {
          total++;
          if (e.place > 10) correct++;
        }
      }));
      return { j, correct, total };
    }).filter((x) => x.total > 0);

    const glance = [
      { icon: "🎵", label: "Songs bewertet", value: rated.length + " / " + songs.length },
      { icon: "🗳️", label: "Bewertungen", value: String(totalRatings) },
      { icon: "📈", label: "Gesamt-Ø", value: overallAvg.toFixed(2) },
      { icon: "💜", label: "12er vergeben", value: String(twelves) },
    ];

    return (
      <>
        {pageHead}

        {/* === AUF EINEN BLICK === */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 12 }}>
          {glance.map((g) => (
            <div key={g.label} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", borderRadius: 16, background: "linear-gradient(145deg, rgba(30,18,60,0.95) 0%, rgba(15,8,32,0.98) 100%)", border: "1px solid rgba(94,58,168,0.4)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)" }}>
              <span style={{ fontSize: "1.5rem" }}>{g.icon}</span>
              <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
                <span style={{ fontFamily: "var(--number-font)", fontSize: "1.6rem", color: "var(--gold)" }}>{g.value}</span>
                <span style={{ fontSize: "0.62rem", fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--muted)" }}>{g.label}</span>
              </div>
            </div>
          ))}
        </div>

        {/* === REKORDE === */}
        {sectionTitle("🏆 Rekorde")}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
          {recordCards.map((c) => <StatCard key={c.title} icon={c.icon} title={c.title} value={c.value} subtitle={c.subtitle} accent={c.accent} />)}
        </div>

        {/* === TOP 5 / FLOP 3 === */}
        {sectionTitle("⭐ Unser Ranking")}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 18, alignItems: "start" }}>
          <div>
            {subHead("Top 5", "var(--gold)")}
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {ranked.slice(0, 5).map((x, i) => songRow(x, i + 1, "top"))}
            </div>
          </div>
          {flop.length > 0 && (
            <div>
              {subHead("Flop " + flop.length, "#ffb3c1")}
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {flop.map((x) => songRow(x, ranked.indexOf(x) + 1, "flop"))}
              </div>
            </div>
          )}
        </div>

        {/* === JURY-PROFILE === */}
        {sectionTitle("🧑‍⚖️ Jury-Profile")}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: 14 }}>
          {profiles.map((p) => profileCard(p))}
        </div>
        <p className="hint" style={{ margin: "10px 0 0 4px", fontSize: "0.74rem" }}>
          Eigensinn = durchschnittlicher Abstand der eigenen Punkte zum Schnitt der anderen. Je höher, desto weiter weg vom Rest.
        </p>

        {/* === PUNKTEVERTEILUNG === */}
        {sectionTitle("📊 Punkteverteilung")}
        <div style={{ padding: "16px 18px 12px", borderRadius: 18, background: "linear-gradient(145deg, rgba(25,14,52,0.95) 0%, rgba(10,5,22,0.98) 100%)", border: "1px solid rgba(94,58,168,0.3)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)" }}>
          {distChart}
        </div>

        {/* === SHOWS IM VERGLEICH === */}
        {showStats.length > 0 && (
          <>
            {sectionTitle("🎬 Die Shows im Vergleich")}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
              {showStats.map((st) => {
                const isFinal = st.key === "final";
                const accent = isFinal ? "var(--gold)" : "var(--cyan)";
                const pct = Math.max(0, Math.min(100, (st.avg / 12) * 100));
                return (
                  <div key={st.key} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, padding: "16px 18px 14px", borderRadius: 18, background: isFinal ? "linear-gradient(145deg, rgba(80,50,20,0.28) 0%, rgba(15,8,32,0.98) 100%)" : "linear-gradient(145deg, rgba(30,18,60,0.95) 0%, rgba(15,8,32,0.98) 100%)", border: isFinal ? "1px solid rgba(255,209,102,0.4)" : "1px solid rgba(94,58,168,0.4)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 16px rgba(0,0,0,0.4)" }}>
                    <span style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: "0.7rem", letterSpacing: "0.14em", textTransform: "uppercase", color: isFinal ? "var(--gold)" : "var(--muted)" }}>{SHOWS[st.key]}</span>
                    <span style={{ fontFamily: "var(--number-font)", fontSize: "2.4rem", lineHeight: 1, color: accent }}>{st.avg.toFixed(2)}</span>
                    <div style={{ width: "100%", height: 5, borderRadius: 999, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
                      <div style={{ width: pct + "%", height: "100%", borderRadius: 999, background: isFinal ? "linear-gradient(90deg, #ffae00, #ffd166)" : "linear-gradient(90deg, #3b82f6, #22d3ee)" }} />
                    </div>
                    <span style={{ fontSize: "0.62rem", fontWeight: 700, color: "var(--muted-dim)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Ø Pts · {st.ratedS} / {st.total} Songs</span>
                    {st.bestS && (
                      <div style={{ display: "flex", alignItems: "center", gap: 6, maxWidth: "100%", fontSize: "0.76rem", color: "var(--muted)" }}>
                        <span>⭐</span>
                        <Flag cc={st.bestS.song.cc} />
                        <b style={{ color: "var(--ink)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{esc(st.bestS.song.title)}</b>
                        <span>Ø {st.bestS.avg.toFixed(1)}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* === GESCHMACKS-MATCH === */}
        {pairs.length > 0 && (
          <>
            {sectionTitle("🔍 Geschmacks-Match")}
            <p className="hint" style={{ margin: "-6px 0 12px 4px" }}>Durchschnittlicher Punkte-Abstand pro Paar in diesem Jahr. Kürzerer Balken und höhere Zahl = unterschiedlicher Geschmack.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {pairs.map((p) => pairRow(p))}
            </div>
          </>
        )}

        {/* === WIR VS. EUROPA === */}
        {cmpInfo && (
          <>
            {sectionTitle("🌍 Wir vs. Europa")}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
              <StatCard icon="🧭" title="Ø Abstand zum Ergebnis" value={"±" + cmpInfo.avgAbs.toFixed(1) + " Plätze"} subtitle={cmpInfo.n + " Songs im Grand Final verglichen"} accent="var(--cyan)" />
              <StatCard icon="🏆" title="Unser Favorit" value={"Platz " + cmpInfo.ourWinner.place} subtitle={cmpInfo.ourWinner.song.title + " – im Grand Final"} accent="var(--gold)" />
              <StatCard icon="🎯" title="Podium-Treffer" value={cmpInfo.hits + " / 3"} subtitle="Überschneidung unserer Top 3 mit dem echten Podium" accent="var(--green)" />
              {cmpInfo.loved.d > 0 && (
                <StatCard icon="💎" title="Unser Geheimtipp" value={"+" + cmpInfo.loved.d + " Plätze"} subtitle={cmpInfo.loved.s.song.title + " · bei uns #" + cmpInfo.loved.our + ", im Finale Platz " + cmpInfo.loved.s.place} accent="var(--violet)" />
              )}
              {cmpInfo.lessLoved.d < 0 && (
                <StatCard icon="🌐" title="Europas Liebling" value={Math.abs(cmpInfo.lessLoved.d) + " Plätze höher"} subtitle={cmpInfo.lessLoved.s.song.title + " · bei uns #" + cmpInfo.lessLoved.our + ", im Finale Platz " + cmpInfo.lessLoved.s.place} accent="var(--pink)" />
              )}
            </div>
          </>
        )}

        {/* === PREDICTION-CHECK === */}
        {predActive.length > 0 && (
          <>
            {sectionTitle("🎯 Prediction-Check")}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 14 }}>
              {predActive.map((p) => {
                const col = jColor(p.j.id);
                const isWin = predWinner && predWinner.j.id === p.j.id;
                const badSong = p.bad ? songById(p.bad.e.songId) : null;
                return (
                  <div key={p.j.id} style={{ borderRadius: 18, padding: "14px 16px", background: `linear-gradient(145deg, rgba(${col},0.12) 0%, rgba(15,8,32,0.98) 70%)`, border: `1px solid rgba(${col},0.45)`, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 16px rgba(0,0,0,0.4)", display: "flex", flexDirection: "column", gap: 10 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: "1rem", color: `rgb(${col})` }}>{esc(p.j.name)}</span>
                      {isWin && <span style={{ fontSize: "0.62rem", fontWeight: 800, padding: "2px 8px", borderRadius: 999, color: "var(--ink)", background: "rgba(255,209,102,0.14)", border: "1px solid rgba(255,209,102,0.4)" }}>👑 Beste Tipps</span>}
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      {[["Ø daneben", p.avg.toFixed(1)], ["Gesamt", p.sum], ["🎯 Treffer", p.exact]].map((t) => (
                        <div key={t[0]} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "6px 4px", borderRadius: 10, background: "rgba(0,0,0,0.28)" }}>
                          <span style={{ fontFamily: "var(--number-font)", fontSize: "1.25rem", lineHeight: 1, color: `rgb(${col})` }}>{t[1]}</span>
                          <span style={{ fontSize: "0.52rem", fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)" }}>{t[0]}</span>
                        </div>
                      ))}
                    </div>
                    {badSong && p.bad.d > 0 && (
                      <div style={{ fontSize: "0.74rem", color: "var(--muted)", lineHeight: 1.3 }}>
                        Größter Fehltipp: <b style={{ color: "var(--ink)" }}>{esc(badSong.title)}</b> (getippt {p.bad.v}, geworden {p.bad.e.place})
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* === ✕-TIPPS === */}
        {xStats.length > 0 && (
          <>
            {sectionTitle("✕ X-Tipps in den Semis")}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 14 }}>
              {xStats.map((x) => {
                const col = jColor(x.j.id);
                const pct = Math.round((x.correct / x.total) * 100);
                return (
                  <div key={x.j.id} style={{ borderRadius: 18, padding: "14px 16px", background: `linear-gradient(145deg, rgba(${col},0.12) 0%, rgba(15,8,32,0.98) 70%)`, border: `1px solid rgba(${col},0.45)`, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 16px rgba(0,0,0,0.4)", display: "flex", flexDirection: "column", gap: 8 }}>
                    <span style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: "1rem", color: `rgb(${col})` }}>{esc(x.j.name)}</span>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span className="xmark" style={{ width: 20, height: 20, fontSize: "0.7rem" }}>✕</span>
                      <span style={{ fontFamily: "var(--number-font)", fontSize: "1.7rem", lineHeight: 1, color: x.correct === x.total ? "var(--gold)" : "var(--ink)" }}>{x.correct} / {x.total}</span>
                      <span style={{ fontSize: "0.7rem", fontWeight: 800, color: "var(--muted)" }}>{pct}%</span>
                    </div>
                    <div style={{ height: 5, borderRadius: 999, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
                      <div style={{ width: pct + "%", height: "100%", borderRadius: 999, background: `rgb(${col})` }} />
                    </div>
                    <span style={{ fontSize: "0.7rem", color: "var(--muted)" }}>X-Tipps, die wirklich ausgeschieden sind</span>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </>
    );
  };

  const renderYearStatsOld = (y) => {
    // Alle Einträge des Jahres sammeln (Songs, die in dem Jahr verwendet wurden)
    const uniqueSongs = new Map(); // songId -> song
    const allEntries = []; // { entry, song, showKey, showName, ratings }
    for (const sh in y.shows) {
      for (const entry of y.shows[sh] || []) {
        const song = songById(entry.songId);
        if (!song) continue;
        const r = getRatings(entry);
        allEntries.push({ entry, song, showKey: sh, showName: SHOWS[sh], r });
        if (!uniqueSongs.has(song.id)) uniqueSongs.set(song.id, song);
      }
    }

    // ---- Song-Scores (Summe + Ø) pro Song, ohne Boykott ----
    const songAgg = {}; // songId -> { sum, count, ratings: [] }
    for (const item of allEntries) {
      if (isBoycotted(item.song.id)) continue;
      const vals = S.jury.map((j) => item.r[j.id]).filter((v) => v !== undefined && v !== null);
      if (!vals.length) continue;
      if (!songAgg[item.song.id]) songAgg[item.song.id] = { sum: 0, count: 0, ratings: [], song: item.song };
      // Pro Song nur EINMAL zählen (falls in Semi + Final), aber mit derselben Bewertung
      // → Nur beim ersten Vorkommen hinzufügen
      const already = songAgg[item.song.id].seen;
      if (!already) {
        songAgg[item.song.id].sum += vals.reduce((a, b) => a + b, 0);
        songAgg[item.song.id].count += vals.length;
        songAgg[item.song.id].ratings = vals;
        songAgg[item.song.id].seen = true;
      }
    }
    const songList = Object.values(songAgg);

    // 1) Songs mit 40 oder mehr Punkten (Summe)
    const over40 = songList.filter((s) => s.sum >= 40).sort((a, b) => b.sum - a.sum);
    // 2) Songs über 35 (als zusätzliche Info)
    const over35 = songList.filter((s) => s.sum >= 35).length;
    // 3) Songs unter 15 Punkten ("gefloppt")
    const under15 = songList.filter((s) => s.sum < 15).length;
    // 4) Größter Streuungs-Song (höchste Differenz max - min)
    let mostPolarizing = null;
    for (const s of songList) {
      if (s.ratings.length < 2) continue;
      const spread = Math.max(...s.ratings) - Math.min(...s.ratings);
      if (!mostPolarizing || spread > mostPolarizing.spread) {
        mostPolarizing = { ...s, spread };
      }
    }
    // 5) Einigster Song (kleinste Differenz max - min)
    let mostAgreed = null;
    for (const s of songList) {
      if (s.ratings.length < 2) continue;
      const spread = Math.max(...s.ratings) - Math.min(...s.ratings);
      if (!mostAgreed || spread < mostAgreed.spread) {
        mostAgreed = { ...s, spread };
      }
    }
    // 6) Meiste 12er
    const twelveCounts = {};
    for (const s of songList) {
      const count = s.ratings.filter((v) => v === 12).length;
      if (count > 0) twelveCounts[s.song.id] = { count, song: s.song };
    }
    let mostTwelves = null;
    for (const id in twelveCounts) {
      if (!mostTwelves || twelveCounts[id].count > mostTwelves.count) {
        mostTwelves = twelveCounts[id];
      }
    }
    // 7) Meiste 1er ("Blitzableiter")
    const oneCounts = {};
    for (const s of songList) {
      const count = s.ratings.filter((v) => v === 1).length;
      if (count > 0) oneCounts[s.song.id] = { count, song: s.song };
    }
    let mostOnes = null;
    for (const id in oneCounts) {
      if (!mostOnes || oneCounts[id].count > mostOnes.count) {
        mostOnes = oneCounts[id];
      }
    }
    // 8) Durchschnitt pro Show (wie viele Punkte wurden pro Juror vergeben?)
    const showAverages = {};
    for (const sh in y.shows) {
      let total = 0, count = 0;
      for (const entry of y.shows[sh] || []) {
        const r = getRatings(entry);
        for (const jur of S.jury) {
          const v = r[jur.id];
          if (v !== undefined && v !== null) { total += v; count++; }
        }
      }
      if (count > 0) showAverages[sh] = { avg: total / count, count };
    }

    // ---- Render ----
    const StatCard = ({ icon, title, value, subtitle, accent }) => (
      <div style={{
        background: "linear-gradient(145deg, rgba(30,18,60,0.95) 0%, rgba(15,8,32,0.98) 100%)",
        border: `1px solid ${accent || "rgba(94,58,168,0.4)"}`,
        borderRadius: 18,
        padding: "18px 20px",
        display: "flex",
        flexDirection: "column",
        gap: 6,
        boxShadow: accent
          ? `inset 0 1px 0 rgba(255,255,255,0.06), 0 4px 16px rgba(0,0,0,0.4), 0 0 16px ${accent}22`
          : "inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: "1.4rem", filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.5))" }}>{icon}</span>
          <span style={{ fontSize: "0.7rem", fontWeight: 800, color: "var(--muted)", letterSpacing: "0.12em", textTransform: "uppercase" }}>{title}</span>
        </div>
        <div style={{
          fontFamily: "var(--display)",
          fontSize: "1.4rem",
          fontWeight: 800,
          color: accent || "var(--ink)",
          letterSpacing: "-0.01em",
          lineHeight: 1.2,
          textShadow: accent ? `0 0 12px ${accent}66` : "none",
        }}>{value}</div>
        {subtitle && (
          <div style={{ fontSize: "0.78rem", color: "var(--muted)", fontWeight: 500, lineHeight: 1.35 }}>{subtitle}</div>
        )}
      </div>
    );

    const fmt = (n) => (n === null || n === undefined ? "–" : typeof n === "number" ? n.toFixed(1) : n);

    // Abschnitts-Überschrift im Stil von "Running Order"
    const sectionTitle = (text, first) => (
      <div style={{ display: "flex", alignItems: "center", gap: 12, margin: first ? "0 0 16px" : "32px 0 16px" }}>
        <div style={{ width: 3, height: 20, borderRadius: 3, background: "linear-gradient(to bottom, var(--gold), var(--pink))", boxShadow: "0 0 10px rgba(255,209,102,0.5)" }} />
        <h3 style={{ margin: 0, fontSize: "1.1rem", letterSpacing: "-0.01em" }}>{text}</h3>
      </div>
    );

    return (
      <>
        <div style={{ textAlign: "center", margin: "8px 0 28px" }}>
          <h2 style={{ margin: "0 0 6px", fontSize: "1.9rem" }}>📊 Statistiken {y.year}{typeBadge(y)}</h2>
          <p className="hint" style={{ margin: 0 }}>Rekorde und Kuriositäten aus diesem Wettbewerb.</p>
        </div>

        {/* === REKORDE === */}
        {sectionTitle("🏆 Rekorde", true)}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>

          <StatCard
            icon="💯"
            title="Songs über 40 Pts"
            value={`${over40.length} ${over40.length === 1 ? "Song" : "Songs"}`}
            subtitle={over40.length > 0
              ? over40.slice(0, 2).map((s) => `${s.song.title} (${s.sum})`).join(" · ")
              : "Kein Song hat 40 Punkte erreicht"}
            accent="var(--gold)"
          />

          <StatCard
            icon="📈"
            title="Songs über 35 Pts"
            value={`${over35} ${over35 === 1 ? "Song" : "Songs"}`}
            subtitle={`${under15} ${under15 === 1 ? "Song" : "Songs"} unter 15 Punkten`}
            accent="var(--cyan)"
          />

          {mostTwelves && (
            <StatCard
              icon="🎯"
              title="Meiste 12er"
              value={`${mostTwelves.count} × 12`}
              subtitle={`${mostTwelves.song.title} – ${mostTwelves.song.artist}`}
              accent="var(--violet)"
            />
          )}

          {mostOnes && (
            <StatCard
              icon="💔"
              title="Meiste 1er"
              value={`${mostOnes.count} × 1`}
              subtitle={`${mostOnes.song.title} – ${mostOnes.song.artist}`}
              accent="#ff6b9d"
            />
          )}

          {mostPolarizing && (
            <StatCard
              icon="⚡"
              title="Polarisierendster Song"
              value={`±${mostPolarizing.spread}`}
              subtitle={`${mostPolarizing.song.title} · Bewertungen von ${Math.min(...mostPolarizing.ratings)} bis ${Math.max(...mostPolarizing.ratings)}`}
              accent="#f97316"
            />
          )}

          {mostAgreed && (
            <StatCard
              icon="🤝"
              title="Einigster Song"
              value={`±${mostAgreed.spread}`}
              subtitle={`${mostAgreed.song.title} · Bewertungen von ${Math.min(...mostAgreed.ratings)} bis ${Math.max(...mostAgreed.ratings)}`}
              accent="var(--green)"
            />
          )}

        </div>

        {/* === DURCHSCHNITT PRO SHOW === */}
        {sectionTitle("📊 Durchschnitt pro Show")}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 230px))", gap: 14 }}>
          {Object.keys(SHOWS).filter((sh) => y.shows[sh] && showAverages[sh]).map((sh) => {
            const d = showAverages[sh];
            const isFinal = sh === "final";
            const accent = isFinal ? "var(--gold)" : "var(--cyan)";
            const pct = Math.max(0, Math.min(100, (d.avg / 12) * 100));
            return (
              <div key={sh} style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
                padding: "16px 18px 14px",
                borderRadius: 18,
                background: isFinal
                  ? "linear-gradient(145deg, rgba(80,50,20,0.28) 0%, rgba(15,8,32,0.98) 100%)"
                  : "linear-gradient(145deg, rgba(30,18,60,0.95) 0%, rgba(15,8,32,0.98) 100%)",
                border: isFinal ? "1px solid rgba(255,209,102,0.4)" : "1px solid rgba(94,58,168,0.4)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 16px rgba(0,0,0,0.4)",
              }}>
                <span style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: "0.7rem", letterSpacing: "0.14em", textTransform: "uppercase", color: isFinal ? "var(--gold)" : "var(--muted)" }}>
                  {SHOWS[sh]}
                </span>
                <span style={{ fontFamily: "var(--number-font)", fontSize: "2.4rem", lineHeight: 1, color: accent, letterSpacing: "0.02em", textShadow: isFinal ? "0 0 12px rgba(255,209,102,0.4)" : "0 0 12px rgba(34,211,238,0.35)" }}>
                  {d.avg.toFixed(2)}
                </span>
                <div style={{ width: "100%", height: 5, borderRadius: 999, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
                  <div style={{ width: pct + "%", height: "100%", borderRadius: 999, background: isFinal ? "linear-gradient(90deg, #ffae00, #ffd166)" : "linear-gradient(90deg, #3b82f6, #22d3ee)" }} />
                </div>
                <span style={{ fontSize: "0.62rem", fontWeight: 700, color: "var(--muted-dim)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  Ø Pts · {d.count} Bewertungen
                </span>
              </div>
            );
          })}
        </div>

        {/* === SONGS ÜBER 40 PUNKTE === */}
        {over40.length > 0 && (
          <>
            {sectionTitle("💯 Songs über 40 Punkte")}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12 }}>
              {over40.map((s, i) => (
                <div key={s.song.id} style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "12px 14px",
                  background: "linear-gradient(145deg, rgba(80,50,20,0.25) 0%, rgba(15,8,32,0.95) 100%)",
                  border: "1px solid rgba(255,209,102,0.4)",
                  borderRadius: 14,
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06), 0 2px 8px rgba(0,0,0,0.3)",
                }}>
                  <div style={{
                    fontFamily: "var(--number-font)",
                    fontSize: "1.5rem",
                    color: i === 0 ? "#ffd166" : "rgba(255,209,102,0.7)",
                    minWidth: 34,
                    textAlign: "center",
                    textShadow: i === 0 ? "0 0 14px rgba(255,209,102,0.6)" : "none",
                  }}>
                    {i + 1}
                  </div>
                  <Flag cc={s.song.cc} />
                  <div style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0, flex: 1 }}>
                    <span style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: "0.9rem", color: "var(--ink)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {s.song.title}
                    </span>
                    <span style={{ fontSize: "0.75rem", color: "var(--muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {s.song.artist}
                    </span>
                  </div>
                  <div style={{
                    fontFamily: "var(--number-font)",
                    fontSize: "1.3rem",
                    color: "var(--gold)",
                    textShadow: "0 0 8px rgba(255,209,102,0.4)",
                  }}>
                    {s.sum}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {over40.length === 0 && (
          <>
            {sectionTitle("💯 Songs über 40 Punkte")}
            <div style={{
              padding: "22px 20px",
              borderRadius: 18,
              textAlign: "center",
              color: "var(--muted)",
              fontSize: "0.9rem",
              fontWeight: 500,
              background: "linear-gradient(145deg, rgba(25,14,52,0.95) 0%, rgba(10,5,22,0.98) 100%)",
              border: "1px dashed rgba(148,94,255,0.3)",
            }}>
              Kein Song hat in diesem Jahr die 40-Punkte-Marke geknackt. 😐
            </div>
          </>
        )}
      </>
    );
  };

    // ============================================================
  // RENDER: OVERVIEW TAB
  // ============================================================
  const renderOverviewTab = () => {
    const y = yearObj(ui.yearId);
    const lab = initials();
    const hasSemis = !!(y.shows.sf1 || y.shows.sf2);

    const subTabsHtml = hasSemis ? (
      <div className="tabs" style={{ border: "none", margin: "18px 0" }}>
        <button className={ui.ovSubTab === "semis" ? "on" : ""} onClick={() => setUi((u) => ({ ...u, ovSubTab: "semis" }))}>Semi-finals</button>
        <button className={ui.ovSubTab === "final" ? "on" : ""} onClick={() => setUi((u) => ({ ...u, ovSubTab: "final" }))}>Grand Final</button>
      </div>
    ) : null;

    const getPtsHeader = (alignRight) => (
      <div style={{ display: "flex", gap: 3, marginBottom: 8, justifyContent: alignRight ? "flex-end" : "flex-start", padding: "0 2px" }}>
        {S.jury.map((j, ji) => (
          <div key={j.id} style={{ width: 30, textAlign: "center", fontSize: "0.68rem", fontWeight: 700, color: "var(--muted)", letterSpacing: "0.05em" }} title={esc(j.name)}>{esc(lab[ji])}</div>
        ))}
      </div>
    );

    const renderPts = (e) => {
      const r = getRatings(e);
      return (
        <div className="ov-pts">
          {S.jury.map((j) => {
            const v = r[j.id];
            const styleObj = v ? parseStyleString(pc(v)) : {};
            return <span key={j.id} className={"ov-pt" + (v !== undefined && v !== null ? "" : " none")} style={styleObj}>{v !== undefined && v !== null ? v : ""}</span>;
          })}
        </div>
      );
    };

    // ---- Final ----
    if (ui.ovSubTab === "final" || !hasSemis) {
      const list = y.shows.final || [];
      return (
        <>
          <h2>Overview</h2>
          <p className="hint">Everyone's points side by side. Disqualified or non-qualifying countries are greyed out.</p>
          {subTabsHtml}
          <div className="card" style={{ marginTop: 18 }}>
            <h3 style={{ textAlign: "center", marginBottom: 14, fontSize: "1.1rem" }}>Grand Final</h3>
            {getPtsHeader(false)}
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              {list.map((e) => {
                const s = songById(e.songId);
                const out = e.dq;
                return (
                  <div key={e.id} className="ov-row-item">
                    {renderPts(e)}
                    {s ? (
                      <span className={"ov-pill" + (out ? " out" : "")}>
                        <div className="song-info"><Flag cc={s.cc} /><span><b>{esc(s.title)}</b></span></div>
                      </span>
                    ) : (
                      <span className="ov-pill out"><div className="song-info"><span>–</span></div></span>
                    )}
                    <div style={{ flexGrow: 1 }}></div>
                    <span className="ov-place">{e.place ? e.place + "." : "–"}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      );
    }

    // ---- Semis ----
    const renderSideCol = (shKey, title, isMirror) => {
      const list = y.shows[shKey] || [];
      return (
        <div className="ov-column">
          <div className="ov-col-title">{title}</div>
          {getPtsHeader(isMirror)}
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {list.map((e) => {
              const s = songById(e.songId);
              const out = (e.place && e.place > 10) || e.dq;
              const pl = <span className="ov-place">{e.place ? e.place + "." : "–"}</span>;
              const pill = s ? (
                <span className={"ov-pill" + (out ? " out" : "")}>
                  <div className="song-info"><Flag cc={s.cc} /><span><b>{esc(s.title)}</b></span></div>
                </span>
              ) : (
                <span className="ov-pill out"><div className="song-info"><span>–</span></div></span>
              );
              const pts = renderPts(e);

              return (
                <div key={e.id} className="ov-row-item">
                  {isMirror ? (
                    <>
                      <div style={{ flexGrow: 1 }}></div>
                      {pl}{pill}{pts}
                    </>
                  ) : (
                    <>
                      {pts}{pill}
                      <div style={{ flexGrow: 1 }}></div>
                      {pl}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      );
    };

    let gridCols;
    if (y.shows.sf1 && y.shows.sf2) gridCols = <>{renderSideCol("sf1", "Semi-final 1", false)}{renderSideCol("sf2", "Semi-final 2", true)}</>;
    else if (y.shows.sf1) gridCols = renderSideCol("sf1", "Semi-final 1", false);
    else if (y.shows.sf2) gridCols = renderSideCol("sf2", "Semi-final 2", false);

    return (
      <>
        <h2>Overview</h2>
        <p className="hint">Everyone's points side by side. Disqualified or non-qualifying countries are greyed out.</p>
        {subTabsHtml}
        <div className="ov-grid-side">{gridCols}</div>
      </>
    );
  };

  // ============================================================
  // RENDER: SHOW VIEW (Haupt-Screen für SF1 / SF2 / Final)
  // ============================================================
  const renderShowView = (sh) => {
    const y = yearObj(ui.yearId);
    const listRaw = y.shows[sh] || [];
    const lab = initials();
    const lastPlaceSh = listRaw.reduce((m, q) => (q.songId && !q.dq && typeof q.place === "number" && q.place > m) ? q.place : m, 0);

    // ---- Jury-Totals ----
    const juryTotals = {};
    S.jury.forEach((j) => { juryTotals[j.id] = 0; });
    listRaw.forEach((e) => {
      if (e.songId) {
        const r = getRatings(e);
        S.jury.forEach((j) => { if (r[j.id]) juryTotals[j.id] += r[j.id]; });
      }
    });

    let maxPts = -1, minPts = 99999;
    for (const jId in juryTotals) {
      if (juryTotals[jId] > maxPts) maxPts = juryTotals[jId];
      if (juryTotals[jId] < minPts) minPts = juryTotals[jId];
    }
    if (maxPts === minPts || maxPts === 0) { maxPts = -1; minPts = 99999; }

    // ---- NQ-Stats ----
    const nqStats = {};
    S.jury.forEach((j) => { nqStats[j.id] = { correct: 0, totalGuessed: 0 }; });
    if (sh !== "final") {
      listRaw.forEach((e) => {
        const qp = getQualPred(e);
        const actualNQ = (e.place !== undefined && e.place !== null) ? (e.place > 10) : null;
        if (actualNQ !== null) {
          S.jury.forEach((j) => {
            if (qp[j.id] === false) {
              nqStats[j.id].totalGuessed++;
              if (actualNQ === true) nqStats[j.id].correct++;
            }
          });
        }
      });
    }

    // ---- Jury-Bubbles ----
    const juryBubbles = (
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}>
        {S.jury.map((j) => {
          const total = juryTotals[j.id];
          let ptsCol = "var(--cyan)";
          if (total === maxPts) ptsCol = "var(--green)";
          if (total === minPts) ptsCol = "#ffb3c1";

          let nqExtra = null;
          if (sh !== "final") {
            const st = nqStats[j.id];
            const glowStyle = (st.totalGuessed > 0 && st.correct === st.totalGuessed) ? "var(--gold)" : "var(--muted)";
            nqExtra = (
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: "0.7rem", fontWeight: 700, borderLeft: "1px solid var(--line)", paddingLeft: 8, color: glowStyle }}>
                <span className="xmark">✕</span>{st.correct} / {st.totalGuessed}
              </span>
            );
          }
          return (
            <div key={j.id} style={{ background: "linear-gradient(145deg, rgba(30,18,60,0.95) 0%, rgba(15,8,32,0.98) 100%)", border: "1px solid rgba(94,58,168,0.4)", padding: "7px 16px", borderRadius: 999, fontSize: "0.83rem", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 8, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)" }}>
              <span style={{ color: "var(--ink)" }}>{esc(j.name)}</span>
              <span style={{ color: ptsCol }}>{total} pts</span>
              {nqExtra}
            </div>
          );
        })}
      </div>
    );

    // ---- Sort ----
    let list = listRaw.slice();
    // Kein Filter mehr nötig, da wir Points und NQ Tipps kombiniert anzeigen.

    if (ui.sortMode === "place") {
      list.sort((a, b) => {
        const sa = songById(a.songId);
        const sb = songById(b.songId);
        const aqA = (a.autoFinal !== undefined) ? a.autoFinal : (sa && ["de","fr","it","es","gb","kr"].indexOf(sa.cc) !== -1);
        const aqB = (b.autoFinal !== undefined) ? b.autoFinal : (sb && ["de","fr","it","es","gb","kr"].indexOf(sb.cc) !== -1);
        const pa = (a.place !== undefined && a.place !== null) ? a.place : 9999;
        const pb = (b.place !== undefined && b.place !== null) ? b.place : 9999;
        if (pa !== pb) return pa - pb;
        return listRaw.indexOf(a) - listRaw.indexOf(b);
      });
    }

    // Placement in Halbfinals: Auto-Qualifier als eigener Block oben, Rest darunter
    let aqItems = [];
    if (false) {
      const isAQe = (e) => { const s0 = songById(e.songId); return (e.autoFinal !== undefined) ? e.autoFinal : (s0 && ["de","fr","it","es","gb","kr"].indexOf(s0.cc) !== -1); };
      aqItems = list.filter(isAQe);
      list = list.filter((e) => !isAQe(e));
    }

    // ---- Duplikate ----
    const cnt = {};
    listRaw.forEach((e) => { if (e.place) cnt[e.place] = (cnt[e.place] || 0) + 1; });

    // ---- Top-Controls ----
    const topControls = null; // Wird nicht mehr benötigt

    const sortToggleBtn = (
      <div className="tabs tabs-small edle-slider" style={{ margin: 0 }}>
        <button className={ui.sortMode === "order" ? "on" : ""} onClick={() => setUi((u) => ({ ...u, sortMode: "order" }))}>Order</button>
        <button className={ui.sortMode === "place" ? "on" : ""} onClick={() => setUi((u) => ({ ...u, sortMode: "place" }))}>Placement</button>
      </div>
    );

    // ---- Split-Control wurde ins „Wettbewerb bearbeiten"-Dialog verschoben ----
    const splitControl = null;

    // Datum für diese Show holen
    const showDateIso = (y.showDates && y.showDates[sh]) || null;
    const showTime = (y.showDates && y.showDates[sh + "Time"]) || "21:00";
    const fmtShowDate = (iso, time) => {
      if (!iso) return "";
      const d = new Date(iso + "T00:00:00");
      if (isNaN(d)) return "";
      const months = ["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"];
      return d.getDate() + ". " + months[d.getMonth()] + " " + d.getFullYear() + " · " + time + " Uhr";
    };
    const dateStr = showDateIso ? fmtShowDate(showDateIso, showTime) : "";

    const topBtnBar = (
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "18px 0 16px", flexWrap: "wrap", gap: 14 }}>
        {/* LINKS: Top-Controls */}
        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", flex: 1, justifyContent: "flex-start" }}>
          {topControls}{splitControl}
        </div>

        {/* MITTE: Jury-Bubbles */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", flex: "auto" }}>
          {juryBubbles}
        </div>

        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", flex: 1, justifyContent: "flex-end" }}>{sortToggleBtn}</div>
      </div>
    );

    // ---- Split in Hälften ----
    const leftList = [], rightList = [];
    y.splitAfter = y.splitAfter || {};
    const splitAt = y.splitAfter[sh] !== undefined ? y.splitAfter[sh] : Math.floor(list.length / 2);

    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      const currentPosition = i + 1;
      const originalIdx = listRaw.indexOf(item);
      const obj = { item, index: originalIdx !== -1 ? originalIdx : i };

      if (currentPosition > splitAt && ui.sortMode === "order") rightList.push(obj);
      else if (ui.sortMode === "place") {
        if (i >= Math.ceil(list.length / 2)) rightList.push(obj);
        else leftList.push(obj);
      } else leftList.push(obj);
    }

    // ---- Karten-Renderer ----
    const renderCard = (obj) => {
      const e = obj.item, i = obj.index;
      const s = songById(e.songId);
      const r = getRatings(e);
      const qp = getQualPred(e);
      const isAutoFinal = (e.autoFinal !== undefined) ? e.autoFinal : (s && ["de","fr","it","es","gb","kr"].indexOf(s.cc) !== -1);
      const actualQ = (e.place !== undefined && e.place !== null) ? (e.place <= 10) : null;

      // ---- Main Stats (KOMBINIERT: Points + NQ Tips) ----
      let mainStatsHtml;
      
      if (isBoycotted(e.songId)) {
        // Boykottierter Song
        mainStatsHtml = (
          <>
            <div className="tiles">
              <div
                className="tile"
                style={{
                  width: 196, height: 50, background: "linear-gradient(135deg, rgba(255,77,109,0.25) 0%, rgba(80,15,30,0.6) 100%)",
                  border: "2.5px solid rgba(255,77,109,0.7)", borderRadius: 12, color: "#ffb3c1",
                  fontFamily: "var(--display)", fontSize: "0.85rem", fontWeight: 800, letterSpacing: "0.12em",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: "0 0 14px rgba(255,77,109,0.3), inset 0 1px 0 rgba(255,255,255,0.1)",
                  cursor: "default", pointerEvents: "none", flexShrink: 0,
                }}
                title="Boykott – keine Punkte"
              >
                🚫 BOYKOTT
              </div>
            </div>
            <div className="avg avg-ring" style={{ visibility: "hidden" }}><div style={{ width: 40, height: 40 }} /></div>
          </>
        );
      } else {
        // Normale Bewertung (mit oder ohne NQ-Tipps) — gilt jetzt auch für Auto-Qualifier
        const vals = S.jury.map((j) => r[j.id]).filter((v) => v);
        const sum = vals.reduce((a, b) => a + b, 0);
        const avg = vals.length ? sum / vals.length : null;

        const tiles = S.jury.map((jur, index) => {
          const v = r[jur.id];
          const canEditPoints = isAdmin || (jur.id === me);
          
          // NQ Tipp Logik (nur in Semis)
          const jQual = qp[jur.id];
          const canEditNQ = (jur.id === me) || isAdmin;
          const actualQ = (e.place !== undefined && e.place !== null) ? (e.place <= 10) : null;

          // Basis-Styling für die Punkte
          const cls = "tile" + (canEditPoints ? " me" : "") + (v !== undefined && v !== null ? "" : " empty") + (canEditPoints ? "" : " readonly");
          const tileStyleObj = v ? parseStyleString(pc(v)) : {};
          const flashKey = e.songId ? "rating_" + e.songId + "_" + jur.id : "";
          
          const letter = lab[index];

          // Ergebnis des ✕-Tipps: ok = richtig geraten, bad = falsch, pend = ✕ getippt, noch offen
          let nqState = "";
          if (sh !== "final" && !isAutoFinal) {
            if (jQual === false) nqState = actualQ === null ? "pend" : (actualQ === false ? "ok" : "bad");
          }
          const nqTitle = (sh !== "final" && !isAutoFinal)
            ? esc(jur.name) + ": " + (jQual === false ? "✕-Tipp" : "Qualifiziert") + (nqState === "ok" ? " – richtig geraten" : nqState === "bad" ? " – falsch geraten" : nqState === "pend" ? " – noch offen" : "") + (canEditNQ ? " (klicken zum Ändern)" : "")
            : undefined;

          return (
            <div key={jur.id} className="ltpk-wrap" data-s={nqState || undefined} style={{ position: "relative", width: 46, height: 50 }}>
              {/* Punkte-Kachel */}
              <button 
                className={cls} 
                data-flash-key={flashKey || undefined} 
                style={{ ...tileStyleObj, position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 1 }}
                onClick={() => canEditPoints ? openDialog("rating", { eId: e.id, jurId: jur.id }) : undefined} 
                title={canEditPoints ? `Punkte: ${jur.name}` : esc(jur.name)}
              >
                <div className="tile-value" style={{ position: "relative", zIndex: 1 }}>
                  {(v !== undefined && v !== null) ? v : "–"}
                </div>
              </button>

              {/* Buchstabe (LTPK) als kleines Badge in der Ecke — IMMER sichtbar */}
              <div
                onClick={(sh !== "final" && !isAutoFinal) ? (ev) => {
                  ev.stopPropagation();
                  if (ui.tab !== "battle" && ui.tab !== "sb" && ui.tab !== "stats") {
                    if (canEditNQ) A_toggleQual(e.id, jur.id);
                  }
                } : undefined}
                className="ltpk"
                data-s={nqState || undefined}
                style={{ cursor: (sh !== "final" && !isAutoFinal && canEditNQ) ? "pointer" : "default" }}
                title={nqTitle}
              >
                {letter}
              </div>
            </div>
          );
        });

        mainStatsHtml = (
          <>
            <div className="tiles" style={{ gap: 4 }}>{tiles}</div>
            <AvgRing avg={avg} />
          </>
        );
      }


      const afTag = (sh !== "final" && isAutoFinal) ? <span className="autofinal" title="Auto Qualifier – direkt im Finale">✓</span> : null;
      const placeVal = (e.place !== undefined && e.place !== null) ? e.place : "";
      const rawNo = (e.customNo !== undefined && e.customNo !== null && e.customNo !== "") ? parseFloat(e.customNo) : idx(e.id);
      const displayNo = (rawNo % 1 !== 0) ? "➔" : rawNo;

      let isOut = (sh !== "final" && e.place !== undefined && e.place !== null && e.place > 10);
      if (sh === "final") isOut = false;
      const songBoycotted = isBoycotted(e.songId);
      let rowClass = (e.place === 1 ? " winner" : "") + (isOut ? " out" : "") + (e.dq ? " dq" : "") + (sh !== "final" && isAutoFinal && e.place !== 1 ? " autofinal-row" : "");
      if (sh !== "final" && isAutoFinal && !isOut) rowClass += " aq-row";

      const smGroupHtml = ui.editMode ? (
        <div className="sm-group">
          <button className="ghost sm" onClick={() => A_moveUp(sh, i)}>▲</button>
          <button className="ghost sm" onClick={() => A_moveDown(sh, i)}>▼</button>
          <button className="ghost sm" onClick={() => openDialog("picker", { entryId: e.id })}>Change</button>
          <button className="ghost sm danger" onClick={() => A_toggleDq(e.id)}>{e.dq ? "Undq" : "DQ"}</button>
        </div>
      ) : null;

      const mainContent = s ? (
        <div className="meta">
          <span><b className="meta-title" style={s.title.length > 27 ? { fontSize: Math.max(0.7, 29 / s.title.length).toFixed(3) + "em" } : undefined}>{esc(s.title)}</b><span className="meta-artist">{esc(s.artist)}</span></span>
          {smGroupHtml}
        </div>
      ) : (
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button className="primary sm" onClick={() => openDialog("picker", { entryId: e.id })}>＋ Song</button>
          {smGroupHtml}
        </div>
      );

      const medalN = (s && !e.dq && (!songBoycotted || e.place === 1) && (e.place === 1 || e.place === 2 || e.place === 3)) ? e.place : 0;
      const boyFlag = !!(s && songBoycotted);
      const isLastPl = !!(s && !e.dq && !boyFlag && lastPlaceSh > 3 && e.place === lastPlaceSh && !(sh !== "final" && isAutoFinal));
      const placeInputHtml = (sh !== "final" && isAutoFinal)
        ? <div className="pl aq-pl"><div className="aq-check" title="Auto Qualifier – direkt im Finale">✓</div><small className="aq-cap">AQ</small></div>
        : (
          <div className={"pl" + (medalN ? " medal-" + medalN : "") + (boyFlag ? " flag-only" : "") + (isLastPl ? " last-pl" : "")}>
            {(medalN > 0 || boyFlag) && <span className="medal-sticker" style={{ backgroundImage: `url('https://flagcdn.com/w80/${s.cc}.png')` }} />}
            <input
              type="number" min="1" max={list.length} placeholder="–"
              value={placeVal}
              className={e.place && cnt[e.place] > 1 ? "dup" : ""}
              disabled={!s}
              onChange={(ev) => {
                const v = parseInt(ev.target.value);
                updateS((prev) => {
                  const next = { ...prev, years: prev.years.map((yy) => {
                    const shows = {};
                    for (const shk in yy.shows) shows[shk] = yy.shows[shk].map((en) => {
                      if (en.id !== e.id) return en;
                      const nE = { ...en };
                      if (v > 0) nE.place = v; else delete nE.place;
                      return nE;
                    });
                    return { ...yy, shows };
                  })};
                  return next;
                });
              }}
              aria-label="Place"
            />
            {placeVal !== "" && <span className={"pl-val" + (String(placeVal).length > 1 ? " two" : "")}>{placeVal}</span>}
          </div>
        );

      const rowStyleObj = (s && s.cc) ? { "--flag-url": `url('https://flagcdn.com/${s.cc}.svg')` } : {};
      if (songBoycotted && e.place !== 1) {
        rowStyleObj.filter = "grayscale(0.6)";
      }
      const ccBadge = (s && s.cc) ? <div className="cc-code">{esc(getIso3(s.cc))}</div> : null;

      return (
        <div key={e.id} className={"row " + rowClass + (medalN ? " row-medal-" + medalN : "")} style={rowStyleObj}>
          {ccBadge}
          <div className="no" onClick={() => openDialog("editNo", { eId: e.id })} title="Change order/status">{esc(displayNo)}</div>
          <div className="row-content">{mainContent}</div>
          <div className="row-right" style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div className="stats">{mainStatsHtml}</div>
            {placeInputHtml}
          </div>
        </div>
      );
    };

    // Header entfernt, da die Buchstaben jetzt direkt über den Kacheln sitzen

    const editActions = ui.editMode ? (
      <div className="actions">
        <button className="ghost" onClick={() => A_addSlot(sh)}>＋ Running Order</button>
        <button className="ghost" onClick={() => A_delSlot(sh)}>− Remove Last</button>
      </div>
    ) : null;

    return (
      <>
        {topBtnBar}
        {aqItems.length > 0 && <div className="sc-sep sc-sep-open">Platzierung</div>}
        <div className="list half-bar" style={{ margin: "14px 0 10px" }}>
          <div className="half-lbl"><b>1</b><span>st Half</span></div>
          <div className="half-lbl half-r"><b>2</b><span>nd Half</span></div>
        </div>
        <div className="list" style={{ marginTop: 0 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {leftList.map((obj) => renderCard(obj))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {rightList.map((obj) => renderCard(obj))}
          </div>
        </div>
        {aqItems.length > 0 && <div className="sc-gap" style={{ height: 40 }} />}
        {aqItems.length > 0 && (
          <div className="sc-aq-box" style={{ margin: "0" }}>
            <div className="sc-sep">✓ Auto Qualifier<small>direkt im Finale</small></div>
            <div className="list" style={{ marginTop: 0 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {aqItems.slice(0, Math.ceil(aqItems.length / 2)).map((e) => renderCard({ item: e, index: listRaw.indexOf(e) }))}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {aqItems.slice(Math.ceil(aqItems.length / 2)).map((e) => renderCard({ item: e, index: listRaw.indexOf(e) }))}
              </div>
            </div>
          </div>
        )}
        {editActions}
      </>
    );
  };

  // ============================================================
  // RENDER: BATTLE (im Scoreboard-Design)
  // ============================================================
  const renderBattle = (forceSh) => {
    const y = yearObj(ui.yearId);
    // Ab 2027 kann man auch in den Halbfinals Plätze tippen (Platz 11+ = NQ)
    const newSystem = +y.year >= 2027;
    const bsh = forceSh ? forceSh : ((newSystem && ui.battleShow && y.shows[ui.battleShow]) ? ui.battleShow : "final");
    const isAQb = (e) => { const s0 = songById(e.songId); return (e.autoFinal !== undefined) ? e.autoFinal : !!(s0 && ["de","fr","it","es","gb","kr"].indexOf(s0.cc) !== -1); };
    const allFin = bsh === "final" ? (y.shows.final || []) : (y.shows[bsh] || []).filter((e) => !isAQb(e));

    // Filtern und nach Platz sortieren
    const fin = allFin.filter((e) => songById(e.songId) && !e.dq);
    fin.sort((a, b) => {
      const pa = (a.place !== undefined && a.place !== null) ? a.place : 9999;
      const pb = (b.place !== undefined && b.place !== null) ? b.place : 9999;
      return pa - pb;
    });

    const hidden = !!S.battleHidden;
    const myJuryId = (isAdmin) ? "j3" : me;
    const sortedJury = [...S.jury].sort((a, b) => a.id.localeCompare(b.id));

    // Duplikate der Tipps pro Juror
    const dupSets = {};
    S.jury.forEach((j) => {
      const c = {};
      fin.forEach((e) => { const v = (S.pred[e.id] || {})[j.id]; if (v) c[v] = (c[v] || 0) + 1; });
      dupSets[j.id] = c;
    });

    // Doppelt vergebene echte Plätze
    const placeCount = {};
    fin.forEach((e) => { if (e.place !== undefined && e.place !== null) placeCount[e.place] = (placeCount[e.place] || 0) + 1; });

    // Summen der Abweichungen pro Juror
    const jurorTotals = {};
    S.jury.forEach((j) => { jurorTotals[j.id] = { sum: 0, count: 0 }; });
    fin.forEach((e) => {
      const p = S.pred[e.id] || {};
      const act = e.place;
      if (act === undefined || act === null) return;
      S.jury.forEach((j) => {
        const v = p[j.id];
        if (v !== undefined && v !== null) {
          jurorTotals[j.id].sum += Math.abs(v - act);
          jurorTotals[j.id].count++;
        }
      });
    });

    // ---- Song-Zeilen ----
    const boardRows = fin.map((e) => {
      const s = songById(e.songId);
      const p = S.pred[e.id] || {};
      const act = e.place;
      const hasAct = act !== undefined && act !== null;
      const rowCls = "pd-row pd-grid" + (act === 1 ? " pd-gold" : act === 2 ? " pd-silver" : act === 3 ? " pd-bronze" : "");
      const flagVar = (s && s.cc) ? { "--flag-url": `url('https://flagcdn.com/${s.cc}.svg')` } : {};

      const juryCells = sortedJury.map((j, ji) => {
        const v = p[j.id];
        const isOwn = j.id === myJuryId;
        const showHidden = hidden && !isOwn;
        const canEdit = (isAdmin) || isOwn;
        const valStr = (v !== undefined && v !== null) ? v : "";

        // Abweichung
        let diffCell = <span className="battle-diff-cell" style={{ color: "var(--muted-dim)", opacity: 0.6 }}>–</span>;
        if (v !== undefined && v !== null && hasAct) {
          const d = Math.abs(v - act);
          diffCell = (d === 0)
            ? <span className="battle-diff-cell" style={parseStyleString(pc(10))}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" style={{ verticalAlign: "-2px" }}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /></svg></span>
            : <span className="battle-diff-cell" style={parseStyleString(pcDiff(d))}>{d}</span>;
        }

        // Tipp-Feld
        let tipEl;
        if (showHidden) {
          tipEl = <span className="hidden-pred">•••</span>;
        } else {
          const isDup = v && dupSets[j.id][v] > 1;
          const numVal = parseInt(valStr);
          const podiumClass = (numVal === 1) ? " podium-1" : (numVal === 2) ? " podium-2" : (numVal === 3) ? " podium-3" : "";
          const isReadonly = !canEdit;
          const tipStyle = isReadonly && !podiumClass
            ? { background: "transparent", border: "1px solid transparent" }
            : { opacity: isReadonly ? 0.8 : 1 };
          const isNQtip = bsh !== "final" && numVal > 10;
          if (isNQtip) { tipStyle.borderColor = "#ff2e57"; tipStyle.color = "#fff"; tipStyle.background = "linear-gradient(160deg, rgba(255,46,87,0.55), rgba(120,10,35,0.7))"; tipStyle.boxShadow = "0 0 12px rgba(255,46,87,0.55)"; }
          tipEl = (
            <input
              type="number" min="1" max={fin.length}
              key={"pred-" + e.id + "-" + j.id + "-" + valStr}
              defaultValue={valStr}
              className={"battle-input" + (isDup ? " dup" : "") + podiumClass + (isNQtip ? " nqtip" : "")}
              readOnly={!canEdit}
              disabled={!canEdit}
              onBlur={(ev) => {
                const val = parseInt(ev.target.value);
                updateS((prev) => {
                  const next = { ...prev, pred: { ...prev.pred } };
                  next.pred[e.id] = { ...(next.pred[e.id] || {}) };
                  if (val > 0) next.pred[e.id][j.id] = val; else delete next.pred[e.id][j.id];
                  return next;
                });
              }}
              onKeyDown={(ev) => { if (ev.key === "Enter") ev.currentTarget.blur(); }}
              style={tipStyle}
            />
          );
        }

        const isNQt = (bsh !== "final" && !showHidden && parseInt(valStr) > 10);
        const nqTag = isNQt ? <span className="pd-nq-tile" title="Platz 11 oder schlechter = NQ"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round"><path d="M2.5 2.5l9 9M11.5 2.5l-9 9" /></svg></span> : null;
        return <div key={"cell-" + e.id + "-" + j.id} className="pd-cell" style={{ "--pc": JCOL[ji % JCOL.length] }}>{nqTag}{tipEl}{diffCell}</div>;
      });

      const placeActStr = hasAct ? act : "";

      return (
        <div key={e.id} className={rowCls} style={flagVar}>
          <div className="pd-place">
            <input
              type="number" min="1" max={fin.length}
              key={"place-" + e.id + "-" + (hasAct ? act : "none")}
              defaultValue={placeActStr}
              onBlur={(ev) => {
                const val = parseInt(ev.target.value);
                updateS((prev) => {
                  const next = { ...prev, years: prev.years.map((yy) => {
                    if (yy.id !== ui.yearId) return yy;
                    const shows = { ...yy.shows };
                    shows[bsh] = shows[bsh].map((en) => {
                      if (en.id !== e.id) return en;
                      const nE = { ...en };
                      if (val > 0) nE.place = val; else delete nE.place;
                      return nE;
                    });
                    return { ...yy, shows };
                  })};
                  return next;
                });
              }}
              onKeyDown={(ev) => { if (ev.key === "Enter") ev.currentTarget.blur(); }}
              className={
                "actual-place-input" +
                (act === 1 ? " actual-1" : act === 2 ? " actual-2" : act === 3 ? " actual-3" : "") +
                (hasAct && placeCount[act] > 1 ? " dup" : "")
              }
            />
          </div>
          <div className="pd-song">
            {s && <span className="pd-cc">{esc(getIso3(s.cc))}</span>}
            <div className="pd-song-text">
              <span className="pd-song-title">{s ? esc(s.title) : ""}</span>
              <span className="pd-song-artist">{s ? esc(s.artist) : ""}</span>
            </div>
          </div>
          <div className="pd-rates">
            {(() => {
              const rr = getRatings(e) || {};
              return sortedJury.map((jj) => rr[jj.id]
                ? <span key={"rt-" + jj.id} className="pd-rate" title={"Bewertung " + jj.name} style={parseStyleString(pc(rr[jj.id]))}>{rr[jj.id]}</span>
                : <span key={"rt-" + jj.id} className="pd-rate pd-rate-empty">–</span>);
            })()}
          </div>
          {juryCells}
        </div>
      );
    });

    // ---- Rangliste (Podium-Leiste) ----
    const rankings = [];
    S.jury.forEach((j) => {
      if (jurorTotals[j.id].count > 0) rankings.push({ name: j.name, sum: jurorTotals[j.id].sum, count: jurorTotals[j.id].count, id: j.id });
    });
    rankings.sort((a, b) => a.sum - b.sum);
    // Gleiche Summe = gleicher Platz. Wer am Ende steht (höchste Summe), ist immer "Letzter Platz".
    rankings.forEach((r) => { r.rank = 1 + rankings.filter((o) => o.sum < r.sum).length; });
    const maxSumR = rankings.length ? rankings[rankings.length - 1].sum : 0;
    rankings.forEach((r) => { r.isLast = r.rank > 1 && r.sum === maxSumR; });

    const podiumHtml = rankings.length > 0 ? (
      <div className="pd-podium">
        {rankings.map((r) => (
          <div key={r.id} className={"pd-pod" + (r.isLast ? "" : (r.rank === 1 ? " p1" : r.rank === 2 ? " p2" : r.rank === 3 ? " p3" : ""))}>
            {r.isLast ? <span className="pd-last-badge" title="Letzter Platz"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9" /></svg></span> : (r.rank <= 3 ? <span className="pd-medal-n">{r.rank}</span> : <span className="pd-pod-rank">{r.rank}</span>)}
            <div className="pd-pod-info">
              <span className="pd-pod-name">{esc(r.name)}</span>
              <span className="pd-pod-sub">{r.isLast ? "Letzter Platz" : (r.rank === 1 ? "Winner" : r.rank + ". Platz")}</span>
            </div>
            <span className="pd-pod-score">{r.sum}</span>
          </div>
        ))}
      </div>
    ) : (
      <p className="empty" style={{ padding: "10px 0 24px" }}>Trage die Tipps und tatsächlichen Plätze ein, um das Leaderboard zu sehen.</p>
    );

    const hiddenToggle = (
      <button className={"pd-hide-btn" + (hidden ? " on" : "")} onClick={A_toggleBattleHidden} title="Nur im Admin-Modus sichtbar">
        {hidden ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.9 17.9A10.1 10.1 0 0112 19C5.6 19 2 12 2 12a18 18 0 015.1-5.9M9.9 5.2A9.7 9.7 0 0112 5c6.4 0 10 7 10 7a18 18 0 01-2.2 3.2" /><path d="M1 1l22 22" /></svg>
        )}
        <span>{hidden ? "Tipps anzeigen" : "Tipps verbergen"}</span>
      </button>
    );

    return (
      <>
        <div className="pd-top">
          <div>
            <h2 style={{ margin: "0 0 4px" }}>Predictions</h2>
            <p className="hint" style={{ margin: 0 }}>{bsh === "final" ? "Trage die Tipps ein — die Abweichung siehst du direkt daneben. Ziel-Symbol = Volltreffer." : "Tippe die Plätze – Platz 11 oder schlechter zählt automatisch als NQ. Ziel-Symbol = Volltreffer."}</p>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
            {newSystem && !forceSh && (
              <div className="tabs tabs-small edle-slider" style={{ margin: 0 }}>
                {y.shows.sf1 && <button className={bsh === "sf1" ? "on" : ""} onClick={() => setUi((u) => ({ ...u, battleShow: "sf1" }))}>Semi 1</button>}
                {y.shows.sf2 && <button className={bsh === "sf2" ? "on" : ""} onClick={() => setUi((u) => ({ ...u, battleShow: "sf2" }))}>Semi 2</button>}
                <button className={bsh === "final" ? "on" : ""} onClick={() => setUi((u) => ({ ...u, battleShow: "final" }))}>Final</button>
              </div>
            )}
            {isAdmin && hiddenToggle}
          </div>
        </div>

        {fin.length ? (
          <>
            {podiumHtml}
            <div className="pd-scroll">
              <div className={"pd-board pd-cols" + (bsh !== "final" ? " tri" : "")} style={{ "--jc": String(sortedJury.length) }}>
                <div className="pd-colbg pd-grid" aria-hidden="true">
                  <span /><span /><span />{sortedJury.map((j) => <span key={"bg-" + j.id} />)}
                </div>
                <div className="pd-head pd-grid">
                  <div>Platz</div>
                  <div>Song</div>
                  <div>Bewertung</div>
                  {sortedJury.map((j, ji) => (
                    <div key={"h-" + j.id} className="pd-head-j" style={{ "--pc": JCOL[ji % JCOL.length] }}>
                      <b>{esc(j.name)}</b>
                      <span><i>Tipp</i><i>Abw.</i></span>
                    </div>
                  ))}
                </div>
                {boardRows}
              </div>
            </div>
          </>
        ) : (
          <p className="empty">Bitte wähle zuerst Songs für diese Show aus.</p>
        )}
      </>
    );
  };

  const renderBattleOld = () => {
    const y = yearObj(ui.yearId);
    const allFin = y.shows.final || [];
    
    // 1. Filtern und nach Platz sortieren
    const fin = allFin.filter((e) => songById(e.songId) && !e.dq);
    fin.sort((a, b) => {
      const pa = (a.place !== undefined && a.place !== null) ? a.place : 9999;
      const pb = (b.place !== undefined && b.place !== null) ? b.place : 9999;
      return pa - pb;
    });

    const hidden = !!S.battleHidden;
    const myJuryId = (isAdmin) ? "j3" : me;
    const sortedJury = [...S.jury].sort((a, b) => a.id.localeCompare(b.id));

    // Duplikate prüfen
    const dupSets = {};
    S.jury.forEach((j) => {
      const c = {};
      fin.forEach((e) => { const v = (S.pred[e.id] || {})[j.id]; if (v) c[v] = (c[v] || 0) + 1; });
      dupSets[j.id] = c;
    });

    // Totals für das Leaderboard berechnen — VOR battleRows,
    // damit das Leaderboard immer den aktuellen Stand sieht
    const jurorTotals = {};
    S.jury.forEach((j) => { jurorTotals[j.id] = { sum: 0, count: 0 }; });
    fin.forEach((e) => {
      const p = S.pred[e.id] || {};
      const act = e.place;
      if (act === undefined || act === null) return;
      S.jury.forEach((j) => {
        const v = p[j.id];
        if (v !== undefined && v !== null) {
          jurorTotals[j.id].sum += Math.abs(v - act);
          jurorTotals[j.id].count++;
        }
      });
    });

    // Tabellenzeilen bauen
    const battleRows = fin.map((e) => {
      const s = songById(e.songId);
      const p = S.pred[e.id] || {};
      const act = e.place;

      // --- Tipp-Spalten ---
      const guessCols = sortedJury.map((j) => {
        const v = p[j.id];
        const isOwn = j.id === myJuryId;
        const showHidden = hidden && !isOwn;

        if (showHidden) {
          return <td key={"guess-" + j.id} style={{ textAlign: "center" }}><span className="hidden-pred">•••</span></td>;
        }

        const valStr = (v !== undefined && v !== null) ? v : "";
        const isDup = v && dupSets[j.id][v] > 1;
        const canEdit = (isAdmin) || isOwn;

        return (
          <td key={"guess-" + j.id} className="col-tipp">
            {(() => {
              const numVal = parseInt(valStr);
              const podiumClass = (numVal === 1) ? " podium-1" : (numVal === 2) ? " podium-2" : (numVal === 3) ? " podium-3" : "";
              const finalClass = "battle-input" + (isDup ? " dup" : "") + podiumClass;
              
              // Wenn man nicht editieren darf, machen wir es transparent und ohne Podiums-Glow, 
              // es sei denn, es ist ein Podiums-Platz (dann soll es ja farbig bleiben)
              const isReadonly = !canEdit;
              const finalStyle = isReadonly && !podiumClass
                ? { background: "transparent", border: "1px solid transparent", width: 45, height: 34, fontSize: "1rem" }
                : { width: 45, height: 34, fontSize: "1rem", opacity: isReadonly ? 0.8 : 1 };
              
              return (
                <input
                  type="number" min="1" max={fin.length}
                  key={"pred-" + e.id + "-" + j.id + "-" + valStr}
                  defaultValue={valStr}
                  className={finalClass}
                  readOnly={!canEdit}
                  disabled={!canEdit}
                  onBlur={(ev) => {
                    const val = parseInt(ev.target.value);
                    updateS((prev) => {
                      const next = { ...prev, pred: { ...prev.pred } };
                      next.pred[e.id] = { ...(next.pred[e.id] || {}) };
                      if (val > 0) next.pred[e.id][j.id] = val; else delete next.pred[e.id][j.id];
                      return next;
                    });
                  }}
                  onKeyDown={(ev) => {
                    if (ev.key === "Enter") ev.currentTarget.blur();
                  }}
                  style={finalStyle}
                />
              );
            })()}
          </td>
        );
      });

      // --- Abweichungs-Spalten ---
      const diffCols = sortedJury.map((j) => {
        const v = p[j.id];
        let diffCell = <span style={{ color: "var(--muted)" }}>–</span>;
        
        if (v !== undefined && v !== null && act !== undefined && act !== null) {
          const d = Math.abs(v - act);
          if (d === 0) {
            diffCell = <span className="battle-diff-cell" style={parseStyleString(pc(10))}>🎯</span>;
          } else {
            diffCell = <span className="battle-diff-cell" style={parseStyleString(pcDiff(d))}>{d}</span>;
          }
        }
        return <td key={"diff-" + j.id} className="col-abw">{diffCell}</td>;
      });

      const placeActStr = (act !== undefined && act !== null) ? act : "–";
      const rowFlagStyle = (s && s.cc) ? { "--flag-url": `url('https://flagcdn.com/${s.cc}.svg')` } : {};

      return (
        <tr key={e.id}>
          {/* Song-Zelle im Scoreboard-Style */}
          <td style={{ ...rowFlagStyle, position: "relative", overflow: "hidden", padding: 0, borderBottom: "1px solid var(--line)" }}>
            <div style={{
              position: "absolute", left: 0, top: "4px", bottom: "4px", width: "200px", /* Top & Bottom auf 4px gesetzt für den Abstand */
              backgroundImage: "var(--flag-url)", backgroundSize: "cover", backgroundPosition: "center",
              maskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,1) 25%, rgba(0,0,0,1) 60%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,1) 25%, rgba(0,0,0,1) 60%, transparent 100%)",
              opacity: 0.65, pointerEvents: "none", zIndex: 0,
              borderRadius: "6px" /* Abgerundete Ecken für den weicheren Look */
            }} />
            {s && (
              <div className="cc-code" style={{ position: "absolute", left: 38, top: "50%", transform: "translateY(-50%)", zIndex: 1, margin: 0 }}>
                {esc(getIso3(s.cc))}
              </div>
            )}
            <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "flex-end", textAlign: "right", padding: "8px 10px", minHeight: 54 }}>
              {s ? (
                <>
                  <div className="sb-title" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", textShadow: "0 1px 3px rgba(0,0,0,0.9)", lineHeight: "1.1", fontSize: "0.9rem" }}>{esc(s.title)}</div>
                  <div className="sb-artist" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", textShadow: "0 1px 3px rgba(0,0,0,0.9)", lineHeight: "1.1", fontSize: "0.75rem" }}>{esc(s.artist)}</div>
                </>
              ) : null}
            </div>
          </td>
          
          {guessCols}
          {diffCols}
          
          <td className="col-place" style={{ textAlign: "center", verticalAlign: "middle" }}>
            <input
              type="number" min="1" max={fin.length}
              key={"place-" + e.id + "-" + placeActStr}
              defaultValue={placeActStr === "–" ? "" : placeActStr}
              onBlur={(ev) => {
                const val = parseInt(ev.target.value);
                updateS((prev) => {
                  const next = { ...prev, years: prev.years.map((yy) => {
                    if (yy.id !== ui.yearId) return yy;
                    const shows = { ...yy.shows };
                    shows["final"] = shows["final"].map((en) => {
                      if (en.id !== e.id) return en;
                      const nE = { ...en };
                      if (val > 0) nE.place = val; else delete nE.place;
                      return nE;
                    });
                    return { ...yy, shows };
                  })};
                  return next;
                });
              }}
              onKeyDown={(ev) => {
                if (ev.key === "Enter") ev.currentTarget.blur();
              }}
              className={
                "battle-input" + 
                (parseInt(placeActStr) === 1 ? " podium-1" : 
                 parseInt(placeActStr) === 2 ? " podium-2" : 
                 parseInt(placeActStr) === 3 ? " podium-3" : "")
              }
              style={{
                width: 45, height: 38, fontSize: "1.2rem", fontWeight: 700,
                color: "var(--gold)",
                background: "linear-gradient(180deg, #2b1e0a 0%, #1a1106 50%, #0a0702 100%)",
                border: "1.5px solid rgba(255,209,102,0.55)",
                borderRadius: 8,
                padding: 0,
              }}
            />
          </td>
        </tr>
      );
    });

    // --- Leaderboard ---
    const rankings = [];
    S.jury.forEach((j) => {
      if (jurorTotals[j.id].count > 0) rankings.push({ name: j.name, sum: jurorTotals[j.id].sum, count: jurorTotals[j.id].count, id: j.id });
    });
    rankings.sort((a, b) => a.sum - b.sum);

    let leaderboardHtml;
    if (rankings.length > 0) {
      const winner = rankings[0];
      const runnerMedals = ["🥈", "🥉"];
      leaderboardHtml = (
        <div style={{ marginTop: 24 }}>
          <div className="battle-podium-winner">
            <div className="medal">🥇</div>
            <div className="name">{esc(winner.name)}</div>
            <div className="score">{winner.sum}</div>
            <div className="label">🎯 Winner · {winner.count} Tipps verglichen</div>
          </div>
          {rankings.length > 1 && (
            <div className="battle-runner-ups">
              {rankings.slice(1).map((r, ri) => {
                const medal = ri < 2 ? runnerMedals[ri] : null;
                const label = ri === 0 ? "2nd Place" : (ri === 1 ? "3rd Place" : (ri + 2) + "th Place");
                return (
                  <div key={r.id} className="battle-runner-up">
                    {medal ? <div className="medal">{medal}</div> : <div className="medal" style={{ fontFamily: "var(--number-font)", fontSize: "1.5rem", color: "var(--muted)" }}>{ri + 2}</div>}
                    <div className="name">{esc(r.name)}</div>
                    <div className="score">{r.sum}</div>
                    <div className="label">{label}</div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      );
    } else {
      leaderboardHtml = <p className="empty" style={{ padding: "30px 0" }}>Trage die Tipps und tatsächlichen Plätze ein, um das Leaderboard zu sehen.</p>;
    }

    const hiddenToggle = (
      <button onClick={A_toggleBattleHidden} style={{ padding: "7px 16px", fontSize: "0.85rem", fontWeight: 700, ...(hidden ? { background: "linear-gradient(135deg,#ff2d95,#a855f7)", borderColor: "transparent", color: "#fff" } : { background: "var(--panel2-solid)", color: "var(--muted)" }) }}>
        {hidden ? "👁️ Tipps anzeigen" : "🙈 Tipps verbergen"}
      </button>
    );

    const topBarBattle = (
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
        <div>
          <h2 style={{ margin: "0 0 4px" }}>Predictions</h2>
          <p className="hint" style={{ margin: 0 }}>Trage die Tipps ein — die Abweichung siehst du rechts. 🎯 = Volltreffer.</p>
        </div>
        <div>{hiddenToggle}</div>
      </div>
    );

    // Tabellen-Header dynamisch aufbauen
    const headerCols = (
      <tr>
        <th style={{ paddingLeft: 15 }}>Song</th>
        {sortedJury.map(j => <th key={"h-g-"+j.id} className="c col-tipp">{esc(j.name)}</th>)}
        {sortedJury.map(j => <th key={"h-d-"+j.id} className="c col-abw">{esc(j.name)}</th>)}
        <th className="c col-place">Platz</th>
      </tr>
    );

    return (
      <>
        {topBarBattle}
        {fin.length ? (
          <div style={{ maxWidth: 1250, margin: "0 auto" }}>
            <table className="sb-table battle-table" style={{ width: "100%", tableLayout: "fixed" }}>
              <thead>{headerCols}</thead>
              <tbody>{battleRows}</tbody>
            </table>
            {leaderboardHtml}
          </div>
        ) : (
          <p className="empty">Bitte wähle zuerst Songs für das Grand Final aus.</p>
        )}
      </>
    );
  };

  // ============================================================
  // RENDER: SCOREBOARD
  // ============================================================
  const renderScoreboard = () => {
    const y = yearObj(ui.yearId);
    let sh = ui.sbShow;
    if (sh !== "all" && !y.shows[sh]) sh = y.shows.final ? "final" : Object.keys(y.shows)[0];

    let rawList = [];
    if (sh === "all") {
      const seenSongs = new Set();
      for (const sKey in y.shows) {
        (y.shows[sKey] || []).forEach((e) => {
          if (e.songId && !seenSongs.has(e.songId)) { seenSongs.add(e.songId); rawList.push(e); }
        });
      }
    } else rawList = y.shows[sh] || [];

    const rows = rawList.map((e) => {
      const s = songById(e.songId);
      if (!s || e.dq) return null;
      const r = getRatings(e);
      const vals = S.jury.map((j) => r[j.id]).filter((v) => v);
      const sum = vals.reduce((a, b) => a + b, 0);
      return { e, s, r, avg: vals.length ? sum / vals.length : null, sum, place: e.place };
    }).filter(Boolean);

    // Rating-Rang immer berechnen (bleibt am Song kleben)
    const ratingsSorted = [...rows].sort((a, b) => (b.avg !== null ? b.avg : -1) - (a.avg !== null ? a.avg : -1));
    let ratingRankCounter = 1;
    ratingsSorted.forEach((row, i) => {
      if (i > 0 && row.avg !== ratingsSorted[i - 1].avg) ratingRankCounter++;
      row.ratingRank = ratingRankCounter;
    });

    // Sortierung
    if (ui.sbSort === "ratings") {
      rows.sort((a, b) => (b.avg !== null ? b.avg : -1) - (a.avg !== null ? a.avg : -1));
    } else {
      rows.sort((a, b) => {
        const getEffectivePlace = (entryObj) => {
          if (sh !== "all") return entryObj.e.place || 9999;
          let gf = null, sf = null;
          if (y.shows.final) { const f = y.shows.final.find((e) => e.songId === entryObj.s.id); if (f && f.place) gf = f.place; }
          if (y.shows.sf1) { const s1 = y.shows.sf1.find((e) => e.songId === entryObj.s.id); if (s1 && s1.place) sf = s1.place; }
          if (!sf && y.shows.sf2) { const s2 = y.shows.sf2.find((e) => e.songId === entryObj.s.id); if (s2 && s2.place) sf = s2.place; }
          if (gf) return gf;
          if (sf) return sf + 1000;
          return 9999;
        };
        const placeA = getEffectivePlace(a);
        const placeB = getEffectivePlace(b);
        if (placeA !== placeB) return placeA - placeB;
        return (b.avg !== null ? b.avg : -1) - (a.avg !== null ? a.avg : -1);
      });
    }

    const lab = initials();

    // Jury-Totals und NQ-Stats
    const juryTotals = {};
    const nqStats = {};
    S.jury.forEach((j) => { juryTotals[j.id] = 0; nqStats[j.id] = { correct: 0, totalGuessed: 0 }; });

    rawList.forEach((e) => {
      if (e.songId) {
        const r = getRatings(e);
        S.jury.forEach((j) => { if (r[j.id]) juryTotals[j.id] += r[j.id]; });
      }
    });

    const showsToProcess = sh === "all" ? ["sf1", "sf2"] : [sh];
    showsToProcess.forEach((showKey) => {
      const list = y.shows[showKey] || [];
      list.forEach((e) => {
        const qp = getQualPred(e);
        const actualNQ = (e.place !== undefined && e.place !== null) ? (e.place > 10) : null;
        if (actualNQ !== null) {
          S.jury.forEach((j) => {
            if (qp[j.id] === false) {
              nqStats[j.id].totalGuessed++;
              if (actualNQ === true) nqStats[j.id].correct++;
            }
          });
        }
      });
    });

    let maxPts = -1, minPts = 99999;
    for (const jId in juryTotals) {
      if (juryTotals[jId] > maxPts) maxPts = juryTotals[jId];
      if (juryTotals[jId] < minPts) minPts = juryTotals[jId];
    }
    if (maxPts === minPts || maxPts === 0) { maxPts = -1; minPts = 99999; }

    // ---- Umschalter (Show + Sortierung) ----
    const showSwitch = (
      <div className="tabs tabs-small edle-slider" style={{ margin: 0 }}>
        {Object.keys(SHOWS).filter((k) => y.shows[k]).map((k) => (
          <button key={k} className={sh === k ? "on" : ""} onClick={() => setUi((u) => ({ ...u, sbShow: k }))}>{SHOWS[k]}</button>
        ))}
        <button className={sh === "all" ? "on" : ""} onClick={() => setUi((u) => ({ ...u, sbShow: "all" }))}>All Songs</button>
      </div>
    );

    const sortToggleBtn = (
      <div className="tabs tabs-small edle-slider" style={{ margin: 0 }}>
        <button className={ui.sbSort === "ratings" ? "on" : ""} onClick={() => setUi((u) => ({ ...u, sbSort: "ratings" }))}>Ratings</button>
        <button className={ui.sbSort === "placement" ? "on" : ""} onClick={() => setUi((u) => ({ ...u, sbSort: "placement" }))}>Placement</button>
      </div>
    );

    // ---- Juroren-Karten ----
    const jurorCards = (
      <div className="sc-jurors">
        {S.jury.map((j) => {
          const total = juryTotals[j.id];
          let ptsCol = "var(--cyan)";
          if (total === maxPts) ptsCol = "var(--green)";
          if (total === minPts) ptsCol = "#ffb3c1";

          let nqExtra = null;
          if (sh !== "final") {
            const st = nqStats[j.id];
            const glowStyle = (st.totalGuessed > 0 && st.correct === st.totalGuessed) ? "var(--gold)" : "var(--muted)";
            nqExtra = <span className="sc-juror-nq" style={{ color: glowStyle }}><span className="xmark">✕</span>{st.correct} / {st.totalGuessed}</span>;
          }
          return (
            <div key={j.id} className="sc-juror">
              <span className="sc-juror-name">{esc(j.name)}</span>
              <span className="sc-juror-pts" style={{ color: ptsCol }}>{total}<small>PTS</small></span>
              {nqExtra}
            </div>
          );
        })}
      </div>
    );

    // ---- Song-Zeilen ----
    const renderSbRow = (x) => {
      const rank = x.ratingRank;
      const rowBoycotted = isBoycotted(x.s.id);
      const qp = getQualPred(x.e);

      const tileCells = S.jury.map((j) => {
        const p = x.r[j.id];
        const nq = qp[j.id] === false;
        if (rowBoycotted) return <div key={j.id} />;
        return (
          <div key={j.id} style={{ display: "flex", justifyContent: "center" }}>
            <span className={"sc-tile" + (p ? "" : " empty")} style={p ? parseStyleString(pc(p)) : undefined}>
              {p ? p : "–"}
              {nq && <span className="sc-nq">✕</span>}
            </span>
          </div>
        );
      });

      let placeDisplay = "–";
      if (x.e.place !== undefined && x.e.place !== null) {
        if (sh === "all") {
          let sfPlace = null;
          if (y.shows.sf1) { const sf1e = y.shows.sf1.find((e) => e.songId === x.s.id); if (sf1e && sf1e.place) sfPlace = sf1e.place; }
          if (!sfPlace && y.shows.sf2) { const sf2e = y.shows.sf2.find((e) => e.songId === x.s.id); if (sf2e && sf2e.place) sfPlace = sf2e.place; }
          let gfPlace = null;
          if (y.shows.final) { const finE = y.shows.final.find((e) => e.songId === x.s.id); if (finE && finE.place) gfPlace = finE.place; }
          const parts = [];
          if (sfPlace) parts.push(<span key="sf" style={{ fontSize: "0.65rem", color: "var(--muted)" }}>SF: {sfPlace}.</span>);
          if (gfPlace) parts.push(<span key="gf" style={{ fontSize: "0.75rem", fontWeight: 800, color: "var(--gold)" }}>GF: {gfPlace}.</span>);
          if (parts.length) placeDisplay = <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, lineHeight: 1.1 }}>{parts}</div>;
          else placeDisplay = x.e.place + ".";
        } else {
          placeDisplay = x.e.place + ".";
        }
      }

      return (
        <div
          key={x.e.id}
          className={"pd-row sc-grid" + (rank === 1 ? " pd-gold" : rank === 2 ? " pd-silver" : rank === 3 ? " pd-bronze" : "")}
          style={{ "--flag-url": `url('https://flagcdn.com/${x.s.cc}.svg')` }}
        >
          <div className="sc-rank">{rank}</div>
          <div className="pd-song">
            <span className="pd-cc">{esc(getIso3(x.s.cc))}</span>
            <div className="pd-song-text">
              <span className="pd-song-title">
                {rowBoycotted && <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ff6b81" strokeWidth="2.6" strokeLinecap="round" style={{ marginRight: 6, verticalAlign: "-1px", flexShrink: 0 }}><circle cx="12" cy="12" r="9" /><path d="M5.6 5.6l12.8 12.8" /></svg>}
                {esc(x.s.title)}
              </span>
              <span className="pd-song-artist">{esc(x.s.artist)}</span>
            </div>
          </div>
          {tileCells}
          <div className="sc-num">{x.avg == null ? "–" : x.sum}</div>
          <div className="sc-num sc-avg">{x.avg == null ? "–" : <AvgRing avg={x.avg} />}</div>
          <div className="sc-place">{placeDisplay}</div>
        </div>
      );
    };

    // Placement-Sortierung in den Halbfinals: Auto-Qualifier oben extra, dann Lücke, dann Platz 1 – offen
    const isAQ = (x) => (x.e.autoFinal !== undefined ? x.e.autoFinal : ["de", "fr", "it", "es", "gb", "kr"].indexOf(x.s.cc) !== -1);
    const aqRows = false ? rows.filter(isAQ).sort((a, b) => {
      const pa = a.e.place || 9999, pb = b.e.place || 9999;
      if (pa !== pb) return pa - pb;
      return (b.avg !== null ? b.avg : -1) - (a.avg !== null ? a.avg : -1);
    }) : [];
    let sbRows;
    if (aqRows.length) {
      const restRows = rows.filter((x) => !isAQ(x));
      sbRows = [
        <div key="aq-box" className="sc-aq-box">
          <div className="sc-sep">✓ Auto Qualifier<small>direkt im Finale</small></div>
          {aqRows.map(renderSbRow)}
        </div>,
        <div key="aq-gap" className="sc-gap" />,
        <div key="rest-h" className="sc-sep sc-sep-open">Platz 1 – offen</div>,
        ...restRows.map(renderSbRow),
      ];
    } else sbRows = rows.map(renderSbRow);

    return (
      <>
        <div className="sc-toolbar">
          {showSwitch}
          {sortToggleBtn}
        </div>

        {jurorCards}

        {rows.length ? (
          <div className="pd-scroll">
            <div className="pd-board" style={{ "--jc": String(S.jury.length) }}>
              <div className="pd-head sc-grid">
                <div>#</div>
                <div style={{ textAlign: "left" }}>Song</div>
                {lab.map((c, i) => <div key={"lh-" + i} title={S.jury[i] ? S.jury[i].name : ""}>{c}</div>)}
                <div>Total</div>
                <div>Ø</div>
                <div>Place</div>
              </div>
              {sbRows}
            </div>
          </div>
        ) : <p className="empty">Nothing to show yet.</p>}
      </>
    );
  };

  const renderScoreboardOld = () => {
    const y = yearObj(ui.yearId);
    let sh = ui.sbShow;
    if (sh !== "all" && !y.shows[sh]) sh = y.shows.final ? "final" : Object.keys(y.shows)[0];

    let rawList = [];
    if (sh === "all") {
      const seenSongs = new Set();
      for (const sKey in y.shows) {
        (y.shows[sKey] || []).forEach((e) => {
          if (e.songId && !seenSongs.has(e.songId)) { seenSongs.add(e.songId); rawList.push(e); }
        });
      }
    } else rawList = y.shows[sh] || [];

    const rows = rawList.map((e) => {
      const s = songById(e.songId);
      if (!s || e.dq) return null;
      const r = getRatings(e);
      const vals = S.jury.map((j) => r[j.id]).filter((v) => v);
      const sum = vals.reduce((a, b) => a + b, 0);
      return { e, s, r, avg: vals.length ? sum / vals.length : null, sum, place: e.place };
    }).filter(Boolean);

    // ---- Rating-Rang IMMER berechnen (bleibt am Song kleben) ----
    const ratingsSorted = [...rows].sort((a, b) => (b.avg !== null ? b.avg : -1) - (a.avg !== null ? a.avg : -1));
    let ratingRankCounter = 1;
    ratingsSorted.forEach((row, i) => {
      if (i > 0 && row.avg !== ratingsSorted[i - 1].avg) ratingRankCounter++;
      row.ratingRank = ratingRankCounter;
    });

    // ---- SORTIER-LOGIK ----
    if (ui.sbSort === "ratings") {
      // Sortiert nach UNSEREN Punkten (Average), höchste zuerst
      rows.sort((a, b) => (b.avg !== null ? b.avg : -1) - (a.avg !== null ? a.avg : -1));
    } else {
      // Sortiert nach den ECHTEN Plätzen aus der Show
      rows.sort((a, b) => {
        const getEffectivePlace = (entryObj) => {
          if (sh !== "all") return entryObj.e.place || 9999;
          
          let gf = null, sf = null;
          if (y.shows.final) { 
            const f = y.shows.final.find(e => e.songId === entryObj.s.id); 
            if (f && f.place) gf = f.place; 
          }
          if (y.shows.sf1) { 
            const s1 = y.shows.sf1.find(e => e.songId === entryObj.s.id); 
            if (s1 && s1.place) sf = s1.place; 
          }
          if (!sf && y.shows.sf2) { 
            const s2 = y.shows.sf2.find(e => e.songId === entryObj.s.id); 
            if (s2 && s2.place) sf = s2.place; 
          }
          
          if (gf) return gf;
          if (sf) return sf + 1000;
          return 9999;
        };

        const placeA = getEffectivePlace(a);
        const placeB = getEffectivePlace(b);
        
        if (placeA !== placeB) return placeA - placeB;
        return (b.avg !== null ? b.avg : -1) - (a.avg !== null ? a.avg : -1);
      });
    }

    const lab = initials();

    // ---- NEU: Jury-Totals und NQ-Stats für das Scoreboard berechnen ----
    const juryTotals = {};
    const nqStats = {};
    S.jury.forEach((j) => { 
      juryTotals[j.id] = 0; 
      nqStats[j.id] = { correct: 0, totalGuessed: 0 }; 
    });

    // Punkte zusammenrechnen (nur für die aktuell angezeigte Show/All Songs)
    rawList.forEach((e) => {
      if (e.songId) {
        const r = getRatings(e);
        S.jury.forEach((j) => { if (r[j.id]) juryTotals[j.id] += r[j.id]; });
      }
    });

    // NQ Stats berechnen (Bei "all" zählen sowohl SF1 als auch SF2 Tipps)
    const showsToProcess = sh === "all" ? ["sf1", "sf2"] : [sh];
    showsToProcess.forEach((showKey) => {
      const list = y.shows[showKey] || [];
      list.forEach((e) => {
        const qp = getQualPred(e);
        const actualNQ = (e.place !== undefined && e.place !== null) ? (e.place > 10) : null;
        
        if (actualNQ !== null) {
          S.jury.forEach((j) => {
            if (qp[j.id] === false) {
              nqStats[j.id].totalGuessed++;
              if (actualNQ === true) nqStats[j.id].correct++;
            }
          });
        }
      });
    });

    // Höchste / Niedrigste Punktzahl für die Farb-Markierung (Grün/Rot)
    let maxPts = -1, minPts = 99999;
    for (const jId in juryTotals) {
      if (juryTotals[jId] > maxPts) maxPts = juryTotals[jId];
      if (juryTotals[jId] < minPts) minPts = juryTotals[jId];
    }
    if (maxPts === minPts || maxPts === 0) { maxPts = -1; minPts = 99999; }

    // ---- NEU: Die Jury-Bubbles (HTML) ----
    const juryBubbles = (
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", justifyContent: "center", marginTop: 16 }}>
        {S.jury.map((j) => {
          const total = juryTotals[j.id];
          let ptsCol = "var(--cyan)";
          if (total === maxPts) ptsCol = "var(--green)";
          if (total === minPts) ptsCol = "#ffb3c1";

          // Zeigt NQs an, außer bei Grand Final
          let nqExtra = null;
          if (sh !== "final") {
            const st = nqStats[j.id];
            // Glüht Gold, wenn alle Tipps richtig sind
            const glowStyle = (st.totalGuessed > 0 && st.correct === st.totalGuessed) ? "var(--gold)" : "var(--muted)";
            nqExtra = (
              <span style={{ fontSize: "0.7rem", fontWeight: 700, borderLeft: "1px solid var(--line)", paddingLeft: 8, color: glowStyle }}>
                {st.correct} / {st.totalGuessed} NQs
              </span>
            );
          }
          return (
            <div key={j.id} style={{ background: "linear-gradient(145deg, rgba(30,18,60,0.95) 0%, rgba(15,8,32,0.98) 100%)", border: "1px solid rgba(94,58,168,0.4)", padding: "7px 16px", borderRadius: 999, fontSize: "0.83rem", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 8, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)" }}>
              <span style={{ color: "var(--ink)" }}>{esc(j.name)}</span>
              <span style={{ color: ptsCol }}>{total} pts</span>
              {nqExtra}
            </div>
          );
        })}
      </div>
    );

    const sbRows = rows.map((x, i) => {
      const rank = x.ratingRank;
      const rankClass = rank === 1 ? " sb-top1" : (rank === 2 ? " sb-top2" : (rank === 3 ? " sb-top3" : ""));
      const rowBoycotted = isBoycotted(x.s.id);

      const chips = [], nqChips = [];
      const qp = getQualPred(x.e);
      S.jury.forEach((j) => {
        const p = x.r[j.id];
        if (p) {
          const styleObj = parseStyleString(pc(p));
          chips.push(<span key={j.id} className="cell" style={{ ...styleObj, display: "inline-block", margin: "0 2px", fontSize: "1.05rem", width: 34, height: 34, lineHeight: "30px", padding: 0 }}>{p}</span>);
        } else {
          chips.push(<span key={j.id} className="cell" style={{ background: "var(--panel2-solid)", color: "var(--muted-dim)", display: "inline-block", margin: "0 2px", width: 34, height: 34, lineHeight: "30px", padding: 0 }}>–</span>);
        }
        const jQual = qp[j.id];
        if (jQual === false) {
          nqChips.push(<span key={j.id} className="cell" style={{ background: "rgba(255,77,109,0.2)", color: "#ffb3c1", border: "1px solid rgba(255,77,109,0.4)", display: "inline-block", margin: "0 2px", fontSize: "0.85rem", padding: "2px 6px", width: 34, height: 34, lineHeight: "30px" }}>NQ</span>);
        } else {
          nqChips.push(<span key={j.id} className="cell" style={{ background: "transparent", border: "1px dashed rgba(255,255,255,0.1)", color: "transparent", display: "inline-block", margin: "0 2px", fontSize: "0.85rem", padding: "2px 6px", width: 34, height: 34, lineHeight: "30px" }}>-</span>);
        }
      });

      let placeDisplay = "-";
      if (x.e.place !== undefined && x.e.place !== null) {
        if (sh === "all") {
          let sfPlace = null;
          if (y.shows.sf1) { const sf1e = y.shows.sf1.find((e) => e.songId === x.s.id); if (sf1e && sf1e.place) sfPlace = sf1e.place; }
          if (!sfPlace && y.shows.sf2) { const sf2e = y.shows.sf2.find((e) => e.songId === x.s.id); if (sf2e && sf2e.place) sfPlace = sf2e.place; }
          let gfPlace = null;
          if (y.shows.final) { const finE = y.shows.final.find((e) => e.songId === x.s.id); if (finE && finE.place) gfPlace = finE.place; }
          const parts = [];
          if (sfPlace) parts.push(<span key="sf" style={{ fontSize: "0.65rem", color: "var(--muted)" }}>SF: {sfPlace}.</span>);
          if (gfPlace) parts.push(<span key="gf" style={{ fontSize: "0.75rem", fontWeight: 800, color: "var(--gold)" }}>GF: {gfPlace}.</span>);
          if (parts.length) placeDisplay = <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, lineHeight: 1.1 }}>{parts}</div>;
          else placeDisplay = x.e.place + ".";
        } else {
          placeDisplay = x.e.place + ".";
        }
      }

      const rowFlagStyle = { 
        "--flag-url": `url('https://flagcdn.com/${x.s.cc}.svg')`,
        position: "relative",
        overflow: "hidden"
      };

      return (
        <tr key={x.e.id} className={rankClass}>
          <td className="sb-rank-cell" style={{ textAlign: "center", padding: 0 }}>{rank}</td>
          <td style={{ ...rowFlagStyle, padding: 0 }}>
            {/* Flaggen-Hintergrund: nur halb so breit, links und rechts weich ausgeblendet */}
            <div style={{
              position: "absolute", left: 0, top: "4px", bottom: "4px", width: "200px",
              backgroundImage: "var(--flag-url)", backgroundSize: "cover", backgroundPosition: "center",
              maskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,1) 25%, rgba(0,0,0,1) 60%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,1) 25%, rgba(0,0,0,1) 60%, transparent 100%)",
              opacity: 0.65, pointerEvents: "none", zIndex: 0,
              borderRadius: "6px"
            }} />
            
            {/* Inhalt (Code + Text) */}
            <div style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "6px 10px" }}>
              {/* Ländercode ganz links */}
              <div className="cc-code" style={{ position: "static", transform: "none", margin: 0 }}>
                {esc(getIso3(x.s.cc))}
              </div>
              
              {/* Songtext + Artist ganz rechts */}
              <div className="sb-song-info" style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", textAlign: "right", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", minWidth: 0 }}>
                <div className="sb-title" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", textShadow: "0 1px 3px rgba(0,0,0,0.9)", lineHeight: "1.1", fontSize: "0.9rem", display: "flex", alignItems: "center", gap: 6 }}>
                  {rowBoycotted && (
                    <span style={{ fontSize: "0.6rem", fontWeight: 800, letterSpacing: "0.08em", color: "#ffb3c1", background: "rgba(255,77,109,0.18)", border: "1px solid rgba(255,77,109,0.5)", borderRadius: 999, padding: "1px 6px", flexShrink: 0 }}>🚫</span>
                  )}
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{esc(x.s.title)}</span>
                </div>
                <div className="sb-artist" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", textShadow: "0 1px 3px rgba(0,0,0,0.9)", lineHeight: "1.1", fontSize: "0.75rem" }}>{esc(x.s.artist)}</div>
              </div>
            </div>
          </td>
          <td style={{ textAlign: "left", paddingLeft: 8, verticalAlign: "middle", whiteSpace: "nowrap", overflow: "hidden" }}>{chips}</td>
          <td style={{ textAlign: "left", paddingLeft: 8, verticalAlign: "middle", whiteSpace: "nowrap", overflow: "hidden" }}>{nqChips}</td>
          <td className="sb-score-cell"><b>{x.avg == null ? "–" : x.sum}</b></td>
          <td className="sb-score-cell"><b>{x.avg == null ? "–" : x.avg.toFixed(1)}</b></td>
          <td style={{ textAlign: "center", width: 50 }}>{placeDisplay}</td>
        </tr>
      );
    });

    const headerLTPK = (
  <div style={{ display: "flex", justifyContent: "flex-start", gap: 0, padding: 0, marginLeft: -3 }}>
    {lab.map((c, i) => <span key={i} style={{ display: "inline-block", width: 35, margin: "0 2px", textAlign: "center", fontSize: "0.7rem", color: "var(--muted)" }}>{c}</span>)}
  </div>
);
const headerNQ = (
  <div style={{ display: "flex", justifyContent: "flex-start", gap: 0, padding: 0, marginLeft: -3 }}>
    {lab.map((c, i) => <span key={i} style={{ display: "inline-block", width: 35, margin: "0 2px", textAlign: "center", fontSize: "0.6rem", color: "var(--muted)" }}>{c}</span>)}
  </div>
);
    const sortToggleBtn = (
      <div className="tabs edle-slider" style={{ border: "none", margin: 0, padding: 4, borderRadius: 999, display: "inline-flex", gap: 4 }}>
        <button className={ui.sbSort === "ratings" ? "on" : ""} style={{ border: "none", margin: 0 }} onClick={() => setUi((u) => ({ ...u, sbSort: "ratings" }))}>Ratings</button>
        <button className={ui.sbSort === "placement" ? "on" : ""} style={{ border: "none", margin: 0 }} onClick={() => setUi((u) => ({ ...u, sbSort: "placement" }))}>Placement</button>
      </div>
    );

    return (
      <>
        {/* Header-Zeile: Switcher links, Sortierung rechts */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16, maxWidth: 1100, margin: "0 auto 14px" }}>
          <div>{renderSwitcher()}</div>
          <div>{sortToggleBtn}</div>
        </div>
        
        {juryBubbles}
        
        {rows.length ? (
          <div style={{ maxWidth: 1250, margin: "0 auto" }}>
            <table className="sb-table" style={{ width: "100%", tableLayout: "fixed" }}>
              <thead>
                <tr>
                  <th style={{ textAlign: "center", width: 35 }}>#</th>
                  <th style={{ width: 260 }}>Song</th>
                  <th className="c" style={{ width: 176 }}>{headerLTPK}</th>
                  <th className="c" style={{ width: 176 }}>{headerNQ}</th>
                  <th className="c" style={{ width: 80 }}>Total</th>
                  <th className="c" style={{ width: 80 }}>Ø</th>
                  <th className="c" style={{ width: 80 }}>Place</th>
                </tr>
              </thead>
              <tbody>{sbRows}</tbody>
            </table>
          </div>
        ) : <p className="empty">Nothing to show yet.</p>}
      </>
    );
  };
    // ============================================================
  // RENDER: STATS VIEW
  // ============================================================
  const renderTypeSeg = (sphere) => (
    <div className="map-segs">
      {CONTEST_TYPES.map((t) => (
        <button
          key={t[0]}
          className={(sphere ? "sphere-btn sm" : "map-seg") + ((ui.cType || "esc") === t[0] ? " on" : "")}
          onClick={() => setUi((u) => ({ ...u, cType: t[0] }))}
        >{t[1]}</button>
      ))}
    </div>
  );

  const renderStatsView = () => {
    if (!currentUser) {
      return (
        <div style={{ paddingTop: 18 }}>
          <button className="ghost" onClick={A_home}>← Back</button>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "60vh", fontSize: "6rem", filter: "drop-shadow(0 0 24px rgba(255,209,102,0.6))" }}>🔒</div>
        </div>
      );
    }

    // ---- Alle Ratings aggregieren ----
    // songId -> { juryId: points }
    // Nur Songs des gewählten Wettbewerbs (Eurovision / Asia / Junior) berücksichtigen
    const cType = ui.cType || "esc";
    const typeSongIds = new Set();
    S.years.forEach((yy) => {
      if (contestType(yy) !== cType) return;
      for (const shk in yy.shows) yy.shows[shk].forEach((en) => { if (en.songId) typeSongIds.add(en.songId); });
    });
    const allRatings = {};
    const rawRatings = S.ratings || {};
    for (const sid in rawRatings) { if (typeSongIds.has(sid)) allRatings[sid] = rawRatings[sid]; }

    // 1) Höchste je gegebene Punktzahl
    let highestRating = null; // { value, juryId, songId, songTitle, songCc, year }
    // 2) Häufigster 12er-Empfänger (Song) und 12er-Geber (Jury)
    const twelveReceivers = {}; // songId -> count
    const twelveGivers = {};    // juryId -> count
    // 3) Großzügigster Juror (höchster Durchschnitt)
    const juryStats = {}; // juryId -> { sum, count }
    S.jury.forEach((j) => { juryStats[j.id] = { sum: 0, count: 0 }; });
    // 4) Beliebtester Song (höchster Durchschnitt über alle Jurys)
    const songStats = {}; // songId -> { sum, count }

    for (const songId in allRatings) {
      const song = songById(songId);
      if (!song) continue;
      const entries = allRatings[songId];
      for (const juryId in entries) {
        const val = entries[juryId];
        if (val === undefined || val === null || val < 1) continue;

        if (!highestRating || val > highestRating.value) {
          highestRating = {
            value: val,
            juryId,
            songId,
            songTitle: song.title,
            songCc: song.cc,
            year: song.year,
          };
        }

        if (val === 12) {
          twelveReceivers[songId] = (twelveReceivers[songId] || 0) + 1;
          twelveGivers[juryId] = (twelveGivers[juryId] || 0) + 1;
        }

        if (juryStats[juryId]) {
          juryStats[juryId].sum += val;
          juryStats[juryId].count++;
        }
        if (!songStats[songId]) songStats[songId] = { sum: 0, count: 0 };
        songStats[songId].sum += val;
        songStats[songId].count++;
      }
    }

    // Großzügigster Juror (höchster Ø)
    let mostGenerousJury = null;
    for (const juryId in juryStats) {
      const s = juryStats[juryId];
      if (s.count === 0) continue;
      const avg = s.sum / s.count;
      if (!mostGenerousJury || avg > mostGenerousJury.avg) {
        mostGenerousJury = { juryId, avg, count: s.count };
      }
    }

    // Strengster Juror (niedrigster Ø)
    let strictestJury = null;
    for (const juryId in juryStats) {
      const s = juryStats[juryId];
      if (s.count === 0) continue;
      const avg = s.sum / s.count;
      if (!strictestJury || avg < strictestJury.avg) {
        strictestJury = { juryId, avg, count: s.count };
      }
    }

    // ---- Song-Aggregation über ALLE Jahre ----
    // Pro Song: Summe + Anzahl (nur nicht-boykottierte)
    const globalSongStats = {}; // songId -> { sum, count, song }
    for (const songId in allRatings) {
      const song = songById(songId);
      if (!song) continue;
      if (isBoycotted(songId)) continue;
      const entries = allRatings[songId];
      const vals = Object.values(entries).filter((v) => v !== undefined && v !== null && v >= 1);
      if (!vals.length) continue;
      globalSongStats[songId] = {
        sum: vals.reduce((a, b) => a + b, 0),
        count: vals.length,
        song,
      };
    }
    const globalSongs = Object.values(globalSongStats);
    const over40Songs = globalSongs.filter((s) => s.sum >= 40).sort((a, b) => b.sum - a.sum);
    const over40Count = over40Songs.length;
    const over40Top = over40Songs[0] || null;
    const over35Count = globalSongs.filter((s) => s.sum >= 35).length;
    const under15Count = globalSongs.filter((s) => s.sum < 15).length;

    // Häufigster 12er-Empfänger
    let mostTwelvesSong = null;
    for (const songId in twelveReceivers) {
      const count = twelveReceivers[songId];
      if (!mostTwelvesSong || count > mostTwelvesSong.count) {
        const song = songById(songId);
        if (!song) continue;
        mostTwelvesSong = { songId, count, song };
      }
    }

    // Häufigster 12er-Geber
    let mostTwelvesGiver = null;
    for (const juryId in twelveGivers) {
      const count = twelveGivers[juryId];
      if (!mostTwelvesGiver || count > mostTwelvesGiver.count) {
        mostTwelvesGiver = { juryId, count };
      }
    }

    // ---- Jury-Vergleich: Matrix mit durchschnittlicher Differenz ----
    // Für jedes Paar (A, B): über alle Songs, die BEIDE bewertet haben:
    // Summe |ratingA - ratingB| / Anzahl
    const juryComparison = {};
    const juryIds = S.jury.map((j) => j.id);
    for (let i = 0; i < juryIds.length; i++) {
      for (let k = i + 1; k < juryIds.length; k++) {
        const a = juryIds[i], b = juryIds[k];
        let sum = 0, count = 0;
        for (const songId in allRatings) {
          const entries = allRatings[songId];
          const va = entries[a], vb = entries[b];
          if (va !== undefined && va !== null && vb !== undefined && vb !== null) {
            sum += Math.abs(va - vb);
            count++;
          }
        }
        juryComparison[a + "-" + b] = {
          a, b,
          avgDiff: count > 0 ? sum / count : null,
          count,
        };
      }
    }

    // Beste & schlechteste Paare
    const comparisonPairs = Object.values(juryComparison).filter((p) => p.avgDiff !== null);
    comparisonPairs.sort((p1, p2) => p1.avgDiff - p2.avgDiff);
    const mostSimilar = comparisonPairs[0] || null;
    const mostDifferent = comparisonPairs[comparisonPairs.length - 1] || null;

    // ---- Render ----
    const fmtAvg = (n) => n === null || n === undefined ? "–" : n.toFixed(2);

    // Bubble-Card für Stats
    const StatCard = ({ icon, title, value, subtitle, accent }) => (
      <div style={{
        background: "linear-gradient(145deg, rgba(30,18,60,0.95) 0%, rgba(15,8,32,0.98) 100%)",
        border: `1px solid ${accent || "rgba(94,58,168,0.4)"}`,
        borderRadius: 18,
        padding: "18px 20px",
        display: "flex",
        flexDirection: "column",
        gap: 6,
        boxShadow: accent
          ? `inset 0 1px 0 rgba(255,255,255,0.06), 0 4px 16px rgba(0,0,0,0.4), 0 0 16px ${accent}22`
          : "inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: "1.4rem", filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.5))" }}>{icon}</span>
          <span style={{ fontSize: "0.7rem", fontWeight: 800, color: "var(--muted)", letterSpacing: "0.12em", textTransform: "uppercase" }}>{title}</span>
        </div>
        <div style={{
          fontFamily: "var(--display)",
          fontSize: "1.4rem",
          fontWeight: 800,
          color: accent || "var(--ink)",
          letterSpacing: "-0.01em",
          lineHeight: 1.2,
          textShadow: accent ? `0 0 12px ${accent}66` : "none",
        }}>{value}</div>
        {subtitle && (
          <div style={{ fontSize: "0.78rem", color: "var(--muted)", fontWeight: 500, lineHeight: 1.35 }}>{subtitle}</div>
        )}
      </div>
    );

    return (
      <>
        <div style={{ paddingTop: 18 }}>
          <button
            onClick={A_home}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "9px 18px 9px 14px",
              borderRadius: 999,
              background: "linear-gradient(145deg, rgba(40,24,82,0.95) 0%, rgba(20,10,45,1) 100%)",
              border: "1px solid rgba(148,94,255,0.35)",
              color: "var(--ink)",
              fontWeight: 700,
              fontSize: "0.85rem",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08), 0 2px 8px rgba(0,0,0,0.35)",
              cursor: "pointer",
              transition: "transform 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = "translateX(-2px)"; e.currentTarget.style.borderColor = "rgba(168,85,247,0.7)"; e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.12), 0 4px 14px rgba(0,0,0,0.4), 0 0 18px rgba(168,85,247,0.2)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = "translateX(0)"; e.currentTarget.style.borderColor = "rgba(148,94,255,0.35)"; e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.08), 0 2px 8px rgba(0,0,0,0.35)"; }}
          >
            <span style={{ fontSize: "1rem", lineHeight: 1 }}>←</span> Back
          </button>
        </div>

        <h2 style={{ margin: "24px 0 8px", fontSize: "2rem" }}>📊 Statistiken</h2>
        <p className="hint" style={{ marginBottom: 14 }}>Rekorde, Vergleiche und Kuriositäten aus allen bisherigen Bewertungen.</p>
        <div style={{ marginBottom: 24 }}>{renderTypeSeg()}</div>

        {/* === REKORDE === */}
        <h3 style={{ marginBottom: 14, fontSize: "1.1rem", color: "var(--gold)" }}>🏆 Rekorde</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14, marginBottom: 32 }}>

          <StatCard
            icon="💯"
            title="Songs über 40 Pts"
            value={`${over40Count} ${over40Count === 1 ? "Song" : "Songs"}`}
            subtitle={over40Count > 0
              ? `Höchster: ${over40Top.song.title} (${over40Top.sum})`
              : "Kein Song hat 40 Punkte erreicht"}
            accent="var(--gold)"
          />

          <StatCard
            icon="🎯"
            title="Songs über 35 Pts"
            value={`${over35Count} ${over35Count === 1 ? "Song" : "Songs"}`}
            subtitle={`${under15Count} ${under15Count === 1 ? "Song" : "Songs"} unter 15 Punkten`}
            accent="var(--cyan)"
          />

          {mostTwelvesSong && (
            <StatCard
              icon="🎯"
              title="Meiste 12er"
              value={`${mostTwelvesSong.count} × 12`}
              subtitle={`${mostTwelvesSong.song.title} – ${mostTwelvesSong.song.artist} (${mostTwelvesSong.song.cc.toUpperCase()}, ${mostTwelvesSong.song.year})`}
              accent="var(--violet)"
            />
          )}

          {mostTwelvesGiver && (
            <StatCard
              icon="💜"
              title="12er-König"
              value={`${mostTwelvesGiver.count} × 12`}
              subtitle={`${jname(mostTwelvesGiver.juryId)} hat am häufigsten 12 Punkte vergeben`}
              accent="var(--pink)"
            />
          )}

          {mostGenerousJury && (
            <StatCard
              icon="🎁"
              title="Großzügigster Juror"
              value={`Ø ${fmtAvg(mostGenerousJury.avg)}`}
              subtitle={`${jname(mostGenerousJury.juryId)} · ${mostGenerousJury.count} Bewertungen`}
              accent="var(--green)"
            />
          )}

          {strictestJury && (
            <StatCard
              icon="🧊"
              title="Strengster Juror"
              value={`Ø ${fmtAvg(strictestJury.avg)}`}
              subtitle={`${jname(strictestJury.juryId)} · ${strictestJury.count} Bewertungen`}
              accent="var(--cyan)"
            />
          )}

        </div>

        {/* === JURY-VERGLEICH === */}
        <h3 style={{ marginBottom: 14, fontSize: "1.1rem", color: "var(--cyan)" }}>🔍 Jury-Vergleich</h3>
        <p className="hint" style={{ marginBottom: 16 }}>
          Durchschnittliche Punkte-Differenz zwischen jedem Jury-Paar. Niedriger = ähnlicher Geschmack.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 14, marginBottom: 20 }}>
          {mostSimilar && (
            <div style={{
              background: "linear-gradient(145deg, rgba(74,222,128,0.12) 0%, rgba(15,8,32,0.98) 100%)",
              border: "1.5px solid rgba(74,222,128,0.5)",
              borderRadius: 18,
              padding: "16px 20px",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08), 0 0 20px rgba(74,222,128,0.15)",
            }}>
              <div style={{ fontSize: "0.7rem", fontWeight: 800, color: "var(--green)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 4 }}>
                👯 Ähnlichster Geschmack
              </div>
              <div style={{ fontFamily: "var(--display)", fontSize: "1.15rem", fontWeight: 800, color: "#fff", marginBottom: 4 }}>
                {jname(mostSimilar.a)} & {jname(mostSimilar.b)}
              </div>
              <div style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                Ø Differenz: <b style={{ color: "var(--green)" }}>{fmtAvg(mostSimilar.avgDiff)}</b> · {mostSimilar.count} gemeinsame Songs
              </div>
            </div>
          )}

          {mostDifferent && (
            <div style={{
              background: "linear-gradient(145deg, rgba(255,77,109,0.12) 0%, rgba(15,8,32,0.98) 100%)",
              border: "1.5px solid rgba(255,77,109,0.5)",
              borderRadius: 18,
              padding: "16px 20px",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08), 0 0 20px rgba(255,77,109,0.15)",
            }}>
              <div style={{ fontSize: "0.7rem", fontWeight: 800, color: "#ffb3c1", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 4 }}>
                ⚡ Unterschiedlichster Geschmack
              </div>
              <div style={{ fontFamily: "var(--display)", fontSize: "1.15rem", fontWeight: 800, color: "#fff", marginBottom: 4 }}>
                {jname(mostDifferent.a)} & {jname(mostDifferent.b)}
              </div>
              <div style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                Ø Differenz: <b style={{ color: "#ffb3c1" }}>{fmtAvg(mostDifferent.avgDiff)}</b> · {mostDifferent.count} gemeinsame Songs
              </div>
            </div>
          )}
        </div>

        {/* Vollständige Matrix */}
        <div style={{
          background: "linear-gradient(145deg, rgba(25,14,52,0.95) 0%, rgba(10,5,22,0.98) 100%)",
          border: "1px solid rgba(94,58,168,0.3)",
          borderRadius: 18,
          padding: "16px 20px",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)",
          overflowX: "auto",
        }}>
          <div style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: "0.85rem", color: "var(--muted)", marginBottom: 12, letterSpacing: "0.05em", textTransform: "uppercase" }}>
            Alle Paare im Vergleich
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 10 }}>
            {comparisonPairs.map((pair) => {
              // Farbe je nach Differenz
              let bg, border, color;
              if (pair.avgDiff < 1.5) { bg = "rgba(74,222,128,0.12)"; border = "rgba(74,222,128,0.4)"; color = "#4ade80"; }
              else if (pair.avgDiff < 3) { bg = "rgba(34,211,238,0.12)"; border = "rgba(34,211,238,0.4)"; color = "#22d3ee"; }
              else if (pair.avgDiff < 4.5) { bg = "rgba(255,209,102,0.12)"; border = "rgba(255,209,102,0.4)"; color = "#ffd166"; }
              else if (pair.avgDiff < 6) { bg = "rgba(249,115,22,0.12)"; border = "rgba(249,115,22,0.4)"; color = "#f97316"; }
              else { bg = "rgba(255,77,109,0.12)"; border = "rgba(255,77,109,0.4)"; color = "#ff4d6d"; }
              return (
                <div key={pair.a + "-" + pair.b} style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                  padding: "8px 12px",
                  background: bg,
                  border: `1px solid ${border}`,
                  borderRadius: 10,
                }}>
                  <div style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--ink)" }}>
                    {jname(pair.a)} <span style={{ color: "var(--muted-dim)", margin: "0 3px" }}>·</span> {jname(pair.b)}
                  </div>
                  <div style={{
                    fontFamily: "var(--number-font)",
                    fontSize: "1rem",
                    color: color,
                    textShadow: `0 0 8px ${border}`,
                  }}>
                    {fmtAvg(pair.avgDiff)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </>
    );
  };

  // ============================================================
  // RENDER: LIBRARY VIEW (REWORKED)
  // ============================================================
  // ============================================================
  // RENDER: WELTKARTE
  // ============================================================
  const renderMapView = () => {
    if (!currentUser) {
      return (
        <div style={{ paddingTop: 18 }}>
          <button className="ghost" onClick={A_home}>← Back</button>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "60vh", fontSize: "6rem", filter: "drop-shadow(0 0 24px rgba(255,209,102,0.6))" }}>🔒</div>
        </div>
      );
    }
    const cTypeZ = ui.cType || "esc";
    const zone = ui.mapZone ? (ui.mapZone === "eu" ? "eu" : "world") : (cTypeZ === "esc" ? "eu" : "world");
    const juryF = ui.mapJury || "all";
    const cType = ui.cType || "esc";

    // ---- Daten je Land (jeder Song nur einmal) ----
    const info = {};
    const seen = new Set();
    for (const y of S.years) {
      if (contestType(y) !== cType) continue;
      for (const sh in y.shows) {
        for (const entry of y.shows[sh]) {
          const song = songById(entry.songId);
          if (!song || !song.cc || seen.has(entry.songId) || isBoycotted(entry.songId)) continue;
          seen.add(entry.songId);
          const r = getRatings(entry);
          let tot = 0, cnt = 0;
          S.jury.forEach((j) => {
            if (juryF !== "all" && j.id !== juryF) return;
            const v = r[j.id];
            if (v) { tot += v; cnt++; }
          });
          if (!cnt) continue;
          const d = info[song.cc] || (info[song.cc] = { cc: song.cc, tot: 0, cnt: 0, songs: 0, best: null });
          d.tot += tot; d.cnt += cnt; d.songs++;
          const a = tot / cnt;
          if (!d.best || a > d.best.avg) d.best = { avg: a, title: song.title, artist: song.artist, year: y.year };
        }
      }
    }
    const ranking = Object.keys(info).map((cc) => ({ ...info[cc], avg: info[cc].tot / info[cc].cnt })).sort((a, b) => b.avg - a.avg);
    const minA = ranking.length ? ranking[ranking.length - 1].avg : 0;
    const maxA = ranking.length ? ranking[0].avg : 1;
    const tOf = (avg) => (maxA - minA < 0.05 ? 0.7 : (avg - minA) / (maxA - minA));
    const geo = buildMapPaths(zone);
    // Länder mit Wertungen, die in der Europa-Ansicht nicht auftauchen (z. B. Australien, Kanada): als Mini-Karte einblenden
    const insets = (zone === "eu" && geo)
      ? Object.keys(info).filter((cc) => !MAP_MICRO[cc] && !geo.feats.some((f) => f.cc === cc)).map((cc) => ({ cc, g: buildMapInset(cc) })).filter((x) => x.g).sort((a, b) => (info[b.cc].tot / info[b.cc].cnt) - (info[a.cc].tot / info[a.cc].cnt))
      : [];

    const moveTip = (ev) => {
      const tip = document.getElementById("map-tip");
      if (!tip || !tip.parentElement) return;
      const box = tip.parentElement.getBoundingClientRect();
      const z = parseFloat(document.documentElement.style.zoom) || 1;
      const bw = box.width / z, bh = box.height / z;
      let x = (ev.clientX - box.left) / z + 16, y = (ev.clientY - box.top) / z + 16;
      if (x > bw - 250) x = (ev.clientX - box.left) / z - 250;
      if (y > bh - 130) y = (ev.clientY - box.top) / z - 120;
      tip.style.transform = "translate(" + Math.max(4, x) + "px," + Math.max(4, y) + "px)";
    };
    const showTip = (ev, cc, fallbackName) => {
      const tip = document.getElementById("map-tip");
      if (!tip) return;
      const d = info[cc];
      const name = CN[cc] || fallbackName || cc.toUpperCase();
      if (d) {
        const avg = d.tot / d.cnt;
        tip.innerHTML =
          '<div class="mt-head"><img src="https://flagcdn.com/w40/' + escH(cc) + '.png" alt=""/><b>' + escH(name) + '</b></div>' +
          '<div class="mt-avg">' + avg.toFixed(2) + '<small> Ø Punkte</small></div>' +
          '<div class="mt-row">' + d.songs + (d.songs === 1 ? " Song" : " Songs") + ' bewertet</div>' +
          (d.best ? '<div class="mt-best">★ ' + escH(d.best.title) + ' <span>· ' + escH(d.best.artist) + ' (' + escH(d.best.year) + ') · ' + d.best.avg.toFixed(1) + '</span></div>' : "") +
          '<div class="mt-hint">Klick: Songs in der Library</div>';
      } else {
        tip.innerHTML = '<div class="mt-head"><b>' + escH(name) + '</b></div><div class="mt-row mt-dim">Keine Wertungen</div>';
      }
      tip.classList.add("on");
      moveTip(ev);
    };
    const hideTip = () => { const tip = document.getElementById("map-tip"); if (tip) tip.classList.remove("on"); };
    const openCountry = (cc) => { if (info[cc]) { hideTip(); setUi((u) => ({ ...u, view: "library", libCc: cc, libType: cType, libSort: "year", libYear: "", q: "", libReset: (u.libReset || 0) + 1, libLimit: 60, enter: true })); } };
    const hlCountry = (cc, on) => {
      document.querySelectorAll('.map-panel [data-cc="' + cc + '"]').forEach((n) => n.classList.toggle("hl", on));
    };

    const segBtn = (label, active, onClick, key) => (
      <button key={key || label} className={"sphere-btn sm" + (active ? " on" : "")} onClick={onClick}>{label}</button>
    );

    return (
      <div className="map-tab">
        <div style={{ paddingTop: 18 }}>
          <button className="sphere-btn sm" onClick={A_home}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>Zurück</button>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16, margin: "18px 0 6px" }}>
          <h2 style={{ margin: 0, fontSize: "2rem" }}>Weltkarte</h2>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {renderTypeSeg(true)}
            <div className="map-segs">
              {segBtn("Welt", zone === "world", () => setUi((u) => ({ ...u, mapZone: "world" })))}
              {segBtn("Europa", zone === "eu", () => setUi((u) => ({ ...u, mapZone: "eu" })))}
            </div>
            <div className="map-segs">
              {segBtn("Alle", juryF === "all", () => setUi((u) => ({ ...u, mapJury: "all" })))}
              {S.jury.map((j) => segBtn(j.name, juryF === j.id, () => setUi((u) => ({ ...u, mapJury: j.id })), j.id))}
            </div>
          </div>
        </div>
        <p className="hint" style={{ marginBottom: 6 }}>
          Durchschnittliche Punkte pro Land über alle Jahre. {ranking.length} Länder bewertet · Klick auf ein Land öffnet es in der Song Library.
        </p>
        <div className="map-layout">
          <div className="map-panel" onMouseMove={moveTip}>
            {!geo ? (
              <div className="map-loading">{mapErr ? "Karte konnte nicht geladen werden (Internetverbindung?)" : "Karte wird geladen …"}</div>
            ) : (
              <svg className="map-svg" viewBox={"0 0 " + geo.W + " " + geo.H} preserveAspectRatio="xMidYMid meet">
                <g>
                  {geo.feats.map((f, i) => {
                    const d = info[f.cc];
                    const style = { animationDelay: ((i % 45) * 14) + "ms" };
                    if (d) style.fill = mapColor(tOf(d.tot / d.cnt));
                    return (
                      <path
                        key={f.cc + "-" + i}
                        d={f.d}
                        data-cc={f.cc}
                        className={"map-c" + (d ? " has" : "")}
                        style={style}
                        onMouseEnter={(ev) => showTip(ev, f.cc, f.name)}
                        onMouseLeave={hideTip}
                        onClick={() => openCountry(f.cc)}
                      />
                    );
                  })}
                </g>
                {Object.keys(MAP_MICRO).map((cc) => {
                  const d = info[cc];
                  if (!d) return null;
                  const mx = geo.px(MAP_MICRO[cc][0]), my = geo.py(MAP_MICRO[cc][1]);
                  if (mx < 0 || mx > geo.W || my < 0 || my > geo.H) return null;
                  const style = d ? { fill: mapColor(tOf(d.tot / d.cnt)) } : undefined;
                  return (
                    <circle
                      key={"m-" + cc}
                      cx={mx} cy={my} r={zone === "eu" ? 4 : 2}
                      data-cc={cc}
                      className={"map-c map-micro" + (d ? " has" : "")}
                      style={style}
                      onMouseEnter={(ev) => showTip(ev, cc, cc.toUpperCase())}
                      onMouseLeave={hideTip}
                      onClick={() => openCountry(cc)}
                    />
                  );
                })}
              </svg>
            )}
            {insets.length > 0 && (
              <div className="map-insets">
                {insets.map(({ cc, g }) => {
                  const d = info[cc];
                  const avg = d.tot / d.cnt;
                  return (
                    <div
                      key={"in-" + cc}
                      className="map-inset"
                      onMouseEnter={(ev) => showTip(ev, cc, g.name)}
                      onMouseLeave={hideTip}
                      onClick={() => openCountry(cc)}
                    >
                      <svg className="map-inset-svg" viewBox={"0 0 " + g.W + " " + g.H} preserveAspectRatio="xMidYMid meet">
                        <path d={g.d} data-cc={cc} className="map-c has" style={{ fill: mapColor(tOf(avg)), animation: "none" }} />
                      </svg>
                      <div className="map-inset-lab">
                        <img src={"https://flagcdn.com/w40/" + cc + ".png"} alt="" />
                        <span>{CN[cc] || g.name}</span>
                        <b style={{ color: mapColor(tOf(avg)) }}>{avg.toFixed(1)}</b>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            <div id="map-tip" className="map-tip" />
            <div className="map-legend">
              <span>{ranking.length ? minA.toFixed(1) : "–"}</span>
              <i />
              <span>{ranking.length ? maxA.toFixed(1) : "–"}</span>
            </div>
          </div>
          <aside className="map-side">
            <div className="map-side-title">Top Länder</div>
            {ranking.length === 0 && <p className="empty" style={{ margin: 0 }}>Noch keine Wertungen.</p>}
            {ranking.slice(0, 12).map((c, i) => (
              <div
                key={c.cc}
                className="map-rank"
                style={{ animationDelay: (i * 35) + "ms" }}
                onMouseEnter={() => hlCountry(c.cc, true)}
                onMouseLeave={() => hlCountry(c.cc, false)}
                onClick={() => openCountry(c.cc)}
              >
                <span className="map-rank-n">{i + 1}</span>
                <img src={"https://flagcdn.com/w40/" + c.cc + ".png"} alt="" />
                <span className="map-rank-name">{CN[c.cc] || c.cc.toUpperCase()}</span>
                <b style={{ color: mapColor(tOf(c.avg)) }}>{c.avg.toFixed(2)}</b>
              </div>
            ))}
          </aside>
        </div>
      </div>
    );
  };

  const renderLibraryView = () => {
    if (!currentUser) {
      return (
        <div style={{ paddingTop: 18 }}>
          <button className="ghost" onClick={A_home}>← Back</button>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "60vh", fontSize: "6rem", filter: "drop-shadow(0 0 24px rgba(255,209,102,0.6))" }}>🔒</div>
        </div>
      );
    }
    // ---- Daten vorbereiten (einmal pro Render, alles über Maps) ----
    const lab = initials();
    const availableYears = [];
    const ccSet = {};
    S.songs.forEach((s2) => {
      if (s2.year && availableYears.indexOf(s2.year) === -1) availableYears.push(s2.year);
      if (s2.cc) ccSet[s2.cc] = 1;
    });
    availableYears.sort((a, b) => b - a);
    const ccList = Object.keys(ccSet).sort((a, b) => (CN[a] || "").localeCompare(CN[b] || ""));

    const songType = {};
    const songPlace = {};
    const lastFinalByYear = {};
    S.years.forEach((yy) => {
      const t = contestType(yy);
      for (const shk in yy.shows) {
        yy.shows[shk].forEach((en2) => {
          if (!en2.songId) return;
          if (!songType[en2.songId]) songType[en2.songId] = t;
          if (shk === "final" && !en2.dq && typeof en2.place === "number" && en2.place > (lastFinalByYear[yy.id] || 0)) lastFinalByYear[yy.id] = en2.place;
          if (shk === "final" && en2.place != null && (songPlace[en2.songId] == null || en2.place < songPlace[en2.songId])) songPlace[en2.songId] = en2.place;
        });
      }
    });
    // Wie weit ist der Song gekommen?
    const stageRaw = {};
    S.years.forEach((yy) => {
      for (const shk in yy.shows) {
        yy.shows[shk].forEach((en3) => {
          if (!en3.songId) return;
          const st2 = stageRaw[en3.songId] || (stageRaw[en3.songId] = {});
          if (en3.dq) st2.dq = true;
          if (shk === "final") { st2.final = true; if (en3.place != null) st2.fp = en3.place; }
          else {
            st2.semi = shk === "sf1" ? 1 : 2;
            if (en3.autoFinal || (en3.autoFinal === undefined && ["de","fr","it","es","gb","kr"].indexOf((songById(en3.songId) || {}).cc) !== -1)) st2.af = true;
            if (en3.place != null) st2.sp = en3.place;
          }
        });
      }
    });
    const stageOf = (id) => {
      const o = stageRaw[id];
      if (!o) return { k: "none", t: "Nicht eingesetzt" };
      if (o.dq) return { k: "out", dq: true, t: "⛔ Disqualifiziert" };
      if (o.fp === 1) return { k: "win", t: "🏆 Sieger" };
      if (o.final) return { k: "final", t: o.fp != null ? "🎤 Finale · Platz " + o.fp : "🎤 Im Finale" };
      if (o.semi && o.sp != null && o.sp > 10) return { k: "out", t: "✕ Im Halbfinale " + o.semi + " ausgeschieden (Platz " + o.sp + ")" };
      if (o.semi && o.sp != null) return { k: "final", q: true, t: "✓ Fürs Finale qualifiziert (Semi " + o.semi + ", Platz " + o.sp + ")" };
      if (o.semi && o.af) return { k: "final", t: "✓ Auto-Qualifier fürs Finale" };
      if (o.semi) return { k: "open", t: "⏳ Halbfinale " + o.semi + " · offen" };
      return { k: "none", t: "Nicht eingesetzt" };
    };
    const songAvgOf = (id) => {
      const r = (S.ratings || {})[id];
      if (!r) return null;
      const vals = S.jury.map((j) => r[j.id]).filter((v) => v !== undefined && v !== null && v >= 1);
      return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
    };

    const libType = ui.libType || "all";
    const libSort = ui.libSort || "country";
    const libCc = ui.libCc || "";
    const libLimit = ui.libLimit || 60;
    const q = (ui.q || "").toLowerCase();
    const filtered = S.songs.filter((x) => {
      if (libCc && x.cc !== libCc) return false;
      if (q && (CN[x.cc] + " " + x.artist + " " + x.title).toLowerCase().indexOf(q) === -1) return false;
      if (ui.libYear && String(x.year) !== String(ui.libYear)) return false;
      if (libType !== "all" && songType[x.id] !== libType) return false;
      return true;
    });
    const avgCache = {};
    filtered.forEach((x) => { avgCache[x.id] = songAvgOf(x.id); });
    filtered.sort((a, b) => {
      if (libSort === "title") return String(a.title).localeCompare(String(b.title));
      if (libSort === "year") return (b.year || 0) - (a.year || 0) || (CN[a.cc] || "").localeCompare(CN[b.cc] || "");
      if (libSort === "avg") return (avgCache[b.id] == null ? -1 : avgCache[b.id]) - (avgCache[a.id] == null ? -1 : avgCache[a.id]);
      return (CN[a.cc] || "").localeCompare(CN[b.cc] || "") || (b.year || 0) - (a.year || 0);
    });
    const countryCount = new Set(filtered.map((x) => x.cc)).size;
    const list = filtered.slice(0, libLimit);
    const filterActive = !!(libCc || q || ui.libYear || libType !== "all");

    // Länder-Zusammenfassung (ersetzt den alten Country Comparison)
    let ccSum = null;
    if (libCc) {
      const avs = filtered.map((x) => avgCache[x.id]).filter((v) => v != null);
      let best = null;
      filtered.forEach((x) => { if (avgCache[x.id] != null && (!best || avgCache[x.id] > avgCache[best.id])) best = x; });
      let bestPlace = null;
      filtered.forEach((x) => { const pl = songPlace[x.id]; if (pl != null && (bestPlace === null || pl < bestPlace)) bestPlace = pl; });
      ccSum = { n: filtered.length, avg: avs.length ? avs.reduce((a, b) => a + b, 0) / avs.length : null, best, bestPlace };
    }

    const tBadge = (t) => (t === "asia" ? <span className="ct-badge ct-asia"><TypeIcon t="asia" size={12} />Asia</span> : t === "junior" ? <span className="ct-badge ct-junior"><TypeIcon t="junior" size={12} />Junior</span> : null);
    const segBtn = (label, active, onClick) => <button key={label} className={"map-seg" + (active ? " on" : "")} aria-pressed={active} onClick={onClick}>{label}</button>;
    const setF = (patch) => setUi((u) => ({ ...u, libLimit: 60, ...patch }));
    const onSearch = (ev) => {
      const val = ev.target.value;
      clearTimeout(window.__libT);
      window.__libT = setTimeout(() => setF({ q: val }), 160);
    };
    const resetAll = () => setUi((u) => ({ ...u, q: "", libYear: "", libCc: "", libType: "all", libLimit: 60, libReset: (u.libReset || 0) + 1 }));

    const groups = [];
    const gKey = libCc ? (libSort === "year" ? (x) => x.year || 0 : null) : libSort === "country" ? (x) => x.cc : libSort === "year" ? (x) => x.year || 0 : null;
    const groupBy = libCc ? "year" : libSort;
    if (gKey) {
      list.forEach((x) => {
        const k = gKey(x);
        let g = groups[groups.length - 1];
        if (!g || g.k !== k) { g = { k, items: [] }; groups.push(g); }
        g.items.push(x);
      });
    } else groups.push({ k: null, items: list });
    let rowI = 0;
    const renderRow = (x) => {
      const t = songType[x.id];
      const boy = isBoycotted(x.id);
      const vals = S.jury.map((j) => ((S.ratings || {})[x.id] || {})[j.id]).filter((v) => v);
      const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
      const rr = (S.ratings || {})[x.id] || {};
      const pl = songPlace[x.id];
      const stg = stageOf(x.id);
      const medalN = ((!boy || pl === 1) && (pl === 1 || pl === 2 || pl === 3)) ? pl : 0;
      const i = rowI++;
      const tileEls = S.jury.map((jur, ji) => {
        const v = rr[jur.id];
        const has = v !== undefined && v !== null && v >= 1;
        return (
          <div key={jur.id} style={{ position: "relative", width: 46, height: 50 }} title={esc(jur.name) + ": " + (has ? v : "–")}>
            <div className={"tile readonly" + (has ? "" : " empty")} style={{ ...(has ? parseStyleString(pc(v)) : {}), position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 1 }}>
              <div className="tile-value" style={{ position: "relative", zIndex: 1 }}>{has ? v : "–"}</div>
            </div>
            <div className="ltpk" style={{ "--jc": JCOL[ji % JCOL.length] }}>{lab[ji]}</div>
          </div>
        );
      });
      return (
        <div
          key={x.id}
          className={"row lib-r" + (stg.dq ? " dq" : stg.k === "out" ? " out" : "") + (t === "asia" || t === "junior" ? " type-" + t : "") + (medalN ? " row-medal-" + medalN : "") + (pl === 1 && !boy ? " winner" : "")}
          style={{ "--flag-url": `url('https://flagcdn.com/${x.cc}.svg')`, "--nq-max": 0, animationDelay: Math.min(i, 14) * 0.03 + "s", ...(boy ? { filter: "grayscale(0.6)" } : {}) }}
        >
          <div className="cc-code" title={esc(CN[x.cc]) + (libCc ? "" : " – nur dieses Land zeigen")} style={libCc ? undefined : { cursor: "pointer" }} onClick={libCc ? undefined : () => setF({ libCc: x.cc })}>{esc(getIso3(x.cc))}</div>
          <div className="lib-yr" title="Jahr">{x.year || "–"}</div>
          <div className="row-content">
            <div className="meta">
              <span><b className="meta-title" style={x.title.length > 27 ? { fontSize: Math.max(0.7, 29 / x.title.length).toFixed(3) + "em" } : undefined}>{esc(x.title)}</b><span className="meta-artist">{esc(x.artist)}</span></span>
            </div>
            <div className="lib-chips">
              {!boy && <span className="lib-stage" data-k={stg.k}>{stg.t}</span>}
              {tBadge(t)}
              {boy && <span className="lib-boy">🚫 BOYKOTT</span>}
            </div>
          </div>
          <div className="row-right" style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div className="stats">
              {boy ? (
                <div className="tiles">
                  <div className="tile" style={{ width: 196, height: 50, background: "linear-gradient(135deg, rgba(255,77,109,0.25) 0%, rgba(80,15,30,0.6) 100%)", border: "2.5px solid rgba(255,77,109,0.7)", borderRadius: 12, color: "#ffb3c1", fontFamily: "var(--display)", fontSize: "0.85rem", fontWeight: 800, letterSpacing: "0.12em", display: "flex", alignItems: "center", justifyContent: "center", cursor: "default", pointerEvents: "none", flexShrink: 0 }}>🚫 BOYKOTT</div>
                </div>
              ) : (
                <>
                  <div className="tiles" style={{ gap: 4 }}>{tileEls}</div>
                  <div className="avg"><b style={{ fontSize: avg == null ? undefined : avgFont(fmtAvg(avg)) }}>{avg == null ? "–" : fmtAvg(avg)}</b><small>AVG</small></div>
                </>
              )}
            </div>
            <div className={"pl" + (medalN ? " medal-" + medalN : "") + (boy ? " flag-only" : "") + (!boy && pl != null && pl > 3 && lastFinalByYear[x.year] === pl ? " last-pl" : "")} title="Platz im Finale">
              {(medalN > 0 || boy) && <span className="medal-sticker" style={{ backgroundImage: `url('https://flagcdn.com/w80/${x.cc}.png')` }} />}
              <input type="text" readOnly tabIndex={-1} value={pl != null ? pl : ""} placeholder="–" aria-label="Finalplatz" style={{ pointerEvents: "none" }} />
              {pl != null && <span className={"pl-val" + (String(pl).length > 1 ? " two" : "")}>{pl}</span>}
            </div>
            <div className="lib-actions">
              <button className="ghost sm" title="Bearbeiten / Löschen" aria-label="Bearbeiten oder löschen" onClick={() => openDialog("song", { id: x.id, assign: null })}>✎</button>
            </div>
          </div>
        </div>
      );
    };

    return (
      <>
        <div style={{ paddingTop: 18 }}>
          <button className="lib-back" onClick={A_home}><span>←</span> Back</button>
        </div>
        <div className="lib-layout">
          <aside className="lib-panel">
            <h2 className="lib-title-h">Song Library</h2>
            <p className="hint" style={{ margin: "-8px 0 0" }}>Alle Songs mit Punkten und Länder-Vergleich.</p>
            <button className="primary" onClick={() => openDialog("song", { id: null, assign: null })} style={{ width: "100%", padding: "12px 0" }}>＋ New Song</button>
            <div className="lib-stats">
              <div className="lib-stat"><b>{filtered.length}</b><small>Songs</small></div>
              <div className="lib-stat"><b>{countryCount}</b><small>Länder</small></div>
              <div className="lib-stat"><b>{availableYears.length}</b><small>Jahre</small></div>
            </div>
            <div className="lib-fl"><label htmlFor="lib_search_input">Suche</label>
              <div className="lib-search">
                <span aria-hidden="true">🔍</span>
                <input key={"q" + (ui.libReset || 0)} id="lib_search_input" placeholder="Titel, Artist, Land..." defaultValue={ui.q || ""} autoComplete="off" onChange={onSearch} />
              </div>
            </div>
            <div className="lib-fl"><label htmlFor="lib_cc_select">Land</label>
              <select id="lib_cc_select" className="lib-select" value={libCc} onChange={(ev) => setF({ libCc: ev.target.value })}>
                <option value="">Alle Länder</option>
                {ccList.map((c) => <option key={c} value={c}>{CN[c]}</option>)}
              </select>
            </div>
            <div className="lib-fl"><label htmlFor="lib_year_select">Jahr</label>
              <select id="lib_year_select" className="lib-select" value={ui.libYear || ""} onChange={(ev) => setF({ libYear: ev.target.value })}>
                <option value="">Alle Jahre</option>
                {availableYears.map((yr) => <option key={yr} value={yr}>{yr}</option>)}
              </select>
            </div>
            <div className="lib-fl"><label>Wettbewerb</label>
              <div className="map-segs">
                {segBtn("Alle", libType === "all", () => setF({ libType: "all" }))}
                {CONTEST_TYPES.map((t) => segBtn(t[1], libType === t[0], () => setF({ libType: t[0] })))}
              </div>
            </div>
            <div className="lib-fl"><label>Sortieren / Gruppieren</label>
              <div className="map-segs">
                {segBtn("Land", libSort === "country", () => setF({ libSort: "country" }))}
                {segBtn("Jahr", libSort === "year", () => setF({ libSort: "year" }))}
                {segBtn("Titel", libSort === "title", () => setF({ libSort: "title" }))}
                {segBtn("Ø Punkte", libSort === "avg", () => setF({ libSort: "avg" }))}
              </div>
            </div>
            {filterActive && <button className="ghost sm" onClick={resetAll}>✕ Filter zurücksetzen</button>}
          </aside>
          <div className="lib-content">
            {ccSum && (
              <div className="lib-banner">
                <img src={`https://flagcdn.com/w160/${libCc}.png`} alt="" />
                <div className="lib-banner-main">
                  <h3>{esc(CN[libCc])}</h3>
                  <p>{ccSum.n} {ccSum.n === 1 ? "Song" : "Songs"}{ccSum.best ? " · Bester: " + esc(ccSum.best.title) + (ccSum.best.year ? " (" + ccSum.best.year + ")" : "") : ""}</p>
                </div>
                <div className="lib-banner-kpi"><b style={{ color: ccSum.avg != null ? ratingColor(ccSum.avg) : "var(--muted-dim)" }}>{ccSum.avg != null ? ccSum.avg.toFixed(1) : "–"}</b><small>Ø gesamt</small></div>
                <div className="lib-banner-kpi"><b>{ccSum.bestPlace != null ? "#" + ccSum.bestPlace : "–"}</b><small>Beste Platz.</small></div>
                <button className="ghost sm" onClick={() => setF({ libCc: "" })}>✕ Alle Länder</button>
              </div>
            )}
            {list.length ? groups.map((g, gi) => (
              <section className="lib-group" key={gi + "_" + g.k}>
                {g.k !== null && (
                  <div className="lib-ghead">
                    {groupBy === "country" && <img src={`https://flagcdn.com/w40/${g.k}.png`} alt="" />}
                    <h3>{groupBy === "country" ? esc(CN[g.k]) : (g.k || "Ohne Jahr")}</h3>
                    <span className="lib-gcount">{g.items.length}</span>
                    <i />
                  </div>
                )}
                <div className="lib-list">{g.items.map(renderRow)}</div>
              </section>
            )) : (
              <div className="lib-empty">
                <div style={{ fontSize: "2.4rem" }}>🎵</div>
                <p>Keine Songs gefunden, die zu deiner Suche passen.</p>
              </div>
            )}
            {filtered.length > list.length && (
              <div className="lib-more">
                <button className="ghost" onClick={() => setUi((u) => ({ ...u, libLimit: (u.libLimit || 60) + 60 }))}>Mehr anzeigen ({filtered.length - list.length} weitere)</button>
              </div>
            )}
          </div>
        </div>
      </>
    );
  };

  
  // ============================================================
  // RENDER: DIALOGS
  // ============================================================
  const renderDialog = () => {
    if (!dialog.open) return null;

    const closeBtn = <button className="ghost" onClick={closeDialog}>Cancel</button>;

    switch (dialog.mode) {
      // ---------- ALERT ----------
      case "alert": {
        return (
          <>
            <h3>{esc(dialog.payload.title)}</h3>
            <p className="hint">{esc(dialog.payload.text)}</p>
            <div className="actions">
              <button className="primary" onClick={closeDialog}>OK</button>
            </div>
          </>
        );
      }

      // ---------- CONFIRM ----------
      case "confirm": {
        const onYes = dialog.payload.onYes;
        return (
          <>
            <h3>{esc(dialog.payload.title)}</h3>
            <p className="hint">{esc(dialog.payload.text)}</p>
            <div className="actions">
              <button className="ghost" onClick={closeDialog}>Cancel</button>
              <button className="primary" onClick={() => {
                closeDialog();
                if (onYes) setTimeout(onYes, 30);
              }}>Confirm</button>
            </div>
          </>
        );
      }

      // ---------- WELCOME (entfernt) ----------

      // ---------- NEW YEAR ----------
      case "newYear": {
        return <NewYearDialog onSave={saveNewYear} onClose={closeDialog} />;
      }

      // ---------- EDIT YEAR (NEU: Kombiniert alles) ----------
      case "editYear": {
        const y = yearObj(ui.yearId);
        if (!y) return null;
        return <EditYearDialog S={S} 
          year={y} 
          onSaveAll={saveYearSettings} 
          onAddShow={A_addShow} 
          onRemoveShow={A_removeShow} 
          onSetSlots={A_setSlotCounts}
          onSetType={A_setYearType}
          onDelYear={A_delYear}
          onClose={closeDialog} 
        />;
      }
      // ---------- EDIT CITY (Fallback, wird nicht mehr aufgerufen) ----------
      case "editCity": {
        const y = yearObj(ui.yearId);
        if (!y) return null;
        return <EditCityDialog year={y} onSave={saveCity} onClose={closeDialog} />;
      }

      // ---------- EDIT DATES ----------
      case "editDates": {
        const y = yearObj(ui.yearId);
        if (!y) return null;
        return <EditDatesDialog year={y} onSave={saveShowDates} onClose={closeDialog} />;
      }

      // ---------- EDIT NO ----------
      case "editNo": {
        const e = findEntry(dialog.payload.eId);
        if (!e) return null;
        return <EditNoDialog entry={e} songById={songById} onSave={saveEditNo} onClose={closeDialog} />;
      }

      // ---------- PICKER ----------
      case "picker": {
        return <PickerDialog entryId={dialog.payload.entryId} S={S} CN={CN} songById={songById} onPick={(songId) => {
          const entryId = dialog.payload.entryId;
          updateS((prev) => ({
            ...prev,
            years: prev.years.map((yy) => {
              const shows = {};
              for (const sh in yy.shows) {
                shows[sh] = yy.shows[sh].map((en) => en.id === entryId ? { ...en, songId } : en);
              }
              return { ...yy, shows };
            })
          }));
          closeDialog();
          setTimeout(() => openDialog("rating", { eId: entryId, jurId: me }), 50);
        }} onNewSong={() => openDialog("song", { id: null, assign: dialog.payload.entryId })} onEditSong={(id) => openDialog("song", { id, assign: null })} onDeleteSong={(id) => {
          updateS((prev) => ({ ...prev, songs: prev.songs.filter((x) => x.id !== id) }));
        }} onClose={closeDialog} />;
      }

      // ---------- SONG ----------
      case "song": {
        const editId = dialog.payload.id;
        const assign = dialog.payload.assign;
        const s = editId ? songById(editId) : null;
        const y = ui.yearId ? yearObj(ui.yearId) : null;
        const defaultYear = (s && s.year) ? s.year : (y && y.year ? y.year : new Date().getFullYear());
        return <SongDialog song={s} defaultYear={defaultYear} editId={editId} assign={assign} onSave={saveSong} onClose={closeDialog} onDelete={editId ? () => A_delSongMain(editId) : null} S={S} setS={setS} save={save} />;
      }

      // ---------- RATING (Punkte-Modal) ----------
      case "rating": {
        const e = findEntry(dialog.payload.eId);
        if (!e) return null;
        
        // Finde das Jahr des aktuellen Eintrags
        let currentYearId = null;
        for (const y of S.years) {
          for (const sh in y.shows) {
            if (y.shows[sh].find(en => en.id === e.id)) {
              currentYearId = y.id;
              break;
            }
          }
          if (currentYearId) break;
        }

        return <RatingDialog isAdmin={isAdmin} 
          entry={e} 
          jurId={dialog.payload.jurId} 
          S={S} 
          me={me} 
          jname={jname} 
          songById={songById} 
          getRatings={getRatings}
          currentYearId={currentYearId}
          onSave={(entryId, juryId, val, nq) => {
            const entry = findEntry(entryId);
            const key = (entry && entry.songId) ? entry.songId : entryId;
            
            updateS((prev) => {
              const next = { ...prev, ratings: { ...prev.ratings } };

              // ✕-Tipp (nur wenn mitgegeben): true = ausscheiden getippt
              if (nq !== undefined) {
                next.qualPred = { ...prev.qualPred };
                const cur = { ...(next.qualPred[entryId] || {}) };
                if (nq) cur[juryId] = false; else delete cur[juryId];
                if (Object.keys(cur).length) next.qualPred[entryId] = cur; else delete next.qualPred[entryId];
              }
              
              // WENN eine 12 vergeben wird: Alte 12 im selben Jahr löschen
              if (val === 12 && currentYearId) {
                const yearObj = prev.years.find(y => y.id === currentYearId);
                if (yearObj) {
                  for (const sh in yearObj.shows) {
                    for (const en of yearObj.shows[sh]) {
                      if (en.songId && en.songId !== key) {
                        if (next.ratings[en.songId] && next.ratings[en.songId][juryId] === 12) {
                          next.ratings[en.songId] = { ...next.ratings[en.songId] };
                          delete next.ratings[en.songId][juryId];
                        }
                      }
                    }
                  }
                }
              }

              next.ratings[key] = { ...(next.ratings[key] || {}) };
              if (val === null) delete next.ratings[key][juryId];
              else next.ratings[key][juryId] = val;
              return next;
            });
            
            closeDialog();
          }}
          onClose={closeDialog}
        />;
      }

      // ---------- SETTINGS ----------
      case "settings": {
        return <SettingsDialog 
          S={S} 
          currentUser={currentUser} 
          isRealAdmin={isRealAdmin}
          adminViewOff={adminViewOff}
          setAdminViewOff={setAdminViewOff}
          onSaveNames={saveNames} 
          onImport={importData} 
          onExport={exportData} 
          onOpenJson={() => openDialog("json")} 
          onClose={closeDialog} 
          showToast={showToast} 
          autoHardReset={autoHardReset} 
          updateS={updateS} 
        />;
      }

      // ---------- JSON ----------
      case "json": {
        return <JsonDialog S={S} onSave={saveRawJson} onBack={() => openDialog("settings")} onClose={closeDialog} />;
      }

      default:
        return null;
    }
  };

  
  
  
  
  
  
  
  
  
  
  // ============================================================
  // HAUPT-RENDER (return)
  // ============================================================
  let mainContent;
  if (ui.view === "library") mainContent = renderLibraryView();
  else if (ui.view === "stats") mainContent = renderStatsView();
  else if (ui.view === "map") mainContent = renderMapView();
  else if (ui.yearId) mainContent = renderYearView();
  else mainContent = renderHome();

  const showFab = ui.view === "home" && !ui.yearId;

  // Ganzseitiges Hintergrundbild des geöffneten Jahres
  const bgYear = (ui.yearId && ui.view !== "compare" && ui.view !== "library" && ui.view !== "stats" && ui.view !== "map") ? yearObj(ui.yearId) : null;
  const pageBg = bgYear ? resolveBgImage(bgYear.bgImage) : "";

  return (
    <>
      {pageBg && (
        <div
          aria-hidden="true"
          className="page-bg"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 0,
            pointerEvents: "none",
            backgroundImage: `url('${pageBg}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(5,3,15,0.55) 0%, rgba(5,3,15,0.8) 100%)" }} />
        </div>
      )}
      <EscIntro />
      <div className="wrap">
        <div id="app" ref={appRef}>
          {renderHeader()}
          {mainContent}
        </div>
      </div>
      <div id="fab_container">
        {showFab && <button className="fab" onClick={() => openDialog("newYear")} title="Add new contest">＋</button>}
      </div>
      <div id="toast-container">
        {toasts.map((t) => (
          <div key={t.id} className={"toast " + (t.type || "")}>
            {(t.type === "success" ? "✓ " : t.type === "error" ? "✗ " : "") + t.msg}
          </div>
        ))}
      </div>
      <dialog id="dlg" ref={dialogRef} tabIndex={-1} className={dialog.mode === "song" || dialog.mode === "picker" || dialog.mode === "json" ? "wide" : ""}>
        {dialog.open && renderDialog()}
      </dialog>
    </>
  );
}

// ============================================================
// END OF FILE claude
// ============================================================