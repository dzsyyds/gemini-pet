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
  0% { opacity: 0; transform: translateY(7px) scale(0.86); }
  65% { opacity: 1; transform: translateY(-2px) scale(1.03); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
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
  font-family: "PingFang SC", "Microsoft YaHei UI", "Segoe UI", system-ui, sans-serif;
  will-change: transform;
  transition: bottom 0.28s cubic-bezier(0.36, 0, 0.88, 0.44), right 0.28s ease-out;
}
#ag-gemini-pet-dock.gp-no-trans, #ag-gemini-pet-dock.gp-no-trans * { transition: none !important; }
#ag-gemini-pet-dock[data-hidden="1"],
#ag-gemini-pet-dock:not([data-gp-live="1"]) { display: none !important; }
#ag-gemini-pet-dock .gp-toast {
  --gp-b-bg1: rgba(41, 26, 72, 0.97);
  --gp-b-bg2: rgba(24, 21, 52, 0.98);
  --gp-b-bd: rgba(216, 180, 254, 0.78);
  --gp-b-tx: #fdf4ff;
  --gp-b-glow: rgba(192, 132, 252, 0.3);
  --gp-ear-fill: #2f1e54;
  --gp-ear-in: #f9a8d4;
  --gp-spark: #fde047;
  position: relative;
  pointer-events: none;
  max-width: 286px;
  background: linear-gradient(135deg, var(--gp-b-bg1), var(--gp-b-bg2));
  backdrop-filter: blur(12px) saturate(1.3);
  color: var(--gp-b-tx);
  border: 1.5px solid var(--gp-b-bd);
  border-radius: 16px 16px 14px 16px;
  padding: 6px 12px;
  margin-bottom: 10px;
  box-shadow:
    0 6px 18px rgba(15, 10, 34, 0.45),
    0 0 14px var(--gp-b-glow),
    inset 0 1px 0 rgba(255, 255, 255, 0.24);
  font-size: 11px;
  font-weight: 500;
  line-height: 1.42;
  letter-spacing: 0.01em;
  font-variant-numeric: tabular-nums;
  white-space: normal;
  word-break: break-word;
  overflow: visible;
  transform-origin: calc(100% - 28px) bottom;
  animation: gpToastPop 0.26s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}
