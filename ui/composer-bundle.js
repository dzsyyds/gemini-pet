(()=>{function L(t){return String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ha(t){return String(t||"").replace(/\s*✦+/g,"").trim()}var va={idle:"\u5F85\u673A\u6478\u9C7C",bored:"\u65E0\u804A\u6643\u60A0",sleeping:"\u6253\u76F9\u4F11\u7720",thinking:"\u601D\u8003\u89C4\u5212",reading:"\u9605\u8BFB\u8D44\u6599",writing:"\u7F16\u5199\u4EE3\u7801",terminal:"\u8FD0\u884C\u7EC8\u7AEF",searching:"\u8054\u7F51\u68C0\u7D22",browser:"\u64CD\u63A7\u7F51\u9875",delegating:"\u6307\u6325\u5B50\u4EE3\u7406",celebrating:"\u5E86\u795D\u80DC\u5229",praising:"\u6478\u5934\u5938\u5938",praised:"\u88AB\u6478\u5934\u4E2D",waiting:"\u7B49\u4F60\u56DE\u5E94",waiting_approval:"\u7B49\u5F85\u5BA1\u6279",error:"\u9047\u5230\u5F02\u5E38",loaf:"\u8DB4\u7740\u5C0F\u61A9",floating:"\u53CD\u91CD\u529B\u6D6E\u7A7A",drink:"\u559D\u6C34\u5145\u80FD",stretch:"\u4F38\u61D2\u8170\u4E2D",tired:"\u7535\u91CF\u544A\u6025",happy:"\u5F00\u5FC3\u96C0\u8DC3",proud:"\u5F97\u610F\u6D0B\u6D0B",puffed:"\u9F13\u8138\u50B2\u5A07",coaxed:"\u987A\u6BDB\u54C4\u597D",yawn:"\u72AF\u56F0\u6253\u54C8\u6B20",surprised:"\u5413\u4E86\u4E00\u8DF3",dizzy:"\u6655\u5934\u8F6C\u5411",redhot:"\u70B8\u6BDB\u7EA2\u6E29",forgiven:"\u52C9\u5F3A\u539F\u8C05",sulk:"\u59D4\u5C48\u6487\u5634",listening:"\u8BA4\u771F\u8046\u542C",vision:"\u770B\u5C4F\u5E55\u4E2D",pomodoro:"\u559D\u8336\u4F11\u606F"},ta={idle:"idle.webp",bored:"hum.webp",sleeping:"sleeping.webp",thinking:"thinking.webp",reading:"reading.webp",writing:"typing-bongo.webp",terminal:"running.webp",searching:"searching.webp",browser:"searching.webp",delegating:"delegating.webp",celebrating:"celebrate-confetti.webp",praising:"happy.webp",waiting:"asking.webp",waiting_approval:"approval-wave.webp",error:"oops.webp",loaf:"loaf.webp",floating:"float.webp",tired:"tired.webp",drink:"drink.webp",stretch:"stretch.webp",yawn:"yawn.webp",puffed:"puffed.webp",coaxed:"coaxed.webp",proud:"proud.webp",happy:"happy.webp",listening:"listening.webp",surprised:"surprised.webp",dizzy:"dizzy.webp",redhot:"redhot.webp",forgiven:"forgiven.webp",sulk:"sulk.webp",vision:"vision-peek.webp",pomodoro:"pomodoro-tea.webp",pat:"pat.webp",compact:"compact.webp",dangle1:"dangle-1.webp",dangle2:"dangle-2.webp"},ya={idle:"chibi/f0.webp",celebrating:"chibi/f1.webp",praised:"chibi/f16.webp",sleeping:"chibi/f2.webp",terminal:"chibi/f4.webp",reading:"chibi/f7.webp",thinking:"chibi/f8.webp",writing:"chibi/f10.webp",delegating:"chibi/f11.webp",searching:"chibi/f13.webp",browser:"chibi/f13.webp",waiting:"chibi/f0.webp",error:"chibi/f15.webp",loaf:"chibi/f19.webp"};var xa=`
.gp-sentinel-slot{display:flex;flex-direction:column;align-items:flex-end;gap:4px;max-width:min(320px,100%);box-sizing:border-box;pointer-events:none;}
.gp-sentinel-row{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px;align-items:center;max-width:100%;margin-bottom:6px;box-sizing:border-box;pointer-events:none;}
.gp-sentinel-dot{width:6px;height:6px;border-radius:999px;background:var(--pet-accent,#8FA2FF);flex:0 0 auto;}
.gp-sentinel-dot.is-warn{background:#fbbf24;}
.gp-sentinel-dot.is-alert{background:#f87171;}
.gp-sentinel-dot.is-accent{background:var(--pet-accent,#8FA2FF);}
.gp-sentinel-sweat{display:inline-flex;align-items:center;gap:7px;padding:7px 12px;border-radius:12px;font-size:12.5px;font-weight:450;line-height:1.45;letter-spacing:0.2px;background:rgba(20,22,34,.92);color:#F3F5FB;border:1px solid rgba(255,255,255,.11);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 8px 20px -6px rgba(0,0,0,.48);pointer-events:none;}
.gp-sentinel-pill{display:inline-flex;flex-wrap:wrap;align-items:center;gap:6px;max-width:min(320px,100%);padding:7px 12px;border-radius:12px;font-size:12.5px;font-weight:450;line-height:1.45;letter-spacing:0.2px;background:rgba(20,22,34,.92);color:#F3F5FB;border:1px solid rgba(255,255,255,.11);box-sizing:border-box;overflow:hidden;pointer-events:auto;box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 8px 20px -6px rgba(0,0,0,.48);}
.gp-sentinel-pill.amnesia{flex-direction:column;align-items:flex-start;gap:6px;}
.gp-sentinel-pill.alert{border-color:rgba(248,113,113,.38);}
.gp-sentinel-head{display:flex;align-items:center;gap:7px;white-space:nowrap;}
.gp-sentinel-title{white-space:nowrap;}
.gp-sentinel-anchors{display:flex;flex-wrap:wrap;gap:5px;max-width:100%;}
.gp-sentinel-btn{border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.07);color:#e4e4e7;border-radius:7px;padding:2px 7px;font-size:11px;font-weight:500;line-height:1.35;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;box-sizing:border-box;cursor:pointer;}
.gp-sentinel-btn:hover{background:rgba(255,255,255,.15);border-color:rgba(255,255,255,.22);color:#ffffff;}
.gp-debrief-card{background:rgba(20,22,34,.94);color:#F3F5FB;border:1px solid rgba(255,255,255,.11);border-radius:12px;padding:9px 12px;font-size:12.5px;line-height:1.45;box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 8px 20px -6px rgba(0,0,0,.48);pointer-events:auto;max-width:min(320px,100%);box-sizing:border-box;}
.gp-debrief-card[data-sev="alert"]{border-color:rgba(248,113,113,.45);}
.gp-debrief-card[data-sev="warn"]{border-color:rgba(251,191,36,.4);}
.gp-debrief-head{display:flex;align-items:center;gap:7px;margin-bottom:4px;font-size:12px;font-weight:600;color:#F3F5FB;}
.gp-debrief-actions{display:flex;align-items:center;gap:6px;margin-top:7px;}
.gp-debrief-tl{margin:6px 0 0;padding:6px 0 0 14px;border-top:1px solid rgba(255,255,255,.10);font-size:11px;color:#a1a1aa;max-height:120px;overflow-y:auto;}
.gp-debrief-tl li{margin-bottom:2px;}
`;function aa(t,{includeParent:r=!1}={}){let s=String(t||"").trim();if(!s)return"";let a=s.includes("\\")?"\\":"/",n=s.split(/[\\/]+/).filter(Boolean);return n.length===0?s:!r||n.length===1?n[n.length-1]:`${n[n.length-2]}${a}${n[n.length-1]}`}function Rt(t){let r=t||{},s=r.sentinel?.loop||{},a=r.sentinel?.context||{},n=r.duty||{},g=(r.settings||{}).compactNotify!==!1,l=a.state==="HEAVY"||a.state==="FATIGUED",y=g&&a.state==="AMNESIA_WINDOW",E=Array.isArray(a.anchors)?a.anchors.slice(0,3):[],P=s.state==="ALERT",u=n.state==="DEBRIEF_READY"&&!!n.say,h=Array.isArray(n.timeline)?n.timeline.slice(0,8):[];return{showSweat:l,showAmnesia:y,anchors:E,showLoopAlert:P,loopDiagnosis:String(s.diagnosis||s.say||"\u68C0\u6D4B\u5230\u91CD\u590D\u62A5\u9519\u6253\u8F6C"),loopTarget:String(s.target||""),showDebrief:u,debriefSay:String(n.say||""),debriefSeverity:String(n.severity||"info"),timeline:h,digest:[l?1:0,y?1:0,E.join(","),P?s.digest||"1":"0",u?n.digest||n.say:"0"].join("|")}}function wa({surface:t="desktop",state:r}={}){let s=Rt(r);if(!s.showSweat&&!s.showAmnesia&&!s.showLoopAlert)return"";let a=['<div class="gp-sentinel-row" data-surface="'+L(t)+'">'];if(s.showSweat&&a.push('<span class="gp-sentinel-sweat" aria-hidden="true"><span class="gp-sentinel-dot"></span><span>\u4E0A\u4E0B\u6587\u504F\u91CD</span></span>'),s.showAmnesia){let n=new Map;for(let g of s.anchors){let l=aa(g);n.set(l,(n.get(l)||0)+1)}let b=s.anchors.map(g=>{let l=aa(g),y=aa(g,{includeParent:(n.get(l)||0)>1});return'<button type="button" class="gp-sentinel-btn" data-gp-anchor-copy="'+L(g)+'" title="'+L(g)+'">'+L(y)+"</button>"}).join("");a.push('<div class="gp-sentinel-pill amnesia" data-gp-sentinel="amnesia"><div class="gp-sentinel-head"><span class="gp-sentinel-dot is-warn" aria-hidden="true"></span><span class="gp-sentinel-title">\u521A\u538B\u7F29\u8FC7</span></div>'+(b?'<div class="gp-sentinel-anchors">'+b+"</div>":"")+"</div>")}return s.showLoopAlert&&a.push('<div class="gp-sentinel-pill alert" data-gp-sentinel="loop"><span class="gp-sentinel-dot is-alert" aria-hidden="true"></span><span>'+L(s.loopDiagnosis.slice(0,32))+'</span><button type="button" class="gp-sentinel-btn" data-gp-sentinel-copy="'+L(s.loopDiagnosis)+'">\u590D\u5236</button><button type="button" class="gp-sentinel-btn" data-gp-sentinel-snooze="1">\u7A0D\u540E</button></div>'),a.push("</div>"),a.join("")}function ka({surface:t="desktop",state:r,expanded:s=!1}={}){let a=Rt(r);if(!a.showDebrief)return"";let n=s&&a.timeline.length?'<ul class="gp-debrief-tl">'+a.timeline.map(g=>"<li>"+L(g.text||g.type||"")+"</li>").join("")+"</ul>":"",b=a.timeline.length?'<button type="button" class="gp-sentinel-btn" data-gp-duty-toggle="1">'+(s?"\u6536\u8D77\u6D41\u6C34":"\u5C55\u5F00\u6D41\u6C34("+a.timeline.length+")")+"</button>":"";return'<div class="gp-debrief-card" data-surface="'+L(t)+'" data-sev="'+L(a.debriefSeverity)+'"><div class="gp-debrief-head"><span class="gp-sentinel-dot is-accent" aria-hidden="true"></span><span>\u79BB\u5EA7\u4EA4\u63A5\u73ED</span></div><div>'+L(a.debriefSay)+'</div><div class="gp-debrief-actions">'+b+'<button type="button" class="gp-sentinel-btn" data-gp-duty-ack="1">\u77E5\u9053\u4E86</button></div>'+n+"</div>"}var It="ag-gemini-pet-composer-css",Sa=`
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
`;var bt="ag-gemini-pet-settings-sec",ri=new Set(["Appearance","\u5916\u89C2","\u5916\u89C0","\u5916\u89B3","General","\u901A\u7528","\u4E00\u822C"]);function Ea(){let t=Array.from(document.querySelectorAll('[data-testid="agent-input-box"] .surface-composer-card')).filter(a=>!a.closest('[data-testid="subagent-tab-conversation"]')),r=t.find(a=>a.offsetWidth>0&&a.offsetHeight>0);if(r||t[0])return r||t[0];let s=Array.from(document.querySelectorAll('[data-testid="agent-input-box"]')).filter(a=>!a.closest('[data-testid="subagent-tab-conversation"]'));return s.find(a=>a.offsetWidth>0&&a.offsetHeight>0)||s[0]||null}function Ta(t){return t?t.closest('[data-testid="agent-input-box"]')||t:null}function Et(){return!!document.querySelector('[role="dialog"]')}function Pa(){let t=null;for(let a of document.querySelectorAll('[role="dialog"] h2'))if(ri.has((a.textContent||"").trim())&&(t=a.closest("div.p-6")||a.parentElement?.parentElement,t))break;if(!t)return null;let r=Array.from(t.querySelectorAll("div.space-y-2")).filter(a=>!a.id.startsWith("ag-cs-")&&a.id!==bt&&!a.parentElement?.closest("div.space-y-2")),s=r[r.length-1];return{panel:t,mountParent:s?.parentElement||t}}async function Ma(){try{let t=null;return typeof window.agPulseHost?.getMetrics=="function"&&(t=await window.agPulseHost.getMetrics({force:!1}).catch(()=>null)),!t&&typeof window.__agPrismMetricsBridge?.getMetrics=="function"&&(t=await window.__agPrismMetricsBridge.getMetrics({force:!1}).catch(()=>null)),t}catch{return null}}var pi=/^(Allow|Allow Once|Always Allow|Approve|Accept|Accept all|Proceed|Run|Run command|Confirm|允许|仅此次允许|始终允许|同意|批准|继续执行|运行|执行|确定|确认)(\s.*)?$/i,Aa=/^(Always Allow|始终允许)(\s.*)?$/i,li=/^(Reject|Deny|Decline|Cancel|Skip|拒绝|取消|跳过)(\s.*)?$/i,ci=/^Cancel\s*\(Ctrl/i,di=/^(Proceed|Proceed with plan|Approve plan|Accept plan|批准方案|同意方案|确认执行|继续执行)$/i;function ct(t){return(t?.textContent||t?.getAttribute?.("aria-label")||t?.getAttribute?.("title")||"").replace(/\s+/g," ").trim()}function La(t){if(!t||t.disabled||t.getAttribute?.("aria-disabled")==="true"||t.closest("#ag-gemini-pet-dock")||t.closest('[role="dialog"]')||t.closest(".agy-aux-tab")||t.closest('[data-testid="background-task-row"]'))return!1;let r=t.getBoundingClientRect();return r.width>8&&r.height>8}function Ca(){try{let t=Array.from(document.querySelectorAll('button, [role="button"]')).filter(La),r=t.filter(b=>pi.test(ct(b))),s=t.filter(b=>{let g=ct(b);return li.test(g)&&!ci.test(g)}),a=new Map;for(let b of r){let g=b.parentElement,l=g?.parentElement,y=l&&l!==document.body&&l!==document.documentElement?l:null,E=(g?s.find(u=>g.contains(u)):null)||(y?s.find(u=>y.contains(u)):null);if(!E)continue;let P=a.get(E);(!P||Aa.test(ct(P.allowBtn))&&!Aa.test(ct(b)))&&a.set(E,{allowBtn:b,rejectBtn:E})}let n=Array.from(a.values());if(n.length===1)return{found:!0,unique:!0,allowBtn:n[0].allowBtn,rejectBtn:n[0].rejectBtn,allowLabel:ct(n[0].allowBtn).slice(0,24),rejectLabel:ct(n[0].rejectBtn).slice(0,24)};if(n.length>1)return{found:!0,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}catch{}return{found:!1,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}function _a(){try{let r=Array.from(document.querySelectorAll('button, [role="button"]')).filter(La).filter(s=>di.test(ct(s)));if(r.length===1)return{found:!0,unique:!0,proceedBtn:r[0],proceedLabel:ct(r[0]).slice(0,24)};if(r.length>1)return{found:!0,unique:!1,proceedBtn:null,proceedLabel:""}}catch{}return{found:!1,unique:!1,proceedBtn:null,proceedLabel:""}}function qa(t,r="approval"){let s=Ca(),a=null,n="not_found";if(s.found&&s.unique?a=t==="reject"?s.rejectBtn:s.allowBtn:s.found&&(n="not_unique"),!a&&r==="plan_review"&&t!=="reject"){let b=_a();b.found&&b.unique?a=b.proceedBtn:b.found&&(n="not_unique")}if(!a)return{clicked:!1,reason:n};if(a.disabled||a.getAttribute?.("aria-disabled")==="true")return{clicked:!1,reason:"disabled"};try{try{a.focus?.({preventScroll:!0})}catch{}return a.click(),{clicked:!0,label:ct(a).slice(0,24)}}catch{return{clicked:!1,reason:"click_error"}}}function ia(){let t=Ca(),r=_a(),s=0;try{let a=document.querySelectorAll('[data-testid*="approval" i], [aria-label*="Waiting" i], [aria-label*="Approval" i]');for(let n of a){let b=String(n.getAttribute("aria-label")||"");/^close\b/i.test(b)||!n.closest("#ag-gemini-pet-dock")&&n.offsetWidth>0&&n.offsetHeight>0&&(s+=1)}}catch{}return{hasFocus:typeof document.hasFocus=="function"?document.hasFocus():!0,title:document.title||"",visibleApproval:{found:t.found,unique:t.unique,allowLabel:t.allowLabel,rejectLabel:t.rejectLabel},visiblePlan:{found:r.found,unique:r.unique,proceedLabel:r.proceedLabel},sidebarPendingCount:s}}function Da({onHop:t}){let r=document.createElement("div");return r.className="gp-props",r.title="\u50CF\u7D20\u5C0F\u4F19\u4F34 & \u5C0F\u4ED9\u4EBA\u638C\u76C6\u683D \xB7 \u70B9\u4E00\u70B9\u4E00\u8D77\u8E66\u54D2\u55B5",r.innerHTML='<svg class="gp-pix-buddy" viewBox="0 0 18 14" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="11" height="8" fill="#d97757" /><rect x="1" y="6" width="2" height="1" fill="#d97757" /><rect x="2" y="7" width="1" height="1" fill="#d97757" /><rect x="1" y="8" width="2" height="1" fill="#d97757" /><rect x="14" y="7" width="3" height="2" fill="#d97757" /><rect x="6" y="4" width="1" height="3" fill="#18181b" /><rect x="10" y="4" width="1" height="3" fill="#18181b" /><rect x="4" y="10" width="1" height="4" fill="#d97757" /><rect x="6" y="10" width="1" height="4" fill="#d97757" /><rect x="10" y="10" width="1" height="4" fill="#d97757" /><rect x="12" y="10" width="1" height="4" fill="#d97757" /></svg><div class="gp-pix-catwrap"><svg class="gp-pix-cat" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="1" width="1" height="2" fill="#9b7ede" /><rect x="3" y="2" width="1" height="1" fill="#9b7ede" /><rect x="11" y="1" width="1" height="2" fill="#9b7ede" /><rect x="10" y="2" width="1" height="1" fill="#9b7ede" /><rect x="2" y="3" width="10" height="8" fill="#9b7ede" /><rect x="4" y="5" width="1" height="3" fill="#18181b" /><rect x="9" y="5" width="1" height="3" fill="#18181b" /><rect x="12" y="9" width="2" height="1" fill="#8b5cf6" /><rect x="13" y="4" width="1" height="5" fill="#8b5cf6" /><rect x="3" y="11" width="1" height="4" fill="#9b7ede" /><rect x="5" y="11" width="1" height="4" fill="#9b7ede" /><rect x="8" y="11" width="1" height="4" fill="#9b7ede" /><rect x="10" y="11" width="1" height="4" fill="#9b7ede" /></svg><svg class="gp-pix-cactus" viewBox="0 0 10 12" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="2" height="6" fill="#4ade80" /><rect x="5" y="3" width="1" height="5" fill="#86efac" /><rect x="1" y="4" width="1" height="3" fill="#4ade80" /><rect x="2" y="6" width="1" height="1" fill="#4ade80" /><rect x="7" y="5" width="1" height="2" fill="#22c55e" /><rect x="6" y="6" width="1" height="1" fill="#22c55e" /><rect x="1" y="8" width="8" height="1" fill="#a16207" /><rect x="2" y="9" width="6" height="2" fill="#854d0e" /><rect x="3" y="11" width="4" height="1" fill="#713f12" /></svg></div>',r.addEventListener("click",s=>{s.stopPropagation(),r.classList.remove("gp-props-hop"),r.offsetWidth,r.classList.add("gp-props-hop"),setTimeout(()=>r.classList.remove("gp-props-hop"),520),typeof t=="function"&&t()}),r}var Ba=["\u55B5\uFF01\uFF1F\u5E72\u561B\u7A81\u7136\u6233\u6211\u5440\uFF5E","\uFF08\u8033\u6735\u6296\u4E86\u6296\uFF09\u5728\u5F85\u547D\u5462\u55B5\u2726","\u8981\u6478\u5934\u8BF7\u53CC\u51FB\uFF0C\u8981\u6362\u5730\u65B9\u5C31\u62CE\u8D77\u6211\u62D6\u8D70\u55B5\uFF5E","\u266A \u5C3E\u5DF4\u501F\u4F60\u634F\u4E00\u79D2\uFF0C\u4E0D\u8BB8\u62FD\u592A\u7528\u529B\uFF01","\u4E3B\u4EBA\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8BB0\u5F97\u591A\u559D\u6C34\u55B5\u{1F4A7}"];function Ra({dock:t,mainEl:r,mainImgEl:s,shadowEl:a,rigEl:n,rigTailEl:b,rigLegLEl:g,rigLegREl:l,rigBodyEl:y,toastEl:E,toastTxtEl:P,fxEl:u,sprites:h,getState:j,isAlive:z,getCustomRight:S,setCustomRight:O,getCustomLift:I,setCustomLift:V,getManualPose:M,setManualPose:K,getFlipLeft:q,setFlipLeft:o,setWalkingDir:C,getCurrentAnchor:f,setLastActivityAt:Fe,getLastMainFile:G,setLastMainFile:_,getQuotaInfo:we,render:st,setTempReaction:Z,triggerHeadpat:ot,onLandBounce:et,onSound:J,onInteraction:ce,onAmbientPoke:rt,isAiActive:dt}){let ue=!1,ee=!1,Ge=0,Ke=0,$e=54,Ne=0,Ee=0,ze=0,Ce=0,v=0,ne=0,se=0,ke=0,te=0,U="",Oe=440,he=0,pe=null,$=null,tt=0,fe="";function ae(){let d=j()?.settings?.skin;return d&&d!=="default"?d:"default"}function Q(d){if(d==="default")return!!(h["rig-body.webp"]&&h["rig-leg-l.webp"]);let w="skins/"+d+"/";return!!(h[w+"rig-body.webp"]&&h[w+"rig-leg-l.webp"])}function D(d){let w=ae();if(w!=="default"){let x="skins/"+w+"/";return h[x+d]||h[x+"float.webp"]||h[x+"idle.webp"]||h[d]||h["idle.webp"]||""}return h[d]||h["idle.webp"]||""}function Qe(d){let w=ae();!d&&w===fe||(fe=w,U="",b.src=D("rig-tail.webp"),g.src=D("rig-leg-l.webp"),l.src=D("rig-leg-r.webp"),y.src=D("rig-body.webp"))}Qe(!0);function Te(d){if(te>=9)return{key:"redhot",file:"redhot.webp",toast:"\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",fx:"\u{1F4A2}",useRig:!1};if(te>=5)return{key:"dizzy",file:"dizzy.webp",toast:"\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",fx:"\u{1F4AB}",useRig:!1};if(d-Ce<220)return{key:"surprised",file:"surprised.webp",toast:"\u55B5\uFF01\uFF1F\u7A81\u7136\u88AB\u4E3B\u4EBA\u62CE\u8D77\u6765\u4E86\uFF01",fx:"\u2757",useRig:!1};let w=(d-Ce-220)%1050>560;return{key:w?"rig-squint":"rig-open",file:w?"rig-body-squint.webp":"rig-body.webp",toast:w?"\u545C\u54C7\u54C7\u5FEB\u653E\u624B\u561B\uFF1E\uFE4F\uFF1C\uFF08\u5C0F\u811A\u4E71\u8E6C\u4E2D\uFF09":"\u88AB\u4E3B\u4EBA\u63D0\u6E9C\u8D77\u6765\u5566\u55B5\uFF01\u5FEB\u653E\u6211\u56DE\u53BB\uFF5E\u{1F4A6}",fx:w?"\u{1F4A2}":"\u{1F4A6}",useRig:!0}}function ie(){if(he=0,!z()||!ue||!ee)return;Qe(!1),se+=(ke-se)*.28,ke*=.85,Math.abs(se)<.05&&Math.abs(ke)<.05&&(se=0,ke=0);let d=Date.now(),w=Te(d),x=ae(),ye=Q(x),Me=w.useRig&&!ye?"float.webp":w.file;t.style.transform="translate3d("+Ee.toFixed(1)+"px,"+ze.toFixed(1)+"px,0)",r.style.transform="rotate("+se.toFixed(1)+"deg) scale(1.04)",w.useRig&&ye?(s.style.display!=="none"&&(s.style.display="none"),n.style.display!==""&&(n.style.display=""),s.style.transform=""):(n.style.display!=="none"&&(n.style.display="none"),s.style.display!==""&&(s.style.display=""),s.style.transform=q()?"scaleX(-1)":"");let N=x+":"+w.key;if(N!==U){U=N;let oe=D(Me);w.useRig&&ye&&oe?y.src=oe:oe&&(_(x+":"+Me),s.src=oe),E.style.display="",E.setAttribute("data-mood",w.key==="redhot"||w.key==="dizzy"?"warn":w.useRig?"praise":"soft"),P.textContent=w.toast,w.fx?(u.style.display="",u.textContent=w.fx):u.style.display="none"}ue&&ee&&(he=requestAnimationFrame(ie))}function Ue(){!he&&ue&&ee&&(he=requestAnimationFrame(ie))}let He=d=>{d.button===0&&(d.preventDefault(),d.stopPropagation(),pe&&(clearTimeout(pe),pe=null),t.style.transition="",t.style.transform="",ue=!0,ee=!1,Ge=d.clientX,Ke=d.clientY,Ee=0,ze=0,v=d.clientX,ne=0,se=0,ke=0,te=0,$e=S(),Ne=I(),Oe=Math.max(20,(f()?.clientWidth||520)-84),Ce=Date.now(),Fe(Ce),C(0))},pt=d=>{if(!ue)return;if((d.buttons&1)===0){ve(d);return}let w=d.clientX-Ge,x=d.clientY-Ke;if(!ee&&Math.hypot(w,x)>5){ee=!0,$&&(clearTimeout($),$=null),t.classList.add("gp-no-trans"),U="",r.className="gp-main gp-dragged",a.style.display="none";try{J?.("BOING")}catch{}try{ce?.("drag")}catch{}}if(!ee)return;let ye=Math.max(4,Math.min(Oe,$e-w)),Me=Math.max(-16,Math.min(260,Ne-x));Ee=$e-ye,ze=-(Me-Ne);let N=d.clientX-v;v=d.clientX,Math.abs(N)>7&&Math.abs(ne)>7&&N>0!=ne>0?te=Math.min(14,te+2):Math.abs(N)<2&&(te=Math.max(0,te-.15)),Math.abs(N)>2&&(ne=N,o(N<-3)),ke=Math.max(-18,Math.min(18,-N*.72)),Ue()},ve=d=>{if(!ue)return;he&&(cancelAnimationFrame(he),he=0);let w=ee||d&&typeof d.clientX=="number"&&Math.hypot(d.clientX-Ge,d.clientY-Ke)>=5,x=Math.max(20,(f()?.clientWidth||520)-84),ye=Math.max(4,Math.min(x,$e-Ee)),Me=Math.max(-16,Math.min(260,Ne-ze));if(ue=!1,ee=!1,U="",se=0,ke=0,r.style.transform="",r.classList.remove("gp-dragged"),u.style.display="none",u.textContent="",!w){t.classList.remove("gp-no-trans"),$&&clearTimeout($),$=setTimeout(()=>{if($=null,typeof dt=="function"&&dt())return;let N=j();if(N?.chatOnline&&N?.settings?.ambientAiEnabled!==!1&&typeof rt=="function"){Z("thinking","\u55EF\uFF1F\u4E3B\u4EBA\u627E\u6211\u5440\u2026",6500,"\u{1F4AD}");try{J?.("CHIME")}catch{}try{ce?.("poke")}catch{}try{rt("poke")}catch{}return}let oe=we(),Ye=tt%5;if(tt++,Ye===0)Z("drink","\u5428\u5428\u5428\uFF5E\u51B0\u5976\u8336\u5145\u80FD\u55B5\u{1F4A7}",3200,"\u{1F4A7}");else if(Ye===1)Z("stretch","\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726");else if(Ye===2&&(oe||N?.main?.turnTokenReport)){let i=N?.main?.turnTokenReport?N.main.turnTokenReport+(oe?" | "+oe.summaryText:""):"\u{1F50B} "+oe.summaryText;Z(oe?.isLow?"tired":"happy",i,4e3,"\u{1F4CA}")}else if(Ye===3)Z("puffed","\u54FC\uFF01\u522B\u8001\u6233\u4EBA\u5BB6\u8138\u988A\u561B\u8981\u9F13\u5305\u4E86\u55B5(\uFF61\u2022\u02C7\u2038\u02C7\u2022\uFF61)",2800,"\u{1F4A2}");else{let i=Ba[Math.floor(Math.random()*Ba.length)];Z("surprised",i,2400,"\u2726")}try{J?.("CHIME")}catch{}try{ce?.("poke")}catch{}},230);return}O(ye),V(0),Ee=0,ze=0;try{if(te>=8){try{J?.("ANGRY")}catch{}try{ce?.("shake_redhot")}catch{}Z("redhot","\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u5FEB\u53CC\u51FB\u6478\u5934\u624D\u6D88\u6C14\u55B5\uFF01\uFF01",6e3,"\u{1F4A2}")}else if(te>=5){try{J?.("ANGRY")}catch{}try{ce?.("shake_dizzy")}catch{}Z("dizzy","\u6655\u4E4E\u4E4E\u7684\u2026\u53CC\u51FB\u6478\u5934\u5E2E\u6211\u9192\u9192\u795E\u55B5 >_<",4800,"\u{1F4AB}")}else st(!0)}catch{}if(Me!==0){let N=Math.round(Math.min(440,Math.max(170,140+Math.abs(Me)*1.3)));t.classList.add("gp-no-trans"),t.style.transform="translate3d(0px,"+(-Me).toFixed(1)+"px,0)",t.offsetHeight,t.classList.remove("gp-no-trans"),t.style.transition="transform "+N+"ms cubic-bezier(0.32, 0, 0.84, 0.48)",t.style.transform="translate3d(0px,0px,0)",pe&&clearTimeout(pe),pe=setTimeout(()=>{pe=null,t.style.transition="",t.style.transform="",et(420)},N)}else t.classList.remove("gp-no-trans"),t.style.transform="",et(380)};r.addEventListener("mousedown",He),r.addEventListener("contextmenu",d=>{d.preventDefault(),d.stopPropagation();let w=M()==="loaf"?"":"loaf";K(w),V(0),Fe(Date.now());try{ce?.(w==="loaf"?"loaf":"stand")}catch{}Z(w==="loaf"?"loaf":"happy",w==="loaf"?"\u8DB4\u5728\u8F93\u5165\u6846\u8FB9\u4E0A\u6B47\u4F1A\u513F\u55B5\uFF5E":"\u7AD9\u8D77\u6765\u4F38\u5C55\u4E00\u4E0B\u55B5\u2726",1800,"\u2726")}),r.addEventListener("dblclick",d=>{d.stopPropagation(),$&&(clearTimeout($),$=null),!(ue||ee)&&ot()});let Pe=()=>{document.hidden&&ue&&ve()};return window.addEventListener("mousemove",pt),window.addEventListener("mouseup",ve),window.addEventListener("pointercancel",ve),window.addEventListener("blur",ve),document.addEventListener("visibilitychange",Pe),{getActiveSkin:ae,resolveSprite:D,syncRigSkin:Qe,isDragging:()=>ue,isDragMoved:()=>ee,getDragTiltDeg:()=>se,getShakeScore:()=>te,setShakeScore:d=>{te=d},cleanup(){try{he&&cancelAnimationFrame(he),he=0}catch{}try{$&&clearTimeout($)}catch{}try{pe&&clearTimeout(pe)}catch{}try{window.removeEventListener("mousemove",pt)}catch{}try{window.removeEventListener("mouseup",ve)}catch{}try{window.removeEventListener("pointercancel",ve)}catch{}try{window.removeEventListener("blur",ve)}catch{}try{document.removeEventListener("visibilitychange",Pe)}catch{}}}}var Ia={default:{dark:{accent:"#8FA2FF",soft:"rgba(143, 162, 255, 0.18)",ring:"rgba(143, 162, 255, 0.45)",fg:"#0f172a"},light:{accent:"#4F46E5",soft:"rgba(79, 70, 229, 0.14)",ring:"rgba(79, 70, 229, 0.42)",fg:"#ffffff"}},sakura:{dark:{accent:"#FF9EBB",soft:"rgba(255, 158, 187, 0.20)",ring:"rgba(255, 158, 187, 0.48)",fg:"#1f1020"},light:{accent:"#C81E68",soft:"rgba(200, 30, 104, 0.14)",ring:"rgba(200, 30, 104, 0.42)",fg:"#ffffff"}},cyber:{dark:{accent:"#5EEAD4",soft:"rgba(94, 234, 212, 0.18)",ring:"rgba(94, 234, 212, 0.45)",fg:"#06201e"},light:{accent:"#0F766E",soft:"rgba(15, 118, 110, 0.14)",ring:"rgba(15, 118, 110, 0.42)",fg:"#ffffff"}},moonlight:{dark:{accent:"#E8C987",soft:"rgba(232, 201, 135, 0.20)",ring:"rgba(232, 201, 135, 0.48)",fg:"#1e1608"},light:{accent:"#B45309",soft:"rgba(180, 83, 9, 0.14)",ring:"rgba(180, 83, 9, 0.42)",fg:"#ffffff"}}};function Ft(t,r=!1){let s=Ia[t]||Ia.default;return r?s.light:s.dark}function Nt(t,r,s=!1){if(!t)return Ft(r,s);let a=Ft(r,s);return t.style.setProperty("--pet-accent",a.accent),t.style.setProperty("--pet-accent-soft",a.soft),t.style.setProperty("--pet-accent-ring",a.ring),t.style.setProperty("--pet-accent-fg",a.fg),a}function be(t){return String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function gi(t){try{let r=[t,t?.parentElement,document.body,document.documentElement];for(let s of r){if(!s)continue;let a=getComputedStyle(s).backgroundColor,n=a&&a.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([0-9.]+))?\)/i);if(!n||(n[4]===void 0?1:Number(n[4]))<.2)continue;return .299*Number(n[1])+.587*Number(n[2])+.114*Number(n[3])>145}}catch{}return!1}function Ie(t,r,s){return'<button type="button" class="gps-toggle" role="switch" aria-checked="'+(r?"true":"false")+'" aria-label="'+be(s)+'" '+t+'="1"></button>'}function Fa({getState:t,sendCmd:r,getQuotaThreshold:s,getQuotaInfo:a,reEvaluateQuota:n,getManualPose:b,setManualPose:g,resetPetPosition:l,render:y}){let E="",P=!1,u=!1,h="",j=null,z=new Map;function S(M,K,q){let o=gi(K);return M.setAttribute("data-gps-theme",o?"light":"dark"),Nt(M,q,o),o}function O(M,K){h=K;let q=M.querySelector('[data-gps-saved="'+K+'"]');q&&q.classList.add("show"),j&&clearTimeout(j),j=setTimeout(()=>{h="";let o=document.getElementById(bt)?.querySelector('[data-gps-saved="'+K+'"]');o&&o.classList.remove("show")},1200)}function I(M,K,q){M&&M.addEventListener("click",o=>{if(o.stopPropagation(),M.dataset.armed==="1"){M.dataset.armed="";let f=z.get(M);f&&clearTimeout(f),z.delete(M),M.textContent=K,q();return}M.dataset.armed="1",M.textContent="\u518D\u70B9\u786E\u8BA4";let C=setTimeout(()=>{M.dataset.armed="",M.textContent=K,z.delete(M)},2600);z.set(M,C)})}function V(){let M=Pa();if(!M)return!1;let{panel:K,mountParent:q}=M,o=document.getElementById(bt);if(o&&!K.contains(o)){try{o.remove()}catch{}o=null}o||(o=document.createElement("div"),o.id=bt,o.className="space-y-2",o.setAttribute("data-ag-no-i18n",""),o.setAttribute("data-ag-owned","1"),o.setAttribute("data-prism-ignore","1"),q.appendChild(o),E="");let C=t(),f=C?.settings||{},Fe=f.skin||"default",G=S(o,K,Fe),_=document.activeElement;if(_&&o.contains(_)&&/^(INPUT|TEXTAREA|SELECT)$/i.test(_.tagName))return!0;let we=C?.stats||{},st=C?.energy||{},Z=C?.memory||{},ot=Array.isArray(Z.facts)?Z.facts:[],et=C?.affinity||{},J=f.chatProvider||{},ce=Array.isArray(C?.tonePresets)&&C.tonePresets.length?C.tonePresets:[{id:"catgirl",label:"\u539F\u7248\u732B\u5A18"},{id:"roast_dev",label:"\u6BD2\u820C\u5F00\u53D1\u642D\u5B50"},{id:"gentle_senpai",label:"\u6E29\u67D4\u5B66\u59D0"},{id:"tsundere",label:"\u50B2\u5A07\u732B\u5A18"},{id:"genki",label:"\u5143\u6C14\u5C11\u5973"},{id:"concise",label:"\u7B80\u6D01\u52A9\u624B"}],rt=f.tonePreset||"catgirl",dt=f.customPrompt||"",ue=f.bubbleActivity||"normal",ee=f.soundEnabled!==!1,Ge=f.crossSessionAlert!==!1,Ke=f.bgPlanAlert||"approval_and_plan",$e=f.alertSound!==!1,Ne=Number(f.approvalRemindSec??120),Ee=f.ambientAiEnabled!==!1,ze=f.ambientCooldown||"normal",Ce=Number(f.ambientDailyCap??80),v=f.sceneAwareness!==!1,ne=f.subagentDialogue!==!1,se=C?.ambientStats||{},ke=Number(se.todayCalls||0),te=J.protocol==="openai"?"openai":"gemini",U=s(),Oe=f.tokenReport!==!1,he=f.compactNotify!==!1,pe=f.desktopAttach!==!1,$=f.typingSync!==!1,tt=Number(f.pomodoroMin??45),fe=f.pixelProps===!0,ae=!!f.staticFocusMode,Q=a(),D=f.displayMode||"both",Qe=f.praiseMode!==!1,Te=f.quotaAlert!==!1,ie=Number(C?.totalPendingCount||0),Ue=Array.isArray(C?.availableSkins)&&C.availableSkins.length?C.availableSkins:[{id:"default",name:"\u661F\u5149\u539F\u7248"},{id:"sakura",name:"\u6A31\u82B1\u7C89\u604B"},{id:"cyber",name:"\u8D5B\u535A\u51B0\u84DD"},{id:"moonlight",name:"\u6708\u5149\u94F6\u767D"}],He=JSON.stringify({dm:D,pm:Qe,qa:Te,tr:Oe,cmp:he,stf:ae,lt:G,at:pe,ts:$,pmo:tt,sk:Fe,skins:Ue.map(i=>i.id+":"+i.name),pp:fe,qth:U,qt:Q?.summaryText||"",dr:!!f.desktopRunning,mp:b()||"",td:we.turnsDone||0,wm:st.workMinutes||0,hp:we.headpats||0,tp:rt,cp:dt,ba:ue,snd:ee,pr:te,bu:J.baseUrl||"",md:J.model||"",ak:!!J.apiKeyConfigured,af:et.label||"",fc:ot.map(i=>i.id+":"+i.text),co:!!C?.chatOnline,cs:Ge,bp:Ke,as:$e,rs:Ne,am:Ee,ac:ze,ap:Ce,atd:ke,sc:v,sd:ne,pc:ie});if(He===E&&o.childElementCount>0)return!0;E=He;let pt=Ue.map(i=>{let k=Ft(i.id,G).accent;return'<button type="button" class="gps-skin-card '+(Fe===i.id?"active":"")+'" data-gps-skin="'+be(i.id)+'" title="'+be(i.description||i.name)+'"><span class="gps-skin-swatch" style="background:'+be(k)+'"></span><span>'+be(i.name||i.id)+"</span></button>"}).join(""),ve=ce.map(i=>'<button type="button" class="gps-btn '+(i.id===rt?"active":"")+'" data-gps-tone-btn="'+be(i.id)+'" title="'+be(i.desc||i.label)+'">'+be(i.label)+"</button>").join(""),Pe=ot.length?ot.map(i=>'<span class="gps-fact-chip">'+be(i.text||i)+'<button type="button" class="gps-fact-del" data-gps-del-fact="'+be(i.id||"")+'" title="\u5FD8\u6389\u8FD9\u6761\u8BB0\u5FC6">\xD7</button></span>').join(""):'<span class="gps-desc">\u6682\u65E0\u957F\u671F\u8BB0\u5FC6\uFF0C\u804A\u5929\u6216\u65E5\u5E38\u966A\u4F34\u4E2D\u4F1A\u81EA\u52A8\u8BB0\u4F4F\u4E2A\u4EBA\u4E60\u60EF</span>',d=D==="both"?"\u53CC\u5F00\u8FD0\u884C":D==="desktop"?"\u4EC5\u684C\u9762":"\u4EC5\u5185\u7F6E",w=f.desktopRunning?"\u684C\u9762\u5728\u7EBF":d;o.innerHTML='<div class="gps-banner"><div class="gps-banner-title"><span class="gps-dot"></span><span>Gemini \u5A18\u684C\u5BA0</span></div><div class="gps-meta">\u4ECA\u65E5 '+(we.turnsDone||0)+" \u8F6E \xB7 \u4E13\u6CE8 "+(st.workMinutes||0)+"m \xB7 \u6478\u5934 "+(we.headpats||0)+(et.label?" \xB7 "+be(et.label):"")+(Q?" \xB7 "+be(Q.summaryText):"")+'</div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u5916\u89C2\u4E0E\u4F34\u4FA3\u5F62\u8C61</span></div><div class="gps-card-right"><span class="gps-saved '+(h==="appearance"?"show":"")+'" data-gps-saved="appearance">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill is-accent">'+be(w)+'</span></div></div><div class="gps-row"><div class="gps-col"><div><div class="gps-label">\u89D2\u8272\u6362\u88C5\u76AE\u80A4</div><div class="gps-desc">\u5207\u6362\u76AE\u80A4\u5B9E\u65F6\u540C\u6B65\u4E3B\u9898\u70B9\u7F00\u8272\uFF0C\u652F\u6301\u70ED\u63D2\u62D4 skins \u76EE\u5F55</div></div><div class="gps-skin-grid">'+pt+'</div></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u663E\u793A\u6A21\u5F0F</div><div class="gps-desc">\u9009\u62E9\u8F93\u5165\u6846\u8FB9\u6CBF\u5185\u7F6E\u3001Windows \u684C\u9762\u60AC\u6D6E\u5BA0\u6216\u53CC\u5F00</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(D==="in_app"?"active":"")+'" data-gps-mode="in_app">\u4EC5\u5185\u7F6E</button><button type="button" class="gps-btn '+(D==="desktop"?"active":"")+'" data-gps-mode="desktop">\u4EC5\u684C\u9762</button><button type="button" class="gps-btn '+(D==="both"?"active":"")+'" data-gps-mode="both">\u53CC\u5F00</button></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u8F93\u5165\u6846\u5C0F\u5BA0\u59FF\u6001</div><div class="gps-desc">\u652F\u6301\u6309\u4F4F\u62D6\u62FD\u3001\u53F3\u952E\u5207\u6362\u8DB4\u7740\u4E0E\u53CC\u51FB\u6478\u5934</div></div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(b()===""?"active":"")+'" data-gps-pose="stand">\u7AD9\u7ACB</button><button type="button" class="gps-btn '+(b()==="loaf"?"active":"")+'" data-gps-pose="loaf">\u6258\u816E\u8DB4\u7740</button></div><button type="button" class="gps-ghost-btn" data-gps-reset="1">\u5F52\u4F4D</button></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u4E13\u6CE8\u9759\u6001\u6A21\u5F0F</div><div class="gps-desc">\u4E00\u952E\u6682\u505C\u968F\u673A\u5C0F\u52A8\u4F5C\u5192\u6CE1\u4E0E\u81EA\u4E3B\u6563\u6B65\u5DE1\u903B\uFF0C\u4EC5\u4FDD\u7559\u771F\u5B9E AI \u4E0E\u5BA1\u6279\u63D0\u9192</div></div>'+Ie("data-gps-static-toggle",ae,"\u4E13\u6CE8\u9759\u6001\u6A21\u5F0F")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u50CF\u7D20\u5C0F\u4F19\u4F34\u6302\u4EF6</div><div class="gps-desc">\u5728\u8F93\u5165\u6846\u4E0A\u6CBF\u663E\u793A\u50CF\u7D20\u5C0F\u732B\u3001\u6A59\u8272\u5C0F\u602A\u4E0E\u4ED9\u4EBA\u638C\u5C0F\u76C6\u683D</div></div>'+Ie("data-gps-props-toggle",fe,"\u50CF\u7D20\u5C0F\u4F19\u4F34\u6302\u4EF6")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u684C\u9762\u78C1\u5438\u4E0E\u6572\u7801\u540C\u6B65</div><div class="gps-desc">\u684C\u9762\u5BA0\u81EA\u52A8\u8D34\u5408\u6D3B\u8DC3\u7A97\u53E3\u4E0A\u6CBF\u5E76\u968F\u6253\u5B57\u8282\u594F\u6446\u52A8</div></div><div class="gps-toggle-pair"><span class="gps-toggle-item"><span>\u78C1\u5438</span>'+Ie("data-gps-attach-toggle",pe,"\u684C\u9762\u7A97\u53E3\u78C1\u5438")+'</span><span class="gps-toggle-item"><span>\u6572\u7801</span>'+Ie("data-gps-typing-toggle",$,"\u6572\u7801\u8282\u594F\u540C\u6B65")+'</span></div></div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u96F6\u8F93\u5165\u4F34\u968F\u5F0F AI \u4E0E\u4EBA\u8BBE</span></div><div class="gps-card-right"><span class="gps-saved '+(h==="ai"?"show":"")+'" data-gps-saved="ai">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill '+(C?.chatOnline?"is-accent":"")+'">'+(C?.chatOnline?"\u5DF2\u5C31\u7EEA \xB7 "+ke+"/"+(Ce===0?"\u221E":Ce):"\u79BB\u7EBF\u6A21\u5F0F")+'</span></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u96F6\u8F93\u5165\u4F34\u968F\u5F0F\u771F AI</div><div class="gps-desc">\u70B9\u51FB\u684C\u5BA0\u3001\u62A5\u9519\u8FDE\u51FB\u6216\u957F\u4EFB\u52A1\u6536\u5DE5\u65F6\u4E3B\u52A8\u81EA\u7136\u642D\u8BDD\uFF0C\u9644\u4E00\u952E\u63A5\u832C\u80F6\u56CA</div></div>'+Ie("data-gps-amb-toggle",Ee,"\u96F6\u8F93\u5165\u4F34\u968F\u5F0F\u771F AI")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u6C14\u6CE1\u6D3B\u8DC3\u5EA6</div><div class="gps-desc">\u63A7\u5236\u65E5\u5E38\u96F6\u6D88\u8017\u672C\u5730\u5192\u6CE1\u95F2\u804A\u9891\u7387</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(ue==="quiet"?"active":"")+'" data-gps-activity="quiet">\u5B89\u9759</button><button type="button" class="gps-btn '+(ue==="normal"?"active":"")+'" data-gps-activity="normal">\u9002\u4E2D</button><button type="button" class="gps-btn '+(ue==="lively"?"active":"")+'" data-gps-activity="lively">\u6D3B\u6CFC</button></div></div><div class="gps-row"><div class="gps-col"><div><div class="gps-label">\u4EBA\u8BBE\u8BED\u6C14\u9884\u8BBE</div><div class="gps-desc">\u5207\u6362\u5BF9\u8BDD\u4E0E\u4F34\u968F\u65C1\u767D\u7684\u53E3\u543B\u98CE\u683C</div></div><div class="gps-seg gps-tone-grid">'+ve+'</div></div></div><div class="gps-row"><div class="gps-dual"><div class="gps-dual-cell"><div><div class="gps-label">\u4E3B\u52A8\u51B7\u5374</div><div class="gps-desc">\u62D0\u70B9\u6700\u5C0F\u95F4\u9694</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(ze==="quiet"?"active":"")+'" data-gps-ambcd="quiet">6m</button><button type="button" class="gps-btn '+(ze==="normal"?"active":"")+'" data-gps-ambcd="normal">3m</button><button type="button" class="gps-btn '+(ze==="lively"?"active":"")+'" data-gps-ambcd="lively">1.5m</button></div></div><div class="gps-dual-cell"><div><div class="gps-label">\u6BCF\u65E5\u4E0A\u9650</div><div class="gps-desc">0 \u4E3A\u4E0D\u9650\u6B21</div></div><div class="gps-inline"><input type="number" class="gps-num" min="0" max="500" value="'+Ce+'" data-gps-ambcap-input="1" title="\u6BCF\u65E5\u4E3B\u52A8 AI \u8C03\u7528\u4E0A\u9650 (0=\u4E0D\u9650)" /><span class="gps-unit">\u6B21/\u5929</span></div></div></div></div><div class="gps-row"><div class="gps-col"><div class="gps-inline" style="justify-content:space-between"><div><div class="gps-label">\u81EA\u5B9A\u4E49\u4EBA\u8BBE\u8865\u5145</div><div class="gps-desc">\u8FFD\u52A0\u79F0\u547C\u6216\u504F\u597D\uFF08\u6700\u591A 600 \u5B57\uFF0C\u81EA\u52A8\u53BB AI \u5BA2\u670D\u8154\uFF09</div></div><button type="button" class="gps-ghost-btn is-primary" data-gps-save-prompt="1">\u4FDD\u5B58\u4EBA\u8BBE</button></div><textarea class="gps-textarea" data-gps-prompt="1" placeholder="\u4F8B\u5982\uFF1A\u53EB\u6211\u963F\u54F2\uFF0C\u6211\u662F\u5168\u6808\u5DE5\u7A0B\u5E08\uFF0C\u559C\u6B22\u7B80\u77ED\u5410\u69FD\u98CE\u683C...">'+be(dt)+'</textarea></div></div><div class="gps-row"><details class="gps-subfold" data-gps-model-fold="1"'+(P?" open":"")+"><summary><span>\u6A21\u578B\u4E0E API Key \u914D\u7F6E\uFF08"+be(te==="openai"?"OpenAI / Ollama":"Gemini")+" \xB7 "+be(J.model||"gemini-flash-lite-latest")+'\uFF09</span><span class="gps-desc" style="margin:0">'+(J.apiKeyConfigured?"Key \u5DF2\u5B89\u5168\u914D\u7F6E":"\u5C55\u5F00\u914D\u7F6E")+'</span></summary><div class="gps-subfold-body"><div class="gps-inline" style="justify-content:space-between"><span class="gps-desc" style="margin:0">\u652F\u6301 Gemini \u5B98\u65B9\u6D41\u5F0F\u63A5\u53E3\uFF08\u81EA\u52A8\u8D70\u7CFB\u7EDF\u4EE3\u7406\uFF09\u6216 OpenAI / \u672C\u5730 Ollama</span><div class="gps-seg"><button type="button" class="gps-btn '+(te==="gemini"?"active":"")+'" data-gps-proto="gemini">Gemini</button><button type="button" class="gps-btn '+(te==="openai"?"active":"")+'" data-gps-proto="openai">OpenAI / Ollama</button></div></div><div class="gps-inline"><input class="gps-input" style="flex:1;min-width:140px" data-gps-baseurl="1" placeholder="'+(te==="openai"?"Base URL (\u5982 http://127.0.0.1:11434/v1)":"\u5B98\u65B9\u9ED8\u8BA4\u7559\u7A7A")+'" value="'+be(J.baseUrl||"")+'" /><input class="gps-input" style="width:155px" data-gps-model="1" placeholder="Model \u540D\u79F0" value="'+be(J.model||"gemini-flash-lite-latest")+'" /><input class="gps-input" type="password" style="width:150px" data-gps-apikey="1" placeholder="'+(J.apiKeyConfigured?"\u5DF2\u914D\u7F6E Key (\u7559\u7A7A\u4FDD\u7559)":"API Key / \u7559\u7A7A\u7528\u73AF\u5883\u53D8\u91CF")+'" value="" /><button type="button" class="gps-ghost-btn is-primary" data-gps-save-provider="1">\u5E94\u7528</button><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-key="1">\u6E05 Key</button></div></div></details></div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u8DE8\u5BF9\u8BDD\u4E0E\u5BA1\u6279\u63D0\u9192</span></div><div class="gps-card-right"><span class="gps-saved '+(h==="approval"?"show":"")+'" data-gps-saved="approval">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill">'+(ie>0?"\u5F85\u5904\u7406 "+ie:"\u5DF2\u6302\u8F7D\u5728\u7EBF")+'</span></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u8DE8\u5BF9\u8BDD / \u591A\u7A97\u53E3\u5F85\u786E\u8BA4\u63D0\u9192</div><div class="gps-desc">\u540E\u53F0\u7A97\u53E3\u6216\u6807\u7B7E\u9875\u5361\u5728 Allow/Reject \u65F6\u5728\u684C\u5BA0\u9876\u90E8\u5806\u53E0\u5361\u7247\u63D0\u793A</div></div>'+Ie("data-gps-cross-toggle",Ge,"\u8DE8\u5BF9\u8BDD\u5F85\u786E\u8BA4\u63D0\u9192")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u540E\u53F0\u65B9\u6848\u4E0E\u5B8C\u6210\u63D0\u9192\u7B56\u7565</div><div class="gps-desc">\u63A7\u5236\u5BA1\u6279\u4E4B\u5916\u662F\u5426\u540C\u65F6\u63D0\u9192\u65B9\u6848\u5F85\u62CD\u677F\u4E0E\u540E\u53F0\u8F6E\u6B21\u5B8C\u7ED3</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(Ke==="approval_only"?"active":"")+'" data-gps-bgplan="approval_only">\u4EC5\u5BA1\u6279</button><button type="button" class="gps-btn '+(Ke==="approval_and_plan"?"active":"")+'" data-gps-bgplan="approval_and_plan">\u5BA1\u6279+\u65B9\u6848</button><button type="button" class="gps-btn '+(Ke==="all"?"active":"")+'" data-gps-bgplan="all">\u5168\u5F00</button></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u5BA1\u6279\u4E8C\u6B21\u8F7B\u50AC\u95F4\u9694</div><div class="gps-desc">\u957F\u65F6\u95F4\u672A\u5BA1\u6279\u65F6\u518D\u6B21\u8F7B\u63D0\u793A\u7684\u95F4\u9694</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(Ne===0?"active":"")+'" data-gps-remind="0">\u4E0D\u91CD\u50AC</button><button type="button" class="gps-btn '+(Ne===60?"active":"")+'" data-gps-remind="60">60s</button><button type="button" class="gps-btn '+(Ne===120?"active":"")+'" data-gps-remind="120">120s</button><button type="button" class="gps-btn '+(Ne===300?"active":"")+'" data-gps-remind="300">300s</button></div></div><div class="gps-row"><details class="gps-subfold" data-gps-report-fold="1"'+(u?" open":"")+'><summary><span>\u72B6\u6001\u64AD\u62A5\u4E0E\u989D\u5EA6\u9884\u8B66\uFF08\u5938\u5938 \xB7 Token \xB7 \u81EA\u52A8\u538B\u7F29 \xB7 \u4F4E\u989D\u5EA6\uFF09</span><span class="gps-desc" style="margin:0">'+(Te?"\u4F4E\u989D\u5EA6<"+U+"%":"\u9884\u8B66\u5DF2\u5173")+'</span></summary><div class="gps-subfold-body"><div class="gps-row" style="border-top:none;padding-top:2px"><div class="gps-row-info"><div class="gps-label">\u5B50\u4EE3\u7406\u5938\u5938\u4E0E\u53CC\u7C27\u6F14\u51FA</div><div class="gps-desc">\u5B50\u4EE3\u7406\u5B8C\u6210\u4EA4\u63A5\u65F6\u6478\u5934\u5938\u5956\u5E76\u5728\u5C0F\u5206\u8EAB\u5934\u9876\u6F14\u51FA\u77ED\u5BF9\u767D</div></div><div class="gps-toggle-pair"><span class="gps-toggle-item"><span>\u5938\u5938</span>'+Ie("data-gps-praise-toggle",Qe,"\u5B50\u4EE3\u7406\u5938\u5938")+'</span><span class="gps-toggle-item"><span>\u53CC\u7C27</span>'+Ie("data-gps-subdlg-toggle",ne,"\u591A\u5206\u8EAB\u53CC\u7C27")+'</span></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u6BCF\u6B21\u8FD0\u884C\u6C47\u62A5 Token</div><div class="gps-desc">\u6BCF\u8F6E\u6267\u884C\u7ED3\u675F\u65F6\u5C55\u793A\u65B0\u8F93\u5165/\u8F93\u51FA/\u7F13\u5B58\u547D\u4E2D\u6D88\u8017\u7EDF\u8BA1</div></div>'+Ie("data-gps-tok-toggle",Oe,"\u6C47\u62A5 Token")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u81EA\u52A8\u538B\u7F29\u684C\u5BA0\u64AD\u62A5</div><div class="gps-desc">\u68C0\u6D4B\u5230 Antimetro / \u4E0A\u4E0B\u6587\u81EA\u52A8\u538B\u7F29\u65F6\u5C55\u793A\u8F7B\u91CF\u63D0\u793A\u4E0E\u7626\u8EAB\u52A8\u4F5C\uFF0C\u5173\u95ED\u5219\u4EC5\u7559\u75D5\u9762\u677F</div></div>'+Ie("data-gps-compact-toggle",he,"\u81EA\u52A8\u538B\u7F29\u684C\u5BA0\u64AD\u62A5")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u4F4E\u989D\u5EA6\u9884\u8B66</div><div class="gps-desc">'+(Te?"\u6A21\u578B 5h \u6216\u5468\u989D\u5EA6\u4F4E\u4E8E "+U+"% \u65F6\u63D0\u9192":"\u5DF2\u5173\u95ED\u4F4E\u989D\u5EA6\u63D0\u9192")+'</div></div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(Te&&U===5?"active":"")+'" data-gps-qth="5">5%</button><button type="button" class="gps-btn '+(Te&&U===10?"active":"")+'" data-gps-qth="10">10%</button><button type="button" class="gps-btn '+(Te&&U===20?"active":"")+'" data-gps-qth="20">20%</button><button type="button" class="gps-btn '+(Te&&U===30?"active":"")+'" data-gps-qth="30">30%</button></div><input type="number" class="gps-num" min="1" max="50" value="'+U+'" title="\u81EA\u5B9A\u4E49\u9608\u503C (1-50%)" data-gps-qinput="1" />'+Ie("data-gps-quota-toggle",Te,"\u4F4E\u989D\u5EA6\u9884\u8B66")+'</div></div></div></details></div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u58F0\u97F3\u4E0E\u9632\u6253\u6270\u504F\u597D</span></div><div class="gps-card-right"><span class="gps-saved '+(h==="sound"?"show":"")+'" data-gps-saved="sound">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill">'+(ee?"\u97F3\u6548\u5F00":"\u5DF2\u9759\u97F3")+'</span></div></div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">Web Audio \u5408\u6210\u8F7B\u97F3\u6548</div><div class="gps-desc">\u6478\u5934\u547C\u565C\u3001\u5F39\u6027\u843D\u70B9\u3001\u56DE\u590D\u5B8C\u6210\u7B49\u96F6\u7D20\u6750\u8F7B\u63D0\u793A\u97F3</div></div>'+Ie("data-gps-sound-toggle",ee,"\u5408\u6210\u8F7B\u97F3\u6548")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u5F85\u786E\u8BA4\u5361\u7247\u63D0\u9192\u97F3</div><div class="gps-desc">\u540E\u53F0\u5BA1\u6279\u5361\u7247\u6D6E\u51FA\u6216\u4E8C\u6B21\u8F7B\u50AC\u65F6\u64AD\u653E\u8F7B\u63D0\u793A\u97F3</div></div>'+Ie("data-gps-alertsound-toggle",$e,"\u5F85\u786E\u8BA4\u63D0\u9192\u97F3")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u524D\u53F0\u573A\u666F\u611F\u77E5\u4E0E\u6E38\u620F\u9759\u9ED8</div><div class="gps-desc">\u5168\u5C4F\u6E38\u620F\u9ED1\u540D\u5355\uFF08\u5982 cs2.exe\uFF09\u81EA\u52A8\u9690\u8EAB\u4F11\u7720\uFF1B\u9000\u51FA\u6E38\u620F/AFK\u56DE\u5F52\u81EA\u7136\u642D\u8BDD\uFF0C\u4E0D\u4F20 URL \u9690\u79C1</div></div>'+Ie("data-gps-scene-toggle",v,"\u524D\u53F0\u573A\u666F\u611F\u77E5")+'</div><div class="gps-row"><div class="gps-row-info"><div class="gps-label">\u4E45\u5750\u559D\u6C34\u756A\u8304\u949F</div><div class="gps-desc">\u8FDE\u7EED\u4E13\u6CE8\u8FBE\u8BBE\u5B9A\u65F6\u957F\u540E\u7AEF\u51FA\u5976\u8336\u63D0\u9192\u4F11\u606F</div></div><div class="gps-seg"><button type="button" class="gps-btn '+(tt===0?"active":"")+'" data-gps-pomo="0">\u5173\u95ED</button><button type="button" class="gps-btn '+(tt===30?"active":"")+'" data-gps-pomo="30">30m</button><button type="button" class="gps-btn '+(tt===45?"active":"")+'" data-gps-pomo="45">45m</button><button type="button" class="gps-btn '+(tt===60?"active":"")+'" data-gps-pomo="60">60m</button></div></div></div><div class="gps-card"><div class="gps-card-head"><div class="gps-card-title"><span class="gps-dot"></span><span>\u8BB0\u5FC6\u4E0E\u4F1A\u8BDD\u6570\u636E</span></div><div class="gps-card-right"><span class="gps-saved '+(h==="data"?"show":"")+'" data-gps-saved="data">\u5DF2\u4FDD\u5B58</span><span class="gps-status-pill">'+ot.length+'/30 \u6761\u8BB0\u5FC6</span></div></div><div class="gps-row"><div class="gps-col"><div class="gps-inline" style="justify-content:space-between"><div><div class="gps-label">\u957F\u671F\u4E8B\u5B9E\u8BB0\u5FC6\u4E0E\u672C\u5730\u4F1A\u8BDD</div><div class="gps-desc">\u5168\u90E8\u6570\u636E\u4EC5\u5B58\u4E8E\u672C\u673A\uFF1B\u70B9\u51FB\u6807\u7B7E\u53EF\u5355\u6761\u9057\u5FD8\uFF0C\u6E05\u7A7A\u6309\u94AE\u9700\u4E8C\u6B21\u70B9\u51FB\u786E\u8BA4</div></div><div class="gps-inline"><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-mem="1">\u6E05\u7A7A\u8BB0\u5FC6</button><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-conv="1">\u6E05\u7A7A\u4F1A\u8BDD</button></div></div><div class="gps-facts">'+Pe+"</div></div></div></div>";let x=(i,k,de=!1)=>{C?.settings&&Object.assign(C.settings,k),r({type:"settings",patch:k}),O(o,i),V(),de&&y(!0)};o.querySelectorAll("[data-gps-skin]").forEach(i=>{i.addEventListener("click",k=>{k.stopPropagation();let de=i.getAttribute("data-gps-skin")||"default";S(o,K,de),x("appearance",{skin:de},!0)})}),o.querySelectorAll("[data-gps-mode]").forEach(i=>{i.addEventListener("click",k=>{k.stopPropagation();let de=i.getAttribute("data-gps-mode");x("appearance",{displayMode:de},!0)})}),o.querySelectorAll("[data-gps-pose]").forEach(i=>{i.addEventListener("click",k=>{k.stopPropagation();let de=i.getAttribute("data-gps-pose");g(de==="loaf"?"loaf":""),O(o,"appearance"),V(),y(!0)})}),o.querySelector("[data-gps-reset]")?.addEventListener("click",i=>{i.stopPropagation(),l(),O(o,"appearance"),V(),y(!0)}),o.querySelector("[data-gps-static-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),x("appearance",{staticFocusMode:!ae},!0)}),o.querySelector("[data-gps-props-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),x("appearance",{pixelProps:!fe},!0)}),o.querySelector("[data-gps-attach-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),x("appearance",{desktopAttach:!pe})}),o.querySelector("[data-gps-typing-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),x("appearance",{typingSync:!$})}),o.querySelector("[data-gps-amb-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),x("ai",{ambientAiEnabled:!Ee})}),o.querySelectorAll("[data-gps-activity]").forEach(i=>{i.addEventListener("click",k=>{k.stopPropagation(),x("ai",{bubbleActivity:i.getAttribute("data-gps-activity")||"normal"})})}),o.querySelectorAll("[data-gps-tone-btn]").forEach(i=>{i.addEventListener("click",k=>{k.stopPropagation(),x("ai",{tonePreset:i.getAttribute("data-gps-tone-btn")||"catgirl"})})}),o.querySelectorAll("[data-gps-ambcd]").forEach(i=>{i.addEventListener("click",k=>{k.stopPropagation(),x("ai",{ambientCooldown:i.getAttribute("data-gps-ambcd")||"normal"})})});let ye=o.querySelector("[data-gps-ambcap-input]");ye&&ye.addEventListener("change",i=>{i.stopPropagation();let k=Math.max(0,Math.min(500,Math.round(Number(ye.value)||0)));x("ai",{ambientDailyCap:k})}),o.querySelector("[data-gps-save-prompt]")?.addEventListener("click",i=>{i.stopPropagation();let k=o.querySelector("[data-gps-prompt]")?.value||"";x("ai",{customPrompt:k.trim()})});let Me=o.querySelector("[data-gps-model-fold]");Me&&Me.addEventListener("toggle",()=>{P=Me.open}),o.querySelectorAll("[data-gps-proto]").forEach(i=>{i.addEventListener("click",k=>{k.stopPropagation(),P=!0;let de=i.getAttribute("data-gps-proto")==="openai"?"openai":"gemini";C?.settings?.chatProvider&&(C.settings.chatProvider.protocol=de),r({type:"settings",patch:{chatProvider:{protocol:de}}}),O(o,"ai"),V()})}),o.querySelector("[data-gps-save-provider]")?.addEventListener("click",i=>{i.stopPropagation(),P=!0;let k=o.querySelector("[data-gps-baseurl]")?.value||"",de=o.querySelector("[data-gps-model]")?.value||"",ut=o.querySelector("[data-gps-apikey]")?.value||"",ht={protocol:te,baseUrl:k,model:de};ut.trim()&&(ht.apiKey=ut.trim()),r({type:"settings",patch:{chatProvider:ht}});let Je=o.querySelector("[data-gps-apikey]");Je&&(Je.value=""),O(o,"ai")}),I(o.querySelector("[data-gps-clear-key]"),"\u6E05 Key",()=>{P=!0,r({type:"settings",patch:{chatProvider:{clearApiKey:!0}}}),O(o,"ai")});let N=o.querySelector("[data-gps-report-fold]");N&&N.addEventListener("toggle",()=>{u=N.open}),o.querySelector("[data-gps-cross-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),x("approval",{crossSessionAlert:!Ge})}),o.querySelectorAll("[data-gps-bgplan]").forEach(i=>{i.addEventListener("click",k=>{k.stopPropagation(),x("approval",{bgPlanAlert:i.getAttribute("data-gps-bgplan")||"approval_and_plan"})})}),o.querySelectorAll("[data-gps-remind]").forEach(i=>{i.addEventListener("click",k=>{k.stopPropagation(),x("approval",{approvalRemindSec:Number(i.getAttribute("data-gps-remind")||120)})})}),o.querySelector("[data-gps-praise-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),x("approval",{praiseMode:!Qe})}),o.querySelector("[data-gps-subdlg-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),x("approval",{subagentDialogue:!ne})}),o.querySelector("[data-gps-tok-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),x("approval",{tokenReport:!Oe},!0)}),o.querySelector("[data-gps-compact-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),x("approval",{compactNotify:!he})});let oe=i=>{let k=Math.max(1,Math.min(50,Math.round(Number(i)||5)));x("approval",{quotaAlert:!0,quotaThreshold:k}),n()};o.querySelectorAll("[data-gps-qth]").forEach(i=>{i.addEventListener("click",k=>{k.stopPropagation(),oe(i.getAttribute("data-gps-qth"))})});let Ye=o.querySelector("[data-gps-qinput]");return Ye&&Ye.addEventListener("change",i=>{i.stopPropagation(),oe(Ye.value)}),o.querySelector("[data-gps-quota-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),x("approval",{quotaAlert:!Te})}),o.querySelector("[data-gps-sound-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),x("sound",{soundEnabled:!ee})}),o.querySelector("[data-gps-alertsound-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),x("sound",{alertSound:!$e})}),o.querySelector("[data-gps-scene-toggle]")?.addEventListener("click",i=>{i.stopPropagation(),x("sound",{sceneAwareness:!v})}),o.querySelectorAll("[data-gps-pomo]").forEach(i=>{i.addEventListener("click",k=>{k.stopPropagation(),x("sound",{pomodoroMin:Number(i.getAttribute("data-gps-pomo")||45)})})}),o.querySelectorAll("[data-gps-del-fact]").forEach(i=>{i.addEventListener("click",k=>{k.stopPropagation();let de=i.getAttribute("data-gps-del-fact");de&&(r({type:"deleteFact",id:de}),O(o,"data"))})}),I(o.querySelector("[data-gps-clear-mem]"),"\u6E05\u7A7A\u8BB0\u5FC6",()=>{r({type:"clearMemory"}),O(o,"data")}),I(o.querySelector("[data-gps-clear-conv]"),"\u6E05\u7A7A\u4F1A\u8BDD",()=>{r({type:"clearConversations"}),O(o,"data")}),!0}return{ensureSettingsMounted:V}}var Ve=Object.freeze({DETACHED:"DETACHED",MOUNTING:"MOUNTING",MOUNTED:"MOUNTED",DEGRADED:"DEGRADED",RECOVERING:"RECOVERING"});function Na({findAnchor:t,isConnected:r,mountToAnchor:s,debounceMs:a=120,baseBackoffMs:n=300,maxBackoffMs:b=8e3,degradeThreshold:g=5,nowMs:l=()=>Date.now(),onStateChange:y=()=>{}}={}){let E=Ve.DETACHED,P=0,u=0,h=0,j="init",z=!1,S=!1,O=null,I=null;function V(G,_){if(_&&(j=String(_)),E!==G){E=G;try{y(K())}catch{}}}function M(){O&&(clearTimeout(O),O=null),I&&(clearTimeout(I),I=null)}function K(){return{state:E,failCount:P,remountCount:u,nextRetryAt:h,lastReason:j}}function q(G){S||I||(I=setTimeout(()=>{I=null,S||o("backoff_retry")},Math.max(20,G)))}function o(G="probe"){if(S)return!1;let _=l();if(E===Ve.MOUNTED){if(typeof r=="function"?!!r():!0)return!0;V(Ve.RECOVERING,G||"detached_from_dom")}else if(E===Ve.DEGRADED){if(G!=="dom_mutation"&&G!=="manual")return!1;V(Ve.RECOVERING,G)}else if(E===Ve.DETACHED){if(h>_&&G==="probe")return!1;V(Ve.MOUNTING,G)}let we=typeof t=="function"?t():null;if(we&&typeof s=="function"&&s(we))return z&&E===Ve.RECOVERING&&(u+=1),z=!0,P=0,h=0,I&&(clearTimeout(I),I=null),V(Ve.MOUNTED,G||"mounted"),!0;if(P+=1,P>=g)return h=0,I&&(clearTimeout(I),I=null),V(Ve.DEGRADED,G||"anchor_missing_degraded"),!1;let st=Math.min(b,n*Math.pow(2,Math.max(0,P-1)));return h=_+st,V(Ve.DETACHED,G||"anchor_missing"),q(st),!1}function C(G="dom_mutation"){S||O||(O=setTimeout(()=>{O=null,S||o(G)},Math.max(10,a)))}function f(){S||(M(),P=0,h=0,z=!1,V(Ve.DETACHED,"reset"))}function Fe(){S=!0,M()}return{probe:o,scheduleProbe:C,reset:f,destroy:Fe,getSnapshot:K}}var Ct=450,zt=2600;function za(){return{firstSeenAt:new Map,armedUntil:new Map}}function Oa(t,r=Date.now(),s){if(!s||!s.firstSeenAt)return;let a=new Set;for(let n of t||[])!n||!n.id||(a.add(n.id),s.firstSeenAt.has(n.id)||s.firstSeenAt.set(n.id,r));for(let n of Array.from(s.firstSeenAt.keys()))a.has(n)||(s.firstSeenAt.delete(n),s.armedUntil?.delete(n))}function Ha({confId:t,decision:r,riskLevel:s="low",nowMs:a=Date.now(),state:n}={}){if(String(r||"").toLowerCase()==="reject")return{allowed:!0,reason:"ok"};if(!t||!n)return{allowed:!0,reason:"ok"};let g=n.firstSeenAt?.get(t);if(typeof g=="number"){let l=a-g;if(l>=0&&l<Ct)return{allowed:!1,reason:"cooling",remainingMs:Ct-l}}if(s==="high"){let l=n.armedUntil?.get(t)||0;return a>l?(n.armedUntil?.set(t,a+zt),{allowed:!1,reason:"needs_arm",remainingMs:zt}):(n.armedUntil?.delete(t),{allowed:!0,reason:"ok",ackHighRisk:!0})}return{allowed:!0,reason:"ok"}}function ui(t){return t==="plan_review"?'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="2.5" width="10" height="11" rx="1.5"/><path d="M5.5 6h5M5.5 8.8h5M5.5 11.4h3"/></svg>':t==="turn_done"?'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg>':'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5L14 13H2L8 2.5z"/><path d="M8 6.5v3M8 11.3h.01"/></svg>'}function Ya({surface:t="desktop",items:r=[],maxVisible:s=4,guardState:a=null,nowMs:n=Date.now()}={}){let b=Array.isArray(r)?r:[];if(!b.length)return"";let g=b.slice(0,Math.max(1,s)),l=Math.max(0,b.length-g.length),y=t==="desktop",E=g.map(u=>{let h=u.kind==="plan_review"?"plan":u.kind==="turn_done"?"done":"",j=ui(u.kind),z=u.kind==="plan_review"?`${j}\u7B49\u62CD\u677F`:u.kind==="turn_done"?`${j}\u5DF2\u5B8C\u6210`:`${j}\u5F85\u5BA1\u6279`,S=L(u.id),O=u.riskLevel||"low",I=O==="high",V=a?.firstSeenAt?.get(u.id),M=typeof V=="number"&&n-V>=0&&n-V<Ct,K=I&&(a?.armedUntil?.get(u.id)||0)>=n,q=(M?" is-cooling":"")+(K?" is-armed":""),o=K?"\u518D\u70B9\u786E\u8BA4":"\u5141\u8BB8",C=K?"\u518D\u70B9\u786E\u8BA4":"\u540C\u610F\u7EE7\u7EED",f="";if(y){u.kind==="approval"&&u.canQuickAction?f='<div class="conf-actions"><button class="conf-act allow'+q+'" data-conf-act="allow" data-conf-id="'+S+'">'+o+'</button><button class="conf-act reject" data-conf-act="reject" data-conf-id="'+S+'">\u62D2\u7EDD</button></div>':u.kind==="plan_review"&&(f='<div class="conf-actions">'+(u.canQuickAction?'<button class="conf-act allow'+q+'" data-conf-act="allow" data-conf-id="'+S+'">'+C+'</button><button class="conf-act" data-conf-focus="1" data-conf-id="'+S+'">\u53BB\u67E5\u770B</button>':'<button class="conf-act allow" data-conf-focus="1" data-conf-id="'+S+'">\u53BB\u62CD\u677F</button>')+'<button class="conf-act" data-conf-dis="'+S+'">\u5DF2\u5904\u7406</button></div>');let G=I?'<span class="conf-kind risk">\u9AD8\u5371</span>':"";return'<div class="conf-card'+(I?" conf-risk-high":"")+'" data-conf-id="'+S+'" data-risk="'+L(O)+'" data-conf-wt="'+L(u.windowTitle||"")+'" data-conf-pn="'+L(u.projectName||"")+'"><div class="conf-head"><span class="conf-proj"><span class="conf-dot" style="background:'+L(u.projectColor||"#a1a1aa")+'"></span>'+L((u.projectName||"Antigravity")+" \xB7 "+(u.sessionTitle||""))+'</span><span class="conf-right">'+G+'<span class="conf-kind '+h+'">'+z+'</span><span class="conf-time">'+(u.elapsedSec||0)+'s</span><button class="conf-dismiss" title="\u5FFD\u7565" data-conf-dis="'+S+'">\xD7</button></span></div><div class="conf-sum">'+L(u.summary||"")+"</div>"+f+"</div>"}u.kind==="approval"&&u.canQuickAction?f='<div class="gp-card-acts"><button type="button" class="gp-card-act allow'+q+'" data-gpc-act="allow" data-gpc-id="'+S+'">'+o+'</button><button type="button" class="gp-card-act reject" data-gpc-act="reject" data-gpc-id="'+S+'">\u62D2\u7EDD</button></div>':u.kind==="plan_review"&&(f=u.canQuickAction?'<div class="gp-card-acts"><button type="button" class="gp-card-act allow'+q+'" data-gpc-act="allow" data-gpc-id="'+S+'">'+C+'</button><button type="button" class="gp-card-act" data-gpc-focus="'+S+'">\u53BB\u67E5\u770B</button><button type="button" class="gp-card-act" data-gpc-del="'+S+'">\u5DF2\u5904\u7406</button></div>':'<div class="gp-card-acts"><button type="button" class="gp-card-act" data-gpc-focus="'+S+'">\u53BB\u62CD\u677F</button><button type="button" class="gp-card-act" data-gpc-del="'+S+'">\u5DF2\u5904\u7406</button></div>');let Fe=I?'<span class="gp-card-kind risk">\u9AD8\u5371</span>':"";return'<div class="gp-card'+(I?" gp-risk-high":"")+'" data-gpc-card="'+S+'" data-risk="'+L(O)+'"><div class="gp-card-head"><span class="gp-card-proj"><span class="gp-card-dot" style="background:'+L(u.projectColor||"#a1a1aa")+'"></span>'+L((u.projectName||"Antigravity")+" \xB7 "+(u.sessionTitle||""))+'</span><span class="gp-card-meta">'+Fe+'<span class="gp-card-kind '+h+'">'+z+"</span><span>"+(u.elapsedSec||0)+'s</span><button type="button" class="gp-card-del" data-gpc-del="'+S+'" title="\u5FFD\u7565">\xD7</button></span></div><div class="gp-card-sum">'+L(u.summary||"")+"</div>"+f+"</div>"}).join("");if(y){let u=l>0?'<div class="conf-overflow"><span>+'+l+' \u6761\u5F85\u786E\u8BA4</span><button class="conf-dismiss" id="btnDismissAllConf" title="\u5FFD\u7565\u5168\u90E8">\u5FFD\u7565\u5168\u90E8</button></div>':"";return'<div class="approval-stack" id="approvalStack">'+E+u+"</div>"}let P=l>0?'<div class="gp-stack-more"><span>+'+l+' \u6761\u5F85\u786E\u8BA4</span><button type="button" class="gp-card-del" data-gpc-clear="1" title="\u5FFD\u7565\u5168\u90E8">\u5FFD\u7565\u5168\u90E8</button></div>':"";return E+P}function ja({isEnabled:t=()=>!0}={}){let r=null;function s(){if(!t()||typeof window>"u")return null;let b=window.AudioContext||window.webkitAudioContext;if(!b)return null;if(!r)try{r=new b}catch{return null}if(r.state==="suspended")try{r.resume().catch(()=>{})}catch{}return r}function a(b,{type:g="sine",freqStart:l,freqEnd:y,startOffset:E=0,duration:P=.12,peak:u=.055}){let h=b.currentTime+E,j=b.createOscillator(),z=b.createGain();j.type=g,j.frequency.setValueAtTime(l,h),y&&y!==l&&j.frequency.exponentialRampToValueAtTime(Math.max(20,y),h+P),z.gain.setValueAtTime(1e-4,h),z.gain.linearRampToValueAtTime(u,h+Math.min(.02,P*.25)),z.gain.exponentialRampToValueAtTime(1e-4,h+P),j.connect(z),z.connect(b.destination),j.start(h),j.stop(h+P+.015)}function n(b){if(!t())return!1;let g=s();if(!g)return!1;try{return b==="CHIME"?(a(g,{type:"sine",freqStart:1046.5,freqEnd:1174.7,duration:.09,peak:.045}),a(g,{type:"sine",freqStart:1567.98,freqEnd:1567.98,startOffset:.07,duration:.13,peak:.04})):b==="PURR"?(a(g,{type:"triangle",freqStart:120,freqEnd:138,duration:.14,peak:.055}),a(g,{type:"triangle",freqStart:132,freqEnd:112,startOffset:.15,duration:.16,peak:.045})):b==="SPARKLE"?(a(g,{type:"sine",freqStart:1318.5,startOffset:0,duration:.08,peak:.04}),a(g,{type:"sine",freqStart:1661.2,startOffset:.055,duration:.09,peak:.042}),a(g,{type:"sine",freqStart:1975.5,startOffset:.11,duration:.14,peak:.045})):b==="BOING"?(a(g,{type:"sine",freqStart:250,freqEnd:520,duration:.09,peak:.05}),a(g,{type:"sine",freqStart:520,freqEnd:310,startOffset:.08,duration:.1,peak:.035})):b==="ANGRY"&&(a(g,{type:"sawtooth",freqStart:230,freqEnd:170,duration:.08,peak:.03}),a(g,{type:"sawtooth",freqStart:210,freqEnd:145,startOffset:.09,duration:.09,peak:.03})),!0}catch{return!1}}return{play:n,unlock:()=>!!s()}}var Ga={quiet:[75e3,14e4],normal:[35e3,65e3],lively:[18e3,32e3]};function Ua(t="normal",r=Math.random){let s=Ga[t]||Ga.normal,[a,n]=s,b=Math.max(0,Math.min(.999999,Number(r())));return Math.round(a+b*(n-a))}function Xa(t={}){return!(!t||typeof t!="object"||t.isDragging||t.isDropping||t.isSleeping||t.isChatOpen||t.isWaitingReply||t.isApprovalActive||t.isAgentBusy||t.isContextMenuOpen||t.isHiddenByBlacklist||t.isSettingsOpen)}var Ot={catgirl:[{pose:"loaf",text:"\u50CF\u5C0F\u9762\u5305\u4E00\u6837\u8DB4\u5728\u8FB9\u4E0A\u966A\u4F60\u5199\u4EE3\u7801\u55B5~"},{pose:"stretch",text:"\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726 \u4E3B\u4EBA\u4E5F\u52A8\u52A8\u80A9\u8180\u5440"},{pose:"drink",text:"\u5428\u5428\u5428\u70AB\u534A\u676F\u6C34\uFF0C\u63D0\u9192\u4E3B\u4EBA\u522B\u4E00\u76F4\u76EF\u7740\u5C4F\u5E55~"},{pose:"yawn",text:"\u54C8\u554A\u2026\u4EE3\u7801\u8DD1\u5F97\u633A\u7A33\u561B\uFF0C\u6211\u5728\u65C1\u8FB9\u772F\u4F1A\u513F\u773C\u775B\u55B5"},{pose:"happy",text:"\u56DB\u8292\u661F\u53D1\u9970\u4E00\u95EA\u4E00\u95EA\u7684\uFF0C\u4ECA\u5929\u624B\u611F\u4E0D\u9519\u5BF9\u5427\u2726"},{pose:"thinking",text:"\u6211\u5728\u6084\u6084\u6570\u4E3B\u4EBA\u4E00\u5171\u6572\u4E86\u591A\u5C11\u6B21\u56DE\u8F66\u952E\u55B5\u2026"}],roast_dev:[{pose:"puffed",text:"\u8FD9\u4E48\u4E45\u6CA1\u52A8\u9759\uFF0C\u4E0D\u4F1A\u5728\u618B\u4E00\u4E2A\u60CA\u5929\u5927\u91CD\u6784\u5427\uFF1F"},{pose:"drink",text:"\u5148\u559D\u53E3\u5496\u5561\u51B7\u9759\u4E0B\uFF0C\u7B49\u4E0B Bug \u81EA\u5DF1\u5C31\u8DD1\u51FA\u6765\u4E86"},{pose:"loaf",text:"\u8DB4\u7740\u56F4\u89C2\u4F60\u5199\u4EE3\u7801\u6BD4\u770B\u756A\u4E0B\u996D\u591A\u4E86\u3002"},{pose:"stretch",text:"\u9888\u690E\u53D1\u51FA\u6297\u8BAE\u8B66\u544A\u5566\uFF0C\u4F38\u4E2A\u61D2\u8170\u518D\u7EE7\u7EED\u5377\uFF01"},{pose:"thinking",text:"\u521A\u624D\u90A3\u6BB5\u903B\u8F91\u6211\u770B\u633A\u987A\u773C\u7684\uFF0C\u53EF\u522B\u624B\u6ED1\u5220\u6389\u4E86\u554A~"},{pose:"proud",text:"\u4ECA\u65E5\u62A5\u9519\u8BA1\u6570\u8FD8\u7B97\u53EF\u63A7\uFF0C\u7EE7\u7EED\u4FDD\u6301\u96F6\u7EA2\u5B57\uFF01"}],gentle_senpai:[{pose:"drink",text:"\u7A0D\u5FAE\u62BF\u4E00\u53E3\u6E29\u6C34\u6B47\u5341\u79D2\u5427\uFF0C\u8282\u594F\u6162\u4E00\u70B9\u4E5F\u6CA1\u5173\u7CFB~"},{pose:"loaf",text:"\u6211\u5C31\u5B89\u9759\u8DB4\u5728\u4E00\u65C1\u5B88\u7740\uFF0C\u9047\u5230\u96BE\u9898\u968F\u65F6\u70B9\u6211\u8BF4\u8BDD\u54E6"},{pose:"stretch",text:"\u4E45\u5750\u5BB9\u6613\u80A9\u9178\u5462\uFF0C\u4E00\u8D77\u62AC\u624B\u4F38\u4E2A\u61D2\u8170\u5427\u2726"},{pose:"happy",text:"\u4E00\u70B9\u70B9\u63A8\u8FDB\u5C31\u5DF2\u7ECF\u5F88\u68D2\u5566\uFF0C\u4E0D\u7528\u6025\u7740\u4E00\u53E3\u5403\u6210\u80D6\u5B50~"},{pose:"yawn",text:"\u773C\u775B\u89C9\u5F97\u5E72\u7684\u8BDD\uFF0C\u8BB0\u5F97\u671B\u4E24\u773C\u7A97\u5916\u653E\u677E\u4E00\u4E0B"}],tsundere:[{pose:"puffed",text:"\u54FC\uFF0C\u6211\u624D\u4E0D\u662F\u4E00\u76F4\u5728\u7B49\u4F60\u5F00\u53E3\u5462\uFF0C\u53EA\u662F\u987A\u4FBF\u8DEF\u8FC7\uFF01"},{pose:"loaf",text:"\u684C\u9762\u4E0A\u8FD9\u5757\u5730\u65B9\u521A\u597D\u88AB\u6211\u5F81\u7528\u6652\u592A\u9633\u4E86\u55B5~"},{pose:"drink",text:"\u5582\u3001\u5582\uFF0C\u518D\u4E0D\u559D\u6C34\u5F85\u4F1A\u5934\u6655\u6211\u53EF\u4E0D\u7BA1\u4F60\u54E6\u2026\u{1F4A7}"},{pose:"coaxed",text:"\u5176\u5B9E\u2026\u4F60\u4E13\u5FC3\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8FD8\u633A\u9760\u8C31\u7684\u561B\u3002"},{pose:"stretch",text:"\u624D\u4E0D\u662F\u65E0\u804A\u5462\uFF0C\u732B\u732B\u505A\u4E2A\u62C9\u4F38\u5F88\u6B63\u5E38\u5427\uFF01"}],genki:[{pose:"happy",text:"\u8036\uFF01\u80FD\u91CF\u6761\u6EE1\u683C\u5F85\u547D\u4E2D\uFF0C\u968F\u65F6\u51C6\u5907\u966A\u4E3B\u4EBA\u51B2\u523A\u2726"},{pose:"stretch",text:"\u4E00\u4E8C\u4E09\u4F38\u61D2\u8170\uFF01\u72B6\u6001\u8D85\u7EDD\u597D\u55B5~"},{pose:"drink",text:"\u5E72\u676F\u65F6\u95F4\uFF01\u70AB\u5B8C\u8FD9\u53E3\u6C34\u7EE7\u7EED\u5237\u7EFF\u6240\u6709\u6D4B\u8BD5\uFF01"},{pose:"proud",text:"\u4ECA\u5929\u4E5F\u662F\u6548\u7387\u62C9\u6EE1\u7684\u4E00\u5929\uFF0C\u68D2\u68D2\u54D2\u2726"},{pose:"loaf",text:"\u4E34\u65F6\u5145\u7535\u8DB4\u4E09\u5341\u79D2\uFF0C\u4E0B\u4E00\u8F6E\u7ACB\u523B\u6EE1\u8840\u590D\u6D3B~"}],concise:[{pose:"drink",text:"\u8865\u6C34\u63D0\u9192\uFF1A\u559D\u53E3\u6C34\u3002"},{pose:"stretch",text:"\u4E45\u5750\u63D0\u793A\uFF1A\u6D3B\u52A8\u4E00\u4E0B\u80A9\u9888\u3002"},{pose:"loaf",text:"\u5F85\u547D\u4E2D\uFF0C\u6709\u9700\u8981\u968F\u65F6\u70B9\u51FB\u5BF9\u8BDD\u3002"},{pose:"happy",text:"\u5F53\u524D\u72B6\u6001\u6B63\u5E38\uFF0C\u7EE7\u7EED\u4FDD\u6301\u8282\u594F\u2726"},{pose:"idle",text:"\u96F7\u8FBE\u5F85\u547D\uFF0C\u968F\u65F6\u54CD\u5E94\u6307\u4EE4\u3002"}]};function Wa(t,r={},s=Math.random){let a=Array.isArray(t)&&t.length?t:Ot.catgirl,n=r?.lastLine||"",b=r?.lastPose||"",g=a.filter(E=>E.text!==n&&E.pose!==b);g.length||(g=a.filter(E=>E.text!==n)),g.length||(g=a.filter(E=>E.pose!==b)),g.length||(g=a);let l=Math.max(0,Math.min(.999999,Number(s()))),y=g[Math.floor(l*g.length)];return{text:y.text,pose:y.pose}}var Ht="0.7.0-af2a5472";function fi(t){if(!(t>0)||!Number.isFinite(t))return"\u5373\u5C06\u5237\u65B0";let r=Math.max(1,Math.round(t/1e3)),s=Math.floor(r/86400),a=Math.floor(r%86400/3600),n=Math.floor(r%3600/60);return s?s+"d"+a+"h":a?a+"h"+n+"m":Math.max(1,n)+"m"}function mi(t,r){try{let ot=function(){let e=v?.settings?.skin||"default",c=Nt(f,e,!1);l.style.setProperty("--pet-accent",c.accent),y.style.setProperty("--pet-accent",c.accent)},et=function(){if(!Z)return;let e=!!String(we?.value||"").trim()&&!U;Z.classList.toggle("is-ready",e)},ge=function(e){try{typeof window.__geminiPetCmd=="function"&&window.__geminiPetCmd(JSON.stringify(e))}catch{}},sa=function(){try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(e=>{e!==l&&(e.removeAttribute("data-gp-live"),e.remove())})}catch{}},Tt=function(e=Date.now()){return!!(U||He&&e<ve)},_t=function(e,c,Y=6500){Pe&&(clearTimeout(Pe),Pe=null),He=e||"",pt=c||"",ve=He?Date.now()+Y:0,He&&(Pe=setTimeout(()=>{if(Pe=null,!a()){De();return}Date.now()>=ve-30&&(He="",pt="",ve=0,F(!0))},Y+40)),F(!0)},Gt=function(){Ue&&(clearTimeout(Ue),Ue=null),$&&(clearTimeout($),$=null)},qe=function(e,c,Y=3600,B=""){if(!a()){De();return}Gt();let R=Math.max(600,Number(Y)||3600);D=e,Qe=c,Te=B,ie=Date.now()+R,F(!0),Ue=setTimeout(()=>{if(Ue=null,!a()){De();return}Date.now()>=ie-30&&(D="",Qe="",Te="",ie=0,F(!0))},R+40)},Va=function(){let e=Date.now();if(i=e,ne.play("PURR"),Gt(),ie>e&&(D==="dizzy"||D==="redhot")||H&&H.getShakeScore()>=5){H&&H.setShakeScore(0),ie=0,qe("coaxed","\u54FC\u2026\u5495\u565C\u565C\u2026\u624D\u4E0D\u662F\u56E0\u4E3A\u88AB\u987A\u6BDB\u624D\u539F\u8C05\u4F60\u55B5\uFF01",3400,"\u2665"),ge({type:"headpat"});return}if(v?.main?.status==="error"){ie=0,qe("forgiven","\u597D\u561B\u2026\u770B\u5728\u4E3B\u4EBA\u6478\u5934\u54C4\u6211\u7684\u4EFD\u4E0A\uFF0C\u5C31\u4E0D\u8DDF\u62A5\u9519\u8BA1\u8F83\u5566\u55B5~",3200,"\u2665"),ge({type:"headpat"});return}pe=e+2600,F(!0),$=setTimeout(()=>{$=null,a()&&F(!0)},2650),ge({type:"headpat"}),v?.chatOnline&&v?.settings?.ambientAiEnabled!==!1&&ge({type:"ambientPoke",kind:"pat"})},Ut=function(e){if(se=!!e,f.style.display=se?"":"none",se){ne.unlock(),ot();let c=v?.affinity?.label||"",Y=(v?.tonePresets||[]).find(B=>B.id===(v?.settings?.tonePreset||"catgirl"));Fe&&(Fe.textContent=Y?.label||"Gemini \u5A18"),G&&(G.textContent=c),et(),setTimeout(()=>{try{we?.focus()}catch{}},20)}else U||_t("","",0);F(!0)},Xt=function(){if(!a()){De();return}if(i=Date.now(),v?.settings?.typingSync===!1)return;let e=Date.now();Ye=Ye.filter(Y=>e-Y<1500),Ye.push(e);let c=v?.main?.status||"idle";H.isDragging()||pe>e||Tt(e)||c!=="idle"&&c!=="bored"||(Ye.length>=9?(D!=="happy"||e>ie-500)&&qe("happy","\u54C7\uFF01\u4E3B\u4EBA\u6253\u5B57\u624B\u901F\u597D\u50CF\u95EA\u7535\u5440\u2726",2400,"\u2726"):!Q&&D!=="dizzy"&&D!=="redhot"&&(D!=="listening"||e>ie-400)&&qe("listening","\u55EF\u55EF\uFF0C\u8BA4\u771F\u542C\u4E3B\u4EBA\u6572\u6307\u4EE4\u4E2D\u55B5\uFF5E",2e3,"\u266A"))},Ka=function(e){if(!e)return!1;if(l.parentElement!==e){try{getComputedStyle(e).position==="static"&&(e.style.position="relative")}catch{}e.appendChild(l),N=e}let c=Ta(e);if(oe!==c){if(oe)try{oe.removeEventListener("input",Xt,!0)}catch{}oe=c,oe.addEventListener("input",Xt,!0)}return!0},$a=function(e="render"){return a()?(sa(),Pt.probe(e)):(De(),!1)},Qa=function(e){let Y=(e==="loaf"?-2:-8)+ae;l.style.right=Math.round(fe)+"px",l.style.bottom="calc(100% + "+Math.round(Y)+"px)"},oa=function(){let e=Number(v?.settings?.quotaThreshold??5);return Number.isFinite(e)?Math.max(1,Math.min(50,Math.round(e))):5},Wt=function(e){if(!e||!Array.isArray(e.groups)||!e.groups.length)return it;Yt=e;let c=String(e?.speed?.model||v?.main?.modelName||""),Y=/claude|anthropic|sonnet|opus|haiku|gpt/i.test(c),B=e.groups.find(Ze=>{let We=((Ze.id||"")+" "+(Ze.name||"")).toLowerCase();return Y?/3p|claude|anthropic|gpt/.test(We):/gemini/.test(We)})||e.groups[0];if(!B)return it;let R=Ze=>{if(!Ze||Ze.available===!1||Ze.disabled)return null;if(Ze.expired)return 1;let We=typeof Ze.remaining=="number"?Ze.remaining:Ze.remainingFraction;return typeof We=="number"&&Number.isFinite(We)&&We>=0&&We<=1?We:null},Be=B.windows?.["5h"]||B.fiveHour,Se=B.windows?.weekly||B.weekly,me=R(Be),Re=R(Se),re=[];me!==null&&re.push("5h "+Math.round(me*100)+"%"),Re!==null&&re.push("\u5468 "+Math.round(Re*100)+"%");let Le=B.name||B.id||"\u5F53\u524D\u6A21\u578B",gt=re.length?Le+" \xB7 "+re.join(" \xB7 "):Le,xt=null,je=null,X=null;me!==null&&(Re===null||me<=Re)?(xt="5h\u989D\u5EA6",je=me,X=Be):Re!==null&&(xt="\u5468\u989D\u5EA6",je=Re,X=Se);let xe=oa(),Xe=je!==null&&je<xe/100,mt=je!==null?je*100:100,lt=mt<1&&mt>0?mt.toFixed(1):String(Math.round(mt)),Kt=X?.resetAt?Math.max(0,Date.parse(X.resetAt)-Date.now()):0,T=fi(Kt);it={groupName:Le,fivePct:me!==null?Math.round(me*100):null,weekPct:Re!==null?Math.round(Re*100):null,minFrac:je,isLow:Xe,summaryText:gt,alertText:Xe?"\u26A0 "+Le+" "+xt+"\u4EC5\u5269 "+lt+"%\uFF08"+T+"\u540E\u5237\u65B0\uFF09\uFF0C\u5FEB\u6CA1\u7535\u5566\u55B5\u{1F50B}":""};let le=v?.settings?.quotaAlert!==!1,Ae=Date.now();return Xe&&le&&(!jt||Ae-na>3e5)&&(na=Ae,qe("tired",it.alertText,7e3,"\u{1F50B}"),ge({type:"quotaAlert",message:it.alertText})),jt=Xe,Et()&&ft&&ft.ensureSettingsMounted(),it},F=function(e){if(!$a()||!v)return;let c=v.settings||{},Y=c.displayMode!=="desktop";if(l.setAttribute("data-hidden",Y?"0":"1"),!Y)return;let B=Date.now(),R=v.main||{},Be=v.subagents||[],Se=Array.isArray(v.pendingConfirmations)?v.pendingConfirmations:[],me=Se.find(p=>p.kind==="approval"),Re=v.ambientBubble&&(!v.ambientBubble.expiresAt||B<v.ambientBubble.expiresAt)?v.ambientBubble:null,re=B<pe,Le=B<ie&&D,gt=Tt(B),xt=B<w,je=gt||R.active&&R.status!=="idle"&&R.status!=="bored"&&R.status!=="sleeping";v.compactEvent&&v.compactEvent.id&&v.compactEvent.id!==ue&&(ue=v.compactEvent.id,c.compactNotify!==!1&&!H.isDragging()&&!je&&qe("compact",v.compactEvent.summary||"\u4E0A\u4E0B\u6587\u5DF2\u81EA\u52A8\u538B\u7F29\u7626\u8EAB",3e3,""));let X=Re&&!me&&!se&&!gt&&!je?Re:null;if(X&&X.id!==dt){if(dt=X.id,Gt(),ie=0,pe=0,c.soundEnabled!==!1){let m=X.mood;ne.play(m==="redhot"||m==="puffed"?"ANGRY":m==="pat"||m==="coaxed"?"PURR":m==="celebrating"?"SPARKLE":"CHIME")}let p=Math.max(1200,(X.expiresAt||B+8500)-B);ee&&clearTimeout(ee),ee=setTimeout(()=>{!rt&&a()&&F(!0)},p+120)}let xe=H.isDragging(),Xe=H.isDragMoved(),mt=H.getShakeScore(),lt=R.status||"idle",Kt=!ut||lt==="error"||lt==="waiting_approval"||lt==="celebrating"||lt==="praising";if(lt!==ut){if(Kt||B-ht>=de)ut=lt,ht=B,Je&&(clearTimeout(Je),Je=null);else if(!Je){let p=Math.max(40,de-(B-ht)+10);Je=setTimeout(()=>{Je=null,a()&&F(!0)},p)}}let T=ut||lt,le=R.actionText||"\u5F85\u673A\u4E2D",Ae="";xe&&Xe?mt>=9?(T="redhot",le="\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",Ae="\u{1F4A2}"):mt>=5?(T="dizzy",le="\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",Ae="\u{1F4AB}"):(T="surprised",le="\u55B5\uFF01\uFF1F\u7A81\u7136\u88AB\u4E3B\u4EBA\u62CE\u8D77\u6765\u4E86\uFF01",Ae="\u2757"):me?(T="waiting_approval",le=me.summary||R.actionText||"\u6709\u540E\u53F0\u5BF9\u8BDD\u6B63\u5728\u7B49 Allow/Reject \u786E\u8BA4\u55B5\uFF01",Ae="\u23F3"):gt?U?(T="thinking",le="\u8BA4\u771F\u601D\u8003\u56DE\u590D\u4E2D\u2026",Ae="\u{1F4AD}"):(T=He,le=pt||"\u2026",Ae="\u2726"):re?(T="pat",le=Q==="loaf"?"\u8DB4\u7740\u88AB\u4E3B\u4EBA\u547C\u565C\u547C\u565C\u2026\u6696\u547C\u547C\u7684\u55B5\uFF5E":"\u547C\u565C\u565C\u2026\u518D\u591A\u6478\u4E24\u4E0B\u55B5\uFF5E",Ae="\u2665"):R.status==="praising"&&(!Le||D==="loaf")?(T="praising",le=R.praiseLine||R.actionText||"\u8F9B\u82E6\u5566~ \u8FD9\u5757\u4EA4\u63A5\u5F97\u5F88\u6F02\u4EAE\uFF01",Ae="\u2665"):Le?(T=D,le=Qe||va[D]||le,Ae=Te||""):ae>28?(T="floating",le="\u60AC\u505C\u5728\u534A\u7A7A\u5077\u770B\u4E3B\u4EBA\u5199\u5B57~\uFF08\u62D6\u4E0B\u53BB\u6216\u70B9\u5F52\u4F4D\u843D\u4E0B\uFF09"):Q==="float"?(T="floating",le=je?"\u53CD\u91CD\u529B\u60AC\u6D6E\u76EF\u7740\u5E72\u6D3B\u4E2D\uFF1A"+(R.actionText||"\u5DE5\u4F5C"):"\u53CD\u2014\u2014\u91CD\u2014\u2014\u529B\u2014\u2014\u55B5\uFF5E\uFF08\u6B63\u5728\u7A7A\u4E2D\u7FFB\u8EAB\uFF09"):Q==="loaf"?(T="loaf",le=je?"\u8DB4\u5728\u8F93\u5165\u6846\u4E0A\u76D1\u5DE5\u4E2D\uFF1A"+(R.actionText||"\u5DE5\u4F5C"):"\u8212\u8212\u670D\u670D\u8DB4\u5728\u8F93\u5165\u6846\u7BEE\u5B50\u4E0A\u6652\u592A\u9633\u55B5\uFF5E"):X?(T=X.mood||"happy",le=X.text||le,Ae=X.mood==="celebrating"?"\u2726":X.mood==="oops"?"\u{1F4A6}":""):d!==0&&!je&&(T="terminal",le=d>0?"\u6E9C\u8FBE\u6E9C\u8FBE\u2026\u5411\u53F3\u5DE1\u903B\u8FB9\u6846\u55B5\uFF5E":"\u54D2\u54D2\u54D2\u2026\u5728\u8F93\u5165\u6846\u4E0A\u6563\u6B65\u5DE1\u903B\u4E2D\uFF5E"),Qa(T);let We=Rt(v).digest+"|"+(Ee?"1":"0"),ti=Se.map(p=>`${p.id}:${p.remindCount||0}:${p.canQuickAction}:${p.elapsedSec||0}`),ga=JSON.stringify({h:re,pk:T,dl:le,fx:Ae,b:tt,m:R,s:Be,d:c.displayMode,p:c.praiseMode,sk:c.skin||"default",pp:c.pixelProps===!0,mp:Q,dr:xe&&Xe,lf:ae>28,wl:d,lb:xt,fl:ye,ap:k,pc:ti,cpo:se,ab:X?X.id:"",cw:U,am:He,au:ve>B,sn:We});if(!e&&ga===Me)return;Me=ga;let ua=!1;for(let p of Se){let m=ze.get(p.id);(m===void 0||(p.remindCount||0)>m)&&(ua=!0),ze.set(p.id,p.remindCount||0)}if(ua&&c.alertSound!==!1&&ne.play("CHIME"),We!==Ne){Ne=We;let p=wa({surface:"composer",state:v})+ka({surface:"composer",state:v,expanded:Ee});p?(q.style.display="",q.innerHTML=p,q.querySelectorAll("[data-gp-anchor-copy]").forEach(m=>{m.addEventListener("mousedown",A=>A.stopPropagation()),m.addEventListener("click",A=>{A.stopPropagation();let W=m.getAttribute("data-gp-anchor-copy")||"";W&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(W).catch(()=>{})})}),q.querySelectorAll("[data-gp-sentinel-copy]").forEach(m=>{m.addEventListener("mousedown",A=>A.stopPropagation()),m.addEventListener("click",A=>{A.stopPropagation();let W=m.getAttribute("data-gp-sentinel-copy")||"";W&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(W).catch(()=>{})})}),q.querySelectorAll("[data-gp-sentinel-snooze]").forEach(m=>{m.addEventListener("mousedown",A=>A.stopPropagation()),m.addEventListener("click",A=>{A.stopPropagation(),ge({type:"sentinelSnooze",durationMs:9e4})})}),q.querySelectorAll("[data-gp-duty-toggle]").forEach(m=>{m.addEventListener("mousedown",A=>A.stopPropagation()),m.addEventListener("click",A=>{A.stopPropagation(),Ee=!Ee,F(!0)})}),q.querySelectorAll("[data-gp-duty-ack]").forEach(m=>{m.addEventListener("mousedown",A=>A.stopPropagation()),m.addEventListener("click",A=>{A.stopPropagation(),Ee=!1,ge({type:"dutyAck"})})})):(q.style.display="none",q.innerHTML="")}let fa=JSON.stringify(Se);fa!==$e&&($e=fa,Oa(Se,B,Ce),Se.length?(o.style.display="",o.innerHTML=Ya({surface:"composer",items:Se,maxVisible:4,guardState:Ce,nowMs:B}),setTimeout(()=>{a()&&o.querySelectorAll(".gp-card-act.allow.is-cooling").forEach(p=>p.classList.remove("is-cooling"))},Ct+20),o.querySelectorAll("[data-gpc-del]").forEach(p=>{p.addEventListener("mousedown",m=>m.stopPropagation()),p.addEventListener("click",m=>{m.stopPropagation();let A=p.getAttribute("data-gpc-del");A&&ge({type:"confirmationDismiss",id:A})})}),o.querySelectorAll("[data-gpc-focus]").forEach(p=>{p.addEventListener("mousedown",m=>m.stopPropagation()),p.addEventListener("click",m=>{m.stopPropagation();let A=p.getAttribute("data-gpc-focus");A&&ge({type:"confirmationFocus",id:A})})}),o.querySelectorAll("[data-gpc-act]").forEach(p=>{p.addEventListener("mousedown",m=>m.stopPropagation()),p.addEventListener("click",m=>{m.stopPropagation();let A=p.getAttribute("data-gpc-id"),W=p.getAttribute("data-gpc-act");if(A&&W){let ea=p.closest(".gp-card")?.getAttribute("data-risk")||"low",Dt=Ha({confId:A,decision:W,riskLevel:ea,nowMs:Date.now(),state:Ce});if(!Dt.allowed){if(Dt.reason==="needs_arm"){let Bt=p.textContent;p.classList.add("is-armed"),p.textContent="\u518D\u70B9\u786E\u8BA4",setTimeout(()=>{!a()||p.disabled||Date.now()>(Ce.armedUntil.get(A)||0)&&(p.classList.remove("is-armed"),p.textContent=Bt)},zt+30)}return}p.disabled=!0,ge({type:"confirmationAction",id:A,decision:W})}})}),o.querySelectorAll("[data-gpc-card]").forEach(p=>{p.addEventListener("click",m=>{m.stopPropagation();let A=p.getAttribute("data-gpc-card");A&&ge({type:"confirmationFocus",id:A})})}),o.querySelector("[data-gpc-clear]")?.addEventListener("click",p=>{p.stopPropagation(),ge({type:"confirmationDismissAll"})})):(o.style.display="none",o.innerHTML=""));let wt=H.getActiveSkin();H.syncRigSkin(!1),K.style.display=c.pixelProps===!0?"":"none";let kt=T==="pat"?"pat.webp":ta[T]||"idle.webp";if(!re&&!xe&&!Le&&!gt&&R.status==="celebrating"&&Be.length>0&&T==="celebrating")kt="proud.webp";else if(!re&&!xe&&!Le&&!gt&&d!==0)kt=k%2===0?"running.webp":"happy.webp";else if(!re&&!xe&&!Le&&!gt&&!Q&&(T==="idle"||T==="bored")){let p=k%16;T==="bored"?kt=p===6||p===7||p===14||p===15?"yawn.webp":"hum.webp":kt=p===5||p===6?"idle-2.webp":p===11||p===12?"idle-3.webp":p===15?"yawn.webp":"idle.webp"}let $t=!1,ai=(p=>{if(wt!=="default"){let m="skins/"+wt+"/";if(n[m+p])return n[m+p];if(p==="edge_left_peek.webp"&&n[m+"edge_right_peek.webp"])return $t=!0,n[m+"edge_right_peek.webp"];if(p==="mini.webp"){if(n[m+"compact.webp"])return n[m+"compact.webp"];if(n[m+"idle.webp"])return n[m+"idle.webp"]}if(n[m+"idle.webp"])return n[m+"idle.webp"]}return n[p]?n[p]:p==="edge_left_peek.webp"&&n["edge_right_peek.webp"]?($t=!0,n["edge_right_peek.webp"]):p==="mini.webp"?n["compact.webp"]||n["idle.webp"]||"":n["idle.webp"]||H.resolveSprite(p)})(kt),St=R.status==="praising"&&!xe&&!re,nt=["gp-main"];xe&&Xe?nt.push("gp-dragged"):T==="dizzy"||T==="redhot"?nt.push("gp-dizzy"):T==="loaf"?nt.push("gp-loaf"):T==="floating"?nt.push("gp-floating"):d!==0?nt.push("gp-walking"):St?nt.push("gp-praising"):(re||T==="celebrating"||T==="happy"||T==="coaxed")&&nt.push("gp-happy"),xt&&nt.push("gp-land"),ye!==$t&&nt.push("gp-flip-left");let ii='<svg class="gp-pat-hand" viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><path d="M8 16 C8 10 13 6 19 6 C25 6 29 10 29 15 C29 20 25 23 18 23 C12 23 8 20 8 16 Z" fill="#ffe8dc" stroke="#7c3aed" stroke-width="2"/><path d="M13 13 L13 18 M18 12 L18 18 M23 13 L23 18" stroke="#f472b6" stroke-width="1.8" stroke-linecap="round"/></svg>',ni=Be.length?Be.slice(0,4).map((p,m)=>{let A=p.status==="praised"||St&&!p.active,W=A?"chibi/f16.webp":ya[p.status]||"chibi/f8.webp",At=A?"happy.webp":ta[p.status]||"thinking.webp",ea=wt!=="default"?n["skins/"+wt+"/"+W]||H.resolveSprite(At)||n[W]||"":n[W]||"",Dt=(p.role?p.role+": ":"")+(p.actionText||""),Bt=m===0&&X?.subagentLine?X.subagentLine:"";return'<div class="gp-chibi-wrap" title="'+L(Dt)+'">'+(Bt?'<div class="gp-chibi-say">'+L(Bt)+"</div>":"")+'<div class="gp-chibi-tip">'+L(p.actionText||p.role)+'</div><div class="gp-chibi '+(A?"gp-praised":"")+'" style="animation-delay:'+(m*.2).toFixed(2)+'s">'+(A?ii+'<span class="gp-sub-heart">\u2665</span>':"")+'<img src="'+ea+'" alt="sub" /></div></div>'}).join(""):"",Qt=!xe&&!re&&!Le&&R.status==="celebrating"&&c.tokenReport!==!1&&!!R.turnTokenReport,qt=!xe&&!re&&!Le&&R.status==="waiting_approval",Jt=!!(X&&!xe&&!re&&!Le&&!qt),si=!se&&(xe&&Xe||re||Le||St||Qt||qt||Jt),Zt=St&&!xe&&!re&&!Le?R.praiseLine||"\u8F9B\u82E6\u5566\uFF5E\u6478\u6478\u5934\u5938\u5956\u55B5\u2726":qt?R.actionText||"\u23F3 \u6709\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85 Allow/Reject \u5BA1\u6279\u786E\u8BA4\u55B5\uFF01":Jt?X.text:Qt?R.turnTokenReport:re&&v?.memory?.quip&&Math.random()<.35?v.memory.quip:le,oi=Qt||typeof Zt=="string"&&Zt.indexOf("\u{1F4CA}")>=0?"token":qt||T==="tired"||T==="redhot"||T==="dizzy"||R.status==="error"?"warn":re||St||T==="pat"||T==="coaxed"||T==="praising"||T==="happy"?"praise":"soft";if(si){ot();let p=y.style.display==="none",m=ha(Zt);y.style.display="",y.setAttribute("data-mood",oi),E.textContent!==m&&(E.textContent=m,E.title=m);let A=Jt&&Array.isArray(X?.chips)?X.chips:[];A.length?(ce.style.display="",ce.innerHTML=A.map(W=>'<button type="button" class="gp-chip" data-amb-id="'+L(X.id)+'" data-amb-label="'+L(W.label)+'" data-amb-intent="'+L(W.intent||W.label)+'">'+L(W.label)+"</button>").join(""),ce.querySelectorAll(".gp-chip").forEach(W=>{W.addEventListener("mousedown",At=>{At.stopPropagation()}),W.addEventListener("click",At=>{At.stopPropagation(),ne.unlock(),ne.play("CHIME"),W.disabled=!0,ge({type:"ambientChip",utteranceId:W.getAttribute("data-amb-id")||"",chipLabel:W.getAttribute("data-amb-label")||"",chipIntent:W.getAttribute("data-amb-intent")||""})})})):(ce.style.display="none",ce.innerHTML=""),p&&(y.style.animation="none",y.offsetWidth,y.style.animation="")}else y.style.display="none",ce.style.display="none",ce.innerHTML="";let ma=JSON.stringify({subs:Be,isPraising:St,subSay:X?.subagentLine||"",skin:wt});ma!==Ke&&(Ke=ma,Be.length?(u.style.display="",u.innerHTML=ni):(u.style.display="none",u.innerHTML="")),h.className=nt.join(" "),j.style.display=ae>12||xe&&Xe?"none":"",xe&&Xe||(S.style.display!=="none"&&(S.style.display="none"),z.style.display!==""&&(z.style.display=""));let ba=wt+":"+kt;ba!==Ge&&(Ge=ba,z.src=ai),Ae?(J.style.display="",J.textContent=Ae):J.style.display="none",xe&&Xe?h.style.transform="rotate("+H.getDragTiltDeg().toFixed(1)+"deg) scale(1.04)":h.style.transform=""},ra=function(){if(Mt&&clearTimeout(Mt),!a())return;let e=Ua(v?.settings?.bubbleActivity||"normal");Mt=setTimeout(()=>{if(!a()){De();return}try{let c=Date.now(),Y=v?.main||{},B=v?.settings||{};if(B.displayMode==="desktop")return;if(B.staticFocusMode){d!==0&&(d=0,F(!0));return}if(!(!Tt(c)&&Xa({isDragging:H.isDragging(),isDropping:w>c,isSleeping:Y.status==="sleeping",isChatOpen:se,isWaitingReply:U,isApprovalActive:Y.status==="waiting_approval",isAgentBusy:!!(Y.active&&Y.status!=="idle"&&Y.status!=="bored"),isContextMenuOpen:!1,isHiddenByBlacklist:!1,isSettingsOpen:Et()}))){Y.active&&d!==0&&(d=0,F(!0));return}if(pe>c||c<ie||ae>28||Q||c-i<1e4)return;if(Math.random()<.25){i=c;let Be=Math.max(40,(N?.clientWidth||500)-96),Se=fe>Be*.65?-1:fe<36?1:Math.random()<.5?-1:1;d=Se,ye=Se>0;let me=Math.round(32+Math.random()*68),Re=Math.max(18,Math.min(Be,fe+Se*me)),re=fe-Re;_e&&(clearInterval(_e),_e=null),at&&(clearTimeout(at),at=null),F(!0),l.style.transition="transform 1.85s cubic-bezier(0.22, 1, 0.36, 1)",l.style.transform="translate3d("+re.toFixed(1)+"px,0,0)",_e=setInterval(()=>{if(!a()||d===0||H.isDragging()){clearInterval(_e),_e=null;return}k++,F(!1)},240),at=setTimeout(()=>{if(at=null,_e&&(clearInterval(_e),_e=null),!a()){De();return}!H.isDragging()&&d!==0&&(fe=Re,l.classList.add("gp-no-trans"),l.style.transition="",l.style.transform="",l.offsetHeight,l.classList.remove("gp-no-trans")),d=0,F(!0)},1900)}else{i=c;let Be=B.tonePreset||"catgirl",Se=Ot[Be]||Ot.catgirl,me=Wa(Se,he);he={lastLine:me.text,lastPose:me.pose},qe(me.pose||"happy",me.text,5600,"\u266A")}}finally{ra()}},e)},yt=function(){if(a())try{ge({type:"pageTelemetry",...ia()})}catch{}},De=function(){if(!la){la=!0;try{Mt&&clearTimeout(Mt)}catch{}try{ee&&clearTimeout(ee)}catch{}try{Je&&clearTimeout(Je)}catch{}try{Ue&&clearTimeout(Ue)}catch{}try{$&&clearTimeout($)}catch{}try{x&&clearTimeout(x)}catch{}try{Pe&&clearTimeout(Pe)}catch{}try{at&&clearTimeout(at)}catch{}try{_e&&clearInterval(_e)}catch{}try{clearInterval(Ja)}catch{}try{clearInterval(Za)}catch{}try{clearInterval(ei)}catch{}try{window.removeEventListener("focus",yt)}catch{}try{window.removeEventListener("blur",yt)}catch{}try{Pt.destroy()}catch{}try{H.cleanup()}catch{}try{Lt&&clearTimeout(Lt)}catch{}try{pa.disconnect()}catch{}try{oe&&oe.removeEventListener("input",Xt,!0)}catch{}try{l.removeAttribute("data-gp-live"),l.remove()}catch{}if(a()){try{document.getElementById(bt)?.remove()}catch{}try{document.getElementById(It)?.remove()}catch{}}}};if(window.__geminiComposerPet&&window.__geminiComposerPet.version===Ht)return window.__geminiComposerPet.setState(r),"already-mounted";try{window.__geminiComposerPet?.destroy?.()}catch{}try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(e=>{e.removeAttribute("data-gp-live"),e.remove()})}catch{}let s="gp-"+Math.random().toString(36).slice(2)+"-"+Date.now();window.__geminiComposerPetInst=s;let a=()=>window.__geminiComposerPetInst===s,n=t||{},b=[];setTimeout(()=>{try{for(let e of Object.values(n)){let c=new Image;c.src=e,typeof c.decode=="function"&&c.decode().catch(()=>{}),b.push(c)}}catch{}},80);let g=document.getElementById(It);g||(g=document.createElement("style"),g.id=It,document.head.appendChild(g)),g.textContent=Sa;let l=document.createElement("div");l.id="ag-gemini-pet-dock",l.setAttribute("data-ag-no-i18n",""),l.setAttribute("data-ag-owned","1"),l.setAttribute("data-gp-live","1"),l.setAttribute("data-gp-inst",s);let y=document.createElement("div");y.className="gp-toast",y.style.display="none",y.innerHTML='<div class="gp-toast-row"><span class="gp-toast-dot"></span><span class="gp-toast-txt"></span></div>';let E=y.querySelector(".gp-toast-txt"),P=document.createElement("div");P.className="gp-stage";let u=document.createElement("div");u.className="gp-chibis",u.style.display="none";let h=document.createElement("div");h.className="gp-main",h.title="\u6309\u4F4F\u62D6\u62FD(\u677E\u624B\u81EA\u7136\u4E0B\u843D \xB7 \u6447\u6643\u4F1A\u6655) \xB7 \u5355\u51FB\u8DA3\u5473\u52A8\u4F5C \xB7 \u53CC\u51FB\u6478\u5934 \xB7 \u53F3\u952E\u5207\u6362\u8DB4\u7740/\u7AD9\u7ACB";let j=document.createElement("div");j.className="gp-shadow";let z=document.createElement("img");z.alt="Gemini \u5A18";let S=document.createElement("div");S.className="gp-rig",S.style.display="none";let O=document.createElement("img");O.className="gp-rig-tail";let I=document.createElement("img");I.className="gp-rig-legl";let V=document.createElement("img");V.className="gp-rig-legr";let M=document.createElement("img");M.className="gp-rig-body",S.appendChild(O),S.appendChild(I),S.appendChild(V),S.appendChild(M);let K=Da({onHop:()=>{ne.play("CHIME"),ge({type:"interaction",kind:"props"}),qe("happy","\u50CF\u7D20\u5C0F\u4F19\u4F34\u548C\u5C0F\u4ED9\u4EBA\u638C\u4E5F\u5728\u8F93\u5165\u6846\u966A\u7740\u4E3B\u4EBA\u55B5\u2726",2400,"\u2726")}}),q=document.createElement("div");q.className="gp-sentinel-slot",q.style.display="none";let o=document.createElement("div");o.className="gp-stack",o.style.display="none";let C='<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 13V3.5M8 3.5L3.8 7.7M8 3.5L12.2 7.7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',f=document.createElement("div");f.className="gp-chat-pop",f.style.display="none",f.innerHTML='<div class="gp-chat-head"><span class="gp-chat-title"><span class="gp-chat-dot"></span><span class="gp-chat-name">\u539F\u7248\u732B\u5A18</span><span class="gp-chat-aff"></span></span><button type="button" class="gp-chat-close" title="\u6536\u8D77 (Esc)" aria-label="\u6536\u8D77">\xD7</button></div><div class="gp-chat-body">\u70B9\u6211\u804A\u804A\u8FD1\u51B5\uFF0C\u6216\u76F4\u63A5\u8F93\u5165 <code class="gp-cmd">/pat</code> <code class="gp-cmd">/loaf</code> <code class="gp-cmd">/sleep</code></div><form class="gp-chat-form"><input class="gp-chat-input" type="text" placeholder="\u8DDF Gemini \u5A18\u8BF4\u70B9\u5565..." /><button class="gp-chat-send" type="submit" title="\u53D1\u9001" aria-label="\u53D1\u9001">'+C+"</button></form>";let Fe=f.querySelector(".gp-chat-name"),G=f.querySelector(".gp-chat-aff"),_=f.querySelector(".gp-chat-body"),we=f.querySelector(".gp-chat-input"),st=f.querySelector(".gp-chat-form"),Z=f.querySelector(".gp-chat-send");for(let e of["mousedown","click","dblclick","contextmenu"])f.addEventListener(e,c=>{c.stopPropagation()});f.addEventListener("keydown",e=>{e.key==="Escape"&&!e.isComposing&&se&&(e.preventDefault(),e.stopPropagation(),Ut(!1))}),we?.addEventListener("input",et);let J=document.createElement("span");J.className="gp-fx",J.style.display="none";let ce=document.createElement("div");ce.className="gp-chips",ce.style.display="none",y.appendChild(ce);let rt=!1,dt="",ue="",ee=null;y.addEventListener("mouseenter",()=>{rt=!0}),y.addEventListener("mouseleave",()=>{rt=!1}),h.appendChild(j),h.appendChild(z),h.appendChild(S),h.appendChild(J),P.appendChild(u),P.appendChild(K),P.appendChild(h),l.appendChild(q),l.appendChild(o),l.appendChild(f),l.appendChild(y),l.appendChild(P);let Ge="",Ke="",$e="",Ne="",Ee=!1,ze=new Map,Ce=za(),v=r,ne=ja({isEnabled:()=>v?.settings?.soundEnabled!==!1}),se=!1,ke="",te="",U=!1,Oe="",he={lastLine:"",lastPose:""},pe=0,$=null,tt=!1,fe=54,ae=0,Q="",D="",Qe="",Te="",ie=0,Ue=null,He="",pt="",ve=0,Pe=null,d=0,w=0,x=null,ye=!1,Me="",N=null,oe=null,Ye=[],i=Date.now(),k=0,de=600,ut="",ht=0,Je=null,at=null,_e=null,it=null,Yt=null,jt=!1,na=0,H=null,vt=null;y.addEventListener("mousedown",e=>{e.stopPropagation(),vt={x:e.clientX,y:e.clientY}}),y.addEventListener("click",e=>{if(e.stopPropagation(),!(H.isDragging()||v?.main?.status==="waiting_approval")){if(vt&&Math.hypot(e.clientX-vt.x,e.clientY-vt.y)>=5){vt=null;return}vt=null,Ut(!se)}}),f.addEventListener("mousedown",e=>e.stopPropagation()),f.addEventListener("click",e=>e.stopPropagation()),f.querySelector(".gp-chat-close")?.addEventListener("click",e=>{e.stopPropagation(),Ut(!1)}),st?.addEventListener("submit",e=>{e.preventDefault(),e.stopPropagation();let c=String(we?.value||"").trim();!c||U||(ne.unlock(),U=!0,Oe="",d!==0&&(_e&&(clearInterval(_e),_e=null),at&&(clearTimeout(at),at=null),d=0,l.style.transition="",l.style.transform=""),Pe&&(clearTimeout(Pe),Pe=null),He="",pt="",ve=0,Z&&(Z.disabled=!0),_&&(_.innerHTML='<div class="gp-chat-q">\u6211: '+L(c)+'</div><div class="gp-chat-a" data-gp-stream="1">\u2026</div>',_.scrollTop=_.scrollHeight),we&&(we.value=""),et(),F(!0),ge({type:"chatSend",sessionId:ke||void 0,message:c}))}),H=Ra({dock:l,mainEl:h,mainImgEl:z,shadowEl:j,rigEl:S,rigTailEl:O,rigLegLEl:I,rigLegREl:V,rigBodyEl:M,toastEl:y,toastTxtEl:E,fxEl:J,sprites:n,getState:()=>v,isAlive:a,getCustomRight:()=>fe,setCustomRight:e=>{fe=e},getCustomLift:()=>ae,setCustomLift:e=>{ae=e},getManualPose:()=>Q,setManualPose:e=>{Q=e},getFlipLeft:()=>ye,setFlipLeft:e=>{ye=e},setWalkingDir:e=>{d=e},getCurrentAnchor:()=>N,setLastActivityAt:e=>{i=e},getLastMainFile:()=>Ge,setLastMainFile:e=>{Ge=e},getQuotaInfo:()=>it,render:e=>F(e),setTempReaction:qe,triggerHeadpat:Va,onSound:e=>ne.play(e),onInteraction:(e,c)=>ge({type:"interaction",kind:e,detail:c}),onAmbientPoke:e=>ge({type:"ambientPoke",kind:e}),isAiActive:()=>Tt(),onLandBounce:e=>{ne.play("BOING"),x&&(clearTimeout(x),x=null),w=Date.now()+e,F(!0),x=setTimeout(()=>{x=null,w=0,a()&&F(!0)},e+20)}});let Pt=Na({findAnchor:Ea,isConnected:()=>l.isConnected,mountToAnchor:Ka,debounceMs:120}),ft=null;ft=Fa({getState:()=>v,sendCmd:ge,getQuotaThreshold:oa,getQuotaInfo:()=>it,reEvaluateQuota:()=>{jt=!1,Yt&&Wt(Yt)},getManualPose:()=>Q,setManualPose:e=>{Q=e,ae=0},resetPetPosition:()=>{fe=54,ae=0,Q="",D="",ie=0},render:e=>F(e)});let Ja=setInterval(()=>{if(!a()){De();return}if((v?.settings||{}).displayMode==="desktop"||H.isDragging()||Tt()||se||pe>Date.now()||Date.now()<ie||Q)return;((v?.main?.status||"idle")==="idle"||d!==0)&&(k++,F(!1))},850),Mt=null;ra();let Lt=null,pa=new MutationObserver(()=>{if(!a()){De();return}l.isConnected||Pt.scheduleProbe("dom_mutation"),!Lt&&(Lt=setTimeout(()=>{if(Lt=null,!a()){De();return}sa(),!l.isConnected&&Pt.probe("dom_mutation")&&F(!0),!H.isDragging()&&Et()&&ft.ensureSettingsMounted()},120))});pa.observe(document.body,{childList:!0,subtree:!0});async function Vt(){let e=await Ma();e&&Wt(e)}let Za=setInterval(()=>{if(!a()){De();return}Vt()},15e3);setTimeout(()=>{if(!a()){De();return}Vt()},1500);let ei=setInterval(yt,2500);window.addEventListener("focus",yt),window.addEventListener("blur",yt),setTimeout(yt,600);let la=!1,ca=0,da=0;return window.__geminiComposerPet={version:Ht,setState(e){if(!a()){De();return}if(H.isDragging()){v=e;return}v=e;let c=Date.now();e?.visionResult?.ts&&e.visionResult.ts!==ca?(ca=e.visionResult.ts,qe("vision",e.visionResult.text,8e3,"\u{1F440}")):e?.energy?.breakDue&&c-da>6e5?(da=c,qe("pomodoro","\u4E3B\u4EBA\u5DF2\u7ECF\u8FDE\u7EED\u4E13\u6CE8 "+e.energy.workMinutes+" \u5206\u949F\u5566\uFF0C\u8D77\u8EAB\u559D\u53E3\u6C34\u4F38\u4E2A\u61D2\u8170\u55B5\u{1F4A7}",7500,"\u{1F4A7}")):F(!1),Et()&&ft.ensureSettingsMounted()},setPose(e){return Q=e||"",ae=0,F(!0),Q},playAction(e){return e==="drink"?qe("drink","\u5428\u5428\u5428\uFF5E\u8865\u6EE1\u80FD\u91CF\u7EE7\u7EED\u5E72\u6D3B\uFF01",3200,"\u{1F4A7}"):e==="stretch"?qe("stretch","\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726"):e==="dizzy"?qe("dizzy","\u55B5\u545C\u545C\u2026\u6655\u5934\u8F6C\u5411\u4E86 >_<",3600,"\u{1F4AB}"):e==="loaf"?(Q="loaf",ae=0,D="",ie=0,F(!0)):e==="stand"&&(fe=54,Q="",ae=0,D="",ie=0,H.setShakeScore(0),l.style.transform="",l.style.transition="",F(!0)),!0},mountSettings(){return ft.ensureSettingsMounted()},checkQuota(e){return e?Wt(e):Vt().then(()=>it)},onChatEvent(e){if(!(!a()||!e||typeof e!="object")){if(e.type==="start"){!ke&&e.sessionId&&(ke=e.sessionId),e.requestId&&(te=e.requestId);return}if(!(e.sessionId&&ke&&e.sessionId!==ke)&&!(e.requestId&&te&&e.requestId!==te)){if(e.type==="mood"&&e.mood)_t(e.mood,Oe||"\u2026",6500),ne.play(e.mood==="redhot"||e.mood==="puffed"?"ANGRY":"CHIME");else if(e.type==="delta"&&e.text){if(Oe+=e.text,_){let c=_.querySelector('[data-gp-stream="1"]');c?c.textContent=Oe:_.textContent=Oe,_.scrollTop=_.scrollHeight}}else if(e.type==="done"){U=!1,Z&&(Z.disabled=!1);let c=String(e.text||Oe||"").trim();if(_&&c){let Y=_.querySelector('[data-gp-stream="1"]');Y?Y.textContent=c:_.textContent=c,_.scrollTop=_.scrollHeight}e.mood&&c?_t(e.mood,c,5600):F(!0),ne.play("SPARKLE")}else if(e.type==="error"){if(U=!1,Z&&(Z.disabled=!1),_){let c=_.querySelector('[data-gp-stream="1"]');c?c.textContent="\u521A\u521A\u8D70\u795E\u4E86\u4E00\u4E0B\uFF0C\u518D\u8BF4\u4E00\u904D\u597D\u4E0D\u597D\u55B5~":_.textContent="\u521A\u521A\u8D70\u795E\u4E86\u4E00\u4E0B\uFF0C\u518D\u8BF4\u4E00\u904D\u597D\u4E0D\u597D\u55B5~",_.scrollTop=_.scrollHeight}_t("","",0)}}}},getTelemetry(){return ia()},tryClickApproval(e,c="approval"){return qa(e,c)},getDebugState(){return{version:Ht,spriteCount:Object.keys(n).length,dockCount:document.querySelectorAll("#ag-gemini-pet-dock").length,customRightPx:fe,customLiftPx:ae,manualPose:Q,tempMood:D,shakeScore:H.getShakeScore(),dragging:H.isDragging(),quotaInfo:it,sentinel:Pt.getSnapshot()}},destroy:De},F(!0),Et()&&ft.ensureSettingsMounted(),"mounted"}catch(s){return"err:"+String(s&&s.stack?s.stack:s)}}if(typeof window<"u"&&window.__GP_BOOT_STATE__){let t=mi(window.__GP_BOOT_SPRITES__,window.__GP_BOOT_STATE__);window.__GP_BOOT_RESULT__=t}})();
