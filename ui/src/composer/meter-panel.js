/**
 * ui/src/composer/meter-panel.js — Integrated Context Meter, Quota Rings, Auto-Compact, Notes & Search
 *
 * Docked inline inside the Antigravity composer footer toolbar (beside the model selector)
 * with Material 3 / Google Sans visual language, falling back to the pet dock if footer is absent.
 * Uses inline monochrome SVGs only (zero color Emoji).
 */

const SVG_REFRESH = '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.4 8a5.4 5.4 0 1 1-1.35-3.6"/><path d="M13.4 3.4v2.9h-2.9"/></svg>';
const SVG_COMPACT = '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h10M3 11h10M8 1.8v3.2M6.2 3.4L8 5.2l1.8-1.8M8 14.2V11M6.2 12.6L8 10.8l1.8 1.8"/></svg>';
const SVG_UNDO = '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.2 4.2L2.4 7l2.8 2.8"/><path d="M2.6 7h6.7a3.8 3.8 0 1 1 0 7.6H7"/></svg>';
const SVG_PIN = '<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 2.5h5l-1 4 2 2v1H4.5v-1l2-2-1-4zM8 9.5V14"/></svg>';
const SVG_TRASH = '<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4.5h10M6 4.5V3h4v1.5M5 4.5l.6 8.5h4.8l.6-8.5"/></svg>';
const SVG_SEARCH = '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="7" cy="7" r="4.4"/><path d="M10.4 10.4L13.8 13.8"/></svg>';
const SVG_CLOSE = '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" aria-hidden="true"><path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6"/></svg>';
const SVG_INFO = '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="5.8"/><path d="M8 7.3v3.5"/><circle cx="8" cy="5.2" r="0.7" fill="currentColor" stroke="none"/></svg>';
const SVG_PLUS = '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M8 3.2v9.6M3.2 8h9.6"/></svg>';
const SVG_ALERT = '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.2l6 11H2l6-11z"/><path d="M8 6.4v3.2"/><circle cx="8" cy="11.3" r="0.65" fill="currentColor" stroke="none"/></svg>';

const BD_COLORS = {
  tools: '#8ab4f8',
  replies: '#c58af9',
  system: '#81c995',
  summary: '#fdd663',
  user: '#f28b82',
};

function fmtTok(n) {
  const v = Math.max(0, Math.round(Number(n) || 0));
  if (v >= 1000) return `${(v / 1000).toFixed(v >= 100000 ? 0 : 1)}K`;
  return String(v);
}

function fmtDelta(d) {
  const v = Math.round(Number(d) || 0);
  if (v === 0) return '';
  const sign = v > 0 ? '+' : '-';
  const abs = Math.abs(v);
  return abs >= 1000 ? `${sign}${(abs / 1000).toFixed(1)}K` : `${sign}${abs}`;
}

function fmtResetTime(iso) {
  if (!iso) return '';
  const ts = Date.parse(iso);
  if (!Number.isFinite(ts)) return '';
  const diffMin = Math.max(0, Math.round((ts - Date.now()) / 60000));
  if (diffMin < 60) return `${diffMin}m 后重置`;
  const h = Math.floor(diffMin / 60);
  const m = diffMin % 60;
  if (h < 24) return m ? `${h}h ${m}m 后重置` : `${h}h 后重置`;
  const d = Math.floor(h / 24);
  return `${d}d ${h % 24}h 后重置`;
}

function fmtResetShort(iso) {
  if (!iso) return '';
  const ts = Date.parse(iso);
  if (!Number.isFinite(ts)) return '';
  const diffMin = Math.max(0, Math.round((ts - Date.now()) / 60000));
  if (diffMin < 60) return `${diffMin}m`;
  const h = Math.floor(diffMin / 60);
  const m = diffMin % 60;
  if (h < 24) return m ? `${h}h${m}m` : `${h}h`;
  const d = Math.floor(h / 24);
  return `${d}d${h % 24}h`;
}

function fmtModelName(raw) {
  const s = String(raw || '').trim();
  if (!s) return '';
  return s
    .replace(/[_-]+/g, ' ')
    .replace(/\b([a-z])/g, (m) => m.toUpperCase());
}

function fmtDurationShort(ms) {
  const v = Number(ms);
  if (!Number.isFinite(v) || v <= 0) return '';
  if (v < 1000) return `${Math.round(v)}ms`;
  return `${(v / 1000).toFixed(1)}s`;
}

function meterZoneColor(pct) {
  if (pct >= 75) return '#f28b82';
  if (pct >= 45) return '#fdd663';
  return '#81c995';
}

function quotaRingColor(pct) {
  if (pct <= 15) return '#f28b82';
  if (pct <= 40) return '#fdd663';
  return '#81c995';
}

function renderProgressRingSvg(pct, color, size = 14, strokeW = 2.1) {
  const p = Math.max(0, Math.min(100, Number(pct) || 0));
  const r = 5.6;
  const circ = 2 * Math.PI * r;
  const visiblePct = p > 0 ? Math.max(4, p) : 0;
  const offset = circ * (1 - visiblePct / 100);
  return `<svg viewBox="0 0 16 16" width="${size}" height="${size}" class="gp-mp-ring-svg" aria-hidden="true"><circle cx="8" cy="8" r="${r}" fill="none" stroke="var(--gp-mp-track)" stroke-width="${strokeW}"/><circle cx="8" cy="8" r="${r}" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="round" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" transform="rotate(-90 8 8)"/></svg>`;
}

