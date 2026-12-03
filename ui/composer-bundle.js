(()=>{var Lt="ag-gemini-pet-composer-css",ia=`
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
`;var ut="ag-gemini-pet-settings-sec",za=new Set(["Appearance","\u5916\u89C2","\u5916\u89C0","\u5916\u89B3","General","\u901A\u7528","\u4E00\u822C"]);function na(){let a=Array.from(document.querySelectorAll('[data-testid="agent-input-box"] .surface-composer-card')).filter(s=>!s.closest('[data-testid="subagent-tab-conversation"]')),n=a.find(s=>s.offsetWidth>0&&s.offsetHeight>0);if(n||a[0])return n||a[0];let l=Array.from(document.querySelectorAll('[data-testid="agent-input-box"]')).filter(s=>!s.closest('[data-testid="subagent-tab-conversation"]'));return l.find(s=>s.offsetWidth>0&&s.offsetHeight>0)||l[0]||null}function oa(a){return a?a.closest('[data-testid="agent-input-box"]')||a:null}function kt(){return!!document.querySelector('[role="dialog"]')}function ra(){let a=null;for(let s of document.querySelectorAll('[role="dialog"] h2'))if(za.has((s.textContent||"").trim())&&(a=s.closest("div.p-6")||s.parentElement?.parentElement,a))break;if(!a)return null;let n=Array.from(a.querySelectorAll("div.space-y-2")).filter(s=>!s.id.startsWith("ag-cs-")&&s.id!==ut&&!s.parentElement?.closest("div.space-y-2")),l=n[n.length-1];return{panel:a,mountParent:l?.parentElement||a}}async function pa(){try{let a=null;return typeof window.agPulseHost?.getMetrics=="function"&&(a=await window.agPulseHost.getMetrics({force:!1}).catch(()=>null)),!a&&typeof window.__agPrismMetricsBridge?.getMetrics=="function"&&(a=await window.__agPrismMetricsBridge.getMetrics({force:!1}).catch(()=>null)),a}catch{return null}}var Da=/^(Allow|Allow Once|Always Allow|Approve|Accept|Accept all|Proceed|Run|Run command|Confirm|允许|仅此次允许|始终允许|同意|批准|继续执行|运行|执行|确定|确认)(\s.*)?$/i,sa=/^(Always Allow|始终允许)(\s.*)?$/i,Fa=/^(Reject|Deny|Decline|Cancel|Skip|拒绝|取消|跳过)(\s.*)?$/i,Na=/^Cancel\s*\(Ctrl/i,Oa=/^(Proceed|Proceed with plan|Approve plan|Accept plan|批准方案|同意方案|确认执行|继续执行)$/i;function nt(a){return(a?.textContent||a?.getAttribute?.("aria-label")||a?.getAttribute?.("title")||"").replace(/\s+/g," ").trim()}function la(a){if(!a||a.disabled||a.getAttribute?.("aria-disabled")==="true"||a.closest("#ag-gemini-pet-dock")||a.closest('[role="dialog"]')||a.closest(".agy-aux-tab")||a.closest('[data-testid="background-task-row"]'))return!1;let n=a.getBoundingClientRect();return n.width>8&&n.height>8}function ca(){try{let a=Array.from(document.querySelectorAll('button, [role="button"]')).filter(la),n=a.filter(h=>Da.test(nt(h))),l=a.filter(h=>{let b=nt(h);return Fa.test(b)&&!Na.test(b)}),s=new Map;for(let h of n){let b=h.parentElement,m=b?.parentElement,v=m&&m!==document.body&&m!==document.documentElement?m:null,F=(b?l.find(z=>b.contains(z)):null)||(v?l.find(z=>v.contains(z)):null);if(!F)continue;let U=s.get(F);(!U||sa.test(nt(U.allowBtn))&&!sa.test(nt(h)))&&s.set(F,{allowBtn:h,rejectBtn:F})}let r=Array.from(s.values());if(r.length===1)return{found:!0,unique:!0,allowBtn:r[0].allowBtn,rejectBtn:r[0].rejectBtn,allowLabel:nt(r[0].allowBtn).slice(0,24),rejectLabel:nt(r[0].rejectBtn).slice(0,24)};if(r.length>1)return{found:!0,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}catch{}return{found:!1,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}function da(){try{let n=Array.from(document.querySelectorAll('button, [role="button"]')).filter(la).filter(l=>Oa.test(nt(l)));if(n.length===1)return{found:!0,unique:!0,proceedBtn:n[0],proceedLabel:nt(n[0]).slice(0,24)};if(n.length>1)return{found:!0,unique:!1,proceedBtn:null,proceedLabel:""}}catch{}return{found:!1,unique:!1,proceedBtn:null,proceedLabel:""}}function ga(a,n="approval"){let l=ca(),s=null,r="not_found";if(l.found&&l.unique?s=a==="reject"?l.rejectBtn:l.allowBtn:l.found&&(r="not_unique"),!s&&n==="plan_review"&&a!=="reject"){let h=da();h.found&&h.unique?s=h.proceedBtn:h.found&&(r="not_unique")}if(!s)return{clicked:!1,reason:r};if(s.disabled||s.getAttribute?.("aria-disabled")==="true")return{clicked:!1,reason:"disabled"};try{try{s.focus?.({preventScroll:!0})}catch{}return s.click(),{clicked:!0,label:nt(s).slice(0,24)}}catch{return{clicked:!1,reason:"click_error"}}}function jt(){let a=ca(),n=da(),l=0;try{let s=document.querySelectorAll('[data-testid*="approval" i], [aria-label*="Waiting" i], [aria-label*="Approval" i]');for(let r of s)!r.closest("#ag-gemini-pet-dock")&&r.offsetWidth>0&&r.offsetHeight>0&&(l+=1)}catch{}return{hasFocus:typeof document.hasFocus=="function"?document.hasFocus():!0,title:document.title||"",visibleApproval:{found:a.found,unique:a.unique,allowLabel:a.allowLabel,rejectLabel:a.rejectLabel},visiblePlan:{found:n.found,unique:n.unique,proceedLabel:n.proceedLabel},sidebarPendingCount:l}}function ua({onHop:a}){let n=document.createElement("div");return n.className="gp-props",n.title="\u50CF\u7D20\u5C0F\u4F19\u4F34 & \u5C0F\u4ED9\u4EBA\u638C\u76C6\u683D \xB7 \u70B9\u4E00\u70B9\u4E00\u8D77\u8E66\u54D2\u55B5",n.innerHTML='<svg class="gp-pix-buddy" viewBox="0 0 18 14" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="11" height="8" fill="#d97757" /><rect x="1" y="6" width="2" height="1" fill="#d97757" /><rect x="2" y="7" width="1" height="1" fill="#d97757" /><rect x="1" y="8" width="2" height="1" fill="#d97757" /><rect x="14" y="7" width="3" height="2" fill="#d97757" /><rect x="6" y="4" width="1" height="3" fill="#18181b" /><rect x="10" y="4" width="1" height="3" fill="#18181b" /><rect x="4" y="10" width="1" height="4" fill="#d97757" /><rect x="6" y="10" width="1" height="4" fill="#d97757" /><rect x="10" y="10" width="1" height="4" fill="#d97757" /><rect x="12" y="10" width="1" height="4" fill="#d97757" /></svg><div class="gp-pix-catwrap"><svg class="gp-pix-cat" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="1" width="1" height="2" fill="#9b7ede" /><rect x="3" y="2" width="1" height="1" fill="#9b7ede" /><rect x="11" y="1" width="1" height="2" fill="#9b7ede" /><rect x="10" y="2" width="1" height="1" fill="#9b7ede" /><rect x="2" y="3" width="10" height="8" fill="#9b7ede" /><rect x="4" y="5" width="1" height="3" fill="#18181b" /><rect x="9" y="5" width="1" height="3" fill="#18181b" /><rect x="12" y="9" width="2" height="1" fill="#8b5cf6" /><rect x="13" y="4" width="1" height="5" fill="#8b5cf6" /><rect x="3" y="11" width="1" height="4" fill="#9b7ede" /><rect x="5" y="11" width="1" height="4" fill="#9b7ede" /><rect x="8" y="11" width="1" height="4" fill="#9b7ede" /><rect x="10" y="11" width="1" height="4" fill="#9b7ede" /></svg><svg class="gp-pix-cactus" viewBox="0 0 10 12" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="2" height="6" fill="#4ade80" /><rect x="5" y="3" width="1" height="5" fill="#86efac" /><rect x="1" y="4" width="1" height="3" fill="#4ade80" /><rect x="2" y="6" width="1" height="1" fill="#4ade80" /><rect x="7" y="5" width="1" height="2" fill="#22c55e" /><rect x="6" y="6" width="1" height="1" fill="#22c55e" /><rect x="1" y="8" width="8" height="1" fill="#a16207" /><rect x="2" y="9" width="6" height="2" fill="#854d0e" /><rect x="3" y="11" width="4" height="1" fill="#713f12" /></svg></div>',n.addEventListener("click",l=>{l.stopPropagation(),n.classList.remove("gp-props-hop"),n.offsetWidth,n.classList.add("gp-props-hop"),setTimeout(()=>n.classList.remove("gp-props-hop"),520),typeof a=="function"&&a()}),n}var fa=["\u55B5\uFF01\uFF1F\u5E72\u561B\u7A81\u7136\u6233\u6211\u5440\uFF5E","\uFF08\u8033\u6735\u6296\u4E86\u6296\uFF09\u5728\u5F85\u547D\u5462\u55B5\u2726","\u8981\u6478\u5934\u8BF7\u53CC\u51FB\uFF0C\u8981\u6362\u5730\u65B9\u5C31\u62CE\u8D77\u6211\u62D6\u8D70\u55B5\uFF5E","\u266A \u5C3E\u5DF4\u501F\u4F60\u634F\u4E00\u79D2\uFF0C\u4E0D\u8BB8\u62FD\u592A\u7528\u529B\uFF01","\u4E3B\u4EBA\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8BB0\u5F97\u591A\u559D\u6C34\u55B5\u{1F4A7}"];function ma({dock:a,mainEl:n,mainImgEl:l,shadowEl:s,rigEl:r,rigTailEl:h,rigLegLEl:b,rigLegREl:m,rigBodyEl:v,toastEl:F,toastTxtEl:U,fxEl:z,sprites:x,getState:ee,isAlive:le,getCustomRight:H,setCustomRight:tt,getCustomLift:Oe,setCustomLift:E,getManualPose:se,setManualPose:Ce,getFlipLeft:i,setFlipLeft:k,setWalkingDir:w,getCurrentAnchor:B,setLastActivityAt:at,getLastMainFile:ot,setLastMainFile:qe,getQuotaInfo:Ye,render:rt,setTempReaction:X,triggerHeadpat:ke,onLandBounce:pt,onSound:ge,onInteraction:$,onAmbientPoke:je,isAiActive:Ve}){let ue=!1,G=!1,Ie=0,ze=0,He=54,De=0,c=0,W=0,ne=0,Xe=0,Ge=0,R=0,V=0,oe=0,he="",Se=440,fe=0,C=null,P=null,N=0,O="";function ye(){let d=ee()?.settings?.skin;return d&&d!=="default"?d:"default"}function it(d){if(d==="default")return!!(x["rig-body.webp"]&&x["rig-leg-l.webp"]);let o="skins/"+d+"/";return!!(x[o+"rig-body.webp"]&&x[o+"rig-leg-l.webp"])}function S(d){let o=ye();if(o!=="default"){let te="skins/"+o+"/";return x[te+d]||x[te+"float.webp"]||x[te+"idle.webp"]||x[d]||x["idle.webp"]||""}return x[d]||x["idle.webp"]||""}function ve(d){let o=ye();!d&&o===O||(O=o,he="",h.src=S("rig-tail.webp"),b.src=S("rig-leg-l.webp"),m.src=S("rig-leg-r.webp"),v.src=S("rig-body.webp"))}ve(!0);function _e(d){if(oe>=9)return{key:"redhot",file:"redhot.webp",toast:"\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",fx:"\u{1F4A2}",useRig:!1};if(oe>=5)return{key:"dizzy",file:"dizzy.webp",toast:"\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",fx:"\u{1F4AB}",useRig:!1};if(d-ne<220)return{key:"surprised",file:"surprised.webp",toast:"\u55B5\uFF01\uFF1F\u7A81\u7136\u88AB\u4E3B\u4EBA\u62CE\u8D77\u6765\u4E86\uFF01",fx:"\u2757",useRig:!1};let o=(d-ne-220)%1050>560;return{key:o?"rig-squint":"rig-open",file:o?"rig-body-squint.webp":"rig-body.webp",toast:o?"\u545C\u54C7\u54C7\u5FEB\u653E\u624B\u561B\uFF1E\uFE4F\uFF1C\uFF08\u5C0F\u811A\u4E71\u8E6C\u4E2D\uFF09":"\u88AB\u4E3B\u4EBA\u63D0\u6E9C\u8D77\u6765\u5566\u55B5\uFF01\u5FEB\u653E\u6211\u56DE\u53BB\uFF5E\u{1F4A6}",fx:o?"\u{1F4A2}":"\u{1F4A6}",useRig:!0}}function Qe(){if(fe=0,!le()||!ue||!G)return;ve(!1),R+=(V-R)*.28,V*=.85,Math.abs(R)<.05&&Math.abs(V)<.05&&(R=0,V=0);let d=Date.now(),o=_e(d),te=ye(),xe=it(te),ae=o.useRig&&!xe?"float.webp":o.file;a.style.transform="translate3d("+c.toFixed(1)+"px,"+W.toFixed(1)+"px,0)",n.style.transform="rotate("+R.toFixed(1)+"deg) scale(1.04)",o.useRig&&xe?(l.style.display!=="none"&&(l.style.display="none"),r.style.display!==""&&(r.style.display=""),l.style.transform=""):(r.style.display!=="none"&&(r.style.display="none"),l.style.display!==""&&(l.style.display=""),l.style.transform=i()?"scaleX(-1)":"");let L=te+":"+o.key;if(L!==he){he=L;let t=S(ae);o.useRig&&xe&&t?v.src=t:t&&(qe(te+":"+ae),l.src=t),F.style.display="",F.setAttribute("data-mood",o.key==="redhot"||o.key==="dizzy"?"warn":o.useRig?"praise":"soft"),U.textContent=o.toast,o.fx?(z.style.display="",z.textContent=o.fx):z.style.display="none"}ue&&G&&(fe=requestAnimationFrame(Qe))}function Je(){!fe&&ue&&G&&(fe=requestAnimationFrame(Qe))}let Ae=d=>{d.button===0&&(d.preventDefault(),d.stopPropagation(),C&&(clearTimeout(C),C=null),a.style.transition="",a.style.transform="",ue=!0,G=!1,Ie=d.clientX,ze=d.clientY,c=0,W=0,Xe=d.clientX,Ge=0,R=0,V=0,oe=0,He=H(),De=Oe(),Se=Math.max(20,(B()?.clientWidth||520)-84),ne=Date.now(),at(ne),w(0))},K=d=>{if(!ue)return;let o=d.clientX-Ie,te=d.clientY-ze;if(!G&&Math.hypot(o,te)>5){G=!0,P&&(clearTimeout(P),P=null),a.classList.add("gp-no-trans"),he="",n.className="gp-main gp-dragged",s.style.display="none";try{ge?.("BOING")}catch{}try{$?.("drag")}catch{}}if(!G)return;let xe=Math.max(4,Math.min(Se,He-o)),ae=Math.max(-16,Math.min(260,De-te));c=He-xe,W=-(ae-De);let L=d.clientX-Xe;Xe=d.clientX,Math.abs(L)>7&&Math.abs(Ge)>7&&L>0!=Ge>0?oe=Math.min(14,oe+2):Math.abs(L)<2&&(oe=Math.max(0,oe-.15)),Math.abs(L)>2&&(Ge=L,k(L<-3)),V=Math.max(-18,Math.min(18,-L*.72)),Je()},We=d=>{if(!ue)return;fe&&(cancelAnimationFrame(fe),fe=0);let o=G||d&&typeof d.clientX=="number"&&Math.hypot(d.clientX-Ie,d.clientY-ze)>=5,te=Math.max(20,(B()?.clientWidth||520)-84),xe=Math.max(4,Math.min(te,He-c)),ae=Math.max(-16,Math.min(260,De-W));if(ue=!1,G=!1,he="",R=0,V=0,!o){a.classList.remove("gp-no-trans"),P&&clearTimeout(P),P=setTimeout(()=>{if(P=null,typeof Ve=="function"&&Ve())return;let L=ee();if(L?.chatOnline&&L?.settings?.ambientAiEnabled!==!1&&typeof je=="function"){X("thinking","\u55EF\uFF1F\u4E3B\u4EBA\u627E\u6211\u5440\u2026",6500,"\u{1F4AD}");try{ge?.("CHIME")}catch{}try{$?.("poke")}catch{}try{je("poke")}catch{}return}let t=Ye(),f=N%5;if(N++,f===0)X("drink","\u5428\u5428\u5428\uFF5E\u51B0\u5976\u8336\u5145\u80FD\u55B5\u{1F4A7}",3200,"\u{1F4A7}");else if(f===1)X("stretch","\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726");else if(f===2&&(t||L?.main?.turnTokenReport)){let Y=L?.main?.turnTokenReport?L.main.turnTokenReport+(t?" | "+t.summaryText:""):"\u{1F50B} "+t.summaryText;X(t?.isLow?"tired":"happy",Y,4e3,"\u{1F4CA}")}else if(f===3)X("puffed","\u54FC\uFF01\u522B\u8001\u6233\u4EBA\u5BB6\u8138\u988A\u561B\u8981\u9F13\u5305\u4E86\u55B5(\uFF61\u2022\u02C7\u2038\u02C7\u2022\uFF61)",2800,"\u{1F4A2}");else{let Y=fa[Math.floor(Math.random()*fa.length)];X("surprised",Y,2400,"\u2726")}try{ge?.("CHIME")}catch{}try{$?.("poke")}catch{}},230);return}if(tt(xe),E(0),c=0,W=0,oe>=8){try{ge?.("ANGRY")}catch{}try{$?.("shake_redhot")}catch{}X("redhot","\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u5FEB\u53CC\u51FB\u6478\u5934\u624D\u6D88\u6C14\u55B5\uFF01\uFF01",6e3,"\u{1F4A2}")}else if(oe>=5){try{ge?.("ANGRY")}catch{}try{$?.("shake_dizzy")}catch{}X("dizzy","\u6655\u4E4E\u4E4E\u7684\u2026\u53CC\u51FB\u6478\u5934\u5E2E\u6211\u9192\u9192\u795E\u55B5 >_<",4800,"\u{1F4AB}")}else rt(!0);if(ae!==0){let L=Math.round(Math.min(440,Math.max(170,140+Math.abs(ae)*1.3)));a.classList.add("gp-no-trans"),a.style.transform="translate3d(0px,"+(-ae).toFixed(1)+"px,0)",a.offsetHeight,a.classList.remove("gp-no-trans"),a.style.transition="transform "+L+"ms cubic-bezier(0.32, 0, 0.84, 0.48)",a.style.transform="translate3d(0px,0px,0)",C&&clearTimeout(C),C=setTimeout(()=>{C=null,a.style.transition="",a.style.transform="",pt(420)},L)}else a.classList.remove("gp-no-trans"),a.style.transform="",pt(380)};return n.addEventListener("mousedown",Ae),n.addEventListener("contextmenu",d=>{d.preventDefault(),d.stopPropagation();let o=se()==="loaf"?"":"loaf";Ce(o),E(0),at(Date.now());try{$?.(o==="loaf"?"loaf":"stand")}catch{}X(o==="loaf"?"loaf":"happy",o==="loaf"?"\u8DB4\u5728\u8F93\u5165\u6846\u8FB9\u4E0A\u6B47\u4F1A\u513F\u55B5\uFF5E":"\u7AD9\u8D77\u6765\u4F38\u5C55\u4E00\u4E0B\u55B5\u2726",1800,"\u2726")}),n.addEventListener("dblclick",d=>{d.stopPropagation(),P&&(clearTimeout(P),P=null),!(ue||G)&&ke()}),window.addEventListener("mousemove",K),window.addEventListener("mouseup",We),window.addEventListener("blur",We),{getActiveSkin:ye,resolveSprite:S,syncRigSkin:ve,isDragging:()=>ue,isDragMoved:()=>G,getDragTiltDeg:()=>R,getShakeScore:()=>oe,setShakeScore:d=>{oe=d},cleanup(){try{fe&&cancelAnimationFrame(fe),fe=0}catch{}try{P&&clearTimeout(P)}catch{}try{C&&clearTimeout(C)}catch{}try{window.removeEventListener("mousemove",K)}catch{}try{window.removeEventListener("mouseup",We)}catch{}try{window.removeEventListener("blur",We)}catch{}}}}var ba={default:{accent:"#8FA2FF",soft:"rgba(143, 162, 255, 0.18)",fg:"#0f172a"},sakura:{accent:"#FF9EBB",soft:"rgba(255, 158, 187, 0.20)",fg:"#1f1020"},cyber:{accent:"#5EEAD4",soft:"rgba(94, 234, 212, 0.18)",fg:"#06201e"},moonlight:{accent:"#E8C987",soft:"rgba(232, 201, 135, 0.20)",fg:"#1e1608"}};function pe(a){return String(a||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ha(a){return ba[a]||ba.default}function Ya(a){try{let n=[a,a?.parentElement,document.body,document.documentElement];for(let l of n){if(!l)continue;let s=getComputedStyle(l).backgroundColor,r=s&&s.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([0-9.]+))?\)/i);if(!r||(r[4]===void 0?1:Number(r[4]))<.2)continue;return .299*Number(r[1])+.587*Number(r[2])+.114*Number(r[3])>145}}catch{}return!1}function Te(a,n,l){return'<button type="button" class="gps-toggle" role="switch" aria-checked="'+(n?"true":"false")+'" aria-label="'+pe(l)+'" '+a+'="1"></button>'}function ya({getState:a,sendCmd:n,getQuotaThreshold:l,getQuotaInfo:s,reEvaluateQuota:r,getManualPose:h,setManualPose:b,resetPetPosition:m,render:v}){let F="",U=!1,z="",x=null,ee=new Map;function le(E,se,Ce){let i=Ya(se);E.setAttribute("data-gps-theme",i?"light":"dark");let k=ha(Ce);E.style.setProperty("--pet-accent",k.accent),E.style.setProperty("--pet-accent-soft",k.soft),E.style.setProperty("--pet-accent-fg",k.fg)}function H(E,se){z=se;let Ce=E.querySelector('[data-gps-saved="'+se+'"]');Ce&&Ce.classList.add("show"),x&&clearTimeout(x),x=setTimeout(()=>{z="";let i=document.getElementById(ut)?.querySelector('[data-gps-saved="'+se+'"]');i&&i.classList.remove("show")},1200)}function tt(E,se,Ce){E&&E.addEventListener("click",i=>{if(i.stopPropagation(),E.dataset.armed==="1"){E.dataset.armed="";let w=ee.get(E);w&&clearTimeout(w),ee.delete(E),E.textContent=se,Ce();return}E.dataset.armed="1",E.textContent="\u518D\u70B9\u786E\u8BA4";let k=setTimeout(()=>{E.dataset.armed="",E.textContent=se,ee.delete(E)},2600);ee.set(E,k)})}function Oe(){let E=ra();if(!E)return!1;let{panel:se,mountParent:Ce}=E,i=document.getElementById(ut);if(i&&!se.contains(i)){try{i.remove()}catch{}i=null}i||(i=document.createElement("div"),i.id=ut,i.className="space-y-2",i.setAttribute("data-ag-no-i18n",""),i.setAttribute("data-ag-owned","1"),i.setAttribute("data-prism-ignore","1"),Ce.appendChild(i),F="");let k=a(),w=k?.settings||{},B=w.skin||"default";le(i,se,B);let at=document.activeElement;if(at&&i.contains(at)&&/^(INPUT|TEXTAREA|SELECT)$/i.test(at.tagName))return!0;let ot=k?.stats||{},qe=k?.energy||{},Ye=k?.memory||{},rt=Array.isArray(Ye.facts)?Ye.facts:[],X=k?.affinity||{},ke=w.chatProvider||{},pt=Array.isArray(k?.tonePresets)&&k.tonePresets.length?k.tonePresets:[{id:"catgirl",label:"\u539F\u7248\u732B\u5A18"},{id:"roast_dev",label:"\u6BD2\u820C\u5F00\u53D1\u642D\u5B50"},{id:"gentle_senpai",label:"\u6E29\u67D4\u5B66\u59D0"},{id:"tsundere",label:"\u50B2\u5A07\u732B\u5A18"},{id:"genki",label:"\u5143\u6C14\u5C11\u5973"},{id:"concise",label:"\u7B80\u6D01\u52A9\u624B"}],ge=w.tonePreset||"catgirl",$=w.customPrompt||"",je=w.bubbleActivity||"normal",Ve=w.soundEnabled!==!1,ue=w.crossSessionAlert!==!1,G=w.bgPlanAlert||"approval_and_plan",Ie=w.alertSound!==!1,ze=Number(w.approvalRemindSec??120),He=w.ambientAiEnabled!==!1,De=w.ambientCooldown||"normal",c=Number(w.ambientDailyCap??80),W=w.sceneAwareness!==!1,ne=w.subagentDialogue!==!1,Xe=k?.ambientStats||{},Ge=Number(Xe.todayCalls||0),R=ke.protocol==="openai"?"openai":"gemini",V=l(),oe=w.tokenReport!==!1,he=w.compactNotify!==!1,Se=w.desktopAttach!==!1,fe=w.typingSync!==!1,C=Number(w.pomodoroMin??45),P=w.pixelProps===!0,N=!!w.staticFocusMode,O=s(),ye=w.displayMode||"both",it=w.praiseMode!==!1,S=w.quotaAlert!==!1,ve=Number(k?.totalPendingCount||0),_e=Array.isArray(k?.availableSkins)&&k.availableSkins.length?k.availableSkins:[{id:"default",name:"\u661F\u5149\u539F\u7248"},{id:"sakura",name:"\u6A31\u82B1\u7C89\u604B"},{id:"cyber",name:"\u8D5B\u535A\u51B0\u84DD"},{id:"moonlight",name:"\u6708\u5149\u94F6\u767D"}],Qe=JSON.stringify({dm:ye,pm:it,qa:S,tr:oe,at:Se,ts:fe,pmo:C,sk:B,skins:_e.map(t=>t.id+":"+t.name),pp:P,qth:V,qt:O?.summaryText||"",dr:!!w.desktopRunning,mp:h()||"",td:ot.turnsDone||0,wm:qe.workMinutes||0,hp:ot.headpats||0,tp:ge,cp:$,ba:je,snd:Ve,pr:R,bu:ke.baseUrl||"",md:ke.model||"",ak:!!ke.apiKeyConfigured,af:X.label||"",fc:rt.map(t=>t.id+":"+t.text),co:!!k?.chatOnline,cs:ue,bp:G,as:Ie,rs:ze,am:He,ac:De,ap:c,atd:Ge,sc:W,sd:ne,pc:ve});if(Qe===F&&i.childElementCount>0)return!0;F=Qe;let Je=_e.map(t=>{let f=ha(t.id).accent;return'<button type="button" class="gps-skin-card '+(B===t.id?"active":"")+'" data-gps-skin="'+pe(t.id)+'" title="'+pe(t.description||t.name)+'"><span class="gps-skin-swatch" style="background:'+pe(f)+'"></span><span>'+pe(t.name||t.id)+"</span></button>"}).join(""),Ae=pt.map(t=>'<button type="button" class="gps-btn '+(t.id===ge?"active":"")+'" data-gps-tone-btn="'+pe(t.id)+'" title="'+pe(t.desc||t.label)+'">'+pe(t.label)+"</button>").join(""),K=rt.length?rt.map(t=>'<span class="gps-fact-chip">'+pe(t.text||t)+'<button type="button" class="gps-fact-del" data-gps-del-fact="'+pe(t.id||"")+'" title="\u5FD8\u6389\u8FD9\u6761\u8BB0\u5FC6">\xD7</button></span>').join(""):'<span class="gps-desc">\u6682\u65E0\u957F\u671F\u8BB0\u5FC6\uFF0C\u804A\u5929\u6216\u65E5\u5E38\u966A\u4F34\u4E2D\u4F1A\u81EA\u52A8\u8BB0\u4F4F\u4E2A\u4EBA\u4E60\u60EF</span>',We=ye==="both"?"\u53CC\u5F00\u8FD0\u884C":ye==="desktop"?"\u4EC5\u684C\u9762":"\u4EC5\u5185\u7F6E",d=w.desktopRunning?"\u684C\u9762\u5728\u7EBF":We;i.innerHTML='<div class="gps-banner"><div class="gps-banner-title"><span class="gps-dot"></span><span>Gemini \u5A18\u684C\u5BA0</span></div><div class="gps-meta">\u4ECA\u65E5 '+(ot.turnsDone||0)+" \u8F6E \xB7 \u4E13\u6CE8 "+(qe.workMinutes||0)+"m \xB7 \u6478\u5934 "+(ot.headpats||0)+(X.label?" \xB7 "+pe(X.label):"")+(O?" \xB7 "+pe(O.summaryText):"")+'</div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u5916\u89C2\u4E0E\u4F34\u4FA3\u5F62\u8C61</span></div><div class="gps-card-right"><span class="gps-saved '+(z==="appearance"?"show":"")+'" data-gps-saved="appearance">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill is-accent">'+pe(d)+'</span></div></div><div class="gps-row"><div class="gps-col"><div><div class="gps-label">\u89D2\u8272\u6362\u88C5\u76AE\u80A4</div><div class="gps-desc">\u5207\u6362\u76AE\u80A4\u5B9E\u65F6\u540C\u6B65\u4E3B\u9898\u70B9\u7F00\u8272\uFF0C\u652F\u6301\u70ED\u63D2\u62D4 skins \u76EE\u5F55</div></div><div class="gps-skin-grid">'+Je+'</div></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u663E\u793A\u6A21\u5F0F</div><div class="gps-desc">\u9009\u62E9\u8F93\u5165\u6846\u8FB9\u6CBF\u5185\u7F6E\u3001Windows \u684C\u9762\u60AC\u6D6E\u5BA0\u6216\u53CC\u5F00</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(ye==="in_app"?"active":"")+'" data-gps-mode="in_app">\u4EC5\u5185\u7F6E</button><button type="button" class="gps-btn '+(ye==="desktop"?"active":"")+'" data-gps-mode="desktop">\u4EC5\u684C\u9762</button><button type="button" class="gps-btn '+(ye==="both"?"active":"")+'" data-gps-mode="both">\u53CC\u5F00</button></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u8F93\u5165\u6846\u5C0F\u5BA0\u59FF\u6001</div><div class="gps-desc">\u652F\u6301\u6309\u4F4F\u62D6\u62FD\u3001\u53F3\u952E\u5207\u6362\u8DB4\u7740\u4E0E\u53CC\u51FB\u6478\u5934</div></div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(h()===""?"active":"")+'" data-gps-pose="stand">\u7AD9\u7ACB</button><button type="button" class="gps-btn '+(h()==="loaf"?"active":"")+'" data-gps-pose="loaf">\u6258\u816E\u8DB4\u7740</button></div><button type="button" class="gps-ghost-btn" data-gps-reset="1">\u5F52\u4F4D</button></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u4E13\u6CE8\u9759\u6001\u6A21\u5F0F</div><div class="gps-desc">\u4E00\u952E\u6682\u505C\u968F\u673A\u5C0F\u52A8\u4F5C\u5192\u6CE1\u4E0E\u81EA\u4E3B\u6563\u6B65\u5DE1\u903B\uFF0C\u4EC5\u4FDD\u7559\u771F\u5B9E AI \u4E0E\u5BA1\u6279\u63D0\u9192</div></div>'+Te("data-gps-static-toggle",N,"\u4E13\u6CE8\u9759\u6001\u6A21\u5F0F")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u50CF\u7D20\u5C0F\u4F19\u4F34\u6302\u4EF6</div><div class="gps-desc">\u5728\u8F93\u5165\u6846\u4E0A\u6CBF\u663E\u793A\u50CF\u7D20\u5C0F\u732B\u3001\u6A59\u8272\u5C0F\u602A\u4E0E\u4ED9\u4EBA\u638C\u5C0F\u76C6\u683D</div></div>'+Te("data-gps-props-toggle",P,"\u50CF\u7D20\u5C0F\u4F19\u4F34\u6302\u4EF6")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u684C\u9762\u78C1\u5438\u4E0E\u6572\u7801\u540C\u6B65</div><div class="gps-desc">\u684C\u9762\u5BA0\u81EA\u52A8\u8D34\u5408\u6D3B\u8DC3\u7A97\u53E3\u4E0A\u6CBF\u5E76\u968F\u6253\u5B57\u8282\u594F\u6446\u52A8</div></div><div class="gps-toggle-pair"><span class="gps-toggle-item"><span>\u78C1\u5438</span>'+Te("data-gps-attach-toggle",Se,"\u684C\u9762\u7A97\u53E3\u78C1\u5438")+'</span><span class="gps-toggle-item"><span>\u6572\u7801</span>'+Te("data-gps-typing-toggle",fe,"\u6572\u7801\u8282\u594F\u540C\u6B65")+'</span></div></div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u96F6\u8F93\u5165\u4F34\u968F\u5F0F AI \u4E0E\u4EBA\u8BBE</span></div><div class="gps-card-right"><span class="gps-saved '+(z==="ai"?"show":"")+'" data-gps-saved="ai">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill '+(k?.chatOnline?"is-accent":"")+'">'+(k?.chatOnline?"\u5DF2\u5C31\u7EEA \xB7 "+Ge+"/"+(c===0?"\u221E":c):"\u79BB\u7EBF\u6A21\u5F0F")+'</span></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u96F6\u8F93\u5165\u4F34\u968F\u5F0F\u771F AI</div><div class="gps-desc">\u70B9\u51FB\u684C\u5BA0\u3001\u62A5\u9519\u8FDE\u51FB\u6216\u957F\u4EFB\u52A1\u6536\u5DE5\u65F6\u4E3B\u52A8\u81EA\u7136\u642D\u8BDD\uFF0C\u9644\u4E00\u952E\u63A5\u832C\u80F6\u56CA</div></div>'+Te("data-gps-amb-toggle",He,"\u96F6\u8F93\u5165\u4F34\u968F\u5F0F\u771F AI")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u6C14\u6CE1\u6D3B\u8DC3\u5EA6</div><div class="gps-desc">\u63A7\u5236\u65E5\u5E38\u96F6\u6D88\u8017\u672C\u5730\u5192\u6CE1\u95F2\u804A\u9891\u7387</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(je==="quiet"?"active":"")+'" data-gps-activity="quiet">\u5B89\u9759</button><button type="button" class="gps-btn '+(je==="normal"?"active":"")+'" data-gps-activity="normal">\u9002\u4E2D</button><button type="button" class="gps-btn '+(je==="lively"?"active":"")+'" data-gps-activity="lively">\u6D3B\u6CFC</button></div></div><div class="gps-row"><div class="gps-col"><div><div class="gps-label">\u4EBA\u8BBE\u8BED\u6C14\u9884\u8BBE</div><div class="gps-desc">\u5207\u6362\u5BF9\u8BDD\u4E0E\u4F34\u968F\u65C1\u767D\u7684\u53E3\u543B\u98CE\u683C</div></div><div class="gps-seg gps-tone-grid">'+Ae+'</div></div></div><div class="gps-row"><div class="gps-dual"><div class="gps-dual-cell"><div><div class="gps-label">\u4E3B\u52A8\u51B7\u5374</div><div class="gps-desc">\u62D0\u70B9\u6700\u5C0F\u95F4\u9694</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(De==="quiet"?"active":"")+'" data-gps-ambcd="quiet">6m</button><button type="button" class="gps-btn '+(De==="normal"?"active":"")+'" data-gps-ambcd="normal">3m</button><button type="button" class="gps-btn '+(De==="lively"?"active":"")+'" data-gps-ambcd="lively">1.5m</button></div></div><div class="gps-dual-cell"><div><div class="gps-label">\u6BCF\u65E5\u4E0A\u9650</div><div class="gps-desc">0 \u4E3A\u4E0D\u9650\u6B21</div></div><div class="gps-inline"><input type="number" class="gps-num" min="0" max="500" value="'+c+'" data-gps-ambcap-input="1" title="\u6BCF\u65E5\u4E3B\u52A8 AI \u8C03\u7528\u4E0A\u9650 (0=\u4E0D\u9650)" /><span class="gps-unit">\u6B21/\u5929</span></div></div></div></div><div class="gps-row"><div class="gps-col"><div class="gps-inline" style="justify-content:space-between"><div><div class="gps-label">\u81EA\u5B9A\u4E49\u4EBA\u8BBE\u8865\u5145</div><div class="gps-desc">\u8FFD\u52A0\u79F0\u547C\u6216\u504F\u597D\uFF08\u6700\u591A 600 \u5B57\uFF0C\u81EA\u52A8\u53BB AI \u5BA2\u670D\u8154\uFF09</div></div><button type="button" class="gps-ghost-btn is-primary" data-gps-save-prompt="1">\u4FDD\u5B58\u4EBA\u8BBE</button></div><textarea class="gps-textarea" data-gps-prompt="1" placeholder="\u4F8B\u5982\uFF1A\u53EB\u6211\u963F\u54F2\uFF0C\u6211\u662F\u5168\u6808\u5DE5\u7A0B\u5E08\uFF0C\u559C\u6B22\u7B80\u77ED\u5410\u69FD\u98CE\u683C...">'+pe($)+'</textarea></div></div><div class="gps-row"><details class="gps-subfold" data-gps-model-fold="1"'+(U?" open":"")+"><summary><span>\u6A21\u578B\u4E0E API Key \u914D\u7F6E\uFF08"+pe(R==="openai"?"OpenAI / Ollama":"Gemini")+" \xB7 "+pe(ke.model||"gemini-flash-lite-latest")+'\uFF09</span><span class="gps-desc" style="margin:0">'+(ke.apiKeyConfigured?"Key \u5DF2\u5B89\u5168\u914D\u7F6E":"\u5C55\u5F00\u914D\u7F6E")+'</span></summary><div class="gps-subfold-body"><div class="gps-inline" style="justify-content:space-between"><span class="gps-desc" style="margin:0">\u652F\u6301 Gemini \u5B98\u65B9\u6D41\u5F0F\u63A5\u53E3\uFF08\u81EA\u52A8\u8D70\u7CFB\u7EDF\u4EE3\u7406\uFF09\u6216 OpenAI / \u672C\u5730 Ollama</span><div class="gps-seg"><button type="button" class="gps-btn '+(R==="gemini"?"active":"")+'" data-gps-proto="gemini">Gemini</button><button type="button" class="gps-btn '+(R==="openai"?"active":"")+'" data-gps-proto="openai">OpenAI / Ollama</button></div></div><div class="gps-inline"><input class="gps-input" style="flex:1;min-width:140px" data-gps-baseurl="1" placeholder="'+(R==="openai"?"Base URL (\u5982 http://127.0.0.1:11434/v1)":"\u5B98\u65B9\u9ED8\u8BA4\u7559\u7A7A")+'" value="'+pe(ke.baseUrl||"")+'" /><input class="gps-input" style="width:155px" data-gps-model="1" placeholder="Model \u540D\u79F0" value="'+pe(ke.model||"gemini-flash-lite-latest")+'" /><input class="gps-input" type="password" style="width:150px" data-gps-apikey="1" placeholder="'+(ke.apiKeyConfigured?"\u5DF2\u914D\u7F6E Key (\u7559\u7A7A\u4FDD\u7559)":"API Key / \u7559\u7A7A\u7528\u73AF\u5883\u53D8\u91CF")+'" value="" /><button type="button" class="gps-ghost-btn is-primary" data-gps-save-provider="1">\u5E94\u7528</button><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-key="1">\u6E05 Key</button></div></div></details></div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u8DE8\u5BF9\u8BDD\u4E0E\u5BA1\u6279\u63D0\u9192</span></div><div class="gps-card-right"><span class="gps-saved '+(z==="approval"?"show":"")+'" data-gps-saved="approval">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill">'+(ve>0?"\u5F85\u5904\u7406 "+ve:"\u5DF2\u6302\u8F7D\u5728\u7EBF")+'</span></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u8DE8\u5BF9\u8BDD / \u591A\u7A97\u53E3\u5F85\u786E\u8BA4\u63D0\u9192</div><div class="gps-desc">\u540E\u53F0\u7A97\u53E3\u6216\u6807\u7B7E\u9875\u5361\u5728 Allow/Reject \u65F6\u5728\u684C\u5BA0\u9876\u90E8\u5806\u53E0\u5361\u7247\u63D0\u793A</div></div>'+Te("data-gps-cross-toggle",ue,"\u8DE8\u5BF9\u8BDD\u5F85\u786E\u8BA4\u63D0\u9192")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u540E\u53F0\u65B9\u6848\u4E0E\u5B8C\u6210\u63D0\u9192\u7B56\u7565</div><div class="gps-desc">\u63A7\u5236\u5BA1\u6279\u4E4B\u5916\u662F\u5426\u540C\u65F6\u63D0\u9192\u65B9\u6848\u5F85\u62CD\u677F\u4E0E\u540E\u53F0\u8F6E\u6B21\u5B8C\u7ED3</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(G==="approval_only"?"active":"")+'" data-gps-bgplan="approval_only">\u4EC5\u5BA1\u6279</button><button type="button" class="gps-btn '+(G==="approval_and_plan"?"active":"")+'" data-gps-bgplan="approval_and_plan">\u5BA1\u6279+\u65B9\u6848</button><button type="button" class="gps-btn '+(G==="all"?"active":"")+'" data-gps-bgplan="all">\u5168\u5F00</button></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u5BA1\u6279\u4E8C\u6B21\u8F7B\u50AC\u95F4\u9694</div><div class="gps-desc">\u957F\u65F6\u95F4\u672A\u5BA1\u6279\u65F6\u518D\u6B21\u8F7B\u63D0\u793A\u7684\u95F4\u9694</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(ze===0?"active":"")+'" data-gps-remind="0">\u4E0D\u91CD\u50AC</button><button type="button" class="gps-btn '+(ze===60?"active":"")+'" data-gps-remind="60">60s</button><button type="button" class="gps-btn '+(ze===120?"active":"")+'" data-gps-remind="120">120s</button><button type="button" class="gps-btn '+(ze===300?"active":"")+'" data-gps-remind="300">300s</button></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u5B50\u4EE3\u7406\u5938\u5938\u4E0E\u53CC\u7C27\u6F14\u51FA</div><div class="gps-desc">\u5B50\u4EE3\u7406\u5B8C\u6210\u4EA4\u63A5\u65F6\u6478\u5934\u5938\u5956\u5E76\u5728\u5C0F\u5206\u8EAB\u5934\u9876\u6F14\u51FA\u77ED\u5BF9\u767D</div></div><div class="gps-toggle-pair"><span class="gps-toggle-item"><span>\u5938\u5938</span>'+Te("data-gps-praise-toggle",it,"\u5B50\u4EE3\u7406\u5938\u5938")+'</span><span class="gps-toggle-item"><span>\u53CC\u7C27</span>'+Te("data-gps-subdlg-toggle",ne,"\u591A\u5206\u8EAB\u53CC\u7C27")+'</span></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u6BCF\u6B21\u8FD0\u884C\u6C47\u62A5 Token</div><div class="gps-desc">\u6BCF\u8F6E\u6267\u884C\u7ED3\u675F\u65F6\u5C55\u793A\u65B0\u8F93\u5165/\u8F93\u51FA/\u7F13\u5B58\u547D\u4E2D\u6D88\u8017\u7EDF\u8BA1</div></div>'+Te("data-gps-tok-toggle",oe,"\u6C47\u62A5 Token")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u81EA\u52A8\u538B\u7F29\u684C\u5BA0\u64AD\u62A5</div><div class="gps-desc">\u68C0\u6D4B\u5230 Antimetro / \u4E0A\u4E0B\u6587\u81EA\u52A8\u538B\u7F29\u65F6\u5C55\u793A\u8F7B\u91CF\u63D0\u793A\u4E0E\u7626\u8EAB\u52A8\u4F5C\uFF0C\u5173\u95ED\u5219\u4EC5\u7559\u75D5\u9762\u677F</div></div>'+Te("data-gps-compact-toggle",he,"\u81EA\u52A8\u538B\u7F29\u684C\u5BA0\u64AD\u62A5")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u4F4E\u989D\u5EA6\u9884\u8B66</div><div class="gps-desc">'+(S?"\u6A21\u578B 5h \u6216\u5468\u989D\u5EA6\u4F4E\u4E8E "+V+"% \u65F6\u63D0\u9192":"\u5DF2\u5173\u95ED\u4F4E\u989D\u5EA6\u63D0\u9192")+'</div></div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(S&&V===5?"active":"")+'" data-gps-qth="5">5%</button><button type="button" class="gps-btn '+(S&&V===10?"active":"")+'" data-gps-qth="10">10%</button><button type="button" class="gps-btn '+(S&&V===20?"active":"")+'" data-gps-qth="20">20%</button><button type="button" class="gps-btn '+(S&&V===30?"active":"")+'" data-gps-qth="30">30%</button></div><input type="number" class="gps-num" min="1" max="50" value="'+V+'" title="\u81EA\u5B9A\u4E49\u9608\u503C (1-50%)" data-gps-qinput="1" />'+Te("data-gps-quota-toggle",S,"\u4F4E\u989D\u5EA6\u9884\u8B66")+'</div></div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u58F0\u97F3\u4E0E\u9632\u6253\u6270\u504F\u597D</span></div><div class="gps-card-right"><span class="gps-saved '+(z==="sound"?"show":"")+'" data-gps-saved="sound">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill">'+(Ve?"\u97F3\u6548\u5F00":"\u5DF2\u9759\u97F3")+'</span></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">Web Audio \u5408\u6210\u8F7B\u97F3\u6548</div><div class="gps-desc">\u6478\u5934\u547C\u565C\u3001\u5F39\u6027\u843D\u70B9\u3001\u56DE\u590D\u5B8C\u6210\u7B49\u96F6\u7D20\u6750\u8F7B\u63D0\u793A\u97F3</div></div>'+Te("data-gps-sound-toggle",Ve,"\u5408\u6210\u8F7B\u97F3\u6548")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u5F85\u786E\u8BA4\u5361\u7247\u63D0\u9192\u97F3</div><div class="gps-desc">\u540E\u53F0\u5BA1\u6279\u5361\u7247\u6D6E\u51FA\u6216\u4E8C\u6B21\u8F7B\u50AC\u65F6\u64AD\u653E\u8F7B\u63D0\u793A\u97F3</div></div>'+Te("data-gps-alertsound-toggle",Ie,"\u5F85\u786E\u8BA4\u63D0\u9192\u97F3")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u524D\u53F0\u573A\u666F\u611F\u77E5\u4E0E\u6E38\u620F\u9759\u9ED8</div><div class="gps-desc">\u5168\u5C4F\u6E38\u620F\u9ED1\u540D\u5355\uFF08\u5982 cs2.exe\uFF09\u81EA\u52A8\u9690\u8EAB\u4F11\u7720\uFF1B\u9000\u51FA\u6E38\u620F/AFK\u56DE\u5F52\u81EA\u7136\u642D\u8BDD\uFF0C\u4E0D\u4F20 URL \u9690\u79C1</div></div>'+Te("data-gps-scene-toggle",W,"\u524D\u53F0\u573A\u666F\u611F\u77E5")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u4E45\u5750\u559D\u6C34\u756A\u8304\u949F</div><div class="gps-desc">\u8FDE\u7EED\u4E13\u6CE8\u8FBE\u8BBE\u5B9A\u65F6\u957F\u540E\u7AEF\u51FA\u5976\u8336\u63D0\u9192\u4F11\u606F</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(C===0?"active":"")+'" data-gps-pomo="0">\u5173\u95ED</button><button type="button" class="gps-btn '+(C===30?"active":"")+'" data-gps-pomo="30">30m</button><button type="button" class="gps-btn '+(C===45?"active":"")+'" data-gps-pomo="45">45m</button><button type="button" class="gps-btn '+(C===60?"active":"")+'" data-gps-pomo="60">60m</button></div></div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u8BB0\u5FC6\u4E0E\u4F1A\u8BDD\u6570\u636E</span></div><div class="gps-card-right"><span class="gps-saved '+(z==="data"?"show":"")+'" data-gps-saved="data">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill">'+rt.length+'/30 \u6761\u8BB0\u5FC6</span></div></div><div class="gps-row"><div class="gps-col"><div class="gps-inline" style="justify-content:space-between"><div><div class="gps-label">\u957F\u671F\u4E8B\u5B9E\u8BB0\u5FC6\u4E0E\u672C\u5730\u4F1A\u8BDD</div><div class="gps-desc">\u5168\u90E8\u6570\u636E\u4EC5\u5B58\u4E8E\u672C\u673A\uFF1B\u70B9\u51FB\u6807\u7B7E\u53EF\u5355\u6761\u9057\u5FD8\uFF0C\u6E05\u7A7A\u6309\u94AE\u9700\u4E8C\u6B21\u70B9\u51FB\u786E\u8BA4</div></div><div class="gps-inline"><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-mem="1">\u6E05\u7A7A\u8BB0\u5FC6</button><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-conv="1">\u6E05\u7A7A\u4F1A\u8BDD</button></div></div><div class="gps-facts">'+K+"</div></div></div></div>";let o=(t,f,Y=!1)=>{k?.settings&&Object.assign(k.settings,f),n({type:"settings",patch:f}),H(i,t),Oe(),Y&&v(!0)};i.querySelectorAll("[data-gps-skin]").forEach(t=>{t.addEventListener("click",f=>{f.stopPropagation();let Y=t.getAttribute("data-gps-skin")||"default";le(i,se,Y),o("appearance",{skin:Y},!0)})}),i.querySelectorAll("[data-gps-mode]").forEach(t=>{t.addEventListener("click",f=>{f.stopPropagation();let Y=t.getAttribute("data-gps-mode");o("appearance",{displayMode:Y},!0)})}),i.querySelectorAll("[data-gps-pose]").forEach(t=>{t.addEventListener("click",f=>{f.stopPropagation();let Y=t.getAttribute("data-gps-pose");b(Y==="loaf"?"loaf":""),H(i,"appearance"),Oe(),v(!0)})}),i.querySelector("[data-gps-reset]")?.addEventListener("click",t=>{t.stopPropagation(),m(),H(i,"appearance"),Oe(),v(!0)}),i.querySelector("[data-gps-static-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),o("appearance",{staticFocusMode:!N},!0)}),i.querySelector("[data-gps-props-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),o("appearance",{pixelProps:!P},!0)}),i.querySelector("[data-gps-attach-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),o("appearance",{desktopAttach:!Se})}),i.querySelector("[data-gps-typing-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),o("appearance",{typingSync:!fe})}),i.querySelector("[data-gps-amb-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),o("ai",{ambientAiEnabled:!He})}),i.querySelectorAll("[data-gps-activity]").forEach(t=>{t.addEventListener("click",f=>{f.stopPropagation(),o("ai",{bubbleActivity:t.getAttribute("data-gps-activity")||"normal"})})}),i.querySelectorAll("[data-gps-tone-btn]").forEach(t=>{t.addEventListener("click",f=>{f.stopPropagation(),o("ai",{tonePreset:t.getAttribute("data-gps-tone-btn")||"catgirl"})})}),i.querySelectorAll("[data-gps-ambcd]").forEach(t=>{t.addEventListener("click",f=>{f.stopPropagation(),o("ai",{ambientCooldown:t.getAttribute("data-gps-ambcd")||"normal"})})});let te=i.querySelector("[data-gps-ambcap-input]");te&&te.addEventListener("change",t=>{t.stopPropagation();let f=Math.max(0,Math.min(500,Math.round(Number(te.value)||0)));o("ai",{ambientDailyCap:f})}),i.querySelector("[data-gps-save-prompt]")?.addEventListener("click",t=>{t.stopPropagation();let f=i.querySelector("[data-gps-prompt]")?.value||"";o("ai",{customPrompt:f.trim()})});let xe=i.querySelector("[data-gps-model-fold]");xe&&xe.addEventListener("toggle",()=>{U=xe.open}),i.querySelectorAll("[data-gps-proto]").forEach(t=>{t.addEventListener("click",f=>{f.stopPropagation(),U=!0;let Y=t.getAttribute("data-gps-proto")==="openai"?"openai":"gemini";k?.settings?.chatProvider&&(k.settings.chatProvider.protocol=Y),n({type:"settings",patch:{chatProvider:{protocol:Y}}}),H(i,"ai"),Oe()})}),i.querySelector("[data-gps-save-provider]")?.addEventListener("click",t=>{t.stopPropagation(),U=!0;let f=i.querySelector("[data-gps-baseurl]")?.value||"",Y=i.querySelector("[data-gps-model]")?.value||"",ct=i.querySelector("[data-gps-apikey]")?.value||"",ft={protocol:R,baseUrl:f,model:Y};ct.trim()&&(ft.apiKey=ct.trim()),n({type:"settings",patch:{chatProvider:ft}});let Ke=i.querySelector("[data-gps-apikey]");Ke&&(Ke.value=""),H(i,"ai")}),tt(i.querySelector("[data-gps-clear-key]"),"\u6E05 Key",()=>{U=!0,n({type:"settings",patch:{chatProvider:{clearApiKey:!0}}}),H(i,"ai")}),i.querySelector("[data-gps-cross-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),o("approval",{crossSessionAlert:!ue})}),i.querySelectorAll("[data-gps-bgplan]").forEach(t=>{t.addEventListener("click",f=>{f.stopPropagation(),o("approval",{bgPlanAlert:t.getAttribute("data-gps-bgplan")||"approval_and_plan"})})}),i.querySelectorAll("[data-gps-remind]").forEach(t=>{t.addEventListener("click",f=>{f.stopPropagation(),o("approval",{approvalRemindSec:Number(t.getAttribute("data-gps-remind")||120)})})}),i.querySelector("[data-gps-praise-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),o("approval",{praiseMode:!it})}),i.querySelector("[data-gps-subdlg-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),o("approval",{subagentDialogue:!ne})}),i.querySelector("[data-gps-tok-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),o("approval",{tokenReport:!oe},!0)}),i.querySelector("[data-gps-compact-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),o("approval",{compactNotify:!he})});let ae=t=>{let f=Math.max(1,Math.min(50,Math.round(Number(t)||5)));o("approval",{quotaAlert:!0,quotaThreshold:f}),r()};i.querySelectorAll("[data-gps-qth]").forEach(t=>{t.addEventListener("click",f=>{f.stopPropagation(),ae(t.getAttribute("data-gps-qth"))})});let L=i.querySelector("[data-gps-qinput]");return L&&L.addEventListener("change",t=>{t.stopPropagation(),ae(L.value)}),i.querySelector("[data-gps-quota-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),o("approval",{quotaAlert:!S})}),i.querySelector("[data-gps-sound-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),o("sound",{soundEnabled:!Ve})}),i.querySelector("[data-gps-alertsound-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),o("sound",{alertSound:!Ie})}),i.querySelector("[data-gps-scene-toggle]")?.addEventListener("click",t=>{t.stopPropagation(),o("sound",{sceneAwareness:!W})}),i.querySelectorAll("[data-gps-pomo]").forEach(t=>{t.addEventListener("click",f=>{f.stopPropagation(),o("sound",{pomodoroMin:Number(t.getAttribute("data-gps-pomo")||45)})})}),i.querySelectorAll("[data-gps-del-fact]").forEach(t=>{t.addEventListener("click",f=>{f.stopPropagation();let Y=t.getAttribute("data-gps-del-fact");Y&&(n({type:"deleteFact",id:Y}),H(i,"data"))})}),tt(i.querySelector("[data-gps-clear-mem]"),"\u6E05\u7A7A\u8BB0\u5FC6",()=>{n({type:"clearMemory"}),H(i,"data")}),tt(i.querySelector("[data-gps-clear-conv]"),"\u6E05\u7A7A\u4F1A\u8BDD",()=>{n({type:"clearConversations"}),H(i,"data")}),!0}return{ensureSettingsMounted:Oe}}function va({isEnabled:a=()=>!0}={}){let n=null;function l(){if(!a()||typeof window>"u")return null;let h=window.AudioContext||window.webkitAudioContext;if(!h)return null;if(!n)try{n=new h}catch{return null}if(n.state==="suspended")try{n.resume().catch(()=>{})}catch{}return n}function s(h,{type:b="sine",freqStart:m,freqEnd:v,startOffset:F=0,duration:U=.12,peak:z=.055}){let x=h.currentTime+F,ee=h.createOscillator(),le=h.createGain();ee.type=b,ee.frequency.setValueAtTime(m,x),v&&v!==m&&ee.frequency.exponentialRampToValueAtTime(Math.max(20,v),x+U),le.gain.setValueAtTime(1e-4,x),le.gain.linearRampToValueAtTime(z,x+Math.min(.02,U*.25)),le.gain.exponentialRampToValueAtTime(1e-4,x+U),ee.connect(le),le.connect(h.destination),ee.start(x),ee.stop(x+U+.015)}function r(h){if(!a())return!1;let b=l();if(!b)return!1;try{return h==="CHIME"?(s(b,{type:"sine",freqStart:1046.5,freqEnd:1174.7,duration:.09,peak:.045}),s(b,{type:"sine",freqStart:1567.98,freqEnd:1567.98,startOffset:.07,duration:.13,peak:.04})):h==="PURR"?(s(b,{type:"triangle",freqStart:120,freqEnd:138,duration:.14,peak:.055}),s(b,{type:"triangle",freqStart:132,freqEnd:112,startOffset:.15,duration:.16,peak:.045})):h==="SPARKLE"?(s(b,{type:"sine",freqStart:1318.5,startOffset:0,duration:.08,peak:.04}),s(b,{type:"sine",freqStart:1661.2,startOffset:.055,duration:.09,peak:.042}),s(b,{type:"sine",freqStart:1975.5,startOffset:.11,duration:.14,peak:.045})):h==="BOING"?(s(b,{type:"sine",freqStart:250,freqEnd:520,duration:.09,peak:.05}),s(b,{type:"sine",freqStart:520,freqEnd:310,startOffset:.08,duration:.1,peak:.035})):h==="ANGRY"&&(s(b,{type:"sawtooth",freqStart:230,freqEnd:170,duration:.08,peak:.03}),s(b,{type:"sawtooth",freqStart:210,freqEnd:145,startOffset:.09,duration:.09,peak:.03})),!0}catch{return!1}}return{play:r,unlock:()=>!!l()}}var xa={quiet:[75e3,14e4],normal:[35e3,65e3],lively:[18e3,32e3]};function wa(a="normal",n=Math.random){let l=xa[a]||xa.normal,[s,r]=l,h=Math.max(0,Math.min(.999999,Number(n())));return Math.round(s+h*(r-s))}function ka(a={}){return!(!a||typeof a!="object"||a.isDragging||a.isDropping||a.isSleeping||a.isChatOpen||a.isWaitingReply||a.isApprovalActive||a.isAgentBusy||a.isContextMenuOpen||a.isHiddenByBlacklist||a.isSettingsOpen)}var Tt={catgirl:[{pose:"loaf",text:"\u50CF\u5C0F\u9762\u5305\u4E00\u6837\u8DB4\u5728\u8FB9\u4E0A\u966A\u4F60\u5199\u4EE3\u7801\u55B5~"},{pose:"stretch",text:"\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726 \u4E3B\u4EBA\u4E5F\u52A8\u52A8\u80A9\u8180\u5440"},{pose:"drink",text:"\u5428\u5428\u5428\u70AB\u534A\u676F\u6C34\uFF0C\u63D0\u9192\u4E3B\u4EBA\u522B\u4E00\u76F4\u76EF\u7740\u5C4F\u5E55~"},{pose:"yawn",text:"\u54C8\u554A\u2026\u4EE3\u7801\u8DD1\u5F97\u633A\u7A33\u561B\uFF0C\u6211\u5728\u65C1\u8FB9\u772F\u4F1A\u513F\u773C\u775B\u55B5"},{pose:"happy",text:"\u56DB\u8292\u661F\u53D1\u9970\u4E00\u95EA\u4E00\u95EA\u7684\uFF0C\u4ECA\u5929\u624B\u611F\u4E0D\u9519\u5BF9\u5427\u2726"},{pose:"thinking",text:"\u6211\u5728\u6084\u6084\u6570\u4E3B\u4EBA\u4E00\u5171\u6572\u4E86\u591A\u5C11\u6B21\u56DE\u8F66\u952E\u55B5\u2026"}],roast_dev:[{pose:"puffed",text:"\u8FD9\u4E48\u4E45\u6CA1\u52A8\u9759\uFF0C\u4E0D\u4F1A\u5728\u618B\u4E00\u4E2A\u60CA\u5929\u5927\u91CD\u6784\u5427\uFF1F"},{pose:"drink",text:"\u5148\u559D\u53E3\u5496\u5561\u51B7\u9759\u4E0B\uFF0C\u7B49\u4E0B Bug \u81EA\u5DF1\u5C31\u8DD1\u51FA\u6765\u4E86"},{pose:"loaf",text:"\u8DB4\u7740\u56F4\u89C2\u4F60\u5199\u4EE3\u7801\u6BD4\u770B\u756A\u4E0B\u996D\u591A\u4E86\u3002"},{pose:"stretch",text:"\u9888\u690E\u53D1\u51FA\u6297\u8BAE\u8B66\u544A\u5566\uFF0C\u4F38\u4E2A\u61D2\u8170\u518D\u7EE7\u7EED\u5377\uFF01"},{pose:"thinking",text:"\u521A\u624D\u90A3\u6BB5\u903B\u8F91\u6211\u770B\u633A\u987A\u773C\u7684\uFF0C\u53EF\u522B\u624B\u6ED1\u5220\u6389\u4E86\u554A~"},{pose:"proud",text:"\u4ECA\u65E5\u62A5\u9519\u8BA1\u6570\u8FD8\u7B97\u53EF\u63A7\uFF0C\u7EE7\u7EED\u4FDD\u6301\u96F6\u7EA2\u5B57\uFF01"}],gentle_senpai:[{pose:"drink",text:"\u7A0D\u5FAE\u62BF\u4E00\u53E3\u6E29\u6C34\u6B47\u5341\u79D2\u5427\uFF0C\u8282\u594F\u6162\u4E00\u70B9\u4E5F\u6CA1\u5173\u7CFB~"},{pose:"loaf",text:"\u6211\u5C31\u5B89\u9759\u8DB4\u5728\u4E00\u65C1\u5B88\u7740\uFF0C\u9047\u5230\u96BE\u9898\u968F\u65F6\u70B9\u6211\u8BF4\u8BDD\u54E6"},{pose:"stretch",text:"\u4E45\u5750\u5BB9\u6613\u80A9\u9178\u5462\uFF0C\u4E00\u8D77\u62AC\u624B\u4F38\u4E2A\u61D2\u8170\u5427\u2726"},{pose:"happy",text:"\u4E00\u70B9\u70B9\u63A8\u8FDB\u5C31\u5DF2\u7ECF\u5F88\u68D2\u5566\uFF0C\u4E0D\u7528\u6025\u7740\u4E00\u53E3\u5403\u6210\u80D6\u5B50~"},{pose:"yawn",text:"\u773C\u775B\u89C9\u5F97\u5E72\u7684\u8BDD\uFF0C\u8BB0\u5F97\u671B\u4E24\u773C\u7A97\u5916\u653E\u677E\u4E00\u4E0B"}],tsundere:[{pose:"puffed",text:"\u54FC\uFF0C\u6211\u624D\u4E0D\u662F\u4E00\u76F4\u5728\u7B49\u4F60\u5F00\u53E3\u5462\uFF0C\u53EA\u662F\u987A\u4FBF\u8DEF\u8FC7\uFF01"},{pose:"loaf",text:"\u684C\u9762\u4E0A\u8FD9\u5757\u5730\u65B9\u521A\u597D\u88AB\u6211\u5F81\u7528\u6652\u592A\u9633\u4E86\u55B5~"},{pose:"drink",text:"\u5582\u3001\u5582\uFF0C\u518D\u4E0D\u559D\u6C34\u5F85\u4F1A\u5934\u6655\u6211\u53EF\u4E0D\u7BA1\u4F60\u54E6\u2026\u{1F4A7}"},{pose:"coaxed",text:"\u5176\u5B9E\u2026\u4F60\u4E13\u5FC3\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8FD8\u633A\u9760\u8C31\u7684\u561B\u3002"},{pose:"stretch",text:"\u624D\u4E0D\u662F\u65E0\u804A\u5462\uFF0C\u732B\u732B\u505A\u4E2A\u62C9\u4F38\u5F88\u6B63\u5E38\u5427\uFF01"}],genki:[{pose:"happy",text:"\u8036\uFF01\u80FD\u91CF\u6761\u6EE1\u683C\u5F85\u547D\u4E2D\uFF0C\u968F\u65F6\u51C6\u5907\u966A\u4E3B\u4EBA\u51B2\u523A\u2726"},{pose:"stretch",text:"\u4E00\u4E8C\u4E09\u4F38\u61D2\u8170\uFF01\u72B6\u6001\u8D85\u7EDD\u597D\u55B5~"},{pose:"drink",text:"\u5E72\u676F\u65F6\u95F4\uFF01\u70AB\u5B8C\u8FD9\u53E3\u6C34\u7EE7\u7EED\u5237\u7EFF\u6240\u6709\u6D4B\u8BD5\uFF01"},{pose:"proud",text:"\u4ECA\u5929\u4E5F\u662F\u6548\u7387\u62C9\u6EE1\u7684\u4E00\u5929\uFF0C\u68D2\u68D2\u54D2\u2726"},{pose:"loaf",text:"\u4E34\u65F6\u5145\u7535\u8DB4\u4E09\u5341\u79D2\uFF0C\u4E0B\u4E00\u8F6E\u7ACB\u523B\u6EE1\u8840\u590D\u6D3B~"}],concise:[{pose:"drink",text:"\u8865\u6C34\u63D0\u9192\uFF1A\u559D\u53E3\u6C34\u3002"},{pose:"stretch",text:"\u4E45\u5750\u63D0\u793A\uFF1A\u6D3B\u52A8\u4E00\u4E0B\u80A9\u9888\u3002"},{pose:"loaf",text:"\u5F85\u547D\u4E2D\uFF0C\u6709\u9700\u8981\u968F\u65F6\u70B9\u51FB\u5BF9\u8BDD\u3002"},{pose:"happy",text:"\u5F53\u524D\u72B6\u6001\u6B63\u5E38\uFF0C\u7EE7\u7EED\u4FDD\u6301\u8282\u594F\u2726"},{pose:"idle",text:"\u96F7\u8FBE\u5F85\u547D\uFF0C\u968F\u65F6\u54CD\u5E94\u6307\u4EE4\u3002"}]};function Sa(a,n={},l=Math.random){let s=Array.isArray(a)&&a.length?a:Tt.catgirl,r=n?.lastLine||"",h=n?.lastPose||"",b=s.filter(F=>F.text!==r&&F.pose!==h);b.length||(b=s.filter(F=>F.text!==r)),b.length||(b=s.filter(F=>F.pose!==h)),b.length||(b=s);let m=Math.max(0,Math.min(.999999,Number(l()))),v=b[Math.floor(m*b.length)];return{text:v.text,pose:v.pose}}var Ct="0.6.0-35a556aa";var ja={idle:"\u5F85\u673A\u6478\u9C7C",bored:"\u65E0\u804A\u6643\u60A0",sleeping:"\u6253\u76F9\u4F11\u7720",thinking:"\u601D\u8003\u89C4\u5212",reading:"\u9605\u8BFB\u8D44\u6599",writing:"\u7F16\u5199\u4EE3\u7801",terminal:"\u8FD0\u884C\u7EC8\u7AEF",searching:"\u8054\u7F51\u68C0\u7D22",browser:"\u64CD\u63A7\u7F51\u9875",delegating:"\u6307\u6325\u5B50\u4EE3\u7406",celebrating:"\u5E86\u795D\u80DC\u5229",praising:"\u6478\u5934\u5938\u5938",waiting:"\u7B49\u4F60\u56DE\u5E94",waiting_approval:"\u7B49\u5F85\u5BA1\u6279",error:"\u9047\u5230\u5F02\u5E38",loaf:"\u8DB4\u7740\u6652\u592A\u9633",floating:"\u53CD\u91CD\u529B\u6D6E\u7A7A",dragged:"\u88AB\u62CE\u8D77\u6765\u5566",dizzy:"\u7729\u6655\u661F\u4E91",redhot:"\u70B8\u6BDB\u7EA2\u6E29",coaxed:"\u987A\u6BDB\u54C4\u597D",drink:"\u8865\u5145\u80FD\u91CF",stretch:"\u4F38\u61D2\u8170\u4E2D",listening:"\u8BA4\u771F\u542C\u6253\u5B57",tired:"\u989D\u5EA6\u544A\u6025"},Aa={idle:"idle.webp",bored:"hum.webp",sleeping:"sleeping.webp",thinking:"thinking.webp",reading:"reading.webp",writing:"typing-bongo.webp",terminal:"running.webp",searching:"searching.webp",browser:"searching.webp",delegating:"delegating.webp",celebrating:"celebrate-confetti.webp",praising:"happy.webp",waiting:"asking.webp",waiting_approval:"approval-wave.webp",error:"oops.webp",vision:"vision-peek.webp",pomodoro:"pomodoro-tea.webp",loaf:"loaf.webp",floating:"float.webp",dizzy:"dizzy.webp",redhot:"redhot.webp",coaxed:"coaxed.webp",forgiven:"forgiven.webp",puffed:"puffed.webp",sulk:"sulk.webp",yawn:"yawn.webp",drink:"drink.webp",stretch:"stretch.webp",listening:"listening.webp",surprised:"surprised.webp",tired:"tired.webp",compact:"compact.webp",dangle1:"dangle-1.webp",dangle2:"dangle-2.webp"},Ha={idle:"chibi/f0.webp",celebrating:"chibi/f1.webp",praised:"chibi/f16.webp",sleeping:"chibi/f2.webp",terminal:"chibi/f4.webp",reading:"chibi/f7.webp",thinking:"chibi/f8.webp",writing:"chibi/f10.webp",delegating:"chibi/f11.webp",searching:"chibi/f13.webp",browser:"chibi/f13.webp",waiting:"chibi/f0.webp",error:"chibi/f15.webp",loaf:"chibi/f19.webp"};function ie(a){return String(a||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Xa(a){if(!(a>0)||!Number.isFinite(a))return"\u5373\u5C06\u5237\u65B0";let n=Math.max(1,Math.round(a/1e3)),l=Math.floor(n/86400),s=Math.floor(n%86400/3600),r=Math.floor(n%3600/60);return l?l+"d"+s+"h":s?s+"h"+r+"m":Math.max(1,r)+"m"}function Ga(a,n){try{let ke=function(){let e=k[c?.settings?.skin||"default"]||k.default;B.style.setProperty("--pet-accent",e.accent),B.style.setProperty("--pet-accent-soft",e.soft),B.style.setProperty("--pet-accent-ring",e.ring),B.style.setProperty("--pet-accent-fg",e.fg),v.style.setProperty("--pet-accent",e.accent)},pt=function(){if(!X)return;let e=!!String(Ye?.value||"").trim()&&!R;X.classList.toggle("is-ready",e)},ce=function(e){try{typeof window.__geminiPetCmd=="function"&&window.__geminiPetCmd(JSON.stringify(e))}catch{}},Xt=function(){try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(e=>{e!==m&&(e.removeAttribute("data-gp-live"),e.remove())})}catch{}},St=function(e=Date.now()){return!!(R||_e&&e<Je)},Pt=function(e,p,j=6500){Ae&&(clearTimeout(Ae),Ae=null),_e=e||"",Qe=p||"",Je=_e?Date.now()+j:0,_e&&(Ae=setTimeout(()=>{if(Ae=null,!s()){Be();return}Date.now()>=Je-30&&(_e="",Qe="",Je=0,q(!0))},j+40)),q(!0)},Bt=function(){ve&&(clearTimeout(ve),ve=null),Se&&(clearTimeout(Se),Se=null)},Pe=function(e,p,j=3600,_=""){if(!s()){Be();return}Bt();let M=Math.max(600,Number(j)||3600);O=e,ye=p,it=_,S=Date.now()+M,q(!0),ve=setTimeout(()=>{if(ve=null,!s()){Be();return}Date.now()>=S-30&&(O="",ye="",it="",S=0,q(!0))},M+40)},Ea=function(){let e=Date.now();if(t=e,W.play("PURR"),Bt(),S>e&&(O==="dizzy"||O==="redhot")||I&&I.getShakeScore()>=5){I&&I.setShakeScore(0),S=0,Pe("coaxed","\u54FC\u2026\u5495\u565C\u565C\u2026\u624D\u4E0D\u662F\u56E0\u4E3A\u88AB\u987A\u6BDB\u624D\u539F\u8C05\u4F60\u55B5\uFF01",3400,"\u2665"),ce({type:"headpat"});return}if(c?.main?.status==="error"){S=0,Pe("forgiven","\u597D\u561B\u2026\u770B\u5728\u4E3B\u4EBA\u6478\u5934\u54C4\u6211\u7684\u4EFD\u4E0A\uFF0C\u5C31\u4E0D\u8DDF\u62A5\u9519\u8BA1\u8F83\u5566\u55B5~",3200,"\u2665"),ce({type:"headpat"});return}he=e+2600,q(!0),Se=setTimeout(()=>{Se=null,s()&&q(!0)},2650),ce({type:"headpat"}),c?.chatOnline&&c?.settings?.ambientAiEnabled!==!1&&ce({type:"ambientPoke",kind:"pat"})},Gt=function(e){if(ne=!!e,B.style.display=ne?"":"none",ne){W.unlock(),ke();let p=c?.affinity?.label||"",j=(c?.tonePresets||[]).find(_=>_.id===(c?.settings?.tonePreset||"catgirl"));at&&(at.textContent=j?.label||"Gemini \u5A18"),ot&&(ot.textContent=p),pt(),setTimeout(()=>{try{Ye?.focus()}catch{}},20)}else R||Pt("","",0);q(!0)},Rt=function(){if(!s()){Be();return}if(t=Date.now(),c?.settings?.typingSync===!1)return;let e=Date.now();L=L.filter(j=>e-j<1500),L.push(e);let p=c?.main?.status||"idle";I.isDragging()||he>e||St(e)||p!=="idle"&&p!=="bored"||(L.length>=9?(O!=="happy"||e>S-500)&&Pe("happy","\u54C7\uFF01\u4E3B\u4EBA\u6253\u5B57\u624B\u901F\u597D\u50CF\u95EA\u7535\u5440\u2726",2400,"\u2726"):!N&&O!=="dizzy"&&O!=="redhot"&&(O!=="listening"||e>S-400)&&Pe("listening","\u55EF\u55EF\uFF0C\u8BA4\u771F\u542C\u4E3B\u4EBA\u6572\u6307\u4EE4\u4E2D\u55B5\uFF5E",2e3,"\u266A"))},Pa=function(){if(!s())return Be(),!1;Xt();let e=na();if(!e)return!1;if(m.parentElement!==e){try{getComputedStyle(e).position==="static"&&(e.style.position="relative")}catch{}e.appendChild(m),xe=e}let p=oa(e);if(ae!==p){if(ae)try{ae.removeEventListener("input",Rt,!0)}catch{}ae=p,ae.addEventListener("input",Rt,!0)}return!0},Ma=function(e){let j=(e==="loaf"?-2:-8)+P;m.style.right=Math.round(C)+"px",m.style.bottom="calc(100% + "+Math.round(j)+"px)"},Wt=function(){let e=Number(c?.settings?.quotaThreshold??5);return Number.isFinite(e)?Math.max(1,Math.min(50,Math.round(e))):5},It=function(e){if(!e||!Array.isArray(e.groups)||!e.groups.length)return Ze;qt=e;let p=String(e?.speed?.model||c?.main?.modelName||""),j=/claude|anthropic|sonnet|opus|haiku|gpt/i.test(p),_=e.groups.find(Ne=>{let Ue=((Ne.id||"")+" "+(Ne.name||"")).toLowerCase();return j?/3p|claude|anthropic|gpt/.test(Ue):/gemini/.test(Ue)})||e.groups[0];if(!_)return Ze;let M=Ne=>{if(!Ne||Ne.available===!1||Ne.disabled)return null;if(Ne.expired)return 1;let Ue=typeof Ne.remaining=="number"?Ne.remaining:Ne.remainingFraction;return typeof Ue=="number"&&Number.isFinite(Ue)&&Ue>=0&&Ue<=1?Ue:null},Me=_.windows?.["5h"]||_.fiveHour,me=_.windows?.weekly||_.weekly,re=M(Me),Le=M(me),Q=[];re!==null&&Q.push("5h "+Math.round(re*100)+"%"),Le!==null&&Q.push("\u5468 "+Math.round(Le*100)+"%");let we=_.name||_.id||"\u5F53\u524D\u6A21\u578B",lt=Q.length?we+" \xB7 "+Q.join(" \xB7 "):we,ht=null,Re=null,D=null;re!==null&&(Le===null||re<=Le)?(ht="5h\u989D\u5EA6",Re=re,D=Me):Le!==null&&(ht="\u5468\u989D\u5EA6",Re=Le,D=me);let de=Wt(),Fe=Re!==null&&Re<de/100,gt=Re!==null?Re*100:100,st=gt<1&&gt>0?gt.toFixed(1):String(Math.round(gt)),Dt=D?.resetAt?Math.max(0,Date.parse(D.resetAt)-Date.now()):0,y=Xa(Dt);Ze={groupName:we,fivePct:re!==null?Math.round(re*100):null,weekPct:Le!==null?Math.round(Le*100):null,minFrac:Re,isLow:Fe,summaryText:lt,alertText:Fe?"\u26A0 "+we+" "+ht+"\u4EC5\u5269 "+st+"%\uFF08"+y+"\u540E\u5237\u65B0\uFF09\uFF0C\u5FEB\u6CA1\u7535\u5566\u55B5\u{1F50B}":""};let Z=c?.settings?.quotaAlert!==!1,be=Date.now();return Fe&&Z&&(!_t||be-Ht>3e5)&&(Ht=be,Pe("tired",Ze.alertText,7e3,"\u{1F50B}"),ce({type:"quotaAlert",message:Ze.alertText})),_t=Fe,kt()&&dt&&dt.ensureSettingsMounted(),Ze},q=function(e){if(!Pa()||!c)return;let p=c.settings||{},j=p.displayMode!=="desktop";if(m.setAttribute("data-hidden",j?"0":"1"),!j)return;let _=Date.now(),M=c.main||{},Me=c.subagents||[],me=Array.isArray(c.pendingConfirmations)?c.pendingConfirmations:[],re=me.find(u=>u.kind==="approval"),Le=c.ambientBubble&&(!c.ambientBubble.expiresAt||_<c.ambientBubble.expiresAt)?c.ambientBubble:null,Q=_<he,we=_<S&&O,lt=St(_),ht=_<We,Re=lt||M.active&&M.status!=="idle"&&M.status!=="bored"&&M.status!=="sleeping";c.compactEvent&&c.compactEvent.id&&c.compactEvent.id!==ue&&(ue=c.compactEvent.id,p.compactNotify!==!1&&!I.isDragging()&&!Re&&Pe("compact",c.compactEvent.summary||"\u4E0A\u4E0B\u6587\u5DF2\u81EA\u52A8\u538B\u7F29\u7626\u8EAB",3e3,""));let D=Le&&!re&&!ne&&!lt&&!Re?Le:null;if(D&&D.id!==Ve){if(Ve=D.id,Bt(),S=0,he=0,p.soundEnabled!==!1){let T=D.mood;W.play(T==="redhot"||T==="puffed"?"ANGRY":T==="pat"||T==="coaxed"?"PURR":T==="celebrating"?"SPARKLE":"CHIME")}let u=Math.max(1200,(D.expiresAt||_+8500)-_);G&&clearTimeout(G),G=setTimeout(()=>{!je&&s()&&q(!0)},u+120)}let de=I.isDragging(),Fe=I.isDragMoved(),gt=I.getShakeScore(),st=M.status||"idle",Dt=!ct||st==="error"||st==="waiting_approval"||st==="celebrating"||st==="praising";if(st!==ct){if(Dt||_-ft>=Y)ct=st,ft=_,Ke&&(clearTimeout(Ke),Ke=null);else if(!Ke){let u=Math.max(40,Y-(_-ft)+10);Ke=setTimeout(()=>{Ke=null,s()&&q(!0)},u)}}let y=ct||st,Z=M.actionText||"\u5F85\u673A\u4E2D",be="";de&&Fe?gt>=9?(y="redhot",Z="\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",be="\u{1F4A2}"):gt>=5?(y="dizzy",Z="\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",be="\u{1F4AB}"):(y="surprised",Z="\u55B5\uFF01\uFF1F\u7A81\u7136\u88AB\u4E3B\u4EBA\u62CE\u8D77\u6765\u4E86\uFF01",be="\u2757"):re?(y="waiting_approval",Z=re.summary||M.actionText||"\u6709\u540E\u53F0\u5BF9\u8BDD\u6B63\u5728\u7B49 Allow/Reject \u786E\u8BA4\u55B5\uFF01",be="\u23F3"):lt?R?(y="thinking",Z="\u8BA4\u771F\u601D\u8003\u56DE\u590D\u4E2D\u2026",be="\u{1F4AD}"):(y=_e,Z=Qe||"\u2026",be="\u2726"):Q?(y="pat",Z=N==="loaf"?"\u8DB4\u7740\u88AB\u4E3B\u4EBA\u547C\u565C\u547C\u565C\u2026\u6696\u547C\u547C\u7684\u55B5\uFF5E":"\u547C\u565C\u565C\u2026\u518D\u591A\u6478\u4E24\u4E0B\u55B5\uFF5E",be="\u2665"):M.status==="praising"&&(!we||O==="loaf")?(y="praising",Z=M.praiseLine||M.actionText||"\u8F9B\u82E6\u5566~ \u8FD9\u5757\u4EA4\u63A5\u5F97\u5F88\u6F02\u4EAE\uFF01",be="\u2665"):we?(y=O,Z=ye||ja[O]||Z,be=it||""):P>28?(y="floating",Z="\u60AC\u505C\u5728\u534A\u7A7A\u5077\u770B\u4E3B\u4EBA\u5199\u5B57~\uFF08\u62D6\u4E0B\u53BB\u6216\u70B9\u5F52\u4F4D\u843D\u4E0B\uFF09"):N==="float"?(y="floating",Z=Re?"\u53CD\u91CD\u529B\u60AC\u6D6E\u76EF\u7740\u5E72\u6D3B\u4E2D\uFF1A"+(M.actionText||"\u5DE5\u4F5C"):"\u53CD\u2014\u2014\u91CD\u2014\u2014\u529B\u2014\u2014\u55B5\uFF5E\uFF08\u6B63\u5728\u7A7A\u4E2D\u7FFB\u8EAB\uFF09"):N==="loaf"?(y="loaf",Z=Re?"\u8DB4\u5728\u8F93\u5165\u6846\u4E0A\u76D1\u5DE5\u4E2D\uFF1A"+(M.actionText||"\u5DE5\u4F5C"):"\u8212\u8212\u670D\u670D\u8DB4\u5728\u8F93\u5165\u6846\u7BEE\u5B50\u4E0A\u6652\u592A\u9633\u55B5\uFF5E"):D?(y=D.mood||"happy",Z=D.text||Z,be=D.mood==="celebrating"?"\u2726":D.mood==="oops"?"\u{1F4A6}":""):K!==0&&!Re&&(y="terminal",Z=K>0?"\u6E9C\u8FBE\u6E9C\u8FBE\u2026\u5411\u53F3\u5DE1\u903B\u8FB9\u6846\u55B5\uFF5E":"\u54D2\u54D2\u54D2\u2026\u5728\u8F93\u5165\u6846\u4E0A\u6563\u6B65\u5DE1\u903B\u4E2D\uFF5E"),Ma(y);let Ne=me.map(u=>`${u.id}:${u.remindCount||0}:${u.canQuickAction}:${u.elapsedSec||0}`),Ue=JSON.stringify({h:Q,pk:y,dl:Z,fx:be,b:fe,m:M,s:Me,d:p.displayMode,p:p.praiseMode,sk:p.skin||"default",pp:p.pixelProps===!0,mp:N,dr:de&&Fe,lf:P>28,wl:K,lb:ht,fl:o,ap:f,pc:Ne,cpo:ne,ab:D?D.id:"",cw:R,am:_e,au:Je>_});if(!e&&Ue===te)return;te=Ue;let $t=!1;for(let u of me){let T=De.get(u.id);(T===void 0||(u.remindCount||0)>T)&&($t=!0),De.set(u.id,u.remindCount||0)}$t&&p.alertSound!==!1&&W.play("CHIME");let Zt=JSON.stringify(me);if(Zt!==He)if(He=Zt,!me.length)i.style.display="none",i.innerHTML="";else{let u=me.slice(0,4),T=Math.max(0,me.length-u.length);i.style.display="",i.innerHTML=u.map(g=>{let A=g.kind==="plan_review"?"plan":g.kind==="turn_done"?"done":"",J=g.kind==="plan_review"?'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="2.5" width="10" height="11" rx="1.5"/><path d="M5.5 6h5M5.5 8.8h5M5.5 11.4h3"/></svg>':g.kind==="turn_done"?'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg>':'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5L14 13H2L8 2.5z"/><path d="M8 6.5v3M8 11.3h.01"/></svg>',wt=g.kind==="plan_review"?J+"\u7B49\u62CD\u677F":g.kind==="turn_done"?J+"\u5DF2\u5B8C\u6210":J+"\u5F85\u5BA1\u6279",Et="";return g.kind==="approval"&&g.canQuickAction?Et='<div class="gp-card-acts"><button type="button" class="gp-card-act allow" data-gpc-act="allow" data-gpc-id="'+ie(g.id)+'">\u5141\u8BB8</button><button type="button" class="gp-card-act reject" data-gpc-act="reject" data-gpc-id="'+ie(g.id)+'">\u62D2\u7EDD</button></div>':g.kind==="plan_review"&&(Et=g.canQuickAction?'<div class="gp-card-acts"><button type="button" class="gp-card-act allow" data-gpc-act="allow" data-gpc-id="'+ie(g.id)+'">\u540C\u610F\u7EE7\u7EED</button><button type="button" class="gp-card-act" data-gpc-focus="'+ie(g.id)+'">\u53BB\u67E5\u770B</button><button type="button" class="gp-card-act" data-gpc-del="'+ie(g.id)+'">\u5DF2\u5904\u7406</button></div>':'<div class="gp-card-acts"><button type="button" class="gp-card-act" data-gpc-focus="'+ie(g.id)+'">\u53BB\u62CD\u677F</button><button type="button" class="gp-card-act" data-gpc-del="'+ie(g.id)+'">\u5DF2\u5904\u7406</button></div>'),'<div class="gp-card" data-gpc-card="'+ie(g.id)+'"><div class="gp-card-head"><span class="gp-card-proj"><span class="gp-card-dot" style="background:'+ie(g.projectColor||"#a1a1aa")+'"></span>'+ie((g.projectName||"Antigravity")+" \xB7 "+(g.sessionTitle||""))+'</span><span class="gp-card-meta"><span class="gp-card-kind '+A+'">'+wt+"</span><span>"+(g.elapsedSec||0)+'s</span><button type="button" class="gp-card-del" data-gpc-del="'+ie(g.id)+'" title="\u5FFD\u7565">\xD7</button></span></div><div class="gp-card-sum">'+ie(g.summary||"")+"</div>"+Et+"</div>"}).join("")+(T>0?'<div class="gp-stack-more"><span>+'+T+' \u6761\u5F85\u786E\u8BA4</span><button type="button" class="gp-card-del" data-gpc-clear="1" title="\u5FFD\u7565\u5168\u90E8">\u5FFD\u7565\u5168\u90E8</button></div>':""),i.querySelectorAll("[data-gpc-del]").forEach(g=>{g.addEventListener("mousedown",A=>A.stopPropagation()),g.addEventListener("click",A=>{A.stopPropagation();let J=g.getAttribute("data-gpc-del");J&&ce({type:"confirmationDismiss",id:J})})}),i.querySelectorAll("[data-gpc-focus]").forEach(g=>{g.addEventListener("mousedown",A=>A.stopPropagation()),g.addEventListener("click",A=>{A.stopPropagation();let J=g.getAttribute("data-gpc-focus");J&&ce({type:"confirmationFocus",id:J})})}),i.querySelectorAll("[data-gpc-act]").forEach(g=>{g.addEventListener("mousedown",A=>A.stopPropagation()),g.addEventListener("click",A=>{A.stopPropagation();let J=g.getAttribute("data-gpc-id"),wt=g.getAttribute("data-gpc-act");J&&wt&&(g.disabled=!0,ce({type:"confirmationAction",id:J,decision:wt}))})}),i.querySelectorAll("[data-gpc-card]").forEach(g=>{g.addEventListener("click",A=>{A.stopPropagation();let J=g.getAttribute("data-gpc-card");J&&ce({type:"confirmationFocus",id:J})})}),i.querySelector("[data-gpc-clear]")?.addEventListener("click",g=>{g.stopPropagation(),ce({type:"confirmationDismissAll"})})}let yt=I.getActiveSkin();I.syncRigSkin(!1),Ce.style.display=p.pixelProps===!0?"":"none";let vt=y==="pat"?"pat.webp":Aa[y]||"idle.webp";if(!Q&&!de&&!we&&!lt&&M.status==="celebrating"&&Me.length>0&&y==="celebrating")vt="proud.webp";else if(!Q&&!de&&!we&&!lt&&K!==0)vt=f%2===0?"running.webp":"happy.webp";else if(!Q&&!de&&!we&&!lt&&!N&&(y==="idle"||y==="bored")){let u=f%16;y==="bored"?vt=u===6||u===7||u===14||u===15?"yawn.webp":"hum.webp":vt=u===5||u===6?"idle-2.webp":u===11||u===12?"idle-3.webp":u===15?"yawn.webp":"idle.webp"}let Ft=!1,qa=(u=>{if(yt!=="default"){let T="skins/"+yt+"/";if(r[T+u])return r[T+u];if(u==="edge_left_peek.webp"&&r[T+"edge_right_peek.webp"])return Ft=!0,r[T+"edge_right_peek.webp"];if(u==="mini.webp"){if(r[T+"compact.webp"])return r[T+"compact.webp"];if(r[T+"idle.webp"])return r[T+"idle.webp"]}if(r[T+"idle.webp"])return r[T+"idle.webp"]}return r[u]?r[u]:u==="edge_left_peek.webp"&&r["edge_right_peek.webp"]?(Ft=!0,r["edge_right_peek.webp"]):u==="mini.webp"?r["compact.webp"]||r["idle.webp"]||"":r["idle.webp"]||I.resolveSprite(u)})(vt),xt=M.status==="praising"&&!de&&!Q,et=["gp-main"];de&&Fe?et.push("gp-dragged"):y==="dizzy"||y==="redhot"?et.push("gp-dizzy"):y==="loaf"?et.push("gp-loaf"):y==="floating"?et.push("gp-floating"):K!==0?et.push("gp-walking"):xt?et.push("gp-praising"):(Q||y==="celebrating"||y==="happy"||y==="coaxed")&&et.push("gp-happy"),ht&&et.push("gp-land"),o!==Ft&&et.push("gp-flip-left");let _a='<svg class="gp-pat-hand" viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><path d="M8 16 C8 10 13 6 19 6 C25 6 29 10 29 15 C29 20 25 23 18 23 C12 23 8 20 8 16 Z" fill="#ffe8dc" stroke="#7c3aed" stroke-width="2"/><path d="M13 13 L13 18 M18 12 L18 18 M23 13 L23 18" stroke="#f472b6" stroke-width="1.8" stroke-linecap="round"/></svg>',Ba=Me.length?Me.slice(0,4).map((u,T)=>{let g=u.status==="praised"||xt&&!u.active,A=g?"chibi/f16.webp":Ha[u.status]||"chibi/f8.webp",J=g?"happy.webp":Aa[u.status]||"thinking.webp",wt=yt!=="default"?r["skins/"+yt+"/"+A]||I.resolveSprite(J)||r[A]||"":r[A]||"",Et=(u.role?u.role+": ":"")+(u.actionText||""),aa=T===0&&D?.subagentLine?D.subagentLine:"";return'<div class="gp-chibi-wrap" title="'+ie(Et)+'">'+(aa?'<div class="gp-chibi-say">'+ie(aa)+"</div>":"")+'<div class="gp-chibi-tip">'+ie(u.actionText||u.role)+'</div><div class="gp-chibi '+(g?"gp-praised":"")+'" style="animation-delay:'+(T*.2).toFixed(2)+'s">'+(g?_a+'<span class="gp-sub-heart">\u2665</span>':"")+'<img src="'+wt+'" alt="sub" /></div></div>'}).join(""):"",Nt=!de&&!Q&&!we&&M.status==="celebrating"&&p.tokenReport!==!1&&!!M.turnTokenReport,Mt=!de&&!Q&&!we&&M.status==="waiting_approval",Ot=!!(D&&!de&&!Q&&!we&&!Mt),Ra=!ne&&(de&&Fe||Q||we||xt||Nt||Mt||Ot),Yt=xt&&!de&&!Q&&!we?M.praiseLine||"\u8F9B\u82E6\u5566\uFF5E\u6478\u6478\u5934\u5938\u5956\u55B5\u2726":Mt?M.actionText||"\u23F3 \u6709\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85 Allow/Reject \u5BA1\u6279\u786E\u8BA4\u55B5\uFF01":Ot?D.text:Nt?M.turnTokenReport:Q&&c?.memory?.quip&&Math.random()<.35?c.memory.quip:Z,Ia=Nt||typeof Yt=="string"&&Yt.indexOf("\u{1F4CA}")>=0?"token":Mt||y==="tired"||y==="redhot"||y==="dizzy"||M.status==="error"?"warn":Q||xt||y==="pat"||y==="coaxed"||y==="praising"||y==="happy"?"praise":"soft";if(Ra){ke();let u=v.style.display==="none",T=String(Yt||"").replace(/\s*✦+/g,"").trim();v.style.display="",v.setAttribute("data-mood",Ia),F.textContent!==T&&(F.textContent=T);let g=Ot&&Array.isArray(D?.chips)?D.chips:[];g.length?($.style.display="",$.innerHTML=g.map(A=>'<button type="button" class="gp-chip" data-amb-id="'+ie(D.id)+'" data-amb-label="'+ie(A.label)+'" data-amb-intent="'+ie(A.intent||A.label)+'">'+ie(A.label)+"</button>").join(""),$.querySelectorAll(".gp-chip").forEach(A=>{A.addEventListener("mousedown",J=>{J.stopPropagation()}),A.addEventListener("click",J=>{J.stopPropagation(),W.unlock(),W.play("CHIME"),A.disabled=!0,ce({type:"ambientChip",utteranceId:A.getAttribute("data-amb-id")||"",chipLabel:A.getAttribute("data-amb-label")||"",chipIntent:A.getAttribute("data-amb-intent")||""})})})):($.style.display="none",$.innerHTML=""),u&&(v.style.animation="none",v.offsetWidth,v.style.animation="")}else v.style.display="none",$.style.display="none",$.innerHTML="";let ea=JSON.stringify({subs:Me,isPraising:xt,subSay:D?.subagentLine||"",skin:yt});ea!==ze&&(ze=ea,Me.length?(z.style.display="",z.innerHTML=Ba):(z.style.display="none",z.innerHTML="")),x.className=et.join(" "),ee.style.display=P>12||de&&Fe?"none":"",de&&Fe||(H.style.display!=="none"&&(H.style.display="none"),le.style.display!==""&&(le.style.display=""));let ta=yt+":"+vt;ta!==Ie&&(Ie=ta,le.src=qa),be?(ge.style.display="",ge.textContent=be):ge.style.display="none",de&&Fe?x.style.transform="rotate("+I.getDragTiltDeg().toFixed(1)+"deg) scale(1.04)":x.style.transform=""},Kt=function(){if(At&&clearTimeout(At),!s())return;let e=wa(c?.settings?.bubbleActivity||"normal");At=setTimeout(()=>{if(!s()){Be();return}try{let p=Date.now(),j=c?.main||{},_=c?.settings||{};if(_.displayMode==="desktop")return;if(_.staticFocusMode){K!==0&&(K=0,q(!0));return}if(!(!St(p)&&ka({isDragging:I.isDragging(),isDropping:We>p,isSleeping:j.status==="sleeping",isChatOpen:ne,isWaitingReply:R,isApprovalActive:j.status==="waiting_approval",isAgentBusy:!!(j.active&&j.status!=="idle"&&j.status!=="bored"),isContextMenuOpen:!1,isHiddenByBlacklist:!1,isSettingsOpen:kt()}))){j.active&&K!==0&&(K=0,q(!0));return}if(he>p||p<S||P>28||N||p-t<1e4)return;if(Math.random()<.25){t=p;let Me=Math.max(40,(xe?.clientWidth||500)-96),me=C>Me*.65?-1:C<36?1:Math.random()<.5?-1:1;K=me,o=me>0;let re=Math.round(32+Math.random()*68),Le=Math.max(18,Math.min(Me,C+me*re)),Q=C-Le;Ee&&(clearInterval(Ee),Ee=null),$e&&(clearTimeout($e),$e=null),q(!0),m.style.transition="transform 1.85s cubic-bezier(0.22, 1, 0.36, 1)",m.style.transform="translate3d("+Q.toFixed(1)+"px,0,0)",Ee=setInterval(()=>{if(!s()||K===0||I.isDragging()){clearInterval(Ee),Ee=null;return}f++,q(!1)},240),$e=setTimeout(()=>{if($e=null,Ee&&(clearInterval(Ee),Ee=null),!s()){Be();return}!I.isDragging()&&K!==0&&(C=Le,m.classList.add("gp-no-trans"),m.style.transition="",m.style.transform="",m.offsetHeight,m.classList.remove("gp-no-trans")),K=0,q(!0)},1900)}else{t=p;let Me=_.tonePreset||"catgirl",me=Tt[Me]||Tt.catgirl,re=Sa(me,oe);oe={lastLine:re.text,lastPose:re.pose},Pe(re.pose||"happy",re.text,5600,"\u266A")}}finally{Kt()}},e)},bt=function(){if(s())try{ce({type:"pageTelemetry",...jt()})}catch{}},Be=function(){if(!Vt){Vt=!0;try{At&&clearTimeout(At)}catch{}try{G&&clearTimeout(G)}catch{}try{Ke&&clearTimeout(Ke)}catch{}try{ve&&clearTimeout(ve)}catch{}try{Se&&clearTimeout(Se)}catch{}try{d&&clearTimeout(d)}catch{}try{Ae&&clearTimeout(Ae)}catch{}try{$e&&clearTimeout($e)}catch{}try{Ee&&clearInterval(Ee)}catch{}try{clearInterval(La)}catch{}try{clearInterval(Ta)}catch{}try{clearInterval(Ca)}catch{}try{window.removeEventListener("focus",bt)}catch{}try{window.removeEventListener("blur",bt)}catch{}try{I.cleanup()}catch{}try{Ut.disconnect()}catch{}try{ae&&ae.removeEventListener("input",Rt,!0)}catch{}try{m.removeAttribute("data-gp-live"),m.remove()}catch{}if(s()){try{document.getElementById(ut)?.remove()}catch{}try{document.getElementById(Lt)?.remove()}catch{}}}};if(window.__geminiComposerPet&&window.__geminiComposerPet.version===Ct)return window.__geminiComposerPet.setState(n),"already-mounted";try{window.__geminiComposerPet?.destroy?.()}catch{}try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(e=>{e.removeAttribute("data-gp-live"),e.remove()})}catch{}let l="gp-"+Math.random().toString(36).slice(2)+"-"+Date.now();window.__geminiComposerPetInst=l;let s=()=>window.__geminiComposerPetInst===l,r=a||{},h=[];setTimeout(()=>{try{for(let e of Object.values(r)){let p=new Image;p.src=e,typeof p.decode=="function"&&p.decode().catch(()=>{}),h.push(p)}}catch{}},80);let b=document.getElementById(Lt);b||(b=document.createElement("style"),b.id=Lt,document.head.appendChild(b)),b.textContent=ia;let m=document.createElement("div");m.id="ag-gemini-pet-dock",m.setAttribute("data-ag-no-i18n",""),m.setAttribute("data-ag-owned","1"),m.setAttribute("data-gp-live","1"),m.setAttribute("data-gp-inst",l);let v=document.createElement("div");v.className="gp-toast",v.style.display="none",v.innerHTML='<div class="gp-toast-row"><span class="gp-toast-dot"></span><span class="gp-toast-txt"></span></div>';let F=v.querySelector(".gp-toast-txt"),U=document.createElement("div");U.className="gp-stage";let z=document.createElement("div");z.className="gp-chibis",z.style.display="none";let x=document.createElement("div");x.className="gp-main",x.title="\u6309\u4F4F\u62D6\u62FD(\u677E\u624B\u81EA\u7136\u4E0B\u843D \xB7 \u6447\u6643\u4F1A\u6655) \xB7 \u5355\u51FB\u8DA3\u5473\u52A8\u4F5C \xB7 \u53CC\u51FB\u6478\u5934 \xB7 \u53F3\u952E\u5207\u6362\u8DB4\u7740/\u7AD9\u7ACB";let ee=document.createElement("div");ee.className="gp-shadow";let le=document.createElement("img");le.alt="Gemini \u5A18";let H=document.createElement("div");H.className="gp-rig",H.style.display="none";let tt=document.createElement("img");tt.className="gp-rig-tail";let Oe=document.createElement("img");Oe.className="gp-rig-legl";let E=document.createElement("img");E.className="gp-rig-legr";let se=document.createElement("img");se.className="gp-rig-body",H.appendChild(tt),H.appendChild(Oe),H.appendChild(E),H.appendChild(se);let Ce=ua({onHop:()=>{W.play("CHIME"),ce({type:"interaction",kind:"props"}),Pe("happy","\u50CF\u7D20\u5C0F\u4F19\u4F34\u548C\u5C0F\u4ED9\u4EBA\u638C\u4E5F\u5728\u8F93\u5165\u6846\u966A\u7740\u4E3B\u4EBA\u55B5\u2726",2400,"\u2726")}}),i=document.createElement("div");i.className="gp-stack",i.style.display="none";let k={default:{accent:"#8FA2FF",soft:"rgba(143, 162, 255, 0.16)",ring:"rgba(143, 162, 255, 0.45)",fg:"#0f172a"},sakura:{accent:"#FF9EBB",soft:"rgba(255, 158, 187, 0.18)",ring:"rgba(255, 158, 187, 0.48)",fg:"#1f1020"},cyber:{accent:"#5EEAD4",soft:"rgba(94, 234, 212, 0.16)",ring:"rgba(94, 234, 212, 0.45)",fg:"#06201e"},moonlight:{accent:"#E8C987",soft:"rgba(232, 201, 135, 0.18)",ring:"rgba(232, 201, 135, 0.48)",fg:"#1e1608"}},w='<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 13V3.5M8 3.5L3.8 7.7M8 3.5L12.2 7.7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',B=document.createElement("div");B.className="gp-chat-pop",B.style.display="none",B.innerHTML='<div class="gp-chat-head"><span class="gp-chat-title"><span class="gp-chat-dot"></span><span class="gp-chat-name">\u539F\u7248\u732B\u5A18</span><span class="gp-chat-aff"></span></span><button type="button" class="gp-chat-close" title="\u6536\u8D77" aria-label="\u6536\u8D77">\xD7</button></div><div class="gp-chat-body">\u70B9\u6211\u804A\u804A\u8FD1\u51B5\uFF0C\u6216\u76F4\u63A5\u8F93\u5165 <code class="gp-cmd">/pat</code> <code class="gp-cmd">/loaf</code> <code class="gp-cmd">/sleep</code></div><form class="gp-chat-form"><input class="gp-chat-input" type="text" placeholder="\u8DDF Gemini \u5A18\u8BF4\u70B9\u5565..." /><button class="gp-chat-send" type="submit" title="\u53D1\u9001" aria-label="\u53D1\u9001">'+w+"</button></form>";let at=B.querySelector(".gp-chat-name"),ot=B.querySelector(".gp-chat-aff"),qe=B.querySelector(".gp-chat-body"),Ye=B.querySelector(".gp-chat-input"),rt=B.querySelector(".gp-chat-form"),X=B.querySelector(".gp-chat-send");for(let e of["mousedown","click","dblclick","contextmenu"])B.addEventListener(e,p=>{p.stopPropagation()});Ye?.addEventListener("input",pt);let ge=document.createElement("span");ge.className="gp-fx",ge.style.display="none";let $=document.createElement("div");$.className="gp-chips",$.style.display="none",v.appendChild($);let je=!1,Ve="",ue="",G=null;v.addEventListener("mouseenter",()=>{je=!0}),v.addEventListener("mouseleave",()=>{je=!1}),x.appendChild(ee),x.appendChild(le),x.appendChild(H),x.appendChild(ge),U.appendChild(z),U.appendChild(Ce),U.appendChild(x),m.appendChild(i),m.appendChild(B),m.appendChild(v),m.appendChild(U);let Ie="",ze="",He="",De=new Map,c=n,W=va({isEnabled:()=>c?.settings?.soundEnabled!==!1}),ne=!1,Xe="",Ge="",R=!1,V="",oe={lastLine:"",lastPose:""},he=0,Se=null,fe=!1,C=54,P=0,N="",O="",ye="",it="",S=0,ve=null,_e="",Qe="",Je=0,Ae=null,K=0,We=0,d=null,o=!1,te="",xe=null,ae=null,L=[],t=Date.now(),f=0,Y=600,ct="",ft=0,Ke=null,$e=null,Ee=null,Ze=null,qt=null,_t=!1,Ht=0,I=null,mt=null;v.addEventListener("mousedown",e=>{e.stopPropagation(),mt={x:e.clientX,y:e.clientY}}),v.addEventListener("click",e=>{if(e.stopPropagation(),!(I.isDragging()||c?.main?.status==="waiting_approval")){if(mt&&Math.hypot(e.clientX-mt.x,e.clientY-mt.y)>=5){mt=null;return}mt=null,Gt(!ne)}}),B.addEventListener("mousedown",e=>e.stopPropagation()),B.addEventListener("click",e=>e.stopPropagation()),B.querySelector(".gp-chat-close")?.addEventListener("click",e=>{e.stopPropagation(),Gt(!1)}),rt?.addEventListener("submit",e=>{e.preventDefault(),e.stopPropagation();let p=String(Ye?.value||"").trim();!p||R||(W.unlock(),R=!0,V="",K!==0&&(Ee&&(clearInterval(Ee),Ee=null),$e&&(clearTimeout($e),$e=null),K=0,m.style.transition="",m.style.transform=""),Ae&&(clearTimeout(Ae),Ae=null),_e="",Qe="",Je=0,X&&(X.disabled=!0),qe&&(qe.textContent="\u6211: "+p+`

Gemini \u5A18: \u2026`),Ye&&(Ye.value=""),pt(),q(!0),ce({type:"chatSend",sessionId:Xe||void 0,message:p}))}),I=ma({dock:m,mainEl:x,mainImgEl:le,shadowEl:ee,rigEl:H,rigTailEl:tt,rigLegLEl:Oe,rigLegREl:E,rigBodyEl:se,toastEl:v,toastTxtEl:F,fxEl:ge,sprites:r,getState:()=>c,isAlive:s,getCustomRight:()=>C,setCustomRight:e=>{C=e},getCustomLift:()=>P,setCustomLift:e=>{P=e},getManualPose:()=>N,setManualPose:e=>{N=e},getFlipLeft:()=>o,setFlipLeft:e=>{o=e},setWalkingDir:e=>{K=e},getCurrentAnchor:()=>xe,setLastActivityAt:e=>{t=e},getLastMainFile:()=>Ie,setLastMainFile:e=>{Ie=e},getQuotaInfo:()=>Ze,render:e=>q(e),setTempReaction:Pe,triggerHeadpat:Ea,onSound:e=>W.play(e),onInteraction:(e,p)=>ce({type:"interaction",kind:e,detail:p}),onAmbientPoke:e=>ce({type:"ambientPoke",kind:e}),isAiActive:()=>St(),onLandBounce:e=>{W.play("BOING"),d&&(clearTimeout(d),d=null),We=Date.now()+e,q(!0),d=setTimeout(()=>{d=null,We=0,s()&&q(!0)},e+20)}});let dt=null;dt=ya({getState:()=>c,sendCmd:ce,getQuotaThreshold:Wt,getQuotaInfo:()=>Ze,reEvaluateQuota:()=>{_t=!1,qt&&It(qt)},getManualPose:()=>N,setManualPose:e=>{N=e,P=0},resetPetPosition:()=>{C=54,P=0,N="",O="",S=0},render:e=>q(e)});let La=setInterval(()=>{if(!s()){Be();return}if((c?.settings||{}).displayMode==="desktop"||I.isDragging()||St()||ne||he>Date.now()||Date.now()<S||N)return;((c?.main?.status||"idle")==="idle"||K!==0)&&(f++,q(!1))},850),At=null;Kt();let Ut=new MutationObserver(()=>{if(!s()){Be();return}Xt(),m.isConnected||q(!0),!I.isDragging()&&kt()&&dt.ensureSettingsMounted()});Ut.observe(document.body,{childList:!0,subtree:!0});async function zt(){let e=await pa();e&&It(e)}let Ta=setInterval(()=>{if(!s()){Be();return}zt()},15e3);setTimeout(()=>{if(!s()){Be();return}zt()},1500);let Ca=setInterval(bt,2500);window.addEventListener("focus",bt),window.addEventListener("blur",bt),setTimeout(bt,600);let Vt=!1,Qt=0,Jt=0;return window.__geminiComposerPet={version:Ct,setState(e){if(!s()){Be();return}if(I.isDragging()){c=e;return}c=e;let p=Date.now();e?.visionResult?.ts&&e.visionResult.ts!==Qt?(Qt=e.visionResult.ts,Pe("vision",e.visionResult.text,8e3,"\u{1F440}")):e?.energy?.breakDue&&p-Jt>6e5?(Jt=p,Pe("pomodoro","\u4E3B\u4EBA\u5DF2\u7ECF\u8FDE\u7EED\u4E13\u6CE8 "+e.energy.workMinutes+" \u5206\u949F\u5566\uFF0C\u8D77\u8EAB\u559D\u53E3\u6C34\u4F38\u4E2A\u61D2\u8170\u55B5\u{1F4A7}",7500,"\u{1F4A7}")):q(!1),kt()&&dt.ensureSettingsMounted()},setPose(e){return N=e||"",P=0,q(!0),N},playAction(e){return e==="drink"?Pe("drink","\u5428\u5428\u5428\uFF5E\u8865\u6EE1\u80FD\u91CF\u7EE7\u7EED\u5E72\u6D3B\uFF01",3200,"\u{1F4A7}"):e==="stretch"?Pe("stretch","\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726"):e==="dizzy"?Pe("dizzy","\u55B5\u545C\u545C\u2026\u6655\u5934\u8F6C\u5411\u4E86 >_<",3600,"\u{1F4AB}"):e==="loaf"?(N="loaf",P=0,O="",S=0,q(!0)):e==="stand"&&(C=54,N="",P=0,O="",S=0,I.setShakeScore(0),m.style.transform="",m.style.transition="",q(!0)),!0},mountSettings(){return dt.ensureSettingsMounted()},checkQuota(e){return e?It(e):zt().then(()=>Ze)},onChatEvent(e){if(!(!s()||!e||typeof e!="object")){if(e.type==="start"){!Xe&&e.sessionId&&(Xe=e.sessionId),e.requestId&&(Ge=e.requestId);return}if(!(e.sessionId&&Xe&&e.sessionId!==Xe)&&!(e.requestId&&Ge&&e.requestId!==Ge))if(e.type==="mood"&&e.mood)Pt(e.mood,V||"\u2026",6500),W.play(e.mood==="redhot"||e.mood==="puffed"?"ANGRY":"CHIME");else if(e.type==="delta"&&e.text)V+=e.text,qe&&(qe.textContent=V);else if(e.type==="done"){R=!1,X&&(X.disabled=!1);let p=String(e.text||V||"").trim();qe&&p&&(qe.textContent=p),e.mood&&p?Pt(e.mood,p,5600):q(!0),W.play("SPARKLE")}else e.type==="error"&&(R=!1,X&&(X.disabled=!1),qe&&(qe.textContent="\u521A\u521A\u8D70\u795E\u4E86\u4E00\u4E0B\uFF0C\u518D\u8BF4\u4E00\u904D\u597D\u4E0D\u597D\u55B5~"),Pt("","",0))}},getTelemetry(){return jt()},tryClickApproval(e,p="approval"){return ga(e,p)},getDebugState(){return{version:Ct,spriteCount:Object.keys(r).length,dockCount:document.querySelectorAll("#ag-gemini-pet-dock").length,customRightPx:C,customLiftPx:P,manualPose:N,tempMood:O,shakeScore:I.getShakeScore(),dragging:I.isDragging(),quotaInfo:Ze}},destroy:Be},q(!0),kt()&&dt.ensureSettingsMounted(),"mounted"}catch(l){return"err:"+String(l&&l.stack?l.stack:l)}}if(typeof window<"u"&&window.__GP_BOOT_STATE__){let a=Ga(window.__GP_BOOT_SPRITES__,window.__GP_BOOT_STATE__);window.__GP_BOOT_RESULT__=a}})();
