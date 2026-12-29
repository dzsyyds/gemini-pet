import { SENTINEL_BADGE_CSS } from '../shared/sentinel-badges.js';
import { LIVE_RIG_CSS } from '../shared/live-rig.js';
import { WORK_PROP_CSS } from '../shared/bongo-prop-overlay.js';
import { HEAD_ACCESSORY_CSS } from '../shared/head-accessory-overlay.js';
import { BUBBLE_THEME_CSS } from '../shared/bubble-themes.js';
import { METER_PANEL_CSS } from './meter-panel.js';

export const STYLE_ID = 'ag-gemini-pet-composer-css';

export const COMPOSER_CSS = `
${LIVE_RIG_CSS}
${WORK_PROP_CSS}
${HEAD_ACCESSORY_CSS}
${BUBBLE_THEME_CSS}
@keyframes gpFloat {
  0% { transform: translate3d(0px, 0px, 0) scaleX(1) scaleY(1) rotate(0deg); }
  28% { transform: translate3d(0.4px, -2.6px, 0) scaleX(0.992) scaleY(1.016) rotate(0.45deg); }
  54% { transform: translate3d(0px, -3.8px, 0) scaleX(0.988) scaleY(1.022) rotate(0deg); }
  78% { transform: translate3d(-0.4px, -1.6px, 0) scaleX(0.996) scaleY(1.008) rotate(-0.4deg); }
  100% { transform: translate3d(0px, 0px, 0) scaleX(1) scaleY(1) rotate(0deg); }
}
@keyframes gpStateSettle {
  0% { transform: scaleX(1.04) scaleY(0.95); }
  55% { transform: scaleX(0.985) scaleY(1.02); }
  100% { transform: scaleX(1) scaleY(1); }
}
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
@keyframes gpZeroG {
  0% { transform: translate3d(0px, -2.5px, 0) rotate(-1.2deg); }
  25% { transform: translate3d(1.6px, -7.8px, 0) rotate(0.9deg); }
  52% { transform: translate3d(-0.6px, -10.5px, 0) rotate(1.6deg); }
  78% { transform: translate3d(-1.8px, -5.2px, 0) rotate(-0.8deg); }
  100% { transform: translate3d(0px, -2.5px, 0) rotate(-1.2deg); }
}
@keyframes gpShadowFloat {
  0% { transform: scale(0.86); opacity: 0.62; }
  25% { transform: scale(0.68); opacity: 0.38; }
  52% { transform: scale(0.58); opacity: 0.28; }
  78% { transform: scale(0.76); opacity: 0.48; }
  100% { transform: scale(0.86); opacity: 0.62; }
}
@keyframes gpDizzyWobble { 0%,100% { transform: rotate(-6deg) translateX(-2px); } 50% { transform: rotate(6deg) translateX(2px); } }
@keyframes gpBounceLand {
  0% { transform: translate3d(0px, -2px, 0) scaleX(0.96) scaleY(1.05); }
  26% { transform: translate3d(0px, 3px, 0) scaleX(1.10) scaleY(0.89); }
  58% { transform: translate3d(0px, -3.5px, 0) scaleX(0.965) scaleY(1.04); }
  82% { transform: translate3d(0px, 1px, 0) scaleX(1.02) scaleY(0.985); }
  100% { transform: translate3d(0px, 0px, 0) scaleX(1) scaleY(1); }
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
  max-width: calc(100% - 16px);
  box-sizing: border-box;
  pointer-events: none;
  user-select: none;
  font-family: "Segoe UI Variable", "PingFang SC", "Microsoft YaHei UI", system-ui, sans-serif;
  will-change: transform;
  transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
}
#ag-gemini-pet-dock .gp-sentinel-slot {
  max-width: min(320px, 100%);
}
#ag-gemini-pet-dock .gp-sentinel-sweat,
#ag-gemini-pet-dock .gp-sentinel-pill,
#ag-gemini-pet-dock .gp-debrief-card {
  background: rgba(20, 22, 34, 0.86);
  backdrop-filter: blur(16px) saturate(140%);
  -webkit-backdrop-filter: blur(16px) saturate(140%);
  color: #F3F5FB;
  border: 1px solid rgba(255, 255, 255, 0.11);
  border-radius: 12px;
  padding: 7px 12px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 8px 20px -6px rgba(0, 0, 0, 0.48);
  font-size: 12.5px;
  font-weight: 450;
  line-height: 1.45;
  letter-spacing: 0.2px;
  max-width: min(320px, 100%);
}
#ag-gemini-pet-dock .gp-sentinel-pill.alert {
  border-color: rgba(248, 113, 113, 0.36);
}
#ag-gemini-pet-dock .gp-sentinel-btn {
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: rgba(243, 245, 251, 0.88);
  border-radius: 7px;
  font-size: 11px;
  padding: 2px 7px;
}
#ag-gemini-pet-dock .gp-sentinel-btn:hover {
  background: rgba(255, 255, 255, 0.14);
  border-color: rgba(255, 255, 255, 0.22);
  color: #FFFFFF;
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
  max-width: 224px;
  box-sizing: border-box;
  background: rgba(27, 28, 31, 0.96);
  backdrop-filter: blur(16px) saturate(135%);
  -webkit-backdrop-filter: blur(16px) saturate(135%);
  color: #e3e3e3;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 8px 13px;
  margin-bottom: 10px;
  box-shadow: 0 8px 24px -6px rgba(0, 0, 0, 0.48), 0 2px 6px rgba(0, 0, 0, 0.24);
  font-size: 12.5px;
  font-weight: 450;
  line-height: 1.45;
  letter-spacing: 0.1px;
  font-variant-numeric: tabular-nums;
  white-space: normal;
  word-break: break-word;
  overflow-wrap: anywhere;
  animation: gpToastPop 180ms cubic-bezier(0.2, 0, 0, 1) both;
}
#ag-gemini-pet-dock .gp-toast[data-mood="warn"] {
  border-color: rgba(253, 214, 99, 0.36);
  background: rgba(27, 28, 31, 0.98);
}
#ag-gemini-pet-dock .gp-toast[data-mood="warn"] .gp-toast-dot {
  background: #fdd663;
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
#ag-gemini-pet-dock .gp-toast:hover .gp-toast-txt {
  -webkit-line-clamp: unset;
  overflow: visible;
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
  animation: gpFloat 3.6s cubic-bezier(0.37, 0, 0.63, 1) infinite;
  position: relative;
  transform-origin: center bottom;
}
#ag-gemini-pet-dock .gp-main > .gp-mavatar-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  opacity: 0;
  z-index: 1;
  transition: opacity 120ms ease;
}
#ag-gemini-pet-dock .gp-main > .gp-mavatar-canvas.is-active {
  opacity: 1;
}
#ag-gemini-pet-dock .gp-main > .gp-mavatar-canvas[data-variant="grab_nape"] {
  transform-origin: 50% 8%;
  transform: scale(1.0625);
  transition: none !important;
}
#ag-gemini-pet-dock .gp-main > img,
#ag-gemini-pet-dock .gp-main > .lr-stage {
  position: relative;
  z-index: 1;
  transition: opacity 120ms ease;
}
#ag-gemini-pet-dock .gp-main > .gp-bongo-sheet {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  opacity: 0;
  z-index: 2;
  transform-origin: 50% 100%;
  transition: opacity 120ms ease;
}
#ag-gemini-pet-dock .gp-main > .gp-bongo-sheet.is-active {
  opacity: 1;
  animation: gpSheetIdleBreath 3.0s ease-in-out infinite;
}
#ag-gemini-pet-dock .gp-main > .gp-bongo-sheet.is-static {
  animation: none !important;
}
@keyframes gpSheetIdleBreath {
  0%, 100% { transform: scaleY(1); }
  50% { transform: scaleY(1.012); }
}
#ag-gemini-pet-dock .gp-main.gp-has-mavatar > :not(.gp-mavatar-canvas):not(.gp-bongo-sheet):not(.gp-shadow):not(.gp-fx):not(.gp-work-prop):not(.gp-head-acc):not(.gp-fx-particle) {
  opacity: 0 !important;
}
#ag-gemini-pet-dock .gp-main.gp-has-mavatar.gp-dragged > :not(.gp-mavatar-canvas):not(.gp-bongo-sheet):not(.gp-shadow):not(.gp-fx):not(.gp-work-prop):not(.gp-head-acc):not(.gp-fx-particle) {
  transition: none !important;
  opacity: 0 !important;
}
#ag-gemini-pet-dock .gp-main.gp-has-bongo-sheet > :not(.gp-bongo-sheet):not(.gp-shadow):not(.gp-fx):not(.gp-head-acc):not(.gp-fx-particle) {
  opacity: 0 !important;
}
#ag-gemini-pet-dock .gp-main.gp-dragged > .gp-bongo-sheet {
  transition: none !important;
  opacity: 0 !important;
}
@keyframes gpStretchEase {
  0% { transform: translate3d(0px, 0px, 0) scale(1, 1) rotate(0deg); }
  22% { transform: translate3d(0px, -1.5px, 0) scale(0.98, 1.035) rotate(-1.2deg); }
  52% { transform: translate3d(0px, -3.5px, 0) scale(0.965, 1.07) rotate(-2.2deg); }
  76% { transform: translate3d(0px, -2.5px, 0) scale(0.975, 1.045) rotate(-1.4deg); }
  90% { transform: translate3d(0px, 0.8px, 0) scale(1.015, 0.985) rotate(0.4deg); }
  100% { transform: translate3d(0px, 0px, 0) scale(1, 1) rotate(0deg); }
}
@keyframes gpPokeJelly {
  0% { transform: translate3d(0px, 0px, 0) scale(1, 1); }
  22% { transform: translate3d(0px, 1.5px, 0) scale(1.09, 0.91); }
  52% { transform: translate3d(0px, -3px, 0) scale(0.95, 1.06); }
  76% { transform: translate3d(0px, 0.8px, 0) scale(1.025, 0.978); }
  100% { transform: translate3d(0px, 0px, 0) scale(1, 1); }
}
#ag-gemini-pet-dock .gp-main.gp-stretch {
  transform-origin: center bottom;
  animation: gpStretchEase 2.6s cubic-bezier(0.22, 1, 0.36, 1) 1;
}
#ag-gemini-pet-dock .gp-main.gp-poke-jelly {
  transform-origin: center bottom;
  animation: gpPokeJelly 0.48s cubic-bezier(0.22, 1, 0.36, 1) 1;
}
#ag-gemini-pet-dock .gp-main.gp-loaf {
  transform-origin: center bottom;
  animation: gpLoafBreath 2.8s ease-in-out infinite;
}
#ag-gemini-pet-dock .gp-main.gp-floating {
  animation: gpZeroG 4.2s ease-in-out infinite;
}
#ag-gemini-pet-dock .gp-main.gp-floating .gp-shadow {
  animation: gpShadowFloat 4.2s ease-in-out infinite;
}
#ag-gemini-pet-dock .gp-main.gp-dragged {
  transform-origin: 50% 8%;
  animation: none !important;
  cursor: grabbing;
  will-change: transform;
}
#ag-gemini-pet-dock .gp-main > img.gp-state-settle {
  transform-origin: center bottom;
  animation: gpStateSettle 180ms cubic-bezier(0.22, 1, 0.36, 1) 1;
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
@keyframes gpThinkBreath {
  0%, 100% { transform: translate3d(0, 0, 0) scaleX(1) scaleY(1) rotate(0deg); }
  50% { transform: translate3d(0, -1.2px, 0) scaleX(0.994) scaleY(1.012) rotate(-0.9deg); }
}
#ag-gemini-pet-dock .gp-main.gp-thinking {
  transform-origin: center bottom;
  animation: gpThinkBreath 4.0s ease-in-out infinite;
}
#ag-gemini-pet-dock .gp-main.gp-thinking.gp-static {
  animation: none !important;
}
#ag-gemini-pet-dock .gp-main.gp-focus-calm {
  transform-origin: center bottom;
  animation: none;
}
#ag-gemini-pet-dock .gp-main > img.gp-sprite-fallback {
  filter: drop-shadow(0 0 4px var(--pet-accent-ring, rgba(143, 162, 255, 0.4)));
}
#ag-gemini-pet-dock .gp-main.gp-happy { animation: gpJump 0.95s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
#ag-gemini-pet-dock .gp-main.gp-praising { animation: gpPraiseLean 0.85s ease-in-out infinite; }
#ag-gemini-pet-dock .gp-main:active { cursor: grabbing; }
#ag-gemini-pet-dock .gp-main.gp-flip-left > img,
#ag-gemini-pet-dock .gp-main.gp-flip-left > .gp-rig,
#ag-gemini-pet-dock .gp-main.gp-flip-left > .lr-stage {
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
  background: radial-gradient(ellipse at center, rgba(10, 12, 22, 0.38) 0%, rgba(10, 12, 22, 0.14) 48%, transparent 74%);
  pointer-events: none;
  z-index: 0;
  transform-origin: center center;
  transition: opacity 0.18s ease, transform 0.18s ease;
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
  --pet-accent-soft: rgba(143, 162, 255, 0.16);
  --pet-accent-fg: #0f172a;
  --gps-card-bg: #1b1c1f;
  --gps-card-border: rgba(255, 255, 255, 0.08);
  --gps-card-hi: 0 2px 10px rgba(0, 0, 0, 0.20);
  --gps-divider: rgba(255, 255, 255, 0.07);
  --gps-ctrl-bg: #24262b;
  --gps-ctrl-hover: rgba(255, 255, 255, 0.08);
  --gps-ctrl-border: rgba(255, 255, 255, 0.10);
  --gps-toggle-off: rgba(255, 255, 255, 0.22);
  --gps-pill-bg: rgba(255, 255, 255, 0.06);
  --gps-track-bg: #131314;
  --gps-tab-active-bg: #2a2c32;
  --gps-tab-active-fg: #e3e3e3;
  --gps-tab-active-border: transparent;
  --gps-ink: #e3e3e3;
  --gps-ink-2: #c4c7c5;
  --gps-ink-3: #9aa0a6;
  --gps-danger-bg: rgba(242, 139, 130, 0.14);
  --gps-danger-bg-hover: rgba(242, 139, 130, 0.22);
  --gps-danger-fg: #f28b82;
  --gps-swatch-ring: rgba(255, 255, 255, 0.14);
  color-scheme: dark;
  caret-color: var(--pet-accent);
  color: var(--gps-ink);
  container-type: inline-size;
  margin-top: 12px;
  padding: 0;
  border: none;
  background: transparent;
  max-width: 552px;
  width: 100%;
  box-sizing: border-box;
  font-family: "Google Sans Text", "Segoe UI Variable", "PingFang SC", "Microsoft YaHei UI", system-ui, sans-serif;
}
#ag-gemini-pet-settings-sec[data-gps-theme="light"] {
  --gps-card-bg: #ffffff;
  --gps-card-border: rgba(31, 31, 31, 0.10);
  --gps-card-hi: 0 2px 10px rgba(31, 31, 31, 0.05);
  --gps-divider: rgba(31, 31, 31, 0.08);
  --gps-ctrl-bg: #f0f4f9;
  --gps-ctrl-hover: rgba(31, 31, 31, 0.06);
  --gps-ctrl-border: rgba(31, 31, 31, 0.10);
  --gps-toggle-off: rgba(31, 31, 31, 0.22);
  --gps-pill-bg: rgba(31, 31, 31, 0.05);
  --gps-track-bg: #e3e8ef;
  --gps-tab-active-bg: #ffffff;
  --gps-tab-active-fg: #1f1f1f;
  --gps-tab-active-border: transparent;
  --gps-ink: #1f1f1f;
  --gps-ink-2: #444746;
  --gps-ink-3: #5f6368;
  --gps-danger-bg: rgba(217, 48, 37, 0.10);
  --gps-danger-bg-hover: rgba(217, 48, 37, 0.16);
  --gps-danger-fg: #c5221f;
  --gps-swatch-ring: rgba(31, 31, 31, 0.14);
  color-scheme: light;
}
#ag-gemini-pet-settings-sec * {
  box-sizing: border-box;
}
#ag-gemini-pet-settings-sec .gps-shell {
  background: var(--gps-card-bg);
  border: 1px solid var(--gps-card-border);
  box-shadow: var(--gps-card-hi);
  border-radius: 16px;
  overflow: hidden;
  transition: border-color 180ms cubic-bezier(0.2, 0, 0, 1), background-color 180ms cubic-bezier(0.2, 0, 0, 1);
}
#ag-gemini-pet-settings-sec .gps-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 44px;
  padding: 8px 12px 8px 14px;
  border-bottom: 1px solid var(--gps-divider);
  cursor: pointer;
  user-select: none;
  transition: border-color 180ms cubic-bezier(0.2, 0, 0, 1), background-color 150ms cubic-bezier(0.2, 0, 0, 1);
}
#ag-gemini-pet-settings-sec .gps-topbar:hover {
  background: var(--gps-ctrl-bg);
}
#ag-gemini-pet-settings-sec .gps-shell.is-collapsed .gps-topbar {
  border-bottom-color: transparent;
}
#ag-gemini-pet-settings-sec .gps-top-left {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  min-width: 0;
}
#ag-gemini-pet-settings-sec .gps-top-right {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  flex: 1;
  min-width: 0;
}
#ag-gemini-pet-settings-sec .gps-brand-title {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: -0.005em;
  color: var(--gps-ink);
  white-space: nowrap;
}
#ag-gemini-pet-settings-sec .gps-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--pet-accent);
  flex-shrink: 0;
  transition: background-color 160ms cubic-bezier(0.2, 0, 0, 1);
}
#ag-gemini-pet-settings-sec .gps-meta {
  font-size: 11px;
  color: var(--gps-ink-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-variant-numeric: tabular-nums;
  min-width: 0;
}
#ag-gemini-pet-settings-sec .gps-chevron-btn {
  width: 24px;
  height: 24px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  color: var(--gps-ink-2);
  border-radius: 999px;
  cursor: pointer;
  padding: 0;
  flex-shrink: 0;
  transition: color 140ms cubic-bezier(0.2, 0, 0, 1), background-color 140ms cubic-bezier(0.2, 0, 0, 1);
}
#ag-gemini-pet-settings-sec .gps-chevron-btn:hover {
  color: var(--gps-ink);
  background: var(--gps-ctrl-hover);
}
#ag-gemini-pet-settings-sec .gps-chevron {
  display: block;
  transition: transform 200ms cubic-bezier(0.2, 0, 0, 1);
  transform: rotate(180deg);
}
#ag-gemini-pet-settings-sec .gps-shell.is-collapsed .gps-chevron {
  transform: rotate(0deg);
}
#ag-gemini-pet-settings-sec .gps-top-sep {
  width: 1px;
  height: 14px;
  background: var(--gps-divider);
  flex-shrink: 0;
}
#ag-gemini-pet-settings-sec .gps-close {
  width: 24px;
  height: 24px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  color: var(--gps-ink-3);
  border-radius: 999px;
  font-size: 15px;
  line-height: 1;
  cursor: pointer;
  padding: 0;
  flex-shrink: 0;
  transition: color 140ms cubic-bezier(0.2, 0, 0, 1), background-color 140ms cubic-bezier(0.2, 0, 0, 1);
}
#ag-gemini-pet-settings-sec .gps-close:hover {
  color: var(--gps-ink);
  background: var(--gps-ctrl-hover);
}
#ag-gemini-pet-settings-sec .gps-status-pill {
  font-size: 10.5px;
  font-weight: 500;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--gps-pill-bg);
  color: var(--gps-ink-2);
  border: 1px solid transparent;
  white-space: nowrap;
}
#ag-gemini-pet-settings-sec .gps-status-pill.is-accent {
  background: var(--pet-accent-soft);
  border-color: transparent;
  color: var(--pet-accent);
}
#ag-gemini-pet-settings-sec .gps-skin-tag {
  font-size: 10.5px;
  font-weight: 500;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--gps-pill-bg);
  color: var(--gps-ink-2);
  white-space: nowrap;
}
#ag-gemini-pet-settings-sec .gps-saved {
  font-size: 11px;
  font-weight: 500;
  color: var(--pet-accent);
  opacity: 0;
  transform: translateY(1px);
  transition: opacity 180ms cubic-bezier(0.2, 0, 0, 1), transform 180ms cubic-bezier(0.2, 0, 0, 1);
  pointer-events: none;
  white-space: nowrap;
}
#ag-gemini-pet-settings-sec .gps-saved.show {
  opacity: 0.95;
  transform: translateY(0);
}
#ag-gemini-pet-settings-sec .gps-drawer {
  display: grid;
  grid-template-rows: 1fr;
  opacity: 1;
  transition: grid-template-rows 200ms cubic-bezier(0.2, 0, 0, 1), opacity 160ms cubic-bezier(0.2, 0, 0, 1);
}
#ag-gemini-pet-settings-sec .gps-drawer-inner {
  min-height: 0;
  overflow: hidden;
}
#ag-gemini-pet-settings-sec .gps-shell.is-collapsed .gps-drawer {
  grid-template-rows: 0fr;
  opacity: 0;
  pointer-events: none;
}
#ag-gemini-pet-settings-sec .gps-tabs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 3px;
  margin: 10px 14px 4px;
  padding: 3px;
  border-radius: 999px;
  border: none;
  background: var(--gps-track-bg);
}
#ag-gemini-pet-settings-sec .gps-tab {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 28px;
  border-radius: 999px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--gps-ink-3);
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 150ms cubic-bezier(0.2, 0, 0, 1), color 150ms cubic-bezier(0.2, 0, 0, 1);
}
#ag-gemini-pet-settings-sec .gps-tab:hover {
  color: var(--gps-ink);
  background: var(--gps-pill-bg);
}
#ag-gemini-pet-settings-sec .gps-tab.active {
  background: var(--gps-tab-active-bg);
  color: var(--gps-tab-active-fg);
  border-color: var(--gps-tab-active-border);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.16);
  font-weight: 600;
}
#ag-gemini-pet-settings-sec .gps-tab-badge {
  font-size: 10px;
  font-weight: 500;
  line-height: 1.25;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--gps-pill-bg);
  color: var(--gps-ink-2);
  font-variant-numeric: tabular-nums;
}
#ag-gemini-pet-settings-sec .gps-body {
  height: auto;
  max-height: 460px;
  overflow-y: auto;
  padding: 8px 14px 16px;
  scrollbar-width: thin;
  scrollbar-color: var(--gps-ctrl-border) transparent;
}
#ag-gemini-pet-settings-sec .gps-body::-webkit-scrollbar {
  width: 6px;
}
#ag-gemini-pet-settings-sec .gps-body::-webkit-scrollbar-thumb {
  background: var(--gps-ctrl-border);
  border-radius: 999px;
}
#ag-gemini-pet-settings-sec .gps-body::-webkit-scrollbar-track {
  background: transparent;
}
#ag-gemini-pet-settings-sec .gps-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 40px;
  padding: 7px 0;
  border-top: 1px solid var(--gps-divider);
}
#ag-gemini-pet-settings-sec .gps-body > .gps-row:first-child {
  border-top: none;
  padding-top: 4px;
}
#ag-gemini-pet-settings-sec .gps-row-stack {
  flex-direction: column;
  align-items: stretch;
  gap: 7px;
  padding: 8px 0;
}
#ag-gemini-pet-settings-sec .gps-label-row {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}
#ag-gemini-pet-settings-sec .gps-label {
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.3;
  color: var(--gps-ink);
  white-space: nowrap;
}
#ag-gemini-pet-settings-sec .gps-help {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 15px;
  height: 15px;
  border-radius: 999px;
  border: 1px solid var(--gps-ctrl-border);
  font-size: 9.5px;
  font-weight: 600;
  line-height: 1;
  color: var(--gps-ink-3);
  cursor: help;
  flex-shrink: 0;
  transition: color 140ms cubic-bezier(0.2, 0, 0, 1), border-color 140ms cubic-bezier(0.2, 0, 0, 1);
}
#ag-gemini-pet-settings-sec .gps-help:hover {
  color: var(--pet-accent);
  border-color: var(--pet-accent);
}
#ag-gemini-pet-settings-sec .gps-skin-row {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
  width: 100%;
}
#ag-gemini-pet-settings-sec .gps-skin-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 34px;
  padding: 0 10px;
  border-radius: 12px;
  border: 1px solid transparent;
  background: var(--gps-ctrl-bg);
  color: var(--gps-ink-2);
  cursor: pointer;
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: border-color 150ms cubic-bezier(0.2, 0, 0, 1), background-color 150ms cubic-bezier(0.2, 0, 0, 1), color 150ms cubic-bezier(0.2, 0, 0, 1);
}
#ag-gemini-pet-settings-sec .gps-skin-pill:hover {
  background: var(--gps-ctrl-hover);
  color: var(--gps-ink);
}
#ag-gemini-pet-settings-sec .gps-skin-pill.active {
  border-color: var(--pet-accent-ring, var(--pet-accent));
  background: var(--pet-accent-soft);
  color: var(--pet-accent);
  font-weight: 600;
}
#ag-gemini-pet-settings-sec .gps-skin-swatch {
  width: 9px;
  height: 9px;
  border-radius: 999px;
  flex-shrink: 0;
  box-shadow: 0 0 0 2px var(--gps-swatch-ring);
}
#ag-gemini-pet-settings-sec .gps-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
  width: 100%;
}
#ag-gemini-pet-settings-sec .gps-grid-2x2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
  width: 100%;
}
#ag-gemini-pet-settings-sec .gps-cap-toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 36px;
  padding: 0 11px;
  border-radius: 12px;
  border: none;
  background: var(--gps-ctrl-bg);
  color: var(--gps-ink-2);
  font-size: 12px;
  font-weight: 500;
  min-width: 0;
}
#ag-gemini-pet-settings-sec .gps-cap-toggle > span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
#ag-gemini-pet-settings-sec .gps-seg {
  display: inline-flex;
  flex-wrap: nowrap;
  gap: 2px;
  padding: 3px;
  border-radius: 999px;
  border: none;
  background: var(--gps-track-bg);
  flex-shrink: 0;
}
#ag-gemini-pet-settings-sec .gps-btn {
  border: 1px solid transparent;
  background: transparent;
  color: var(--gps-ink-3);
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 500;
  padding: 3px 10px;
  border-radius: 999px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 140ms cubic-bezier(0.2, 0, 0, 1), color 140ms cubic-bezier(0.2, 0, 0, 1);
}
#ag-gemini-pet-settings-sec .gps-btn:hover {
  color: var(--gps-ink);
  background: var(--gps-pill-bg);
}
#ag-gemini-pet-settings-sec .gps-btn.active {
  background: var(--pet-accent-soft);
  border-color: transparent;
  color: var(--pet-accent);
  font-weight: 600;
}
#ag-gemini-pet-settings-sec .gps-tone-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  width: 100%;
}
#ag-gemini-pet-settings-sec .gps-pill-btn {
  border: 1px solid transparent;
  background: var(--gps-ctrl-bg);
  color: var(--gps-ink-2);
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 500;
  padding: 5px 12px;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 140ms cubic-bezier(0.2, 0, 0, 1), color 140ms cubic-bezier(0.2, 0, 0, 1), border-color 140ms cubic-bezier(0.2, 0, 0, 1);
}
#ag-gemini-pet-settings-sec .gps-pill-btn:hover {
  color: var(--gps-ink);
  background: var(--gps-ctrl-hover);
}
#ag-gemini-pet-settings-sec .gps-pill-btn.active {
  background: var(--pet-accent-soft);
  border-color: transparent;
  color: var(--pet-accent);
  font-weight: 600;
}
#ag-gemini-pet-settings-sec .gps-ghost-btn {
  border: 1px solid var(--gps-ctrl-border);
  background: var(--gps-ctrl-bg);
  color: var(--gps-ink);
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 500;
  height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 140ms cubic-bezier(0.2, 0, 0, 1), background-color 140ms cubic-bezier(0.2, 0, 0, 1), color 140ms cubic-bezier(0.2, 0, 0, 1);
}
#ag-gemini-pet-settings-sec .gps-ghost-btn:hover {
  border-color: var(--pet-accent-ring, var(--pet-accent));
  background: var(--pet-accent-soft);
}
#ag-gemini-pet-settings-sec .gps-ghost-btn.is-primary {
  border-color: transparent;
  background: var(--pet-accent-soft);
  color: var(--pet-accent);
  font-weight: 600;
}
#ag-gemini-pet-settings-sec .gps-ghost-btn.gps-danger {
  border-color: transparent;
  background: var(--gps-danger-bg);
  color: var(--gps-danger-fg);
}
#ag-gemini-pet-settings-sec .gps-ghost-btn.gps-danger:hover {
  background: var(--gps-danger-bg-hover);
}
#ag-gemini-pet-settings-sec .gps-toggle {
  position: relative;
  width: 36px;
  height: 20px;
  border-radius: 999px;
  border: none;
  padding: 0;
  background: var(--gps-toggle-off);
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 160ms cubic-bezier(0.2, 0, 0, 1);
}
#ag-gemini-pet-settings-sec .gps-toggle::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 999px;
  background: #ffffff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.24);
  transition: transform 160ms cubic-bezier(0.2, 0, 0, 1);
}
#ag-gemini-pet-settings-sec .gps-toggle[aria-checked="true"] {
  background: var(--pet-accent);
}
#ag-gemini-pet-settings-sec .gps-toggle[aria-checked="true"]::after {
  transform: translateX(16px);
}
#ag-gemini-pet-settings-sec .gps-toggle-pair {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}
#ag-gemini-pet-settings-sec .gps-toggle-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--gps-ink-2);
}
#ag-gemini-pet-settings-sec .gps-num,
#ag-gemini-pet-settings-sec .gps-input,
#ag-gemini-pet-settings-sec .gps-textarea {
  background: var(--gps-track-bg);
  color: var(--gps-ink);
  border: 1px solid var(--gps-ctrl-border);
  border-radius: 10px;
  font-size: 12px;
  font-family: inherit;
  outline: none;
  box-shadow: none;
  transition: border-color 150ms cubic-bezier(0.2, 0, 0, 1), background-color 150ms cubic-bezier(0.2, 0, 0, 1);
}
#ag-gemini-pet-settings-sec .gps-num,
#ag-gemini-pet-settings-sec .gps-input {
  height: 30px;
  padding: 0 10px;
}
#ag-gemini-pet-settings-sec .gps-num {
  width: 56px;
  padding: 0 4px;
  text-align: center;
}
#ag-gemini-pet-settings-sec .gps-num:focus,
#ag-gemini-pet-settings-sec .gps-input:focus,
#ag-gemini-pet-settings-sec .gps-textarea:focus {
  border-color: var(--pet-accent);
  box-shadow: none;
  outline: none;
}
#ag-gemini-pet-settings-sec .gps-unit {
  font-size: 11px;
  color: var(--gps-ink-3);
  white-space: nowrap;
}
#ag-gemini-pet-settings-sec .gps-textarea {
  width: 100%;
  min-height: 56px;
  padding: 8px 10px;
  resize: vertical;
  line-height: 1.45;
}
#ag-gemini-pet-settings-sec .gps-inline {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
}
#ag-gemini-pet-settings-sec .gps-dual {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 8px;
  width: 100%;
}
#ag-gemini-pet-settings-sec .gps-dual-cell {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 11px;
  border-radius: 12px;
  background: var(--gps-ctrl-bg);
  border: none;
}
#ag-gemini-pet-settings-sec .gps-fold {
  width: 100%;
  border-radius: 14px;
  border: none;
  background: var(--gps-ctrl-bg);
  padding: 8px 12px;
}
#ag-gemini-pet-settings-sec .gps-fold > summary {
  list-style: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  user-select: none;
}
#ag-gemini-pet-settings-sec .gps-fold > summary::-webkit-details-marker {
  display: none;
}
#ag-gemini-pet-settings-sec .gps-fold-meta {
  font-size: 11px;
  color: var(--gps-ink-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
#ag-gemini-pet-settings-sec .gps-fold-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--gps-divider);
}
#ag-gemini-pet-settings-sec .gps-subrow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 32px;
  padding: 4px 0;
  border-top: 1px solid var(--gps-divider);
}
#ag-gemini-pet-settings-sec .gps-subrow:first-child {
  border-top: none;
}
#ag-gemini-pet-settings-sec .gps-empty-note {
  font-size: 11.5px;
  color: var(--gps-ink-3);
}
#ag-gemini-pet-settings-sec .gps-facts {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 2px;
}
#ag-gemini-pet-settings-sec .gps-fact-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--pet-accent-soft);
  color: var(--gps-ink);
  border: none;
}
#ag-gemini-pet-settings-sec .gps-fact-del {
  border: none;
  background: transparent;
  color: var(--gps-ink-3);
  cursor: pointer;
  font-size: 12px;
  padding: 0 2px;
  line-height: 1;
}
#ag-gemini-pet-settings-sec .gps-fact-del:hover {
  color: var(--gps-danger-fg);
}
#ag-gemini-pet-settings-sec .gps-tab:focus-visible,
#ag-gemini-pet-settings-sec .gps-chevron-btn:focus-visible,
#ag-gemini-pet-settings-sec .gps-close:focus-visible,
#ag-gemini-pet-settings-sec .gps-skin-pill:focus-visible,
#ag-gemini-pet-settings-sec .gps-pill-btn:focus-visible,
#ag-gemini-pet-settings-sec .gps-btn:focus-visible,
#ag-gemini-pet-settings-sec .gps-ghost-btn:focus-visible,
#ag-gemini-pet-settings-sec .gps-toggle:focus-visible,
#ag-gemini-pet-settings-sec .gps-fact-del:focus-visible,
#ag-gemini-pet-settings-sec .gps-fold > summary:focus-visible {
  outline: 2px solid var(--pet-accent);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  #ag-gemini-pet-settings-sec,
  #ag-gemini-pet-settings-sec * {
    transition-duration: 0.01ms !important;
  }
}
@media (forced-colors: active) {
  #ag-gemini-pet-settings-sec .gps-shell,
  #ag-gemini-pet-settings-sec .gps-tabs,
  #ag-gemini-pet-settings-sec .gps-toggle {
    border: 1px solid CanvasText;
  }
}
@container (max-width: 480px) {
  #ag-gemini-pet-settings-sec .gps-skin-tag {
    display: none;
  }
  #ag-gemini-pet-settings-sec .gps-skin-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  #ag-gemini-pet-settings-sec .gps-grid-3 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  #ag-gemini-pet-settings-sec .gps-dual,
  #ag-gemini-pet-settings-sec .gps-grid-2x2 {
    grid-template-columns: 1fr;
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
  width: 312px;
  box-sizing: border-box;
  background: rgba(27, 28, 31, 0.96);
  backdrop-filter: blur(18px) saturate(135%);
  -webkit-backdrop-filter: blur(18px) saturate(135%);
  color: #e3e3e3;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  padding: 13px 14px 13px;
  margin-bottom: 6px;
  box-shadow: 0 8px 24px -6px rgba(0, 0, 0, 0.48), 0 2px 6px rgba(0, 0, 0, 0.24);
  pointer-events: auto;
  font-family: "Google Sans Text", "Segoe UI Variable", "PingFang SC", "Microsoft YaHei UI", system-ui, sans-serif;
  z-index: 4;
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
#ag-gemini-pet-dock .gp-chat-actions {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
}
#ag-gemini-pet-dock .gp-chat-icon-btn {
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
  line-height: 1;
  opacity: 0.48;
  cursor: pointer;
  flex-shrink: 0;
  transition: opacity 0.15s ease, background 0.15s ease, color 0.15s ease;
}
#ag-gemini-pet-dock .gp-chat-icon-btn:hover {
  opacity: 0.96;
  background: rgba(255, 255, 255, 0.09);
}
#ag-gemini-pet-dock .gp-chat-pin.is-pinned {
  opacity: 1;
  color: var(--pet-accent);
  background: var(--pet-accent-soft);
}
#ag-gemini-pet-dock .gp-chat-thread {
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 184px;
  overflow-y: auto;
  margin: 9px 0 10px;
  padding-right: 2px;
  user-select: text;
}
#ag-gemini-pet-dock .gp-chat-msg {
  font-size: 12.5px;
  line-height: 1.5;
  white-space: pre-wrap;
  word-break: break-word;
  overflow-wrap: anywhere;
}
#ag-gemini-pet-dock .gp-chat-msg.is-user {
  align-self: flex-end;
  max-width: 84%;
  padding: 6px 11px;
  border-radius: 14px 14px 4px 14px;
  background: var(--pet-accent-soft);
  border: 1px solid transparent;
  color: #e3e3e3;
  font-size: 12px;
}
#ag-gemini-pet-dock .gp-chat-msg.is-model {
  align-self: flex-start;
  max-width: 94%;
  padding: 6px 11px;
  border-radius: 14px 14px 14px 4px;
  background: #24262b;
  color: #e3e3e3;
}
#ag-gemini-pet-dock .gp-chat-msg.is-seed {
  align-self: flex-start;
  max-width: 94%;
  padding: 7px 11px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  background: rgba(255, 255, 255, 0.055);
  color: #c4c7c5;
  font-size: 12px;
}
#ag-gemini-pet-dock .gp-chat-chips {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: nowrap;
  margin: 9px 0 9px;
}
#ag-gemini-pet-dock .gp-chat-chip {
  flex: 1 1 0;
  min-width: 0;
  height: 26px;
  padding: 0 8px;
  border-radius: 999px;
  border: 1px solid transparent;
  background: #24262b;
  color: #c4c7c5;
  font-size: 11.5px;
  font-weight: 500;
  font-family: inherit;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
  transition: background-color 140ms cubic-bezier(0.2, 0, 0, 1), border-color 140ms cubic-bezier(0.2, 0, 0, 1), color 140ms cubic-bezier(0.2, 0, 0, 1);
}
#ag-gemini-pet-dock .gp-chat-chip:hover {
  background: rgba(255, 255, 255, 0.11);
  color: #e3e3e3;
}
#ag-gemini-pet-dock .gp-chat-chip.is-ctx {
  flex: 1.35 1 0;
  background: var(--pet-accent-soft);
  border-color: transparent;
  color: var(--pet-accent);
}
#ag-gemini-pet-dock .gp-chat-input-wrap {
  position: relative;
}
#ag-gemini-pet-dock .gp-slash-menu {
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(100% + 6px);
  max-height: 176px;
  overflow-y: auto;
  padding: 5px;
  border-radius: 16px;
  background: rgba(27, 28, 31, 0.98);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 8px 24px -6px rgba(0, 0, 0, 0.52);
  z-index: 6;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
#ag-gemini-pet-dock .gp-slash-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  box-sizing: border-box;
  padding: 5px 8px;
  border-radius: 7px;
  border: none;
  background: transparent;
  color: #EEF0F8;
  font-size: 12px;
  font-family: inherit;
  text-align: left;
  cursor: pointer;
  transition: background 0.12s ease;
}
#ag-gemini-pet-dock .gp-slash-item.is-active,
#ag-gemini-pet-dock .gp-slash-item:hover {
  background: var(--pet-accent-soft);
}
#ag-gemini-pet-dock .gp-slash-cmd {
  font-family: ui-monospace, "Cascadia Code", Consolas, monospace;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--pet-accent);
  flex-shrink: 0;
}
#ag-gemini-pet-dock .gp-slash-desc {
  font-size: 11px;
  color: rgba(226, 232, 248, 0.58);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
#ag-gemini-pet-dock .gp-chat-form {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 38px;
  padding: 0 5px 0 14px;
  box-sizing: border-box;
  border-radius: 999px;
  background: #131314;
  border: 1px solid rgba(255, 255, 255, 0.10);
  transition: border-color 150ms cubic-bezier(0.2, 0, 0, 1);
}
#ag-gemini-pet-dock .gp-chat-form:focus-within {
  border-color: var(--pet-accent-ring);
  box-shadow: none;
}
#ag-gemini-pet-dock .gp-chat-input {
  flex: 1;
  min-width: 0;
  height: 100%;
  background: transparent;
  color: #e3e3e3;
  border: none;
  padding: 0;
  font-size: 12.5px;
  font-family: inherit;
  outline: none;
  box-shadow: none;
}
#ag-gemini-pet-dock .gp-chat-input:focus {
  outline: none;
  box-shadow: none;
}
#ag-gemini-pet-dock .gp-chat-input::placeholder {
  color: #9aa0a6;
}
#ag-gemini-pet-dock .gp-chat-send {
  width: 28px;
  height: 28px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border: none;
  background: rgba(255, 255, 255, 0.08);
  color: #9aa0a6;
  border-radius: 999px;
  padding: 0;
  cursor: pointer;
  transition: background-color 150ms cubic-bezier(0.2, 0, 0, 1), color 150ms cubic-bezier(0.2, 0, 0, 1), transform 140ms cubic-bezier(0.2, 0, 0, 1), opacity 140ms cubic-bezier(0.2, 0, 0, 1);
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
#ag-gemini-pet-dock .gp-chat-fab {
  position: absolute;
  right: 84px;
  bottom: 10px;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 11px;
  border-radius: 999px;
  background: rgba(27, 28, 31, 0.96);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: #e3e3e3;
  font-size: 11.5px;
  font-weight: 500;
  font-family: "Google Sans Text", "Segoe UI Variable", "PingFang SC", "Microsoft YaHei UI", system-ui, sans-serif;
  white-space: nowrap;
  cursor: pointer;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.32);
  pointer-events: none;
  opacity: 0;
  transform: translateY(2px);
  transition: opacity 150ms cubic-bezier(0.2, 0, 0, 1), transform 150ms cubic-bezier(0.2, 0, 0, 1), border-color 150ms cubic-bezier(0.2, 0, 0, 1), color 150ms cubic-bezier(0.2, 0, 0, 1);
}
#ag-gemini-pet-dock:hover .gp-chat-fab:not(.is-always) {
  opacity: 0.94;
  pointer-events: auto;
  transform: translateY(0);
}
#ag-gemini-pet-dock .gp-chat-fab.is-always {
  opacity: 0.88;
  pointer-events: auto;
  transform: translateY(0);
}
#ag-gemini-pet-dock .gp-chat-fab:hover {
  opacity: 1;
  border-color: var(--pet-accent-ring, rgba(143, 162, 255, 0.45));
  color: #FFFFFF;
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
  background: rgba(27, 28, 31, 0.96);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  color: #e3e3e3;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 10px 12px;
  box-shadow: 0 8px 24px -6px rgba(0, 0, 0, 0.48), 0 2px 6px rgba(0, 0, 0, 0.24);
  cursor: pointer;
  transition: border-color 140ms cubic-bezier(0.2, 0, 0, 1), background-color 140ms cubic-bezier(0.2, 0, 0, 1);
}
#ag-gemini-pet-dock .gp-card:hover {
  border-color: rgba(255, 255, 255, 0.16);
  background: rgba(32, 33, 37, 0.98);
}
#ag-gemini-pet-dock .gp-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 10.5px;
  margin-bottom: 4px;
}
#ag-gemini-pet-dock .gp-card-proj {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  font-weight: 600;
  color: #e3e3e3;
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
  color: #9aa0a6;
}
#ag-gemini-pet-dock .gp-card-kind {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 10px;
  font-weight: 600;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(253, 214, 99, 0.14);
  color: #fdd663;
  border: 1px solid transparent;
}
#ag-gemini-pet-dock .gp-card-kind svg {
  width: 10px;
  height: 10px;
  flex-shrink: 0;
}
#ag-gemini-pet-dock .gp-card-kind.plan {
  background: rgba(143, 162, 255, 0.16);
  color: #e3e3e3;
  border-color: transparent;
}
#ag-gemini-pet-dock .gp-card-kind.done {
  background: rgba(129, 201, 149, 0.16);
  color: #81c995;
  border-color: transparent;
}
#ag-gemini-pet-dock .gp-card-kind.risk {
  background: rgba(242, 139, 130, 0.16);
  color: #f28b82;
  border-color: transparent;
}
#ag-gemini-pet-dock .gp-card.gp-risk-high {
  border-color: rgba(242, 139, 130, 0.36);
}
#ag-gemini-pet-dock .gp-card-del {
  border: none;
  background: transparent;
  color: #9aa0a6;
  cursor: pointer;
  font-size: 13px;
  padding: 0 2px;
  line-height: 1;
  transition: color 140ms cubic-bezier(0.2, 0, 0, 1);
}
#ag-gemini-pet-dock .gp-card-del:hover { color: #e3e3e3; }
#ag-gemini-pet-dock .gp-card-sum {
  font-size: 11.5px;
  line-height: 1.42;
  color: #c4c7c5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  white-space: normal;
  word-break: break-word;
}
#ag-gemini-pet-dock .gp-card-acts { display: flex; gap: 6px; margin-top: 8px; }
#ag-gemini-pet-dock .gp-card-act {
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  padding: 4px 12px;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.07);
  color: #e3e3e3;
  border: 1px solid transparent;
  transition: background-color 140ms cubic-bezier(0.2, 0, 0, 1), border-color 140ms cubic-bezier(0.2, 0, 0, 1), color 140ms cubic-bezier(0.2, 0, 0, 1), opacity 140ms cubic-bezier(0.2, 0, 0, 1);
}
#ag-gemini-pet-dock .gp-card-act:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.13);
}
#ag-gemini-pet-dock .gp-card-act:disabled { opacity: 0.5; cursor: default; }
#ag-gemini-pet-dock .gp-card-act.allow {
  background: rgba(129, 201, 149, 0.16);
  color: #81c995;
  border-color: transparent;
}
#ag-gemini-pet-dock .gp-card-act.allow:hover:not(:disabled) {
  background: rgba(129, 201, 149, 0.25);
}
#ag-gemini-pet-dock .gp-card-act.allow.is-cooling {
  opacity: 0.55;
  cursor: wait;
}
#ag-gemini-pet-dock .gp-card-act.allow.is-armed {
  background: rgba(253, 214, 99, 0.18);
  color: #fdd663;
  border-color: rgba(253, 214, 99, 0.36);
}
#ag-gemini-pet-dock .gp-card-act.reject {
  background: rgba(242, 139, 130, 0.16);
  color: #f28b82;
  border-color: transparent;
}
#ag-gemini-pet-dock .gp-card-act.reject:hover:not(:disabled) {
  background: rgba(242, 139, 130, 0.25);
}
#ag-gemini-pet-dock .gp-stack-more {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 10.5px;
  color: #c4c7c5;
  background: rgba(27, 28, 31, 0.96);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 999px;
  padding: 4px 12px;
}
#ag-gemini-pet-dock .gp-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 7px;
  padding-top: 6px;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
}
#ag-gemini-pet-dock .gp-chip {
  pointer-events: auto;
  border: 1px solid transparent;
  background: #24262b;
  color: #e3e3e3;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 500;
  padding: 4px 10px;
  cursor: pointer;
  transition: background-color 140ms cubic-bezier(0.2, 0, 0, 1), border-color 140ms cubic-bezier(0.2, 0, 0, 1), color 140ms cubic-bezier(0.2, 0, 0, 1), transform 140ms cubic-bezier(0.2, 0, 0, 1);
}
#ag-gemini-pet-dock .gp-chip:hover {
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(255, 255, 255, 0.14);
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
  color: #e3e3e3;
  background: rgba(27, 28, 31, 0.96);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 999px;
  padding: 2px 7px;
  pointer-events: none;
  z-index: 8;
}
@media (forced-colors: active) {
  #ag-gemini-pet-dock .gp-toast,
  #ag-gemini-pet-dock .gp-chat-pop,
  #ag-gemini-pet-dock .gp-card,
  #ag-gemini-pet-dock .gp-chat-fab {
    border: 1px solid CanvasText;
  }
}
@media (prefers-reduced-motion: reduce) {
  #ag-gemini-pet-dock,
  #ag-gemini-pet-dock * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
${SENTINEL_BADGE_CSS}
${METER_PANEL_CSS}
`;
