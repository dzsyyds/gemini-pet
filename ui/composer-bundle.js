(()=>{var qt="ag-gemini-pet-composer-css",da=`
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
#ag-gemini-pet-dock .gp-card-kind.risk {
  background: rgba(248, 113, 113, 0.16);
  color: #FCA5A5;
  border-color: rgba(248, 113, 113, 0.34);
}
#ag-gemini-pet-dock .gp-card.gp-risk-high {
  border-color: rgba(248, 113, 113, 0.36);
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
#ag-gemini-pet-dock .gp-card-act.allow.is-cooling {
  opacity: 0.55;
  cursor: wait;
}
#ag-gemini-pet-dock .gp-card-act.allow.is-armed {
  background: rgba(245, 158, 11, 0.22);
  color: #fbbf24;
  border-color: rgba(245, 158, 11, 0.45);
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
`;var ft="ag-gemini-pet-settings-sec",$a=new Set(["Appearance","\u5916\u89C2","\u5916\u89C0","\u5916\u89B3","General","\u901A\u7528","\u4E00\u822C"]);function ua(){let t=Array.from(document.querySelectorAll('[data-testid="agent-input-box"] .surface-composer-card')).filter(a=>!a.closest('[data-testid="subagent-tab-conversation"]')),o=t.find(a=>a.offsetWidth>0&&a.offsetHeight>0);if(o||t[0])return o||t[0];let r=Array.from(document.querySelectorAll('[data-testid="agent-input-box"]')).filter(a=>!a.closest('[data-testid="subagent-tab-conversation"]'));return r.find(a=>a.offsetWidth>0&&a.offsetHeight>0)||r[0]||null}function fa(t){return t?t.closest('[data-testid="agent-input-box"]')||t:null}function kt(){return!!document.querySelector('[role="dialog"]')}function ma(){let t=null;for(let a of document.querySelectorAll('[role="dialog"] h2'))if($a.has((a.textContent||"").trim())&&(t=a.closest("div.p-6")||a.parentElement?.parentElement,t))break;if(!t)return null;let o=Array.from(t.querySelectorAll("div.space-y-2")).filter(a=>!a.id.startsWith("ag-cs-")&&a.id!==ft&&!a.parentElement?.closest("div.space-y-2")),r=o[o.length-1];return{panel:t,mountParent:r?.parentElement||t}}async function ba(){try{let t=null;return typeof window.agPulseHost?.getMetrics=="function"&&(t=await window.agPulseHost.getMetrics({force:!1}).catch(()=>null)),!t&&typeof window.__agPrismMetricsBridge?.getMetrics=="function"&&(t=await window.__agPrismMetricsBridge.getMetrics({force:!1}).catch(()=>null)),t}catch{return null}}var Ja=/^(Allow|Allow Once|Always Allow|Approve|Accept|Accept all|Proceed|Run|Run command|Confirm|允许|仅此次允许|始终允许|同意|批准|继续执行|运行|执行|确定|确认)(\s.*)?$/i,ga=/^(Always Allow|始终允许)(\s.*)?$/i,Za=/^(Reject|Deny|Decline|Cancel|Skip|拒绝|取消|跳过)(\s.*)?$/i,ei=/^Cancel\s*\(Ctrl/i,ti=/^(Proceed|Proceed with plan|Approve plan|Accept plan|批准方案|同意方案|确认执行|继续执行)$/i;function pt(t){return(t?.textContent||t?.getAttribute?.("aria-label")||t?.getAttribute?.("title")||"").replace(/\s+/g," ").trim()}function ha(t){if(!t||t.disabled||t.getAttribute?.("aria-disabled")==="true"||t.closest("#ag-gemini-pet-dock")||t.closest('[role="dialog"]')||t.closest(".agy-aux-tab")||t.closest('[data-testid="background-task-row"]'))return!1;let o=t.getBoundingClientRect();return o.width>8&&o.height>8}function va(){try{let t=Array.from(document.querySelectorAll('button, [role="button"]')).filter(ha),o=t.filter(b=>Ja.test(pt(b))),r=t.filter(b=>{let f=pt(b);return Za.test(f)&&!ei.test(f)}),a=new Map;for(let b of o){let f=b.parentElement,c=f?.parentElement,w=c&&c!==document.body&&c!==document.documentElement?c:null,M=(f?r.find(d=>f.contains(d)):null)||(w?r.find(d=>w.contains(d)):null);if(!M)continue;let C=a.get(M);(!C||ga.test(pt(C.allowBtn))&&!ga.test(pt(b)))&&a.set(M,{allowBtn:b,rejectBtn:M})}let n=Array.from(a.values());if(n.length===1)return{found:!0,unique:!0,allowBtn:n[0].allowBtn,rejectBtn:n[0].rejectBtn,allowLabel:pt(n[0].allowBtn).slice(0,24),rejectLabel:pt(n[0].rejectBtn).slice(0,24)};if(n.length>1)return{found:!0,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}catch{}return{found:!1,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}function ya(){try{let o=Array.from(document.querySelectorAll('button, [role="button"]')).filter(ha).filter(r=>ti.test(pt(r)));if(o.length===1)return{found:!0,unique:!0,proceedBtn:o[0],proceedLabel:pt(o[0]).slice(0,24)};if(o.length>1)return{found:!0,unique:!1,proceedBtn:null,proceedLabel:""}}catch{}return{found:!1,unique:!1,proceedBtn:null,proceedLabel:""}}function xa(t,o="approval"){let r=va(),a=null,n="not_found";if(r.found&&r.unique?a=t==="reject"?r.rejectBtn:r.allowBtn:r.found&&(n="not_unique"),!a&&o==="plan_review"&&t!=="reject"){let b=ya();b.found&&b.unique?a=b.proceedBtn:b.found&&(n="not_unique")}if(!a)return{clicked:!1,reason:n};if(a.disabled||a.getAttribute?.("aria-disabled")==="true")return{clicked:!1,reason:"disabled"};try{try{a.focus?.({preventScroll:!0})}catch{}return a.click(),{clicked:!0,label:pt(a).slice(0,24)}}catch{return{clicked:!1,reason:"click_error"}}}function $t(){let t=va(),o=ya(),r=0;try{let a=document.querySelectorAll('[data-testid*="approval" i], [aria-label*="Waiting" i], [aria-label*="Approval" i]');for(let n of a)!n.closest("#ag-gemini-pet-dock")&&n.offsetWidth>0&&n.offsetHeight>0&&(r+=1)}catch{}return{hasFocus:typeof document.hasFocus=="function"?document.hasFocus():!0,title:document.title||"",visibleApproval:{found:t.found,unique:t.unique,allowLabel:t.allowLabel,rejectLabel:t.rejectLabel},visiblePlan:{found:o.found,unique:o.unique,proceedLabel:o.proceedLabel},sidebarPendingCount:r}}function wa({onHop:t}){let o=document.createElement("div");return o.className="gp-props",o.title="\u50CF\u7D20\u5C0F\u4F19\u4F34 & \u5C0F\u4ED9\u4EBA\u638C\u76C6\u683D \xB7 \u70B9\u4E00\u70B9\u4E00\u8D77\u8E66\u54D2\u55B5",o.innerHTML='<svg class="gp-pix-buddy" viewBox="0 0 18 14" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="11" height="8" fill="#d97757" /><rect x="1" y="6" width="2" height="1" fill="#d97757" /><rect x="2" y="7" width="1" height="1" fill="#d97757" /><rect x="1" y="8" width="2" height="1" fill="#d97757" /><rect x="14" y="7" width="3" height="2" fill="#d97757" /><rect x="6" y="4" width="1" height="3" fill="#18181b" /><rect x="10" y="4" width="1" height="3" fill="#18181b" /><rect x="4" y="10" width="1" height="4" fill="#d97757" /><rect x="6" y="10" width="1" height="4" fill="#d97757" /><rect x="10" y="10" width="1" height="4" fill="#d97757" /><rect x="12" y="10" width="1" height="4" fill="#d97757" /></svg><div class="gp-pix-catwrap"><svg class="gp-pix-cat" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="1" width="1" height="2" fill="#9b7ede" /><rect x="3" y="2" width="1" height="1" fill="#9b7ede" /><rect x="11" y="1" width="1" height="2" fill="#9b7ede" /><rect x="10" y="2" width="1" height="1" fill="#9b7ede" /><rect x="2" y="3" width="10" height="8" fill="#9b7ede" /><rect x="4" y="5" width="1" height="3" fill="#18181b" /><rect x="9" y="5" width="1" height="3" fill="#18181b" /><rect x="12" y="9" width="2" height="1" fill="#8b5cf6" /><rect x="13" y="4" width="1" height="5" fill="#8b5cf6" /><rect x="3" y="11" width="1" height="4" fill="#9b7ede" /><rect x="5" y="11" width="1" height="4" fill="#9b7ede" /><rect x="8" y="11" width="1" height="4" fill="#9b7ede" /><rect x="10" y="11" width="1" height="4" fill="#9b7ede" /></svg><svg class="gp-pix-cactus" viewBox="0 0 10 12" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="2" height="6" fill="#4ade80" /><rect x="5" y="3" width="1" height="5" fill="#86efac" /><rect x="1" y="4" width="1" height="3" fill="#4ade80" /><rect x="2" y="6" width="1" height="1" fill="#4ade80" /><rect x="7" y="5" width="1" height="2" fill="#22c55e" /><rect x="6" y="6" width="1" height="1" fill="#22c55e" /><rect x="1" y="8" width="8" height="1" fill="#a16207" /><rect x="2" y="9" width="6" height="2" fill="#854d0e" /><rect x="3" y="11" width="4" height="1" fill="#713f12" /></svg></div>',o.addEventListener("click",r=>{r.stopPropagation(),o.classList.remove("gp-props-hop"),o.offsetWidth,o.classList.add("gp-props-hop"),setTimeout(()=>o.classList.remove("gp-props-hop"),520),typeof t=="function"&&t()}),o}var ka=["\u55B5\uFF01\uFF1F\u5E72\u561B\u7A81\u7136\u6233\u6211\u5440\uFF5E","\uFF08\u8033\u6735\u6296\u4E86\u6296\uFF09\u5728\u5F85\u547D\u5462\u55B5\u2726","\u8981\u6478\u5934\u8BF7\u53CC\u51FB\uFF0C\u8981\u6362\u5730\u65B9\u5C31\u62CE\u8D77\u6211\u62D6\u8D70\u55B5\uFF5E","\u266A \u5C3E\u5DF4\u501F\u4F60\u634F\u4E00\u79D2\uFF0C\u4E0D\u8BB8\u62FD\u592A\u7528\u529B\uFF01","\u4E3B\u4EBA\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8BB0\u5F97\u591A\u559D\u6C34\u55B5\u{1F4A7}"];function Sa({dock:t,mainEl:o,mainImgEl:r,shadowEl:a,rigEl:n,rigTailEl:b,rigLegLEl:f,rigLegREl:c,rigBodyEl:w,toastEl:M,toastTxtEl:C,fxEl:d,sprites:m,getState:G,isAlive:z,getCustomRight:k,setCustomRight:F,getCustomLift:I,setCustomLift:K,getManualPose:P,setManualPose:V,getFlipLeft:L,setFlipLeft:s,setWalkingDir:h,getCurrentAnchor:v,setLastActivityAt:Ne,getLastMainFile:x,setLastMainFile:ue,getQuotaInfo:Ve,render:we,setTempReaction:ke,triggerHeadpat:at,onLandBounce:Ce,onSound:H,onInteraction:je,onAmbientPoke:lt,isAiActive:ct}){let re=!1,Z=!1,it=0,Qe=0,$e=54,Te=0,u=0,Q=0,pe=0,Oe=0,Ge=0,ee=0,be=0,te=0,ae="",_e=440,Se=0,U=null,_=null,N=0,$="";function Ue(){let g=G()?.settings?.skin;return g&&g!=="default"?g:"default"}function ot(g){if(g==="default")return!!(m["rig-body.webp"]&&m["rig-leg-l.webp"]);let y="skins/"+g+"/";return!!(m[y+"rig-body.webp"]&&m[y+"rig-leg-l.webp"])}function q(g){let y=Ue();if(y!=="default"){let he="skins/"+y+"/";return m[he+g]||m[he+"float.webp"]||m[he+"idle.webp"]||m[g]||m["idle.webp"]||""}return m[g]||m["idle.webp"]||""}function Me(g){let y=Ue();!g&&y===$||($=y,ae="",b.src=q("rig-tail.webp"),f.src=q("rig-leg-l.webp"),c.src=q("rig-leg-r.webp"),w.src=q("rig-body.webp"))}Me(!0);function le(g){if(te>=9)return{key:"redhot",file:"redhot.webp",toast:"\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",fx:"\u{1F4A2}",useRig:!1};if(te>=5)return{key:"dizzy",file:"dizzy.webp",toast:"\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",fx:"\u{1F4AB}",useRig:!1};if(g-pe<220)return{key:"surprised",file:"surprised.webp",toast:"\u55B5\uFF01\uFF1F\u7A81\u7136\u88AB\u4E3B\u4EBA\u62CE\u8D77\u6765\u4E86\uFF01",fx:"\u2757",useRig:!1};let y=(g-pe-220)%1050>560;return{key:y?"rig-squint":"rig-open",file:y?"rig-body-squint.webp":"rig-body.webp",toast:y?"\u545C\u54C7\u54C7\u5FEB\u653E\u624B\u561B\uFF1E\uFE4F\uFF1C\uFF08\u5C0F\u811A\u4E71\u8E6C\u4E2D\uFF09":"\u88AB\u4E3B\u4EBA\u63D0\u6E9C\u8D77\u6765\u5566\u55B5\uFF01\u5FEB\u653E\u6211\u56DE\u53BB\uFF5E\u{1F4A6}",fx:y?"\u{1F4A2}":"\u{1F4A6}",useRig:!0}}function Je(){if(Se=0,!z()||!re||!Z)return;Me(!1),ee+=(be-ee)*.28,be*=.85,Math.abs(ee)<.05&&Math.abs(be)<.05&&(ee=0,be=0);let g=Date.now(),y=le(g),he=Ue(),T=ot(he),ce=y.useRig&&!T?"float.webp":y.file;t.style.transform="translate3d("+u.toFixed(1)+"px,"+Q.toFixed(1)+"px,0)",o.style.transform="rotate("+ee.toFixed(1)+"deg) scale(1.04)",y.useRig&&T?(r.style.display!=="none"&&(r.style.display="none"),n.style.display!==""&&(n.style.display=""),r.style.transform=""):(n.style.display!=="none"&&(n.style.display="none"),r.style.display!==""&&(r.style.display=""),r.style.transform=L()?"scaleX(-1)":"");let B=he+":"+y.key;if(B!==ae){ae=B;let ie=q(ce);y.useRig&&T&&ie?w.src=ie:ie&&(ue(he+":"+ce),r.src=ie),M.style.display="",M.setAttribute("data-mood",y.key==="redhot"||y.key==="dizzy"?"warn":y.useRig?"praise":"soft"),C.textContent=y.toast,y.fx?(d.style.display="",d.textContent=y.fx):d.style.display="none"}re&&Z&&(Se=requestAnimationFrame(Je))}function Ze(){!Se&&re&&Z&&(Se=requestAnimationFrame(Je))}let Pe=g=>{g.button===0&&(g.preventDefault(),g.stopPropagation(),U&&(clearTimeout(U),U=null),t.style.transition="",t.style.transform="",re=!0,Z=!1,it=g.clientX,Qe=g.clientY,u=0,Q=0,Oe=g.clientX,Ge=0,ee=0,be=0,te=0,$e=k(),Te=I(),_e=Math.max(20,(v()?.clientWidth||520)-84),pe=Date.now(),Ne(pe),h(0))},J=g=>{if(!re)return;let y=g.clientX-it,he=g.clientY-Qe;if(!Z&&Math.hypot(y,he)>5){Z=!0,_&&(clearTimeout(_),_=null),t.classList.add("gp-no-trans"),ae="",o.className="gp-main gp-dragged",a.style.display="none";try{H?.("BOING")}catch{}try{je?.("drag")}catch{}}if(!Z)return;let T=Math.max(4,Math.min(_e,$e-y)),ce=Math.max(-16,Math.min(260,Te-he));u=$e-T,Q=-(ce-Te);let B=g.clientX-Oe;Oe=g.clientX,Math.abs(B)>7&&Math.abs(Ge)>7&&B>0!=Ge>0?te=Math.min(14,te+2):Math.abs(B)<2&&(te=Math.max(0,te-.15)),Math.abs(B)>2&&(Ge=B,s(B<-3)),be=Math.max(-18,Math.min(18,-B*.72)),Ze()},et=g=>{if(!re)return;Se&&(cancelAnimationFrame(Se),Se=0);let y=Z||g&&typeof g.clientX=="number"&&Math.hypot(g.clientX-it,g.clientY-Qe)>=5,he=Math.max(20,(v()?.clientWidth||520)-84),T=Math.max(4,Math.min(he,$e-u)),ce=Math.max(-16,Math.min(260,Te-Q));if(re=!1,Z=!1,ae="",ee=0,be=0,!y){t.classList.remove("gp-no-trans"),_&&clearTimeout(_),_=setTimeout(()=>{if(_=null,typeof ct=="function"&&ct())return;let B=G();if(B?.chatOnline&&B?.settings?.ambientAiEnabled!==!1&&typeof lt=="function"){ke("thinking","\u55EF\uFF1F\u4E3B\u4EBA\u627E\u6211\u5440\u2026",6500,"\u{1F4AD}");try{H?.("CHIME")}catch{}try{je?.("poke")}catch{}try{lt("poke")}catch{}return}let ie=Ve(),ze=N%5;if(N++,ze===0)ke("drink","\u5428\u5428\u5428\uFF5E\u51B0\u5976\u8336\u5145\u80FD\u55B5\u{1F4A7}",3200,"\u{1F4A7}");else if(ze===1)ke("stretch","\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726");else if(ze===2&&(ie||B?.main?.turnTokenReport)){let st=B?.main?.turnTokenReport?B.main.turnTokenReport+(ie?" | "+ie.summaryText:""):"\u{1F50B} "+ie.summaryText;ke(ie?.isLow?"tired":"happy",st,4e3,"\u{1F4CA}")}else if(ze===3)ke("puffed","\u54FC\uFF01\u522B\u8001\u6233\u4EBA\u5BB6\u8138\u988A\u561B\u8981\u9F13\u5305\u4E86\u55B5(\uFF61\u2022\u02C7\u2038\u02C7\u2022\uFF61)",2800,"\u{1F4A2}");else{let st=ka[Math.floor(Math.random()*ka.length)];ke("surprised",st,2400,"\u2726")}try{H?.("CHIME")}catch{}try{je?.("poke")}catch{}},230);return}if(F(T),K(0),u=0,Q=0,te>=8){try{H?.("ANGRY")}catch{}try{je?.("shake_redhot")}catch{}ke("redhot","\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u5FEB\u53CC\u51FB\u6478\u5934\u624D\u6D88\u6C14\u55B5\uFF01\uFF01",6e3,"\u{1F4A2}")}else if(te>=5){try{H?.("ANGRY")}catch{}try{je?.("shake_dizzy")}catch{}ke("dizzy","\u6655\u4E4E\u4E4E\u7684\u2026\u53CC\u51FB\u6478\u5934\u5E2E\u6211\u9192\u9192\u795E\u55B5 >_<",4800,"\u{1F4AB}")}else we(!0);if(ce!==0){let B=Math.round(Math.min(440,Math.max(170,140+Math.abs(ce)*1.3)));t.classList.add("gp-no-trans"),t.style.transform="translate3d(0px,"+(-ce).toFixed(1)+"px,0)",t.offsetHeight,t.classList.remove("gp-no-trans"),t.style.transition="transform "+B+"ms cubic-bezier(0.32, 0, 0.84, 0.48)",t.style.transform="translate3d(0px,0px,0)",U&&clearTimeout(U),U=setTimeout(()=>{U=null,t.style.transition="",t.style.transform="",Ce(420)},B)}else t.classList.remove("gp-no-trans"),t.style.transform="",Ce(380)};return o.addEventListener("mousedown",Pe),o.addEventListener("contextmenu",g=>{g.preventDefault(),g.stopPropagation();let y=P()==="loaf"?"":"loaf";V(y),K(0),Ne(Date.now());try{je?.(y==="loaf"?"loaf":"stand")}catch{}ke(y==="loaf"?"loaf":"happy",y==="loaf"?"\u8DB4\u5728\u8F93\u5165\u6846\u8FB9\u4E0A\u6B47\u4F1A\u513F\u55B5\uFF5E":"\u7AD9\u8D77\u6765\u4F38\u5C55\u4E00\u4E0B\u55B5\u2726",1800,"\u2726")}),o.addEventListener("dblclick",g=>{g.stopPropagation(),_&&(clearTimeout(_),_=null),!(re||Z)&&at()}),window.addEventListener("mousemove",J),window.addEventListener("mouseup",et),window.addEventListener("blur",et),{getActiveSkin:Ue,resolveSprite:q,syncRigSkin:Me,isDragging:()=>re,isDragMoved:()=>Z,getDragTiltDeg:()=>ee,getShakeScore:()=>te,setShakeScore:g=>{te=g},cleanup(){try{Se&&cancelAnimationFrame(Se),Se=0}catch{}try{_&&clearTimeout(_)}catch{}try{U&&clearTimeout(U)}catch{}try{window.removeEventListener("mousemove",J)}catch{}try{window.removeEventListener("mouseup",et)}catch{}try{window.removeEventListener("blur",et)}catch{}}}}var Aa={default:{dark:{accent:"#8FA2FF",soft:"rgba(143, 162, 255, 0.18)",ring:"rgba(143, 162, 255, 0.45)",fg:"#0f172a"},light:{accent:"#4F46E5",soft:"rgba(79, 70, 229, 0.14)",ring:"rgba(79, 70, 229, 0.42)",fg:"#ffffff"}},sakura:{dark:{accent:"#FF9EBB",soft:"rgba(255, 158, 187, 0.20)",ring:"rgba(255, 158, 187, 0.48)",fg:"#1f1020"},light:{accent:"#C81E68",soft:"rgba(200, 30, 104, 0.14)",ring:"rgba(200, 30, 104, 0.42)",fg:"#ffffff"}},cyber:{dark:{accent:"#5EEAD4",soft:"rgba(94, 234, 212, 0.18)",ring:"rgba(94, 234, 212, 0.45)",fg:"#06201e"},light:{accent:"#0F766E",soft:"rgba(15, 118, 110, 0.14)",ring:"rgba(15, 118, 110, 0.42)",fg:"#ffffff"}},moonlight:{dark:{accent:"#E8C987",soft:"rgba(232, 201, 135, 0.20)",ring:"rgba(232, 201, 135, 0.48)",fg:"#1e1608"},light:{accent:"#B45309",soft:"rgba(180, 83, 9, 0.14)",ring:"rgba(180, 83, 9, 0.42)",fg:"#ffffff"}}};function Dt(t,o=!1){let r=Aa[t]||Aa.default;return o?r.light:r.dark}function Rt(t,o,r=!1){if(!t)return Dt(o,r);let a=Dt(o,r);return t.style.setProperty("--pet-accent",a.accent),t.style.setProperty("--pet-accent-soft",a.soft),t.style.setProperty("--pet-accent-ring",a.ring),t.style.setProperty("--pet-accent-fg",a.fg),a}function me(t){return String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ai(t){try{let o=[t,t?.parentElement,document.body,document.documentElement];for(let r of o){if(!r)continue;let a=getComputedStyle(r).backgroundColor,n=a&&a.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([0-9.]+))?\)/i);if(!n||(n[4]===void 0?1:Number(n[4]))<.2)continue;return .299*Number(n[1])+.587*Number(n[2])+.114*Number(n[3])>145}}catch{}return!1}function Be(t,o,r){return'<button type="button" class="gps-toggle" role="switch" aria-checked="'+(o?"true":"false")+'" aria-label="'+me(r)+'" '+t+'="1"></button>'}function Ea({getState:t,sendCmd:o,getQuotaThreshold:r,getQuotaInfo:a,reEvaluateQuota:n,getManualPose:b,setManualPose:f,resetPetPosition:c,render:w}){let M="",C=!1,d=!1,m="",G=null,z=new Map;function k(P,V,L){let s=ai(V);return P.setAttribute("data-gps-theme",s?"light":"dark"),Rt(P,L,s),s}function F(P,V){m=V;let L=P.querySelector('[data-gps-saved="'+V+'"]');L&&L.classList.add("show"),G&&clearTimeout(G),G=setTimeout(()=>{m="";let s=document.getElementById(ft)?.querySelector('[data-gps-saved="'+V+'"]');s&&s.classList.remove("show")},1200)}function I(P,V,L){P&&P.addEventListener("click",s=>{if(s.stopPropagation(),P.dataset.armed==="1"){P.dataset.armed="";let v=z.get(P);v&&clearTimeout(v),z.delete(P),P.textContent=V,L();return}P.dataset.armed="1",P.textContent="\u518D\u70B9\u786E\u8BA4";let h=setTimeout(()=>{P.dataset.armed="",P.textContent=V,z.delete(P)},2600);z.set(P,h)})}function K(){let P=ma();if(!P)return!1;let{panel:V,mountParent:L}=P,s=document.getElementById(ft);if(s&&!V.contains(s)){try{s.remove()}catch{}s=null}s||(s=document.createElement("div"),s.id=ft,s.className="space-y-2",s.setAttribute("data-ag-no-i18n",""),s.setAttribute("data-ag-owned","1"),s.setAttribute("data-prism-ignore","1"),L.appendChild(s),M="");let h=t(),v=h?.settings||{},Ne=v.skin||"default",x=k(s,V,Ne),ue=document.activeElement;if(ue&&s.contains(ue)&&/^(INPUT|TEXTAREA|SELECT)$/i.test(ue.tagName))return!0;let Ve=h?.stats||{},we=h?.energy||{},ke=h?.memory||{},at=Array.isArray(ke.facts)?ke.facts:[],Ce=h?.affinity||{},H=v.chatProvider||{},je=Array.isArray(h?.tonePresets)&&h.tonePresets.length?h.tonePresets:[{id:"catgirl",label:"\u539F\u7248\u732B\u5A18"},{id:"roast_dev",label:"\u6BD2\u820C\u5F00\u53D1\u642D\u5B50"},{id:"gentle_senpai",label:"\u6E29\u67D4\u5B66\u59D0"},{id:"tsundere",label:"\u50B2\u5A07\u732B\u5A18"},{id:"genki",label:"\u5143\u6C14\u5C11\u5973"},{id:"concise",label:"\u7B80\u6D01\u52A9\u624B"}],lt=v.tonePreset||"catgirl",ct=v.customPrompt||"",re=v.bubbleActivity||"normal",Z=v.soundEnabled!==!1,it=v.crossSessionAlert!==!1,Qe=v.bgPlanAlert||"approval_and_plan",$e=v.alertSound!==!1,Te=Number(v.approvalRemindSec??120),u=v.ambientAiEnabled!==!1,Q=v.ambientCooldown||"normal",pe=Number(v.ambientDailyCap??80),Oe=v.sceneAwareness!==!1,Ge=v.subagentDialogue!==!1,ee=h?.ambientStats||{},be=Number(ee.todayCalls||0),te=H.protocol==="openai"?"openai":"gemini",ae=r(),_e=v.tokenReport!==!1,Se=v.compactNotify!==!1,U=v.desktopAttach!==!1,_=v.typingSync!==!1,N=Number(v.pomodoroMin??45),$=v.pixelProps===!0,Ue=!!v.staticFocusMode,ot=a(),q=v.displayMode||"both",Me=v.praiseMode!==!1,le=v.quotaAlert!==!1,Je=Number(h?.totalPendingCount||0),Ze=Array.isArray(h?.availableSkins)&&h.availableSkins.length?h.availableSkins:[{id:"default",name:"\u661F\u5149\u539F\u7248"},{id:"sakura",name:"\u6A31\u82B1\u7C89\u604B"},{id:"cyber",name:"\u8D5B\u535A\u51B0\u84DD"},{id:"moonlight",name:"\u6708\u5149\u94F6\u767D"}],Pe=JSON.stringify({dm:q,pm:Me,qa:le,tr:_e,cmp:Se,stf:Ue,lt:x,at:U,ts:_,pmo:N,sk:Ne,skins:Ze.map(i=>i.id+":"+i.name),pp:$,qth:ae,qt:ot?.summaryText||"",dr:!!v.desktopRunning,mp:b()||"",td:Ve.turnsDone||0,wm:we.workMinutes||0,hp:Ve.headpats||0,tp:lt,cp:ct,ba:re,snd:Z,pr:te,bu:H.baseUrl||"",md:H.model||"",ak:!!H.apiKeyConfigured,af:Ce.label||"",fc:at.map(i=>i.id+":"+i.text),co:!!h?.chatOnline,cs:it,bp:Qe,as:$e,rs:Te,am:u,ac:Q,ap:pe,atd:be,sc:Oe,sd:Ge,pc:Je});if(Pe===M&&s.childElementCount>0)return!0;M=Pe;let J=Ze.map(i=>{let S=Dt(i.id,x).accent;return'<button type="button" class="gps-skin-card '+(Ne===i.id?"active":"")+'" data-gps-skin="'+me(i.id)+'" title="'+me(i.description||i.name)+'"><span class="gps-skin-swatch" style="background:'+me(S)+'"></span><span>'+me(i.name||i.id)+"</span></button>"}).join(""),et=je.map(i=>'<button type="button" class="gps-btn '+(i.id===lt?"active":"")+'" data-gps-tone-btn="'+me(i.id)+'" title="'+me(i.desc||i.label)+'">'+me(i.label)+"</button>").join(""),g=at.length?at.map(i=>'<span class="gps-fact-chip">'+me(i.text||i)+'<button type="button" class="gps-fact-del" data-gps-del-fact="'+me(i.id||"")+'" title="\u5FD8\u6389\u8FD9\u6761\u8BB0\u5FC6">\xD7</button></span>').join(""):'<span class="gps-desc">\u6682\u65E0\u957F\u671F\u8BB0\u5FC6\uFF0C\u804A\u5929\u6216\u65E5\u5E38\u966A\u4F34\u4E2D\u4F1A\u81EA\u52A8\u8BB0\u4F4F\u4E2A\u4EBA\u4E60\u60EF</span>',y=q==="both"?"\u53CC\u5F00\u8FD0\u884C":q==="desktop"?"\u4EC5\u684C\u9762":"\u4EC5\u5185\u7F6E",he=v.desktopRunning?"\u684C\u9762\u5728\u7EBF":y;s.innerHTML='<div class="gps-banner"><div class="gps-banner-title"><span class="gps-dot"></span><span>Gemini \u5A18\u684C\u5BA0</span></div><div class="gps-meta">\u4ECA\u65E5 '+(Ve.turnsDone||0)+" \u8F6E \xB7 \u4E13\u6CE8 "+(we.workMinutes||0)+"m \xB7 \u6478\u5934 "+(Ve.headpats||0)+(Ce.label?" \xB7 "+me(Ce.label):"")+(ot?" \xB7 "+me(ot.summaryText):"")+'</div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u5916\u89C2\u4E0E\u4F34\u4FA3\u5F62\u8C61</span></div><div class="gps-card-right"><span class="gps-saved '+(m==="appearance"?"show":"")+'" data-gps-saved="appearance">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill is-accent">'+me(he)+'</span></div></div><div class="gps-row"><div class="gps-col"><div><div class="gps-label">\u89D2\u8272\u6362\u88C5\u76AE\u80A4</div><div class="gps-desc">\u5207\u6362\u76AE\u80A4\u5B9E\u65F6\u540C\u6B65\u4E3B\u9898\u70B9\u7F00\u8272\uFF0C\u652F\u6301\u70ED\u63D2\u62D4 skins \u76EE\u5F55</div></div><div class="gps-skin-grid">'+J+'</div></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u663E\u793A\u6A21\u5F0F</div><div class="gps-desc">\u9009\u62E9\u8F93\u5165\u6846\u8FB9\u6CBF\u5185\u7F6E\u3001Windows \u684C\u9762\u60AC\u6D6E\u5BA0\u6216\u53CC\u5F00</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(q==="in_app"?"active":"")+'" data-gps-mode="in_app">\u4EC5\u5185\u7F6E</button><button type="button" class="gps-btn '+(q==="desktop"?"active":"")+'" data-gps-mode="desktop">\u4EC5\u684C\u9762</button><button type="button" class="gps-btn '+(q==="both"?"active":"")+'" data-gps-mode="both">\u53CC\u5F00</button></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u8F93\u5165\u6846\u5C0F\u5BA0\u59FF\u6001</div><div class="gps-desc">\u652F\u6301\u6309\u4F4F\u62D6\u62FD\u3001\u53F3\u952E\u5207\u6362\u8DB4\u7740\u4E0E\u53CC\u51FB\u6478\u5934</div></div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(b()===""?"active":"")+'" data-gps-pose="stand">\u7AD9\u7ACB</button><button type="button" class="gps-btn '+(b()==="loaf"?"active":"")+'" data-gps-pose="loaf">\u6258\u816E\u8DB4\u7740</button></div><button type="button" class="gps-ghost-btn" data-gps-reset="1">\u5F52\u4F4D</button></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u4E13\u6CE8\u9759\u6001\u6A21\u5F0F</div><div class="gps-desc">\u4E00\u952E\u6682\u505C\u968F\u673A\u5C0F\u52A8\u4F5C\u5192\u6CE1\u4E0E\u81EA\u4E3B\u6563\u6B65\u5DE1\u903B\uFF0C\u4EC5\u4FDD\u7559\u771F\u5B9E AI \u4E0E\u5BA1\u6279\u63D0\u9192</div></div>'+Be("data-gps-static-toggle",Ue,"\u4E13\u6CE8\u9759\u6001\u6A21\u5F0F")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u50CF\u7D20\u5C0F\u4F19\u4F34\u6302\u4EF6</div><div class="gps-desc">\u5728\u8F93\u5165\u6846\u4E0A\u6CBF\u663E\u793A\u50CF\u7D20\u5C0F\u732B\u3001\u6A59\u8272\u5C0F\u602A\u4E0E\u4ED9\u4EBA\u638C\u5C0F\u76C6\u683D</div></div>'+Be("data-gps-props-toggle",$,"\u50CF\u7D20\u5C0F\u4F19\u4F34\u6302\u4EF6")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u684C\u9762\u78C1\u5438\u4E0E\u6572\u7801\u540C\u6B65</div><div class="gps-desc">\u684C\u9762\u5BA0\u81EA\u52A8\u8D34\u5408\u6D3B\u8DC3\u7A97\u53E3\u4E0A\u6CBF\u5E76\u968F\u6253\u5B57\u8282\u594F\u6446\u52A8</div></div><div class="gps-toggle-pair"><span class="gps-toggle-item"><span>\u78C1\u5438</span>'+Be("data-gps-attach-toggle",U,"\u684C\u9762\u7A97\u53E3\u78C1\u5438")+'</span><span class="gps-toggle-item"><span>\u6572\u7801</span>'+Be("data-gps-typing-toggle",_,"\u6572\u7801\u8282\u594F\u540C\u6B65")+'</span></div></div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u96F6\u8F93\u5165\u4F34\u968F\u5F0F AI \u4E0E\u4EBA\u8BBE</span></div><div class="gps-card-right"><span class="gps-saved '+(m==="ai"?"show":"")+'" data-gps-saved="ai">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill '+(h?.chatOnline?"is-accent":"")+'">'+(h?.chatOnline?"\u5DF2\u5C31\u7EEA \xB7 "+be+"/"+(pe===0?"\u221E":pe):"\u79BB\u7EBF\u6A21\u5F0F")+'</span></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u96F6\u8F93\u5165\u4F34\u968F\u5F0F\u771F AI</div><div class="gps-desc">\u70B9\u51FB\u684C\u5BA0\u3001\u62A5\u9519\u8FDE\u51FB\u6216\u957F\u4EFB\u52A1\u6536\u5DE5\u65F6\u4E3B\u52A8\u81EA\u7136\u642D\u8BDD\uFF0C\u9644\u4E00\u952E\u63A5\u832C\u80F6\u56CA</div></div>'+Be("data-gps-amb-toggle",u,"\u96F6\u8F93\u5165\u4F34\u968F\u5F0F\u771F AI")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u6C14\u6CE1\u6D3B\u8DC3\u5EA6</div><div class="gps-desc">\u63A7\u5236\u65E5\u5E38\u96F6\u6D88\u8017\u672C\u5730\u5192\u6CE1\u95F2\u804A\u9891\u7387</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(re==="quiet"?"active":"")+'" data-gps-activity="quiet">\u5B89\u9759</button><button type="button" class="gps-btn '+(re==="normal"?"active":"")+'" data-gps-activity="normal">\u9002\u4E2D</button><button type="button" class="gps-btn '+(re==="lively"?"active":"")+'" data-gps-activity="lively">\u6D3B\u6CFC</button></div></div><div class="gps-row"><div class="gps-col"><div><div class="gps-label">\u4EBA\u8BBE\u8BED\u6C14\u9884\u8BBE</div><div class="gps-desc">\u5207\u6362\u5BF9\u8BDD\u4E0E\u4F34\u968F\u65C1\u767D\u7684\u53E3\u543B\u98CE\u683C</div></div><div class="gps-seg gps-tone-grid">'+et+'</div></div></div><div class="gps-row"><div class="gps-dual"><div class="gps-dual-cell"><div><div class="gps-label">\u4E3B\u52A8\u51B7\u5374</div><div class="gps-desc">\u62D0\u70B9\u6700\u5C0F\u95F4\u9694</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(Q==="quiet"?"active":"")+'" data-gps-ambcd="quiet">6m</button><button type="button" class="gps-btn '+(Q==="normal"?"active":"")+'" data-gps-ambcd="normal">3m</button><button type="button" class="gps-btn '+(Q==="lively"?"active":"")+'" data-gps-ambcd="lively">1.5m</button></div></div><div class="gps-dual-cell"><div><div class="gps-label">\u6BCF\u65E5\u4E0A\u9650</div><div class="gps-desc">0 \u4E3A\u4E0D\u9650\u6B21</div></div><div class="gps-inline"><input type="number" class="gps-num" min="0" max="500" value="'+pe+'" data-gps-ambcap-input="1" title="\u6BCF\u65E5\u4E3B\u52A8 AI \u8C03\u7528\u4E0A\u9650 (0=\u4E0D\u9650)" /><span class="gps-unit">\u6B21/\u5929</span></div></div></div></div><div class="gps-row"><div class="gps-col"><div class="gps-inline" style="justify-content:space-between"><div><div class="gps-label">\u81EA\u5B9A\u4E49\u4EBA\u8BBE\u8865\u5145</div><div class="gps-desc">\u8FFD\u52A0\u79F0\u547C\u6216\u504F\u597D\uFF08\u6700\u591A 600 \u5B57\uFF0C\u81EA\u52A8\u53BB AI \u5BA2\u670D\u8154\uFF09</div></div><button type="button" class="gps-ghost-btn is-primary" data-gps-save-prompt="1">\u4FDD\u5B58\u4EBA\u8BBE</button></div><textarea class="gps-textarea" data-gps-prompt="1" placeholder="\u4F8B\u5982\uFF1A\u53EB\u6211\u963F\u54F2\uFF0C\u6211\u662F\u5168\u6808\u5DE5\u7A0B\u5E08\uFF0C\u559C\u6B22\u7B80\u77ED\u5410\u69FD\u98CE\u683C...">'+me(ct)+'</textarea></div></div><div class="gps-row"><details class="gps-subfold" data-gps-model-fold="1"'+(C?" open":"")+"><summary><span>\u6A21\u578B\u4E0E API Key \u914D\u7F6E\uFF08"+me(te==="openai"?"OpenAI / Ollama":"Gemini")+" \xB7 "+me(H.model||"gemini-flash-lite-latest")+'\uFF09</span><span class="gps-desc" style="margin:0">'+(H.apiKeyConfigured?"Key \u5DF2\u5B89\u5168\u914D\u7F6E":"\u5C55\u5F00\u914D\u7F6E")+'</span></summary><div class="gps-subfold-body"><div class="gps-inline" style="justify-content:space-between"><span class="gps-desc" style="margin:0">\u652F\u6301 Gemini \u5B98\u65B9\u6D41\u5F0F\u63A5\u53E3\uFF08\u81EA\u52A8\u8D70\u7CFB\u7EDF\u4EE3\u7406\uFF09\u6216 OpenAI / \u672C\u5730 Ollama</span><div class="gps-seg"><button type="button" class="gps-btn '+(te==="gemini"?"active":"")+'" data-gps-proto="gemini">Gemini</button><button type="button" class="gps-btn '+(te==="openai"?"active":"")+'" data-gps-proto="openai">OpenAI / Ollama</button></div></div><div class="gps-inline"><input class="gps-input" style="flex:1;min-width:140px" data-gps-baseurl="1" placeholder="'+(te==="openai"?"Base URL (\u5982 http://127.0.0.1:11434/v1)":"\u5B98\u65B9\u9ED8\u8BA4\u7559\u7A7A")+'" value="'+me(H.baseUrl||"")+'" /><input class="gps-input" style="width:155px" data-gps-model="1" placeholder="Model \u540D\u79F0" value="'+me(H.model||"gemini-flash-lite-latest")+'" /><input class="gps-input" type="password" style="width:150px" data-gps-apikey="1" placeholder="'+(H.apiKeyConfigured?"\u5DF2\u914D\u7F6E Key (\u7559\u7A7A\u4FDD\u7559)":"API Key / \u7559\u7A7A\u7528\u73AF\u5883\u53D8\u91CF")+'" value="" /><button type="button" class="gps-ghost-btn is-primary" data-gps-save-provider="1">\u5E94\u7528</button><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-key="1">\u6E05 Key</button></div></div></details></div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u8DE8\u5BF9\u8BDD\u4E0E\u5BA1\u6279\u63D0\u9192</span></div><div class="gps-card-right"><span class="gps-saved '+(m==="approval"?"show":"")+'" data-gps-saved="approval">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill">'+(Je>0?"\u5F85\u5904\u7406 "+Je:"\u5DF2\u6302\u8F7D\u5728\u7EBF")+'</span></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u8DE8\u5BF9\u8BDD / \u591A\u7A97\u53E3\u5F85\u786E\u8BA4\u63D0\u9192</div><div class="gps-desc">\u540E\u53F0\u7A97\u53E3\u6216\u6807\u7B7E\u9875\u5361\u5728 Allow/Reject \u65F6\u5728\u684C\u5BA0\u9876\u90E8\u5806\u53E0\u5361\u7247\u63D0\u793A</div></div>'+Be("data-gps-cross-toggle",it,"\u8DE8\u5BF9\u8BDD\u5F85\u786E\u8BA4\u63D0\u9192")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u540E\u53F0\u65B9\u6848\u4E0E\u5B8C\u6210\u63D0\u9192\u7B56\u7565</div><div class="gps-desc">\u63A7\u5236\u5BA1\u6279\u4E4B\u5916\u662F\u5426\u540C\u65F6\u63D0\u9192\u65B9\u6848\u5F85\u62CD\u677F\u4E0E\u540E\u53F0\u8F6E\u6B21\u5B8C\u7ED3</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(Qe==="approval_only"?"active":"")+'" data-gps-bgplan="approval_only">\u4EC5\u5BA1\u6279</button><button type="button" class="gps-btn '+(Qe==="approval_and_plan"?"active":"")+'" data-gps-bgplan="approval_and_plan">\u5BA1\u6279+\u65B9\u6848</button><button type="button" class="gps-btn '+(Qe==="all"?"active":"")+'" data-gps-bgplan="all">\u5168\u5F00</button></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u5BA1\u6279\u4E8C\u6B21\u8F7B\u50AC\u95F4\u9694</div><div class="gps-desc">\u957F\u65F6\u95F4\u672A\u5BA1\u6279\u65F6\u518D\u6B21\u8F7B\u63D0\u793A\u7684\u95F4\u9694</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(Te===0?"active":"")+'" data-gps-remind="0">\u4E0D\u91CD\u50AC</button><button type="button" class="gps-btn '+(Te===60?"active":"")+'" data-gps-remind="60">60s</button><button type="button" class="gps-btn '+(Te===120?"active":"")+'" data-gps-remind="120">120s</button><button type="button" class="gps-btn '+(Te===300?"active":"")+'" data-gps-remind="300">300s</button></div></div><div class="gps-row"><details class="gps-subfold" data-gps-report-fold="1"'+(d?" open":"")+'><summary><span>\u72B6\u6001\u64AD\u62A5\u4E0E\u989D\u5EA6\u9884\u8B66\uFF08\u5938\u5938 \xB7 Token \xB7 \u81EA\u52A8\u538B\u7F29 \xB7 \u4F4E\u989D\u5EA6\uFF09</span><span class="gps-desc" style="margin:0">'+(le?"\u4F4E\u989D\u5EA6<"+ae+"%":"\u9884\u8B66\u5DF2\u5173")+'</span></summary><div class="gps-subfold-body"><div class="gps-row" style="border-top:none;padding-top:2px"><div class="gps-row-info"><div class="gps-label">\u5B50\u4EE3\u7406\u5938\u5938\u4E0E\u53CC\u7C27\u6F14\u51FA</div><div class="gps-desc">\u5B50\u4EE3\u7406\u5B8C\u6210\u4EA4\u63A5\u65F6\u6478\u5934\u5938\u5956\u5E76\u5728\u5C0F\u5206\u8EAB\u5934\u9876\u6F14\u51FA\u77ED\u5BF9\u767D</div></div><div class="gps-toggle-pair"><span class="gps-toggle-item"><span>\u5938\u5938</span>'+Be("data-gps-praise-toggle",Me,"\u5B50\u4EE3\u7406\u5938\u5938")+'</span><span class="gps-toggle-item"><span>\u53CC\u7C27</span>'+Be("data-gps-subdlg-toggle",Ge,"\u591A\u5206\u8EAB\u53CC\u7C27")+'</span></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u6BCF\u6B21\u8FD0\u884C\u6C47\u62A5 Token</div><div class="gps-desc">\u6BCF\u8F6E\u6267\u884C\u7ED3\u675F\u65F6\u5C55\u793A\u65B0\u8F93\u5165/\u8F93\u51FA/\u7F13\u5B58\u547D\u4E2D\u6D88\u8017\u7EDF\u8BA1</div></div>'+Be("data-gps-tok-toggle",_e,"\u6C47\u62A5 Token")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u81EA\u52A8\u538B\u7F29\u684C\u5BA0\u64AD\u62A5</div><div class="gps-desc">\u68C0\u6D4B\u5230 Antimetro / \u4E0A\u4E0B\u6587\u81EA\u52A8\u538B\u7F29\u65F6\u5C55\u793A\u8F7B\u91CF\u63D0\u793A\u4E0E\u7626\u8EAB\u52A8\u4F5C\uFF0C\u5173\u95ED\u5219\u4EC5\u7559\u75D5\u9762\u677F</div></div>'+Be("data-gps-compact-toggle",Se,"\u81EA\u52A8\u538B\u7F29\u684C\u5BA0\u64AD\u62A5")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u4F4E\u989D\u5EA6\u9884\u8B66</div><div class="gps-desc">'+(le?"\u6A21\u578B 5h \u6216\u5468\u989D\u5EA6\u4F4E\u4E8E "+ae+"% \u65F6\u63D0\u9192":"\u5DF2\u5173\u95ED\u4F4E\u989D\u5EA6\u63D0\u9192")+'</div></div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(le&&ae===5?"active":"")+'" data-gps-qth="5">5%</button><button type="button" class="gps-btn '+(le&&ae===10?"active":"")+'" data-gps-qth="10">10%</button><button type="button" class="gps-btn '+(le&&ae===20?"active":"")+'" data-gps-qth="20">20%</button><button type="button" class="gps-btn '+(le&&ae===30?"active":"")+'" data-gps-qth="30">30%</button></div><input type="number" class="gps-num" min="1" max="50" value="'+ae+'" title="\u81EA\u5B9A\u4E49\u9608\u503C (1-50%)" data-gps-qinput="1" />'+Be("data-gps-quota-toggle",le,"\u4F4E\u989D\u5EA6\u9884\u8B66")+'</div></div></div></details></div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u58F0\u97F3\u4E0E\u9632\u6253\u6270\u504F\u597D</span></div><div class="gps-card-right"><span class="gps-saved '+(m==="sound"?"show":"")+'" data-gps-saved="sound">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill">'+(Z?"\u97F3\u6548\u5F00":"\u5DF2\u9759\u97F3")+'</span></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">Web Audio \u5408\u6210\u8F7B\u97F3\u6548</div><div class="gps-desc">\u6478\u5934\u547C\u565C\u3001\u5F39\u6027\u843D\u70B9\u3001\u56DE\u590D\u5B8C\u6210\u7B49\u96F6\u7D20\u6750\u8F7B\u63D0\u793A\u97F3</div></div>'+Be("data-gps-sound-toggle",Z,"\u5408\u6210\u8F7B\u97F3\u6548")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u5F85\u786E\u8BA4\u5361\u7247\u63D0\u9192\u97F3</div><div class="gps-desc">\u540E\u53F0\u5BA1\u6279\u5361\u7247\u6D6E\u51FA\u6216\u4E8C\u6B21\u8F7B\u50AC\u65F6\u64AD\u653E\u8F7B\u63D0\u793A\u97F3</div></div>'+Be("data-gps-alertsound-toggle",$e,"\u5F85\u786E\u8BA4\u63D0\u9192\u97F3")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u524D\u53F0\u573A\u666F\u611F\u77E5\u4E0E\u6E38\u620F\u9759\u9ED8</div><div class="gps-desc">\u5168\u5C4F\u6E38\u620F\u9ED1\u540D\u5355\uFF08\u5982 cs2.exe\uFF09\u81EA\u52A8\u9690\u8EAB\u4F11\u7720\uFF1B\u9000\u51FA\u6E38\u620F/AFK\u56DE\u5F52\u81EA\u7136\u642D\u8BDD\uFF0C\u4E0D\u4F20 URL \u9690\u79C1</div></div>'+Be("data-gps-scene-toggle",Oe,"\u524D\u53F0\u573A\u666F\u611F\u77E5")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u4E45\u5750\u559D\u6C34\u756A\u8304\u949F</div><div class="gps-desc">\u8FDE\u7EED\u4E13\u6CE8\u8FBE\u8BBE\u5B9A\u65F6\u957F\u540E\u7AEF\u51FA\u5976\u8336\u63D0\u9192\u4F11\u606F</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(N===0?"active":"")+'" data-gps-pomo="0">\u5173\u95ED</button><button type="button" class="gps-btn '+(N===30?"active":"")+'" data-gps-pomo="30">30m</button><button type="button" class="gps-btn '+(N===45?"active":"")+'" data-gps-pomo="45">45m</button><button type="button" class="gps-btn '+(N===60?"active":"")+'" data-gps-pomo="60">60m</button></div></div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u8BB0\u5FC6\u4E0E\u4F1A\u8BDD\u6570\u636E</span></div><div class="gps-card-right"><span class="gps-saved '+(m==="data"?"show":"")+'" data-gps-saved="data">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill">'+at.length+'/30 \u6761\u8BB0\u5FC6</span></div></div><div class="gps-row"><div class="gps-col"><div class="gps-inline" style="justify-content:space-between"><div><div class="gps-label">\u957F\u671F\u4E8B\u5B9E\u8BB0\u5FC6\u4E0E\u672C\u5730\u4F1A\u8BDD</div><div class="gps-desc">\u5168\u90E8\u6570\u636E\u4EC5\u5B58\u4E8E\u672C\u673A\uFF1B\u70B9\u51FB\u6807\u7B7E\u53EF\u5355\u6761\u9057\u5FD8\uFF0C\u6E05\u7A7A\u6309\u94AE\u9700\u4E8C\u6B21\u70B9\u51FB\u786E\u8BA4</div></div><div class="gps-inline"><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-mem="1">\u6E05\u7A7A\u8BB0\u5FC6</button><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-conv="1">\u6E05\u7A7A\u4F1A\u8BDD</button></div></div><div class="gps-facts">'+g+"</div></div></div></div>";let T=(i,S,X=!1)=>{h?.settings&&Object.assign(h.settings,S),o({type:"settings",patch:S}),F(s,i),K(),X&&w(!0)};s.querySelectorAll("[data-gps-skin]").forEach(i=>{i.addEventListener("click",S=>{S.stopPropagation();let X=i.getAttribute("data-gps-skin")||"default";k(s,V,X),T("appearance",{skin:X},!0)})}),s.querySelectorAll("[data-gps-mode]").forEach(i=>{i.addEventListener("click",S=>{S.stopPropagation();let X=i.getAttribute("data-gps-mode");T("appearance",{displayMode:X},!0)})}),s.querySelectorAll("[data-gps-pose]").forEach(i=>{i.addEventListener("click",S=>{S.stopPropagation();let X=i.getAttribute("data-gps-pose");f(X==="loaf"?"loaf":""),F(s,"appearance"),K(),w(!0)})}),s.querySelector("[data-gps-reset]")?.addEventListener("click",i=>{i.stopPropagation(),c(),F(s,"appearance"),K(),w(!0)}),s.querySelector("[data-gps-static-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),T("appearance",{staticFocusMode:!Ue},!0)}),s.querySelector("[data-gps-props-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),T("appearance",{pixelProps:!$},!0)}),s.querySelector("[data-gps-attach-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),T("appearance",{desktopAttach:!U})}),s.querySelector("[data-gps-typing-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),T("appearance",{typingSync:!_})}),s.querySelector("[data-gps-amb-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),T("ai",{ambientAiEnabled:!u})}),s.querySelectorAll("[data-gps-activity]").forEach(i=>{i.addEventListener("click",S=>{S.stopPropagation(),T("ai",{bubbleActivity:i.getAttribute("data-gps-activity")||"normal"})})}),s.querySelectorAll("[data-gps-tone-btn]").forEach(i=>{i.addEventListener("click",S=>{S.stopPropagation(),T("ai",{tonePreset:i.getAttribute("data-gps-tone-btn")||"catgirl"})})}),s.querySelectorAll("[data-gps-ambcd]").forEach(i=>{i.addEventListener("click",S=>{S.stopPropagation(),T("ai",{ambientCooldown:i.getAttribute("data-gps-ambcd")||"normal"})})});let ce=s.querySelector("[data-gps-ambcap-input]");ce&&ce.addEventListener("change",i=>{i.stopPropagation();let S=Math.max(0,Math.min(500,Math.round(Number(ce.value)||0)));T("ai",{ambientDailyCap:S})}),s.querySelector("[data-gps-save-prompt]")?.addEventListener("click",i=>{i.stopPropagation();let S=s.querySelector("[data-gps-prompt]")?.value||"";T("ai",{customPrompt:S.trim()})});let B=s.querySelector("[data-gps-model-fold]");B&&B.addEventListener("toggle",()=>{C=B.open}),s.querySelectorAll("[data-gps-proto]").forEach(i=>{i.addEventListener("click",S=>{S.stopPropagation(),C=!0;let X=i.getAttribute("data-gps-proto")==="openai"?"openai":"gemini";h?.settings?.chatProvider&&(h.settings.chatProvider.protocol=X),o({type:"settings",patch:{chatProvider:{protocol:X}}}),F(s,"ai"),K()})}),s.querySelector("[data-gps-save-provider]")?.addEventListener("click",i=>{i.stopPropagation(),C=!0;let S=s.querySelector("[data-gps-baseurl]")?.value||"",X=s.querySelector("[data-gps-model]")?.value||"",Fe=s.querySelector("[data-gps-apikey]")?.value||"",ve={protocol:te,baseUrl:S,model:X};Fe.trim()&&(ve.apiKey=Fe.trim()),o({type:"settings",patch:{chatProvider:ve}});let He=s.querySelector("[data-gps-apikey]");He&&(He.value=""),F(s,"ai")}),I(s.querySelector("[data-gps-clear-key]"),"\u6E05 Key",()=>{C=!0,o({type:"settings",patch:{chatProvider:{clearApiKey:!0}}}),F(s,"ai")});let ie=s.querySelector("[data-gps-report-fold]");ie&&ie.addEventListener("toggle",()=>{d=ie.open}),s.querySelector("[data-gps-cross-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),T("approval",{crossSessionAlert:!it})}),s.querySelectorAll("[data-gps-bgplan]").forEach(i=>{i.addEventListener("click",S=>{S.stopPropagation(),T("approval",{bgPlanAlert:i.getAttribute("data-gps-bgplan")||"approval_and_plan"})})}),s.querySelectorAll("[data-gps-remind]").forEach(i=>{i.addEventListener("click",S=>{S.stopPropagation(),T("approval",{approvalRemindSec:Number(i.getAttribute("data-gps-remind")||120)})})}),s.querySelector("[data-gps-praise-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),T("approval",{praiseMode:!Me})}),s.querySelector("[data-gps-subdlg-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),T("approval",{subagentDialogue:!Ge})}),s.querySelector("[data-gps-tok-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),T("approval",{tokenReport:!_e},!0)}),s.querySelector("[data-gps-compact-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),T("approval",{compactNotify:!Se})});let ze=i=>{let S=Math.max(1,Math.min(50,Math.round(Number(i)||5)));T("approval",{quotaAlert:!0,quotaThreshold:S}),n()};s.querySelectorAll("[data-gps-qth]").forEach(i=>{i.addEventListener("click",S=>{S.stopPropagation(),ze(i.getAttribute("data-gps-qth"))})});let st=s.querySelector("[data-gps-qinput]");return st&&st.addEventListener("change",i=>{i.stopPropagation(),ze(st.value)}),s.querySelector("[data-gps-quota-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),T("approval",{quotaAlert:!le})}),s.querySelector("[data-gps-sound-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),T("sound",{soundEnabled:!Z})}),s.querySelector("[data-gps-alertsound-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),T("sound",{alertSound:!$e})}),s.querySelector("[data-gps-scene-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),T("sound",{sceneAwareness:!Oe})}),s.querySelectorAll("[data-gps-pomo]").forEach(i=>{i.addEventListener("click",S=>{S.stopPropagation(),T("sound",{pomodoroMin:Number(i.getAttribute("data-gps-pomo")||45)})})}),s.querySelectorAll("[data-gps-del-fact]").forEach(i=>{i.addEventListener("click",S=>{S.stopPropagation();let X=i.getAttribute("data-gps-del-fact");X&&(o({type:"deleteFact",id:X}),F(s,"data"))})}),I(s.querySelector("[data-gps-clear-mem]"),"\u6E05\u7A7A\u8BB0\u5FC6",()=>{o({type:"clearMemory"}),F(s,"data")}),I(s.querySelector("[data-gps-clear-conv]"),"\u6E05\u7A7A\u4F1A\u8BDD",()=>{o({type:"clearConversations"}),F(s,"data")}),!0}return{ensureSettingsMounted:K}}var Ke=Object.freeze({DETACHED:"DETACHED",MOUNTING:"MOUNTING",MOUNTED:"MOUNTED",DEGRADED:"DEGRADED",RECOVERING:"RECOVERING"});function Ta({findAnchor:t,isConnected:o,mountToAnchor:r,debounceMs:a=120,baseBackoffMs:n=300,maxBackoffMs:b=8e3,degradeThreshold:f=5,nowMs:c=()=>Date.now(),onStateChange:w=()=>{}}={}){let M=Ke.DETACHED,C=0,d=0,m=0,G="init",z=!1,k=!1,F=null,I=null;function K(x,ue){if(ue&&(G=String(ue)),M!==x){M=x;try{w(V())}catch{}}}function P(){F&&(clearTimeout(F),F=null),I&&(clearTimeout(I),I=null)}function V(){return{state:M,failCount:C,remountCount:d,nextRetryAt:m,lastReason:G}}function L(x){k||I||(I=setTimeout(()=>{I=null,k||s("backoff_retry")},Math.max(20,x)))}function s(x="probe"){if(k)return!1;let ue=c();if(M===Ke.MOUNTED){if(typeof o=="function"?!!o():!0)return!0;K(Ke.RECOVERING,x||"detached_from_dom")}else if(M===Ke.DEGRADED){if(x!=="dom_mutation"&&x!=="manual")return!1;K(Ke.RECOVERING,x)}else if(M===Ke.DETACHED){if(m>ue&&x==="probe")return!1;K(Ke.MOUNTING,x)}let Ve=typeof t=="function"?t():null;if(Ve&&typeof r=="function"&&r(Ve))return z&&M===Ke.RECOVERING&&(d+=1),z=!0,C=0,m=0,I&&(clearTimeout(I),I=null),K(Ke.MOUNTED,x||"mounted"),!0;if(C+=1,C>=f)return m=0,I&&(clearTimeout(I),I=null),K(Ke.DEGRADED,x||"anchor_missing_degraded"),!1;let we=Math.min(b,n*Math.pow(2,Math.max(0,C-1)));return m=ue+we,K(Ke.DETACHED,x||"anchor_missing"),L(we),!1}function h(x="dom_mutation"){k||F||(F=setTimeout(()=>{F=null,k||s(x)},Math.max(10,a)))}function v(){k||(P(),C=0,m=0,z=!1,K(Ke.DETACHED,"reset"))}function Ne(){k=!0,P()}return{probe:s,scheduleProbe:h,reset:v,destroy:Ne,getSnapshot:V}}function oe(t){return String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ma(t){return String(t||"").replace(/\s*✦+/g,"").trim()}var Pa={idle:"\u5F85\u673A\u6478\u9C7C",bored:"\u65E0\u804A\u6643\u60A0",sleeping:"\u6253\u76F9\u4F11\u7720",thinking:"\u601D\u8003\u89C4\u5212",reading:"\u9605\u8BFB\u8D44\u6599",writing:"\u7F16\u5199\u4EE3\u7801",terminal:"\u8FD0\u884C\u7EC8\u7AEF",searching:"\u8054\u7F51\u68C0\u7D22",browser:"\u64CD\u63A7\u7F51\u9875",delegating:"\u6307\u6325\u5B50\u4EE3\u7406",celebrating:"\u5E86\u795D\u80DC\u5229",praising:"\u6478\u5934\u5938\u5938",praised:"\u88AB\u6478\u5934\u4E2D",waiting:"\u7B49\u4F60\u56DE\u5E94",waiting_approval:"\u7B49\u5F85\u5BA1\u6279",error:"\u9047\u5230\u5F02\u5E38",loaf:"\u8DB4\u7740\u5C0F\u61A9",floating:"\u53CD\u91CD\u529B\u6D6E\u7A7A",drink:"\u559D\u6C34\u5145\u80FD",stretch:"\u4F38\u61D2\u8170\u4E2D",tired:"\u7535\u91CF\u544A\u6025",happy:"\u5F00\u5FC3\u96C0\u8DC3",proud:"\u5F97\u610F\u6D0B\u6D0B",puffed:"\u9F13\u8138\u50B2\u5A07",coaxed:"\u987A\u6BDB\u54C4\u597D",yawn:"\u72AF\u56F0\u6253\u54C8\u6B20",surprised:"\u5413\u4E86\u4E00\u8DF3",dizzy:"\u6655\u5934\u8F6C\u5411",redhot:"\u70B8\u6BDB\u7EA2\u6E29",forgiven:"\u52C9\u5F3A\u539F\u8C05",sulk:"\u59D4\u5C48\u6487\u5634",listening:"\u8BA4\u771F\u8046\u542C",vision:"\u770B\u5C4F\u5E55\u4E2D",pomodoro:"\u559D\u8336\u4F11\u606F"},Jt={idle:"idle.webp",bored:"hum.webp",sleeping:"sleeping.webp",thinking:"thinking.webp",reading:"reading.webp",writing:"typing-bongo.webp",terminal:"running.webp",searching:"searching.webp",browser:"searching.webp",delegating:"delegating.webp",celebrating:"celebrate-confetti.webp",praising:"happy.webp",waiting:"asking.webp",waiting_approval:"approval-wave.webp",error:"oops.webp",loaf:"loaf.webp",floating:"float.webp",tired:"tired.webp",drink:"drink.webp",stretch:"stretch.webp",yawn:"yawn.webp",puffed:"puffed.webp",coaxed:"coaxed.webp",proud:"proud.webp",happy:"happy.webp",listening:"listening.webp",surprised:"surprised.webp",dizzy:"dizzy.webp",redhot:"redhot.webp",forgiven:"forgiven.webp",sulk:"sulk.webp",vision:"vision-peek.webp",pomodoro:"pomodoro-tea.webp",pat:"pat.webp",compact:"compact.webp",dangle1:"dangle-1.webp",dangle2:"dangle-2.webp"},La={idle:"chibi/f0.webp",celebrating:"chibi/f1.webp",praised:"chibi/f16.webp",sleeping:"chibi/f2.webp",terminal:"chibi/f4.webp",reading:"chibi/f7.webp",thinking:"chibi/f8.webp",writing:"chibi/f10.webp",delegating:"chibi/f11.webp",searching:"chibi/f13.webp",browser:"chibi/f13.webp",waiting:"chibi/f0.webp",error:"chibi/f15.webp",loaf:"chibi/f19.webp"};var Mt=450,It=2600;function Ca(){return{firstSeenAt:new Map,armedUntil:new Map}}function _a(t,o=Date.now(),r){if(!r||!r.firstSeenAt)return;let a=new Set;for(let n of t||[])!n||!n.id||(a.add(n.id),r.firstSeenAt.has(n.id)||r.firstSeenAt.set(n.id,o));for(let n of Array.from(r.firstSeenAt.keys()))a.has(n)||(r.firstSeenAt.delete(n),r.armedUntil?.delete(n))}function qa({confId:t,decision:o,riskLevel:r="low",nowMs:a=Date.now(),state:n}={}){if(String(o||"").toLowerCase()==="reject")return{allowed:!0,reason:"ok"};if(!t||!n)return{allowed:!0,reason:"ok"};let f=n.firstSeenAt?.get(t);if(typeof f=="number"){let c=a-f;if(c>=0&&c<Mt)return{allowed:!1,reason:"cooling",remainingMs:Mt-c}}if(r==="high"){let c=n.armedUntil?.get(t)||0;return a>c?(n.armedUntil?.set(t,a+It),{allowed:!1,reason:"needs_arm",remainingMs:It}):(n.armedUntil?.delete(t),{allowed:!0,reason:"ok",ackHighRisk:!0})}return{allowed:!0,reason:"ok"}}function ii(t){return t==="plan_review"?'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="2.5" width="10" height="11" rx="1.5"/><path d="M5.5 6h5M5.5 8.8h5M5.5 11.4h3"/></svg>':t==="turn_done"?'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg>':'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5L14 13H2L8 2.5z"/><path d="M8 6.5v3M8 11.3h.01"/></svg>'}function Da({surface:t="desktop",items:o=[],maxVisible:r=4,guardState:a=null,nowMs:n=Date.now()}={}){let b=Array.isArray(o)?o:[];if(!b.length)return"";let f=b.slice(0,Math.max(1,r)),c=Math.max(0,b.length-f.length),w=t==="desktop",M=f.map(d=>{let m=d.kind==="plan_review"?"plan":d.kind==="turn_done"?"done":"",G=ii(d.kind),z=d.kind==="plan_review"?`${G}\u7B49\u62CD\u677F`:d.kind==="turn_done"?`${G}\u5DF2\u5B8C\u6210`:`${G}\u5F85\u5BA1\u6279`,k=oe(d.id),F=d.riskLevel||"low",I=F==="high",K=a?.firstSeenAt?.get(d.id),P=typeof K=="number"&&n-K>=0&&n-K<Mt,V=I&&(a?.armedUntil?.get(d.id)||0)>=n,L=(P?" is-cooling":"")+(V?" is-armed":""),s=V?"\u518D\u70B9\u786E\u8BA4":"\u5141\u8BB8",h=V?"\u518D\u70B9\u786E\u8BA4":"\u540C\u610F\u7EE7\u7EED",v="";if(w){d.kind==="approval"&&d.canQuickAction?v='<div class="conf-actions"><button class="conf-act allow'+L+'" data-conf-act="allow" data-conf-id="'+k+'">'+s+'</button><button class="conf-act reject" data-conf-act="reject" data-conf-id="'+k+'">\u62D2\u7EDD</button></div>':d.kind==="plan_review"&&(v='<div class="conf-actions">'+(d.canQuickAction?'<button class="conf-act allow'+L+'" data-conf-act="allow" data-conf-id="'+k+'">'+h+'</button><button class="conf-act" data-conf-focus="1" data-conf-id="'+k+'">\u53BB\u67E5\u770B</button>':'<button class="conf-act allow" data-conf-focus="1" data-conf-id="'+k+'">\u53BB\u62CD\u677F</button>')+'<button class="conf-act" data-conf-dis="'+k+'">\u5DF2\u5904\u7406</button></div>');let x=I?'<span class="conf-kind risk">\u9AD8\u5371</span>':"";return'<div class="conf-card'+(I?" conf-risk-high":"")+'" data-conf-id="'+k+'" data-risk="'+oe(F)+'" data-conf-wt="'+oe(d.windowTitle||"")+'" data-conf-pn="'+oe(d.projectName||"")+'"><div class="conf-head"><span class="conf-proj"><span class="conf-dot" style="background:'+oe(d.projectColor||"#a1a1aa")+'"></span>'+oe((d.projectName||"Antigravity")+" \xB7 "+(d.sessionTitle||""))+'</span><span class="conf-right">'+x+'<span class="conf-kind '+m+'">'+z+'</span><span class="conf-time">'+(d.elapsedSec||0)+'s</span><button class="conf-dismiss" title="\u5FFD\u7565" data-conf-dis="'+k+'">\xD7</button></span></div><div class="conf-sum">'+oe(d.summary||"")+"</div>"+v+"</div>"}d.kind==="approval"&&d.canQuickAction?v='<div class="gp-card-acts"><button type="button" class="gp-card-act allow'+L+'" data-gpc-act="allow" data-gpc-id="'+k+'">'+s+'</button><button type="button" class="gp-card-act reject" data-gpc-act="reject" data-gpc-id="'+k+'">\u62D2\u7EDD</button></div>':d.kind==="plan_review"&&(v=d.canQuickAction?'<div class="gp-card-acts"><button type="button" class="gp-card-act allow'+L+'" data-gpc-act="allow" data-gpc-id="'+k+'">'+h+'</button><button type="button" class="gp-card-act" data-gpc-focus="'+k+'">\u53BB\u67E5\u770B</button><button type="button" class="gp-card-act" data-gpc-del="'+k+'">\u5DF2\u5904\u7406</button></div>':'<div class="gp-card-acts"><button type="button" class="gp-card-act" data-gpc-focus="'+k+'">\u53BB\u62CD\u677F</button><button type="button" class="gp-card-act" data-gpc-del="'+k+'">\u5DF2\u5904\u7406</button></div>');let Ne=I?'<span class="gp-card-kind risk">\u9AD8\u5371</span>':"";return'<div class="gp-card'+(I?" gp-risk-high":"")+'" data-gpc-card="'+k+'" data-risk="'+oe(F)+'"><div class="gp-card-head"><span class="gp-card-proj"><span class="gp-card-dot" style="background:'+oe(d.projectColor||"#a1a1aa")+'"></span>'+oe((d.projectName||"Antigravity")+" \xB7 "+(d.sessionTitle||""))+'</span><span class="gp-card-meta">'+Ne+'<span class="gp-card-kind '+m+'">'+z+"</span><span>"+(d.elapsedSec||0)+'s</span><button type="button" class="gp-card-del" data-gpc-del="'+k+'" title="\u5FFD\u7565">\xD7</button></span></div><div class="gp-card-sum">'+oe(d.summary||"")+"</div>"+v+"</div>"}).join("");if(w){let d=c>0?'<div class="conf-overflow"><span>+'+c+' \u6761\u5F85\u786E\u8BA4</span><button class="conf-dismiss" id="btnDismissAllConf" title="\u5FFD\u7565\u5168\u90E8">\u5FFD\u7565\u5168\u90E8</button></div>':"";return'<div class="approval-stack" id="approvalStack">'+M+d+"</div>"}let C=c>0?'<div class="gp-stack-more"><span>+'+c+' \u6761\u5F85\u786E\u8BA4</span><button type="button" class="gp-card-del" data-gpc-clear="1" title="\u5FFD\u7565\u5168\u90E8">\u5FFD\u7565\u5168\u90E8</button></div>':"";return M+C}function Ra({isEnabled:t=()=>!0}={}){let o=null;function r(){if(!t()||typeof window>"u")return null;let b=window.AudioContext||window.webkitAudioContext;if(!b)return null;if(!o)try{o=new b}catch{return null}if(o.state==="suspended")try{o.resume().catch(()=>{})}catch{}return o}function a(b,{type:f="sine",freqStart:c,freqEnd:w,startOffset:M=0,duration:C=.12,peak:d=.055}){let m=b.currentTime+M,G=b.createOscillator(),z=b.createGain();G.type=f,G.frequency.setValueAtTime(c,m),w&&w!==c&&G.frequency.exponentialRampToValueAtTime(Math.max(20,w),m+C),z.gain.setValueAtTime(1e-4,m),z.gain.linearRampToValueAtTime(d,m+Math.min(.02,C*.25)),z.gain.exponentialRampToValueAtTime(1e-4,m+C),G.connect(z),z.connect(b.destination),G.start(m),G.stop(m+C+.015)}function n(b){if(!t())return!1;let f=r();if(!f)return!1;try{return b==="CHIME"?(a(f,{type:"sine",freqStart:1046.5,freqEnd:1174.7,duration:.09,peak:.045}),a(f,{type:"sine",freqStart:1567.98,freqEnd:1567.98,startOffset:.07,duration:.13,peak:.04})):b==="PURR"?(a(f,{type:"triangle",freqStart:120,freqEnd:138,duration:.14,peak:.055}),a(f,{type:"triangle",freqStart:132,freqEnd:112,startOffset:.15,duration:.16,peak:.045})):b==="SPARKLE"?(a(f,{type:"sine",freqStart:1318.5,startOffset:0,duration:.08,peak:.04}),a(f,{type:"sine",freqStart:1661.2,startOffset:.055,duration:.09,peak:.042}),a(f,{type:"sine",freqStart:1975.5,startOffset:.11,duration:.14,peak:.045})):b==="BOING"?(a(f,{type:"sine",freqStart:250,freqEnd:520,duration:.09,peak:.05}),a(f,{type:"sine",freqStart:520,freqEnd:310,startOffset:.08,duration:.1,peak:.035})):b==="ANGRY"&&(a(f,{type:"sawtooth",freqStart:230,freqEnd:170,duration:.08,peak:.03}),a(f,{type:"sawtooth",freqStart:210,freqEnd:145,startOffset:.09,duration:.09,peak:.03})),!0}catch{return!1}}return{play:n,unlock:()=>!!r()}}var Ia={quiet:[75e3,14e4],normal:[35e3,65e3],lively:[18e3,32e3]};function Ba(t="normal",o=Math.random){let r=Ia[t]||Ia.normal,[a,n]=r,b=Math.max(0,Math.min(.999999,Number(o())));return Math.round(a+b*(n-a))}function Na(t={}){return!(!t||typeof t!="object"||t.isDragging||t.isDropping||t.isSleeping||t.isChatOpen||t.isWaitingReply||t.isApprovalActive||t.isAgentBusy||t.isContextMenuOpen||t.isHiddenByBlacklist||t.isSettingsOpen)}var Bt={catgirl:[{pose:"loaf",text:"\u50CF\u5C0F\u9762\u5305\u4E00\u6837\u8DB4\u5728\u8FB9\u4E0A\u966A\u4F60\u5199\u4EE3\u7801\u55B5~"},{pose:"stretch",text:"\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726 \u4E3B\u4EBA\u4E5F\u52A8\u52A8\u80A9\u8180\u5440"},{pose:"drink",text:"\u5428\u5428\u5428\u70AB\u534A\u676F\u6C34\uFF0C\u63D0\u9192\u4E3B\u4EBA\u522B\u4E00\u76F4\u76EF\u7740\u5C4F\u5E55~"},{pose:"yawn",text:"\u54C8\u554A\u2026\u4EE3\u7801\u8DD1\u5F97\u633A\u7A33\u561B\uFF0C\u6211\u5728\u65C1\u8FB9\u772F\u4F1A\u513F\u773C\u775B\u55B5"},{pose:"happy",text:"\u56DB\u8292\u661F\u53D1\u9970\u4E00\u95EA\u4E00\u95EA\u7684\uFF0C\u4ECA\u5929\u624B\u611F\u4E0D\u9519\u5BF9\u5427\u2726"},{pose:"thinking",text:"\u6211\u5728\u6084\u6084\u6570\u4E3B\u4EBA\u4E00\u5171\u6572\u4E86\u591A\u5C11\u6B21\u56DE\u8F66\u952E\u55B5\u2026"}],roast_dev:[{pose:"puffed",text:"\u8FD9\u4E48\u4E45\u6CA1\u52A8\u9759\uFF0C\u4E0D\u4F1A\u5728\u618B\u4E00\u4E2A\u60CA\u5929\u5927\u91CD\u6784\u5427\uFF1F"},{pose:"drink",text:"\u5148\u559D\u53E3\u5496\u5561\u51B7\u9759\u4E0B\uFF0C\u7B49\u4E0B Bug \u81EA\u5DF1\u5C31\u8DD1\u51FA\u6765\u4E86"},{pose:"loaf",text:"\u8DB4\u7740\u56F4\u89C2\u4F60\u5199\u4EE3\u7801\u6BD4\u770B\u756A\u4E0B\u996D\u591A\u4E86\u3002"},{pose:"stretch",text:"\u9888\u690E\u53D1\u51FA\u6297\u8BAE\u8B66\u544A\u5566\uFF0C\u4F38\u4E2A\u61D2\u8170\u518D\u7EE7\u7EED\u5377\uFF01"},{pose:"thinking",text:"\u521A\u624D\u90A3\u6BB5\u903B\u8F91\u6211\u770B\u633A\u987A\u773C\u7684\uFF0C\u53EF\u522B\u624B\u6ED1\u5220\u6389\u4E86\u554A~"},{pose:"proud",text:"\u4ECA\u65E5\u62A5\u9519\u8BA1\u6570\u8FD8\u7B97\u53EF\u63A7\uFF0C\u7EE7\u7EED\u4FDD\u6301\u96F6\u7EA2\u5B57\uFF01"}],gentle_senpai:[{pose:"drink",text:"\u7A0D\u5FAE\u62BF\u4E00\u53E3\u6E29\u6C34\u6B47\u5341\u79D2\u5427\uFF0C\u8282\u594F\u6162\u4E00\u70B9\u4E5F\u6CA1\u5173\u7CFB~"},{pose:"loaf",text:"\u6211\u5C31\u5B89\u9759\u8DB4\u5728\u4E00\u65C1\u5B88\u7740\uFF0C\u9047\u5230\u96BE\u9898\u968F\u65F6\u70B9\u6211\u8BF4\u8BDD\u54E6"},{pose:"stretch",text:"\u4E45\u5750\u5BB9\u6613\u80A9\u9178\u5462\uFF0C\u4E00\u8D77\u62AC\u624B\u4F38\u4E2A\u61D2\u8170\u5427\u2726"},{pose:"happy",text:"\u4E00\u70B9\u70B9\u63A8\u8FDB\u5C31\u5DF2\u7ECF\u5F88\u68D2\u5566\uFF0C\u4E0D\u7528\u6025\u7740\u4E00\u53E3\u5403\u6210\u80D6\u5B50~"},{pose:"yawn",text:"\u773C\u775B\u89C9\u5F97\u5E72\u7684\u8BDD\uFF0C\u8BB0\u5F97\u671B\u4E24\u773C\u7A97\u5916\u653E\u677E\u4E00\u4E0B"}],tsundere:[{pose:"puffed",text:"\u54FC\uFF0C\u6211\u624D\u4E0D\u662F\u4E00\u76F4\u5728\u7B49\u4F60\u5F00\u53E3\u5462\uFF0C\u53EA\u662F\u987A\u4FBF\u8DEF\u8FC7\uFF01"},{pose:"loaf",text:"\u684C\u9762\u4E0A\u8FD9\u5757\u5730\u65B9\u521A\u597D\u88AB\u6211\u5F81\u7528\u6652\u592A\u9633\u4E86\u55B5~"},{pose:"drink",text:"\u5582\u3001\u5582\uFF0C\u518D\u4E0D\u559D\u6C34\u5F85\u4F1A\u5934\u6655\u6211\u53EF\u4E0D\u7BA1\u4F60\u54E6\u2026\u{1F4A7}"},{pose:"coaxed",text:"\u5176\u5B9E\u2026\u4F60\u4E13\u5FC3\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8FD8\u633A\u9760\u8C31\u7684\u561B\u3002"},{pose:"stretch",text:"\u624D\u4E0D\u662F\u65E0\u804A\u5462\uFF0C\u732B\u732B\u505A\u4E2A\u62C9\u4F38\u5F88\u6B63\u5E38\u5427\uFF01"}],genki:[{pose:"happy",text:"\u8036\uFF01\u80FD\u91CF\u6761\u6EE1\u683C\u5F85\u547D\u4E2D\uFF0C\u968F\u65F6\u51C6\u5907\u966A\u4E3B\u4EBA\u51B2\u523A\u2726"},{pose:"stretch",text:"\u4E00\u4E8C\u4E09\u4F38\u61D2\u8170\uFF01\u72B6\u6001\u8D85\u7EDD\u597D\u55B5~"},{pose:"drink",text:"\u5E72\u676F\u65F6\u95F4\uFF01\u70AB\u5B8C\u8FD9\u53E3\u6C34\u7EE7\u7EED\u5237\u7EFF\u6240\u6709\u6D4B\u8BD5\uFF01"},{pose:"proud",text:"\u4ECA\u5929\u4E5F\u662F\u6548\u7387\u62C9\u6EE1\u7684\u4E00\u5929\uFF0C\u68D2\u68D2\u54D2\u2726"},{pose:"loaf",text:"\u4E34\u65F6\u5145\u7535\u8DB4\u4E09\u5341\u79D2\uFF0C\u4E0B\u4E00\u8F6E\u7ACB\u523B\u6EE1\u8840\u590D\u6D3B~"}],concise:[{pose:"drink",text:"\u8865\u6C34\u63D0\u9192\uFF1A\u559D\u53E3\u6C34\u3002"},{pose:"stretch",text:"\u4E45\u5750\u63D0\u793A\uFF1A\u6D3B\u52A8\u4E00\u4E0B\u80A9\u9888\u3002"},{pose:"loaf",text:"\u5F85\u547D\u4E2D\uFF0C\u6709\u9700\u8981\u968F\u65F6\u70B9\u51FB\u5BF9\u8BDD\u3002"},{pose:"happy",text:"\u5F53\u524D\u72B6\u6001\u6B63\u5E38\uFF0C\u7EE7\u7EED\u4FDD\u6301\u8282\u594F\u2726"},{pose:"idle",text:"\u96F7\u8FBE\u5F85\u547D\uFF0C\u968F\u65F6\u54CD\u5E94\u6307\u4EE4\u3002"}]};function Oa(t,o={},r=Math.random){let a=Array.isArray(t)&&t.length?t:Bt.catgirl,n=o?.lastLine||"",b=o?.lastPose||"",f=a.filter(M=>M.text!==n&&M.pose!==b);f.length||(f=a.filter(M=>M.text!==n)),f.length||(f=a.filter(M=>M.pose!==b)),f.length||(f=a);let c=Math.max(0,Math.min(.999999,Number(r()))),w=f[Math.floor(c*f.length)];return{text:w.text,pose:w.pose}}var Nt="0.6.0-792453c6";function si(t){if(!(t>0)||!Number.isFinite(t))return"\u5373\u5C06\u5237\u65B0";let o=Math.max(1,Math.round(t/1e3)),r=Math.floor(o/86400),a=Math.floor(o%86400/3600),n=Math.floor(o%3600/60);return r?r+"d"+a+"h":a?a+"h"+n+"m":Math.max(1,n)+"m"}function ni(t,o){try{let ke=function(){let e=u?.settings?.skin||"default",l=Rt(h,e,!1);w.style.setProperty("--pet-accent",l.accent)},at=function(){if(!we)return;let e=!!String(ue?.value||"").trim()&&!ee;we.classList.toggle("is-ready",e)},ye=function(e){try{typeof window.__geminiPetCmd=="function"&&window.__geminiPetCmd(JSON.stringify(e))}catch{}},ea=function(){try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(e=>{e!==c&&(e.removeAttribute("data-gp-live"),e.remove())})}catch{}},St=function(e=Date.now()){return!!(ee||le&&e<Ze)},Pt=function(e,l,j=6500){Pe&&(clearTimeout(Pe),Pe=null),le=e||"",Je=l||"",Ze=le?Date.now()+j:0,le&&(Pe=setTimeout(()=>{if(Pe=null,!a()){De();return}Date.now()>=Ze-30&&(le="",Je="",Ze=0,O(!0))},j+40)),O(!0)},Ft=function(){Me&&(clearTimeout(Me),Me=null),_e&&(clearTimeout(_e),_e=null)},qe=function(e,l,j=3600,D=""){if(!a()){De();return}Ft();let R=Math.max(600,Number(j)||3600);$=e,Ue=l,ot=D,q=Date.now()+R,O(!0),Me=setTimeout(()=>{if(Me=null,!a()){De();return}Date.now()>=q-30&&($="",Ue="",ot="",q=0,O(!0))},R+40)},za=function(){let e=Date.now();if(ie=e,Q.play("PURR"),Ft(),q>e&&($==="dizzy"||$==="redhot")||Y&&Y.getShakeScore()>=5){Y&&Y.setShakeScore(0),q=0,qe("coaxed","\u54FC\u2026\u5495\u565C\u565C\u2026\u624D\u4E0D\u662F\u56E0\u4E3A\u88AB\u987A\u6BDB\u624D\u539F\u8C05\u4F60\u55B5\uFF01",3400,"\u2665"),ye({type:"headpat"});return}if(u?.main?.status==="error"){q=0,qe("forgiven","\u597D\u561B\u2026\u770B\u5728\u4E3B\u4EBA\u6478\u5934\u54C4\u6211\u7684\u4EFD\u4E0A\uFF0C\u5C31\u4E0D\u8DDF\u62A5\u9519\u8BA1\u8F83\u5566\u55B5~",3200,"\u2665"),ye({type:"headpat"});return}ae=e+2600,O(!0),_e=setTimeout(()=>{_e=null,a()&&O(!0)},2650),ye({type:"headpat"}),u?.chatOnline&&u?.settings?.ambientAiEnabled!==!1&&ye({type:"ambientPoke",kind:"pat"})},Ht=function(e){if(pe=!!e,h.style.display=pe?"":"none",pe){Q.unlock(),ke();let l=u?.affinity?.label||"",j=(u?.tonePresets||[]).find(D=>D.id===(u?.settings?.tonePreset||"catgirl"));v&&(v.textContent=j?.label||"Gemini \u5A18"),Ne&&(Ne.textContent=l),at(),setTimeout(()=>{try{ue?.focus()}catch{}},20)}else ee||Pt("","",0);O(!0)},Yt=function(){if(!a()){De();return}if(ie=Date.now(),u?.settings?.typingSync===!1)return;let e=Date.now();B=B.filter(j=>e-j<1500),B.push(e);let l=u?.main?.status||"idle";Y.isDragging()||ae>e||St(e)||l!=="idle"&&l!=="bored"||(B.length>=9?($!=="happy"||e>q-500)&&qe("happy","\u54C7\uFF01\u4E3B\u4EBA\u6253\u5B57\u624B\u901F\u597D\u50CF\u95EA\u7535\u5440\u2726",2400,"\u2726"):!N&&$!=="dizzy"&&$!=="redhot"&&($!=="listening"||e>q-400)&&qe("listening","\u55EF\u55EF\uFF0C\u8BA4\u771F\u542C\u4E3B\u4EBA\u6572\u6307\u4EE4\u4E2D\u55B5\uFF5E",2e3,"\u266A"))},Fa=function(e){if(!e)return!1;if(c.parentElement!==e){try{getComputedStyle(e).position==="static"&&(e.style.position="relative")}catch{}e.appendChild(c),T=e}let l=fa(e);if(ce!==l){if(ce)try{ce.removeEventListener("input",Yt,!0)}catch{}ce=l,ce.addEventListener("input",Yt,!0)}return!0},Ha=function(e="render"){return a()?(ea(),At.probe(e)):(De(),!1)},Ya=function(e){let j=(e==="loaf"?-2:-8)+_;c.style.right=Math.round(U)+"px",c.style.bottom="calc(100% + "+Math.round(j)+"px)"},ta=function(){let e=Number(u?.settings?.quotaThreshold??5);return Number.isFinite(e)?Math.max(1,Math.min(50,Math.round(e))):5},jt=function(e){if(!e||!Array.isArray(e.groups)||!e.groups.length)return He;Ot=e;let l=String(e?.speed?.model||u?.main?.modelName||""),j=/claude|anthropic|sonnet|opus|haiku|gpt/i.test(l),D=e.groups.find(We=>{let tt=((We.id||"")+" "+(We.name||"")).toLowerCase();return j?/3p|claude|anthropic|gpt/.test(tt):/gemini/.test(tt)})||e.groups[0];if(!D)return He;let R=We=>{if(!We||We.available===!1||We.disabled)return null;if(We.expired)return 1;let tt=typeof We.remaining=="number"?We.remaining:We.remainingFraction;return typeof tt=="number"&&Number.isFinite(tt)&&tt>=0&&tt<=1?tt:null},Re=D.windows?.["5h"]||D.fiveHour,Ae=D.windows?.weekly||D.weekly,fe=R(Re),Ie=R(Ae),se=[];fe!==null&&se.push("5h "+Math.round(fe*100)+"%"),Ie!==null&&se.push("\u5468 "+Math.round(Ie*100)+"%");let Le=D.name||D.id||"\u5F53\u524D\u6A21\u578B",dt=se.length?Le+" \xB7 "+se.join(" \xB7 "):Le,ht=null,Ye=null,W=null;fe!==null&&(Ie===null||fe<=Ie)?(ht="5h\u989D\u5EA6",Ye=fe,W=Re):Ie!==null&&(ht="\u5468\u989D\u5EA6",Ye=Ie,W=Ae);let xe=ta(),Xe=Ye!==null&&Ye<xe/100,ut=Ye!==null?Ye*100:100,rt=ut<1&&ut>0?ut.toFixed(1):String(Math.round(ut)),Ut=W?.resetAt?Math.max(0,Date.parse(W.resetAt)-Date.now()):0,E=si(Ut);He={groupName:Le,fivePct:fe!==null?Math.round(fe*100):null,weekPct:Ie!==null?Math.round(Ie*100):null,minFrac:Ye,isLow:Xe,summaryText:dt,alertText:Xe?"\u26A0 "+Le+" "+ht+"\u4EC5\u5269 "+rt+"%\uFF08"+E+"\u540E\u5237\u65B0\uFF09\uFF0C\u5FEB\u6CA1\u7535\u5566\u55B5\u{1F50B}":""};let de=u?.settings?.quotaAlert!==!1,Ee=Date.now();return Xe&&de&&(!zt||Ee-Zt>3e5)&&(Zt=Ee,qe("tired",He.alertText,7e3,"\u{1F50B}"),ye({type:"quotaAlert",message:He.alertText})),zt=Xe,kt()&&gt&&gt.ensureSettingsMounted(),He},O=function(e){if(!Ha()||!u)return;let l=u.settings||{},j=l.displayMode!=="desktop";if(c.setAttribute("data-hidden",j?"0":"1"),!j)return;let D=Date.now(),R=u.main||{},Re=u.subagents||[],Ae=Array.isArray(u.pendingConfirmations)?u.pendingConfirmations:[],fe=Ae.find(p=>p.kind==="approval"),Ie=u.ambientBubble&&(!u.ambientBubble.expiresAt||D<u.ambientBubble.expiresAt)?u.ambientBubble:null,se=D<ae,Le=D<q&&$,dt=St(D),ht=D<et,Ye=dt||R.active&&R.status!=="idle"&&R.status!=="bored"&&R.status!=="sleeping";u.compactEvent&&u.compactEvent.id&&u.compactEvent.id!==ct&&(ct=u.compactEvent.id,l.compactNotify!==!1&&!Y.isDragging()&&!Ye&&qe("compact",u.compactEvent.summary||"\u4E0A\u4E0B\u6587\u5DF2\u81EA\u52A8\u538B\u7F29\u7626\u8EAB",3e3,""));let W=Ie&&!fe&&!pe&&!dt&&!Ye?Ie:null;if(W&&W.id!==lt){if(lt=W.id,Ft(),q=0,ae=0,l.soundEnabled!==!1){let A=W.mood;Q.play(A==="redhot"||A==="puffed"?"ANGRY":A==="pat"||A==="coaxed"?"PURR":A==="celebrating"?"SPARKLE":"CHIME")}let p=Math.max(1200,(W.expiresAt||D+8500)-D);re&&clearTimeout(re),re=setTimeout(()=>{!je&&a()&&O(!0)},p+120)}let xe=Y.isDragging(),Xe=Y.isDragMoved(),ut=Y.getShakeScore(),rt=R.status||"idle",Ut=!i||rt==="error"||rt==="waiting_approval"||rt==="celebrating"||rt==="praising";if(rt!==i){if(Ut||D-S>=st)i=rt,S=D,X&&(clearTimeout(X),X=null);else if(!X){let p=Math.max(40,st-(D-S)+10);X=setTimeout(()=>{X=null,a()&&O(!0)},p)}}let E=i||rt,de=R.actionText||"\u5F85\u673A\u4E2D",Ee="";xe&&Xe?ut>=9?(E="redhot",de="\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",Ee="\u{1F4A2}"):ut>=5?(E="dizzy",de="\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",Ee="\u{1F4AB}"):(E="surprised",de="\u55B5\uFF01\uFF1F\u7A81\u7136\u88AB\u4E3B\u4EBA\u62CE\u8D77\u6765\u4E86\uFF01",Ee="\u2757"):fe?(E="waiting_approval",de=fe.summary||R.actionText||"\u6709\u540E\u53F0\u5BF9\u8BDD\u6B63\u5728\u7B49 Allow/Reject \u786E\u8BA4\u55B5\uFF01",Ee="\u23F3"):dt?ee?(E="thinking",de="\u8BA4\u771F\u601D\u8003\u56DE\u590D\u4E2D\u2026",Ee="\u{1F4AD}"):(E=le,de=Je||"\u2026",Ee="\u2726"):se?(E="pat",de=N==="loaf"?"\u8DB4\u7740\u88AB\u4E3B\u4EBA\u547C\u565C\u547C\u565C\u2026\u6696\u547C\u547C\u7684\u55B5\uFF5E":"\u547C\u565C\u565C\u2026\u518D\u591A\u6478\u4E24\u4E0B\u55B5\uFF5E",Ee="\u2665"):R.status==="praising"&&(!Le||$==="loaf")?(E="praising",de=R.praiseLine||R.actionText||"\u8F9B\u82E6\u5566~ \u8FD9\u5757\u4EA4\u63A5\u5F97\u5F88\u6F02\u4EAE\uFF01",Ee="\u2665"):Le?(E=$,de=Ue||Pa[$]||de,Ee=ot||""):_>28?(E="floating",de="\u60AC\u505C\u5728\u534A\u7A7A\u5077\u770B\u4E3B\u4EBA\u5199\u5B57~\uFF08\u62D6\u4E0B\u53BB\u6216\u70B9\u5F52\u4F4D\u843D\u4E0B\uFF09"):N==="float"?(E="floating",de=Ye?"\u53CD\u91CD\u529B\u60AC\u6D6E\u76EF\u7740\u5E72\u6D3B\u4E2D\uFF1A"+(R.actionText||"\u5DE5\u4F5C"):"\u53CD\u2014\u2014\u91CD\u2014\u2014\u529B\u2014\u2014\u55B5\uFF5E\uFF08\u6B63\u5728\u7A7A\u4E2D\u7FFB\u8EAB\uFF09"):N==="loaf"?(E="loaf",de=Ye?"\u8DB4\u5728\u8F93\u5165\u6846\u4E0A\u76D1\u5DE5\u4E2D\uFF1A"+(R.actionText||"\u5DE5\u4F5C"):"\u8212\u8212\u670D\u670D\u8DB4\u5728\u8F93\u5165\u6846\u7BEE\u5B50\u4E0A\u6652\u592A\u9633\u55B5\uFF5E"):W?(E=W.mood||"happy",de=W.text||de,Ee=W.mood==="celebrating"?"\u2726":W.mood==="oops"?"\u{1F4A6}":""):J!==0&&!Ye&&(E="terminal",de=J>0?"\u6E9C\u8FBE\u6E9C\u8FBE\u2026\u5411\u53F3\u5DE1\u903B\u8FB9\u6846\u55B5\uFF5E":"\u54D2\u54D2\u54D2\u2026\u5728\u8F93\u5165\u6846\u4E0A\u6563\u6B65\u5DE1\u903B\u4E2D\uFF5E"),Ya(E);let We=Ae.map(p=>`${p.id}:${p.remindCount||0}:${p.canQuickAction}:${p.elapsedSec||0}`),tt=JSON.stringify({h:se,pk:E,dl:de,fx:Ee,b:Se,m:R,s:Re,d:l.displayMode,p:l.praiseMode,sk:l.skin||"default",pp:l.pixelProps===!0,mp:N,dr:xe&&Xe,lf:_>28,wl:J,lb:ht,fl:y,ap:ze,pc:We,cpo:pe,ab:W?W.id:"",cw:ee,am:le,au:Ze>D});if(!e&&tt===he)return;he=tt;let ra=!1;for(let p of Ae){let A=$e.get(p.id);(A===void 0||(p.remindCount||0)>A)&&(ra=!0),$e.set(p.id,p.remindCount||0)}ra&&l.alertSound!==!1&&Q.play("CHIME");let pa=JSON.stringify(Ae);pa!==Qe&&(Qe=pa,_a(Ae,D,Te),Ae.length?(L.style.display="",L.innerHTML=Da({surface:"composer",items:Ae,maxVisible:4,guardState:Te,nowMs:D}),setTimeout(()=>{a()&&L.querySelectorAll(".gp-card-act.allow.is-cooling").forEach(p=>p.classList.remove("is-cooling"))},Mt+20),L.querySelectorAll("[data-gpc-del]").forEach(p=>{p.addEventListener("mousedown",A=>A.stopPropagation()),p.addEventListener("click",A=>{A.stopPropagation();let ne=p.getAttribute("data-gpc-del");ne&&ye({type:"confirmationDismiss",id:ne})})}),L.querySelectorAll("[data-gpc-focus]").forEach(p=>{p.addEventListener("mousedown",A=>A.stopPropagation()),p.addEventListener("click",A=>{A.stopPropagation();let ne=p.getAttribute("data-gpc-focus");ne&&ye({type:"confirmationFocus",id:ne})})}),L.querySelectorAll("[data-gpc-act]").forEach(p=>{p.addEventListener("mousedown",A=>A.stopPropagation()),p.addEventListener("click",A=>{A.stopPropagation();let ne=p.getAttribute("data-gpc-id"),ge=p.getAttribute("data-gpc-act");if(ne&&ge){let Qt=p.closest(".gp-card")?.getAttribute("data-risk")||"low",Ct=qa({confId:ne,decision:ge,riskLevel:Qt,nowMs:Date.now(),state:Te});if(!Ct.allowed){if(Ct.reason==="needs_arm"){let _t=p.textContent;p.classList.add("is-armed"),p.textContent="\u518D\u70B9\u786E\u8BA4",setTimeout(()=>{!a()||p.disabled||Date.now()>(Te.armedUntil.get(ne)||0)&&(p.classList.remove("is-armed"),p.textContent=_t)},It+30)}return}p.disabled=!0,ye({type:"confirmationAction",id:ne,decision:ge})}})}),L.querySelectorAll("[data-gpc-card]").forEach(p=>{p.addEventListener("click",A=>{A.stopPropagation();let ne=p.getAttribute("data-gpc-card");ne&&ye({type:"confirmationFocus",id:ne})})}),L.querySelector("[data-gpc-clear]")?.addEventListener("click",p=>{p.stopPropagation(),ye({type:"confirmationDismissAll"})})):(L.style.display="none",L.innerHTML=""));let vt=Y.getActiveSkin();Y.syncRigSkin(!1),V.style.display=l.pixelProps===!0?"":"none";let yt=E==="pat"?"pat.webp":Jt[E]||"idle.webp";if(!se&&!xe&&!Le&&!dt&&R.status==="celebrating"&&Re.length>0&&E==="celebrating")yt="proud.webp";else if(!se&&!xe&&!Le&&!dt&&J!==0)yt=ze%2===0?"running.webp":"happy.webp";else if(!se&&!xe&&!Le&&!dt&&!N&&(E==="idle"||E==="bored")){let p=ze%16;E==="bored"?yt=p===6||p===7||p===14||p===15?"yawn.webp":"hum.webp":yt=p===5||p===6?"idle-2.webp":p===11||p===12?"idle-3.webp":p===15?"yawn.webp":"idle.webp"}let Xt=!1,Xa=(p=>{if(vt!=="default"){let A="skins/"+vt+"/";if(n[A+p])return n[A+p];if(p==="edge_left_peek.webp"&&n[A+"edge_right_peek.webp"])return Xt=!0,n[A+"edge_right_peek.webp"];if(p==="mini.webp"){if(n[A+"compact.webp"])return n[A+"compact.webp"];if(n[A+"idle.webp"])return n[A+"idle.webp"]}if(n[A+"idle.webp"])return n[A+"idle.webp"]}return n[p]?n[p]:p==="edge_left_peek.webp"&&n["edge_right_peek.webp"]?(Xt=!0,n["edge_right_peek.webp"]):p==="mini.webp"?n["compact.webp"]||n["idle.webp"]||"":n["idle.webp"]||Y.resolveSprite(p)})(yt),xt=R.status==="praising"&&!xe&&!se,nt=["gp-main"];xe&&Xe?nt.push("gp-dragged"):E==="dizzy"||E==="redhot"?nt.push("gp-dizzy"):E==="loaf"?nt.push("gp-loaf"):E==="floating"?nt.push("gp-floating"):J!==0?nt.push("gp-walking"):xt?nt.push("gp-praising"):(se||E==="celebrating"||E==="happy"||E==="coaxed")&&nt.push("gp-happy"),ht&&nt.push("gp-land"),y!==Xt&&nt.push("gp-flip-left");let Wa='<svg class="gp-pat-hand" viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><path d="M8 16 C8 10 13 6 19 6 C25 6 29 10 29 15 C29 20 25 23 18 23 C12 23 8 20 8 16 Z" fill="#ffe8dc" stroke="#7c3aed" stroke-width="2"/><path d="M13 13 L13 18 M18 12 L18 18 M23 13 L23 18" stroke="#f472b6" stroke-width="1.8" stroke-linecap="round"/></svg>',Ka=Re.length?Re.slice(0,4).map((p,A)=>{let ne=p.status==="praised"||xt&&!p.active,ge=ne?"chibi/f16.webp":La[p.status]||"chibi/f8.webp",wt=ne?"happy.webp":Jt[p.status]||"thinking.webp",Qt=vt!=="default"?n["skins/"+vt+"/"+ge]||Y.resolveSprite(wt)||n[ge]||"":n[ge]||"",Ct=(p.role?p.role+": ":"")+(p.actionText||""),_t=A===0&&W?.subagentLine?W.subagentLine:"";return'<div class="gp-chibi-wrap" title="'+oe(Ct)+'">'+(_t?'<div class="gp-chibi-say">'+oe(_t)+"</div>":"")+'<div class="gp-chibi-tip">'+oe(p.actionText||p.role)+'</div><div class="gp-chibi '+(ne?"gp-praised":"")+'" style="animation-delay:'+(A*.2).toFixed(2)+'s">'+(ne?Wa+'<span class="gp-sub-heart">\u2665</span>':"")+'<img src="'+Qt+'" alt="sub" /></div></div>'}).join(""):"",Wt=!xe&&!se&&!Le&&R.status==="celebrating"&&l.tokenReport!==!1&&!!R.turnTokenReport,Lt=!xe&&!se&&!Le&&R.status==="waiting_approval",Kt=!!(W&&!xe&&!se&&!Le&&!Lt),Va=!pe&&(xe&&Xe||se||Le||xt||Wt||Lt||Kt),Vt=xt&&!xe&&!se&&!Le?R.praiseLine||"\u8F9B\u82E6\u5566\uFF5E\u6478\u6478\u5934\u5938\u5956\u55B5\u2726":Lt?R.actionText||"\u23F3 \u6709\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85 Allow/Reject \u5BA1\u6279\u786E\u8BA4\u55B5\uFF01":Kt?W.text:Wt?R.turnTokenReport:se&&u?.memory?.quip&&Math.random()<.35?u.memory.quip:de,Qa=Wt||typeof Vt=="string"&&Vt.indexOf("\u{1F4CA}")>=0?"token":Lt||E==="tired"||E==="redhot"||E==="dizzy"||R.status==="error"?"warn":se||xt||E==="pat"||E==="coaxed"||E==="praising"||E==="happy"?"praise":"soft";if(Va){ke();let p=w.style.display==="none",A=Ma(Vt);w.style.display="",w.setAttribute("data-mood",Qa),M.textContent!==A&&(M.textContent=A,M.title=A);let ne=Kt&&Array.isArray(W?.chips)?W.chips:[];ne.length?(H.style.display="",H.innerHTML=ne.map(ge=>'<button type="button" class="gp-chip" data-amb-id="'+oe(W.id)+'" data-amb-label="'+oe(ge.label)+'" data-amb-intent="'+oe(ge.intent||ge.label)+'">'+oe(ge.label)+"</button>").join(""),H.querySelectorAll(".gp-chip").forEach(ge=>{ge.addEventListener("mousedown",wt=>{wt.stopPropagation()}),ge.addEventListener("click",wt=>{wt.stopPropagation(),Q.unlock(),Q.play("CHIME"),ge.disabled=!0,ye({type:"ambientChip",utteranceId:ge.getAttribute("data-amb-id")||"",chipLabel:ge.getAttribute("data-amb-label")||"",chipIntent:ge.getAttribute("data-amb-intent")||""})})})):(H.style.display="none",H.innerHTML=""),p&&(w.style.animation="none",w.offsetWidth,w.style.animation="")}else w.style.display="none",H.style.display="none",H.innerHTML="";let la=JSON.stringify({subs:Re,isPraising:xt,subSay:W?.subagentLine||"",skin:vt});la!==it&&(it=la,Re.length?(d.style.display="",d.innerHTML=Ka):(d.style.display="none",d.innerHTML="")),m.className=nt.join(" "),G.style.display=_>12||xe&&Xe?"none":"",xe&&Xe||(k.style.display!=="none"&&(k.style.display="none"),z.style.display!==""&&(z.style.display=""));let ca=vt+":"+yt;ca!==Z&&(Z=ca,z.src=Xa),Ee?(Ce.style.display="",Ce.textContent=Ee):Ce.style.display="none",xe&&Xe?m.style.transform="rotate("+Y.getDragTiltDeg().toFixed(1)+"deg) scale(1.04)":m.style.transform=""},aa=function(){if(Et&&clearTimeout(Et),!a())return;let e=Ba(u?.settings?.bubbleActivity||"normal");Et=setTimeout(()=>{if(!a()){De();return}try{let l=Date.now(),j=u?.main||{},D=u?.settings||{};if(D.displayMode==="desktop")return;if(D.staticFocusMode){J!==0&&(J=0,O(!0));return}if(!(!St(l)&&Na({isDragging:Y.isDragging(),isDropping:et>l,isSleeping:j.status==="sleeping",isChatOpen:pe,isWaitingReply:ee,isApprovalActive:j.status==="waiting_approval",isAgentBusy:!!(j.active&&j.status!=="idle"&&j.status!=="bored"),isContextMenuOpen:!1,isHiddenByBlacklist:!1,isSettingsOpen:kt()}))){j.active&&J!==0&&(J=0,O(!0));return}if(ae>l||l<q||_>28||N||l-ie<1e4)return;if(Math.random()<.25){ie=l;let Re=Math.max(40,(T?.clientWidth||500)-96),Ae=U>Re*.65?-1:U<36?1:Math.random()<.5?-1:1;J=Ae,y=Ae>0;let fe=Math.round(32+Math.random()*68),Ie=Math.max(18,Math.min(Re,U+Ae*fe)),se=U-Ie;ve&&(clearInterval(ve),ve=null),Fe&&(clearTimeout(Fe),Fe=null),O(!0),c.style.transition="transform 1.85s cubic-bezier(0.22, 1, 0.36, 1)",c.style.transform="translate3d("+se.toFixed(1)+"px,0,0)",ve=setInterval(()=>{if(!a()||J===0||Y.isDragging()){clearInterval(ve),ve=null;return}ze++,O(!1)},240),Fe=setTimeout(()=>{if(Fe=null,ve&&(clearInterval(ve),ve=null),!a()){De();return}!Y.isDragging()&&J!==0&&(U=Ie,c.classList.add("gp-no-trans"),c.style.transition="",c.style.transform="",c.offsetHeight,c.classList.remove("gp-no-trans")),J=0,O(!0)},1900)}else{ie=l;let Re=D.tonePreset||"catgirl",Ae=Bt[Re]||Bt.catgirl,fe=Oa(Ae,te);te={lastLine:fe.text,lastPose:fe.pose},qe(fe.pose||"happy",fe.text,5600,"\u266A")}}finally{aa()}},e)},bt=function(){if(a())try{ye({type:"pageTelemetry",...$t()})}catch{}},De=function(){if(!sa){sa=!0;try{Et&&clearTimeout(Et)}catch{}try{re&&clearTimeout(re)}catch{}try{X&&clearTimeout(X)}catch{}try{Me&&clearTimeout(Me)}catch{}try{_e&&clearTimeout(_e)}catch{}try{g&&clearTimeout(g)}catch{}try{Pe&&clearTimeout(Pe)}catch{}try{Fe&&clearTimeout(Fe)}catch{}try{ve&&clearInterval(ve)}catch{}try{clearInterval(ja)}catch{}try{clearInterval(Ga)}catch{}try{clearInterval(Ua)}catch{}try{window.removeEventListener("focus",bt)}catch{}try{window.removeEventListener("blur",bt)}catch{}try{At.destroy()}catch{}try{Y.cleanup()}catch{}try{Tt&&clearTimeout(Tt)}catch{}try{ia.disconnect()}catch{}try{ce&&ce.removeEventListener("input",Yt,!0)}catch{}try{c.removeAttribute("data-gp-live"),c.remove()}catch{}if(a()){try{document.getElementById(ft)?.remove()}catch{}try{document.getElementById(qt)?.remove()}catch{}}}};if(window.__geminiComposerPet&&window.__geminiComposerPet.version===Nt)return window.__geminiComposerPet.setState(o),"already-mounted";try{window.__geminiComposerPet?.destroy?.()}catch{}try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(e=>{e.removeAttribute("data-gp-live"),e.remove()})}catch{}let r="gp-"+Math.random().toString(36).slice(2)+"-"+Date.now();window.__geminiComposerPetInst=r;let a=()=>window.__geminiComposerPetInst===r,n=t||{},b=[];setTimeout(()=>{try{for(let e of Object.values(n)){let l=new Image;l.src=e,typeof l.decode=="function"&&l.decode().catch(()=>{}),b.push(l)}}catch{}},80);let f=document.getElementById(qt);f||(f=document.createElement("style"),f.id=qt,document.head.appendChild(f)),f.textContent=da;let c=document.createElement("div");c.id="ag-gemini-pet-dock",c.setAttribute("data-ag-no-i18n",""),c.setAttribute("data-ag-owned","1"),c.setAttribute("data-gp-live","1"),c.setAttribute("data-gp-inst",r);let w=document.createElement("div");w.className="gp-toast",w.style.display="none",w.innerHTML='<div class="gp-toast-row"><span class="gp-toast-dot"></span><span class="gp-toast-txt"></span></div>';let M=w.querySelector(".gp-toast-txt"),C=document.createElement("div");C.className="gp-stage";let d=document.createElement("div");d.className="gp-chibis",d.style.display="none";let m=document.createElement("div");m.className="gp-main",m.title="\u6309\u4F4F\u62D6\u62FD(\u677E\u624B\u81EA\u7136\u4E0B\u843D \xB7 \u6447\u6643\u4F1A\u6655) \xB7 \u5355\u51FB\u8DA3\u5473\u52A8\u4F5C \xB7 \u53CC\u51FB\u6478\u5934 \xB7 \u53F3\u952E\u5207\u6362\u8DB4\u7740/\u7AD9\u7ACB";let G=document.createElement("div");G.className="gp-shadow";let z=document.createElement("img");z.alt="Gemini \u5A18";let k=document.createElement("div");k.className="gp-rig",k.style.display="none";let F=document.createElement("img");F.className="gp-rig-tail";let I=document.createElement("img");I.className="gp-rig-legl";let K=document.createElement("img");K.className="gp-rig-legr";let P=document.createElement("img");P.className="gp-rig-body",k.appendChild(F),k.appendChild(I),k.appendChild(K),k.appendChild(P);let V=wa({onHop:()=>{Q.play("CHIME"),ye({type:"interaction",kind:"props"}),qe("happy","\u50CF\u7D20\u5C0F\u4F19\u4F34\u548C\u5C0F\u4ED9\u4EBA\u638C\u4E5F\u5728\u8F93\u5165\u6846\u966A\u7740\u4E3B\u4EBA\u55B5\u2726",2400,"\u2726")}}),L=document.createElement("div");L.className="gp-stack",L.style.display="none";let s='<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 13V3.5M8 3.5L3.8 7.7M8 3.5L12.2 7.7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',h=document.createElement("div");h.className="gp-chat-pop",h.style.display="none",h.innerHTML='<div class="gp-chat-head"><span class="gp-chat-title"><span class="gp-chat-dot"></span><span class="gp-chat-name">\u539F\u7248\u732B\u5A18</span><span class="gp-chat-aff"></span></span><button type="button" class="gp-chat-close" title="\u6536\u8D77 (Esc)" aria-label="\u6536\u8D77">\xD7</button></div><div class="gp-chat-body">\u70B9\u6211\u804A\u804A\u8FD1\u51B5\uFF0C\u6216\u76F4\u63A5\u8F93\u5165 <code class="gp-cmd">/pat</code> <code class="gp-cmd">/loaf</code> <code class="gp-cmd">/sleep</code></div><form class="gp-chat-form"><input class="gp-chat-input" type="text" placeholder="\u8DDF Gemini \u5A18\u8BF4\u70B9\u5565..." /><button class="gp-chat-send" type="submit" title="\u53D1\u9001" aria-label="\u53D1\u9001">'+s+"</button></form>";let v=h.querySelector(".gp-chat-name"),Ne=h.querySelector(".gp-chat-aff"),x=h.querySelector(".gp-chat-body"),ue=h.querySelector(".gp-chat-input"),Ve=h.querySelector(".gp-chat-form"),we=h.querySelector(".gp-chat-send");for(let e of["mousedown","click","dblclick","contextmenu"])h.addEventListener(e,l=>{l.stopPropagation()});h.addEventListener("keydown",e=>{e.key==="Escape"&&!e.isComposing&&pe&&(e.preventDefault(),e.stopPropagation(),Ht(!1))}),ue?.addEventListener("input",at);let Ce=document.createElement("span");Ce.className="gp-fx",Ce.style.display="none";let H=document.createElement("div");H.className="gp-chips",H.style.display="none",w.appendChild(H);let je=!1,lt="",ct="",re=null;w.addEventListener("mouseenter",()=>{je=!0}),w.addEventListener("mouseleave",()=>{je=!1}),m.appendChild(G),m.appendChild(z),m.appendChild(k),m.appendChild(Ce),C.appendChild(d),C.appendChild(V),C.appendChild(m),c.appendChild(L),c.appendChild(h),c.appendChild(w),c.appendChild(C);let Z="",it="",Qe="",$e=new Map,Te=Ca(),u=o,Q=Ra({isEnabled:()=>u?.settings?.soundEnabled!==!1}),pe=!1,Oe="",Ge="",ee=!1,be="",te={lastLine:"",lastPose:""},ae=0,_e=null,Se=!1,U=54,_=0,N="",$="",Ue="",ot="",q=0,Me=null,le="",Je="",Ze=0,Pe=null,J=0,et=0,g=null,y=!1,he="",T=null,ce=null,B=[],ie=Date.now(),ze=0,st=600,i="",S=0,X=null,Fe=null,ve=null,He=null,Ot=null,zt=!1,Zt=0,Y=null,mt=null;w.addEventListener("mousedown",e=>{e.stopPropagation(),mt={x:e.clientX,y:e.clientY}}),w.addEventListener("click",e=>{if(e.stopPropagation(),!(Y.isDragging()||u?.main?.status==="waiting_approval")){if(mt&&Math.hypot(e.clientX-mt.x,e.clientY-mt.y)>=5){mt=null;return}mt=null,Ht(!pe)}}),h.addEventListener("mousedown",e=>e.stopPropagation()),h.addEventListener("click",e=>e.stopPropagation()),h.querySelector(".gp-chat-close")?.addEventListener("click",e=>{e.stopPropagation(),Ht(!1)}),Ve?.addEventListener("submit",e=>{e.preventDefault(),e.stopPropagation();let l=String(ue?.value||"").trim();!l||ee||(Q.unlock(),ee=!0,be="",J!==0&&(ve&&(clearInterval(ve),ve=null),Fe&&(clearTimeout(Fe),Fe=null),J=0,c.style.transition="",c.style.transform=""),Pe&&(clearTimeout(Pe),Pe=null),le="",Je="",Ze=0,we&&(we.disabled=!0),x&&(x.innerHTML='<div class="gp-chat-q">\u6211: '+oe(l)+'</div><div class="gp-chat-a" data-gp-stream="1">\u2026</div>',x.scrollTop=x.scrollHeight),ue&&(ue.value=""),at(),O(!0),ye({type:"chatSend",sessionId:Oe||void 0,message:l}))}),Y=Sa({dock:c,mainEl:m,mainImgEl:z,shadowEl:G,rigEl:k,rigTailEl:F,rigLegLEl:I,rigLegREl:K,rigBodyEl:P,toastEl:w,toastTxtEl:M,fxEl:Ce,sprites:n,getState:()=>u,isAlive:a,getCustomRight:()=>U,setCustomRight:e=>{U=e},getCustomLift:()=>_,setCustomLift:e=>{_=e},getManualPose:()=>N,setManualPose:e=>{N=e},getFlipLeft:()=>y,setFlipLeft:e=>{y=e},setWalkingDir:e=>{J=e},getCurrentAnchor:()=>T,setLastActivityAt:e=>{ie=e},getLastMainFile:()=>Z,setLastMainFile:e=>{Z=e},getQuotaInfo:()=>He,render:e=>O(e),setTempReaction:qe,triggerHeadpat:za,onSound:e=>Q.play(e),onInteraction:(e,l)=>ye({type:"interaction",kind:e,detail:l}),onAmbientPoke:e=>ye({type:"ambientPoke",kind:e}),isAiActive:()=>St(),onLandBounce:e=>{Q.play("BOING"),g&&(clearTimeout(g),g=null),et=Date.now()+e,O(!0),g=setTimeout(()=>{g=null,et=0,a()&&O(!0)},e+20)}});let At=Ta({findAnchor:ua,isConnected:()=>c.isConnected,mountToAnchor:Fa,debounceMs:120}),gt=null;gt=Ea({getState:()=>u,sendCmd:ye,getQuotaThreshold:ta,getQuotaInfo:()=>He,reEvaluateQuota:()=>{zt=!1,Ot&&jt(Ot)},getManualPose:()=>N,setManualPose:e=>{N=e,_=0},resetPetPosition:()=>{U=54,_=0,N="",$="",q=0},render:e=>O(e)});let ja=setInterval(()=>{if(!a()){De();return}if((u?.settings||{}).displayMode==="desktop"||Y.isDragging()||St()||pe||ae>Date.now()||Date.now()<q||N)return;((u?.main?.status||"idle")==="idle"||J!==0)&&(ze++,O(!1))},850),Et=null;aa();let Tt=null,ia=new MutationObserver(()=>{if(!a()){De();return}c.isConnected||At.scheduleProbe("dom_mutation"),!Tt&&(Tt=setTimeout(()=>{if(Tt=null,!a()){De();return}ea(),!c.isConnected&&At.probe("dom_mutation")&&O(!0),!Y.isDragging()&&kt()&&gt.ensureSettingsMounted()},120))});ia.observe(document.body,{childList:!0,subtree:!0});async function Gt(){let e=await ba();e&&jt(e)}let Ga=setInterval(()=>{if(!a()){De();return}Gt()},15e3);setTimeout(()=>{if(!a()){De();return}Gt()},1500);let Ua=setInterval(bt,2500);window.addEventListener("focus",bt),window.addEventListener("blur",bt),setTimeout(bt,600);let sa=!1,na=0,oa=0;return window.__geminiComposerPet={version:Nt,setState(e){if(!a()){De();return}if(Y.isDragging()){u=e;return}u=e;let l=Date.now();e?.visionResult?.ts&&e.visionResult.ts!==na?(na=e.visionResult.ts,qe("vision",e.visionResult.text,8e3,"\u{1F440}")):e?.energy?.breakDue&&l-oa>6e5?(oa=l,qe("pomodoro","\u4E3B\u4EBA\u5DF2\u7ECF\u8FDE\u7EED\u4E13\u6CE8 "+e.energy.workMinutes+" \u5206\u949F\u5566\uFF0C\u8D77\u8EAB\u559D\u53E3\u6C34\u4F38\u4E2A\u61D2\u8170\u55B5\u{1F4A7}",7500,"\u{1F4A7}")):O(!1),kt()&&gt.ensureSettingsMounted()},setPose(e){return N=e||"",_=0,O(!0),N},playAction(e){return e==="drink"?qe("drink","\u5428\u5428\u5428\uFF5E\u8865\u6EE1\u80FD\u91CF\u7EE7\u7EED\u5E72\u6D3B\uFF01",3200,"\u{1F4A7}"):e==="stretch"?qe("stretch","\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726"):e==="dizzy"?qe("dizzy","\u55B5\u545C\u545C\u2026\u6655\u5934\u8F6C\u5411\u4E86 >_<",3600,"\u{1F4AB}"):e==="loaf"?(N="loaf",_=0,$="",q=0,O(!0)):e==="stand"&&(U=54,N="",_=0,$="",q=0,Y.setShakeScore(0),c.style.transform="",c.style.transition="",O(!0)),!0},mountSettings(){return gt.ensureSettingsMounted()},checkQuota(e){return e?jt(e):Gt().then(()=>He)},onChatEvent(e){if(!(!a()||!e||typeof e!="object")){if(e.type==="start"){!Oe&&e.sessionId&&(Oe=e.sessionId),e.requestId&&(Ge=e.requestId);return}if(!(e.sessionId&&Oe&&e.sessionId!==Oe)&&!(e.requestId&&Ge&&e.requestId!==Ge)){if(e.type==="mood"&&e.mood)Pt(e.mood,be||"\u2026",6500),Q.play(e.mood==="redhot"||e.mood==="puffed"?"ANGRY":"CHIME");else if(e.type==="delta"&&e.text){if(be+=e.text,x){let l=x.querySelector('[data-gp-stream="1"]');l?l.textContent=be:x.textContent=be,x.scrollTop=x.scrollHeight}}else if(e.type==="done"){ee=!1,we&&(we.disabled=!1);let l=String(e.text||be||"").trim();if(x&&l){let j=x.querySelector('[data-gp-stream="1"]');j?j.textContent=l:x.textContent=l,x.scrollTop=x.scrollHeight}e.mood&&l?Pt(e.mood,l,5600):O(!0),Q.play("SPARKLE")}else if(e.type==="error"){if(ee=!1,we&&(we.disabled=!1),x){let l=x.querySelector('[data-gp-stream="1"]');l?l.textContent="\u521A\u521A\u8D70\u795E\u4E86\u4E00\u4E0B\uFF0C\u518D\u8BF4\u4E00\u904D\u597D\u4E0D\u597D\u55B5~":x.textContent="\u521A\u521A\u8D70\u795E\u4E86\u4E00\u4E0B\uFF0C\u518D\u8BF4\u4E00\u904D\u597D\u4E0D\u597D\u55B5~",x.scrollTop=x.scrollHeight}Pt("","",0)}}}},getTelemetry(){return $t()},tryClickApproval(e,l="approval"){return xa(e,l)},getDebugState(){return{version:Nt,spriteCount:Object.keys(n).length,dockCount:document.querySelectorAll("#ag-gemini-pet-dock").length,customRightPx:U,customLiftPx:_,manualPose:N,tempMood:$,shakeScore:Y.getShakeScore(),dragging:Y.isDragging(),quotaInfo:He,sentinel:At.getSnapshot()}},destroy:De},O(!0),kt()&&gt.ensureSettingsMounted(),"mounted"}catch(r){return"err:"+String(r&&r.stack?r.stack:r)}}if(typeof window<"u"&&window.__GP_BOOT_STATE__){let t=ni(window.__GP_BOOT_SPRITES__,window.__GP_BOOT_STATE__);window.__GP_BOOT_RESULT__=t}})();