#ag-gemini-pet-dock .gp-toast[data-mood="praise"] {
  --gp-b-bg1: rgba(74, 25, 66, 0.97);
  --gp-b-bg2: rgba(45, 21, 58, 0.98);
  --gp-b-bd: rgba(249, 168, 212, 0.85);
  --gp-b-tx: #fff1f2;
  --gp-b-glow: rgba(244, 114, 182, 0.36);
  --gp-ear-fill: #4f1a48;
  --gp-ear-in: #fda4af;
  --gp-spark: #fbcfe8;
}
#ag-gemini-pet-dock .gp-toast[data-mood="token"] {
  --gp-b-bg1: rgba(30, 32, 74, 0.97);
  --gp-b-bg2: rgba(22, 24, 58, 0.98);
  --gp-b-bd: rgba(125, 211, 252, 0.82);
  --gp-b-tx: #f0f9ff;
  --gp-b-glow: rgba(56, 189, 248, 0.32);
  --gp-ear-fill: #222456;
  --gp-ear-in: #f472b6;
  --gp-spark: #fde68a;
}
#ag-gemini-pet-dock .gp-toast[data-mood="warn"] {
  --gp-b-bg1: rgba(76, 26, 40, 0.97);
  --gp-b-bg2: rgba(54, 21, 30, 0.98);
  --gp-b-bd: rgba(251, 191, 36, 0.86);
  --gp-b-tx: #fffbeb;
  --gp-b-glow: rgba(251, 146, 60, 0.36);
  --gp-ear-fill: #541d2c;
  --gp-ear-in: #fdba74;
  --gp-spark: #fde047;
}
#ag-gemini-pet-dock .gp-toast-ears {
  position: absolute;
  top: -9px;
  right: 16px;
  width: 36px;
  height: 11px;
  pointer-events: none;
  overflow: visible;
}
#ag-gemini-pet-dock .gp-toast-ears .ear-out {
  fill: var(--gp-ear-fill);
  stroke: var(--gp-b-bd);
  stroke-width: 1.5;
  stroke-linejoin: round;
}
#ag-gemini-pet-dock .gp-toast-ears .ear-in {
  fill: var(--gp-ear-in);
  opacity: 0.92;
}
#ag-gemini-pet-dock .gp-toast-ears .spark {
  fill: var(--gp-spark);
}
#ag-gemini-pet-dock .gp-toast-tail {
  position: absolute;
  bottom: -7.5px;
  right: 26px;
  width: 16px;
  height: 10px;
  pointer-events: none;
  overflow: visible;
}
#ag-gemini-pet-dock .gp-toast-tail .tail-fill {
  fill: var(--gp-b-bg2);
}
#ag-gemini-pet-dock .gp-toast-tail .tail-stroke {
  fill: none;
  stroke: var(--gp-b-bd);
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
#ag-gemini-pet-dock .gp-toast-txt {
  position: relative;
  display: block;
}
#ag-gemini-pet-dock .gp-stage {
  display: flex;
  align-items: flex-end;
  gap: 3px;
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
  transition: transform 0.14s ease-out;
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
  margin-top: 12px;
  border: 1px solid rgba(139, 92, 246, 0.28);
  border-radius: 10px;
  padding: 12px 14px;
  background: rgba(124, 58, 237, 0.05);
  font-family: "Segoe UI", "Microsoft YaHei", system-ui, sans-serif;
}
#ag-gemini-pet-settings-sec .gps-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
}
#ag-gemini-pet-settings-sec .gps-title {
  font-size: 13px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 6px;
}
#ag-gemini-pet-settings-sec .gps-meta {
  font-size: 11px;
  opacity: 0.72;
}
#ag-gemini-pet-settings-sec .gps-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 0;
  border-top: 1px solid rgba(148, 163, 184, 0.16);
}
#ag-gemini-pet-settings-sec .gps-label {
  font-size: 12.5px;
  font-weight: 600;
}
#ag-gemini-pet-settings-sec .gps-desc {
  font-size: 11px;
  opacity: 0.72;
  margin-top: 2px;
}
#ag-gemini-pet-settings-sec .gps-seg {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 2px;
  border-radius: 8px;
  border: 1px solid rgba(148, 163, 184, 0.28);
  background: rgba(15, 23, 42, 0.18);
  flex-shrink: 0;
}
#ag-gemini-pet-settings-sec .gps-btn {
  border: none;
  background: transparent;
  color: inherit;
  font-size: 11.5px;
  padding: 4px 10px;
  border-radius: 6px;
  cursor: pointer;
  opacity: 0.78;
  transition: background 0.14s ease, opacity 0.14s ease, color 0.14s ease;
}
#ag-gemini-pet-settings-sec .gps-btn:hover {
  opacity: 1;
  background: rgba(139, 92, 246, 0.2);
}
#ag-gemini-pet-settings-sec .gps-btn.active {
  opacity: 1;
  background: #7c3aed;
  color: #fff;
  font-weight: 600;
}
#ag-gemini-pet-settings-sec .gps-num {
  width: 40px;
  border: none;
  border-radius: 6px;
  background: rgba(148, 163, 184, 0.16);
  color: inherit;
  font-size: 11.5px;
  padding: 3px 4px;
  text-align: center;
  outline: none;
}
#ag-gemini-pet-settings-sec .gps-unit {
  font-size: 11px;
  opacity: 0.72;
  padding-right: 4px;
  align-self: center;
}
#ag-gemini-pet-settings-sec .gps-col {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}
#ag-gemini-pet-settings-sec .gps-select,
#ag-gemini-pet-settings-sec .gps-input,
#ag-gemini-pet-settings-sec .gps-textarea {
  background: rgba(15, 23, 42, 0.35);
  color: inherit;
  border: 1px solid rgba(148, 163, 184, 0.34);
  border-radius: 6px;
  font-size: 11.5px;
  padding: 4px 8px;
  outline: none;
  font-family: inherit;
}
#ag-gemini-pet-settings-sec .gps-textarea {
  width: 100%;
  min-height: 46px;
  resize: vertical;
  box-sizing: border-box;
}
#ag-gemini-pet-settings-sec .gps-inline {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
}
#ag-gemini-pet-settings-sec .gps-facts {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 4px;
}
#ag-gemini-pet-settings-sec .gps-fact-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 10.5px;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(124, 58, 237, 0.16);
  border: 1px solid rgba(167, 139, 250, 0.35);
}
#ag-gemini-pet-settings-sec .gps-fact-del {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-size: 11px;
  padding: 0 2px;
  opacity: 0.75;
}
#ag-gemini-pet-settings-sec .gps-fact-del:hover { opacity: 1; color: #fb7185; }
#ag-gemini-pet-settings-sec .gps-danger {
  color: #fda4af;
}
#ag-gemini-pet-dock .gp-toast {
  pointer-events: auto;
  cursor: pointer;
}
#ag-gemini-pet-dock .gp-chat-pop {
  position: relative;
  width: 278px;
  background: rgba(20, 15, 44, 0.96);
  color: #f5f3ff;
  border: 1.5px solid #38bdf8;
  border-radius: 12px;
  padding: 7px 9px;
  margin-bottom: 5px;
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.45);
  pointer-events: auto;
  font-family: "Segoe UI", "Microsoft YaHei", system-ui, sans-serif;
  z-index: 2;
}
#ag-gemini-pet-dock .gp-chat-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 10.5px;
  margin-bottom: 5px;
  color: #bae6fd;
}
#ag-gemini-pet-dock .gp-chat-close {
  border: none;
  background: rgba(139, 92, 246, 0.28);
  color: #f5f3ff;
  border-radius: 5px;
  padding: 1px 6px;
  font-size: 10.5px;
  cursor: pointer;
}
#ag-gemini-pet-dock .gp-chat-body {
  max-height: 110px;
  overflow-y: auto;
  font-size: 11.5px;
  line-height: 1.4;
  color: #e0f2fe;
  margin-bottom: 6px;
  user-select: text;
  white-space: pre-wrap;
  word-break: break-word;
}
#ag-gemini-pet-dock .gp-chat-form {
  display: flex;
  gap: 4px;
}
#ag-gemini-pet-dock .gp-chat-input {
  flex: 1;
  min-width: 0;
  background: rgba(15, 23, 42, 0.85);
  color: #f8fafc;
  border: 1px solid rgba(56, 189, 248, 0.48);
  border-radius: 7px;
  padding: 4px 7px;
  font-size: 11px;
  outline: none;
}
#ag-gemini-pet-dock .gp-chat-send {
  border: none;
  background: #0284c7;
  color: #fff;
  border-radius: 7px;
  padding: 4px 9px;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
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
  gap: 5px;
  margin-top: 5px;
}
#ag-gemini-pet-dock .gp-chip {
  pointer-events: auto;
  border: 1px solid rgba(167, 139, 250, 0.55);
  background: rgba(124, 58, 237, 0.24);
  color: #f5f3ff;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 600;
  padding: 2px 8px;
  cursor: pointer;
  transition: background 0.14s ease, transform 0.12s ease;
}
#ag-gemini-pet-dock .gp-chip:hover {
  background: rgba(139, 92, 246, 0.48);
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
