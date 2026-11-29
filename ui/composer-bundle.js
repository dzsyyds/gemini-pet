(()=>{var le="ag-gemini-pet-composer-css",Me=`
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
`;var ee="ag-gemini-pet-settings-sec",$e=new Set(["Appearance","\u5916\u89C2","\u5916\u89C0","\u5916\u89B3","General","\u901A\u7528","\u4E00\u822C"]);function Le(){let a=Array.from(document.querySelectorAll('[data-testid="agent-input-box"] .surface-composer-card')).filter(n=>!n.closest('[data-testid="subagent-tab-conversation"]')),i=a.find(n=>n.offsetWidth>0&&n.offsetHeight>0);if(i||a[0])return i||a[0];let u=Array.from(document.querySelectorAll('[data-testid="agent-input-box"]')).filter(n=>!n.closest('[data-testid="subagent-tab-conversation"]'));return u.find(n=>n.offsetWidth>0&&n.offsetHeight>0)||u[0]||null}function Te(a){return a?a.closest('[data-testid="agent-input-box"]')||a:null}function ae(){return!!document.querySelector('[role="dialog"]')}function qe(){let a=null;for(let n of document.querySelectorAll('[role="dialog"] h2'))if($e.has((n.textContent||"").trim())&&(a=n.closest("div.p-6")||n.parentElement?.parentElement,a))break;if(!a)return null;let i=Array.from(a.querySelectorAll("div.space-y-2")).filter(n=>!n.id.startsWith("ag-cs-")&&n.id!==ee&&!n.parentElement?.closest("div.space-y-2")),u=i[i.length-1];return{panel:a,mountParent:u?.parentElement||a}}async function Ce(){try{let a=null;return typeof window.agPulseHost?.getMetrics=="function"&&(a=await window.agPulseHost.getMetrics({force:!1}).catch(()=>null)),!a&&typeof window.__agPrismMetricsBridge?.getMetrics=="function"&&(a=await window.__agPrismMetricsBridge.getMetrics({force:!1}).catch(()=>null)),a}catch{return null}}var ta=/^(Allow|Approve|Run|Accept|Proceed|允许|同意|批准|继续执行)(\s.*)?$/i,ea=/^(Reject|Deny|Cancel|Decline|拒绝|取消)(\s.*)?$/i;function aa(a){if(!a||a.disabled||a.closest("#ag-gemini-pet-dock")||a.closest('[role="dialog"]'))return!1;let i=a.getBoundingClientRect();return i.width>8&&i.height>8}function _e(){try{let a=Array.from(document.querySelectorAll("button")).filter(aa),i=a.filter(k=>ta.test((k.textContent||"").trim())),u=a.filter(k=>ea.test((k.textContent||"").trim())),n=[];for(let k of i){let S=k.parentElement?.parentElement||k.parentElement,l=u.find(E=>S&&S.contains(E));l&&n.push({allowBtn:k,rejectBtn:l})}if(n.length===1)return{found:!0,unique:!0,allowBtn:n[0].allowBtn,rejectBtn:n[0].rejectBtn,allowLabel:(n[0].allowBtn.textContent||"").trim().slice(0,24),rejectLabel:(n[0].rejectBtn.textContent||"").trim().slice(0,24)};if(n.length>1)return{found:!0,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}catch{}return{found:!1,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}function Be(a){let i=_e();if(!i.found||!i.unique)return{clicked:!1,reason:i.found?"not_unique":"not_found"};let u=a==="reject"?i.rejectBtn:i.allowBtn;if(!u||u.disabled)return{clicked:!1,reason:"disabled"};try{return u.click(),{clicked:!0}}catch{return{clicked:!1,reason:"click_error"}}}function me(){let a=_e(),i=0;try{let u=document.querySelectorAll('[data-testid*="approval" i], [aria-label*="Waiting" i], [aria-label*="Approval" i]');for(let n of u)!n.closest("#ag-gemini-pet-dock")&&n.offsetWidth>0&&n.offsetHeight>0&&(i+=1)}catch{}return{hasFocus:typeof document.hasFocus=="function"?document.hasFocus():!0,title:document.title||"",visibleApproval:{found:a.found,unique:a.unique,allowLabel:a.allowLabel,rejectLabel:a.rejectLabel},sidebarPendingCount:i}}function Re({onHop:a}){let i=document.createElement("div");return i.className="gp-props",i.title="\u50CF\u7D20\u5C0F\u4F19\u4F34 & \u5C0F\u4ED9\u4EBA\u638C\u76C6\u683D \xB7 \u70B9\u4E00\u70B9\u4E00\u8D77\u8E66\u54D2\u55B5",i.innerHTML='<svg class="gp-pix-buddy" viewBox="0 0 18 14" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="11" height="8" fill="#d97757" /><rect x="1" y="6" width="2" height="1" fill="#d97757" /><rect x="2" y="7" width="1" height="1" fill="#d97757" /><rect x="1" y="8" width="2" height="1" fill="#d97757" /><rect x="14" y="7" width="3" height="2" fill="#d97757" /><rect x="6" y="4" width="1" height="3" fill="#18181b" /><rect x="10" y="4" width="1" height="3" fill="#18181b" /><rect x="4" y="10" width="1" height="4" fill="#d97757" /><rect x="6" y="10" width="1" height="4" fill="#d97757" /><rect x="10" y="10" width="1" height="4" fill="#d97757" /><rect x="12" y="10" width="1" height="4" fill="#d97757" /></svg><div class="gp-pix-catwrap"><svg class="gp-pix-cat" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="1" width="1" height="2" fill="#9b7ede" /><rect x="3" y="2" width="1" height="1" fill="#9b7ede" /><rect x="11" y="1" width="1" height="2" fill="#9b7ede" /><rect x="10" y="2" width="1" height="1" fill="#9b7ede" /><rect x="2" y="3" width="10" height="8" fill="#9b7ede" /><rect x="4" y="5" width="1" height="3" fill="#18181b" /><rect x="9" y="5" width="1" height="3" fill="#18181b" /><rect x="12" y="9" width="2" height="1" fill="#8b5cf6" /><rect x="13" y="4" width="1" height="5" fill="#8b5cf6" /><rect x="3" y="11" width="1" height="4" fill="#9b7ede" /><rect x="5" y="11" width="1" height="4" fill="#9b7ede" /><rect x="8" y="11" width="1" height="4" fill="#9b7ede" /><rect x="10" y="11" width="1" height="4" fill="#9b7ede" /></svg><svg class="gp-pix-cactus" viewBox="0 0 10 12" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="2" height="6" fill="#4ade80" /><rect x="5" y="3" width="1" height="5" fill="#86efac" /><rect x="1" y="4" width="1" height="3" fill="#4ade80" /><rect x="2" y="6" width="1" height="1" fill="#4ade80" /><rect x="7" y="5" width="1" height="2" fill="#22c55e" /><rect x="6" y="6" width="1" height="1" fill="#22c55e" /><rect x="1" y="8" width="8" height="1" fill="#a16207" /><rect x="2" y="9" width="6" height="2" fill="#854d0e" /><rect x="3" y="11" width="4" height="1" fill="#713f12" /></svg></div>',i.addEventListener("click",u=>{u.stopPropagation(),i.classList.remove("gp-props-hop"),i.offsetWidth,i.classList.add("gp-props-hop"),setTimeout(()=>i.classList.remove("gp-props-hop"),520),typeof a=="function"&&a()}),i}var Ie=["\u55B5\uFF01\uFF1F\u5E72\u561B\u7A81\u7136\u6233\u6211\u5440\uFF5E","\uFF08\u8033\u6735\u6296\u4E86\u6296\uFF09\u5728\u5F85\u547D\u5462\u55B5\u2726","\u8981\u6478\u5934\u8BF7\u53CC\u51FB\uFF0C\u8981\u6362\u5730\u65B9\u5C31\u62CE\u8D77\u6211\u62D6\u8D70\u55B5\uFF5E","\u266A \u5C3E\u5DF4\u501F\u4F60\u634F\u4E00\u79D2\uFF0C\u4E0D\u8BB8\u62FD\u592A\u7528\u529B\uFF01","\u4E3B\u4EBA\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8BB0\u5F97\u591A\u559D\u6C34\u55B5\u{1F4A7}"];function De({dock:a,mainEl:i,mainImgEl:u,shadowEl:n,rigEl:k,rigTailEl:S,rigLegLEl:l,rigLegREl:E,rigBodyEl:z,toastEl:B,toastTxtEl:b,fxEl:O,sprites:F,getState:G,isAlive:o,getCustomRight:Dt,setCustomRight:r,getCustomLift:x,setCustomLift:St,getManualPose:Gt,setManualPose:$,getFlipLeft:W,setFlipLeft:jt,setWalkingDir:K,getCurrentAnchor:zt,setLastActivityAt:Wt,getLastMainFile:Ct,setLastMainFile:nt,getQuotaInfo:tt,render:Ot,setTempReaction:J,triggerHeadpat:Nt,onLandBounce:dt,onSound:mt,onInteraction:ot,onAmbientPoke:gt}){let g=!1,P=!1,ut=0,At=0,rt=54,U=0,it=0,ht=0,st=0,Et=0,X=0,C=0,v=0,q="",Ft=440,Pt=0,M=0,A=null,et=null,_t=0,Kt="";function Mt(){let m=G()?.settings?.skin;return m&&m!=="default"?m:"default"}function H(m){let d=Mt();return d!=="default"&&F["skins/"+d+"/"+m]||F[m]||F["idle.webp"]||""}function yt(m){let d=Mt();!m&&d===Kt||(Kt=d,q="",S.src=H("rig-tail.webp"),l.src=H("rig-leg-l.webp"),E.src=H("rig-leg-r.webp"),z.src=H("rig-body.webp"))}yt(!0);function e(m){if(v>=9)return{key:"redhot",file:"redhot.webp",toast:"\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",fx:"\u{1F4A2}",useRig:!1};if(v>=5)return{key:"dizzy",file:"dizzy.webp",toast:"\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",fx:"\u{1F4AB}",useRig:!1};if(m-st<220)return{key:"surprised",file:"surprised.webp",toast:"\u55B5\uFF01\uFF1F\u7A81\u7136\u88AB\u4E3B\u4EBA\u62CE\u8D77\u6765\u4E86\uFF01",fx:"\u2757",useRig:!1};let d=(m-st-220)%1050>560;return{key:d?"rig-squint":"rig-open",file:d?"rig-body-squint.webp":"rig-body.webp",toast:d?"\u545C\u54C7\u54C7\u5FEB\u653E\u624B\u561B\uFF1E\uFE4F\uFF1C\uFF08\u5C0F\u811A\u4E71\u8E6C\u4E2D\uFF09":"\u88AB\u4E3B\u4EBA\u63D0\u6E9C\u8D77\u6765\u5566\u55B5\uFF01\u5FEB\u653E\u6211\u56DE\u53BB\uFF5E\u{1F4A6}",fx:d?"\u{1F4A2}":"\u{1F4A6}",useRig:!0}}function p(){if(Pt=0,!g||!P)return;yt(!1);let m=Date.now(),d=e(m),Bt=Mt(),_=!!H("rig-body.webp");a.style.transform="translate3d("+it.toFixed(1)+"px,"+ht.toFixed(1)+"px,0)",i.style.transform="rotate("+C.toFixed(1)+"deg) scale(1.05)",d.useRig&&_?(u.style.display!=="none"&&(u.style.display="none"),k.style.display!==""&&(k.style.display=""),u.style.transform=""):(k.style.display!=="none"&&(k.style.display="none"),u.style.display!==""&&(u.style.display=""),u.style.transform=W()?"scaleX(-1)":"");let y=Bt+":"+d.key;if(y!==q){q=y;let N=H(d.file);d.useRig&&N?z.src=N:N&&(nt(Bt+":"+d.file),u.src=N),B.style.display="",B.setAttribute("data-mood",d.key==="redhot"||d.key==="dizzy"?"warn":d.useRig?"praise":"soft"),b.textContent=d.toast,d.fx?(O.style.display="",O.textContent=d.fx):O.style.display="none"}}let s=m=>{m.button===0&&(m.preventDefault(),m.stopPropagation(),A&&(clearTimeout(A),A=null),a.style.transition="",a.style.transform="",g=!0,P=!1,ut=m.clientX,At=m.clientY,it=0,ht=0,Et=m.clientX,X=0,C=0,v=0,rt=Dt(),U=x(),Ft=Math.max(20,(zt()?.clientWidth||520)-84),st=Date.now(),Wt(st),K(0))},Yt=m=>{if(!g)return;let d=m.clientX-ut,Bt=m.clientY-At;if(!P&&Math.hypot(d,Bt)>4){P=!0,a.classList.add("gp-no-trans"),q="",i.className="gp-main gp-dragged",n.style.display="none";try{mt?.("BOING")}catch{}try{ot?.("drag")}catch{}M||(M=setInterval(()=>{if(!o()||!g||!P){clearInterval(M),M=0;return}p()},65))}if(!P)return;let _=Math.max(4,Math.min(Ft,rt-d)),y=Math.max(-16,Math.min(260,U-Bt));it=rt-_,ht=-(y-U);let N=m.clientX-Et;Et=m.clientX,Math.abs(N)>7&&Math.abs(X)>7&&N>0!=X>0?v=Math.min(14,v+2):Math.abs(N)<2&&(v=Math.max(0,v-.15)),Math.abs(N)>2&&(X=N,jt(N<-3)),C=Math.max(-24,Math.min(24,-N*.85)),p()},Lt=()=>{if(!g)return;Pt&&(cancelAnimationFrame(Pt),Pt=0),M&&(clearInterval(M),M=0);let m=P,d=Math.max(20,(zt()?.clientWidth||520)-84),Bt=Math.max(4,Math.min(d,rt-it)),_=Math.max(-16,Math.min(260,U-ht));if(g=!1,P=!1,q="",C=0,!m){a.classList.remove("gp-no-trans"),et&&clearTimeout(et),et=setTimeout(()=>{et=null;let y=G();if(y?.chatOnline&&y?.settings?.ambientAiEnabled!==!1&&typeof gt=="function"){J("thinking","\u55EF\uFF1F\u4E3B\u4EBA\u627E\u6211\u5440\u2026",6500,"\u{1F4AD}");try{mt?.("CHIME")}catch{}try{ot?.("poke")}catch{}try{gt("poke")}catch{}return}let N=tt(),Ut=_t%5;if(_t++,Ut===0)J("drink","\u5428\u5428\u5428\uFF5E\u51B0\u5976\u8336\u5145\u80FD\u55B5\u{1F4A7}",3200,"\u{1F4A7}");else if(Ut===1)J("stretch","\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726");else if(Ut===2&&(N||y?.main?.turnTokenReport)){let Xt=y?.main?.turnTokenReport?y.main.turnTokenReport+(N?" | "+N.summaryText:""):"\u{1F50B} "+N.summaryText;J(N?.isLow?"tired":"happy",Xt,4e3,"\u{1F4CA}")}else if(Ut===3)J("puffed","\u54FC\uFF01\u522B\u8001\u6233\u4EBA\u5BB6\u8138\u988A\u561B\u8981\u9F13\u5305\u4E86\u55B5(\uFF61\u2022\u02C7\u2038\u02C7\u2022\uFF61)",2800,"\u{1F4A2}");else{let Xt=Ie[Math.floor(Math.random()*Ie.length)];J("surprised",Xt,2400,"\u2726")}try{mt?.("CHIME")}catch{}try{ot?.("poke")}catch{}},230);return}if(r(Bt),St(0),it=0,ht=0,v>=8){try{mt?.("ANGRY")}catch{}try{ot?.("shake_redhot")}catch{}J("redhot","\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u5FEB\u53CC\u51FB\u6478\u5934\u624D\u6D88\u6C14\u55B5\uFF01\uFF01",6e3,"\u{1F4A2}")}else if(v>=5){try{mt?.("ANGRY")}catch{}try{ot?.("shake_dizzy")}catch{}J("dizzy","\u6655\u4E4E\u4E4E\u7684\u2026\u53CC\u51FB\u6478\u5934\u5E2E\u6211\u9192\u9192\u795E\u55B5 >_<",4800,"\u{1F4AB}")}else Ot(!0);if(_!==0){let y=Math.round(Math.min(480,Math.max(180,140+Math.abs(_)*1.4)));a.classList.add("gp-no-trans"),a.style.transform="translate3d(0px,"+(-_).toFixed(1)+"px,0)",a.offsetHeight,a.classList.remove("gp-no-trans"),a.style.transition="transform "+y+"ms cubic-bezier(0.36, 0, 0.88, 0.44)",a.style.transform="translate3d(0px,0px,0)",A&&clearTimeout(A),A=setTimeout(()=>{A=null,a.style.transition="",a.style.transform="",dt(480)},y)}else a.classList.remove("gp-no-trans"),a.style.transform="",dt(420)};return i.addEventListener("mousedown",s),i.addEventListener("contextmenu",m=>{m.preventDefault(),m.stopPropagation();let d=Gt()==="loaf"?"":"loaf";$(d),St(0),Wt(Date.now());try{ot?.(d==="loaf"?"loaf":"stand")}catch{}J(d==="loaf"?"loaf":"happy",d==="loaf"?"\u8DB4\u5728\u8F93\u5165\u6846\u8FB9\u4E0A\u6B47\u4F1A\u513F\u55B5\uFF5E":"\u7AD9\u8D77\u6765\u4F38\u5C55\u4E00\u4E0B\u55B5\u2726",1800,"\u2726")}),i.addEventListener("dblclick",m=>{m.stopPropagation(),et&&(clearTimeout(et),et=null),Nt()}),window.addEventListener("mousemove",Yt),window.addEventListener("mouseup",Lt),window.addEventListener("blur",Lt),{getActiveSkin:Mt,resolveSprite:H,syncRigSkin:yt,isDragging:()=>g,isDragMoved:()=>P,getDragTiltDeg:()=>C,getShakeScore:()=>v,setShakeScore:m=>{v=m},cleanup(){try{M&&clearInterval(M)}catch{}try{et&&clearTimeout(et)}catch{}try{A&&clearTimeout(A)}catch{}try{window.removeEventListener("mousemove",Yt)}catch{}try{window.removeEventListener("mouseup",Lt)}catch{}try{window.removeEventListener("blur",Lt)}catch{}}}}function kt(a){return String(a||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ze({getState:a,sendCmd:i,getQuotaThreshold:u,getQuotaInfo:n,reEvaluateQuota:k,getManualPose:S,setManualPose:l,resetPetPosition:E,render:z}){let B="";function b(){let O=qe();if(!O)return!1;let{panel:F,mountParent:G}=O,o=document.getElementById(ee);if(o&&!F.contains(o)){try{o.remove()}catch{}o=null}o||(o=document.createElement("div"),o.id=ee,o.className="space-y-2",o.setAttribute("data-ag-no-i18n",""),o.setAttribute("data-ag-owned","1"),o.setAttribute("data-prism-ignore","1"),G.appendChild(o),B="");let Dt=document.activeElement;if(Dt&&o.contains(Dt)&&/^(INPUT|TEXTAREA|SELECT)$/i.test(Dt.tagName))return!0;let r=a(),x=r?.settings||{},St=r?.stats||{},Gt=r?.energy||{},$=r?.memory||{},W=Array.isArray($.facts)?$.facts:[],jt=r?.affinity||{},K=x.chatProvider||{},zt=Array.isArray(r?.tonePresets)&&r.tonePresets.length?r.tonePresets:[{id:"catgirl",label:"\u539F\u7248\u732B\u5A18"},{id:"roast_dev",label:"\u6BD2\u820C\u5F00\u53D1\u642D\u5B50"},{id:"gentle_senpai",label:"\u6E29\u67D4\u5B66\u59D0"},{id:"tsundere",label:"\u50B2\u5A07\u732B\u5A18"},{id:"genki",label:"\u5143\u6C14\u5C11\u5973"},{id:"concise",label:"\u7B80\u6D01\u52A9\u624B"}],Wt=x.tonePreset||"catgirl",Ct=x.customPrompt||"",nt=x.bubbleActivity||"normal",tt=x.soundEnabled!==!1,Ot=x.crossSessionAlert!==!1,J=x.bgPlanAlert||"approval_and_plan",Nt=x.alertSound!==!1,dt=Number(x.approvalRemindSec??120),mt=x.ambientAiEnabled!==!1,ot=x.ambientCooldown||"normal",gt=Number(x.ambientDailyCap??80),g=x.sceneAwareness!==!1,P=x.subagentDialogue!==!1,ut=r?.ambientStats||{},At=Number(ut.todayCalls||0),rt=K.protocol==="openai"?"openai":"gemini",U=u(),it=x.tokenReport!==!1,ht=x.desktopAttach!==!1,st=x.typingSync!==!1,Et=Number(x.pomodoroMin??45),X=x.skin||"default",C=x.pixelProps!==!1,v=n(),q=Array.isArray(r?.availableSkins)&&r.availableSkins.length?r.availableSkins:[{id:"default",name:"\u661F\u5149\u539F\u7248"},{id:"sakura",name:"\u6A31\u82B1\u7C89\u604B"},{id:"cyber",name:"\u8D5B\u535A\u51B0\u84DD"},{id:"moonlight",name:"\u6708\u5149\u94F6\u767D"}],Ft=JSON.stringify({dm:x.displayMode||"both",pm:!!x.praiseMode,qa:x.quotaAlert!==!1,tr:it,at:ht,ts:st,pmo:Et,sk:X,skins:q.map(e=>e.id+":"+e.name),pp:C,qth:U,qt:v?.summaryText||"",dr:!!x.desktopRunning,mp:S()||"",td:St.turnsDone||0,wm:Gt.workMinutes||0,hp:St.headpats||0,tp:Wt,cp:Ct,ba:nt,snd:tt,pr:rt,bu:K.baseUrl||"",md:K.model||"",ak:!!K.apiKeyConfigured,af:jt.label||"",fc:W.map(e=>e.id+":"+e.text),co:!!r?.chatOnline,cs:Ot,bp:J,as:Nt,rs:dt,am:mt,ac:ot,ap:gt,atd:At,sc:g,sd:P});if(Ft===B&&o.childElementCount>0)return!0;B=Ft;let Pt=x.displayMode||"both",M=x.praiseMode!==!1,A=x.quotaAlert!==!1,et=q.map(e=>'<button type="button" class="gps-btn '+(X===e.id?"active":"")+'" data-gps-skin="'+kt(e.id)+'" title="'+kt(e.description||e.name)+'">'+kt(e.name||e.id)+"</button>").join(""),_t=zt.map(e=>'<option value="'+kt(e.id)+'" '+(e.id===Wt?"selected":"")+">"+kt(e.label)+"</option>").join(""),Kt=W.length?W.map(e=>'<span class="gps-fact-chip">'+kt(e.text||e)+'<button type="button" class="gps-fact-del" data-gps-del-fact="'+kt(e.id||"")+'" title="\u5FD8\u6389\u8FD9\u6761\u8BB0\u5FC6">\xD7</button></span>').join(""):'<span class="gps-desc">\u6682\u65E0\u957F\u671F\u8BB0\u5FC6\uFF0C\u5728\u804A\u5929\u4E2D\u63D0\u53CA\u504F\u597D\u5373\u53EF\u81EA\u52A8\u8BB0\u4F4F~</span>';o.innerHTML='<div class="gps-head"><div class="gps-title">\u2726 Gemini \u5A18\u684C\u5BA0</div><div class="gps-meta">\u4ECA\u65E5 '+(St.turnsDone||0)+" \u8F6E \xB7 \u4E13\u6CE8 "+(Gt.workMinutes||0)+"m \xB7 \u6478\u5934 "+(St.headpats||0)+(jt.label?" \xB7 \u2665 "+kt(jt.label):"")+(v?" \xB7 "+kt(v.summaryText):"")+'</div></div><div class="gps-row"><div><div class="gps-label">\u663E\u793A\u6A21\u5F0F</div><div class="gps-desc">\u5207\u6362\u8F93\u5165\u6846\u8FB9\u6CBF\u5185\u7F6E\u3001Windows \u684C\u9762\u60AC\u6D6E\u5BA0\u6216\u53CC\u5F00</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(Pt==="in_app"?"active":"")+'" data-gps-mode="in_app">\u4EC5\u5185\u7F6E</button><button type="button" class="gps-btn '+(Pt==="desktop"?"active":"")+'" data-gps-mode="desktop">\u4EC5\u684C\u9762</button><button type="button" class="gps-btn '+(Pt==="both"?"active":"")+'" data-gps-mode="both">\u53CC\u5F00</button></div></div><div class="gps-row"><div><div class="gps-label">\u5B50\u4EE3\u7406\u5938\u5938\u53F0\u8BCD</div><div class="gps-desc">\u5B50\u4EE3\u7406\u5B8C\u6210\u4EFB\u52A1\u65F6\u4EE5\u534F\u8C03\u8005\u53E3\u543B\u6478\u5934\u5938\u5956</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(M?"active":"")+'" data-gps-praise="1">\u5F00\u542F</button><button type="button" class="gps-btn '+(M?"":"active")+'" data-gps-praise="0">\u5173\u95ED</button></div></div><div class="gps-row"><div><div class="gps-label">\u6BCF\u6B21\u8FD0\u884C\u6C47\u62A5 Token</div><div class="gps-desc">\u6BCF\u8F6E\u6267\u884C\u7ED3\u675F\u65F6\u5C55\u793A\u65B0\u8F93\u5165/\u8F93\u51FA/\u7F13\u5B58\u547D\u4E2D\u6D88\u8017\u7EDF\u8BA1</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(it?"active":"")+'" data-gps-tok="1">\u5F00\u542F</button><button type="button" class="gps-btn '+(it?"":"active")+'" data-gps-tok="0">\u5173\u95ED</button></div></div><div class="gps-row"><div><div class="gps-label">\u4F4E\u989D\u5EA6\u9884\u8B66</div><div class="gps-desc">'+(A?"\u5F53\u524D\u6A21\u578B 5h \u6216\u5468\u989D\u5EA6\u4F4E\u4E8E "+U+"% \u65F6\u53D8\u75B2\u60EB\u8D34\u56FE\u63D0\u9192":"\u5DF2\u5173\u95ED\u4F4E\u989D\u5EA6\u63D0\u9192")+'</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(A&&U===5?"active":"")+'" data-gps-qth="5">5%</button><button type="button" class="gps-btn '+(A&&U===10?"active":"")+'" data-gps-qth="10">10%</button><button type="button" class="gps-btn '+(A&&U===20?"active":"")+'" data-gps-qth="20">20%</button><button type="button" class="gps-btn '+(A&&U===30?"active":"")+'" data-gps-qth="30">30%</button><input type="number" class="gps-num" min="1" max="50" value="'+U+'" title="\u81EA\u5B9A\u4E49\u9608\u503C (1-50%)" data-gps-qinput="1" /><span class="gps-unit">%</span><button type="button" class="gps-btn '+(A?"":"active")+'" data-gps-quota="0">\u5173\u95ED</button></div></div><div class="gps-row"><div><div class="gps-label">\u8F93\u5165\u6846\u5185\u7F6E\u5C0F\u5BA0</div><div class="gps-desc">\u652F\u6301\u6309\u4F4F\u62D6\u62FD\uFF08\u677E\u624B\u81EA\u7136\u4E0B\u843D\uFF09\u3001\u53F3\u952E\u5207\u8DB4\u7740\u3001\u53CC\u51FB\u6478\u5934</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(S()===""?"active":"")+'" data-gps-pose="stand">\u7AD9\u7ACB</button><button type="button" class="gps-btn '+(S()==="loaf"?"active":"")+'" data-gps-pose="loaf">\u6258\u816E\u8DB4\u7740</button><button type="button" class="gps-btn" data-gps-reset="1">\u5F52\u4F4D</button></div></div><div class="gps-row"><div><div class="gps-label">\u684C\u9762\u7A97\u53E3\u78C1\u5438 & \u6572\u7801\u540C\u6B65</div><div class="gps-desc">\u684C\u9762\u5BA0\u81EA\u52A8\u8DB4\u5728\u6D3B\u8DC3\u7A97\u53E3\u4E0A\u6CBF\u3001\u5E76\u968F\u6253\u5B57\u8282\u594F\u6446\u52A8</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(ht?"active":"")+'" data-gps-attach="1">\u78C1\u5438\u5F00</button><button type="button" class="gps-btn '+(ht?"":"active")+'" data-gps-attach="0">\u78C1\u5438\u5173</button><button type="button" class="gps-btn '+(st?"active":"")+'" data-gps-typing="1">\u6572\u7801\u5F00</button><button type="button" class="gps-btn '+(st?"":"active")+'" data-gps-typing="0">\u6572\u7801\u5173</button></div></div><div class="gps-row"><div><div class="gps-label">\u4E45\u5750\u559D\u6C34\u756A\u8304\u949F</div><div class="gps-desc">\u8FDE\u7EED\u4E13\u6CE8\u8FBE\u8BBE\u5B9A\u65F6\u957F\u540E\u7AEF\u51FA\u5976\u8336\u63D0\u9192\u4F11\u606F</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(Et===0?"active":"")+'" data-gps-pomo="0">\u5173\u95ED</button><button type="button" class="gps-btn '+(Et===30?"active":"")+'" data-gps-pomo="30">30m</button><button type="button" class="gps-btn '+(Et===45?"active":"")+'" data-gps-pomo="45">45m</button><button type="button" class="gps-btn '+(Et===60?"active":"")+'" data-gps-pomo="60">60m</button></div></div><div class="gps-row"><div><div class="gps-label">\u89D2\u8272\u6362\u88C5\u76AE\u80A4</div><div class="gps-desc">\u652F\u6301\u70ED\u63D2\u62D4 skins \u76EE\u5F55\uFF0C\u7F3A\u5E27\u81EA\u52A8\u56DE\u9000\u9ED8\u8BA4\u7D20\u6750</div></div><div class="gps-seg">'+et+'</div></div><div class="gps-row"><div><div class="gps-label">\u50CF\u7D20\u5C0F\u4F19\u4F34\u6302\u4EF6</div><div class="gps-desc">\u5728\u8F93\u5165\u6846\u4E0A\u6CBF\u663E\u793A\u50CF\u7D20\u5C0F\u732B\u3001\u6A59\u8272\u5C0F\u602A\u4E0E\u4ED9\u4EBA\u638C\u5C0F\u76C6\u683D</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(C?"active":"")+'" data-gps-props="1">\u5F00\u542F</button><button type="button" class="gps-btn '+(C?"":"active")+'" data-gps-props="0">\u9690\u85CF</button></div></div><div class="gps-row"><div><div class="gps-label">AI \u5BF9\u8BDD\u6027\u683C\u4E0E\u58F0\u97F3</div><div class="gps-desc">\u63A7\u5236\u966A\u4F34\u53F0\u8BCD\u8BED\u6C14\u3001\u5192\u6CE1\u9891\u7387\u4E0E Web Audio \u5408\u6210\u8F7B\u97F3\u6548</div></div><div class="gps-inline"><select class="gps-select" data-gps-tone="1">'+_t+'</select><div class="gps-seg"><button type="button" class="gps-btn '+(nt==="quiet"?"active":"")+'" data-gps-activity="quiet">\u5B89\u9759</button><button type="button" class="gps-btn '+(nt==="normal"?"active":"")+'" data-gps-activity="normal">\u6B63\u5E38</button><button type="button" class="gps-btn '+(nt==="lively"?"active":"")+'" data-gps-activity="lively">\u6D3B\u6CFC</button></div><div class="gps-seg"><button type="button" class="gps-btn '+(tt?"active":"")+'" data-gps-sound="1">\u97F3\u6548\u5F00</button><button type="button" class="gps-btn '+(tt?"":"active")+'" data-gps-sound="0">\u9759\u97F3</button></div></div></div><div class="gps-row"><div class="gps-col"><div class="gps-inline" style="justify-content:space-between"><div><div class="gps-label">\u81EA\u5B9A\u4E49\u4EBA\u8BBE\u8865\u5145</div><div class="gps-desc">\u8FFD\u52A0\u4E2A\u4EBA\u504F\u597D\uFF08\u6700\u591A 600 \u5B57\uFF0C\u81EA\u52A8\u9632 AI \u5BA2\u670D\u8154\uFF09</div></div><button type="button" class="gps-btn active" data-gps-save-prompt="1">\u4FDD\u5B58\u4EBA\u8BBE</button></div><textarea class="gps-textarea" data-gps-prompt="1" placeholder="\u4F8B\u5982\uFF1A\u53EB\u6211\u963F\u54F2\uFF0C\u6211\u662F\u5168\u6808\u5DE5\u7A0B\u5E08\uFF0C\u559C\u6B22\u7B80\u77ED\u5410\u69FD\u98CE\u683C...">'+kt(Ct)+'</textarea></div></div><div class="gps-row"><div class="gps-col"><div class="gps-inline" style="justify-content:space-between"><div><div class="gps-label">\u6D41\u5F0F\u5BF9\u8BDD\u6A21\u578B\u914D\u7F6E\uFF08'+(r?.chatOnline?"\u5DF2\u5C31\u7EEA":"\u79BB\u7EBF\u6A21\u5F0F")+'\uFF09</div><div class="gps-desc">\u652F\u6301 Gemini \u5B98\u65B9\u6D41\u5F0F\u63A5\u53E3\u6216 OpenAI \u517C\u5BB9\u7AEF\u70B9 / \u672C\u5730 Ollama</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(rt==="gemini"?"active":"")+'" data-gps-proto="gemini">Gemini</button><button type="button" class="gps-btn '+(rt==="openai"?"active":"")+'" data-gps-proto="openai">OpenAI / Ollama</button></div></div><div class="gps-inline"><input class="gps-input" style="flex:1;min-width:140px" data-gps-baseurl="1" placeholder="'+(rt==="openai"?"Base URL (\u5982 http://127.0.0.1:11434/v1)":"\u5B98\u65B9\u9ED8\u8BA4\u7559\u7A7A")+'" value="'+kt(K.baseUrl||"")+'" /><input class="gps-input" style="width:135px" data-gps-model="1" placeholder="Model \u540D\u79F0" value="'+kt(K.model||"gemini-flash-lite-latest")+'" /><input class="gps-input" type="password" style="width:145px" data-gps-apikey="1" placeholder="'+(K.apiKeyConfigured?"\u5DF2\u914D\u7F6E Key (\u7559\u7A7A\u4FDD\u7559)":"API Key / \u7559\u7A7A\u7528\u73AF\u5883\u53D8\u91CF")+'" value="" /><button type="button" class="gps-btn active" data-gps-save-provider="1">\u5E94\u7528</button><button type="button" class="gps-btn gps-danger" data-gps-clear-key="1">\u6E05 Key</button></div></div></div><div class="gps-row"><div class="gps-col"><div class="gps-inline" style="justify-content:space-between"><div><div class="gps-label">\u957F\u671F\u4E8B\u5B9E\u8BB0\u5FC6\uFF08'+W.length+'/30\uFF09\u4E0E\u5386\u53F2\u4F1A\u8BDD</div><div class="gps-desc">\u81EA\u52A8\u8BB0\u4F4F\u4E2A\u4EBA\u4E60\u60EF\uFF0C\u652F\u6301\u9010\u6761\u9057\u5FD8\u6216\u4E00\u952E\u6E05\u7A7A</div></div><div class="gps-inline"><button type="button" class="gps-btn gps-danger" data-gps-clear-mem="1">\u6E05\u7A7A\u8BB0\u5FC6</button><button type="button" class="gps-btn gps-danger" data-gps-clear-conv="1">\u6E05\u7A7A\u4F1A\u8BDD</button></div></div><div class="gps-facts">'+Kt+'</div></div></div><div class="gps-row"><div><div class="gps-label">\u8DE8\u5BF9\u8BDD / \u591A\u7A97\u53E3\u5F85\u786E\u8BA4\u63D0\u9192</div><div class="gps-desc">\u540E\u53F0\u5DE5\u4F5C\u533A\u6216\u6807\u7B7E\u9875\u5361\u5728 Allow/Reject \u6216\u65B9\u6848\u5F85\u62CD\u677F\u65F6\u9876\u90E8\u5806\u53E0\u63D0\u793A</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(Ot?"active":"")+'" data-gps-cross="1">\u5F00\u542F</button><button type="button" class="gps-btn '+(Ot?"":"active")+'" data-gps-cross="0">\u5173\u95ED</button></div></div><div class="gps-row"><div><div class="gps-label">\u540E\u53F0\u65B9\u6848\u4E0E\u5B8C\u6210\u63D0\u9192\u7B56\u7565</div><div class="gps-desc">\u63A7\u5236\u5BA1\u6279\u4E4B\u5916\u662F\u5426\u540C\u65F6\u63D0\u9192\u65B9\u6848\u5BA1\u9605\u4E0E\u540E\u53F0\u8F6E\u6B21\u5B8C\u7ED3</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(J==="approval_only"?"active":"")+'" data-gps-bgplan="approval_only">\u4EC5\u5BA1\u6279</button><button type="button" class="gps-btn '+(J==="approval_and_plan"?"active":"")+'" data-gps-bgplan="approval_and_plan">\u5BA1\u6279+\u65B9\u6848</button><button type="button" class="gps-btn '+(J==="all"?"active":"")+'" data-gps-bgplan="all">\u5168\u5F00</button></div></div><div class="gps-row"><div><div class="gps-label">\u5F85\u786E\u8BA4\u63D0\u9192\u97F3 & \u4E8C\u6B21\u8F7B\u50AC</div><div class="gps-desc">\u65B0\u5361\u6D6E\u51FA\u8F7B\u63D0\u793A\u97F3\u53CA\u957F\u65F6\u95F4\u672A\u5BA1\u6279\u7684\u4E8C\u6B21\u8F7B\u50AC\u95F4\u9694</div></div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(Nt?"active":"")+'" data-gps-alertsound="1">\u63D0\u9192\u97F3\u5F00</button><button type="button" class="gps-btn '+(Nt?"":"active")+'" data-gps-alertsound="0">\u9759\u97F3</button></div><div class="gps-seg"><button type="button" class="gps-btn '+(dt===0?"active":"")+'" data-gps-remind="0">\u4E0D\u91CD\u50AC</button><button type="button" class="gps-btn '+(dt===60?"active":"")+'" data-gps-remind="60">60s</button><button type="button" class="gps-btn '+(dt===120?"active":"")+'" data-gps-remind="120">120s</button><button type="button" class="gps-btn '+(dt===300?"active":"")+'" data-gps-remind="300">300s</button></div></div></div><div class="gps-row"><div><div class="gps-label">\u96F6\u8F93\u5165\u4F34\u968F\u5F0F AI\uFF08\u4ECA\u65E5 '+At+"/"+(gt===0?"\u221E":gt)+'\uFF09</div><div class="gps-desc">\u53EA\u5728\u62A5\u9519\u8FDE\u51FB/\u957F\u4EFB\u52A1\u6536\u5DE5/\u56DE\u5F52\u684C\u9762\u7B49\u62D0\u70B9\u4E3B\u52A8\u642D\u8BDD\uFF0C\u9644\u53EF\u70B9\u53EF\u4E0D\u70B9\u63A5\u832C\u80F6\u56CA</div></div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(mt?"active":"")+'" data-gps-amb="1">\u5F00\u542F</button><button type="button" class="gps-btn '+(mt?"":"active")+'" data-gps-amb="0">\u5173\u95ED</button></div><div class="gps-seg"><button type="button" class="gps-btn '+(ot==="quiet"?"active":"")+'" data-gps-ambcd="quiet">6m</button><button type="button" class="gps-btn '+(ot==="normal"?"active":"")+'" data-gps-ambcd="normal">3m</button><button type="button" class="gps-btn '+(ot==="lively"?"active":"")+'" data-gps-ambcd="lively">1.5m</button></div><div class="gps-seg"><button type="button" class="gps-btn '+(gt===20?"active":"")+'" data-gps-ambcap="20">20/\u5929</button><button type="button" class="gps-btn '+(gt===40?"active":"")+'" data-gps-ambcap="40">40/\u5929</button><button type="button" class="gps-btn '+(gt===80?"active":"")+'" data-gps-ambcap="80">80/\u5929</button><button type="button" class="gps-btn '+(gt===0?"active":"")+'" data-gps-ambcap="0">\u4E0D\u9650</button></div></div></div><div class="gps-row"><div><div class="gps-label">\u524D\u53F0\u573A\u666F\u611F\u77E5 & \u591A\u5206\u8EAB\u53CC\u7C27</div><div class="gps-desc">\u6E38\u620F\u9000\u51FA/\u6478\u9C7C\u5207\u56DE/AFK\u56DE\u5F52\u81EA\u7136\u642D\u8BDD\uFF08\u4E0D\u4F20URL\u9690\u79C1\uFF09\u4E0E\u5B50\u4EE3\u7406\u4EA4\u63A5\u53CC\u7C27\u77ED\u5BF9\u767D</div></div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(g?"active":"")+'" data-gps-scene="1">\u573A\u666F\u5F00</button><button type="button" class="gps-btn '+(g?"":"active")+'" data-gps-scene="0">\u573A\u666F\u5173</button></div><div class="gps-seg"><button type="button" class="gps-btn '+(P?"active":"")+'" data-gps-subdlg="1">\u53CC\u7C27\u5F00</button><button type="button" class="gps-btn '+(P?"":"active")+'" data-gps-subdlg="0">\u53CC\u7C27\u5173</button></div></div></div>',o.querySelectorAll("[data-gps-mode]").forEach(e=>{e.addEventListener("click",p=>{p.stopPropagation();let s=e.getAttribute("data-gps-mode");r?.settings&&(r.settings.displayMode=s),i({type:"settings",patch:{displayMode:s}}),b(),z(!0)})}),o.querySelectorAll("[data-gps-praise]").forEach(e=>{e.addEventListener("click",p=>{p.stopPropagation();let s=e.getAttribute("data-gps-praise")==="1";r?.settings&&(r.settings.praiseMode=s),i({type:"settings",patch:{praiseMode:s}}),b()})}),o.querySelectorAll("[data-gps-tok]").forEach(e=>{e.addEventListener("click",p=>{p.stopPropagation();let s=e.getAttribute("data-gps-tok")==="1";r?.settings&&(r.settings.tokenReport=s),i({type:"settings",patch:{tokenReport:s}}),b(),z(!0)})}),o.querySelectorAll("[data-gps-quota]").forEach(e=>{e.addEventListener("click",p=>{p.stopPropagation();let s=e.getAttribute("data-gps-quota")==="1";r?.settings&&(r.settings.quotaAlert=s),i({type:"settings",patch:{quotaAlert:s}}),b()})});let Mt=e=>{let p=Math.max(1,Math.min(50,Math.round(Number(e)||5)));r?.settings&&(r.settings.quotaAlert=!0,r.settings.quotaThreshold=p),i({type:"settings",patch:{quotaAlert:!0,quotaThreshold:p}}),k(),b()};o.querySelectorAll("[data-gps-qth]").forEach(e=>{e.addEventListener("click",p=>{p.stopPropagation(),Mt(e.getAttribute("data-gps-qth"))})});let H=o.querySelector("[data-gps-qinput]");H&&H.addEventListener("change",e=>{e.stopPropagation(),Mt(H.value)}),o.querySelectorAll("[data-gps-pose]").forEach(e=>{e.addEventListener("click",p=>{p.stopPropagation();let s=e.getAttribute("data-gps-pose");l(s==="loaf"?"loaf":""),b(),z(!0)})}),o.querySelectorAll("[data-gps-reset]").forEach(e=>{e.addEventListener("click",p=>{p.stopPropagation(),E(),b(),z(!0)})}),o.querySelectorAll("[data-gps-attach]").forEach(e=>{e.addEventListener("click",p=>{p.stopPropagation();let s=e.getAttribute("data-gps-attach")==="1";r?.settings&&(r.settings.desktopAttach=s),i({type:"settings",patch:{desktopAttach:s}}),b()})}),o.querySelectorAll("[data-gps-typing]").forEach(e=>{e.addEventListener("click",p=>{p.stopPropagation();let s=e.getAttribute("data-gps-typing")==="1";r?.settings&&(r.settings.typingSync=s),i({type:"settings",patch:{typingSync:s}}),b()})}),o.querySelectorAll("[data-gps-pomo]").forEach(e=>{e.addEventListener("click",p=>{p.stopPropagation();let s=Number(e.getAttribute("data-gps-pomo")||45);r?.settings&&(r.settings.pomodoroMin=s),i({type:"settings",patch:{pomodoroMin:s}}),b()})}),o.querySelectorAll("[data-gps-skin]").forEach(e=>{e.addEventListener("click",p=>{p.stopPropagation();let s=e.getAttribute("data-gps-skin")||"default";r?.settings&&(r.settings.skin=s),i({type:"settings",patch:{skin:s}}),b(),z(!0)})}),o.querySelectorAll("[data-gps-props]").forEach(e=>{e.addEventListener("click",p=>{p.stopPropagation();let s=e.getAttribute("data-gps-props")==="1";r?.settings&&(r.settings.pixelProps=s),i({type:"settings",patch:{pixelProps:s}}),b(),z(!0)})});let yt=o.querySelector("[data-gps-tone]");return yt&&yt.addEventListener("change",e=>{e.stopPropagation();let p=yt.value||"catgirl";r?.settings&&(r.settings.tonePreset=p),i({type:"settings",patch:{tonePreset:p}}),b()}),o.querySelectorAll("[data-gps-activity]").forEach(e=>{e.addEventListener("click",p=>{p.stopPropagation();let s=e.getAttribute("data-gps-activity")||"normal";r?.settings&&(r.settings.bubbleActivity=s),i({type:"settings",patch:{bubbleActivity:s}}),b()})}),o.querySelectorAll("[data-gps-sound]").forEach(e=>{e.addEventListener("click",p=>{p.stopPropagation();let s=e.getAttribute("data-gps-sound")==="1";r?.settings&&(r.settings.soundEnabled=s),i({type:"settings",patch:{soundEnabled:s}}),b()})}),o.querySelector("[data-gps-save-prompt]")?.addEventListener("click",e=>{e.stopPropagation();let p=o.querySelector("[data-gps-prompt]")?.value||"";r?.settings&&(r.settings.customPrompt=p.trim()),i({type:"settings",patch:{customPrompt:p}}),b()}),o.querySelectorAll("[data-gps-proto]").forEach(e=>{e.addEventListener("click",p=>{p.stopPropagation();let s=e.getAttribute("data-gps-proto")==="openai"?"openai":"gemini";r?.settings?.chatProvider&&(r.settings.chatProvider.protocol=s),i({type:"settings",patch:{chatProvider:{protocol:s}}}),b()})}),o.querySelector("[data-gps-save-provider]")?.addEventListener("click",e=>{e.stopPropagation();let p=o.querySelector("[data-gps-baseurl]")?.value||"",s=o.querySelector("[data-gps-model]")?.value||"",Yt=o.querySelector("[data-gps-apikey]")?.value||"",Lt={protocol:rt,baseUrl:p,model:s};Yt.trim()&&(Lt.apiKey=Yt.trim()),i({type:"settings",patch:{chatProvider:Lt}});let m=o.querySelector("[data-gps-apikey]");m&&(m.value="")}),o.querySelector("[data-gps-clear-key]")?.addEventListener("click",e=>{e.stopPropagation(),i({type:"settings",patch:{chatProvider:{clearApiKey:!0}}})}),o.querySelectorAll("[data-gps-del-fact]").forEach(e=>{e.addEventListener("click",p=>{p.stopPropagation();let s=e.getAttribute("data-gps-del-fact");s&&i({type:"deleteFact",id:s})})}),o.querySelector("[data-gps-clear-mem]")?.addEventListener("click",e=>{e.stopPropagation(),i({type:"clearMemory"})}),o.querySelector("[data-gps-clear-conv]")?.addEventListener("click",e=>{e.stopPropagation(),i({type:"clearConversations"})}),o.querySelectorAll("[data-gps-cross]").forEach(e=>{e.addEventListener("click",p=>{p.stopPropagation();let s=e.getAttribute("data-gps-cross")==="1";r?.settings&&(r.settings.crossSessionAlert=s),i({type:"settings",patch:{crossSessionAlert:s}}),b()})}),o.querySelectorAll("[data-gps-bgplan]").forEach(e=>{e.addEventListener("click",p=>{p.stopPropagation();let s=e.getAttribute("data-gps-bgplan")||"approval_and_plan";r?.settings&&(r.settings.bgPlanAlert=s),i({type:"settings",patch:{bgPlanAlert:s}}),b()})}),o.querySelectorAll("[data-gps-alertsound]").forEach(e=>{e.addEventListener("click",p=>{p.stopPropagation();let s=e.getAttribute("data-gps-alertsound")==="1";r?.settings&&(r.settings.alertSound=s),i({type:"settings",patch:{alertSound:s}}),b()})}),o.querySelectorAll("[data-gps-remind]").forEach(e=>{e.addEventListener("click",p=>{p.stopPropagation();let s=Number(e.getAttribute("data-gps-remind")||120);r?.settings&&(r.settings.approvalRemindSec=s),i({type:"settings",patch:{approvalRemindSec:s}}),b()})}),o.querySelectorAll("[data-gps-amb]").forEach(e=>{e.addEventListener("click",p=>{p.stopPropagation();let s=e.getAttribute("data-gps-amb")==="1";r?.settings&&(r.settings.ambientAiEnabled=s),i({type:"settings",patch:{ambientAiEnabled:s}}),b()})}),o.querySelectorAll("[data-gps-ambcd]").forEach(e=>{e.addEventListener("click",p=>{p.stopPropagation();let s=e.getAttribute("data-gps-ambcd")||"normal";r?.settings&&(r.settings.ambientCooldown=s),i({type:"settings",patch:{ambientCooldown:s}}),b()})}),o.querySelectorAll("[data-gps-ambcap]").forEach(e=>{e.addEventListener("click",p=>{p.stopPropagation();let s=Number(e.getAttribute("data-gps-ambcap")??80);r?.settings&&(r.settings.ambientDailyCap=s),i({type:"settings",patch:{ambientDailyCap:s}}),b()})}),o.querySelectorAll("[data-gps-scene]").forEach(e=>{e.addEventListener("click",p=>{p.stopPropagation();let s=e.getAttribute("data-gps-scene")==="1";r?.settings&&(r.settings.sceneAwareness=s),i({type:"settings",patch:{sceneAwareness:s}}),b()})}),o.querySelectorAll("[data-gps-subdlg]").forEach(e=>{e.addEventListener("click",p=>{p.stopPropagation();let s=e.getAttribute("data-gps-subdlg")==="1";r?.settings&&(r.settings.subagentDialogue=s),i({type:"settings",patch:{subagentDialogue:s}}),b()})}),!0}return{ensureSettingsMounted:b}}function Oe({isEnabled:a=()=>!0}={}){let i=null;function u(){if(!a()||typeof window>"u")return null;let S=window.AudioContext||window.webkitAudioContext;if(!S)return null;if(!i)try{i=new S}catch{return null}if(i.state==="suspended")try{i.resume().catch(()=>{})}catch{}return i}function n(S,{type:l="sine",freqStart:E,freqEnd:z,startOffset:B=0,duration:b=.12,peak:O=.055}){let F=S.currentTime+B,G=S.createOscillator(),o=S.createGain();G.type=l,G.frequency.setValueAtTime(E,F),z&&z!==E&&G.frequency.exponentialRampToValueAtTime(Math.max(20,z),F+b),o.gain.setValueAtTime(1e-4,F),o.gain.linearRampToValueAtTime(O,F+Math.min(.02,b*.25)),o.gain.exponentialRampToValueAtTime(1e-4,F+b),G.connect(o),o.connect(S.destination),G.start(F),G.stop(F+b+.015)}function k(S){if(!a())return!1;let l=u();if(!l)return!1;try{return S==="CHIME"?(n(l,{type:"sine",freqStart:1046.5,freqEnd:1174.7,duration:.09,peak:.045}),n(l,{type:"sine",freqStart:1567.98,freqEnd:1567.98,startOffset:.07,duration:.13,peak:.04})):S==="PURR"?(n(l,{type:"triangle",freqStart:120,freqEnd:138,duration:.14,peak:.055}),n(l,{type:"triangle",freqStart:132,freqEnd:112,startOffset:.15,duration:.16,peak:.045})):S==="SPARKLE"?(n(l,{type:"sine",freqStart:1318.5,startOffset:0,duration:.08,peak:.04}),n(l,{type:"sine",freqStart:1661.2,startOffset:.055,duration:.09,peak:.042}),n(l,{type:"sine",freqStart:1975.5,startOffset:.11,duration:.14,peak:.045})):S==="BOING"?(n(l,{type:"sine",freqStart:250,freqEnd:520,duration:.09,peak:.05}),n(l,{type:"sine",freqStart:520,freqEnd:310,startOffset:.08,duration:.1,peak:.035})):S==="ANGRY"&&(n(l,{type:"sawtooth",freqStart:230,freqEnd:170,duration:.08,peak:.03}),n(l,{type:"sawtooth",freqStart:210,freqEnd:145,startOffset:.09,duration:.09,peak:.03})),!0}catch{return!1}}return{play:k,unlock:()=>!!u()}}var Ne={quiet:[3e4,6e4],normal:[1e4,2e4],lively:[5e3,1e4]};function Ye(a="normal",i=Math.random){let u=Ne[a]||Ne.normal,[n,k]=u,S=Math.max(0,Math.min(.999999,Number(i())));return Math.round(n+S*(k-n))}function He(a={}){return!(!a||typeof a!="object"||a.isDragging||a.isDropping||a.isSleeping||a.isChatOpen||a.isWaitingReply||a.isApprovalActive||a.isAgentBusy||a.isContextMenuOpen||a.isHiddenByBlacklist||a.isSettingsOpen)}var ce={catgirl:[{pose:"loaf",text:"\u50CF\u5C0F\u9762\u5305\u4E00\u6837\u8DB4\u5728\u8FB9\u4E0A\u966A\u4F60\u5199\u4EE3\u7801\u55B5~"},{pose:"stretch",text:"\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726 \u4E3B\u4EBA\u4E5F\u52A8\u52A8\u80A9\u8180\u5440"},{pose:"drink",text:"\u5428\u5428\u5428\u70AB\u534A\u676F\u6C34\uFF0C\u63D0\u9192\u4E3B\u4EBA\u522B\u4E00\u76F4\u76EF\u7740\u5C4F\u5E55~"},{pose:"yawn",text:"\u54C8\u554A\u2026\u4EE3\u7801\u8DD1\u5F97\u633A\u7A33\u561B\uFF0C\u6211\u5728\u65C1\u8FB9\u772F\u4F1A\u513F\u773C\u775B\u55B5"},{pose:"happy",text:"\u56DB\u8292\u661F\u53D1\u9970\u4E00\u95EA\u4E00\u95EA\u7684\uFF0C\u4ECA\u5929\u624B\u611F\u4E0D\u9519\u5BF9\u5427\u2726"},{pose:"thinking",text:"\u6211\u5728\u6084\u6084\u6570\u4E3B\u4EBA\u4E00\u5171\u6572\u4E86\u591A\u5C11\u6B21\u56DE\u8F66\u952E\u55B5\u2026"}],roast_dev:[{pose:"puffed",text:"\u8FD9\u4E48\u4E45\u6CA1\u52A8\u9759\uFF0C\u4E0D\u4F1A\u5728\u618B\u4E00\u4E2A\u60CA\u5929\u5927\u91CD\u6784\u5427\uFF1F"},{pose:"drink",text:"\u5148\u559D\u53E3\u5496\u5561\u51B7\u9759\u4E0B\uFF0C\u7B49\u4E0B Bug \u81EA\u5DF1\u5C31\u8DD1\u51FA\u6765\u4E86"},{pose:"loaf",text:"\u8DB4\u7740\u56F4\u89C2\u4F60\u5199\u4EE3\u7801\u6BD4\u770B\u756A\u4E0B\u996D\u591A\u4E86\u3002"},{pose:"stretch",text:"\u9888\u690E\u53D1\u51FA\u6297\u8BAE\u8B66\u544A\u5566\uFF0C\u4F38\u4E2A\u61D2\u8170\u518D\u7EE7\u7EED\u5377\uFF01"},{pose:"thinking",text:"\u521A\u624D\u90A3\u6BB5\u903B\u8F91\u6211\u770B\u633A\u987A\u773C\u7684\uFF0C\u53EF\u522B\u624B\u6ED1\u5220\u6389\u4E86\u554A~"},{pose:"proud",text:"\u4ECA\u65E5\u62A5\u9519\u8BA1\u6570\u8FD8\u7B97\u53EF\u63A7\uFF0C\u7EE7\u7EED\u4FDD\u6301\u96F6\u7EA2\u5B57\uFF01"}],gentle_senpai:[{pose:"drink",text:"\u7A0D\u5FAE\u62BF\u4E00\u53E3\u6E29\u6C34\u6B47\u5341\u79D2\u5427\uFF0C\u8282\u594F\u6162\u4E00\u70B9\u4E5F\u6CA1\u5173\u7CFB~"},{pose:"loaf",text:"\u6211\u5C31\u5B89\u9759\u8DB4\u5728\u4E00\u65C1\u5B88\u7740\uFF0C\u9047\u5230\u96BE\u9898\u968F\u65F6\u70B9\u6211\u8BF4\u8BDD\u54E6"},{pose:"stretch",text:"\u4E45\u5750\u5BB9\u6613\u80A9\u9178\u5462\uFF0C\u4E00\u8D77\u62AC\u624B\u4F38\u4E2A\u61D2\u8170\u5427\u2726"},{pose:"happy",text:"\u4E00\u70B9\u70B9\u63A8\u8FDB\u5C31\u5DF2\u7ECF\u5F88\u68D2\u5566\uFF0C\u4E0D\u7528\u6025\u7740\u4E00\u53E3\u5403\u6210\u80D6\u5B50~"},{pose:"yawn",text:"\u773C\u775B\u89C9\u5F97\u5E72\u7684\u8BDD\uFF0C\u8BB0\u5F97\u671B\u4E24\u773C\u7A97\u5916\u653E\u677E\u4E00\u4E0B"}],tsundere:[{pose:"puffed",text:"\u54FC\uFF0C\u6211\u624D\u4E0D\u662F\u4E00\u76F4\u5728\u7B49\u4F60\u5F00\u53E3\u5462\uFF0C\u53EA\u662F\u987A\u4FBF\u8DEF\u8FC7\uFF01"},{pose:"loaf",text:"\u684C\u9762\u4E0A\u8FD9\u5757\u5730\u65B9\u521A\u597D\u88AB\u6211\u5F81\u7528\u6652\u592A\u9633\u4E86\u55B5~"},{pose:"drink",text:"\u5582\u3001\u5582\uFF0C\u518D\u4E0D\u559D\u6C34\u5F85\u4F1A\u5934\u6655\u6211\u53EF\u4E0D\u7BA1\u4F60\u54E6\u2026\u{1F4A7}"},{pose:"coaxed",text:"\u5176\u5B9E\u2026\u4F60\u4E13\u5FC3\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8FD8\u633A\u9760\u8C31\u7684\u561B\u3002"},{pose:"stretch",text:"\u624D\u4E0D\u662F\u65E0\u804A\u5462\uFF0C\u732B\u732B\u505A\u4E2A\u62C9\u4F38\u5F88\u6B63\u5E38\u5427\uFF01"}],genki:[{pose:"happy",text:"\u8036\uFF01\u80FD\u91CF\u6761\u6EE1\u683C\u5F85\u547D\u4E2D\uFF0C\u968F\u65F6\u51C6\u5907\u966A\u4E3B\u4EBA\u51B2\u523A\u2726"},{pose:"stretch",text:"\u4E00\u4E8C\u4E09\u4F38\u61D2\u8170\uFF01\u72B6\u6001\u8D85\u7EDD\u597D\u55B5~"},{pose:"drink",text:"\u5E72\u676F\u65F6\u95F4\uFF01\u70AB\u5B8C\u8FD9\u53E3\u6C34\u7EE7\u7EED\u5237\u7EFF\u6240\u6709\u6D4B\u8BD5\uFF01"},{pose:"proud",text:"\u4ECA\u5929\u4E5F\u662F\u6548\u7387\u62C9\u6EE1\u7684\u4E00\u5929\uFF0C\u68D2\u68D2\u54D2\u2726"},{pose:"loaf",text:"\u4E34\u65F6\u5145\u7535\u8DB4\u4E09\u5341\u79D2\uFF0C\u4E0B\u4E00\u8F6E\u7ACB\u523B\u6EE1\u8840\u590D\u6D3B~"}],concise:[{pose:"drink",text:"\u8865\u6C34\u63D0\u9192\uFF1A\u559D\u53E3\u6C34\u3002"},{pose:"stretch",text:"\u4E45\u5750\u63D0\u793A\uFF1A\u6D3B\u52A8\u4E00\u4E0B\u80A9\u9888\u3002"},{pose:"loaf",text:"\u5F85\u547D\u4E2D\uFF0C\u6709\u9700\u8981\u968F\u65F6\u70B9\u51FB\u5BF9\u8BDD\u3002"},{pose:"happy",text:"\u5F53\u524D\u72B6\u6001\u6B63\u5E38\uFF0C\u7EE7\u7EED\u4FDD\u6301\u8282\u594F\u2726"},{pose:"idle",text:"\u96F7\u8FBE\u5F85\u547D\uFF0C\u968F\u65F6\u54CD\u5E94\u6307\u4EE4\u3002"}]};function je(a,i={},u=Math.random){let n=Array.isArray(a)&&a.length?a:ce.catgirl,k=i?.lastLine||"",S=i?.lastPose||"",l=n.filter(B=>B.text!==k&&B.pose!==S);l.length||(l=n.filter(B=>B.text!==k)),l.length||(l=n.filter(B=>B.pose!==S)),l.length||(l=n);let E=Math.max(0,Math.min(.999999,Number(u()))),z=l[Math.floor(E*l.length)];return{text:z.text,pose:z.pose}}var he=29,ia={idle:"\u5F85\u673A\u6478\u9C7C",bored:"\u65E0\u804A\u6643\u60A0",sleeping:"\u6253\u76F9\u4F11\u7720",thinking:"\u601D\u8003\u89C4\u5212",reading:"\u9605\u8BFB\u8D44\u6599",writing:"\u7F16\u5199\u4EE3\u7801",terminal:"\u8FD0\u884C\u7EC8\u7AEF",searching:"\u8054\u7F51\u68C0\u7D22",browser:"\u64CD\u63A7\u7F51\u9875",delegating:"\u6307\u6325\u5B50\u4EE3\u7406",celebrating:"\u5E86\u795D\u80DC\u5229",praising:"\u6478\u5934\u5938\u5938",waiting:"\u7B49\u4F60\u56DE\u5E94",waiting_approval:"\u7B49\u5F85\u5BA1\u6279",error:"\u9047\u5230\u5F02\u5E38",loaf:"\u8DB4\u7740\u6652\u592A\u9633",floating:"\u53CD\u91CD\u529B\u6D6E\u7A7A",dragged:"\u88AB\u62CE\u8D77\u6765\u5566",dizzy:"\u7729\u6655\u661F\u4E91",redhot:"\u70B8\u6BDB\u7EA2\u6E29",coaxed:"\u987A\u6BDB\u54C4\u597D",drink:"\u8865\u5145\u80FD\u91CF",stretch:"\u4F38\u61D2\u8170\u4E2D",listening:"\u8BA4\u771F\u542C\u6253\u5B57",tired:"\u989D\u5EA6\u544A\u6025"},sa={idle:"idle.webp",bored:"hum.webp",sleeping:"sleeping.webp",thinking:"thinking.webp",reading:"reading.webp",writing:"typing-bongo.webp",terminal:"running.webp",searching:"searching.webp",browser:"searching.webp",delegating:"delegating.webp",celebrating:"celebrate-confetti.webp",praising:"happy.webp",waiting:"asking.webp",waiting_approval:"approval-wave.webp",error:"oops.webp",vision:"vision-peek.webp",pomodoro:"pomodoro-tea.webp",loaf:"loaf.webp",floating:"float.webp",dizzy:"dizzy.webp",redhot:"redhot.webp",coaxed:"coaxed.webp",forgiven:"forgiven.webp",puffed:"puffed.webp",sulk:"sulk.webp",yawn:"yawn.webp",drink:"drink.webp",stretch:"stretch.webp",listening:"listening.webp",surprised:"surprised.webp",tired:"tired.webp",dangle1:"dangle-1.webp",dangle2:"dangle-2.webp"},na={idle:"chibi/f0.webp",celebrating:"chibi/f1.webp",praised:"chibi/f16.webp",sleeping:"chibi/f2.webp",terminal:"chibi/f4.webp",reading:"chibi/f7.webp",thinking:"chibi/f8.webp",writing:"chibi/f10.webp",delegating:"chibi/f11.webp",searching:"chibi/f13.webp",browser:"chibi/f13.webp",waiting:"chibi/f0.webp",error:"chibi/f15.webp",loaf:"chibi/f19.webp"};function ct(a){return String(a||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function oa(a){if(!(a>0)||!Number.isFinite(a))return"\u5373\u5C06\u5237\u65B0";let i=Math.max(1,Math.round(a/1e3)),u=Math.floor(i/86400),n=Math.floor(i%86400/3600),k=Math.floor(i%3600/60);return u?u+"d"+n+"h":n?n+"h"+k+"m":Math.max(1,k)+"m"}function ra(a,i){try{let d=function(t){try{typeof window.__geminiPetCmd=="function"&&window.__geminiPetCmd(JSON.stringify(t))}catch{}},Bt=function(){try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(t=>{t!==l&&(t.removeAttribute("data-gp-live"),t.remove())})}catch{}},_=function(t,c,I=3600,D=""){if(!n()){vt();return}q=t,Ft=c,Pt=D,M=Date.now()+I,R(!0),setTimeout(()=>{if(!n()){vt();return}Date.now()>=M-30&&R(!0)},I+40)},N=function(){let t=Date.now();if(e=t,P.play("PURR"),M>t&&(q==="dizzy"||q==="redhot")||y&&y.getShakeScore()>=5){y&&y.setShakeScore(0),M=0,_("coaxed","\u54FC\u2026\u5495\u565C\u565C\u2026\u624D\u4E0D\u662F\u56E0\u4E3A\u88AB\u987A\u6BDB\u624D\u539F\u8C05\u4F60\u55B5\uFF01",3400,"\u2665"),d({type:"headpat"});return}st=t+2600,R(!0),setTimeout(()=>R(!0),2650),d({type:"headpat"}),g?.chatOnline&&g?.settings?.ambientAiEnabled!==!1&&d({type:"ambientPoke",kind:"pat"})},Ut=function(t){if(ut=!!t,W.style.display=ut?"":"none",ut){P.unlock();let c=g?.affinity?.label||"",I=(g?.tonePresets||[]).find(D=>D.id===(g?.settings?.tonePreset||"catgirl"));jt&&(jt.textContent="\u{1F4AC} "+(I?.label||"Gemini \u5A18")+(c?" \xB7 \u2665 "+c:"")),setTimeout(()=>{try{zt?.focus()}catch{}},20)}R(!0)},Xt=function(){if(!n()){vt();return}if(e=Date.now(),g?.settings?.typingSync===!1)return;let t=Date.now();yt=yt.filter(I=>t-I<1500),yt.push(t);let c=g?.main?.status||"idle";y.isDragging()||st>t||c!=="idle"&&c!=="bored"||(yt.length>=9?(q!=="happy"||t>M-500)&&_("happy","\u54C7\uFF01\u4E3B\u4EBA\u6253\u5B57\u624B\u901F\u597D\u50CF\u95EA\u7535\u5440\u2726",2400,"\u2726"):!v&&q!=="dizzy"&&q!=="redhot"&&(q!=="listening"||t>M-400)&&_("listening","\u55EF\u55EF\uFF0C\u8BA4\u771F\u542C\u4E3B\u4EBA\u6572\u6307\u4EE4\u4E2D\u55B5\uFF5E",2e3,"\u266A"))},Fe=function(){if(!n())return vt(),!1;Bt();let t=Le();if(!t)return!1;if(l.parentElement!==t){try{getComputedStyle(t).position==="static"&&(t.style.position="relative")}catch{}t.appendChild(l),Mt=t}let c=Te(t);if(H!==c){if(H)try{H.removeEventListener("input",Xt,!0)}catch{}H=c,H.addEventListener("input",Xt,!0)}return!0},Ge=function(t){let I=(t==="loaf"?-2:-8)+C;l.style.right=Math.round(X)+"px",l.style.bottom="calc(100% + "+Math.round(I)+"px)"},ye=function(){let t=Number(g?.settings?.quotaThreshold??5);return Number.isFinite(t)?Math.max(1,Math.min(50,Math.round(t))):5},de=function(t){if(!t||!Array.isArray(t.groups)||!t.groups.length)return s;Yt=t;let c=String(t?.speed?.model||g?.main?.modelName||""),I=/claude|anthropic|sonnet|opus|haiku|gpt/i.test(c),D=t.groups.find(bt=>{let Rt=((bt.id||"")+" "+(bt.name||"")).toLowerCase();return I?/3p|claude|anthropic|gpt/.test(Rt):/gemini/.test(Rt)})||t.groups[0];if(!D)return s;let L=bt=>{if(!bt||bt.available===!1||bt.disabled)return null;if(bt.expired)return 1;let Rt=typeof bt.remaining=="number"?bt.remaining:bt.remainingFraction;return typeof Rt=="number"&&Number.isFinite(Rt)&&Rt>=0&&Rt<=1?Rt:null},pt=D.windows?.["5h"]||D.fiveHour,at=D.windows?.weekly||D.weekly,V=L(pt),lt=L(at),T=[];V!==null&&T.push("5h "+Math.round(V*100)+"%"),lt!==null&&T.push("\u5468 "+Math.round(lt*100)+"%");let j=D.name||D.id||"\u5F53\u524D\u6A21\u578B",xt=T.length?j+" \xB7 "+T.join(" \xB7 "):j,Zt=null,Tt=null,Y=null;V!==null&&(lt===null||V<=lt)?(Zt="5h\u989D\u5EA6",Tt=V,Y=pt):lt!==null&&(Zt="\u5468\u989D\u5EA6",Tt=lt,Y=at);let Ht=ye(),Qt=Tt!==null&&Tt<Ht/100,h=Tt!==null?Tt*100:100,Q=h<1&&h>0?h.toFixed(1):String(Math.round(h)),ft=Y?.resetAt?Math.max(0,Date.parse(Y.resetAt)-Date.now()):0,ue=oa(ft);s={groupName:j,fivePct:V!==null?Math.round(V*100):null,weekPct:lt!==null?Math.round(lt*100):null,minFrac:Tt,isLow:Qt,summaryText:xt,alertText:Qt?"\u26A0 "+j+" "+Zt+"\u4EC5\u5269 "+Q+"%\uFF08"+ue+"\u540E\u5237\u65B0\uFF09\uFF0C\u5FEB\u6CA1\u7535\u5566\u55B5\u{1F50B}":""};let oe=g?.settings?.quotaAlert!==!1,se=Date.now();return Qt&&oe&&(!Lt||se-m>3e5)&&(m=se,_("tired",s.alertText,7e3,"\u{1F50B}"),d({type:"quotaAlert",message:s.alertText})),Lt=Qt,ae()&&Vt&&Vt.ensureSettingsMounted(),s},R=function(t){if(!Fe()||!g)return;let c=g.settings||{},I=c.displayMode!=="desktop";if(l.setAttribute("data-hidden",I?"0":"1"),!I)return;let D=Date.now(),L=g.main||{},pt=g.subagents||[],at=Array.isArray(g.pendingConfirmations)?g.pendingConfirmations:[],V=at.find(w=>w.kind==="approval"),lt=g.ambientBubble&&(!g.ambientBubble.expiresAt||D<g.ambientBubble.expiresAt)?g.ambientBubble:null,T=lt&&!V&&!ut?lt:null;if(T&&T.id!==J){if(J=T.id,M=0,st=0,c.soundEnabled!==!1){let Z=T.mood;P.play(Z==="redhot"||Z==="puffed"?"ANGRY":Z==="pat"||Z==="coaxed"?"PURR":Z==="celebrating"?"SPARKLE":"CHIME")}let w=Math.max(1200,(T.expiresAt||D+8500)-D);Nt&&clearTimeout(Nt),Nt=setTimeout(()=>{!Ot&&n()&&R(!0)},w+120)}let j=D<st,xt=D<M&&q,Zt=D<et,Tt=L.active&&L.status!=="idle"&&L.status!=="bored",Y=y.isDragging(),Ht=y.isDragMoved(),Qt=y.getShakeScore(),h=L.status||"idle",Q=L.actionText||"\u5F85\u673A\u4E2D",ft="";Y&&Ht?Qt>=9?(h="redhot",Q="\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",ft="\u{1F4A2}"):Qt>=5?(h="dizzy",Q="\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",ft="\u{1F4AB}"):(h="surprised",Q="\u55B5\uFF01\uFF1F\u7A81\u7136\u88AB\u4E3B\u4EBA\u62CE\u8D77\u6765\u4E86\uFF01",ft="\u2757"):j?(h="pat",Q=v==="loaf"?"\u8DB4\u7740\u88AB\u4E3B\u4EBA\u547C\u565C\u547C\u565C\u2026\u6696\u547C\u547C\u7684\u55B5\uFF5E":"\u547C\u565C\u565C\u2026\u518D\u591A\u6478\u4E24\u4E0B\u55B5\uFF5E",ft="\u2665"):L.status==="praising"&&(!xt||q==="loaf")?(h="praising",Q=L.praiseLine||L.actionText||"\u8F9B\u82E6\u5566~ \u8FD9\u5757\u4EA4\u63A5\u5F97\u5F88\u6F02\u4EAE\uFF01",ft="\u2665"):xt?(h=q,Q=Ft||ia[q]||Q,ft=Pt||""):V?(h="waiting_approval",Q=V.summary||L.actionText||"\u6709\u540E\u53F0\u5BF9\u8BDD\u6B63\u5728\u7B49 Allow/Reject \u786E\u8BA4\u55B5\uFF01",ft="\u23F3"):T?(h=T.mood||"happy",Q=T.text||Q,ft=T.mood==="celebrating"?"\u2726":T.mood==="oops"?"\u{1F4A6}":""):A!==0&&!Tt?(h="terminal",Q=A>0?"\u6E9C\u8FBE\u6E9C\u8FBE\u2026\u5411\u53F3\u5DE1\u903B\u8FB9\u6846\u55B5\uFF5E":"\u54D2\u54D2\u54D2\u2026\u5728\u8F93\u5165\u6846\u4E0A\u6563\u6B65\u5DE1\u903B\u4E2D\uFF5E"):C>28?(h="floating",Q="\u60AC\u505C\u5728\u534A\u7A7A\u5077\u770B\u4E3B\u4EBA\u5199\u5B57~\uFF08\u62D6\u4E0B\u53BB\u6216\u70B9\u5F52\u4F4D\u843D\u4E0B\uFF09"):v==="float"?(h="floating",Q=Tt?"\u53CD\u91CD\u529B\u60AC\u6D6E\u76EF\u7740\u5E72\u6D3B\u4E2D\uFF1A"+(L.actionText||"\u5DE5\u4F5C"):"\u53CD\u2014\u2014\u91CD\u2014\u2014\u529B\u2014\u2014\u55B5\uFF5E\uFF08\u6B63\u5728\u7A7A\u4E2D\u7FFB\u8EAB\uFF09"):v==="loaf"&&(h="loaf",Q=Tt?"\u8DB4\u5728\u8F93\u5165\u6846\u4E0A\u76D1\u5DE5\u4E2D\uFF1A"+(L.actionText||"\u5DE5\u4F5C"):"\u8212\u8212\u670D\u670D\u8DB4\u5728\u8F93\u5165\u6846\u7BEE\u5B50\u4E0A\u6652\u592A\u9633\u55B5\uFF5E"),Ge(h);let ue=at.map(w=>`${w.id}:${w.remindCount||0}:${w.canQuickAction}:${w.elapsedSec||0}`),oe=JSON.stringify({h:j,pk:h,dl:Q,fx:ft,b:Et,m:L,s:pt,d:c.displayMode,p:c.praiseMode,sk:c.skin||"default",pp:c.pixelProps!==!1,mp:v,dr:Y&&Ht,lf:C>28,wl:A,lb:Zt,fl:_t,ap:p,pc:ue,cpo:ut,ab:T?T.id:""});if(!t&&oe===Kt)return;Kt=oe;let se=!1;for(let w of at){let Z=gt.get(w.id);(Z===void 0||(w.remindCount||0)>Z)&&(se=!0),gt.set(w.id,w.remindCount||0)}se&&c.alertSound!==!1&&P.play("CHIME");let bt=JSON.stringify(at);if(bt!==ot)if(ot=bt,!at.length)$.style.display="none",$.innerHTML="";else{let w=at.slice(0,4),Z=Math.max(0,at.length-w.length);$.style.display="",$.innerHTML=w.map(f=>{let qt=f.kind==="plan_review"?"plan":f.kind==="turn_done"?"done":"",wt=f.kind==="plan_review"?"\u{1F4CB} \u7B49\u62CD\u677F":f.kind==="turn_done"?"\u2726 \u5DF2\u5B8C\u6210":"\u26A0 \u5F85\u5BA1\u6279",te=f.kind==="approval"&&f.canQuickAction?'<div class="gp-card-acts"><button type="button" class="gp-card-act allow" data-gpc-act="allow" data-gpc-id="'+ct(f.id)+'">\u5141\u8BB8</button><button type="button" class="gp-card-act reject" data-gpc-act="reject" data-gpc-id="'+ct(f.id)+'">\u62D2\u7EDD</button></div>':"";return'<div class="gp-card" data-gpc-card="'+ct(f.id)+'" style="border-left-color:'+ct(f.projectColor||"#38bdf8")+'"><div class="gp-card-head"><span class="gp-card-proj">'+ct((f.projectName||"Antigravity")+" \xB7 "+(f.sessionTitle||""))+'</span><span class="gp-card-meta"><span class="gp-card-kind '+qt+'">'+wt+"</span><span>"+(f.elapsedSec||0)+'s</span><button type="button" class="gp-card-del" data-gpc-del="'+ct(f.id)+'" title="\u5FFD\u7565">\xD7</button></span></div><div class="gp-card-sum">'+ct(f.summary||"")+"</div>"+te+"</div>"}).join("")+(Z>0?'<div class="gp-stack-more"><span>+'+Z+' \u6761\u5F85\u786E\u8BA4</span><button type="button" class="gp-card-del" data-gpc-clear="1" title="\u5FFD\u7565\u5168\u90E8">\u5FFD\u7565\u5168\u90E8</button></div>':""),$.querySelectorAll("[data-gpc-del]").forEach(f=>{f.addEventListener("click",qt=>{qt.stopPropagation();let wt=f.getAttribute("data-gpc-del");wt&&d({type:"confirmationDismiss",id:wt})})}),$.querySelectorAll("[data-gpc-act]").forEach(f=>{f.addEventListener("click",qt=>{qt.stopPropagation();let wt=f.getAttribute("data-gpc-id"),te=f.getAttribute("data-gpc-act");wt&&te&&(f.disabled=!0,d({type:"confirmationAction",id:wt,decision:te}))})}),$.querySelectorAll("[data-gpc-card]").forEach(f=>{f.addEventListener("click",qt=>{qt.stopPropagation();let wt=f.getAttribute("data-gpc-card");wt&&d({type:"confirmationFocus",id:wt})})}),$.querySelector("[data-gpc-clear]")?.addEventListener("click",f=>{f.stopPropagation(),d({type:"confirmationDismissAll"})})}let Rt=y.getActiveSkin();y.syncRigSkin(!1),Gt.style.display=c.pixelProps===!1?"none":"";let ne=h==="pat"?"pat.webp":sa[h]||"idle.webp";if(!j&&!Y&&!xt&&L.status==="celebrating"&&pt.length>0&&h==="celebrating")ne="proud.webp";else if(!j&&!Y&&!xt&&A!==0)ne=p%2===0?"running.webp":"happy.webp";else if(!j&&!Y&&!xt&&!v&&h==="idle"){let w=p%16;ne=w===5||w===6?"idle-2.webp":w===11||w===12?"idle-3.webp":w===15?"yawn.webp":"idle.webp"}let Xe=y.resolveSprite(ne),$t=L.status==="praising"&&!Y&&!j,It=["gp-main"];Y&&Ht?It.push("gp-dragged"):h==="dizzy"||h==="redhot"?It.push("gp-dizzy"):h==="loaf"?It.push("gp-loaf"):h==="floating"?It.push("gp-floating"):A!==0?It.push("gp-walking"):$t?It.push("gp-praising"):(j||h==="celebrating"||h==="happy"||h==="coaxed")&&It.push("gp-happy"),Zt&&It.push("gp-land"),_t&&It.push("gp-flip-left");let Ve='<svg class="gp-pat-hand" viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><path d="M8 16 C8 10 13 6 19 6 C25 6 29 10 29 15 C29 20 25 23 18 23 C12 23 8 20 8 16 Z" fill="#ffe8dc" stroke="#7c3aed" stroke-width="2"/><path d="M13 13 L13 18 M18 12 L18 18 M23 13 L23 18" stroke="#f472b6" stroke-width="1.8" stroke-linecap="round"/></svg>',Qe=pt.length?pt.slice(0,4).map((w,Z)=>{let f=w.status==="praised"||$t&&!w.active,qt=f?"chibi/f16.webp":na[w.status]||"chibi/f8.webp",wt=k[qt]||"",te=(w.role?w.role+": ":"")+(w.actionText||""),Pe=Z===0&&T?.subagentLine?T.subagentLine:"";return'<div class="gp-chibi-wrap" title="'+ct(te)+'">'+(Pe?'<div class="gp-chibi-say">'+ct(Pe)+"</div>":"")+'<div class="gp-chibi-tip">'+ct(w.actionText||w.role)+'</div><div class="gp-chibi '+(f?"gp-praised":"")+'" style="animation-delay:'+(Z*.2).toFixed(2)+'s">'+(f?Ve+'<span class="gp-sub-heart">\u2665</span>':"")+'<img src="'+wt+'" alt="sub" /></div></div>'}).join(""):"",fe=!Y&&!j&&!xt&&L.status==="celebrating"&&c.tokenReport!==!1&&!!L.turnTokenReport,re=!Y&&!j&&!xt&&L.status==="waiting_approval",be=!!(T&&!Y&&!j&&!xt&&!re),Je=!ut&&(Y&&Ht||j||xt||$t||fe||re||be),pe=$t&&!Y&&!j&&!xt?L.praiseLine||"\u8F9B\u82E6\u5566\uFF5E\u6478\u6478\u5934\u5938\u5956\u55B5\u2726":re?L.actionText||"\u23F3 \u6709\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85 Allow/Reject \u5BA1\u6279\u786E\u8BA4\u55B5\uFF01":be?T.text:fe?L.turnTokenReport:j&&g?.memory?.quip&&Math.random()<.35?g.memory.quip:Q,Ze=fe||typeof pe=="string"&&pe.indexOf("\u{1F4CA}")>=0?"token":re||h==="tired"||h==="redhot"||h==="dizzy"||L.status==="error"?"warn":j||$t||h==="pat"||h==="coaxed"||h==="praising"||h==="happy"?"praise":"soft";if(Je){let w=E.style.display==="none";E.style.display="",E.setAttribute("data-mood",Ze),z.textContent!==pe&&(z.textContent=pe);let Z=be&&Array.isArray(T?.chips)?T.chips:[];Z.length?(tt.style.display="",tt.innerHTML=Z.map(f=>'<button type="button" class="gp-chip" data-amb-id="'+ct(T.id)+'" data-amb-label="'+ct(f.label)+'" data-amb-intent="'+ct(f.intent||f.label)+'">'+ct(f.label)+"</button>").join(""),tt.querySelectorAll(".gp-chip").forEach(f=>{f.addEventListener("click",qt=>{qt.stopPropagation(),P.unlock(),P.play("CHIME"),f.disabled=!0,d({type:"ambientChip",utteranceId:f.getAttribute("data-amb-id")||"",chipLabel:f.getAttribute("data-amb-label")||"",chipIntent:f.getAttribute("data-amb-intent")||""})})})):(tt.style.display="none",tt.innerHTML=""),w&&(E.style.animation="none",E.offsetWidth,E.style.animation="")}else E.style.display="none",tt.style.display="none",tt.innerHTML="";let Ae=JSON.stringify({subs:pt,isPraising:$t,subSay:T?.subagentLine||""});Ae!==mt&&(mt=Ae,pt.length?(b.style.display="",b.innerHTML=Qe):(b.style.display="none",b.innerHTML="")),O.className=It.join(" "),F.style.display=C>12||Y&&Ht?"none":"",Y&&Ht||(o.style.display!=="none"&&(o.style.display="none"),G.style.display!==""&&(G.style.display=""));let Ee=Rt+":"+ne;Ee!==dt&&(dt=Ee,G.src=Xe),ft?(nt.style.display="",nt.textContent=ft):nt.style.display="none",Y&&Ht?O.style.transform="rotate("+y.getDragTiltDeg().toFixed(1)+"deg) scale(1.04)":O.style.transform=""},ve=function(){if(ie&&clearTimeout(ie),!n())return;let t=Ye(g?.settings?.bubbleActivity||"normal");ie=setTimeout(()=>{if(!n()){vt();return}try{let c=Date.now(),I=g?.main||{},D=g?.settings||{};if(D.displayMode==="desktop")return;if(!He({isDragging:y.isDragging(),isDropping:et>c,isSleeping:I.status==="sleeping",isChatOpen:ut,isWaitingReply:U,isApprovalActive:I.status==="waiting_approval",isAgentBusy:!!(I.active&&I.status!=="idle"&&I.status!=="bored"),isContextMenuOpen:!1,isHiddenByBlacklist:!1,isSettingsOpen:ae()})){I.active&&A!==0&&(A=0,R(!0));return}if(st>c||c<M||C>28||v||c-e<1e4)return;if(Math.random()<.25){e=c;let pt=Math.max(40,(Mt?.clientWidth||500)-96),at=X>pt*.65?-1:X<36?1:Math.random()<.5?-1:1;A=at,_t=at>0;let V=Math.round(32+Math.random()*68);X=Math.max(18,Math.min(pt,X+at*V)),R(!0);let lt=setInterval(()=>{if(!n()||A===0){clearInterval(lt);return}p++,R(!1)},210);setTimeout(()=>{if(clearInterval(lt),!n()){vt();return}A=0,R(!0)},1900)}else{e=c;let pt=D.tonePreset||"catgirl",at=ce[pt]||ce.catgirl,V=je(at,ht);ht={lastLine:V.text,lastPose:V.pose},_(V.pose||"happy",V.text,5600,"\u266A")}}finally{ve()}},t)},Jt=function(){if(n())try{d({type:"pageTelemetry",...me()})}catch{}},vt=function(){if(!we){we=!0;try{ie&&clearTimeout(ie)}catch{}try{clearInterval(We)}catch{}try{clearInterval(Ke)}catch{}try{clearInterval(Ue)}catch{}try{window.removeEventListener("focus",Jt)}catch{}try{window.removeEventListener("blur",Jt)}catch{}try{y.cleanup()}catch{}try{xe.disconnect()}catch{}try{H&&H.removeEventListener("input",Xt,!0)}catch{}try{l.removeAttribute("data-gp-live"),l.remove()}catch{}if(n()){try{document.getElementById(ee)?.remove()}catch{}try{document.getElementById(le)?.remove()}catch{}}}};if(window.__geminiComposerPet&&window.__geminiComposerPet.version===he)return window.__geminiComposerPet.setState(i),"already-mounted";try{window.__geminiComposerPet?.destroy?.()}catch{}try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(t=>{t.removeAttribute("data-gp-live"),t.remove()})}catch{}let u="gp-"+Math.random().toString(36).slice(2)+"-"+Date.now();window.__geminiComposerPetInst=u;let n=()=>window.__geminiComposerPetInst===u,k=a||{},S=[];if(setTimeout(()=>{try{for(let t of Object.values(k)){let c=new Image;c.src=t,typeof c.decode=="function"&&c.decode().catch(()=>{}),S.push(c)}}catch{}},80),!document.getElementById(le)){let t=document.createElement("style");t.id=le,t.textContent=Me,document.head.appendChild(t)}let l=document.createElement("div");l.id="ag-gemini-pet-dock",l.setAttribute("data-ag-no-i18n",""),l.setAttribute("data-ag-owned","1"),l.setAttribute("data-gp-live","1"),l.setAttribute("data-gp-inst",u);let E=document.createElement("div");E.className="gp-toast",E.style.display="none",E.innerHTML='<svg class="gp-toast-ears" viewBox="0 0 36 12" aria-hidden="true"><path class="ear-out" d="M3 11 C3.5 5 5.8 1.5 8.5 1.5 C11.2 1.5 13 5.5 14 11" /><path class="ear-in" d="M6.2 10.5 C6.7 6.8 7.6 4.5 8.6 4.5 C9.6 4.5 10.6 7 11.2 10.5 Z" /><path class="ear-out" d="M22 11 C23 5.5 24.8 1.5 27.5 1.5 C30.2 1.5 32.5 5 33 11" /><path class="ear-in" d="M24.8 10.5 C25.4 7 26.4 4.5 27.4 4.5 C28.4 4.5 29.3 6.8 29.8 10.5 Z" /><path class="spark" d="M18 0.5 L18.8 3.2 L21.5 4 L18.8 4.8 L18 7.5 L17.2 4.8 L14.5 4 L17.2 3.2 Z" /></svg><span class="gp-toast-txt"></span><svg class="gp-toast-tail" viewBox="0 0 16 10" aria-hidden="true"><path class="tail-fill" d="M1 0 L14 0 C11 2 9.5 5 10.5 8.5 C6.5 4.8 4 1.5 1 0 Z" /><path class="tail-stroke" d="M2 1.2 C4.5 2.2 6.8 5 10.5 8.5 C9.5 5.2 10.8 2.6 13.5 1.2" /></svg>';let z=E.querySelector(".gp-toast-txt"),B=document.createElement("div");B.className="gp-stage";let b=document.createElement("div");b.className="gp-chibis",b.style.display="none";let O=document.createElement("div");O.className="gp-main",O.title="\u6309\u4F4F\u62D6\u62FD(\u677E\u624B\u81EA\u7136\u4E0B\u843D \xB7 \u6447\u6643\u4F1A\u6655) \xB7 \u5355\u51FB\u8DA3\u5473\u52A8\u4F5C \xB7 \u53CC\u51FB\u6478\u5934 \xB7 \u53F3\u952E\u5207\u6362\u8DB4\u7740/\u7AD9\u7ACB";let F=document.createElement("div");F.className="gp-shadow";let G=document.createElement("img");G.alt="Gemini \u5A18";let o=document.createElement("div");o.className="gp-rig",o.style.display="none";let Dt=document.createElement("img");Dt.className="gp-rig-tail";let r=document.createElement("img");r.className="gp-rig-legl";let x=document.createElement("img");x.className="gp-rig-legr";let St=document.createElement("img");St.className="gp-rig-body",o.appendChild(Dt),o.appendChild(r),o.appendChild(x),o.appendChild(St);let Gt=Re({onHop:()=>{P.play("CHIME"),d({type:"interaction",kind:"props"}),_("happy","\u50CF\u7D20\u5C0F\u4F19\u4F34\u548C\u5C0F\u4ED9\u4EBA\u638C\u4E5F\u5728\u8F93\u5165\u6846\u966A\u7740\u4E3B\u4EBA\u55B5\u2726",2400,"\u2726")}}),$=document.createElement("div");$.className="gp-stack",$.style.display="none";let W=document.createElement("div");W.className="gp-chat-pop",W.style.display="none",W.innerHTML='<div class="gp-chat-head"><span class="gp-chat-title">\u{1F4AC} \u5BF9\u8BDD\u4E2D</span><button type="button" class="gp-chat-close">\u6536\u8D77</button></div><div class="gp-chat-body">\u70B9\u6211\u53EF\u4EE5\u8DDF\u6211\u95F2\u804A\u6216\u67E5\u8FD1\u51B5\uFF0C\u652F\u6301 /pat /loaf /sleep \u54E6~</div><form class="gp-chat-form"><input class="gp-chat-input" type="text" placeholder="\u8DDF Gemini \u5A18\u8BF4\u70B9\u5565 (Enter\u53D1\u9001)" /><button class="gp-chat-send" type="submit">\u53D1\u9001</button></form>';let jt=W.querySelector(".gp-chat-title"),K=W.querySelector(".gp-chat-body"),zt=W.querySelector(".gp-chat-input"),Wt=W.querySelector(".gp-chat-form"),Ct=W.querySelector(".gp-chat-send"),nt=document.createElement("span");nt.className="gp-fx",nt.style.display="none";let tt=document.createElement("div");tt.className="gp-chips",tt.style.display="none",E.appendChild(tt);let Ot=!1,J="",Nt=null;E.addEventListener("mouseenter",()=>{Ot=!0}),E.addEventListener("mouseleave",()=>{Ot=!1}),O.appendChild(F),O.appendChild(G),O.appendChild(o),O.appendChild(nt),B.appendChild(b),B.appendChild(Gt),B.appendChild(O),l.appendChild($),l.appendChild(W),l.appendChild(E),l.appendChild(B);let dt="",mt="",ot="",gt=new Map,g=i,P=Oe({isEnabled:()=>g?.settings?.soundEnabled!==!1}),ut=!1,At="",rt="",U=!1,it="",ht={lastLine:"",lastPose:""},st=0,Et=!1,X=54,C=0,v="",q="",Ft="",Pt="",M=0,A=0,et=0,_t=!1,Kt="",Mt=null,H=null,yt=[],e=Date.now(),p=0,s=null,Yt=null,Lt=!1,m=0,y=null;E.addEventListener("click",t=>{t.stopPropagation(),!(y.isDragging()||g?.main?.status==="waiting_approval")&&Ut(!ut)}),W.querySelector(".gp-chat-close")?.addEventListener("click",t=>{t.stopPropagation(),Ut(!1)}),Wt?.addEventListener("submit",t=>{t.preventDefault(),t.stopPropagation();let c=String(zt?.value||"").trim();!c||U||(P.unlock(),U=!0,it="",Ct&&(Ct.disabled=!0),K&&(K.textContent="\u6211: "+c+`

Gemini \u5A18: \u2026`),zt&&(zt.value=""),d({type:"chatSend",sessionId:At||void 0,message:c}))}),y=De({dock:l,mainEl:O,mainImgEl:G,shadowEl:F,rigEl:o,rigTailEl:Dt,rigLegLEl:r,rigLegREl:x,rigBodyEl:St,toastEl:E,toastTxtEl:z,fxEl:nt,sprites:k,getState:()=>g,isAlive:n,getCustomRight:()=>X,setCustomRight:t=>{X=t},getCustomLift:()=>C,setCustomLift:t=>{C=t},getManualPose:()=>v,setManualPose:t=>{v=t},getFlipLeft:()=>_t,setFlipLeft:t=>{_t=t},setWalkingDir:t=>{A=t},getCurrentAnchor:()=>Mt,setLastActivityAt:t=>{e=t},getLastMainFile:()=>dt,setLastMainFile:t=>{dt=t},getQuotaInfo:()=>s,render:t=>R(t),setTempReaction:_,triggerHeadpat:N,onSound:t=>P.play(t),onInteraction:(t,c)=>d({type:"interaction",kind:t,detail:c}),onAmbientPoke:t=>d({type:"ambientPoke",kind:t}),onLandBounce:t=>{P.play("BOING"),et=Date.now()+t,R(!0),setTimeout(()=>{et=0,R(!0)},t+20)}});let Vt=null;Vt=ze({getState:()=>g,sendCmd:d,getQuotaThreshold:ye,getQuotaInfo:()=>s,reEvaluateQuota:()=>{Lt=!1,Yt&&de(Yt)},getManualPose:()=>v,setManualPose:t=>{v=t,C=0},resetPetPosition:()=>{X=54,C=0,v="",q="",M=0},render:t=>R(t)});let We=setInterval(()=>{if(!n()){vt();return}if((g?.settings||{}).displayMode==="desktop"||y.isDragging()||st>Date.now()||Date.now()<M||v)return;((g?.main?.status||"idle")==="idle"||A!==0)&&(p++,R(!1))},850),ie=null;ve();let xe=new MutationObserver(()=>{if(!n()){vt();return}Bt(),l.isConnected||R(!0),!y.isDragging()&&ae()&&Vt.ensureSettingsMounted()});xe.observe(document.body,{childList:!0,subtree:!0});async function ge(){let t=await Ce();t&&de(t)}let Ke=setInterval(()=>{if(!n()){vt();return}ge()},15e3);setTimeout(()=>{if(!n()){vt();return}ge()},1500);let Ue=setInterval(Jt,2500);window.addEventListener("focus",Jt),window.addEventListener("blur",Jt),setTimeout(Jt,600);let we=!1,ke=0,Se=0;return window.__geminiComposerPet={version:he,setState(t){if(!n()){vt();return}if(y.isDragging()){g=t;return}g=t;let c=Date.now();t?.visionResult?.ts&&t.visionResult.ts!==ke?(ke=t.visionResult.ts,_("vision",t.visionResult.text,8e3,"\u{1F440}")):t?.energy?.breakDue&&c-Se>6e5?(Se=c,_("pomodoro","\u4E3B\u4EBA\u5DF2\u7ECF\u8FDE\u7EED\u4E13\u6CE8 "+t.energy.workMinutes+" \u5206\u949F\u5566\uFF0C\u8D77\u8EAB\u559D\u53E3\u6C34\u4F38\u4E2A\u61D2\u8170\u55B5\u{1F4A7}",7500,"\u{1F4A7}")):R(!1),ae()&&Vt.ensureSettingsMounted()},setPose(t){return v=t||"",C=0,R(!0),v},playAction(t){return t==="drink"?_("drink","\u5428\u5428\u5428\uFF5E\u8865\u6EE1\u80FD\u91CF\u7EE7\u7EED\u5E72\u6D3B\uFF01",3200,"\u{1F4A7}"):t==="stretch"?_("stretch","\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726"):t==="dizzy"?_("dizzy","\u55B5\u545C\u545C\u2026\u6655\u5934\u8F6C\u5411\u4E86 >_<",3600,"\u{1F4AB}"):t==="loaf"?(v="loaf",C=0,q="",M=0,R(!0)):t==="stand"&&(X=54,v="",C=0,q="",M=0,y.setShakeScore(0),l.style.transform="",l.style.transition="",R(!0)),!0},mountSettings(){return Vt.ensureSettingsMounted()},checkQuota(t){return t?de(t):ge().then(()=>s)},onChatEvent(t){if(!(!n()||!t||typeof t!="object")){if(t.type==="start"){!At&&t.sessionId&&(At=t.sessionId),t.requestId&&(rt=t.requestId);return}if(!(t.sessionId&&At&&t.sessionId!==At)&&!(t.requestId&&rt&&t.requestId!==rt))if(t.type==="mood"&&t.mood)_(t.mood,it||"\u2026",6500,"\u2726"),P.play(t.mood==="redhot"||t.mood==="puffed"?"ANGRY":"CHIME");else if(t.type==="delta"&&t.text)it+=t.text,K&&(K.textContent=it);else if(t.type==="done"){U=!1,Ct&&(Ct.disabled=!1);let c=String(t.text||it||"").trim();K&&c&&(K.textContent=c),t.mood&&c&&_(t.mood,c,5600,"\u2726"),P.play("SPARKLE")}else t.type==="error"&&(U=!1,Ct&&(Ct.disabled=!1),K&&(K.textContent="\u521A\u521A\u8D70\u795E\u4E86\u4E00\u4E0B\uFF0C\u518D\u8BF4\u4E00\u904D\u597D\u4E0D\u597D\u55B5~"))}},getTelemetry(){return me()},tryClickApproval(t){return Be(t)},getDebugState(){return{version:he,spriteCount:Object.keys(k).length,dockCount:document.querySelectorAll("#ag-gemini-pet-dock").length,customRightPx:X,customLiftPx:C,manualPose:v,tempMood:q,shakeScore:y.getShakeScore(),dragging:y.isDragging(),quotaInfo:s}},destroy:vt},R(!0),ae()&&Vt.ensureSettingsMounted(),"mounted"}catch(u){return"err:"+String(u&&u.stack?u.stack:u)}}if(typeof window<"u"&&window.__GP_BOOT_STATE__){let a=ra(window.__GP_BOOT_SPRITES__,window.__GP_BOOT_STATE__);window.__GP_BOOT_RESULT__=a}})();
