(()=>{var Lt="ag-gemini-pet-composer-css",na=`
@keyframes gpFloat { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-4px); } }
@keyframes gpRigPendulum {
  0% { transform: rotate(-3deg) translateY(0px); }
  50% { transform: rotate(0deg) translateY(-1.5px); }
  100% { transform: rotate(3deg) translateY(0px); }
}
@keyframes gpRigKickL {
  0%, 100% { transform: rotate(9deg); }
  50% { transform: rotate(-7deg); }
}
@keyframes gpRigKickR {
  0%, 100% { transform: rotate(-7deg); }
  50% { transform: rotate(9deg); }
}
@keyframes gpRigTail {
  0% { transform: rotate(-8deg); }
  100% { transform: rotate(8deg); }
}
#ag-gemini-pet-dock .gp-rig {
  position: relative;
  width: 100%;
  height: 100%;
  pointer-events: none;
  transform-origin: center 14%;
  animation: gpRigPendulum 0.65s ease-in-out infinite alternate;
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
  animation: gpRigTail 0.38s ease-in-out -0.08s infinite alternate;
}
#ag-gemini-pet-dock .gp-rig-legl {
  z-index: 2;
  transform-origin: 41.5% 73.2%;
  animation: gpRigKickL 0.48s cubic-bezier(0.37, 0, 0.63, 1) infinite;
}
#ag-gemini-pet-dock .gp-rig-legr {
  z-index: 2;
  transform-origin: 57.2% 72.9%;
  animation: gpRigKickR 0.48s cubic-bezier(0.37, 0, 0.63, 1) infinite;
}
#ag-gemini-pet-dock .gp-rig-body {
  z-index: 3;
}
@keyframes gpLoafBreath { 0%,100% { transform: translateY(3px) scaleY(1) scaleX(1); } 50% { transform: translateY(4.5px) scaleY(0.96) scaleX(1.04); } }
@keyframes gpZeroG { 0%,100% { transform: translateY(-2px) rotate(-2deg); } 50% { transform: translateY(-8px) rotate(2deg); } }
@keyframes gpDizzyWobble { 0%,100% { transform: rotate(-6deg) translateX(-2px); } 50% { transform: rotate(6deg) translateX(2px); } }
@keyframes gpBounceLand {
  0% { transform: translateY(0px) scaleX(1) scaleY(1); }
  24% { transform: translateY(3px) scaleX(1.12) scaleY(0.87); }
  56% { transform: translateY(-4px) scaleX(0.96) scaleY(1.05); }
  80% { transform: translateY(1px) scaleX(1.03) scaleY(0.98); }
  100% { transform: translateY(0px) scaleX(1) scaleY(1); }
}
@keyframes gpShadowLand {
  0% { transform: scaleX(1) scaleY(1); opacity: 0.85; }
  24% { transform: scaleX(1.18) scaleY(1.15); opacity: 0.96; }
  56% { transform: scaleX(0.84) scaleY(0.85); opacity: 0.62; }
  80% { transform: scaleX(1.04) scaleY(1.04); opacity: 0.88; }
  100% { transform: scaleX(1) scaleY(1); opacity: 0.85; }
}
@keyframes gpShadowJump {
  0%, 100% { transform: scaleX(1) scaleY(1); opacity: 0.82; }
  15% { transform: scaleX(1.08) scaleY(1.06); opacity: 0.92; }
  42% { transform: scaleX(0.76) scaleY(0.8); opacity: 0.48; }
  72% { transform: scaleX(1.06) scaleY(1.05); opacity: 0.9; }
}
@keyframes gpWalkBob { 0%,100% { transform: translateY(0px) rotate(-2deg); } 50% { transform: translateY(-3px) rotate(2deg); } }
@keyframes gpJump {
  0%, 100% { transform: translateY(0px) scaleX(1) scaleY(1); }
  15% { transform: translateY(2px) scaleX(1.06) scaleY(0.94); }
  42% { transform: translateY(-8px) scaleX(0.96) scaleY(1.05); }
  72% { transform: translateY(2px) scaleX(1.05) scaleY(0.95); }
  88% { transform: translateY(-1px) scaleX(0.99) scaleY(1.01); }
}
@keyframes gpPraiseLean { 0%,100% { transform: translate(0px,0px) rotate(1deg); } 50% { transform: translate(3px,-2px) rotate(4deg); } }
@keyframes gpChibi { 0%,100% { transform: translateY(0px) rotate(-1.5deg); } 50% { transform: translateY(-3px) rotate(1.5deg); } }
@keyframes gpPatHand { 0%,100% { transform: translateY(0px) rotate(-6deg); } 40%,55% { transform: translateY(5px) rotate(4deg); } }
@keyframes gpHeartRise { 0% { opacity: 0; transform: translateY(4px) scale(0.7); } 45% { opacity: 1; } 100% { opacity: 0; transform: translateY(-18px) scale(1.18); } }
@keyframes gpToastPop {
  0% { opacity: 0; transform: translateY(4px); }
  100% { opacity: 1; transform: translateY(0); }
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
  transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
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
  overflow-wrap: anywhere;
  animation: gpToastPop 200ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
#ag-gemini-pet-dock .gp-toast[data-mood="warn"] {
  border-color: rgba(245, 158, 11, 0.42);
  background: rgba(24, 24, 27, 0.94);
}
#ag-gemini-pet-dock .gp-toast[data-mood="warn"] .gp-toast-dot {
  background: #fbbf24;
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
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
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
  transform-origin: center bottom;
}
#ag-gemini-pet-dock .gp-main.gp-loaf {
  transform-origin: center bottom;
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
  transform-origin: center bottom;
  animation: gpBounceLand 0.42s cubic-bezier(0.22, 1, 0.36, 1) 1;
}
@keyframes gpCodingTap {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-1.5px); }
}
#ag-gemini-pet-dock .gp-main.gp-coding > img {
  animation: gpCodingTap 0.36s ease-in-out infinite;
}
#ag-gemini-pet-dock .gp-main.gp-happy { animation: gpJump 0.95s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
#ag-gemini-pet-dock .gp-main.gp-praising { animation: gpPraiseLean 0.85s ease-in-out infinite; }
#ag-gemini-pet-dock .gp-main:active { cursor: grabbing; }
#ag-gemini-pet-dock .gp-main.gp-flip-left > img,
#ag-gemini-pet-dock .gp-main.gp-flip-left > .gp-rig {
  transform: scaleX(-1);
}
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
  transform-origin: center center;
  transition: opacity 0.2s, transform 0.2s;
}
#ag-gemini-pet-dock .gp-main.gp-land .gp-shadow {
  animation: gpShadowLand 0.42s cubic-bezier(0.22, 1, 0.36, 1) 1;
}
#ag-gemini-pet-dock .gp-main.gp-happy .gp-shadow {
  animation: gpShadowJump 0.95s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
#ag-gemini-pet-dock .gp-chibi {
  width: 46px;
  height: 52px;
  transform-origin: center bottom;
  animation: gpChibi 2.4s ease-in-out infinite;
  position: relative;
}
#ag-gemini-pet-dock .gp-chibi.gp-praised {
  animation: gpJump 0.78s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  filter: drop-shadow(0 0 8px rgba(251, 191, 36, 0.7));
}
#ag-gemini-pet-dock .gp-pat-hand {
  position: absolute;
  left: 50%;
  top: -12px;
  width: 24px;
  height: 20px;
  margin-left: -12px;
  transform-origin: 75% 80%;
  animation: gpPatHand 0.48s ease-in-out infinite;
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
#ag-gemini-pet-dock .gp-main > img, #ag-gemini-pet-dock .gp-chibi > img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center bottom;
  transform-origin: center bottom;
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
  background: rgba(24, 24, 27, 0.90);
  color: #e4e4e7;
  border: 1px solid rgba(255, 255, 255, 0.10);
  border-radius: 999px;
  padding: 2px 7px;
  max-width: 108px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-bottom: 3px;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.36);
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
  --gps-swatch-ring: rgba(255, 255, 255, 0.14);
  container-type: inline-size;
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
  --gps-swatch-ring: rgba(0, 0, 0, 0.14);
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
  box-shadow: 0 0 0 2px var(--gps-swatch-ring);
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
#ag-gemini-pet-settings-sec .gps-skin-card:focus-visible,
#ag-gemini-pet-settings-sec .gps-btn:focus-visible,
#ag-gemini-pet-settings-sec .gps-ghost-btn:focus-visible,
#ag-gemini-pet-settings-sec .gps-toggle:focus-visible,
#ag-gemini-pet-settings-sec .gps-fact-del:focus-visible,
#ag-gemini-pet-settings-sec .gps-subfold > summary:focus-visible {
  outline: 2px solid var(--pet-accent);
  outline-offset: 2px;
}
@container (max-width: 520px) {
  #ag-gemini-pet-settings-sec .gps-row {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }
  #ag-gemini-pet-settings-sec .gps-dual {
    grid-template-columns: 1fr;
  }
  #ag-gemini-pet-settings-sec .gps-toggle-pair {
    justify-content: flex-start;
    flex-wrap: wrap;
  }
  #ag-gemini-pet-settings-sec .gps-seg {
    max-width: 100%;
  }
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
  overflow-wrap: anywhere;
}
#ag-gemini-pet-dock .gp-chat-q {
  font-size: 12px;
  color: rgba(226, 232, 248, 0.72);
  margin-bottom: 6px;
  padding-bottom: 6px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
}
#ag-gemini-pet-dock .gp-chat-a {
  color: #EEF0F8;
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
  gap: 6px;
  width: 280px;
  margin-bottom: 6px;
  pointer-events: auto;
  font-family: "Segoe UI", "Microsoft YaHei", system-ui, sans-serif;
}
#ag-gemini-pet-dock .gp-card {
  background: rgba(24, 24, 27, 0.94);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  color: #f4f4f5;
  border: 1px solid rgba(255, 255, 255, 0.10);
  border-radius: 12px;
  padding: 8px 10px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 8px 20px -6px rgba(0, 0, 0, 0.55);
  cursor: pointer;
  transition: border-color 140ms ease, background-color 140ms ease;
}
#ag-gemini-pet-dock .gp-card:hover {
  border-color: rgba(255, 255, 255, 0.22);
  background: rgba(28, 28, 32, 0.96);
}
#ag-gemini-pet-dock .gp-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 10.5px;
  margin-bottom: 3px;
}
#ag-gemini-pet-dock .gp-card-proj {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  font-weight: 600;
  color: #f4f4f5;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
#ag-gemini-pet-dock .gp-card-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  flex-shrink: 0;
}
#ag-gemini-pet-dock .gp-card-meta {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
  color: #71717a;
}
#ag-gemini-pet-dock .gp-card-kind {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 9.5px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(245, 158, 11, 0.14);
  color: #fbbf24;
  border: 1px solid rgba(245, 158, 11, 0.24);
}
#ag-gemini-pet-dock .gp-card-kind svg {
  width: 10px;
  height: 10px;
  flex-shrink: 0;
}
#ag-gemini-pet-dock .gp-card-kind.plan {
  background: rgba(161, 161, 170, 0.14);
  color: #e4e4e7;
  border-color: rgba(255, 255, 255, 0.14);
}
#ag-gemini-pet-dock .gp-card-kind.done {
  background: rgba(34, 197, 94, 0.14);
  color: #86efac;
  border-color: rgba(34, 197, 94, 0.24);
}
#ag-gemini-pet-dock .gp-card-del {
  border: none;
  background: transparent;
  color: #71717a;
  cursor: pointer;
  font-size: 12px;
  padding: 0 2px;
  line-height: 1;
  transition: color 140ms ease;
}
#ag-gemini-pet-dock .gp-card-del:hover { color: #f4f4f5; }
#ag-gemini-pet-dock .gp-card-sum {
  font-size: 11px;
  line-height: 1.4;
  color: #a1a1aa;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
#ag-gemini-pet-dock .gp-card-acts { display: flex; gap: 6px; margin-top: 6px; }
#ag-gemini-pet-dock .gp-card-act {
  border-radius: 7px;
  font-size: 10.5px;
  font-weight: 600;
  padding: 3px 10px;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.08);
  color: #e4e4e7;
  border: 1px solid rgba(255, 255, 255, 0.16);
  transition: background-color 140ms ease, border-color 140ms ease, opacity 140ms ease;
}
#ag-gemini-pet-dock .gp-card-act:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.14);
}
#ag-gemini-pet-dock .gp-card-act:disabled { opacity: 0.5; cursor: default; }
#ag-gemini-pet-dock .gp-card-act.allow {
  background: rgba(34, 197, 94, 0.18);
  color: #86efac;
  border: 1px solid rgba(34, 197, 94, 0.34);
}
#ag-gemini-pet-dock .gp-card-act.allow:hover:not(:disabled) {
  background: rgba(34, 197, 94, 0.28);
}
#ag-gemini-pet-dock .gp-card-act.reject {
  background: rgba(239, 68, 68, 0.16);
  color: #fca5a5;
  border: 1px solid rgba(239, 68, 68, 0.32);
}
#ag-gemini-pet-dock .gp-card-act.reject:hover:not(:disabled) {
  background: rgba(239, 68, 68, 0.26);
}
#ag-gemini-pet-dock .gp-stack-more {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 10px;
  color: #d4d4d8;
  background: rgba(24, 24, 27, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 999px;
  padding: 3px 10px;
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
  background: rgba(255, 255, 255, 0.14);
  border-color: rgba(255, 255, 255, 0.28);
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
  color: #f4f4f5;
  background: rgba(24, 24, 27, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 999px;
  padding: 1px 6px;
  pointer-events: none;
  z-index: 8;
}
@media (prefers-reduced-motion: reduce) {
  #ag-gemini-pet-dock,
  #ag-gemini-pet-dock * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
`;var ut="ag-gemini-pet-settings-sec",Da=new Set(["Appearance","\u5916\u89C2","\u5916\u89C0","\u5916\u89B3","General","\u901A\u7528","\u4E00\u822C"]);function ra(){let t=Array.from(document.querySelectorAll('[data-testid="agent-input-box"] .surface-composer-card')).filter(i=>!i.closest('[data-testid="subagent-tab-conversation"]')),n=t.find(i=>i.offsetWidth>0&&i.offsetHeight>0);if(n||t[0])return n||t[0];let p=Array.from(document.querySelectorAll('[data-testid="agent-input-box"]')).filter(i=>!i.closest('[data-testid="subagent-tab-conversation"]'));return p.find(i=>i.offsetWidth>0&&i.offsetHeight>0)||p[0]||null}function pa(t){return t?t.closest('[data-testid="agent-input-box"]')||t:null}function kt(){return!!document.querySelector('[role="dialog"]')}function la(){let t=null;for(let i of document.querySelectorAll('[role="dialog"] h2'))if(Da.has((i.textContent||"").trim())&&(t=i.closest("div.p-6")||i.parentElement?.parentElement,t))break;if(!t)return null;let n=Array.from(t.querySelectorAll("div.space-y-2")).filter(i=>!i.id.startsWith("ag-cs-")&&i.id!==ut&&!i.parentElement?.closest("div.space-y-2")),p=n[n.length-1];return{panel:t,mountParent:p?.parentElement||t}}async function ca(){try{let t=null;return typeof window.agPulseHost?.getMetrics=="function"&&(t=await window.agPulseHost.getMetrics({force:!1}).catch(()=>null)),!t&&typeof window.__agPrismMetricsBridge?.getMetrics=="function"&&(t=await window.__agPrismMetricsBridge.getMetrics({force:!1}).catch(()=>null)),t}catch{return null}}var Fa=/^(Allow|Allow Once|Always Allow|Approve|Accept|Accept all|Proceed|Run|Run command|Confirm|允许|仅此次允许|始终允许|同意|批准|继续执行|运行|执行|确定|确认)(\s.*)?$/i,oa=/^(Always Allow|始终允许)(\s.*)?$/i,Na=/^(Reject|Deny|Decline|Cancel|Skip|拒绝|取消|跳过)(\s.*)?$/i,Oa=/^Cancel\s*\(Ctrl/i,Ya=/^(Proceed|Proceed with plan|Approve plan|Accept plan|批准方案|同意方案|确认执行|继续执行)$/i;function nt(t){return(t?.textContent||t?.getAttribute?.("aria-label")||t?.getAttribute?.("title")||"").replace(/\s+/g," ").trim()}function da(t){if(!t||t.disabled||t.getAttribute?.("aria-disabled")==="true"||t.closest("#ag-gemini-pet-dock")||t.closest('[role="dialog"]')||t.closest(".agy-aux-tab")||t.closest('[data-testid="background-task-row"]'))return!1;let n=t.getBoundingClientRect();return n.width>8&&n.height>8}function ga(){try{let t=Array.from(document.querySelectorAll('button, [role="button"]')).filter(da),n=t.filter(v=>Fa.test(nt(v))),p=t.filter(v=>{let b=nt(v);return Na.test(b)&&!Oa.test(b)}),i=new Map;for(let v of n){let b=v.parentElement,f=b?.parentElement,k=f&&f!==document.body&&f!==document.documentElement?f:null,F=(b?p.find(ee=>b.contains(ee)):null)||(k?p.find(ee=>k.contains(ee)):null);if(!F)continue;let K=i.get(F);(!K||oa.test(nt(K.allowBtn))&&!oa.test(nt(v)))&&i.set(F,{allowBtn:v,rejectBtn:F})}let r=Array.from(i.values());if(r.length===1)return{found:!0,unique:!0,allowBtn:r[0].allowBtn,rejectBtn:r[0].rejectBtn,allowLabel:nt(r[0].allowBtn).slice(0,24),rejectLabel:nt(r[0].rejectBtn).slice(0,24)};if(r.length>1)return{found:!0,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}catch{}return{found:!1,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}function ua(){try{let n=Array.from(document.querySelectorAll('button, [role="button"]')).filter(da).filter(p=>Ya.test(nt(p)));if(n.length===1)return{found:!0,unique:!0,proceedBtn:n[0],proceedLabel:nt(n[0]).slice(0,24)};if(n.length>1)return{found:!0,unique:!1,proceedBtn:null,proceedLabel:""}}catch{}return{found:!1,unique:!1,proceedBtn:null,proceedLabel:""}}function fa(t,n="approval"){let p=ga(),i=null,r="not_found";if(p.found&&p.unique?i=t==="reject"?p.rejectBtn:p.allowBtn:p.found&&(r="not_unique"),!i&&n==="plan_review"&&t!=="reject"){let v=ua();v.found&&v.unique?i=v.proceedBtn:v.found&&(r="not_unique")}if(!i)return{clicked:!1,reason:r};if(i.disabled||i.getAttribute?.("aria-disabled")==="true")return{clicked:!1,reason:"disabled"};try{try{i.focus?.({preventScroll:!0})}catch{}return i.click(),{clicked:!0,label:nt(i).slice(0,24)}}catch{return{clicked:!1,reason:"click_error"}}}function Gt(){let t=ga(),n=ua(),p=0;try{let i=document.querySelectorAll('[data-testid*="approval" i], [aria-label*="Waiting" i], [aria-label*="Approval" i]');for(let r of i)!r.closest("#ag-gemini-pet-dock")&&r.offsetWidth>0&&r.offsetHeight>0&&(p+=1)}catch{}return{hasFocus:typeof document.hasFocus=="function"?document.hasFocus():!0,title:document.title||"",visibleApproval:{found:t.found,unique:t.unique,allowLabel:t.allowLabel,rejectLabel:t.rejectLabel},visiblePlan:{found:n.found,unique:n.unique,proceedLabel:n.proceedLabel},sidebarPendingCount:p}}function ma({onHop:t}){let n=document.createElement("div");return n.className="gp-props",n.title="\u50CF\u7D20\u5C0F\u4F19\u4F34 & \u5C0F\u4ED9\u4EBA\u638C\u76C6\u683D \xB7 \u70B9\u4E00\u70B9\u4E00\u8D77\u8E66\u54D2\u55B5",n.innerHTML='<svg class="gp-pix-buddy" viewBox="0 0 18 14" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="11" height="8" fill="#d97757" /><rect x="1" y="6" width="2" height="1" fill="#d97757" /><rect x="2" y="7" width="1" height="1" fill="#d97757" /><rect x="1" y="8" width="2" height="1" fill="#d97757" /><rect x="14" y="7" width="3" height="2" fill="#d97757" /><rect x="6" y="4" width="1" height="3" fill="#18181b" /><rect x="10" y="4" width="1" height="3" fill="#18181b" /><rect x="4" y="10" width="1" height="4" fill="#d97757" /><rect x="6" y="10" width="1" height="4" fill="#d97757" /><rect x="10" y="10" width="1" height="4" fill="#d97757" /><rect x="12" y="10" width="1" height="4" fill="#d97757" /></svg><div class="gp-pix-catwrap"><svg class="gp-pix-cat" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="1" width="1" height="2" fill="#9b7ede" /><rect x="3" y="2" width="1" height="1" fill="#9b7ede" /><rect x="11" y="1" width="1" height="2" fill="#9b7ede" /><rect x="10" y="2" width="1" height="1" fill="#9b7ede" /><rect x="2" y="3" width="10" height="8" fill="#9b7ede" /><rect x="4" y="5" width="1" height="3" fill="#18181b" /><rect x="9" y="5" width="1" height="3" fill="#18181b" /><rect x="12" y="9" width="2" height="1" fill="#8b5cf6" /><rect x="13" y="4" width="1" height="5" fill="#8b5cf6" /><rect x="3" y="11" width="1" height="4" fill="#9b7ede" /><rect x="5" y="11" width="1" height="4" fill="#9b7ede" /><rect x="8" y="11" width="1" height="4" fill="#9b7ede" /><rect x="10" y="11" width="1" height="4" fill="#9b7ede" /></svg><svg class="gp-pix-cactus" viewBox="0 0 10 12" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="2" height="6" fill="#4ade80" /><rect x="5" y="3" width="1" height="5" fill="#86efac" /><rect x="1" y="4" width="1" height="3" fill="#4ade80" /><rect x="2" y="6" width="1" height="1" fill="#4ade80" /><rect x="7" y="5" width="1" height="2" fill="#22c55e" /><rect x="6" y="6" width="1" height="1" fill="#22c55e" /><rect x="1" y="8" width="8" height="1" fill="#a16207" /><rect x="2" y="9" width="6" height="2" fill="#854d0e" /><rect x="3" y="11" width="4" height="1" fill="#713f12" /></svg></div>',n.addEventListener("click",p=>{p.stopPropagation(),n.classList.remove("gp-props-hop"),n.offsetWidth,n.classList.add("gp-props-hop"),setTimeout(()=>n.classList.remove("gp-props-hop"),520),typeof t=="function"&&t()}),n}var ba=["\u55B5\uFF01\uFF1F\u5E72\u561B\u7A81\u7136\u6233\u6211\u5440\uFF5E","\uFF08\u8033\u6735\u6296\u4E86\u6296\uFF09\u5728\u5F85\u547D\u5462\u55B5\u2726","\u8981\u6478\u5934\u8BF7\u53CC\u51FB\uFF0C\u8981\u6362\u5730\u65B9\u5C31\u62CE\u8D77\u6211\u62D6\u8D70\u55B5\uFF5E","\u266A \u5C3E\u5DF4\u501F\u4F60\u634F\u4E00\u79D2\uFF0C\u4E0D\u8BB8\u62FD\u592A\u7528\u529B\uFF01","\u4E3B\u4EBA\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8BB0\u5F97\u591A\u559D\u6C34\u55B5\u{1F4A7}"];function ha({dock:t,mainEl:n,mainImgEl:p,shadowEl:i,rigEl:r,rigTailEl:v,rigLegLEl:b,rigLegREl:f,rigBodyEl:k,toastEl:F,toastTxtEl:K,fxEl:ee,sprites:x,getState:re,isAlive:ne,getCustomRight:we,setCustomRight:ke,getCustomLift:tt,setCustomLift:Ne,getManualPose:L,setManualPose:de,getFlipLeft:j,setFlipLeft:s,setWalkingDir:m,getCurrentAnchor:S,setLastActivityAt:at,getLastMainFile:H,setLastMainFile:Oe,getQuotaInfo:ot,render:Re,setTempReaction:Se,triggerHeadpat:Qe,onLandBounce:Me,onSound:R,onInteraction:Ye,onAmbientPoke:rt,isAiActive:pt}){let te=!1,U=!1,Je=0,We=0,Ke=54,l=0,X=0,V=0,Ae=0,Ue=0,oe=0,ge=0,ze=0,N=0,G="",lt=440,z=0,C=null,A=null,O=0,$e="";function je(){let g=re()?.settings?.skin;return g&&g!=="default"?g:"default"}function Q(g){if(g==="default")return!!(x["rig-body.webp"]&&x["rig-leg-l.webp"]);let y="skins/"+g+"/";return!!(x[y+"rig-body.webp"]&&x[y+"rig-leg-l.webp"])}function J(g){let y=je();if(y!=="default"){let pe="skins/"+y+"/";return x[pe+g]||x[pe+"float.webp"]||x[pe+"idle.webp"]||x[g]||x["idle.webp"]||""}return x[g]||x["idle.webp"]||""}function he(g){let y=je();!g&&y===$e||($e=y,G="",v.src=J("rig-tail.webp"),b.src=J("rig-leg-l.webp"),f.src=J("rig-leg-r.webp"),k.src=J("rig-body.webp"))}he(!0);function ve(g){if(N>=9)return{key:"redhot",file:"redhot.webp",toast:"\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",fx:"\u{1F4A2}",useRig:!1};if(N>=5)return{key:"dizzy",file:"dizzy.webp",toast:"\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",fx:"\u{1F4AB}",useRig:!1};if(g-Ae<220)return{key:"surprised",file:"surprised.webp",toast:"\u55B5\uFF01\uFF1F\u7A81\u7136\u88AB\u4E3B\u4EBA\u62CE\u8D77\u6765\u4E86\uFF01",fx:"\u2757",useRig:!1};let y=(g-Ae-220)%1050>560;return{key:y?"rig-squint":"rig-open",file:y?"rig-body-squint.webp":"rig-body.webp",toast:y?"\u545C\u54C7\u54C7\u5FEB\u653E\u624B\u561B\uFF1E\uFE4F\uFF1C\uFF08\u5C0F\u811A\u4E71\u8E6C\u4E2D\uFF09":"\u88AB\u4E3B\u4EBA\u63D0\u6E9C\u8D77\u6765\u5566\u55B5\uFF01\u5FEB\u653E\u6211\u56DE\u53BB\uFF5E\u{1F4A6}",fx:y?"\u{1F4A2}":"\u{1F4A6}",useRig:!0}}function Ie(){if(z=0,!ne()||!te||!U)return;he(!1),ge+=(ze-ge)*.28,ze*=.85,Math.abs(ge)<.05&&Math.abs(ze)<.05&&(ge=0,ze=0);let g=Date.now(),y=ve(g),pe=je(),h=Q(pe),ue=y.useRig&&!h?"float.webp":y.file;t.style.transform="translate3d("+X.toFixed(1)+"px,"+V.toFixed(1)+"px,0)",n.style.transform="rotate("+ge.toFixed(1)+"deg) scale(1.04)",y.useRig&&h?(p.style.display!=="none"&&(p.style.display="none"),r.style.display!==""&&(r.style.display=""),p.style.transform=""):(r.style.display!=="none"&&(r.style.display="none"),p.style.display!==""&&(p.style.display=""),p.style.transform=j()?"scaleX(-1)":"");let P=pe+":"+y.key;if(P!==G){G=P;let ae=J(ue);y.useRig&&h&&ae?k.src=ae:ae&&(Oe(pe+":"+ue),p.src=ae),F.style.display="",F.setAttribute("data-mood",y.key==="redhot"||y.key==="dizzy"?"warn":y.useRig?"praise":"soft"),K.textContent=y.toast,y.fx?(ee.style.display="",ee.textContent=y.fx):ee.style.display="none"}te&&U&&(z=requestAnimationFrame(Ie))}function Ee(){!z&&te&&U&&(z=requestAnimationFrame(Ie))}let W=g=>{g.button===0&&(g.preventDefault(),g.stopPropagation(),C&&(clearTimeout(C),C=null),t.style.transition="",t.style.transform="",te=!0,U=!1,Je=g.clientX,We=g.clientY,X=0,V=0,Ue=g.clientX,oe=0,ge=0,ze=0,N=0,Ke=we(),l=tt(),lt=Math.max(20,(S()?.clientWidth||520)-84),Ae=Date.now(),at(Ae),m(0))},it=g=>{if(!te)return;let y=g.clientX-Je,pe=g.clientY-We;if(!U&&Math.hypot(y,pe)>5){U=!0,A&&(clearTimeout(A),A=null),t.classList.add("gp-no-trans"),G="",n.className="gp-main gp-dragged",i.style.display="none";try{R?.("BOING")}catch{}try{Ye?.("drag")}catch{}}if(!U)return;let h=Math.max(4,Math.min(lt,Ke-y)),ue=Math.max(-16,Math.min(260,l-pe));X=Ke-h,V=-(ue-l);let P=g.clientX-Ue;Ue=g.clientX,Math.abs(P)>7&&Math.abs(oe)>7&&P>0!=oe>0?N=Math.min(14,N+2):Math.abs(P)<2&&(N=Math.max(0,N-.15)),Math.abs(P)>2&&(oe=P,s(P<-3)),ze=Math.max(-18,Math.min(18,-P*.72)),Ee()},Te=g=>{if(!te)return;z&&(cancelAnimationFrame(z),z=0);let y=U||g&&typeof g.clientX=="number"&&Math.hypot(g.clientX-Je,g.clientY-We)>=5,pe=Math.max(20,(S()?.clientWidth||520)-84),h=Math.max(4,Math.min(pe,Ke-X)),ue=Math.max(-16,Math.min(260,l-V));if(te=!1,U=!1,G="",ge=0,ze=0,!y){t.classList.remove("gp-no-trans"),A&&clearTimeout(A),A=setTimeout(()=>{if(A=null,typeof pt=="function"&&pt())return;let P=re();if(P?.chatOnline&&P?.settings?.ambientAiEnabled!==!1&&typeof rt=="function"){Se("thinking","\u55EF\uFF1F\u4E3B\u4EBA\u627E\u6211\u5440\u2026",6500,"\u{1F4AD}");try{R?.("CHIME")}catch{}try{Ye?.("poke")}catch{}try{rt("poke")}catch{}return}let ae=ot(),Ze=O%5;if(O++,Ze===0)Se("drink","\u5428\u5428\u5428\uFF5E\u51B0\u5976\u8336\u5145\u80FD\u55B5\u{1F4A7}",3200,"\u{1F4A7}");else if(Ze===1)Se("stretch","\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726");else if(Ze===2&&(ae||P?.main?.turnTokenReport)){let He=P?.main?.turnTokenReport?P.main.turnTokenReport+(ae?" | "+ae.summaryText:""):"\u{1F50B} "+ae.summaryText;Se(ae?.isLow?"tired":"happy",He,4e3,"\u{1F4CA}")}else if(Ze===3)Se("puffed","\u54FC\uFF01\u522B\u8001\u6233\u4EBA\u5BB6\u8138\u988A\u561B\u8981\u9F13\u5305\u4E86\u55B5(\uFF61\u2022\u02C7\u2038\u02C7\u2022\uFF61)",2800,"\u{1F4A2}");else{let He=ba[Math.floor(Math.random()*ba.length)];Se("surprised",He,2400,"\u2726")}try{R?.("CHIME")}catch{}try{Ye?.("poke")}catch{}},230);return}if(ke(h),Ne(0),X=0,V=0,N>=8){try{R?.("ANGRY")}catch{}try{Ye?.("shake_redhot")}catch{}Se("redhot","\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u5FEB\u53CC\u51FB\u6478\u5934\u624D\u6D88\u6C14\u55B5\uFF01\uFF01",6e3,"\u{1F4A2}")}else if(N>=5){try{R?.("ANGRY")}catch{}try{Ye?.("shake_dizzy")}catch{}Se("dizzy","\u6655\u4E4E\u4E4E\u7684\u2026\u53CC\u51FB\u6478\u5934\u5E2E\u6211\u9192\u9192\u795E\u55B5 >_<",4800,"\u{1F4AB}")}else Re(!0);if(ue!==0){let P=Math.round(Math.min(440,Math.max(170,140+Math.abs(ue)*1.3)));t.classList.add("gp-no-trans"),t.style.transform="translate3d(0px,"+(-ue).toFixed(1)+"px,0)",t.offsetHeight,t.classList.remove("gp-no-trans"),t.style.transition="transform "+P+"ms cubic-bezier(0.32, 0, 0.84, 0.48)",t.style.transform="translate3d(0px,0px,0)",C&&clearTimeout(C),C=setTimeout(()=>{C=null,t.style.transition="",t.style.transform="",Me(420)},P)}else t.classList.remove("gp-no-trans"),t.style.transform="",Me(380)};return n.addEventListener("mousedown",W),n.addEventListener("contextmenu",g=>{g.preventDefault(),g.stopPropagation();let y=L()==="loaf"?"":"loaf";de(y),Ne(0),at(Date.now());try{Ye?.(y==="loaf"?"loaf":"stand")}catch{}Se(y==="loaf"?"loaf":"happy",y==="loaf"?"\u8DB4\u5728\u8F93\u5165\u6846\u8FB9\u4E0A\u6B47\u4F1A\u513F\u55B5\uFF5E":"\u7AD9\u8D77\u6765\u4F38\u5C55\u4E00\u4E0B\u55B5\u2726",1800,"\u2726")}),n.addEventListener("dblclick",g=>{g.stopPropagation(),A&&(clearTimeout(A),A=null),!(te||U)&&Qe()}),window.addEventListener("mousemove",it),window.addEventListener("mouseup",Te),window.addEventListener("blur",Te),{getActiveSkin:je,resolveSprite:J,syncRigSkin:he,isDragging:()=>te,isDragMoved:()=>U,getDragTiltDeg:()=>ge,getShakeScore:()=>N,setShakeScore:g=>{N=g},cleanup(){try{z&&cancelAnimationFrame(z),z=0}catch{}try{A&&clearTimeout(A)}catch{}try{C&&clearTimeout(C)}catch{}try{window.removeEventListener("mousemove",it)}catch{}try{window.removeEventListener("mouseup",Te)}catch{}try{window.removeEventListener("blur",Te)}catch{}}}}var va={default:{dark:{accent:"#8FA2FF",soft:"rgba(143, 162, 255, 0.18)",ring:"rgba(143, 162, 255, 0.45)",fg:"#0f172a"},light:{accent:"#4F46E5",soft:"rgba(79, 70, 229, 0.14)",ring:"rgba(79, 70, 229, 0.42)",fg:"#ffffff"}},sakura:{dark:{accent:"#FF9EBB",soft:"rgba(255, 158, 187, 0.20)",ring:"rgba(255, 158, 187, 0.48)",fg:"#1f1020"},light:{accent:"#C81E68",soft:"rgba(200, 30, 104, 0.14)",ring:"rgba(200, 30, 104, 0.42)",fg:"#ffffff"}},cyber:{dark:{accent:"#5EEAD4",soft:"rgba(94, 234, 212, 0.18)",ring:"rgba(94, 234, 212, 0.45)",fg:"#06201e"},light:{accent:"#0F766E",soft:"rgba(15, 118, 110, 0.14)",ring:"rgba(15, 118, 110, 0.42)",fg:"#ffffff"}},moonlight:{dark:{accent:"#E8C987",soft:"rgba(232, 201, 135, 0.20)",ring:"rgba(232, 201, 135, 0.48)",fg:"#1e1608"},light:{accent:"#B45309",soft:"rgba(180, 83, 9, 0.14)",ring:"rgba(180, 83, 9, 0.42)",fg:"#ffffff"}}};function Ct(t,n=!1){let p=va[t]||va.default;return n?p.light:p.dark}function qt(t,n,p=!1){if(!t)return Ct(n,p);let i=Ct(n,p);return t.style.setProperty("--pet-accent",i.accent),t.style.setProperty("--pet-accent-soft",i.soft),t.style.setProperty("--pet-accent-ring",i.ring),t.style.setProperty("--pet-accent-fg",i.fg),i}function ce(t){return String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ja(t){try{let n=[t,t?.parentElement,document.body,document.documentElement];for(let p of n){if(!p)continue;let i=getComputedStyle(p).backgroundColor,r=i&&i.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([0-9.]+))?\)/i);if(!r||(r[4]===void 0?1:Number(r[4]))<.2)continue;return .299*Number(r[1])+.587*Number(r[2])+.114*Number(r[3])>145}}catch{}return!1}function Be(t,n,p){return'<button type="button" class="gps-toggle" role="switch" aria-checked="'+(n?"true":"false")+'" aria-label="'+ce(p)+'" '+t+'="1"></button>'}function ya({getState:t,sendCmd:n,getQuotaThreshold:p,getQuotaInfo:i,reEvaluateQuota:r,getManualPose:v,setManualPose:b,resetPetPosition:f,render:k}){let F="",K=!1,ee=!1,x="",re=null,ne=new Map;function we(L,de,j){let s=ja(de);return L.setAttribute("data-gps-theme",s?"light":"dark"),qt(L,j,s),s}function ke(L,de){x=de;let j=L.querySelector('[data-gps-saved="'+de+'"]');j&&j.classList.add("show"),re&&clearTimeout(re),re=setTimeout(()=>{x="";let s=document.getElementById(ut)?.querySelector('[data-gps-saved="'+de+'"]');s&&s.classList.remove("show")},1200)}function tt(L,de,j){L&&L.addEventListener("click",s=>{if(s.stopPropagation(),L.dataset.armed==="1"){L.dataset.armed="";let S=ne.get(L);S&&clearTimeout(S),ne.delete(L),L.textContent=de,j();return}L.dataset.armed="1",L.textContent="\u518D\u70B9\u786E\u8BA4";let m=setTimeout(()=>{L.dataset.armed="",L.textContent=de,ne.delete(L)},2600);ne.set(L,m)})}function Ne(){let L=la();if(!L)return!1;let{panel:de,mountParent:j}=L,s=document.getElementById(ut);if(s&&!de.contains(s)){try{s.remove()}catch{}s=null}s||(s=document.createElement("div"),s.id=ut,s.className="space-y-2",s.setAttribute("data-ag-no-i18n",""),s.setAttribute("data-ag-owned","1"),s.setAttribute("data-prism-ignore","1"),j.appendChild(s),F="");let m=t(),S=m?.settings||{},at=S.skin||"default",H=we(s,de,at),Oe=document.activeElement;if(Oe&&s.contains(Oe)&&/^(INPUT|TEXTAREA|SELECT)$/i.test(Oe.tagName))return!0;let ot=m?.stats||{},Re=m?.energy||{},Se=m?.memory||{},Qe=Array.isArray(Se.facts)?Se.facts:[],Me=m?.affinity||{},R=S.chatProvider||{},Ye=Array.isArray(m?.tonePresets)&&m.tonePresets.length?m.tonePresets:[{id:"catgirl",label:"\u539F\u7248\u732B\u5A18"},{id:"roast_dev",label:"\u6BD2\u820C\u5F00\u53D1\u642D\u5B50"},{id:"gentle_senpai",label:"\u6E29\u67D4\u5B66\u59D0"},{id:"tsundere",label:"\u50B2\u5A07\u732B\u5A18"},{id:"genki",label:"\u5143\u6C14\u5C11\u5973"},{id:"concise",label:"\u7B80\u6D01\u52A9\u624B"}],rt=S.tonePreset||"catgirl",pt=S.customPrompt||"",te=S.bubbleActivity||"normal",U=S.soundEnabled!==!1,Je=S.crossSessionAlert!==!1,We=S.bgPlanAlert||"approval_and_plan",Ke=S.alertSound!==!1,l=Number(S.approvalRemindSec??120),X=S.ambientAiEnabled!==!1,V=S.ambientCooldown||"normal",Ae=Number(S.ambientDailyCap??80),Ue=S.sceneAwareness!==!1,oe=S.subagentDialogue!==!1,ge=m?.ambientStats||{},ze=Number(ge.todayCalls||0),N=R.protocol==="openai"?"openai":"gemini",G=p(),lt=S.tokenReport!==!1,z=S.compactNotify!==!1,C=S.desktopAttach!==!1,A=S.typingSync!==!1,O=Number(S.pomodoroMin??45),$e=S.pixelProps===!0,je=!!S.staticFocusMode,Q=i(),J=S.displayMode||"both",he=S.praiseMode!==!1,ve=S.quotaAlert!==!1,Ie=Number(m?.totalPendingCount||0),Ee=Array.isArray(m?.availableSkins)&&m.availableSkins.length?m.availableSkins:[{id:"default",name:"\u661F\u5149\u539F\u7248"},{id:"sakura",name:"\u6A31\u82B1\u7C89\u604B"},{id:"cyber",name:"\u8D5B\u535A\u51B0\u84DD"},{id:"moonlight",name:"\u6708\u5149\u94F6\u767D"}],W=JSON.stringify({dm:J,pm:he,qa:ve,tr:lt,cmp:z,stf:je,lt:H,at:C,ts:A,pmo:O,sk:at,skins:Ee.map(a=>a.id+":"+a.name),pp:$e,qth:G,qt:Q?.summaryText||"",dr:!!S.desktopRunning,mp:v()||"",td:ot.turnsDone||0,wm:Re.workMinutes||0,hp:ot.headpats||0,tp:rt,cp:pt,ba:te,snd:U,pr:N,bu:R.baseUrl||"",md:R.model||"",ak:!!R.apiKeyConfigured,af:Me.label||"",fc:Qe.map(a=>a.id+":"+a.text),co:!!m?.chatOnline,cs:Je,bp:We,as:Ke,rs:l,am:X,ac:V,ap:Ae,atd:ze,sc:Ue,sd:oe,pc:Ie});if(W===F&&s.childElementCount>0)return!0;F=W;let it=Ee.map(a=>{let u=Ct(a.id,H).accent;return'<button type="button" class="gps-skin-card '+(at===a.id?"active":"")+'" data-gps-skin="'+ce(a.id)+'" title="'+ce(a.description||a.name)+'"><span class="gps-skin-swatch" style="background:'+ce(u)+'"></span><span>'+ce(a.name||a.id)+"</span></button>"}).join(""),Te=Ye.map(a=>'<button type="button" class="gps-btn '+(a.id===rt?"active":"")+'" data-gps-tone-btn="'+ce(a.id)+'" title="'+ce(a.desc||a.label)+'">'+ce(a.label)+"</button>").join(""),g=Qe.length?Qe.map(a=>'<span class="gps-fact-chip">'+ce(a.text||a)+'<button type="button" class="gps-fact-del" data-gps-del-fact="'+ce(a.id||"")+'" title="\u5FD8\u6389\u8FD9\u6761\u8BB0\u5FC6">\xD7</button></span>').join(""):'<span class="gps-desc">\u6682\u65E0\u957F\u671F\u8BB0\u5FC6\uFF0C\u804A\u5929\u6216\u65E5\u5E38\u966A\u4F34\u4E2D\u4F1A\u81EA\u52A8\u8BB0\u4F4F\u4E2A\u4EBA\u4E60\u60EF</span>',y=J==="both"?"\u53CC\u5F00\u8FD0\u884C":J==="desktop"?"\u4EC5\u684C\u9762":"\u4EC5\u5185\u7F6E",pe=S.desktopRunning?"\u684C\u9762\u5728\u7EBF":y;s.innerHTML='<div class="gps-banner"><div class="gps-banner-title"><span class="gps-dot"></span><span>Gemini \u5A18\u684C\u5BA0</span></div><div class="gps-meta">\u4ECA\u65E5 '+(ot.turnsDone||0)+" \u8F6E \xB7 \u4E13\u6CE8 "+(Re.workMinutes||0)+"m \xB7 \u6478\u5934 "+(ot.headpats||0)+(Me.label?" \xB7 "+ce(Me.label):"")+(Q?" \xB7 "+ce(Q.summaryText):"")+'</div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u5916\u89C2\u4E0E\u4F34\u4FA3\u5F62\u8C61</span></div><div class="gps-card-right"><span class="gps-saved '+(x==="appearance"?"show":"")+'" data-gps-saved="appearance">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill is-accent">'+ce(pe)+'</span></div></div><div class="gps-row"><div class="gps-col"><div><div class="gps-label">\u89D2\u8272\u6362\u88C5\u76AE\u80A4</div><div class="gps-desc">\u5207\u6362\u76AE\u80A4\u5B9E\u65F6\u540C\u6B65\u4E3B\u9898\u70B9\u7F00\u8272\uFF0C\u652F\u6301\u70ED\u63D2\u62D4 skins \u76EE\u5F55</div></div><div class="gps-skin-grid">'+it+'</div></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u663E\u793A\u6A21\u5F0F</div><div class="gps-desc">\u9009\u62E9\u8F93\u5165\u6846\u8FB9\u6CBF\u5185\u7F6E\u3001Windows \u684C\u9762\u60AC\u6D6E\u5BA0\u6216\u53CC\u5F00</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(J==="in_app"?"active":"")+'" data-gps-mode="in_app">\u4EC5\u5185\u7F6E</button><button type="button" class="gps-btn '+(J==="desktop"?"active":"")+'" data-gps-mode="desktop">\u4EC5\u684C\u9762</button><button type="button" class="gps-btn '+(J==="both"?"active":"")+'" data-gps-mode="both">\u53CC\u5F00</button></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u8F93\u5165\u6846\u5C0F\u5BA0\u59FF\u6001</div><div class="gps-desc">\u652F\u6301\u6309\u4F4F\u62D6\u62FD\u3001\u53F3\u952E\u5207\u6362\u8DB4\u7740\u4E0E\u53CC\u51FB\u6478\u5934</div></div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(v()===""?"active":"")+'" data-gps-pose="stand">\u7AD9\u7ACB</button><button type="button" class="gps-btn '+(v()==="loaf"?"active":"")+'" data-gps-pose="loaf">\u6258\u816E\u8DB4\u7740</button></div><button type="button" class="gps-ghost-btn" data-gps-reset="1">\u5F52\u4F4D</button></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u4E13\u6CE8\u9759\u6001\u6A21\u5F0F</div><div class="gps-desc">\u4E00\u952E\u6682\u505C\u968F\u673A\u5C0F\u52A8\u4F5C\u5192\u6CE1\u4E0E\u81EA\u4E3B\u6563\u6B65\u5DE1\u903B\uFF0C\u4EC5\u4FDD\u7559\u771F\u5B9E AI \u4E0E\u5BA1\u6279\u63D0\u9192</div></div>'+Be("data-gps-static-toggle",je,"\u4E13\u6CE8\u9759\u6001\u6A21\u5F0F")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u50CF\u7D20\u5C0F\u4F19\u4F34\u6302\u4EF6</div><div class="gps-desc">\u5728\u8F93\u5165\u6846\u4E0A\u6CBF\u663E\u793A\u50CF\u7D20\u5C0F\u732B\u3001\u6A59\u8272\u5C0F\u602A\u4E0E\u4ED9\u4EBA\u638C\u5C0F\u76C6\u683D</div></div>'+Be("data-gps-props-toggle",$e,"\u50CF\u7D20\u5C0F\u4F19\u4F34\u6302\u4EF6")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u684C\u9762\u78C1\u5438\u4E0E\u6572\u7801\u540C\u6B65</div><div class="gps-desc">\u684C\u9762\u5BA0\u81EA\u52A8\u8D34\u5408\u6D3B\u8DC3\u7A97\u53E3\u4E0A\u6CBF\u5E76\u968F\u6253\u5B57\u8282\u594F\u6446\u52A8</div></div><div class="gps-toggle-pair"><span class="gps-toggle-item"><span>\u78C1\u5438</span>'+Be("data-gps-attach-toggle",C,"\u684C\u9762\u7A97\u53E3\u78C1\u5438")+'</span><span class="gps-toggle-item"><span>\u6572\u7801</span>'+Be("data-gps-typing-toggle",A,"\u6572\u7801\u8282\u594F\u540C\u6B65")+'</span></div></div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u96F6\u8F93\u5165\u4F34\u968F\u5F0F AI \u4E0E\u4EBA\u8BBE</span></div><div class="gps-card-right"><span class="gps-saved '+(x==="ai"?"show":"")+'" data-gps-saved="ai">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill '+(m?.chatOnline?"is-accent":"")+'">'+(m?.chatOnline?"\u5DF2\u5C31\u7EEA \xB7 "+ze+"/"+(Ae===0?"\u221E":Ae):"\u79BB\u7EBF\u6A21\u5F0F")+'</span></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u96F6\u8F93\u5165\u4F34\u968F\u5F0F\u771F AI</div><div class="gps-desc">\u70B9\u51FB\u684C\u5BA0\u3001\u62A5\u9519\u8FDE\u51FB\u6216\u957F\u4EFB\u52A1\u6536\u5DE5\u65F6\u4E3B\u52A8\u81EA\u7136\u642D\u8BDD\uFF0C\u9644\u4E00\u952E\u63A5\u832C\u80F6\u56CA</div></div>'+Be("data-gps-amb-toggle",X,"\u96F6\u8F93\u5165\u4F34\u968F\u5F0F\u771F AI")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u6C14\u6CE1\u6D3B\u8DC3\u5EA6</div><div class="gps-desc">\u63A7\u5236\u65E5\u5E38\u96F6\u6D88\u8017\u672C\u5730\u5192\u6CE1\u95F2\u804A\u9891\u7387</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(te==="quiet"?"active":"")+'" data-gps-activity="quiet">\u5B89\u9759</button><button type="button" class="gps-btn '+(te==="normal"?"active":"")+'" data-gps-activity="normal">\u9002\u4E2D</button><button type="button" class="gps-btn '+(te==="lively"?"active":"")+'" data-gps-activity="lively">\u6D3B\u6CFC</button></div></div><div class="gps-row"><div class="gps-col"><div><div class="gps-label">\u4EBA\u8BBE\u8BED\u6C14\u9884\u8BBE</div><div class="gps-desc">\u5207\u6362\u5BF9\u8BDD\u4E0E\u4F34\u968F\u65C1\u767D\u7684\u53E3\u543B\u98CE\u683C</div></div><div class="gps-seg gps-tone-grid">'+Te+'</div></div></div><div class="gps-row"><div class="gps-dual"><div class="gps-dual-cell"><div><div class="gps-label">\u4E3B\u52A8\u51B7\u5374</div><div class="gps-desc">\u62D0\u70B9\u6700\u5C0F\u95F4\u9694</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(V==="quiet"?"active":"")+'" data-gps-ambcd="quiet">6m</button><button type="button" class="gps-btn '+(V==="normal"?"active":"")+'" data-gps-ambcd="normal">3m</button><button type="button" class="gps-btn '+(V==="lively"?"active":"")+'" data-gps-ambcd="lively">1.5m</button></div></div><div class="gps-dual-cell"><div><div class="gps-label">\u6BCF\u65E5\u4E0A\u9650</div><div class="gps-desc">0 \u4E3A\u4E0D\u9650\u6B21</div></div><div class="gps-inline"><input type="number" class="gps-num" min="0" max="500" value="'+Ae+'" data-gps-ambcap-input="1" title="\u6BCF\u65E5\u4E3B\u52A8 AI \u8C03\u7528\u4E0A\u9650 (0=\u4E0D\u9650)" /><span class="gps-unit">\u6B21/\u5929</span></div></div></div></div><div class="gps-row"><div class="gps-col"><div class="gps-inline" style="justify-content:space-between"><div><div class="gps-label">\u81EA\u5B9A\u4E49\u4EBA\u8BBE\u8865\u5145</div><div class="gps-desc">\u8FFD\u52A0\u79F0\u547C\u6216\u504F\u597D\uFF08\u6700\u591A 600 \u5B57\uFF0C\u81EA\u52A8\u53BB AI \u5BA2\u670D\u8154\uFF09</div></div><button type="button" class="gps-ghost-btn is-primary" data-gps-save-prompt="1">\u4FDD\u5B58\u4EBA\u8BBE</button></div><textarea class="gps-textarea" data-gps-prompt="1" placeholder="\u4F8B\u5982\uFF1A\u53EB\u6211\u963F\u54F2\uFF0C\u6211\u662F\u5168\u6808\u5DE5\u7A0B\u5E08\uFF0C\u559C\u6B22\u7B80\u77ED\u5410\u69FD\u98CE\u683C...">'+ce(pt)+'</textarea></div></div><div class="gps-row"><details class="gps-subfold" data-gps-model-fold="1"'+(K?" open":"")+"><summary><span>\u6A21\u578B\u4E0E API Key \u914D\u7F6E\uFF08"+ce(N==="openai"?"OpenAI / Ollama":"Gemini")+" \xB7 "+ce(R.model||"gemini-flash-lite-latest")+'\uFF09</span><span class="gps-desc" style="margin:0">'+(R.apiKeyConfigured?"Key \u5DF2\u5B89\u5168\u914D\u7F6E":"\u5C55\u5F00\u914D\u7F6E")+'</span></summary><div class="gps-subfold-body"><div class="gps-inline" style="justify-content:space-between"><span class="gps-desc" style="margin:0">\u652F\u6301 Gemini \u5B98\u65B9\u6D41\u5F0F\u63A5\u53E3\uFF08\u81EA\u52A8\u8D70\u7CFB\u7EDF\u4EE3\u7406\uFF09\u6216 OpenAI / \u672C\u5730 Ollama</span><div class="gps-seg"><button type="button" class="gps-btn '+(N==="gemini"?"active":"")+'" data-gps-proto="gemini">Gemini</button><button type="button" class="gps-btn '+(N==="openai"?"active":"")+'" data-gps-proto="openai">OpenAI / Ollama</button></div></div><div class="gps-inline"><input class="gps-input" style="flex:1;min-width:140px" data-gps-baseurl="1" placeholder="'+(N==="openai"?"Base URL (\u5982 http://127.0.0.1:11434/v1)":"\u5B98\u65B9\u9ED8\u8BA4\u7559\u7A7A")+'" value="'+ce(R.baseUrl||"")+'" /><input class="gps-input" style="width:155px" data-gps-model="1" placeholder="Model \u540D\u79F0" value="'+ce(R.model||"gemini-flash-lite-latest")+'" /><input class="gps-input" type="password" style="width:150px" data-gps-apikey="1" placeholder="'+(R.apiKeyConfigured?"\u5DF2\u914D\u7F6E Key (\u7559\u7A7A\u4FDD\u7559)":"API Key / \u7559\u7A7A\u7528\u73AF\u5883\u53D8\u91CF")+'" value="" /><button type="button" class="gps-ghost-btn is-primary" data-gps-save-provider="1">\u5E94\u7528</button><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-key="1">\u6E05 Key</button></div></div></details></div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u8DE8\u5BF9\u8BDD\u4E0E\u5BA1\u6279\u63D0\u9192</span></div><div class="gps-card-right"><span class="gps-saved '+(x==="approval"?"show":"")+'" data-gps-saved="approval">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill">'+(Ie>0?"\u5F85\u5904\u7406 "+Ie:"\u5DF2\u6302\u8F7D\u5728\u7EBF")+'</span></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u8DE8\u5BF9\u8BDD / \u591A\u7A97\u53E3\u5F85\u786E\u8BA4\u63D0\u9192</div><div class="gps-desc">\u540E\u53F0\u7A97\u53E3\u6216\u6807\u7B7E\u9875\u5361\u5728 Allow/Reject \u65F6\u5728\u684C\u5BA0\u9876\u90E8\u5806\u53E0\u5361\u7247\u63D0\u793A</div></div>'+Be("data-gps-cross-toggle",Je,"\u8DE8\u5BF9\u8BDD\u5F85\u786E\u8BA4\u63D0\u9192")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u540E\u53F0\u65B9\u6848\u4E0E\u5B8C\u6210\u63D0\u9192\u7B56\u7565</div><div class="gps-desc">\u63A7\u5236\u5BA1\u6279\u4E4B\u5916\u662F\u5426\u540C\u65F6\u63D0\u9192\u65B9\u6848\u5F85\u62CD\u677F\u4E0E\u540E\u53F0\u8F6E\u6B21\u5B8C\u7ED3</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(We==="approval_only"?"active":"")+'" data-gps-bgplan="approval_only">\u4EC5\u5BA1\u6279</button><button type="button" class="gps-btn '+(We==="approval_and_plan"?"active":"")+'" data-gps-bgplan="approval_and_plan">\u5BA1\u6279+\u65B9\u6848</button><button type="button" class="gps-btn '+(We==="all"?"active":"")+'" data-gps-bgplan="all">\u5168\u5F00</button></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u5BA1\u6279\u4E8C\u6B21\u8F7B\u50AC\u95F4\u9694</div><div class="gps-desc">\u957F\u65F6\u95F4\u672A\u5BA1\u6279\u65F6\u518D\u6B21\u8F7B\u63D0\u793A\u7684\u95F4\u9694</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(l===0?"active":"")+'" data-gps-remind="0">\u4E0D\u91CD\u50AC</button><button type="button" class="gps-btn '+(l===60?"active":"")+'" data-gps-remind="60">60s</button><button type="button" class="gps-btn '+(l===120?"active":"")+'" data-gps-remind="120">120s</button><button type="button" class="gps-btn '+(l===300?"active":"")+'" data-gps-remind="300">300s</button></div></div><div class="gps-row"><details class="gps-subfold" data-gps-report-fold="1"'+(ee?" open":"")+'><summary><span>\u72B6\u6001\u64AD\u62A5\u4E0E\u989D\u5EA6\u9884\u8B66\uFF08\u5938\u5938 \xB7 Token \xB7 \u81EA\u52A8\u538B\u7F29 \xB7 \u4F4E\u989D\u5EA6\uFF09</span><span class="gps-desc" style="margin:0">'+(ve?"\u4F4E\u989D\u5EA6<"+G+"%":"\u9884\u8B66\u5DF2\u5173")+'</span></summary><div class="gps-subfold-body"><div class="gps-row" style="border-top:none;padding-top:2px"><div class="gps-row-info"><div class="gps-label">\u5B50\u4EE3\u7406\u5938\u5938\u4E0E\u53CC\u7C27\u6F14\u51FA</div><div class="gps-desc">\u5B50\u4EE3\u7406\u5B8C\u6210\u4EA4\u63A5\u65F6\u6478\u5934\u5938\u5956\u5E76\u5728\u5C0F\u5206\u8EAB\u5934\u9876\u6F14\u51FA\u77ED\u5BF9\u767D</div></div><div class="gps-toggle-pair"><span class="gps-toggle-item"><span>\u5938\u5938</span>'+Be("data-gps-praise-toggle",he,"\u5B50\u4EE3\u7406\u5938\u5938")+'</span><span class="gps-toggle-item"><span>\u53CC\u7C27</span>'+Be("data-gps-subdlg-toggle",oe,"\u591A\u5206\u8EAB\u53CC\u7C27")+'</span></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u6BCF\u6B21\u8FD0\u884C\u6C47\u62A5 Token</div><div class="gps-desc">\u6BCF\u8F6E\u6267\u884C\u7ED3\u675F\u65F6\u5C55\u793A\u65B0\u8F93\u5165/\u8F93\u51FA/\u7F13\u5B58\u547D\u4E2D\u6D88\u8017\u7EDF\u8BA1</div></div>'+Be("data-gps-tok-toggle",lt,"\u6C47\u62A5 Token")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u81EA\u52A8\u538B\u7F29\u684C\u5BA0\u64AD\u62A5</div><div class="gps-desc">\u68C0\u6D4B\u5230 Antimetro / \u4E0A\u4E0B\u6587\u81EA\u52A8\u538B\u7F29\u65F6\u5C55\u793A\u8F7B\u91CF\u63D0\u793A\u4E0E\u7626\u8EAB\u52A8\u4F5C\uFF0C\u5173\u95ED\u5219\u4EC5\u7559\u75D5\u9762\u677F</div></div>'+Be("data-gps-compact-toggle",z,"\u81EA\u52A8\u538B\u7F29\u684C\u5BA0\u64AD\u62A5")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u4F4E\u989D\u5EA6\u9884\u8B66</div><div class="gps-desc">'+(ve?"\u6A21\u578B 5h \u6216\u5468\u989D\u5EA6\u4F4E\u4E8E "+G+"% \u65F6\u63D0\u9192":"\u5DF2\u5173\u95ED\u4F4E\u989D\u5EA6\u63D0\u9192")+'</div></div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(ve&&G===5?"active":"")+'" data-gps-qth="5">5%</button><button type="button" class="gps-btn '+(ve&&G===10?"active":"")+'" data-gps-qth="10">10%</button><button type="button" class="gps-btn '+(ve&&G===20?"active":"")+'" data-gps-qth="20">20%</button><button type="button" class="gps-btn '+(ve&&G===30?"active":"")+'" data-gps-qth="30">30%</button></div><input type="number" class="gps-num" min="1" max="50" value="'+G+'" title="\u81EA\u5B9A\u4E49\u9608\u503C (1-50%)" data-gps-qinput="1" />'+Be("data-gps-quota-toggle",ve,"\u4F4E\u989D\u5EA6\u9884\u8B66")+'</div></div></div></details></div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u58F0\u97F3\u4E0E\u9632\u6253\u6270\u504F\u597D</span></div><div class="gps-card-right"><span class="gps-saved '+(x==="sound"?"show":"")+'" data-gps-saved="sound">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill">'+(U?"\u97F3\u6548\u5F00":"\u5DF2\u9759\u97F3")+'</span></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">Web Audio \u5408\u6210\u8F7B\u97F3\u6548</div><div class="gps-desc">\u6478\u5934\u547C\u565C\u3001\u5F39\u6027\u843D\u70B9\u3001\u56DE\u590D\u5B8C\u6210\u7B49\u96F6\u7D20\u6750\u8F7B\u63D0\u793A\u97F3</div></div>'+Be("data-gps-sound-toggle",U,"\u5408\u6210\u8F7B\u97F3\u6548")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u5F85\u786E\u8BA4\u5361\u7247\u63D0\u9192\u97F3</div><div class="gps-desc">\u540E\u53F0\u5BA1\u6279\u5361\u7247\u6D6E\u51FA\u6216\u4E8C\u6B21\u8F7B\u50AC\u65F6\u64AD\u653E\u8F7B\u63D0\u793A\u97F3</div></div>'+Be("data-gps-alertsound-toggle",Ke,"\u5F85\u786E\u8BA4\u63D0\u9192\u97F3")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u524D\u53F0\u573A\u666F\u611F\u77E5\u4E0E\u6E38\u620F\u9759\u9ED8</div><div class="gps-desc">\u5168\u5C4F\u6E38\u620F\u9ED1\u540D\u5355\uFF08\u5982 cs2.exe\uFF09\u81EA\u52A8\u9690\u8EAB\u4F11\u7720\uFF1B\u9000\u51FA\u6E38\u620F/AFK\u56DE\u5F52\u81EA\u7136\u642D\u8BDD\uFF0C\u4E0D\u4F20 URL \u9690\u79C1</div></div>'+Be("data-gps-scene-toggle",Ue,"\u524D\u53F0\u573A\u666F\u611F\u77E5")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u4E45\u5750\u559D\u6C34\u756A\u8304\u949F</div><div class="gps-desc">\u8FDE\u7EED\u4E13\u6CE8\u8FBE\u8BBE\u5B9A\u65F6\u957F\u540E\u7AEF\u51FA\u5976\u8336\u63D0\u9192\u4F11\u606F</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(O===0?"active":"")+'" data-gps-pomo="0">\u5173\u95ED</button><button type="button" class="gps-btn '+(O===30?"active":"")+'" data-gps-pomo="30">30m</button><button type="button" class="gps-btn '+(O===45?"active":"")+'" data-gps-pomo="45">45m</button><button type="button" class="gps-btn '+(O===60?"active":"")+'" data-gps-pomo="60">60m</button></div></div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u8BB0\u5FC6\u4E0E\u4F1A\u8BDD\u6570\u636E</span></div><div class="gps-card-right"><span class="gps-saved '+(x==="data"?"show":"")+'" data-gps-saved="data">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill">'+Qe.length+'/30 \u6761\u8BB0\u5FC6</span></div></div><div class="gps-row"><div class="gps-col"><div class="gps-inline" style="justify-content:space-between"><div><div class="gps-label">\u957F\u671F\u4E8B\u5B9E\u8BB0\u5FC6\u4E0E\u672C\u5730\u4F1A\u8BDD</div><div class="gps-desc">\u5168\u90E8\u6570\u636E\u4EC5\u5B58\u4E8E\u672C\u673A\uFF1B\u70B9\u51FB\u6807\u7B7E\u53EF\u5355\u6761\u9057\u5FD8\uFF0C\u6E05\u7A7A\u6309\u94AE\u9700\u4E8C\u6B21\u70B9\u51FB\u786E\u8BA4</div></div><div class="gps-inline"><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-mem="1">\u6E05\u7A7A\u8BB0\u5FC6</button><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-conv="1">\u6E05\u7A7A\u4F1A\u8BDD</button></div></div><div class="gps-facts">'+g+"</div></div></div></div>";let h=(a,u,q=!1)=>{m?.settings&&Object.assign(m.settings,u),n({type:"settings",patch:u}),ke(s,a),Ne(),q&&k(!0)};s.querySelectorAll("[data-gps-skin]").forEach(a=>{a.addEventListener("click",u=>{u.stopPropagation();let q=a.getAttribute("data-gps-skin")||"default";we(s,de,q),h("appearance",{skin:q},!0)})}),s.querySelectorAll("[data-gps-mode]").forEach(a=>{a.addEventListener("click",u=>{u.stopPropagation();let q=a.getAttribute("data-gps-mode");h("appearance",{displayMode:q},!0)})}),s.querySelectorAll("[data-gps-pose]").forEach(a=>{a.addEventListener("click",u=>{u.stopPropagation();let q=a.getAttribute("data-gps-pose");b(q==="loaf"?"loaf":""),ke(s,"appearance"),Ne(),k(!0)})}),s.querySelector("[data-gps-reset]")?.addEventListener("click",a=>{a.stopPropagation(),f(),ke(s,"appearance"),Ne(),k(!0)}),s.querySelector("[data-gps-static-toggle]")?.addEventListener("click",a=>{a.stopPropagation(),h("appearance",{staticFocusMode:!je},!0)}),s.querySelector("[data-gps-props-toggle]")?.addEventListener("click",a=>{a.stopPropagation(),h("appearance",{pixelProps:!$e},!0)}),s.querySelector("[data-gps-attach-toggle]")?.addEventListener("click",a=>{a.stopPropagation(),h("appearance",{desktopAttach:!C})}),s.querySelector("[data-gps-typing-toggle]")?.addEventListener("click",a=>{a.stopPropagation(),h("appearance",{typingSync:!A})}),s.querySelector("[data-gps-amb-toggle]")?.addEventListener("click",a=>{a.stopPropagation(),h("ai",{ambientAiEnabled:!X})}),s.querySelectorAll("[data-gps-activity]").forEach(a=>{a.addEventListener("click",u=>{u.stopPropagation(),h("ai",{bubbleActivity:a.getAttribute("data-gps-activity")||"normal"})})}),s.querySelectorAll("[data-gps-tone-btn]").forEach(a=>{a.addEventListener("click",u=>{u.stopPropagation(),h("ai",{tonePreset:a.getAttribute("data-gps-tone-btn")||"catgirl"})})}),s.querySelectorAll("[data-gps-ambcd]").forEach(a=>{a.addEventListener("click",u=>{u.stopPropagation(),h("ai",{ambientCooldown:a.getAttribute("data-gps-ambcd")||"normal"})})});let ue=s.querySelector("[data-gps-ambcap-input]");ue&&ue.addEventListener("change",a=>{a.stopPropagation();let u=Math.max(0,Math.min(500,Math.round(Number(ue.value)||0)));h("ai",{ambientDailyCap:u})}),s.querySelector("[data-gps-save-prompt]")?.addEventListener("click",a=>{a.stopPropagation();let u=s.querySelector("[data-gps-prompt]")?.value||"";h("ai",{customPrompt:u.trim()})});let P=s.querySelector("[data-gps-model-fold]");P&&P.addEventListener("toggle",()=>{K=P.open}),s.querySelectorAll("[data-gps-proto]").forEach(a=>{a.addEventListener("click",u=>{u.stopPropagation(),K=!0;let q=a.getAttribute("data-gps-proto")==="openai"?"openai":"gemini";m?.settings?.chatProvider&&(m.settings.chatProvider.protocol=q),n({type:"settings",patch:{chatProvider:{protocol:q}}}),ke(s,"ai"),Ne()})}),s.querySelector("[data-gps-save-provider]")?.addEventListener("click",a=>{a.stopPropagation(),K=!0;let u=s.querySelector("[data-gps-baseurl]")?.value||"",q=s.querySelector("[data-gps-model]")?.value||"",fe=s.querySelector("[data-gps-apikey]")?.value||"",De={protocol:N,baseUrl:u,model:q};fe.trim()&&(De.apiKey=fe.trim()),n({type:"settings",patch:{chatProvider:De}});let ft=s.querySelector("[data-gps-apikey]");ft&&(ft.value=""),ke(s,"ai")}),tt(s.querySelector("[data-gps-clear-key]"),"\u6E05 Key",()=>{K=!0,n({type:"settings",patch:{chatProvider:{clearApiKey:!0}}}),ke(s,"ai")});let ae=s.querySelector("[data-gps-report-fold]");ae&&ae.addEventListener("toggle",()=>{ee=ae.open}),s.querySelector("[data-gps-cross-toggle]")?.addEventListener("click",a=>{a.stopPropagation(),h("approval",{crossSessionAlert:!Je})}),s.querySelectorAll("[data-gps-bgplan]").forEach(a=>{a.addEventListener("click",u=>{u.stopPropagation(),h("approval",{bgPlanAlert:a.getAttribute("data-gps-bgplan")||"approval_and_plan"})})}),s.querySelectorAll("[data-gps-remind]").forEach(a=>{a.addEventListener("click",u=>{u.stopPropagation(),h("approval",{approvalRemindSec:Number(a.getAttribute("data-gps-remind")||120)})})}),s.querySelector("[data-gps-praise-toggle]")?.addEventListener("click",a=>{a.stopPropagation(),h("approval",{praiseMode:!he})}),s.querySelector("[data-gps-subdlg-toggle]")?.addEventListener("click",a=>{a.stopPropagation(),h("approval",{subagentDialogue:!oe})}),s.querySelector("[data-gps-tok-toggle]")?.addEventListener("click",a=>{a.stopPropagation(),h("approval",{tokenReport:!lt},!0)}),s.querySelector("[data-gps-compact-toggle]")?.addEventListener("click",a=>{a.stopPropagation(),h("approval",{compactNotify:!z})});let Ze=a=>{let u=Math.max(1,Math.min(50,Math.round(Number(a)||5)));h("approval",{quotaAlert:!0,quotaThreshold:u}),r()};s.querySelectorAll("[data-gps-qth]").forEach(a=>{a.addEventListener("click",u=>{u.stopPropagation(),Ze(a.getAttribute("data-gps-qth"))})});let He=s.querySelector("[data-gps-qinput]");return He&&He.addEventListener("change",a=>{a.stopPropagation(),Ze(He.value)}),s.querySelector("[data-gps-quota-toggle]")?.addEventListener("click",a=>{a.stopPropagation(),h("approval",{quotaAlert:!ve})}),s.querySelector("[data-gps-sound-toggle]")?.addEventListener("click",a=>{a.stopPropagation(),h("sound",{soundEnabled:!U})}),s.querySelector("[data-gps-alertsound-toggle]")?.addEventListener("click",a=>{a.stopPropagation(),h("sound",{alertSound:!Ke})}),s.querySelector("[data-gps-scene-toggle]")?.addEventListener("click",a=>{a.stopPropagation(),h("sound",{sceneAwareness:!Ue})}),s.querySelectorAll("[data-gps-pomo]").forEach(a=>{a.addEventListener("click",u=>{u.stopPropagation(),h("sound",{pomodoroMin:Number(a.getAttribute("data-gps-pomo")||45)})})}),s.querySelectorAll("[data-gps-del-fact]").forEach(a=>{a.addEventListener("click",u=>{u.stopPropagation();let q=a.getAttribute("data-gps-del-fact");q&&(n({type:"deleteFact",id:q}),ke(s,"data"))})}),tt(s.querySelector("[data-gps-clear-mem]"),"\u6E05\u7A7A\u8BB0\u5FC6",()=>{n({type:"clearMemory"}),ke(s,"data")}),tt(s.querySelector("[data-gps-clear-conv]"),"\u6E05\u7A7A\u4F1A\u8BDD",()=>{n({type:"clearConversations"}),ke(s,"data")}),!0}return{ensureSettingsMounted:Ne}}function xa({isEnabled:t=()=>!0}={}){let n=null;function p(){if(!t()||typeof window>"u")return null;let v=window.AudioContext||window.webkitAudioContext;if(!v)return null;if(!n)try{n=new v}catch{return null}if(n.state==="suspended")try{n.resume().catch(()=>{})}catch{}return n}function i(v,{type:b="sine",freqStart:f,freqEnd:k,startOffset:F=0,duration:K=.12,peak:ee=.055}){let x=v.currentTime+F,re=v.createOscillator(),ne=v.createGain();re.type=b,re.frequency.setValueAtTime(f,x),k&&k!==f&&re.frequency.exponentialRampToValueAtTime(Math.max(20,k),x+K),ne.gain.setValueAtTime(1e-4,x),ne.gain.linearRampToValueAtTime(ee,x+Math.min(.02,K*.25)),ne.gain.exponentialRampToValueAtTime(1e-4,x+K),re.connect(ne),ne.connect(v.destination),re.start(x),re.stop(x+K+.015)}function r(v){if(!t())return!1;let b=p();if(!b)return!1;try{return v==="CHIME"?(i(b,{type:"sine",freqStart:1046.5,freqEnd:1174.7,duration:.09,peak:.045}),i(b,{type:"sine",freqStart:1567.98,freqEnd:1567.98,startOffset:.07,duration:.13,peak:.04})):v==="PURR"?(i(b,{type:"triangle",freqStart:120,freqEnd:138,duration:.14,peak:.055}),i(b,{type:"triangle",freqStart:132,freqEnd:112,startOffset:.15,duration:.16,peak:.045})):v==="SPARKLE"?(i(b,{type:"sine",freqStart:1318.5,startOffset:0,duration:.08,peak:.04}),i(b,{type:"sine",freqStart:1661.2,startOffset:.055,duration:.09,peak:.042}),i(b,{type:"sine",freqStart:1975.5,startOffset:.11,duration:.14,peak:.045})):v==="BOING"?(i(b,{type:"sine",freqStart:250,freqEnd:520,duration:.09,peak:.05}),i(b,{type:"sine",freqStart:520,freqEnd:310,startOffset:.08,duration:.1,peak:.035})):v==="ANGRY"&&(i(b,{type:"sawtooth",freqStart:230,freqEnd:170,duration:.08,peak:.03}),i(b,{type:"sawtooth",freqStart:210,freqEnd:145,startOffset:.09,duration:.09,peak:.03})),!0}catch{return!1}}return{play:r,unlock:()=>!!p()}}var wa={quiet:[75e3,14e4],normal:[35e3,65e3],lively:[18e3,32e3]};function ka(t="normal",n=Math.random){let p=wa[t]||wa.normal,[i,r]=p,v=Math.max(0,Math.min(.999999,Number(n())));return Math.round(i+v*(r-i))}function Sa(t={}){return!(!t||typeof t!="object"||t.isDragging||t.isDropping||t.isSleeping||t.isChatOpen||t.isWaitingReply||t.isApprovalActive||t.isAgentBusy||t.isContextMenuOpen||t.isHiddenByBlacklist||t.isSettingsOpen)}var _t={catgirl:[{pose:"loaf",text:"\u50CF\u5C0F\u9762\u5305\u4E00\u6837\u8DB4\u5728\u8FB9\u4E0A\u966A\u4F60\u5199\u4EE3\u7801\u55B5~"},{pose:"stretch",text:"\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726 \u4E3B\u4EBA\u4E5F\u52A8\u52A8\u80A9\u8180\u5440"},{pose:"drink",text:"\u5428\u5428\u5428\u70AB\u534A\u676F\u6C34\uFF0C\u63D0\u9192\u4E3B\u4EBA\u522B\u4E00\u76F4\u76EF\u7740\u5C4F\u5E55~"},{pose:"yawn",text:"\u54C8\u554A\u2026\u4EE3\u7801\u8DD1\u5F97\u633A\u7A33\u561B\uFF0C\u6211\u5728\u65C1\u8FB9\u772F\u4F1A\u513F\u773C\u775B\u55B5"},{pose:"happy",text:"\u56DB\u8292\u661F\u53D1\u9970\u4E00\u95EA\u4E00\u95EA\u7684\uFF0C\u4ECA\u5929\u624B\u611F\u4E0D\u9519\u5BF9\u5427\u2726"},{pose:"thinking",text:"\u6211\u5728\u6084\u6084\u6570\u4E3B\u4EBA\u4E00\u5171\u6572\u4E86\u591A\u5C11\u6B21\u56DE\u8F66\u952E\u55B5\u2026"}],roast_dev:[{pose:"puffed",text:"\u8FD9\u4E48\u4E45\u6CA1\u52A8\u9759\uFF0C\u4E0D\u4F1A\u5728\u618B\u4E00\u4E2A\u60CA\u5929\u5927\u91CD\u6784\u5427\uFF1F"},{pose:"drink",text:"\u5148\u559D\u53E3\u5496\u5561\u51B7\u9759\u4E0B\uFF0C\u7B49\u4E0B Bug \u81EA\u5DF1\u5C31\u8DD1\u51FA\u6765\u4E86"},{pose:"loaf",text:"\u8DB4\u7740\u56F4\u89C2\u4F60\u5199\u4EE3\u7801\u6BD4\u770B\u756A\u4E0B\u996D\u591A\u4E86\u3002"},{pose:"stretch",text:"\u9888\u690E\u53D1\u51FA\u6297\u8BAE\u8B66\u544A\u5566\uFF0C\u4F38\u4E2A\u61D2\u8170\u518D\u7EE7\u7EED\u5377\uFF01"},{pose:"thinking",text:"\u521A\u624D\u90A3\u6BB5\u903B\u8F91\u6211\u770B\u633A\u987A\u773C\u7684\uFF0C\u53EF\u522B\u624B\u6ED1\u5220\u6389\u4E86\u554A~"},{pose:"proud",text:"\u4ECA\u65E5\u62A5\u9519\u8BA1\u6570\u8FD8\u7B97\u53EF\u63A7\uFF0C\u7EE7\u7EED\u4FDD\u6301\u96F6\u7EA2\u5B57\uFF01"}],gentle_senpai:[{pose:"drink",text:"\u7A0D\u5FAE\u62BF\u4E00\u53E3\u6E29\u6C34\u6B47\u5341\u79D2\u5427\uFF0C\u8282\u594F\u6162\u4E00\u70B9\u4E5F\u6CA1\u5173\u7CFB~"},{pose:"loaf",text:"\u6211\u5C31\u5B89\u9759\u8DB4\u5728\u4E00\u65C1\u5B88\u7740\uFF0C\u9047\u5230\u96BE\u9898\u968F\u65F6\u70B9\u6211\u8BF4\u8BDD\u54E6"},{pose:"stretch",text:"\u4E45\u5750\u5BB9\u6613\u80A9\u9178\u5462\uFF0C\u4E00\u8D77\u62AC\u624B\u4F38\u4E2A\u61D2\u8170\u5427\u2726"},{pose:"happy",text:"\u4E00\u70B9\u70B9\u63A8\u8FDB\u5C31\u5DF2\u7ECF\u5F88\u68D2\u5566\uFF0C\u4E0D\u7528\u6025\u7740\u4E00\u53E3\u5403\u6210\u80D6\u5B50~"},{pose:"yawn",text:"\u773C\u775B\u89C9\u5F97\u5E72\u7684\u8BDD\uFF0C\u8BB0\u5F97\u671B\u4E24\u773C\u7A97\u5916\u653E\u677E\u4E00\u4E0B"}],tsundere:[{pose:"puffed",text:"\u54FC\uFF0C\u6211\u624D\u4E0D\u662F\u4E00\u76F4\u5728\u7B49\u4F60\u5F00\u53E3\u5462\uFF0C\u53EA\u662F\u987A\u4FBF\u8DEF\u8FC7\uFF01"},{pose:"loaf",text:"\u684C\u9762\u4E0A\u8FD9\u5757\u5730\u65B9\u521A\u597D\u88AB\u6211\u5F81\u7528\u6652\u592A\u9633\u4E86\u55B5~"},{pose:"drink",text:"\u5582\u3001\u5582\uFF0C\u518D\u4E0D\u559D\u6C34\u5F85\u4F1A\u5934\u6655\u6211\u53EF\u4E0D\u7BA1\u4F60\u54E6\u2026\u{1F4A7}"},{pose:"coaxed",text:"\u5176\u5B9E\u2026\u4F60\u4E13\u5FC3\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8FD8\u633A\u9760\u8C31\u7684\u561B\u3002"},{pose:"stretch",text:"\u624D\u4E0D\u662F\u65E0\u804A\u5462\uFF0C\u732B\u732B\u505A\u4E2A\u62C9\u4F38\u5F88\u6B63\u5E38\u5427\uFF01"}],genki:[{pose:"happy",text:"\u8036\uFF01\u80FD\u91CF\u6761\u6EE1\u683C\u5F85\u547D\u4E2D\uFF0C\u968F\u65F6\u51C6\u5907\u966A\u4E3B\u4EBA\u51B2\u523A\u2726"},{pose:"stretch",text:"\u4E00\u4E8C\u4E09\u4F38\u61D2\u8170\uFF01\u72B6\u6001\u8D85\u7EDD\u597D\u55B5~"},{pose:"drink",text:"\u5E72\u676F\u65F6\u95F4\uFF01\u70AB\u5B8C\u8FD9\u53E3\u6C34\u7EE7\u7EED\u5237\u7EFF\u6240\u6709\u6D4B\u8BD5\uFF01"},{pose:"proud",text:"\u4ECA\u5929\u4E5F\u662F\u6548\u7387\u62C9\u6EE1\u7684\u4E00\u5929\uFF0C\u68D2\u68D2\u54D2\u2726"},{pose:"loaf",text:"\u4E34\u65F6\u5145\u7535\u8DB4\u4E09\u5341\u79D2\uFF0C\u4E0B\u4E00\u8F6E\u7ACB\u523B\u6EE1\u8840\u590D\u6D3B~"}],concise:[{pose:"drink",text:"\u8865\u6C34\u63D0\u9192\uFF1A\u559D\u53E3\u6C34\u3002"},{pose:"stretch",text:"\u4E45\u5750\u63D0\u793A\uFF1A\u6D3B\u52A8\u4E00\u4E0B\u80A9\u9888\u3002"},{pose:"loaf",text:"\u5F85\u547D\u4E2D\uFF0C\u6709\u9700\u8981\u968F\u65F6\u70B9\u51FB\u5BF9\u8BDD\u3002"},{pose:"happy",text:"\u5F53\u524D\u72B6\u6001\u6B63\u5E38\uFF0C\u7EE7\u7EED\u4FDD\u6301\u8282\u594F\u2726"},{pose:"idle",text:"\u96F7\u8FBE\u5F85\u547D\uFF0C\u968F\u65F6\u54CD\u5E94\u6307\u4EE4\u3002"}]};function Aa(t,n={},p=Math.random){let i=Array.isArray(t)&&t.length?t:_t.catgirl,r=n?.lastLine||"",v=n?.lastPose||"",b=i.filter(F=>F.text!==r&&F.pose!==v);b.length||(b=i.filter(F=>F.text!==r)),b.length||(b=i.filter(F=>F.pose!==v)),b.length||(b=i);let f=Math.max(0,Math.min(.999999,Number(p()))),k=b[Math.floor(f*b.length)];return{text:k.text,pose:k.pose}}var Bt="0.6.0-70b82ef2";var Ha={idle:"\u5F85\u673A\u6478\u9C7C",bored:"\u65E0\u804A\u6643\u60A0",sleeping:"\u6253\u76F9\u4F11\u7720",thinking:"\u601D\u8003\u89C4\u5212",reading:"\u9605\u8BFB\u8D44\u6599",writing:"\u7F16\u5199\u4EE3\u7801",terminal:"\u8FD0\u884C\u7EC8\u7AEF",searching:"\u8054\u7F51\u68C0\u7D22",browser:"\u64CD\u63A7\u7F51\u9875",delegating:"\u6307\u6325\u5B50\u4EE3\u7406",celebrating:"\u5E86\u795D\u80DC\u5229",praising:"\u6478\u5934\u5938\u5938",waiting:"\u7B49\u4F60\u56DE\u5E94",waiting_approval:"\u7B49\u5F85\u5BA1\u6279",error:"\u9047\u5230\u5F02\u5E38",loaf:"\u8DB4\u7740\u6652\u592A\u9633",floating:"\u53CD\u91CD\u529B\u6D6E\u7A7A",dragged:"\u88AB\u62CE\u8D77\u6765\u5566",dizzy:"\u7729\u6655\u661F\u4E91",redhot:"\u70B8\u6BDB\u7EA2\u6E29",coaxed:"\u987A\u6BDB\u54C4\u597D",drink:"\u8865\u5145\u80FD\u91CF",stretch:"\u4F38\u61D2\u8170\u4E2D",listening:"\u8BA4\u771F\u542C\u6253\u5B57",tired:"\u989D\u5EA6\u544A\u6025"},Ea={idle:"idle.webp",bored:"hum.webp",sleeping:"sleeping.webp",thinking:"thinking.webp",reading:"reading.webp",writing:"typing-bongo.webp",terminal:"running.webp",searching:"searching.webp",browser:"searching.webp",delegating:"delegating.webp",celebrating:"celebrate-confetti.webp",praising:"happy.webp",waiting:"asking.webp",waiting_approval:"approval-wave.webp",error:"oops.webp",vision:"vision-peek.webp",pomodoro:"pomodoro-tea.webp",loaf:"loaf.webp",floating:"float.webp",dizzy:"dizzy.webp",redhot:"redhot.webp",coaxed:"coaxed.webp",forgiven:"forgiven.webp",puffed:"puffed.webp",sulk:"sulk.webp",yawn:"yawn.webp",drink:"drink.webp",stretch:"stretch.webp",listening:"listening.webp",surprised:"surprised.webp",tired:"tired.webp",compact:"compact.webp",dangle1:"dangle-1.webp",dangle2:"dangle-2.webp"},Xa={idle:"chibi/f0.webp",celebrating:"chibi/f1.webp",praised:"chibi/f16.webp",sleeping:"chibi/f2.webp",terminal:"chibi/f4.webp",reading:"chibi/f7.webp",thinking:"chibi/f8.webp",writing:"chibi/f10.webp",delegating:"chibi/f11.webp",searching:"chibi/f13.webp",browser:"chibi/f13.webp",waiting:"chibi/f0.webp",error:"chibi/f15.webp",loaf:"chibi/f19.webp"};function se(t){return String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ga(t){if(!(t>0)||!Number.isFinite(t))return"\u5373\u5C06\u5237\u65B0";let n=Math.max(1,Math.round(t/1e3)),p=Math.floor(n/86400),i=Math.floor(n%86400/3600),r=Math.floor(n%3600/60);return p?p+"d"+i+"h":i?i+"h"+r+"m":Math.max(1,r)+"m"}function Wa(t,n){try{let Se=function(){let e=l?.settings?.skin||"default",o=qt(m,e,!1);k.style.setProperty("--pet-accent",o.accent)},Qe=function(){if(!Re)return;let e=!!String(Oe?.value||"").trim()&&!oe;Re.classList.toggle("is-ready",e)},me=function(e){try{typeof window.__geminiPetCmd=="function"&&window.__geminiPetCmd(JSON.stringify(e))}catch{}},Kt=function(){try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(e=>{e!==f&&(e.removeAttribute("data-gp-live"),e.remove())})}catch{}},St=function(e=Date.now()){return!!(oe||he&&e<Ie)},Mt=function(e,o,D=6500){Ee&&(clearTimeout(Ee),Ee=null),he=e||"",ve=o||"",Ie=he?Date.now()+D:0,he&&(Ee=setTimeout(()=>{if(Ee=null,!i()){Ce();return}Date.now()>=Ie-30&&(he="",ve="",Ie=0,_(!0))},D+40)),_(!0)},zt=function(){J&&(clearTimeout(J),J=null),G&&(clearTimeout(G),G=null)},Le=function(e,o,D=3600,B=""){if(!i()){Ce();return}zt();let M=Math.max(600,Number(D)||3600);O=e,$e=o,je=B,Q=Date.now()+M,_(!0),J=setTimeout(()=>{if(J=null,!i()){Ce();return}Date.now()>=Q-30&&(O="",$e="",je="",Q=0,_(!0))},M+40)},Pa=function(){let e=Date.now();if(P=e,X.play("PURR"),zt(),Q>e&&(O==="dizzy"||O==="redhot")||I&&I.getShakeScore()>=5){I&&I.setShakeScore(0),Q=0,Le("coaxed","\u54FC\u2026\u5495\u565C\u565C\u2026\u624D\u4E0D\u662F\u56E0\u4E3A\u88AB\u987A\u6BDB\u624D\u539F\u8C05\u4F60\u55B5\uFF01",3400,"\u2665"),me({type:"headpat"});return}if(l?.main?.status==="error"){Q=0,Le("forgiven","\u597D\u561B\u2026\u770B\u5728\u4E3B\u4EBA\u6478\u5934\u54C4\u6211\u7684\u4EFD\u4E0A\uFF0C\u5C31\u4E0D\u8DDF\u62A5\u9519\u8BA1\u8F83\u5566\u55B5~",3200,"\u2665"),me({type:"headpat"});return}N=e+2600,_(!0),G=setTimeout(()=>{G=null,i()&&_(!0)},2650),me({type:"headpat"}),l?.chatOnline&&l?.settings?.ambientAiEnabled!==!1&&me({type:"ambientPoke",kind:"pat"})},It=function(e){if(V=!!e,m.style.display=V?"":"none",V){X.unlock(),Se();let o=l?.affinity?.label||"",D=(l?.tonePresets||[]).find(B=>B.id===(l?.settings?.tonePreset||"catgirl"));S&&(S.textContent=D?.label||"Gemini \u5A18"),at&&(at.textContent=o),Qe(),setTimeout(()=>{try{Oe?.focus()}catch{}},20)}else oe||Mt("","",0);_(!0)},Dt=function(){if(!i()){Ce();return}if(P=Date.now(),l?.settings?.typingSync===!1)return;let e=Date.now();ue=ue.filter(D=>e-D<1500),ue.push(e);let o=l?.main?.status||"idle";I.isDragging()||N>e||St(e)||o!=="idle"&&o!=="bored"||(ue.length>=9?(O!=="happy"||e>Q-500)&&Le("happy","\u54C7\uFF01\u4E3B\u4EBA\u6253\u5B57\u624B\u901F\u597D\u50CF\u95EA\u7535\u5440\u2726",2400,"\u2726"):!A&&O!=="dizzy"&&O!=="redhot"&&(O!=="listening"||e>Q-400)&&Le("listening","\u55EF\u55EF\uFF0C\u8BA4\u771F\u542C\u4E3B\u4EBA\u6572\u6307\u4EE4\u4E2D\u55B5\uFF5E",2e3,"\u266A"))},Ma=function(){if(!i())return Ce(),!1;Kt();let e=ra();if(!e)return!1;if(f.parentElement!==e){try{getComputedStyle(e).position==="static"&&(e.style.position="relative")}catch{}e.appendChild(f),pe=e}let o=pa(e);if(h!==o){if(h)try{h.removeEventListener("input",Dt,!0)}catch{}h=o,h.addEventListener("input",Dt,!0)}return!0},Ta=function(e){let D=(e==="loaf"?-2:-8)+C;f.style.right=Math.round(z)+"px",f.style.bottom="calc(100% + "+Math.round(D)+"px)"},Ut=function(){let e=Number(l?.settings?.quotaThreshold??5);return Number.isFinite(e)?Math.max(1,Math.min(50,Math.round(e))):5},Ft=function(e){if(!e||!Array.isArray(e.groups)||!e.groups.length)return De;ft=e;let o=String(e?.speed?.model||l?.main?.modelName||""),D=/claude|anthropic|sonnet|opus|haiku|gpt/i.test(o),B=e.groups.find(Ge=>{let Ve=((Ge.id||"")+" "+(Ge.name||"")).toLowerCase();return D?/3p|claude|anthropic|gpt/.test(Ve):/gemini/.test(Ve)})||e.groups[0];if(!B)return De;let M=Ge=>{if(!Ge||Ge.available===!1||Ge.disabled)return null;if(Ge.expired)return 1;let Ve=typeof Ge.remaining=="number"?Ge.remaining:Ge.remainingFraction;return typeof Ve=="number"&&Number.isFinite(Ve)&&Ve>=0&&Ve<=1?Ve:null},qe=B.windows?.["5h"]||B.fiveHour,ye=B.windows?.weekly||B.weekly,le=M(qe),_e=M(ye),$=[];le!==null&&$.push("5h "+Math.round(le*100)+"%"),_e!==null&&$.push("\u5468 "+Math.round(_e*100)+"%");let Pe=B.name||B.id||"\u5F53\u524D\u6A21\u578B",ct=$.length?Pe+" \xB7 "+$.join(" \xB7 "):Pe,ht=null,Fe=null,Y=null;le!==null&&(_e===null||le<=_e)?(ht="5h\u989D\u5EA6",Fe=le,Y=qe):_e!==null&&(ht="\u5468\u989D\u5EA6",Fe=_e,Y=ye);let be=Ut(),Xe=Fe!==null&&Fe<be/100,gt=Fe!==null?Fe*100:100,st=gt<1&&gt>0?gt.toFixed(1):String(Math.round(gt)),Ot=Y?.resetAt?Math.max(0,Date.parse(Y.resetAt)-Date.now()):0,w=Ga(Ot);De={groupName:Pe,fivePct:le!==null?Math.round(le*100):null,weekPct:_e!==null?Math.round(_e*100):null,minFrac:Fe,isLow:Xe,summaryText:ct,alertText:Xe?"\u26A0 "+Pe+" "+ht+"\u4EC5\u5269 "+st+"%\uFF08"+w+"\u540E\u5237\u65B0\uFF09\uFF0C\u5FEB\u6CA1\u7535\u5566\u55B5\u{1F50B}":""};let ie=l?.settings?.quotaAlert!==!1,xe=Date.now();return Xe&&ie&&(!Rt||xe-Wt>3e5)&&(Wt=xe,Le("tired",De.alertText,7e3,"\u{1F50B}"),me({type:"quotaAlert",message:De.alertText})),Rt=Xe,kt()&&dt&&dt.ensureSettingsMounted(),De},_=function(e){if(!Ma()||!l)return;let o=l.settings||{},D=o.displayMode!=="desktop";if(f.setAttribute("data-hidden",D?"0":"1"),!D)return;let B=Date.now(),M=l.main||{},qe=l.subagents||[],ye=Array.isArray(l.pendingConfirmations)?l.pendingConfirmations:[],le=ye.find(d=>d.kind==="approval"),_e=l.ambientBubble&&(!l.ambientBubble.expiresAt||B<l.ambientBubble.expiresAt)?l.ambientBubble:null,$=B<N,Pe=B<Q&&O,ct=St(B),ht=B<it,Fe=ct||M.active&&M.status!=="idle"&&M.status!=="bored"&&M.status!=="sleeping";l.compactEvent&&l.compactEvent.id&&l.compactEvent.id!==pt&&(pt=l.compactEvent.id,o.compactNotify!==!1&&!I.isDragging()&&!Fe&&Le("compact",l.compactEvent.summary||"\u4E0A\u4E0B\u6587\u5DF2\u81EA\u52A8\u538B\u7F29\u7626\u8EAB",3e3,""));let Y=_e&&!le&&!V&&!ct&&!Fe?_e:null;if(Y&&Y.id!==rt){if(rt=Y.id,zt(),Q=0,N=0,o.soundEnabled!==!1){let T=Y.mood;X.play(T==="redhot"||T==="puffed"?"ANGRY":T==="pat"||T==="coaxed"?"PURR":T==="celebrating"?"SPARKLE":"CHIME")}let d=Math.max(1200,(Y.expiresAt||B+8500)-B);te&&clearTimeout(te),te=setTimeout(()=>{!Ye&&i()&&_(!0)},d+120)}let be=I.isDragging(),Xe=I.isDragMoved(),gt=I.getShakeScore(),st=M.status||"idle",Ot=!He||st==="error"||st==="waiting_approval"||st==="celebrating"||st==="praising";if(st!==He){if(Ot||B-a>=Ze)He=st,a=B,u&&(clearTimeout(u),u=null);else if(!u){let d=Math.max(40,Ze-(B-a)+10);u=setTimeout(()=>{u=null,i()&&_(!0)},d)}}let w=He||st,ie=M.actionText||"\u5F85\u673A\u4E2D",xe="";be&&Xe?gt>=9?(w="redhot",ie="\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",xe="\u{1F4A2}"):gt>=5?(w="dizzy",ie="\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",xe="\u{1F4AB}"):(w="surprised",ie="\u55B5\uFF01\uFF1F\u7A81\u7136\u88AB\u4E3B\u4EBA\u62CE\u8D77\u6765\u4E86\uFF01",xe="\u2757"):le?(w="waiting_approval",ie=le.summary||M.actionText||"\u6709\u540E\u53F0\u5BF9\u8BDD\u6B63\u5728\u7B49 Allow/Reject \u786E\u8BA4\u55B5\uFF01",xe="\u23F3"):ct?oe?(w="thinking",ie="\u8BA4\u771F\u601D\u8003\u56DE\u590D\u4E2D\u2026",xe="\u{1F4AD}"):(w=he,ie=ve||"\u2026",xe="\u2726"):$?(w="pat",ie=A==="loaf"?"\u8DB4\u7740\u88AB\u4E3B\u4EBA\u547C\u565C\u547C\u565C\u2026\u6696\u547C\u547C\u7684\u55B5\uFF5E":"\u547C\u565C\u565C\u2026\u518D\u591A\u6478\u4E24\u4E0B\u55B5\uFF5E",xe="\u2665"):M.status==="praising"&&(!Pe||O==="loaf")?(w="praising",ie=M.praiseLine||M.actionText||"\u8F9B\u82E6\u5566~ \u8FD9\u5757\u4EA4\u63A5\u5F97\u5F88\u6F02\u4EAE\uFF01",xe="\u2665"):Pe?(w=O,ie=$e||Ha[O]||ie,xe=je||""):C>28?(w="floating",ie="\u60AC\u505C\u5728\u534A\u7A7A\u5077\u770B\u4E3B\u4EBA\u5199\u5B57~\uFF08\u62D6\u4E0B\u53BB\u6216\u70B9\u5F52\u4F4D\u843D\u4E0B\uFF09"):A==="float"?(w="floating",ie=Fe?"\u53CD\u91CD\u529B\u60AC\u6D6E\u76EF\u7740\u5E72\u6D3B\u4E2D\uFF1A"+(M.actionText||"\u5DE5\u4F5C"):"\u53CD\u2014\u2014\u91CD\u2014\u2014\u529B\u2014\u2014\u55B5\uFF5E\uFF08\u6B63\u5728\u7A7A\u4E2D\u7FFB\u8EAB\uFF09"):A==="loaf"?(w="loaf",ie=Fe?"\u8DB4\u5728\u8F93\u5165\u6846\u4E0A\u76D1\u5DE5\u4E2D\uFF1A"+(M.actionText||"\u5DE5\u4F5C"):"\u8212\u8212\u670D\u670D\u8DB4\u5728\u8F93\u5165\u6846\u7BEE\u5B50\u4E0A\u6652\u592A\u9633\u55B5\uFF5E"):Y?(w=Y.mood||"happy",ie=Y.text||ie,xe=Y.mood==="celebrating"?"\u2726":Y.mood==="oops"?"\u{1F4A6}":""):W!==0&&!Fe&&(w="terminal",ie=W>0?"\u6E9C\u8FBE\u6E9C\u8FBE\u2026\u5411\u53F3\u5DE1\u903B\u8FB9\u6846\u55B5\uFF5E":"\u54D2\u54D2\u54D2\u2026\u5728\u8F93\u5165\u6846\u4E0A\u6563\u6B65\u5DE1\u903B\u4E2D\uFF5E"),Ta(w);let Ge=ye.map(d=>`${d.id}:${d.remindCount||0}:${d.canQuickAction}:${d.elapsedSec||0}`),Ve=JSON.stringify({h:$,pk:w,dl:ie,fx:xe,b:lt,m:M,s:qe,d:o.displayMode,p:o.praiseMode,sk:o.skin||"default",pp:o.pixelProps===!0,mp:A,dr:be&&Xe,lf:C>28,wl:W,lb:ht,fl:g,ap:ae,pc:Ge,cpo:V,ab:Y?Y.id:"",cw:oe,am:he,au:Ie>B});if(!e&&Ve===y)return;y=Ve;let ea=!1;for(let d of ye){let T=Ke.get(d.id);(T===void 0||(d.remindCount||0)>T)&&(ea=!0),Ke.set(d.id,d.remindCount||0)}ea&&o.alertSound!==!1&&X.play("CHIME");let ta=JSON.stringify(ye);if(ta!==We)if(We=ta,!ye.length)j.style.display="none",j.innerHTML="";else{let d=ye.slice(0,4),T=Math.max(0,ye.length-d.length);j.style.display="",j.innerHTML=d.map(c=>{let E=c.kind==="plan_review"?"plan":c.kind==="turn_done"?"done":"",Z=c.kind==="plan_review"?'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="2.5" width="10" height="11" rx="1.5"/><path d="M5.5 6h5M5.5 8.8h5M5.5 11.4h3"/></svg>':c.kind==="turn_done"?'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg>':'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5L14 13H2L8 2.5z"/><path d="M8 6.5v3M8 11.3h.01"/></svg>',wt=c.kind==="plan_review"?Z+"\u7B49\u62CD\u677F":c.kind==="turn_done"?Z+"\u5DF2\u5B8C\u6210":Z+"\u5F85\u5BA1\u6279",Pt="";return c.kind==="approval"&&c.canQuickAction?Pt='<div class="gp-card-acts"><button type="button" class="gp-card-act allow" data-gpc-act="allow" data-gpc-id="'+se(c.id)+'">\u5141\u8BB8</button><button type="button" class="gp-card-act reject" data-gpc-act="reject" data-gpc-id="'+se(c.id)+'">\u62D2\u7EDD</button></div>':c.kind==="plan_review"&&(Pt=c.canQuickAction?'<div class="gp-card-acts"><button type="button" class="gp-card-act allow" data-gpc-act="allow" data-gpc-id="'+se(c.id)+'">\u540C\u610F\u7EE7\u7EED</button><button type="button" class="gp-card-act" data-gpc-focus="'+se(c.id)+'">\u53BB\u67E5\u770B</button><button type="button" class="gp-card-act" data-gpc-del="'+se(c.id)+'">\u5DF2\u5904\u7406</button></div>':'<div class="gp-card-acts"><button type="button" class="gp-card-act" data-gpc-focus="'+se(c.id)+'">\u53BB\u62CD\u677F</button><button type="button" class="gp-card-act" data-gpc-del="'+se(c.id)+'">\u5DF2\u5904\u7406</button></div>'),'<div class="gp-card" data-gpc-card="'+se(c.id)+'"><div class="gp-card-head"><span class="gp-card-proj"><span class="gp-card-dot" style="background:'+se(c.projectColor||"#a1a1aa")+'"></span>'+se((c.projectName||"Antigravity")+" \xB7 "+(c.sessionTitle||""))+'</span><span class="gp-card-meta"><span class="gp-card-kind '+E+'">'+wt+"</span><span>"+(c.elapsedSec||0)+'s</span><button type="button" class="gp-card-del" data-gpc-del="'+se(c.id)+'" title="\u5FFD\u7565">\xD7</button></span></div><div class="gp-card-sum">'+se(c.summary||"")+"</div>"+Pt+"</div>"}).join("")+(T>0?'<div class="gp-stack-more"><span>+'+T+' \u6761\u5F85\u786E\u8BA4</span><button type="button" class="gp-card-del" data-gpc-clear="1" title="\u5FFD\u7565\u5168\u90E8">\u5FFD\u7565\u5168\u90E8</button></div>':""),j.querySelectorAll("[data-gpc-del]").forEach(c=>{c.addEventListener("mousedown",E=>E.stopPropagation()),c.addEventListener("click",E=>{E.stopPropagation();let Z=c.getAttribute("data-gpc-del");Z&&me({type:"confirmationDismiss",id:Z})})}),j.querySelectorAll("[data-gpc-focus]").forEach(c=>{c.addEventListener("mousedown",E=>E.stopPropagation()),c.addEventListener("click",E=>{E.stopPropagation();let Z=c.getAttribute("data-gpc-focus");Z&&me({type:"confirmationFocus",id:Z})})}),j.querySelectorAll("[data-gpc-act]").forEach(c=>{c.addEventListener("mousedown",E=>E.stopPropagation()),c.addEventListener("click",E=>{E.stopPropagation();let Z=c.getAttribute("data-gpc-id"),wt=c.getAttribute("data-gpc-act");Z&&wt&&(c.disabled=!0,me({type:"confirmationAction",id:Z,decision:wt}))})}),j.querySelectorAll("[data-gpc-card]").forEach(c=>{c.addEventListener("click",E=>{E.stopPropagation();let Z=c.getAttribute("data-gpc-card");Z&&me({type:"confirmationFocus",id:Z})})}),j.querySelector("[data-gpc-clear]")?.addEventListener("click",c=>{c.stopPropagation(),me({type:"confirmationDismissAll"})})}let vt=I.getActiveSkin();I.syncRigSkin(!1),de.style.display=o.pixelProps===!0?"":"none";let yt=w==="pat"?"pat.webp":Ea[w]||"idle.webp";if(!$&&!be&&!Pe&&!ct&&M.status==="celebrating"&&qe.length>0&&w==="celebrating")yt="proud.webp";else if(!$&&!be&&!Pe&&!ct&&W!==0)yt=ae%2===0?"running.webp":"happy.webp";else if(!$&&!be&&!Pe&&!ct&&!A&&(w==="idle"||w==="bored")){let d=ae%16;w==="bored"?yt=d===6||d===7||d===14||d===15?"yawn.webp":"hum.webp":yt=d===5||d===6?"idle-2.webp":d===11||d===12?"idle-3.webp":d===15?"yawn.webp":"idle.webp"}let Yt=!1,_a=(d=>{if(vt!=="default"){let T="skins/"+vt+"/";if(r[T+d])return r[T+d];if(d==="edge_left_peek.webp"&&r[T+"edge_right_peek.webp"])return Yt=!0,r[T+"edge_right_peek.webp"];if(d==="mini.webp"){if(r[T+"compact.webp"])return r[T+"compact.webp"];if(r[T+"idle.webp"])return r[T+"idle.webp"]}if(r[T+"idle.webp"])return r[T+"idle.webp"]}return r[d]?r[d]:d==="edge_left_peek.webp"&&r["edge_right_peek.webp"]?(Yt=!0,r["edge_right_peek.webp"]):d==="mini.webp"?r["compact.webp"]||r["idle.webp"]||"":r["idle.webp"]||I.resolveSprite(d)})(yt),xt=M.status==="praising"&&!be&&!$,et=["gp-main"];be&&Xe?et.push("gp-dragged"):w==="dizzy"||w==="redhot"?et.push("gp-dizzy"):w==="loaf"?et.push("gp-loaf"):w==="floating"?et.push("gp-floating"):W!==0?et.push("gp-walking"):xt?et.push("gp-praising"):($||w==="celebrating"||w==="happy"||w==="coaxed")&&et.push("gp-happy"),ht&&et.push("gp-land"),g!==Yt&&et.push("gp-flip-left");let Ba='<svg class="gp-pat-hand" viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><path d="M8 16 C8 10 13 6 19 6 C25 6 29 10 29 15 C29 20 25 23 18 23 C12 23 8 20 8 16 Z" fill="#ffe8dc" stroke="#7c3aed" stroke-width="2"/><path d="M13 13 L13 18 M18 12 L18 18 M23 13 L23 18" stroke="#f472b6" stroke-width="1.8" stroke-linecap="round"/></svg>',Ra=qe.length?qe.slice(0,4).map((d,T)=>{let c=d.status==="praised"||xt&&!d.active,E=c?"chibi/f16.webp":Xa[d.status]||"chibi/f8.webp",Z=c?"happy.webp":Ea[d.status]||"thinking.webp",wt=vt!=="default"?r["skins/"+vt+"/"+E]||I.resolveSprite(Z)||r[E]||"":r[E]||"",Pt=(d.role?d.role+": ":"")+(d.actionText||""),sa=T===0&&Y?.subagentLine?Y.subagentLine:"";return'<div class="gp-chibi-wrap" title="'+se(Pt)+'">'+(sa?'<div class="gp-chibi-say">'+se(sa)+"</div>":"")+'<div class="gp-chibi-tip">'+se(d.actionText||d.role)+'</div><div class="gp-chibi '+(c?"gp-praised":"")+'" style="animation-delay:'+(T*.2).toFixed(2)+'s">'+(c?Ba+'<span class="gp-sub-heart">\u2665</span>':"")+'<img src="'+wt+'" alt="sub" /></div></div>'}).join(""):"",jt=!be&&!$&&!Pe&&M.status==="celebrating"&&o.tokenReport!==!1&&!!M.turnTokenReport,Tt=!be&&!$&&!Pe&&M.status==="waiting_approval",Ht=!!(Y&&!be&&!$&&!Pe&&!Tt),za=!V&&(be&&Xe||$||Pe||xt||jt||Tt||Ht),Xt=xt&&!be&&!$&&!Pe?M.praiseLine||"\u8F9B\u82E6\u5566\uFF5E\u6478\u6478\u5934\u5938\u5956\u55B5\u2726":Tt?M.actionText||"\u23F3 \u6709\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85 Allow/Reject \u5BA1\u6279\u786E\u8BA4\u55B5\uFF01":Ht?Y.text:jt?M.turnTokenReport:$&&l?.memory?.quip&&Math.random()<.35?l.memory.quip:ie,Ia=jt||typeof Xt=="string"&&Xt.indexOf("\u{1F4CA}")>=0?"token":Tt||w==="tired"||w==="redhot"||w==="dizzy"||M.status==="error"?"warn":$||xt||w==="pat"||w==="coaxed"||w==="praising"||w==="happy"?"praise":"soft";if(za){Se();let d=k.style.display==="none",T=String(Xt||"").replace(/\s*✦+/g,"").trim();k.style.display="",k.setAttribute("data-mood",Ia),F.textContent!==T&&(F.textContent=T,F.title=T);let c=Ht&&Array.isArray(Y?.chips)?Y.chips:[];c.length?(R.style.display="",R.innerHTML=c.map(E=>'<button type="button" class="gp-chip" data-amb-id="'+se(Y.id)+'" data-amb-label="'+se(E.label)+'" data-amb-intent="'+se(E.intent||E.label)+'">'+se(E.label)+"</button>").join(""),R.querySelectorAll(".gp-chip").forEach(E=>{E.addEventListener("mousedown",Z=>{Z.stopPropagation()}),E.addEventListener("click",Z=>{Z.stopPropagation(),X.unlock(),X.play("CHIME"),E.disabled=!0,me({type:"ambientChip",utteranceId:E.getAttribute("data-amb-id")||"",chipLabel:E.getAttribute("data-amb-label")||"",chipIntent:E.getAttribute("data-amb-intent")||""})})})):(R.style.display="none",R.innerHTML=""),d&&(k.style.animation="none",k.offsetWidth,k.style.animation="")}else k.style.display="none",R.style.display="none",R.innerHTML="";let aa=JSON.stringify({subs:qe,isPraising:xt,subSay:Y?.subagentLine||"",skin:vt});aa!==Je&&(Je=aa,qe.length?(ee.style.display="",ee.innerHTML=Ra):(ee.style.display="none",ee.innerHTML="")),x.className=et.join(" "),re.style.display=C>12||be&&Xe?"none":"",be&&Xe||(we.style.display!=="none"&&(we.style.display="none"),ne.style.display!==""&&(ne.style.display=""));let ia=vt+":"+yt;ia!==U&&(U=ia,ne.src=_a),xe?(Me.style.display="",Me.textContent=xe):Me.style.display="none",be&&Xe?x.style.transform="rotate("+I.getDragTiltDeg().toFixed(1)+"deg) scale(1.04)":x.style.transform=""},Vt=function(){if(At&&clearTimeout(At),!i())return;let e=ka(l?.settings?.bubbleActivity||"normal");At=setTimeout(()=>{if(!i()){Ce();return}try{let o=Date.now(),D=l?.main||{},B=l?.settings||{};if(B.displayMode==="desktop")return;if(B.staticFocusMode){W!==0&&(W=0,_(!0));return}if(!(!St(o)&&Sa({isDragging:I.isDragging(),isDropping:it>o,isSleeping:D.status==="sleeping",isChatOpen:V,isWaitingReply:oe,isApprovalActive:D.status==="waiting_approval",isAgentBusy:!!(D.active&&D.status!=="idle"&&D.status!=="bored"),isContextMenuOpen:!1,isHiddenByBlacklist:!1,isSettingsOpen:kt()}))){D.active&&W!==0&&(W=0,_(!0));return}if(N>o||o<Q||C>28||A||o-P<1e4)return;if(Math.random()<.25){P=o;let qe=Math.max(40,(pe?.clientWidth||500)-96),ye=z>qe*.65?-1:z<36?1:Math.random()<.5?-1:1;W=ye,g=ye>0;let le=Math.round(32+Math.random()*68),_e=Math.max(18,Math.min(qe,z+ye*le)),$=z-_e;fe&&(clearInterval(fe),fe=null),q&&(clearTimeout(q),q=null),_(!0),f.style.transition="transform 1.85s cubic-bezier(0.22, 1, 0.36, 1)",f.style.transform="translate3d("+$.toFixed(1)+"px,0,0)",fe=setInterval(()=>{if(!i()||W===0||I.isDragging()){clearInterval(fe),fe=null;return}ae++,_(!1)},240),q=setTimeout(()=>{if(q=null,fe&&(clearInterval(fe),fe=null),!i()){Ce();return}!I.isDragging()&&W!==0&&(z=_e,f.classList.add("gp-no-trans"),f.style.transition="",f.style.transform="",f.offsetHeight,f.classList.remove("gp-no-trans")),W=0,_(!0)},1900)}else{P=o;let qe=B.tonePreset||"catgirl",ye=_t[qe]||_t.catgirl,le=Aa(ye,ze);ze={lastLine:le.text,lastPose:le.pose},Le(le.pose||"happy",le.text,5600,"\u266A")}}finally{Vt()}},e)},bt=function(){if(i())try{me({type:"pageTelemetry",...Gt()})}catch{}},Ce=function(){if(!Jt){Jt=!0;try{At&&clearTimeout(At)}catch{}try{te&&clearTimeout(te)}catch{}try{u&&clearTimeout(u)}catch{}try{J&&clearTimeout(J)}catch{}try{G&&clearTimeout(G)}catch{}try{Te&&clearTimeout(Te)}catch{}try{Ee&&clearTimeout(Ee)}catch{}try{q&&clearTimeout(q)}catch{}try{fe&&clearInterval(fe)}catch{}try{clearInterval(La)}catch{}try{clearInterval(Ca)}catch{}try{clearInterval(qa)}catch{}try{window.removeEventListener("focus",bt)}catch{}try{window.removeEventListener("blur",bt)}catch{}try{I.cleanup()}catch{}try{Et&&clearTimeout(Et)}catch{}try{Qt.disconnect()}catch{}try{h&&h.removeEventListener("input",Dt,!0)}catch{}try{f.removeAttribute("data-gp-live"),f.remove()}catch{}if(i()){try{document.getElementById(ut)?.remove()}catch{}try{document.getElementById(Lt)?.remove()}catch{}}}};if(window.__geminiComposerPet&&window.__geminiComposerPet.version===Bt)return window.__geminiComposerPet.setState(n),"already-mounted";try{window.__geminiComposerPet?.destroy?.()}catch{}try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(e=>{e.removeAttribute("data-gp-live"),e.remove()})}catch{}let p="gp-"+Math.random().toString(36).slice(2)+"-"+Date.now();window.__geminiComposerPetInst=p;let i=()=>window.__geminiComposerPetInst===p,r=t||{},v=[];setTimeout(()=>{try{for(let e of Object.values(r)){let o=new Image;o.src=e,typeof o.decode=="function"&&o.decode().catch(()=>{}),v.push(o)}}catch{}},80);let b=document.getElementById(Lt);b||(b=document.createElement("style"),b.id=Lt,document.head.appendChild(b)),b.textContent=na;let f=document.createElement("div");f.id="ag-gemini-pet-dock",f.setAttribute("data-ag-no-i18n",""),f.setAttribute("data-ag-owned","1"),f.setAttribute("data-gp-live","1"),f.setAttribute("data-gp-inst",p);let k=document.createElement("div");k.className="gp-toast",k.style.display="none",k.innerHTML='<div class="gp-toast-row"><span class="gp-toast-dot"></span><span class="gp-toast-txt"></span></div>';let F=k.querySelector(".gp-toast-txt"),K=document.createElement("div");K.className="gp-stage";let ee=document.createElement("div");ee.className="gp-chibis",ee.style.display="none";let x=document.createElement("div");x.className="gp-main",x.title="\u6309\u4F4F\u62D6\u62FD(\u677E\u624B\u81EA\u7136\u4E0B\u843D \xB7 \u6447\u6643\u4F1A\u6655) \xB7 \u5355\u51FB\u8DA3\u5473\u52A8\u4F5C \xB7 \u53CC\u51FB\u6478\u5934 \xB7 \u53F3\u952E\u5207\u6362\u8DB4\u7740/\u7AD9\u7ACB";let re=document.createElement("div");re.className="gp-shadow";let ne=document.createElement("img");ne.alt="Gemini \u5A18";let we=document.createElement("div");we.className="gp-rig",we.style.display="none";let ke=document.createElement("img");ke.className="gp-rig-tail";let tt=document.createElement("img");tt.className="gp-rig-legl";let Ne=document.createElement("img");Ne.className="gp-rig-legr";let L=document.createElement("img");L.className="gp-rig-body",we.appendChild(ke),we.appendChild(tt),we.appendChild(Ne),we.appendChild(L);let de=ma({onHop:()=>{X.play("CHIME"),me({type:"interaction",kind:"props"}),Le("happy","\u50CF\u7D20\u5C0F\u4F19\u4F34\u548C\u5C0F\u4ED9\u4EBA\u638C\u4E5F\u5728\u8F93\u5165\u6846\u966A\u7740\u4E3B\u4EBA\u55B5\u2726",2400,"\u2726")}}),j=document.createElement("div");j.className="gp-stack",j.style.display="none";let s='<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 13V3.5M8 3.5L3.8 7.7M8 3.5L12.2 7.7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',m=document.createElement("div");m.className="gp-chat-pop",m.style.display="none",m.innerHTML='<div class="gp-chat-head"><span class="gp-chat-title"><span class="gp-chat-dot"></span><span class="gp-chat-name">\u539F\u7248\u732B\u5A18</span><span class="gp-chat-aff"></span></span><button type="button" class="gp-chat-close" title="\u6536\u8D77 (Esc)" aria-label="\u6536\u8D77">\xD7</button></div><div class="gp-chat-body">\u70B9\u6211\u804A\u804A\u8FD1\u51B5\uFF0C\u6216\u76F4\u63A5\u8F93\u5165 <code class="gp-cmd">/pat</code> <code class="gp-cmd">/loaf</code> <code class="gp-cmd">/sleep</code></div><form class="gp-chat-form"><input class="gp-chat-input" type="text" placeholder="\u8DDF Gemini \u5A18\u8BF4\u70B9\u5565..." /><button class="gp-chat-send" type="submit" title="\u53D1\u9001" aria-label="\u53D1\u9001">'+s+"</button></form>";let S=m.querySelector(".gp-chat-name"),at=m.querySelector(".gp-chat-aff"),H=m.querySelector(".gp-chat-body"),Oe=m.querySelector(".gp-chat-input"),ot=m.querySelector(".gp-chat-form"),Re=m.querySelector(".gp-chat-send");for(let e of["mousedown","click","dblclick","contextmenu"])m.addEventListener(e,o=>{o.stopPropagation()});m.addEventListener("keydown",e=>{e.key==="Escape"&&!e.isComposing&&V&&(e.preventDefault(),e.stopPropagation(),It(!1))}),Oe?.addEventListener("input",Qe);let Me=document.createElement("span");Me.className="gp-fx",Me.style.display="none";let R=document.createElement("div");R.className="gp-chips",R.style.display="none",k.appendChild(R);let Ye=!1,rt="",pt="",te=null;k.addEventListener("mouseenter",()=>{Ye=!0}),k.addEventListener("mouseleave",()=>{Ye=!1}),x.appendChild(re),x.appendChild(ne),x.appendChild(we),x.appendChild(Me),K.appendChild(ee),K.appendChild(de),K.appendChild(x),f.appendChild(j),f.appendChild(m),f.appendChild(k),f.appendChild(K);let U="",Je="",We="",Ke=new Map,l=n,X=xa({isEnabled:()=>l?.settings?.soundEnabled!==!1}),V=!1,Ae="",Ue="",oe=!1,ge="",ze={lastLine:"",lastPose:""},N=0,G=null,lt=!1,z=54,C=0,A="",O="",$e="",je="",Q=0,J=null,he="",ve="",Ie=0,Ee=null,W=0,it=0,Te=null,g=!1,y="",pe=null,h=null,ue=[],P=Date.now(),ae=0,Ze=600,He="",a=0,u=null,q=null,fe=null,De=null,ft=null,Rt=!1,Wt=0,I=null,mt=null;k.addEventListener("mousedown",e=>{e.stopPropagation(),mt={x:e.clientX,y:e.clientY}}),k.addEventListener("click",e=>{if(e.stopPropagation(),!(I.isDragging()||l?.main?.status==="waiting_approval")){if(mt&&Math.hypot(e.clientX-mt.x,e.clientY-mt.y)>=5){mt=null;return}mt=null,It(!V)}}),m.addEventListener("mousedown",e=>e.stopPropagation()),m.addEventListener("click",e=>e.stopPropagation()),m.querySelector(".gp-chat-close")?.addEventListener("click",e=>{e.stopPropagation(),It(!1)}),ot?.addEventListener("submit",e=>{e.preventDefault(),e.stopPropagation();let o=String(Oe?.value||"").trim();!o||oe||(X.unlock(),oe=!0,ge="",W!==0&&(fe&&(clearInterval(fe),fe=null),q&&(clearTimeout(q),q=null),W=0,f.style.transition="",f.style.transform=""),Ee&&(clearTimeout(Ee),Ee=null),he="",ve="",Ie=0,Re&&(Re.disabled=!0),H&&(H.innerHTML='<div class="gp-chat-q">\u6211: '+se(o)+'</div><div class="gp-chat-a" data-gp-stream="1">\u2026</div>',H.scrollTop=H.scrollHeight),Oe&&(Oe.value=""),Qe(),_(!0),me({type:"chatSend",sessionId:Ae||void 0,message:o}))}),I=ha({dock:f,mainEl:x,mainImgEl:ne,shadowEl:re,rigEl:we,rigTailEl:ke,rigLegLEl:tt,rigLegREl:Ne,rigBodyEl:L,toastEl:k,toastTxtEl:F,fxEl:Me,sprites:r,getState:()=>l,isAlive:i,getCustomRight:()=>z,setCustomRight:e=>{z=e},getCustomLift:()=>C,setCustomLift:e=>{C=e},getManualPose:()=>A,setManualPose:e=>{A=e},getFlipLeft:()=>g,setFlipLeft:e=>{g=e},setWalkingDir:e=>{W=e},getCurrentAnchor:()=>pe,setLastActivityAt:e=>{P=e},getLastMainFile:()=>U,setLastMainFile:e=>{U=e},getQuotaInfo:()=>De,render:e=>_(e),setTempReaction:Le,triggerHeadpat:Pa,onSound:e=>X.play(e),onInteraction:(e,o)=>me({type:"interaction",kind:e,detail:o}),onAmbientPoke:e=>me({type:"ambientPoke",kind:e}),isAiActive:()=>St(),onLandBounce:e=>{X.play("BOING"),Te&&(clearTimeout(Te),Te=null),it=Date.now()+e,_(!0),Te=setTimeout(()=>{Te=null,it=0,i()&&_(!0)},e+20)}});let dt=null;dt=ya({getState:()=>l,sendCmd:me,getQuotaThreshold:Ut,getQuotaInfo:()=>De,reEvaluateQuota:()=>{Rt=!1,ft&&Ft(ft)},getManualPose:()=>A,setManualPose:e=>{A=e,C=0},resetPetPosition:()=>{z=54,C=0,A="",O="",Q=0},render:e=>_(e)});let La=setInterval(()=>{if(!i()){Ce();return}if((l?.settings||{}).displayMode==="desktop"||I.isDragging()||St()||V||N>Date.now()||Date.now()<Q||A)return;((l?.main?.status||"idle")==="idle"||W!==0)&&(ae++,_(!1))},850),At=null;Vt();let Et=null,Qt=new MutationObserver(()=>{if(!i()){Ce();return}Et||(Et=setTimeout(()=>{if(Et=null,!i()){Ce();return}Kt(),f.isConnected||_(!0),!I.isDragging()&&kt()&&dt.ensureSettingsMounted()},120))});Qt.observe(document.body,{childList:!0,subtree:!0});async function Nt(){let e=await ca();e&&Ft(e)}let Ca=setInterval(()=>{if(!i()){Ce();return}Nt()},15e3);setTimeout(()=>{if(!i()){Ce();return}Nt()},1500);let qa=setInterval(bt,2500);window.addEventListener("focus",bt),window.addEventListener("blur",bt),setTimeout(bt,600);let Jt=!1,$t=0,Zt=0;return window.__geminiComposerPet={version:Bt,setState(e){if(!i()){Ce();return}if(I.isDragging()){l=e;return}l=e;let o=Date.now();e?.visionResult?.ts&&e.visionResult.ts!==$t?($t=e.visionResult.ts,Le("vision",e.visionResult.text,8e3,"\u{1F440}")):e?.energy?.breakDue&&o-Zt>6e5?(Zt=o,Le("pomodoro","\u4E3B\u4EBA\u5DF2\u7ECF\u8FDE\u7EED\u4E13\u6CE8 "+e.energy.workMinutes+" \u5206\u949F\u5566\uFF0C\u8D77\u8EAB\u559D\u53E3\u6C34\u4F38\u4E2A\u61D2\u8170\u55B5\u{1F4A7}",7500,"\u{1F4A7}")):_(!1),kt()&&dt.ensureSettingsMounted()},setPose(e){return A=e||"",C=0,_(!0),A},playAction(e){return e==="drink"?Le("drink","\u5428\u5428\u5428\uFF5E\u8865\u6EE1\u80FD\u91CF\u7EE7\u7EED\u5E72\u6D3B\uFF01",3200,"\u{1F4A7}"):e==="stretch"?Le("stretch","\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726"):e==="dizzy"?Le("dizzy","\u55B5\u545C\u545C\u2026\u6655\u5934\u8F6C\u5411\u4E86 >_<",3600,"\u{1F4AB}"):e==="loaf"?(A="loaf",C=0,O="",Q=0,_(!0)):e==="stand"&&(z=54,A="",C=0,O="",Q=0,I.setShakeScore(0),f.style.transform="",f.style.transition="",_(!0)),!0},mountSettings(){return dt.ensureSettingsMounted()},checkQuota(e){return e?Ft(e):Nt().then(()=>De)},onChatEvent(e){if(!(!i()||!e||typeof e!="object")){if(e.type==="start"){!Ae&&e.sessionId&&(Ae=e.sessionId),e.requestId&&(Ue=e.requestId);return}if(!(e.sessionId&&Ae&&e.sessionId!==Ae)&&!(e.requestId&&Ue&&e.requestId!==Ue)){if(e.type==="mood"&&e.mood)Mt(e.mood,ge||"\u2026",6500),X.play(e.mood==="redhot"||e.mood==="puffed"?"ANGRY":"CHIME");else if(e.type==="delta"&&e.text){if(ge+=e.text,H){let o=H.querySelector('[data-gp-stream="1"]');o?o.textContent=ge:H.textContent=ge,H.scrollTop=H.scrollHeight}}else if(e.type==="done"){oe=!1,Re&&(Re.disabled=!1);let o=String(e.text||ge||"").trim();if(H&&o){let D=H.querySelector('[data-gp-stream="1"]');D?D.textContent=o:H.textContent=o,H.scrollTop=H.scrollHeight}e.mood&&o?Mt(e.mood,o,5600):_(!0),X.play("SPARKLE")}else if(e.type==="error"){if(oe=!1,Re&&(Re.disabled=!1),H){let o=H.querySelector('[data-gp-stream="1"]');o?o.textContent="\u521A\u521A\u8D70\u795E\u4E86\u4E00\u4E0B\uFF0C\u518D\u8BF4\u4E00\u904D\u597D\u4E0D\u597D\u55B5~":H.textContent="\u521A\u521A\u8D70\u795E\u4E86\u4E00\u4E0B\uFF0C\u518D\u8BF4\u4E00\u904D\u597D\u4E0D\u597D\u55B5~",H.scrollTop=H.scrollHeight}Mt("","",0)}}}},getTelemetry(){return Gt()},tryClickApproval(e,o="approval"){return fa(e,o)},getDebugState(){return{version:Bt,spriteCount:Object.keys(r).length,dockCount:document.querySelectorAll("#ag-gemini-pet-dock").length,customRightPx:z,customLiftPx:C,manualPose:A,tempMood:O,shakeScore:I.getShakeScore(),dragging:I.isDragging(),quotaInfo:De}},destroy:Ce},_(!0),kt()&&dt.ensureSettingsMounted(),"mounted"}catch(p){return"err:"+String(p&&p.stack?p.stack:p)}}if(typeof window<"u"&&window.__GP_BOOT_STATE__){let t=Wa(window.__GP_BOOT_SPRITES__,window.__GP_BOOT_STATE__);window.__GP_BOOT_RESULT__=t}})();