export const METER_PANEL_CSS = `
.gp-meter-wrap {
  --gp-mp-surface: #1b1c1f;
  --gp-mp-surface-2: #24262b;
  --gp-mp-surface-hover: rgba(255, 255, 255, 0.085);
  --gp-mp-border: rgba(255, 255, 255, 0.08);
  --gp-mp-border-soft: rgba(255, 255, 255, 0.07);
  --gp-mp-fg: #e3e3e3;
  --gp-mp-fg-muted: #c4c7c5;
  --gp-mp-fg-subtle: #9aa0a6;
  --gp-mp-primary: #8ab4f8;
  --gp-mp-primary-fill: #a8c7fa;
  --gp-mp-on-primary: #062e6f;
  --gp-mp-primary-tonal: rgba(138, 180, 248, 0.14);
  --gp-mp-primary-border: rgba(138, 180, 248, 0.36);
  --gp-mp-track: rgba(255, 255, 255, 0.14);
  --gp-mp-pill-bg: rgba(27, 28, 31, 0.94);
  --gp-mp-pill-bg-hover: rgba(36, 38, 43, 0.98);
  --gp-mp-pill-border: rgba(255, 255, 255, 0.08);
  --gp-mp-pill-fg: #e3e3e3;
  --gp-mp-shadow: 0 16px 40px rgba(0, 0, 0, 0.48), 0 2px 8px rgba(0, 0, 0, 0.24);
  --gp-mp-input-bg: #131314;
  color-scheme: dark;
  caret-color: var(--gp-mp-primary);
  position: absolute;
  right: 112px;
  bottom: 4px;
  z-index: 30;
  pointer-events: auto;
  font-family: "Google Sans Text", "Segoe UI Variable", "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
}
.gp-meter-wrap.is-host-top {
  position: absolute;
  left: 6px;
  right: auto;
  bottom: calc(100% + 7px);
  display: inline-flex;
  align-items: center;
  z-index: 60;
}
:where(html.light, body.vscode-light, [data-theme="light"]) .gp-meter-wrap {
  --gp-mp-surface: #ffffff;
  --gp-mp-surface-2: #f0f4f9;
  --gp-mp-surface-hover: #e3e8ef;
  --gp-mp-border: rgba(31, 31, 31, 0.10);
  --gp-mp-border-soft: rgba(31, 31, 31, 0.08);
  --gp-mp-fg: #1f1f1f;
  --gp-mp-fg-muted: #444746;
  --gp-mp-fg-subtle: #5f6368;
  --gp-mp-primary: #1a73e8;
  --gp-mp-primary-fill: #1a73e8;
  --gp-mp-on-primary: #ffffff;
  --gp-mp-primary-tonal: rgba(26, 115, 232, 0.1);
  --gp-mp-primary-border: rgba(26, 115, 232, 0.32);
  --gp-mp-track: rgba(31, 31, 31, 0.12);
  --gp-mp-pill-bg: #ffffff;
  --gp-mp-pill-bg-hover: #f0f4f9;
  --gp-mp-pill-border: rgba(31, 31, 31, 0.12);
  --gp-mp-pill-fg: #1f1f1f;
  --gp-mp-shadow: 0 12px 32px rgba(31, 31, 31, 0.14), 0 2px 6px rgba(31, 31, 31, 0.06);
  --gp-mp-input-bg: #f0f4f9;
  color-scheme: light;
}
.gp-meter-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 11px 0 8px;
  border-radius: 999px;
  border: 1px solid var(--gp-mp-pill-border);
  background: var(--gp-mp-pill-bg);
  color: var(--gp-mp-pill-fg);
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.005em;
  font-variant-numeric: tabular-nums;
  backdrop-filter: blur(10px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);
  cursor: pointer;
  transition: background-color 140ms cubic-bezier(0.2, 0, 0, 1), border-color 140ms cubic-bezier(0.2, 0, 0, 1), color 140ms cubic-bezier(0.2, 0, 0, 1), transform 140ms cubic-bezier(0.2, 0, 0, 1);
  user-select: none;
  white-space: nowrap;
}
.gp-meter-pill:hover {
  background: var(--gp-mp-pill-bg-hover);
  border-color: rgba(169, 177, 214, 0.22);
  color: var(--gp-mp-fg);
}
.gp-meter-pill:active {
  transform: scale(0.97);
}
.gp-meter-pill:focus-visible,
.gp-mp-tab:focus-visible,
.gp-mp-iconbtn:focus-visible,
.gp-mp-btn:focus-visible {
  outline: 2px solid var(--gp-mp-primary);
  outline-offset: 2px;
}
.gp-meter-pill[aria-expanded="true"] {
  background: var(--gp-mp-primary-tonal);
  border-color: var(--gp-mp-primary-border);
  color: var(--gp-mp-primary);
}
.gp-mp-ring-svg {
  display: block;
  flex-shrink: 0;
}
.gp-mp-pill-tok {
  line-height: 1;
}
.gp-meter-pill .gp-mp-quotas {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-left: 1px;
  padding-left: 7px;
  border-left: 1px solid var(--gp-mp-border);
}
.gp-mp-qchip {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 11px;
  line-height: 1;
  color: var(--gp-mp-fg-muted);
  font-variant-numeric: tabular-nums;
}
.gp-mp-qchip.is-active {
  color: var(--gp-mp-fg);
}
.gp-mp-qdot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  flex-shrink: 0;
}
.gp-mp-qkey {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.02em;
  opacity: 0.78;
}
.gp-mp-qpct {
  font-weight: 500;
}
@media (forced-colors: active) {
  .gp-mp-ring-svg circle:last-child { stroke: CanvasText; }
  .gp-mp-qdot { forced-color-adjust: none; background: CanvasText !important; }
}
.gp-meter-pop {
  position: absolute;
  left: 0;
  bottom: calc(100% + 10px);
  width: 344px;
  max-width: min(344px, calc(100vw - 24px));
  max-height: min(500px, calc(100vh - 120px));
  display: none;
  flex-direction: column;
  border-radius: 20px;
  border: 1px solid var(--gp-mp-border);
  background: var(--gp-mp-surface) !important;
  color: var(--gp-mp-fg);
  box-shadow: var(--gp-mp-shadow);
  isolation: isolate;
  overflow: hidden;
  z-index: 90;
  transform-origin: bottom left;
}
.gp-meter-wrap:not(.is-host-top) .gp-meter-pop {
  left: auto;
  right: 0;
  transform-origin: bottom right;
}
.gp-meter-pop.is-open {
  display: flex;
  animation: gpMpIn 170ms cubic-bezier(0.2, 0, 0, 1) both;
}
@keyframes gpMpIn {
  from { opacity: 0; transform: translateY(6px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@media (prefers-reduced-motion: reduce) {
  .gp-meter-pop.is-open { animation: none; }
}
.gp-mp-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px 9px;
  border-bottom: 1px solid var(--gp-mp-border-soft);
  gap: 8px;
}
.gp-mp-tabs {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border-radius: 999px;
  background: var(--gp-mp-surface-2);
}
.gp-mp-tab {
  border: 0;
  background: transparent;
  color: var(--gp-mp-fg-muted);
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  padding: 4px 11px;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 140ms cubic-bezier(0.2, 0, 0, 1), color 140ms cubic-bezier(0.2, 0, 0, 1);
}
.gp-mp-tab:hover:not(.is-active) {
  color: var(--gp-mp-fg);
}
.gp-mp-tab.is-active {
  background: var(--gp-mp-primary-tonal);
  color: var(--gp-mp-primary);
  font-weight: 600;
}
.gp-mp-head-acts {
  display: inline-flex;
  align-items: center;
  gap: 2px;
}
.gp-mp-iconbtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 999px;
  border: 0;
  background: transparent;
  color: var(--gp-mp-fg-muted);
  font-family: inherit;
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease, transform 110ms ease;
}
.gp-mp-iconbtn:hover {
  background: var(--gp-mp-surface-hover);
  color: var(--gp-mp-fg);
}
.gp-mp-iconbtn:active {
  transform: scale(0.94);
}
.gp-mp-body {
  padding: 14px 14px 12px;
  overflow-y: auto;
  font-size: 12.5px;
  line-height: 1.45;
  scrollbar-width: thin;
  scrollbar-color: rgba(154, 160, 166, 0.3) transparent;
}
.gp-mp-body::-webkit-scrollbar { width: 5px; }
.gp-mp-body::-webkit-scrollbar-thumb { background: rgba(154, 160, 166, 0.28); border-radius: 999px; }
.gp-mp-body::-webkit-scrollbar-track { background: transparent; }

.gp-mp-bigrow {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}
.gp-mp-bigtok-wrap {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
}
.gp-mp-bigtok {
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  color: var(--gp-mp-fg);
  line-height: 1.1;
}
.gp-mp-cap {
  font-size: 12px;
  font-weight: 400;
  color: var(--gp-mp-fg-muted);
  font-variant-numeric: tabular-nums;
}
.gp-mp-meta-right {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.gp-mp-pct-chip {
  display: inline-flex;
  align-items: center;
  height: 20px;
  padding: 0 7px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  background: var(--gp-mp-surface-2);
  color: var(--gp-mp-fg);
}
.gp-mp-delta {
  font-size: 11.5px;
  color: var(--gp-mp-fg-muted);
  font-variant-numeric: tabular-nums;
}

.gp-mp-bar {
  position: relative;
  display: flex;
  height: 8px;
  border-radius: 999px;
  background: var(--gp-mp-surface-2);
  margin: 10px 0 12px;
  overflow: hidden;
  gap: 1px;
}
.gp-mp-bar-seg {
  height: 100%;
  transition: width 220ms cubic-bezier(0.2, 0, 0, 1);
  min-width: 0;
}
.gp-mp-bar-seg:first-child { border-top-left-radius: 999px; border-bottom-left-radius: 999px; }
.gp-mp-bar-seg:last-child { border-top-right-radius: 999px; border-bottom-right-radius: 999px; }
.gp-mp-bar-pin {
  position: absolute;
  top: -1px;
  bottom: -1px;
  width: 2px;
  background: var(--gp-mp-fg);
  opacity: 0.85;
  pointer-events: none;
}

.gp-mp-legend {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px 14px;
  margin-bottom: 12px;
}
.gp-mp-leg-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-width: 0;
}
.gp-mp-leg-l {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  color: var(--gp-mp-fg-muted);
  font-size: 11.5px;
}
.gp-mp-leg-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex-shrink: 0;
}
.gp-mp-leg-v {
  font-size: 12px;
  font-weight: 500;
  color: var(--gp-mp-fg);
  font-variant-numeric: tabular-nums;
}

.gp-mp-quota {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-bottom: 12px;
}
.gp-mp-qcard {
  border-radius: 14px;
  padding: 10px 11px;
  background: var(--gp-mp-surface-2);
  border: none;
}
.gp-mp-qcard.is-active {
  background: var(--gp-mp-primary-tonal);
  border: none;
}
.gp-mp-qtitle {
  font-size: 11px;
  font-weight: 600;
  color: var(--gp-mp-fg);
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.gp-mp-qbadge {
  font-size: 10px;
  font-weight: 600;
  color: var(--gp-mp-primary);
}
.gp-mp-qrings {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.gp-mp-qring {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--gp-mp-fg);
  font-variant-numeric: tabular-nums;
}
.gp-mp-qring-l {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.gp-mp-qreset {
  font-size: 10.5px;
  font-weight: 400;
  color: var(--gp-mp-fg-subtle);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.gp-mp-qlbl {
  color: var(--gp-mp-fg-muted);
  font-weight: 500;
  margin-right: 1px;
}
.gp-mp-telemetry {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 3px 6px;
  padding: 6px 9px;
  border-radius: 10px;
  background: var(--gp-mp-surface-2);
  margin-bottom: 11px;
  font-size: 10.5px;
  color: var(--gp-mp-fg-muted);
  font-variant-numeric: tabular-nums;
}
.gp-mp-tel-model {
  color: var(--gp-mp-fg);
  font-weight: 600;
  max-width: 140px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.gp-mp-tel-sep {
  opacity: 0.35;
}
.gp-mp-tel-item {
  white-space: nowrap;
}
.gp-mp-tel-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
}
.gp-mp-tel-metrics {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  white-space: nowrap;
}
.gp-mp-tel-val {
  color: var(--gp-mp-fg);
  font-weight: 500;
}
.gp-mp-alert {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 10px;
  background: rgba(242, 139, 130, 0.12);
  border: 1px solid rgba(242, 139, 130, 0.34);
  color: #f28b82;
  font-size: 11.5px;
  line-height: 1.4;
  margin-bottom: 11px;
}
.gp-mp-alert-l {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  min-width: 0;
}
.gp-mp-alert-l svg {
  flex-shrink: 0;
  margin-top: 2px;
}
.gp-mp-alert-txt {
  word-break: break-word;
}
.gp-mp-alert-btn {
  flex-shrink: 0;
  height: 22px;
  padding: 0 9px;
  border-radius: 999px;
  border: 1px solid rgba(242, 139, 130, 0.45);
  background: rgba(242, 139, 130, 0.14);
  color: inherit;
  font-family: inherit;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}
.gp-mp-alert-btn:hover {
  background: rgba(242, 139, 130, 0.24);
}
.gp-mp-history {
  border-radius: 10px;
  background: var(--gp-mp-surface-2);
  margin-bottom: 11px;
  font-size: 11.5px;
}
.gp-mp-history > summary {
  list-style: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 10px;
  cursor: pointer;
  color: var(--gp-mp-fg-muted);
  user-select: none;
}
.gp-mp-history > summary::-webkit-details-marker {
  display: none;
}
.gp-mp-history-sum {
  color: var(--gp-mp-fg);
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}
.gp-mp-history-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 0 10px 8px;
  border-top: 1px solid var(--gp-mp-border-soft);
  padding-top: 6px;
}
.gp-mp-hrow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  color: var(--gp-mp-fg-muted);
}
.gp-mp-hsaved {
  color: #81c995;
  font-weight: 500;
}
.gp-mp-default-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid var(--gp-mp-border-soft);
  font-size: 11.5px;
  color: var(--gp-mp-fg-muted);
}
.gp-mp-def-left {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}
.gp-mp-def-btn {
  border: 1px solid var(--gp-mp-border);
  background: transparent;
  color: var(--gp-mp-primary);
  font-family: inherit;
  font-size: 10.5px;
  font-weight: 500;
  padding: 2px 7px;
  border-radius: 999px;
  cursor: pointer;
  white-space: nowrap;
}
.gp-mp-def-btn:hover {
  background: var(--gp-mp-primary-tonal);
}

.gp-mp-hint {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  font-size: 11.5px;
  line-height: 1.45;
  color: var(--gp-mp-fg-muted);
  background: var(--gp-mp-surface-2);
  border-radius: 10px;
  padding: 8px 10px;
  margin-bottom: 12px;
}
.gp-mp-hint svg {
  flex-shrink: 0;
  margin-top: 2px;
  color: var(--gp-mp-primary);
}

.gp-mp-actions {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}
.gp-mp-btn {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 32px;
  padding: 0 14px;
  border-radius: 999px;
  border: 0;
  background: var(--gp-mp-primary-fill);
  color: var(--gp-mp-on-primary);
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: filter 140ms cubic-bezier(0.2, 0, 0, 1), background-color 140ms cubic-bezier(0.2, 0, 0, 1), transform 140ms cubic-bezier(0.2, 0, 0, 1);
}
.gp-mp-btn:hover:not(:disabled) {
  filter: brightness(1.06);
}
.gp-mp-btn:active:not(:disabled) {
  transform: scale(0.98);
}
.gp-mp-btn.is-secondary {
  border: 1px solid var(--gp-mp-border);
  background: transparent;
  color: var(--gp-mp-fg);
  font-weight: 500;
}
.gp-mp-btn.is-secondary:hover:not(:disabled) {
  background: var(--gp-mp-surface-hover);
  filter: none;
}
.gp-mp-btn:disabled {
  opacity: 0.38;
  cursor: not-allowed;
}

.gp-mp-auto {
  border-top: 1px solid var(--gp-mp-border-soft);
  padding-top: 11px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.gp-mp-autorow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 12px;
  color: var(--gp-mp-fg);
}
.gp-mp-autosub {
  font-size: 11px;
  color: var(--gp-mp-fg-muted);
}
/* Material 3 Switch */
.gp-mp-switch {
  position: relative;
  display: inline-flex;
  align-items: center;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: pointer;
}
.gp-mp-switch input {
  position: absolute;
  opacity: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  cursor: pointer;
}
.gp-mp-switch-track {
  width: 36px;
  height: 20px;
  border-radius: 999px;
  background: var(--gp-mp-surface-hover);
  border: 1px solid var(--gp-mp-border);
  position: relative;
  transition: background-color 160ms ease, border-color 160ms ease;
}
.gp-mp-switch-track::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--gp-mp-fg-muted);
  transition: transform 160ms cubic-bezier(0.2, 0, 0, 1), background-color 160ms ease;
}
.gp-mp-switch input:checked + .gp-mp-switch-track {
  background: var(--gp-mp-primary-fill);
  border-color: var(--gp-mp-primary-fill);
}
.gp-mp-switch input:checked + .gp-mp-switch-track::after {
  transform: translateX(16px);
  background: var(--gp-mp-on-primary);
}
.gp-mp-switch input:focus-visible + .gp-mp-switch-track {
  outline: 2px solid var(--gp-mp-primary);
  outline-offset: 2px;
}

.gp-mp-range-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
}
.gp-mp-range {
  flex: 1;
  height: 4px;
  accent-color: var(--gp-mp-primary);
  cursor: pointer;
}
.gp-mp-th-val {
  min-width: 38px;
  text-align: right;
  font-size: 12px;
  font-weight: 600;
  color: var(--gp-mp-primary);
  font-variant-numeric: tabular-nums;
}
.gp-mp-toast {
  font-size: 11.5px;
  color: var(--gp-mp-primary);
  margin-top: 6px;
  min-height: 16px;
}

.gp-mp-note-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}
.gp-mp-note-card {
  border: 1px solid var(--gp-mp-border-soft);
  border-radius: 12px;
  background: var(--gp-mp-surface-2);
  padding: 8px;
  margin-bottom: 8px;
  transition: border-color 140ms ease;
}
.gp-mp-note-card.is-pinned {
  border-color: rgba(253, 214, 99, 0.45);
}
.gp-mp-note-bar {
  display: flex;
  justify-content: flex-end;
  gap: 2px;
  margin-bottom: 4px;
}
.gp-mp-note-ta {
  width: 100%;
  min-height: 58px;
  resize: vertical;
  border: 1px solid var(--gp-mp-border-soft);
  border-radius: 10px;
  background: var(--gp-mp-input-bg);
  color: var(--gp-mp-fg);
  font-family: inherit;
  font-size: 12px;
  line-height: 1.5;
  padding: 7px 9px;
  box-sizing: border-box;
  outline: none;
  box-shadow: none;
  transition: border-color 140ms cubic-bezier(0.2, 0, 0, 1);
}
.gp-mp-note-ta:focus {
  border-color: var(--gp-mp-primary);
  outline: none;
  box-shadow: none;
}

.gp-mp-search-row {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 10px;
}
.gp-mp-search-box {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 7px;
  height: 32px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid var(--gp-mp-border);
  background: var(--gp-mp-input-bg);
  color: var(--gp-mp-fg-muted);
  transition: border-color 140ms cubic-bezier(0.2, 0, 0, 1);
}
.gp-mp-search-box:focus-within {
  border-color: var(--gp-mp-primary);
  color: var(--gp-mp-primary);
}
.gp-mp-search-in {
  flex: 1;
  border: 0;
  background: transparent;
  color: var(--gp-mp-fg);
  font-family: inherit;
  font-size: 12px;
  outline: none;
  box-shadow: none;
  min-width: 0;
}
.gp-mp-search-in:focus {
  outline: none;
  box-shadow: none;
}
.gp-mp-scope-btn {
  height: 32px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid var(--gp-mp-border);
  background: var(--gp-mp-surface-2);
  color: var(--gp-mp-fg);
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 140ms ease;
}
.gp-mp-scope-btn:hover {
  background: var(--gp-mp-surface-hover);
}
.gp-mp-sitem {
  border-radius: 10px;
  background: var(--gp-mp-surface-2);
  padding: 8px 10px;
  margin-bottom: 6px;
}
.gp-mp-smeta {
  display: flex;
  gap: 6px;
  align-items: center;
  font-size: 10.5px;
  color: var(--gp-mp-fg-muted);
  margin-bottom: 3px;
}
.gp-mp-stag {
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--gp-mp-primary-tonal);
  color: var(--gp-mp-primary);
  font-weight: 600;
}
.gp-mp-stag.is-warn {
  background: rgba(253, 214, 99, 0.18);
  color: #fdd663;
}
.gp-mp-ssnip {
  font-size: 12px;
  color: var(--gp-mp-fg);
  word-break: break-word;
  line-height: 1.45;
}
.gp-mp-empty {
  text-align: center;
  color: var(--gp-mp-fg-muted);
  padding: 24px 12px;
  font-size: 12px;
}
`;

