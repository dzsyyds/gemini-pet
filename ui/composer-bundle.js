(()=>{function q(t){return String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ha(t){return String(t||"").replace(/\s*✦+/g,"").trim()}var va={idle:"\u5F85\u673A\u6478\u9C7C",bored:"\u65E0\u804A\u6643\u60A0",sleeping:"\u6253\u76F9\u4F11\u7720",thinking:"\u601D\u8003\u89C4\u5212",reading:"\u9605\u8BFB\u8D44\u6599",writing:"\u7F16\u5199\u4EE3\u7801",terminal:"\u8FD0\u884C\u7EC8\u7AEF",searching:"\u8054\u7F51\u68C0\u7D22",browser:"\u64CD\u63A7\u7F51\u9875",delegating:"\u6307\u6325\u5B50\u4EE3\u7406",celebrating:"\u5E86\u795D\u80DC\u5229",praising:"\u6478\u5934\u5938\u5938",praised:"\u88AB\u6478\u5934\u4E2D",waiting:"\u7B49\u4F60\u56DE\u5E94",waiting_approval:"\u7B49\u5F85\u5BA1\u6279",error:"\u9047\u5230\u5F02\u5E38",loaf:"\u8DB4\u7740\u5C0F\u61A9",floating:"\u53CD\u91CD\u529B\u6D6E\u7A7A",drink:"\u559D\u6C34\u5145\u80FD",stretch:"\u4F38\u61D2\u8170\u4E2D",tired:"\u7535\u91CF\u544A\u6025",happy:"\u5F00\u5FC3\u96C0\u8DC3",proud:"\u5F97\u610F\u6D0B\u6D0B",puffed:"\u9F13\u8138\u50B2\u5A07",coaxed:"\u987A\u6BDB\u54C4\u597D",yawn:"\u72AF\u56F0\u6253\u54C8\u6B20",surprised:"\u5413\u4E86\u4E00\u8DF3",dizzy:"\u6655\u5934\u8F6C\u5411",redhot:"\u70B8\u6BDB\u7EA2\u6E29",forgiven:"\u52C9\u5F3A\u539F\u8C05",sulk:"\u59D4\u5C48\u6487\u5634",listening:"\u8BA4\u771F\u8046\u542C",vision:"\u770B\u5C4F\u5E55\u4E2D",pomodoro:"\u559D\u8336\u4F11\u606F"},aa={idle:"idle.webp",bored:"hum.webp",sleeping:"sleeping.webp",thinking:"thinking.webp",reading:"reading.webp",writing:"typing-bongo.webp",terminal:"running.webp",searching:"searching.webp",browser:"searching.webp",delegating:"delegating.webp",celebrating:"celebrate-confetti.webp",praising:"happy.webp",waiting:"asking.webp",waiting_approval:"approval-wave.webp",error:"oops.webp",loaf:"loaf.webp",floating:"float.webp",tired:"tired.webp",drink:"drink.webp",stretch:"stretch.webp",yawn:"yawn.webp",puffed:"puffed.webp",coaxed:"coaxed.webp",proud:"proud.webp",happy:"happy.webp",listening:"listening.webp",surprised:"surprised.webp",dizzy:"dizzy.webp",redhot:"redhot.webp",forgiven:"forgiven.webp",sulk:"sulk.webp",vision:"vision-peek.webp",pomodoro:"pomodoro-tea.webp",pat:"pat.webp",compact:"compact.webp",dangle1:"dangle-1.webp",dangle2:"dangle-2.webp"},ya={idle:"chibi/f0.webp",celebrating:"chibi/f1.webp",praised:"chibi/f16.webp",sleeping:"chibi/f2.webp",terminal:"chibi/f4.webp",reading:"chibi/f7.webp",thinking:"chibi/f8.webp",writing:"chibi/f10.webp",delegating:"chibi/f11.webp",searching:"chibi/f13.webp",browser:"chibi/f13.webp",waiting:"chibi/f0.webp",error:"chibi/f15.webp",loaf:"chibi/f19.webp"};var xa=`
.gp-sentinel-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:6px;pointer-events:none;}
.gp-sentinel-sweat{display:inline-flex;align-items:center;gap:3px;padding:2px 7px;border-radius:999px;font-size:11px;font-weight:700;background:rgba(56,189,248,.18);color:#bae6fd;border:1px solid rgba(56,189,248,.35);pointer-events:none;}
.gp-sentinel-pill{display:inline-flex;align-items:center;gap:6px;padding:4px 8px;border-radius:10px;font-size:11px;line-height:1.35;background:rgba(24,24,32,.92);color:#f8fafc;border:1px solid rgba(255,255,255,.16);pointer-events:auto;box-shadow:0 4px 12px rgba(0,0,0,.25);}
.gp-sentinel-pill.alert{border-color:rgba(248,113,113,.55);background:rgba(69,10,10,.92);color:#fecaca;}
.gp-sentinel-pill.amnesia{border-color:rgba(251,191,36,.5);background:rgba(69,26,3,.92);color:#fde68a;}
.gp-sentinel-btn{border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.1);color:inherit;border-radius:6px;padding:2px 6px;font-size:10px;font-weight:600;cursor:pointer;}
.gp-sentinel-btn:hover{background:rgba(255,255,255,.2);}
.gp-debrief-card{background:rgba(22,22,30,.94);color:#f8fafc;border:1px solid rgba(143,162,255,.42);border-radius:12px;padding:8px 10px;font-size:12px;line-height:1.4;box-shadow:0 6px 18px rgba(0,0,0,.28);pointer-events:auto;max-width:290px;}
.gp-debrief-card[data-sev="alert"]{border-color:rgba(248,113,113,.65);}
.gp-debrief-card[data-sev="warn"]{border-color:rgba(251,191,36,.6);}
.gp-debrief-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px;font-size:11px;font-weight:700;opacity:.9;}
.gp-debrief-actions{display:flex;align-items:center;gap:5px;margin-top:6px;}
.gp-debrief-tl{margin:6px 0 0;padding:6px 0 0 14px;border-top:1px solid rgba(255,255,255,.12);font-size:11px;opacity:.88;max-height:120px;overflow-y:auto;}
.gp-debrief-tl li{margin-bottom:2px;}
`;function It(t){let p=t||{},r=p.sentinel?.loop||{},a=p.sentinel?.context||{},o=p.duty||{},b=(p.settings||{}).compactNotify!==!1,d=a.state==="HEAVY"||a.state==="FATIGUED",w=b&&a.state==="AMNESIA_WINDOW",T=Array.isArray(a.anchors)?a.anchors.slice(0,3):[],M=r.state==="ALERT",u=o.state==="DEBRIEF_READY"&&!!o.say,y=Array.isArray(o.timeline)?o.timeline.slice(0,8):[];return{showSweat:d,showAmnesia:w,anchors:T,showLoopAlert:M,loopDiagnosis:String(r.diagnosis||r.say||"\u68C0\u6D4B\u5230\u91CD\u590D\u62A5\u9519\u6253\u8F6C"),loopTarget:String(r.target||""),showDebrief:u,debriefSay:String(o.say||""),debriefSeverity:String(o.severity||"info"),timeline:y,digest:[d?1:0,w?1:0,T.join(","),M?r.digest||"1":"0",u?o.digest||o.say:"0"].join("|")}}function wa({surface:t="desktop",state:p}={}){let r=It(p);if(!r.showSweat&&!r.showAmnesia&&!r.showLoopAlert)return"";let a=['<div class="gp-sentinel-row" data-surface="'+q(t)+'">'];if(r.showSweat&&a.push('<span class="gp-sentinel-sweat" aria-hidden="true">\u{1F4A7} \u4E0A\u4E0B\u6587\u504F\u91CD</span>'),r.showAmnesia){let o=r.anchors.map(v=>'<button type="button" class="gp-sentinel-btn" data-gp-anchor-copy="'+q(v)+'" title="\u590D\u5236\u951A\u70B9">'+q(v)+"</button>").join("");a.push('<div class="gp-sentinel-pill amnesia" data-gp-sentinel="amnesia"><span>\u{1F516} \u521A\u538B\u7F29\u8FC7</span>'+o+"</div>")}return r.showLoopAlert&&a.push('<div class="gp-sentinel-pill alert" data-gp-sentinel="loop"><span>\u{1F501} '+q(r.loopDiagnosis.slice(0,32))+'</span><button type="button" class="gp-sentinel-btn" data-gp-sentinel-copy="'+q(r.loopDiagnosis)+'">\u590D\u5236</button><button type="button" class="gp-sentinel-btn" data-gp-sentinel-snooze="1">\u7A0D\u540E</button></div>'),a.push("</div>"),a.join("")}function ka({surface:t="desktop",state:p,expanded:r=!1}={}){let a=It(p);if(!a.showDebrief)return"";let o=r&&a.timeline.length?'<ul class="gp-debrief-tl">'+a.timeline.map(b=>"<li>"+q(b.text||b.type||"")+"</li>").join("")+"</ul>":"",v=a.timeline.length?'<button type="button" class="gp-sentinel-btn" data-gp-duty-toggle="1">'+(r?"\u6536\u8D77\u6D41\u6C34":"\u5C55\u5F00\u6D41\u6C34("+a.timeline.length+")")+"</button>":"";return'<div class="gp-debrief-card" data-surface="'+q(t)+'" data-sev="'+q(a.debriefSeverity)+'"><div class="gp-debrief-head"><span>\u{1F4CB} \u79BB\u5EA7\u4EA4\u63A5\u73ED</span></div><div>'+q(a.debriefSay)+'</div><div class="gp-debrief-actions">'+v+'<button type="button" class="gp-sentinel-btn" data-gp-duty-ack="1">\u77E5\u9053\u4E86</button></div>'+o+"</div>"}var Nt="ag-gemini-pet-composer-css",Sa=`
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
${xa}
`;var ht="ag-gemini-pet-settings-sec",oi=new Set(["Appearance","\u5916\u89C2","\u5916\u89C0","\u5916\u89B3","General","\u901A\u7528","\u4E00\u822C"]);function Ea(){let t=Array.from(document.querySelectorAll('[data-testid="agent-input-box"] .surface-composer-card')).filter(a=>!a.closest('[data-testid="subagent-tab-conversation"]')),p=t.find(a=>a.offsetWidth>0&&a.offsetHeight>0);if(p||t[0])return p||t[0];let r=Array.from(document.querySelectorAll('[data-testid="agent-input-box"]')).filter(a=>!a.closest('[data-testid="subagent-tab-conversation"]'));return r.find(a=>a.offsetWidth>0&&a.offsetHeight>0)||r[0]||null}function Ta(t){return t?t.closest('[data-testid="agent-input-box"]')||t:null}function Tt(){return!!document.querySelector('[role="dialog"]')}function Pa(){let t=null;for(let a of document.querySelectorAll('[role="dialog"] h2'))if(oi.has((a.textContent||"").trim())&&(t=a.closest("div.p-6")||a.parentElement?.parentElement,t))break;if(!t)return null;let p=Array.from(t.querySelectorAll("div.space-y-2")).filter(a=>!a.id.startsWith("ag-cs-")&&a.id!==ht&&!a.parentElement?.closest("div.space-y-2")),r=p[p.length-1];return{panel:t,mountParent:r?.parentElement||t}}async function Ma(){try{let t=null;return typeof window.agPulseHost?.getMetrics=="function"&&(t=await window.agPulseHost.getMetrics({force:!1}).catch(()=>null)),!t&&typeof window.__agPrismMetricsBridge?.getMetrics=="function"&&(t=await window.__agPrismMetricsBridge.getMetrics({force:!1}).catch(()=>null)),t}catch{return null}}var ri=/^(Allow|Allow Once|Always Allow|Approve|Accept|Accept all|Proceed|Run|Run command|Confirm|允许|仅此次允许|始终允许|同意|批准|继续执行|运行|执行|确定|确认)(\s.*)?$/i,Aa=/^(Always Allow|始终允许)(\s.*)?$/i,pi=/^(Reject|Deny|Decline|Cancel|Skip|拒绝|取消|跳过)(\s.*)?$/i,li=/^Cancel\s*\(Ctrl/i,ci=/^(Proceed|Proceed with plan|Approve plan|Accept plan|批准方案|同意方案|确认执行|继续执行)$/i;function dt(t){return(t?.textContent||t?.getAttribute?.("aria-label")||t?.getAttribute?.("title")||"").replace(/\s+/g," ").trim()}function La(t){if(!t||t.disabled||t.getAttribute?.("aria-disabled")==="true"||t.closest("#ag-gemini-pet-dock")||t.closest('[role="dialog"]')||t.closest(".agy-aux-tab")||t.closest('[data-testid="background-task-row"]'))return!1;let p=t.getBoundingClientRect();return p.width>8&&p.height>8}function Ca(){try{let t=Array.from(document.querySelectorAll('button, [role="button"]')).filter(La),p=t.filter(v=>ri.test(dt(v))),r=t.filter(v=>{let b=dt(v);return pi.test(b)&&!li.test(b)}),a=new Map;for(let v of p){let b=v.parentElement,d=b?.parentElement,w=d&&d!==document.body&&d!==document.documentElement?d:null,T=(b?r.find(u=>b.contains(u)):null)||(w?r.find(u=>w.contains(u)):null);if(!T)continue;let M=a.get(T);(!M||Aa.test(dt(M.allowBtn))&&!Aa.test(dt(v)))&&a.set(T,{allowBtn:v,rejectBtn:T})}let o=Array.from(a.values());if(o.length===1)return{found:!0,unique:!0,allowBtn:o[0].allowBtn,rejectBtn:o[0].rejectBtn,allowLabel:dt(o[0].allowBtn).slice(0,24),rejectLabel:dt(o[0].rejectBtn).slice(0,24)};if(o.length>1)return{found:!0,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}catch{}return{found:!1,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}function _a(){try{let p=Array.from(document.querySelectorAll('button, [role="button"]')).filter(La).filter(r=>ci.test(dt(r)));if(p.length===1)return{found:!0,unique:!0,proceedBtn:p[0],proceedLabel:dt(p[0]).slice(0,24)};if(p.length>1)return{found:!0,unique:!1,proceedBtn:null,proceedLabel:""}}catch{}return{found:!1,unique:!1,proceedBtn:null,proceedLabel:""}}function qa(t,p="approval"){let r=Ca(),a=null,o="not_found";if(r.found&&r.unique?a=t==="reject"?r.rejectBtn:r.allowBtn:r.found&&(o="not_unique"),!a&&p==="plan_review"&&t!=="reject"){let v=_a();v.found&&v.unique?a=v.proceedBtn:v.found&&(o="not_unique")}if(!a)return{clicked:!1,reason:o};if(a.disabled||a.getAttribute?.("aria-disabled")==="true")return{clicked:!1,reason:"disabled"};try{try{a.focus?.({preventScroll:!0})}catch{}return a.click(),{clicked:!0,label:dt(a).slice(0,24)}}catch{return{clicked:!1,reason:"click_error"}}}function ia(){let t=Ca(),p=_a(),r=0;try{let a=document.querySelectorAll('[data-testid*="approval" i], [aria-label*="Waiting" i], [aria-label*="Approval" i]');for(let o of a)!o.closest("#ag-gemini-pet-dock")&&o.offsetWidth>0&&o.offsetHeight>0&&(r+=1)}catch{}return{hasFocus:typeof document.hasFocus=="function"?document.hasFocus():!0,title:document.title||"",visibleApproval:{found:t.found,unique:t.unique,allowLabel:t.allowLabel,rejectLabel:t.rejectLabel},visiblePlan:{found:p.found,unique:p.unique,proceedLabel:p.proceedLabel},sidebarPendingCount:r}}function Da({onHop:t}){let p=document.createElement("div");return p.className="gp-props",p.title="\u50CF\u7D20\u5C0F\u4F19\u4F34 & \u5C0F\u4ED9\u4EBA\u638C\u76C6\u683D \xB7 \u70B9\u4E00\u70B9\u4E00\u8D77\u8E66\u54D2\u55B5",p.innerHTML='<svg class="gp-pix-buddy" viewBox="0 0 18 14" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="11" height="8" fill="#d97757" /><rect x="1" y="6" width="2" height="1" fill="#d97757" /><rect x="2" y="7" width="1" height="1" fill="#d97757" /><rect x="1" y="8" width="2" height="1" fill="#d97757" /><rect x="14" y="7" width="3" height="2" fill="#d97757" /><rect x="6" y="4" width="1" height="3" fill="#18181b" /><rect x="10" y="4" width="1" height="3" fill="#18181b" /><rect x="4" y="10" width="1" height="4" fill="#d97757" /><rect x="6" y="10" width="1" height="4" fill="#d97757" /><rect x="10" y="10" width="1" height="4" fill="#d97757" /><rect x="12" y="10" width="1" height="4" fill="#d97757" /></svg><div class="gp-pix-catwrap"><svg class="gp-pix-cat" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="1" width="1" height="2" fill="#9b7ede" /><rect x="3" y="2" width="1" height="1" fill="#9b7ede" /><rect x="11" y="1" width="1" height="2" fill="#9b7ede" /><rect x="10" y="2" width="1" height="1" fill="#9b7ede" /><rect x="2" y="3" width="10" height="8" fill="#9b7ede" /><rect x="4" y="5" width="1" height="3" fill="#18181b" /><rect x="9" y="5" width="1" height="3" fill="#18181b" /><rect x="12" y="9" width="2" height="1" fill="#8b5cf6" /><rect x="13" y="4" width="1" height="5" fill="#8b5cf6" /><rect x="3" y="11" width="1" height="4" fill="#9b7ede" /><rect x="5" y="11" width="1" height="4" fill="#9b7ede" /><rect x="8" y="11" width="1" height="4" fill="#9b7ede" /><rect x="10" y="11" width="1" height="4" fill="#9b7ede" /></svg><svg class="gp-pix-cactus" viewBox="0 0 10 12" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="2" height="6" fill="#4ade80" /><rect x="5" y="3" width="1" height="5" fill="#86efac" /><rect x="1" y="4" width="1" height="3" fill="#4ade80" /><rect x="2" y="6" width="1" height="1" fill="#4ade80" /><rect x="7" y="5" width="1" height="2" fill="#22c55e" /><rect x="6" y="6" width="1" height="1" fill="#22c55e" /><rect x="1" y="8" width="8" height="1" fill="#a16207" /><rect x="2" y="9" width="6" height="2" fill="#854d0e" /><rect x="3" y="11" width="4" height="1" fill="#713f12" /></svg></div>',p.addEventListener("click",r=>{r.stopPropagation(),p.classList.remove("gp-props-hop"),p.offsetWidth,p.classList.add("gp-props-hop"),setTimeout(()=>p.classList.remove("gp-props-hop"),520),typeof t=="function"&&t()}),p}var Ra=["\u55B5\uFF01\uFF1F\u5E72\u561B\u7A81\u7136\u6233\u6211\u5440\uFF5E","\uFF08\u8033\u6735\u6296\u4E86\u6296\uFF09\u5728\u5F85\u547D\u5462\u55B5\u2726","\u8981\u6478\u5934\u8BF7\u53CC\u51FB\uFF0C\u8981\u6362\u5730\u65B9\u5C31\u62CE\u8D77\u6211\u62D6\u8D70\u55B5\uFF5E","\u266A \u5C3E\u5DF4\u501F\u4F60\u634F\u4E00\u79D2\uFF0C\u4E0D\u8BB8\u62FD\u592A\u7528\u529B\uFF01","\u4E3B\u4EBA\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8BB0\u5F97\u591A\u559D\u6C34\u55B5\u{1F4A7}"];function Ba({dock:t,mainEl:p,mainImgEl:r,shadowEl:a,rigEl:o,rigTailEl:v,rigLegLEl:b,rigLegREl:d,rigBodyEl:w,toastEl:T,toastTxtEl:M,fxEl:u,sprites:y,getState:G,isAlive:O,getCustomRight:S,setCustomRight:F,getCustomLift:N,setCustomLift:V,getManualPose:L,setManualPose:Q,getFlipLeft:D,setFlipLeft:n,setWalkingDir:C,getCurrentAnchor:g,setLastActivityAt:Ne,getLastMainFile:U,setLastMainFile:_,getQuotaInfo:ke,render:ot,setTempReaction:ee,triggerHeadpat:rt,onLandBounce:tt,onSound:Z,onInteraction:ce,onAmbientPoke:pt,isAiActive:gt}){let ye=!1,te=!1,Ge=0,Qe=0,$e=54,ze=0,Te=0,Oe=0,Ce=0,x=0,se=0,oe=0,Se=0,ae=0,X="",Fe=440,xe=0,pe=null,$=null,at=0,fe="";function ie(){let h=G()?.settings?.skin;return h&&h!=="default"?h:"default"}function J(h){if(h==="default")return!!(y["rig-body.webp"]&&y["rig-leg-l.webp"]);let m="skins/"+h+"/";return!!(y[m+"rig-body.webp"]&&y[m+"rig-leg-l.webp"])}function R(h){let m=ie();if(m!=="default"){let de="skins/"+m+"/";return y[de+h]||y[de+"float.webp"]||y[de+"idle.webp"]||y[h]||y["idle.webp"]||""}return y[h]||y["idle.webp"]||""}function Je(h){let m=ie();!h&&m===fe||(fe=m,X="",v.src=R("rig-tail.webp"),b.src=R("rig-leg-l.webp"),d.src=R("rig-leg-r.webp"),w.src=R("rig-body.webp"))}Je(!0);function Pe(h){if(ae>=9)return{key:"redhot",file:"redhot.webp",toast:"\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",fx:"\u{1F4A2}",useRig:!1};if(ae>=5)return{key:"dizzy",file:"dizzy.webp",toast:"\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",fx:"\u{1F4AB}",useRig:!1};if(h-Ce<220)return{key:"surprised",file:"surprised.webp",toast:"\u55B5\uFF01\uFF1F\u7A81\u7136\u88AB\u4E3B\u4EBA\u62CE\u8D77\u6765\u4E86\uFF01",fx:"\u2757",useRig:!1};let m=(h-Ce-220)%1050>560;return{key:m?"rig-squint":"rig-open",file:m?"rig-body-squint.webp":"rig-body.webp",toast:m?"\u545C\u54C7\u54C7\u5FEB\u653E\u624B\u561B\uFF1E\uFE4F\uFF1C\uFF08\u5C0F\u811A\u4E71\u8E6C\u4E2D\uFF09":"\u88AB\u4E3B\u4EBA\u63D0\u6E9C\u8D77\u6765\u5566\u55B5\uFF01\u5FEB\u653E\u6211\u56DE\u53BB\uFF5E\u{1F4A6}",fx:m?"\u{1F4A2}":"\u{1F4A6}",useRig:!0}}function ne(){if(xe=0,!O()||!ye||!te)return;Je(!1),oe+=(Se-oe)*.28,Se*=.85,Math.abs(oe)<.05&&Math.abs(Se)<.05&&(oe=0,Se=0);let h=Date.now(),m=Pe(h),de=ie(),A=J(de),me=m.useRig&&!A?"float.webp":m.file;t.style.transform="translate3d("+Te.toFixed(1)+"px,"+Oe.toFixed(1)+"px,0)",p.style.transform="rotate("+oe.toFixed(1)+"deg) scale(1.04)",m.useRig&&A?(r.style.display!=="none"&&(r.style.display="none"),o.style.display!==""&&(o.style.display=""),r.style.transform=""):(o.style.display!=="none"&&(o.style.display="none"),r.style.display!==""&&(r.style.display=""),r.style.transform=D()?"scaleX(-1)":"");let H=de+":"+m.key;if(H!==X){X=H;let be=R(me);m.useRig&&A&&be?w.src=be:be&&(_(de+":"+me),r.src=be),T.style.display="",T.setAttribute("data-mood",m.key==="redhot"||m.key==="dizzy"?"warn":m.useRig?"praise":"soft"),M.textContent=m.toast,m.fx?(u.style.display="",u.textContent=m.fx):u.style.display="none"}ye&&te&&(xe=requestAnimationFrame(ne))}function Ue(){!xe&&ye&&te&&(xe=requestAnimationFrame(ne))}let He=h=>{h.button===0&&(h.preventDefault(),h.stopPropagation(),pe&&(clearTimeout(pe),pe=null),t.style.transition="",t.style.transform="",ye=!0,te=!1,Ge=h.clientX,Qe=h.clientY,Te=0,Oe=0,x=h.clientX,se=0,oe=0,Se=0,ae=0,$e=S(),ze=N(),Fe=Math.max(20,(g()?.clientWidth||520)-84),Ce=Date.now(),Ne(Ce),C(0))},lt=h=>{if(!ye)return;let m=h.clientX-Ge,de=h.clientY-Qe;if(!te&&Math.hypot(m,de)>5){te=!0,$&&(clearTimeout($),$=null),t.classList.add("gp-no-trans"),X="",p.className="gp-main gp-dragged",a.style.display="none";try{Z?.("BOING")}catch{}try{ce?.("drag")}catch{}}if(!te)return;let A=Math.max(4,Math.min(Fe,$e-m)),me=Math.max(-16,Math.min(260,ze-de));Te=$e-A,Oe=-(me-ze);let H=h.clientX-x;x=h.clientX,Math.abs(H)>7&&Math.abs(se)>7&&H>0!=se>0?ae=Math.min(14,ae+2):Math.abs(H)<2&&(ae=Math.max(0,ae-.15)),Math.abs(H)>2&&(se=H,n(H<-3)),Se=Math.max(-18,Math.min(18,-H*.72)),Ue()},Ye=h=>{if(!ye)return;xe&&(cancelAnimationFrame(xe),xe=0);let m=te||h&&typeof h.clientX=="number"&&Math.hypot(h.clientX-Ge,h.clientY-Qe)>=5,de=Math.max(20,(g()?.clientWidth||520)-84),A=Math.max(4,Math.min(de,$e-Te)),me=Math.max(-16,Math.min(260,ze-Oe));if(ye=!1,te=!1,X="",oe=0,Se=0,!m){t.classList.remove("gp-no-trans"),$&&clearTimeout($),$=setTimeout(()=>{if($=null,typeof gt=="function"&&gt())return;let H=G();if(H?.chatOnline&&H?.settings?.ambientAiEnabled!==!1&&typeof pt=="function"){ee("thinking","\u55EF\uFF1F\u4E3B\u4EBA\u627E\u6211\u5440\u2026",6500,"\u{1F4AD}");try{Z?.("CHIME")}catch{}try{ce?.("poke")}catch{}try{pt("poke")}catch{}return}let be=ke(),Me=at%5;if(at++,Me===0)ee("drink","\u5428\u5428\u5428\uFF5E\u51B0\u5976\u8336\u5145\u80FD\u55B5\u{1F4A7}",3200,"\u{1F4A7}");else if(Me===1)ee("stretch","\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726");else if(Me===2&&(be||H?.main?.turnTokenReport)){let Xe=H?.main?.turnTokenReport?H.main.turnTokenReport+(be?" | "+be.summaryText:""):"\u{1F50B} "+be.summaryText;ee(be?.isLow?"tired":"happy",Xe,4e3,"\u{1F4CA}")}else if(Me===3)ee("puffed","\u54FC\uFF01\u522B\u8001\u6233\u4EBA\u5BB6\u8138\u988A\u561B\u8981\u9F13\u5305\u4E86\u55B5(\uFF61\u2022\u02C7\u2038\u02C7\u2022\uFF61)",2800,"\u{1F4A2}");else{let Xe=Ra[Math.floor(Math.random()*Ra.length)];ee("surprised",Xe,2400,"\u2726")}try{Z?.("CHIME")}catch{}try{ce?.("poke")}catch{}},230);return}if(F(A),V(0),Te=0,Oe=0,ae>=8){try{Z?.("ANGRY")}catch{}try{ce?.("shake_redhot")}catch{}ee("redhot","\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u5FEB\u53CC\u51FB\u6478\u5934\u624D\u6D88\u6C14\u55B5\uFF01\uFF01",6e3,"\u{1F4A2}")}else if(ae>=5){try{Z?.("ANGRY")}catch{}try{ce?.("shake_dizzy")}catch{}ee("dizzy","\u6655\u4E4E\u4E4E\u7684\u2026\u53CC\u51FB\u6478\u5934\u5E2E\u6211\u9192\u9192\u795E\u55B5 >_<",4800,"\u{1F4AB}")}else ot(!0);if(me!==0){let H=Math.round(Math.min(440,Math.max(170,140+Math.abs(me)*1.3)));t.classList.add("gp-no-trans"),t.style.transform="translate3d(0px,"+(-me).toFixed(1)+"px,0)",t.offsetHeight,t.classList.remove("gp-no-trans"),t.style.transition="transform "+H+"ms cubic-bezier(0.32, 0, 0.84, 0.48)",t.style.transform="translate3d(0px,0px,0)",pe&&clearTimeout(pe),pe=setTimeout(()=>{pe=null,t.style.transition="",t.style.transform="",tt(420)},H)}else t.classList.remove("gp-no-trans"),t.style.transform="",tt(380)};return p.addEventListener("mousedown",He),p.addEventListener("contextmenu",h=>{h.preventDefault(),h.stopPropagation();let m=L()==="loaf"?"":"loaf";Q(m),V(0),Ne(Date.now());try{ce?.(m==="loaf"?"loaf":"stand")}catch{}ee(m==="loaf"?"loaf":"happy",m==="loaf"?"\u8DB4\u5728\u8F93\u5165\u6846\u8FB9\u4E0A\u6B47\u4F1A\u513F\u55B5\uFF5E":"\u7AD9\u8D77\u6765\u4F38\u5C55\u4E00\u4E0B\u55B5\u2726",1800,"\u2726")}),p.addEventListener("dblclick",h=>{h.stopPropagation(),$&&(clearTimeout($),$=null),!(ye||te)&&rt()}),window.addEventListener("mousemove",lt),window.addEventListener("mouseup",Ye),window.addEventListener("blur",Ye),{getActiveSkin:ie,resolveSprite:R,syncRigSkin:Je,isDragging:()=>ye,isDragMoved:()=>te,getDragTiltDeg:()=>oe,getShakeScore:()=>ae,setShakeScore:h=>{ae=h},cleanup(){try{xe&&cancelAnimationFrame(xe),xe=0}catch{}try{$&&clearTimeout($)}catch{}try{pe&&clearTimeout(pe)}catch{}try{window.removeEventListener("mousemove",lt)}catch{}try{window.removeEventListener("mouseup",Ye)}catch{}try{window.removeEventListener("blur",Ye)}catch{}}}}var Ia={default:{dark:{accent:"#8FA2FF",soft:"rgba(143, 162, 255, 0.18)",ring:"rgba(143, 162, 255, 0.45)",fg:"#0f172a"},light:{accent:"#4F46E5",soft:"rgba(79, 70, 229, 0.14)",ring:"rgba(79, 70, 229, 0.42)",fg:"#ffffff"}},sakura:{dark:{accent:"#FF9EBB",soft:"rgba(255, 158, 187, 0.20)",ring:"rgba(255, 158, 187, 0.48)",fg:"#1f1020"},light:{accent:"#C81E68",soft:"rgba(200, 30, 104, 0.14)",ring:"rgba(200, 30, 104, 0.42)",fg:"#ffffff"}},cyber:{dark:{accent:"#5EEAD4",soft:"rgba(94, 234, 212, 0.18)",ring:"rgba(94, 234, 212, 0.45)",fg:"#06201e"},light:{accent:"#0F766E",soft:"rgba(15, 118, 110, 0.14)",ring:"rgba(15, 118, 110, 0.42)",fg:"#ffffff"}},moonlight:{dark:{accent:"#E8C987",soft:"rgba(232, 201, 135, 0.20)",ring:"rgba(232, 201, 135, 0.48)",fg:"#1e1608"},light:{accent:"#B45309",soft:"rgba(180, 83, 9, 0.14)",ring:"rgba(180, 83, 9, 0.42)",fg:"#ffffff"}}};function zt(t,p=!1){let r=Ia[t]||Ia.default;return p?r.light:r.dark}function Ot(t,p,r=!1){if(!t)return zt(p,r);let a=zt(p,r);return t.style.setProperty("--pet-accent",a.accent),t.style.setProperty("--pet-accent-soft",a.soft),t.style.setProperty("--pet-accent-ring",a.ring),t.style.setProperty("--pet-accent-fg",a.fg),a}function ve(t){return String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function di(t){try{let p=[t,t?.parentElement,document.body,document.documentElement];for(let r of p){if(!r)continue;let a=getComputedStyle(r).backgroundColor,o=a&&a.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([0-9.]+))?\)/i);if(!o||(o[4]===void 0?1:Number(o[4]))<.2)continue;return .299*Number(o[1])+.587*Number(o[2])+.114*Number(o[3])>145}}catch{}return!1}function Ie(t,p,r){return'<button type="button" class="gps-toggle" role="switch" aria-checked="'+(p?"true":"false")+'" aria-label="'+ve(r)+'" '+t+'="1"></button>'}function Na({getState:t,sendCmd:p,getQuotaThreshold:r,getQuotaInfo:a,reEvaluateQuota:o,getManualPose:v,setManualPose:b,resetPetPosition:d,render:w}){let T="",M=!1,u=!1,y="",G=null,O=new Map;function S(L,Q,D){let n=di(Q);return L.setAttribute("data-gps-theme",n?"light":"dark"),Ot(L,D,n),n}function F(L,Q){y=Q;let D=L.querySelector('[data-gps-saved="'+Q+'"]');D&&D.classList.add("show"),G&&clearTimeout(G),G=setTimeout(()=>{y="";let n=document.getElementById(ht)?.querySelector('[data-gps-saved="'+Q+'"]');n&&n.classList.remove("show")},1200)}function N(L,Q,D){L&&L.addEventListener("click",n=>{if(n.stopPropagation(),L.dataset.armed==="1"){L.dataset.armed="";let g=O.get(L);g&&clearTimeout(g),O.delete(L),L.textContent=Q,D();return}L.dataset.armed="1",L.textContent="\u518D\u70B9\u786E\u8BA4";let C=setTimeout(()=>{L.dataset.armed="",L.textContent=Q,O.delete(L)},2600);O.set(L,C)})}function V(){let L=Pa();if(!L)return!1;let{panel:Q,mountParent:D}=L,n=document.getElementById(ht);if(n&&!Q.contains(n)){try{n.remove()}catch{}n=null}n||(n=document.createElement("div"),n.id=ht,n.className="space-y-2",n.setAttribute("data-ag-no-i18n",""),n.setAttribute("data-ag-owned","1"),n.setAttribute("data-prism-ignore","1"),D.appendChild(n),T="");let C=t(),g=C?.settings||{},Ne=g.skin||"default",U=S(n,Q,Ne),_=document.activeElement;if(_&&n.contains(_)&&/^(INPUT|TEXTAREA|SELECT)$/i.test(_.tagName))return!0;let ke=C?.stats||{},ot=C?.energy||{},ee=C?.memory||{},rt=Array.isArray(ee.facts)?ee.facts:[],tt=C?.affinity||{},Z=g.chatProvider||{},ce=Array.isArray(C?.tonePresets)&&C.tonePresets.length?C.tonePresets:[{id:"catgirl",label:"\u539F\u7248\u732B\u5A18"},{id:"roast_dev",label:"\u6BD2\u820C\u5F00\u53D1\u642D\u5B50"},{id:"gentle_senpai",label:"\u6E29\u67D4\u5B66\u59D0"},{id:"tsundere",label:"\u50B2\u5A07\u732B\u5A18"},{id:"genki",label:"\u5143\u6C14\u5C11\u5973"},{id:"concise",label:"\u7B80\u6D01\u52A9\u624B"}],pt=g.tonePreset||"catgirl",gt=g.customPrompt||"",ye=g.bubbleActivity||"normal",te=g.soundEnabled!==!1,Ge=g.crossSessionAlert!==!1,Qe=g.bgPlanAlert||"approval_and_plan",$e=g.alertSound!==!1,ze=Number(g.approvalRemindSec??120),Te=g.ambientAiEnabled!==!1,Oe=g.ambientCooldown||"normal",Ce=Number(g.ambientDailyCap??80),x=g.sceneAwareness!==!1,se=g.subagentDialogue!==!1,oe=C?.ambientStats||{},Se=Number(oe.todayCalls||0),ae=Z.protocol==="openai"?"openai":"gemini",X=r(),Fe=g.tokenReport!==!1,xe=g.compactNotify!==!1,pe=g.desktopAttach!==!1,$=g.typingSync!==!1,at=Number(g.pomodoroMin??45),fe=g.pixelProps===!0,ie=!!g.staticFocusMode,J=a(),R=g.displayMode||"both",Je=g.praiseMode!==!1,Pe=g.quotaAlert!==!1,ne=Number(C?.totalPendingCount||0),Ue=Array.isArray(C?.availableSkins)&&C.availableSkins.length?C.availableSkins:[{id:"default",name:"\u661F\u5149\u539F\u7248"},{id:"sakura",name:"\u6A31\u82B1\u7C89\u604B"},{id:"cyber",name:"\u8D5B\u535A\u51B0\u84DD"},{id:"moonlight",name:"\u6708\u5149\u94F6\u767D"}],He=JSON.stringify({dm:R,pm:Je,qa:Pe,tr:Fe,cmp:xe,stf:ie,lt:U,at:pe,ts:$,pmo:at,sk:Ne,skins:Ue.map(i=>i.id+":"+i.name),pp:fe,qth:X,qt:J?.summaryText||"",dr:!!g.desktopRunning,mp:v()||"",td:ke.turnsDone||0,wm:ot.workMinutes||0,hp:ke.headpats||0,tp:pt,cp:gt,ba:ye,snd:te,pr:ae,bu:Z.baseUrl||"",md:Z.model||"",ak:!!Z.apiKeyConfigured,af:tt.label||"",fc:rt.map(i=>i.id+":"+i.text),co:!!C?.chatOnline,cs:Ge,bp:Qe,as:$e,rs:ze,am:Te,ac:Oe,ap:Ce,atd:Se,sc:x,sd:se,pc:ne});if(He===T&&n.childElementCount>0)return!0;T=He;let lt=Ue.map(i=>{let k=zt(i.id,U).accent;return'<button type="button" class="gps-skin-card '+(Ne===i.id?"active":"")+'" data-gps-skin="'+ve(i.id)+'" title="'+ve(i.description||i.name)+'"><span class="gps-skin-swatch" style="background:'+ve(k)+'"></span><span>'+ve(i.name||i.id)+"</span></button>"}).join(""),Ye=ce.map(i=>'<button type="button" class="gps-btn '+(i.id===pt?"active":"")+'" data-gps-tone-btn="'+ve(i.id)+'" title="'+ve(i.desc||i.label)+'">'+ve(i.label)+"</button>").join(""),h=rt.length?rt.map(i=>'<span class="gps-fact-chip">'+ve(i.text||i)+'<button type="button" class="gps-fact-del" data-gps-del-fact="'+ve(i.id||"")+'" title="\u5FD8\u6389\u8FD9\u6761\u8BB0\u5FC6">\xD7</button></span>').join(""):'<span class="gps-desc">\u6682\u65E0\u957F\u671F\u8BB0\u5FC6\uFF0C\u804A\u5929\u6216\u65E5\u5E38\u966A\u4F34\u4E2D\u4F1A\u81EA\u52A8\u8BB0\u4F4F\u4E2A\u4EBA\u4E60\u60EF</span>',m=R==="both"?"\u53CC\u5F00\u8FD0\u884C":R==="desktop"?"\u4EC5\u684C\u9762":"\u4EC5\u5185\u7F6E",de=g.desktopRunning?"\u684C\u9762\u5728\u7EBF":m;n.innerHTML='<div class="gps-banner"><div class="gps-banner-title"><span class="gps-dot"></span><span>Gemini \u5A18\u684C\u5BA0</span></div><div class="gps-meta">\u4ECA\u65E5 '+(ke.turnsDone||0)+" \u8F6E \xB7 \u4E13\u6CE8 "+(ot.workMinutes||0)+"m \xB7 \u6478\u5934 "+(ke.headpats||0)+(tt.label?" \xB7 "+ve(tt.label):"")+(J?" \xB7 "+ve(J.summaryText):"")+'</div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u5916\u89C2\u4E0E\u4F34\u4FA3\u5F62\u8C61</span></div><div class="gps-card-right"><span class="gps-saved '+(y==="appearance"?"show":"")+'" data-gps-saved="appearance">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill is-accent">'+ve(de)+'</span></div></div><div class="gps-row"><div class="gps-col"><div><div class="gps-label">\u89D2\u8272\u6362\u88C5\u76AE\u80A4</div><div class="gps-desc">\u5207\u6362\u76AE\u80A4\u5B9E\u65F6\u540C\u6B65\u4E3B\u9898\u70B9\u7F00\u8272\uFF0C\u652F\u6301\u70ED\u63D2\u62D4 skins \u76EE\u5F55</div></div><div class="gps-skin-grid">'+lt+'</div></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u663E\u793A\u6A21\u5F0F</div><div class="gps-desc">\u9009\u62E9\u8F93\u5165\u6846\u8FB9\u6CBF\u5185\u7F6E\u3001Windows \u684C\u9762\u60AC\u6D6E\u5BA0\u6216\u53CC\u5F00</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(R==="in_app"?"active":"")+'" data-gps-mode="in_app">\u4EC5\u5185\u7F6E</button><button type="button" class="gps-btn '+(R==="desktop"?"active":"")+'" data-gps-mode="desktop">\u4EC5\u684C\u9762</button><button type="button" class="gps-btn '+(R==="both"?"active":"")+'" data-gps-mode="both">\u53CC\u5F00</button></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u8F93\u5165\u6846\u5C0F\u5BA0\u59FF\u6001</div><div class="gps-desc">\u652F\u6301\u6309\u4F4F\u62D6\u62FD\u3001\u53F3\u952E\u5207\u6362\u8DB4\u7740\u4E0E\u53CC\u51FB\u6478\u5934</div></div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(v()===""?"active":"")+'" data-gps-pose="stand">\u7AD9\u7ACB</button><button type="button" class="gps-btn '+(v()==="loaf"?"active":"")+'" data-gps-pose="loaf">\u6258\u816E\u8DB4\u7740</button></div><button type="button" class="gps-ghost-btn" data-gps-reset="1">\u5F52\u4F4D</button></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u4E13\u6CE8\u9759\u6001\u6A21\u5F0F</div><div class="gps-desc">\u4E00\u952E\u6682\u505C\u968F\u673A\u5C0F\u52A8\u4F5C\u5192\u6CE1\u4E0E\u81EA\u4E3B\u6563\u6B65\u5DE1\u903B\uFF0C\u4EC5\u4FDD\u7559\u771F\u5B9E AI \u4E0E\u5BA1\u6279\u63D0\u9192</div></div>'+Ie("data-gps-static-toggle",ie,"\u4E13\u6CE8\u9759\u6001\u6A21\u5F0F")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u50CF\u7D20\u5C0F\u4F19\u4F34\u6302\u4EF6</div><div class="gps-desc">\u5728\u8F93\u5165\u6846\u4E0A\u6CBF\u663E\u793A\u50CF\u7D20\u5C0F\u732B\u3001\u6A59\u8272\u5C0F\u602A\u4E0E\u4ED9\u4EBA\u638C\u5C0F\u76C6\u683D</div></div>'+Ie("data-gps-props-toggle",fe,"\u50CF\u7D20\u5C0F\u4F19\u4F34\u6302\u4EF6")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u684C\u9762\u78C1\u5438\u4E0E\u6572\u7801\u540C\u6B65</div><div class="gps-desc">\u684C\u9762\u5BA0\u81EA\u52A8\u8D34\u5408\u6D3B\u8DC3\u7A97\u53E3\u4E0A\u6CBF\u5E76\u968F\u6253\u5B57\u8282\u594F\u6446\u52A8</div></div><div class="gps-toggle-pair"><span class="gps-toggle-item"><span>\u78C1\u5438</span>'+Ie("data-gps-attach-toggle",pe,"\u684C\u9762\u7A97\u53E3\u78C1\u5438")+'</span><span class="gps-toggle-item"><span>\u6572\u7801</span>'+Ie("data-gps-typing-toggle",$,"\u6572\u7801\u8282\u594F\u540C\u6B65")+'</span></div></div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u96F6\u8F93\u5165\u4F34\u968F\u5F0F AI \u4E0E\u4EBA\u8BBE</span></div><div class="gps-card-right"><span class="gps-saved '+(y==="ai"?"show":"")+'" data-gps-saved="ai">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill '+(C?.chatOnline?"is-accent":"")+'">'+(C?.chatOnline?"\u5DF2\u5C31\u7EEA \xB7 "+Se+"/"+(Ce===0?"\u221E":Ce):"\u79BB\u7EBF\u6A21\u5F0F")+'</span></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u96F6\u8F93\u5165\u4F34\u968F\u5F0F\u771F AI</div><div class="gps-desc">\u70B9\u51FB\u684C\u5BA0\u3001\u62A5\u9519\u8FDE\u51FB\u6216\u957F\u4EFB\u52A1\u6536\u5DE5\u65F6\u4E3B\u52A8\u81EA\u7136\u642D\u8BDD\uFF0C\u9644\u4E00\u952E\u63A5\u832C\u80F6\u56CA</div></div>'+Ie("data-gps-amb-toggle",Te,"\u96F6\u8F93\u5165\u4F34\u968F\u5F0F\u771F AI")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u6C14\u6CE1\u6D3B\u8DC3\u5EA6</div><div class="gps-desc">\u63A7\u5236\u65E5\u5E38\u96F6\u6D88\u8017\u672C\u5730\u5192\u6CE1\u95F2\u804A\u9891\u7387</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(ye==="quiet"?"active":"")+'" data-gps-activity="quiet">\u5B89\u9759</button><button type="button" class="gps-btn '+(ye==="normal"?"active":"")+'" data-gps-activity="normal">\u9002\u4E2D</button><button type="button" class="gps-btn '+(ye==="lively"?"active":"")+'" data-gps-activity="lively">\u6D3B\u6CFC</button></div></div><div class="gps-row"><div class="gps-col"><div><div class="gps-label">\u4EBA\u8BBE\u8BED\u6C14\u9884\u8BBE</div><div class="gps-desc">\u5207\u6362\u5BF9\u8BDD\u4E0E\u4F34\u968F\u65C1\u767D\u7684\u53E3\u543B\u98CE\u683C</div></div><div class="gps-seg gps-tone-grid">'+Ye+'</div></div></div><div class="gps-row"><div class="gps-dual"><div class="gps-dual-cell"><div><div class="gps-label">\u4E3B\u52A8\u51B7\u5374</div><div class="gps-desc">\u62D0\u70B9\u6700\u5C0F\u95F4\u9694</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(Oe==="quiet"?"active":"")+'" data-gps-ambcd="quiet">6m</button><button type="button" class="gps-btn '+(Oe==="normal"?"active":"")+'" data-gps-ambcd="normal">3m</button><button type="button" class="gps-btn '+(Oe==="lively"?"active":"")+'" data-gps-ambcd="lively">1.5m</button></div></div><div class="gps-dual-cell"><div><div class="gps-label">\u6BCF\u65E5\u4E0A\u9650</div><div class="gps-desc">0 \u4E3A\u4E0D\u9650\u6B21</div></div><div class="gps-inline"><input type="number" class="gps-num" min="0" max="500" value="'+Ce+'" data-gps-ambcap-input="1" title="\u6BCF\u65E5\u4E3B\u52A8 AI \u8C03\u7528\u4E0A\u9650 (0=\u4E0D\u9650)" /><span class="gps-unit">\u6B21/\u5929</span></div></div></div></div><div class="gps-row"><div class="gps-col"><div class="gps-inline" style="justify-content:space-between"><div><div class="gps-label">\u81EA\u5B9A\u4E49\u4EBA\u8BBE\u8865\u5145</div><div class="gps-desc">\u8FFD\u52A0\u79F0\u547C\u6216\u504F\u597D\uFF08\u6700\u591A 600 \u5B57\uFF0C\u81EA\u52A8\u53BB AI \u5BA2\u670D\u8154\uFF09</div></div><button type="button" class="gps-ghost-btn is-primary" data-gps-save-prompt="1">\u4FDD\u5B58\u4EBA\u8BBE</button></div><textarea class="gps-textarea" data-gps-prompt="1" placeholder="\u4F8B\u5982\uFF1A\u53EB\u6211\u963F\u54F2\uFF0C\u6211\u662F\u5168\u6808\u5DE5\u7A0B\u5E08\uFF0C\u559C\u6B22\u7B80\u77ED\u5410\u69FD\u98CE\u683C...">'+ve(gt)+'</textarea></div></div><div class="gps-row"><details class="gps-subfold" data-gps-model-fold="1"'+(M?" open":"")+"><summary><span>\u6A21\u578B\u4E0E API Key \u914D\u7F6E\uFF08"+ve(ae==="openai"?"OpenAI / Ollama":"Gemini")+" \xB7 "+ve(Z.model||"gemini-flash-lite-latest")+'\uFF09</span><span class="gps-desc" style="margin:0">'+(Z.apiKeyConfigured?"Key \u5DF2\u5B89\u5168\u914D\u7F6E":"\u5C55\u5F00\u914D\u7F6E")+'</span></summary><div class="gps-subfold-body"><div class="gps-inline" style="justify-content:space-between"><span class="gps-desc" style="margin:0">\u652F\u6301 Gemini \u5B98\u65B9\u6D41\u5F0F\u63A5\u53E3\uFF08\u81EA\u52A8\u8D70\u7CFB\u7EDF\u4EE3\u7406\uFF09\u6216 OpenAI / \u672C\u5730 Ollama</span><div class="gps-seg"><button type="button" class="gps-btn '+(ae==="gemini"?"active":"")+'" data-gps-proto="gemini">Gemini</button><button type="button" class="gps-btn '+(ae==="openai"?"active":"")+'" data-gps-proto="openai">OpenAI / Ollama</button></div></div><div class="gps-inline"><input class="gps-input" style="flex:1;min-width:140px" data-gps-baseurl="1" placeholder="'+(ae==="openai"?"Base URL (\u5982 http://127.0.0.1:11434/v1)":"\u5B98\u65B9\u9ED8\u8BA4\u7559\u7A7A")+'" value="'+ve(Z.baseUrl||"")+'" /><input class="gps-input" style="width:155px" data-gps-model="1" placeholder="Model \u540D\u79F0" value="'+ve(Z.model||"gemini-flash-lite-latest")+'" /><input class="gps-input" type="password" style="width:150px" data-gps-apikey="1" placeholder="'+(Z.apiKeyConfigured?"\u5DF2\u914D\u7F6E Key (\u7559\u7A7A\u4FDD\u7559)":"API Key / \u7559\u7A7A\u7528\u73AF\u5883\u53D8\u91CF")+'" value="" /><button type="button" class="gps-ghost-btn is-primary" data-gps-save-provider="1">\u5E94\u7528</button><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-key="1">\u6E05 Key</button></div></div></details></div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u8DE8\u5BF9\u8BDD\u4E0E\u5BA1\u6279\u63D0\u9192</span></div><div class="gps-card-right"><span class="gps-saved '+(y==="approval"?"show":"")+'" data-gps-saved="approval">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill">'+(ne>0?"\u5F85\u5904\u7406 "+ne:"\u5DF2\u6302\u8F7D\u5728\u7EBF")+'</span></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u8DE8\u5BF9\u8BDD / \u591A\u7A97\u53E3\u5F85\u786E\u8BA4\u63D0\u9192</div><div class="gps-desc">\u540E\u53F0\u7A97\u53E3\u6216\u6807\u7B7E\u9875\u5361\u5728 Allow/Reject \u65F6\u5728\u684C\u5BA0\u9876\u90E8\u5806\u53E0\u5361\u7247\u63D0\u793A</div></div>'+Ie("data-gps-cross-toggle",Ge,"\u8DE8\u5BF9\u8BDD\u5F85\u786E\u8BA4\u63D0\u9192")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u540E\u53F0\u65B9\u6848\u4E0E\u5B8C\u6210\u63D0\u9192\u7B56\u7565</div><div class="gps-desc">\u63A7\u5236\u5BA1\u6279\u4E4B\u5916\u662F\u5426\u540C\u65F6\u63D0\u9192\u65B9\u6848\u5F85\u62CD\u677F\u4E0E\u540E\u53F0\u8F6E\u6B21\u5B8C\u7ED3</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(Qe==="approval_only"?"active":"")+'" data-gps-bgplan="approval_only">\u4EC5\u5BA1\u6279</button><button type="button" class="gps-btn '+(Qe==="approval_and_plan"?"active":"")+'" data-gps-bgplan="approval_and_plan">\u5BA1\u6279+\u65B9\u6848</button><button type="button" class="gps-btn '+(Qe==="all"?"active":"")+'" data-gps-bgplan="all">\u5168\u5F00</button></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u5BA1\u6279\u4E8C\u6B21\u8F7B\u50AC\u95F4\u9694</div><div class="gps-desc">\u957F\u65F6\u95F4\u672A\u5BA1\u6279\u65F6\u518D\u6B21\u8F7B\u63D0\u793A\u7684\u95F4\u9694</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(ze===0?"active":"")+'" data-gps-remind="0">\u4E0D\u91CD\u50AC</button><button type="button" class="gps-btn '+(ze===60?"active":"")+'" data-gps-remind="60">60s</button><button type="button" class="gps-btn '+(ze===120?"active":"")+'" data-gps-remind="120">120s</button><button type="button" class="gps-btn '+(ze===300?"active":"")+'" data-gps-remind="300">300s</button></div></div><div class="gps-row"><details class="gps-subfold" data-gps-report-fold="1"'+(u?" open":"")+'><summary><span>\u72B6\u6001\u64AD\u62A5\u4E0E\u989D\u5EA6\u9884\u8B66\uFF08\u5938\u5938 \xB7 Token \xB7 \u81EA\u52A8\u538B\u7F29 \xB7 \u4F4E\u989D\u5EA6\uFF09</span><span class="gps-desc" style="margin:0">'+(Pe?"\u4F4E\u989D\u5EA6<"+X+"%":"\u9884\u8B66\u5DF2\u5173")+'</span></summary><div class="gps-subfold-body"><div class="gps-row" style="border-top:none;padding-top:2px"><div class="gps-row-info"><div class="gps-label">\u5B50\u4EE3\u7406\u5938\u5938\u4E0E\u53CC\u7C27\u6F14\u51FA</div><div class="gps-desc">\u5B50\u4EE3\u7406\u5B8C\u6210\u4EA4\u63A5\u65F6\u6478\u5934\u5938\u5956\u5E76\u5728\u5C0F\u5206\u8EAB\u5934\u9876\u6F14\u51FA\u77ED\u5BF9\u767D</div></div><div class="gps-toggle-pair"><span class="gps-toggle-item"><span>\u5938\u5938</span>'+Ie("data-gps-praise-toggle",Je,"\u5B50\u4EE3\u7406\u5938\u5938")+'</span><span class="gps-toggle-item"><span>\u53CC\u7C27</span>'+Ie("data-gps-subdlg-toggle",se,"\u591A\u5206\u8EAB\u53CC\u7C27")+'</span></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u6BCF\u6B21\u8FD0\u884C\u6C47\u62A5 Token</div><div class="gps-desc">\u6BCF\u8F6E\u6267\u884C\u7ED3\u675F\u65F6\u5C55\u793A\u65B0\u8F93\u5165/\u8F93\u51FA/\u7F13\u5B58\u547D\u4E2D\u6D88\u8017\u7EDF\u8BA1</div></div>'+Ie("data-gps-tok-toggle",Fe,"\u6C47\u62A5 Token")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u81EA\u52A8\u538B\u7F29\u684C\u5BA0\u64AD\u62A5</div><div class="gps-desc">\u68C0\u6D4B\u5230 Antimetro / \u4E0A\u4E0B\u6587\u81EA\u52A8\u538B\u7F29\u65F6\u5C55\u793A\u8F7B\u91CF\u63D0\u793A\u4E0E\u7626\u8EAB\u52A8\u4F5C\uFF0C\u5173\u95ED\u5219\u4EC5\u7559\u75D5\u9762\u677F</div></div>'+Ie("data-gps-compact-toggle",xe,"\u81EA\u52A8\u538B\u7F29\u684C\u5BA0\u64AD\u62A5")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u4F4E\u989D\u5EA6\u9884\u8B66</div><div class="gps-desc">'+(Pe?"\u6A21\u578B 5h \u6216\u5468\u989D\u5EA6\u4F4E\u4E8E "+X+"% \u65F6\u63D0\u9192":"\u5DF2\u5173\u95ED\u4F4E\u989D\u5EA6\u63D0\u9192")+'</div></div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(Pe&&X===5?"active":"")+'" data-gps-qth="5">5%</button><button type="button" class="gps-btn '+(Pe&&X===10?"active":"")+'" data-gps-qth="10">10%</button><button type="button" class="gps-btn '+(Pe&&X===20?"active":"")+'" data-gps-qth="20">20%</button><button type="button" class="gps-btn '+(Pe&&X===30?"active":"")+'" data-gps-qth="30">30%</button></div><input type="number" class="gps-num" min="1" max="50" value="'+X+'" title="\u81EA\u5B9A\u4E49\u9608\u503C (1-50%)" data-gps-qinput="1" />'+Ie("data-gps-quota-toggle",Pe,"\u4F4E\u989D\u5EA6\u9884\u8B66")+'</div></div></div></details></div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u58F0\u97F3\u4E0E\u9632\u6253\u6270\u504F\u597D</span></div><div class="gps-card-right"><span class="gps-saved '+(y==="sound"?"show":"")+'" data-gps-saved="sound">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill">'+(te?"\u97F3\u6548\u5F00":"\u5DF2\u9759\u97F3")+'</span></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">Web Audio \u5408\u6210\u8F7B\u97F3\u6548</div><div class="gps-desc">\u6478\u5934\u547C\u565C\u3001\u5F39\u6027\u843D\u70B9\u3001\u56DE\u590D\u5B8C\u6210\u7B49\u96F6\u7D20\u6750\u8F7B\u63D0\u793A\u97F3</div></div>'+Ie("data-gps-sound-toggle",te,"\u5408\u6210\u8F7B\u97F3\u6548")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u5F85\u786E\u8BA4\u5361\u7247\u63D0\u9192\u97F3</div><div class="gps-desc">\u540E\u53F0\u5BA1\u6279\u5361\u7247\u6D6E\u51FA\u6216\u4E8C\u6B21\u8F7B\u50AC\u65F6\u64AD\u653E\u8F7B\u63D0\u793A\u97F3</div></div>'+Ie("data-gps-alertsound-toggle",$e,"\u5F85\u786E\u8BA4\u63D0\u9192\u97F3")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u524D\u53F0\u573A\u666F\u611F\u77E5\u4E0E\u6E38\u620F\u9759\u9ED8</div><div class="gps-desc">\u5168\u5C4F\u6E38\u620F\u9ED1\u540D\u5355\uFF08\u5982 cs2.exe\uFF09\u81EA\u52A8\u9690\u8EAB\u4F11\u7720\uFF1B\u9000\u51FA\u6E38\u620F/AFK\u56DE\u5F52\u81EA\u7136\u642D\u8BDD\uFF0C\u4E0D\u4F20 URL \u9690\u79C1</div></div>'+Ie("data-gps-scene-toggle",x,"\u524D\u53F0\u573A\u666F\u611F\u77E5")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u4E45\u5750\u559D\u6C34\u756A\u8304\u949F</div><div class="gps-desc">\u8FDE\u7EED\u4E13\u6CE8\u8FBE\u8BBE\u5B9A\u65F6\u957F\u540E\u7AEF\u51FA\u5976\u8336\u63D0\u9192\u4F11\u606F</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(at===0?"active":"")+'" data-gps-pomo="0">\u5173\u95ED</button><button type="button" class="gps-btn '+(at===30?"active":"")+'" data-gps-pomo="30">30m</button><button type="button" class="gps-btn '+(at===45?"active":"")+'" data-gps-pomo="45">45m</button><button type="button" class="gps-btn '+(at===60?"active":"")+'" data-gps-pomo="60">60m</button></div></div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u8BB0\u5FC6\u4E0E\u4F1A\u8BDD\u6570\u636E</span></div><div class="gps-card-right"><span class="gps-saved '+(y==="data"?"show":"")+'" data-gps-saved="data">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill">'+rt.length+'/30 \u6761\u8BB0\u5FC6</span></div></div><div class="gps-row"><div class="gps-col"><div class="gps-inline" style="justify-content:space-between"><div><div class="gps-label">\u957F\u671F\u4E8B\u5B9E\u8BB0\u5FC6\u4E0E\u672C\u5730\u4F1A\u8BDD</div><div class="gps-desc">\u5168\u90E8\u6570\u636E\u4EC5\u5B58\u4E8E\u672C\u673A\uFF1B\u70B9\u51FB\u6807\u7B7E\u53EF\u5355\u6761\u9057\u5FD8\uFF0C\u6E05\u7A7A\u6309\u94AE\u9700\u4E8C\u6B21\u70B9\u51FB\u786E\u8BA4</div></div><div class="gps-inline"><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-mem="1">\u6E05\u7A7A\u8BB0\u5FC6</button><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-conv="1">\u6E05\u7A7A\u4F1A\u8BDD</button></div></div><div class="gps-facts">'+h+"</div></div></div></div>";let A=(i,k,ge=!1)=>{C?.settings&&Object.assign(C.settings,k),p({type:"settings",patch:k}),F(n,i),V(),ge&&w(!0)};n.querySelectorAll("[data-gps-skin]").forEach(i=>{i.addEventListener("click",k=>{k.stopPropagation();let ge=i.getAttribute("data-gps-skin")||"default";S(n,Q,ge),A("appearance",{skin:ge},!0)})}),n.querySelectorAll("[data-gps-mode]").forEach(i=>{i.addEventListener("click",k=>{k.stopPropagation();let ge=i.getAttribute("data-gps-mode");A("appearance",{displayMode:ge},!0)})}),n.querySelectorAll("[data-gps-pose]").forEach(i=>{i.addEventListener("click",k=>{k.stopPropagation();let ge=i.getAttribute("data-gps-pose");b(ge==="loaf"?"loaf":""),F(n,"appearance"),V(),w(!0)})}),n.querySelector("[data-gps-reset]")?.addEventListener("click",i=>{i.stopPropagation(),d(),F(n,"appearance"),V(),w(!0)}),n.querySelector("[data-gps-static-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),A("appearance",{staticFocusMode:!ie},!0)}),n.querySelector("[data-gps-props-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),A("appearance",{pixelProps:!fe},!0)}),n.querySelector("[data-gps-attach-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),A("appearance",{desktopAttach:!pe})}),n.querySelector("[data-gps-typing-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),A("appearance",{typingSync:!$})}),n.querySelector("[data-gps-amb-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),A("ai",{ambientAiEnabled:!Te})}),n.querySelectorAll("[data-gps-activity]").forEach(i=>{i.addEventListener("click",k=>{k.stopPropagation(),A("ai",{bubbleActivity:i.getAttribute("data-gps-activity")||"normal"})})}),n.querySelectorAll("[data-gps-tone-btn]").forEach(i=>{i.addEventListener("click",k=>{k.stopPropagation(),A("ai",{tonePreset:i.getAttribute("data-gps-tone-btn")||"catgirl"})})}),n.querySelectorAll("[data-gps-ambcd]").forEach(i=>{i.addEventListener("click",k=>{k.stopPropagation(),A("ai",{ambientCooldown:i.getAttribute("data-gps-ambcd")||"normal"})})});let me=n.querySelector("[data-gps-ambcap-input]");me&&me.addEventListener("change",i=>{i.stopPropagation();let k=Math.max(0,Math.min(500,Math.round(Number(me.value)||0)));A("ai",{ambientDailyCap:k})}),n.querySelector("[data-gps-save-prompt]")?.addEventListener("click",i=>{i.stopPropagation();let k=n.querySelector("[data-gps-prompt]")?.value||"";A("ai",{customPrompt:k.trim()})});let H=n.querySelector("[data-gps-model-fold]");H&&H.addEventListener("toggle",()=>{M=H.open}),n.querySelectorAll("[data-gps-proto]").forEach(i=>{i.addEventListener("click",k=>{k.stopPropagation(),M=!0;let ge=i.getAttribute("data-gps-proto")==="openai"?"openai":"gemini";C?.settings?.chatProvider&&(C.settings.chatProvider.protocol=ge),p({type:"settings",patch:{chatProvider:{protocol:ge}}}),F(n,"ai"),V()})}),n.querySelector("[data-gps-save-provider]")?.addEventListener("click",i=>{i.stopPropagation(),M=!0;let k=n.querySelector("[data-gps-baseurl]")?.value||"",ge=n.querySelector("[data-gps-model]")?.value||"",ft=n.querySelector("[data-gps-apikey]")?.value||"",vt={protocol:ae,baseUrl:k,model:ge};ft.trim()&&(vt.apiKey=ft.trim()),p({type:"settings",patch:{chatProvider:vt}});let Ze=n.querySelector("[data-gps-apikey]");Ze&&(Ze.value=""),F(n,"ai")}),N(n.querySelector("[data-gps-clear-key]"),"\u6E05 Key",()=>{M=!0,p({type:"settings",patch:{chatProvider:{clearApiKey:!0}}}),F(n,"ai")});let be=n.querySelector("[data-gps-report-fold]");be&&be.addEventListener("toggle",()=>{u=be.open}),n.querySelector("[data-gps-cross-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),A("approval",{crossSessionAlert:!Ge})}),n.querySelectorAll("[data-gps-bgplan]").forEach(i=>{i.addEventListener("click",k=>{k.stopPropagation(),A("approval",{bgPlanAlert:i.getAttribute("data-gps-bgplan")||"approval_and_plan"})})}),n.querySelectorAll("[data-gps-remind]").forEach(i=>{i.addEventListener("click",k=>{k.stopPropagation(),A("approval",{approvalRemindSec:Number(i.getAttribute("data-gps-remind")||120)})})}),n.querySelector("[data-gps-praise-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),A("approval",{praiseMode:!Je})}),n.querySelector("[data-gps-subdlg-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),A("approval",{subagentDialogue:!se})}),n.querySelector("[data-gps-tok-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),A("approval",{tokenReport:!Fe},!0)}),n.querySelector("[data-gps-compact-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),A("approval",{compactNotify:!xe})});let Me=i=>{let k=Math.max(1,Math.min(50,Math.round(Number(i)||5)));A("approval",{quotaAlert:!0,quotaThreshold:k}),o()};n.querySelectorAll("[data-gps-qth]").forEach(i=>{i.addEventListener("click",k=>{k.stopPropagation(),Me(i.getAttribute("data-gps-qth"))})});let Xe=n.querySelector("[data-gps-qinput]");return Xe&&Xe.addEventListener("change",i=>{i.stopPropagation(),Me(Xe.value)}),n.querySelector("[data-gps-quota-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),A("approval",{quotaAlert:!Pe})}),n.querySelector("[data-gps-sound-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),A("sound",{soundEnabled:!te})}),n.querySelector("[data-gps-alertsound-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),A("sound",{alertSound:!$e})}),n.querySelector("[data-gps-scene-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),A("sound",{sceneAwareness:!x})}),n.querySelectorAll("[data-gps-pomo]").forEach(i=>{i.addEventListener("click",k=>{k.stopPropagation(),A("sound",{pomodoroMin:Number(i.getAttribute("data-gps-pomo")||45)})})}),n.querySelectorAll("[data-gps-del-fact]").forEach(i=>{i.addEventListener("click",k=>{k.stopPropagation();let ge=i.getAttribute("data-gps-del-fact");ge&&(p({type:"deleteFact",id:ge}),F(n,"data"))})}),N(n.querySelector("[data-gps-clear-mem]"),"\u6E05\u7A7A\u8BB0\u5FC6",()=>{p({type:"clearMemory"}),F(n,"data")}),N(n.querySelector("[data-gps-clear-conv]"),"\u6E05\u7A7A\u4F1A\u8BDD",()=>{p({type:"clearConversations"}),F(n,"data")}),!0}return{ensureSettingsMounted:V}}var Ve=Object.freeze({DETACHED:"DETACHED",MOUNTING:"MOUNTING",MOUNTED:"MOUNTED",DEGRADED:"DEGRADED",RECOVERING:"RECOVERING"});function za({findAnchor:t,isConnected:p,mountToAnchor:r,debounceMs:a=120,baseBackoffMs:o=300,maxBackoffMs:v=8e3,degradeThreshold:b=5,nowMs:d=()=>Date.now(),onStateChange:w=()=>{}}={}){let T=Ve.DETACHED,M=0,u=0,y=0,G="init",O=!1,S=!1,F=null,N=null;function V(U,_){if(_&&(G=String(_)),T!==U){T=U;try{w(Q())}catch{}}}function L(){F&&(clearTimeout(F),F=null),N&&(clearTimeout(N),N=null)}function Q(){return{state:T,failCount:M,remountCount:u,nextRetryAt:y,lastReason:G}}function D(U){S||N||(N=setTimeout(()=>{N=null,S||n("backoff_retry")},Math.max(20,U)))}function n(U="probe"){if(S)return!1;let _=d();if(T===Ve.MOUNTED){if(typeof p=="function"?!!p():!0)return!0;V(Ve.RECOVERING,U||"detached_from_dom")}else if(T===Ve.DEGRADED){if(U!=="dom_mutation"&&U!=="manual")return!1;V(Ve.RECOVERING,U)}else if(T===Ve.DETACHED){if(y>_&&U==="probe")return!1;V(Ve.MOUNTING,U)}let ke=typeof t=="function"?t():null;if(ke&&typeof r=="function"&&r(ke))return O&&T===Ve.RECOVERING&&(u+=1),O=!0,M=0,y=0,N&&(clearTimeout(N),N=null),V(Ve.MOUNTED,U||"mounted"),!0;if(M+=1,M>=b)return y=0,N&&(clearTimeout(N),N=null),V(Ve.DEGRADED,U||"anchor_missing_degraded"),!1;let ot=Math.min(v,o*Math.pow(2,Math.max(0,M-1)));return y=_+ot,V(Ve.DETACHED,U||"anchor_missing"),D(ot),!1}function C(U="dom_mutation"){S||F||(F=setTimeout(()=>{F=null,S||n(U)},Math.max(10,a)))}function g(){S||(L(),M=0,y=0,O=!1,V(Ve.DETACHED,"reset"))}function Ne(){S=!0,L()}return{probe:n,scheduleProbe:C,reset:g,destroy:Ne,getSnapshot:Q}}var _t=450,Ft=2600;function Oa(){return{firstSeenAt:new Map,armedUntil:new Map}}function Fa(t,p=Date.now(),r){if(!r||!r.firstSeenAt)return;let a=new Set;for(let o of t||[])!o||!o.id||(a.add(o.id),r.firstSeenAt.has(o.id)||r.firstSeenAt.set(o.id,p));for(let o of Array.from(r.firstSeenAt.keys()))a.has(o)||(r.firstSeenAt.delete(o),r.armedUntil?.delete(o))}function Ha({confId:t,decision:p,riskLevel:r="low",nowMs:a=Date.now(),state:o}={}){if(String(p||"").toLowerCase()==="reject")return{allowed:!0,reason:"ok"};if(!t||!o)return{allowed:!0,reason:"ok"};let b=o.firstSeenAt?.get(t);if(typeof b=="number"){let d=a-b;if(d>=0&&d<_t)return{allowed:!1,reason:"cooling",remainingMs:_t-d}}if(r==="high"){let d=o.armedUntil?.get(t)||0;return a>d?(o.armedUntil?.set(t,a+Ft),{allowed:!1,reason:"needs_arm",remainingMs:Ft}):(o.armedUntil?.delete(t),{allowed:!0,reason:"ok",ackHighRisk:!0})}return{allowed:!0,reason:"ok"}}function gi(t){return t==="plan_review"?'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="2.5" width="10" height="11" rx="1.5"/><path d="M5.5 6h5M5.5 8.8h5M5.5 11.4h3"/></svg>':t==="turn_done"?'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg>':'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5L14 13H2L8 2.5z"/><path d="M8 6.5v3M8 11.3h.01"/></svg>'}function Ya({surface:t="desktop",items:p=[],maxVisible:r=4,guardState:a=null,nowMs:o=Date.now()}={}){let v=Array.isArray(p)?p:[];if(!v.length)return"";let b=v.slice(0,Math.max(1,r)),d=Math.max(0,v.length-b.length),w=t==="desktop",T=b.map(u=>{let y=u.kind==="plan_review"?"plan":u.kind==="turn_done"?"done":"",G=gi(u.kind),O=u.kind==="plan_review"?`${G}\u7B49\u62CD\u677F`:u.kind==="turn_done"?`${G}\u5DF2\u5B8C\u6210`:`${G}\u5F85\u5BA1\u6279`,S=q(u.id),F=u.riskLevel||"low",N=F==="high",V=a?.firstSeenAt?.get(u.id),L=typeof V=="number"&&o-V>=0&&o-V<_t,Q=N&&(a?.armedUntil?.get(u.id)||0)>=o,D=(L?" is-cooling":"")+(Q?" is-armed":""),n=Q?"\u518D\u70B9\u786E\u8BA4":"\u5141\u8BB8",C=Q?"\u518D\u70B9\u786E\u8BA4":"\u540C\u610F\u7EE7\u7EED",g="";if(w){u.kind==="approval"&&u.canQuickAction?g='<div class="conf-actions"><button class="conf-act allow'+D+'" data-conf-act="allow" data-conf-id="'+S+'">'+n+'</button><button class="conf-act reject" data-conf-act="reject" data-conf-id="'+S+'">\u62D2\u7EDD</button></div>':u.kind==="plan_review"&&(g='<div class="conf-actions">'+(u.canQuickAction?'<button class="conf-act allow'+D+'" data-conf-act="allow" data-conf-id="'+S+'">'+C+'</button><button class="conf-act" data-conf-focus="1" data-conf-id="'+S+'">\u53BB\u67E5\u770B</button>':'<button class="conf-act allow" data-conf-focus="1" data-conf-id="'+S+'">\u53BB\u62CD\u677F</button>')+'<button class="conf-act" data-conf-dis="'+S+'">\u5DF2\u5904\u7406</button></div>');let U=N?'<span class="conf-kind risk">\u9AD8\u5371</span>':"";return'<div class="conf-card'+(N?" conf-risk-high":"")+'" data-conf-id="'+S+'" data-risk="'+q(F)+'" data-conf-wt="'+q(u.windowTitle||"")+'" data-conf-pn="'+q(u.projectName||"")+'"><div class="conf-head"><span class="conf-proj"><span class="conf-dot" style="background:'+q(u.projectColor||"#a1a1aa")+'"></span>'+q((u.projectName||"Antigravity")+" \xB7 "+(u.sessionTitle||""))+'</span><span class="conf-right">'+U+'<span class="conf-kind '+y+'">'+O+'</span><span class="conf-time">'+(u.elapsedSec||0)+'s</span><button class="conf-dismiss" title="\u5FFD\u7565" data-conf-dis="'+S+'">\xD7</button></span></div><div class="conf-sum">'+q(u.summary||"")+"</div>"+g+"</div>"}u.kind==="approval"&&u.canQuickAction?g='<div class="gp-card-acts"><button type="button" class="gp-card-act allow'+D+'" data-gpc-act="allow" data-gpc-id="'+S+'">'+n+'</button><button type="button" class="gp-card-act reject" data-gpc-act="reject" data-gpc-id="'+S+'">\u62D2\u7EDD</button></div>':u.kind==="plan_review"&&(g=u.canQuickAction?'<div class="gp-card-acts"><button type="button" class="gp-card-act allow'+D+'" data-gpc-act="allow" data-gpc-id="'+S+'">'+C+'</button><button type="button" class="gp-card-act" data-gpc-focus="'+S+'">\u53BB\u67E5\u770B</button><button type="button" class="gp-card-act" data-gpc-del="'+S+'">\u5DF2\u5904\u7406</button></div>':'<div class="gp-card-acts"><button type="button" class="gp-card-act" data-gpc-focus="'+S+'">\u53BB\u62CD\u677F</button><button type="button" class="gp-card-act" data-gpc-del="'+S+'">\u5DF2\u5904\u7406</button></div>');let Ne=N?'<span class="gp-card-kind risk">\u9AD8\u5371</span>':"";return'<div class="gp-card'+(N?" gp-risk-high":"")+'" data-gpc-card="'+S+'" data-risk="'+q(F)+'"><div class="gp-card-head"><span class="gp-card-proj"><span class="gp-card-dot" style="background:'+q(u.projectColor||"#a1a1aa")+'"></span>'+q((u.projectName||"Antigravity")+" \xB7 "+(u.sessionTitle||""))+'</span><span class="gp-card-meta">'+Ne+'<span class="gp-card-kind '+y+'">'+O+"</span><span>"+(u.elapsedSec||0)+'s</span><button type="button" class="gp-card-del" data-gpc-del="'+S+'" title="\u5FFD\u7565">\xD7</button></span></div><div class="gp-card-sum">'+q(u.summary||"")+"</div>"+g+"</div>"}).join("");if(w){let u=d>0?'<div class="conf-overflow"><span>+'+d+' \u6761\u5F85\u786E\u8BA4</span><button class="conf-dismiss" id="btnDismissAllConf" title="\u5FFD\u7565\u5168\u90E8">\u5FFD\u7565\u5168\u90E8</button></div>':"";return'<div class="approval-stack" id="approvalStack">'+T+u+"</div>"}let M=d>0?'<div class="gp-stack-more"><span>+'+d+' \u6761\u5F85\u786E\u8BA4</span><button type="button" class="gp-card-del" data-gpc-clear="1" title="\u5FFD\u7565\u5168\u90E8">\u5FFD\u7565\u5168\u90E8</button></div>':"";return T+M}function ja({isEnabled:t=()=>!0}={}){let p=null;function r(){if(!t()||typeof window>"u")return null;let v=window.AudioContext||window.webkitAudioContext;if(!v)return null;if(!p)try{p=new v}catch{return null}if(p.state==="suspended")try{p.resume().catch(()=>{})}catch{}return p}function a(v,{type:b="sine",freqStart:d,freqEnd:w,startOffset:T=0,duration:M=.12,peak:u=.055}){let y=v.currentTime+T,G=v.createOscillator(),O=v.createGain();G.type=b,G.frequency.setValueAtTime(d,y),w&&w!==d&&G.frequency.exponentialRampToValueAtTime(Math.max(20,w),y+M),O.gain.setValueAtTime(1e-4,y),O.gain.linearRampToValueAtTime(u,y+Math.min(.02,M*.25)),O.gain.exponentialRampToValueAtTime(1e-4,y+M),G.connect(O),O.connect(v.destination),G.start(y),G.stop(y+M+.015)}function o(v){if(!t())return!1;let b=r();if(!b)return!1;try{return v==="CHIME"?(a(b,{type:"sine",freqStart:1046.5,freqEnd:1174.7,duration:.09,peak:.045}),a(b,{type:"sine",freqStart:1567.98,freqEnd:1567.98,startOffset:.07,duration:.13,peak:.04})):v==="PURR"?(a(b,{type:"triangle",freqStart:120,freqEnd:138,duration:.14,peak:.055}),a(b,{type:"triangle",freqStart:132,freqEnd:112,startOffset:.15,duration:.16,peak:.045})):v==="SPARKLE"?(a(b,{type:"sine",freqStart:1318.5,startOffset:0,duration:.08,peak:.04}),a(b,{type:"sine",freqStart:1661.2,startOffset:.055,duration:.09,peak:.042}),a(b,{type:"sine",freqStart:1975.5,startOffset:.11,duration:.14,peak:.045})):v==="BOING"?(a(b,{type:"sine",freqStart:250,freqEnd:520,duration:.09,peak:.05}),a(b,{type:"sine",freqStart:520,freqEnd:310,startOffset:.08,duration:.1,peak:.035})):v==="ANGRY"&&(a(b,{type:"sawtooth",freqStart:230,freqEnd:170,duration:.08,peak:.03}),a(b,{type:"sawtooth",freqStart:210,freqEnd:145,startOffset:.09,duration:.09,peak:.03})),!0}catch{return!1}}return{play:o,unlock:()=>!!r()}}var Ga={quiet:[75e3,14e4],normal:[35e3,65e3],lively:[18e3,32e3]};function Ua(t="normal",p=Math.random){let r=Ga[t]||Ga.normal,[a,o]=r,v=Math.max(0,Math.min(.999999,Number(p())));return Math.round(a+v*(o-a))}function Xa(t={}){return!(!t||typeof t!="object"||t.isDragging||t.isDropping||t.isSleeping||t.isChatOpen||t.isWaitingReply||t.isApprovalActive||t.isAgentBusy||t.isContextMenuOpen||t.isHiddenByBlacklist||t.isSettingsOpen)}var Ht={catgirl:[{pose:"loaf",text:"\u50CF\u5C0F\u9762\u5305\u4E00\u6837\u8DB4\u5728\u8FB9\u4E0A\u966A\u4F60\u5199\u4EE3\u7801\u55B5~"},{pose:"stretch",text:"\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726 \u4E3B\u4EBA\u4E5F\u52A8\u52A8\u80A9\u8180\u5440"},{pose:"drink",text:"\u5428\u5428\u5428\u70AB\u534A\u676F\u6C34\uFF0C\u63D0\u9192\u4E3B\u4EBA\u522B\u4E00\u76F4\u76EF\u7740\u5C4F\u5E55~"},{pose:"yawn",text:"\u54C8\u554A\u2026\u4EE3\u7801\u8DD1\u5F97\u633A\u7A33\u561B\uFF0C\u6211\u5728\u65C1\u8FB9\u772F\u4F1A\u513F\u773C\u775B\u55B5"},{pose:"happy",text:"\u56DB\u8292\u661F\u53D1\u9970\u4E00\u95EA\u4E00\u95EA\u7684\uFF0C\u4ECA\u5929\u624B\u611F\u4E0D\u9519\u5BF9\u5427\u2726"},{pose:"thinking",text:"\u6211\u5728\u6084\u6084\u6570\u4E3B\u4EBA\u4E00\u5171\u6572\u4E86\u591A\u5C11\u6B21\u56DE\u8F66\u952E\u55B5\u2026"}],roast_dev:[{pose:"puffed",text:"\u8FD9\u4E48\u4E45\u6CA1\u52A8\u9759\uFF0C\u4E0D\u4F1A\u5728\u618B\u4E00\u4E2A\u60CA\u5929\u5927\u91CD\u6784\u5427\uFF1F"},{pose:"drink",text:"\u5148\u559D\u53E3\u5496\u5561\u51B7\u9759\u4E0B\uFF0C\u7B49\u4E0B Bug \u81EA\u5DF1\u5C31\u8DD1\u51FA\u6765\u4E86"},{pose:"loaf",text:"\u8DB4\u7740\u56F4\u89C2\u4F60\u5199\u4EE3\u7801\u6BD4\u770B\u756A\u4E0B\u996D\u591A\u4E86\u3002"},{pose:"stretch",text:"\u9888\u690E\u53D1\u51FA\u6297\u8BAE\u8B66\u544A\u5566\uFF0C\u4F38\u4E2A\u61D2\u8170\u518D\u7EE7\u7EED\u5377\uFF01"},{pose:"thinking",text:"\u521A\u624D\u90A3\u6BB5\u903B\u8F91\u6211\u770B\u633A\u987A\u773C\u7684\uFF0C\u53EF\u522B\u624B\u6ED1\u5220\u6389\u4E86\u554A~"},{pose:"proud",text:"\u4ECA\u65E5\u62A5\u9519\u8BA1\u6570\u8FD8\u7B97\u53EF\u63A7\uFF0C\u7EE7\u7EED\u4FDD\u6301\u96F6\u7EA2\u5B57\uFF01"}],gentle_senpai:[{pose:"drink",text:"\u7A0D\u5FAE\u62BF\u4E00\u53E3\u6E29\u6C34\u6B47\u5341\u79D2\u5427\uFF0C\u8282\u594F\u6162\u4E00\u70B9\u4E5F\u6CA1\u5173\u7CFB~"},{pose:"loaf",text:"\u6211\u5C31\u5B89\u9759\u8DB4\u5728\u4E00\u65C1\u5B88\u7740\uFF0C\u9047\u5230\u96BE\u9898\u968F\u65F6\u70B9\u6211\u8BF4\u8BDD\u54E6"},{pose:"stretch",text:"\u4E45\u5750\u5BB9\u6613\u80A9\u9178\u5462\uFF0C\u4E00\u8D77\u62AC\u624B\u4F38\u4E2A\u61D2\u8170\u5427\u2726"},{pose:"happy",text:"\u4E00\u70B9\u70B9\u63A8\u8FDB\u5C31\u5DF2\u7ECF\u5F88\u68D2\u5566\uFF0C\u4E0D\u7528\u6025\u7740\u4E00\u53E3\u5403\u6210\u80D6\u5B50~"},{pose:"yawn",text:"\u773C\u775B\u89C9\u5F97\u5E72\u7684\u8BDD\uFF0C\u8BB0\u5F97\u671B\u4E24\u773C\u7A97\u5916\u653E\u677E\u4E00\u4E0B"}],tsundere:[{pose:"puffed",text:"\u54FC\uFF0C\u6211\u624D\u4E0D\u662F\u4E00\u76F4\u5728\u7B49\u4F60\u5F00\u53E3\u5462\uFF0C\u53EA\u662F\u987A\u4FBF\u8DEF\u8FC7\uFF01"},{pose:"loaf",text:"\u684C\u9762\u4E0A\u8FD9\u5757\u5730\u65B9\u521A\u597D\u88AB\u6211\u5F81\u7528\u6652\u592A\u9633\u4E86\u55B5~"},{pose:"drink",text:"\u5582\u3001\u5582\uFF0C\u518D\u4E0D\u559D\u6C34\u5F85\u4F1A\u5934\u6655\u6211\u53EF\u4E0D\u7BA1\u4F60\u54E6\u2026\u{1F4A7}"},{pose:"coaxed",text:"\u5176\u5B9E\u2026\u4F60\u4E13\u5FC3\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8FD8\u633A\u9760\u8C31\u7684\u561B\u3002"},{pose:"stretch",text:"\u624D\u4E0D\u662F\u65E0\u804A\u5462\uFF0C\u732B\u732B\u505A\u4E2A\u62C9\u4F38\u5F88\u6B63\u5E38\u5427\uFF01"}],genki:[{pose:"happy",text:"\u8036\uFF01\u80FD\u91CF\u6761\u6EE1\u683C\u5F85\u547D\u4E2D\uFF0C\u968F\u65F6\u51C6\u5907\u966A\u4E3B\u4EBA\u51B2\u523A\u2726"},{pose:"stretch",text:"\u4E00\u4E8C\u4E09\u4F38\u61D2\u8170\uFF01\u72B6\u6001\u8D85\u7EDD\u597D\u55B5~"},{pose:"drink",text:"\u5E72\u676F\u65F6\u95F4\uFF01\u70AB\u5B8C\u8FD9\u53E3\u6C34\u7EE7\u7EED\u5237\u7EFF\u6240\u6709\u6D4B\u8BD5\uFF01"},{pose:"proud",text:"\u4ECA\u5929\u4E5F\u662F\u6548\u7387\u62C9\u6EE1\u7684\u4E00\u5929\uFF0C\u68D2\u68D2\u54D2\u2726"},{pose:"loaf",text:"\u4E34\u65F6\u5145\u7535\u8DB4\u4E09\u5341\u79D2\uFF0C\u4E0B\u4E00\u8F6E\u7ACB\u523B\u6EE1\u8840\u590D\u6D3B~"}],concise:[{pose:"drink",text:"\u8865\u6C34\u63D0\u9192\uFF1A\u559D\u53E3\u6C34\u3002"},{pose:"stretch",text:"\u4E45\u5750\u63D0\u793A\uFF1A\u6D3B\u52A8\u4E00\u4E0B\u80A9\u9888\u3002"},{pose:"loaf",text:"\u5F85\u547D\u4E2D\uFF0C\u6709\u9700\u8981\u968F\u65F6\u70B9\u51FB\u5BF9\u8BDD\u3002"},{pose:"happy",text:"\u5F53\u524D\u72B6\u6001\u6B63\u5E38\uFF0C\u7EE7\u7EED\u4FDD\u6301\u8282\u594F\u2726"},{pose:"idle",text:"\u96F7\u8FBE\u5F85\u547D\uFF0C\u968F\u65F6\u54CD\u5E94\u6307\u4EE4\u3002"}]};function Wa(t,p={},r=Math.random){let a=Array.isArray(t)&&t.length?t:Ht.catgirl,o=p?.lastLine||"",v=p?.lastPose||"",b=a.filter(T=>T.text!==o&&T.pose!==v);b.length||(b=a.filter(T=>T.text!==o)),b.length||(b=a.filter(T=>T.pose!==v)),b.length||(b=a);let d=Math.max(0,Math.min(.999999,Number(r()))),w=b[Math.floor(d*b.length)];return{text:w.text,pose:w.pose}}var Yt="0.6.0-213c3151";function ui(t){if(!(t>0)||!Number.isFinite(t))return"\u5373\u5C06\u5237\u65B0";let p=Math.max(1,Math.round(t/1e3)),r=Math.floor(p/86400),a=Math.floor(p%86400/3600),o=Math.floor(p%3600/60);return r?r+"d"+a+"h":a?a+"h"+o+"m":Math.max(1,o)+"m"}function fi(t,p){try{let rt=function(){let e=x?.settings?.skin||"default",c=Ot(g,e,!1);w.style.setProperty("--pet-accent",c.accent)},tt=function(){if(!ee)return;let e=!!String(ke?.value||"").trim()&&!X;ee.classList.toggle("is-ready",e)},ue=function(e){try{typeof window.__geminiPetCmd=="function"&&window.__geminiPetCmd(JSON.stringify(e))}catch{}},sa=function(){try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(e=>{e!==d&&(e.removeAttribute("data-gp-live"),e.remove())})}catch{}},Pt=function(e=Date.now()){return!!(X||He&&e<Ye)},qt=function(e,c,j=6500){h&&(clearTimeout(h),h=null),He=e||"",lt=c||"",Ye=He?Date.now()+j:0,He&&(h=setTimeout(()=>{if(h=null,!a()){De();return}Date.now()>=Ye-30&&(He="",lt="",Ye=0,z(!0))},j+40)),z(!0)},Ut=function(){Ue&&(clearTimeout(Ue),Ue=null),$&&(clearTimeout($),$=null)},qe=function(e,c,j=3600,B=""){if(!a()){De();return}Ut();let I=Math.max(600,Number(j)||3600);R=e,Je=c,Pe=B,ne=Date.now()+I,z(!0),Ue=setTimeout(()=>{if(Ue=null,!a()){De();return}Date.now()>=ne-30&&(R="",Je="",Pe="",ne=0,z(!0))},I+40)},Ka=function(){let e=Date.now();if(i=e,se.play("PURR"),Ut(),ne>e&&(R==="dizzy"||R==="redhot")||Y&&Y.getShakeScore()>=5){Y&&Y.setShakeScore(0),ne=0,qe("coaxed","\u54FC\u2026\u5495\u565C\u565C\u2026\u624D\u4E0D\u662F\u56E0\u4E3A\u88AB\u987A\u6BDB\u624D\u539F\u8C05\u4F60\u55B5\uFF01",3400,"\u2665"),ue({type:"headpat"});return}if(x?.main?.status==="error"){ne=0,qe("forgiven","\u597D\u561B\u2026\u770B\u5728\u4E3B\u4EBA\u6478\u5934\u54C4\u6211\u7684\u4EFD\u4E0A\uFF0C\u5C31\u4E0D\u8DDF\u62A5\u9519\u8BA1\u8F83\u5566\u55B5~",3200,"\u2665"),ue({type:"headpat"});return}pe=e+2600,z(!0),$=setTimeout(()=>{$=null,a()&&z(!0)},2650),ue({type:"headpat"}),x?.chatOnline&&x?.settings?.ambientAiEnabled!==!1&&ue({type:"ambientPoke",kind:"pat"})},Xt=function(e){if(oe=!!e,g.style.display=oe?"":"none",oe){se.unlock(),rt();let c=x?.affinity?.label||"",j=(x?.tonePresets||[]).find(B=>B.id===(x?.settings?.tonePreset||"catgirl"));Ne&&(Ne.textContent=j?.label||"Gemini \u5A18"),U&&(U.textContent=c),tt(),setTimeout(()=>{try{ke?.focus()}catch{}},20)}else X||qt("","",0);z(!0)},Wt=function(){if(!a()){De();return}if(i=Date.now(),x?.settings?.typingSync===!1)return;let e=Date.now();Xe=Xe.filter(j=>e-j<1500),Xe.push(e);let c=x?.main?.status||"idle";Y.isDragging()||pe>e||Pt(e)||c!=="idle"&&c!=="bored"||(Xe.length>=9?(R!=="happy"||e>ne-500)&&qe("happy","\u54C7\uFF01\u4E3B\u4EBA\u6253\u5B57\u624B\u901F\u597D\u50CF\u95EA\u7535\u5440\u2726",2400,"\u2726"):!J&&R!=="dizzy"&&R!=="redhot"&&(R!=="listening"||e>ne-400)&&qe("listening","\u55EF\u55EF\uFF0C\u8BA4\u771F\u542C\u4E3B\u4EBA\u6572\u6307\u4EE4\u4E2D\u55B5\uFF5E",2e3,"\u266A"))},Va=function(e){if(!e)return!1;if(d.parentElement!==e){try{getComputedStyle(e).position==="static"&&(e.style.position="relative")}catch{}e.appendChild(d),be=e}let c=Ta(e);if(Me!==c){if(Me)try{Me.removeEventListener("input",Wt,!0)}catch{}Me=c,Me.addEventListener("input",Wt,!0)}return!0},Qa=function(e="render"){return a()?(sa(),Mt.probe(e)):(De(),!1)},$a=function(e){let j=(e==="loaf"?-2:-8)+ie;d.style.right=Math.round(fe)+"px",d.style.bottom="calc(100% + "+Math.round(j)+"px)"},oa=function(){let e=Number(x?.settings?.quotaThreshold??5);return Number.isFinite(e)?Math.max(1,Math.min(50,Math.round(e))):5},Kt=function(e){if(!e||!Array.isArray(e.groups)||!e.groups.length)return nt;jt=e;let c=String(e?.speed?.model||x?.main?.modelName||""),j=/claude|anthropic|sonnet|opus|haiku|gpt/i.test(c),B=e.groups.find(Ke=>{let et=((Ke.id||"")+" "+(Ke.name||"")).toLowerCase();return j?/3p|claude|anthropic|gpt/.test(et):/gemini/.test(et)})||e.groups[0];if(!B)return nt;let I=Ke=>{if(!Ke||Ke.available===!1||Ke.disabled)return null;if(Ke.expired)return 1;let et=typeof Ke.remaining=="number"?Ke.remaining:Ke.remainingFraction;return typeof et=="number"&&Number.isFinite(et)&&et>=0&&et<=1?et:null},Re=B.windows?.["5h"]||B.fiveHour,Ae=B.windows?.weekly||B.weekly,he=I(Re),Be=I(Ae),re=[];he!==null&&re.push("5h "+Math.round(he*100)+"%"),Be!==null&&re.push("\u5468 "+Math.round(Be*100)+"%");let Le=B.name||B.id||"\u5F53\u524D\u6A21\u578B",ut=re.length?Le+" \xB7 "+re.join(" \xB7 "):Le,wt=null,je=null,W=null;he!==null&&(Be===null||he<=Be)?(wt="5h\u989D\u5EA6",je=he,W=Re):Be!==null&&(wt="\u5468\u989D\u5EA6",je=Be,W=Ae);let we=oa(),We=je!==null&&je<we/100,bt=je!==null?je*100:100,ct=bt<1&&bt>0?bt.toFixed(1):String(Math.round(bt)),Qt=W?.resetAt?Math.max(0,Date.parse(W.resetAt)-Date.now()):0,P=ui(Qt);nt={groupName:Le,fivePct:he!==null?Math.round(he*100):null,weekPct:Be!==null?Math.round(Be*100):null,minFrac:je,isLow:We,summaryText:ut,alertText:We?"\u26A0 "+Le+" "+wt+"\u4EC5\u5269 "+ct+"%\uFF08"+P+"\u540E\u5237\u65B0\uFF09\uFF0C\u5FEB\u6CA1\u7535\u5566\u55B5\u{1F50B}":""};let le=x?.settings?.quotaAlert!==!1,Ee=Date.now();return We&&le&&(!Gt||Ee-na>3e5)&&(na=Ee,qe("tired",nt.alertText,7e3,"\u{1F50B}"),ue({type:"quotaAlert",message:nt.alertText})),Gt=We,Tt()&&mt&&mt.ensureSettingsMounted(),nt},z=function(e){if(!Qa()||!x)return;let c=x.settings||{},j=c.displayMode!=="desktop";if(d.setAttribute("data-hidden",j?"0":"1"),!j)return;let B=Date.now(),I=x.main||{},Re=x.subagents||[],Ae=Array.isArray(x.pendingConfirmations)?x.pendingConfirmations:[],he=Ae.find(l=>l.kind==="approval"),Be=x.ambientBubble&&(!x.ambientBubble.expiresAt||B<x.ambientBubble.expiresAt)?x.ambientBubble:null,re=B<pe,Le=B<ne&&R,ut=Pt(B),wt=B<de,je=ut||I.active&&I.status!=="idle"&&I.status!=="bored"&&I.status!=="sleeping";x.compactEvent&&x.compactEvent.id&&x.compactEvent.id!==ye&&(ye=x.compactEvent.id,c.compactNotify!==!1&&!Y.isDragging()&&!je&&qe("compact",x.compactEvent.summary||"\u4E0A\u4E0B\u6587\u5DF2\u81EA\u52A8\u538B\u7F29\u7626\u8EAB",3e3,""));let W=Be&&!he&&!oe&&!ut&&!je?Be:null;if(W&&W.id!==gt){if(gt=W.id,Ut(),ne=0,pe=0,c.soundEnabled!==!1){let f=W.mood;se.play(f==="redhot"||f==="puffed"?"ANGRY":f==="pat"||f==="coaxed"?"PURR":f==="celebrating"?"SPARKLE":"CHIME")}let l=Math.max(1200,(W.expiresAt||B+8500)-B);te&&clearTimeout(te),te=setTimeout(()=>{!pt&&a()&&z(!0)},l+120)}let we=Y.isDragging(),We=Y.isDragMoved(),bt=Y.getShakeScore(),ct=I.status||"idle",Qt=!ft||ct==="error"||ct==="waiting_approval"||ct==="celebrating"||ct==="praising";if(ct!==ft){if(Qt||B-vt>=ge)ft=ct,vt=B,Ze&&(clearTimeout(Ze),Ze=null);else if(!Ze){let l=Math.max(40,ge-(B-vt)+10);Ze=setTimeout(()=>{Ze=null,a()&&z(!0)},l)}}let P=ft||ct,le=I.actionText||"\u5F85\u673A\u4E2D",Ee="";we&&We?bt>=9?(P="redhot",le="\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",Ee="\u{1F4A2}"):bt>=5?(P="dizzy",le="\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",Ee="\u{1F4AB}"):(P="surprised",le="\u55B5\uFF01\uFF1F\u7A81\u7136\u88AB\u4E3B\u4EBA\u62CE\u8D77\u6765\u4E86\uFF01",Ee="\u2757"):he?(P="waiting_approval",le=he.summary||I.actionText||"\u6709\u540E\u53F0\u5BF9\u8BDD\u6B63\u5728\u7B49 Allow/Reject \u786E\u8BA4\u55B5\uFF01",Ee="\u23F3"):ut?X?(P="thinking",le="\u8BA4\u771F\u601D\u8003\u56DE\u590D\u4E2D\u2026",Ee="\u{1F4AD}"):(P=He,le=lt||"\u2026",Ee="\u2726"):re?(P="pat",le=J==="loaf"?"\u8DB4\u7740\u88AB\u4E3B\u4EBA\u547C\u565C\u547C\u565C\u2026\u6696\u547C\u547C\u7684\u55B5\uFF5E":"\u547C\u565C\u565C\u2026\u518D\u591A\u6478\u4E24\u4E0B\u55B5\uFF5E",Ee="\u2665"):I.status==="praising"&&(!Le||R==="loaf")?(P="praising",le=I.praiseLine||I.actionText||"\u8F9B\u82E6\u5566~ \u8FD9\u5757\u4EA4\u63A5\u5F97\u5F88\u6F02\u4EAE\uFF01",Ee="\u2665"):Le?(P=R,le=Je||va[R]||le,Ee=Pe||""):ie>28?(P="floating",le="\u60AC\u505C\u5728\u534A\u7A7A\u5077\u770B\u4E3B\u4EBA\u5199\u5B57~\uFF08\u62D6\u4E0B\u53BB\u6216\u70B9\u5F52\u4F4D\u843D\u4E0B\uFF09"):J==="float"?(P="floating",le=je?"\u53CD\u91CD\u529B\u60AC\u6D6E\u76EF\u7740\u5E72\u6D3B\u4E2D\uFF1A"+(I.actionText||"\u5DE5\u4F5C"):"\u53CD\u2014\u2014\u91CD\u2014\u2014\u529B\u2014\u2014\u55B5\uFF5E\uFF08\u6B63\u5728\u7A7A\u4E2D\u7FFB\u8EAB\uFF09"):J==="loaf"?(P="loaf",le=je?"\u8DB4\u5728\u8F93\u5165\u6846\u4E0A\u76D1\u5DE5\u4E2D\uFF1A"+(I.actionText||"\u5DE5\u4F5C"):"\u8212\u8212\u670D\u670D\u8DB4\u5728\u8F93\u5165\u6846\u7BEE\u5B50\u4E0A\u6652\u592A\u9633\u55B5\uFF5E"):W?(P=W.mood||"happy",le=W.text||le,Ee=W.mood==="celebrating"?"\u2726":W.mood==="oops"?"\u{1F4A6}":""):m!==0&&!je&&(P="terminal",le=m>0?"\u6E9C\u8FBE\u6E9C\u8FBE\u2026\u5411\u53F3\u5DE1\u903B\u8FB9\u6846\u55B5\uFF5E":"\u54D2\u54D2\u54D2\u2026\u5728\u8F93\u5165\u6846\u4E0A\u6563\u6B65\u5DE1\u903B\u4E2D\uFF5E"),$a(P);let Ke=Ae.map(l=>`${l.id}:${l.remindCount||0}:${l.canQuickAction}:${l.elapsedSec||0}`),et=JSON.stringify({h:re,pk:P,dl:le,fx:Ee,b:at,m:I,s:Re,d:c.displayMode,p:c.praiseMode,sk:c.skin||"default",pp:c.pixelProps===!0,mp:J,dr:we&&We,lf:ie>28,wl:m,lb:wt,fl:me,ap:k,pc:Ke,cpo:oe,ab:W?W.id:"",cw:X,am:He,au:Ye>B});if(!e&&et===H)return;H=et;let ga=!1;for(let l of Ae){let f=Oe.get(l.id);(f===void 0||(l.remindCount||0)>f)&&(ga=!0),Oe.set(l.id,l.remindCount||0)}ga&&c.alertSound!==!1&&se.play("CHIME");let ua=It(s).digest+"|"+(Te?"1":"0");if(ua!==ze){ze=ua;let l=wa({surface:"composer",state:s})+ka({surface:"composer",state:s,expanded:Te});l?(D.style.display="",D.innerHTML=l,D.querySelectorAll("[data-gp-anchor-copy]").forEach(f=>{f.addEventListener("mousedown",E=>E.stopPropagation()),f.addEventListener("click",E=>{E.stopPropagation();let K=f.getAttribute("data-gp-anchor-copy")||"";K&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(K).catch(()=>{})})}),D.querySelectorAll("[data-gp-sentinel-copy]").forEach(f=>{f.addEventListener("mousedown",E=>E.stopPropagation()),f.addEventListener("click",E=>{E.stopPropagation();let K=f.getAttribute("data-gp-sentinel-copy")||"";K&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(K).catch(()=>{})})}),D.querySelectorAll("[data-gp-sentinel-snooze]").forEach(f=>{f.addEventListener("mousedown",E=>E.stopPropagation()),f.addEventListener("click",E=>{E.stopPropagation(),ue({type:"sentinelSnooze",durationMs:9e4})})}),D.querySelectorAll("[data-gp-duty-toggle]").forEach(f=>{f.addEventListener("mousedown",E=>E.stopPropagation()),f.addEventListener("click",E=>{E.stopPropagation(),Te=!Te,z(!0)})}),D.querySelectorAll("[data-gp-duty-ack]").forEach(f=>{f.addEventListener("mousedown",E=>E.stopPropagation()),f.addEventListener("click",E=>{E.stopPropagation(),Te=!1,ue({type:"dutyAck"})})})):(D.style.display="none",D.innerHTML="")}let fa=JSON.stringify(Ae);fa!==$e&&($e=fa,Fa(Ae,B,Ce),Ae.length?(n.style.display="",n.innerHTML=Ya({surface:"composer",items:Ae,maxVisible:4,guardState:Ce,nowMs:B}),setTimeout(()=>{a()&&n.querySelectorAll(".gp-card-act.allow.is-cooling").forEach(l=>l.classList.remove("is-cooling"))},_t+20),n.querySelectorAll("[data-gpc-del]").forEach(l=>{l.addEventListener("mousedown",f=>f.stopPropagation()),l.addEventListener("click",f=>{f.stopPropagation();let E=l.getAttribute("data-gpc-del");E&&ue({type:"confirmationDismiss",id:E})})}),n.querySelectorAll("[data-gpc-focus]").forEach(l=>{l.addEventListener("mousedown",f=>f.stopPropagation()),l.addEventListener("click",f=>{f.stopPropagation();let E=l.getAttribute("data-gpc-focus");E&&ue({type:"confirmationFocus",id:E})})}),n.querySelectorAll("[data-gpc-act]").forEach(l=>{l.addEventListener("mousedown",f=>f.stopPropagation()),l.addEventListener("click",f=>{f.stopPropagation();let E=l.getAttribute("data-gpc-id"),K=l.getAttribute("data-gpc-act");if(E&&K){let ta=l.closest(".gp-card")?.getAttribute("data-risk")||"low",Rt=Ha({confId:E,decision:K,riskLevel:ta,nowMs:Date.now(),state:Ce});if(!Rt.allowed){if(Rt.reason==="needs_arm"){let Bt=l.textContent;l.classList.add("is-armed"),l.textContent="\u518D\u70B9\u786E\u8BA4",setTimeout(()=>{!a()||l.disabled||Date.now()>(Ce.armedUntil.get(E)||0)&&(l.classList.remove("is-armed"),l.textContent=Bt)},Ft+30)}return}l.disabled=!0,ue({type:"confirmationAction",id:E,decision:K})}})}),n.querySelectorAll("[data-gpc-card]").forEach(l=>{l.addEventListener("click",f=>{f.stopPropagation();let E=l.getAttribute("data-gpc-card");E&&ue({type:"confirmationFocus",id:E})})}),n.querySelector("[data-gpc-clear]")?.addEventListener("click",l=>{l.stopPropagation(),ue({type:"confirmationDismissAll"})})):(n.style.display="none",n.innerHTML=""));let kt=Y.getActiveSkin();Y.syncRigSkin(!1),Q.style.display=c.pixelProps===!0?"":"none";let St=P==="pat"?"pat.webp":aa[P]||"idle.webp";if(!re&&!we&&!Le&&!ut&&I.status==="celebrating"&&Re.length>0&&P==="celebrating")St="proud.webp";else if(!re&&!we&&!Le&&!ut&&m!==0)St=k%2===0?"running.webp":"happy.webp";else if(!re&&!we&&!Le&&!ut&&!J&&(P==="idle"||P==="bored")){let l=k%16;P==="bored"?St=l===6||l===7||l===14||l===15?"yawn.webp":"hum.webp":St=l===5||l===6?"idle-2.webp":l===11||l===12?"idle-3.webp":l===15?"yawn.webp":"idle.webp"}let $t=!1,ti=(l=>{if(kt!=="default"){let f="skins/"+kt+"/";if(o[f+l])return o[f+l];if(l==="edge_left_peek.webp"&&o[f+"edge_right_peek.webp"])return $t=!0,o[f+"edge_right_peek.webp"];if(l==="mini.webp"){if(o[f+"compact.webp"])return o[f+"compact.webp"];if(o[f+"idle.webp"])return o[f+"idle.webp"]}if(o[f+"idle.webp"])return o[f+"idle.webp"]}return o[l]?o[l]:l==="edge_left_peek.webp"&&o["edge_right_peek.webp"]?($t=!0,o["edge_right_peek.webp"]):l==="mini.webp"?o["compact.webp"]||o["idle.webp"]||"":o["idle.webp"]||Y.resolveSprite(l)})(St),At=I.status==="praising"&&!we&&!re,st=["gp-main"];we&&We?st.push("gp-dragged"):P==="dizzy"||P==="redhot"?st.push("gp-dizzy"):P==="loaf"?st.push("gp-loaf"):P==="floating"?st.push("gp-floating"):m!==0?st.push("gp-walking"):At?st.push("gp-praising"):(re||P==="celebrating"||P==="happy"||P==="coaxed")&&st.push("gp-happy"),wt&&st.push("gp-land"),me!==$t&&st.push("gp-flip-left");let ai='<svg class="gp-pat-hand" viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><path d="M8 16 C8 10 13 6 19 6 C25 6 29 10 29 15 C29 20 25 23 18 23 C12 23 8 20 8 16 Z" fill="#ffe8dc" stroke="#7c3aed" stroke-width="2"/><path d="M13 13 L13 18 M18 12 L18 18 M23 13 L23 18" stroke="#f472b6" stroke-width="1.8" stroke-linecap="round"/></svg>',ii=Re.length?Re.slice(0,4).map((l,f)=>{let E=l.status==="praised"||At&&!l.active,K=E?"chibi/f16.webp":ya[l.status]||"chibi/f8.webp",Et=E?"happy.webp":aa[l.status]||"thinking.webp",ta=kt!=="default"?o["skins/"+kt+"/"+K]||Y.resolveSprite(Et)||o[K]||"":o[K]||"",Rt=(l.role?l.role+": ":"")+(l.actionText||""),Bt=f===0&&W?.subagentLine?W.subagentLine:"";return'<div class="gp-chibi-wrap" title="'+q(Rt)+'">'+(Bt?'<div class="gp-chibi-say">'+q(Bt)+"</div>":"")+'<div class="gp-chibi-tip">'+q(l.actionText||l.role)+'</div><div class="gp-chibi '+(E?"gp-praised":"")+'" style="animation-delay:'+(f*.2).toFixed(2)+'s">'+(E?ai+'<span class="gp-sub-heart">\u2665</span>':"")+'<img src="'+ta+'" alt="sub" /></div></div>'}).join(""):"",Jt=!we&&!re&&!Le&&I.status==="celebrating"&&c.tokenReport!==!1&&!!I.turnTokenReport,Dt=!we&&!re&&!Le&&I.status==="waiting_approval",Zt=!!(W&&!we&&!re&&!Le&&!Dt),ni=!oe&&(we&&We||re||Le||At||Jt||Dt||Zt),ea=At&&!we&&!re&&!Le?I.praiseLine||"\u8F9B\u82E6\u5566\uFF5E\u6478\u6478\u5934\u5938\u5956\u55B5\u2726":Dt?I.actionText||"\u23F3 \u6709\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85 Allow/Reject \u5BA1\u6279\u786E\u8BA4\u55B5\uFF01":Zt?W.text:Jt?I.turnTokenReport:re&&x?.memory?.quip&&Math.random()<.35?x.memory.quip:le,si=Jt||typeof ea=="string"&&ea.indexOf("\u{1F4CA}")>=0?"token":Dt||P==="tired"||P==="redhot"||P==="dizzy"||I.status==="error"?"warn":re||At||P==="pat"||P==="coaxed"||P==="praising"||P==="happy"?"praise":"soft";if(ni){rt();let l=w.style.display==="none",f=ha(ea);w.style.display="",w.setAttribute("data-mood",si),T.textContent!==f&&(T.textContent=f,T.title=f);let E=Zt&&Array.isArray(W?.chips)?W.chips:[];E.length?(ce.style.display="",ce.innerHTML=E.map(K=>'<button type="button" class="gp-chip" data-amb-id="'+q(W.id)+'" data-amb-label="'+q(K.label)+'" data-amb-intent="'+q(K.intent||K.label)+'">'+q(K.label)+"</button>").join(""),ce.querySelectorAll(".gp-chip").forEach(K=>{K.addEventListener("mousedown",Et=>{Et.stopPropagation()}),K.addEventListener("click",Et=>{Et.stopPropagation(),se.unlock(),se.play("CHIME"),K.disabled=!0,ue({type:"ambientChip",utteranceId:K.getAttribute("data-amb-id")||"",chipLabel:K.getAttribute("data-amb-label")||"",chipIntent:K.getAttribute("data-amb-intent")||""})})})):(ce.style.display="none",ce.innerHTML=""),l&&(w.style.animation="none",w.offsetWidth,w.style.animation="")}else w.style.display="none",ce.style.display="none",ce.innerHTML="";let ma=JSON.stringify({subs:Re,isPraising:At,subSay:W?.subagentLine||"",skin:kt});ma!==Qe&&(Qe=ma,Re.length?(u.style.display="",u.innerHTML=ii):(u.style.display="none",u.innerHTML="")),y.className=st.join(" "),G.style.display=ie>12||we&&We?"none":"",we&&We||(S.style.display!=="none"&&(S.style.display="none"),O.style.display!==""&&(O.style.display=""));let ba=kt+":"+St;ba!==Ge&&(Ge=ba,O.src=ti),Ee?(Z.style.display="",Z.textContent=Ee):Z.style.display="none",we&&We?y.style.transform="rotate("+Y.getDragTiltDeg().toFixed(1)+"deg) scale(1.04)":y.style.transform=""},ra=function(){if(Lt&&clearTimeout(Lt),!a())return;let e=Ua(x?.settings?.bubbleActivity||"normal");Lt=setTimeout(()=>{if(!a()){De();return}try{let c=Date.now(),j=x?.main||{},B=x?.settings||{};if(B.displayMode==="desktop")return;if(B.staticFocusMode){m!==0&&(m=0,z(!0));return}if(!(!Pt(c)&&Xa({isDragging:Y.isDragging(),isDropping:de>c,isSleeping:j.status==="sleeping",isChatOpen:oe,isWaitingReply:X,isApprovalActive:j.status==="waiting_approval",isAgentBusy:!!(j.active&&j.status!=="idle"&&j.status!=="bored"),isContextMenuOpen:!1,isHiddenByBlacklist:!1,isSettingsOpen:Tt()}))){j.active&&m!==0&&(m=0,z(!0));return}if(pe>c||c<ne||ie>28||J||c-i<1e4)return;if(Math.random()<.25){i=c;let Re=Math.max(40,(be?.clientWidth||500)-96),Ae=fe>Re*.65?-1:fe<36?1:Math.random()<.5?-1:1;m=Ae,me=Ae>0;let he=Math.round(32+Math.random()*68),Be=Math.max(18,Math.min(Re,fe+Ae*he)),re=fe-Be;_e&&(clearInterval(_e),_e=null),it&&(clearTimeout(it),it=null),z(!0),d.style.transition="transform 1.85s cubic-bezier(0.22, 1, 0.36, 1)",d.style.transform="translate3d("+re.toFixed(1)+"px,0,0)",_e=setInterval(()=>{if(!a()||m===0||Y.isDragging()){clearInterval(_e),_e=null;return}k++,z(!1)},240),it=setTimeout(()=>{if(it=null,_e&&(clearInterval(_e),_e=null),!a()){De();return}!Y.isDragging()&&m!==0&&(fe=Be,d.classList.add("gp-no-trans"),d.style.transition="",d.style.transform="",d.offsetHeight,d.classList.remove("gp-no-trans")),m=0,z(!0)},1900)}else{i=c;let Re=B.tonePreset||"catgirl",Ae=Ht[Re]||Ht.catgirl,he=Wa(Ae,xe);xe={lastLine:he.text,lastPose:he.pose},qe(he.pose||"happy",he.text,5600,"\u266A")}}finally{ra()}},e)},xt=function(){if(a())try{ue({type:"pageTelemetry",...ia()})}catch{}},De=function(){if(!la){la=!0;try{Lt&&clearTimeout(Lt)}catch{}try{te&&clearTimeout(te)}catch{}try{Ze&&clearTimeout(Ze)}catch{}try{Ue&&clearTimeout(Ue)}catch{}try{$&&clearTimeout($)}catch{}try{A&&clearTimeout(A)}catch{}try{h&&clearTimeout(h)}catch{}try{it&&clearTimeout(it)}catch{}try{_e&&clearInterval(_e)}catch{}try{clearInterval(Ja)}catch{}try{clearInterval(Za)}catch{}try{clearInterval(ei)}catch{}try{window.removeEventListener("focus",xt)}catch{}try{window.removeEventListener("blur",xt)}catch{}try{Mt.destroy()}catch{}try{Y.cleanup()}catch{}try{Ct&&clearTimeout(Ct)}catch{}try{pa.disconnect()}catch{}try{Me&&Me.removeEventListener("input",Wt,!0)}catch{}try{d.removeAttribute("data-gp-live"),d.remove()}catch{}if(a()){try{document.getElementById(ht)?.remove()}catch{}try{document.getElementById(Nt)?.remove()}catch{}}}};if(window.__geminiComposerPet&&window.__geminiComposerPet.version===Yt)return window.__geminiComposerPet.setState(p),"already-mounted";try{window.__geminiComposerPet?.destroy?.()}catch{}try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(e=>{e.removeAttribute("data-gp-live"),e.remove()})}catch{}let r="gp-"+Math.random().toString(36).slice(2)+"-"+Date.now();window.__geminiComposerPetInst=r;let a=()=>window.__geminiComposerPetInst===r,o=t||{},v=[];setTimeout(()=>{try{for(let e of Object.values(o)){let c=new Image;c.src=e,typeof c.decode=="function"&&c.decode().catch(()=>{}),v.push(c)}}catch{}},80);let b=document.getElementById(Nt);b||(b=document.createElement("style"),b.id=Nt,document.head.appendChild(b)),b.textContent=Sa;let d=document.createElement("div");d.id="ag-gemini-pet-dock",d.setAttribute("data-ag-no-i18n",""),d.setAttribute("data-ag-owned","1"),d.setAttribute("data-gp-live","1"),d.setAttribute("data-gp-inst",r);let w=document.createElement("div");w.className="gp-toast",w.style.display="none",w.innerHTML='<div class="gp-toast-row"><span class="gp-toast-dot"></span><span class="gp-toast-txt"></span></div>';let T=w.querySelector(".gp-toast-txt"),M=document.createElement("div");M.className="gp-stage";let u=document.createElement("div");u.className="gp-chibis",u.style.display="none";let y=document.createElement("div");y.className="gp-main",y.title="\u6309\u4F4F\u62D6\u62FD(\u677E\u624B\u81EA\u7136\u4E0B\u843D \xB7 \u6447\u6643\u4F1A\u6655) \xB7 \u5355\u51FB\u8DA3\u5473\u52A8\u4F5C \xB7 \u53CC\u51FB\u6478\u5934 \xB7 \u53F3\u952E\u5207\u6362\u8DB4\u7740/\u7AD9\u7ACB";let G=document.createElement("div");G.className="gp-shadow";let O=document.createElement("img");O.alt="Gemini \u5A18";let S=document.createElement("div");S.className="gp-rig",S.style.display="none";let F=document.createElement("img");F.className="gp-rig-tail";let N=document.createElement("img");N.className="gp-rig-legl";let V=document.createElement("img");V.className="gp-rig-legr";let L=document.createElement("img");L.className="gp-rig-body",S.appendChild(F),S.appendChild(N),S.appendChild(V),S.appendChild(L);let Q=Da({onHop:()=>{se.play("CHIME"),ue({type:"interaction",kind:"props"}),qe("happy","\u50CF\u7D20\u5C0F\u4F19\u4F34\u548C\u5C0F\u4ED9\u4EBA\u638C\u4E5F\u5728\u8F93\u5165\u6846\u966A\u7740\u4E3B\u4EBA\u55B5\u2726",2400,"\u2726")}}),D=document.createElement("div");D.className="gp-sentinel-slot",D.style.display="none";let n=document.createElement("div");n.className="gp-stack",n.style.display="none";let C='<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 13V3.5M8 3.5L3.8 7.7M8 3.5L12.2 7.7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',g=document.createElement("div");g.className="gp-chat-pop",g.style.display="none",g.innerHTML='<div class="gp-chat-head"><span class="gp-chat-title"><span class="gp-chat-dot"></span><span class="gp-chat-name">\u539F\u7248\u732B\u5A18</span><span class="gp-chat-aff"></span></span><button type="button" class="gp-chat-close" title="\u6536\u8D77 (Esc)" aria-label="\u6536\u8D77">\xD7</button></div><div class="gp-chat-body">\u70B9\u6211\u804A\u804A\u8FD1\u51B5\uFF0C\u6216\u76F4\u63A5\u8F93\u5165 <code class="gp-cmd">/pat</code> <code class="gp-cmd">/loaf</code> <code class="gp-cmd">/sleep</code></div><form class="gp-chat-form"><input class="gp-chat-input" type="text" placeholder="\u8DDF Gemini \u5A18\u8BF4\u70B9\u5565..." /><button class="gp-chat-send" type="submit" title="\u53D1\u9001" aria-label="\u53D1\u9001">'+C+"</button></form>";let Ne=g.querySelector(".gp-chat-name"),U=g.querySelector(".gp-chat-aff"),_=g.querySelector(".gp-chat-body"),ke=g.querySelector(".gp-chat-input"),ot=g.querySelector(".gp-chat-form"),ee=g.querySelector(".gp-chat-send");for(let e of["mousedown","click","dblclick","contextmenu"])g.addEventListener(e,c=>{c.stopPropagation()});g.addEventListener("keydown",e=>{e.key==="Escape"&&!e.isComposing&&oe&&(e.preventDefault(),e.stopPropagation(),Xt(!1))}),ke?.addEventListener("input",tt);let Z=document.createElement("span");Z.className="gp-fx",Z.style.display="none";let ce=document.createElement("div");ce.className="gp-chips",ce.style.display="none",w.appendChild(ce);let pt=!1,gt="",ye="",te=null;w.addEventListener("mouseenter",()=>{pt=!0}),w.addEventListener("mouseleave",()=>{pt=!1}),y.appendChild(G),y.appendChild(O),y.appendChild(S),y.appendChild(Z),M.appendChild(u),M.appendChild(Q),M.appendChild(y),d.appendChild(D),d.appendChild(n),d.appendChild(g),d.appendChild(w),d.appendChild(M);let Ge="",Qe="",$e="",ze="",Te=!1,Oe=new Map,Ce=Oa(),x=p,se=ja({isEnabled:()=>x?.settings?.soundEnabled!==!1}),oe=!1,Se="",ae="",X=!1,Fe="",xe={lastLine:"",lastPose:""},pe=0,$=null,at=!1,fe=54,ie=0,J="",R="",Je="",Pe="",ne=0,Ue=null,He="",lt="",Ye=0,h=null,m=0,de=0,A=null,me=!1,H="",be=null,Me=null,Xe=[],i=Date.now(),k=0,ge=600,ft="",vt=0,Ze=null,it=null,_e=null,nt=null,jt=null,Gt=!1,na=0,Y=null,yt=null;w.addEventListener("mousedown",e=>{e.stopPropagation(),yt={x:e.clientX,y:e.clientY}}),w.addEventListener("click",e=>{if(e.stopPropagation(),!(Y.isDragging()||x?.main?.status==="waiting_approval")){if(yt&&Math.hypot(e.clientX-yt.x,e.clientY-yt.y)>=5){yt=null;return}yt=null,Xt(!oe)}}),g.addEventListener("mousedown",e=>e.stopPropagation()),g.addEventListener("click",e=>e.stopPropagation()),g.querySelector(".gp-chat-close")?.addEventListener("click",e=>{e.stopPropagation(),Xt(!1)}),ot?.addEventListener("submit",e=>{e.preventDefault(),e.stopPropagation();let c=String(ke?.value||"").trim();!c||X||(se.unlock(),X=!0,Fe="",m!==0&&(_e&&(clearInterval(_e),_e=null),it&&(clearTimeout(it),it=null),m=0,d.style.transition="",d.style.transform=""),h&&(clearTimeout(h),h=null),He="",lt="",Ye=0,ee&&(ee.disabled=!0),_&&(_.innerHTML='<div class="gp-chat-q">\u6211: '+q(c)+'</div><div class="gp-chat-a" data-gp-stream="1">\u2026</div>',_.scrollTop=_.scrollHeight),ke&&(ke.value=""),tt(),z(!0),ue({type:"chatSend",sessionId:Se||void 0,message:c}))}),Y=Ba({dock:d,mainEl:y,mainImgEl:O,shadowEl:G,rigEl:S,rigTailEl:F,rigLegLEl:N,rigLegREl:V,rigBodyEl:L,toastEl:w,toastTxtEl:T,fxEl:Z,sprites:o,getState:()=>x,isAlive:a,getCustomRight:()=>fe,setCustomRight:e=>{fe=e},getCustomLift:()=>ie,setCustomLift:e=>{ie=e},getManualPose:()=>J,setManualPose:e=>{J=e},getFlipLeft:()=>me,setFlipLeft:e=>{me=e},setWalkingDir:e=>{m=e},getCurrentAnchor:()=>be,setLastActivityAt:e=>{i=e},getLastMainFile:()=>Ge,setLastMainFile:e=>{Ge=e},getQuotaInfo:()=>nt,render:e=>z(e),setTempReaction:qe,triggerHeadpat:Ka,onSound:e=>se.play(e),onInteraction:(e,c)=>ue({type:"interaction",kind:e,detail:c}),onAmbientPoke:e=>ue({type:"ambientPoke",kind:e}),isAiActive:()=>Pt(),onLandBounce:e=>{se.play("BOING"),A&&(clearTimeout(A),A=null),de=Date.now()+e,z(!0),A=setTimeout(()=>{A=null,de=0,a()&&z(!0)},e+20)}});let Mt=za({findAnchor:Ea,isConnected:()=>d.isConnected,mountToAnchor:Va,debounceMs:120}),mt=null;mt=Na({getState:()=>x,sendCmd:ue,getQuotaThreshold:oa,getQuotaInfo:()=>nt,reEvaluateQuota:()=>{Gt=!1,jt&&Kt(jt)},getManualPose:()=>J,setManualPose:e=>{J=e,ie=0},resetPetPosition:()=>{fe=54,ie=0,J="",R="",ne=0},render:e=>z(e)});let Ja=setInterval(()=>{if(!a()){De();return}if((x?.settings||{}).displayMode==="desktop"||Y.isDragging()||Pt()||oe||pe>Date.now()||Date.now()<ne||J)return;((x?.main?.status||"idle")==="idle"||m!==0)&&(k++,z(!1))},850),Lt=null;ra();let Ct=null,pa=new MutationObserver(()=>{if(!a()){De();return}d.isConnected||Mt.scheduleProbe("dom_mutation"),!Ct&&(Ct=setTimeout(()=>{if(Ct=null,!a()){De();return}sa(),!d.isConnected&&Mt.probe("dom_mutation")&&z(!0),!Y.isDragging()&&Tt()&&mt.ensureSettingsMounted()},120))});pa.observe(document.body,{childList:!0,subtree:!0});async function Vt(){let e=await Ma();e&&Kt(e)}let Za=setInterval(()=>{if(!a()){De();return}Vt()},15e3);setTimeout(()=>{if(!a()){De();return}Vt()},1500);let ei=setInterval(xt,2500);window.addEventListener("focus",xt),window.addEventListener("blur",xt),setTimeout(xt,600);let la=!1,ca=0,da=0;return window.__geminiComposerPet={version:Yt,setState(e){if(!a()){De();return}if(Y.isDragging()){x=e;return}x=e;let c=Date.now();e?.visionResult?.ts&&e.visionResult.ts!==ca?(ca=e.visionResult.ts,qe("vision",e.visionResult.text,8e3,"\u{1F440}")):e?.energy?.breakDue&&c-da>6e5?(da=c,qe("pomodoro","\u4E3B\u4EBA\u5DF2\u7ECF\u8FDE\u7EED\u4E13\u6CE8 "+e.energy.workMinutes+" \u5206\u949F\u5566\uFF0C\u8D77\u8EAB\u559D\u53E3\u6C34\u4F38\u4E2A\u61D2\u8170\u55B5\u{1F4A7}",7500,"\u{1F4A7}")):z(!1),Tt()&&mt.ensureSettingsMounted()},setPose(e){return J=e||"",ie=0,z(!0),J},playAction(e){return e==="drink"?qe("drink","\u5428\u5428\u5428\uFF5E\u8865\u6EE1\u80FD\u91CF\u7EE7\u7EED\u5E72\u6D3B\uFF01",3200,"\u{1F4A7}"):e==="stretch"?qe("stretch","\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726"):e==="dizzy"?qe("dizzy","\u55B5\u545C\u545C\u2026\u6655\u5934\u8F6C\u5411\u4E86 >_<",3600,"\u{1F4AB}"):e==="loaf"?(J="loaf",ie=0,R="",ne=0,z(!0)):e==="stand"&&(fe=54,J="",ie=0,R="",ne=0,Y.setShakeScore(0),d.style.transform="",d.style.transition="",z(!0)),!0},mountSettings(){return mt.ensureSettingsMounted()},checkQuota(e){return e?Kt(e):Vt().then(()=>nt)},onChatEvent(e){if(!(!a()||!e||typeof e!="object")){if(e.type==="start"){!Se&&e.sessionId&&(Se=e.sessionId),e.requestId&&(ae=e.requestId);return}if(!(e.sessionId&&Se&&e.sessionId!==Se)&&!(e.requestId&&ae&&e.requestId!==ae)){if(e.type==="mood"&&e.mood)qt(e.mood,Fe||"\u2026",6500),se.play(e.mood==="redhot"||e.mood==="puffed"?"ANGRY":"CHIME");else if(e.type==="delta"&&e.text){if(Fe+=e.text,_){let c=_.querySelector('[data-gp-stream="1"]');c?c.textContent=Fe:_.textContent=Fe,_.scrollTop=_.scrollHeight}}else if(e.type==="done"){X=!1,ee&&(ee.disabled=!1);let c=String(e.text||Fe||"").trim();if(_&&c){let j=_.querySelector('[data-gp-stream="1"]');j?j.textContent=c:_.textContent=c,_.scrollTop=_.scrollHeight}e.mood&&c?qt(e.mood,c,5600):z(!0),se.play("SPARKLE")}else if(e.type==="error"){if(X=!1,ee&&(ee.disabled=!1),_){let c=_.querySelector('[data-gp-stream="1"]');c?c.textContent="\u521A\u521A\u8D70\u795E\u4E86\u4E00\u4E0B\uFF0C\u518D\u8BF4\u4E00\u904D\u597D\u4E0D\u597D\u55B5~":_.textContent="\u521A\u521A\u8D70\u795E\u4E86\u4E00\u4E0B\uFF0C\u518D\u8BF4\u4E00\u904D\u597D\u4E0D\u597D\u55B5~",_.scrollTop=_.scrollHeight}qt("","",0)}}}},getTelemetry(){return ia()},tryClickApproval(e,c="approval"){return qa(e,c)},getDebugState(){return{version:Yt,spriteCount:Object.keys(o).length,dockCount:document.querySelectorAll("#ag-gemini-pet-dock").length,customRightPx:fe,customLiftPx:ie,manualPose:J,tempMood:R,shakeScore:Y.getShakeScore(),dragging:Y.isDragging(),quotaInfo:nt,sentinel:Mt.getSnapshot()}},destroy:De},z(!0),Tt()&&mt.ensureSettingsMounted(),"mounted"}catch(r){return"err:"+String(r&&r.stack?r.stack:r)}}if(typeof window<"u"&&window.__GP_BOOT_STATE__){let t=fi(window.__GP_BOOT_SPRITES__,window.__GP_BOOT_STATE__);window.__GP_BOOT_RESULT__=t}})();
