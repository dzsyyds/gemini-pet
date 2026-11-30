export const STYLE_ID = 'ag-gemini-pet-composer-css';

export const COMPOSER_CSS = `
@keyframes gpFloat { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-4px); } }
@keyframes gpRigPendulum {
  0% { transform: rotate(-4.5deg) translateY(0px); }
  50% { transform: rotate(0deg) translateY(-2.5px); }
  100% { transform: rotate(4.5deg) translateY(0px); }
}
@keyframes gpRigKickL {
  0%, 100% { transform: rotate(28deg) translateY(-2.5px) scaleY(0.93); }
  50% { transform: rotate(-16deg) translateY(1px) scaleY(1); }
}
@keyframes gpRigKickR {
  0%, 100% { transform: rotate(16deg) translateY(1px) scaleY(1); }
  50% { transform: rotate(-28deg) translateY(-2.5px) scaleY(0.93); }
}
@keyframes gpRigTail {
  0% { transform: rotate(-16deg); }
  100% { transform: rotate(16deg); }
}
#ag-gemini-pet-dock .gp-rig {
  position: relative;
  width: 100%;
  height: 100%;
  pointer-events: none;
  transform-origin: center 14%;
  animation: gpRigPendulum 0.42s ease-in-out infinite alternate;
}
#ag-gemini-pet-dock .gp-rig img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  pointer-events: none;
  transition: none !important;
  filter: drop-shadow(0 2px 5px rgba(0,0,0,0.45));
}
#ag-gemini-pet-dock .gp-rig-tail {
  z-index: 1;
  transform-origin: 66.0% 71.3%;
  animation: gpRigTail 0.22s ease-in-out infinite alternate;
}
#ag-gemini-pet-dock .gp-rig-legl {
  z-index: 2;
  transform-origin: 41.5% 73.2%;
  animation: gpRigKickL 0.21s ease-in-out infinite;
}
#ag-gemini-pet-dock .gp-rig-legr {
  z-index: 2;
  transform-origin: 57.2% 72.9%;
  animation: gpRigKickR 0.21s ease-in-out infinite;
}
#ag-gemini-pet-dock .gp-rig-body {
  z-index: 3;
}
@keyframes gpLoafBreath { 0%,100% { transform: translateY(3px) scaleY(1) scaleX(1); } 50% { transform: translateY(4.5px) scaleY(0.96) scaleX(1.03); } }
@keyframes gpZeroG { 0%,100% { transform: translateY(-2px) rotate(-2deg); } 50% { transform: translateY(-10px) rotate(2.5deg); } }
@keyframes gpDizzyWobble { 0%,100% { transform: rotate(-7deg) translateX(-2px); } 50% { transform: rotate(7deg) translateX(2px); } }
@keyframes gpBounceLand { 0% { transform: translateY(-12px) scaleX(0.94) scaleY(1.08); } 45% { transform: translateY(4px) scaleX(1.12) scaleY(0.86); } 75% { transform: translateY(-3px) scaleX(0.98) scaleY(1.02); } 100% { transform: translateY(0px) scale(1); } }
@keyframes gpWalkBob { 0%,100% { transform: translateY(0px) rotate(-2deg); } 50% { transform: translateY(-3px) rotate(2deg); } }
@keyframes gpJump { 0%,100% { transform: translateY(0px) scale(1); } 40% { transform: translateY(-7px) scale(1.03); } }
@keyframes gpPraiseLean { 0%,100% { transform: translate(0px,0px) rotate(-3deg); } 50% { transform: translate(-4px,-4px) rotate(-7deg); } }
@keyframes gpChibi { 0%,100% { transform: translateY(0px) rotate(-1.5deg); } 50% { transform: translateY(-3px) rotate(1.5deg); } }
@keyframes gpPatHand { 0%,100% { transform: translateY(0px) rotate(-8deg); } 50% { transform: translateY(5px) rotate(4deg); } }
@keyframes gpHeartRise { 0% { opacity: 0; transform: translateY(4px) scale(0.7); } 45% { opacity: 1; } 100% { opacity: 0; transform: translateY(-18px) scale(1.18); } }
@keyframes gpToastPop {
  0% { opacity: 0; transform: translateX(calc(50% - 40px)) translateY(4px); }
  100% { opacity: 1; transform: translateX(calc(50% - 40px)) translateY(0); }
}
#ag-gemini-pet-dock {
  position: absolute;
  right: 54px;
  bottom: calc(100% - 8px);
  z-index: 40;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  pointer-events: none;
  user-select: none;
  font-family: "Segoe UI Variable", "PingFang SC", "Microsoft YaHei UI", system-ui, sans-serif;
  will-change: transform;
  transition: bottom 0.28s cubic-bezier(0.36, 0, 0.88, 0.44), right 0.28s ease-out;
}
#ag-gemini-pet-dock.gp-no-trans, #ag-gemini-pet-dock.gp-no-trans * { transition: none !important; }
#ag-gemini-pet-dock[data-hidden="1"],
#ag-gemini-pet-dock:not([data-gp-live="1"]) { display: none !important; }
#ag-gemini-pet-dock .gp-toast {
  --pet-accent: #8FA2FF;
  position: relative;
  pointer-events: auto;
  cursor: pointer;
  align-self: flex-end;
  max-width: 220px;
  box-sizing: border-box;
  background: rgba(20, 22, 34, 0.86);
  backdrop-filter: blur(16px) saturate(140%);
  -webkit-backdrop-filter: blur(16px) saturate(140%);
  color: #F3F5FB;
  border: 1px solid rgba(255, 255, 255, 0.11);
  border-radius: 12px;
  padding: 7px 12px;
  margin-bottom: 10px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 8px 20px -6px rgba(0, 0, 0, 0.48);
  font-size: 12.5px;
  font-weight: 450;
  line-height: 1.45;
  letter-spacing: 0.2px;
  font-variant-numeric: tabular-nums;
  white-space: normal;
  word-break: break-word;
  transform: translateX(calc(50% - 40px));
  animation: gpToastPop 200ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
#ag-gemini-pet-dock .gp-toast-row {
  display: flex;
  align-items: flex-start;
  gap: 7px;
}
#ag-gemini-pet-dock .gp-toast-dot {
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: var(--pet-accent);
  flex-shrink: 0;
  margin-top: 6px;
}
#ag-gemini-pet-dock .gp-toast-txt {
  position: relative;
  display: block;
  min-width: 0;
}
#ag-gemini-pet-dock .gp-stage {
  display: flex;
  align-items: flex-end;
  gap: 7px;
  pointer-events: none;
}
#ag-gemini-pet-dock .gp-main {
  width: 72px;
  height: 82px;
  pointer-events: auto;
  cursor: grab;
  animation: gpFloat 3.2s ease-in-out infinite;
  position: relative;
  transform-origin: center 80%;
}
#ag-gemini-pet-dock .gp-main.gp-loaf {
  width: 80px;
  height: 71px;
  animation: gpLoafBreath 2.8s ease-in-out infinite;
}
#ag-gemini-pet-dock .gp-main.gp-floating {
  animation: gpZeroG 2.6s ease-in-out infinite;
}
#ag-gemini-pet-dock .gp-main.gp-dragged {
  animation: none !important;
  cursor: grabbing;
}
#ag-gemini-pet-dock .gp-main.gp-dizzy {
  animation: gpDizzyWobble 0.36s ease-in-out infinite;
}
#ag-gemini-pet-dock .gp-main.gp-walking {
  animation: gpWalkBob 0.35s ease-in-out infinite;
}
#ag-gemini-pet-dock .gp-main.gp-land {
  animation: gpBounceLand 0.48s ease-out 1;
}
#ag-gemini-pet-dock .gp-main.gp-happy { animation: gpJump 0.9s ease-in-out infinite; }
#ag-gemini-pet-dock .gp-main.gp-praising { animation: gpPraiseLean 0.85s ease-in-out infinite; }
#ag-gemini-pet-dock .gp-main:active { cursor: grabbing; }
#ag-gemini-pet-dock .gp-main.gp-flip-left img { transform: scaleX(-1); }
#ag-gemini-pet-dock .gp-shadow {
  position: absolute;
  left: 50%;
  bottom: 2px;
  width: 44px;
  height: 7px;
  margin-left: -22px;
  border-radius: 999px;
  background: radial-gradient(ellipse at center, rgba(139, 92, 246, 0.45), transparent 72%);
  pointer-events: none;
  transition: opacity 0.2s, transform 0.2s;
}
#ag-gemini-pet-dock .gp-chibi {
  width: 46px;
  height: 52px;
  animation: gpChibi 2.4s ease-in-out infinite;
  position: relative;
}
#ag-gemini-pet-dock .gp-chibi.gp-praised {
  animation: gpJump 0.75s ease-in-out infinite;
  filter: drop-shadow(0 0 8px rgba(251, 191, 36, 0.7));
}
#ag-gemini-pet-dock .gp-pat-hand {
  position: absolute;
  left: 50%;
  top: -12px;
  width: 24px;
  height: 20px;
  margin-left: -12px;
  animation: gpPatHand 0.42s ease-in-out infinite;
  pointer-events: none;
  z-index: 5;
}
#ag-gemini-pet-dock .gp-sub-heart {
  position: absolute;
  right: -2px;
  top: -8px;
  color: #fb7185;
  font-size: 12px;
  font-weight: 800;
  animation: gpHeartRise 1.1s ease-in-out infinite;
  pointer-events: none;
}
#ag-gemini-pet-dock .gp-main img, #ag-gemini-pet-dock .gp-chibi img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  pointer-events: none;
  filter: drop-shadow(0 2px 5px rgba(0,0,0,0.45));
  transition: transform 0.18s cubic-bezier(0.2, 0.8, 0.2, 1);
  will-change: transform;
}
#ag-gemini-pet-dock .gp-chibis {
  display: flex;
  align-items: flex-end;
  gap: 3px;
  pointer-events: none;
}
#ag-gemini-pet-dock .gp-chibi-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: auto;
}
#ag-gemini-pet-dock .gp-chibi-tip {
  font-size: 9.5px;
  line-height: 1.25;
  background: linear-gradient(135deg, rgba(24, 34, 62, 0.94), rgba(32, 24, 64, 0.94));
  color: #e0f2fe;
  border: 1px solid rgba(125, 211, 252, 0.62);
  border-radius: 999px;
  padding: 2px 7px;
  max-width: 102px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-bottom: 3px;
  box-shadow: 0 3px 8px rgba(15, 23, 42, 0.36);
}
@keyframes gpPixBob {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-2px); }
}
@keyframes gpPixHopOnce {
  0% { transform: translateY(0px) scale(1); }
  35% { transform: translateY(-9px) scale(1.06, 0.96); }
  70% { transform: translateY(1px) scale(1.04, 0.94); }
  100% { transform: translateY(0px) scale(1); }
}
#ag-gemini-pet-dock .gp-props {
  display: flex;
  align-items: flex-end;
  gap: 6px;
  margin-right: 4px;
  margin-bottom: 5px;
  pointer-events: auto;
  cursor: pointer;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.45));
}
#ag-gemini-pet-dock .gp-pix-buddy {
  width: 34px;
  height: 28px;
  animation: gpPixBob 2.6s ease-in-out infinite;
  transform-origin: bottom center;
}
#ag-gemini-pet-dock .gp-pix-catwrap {
  display: flex;
  align-items: flex-end;
  gap: 1px;
  animation: gpPixBob 2.2s ease-in-out infinite 0.55s;
  transform-origin: bottom center;
}
#ag-gemini-pet-dock .gp-pix-cat {
  width: 30px;
  height: 30px;
  display: block;
}
#ag-gemini-pet-dock .gp-pix-cactus {
  width: 18px;
  height: 22px;
  display: block;
  margin-left: -4px;
}
#ag-gemini-pet-dock .gp-props.gp-props-hop .gp-pix-buddy,
#ag-gemini-pet-dock .gp-props.gp-props-hop .gp-pix-catwrap {
  animation: gpPixHopOnce 0.48s cubic-bezier(0.34, 1.56, 0.64, 1) 1;
}
#ag-gemini-pet-dock .gp-fx {
  position: absolute;
  right: 4px;
  top: -4px;
  color: #fb7185;
  font-size: 13px;
  font-weight: 700;
  animation: gpHeartRise 1.2s ease-out infinite;
  pointer-events: none;
}
#ag-gemini-pet-settings-sec {
  --pet-accent: #8FA2FF;
  --pet-accent-soft: rgba(143, 162, 255, 0.18);
  --pet-accent-fg: #0f172a;
  --gps-card-bg: rgba(255, 255, 255, 0.032);
  --gps-card-border: rgba(255, 255, 255, 0.08);
  --gps-card-hi: inset 0 1px 0 rgba(255, 255, 255, 0.07);
  --gps-divider: rgba(255, 255, 255, 0.055);
  --gps-ctrl-bg: rgba(255, 255, 255, 0.045);
  --gps-ctrl-border: rgba(255, 255, 255, 0.10);
  --gps-toggle-off: rgba(255, 255, 255, 0.16);
  --gps-pill-bg: rgba(255, 255, 255, 0.06);
  --gps-danger-bg: rgba(248, 113, 113, 0.14);
  --gps-danger-bg-hover: rgba(248, 113, 113, 0.24);
  --gps-danger-fg: #FCA5A5;
  margin-top: 16px;
  padding: 0;
  border: none;
  background: transparent;
  max-width: 720px;
  width: 100%;
  box-sizing: border-box;
  font-family: "Segoe UI Variable", "PingFang SC", "Microsoft YaHei UI", system-ui, sans-serif;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
#ag-gemini-pet-settings-sec[data-gps-theme="light"] {
  --gps-card-bg: rgba(0, 0, 0, 0.025);
  --gps-card-border: rgba(0, 0, 0, 0.08);
  --gps-card-hi: inset 0 1px 0 rgba(255, 255, 255, 0.65);
  --gps-divider: rgba(0, 0, 0, 0.06);
  --gps-ctrl-bg: rgba(0, 0, 0, 0.035);
  --gps-ctrl-border: rgba(0, 0, 0, 0.12);
  --gps-toggle-off: rgba(0, 0, 0, 0.18);
  --gps-pill-bg: rgba(0, 0, 0, 0.05);
  --gps-danger-bg: rgba(239, 68, 68, 0.10);
  --gps-danger-bg-hover: rgba(239, 68, 68, 0.18);
  --gps-danger-fg: #DC2626;
}
#ag-gemini-pet-settings-sec * {
  box-sizing: border-box;
}
#ag-gemini-pet-settings-sec .gps-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 2px 2px 4px;
}
#ag-gemini-pet-settings-sec .gps-banner-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: 0.01em;
}
#ag-gemini-pet-settings-sec .gps-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--pet-accent);
  flex-shrink: 0;
  transition: background 0.18s ease;
}
#ag-gemini-pet-settings-sec .gps-meta {
  font-size: 11.5px;
  opacity: 0.62;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
#ag-gemini-pet-settings-sec .gps-card {
  background: var(--gps-card-bg);
  border: 1px solid var(--gps-card-border);
  box-shadow: var(--gps-card-hi);
  border-radius: 14px;
  padding: 14px 16px;
  transition: border-color 0.18s ease;
}
#ag-gemini-pet-settings-sec .gps-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 6px;
}
#ag-gemini-pet-settings-sec .gps-card-title {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  font-weight: 600;
}
#ag-gemini-pet-settings-sec .gps-card-right {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
#ag-gemini-pet-settings-sec .gps-status-pill {
  font-size: 11px;
  font-weight: 500;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--gps-pill-bg);
  border: 1px solid var(--gps-card-border);
  opacity: 0.85;
}
#ag-gemini-pet-settings-sec .gps-status-pill.is-accent {
  background: var(--pet-accent-soft);
  border-color: var(--pet-accent);
  opacity: 1;
}
#ag-gemini-pet-settings-sec .gps-saved {
  font-size: 11px;
  font-weight: 500;
  color: var(--pet-accent);
  opacity: 0;
  transform: translateY(2px);
  transition: opacity 0.2s ease, transform 0.2s ease;
  pointer-events: none;
}
#ag-gemini-pet-settings-sec .gps-saved.show {
  opacity: 0.95;
  transform: translateY(0);
}
#ag-gemini-pet-settings-sec .gps-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 10px 0;
  border-top: 1px solid var(--gps-divider);
}
#ag-gemini-pet-settings-sec .gps-card-head + .gps-row {
  border-top: none;
  padding-top: 6px;
}
#ag-gemini-pet-settings-sec .gps-row:last-child {
  padding-bottom: 2px;
}
#ag-gemini-pet-settings-sec .gps-row-info {
  min-width: 0;
  flex: 1;
}
#ag-gemini-pet-settings-sec .gps-label {
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.35;
}
#ag-gemini-pet-settings-sec .gps-desc {
  font-size: 11.5px;
  opacity: 0.62;
  margin-top: 2px;
  line-height: 1.4;
}
#ag-gemini-pet-settings-sec .gps-skin-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(128px, 1fr));
  gap: 8px;
  width: 100%;
  margin-top: 6px;
}
#ag-gemini-pet-settings-sec .gps-skin-card {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 10px;
  border: 1px solid var(--gps-ctrl-border);
  background: var(--gps-ctrl-bg);
  color: inherit;
  cursor: pointer;
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  text-align: left;
  transition: border-color 0.16s ease, background 0.16s ease, transform 0.14s ease;
}
#ag-gemini-pet-settings-sec .gps-skin-card:hover {
  border-color: var(--pet-accent);
  transform: translateY(-1px);
}
#ag-gemini-pet-settings-sec .gps-skin-card.active {
  border-color: var(--pet-accent);
  background: var(--pet-accent-soft);
  font-weight: 600;
}
#ag-gemini-pet-settings-sec .gps-skin-swatch {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  flex-shrink: 0;
  box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.14);
}
#ag-gemini-pet-settings-sec .gps-seg {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 3px;
  padding: 3px;
  border-radius: 10px;
  border: 1px solid var(--gps-ctrl-border);
  background: var(--gps-ctrl-bg);
  flex-shrink: 0;
}
#ag-gemini-pet-settings-sec .gps-btn {
  border: 1px solid transparent;
  background: transparent;
  color: inherit;
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 500;
  padding: 4px 10px;
  border-radius: 7px;
  cursor: pointer;
  opacity: 0.74;
  transition: background 0.15s ease, opacity 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}
#ag-gemini-pet-settings-sec .gps-btn:hover {
  opacity: 1;
  background: var(--gps-pill-bg);
}
#ag-gemini-pet-settings-sec .gps-btn.active {
  opacity: 1;
  background: var(--pet-accent-soft);
  border-color: var(--pet-accent);
  font-weight: 600;
}
#ag-gemini-pet-settings-sec .gps-ghost-btn {
  border: 1px solid var(--gps-ctrl-border);
  background: var(--gps-ctrl-bg);
  color: inherit;
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 500;
  height: 30px;
  padding: 0 11px;
  border-radius: 10px;
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease;
}
#ag-gemini-pet-settings-sec .gps-ghost-btn:hover {
  border-color: var(--pet-accent);
  background: var(--pet-accent-soft);
}
#ag-gemini-pet-settings-sec .gps-ghost-btn.is-primary {
  border-color: var(--pet-accent);
  background: var(--pet-accent-soft);
  font-weight: 600;
}
#ag-gemini-pet-settings-sec .gps-ghost-btn.gps-danger {
  border-color: rgba(248, 113, 113, 0.28);
  background: var(--gps-danger-bg);
  color: var(--gps-danger-fg);
}
#ag-gemini-pet-settings-sec .gps-ghost-btn.gps-danger:hover {
  background: var(--gps-danger-bg-hover);
  border-color: rgba(248, 113, 113, 0.55);
}
#ag-gemini-pet-settings-sec .gps-toggle {
  position: relative;
  width: 34px;
  height: 19px;
  border-radius: 999px;
  border: none;
  padding: 0;
  background: var(--gps-toggle-off);
  cursor: pointer;
  flex-shrink: 0;
  transition: background 0.18s ease;
}
#ag-gemini-pet-settings-sec .gps-toggle::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 15px;
  height: 15px;
  border-radius: 999px;
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.28);
  transition: transform 0.18s cubic-bezier(0.34, 1.32, 0.64, 1);
}
#ag-gemini-pet-settings-sec .gps-toggle[aria-checked="true"] {
  background: var(--pet-accent);
}
#ag-gemini-pet-settings-sec .gps-toggle[aria-checked="true"]::after {
  transform: translateX(15px);
}
#ag-gemini-pet-settings-sec .gps-toggle-pair {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}
#ag-gemini-pet-settings-sec .gps-toggle-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  opacity: 0.85;
}
#ag-gemini-pet-settings-sec .gps-tone-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 6px;
}
#ag-gemini-pet-settings-sec .gps-num,
#ag-gemini-pet-settings-sec .gps-select,
#ag-gemini-pet-settings-sec .gps-input,
#ag-gemini-pet-settings-sec .gps-textarea {
  background: var(--gps-ctrl-bg);
  color: inherit;
  border: 1px solid var(--gps-ctrl-border);
  border-radius: 10px;
  font-size: 12px;
  font-family: inherit;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
#ag-gemini-pet-settings-sec .gps-num,
#ag-gemini-pet-settings-sec .gps-select,
#ag-gemini-pet-settings-sec .gps-input {
  height: 30px;
  padding: 0 10px;
}
#ag-gemini-pet-settings-sec .gps-num {
  width: 58px;
  padding: 0 6px;
  text-align: center;
}
#ag-gemini-pet-settings-sec .gps-num:focus,
#ag-gemini-pet-settings-sec .gps-select:focus,
#ag-gemini-pet-settings-sec .gps-input:focus,
#ag-gemini-pet-settings-sec .gps-textarea:focus {
  border-color: var(--pet-accent);
  box-shadow: 0 0 0 2px var(--pet-accent-soft);
}
#ag-gemini-pet-settings-sec .gps-unit {
  font-size: 11.5px;
  opacity: 0.62;
  align-self: center;
}
#ag-gemini-pet-settings-sec .gps-col {
  display: flex;
  flex-direction: column;
  gap: 7px;
  width: 100%;
}
#ag-gemini-pet-settings-sec .gps-textarea {
  width: 100%;
  min-height: 54px;
  padding: 8px 10px;
  resize: vertical;
  line-height: 1.45;
}
#ag-gemini-pet-settings-sec .gps-inline {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}
#ag-gemini-pet-settings-sec .gps-dual {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  width: 100%;
}
#ag-gemini-pet-settings-sec .gps-dual-cell {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--gps-ctrl-bg);
  border: 1px solid var(--gps-divider);
}
#ag-gemini-pet-settings-sec .gps-subfold {
  width: 100%;
  border-radius: 10px;
  border: 1px solid var(--gps-divider);
  background: var(--gps-ctrl-bg);
  padding: 8px 10px;
}
#ag-gemini-pet-settings-sec .gps-subfold > summary {
  list-style: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 500;
  user-select: none;
}
#ag-gemini-pet-settings-sec .gps-subfold > summary::-webkit-details-marker {
  display: none;
}
#ag-gemini-pet-settings-sec .gps-subfold-body {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 10px;
  padding-top: 8px;
  border-top: 1px solid var(--gps-divider);
}
#ag-gemini-pet-settings-sec .gps-facts {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 4px;
}
#ag-gemini-pet-settings-sec .gps-fact-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--pet-accent-soft);
  border: 1px solid var(--gps-ctrl-border);
}
#ag-gemini-pet-settings-sec .gps-fact-del {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-size: 12px;
  padding: 0 2px;
  opacity: 0.65;
  line-height: 1;
}
#ag-gemini-pet-settings-sec .gps-fact-del:hover {
  opacity: 1;
  color: var(--gps-danger-fg);
}
#ag-gemini-pet-dock .gp-toast {
  pointer-events: auto;
  cursor: pointer;
}
#ag-gemini-pet-dock .gp-chat-pop {
  --pet-accent: #8FA2FF;
  --pet-accent-soft: rgba(143, 162, 255, 0.16);
  --pet-accent-ring: rgba(143, 162, 255, 0.45);
  --pet-accent-fg: #0f172a;
  position: relative;
  width: 296px;
  box-sizing: border-box;
  background: rgba(22, 24, 36, 0.92);
  backdrop-filter: blur(18px) saturate(140%);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  color: #EEF0F8;
  border: 1px solid rgba(255, 255, 255, 0.10);
  border-radius: 16px;
  padding: 12px 14px;
  margin-bottom: 6px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 12px 28px -8px rgba(0, 0, 0, 0.55);
  pointer-events: auto;
  font-family: "Segoe UI Variable", "PingFang SC", "Microsoft YaHei UI", system-ui, sans-serif;
  z-index: 2;
}
#ag-gemini-pet-dock .gp-chat-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
#ag-gemini-pet-dock .gp-chat-title {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}
#ag-gemini-pet-dock .gp-chat-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--pet-accent);
  flex-shrink: 0;
}
#ag-gemini-pet-dock .gp-chat-name {
  font-size: 12px;
  font-weight: 600;
  color: #F2F4FB;
  white-space: nowrap;
}
#ag-gemini-pet-dock .gp-chat-aff {
  font-size: 11px;
  font-weight: 400;
  color: rgba(226, 232, 248, 0.52);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
#ag-gemini-pet-dock .gp-chat-close {
  width: 22px;
  height: 22px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  color: #EEF0F8;
  border-radius: 999px;
  padding: 0;
  font-size: 14px;
  line-height: 1;
  opacity: 0.45;
  cursor: pointer;
  flex-shrink: 0;
  transition: opacity 0.15s ease, background 0.15s ease;
}
#ag-gemini-pet-dock .gp-chat-close:hover {
  opacity: 0.95;
  background: rgba(255, 255, 255, 0.08);
}
#ag-gemini-pet-dock .gp-chat-body {
  max-height: 136px;
  overflow-y: auto;
  font-size: 13px;
  line-height: 1.55;
  color: #EEF0F8;
  margin: 10px 0 12px;
  user-select: text;
  white-space: pre-wrap;
  word-break: break-word;
}
#ag-gemini-pet-dock .gp-cmd {
  display: inline-block;
  font-family: ui-monospace, "Cascadia Code", Consolas, monospace;
  font-size: 11px;
  line-height: 1.3;
  padding: 1px 5px;
  border-radius: 5px;
  background: rgba(255, 255, 255, 0.07);
  color: rgba(226, 232, 248, 0.82);
}
#ag-gemini-pet-dock .gp-chat-form {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 5px 0 11px;
  box-sizing: border-box;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.09);
  transition: border-color 0.16s ease, box-shadow 0.16s ease;
}
#ag-gemini-pet-dock .gp-chat-form:focus-within {
  border-color: var(--pet-accent-ring);
  box-shadow: 0 0 0 2px var(--pet-accent-soft);
}
#ag-gemini-pet-dock .gp-chat-input {
  flex: 1;
  min-width: 0;
  height: 100%;
  background: transparent;
  color: #EEF0F8;
  border: none;
  padding: 0;
  font-size: 12.5px;
  font-family: inherit;
  outline: none;
}
#ag-gemini-pet-dock .gp-chat-input::placeholder {
  color: rgba(226, 232, 248, 0.38);
}
#ag-gemini-pet-dock .gp-chat-send {
  width: 26px;
  height: 26px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border: none;
  background: rgba(255, 255, 255, 0.08);
  color: rgba(226, 232, 248, 0.42);
  border-radius: 8px;
  padding: 0;
  cursor: pointer;
  transition: background 0.16s ease, color 0.16s ease, transform 0.12s ease, opacity 0.15s ease;
}
#ag-gemini-pet-dock .gp-chat-send.is-ready {
  background: var(--pet-accent);
  color: var(--pet-accent-fg);
}
#ag-gemini-pet-dock .gp-chat-send.is-ready:hover {
  transform: translateY(-1px);
  filter: brightness(1.06);
}
#ag-gemini-pet-dock .gp-chat-send:disabled {
  opacity: 0.45;
  cursor: default;
  transform: none;
}
#ag-gemini-pet-dock .gp-stack {
  display: flex;
  flex-direction: column-reverse;
  gap: 5px;
  width: 276px;
  margin-bottom: 5px;
  pointer-events: auto;
  font-family: "Segoe UI", "Microsoft YaHei", system-ui, sans-serif;
}
#ag-gemini-pet-dock .gp-card {
  background: rgba(24, 18, 48, 0.96);
  color: #f8fafc;
  border: 1px solid rgba(148, 163, 184, 0.35);
  border-left-width: 4px;
  border-radius: 10px;
  padding: 5px 8px;
  box-shadow: 0 5px 14px rgba(15, 23, 42, 0.42);
  cursor: pointer;
}
#ag-gemini-pet-dock .gp-card:hover { border-color: #7dd3fc; }
#ag-gemini-pet-dock .gp-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 5px;
  font-size: 10px;
  margin-bottom: 2px;
}
#ag-gemini-pet-dock .gp-card-proj {
  font-weight: 700;
  color: #f1f5f9;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
#ag-gemini-pet-dock .gp-card-meta { display: flex; align-items: center; gap: 4px; flex-shrink: 0; }
#ag-gemini-pet-dock .gp-card-kind {
  font-size: 9.5px;
  font-weight: 700;
  padding: 1px 5px;
  border-radius: 999px;
  background: rgba(251, 191, 36, 0.22);
  color: #fde68a;
}
#ag-gemini-pet-dock .gp-card-kind.plan { background: rgba(56, 189, 248, 0.22); color: #bae6fd; }
#ag-gemini-pet-dock .gp-card-kind.done { background: rgba(52, 211, 153, 0.22); color: #a7f3d0; }
#ag-gemini-pet-dock .gp-card-del {
  border: none;
  background: transparent;
  color: #94a3b8;
  cursor: pointer;
  font-size: 12px;
  padding: 0 2px;
  line-height: 1;
}
#ag-gemini-pet-dock .gp-card-del:hover { color: #fb7185; }
#ag-gemini-pet-dock .gp-card-sum {
  font-size: 10.5px;
  color: #cbd5e1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
#ag-gemini-pet-dock .gp-card-acts { display: flex; gap: 4px; margin-top: 4px; }
#ag-gemini-pet-dock .gp-card-act {
  border: none;
  border-radius: 5px;
  font-size: 10px;
  font-weight: 600;
  padding: 2px 7px;
  cursor: pointer;
}
#ag-gemini-pet-dock .gp-card-act.allow { background: #16a34a; color: #fff; }
#ag-gemini-pet-dock .gp-card-act.reject { background: #dc2626; color: #fff; }
#ag-gemini-pet-dock .gp-stack-more {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 10px;
  color: #fde68a;
  background: rgba(59, 23, 36, 0.94);
  border: 1px solid #fbbf24;
  border-radius: 999px;
  padding: 2px 8px;
}
#ag-gemini-pet-dock .gp-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 7px;
  padding-top: 5px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}
#ag-gemini-pet-dock .gp-chip {
  pointer-events: auto;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
  color: #F3F5FB;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 500;
  padding: 3px 9px;
  cursor: pointer;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
  transition: all 0.16s cubic-bezier(0.2, 0.8, 0.2, 1);
}
#ag-gemini-pet-dock .gp-chip:hover {
  background: var(--pet-accent-soft, rgba(143, 162, 255, 0.18));
  border-color: var(--pet-accent, #8FA2FF);
  color: #FFFFFF;
  transform: translateY(-1px);
}
#ag-gemini-pet-dock .gp-chibi-say {
  position: absolute;
  bottom: 104%;
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
  max-width: 130px;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 10px;
  font-weight: 600;
  color: #fef3c7;
  background: rgba(30, 27, 75, 0.92);
  border: 1px solid rgba(251, 191, 36, 0.6);
  border-radius: 999px;
  padding: 1px 6px;
  pointer-events: none;
  z-index: 8;
}
`;
