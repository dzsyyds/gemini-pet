(()=>{var ft="ag-gemini-pet-composer-css",It=`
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
`;var et="ag-gemini-pet-settings-sec",pa=new Set(["Appearance","\u5916\u89C2","\u5916\u89C0","\u5916\u89B3","General","\u901A\u7528","\u4E00\u822C"]);function zt(){let a=Array.from(document.querySelectorAll('[data-testid="agent-input-box"] .surface-composer-card')).filter(i=>!i.closest('[data-testid="subagent-tab-conversation"]')),n=a.find(i=>i.offsetWidth>0&&i.offsetHeight>0);if(n||a[0])return n||a[0];let r=Array.from(document.querySelectorAll('[data-testid="agent-input-box"]')).filter(i=>!i.closest('[data-testid="subagent-tab-conversation"]'));return r.find(i=>i.offsetWidth>0&&i.offsetHeight>0)||r[0]||null}function Rt(a){return a?a.closest('[data-testid="agent-input-box"]')||a:null}function ot(){return!!document.querySelector('[role="dialog"]')}function Ft(){let a=null;for(let i of document.querySelectorAll('[role="dialog"] h2'))if(pa.has((i.textContent||"").trim())&&(a=i.closest("div.p-6")||i.parentElement?.parentElement,a))break;if(!a)return null;let n=Array.from(a.querySelectorAll("div.space-y-2")).filter(i=>!i.id.startsWith("ag-cs-")&&i.id!==et&&!i.parentElement?.closest("div.space-y-2")),r=n[n.length-1];return{panel:a,mountParent:r?.parentElement||a}}async function Dt(){try{let a=null;return typeof window.agPulseHost?.getMetrics=="function"&&(a=await window.agPulseHost.getMetrics({force:!1}).catch(()=>null)),!a&&typeof window.__agPrismMetricsBridge?.getMetrics=="function"&&(a=await window.__agPrismMetricsBridge.getMetrics({force:!1}).catch(()=>null)),a}catch{return null}}var la=/^(Allow|Approve|Accept|Proceed|允许|同意|批准|继续执行)(\s.*)?$/i,ca=/^(Reject|Deny|Decline|拒绝)(\s.*)?$/i;function da(a){if(!a||a.disabled||a.closest("#ag-gemini-pet-dock")||a.closest('[role="dialog"]')||a.closest(".agy-aux-tab")||a.closest('[data-testid="background-task-row"]'))return!1;let n=a.getBoundingClientRect();return n.width>8&&n.height>8}function Nt(){try{let a=Array.from(document.querySelectorAll("button")).filter(da),n=a.filter(m=>la.test((m.textContent||"").trim())),r=a.filter(m=>ca.test((m.textContent||"").trim())),i=[];for(let m of n){let A=m.parentElement?.parentElement||m.parentElement,g=r.find(y=>A&&A.contains(y));g&&i.push({allowBtn:m,rejectBtn:g})}if(i.length===1)return{found:!0,unique:!0,allowBtn:i[0].allowBtn,rejectBtn:i[0].rejectBtn,allowLabel:(i[0].allowBtn.textContent||"").trim().slice(0,24),rejectLabel:(i[0].rejectBtn.textContent||"").trim().slice(0,24)};if(i.length>1)return{found:!0,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}catch{}return{found:!1,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}function Ot(a){let n=Nt();if(!n.found||!n.unique)return{clicked:!1,reason:n.found?"not_unique":"not_found"};let r=a==="reject"?n.rejectBtn:n.allowBtn;if(!r||r.disabled)return{clicked:!1,reason:"disabled"};try{return r.click(),{clicked:!0}}catch{return{clicked:!1,reason:"click_error"}}}function St(){let a=Nt(),n=0;try{let r=document.querySelectorAll('[data-testid*="approval" i], [aria-label*="Waiting" i], [aria-label*="Approval" i]');for(let i of r)!i.closest("#ag-gemini-pet-dock")&&i.offsetWidth>0&&i.offsetHeight>0&&(n+=1)}catch{}return{hasFocus:typeof document.hasFocus=="function"?document.hasFocus():!0,title:document.title||"",visibleApproval:{found:a.found,unique:a.unique,allowLabel:a.allowLabel,rejectLabel:a.rejectLabel},sidebarPendingCount:n}}function Yt({onHop:a}){let n=document.createElement("div");return n.className="gp-props",n.title="\u50CF\u7D20\u5C0F\u4F19\u4F34 & \u5C0F\u4ED9\u4EBA\u638C\u76C6\u683D \xB7 \u70B9\u4E00\u70B9\u4E00\u8D77\u8E66\u54D2\u55B5",n.innerHTML='<svg class="gp-pix-buddy" viewBox="0 0 18 14" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="11" height="8" fill="#d97757" /><rect x="1" y="6" width="2" height="1" fill="#d97757" /><rect x="2" y="7" width="1" height="1" fill="#d97757" /><rect x="1" y="8" width="2" height="1" fill="#d97757" /><rect x="14" y="7" width="3" height="2" fill="#d97757" /><rect x="6" y="4" width="1" height="3" fill="#18181b" /><rect x="10" y="4" width="1" height="3" fill="#18181b" /><rect x="4" y="10" width="1" height="4" fill="#d97757" /><rect x="6" y="10" width="1" height="4" fill="#d97757" /><rect x="10" y="10" width="1" height="4" fill="#d97757" /><rect x="12" y="10" width="1" height="4" fill="#d97757" /></svg><div class="gp-pix-catwrap"><svg class="gp-pix-cat" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="1" width="1" height="2" fill="#9b7ede" /><rect x="3" y="2" width="1" height="1" fill="#9b7ede" /><rect x="11" y="1" width="1" height="2" fill="#9b7ede" /><rect x="10" y="2" width="1" height="1" fill="#9b7ede" /><rect x="2" y="3" width="10" height="8" fill="#9b7ede" /><rect x="4" y="5" width="1" height="3" fill="#18181b" /><rect x="9" y="5" width="1" height="3" fill="#18181b" /><rect x="12" y="9" width="2" height="1" fill="#8b5cf6" /><rect x="13" y="4" width="1" height="5" fill="#8b5cf6" /><rect x="3" y="11" width="1" height="4" fill="#9b7ede" /><rect x="5" y="11" width="1" height="4" fill="#9b7ede" /><rect x="8" y="11" width="1" height="4" fill="#9b7ede" /><rect x="10" y="11" width="1" height="4" fill="#9b7ede" /></svg><svg class="gp-pix-cactus" viewBox="0 0 10 12" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="2" height="6" fill="#4ade80" /><rect x="5" y="3" width="1" height="5" fill="#86efac" /><rect x="1" y="4" width="1" height="3" fill="#4ade80" /><rect x="2" y="6" width="1" height="1" fill="#4ade80" /><rect x="7" y="5" width="1" height="2" fill="#22c55e" /><rect x="6" y="6" width="1" height="1" fill="#22c55e" /><rect x="1" y="8" width="8" height="1" fill="#a16207" /><rect x="2" y="9" width="6" height="2" fill="#854d0e" /><rect x="3" y="11" width="4" height="1" fill="#713f12" /></svg></div>',n.addEventListener("click",r=>{r.stopPropagation(),n.classList.remove("gp-props-hop"),n.offsetWidth,n.classList.add("gp-props-hop"),setTimeout(()=>n.classList.remove("gp-props-hop"),520),typeof a=="function"&&a()}),n}var jt=["\u55B5\uFF01\uFF1F\u5E72\u561B\u7A81\u7136\u6233\u6211\u5440\uFF5E","\uFF08\u8033\u6735\u6296\u4E86\u6296\uFF09\u5728\u5F85\u547D\u5462\u55B5\u2726","\u8981\u6478\u5934\u8BF7\u53CC\u51FB\uFF0C\u8981\u6362\u5730\u65B9\u5C31\u62CE\u8D77\u6211\u62D6\u8D70\u55B5\uFF5E","\u266A \u5C3E\u5DF4\u501F\u4F60\u634F\u4E00\u79D2\uFF0C\u4E0D\u8BB8\u62FD\u592A\u7528\u529B\uFF01","\u4E3B\u4EBA\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8BB0\u5F97\u591A\u559D\u6C34\u55B5\u{1F4A7}"];function Ht({dock:a,mainEl:n,mainImgEl:r,shadowEl:i,rigEl:m,rigTailEl:A,rigLegLEl:g,rigLegREl:y,rigBodyEl:v,toastEl:Q,toastTxtEl:Z,fxEl:Y,sprites:L,getState:J,isAlive:ie,getCustomRight:F,setCustomRight:He,getCustomLift:qe,setCustomLift:E,getManualPose:ee,setManualPose:ve,getFlipLeft:s,setFlipLeft:k,setWalkingDir:x,getCurrentAnchor:z,setLastActivityAt:Ge,getLastMainFile:Xe,setLastMainFile:xe,getQuotaInfo:_e,render:Ve,setTempReaction:D,triggerHeadpat:ue,onLandBounce:Qe,onSound:pe,onInteraction:W,onAmbientPoke:Be}){let de=!1,ne=!1,Pe=0,Ke=0,we=54,Ie=0,p=0,R=0,oe=0,ke=0,Ne=0,ge=0,B=0,le="",Se=440,Oe=0,I=0,M=null,w=null,N=0,Me="";function ze(){let l=J()?.settings?.skin;return l&&l!=="default"?l:"default"}function P(l){let c=ze();return c!=="default"&&L["skins/"+c+"/"+l]||L[l]||L["idle.webp"]||""}function U(l){let c=ze();!l&&c===Me||(Me=c,le="",A.src=P("rig-tail.webp"),g.src=P("rig-leg-l.webp"),y.src=P("rig-leg-r.webp"),v.src=P("rig-body.webp"))}U(!0);function We(l){if(B>=9)return{key:"redhot",file:"redhot.webp",toast:"\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",fx:"\u{1F4A2}",useRig:!1};if(B>=5)return{key:"dizzy",file:"dizzy.webp",toast:"\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",fx:"\u{1F4AB}",useRig:!1};if(l-oe<220)return{key:"surprised",file:"surprised.webp",toast:"\u55B5\uFF01\uFF1F\u7A81\u7136\u88AB\u4E3B\u4EBA\u62CE\u8D77\u6765\u4E86\uFF01",fx:"\u2757",useRig:!1};let c=(l-oe-220)%1050>560;return{key:c?"rig-squint":"rig-open",file:c?"rig-body-squint.webp":"rig-body.webp",toast:c?"\u545C\u54C7\u54C7\u5FEB\u653E\u624B\u561B\uFF1E\uFE4F\uFF1C\uFF08\u5C0F\u811A\u4E71\u8E6C\u4E2D\uFF09":"\u88AB\u4E3B\u4EBA\u63D0\u6E9C\u8D77\u6765\u5566\u55B5\uFF01\u5FEB\u653E\u6211\u56DE\u53BB\uFF5E\u{1F4A6}",fx:c?"\u{1F4A2}":"\u{1F4A6}",useRig:!0}}function Re(){if(Oe=0,!de||!ne)return;U(!1);let l=Date.now(),c=We(l),u=ze(),O=!!P("rig-body.webp");a.style.transform="translate3d("+p.toFixed(1)+"px,"+R.toFixed(1)+"px,0)",n.style.transform="rotate("+ge.toFixed(1)+"deg) scale(1.05)",c.useRig&&O?(r.style.display!=="none"&&(r.style.display="none"),m.style.display!==""&&(m.style.display=""),r.style.transform=""):(m.style.display!=="none"&&(m.style.display="none"),r.style.display!==""&&(r.style.display=""),r.style.transform=s()?"scaleX(-1)":"");let j=u+":"+c.key;if(j!==le){le=j;let C=P(c.file);c.useRig&&C?v.src=C:C&&(xe(u+":"+c.file),r.src=C),Q.style.display="",Q.setAttribute("data-mood",c.key==="redhot"||c.key==="dizzy"?"warn":c.useRig?"praise":"soft"),Z.textContent=c.toast,c.fx?(Y.style.display="",Y.textContent=c.fx):Y.style.display="none"}}let tt=l=>{l.button===0&&(l.preventDefault(),l.stopPropagation(),M&&(clearTimeout(M),M=null),a.style.transition="",a.style.transform="",de=!0,ne=!1,Pe=l.clientX,Ke=l.clientY,p=0,R=0,ke=l.clientX,Ne=0,ge=0,B=0,we=F(),Ie=qe(),Se=Math.max(20,(z()?.clientWidth||520)-84),oe=Date.now(),Ge(oe),x(0))},Je=l=>{if(!de)return;let c=l.clientX-Pe,u=l.clientY-Ke;if(!ne&&Math.hypot(c,u)>4){ne=!0,a.classList.add("gp-no-trans"),le="",n.className="gp-main gp-dragged",i.style.display="none";try{pe?.("BOING")}catch{}try{W?.("drag")}catch{}I||(I=setInterval(()=>{if(!ie()||!de||!ne){clearInterval(I),I=0;return}Re()},65))}if(!ne)return;let O=Math.max(4,Math.min(Se,we-c)),j=Math.max(-16,Math.min(260,Ie-u));p=we-O,R=-(j-Ie);let C=l.clientX-ke;ke=l.clientX,Math.abs(C)>7&&Math.abs(Ne)>7&&C>0!=Ne>0?B=Math.min(14,B+2):Math.abs(C)<2&&(B=Math.max(0,B-.15)),Math.abs(C)>2&&(Ne=C,k(C<-3)),ge=Math.max(-24,Math.min(24,-C*.85)),Re()},fe=()=>{if(!de)return;Oe&&(cancelAnimationFrame(Oe),Oe=0),I&&(clearInterval(I),I=0);let l=ne,c=Math.max(20,(z()?.clientWidth||520)-84),u=Math.max(4,Math.min(c,we-p)),O=Math.max(-16,Math.min(260,Ie-R));if(de=!1,ne=!1,le="",ge=0,!l){a.classList.remove("gp-no-trans"),w&&clearTimeout(w),w=setTimeout(()=>{w=null;let j=J();if(j?.chatOnline&&j?.settings?.ambientAiEnabled!==!1&&typeof Be=="function"){D("thinking","\u55EF\uFF1F\u4E3B\u4EBA\u627E\u6211\u5440\u2026",6500,"\u{1F4AD}");try{pe?.("CHIME")}catch{}try{W?.("poke")}catch{}try{Be("poke")}catch{}return}let C=_e(),Fe=N%5;if(N++,Fe===0)D("drink","\u5428\u5428\u5428\uFF5E\u51B0\u5976\u8336\u5145\u80FD\u55B5\u{1F4A7}",3200,"\u{1F4A7}");else if(Fe===1)D("stretch","\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726");else if(Fe===2&&(C||j?.main?.turnTokenReport)){let t=j?.main?.turnTokenReport?j.main.turnTokenReport+(C?" | "+C.summaryText:""):"\u{1F50B} "+C.summaryText;D(C?.isLow?"tired":"happy",t,4e3,"\u{1F4CA}")}else if(Fe===3)D("puffed","\u54FC\uFF01\u522B\u8001\u6233\u4EBA\u5BB6\u8138\u988A\u561B\u8981\u9F13\u5305\u4E86\u55B5(\uFF61\u2022\u02C7\u2038\u02C7\u2022\uFF61)",2800,"\u{1F4A2}");else{let t=jt[Math.floor(Math.random()*jt.length)];D("surprised",t,2400,"\u2726")}try{pe?.("CHIME")}catch{}try{W?.("poke")}catch{}},230);return}if(He(u),E(0),p=0,R=0,B>=8){try{pe?.("ANGRY")}catch{}try{W?.("shake_redhot")}catch{}D("redhot","\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u5FEB\u53CC\u51FB\u6478\u5934\u624D\u6D88\u6C14\u55B5\uFF01\uFF01",6e3,"\u{1F4A2}")}else if(B>=5){try{pe?.("ANGRY")}catch{}try{W?.("shake_dizzy")}catch{}D("dizzy","\u6655\u4E4E\u4E4E\u7684\u2026\u53CC\u51FB\u6478\u5934\u5E2E\u6211\u9192\u9192\u795E\u55B5 >_<",4800,"\u{1F4AB}")}else Ve(!0);if(O!==0){let j=Math.round(Math.min(480,Math.max(180,140+Math.abs(O)*1.4)));a.classList.add("gp-no-trans"),a.style.transform="translate3d(0px,"+(-O).toFixed(1)+"px,0)",a.offsetHeight,a.classList.remove("gp-no-trans"),a.style.transition="transform "+j+"ms cubic-bezier(0.36, 0, 0.88, 0.44)",a.style.transform="translate3d(0px,0px,0)",M&&clearTimeout(M),M=setTimeout(()=>{M=null,a.style.transition="",a.style.transform="",Qe(480)},j)}else a.classList.remove("gp-no-trans"),a.style.transform="",Qe(420)};return n.addEventListener("mousedown",tt),n.addEventListener("contextmenu",l=>{l.preventDefault(),l.stopPropagation();let c=ee()==="loaf"?"":"loaf";ve(c),E(0),Ge(Date.now());try{W?.(c==="loaf"?"loaf":"stand")}catch{}D(c==="loaf"?"loaf":"happy",c==="loaf"?"\u8DB4\u5728\u8F93\u5165\u6846\u8FB9\u4E0A\u6B47\u4F1A\u513F\u55B5\uFF5E":"\u7AD9\u8D77\u6765\u4F38\u5C55\u4E00\u4E0B\u55B5\u2726",1800,"\u2726")}),n.addEventListener("dblclick",l=>{l.stopPropagation(),w&&(clearTimeout(w),w=null),ue()}),window.addEventListener("mousemove",Je),window.addEventListener("mouseup",fe),window.addEventListener("blur",fe),{getActiveSkin:ze,resolveSprite:P,syncRigSkin:U,isDragging:()=>de,isDragMoved:()=>ne,getDragTiltDeg:()=>ge,getShakeScore:()=>B,setShakeScore:l=>{B=l},cleanup(){try{I&&clearInterval(I)}catch{}try{w&&clearTimeout(w)}catch{}try{M&&clearTimeout(M)}catch{}try{window.removeEventListener("mousemove",Je)}catch{}try{window.removeEventListener("mouseup",fe)}catch{}try{window.removeEventListener("blur",fe)}catch{}}}}var Gt={default:{accent:"#8FA2FF",soft:"rgba(143, 162, 255, 0.18)",fg:"#0f172a"},sakura:{accent:"#FF9EBB",soft:"rgba(255, 158, 187, 0.20)",fg:"#1f1020"},cyber:{accent:"#5EEAD4",soft:"rgba(94, 234, 212, 0.18)",fg:"#06201e"},moonlight:{accent:"#E8C987",soft:"rgba(232, 201, 135, 0.20)",fg:"#1e1608"}};function se(a){return String(a||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Kt(a){return Gt[a]||Gt.default}function ga(a){try{let n=[a,a?.parentElement,document.body,document.documentElement];for(let r of n){if(!r)continue;let i=getComputedStyle(r).backgroundColor,m=i&&i.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([0-9.]+))?\)/i);if(!m||(m[4]===void 0?1:Number(m[4]))<.2)continue;return .299*Number(m[1])+.587*Number(m[2])+.114*Number(m[3])>145}}catch{}return!1}function Te(a,n,r){return'<button type="button" class="gps-toggle" role="switch" aria-checked="'+(n?"true":"false")+'" aria-label="'+se(r)+'" '+a+'="1"></button>'}function Wt({getState:a,sendCmd:n,getQuotaThreshold:r,getQuotaInfo:i,reEvaluateQuota:m,getManualPose:A,setManualPose:g,resetPetPosition:y,render:v}){let Q="",Z=!1,Y="",L=null,J=new Map;function ie(E,ee,ve){let s=ga(ee);E.setAttribute("data-gps-theme",s?"light":"dark");let k=Kt(ve);E.style.setProperty("--pet-accent",k.accent),E.style.setProperty("--pet-accent-soft",k.soft),E.style.setProperty("--pet-accent-fg",k.fg)}function F(E,ee){Y=ee;let ve=E.querySelector('[data-gps-saved="'+ee+'"]');ve&&ve.classList.add("show"),L&&clearTimeout(L),L=setTimeout(()=>{Y="";let s=document.getElementById(et)?.querySelector('[data-gps-saved="'+ee+'"]');s&&s.classList.remove("show")},1200)}function He(E,ee,ve){E&&E.addEventListener("click",s=>{if(s.stopPropagation(),E.dataset.armed==="1"){E.dataset.armed="";let x=J.get(E);x&&clearTimeout(x),J.delete(E),E.textContent=ee,ve();return}E.dataset.armed="1",E.textContent="\u518D\u70B9\u786E\u8BA4";let k=setTimeout(()=>{E.dataset.armed="",E.textContent=ee,J.delete(E)},2600);J.set(E,k)})}function qe(){let E=Ft();if(!E)return!1;let{panel:ee,mountParent:ve}=E,s=document.getElementById(et);if(s&&!ee.contains(s)){try{s.remove()}catch{}s=null}s||(s=document.createElement("div"),s.id=et,s.className="space-y-2",s.setAttribute("data-ag-no-i18n",""),s.setAttribute("data-ag-owned","1"),s.setAttribute("data-prism-ignore","1"),ve.appendChild(s),Q="");let k=a(),x=k?.settings||{},z=x.skin||"default";ie(s,ee,z);let Ge=document.activeElement;if(Ge&&s.contains(Ge)&&/^(INPUT|TEXTAREA|SELECT)$/i.test(Ge.tagName))return!0;let Xe=k?.stats||{},xe=k?.energy||{},_e=k?.memory||{},Ve=Array.isArray(_e.facts)?_e.facts:[],D=k?.affinity||{},ue=x.chatProvider||{},Qe=Array.isArray(k?.tonePresets)&&k.tonePresets.length?k.tonePresets:[{id:"catgirl",label:"\u539F\u7248\u732B\u5A18"},{id:"roast_dev",label:"\u6BD2\u820C\u5F00\u53D1\u642D\u5B50"},{id:"gentle_senpai",label:"\u6E29\u67D4\u5B66\u59D0"},{id:"tsundere",label:"\u50B2\u5A07\u732B\u5A18"},{id:"genki",label:"\u5143\u6C14\u5C11\u5973"},{id:"concise",label:"\u7B80\u6D01\u52A9\u624B"}],pe=x.tonePreset||"catgirl",W=x.customPrompt||"",Be=x.bubbleActivity||"normal",de=x.soundEnabled!==!1,ne=x.crossSessionAlert!==!1,Pe=x.bgPlanAlert||"approval_and_plan",Ke=x.alertSound!==!1,we=Number(x.approvalRemindSec??120),Ie=x.ambientAiEnabled!==!1,p=x.ambientCooldown||"normal",R=Number(x.ambientDailyCap??80),oe=x.sceneAwareness!==!1,ke=x.subagentDialogue!==!1,Ne=k?.ambientStats||{},ge=Number(Ne.todayCalls||0),B=ue.protocol==="openai"?"openai":"gemini",le=r(),Se=x.tokenReport!==!1,Oe=x.desktopAttach!==!1,I=x.typingSync!==!1,M=Number(x.pomodoroMin??45),w=x.pixelProps!==!1,N=i(),Me=x.displayMode||"both",ze=x.praiseMode!==!1,P=x.quotaAlert!==!1,U=Number(k?.totalPendingCount||0),We=Array.isArray(k?.availableSkins)&&k.availableSkins.length?k.availableSkins:[{id:"default",name:"\u661F\u5149\u539F\u7248"},{id:"sakura",name:"\u6A31\u82B1\u7C89\u604B"},{id:"cyber",name:"\u8D5B\u535A\u51B0\u84DD"},{id:"moonlight",name:"\u6708\u5149\u94F6\u767D"}],Re=JSON.stringify({dm:Me,pm:ze,qa:P,tr:Se,at:Oe,ts:I,pmo:M,sk:z,skins:We.map(t=>t.id+":"+t.name),pp:w,qth:le,qt:N?.summaryText||"",dr:!!x.desktopRunning,mp:A()||"",td:Xe.turnsDone||0,wm:xe.workMinutes||0,hp:Xe.headpats||0,tp:pe,cp:W,ba:Be,snd:de,pr:B,bu:ue.baseUrl||"",md:ue.model||"",ak:!!ue.apiKeyConfigured,af:D.label||"",fc:Ve.map(t=>t.id+":"+t.text),co:!!k?.chatOnline,cs:ne,bp:Pe,as:Ke,rs:we,am:Ie,ac:p,ap:R,atd:ge,sc:oe,sd:ke,pc:U});if(Re===Q&&s.childElementCount>0)return!0;Q=Re;let tt=We.map(t=>{let d=Kt(t.id).accent;return'<button type="button" class="gps-skin-card '+(z===t.id?"active":"")+'" data-gps-skin="'+se(t.id)+'" title="'+se(t.description||t.name)+'"><span class="gps-skin-swatch" style="background:'+se(d)+'"></span><span>'+se(t.name||t.id)+"</span></button>"}).join(""),Je=Qe.map(t=>'<button type="button" class="gps-btn '+(t.id===pe?"active":"")+'" data-gps-tone-btn="'+se(t.id)+'" title="'+se(t.desc||t.label)+'">'+se(t.label)+"</button>").join(""),fe=Ve.length?Ve.map(t=>'<span class="gps-fact-chip">'+se(t.text||t)+'<button type="button" class="gps-fact-del" data-gps-del-fact="'+se(t.id||"")+'" title="\u5FD8\u6389\u8FD9\u6761\u8BB0\u5FC6">\xD7</button></span>').join(""):'<span class="gps-desc">\u6682\u65E0\u957F\u671F\u8BB0\u5FC6\uFF0C\u804A\u5929\u6216\u65E5\u5E38\u966A\u4F34\u4E2D\u4F1A\u81EA\u52A8\u8BB0\u4F4F\u4E2A\u4EBA\u4E60\u60EF</span>',l=Me==="both"?"\u53CC\u5F00\u8FD0\u884C":Me==="desktop"?"\u4EC5\u684C\u9762":"\u4EC5\u5185\u7F6E",c=x.desktopRunning?"\u684C\u9762\u5728\u7EBF":l;s.innerHTML='<div class="gps-banner"><div class="gps-banner-title"><span class="gps-dot"></span><span>Gemini \u5A18\u684C\u5BA0</span></div><div class="gps-meta">\u4ECA\u65E5 '+(Xe.turnsDone||0)+" \u8F6E \xB7 \u4E13\u6CE8 "+(xe.workMinutes||0)+"m \xB7 \u6478\u5934 "+(Xe.headpats||0)+(D.label?" \xB7 "+se(D.label):"")+(N?" \xB7 "+se(N.summaryText):"")+'</div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u5916\u89C2\u4E0E\u4F34\u4FA3\u5F62\u8C61</span></div><div class="gps-card-right"><span class="gps-saved '+(Y==="appearance"?"show":"")+'" data-gps-saved="appearance">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill is-accent">'+se(c)+'</span></div></div><div class="gps-row"><div class="gps-col"><div><div class="gps-label">\u89D2\u8272\u6362\u88C5\u76AE\u80A4</div><div class="gps-desc">\u5207\u6362\u76AE\u80A4\u5B9E\u65F6\u540C\u6B65\u4E3B\u9898\u70B9\u7F00\u8272\uFF0C\u652F\u6301\u70ED\u63D2\u62D4 skins \u76EE\u5F55</div></div><div class="gps-skin-grid">'+tt+'</div></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u663E\u793A\u6A21\u5F0F</div><div class="gps-desc">\u9009\u62E9\u8F93\u5165\u6846\u8FB9\u6CBF\u5185\u7F6E\u3001Windows \u684C\u9762\u60AC\u6D6E\u5BA0\u6216\u53CC\u5F00</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(Me==="in_app"?"active":"")+'" data-gps-mode="in_app">\u4EC5\u5185\u7F6E</button><button type="button" class="gps-btn '+(Me==="desktop"?"active":"")+'" data-gps-mode="desktop">\u4EC5\u684C\u9762</button><button type="button" class="gps-btn '+(Me==="both"?"active":"")+'" data-gps-mode="both">\u53CC\u5F00</button></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u8F93\u5165\u6846\u5C0F\u5BA0\u59FF\u6001</div><div class="gps-desc">\u652F\u6301\u6309\u4F4F\u62D6\u62FD\u3001\u53F3\u952E\u5207\u6362\u8DB4\u7740\u4E0E\u53CC\u51FB\u6478\u5934</div></div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(A()===""?"active":"")+'" data-gps-pose="stand">\u7AD9\u7ACB</button><button type="button" class="gps-btn '+(A()==="loaf"?"active":"")+'" data-gps-pose="loaf">\u6258\u816E\u8DB4\u7740</button></div><button type="button" class="gps-ghost-btn" data-gps-reset="1">\u5F52\u4F4D</button></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u50CF\u7D20\u5C0F\u4F19\u4F34\u6302\u4EF6</div><div class="gps-desc">\u5728\u8F93\u5165\u6846\u4E0A\u6CBF\u663E\u793A\u50CF\u7D20\u5C0F\u732B\u3001\u6A59\u8272\u5C0F\u602A\u4E0E\u4ED9\u4EBA\u638C\u5C0F\u76C6\u683D</div></div>'+Te("data-gps-props-toggle",w,"\u50CF\u7D20\u5C0F\u4F19\u4F34\u6302\u4EF6")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u684C\u9762\u78C1\u5438\u4E0E\u6572\u7801\u540C\u6B65</div><div class="gps-desc">\u684C\u9762\u5BA0\u81EA\u52A8\u8D34\u5408\u6D3B\u8DC3\u7A97\u53E3\u4E0A\u6CBF\u5E76\u968F\u6253\u5B57\u8282\u594F\u6446\u52A8</div></div><div class="gps-toggle-pair"><span class="gps-toggle-item"><span>\u78C1\u5438</span>'+Te("data-gps-attach-toggle",Oe,"\u684C\u9762\u7A97\u53E3\u78C1\u5438")+'</span><span class="gps-toggle-item"><span>\u6572\u7801</span>'+Te("data-gps-typing-toggle",I,"\u6572\u7801\u8282\u594F\u540C\u6B65")+'</span></div></div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u96F6\u8F93\u5165\u4F34\u968F\u5F0F AI \u4E0E\u4EBA\u8BBE</span></div><div class="gps-card-right"><span class="gps-saved '+(Y==="ai"?"show":"")+'" data-gps-saved="ai">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill '+(k?.chatOnline?"is-accent":"")+'">'+(k?.chatOnline?"\u5DF2\u5C31\u7EEA \xB7 "+ge+"/"+(R===0?"\u221E":R):"\u79BB\u7EBF\u6A21\u5F0F")+'</span></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u96F6\u8F93\u5165\u4F34\u968F\u5F0F\u771F AI</div><div class="gps-desc">\u70B9\u51FB\u684C\u5BA0\u3001\u62A5\u9519\u8FDE\u51FB\u6216\u957F\u4EFB\u52A1\u6536\u5DE5\u65F6\u4E3B\u52A8\u81EA\u7136\u642D\u8BDD\uFF0C\u9644\u4E00\u952E\u63A5\u832C\u80F6\u56CA</div></div>'+Te("data-gps-amb-toggle",Ie,"\u96F6\u8F93\u5165\u4F34\u968F\u5F0F\u771F AI")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u6C14\u6CE1\u6D3B\u8DC3\u5EA6</div><div class="gps-desc">\u63A7\u5236\u65E5\u5E38\u96F6\u6D88\u8017\u672C\u5730\u5192\u6CE1\u95F2\u804A\u9891\u7387</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(Be==="quiet"?"active":"")+'" data-gps-activity="quiet">\u5B89\u9759</button><button type="button" class="gps-btn '+(Be==="normal"?"active":"")+'" data-gps-activity="normal">\u9002\u4E2D</button><button type="button" class="gps-btn '+(Be==="lively"?"active":"")+'" data-gps-activity="lively">\u6D3B\u6CFC</button></div></div><div class="gps-row"><div class="gps-col"><div><div class="gps-label">\u4EBA\u8BBE\u8BED\u6C14\u9884\u8BBE</div><div class="gps-desc">\u5207\u6362\u5BF9\u8BDD\u4E0E\u4F34\u968F\u65C1\u767D\u7684\u53E3\u543B\u98CE\u683C</div></div><div class="gps-seg gps-tone-grid">'+Je+'</div></div></div><div class="gps-row"><div class="gps-dual"><div class="gps-dual-cell"><div><div class="gps-label">\u4E3B\u52A8\u51B7\u5374</div><div class="gps-desc">\u62D0\u70B9\u6700\u5C0F\u95F4\u9694</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(p==="quiet"?"active":"")+'" data-gps-ambcd="quiet">6m</button><button type="button" class="gps-btn '+(p==="normal"?"active":"")+'" data-gps-ambcd="normal">3m</button><button type="button" class="gps-btn '+(p==="lively"?"active":"")+'" data-gps-ambcd="lively">1.5m</button></div></div><div class="gps-dual-cell"><div><div class="gps-label">\u6BCF\u65E5\u4E0A\u9650</div><div class="gps-desc">0 \u4E3A\u4E0D\u9650\u6B21</div></div><div class="gps-inline"><input type="number" class="gps-num" min="0" max="500" value="'+R+'" data-gps-ambcap-input="1" title="\u6BCF\u65E5\u4E3B\u52A8 AI \u8C03\u7528\u4E0A\u9650 (0=\u4E0D\u9650)" /><span class="gps-unit">\u6B21/\u5929</span></div></div></div></div><div class="gps-row"><div class="gps-col"><div class="gps-inline" style="justify-content:space-between"><div><div class="gps-label">\u81EA\u5B9A\u4E49\u4EBA\u8BBE\u8865\u5145</div><div class="gps-desc">\u8FFD\u52A0\u79F0\u547C\u6216\u504F\u597D\uFF08\u6700\u591A 600 \u5B57\uFF0C\u81EA\u52A8\u53BB AI \u5BA2\u670D\u8154\uFF09</div></div><button type="button" class="gps-ghost-btn is-primary" data-gps-save-prompt="1">\u4FDD\u5B58\u4EBA\u8BBE</button></div><textarea class="gps-textarea" data-gps-prompt="1" placeholder="\u4F8B\u5982\uFF1A\u53EB\u6211\u963F\u54F2\uFF0C\u6211\u662F\u5168\u6808\u5DE5\u7A0B\u5E08\uFF0C\u559C\u6B22\u7B80\u77ED\u5410\u69FD\u98CE\u683C...">'+se(W)+'</textarea></div></div><div class="gps-row"><details class="gps-subfold" data-gps-model-fold="1"'+(Z?" open":"")+"><summary><span>\u6A21\u578B\u4E0E API Key \u914D\u7F6E\uFF08"+se(B==="openai"?"OpenAI / Ollama":"Gemini")+" \xB7 "+se(ue.model||"gemini-flash-lite-latest")+'\uFF09</span><span class="gps-desc" style="margin:0">'+(ue.apiKeyConfigured?"Key \u5DF2\u5B89\u5168\u914D\u7F6E":"\u5C55\u5F00\u914D\u7F6E")+'</span></summary><div class="gps-subfold-body"><div class="gps-inline" style="justify-content:space-between"><span class="gps-desc" style="margin:0">\u652F\u6301 Gemini \u5B98\u65B9\u6D41\u5F0F\u63A5\u53E3\uFF08\u81EA\u52A8\u8D70\u7CFB\u7EDF\u4EE3\u7406\uFF09\u6216 OpenAI / \u672C\u5730 Ollama</span><div class="gps-seg"><button type="button" class="gps-btn '+(B==="gemini"?"active":"")+'" data-gps-proto="gemini">Gemini</button><button type="button" class="gps-btn '+(B==="openai"?"active":"")+'" data-gps-proto="openai">OpenAI / Ollama</button></div></div><div class="gps-inline"><input class="gps-input" style="flex:1;min-width:140px" data-gps-baseurl="1" placeholder="'+(B==="openai"?"Base URL (\u5982 http://127.0.0.1:11434/v1)":"\u5B98\u65B9\u9ED8\u8BA4\u7559\u7A7A")+'" value="'+se(ue.baseUrl||"")+'" /><input class="gps-input" style="width:155px" data-gps-model="1" placeholder="Model \u540D\u79F0" value="'+se(ue.model||"gemini-flash-lite-latest")+'" /><input class="gps-input" type="password" style="width:150px" data-gps-apikey="1" placeholder="'+(ue.apiKeyConfigured?"\u5DF2\u914D\u7F6E Key (\u7559\u7A7A\u4FDD\u7559)":"API Key / \u7559\u7A7A\u7528\u73AF\u5883\u53D8\u91CF")+'" value="" /><button type="button" class="gps-ghost-btn is-primary" data-gps-save-provider="1">\u5E94\u7528</button><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-key="1">\u6E05 Key</button></div></div></details></div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u8DE8\u5BF9\u8BDD\u4E0E\u5BA1\u6279\u63D0\u9192</span></div><div class="gps-card-right"><span class="gps-saved '+(Y==="approval"?"show":"")+'" data-gps-saved="approval">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill">'+(U>0?"\u5F85\u5904\u7406 "+U:"\u5DF2\u6302\u8F7D\u5728\u7EBF")+'</span></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u8DE8\u5BF9\u8BDD / \u591A\u7A97\u53E3\u5F85\u786E\u8BA4\u63D0\u9192</div><div class="gps-desc">\u540E\u53F0\u7A97\u53E3\u6216\u6807\u7B7E\u9875\u5361\u5728 Allow/Reject \u65F6\u5728\u684C\u5BA0\u9876\u90E8\u5806\u53E0\u5361\u7247\u63D0\u793A</div></div>'+Te("data-gps-cross-toggle",ne,"\u8DE8\u5BF9\u8BDD\u5F85\u786E\u8BA4\u63D0\u9192")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u540E\u53F0\u65B9\u6848\u4E0E\u5B8C\u6210\u63D0\u9192\u7B56\u7565</div><div class="gps-desc">\u63A7\u5236\u5BA1\u6279\u4E4B\u5916\u662F\u5426\u540C\u65F6\u63D0\u9192\u65B9\u6848\u5F85\u62CD\u677F\u4E0E\u540E\u53F0\u8F6E\u6B21\u5B8C\u7ED3</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(Pe==="approval_only"?"active":"")+'" data-gps-bgplan="approval_only">\u4EC5\u5BA1\u6279</button><button type="button" class="gps-btn '+(Pe==="approval_and_plan"?"active":"")+'" data-gps-bgplan="approval_and_plan">\u5BA1\u6279+\u65B9\u6848</button><button type="button" class="gps-btn '+(Pe==="all"?"active":"")+'" data-gps-bgplan="all">\u5168\u5F00</button></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u5BA1\u6279\u4E8C\u6B21\u8F7B\u50AC\u95F4\u9694</div><div class="gps-desc">\u957F\u65F6\u95F4\u672A\u5BA1\u6279\u65F6\u518D\u6B21\u8F7B\u63D0\u793A\u7684\u95F4\u9694</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(we===0?"active":"")+'" data-gps-remind="0">\u4E0D\u91CD\u50AC</button><button type="button" class="gps-btn '+(we===60?"active":"")+'" data-gps-remind="60">60s</button><button type="button" class="gps-btn '+(we===120?"active":"")+'" data-gps-remind="120">120s</button><button type="button" class="gps-btn '+(we===300?"active":"")+'" data-gps-remind="300">300s</button></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u5B50\u4EE3\u7406\u5938\u5938\u4E0E\u53CC\u7C27\u6F14\u51FA</div><div class="gps-desc">\u5B50\u4EE3\u7406\u5B8C\u6210\u4EA4\u63A5\u65F6\u6478\u5934\u5938\u5956\u5E76\u5728\u5C0F\u5206\u8EAB\u5934\u9876\u6F14\u51FA\u77ED\u5BF9\u767D</div></div><div class="gps-toggle-pair"><span class="gps-toggle-item"><span>\u5938\u5938</span>'+Te("data-gps-praise-toggle",ze,"\u5B50\u4EE3\u7406\u5938\u5938")+'</span><span class="gps-toggle-item"><span>\u53CC\u7C27</span>'+Te("data-gps-subdlg-toggle",ke,"\u591A\u5206\u8EAB\u53CC\u7C27")+'</span></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u6BCF\u6B21\u8FD0\u884C\u6C47\u62A5 Token</div><div class="gps-desc">\u6BCF\u8F6E\u6267\u884C\u7ED3\u675F\u65F6\u5C55\u793A\u65B0\u8F93\u5165/\u8F93\u51FA/\u7F13\u5B58\u547D\u4E2D\u6D88\u8017\u7EDF\u8BA1</div></div>'+Te("data-gps-tok-toggle",Se,"\u6C47\u62A5 Token")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u4F4E\u989D\u5EA6\u9884\u8B66</div><div class="gps-desc">'+(P?"\u6A21\u578B 5h \u6216\u5468\u989D\u5EA6\u4F4E\u4E8E "+le+"% \u65F6\u63D0\u9192":"\u5DF2\u5173\u95ED\u4F4E\u989D\u5EA6\u63D0\u9192")+'</div></div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(P&&le===5?"active":"")+'" data-gps-qth="5">5%</button><button type="button" class="gps-btn '+(P&&le===10?"active":"")+'" data-gps-qth="10">10%</button><button type="button" class="gps-btn '+(P&&le===20?"active":"")+'" data-gps-qth="20">20%</button><button type="button" class="gps-btn '+(P&&le===30?"active":"")+'" data-gps-qth="30">30%</button></div><input type="number" class="gps-num" min="1" max="50" value="'+le+'" title="\u81EA\u5B9A\u4E49\u9608\u503C (1-50%)" data-gps-qinput="1" />'+Te("data-gps-quota-toggle",P,"\u4F4E\u989D\u5EA6\u9884\u8B66")+'</div></div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u58F0\u97F3\u4E0E\u9632\u6253\u6270\u504F\u597D</span></div><div class="gps-card-right"><span class="gps-saved '+(Y==="sound"?"show":"")+'" data-gps-saved="sound">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill">'+(de?"\u97F3\u6548\u5F00":"\u5DF2\u9759\u97F3")+'</span></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">Web Audio \u5408\u6210\u8F7B\u97F3\u6548</div><div class="gps-desc">\u6478\u5934\u547C\u565C\u3001\u5F39\u6027\u843D\u70B9\u3001\u56DE\u590D\u5B8C\u6210\u7B49\u96F6\u7D20\u6750\u8F7B\u63D0\u793A\u97F3</div></div>'+Te("data-gps-sound-toggle",de,"\u5408\u6210\u8F7B\u97F3\u6548")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u5F85\u786E\u8BA4\u5361\u7247\u63D0\u9192\u97F3</div><div class="gps-desc">\u540E\u53F0\u5BA1\u6279\u5361\u7247\u6D6E\u51FA\u6216\u4E8C\u6B21\u8F7B\u50AC\u65F6\u64AD\u653E\u8F7B\u63D0\u793A\u97F3</div></div>'+Te("data-gps-alertsound-toggle",Ke,"\u5F85\u786E\u8BA4\u63D0\u9192\u97F3")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u524D\u53F0\u573A\u666F\u611F\u77E5\u4E0E\u6E38\u620F\u9759\u9ED8</div><div class="gps-desc">\u5168\u5C4F\u6E38\u620F\u9ED1\u540D\u5355\uFF08\u5982 cs2.exe\uFF09\u81EA\u52A8\u9690\u8EAB\u4F11\u7720\uFF1B\u9000\u51FA\u6E38\u620F/AFK\u56DE\u5F52\u81EA\u7136\u642D\u8BDD\uFF0C\u4E0D\u4F20 URL \u9690\u79C1</div></div>'+Te("data-gps-scene-toggle",oe,"\u524D\u53F0\u573A\u666F\u611F\u77E5")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u4E45\u5750\u559D\u6C34\u756A\u8304\u949F</div><div class="gps-desc">\u8FDE\u7EED\u4E13\u6CE8\u8FBE\u8BBE\u5B9A\u65F6\u957F\u540E\u7AEF\u51FA\u5976\u8336\u63D0\u9192\u4F11\u606F</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(M===0?"active":"")+'" data-gps-pomo="0">\u5173\u95ED</button><button type="button" class="gps-btn '+(M===30?"active":"")+'" data-gps-pomo="30">30m</button><button type="button" class="gps-btn '+(M===45?"active":"")+'" data-gps-pomo="45">45m</button><button type="button" class="gps-btn '+(M===60?"active":"")+'" data-gps-pomo="60">60m</button></div></div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u8BB0\u5FC6\u4E0E\u4F1A\u8BDD\u6570\u636E</span></div><div class="gps-card-right"><span class="gps-saved '+(Y==="data"?"show":"")+'" data-gps-saved="data">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill">'+Ve.length+'/30 \u6761\u8BB0\u5FC6</span></div></div><div class="gps-row"><div class="gps-col"><div class="gps-inline" style="justify-content:space-between"><div><div class="gps-label">\u957F\u671F\u4E8B\u5B9E\u8BB0\u5FC6\u4E0E\u672C\u5730\u4F1A\u8BDD</div><div class="gps-desc">\u5168\u90E8\u6570\u636E\u4EC5\u5B58\u4E8E\u672C\u673A\uFF1B\u70B9\u51FB\u6807\u7B7E\u53EF\u5355\u6761\u9057\u5FD8\uFF0C\u6E05\u7A7A\u6309\u94AE\u9700\u4E8C\u6B21\u70B9\u51FB\u786E\u8BA4</div></div><div class="gps-inline"><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-mem="1">\u6E05\u7A7A\u8BB0\u5FC6</button><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-conv="1">\u6E05\u7A7A\u4F1A\u8BDD</button></div></div><div class="gps-facts">'+fe+"</div></div></div></div>";let u=(t,d,S=!1)=>{k?.settings&&Object.assign(k.settings,d),n({type:"settings",patch:d}),F(s,t),qe(),S&&v(!0)};s.querySelectorAll("[data-gps-skin]").forEach(t=>{t.addEventListener("click",d=>{d.stopPropagation();let S=t.getAttribute("data-gps-skin")||"default";ie(s,ee,S),u("appearance",{skin:S},!0)})}),s.querySelectorAll("[data-gps-mode]").forEach(t=>{t.addEventListener("click",d=>{d.stopPropagation();let S=t.getAttribute("data-gps-mode");u("appearance",{displayMode:S},!0)})}),s.querySelectorAll("[data-gps-pose]").forEach(t=>{t.addEventListener("click",d=>{d.stopPropagation();let S=t.getAttribute("data-gps-pose");g(S==="loaf"?"loaf":""),F(s,"appearance"),qe(),v(!0)})}),s.querySelector("[data-gps-reset]")?.addEventListener("click",t=>{t.stopPropagation(),y(),F(s,"appearance"),qe(),v(!0)}),s.querySelector("[data-gps-props-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),u("appearance",{pixelProps:!w},!0)}),s.querySelector("[data-gps-attach-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),u("appearance",{desktopAttach:!Oe})}),s.querySelector("[data-gps-typing-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),u("appearance",{typingSync:!I})}),s.querySelector("[data-gps-amb-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),u("ai",{ambientAiEnabled:!Ie})}),s.querySelectorAll("[data-gps-activity]").forEach(t=>{t.addEventListener("click",d=>{d.stopPropagation(),u("ai",{bubbleActivity:t.getAttribute("data-gps-activity")||"normal"})})}),s.querySelectorAll("[data-gps-tone-btn]").forEach(t=>{t.addEventListener("click",d=>{d.stopPropagation(),u("ai",{tonePreset:t.getAttribute("data-gps-tone-btn")||"catgirl"})})}),s.querySelectorAll("[data-gps-ambcd]").forEach(t=>{t.addEventListener("click",d=>{d.stopPropagation(),u("ai",{ambientCooldown:t.getAttribute("data-gps-ambcd")||"normal"})})});let O=s.querySelector("[data-gps-ambcap-input]");O&&O.addEventListener("change",t=>{t.stopPropagation();let d=Math.max(0,Math.min(500,Math.round(Number(O.value)||0)));u("ai",{ambientDailyCap:d})}),s.querySelector("[data-gps-save-prompt]")?.addEventListener("click",t=>{t.stopPropagation();let d=s.querySelector("[data-gps-prompt]")?.value||"";u("ai",{customPrompt:d.trim()})});let j=s.querySelector("[data-gps-model-fold]");j&&j.addEventListener("toggle",()=>{Z=j.open}),s.querySelectorAll("[data-gps-proto]").forEach(t=>{t.addEventListener("click",d=>{d.stopPropagation(),Z=!0;let S=t.getAttribute("data-gps-proto")==="openai"?"openai":"gemini";k?.settings?.chatProvider&&(k.settings.chatProvider.protocol=S),n({type:"settings",patch:{chatProvider:{protocol:S}}}),F(s,"ai"),qe()})}),s.querySelector("[data-gps-save-provider]")?.addEventListener("click",t=>{t.stopPropagation(),Z=!0;let d=s.querySelector("[data-gps-baseurl]")?.value||"",S=s.querySelector("[data-gps-model]")?.value||"",T=s.querySelector("[data-gps-apikey]")?.value||"",dt={protocol:B,baseUrl:d,model:S};T.trim()&&(dt.apiKey=T.trim()),n({type:"settings",patch:{chatProvider:dt}});let rt=s.querySelector("[data-gps-apikey]");rt&&(rt.value=""),F(s,"ai")}),He(s.querySelector("[data-gps-clear-key]"),"\u6E05 Key",()=>{Z=!0,n({type:"settings",patch:{chatProvider:{clearApiKey:!0}}}),F(s,"ai")}),s.querySelector("[data-gps-cross-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),u("approval",{crossSessionAlert:!ne})}),s.querySelectorAll("[data-gps-bgplan]").forEach(t=>{t.addEventListener("click",d=>{d.stopPropagation(),u("approval",{bgPlanAlert:t.getAttribute("data-gps-bgplan")||"approval_and_plan"})})}),s.querySelectorAll("[data-gps-remind]").forEach(t=>{t.addEventListener("click",d=>{d.stopPropagation(),u("approval",{approvalRemindSec:Number(t.getAttribute("data-gps-remind")||120)})})}),s.querySelector("[data-gps-praise-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),u("approval",{praiseMode:!ze})}),s.querySelector("[data-gps-subdlg-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),u("approval",{subagentDialogue:!ke})}),s.querySelector("[data-gps-tok-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),u("approval",{tokenReport:!Se},!0)});let C=t=>{let d=Math.max(1,Math.min(50,Math.round(Number(t)||5)));u("approval",{quotaAlert:!0,quotaThreshold:d}),m()};s.querySelectorAll("[data-gps-qth]").forEach(t=>{t.addEventListener("click",d=>{d.stopPropagation(),C(t.getAttribute("data-gps-qth"))})});let Fe=s.querySelector("[data-gps-qinput]");return Fe&&Fe.addEventListener("change",t=>{t.stopPropagation(),C(Fe.value)}),s.querySelector("[data-gps-quota-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),u("approval",{quotaAlert:!P})}),s.querySelector("[data-gps-sound-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),u("sound",{soundEnabled:!de})}),s.querySelector("[data-gps-alertsound-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),u("sound",{alertSound:!Ke})}),s.querySelector("[data-gps-scene-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),u("sound",{sceneAwareness:!oe})}),s.querySelectorAll("[data-gps-pomo]").forEach(t=>{t.addEventListener("click",d=>{d.stopPropagation(),u("sound",{pomodoroMin:Number(t.getAttribute("data-gps-pomo")||45)})})}),s.querySelectorAll("[data-gps-del-fact]").forEach(t=>{t.addEventListener("click",d=>{d.stopPropagation();let S=t.getAttribute("data-gps-del-fact");S&&(n({type:"deleteFact",id:S}),F(s,"data"))})}),He(s.querySelector("[data-gps-clear-mem]"),"\u6E05\u7A7A\u8BB0\u5FC6",()=>{n({type:"clearMemory"}),F(s,"data")}),He(s.querySelector("[data-gps-clear-conv]"),"\u6E05\u7A7A\u4F1A\u8BDD",()=>{n({type:"clearConversations"}),F(s,"data")}),!0}return{ensureSettingsMounted:qe}}function Ut({isEnabled:a=()=>!0}={}){let n=null;function r(){if(!a()||typeof window>"u")return null;let A=window.AudioContext||window.webkitAudioContext;if(!A)return null;if(!n)try{n=new A}catch{return null}if(n.state==="suspended")try{n.resume().catch(()=>{})}catch{}return n}function i(A,{type:g="sine",freqStart:y,freqEnd:v,startOffset:Q=0,duration:Z=.12,peak:Y=.055}){let L=A.currentTime+Q,J=A.createOscillator(),ie=A.createGain();J.type=g,J.frequency.setValueAtTime(y,L),v&&v!==y&&J.frequency.exponentialRampToValueAtTime(Math.max(20,v),L+Z),ie.gain.setValueAtTime(1e-4,L),ie.gain.linearRampToValueAtTime(Y,L+Math.min(.02,Z*.25)),ie.gain.exponentialRampToValueAtTime(1e-4,L+Z),J.connect(ie),ie.connect(A.destination),J.start(L),J.stop(L+Z+.015)}function m(A){if(!a())return!1;let g=r();if(!g)return!1;try{return A==="CHIME"?(i(g,{type:"sine",freqStart:1046.5,freqEnd:1174.7,duration:.09,peak:.045}),i(g,{type:"sine",freqStart:1567.98,freqEnd:1567.98,startOffset:.07,duration:.13,peak:.04})):A==="PURR"?(i(g,{type:"triangle",freqStart:120,freqEnd:138,duration:.14,peak:.055}),i(g,{type:"triangle",freqStart:132,freqEnd:112,startOffset:.15,duration:.16,peak:.045})):A==="SPARKLE"?(i(g,{type:"sine",freqStart:1318.5,startOffset:0,duration:.08,peak:.04}),i(g,{type:"sine",freqStart:1661.2,startOffset:.055,duration:.09,peak:.042}),i(g,{type:"sine",freqStart:1975.5,startOffset:.11,duration:.14,peak:.045})):A==="BOING"?(i(g,{type:"sine",freqStart:250,freqEnd:520,duration:.09,peak:.05}),i(g,{type:"sine",freqStart:520,freqEnd:310,startOffset:.08,duration:.1,peak:.035})):A==="ANGRY"&&(i(g,{type:"sawtooth",freqStart:230,freqEnd:170,duration:.08,peak:.03}),i(g,{type:"sawtooth",freqStart:210,freqEnd:145,startOffset:.09,duration:.09,peak:.03})),!0}catch{return!1}}return{play:m,unlock:()=>!!r()}}var Xt={quiet:[3e4,6e4],normal:[1e4,2e4],lively:[5e3,1e4]};function Vt(a="normal",n=Math.random){let r=Xt[a]||Xt.normal,[i,m]=r,A=Math.max(0,Math.min(.999999,Number(n())));return Math.round(i+A*(m-i))}function Qt(a={}){return!(!a||typeof a!="object"||a.isDragging||a.isDropping||a.isSleeping||a.isChatOpen||a.isWaitingReply||a.isApprovalActive||a.isAgentBusy||a.isContextMenuOpen||a.isHiddenByBlacklist||a.isSettingsOpen)}var mt={catgirl:[{pose:"loaf",text:"\u50CF\u5C0F\u9762\u5305\u4E00\u6837\u8DB4\u5728\u8FB9\u4E0A\u966A\u4F60\u5199\u4EE3\u7801\u55B5~"},{pose:"stretch",text:"\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726 \u4E3B\u4EBA\u4E5F\u52A8\u52A8\u80A9\u8180\u5440"},{pose:"drink",text:"\u5428\u5428\u5428\u70AB\u534A\u676F\u6C34\uFF0C\u63D0\u9192\u4E3B\u4EBA\u522B\u4E00\u76F4\u76EF\u7740\u5C4F\u5E55~"},{pose:"yawn",text:"\u54C8\u554A\u2026\u4EE3\u7801\u8DD1\u5F97\u633A\u7A33\u561B\uFF0C\u6211\u5728\u65C1\u8FB9\u772F\u4F1A\u513F\u773C\u775B\u55B5"},{pose:"happy",text:"\u56DB\u8292\u661F\u53D1\u9970\u4E00\u95EA\u4E00\u95EA\u7684\uFF0C\u4ECA\u5929\u624B\u611F\u4E0D\u9519\u5BF9\u5427\u2726"},{pose:"thinking",text:"\u6211\u5728\u6084\u6084\u6570\u4E3B\u4EBA\u4E00\u5171\u6572\u4E86\u591A\u5C11\u6B21\u56DE\u8F66\u952E\u55B5\u2026"}],roast_dev:[{pose:"puffed",text:"\u8FD9\u4E48\u4E45\u6CA1\u52A8\u9759\uFF0C\u4E0D\u4F1A\u5728\u618B\u4E00\u4E2A\u60CA\u5929\u5927\u91CD\u6784\u5427\uFF1F"},{pose:"drink",text:"\u5148\u559D\u53E3\u5496\u5561\u51B7\u9759\u4E0B\uFF0C\u7B49\u4E0B Bug \u81EA\u5DF1\u5C31\u8DD1\u51FA\u6765\u4E86"},{pose:"loaf",text:"\u8DB4\u7740\u56F4\u89C2\u4F60\u5199\u4EE3\u7801\u6BD4\u770B\u756A\u4E0B\u996D\u591A\u4E86\u3002"},{pose:"stretch",text:"\u9888\u690E\u53D1\u51FA\u6297\u8BAE\u8B66\u544A\u5566\uFF0C\u4F38\u4E2A\u61D2\u8170\u518D\u7EE7\u7EED\u5377\uFF01"},{pose:"thinking",text:"\u521A\u624D\u90A3\u6BB5\u903B\u8F91\u6211\u770B\u633A\u987A\u773C\u7684\uFF0C\u53EF\u522B\u624B\u6ED1\u5220\u6389\u4E86\u554A~"},{pose:"proud",text:"\u4ECA\u65E5\u62A5\u9519\u8BA1\u6570\u8FD8\u7B97\u53EF\u63A7\uFF0C\u7EE7\u7EED\u4FDD\u6301\u96F6\u7EA2\u5B57\uFF01"}],gentle_senpai:[{pose:"drink",text:"\u7A0D\u5FAE\u62BF\u4E00\u53E3\u6E29\u6C34\u6B47\u5341\u79D2\u5427\uFF0C\u8282\u594F\u6162\u4E00\u70B9\u4E5F\u6CA1\u5173\u7CFB~"},{pose:"loaf",text:"\u6211\u5C31\u5B89\u9759\u8DB4\u5728\u4E00\u65C1\u5B88\u7740\uFF0C\u9047\u5230\u96BE\u9898\u968F\u65F6\u70B9\u6211\u8BF4\u8BDD\u54E6"},{pose:"stretch",text:"\u4E45\u5750\u5BB9\u6613\u80A9\u9178\u5462\uFF0C\u4E00\u8D77\u62AC\u624B\u4F38\u4E2A\u61D2\u8170\u5427\u2726"},{pose:"happy",text:"\u4E00\u70B9\u70B9\u63A8\u8FDB\u5C31\u5DF2\u7ECF\u5F88\u68D2\u5566\uFF0C\u4E0D\u7528\u6025\u7740\u4E00\u53E3\u5403\u6210\u80D6\u5B50~"},{pose:"yawn",text:"\u773C\u775B\u89C9\u5F97\u5E72\u7684\u8BDD\uFF0C\u8BB0\u5F97\u671B\u4E24\u773C\u7A97\u5916\u653E\u677E\u4E00\u4E0B"}],tsundere:[{pose:"puffed",text:"\u54FC\uFF0C\u6211\u624D\u4E0D\u662F\u4E00\u76F4\u5728\u7B49\u4F60\u5F00\u53E3\u5462\uFF0C\u53EA\u662F\u987A\u4FBF\u8DEF\u8FC7\uFF01"},{pose:"loaf",text:"\u684C\u9762\u4E0A\u8FD9\u5757\u5730\u65B9\u521A\u597D\u88AB\u6211\u5F81\u7528\u6652\u592A\u9633\u4E86\u55B5~"},{pose:"drink",text:"\u5582\u3001\u5582\uFF0C\u518D\u4E0D\u559D\u6C34\u5F85\u4F1A\u5934\u6655\u6211\u53EF\u4E0D\u7BA1\u4F60\u54E6\u2026\u{1F4A7}"},{pose:"coaxed",text:"\u5176\u5B9E\u2026\u4F60\u4E13\u5FC3\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8FD8\u633A\u9760\u8C31\u7684\u561B\u3002"},{pose:"stretch",text:"\u624D\u4E0D\u662F\u65E0\u804A\u5462\uFF0C\u732B\u732B\u505A\u4E2A\u62C9\u4F38\u5F88\u6B63\u5E38\u5427\uFF01"}],genki:[{pose:"happy",text:"\u8036\uFF01\u80FD\u91CF\u6761\u6EE1\u683C\u5F85\u547D\u4E2D\uFF0C\u968F\u65F6\u51C6\u5907\u966A\u4E3B\u4EBA\u51B2\u523A\u2726"},{pose:"stretch",text:"\u4E00\u4E8C\u4E09\u4F38\u61D2\u8170\uFF01\u72B6\u6001\u8D85\u7EDD\u597D\u55B5~"},{pose:"drink",text:"\u5E72\u676F\u65F6\u95F4\uFF01\u70AB\u5B8C\u8FD9\u53E3\u6C34\u7EE7\u7EED\u5237\u7EFF\u6240\u6709\u6D4B\u8BD5\uFF01"},{pose:"proud",text:"\u4ECA\u5929\u4E5F\u662F\u6548\u7387\u62C9\u6EE1\u7684\u4E00\u5929\uFF0C\u68D2\u68D2\u54D2\u2726"},{pose:"loaf",text:"\u4E34\u65F6\u5145\u7535\u8DB4\u4E09\u5341\u79D2\uFF0C\u4E0B\u4E00\u8F6E\u7ACB\u523B\u6EE1\u8840\u590D\u6D3B~"}],concise:[{pose:"drink",text:"\u8865\u6C34\u63D0\u9192\uFF1A\u559D\u53E3\u6C34\u3002"},{pose:"stretch",text:"\u4E45\u5750\u63D0\u793A\uFF1A\u6D3B\u52A8\u4E00\u4E0B\u80A9\u9888\u3002"},{pose:"loaf",text:"\u5F85\u547D\u4E2D\uFF0C\u6709\u9700\u8981\u968F\u65F6\u70B9\u51FB\u5BF9\u8BDD\u3002"},{pose:"happy",text:"\u5F53\u524D\u72B6\u6001\u6B63\u5E38\uFF0C\u7EE7\u7EED\u4FDD\u6301\u8282\u594F\u2726"},{pose:"idle",text:"\u96F7\u8FBE\u5F85\u547D\uFF0C\u968F\u65F6\u54CD\u5E94\u6307\u4EE4\u3002"}]};function Jt(a,n={},r=Math.random){let i=Array.isArray(a)&&a.length?a:mt.catgirl,m=n?.lastLine||"",A=n?.lastPose||"",g=i.filter(Q=>Q.text!==m&&Q.pose!==A);g.length||(g=i.filter(Q=>Q.text!==m)),g.length||(g=i.filter(Q=>Q.pose!==A)),g.length||(g=i);let y=Math.max(0,Math.min(.999999,Number(r()))),v=g[Math.floor(y*g.length)];return{text:v.text,pose:v.pose}}var At=35,ua={idle:"\u5F85\u673A\u6478\u9C7C",bored:"\u65E0\u804A\u6643\u60A0",sleeping:"\u6253\u76F9\u4F11\u7720",thinking:"\u601D\u8003\u89C4\u5212",reading:"\u9605\u8BFB\u8D44\u6599",writing:"\u7F16\u5199\u4EE3\u7801",terminal:"\u8FD0\u884C\u7EC8\u7AEF",searching:"\u8054\u7F51\u68C0\u7D22",browser:"\u64CD\u63A7\u7F51\u9875",delegating:"\u6307\u6325\u5B50\u4EE3\u7406",celebrating:"\u5E86\u795D\u80DC\u5229",praising:"\u6478\u5934\u5938\u5938",waiting:"\u7B49\u4F60\u56DE\u5E94",waiting_approval:"\u7B49\u5F85\u5BA1\u6279",error:"\u9047\u5230\u5F02\u5E38",loaf:"\u8DB4\u7740\u6652\u592A\u9633",floating:"\u53CD\u91CD\u529B\u6D6E\u7A7A",dragged:"\u88AB\u62CE\u8D77\u6765\u5566",dizzy:"\u7729\u6655\u661F\u4E91",redhot:"\u70B8\u6BDB\u7EA2\u6E29",coaxed:"\u987A\u6BDB\u54C4\u597D",drink:"\u8865\u5145\u80FD\u91CF",stretch:"\u4F38\u61D2\u8170\u4E2D",listening:"\u8BA4\u771F\u542C\u6253\u5B57",tired:"\u989D\u5EA6\u544A\u6025"},fa={idle:"idle.webp",bored:"hum.webp",sleeping:"sleeping.webp",thinking:"thinking.webp",reading:"reading.webp",writing:"typing-bongo.webp",terminal:"running.webp",searching:"searching.webp",browser:"searching.webp",delegating:"delegating.webp",celebrating:"celebrate-confetti.webp",praising:"happy.webp",waiting:"asking.webp",waiting_approval:"approval-wave.webp",error:"oops.webp",vision:"vision-peek.webp",pomodoro:"pomodoro-tea.webp",loaf:"loaf.webp",floating:"float.webp",dizzy:"dizzy.webp",redhot:"redhot.webp",coaxed:"coaxed.webp",forgiven:"forgiven.webp",puffed:"puffed.webp",sulk:"sulk.webp",yawn:"yawn.webp",drink:"drink.webp",stretch:"stretch.webp",listening:"listening.webp",surprised:"surprised.webp",tired:"tired.webp",dangle1:"dangle-1.webp",dangle2:"dangle-2.webp"},ma={idle:"chibi/f0.webp",celebrating:"chibi/f1.webp",praised:"chibi/f16.webp",sleeping:"chibi/f2.webp",terminal:"chibi/f4.webp",reading:"chibi/f7.webp",thinking:"chibi/f8.webp",writing:"chibi/f10.webp",delegating:"chibi/f11.webp",searching:"chibi/f13.webp",browser:"chibi/f13.webp",waiting:"chibi/f0.webp",error:"chibi/f15.webp",loaf:"chibi/f19.webp"};function ye(a){return String(a||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ba(a){if(!(a>0)||!Number.isFinite(a))return"\u5373\u5C06\u5237\u65B0";let n=Math.max(1,Math.round(a/1e3)),r=Math.floor(n/86400),i=Math.floor(n%86400/3600),m=Math.floor(n%3600/60);return r?r+"d"+i+"h":i?i+"h"+m+"m":Math.max(1,m)+"m"}function ha(a,n){try{let ue=function(){let e=k[p?.settings?.skin||"default"]||k.default;z.style.setProperty("--pet-accent",e.accent),z.style.setProperty("--pet-accent-soft",e.soft),z.style.setProperty("--pet-accent-ring",e.ring),z.style.setProperty("--pet-accent-fg",e.fg),v.style.setProperty("--pet-accent",e.accent)},Qe=function(){if(!D)return;let e=!!String(_e?.value||"").trim()&&!ge;D.classList.toggle("is-ready",e)},t=function(e){try{typeof window.__geminiPetCmd=="function"&&window.__geminiPetCmd(JSON.stringify(e))}catch{}},d=function(){try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(e=>{e!==y&&(e.removeAttribute("data-gp-live"),e.remove())})}catch{}},S=function(e,o,G=3600,K=""){if(!i()){Le();return}N=e,Me=o,ze=K,P=Date.now()+G,H(!0),setTimeout(()=>{if(!i()){Le();return}Date.now()>=P-30&&H(!0)},G+40)},dt=function(){let e=Date.now();if(c=e,R.play("PURR"),P>e&&(N==="dizzy"||N==="redhot")||T&&T.getShakeScore()>=5){T&&T.setShakeScore(0),P=0,S("coaxed","\u54FC\u2026\u5495\u565C\u565C\u2026\u624D\u4E0D\u662F\u56E0\u4E3A\u88AB\u987A\u6BDB\u624D\u539F\u8C05\u4F60\u55B5\uFF01",3400,"\u2665"),t({type:"headpat"});return}Se=e+2600,H(!0),setTimeout(()=>H(!0),2650),t({type:"headpat"}),p?.chatOnline&&p?.settings?.ambientAiEnabled!==!1&&t({type:"ambientPoke",kind:"pat"})},rt=function(e){if(oe=!!e,z.style.display=oe?"":"none",oe){R.unlock(),ue();let o=p?.affinity?.label||"",G=(p?.tonePresets||[]).find(K=>K.id===(p?.settings?.tonePreset||"catgirl"));Ge&&(Ge.textContent=G?.label||"Gemini \u5A18"),Xe&&(Xe.textContent=o),Qe(),setTimeout(()=>{try{_e?.focus()}catch{}},20)}H(!0)},bt=function(){if(!i()){Le();return}if(c=Date.now(),p?.settings?.typingSync===!1)return;let e=Date.now();l=l.filter(G=>e-G<1500),l.push(e);let o=p?.main?.status||"idle";T.isDragging()||Se>e||o!=="idle"&&o!=="bored"||(l.length>=9?(N!=="happy"||e>P-500)&&S("happy","\u54C7\uFF01\u4E3B\u4EBA\u6253\u5B57\u624B\u901F\u597D\u50CF\u95EA\u7535\u5440\u2726",2400,"\u2726"):!w&&N!=="dizzy"&&N!=="redhot"&&(N!=="listening"||e>P-400)&&S("listening","\u55EF\u55EF\uFF0C\u8BA4\u771F\u542C\u4E3B\u4EBA\u6572\u6307\u4EE4\u4E2D\u55B5\uFF5E",2e3,"\u266A"))},$t=function(){if(!i())return Le(),!1;d();let e=zt();if(!e)return!1;if(y.parentElement!==e){try{getComputedStyle(e).position==="static"&&(e.style.position="relative")}catch{}e.appendChild(y),Je=e}let o=Rt(e);if(fe!==o){if(fe)try{fe.removeEventListener("input",bt,!0)}catch{}fe=o,fe.addEventListener("input",bt,!0)}return!0},Zt=function(e){let G=(e==="loaf"?-2:-8)+M;y.style.right=Math.round(I)+"px",y.style.bottom="calc(100% + "+Math.round(G)+"px)"},Et=function(){let e=Number(p?.settings?.quotaThreshold??5);return Number.isFinite(e)?Math.max(1,Math.min(50,Math.round(e))):5},ht=function(e){if(!e||!Array.isArray(e.groups)||!e.groups.length)return O;j=e;let o=String(e?.speed?.model||p?.main?.modelName||""),G=/claude|anthropic|sonnet|opus|haiku|gpt/i.test(o),K=e.groups.find(Ee=>{let Ye=((Ee.id||"")+" "+(Ee.name||"")).toLowerCase();return G?/3p|claude|anthropic|gpt/.test(Ye):/gemini/.test(Ye)})||e.groups[0];if(!K)return O;let q=Ee=>{if(!Ee||Ee.available===!1||Ee.disabled)return null;if(Ee.expired)return 1;let Ye=typeof Ee.remaining=="number"?Ee.remaining:Ee.remainingFraction;return typeof Ye=="number"&&Number.isFinite(Ye)&&Ye>=0&&Ye<=1?Ye:null},me=K.windows?.["5h"]||K.fiveHour,ce=K.windows?.weekly||K.weekly,te=q(me),be=q(ce),_=[];te!==null&&_.push("5h "+Math.round(te*100)+"%"),be!==null&&_.push("\u5468 "+Math.round(be*100)+"%");let $=K.name||K.id||"\u5F53\u524D\u6A21\u578B",Ce=_.length?$+" \xB7 "+_.join(" \xB7 "):$,st=null,De=null,X=null;te!==null&&(be===null||te<=be)?(st="5h\u989D\u5EA6",De=te,X=me):be!==null&&(st="\u5468\u989D\u5EA6",De=be,X=ce);let Ue=Et(),Ze=De!==null&&De<Ue/100,f=De!==null?De*100:100,ae=f<1&&f>0?f.toFixed(1):String(Math.round(f)),Ae=X?.resetAt?Math.max(0,Date.parse(X.resetAt)-Date.now()):0,vt=ba(Ae);O={groupName:$,fivePct:te!==null?Math.round(te*100):null,weekPct:be!==null?Math.round(be*100):null,minFrac:De,isLow:Ze,summaryText:Ce,alertText:Ze?"\u26A0 "+$+" "+st+"\u4EC5\u5269 "+ae+"%\uFF08"+vt+"\u540E\u5237\u65B0\uFF09\uFF0C\u5FEB\u6CA1\u7535\u5566\u55B5\u{1F50B}":""};let gt=p?.settings?.quotaAlert!==!1,lt=Date.now();return Ze&&gt&&(!C||lt-Fe>3e5)&&(Fe=lt,S("tired",O.alertText,7e3,"\u{1F50B}"),t({type:"quotaAlert",message:O.alertText})),C=Ze,ot()&&$e&&$e.ensureSettingsMounted(),O},H=function(e){if(!$t()||!p)return;let o=p.settings||{},G=o.displayMode!=="desktop";if(y.setAttribute("data-hidden",G?"0":"1"),!G)return;let K=Date.now(),q=p.main||{},me=p.subagents||[],ce=Array.isArray(p.pendingConfirmations)?p.pendingConfirmations:[],te=ce.find(h=>h.kind==="approval"),be=p.ambientBubble&&(!p.ambientBubble.expiresAt||K<p.ambientBubble.expiresAt)?p.ambientBubble:null,_=be&&!te&&!oe?be:null;if(_&&_.id!==de){if(de=_.id,P=0,Se=0,o.soundEnabled!==!1){let re=_.mood;R.play(re==="redhot"||re==="puffed"?"ANGRY":re==="pat"||re==="coaxed"?"PURR":re==="celebrating"?"SPARKLE":"CHIME")}let h=Math.max(1200,(_.expiresAt||K+8500)-K);ne&&clearTimeout(ne),ne=setTimeout(()=>{!Be&&i()&&H(!0)},h+120)}let $=K<Se,Ce=K<P&&N,st=K<We,De=q.active&&q.status!=="idle"&&q.status!=="bored",X=T.isDragging(),Ue=T.isDragMoved(),Ze=T.getShakeScore(),f=q.status||"idle",ae=q.actionText||"\u5F85\u673A\u4E2D",Ae="";X&&Ue?Ze>=9?(f="redhot",ae="\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",Ae="\u{1F4A2}"):Ze>=5?(f="dizzy",ae="\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",Ae="\u{1F4AB}"):(f="surprised",ae="\u55B5\uFF01\uFF1F\u7A81\u7136\u88AB\u4E3B\u4EBA\u62CE\u8D77\u6765\u4E86\uFF01",Ae="\u2757"):$?(f="pat",ae=w==="loaf"?"\u8DB4\u7740\u88AB\u4E3B\u4EBA\u547C\u565C\u547C\u565C\u2026\u6696\u547C\u547C\u7684\u55B5\uFF5E":"\u547C\u565C\u565C\u2026\u518D\u591A\u6478\u4E24\u4E0B\u55B5\uFF5E",Ae="\u2665"):q.status==="praising"&&(!Ce||N==="loaf")?(f="praising",ae=q.praiseLine||q.actionText||"\u8F9B\u82E6\u5566~ \u8FD9\u5757\u4EA4\u63A5\u5F97\u5F88\u6F02\u4EAE\uFF01",Ae="\u2665"):Ce?(f=N,ae=Me||ua[N]||ae,Ae=ze||""):te?(f="waiting_approval",ae=te.summary||q.actionText||"\u6709\u540E\u53F0\u5BF9\u8BDD\u6B63\u5728\u7B49 Allow/Reject \u786E\u8BA4\u55B5\uFF01",Ae="\u23F3"):_?(f=_.mood||"happy",ae=_.text||ae,Ae=_.mood==="celebrating"?"\u2726":_.mood==="oops"?"\u{1F4A6}":""):U!==0&&!De?(f="terminal",ae=U>0?"\u6E9C\u8FBE\u6E9C\u8FBE\u2026\u5411\u53F3\u5DE1\u903B\u8FB9\u6846\u55B5\uFF5E":"\u54D2\u54D2\u54D2\u2026\u5728\u8F93\u5165\u6846\u4E0A\u6563\u6B65\u5DE1\u903B\u4E2D\uFF5E"):M>28?(f="floating",ae="\u60AC\u505C\u5728\u534A\u7A7A\u5077\u770B\u4E3B\u4EBA\u5199\u5B57~\uFF08\u62D6\u4E0B\u53BB\u6216\u70B9\u5F52\u4F4D\u843D\u4E0B\uFF09"):w==="float"?(f="floating",ae=De?"\u53CD\u91CD\u529B\u60AC\u6D6E\u76EF\u7740\u5E72\u6D3B\u4E2D\uFF1A"+(q.actionText||"\u5DE5\u4F5C"):"\u53CD\u2014\u2014\u91CD\u2014\u2014\u529B\u2014\u2014\u55B5\uFF5E\uFF08\u6B63\u5728\u7A7A\u4E2D\u7FFB\u8EAB\uFF09"):w==="loaf"&&(f="loaf",ae=De?"\u8DB4\u5728\u8F93\u5165\u6846\u4E0A\u76D1\u5DE5\u4E2D\uFF1A"+(q.actionText||"\u5DE5\u4F5C"):"\u8212\u8212\u670D\u670D\u8DB4\u5728\u8F93\u5165\u6846\u7BEE\u5B50\u4E0A\u6652\u592A\u9633\u55B5\uFF5E"),Zt(f);let vt=ce.map(h=>`${h.id}:${h.remindCount||0}:${h.canQuickAction}:${h.elapsedSec||0}`),gt=JSON.stringify({h:$,pk:f,dl:ae,fx:Ae,b:Oe,m:q,s:me,d:o.displayMode,p:o.praiseMode,sk:o.skin||"default",pp:o.pixelProps!==!1,mp:w,dr:X&&Ue,lf:M>28,wl:U,lb:st,fl:Re,ap:u,pc:vt,cpo:oe,ab:_?_.id:""});if(!e&&gt===tt)return;tt=gt;let lt=!1;for(let h of ce){let re=Ie.get(h.id);(re===void 0||(h.remindCount||0)>re)&&(lt=!0),Ie.set(h.id,h.remindCount||0)}lt&&o.alertSound!==!1&&R.play("CHIME");let Ee=JSON.stringify(ce);if(Ee!==we)if(we=Ee,!ce.length)s.style.display="none",s.innerHTML="";else{let h=ce.slice(0,4),re=Math.max(0,ce.length-h.length);s.style.display="",s.innerHTML=h.map(b=>{let V=b.kind==="plan_review"?"plan":b.kind==="turn_done"?"done":"",he=b.kind==="plan_review"?"\u{1F4CB} \u7B49\u62CD\u677F":b.kind==="turn_done"?"\u2726 \u5DF2\u5B8C\u6210":"\u26A0 \u5F85\u5BA1\u6279",nt=b.kind==="approval"&&b.canQuickAction?'<div class="gp-card-acts"><button type="button" class="gp-card-act allow" data-gpc-act="allow" data-gpc-id="'+ye(b.id)+'">\u5141\u8BB8</button><button type="button" class="gp-card-act reject" data-gpc-act="reject" data-gpc-id="'+ye(b.id)+'">\u62D2\u7EDD</button></div>':"";return'<div class="gp-card" data-gpc-card="'+ye(b.id)+'" style="border-left-color:'+ye(b.projectColor||"#38bdf8")+'"><div class="gp-card-head"><span class="gp-card-proj">'+ye((b.projectName||"Antigravity")+" \xB7 "+(b.sessionTitle||""))+'</span><span class="gp-card-meta"><span class="gp-card-kind '+V+'">'+he+"</span><span>"+(b.elapsedSec||0)+'s</span><button type="button" class="gp-card-del" data-gpc-del="'+ye(b.id)+'" title="\u5FFD\u7565">\xD7</button></span></div><div class="gp-card-sum">'+ye(b.summary||"")+"</div>"+nt+"</div>"}).join("")+(re>0?'<div class="gp-stack-more"><span>+'+re+' \u6761\u5F85\u786E\u8BA4</span><button type="button" class="gp-card-del" data-gpc-clear="1" title="\u5FFD\u7565\u5168\u90E8">\u5FFD\u7565\u5168\u90E8</button></div>':""),s.querySelectorAll("[data-gpc-del]").forEach(b=>{b.addEventListener("click",V=>{V.stopPropagation();let he=b.getAttribute("data-gpc-del");he&&t({type:"confirmationDismiss",id:he})})}),s.querySelectorAll("[data-gpc-act]").forEach(b=>{b.addEventListener("click",V=>{V.stopPropagation();let he=b.getAttribute("data-gpc-id"),nt=b.getAttribute("data-gpc-act");he&&nt&&(b.disabled=!0,t({type:"confirmationAction",id:he,decision:nt}))})}),s.querySelectorAll("[data-gpc-card]").forEach(b=>{b.addEventListener("click",V=>{V.stopPropagation();let he=b.getAttribute("data-gpc-card");he&&t({type:"confirmationFocus",id:he})})}),s.querySelector("[data-gpc-clear]")?.addEventListener("click",b=>{b.stopPropagation(),t({type:"confirmationDismissAll"})})}let Ye=T.getActiveSkin();T.syncRigSkin(!1),ve.style.display=o.pixelProps===!1?"none":"";let ct=f==="pat"?"pat.webp":fa[f]||"idle.webp";if(!$&&!X&&!Ce&&q.status==="celebrating"&&me.length>0&&f==="celebrating")ct="proud.webp";else if(!$&&!X&&!Ce&&U!==0)ct=u%2===0?"running.webp":"happy.webp";else if(!$&&!X&&!Ce&&!w&&f==="idle"){let h=u%16;ct=h===5||h===6?"idle-2.webp":h===11||h===12?"idle-3.webp":h===15?"yawn.webp":"idle.webp"}let sa=T.resolveSprite(ct),it=q.status==="praising"&&!X&&!$,je=["gp-main"];X&&Ue?je.push("gp-dragged"):f==="dizzy"||f==="redhot"?je.push("gp-dizzy"):f==="loaf"?je.push("gp-loaf"):f==="floating"?je.push("gp-floating"):U!==0?je.push("gp-walking"):it?je.push("gp-praising"):($||f==="celebrating"||f==="happy"||f==="coaxed")&&je.push("gp-happy"),st&&je.push("gp-land"),Re&&je.push("gp-flip-left");let ia='<svg class="gp-pat-hand" viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><path d="M8 16 C8 10 13 6 19 6 C25 6 29 10 29 15 C29 20 25 23 18 23 C12 23 8 20 8 16 Z" fill="#ffe8dc" stroke="#7c3aed" stroke-width="2"/><path d="M13 13 L13 18 M18 12 L18 18 M23 13 L23 18" stroke="#f472b6" stroke-width="1.8" stroke-linecap="round"/></svg>',na=me.length?me.slice(0,4).map((h,re)=>{let b=h.status==="praised"||it&&!h.active,V=b?"chibi/f16.webp":ma[h.status]||"chibi/f8.webp",he=m[V]||"",nt=(h.role?h.role+": ":"")+(h.actionText||""),Bt=re===0&&_?.subagentLine?_.subagentLine:"";return'<div class="gp-chibi-wrap" title="'+ye(nt)+'">'+(Bt?'<div class="gp-chibi-say">'+ye(Bt)+"</div>":"")+'<div class="gp-chibi-tip">'+ye(h.actionText||h.role)+'</div><div class="gp-chibi '+(b?"gp-praised":"")+'" style="animation-delay:'+(re*.2).toFixed(2)+'s">'+(b?ia+'<span class="gp-sub-heart">\u2665</span>':"")+'<img src="'+he+'" alt="sub" /></div></div>'}).join(""):"",xt=!X&&!$&&!Ce&&q.status==="celebrating"&&o.tokenReport!==!1&&!!q.turnTokenReport,ut=!X&&!$&&!Ce&&q.status==="waiting_approval",wt=!!(_&&!X&&!$&&!Ce&&!ut),oa=!oe&&(X&&Ue||$||Ce||it||xt||ut||wt),kt=it&&!X&&!$&&!Ce?q.praiseLine||"\u8F9B\u82E6\u5566\uFF5E\u6478\u6478\u5934\u5938\u5956\u55B5\u2726":ut?q.actionText||"\u23F3 \u6709\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85 Allow/Reject \u5BA1\u6279\u786E\u8BA4\u55B5\uFF01":wt?_.text:xt?q.turnTokenReport:$&&p?.memory?.quip&&Math.random()<.35?p.memory.quip:ae,ra=xt||typeof kt=="string"&&kt.indexOf("\u{1F4CA}")>=0?"token":ut||f==="tired"||f==="redhot"||f==="dizzy"||q.status==="error"?"warn":$||it||f==="pat"||f==="coaxed"||f==="praising"||f==="happy"?"praise":"soft";if(oa){ue();let h=v.style.display==="none",re=String(kt||"").replace(/\s*✦+/g,"").trim();v.style.display="",v.setAttribute("data-mood",ra),Q.textContent!==re&&(Q.textContent=re);let b=wt&&Array.isArray(_?.chips)?_.chips:[];b.length?(W.style.display="",W.innerHTML=b.map(V=>'<button type="button" class="gp-chip" data-amb-id="'+ye(_.id)+'" data-amb-label="'+ye(V.label)+'" data-amb-intent="'+ye(V.intent||V.label)+'">'+ye(V.label)+"</button>").join(""),W.querySelectorAll(".gp-chip").forEach(V=>{V.addEventListener("click",he=>{he.stopPropagation(),R.unlock(),R.play("CHIME"),V.disabled=!0,t({type:"ambientChip",utteranceId:V.getAttribute("data-amb-id")||"",chipLabel:V.getAttribute("data-amb-label")||"",chipIntent:V.getAttribute("data-amb-intent")||""})})})):(W.style.display="none",W.innerHTML=""),h&&(v.style.animation="none",v.offsetWidth,v.style.animation="")}else v.style.display="none",W.style.display="none",W.innerHTML="";let qt=JSON.stringify({subs:me,isPraising:it,subSay:_?.subagentLine||""});qt!==Ke&&(Ke=qt,me.length?(Y.style.display="",Y.innerHTML=na):(Y.style.display="none",Y.innerHTML="")),L.className=je.join(" "),J.style.display=M>12||X&&Ue?"none":"",X&&Ue||(F.style.display!=="none"&&(F.style.display="none"),ie.style.display!==""&&(ie.style.display=""));let _t=Ye+":"+ct;_t!==Pe&&(Pe=_t,ie.src=sa),Ae?(pe.style.display="",pe.textContent=Ae):pe.style.display="none",X&&Ue?L.style.transform="rotate("+T.getDragTiltDeg().toFixed(1)+"deg) scale(1.04)":L.style.transform=""},Pt=function(){if(pt&&clearTimeout(pt),!i())return;let e=Vt(p?.settings?.bubbleActivity||"normal");pt=setTimeout(()=>{if(!i()){Le();return}try{let o=Date.now(),G=p?.main||{},K=p?.settings||{};if(K.displayMode==="desktop")return;if(!Qt({isDragging:T.isDragging(),isDropping:We>o,isSleeping:G.status==="sleeping",isChatOpen:oe,isWaitingReply:ge,isApprovalActive:G.status==="waiting_approval",isAgentBusy:!!(G.active&&G.status!=="idle"&&G.status!=="bored"),isContextMenuOpen:!1,isHiddenByBlacklist:!1,isSettingsOpen:ot()})){G.active&&U!==0&&(U=0,H(!0));return}if(Se>o||o<P||M>28||w||o-c<1e4)return;if(Math.random()<.25){c=o;let me=Math.max(40,(Je?.clientWidth||500)-96),ce=I>me*.65?-1:I<36?1:Math.random()<.5?-1:1;U=ce,Re=ce>0;let te=Math.round(32+Math.random()*68);I=Math.max(18,Math.min(me,I+ce*te)),H(!0);let be=setInterval(()=>{if(!i()||U===0){clearInterval(be);return}u++,H(!1)},210);setTimeout(()=>{if(clearInterval(be),!i()){Le();return}U=0,H(!0)},1900)}else{c=o;let me=K.tonePreset||"catgirl",ce=mt[me]||mt.catgirl,te=Jt(ce,le);le={lastLine:te.text,lastPose:te.pose},S(te.pose||"happy",te.text,5600,"\u266A")}}finally{Pt()}},e)},at=function(){if(i())try{t({type:"pageTelemetry",...St()})}catch{}},Le=function(){if(!Lt){Lt=!0;try{pt&&clearTimeout(pt)}catch{}try{clearInterval(ea)}catch{}try{clearInterval(ta)}catch{}try{clearInterval(aa)}catch{}try{window.removeEventListener("focus",at)}catch{}try{window.removeEventListener("blur",at)}catch{}try{T.cleanup()}catch{}try{Mt.disconnect()}catch{}try{fe&&fe.removeEventListener("input",bt,!0)}catch{}try{y.removeAttribute("data-gp-live"),y.remove()}catch{}if(i()){try{document.getElementById(et)?.remove()}catch{}try{document.getElementById(ft)?.remove()}catch{}}}};if(window.__geminiComposerPet&&window.__geminiComposerPet.version===At)return window.__geminiComposerPet.setState(n),"already-mounted";try{window.__geminiComposerPet?.destroy?.()}catch{}try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(e=>{e.removeAttribute("data-gp-live"),e.remove()})}catch{}let r="gp-"+Math.random().toString(36).slice(2)+"-"+Date.now();window.__geminiComposerPetInst=r;let i=()=>window.__geminiComposerPetInst===r,m=a||{},A=[];setTimeout(()=>{try{for(let e of Object.values(m)){let o=new Image;o.src=e,typeof o.decode=="function"&&o.decode().catch(()=>{}),A.push(o)}}catch{}},80);let g=document.getElementById(ft);g||(g=document.createElement("style"),g.id=ft,document.head.appendChild(g)),g.textContent=It;let y=document.createElement("div");y.id="ag-gemini-pet-dock",y.setAttribute("data-ag-no-i18n",""),y.setAttribute("data-ag-owned","1"),y.setAttribute("data-gp-live","1"),y.setAttribute("data-gp-inst",r);let v=document.createElement("div");v.className="gp-toast",v.style.display="none",v.innerHTML='<div class="gp-toast-row"><span class="gp-toast-dot"></span><span class="gp-toast-txt"></span></div>';let Q=v.querySelector(".gp-toast-txt"),Z=document.createElement("div");Z.className="gp-stage";let Y=document.createElement("div");Y.className="gp-chibis",Y.style.display="none";let L=document.createElement("div");L.className="gp-main",L.title="\u6309\u4F4F\u62D6\u62FD(\u677E\u624B\u81EA\u7136\u4E0B\u843D \xB7 \u6447\u6643\u4F1A\u6655) \xB7 \u5355\u51FB\u8DA3\u5473\u52A8\u4F5C \xB7 \u53CC\u51FB\u6478\u5934 \xB7 \u53F3\u952E\u5207\u6362\u8DB4\u7740/\u7AD9\u7ACB";let J=document.createElement("div");J.className="gp-shadow";let ie=document.createElement("img");ie.alt="Gemini \u5A18";let F=document.createElement("div");F.className="gp-rig",F.style.display="none";let He=document.createElement("img");He.className="gp-rig-tail";let qe=document.createElement("img");qe.className="gp-rig-legl";let E=document.createElement("img");E.className="gp-rig-legr";let ee=document.createElement("img");ee.className="gp-rig-body",F.appendChild(He),F.appendChild(qe),F.appendChild(E),F.appendChild(ee);let ve=Yt({onHop:()=>{R.play("CHIME"),t({type:"interaction",kind:"props"}),S("happy","\u50CF\u7D20\u5C0F\u4F19\u4F34\u548C\u5C0F\u4ED9\u4EBA\u638C\u4E5F\u5728\u8F93\u5165\u6846\u966A\u7740\u4E3B\u4EBA\u55B5\u2726",2400,"\u2726")}}),s=document.createElement("div");s.className="gp-stack",s.style.display="none";let k={default:{accent:"#8FA2FF",soft:"rgba(143, 162, 255, 0.16)",ring:"rgba(143, 162, 255, 0.45)",fg:"#0f172a"},sakura:{accent:"#FF9EBB",soft:"rgba(255, 158, 187, 0.18)",ring:"rgba(255, 158, 187, 0.48)",fg:"#1f1020"},cyber:{accent:"#5EEAD4",soft:"rgba(94, 234, 212, 0.16)",ring:"rgba(94, 234, 212, 0.45)",fg:"#06201e"},moonlight:{accent:"#E8C987",soft:"rgba(232, 201, 135, 0.18)",ring:"rgba(232, 201, 135, 0.48)",fg:"#1e1608"}},x='<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 13V3.5M8 3.5L3.8 7.7M8 3.5L12.2 7.7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',z=document.createElement("div");z.className="gp-chat-pop",z.style.display="none",z.innerHTML='<div class="gp-chat-head"><span class="gp-chat-title"><span class="gp-chat-dot"></span><span class="gp-chat-name">\u539F\u7248\u732B\u5A18</span><span class="gp-chat-aff"></span></span><button type="button" class="gp-chat-close" title="\u6536\u8D77" aria-label="\u6536\u8D77">\xD7</button></div><div class="gp-chat-body">\u70B9\u6211\u804A\u804A\u8FD1\u51B5\uFF0C\u6216\u76F4\u63A5\u8F93\u5165 <code class="gp-cmd">/pat</code> <code class="gp-cmd">/loaf</code> <code class="gp-cmd">/sleep</code></div><form class="gp-chat-form"><input class="gp-chat-input" type="text" placeholder="\u8DDF Gemini \u5A18\u8BF4\u70B9\u5565..." /><button class="gp-chat-send" type="submit" title="\u53D1\u9001" aria-label="\u53D1\u9001">'+x+"</button></form>";let Ge=z.querySelector(".gp-chat-name"),Xe=z.querySelector(".gp-chat-aff"),xe=z.querySelector(".gp-chat-body"),_e=z.querySelector(".gp-chat-input"),Ve=z.querySelector(".gp-chat-form"),D=z.querySelector(".gp-chat-send");_e?.addEventListener("input",Qe);let pe=document.createElement("span");pe.className="gp-fx",pe.style.display="none";let W=document.createElement("div");W.className="gp-chips",W.style.display="none",v.appendChild(W);let Be=!1,de="",ne=null;v.addEventListener("mouseenter",()=>{Be=!0}),v.addEventListener("mouseleave",()=>{Be=!1}),L.appendChild(J),L.appendChild(ie),L.appendChild(F),L.appendChild(pe),Z.appendChild(Y),Z.appendChild(ve),Z.appendChild(L),y.appendChild(s),y.appendChild(z),y.appendChild(v),y.appendChild(Z);let Pe="",Ke="",we="",Ie=new Map,p=n,R=Ut({isEnabled:()=>p?.settings?.soundEnabled!==!1}),oe=!1,ke="",Ne="",ge=!1,B="",le={lastLine:"",lastPose:""},Se=0,Oe=!1,I=54,M=0,w="",N="",Me="",ze="",P=0,U=0,We=0,Re=!1,tt="",Je=null,fe=null,l=[],c=Date.now(),u=0,O=null,j=null,C=!1,Fe=0,T=null;v.addEventListener("click",e=>{e.stopPropagation(),!(T.isDragging()||p?.main?.status==="waiting_approval")&&rt(!oe)}),z.querySelector(".gp-chat-close")?.addEventListener("click",e=>{e.stopPropagation(),rt(!1)}),Ve?.addEventListener("submit",e=>{e.preventDefault(),e.stopPropagation();let o=String(_e?.value||"").trim();!o||ge||(R.unlock(),ge=!0,B="",D&&(D.disabled=!0),xe&&(xe.textContent="\u6211: "+o+`

Gemini \u5A18: \u2026`),_e&&(_e.value=""),Qe(),t({type:"chatSend",sessionId:ke||void 0,message:o}))}),T=Ht({dock:y,mainEl:L,mainImgEl:ie,shadowEl:J,rigEl:F,rigTailEl:He,rigLegLEl:qe,rigLegREl:E,rigBodyEl:ee,toastEl:v,toastTxtEl:Q,fxEl:pe,sprites:m,getState:()=>p,isAlive:i,getCustomRight:()=>I,setCustomRight:e=>{I=e},getCustomLift:()=>M,setCustomLift:e=>{M=e},getManualPose:()=>w,setManualPose:e=>{w=e},getFlipLeft:()=>Re,setFlipLeft:e=>{Re=e},setWalkingDir:e=>{U=e},getCurrentAnchor:()=>Je,setLastActivityAt:e=>{c=e},getLastMainFile:()=>Pe,setLastMainFile:e=>{Pe=e},getQuotaInfo:()=>O,render:e=>H(e),setTempReaction:S,triggerHeadpat:dt,onSound:e=>R.play(e),onInteraction:(e,o)=>t({type:"interaction",kind:e,detail:o}),onAmbientPoke:e=>t({type:"ambientPoke",kind:e}),onLandBounce:e=>{R.play("BOING"),We=Date.now()+e,H(!0),setTimeout(()=>{We=0,H(!0)},e+20)}});let $e=null;$e=Wt({getState:()=>p,sendCmd:t,getQuotaThreshold:Et,getQuotaInfo:()=>O,reEvaluateQuota:()=>{C=!1,j&&ht(j)},getManualPose:()=>w,setManualPose:e=>{w=e,M=0},resetPetPosition:()=>{I=54,M=0,w="",N="",P=0},render:e=>H(e)});let ea=setInterval(()=>{if(!i()){Le();return}if((p?.settings||{}).displayMode==="desktop"||T.isDragging()||Se>Date.now()||Date.now()<P||w)return;((p?.main?.status||"idle")==="idle"||U!==0)&&(u++,H(!1))},850),pt=null;Pt();let Mt=new MutationObserver(()=>{if(!i()){Le();return}d(),y.isConnected||H(!0),!T.isDragging()&&ot()&&$e.ensureSettingsMounted()});Mt.observe(document.body,{childList:!0,subtree:!0});async function yt(){let e=await Dt();e&&ht(e)}let ta=setInterval(()=>{if(!i()){Le();return}yt()},15e3);setTimeout(()=>{if(!i()){Le();return}yt()},1500);let aa=setInterval(at,2500);window.addEventListener("focus",at),window.addEventListener("blur",at),setTimeout(at,600);let Lt=!1,Ct=0,Tt=0;return window.__geminiComposerPet={version:At,setState(e){if(!i()){Le();return}if(T.isDragging()){p=e;return}p=e;let o=Date.now();e?.visionResult?.ts&&e.visionResult.ts!==Ct?(Ct=e.visionResult.ts,S("vision",e.visionResult.text,8e3,"\u{1F440}")):e?.energy?.breakDue&&o-Tt>6e5?(Tt=o,S("pomodoro","\u4E3B\u4EBA\u5DF2\u7ECF\u8FDE\u7EED\u4E13\u6CE8 "+e.energy.workMinutes+" \u5206\u949F\u5566\uFF0C\u8D77\u8EAB\u559D\u53E3\u6C34\u4F38\u4E2A\u61D2\u8170\u55B5\u{1F4A7}",7500,"\u{1F4A7}")):H(!1),ot()&&$e.ensureSettingsMounted()},setPose(e){return w=e||"",M=0,H(!0),w},playAction(e){return e==="drink"?S("drink","\u5428\u5428\u5428\uFF5E\u8865\u6EE1\u80FD\u91CF\u7EE7\u7EED\u5E72\u6D3B\uFF01",3200,"\u{1F4A7}"):e==="stretch"?S("stretch","\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726"):e==="dizzy"?S("dizzy","\u55B5\u545C\u545C\u2026\u6655\u5934\u8F6C\u5411\u4E86 >_<",3600,"\u{1F4AB}"):e==="loaf"?(w="loaf",M=0,N="",P=0,H(!0)):e==="stand"&&(I=54,w="",M=0,N="",P=0,T.setShakeScore(0),y.style.transform="",y.style.transition="",H(!0)),!0},mountSettings(){return $e.ensureSettingsMounted()},checkQuota(e){return e?ht(e):yt().then(()=>O)},onChatEvent(e){if(!(!i()||!e||typeof e!="object")){if(e.type==="start"){!ke&&e.sessionId&&(ke=e.sessionId),e.requestId&&(Ne=e.requestId);return}if(!(e.sessionId&&ke&&e.sessionId!==ke)&&!(e.requestId&&Ne&&e.requestId!==Ne))if(e.type==="mood"&&e.mood)S(e.mood,B||"\u2026",6500,"\u2726"),R.play(e.mood==="redhot"||e.mood==="puffed"?"ANGRY":"CHIME");else if(e.type==="delta"&&e.text)B+=e.text,xe&&(xe.textContent=B);else if(e.type==="done"){ge=!1,D&&(D.disabled=!1);let o=String(e.text||B||"").trim();xe&&o&&(xe.textContent=o),e.mood&&o&&S(e.mood,o,5600,"\u2726"),R.play("SPARKLE")}else e.type==="error"&&(ge=!1,D&&(D.disabled=!1),xe&&(xe.textContent="\u521A\u521A\u8D70\u795E\u4E86\u4E00\u4E0B\uFF0C\u518D\u8BF4\u4E00\u904D\u597D\u4E0D\u597D\u55B5~"))}},getTelemetry(){return St()},tryClickApproval(e){return Ot(e)},getDebugState(){return{version:At,spriteCount:Object.keys(m).length,dockCount:document.querySelectorAll("#ag-gemini-pet-dock").length,customRightPx:I,customLiftPx:M,manualPose:w,tempMood:N,shakeScore:T.getShakeScore(),dragging:T.isDragging(),quotaInfo:O}},destroy:Le},H(!0),ot()&&$e.ensureSettingsMounted(),"mounted"}catch(r){return"err:"+String(r&&r.stack?r.stack:r)}}if(typeof window<"u"&&window.__GP_BOOT_STATE__){let a=ha(window.__GP_BOOT_SPRITES__,window.__GP_BOOT_STATE__);window.__GP_BOOT_RESULT__=a}})();