export function createMeterPanel({ dock, sendCmd, esc, getConversationId }) {
  const wrap = document.createElement('div');
  wrap.className = 'gp-meter-wrap';
  wrap.setAttribute('data-gp-meter-live', '1');
  wrap.setAttribute('data-ag-no-i18n', '');
  wrap.setAttribute('data-ag-owned', '1');
  wrap.setAttribute('data-prism-ignore', '1');
  wrap.addEventListener('pointerdown', (e) => e.stopPropagation());
  wrap.addEventListener('click', (e) => e.stopPropagation());

  const pill = document.createElement('button');
  pill.type = 'button';
  pill.className = 'gp-meter-pill';
  pill.setAttribute('aria-haspopup', 'dialog');
  pill.setAttribute('aria-expanded', 'false');
  pill.innerHTML = `${renderProgressRingSvg(0, '#81c995', 14, 2.1)}<span class="gp-mp-pill-tok">0</span>`;

  const pop = document.createElement('div');
  pop.className = 'gp-meter-pop';
  pop.setAttribute('role', 'dialog');
  pop.setAttribute('aria-label', '上下文与配额仪表盘');
  pop.innerHTML = `
    <div class="gp-mp-head">
      <div class="gp-mp-tabs" role="tablist">
        <button type="button" role="tab" class="gp-mp-tab is-active" data-mp-tab="meter" aria-selected="true">上下文</button>
        <button type="button" role="tab" class="gp-mp-tab" data-mp-tab="notes" aria-selected="false">笔记</button>
        <button type="button" role="tab" class="gp-mp-tab" data-mp-tab="search" aria-selected="false">搜索</button>
      </div>
      <div class="gp-mp-head-acts">
        <button type="button" class="gp-mp-iconbtn" data-mp-refresh title="刷新额度与上下文" aria-label="刷新">${SVG_REFRESH}</button>
        <button type="button" class="gp-mp-iconbtn" data-mp-close title="关闭 (Esc)" aria-label="关闭">${SVG_CLOSE}</button>
      </div>
    </div>
    <div class="gp-mp-body" data-mp-body></div>
  `;

  wrap.appendChild(pill);
  wrap.appendChild(pop);
  dock.appendChild(wrap);

  let isOpen = false;
  let activeTab = 'meter';
  let meter = {
    conversationId: '',
    tokens: 0,
    maxTokens: 512000,
    pct: 0,
    deltaTokens: 0,
    hasDelta: false,
    hasData: false,
    breakdown: { system: 0, summary: 0, tools: 0, replies: 0, user: 0 },
    activeQuotaGroup: '',
    modelName: '',
    cacheHitPct: null,
    lastTurnTtftMs: null,
    lastTurnTps: null,
    checkpointCount: 0,
    compactions: [],
    totalSavedTokens: 0,
    canUndo: false,
    lsConnected: false,
    autoCompactEnabled: false,
    autoCompactThreshold: 200000,
    defaultAutoCompactEnabled: false,
    defaultAutoCompactThreshold: 200000,
    lastAutoCompactError: null,
    quota: { available: false, gemini: null, other: null },
  };
  let notesCards = [];
  let notesLoadedFor = '';
  let notesSaveTimer = null;
  let searchQuery = '';
  let searchScope = 'all';
  let searchResults = [];
  let searchScanned = 0;
  let searchTimer = null;
  let statusToast = '';
  let lastMismatchSyncAt = 0;

  const bodyEl = pop.querySelector('[data-mp-body]');

  function currentConvId() {
    try {
      const pageId = typeof getConversationId === 'function' ? String(getConversationId() || '').trim() : '';
      if (pageId) return pageId;
    } catch {}
    return meter.conversationId || '';
  }

  function attachToAnchor(anchor) {
    try {
      if (anchor && anchor.nodeType === 1) {
        if (wrap.parentElement !== anchor) {
          anchor.appendChild(wrap);
        }
        wrap.classList.add('is-host-top');
        return true;
      }
    } catch {}
    if (dock && wrap.parentElement !== dock) {
      dock.appendChild(wrap);
    }
    wrap.classList.remove('is-host-top');
    return false;
  }

  function setOpen(next) {
    isOpen = Boolean(next);
    pop.classList.toggle('is-open', isOpen);
    pill.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (isOpen) {
      // Keep popover within horizontal viewport bounds
      pop.style.left = '';
      pop.style.right = '';
      if (wrap.classList.contains('is-host-top')) {
        try {
          const pr = pill.getBoundingClientRect();
          const overflowRight = pr.left + 344 - (window.innerWidth - 12);
          if (overflowRight > 0) {
            pop.style.left = `${-Math.min(overflowRight, pr.left - 12)}px`;
          }
        } catch {}
      }
      const cid = currentConvId();
      sendCmd({ type: 'meterRefresh', conversationId: cid });
      if (activeTab === 'notes' && cid) {
        sendCmd({ type: 'meterNotesGet', conversationId: cid });
      }
      renderBody();
    }
  }

  function setStatus(msg) {
    statusToast = msg || '';
    const el = bodyEl.querySelector('[data-mp-toast]');
    if (el) el.textContent = statusToast;
  }

  function renderPill() {
    const pct = Math.max(0, Math.min(100, Number(meter.pct) || 0));
    const col = meterZoneColor(pct);
    const q = meter.quota || {};
    let quotasHtml = '';
    const g5 = q.gemini?.fiveHour;
    const o5 = q.other?.fiveHour;
    const activeGrp = meter.activeQuotaGroup || '';
    if (q.available && (g5 || o5)) {
      const parts = [];
      if (g5) {
        const gCol = quotaRingColor(g5.pct);
        const gCls = activeGrp === 'gemini' || !activeGrp ? 'gp-mp-qchip is-active' : 'gp-mp-qchip';
        parts.push(`<span class="${gCls}" title="Gemini 5小时剩余额度: ${g5.pct}% ${esc(fmtResetTime(g5.resetTime))}"><span class="gp-mp-qdot" style="background:${gCol}"></span><span class="gp-mp-qkey">G</span><span class="gp-mp-qpct">${g5.pct}%</span></span>`);
      }
      if (o5) {
        const oCol = quotaRingColor(o5.pct);
        const oCls = activeGrp === 'other' ? 'gp-mp-qchip is-active' : 'gp-mp-qchip';
        parts.push(`<span class="${oCls}" title="Other 5小时剩余额度: ${o5.pct}% ${esc(fmtResetTime(o5.resetTime))}"><span class="gp-mp-qdot" style="background:${oCol}"></span><span class="gp-mp-qkey">O</span><span class="gp-mp-qpct">${o5.pct}%</span></span>`);
      }
      quotasHtml = `<span class="gp-mp-quotas">${parts.join('')}</span>`;
    }
    const bd = meter.breakdown || {};
    const quotaTip = q.available && (g5 || o5)
      ? `\n5h 剩余额度: ${g5 ? `Gemini ${g5.pct}%` : ''}${g5 && o5 ? ' · ' : ''}${o5 ? `Other ${o5.pct}%` : ''}`
      : '';
    pill.title = `上下文 ${fmtTok(meter.tokens)} / 512K (${pct}%)\n工具 ${fmtTok(bd.tools)} · 回复 ${fmtTok(bd.replies)} · 系统 ${fmtTok(bd.system)} · 摘要 ${fmtTok(bd.summary)} · 用户 ${fmtTok(bd.user)}${quotaTip}`;
    pill.setAttribute('aria-label', `上下文已用 ${fmtTok(meter.tokens)} (${pct}%)${g5 ? `，Gemini 5小时额度 ${g5.pct}%` : ''}${o5 ? `，Other 5小时额度 ${o5.pct}%` : ''}`);
    pill.innerHTML = `${renderProgressRingSvg(pct, col, 14, 2.1)}<span class="gp-mp-pill-tok">${fmtTok(meter.tokens)}</span>${quotasHtml}`;
  }

  function renderQuotaCard(label, group, isActive) {
    if (!group) {
      return `<div class="gp-mp-qcard"><div class="gp-mp-qtitle"><span>${esc(label)}</span><span style="color:var(--gp-mp-fg-subtle)">--</span></div><div style="font-size:11px;color:var(--gp-mp-fg-subtle)">暂无数据</div></div>`;
    }
    const items = [];
    if (group.fiveHour) {
      const rShort = fmtResetShort(group.fiveHour.resetTime);
      items.push(`<span class="gp-mp-qring" title="5小时额度 · ${esc(fmtResetTime(group.fiveHour.resetTime))}"><span class="gp-mp-qring-l">${renderProgressRingSvg(group.fiveHour.pct, quotaRingColor(group.fiveHour.pct), 16, 2.2)}<span><span class="gp-mp-qlbl">5h</span> ${group.fiveHour.pct}%</span></span>${rShort ? `<span class="gp-mp-qreset">${esc(rShort)}</span>` : ''}</span>`);
    }
    if (group.weekly) {
      const rShort = fmtResetShort(group.weekly.resetTime);
      items.push(`<span class="gp-mp-qring" title="周额度 · ${esc(fmtResetTime(group.weekly.resetTime))}"><span class="gp-mp-qring-l">${renderProgressRingSvg(group.weekly.pct, quotaRingColor(group.weekly.pct), 16, 2.2)}<span><span class="gp-mp-qlbl">W</span> ${group.weekly.pct}%</span></span>${rShort ? `<span class="gp-mp-qreset">${esc(rShort)}</span>` : ''}</span>`);
    }
    return `<div class="gp-mp-qcard${isActive ? ' is-active' : ''}"><div class="gp-mp-qtitle"><span>${esc(label)}</span>${isActive ? '<span class="gp-mp-qbadge">当前</span>' : ''}</div><div class="gp-mp-qrings">${items.join('')}</div></div>`;
  }

  function renderMeterTab() {
    const pct = Math.max(0, Math.min(100, Number(meter.pct) || 0));
    const col = meterZoneColor(pct);
    const maxTok = Number(meter.maxTokens) || 512000;
    const bd = meter.breakdown || {};
    const th = Number(meter.autoCompactThreshold) || 200000;
    const pinPct = Math.max(2, Math.min(98, Math.round((th / maxTok) * 100)));
    const q = meter.quota || {};
    const deltaStr = meter.hasDelta ? fmtDelta(meter.deltaTokens) : '';

    // Stacked bar segments proportional to maxTokens
    const segKeys = ['tools', 'replies', 'system', 'summary', 'user'];
    const segSum = segKeys.reduce((acc, k) => acc + Math.max(0, Number(bd[k]) || 0), 0);
    let barSegsHtml = '';
    if (segSum > 0 && pct > 0) {
      const displayTotalPct = Math.max(pct, 1.5);
      barSegsHtml = segKeys
        .map((k) => {
          const val = Math.max(0, Number(bd[k]) || 0);
          if (!val) return '';
          const w = (val / segSum) * displayTotalPct;
          return `<div class="gp-mp-bar-seg" style="width:${w.toFixed(2)}%;background:${BD_COLORS[k]}"></div>`;
        })
        .join('');
    } else if (pct > 0) {
      barSegsHtml = `<div class="gp-mp-bar-seg" style="width:${pct}%;background:${col}"></div>`;
    }

    const modelLabel = fmtModelName(meter.modelName);
    const metricParts = [];
    if (typeof meter.cacheHitPct === 'number' && Number.isFinite(meter.cacheHitPct)) {
      metricParts.push(`<span class="gp-mp-tel-item">缓存 <span class="gp-mp-tel-val">${meter.cacheHitPct}%</span></span>`);
    }
    const ttftStr = fmtDurationShort(meter.lastTurnTtftMs);
    if (ttftStr) {
      metricParts.push(`<span class="gp-mp-tel-item">首字 <span class="gp-mp-tel-val">${ttftStr}</span></span>`);
    }
    if (typeof meter.lastTurnTps === 'number' && Number.isFinite(meter.lastTurnTps) && meter.lastTurnTps > 0) {
      metricParts.push(`<span class="gp-mp-tel-item gp-mp-tel-val">${meter.lastTurnTps} tok/s</span>`);
    }
    const telemetryHtml = (modelLabel || metricParts.length)
      ? `<div class="gp-mp-telemetry"><div class="gp-mp-tel-row">${modelLabel ? `<span class="gp-mp-tel-model" title="${esc(meter.modelName)}">${esc(modelLabel)}</span>` : '<span></span>'}${metricParts.length ? `<span class="gp-mp-tel-metrics">${metricParts.join('')}</span>` : ''}</div></div>`
      : '';

    const errInfo = meter.lastAutoCompactError;
    const errorHtml = errInfo && errInfo.error
      ? `<div class="gp-mp-alert"><span class="gp-mp-alert-l">${SVG_ALERT}<span class="gp-mp-alert-txt">自动压缩失败：${esc(errInfo.error)}</span></span><button type="button" class="gp-mp-alert-btn" data-mp-retry-compact ${meter.lsConnected ? '' : 'disabled'}>重试</button></div>`
      : '';

    const compList = Array.isArray(meter.compactions) ? meter.compactions : [];
    const totalSaved = Number(meter.totalSavedTokens) || 0;
    const historyHtml = compList.length
      ? `<details class="gp-mp-history"><summary><span>压缩记录 (${compList.length})</span><span class="gp-mp-history-sum">累计省 ${fmtTok(totalSaved)}</span></summary><div class="gp-mp-history-list">${compList.slice(0, 5).map((c) => `<div class="gp-mp-hrow"><span>${fmtTok(c.beforeTokens)} → ${fmtTok(c.afterTokens)}</span><span class="gp-mp-hsaved">省 ${fmtTok(c.savedTokens)}</span></div>`).join('')}</div></details>`
      : '';

    const defEnabled = Boolean(meter.defaultAutoCompactEnabled);
    const defTh = Number(meter.defaultAutoCompactThreshold) || 200000;
    const showSetDefBtn = defEnabled && th !== defTh;

    const lsNote = !meter.lsConnected
      ? `<div class="gp-mp-hint">${SVG_INFO}<span>重启一次 Antigravity 后将激活实时模型额度环与一键压缩 / 撤销。</span></div>`
      : '';

    bodyEl.innerHTML = `
      <div class="gp-mp-bigrow">
        <span class="gp-mp-bigtok-wrap">
          <span class="gp-mp-bigtok">${fmtTok(meter.tokens)}</span>
          <span class="gp-mp-cap">/ ${fmtTok(maxTok)}</span>
        </span>
        <span class="gp-mp-meta-right">
          ${deltaStr ? `<span class="gp-mp-delta">${deltaStr} 本轮</span>` : ''}
          <span class="gp-mp-pct-chip" style="color:${col}">${pct}%</span>
        </span>
      </div>
      <div class="gp-mp-bar">
        ${barSegsHtml}
        ${meter.autoCompactEnabled ? `<div class="gp-mp-bar-pin" style="left:${pinPct}%" title="自动压缩阈值 ${fmtTok(th)}"></div>` : ''}
      </div>
      ${telemetryHtml}
      <div class="gp-mp-legend">
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${BD_COLORS.tools}"></span>工具与文件</span><span class="gp-mp-leg-v">${fmtTok(bd.tools)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${BD_COLORS.replies}"></span>模型回复</span><span class="gp-mp-leg-v">${fmtTok(bd.replies)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${BD_COLORS.system}"></span>系统上下文</span><span class="gp-mp-leg-v">${fmtTok(bd.system)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${BD_COLORS.summary}"></span>压缩摘要</span><span class="gp-mp-leg-v">${fmtTok(bd.summary)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${BD_COLORS.user}"></span>用户输入</span><span class="gp-mp-leg-v">${fmtTok(bd.user)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:var(--gp-mp-fg-subtle)"></span>已压缩次数</span><span class="gp-mp-leg-v">${Number(meter.checkpointCount) || 0}</span></div>
      </div>
      ${errorHtml}
      ${lsNote}
      ${historyHtml}
      ${q.available ? `<div class="gp-mp-quota">${renderQuotaCard('Gemini', q.gemini, meter.activeQuotaGroup === 'gemini')}${renderQuotaCard('Other', q.other, meter.activeQuotaGroup === 'other')}</div>` : ''}
      <div class="gp-mp-actions">
        <button type="button" class="gp-mp-btn" data-mp-compact ${meter.lsConnected ? '' : 'disabled'}>${SVG_COMPACT}<span>立即压缩</span></button>
        <button type="button" class="gp-mp-btn is-secondary" data-mp-undo ${(meter.lsConnected && meter.canUndo) ? '' : 'disabled'}>${SVG_UNDO}<span>撤销压缩</span></button>
      </div>
      <div class="gp-mp-auto">
        <div class="gp-mp-autorow">
          <div>
            <div>智能自动压缩</div>
            <div class="gp-mp-autosub">本轮回复完成后超过阈值自动触发</div>
          </div>
          <label class="gp-mp-switch" aria-label="智能自动压缩">
            <input type="checkbox" data-mp-auto-chk ${meter.autoCompactEnabled ? 'checked' : ''}/>
            <span class="gp-mp-switch-track"></span>
          </label>
        </div>
        <div class="gp-mp-range-wrap">
          <input class="gp-mp-range" type="range" min="10000" max="500000" step="10000" value="${th}" data-mp-th-range aria-label="自动压缩阈值"/>
          <span class="gp-mp-th-val" data-mp-th-val>${fmtTok(th)}</span>
        </div>
        <div class="gp-mp-default-row">
          <span class="gp-mp-def-left">
            <span>新对话默认开启${defEnabled ? ` (${fmtTok(defTh)})` : ''}</span>
            ${showSetDefBtn ? `<button type="button" class="gp-mp-def-btn" data-mp-set-default-th>设为默认</button>` : ''}
          </span>
          <label class="gp-mp-switch" aria-label="新对话默认开启自动压缩">
            <input type="checkbox" data-mp-default-auto-chk ${defEnabled ? 'checked' : ''}/>
            <span class="gp-mp-switch-track"></span>
          </label>
        </div>
      </div>
      ${statusToast ? `<div class="gp-mp-toast" data-mp-toast>${esc(statusToast)}</div>` : '<div class="gp-mp-toast" data-mp-toast style="display:none"></div>'}
    `;

    bodyEl.querySelector('[data-mp-compact]')?.addEventListener('click', () => {
      const el = bodyEl.querySelector('[data-mp-toast]');
      if (el) el.style.display = '';
      setStatus('正在发送压缩指令...');
      sendCmd({ type: 'meterCompact', conversationId: currentConvId() });
    });
    bodyEl.querySelector('[data-mp-retry-compact]')?.addEventListener('click', () => {
      const el = bodyEl.querySelector('[data-mp-toast]');
      if (el) el.style.display = '';
      setStatus('正在重试压缩...');
      sendCmd({ type: 'meterCompact', conversationId: currentConvId() });
    });
    bodyEl.querySelector('[data-mp-undo]')?.addEventListener('click', () => {
      const el = bodyEl.querySelector('[data-mp-toast]');
      if (el) el.style.display = '';
      setStatus('正在撤销上次压缩...');
      sendCmd({ type: 'meterUndoCompact', conversationId: currentConvId() });
    });
    const autoChk = bodyEl.querySelector('[data-mp-auto-chk]');
    const defAutoChk = bodyEl.querySelector('[data-mp-default-auto-chk]');
    const thRange = bodyEl.querySelector('[data-mp-th-range]');
    const thVal = bodyEl.querySelector('[data-mp-th-val]');
    autoChk?.addEventListener('change', () => {
      meter.autoCompactEnabled = Boolean(autoChk.checked);
      sendCmd({
        type: 'meterConfig',
        conversationId: currentConvId(),
        autoCompactEnabled: meter.autoCompactEnabled,
        autoCompactThreshold: meter.autoCompactThreshold,
      });
      renderMeterTab();
    });
    defAutoChk?.addEventListener('change', () => {
      const next = Boolean(defAutoChk.checked);
      meter.defaultAutoCompactEnabled = next;
      if (next) meter.defaultAutoCompactThreshold = meter.autoCompactThreshold;
      sendCmd({
        type: 'meterConfig',
        scope: 'default',
        conversationId: currentConvId(),
        autoCompactEnabled: next,
        autoCompactThreshold: meter.autoCompactThreshold,
      });
      renderMeterTab();
    });
    bodyEl.querySelector('[data-mp-set-default-th]')?.addEventListener('click', () => {
      meter.defaultAutoCompactEnabled = true;
      meter.defaultAutoCompactThreshold = meter.autoCompactThreshold;
      sendCmd({
        type: 'meterConfig',
        scope: 'default',
        conversationId: currentConvId(),
        autoCompactEnabled: true,
        autoCompactThreshold: meter.autoCompactThreshold,
      });
      renderMeterTab();
    });
    thRange?.addEventListener('input', () => {
      const v = Number(thRange.value) || 200000;
      meter.autoCompactThreshold = v;
      if (thVal) thVal.textContent = fmtTok(v);
    });
    thRange?.addEventListener('change', () => {
      const v = Number(thRange.value) || 200000;
      meter.autoCompactThreshold = v;
      sendCmd({
        type: 'meterConfig',
        conversationId: currentConvId(),
        autoCompactEnabled: meter.autoCompactEnabled,
        autoCompactThreshold: v,
      });
    });
  }

  function scheduleNotesSave() {
    if (notesSaveTimer) clearTimeout(notesSaveTimer);
    notesSaveTimer = setTimeout(() => {
      notesSaveTimer = null;
      sendCmd({ type: 'meterNotesSave', conversationId: currentConvId(), cards: notesCards });
    }, 450);
  }

  function renderNotesTab() {
    const sorted = [...notesCards].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
    const cardsHtml = sorted.length
      ? sorted.map((c) => `
          <div class="gp-mp-note-card${c.pinned ? ' is-pinned' : ''}" data-note-id="${esc(c.id)}">
            <div class="gp-mp-note-bar">
              <button type="button" class="gp-mp-iconbtn" data-note-pin="${esc(c.id)}" title="${c.pinned ? '取消置顶' : '置顶'}">${SVG_PIN}</button>
              <button type="button" class="gp-mp-iconbtn" data-note-del="${esc(c.id)}" title="删除">${SVG_TRASH}</button>
            </div>
            <textarea class="gp-mp-note-ta" data-note-ta="${esc(c.id)}" placeholder="记录当前对话要点，自动保存...">${esc(c.text || '')}</textarea>
          </div>
        `).join('')
      : '<div class="gp-mp-empty">当前对话还没有笔记，点右上角新建一条</div>';

    bodyEl.innerHTML = `
      <div class="gp-mp-note-head">
        <span style="font-size:11.5px;color:var(--gp-mp-fg-muted)">按当前对话自动保存</span>
        <button type="button" class="gp-mp-btn" style="flex:0 0 auto;height:28px;padding:0 12px" data-note-add>${SVG_PLUS}<span>新建笔记</span></button>
      </div>
      ${cardsHtml}
    `;

    bodyEl.querySelector('[data-note-add]')?.addEventListener('click', () => {
      notesCards.unshift({ id: `n_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, text: '', pinned: false, updatedAt: Date.now() });
      renderNotesTab();
      scheduleNotesSave();
      bodyEl.querySelector('textarea')?.focus();
    });
    bodyEl.querySelectorAll('[data-note-pin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-note-pin');
        const c = notesCards.find((x) => x.id === id);
        if (c) {
          c.pinned = !c.pinned;
          c.updatedAt = Date.now();
          renderNotesTab();
          scheduleNotesSave();
        }
      });
    });
    bodyEl.querySelectorAll('[data-note-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-note-del');
        notesCards = notesCards.filter((x) => x.id !== id);
        renderNotesTab();
        scheduleNotesSave();
      });
    });
    bodyEl.querySelectorAll('[data-note-ta]').forEach((ta) => {
      ta.addEventListener('input', () => {
        const id = ta.getAttribute('data-note-ta');
        const c = notesCards.find((x) => x.id === id);
        if (c) {
          c.text = ta.value;
          c.updatedAt = Date.now();
          scheduleNotesSave();
        }
      });
    });
  }

  function renderSearchTab() {
    const resHtml = searchQuery
      ? (searchResults.length
        ? searchResults.map((r) => `
            <div class="gp-mp-sitem">
              <div class="gp-mp-smeta">
                <span class="gp-mp-stag">${r.source === 'note' ? '笔记' : (r.role === 'user' ? '用户' : '回复')}</span>
                ${r.beforeCompact ? '<span class="gp-mp-stag is-warn">压缩前</span>' : ''}
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(r.title || r.conversationId)}</span>
              </div>
              <div class="gp-mp-ssnip">${esc(r.snippet || '')}</div>
            </div>
          `).join('')
        : `<div class="gp-mp-empty">未找到匹配项（已扫描 ${searchScanned} 个会话）</div>`)
      : '<div class="gp-mp-empty">输入关键词跨对话检索历史消息与笔记</div>';

    bodyEl.innerHTML = `
      <div class="gp-mp-search-row">
        <div class="gp-mp-search-box">
          ${SVG_SEARCH}
          <input type="text" class="gp-mp-search-in" data-mp-q placeholder="搜索对话记录与笔记..." value="${esc(searchQuery)}"/>
        </div>
        <button type="button" class="gp-mp-scope-btn" data-mp-scope>${searchScope === 'current' ? '当前对话' : '全部对话'}</button>
      </div>
      <div>${resHtml}</div>
    `;

    const qIn = bodyEl.querySelector('[data-mp-q]');
    const runSearch = () => {
      if (searchTimer) clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        searchTimer = null;
        if (!searchQuery.trim()) {
          searchResults = [];
          renderSearchTab();
          return;
        }
        sendCmd({ type: 'meterSearch', query: searchQuery, scope: searchScope, conversationId: currentConvId() });
      }, 220);
    };
    qIn?.addEventListener('input', () => {
      searchQuery = qIn.value;
      runSearch();
    });
    bodyEl.querySelector('[data-mp-scope]')?.addEventListener('click', () => {
      searchScope = searchScope === 'all' ? 'current' : 'all';
      renderSearchTab();
      if (searchQuery.trim()) runSearch();
    });
  }

  function renderBody() {
    if (!isOpen) return;
    if (activeTab === 'meter') renderMeterTab();
    else if (activeTab === 'notes') renderNotesTab();
    else renderSearchTab();
  }

  function setTab(tab) {
    activeTab = tab;
    pop.querySelectorAll('[data-mp-tab]').forEach((b) => {
      const on = b.getAttribute('data-mp-tab') === tab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    const cid = currentConvId();
    if (tab === 'notes' && cid && notesLoadedFor !== cid) {
      notesLoadedFor = cid;
      sendCmd({ type: 'meterNotesGet', conversationId: cid });
    }
    renderBody();
  }

  pill.addEventListener('click', () => setOpen(!isOpen));

  pop.querySelectorAll('[data-mp-tab]').forEach((b) => {
    b.addEventListener('click', () => setTab(b.getAttribute('data-mp-tab') || 'meter'));
  });
  pop.querySelector('[data-mp-refresh]')?.addEventListener('click', () => {
    const el = bodyEl.querySelector('[data-mp-toast]');
    if (el) el.style.display = '';
    setStatus('正在刷新...');
    sendCmd({ type: 'meterRefresh', forceQuota: true, conversationId: currentConvId() });
  });
  pop.querySelector('[data-mp-close]')?.addEventListener('click', () => setOpen(false));

  const onDocClick = (e) => {
    if (isOpen && !wrap.contains(e.target)) {
      setOpen(false);
    }
  };
  const onDocKeydown = (e) => {
    if (isOpen && e.key === 'Escape' && !e.isComposing) {
      e.preventDefault();
      setOpen(false);
      pill.focus();
    }
  };
  document.addEventListener('click', onDocClick);
  document.addEventListener('keydown', onDocKeydown);

  return {
    el: wrap,
    attachToAnchor,
    update(nextMeter) {
      if (!nextMeter || typeof nextMeter !== 'object') return;
      const pageId = typeof getConversationId === 'function' ? String(getConversationId() || '').trim() : '';
      if (pageId && nextMeter.conversationId && nextMeter.conversationId !== pageId) {
        const isFocusedWindow = typeof document === 'undefined' || typeof document.hasFocus !== 'function'
          ? true
          : document.hasFocus();
        const now = Date.now();
        if ((isFocusedWindow || isOpen) && now - lastMismatchSyncAt > 1200) {
          lastMismatchSyncAt = now;
          sendCmd({ type: 'meterRefresh', conversationId: pageId });
        }
        return;
      }
      const convChanged = nextMeter.conversationId && nextMeter.conversationId !== meter.conversationId;
      meter = { ...meter, ...nextMeter };
      renderPill();
      if (convChanged) {
        notesLoadedFor = '';
        if (isOpen && activeTab === 'notes') {
          notesLoadedFor = meter.conversationId;
          sendCmd({ type: 'meterNotesGet', conversationId: meter.conversationId });
        }
      }
      if (isOpen && activeTab === 'meter') {
        renderMeterTab();
      }
    },
    handleEvent(ev) {
      if (!ev || typeof ev !== 'object') return false;
      if (ev.type === 'meterNotes') {
        notesCards = Array.isArray(ev.cards) ? ev.cards : [];
        if (ev.conversationId) notesLoadedFor = ev.conversationId;
        if (isOpen && activeTab === 'notes') renderNotesTab();
        return true;
      }
      if (ev.type === 'meterSearch') {
        searchResults = Array.isArray(ev.results) ? ev.results : [];
        searchScanned = Number(ev.scannedChats) || 0;
        if (isOpen && activeTab === 'search') {
          const hadFocus = document.activeElement?.matches?.('[data-mp-q]');
          renderSearchTab();
          if (hadFocus) {
            const qIn = bodyEl.querySelector('[data-mp-q]');
            if (qIn) {
              qIn.focus();
              qIn.setSelectionRange(qIn.value.length, qIn.value.length);
            }
          }
        }
        return true;
      }
      if (ev.type === 'meterActionResult') {
        const el = bodyEl.querySelector('[data-mp-toast]');
        if (el) el.style.display = '';
        if (ev.ok) {
          setStatus(ev.action === 'undo' ? '已撤销上次压缩' : '已发送 /compact 压缩指令');
        } else {
          setStatus(ev.error || '操作失败');
        }
        return true;
      }
      return false;
    },
    close() {
      setOpen(false);
    },
    destroy() {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onDocKeydown);
      if (notesSaveTimer) clearTimeout(notesSaveTimer);
      if (searchTimer) clearTimeout(searchTimer);
      try { wrap.remove(); } catch {}
    },
  };
}
