(()=>{var oe="ag-gemini-pet-composer-css",ke=`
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
`;var Qt="ag-gemini-pet-settings-sec",We=new Set(["Appearance","\u5916\u89C2","\u5916\u89C0","\u5916\u89B3","General","\u901A\u7528","\u4E00\u822C"]);function Se(){let i=Array.from(document.querySelectorAll('[data-testid="agent-input-box"] .surface-composer-card')).filter(n=>!n.closest('[data-testid="subagent-tab-conversation"]')),a=i.find(n=>n.offsetWidth>0&&n.offsetHeight>0);if(a||i[0])return a||i[0];let u=Array.from(document.querySelectorAll('[data-testid="agent-input-box"]')).filter(n=>!n.closest('[data-testid="subagent-tab-conversation"]'));return u.find(n=>n.offsetWidth>0&&n.offsetHeight>0)||u[0]||null}function Ae(i){return i?i.closest('[data-testid="agent-input-box"]')||i:null}function Vt(){return!!document.querySelector('[role="dialog"]')}function Ee(){let i=null;for(let n of document.querySelectorAll('[role="dialog"] h2'))if(We.has((n.textContent||"").trim())&&(i=n.closest("div.p-6")||n.parentElement?.parentElement,i))break;if(!i)return null;let a=Array.from(i.querySelectorAll("div.space-y-2")).filter(n=>!n.id.startsWith("ag-cs-")&&n.id!==Qt&&!n.parentElement?.closest("div.space-y-2")),u=a[a.length-1];return{panel:i,mountParent:u?.parentElement||i}}async function Pe(){try{let i=null;return typeof window.agPulseHost?.getMetrics=="function"&&(i=await window.agPulseHost.getMetrics({force:!1}).catch(()=>null)),!i&&typeof window.__agPrismMetricsBridge?.getMetrics=="function"&&(i=await window.__agPrismMetricsBridge.getMetrics({force:!1}).catch(()=>null)),i}catch{return null}}var Ke=/^(Allow|Approve|Run|Accept|Proceed|允许|同意|批准|继续执行)(\s.*)?$/i,Ue=/^(Reject|Deny|Cancel|Decline|拒绝|取消)(\s.*)?$/i;function Xe(i){if(!i||i.disabled||i.closest("#ag-gemini-pet-dock")||i.closest('[role="dialog"]'))return!1;let a=i.getBoundingClientRect();return a.width>8&&a.height>8}function Me(){try{let i=Array.from(document.querySelectorAll("button")).filter(Xe),a=i.filter(v=>Ke.test((v.textContent||"").trim())),u=i.filter(v=>Ue.test((v.textContent||"").trim())),n=[];for(let v of a){let x=v.parentElement?.parentElement||v.parentElement,c=u.find(S=>x&&x.contains(S));c&&n.push({allowBtn:v,rejectBtn:c})}if(n.length===1)return{found:!0,unique:!0,allowBtn:n[0].allowBtn,rejectBtn:n[0].rejectBtn,allowLabel:(n[0].allowBtn.textContent||"").trim().slice(0,24),rejectLabel:(n[0].rejectBtn.textContent||"").trim().slice(0,24)};if(n.length>1)return{found:!0,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}catch{}return{found:!1,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}function Le(i){let a=Me();if(!a.found||!a.unique)return{clicked:!1,reason:a.found?"not_unique":"not_found"};let u=i==="reject"?a.rejectBtn:a.allowBtn;if(!u||u.disabled)return{clicked:!1,reason:"disabled"};try{return u.click(),{clicked:!0}}catch{return{clicked:!1,reason:"click_error"}}}function ue(){let i=Me(),a=0;try{let u=document.querySelectorAll('[data-testid*="approval" i], [aria-label*="Waiting" i], [aria-label*="Approval" i]');for(let n of u)!n.closest("#ag-gemini-pet-dock")&&n.offsetWidth>0&&n.offsetHeight>0&&(a+=1)}catch{}return{hasFocus:typeof document.hasFocus=="function"?document.hasFocus():!0,title:document.title||"",visibleApproval:{found:i.found,unique:i.unique,allowLabel:i.allowLabel,rejectLabel:i.rejectLabel},sidebarPendingCount:a}}function Te({onHop:i}){let a=document.createElement("div");return a.className="gp-props",a.title="\u50CF\u7D20\u5C0F\u4F19\u4F34 & \u5C0F\u4ED9\u4EBA\u638C\u76C6\u683D \xB7 \u70B9\u4E00\u70B9\u4E00\u8D77\u8E66\u54D2\u55B5",a.innerHTML='<svg class="gp-pix-buddy" viewBox="0 0 18 14" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="11" height="8" fill="#d97757" /><rect x="1" y="6" width="2" height="1" fill="#d97757" /><rect x="2" y="7" width="1" height="1" fill="#d97757" /><rect x="1" y="8" width="2" height="1" fill="#d97757" /><rect x="14" y="7" width="3" height="2" fill="#d97757" /><rect x="6" y="4" width="1" height="3" fill="#18181b" /><rect x="10" y="4" width="1" height="3" fill="#18181b" /><rect x="4" y="10" width="1" height="4" fill="#d97757" /><rect x="6" y="10" width="1" height="4" fill="#d97757" /><rect x="10" y="10" width="1" height="4" fill="#d97757" /><rect x="12" y="10" width="1" height="4" fill="#d97757" /></svg><div class="gp-pix-catwrap"><svg class="gp-pix-cat" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="1" width="1" height="2" fill="#9b7ede" /><rect x="3" y="2" width="1" height="1" fill="#9b7ede" /><rect x="11" y="1" width="1" height="2" fill="#9b7ede" /><rect x="10" y="2" width="1" height="1" fill="#9b7ede" /><rect x="2" y="3" width="10" height="8" fill="#9b7ede" /><rect x="4" y="5" width="1" height="3" fill="#18181b" /><rect x="9" y="5" width="1" height="3" fill="#18181b" /><rect x="12" y="9" width="2" height="1" fill="#8b5cf6" /><rect x="13" y="4" width="1" height="5" fill="#8b5cf6" /><rect x="3" y="11" width="1" height="4" fill="#9b7ede" /><rect x="5" y="11" width="1" height="4" fill="#9b7ede" /><rect x="8" y="11" width="1" height="4" fill="#9b7ede" /><rect x="10" y="11" width="1" height="4" fill="#9b7ede" /></svg><svg class="gp-pix-cactus" viewBox="0 0 10 12" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="2" height="6" fill="#4ade80" /><rect x="5" y="3" width="1" height="5" fill="#86efac" /><rect x="1" y="4" width="1" height="3" fill="#4ade80" /><rect x="2" y="6" width="1" height="1" fill="#4ade80" /><rect x="7" y="5" width="1" height="2" fill="#22c55e" /><rect x="6" y="6" width="1" height="1" fill="#22c55e" /><rect x="1" y="8" width="8" height="1" fill="#a16207" /><rect x="2" y="9" width="6" height="2" fill="#854d0e" /><rect x="3" y="11" width="4" height="1" fill="#713f12" /></svg></div>',a.addEventListener("click",u=>{u.stopPropagation(),a.classList.remove("gp-props-hop"),a.offsetWidth,a.classList.add("gp-props-hop"),setTimeout(()=>a.classList.remove("gp-props-hop"),520),typeof i=="function"&&i()}),a}var qe=["\u55B5\uFF01\uFF1F\u5E72\u561B\u7A81\u7136\u6233\u6211\u5440\uFF5E","\uFF08\u8033\u6735\u6296\u4E86\u6296\uFF09\u5728\u5F85\u547D\u5462\u55B5\u2726","\u8981\u6478\u5934\u8BF7\u53CC\u51FB\uFF0C\u8981\u6362\u5730\u65B9\u5C31\u62CE\u8D77\u6211\u62D6\u8D70\u55B5\uFF5E","\u266A \u5C3E\u5DF4\u501F\u4F60\u634F\u4E00\u79D2\uFF0C\u4E0D\u8BB8\u62FD\u592A\u7528\u529B\uFF01","\u4E3B\u4EBA\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8BB0\u5F97\u591A\u559D\u6C34\u55B5\u{1F4A7}"];function Ce({dock:i,mainEl:a,mainImgEl:u,shadowEl:n,rigEl:v,rigTailEl:x,rigLegLEl:c,rigLegREl:S,rigBodyEl:q,toastEl:M,toastTxtEl:f,fxEl:C,sprites:Y,getState:j,isAlive:s,getCustomRight:Lt,setCustomRight:p,getCustomLift:w,setCustomLift:xt,getManualPose:zt,setManualPose:J,getFlipLeft:H,setFlipLeft:Bt,setWalkingDir:F,getCurrentAnchor:Tt,setLastActivityAt:Dt,getLastMainFile:kt,setLastMainFile:lt,getQuotaInfo:St,render:Rt,setTempReaction:Z,triggerHeadpat:It,onLandBounce:m,onSound:_,onInteraction:I}){let K=!1,U=!1,mt=0,ct=0,At=54,gt=0,wt=0,z=0,L=0,k=0,P=0,nt=0,$=0,B="",X=440,bt=0,D=0,tt=null,e=null,r=0,o="";function dt(){let g=j()?.settings?.skin;return g&&g!=="default"?g:"default"}function et(g){let l=dt();return l!=="default"&&Y["skins/"+l+"/"+g]||Y[g]||Y["idle.webp"]||""}function Q(g){let l=dt();!g&&l===o||(o=l,B="",x.src=et("rig-tail.webp"),c.src=et("rig-leg-l.webp"),S.src=et("rig-leg-r.webp"),q.src=et("rig-body.webp"))}Q(!0);function Jt(g){if($>=9)return{key:"redhot",file:"redhot.webp",toast:"\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",fx:"\u{1F4A2}",useRig:!1};if($>=5)return{key:"dizzy",file:"dizzy.webp",toast:"\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",fx:"\u{1F4AB}",useRig:!1};if(g-L<220)return{key:"surprised",file:"surprised.webp",toast:"\u55B5\uFF01\uFF1F\u7A81\u7136\u88AB\u4E3B\u4EBA\u62CE\u8D77\u6765\u4E86\uFF01",fx:"\u2757",useRig:!1};let l=(g-L-220)%1050>560;return{key:l?"rig-squint":"rig-open",file:l?"rig-body-squint.webp":"rig-body.webp",toast:l?"\u545C\u54C7\u54C7\u5FEB\u653E\u624B\u561B\uFF1E\uFE4F\uFF1C\uFF08\u5C0F\u811A\u4E71\u8E6C\u4E2D\uFF09":"\u88AB\u4E3B\u4EBA\u63D0\u6E9C\u8D77\u6765\u5566\u55B5\uFF01\u5FEB\u653E\u6211\u56DE\u53BB\uFF5E\u{1F4A6}",fx:l?"\u{1F4A2}":"\u{1F4A6}",useRig:!0}}function Ft(){if(bt=0,!K||!U)return;Q(!1);let g=Date.now(),l=Jt(g),qt=dt(),Et=!!et("rig-body.webp");i.style.transform="translate3d("+wt.toFixed(1)+"px,"+z.toFixed(1)+"px,0)",a.style.transform="rotate("+nt.toFixed(1)+"deg) scale(1.05)",l.useRig&&Et?(u.style.display!=="none"&&(u.style.display="none"),v.style.display!==""&&(v.style.display=""),u.style.transform=""):(v.style.display!=="none"&&(v.style.display="none"),u.style.display!==""&&(u.style.display=""),u.style.transform=H()?"scaleX(-1)":"");let ot=qt+":"+l.key;if(ot!==B){B=ot;let R=et(l.file);l.useRig&&R?q.src=R:R&&(lt(qt+":"+l.file),u.src=R),M.style.display="",M.setAttribute("data-mood",l.key==="redhot"||l.key==="dizzy"?"warn":l.useRig?"praise":"soft"),f.textContent=l.toast,l.fx?(C.style.display="",C.textContent=l.fx):C.style.display="none"}}let te=g=>{g.button===0&&(g.preventDefault(),g.stopPropagation(),tt&&(clearTimeout(tt),tt=null),i.style.transition="",i.style.transform="",K=!0,U=!1,mt=g.clientX,ct=g.clientY,wt=0,z=0,k=g.clientX,P=0,nt=0,$=0,At=Lt(),gt=w(),X=Math.max(20,(Tt()?.clientWidth||520)-84),L=Date.now(),Dt(L),F(0))},st=g=>{if(!K)return;let l=g.clientX-mt,qt=g.clientY-ct;if(!U&&Math.hypot(l,qt)>4){U=!0,i.classList.add("gp-no-trans"),B="",a.className="gp-main gp-dragged",n.style.display="none";try{_?.("BOING")}catch{}try{I?.("drag")}catch{}D||(D=setInterval(()=>{if(!s()||!K||!U){clearInterval(D),D=0;return}Ft()},65))}if(!U)return;let Et=Math.max(4,Math.min(X,At-l)),ot=Math.max(-16,Math.min(260,gt-qt));wt=At-Et,z=-(ot-gt);let R=g.clientX-k;k=g.clientX,Math.abs(R)>7&&Math.abs(P)>7&&R>0!=P>0?$=Math.min(14,$+2):Math.abs(R)<2&&($=Math.max(0,$-.15)),Math.abs(R)>2&&(P=R,Bt(R<-3)),nt=Math.max(-24,Math.min(24,-R*.85)),Ft()},Ot=()=>{if(!K)return;bt&&(cancelAnimationFrame(bt),bt=0),D&&(clearInterval(D),D=0);let g=U,l=Math.max(20,(Tt()?.clientWidth||520)-84),qt=Math.max(4,Math.min(l,At-wt)),Et=Math.max(-16,Math.min(260,gt-z));if(K=!1,U=!1,B="",nt=0,!g){i.classList.remove("gp-no-trans"),e&&clearTimeout(e),e=setTimeout(()=>{e=null;let ot=j(),R=St(),Gt=r%5;if(r++,Gt===0)Z("drink","\u5428\u5428\u5428\uFF5E\u51B0\u5976\u8336\u5145\u80FD\u55B5\u{1F4A7}",3200,"\u{1F4A7}");else if(Gt===1)Z("stretch","\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726");else if(Gt===2&&(R||ot?.main?.turnTokenReport)){let Wt=ot?.main?.turnTokenReport?ot.main.turnTokenReport+(R?" | "+R.summaryText:""):"\u{1F50B} "+R.summaryText;Z(R?.isLow?"tired":"happy",Wt,4e3,"\u{1F4CA}")}else if(Gt===3)Z("puffed","\u54FC\uFF01\u522B\u8001\u6233\u4EBA\u5BB6\u8138\u988A\u561B\u8981\u9F13\u5305\u4E86\u55B5(\uFF61\u2022\u02C7\u2038\u02C7\u2022\uFF61)",2800,"\u{1F4A2}");else{let Wt=qe[Math.floor(Math.random()*qe.length)];Z("surprised",Wt,2400,"\u2726")}try{_?.("CHIME")}catch{}try{I?.("poke")}catch{}},230);return}if(p(qt),xt(0),wt=0,z=0,$>=8){try{_?.("ANGRY")}catch{}try{I?.("shake_redhot")}catch{}Z("redhot","\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u5FEB\u53CC\u51FB\u6478\u5934\u624D\u6D88\u6C14\u55B5\uFF01\uFF01",6e3,"\u{1F4A2}")}else if($>=5){try{_?.("ANGRY")}catch{}try{I?.("shake_dizzy")}catch{}Z("dizzy","\u6655\u4E4E\u4E4E\u7684\u2026\u53CC\u51FB\u6478\u5934\u5E2E\u6211\u9192\u9192\u795E\u55B5 >_<",4800,"\u{1F4AB}")}else Rt(!0);if(Et!==0){let ot=Math.round(Math.min(480,Math.max(180,140+Math.abs(Et)*1.4)));i.classList.add("gp-no-trans"),i.style.transform="translate3d(0px,"+(-Et).toFixed(1)+"px,0)",i.offsetHeight,i.classList.remove("gp-no-trans"),i.style.transition="transform "+ot+"ms cubic-bezier(0.36, 0, 0.88, 0.44)",i.style.transform="translate3d(0px,0px,0)",tt&&clearTimeout(tt),tt=setTimeout(()=>{tt=null,i.style.transition="",i.style.transform="",m(480)},ot)}else i.classList.remove("gp-no-trans"),i.style.transform="",m(420)};return a.addEventListener("mousedown",te),a.addEventListener("contextmenu",g=>{g.preventDefault(),g.stopPropagation();let l=zt()==="loaf"?"":"loaf";J(l),xt(0),Dt(Date.now());try{I?.(l==="loaf"?"loaf":"stand")}catch{}Z(l==="loaf"?"loaf":"happy",l==="loaf"?"\u8DB4\u5728\u8F93\u5165\u6846\u8FB9\u4E0A\u6B47\u4F1A\u513F\u55B5\uFF5E":"\u7AD9\u8D77\u6765\u4F38\u5C55\u4E00\u4E0B\u55B5\u2726",1800,"\u2726")}),a.addEventListener("dblclick",g=>{g.stopPropagation(),e&&(clearTimeout(e),e=null),It()}),window.addEventListener("mousemove",st),window.addEventListener("mouseup",Ot),window.addEventListener("blur",Ot),{getActiveSkin:dt,resolveSprite:et,syncRigSkin:Q,isDragging:()=>K,isDragMoved:()=>U,getDragTiltDeg:()=>nt,getShakeScore:()=>$,setShakeScore:g=>{$=g},cleanup(){try{D&&clearInterval(D)}catch{}try{e&&clearTimeout(e)}catch{}try{tt&&clearTimeout(tt)}catch{}try{window.removeEventListener("mousemove",st)}catch{}try{window.removeEventListener("mouseup",Ot)}catch{}try{window.removeEventListener("blur",Ot)}catch{}}}}function vt(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function _e({getState:i,sendCmd:a,getQuotaThreshold:u,getQuotaInfo:n,reEvaluateQuota:v,getManualPose:x,setManualPose:c,resetPetPosition:S,render:q}){let M="";function f(){let C=Ee();if(!C)return!1;let{panel:Y,mountParent:j}=C,s=document.getElementById(Qt);if(s&&!Y.contains(s)){try{s.remove()}catch{}s=null}s||(s=document.createElement("div"),s.id=Qt,s.className="space-y-2",s.setAttribute("data-ag-no-i18n",""),s.setAttribute("data-ag-owned","1"),s.setAttribute("data-prism-ignore","1"),j.appendChild(s),M="");let Lt=document.activeElement;if(Lt&&s.contains(Lt)&&/^(INPUT|TEXTAREA|SELECT)$/i.test(Lt.tagName))return!0;let p=i(),w=p?.settings||{},xt=p?.stats||{},zt=p?.energy||{},J=p?.memory||{},H=Array.isArray(J.facts)?J.facts:[],Bt=p?.affinity||{},F=w.chatProvider||{},Tt=Array.isArray(p?.tonePresets)&&p.tonePresets.length?p.tonePresets:[{id:"catgirl",label:"\u539F\u7248\u732B\u5A18"},{id:"roast_dev",label:"\u6BD2\u820C\u5F00\u53D1\u642D\u5B50"},{id:"gentle_senpai",label:"\u6E29\u67D4\u5B66\u59D0"},{id:"tsundere",label:"\u50B2\u5A07\u732B\u5A18"},{id:"genki",label:"\u5143\u6C14\u5C11\u5973"},{id:"concise",label:"\u7B80\u6D01\u52A9\u624B"}],Dt=w.tonePreset||"catgirl",kt=w.customPrompt||"",lt=w.bubbleActivity||"normal",St=w.soundEnabled!==!1,Rt=w.crossSessionAlert!==!1,Z=w.bgPlanAlert||"approval_and_plan",It=w.alertSound!==!1,m=Number(w.approvalRemindSec??120),_=F.protocol==="openai"?"openai":"gemini",I=u(),K=w.tokenReport!==!1,U=w.desktopAttach!==!1,mt=w.typingSync!==!1,ct=Number(w.pomodoroMin??45),At=w.skin||"default",gt=w.pixelProps!==!1,wt=n(),z=Array.isArray(p?.availableSkins)&&p.availableSkins.length?p.availableSkins:[{id:"default",name:"\u661F\u5149\u539F\u7248"},{id:"sakura",name:"\u6A31\u82B1\u7C89\u604B"},{id:"cyber",name:"\u8D5B\u535A\u51B0\u84DD"},{id:"moonlight",name:"\u6708\u5149\u94F6\u767D"}],L=JSON.stringify({dm:w.displayMode||"both",pm:!!w.praiseMode,qa:w.quotaAlert!==!1,tr:K,at:U,ts:mt,pmo:ct,sk:At,skins:z.map(e=>e.id+":"+e.name),pp:gt,qth:I,qt:wt?.summaryText||"",dr:!!w.desktopRunning,mp:x()||"",td:xt.turnsDone||0,wm:zt.workMinutes||0,hp:xt.headpats||0,tp:Dt,cp:kt,ba:lt,snd:St,pr:_,bu:F.baseUrl||"",md:F.model||"",ak:!!F.apiKeyConfigured,af:Bt.label||"",fc:H.map(e=>e.id+":"+e.text),co:!!p?.chatOnline,cs:Rt,bp:Z,as:It,rs:m});if(L===M&&s.childElementCount>0)return!0;M=L;let k=w.displayMode||"both",P=w.praiseMode!==!1,nt=w.quotaAlert!==!1,$=z.map(e=>'<button type="button" class="gps-btn '+(At===e.id?"active":"")+'" data-gps-skin="'+vt(e.id)+'" title="'+vt(e.description||e.name)+'">'+vt(e.name||e.id)+"</button>").join(""),B=Tt.map(e=>'<option value="'+vt(e.id)+'" '+(e.id===Dt?"selected":"")+">"+vt(e.label)+"</option>").join(""),X=H.length?H.map(e=>'<span class="gps-fact-chip">'+vt(e.text||e)+'<button type="button" class="gps-fact-del" data-gps-del-fact="'+vt(e.id||"")+'" title="\u5FD8\u6389\u8FD9\u6761\u8BB0\u5FC6">\xD7</button></span>').join(""):'<span class="gps-desc">\u6682\u65E0\u957F\u671F\u8BB0\u5FC6\uFF0C\u5728\u804A\u5929\u4E2D\u63D0\u53CA\u504F\u597D\u5373\u53EF\u81EA\u52A8\u8BB0\u4F4F~</span>';s.innerHTML='<div class="gps-head"><div class="gps-title">\u2726 Gemini \u5A18\u684C\u5BA0</div><div class="gps-meta">\u4ECA\u65E5 '+(xt.turnsDone||0)+" \u8F6E \xB7 \u4E13\u6CE8 "+(zt.workMinutes||0)+"m \xB7 \u6478\u5934 "+(xt.headpats||0)+(Bt.label?" \xB7 \u2665 "+vt(Bt.label):"")+(wt?" \xB7 "+vt(wt.summaryText):"")+'</div></div><div class="gps-row"><div><div class="gps-label">\u663E\u793A\u6A21\u5F0F</div><div class="gps-desc">\u5207\u6362\u8F93\u5165\u6846\u8FB9\u6CBF\u5185\u7F6E\u3001Windows \u684C\u9762\u60AC\u6D6E\u5BA0\u6216\u53CC\u5F00</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(k==="in_app"?"active":"")+'" data-gps-mode="in_app">\u4EC5\u5185\u7F6E</button><button type="button" class="gps-btn '+(k==="desktop"?"active":"")+'" data-gps-mode="desktop">\u4EC5\u684C\u9762</button><button type="button" class="gps-btn '+(k==="both"?"active":"")+'" data-gps-mode="both">\u53CC\u5F00</button></div></div><div class="gps-row"><div><div class="gps-label">\u5B50\u4EE3\u7406\u5938\u5938\u53F0\u8BCD</div><div class="gps-desc">\u5B50\u4EE3\u7406\u5B8C\u6210\u4EFB\u52A1\u65F6\u4EE5\u534F\u8C03\u8005\u53E3\u543B\u6478\u5934\u5938\u5956</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(P?"active":"")+'" data-gps-praise="1">\u5F00\u542F</button><button type="button" class="gps-btn '+(P?"":"active")+'" data-gps-praise="0">\u5173\u95ED</button></div></div><div class="gps-row"><div><div class="gps-label">\u6BCF\u6B21\u8FD0\u884C\u6C47\u62A5 Token</div><div class="gps-desc">\u6BCF\u8F6E\u6267\u884C\u7ED3\u675F\u65F6\u5C55\u793A\u65B0\u8F93\u5165/\u8F93\u51FA/\u7F13\u5B58\u547D\u4E2D\u6D88\u8017\u7EDF\u8BA1</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(K?"active":"")+'" data-gps-tok="1">\u5F00\u542F</button><button type="button" class="gps-btn '+(K?"":"active")+'" data-gps-tok="0">\u5173\u95ED</button></div></div><div class="gps-row"><div><div class="gps-label">\u4F4E\u989D\u5EA6\u9884\u8B66</div><div class="gps-desc">'+(nt?"\u5F53\u524D\u6A21\u578B 5h \u6216\u5468\u989D\u5EA6\u4F4E\u4E8E "+I+"% \u65F6\u53D8\u75B2\u60EB\u8D34\u56FE\u63D0\u9192":"\u5DF2\u5173\u95ED\u4F4E\u989D\u5EA6\u63D0\u9192")+'</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(nt&&I===5?"active":"")+'" data-gps-qth="5">5%</button><button type="button" class="gps-btn '+(nt&&I===10?"active":"")+'" data-gps-qth="10">10%</button><button type="button" class="gps-btn '+(nt&&I===20?"active":"")+'" data-gps-qth="20">20%</button><button type="button" class="gps-btn '+(nt&&I===30?"active":"")+'" data-gps-qth="30">30%</button><input type="number" class="gps-num" min="1" max="50" value="'+I+'" title="\u81EA\u5B9A\u4E49\u9608\u503C (1-50%)" data-gps-qinput="1" /><span class="gps-unit">%</span><button type="button" class="gps-btn '+(nt?"":"active")+'" data-gps-quota="0">\u5173\u95ED</button></div></div><div class="gps-row"><div><div class="gps-label">\u8F93\u5165\u6846\u5185\u7F6E\u5C0F\u5BA0</div><div class="gps-desc">\u652F\u6301\u6309\u4F4F\u62D6\u62FD\uFF08\u677E\u624B\u81EA\u7136\u4E0B\u843D\uFF09\u3001\u53F3\u952E\u5207\u8DB4\u7740\u3001\u53CC\u51FB\u6478\u5934</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(x()===""?"active":"")+'" data-gps-pose="stand">\u7AD9\u7ACB</button><button type="button" class="gps-btn '+(x()==="loaf"?"active":"")+'" data-gps-pose="loaf">\u6258\u816E\u8DB4\u7740</button><button type="button" class="gps-btn" data-gps-reset="1">\u5F52\u4F4D</button></div></div><div class="gps-row"><div><div class="gps-label">\u684C\u9762\u7A97\u53E3\u78C1\u5438 & \u6572\u7801\u540C\u6B65</div><div class="gps-desc">\u684C\u9762\u5BA0\u81EA\u52A8\u8DB4\u5728\u6D3B\u8DC3\u7A97\u53E3\u4E0A\u6CBF\u3001\u5E76\u968F\u6253\u5B57\u8282\u594F\u6446\u52A8</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(U?"active":"")+'" data-gps-attach="1">\u78C1\u5438\u5F00</button><button type="button" class="gps-btn '+(U?"":"active")+'" data-gps-attach="0">\u78C1\u5438\u5173</button><button type="button" class="gps-btn '+(mt?"active":"")+'" data-gps-typing="1">\u6572\u7801\u5F00</button><button type="button" class="gps-btn '+(mt?"":"active")+'" data-gps-typing="0">\u6572\u7801\u5173</button></div></div><div class="gps-row"><div><div class="gps-label">\u4E45\u5750\u559D\u6C34\u756A\u8304\u949F</div><div class="gps-desc">\u8FDE\u7EED\u4E13\u6CE8\u8FBE\u8BBE\u5B9A\u65F6\u957F\u540E\u7AEF\u51FA\u5976\u8336\u63D0\u9192\u4F11\u606F</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(ct===0?"active":"")+'" data-gps-pomo="0">\u5173\u95ED</button><button type="button" class="gps-btn '+(ct===30?"active":"")+'" data-gps-pomo="30">30m</button><button type="button" class="gps-btn '+(ct===45?"active":"")+'" data-gps-pomo="45">45m</button><button type="button" class="gps-btn '+(ct===60?"active":"")+'" data-gps-pomo="60">60m</button></div></div><div class="gps-row"><div><div class="gps-label">\u89D2\u8272\u6362\u88C5\u76AE\u80A4</div><div class="gps-desc">\u652F\u6301\u70ED\u63D2\u62D4 skins \u76EE\u5F55\uFF0C\u7F3A\u5E27\u81EA\u52A8\u56DE\u9000\u9ED8\u8BA4\u7D20\u6750</div></div><div class="gps-seg">'+$+'</div></div><div class="gps-row"><div><div class="gps-label">\u50CF\u7D20\u5C0F\u4F19\u4F34\u6302\u4EF6</div><div class="gps-desc">\u5728\u8F93\u5165\u6846\u4E0A\u6CBF\u663E\u793A\u50CF\u7D20\u5C0F\u732B\u3001\u6A59\u8272\u5C0F\u602A\u4E0E\u4ED9\u4EBA\u638C\u5C0F\u76C6\u683D</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(gt?"active":"")+'" data-gps-props="1">\u5F00\u542F</button><button type="button" class="gps-btn '+(gt?"":"active")+'" data-gps-props="0">\u9690\u85CF</button></div></div><div class="gps-row"><div><div class="gps-label">AI \u5BF9\u8BDD\u6027\u683C\u4E0E\u58F0\u97F3</div><div class="gps-desc">\u63A7\u5236\u966A\u4F34\u53F0\u8BCD\u8BED\u6C14\u3001\u5192\u6CE1\u9891\u7387\u4E0E Web Audio \u5408\u6210\u8F7B\u97F3\u6548</div></div><div class="gps-inline"><select class="gps-select" data-gps-tone="1">'+B+'</select><div class="gps-seg"><button type="button" class="gps-btn '+(lt==="quiet"?"active":"")+'" data-gps-activity="quiet">\u5B89\u9759</button><button type="button" class="gps-btn '+(lt==="normal"?"active":"")+'" data-gps-activity="normal">\u6B63\u5E38</button><button type="button" class="gps-btn '+(lt==="lively"?"active":"")+'" data-gps-activity="lively">\u6D3B\u6CFC</button></div><div class="gps-seg"><button type="button" class="gps-btn '+(St?"active":"")+'" data-gps-sound="1">\u97F3\u6548\u5F00</button><button type="button" class="gps-btn '+(St?"":"active")+'" data-gps-sound="0">\u9759\u97F3</button></div></div></div><div class="gps-row"><div class="gps-col"><div class="gps-inline" style="justify-content:space-between"><div><div class="gps-label">\u81EA\u5B9A\u4E49\u4EBA\u8BBE\u8865\u5145</div><div class="gps-desc">\u8FFD\u52A0\u4E2A\u4EBA\u504F\u597D\uFF08\u6700\u591A 600 \u5B57\uFF0C\u81EA\u52A8\u9632 AI \u5BA2\u670D\u8154\uFF09</div></div><button type="button" class="gps-btn active" data-gps-save-prompt="1">\u4FDD\u5B58\u4EBA\u8BBE</button></div><textarea class="gps-textarea" data-gps-prompt="1" placeholder="\u4F8B\u5982\uFF1A\u53EB\u6211\u963F\u54F2\uFF0C\u6211\u662F\u5168\u6808\u5DE5\u7A0B\u5E08\uFF0C\u559C\u6B22\u7B80\u77ED\u5410\u69FD\u98CE\u683C...">'+vt(kt)+'</textarea></div></div><div class="gps-row"><div class="gps-col"><div class="gps-inline" style="justify-content:space-between"><div><div class="gps-label">\u6D41\u5F0F\u5BF9\u8BDD\u6A21\u578B\u914D\u7F6E\uFF08'+(p?.chatOnline?"\u5DF2\u5C31\u7EEA":"\u79BB\u7EBF\u6A21\u5F0F")+'\uFF09</div><div class="gps-desc">\u652F\u6301 Gemini \u5B98\u65B9\u6D41\u5F0F\u63A5\u53E3\u6216 OpenAI \u517C\u5BB9\u7AEF\u70B9 / \u672C\u5730 Ollama</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(_==="gemini"?"active":"")+'" data-gps-proto="gemini">Gemini</button><button type="button" class="gps-btn '+(_==="openai"?"active":"")+'" data-gps-proto="openai">OpenAI / Ollama</button></div></div><div class="gps-inline"><input class="gps-input" style="flex:1;min-width:140px" data-gps-baseurl="1" placeholder="'+(_==="openai"?"Base URL (\u5982 http://127.0.0.1:11434/v1)":"\u5B98\u65B9\u9ED8\u8BA4\u7559\u7A7A")+'" value="'+vt(F.baseUrl||"")+'" /><input class="gps-input" style="width:135px" data-gps-model="1" placeholder="Model \u540D\u79F0" value="'+vt(F.model||"gemini-2.5-flash")+'" /><input class="gps-input" type="password" style="width:145px" data-gps-apikey="1" placeholder="'+(F.apiKeyConfigured?"\u5DF2\u914D\u7F6E Key (\u7559\u7A7A\u4FDD\u7559)":"API Key / \u7559\u7A7A\u7528\u73AF\u5883\u53D8\u91CF")+'" value="" /><button type="button" class="gps-btn active" data-gps-save-provider="1">\u5E94\u7528</button><button type="button" class="gps-btn gps-danger" data-gps-clear-key="1">\u6E05 Key</button></div></div></div><div class="gps-row"><div class="gps-col"><div class="gps-inline" style="justify-content:space-between"><div><div class="gps-label">\u957F\u671F\u4E8B\u5B9E\u8BB0\u5FC6\uFF08'+H.length+'/30\uFF09\u4E0E\u5386\u53F2\u4F1A\u8BDD</div><div class="gps-desc">\u81EA\u52A8\u8BB0\u4F4F\u4E2A\u4EBA\u4E60\u60EF\uFF0C\u652F\u6301\u9010\u6761\u9057\u5FD8\u6216\u4E00\u952E\u6E05\u7A7A</div></div><div class="gps-inline"><button type="button" class="gps-btn gps-danger" data-gps-clear-mem="1">\u6E05\u7A7A\u8BB0\u5FC6</button><button type="button" class="gps-btn gps-danger" data-gps-clear-conv="1">\u6E05\u7A7A\u4F1A\u8BDD</button></div></div><div class="gps-facts">'+X+'</div></div></div><div class="gps-row"><div><div class="gps-label">\u8DE8\u5BF9\u8BDD / \u591A\u7A97\u53E3\u5F85\u786E\u8BA4\u63D0\u9192</div><div class="gps-desc">\u540E\u53F0\u5DE5\u4F5C\u533A\u6216\u6807\u7B7E\u9875\u5361\u5728 Allow/Reject \u6216\u65B9\u6848\u5F85\u62CD\u677F\u65F6\u9876\u90E8\u5806\u53E0\u63D0\u793A</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(Rt?"active":"")+'" data-gps-cross="1">\u5F00\u542F</button><button type="button" class="gps-btn '+(Rt?"":"active")+'" data-gps-cross="0">\u5173\u95ED</button></div></div><div class="gps-row"><div><div class="gps-label">\u540E\u53F0\u65B9\u6848\u4E0E\u5B8C\u6210\u63D0\u9192\u7B56\u7565</div><div class="gps-desc">\u63A7\u5236\u5BA1\u6279\u4E4B\u5916\u662F\u5426\u540C\u65F6\u63D0\u9192\u65B9\u6848\u5BA1\u9605\u4E0E\u540E\u53F0\u8F6E\u6B21\u5B8C\u7ED3</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(Z==="approval_only"?"active":"")+'" data-gps-bgplan="approval_only">\u4EC5\u5BA1\u6279</button><button type="button" class="gps-btn '+(Z==="approval_and_plan"?"active":"")+'" data-gps-bgplan="approval_and_plan">\u5BA1\u6279+\u65B9\u6848</button><button type="button" class="gps-btn '+(Z==="all"?"active":"")+'" data-gps-bgplan="all">\u5168\u5F00</button></div></div><div class="gps-row"><div><div class="gps-label">\u5F85\u786E\u8BA4\u63D0\u9192\u97F3 & \u4E8C\u6B21\u8F7B\u50AC</div><div class="gps-desc">\u65B0\u5361\u6D6E\u51FA\u8F7B\u63D0\u793A\u97F3\u53CA\u957F\u65F6\u95F4\u672A\u5BA1\u6279\u7684\u4E8C\u6B21\u8F7B\u50AC\u95F4\u9694</div></div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(It?"active":"")+'" data-gps-alertsound="1">\u63D0\u9192\u97F3\u5F00</button><button type="button" class="gps-btn '+(It?"":"active")+'" data-gps-alertsound="0">\u9759\u97F3</button></div><div class="gps-seg"><button type="button" class="gps-btn '+(m===0?"active":"")+'" data-gps-remind="0">\u4E0D\u91CD\u50AC</button><button type="button" class="gps-btn '+(m===60?"active":"")+'" data-gps-remind="60">60s</button><button type="button" class="gps-btn '+(m===120?"active":"")+'" data-gps-remind="120">120s</button><button type="button" class="gps-btn '+(m===300?"active":"")+'" data-gps-remind="300">300s</button></div></div></div>',s.querySelectorAll("[data-gps-mode]").forEach(e=>{e.addEventListener("click",r=>{r.stopPropagation();let o=e.getAttribute("data-gps-mode");p?.settings&&(p.settings.displayMode=o),a({type:"settings",patch:{displayMode:o}}),f(),q(!0)})}),s.querySelectorAll("[data-gps-praise]").forEach(e=>{e.addEventListener("click",r=>{r.stopPropagation();let o=e.getAttribute("data-gps-praise")==="1";p?.settings&&(p.settings.praiseMode=o),a({type:"settings",patch:{praiseMode:o}}),f()})}),s.querySelectorAll("[data-gps-tok]").forEach(e=>{e.addEventListener("click",r=>{r.stopPropagation();let o=e.getAttribute("data-gps-tok")==="1";p?.settings&&(p.settings.tokenReport=o),a({type:"settings",patch:{tokenReport:o}}),f(),q(!0)})}),s.querySelectorAll("[data-gps-quota]").forEach(e=>{e.addEventListener("click",r=>{r.stopPropagation();let o=e.getAttribute("data-gps-quota")==="1";p?.settings&&(p.settings.quotaAlert=o),a({type:"settings",patch:{quotaAlert:o}}),f()})});let bt=e=>{let r=Math.max(1,Math.min(50,Math.round(Number(e)||5)));p?.settings&&(p.settings.quotaAlert=!0,p.settings.quotaThreshold=r),a({type:"settings",patch:{quotaAlert:!0,quotaThreshold:r}}),v(),f()};s.querySelectorAll("[data-gps-qth]").forEach(e=>{e.addEventListener("click",r=>{r.stopPropagation(),bt(e.getAttribute("data-gps-qth"))})});let D=s.querySelector("[data-gps-qinput]");D&&D.addEventListener("change",e=>{e.stopPropagation(),bt(D.value)}),s.querySelectorAll("[data-gps-pose]").forEach(e=>{e.addEventListener("click",r=>{r.stopPropagation();let o=e.getAttribute("data-gps-pose");c(o==="loaf"?"loaf":""),f(),q(!0)})}),s.querySelectorAll("[data-gps-reset]").forEach(e=>{e.addEventListener("click",r=>{r.stopPropagation(),S(),f(),q(!0)})}),s.querySelectorAll("[data-gps-attach]").forEach(e=>{e.addEventListener("click",r=>{r.stopPropagation();let o=e.getAttribute("data-gps-attach")==="1";p?.settings&&(p.settings.desktopAttach=o),a({type:"settings",patch:{desktopAttach:o}}),f()})}),s.querySelectorAll("[data-gps-typing]").forEach(e=>{e.addEventListener("click",r=>{r.stopPropagation();let o=e.getAttribute("data-gps-typing")==="1";p?.settings&&(p.settings.typingSync=o),a({type:"settings",patch:{typingSync:o}}),f()})}),s.querySelectorAll("[data-gps-pomo]").forEach(e=>{e.addEventListener("click",r=>{r.stopPropagation();let o=Number(e.getAttribute("data-gps-pomo")||45);p?.settings&&(p.settings.pomodoroMin=o),a({type:"settings",patch:{pomodoroMin:o}}),f()})}),s.querySelectorAll("[data-gps-skin]").forEach(e=>{e.addEventListener("click",r=>{r.stopPropagation();let o=e.getAttribute("data-gps-skin")||"default";p?.settings&&(p.settings.skin=o),a({type:"settings",patch:{skin:o}}),f(),q(!0)})}),s.querySelectorAll("[data-gps-props]").forEach(e=>{e.addEventListener("click",r=>{r.stopPropagation();let o=e.getAttribute("data-gps-props")==="1";p?.settings&&(p.settings.pixelProps=o),a({type:"settings",patch:{pixelProps:o}}),f(),q(!0)})});let tt=s.querySelector("[data-gps-tone]");return tt&&tt.addEventListener("change",e=>{e.stopPropagation();let r=tt.value||"catgirl";p?.settings&&(p.settings.tonePreset=r),a({type:"settings",patch:{tonePreset:r}}),f()}),s.querySelectorAll("[data-gps-activity]").forEach(e=>{e.addEventListener("click",r=>{r.stopPropagation();let o=e.getAttribute("data-gps-activity")||"normal";p?.settings&&(p.settings.bubbleActivity=o),a({type:"settings",patch:{bubbleActivity:o}}),f()})}),s.querySelectorAll("[data-gps-sound]").forEach(e=>{e.addEventListener("click",r=>{r.stopPropagation();let o=e.getAttribute("data-gps-sound")==="1";p?.settings&&(p.settings.soundEnabled=o),a({type:"settings",patch:{soundEnabled:o}}),f()})}),s.querySelector("[data-gps-save-prompt]")?.addEventListener("click",e=>{e.stopPropagation();let r=s.querySelector("[data-gps-prompt]")?.value||"";p?.settings&&(p.settings.customPrompt=r.trim()),a({type:"settings",patch:{customPrompt:r}}),f()}),s.querySelectorAll("[data-gps-proto]").forEach(e=>{e.addEventListener("click",r=>{r.stopPropagation();let o=e.getAttribute("data-gps-proto")==="openai"?"openai":"gemini";p?.settings?.chatProvider&&(p.settings.chatProvider.protocol=o),a({type:"settings",patch:{chatProvider:{protocol:o}}}),f()})}),s.querySelector("[data-gps-save-provider]")?.addEventListener("click",e=>{e.stopPropagation();let r=s.querySelector("[data-gps-baseurl]")?.value||"",o=s.querySelector("[data-gps-model]")?.value||"",dt=s.querySelector("[data-gps-apikey]")?.value||"",et={protocol:_,baseUrl:r,model:o};dt.trim()&&(et.apiKey=dt.trim()),a({type:"settings",patch:{chatProvider:et}});let Q=s.querySelector("[data-gps-apikey]");Q&&(Q.value="")}),s.querySelector("[data-gps-clear-key]")?.addEventListener("click",e=>{e.stopPropagation(),a({type:"settings",patch:{chatProvider:{clearApiKey:!0}}})}),s.querySelectorAll("[data-gps-del-fact]").forEach(e=>{e.addEventListener("click",r=>{r.stopPropagation();let o=e.getAttribute("data-gps-del-fact");o&&a({type:"deleteFact",id:o})})}),s.querySelector("[data-gps-clear-mem]")?.addEventListener("click",e=>{e.stopPropagation(),a({type:"clearMemory"})}),s.querySelector("[data-gps-clear-conv]")?.addEventListener("click",e=>{e.stopPropagation(),a({type:"clearConversations"})}),s.querySelectorAll("[data-gps-cross]").forEach(e=>{e.addEventListener("click",r=>{r.stopPropagation();let o=e.getAttribute("data-gps-cross")==="1";p?.settings&&(p.settings.crossSessionAlert=o),a({type:"settings",patch:{crossSessionAlert:o}}),f()})}),s.querySelectorAll("[data-gps-bgplan]").forEach(e=>{e.addEventListener("click",r=>{r.stopPropagation();let o=e.getAttribute("data-gps-bgplan")||"approval_and_plan";p?.settings&&(p.settings.bgPlanAlert=o),a({type:"settings",patch:{bgPlanAlert:o}}),f()})}),s.querySelectorAll("[data-gps-alertsound]").forEach(e=>{e.addEventListener("click",r=>{r.stopPropagation();let o=e.getAttribute("data-gps-alertsound")==="1";p?.settings&&(p.settings.alertSound=o),a({type:"settings",patch:{alertSound:o}}),f()})}),s.querySelectorAll("[data-gps-remind]").forEach(e=>{e.addEventListener("click",r=>{r.stopPropagation();let o=Number(e.getAttribute("data-gps-remind")||120);p?.settings&&(p.settings.approvalRemindSec=o),a({type:"settings",patch:{approvalRemindSec:o}}),f()})}),!0}return{ensureSettingsMounted:f}}function Be({isEnabled:i=()=>!0}={}){let a=null;function u(){if(!i()||typeof window>"u")return null;let x=window.AudioContext||window.webkitAudioContext;if(!x)return null;if(!a)try{a=new x}catch{return null}if(a.state==="suspended")try{a.resume().catch(()=>{})}catch{}return a}function n(x,{type:c="sine",freqStart:S,freqEnd:q,startOffset:M=0,duration:f=.12,peak:C=.055}){let Y=x.currentTime+M,j=x.createOscillator(),s=x.createGain();j.type=c,j.frequency.setValueAtTime(S,Y),q&&q!==S&&j.frequency.exponentialRampToValueAtTime(Math.max(20,q),Y+f),s.gain.setValueAtTime(1e-4,Y),s.gain.linearRampToValueAtTime(C,Y+Math.min(.02,f*.25)),s.gain.exponentialRampToValueAtTime(1e-4,Y+f),j.connect(s),s.connect(x.destination),j.start(Y),j.stop(Y+f+.015)}function v(x){if(!i())return!1;let c=u();if(!c)return!1;try{return x==="CHIME"?(n(c,{type:"sine",freqStart:1046.5,freqEnd:1174.7,duration:.09,peak:.045}),n(c,{type:"sine",freqStart:1567.98,freqEnd:1567.98,startOffset:.07,duration:.13,peak:.04})):x==="PURR"?(n(c,{type:"triangle",freqStart:120,freqEnd:138,duration:.14,peak:.055}),n(c,{type:"triangle",freqStart:132,freqEnd:112,startOffset:.15,duration:.16,peak:.045})):x==="SPARKLE"?(n(c,{type:"sine",freqStart:1318.5,startOffset:0,duration:.08,peak:.04}),n(c,{type:"sine",freqStart:1661.2,startOffset:.055,duration:.09,peak:.042}),n(c,{type:"sine",freqStart:1975.5,startOffset:.11,duration:.14,peak:.045})):x==="BOING"?(n(c,{type:"sine",freqStart:250,freqEnd:520,duration:.09,peak:.05}),n(c,{type:"sine",freqStart:520,freqEnd:310,startOffset:.08,duration:.1,peak:.035})):x==="ANGRY"&&(n(c,{type:"sawtooth",freqStart:230,freqEnd:170,duration:.08,peak:.03}),n(c,{type:"sawtooth",freqStart:210,freqEnd:145,startOffset:.09,duration:.09,peak:.03})),!0}catch{return!1}}return{play:v,unlock:()=>!!u()}}var Re={quiet:[3e4,6e4],normal:[1e4,2e4],lively:[5e3,1e4]};function Ie(i="normal",a=Math.random){let u=Re[i]||Re.normal,[n,v]=u,x=Math.max(0,Math.min(.999999,Number(a())));return Math.round(n+x*(v-n))}function ze(i={}){return!(!i||typeof i!="object"||i.isDragging||i.isDropping||i.isSleeping||i.isChatOpen||i.isWaitingReply||i.isApprovalActive||i.isAgentBusy||i.isContextMenuOpen||i.isHiddenByBlacklist||i.isSettingsOpen)}var re={catgirl:[{pose:"loaf",text:"\u50CF\u5C0F\u9762\u5305\u4E00\u6837\u8DB4\u5728\u8FB9\u4E0A\u966A\u4F60\u5199\u4EE3\u7801\u55B5~"},{pose:"stretch",text:"\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726 \u4E3B\u4EBA\u4E5F\u52A8\u52A8\u80A9\u8180\u5440"},{pose:"drink",text:"\u5428\u5428\u5428\u70AB\u534A\u676F\u6C34\uFF0C\u63D0\u9192\u4E3B\u4EBA\u522B\u4E00\u76F4\u76EF\u7740\u5C4F\u5E55~"},{pose:"yawn",text:"\u54C8\u554A\u2026\u4EE3\u7801\u8DD1\u5F97\u633A\u7A33\u561B\uFF0C\u6211\u5728\u65C1\u8FB9\u772F\u4F1A\u513F\u773C\u775B\u55B5"},{pose:"happy",text:"\u56DB\u8292\u661F\u53D1\u9970\u4E00\u95EA\u4E00\u95EA\u7684\uFF0C\u4ECA\u5929\u624B\u611F\u4E0D\u9519\u5BF9\u5427\u2726"},{pose:"thinking",text:"\u6211\u5728\u6084\u6084\u6570\u4E3B\u4EBA\u4E00\u5171\u6572\u4E86\u591A\u5C11\u6B21\u56DE\u8F66\u952E\u55B5\u2026"}],roast_dev:[{pose:"puffed",text:"\u8FD9\u4E48\u4E45\u6CA1\u52A8\u9759\uFF0C\u4E0D\u4F1A\u5728\u618B\u4E00\u4E2A\u60CA\u5929\u5927\u91CD\u6784\u5427\uFF1F"},{pose:"drink",text:"\u5148\u559D\u53E3\u5496\u5561\u51B7\u9759\u4E0B\uFF0C\u7B49\u4E0B Bug \u81EA\u5DF1\u5C31\u8DD1\u51FA\u6765\u4E86"},{pose:"loaf",text:"\u8DB4\u7740\u56F4\u89C2\u4F60\u5199\u4EE3\u7801\u6BD4\u770B\u756A\u4E0B\u996D\u591A\u4E86\u3002"},{pose:"stretch",text:"\u9888\u690E\u53D1\u51FA\u6297\u8BAE\u8B66\u544A\u5566\uFF0C\u4F38\u4E2A\u61D2\u8170\u518D\u7EE7\u7EED\u5377\uFF01"},{pose:"thinking",text:"\u521A\u624D\u90A3\u6BB5\u903B\u8F91\u6211\u770B\u633A\u987A\u773C\u7684\uFF0C\u53EF\u522B\u624B\u6ED1\u5220\u6389\u4E86\u554A~"},{pose:"proud",text:"\u4ECA\u65E5\u62A5\u9519\u8BA1\u6570\u8FD8\u7B97\u53EF\u63A7\uFF0C\u7EE7\u7EED\u4FDD\u6301\u96F6\u7EA2\u5B57\uFF01"}],gentle_senpai:[{pose:"drink",text:"\u7A0D\u5FAE\u62BF\u4E00\u53E3\u6E29\u6C34\u6B47\u5341\u79D2\u5427\uFF0C\u8282\u594F\u6162\u4E00\u70B9\u4E5F\u6CA1\u5173\u7CFB~"},{pose:"loaf",text:"\u6211\u5C31\u5B89\u9759\u8DB4\u5728\u4E00\u65C1\u5B88\u7740\uFF0C\u9047\u5230\u96BE\u9898\u968F\u65F6\u70B9\u6211\u8BF4\u8BDD\u54E6"},{pose:"stretch",text:"\u4E45\u5750\u5BB9\u6613\u80A9\u9178\u5462\uFF0C\u4E00\u8D77\u62AC\u624B\u4F38\u4E2A\u61D2\u8170\u5427\u2726"},{pose:"happy",text:"\u4E00\u70B9\u70B9\u63A8\u8FDB\u5C31\u5DF2\u7ECF\u5F88\u68D2\u5566\uFF0C\u4E0D\u7528\u6025\u7740\u4E00\u53E3\u5403\u6210\u80D6\u5B50~"},{pose:"yawn",text:"\u773C\u775B\u89C9\u5F97\u5E72\u7684\u8BDD\uFF0C\u8BB0\u5F97\u671B\u4E24\u773C\u7A97\u5916\u653E\u677E\u4E00\u4E0B"}],tsundere:[{pose:"puffed",text:"\u54FC\uFF0C\u6211\u624D\u4E0D\u662F\u4E00\u76F4\u5728\u7B49\u4F60\u5F00\u53E3\u5462\uFF0C\u53EA\u662F\u987A\u4FBF\u8DEF\u8FC7\uFF01"},{pose:"loaf",text:"\u684C\u9762\u4E0A\u8FD9\u5757\u5730\u65B9\u521A\u597D\u88AB\u6211\u5F81\u7528\u6652\u592A\u9633\u4E86\u55B5~"},{pose:"drink",text:"\u5582\u3001\u5582\uFF0C\u518D\u4E0D\u559D\u6C34\u5F85\u4F1A\u5934\u6655\u6211\u53EF\u4E0D\u7BA1\u4F60\u54E6\u2026\u{1F4A7}"},{pose:"coaxed",text:"\u5176\u5B9E\u2026\u4F60\u4E13\u5FC3\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8FD8\u633A\u9760\u8C31\u7684\u561B\u3002"},{pose:"stretch",text:"\u624D\u4E0D\u662F\u65E0\u804A\u5462\uFF0C\u732B\u732B\u505A\u4E2A\u62C9\u4F38\u5F88\u6B63\u5E38\u5427\uFF01"}],genki:[{pose:"happy",text:"\u8036\uFF01\u80FD\u91CF\u6761\u6EE1\u683C\u5F85\u547D\u4E2D\uFF0C\u968F\u65F6\u51C6\u5907\u966A\u4E3B\u4EBA\u51B2\u523A\u2726"},{pose:"stretch",text:"\u4E00\u4E8C\u4E09\u4F38\u61D2\u8170\uFF01\u72B6\u6001\u8D85\u7EDD\u597D\u55B5~"},{pose:"drink",text:"\u5E72\u676F\u65F6\u95F4\uFF01\u70AB\u5B8C\u8FD9\u53E3\u6C34\u7EE7\u7EED\u5237\u7EFF\u6240\u6709\u6D4B\u8BD5\uFF01"},{pose:"proud",text:"\u4ECA\u5929\u4E5F\u662F\u6548\u7387\u62C9\u6EE1\u7684\u4E00\u5929\uFF0C\u68D2\u68D2\u54D2\u2726"},{pose:"loaf",text:"\u4E34\u65F6\u5145\u7535\u8DB4\u4E09\u5341\u79D2\uFF0C\u4E0B\u4E00\u8F6E\u7ACB\u523B\u6EE1\u8840\u590D\u6D3B~"}],concise:[{pose:"drink",text:"\u8865\u6C34\u63D0\u9192\uFF1A\u559D\u53E3\u6C34\u3002"},{pose:"stretch",text:"\u4E45\u5750\u63D0\u793A\uFF1A\u6D3B\u52A8\u4E00\u4E0B\u80A9\u9888\u3002"},{pose:"loaf",text:"\u5F85\u547D\u4E2D\uFF0C\u6709\u9700\u8981\u968F\u65F6\u70B9\u51FB\u5BF9\u8BDD\u3002"},{pose:"happy",text:"\u5F53\u524D\u72B6\u6001\u6B63\u5E38\uFF0C\u7EE7\u7EED\u4FDD\u6301\u8282\u594F\u2726"},{pose:"idle",text:"\u96F7\u8FBE\u5F85\u547D\uFF0C\u968F\u65F6\u54CD\u5E94\u6307\u4EE4\u3002"}]};function De(i,a={},u=Math.random){let n=Array.isArray(i)&&i.length?i:re.catgirl,v=a?.lastLine||"",x=a?.lastPose||"",c=n.filter(M=>M.text!==v&&M.pose!==x);c.length||(c=n.filter(M=>M.text!==v)),c.length||(c=n.filter(M=>M.pose!==x)),c.length||(c=n);let S=Math.max(0,Math.min(.999999,Number(u()))),q=c[Math.floor(S*c.length)];return{text:q.text,pose:q.pose}}var fe=27,Qe={idle:"\u5F85\u673A\u6478\u9C7C",bored:"\u65E0\u804A\u6643\u60A0",sleeping:"\u6253\u76F9\u4F11\u7720",thinking:"\u601D\u8003\u89C4\u5212",reading:"\u9605\u8BFB\u8D44\u6599",writing:"\u7F16\u5199\u4EE3\u7801",terminal:"\u8FD0\u884C\u7EC8\u7AEF",searching:"\u8054\u7F51\u68C0\u7D22",browser:"\u64CD\u63A7\u7F51\u9875",delegating:"\u6307\u6325\u5B50\u4EE3\u7406",celebrating:"\u5E86\u795D\u80DC\u5229",praising:"\u6478\u5934\u5938\u5938",waiting:"\u7B49\u4F60\u56DE\u5E94",waiting_approval:"\u7B49\u5F85\u5BA1\u6279",error:"\u9047\u5230\u5F02\u5E38",loaf:"\u8DB4\u7740\u6652\u592A\u9633",floating:"\u53CD\u91CD\u529B\u6D6E\u7A7A",dragged:"\u88AB\u62CE\u8D77\u6765\u5566",dizzy:"\u7729\u6655\u661F\u4E91",redhot:"\u70B8\u6BDB\u7EA2\u6E29",coaxed:"\u987A\u6BDB\u54C4\u597D",drink:"\u8865\u5145\u80FD\u91CF",stretch:"\u4F38\u61D2\u8170\u4E2D",listening:"\u8BA4\u771F\u542C\u6253\u5B57",tired:"\u989D\u5EA6\u544A\u6025"},Ve={idle:"idle.webp",bored:"hum.webp",sleeping:"sleeping.webp",thinking:"thinking.webp",reading:"reading.webp",writing:"typing-bongo.webp",terminal:"running.webp",searching:"searching.webp",browser:"searching.webp",delegating:"delegating.webp",celebrating:"celebrate-confetti.webp",praising:"happy.webp",waiting:"asking.webp",waiting_approval:"approval-wave.webp",error:"oops.webp",vision:"vision-peek.webp",pomodoro:"pomodoro-tea.webp",loaf:"loaf.webp",floating:"float.webp",dizzy:"dizzy.webp",redhot:"redhot.webp",coaxed:"coaxed.webp",forgiven:"forgiven.webp",puffed:"puffed.webp",sulk:"sulk.webp",yawn:"yawn.webp",drink:"drink.webp",stretch:"stretch.webp",listening:"listening.webp",surprised:"surprised.webp",tired:"tired.webp",dangle1:"dangle-1.webp",dangle2:"dangle-2.webp"},Je={idle:"chibi/f0.webp",celebrating:"chibi/f1.webp",praised:"chibi/f16.webp",sleeping:"chibi/f2.webp",terminal:"chibi/f4.webp",reading:"chibi/f7.webp",thinking:"chibi/f8.webp",writing:"chibi/f10.webp",delegating:"chibi/f11.webp",searching:"chibi/f13.webp",browser:"chibi/f13.webp",waiting:"chibi/f0.webp",error:"chibi/f15.webp",loaf:"chibi/f19.webp"};function _t(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ze(i){if(!(i>0)||!Number.isFinite(i))return"\u5373\u5C06\u5237\u65B0";let a=Math.max(1,Math.round(i/1e3)),u=Math.floor(a/86400),n=Math.floor(a%86400/3600),v=Math.floor(a%3600/60);return u?u+"d"+n+"h":n?n+"h"+v+"m":Math.max(1,v)+"m"}function $e(i,a){try{let st=function(t){try{typeof window.__geminiPetCmd=="function"&&window.__geminiPetCmd(JSON.stringify(t))}catch{}},Ot=function(){try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(t=>{t!==c&&(t.removeAttribute("data-gp-live"),t.remove())})}catch{}},g=function(t,d,T=3600,G=""){if(!n()){ht();return}P=t,nt=d,$=G,B=Date.now()+T,O(!0),setTimeout(()=>{if(!n()){ht();return}Date.now()>=B-30&&O(!0)},T+40)},qt=function(){let t=Date.now();if(dt=t,_.play("PURR"),B>t&&(P==="dizzy"||P==="redhot")||l&&l.getShakeScore()>=5){l&&l.setShakeScore(0),B=0,g("coaxed","\u54FC\u2026\u5495\u565C\u565C\u2026\u624D\u4E0D\u662F\u56E0\u4E3A\u88AB\u987A\u6BDB\u624D\u539F\u8C05\u4F60\u55B5\uFF01",3400,"\u2665"),st({type:"headpat"});return}gt=t+2600,O(!0),setTimeout(()=>O(!0),2650),st({type:"headpat"})},Et=function(t){if(I=!!t,H.style.display=I?"":"none",I){_.unlock();let d=m?.affinity?.label||"",T=(m?.tonePresets||[]).find(G=>G.id===(m?.settings?.tonePreset||"catgirl"));Bt&&(Bt.textContent="\u{1F4AC} "+(T?.label||"Gemini \u5A18")+(d?" \xB7 \u2665 "+d:"")),setTimeout(()=>{try{Tt?.focus()}catch{}},20)}},ot=function(){if(!n()){ht();return}if(dt=Date.now(),m?.settings?.typingSync===!1)return;let t=Date.now();o=o.filter(T=>t-T<1500),o.push(t);let d=m?.main?.status||"idle";l.isDragging()||gt>t||d!=="idle"&&d!=="bored"||(o.length>=9?(P!=="happy"||t>B-500)&&g("happy","\u54C7\uFF01\u4E3B\u4EBA\u6253\u5B57\u624B\u901F\u597D\u50CF\u95EA\u7535\u5440\u2726",2400,"\u2726"):!k&&P!=="dizzy"&&P!=="redhot"&&(P!=="listening"||t>B-400)&&g("listening","\u55EF\u55EF\uFF0C\u8BA4\u771F\u542C\u4E3B\u4EBA\u6572\u6307\u4EE4\u4E2D\u55B5\uFF5E",2e3,"\u266A"))},R=function(){if(!n())return ht(),!1;Ot();let t=Se();if(!t)return!1;if(c.parentElement!==t){try{getComputedStyle(t).position==="static"&&(t.style.position="relative")}catch{}t.appendChild(c),e=t}let d=Ae(t);if(r!==d){if(r)try{r.removeEventListener("input",ot,!0)}catch{}r=d,r.addEventListener("input",ot,!0)}return!0},Gt=function(t){let T=(t==="loaf"?-2:-8)+L;c.style.right=Math.round(z)+"px",c.style.bottom="calc(100% + "+Math.round(T)+"px)"},Wt=function(){let t=Number(m?.settings?.quotaThreshold??5);return Number.isFinite(t)?Math.max(1,Math.min(50,Math.round(t))):5},pe=function(t){if(!t||!Array.isArray(t.groups)||!t.groups.length)return Q;Jt=t;let d=String(t?.speed?.model||m?.main?.modelName||""),T=/claude|anthropic|sonnet|opus|haiku|gpt/i.test(d),G=t.groups.find(at=>{let Pt=((at.id||"")+" "+(at.name||"")).toLowerCase();return T?/3p|claude|anthropic|gpt/.test(Pt):/gemini/.test(Pt)})||t.groups[0];if(!G)return Q;let A=at=>{if(!at||at.available===!1||at.disabled)return null;if(at.expired)return 1;let Pt=typeof at.remaining=="number"?at.remaining:at.remainingFraction;return typeof Pt=="number"&&Number.isFinite(Pt)&&Pt>=0&&Pt<=1?Pt:null},ut=G.windows?.["5h"]||G.fiveHour,it=G.windows?.weekly||G.weekly,V=A(ut),E=A(it),ft=[];V!==null&&ft.push("5h "+Math.round(V*100)+"%"),E!==null&&ft.push("\u5468 "+Math.round(E*100)+"%");let Yt=G.name||G.id||"\u5F53\u524D\u6A21\u578B",$t=ft.length?Yt+" \xB7 "+ft.join(" \xB7 "):Yt,W=null,rt=null,jt=null;V!==null&&(E===null||V<=E)?(W="5h\u989D\u5EA6",rt=V,jt=ut):E!==null&&(W="\u5468\u989D\u5EA6",rt=E,jt=it);let b=Wt(),N=rt!==null&&rt<b/100,pt=rt!==null?rt*100:100,ce=pt<1&&pt>0?pt.toFixed(1):String(Math.round(pt)),ee=jt?.resetAt?Math.max(0,Date.parse(jt.resetAt)-Date.now()):0,ie=Ze(ee);Q={groupName:Yt,fivePct:V!==null?Math.round(V*100):null,weekPct:E!==null?Math.round(E*100):null,minFrac:rt,isLow:N,summaryText:$t,alertText:N?"\u26A0 "+Yt+" "+W+"\u4EC5\u5269 "+ce+"%\uFF08"+ie+"\u540E\u5237\u65B0\uFF09\uFF0C\u5FEB\u6CA1\u7535\u5566\u55B5\u{1F50B}":""};let ae=m?.settings?.quotaAlert!==!1,ne=Date.now();return N&&ae&&(!Ft||ne-te>3e5)&&(te=ne,g("tired",Q.alertText,7e3,"\u{1F50B}"),st({type:"quotaAlert",message:Q.alertText})),Ft=N,Vt()&&Nt&&Nt.ensureSettingsMounted(),Q},O=function(t){if(!R()||!m)return;let d=m.settings||{},T=d.displayMode!=="desktop";if(c.setAttribute("data-hidden",T?"0":"1"),!T)return;let G=Date.now(),A=m.main||{},ut=m.subagents||[],it=Array.isArray(m.pendingConfirmations)?m.pendingConfirmations:[],V=it.find(y=>y.kind==="approval"),E=G<gt,ft=G<B&&P,Yt=G<bt,$t=A.active&&A.status!=="idle"&&A.status!=="bored",W=l.isDragging(),rt=l.isDragMoved(),jt=l.getShakeScore(),b=A.status||"idle",N=A.actionText||"\u5F85\u673A\u4E2D",pt="";W&&rt?jt>=9?(b="redhot",N="\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",pt="\u{1F4A2}"):jt>=5?(b="dizzy",N="\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",pt="\u{1F4AB}"):(b="surprised",N="\u55B5\uFF01\uFF1F\u7A81\u7136\u88AB\u4E3B\u4EBA\u62CE\u8D77\u6765\u4E86\uFF01",pt="\u2757"):E?(b="pat",N=k==="loaf"?"\u8DB4\u7740\u88AB\u4E3B\u4EBA\u547C\u565C\u547C\u565C\u2026\u6696\u547C\u547C\u7684\u55B5\uFF5E":"\u547C\u565C\u565C\u2026\u518D\u591A\u6478\u4E24\u4E0B\u55B5\uFF5E",pt="\u2665"):A.status==="praising"&&(!ft||P==="loaf")?(b="praising",N=A.praiseLine||A.actionText||"\u8F9B\u82E6\u5566~ \u8FD9\u5757\u4EA4\u63A5\u5F97\u5F88\u6F02\u4EAE\uFF01",pt="\u2665"):ft?(b=P,N=nt||Qe[P]||N,pt=$||""):V?(b="waiting_approval",N=V.summary||A.actionText||"\u6709\u540E\u53F0\u5BF9\u8BDD\u6B63\u5728\u7B49 Allow/Reject \u786E\u8BA4\u55B5\uFF01",pt="\u23F3"):X!==0&&!$t?(b="terminal",N=X>0?"\u6E9C\u8FBE\u6E9C\u8FBE\u2026\u5411\u53F3\u5DE1\u903B\u8FB9\u6846\u55B5\uFF5E":"\u54D2\u54D2\u54D2\u2026\u5728\u8F93\u5165\u6846\u4E0A\u6563\u6B65\u5DE1\u903B\u4E2D\uFF5E"):L>28?(b="floating",N="\u60AC\u505C\u5728\u534A\u7A7A\u5077\u770B\u4E3B\u4EBA\u5199\u5B57~\uFF08\u62D6\u4E0B\u53BB\u6216\u70B9\u5F52\u4F4D\u843D\u4E0B\uFF09"):k==="float"?(b="floating",N=$t?"\u53CD\u91CD\u529B\u60AC\u6D6E\u76EF\u7740\u5E72\u6D3B\u4E2D\uFF1A"+(A.actionText||"\u5DE5\u4F5C"):"\u53CD\u2014\u2014\u91CD\u2014\u2014\u529B\u2014\u2014\u55B5\uFF5E\uFF08\u6B63\u5728\u7A7A\u4E2D\u7FFB\u8EAB\uFF09"):k==="loaf"&&(b="loaf",N=$t?"\u8DB4\u5728\u8F93\u5165\u6846\u4E0A\u76D1\u5DE5\u4E2D\uFF1A"+(A.actionText||"\u5DE5\u4F5C"):"\u8212\u8212\u670D\u670D\u8DB4\u5728\u8F93\u5165\u6846\u7BEE\u5B50\u4E0A\u6652\u592A\u9633\u55B5\uFF5E"),Gt(b);let ce=it.map(y=>`${y.id}:${y.remindCount||0}:${y.canQuickAction}:${y.elapsedSec||0}`),ee=JSON.stringify({h:E,pk:b,dl:N,fx:pt,b:wt,m:A,s:ut,d:d.displayMode,p:d.praiseMode,sk:d.skin||"default",pp:d.pixelProps!==!1,mp:k,dr:W&&rt,lf:L>28,wl:X,lb:Yt,fl:D,ap:et,pc:ce});if(!t&&ee===tt)return;tt=ee;let ie=!1;for(let y of it){let Ht=It.get(y.id);(Ht===void 0||(y.remindCount||0)>Ht)&&(ie=!0),It.set(y.id,y.remindCount||0)}ie&&d.alertSound!==!1&&_.play("CHIME");let ae=JSON.stringify(it);if(ae!==Z)if(Z=ae,!it.length)J.style.display="none",J.innerHTML="";else{let y=it.slice(0,4),Ht=Math.max(0,it.length-y.length);J.style.display="",J.innerHTML=y.map(h=>{let Ct=h.kind==="plan_review"?"plan":h.kind==="turn_done"?"done":"",yt=h.kind==="plan_review"?"\u{1F4CB} \u7B49\u62CD\u677F":h.kind==="turn_done"?"\u2726 \u5DF2\u5B8C\u6210":"\u26A0 \u5F85\u5BA1\u6279",Xt=h.kind==="approval"&&h.canQuickAction?'<div class="gp-card-acts"><button type="button" class="gp-card-act allow" data-gpc-act="allow" data-gpc-id="'+_t(h.id)+'">\u5141\u8BB8</button><button type="button" class="gp-card-act reject" data-gpc-act="reject" data-gpc-id="'+_t(h.id)+'">\u62D2\u7EDD</button></div>':"";return'<div class="gp-card" data-gpc-card="'+_t(h.id)+'" style="border-left-color:'+_t(h.projectColor||"#38bdf8")+'"><div class="gp-card-head"><span class="gp-card-proj">'+_t((h.projectName||"Antigravity")+" \xB7 "+(h.sessionTitle||""))+'</span><span class="gp-card-meta"><span class="gp-card-kind '+Ct+'">'+yt+"</span><span>"+(h.elapsedSec||0)+'s</span><button type="button" class="gp-card-del" data-gpc-del="'+_t(h.id)+'" title="\u5FFD\u7565">\xD7</button></span></div><div class="gp-card-sum">'+_t(h.summary||"")+"</div>"+Xt+"</div>"}).join("")+(Ht>0?'<div class="gp-stack-more"><span>+'+Ht+' \u6761\u5F85\u786E\u8BA4</span><button type="button" class="gp-card-del" data-gpc-clear="1" title="\u5FFD\u7565\u5168\u90E8">\u5FFD\u7565\u5168\u90E8</button></div>':""),J.querySelectorAll("[data-gpc-del]").forEach(h=>{h.addEventListener("click",Ct=>{Ct.stopPropagation();let yt=h.getAttribute("data-gpc-del");yt&&st({type:"confirmationDismiss",id:yt})})}),J.querySelectorAll("[data-gpc-act]").forEach(h=>{h.addEventListener("click",Ct=>{Ct.stopPropagation();let yt=h.getAttribute("data-gpc-id"),Xt=h.getAttribute("data-gpc-act");yt&&Xt&&(h.disabled=!0,st({type:"confirmationAction",id:yt,decision:Xt}))})}),J.querySelectorAll("[data-gpc-card]").forEach(h=>{h.addEventListener("click",Ct=>{Ct.stopPropagation();let yt=h.getAttribute("data-gpc-card");yt&&st({type:"confirmationFocus",id:yt})})}),J.querySelector("[data-gpc-clear]")?.addEventListener("click",h=>{h.stopPropagation(),st({type:"confirmationDismissAll"})})}let ne=l.getActiveSkin();l.syncRigSkin(!1),zt.style.display=d.pixelProps===!1?"none":"";let at=b==="pat"?"pat.webp":Ve[b]||"idle.webp";if(!E&&!W&&!ft&&A.status==="celebrating"&&ut.length>0&&b==="celebrating")at="proud.webp";else if(!E&&!W&&!ft&&X!==0)at=et%2===0?"running.webp":"happy.webp";else if(!E&&!W&&!ft&&!k&&b==="idle"){let y=et%16;at=y===5||y===6?"idle-2.webp":y===11||y===12?"idle-3.webp":y===15?"yawn.webp":"idle.webp"}let Pt=l.resolveSprite(at),Ut=A.status==="praising"&&!W&&!E,Mt=["gp-main"];W&&rt?Mt.push("gp-dragged"):b==="dizzy"||b==="redhot"?Mt.push("gp-dizzy"):b==="loaf"?Mt.push("gp-loaf"):b==="floating"?Mt.push("gp-floating"):X!==0?Mt.push("gp-walking"):Ut?Mt.push("gp-praising"):(E||b==="celebrating"||b==="happy"||b==="coaxed")&&Mt.push("gp-happy"),Yt&&Mt.push("gp-land"),D&&Mt.push("gp-flip-left");let je='<svg class="gp-pat-hand" viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><path d="M8 16 C8 10 13 6 19 6 C25 6 29 10 29 15 C29 20 25 23 18 23 C12 23 8 20 8 16 Z" fill="#ffe8dc" stroke="#7c3aed" stroke-width="2"/><path d="M13 13 L13 18 M18 12 L18 18 M23 13 L23 18" stroke="#f472b6" stroke-width="1.8" stroke-linecap="round"/></svg>',He=ut.length?ut.slice(0,4).map((y,Ht)=>{let h=y.status==="praised"||Ut&&!y.active,Ct=h?"chibi/f16.webp":Je[y.status]||"chibi/f8.webp",yt=v[Ct]||"",Xt=(y.role?y.role+": ":"")+(y.actionText||"");return'<div class="gp-chibi-wrap" title="'+_t(Xt)+'"><div class="gp-chibi-tip">'+_t(y.actionText||y.role)+'</div><div class="gp-chibi '+(h?"gp-praised":"")+'" style="animation-delay:'+(Ht*.2).toFixed(2)+'s">'+(h?je+'<span class="gp-sub-heart">\u2665</span>':"")+'<img src="'+yt+'" alt="sub" /></div></div>'}).join(""):"",ge=!W&&!E&&!ft&&A.status==="celebrating"&&d.tokenReport!==!1&&!!A.turnTokenReport,de=!W&&!E&&!ft&&A.status==="waiting_approval",Fe=W&&rt||E||ft||Ut||ge||de,se=Ut&&!W&&!E&&!ft?A.praiseLine||"\u8F9B\u82E6\u5566\uFF5E\u6478\u6478\u5934\u5938\u5956\u55B5\u2726":de?A.actionText||"\u23F3 \u6709\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85 Allow/Reject \u5BA1\u6279\u786E\u8BA4\u55B5\uFF01":ge?A.turnTokenReport:E&&m?.memory?.quip&&Math.random()<.35?m.memory.quip:N,Ge=ge||typeof se=="string"&&se.indexOf("\u{1F4CA}")>=0?"token":de||b==="tired"||b==="redhot"||b==="dizzy"||A.status==="error"?"warn":E||Ut||b==="pat"||b==="coaxed"||b==="praising"||b==="happy"?"praise":"soft";if(Fe){let y=S.style.display==="none";S.style.display="",S.setAttribute("data-mood",Ge),q.textContent!==se&&(q.textContent=se),y&&(S.style.animation="none",S.offsetWidth,S.style.animation="")}else S.style.display="none";let xe=JSON.stringify({subs:ut,isPraising:Ut});xe!==Rt&&(Rt=xe,ut.length?(f.style.display="",f.innerHTML=He):(f.style.display="none",f.innerHTML="")),C.className=Mt.join(" "),Y.style.display=L>12||W&&rt?"none":"",W&&rt||(s.style.display!=="none"&&(s.style.display="none"),j.style.display!==""&&(j.style.display=""));let we=ne+":"+at;we!==St&&(St=we,j.src=Pt),pt?(lt.style.display="",lt.textContent=pt):lt.style.display="none",W&&rt?C.style.transform="rotate("+l.getDragTiltDeg().toFixed(1)+"deg) scale(1.04)":C.style.transform=""},me=function(){if(Zt&&clearTimeout(Zt),!n())return;let t=Ie(m?.settings?.bubbleActivity||"normal");Zt=setTimeout(()=>{if(!n()){ht();return}try{let d=Date.now(),T=m?.main||{},G=m?.settings||{};if(G.displayMode==="desktop")return;if(!ze({isDragging:l.isDragging(),isDropping:bt>d,isSleeping:T.status==="sleeping",isChatOpen:I,isWaitingReply:mt,isApprovalActive:T.status==="waiting_approval",isAgentBusy:!!(T.active&&T.status!=="idle"&&T.status!=="bored"),isContextMenuOpen:!1,isHiddenByBlacklist:!1,isSettingsOpen:Vt()})){T.active&&X!==0&&(X=0,O(!0));return}if(gt>d||d<B||L>28||k||d-dt<1e4)return;if(Math.random()<.25){dt=d;let ut=Math.max(40,(e?.clientWidth||500)-96),it=z>ut*.65?-1:z<36?1:Math.random()<.5?-1:1;X=it,D=it>0;let V=Math.round(32+Math.random()*68);z=Math.max(18,Math.min(ut,z+it*V)),O(!0);let E=setInterval(()=>{if(!n()||X===0){clearInterval(E);return}et++,O(!1)},210);setTimeout(()=>{if(clearInterval(E),!n()){ht();return}X=0,O(!0)},1900)}else{dt=d;let ut=G.tonePreset||"catgirl",it=re[ut]||re.catgirl,V=De(it,At);At={lastLine:V.text,lastPose:V.pose},g(V.pose||"happy",V.text,5600,"\u266A")}}finally{me()}},t)},Kt=function(){if(n())try{st({type:"pageTelemetry",...ue()})}catch{}},ht=function(){if(!he){he=!0;try{Zt&&clearTimeout(Zt)}catch{}try{clearInterval(Oe)}catch{}try{clearInterval(Ne)}catch{}try{clearInterval(Ye)}catch{}try{window.removeEventListener("focus",Kt)}catch{}try{window.removeEventListener("blur",Kt)}catch{}try{l.cleanup()}catch{}try{be.disconnect()}catch{}try{r&&r.removeEventListener("input",ot,!0)}catch{}try{c.removeAttribute("data-gp-live"),c.remove()}catch{}if(n()){try{document.getElementById(Qt)?.remove()}catch{}try{document.getElementById(oe)?.remove()}catch{}}}};if(window.__geminiComposerPet&&window.__geminiComposerPet.version===fe)return window.__geminiComposerPet.setState(a),"already-mounted";try{window.__geminiComposerPet?.destroy?.()}catch{}try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(t=>{t.removeAttribute("data-gp-live"),t.remove()})}catch{}let u="gp-"+Math.random().toString(36).slice(2)+"-"+Date.now();window.__geminiComposerPetInst=u;let n=()=>window.__geminiComposerPetInst===u,v=i||{},x=[];if(setTimeout(()=>{try{for(let t of Object.values(v)){let d=new Image;d.src=t,typeof d.decode=="function"&&d.decode().catch(()=>{}),x.push(d)}}catch{}},80),!document.getElementById(oe)){let t=document.createElement("style");t.id=oe,t.textContent=ke,document.head.appendChild(t)}let c=document.createElement("div");c.id="ag-gemini-pet-dock",c.setAttribute("data-ag-no-i18n",""),c.setAttribute("data-ag-owned","1"),c.setAttribute("data-gp-live","1"),c.setAttribute("data-gp-inst",u);let S=document.createElement("div");S.className="gp-toast",S.style.display="none",S.innerHTML='<svg class="gp-toast-ears" viewBox="0 0 36 12" aria-hidden="true"><path class="ear-out" d="M3 11 C3.5 5 5.8 1.5 8.5 1.5 C11.2 1.5 13 5.5 14 11" /><path class="ear-in" d="M6.2 10.5 C6.7 6.8 7.6 4.5 8.6 4.5 C9.6 4.5 10.6 7 11.2 10.5 Z" /><path class="ear-out" d="M22 11 C23 5.5 24.8 1.5 27.5 1.5 C30.2 1.5 32.5 5 33 11" /><path class="ear-in" d="M24.8 10.5 C25.4 7 26.4 4.5 27.4 4.5 C28.4 4.5 29.3 6.8 29.8 10.5 Z" /><path class="spark" d="M18 0.5 L18.8 3.2 L21.5 4 L18.8 4.8 L18 7.5 L17.2 4.8 L14.5 4 L17.2 3.2 Z" /></svg><span class="gp-toast-txt"></span><svg class="gp-toast-tail" viewBox="0 0 16 10" aria-hidden="true"><path class="tail-fill" d="M1 0 L14 0 C11 2 9.5 5 10.5 8.5 C6.5 4.8 4 1.5 1 0 Z" /><path class="tail-stroke" d="M2 1.2 C4.5 2.2 6.8 5 10.5 8.5 C9.5 5.2 10.8 2.6 13.5 1.2" /></svg>';let q=S.querySelector(".gp-toast-txt"),M=document.createElement("div");M.className="gp-stage";let f=document.createElement("div");f.className="gp-chibis",f.style.display="none";let C=document.createElement("div");C.className="gp-main",C.title="\u6309\u4F4F\u62D6\u62FD(\u677E\u624B\u81EA\u7136\u4E0B\u843D \xB7 \u6447\u6643\u4F1A\u6655) \xB7 \u5355\u51FB\u8DA3\u5473\u52A8\u4F5C \xB7 \u53CC\u51FB\u6478\u5934 \xB7 \u53F3\u952E\u5207\u6362\u8DB4\u7740/\u7AD9\u7ACB";let Y=document.createElement("div");Y.className="gp-shadow";let j=document.createElement("img");j.alt="Gemini \u5A18";let s=document.createElement("div");s.className="gp-rig",s.style.display="none";let Lt=document.createElement("img");Lt.className="gp-rig-tail";let p=document.createElement("img");p.className="gp-rig-legl";let w=document.createElement("img");w.className="gp-rig-legr";let xt=document.createElement("img");xt.className="gp-rig-body",s.appendChild(Lt),s.appendChild(p),s.appendChild(w),s.appendChild(xt);let zt=Te({onHop:()=>{_.play("CHIME"),st({type:"interaction",kind:"props"}),g("happy","\u50CF\u7D20\u5C0F\u4F19\u4F34\u548C\u5C0F\u4ED9\u4EBA\u638C\u4E5F\u5728\u8F93\u5165\u6846\u966A\u7740\u4E3B\u4EBA\u55B5\u2726",2400,"\u2726")}}),J=document.createElement("div");J.className="gp-stack",J.style.display="none";let H=document.createElement("div");H.className="gp-chat-pop",H.style.display="none",H.innerHTML='<div class="gp-chat-head"><span class="gp-chat-title">\u{1F4AC} \u5BF9\u8BDD\u4E2D</span><button type="button" class="gp-chat-close">\u6536\u8D77</button></div><div class="gp-chat-body">\u70B9\u6211\u53EF\u4EE5\u8DDF\u6211\u95F2\u804A\u6216\u67E5\u8FD1\u51B5\uFF0C\u652F\u6301 /pat /loaf /sleep \u54E6~</div><form class="gp-chat-form"><input class="gp-chat-input" type="text" placeholder="\u8DDF Gemini \u5A18\u8BF4\u70B9\u5565 (Enter\u53D1\u9001)" /><button class="gp-chat-send" type="submit">\u53D1\u9001</button></form>';let Bt=H.querySelector(".gp-chat-title"),F=H.querySelector(".gp-chat-body"),Tt=H.querySelector(".gp-chat-input"),Dt=H.querySelector(".gp-chat-form"),kt=H.querySelector(".gp-chat-send"),lt=document.createElement("span");lt.className="gp-fx",lt.style.display="none",C.appendChild(Y),C.appendChild(j),C.appendChild(s),C.appendChild(lt),M.appendChild(f),M.appendChild(zt),M.appendChild(C),c.appendChild(J),c.appendChild(H),c.appendChild(S),c.appendChild(M);let St="",Rt="",Z="",It=new Map,m=a,_=Be({isEnabled:()=>m?.settings?.soundEnabled!==!1}),I=!1,K="",U="",mt=!1,ct="",At={lastLine:"",lastPose:""},gt=0,wt=!1,z=54,L=0,k="",P="",nt="",$="",B=0,X=0,bt=0,D=!1,tt="",e=null,r=null,o=[],dt=Date.now(),et=0,Q=null,Jt=null,Ft=!1,te=0,l=null;S.addEventListener("click",t=>{t.stopPropagation(),!(l.isDragging()||m?.main?.status==="waiting_approval")&&Et(!I)}),H.querySelector(".gp-chat-close")?.addEventListener("click",t=>{t.stopPropagation(),Et(!1)}),Dt?.addEventListener("submit",t=>{t.preventDefault(),t.stopPropagation();let d=String(Tt?.value||"").trim();!d||mt||(_.unlock(),mt=!0,ct="",kt&&(kt.disabled=!0),F&&(F.textContent="\u6211: "+d+`

Gemini \u5A18: \u2026`),Tt&&(Tt.value=""),st({type:"chatSend",sessionId:K||void 0,message:d}))}),l=Ce({dock:c,mainEl:C,mainImgEl:j,shadowEl:Y,rigEl:s,rigTailEl:Lt,rigLegLEl:p,rigLegREl:w,rigBodyEl:xt,toastEl:S,toastTxtEl:q,fxEl:lt,sprites:v,getState:()=>m,isAlive:n,getCustomRight:()=>z,setCustomRight:t=>{z=t},getCustomLift:()=>L,setCustomLift:t=>{L=t},getManualPose:()=>k,setManualPose:t=>{k=t},getFlipLeft:()=>D,setFlipLeft:t=>{D=t},setWalkingDir:t=>{X=t},getCurrentAnchor:()=>e,setLastActivityAt:t=>{dt=t},getLastMainFile:()=>St,setLastMainFile:t=>{St=t},getQuotaInfo:()=>Q,render:t=>O(t),setTempReaction:g,triggerHeadpat:qt,onSound:t=>_.play(t),onInteraction:(t,d)=>st({type:"interaction",kind:t,detail:d}),onLandBounce:t=>{_.play("BOING"),bt=Date.now()+t,O(!0),setTimeout(()=>{bt=0,O(!0)},t+20)}});let Nt=null;Nt=_e({getState:()=>m,sendCmd:st,getQuotaThreshold:Wt,getQuotaInfo:()=>Q,reEvaluateQuota:()=>{Ft=!1,Jt&&pe(Jt)},getManualPose:()=>k,setManualPose:t=>{k=t,L=0},resetPetPosition:()=>{z=54,L=0,k="",P="",B=0},render:t=>O(t)});let Oe=setInterval(()=>{if(!n()){ht();return}if((m?.settings||{}).displayMode==="desktop"||l.isDragging()||gt>Date.now()||Date.now()<B||k)return;((m?.main?.status||"idle")==="idle"||X!==0)&&(et++,O(!1))},850),Zt=null;me();let be=new MutationObserver(()=>{if(!n()){ht();return}Ot(),c.isConnected||O(!0),!l.isDragging()&&Vt()&&Nt.ensureSettingsMounted()});be.observe(document.body,{childList:!0,subtree:!0});async function le(){let t=await Pe();t&&pe(t)}let Ne=setInterval(()=>{if(!n()){ht();return}le()},15e3);setTimeout(()=>{if(!n()){ht();return}le()},1500);let Ye=setInterval(Kt,2500);window.addEventListener("focus",Kt),window.addEventListener("blur",Kt),setTimeout(Kt,600);let he=!1,ye=0,ve=0;return window.__geminiComposerPet={version:fe,setState(t){if(!n()){ht();return}if(l.isDragging()){m=t;return}m=t;let d=Date.now();t?.visionResult?.ts&&t.visionResult.ts!==ye?(ye=t.visionResult.ts,g("vision",t.visionResult.text,8e3,"\u{1F440}")):t?.energy?.breakDue&&d-ve>6e5?(ve=d,g("pomodoro","\u4E3B\u4EBA\u5DF2\u7ECF\u8FDE\u7EED\u4E13\u6CE8 "+t.energy.workMinutes+" \u5206\u949F\u5566\uFF0C\u8D77\u8EAB\u559D\u53E3\u6C34\u4F38\u4E2A\u61D2\u8170\u55B5\u{1F4A7}",7500,"\u{1F4A7}")):O(!1),Vt()&&Nt.ensureSettingsMounted()},setPose(t){return k=t||"",L=0,O(!0),k},playAction(t){return t==="drink"?g("drink","\u5428\u5428\u5428\uFF5E\u8865\u6EE1\u80FD\u91CF\u7EE7\u7EED\u5E72\u6D3B\uFF01",3200,"\u{1F4A7}"):t==="stretch"?g("stretch","\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726"):t==="dizzy"?g("dizzy","\u55B5\u545C\u545C\u2026\u6655\u5934\u8F6C\u5411\u4E86 >_<",3600,"\u{1F4AB}"):t==="loaf"?(k="loaf",L=0,P="",B=0,O(!0)):t==="stand"&&(z=54,k="",L=0,P="",B=0,l.setShakeScore(0),c.style.transform="",c.style.transition="",O(!0)),!0},mountSettings(){return Nt.ensureSettingsMounted()},checkQuota(t){return t?pe(t):le().then(()=>Q)},onChatEvent(t){if(!(!n()||!t||typeof t!="object")){if(t.type==="start"){!K&&t.sessionId&&(K=t.sessionId),t.requestId&&(U=t.requestId);return}if(!(t.sessionId&&K&&t.sessionId!==K)&&!(t.requestId&&U&&t.requestId!==U))if(t.type==="mood"&&t.mood)g(t.mood,ct||"\u2026",6500,"\u2726"),_.play(t.mood==="redhot"||t.mood==="puffed"?"ANGRY":"CHIME");else if(t.type==="delta"&&t.text)ct+=t.text,F&&(F.textContent=ct);else if(t.type==="done"){mt=!1,kt&&(kt.disabled=!1);let d=String(t.text||ct||"").trim();F&&d&&(F.textContent=d),t.mood&&d&&g(t.mood,d,5600,"\u2726"),_.play("SPARKLE")}else t.type==="error"&&(mt=!1,kt&&(kt.disabled=!1),F&&(F.textContent="\u521A\u521A\u8D70\u795E\u4E86\u4E00\u4E0B\uFF0C\u518D\u8BF4\u4E00\u904D\u597D\u4E0D\u597D\u55B5~"))}},getTelemetry(){return ue()},tryClickApproval(t){return Le(t)},getDebugState(){return{version:fe,spriteCount:Object.keys(v).length,dockCount:document.querySelectorAll("#ag-gemini-pet-dock").length,customRightPx:z,customLiftPx:L,manualPose:k,tempMood:P,shakeScore:l.getShakeScore(),dragging:l.isDragging(),quotaInfo:Q}},destroy:ht},O(!0),Vt()&&Nt.ensureSettingsMounted(),"mounted"}catch(u){return"err:"+String(u&&u.stack?u.stack:u)}}if(typeof window<"u"&&window.__GP_BOOT_STATE__){let i=$e(window.__GP_BOOT_SPRITES__,window.__GP_BOOT_STATE__);window.__GP_BOOT_RESULT__=i}})();
