(()=>{function Pe(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ti(e){return String(e||"").replace(/\s*✦+/g,"").trim()}var Li={idle:"\u5F85\u673A\u6478\u9C7C",bored:"\u65E0\u804A\u6643\u60A0",sleeping:"\u6253\u76F9\u4F11\u7720",thinking:"\u601D\u8003\u89C4\u5212",reading:"\u9605\u8BFB\u8D44\u6599",writing:"\u7F16\u5199\u4EE3\u7801",coding:"\u7F16\u5199\u4EE3\u7801",working:"\u7F16\u5199\u4EE3\u7801",terminal:"\u8FD0\u884C\u7EC8\u7AEF",searching:"\u8054\u7F51\u68C0\u7D22",browser:"\u64CD\u63A7\u7F51\u9875",delegating:"\u6307\u6325\u5B50\u4EE3\u7406",celebrating:"\u5E86\u795D\u80DC\u5229",praising:"\u6478\u5934\u5938\u5938",praised:"\u88AB\u6478\u5934\u4E2D",waiting:"\u7B49\u4F60\u56DE\u5E94",waiting_approval:"\u7B49\u5F85\u5BA1\u6279",error:"\u9047\u5230\u5F02\u5E38",loaf:"\u8DB4\u7740\u5C0F\u61A9",floating:"\u53CD\u91CD\u529B\u6D6E\u7A7A",drink:"\u559D\u6C34\u5145\u80FD",stretch:"\u4F38\u61D2\u8170\u4E2D",tired:"\u7535\u91CF\u544A\u6025",happy:"\u5F00\u5FC3\u96C0\u8DC3",proud:"\u5F97\u610F\u6D0B\u6D0B",puffed:"\u9F13\u8138\u50B2\u5A07",coaxed:"\u987A\u6BDB\u54C4\u597D",yawn:"\u72AF\u56F0\u6253\u54C8\u6B20",surprised:"\u5413\u4E86\u4E00\u8DF3",dizzy:"\u6655\u5934\u8F6C\u5411",redhot:"\u70B8\u6BDB\u7EA2\u6E29",forgiven:"\u52C9\u5F3A\u539F\u8C05",sulk:"\u59D4\u5C48\u6487\u5634",listening:"\u8BA4\u771F\u8046\u542C",vision:"\u770B\u5C4F\u5E55\u4E2D",pomodoro:"\u559D\u8336\u4F11\u606F"},Sr={idle:"idle.webp",bored:"hum.webp",sleeping:"sleeping.webp",thinking:"thinking.webp",reading:"reading.webp",writing:"writing.webp",coding:"writing.webp",working:"writing.webp",terminal:"running.webp",searching:"searching.webp",browser:"searching.webp",delegating:"delegating.webp",celebrating:"celebrate-confetti.webp",praising:"happy.webp",waiting:"asking.webp",waiting_approval:"approval-wave.webp",error:"oops.webp",loaf:"loaf.webp",floating:"float.webp",tired:"tired.webp",drink:"drink.webp",stretch:"stretch.webp",yawn:"yawn.webp",puffed:"puffed.webp",coaxed:"coaxed.webp",proud:"proud.webp",happy:"happy.webp",listening:"listening.webp",surprised:"surprised.webp",dizzy:"dizzy.webp",redhot:"redhot.webp",forgiven:"forgiven.webp",sulk:"sulk.webp",vision:"vision-peek.webp",pomodoro:"pomodoro-tea.webp",pat:"pat.webp",compact:"compact.webp",dangle1:"dangle-1.webp",dangle2:"dangle-2.webp"};var Ci=`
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
.gp-sentinel-head{display:flex;align-items:center;gap:7px;width:100%;white-space:nowrap;}
.gp-sentinel-title{white-space:nowrap;}
.gp-sentinel-close{border:none;background:transparent;color:inherit;opacity:.65;font-size:13px;line-height:1;padding:0 2px;margin-left:auto;cursor:pointer;}
.gp-sentinel-close:hover{opacity:1;}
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
`;function Ar(e,{includeParent:t=!1}={}){let a=String(e||"").trim();if(!a)return"";let n=a.includes("\\")?"\\":"/",r=a.split(/[\\/]+/).filter(Boolean);return r.length===0?a:!t||r.length===1?r[r.length-1]:`${r[r.length-2]}${n}${r[r.length-1]}`}var _i=8e3;function Pn(e){if(!e||e.state!=="AMNESIA_WINDOW")return"";let t=Number(e.lastCompactionAt||0);if(t>0)return`ts:${t}`;let a=Array.isArray(e.anchors)?e.anchors.slice(0,3).join(","):"";return a?`anc:${a}`:"amnesia:1"}function Fn(e,t={}){let a=e||{},n=a.sentinel?.loop||{},r=a.sentinel?.context||{},i=a.duty||{},p=(a.settings||{}).compactNotify!==!1,h=String(a.main?.status||""),l=h==="idle"||h==="sleeping"||h==="bored",u=Number(r.lastCompactionAt||0),c=Pn(r),d=!!(t.dismissedCompactionAt&&u&&t.dismissedCompactionAt===u),y=!!(t.dismissedCompactionKey&&c&&t.dismissedCompactionKey===c),f=d||y,g=!!t.amnesiaUiExpired,b=!!t.hovered,v=r.state==="HEAVY"||r.state==="FATIGUED",s=p&&r.state==="AMNESIA_WINDOW"&&!f&&!g&&(b||!l),m=Array.isArray(r.anchors)?r.anchors.slice(0,3):[],w=n.state==="ALERT",x=i.state==="DEBRIEF_READY"&&!!i.say,M=Array.isArray(i.timeline)?i.timeline.slice(0,8):[];return{showSweat:v,showAmnesia:s,lastCompactionAt:u,anchors:m,showLoopAlert:w,loopDiagnosis:String(n.diagnosis||n.say||"\u68C0\u6D4B\u5230\u91CD\u590D\u62A5\u9519\u6253\u8F6C"),loopTarget:String(n.target||""),showDebrief:x,debriefSay:String(i.say||""),debriefSeverity:String(i.severity||"info"),timeline:M,digest:[v?1:0,s?1:0,m.join(","),w?n.digest||"1":"0",x?i.digest||i.say:"0"].join("|")}}function Pi({surface:e="desktop",state:t,badgeOpts:a}={}){let n=Fn(t,a);if(!n.showSweat&&!n.showAmnesia&&!n.showLoopAlert)return"";let r=['<div class="gp-sentinel-row" data-surface="'+Pe(e)+'">'];if(n.showSweat&&r.push('<span class="gp-sentinel-sweat" aria-hidden="true"><span class="gp-sentinel-dot"></span><span>\u4E0A\u4E0B\u6587\u504F\u91CD</span></span>'),n.showAmnesia){let i=new Map;for(let p of n.anchors){let h=Ar(p);i.set(h,(i.get(h)||0)+1)}let o=n.anchors.map(p=>{let h=Ar(p),l=Ar(p,{includeParent:(i.get(h)||0)>1});return'<button type="button" class="gp-sentinel-btn" data-gp-anchor-copy="'+Pe(p)+'" title="'+Pe(p)+'">'+Pe(l)+"</button>"}).join("");r.push('<div class="gp-sentinel-pill amnesia" data-gp-sentinel="amnesia"><div class="gp-sentinel-head"><span class="gp-sentinel-dot is-warn" aria-hidden="true"></span><span class="gp-sentinel-title">\u521A\u538B\u7F29\u8FC7</span><button type="button" class="gp-sentinel-close" data-gp-amnesia-close="1" title="\u5173\u95ED\u63D0\u793A" aria-label="\u5173\u95ED">\xD7</button></div>'+(o?'<div class="gp-sentinel-anchors">'+o+"</div>":"")+"</div>")}return n.showLoopAlert&&r.push('<div class="gp-sentinel-pill alert" data-gp-sentinel="loop"><span class="gp-sentinel-dot is-alert" aria-hidden="true"></span><span>'+Pe(n.loopDiagnosis.slice(0,32))+'</span><button type="button" class="gp-sentinel-btn" data-gp-sentinel-copy="'+Pe(n.loopDiagnosis)+'">\u590D\u5236</button><button type="button" class="gp-sentinel-btn" data-gp-sentinel-snooze="1">\u7A0D\u540E</button></div>'),r.push("</div>"),r.join("")}function Fi({surface:e="desktop",state:t,expanded:a=!1}={}){let n=Fn(t);if(!n.showDebrief)return"";let r=a&&n.timeline.length?'<ul class="gp-debrief-tl">'+n.timeline.map(o=>"<li>"+Pe(o.text||o.type||"")+"</li>").join("")+"</ul>":"",i=n.timeline.length?'<button type="button" class="gp-sentinel-btn" data-gp-duty-toggle="1">'+(a?"\u6536\u8D77\u6D41\u6C34":"\u5C55\u5F00\u6D41\u6C34("+n.timeline.length+")")+"</button>":"";return'<div class="gp-debrief-card" data-surface="'+Pe(e)+'" data-sev="'+Pe(n.debriefSeverity)+'"><div class="gp-debrief-head"><span class="gp-sentinel-dot is-accent" aria-hidden="true"></span><span>\u79BB\u5EA7\u4EA4\u63A5\u73ED</span></div><div>'+Pe(n.debriefSay)+'</div><div class="gp-debrief-actions">'+i+'<button type="button" class="gp-sentinel-btn" data-gp-duty-ack="1">\u77E5\u9053\u4E86</button></div>'+r+"</div>"}var Is=Object.freeze(["live-tail.webp","live-ear-l.webp","live-ear-r.webp","live-body.webp","live-body-blank.webp","live-bangs.webp"]),pc=Object.freeze(["idle","blink","happy","squint","thinking","sleeping","surprised"]),Er=Object.freeze({earL:"26.7% 18.4%",earR:"63.6% 15.0%",tail:"71.3% 78.4%"});function Oi(e){return typeof e!="function"?!1:Is.every(t=>!!e(t))}function Ri(e="idle",t={}){let a=String(e||"idle").toLowerCase(),{headpat:n=!1,peeking:r=!1,dragging:i=!1,overrideSprite:o=""}=t;return i?{expr:"squint",earMode:"airplane",tailMode:"rest",headTiltDeg:0,useSingleFallback:!0}:r||o==="edge_right_peek.webp"||o==="edge_left_peek.webp"?{expr:"idle",earMode:"idle",tailMode:"idle",headTiltDeg:0,useSingleFallback:!0}:a==="loaf"||o==="loaf.webp"||o==="chibi/f19.webp"?{expr:"idle",earMode:"idle",tailMode:"rest",headTiltDeg:0,useSingleFallback:!0}:n||a==="pat"?{expr:"squint",earMode:"perk",tailMode:"wag",headTiltDeg:1.5,useSingleFallback:!1}:a==="thinking"||a==="planning"||a==="reading"||a==="writing"||a==="coding"||a==="searching"||a==="running"||a==="delegating"||a==="terminal"||a==="vision"?{expr:"thinking",earMode:"think",tailMode:"think",headTiltDeg:-2.4,useSingleFallback:!1}:a==="happy"||a==="celebrating"||a==="proud"||a==="praising"||a==="coaxed"||a==="forgiven"||a==="drink"||a==="stretch"?{expr:"happy",earMode:"perk",tailMode:"wag",headTiltDeg:0,useSingleFallback:!1}:a==="sleeping"||a==="tired"||a==="yawn"?{expr:"sleeping",earMode:"rest",tailMode:"rest",headTiltDeg:2,useSingleFallback:!1}:a==="surprised"||a==="waiting_approval"||a==="asking"||a==="oops"?{expr:"surprised",earMode:"perk",tailMode:"alert",headTiltDeg:0,useSingleFallback:!1}:a==="dizzy"||a==="redhot"||a==="puffed"||a==="sulk"||a==="error"?{expr:"squint",earMode:"airplane",tailMode:"alert",headTiltDeg:0,useSingleFallback:!1}:a==="floating"||a==="float"?{expr:"happy",earMode:"perk",tailMode:"idle",headTiltDeg:0,useSingleFallback:!1}:{expr:"idle",earMode:"idle",tailMode:"idle",headTiltDeg:0,useSingleFallback:!1}}function Bi(e=Math.random){let t=Math.max(0,Math.min(1,Number(e())||0));return Math.round(3500+t*2e3)}function $i(e=Math.random){let t=Math.max(0,Math.min(1,Number(e())||0));return Math.round(4800+t*4200)}function zi(e){return!e||e==="idle"?"":`live-expr-${e}.webp`}var Ii=`
@keyframes lrTailIdle {
  0%, 100% { transform: rotate(-4deg); }
  50% { transform: rotate(7deg); }
}
@keyframes lrTailThink {
  0%, 100% { transform: rotate(-7deg); }
  45% { transform: rotate(4deg); }
  70% { transform: rotate(2deg); }
}
@keyframes lrTailWag {
  0%, 100% { transform: rotate(-16deg); }
  50% { transform: rotate(13deg); }
}
@keyframes lrTailAlert {
  0%, 100% { transform: rotate(-11deg); }
  50% { transform: rotate(8deg); }
}
@keyframes lrEarLPerk {
  0%, 100% { transform: rotate(5deg); }
  50% { transform: rotate(10deg); }
}
@keyframes lrEarRPerk {
  0%, 100% { transform: rotate(-5deg); }
  50% { transform: rotate(-10deg); }
}
@keyframes lrEarLTwitch {
  0%, 100% { transform: rotate(0deg); }
  28% { transform: rotate(-11deg); }
  58% { transform: rotate(4deg); }
  82% { transform: rotate(-4deg); }
}
@keyframes lrEarRTwitch {
  0%, 100% { transform: rotate(0deg); }
  28% { transform: rotate(11deg); }
  58% { transform: rotate(-4deg); }
  82% { transform: rotate(4deg); }
}
.lr-stage {
  position: relative;
  width: 100%;
  height: 100%;
  pointer-events: none;
  transform-origin: center bottom;
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.lr-stage > img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center bottom;
  pointer-events: none;
  user-select: none;
  -webkit-user-drag: none;
}
.lr-tail {
  z-index: 1;
  transform-origin: ${Er.tail};
  transition: transform 220ms ease-out;
}
.lr-ear-l {
  z-index: 2;
  transform-origin: ${Er.earL};
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
}
.lr-ear-r {
  z-index: 2;
  transform-origin: ${Er.earR};
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
}
.lr-body { z-index: 3; }
.lr-expr { z-index: 4; }
.lr-bangs { z-index: 5; }

.lr-stage[data-tail="idle"] .lr-tail { animation: lrTailIdle 3.2s cubic-bezier(0.37, 0, 0.63, 1) infinite; }
.lr-stage[data-tail="think"] .lr-tail { animation: lrTailThink 2.3s ease-in-out infinite; }
.lr-stage[data-tail="wag"] .lr-tail { animation: lrTailWag 0.52s ease-in-out infinite; }
.lr-stage[data-tail="alert"] .lr-tail { animation: lrTailAlert 0.68s ease-in-out infinite; }
.lr-stage[data-tail="rest"] .lr-tail { animation: none; transform: rotate(16deg); }

.lr-stage[data-ear="idle"] .lr-ear-l,
.lr-stage[data-ear="idle"] .lr-ear-r { transform: rotate(0deg); }
.lr-stage[data-ear="think"] .lr-ear-l { transform: rotate(-6deg); }
.lr-stage[data-ear="think"] .lr-ear-r { transform: rotate(3deg); }
.lr-stage[data-ear="perk"] .lr-ear-l { animation: lrEarLPerk 0.72s ease-in-out infinite; }
.lr-stage[data-ear="perk"] .lr-ear-r { animation: lrEarRPerk 0.72s ease-in-out infinite; }
.lr-stage[data-ear="rest"] .lr-ear-l { transform: rotate(-10deg); }
.lr-stage[data-ear="rest"] .lr-ear-r { transform: rotate(10deg); }
.lr-stage[data-ear="airplane"] .lr-ear-l { transform: rotate(-22deg); }
.lr-stage[data-ear="airplane"] .lr-ear-r { transform: rotate(22deg); }

.lr-stage.lr-twitch-l .lr-ear-l { animation: lrEarLTwitch 340ms cubic-bezier(0.22, 1, 0.36, 1) 1; }
.lr-stage.lr-twitch-r .lr-ear-r { animation: lrEarRTwitch 340ms cubic-bezier(0.22, 1, 0.36, 1) 1; }
`;var Rt=Object.freeze({breathPeriodSec:3.8,tapPressPx:3.5,tapDurationMs:115,restReturnMs:220,userInputMinGapMs:70,burstMinTaps:2,burstMaxTaps:4,tapStepMinMs:135,tapStepMaxMs:195,pauseMinMs:1200,pauseMaxMs:2400,sparkProbability:.45});function Ns(e=Math.random){let t=Rt.burstMaxTaps-Rt.burstMinTaps+1,a=Math.max(0,Math.min(.999999,Number(e())||0));return Rt.burstMinTaps+Math.floor(a*t)}function Ds(e=Math.random){let t=Math.max(0,Math.min(1,Number(e())||0));return Math.round(Rt.pauseMinMs+t*(Rt.pauseMaxMs-Rt.pauseMinMs))}function js(e=Math.random){let t=Math.max(0,Math.min(1,Number(e())||0));return Math.round(Rt.tapStepMinMs+t*(Rt.tapStepMaxMs-Rt.tapStepMinMs))}function Ni(e,t){e&&(e.classList.remove(t),e.offsetWidth,e.classList.add(t))}function Di(e,{sparkClass:t="gp-prop-spark",hand:a="",symbols:n=["\u2726","+"],rng:r=Math.random}={}){if(!e||typeof document>"u"||e.querySelectorAll("."+t).length>=2)return null;let i=document.createElement("span");i.className=t,i.setAttribute("aria-hidden","true");let o=Number(r())||0,p=Number(r())||0,h=Math.round((o-.5)*12),u=Math.round((a==="left"?-14:a==="right"?14:0)+(p-.5)*10);return i.style.setProperty("--sp-dx",`${h}px`),i.style.left=`calc(50% + ${u}px)`,i.textContent=n[Math.floor((Number(r())||0)*n.length)%n.length]||"\u2726",e.appendChild(i),setTimeout(()=>{try{i.remove()}catch{}},850),i}var on="typing-bongo-sheet.webp",On="typing-bongo.webp";function Ia(e,t){let a=String(t||"").trim();return!a||!e||/^data:/i.test(e)?e:`${e}${e.includes("?")?"&":"?"}v=${encodeURIComponent(a)}`}function qs(e,{baseUrl:t="/sprites",cacheBust:a=""}={}){let n=String(e||"").trim();if(!n)return Ia(`${t}/${on}`,a);if(n.includes(on))return Ia(n,a);if(n.includes(On))return Ia(n.replace(On,on),a);if(/^(?:https?:|\/|data:)/i.test(n))return Ia(n,a);let r=n.toLowerCase(),i=r==="default"?`${t}/${on}`:`${t}/skins/${encodeURIComponent(r)}/${on}`;return Ia(i,a)}function Hs(e="default",{baseUrl:t="/sprites",cacheBust:a=""}={}){let n=String(e||"default").trim().toLowerCase(),r=n==="default"?`${t}/${On}`:`${t}/skins/${encodeURIComponent(n)}/${On}`;return Ia(r,a)}function ji({baseUrl:e="/sprites",cacheBust:t="",imageFactory:a=()=>typeof Image<"u"?new Image:null,onReadyChange:n=null}={}){let r=new Set,i=new Set,o=new Map,p="default",h=0,l=null;function u(m=p){return qs(m,{baseUrl:e,cacheBust:t})}function c(m=p){return Hs(m,{baseUrl:e,cacheBust:t})}function d(m=l){if(!m||!m.style)return!1;let w=u(p);if(r.has(w)&&!i.has(w))return m.style.backgroundImage=`url("${w}")`,m.style.backgroundSize="200% 100%",m.style.backgroundRepeat="no-repeat",m.style.backgroundPosition=h===1?"100% 0%":"0% 0%",m.dataset&&(m.dataset.bongoSheet="ready",m.dataset.bongoFrame=String(h)),!0;let M=c(p);return m.style.backgroundImage=`url("${M}")`,m.style.backgroundSize="100% 100%",m.style.backgroundRepeat="no-repeat",m.style.backgroundPosition="0% 0%",m.dataset&&(m.dataset.bongoSheet=i.has(w)?"fallback":"loading",m.dataset.bongoFrame="0"),!1}function y(m="default"){let w=u(m);if(r.has(w))return!0;if(i.has(w)||o.has(w))return!1;let x=a();if(!x)return!1;let M=()=>{o.delete(w),r.add(w),l&&d(l),typeof n=="function"&&n(m,!0)},R=()=>{o.delete(w),i.add(w),l&&d(l),typeof n=="function"&&n(m,!1)};return x.onload=()=>{typeof x.decode=="function"?x.decode().then(M,M):M()},x.onerror=R,o.set(w,x),x.src=w,!1}function f({el:m=null,skin:w="default",staticFocus:x=!1}={}){return m&&(l=m),p=String(w||"default").toLowerCase(),y(p),x&&(h=0),d(l)}function g(m){return h=m===1?1:0,d(l),h}function b(m){return g(m==="left"?1:0)}function v(){return g(0)}function s(){let m=u(p);return{skin:p,frame:h,sheetUrl:m,ready:r.has(m),failed:i.has(m)}}return{preload:y,sync:f,setFrame:g,tapForHand:b,rest:v,getState:s}}function qi({onTap:e=()=>{},onRest:t=null,onSpark:a=null,isActive:n=()=>!0,rng:r=Math.random,now:i=()=>Date.now(),setTimer:o=(h,l)=>setTimeout(h,l),clearTimer:p=h=>clearTimeout(h)}={}){let h=!1,l=!1,u=0,c=-1/0,d="left",y=!0,f=null,g=null,b=null;function v(){f!==null&&(p(f),f=null)}function s(){g!==null&&(p(g),g=null)}function m(){b!==null&&(p(b),b=null)}function w(){m(),y=!1,b=o(()=>{b=null,y=!0,typeof t=="function"&&t()},Rt.restReturnMs)}function x(){let E=d;return d=E==="left"?"right":"left",E}function M(){if(s(),!h||!n())return;let E=Math.max(120,u-i());g=o(()=>{g=null,h&&n()&&R("ai")},E)}function R(E="ai"){if(!n()&&E==="ai")return!1;let $=i();if(l||$<u)return!1;l=!0;let z=Ns(r),q=0,k=()=>{if(f=null,!n()&&E==="ai"){l=!1;return}q+=1;let X=x();e(q,z,X),q===1&&typeof a=="function"&&(Number(r())||0)<Rt.sparkProbability&&a(X),w(),q<z?f=o(k,js(r)):(l=!1,u=i()+Ds(r),h&&M())};return k(),!0}function H(){if(!n())return!1;let E=i();if(E-c<Rt.userInputMinGapMs)return!1;c=E,v(),l=!1;let $=x();return e(1,1,$),typeof a=="function"&&(Number(r())||0)<Rt.sparkProbability&&a($),w(),u=Math.max(u,E+Rt.pauseMinMs),h&&M(),!0}function le(E){let $=!!E;if($===h)return;if(h=$,!h){v(),s(),m(),l=!1,y=!0,typeof t=="function"&&t();return}let z=i();!l&&z>=u?R("ai"):l||M()}function D(){h=!1,l=!1,y=!0,v(),s(),m(),typeof t=="function"&&t()}function Z(){return{codingActive:h,burstInFlight:l,resting:y,nextHand:d,pauseRemainingMs:Math.max(0,u-i())}}return{syncCodingActive:le,notifyInput:H,triggerBurst:R,stop:D,getDebugState:Z}}var Hi=Object.freeze({default:Object.freeze({accent:"#8FA2FF",accent2:"#F2D07A",glow:"rgba(143, 162, 255, 0.34)",glowSoft:"rgba(242, 208, 122, 0.16)",cuff:"#37477A",cuffTrim:"#F2D07A",paw:"#FFF0E8",pawShade:"#F0D5C8",deckTop:"#242A3E",deckBase:"#141826"}),sakura:Object.freeze({accent:"#FF9EBB",accent2:"#FFD9E8",glow:"rgba(255, 158, 187, 0.36)",glowSoft:"rgba(255, 217, 232, 0.18)",cuff:"#7C3854",cuffTrim:"#FFD1E3",paw:"#FFF2EE",pawShade:"#F2D5D4",deckTop:"#30222E",deckBase:"#1B131C"}),cyber:Object.freeze({accent:"#5EEAD4",accent2:"#38BDF8",glow:"rgba(94, 234, 212, 0.35)",glowSoft:"rgba(56, 189, 248, 0.18)",cuff:"#15434E",cuffTrim:"#5EEAD4",paw:"#FFF1EC",pawShade:"#E9D5D0",deckTop:"#162834",deckBase:"#0C1720"}),moonlight:Object.freeze({accent:"#E2E8F0",accent2:"#E8C987",glow:"rgba(226, 232, 240, 0.34)",glowSoft:"rgba(232, 201, 135, 0.18)",cuff:"#475066",cuffTrim:"#E8C987",paw:"#FFF3EE",pawShade:"#EBD9D3",deckTop:"#272B36",deckBase:"#161922"})});function Ys(e){let t=String(e||"default").toLowerCase();return Hi[t]||Hi.default}function Yi(e,{isDragging:t=!1,isTyping:a=!1,isPeeking:n=!1,isWalking:r=!1,headpat:i=!1}={}){if(t||n||r||i)return"none";if(a)return"coding";let o=String(e||"idle").toLowerCase();return o==="writing"||o==="coding"||o==="working"?"coding":o==="reading"||o==="searching"||o==="browser"?"reading":"none"}var Ui=`
@keyframes gpPawTapDown {
  0% { transform: translate3d(0, 0, 0); }
  36% { transform: translate3d(0, var(--paw-press, 3.5px), 0); }
  100% { transform: translate3d(0, 0, 0); }
}
@keyframes gpPropGlowPulse {
  0%, 100% { opacity: 0.72; }
  50% { opacity: 1; }
}
@keyframes gpPropSparkFloat {
  0% { opacity: 0; transform: translate3d(0px, 2px, 0) scale(0.68); }
  30% { opacity: 0.85; transform: translate3d(var(--sp-dx, 2px), -5px, 0) scale(1); }
  100% { opacity: 0; transform: translate3d(var(--sp-dx, 4px), -14px, 0) scale(0.75); }
}
@keyframes gpPropReadScan {
  0% { transform: translateX(-65%); opacity: 0.35; }
  45% { opacity: 0.95; }
  80% { transform: translateX(165%); opacity: 0.85; }
  100% { transform: translateX(-65%); opacity: 0.25; }
}
.gp-work-prop {
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 132px;
  height: 54px;
  transform: translate3d(-50%, 6px, 0);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  z-index: 4;
  --paw-press: 3.5px;
  transition: opacity 200ms cubic-bezier(0.22, 1, 0.36, 1), transform 200ms cubic-bezier(0.22, 1, 0.36, 1), visibility 0s linear 200ms;
}
.gp-work-prop[data-surface="composer"] {
  width: 66px;
  height: 28px;
  bottom: -1px;
  --paw-press: 2.6px;
}
.gp-work-prop.is-visible {
  opacity: 1;
  visibility: visible;
  transform: translate3d(-50%, 0, 0);
  transition: opacity 200ms cubic-bezier(0.22, 1, 0.36, 1), transform 200ms cubic-bezier(0.22, 1, 0.36, 1), visibility 0s;
}
.gp-work-prop.is-instant-hide {
  transition: none !important;
  opacity: 0 !important;
  visibility: hidden !important;
  transform: translate3d(-50%, 0, 0) !important;
}
.gp-work-prop .gp-prop-coding,
.gp-work-prop .gp-prop-reading {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 180ms ease;
}
.gp-work-prop[data-mode="coding"] .gp-prop-coding {
  opacity: 1;
}
.gp-work-prop[data-mode="reading"] .gp-prop-reading {
  opacity: 1;
}
.gp-work-prop .gp-prop-glow {
  position: absolute;
  left: 10%;
  right: 10%;
  bottom: 14px;
  height: 28px;
  border-radius: 50% 50% 10px 10px;
  background: radial-gradient(ellipse at 50% 100%, var(--prop-glow, rgba(143, 162, 255, 0.34)) 0%, var(--prop-glow-soft, rgba(242, 208, 122, 0.14)) 55%, rgba(0, 0, 0, 0) 78%);
  filter: blur(4px);
  animation: gpPropGlowPulse 3.4s ease-in-out infinite;
}
.gp-work-prop[data-surface="composer"] .gp-prop-glow {
  bottom: 7px;
  height: 15px;
  filter: blur(2.5px);
}
.gp-work-prop .gp-prop-svg {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  display: block;
  overflow: visible;
}
.gp-work-prop .gp-paw {
  transform: translate3d(0, 0, 0);
  transform-box: fill-box;
  transform-origin: center bottom;
}
.gp-work-prop .gp-paw.is-tap {
  animation: gpPawTapDown 115ms cubic-bezier(0.22, 1, 0.36, 1) 1;
}
.gp-work-prop[data-static="1"] .gp-paw.is-tap {
  animation: none !important;
}
.gp-work-prop .gp-prop-sparks {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: visible;
}
.gp-work-prop .gp-prop-spark {
  position: absolute;
  bottom: 26px;
  font-size: 10px;
  line-height: 1;
  color: var(--prop-accent, #8FA2FF);
  text-shadow: 0 0 6px var(--prop-glow, rgba(143, 162, 255, 0.45));
  pointer-events: none;
  animation: gpPropSparkFloat 820ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
.gp-work-prop[data-surface="composer"] .gp-prop-spark {
  bottom: 14px;
  font-size: 8px;
}
.gp-work-prop .gp-read-bar {
  position: absolute;
  left: 50%;
  bottom: 4px;
  width: 78%;
  height: 10px;
  transform: translateX(-50%);
  border-radius: 999px;
  background: rgba(16, 20, 32, 0.72);
  border: 1px solid var(--prop-glow, rgba(143, 162, 255, 0.38));
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.28), 0 0 10px var(--prop-glow-soft, rgba(143, 162, 255, 0.2));
  overflow: hidden;
  display: flex;
  align-items: center;
  padding: 0 6px;
  gap: 4px;
}
.gp-work-prop[data-surface="composer"] .gp-read-bar {
  bottom: 2px;
  height: 6px;
  padding: 0 3px;
  gap: 2px;
}
.gp-work-prop .gp-read-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  flex: 0 0 auto;
  background: var(--prop-accent, #8FA2FF);
  box-shadow: 0 0 5px var(--prop-accent, #8FA2FF);
}
.gp-work-prop[data-surface="composer"] .gp-read-dot {
  width: 2.5px;
  height: 2.5px;
}
.gp-work-prop .gp-read-track {
  position: relative;
  flex: 1 1 auto;
  height: 2px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  overflow: hidden;
}
.gp-work-prop .gp-read-beam {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 38%;
  border-radius: 999px;
  background: linear-gradient(90deg, transparent 0%, var(--prop-accent, #8FA2FF) 55%, var(--prop-accent2, #F2D07A) 100%);
  animation: gpPropReadScan 3.4s ease-in-out infinite;
}
.gp-work-prop[data-static="1"] .gp-read-beam {
  animation: none !important;
  transform: translateX(60%);
  opacity: 0.7;
}
`,Us=`
<svg class="gp-prop-svg" viewBox="0 0 140 54" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- Minimalist pixel-locked laptop/keyboard deck (zero rotation, bottom-anchored) -->
  <g class="gp-prop-deck">
    <ellipse cx="70" cy="51.5" rx="56" ry="2.5" fill="rgba(0,0,0,0.34)" />
    <!-- Rear low-profile holographic screen edge -->
    <path d="M26 24C26 21.8 27.8 20 30 20H110C112.2 20 114 21.8 114 24L117 37H23L26 24Z" fill="var(--prop-deck-top, #242A3E)" fill-opacity="0.88" stroke="var(--prop-accent, #8FA2FF)" stroke-opacity="0.48" stroke-width="1.1"/>
    <!-- Subtle inner screen light bar -->
    <rect x="33" y="23.5" width="74" height="10" rx="2.5" fill="var(--prop-accent, #8FA2FF)" fill-opacity="0.16"/>
    <rect x="38" y="26.5" width="24" height="1.8" rx="0.9" fill="var(--prop-accent, #8FA2FF)" fill-opacity="0.72"/>
    <rect x="66" y="26.5" width="16" height="1.8" rx="0.9" fill="var(--prop-accent2, #F2D07A)" fill-opacity="0.62"/>
    <rect x="38" y="30" width="38" height="1.6" rx="0.8" fill="#FFFFFF" fill-opacity="0.34"/>
    <!-- Keyboard deck slab -->
    <path d="M16 37H124C126.2 37 128 38.8 128 41V46.5C128 48.7 126.2 50.5 124 50.5H16C13.8 50.5 12 48.7 12 46.5V41C12 38.8 13.8 37 16 37Z" fill="var(--prop-deck-base, #141826)" stroke="var(--prop-accent, #8FA2FF)" stroke-opacity="0.52" stroke-width="1.15"/>
    <!-- Top bevel highlight -->
    <line x1="18" y1="38.2" x2="122" y2="38.2" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="0.9"/>
    <!-- Crisp minimal keycap rows -->
    <g fill="#FFFFFF" fill-opacity="0.20">
      <rect x="21" y="40.5" width="9" height="2.6" rx="1"/>
      <rect x="32" y="40.5" width="9" height="2.6" rx="1"/>
      <rect x="43" y="40.5" width="9" height="2.6" rx="1"/>
      <rect x="54" y="40.5" width="9" height="2.6" rx="1"/>
      <rect x="65" y="40.5" width="9" height="2.6" rx="1"/>
      <rect x="76" y="40.5" width="9" height="2.6" rx="1"/>
      <rect x="87" y="40.5" width="9" height="2.6" rx="1"/>
      <rect x="98" y="40.5" width="9" height="2.6" rx="1"/>
      <rect x="109" y="40.5" width="10" height="2.6" rx="1"/>
      <rect x="24" y="44.6" width="11" height="2.6" rx="1"/>
      <rect x="37" y="44.6" width="11" height="2.6" rx="1"/>
      <rect x="50" y="44.6" width="40" height="2.6" rx="1.1" fill="var(--prop-accent, #8FA2FF)" fill-opacity="0.34"/>
      <rect x="92" y="44.6" width="11" height="2.6" rx="1"/>
      <rect x="105" y="44.6" width="11" height="2.6" rx="1"/>
    </g>
    <!-- Status LED -->
    <circle cx="121.5" cy="48.1" r="1.35" fill="var(--prop-accent, #8FA2FF)"/>
  </g>

  <!-- Independent Left Paw (taps locally without moving deck or character) -->
  <g class="gp-paw gp-paw-l" data-paw="left">
    <path d="M31 28.5C31 25.4 33.8 23.2 37.2 23.6L46.4 24.8C49.5 25.2 51.6 28 51.1 31.1L50.5 34.4C50 37.3 47.4 39.3 44.5 39.2H36.6C33.4 39.2 31 36.6 31 33.4V28.5Z" fill="var(--prop-cuff, #37477A)" stroke="var(--prop-cuff-trim, #F2D07A)" stroke-width="1.2"/>
    <ellipse cx="42.5" cy="36.6" rx="8.6" ry="5.6" fill="var(--prop-paw, #FFF0E8)" stroke="var(--prop-paw-shade, #F0D5C8)" stroke-width="1.1"/>
    <circle cx="38.2" cy="37.4" r="1.4" fill="var(--prop-paw-shade, #F0D5C8)" fill-opacity="0.72"/>
    <circle cx="42.5" cy="38.1" r="1.4" fill="var(--prop-paw-shade, #F0D5C8)" fill-opacity="0.72"/>
    <circle cx="46.8" cy="37.4" r="1.4" fill="var(--prop-paw-shade, #F0D5C8)" fill-opacity="0.72"/>
  </g>

  <!-- Independent Right Paw (taps locally without moving deck or character) -->
  <g class="gp-paw gp-paw-r" data-paw="right">
    <path d="M109 28.5C109 25.4 106.2 23.2 102.8 23.6L93.6 24.8C90.5 25.2 88.4 28 88.9 31.1L89.5 34.4C90 37.3 92.6 39.3 95.5 39.2H103.4C106.6 39.2 109 36.6 109 33.4V28.5Z" fill="var(--prop-cuff, #37477A)" stroke="var(--prop-cuff-trim, #F2D07A)" stroke-width="1.2"/>
    <ellipse cx="97.5" cy="36.6" rx="8.6" ry="5.6" fill="var(--prop-paw, #FFF0E8)" stroke="var(--prop-paw-shade, #F0D5C8)" stroke-width="1.1"/>
    <circle cx="93.2" cy="37.4" r="1.4" fill="var(--prop-paw-shade, #F0D5C8)" fill-opacity="0.72"/>
    <circle cx="97.5" cy="38.1" r="1.4" fill="var(--prop-paw-shade, #F0D5C8)" fill-opacity="0.72"/>
    <circle cx="101.8" cy="37.4" r="1.4" fill="var(--prop-paw-shade, #F0D5C8)" fill-opacity="0.72"/>
  </g>
</svg>
`;function Xi({surface:e="desktop"}={}){let t=document.createElement("div");t.className="gp-work-prop",t.setAttribute("data-surface",e==="composer"?"composer":"desktop"),t.setAttribute("data-mode","none"),t.setAttribute("data-skin","default"),t.setAttribute("data-static","0"),t.setAttribute("data-rest","1"),t.setAttribute("aria-hidden","true"),t.innerHTML=`
    <div class="gp-prop-coding">
      <div class="gp-prop-glow"></div>
      ${Us}
      <div class="gp-prop-sparks"></div>
    </div>
    <div class="gp-prop-reading">
      <div class="gp-read-bar">
        <span class="gp-read-dot"></span>
        <span class="gp-read-track"><span class="gp-read-beam"></span></span>
      </div>
    </div>
  `;let a=t.querySelector(".gp-paw-l"),n=t.querySelector(".gp-paw-r"),r=t.querySelector(".gp-prop-sparks"),i="none",o="",p=!1,h=!1;function l(g){let b=String(g||"default").toLowerCase();if(b===o)return;o=b,t.setAttribute("data-skin",b);let v=Ys(b);t.style.setProperty("--prop-accent",v.accent),t.style.setProperty("--prop-accent2",v.accent2),t.style.setProperty("--prop-glow",v.glow),t.style.setProperty("--prop-glow-soft",v.glowSoft),t.style.setProperty("--prop-cuff",v.cuff),t.style.setProperty("--prop-cuff-trim",v.cuffTrim),t.style.setProperty("--prop-paw",v.paw),t.style.setProperty("--prop-paw-shade",v.pawShade),t.style.setProperty("--prop-deck-top",v.deckTop),t.style.setProperty("--prop-deck-base",v.deckBase)}function u(){t.setAttribute("data-rest","1"),a&&a.classList.remove("is-tap"),n&&n.classList.remove("is-tap")}function c(g="left"){if(i!=="coding"||h||p)return!1;t.setAttribute("data-rest","0");let b=g==="right"?n:a,v=g==="right"?a:n;return v&&v.classList.remove("is-tap"),b&&Ni(b,"is-tap"),!0}function d(g=""){return i!=="coding"||h||p||!r?null:Di(r,{sparkClass:"gp-prop-spark",hand:g})}function y({mode:g="none",skin:b="default",instantHide:v=!1,staticFocus:s=!1}={}){l(b);let m=!!s;m!==p&&(p=m,t.setAttribute("data-static",p?"1":"0"),p&&u());let w=!!v,x=w?"none":g==="coding"||g==="reading"?g:"none";if(w){h=!0,i="none",t.classList.add("is-instant-hide"),t.classList.remove("is-visible"),t.setAttribute("data-mode","none"),u();return}if(h&&(h=!1,t.classList.remove("is-instant-hide")),x==="none"){i="none",t.classList.remove("is-visible"),t.setAttribute("data-mode","none"),u();return}i=x,t.setAttribute("data-mode",x),t.classList.add("is-visible")}function f(){return{mode:i,skin:o||"default",staticFocus:p,instantHide:h,visible:t.classList.contains("is-visible")&&!t.classList.contains("is-instant-hide"),resting:t.getAttribute("data-rest")==="1"}}return l("default"),{el:t,update:y,tapPaw:c,setRest:u,spawnSpark:d,getState:f}}var Tr=Object.freeze([{id:"auto",label:"\u81EA\u52A8",title:"\u6DF1\u591C\u6216\u6253\u76F9\u65F6\u81EA\u52A8\u6234\u661F\u6708\u5C0F\u7761\u5E3D"},{id:"sleepcap",label:"\u7761\u5E3D",title:"\u5E38\u6234\u661F\u6708\u5C0F\u7761\u5E3D"},{id:"crown",label:"\u7687\u51A0",title:"\u5E38\u6234\u661F\u8292\u5C0F\u7687\u51A0"},{id:"beret",label:"\u8D1D\u96F7\u5E3D",title:"\u5E38\u6234\u661F\u591C\u753B\u5BB6\u8D1D\u96F7\u5E3D"},{id:"bow",label:"\u8774\u8776\u7ED3",title:"\u5E38\u6234\u661F\u8292\u8774\u8776\u7ED3"},{id:"sprout",label:"\u5C0F\u82BD\u82BD",title:"\u5E38\u6234\u661F\u8292\u5C0F\u82BD\u82BD"},{id:"off",label:"\u5173",title:"\u5173\u95ED\u5934\u9876\u914D\u9970"}]),Xs=Object.freeze(Tr.map(e=>e.id)),Gs=Object.freeze(["sleepcap","crown","beret","bow","sprout"]),Gi=Object.freeze({sleepcap:Object.freeze({desktopW:64,desktopH:40,desktopTop:-4,desktopLeftPct:50,composerW:34,composerH:22,composerTop:-5,composerLeftPct:50,tiltDeg:-6}),crown:Object.freeze({desktopW:44,desktopH:30,desktopTop:-2,desktopLeftPct:50,composerW:24,composerH:17,composerTop:-4,composerLeftPct:50,tiltDeg:0}),beret:Object.freeze({desktopW:62,desktopH:34,desktopTop:-2,desktopLeftPct:51,composerW:33,composerH:19,composerTop:-4,composerLeftPct:51,tiltDeg:-5}),bow:Object.freeze({desktopW:50,desktopH:28,desktopTop:0,desktopLeftPct:50,composerW:27,composerH:15,composerTop:-2,composerLeftPct:50,tiltDeg:2}),sprout:Object.freeze({desktopW:36,desktopH:34,desktopTop:-6,desktopLeftPct:50,composerW:20,composerH:19,composerTop:-6,composerLeftPct:50,tiltDeg:0})}),Wi=Object.freeze({default:Object.freeze({primary:"#7c6cf6",secondary:"#c084fc",trim:"#f5f0ff",gold:"#fbbf24",stroke:"#2e1f4d",glow:"rgba(167, 139, 250, 0.55)"}),sakura:Object.freeze({primary:"#f472b6",secondary:"#fda4af",trim:"#fff5f8",gold:"#fcd34d",stroke:"#5b1e39",glow:"rgba(244, 114, 182, 0.55)"}),cyber:Object.freeze({primary:"#0ea5e9",secondary:"#38bdf8",trim:"#e0f7ff",gold:"#67e8f9",stroke:"#0f2b3d",glow:"rgba(56, 189, 248, 0.60)"}),moonlight:Object.freeze({primary:"#cbd5e1",secondary:"#e2e8f0",trim:"#ffffff",gold:"#93c5fd",stroke:"#334155",glow:"rgba(191, 219, 254, 0.58)"})}),Ws=new Set(["sleeping","tired","yawn","drowsy","pomodoro_tea"]);function Vs(e){let t=String(e||"auto").trim().toLowerCase();return Xs.includes(t)?t:"auto"}function Zs(e,{status:t="idle",hour:a=null}={}){let n=Vs(e);if(n==="off")return"";if(Gs.includes(n))return n;let r=String(t||"").trim().toLowerCase();if(Ws.has(r))return"sleepcap";let i=Number.isFinite(a)?a:new Date().getHours();return i>=23||i<6?"sleepcap":""}function Ks(e){let t=String(e||"default").toLowerCase();return Wi[t]||Wi.default}function Js(e){return e==="sleepcap"?'<svg viewBox="0 0 80 50" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 36 C18 14, 42 6, 60 12 C67 14, 71 21, 70 28 C64 24, 58 22, 52 24 C50 30, 48 34, 46 36 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><path d="M24 22 C33 14, 48 13, 58 17" stroke="var(--ha-secondary)" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/><rect x="11" y="33" width="44" height="10" rx="5" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="2.2"/><circle cx="71" cy="29" r="5.5" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="2"/><path d="M35 17 L36.6 20.4 L40 22 L36.6 23.6 L35 27 L33.4 23.6 L30 22 L33.4 20.4 Z" fill="var(--ha-gold)"/></svg>':e==="crown"?'<svg viewBox="0 0 64 44" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 34 L7 14 L21 23 L32 8 L43 23 L57 14 L54 34 Z" fill="var(--ha-gold)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><rect x="10" y="32" width="44" height="7" rx="3.2" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.2"/><circle cx="7" cy="12" r="2.6" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="1.6"/><circle cx="32" cy="6.5" r="3" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="1.6"/><circle cx="57" cy="12" r="2.6" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="1.6"/><path d="M32 19 L34.6 24 L32 29 L29.4 24 Z" fill="var(--ha-secondary)" stroke="var(--ha-stroke)" stroke-width="1.4"/></svg>':e==="beret"?'<svg viewBox="0 0 80 44" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M39 7 C39 3, 44 3, 45 7" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linecap="round"/><path d="M12 29 C8 16, 25 8, 44 9 C64 10, 74 19, 68 29 C61 36, 22 37, 12 29 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><path d="M19 20 C29 13, 49 12, 60 18" stroke="var(--ha-secondary)" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/><path d="M16 30 C27 35, 52 35, 64 29" stroke="var(--ha-trim)" stroke-width="3" stroke-linecap="round"/><path d="M55 20 L56.4 22.8 L59.2 24.2 L56.4 25.6 L55 28.4 L53.6 25.6 L50.8 24.2 L53.6 22.8 Z" fill="var(--ha-gold)"/></svg>':e==="bow"?'<svg viewBox="0 0 72 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M34 20 L12 9 C7 13, 7 27, 12 31 L34 22 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><path d="M38 20 L60 9 C65 13, 65 27, 60 31 L38 22 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><path d="M16 16 L28 20 L16 24" stroke="var(--ha-secondary)" stroke-width="2" stroke-linecap="round"/><path d="M56 16 L44 20 L56 24" stroke="var(--ha-secondary)" stroke-width="2" stroke-linecap="round"/><rect x="30" y="14" width="12" height="12" rx="4" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="2.2"/><path d="M36 16 L37.3 18.7 L40 20 L37.3 21.3 L36 24 L34.7 21.3 L32 20 L34.7 18.7 Z" fill="var(--ha-gold)"/></svg>':'<svg viewBox="0 0 56 52" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M28 46 C28 35, 28 26, 29 19" stroke="#2e5a36" stroke-width="3" stroke-linecap="round"/><path d="M28 24 C17 23, 10 16, 11 8 C20 8, 27 14, 28 24 Z" fill="#6ee7b7" stroke="#1e4631" stroke-width="2.2" stroke-linejoin="round"/><path d="M29 22 C39 21, 46 14, 46 6 C37 6, 30 12, 29 22 Z" fill="#34d399" stroke="#1e4631" stroke-width="2.2" stroke-linejoin="round"/><path d="M28 6 L29.4 9 L32.4 10.4 L29.4 11.8 L28 14.8 L26.6 11.8 L23.6 10.4 L26.6 9 Z" fill="var(--ha-gold)"/></svg>'}var Vi=`
.gp-head-acc {
  position: absolute;
  left: 50%;
  top: -2px;
  z-index: 5;
  pointer-events: none;
  opacity: 0;
  visibility: hidden;
  transform: translate3d(-50%, 4px, 0) scale(0.92);
  transform-origin: center bottom;
  transition: opacity 0.2s ease, transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.2s ease;
  filter: drop-shadow(0 2px 6px var(--ha-glow, rgba(167, 139, 250, 0.45)));
}
.gp-head-acc.is-visible {
  opacity: 1;
  visibility: visible;
  transform: translate3d(-50%, 0, 0) rotate(var(--ha-tilt, 0deg)) scale(1);
  animation: gpHeadAccFloat 3.8s ease-in-out infinite;
}
.gp-head-acc.is-instant-hide {
  transition: none !important;
  animation: none !important;
  opacity: 0 !important;
  visibility: hidden !important;
}
.gp-head-acc svg {
  display: block;
  width: 100%;
  height: 100%;
}
@keyframes gpHeadAccFloat {
  0%, 100% { transform: translate3d(-50%, 0px, 0) rotate(var(--ha-tilt, 0deg)); }
  50% { transform: translate3d(-50%, -1.6px, 0) rotate(calc(var(--ha-tilt, 0deg) + 1.2deg)); }
}
`;function Zi({surface:e="desktop"}={}){let t=e==="composer",a=document.createElement("div");a.className="gp-head-acc",a.setAttribute("aria-hidden","true"),a.dataset.surface=t?"composer":"desktop",a.dataset.accessory="",a.dataset.skin="default";let n="",r="",i=!1;function o(l){let u=String(l||"default").toLowerCase();if(u===r)return;r=u;let c=Ks(u);a.dataset.skin=u,a.style.setProperty("--ha-primary",c.primary),a.style.setProperty("--ha-secondary",c.secondary),a.style.setProperty("--ha-trim",c.trim),a.style.setProperty("--ha-gold",c.gold),a.style.setProperty("--ha-stroke",c.stroke),a.style.setProperty("--ha-glow",c.glow)}function p(l){if(l===n)return;if(n=l,a.dataset.accessory=l,!l){a.innerHTML="";return}let u=Gi[l]||Gi.sleepcap,c=t?u.composerW:u.desktopW,d=t?u.composerH:u.desktopH,y=t?u.composerTop:u.desktopTop,f=t?u.composerLeftPct:u.desktopLeftPct;a.style.width=`${c}px`,a.style.height=`${d}px`,a.style.top=`${y}px`,a.style.left=`${f}%`,a.style.setProperty("--ha-tilt",`${u.tiltDeg||0}deg`),a.innerHTML=Js(l)}function h({setting:l="auto",status:u="idle",skin:c="default",instantHide:d=!1,hour:y=null}={}){o(c);let f=d?"":Zs(l,{status:u,hour:y});return d?(a.classList.add("is-instant-hide"),a.classList.remove("is-visible"),i=!1,""):(a.classList.remove("is-instant-hide"),f?(p(f),i||(a.classList.add("is-visible"),i=!0)):(a.classList.remove("is-visible"),i=!1),f)}return o("default"),{el:a,update:h,getState(){return{accessory:n,skin:r,visible:i,instantHide:a.classList.contains("is-instant-hide")}}}}var Qs=Object.freeze({catgirl:Object.freeze({text:"\u539F\u7248\u732B\u5A18\u5DF2\u5C31\u4F4D\uFF0C\u4ECA\u5929\u4E5F\u4E00\u8D77\u6572\u51FA\u597D\u4EE3\u7801\u55B5~ [emote:happy]",fx:"stars"}),roast_dev:Object.freeze({text:"\u6BD2\u820C\u642D\u5B50\u4E0A\u7EBF\uFF1A\u5148\u770B\u8FB9\u754C\u6761\u4EF6\u548C\u65E5\u5FD7\uFF0C\u522B\u5199\u7384\u5B66\u4EE3\u7801\u3002[emote:bolt]",fx:"bolt"}),gentle_senpai:Object.freeze({text:"\u6E29\u67D4\u5B66\u59D0\u6A21\u5F0F\u5F00\u597D\u5566\uFF0C\u7D2F\u4E86\u5C31\u6B47\u53E3\u6C14\uFF0C\u6211\u4EEC\u6162\u6162\u63A8\u8FDB~ [emote:love]",fx:"hearts"}),tsundere:Object.freeze({text:"\u54FC\uFF0C\u624D\u4E0D\u662F\u7279\u5730\u966A\u4F60\u6539 Bug \u5462\uFF0C\u53EF\u522B\u5199\u592A\u6162\u4E86\uFF01[emote:grumpy]",fx:"bolt"}),genki:Object.freeze({text:"\u5143\u6C14\u6EE1\u683C\uFF01\u4F60\u6572\u4E0B\u7684\u6BCF\u4E00\u884C\u90FD\u95EA\u95EA\u53D1\u5149\uFF0C\u51B2\u5440\uFF01[emote:happy]",fx:"stars"}),concise:Object.freeze({text:"\u5DF2\u5207\u81F3\u7B80\u6D01\u52A9\u624B\u6A21\u5F0F\uFF0C\u805A\u7126\u7ED3\u8BBA\u4E0E\u884C\u52A8\u3002[emote:thinking]",fx:"stars"})});function Qi(e){let t=String(e||"catgirl").trim().toLowerCase();return Qs[t]||{text:"\u4EBA\u8BBE\u5DF2\u5207\u6362\u5B8C\u6210\uFF0C\u7EE7\u7EED\u966A\u4F60\u5199\u4EE3\u7801~ [emote:happy]",fx:"stars"}}var el=Object.freeze({happy:"happy",\u5F00\u5FC3:"happy",\u559C:"happy",\u597D\u8036:"happy",love:"love",\u7231\u5FC3:"love",\u8D34\u8D34:"love",heart:"love",thinking:"thinking",\u601D\u8003:"thinking",\u60F3:"thinking",sleepy:"sleepy",\u56F0:"sleepy",\u6253\u76F9:"sleepy",zzz:"sleepy",grumpy:"grumpy",\u50B2\u5A07:"grumpy",\u54FC:"grumpy",\u4E0D\u6EE1:"grumpy",bolt:"bolt",\u95EA\u7535:"bolt",\u9707\u60CA:"bolt",\u60CA:"bolt",thumbs_up:"thumbs_up",\u70B9\u8D5E:"thumbs_up",\u8D5E:"thumbs_up",666:"thumbs_up"}),Ki=Object.freeze({happy:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#fde047" stroke="#713f12" stroke-width="1.4"/><path d="M6.3 8.8 C6.8 7.5, 8.2 7.5, 8.7 8.8 M11.3 8.8 C11.8 7.5, 13.2 7.5, 13.7 8.8" stroke="#713f12" stroke-width="1.5" stroke-linecap="round"/><path d="M6.8 12.2 C8 14.3, 12 14.3, 13.2 12.2" stroke="#713f12" stroke-width="1.5" stroke-linecap="round"/></svg>',love:'<svg viewBox="0 0 20 20" fill="none"><path d="M10 16.8 C4.5 13, 2.5 9.6, 2.5 6.8 C2.5 4.4, 4.4 2.8, 6.6 2.8 C8.1 2.8, 9.3 3.6, 10 4.8 C10.7 3.6, 11.9 2.8, 13.4 2.8 C15.6 2.8, 17.5 4.4, 17.5 6.8 C17.5 9.6, 15.5 13, 10 16.8 Z" fill="#f472b6" stroke="#831843" stroke-width="1.3"/></svg>',thinking:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#bae6fd" stroke="#0c4a6e" stroke-width="1.4"/><circle cx="7.4" cy="8.4" r="1.2" fill="#0c4a6e"/><circle cx="12.6" cy="8.4" r="1.2" fill="#0c4a6e"/><path d="M7.5 13.2 L12.5 12.4" stroke="#0c4a6e" stroke-width="1.5" stroke-linecap="round"/></svg>',sleepy:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#ddd6fe" stroke="#4c1d95" stroke-width="1.4"/><path d="M6 9.5 H8.8 M11.2 9.5 H14" stroke="#4c1d95" stroke-width="1.5" stroke-linecap="round"/><circle cx="10" cy="13.2" r="1.3" fill="#4c1d95"/></svg>',grumpy:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#fecdd3" stroke="#881337" stroke-width="1.4"/><path d="M6.2 7.4 L8.8 8.8 M13.8 7.4 L11.2 8.8" stroke="#881337" stroke-width="1.5" stroke-linecap="round"/><path d="M7.2 13.6 C8.5 12.2, 11.5 12.2, 12.8 13.6" stroke="#881337" stroke-width="1.5" stroke-linecap="round"/></svg>',bolt:'<svg viewBox="0 0 20 20" fill="none"><path d="M11.6 2 L4.2 11.2 H9.6 L8.4 18 L15.8 8.8 H10.4 Z" fill="#fbbf24" stroke="#78350f" stroke-width="1.3" stroke-linejoin="round"/></svg>',thumbs_up:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#bbf7d0" stroke="#14532d" stroke-width="1.4"/><path d="M6.4 10.4 L8.9 12.8 L13.8 7.4" stroke="#14532d" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'}),Ji=/\[(?:emote|表情包|贴纸)\s*[:：]\s*([^\[\]\r\n]{1,20})\]/gi,tl=/(```[\s\S]*?```|`[^`\r\n]+`)/g;function al(e){let t=String(e||"").trim().toLowerCase().replace(/[-\s]+/g,"_");return el[t]||""}function nl(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function eo(e,{escHtml:t=nl}={}){let a=String(e||"");return a?a.split(tl).map((r,i)=>{if(i%2===1)return t(r);let o="",p=0;Ji.lastIndex=0;let h;for(;(h=Ji.exec(r))!==null;){let l=al(h[1]);!l||!Ki[l]||(o+=t(r.slice(p,h.index)),o+=`<span class="gp-inline-emote" data-emote="${l}" aria-hidden="true">${Ki[l]}</span>`,p=h.index+h[0].length)}return o+=t(r.slice(p)),o}).join(""):""}function to(e,t="stars"){if(!e||typeof document>"u"||!t||t==="none")return 0;let a=t==="hearts"?["\u2665","\u2726"]:t==="bolt"?["\u26A1","\u2726"]:["\u2726","\u2727"],n=4;for(let r=0;r<n;r+=1){let i=document.createElement("span");i.className=`gp-fx-particle gp-fx-${t}`,i.setAttribute("aria-hidden","true");let o=Math.round((r-1.5)*14+(Math.random()-.5)*8),p=-Math.round(18+Math.random()*14);i.style.setProperty("--fx-dx",`${o}px`),i.style.setProperty("--fx-dy",`${p}px`),i.style.left=`calc(50% + ${Math.round((r-1.5)*10)}px)`,i.textContent=a[r%a.length],e.appendChild(i),setTimeout(()=>{try{i.remove()}catch{}},920)}return n}var ao=`
.gp-inline-emote {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  vertical-align: -3px;
  margin: 0 2px;
}
.gp-inline-emote svg {
  width: 100%;
  height: 100%;
  display: block;
}
.gp-fx-particle {
  position: absolute;
  top: 4px;
  z-index: 9;
  pointer-events: none;
  font-size: 12px;
  font-weight: 700;
  color: #fde68a;
  text-shadow: 0 0 8px rgba(251, 191, 36, 0.7);
  animation: gpFxParticlePop 0.88s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
.gp-fx-particle.gp-fx-hearts {
  color: #f9a8d4;
  text-shadow: 0 0 8px rgba(244, 114, 182, 0.75);
}
.gp-fx-particle.gp-fx-bolt {
  color: #7dd3fc;
  text-shadow: 0 0 8px rgba(56, 189, 248, 0.75);
}
@keyframes gpFxParticlePop {
  0% { opacity: 0; transform: translate3d(0, 4px, 0) scale(0.6); }
  22% { opacity: 1; transform: translate3d(calc(var(--fx-dx) * 0.4), calc(var(--fx-dy) * 0.45), 0) scale(1.1); }
  100% { opacity: 0; transform: translate3d(var(--fx-dx), var(--fx-dy), 0) scale(0.8); }
}
`;var rl='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.4 8a5.4 5.4 0 1 1-1.35-3.6"/><path d="M13.4 3.4v2.9h-2.9"/></svg>',il='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h10M3 11h10M8 1.8v3.2M6.2 3.4L8 5.2l1.8-1.8M8 14.2V11M6.2 12.6L8 10.8l1.8 1.8"/></svg>',ol='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.2 4.2L2.4 7l2.8 2.8"/><path d="M2.6 7h6.7a3.8 3.8 0 1 1 0 7.6H7"/></svg>',sl='<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 2.5h5l-1 4 2 2v1H4.5v-1l2-2-1-4zM8 9.5V14"/></svg>',ll='<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4.5h10M6 4.5V3h4v1.5M5 4.5l.6 8.5h4.8l.6-8.5"/></svg>',pl='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="7" cy="7" r="4.4"/><path d="M10.4 10.4L13.8 13.8"/></svg>',cl='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" aria-hidden="true"><path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6"/></svg>',dl='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="5.8"/><path d="M8 7.3v3.5"/><circle cx="8" cy="5.2" r="0.7" fill="currentColor" stroke="none"/></svg>',gl='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M8 3.2v9.6M3.2 8h9.6"/></svg>',ul='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.2l6 11H2l6-11z"/><path d="M8 6.4v3.2"/><circle cx="8" cy="11.3" r="0.65" fill="currentColor" stroke="none"/></svg>',Na={tools:"#8ab4f8",replies:"#c58af9",system:"#81c995",summary:"#fdd663",user:"#f28b82"};function Ke(e){let t=Math.max(0,Math.round(Number(e)||0));return t>=1e3?`${(t/1e3).toFixed(t>=1e5?0:1)}K`:String(t)}function fl(e){let t=Math.round(Number(e)||0);if(t===0)return"";let a=t>0?"+":"-",n=Math.abs(t);return n>=1e3?`${a}${(n/1e3).toFixed(1)}K`:`${a}${n}`}function Rn(e){if(!e)return"";let t=Date.parse(e);if(!Number.isFinite(t))return"";let a=Math.max(0,Math.round((t-Date.now())/6e4));if(a<60)return`${a}m \u540E\u91CD\u7F6E`;let n=Math.floor(a/60),r=a%60;return n<24?r?`${n}h ${r}m \u540E\u91CD\u7F6E`:`${n}h \u540E\u91CD\u7F6E`:`${Math.floor(n/24)}d ${n%24}h \u540E\u91CD\u7F6E`}function no(e){if(!e)return"";let t=Date.parse(e);if(!Number.isFinite(t))return"";let a=Math.max(0,Math.round((t-Date.now())/6e4));if(a<60)return`${a}m`;let n=Math.floor(a/60),r=a%60;return n<24?r?`${n}h${r}m`:`${n}h`:`${Math.floor(n/24)}d${n%24}h`}function hl(e){let t=String(e||"").trim();return t?t.replace(/[_-]+/g," ").replace(/\b([a-z])/g,a=>a.toUpperCase()):""}function ml(e){let t=Number(e);return!Number.isFinite(t)||t<=0?"":t<1e3?`${Math.round(t)}ms`:`${(t/1e3).toFixed(1)}s`}function ro(e){return e>=75?"#f28b82":e>=45?"#fdd663":"#81c995"}function Bn(e){return e<=15?"#f28b82":e<=40?"#fdd663":"#81c995"}function $n(e,t,a=14,n=2.1){let r=Math.max(0,Math.min(100,Number(e)||0)),i=5.6,o=2*Math.PI*i,p=r>0?Math.max(4,r):0,h=o*(1-p/100);return`<svg viewBox="0 0 16 16" width="${a}" height="${a}" class="gp-mp-ring-svg" aria-hidden="true"><circle cx="8" cy="8" r="${i}" fill="none" stroke="var(--gp-mp-track)" stroke-width="${n}"/><circle cx="8" cy="8" r="${i}" fill="none" stroke="${t}" stroke-width="${n}" stroke-linecap="round" stroke-dasharray="${o.toFixed(1)}" stroke-dashoffset="${h.toFixed(1)}" transform="rotate(-90 8 8)"/></svg>`}var io=`
.gp-meter-wrap {
  --gp-mp-surface: #1e202c;
  --gp-mp-surface-2: rgba(255, 255, 255, 0.045);
  --gp-mp-surface-hover: rgba(255, 255, 255, 0.085);
  --gp-mp-border: rgba(255, 255, 255, 0.09);
  --gp-mp-border-soft: rgba(255, 255, 255, 0.06);
  --gp-mp-fg: #e8eaed;
  --gp-mp-fg-muted: #9aa0a6;
  --gp-mp-fg-subtle: #7c8496;
  --gp-mp-primary: #8ab4f8;
  --gp-mp-primary-fill: #a8c7fa;
  --gp-mp-on-primary: #062e6f;
  --gp-mp-primary-tonal: rgba(138, 180, 248, 0.14);
  --gp-mp-primary-border: rgba(138, 180, 248, 0.36);
  --gp-mp-track: rgba(169, 177, 214, 0.2);
  --gp-mp-pill-bg: rgba(30, 32, 44, 0.88);
  --gp-mp-pill-bg-hover: rgba(38, 41, 56, 0.96);
  --gp-mp-pill-border: rgba(255, 255, 255, 0.09);
  --gp-mp-pill-fg: #dadce0;
  --gp-mp-shadow: 0 16px 40px rgba(0, 0, 0, 0.46), 0 2px 8px rgba(0, 0, 0, 0.24);
  --gp-mp-input-bg: rgba(13, 15, 22, 0.68);
  position: absolute;
  right: 112px;
  bottom: 4px;
  z-index: 30;
  pointer-events: auto;
  font-family: "Segoe UI Variable", "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
}
.gp-meter-wrap.is-host-top {
  position: absolute;
  left: 6px;
  right: auto;
  bottom: calc(100% + 7px);
  display: inline-flex;
  align-items: center;
  z-index: 60;
}
:where(html.light, body.vscode-light, [data-theme="light"]) .gp-meter-wrap {
  --gp-mp-surface: #ffffff;
  --gp-mp-surface-2: #f1f3f4;
  --gp-mp-surface-hover: #e8eaed;
  --gp-mp-border: rgba(60, 64, 67, 0.16);
  --gp-mp-border-soft: rgba(60, 64, 67, 0.1);
  --gp-mp-fg: #1f1f1f;
  --gp-mp-fg-muted: #5f6368;
  --gp-mp-fg-subtle: #80868b;
  --gp-mp-primary: #1a73e8;
  --gp-mp-primary-fill: #1a73e8;
  --gp-mp-on-primary: #ffffff;
  --gp-mp-primary-tonal: rgba(26, 115, 232, 0.1);
  --gp-mp-primary-border: rgba(26, 115, 232, 0.32);
  --gp-mp-track: rgba(60, 64, 67, 0.16);
  --gp-mp-pill-bg: rgba(60, 64, 67, 0.05);
  --gp-mp-pill-bg-hover: rgba(60, 64, 67, 0.1);
  --gp-mp-pill-border: rgba(60, 64, 67, 0.14);
  --gp-mp-pill-fg: #3c4043;
  --gp-mp-shadow: 0 12px 32px rgba(60, 64, 67, 0.2), 0 2px 6px rgba(60, 64, 67, 0.1);
  --gp-mp-input-bg: #f8f9fa;
}
.gp-meter-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 10px 0 7px;
  border-radius: 999px;
  border: 1px solid var(--gp-mp-pill-border);
  background: var(--gp-mp-pill-bg);
  color: var(--gp-mp-pill-fg);
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.005em;
  font-variant-numeric: tabular-nums;
  backdrop-filter: blur(10px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  cursor: pointer;
  transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease, transform 120ms ease;
  user-select: none;
  white-space: nowrap;
}
.gp-meter-pill:hover {
  background: var(--gp-mp-pill-bg-hover);
  border-color: rgba(169, 177, 214, 0.22);
  color: var(--gp-mp-fg);
}
.gp-meter-pill:active {
  transform: scale(0.97);
}
.gp-meter-pill:focus-visible,
.gp-mp-tab:focus-visible,
.gp-mp-iconbtn:focus-visible,
.gp-mp-btn:focus-visible {
  outline: 2px solid var(--gp-mp-primary);
  outline-offset: 2px;
}
.gp-meter-pill[aria-expanded="true"] {
  background: var(--gp-mp-primary-tonal);
  border-color: var(--gp-mp-primary-border);
  color: var(--gp-mp-primary);
}
.gp-mp-ring-svg {
  display: block;
  flex-shrink: 0;
}
.gp-mp-pill-tok {
  line-height: 1;
}
.gp-meter-pill .gp-mp-quotas {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-left: 1px;
  padding-left: 7px;
  border-left: 1px solid var(--gp-mp-border);
}
.gp-mp-qchip {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 11px;
  line-height: 1;
  color: var(--gp-mp-fg-muted);
  font-variant-numeric: tabular-nums;
}
.gp-mp-qchip.is-active {
  color: var(--gp-mp-fg);
}
.gp-mp-qdot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  flex-shrink: 0;
}
.gp-mp-qkey {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.02em;
  opacity: 0.78;
}
.gp-mp-qpct {
  font-weight: 500;
}
@media (forced-colors: active) {
  .gp-mp-ring-svg circle:last-child { stroke: CanvasText; }
  .gp-mp-qdot { forced-color-adjust: none; background: CanvasText !important; }
}
.gp-meter-pop {
  position: absolute;
  left: 0;
  bottom: calc(100% + 10px);
  width: 344px;
  max-width: min(344px, calc(100vw - 24px));
  max-height: min(500px, calc(100vh - 120px));
  display: none;
  flex-direction: column;
  border-radius: 16px;
  border: 1px solid var(--gp-mp-border);
  background: var(--gp-mp-surface) !important;
  color: var(--gp-mp-fg);
  box-shadow: var(--gp-mp-shadow);
  isolation: isolate;
  overflow: hidden;
  z-index: 90;
  transform-origin: bottom left;
}
.gp-meter-wrap:not(.is-host-top) .gp-meter-pop {
  left: auto;
  right: 0;
  transform-origin: bottom right;
}
.gp-meter-pop.is-open {
  display: flex;
  animation: gpMpIn 170ms cubic-bezier(0.2, 0, 0, 1) both;
}
@keyframes gpMpIn {
  from { opacity: 0; transform: translateY(6px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@media (prefers-reduced-motion: reduce) {
  .gp-meter-pop.is-open { animation: none; }
}
.gp-mp-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px 9px;
  border-bottom: 1px solid var(--gp-mp-border-soft);
  gap: 8px;
}
.gp-mp-tabs {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border-radius: 999px;
  background: var(--gp-mp-surface-2);
}
.gp-mp-tab {
  border: 0;
  background: transparent;
  color: var(--gp-mp-fg-muted);
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  padding: 4px 11px;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease;
}
.gp-mp-tab:hover:not(.is-active) {
  color: var(--gp-mp-fg);
}
.gp-mp-tab.is-active {
  background: var(--gp-mp-primary-tonal);
  color: var(--gp-mp-primary);
  font-weight: 600;
}
.gp-mp-head-acts {
  display: inline-flex;
  align-items: center;
  gap: 2px;
}
.gp-mp-iconbtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 999px;
  border: 0;
  background: transparent;
  color: var(--gp-mp-fg-muted);
  font-family: inherit;
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease, transform 110ms ease;
}
.gp-mp-iconbtn:hover {
  background: var(--gp-mp-surface-hover);
  color: var(--gp-mp-fg);
}
.gp-mp-iconbtn:active {
  transform: scale(0.94);
}
.gp-mp-body {
  padding: 14px 14px 12px;
  overflow-y: auto;
  font-size: 12.5px;
  line-height: 1.45;
  scrollbar-width: thin;
  scrollbar-color: rgba(154, 160, 166, 0.3) transparent;
}
.gp-mp-body::-webkit-scrollbar { width: 5px; }
.gp-mp-body::-webkit-scrollbar-thumb { background: rgba(154, 160, 166, 0.28); border-radius: 999px; }
.gp-mp-body::-webkit-scrollbar-track { background: transparent; }

.gp-mp-bigrow {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}
.gp-mp-bigtok-wrap {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
}
.gp-mp-bigtok {
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.025em;
  font-variant-numeric: tabular-nums;
  color: var(--gp-mp-fg);
  line-height: 1.1;
}
.gp-mp-cap {
  font-size: 12px;
  font-weight: 400;
  color: var(--gp-mp-fg-muted);
  font-variant-numeric: tabular-nums;
}
.gp-mp-meta-right {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.gp-mp-pct-chip {
  display: inline-flex;
  align-items: center;
  height: 20px;
  padding: 0 7px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  background: var(--gp-mp-surface-2);
  color: var(--gp-mp-fg);
}
.gp-mp-delta {
  font-size: 11.5px;
  color: var(--gp-mp-fg-muted);
  font-variant-numeric: tabular-nums;
}

.gp-mp-bar {
  position: relative;
  display: flex;
  height: 8px;
  border-radius: 999px;
  background: var(--gp-mp-surface-2);
  margin: 10px 0 12px;
  overflow: hidden;
  gap: 1px;
}
.gp-mp-bar-seg {
  height: 100%;
  transition: width 220ms cubic-bezier(0.2, 0, 0, 1);
  min-width: 0;
}
.gp-mp-bar-seg:first-child { border-top-left-radius: 999px; border-bottom-left-radius: 999px; }
.gp-mp-bar-seg:last-child { border-top-right-radius: 999px; border-bottom-right-radius: 999px; }
.gp-mp-bar-pin {
  position: absolute;
  top: -1px;
  bottom: -1px;
  width: 2px;
  background: var(--gp-mp-fg);
  opacity: 0.85;
  pointer-events: none;
}

.gp-mp-legend {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px 14px;
  margin-bottom: 12px;
}
.gp-mp-leg-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-width: 0;
}
.gp-mp-leg-l {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  color: var(--gp-mp-fg-muted);
  font-size: 11.5px;
}
.gp-mp-leg-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex-shrink: 0;
}
.gp-mp-leg-v {
  font-size: 12px;
  font-weight: 500;
  color: var(--gp-mp-fg);
  font-variant-numeric: tabular-nums;
}

.gp-mp-quota {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-bottom: 12px;
}
.gp-mp-qcard {
  border-radius: 12px;
  padding: 9px 10px;
  background: var(--gp-mp-surface-2);
  border: 1px solid transparent;
}
.gp-mp-qcard.is-active {
  background: var(--gp-mp-primary-tonal);
  border-color: var(--gp-mp-primary-border);
}
.gp-mp-qtitle {
  font-size: 11px;
  font-weight: 600;
  color: var(--gp-mp-fg);
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.gp-mp-qbadge {
  font-size: 10px;
  font-weight: 600;
  color: var(--gp-mp-primary);
}
.gp-mp-qrings {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.gp-mp-qring {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--gp-mp-fg);
  font-variant-numeric: tabular-nums;
}
.gp-mp-qring-l {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.gp-mp-qreset {
  font-size: 10.5px;
  font-weight: 400;
  color: var(--gp-mp-fg-subtle);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.gp-mp-qlbl {
  color: var(--gp-mp-fg-muted);
  font-weight: 500;
  margin-right: 1px;
}
.gp-mp-telemetry {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 3px 6px;
  padding: 6px 9px;
  border-radius: 10px;
  background: var(--gp-mp-surface-2);
  margin-bottom: 11px;
  font-size: 10.5px;
  color: var(--gp-mp-fg-muted);
  font-variant-numeric: tabular-nums;
}
.gp-mp-tel-model {
  color: var(--gp-mp-fg);
  font-weight: 600;
  max-width: 140px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.gp-mp-tel-sep {
  opacity: 0.35;
}
.gp-mp-tel-item {
  white-space: nowrap;
}
.gp-mp-tel-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
}
.gp-mp-tel-metrics {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  white-space: nowrap;
}
.gp-mp-tel-val {
  color: var(--gp-mp-fg);
  font-weight: 500;
}
.gp-mp-alert {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 10px;
  background: rgba(242, 139, 130, 0.12);
  border: 1px solid rgba(242, 139, 130, 0.34);
  color: #f28b82;
  font-size: 11.5px;
  line-height: 1.4;
  margin-bottom: 11px;
}
.gp-mp-alert-l {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  min-width: 0;
}
.gp-mp-alert-l svg {
  flex-shrink: 0;
  margin-top: 2px;
}
.gp-mp-alert-txt {
  word-break: break-word;
}
.gp-mp-alert-btn {
  flex-shrink: 0;
  height: 22px;
  padding: 0 9px;
  border-radius: 999px;
  border: 1px solid rgba(242, 139, 130, 0.45);
  background: rgba(242, 139, 130, 0.14);
  color: inherit;
  font-family: inherit;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}
.gp-mp-alert-btn:hover {
  background: rgba(242, 139, 130, 0.24);
}
.gp-mp-history {
  border-radius: 10px;
  background: var(--gp-mp-surface-2);
  margin-bottom: 11px;
  font-size: 11.5px;
}
.gp-mp-history > summary {
  list-style: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 10px;
  cursor: pointer;
  color: var(--gp-mp-fg-muted);
  user-select: none;
}
.gp-mp-history > summary::-webkit-details-marker {
  display: none;
}
.gp-mp-history-sum {
  color: var(--gp-mp-fg);
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}
.gp-mp-history-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 0 10px 8px;
  border-top: 1px solid var(--gp-mp-border-soft);
  padding-top: 6px;
}
.gp-mp-hrow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  color: var(--gp-mp-fg-muted);
}
.gp-mp-hsaved {
  color: #81c995;
  font-weight: 500;
}
.gp-mp-default-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px dashed var(--gp-mp-border-soft);
  font-size: 11.5px;
  color: var(--gp-mp-fg-muted);
}
.gp-mp-def-left {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}
.gp-mp-def-btn {
  border: 1px solid var(--gp-mp-border);
  background: transparent;
  color: var(--gp-mp-primary);
  font-family: inherit;
  font-size: 10.5px;
  font-weight: 500;
  padding: 2px 7px;
  border-radius: 999px;
  cursor: pointer;
  white-space: nowrap;
}
.gp-mp-def-btn:hover {
  background: var(--gp-mp-primary-tonal);
}

.gp-mp-hint {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  font-size: 11.5px;
  line-height: 1.45;
  color: var(--gp-mp-fg-muted);
  background: var(--gp-mp-surface-2);
  border-radius: 10px;
  padding: 8px 10px;
  margin-bottom: 12px;
}
.gp-mp-hint svg {
  flex-shrink: 0;
  margin-top: 2px;
  color: var(--gp-mp-primary);
}

.gp-mp-actions {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}
.gp-mp-btn {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 32px;
  padding: 0 14px;
  border-radius: 999px;
  border: 0;
  background: var(--gp-mp-primary-fill);
  color: var(--gp-mp-on-primary);
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: filter 140ms ease, background-color 140ms ease, transform 110ms ease;
}
.gp-mp-btn:hover:not(:disabled) {
  filter: brightness(1.06);
}
.gp-mp-btn:active:not(:disabled) {
  transform: scale(0.98);
}
.gp-mp-btn.is-secondary {
  border: 1px solid var(--gp-mp-border);
  background: transparent;
  color: var(--gp-mp-fg);
  font-weight: 500;
}
.gp-mp-btn.is-secondary:hover:not(:disabled) {
  background: var(--gp-mp-surface-hover);
  filter: none;
}
.gp-mp-btn:disabled {
  opacity: 0.38;
  cursor: not-allowed;
}

.gp-mp-auto {
  border-top: 1px solid var(--gp-mp-border-soft);
  padding-top: 11px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.gp-mp-autorow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 12px;
  color: var(--gp-mp-fg);
}
.gp-mp-autosub {
  font-size: 11px;
  color: var(--gp-mp-fg-muted);
}
/* Material 3 Switch */
.gp-mp-switch {
  position: relative;
  display: inline-flex;
  align-items: center;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  cursor: pointer;
}
.gp-mp-switch input {
  position: absolute;
  opacity: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  cursor: pointer;
}
.gp-mp-switch-track {
  width: 36px;
  height: 20px;
  border-radius: 999px;
  background: var(--gp-mp-surface-hover);
  border: 1px solid var(--gp-mp-border);
  position: relative;
  transition: background-color 160ms ease, border-color 160ms ease;
}
.gp-mp-switch-track::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--gp-mp-fg-muted);
  transition: transform 160ms cubic-bezier(0.2, 0, 0, 1), background-color 160ms ease;
}
.gp-mp-switch input:checked + .gp-mp-switch-track {
  background: var(--gp-mp-primary-fill);
  border-color: var(--gp-mp-primary-fill);
}
.gp-mp-switch input:checked + .gp-mp-switch-track::after {
  transform: translateX(16px);
  background: var(--gp-mp-on-primary);
}
.gp-mp-switch input:focus-visible + .gp-mp-switch-track {
  outline: 2px solid var(--gp-mp-primary);
  outline-offset: 2px;
}

.gp-mp-range-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
}
.gp-mp-range {
  flex: 1;
  height: 4px;
  accent-color: var(--gp-mp-primary);
  cursor: pointer;
}
.gp-mp-th-val {
  min-width: 38px;
  text-align: right;
  font-size: 12px;
  font-weight: 600;
  color: var(--gp-mp-primary);
  font-variant-numeric: tabular-nums;
}
.gp-mp-toast {
  font-size: 11.5px;
  color: var(--gp-mp-primary);
  margin-top: 6px;
  min-height: 16px;
}

.gp-mp-note-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}
.gp-mp-note-card {
  border: 1px solid var(--gp-mp-border-soft);
  border-radius: 12px;
  background: var(--gp-mp-surface-2);
  padding: 8px;
  margin-bottom: 8px;
  transition: border-color 140ms ease;
}
.gp-mp-note-card.is-pinned {
  border-color: rgba(253, 214, 99, 0.45);
}
.gp-mp-note-bar {
  display: flex;
  justify-content: flex-end;
  gap: 2px;
  margin-bottom: 4px;
}
.gp-mp-note-ta {
  width: 100%;
  min-height: 58px;
  resize: vertical;
  border: 1px solid var(--gp-mp-border-soft);
  border-radius: 8px;
  background: var(--gp-mp-input-bg);
  color: var(--gp-mp-fg);
  font-family: inherit;
  font-size: 12px;
  line-height: 1.5;
  padding: 7px 9px;
  box-sizing: border-box;
  outline: none;
  transition: border-color 140ms ease;
}
.gp-mp-note-ta:focus {
  border-color: var(--gp-mp-primary);
}

.gp-mp-search-row {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 10px;
}
.gp-mp-search-box {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 7px;
  height: 32px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid var(--gp-mp-border);
  background: var(--gp-mp-input-bg);
  color: var(--gp-mp-fg-muted);
  transition: border-color 140ms ease;
}
.gp-mp-search-box:focus-within {
  border-color: var(--gp-mp-primary);
  color: var(--gp-mp-primary);
}
.gp-mp-search-in {
  flex: 1;
  border: 0;
  background: transparent;
  color: var(--gp-mp-fg);
  font-family: inherit;
  font-size: 12px;
  outline: none;
  min-width: 0;
}
.gp-mp-scope-btn {
  height: 32px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid var(--gp-mp-border);
  background: var(--gp-mp-surface-2);
  color: var(--gp-mp-fg);
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 140ms ease;
}
.gp-mp-scope-btn:hover {
  background: var(--gp-mp-surface-hover);
}
.gp-mp-sitem {
  border-radius: 10px;
  background: var(--gp-mp-surface-2);
  padding: 8px 10px;
  margin-bottom: 6px;
}
.gp-mp-smeta {
  display: flex;
  gap: 6px;
  align-items: center;
  font-size: 10.5px;
  color: var(--gp-mp-fg-muted);
  margin-bottom: 3px;
}
.gp-mp-stag {
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--gp-mp-primary-tonal);
  color: var(--gp-mp-primary);
  font-weight: 600;
}
.gp-mp-stag.is-warn {
  background: rgba(253, 214, 99, 0.18);
  color: #fdd663;
}
.gp-mp-ssnip {
  font-size: 12px;
  color: var(--gp-mp-fg);
  word-break: break-word;
  line-height: 1.45;
}
.gp-mp-empty {
  text-align: center;
  color: var(--gp-mp-fg-muted);
  padding: 24px 12px;
  font-size: 12px;
}
`;function oo({dock:e,sendCmd:t,esc:a,getConversationId:n}){let r=document.createElement("div");r.className="gp-meter-wrap",r.setAttribute("data-gp-meter-live","1"),r.setAttribute("data-ag-no-i18n",""),r.setAttribute("data-ag-owned","1"),r.setAttribute("data-prism-ignore","1"),r.addEventListener("pointerdown",O=>O.stopPropagation()),r.addEventListener("click",O=>O.stopPropagation());let i=document.createElement("button");i.type="button",i.className="gp-meter-pill",i.setAttribute("aria-haspopup","dialog"),i.setAttribute("aria-expanded","false"),i.innerHTML=`${$n(0,"#81c995",14,2.1)}<span class="gp-mp-pill-tok">0</span>`;let o=document.createElement("div");o.className="gp-meter-pop",o.setAttribute("role","dialog"),o.setAttribute("aria-label","\u4E0A\u4E0B\u6587\u4E0E\u914D\u989D\u4EEA\u8868\u76D8"),o.innerHTML=`
    <div class="gp-mp-head">
      <div class="gp-mp-tabs" role="tablist">
        <button type="button" role="tab" class="gp-mp-tab is-active" data-mp-tab="meter" aria-selected="true">\u4E0A\u4E0B\u6587</button>
        <button type="button" role="tab" class="gp-mp-tab" data-mp-tab="notes" aria-selected="false">\u7B14\u8BB0</button>
        <button type="button" role="tab" class="gp-mp-tab" data-mp-tab="search" aria-selected="false">\u641C\u7D22</button>
      </div>
      <div class="gp-mp-head-acts">
        <button type="button" class="gp-mp-iconbtn" data-mp-refresh title="\u5237\u65B0\u989D\u5EA6\u4E0E\u4E0A\u4E0B\u6587" aria-label="\u5237\u65B0">${rl}</button>
        <button type="button" class="gp-mp-iconbtn" data-mp-close title="\u5173\u95ED (Esc)" aria-label="\u5173\u95ED">${cl}</button>
      </div>
    </div>
    <div class="gp-mp-body" data-mp-body></div>
  `,r.appendChild(i),r.appendChild(o),e.appendChild(r);let p=!1,h="meter",l={conversationId:"",tokens:0,maxTokens:512e3,pct:0,deltaTokens:0,hasDelta:!1,hasData:!1,breakdown:{system:0,summary:0,tools:0,replies:0,user:0},activeQuotaGroup:"",modelName:"",cacheHitPct:null,lastTurnTtftMs:null,lastTurnTps:null,checkpointCount:0,compactions:[],totalSavedTokens:0,canUndo:!1,lsConnected:!1,autoCompactEnabled:!1,autoCompactThreshold:2e5,defaultAutoCompactEnabled:!1,defaultAutoCompactThreshold:2e5,lastAutoCompactError:null,quota:{available:!1,gemini:null,other:null}},u=[],c="",d=null,y="",f="all",g=[],b=0,v=null,s="",m=0,w=o.querySelector("[data-mp-body]");function x(){try{let O=typeof n=="function"?String(n()||"").trim():"";if(O)return O}catch{}return l.conversationId||""}function M(O){try{if(O&&O.nodeType===1)return r.parentElement!==O&&O.appendChild(r),r.classList.add("is-host-top"),!0}catch{}return e&&r.parentElement!==e&&e.appendChild(r),r.classList.remove("is-host-top"),!1}function R(O){if(p=!!O,o.classList.toggle("is-open",p),i.setAttribute("aria-expanded",p?"true":"false"),p){if(o.style.left="",o.style.right="",r.classList.contains("is-host-top"))try{let U=i.getBoundingClientRect(),B=U.left+344-(window.innerWidth-12);B>0&&(o.style.left=`${-Math.min(B,U.left-12)}px`)}catch{}let J=x();t({type:"meterRefresh",conversationId:J}),h==="notes"&&J&&t({type:"meterNotesGet",conversationId:J}),q()}}function H(O){s=O||"";let J=w.querySelector("[data-mp-toast]");J&&(J.textContent=s)}function le(){let O=Math.max(0,Math.min(100,Number(l.pct)||0)),J=ro(O),U=l.quota||{},B="",W=U.gemini?.fiveHour,V=U.other?.fiveHour,G=l.activeQuotaGroup||"";if(U.available&&(W||V)){let ge=[];if(W){let N=Bn(W.pct),A=G==="gemini"||!G?"gp-mp-qchip is-active":"gp-mp-qchip";ge.push(`<span class="${A}" title="Gemini 5\u5C0F\u65F6\u5269\u4F59\u989D\u5EA6: ${W.pct}% ${a(Rn(W.resetTime))}"><span class="gp-mp-qdot" style="background:${N}"></span><span class="gp-mp-qkey">G</span><span class="gp-mp-qpct">${W.pct}%</span></span>`)}if(V){let N=Bn(V.pct),A=G==="other"?"gp-mp-qchip is-active":"gp-mp-qchip";ge.push(`<span class="${A}" title="Other 5\u5C0F\u65F6\u5269\u4F59\u989D\u5EA6: ${V.pct}% ${a(Rn(V.resetTime))}"><span class="gp-mp-qdot" style="background:${N}"></span><span class="gp-mp-qkey">O</span><span class="gp-mp-qpct">${V.pct}%</span></span>`)}B=`<span class="gp-mp-quotas">${ge.join("")}</span>`}let ee=l.breakdown||{},oe=U.available&&(W||V)?`
5h \u5269\u4F59\u989D\u5EA6: ${W?`Gemini ${W.pct}%`:""}${W&&V?" \xB7 ":""}${V?`Other ${V.pct}%`:""}`:"";i.title=`\u4E0A\u4E0B\u6587 ${Ke(l.tokens)} / 512K (${O}%)
\u5DE5\u5177 ${Ke(ee.tools)} \xB7 \u56DE\u590D ${Ke(ee.replies)} \xB7 \u7CFB\u7EDF ${Ke(ee.system)} \xB7 \u6458\u8981 ${Ke(ee.summary)} \xB7 \u7528\u6237 ${Ke(ee.user)}${oe}`,i.setAttribute("aria-label",`\u4E0A\u4E0B\u6587\u5DF2\u7528 ${Ke(l.tokens)} (${O}%)${W?`\uFF0CGemini 5\u5C0F\u65F6\u989D\u5EA6 ${W.pct}%`:""}${V?`\uFF0COther 5\u5C0F\u65F6\u989D\u5EA6 ${V.pct}%`:""}`),i.innerHTML=`${$n(O,J,14,2.1)}<span class="gp-mp-pill-tok">${Ke(l.tokens)}</span>${B}`}function D(O,J,U){if(!J)return`<div class="gp-mp-qcard"><div class="gp-mp-qtitle"><span>${a(O)}</span><span style="color:var(--gp-mp-fg-subtle)">--</span></div><div style="font-size:11px;color:var(--gp-mp-fg-subtle)">\u6682\u65E0\u6570\u636E</div></div>`;let B=[];if(J.fiveHour){let W=no(J.fiveHour.resetTime);B.push(`<span class="gp-mp-qring" title="5\u5C0F\u65F6\u989D\u5EA6 \xB7 ${a(Rn(J.fiveHour.resetTime))}"><span class="gp-mp-qring-l">${$n(J.fiveHour.pct,Bn(J.fiveHour.pct),16,2.2)}<span><span class="gp-mp-qlbl">5h</span> ${J.fiveHour.pct}%</span></span>${W?`<span class="gp-mp-qreset">${a(W)}</span>`:""}</span>`)}if(J.weekly){let W=no(J.weekly.resetTime);B.push(`<span class="gp-mp-qring" title="\u5468\u989D\u5EA6 \xB7 ${a(Rn(J.weekly.resetTime))}"><span class="gp-mp-qring-l">${$n(J.weekly.pct,Bn(J.weekly.pct),16,2.2)}<span><span class="gp-mp-qlbl">W</span> ${J.weekly.pct}%</span></span>${W?`<span class="gp-mp-qreset">${a(W)}</span>`:""}</span>`)}return`<div class="gp-mp-qcard${U?" is-active":""}"><div class="gp-mp-qtitle"><span>${a(O)}</span>${U?'<span class="gp-mp-qbadge">\u5F53\u524D</span>':""}</div><div class="gp-mp-qrings">${B.join("")}</div></div>`}function Z(){let O=Math.max(0,Math.min(100,Number(l.pct)||0)),J=ro(O),U=Number(l.maxTokens)||512e3,B=l.breakdown||{},W=Number(l.autoCompactThreshold)||2e5,V=Math.max(2,Math.min(98,Math.round(W/U*100))),G=l.quota||{},ee=l.hasDelta?fl(l.deltaTokens):"",oe=["tools","replies","system","summary","user"],ge=oe.reduce((ye,ze)=>ye+Math.max(0,Number(B[ze])||0),0),N="";if(ge>0&&O>0){let ye=Math.max(O,1.5);N=oe.map(ze=>{let ke=Math.max(0,Number(B[ze])||0);return ke?`<div class="gp-mp-bar-seg" style="width:${(ke/ge*ye).toFixed(2)}%;background:${Na[ze]}"></div>`:""}).join("")}else O>0&&(N=`<div class="gp-mp-bar-seg" style="width:${O}%;background:${J}"></div>`);let A=hl(l.modelName),L=[];typeof l.cacheHitPct=="number"&&Number.isFinite(l.cacheHitPct)&&L.push(`<span class="gp-mp-tel-item">\u7F13\u5B58 <span class="gp-mp-tel-val">${l.cacheHitPct}%</span></span>`);let F=ml(l.lastTurnTtftMs);F&&L.push(`<span class="gp-mp-tel-item">\u9996\u5B57 <span class="gp-mp-tel-val">${F}</span></span>`),typeof l.lastTurnTps=="number"&&Number.isFinite(l.lastTurnTps)&&l.lastTurnTps>0&&L.push(`<span class="gp-mp-tel-item gp-mp-tel-val">${l.lastTurnTps} tok/s</span>`);let C=A||L.length?`<div class="gp-mp-telemetry"><div class="gp-mp-tel-row">${A?`<span class="gp-mp-tel-model" title="${a(l.modelName)}">${a(A)}</span>`:"<span></span>"}${L.length?`<span class="gp-mp-tel-metrics">${L.join("")}</span>`:""}</div></div>`:"",j=l.lastAutoCompactError,ne=j&&j.error?`<div class="gp-mp-alert"><span class="gp-mp-alert-l">${ul}<span class="gp-mp-alert-txt">\u81EA\u52A8\u538B\u7F29\u5931\u8D25\uFF1A${a(j.error)}</span></span><button type="button" class="gp-mp-alert-btn" data-mp-retry-compact ${l.lsConnected?"":"disabled"}>\u91CD\u8BD5</button></div>`:"",P=Array.isArray(l.compactions)?l.compactions:[],ae=Number(l.totalSavedTokens)||0,re=P.length?`<details class="gp-mp-history"><summary><span>\u538B\u7F29\u8BB0\u5F55 (${P.length})</span><span class="gp-mp-history-sum">\u7D2F\u8BA1\u7701 ${Ke(ae)}</span></summary><div class="gp-mp-history-list">${P.slice(0,5).map(ye=>`<div class="gp-mp-hrow"><span>${Ke(ye.beforeTokens)} \u2192 ${Ke(ye.afterTokens)}</span><span class="gp-mp-hsaved">\u7701 ${Ke(ye.savedTokens)}</span></div>`).join("")}</div></details>`:"",T=!!l.defaultAutoCompactEnabled,_=Number(l.defaultAutoCompactThreshold)||2e5,K=T&&W!==_,ie=l.lsConnected?"":`<div class="gp-mp-hint">${dl}<span>\u91CD\u542F\u4E00\u6B21 Antigravity \u540E\u5C06\u6FC0\u6D3B\u5B9E\u65F6\u6A21\u578B\u989D\u5EA6\u73AF\u4E0E\u4E00\u952E\u538B\u7F29 / \u64A4\u9500\u3002</span></div>`;w.innerHTML=`
      <div class="gp-mp-bigrow">
        <span class="gp-mp-bigtok-wrap">
          <span class="gp-mp-bigtok">${Ke(l.tokens)}</span>
          <span class="gp-mp-cap">/ ${Ke(U)}</span>
        </span>
        <span class="gp-mp-meta-right">
          ${ee?`<span class="gp-mp-delta">${ee} \u672C\u8F6E</span>`:""}
          <span class="gp-mp-pct-chip" style="color:${J}">${O}%</span>
        </span>
      </div>
      <div class="gp-mp-bar">
        ${N}
        ${l.autoCompactEnabled?`<div class="gp-mp-bar-pin" style="left:${V}%" title="\u81EA\u52A8\u538B\u7F29\u9608\u503C ${Ke(W)}"></div>`:""}
      </div>
      ${C}
      <div class="gp-mp-legend">
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${Na.tools}"></span>\u5DE5\u5177\u4E0E\u6587\u4EF6</span><span class="gp-mp-leg-v">${Ke(B.tools)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${Na.replies}"></span>\u6A21\u578B\u56DE\u590D</span><span class="gp-mp-leg-v">${Ke(B.replies)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${Na.system}"></span>\u7CFB\u7EDF\u4E0A\u4E0B\u6587</span><span class="gp-mp-leg-v">${Ke(B.system)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${Na.summary}"></span>\u538B\u7F29\u6458\u8981</span><span class="gp-mp-leg-v">${Ke(B.summary)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${Na.user}"></span>\u7528\u6237\u8F93\u5165</span><span class="gp-mp-leg-v">${Ke(B.user)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:var(--gp-mp-fg-subtle)"></span>\u5DF2\u538B\u7F29\u6B21\u6570</span><span class="gp-mp-leg-v">${Number(l.checkpointCount)||0}</span></div>
      </div>
      ${ne}
      ${ie}
      ${re}
      ${G.available?`<div class="gp-mp-quota">${D("Gemini",G.gemini,l.activeQuotaGroup==="gemini")}${D("Other",G.other,l.activeQuotaGroup==="other")}</div>`:""}
      <div class="gp-mp-actions">
        <button type="button" class="gp-mp-btn" data-mp-compact ${l.lsConnected?"":"disabled"}>${il}<span>\u7ACB\u5373\u538B\u7F29</span></button>
        <button type="button" class="gp-mp-btn is-secondary" data-mp-undo ${l.lsConnected&&l.canUndo?"":"disabled"}>${ol}<span>\u64A4\u9500\u538B\u7F29</span></button>
      </div>
      <div class="gp-mp-auto">
        <div class="gp-mp-autorow">
          <div>
            <div>\u667A\u80FD\u81EA\u52A8\u538B\u7F29</div>
            <div class="gp-mp-autosub">\u672C\u8F6E\u56DE\u590D\u5B8C\u6210\u540E\u8D85\u8FC7\u9608\u503C\u81EA\u52A8\u89E6\u53D1</div>
          </div>
          <label class="gp-mp-switch" aria-label="\u667A\u80FD\u81EA\u52A8\u538B\u7F29">
            <input type="checkbox" data-mp-auto-chk ${l.autoCompactEnabled?"checked":""}/>
            <span class="gp-mp-switch-track"></span>
          </label>
        </div>
        <div class="gp-mp-range-wrap">
          <input class="gp-mp-range" type="range" min="10000" max="500000" step="10000" value="${W}" data-mp-th-range aria-label="\u81EA\u52A8\u538B\u7F29\u9608\u503C"/>
          <span class="gp-mp-th-val" data-mp-th-val>${Ke(W)}</span>
        </div>
        <div class="gp-mp-default-row">
          <span class="gp-mp-def-left">
            <span>\u65B0\u5BF9\u8BDD\u9ED8\u8BA4\u5F00\u542F${T?` (${Ke(_)})`:""}</span>
            ${K?'<button type="button" class="gp-mp-def-btn" data-mp-set-default-th>\u8BBE\u4E3A\u9ED8\u8BA4</button>':""}
          </span>
          <label class="gp-mp-switch" aria-label="\u65B0\u5BF9\u8BDD\u9ED8\u8BA4\u5F00\u542F\u81EA\u52A8\u538B\u7F29">
            <input type="checkbox" data-mp-default-auto-chk ${T?"checked":""}/>
            <span class="gp-mp-switch-track"></span>
          </label>
        </div>
      </div>
      ${s?`<div class="gp-mp-toast" data-mp-toast>${a(s)}</div>`:'<div class="gp-mp-toast" data-mp-toast style="display:none"></div>'}
    `,w.querySelector("[data-mp-compact]")?.addEventListener("click",()=>{let ye=w.querySelector("[data-mp-toast]");ye&&(ye.style.display=""),H("\u6B63\u5728\u53D1\u9001\u538B\u7F29\u6307\u4EE4..."),t({type:"meterCompact",conversationId:x()})}),w.querySelector("[data-mp-retry-compact]")?.addEventListener("click",()=>{let ye=w.querySelector("[data-mp-toast]");ye&&(ye.style.display=""),H("\u6B63\u5728\u91CD\u8BD5\u538B\u7F29..."),t({type:"meterCompact",conversationId:x()})}),w.querySelector("[data-mp-undo]")?.addEventListener("click",()=>{let ye=w.querySelector("[data-mp-toast]");ye&&(ye.style.display=""),H("\u6B63\u5728\u64A4\u9500\u4E0A\u6B21\u538B\u7F29..."),t({type:"meterUndoCompact",conversationId:x()})});let ce=w.querySelector("[data-mp-auto-chk]"),me=w.querySelector("[data-mp-default-auto-chk]"),xe=w.querySelector("[data-mp-th-range]"),we=w.querySelector("[data-mp-th-val]");ce?.addEventListener("change",()=>{l.autoCompactEnabled=!!ce.checked,t({type:"meterConfig",conversationId:x(),autoCompactEnabled:l.autoCompactEnabled,autoCompactThreshold:l.autoCompactThreshold}),Z()}),me?.addEventListener("change",()=>{let ye=!!me.checked;l.defaultAutoCompactEnabled=ye,ye&&(l.defaultAutoCompactThreshold=l.autoCompactThreshold),t({type:"meterConfig",scope:"default",conversationId:x(),autoCompactEnabled:ye,autoCompactThreshold:l.autoCompactThreshold}),Z()}),w.querySelector("[data-mp-set-default-th]")?.addEventListener("click",()=>{l.defaultAutoCompactEnabled=!0,l.defaultAutoCompactThreshold=l.autoCompactThreshold,t({type:"meterConfig",scope:"default",conversationId:x(),autoCompactEnabled:!0,autoCompactThreshold:l.autoCompactThreshold}),Z()}),xe?.addEventListener("input",()=>{let ye=Number(xe.value)||2e5;l.autoCompactThreshold=ye,we&&(we.textContent=Ke(ye))}),xe?.addEventListener("change",()=>{let ye=Number(xe.value)||2e5;l.autoCompactThreshold=ye,t({type:"meterConfig",conversationId:x(),autoCompactEnabled:l.autoCompactEnabled,autoCompactThreshold:ye})})}function E(){d&&clearTimeout(d),d=setTimeout(()=>{d=null,t({type:"meterNotesSave",conversationId:x(),cards:u})},450)}function $(){let O=[...u].sort((U,B)=>(B.pinned?1:0)-(U.pinned?1:0)),J=O.length?O.map(U=>`
          <div class="gp-mp-note-card${U.pinned?" is-pinned":""}" data-note-id="${a(U.id)}">
            <div class="gp-mp-note-bar">
              <button type="button" class="gp-mp-iconbtn" data-note-pin="${a(U.id)}" title="${U.pinned?"\u53D6\u6D88\u7F6E\u9876":"\u7F6E\u9876"}">${sl}</button>
              <button type="button" class="gp-mp-iconbtn" data-note-del="${a(U.id)}" title="\u5220\u9664">${ll}</button>
            </div>
            <textarea class="gp-mp-note-ta" data-note-ta="${a(U.id)}" placeholder="\u8BB0\u5F55\u5F53\u524D\u5BF9\u8BDD\u8981\u70B9\uFF0C\u81EA\u52A8\u4FDD\u5B58...">${a(U.text||"")}</textarea>
          </div>
        `).join(""):'<div class="gp-mp-empty">\u5F53\u524D\u5BF9\u8BDD\u8FD8\u6CA1\u6709\u7B14\u8BB0\uFF0C\u70B9\u53F3\u4E0A\u89D2\u65B0\u5EFA\u4E00\u6761</div>';w.innerHTML=`
      <div class="gp-mp-note-head">
        <span style="font-size:11.5px;color:var(--gp-mp-fg-muted)">\u6309\u5F53\u524D\u5BF9\u8BDD\u81EA\u52A8\u4FDD\u5B58</span>
        <button type="button" class="gp-mp-btn" style="flex:0 0 auto;height:28px;padding:0 12px" data-note-add>${gl}<span>\u65B0\u5EFA\u7B14\u8BB0</span></button>
      </div>
      ${J}
    `,w.querySelector("[data-note-add]")?.addEventListener("click",()=>{u.unshift({id:`n_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,text:"",pinned:!1,updatedAt:Date.now()}),$(),E(),w.querySelector("textarea")?.focus()}),w.querySelectorAll("[data-note-pin]").forEach(U=>{U.addEventListener("click",()=>{let B=U.getAttribute("data-note-pin"),W=u.find(V=>V.id===B);W&&(W.pinned=!W.pinned,W.updatedAt=Date.now(),$(),E())})}),w.querySelectorAll("[data-note-del]").forEach(U=>{U.addEventListener("click",()=>{let B=U.getAttribute("data-note-del");u=u.filter(W=>W.id!==B),$(),E()})}),w.querySelectorAll("[data-note-ta]").forEach(U=>{U.addEventListener("input",()=>{let B=U.getAttribute("data-note-ta"),W=u.find(V=>V.id===B);W&&(W.text=U.value,W.updatedAt=Date.now(),E())})})}function z(){let O=y?g.length?g.map(B=>`
            <div class="gp-mp-sitem">
              <div class="gp-mp-smeta">
                <span class="gp-mp-stag">${B.source==="note"?"\u7B14\u8BB0":B.role==="user"?"\u7528\u6237":"\u56DE\u590D"}</span>
                ${B.beforeCompact?'<span class="gp-mp-stag is-warn">\u538B\u7F29\u524D</span>':""}
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${a(B.title||B.conversationId)}</span>
              </div>
              <div class="gp-mp-ssnip">${a(B.snippet||"")}</div>
            </div>
          `).join(""):`<div class="gp-mp-empty">\u672A\u627E\u5230\u5339\u914D\u9879\uFF08\u5DF2\u626B\u63CF ${b} \u4E2A\u4F1A\u8BDD\uFF09</div>`:'<div class="gp-mp-empty">\u8F93\u5165\u5173\u952E\u8BCD\u8DE8\u5BF9\u8BDD\u68C0\u7D22\u5386\u53F2\u6D88\u606F\u4E0E\u7B14\u8BB0</div>';w.innerHTML=`
      <div class="gp-mp-search-row">
        <div class="gp-mp-search-box">
          ${pl}
          <input type="text" class="gp-mp-search-in" data-mp-q placeholder="\u641C\u7D22\u5BF9\u8BDD\u8BB0\u5F55\u4E0E\u7B14\u8BB0..." value="${a(y)}"/>
        </div>
        <button type="button" class="gp-mp-scope-btn" data-mp-scope>${f==="current"?"\u5F53\u524D\u5BF9\u8BDD":"\u5168\u90E8\u5BF9\u8BDD"}</button>
      </div>
      <div>${O}</div>
    `;let J=w.querySelector("[data-mp-q]"),U=()=>{v&&clearTimeout(v),v=setTimeout(()=>{if(v=null,!y.trim()){g=[],z();return}t({type:"meterSearch",query:y,scope:f,conversationId:x()})},220)};J?.addEventListener("input",()=>{y=J.value,U()}),w.querySelector("[data-mp-scope]")?.addEventListener("click",()=>{f=f==="all"?"current":"all",z(),y.trim()&&U()})}function q(){p&&(h==="meter"?Z():h==="notes"?$():z())}function k(O){h=O,o.querySelectorAll("[data-mp-tab]").forEach(U=>{let B=U.getAttribute("data-mp-tab")===O;U.classList.toggle("is-active",B),U.setAttribute("aria-selected",B?"true":"false")});let J=x();O==="notes"&&J&&c!==J&&(c=J,t({type:"meterNotesGet",conversationId:J})),q()}i.addEventListener("click",()=>R(!p)),o.querySelectorAll("[data-mp-tab]").forEach(O=>{O.addEventListener("click",()=>k(O.getAttribute("data-mp-tab")||"meter"))}),o.querySelector("[data-mp-refresh]")?.addEventListener("click",()=>{let O=w.querySelector("[data-mp-toast]");O&&(O.style.display=""),H("\u6B63\u5728\u5237\u65B0..."),t({type:"meterRefresh",forceQuota:!0,conversationId:x()})}),o.querySelector("[data-mp-close]")?.addEventListener("click",()=>R(!1));let X=O=>{p&&!r.contains(O.target)&&R(!1)},Y=O=>{p&&O.key==="Escape"&&!O.isComposing&&(O.preventDefault(),R(!1),i.focus())};return document.addEventListener("click",X),document.addEventListener("keydown",Y),{el:r,attachToAnchor:M,update(O){if(!O||typeof O!="object")return;let J=typeof n=="function"?String(n()||"").trim():"";if(J&&O.conversationId&&O.conversationId!==J){let B=Date.now();B-m>1200&&(m=B,t({type:"meterRefresh",conversationId:J}));return}let U=O.conversationId&&O.conversationId!==l.conversationId;l={...l,...O},le(),U&&(c="",p&&h==="notes"&&(c=l.conversationId,t({type:"meterNotesGet",conversationId:l.conversationId}))),p&&h==="meter"&&Z()},handleEvent(O){if(!O||typeof O!="object")return!1;if(O.type==="meterNotes")return u=Array.isArray(O.cards)?O.cards:[],O.conversationId&&(c=O.conversationId),p&&h==="notes"&&$(),!0;if(O.type==="meterSearch"){if(g=Array.isArray(O.results)?O.results:[],b=Number(O.scannedChats)||0,p&&h==="search"){let J=document.activeElement?.matches?.("[data-mp-q]");if(z(),J){let U=w.querySelector("[data-mp-q]");U&&(U.focus(),U.setSelectionRange(U.value.length,U.value.length))}}return!0}if(O.type==="meterActionResult"){let J=w.querySelector("[data-mp-toast]");return J&&(J.style.display=""),O.ok?H(O.action==="undo"?"\u5DF2\u64A4\u9500\u4E0A\u6B21\u538B\u7F29":"\u5DF2\u53D1\u9001 /compact \u538B\u7F29\u6307\u4EE4"):H(O.error||"\u64CD\u4F5C\u5931\u8D25"),!0}return!1},close(){R(!1)},destroy(){document.removeEventListener("click",X),document.removeEventListener("keydown",Y),d&&clearTimeout(d),v&&clearTimeout(v);try{r.remove()}catch{}}}}var zn="ag-gemini-pet-composer-css",so=`
${Ii}
${Ui}
${Vi}
${ao}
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
  --pet-accent-soft: rgba(143, 162, 255, 0.18);
  --pet-accent-fg: #0f172a;
  --gps-card-bg: rgba(24, 24, 28, 0.72);
  --gps-card-border: rgba(255, 255, 255, 0.09);
  --gps-card-hi: inset 0 1px 0 rgba(255, 255, 255, 0.06);
  --gps-divider: rgba(255, 255, 255, 0.06);
  --gps-ctrl-bg: rgba(255, 255, 255, 0.045);
  --gps-ctrl-border: rgba(255, 255, 255, 0.10);
  --gps-toggle-off: rgba(255, 255, 255, 0.16);
  --gps-pill-bg: rgba(255, 255, 255, 0.06);
  --gps-track-bg: rgba(0, 0, 0, 0.30);
  --gps-tab-active-bg: rgba(255, 255, 255, 0.13);
  --gps-tab-active-fg: #f8fafc;
  --gps-tab-active-border: rgba(255, 255, 255, 0.09);
  --gps-danger-bg: rgba(248, 113, 113, 0.14);
  --gps-danger-bg-hover: rgba(248, 113, 113, 0.24);
  --gps-danger-fg: #FCA5A5;
  --gps-swatch-ring: rgba(255, 255, 255, 0.14);
  container-type: inline-size;
  margin-top: 12px;
  padding: 0;
  border: none;
  background: transparent;
  max-width: 552px;
  width: 100%;
  box-sizing: border-box;
  font-family: "Segoe UI Variable", "PingFang SC", "Microsoft YaHei UI", system-ui, sans-serif;
}
#ag-gemini-pet-settings-sec[data-gps-theme="light"] {
  --gps-card-bg: rgba(0, 0, 0, 0.03);
  --gps-card-border: rgba(0, 0, 0, 0.09);
  --gps-card-hi: inset 0 1px 0 rgba(255, 255, 255, 0.65);
  --gps-divider: rgba(0, 0, 0, 0.06);
  --gps-ctrl-bg: rgba(0, 0, 0, 0.035);
  --gps-ctrl-border: rgba(0, 0, 0, 0.12);
  --gps-toggle-off: rgba(0, 0, 0, 0.18);
  --gps-pill-bg: rgba(0, 0, 0, 0.05);
  --gps-track-bg: rgba(0, 0, 0, 0.055);
  --gps-tab-active-bg: #ffffff;
  --gps-tab-active-fg: #0f172a;
  --gps-tab-active-border: rgba(0, 0, 0, 0.08);
  --gps-danger-bg: rgba(239, 68, 68, 0.10);
  --gps-danger-bg-hover: rgba(239, 68, 68, 0.18);
  --gps-danger-fg: #DC2626;
  --gps-swatch-ring: rgba(0, 0, 0, 0.14);
}
#ag-gemini-pet-settings-sec * {
  box-sizing: border-box;
}
#ag-gemini-pet-settings-sec .gps-shell {
  background: var(--gps-card-bg);
  border: 1px solid var(--gps-card-border);
  box-shadow: var(--gps-card-hi);
  border-radius: 13px;
  overflow: hidden;
  transition: border-color 0.2s ease, background 0.2s ease;
}
#ag-gemini-pet-settings-sec .gps-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 44px;
  padding: 8px 10px 8px 12px;
  border-bottom: 1px solid var(--gps-divider);
  cursor: pointer;
  user-select: none;
  transition: border-color 0.2s ease, background 0.16s ease;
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
  gap: 5px;
  flex-shrink: 0;
  min-width: 0;
}
#ag-gemini-pet-settings-sec .gps-top-right {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 5px;
  flex: 1;
  min-width: 0;
}
#ag-gemini-pet-settings-sec .gps-brand-title {
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.01em;
  white-space: nowrap;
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
  font-size: 10.5px;
  opacity: 0.62;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-variant-numeric: tabular-nums;
  min-width: 0;
}
#ag-gemini-pet-settings-sec .gps-chevron-btn {
  width: 20px;
  height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  color: inherit;
  border-radius: 999px;
  opacity: 0.68;
  cursor: pointer;
  padding: 0;
  flex-shrink: 0;
  transition: opacity 0.15s ease, background 0.15s ease;
}
#ag-gemini-pet-settings-sec .gps-chevron-btn:hover {
  opacity: 1;
  background: var(--gps-pill-bg);
}
#ag-gemini-pet-settings-sec .gps-chevron {
  display: block;
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
  transform: rotate(180deg);
}
#ag-gemini-pet-settings-sec .gps-shell.is-collapsed .gps-chevron {
  transform: rotate(0deg);
}
#ag-gemini-pet-settings-sec .gps-top-sep {
  width: 1px;
  height: 13px;
  background: var(--gps-divider);
  flex-shrink: 0;
}
#ag-gemini-pet-settings-sec .gps-close {
  width: 20px;
  height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  color: inherit;
  border-radius: 999px;
  font-size: 14px;
  line-height: 1;
  opacity: 0.55;
  cursor: pointer;
  padding: 0;
  flex-shrink: 0;
  transition: opacity 0.15s ease, background 0.15s ease;
}
#ag-gemini-pet-settings-sec .gps-close:hover {
  opacity: 1;
  background: var(--gps-pill-bg);
}
#ag-gemini-pet-settings-sec .gps-status-pill {
  font-size: 10px;
  font-weight: 500;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--gps-pill-bg);
  border: 1px solid transparent;
  white-space: nowrap;
  opacity: 0.85;
}
#ag-gemini-pet-settings-sec .gps-status-pill.is-accent {
  background: var(--pet-accent-soft);
  border-color: transparent;
  color: var(--pet-accent);
  opacity: 0.96;
}
#ag-gemini-pet-settings-sec .gps-skin-tag {
  font-size: 10px;
  font-weight: 500;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--gps-pill-bg);
  color: inherit;
  opacity: 0.72;
  white-space: nowrap;
}
#ag-gemini-pet-settings-sec .gps-saved {
  font-size: 10.5px;
  font-weight: 500;
  color: var(--pet-accent);
  opacity: 0;
  transform: translateY(1px);
  transition: opacity 0.2s ease, transform 0.2s ease;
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
  transition: grid-template-rows 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.18s ease;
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
  margin: 8px 12px 2px;
  padding: 3px;
  border-radius: 10px;
  border: 1px solid var(--gps-divider);
  background: var(--gps-track-bg);
}
#ag-gemini-pet-settings-sec .gps-tab {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 28px;
  border-radius: 7px;
  border: 1px solid transparent;
  background: transparent;
  color: inherit;
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  opacity: 0.65;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease, opacity 0.15s ease;
}
#ag-gemini-pet-settings-sec .gps-tab:hover {
  opacity: 0.92;
  background: var(--gps-pill-bg);
}
#ag-gemini-pet-settings-sec .gps-tab.active {
  opacity: 1;
  background: var(--gps-tab-active-bg);
  color: var(--gps-tab-active-fg);
  border-color: var(--gps-tab-active-border);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.22);
  font-weight: 600;
}
#ag-gemini-pet-settings-sec .gps-tab-badge {
  font-size: 10px;
  font-weight: 500;
  line-height: 1.2;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--gps-pill-bg);
  opacity: 0.82;
  font-variant-numeric: tabular-nums;
}
#ag-gemini-pet-settings-sec .gps-body {
  height: auto;
  max-height: 460px;
  overflow-y: auto;
  padding: 8px 14px 16px;
  scrollbar-width: thin;
}
#ag-gemini-pet-settings-sec .gps-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 38px;
  padding: 6px 0;
  border-top: 1px solid var(--gps-divider);
}
#ag-gemini-pet-settings-sec .gps-body > .gps-row:first-child {
  border-top: none;
  padding-top: 4px;
}
#ag-gemini-pet-settings-sec .gps-row-stack {
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
  padding: 7px 0;
}
#ag-gemini-pet-settings-sec .gps-label-row {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
}
#ag-gemini-pet-settings-sec .gps-label {
  font-size: 12px;
  font-weight: 500;
  line-height: 1.3;
  white-space: nowrap;
}
#ag-gemini-pet-settings-sec .gps-help {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  border-radius: 999px;
  border: 1px solid var(--gps-ctrl-border);
  font-size: 9.5px;
  font-weight: 600;
  line-height: 1;
  opacity: 0.55;
  cursor: help;
  flex-shrink: 0;
  transition: opacity 0.14s ease, border-color 0.14s ease;
}
#ag-gemini-pet-settings-sec .gps-help:hover {
  opacity: 1;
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
  height: 32px;
  padding: 0 8px;
  border-radius: 9px;
  border: 1px solid var(--gps-ctrl-border);
  background: var(--gps-ctrl-bg);
  color: inherit;
  cursor: pointer;
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: border-color 0.15s ease, background 0.15s ease;
}
#ag-gemini-pet-settings-sec .gps-skin-pill:hover {
  border-color: var(--pet-accent-ring);
}
#ag-gemini-pet-settings-sec .gps-skin-pill.active {
  border-color: var(--pet-accent-ring);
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
  gap: 6px;
  height: 34px;
  padding: 0 9px;
  border-radius: 9px;
  border: 1px solid var(--gps-ctrl-border);
  background: var(--gps-ctrl-bg);
  font-size: 11.5px;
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
  padding: 2px;
  border-radius: 9px;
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
  padding: 3px 9px;
  border-radius: 7px;
  cursor: pointer;
  opacity: 0.72;
  white-space: nowrap;
  transition: background 0.15s ease, opacity 0.15s ease, border-color 0.15s ease;
}
#ag-gemini-pet-settings-sec .gps-btn:hover {
  opacity: 1;
  background: var(--gps-pill-bg);
}
#ag-gemini-pet-settings-sec .gps-btn.active {
  opacity: 1;
  background: var(--pet-accent-soft);
  border-color: transparent;
  color: var(--pet-accent);
  font-weight: 600;
}
#ag-gemini-pet-settings-sec .gps-tone-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  width: 100%;
}
#ag-gemini-pet-settings-sec .gps-pill-btn {
  border: 1px solid var(--gps-ctrl-border);
  background: var(--gps-ctrl-bg);
  color: inherit;
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 500;
  padding: 4px 10px;
  border-radius: 999px;
  cursor: pointer;
  opacity: 0.78;
  transition: background 0.15s ease, opacity 0.15s ease, border-color 0.15s ease;
}
#ag-gemini-pet-settings-sec .gps-pill-btn:hover {
  opacity: 1;
  border-color: var(--pet-accent-ring);
}
#ag-gemini-pet-settings-sec .gps-pill-btn.active {
  opacity: 1;
  background: var(--pet-accent-soft);
  border-color: var(--pet-accent-ring);
  color: var(--pet-accent);
  font-weight: 600;
}
#ag-gemini-pet-settings-sec .gps-ghost-btn {
  border: 1px solid var(--gps-ctrl-border);
  background: var(--gps-ctrl-bg);
  color: inherit;
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 500;
  height: 28px;
  padding: 0 10px;
  border-radius: 8px;
  cursor: pointer;
  white-space: nowrap;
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
  width: 32px;
  height: 18px;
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
  width: 14px;
  height: 14px;
  border-radius: 999px;
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.28);
  transition: transform 0.18s cubic-bezier(0.34, 1.32, 0.64, 1);
}
#ag-gemini-pet-settings-sec .gps-toggle[aria-checked="true"] {
  background: var(--pet-accent);
}
#ag-gemini-pet-settings-sec .gps-toggle[aria-checked="true"]::after {
  transform: translateX(14px);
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
  gap: 5px;
  font-size: 11.5px;
  opacity: 0.88;
}
#ag-gemini-pet-settings-sec .gps-num,
#ag-gemini-pet-settings-sec .gps-input,
#ag-gemini-pet-settings-sec .gps-textarea {
  background: var(--gps-ctrl-bg);
  color: inherit;
  border: 1px solid var(--gps-ctrl-border);
  border-radius: 8px;
  font-size: 11.5px;
  font-family: inherit;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
#ag-gemini-pet-settings-sec .gps-num,
#ag-gemini-pet-settings-sec .gps-input {
  height: 28px;
  padding: 0 8px;
}
#ag-gemini-pet-settings-sec .gps-num {
  width: 52px;
  padding: 0 4px;
  text-align: center;
}
#ag-gemini-pet-settings-sec .gps-num:focus,
#ag-gemini-pet-settings-sec .gps-input:focus,
#ag-gemini-pet-settings-sec .gps-textarea:focus {
  border-color: var(--pet-accent);
  box-shadow: 0 0 0 2px var(--pet-accent-soft);
}
#ag-gemini-pet-settings-sec .gps-unit {
  font-size: 11px;
  opacity: 0.62;
  white-space: nowrap;
}
#ag-gemini-pet-settings-sec .gps-textarea {
  width: 100%;
  min-height: 54px;
  padding: 7px 9px;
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
  gap: 6px;
  padding: 5px 8px;
  border-radius: 9px;
  background: var(--gps-ctrl-bg);
  border: 1px solid var(--gps-divider);
}
#ag-gemini-pet-settings-sec .gps-fold {
  width: 100%;
  border-radius: 9px;
  border: 1px solid var(--gps-divider);
  background: var(--gps-ctrl-bg);
  padding: 7px 10px;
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
  opacity: 0.62;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
#ag-gemini-pet-settings-sec .gps-fold-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 8px;
  padding-top: 7px;
  border-top: 1px solid var(--gps-divider);
}
#ag-gemini-pet-settings-sec .gps-subrow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 32px;
  padding: 3px 0;
  border-top: 1px solid var(--gps-divider);
}
#ag-gemini-pet-settings-sec .gps-subrow:first-child {
  border-top: none;
}
#ag-gemini-pet-settings-sec .gps-empty-note {
  font-size: 11px;
  opacity: 0.58;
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
  padding: 2px 8px;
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
${Ci}
${io}
`;var la="ag-gemini-pet-settings-sec",bl=new Set(["Appearance","\u5916\u89C2","\u5916\u89C0","\u5916\u89B3","General","\u901A\u7528","\u4E00\u822C"]);function Lr(){let e=Array.from(document.querySelectorAll('[data-testid="agent-input-box"] .surface-composer-card')).filter(n=>!n.closest('[data-testid="subagent-tab-conversation"]')),t=e.find(n=>n.offsetWidth>0&&n.offsetHeight>0);if(t||e[0])return t||e[0];let a=Array.from(document.querySelectorAll('[data-testid="agent-input-box"]')).filter(n=>!n.closest('[data-testid="subagent-tab-conversation"]'));return a.find(n=>n.offsetWidth>0&&n.offsetHeight>0)||a[0]||null}function Cr(e){return e?e.closest('[data-testid="agent-input-box"]')||e:null}function Da(){return!!document.querySelector('[role="dialog"]')}function po(){let e=null;for(let n of document.querySelectorAll('[role="dialog"] h2'))if(bl.has((n.textContent||"").trim())&&(e=n.closest("div.p-6")||n.parentElement?.parentElement,e))break;if(!e)return null;let t=Array.from(e.querySelectorAll("div.space-y-2")).filter(n=>!n.id.startsWith("ag-cs-")&&n.id!==la&&!n.parentElement?.closest("div.space-y-2")),a=t[t.length-1];return{panel:e,mountParent:a?.parentElement||e}}async function co(){try{let e=null;return typeof window.agPulseHost?.getMetrics=="function"&&(e=await window.agPulseHost.getMetrics({force:!1}).catch(()=>null)),!e&&typeof window.__agPrismMetricsBridge?.getMetrics=="function"&&(e=await window.__agPrismMetricsBridge.getMetrics({force:!1}).catch(()=>null)),e}catch{return null}}var yl=/^(Allow|Allow Once|Always Allow|Approve|Accept|Accept all|Proceed|Run|Run command|Confirm|允许|仅此次允许|始终允许|同意|批准|继续执行|运行|执行|确定|确认)(\s.*)?$/i,lo=/^(Always Allow|始终允许)(\s.*)?$/i,vl=/^(Reject|Deny|Decline|Cancel|Skip|拒绝|取消|跳过)(\s.*)?$/i,xl=/^Cancel\s*\(Ctrl/i,wl=/^(Proceed|Proceed with plan|Approve plan|Accept plan|批准方案|同意方案|确认执行|继续执行)$/i;function na(e){return(e?.textContent||e?.getAttribute?.("aria-label")||e?.getAttribute?.("title")||"").replace(/\s+/g," ").trim()}function go(e){if(!e||e.disabled||e.getAttribute?.("aria-disabled")==="true"||e.closest("#ag-gemini-pet-dock")||e.closest('[role="dialog"]')||e.closest(".agy-aux-tab")||e.closest('[data-testid="background-task-row"]'))return!1;let t=e.getBoundingClientRect();return t.width>8&&t.height>8}function _r(){try{let e=Array.from(document.querySelectorAll('button, [role="button"]')).filter(go),t=e.filter(i=>yl.test(na(i))),a=e.filter(i=>{let o=na(i);return vl.test(o)&&!xl.test(o)}),n=new Map;for(let i of t){let o=i.parentElement,p=o?.parentElement,h=p&&p!==document.body&&p!==document.documentElement?p:null,l=(o?a.find(c=>o.contains(c)):null)||(h?a.find(c=>h.contains(c)):null);if(!l)continue;let u=n.get(l);(!u||lo.test(na(u.allowBtn))&&!lo.test(na(i)))&&n.set(l,{allowBtn:i,rejectBtn:l})}let r=Array.from(n.values());if(r.length===1)return{found:!0,unique:!0,allowBtn:r[0].allowBtn,rejectBtn:r[0].rejectBtn,allowLabel:na(r[0].allowBtn).slice(0,24),rejectLabel:na(r[0].rejectBtn).slice(0,24)};if(r.length>1)return{found:!0,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}catch{}return{found:!1,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}function Pr(){try{let t=Array.from(document.querySelectorAll('button, [role="button"]')).filter(go).filter(a=>wl.test(na(a)));if(t.length===1)return{found:!0,unique:!0,proceedBtn:t[0],proceedLabel:na(t[0]).slice(0,24)};if(t.length>1)return{found:!0,unique:!1,proceedBtn:null,proceedLabel:""}}catch{}return{found:!1,unique:!1,proceedBtn:null,proceedLabel:""}}function uo(e,t="approval"){let a=_r(),n=null,r="not_found";if(a.found&&a.unique?n=e==="reject"?a.rejectBtn:a.allowBtn:a.found&&(r="not_unique"),!n&&t==="plan_review"&&e!=="reject"){let i=Pr();i.found&&i.unique?n=i.proceedBtn:i.found&&(r="not_unique")}if(!n)return{clicked:!1,reason:r};if(n.disabled||n.getAttribute?.("aria-disabled")==="true")return{clicked:!1,reason:"disabled"};try{try{n.focus?.({preventScroll:!0})}catch{}return n.click(),{clicked:!0,label:na(n).slice(0,24)}}catch{return{clicked:!1,reason:"click_error"}}}function Fr(){let e=_r(),t=Pr(),a=0;try{let n=document.querySelectorAll('[data-testid*="approval" i], [aria-label*="Waiting" i], [aria-label*="Approval" i]');for(let r of n){let i=String(r.getAttribute("aria-label")||"");/^close\b/i.test(i)||!r.closest("#ag-gemini-pet-dock")&&r.offsetWidth>0&&r.offsetHeight>0&&(a+=1)}}catch{}return{hasFocus:typeof document.hasFocus=="function"?document.hasFocus():!0,title:document.title||"",visibleApproval:{found:e.found,unique:e.unique,allowLabel:e.allowLabel,rejectLabel:e.rejectLabel},visiblePlan:{found:t.found,unique:t.unique,proceedLabel:t.proceedLabel},sidebarPendingCount:a}}function fo(e="plan_review"){try{let t=e==="plan_review"?Pr():null,a=_r(),n=e==="plan_review"&&t?.proceedBtn||a?.allowBtn||null;if(n){try{n.scrollIntoView?.({behavior:"smooth",block:"center"})}catch{}try{let o=n.style.outline,p=n.style.boxShadow;n.style.outline="2px solid #8FA2FF",n.style.boxShadow="0 0 0 4px rgba(143, 162, 255, 0.28)",setTimeout(()=>{try{n.style.outline=o,n.style.boxShadow=p}catch{}},1600)}catch{}try{n.focus?.({preventScroll:!0})}catch{}return{focused:!0,mode:"button",label:na(n).slice(0,24)}}let r=Lr(),i=Cr(r);if(i){try{i.scrollIntoView?.({behavior:"smooth",block:"end"})}catch{}let o=i.querySelector('textarea, [contenteditable="true"], input');if(o)try{o.focus?.({preventScroll:!0})}catch{}return{focused:!0,mode:"input",label:""}}}catch{}return{focused:!1,mode:"none",label:""}}function ho({onHop:e}){let t=document.createElement("div");return t.className="gp-props",t.title="\u50CF\u7D20\u5C0F\u4F19\u4F34 & \u5C0F\u4ED9\u4EBA\u638C\u76C6\u683D \xB7 \u70B9\u4E00\u70B9\u4E00\u8D77\u8E66\u54D2\u55B5",t.innerHTML='<svg class="gp-pix-buddy" viewBox="0 0 18 14" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="11" height="8" fill="#d97757" /><rect x="1" y="6" width="2" height="1" fill="#d97757" /><rect x="2" y="7" width="1" height="1" fill="#d97757" /><rect x="1" y="8" width="2" height="1" fill="#d97757" /><rect x="14" y="7" width="3" height="2" fill="#d97757" /><rect x="6" y="4" width="1" height="3" fill="#18181b" /><rect x="10" y="4" width="1" height="3" fill="#18181b" /><rect x="4" y="10" width="1" height="4" fill="#d97757" /><rect x="6" y="10" width="1" height="4" fill="#d97757" /><rect x="10" y="10" width="1" height="4" fill="#d97757" /><rect x="12" y="10" width="1" height="4" fill="#d97757" /></svg><div class="gp-pix-catwrap"><svg class="gp-pix-cat" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="1" width="1" height="2" fill="#9b7ede" /><rect x="3" y="2" width="1" height="1" fill="#9b7ede" /><rect x="11" y="1" width="1" height="2" fill="#9b7ede" /><rect x="10" y="2" width="1" height="1" fill="#9b7ede" /><rect x="2" y="3" width="10" height="8" fill="#9b7ede" /><rect x="4" y="5" width="1" height="3" fill="#18181b" /><rect x="9" y="5" width="1" height="3" fill="#18181b" /><rect x="12" y="9" width="2" height="1" fill="#8b5cf6" /><rect x="13" y="4" width="1" height="5" fill="#8b5cf6" /><rect x="3" y="11" width="1" height="4" fill="#9b7ede" /><rect x="5" y="11" width="1" height="4" fill="#9b7ede" /><rect x="8" y="11" width="1" height="4" fill="#9b7ede" /><rect x="10" y="11" width="1" height="4" fill="#9b7ede" /></svg><svg class="gp-pix-cactus" viewBox="0 0 10 12" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="2" height="6" fill="#4ade80" /><rect x="5" y="3" width="1" height="5" fill="#86efac" /><rect x="1" y="4" width="1" height="3" fill="#4ade80" /><rect x="2" y="6" width="1" height="1" fill="#4ade80" /><rect x="7" y="5" width="1" height="2" fill="#22c55e" /><rect x="6" y="6" width="1" height="1" fill="#22c55e" /><rect x="1" y="8" width="8" height="1" fill="#a16207" /><rect x="2" y="9" width="6" height="2" fill="#854d0e" /><rect x="3" y="11" width="4" height="1" fill="#713f12" /></svg></div>',t.addEventListener("click",a=>{a.stopPropagation(),t.classList.remove("gp-props-hop"),t.offsetWidth,t.classList.add("gp-props-hop"),setTimeout(()=>t.classList.remove("gp-props-hop"),520),typeof e=="function"&&e()}),t}var Nn=Object.freeze({napeOrigin:"50% 8%",footOrigin:"50% 100%",stiffness:145,damping:9.5,velocityToAngleDeg:.036,maxTiltDeg:30,gravityStretchY:1.055,gravityPinchX:.968,holdSwayAmpDeg:3.6,holdSwayFreqHz:1.05,sleepEps:.02,landingDurationMs:360});function In(e,t,a){return Number.isFinite(e)?Math.max(t,Math.min(a,e)):t}function mo(e={}){let t={...Nn,...e},a=0,n=0,r=0;return{reset(){a=0,n=0,r=0},getState(){return{angleDeg:a,angularVelDeg:n,stretchBlend:r}},step(i,{vxPxPerSec:o=0,holding:p=!0,timeSec:h=0}={}){let l=In(i,.001,.05),u=In(o*t.velocityToAngleDeg,-t.maxTiltDeg,t.maxTiltDeg),c=p?Math.sin(h*Math.PI*2*t.holdSwayFreqHz)*t.holdSwayAmpDeg:0,d=In(u+c,-t.maxTiltDeg,t.maxTiltDeg),y=t.stiffness*(d-a)-t.damping*n;n+=y*l,a+=n*l,a>t.maxTiltDeg?(a=t.maxTiltDeg,n>0&&(n*=-.25)):a<-t.maxTiltDeg&&(a=-t.maxTiltDeg,n<0&&(n*=-.25));let f=p?1:0,g=Math.min(1,l*12);r+=(f-r)*g;let b=Math.min(.018,Math.abs(a)/t.maxTiltDeg*.018),v=1+(t.gravityStretchY-1+b)*r,s=1-(1-t.gravityPinchX+b*.5)*r,m=!p&&Math.abs(a)<t.sleepEps&&Math.abs(n)<t.sleepEps&&r<.01;return m?(a=0,n=0,r=0,{angleDeg:0,angularVelDeg:0,scaleX:1,scaleY:1,settled:!0}):{angleDeg:a,angularVelDeg:n,scaleX:s,scaleY:v,settled:m}}}}function bo(e,t=120){let a=In((Number(e)||0)/Math.max(1,t),0,1),n=1-Math.pow(1-a,1.6);return{scale:Number((1-n*.58).toFixed(3)),opacity:Number((.9-n*.74).toFixed(3)),blurPx:Number((2+n*3.5).toFixed(2))}}var yo=["\u55B5\uFF01\uFF1F\u5E72\u561B\u7A81\u7136\u6233\u6211\u5440\uFF5E","\uFF08\u8033\u6735\u6296\u4E86\u6296\uFF09\u5728\u5F85\u547D\u5462\u55B5\u2726","\u8981\u6478\u5934\u8BF7\u53CC\u51FB\uFF0C\u8981\u6362\u5730\u65B9\u5C31\u62CE\u8D77\u6211\u62D6\u8D70\u55B5\uFF5E","\u266A \u5C3E\u5DF4\u501F\u4F60\u634F\u4E00\u79D2\uFF0C\u4E0D\u8BB8\u62FD\u592A\u7528\u529B\uFF01","\u4E3B\u4EBA\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8BB0\u5F97\u591A\u559D\u6C34\u55B5\u{1F4A7}"];function vo({dock:e,mainEl:t,mainImgEl:a,liveRigEl:n,shadowEl:r,rigEl:i,rigTailEl:o,rigLegLEl:p,rigLegREl:h,rigBodyEl:l,toastEl:u,toastTxtEl:c,fxEl:d,sprites:y,getState:f,isAlive:g,getCustomRight:b,setCustomRight:v,getCustomLift:s,setCustomLift:m,getManualPose:w,setManualPose:x,getFlipLeft:M,setFlipLeft:R,setWalkingDir:H,getCurrentAnchor:le,setLastActivityAt:D,getLastMainFile:Z,setLastMainFile:E,getQuotaInfo:$,render:z,setTempReaction:q,triggerHeadpat:k,onLandBounce:X,onSound:Y,onInteraction:O,onAmbientPoke:J,onPokeEffect:U,onDragMotion:B,isAiActive:W}){let V=!1,G=!1,ee=0,oe=0,ge=54,N=0,A=0,L=0,F=0,C=0,j=0,ne=0,P=0,ae=0,re=0,T=0,_=0,K=mo(),ie="",ce=440,me=0,xe=null,we=null,ye=0,ze="";function ke(){let ve=f()?.settings?.skin;return ve&&ve!=="default"?ve:"default"}function te(ve){return!1}function be(ve){let Fe=ke();if(Fe!=="default"){let ut="skins/"+Fe+"/";return y[ut+ve]||y[ut+"float.webp"]||y[ut+"idle.webp"]||y[ve]||y["idle.webp"]||""}return y[ve]||y["idle.webp"]||""}function Le(ve){let Fe=ke();!ve&&Fe===ze||(ze=Fe,ie="",o.src=be("rig-tail.webp"),p.src=be("rig-leg-l.webp"),h.src=be("rig-leg-r.webp"),l.src=be("rig-body.webp"))}Le(!0);function Ae(ve){let Fe=ke();return Fe!=="default"?!!y["skins/"+Fe+"/"+ve]:!!y[ve]}function je(){return Ae("grab-nape-squint.webp")?"grab-nape-squint.webp":"dangle-1.webp"}function Ie(){return _>=9?{key:"redhot",file:"redhot.webp",toast:"\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",fx:"\u{1F4A2}",isGrab:!1}:_>=5?{key:"dizzy",file:"dizzy.webp",toast:"\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",fx:"\u{1F4AB}",isGrab:!1}:{key:"grab_nape",file:je(),toast:"\u545C\u54C7\u54C7\u522B\u62CE\u4EBA\u5BB6\u540E\u9888\u76AE\u561B >_<",fx:"\u{1F4A6}",isGrab:!0}}function Ge(ve){if(me=0,!g()||!V||!G)return;Le(!1);let Fe=typeof ve=="number"?ve:performance.now(),ut=re?Math.min(.05,Math.max(.001,(Fe-re)/1e3)):1/60;re=Fe;let it=K.step(ut,{vxPxPerSec:ae,holding:!0,timeSec:Fe/1e3});T=it.angleDeg;try{B?.({vx:ae,angleDeg:it.angleDeg})}catch{}ae*=.72,Math.abs(ae)<4&&(ae=0);let ot=Ie(),st=ke(),ft=ot.file;e.style.transform="translate3d("+A.toFixed(1)+"px,"+L.toFixed(1)+"px,0)",t.style.transformOrigin=Nn.napeOrigin,t.style.transform="rotate("+it.angleDeg.toFixed(2)+"deg) scale("+it.scaleX.toFixed(3)+","+it.scaleY.toFixed(3)+")";let pe=Math.max(8,F),Je=bo(pe,160);r.style.display="",r.style.transform="translate3d(0,"+Math.min(92,pe).toFixed(1)+"px,0) rotate("+(-it.angleDeg).toFixed(2)+"deg) scale("+Je.scale+")",r.style.opacity=String(Je.opacity),i.style.display!=="none"&&(i.style.display="none"),a.style.display!==""&&(a.style.display=""),a.style.transform=M()?"scaleX(-1)":"";let Mt=st+":"+ot.key;if(Mt!==ie){ie=Mt;let Xt=be(ft);Xt&&(E(st+":"+ft),a.src=Xt),z(!0),u.style.display="",u.setAttribute("data-mood",ot.key==="redhot"||ot.key==="dizzy"?"warn":"soft"),c.textContent=ot.toast,ot.fx?(d.style.display="",d.textContent=ot.fx):d.style.display="none"}V&&G&&(me=requestAnimationFrame(Ge))}function et(){!me&&V&&G&&(me=requestAnimationFrame(Ge))}let yt=ve=>{if(ve.button===0){ve.preventDefault(),ve.stopPropagation(),xe&&(clearTimeout(xe),xe=null),e.style.transition="",e.style.transform="",V=!0,G=!1,ee=ve.clientX,oe=ve.clientY,A=0,L=0,F=0,j=ve.clientX,ne=performance.now(),P=0,ae=0,re=0,T=0,K.reset();try{B?.({vx:0,angleDeg:0})}catch{}_=0,ge=b(),N=s(),ce=Math.max(20,(le()?.clientWidth||520)-84),C=Date.now(),D(C),H(0)}},tt=ve=>{if(!V)return;if((ve.buttons&1)===0){dt(ve);return}let Fe=ve.clientX-ee,ut=ve.clientY-oe;if(!G&&Math.hypot(Fe,ut)>5){G=!0,we&&(clearTimeout(we),we=null),e.classList.add("gp-no-trans"),ie="",t.className="gp-main gp-dragged",t.style.transformOrigin=Nn.napeOrigin,n&&(n.style.display="none"),a.style.display!==""&&(a.style.display=""),re=performance.now();try{Y?.("BOING")}catch{}try{O?.("drag")}catch{}}if(!G)return;let it=Math.max(4,Math.min(ce,ge-Fe)),ot=Math.max(-16,Math.min(260,N-ut));A=ge-it,L=-(ot-N),F=ot;let st=performance.now(),ft=Math.max(.008,(st-ne)/1e3);ne=st;let pe=ve.clientX-j;j=ve.clientX,Math.abs(pe)>7&&Math.abs(P)>7&&pe>0!=P>0?_=Math.min(14,_+2):Math.abs(pe)<2&&(_=Math.max(0,_-.15)),Math.abs(pe)>2&&(P=pe,R(pe<-3));let Je=Math.max(-1800,Math.min(1800,pe/ft));ae=ae*.45+Je*.55,et()},dt=ve=>{if(!V)return;me&&(cancelAnimationFrame(me),me=0);let Fe=G||ve&&typeof ve.clientX=="number"&&Math.hypot(ve.clientX-ee,ve.clientY-oe)>=5,ut=Math.max(20,(le()?.clientWidth||520)-84),it=Math.max(4,Math.min(ut,ge-A)),ot=Math.max(-16,Math.min(260,N-L));V=!1,G=!1,ie="",T=0,ae=0,F=0,re=0,K.reset();try{B?.({vx:0,angleDeg:0})}catch{}if(t.style.transform="",t.style.transformOrigin="",t.classList.remove("gp-dragged"),r.style.transform="",r.style.opacity="",r.style.display="",d.style.display="none",d.textContent="",!Fe){e.classList.remove("gp-no-trans"),we&&clearTimeout(we),we=setTimeout(()=>{if(we=null,typeof W=="function"&&W())return;let st=f();if(st?.chatOnline&&st?.settings?.ambientAiEnabled!==!1&&typeof J=="function"){q("happy","\u55B5\u545C~\u7A81\u7136\u6233\u4EBA\u5BB6\u5E72\u561B\u5440 >///<",6500,"\u{1F4AD}");try{U?.("poke")}catch{}try{Y?.("CHIME")}catch{}try{O?.("poke")}catch{}try{J("poke")}catch{}return}let ft=$(),pe=ye%5;if(ye++,pe===0)q("drink","\u5428\u5428\u5428\uFF5E\u51B0\u5976\u8336\u5145\u80FD\u55B5\u{1F4A7}",3200,"\u{1F4A7}");else if(pe===1)q("stretch","\u4F38\u2014\u2014\u4E2A\u2014\u2014\u5927\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726");else if(pe===2&&(ft||st?.main?.turnTokenReport)){let Je=st?.main?.turnTokenReport?st.main.turnTokenReport+(ft?" | "+ft.summaryText:""):"\u{1F50B} "+ft.summaryText;q(ft?.isLow?"tired":"happy",Je,4e3,"\u{1F4CA}");try{U?.("poke")}catch{}}else if(pe===3){q("puffed","\u54FC\uFF01\u522B\u8001\u6233\u4EBA\u5BB6\u8138\u988A\u561B\u8981\u9F13\u5305\u4E86\u55B5(\uFF61\u2022\u02C7\u2038\u02C7\u2022\uFF61)",2800,"\u{1F4A2}");try{U?.("poke")}catch{}}else{let Je=yo[Math.floor(Math.random()*yo.length)];q("surprised",Je,2800,"\u2726");try{U?.("poke")}catch{}}try{Y?.("CHIME")}catch{}try{O?.("poke")}catch{}},230);return}v(it),m(0),A=0,L=0;try{if(_>=8){try{Y?.("ANGRY")}catch{}try{O?.("shake_redhot")}catch{}q("redhot","\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u5FEB\u53CC\u51FB\u6478\u5934\u624D\u6D88\u6C14\u55B5\uFF01\uFF01",6e3,"\u{1F4A2}")}else if(_>=5){try{Y?.("ANGRY")}catch{}try{O?.("shake_dizzy")}catch{}q("dizzy","\u6655\u4E4E\u4E4E\u7684\u2026\u53CC\u51FB\u6478\u5934\u5E2E\u6211\u9192\u9192\u795E\u55B5 >_<",4800,"\u{1F4AB}")}else z(!0)}catch{}if(ot!==0){let st=Math.round(Math.min(440,Math.max(170,140+Math.abs(ot)*1.3)));e.classList.add("gp-no-trans"),e.style.transform="translate3d(0px,"+(-ot).toFixed(1)+"px,0)",e.offsetHeight,e.classList.remove("gp-no-trans"),e.style.transition="transform "+st+"ms cubic-bezier(0.32, 0, 0.84, 0.48)",e.style.transform="translate3d(0px,0px,0)",xe&&clearTimeout(xe),xe=setTimeout(()=>{xe=null,e.style.transition="",e.style.transform="",X(420)},st)}else e.classList.remove("gp-no-trans"),e.style.transform="",X(380)};t.addEventListener("mousedown",yt),t.addEventListener("contextmenu",ve=>{ve.preventDefault(),ve.stopPropagation();let Fe=w()==="loaf"?"":"loaf";x(Fe),m(0),D(Date.now());try{O?.(Fe==="loaf"?"loaf":"stand")}catch{}q(Fe==="loaf"?"loaf":"happy",Fe==="loaf"?"\u8DB4\u5728\u8F93\u5165\u6846\u8FB9\u4E0A\u6B47\u4F1A\u513F\u55B5\uFF5E":"\u7AD9\u8D77\u6765\u4F38\u5C55\u4E00\u4E0B\u55B5\u2726",1800,"\u2726")}),t.addEventListener("dblclick",ve=>{ve.stopPropagation(),we&&(clearTimeout(we),we=null),!(V||G)&&k()});let vt=()=>{document.hidden&&V&&dt()};return window.addEventListener("mousemove",tt),window.addEventListener("mouseup",dt),window.addEventListener("pointercancel",dt),window.addEventListener("blur",dt),document.addEventListener("visibilitychange",vt),{getActiveSkin:ke,resolveSprite:be,syncRigSkin:Le,isDragging:()=>V,isDragMoved:()=>G,getDragTiltDeg:()=>T,getShakeScore:()=>_,setShakeScore:ve=>{_=ve},cleanup(){try{me&&cancelAnimationFrame(me),me=0}catch{}try{we&&clearTimeout(we)}catch{}try{xe&&clearTimeout(xe)}catch{}try{window.removeEventListener("mousemove",tt)}catch{}try{window.removeEventListener("mouseup",dt)}catch{}try{window.removeEventListener("pointercancel",dt)}catch{}try{window.removeEventListener("blur",dt)}catch{}try{document.removeEventListener("visibilitychange",vt)}catch{}}}}var xo={default:{dark:{accent:"#8FA2FF",soft:"rgba(143, 162, 255, 0.18)",ring:"rgba(143, 162, 255, 0.45)",fg:"#0f172a"},light:{accent:"#4F46E5",soft:"rgba(79, 70, 229, 0.14)",ring:"rgba(79, 70, 229, 0.42)",fg:"#ffffff"}},sakura:{dark:{accent:"#FF9EBB",soft:"rgba(255, 158, 187, 0.20)",ring:"rgba(255, 158, 187, 0.48)",fg:"#1f1020"},light:{accent:"#C81E68",soft:"rgba(200, 30, 104, 0.14)",ring:"rgba(200, 30, 104, 0.42)",fg:"#ffffff"}},cyber:{dark:{accent:"#5EEAD4",soft:"rgba(94, 234, 212, 0.18)",ring:"rgba(94, 234, 212, 0.45)",fg:"#06201e"},light:{accent:"#0F766E",soft:"rgba(15, 118, 110, 0.14)",ring:"rgba(15, 118, 110, 0.42)",fg:"#ffffff"}},moonlight:{dark:{accent:"#E8C987",soft:"rgba(232, 201, 135, 0.20)",ring:"rgba(232, 201, 135, 0.48)",fg:"#1e1608"},light:{accent:"#B45309",soft:"rgba(180, 83, 9, 0.14)",ring:"rgba(180, 83, 9, 0.42)",fg:"#ffffff"}}};function Dn(e,t=!1){let a=xo[e]||xo.default;return t?a.light:a.dark}function jn(e,t,a=!1){if(!e)return Dn(t,a);let n=Dn(t,a);return e.style.setProperty("--pet-accent",n.accent),e.style.setProperty("--pet-accent-soft",n.soft),e.style.setProperty("--pet-accent-ring",n.ring),e.style.setProperty("--pet-accent-fg",n.fg),n}function Re(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function kl(e){try{let t=[e,e?.parentElement,document.body,document.documentElement];for(let a of t){if(!a)continue;let n=getComputedStyle(a).backgroundColor,r=n&&n.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([0-9.]+))?\)/i);if(!r||(r[4]===void 0?1:Number(r[4]))<.2)continue;return .299*Number(r[1])+.587*Number(r[2])+.114*Number(r[3])>145}}catch{}return!1}function kt(e,t,a){return'<button type="button" class="gps-toggle" role="switch" aria-checked="'+(t?"true":"false")+'" aria-label="'+Re(a)+'" '+e+'="1"></button>'}function Xe(e){return e?'<span class="gps-help" title="'+Re(e)+'" aria-label="'+Re(e)+'">?</span>':""}function wo(e){if(!e)return"";let t=[];return typeof e.fivePct=="number"&&t.push("5h "+e.fivePct+"%"),typeof e.weekPct=="number"&&t.push("\u5468 "+e.weekPct+"%"),t.length?t.join(" \xB7 "):e.summaryText||""}var ko="gp_settings_collapsed_v1",Ml=[{id:"bark",label:"Bark",url:"https://api.day.app/<KEY>/"},{id:"ntfy",label:"ntfy",url:"https://ntfy.sh/<TOPIC>"},{id:"feishu",label:"\u98DE\u4E66",url:"https://open.feishu.cn/open-apis/bot/v2/hook/<TOKEN>"},{id:"dingtalk",label:"\u9489\u9489",url:"https://oapi.dingtalk.com/robot/send?access_token=<TOKEN>"},{id:"telegram",label:"Telegram",url:"https://api.telegram.org/bot<BOT_TOKEN>/sendMessage?chat_id=<CHAT_ID>"}];function Sl(e){let t=String(e||"").trim().toLowerCase();return t?t.includes("feishu.cn")||t.includes("larksuite.com")?"\u5DF2\u914D\u7F6E \xB7 \u98DE\u4E66":t.includes("dingtalk.com")?"\u5DF2\u914D\u7F6E \xB7 \u9489\u9489":t.includes("api.telegram.org")?"\u5DF2\u914D\u7F6E \xB7 Telegram":t.includes("api.day.app")||t.includes("/push")?"\u5DF2\u914D\u7F6E \xB7 Bark":t.includes("ntfy.")?"\u5DF2\u914D\u7F6E \xB7 ntfy":"\u5DF2\u914D\u7F6E \xB7 \u81EA\u5B9A\u4E49":"\u672A\u914D\u7F6E"}function Al(){try{let e=globalThis.localStorage?.getItem?.(ko);if(e==="0"||e==="false")return!1}catch{}return!0}function El(e){try{globalThis.localStorage?.setItem?.(ko,e?"1":"0")}catch{}}function Mo({getState:e,sendCmd:t,getQuotaThreshold:a,getQuotaInfo:n,reEvaluateQuota:r,getManualPose:i,setManualPose:o,resetPetPosition:p,onPersonaPreview:h=null,render:l}){let u="",c="appearance",d=Al(),y=!1,f=!1,g="",b=!1,v=!1,s=!1,m=!1,w="",x=null,M=new Map;function R($,z,q){let k=kl(z);return $.setAttribute("data-gps-theme",k?"light":"dark"),jn($,q,k),k}function H($,z="global"){w=z;let q=$.querySelector('[data-gps-saved="1"]');q&&q.classList.add("show"),x&&clearTimeout(x),x=setTimeout(()=>{w="";let k=document.getElementById(la)?.querySelector('[data-gps-saved="1"]');k&&k.classList.remove("show")},1200)}function le($,z,q){$&&$.addEventListener("click",k=>{if(k.stopPropagation(),$.dataset.armed==="1"){$.dataset.armed="";let Y=M.get($);Y&&clearTimeout(Y),M.delete($),$.textContent=z,q();return}$.dataset.armed="1",$.textContent="\u518D\u70B9\u786E\u8BA4";let X=setTimeout(()=>{$.dataset.armed="",$.textContent=z,M.delete($)},2600);M.set($,X)})}function D($,z){let q=z?.closest?.('[role="dialog"]')||$.closest?.('[role="dialog"]');if(q){let k=q.querySelector('button[aria-label*="Close" i], button[aria-label*="\u5173\u95ED"], button[title*="Close" i], button[title*="\u5173\u95ED"]');if(k&&!$.contains(k)){k.click();return}try{q.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",code:"Escape",bubbles:!0,cancelable:!0}))}catch{}}}function Z(){let $=po();if(!$)return!1;let{panel:z,mountParent:q}=$,k=document.getElementById(la);if(k&&!z.contains(k)){try{k.remove()}catch{}k=null}k||(k=document.createElement("div"),k.id=la,k.className="space-y-2",k.setAttribute("data-ag-no-i18n",""),k.setAttribute("data-ag-owned","1"),k.setAttribute("data-prism-ignore","1"),q.appendChild(k),u="");let X=e(),Y=X?.settings||{},O=Y.skin||"default",J=Y.headAccessory||"auto",U=R(k,z,O),B=document.activeElement;if(B&&k.contains(B)&&/^(INPUT|TEXTAREA|SELECT)$/i.test(B.tagName))return!0;let W=X?.energy||{},V=X?.memory||{},G=Array.isArray(V.facts)?V.facts:[],ee=X?.affinity||{},oe=Y.chatProvider||{},ge=Array.isArray(X?.tonePresets)&&X.tonePresets.length?X.tonePresets:[{id:"catgirl",label:"\u539F\u7248\u732B\u5A18"},{id:"roast_dev",label:"\u6BD2\u820C\u5F00\u53D1\u642D\u5B50"},{id:"gentle_senpai",label:"\u6E29\u67D4\u5B66\u59D0"},{id:"tsundere",label:"\u50B2\u5A07\u732B\u5A18"},{id:"genki",label:"\u5143\u6C14\u5C11\u5973"},{id:"concise",label:"\u7B80\u6D01\u52A9\u624B"}],N=Y.tonePreset||"catgirl",A=Y.customPrompt||"",L=Y.bubbleActivity||"normal",F=Y.soundEnabled!==!1,C=Y.crossSessionAlert!==!1,j=Y.bgPlanAlert||"approval_and_plan",ne=Y.alertSound!==!1,P=Number(Y.approvalRemindSec??120),ae=Y.ambientAiEnabled!==!1,re=Y.ambientCooldown||"normal",T=Number(Y.ambientDailyCap??80),_=Y.sceneAwareness!==!1,K=Y.subagentDialogue!==!1,ie=Y.awayWebhookUrl||"",ce=Y.webhookOnAutoCompact!==!1,me=Y.webhookOnQuotaAlert!==!1,xe=Sl(ie),we=Ml.map(I=>'<button type="button" class="gps-ghost-btn" data-gps-wh-tpl="'+Re(I.url)+'" title="\u586B\u5165 '+Re(I.label)+' \u6A21\u677F">'+Re(I.label)+"</button>").join(""),ye=X?.ambientStats||{},ze=Number(ye.todayCalls||0),ke=oe.protocol==="openai"?"openai":"gemini",te=a(),be=Y.tokenReport!==!1,Le=Y.compactNotify!==!1,Ae=Y.desktopAttach!==!1,je=Y.typingSync!==!1,Ie=Number(Y.pomodoroMin??45),Ge=Y.pixelProps===!0,et=!!Y.staticFocusMode,yt=n(),tt=Y.displayMode||"both",dt=Y.praiseMode!==!1,vt=Y.quotaAlert!==!1,ve=Number(X?.totalPendingCount||0),Fe=Array.isArray(X?.availableSkins)&&X.availableSkins.length?X.availableSkins:[{id:"default",name:"\u661F\u5149\u539F\u7248"},{id:"sakura",name:"\u6A31\u82B1\u7C89\u604B"},{id:"cyber",name:"\u8D5B\u535A\u51B0\u84DD"},{id:"moonlight",name:"\u6708\u5149\u94F6\u767D"}],ut=JSON.stringify({tab:c,col:d,pf:y,wf:f,mf:v,rf:s,df:m,whu:ie,whc:ce,whq:me,wht:g,whg:b,dm:tt,pm:dt,qa:vt,tr:be,cmp:Le,stf:et,lt:U,at:Ae,ts:je,pmo:Ie,sk:O,ha:J,skins:Fe.map(I=>I.id+":"+I.name),pp:Ge,qth:te,qt:wo(yt),dr:!!Y.desktopRunning,mp:i()||"",wm:W.workMinutes||0,tp:N,cp:A,ba:L,snd:F,pr:ke,bu:oe.baseUrl||"",md:oe.model||"",ak:!!oe.apiKeyConfigured,af:ee.label||"",fc:G.map(I=>I.id+":"+I.text),co:!!X?.chatOnline,cs:C,bp:j,as:ne,rs:P,am:ae,ac:re,ap:T,atd:ze,sc:_,sd:K,pc:ve});if(ut===u&&k.childElementCount>0)return!0;u=ut;let it=Fe.map(I=>{let ue=Dn(I.id,U).accent;return'<button type="button" class="gps-skin-pill '+(O===I.id?"active":"")+'" data-gps-skin="'+Re(I.id)+'" title="'+Re(I.description||I.name)+'"><span class="gps-skin-swatch" style="background:'+Re(ue)+'"></span><span>'+Re(I.name||I.id)+"</span></button>"}).join(""),ot=ge.map(I=>'<button type="button" class="gps-pill-btn '+(I.id===N?"active":"")+'" data-gps-tone-btn="'+Re(I.id)+'" title="'+Re(I.desc||I.label)+'">'+Re(I.label)+"</button>").join(""),st=G.length?G.map(I=>'<span class="gps-fact-chip">'+Re(I.text||I)+'<button type="button" class="gps-fact-del" data-gps-del-fact="'+Re(I.id||"")+'" title="\u5FD8\u6389\u8FD9\u6761\u8BB0\u5FC6">\xD7</button></span>').join(""):'<span class="gps-empty-note">\u6682\u65E0\u957F\u671F\u8BB0\u5FC6\uFF0C\u65E5\u5E38\u966A\u4F34\u4E2D\u4F1A\u81EA\u52A8\u8BB0\u5F55\u4E2A\u4EBA\u4E60\u60EF</span>',ft=tt==="both"?"\u53CC\u5F00":tt==="desktop"?"\u4EC5\u684C\u9762":"\u4EC5\u5185\u7F6E",pe=Y.desktopRunning?"\u684C\u9762\u5728\u7EBF":ft,Mt=Fe.find(I=>I.id===O)?.name||O,Xt=wo(yt),Ga=(ee.label||"Lv.1")+" \xB7 \u4E13\u6CE8 "+(W.workMinutes||0)+"m"+(Xt?" \xB7 "+Xt:""),$t=A.trim().length,ua=$t?"\u5DF2\u586B "+$t+" \u5B57":"\u70B9\u51FB\u8865\u5145\u79F0\u547C\u4E0E\u504F\u597D",yn=ze+"/"+(T===0?"\u221E":T),fa=oe.model||"gemini-flash-lite-latest",oa=(ke==="openai"?"OpenAI":"Gemini")+" \xB7 "+fa+(oe.apiKeyConfigured?" \xB7 \u5DF2\u914DKey":""),nr="\u5938\u5938 \xB7 Token \xB7 \u81EA\u52A8\u538B\u7F29 \xB7 "+(vt?"\u4F4E\u989D\u5EA6<"+te+"%":"\u9884\u8B66\u5173"),zt=Tr.map(I=>'<button type="button" class="gps-btn '+(J===I.id?"active":"")+'" data-gps-head-acc="'+Re(I.id)+'" title="'+Re(I.title)+'">'+Re(I.label)+"</button>").join(""),lt="";c==="appearance"?lt='<div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u89D2\u8272\u6362\u88C5\u76AE\u80A4</span>'+Xe("\u5207\u6362\u76AE\u80A4\u5B9E\u65F6\u540C\u6B65\u4E3B\u9898\u70B9\u7F00\u8272\uFF0C\u652F\u6301\u70ED\u63D2\u62D4 skins \u76EE\u5F55")+'</div><div class="gps-skin-row">'+it+'</div></div><div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u5934\u9876\u5C0F\u914D\u9970</span>'+Xe("\u76AE\u80A4\u81EA\u9002\u5E94\u77E2\u91CF\u5934\u9970\uFF0C\u81EA\u52A8\u6A21\u5F0F\u5728\u6DF1\u591C\u6216\u6253\u76F9\u65F6\u6234\u4E0A\u661F\u6708\u5C0F\u7761\u5E3D")+'</div><div class="gps-tone-wrap">'+zt+'</div></div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u663E\u793A\u6A21\u5F0F</span>'+Xe("\u9009\u62E9\u8F93\u5165\u6846\u8FB9\u6CBF\u5185\u7F6E\u3001Windows \u684C\u9762\u60AC\u6D6E\u5BA0\u6216\u53CC\u5F00")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(tt==="in_app"?"active":"")+'" data-gps-mode="in_app">\u4EC5\u5185\u7F6E</button><button type="button" class="gps-btn '+(tt==="desktop"?"active":"")+'" data-gps-mode="desktop">\u4EC5\u684C\u9762</button><button type="button" class="gps-btn '+(tt==="both"?"active":"")+'" data-gps-mode="both">\u53CC\u5F00</button></div></div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u8F93\u5165\u6846\u59FF\u6001</span>'+Xe("\u652F\u6301\u6309\u4F4F\u62D6\u62FD\u3001\u53F3\u952E\u5207\u6362\u8DB4\u7740\u4E0E\u53CC\u51FB\u6478\u5934")+'</div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(i()===""?"active":"")+'" data-gps-pose="stand">\u7AD9\u7ACB</button><button type="button" class="gps-btn '+(i()==="loaf"?"active":"")+'" data-gps-pose="loaf">\u6258\u816E\u8DB4\u7740</button></div><button type="button" class="gps-ghost-btn" data-gps-reset="1" title="\u5C06\u8F93\u5165\u6846\u8FB9\u6CBF\u5C0F\u5BA0\u6062\u590D\u5230\u9ED8\u8BA4\u4F4D\u7F6E">\u5F52\u4F4D</button></div></div><div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u5FEB\u6377\u6302\u4EF6\u4E0E\u8054\u52A8</span>'+Xe("\u63A7\u5236\u684C\u9762\u78C1\u5438\u8D34\u5408\u3001\u6572\u7801\u8282\u594F\u8DDF\u968F\u4E0E\u50CF\u7D20\u5C0F\u6302\u4EF6")+'</div><div class="gps-grid-3"><div class="gps-cap-toggle" title="\u684C\u9762\u5BA0\u81EA\u52A8\u8D34\u5408\u6D3B\u8DC3\u7A97\u53E3\u4E0A\u6CBF"><span>\u684C\u9762\u78C1\u5438</span>'+kt("data-gps-attach-toggle",Ae,"\u684C\u9762\u78C1\u5438")+'</div><div class="gps-cap-toggle" title="\u968F\u952E\u76D8\u8F93\u5165\u8282\u594F\u8F7B\u5FEB\u5F8B\u52A8"><span>\u6572\u7801\u540C\u6B65</span>'+kt("data-gps-typing-toggle",je,"\u6572\u7801\u540C\u6B65")+'</div><div class="gps-cap-toggle" title="\u5728\u8F93\u5165\u6846\u4E0A\u6CBF\u663E\u793A\u50CF\u7D20\u5C0F\u732B\u3001\u5C0F\u602A\u4E0E\u76C6\u683D"><span>\u50CF\u7D20\u6302\u4EF6</span>'+kt("data-gps-props-toggle",Ge,"\u50CF\u7D20\u5C0F\u4F19\u4F34\u6302\u4EF6")+"</div></div></div>":c==="ai"?lt='<div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u4F34\u968F\u5F0F\u771F AI</span>'+Xe("\u70B9\u51FB\u684C\u5BA0\u3001\u62A5\u9519\u8FDE\u51FB\u6216\u957F\u4EFB\u52A1\u6536\u5DE5\u65F6\u4E3B\u52A8\u81EA\u7136\u642D\u8BDD\uFF0C\u9644\u4E00\u952E\u63A5\u832C\u80F6\u56CA")+"</div>"+kt("data-gps-amb-toggle",ae,"\u4F34\u968F\u5F0F\u771F AI")+'</div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u6C14\u6CE1\u6D3B\u8DC3\u5EA6</span>'+Xe("\u63A7\u5236\u65E5\u5E38\u96F6\u6D88\u8017\u672C\u5730\u5192\u6CE1\u95F2\u804A\u9891\u7387")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(L==="quiet"?"active":"")+'" data-gps-activity="quiet">\u5B89\u9759</button><button type="button" class="gps-btn '+(L==="normal"?"active":"")+'" data-gps-activity="normal">\u9002\u4E2D</button><button type="button" class="gps-btn '+(L==="lively"?"active":"")+'" data-gps-activity="lively">\u6D3B\u6CFC</button></div></div><div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u4EBA\u8BBE\u8BED\u6C14\u9884\u8BBE</span>'+Xe("\u5207\u6362\u5BF9\u8BDD\u4E0E\u4F34\u968F\u65C1\u767D\u7684\u53E3\u543B\u98CE\u683C")+'</div><div class="gps-tone-wrap">'+ot+'</div></div><div class="gps-row"><div class="gps-dual"><div class="gps-dual-cell"><div class="gps-label-row"><span class="gps-label">\u4E3B\u52A8\u51B7\u5374</span>'+Xe("\u4E3B\u52A8\u642D\u8BDD\u6700\u5C0F\u89E6\u53D1\u95F4\u9694")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(re==="quiet"?"active":"")+'" data-gps-ambcd="quiet">6m</button><button type="button" class="gps-btn '+(re==="normal"?"active":"")+'" data-gps-ambcd="normal">3m</button><button type="button" class="gps-btn '+(re==="lively"?"active":"")+'" data-gps-ambcd="lively">1.5m</button></div></div><div class="gps-dual-cell"><div class="gps-label-row"><span class="gps-label">\u6BCF\u65E5\u4E0A\u9650</span>'+Xe("\u6BCF\u65E5\u4E3B\u52A8 AI \u8C03\u7528\u4E0A\u9650\uFF0C0 \u4E3A\u4E0D\u9650\u6B21")+'</div><div class="gps-inline"><input type="number" class="gps-num" min="0" max="500" value="'+T+'" data-gps-ambcap-input="1" title="\u6BCF\u65E5\u4E3B\u52A8 AI \u8C03\u7528\u4E0A\u9650 (0=\u4E0D\u9650)" /><span class="gps-unit">\u6B21/\u5929</span></div></div></div></div><div class="gps-row"><details class="gps-fold" data-gps-prompt-fold="1"'+(y?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u81EA\u5B9A\u4E49\u4EBA\u8BBE\u8865\u5145</span>'+Xe("\u8FFD\u52A0\u79F0\u547C\u6216\u504F\u597D\uFF08\u6700\u591A 600 \u5B57\uFF0C\u81EA\u52A8\u53BB AI \u5BA2\u670D\u8154\uFF09")+'</span><span class="gps-fold-meta">'+Re(ua)+'</span></summary><div class="gps-fold-body"><textarea class="gps-textarea" data-gps-prompt="1" placeholder="\u4F8B\u5982\uFF1A\u53EB\u6211\u963F\u54F2\uFF0C\u6211\u662F\u5168\u6808\u5DE5\u7A0B\u5E08\uFF0C\u559C\u6B22\u7B80\u77ED\u5410\u69FD\u98CE\u683C...">'+Re(A)+'</textarea><div class="gps-inline" style="justify-content:flex-end"><button type="button" class="gps-ghost-btn is-primary" data-gps-save-prompt="1">\u4FDD\u5B58\u4EBA\u8BBE</button></div></div></details></div>':c==="remind"?lt='<div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u8DE8\u5BF9\u8BDD\u5F85\u786E\u8BA4\u63D0\u9192</span>'+Xe("\u540E\u53F0\u7A97\u53E3\u6216\u6807\u7B7E\u9875\u5361\u5728 Allow/Reject \u65F6\u5728\u684C\u5BA0\u9876\u90E8\u5806\u53E0\u5361\u7247\u63D0\u793A")+"</div>"+kt("data-gps-cross-toggle",C,"\u8DE8\u5BF9\u8BDD\u5F85\u786E\u8BA4\u63D0\u9192")+'</div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u63D0\u9192\u7B56\u7565</span>'+Xe("\u63A7\u5236\u5BA1\u6279\u4E4B\u5916\u662F\u5426\u540C\u65F6\u63D0\u9192\u65B9\u6848\u5F85\u62CD\u677F\u4E0E\u540E\u53F0\u8F6E\u6B21\u5B8C\u7ED3")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(j==="approval_only"?"active":"")+'" data-gps-bgplan="approval_only">\u4EC5\u5BA1\u6279</button><button type="button" class="gps-btn '+(j==="approval_and_plan"?"active":"")+'" data-gps-bgplan="approval_and_plan">\u5BA1\u6279+\u65B9\u6848</button><button type="button" class="gps-btn '+(j==="all"?"active":"")+'" data-gps-bgplan="all">\u5168\u5F00</button></div></div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u4E8C\u6B21\u8F7B\u50AC\u95F4\u9694</span>'+Xe("\u957F\u65F6\u95F4\u672A\u5BA1\u6279\u65F6\u518D\u6B21\u8F7B\u63D0\u793A\u7684\u95F4\u9694")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(P===0?"active":"")+'" data-gps-remind="0">\u4E0D\u91CD\u50AC</button><button type="button" class="gps-btn '+(P===60?"active":"")+'" data-gps-remind="60">60s</button><button type="button" class="gps-btn '+(P===120?"active":"")+'" data-gps-remind="120">120s</button><button type="button" class="gps-btn '+(P===300?"active":"")+'" data-gps-remind="300">300s</button></div></div><div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u58F0\u97F3\u4E0E\u9632\u6253\u6270</span>'+Xe("\u9759\u9ED8\u9632\u6253\u6270\u4E0E\u8F7B\u63D0\u793A\u97F3\u6548\u603B\u63A7")+'</div><div class="gps-grid-2x2"><div class="gps-cap-toggle" title="\u4E00\u952E\u6682\u505C\u968F\u673A\u5C0F\u52A8\u4F5C\u5192\u6CE1\u4E0E\u81EA\u4E3B\u6563\u6B65\u5DE1\u903B\uFF0C\u4EC5\u4FDD\u7559\u771F\u5B9E AI \u4E0E\u5BA1\u6279\u63D0\u9192"><span>\u4E13\u6CE8\u9759\u6001\u6A21\u5F0F</span>'+kt("data-gps-static-toggle",et,"\u4E13\u6CE8\u9759\u6001\u6A21\u5F0F")+'</div><div class="gps-cap-toggle" title="\u5168\u5C4F\u6E38\u620F\u9ED1\u540D\u5355\u81EA\u52A8\u9690\u8EAB\u4F11\u7720\uFF1B\u9000\u51FA\u6E38\u620F/AFK \u56DE\u5F52\u81EA\u7136\u642D\u8BDD\uFF0C\u4E0D\u4F20 URL \u9690\u79C1"><span>\u5168\u5C4F\u6E38\u620F\u9759\u9ED8</span>'+kt("data-gps-scene-toggle",_,"\u5168\u5C4F\u6E38\u620F\u9759\u9ED8")+'</div><div class="gps-cap-toggle" title="\u6478\u5934\u547C\u565C\u3001\u5F39\u6027\u843D\u70B9\u3001\u56DE\u590D\u5B8C\u6210\u7B49\u96F6\u7D20\u6750\u8F7B\u63D0\u793A\u97F3"><span>Web Audio \u8F7B\u97F3\u6548</span>'+kt("data-gps-sound-toggle",F,"Web Audio \u8F7B\u97F3\u6548")+'</div><div class="gps-cap-toggle" title="\u540E\u53F0\u5BA1\u6279\u5361\u7247\u6D6E\u51FA\u6216\u4E8C\u6B21\u8F7B\u50AC\u65F6\u64AD\u653E\u8F7B\u63D0\u793A\u97F3"><span>\u5F85\u786E\u8BA4\u5361\u7247\u63D0\u9192\u97F3</span>'+kt("data-gps-alertsound-toggle",ne,"\u5F85\u786E\u8BA4\u5361\u7247\u63D0\u9192\u97F3")+'</div></div></div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u4E45\u5750\u559D\u6C34\u756A\u8304\u949F</span>'+Xe("\u8FDE\u7EED\u4E13\u6CE8\u8FBE\u8BBE\u5B9A\u65F6\u957F\u540E\u7AEF\u51FA\u5976\u8336\u63D0\u9192\u4F11\u606F")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(Ie===0?"active":"")+'" data-gps-pomo="0">\u5173\u95ED</button><button type="button" class="gps-btn '+(Ie===30?"active":"")+'" data-gps-pomo="30">30m</button><button type="button" class="gps-btn '+(Ie===45?"active":"")+'" data-gps-pomo="45">45m</button><button type="button" class="gps-btn '+(Ie===60?"active":"")+'" data-gps-pomo="60">60m</button></div></div><div class="gps-row"><details class="gps-fold" data-gps-webhook-fold="1"'+(f?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u8FDC\u7A0B\u901A\u77E5 Webhook</span>'+Xe("\u652F\u6301 Bark / ntfy / \u98DE\u4E66 / \u9489\u9489 / Telegram / \u901A\u7528 JSON\uFF1B\u81EA\u52A8\u8D70\u7CFB\u7EDF\u4EE3\u7406")+'</span><span class="gps-fold-meta">'+Re(xe)+'</span></summary><div class="gps-fold-body"><div class="gps-inline"><input class="gps-input" style="flex:1;min-width:160px" data-gps-webhook-url="1" placeholder="https://api.day.app/<KEY>/ \u6216\u673A\u5668\u4EBA Webhook URL" value="'+Re(ie)+'" /><button type="button" class="gps-ghost-btn is-primary" data-gps-save-webhook="1">\u4FDD\u5B58</button><button type="button" class="gps-ghost-btn" data-gps-test-webhook="1"'+(b?" disabled":"")+">"+(b?"\u53D1\u9001\u4E2D\u2026":"\u6D4B\u8BD5\u63A8\u9001")+'</button></div><div class="gps-inline" style="flex-wrap:wrap;gap:4px">'+we+'</div><div class="gps-subrow"><span class="gps-label">\u89E6\u53D1\u4E8B\u4EF6</span><div class="gps-toggle-pair"><span class="gps-toggle-item"><span>\u81EA\u52A8\u538B\u7F29</span>'+kt("data-gps-wh-compact-toggle",ce,"\u81EA\u52A8\u538B\u7F29\u63A8\u9001")+'</span><span class="gps-toggle-item"><span>\u4F4E\u989D\u5EA6</span>'+kt("data-gps-wh-quota-toggle",me,"\u4F4E\u989D\u5EA6\u9884\u8B66\u63A8\u9001")+'</span></div></div><div class="gps-empty-note" data-gps-webhook-status="1"'+(g?"":' style="display:none"')+">"+Re(g)+"</div></div></details></div>":lt='<div class="gps-row"><details class="gps-fold" data-gps-model-fold="1"'+(v?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u6A21\u578B\u4E0E API Key \u914D\u7F6E</span>'+Xe("\u652F\u6301 Gemini \u5B98\u65B9\u6D41\u5F0F\u63A5\u53E3\uFF08\u81EA\u52A8\u8D70\u7CFB\u7EDF\u4EE3\u7406\uFF09\u6216 OpenAI / \u672C\u5730 Ollama")+'</span><span class="gps-fold-meta">'+Re(oa)+'</span></summary><div class="gps-fold-body"><div class="gps-inline" style="justify-content:space-between"><span class="gps-label-row"><span class="gps-label">\u63A5\u53E3\u534F\u8BAE</span>'+Xe("\u5B98\u65B9 Gemini \u81EA\u52A8\u8D70\u4EE3\u7406\uFF1BOpenAI \u53EF\u63A5\u672C\u5730 Ollama")+'</span><div class="gps-seg"><button type="button" class="gps-btn '+(ke==="gemini"?"active":"")+'" data-gps-proto="gemini">Gemini</button><button type="button" class="gps-btn '+(ke==="openai"?"active":"")+'" data-gps-proto="openai">OpenAI / Ollama</button></div></div><div class="gps-inline"><input class="gps-input" style="flex:1;min-width:130px" data-gps-baseurl="1" placeholder="'+(ke==="openai"?"Base URL (\u5982 http://127.0.0.1:11434/v1)":"\u5B98\u65B9\u9ED8\u8BA4\u7559\u7A7A")+'" value="'+Re(oe.baseUrl||"")+'" /><input class="gps-input" style="width:140px" data-gps-model="1" placeholder="Model \u540D\u79F0" value="'+Re(oe.model||"gemini-flash-lite-latest")+'" /></div><div class="gps-inline"><input class="gps-input" type="password" style="flex:1;min-width:140px" data-gps-apikey="1" placeholder="'+(oe.apiKeyConfigured?"\u5DF2\u914D\u7F6E Key (\u7559\u7A7A\u4FDD\u7559)":"API Key / \u7559\u7A7A\u7528\u73AF\u5883\u53D8\u91CF")+'" value="" /><button type="button" class="gps-ghost-btn is-primary" data-gps-save-provider="1">\u5E94\u7528</button><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-key="1">\u6E05 Key</button></div></div></details></div><div class="gps-row"><details class="gps-fold" data-gps-report-fold="1"'+(s?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u72B6\u6001\u64AD\u62A5\u4E0E\u989D\u5EA6\u9884\u8B66</span>'+Xe("\u7BA1\u7406\u5B50\u4EE3\u7406\u5938\u5938\u53CC\u7C27\u3001Token \u6D88\u8017\u6C47\u62A5\u3001\u81EA\u52A8\u538B\u7F29\u64AD\u62A5\u4E0E\u4F4E\u989D\u5EA6\u9608\u503C")+'</span><span class="gps-fold-meta">'+Re(nr)+'</span></summary><div class="gps-fold-body"><div class="gps-subrow"><div class="gps-label-row"><span class="gps-label">\u5B50\u4EE3\u7406\u5938\u5938\u4E0E\u53CC\u7C27</span>'+Xe("\u5B50\u4EE3\u7406\u5B8C\u6210\u4EA4\u63A5\u65F6\u6478\u5934\u5938\u5956\u5E76\u5728\u5C0F\u5206\u8EAB\u5934\u9876\u6F14\u51FA\u77ED\u5BF9\u767D")+'</div><div class="gps-toggle-pair"><span class="gps-toggle-item"><span>\u5938\u5938</span>'+kt("data-gps-praise-toggle",dt,"\u5B50\u4EE3\u7406\u5938\u5938")+'</span><span class="gps-toggle-item"><span>\u53CC\u7C27</span>'+kt("data-gps-subdlg-toggle",K,"\u591A\u5206\u8EAB\u53CC\u7C27")+'</span></div></div><div class="gps-subrow"><div class="gps-label-row"><span class="gps-label">\u8FD0\u884C\u6C47\u62A5 Token</span>'+Xe("\u6BCF\u8F6E\u6267\u884C\u7ED3\u675F\u65F6\u5C55\u793A\u65B0\u8F93\u5165/\u8F93\u51FA/\u7F13\u5B58\u547D\u4E2D\u6D88\u8017\u7EDF\u8BA1")+"</div>"+kt("data-gps-tok-toggle",be,"\u6C47\u62A5 Token")+'</div><div class="gps-subrow"><div class="gps-label-row"><span class="gps-label">\u81EA\u52A8\u538B\u7F29\u684C\u5BA0\u64AD\u62A5</span>'+Xe("\u68C0\u6D4B\u5230\u4E0A\u4E0B\u6587\u81EA\u52A8\u538B\u7F29\u65F6\u5C55\u793A\u8F7B\u91CF\u63D0\u793A\u4E0E\u7626\u8EAB\u52A8\u4F5C")+"</div>"+kt("data-gps-compact-toggle",Le,"\u81EA\u52A8\u538B\u7F29\u684C\u5BA0\u64AD\u62A5")+'</div><div class="gps-subrow"><div class="gps-label-row"><span class="gps-label">\u4F4E\u989D\u5EA6\u9884\u8B66</span>'+Xe("\u6A21\u578B 5h \u6216\u5468\u989D\u5EA6\u4F4E\u4E8E\u8BBE\u5B9A\u6BD4\u4F8B\u65F6\u53D1\u51FA\u63D0\u9192")+'</div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(vt&&te===5?"active":"")+'" data-gps-qth="5">5%</button><button type="button" class="gps-btn '+(vt&&te===10?"active":"")+'" data-gps-qth="10">10%</button><button type="button" class="gps-btn '+(vt&&te===20?"active":"")+'" data-gps-qth="20">20%</button><button type="button" class="gps-btn '+(vt&&te===30?"active":"")+'" data-gps-qth="30">30%</button></div><input type="number" class="gps-num" min="1" max="50" value="'+te+'" title="\u81EA\u5B9A\u4E49\u9608\u503C (1-50%)" data-gps-qinput="1" />'+kt("data-gps-quota-toggle",vt,"\u4F4E\u989D\u5EA6\u9884\u8B66")+'</div></div></div></details></div><div class="gps-row"><details class="gps-fold" data-gps-data-fold="1"'+(m?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u8BB0\u5FC6\u4E0E\u4F1A\u8BDD\u6570\u636E</span>'+Xe("\u5168\u90E8\u6570\u636E\u4EC5\u5B58\u4E8E\u672C\u673A\uFF1B\u70B9\u51FB\u6807\u7B7E\u53EF\u5355\u6761\u9057\u5FD8\uFF0C\u6E05\u7A7A\u6309\u94AE\u9700\u4E8C\u6B21\u786E\u8BA4")+'</span><span class="gps-fold-meta">'+G.length+'/30 \u6761\u8BB0\u5FC6</span></summary><div class="gps-fold-body"><div class="gps-inline" style="justify-content:space-between"><span class="gps-empty-note">\u70B9\u51FB\u6807\u7B7E\u53EF\u5355\u6761\u9057\u5FD8\uFF0C\u6E05\u7A7A\u9700\u4E8C\u6B21\u70B9\u51FB</span><div class="gps-inline"><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-mem="1">\u6E05\u7A7A\u8BB0\u5FC6</button><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-conv="1">\u6E05\u7A7A\u4F1A\u8BDD</button></div></div><div class="gps-facts">'+st+"</div></div></details></div>";let at=d?"\u5C55\u5F00 Gemini \u5A18\u684C\u5BA0\u8BBE\u7F6E":"\u6536\u8D77 Gemini \u5A18\u684C\u5BA0\u8BBE\u7F6E";k.innerHTML='<div class="gps-shell'+(d?" is-collapsed":"")+'"><div class="gps-topbar" data-gps-topbar="1" aria-expanded="'+(d?"false":"true")+'"><div class="gps-top-left"><span class="gps-dot"></span><span class="gps-brand-title">Gemini \u5A18\u684C\u5BA0</span><span class="gps-status-pill is-accent">'+Re(pe)+'</span><span class="gps-skin-tag">'+Re(Mt)+'</span><span class="gps-saved '+(w?"show":"")+'" data-gps-saved="1">\u5DF2\u4FDD\u5B58</span></div><div class="gps-top-right"><span class="gps-meta">'+Re(Ga)+'</span><button type="button" class="gps-chevron-btn" data-gps-collapse-toggle="1" title="'+at+'" aria-label="'+at+'" aria-expanded="'+(d?"false":"true")+'"><svg class="gps-chevron" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span class="gps-top-sep" aria-hidden="true"></span><button type="button" class="gps-close" data-gps-close="1" title="\u5173\u95ED\u8BBE\u7F6E" aria-label="\u5173\u95ED\u8BBE\u7F6E">\xD7</button></div></div><div class="gps-drawer"><div class="gps-drawer-inner"><div class="gps-tabs" role="tablist"><button type="button" role="tab" class="gps-tab '+(c==="appearance"?"active":"")+'" aria-selected="'+(c==="appearance"?"true":"false")+'" data-gps-tab="appearance"><span>\u5916\u89C2</span></button><button type="button" role="tab" class="gps-tab '+(c==="ai"?"active":"")+'" aria-selected="'+(c==="ai"?"true":"false")+'" data-gps-tab="ai"><span>\u4EBA\u8BBE</span><span class="gps-tab-badge">'+Re(yn)+'</span></button><button type="button" role="tab" class="gps-tab '+(c==="remind"?"active":"")+'" aria-selected="'+(c==="remind"?"true":"false")+'" data-gps-tab="remind"><span>\u63D0\u9192</span>'+(ve>0?'<span class="gps-tab-badge">'+ve+"</span>":"")+'</button><button type="button" role="tab" class="gps-tab '+(c==="advanced"?"active":"")+'" aria-selected="'+(c==="advanced"?"true":"false")+'" data-gps-tab="advanced"><span>\u9AD8\u7EA7</span><span class="gps-tab-badge">'+G.length+'/30</span></button></div><div class="gps-body" data-gps-tabpanel="'+Re(c)+'">'+lt+"</div></div></div></div>";let pt=I=>{d=!!I,El(d);let ue=document.getElementById(la),Me=ue?.querySelector?.(".gps-shell"),Ve=ue?.querySelector?.("[data-gps-collapse-toggle]"),_t=ue?.querySelector?.("[data-gps-topbar]");if(Me&&Me.classList){Me.classList.toggle("is-collapsed",d);let Wt=d?"\u5C55\u5F00 Gemini \u5A18\u684C\u5BA0\u8BBE\u7F6E":"\u6536\u8D77 Gemini \u5A18\u684C\u5BA0\u8BBE\u7F6E";Ve&&(Ve.setAttribute("aria-expanded",d?"false":"true"),Ve.setAttribute("title",Wt),Ve.setAttribute("aria-label",Wt)),_t&&_t.setAttribute("aria-expanded",d?"false":"true");try{let Wa=JSON.parse(u||"{}");Wa.col=d,u=JSON.stringify(Wa)}catch{}return}Z()},Oe=(I,ue,Me=!1)=>{X?.settings&&Object.assign(X.settings,ue),t({type:"settings",patch:ue}),H(k,I),Z(),Me&&l(!0)};k.querySelector("[data-gps-topbar]")?.addEventListener("click",I=>{I.target?.closest?.("[data-gps-close], [data-gps-collapse-toggle]")||(I.stopPropagation(),pt(!d))}),k.querySelector("[data-gps-collapse-toggle]")?.addEventListener("click",I=>{I.stopPropagation(),pt(!d)}),k.querySelector("[data-gps-close]")?.addEventListener("click",I=>{I.stopPropagation(),D(k,z)}),k.querySelectorAll("[data-gps-tab]").forEach(I=>{I.addEventListener("click",ue=>{ue.stopPropagation();let Me=I.getAttribute("data-gps-tab")||"appearance";Me!==c&&(c=Me,Z())})}),k.querySelectorAll("[data-gps-skin]").forEach(I=>{I.addEventListener("click",ue=>{ue.stopPropagation();let Me=I.getAttribute("data-gps-skin")||"default";R(k,z,Me),Oe("appearance",{skin:Me},!0)})}),k.querySelectorAll("[data-gps-head-acc]").forEach(I=>{I.addEventListener("click",ue=>{ue.stopPropagation();let Me=I.getAttribute("data-gps-head-acc")||"auto";Oe("appearance",{headAccessory:Me},!0)})}),k.querySelectorAll("[data-gps-mode]").forEach(I=>{I.addEventListener("click",ue=>{ue.stopPropagation();let Me=I.getAttribute("data-gps-mode");Oe("appearance",{displayMode:Me},!0)})}),k.querySelectorAll("[data-gps-pose]").forEach(I=>{I.addEventListener("click",ue=>{ue.stopPropagation();let Me=I.getAttribute("data-gps-pose");o(Me==="loaf"?"loaf":""),H(k,"appearance"),Z(),l(!0)})}),k.querySelector("[data-gps-reset]")?.addEventListener("click",I=>{I.stopPropagation(),p(),H(k,"appearance"),Z(),l(!0)}),k.querySelector("[data-gps-props-toggle]")?.addEventListener("click",I=>{I.stopPropagation(),Oe("appearance",{pixelProps:!Ge},!0)}),k.querySelector("[data-gps-attach-toggle]")?.addEventListener("click",I=>{I.stopPropagation(),Oe("appearance",{desktopAttach:!Ae})}),k.querySelector("[data-gps-typing-toggle]")?.addEventListener("click",I=>{I.stopPropagation(),Oe("appearance",{typingSync:!je},!0)}),k.querySelector("[data-gps-amb-toggle]")?.addEventListener("click",I=>{I.stopPropagation(),Oe("ai",{ambientAiEnabled:!ae})}),k.querySelectorAll("[data-gps-activity]").forEach(I=>{I.addEventListener("click",ue=>{ue.stopPropagation(),Oe("ai",{bubbleActivity:I.getAttribute("data-gps-activity")||"normal"})})}),k.querySelectorAll("[data-gps-tone-btn]").forEach(I=>{I.addEventListener("click",ue=>{ue.stopPropagation();let Me=I.getAttribute("data-gps-tone-btn")||"catgirl";Oe("ai",{tonePreset:Me}),typeof h=="function"&&h(Me)})}),k.querySelectorAll("[data-gps-ambcd]").forEach(I=>{I.addEventListener("click",ue=>{ue.stopPropagation(),Oe("ai",{ambientCooldown:I.getAttribute("data-gps-ambcd")||"normal"})})});let Ma=k.querySelector("[data-gps-ambcap-input]");Ma&&Ma.addEventListener("change",I=>{I.stopPropagation();let ue=Math.max(0,Math.min(500,Math.round(Number(Ma.value)||0)));Oe("ai",{ambientDailyCap:ue})});let ct=k.querySelector("[data-gps-prompt-fold]");ct&&ct.addEventListener("toggle",()=>{y=ct.open}),k.querySelector("[data-gps-save-prompt]")?.addEventListener("click",I=>{I.stopPropagation();let ue=k.querySelector("[data-gps-prompt]")?.value||"";Oe("ai",{customPrompt:ue.trim()})}),k.querySelector("[data-gps-cross-toggle]")?.addEventListener("click",I=>{I.stopPropagation(),Oe("remind",{crossSessionAlert:!C})}),k.querySelectorAll("[data-gps-bgplan]").forEach(I=>{I.addEventListener("click",ue=>{ue.stopPropagation(),Oe("remind",{bgPlanAlert:I.getAttribute("data-gps-bgplan")||"approval_and_plan"})})}),k.querySelectorAll("[data-gps-remind]").forEach(I=>{I.addEventListener("click",ue=>{ue.stopPropagation(),Oe("remind",{approvalRemindSec:Number(I.getAttribute("data-gps-remind")||120)})})}),k.querySelector("[data-gps-static-toggle]")?.addEventListener("click",I=>{I.stopPropagation(),Oe("remind",{staticFocusMode:!et},!0)}),k.querySelector("[data-gps-scene-toggle]")?.addEventListener("click",I=>{I.stopPropagation(),Oe("remind",{sceneAwareness:!_})}),k.querySelector("[data-gps-sound-toggle]")?.addEventListener("click",I=>{I.stopPropagation(),Oe("remind",{soundEnabled:!F})}),k.querySelector("[data-gps-alertsound-toggle]")?.addEventListener("click",I=>{I.stopPropagation(),Oe("remind",{alertSound:!ne})}),k.querySelectorAll("[data-gps-pomo]").forEach(I=>{I.addEventListener("click",ue=>{ue.stopPropagation(),Oe("remind",{pomodoroMin:Number(I.getAttribute("data-gps-pomo")||45)})})});let Gt=k.querySelector("[data-gps-webhook-fold]");Gt&&Gt.addEventListener("toggle",()=>{f=Gt.open}),k.querySelectorAll("[data-gps-wh-tpl]").forEach(I=>{I.addEventListener("click",ue=>{ue.stopPropagation(),f=!0;let Me=I.getAttribute("data-gps-wh-tpl")||"",Ve=k.querySelector("[data-gps-webhook-url]");Ve&&(Ve.value=Me,Ve.focus())})}),k.querySelector("[data-gps-save-webhook]")?.addEventListener("click",I=>{I.stopPropagation(),f=!0;let ue=(k.querySelector("[data-gps-webhook-url]")?.value||"").trim();if(ue&&!/^https?:\/\//i.test(ue)){g="URL \u9700\u4EE5 http:// \u6216 https:// \u5F00\u5934";let Me=k.querySelector("[data-gps-webhook-status]");Me&&(Me.style.display="",Me.textContent=g);return}g=ue?"\u5DF2\u4FDD\u5B58 Webhook \u5730\u5740":"\u5DF2\u6E05\u9664 Webhook \u5730\u5740",Oe("remind",{awayWebhookUrl:ue})}),k.querySelector("[data-gps-test-webhook]")?.addEventListener("click",I=>{I.stopPropagation(),f=!0;let ue=(k.querySelector("[data-gps-webhook-url]")?.value||"").trim();if(!ue||!/^https?:\/\//i.test(ue)){g="\u8BF7\u5148\u586B\u5199\u6709\u6548\u7684 http(s):// Webhook URL";let _t=k.querySelector("[data-gps-webhook-status]");_t&&(_t.style.display="",_t.textContent=g);return}b=!0,g="\u6B63\u5728\u53D1\u9001\u6D4B\u8BD5\u63A8\u9001...",t({type:"webhookTest",url:ue});let Me=k.querySelector("[data-gps-webhook-status]");Me&&(Me.style.display="",Me.textContent=g);let Ve=k.querySelector("[data-gps-test-webhook]");Ve&&(Ve.disabled=!0,Ve.textContent="\u53D1\u9001\u4E2D\u2026")}),k.querySelector("[data-gps-wh-compact-toggle]")?.addEventListener("click",I=>{I.stopPropagation(),f=!0,Oe("remind",{webhookOnAutoCompact:!ce})}),k.querySelector("[data-gps-wh-quota-toggle]")?.addEventListener("click",I=>{I.stopPropagation(),f=!0,Oe("remind",{webhookOnQuotaAlert:!me})});let qt=k.querySelector("[data-gps-model-fold]");qt&&qt.addEventListener("toggle",()=>{v=qt.open}),k.querySelectorAll("[data-gps-proto]").forEach(I=>{I.addEventListener("click",ue=>{ue.stopPropagation(),v=!0;let Me=I.getAttribute("data-gps-proto")==="openai"?"openai":"gemini";X?.settings?.chatProvider&&(X.settings.chatProvider.protocol=Me),t({type:"settings",patch:{chatProvider:{protocol:Me}}}),H(k,"advanced"),Z()})}),k.querySelector("[data-gps-save-provider]")?.addEventListener("click",I=>{I.stopPropagation(),v=!0;let ue=k.querySelector("[data-gps-baseurl]")?.value||"",Me=k.querySelector("[data-gps-model]")?.value||"",Ve=k.querySelector("[data-gps-apikey]")?.value||"",_t={protocol:ke,baseUrl:ue,model:Me};Ve.trim()&&(_t.apiKey=Ve.trim()),t({type:"settings",patch:{chatProvider:_t}});let Wt=k.querySelector("[data-gps-apikey]");Wt&&(Wt.value=""),H(k,"advanced")}),le(k.querySelector("[data-gps-clear-key]"),"\u6E05 Key",()=>{v=!0,t({type:"settings",patch:{chatProvider:{clearApiKey:!0}}}),H(k,"advanced")});let ha=k.querySelector("[data-gps-report-fold]");ha&&ha.addEventListener("toggle",()=>{s=ha.open}),k.querySelector("[data-gps-praise-toggle]")?.addEventListener("click",I=>{I.stopPropagation(),Oe("advanced",{praiseMode:!dt})}),k.querySelector("[data-gps-subdlg-toggle]")?.addEventListener("click",I=>{I.stopPropagation(),Oe("advanced",{subagentDialogue:!K})}),k.querySelector("[data-gps-tok-toggle]")?.addEventListener("click",I=>{I.stopPropagation(),Oe("advanced",{tokenReport:!be},!0)}),k.querySelector("[data-gps-compact-toggle]")?.addEventListener("click",I=>{I.stopPropagation(),Oe("advanced",{compactNotify:!Le})});let sa=I=>{let ue=Math.max(1,Math.min(50,Math.round(Number(I)||5)));Oe("advanced",{quotaAlert:!0,quotaThreshold:ue}),r()};k.querySelectorAll("[data-gps-qth]").forEach(I=>{I.addEventListener("click",ue=>{ue.stopPropagation(),sa(I.getAttribute("data-gps-qth"))})});let Ct=k.querySelector("[data-gps-qinput]");Ct&&Ct.addEventListener("change",I=>{I.stopPropagation(),sa(Ct.value)}),k.querySelector("[data-gps-quota-toggle]")?.addEventListener("click",I=>{I.stopPropagation(),Oe("advanced",{quotaAlert:!vt})});let Ye=k.querySelector("[data-gps-data-fold]");return Ye&&Ye.addEventListener("toggle",()=>{m=Ye.open}),k.querySelectorAll("[data-gps-del-fact]").forEach(I=>{I.addEventListener("click",ue=>{ue.stopPropagation();let Me=I.getAttribute("data-gps-del-fact");Me&&(t({type:"deleteFact",id:Me}),H(k,"advanced"))})}),le(k.querySelector("[data-gps-clear-mem]"),"\u6E05\u7A7A\u8BB0\u5FC6",()=>{m=!0,t({type:"clearMemory"}),H(k,"advanced")}),le(k.querySelector("[data-gps-clear-conv]"),"\u6E05\u7A7A\u4F1A\u8BDD",()=>{m=!0,t({type:"clearConversations"}),H(k,"advanced")}),!0}function E($){if(!$||$.type!=="webhookTestResult")return!1;b=!1;let z=$.provider?String($.provider):"webhook";g=$.ok?`\u6D4B\u8BD5\u6210\u529F (${z}${$.status?` \xB7 HTTP ${$.status}`:""})`:`\u6D4B\u8BD5\u5931\u8D25 (${z}): ${$.error||"\u672A\u77E5\u9519\u8BEF"}`;let q=document.getElementById(la);if(q){let k=q.querySelector("[data-gps-webhook-status]");k&&(k.style.display="",k.textContent=g);let X=q.querySelector("[data-gps-test-webhook]");X&&(X.disabled=!1,X.textContent="\u6D4B\u8BD5\u63A8\u9001")}return!0}return{ensureSettingsMounted:Z,handleEvent:E}}var Ht=Object.freeze({DETACHED:"DETACHED",MOUNTING:"MOUNTING",MOUNTED:"MOUNTED",DEGRADED:"DEGRADED",RECOVERING:"RECOVERING"});function So({findAnchor:e,isConnected:t,mountToAnchor:a,debounceMs:n=120,baseBackoffMs:r=300,maxBackoffMs:i=8e3,degradeThreshold:o=5,nowMs:p=()=>Date.now(),onStateChange:h=()=>{}}={}){let l=Ht.DETACHED,u=0,c=0,d=0,y="init",f=!1,g=!1,b=null,v=null;function s(D,Z){if(Z&&(y=String(Z)),l!==D){l=D;try{h(w())}catch{}}}function m(){b&&(clearTimeout(b),b=null),v&&(clearTimeout(v),v=null)}function w(){return{state:l,failCount:u,remountCount:c,nextRetryAt:d,lastReason:y}}function x(D){g||v||(v=setTimeout(()=>{v=null,g||M("backoff_retry")},Math.max(20,D)))}function M(D="probe"){if(g)return!1;let Z=p();if(l===Ht.MOUNTED){if(typeof t=="function"?!!t():!0)return!0;s(Ht.RECOVERING,D||"detached_from_dom")}else if(l===Ht.DEGRADED){if(D!=="dom_mutation"&&D!=="manual")return!1;s(Ht.RECOVERING,D)}else if(l===Ht.DETACHED){if(d>Z&&D==="probe")return!1;s(Ht.MOUNTING,D)}let E=typeof e=="function"?e():null;if(E&&typeof a=="function"&&a(E))return f&&l===Ht.RECOVERING&&(c+=1),f=!0,u=0,d=0,v&&(clearTimeout(v),v=null),s(Ht.MOUNTED,D||"mounted"),!0;if(u+=1,u>=o)return d=0,v&&(clearTimeout(v),v=null),s(Ht.DEGRADED,D||"anchor_missing_degraded"),!1;let $=Math.min(i,r*Math.pow(2,Math.max(0,u-1)));return d=Z+$,s(Ht.DETACHED,D||"anchor_missing"),x($),!1}function R(D="dom_mutation"){g||b||(b=setTimeout(()=>{b=null,g||M(D)},Math.max(10,n)))}function H(){g||(m(),u=0,d=0,f=!1,s(Ht.DETACHED,"reset"))}function le(){g=!0,m()}return{probe:M,scheduleProbe:R,reset:H,destroy:le,getSnapshot:w}}function Ao({autoHideMs:e=7e3,storageKey:t="gp_seen_celebrate_turn_id",storage:a=null,nowFn:n=()=>Date.now(),onChange:r=null}={}){let i=new Set;try{let x=a?.getItem?.(t);x&&i.add(String(x))}catch{}let o="",p="",h=e,l=0,u=!1,c=!1,d=!1,y=null;function f(){y&&(clearTimeout(y),y=null)}function g(x){if(x){i.add(x);try{a?.setItem?.(t,x)}catch{}}}function b(x){f();let M=Math.max(0,Number(x)||0);if(M===0){d=!0,l=0,typeof r=="function"&&r();return}l=n()+M,y=setTimeout(()=>{if(y=null,u){h=0;return}d=!0,h=0,l=0,typeof r=="function"&&r()},M)}function v(x={},M={}){let R=n(),H=x?.status||"",le=String(x?.turnId||"").trim(),D=String(x?.reactionText||"").trim();if(H!=="celebrating"||!le||!D)return o&&H!=="celebrating"&&(f(),o="",p="",c=!1,d=!1,h=e,l=0),{visible:!1,text:"",turnId:""};if(o===le&&!c&&!d&&!u&&l>0&&R>=l&&(d=!0,h=0,l=0,f()),le!==o){if(i.has(le))return{visible:!1,text:"",turnId:le,deduped:!0};g(le),o=le,p=D,c=!1,d=!1,h=e,typeof M.hovered=="boolean"&&(u=M.hovered),u?(f(),l=0):b(e)}else D!==p&&!c&&!d&&(p=D);let Z=!!(o&&p&&!c&&!d);return{visible:Z,text:Z?p:"",turnId:o,dismissed:c,expired:d}}function s(x){let M=!!x;if(M===u||(u=M,!o||c||d))return;let R=n();u?(l>0&&(h=Math.max(250,l-R)),f(),l=0):b(Math.max(250,h))}function m(){return o?(c=!0,d=!0,h=0,l=0,f(),g(o),typeof r=="function"&&r(),!0):!1}function w(){f()}return{sync:v,setHover:s,dismiss:m,dispose:w,isActive:()=>!!(o&&p&&!c&&!d),getState:()=>({activeTurnId:o,activeText:p,hovered:u,dismissed:c,expired:d,remainingMs:h})}}var sn=450,qn=2600;function Eo(){return{firstSeenAt:new Map,armedUntil:new Map}}function To(e,t=Date.now(),a){if(!a||!a.firstSeenAt)return;let n=new Set;for(let r of e||[])!r||!r.id||(n.add(r.id),a.firstSeenAt.has(r.id)||a.firstSeenAt.set(r.id,t));for(let r of Array.from(a.firstSeenAt.keys()))n.has(r)||(a.firstSeenAt.delete(r),a.armedUntil?.delete(r))}function Lo({confId:e,decision:t,riskLevel:a="low",nowMs:n=Date.now(),state:r}={}){if(String(t||"").toLowerCase()==="reject")return{allowed:!0,reason:"ok"};if(!e||!r)return{allowed:!0,reason:"ok"};let o=r.firstSeenAt?.get(e);if(typeof o=="number"){let p=n-o;if(p>=0&&p<sn)return{allowed:!1,reason:"cooling",remainingMs:sn-p}}if(a==="high"){let p=r.armedUntil?.get(e)||0;return n>p?(r.armedUntil?.set(e,n+qn),{allowed:!1,reason:"needs_arm",remainingMs:qn}):(r.armedUntil?.delete(e),{allowed:!0,reason:"ok",ackHighRisk:!0})}return{allowed:!0,reason:"ok"}}function Tl(e){return e==="plan_review"?'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="2.5" width="10" height="11" rx="1.5"/><path d="M5.5 6h5M5.5 8.8h5M5.5 11.4h3"/></svg>':e==="turn_done"?'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg>':'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5L14 13H2L8 2.5z"/><path d="M8 6.5v3M8 11.3h.01"/></svg>'}function Co({surface:e="desktop",items:t=[],maxVisible:a=4,guardState:n=null,nowMs:r=Date.now()}={}){let i=Array.isArray(t)?t:[];if(!i.length)return"";let o=i.slice(0,Math.max(1,a)),p=Math.max(0,i.length-o.length),h=e==="desktop",l=o.map(c=>{let d=c.kind==="plan_review"?"plan":c.kind==="turn_done"?"done":"",y=Tl(c.kind),f=c.kind==="plan_review"?`${y}\u7B49\u62CD\u677F`:c.kind==="turn_done"?`${y}\u5DF2\u5B8C\u6210`:`${y}\u5F85\u5BA1\u6279`,g=Pe(c.id),b=c.riskLevel||"low",v=b==="high",s=n?.firstSeenAt?.get(c.id),m=typeof s=="number"&&r-s>=0&&r-s<sn,w=v&&(n?.armedUntil?.get(c.id)||0)>=r,x=(m?" is-cooling":"")+(w?" is-armed":""),M=w?"\u518D\u70B9\u786E\u8BA4":"\u5141\u8BB8",R=w?"\u518D\u70B9\u786E\u8BA4":"\u540C\u610F\u7EE7\u7EED",H="";if(h){c.kind==="approval"&&c.canQuickAction?H='<div class="conf-actions"><button class="conf-act allow'+x+'" data-conf-act="allow" data-conf-id="'+g+'">'+M+'</button><button class="conf-act reject" data-conf-act="reject" data-conf-id="'+g+'">\u62D2\u7EDD</button></div>':c.kind==="plan_review"&&(H='<div class="conf-actions">'+(c.canQuickAction?'<button class="conf-act allow'+x+'" data-conf-act="allow" data-conf-id="'+g+'">'+R+'</button><button class="conf-act" data-conf-focus="1" data-conf-id="'+g+'">\u53BB\u67E5\u770B</button>':'<button class="conf-act allow" data-conf-focus="1" data-conf-id="'+g+'">\u53BB\u62CD\u677F</button>')+'<button class="conf-act" data-conf-dis="'+g+'">\u5DF2\u5904\u7406</button></div>');let D=v?'<span class="conf-kind risk">\u9AD8\u5371</span>':"";return'<div class="conf-card'+(v?" conf-risk-high":"")+'" data-conf-id="'+g+'" data-risk="'+Pe(b)+'" data-conf-wt="'+Pe(c.windowTitle||"")+'" data-conf-pn="'+Pe(c.projectName||"")+'"><div class="conf-head"><span class="conf-proj"><span class="conf-dot" style="background:'+Pe(c.projectColor||"#a1a1aa")+'"></span>'+Pe((c.projectName||"Antigravity")+" \xB7 "+(c.sessionTitle||""))+'</span><span class="conf-right">'+D+'<span class="conf-kind '+d+'">'+f+'</span><span class="conf-time">'+(c.elapsedSec||0)+'s</span><button class="conf-dismiss" title="\u5FFD\u7565" data-conf-dis="'+g+'">\xD7</button></span></div><div class="conf-sum">'+Pe(c.summary||"")+"</div>"+H+"</div>"}c.kind==="approval"&&c.canQuickAction?H='<div class="gp-card-acts"><button type="button" class="gp-card-act allow'+x+'" data-gpc-act="allow" data-gpc-id="'+g+'">'+M+'</button><button type="button" class="gp-card-act reject" data-gpc-act="reject" data-gpc-id="'+g+'">\u62D2\u7EDD</button></div>':c.kind==="plan_review"&&(H=c.canQuickAction?'<div class="gp-card-acts"><button type="button" class="gp-card-act allow'+x+'" data-gpc-act="allow" data-gpc-id="'+g+'">'+R+'</button><button type="button" class="gp-card-act" data-gpc-focus="'+g+'">\u53BB\u67E5\u770B</button><button type="button" class="gp-card-act" data-gpc-del="'+g+'">\u5DF2\u5904\u7406</button></div>':'<div class="gp-card-acts"><button type="button" class="gp-card-act" data-gpc-focus="'+g+'">\u53BB\u62CD\u677F</button><button type="button" class="gp-card-act" data-gpc-del="'+g+'">\u5DF2\u5904\u7406</button></div>');let le=v?'<span class="gp-card-kind risk">\u9AD8\u5371</span>':"";return'<div class="gp-card'+(v?" gp-risk-high":"")+'" data-gpc-card="'+g+'" data-risk="'+Pe(b)+'"><div class="gp-card-head"><span class="gp-card-proj"><span class="gp-card-dot" style="background:'+Pe(c.projectColor||"#a1a1aa")+'"></span>'+Pe((c.projectName||"Antigravity")+" \xB7 "+(c.sessionTitle||""))+'</span><span class="gp-card-meta">'+le+'<span class="gp-card-kind '+d+'">'+f+"</span><span>"+(c.elapsedSec||0)+'s</span><button type="button" class="gp-card-del" data-gpc-del="'+g+'" title="\u5FFD\u7565">\xD7</button></span></div><div class="gp-card-sum">'+Pe(c.summary||"")+"</div>"+H+"</div>"}).join("");if(h){let c=p>0?'<div class="conf-overflow"><span>+'+p+' \u6761\u5F85\u786E\u8BA4</span><button class="conf-dismiss" id="btnDismissAllConf" title="\u5FFD\u7565\u5168\u90E8">\u5FFD\u7565\u5168\u90E8</button></div>':"";return'<div class="approval-stack" id="approvalStack">'+l+c+"</div>"}let u=p>0?'<div class="gp-stack-more"><span>+'+p+' \u6761\u5F85\u786E\u8BA4</span><button type="button" class="gp-card-del" data-gpc-clear="1" title="\u5FFD\u7565\u5168\u90E8">\u5FFD\u7565\u5168\u90E8</button></div>':"";return l+u}function _a(e,t){let a=[0];for(let o=1;o<e.length;o++)a.push(a.at(-1)+Math.hypot(e[o][0]-e[o-1][0],e[o][1]-e[o-1][1]));let n=Math.max(0,Math.min(1,t))*a.at(-1),r=1;for(;r<e.length-1&&a[r]<n;)r++;let i=(n-a[r-1])/Math.max(1e-9,a[r]-a[r-1]);return e[r-1].map((o,p)=>o+(e[r][p]-o)*i)}var Gr=e=>e.slice(1).reduce((t,a,n)=>t+Math.hypot(a[0]-e[n][0],a[1]-e[n][1]),0);function Ll(e,t){let a=0,n=Gr(e),r=[];for(let o=1;o<e.length;o++){let p=e[o-1],h=e[o],l=h[0]-p[0],u=h[1]-p[1],c=Math.hypot(l,u);for(let d=1;d<t.length;d++){let y=t[d-1],f=t[d],g=f[0]-y[0],b=f[1]-y[1],v=l*b-u*g;if(Math.abs(v)<1e-9)continue;let s=((y[0]-p[0])*b-(y[1]-p[1])*g)/v,m=((y[0]-p[0])*u-(y[1]-p[1])*l)/v;s>=-1e-8&&s<=1+1e-8&&m>=-1e-8&&m<=1+1e-8&&r.push((a+s*c)/n)}a+=c}let i=r.filter((o,p)=>r.findIndex(h=>Math.abs(o-h)<1e-7)===p);if(i.length!==1)throw new RangeError("Each tier must cross every column exactly once");return i[0]}function Go(e){let t=!!(e.seams?.length||e.tiers?.length),a=e.seams?.length||(e.columns??8),n=e.seams?.length?e.seams:Array.from({length:a},(u,c)=>[_a(e.waist,c/(a-1)),_a(e.hem,c/(a-1))]);if(t&&n.some(u=>Gr(u)<1))throw new RangeError("Columns must have nonzero source length");let r=n.map(u=>[0,...e.tiers?.length?e.tiers.map(c=>Ll(u,c)):[.5],1]);for(let u of r)if(u.some((c,d)=>d>0&&c-u[d-1]<.001))throw new RangeError("Tier intersections must be ordered from waist to hem, with nonzero links");let i=r[0].length-1,o=t?Math.max(2,Math.ceil(((e.rows??5)-1)/i)):0,p=t?i*o+1:e.rows??5,h=new Float64Array(p*a*2),l=[];for(let u=0;u<a;u++){l[u]=[];for(let c=0;c<p;c++){let d=t?Math.min(i-1,Math.floor(c/o)):0,y=t?(c-d*o)/o:c/(p-1),f=t?r[u][d]+(r[u][d+1]-r[u][d])*y:y;l[u].push(f),h.set(_a(n[u],f),(c*a+u)*2)}}if(t)for(let u=0;u<p-1;u++)for(let c=0;c<a-1;c++){let d=(u*a+c)*2,y=d+2,f=d+a*2,g=f+2,b=(v,s,m)=>(h[s]-h[v])*(h[m+1]-h[v+1])-(h[s+1]-h[v+1])*(h[m]-h[v]);if(b(d,y,g)<=1e-6||b(d,g,f)<=1e-6)throw new RangeError("Columns must be ordered left to right without crossing")}return{custom:t,cols:a,rows:p,rest:h,seams:n,joints:r,fractions:l,lengths:n.map(Gr),top:n.map(u=>u[0])}}var De=(e,t,a)=>{(typeof e!="number"||!Number.isFinite(e))&&a.push(`${t}: expected a finite number`)},bt=(e,t,a)=>{De(e,t,a),typeof e=="number"&&e<=0&&a.push(`${t}: must be positive`)},ga=(e,t,a)=>{De(e,t,a),typeof e=="number"&&e<0&&a.push(`${t}: must be nonnegative`)},Cl=(e,t,a)=>{ga(e,t,a),typeof e=="number"&&(!Number.isInteger(e)||e>8)&&a.push(`${t}: expected an integer from 0 to 8`)},Yt=(e,t,a)=>{bt(e,t,a),typeof e=="number"&&!Number.isInteger(e)&&a.push(`${t}: expected an integer`)},ln=(e,t,a)=>{De(e,t,a),typeof e=="number"&&!Number.isInteger(e)&&a.push(`${t}: expected an integer`)},Hn=(e,t,a)=>{(typeof e!="string"||!e.trim())&&a.push(`${t}: expected a non-empty string`)},Bt=(e,t=0,a=1/0)=>(n,r,i)=>{if(!Array.isArray(n)){i.push(`${r}: expected an array`);return}(n.length<t||n.length>a)&&i.push(`${r}: expected ${t}..${a} items`),n.forEach((o,p)=>e(o,`${r}[${p}]`,i))},We=Bt(De,2,2),Lt=(e,t,a)=>{We(e,t,a),Array.isArray(e)&&e.length===2&&e[0]>=e[1]&&a.push(`${t}: start must be less than end`)},qe=(e,t=[])=>(a,n,r)=>{if(!a||typeof a!="object"||Array.isArray(a)){r.push(`${n}: expected an object`);return}let i=a;for(let[o,p]of Object.entries(e))i[o]===void 0&&t.includes(o)||p(i[o],`${n}.${o}`,r)},un={cx:De,cy:De,rx:bt,ry:bt},ra=qe(un),ja=Bt(We,3),pa=Bt(We,2),qa=(e,t,a)=>{De(e,t,a),typeof e=="number"&&(e<0||e>1)&&a.push(`${t}: must be between 0 and 1`)},_l=e=>qe({version:(t,a,n)=>{t!==1&&n.push(`${a}: only version 1 is supported`)},image:qe({width:Yt,height:Yt}),head:qe({...un,shiftX:De,shiftY:De,pivotX:De,pivotY:De,maxRoll:De,weightBand:Lt,turnBand:Lt,weightOutline:ja,weightFeather:bt},["weightOutline","weightFeather"]),body:qe({pivotX:De,pivotY:De,maxRoll:De,breathBand:Lt,rollBand:Lt,chest:ra,shoulders:Bt(ra),hip:qe({shift:De,band:Lt})},["hip"]),face:qe({nose:ra,mouth:ra,eyeA:ra,eyeB:ra,earL:ra,earR:ra,brow:qe({...un,band:Lt}),jaw:qe({...un,band:Lt})}),buns:qe({bunL:ra,bunR:ra},["bunL","bunR"]),eyes:Bt(qe({opening:ja,roi:ja,x0:De,x1:De,top:Bt(De,24,24),bot:Bt(De,24,24)},e?["x0","x1","top","bot"]:[]),2,2),mouth:qe({cx:De,cy:De,angle:De,halfLen:bt,bow:De,area:qe({...un,angle:De})}),cheeks:Bt(We,2,2),strands:Bt(qe({name:Hn,nodes:pa,sigma:bt,k:bt,max:bt})),accessories:Bt(qe({name:Hn,pivot:We,tip:We,split:qa,box:Bt(ln,4,4),color:qe({redness:qa,minRed:De})})),hand:qe({outline:ja,jaw:pa,jawRange:Lt,background:ja,elbow:We,wrist:We,knuckle:We,contact:We,forearmShare:qa,armBand:Lt,wristBand:Lt,handBand:Lt,fingerXBand:Lt,fingerYBand:Lt,pinBand:Lt}),cloth:Bt(qe({name:Hn,outline:ja,waist:pa,hem:pa,columns:Yt,rows:Yt,stiffness:bt,damping:bt,max:bt,tierGain:bt,highModeDamping:bt,responseGain:bt,swing:bt,follow:qa,cohesion:Cl,wind:ga,behind:(t,a,n)=>{typeof t!="boolean"&&n.push(`${a}: expected a boolean`)},parent:Hn,scale:bt,seams:Bt(pa,0,64),tiers:Bt(pa,0,8)},["tierGain","highModeDamping","seams","tiers","responseGain","columns","rows","stiffness","damping","max","swing","follow","cohesion","wind","behind","parent","scale"])),legs:qe({spine:qa,bob:ga,twist:ga,pelvis:We,shift:ga,tilt:ga,bend:ga,band:Lt,split:pa,left:qe({hip:We,knee:We,ankle:We}),right:qe({hip:We,knee:We,ankle:We})},["spine","bob","twist"]),arms:qe({swing:ga,bend:ga,inward:qa,left:qe({shoulder:We,elbow:We,wrist:We,split:pa}),right:qe({shoulder:We,elbow:We,wrist:We,split:pa})},["swing","bend","inward"]),mesh:qe({baseCell:Yt,fine:qe({x0:ln,x1:ln,y0:ln,y1:ln,cell:Yt}),handCell:Yt,tasselCell:Yt,eyeBallCell:Yt,eyeCell:Yt,spriteCell:Yt,clothCell:Yt},["clothCell"]),view:qe({padTop:De,padSide:De,gazeCenter:We,irisTravel:bt},["gazeCenter","irisTravel"])},["buns","strands","accessories","hand","cloth","legs","arms"]);function Wo(e,t={}){let a=[];if(_l(t.draft??!1)(e,"rig",a),a.length)return a;let n=e;n.eyes.forEach((i,o)=>{let p=["x0","x1","top","bot"];if(!(t.draft&&p.every(h=>i[h]===void 0))){if(p.some(h=>i[h]===void 0)){a.push(`rig.eyes[${o}]: supply all x0/x1/top/bot fields or omit all in a draft`);return}i.x0>=i.x1&&a.push(`rig.eyes[${o}].x1: must exceed x0`),i.top.some((h,l)=>h>i.bot[l])&&a.push(`rig.eyes[${o}].top: must not exceed bottom curve`)}}),(n.mesh.fine.x0>=n.mesh.fine.x1||n.mesh.fine.y0>=n.mesh.fine.y1)&&a.push("rig.mesh.fine: rectangle must have positive area"),(n.view.padTop<=-1||n.view.padTop>=1||n.view.padSide<=-.5)&&a.push("rig.view: margins must leave a positive viewport");for(let[i,o]of(n.strands??[]).entries())o.nodes.some((p,h)=>h>0&&p[0]===o.nodes[h-1][0]&&p[1]===o.nodes[h-1][1])&&a.push(`rig.strands[${i}].nodes: consecutive nodes must differ`);for(let[i,o]of(n.accessories??[]).entries())(o.box[0]<0||o.box[1]<0||o.box[2]>n.image.width||o.box[3]>n.image.height)&&a.push(`rig.accessories[${i}].box: rectangle must stay inside the image`),(o.split<=0||o.split>=1)&&a.push(`rig.accessories[${i}].split: must be strictly between 0 and 1`),o.pivot.every((p,h)=>p===o.tip[h])&&a.push(`rig.accessories[${i}].tip: must differ from pivot`),(o.box[0]>=o.box[2]||o.box[1]>=o.box[3])&&a.push(`rig.accessories[${i}].box: rectangle must have positive area`);let r=new Set;if(n.legs){(n.legs.twist??0)>15&&a.push("rig.legs.twist: must be between 0 and 15 degrees");let i=n.legs;for(let o of["left","right"]){let p=i[o];i.band[0]<p.hip[1]&&p.hip[1]<p.knee[1]&&p.knee[1]<p.ankle[1]||a.push(`rig.legs.${o}: require band start < hip y < knee y < ankle y`)}i.split.some((o,p)=>p>0&&o[1]<=i.split[p-1][1])&&a.push("rig.legs.split: y coordinates must increase")}if(n.arms){(n.arms.swing??4)>10&&a.push("rig.arms.swing: must be between 0 and 10 degrees"),(n.arms.bend??6)>12&&a.push("rig.arms.bend: must be between 0 and 12 degrees");for(let i of["left","right"]){let o=n.arms[i],p=`rig.arms.${i}`;o.shoulder[1]<o.elbow[1]&&o.elbow[1]<o.wrist[1]||a.push(`${p}: require shoulder y < elbow y < wrist y`);for(let[h,l]of Object.entries({shoulder:[o.shoulder],elbow:[o.elbow],wrist:[o.wrist],split:o.split}))l.some(([u,c])=>u<0||c<0||u>=n.image.width||c>=n.image.height)&&a.push(`${p}.${h}: points must stay inside the image`);if(o.split.some((h,l)=>l>0&&h[1]<=o.split[l-1][1]))a.push(`${p}.split: y coordinates must increase`);else{let h=l=>{let u=0;for(;u<o.split.length-2&&l>o.split[u+1][1];)u++;let c=o.split[u],d=o.split[u+1],y=Math.max(0,Math.min(1,(l-c[1])/(d[1]-c[1])));return c[0]+(d[0]-c[0])*y};[o.elbow,o.wrist].some(([l,u])=>i==="left"?h(u)<=l:h(u)>=l)&&a.push(`${p}.split: must lie on the body side of elbow and wrist`)}}}for(let[i,o]of(n.cloth??[]).entries()){if((!/^[A-Za-z0-9_-]+$/.test(o.name)||r.has(o.name))&&a.push(`rig.cloth[${i}].name: must be a unique layer-safe name`),o.parent!==void 0&&!r.has(o.parent)&&a.push(`rig.cloth[${i}].parent: must name an earlier cloth entry`),((o.columns??2)<2||(o.rows??2)<2)&&a.push(`rig.cloth[${i}]: columns and rows must be at least 2`),o.seams?.length===1&&a.push(`rig.cloth[${i}].seams: at least two columns required`),o.seams?.length||o.tiers?.length){o.seams?.some(p=>p.some((h,l)=>l>0&&h[1]<=p[l-1][1]))&&a.push(`rig.cloth[${i}].seams: y must increase from waist to hem`);try{Go(o)}catch(p){a.push(`rig.cloth[${i}]: ${p instanceof Error?p.message:String(p)}`)}}r.add(o.name)}return a}function Qr(e){let t=Wo(e);if(t.length)throw new Error(`Invalid rig:
${t.join(`
`)}`);return structuredClone(e)}var Pl=(e,t,a)=>{let n=Math.min(1,Math.max(0,(a-e)/(t-e)));return n*n*(3-2*n)},Fl=16;function Vo(e){let t=e?.weightOutline;if(!Array.isArray(t)||t.length<3)return null;let a=Number.isFinite(e.weightFeather)&&e.weightFeather>0?e.weightFeather:Fl;function n(r,i){let o=!1,p=1/0;for(let h=0,l=t.length-1;h<t.length;l=h++){let[u,c]=t[l],[d,y]=t[h];c>i!=y>i&&r<u+(i-c)*(d-u)/(y-c)&&(o=!o);let f=d-u,g=y-c,b=Math.min(1,Math.max(0,((r-u)*f+(i-c)*g)/(f*f+g*g||1)));p=Math.min(p,Math.hypot(r-u-f*b,i-c-g*b))}return o?0:p}return(r,i)=>1-Pl(0,a,n(r,i))}var Ha=(e,t,a)=>Math.max(t,Math.min(a,e)),Kt=(e,t,a)=>{let n=Ha((a-e)/(t-e),0,1);return n*n*(3-2*n)},Vn=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),Yn=(e,t,a)=>{let n=e[0]-t[0],r=e[1]-t[1],i=Math.cos(a),o=Math.sin(a);return[t[0]+n*i-r*o,t[1]+n*o+r*i]};function _o(e,t,a,n){let r=Vn(e,t),i=Vn(a,n),o=(t[0]-e[0])/r,p=(t[1]-e[1])/r,h=(n[0]-a[0])/i,l=(n[1]-a[1])/i,u=i/r,c=[h*u*o+l*p,h*u*p-l*o,l*u*o-h*p,l*u*p+h*o];return[...c,a[0]-c[0]*e[0]-c[1]*e[1],a[1]-c[2]*e[0]-c[3]*e[1]]}var Po=(e,t)=>[t[0]*e[0]+t[1]*e[1]+t[4],t[2]*e[0]+t[3]*e[1]+t[5]],Or=Object.freeze({spine:.7,bob:2,twist:0});function Ol(e,t,a=null){if(!e)return null;let n=[e.left,e.right].map((z,q)=>{let k=Vn(z.hip,z.knee),X=Vn(z.knee,z.ankle),Y=Math.min(k,X)*.05,O=Math.hypot(k,Y),J=Math.hypot(X,Y),U=z.ankle[0]-z.hip[0],B=z.ankle[1]-z.hip[1],W=U*(z.knee[1]-z.hip[1])-B*(z.knee[0]-z.hip[0]);return{...z,u:O,v:J,depth:Y,lateral:W/Math.hypot(U,B),side:Math.sign(W)||(q?1:-1)}}),r=Vo(a),i=(e.twist??0)>0,o=(e.twist??0)*Math.PI/180,p=Math.max(1,...n.map(z=>Math.abs(z.hip[0]-e.pelvis[0])*1.35)),h=Math.max(t.chest.rx,...t.shoulders.map(z=>Math.abs(z.cx-t.chest.cx)+z.rx)),l=[0,0],u=[0,0],c=0,d=(z,q,k,X)=>{let Y=z-q,O=Math.max(0,1-(Y/k)**2);return Y*(Math.cos(X)-1)+k*.75*O*O*Math.sin(X)},y=[0,0,0],f=[0,0,0],g=0,b=0,v=0,s=0,m;function w(z,q){let k=Ha(z.weightShift??0,-1,1),X=Math.min(Math.max(q,0),.05),Y=u[0],O=i?o*Ha(.4*k+(X?.6*Math.tanh((k-v)/X):0),-1,1):0;if(!X)i&&(l.fill(O),u.fill(0),c=0),y.fill(k),f.fill(0),g=0,b=0;else{let J=(e.bob??Or.bob)*Math.min(1,Math.abs(k-v)/X/1.5),U=Math.ceil(X*240),B=X/U;for(let W=0;W<U;W++){for(let V=0;V<3;V++){let G=V?y[V-1]:k;f[V]+=(576*(G-y[V])-2*.9*24*f[V])*B,y[V]+=f[V]*B}if(i)for(let V=0;V<2;V++){let G=V?l[0]:O;u[V]+=(196*(G-l[V])-2*.95*14*u[V])*B,l[V]+=u[V]*B}b+=(576*(J-g)-2*.9*24*b)*B,g+=b*B}}i&&X&&(c=(u[0]-Y)/X),v=k,s++}let x=Math.min(...n.map(z=>z.ankle[1])),M,R,H;function le(z){let q=Ha(z.weightShift??0,-1,1),k=Ha(z.bodyAngleX??0,-10,10);if(q===M&&k===R&&s===m)return H;M=q,R=k,m=s;let X=-e.tilt*q,Y=e.shift*q+k/10*(t.hip?.shift??e.shift),O=i?s?l[0]:o*.4*q:0,J=i?-(1-(e.spine??Or.spine))*(s?l[1]:O):0,U=N=>{let A=Yn(N,e.pelvis,X);return i&&(A[0]+=d(N[0],e.pelvis[0],p,O)),A[0]+=Y,A},B=n.map(N=>U(N.hip)),W=n.map((N,A)=>N.lateral+N.side*e.bend*Math.max(0,A?-q:q)**2),V=q*q+(k/10)**2,G=e.bend**2/Math.min(...n.map(N=>N.u+N.v))*V,ee=N=>(N+Math.hypot(N,G))/2,oe=g+e.bend**2/Math.min(...n.map(N=>N.u+N.v))*q*q;for(let N=0;N<n.length;N++){let A=n[N],L=B[N],F=L[0]-A.ankle[0],C=Math.sqrt(Math.max(0,A.u*A.u-W[N]**2))+Math.sqrt(Math.max(0,A.v*A.v-W[N]**2)),j=A.ankle[1]-Math.sqrt(Math.max(0,C*C-F*F))-L[1];oe+=ee(j-oe)}let ge=n.map((N,A)=>{let L=[B[A][0],B[A][1]+oe],F=N.ankle;if(!q&&!k&&!g&&!O)return{hip:N.hip,knee:N.knee,ankle:F,hip3:[...N.hip,0],knee3:[...N.knee,N.depth],ankle3:[...F,0],upper:[1,0,0,1,0,0],lower:[1,0,0,1,0,0]};let C=F[0]-L[0],j=F[1]-L[1],ne=Math.hypot(C,j),P=(N.u*N.u-N.v*N.v+ne*ne)/(2*ne),ae=Math.sqrt(Math.max(0,N.u*N.u-P*P)),re=[L[0]+C/ne*P-j/ne*W[A],L[1]+j/ne*P+C/ne*W[A]],T=Math.sqrt(Math.max(0,ae*ae-W[A]**2));return{hip:L,knee:re,ankle:F,hip3:[...L,0],knee3:[...re,T],ankle3:[...F,0],upper:_o(N.hip,N.knee,L,re),lower:_o(N.knee,N.ankle,re,F)}});return H={ws:q,bx:k,angle:X,shift:Y,drop:oe,bones:ge,...i&&{twist:{pelvis:O,shoulder:J,head:0,acceleration:c}},trunk:{spine:y[0],chest:y[1],head:y[2],bob:g}},H}function D(z){let q=e.split,k=0;for(;k<q.length-2&&z>q[k+1][1];)k++;let X=q[k],Y=q[k+1],O=Ha((z-X[1])/(Y[1]-X[1]),0,1);return X[0]+(Y[0]-X[0])*O}function Z(z,q){let k=q>=e.split[0][1]?+(z>=D(q)):Kt(D(q)-4,D(q)+4,z),X=n.map(Y=>({leg:Kt(e.band[0],Y.hip[1],q),shin:Kt(Y.knee[1]-45,Y.knee[1]+45,q),pin:1-Kt(Y.ankle[1]-55,Y.ankle[1],q)}));return r?{right:k,perBone:X,headSide:r(z,q)}:{right:k,perBone:X}}function E(z,q,k,X,Y){let O=le(Y);if(!O.ws&&!O.bx&&!O.trunk.chest&&!O.trunk.head&&!g&&!O.twist?.pelvis&&!O.twist?.shoulder)return;let J=[e.pelvis[0]+O.shift,e.pelvis[1]+O.drop],U=1-Kt(Math.min(t.chest.cy,e.pelvis[1]-1),e.pelvis[1],k),B=1-Kt(...e.band,k),W=e.spine??Or.spine,V=e.tilt*(1-W)*O.trunk.chest,G=e.shift*(1.12*O.trunk.chest-O.ws)+Math.sin(V)*Math.max(0,e.pelvis[1]-t.chest.cy),ee=L=>{let F=Yn(L,e.pelvis,O.angle);F[0]+=O.shift,F[1]+=O.drop;let C=Yn(F,J,(V-O.angle)*B);return C[0]+=G*U,C},oe=ee(z),ge=X.headSide??1;if(a){let L=(1-Kt(...a.weightBand,k))*ge,F=ee([a.pivotX,a.pivotY]),C=-e.tilt*(1-W)*O.trunk.head*L,j=Yn(oe,F,C);oe[0]=j[0]+e.shift*1.12*(O.trunk.head-O.trunk.chest)*L,oe[1]=j[1]}if(i){let L=t.chest.cy+Math.max(40,(e.pelvis[1]-t.chest.cy)*.5),F=Kt(t.chest.cy,L,k),C=O.twist.shoulder+(O.twist.pelvis-O.twist.shoulder)*F,j=t.chest.cx+(e.pelvis[0]-t.chest.cx)*F,ne=h+(p-h)*F,P=a?ge===1?Kt(...a.weightBand,k):1-(1-Kt(...a.weightBand,k))*ge:1;oe[0]+=d(q,j,ne,C)*P}let N=0,A=0;n.forEach((L,F)=>{let C=O.bones[F],j=X.perBone[F],ne=Po(z,C.upper),P=Po(z,C.lower),ae=ne[0]+(P[0]-ne[0])*j.shin,re=ne[1]+(P[1]-ne[1])*j.shin,T=F?X.right:1-X.right;N+=((oe[0]-z[0])*(1-j.leg)+(ae-z[0])*j.leg)*j.pin*T,A+=((oe[1]-z[1])*(1-j.leg)+(re-z[1])*j.leg)*j.pin*T}),z[0]+=N,z[1]+=A}function $(z){return 1-Kt(x-55,x,z)}return{frame:le,weights:Z,apply:E,pin:$,step:w}}var Ca=(e,t,a)=>Math.max(t,Math.min(a,e)),pn=(e,t=0)=>Number.isFinite(e)?e:t,cn=(e,t,a)=>{let n=Ca((a-e)/Math.max(1e-6,t-e),0,1);return n*n*(3-2*n)},Rr=(e,t,a)=>{let n=e[0]-t[0],r=e[1]-t[1],i=Math.cos(a),o=Math.sin(a);return[t[0]+n*i-r*o,t[1]+n*o+r*i]},fn=Object.freeze({swing:4,bend:6,inward:.4});function Rl(e,t,a=null){if(!e)return null;let n=Ca(pn(e.swing,fn.swing),0,10)*Math.PI/180,r=Ca(pn(e.bend,fn.bend),0,12)*Math.PI/180,i=Ca(pn(e.inward,fn.inward),0,1),o=[e.left,e.right];function p(c,d){let y=0;for(;y<c.length-2&&d>c[y+1][1];)y++;let f=c[y],g=c[y+1],b=Ca((d-f[1])/Math.max(1e-6,g[1]-f[1]),0,1);return f[0]+(g[0]-f[0])*b}function h(c,d){return o.map((y,f)=>{let g=Math.max(1,y.elbow[1]-y.shoulder[1]),b=Math.max(1,y.wrist[1]-y.elbow[1]),v=Math.max(1,Math.min(g,b,t.chest.ry)*.2),s=p(y.split,d),m=f?c-s:s-c,w=+(m>=0),x=cn(-v,v,m),M=cn(y.split[0][1]-v,y.split[0][1],d);return{arm:(x+(w-x)*M)*cn(y.shoulder[1],y.shoulder[1]+g*.55,d)*(1-cn(y.split.at(-1)[1],y.split.at(-1)[1]+v,d)),forearm:cn(y.elbow[1]-v,y.elbow[1]+v,d)}})}function l(c,d=y=>[...y]){return o.map((y,f)=>{let g=f?"R":"L",b=f?-1:1,v=Ca(pn(c[`armSwing${g}`]),-1,1);return{shoulder:d(y.shoulder),elbow:d(y.elbow),swing:b*n*v*(v<0?i:1),bend:-b*r*Ca(pn(c[`elbowBend${g}`]),0,1)}})}function u(c,d,y,f,g,b=l(g)){let v=[...c];b.forEach((s,m)=>{if(!f[m].arm||!s.swing&&!s.bend)return;let w=s.swing?Rr(v,s.shoulder,s.swing):v,x=s.swing?Rr(s.elbow,s.shoulder,s.swing):s.elbow,M=s.bend?Rr(w,x,s.bend):w;c[0]+=(w[0]-v[0]+(M[0]-w[0])*f[m].forearm)*f[m].arm,c[1]+=(w[1]-v[1]+(M[1]-w[1])*f[m].forearm)*f[m].arm})}return{weights:h,frame:l,apply:u}}var Un=[{id:"angleX",label:"Face angle X",min:-30,max:30,def:0,group:"Head and body"},{id:"angleY",label:"Face angle Y",min:-30,max:30,def:0,group:"Head and body"},{id:"angleZ",label:"Face roll",min:-30,max:30,def:0,group:"Head and body"},{id:"bodyAngleX",label:"Body angle X",min:-10,max:10,def:0,group:"Head and body"},{id:"bodyAngleZ",label:"Body roll",min:-10,max:10,def:0,group:"Head and body"},{id:"breath",label:"Breath",min:0,max:1,def:0,group:"Head and body"},{id:"eyeLOpen",label:"Left eye open",min:0,max:1.25,def:1,group:"Eyes and brows"},{id:"eyeROpen",label:"Right eye open",min:0,max:1.25,def:1,group:"Eyes and brows"},{id:"eyeSmile",label:"Eye smile",min:0,max:1,def:0,group:"Eyes and brows"},{id:"gazeX",label:"Gaze X",min:-1,max:1,def:0,group:"Eyes and brows"},{id:"gazeY",label:"Gaze Y",min:-1,max:1,def:0,group:"Eyes and brows"},{id:"browY",label:"Brow Y",min:-1,max:1,def:0,group:"Eyes and brows"},{id:"browAngle",label:"Brow angle",min:-1,max:1,def:0,group:"Eyes and brows"},{id:"mouthOpen",label:"Mouth open",min:0,max:1,def:0,group:"Mouth and cheeks"},{id:"mouthForm",label:"Mouth form (i to o)",min:-1,max:1,def:0,group:"Mouth and cheeks"},{id:"blush",label:"Blush",min:0,max:1,def:0,group:"Mouth and cheeks"},{id:"armAngle",label:"Arm angle",min:-10,max:10,def:0,group:"Hand"},{id:"handAngle",label:"Wrist angle",min:-10,max:10,def:0,group:"Hand"},{id:"fingerTap",label:"Finger tap",min:0,max:1,def:0,group:"Hand"},{id:"weightShift",label:"Weight shift",min:-1,max:1,def:0,group:"Legs"},...["L","R"].flatMap(e=>[{id:`armSwing${e}`,label:`Arm swing ${e}`,min:-1,max:1,def:0,group:"Arms"},{id:`elbowBend${e}`,label:`Elbow bend ${e}`,min:0,max:1,def:0,group:"Arms"}])];function Bl(e){let t={w:e.image.width,h:e.image.height},a=(A,L,F)=>F?Math.exp(-(((A-F.cx)/F.rx)**2+((L-F.cy)/F.ry)**2)):0,n=24,r=e.eyes;function i(A,L){let F=Math.min(1,Math.max(0,L))*(n-1),C=Math.min(Math.floor(F),n-2),j=F-C;return A[C]+(A[C+1]-A[C])*j}function o(A,L,F,C){L=Math.min(1,Math.max(0,L));let j=i(A.top,L),ne=i(A.bot,L),P=1-F,ae=4*L*(1-L),re=i(A.bot,.5)-i(A.top,.5),T=A.top[0]+(A.top[n-1]-A.top[0])*L-.3*re*ae,_=Math.max(j,ne+1+(T-ne-1)*C);return[(_-j)*Math.max(P,-.07),P>0?(_-ne)*P*C:0]}let p=[[-2,1],[-1,2],[0,3],[1,2],[2,1]],h=5;function l(A,L,F,C){let j=0,ne=0;for(let[T,_]of p){let[K,ie]=o(A,(L+T*h-A.x0)/(A.x1-A.x0),F,C);j+=K*_/9,ne+=ie*_/9}let P=Math.min(1,Math.max(0,(L-A.x0)/(A.x1-A.x0))),ae=i(A.top,P),re=i(A.bot,P);return{top:ae,bot:re,b:1-F,lid:ae+j,bc:re+ne}}function u(A,L,F,C,j,ne){let P=l(A,F,j,ne);return L==="lash"?P.lid-(P.top-C)*(1-.3*Math.min(1,Math.max(0,P.b))):L==="low"?C+(P.bc-P.bot):L==="crease"?C+(P.lid-P.top)*.22:C}function c(A,L,F){let C=Math.min(1,Math.max(0,1-L));return A==="low"?1-Math.min(1,C*F*1.2):A==="crease"?1-.45*C:1}let d=e.mouth,y=e.cheeks,f=e.head,g=e.body,b=Ol(e.legs,g,f),v=Rl(e.arms,g,e.legs),s=(A,L,F)=>{let C=Math.min(1,Math.max(0,(F-A)/(L-A)));return C*C*(3-2*C)},m=Vo(f)??(()=>1);function w(A,L){return(1-s(...f.weightBand,L))*m(A,L)}function x(A,L){return(1-s(...f.turnBand,L))*m(A,L)}let M=e.strands??[];function R(A,L,F){let C=1/0,j=0,ne=F.length-1;for(let P=0;P<ne;P++){let[ae,re]=F[P],[T,_]=F[P+1],K=T-ae,ie=_-re,ce=Math.min(1,Math.max(0,((A-ae)*K+(L-re)*ie)/(K*K+ie*ie))),me=Math.hypot(A-ae-K*ce,L-re-ie*ce);me<C&&(C=me,j=(P+ce)/ne)}return[C,j]}function H(A,L,F){if(F<.02)return[];let C=[],j=0;M.forEach((P,ae)=>{let[re,T]=R(A,L,P.nodes),_=Math.exp(-((re/P.sigma)**2));_<.02||(C.push([ae,_,T]),j+=_)});let ne=Math.max(1,j);return C.map(([P,ae,re])=>[P,F*ae/ne*s(.04,.55,re),re])}function le(A,L,F=1){return{head:w(A,L),turn:x(A,L),strands:H(A,L,F),bunL:a(A,L,e.buns?.bunL),bunR:a(A,L,e.buns?.bunR),brow:a(A,L,e.face.brow)*(1-s(...e.face.brow.band,L)),jaw:a(A,L,e.face.jaw)*s(...e.face.jaw.band,L),nose:a(A,L,e.face.nose),mouth:a(A,L,e.face.mouth),eyeA:a(A,L,e.face.eyeA),eyeB:a(A,L,e.face.eyeB),earR:a(A,L,e.face.earR),earL:a(A,L,e.face.earL),chest:a(A,L,g.chest),breath:1-s(...g.breathBand,L),shoulder:g.shoulders.reduce((C,j)=>C+a(A,L,j),0),...b&&{legs:b.weights(A,L)},...v&&{arms:v.weights(A,L)}}}function D(A,L,F,C){let j=(A-f.cx)/f.rx,ne=(L-f.cy)/f.ry,P=1-j*j-ne*ne;if(P<=0)return[0,0];let ae=s(0,.84,P);return[F*f.shiftX*ae,-C*f.shiftY*ae]}function Z(A,L,F,C){let j=Math.cos(C),ne=Math.sin(C),P=A[0]-L,ae=A[1]-F;A[0]=L+P*j-ae*ne,A[1]=F+P*ne+ae*j}function E(A,L,F,C=L){let j=D(A[0],A[1],F.angleX/30,F.angleY/30);A[0]+=j[0]*C,A[1]+=j[1]*C,!(L<=0)&&Z(A,f.pivotX,f.pivotY,-F.angleZ/30*f.maxRoll*L)}function $(A,L,F,C=0,j=1,ne=0,P){b&&b.apply(A,A[0],L,P??b.weights(A[0],L),F);let ae=A[0],re=A[1],T=F.breath;A[1]-=T*(5*j+4*ne),A[0]+=(A[0]-g.chest.cx)*.012*T*C;let _=g.hip;if(b||(A[0]+=F.bodyAngleX/10*(_?_.shift*(1-s(..._.band,L)):7+9*C)),Z(A,g.pivotX,g.pivotY,-F.bodyAngleZ/10*g.maxRoll*(1-s(...g.rollBand,L))),b){let K=b.pin(L);A[0]=ae+(A[0]-ae)*K,A[1]=re+(A[1]-re)*K}}let z,q;function k(A,L,F,C,j,ne){let P=ne;if(P[0]=A,P[1]=L,b&&!b.pin(L))return P;let ae=j.gain;for(let[_,K,ie]of F.strands){let ce=j.strands?.[_];if(!ce)continue;let me=ie*3,xe=Math.min(2,Math.floor(me)),we=me-xe;P[0]+=(ce[xe][0]+(ce[xe+1][0]-ce[xe][0])*we)*K*ae,P[1]+=(ce[xe][1]+(ce[xe+1][1]-ce[xe][1])*we)*K*ae}if(P[0]+=(j.bunL[0]*F.bunL+j.bunR[0]*F.bunR)*ae,P[1]+=(j.bunL[1]*F.bunL+j.bunR[1]*F.bunR)*ae,P[1]-=C.browY*7*F.brow,F.brow>.01){let _=C.browAngle*.12*F.brow;P[1]+=(A-e.face.brow.cx)*Math.sin(_)}P[1]+=C.mouthOpen*3.5*F.jaw;let re=C.angleX/30,T=C.angleY/30;if(P[0]+=re*(8*F.nose+5*F.mouth)+(A-e.face.eyeA.cx)*.12*re*F.eyeA-(A-e.face.eyeB.cx)*.12*re*F.eyeB-re*9*F.earR+re*4*F.earL-re*10*(F.bunL+F.bunR),P[1]-=T*(6*F.nose+3*F.mouth),P[1]+=(L-e.face.eyeA.cy)*-.06*Math.abs(T)*F.eyeA+(L-e.face.eyeB.cy)*-.06*Math.abs(T)*F.eyeB,E(P,F.head,C,F.turn),$(P,L,C,F.chest,F.breath,F.shoulder,F.legs),v&&F.arms.some(_=>_.arm>0)){let _=[C.angleX,C.angleY,C.angleZ,C.bodyAngleX,C.bodyAngleZ,C.breath,C.armSwingL,C.armSwingR,C.elbowBendL,C.elbowBendR,b?.frame(C)];(!z||_.some((K,ie)=>K!==z[ie]))&&(z=_,q=v.frame(C,K=>{let ie=[...K],ce=le(...K,0);return E(ie,ce.head,C,ce.turn),$(ie,K[1],C,ce.chest,ce.breath,ce.shoulder,ce.legs),ie})),v.apply(P,A,L,F.arms,C,q)}return P}let X=e.hand,Y=X?.elbow??[0,0],O=X?.wrist??[0,0],J=X?.knuckle??[0,0],U=X?.contact??[0,0],B=X?.forearmShare??0;function W(A,L){return X?{arm:1-s(...X.armBand,L),wrist:1-s(...X.wristBand,L),hand:1-s(...X.handBand,L),finger:s(...X.fingerXBand,A)*(1-s(...X.fingerYBand,L)),pinBottom:s(...X.pinBand,L)}:{arm:0,wrist:0,hand:0,finger:0,pinBottom:0}}let V=(A,L,F,C)=>{let j=A[0]-L[0],ne=A[1]-L[1];return[L[0]+j*F-ne*C,L[1]+j*C+ne*F]},G=A=>Math.atan2(A[1],A[0]);function ee(A){let L=[...U];E(L,w(...U),A,x(...U)),$(L,U[1],A,0,1,0);let F=[...Y];$(F,Y[1],A,0,0,0);let C=(G([L[0]-F[0],L[1]-F[1]])-G([U[0]-Y[0],U[1]-Y[1]]))*B,j=Math.cos(C),ne=Math.sin(C),P=K=>{let ie=V(K,Y,j,ne);return[ie[0]+F[0]-Y[0],ie[1]+F[1]-Y[1]]},ae=P(O),re=P(U),T=G([L[0]-ae[0],L[1]-ae[1]])-G([re[0]-ae[0],re[1]-ae[1]]),_=Math.min(1.03,Math.max(.97,Math.hypot(L[0]-ae[0],L[1]-ae[1])/Math.hypot(re[0]-ae[0],re[1]-ae[1])));return{tr:P,w:ae,b:T,k:_}}function oe(A,L,F,C,j,ne){let P=[A,L];P=V(P,J,Math.cos(C.fingerTap*.07*F.finger),Math.sin(C.fingerTap*.07*F.finger));let ae=-C.handAngle/10*.045*F.wrist,re=-C.armAngle/10*.015*F.arm;P=V(P,O,Math.cos(ae),Math.sin(ae)),P=V(P,Y,Math.cos(re),Math.sin(re)),P=j.tr(P);let T=j.b*F.hand,_=1+(j.k-1)*F.hand;return P=V(P,j.w,Math.cos(T)*_,Math.sin(T)*_),P[1]+=(L-P[1])*F.pinBottom,ne[0]=P[0],ne[1]=P[1],ne}let ge=e.accessories??[];function N(A,L,F,C){let j=le(A.pivot[0],A.pivot[1]);return k(A.pivot[0],A.pivot[1],j,L,F,C)}return{legs:b,stepBody:(A,L)=>b?.step(A,L),IMG:t,EYES:r,MOUTH:d,CHEEKS:y,STRANDS:M,TASSELS:ge,headWeight:w,turnWeight:x,baseWeights:le,deformBase:k,applyHead:E,applyBody:$,handWeights:W,handFrame:ee,deformHand:oe,eyePartY:u,eyePartAlpha:c,tasselAnchor:N}}function $l(e,t,a,n=!1){let r=n?Math.max(t,a)*2:1,i=new Float32Array(e.length),o=Math.SQRT2;for(let p=0;p<a;p++)for(let h=0;h<t;h++){let l=p*t+h;e[l]<=3||(i[l]=Math.min(h?i[l-1]+1:r,p?i[l-t]+1:r,h&&p?i[l-t-1]+o:r,p&&h+1<t?i[l-t+1]+o:r))}for(let p=a-1;p>=0;p--)for(let h=t-1;h>=0;h--){let l=p*t+h;!e[l]||e[l]<=3||(i[l]=Math.min(i[l],h+1<t?i[l+1]+1:r,p+1<a?i[l+t]+1:r,h&&p+1<a?i[l+t-1]+o:r,h+1<t&&p+1<a?i[l+t+1]+o:r))}return i}function Br(e,t,a){return Math.exp(-(((e-a.cx)/a.rx)**2+((t-a.cy)/a.ry)**2))}function zl(e,t,a){let n=((e-a.head.cx)/a.head.rx)**2+((t-a.head.cy)/a.head.ry)**2,r=a.head.rx*.8*Math.sqrt(Math.max(0,1-n))+a.body.chest.rx*.23*Br(e,t,a.body.chest);r+=a.face.nose.rx*.2*Br(e,t,a.face.nose);for(let[i,o]of a.cheeks)r+=a.head.rx*.012*Br(e,t,{cx:i,cy:o,rx:a.head.rx*.3,ry:a.head.ry*.16});return r}function Zn(e,t,a,n){let r=new Float32Array(e.length),i=new Float32Array(e.length),o=(p,h,l,u,c,d)=>{for(let y=0;y<u;y++){let f=y*d,g=0,b=0;for(let v=0;v<Math.min(n,l-1)+1;v++)g+=p[f+v*c],b++;for(let v=0;v<l;v++){h[f+v*c]=g/b;let s=v+n+1,m=v-n;s<l&&(g+=p[f+s*c],b++),m>=0&&(g-=p[f+m*c],b--)}}};return o(e,r,t,a,1,t),o(r,i,a,t,t,1),i}function Il(e,t,a,n){let r=Zn(e,a,n,1),i=Zn(e,a,n,6),o=new Float32Array(e.length);for(let l=0;l<o.length;l++)o[l]=t[l]>128?r[l]-i[l]:0;let p=new Float32Array(e.length*2),h=(l,u)=>o[Math.max(0,Math.min(n-1,u))*a+Math.max(0,Math.min(a-1,l))];for(let l=0;l<n;l++)for(let u=0;u<a;u++){let c=l*a+u;t[c]<=128||(p[2*c]=Math.max(-1,Math.min(1,-(h(u+1,l)-h(u-1,l))*4)),p[2*c+1]=Math.max(-1,Math.min(1,-(h(u,l+1)-h(u,l-1))*4)))}return p}function Nl(e,t,a,n,r,i=!0,o){let p=!!r&&n[0]===0&&n[1]===0&&n[2]===r.image.width&&n[3]===r.image.height,h=$l(e,t,a,p),l=new Float32Array(e.length),u=n[2]/t,c=n[3]/a,d=Math.min(u,c),y=Math.min(n[2],n[3])*.08;for(let s=0;s<a;s++)for(let m=0;m<t;m++){let w=s*t+m;l[w]=(i?Math.sqrt(h[w]*d*y)*.55:0)+(r?zl(n[0]+(m+.5)*u,n[1]+(s+.5)*c,r):0)}let f=Math.max(1,Math.round(Math.min(t,a)*.02));l.set(Zn(Zn(l,t,a,f),t,a,f));let g=o?Il(o,e,t,a):null,b=new Uint8Array(t*a*4),v=(s,m)=>l[Math.max(0,Math.min(a-1,m))*t+Math.max(0,Math.min(t-1,s))];for(let s=0;s<a;s++)for(let m=0;m<t;m++){let w=-(v(m+2,s)-v(m-2,s))/(4*u),x=-(v(m,s+2)-v(m,s-2))/(4*c),M=Math.hypot(w,x,1),R=(s*t+m)*4,H=s*t+m;b[R]=Math.round((w/M*.5+.5)*255),b[R+1]=Math.round((x/M*.5+.5)*255),b[R+2]=Math.round(((g?.[2*H]??0)*.5+.5)*255),b[R+3]=Math.round(((g?.[2*H+1]??0)*.5+.5)*255)}return b}var Fo=new WeakMap;function Dl(e,t,a,n){let r=JSON.stringify([t,a.head,a.body.chest,a.face.nose,a.cheeks,n]),i=Fo.get(e);if(i?.key===r)return{...i,computed:!1,ms:0};let o=performance.now(),p=Math.min(1,512/Math.max(e.width,e.height)),h=Math.max(1,Math.round(e.width*p)),l=Math.max(1,Math.round(e.height*p)),u=document.createElement("canvas");u.width=h,u.height=l;let c=u.getContext("2d",{willReadFrequently:!0});c.drawImage(e,0,0,h,l);let d=c.getImageData(0,0,h,l).data,y=new Uint8Array(h*l),f=new Float32Array(h*l);for(let b=0;b<y.length;b++)y[b]=d[4*b+3],f[b]=(.2126*d[4*b]+.7152*d[4*b+1]+.0722*d[4*b+2])/255;let g={key:r,data:Nl(y,h,l,t,a,n,n?f:void 0),width:h,height:l};return Fo.set(e,g),{...g,computed:!0,ms:performance.now()-o}}var Xa=Object.freeze({enabled:!1,x:.2,y:.2,z:.45,color:16777215,strength:.8,intensity:.8,ambient:.4,mode:"soft",shadow:!1,reach:1.2,ambientColor:15659256,softness:.45,specular:.12,rim:.3,detail:.4}),Oo={x:[0,1],y:[0,1],z:[.1,2],color:[0,16777215],strength:[0,1],intensity:[0,2],ambient:[0,1],reach:[.2,3],ambientColor:[0,16777215],softness:[0,1],specular:[0,1],rim:[0,1],detail:[0,1]},jl=new Set(["color","ambientColor"]);function ql(e){if(!e||typeof e!="object"||Array.isArray(e))return null;let t=e;if(Object.keys(t).length!==Object.keys(Xa).length||Object.keys(t).some(n=>!(n in Xa))||![!0,!1].includes(t.enabled)||![!0,!1].includes(t.shadow)||!["soft","cel"].includes(t.mode))return null;let a={...Xa,enabled:t.enabled,shadow:t.shadow,mode:t.mode};for(let n of Object.keys(Oo)){let r=t[n],[i,o]=Oo[n];if(typeof r!="number"||!Number.isFinite(r)||jl.has(n)&&!Number.isInteger(r))return null;a[n]=Math.max(i,Math.min(o,r))}return a}var Xn=-.1,Hl=.9,Yl=1,Ul=1.06;function Xl(e,t){return[(.5-e)*.12,(.5-t)*.12]}function Gl(e,t,a,n){let r=e*Math.PI/180,i=t*Math.PI/180,o=-a/30*n,p=Math.cos(r),h=Math.sin(r),l=Math.cos(i),u=Math.sin(i),c=Math.cos(o),d=Math.sin(o);return[c*p,d*p,-h,c*h*u-d*l,d*h*u+c*l,p*u,c*h*l+d*u,d*h*l-c*u,p*l]}var Wr=class{constructor(t,a){this.gl=t,this.program=a(t,`#version 300 es
      out vec2 vUv;
      void main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); vUv = p; gl_Position = vec4(p * 2.0 - 1.0, 0, 1); }`,`#version 300 es
      precision highp float; in vec2 vUv; out vec4 o;
      uniform sampler2D uTex; uniform vec2 uStep; uniform vec2 uShift; uniform int uPass;
      float alphaAt(vec2 p) { if (any(lessThan(p, vec2(0))) || any(greaterThan(p, vec2(1)))) return 0.0; return texture(uTex, p).a; }
      void main() {
        if (uPass == 2) { o = texture(uTex, vUv); return; }
        vec2 p = vUv - uShift;
        float a = alphaAt(p) * 0.227027;
        a += (alphaAt(p + uStep * 1.384615) + alphaAt(p - uStep * 1.384615)) * 0.316216;
        a += (alphaAt(p + uStep * 3.230769) + alphaAt(p - uStep * 3.230769)) * 0.070270;
        o = uPass == 0 ? vec4(0, 0, 0, a) : vec4(vec3(0.035, 0.045, 0.065) * a * 0.28, a * 0.28);
      }`),this.vao=t.createVertexArray(),this.targets=[]}target(t,a){let n=this.gl,r=n.createTexture(),i=n.createFramebuffer();if(n.bindTexture(n.TEXTURE_2D,r),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,t,a,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.bindFramebuffer(n.FRAMEBUFFER,i),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)throw new Error("Shadow framebuffer unavailable");return{texture:r,framebuffer:i}}begin(t,a){let n=this.gl;(this.width!==t||this.height!==a)&&(this.clearTargets(),this.width=t,this.height=a,this.targets=[this.target(t,a),this.target(Math.ceil(t/2),Math.ceil(a/2))]),n.bindFramebuffer(n.FRAMEBUFFER,this.targets[0].framebuffer),n.viewport(0,0,t,a),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)}composite(t){let a=this.gl,{prog:n,u:r}=this.program,i=this.width,o=this.height;a.useProgram(n),a.bindVertexArray(this.vao),a.activeTexture(a.TEXTURE0),a.uniform1i(r.uTex,0),a.disable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,this.targets[1].framebuffer),a.viewport(0,0,Math.ceil(i/2),Math.ceil(o/2)),a.bindTexture(a.TEXTURE_2D,this.targets[0].texture),a.uniform1i(r.uPass,0),a.uniform2f(r.uShift,0,0),a.uniform2f(r.uStep,3/i,0),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,i,o),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.enable(a.BLEND),a.bindTexture(a.TEXTURE_2D,this.targets[1].texture);let p=Xl(t.x,t.y);a.uniform1i(r.uPass,1),a.uniform2f(r.uShift,p[0],-p[1]),a.uniform2f(r.uStep,0,3/o),a.drawArrays(a.TRIANGLES,0,3),a.bindTexture(a.TEXTURE_2D,this.targets[0].texture),a.uniform1i(r.uPass,2),a.drawArrays(a.TRIANGLES,0,3),a.bindVertexArray(null)}clearTargets(){for(let t of this.targets)this.gl.deleteTexture(t.texture),this.gl.deleteFramebuffer(t.framebuffer);this.targets=[]}destroy(){this.clearTargets(),this.gl.deleteProgram(this.program.prog),this.gl.deleteVertexArray(this.vao)}};function Wl(e,t){let{IMG:a,EYES:n,MOUTH:r,CHEEKS:i}=e,o=`#version 300 es
  in vec2 aPos; in vec2 aUv;
  uniform vec2 uScale; uniform vec2 uOffset;
  out vec2 vUv;
  void main() { vUv = aUv; gl_Position = vec4(aPos * uScale + uOffset, 0.0, 1.0); }`,p=`#version 300 es
  precision highp float;
  in vec2 vUv; out vec4 outColor;
  uniform sampler2D uTex;
  uniform vec4 uRect;        // layer rect in source px
  uniform int uFace;
  uniform float uAlpha;
  uniform vec4 uEyeBox[2];   // x0, x1, -, -
  uniform float uEyeTop[48]; // 2 eyes x EYE_N samples
  uniform float uEyeBot[48];
  uniform vec4 uEyeState[2]; // open, smile, ballX(px), ballY(px)
  uniform vec4 uMouth;       // cx, cy, angle, halfLen
  uniform vec4 uMouthState;  // open, form, bow, -
  uniform vec4 uCheeks;      // x0, y0, x1, y1
  uniform float uCheek;

  const int EYE_N = 24;
  float crv(int e, bool top, float u) {
    float f = clamp(u, 0.0, 1.0) * float(EYE_N - 1);
    int i = min(int(floor(f)), EYE_N - 2);
    float t = f - float(i);
    int k = e * EYE_N + i;
    return top ? mix(uEyeTop[k], uEyeTop[k + 1], t) : mix(uEyeBot[k], uEyeBot[k + 1], t);
  }

  // Upper lid line and lower lid line of eye e at column u, for the current open/smile state.
  // Must match eyeLids() in rig.js, which moves the lash meshes to the same lines.
  // Must match eyeLidsRaw() / eyeLids() in rig.js.
  vec2 eyeLidsRaw(int e, float u) {
    u = clamp(u, 0.0, 1.0);
    vec4 st = uEyeState[e];
    float top = crv(e, true, u), bot = crv(e, false, u);
    float b = 1.0 - st.x, smile = st.y, hump = 4.0 * u * (1.0 - u);
    float H = crv(e, false, 0.5) - crv(e, true, 0.5);
    float arc = mix(uEyeTop[e * EYE_N], uEyeTop[e * EYE_N + EYE_N - 1], u) - 0.3 * H * hump;
    float closed = max(top, bot + 1.0 + (arc - bot - 1.0) * smile);
    return vec2((closed - top) * max(b, -0.07), b > 0.0 ? (closed - bot) * b * smile : 0.0);
  }

  vec2 eyeLids(int e, float u, float top, float bot) {
    vec4 box = uEyeBox[e];
    float du = 5.0 / (box.y - box.x);
    vec2 raw = eyeLidsRaw(e, u);
    vec2 d = (eyeLidsRaw(e, u - 2.0 * du) + 2.0 * eyeLidsRaw(e, u - du) + 3.0 * raw
            + 2.0 * eyeLidsRaw(e, u + du) + eyeLidsRaw(e, u + 2.0 * du)) / 9.0;
    // for hiding the ball take whichever closes more: the smoothed lash can sit a little
    // above the raw lid near the corners, and the gap must show lid skin, not eye white
    return vec2(top + max(d.x, raw.x), bot + min(d.y, raw.y));
  }

  vec4 texAt(vec2 p) { return texture(uTex, (p - uRect.xy) / uRect.zw); }

  // Half-eye sprites share the open eye's rig curves. Use the middle of that
  // opening for gaze, tapering travel near the painted lids and corners.
  vec2 halfEyeUv(int e, vec2 p) {
    vec2 gaze = uEyeState[e].zw;
    vec2 box = uEyeBox[e].xy;
    float span = box.y - box.x;
    float u = (p.x - box.x) / span;
    if (all(equal(gaze, vec2(0.0))) || u <= 0.0 || u >= 1.0) return vUv;
    float top = crv(e, true, u), bottom = crv(e, false, u);
    float height = bottom - top;
    if (height < 2.0) return vUv;
    float v = (p.y - top) / height;
    float w = smoothstep(0.18, 0.34, v) * (1.0 - smoothstep(0.70, 0.85, v))
            * smoothstep(0.0, 0.23, min(u, 1.0 - u));
    if (w == 0.0) return vUv;
    float x = p.x - clamp(gaze.x * 0.8, -0.08 * span, 0.08 * span) * w;
    float sourceU = (x - box.x) / span;
    float dy = clamp(gaze.y / height, -0.05, 0.05) * w;
    float y = mix(crv(e, true, sourceU), crv(e, false, sourceU), v - dy);
    return (vec2(x, y) - uRect.xy) / uRect.zw;
  }

  // Eye white + iris layer: shown only between the lids (the lids cover it, it never squashes);
  // the iris slides inside the opening for the gaze.
  vec4 eyeBall(int e, vec2 p) {
    vec4 box = uEyeBox[e]; vec4 st = uEyeState[e];
    float u = clamp((p.x - box.x) / (box.y - box.x), 0.0, 1.0);
    float top = crv(e, true, u), bot = crv(e, false, u);
    vec2 lids = eyeLids(e, u, top, bot);
    float v = clamp((p.y - top) / max(bot - top, 1.0), 0.0, 1.0);
    float w = sqrt(4.0 * u * (1.0 - u)) * sqrt(4.0 * v * (1.0 - v));
    vec4 c = texAt(p - vec2(st.z, st.w) * w);
      // the lash covers ~2px of the ball's upper edge, so the cut can sit under it (no seam)
    return c * smoothstep(lids.x - 1.0, lids.x + 0.5, p.y) * (1.0 - smoothstep(lids.y - 0.9, lids.y + 0.6, p.y));
  }

  vec4 mouth(vec2 p, vec4 base) {
    float open = uMouthState.x;
    if (open < 0.01) return base;
    vec2 d = vec2(cos(uMouth.z), sin(uMouth.z)), n = vec2(-d.y, d.x);
    vec2 r = p - uMouth.xy;
    float s = dot(r, d) / uMouth.w, t = dot(r, n);
    float form = uMouthState.y;                       // -1 wide "i" .. +1 round "o"
    float wf = mix(0.78, 0.46, clamp(form * 0.5 + 0.5, 0.0, 1.0));
    float k = 1.0 - (s / wf) * (s / wf);
    if (k <= 0.0) return base;
    float line = uMouthState.z * (1.0 - s * s);
    float hk = pow(k, mix(0.55, 0.85, clamp(form, 0.0, 1.0)));
    float H = mix(20.0, 26.0, clamp(form, 0.0, 1.0));
    float up = line - 0.6 - open * 2.5 * hk;
    float lo = line + open * H * hk;
    float cov = smoothstep(-0.7, 0.7, t - up) * smoothstep(-0.7, 0.7, lo - t);
    if (cov <= 0.0) return base;
    float tv = clamp((t - up) / max(lo - up, 1.0), 0.0, 1.0);
    vec3 col = mix(vec3(0.24, 0.05, 0.08), vec3(0.48, 0.15, 0.19), tv);
    float tongue = smoothstep(0.5, 0.78, tv) * (1.0 - smoothstep(0.45, 0.8, abs(s) / wf));
    col = mix(col, vec3(0.86, 0.44, 0.47), tongue * 0.9);
    float teeth = (1.0 - smoothstep(0.12, 0.22, tv)) * smoothstep(0.25, 0.45, open) * (1.0 - smoothstep(0.55, 0.85, abs(s) / wf));
    col = mix(col, vec3(0.99, 0.96, 0.94), teeth);
    float rim = 1.0 - smoothstep(0.6, 1.8, lo - t);
    col = mix(col, vec3(0.36, 0.09, 0.11), rim * 0.85);
    return vec4(mix(base.rgb, col, cov), 1.0);
  }

  void main() {
    vec2 p = uRect.xy + vUv * uRect.zw;
    vec2 materialUv = vUv;
    vec4 c;
    if (uFace == 1) {
      c = mouth(p, texAt(p));
      float blush = exp(-dot((p - uCheeks.xy) / vec2(48.0, 22.0), (p - uCheeks.xy) / vec2(48.0, 22.0)))
                  + exp(-dot((p - uCheeks.zw) / vec2(40.0, 20.0), (p - uCheeks.zw) / vec2(40.0, 20.0)));
      c.rgb = mix(c.rgb, c.rgb * vec3(1.0, 0.62, 0.64) , clamp(blush * uCheek * 0.55, 0.0, 1.0) * c.a);
    } else if (uFace >= 4) {
      materialUv = halfEyeUv(uFace - 4, p);
      c = texture(uTex, materialUv);
    } else if (uFace >= 2) {
      c = eyeBall(uFace - 2, p);
    } else {
      c = texAt(p);
    }
    outColor = c * uAlpha;
  }`,h=o.replace("out vec2 vUv;","in float aHeadWeight; out float vHeadWeight; out vec2 vScreen; out vec2 vUv;").replace("vUv = aUv;","vHeadWeight = aHeadWeight; vScreen = vec2((aPos.x * uScale.x + uOffset.x + 1.0) * 0.5, (1.0 - aPos.y * uScale.y - uOffset.y) * 0.5); vUv = aUv;"),l=p.replace("uniform sampler2D uTex;",`uniform sampler2D uTex;
    uniform sampler2D uNormal; in float vHeadWeight; in vec2 vScreen;
    uniform mat3 uHeadRotation; uniform vec3 uLight; uniform vec3 uLightColor; uniform vec3 uAmbientColor;
    uniform vec4 uLighting; uniform vec4 uSurface; uniform float uAspect; uniform int uCel;`).replace("outColor = c * uAlpha;",`
      // RG hold the smooth surface normal, BA the painting's relief (see lighting/normals.ts).
      vec4 encoded = texture(uNormal, materialUv);
      vec2 base = encoded.rg * 2.0 - 1.0;
      vec3 n = vec3(base, sqrt(max(0.0, 1.0 - dot(base, base))));
      n = normalize(n + vec3((encoded.ba * 2.0 - 1.0) * uSurface.w * ${Hl.toFixed(3)}, 0.0));
      n = normalize(mix(n, uHeadRotation * n, vHeadWeight));
      vec2 toLight = (uLight.xy - vScreen) * vec2(uAspect, 1.0);
      vec3 light = normalize(vec3(toLight, uLight.z));
      float ndl = dot(n, light);
      float diffuse;
      if (uCel == 1) {
        float w = 0.01 + uSurface.x * 0.08;
        diffuse = 0.2 + 0.45 * smoothstep(${Xn.toFixed(3)} - w, ${Xn.toFixed(3)} + w, ndl) + 0.35 * smoothstep(0.55 - w, 0.55 + w, ndl);
      } else {
        float s = 0.05 + uSurface.x * 0.5;
        diffuse = smoothstep(${Xn.toFixed(3)} - s, ${Xn.toFixed(3)} + s, ndl) * (0.35 + 0.65 * max(0.0, ndl));
      }
      float reach = dot(toLight, toLight) / (uLighting.w * uLighting.w);
      float attenuation = 1.0 / (1.0 + reach);
      vec3 radiance = uLightColor * uLighting.y * attenuation;
      // A light close to the surface may brighten a little, but must not bleach painted colours.
      vec3 irradiance = min(uAmbientColor * uLighting.z + radiance * diffuse, vec3(${Ul.toFixed(3)}));
      // Painted shadows are deeper versions of the base colour, not grey: multiply by the colour
      // itself as the surface turns away from the light.
      vec3 albedo = c.rgb / max(c.a, 1e-4);
      float dark = 1.0 - clamp(dot(irradiance, vec3(0.3333)), 0.0, 1.0);
      vec3 shaded = c.rgb * mix(vec3(1.0), albedo, dark * ${Yl.toFixed(3)}) * irradiance;
      float specular = pow(max(dot(n, normalize(light + vec3(0.0, 0.0, 1.0))), 0.0), 60.0) * uSurface.y;
      if (uCel == 1) specular = smoothstep(0.3, 0.35, specular) * uSurface.y;
      vec2 side = length(n.xy) > 0.001 ? normalize(n.xy) : vec2(0.0);
      float rim = pow(1.0 - max(n.z, 0.0), 4.0) * smoothstep(-0.2, 0.7, dot(side, normalize(toLight + vec2(1e-4)))) * uSurface.z;
      shaded += radiance * (specular * max(0.0, ndl) + rim) * c.a;
      // Strength blends between the original painting and the relit result; alpha is unchanged.
      c.rgb = clamp(mix(c.rgb, shaded, uLighting.x), vec3(0.0), vec3(c.a));
      outColor = c * uAlpha;`),u=`#version 300 es
  in vec2 aPos; uniform vec2 uScale; uniform vec2 uOffset;
  void main() { gl_Position = vec4(aPos * uScale + uOffset, 0.0, 1.0); gl_PointSize = 7.0; }`,c=`#version 300 es
  precision mediump float; uniform vec4 uColor; out vec4 o; void main() { o = uColor; }`;function d(b,v,s){let m=b.createProgram();for(let[M,R]of[[b.VERTEX_SHADER,v],[b.FRAGMENT_SHADER,s]]){let H=b.createShader(M);if(b.shaderSource(H,R),b.compileShader(H),!b.getShaderParameter(H,b.COMPILE_STATUS))throw new Error(b.getShaderInfoLog(H));b.attachShader(m,H),b.deleteShader(H)}if(b.bindAttribLocation(m,0,"aPos"),b.bindAttribLocation(m,1,"aUv"),b.bindAttribLocation(m,2,"aHeadWeight"),b.linkProgram(m),!b.getProgramParameter(m,b.LINK_STATUS))throw new Error(b.getProgramInfoLog(m));let w={},x=b.getProgramParameter(m,b.ACTIVE_UNIFORMS);for(let M=0;M<x;M++){let R=b.getActiveUniform(m,M).name.replace("[0]","");w[R]=b.getUniformLocation(m,R)}return{prog:m,u:w}}function y(b,v,s,m){let w=[b],x=b;for(;x<b+v-.5;){let M=m&&x>=m.from&&x<m.to?m.cell:s;x=Math.min(b+v,x+M),w.push(x)}return w}function f(b,v,s,m,w=null){let[x,M,R,H]=b,le=y(x,R,v,w&&{from:w.x0,to:w.x1,cell:w.cell}),D=y(M,H,v,w&&{from:w.y0,to:w.y1,cell:w.cell}),Z=le.length-1,E=D.length-1,$=(Z+1)*(E+1),z=new Float32Array($*2),q=new Float32Array($*2);for(let J=0;J<=E;J++)for(let U=0;U<=Z;U++){let B=J*(Z+1)+U;z[B*2]=le[U],z[B*2+1]=D[J],q[B*2]=(le[U]-x)/R,q[B*2+1]=(D[J]-M)/H}let k=[],X=[],Y=s.length/m,O=m===1?0:1;for(let J=0;J<E;J++)for(let U=0;U<Z;U++){let B=Math.floor(le[U]-x)*O-2,W=Math.ceil(le[U+1]-x)*O+2,V=Math.floor(D[J]-M)*O-2,G=Math.ceil(D[J+1]-M)*O+2,ee=!1;for(let L=Math.max(0,V);L<Math.min(Y,G)&&!ee;L+=1)for(let F=Math.max(0,B);F<Math.min(m,W);F+=1)if(s[L*m+F]>3){ee=!0;break}if(!ee)continue;let oe=J*(Z+1)+U,ge=oe+1,N=oe+Z+1,A=N+1;k.push(oe,ge,N,ge,A,N),X.push(oe,ge,oe,N,ge,N),U===Z-1&&X.push(ge,A),J===E-1&&X.push(N,A)}return{rect:b,cols:Z,rows:E,rest:z,uv:q,pos:new Float32Array(z),tris:new Uint32Array(k),lines:new Uint32Array(X)}}class g{constructor(v,{padTop:s=0,padSide:m=0,fit:w="contain"}={}){this.pad={top:s,side:m},this.fit=w;let x=v.getContext("webgl2",{premultipliedAlpha:!0,antialias:!0,alpha:!0,preserveDrawingBuffer:!0});if(!x)throw new Error("WebGL2 is not available");this.gl=x,this.canvas=v,this.main=d(x,o,p),this.line=d(x,u,c),this.layers=[],this.lighting=Xa,this.lightingStats={normalMs:0,computedLayers:0,cachedLayers:0},x.enable(x.BLEND),x.blendFunc(x.ONE,x.ONE_MINUS_SRC_ALPHA)}texture(v){let s=this.gl,m=s.createTexture();return s.bindTexture(s.TEXTURE_2D,m),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,v),s.generateMipmap(s.TEXTURE_2D),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),m}addLayer(v,s,m,w={}){let x=this.gl,M=x.createVertexArray();x.bindVertexArray(M);let R=x.createBuffer();x.bindBuffer(x.ARRAY_BUFFER,R),x.bufferData(x.ARRAY_BUFFER,m.pos,x.DYNAMIC_DRAW);for(let z of[this.main,this.line]){let q=x.getAttribLocation(z.prog,"aPos");x.enableVertexAttribArray(q),x.vertexAttribPointer(q,2,x.FLOAT,!1,0,0)}let H=x.createBuffer();x.bindBuffer(x.ARRAY_BUFFER,H),x.bufferData(x.ARRAY_BUFFER,m.uv,x.STATIC_DRAW);let le=x.getAttribLocation(this.main.prog,"aUv");x.enableVertexAttribArray(le),x.vertexAttribPointer(le,2,x.FLOAT,!1,0,0);let D=x.createBuffer();x.bindBuffer(x.ELEMENT_ARRAY_BUFFER,D),x.bufferData(x.ELEMENT_ARRAY_BUFFER,m.tris,x.STATIC_DRAW),x.bindVertexArray(null);let Z=x.createBuffer();x.bindBuffer(x.ELEMENT_ARRAY_BUFFER,Z),x.bufferData(x.ELEMENT_ARRAY_BUFFER,m.lines,x.STATIC_DRAW);let E=w.face?1:0;w.eyeBall!==void 0&&(E=2+w.eyeBall),w.halfEye!==void 0&&(E=4+w.halfEye);let $={name:v,image:s,mesh:m,tex:this.texture(s),vao:M,posBuf:R,uvBuf:H,triBuf:D,lineBuf:Z,visible:!0,faceMode:E,color:w.color||[1,1,1,1]};return this.layers.push($),$}destroy(){let v=this.gl;for(let s of this.layers){v.deleteTexture(s.tex),s.normal&&v.deleteTexture(s.normal),s.headBuf&&v.deleteBuffer(s.headBuf),v.deleteVertexArray(s.vao);for(let m of[s.posBuf,s.uvBuf,s.triBuf,s.lineBuf])v.deleteBuffer(m)}v.deleteProgram(this.main.prog),v.deleteProgram(this.line.prog),this.lit&&v.deleteProgram(this.lit.prog),this.shadow?.destroy(),this.layers.length=0}setLighting(v){if(this.lighting=ql({...Xa,...v})??Xa,!this.lighting.enabled)return;let s=this.gl;this.lit||(this.lit=d(s,h,l));for(let m of this.layers){if(m.normal||m.overlay)continue;let w=Dl(m.image,m.mesh.rect,t,!/^(eye|mouth)/.test(m.name));this.lightingStats.normalMs+=w.ms,this.lightingStats[w.computed?"computedLayers":"cachedLayers"]++,m.normal=s.createTexture(),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,m.normal),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,w.width,w.height,0,s.RGBA,s.UNSIGNED_BYTE,w.data),s.generateMipmap(s.TEXTURE_2D),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE);let x=new Float32Array(m.mesh.rest.length/2);for(let M=0;M<x.length;M++)x[M]=e.headWeight(m.mesh.rest[M*2],m.mesh.rest[M*2+1]);m.headBuf=s.createBuffer(),s.bindVertexArray(m.vao),s.bindBuffer(s.ARRAY_BUFFER,m.headBuf),s.bufferData(s.ARRAY_BUFFER,x,s.STATIC_DRAW),s.enableVertexAttribArray(2),s.vertexAttribPointer(2,1,s.FLOAT,!1,0,0)}s.bindVertexArray(null),this.lighting.shadow&&!this.shadow&&(this.shadow=new Wr(s,d))}resize(){let v=this.canvas,s=Math.min(window.devicePixelRatio||1,2),m=Math.round(v.clientWidth*s),w=Math.round(v.clientHeight*s);(v.width!==m||v.height!==w)&&(v.width=m,v.height=w);let x=(this.fit==="cover"?Math.max:Math.min)(m/(a.w*(1+2*this.pad.side)),w/(a.h*(1+this.pad.top))),M=(m-a.w*x)/2,R=(w-a.h*x)/(this.fit==="cover"?2:1);this.scale=[2*x/m,-2*x/w],this.offset=[-1+2*M/m,1-2*R/w],this.pxScale=x,this.pxOff=[M,R]}draw(v){let s=this.gl;this.resize(),s.viewport(0,0,this.canvas.width,this.canvas.height),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT);let m=this.lighting.enabled,w=m&&this.lighting.shadow;w&&this.shadow.begin(this.canvas.width,this.canvas.height);let x=m?this.lit:this.main;if(this.current=x,s.useProgram(x.prog),m){let M=this.lighting;s.uniform1i(x.u.uNormal,1),s.uniform3f(x.u.uLight,M.x,M.y,M.z),s.uniform3f(x.u.uLightColor,(M.color>>16&255)/255,(M.color>>8&255)/255,(M.color&255)/255),s.uniform3f(x.u.uAmbientColor,(M.ambientColor>>16&255)/255,(M.ambientColor>>8&255)/255,(M.ambientColor&255)/255),s.uniform4f(x.u.uLighting,M.strength,M.intensity,M.ambient,M.reach),s.uniform4f(x.u.uSurface,M.softness,M.specular,M.rim,M.detail),s.uniform1f(x.u.uAspect,this.canvas.width/this.canvas.height),s.uniform1i(x.u.uCel,M.mode==="cel"?1:0),s.uniformMatrix3fv(x.u.uHeadRotation,!1,Gl(v.angleX??0,v.angleY??0,v.angleZ??0,t.head.maxRoll))}s.uniform2fv(x.u.uScale,this.scale),s.uniform2fv(x.u.uOffset,this.offset),s.uniform1i(x.u.uTex,0),s.uniform4fv(x.u.uEyeBox,n.flatMap(M=>[M.x0,M.x1,0,0])),s.uniform1fv(x.u.uEyeTop,n.flatMap(M=>M.top)),s.uniform1fv(x.u.uEyeBot,n.flatMap(M=>M.bot)),s.uniform4fv(x.u.uEyeState,v.eyes),s.uniform4f(x.u.uMouth,r.cx,r.cy,r.angle,r.halfLen),s.uniform4f(x.u.uMouthState,v.mouthOpen,v.mouthForm,r.bow,0),s.uniform4f(x.u.uCheeks,i[0][0],i[0][1],i[1][0],i[1][1]),s.uniform1f(x.u.uCheek,v.cheek),s.activeTexture(s.TEXTURE0);for(let M of this.layers)!M.visible||M.overlay||this.drawLayer(M,M.alpha??1);if(this.original&&v.originalAlpha>0&&this.drawLayer(this.original,v.originalAlpha),w&&this.shadow.composite(this.lighting),v.showMesh){let M=this.line;s.useProgram(M.prog),s.uniform2fv(M.u.uScale,this.scale),s.uniform2fv(M.u.uOffset,this.offset);for(let R of this.layers)!R.visible||R.overlay||(s.bindVertexArray(R.vao),s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,R.lineBuf),s.uniform4fv(M.u.uColor,R.color),s.drawElements(s.LINES,R.mesh.lines.length,s.UNSIGNED_INT,0),s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,R.triBuf));v.joints?.length&&this.drawPoints(v.joints),s.bindVertexArray(null)}}drawLayer(v,s){let m=this.gl,w=this.current;m.useProgram(w.prog),m.bindVertexArray(v.vao),m.bindBuffer(m.ARRAY_BUFFER,v.posBuf),m.bufferSubData(m.ARRAY_BUFFER,0,v.mesh.pos),this.lighting.enabled&&(m.activeTexture(m.TEXTURE1),m.bindTexture(m.TEXTURE_2D,v.normal),m.activeTexture(m.TEXTURE0)),m.bindTexture(m.TEXTURE_2D,v.tex),m.uniform4fv(w.u.uRect,v.mesh.rect),m.uniform1i(w.u.uFace,v.faceMode),m.uniform1f(w.u.uAlpha,s),m.drawElements(m.TRIANGLES,v.mesh.tris.length,m.UNSIGNED_INT,0)}drawPoints(v){let s=this.gl,m=this.line;if(!this.pointBuf){this.pointBuf=s.createBuffer(),this.pointVao=s.createVertexArray(),s.bindVertexArray(this.pointVao),s.bindBuffer(s.ARRAY_BUFFER,this.pointBuf);let w=s.getAttribLocation(m.prog,"aPos");s.enableVertexAttribArray(w),s.vertexAttribPointer(w,2,s.FLOAT,!1,0,0)}s.bindVertexArray(this.pointVao),s.bindBuffer(s.ARRAY_BUFFER,this.pointBuf),s.bufferData(s.ARRAY_BUFFER,new Float32Array(v.flat()),s.DYNAMIC_DRAW),s.uniform4f(m.u.uColor,1,.85,.2,1),s.drawArrays(s.POINTS,0,v.length)}toImage(v,s){if(!this.pxOff)return null;let m=this.canvas.width/this.canvas.clientWidth;return[(v*m-this.pxOff[0])/this.pxScale,(s*m-this.pxOff[1])/this.pxScale]}}return{Renderer:g,buildGrid:f}}function Vl(e,t){let{applyHead:a,applyBody:n,TASSELS:r,tasselAnchor:i}=e,o=(t.strands??[]).map(s=>{if(s.nodes.length===4)return s;let m=Array.from({length:4},(w,x)=>{let M=x/3*(s.nodes.length-1),R=Math.min(s.nodes.length-2,Math.floor(M)),H=M-R;return[0,1].map(le=>s.nodes[R][le]+(s.nodes[R+1][le]-s.nodes[R][le])*H)});return{...s,nodes:m}}),p=[0,300,200,140],h=.9,l=7,u={stiff:1.7,damp:1.6,couple:.85,reach:.9,bind:4},c=Math.min(6,o.filter(s=>s.name.startsWith("bang")).length),d={freq:.7,zeta:.22,hang:.85,inertia:.32,wind:.03,max:.55,smooth:6},y=(s,m)=>[s[0]*Math.cos(m)-s[1]*Math.sin(m),s[0]*Math.sin(m)+s[1]*Math.cos(m)],f=(s,m)=>{let w=Math.hypot(s[0],s[1]);if(w<1e-6)return s;let x=m*Math.tanh(w/m)/w;return[s[0]*x,s[1]*x]},g=Object.fromEntries(Object.entries(t.buns??{}).map(([s,m])=>[s,{at:[m.cx,m.cy],k:260,c:11,hang:3,max:4}])),b=(s,m)=>{let w=Math.hypot(s[0],s[1]);w>m&&(s[0]*=m/w,s[1]*=m/w)};class v{constructor(){this.gain=1,this.out={gain:1,bunL:[0,0],bunR:[0,0]},this.hair={};for(let m of Object.keys(g))this.hair[m]={p:null,v:[0,0]},this.out[m]=[0,0];this.strands=o.map(()=>({p:null,v:[[0,0],[0,0],[0,0],[0,0]]})),this.out.strands=o.map(()=>[[0,0],[0,0],[0,0],[0,0]]),this.chains=r.map(m=>{let w=m.tip[0]-m.pivot[0],x=m.tip[1]-m.pivot[1],M=Math.hypot(w,x),R=[w/M,x/M];return{t:m,dir:R,L1:M*m.split,L2:M*(1-m.split),pts:null,prev:null,phi:[0,0],anchor:[0,0]}}),this.time=0}hairAnchor(m,w){let x=[m[0],m[1]];return a(x,1,w),n(x,m[1],w),x}step(m,w){e.stepBody?.(m,w);let x=Math.max(1,Math.ceil(w/(1/240))),M=Math.min(w,.05)/x,R=-m.angleZ/30*t.head.maxRoll-m.bodyAngleZ/10*t.body.maxRoll,H=this.gain;o.forEach((D,Z)=>{let E=this.strands[Z],$=this.out.strands[Z],z=D.nodes.map(k=>this.hairAnchor(k,m));E.p||(E.p=z.map(k=>[...k]));let q=Z*1.7;for(let k=0;k<x;k++){let X=this.time+k*M;for(let Y=1;Y<4;Y++){let O=Math.hypot(D.nodes[Y][0]-D.nodes[0][0],D.nodes[Y][1]-D.nodes[0][1]),J=(Math.sin(X*1.3)*.5+Math.sin(X*3.1)*.3+Math.sin(X*4.7+q)*.2)*D.max*.1*Y/3,U=[E.p[Y-1][0]-z[Y-1][0],E.p[Y-1][1]-z[Y-1][1]],B=z[Y][0]+U[0]*h*u.couple-Math.sin(R)*O*.12+J,W=z[Y][1]+U[1]*h*u.couple,V=p[Y]*D.k*u.stiff/Math.max(.35,H),G=l*u.damp*Math.sqrt(u.stiff)/Math.max(.5,Math.sqrt(H)),ee=E.v[Y],oe=E.p[Y];ee[0]+=(V*(B-oe[0])-G*ee[0])*M,ee[1]+=(V*(W-oe[1])-G*ee[1])*M,oe[0]+=ee[0]*M,oe[1]+=ee[1]*M}E.p[0]=[...z[0]]}for(let k=0;k<4;k++){let X=[E.p[k][0]-z[k][0],E.p[k][1]-z[k][1]];$[k]=f(X,Math.max(.5,D.max*u.reach*Math.max(1,H)*k/3))}});for(let[D,Z]of Object.entries(g)){let E=this.hair[D],$=this.hairAnchor(Z.at,m),z=Math.sin(this.time*1.3+Z.at[0]*.01)*.6+Math.sin(this.time*2.9+Z.at[1]*.02)*.4,q=$[0]-Math.sin(R)*Z.hang+z*Z.max*.12,k=$[1];E.p||(E.p=[q,k]);let X=Z.k/Math.max(.35,H),Y=Z.c/Math.max(.5,Math.sqrt(H));for(let J=0;J<x;J++)E.v[0]+=(X*(q-E.p[0])-Y*E.v[0])*M,E.v[1]+=(X*(k-E.p[1])-Y*E.v[1])*M,E.p[0]+=E.v[0]*M,E.p[1]+=E.v[1]*M;let O=[E.p[0]-$[0],E.p[1]-$[1]];b(O,Z.max*Math.max(1,H)),this.out[D]=O}this.out.gain=1;let le=this.out.strands;for(let D=0;D<u.bind;D++)for(let Z=1;Z<4;Z++){let E=le.slice(0,c).map($=>[...$[Z]]);for(let $=0;$<c;$++){let z=E[Math.max(0,$-1)],q=E[Math.min(c-1,$+1)];for(let k of[0,1])le[$][Z][k]=E[$][k]*.5+(z[k]+q[k])*.25}}for(let D of this.chains){let Z=i(D.t,m,this.out,[0,0]);D.st||(D.st={th:[0,0],w:[0,0],pos:[...Z],vel:[0,0],acc:[0,0]});let E=D.st,$=d,z=[(Z[0]-E.pos[0])/Math.max(w,.001),(Z[1]-E.pos[1])/Math.max(w,.001)],q=1-Math.exp(-w*$.smooth),k=[(z[0]-E.vel[0])/Math.max(w,.001),(z[1]-E.vel[1])/Math.max(w,.001)];E.acc=[E.acc[0]+(k[0]-E.acc[0])*q,E.acc[1]+(k[1]-E.acc[1])*q],E.vel=[E.vel[0]+(z[0]-E.vel[0])*q,E.vel[1]+(z[1]-E.vel[1])*q],E.pos=[...Z];let X=[-D.dir[1],D.dir[0]],Y=-(E.acc[0]*X[0]+E.acc[1]*X[1])/(D.L1+D.L2)*$.inertia,O=(Math.sin(this.time*.9+D.t.pivot[0])*.6+Math.sin(this.time*.37+D.t.pivot[1])*.4)*$.wind,J=-R*$.hang+O,U=2*Math.PI*$.freq/Math.sqrt(Math.max(.4,H)),B=U*1.35;for(let ee=0;ee<x;ee++){let oe=-U*U*(E.th[0]-J)-2*$.zeta*U*E.w[0]+Y;E.w[0]+=oe*M,E.th[0]+=E.w[0]*M;let ge=-B*B*(E.th[1]-E.th[0])-2*$.zeta*B*E.w[1]+Y*.4+oe*.5;E.w[1]+=ge*M,E.th[1]+=E.w[1]*M}E.th[0]=Math.max(-.55,Math.min($.max,E.th[0])),E.th[1]=Math.max(-.55*1.4,Math.min($.max*1.4,E.th[1])),D.phi=[E.th[0],E.th[1]];let W=y(D.dir,E.th[0]),V=y(D.dir,E.th[1]),G=[Z[0]+W[0]*D.L1,Z[1]+W[1]*D.L1];D.pts=[[...Z],G,[G[0]+V[0]*D.L2,G[1]+V[1]*D.L2]],D.anchor=Z}return this.time+=w,this.out}}return{Physics:v}}var Zo=(e,t)=>e.reduce((a,n,r)=>a+n*t[r],0);function Zl(e,t){let a=t.length,n=Array.from({length:a},()=>Array(a).fill(0));for(let o=0;o<a;o++)for(let p=0;p<=o;p++){let h=e[o][p];for(let l=0;l<p;l++)h-=n[o][l]*n[p][l];n[o][p]=o===p?Math.sqrt(Math.max(1e-18,h)):h/n[p][p]}let r=[],i=[];for(let o=0;o<a;o++)r[o]=(t[o]-Zo(n[o].slice(0,o),r))/n[o][o];for(let o=a-1;o>=0;o--){let p=r[o];for(let h=o+1;h<a;h++)p-=n[h][o]*i[h];i[o]=p/n[o][o]}return i}function Kl(e){let t=e.map(r=>[...r]),a=t.length,n=t.map((r,i)=>t.map((o,p)=>+(i===p)));for(let r=0;r<100*a*a;r++){let i=0,o=1,p=0;for(let f=0;f<a;f++)for(let g=f+1;g<a;g++)Math.abs(t[f][g])>p&&(p=Math.abs(t[f][g]),i=f,o=g);if(p<1e-12)break;let h=.5*Math.atan2(2*t[i][o],t[o][o]-t[i][i]),l=Math.cos(h),u=Math.sin(h),c=t[i][i],d=t[o][o],y=t[i][o];for(let f=0;f<a;f++)if(f!==i&&f!==o){let g=t[f][i],b=t[f][o];t[f][i]=t[i][f]=l*g-u*b,t[f][o]=t[o][f]=u*g+l*b}t[i][i]=l*l*c-2*u*l*y+u*u*d,t[o][o]=u*u*c+2*u*l*y+l*l*d,t[i][o]=t[o][i]=0;for(let f=0;f<a;f++){let g=n[f][i],b=n[f][o];n[f][i]=l*g-u*b,n[f][o]=u*g+l*b}}return{values:t.map((r,i)=>r[i]),vectors:n}}function Jl(e,t,a,n=1){let r=e.map((c,d)=>e.slice(d).reduce((y,f)=>y+f,0)),i=e.map((c,d)=>e.map((y,f)=>r[Math.max(d,f)]*c*y)),o=e.map((c,d)=>t*r[d]*c),p=o.map(Math.sqrt),h=Kl(i.map((c,d)=>c.map((y,f)=>y/p[d]/p[f]))),l=h.values.indexOf(Math.max(...h.values)),u=e.map((c,d)=>e.map((y,f)=>p[d]*p[f]*h.values.reduce((g,b,v)=>g+h.vectors[d][v]*h.vectors[f][v]*2*a*Math.sqrt(b)*(v===l?1:n),0)));return{lengths:e,mass:r,coefficient:i,stiffness:o,damping:u,frequencies:h.values.map(c=>1/Math.sqrt(c)/(2*Math.PI)).sort((c,d)=>c-d),angles:e.map(()=>0),velocities:e.map(()=>0)}}function $r(e,t=e.angles,a=e.velocities){let n=e.stiffness.reduce((r,i,o)=>r+i*(1-Math.cos(t[o])),0);for(let r=0;r<t.length;r++)for(let i=0;i<t.length;i++)n+=.5*e.coefficient[r][i]*Math.cos(t[r]-t[i])*a[r]*a[i];return n}function Ql(e,t,a=0,n=1){let r=e.angles,i=e.velocities,o=e.coefficient.map((u,c)=>u.map((d,y)=>d*Math.cos(r[c]-r[y]))),p=r.map((u,c)=>Zo(o[c],i)+t*(-e.stiffness[c]*n*Math.sin(u)-a*e.mass[c]*e.lengths[c]*Math.cos(u)-e.coefficient[c].reduce((d,y,f)=>d+y*Math.sin(u-r[f])*i[f]*i[f],0))),h=Zl(o.map((u,c)=>u.map((d,y)=>d+t*e.damping[c][y])),p),l=r.map((u,c)=>u+t*h[c]);if(a===0&&n===1){let u=$r(e),c=$r(e,l,h.map(()=>0)),d=$r(e,l,h);if(d>u)if(c>u)l=[...r],h=i.map(y=>y*.999);else{let y=Math.sqrt(Math.max(0,(u-c)/Math.max(1e-30,d-c)));h=h.map(f=>f*y)}}e.angles=l,e.velocities=h}var Ko=Object.freeze({responseGain:1,swing:1,stiffness:1,damping:1,follow:.85,cohesion:3,wind:.05,max:20}),Jo=Object.freeze({tierGain:1,highModeDamping:1});function ep(e){if(!e||typeof e!="object"||Array.isArray(e))throw new TypeError("Expected cloth tuning");for(let[t,a]of Object.entries(e)){if(!Object.hasOwn(Ko,t)&&!Object.hasOwn(Jo,t))throw new RangeError(`Unknown cloth tuning: ${t}`);if(typeof a!="number"||!Number.isFinite(a))throw new RangeError(`${t}: expected a finite number`);if(["tierGain","highModeDamping","responseGain","swing","stiffness","damping","max"].includes(t)&&a<=0)throw new RangeError(`${t}: must be positive`);if(["follow","wind"].includes(t)&&(a<0||t==="follow"&&a>1))throw new RangeError(`${t}: out of range`);if(t==="cohesion"&&(!Number.isInteger(a)||a<0||a>8))throw new RangeError("cohesion: expected an integer from 0 to 8")}}function Ro(e,t){let a=[0];for(let r=1;r<e.length;r++)a.push(a[r-1]+Math.hypot(e[r][0]-e[r-1][0],e[r][1]-e[r-1][1]));let n=a.at(-1);return Array.from({length:t},(r,i)=>{let o=n*i/(t-1),p=1;for(;p<e.length-1&&a[p]<o;)p++;let h=(o-a[p-1])/Math.max(1e-9,a[p]-a[p-1]);return[0,1].map(l=>e[p-1][l]+(e[p][l]-e[p-1][l])*h)})}function tp(e,t){let{baseWeights:a,deformBase:n}=e,r={bounceHz:2.6,zeta:.25},i=t.legs?.8/((Math.hypot(...t.legs.left.ankle.map((d,y)=>d-t.legs.left.hip[y]))+Math.hypot(...t.legs.right.ankle.map((d,y)=>d-t.legs.right.hip[y])))/2):1.6/t.image.height,o=.8,p=(t.cloth??[]).map(d=>{let y=Go(d),f=y.custom?y.cols:d.columns??8,g=y.custom?y.rows:d.rows??5,b=Ro(d.waist,f),v=Ro(d.hem,f),s=new Float64Array(g*f*2);for(let w=0;w<g;w++)for(let x=0;x<f;x++){let M=w/(g-1),R=(w*f+x)*2;s[R]=b[x][0]+(v[x][0]-b[x][0])*M,s[R+1]=b[x][1]+(v[x][1]-b[x][1])*M}y.custom&&s.set(y.rest);let m=Array.from({length:f},(w,x)=>{let M=x*2,R=((g-1)*f+x)*2;return!y.custom&&Math.hypot(s[R]-s[M],s[R+1]-s[M+1])<=1});return{grid:y,pinned:m,pendulums:[],systemKey:null,c:d,gravity:9.80665/(d.scale===void 0?i:d.scale/1e3),tuning:Object.fromEntries(Object.entries({...Ko,...Jo}).map(([w,x])=>[w,d[w]??x])),cols:f,rows:g,rest:s,top:y.custom?y.top:b,weights:(y.custom?y.top:b).map(([w,x])=>a(w,x,0)),target:new Float64Array(s.length),previous:null,pivotVelocity:new Float64Array(f*2),angle:new Float64Array(f),angularVelocity:new Float64Array(f),lowerAngle:new Float64Array(f),lowerAngularVelocity:new Float64Array(f),bounce:new Float64Array(f),bounceVelocity:new Float64Array(f),out:Float64Array.from(s),physicalOut:Float64Array.from(s),parent:null,parentLoc:null,meshes:[]}}),h=Object.fromEntries(p.map(d=>[d.c.name,d]));function l(d,y,f){let g=d.grid.custom||d.pinned.some(Boolean),b=null;for(let v=0;v<d.rows-1;v++)for(let s=0;s<d.cols-1;s++){let m=[(v*d.cols+s)*2,(v*d.cols+s+1)*2,((v+1)*d.cols+s+1)*2,((v+1)*d.cols+s)*2],[w,x,M,R,H,le,D,Z]=m.flatMap(q=>[d.rest[q],d.rest[q+1]]),E=.5,$=.5;for(let q=0;q<10;q++){let k=w*(1-E)*(1-$)+M*E*(1-$)+H*E*$+D*(1-E)*$-y,X=x*(1-E)*(1-$)+R*E*(1-$)+le*E*$+Z*(1-E)*$-f,Y=(M-w)*(1-$)+(H-D)*$,O=(R-x)*(1-$)+(le-Z)*$,J=(D-w)*(1-E)+(H-M)*E,U=(Z-x)*(1-E)+(le-R)*E,B=Y*U-O*J;if(Math.abs(B)<1e-9)break;E-=(k*U-X*J)/B,$-=(Y*X-O*k)/B}let z=Math.max(0,-E,E-1)+Math.max(0,-$,$-1);if(g){let q=Math.max(0,Math.min(1,E)),k=Math.max(0,Math.min(1,$)),X=w*(1-q)*(1-k)+M*q*(1-k)+H*q*k+D*(1-q)*k,Y=x*(1-q)*(1-k)+R*q*(1-k)+le*q*k+Z*(1-q)*k;z=Math.hypot(X-y,Y-f)}(!b||z<b.miss)&&(b={q:m,s:E,t:$,miss:z})}if(b.s=Math.min(g?1:4,Math.max(g?0:-3,b.s)),b.t=Math.min(g?1:4,Math.max(g?0:-3,b.t)),g){let v=[0,0];u(d.rest,b,v),b.offset=[y-v[0],f-v[1]]}return b}function u(d,y,f){let{q:g,s:b,t:v}=y,s=[(1-b)*(1-v),b*(1-v),b*v,(1-b)*v];f[0]=y.offset?.[0]??0,f[1]=y.offset?.[1]??0;for(let m=0;m<4;m++)f[0]+=d[g[m]]*s[m],f[1]+=d[g[m]+1]*s[m];return f}for(let d of p)d.c.parent&&(d.parent=h[d.c.parent],d.parentLoc=d.top.map(([y,f])=>l(d.parent,y,f)));class c{constructor(){this.gain=1,this.time=0}setTuning(y,f){if(ep(f),y!==null&&!Object.hasOwn(h,y))throw new RangeError(`Unknown cloth: ${y}`);for(let g of p)(y===null||g.c.name===y)&&Object.assign(g.tuning,f)}attach(y,f){let g=h[y],b=[];for(let v=0;v<f.rest.length;v+=2)b.push(l(g,f.rest[v],f.rest[v+1]));g.meshes.push({mesh:f,locs:b})}step(y,f,g){if(f<0)return;let b=Math.min(f,.05),v=Math.max(1,Math.ceil(b*240)),s=b/v,m=[0,0];for(let w of p){let{cols:x,rows:M,rest:R,target:H,out:le,angle:D,angularVelocity:Z,lowerAngle:E,lowerAngularVelocity:$,bounce:z,bounceVelocity:q}=w,{stiffness:k,damping:X,max:Y,swing:O,follow:J,cohesion:U,wind:B,responseGain:W,tierGain:V,highModeDamping:G}=w.tuning,ee=this.gain*(W??1),oe=new Float64Array(x*2),ge=new Float64Array(x*2),N=new Float64Array(x*2);for(let C=0;C<x;C++){w.parent?u(w.parent.physicalOut,w.parentLoc[C],m):n(w.top[C][0],w.top[C][1],w.weights[C],y,g,m),oe[C*2]=m[0],oe[C*2+1]=m[1],w.parent&&u(w.parent.out,w.parentLoc[C],m),ge[C*2]=m[0],ge[C*2+1]=m[1];for(let j=0;j<2;j++){let ne=C*2+j,P=w.previous&&b>0?(oe[ne]-w.previous[ne])/b:0;N[ne]=b>0?(P-w.pivotVelocity[ne])/b:0,w.pivotVelocity[ne]=P}for(let j=0;j<M;j++){let ne=(j*x+C)*2;H[ne]=R[ne]+m[0]-w.top[C][0],H[ne+1]=R[ne+1]+m[1]-w.top[C][1]}}w.previous=oe;let A=O*Math.sqrt(k),L=2*Math.PI*r.bounceHz;if(w.grid.custom){let C=`${A}:${X}:${G}`;if(w.systemKey!==C){let re=w.pendulums;w.pendulums=w.grid.lengths.map((T,_)=>{let K=w.grid.joints[_],ie=Jl(K.slice(1).map((ce,me)=>(ce-K[me])*T*o),w.gravity*A**2,r.zeta*X,G);return re[_]&&(ie.angles=re[_].angles,ie.velocities=re[_].velocities),ie}),w.systemKey=C}let j=Math.max(...w.pendulums.flatMap(re=>re.frequencies)),ne=Math.max(v,Math.ceil(b*j*32)),P=b/ne;for(let re=0;re<ne;re++){let T=this.time+(re+1)*P,_=(Math.sin(T*1.1)*.6+Math.sin(T*2.3)*.4)*Y*B;for(let K=0;K<x;K++){let ie=N[K*2+1],ce=Math.max(w.gravity*.1,w.gravity-ie),me=Math.max(-8*w.gravity,Math.min(8*w.gravity,N[K*2]))-ce*_/w.grid.lengths[K];Ql(w.pendulums[K],P,me,ce/w.gravity),q[K]+=(-(L**2)*z[K]-2*L*q[K]-ie*.15)*P,z[K]+=q[K]*P}}for(let re=0;b>0&&re<U;re++)for(let T of["angles","velocities"]){let _=w.pendulums.map(K=>[...K[T]]);w.pendulums.forEach((K,ie)=>{K[T]=_[ie].map((ce,me)=>.5*ce+.25*(_[Math.max(0,ie-1)][me]+_[Math.min(x-1,ie+1)][me]))})}let ae=(re,T,_,K=1)=>{for(let ie=0;ie<x;ie++){let ce=w.grid.joints[ie],me=w.grid.seams[ie],xe=w.grid.lengths[ie],we=Y*.1*Math.tanh(z[ie]*_/(Y*.1)),ye=2*Math.asin(Math.min(.95,(Y-Math.abs(we))/(2*xe))),ze=w.pendulums[ie].angles[0],ke=w.pendulums[ie].angles.map(be=>{let Le=K===1?be:ze+(be-ze)*K;return ye*Math.tanh(Le*_/ye)}),te=[Array.from(T.slice(ie*2,ie*2+2))];for(let be=0;be<ke.length;be++){let Le=_a(me,ce[be]),Ae=_a(me,ce[be+1]),je=Ae[0]-Le[0],Ie=Ae[1]-Le[1],Ge=ke[be];te.push([te[be][0]+je*Math.cos(Ge)+Ie*Math.sin(Ge),te[be][1]-je*Math.sin(Ge)+Ie*Math.cos(Ge)])}for(let be=0;be<M;be++){let Le=w.grid.fractions[ie][be],Ae=0;for(;Ae<ke.length-1&&Le>ce[Ae+1]+1e-9;)Ae++;let je=_a(me,ce[Ae]),Ie=_a(me,Le),Ge=(Le-ce[Ae])/(ce[Ae+1]-ce[Ae]),et=ke[Ae]*(1-.1*(1-J)*(1-Ge)),yt=Ie[0]-je[0],tt=Ie[1]-je[1],dt=(be*x+ie)*2;re[dt]=te[Ae][0]+yt*Math.cos(et)+tt*Math.sin(et),re[dt+1]=te[Ae][1]-yt*Math.sin(et)+tt*Math.cos(et)+we*Le}}};ae(w.physicalOut,oe,1),ae(le,ge,ee,V);continue}for(let C=0;C<v;C++){let j=this.time+(C+1)*s,ne=(Math.sin(j*1.1)*.6+Math.sin(j*2.3)*.4)*Y*B;for(let P=0;P<x;P++){if(w.pinned[P])continue;let ae=P*2,re=((M-1)*x+P)*2,T=Math.max(1,Math.hypot(R[re]-R[ae],R[re+1]-R[ae+1])),_=Math.max(w.gravity*.1,w.gravity-N[ae+1]),K=o*T/2,ie=_/K*A*A,ce=Math.sqrt(ie),me=r.zeta*X,xe=ce*Math.sqrt(2-Math.SQRT2),we=ce*Math.sqrt(2+Math.SQRT2),ye=2*me*xe*we/(xe+we),ze=2*me/(xe+we),ke=D[P]-E[P],te=Math.cos(ke),be=Math.sin(ke),Le=Z[P],Ae=$[P],je=(Math.max(-8*w.gravity,Math.min(8*w.gravity,N[ae]))-_*ne/T)/K,Ie=ye*(2*Le+te*Ae)+ze*2*ie*Le,Ge=ye*(te*Le+Ae)+ze*ie*Ae,et=-2*ie*Math.sin(D[P])-be*Ae*Ae-2*je*Math.cos(D[P])-Ie,yt=-ie*Math.sin(E[P])+be*Le*Le-je*Math.cos(E[P])-Ge,tt=2-te*te;Z[P]+=(et-te*yt)/tt*s,$[P]+=(2*yt-te*et)/tt*s,D[P]+=Z[P]*s,E[P]+=$[P]*s,q[P]+=(-L*L*z[P]-2*L*q[P]-N[ae+1]*.15)*s,z[P]+=q[P]*s}}for(let C=0;b>0&&C<U;C++)for(let j of[D,Z,E,$]){let ne=j.slice();for(let P=0;P<x;P++)j[P]=w.pinned[P]?0:ne[P]*.5+(ne[Math.max(0,P-1)]+ne[Math.min(x-1,P+1)])*.25}let F=(C,j,ne)=>{for(let P=0;P<x;P++){let ae=P*2,re=((M-1)*x+P)*2;if(w.pinned[P]){for(let ke=0;ke<M;ke++){let te=(ke*x+P)*2;C[te]=R[te]+j[ae]-R[ae],C[te+1]=R[te+1]+j[ae+1]-R[ae+1]}continue}let T=Math.max(1,Math.hypot(R[re]-R[ae],R[re+1]-R[ae+1])),_=Y*.1*Math.tanh(z[P]*ne/(Y*.1)),K=2*Math.asin(Math.min(.95,(Y-Math.abs(_))/(2*T))),ie=K*Math.tanh(D[P]*ne/K),ce=K*Math.tanh(E[P]*ne/K),me=.1*(1-J),xe=(R[re]-R[ae])/2,we=(R[re+1]-R[ae+1])/2,ye=j[ae]+xe*Math.cos(ie)+we*Math.sin(ie),ze=j[ae+1]-xe*Math.sin(ie)+we*Math.cos(ie);for(let ke=0;ke<M;ke++){let te=ke/(M-1),be=(ke*x+P)*2,Le=te<=.5,Ae=Le?te*2:(te-.5)*2,je=(Le?ie:ce)*(1-me+me*Ae),Ie=Math.cos(je),Ge=Math.sin(je),et=xe*Ae,yt=we*Ae;C[be]=(Le?j[ae]:ye)+et*Ie+yt*Ge,C[be+1]=(Le?j[ae+1]:ze)-et*Ge+yt*Ie+_*te}}};F(w.physicalOut,oe,1),F(le,ge,ee)}this.time+=b}deform(){let y=[0,0];for(let f of p)for(let{mesh:g,locs:b}of f.meshes)for(let v=0;v<b.length;v++)u(f.out,b[v],y),g.pos[v*2]=y[0],g.pos[v*2+1]=y[1]}get grids(){return p.map(y=>({name:y.c.name,cols:y.cols,rows:y.rows,nodes:y.out}))}}return{Cloth:c,garments:p}}function ap(e,t){let{baseWeights:a,deformBase:n,MOUTH:r}=e,i=(x,M,R)=>{let H=Math.min(1,Math.max(0,(R-x)/(M-x)));return H*H*(3-2*H)},o=t.mouth.area,p={a:{sprite:"mouth_a",ref:.9,width:1},aHalf:{sprite:"mouth_a_half",ref:.55,width:1},i:{sprite:"mouth_i",ref:.55,width:1},e:{sprite:"mouth_a_half",ref:.65,width:1.06},o:{sprite:"mouth_o",ref:.75,width:1},u:{sprite:"mouth_o",ref:.75,width:.78}},h=.16,l=["angry","sad"];function u(x,M){let R=(D,Z,E)=>D>=Z-(M?.07:0)&&D<E+(M?.07:0),H=[["i",-9,-.55],["e",-.55,-.2],["a",-.2,.35],["o",.35,.75],["u",.75,9]],le=M&&H.find(D=>D[0]===M||M==="aHalf"&&D[0]==="a");return le&&R(x,le[1],le[2])?le[0]:H.find(D=>x>=D[1]&&x<D[2])[0]}let c=.75,d=.3,y=.06,f=["sad","surprise"];function g(x,M,R=null){return R&&x>=d?R:x>=c?null:x<d?M>=.5?"eyes_smile":"eyes_closed":"eyes_half"}function b(x,M,R=null){if(x<h)return null;let H=u(M,R);return H==="a"?x>=.6?"a":"aHalf":H}function v(x){return r.cy+(x-r.cx)*Math.tan(r.angle)}function s(){return o.cx}function m(x,M){let R=Math.cos(-o.angle),H=Math.sin(-o.angle),le=x-o.cx,D=M-o.cy,Z=(le*R-D*H)/o.rx,E=(le*H+D*R)/o.ry;return 1-i(.55,.95,Math.hypot(Z,E))}function w(x,M,R,H,le){let D={},Z=B=>B.startsWith("eyes_closed")||B.startsWith("eyes_smile"),E=B=>l.some(W=>B===`mouth_${W}`),$=B=>Z(B)?1:B.startsWith("eyes_")?0:E(B)?2:3,z=Object.entries(M.layers).sort((B,W)=>$(B[0])-$(W[0]));for(let[B,W]of z){let V=H(W,t.mesh.spriteCell,le(R[B]),R[B].width),G=[],ee=[];for(let N=0;N<V.rest.length/2;N++){let A=V.rest[N*2],L=V.rest[N*2+1];G.push(a(A,L,0)),ee.push(B.startsWith("mouth")?m(A,L):0)}let oe=B==="eyes_half_0"?0:B==="eyes_half_1"?1:void 0,ge=x.addLayer(B,R[B],V,{color:[.4,1,.8,.6],halfEye:oe});ge.visible=!1,D[B]={mesh:V,W:G,inner:ee,layer:ge}}let q=[0,1].map(B=>!!(D[`eyes_closed_${B}`]&&D[`eyes_half_${B}`])),k=Object.values(p).some(B=>D[B.sprite]),X=(B,W)=>(B==="eyes_smile"&&!D[`eyes_smile_${W}`]&&(B="eyes_closed"),B==="open"||D[`${B}_${W}`]?B:"open"),Y=[0,0],O=null,J=[0,1].map(()=>({cur:"open",prev:"open",t:1}));function U(B,W,V,G,ee=1){let oe=B.mesh.rest,ge=B.mesh.pos;for(let N=0;N<B.W.length;N++){let A=oe[N*2],L=oe[N*2+1],F=B.inner[N];if(F>0){let C=v(A);L=C+(L-C)*(1+(G-1)*F),A=s()+(A-s())*(1+(ee-1)*F)}n(A,L,B.W[N],W,V,Y),ge[N*2]=Y[0],ge[N*2+1]=Y[1]}}return{update(B,W,V=1/60,G=null){for(let L of Object.values(D))L.layer.visible=!1;let ee=[!1,!1];[[B.eyeROpen,B.eyeSmile],[B.eyeLOpen,B.eyeSmileL??B.eyeSmile]].forEach(([L,F],C)=>{let j=J[C],ne=f.includes(G)&&D[`eyes_${G}_${C}`]?`eyes_${G}`:null,P=X(g(L,F,ne)??"open",C);P!==j.cur&&(j.prev=j.cur,j.cur=P,j.t=0),j.t=V>0?Math.min(1,j.t+V/y):1;let ae=i(0,1,j.t),re=(_,K)=>{if(_==="open"||K<=.001)return;let ie=D[`${_}_${C}`];ie&&(ie.layer.visible=!0,ie.layer.alpha=K,U(ie,B,W,1))},T=_=>_==="open"?-1:Z(_)?1:0;j.t>=1?re(j.cur,1):T(j.cur)>T(j.prev)?(re(j.prev,1),re(j.cur,ae)):(re(j.cur,1),re(j.prev,1-ae)),ee[C]=j.cur!=="open"&&ae>=.999});let oe=b(B.mouthOpen,B.mouthForm,O);O=oe;let ge=oe&&p[oe],N=ge&&D[ge.sprite],A=l.includes(G)&&D[`mouth_${G}`];if(A&&(!N||B.mouthOpen<h+.04)&&(A.layer.visible=!0,A.layer.alpha=1,U(A,B,W,1)),N){N.layer.visible=!0,N.layer.alpha=i(h,h+.04,B.mouthOpen);let L=Math.min(1.1,Math.max(.5,B.mouthOpen/ge.ref));U(N,B,W,L,ge.width)}return{eyes:ee,mouth:oe,mouthDrawn:k&&(!ge||!!N)}},eyesDrawn:q}}return{createSprites:w,mouthShape:b,eyeSprite:g}}var Bo={angry:"angry",angryTalk:"angry",sad:"sad",sadTalk:"sad",surprise:"surprise",surprisedTalk:"surprise"};function np(e,t){return e&&e!=="neutral"?Bo[e]??null:(t&&Bo[t])??null}function rp(e,t,a,n=6){let r=t,i=a,o=-1,p=-1;for(let u=0;u<a;u++){let c=u*t;for(let d=0;d<t;d++)e[c+d]>3&&(d<r&&(r=d),d>o&&(o=d),u<i&&(i=u),u>p&&(p=u))}if(o<0)return null;let h=Math.max(0,r-n),l=Math.max(0,i-n);return[h,l,Math.min(t,o+1+n)-h,Math.min(a,p+1+n)-l]}function ip(e,t,a,n,r,i,o=16,p,h,l){let u=new Map;for(let c of t.overlays){let d=a[c.name];if(p!==void 0&&d.width!==p||h!==void 0&&d.height!==h)throw new Error(`overlay ${c.name}: image size does not match base.png`);let y=r(d),f=rp(y,d.width,d.height);if(!f)continue;let[g,b,v,s]=f,m=new Uint8Array(v*s);for(let R=0;R<s;R++)m.set(y.subarray((b+R)*d.width+g,(b+R)*d.width+g+v),R*v);let w=n(f,o,m,v),x=[];for(let R=0;R<w.rest.length;R+=2){let H=i(w.rest[R],w.rest[R+1],0);x.push({...H,brow:0,jaw:0})}let M=e.addLayer(`overlay_${c.name}`,l(d,f),w);M.visible=!1,u.set(c.name,{mesh:w,weights:x,layer:M})}return{set(c){let d=new Set(c);for(let[y,f]of u)f.layer.visible=d.has(y)},update(c,d,y,f){for(let{mesh:g,weights:b,layer:v}of u.values())if(v.visible)for(let s=0;s<b.length;s++)y(g.rest[s*2],g.rest[s*2+1],b[s],c,d,f),g.pos[s*2]=f[0],g.pos[s*2+1]=f[1]}}}function ei(e){if(!e||typeof e!="object"||Array.isArray(e))throw new TypeError("lipSync: expected an object");let t=e,a={};for(let n of["granularity","openness","closeSpeed"]){let r=t[n];if(r!==void 0){if(typeof r!="number"||!Number.isFinite(r)||r<0||r>1)throw new RangeError(`lipSync.${n}: expected 0\u20131`);a[n]=r}}if(t.preset!==void 0){if(!["calm","default","lively","subtle","big","custom"].includes(t.preset))throw new RangeError("lipSync.preset: expected calm, default, lively, subtle, big or custom");a.preset=t.preset}return a}function $o(e={},t={granularity:.5,openness:.5,closeSpeed:.5}){let a=ei(e);return{granularity:a.granularity??t.granularity,openness:a.openness??t.openness,closeSpeed:a.closeSpeed??t.closeSpeed}}var ka=(e,t,a,n)=>e===.5?a:e<.5?t+(a-t)*e*2:a+(n-a)*(e-.5)*2;function zo(e){return{arm:ka(e.granularity,.2,.6,.9),trigger:ka(e.granularity,.65,.8,.95),relax:ka(e.granularity,1.5,5,12),range:ka(e.granularity,.7,.3,.05),risePower:ka(e.granularity,.05,.3,.8),openness:ka(e.openness,.55,1,1.25),audioRelease:ka(e.closeSpeed,6,32,45),kanaRelease:ka(e.closeSpeed,6,22,45)}}var op=new Set(["angleX","angleY","angleZ","bodyAngleX","bodyAngleZ","armAngle","handAngle","gazeX","gazeY"]),ti={nod:{label:"Nod",dur:1.7,tracks:{angleY:[[0,0],[.32,-13],[.62,2],[.95,-9],[1.3,1],[1.7,0]],angleZ:[[0,0],[.4,-2],[1,-1],[1.7,0]],bodyAngleX:[[0,0],[.5,-1.5],[1.7,0]],eyeSmile:[[0,0],[.3,.45],[1.3,.45],[1.7,0]],eyeOpen:[[0,1],[.3,.72],[1.3,.72],[1.7,1]],mouthOpen:[[0,0],[.3,.12],[1.3,.12],[1.7,0]],mouthForm:[[0,0],[.3,-.6],[1.7,-.3]]}},tilt:{label:"Head tilt",dur:2.6,tracks:{angleZ:[[0,0],[.55,17],[2,15],[2.6,0]],angleX:[[0,0],[.6,8],[2,7],[2.6,0]],angleY:[[0,0],[.6,4],[2.6,0]],bodyAngleZ:[[0,0],[.8,3],[2,3],[2.6,0]],gazeX:[[0,0],[.4,.5],[2.1,.4],[2.6,0]],gazeY:[[0,0],[.4,.35],[2.1,.3],[2.6,0]],browAngle:[[0,0],[.5,-.7],[2.1,-.6],[2.6,0]],browY:[[0,0],[.5,.35],[2.1,.3],[2.6,0]]}},think:{label:"Thinking",dur:3.6,tracks:{angleX:[[0,0],[.7,-11],[3,-9],[3.6,0]],angleY:[[0,0],[.7,9],[3,8],[3.6,0]],angleZ:[[0,0],[.8,6],[3,5],[3.6,0]],gazeX:[[0,0],[.35,-.8],[3.1,-.7],[3.6,0]],gazeY:[[0,0],[.35,.7],[3.1,.6],[3.6,0]],handAngle:[[0,0],[.6,3],[3,3],[3.6,0]],fingerTap:[[0,0],[.9,0],[1.05,1],[1.2,0],[1.4,1],[1.55,0],[1.75,1],[1.9,0],[2.3,0],[2.45,1],[2.6,0],[3.6,0]],browY:[[0,0],[.6,.25],[3,.2],[3.6,0]],browAngle:[[0,0],[.6,-.3],[3,-.3],[3.6,0]],mouthForm:[[0,0],[.6,.4],[3.6,0]]}},giggle:{label:"Chuckle",dur:2.2,tracks:{eyeOpen:[[0,1],[.2,0],[1.8,0],[2.2,1]],eyeSmile:[[0,0],[.2,1],[1.8,1],[2.2,0]],mouthOpen:[[0,0],[.2,.5],[.45,.32],[.7,.55],[.95,.34],[1.2,.5],[1.8,.3],[2.1,0]],mouthForm:[[0,0],[.2,-.8],[2.2,-.2]],blush:[[0,0],[.3,.7],[1.8,.7],[2.2,.1]],angleY:[[0,0],[.2,-5],[.45,-1],[.7,-6],[.95,-2],[1.2,-5],[1.6,-2],[2.2,0]],angleZ:[[0,0],[.3,-6],[1.8,-5],[2.2,0]],bodyAngleZ:[[0,0],[.25,2],[.5,-1],[.75,2],[1,-1],[1.3,1.5],[2.2,0]],browY:[[0,0],[.3,.3],[1.8,.3],[2.2,0]]}},surprise:{label:"Surprise",dur:2,tracks:{angleY:[[0,0],[.12,10],[.5,6],[1.5,5],[2,0]],angleX:[[0,0],[.12,-4],[2,0]],bodyAngleX:[[0,0],[.15,-4],[1.5,-3],[2,0]],eyeOpen:[[0,1],[.1,1.25],[1.5,1.2],[2,1]],browY:[[0,0],[.1,1],[1.5,.9],[2,0]],mouthOpen:[[0,0],[.12,.6],[1.4,.45],[2,0]],mouthForm:[[0,0],[.12,.6],[1.5,.55],[2,0]],armAngle:[[0,0],[.15,-4],[1.5,-3],[2,0]]}},shy:{label:"Shy",dur:3.2,tracks:{angleX:[[0,0],[.6,14],[2.6,12],[3.2,0]],angleY:[[0,0],[.6,-9],[2.6,-8],[3.2,0]],angleZ:[[0,0],[.7,-8],[2.6,-7],[3.2,0]],gazeX:[[0,0],[.3,.8],[1.6,.8],[1.9,-.3],[2.2,.8],[2.8,.6],[3.2,0]],gazeY:[[0,0],[.3,-.5],[2.8,-.4],[3.2,0]],eyeOpen:[[0,1],[.5,.75],[2.7,.75],[3.2,1]],eyeSmile:[[0,0],[.5,.5],[2.7,.5],[3.2,0]],blush:[[0,0],[.8,1],[2.7,1],[3.2,0]],browAngle:[[0,0],[.5,-.6],[2.7,-.5],[3.2,0]],mouthForm:[[0,0],[.5,-.4],[3.2,0]],handAngle:[[0,0],[.8,4],[2.6,4],[3.2,0]]}},no:{label:"Shake head",dur:1.9,tracks:{angleX:[[0,0],[.2,13],[.45,-13],[.7,12],[.95,-10],[1.2,5],[1.5,0]],angleY:[[0,0],[.2,-3],[1.3,-3],[1.9,0]],bodyAngleX:[[0,0],[.3,1.5],[.6,-1.5],[.9,1],[1.3,0]],eyeOpen:[[0,1],[.15,0],[1.4,0],[1.9,1]],eyeSmile:[[0,0],[.15,1],[1.4,1],[1.9,0]],browAngle:[[0,0],[.2,-.5],[1.4,-.5],[1.9,0]]}},wink:{label:"Wink",dur:2,tracks:{angleZ:[[0,0],[.35,-13],[1.5,-12],[2,0]],angleX:[[0,0],[.35,9],[1.5,8],[2,0]],bodyAngleZ:[[0,0],[.5,-2],[1.5,-2],[2,0]],eyeOpenL:[[0,1],[.25,1],[.4,0],[1.4,0],[1.6,1]],eyeSmileL:[[0,0],[.3,1],[1.5,1],[1.7,0]],mouthOpen:[[0,0],[2,0]],mouthForm:[[0,0],[.35,-.8],[2,0]],blush:[[0,0],[.4,.5],[1.6,.5],[2,0]]}},greet:{label:"Greeting",dur:2.6,tracks:{angleY:[[0,0],[.7,-18],[1.2,-17],[1.9,2],[2.6,0]],bodyAngleX:[[0,0],[.8,2],[1.8,0]],bodyAngleZ:[[0,0],[.8,1.5],[2,0]],armAngle:[[0,0],[.8,3],[2,0]],eyeOpen:[[0,1],[.5,0],[1.4,0],[1.8,1]],eyeSmile:[[0,0],[.5,1],[1.6,1],[2.3,.4],[2.6,0]],mouthOpen:[[0,0],[1.6,0],[1.8,.3],[2.3,.2],[2.6,0]],mouthForm:[[0,0],[1.6,-.8],[2.6,-.3]],blush:[[0,0],[1.6,.3],[2.6,0]]}}},ai={lookAround:{label:"Look around",dur:5.2,idle:!0,tracks:{gazeX:[[0,0],[.25,-.85],[1.5,-.8],[1.8,.1],[2.1,.85],[3.4,.8],[3.7,0],[5.2,0]],gazeY:[[0,0],[.25,.15],[1.8,.25],[2.1,.1],[3.7,0],[5.2,0]],angleX:[[0,0],[.7,-20],[1.6,-18],[2.5,19],[3.5,17],[4.4,0],[5.2,0]],angleY:[[0,0],[.7,3],[1.8,5],[2.5,3],[4.4,0]],angleZ:[[0,0],[.8,4],[1.8,0],[2.6,-4],[4.4,0]],bodyAngleX:[[0,0],[1,-4],[2.8,4],[4.6,0]],bodyAngleZ:[[0,0],[1,1.5],[2.8,-1.5],[4.6,0]],handAngle:[[0,0],[1,-2],[2.8,2],[4.6,0]],browY:[[0,0],[.5,.35],[3.6,.3],[4.4,0]],breath:[[0,.2],[.6,.85],[3.6,.7],[4.6,0],[5.2,.1]]}},glance:{label:"Side glance",dur:4.6,idle:!0,tracks:{gazeX:[[0,0],[.18,.9],[2.6,.85],[2.9,.15],[3.2,0],[4.6,0]],gazeY:[[0,0],[.18,.4],[2.6,.35],[3.2,0]],angleX:[[0,0],[.6,13],[2.6,11],[3.6,0]],angleY:[[0,0],[.6,6],[2.6,5],[3.6,0]],angleZ:[[0,0],[.7,-5],[2.6,-4],[3.6,0]],bodyAngleX:[[0,0],[1,2.5],[2.8,2],[4,0]],eyeOpen:[[0,1],[.3,1.06],[2.5,1.05],[2.8,.85],[3.4,1]],browY:[[0,0],[.4,.4],[2.5,.35],[3.4,0]],browAngle:[[0,0],[.4,-.2],[2.5,-.2],[3.4,0]],breath:[[0,0],[.5,.6],[2.6,.55],[3.8,0],[4.6,.3]]}},sway:{label:"Sway",dur:7,idle:!0,tracks:{bodyAngleZ:[[0,0],[1.6,6],[3.4,-6],[5.2,5],[7,0]],bodyAngleX:[[0,0],[1.6,3],[3.4,-3],[5.2,2.5],[7,0]],angleZ:[[0,0],[1.8,-10],[3.6,10],[5.4,-8],[7,0]],angleX:[[0,0],[1.8,6],[3.6,-6],[5.4,5],[7,0]],angleY:[[0,0],[.9,3],[1.8,0],[2.7,3],[3.6,0],[4.5,3],[5.4,0],[7,0]],armAngle:[[0,0],[1.6,3],[3.4,-3],[5.2,2],[7,0]],handAngle:[[0,0],[1.8,-4],[3.6,4],[5.4,-3],[7,0]],gazeX:[[0,0],[1.8,-.3],[3.6,.3],[5.4,-.2],[7,0]],eyeOpen:[[0,1],[.8,.82],[6.2,.82],[7,1]],eyeSmile:[[0,0],[.8,.35],[6.2,.35],[7,0]],breath:[[0,0],[.9,1],[1.8,0],[2.7,1],[3.6,0],[4.5,1],[5.4,0],[6.3,.8],[7,0]]}},sigh:{label:"Sigh",dur:5.6,idle:!0,tracks:{breath:[[0,0],[1.3,1.25],[1.9,1.25],[3.6,0],[5.6,0]],angleY:[[0,0],[1.3,9],[1.9,9],[3.3,-9],[4.6,-6],[5.6,0]],angleZ:[[0,0],[1.3,-3],[3.3,5],[5.6,0]],bodyAngleX:[[0,0],[1.3,-2.5],[3.3,2.5],[5.6,0]],bodyAngleZ:[[0,0],[1.9,1],[3.3,-1.5],[5.6,0]],armAngle:[[0,0],[1.3,-2.5],[3.3,2],[5.6,0]],gazeY:[[0,0],[1.2,.4],[2,.3],[3.2,-.4],[4.8,-.2],[5.6,0]],eyeOpen:[[0,1],[1,.95],[1.9,.6],[3.4,.6],[4.6,.78],[5.6,1]],browY:[[0,0],[1.3,.35],[3.2,-.2],[5.6,0]],browAngle:[[0,0],[1.9,-.4],[4.6,-.35],[5.6,0]]}},doze:{label:"Drowsy",dur:7.2,idle:!0,tracks:{eyeOpen:[[0,1],[1.8,.78],[3.2,.62],[4.5,.55],[4.75,1.1],[5.6,1.05],[7.2,1]],angleY:[[0,0],[1.8,-6],[3.2,-9],[4.5,-17],[4.75,5],[5.6,2],[7.2,0]],angleZ:[[0,0],[2,4],[4.5,10],[4.75,-2],[7.2,0]],angleX:[[0,0],[4.5,-4],[4.75,3],[5.4,-6],[6.2,5],[7.2,0]],bodyAngleZ:[[0,0],[4.5,3],[4.8,-2],[7.2,0]],bodyAngleX:[[0,0],[4.5,2],[4.8,-1.5],[7.2,0]],armAngle:[[0,0],[4.5,3],[4.8,-2],[7.2,0]],handAngle:[[0,0],[4.5,5],[4.8,-1],[7.2,0]],gazeY:[[0,0],[4.5,-.4],[4.75,.2],[7.2,0]],gazeX:[[0,0],[4.8,0],[5.3,-.6],[6.1,.6],[6.8,0]],browY:[[0,0],[4.5,-.35],[4.75,.8],[5.8,.3],[7.2,0]],breath:[[0,0],[1.1,.7],[2.6,0],[3.8,.6],[4.5,.2],[4.8,1.1],[6,.2],[7.2,0]]}},stretch:{label:"Stretch",dur:6.2,idle:!0,tracks:{angleZ:[[0,0],[1.3,-22],[2.3,-21],[3.8,20],[4.8,19],[6.2,0]],angleY:[[0,0],[1.3,5],[2.3,7],[3.1,-3],[3.8,5],[4.8,6],[6.2,0]],angleX:[[0,0],[1.3,-5],[3.8,5],[6.2,0]],bodyAngleZ:[[0,0],[1.3,4],[3.8,-4],[6.2,0]],bodyAngleX:[[0,0],[1.3,-2],[3.8,2],[6.2,0]],armAngle:[[0,0],[1.3,2],[3.8,-2],[6.2,0]],eyeOpen:[[0,1],[.8,.62],[4.9,.62],[5.6,1]],browAngle:[[0,0],[1,-.3],[4.9,-.3],[5.8,0]],breath:[[0,0],[1.3,1.1],[2.3,.9],[3.1,.2],[3.8,1.1],[4.8,.9],[6.2,0]]}},lean:{label:"Peek",dur:4.8,idle:!0,tracks:{bodyAngleX:[[0,0],[.9,6],[3.4,6],[4.4,0]],bodyAngleZ:[[0,0],[.9,-3],[3.4,-3],[4.4,0]],angleX:[[0,0],[.9,9],[2,7],[2.6,10],[3.4,8],[4.4,0]],angleY:[[0,0],[.9,-6],[3.4,-5],[4.4,0]],angleZ:[[0,0],[.9,10],[2.2,12],[3.4,9],[4.4,0]],armAngle:[[0,0],[.9,-3],[3.4,-3],[4.4,0]],handAngle:[[0,0],[.9,3],[3.4,3],[4.4,0]],gazeY:[[0,0],[.6,.45],[3.4,.4],[4.2,0]],gazeX:[[0,0],[1.5,0],[1.8,-.3],[2.3,.2],[2.8,0],[4.2,0]],eyeOpen:[[0,1],[.6,1.1],[3.4,1.08],[4.2,1]],browY:[[0,0],[.6,.45],[3.4,.4],[4.2,0]],browAngle:[[0,0],[.6,-.3],[3.4,-.3],[4.2,0]],blush:[[0,0],[1.2,.25],[3.4,.25],[4.4,0]],breath:[[0,0],[.8,.8],[3.4,.6],[4.4,0],[4.8,.2]]}},hum:{label:"Listen",dur:5.6,idle:!0,tracks:{angleY:[[0,0],[.45,-5],[.9,2],[1.35,-5],[1.8,2],[2.25,-5],[2.7,2],[3.15,-5],[3.6,2],[4.05,-4],[4.8,0]],angleZ:[[0,0],[.9,8],[1.8,-8],[2.7,8],[3.6,-8],[4.6,0]],angleX:[[0,0],[.9,4],[1.8,-4],[2.7,4],[3.6,-4],[4.6,0]],bodyAngleZ:[[0,0],[.9,-3],[1.8,3],[2.7,-3],[3.6,3],[4.6,0]],bodyAngleX:[[0,0],[1.8,2],[3.6,-2],[4.8,0]],handAngle:[[0,0],[.9,3],[1.8,-3],[2.7,3],[3.6,-3],[4.6,0]],fingerTap:[[0,0],[.45,1],[.9,0],[1.35,1],[1.8,0],[2.25,1],[2.7,0],[3.15,1],[3.6,0],[5.6,0]],gazeX:[[0,0],[.9,.3],[1.8,-.3],[2.7,.3],[3.6,-.3],[4.6,0]],eyeOpen:[[0,1],[.4,.72],[4.6,.72],[5.3,1]],eyeSmile:[[0,0],[.4,.55],[4.6,.55],[5.3,0]],blush:[[0,0],[.8,.3],[4.6,.3],[5.6,0]],browY:[[0,0],[.5,.25],[4.6,.25],[5.4,0]],breath:[[0,0],[.9,.9],[1.8,.2],[2.7,.9],[3.6,.2],[4.6,.8],[5.6,0]]}},tap:{label:"Tap",dur:5,idle:!0,tracks:{gazeX:[[0,0],[.3,-.6],[2.2,-.5],[2.5,-.1],[2.8,-.6],[4.2,-.5],[4.7,0]],gazeY:[[0,0],[.3,.55],[4.2,.5],[4.7,0]],angleX:[[0,0],[.8,-11],[2.4,-9],[3,-12],[4.2,-10],[5,0]],angleY:[[0,0],[.8,8],[4.2,7],[5,0]],angleZ:[[0,0],[.8,6],[2.4,4],[3,7],[4.2,5],[5,0]],bodyAngleX:[[0,0],[1,-2],[4.2,-2],[5,0]],handAngle:[[0,0],[.8,3],[4.2,3],[5,0]],fingerTap:[[0,0],[.9,0],[1.05,1],[1.2,0],[1.4,1],[1.55,0],[1.75,1],[1.9,0],[2.6,0],[2.75,1],[2.9,0],[3.1,1],[3.25,0],[5,0]],browY:[[0,0],[.6,.3],[4.2,.25],[5,0]],browAngle:[[0,0],[.6,-.35],[4.2,-.3],[5,0]],eyeOpen:[[0,1],[.6,.9],[4.2,.9],[5,1]],breath:[[0,0],[.8,.7],[2.2,.4],[3.2,.8],[4.4,0],[5,.2]]}},readNote:{label:"Read script",dur:2.6,idle:!0,tracks:{gazeY:[[0,0],[.2,-.85],[1.5,-.8],[1.75,0],[2.6,0]],gazeX:[[0,0],[.2,-.15],[1.5,-.1],[1.75,0]],angleY:[[0,0],[.45,-9],[1.5,-8],[2,1],[2.6,0]],angleZ:[[0,0],[.5,2],[1.6,2],[2.6,0]],eyeOpen:[[0,1],[.3,.78],[1.5,.78],[1.75,1]],breath:[[0,.3],[.8,.5],[1.8,.2],[2.6,.4]]}},waiting:{label:"Fidget",dur:6.4,idle:!0,tracks:{bodyAngleZ:[[0,0],[.9,5],[2.4,4],[3.3,-5],[5.2,-4],[6.4,0]],bodyAngleX:[[0,0],[.9,3],[3.3,-3],[5.2,-2],[6.4,0]],angleZ:[[0,0],[1,-6],[2.4,-4],[3.4,6],[5.2,5],[6.4,0]],angleX:[[0,0],[1.2,-8],[2.2,2],[3.6,12],[5,10],[6.2,0]],angleY:[[0,0],[1.2,-3],[2.2,2],[3.6,-2],[6.2,0]],armAngle:[[0,0],[.9,3],[3.3,-3],[5.2,-2],[6.4,0]],handAngle:[[0,0],[1.2,3],[3.4,-3],[6.4,0]],fingerTap:[[0,0],[4.2,0],[4.35,1],[4.5,0],[4.7,1],[4.85,0],[6.4,0]],gazeX:[[0,0],[.9,-.7],[1.9,-.6],[2.1,0],[2.7,0],[2.9,.8],[5,.7],[5.4,0],[6.4,0]],gazeY:[[0,0],[.9,-.2],[2.1,0],[2.9,.3],[5.4,0]],eyeOpen:[[0,1],[2,1],[2.2,1.06],[2.8,1.05],[3.1,.85],[5.4,.85],[6.2,1]],browAngle:[[0,0],[.9,-.35],[2,-.35],[2.3,0],[3.1,-.4],[5.4,-.35],[6.4,0]],browY:[[0,0],[2.2,.4],[2.8,.35],[3.2,0],[6.4,0]],breath:[[0,.3],[.9,.8],[2,.3],[2.6,.9],[3.4,.2],[4.4,.8],[5.6,0],[6.4,.2]]}},spaceOut:{label:"Daydream",dur:7.4,idle:!0,tracks:{gazeX:[[0,0],[1.4,-.55],[4.8,-.6],[5.6,.1],[7,0]],gazeY:[[0,0],[1.4,.6],[4.8,.55],[5.6,0],[7,0]],angleX:[[0,0],[2,-9],[4.8,-10],[6,2],[7.4,0]],angleY:[[0,0],[2,7],[4.8,8],[6,-2],[7.4,0]],angleZ:[[0,0],[2,9],[4.8,11],[6,2],[7.4,0]],bodyAngleZ:[[0,0],[2.2,3],[4.8,3.5],[6.4,0]],bodyAngleX:[[0,0],[2.2,-2],[4.8,-2],[6.4,0]],handAngle:[[0,0],[2.2,4],[4.8,5],[6.4,0]],armAngle:[[0,0],[2.2,2],[4.8,2],[6.4,0]],eyeOpen:[[0,1],[1.4,.8],[3,.8],[3.35,.56],[3.8,.8],[4.8,.8],[5.6,1.04],[6.4,1]],browY:[[0,0],[1.6,.15],[4.8,.15],[5.6,.35],[6.6,0]],breath:[[0,0],[1.6,.9],[3.4,0],[5,.9],[6.2,.1],[7.4,0]]}}};function sp(e,t){if(t<=e[0][0])return e[0][1];let a=e.length-1;if(t>=e[a][0])return e[a][1];let n=0;for(;t>e[n+1][0];)n++;let[r,i]=e[n],[o,p]=e[n+1],h=g=>g<=0||g>=a?0:(e[g+1][1]-e[g-1][1])/(e[g+1][0]-e[g-1][0]),l=o-r,u=(t-r)/l,c=h(n)*l,d=h(n+1)*l,y=u*u,f=y*u;return(2*f-3*y+1)*i+(f-2*y+u)*c+(-2*f+3*y)*p+(f-y)*d}var hn={a:{open:.9,form:0,label:"\u3042"},i:{open:.5,form:-.85,label:"\u3044"},u:{open:.4,form:.9,label:"\u3046"},e:{open:.62,form:-.4,label:"\u3048"},o:{open:.75,form:.6,label:"\u304A"},n:{open:0,form:null,label:"\u3093"}},lp={a:"\u3042\u304B\u3055\u305F\u306A\u306F\u307E\u3084\u3089\u308F\u304C\u3056\u3060\u3070\u3071\u3041",i:"\u3044\u304D\u3057\u3061\u306B\u3072\u307F\u308A\u304E\u3058\u3062\u3073\u3074\u3043",u:"\u3046\u304F\u3059\u3064\u306C\u3075\u3080\u3086\u308B\u3050\u305A\u3065\u3076\u3077\u3045\u3094",e:"\u3048\u3051\u305B\u3066\u306D\u3078\u3081\u308C\u3052\u305C\u3067\u3079\u307A\u3047",o:"\u304A\u3053\u305D\u3068\u306E\u307B\u3082\u3088\u308D\u3092\u3054\u305E\u3069\u307C\u307D\u3049"},Qo={};for(let[e,t]of Object.entries(lp))for(let a of t)Qo[a]=e;var pp=new Set([..."\u307E\u307F\u3080\u3081\u3082\u3070\u3073\u3076\u3079\u307C\u3071\u3074\u3077\u307A\u307D"]),cp=new Set([..."\u3042\u3044\u3046\u3048\u304A\u3041\u3043\u3045\u3047\u3049"]),Io={\u3083:"a",\u3085:"u",\u3087:"o"},dp=new Set([..."\u3001\u3002\uFF0C\uFF0E,.\uFF01\uFF1F!? \u3000\u2026"]),gp=e=>e.replace(/[ァ-ヶ]/g,t=>String.fromCharCode(t.charCodeAt(0)-96));function up(e,t=.14){let a=[];for(let n of gp(e)){let r=a[a.length-1];if(Io[n]&&r){r.vowel=Io[n];continue}if(n==="\u30FC"&&r){r.dur+=t;continue}if(n==="\u3063"){a.push({vowel:"n",dur:t*.8,onset:null});continue}if(n==="\u3093"){a.push({vowel:"n",dur:t,onset:null});continue}if(dp.has(n)){a.push({vowel:"n",dur:t*2.2,onset:null});continue}let i=Qo[n];i&&a.push({vowel:i,dur:t,onset:pp.has(n)?"lips":cp.has(n)?null:"consonant"})}return a}function fp(e,t,a=.5){if(a!==.5)return hp(e,t,a);let n=0;for(let r of e){if(t<n+r.dur){let i=(t-n)/r.dur,o=hn[r.vowel],p=r.onset==="lips"?.05:r.onset==="consonant"?.45:1,h=i<.35?p+(1-p)*(i/.35):1;return{open:o.open*h,form:o.form,vowel:r.vowel}}n+=r.dur}return null}function hp(e,t,a){let n=a<.5?(.5-a)*.72:0,r=0,i=0,o=null;for(let p of e){let h=p.vowel;if(p.vowel==="n"?n&&p.dur<=.2&&o?h=o:(i=0,o=null):((!o||i>=n)&&(o=p.vowel,i=0),i+=p.dur,n&&(h=o)),t<r+p.dur){let l=hn[h],u=p.onset==="lips"?.05:p.onset==="consonant"?.45:1,c=a<.5?1-(1-u)*a*2:u*(2-a*2),d=Math.min(p.dur*.35,.05),y=(t-r)/d;return{open:l.open*(y<1?c+(1-c)*y:1),form:l.form,vowel:h}}r+=p.dur}return null}var zr={...ti,...ai},No={amp:1,stiff:1.8},mp=/^(angle|bodyAngle|armAngle|handAngle)/,bp=new Set(["eyeOpen","eyeOpenL","eyeSmileL","eyeSmile","mouthOpen","mouthForm","blush","browY","browAngle"]),Gn=(e,t,a)=>{let n=Math.min(1,Math.max(0,(a-e)/(t-e)));return n*n*(3-2*n)};function Do(e,t){let a=Math.floor(e),n=e-a,r=o=>{let p=Math.sin((o+t*57.3)*127.1)*43758.5453;return p-Math.floor(p)},i=n*n*(3-2*n);return(r(a)*(1-i)+r(a+1)*i)*2-1}var ca=(e,t)=>Do(e,t)*.7+Do(e*2.3,t+9)*.3,Nt=(e,t,a)=>Math.max(t,Math.min(a,e)),es={normal:{label:"Neutral",p:{}},smile:{label:"Smile",p:{eyeOpen:0,eyeSmile:1,blush:.35,browY:.2}},shy:{label:"Blush",p:{eyeOpen:.78,eyeSmile:.5,blush:1,browAngle:-.5,browY:-.1,glance:[.7,.35]}},jito:{label:"Half-lidded",p:{eyeOpen:.5,browY:-.5,browAngle:.6}},surprise:{label:"Surprise",p:{eyeOpen:1.22,browY:1,mouthOpen:.6,mouthForm:.6}},wink:{label:"Wink",p:{eyeOpenL:0,eyeSmileL:1,blush:.3}},happyTalk:{label:"happy",p:{eyeOpen:.8,eyeSmile:.45,blush:.35,browY:.25,mouthForm:-.5}},sadTalk:{label:"sad",p:{eyeOpen:.78,browAngle:-.8,browY:-.2,mouthForm:.3,glance:[0,-.35]}},angryTalk:{label:"angry",p:{eyeOpen:.72,browAngle:.85,browY:-.55,mouthForm:.2}},surprisedTalk:{label:"surprised",p:{eyeOpen:1.18,browY:.9,mouthForm:.9}},relaxedTalk:{label:"relaxed",p:{eyeOpen:.82,eyeSmile:.35,blush:.15,browY:.1}}},jo={happy:["happyTalk","nod"],sad:["sadTalk","sigh"],angry:["angryTalk","no"],surprised:["surprisedTalk","surprise"],relaxed:["relaxedTalk","sway"],neutral:["normal",null]},yp={gazeX:[260,.9],gazeY:[260,.9],angleX:[55,.72],angleY:[55,.72],angleZ:[45,.75],bodyAngleX:[14,.9],bodyAngleZ:[12,.9],weightShift:[14,.9],armAngle:[20,.85],handAngle:[30,.8]};function vp(e){let t=(e+.45)%5,a=t<2.5?-.7:.7,n=-a,r=t%2.5;if(r>=.9)return n;let i=r/.9,o=i*i*i*(10+i*(-15+6*i));return a+(n-a)*o}var Vr=class{constructor(t,a=!1,n=null){this.armRig=n,this.armFollow=0,this.armVelocity=0,this.planted=a,this.mode="auto",this.P=Object.fromEntries(Un.map(r=>[r.id,r.def])),this.manual={...this.P},this.cur={...this.P},this.vel=Object.fromEntries(Un.map(r=>[r.id,0])),this.expr="normal",this.exprMix={},this.t=0,this.blink={t:0,start:1.5,double:!1},this.gaze={x:0,y:0,next:0},this.tap={next:4,until:-1},this.pointer=null,this.faceCenter=[...t],this.lipOpen=null,this.lipForm=0,this.speaking=!1,this.voice=0,this.mouth=0,this.vowel="a",this.vowelForm=0,this.lipSync=$o(),this.lipMotion=zo(this.lipSync),this.syllableArmed=!0,this.voicePeak=0,this.voiceTrough=0,this.kana=null,this.lipHold=null,this.emotionUntil=0,this.talkGain=1,this.play=null,this.autoMotion=!0,this.nextAuto=14,this.autoIdle=!0,this.nextIdle=3,this.lastAuto=null,this.onMotion=null}setExpression(t){this.expr=t}hasMotion(t){return t in zr}setVoiceLevel(t){this.voice=Math.min(1,Math.max(0,Number(t)||0))}setLipSync(t){this.lipSync=$o(t,this.lipSync),this.lipMotion=zo(this.lipSync)}setSpeaking(t){t!==this.speaking&&(this.speaking=!!t,t||(this.emotionUntil=this.t+1.2,this.voice=0))}setEmotion(t,{playMotion:a=!0}={}){let n=jo[t]??jo.neutral;this.expr=n[0],this.emotionUntil=1/0,n[1]&&a&&this.playMotion(n[1])}speakKana(t,{speed:a,loop:n=!1}={}){this.lipHold=null;let r=up(t,a===void 0?.14:1/Nt(Number(a)||7,4,12));this.kana=r.length?{moras:r,t:0,loop:n,duration:r.reduce((i,o)=>i+o.dur,0)}:null}holdMouth(t){this.kana=null,this.lipHold=Object.hasOwn(hn,t)?t:null}stopLipSync(){this.kana=null,this.lipHold=null,this.lipOpen=null,this.mouth=0}getLipSyncState(){return{active:this.kana!==null||this.lipHold!==null,open:this.P.mouthOpen,form:this.P.mouthForm}}speechMouth(t){if(this.kana||this.lipHold){let d;if(this.lipHold?d=hn[this.lipHold]:(this.kana.t+=t,this.kana.loop&&(this.kana.t%=this.kana.duration),d=fp(this.kana.moras,this.kana.t,this.lipSync.granularity)),!d)return this.kana=null,this.mouth>.01?[this.mouth*=this.lipSync.closeSpeed===.5?.6:Math.exp(-t*this.lipMotion.kanaRelease),this.vowelForm]:null;let y=this.lipMotion.openness===1?d.open:Math.min(1,d.open*this.lipMotion.openness),f=y>this.mouth?1-Math.exp(-t*30):1-Math.exp(-t*this.lipMotion.kanaRelease);return this.mouth+=(y-this.mouth)*f,d.form!==null&&(this.vowelForm=d.form),[this.mouth,this.vowelForm]}let a=this.speaking?this.voice:0,n=1-Math.exp(-t*this.lipMotion.relax);this.voicePeak=a>this.voicePeak?a:this.voicePeak+(a-this.voicePeak)*n,this.voiceTrough=a<this.voiceTrough?a:this.voiceTrough+(a-this.voiceTrough)*n;let r=Math.max(this.voicePeak,.05);if(a<r*this.lipMotion.arm)this.syllableArmed=!0;else if(this.syllableArmed&&a>r*this.lipMotion.trigger&&a>.1){this.syllableArmed=!1;let d=Math.random();this.vowel=d<.4?"a":d<.58?"o":d<.74?"e":d<.88?"i":"u"}let i=this.voicePeak-this.voiceTrough,o=i<r*this.lipMotion.range?1:Math.max(0,(a-this.voiceTrough)/i),p=hn[this.vowel??"a"],h=Math.min(1,Math.pow(a,.7)*1.15)*Math.pow(o,this.lipMotion.risePower),l=this.speaking?Math.min(.95,h)*(.45+.55*p.open/.9):0,u=this.lipMotion.openness===1?l:Math.min(1,l*this.lipMotion.openness),c=u>this.mouth?1-Math.exp(-t*40):1-Math.exp(-t*this.lipMotion.audioRelease);return this.mouth+=(u-this.mouth)*c,this.speaking&&(this.vowelForm=p.form),this.speaking||this.mouth>.01?[this.mouth,this.vowelForm]:null}breathValue(t){this.breathPhase=(this.breathPhase??0)+t/(this.breathPeriod??3.8),this.breathPhase>=1&&(this.breathPhase-=1,this.breathPeriod=3.2+Math.random()*1.4);let a=this.breathPhase;return a<.4?Gn(0,.4,a):a<.88?1-Gn(.4,.88,a):0}playRandom(t){let a=t.filter(n=>n!==this.lastAuto);this.playMotion(a[Math.floor(Math.random()*a.length)])}playMotion(t){this.lastAuto=t,this.play={id:t,t:0},this.onMotion?.(t)}blinkValue(t){let a=this.blink;if(a.t+=t,a.t<a.start)return 1;let n=(a.t-a.start)/.17;return n>=1?(a.double?(a.double=!1,a.start=a.t+.07):(a.start=a.t+1.8+Math.random()*4.2,a.double=Math.random()<.18),1):n<.45?1-n/.45:(n-.45)/.55}update(t){this.t+=t;let a=this.t,n={};for(let f of Un)n[f.id]=f.def;if(this.mode==="manual")Object.assign(n,this.manual);else if(this.mode==="auto"){if(n.angleX=ca(a*.18,1)*10+this.gaze.x*11,n.angleY=ca(a*.15,2)*6-1+this.gaze.y*7,n.angleZ=ca(a*.12,3)*10,n.bodyAngleX=ca(a*.1,4)*5*(this.planted?.35:1),n.bodyAngleZ=ca(a*.09,5)*4*(this.planted?.35:1),n.weightShift=this.planted?vp(a):.7*Math.sin(a*Math.PI*2/5),n.armAngle=ca(a*.14,6)*5,n.handAngle=ca(a*.21,7)*5,a>this.gaze.next){let f=Math.random();this.gaze.x=f<.45?0:(Math.random()*2-1)*.8,this.gaze.y=f<.45?0:(Math.random()*2-1)*.5,this.gaze.next=a+.8+Math.random()*2.5}if(n.gazeX=this.gaze.x+n.angleX/60,n.gazeY=this.gaze.y+n.angleY/60,a>this.tap.next&&(this.tap.until=a+1.1,this.tap.next=a+5+Math.random()*6),this.speaking){this.nextIdle=Math.max(this.nextIdle,a+2.5),this.nextAuto=Math.max(this.nextAuto,a+6);let f=this.talkGain;this.talkNod=(this.talkNod??0)+(this.voice*7*f-(this.talkNod??0))*Math.min(1,t*6),n.angleY-=this.talkNod,n.angleX+=ca(a*.6,11)*5*f,n.angleZ+=ca(a*.5,12)*4*f}!this.speaking&&a>this.emotionUntil&&(this.expr="normal",this.emotionUntil=1/0),this.speaking||(!this.play&&this.autoMotion&&a>this.nextAuto?(this.playRandom(Object.keys(ti).filter(f=>f!=="surprise")),this.nextAuto=a+15+Math.random()*10,this.nextIdle=Math.max(this.nextIdle,a+5)):!this.play&&this.autoIdle&&a>this.nextIdle&&(this.playRandom(Object.keys(ai)),this.nextIdle=a+5+Math.random()*5))}else if(this.mode==="mouse"&&this.pointer){let f=(this.pointer[0]-this.faceCenter[0])/500,g=(this.pointer[1]-this.faceCenter[1])/500;n.angleX=Nt(f*30,-30,30),n.angleY=Nt(-g*30,-30,30),n.angleZ=Nt(-f*g*25,-12,12),n.bodyAngleX=Nt(f*10,-10,10)*.6,n.gazeX=Nt(f*1.4,-1,1),n.gazeY=Nt(-g*1.4,-1,1),n.handAngle=Nt(f*4,-5,5)}this.mode!=="manual"&&(n.breath=this.breathValue(t),a<this.tap.until&&(n.fingerTap=Math.max(0,Math.sin((this.tap.until-a)*Math.PI*3.6))**2));let r=null,i=0;if(this.play){let f=zr[this.play.id];if(this.play.t+=t,this.play.t>=f.dur)this.play=null,this.onMotion?.(null);else{r={};for(let[g,b]of Object.entries(f.tracks))r[g]=sp(b,this.play.t)*(f.idle&&mp.test(g)?No.amp:1);i=Gn(0,.15,this.play.t)*(1-Gn(f.dur-.25,f.dur,this.play.t));for(let[g,b]of Object.entries(r))op.has(g)?n[g]+=b:g==="breath"?n[g]+=(b-n[g])*i:bp.has(g)||(n[g]=Math.max(n[g],Math.max(0,b)))}}if(this.mode!=="manual"&&(n.angleY+=n.breath*1.6),this.armRig?.arms&&this.mode!=="manual"){let{arms:f,body:g,legs:b}=this.armRig,v=-n.bodyAngleZ/10*g.maxRoll+(b?b.tilt*(1-(b.spine??.7))*n.weightShift:0),s=Nt(t,0,.05),m=Math.ceil(s*240);for(let M=0;M<m;M++){let R=s/m;this.armVelocity+=(100*(-v*.65-this.armFollow)-18*this.armVelocity)*R,this.armFollow+=this.armVelocity*R}let w=(f.swing??fn.swing)*Math.PI/180,x=f.inward??fn.inward;for(let[M,R]of[["L",1],["R",-1]]){let H=R*this.armFollow,le=w*(H<0?x:1);n[`armSwing${M}`]=Nt((le>0?H/le:0)+(n.breath-.5)*.06,-1,1),n[`elbowBend${M}`]=n.breath*.025}}let o=es[this.expr].p,p=["eyeOpen","eyeOpenL","eyeSmileL","eyeSmile","mouthOpen","mouthForm","blush","browY","browAngle","gx","gy"],h={eyeOpen:o.eyeOpen??1,eyeOpenL:o.eyeOpenL??o.eyeOpen??1,eyeSmileL:o.eyeSmileL??o.eyeSmile??0,eyeSmile:o.eyeSmile??0,mouthOpen:o.mouthOpen??0,mouthForm:o.mouthForm??0,blush:o.blush??0,browY:o.browY??0,browAngle:o.browAngle??0,gx:o.glance?.[0]??0,gy:o.glance?.[1]??0},l=1-Math.exp(-t*9);for(let f of p)this.exprMix[f]===void 0&&(this.exprMix[f]=h[f]),this.exprMix[f]+=(h[f]-this.exprMix[f])*l;let u=this.exprMix,c={};for(let f of Un){let g=f.id;if(this.mode==="manual"&&!r){c[g]=n[g],this.cur[g]=n[g],this.vel[g]=0;continue}let[b,v]=yp[g]??[120,.95];r&&/^angle|^body/.test(g)&&(zr[this.play?.id??""]?.idle?(b*=No.stiff,v=.8):/^angle/.test(g)&&(b*=4.5,v=.75));let s=2*Math.sqrt(b)*v;this.vel[g]+=(b*(n[g]-this.cur[g])-s*this.vel[g])*t,this.cur[g]+=this.vel[g]*t,c[g]=this.cur[g]}let d=1;if(this.mode!=="manual"?(d=this.blinkValue(t),c.eyeROpen=u.eyeOpen*d,c.eyeLOpen=u.eyeOpenL*d,c.eyeSmile=u.eyeSmile,c.eyeSmileL=u.eyeSmileL,c.mouthOpen=u.mouthOpen,c.mouthForm=u.mouthForm,c.blush=u.blush,c.browY=u.browY+(c.angleY>0?c.angleY/60:0)-(1-d)*.18,c.browAngle=u.browAngle,c.gazeX=Nt(c.gazeX+u.gx,-1,1),c.gazeY=Nt(c.gazeY+u.gy,-1,1)):c.eyeSmileL=c.eyeSmile,r){let f=(b,v)=>{c[b]+=(v-c[b])*i},g=b=>Math.min(1.3,Math.max(0,b));"eyeOpen"in r&&(f("eyeROpen",g(r.eyeOpen)*d),"eyeOpenL"in r||f("eyeLOpen",g(r.eyeOpen)*d)),"eyeOpenL"in r&&f("eyeLOpen",g(r.eyeOpenL)*d),"eyeSmile"in r&&(f("eyeSmile",r.eyeSmile),"eyeSmileL"in r||f("eyeSmileL",r.eyeSmile)),"eyeSmileL"in r&&f("eyeSmileL",r.eyeSmileL);for(let b of["mouthOpen","mouthForm","blush","browY","browAngle"])b in r&&f(b,b==="mouthOpen"||b==="blush"?Math.max(0,r[b]):r[b])}let y=this.speechMouth(t);return y?(this.lipOpen=y[0],this.lipForm=y[1]):this.lipOpen!==null&&!this.speaking&&!this.kana&&(this.lipOpen=null),this.lipOpen!==null&&(c.mouthOpen=Math.max(c.mouthOpen*.3,this.lipOpen),c.mouthForm=Nt(this.lipForm,-1,1)),this.P=c,c}},Kn={neutral:"normal",smile:"smile",shy:"shy",surprise:"surprise",halfLidded:"jito",angry:"angryTalk",sad:"sadTalk",wink:"wink"},xp={sad:{pitch:-6,gy:-.45}},dn=(e,t,a)=>Math.max(t,Math.min(a,e)),gn=Object.freeze({eyeOpen:1,eyeOpenL:1,eyeSmile:0,eyeSmileL:0,blush:0,browY:0,browAngle:0,mouthOpen:0,mouthForm:0,gx:0,gy:0,pitch:0});function wp(e,t={}){let a=es[Kn[e]]?.p??{},n=xp[e]??{},r=e==="neutral"?void 0:t[e]?.mouthOpen;return{eyeOpen:a.eyeOpen??1,eyeOpenL:a.eyeOpenL??a.eyeOpen??1,eyeSmile:a.eyeSmile??0,eyeSmileL:a.eyeSmileL??a.eyeSmile??0,blush:a.blush??0,browY:a.browY??0,browAngle:a.browAngle??0,mouthOpen:r??a.mouthOpen??0,mouthForm:a.mouthForm??0,gx:a.glance?.[0]??0,gy:n.gy??a.glance?.[1]??0,pitch:n.pitch??0}}function kp(e,t){let a={...e};return a.eyeROpen=(e.eyeROpen??1)*t.eyeOpen,a.eyeLOpen=(e.eyeLOpen??1)*t.eyeOpenL,a.eyeSmile=Math.max(e.eyeSmile??0,t.eyeSmile),a.eyeSmileL=Math.max(e.eyeSmileL??e.eyeSmile??0,t.eyeSmileL),a.blush=Math.max(e.blush??0,t.blush),a.browY=dn((e.browY??0)+t.browY,-1,1),a.browAngle=dn((e.browAngle??0)+t.browAngle,-1,1),a.mouthOpen=Math.max(e.mouthOpen??0,t.mouthOpen),t.mouthOpen>(e.mouthOpen??0)&&(a.mouthForm=t.mouthForm),a.gazeX=dn((e.gazeX??0)+t.gx,-1,1),a.gazeY=dn((e.gazeY??0)+t.gy,-1,1),a.angleY=dn((e.angleY??0)+t.pitch,-30,30),a}var Zr=class{name="neutral";mix={...gn};constructor(t={}){this.settings=t}set(t){this.name=Object.hasOwn(Kn,t)?t:"neutral"}get active(){return this.name!=="neutral"||Object.keys(gn).some(t=>Math.abs(this.mix[t]-gn[t])>.001)}apply(t,a){if(!this.active)return this.mix={...gn},t;let n=wp(this.name,this.settings),r=1-Math.exp(-Math.max(0,a)*12);for(let i of Object.keys(gn))this.mix[i]+=(n[i]-this.mix[i])*r;return kp(t,this.mix)}},qo=e=>!!e&&typeof e=="object"&&!Array.isArray(e);function ni(e){if(!qo(e))throw new TypeError("expressions: expected an object");let t={};for(let[a,n]of Object.entries(e)){if(a==="neutral"||!Object.hasOwn(Kn,a))continue;if(!qo(n))throw new TypeError(`expressions.${a}: expected an object`);let r={},i=n.mouthOpen;if(i!==void 0){if(typeof i!="number"||!Number.isFinite(i)||i<0||i>1)throw new RangeError(`expressions.${a}.mouthOpen: expected 0\u20131`);r.mouthOpen=i}t[a]=r}return t}function Mp(e={},t={}){let a={};for(let n of new Set([...Object.keys(e),...Object.keys(t)]))a[n]={...e[n],...t[n]};return a}var Ho=["ball","low","crease","lash"],Ir=new Map,Nr=new Map;async function Dr(e){return Nr.has(e)||Nr.set(e,fetch(e).then(t=>{if(!t.ok)throw new Error(`failed to load ${e}`);return t.json()})),Nr.get(e)}function jr(e){if(Ir.has(e))return Ir.get(e);let t=new Promise((a,n)=>{let r=new Image;r.onload=()=>a(r),r.onerror=()=>n(new Error(`failed to load ${e}`)),r.src=e});return Ir.set(e,t),t}function ts(e,t){let a=document.createElement("canvas");a.width=e.width,a.height=e.height;let n=a.getContext("2d");n.drawImage(e,0,0);let r=n.getImageData(0,0,a.width,a.height).data,i=new Uint8Array(a.width*a.height);for(let o=0;o<i.length;o++)i[o]=r[o*4+t];return i}var Ta=e=>ts(e,3);function Sp(e,[t,a,n,r]){let i=document.createElement("canvas");return i.width=n,i.height=r,i.getContext("2d").drawImage(e,t,a,n,r,0,0,n,r),i}function Ap(e,t){let[a,n]=e.t.pivot,r=e.dir,i=e.pts,o=(y,f,g)=>{let b=Math.min(1,Math.max(0,(g-y)/(f-y)));return b*b*(3-2*b)},p=Math.cos(e.phi[0]),h=Math.sin(e.phi[0]),l=Math.cos(e.phi[1]),u=Math.sin(e.phi[1]),c=t.rest,d=t.pos;for(let y=0;y<c.length;y+=2){let f=c[y]-a,g=c[y+1]-n,b=f*r[0]+g*r[1],v=i[0][0]+f*p-g*h,s=i[0][1]+f*h+g*p,m=f-r[0]*e.L1,w=g-r[1]*e.L1,x=i[1][0]+m*l-w*u,M=i[1][1]+m*u+w*l,R=o(e.L1*.55,e.L1*1.35,b);d[y]=v+(x-v)*R,d[y+1]=s+(M-s)*R}}async function Ep(e,t){if(!t.assets&&t.assetsBase===void 0)throw new Error("createMeshAvatar requires assets or assetsBase.");let a=t.rig,n=Bl(a),{IMG:r,EYES:i,baseWeights:o,deformBase:p,eyePartY:h,eyePartAlpha:l,handWeights:u,handFrame:c,deformHand:d,TASSELS:y}=n,{Renderer:f,buildGrid:g}=Wl(n,a),{Physics:b}=Vl(n,a),{Cloth:v}=tp(n,a),s=a.cloth??[],{createSprites:m}=ap(n,a),w=(t.assetsBase??"").replace(/\/?$/,"/"),x=(T,_)=>{if(t.assets){if(!t.assets[T])throw new Error(`Missing project asset: ${T}`);return t.assets[T]}return`${w}${T}${_===void 0?"":`?b=${_}`}`},M=await Dr(x("layers.json")),R=[s.length?"base_cloth":"base",...a.hand?["hand"]:[],...y.map(T=>T.name),...s.map(T=>`cloth_${T.name}`),...[0,1].flatMap(T=>Ho.map(_=>`eye${T}_${_}`)),"hairmask"],H=Object.fromEntries(await Promise.all(R.map(async T=>[T,await jr(x(`${T}.png`,M.build))])));s.length&&(H.base=H.base_cloth);let le=ts(H.hairmask,0),D=(T,_)=>le[Math.min(r.h-1,Math.max(0,Math.round(_)))*r.w+Math.min(r.w-1,Math.max(0,Math.round(T)))]/255,Z=new f(e,{padTop:t.padTop??a.view.padTop,padSide:t.padSide??a.view.padSide,fit:t.fit}),E={base:[0,0,r.w,r.h],...M.layers},$=new v,z=T=>{let _=`cloth_${T.name}`,K=g(E[_],a.mesh.clothCell??8,Ta(H[_]),H[_].width);$.attach(T.name,K),Z.addLayer(_,H[_],K)};s.filter(T=>T.behind).forEach(z);let q=g(E.base,a.mesh.baseCell,Ta(H.base),H.base.width,a.mesh.fine),k=[];for(let T=0;T<q.rest.length/2;T++){let _=q.rest[T*2],K=q.rest[T*2+1];k.push(o(_,K,D(_,K)))}Z.addLayer("base",H.base,q,{face:!0});let X=[];i.forEach((T,_)=>{for(let K of Ho){let ie=`eye${_}_${K}`,ce=g(E[ie],K==="ball"?a.mesh.eyeBallCell:a.mesh.eyeCell,Ta(H[ie]),H[ie].width),me=[];for(let we=0;we<ce.rest.length/2;we++)me.push(o(ce.rest[we*2],ce.rest[we*2+1],0));let xe=Z.addLayer(ie,H[ie],ce,{eyeBall:K==="ball"?_:void 0});X.push({e:T,eye:_,part:K,mesh:ce,W:me,layer:xe})}});let Y=null;try{{let T=await Dr(x("sprites/sprites.json")),_=Object.fromEntries(await Promise.all(Object.keys(T.layers).map(async K=>[K,await jr(x(`sprites/${K}.png`,T.build))])));Y=m(Z,T,_,g,Ta)}}catch(T){console.warn("eye / mouth sprites not loaded:",T)}s.filter(T=>!T.behind).forEach(z);let O=null;try{let T=await Dr(x("overlays/overlays.json")),_=Object.fromEntries(await Promise.all(T.overlays.map(async K=>[K.name,await jr(x(`overlays/${K.file}`))])));O=ip(Z,T,_,g,Ta,o,a.mesh.spriteCell,r.w,r.h,Sp)}catch(T){t.assets?.["overlays/overlays.json"]&&console.warn("overlay layers not loaded:",T)}let J=y.map(T=>{let _=g(E[T.name],a.mesh.tasselCell,Ta(H[T.name]),H[T.name].width);return Z.addLayer(T.name,H[T.name],_)}),U=a.hand?g(E.hand,a.mesh.handCell,Ta(H.hand),H.hand.width):{rest:[],pos:[]},B=[];for(let T=0;T<U.rest.length/2;T++)B.push(u(U.rest[T*2],U.rest[T*2+1]));a.hand&&Z.addLayer("hand",H.hand,U);let W=new b,V=new Vr(a.view.gazeCenter??[a.head.cx,a.head.cy],!!a.legs,a.arms?a:null);t.lipSync!==void 0&&V.setLipSync(t.lipSync);let G=new Set;V.onMotion=T=>{for(let _ of G)_(T)};let ee={},oe=1,ge={},N={},A=new Zr(t.expressions===void 0?void 0:ni(t.expressions)),L=!0,F=[0,0];function C(T){let _={...V.update(T)};for(let[ce,me]of Object.entries(ee)){let xe=oe*(ge[ce]??1);_[ce]=xe===1?me:(_[ce]??0)+(me-(_[ce]??0))*xe}V.lipOpen!==null&&(_.mouthOpen=V.P.mouthOpen,(!t.preserveMouthForm||ee.mouthForm===void 0)&&(_.mouthForm=V.P.mouthForm));let K=A.apply(_,T),ie=L?K:_;return N=ie,ie}function j(T){let _=C(T),K=W.step(_,T),ie=q.pos,ce=q.rest;for(let te=0;te<k.length;te++)p(ce[te*2],ce[te*2+1],k[te],_,K,F),ie[te*2]=F[0],ie[te*2+1]=F[1];let me=(te,be)=>Y?.eyesDrawn[be]?1:te;for(let te of X){let be=me(te.eye===0?_.eyeROpen:_.eyeLOpen,te.eye),Le=te.eye===0?_.eyeSmile:_.eyeSmileL??_.eyeSmile;te.layer.alpha=l(te.part,be,Le);let Ae=te.mesh.rest,je=te.mesh.pos;for(let Ie=0;Ie<te.W.length;Ie++){let Ge=Ae[Ie*2],et=Ae[Ie*2+1];p(Ge,h(te.e,te.part,Ge,et,be,Le),te.W[Ie],_,K,F),je[Ie*2]=F[0],je[Ie*2+1]=F[1]}}let xe=Y?.update(_,K,T,np(A.name,V.mode==="manual"?null:V.expr));if(xe)for(let te of X)xe.eyes[te.eye]&&(te.layer.alpha=0);O?.update(_,K,p,F);let we=U.pos,ye=U.rest,ze=c(_);for(let te=0;te<B.length;te++)d(ye[te*2],ye[te*2+1],B[te],_,ze,F),we[te*2]=F[0],we[te*2+1]=F[1];W.chains.forEach((te,be)=>Ap(te,J[be].mesh)),s.length&&($.step(_,T,K),$.deform());let ke=a.view.irisTravel??7;Z.draw({angleX:_.angleX,angleY:_.angleY,angleZ:_.angleZ,eyes:[me(_.eyeROpen,0),_.eyeSmile,_.gazeX*ke,-_.gazeY*ke*.6,me(_.eyeLOpen,1),_.eyeSmileL??_.eyeSmile,_.gazeX*ke*.85,-_.gazeY*ke*.6],mouthOpen:xe?.mouthDrawn?0:_.mouthOpen,mouthForm:_.mouthForm,cheek:_.blush,showMesh:!1,originalAlpha:0,joints:[]})}let ne=0,P=performance.now(),ae=!1,re=T=>{let _=Math.min(.05,(T-P)/1e3);P=T,j(_),ne=requestAnimationFrame(re)};return t.manual||(ne=requestAnimationFrame(re)),{motions:[...Object.entries(ti).map(([T,_])=>({id:T,label:_.label,idle:!1})),...Object.entries(ai).map(([T,_])=>({id:T,label:_.label,idle:!0}))],setParameters(T,_=1,K={}){ee={...T},oe=Math.min(1,Math.max(0,Number(_)||0)),ge=Object.fromEntries(Object.entries(K??{}).map(([ie,ce])=>[ie,Math.min(1,Math.max(0,Number(ce)||0))]))},getParameters(){return{...N}},setVoiceLevel(T){V.setVoiceLevel(T)},setLipSync(T){V.setLipSync(T)},setSpeaking(T){V.setSpeaking(T)},setEmotion(T,_){V.setEmotion(T,_)},setExpression(T,{parameters:_=!0}={}){A.set(T),L=_},setOverlays(T){O?.set(T)},getExpression(){return{name:A.name,active:A.active}},setTalkGain(T){V.talkGain=Math.max(0,Number(T)||0)},play(T){V.hasMotion(T)&&V.playMotion(T)},speakKana(T,_){V.speakKana(String(T??""),_)},holdMouth(T){V.holdMouth(T)},stopLipSync(){V.stopLipSync()},getLipSyncState(){return V.getLipSyncState()},setAutoIdle(T){V.autoIdle=!!T},setLighting(T){Z.setLighting(T)},getLightingStats(){return{...Z.lightingStats}},setAutoMotion(T){V.autoMotion=!!T},setSwayGain(T){W.gain=T,$.gain=T},setClothTuning(T,_){$.setTuning(T,_)},onMotion(T){return G.add(T),()=>G.delete(T)},advance(T,_=60){if(!ae)if(T===0)j(0);else for(let K=0;K<Math.round(T*_);K++)j(1/_)},advanceParameters(T){ae||C(T)},destroy(){ae||(ae=!0,cancelAnimationFrame(ne),G.clear(),Z.destroy())}}}var Ic=Object.keys(Kn);async function Tp(e,t){return Ep(e,{...t,rig:Qr(t.rig)})}function Jn(e){if(!e||typeof e!="object"||Array.isArray(e))throw new Error("avatar.json: expected an object");let t=e,a=[];t.format!=="mesh-avatar"&&a.push('avatar.json.format: expected "mesh-avatar"'),t.version!==1&&a.push(`avatar.json.version: unsupported version ${JSON.stringify(t.version)??"missing"} (expected 1)`),(typeof t.name!="string"||!t.name.trim())&&a.push("avatar.json.name: expected a non-empty string");let n={format:"mesh-avatar",version:1,name:t.name};for(let r of["author","license","thumbnail","source"])t[r]!==void 0&&(typeof t[r]!="string"?a.push(`avatar.json.${r}: expected a string`):n[r]=t[r]);if(t.studio!==void 0){let r=t.studio;!r||typeof r!="object"||Array.isArray(r)||!("version"in r)||typeof r.version!="string"||!r.version.trim()?a.push("avatar.json.studio.version: expected a non-empty string"):n.studio={version:r.version}}if(t.lipSync!==void 0)try{n.lipSync=ei(t.lipSync)}catch(r){a.push(`avatar.json.lipSync: ${r instanceof Error?r.message:String(r)}`)}if(t.expressions!==void 0)try{n.expressions=ni(t.expressions)}catch(r){a.push(`avatar.json.expressions: ${r instanceof Error?r.message:String(r)}`)}if(a.length)throw new Error(a.join(`
`));return n}function Lp(e){return Jn({format:"mesh-avatar",version:1,name:e})}var Wn=e=>!!e&&typeof e=="object"&&!Array.isArray(e),La=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(a=>typeof a=="number"&&Number.isFinite(a)),qr=(e,t)=>Object.hasOwn(e,t);function Cp(e){let t=[];function a(y,f=!0){if(!qr(e,y)){f&&t.push(`${y}: missing file`);return}let g=e[y];if(!(g instanceof Uint8Array)){t.push(`${y}: JSON bytes are required`);return}let b;try{b=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(g))}catch{t.push(`${y}: invalid UTF-8 JSON`);return}if(!Wn(b)){t.push(`${y}: expected an object`);return}return b}function n(y,f,g=!0){return y.version===1||g&&y.version===void 0?!0:(t.push(`${f}.version: unsupported version ${JSON.stringify(y.version)??"missing"} (expected 1)`),!1)}function r(y){if(!qr(e,y)){t.push(`${y}: missing file`);return}let f=e[y],g=f instanceof Uint8Array?f.byteLength:f?.size;(!Number.isSafeInteger(g)||g<=0)&&t.push(`${y}: expected a non-empty file`)}function i(y,f,g,b){if(!Wn(y)){t.push(`${f}.layers: expected a layer rectangle map`);return}for(let[v,s]of Object.entries(y)){let m=`${f}.layers.${v}`;if(!/^[A-Za-z0-9_-]+$/.test(v)){t.push(`${m}: expected a safe layer name (letters, digits, hyphens or underscores)`);continue}!La(s,4)||!s.every(Number.isInteger)||s[0]<0||s[1]<0||s[2]<=0||s[3]<=0?t.push(`${m}: expected [x, y, width, height] with non-negative integer origins and positive integer dimensions`):b&&(s[0]+s[2]>b[0]||s[1]+s[3]>b[1])&&t.push(`${m}: rectangle must stay inside the image`),r(`${g}/${v}.png`)}return y}function o(y,f){(typeof y.build!="string"||!y.build.trim())&&t.push(`${f}.build: expected a non-empty string`)}let p=a("avatar.json",!1);if(p)try{Jn(p)}catch(y){t.push(y.message)}let h=a("rig.json"),l;if(h&&n(h,"rig.json",!1)){let y=Wo(h);t.push(...y.map(f=>`rig.json: ${f}`)),y.length||(l=h)}r("built/base.png"),r("built/hairmask.png"),l?.cloth?.length&&r("built/base_cloth.png");let u=a("built/layers.json");if(u&&n(u,"built/layers.json")){o(u,"built/layers.json");let y;!La(u.size,2)||!u.size.every(g=>Number.isInteger(g)&&g>0)?t.push("built/layers.json.size: expected [width, height] with positive integer dimensions"):(y=u.size,l&&(y[0]!==l.image.width||y[1]!==l.image.height)&&t.push("built/layers.json.size: must match rig.json.image"));let f=i(u.layers,"built/layers.json","built",y);if(l&&f){let g=[...l.eyes.flatMap((b,v)=>["ball","low","crease","lash"].map(s=>`eye${v}_${s}`)),...l.hand?["hand"]:[],...(l.accessories??[]).map(b=>b.name),...(l.cloth??[]).map(b=>`cloth_${b.name}`)];for(let b of g)qr(f,b)||t.push(`built/layers.json.layers.${b}: missing required layer`)}!Array.isArray(u.eyes)||u.eyes.length!==2?t.push("built/layers.json.eyes: expected two eye curves"):u.eyes.forEach((g,b)=>{let v=`built/layers.json.eyes[${b}]`;if(!Wn(g)){t.push(`${v}: expected an object`);return}La([g.x0,g.x1],2)&&g.x0<g.x1||t.push(`${v}: expected finite x0 < x1`);for(let s of["top","bot"])La(g[s],24)||t.push(`${v}.${s}: expected 24 finite numbers`);if(La(g.top,24)&&La(g.bot,24)&&g.top.some((s,m)=>s>g.bot[m])&&t.push(`${v}.top: must not exceed bottom curve`),l)for(let s of["x0","x1","top","bot"]){let m=g[s],w=l.eyes[b][s];(Array.isArray(w)?La(m,w.length)&&m.every((x,M)=>x===w[M]):m===w)||t.push(`${v}.${s}: must match rig.json.eyes[${b}].${s}`)}})}let c=a("built/sprites/sprites.json",!1);c&&n(c,"built/sprites/sprites.json")&&(o(c,"built/sprites/sprites.json"),i(c.layers,"built/sprites/sprites.json","built/sprites",l?[l.image.width,l.image.height]:void 0));let d=a("built/overlays/overlays.json",!1);if(d&&n(d,"built/overlays/overlays.json"))if(!Array.isArray(d.overlays))t.push("built/overlays/overlays.json.overlays: expected an array");else{let y=new Set;for(let[f,g]of d.overlays.entries()){let b=`built/overlays/overlays.json.overlays[${f}]`;if(!Wn(g)||typeof g.name!="string"||!/^[A-Za-z0-9_-]+$/.test(g.name)||typeof g.file!="string"||!/^[A-Za-z0-9_-]+\.png$/.test(g.file)){t.push(`${b}: expected { name, file } with safe names`);continue}y.has(g.name)&&t.push(`${b}.name: duplicate overlay name`),y.add(g.name),r(`built/overlays/${g.file}`)}}return t}var jt=Uint8Array,Ua=Uint16Array,_p=Int32Array,as=new jt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ns=new jt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Pp=new jt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),rs=function(e,t){for(var a=new Ua(31),n=0;n<31;++n)a[n]=t+=1<<e[n-1];for(var r=new _p(a[30]),n=1;n<30;++n)for(var i=a[n];i<a[n+1];++i)r[i]=i-a[n]<<5|n;return{b:a,r}},is=rs(as,2),os=is.b,Fp=is.r;os[28]=258,Fp[258]=28;var ss=rs(ns,0),Op=ss.b,Nc=ss.r,Kr=new Ua(32768);for(Be=0;Be<32768;++Be)da=(Be&43690)>>1|(Be&21845)<<1,da=(da&52428)>>2|(da&13107)<<2,da=(da&61680)>>4|(da&3855)<<4,Kr[Be]=((da&65280)>>8|(da&255)<<8)>>1;var da,Be,mn=(function(e,t,a){for(var n=e.length,r=0,i=new Ua(t);r<n;++r)e[r]&&++i[e[r]-1];var o=new Ua(t);for(r=1;r<t;++r)o[r]=o[r-1]+i[r-1]<<1;var p;if(a){p=new Ua(1<<t);var h=15-t;for(r=0;r<n;++r)if(e[r])for(var l=r<<4|e[r],u=t-e[r],c=o[e[r]-1]++<<u,d=c|(1<<u)-1;c<=d;++c)p[Kr[c]>>h]=l}else for(p=new Ua(n),r=0;r<n;++r)e[r]&&(p[r]=Kr[o[e[r]-1]++]>>15-e[r]);return p}),bn=new jt(288);for(Be=0;Be<144;++Be)bn[Be]=8;var Be;for(Be=144;Be<256;++Be)bn[Be]=9;var Be;for(Be=256;Be<280;++Be)bn[Be]=7;var Be;for(Be=280;Be<288;++Be)bn[Be]=8;var Be,ls=new jt(32);for(Be=0;Be<32;++Be)ls[Be]=5;var Be;var Rp=mn(bn,9,1);var Bp=mn(ls,5,1),Hr=function(e){for(var t=e[0],a=1;a<e.length;++a)e[a]>t&&(t=e[a]);return t},Jt=function(e,t,a){var n=t/8|0;return(e[n]|e[n+1]<<8)>>(t&7)&a},Yr=function(e,t){var a=t/8|0;return(e[a]|e[a+1]<<8|e[a+2]<<16)>>(t&7)},$p=function(e){return(e+7)/8|0},ri=function(e,t,a){return(t==null||t<0)&&(t=0),(a==null||a>e.length)&&(a=e.length),new jt(e.subarray(t,a))},zp=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Dt=function(e,t,a){var n=new Error(t||zp[e]);if(n.code=e,Error.captureStackTrace&&Error.captureStackTrace(n,Dt),!a)throw n;return n},Ip=function(e,t,a,n){var r=e.length,i=n?n.length:0;if(!r||t.f&&!t.l)return a||new jt(0);var o=!a,p=o||t.i!=2,h=t.i;o&&(a=new jt(r*3));var l=function(L){var F=a.length;if(L>F){var C=new jt(Math.max(F*2,L));C.set(a),a=C}},u=t.f||0,c=t.p||0,d=t.b||0,y=t.l,f=t.d,g=t.m,b=t.n,v=r*8;do{if(!y){u=Jt(e,c,1);var s=Jt(e,c+1,3);if(c+=3,s)if(s==1)y=Rp,f=Bp,g=9,b=5;else if(s==2){var m=Jt(e,c,31)+257,w=Jt(e,c+10,15)+4,x=m+Jt(e,c+5,31)+1;c+=14;for(var M=new jt(x),R=new jt(19),H=0;H<w;++H)R[Pp[H]]=Jt(e,c+H*3,7);c+=w*3;for(var le=Hr(R),D=(1<<le)-1,Z=mn(R,le,1),H=0;H<x;){var E=Z[Jt(e,c,D)];c+=E&15;var $=E>>4;if($<16)M[H++]=$;else{var z=0,q=0;for($==16?(q=3+Jt(e,c,3),c+=2,z=M[H-1]):$==17?(q=3+Jt(e,c,7),c+=3):$==18&&(q=11+Jt(e,c,127),c+=7);q--;)M[H++]=z}}var k=M.subarray(0,m),X=M.subarray(m);g=Hr(k),b=Hr(X),y=mn(k,g,1),f=mn(X,b,1)}else Dt(1);else{var $=$p(c)+4,Y=e[$-4]|e[$-3]<<8,O=$+Y;if(O>r){h&&Dt(0);break}p&&l(d+Y),a.set(e.subarray($,O),d),t.b=d+=Y,t.p=c=O*8,t.f=u;continue}if(c>v){h&&Dt(0);break}}p&&l(d+131072);for(var J=(1<<g)-1,U=(1<<b)-1,B=c;;B=c){var z=y[Yr(e,c)&J],W=z>>4;if(c+=z&15,c>v){h&&Dt(0);break}if(z||Dt(2),W<256)a[d++]=W;else if(W==256){B=c,y=null;break}else{var V=W-254;if(W>264){var H=W-257,G=as[H];V=Jt(e,c,(1<<G)-1)+os[H],c+=G}var ee=f[Yr(e,c)&U],oe=ee>>4;ee||Dt(3),c+=ee&15;var X=Op[oe];if(oe>3){var G=ns[oe];X+=Yr(e,c)&(1<<G)-1,c+=G}if(c>v){h&&Dt(0);break}p&&l(d+131072);var ge=d+V;if(d<X){var N=i-X,A=Math.min(X,ge);for(N+d<0&&Dt(3);d<A;++d)a[d]=n[N+d]}for(;d<ge;++d)a[d]=a[d-X]}}t.l=y,t.p=B,t.b=d,t.f=u,y&&(u=1,t.m=g,t.d=f,t.n=b)}while(!u);return d!=a.length&&o?ri(a,0,d):a.subarray(0,d)};var Np=new jt(0);var ia=function(e,t){return e[t]|e[t+1]<<8},Ut=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},Ur=function(e,t){return Ut(e,t)+Ut(e,t+4)*4294967296};function Dp(e,t){return Ip(e,{i:2},t&&t.out,t&&t.dictionary)}var Jr=typeof TextDecoder<"u"&&new TextDecoder,jp=0;try{Jr.decode(Np,{stream:!0}),jp=1}catch{}var qp=function(e){for(var t="",a=0;;){var n=e[a++],r=(n>127)+(n>223)+(n>239);if(a+r>e.length)return{s:t,r:ri(e,a-1)};r?r==3?(n=((n&15)<<18|(e[a++]&63)<<12|(e[a++]&63)<<6|e[a++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):r&1?t+=String.fromCharCode((n&31)<<6|e[a++]&63):t+=String.fromCharCode((n&15)<<12|(e[a++]&63)<<6|e[a++]&63):t+=String.fromCharCode(n)}};function Hp(e,t){if(t){for(var a="",n=0;n<e.length;n+=16384)a+=String.fromCharCode.apply(null,e.subarray(n,n+16384));return a}else{if(Jr)return Jr.decode(e);var r=qp(e),i=r.s,a=r.r;return a.length&&Dt(8),i}}var Yp=function(e,t){return t+30+ia(e,t+26)+ia(e,t+28)},Up=function(e,t,a){var n=ia(e,t+28),r=ia(e,t+30),i=Hp(e.subarray(t+46,t+46+n),!(ia(e,t+8)&2048)),o=t+46+n,p=Xp(e,o,r,a,Ut(e,t+20),Ut(e,t+24),Ut(e,t+42)),h=p[0],l=p[1],u=p[2];return[ia(e,t+10),h,l,i,o+r+ia(e,t+32),u]},Xp=function(e,t,a,n,r,i,o){var p=r==4294967295,h=i==4294967295,l=o==4294967295,u=t+a,c=p+h+l;if(n&&c){for(;t+4<u;t+=4+ia(e,t+2))if(ia(e,t)==1)return[p?Ur(e,t+4+8*h):r,h?Ur(e,t+4):i,l?Ur(e,t+4+8*(h+p)):o,1];n<2&&Dt(13)}return[r,i,o,0]};function Gp(e,t){for(var a={},n=e.length-22;Ut(e,n)!=101010256;--n)(!n||e.length-n>65558)&&Dt(13);var r=ia(e,n+8);if(!r)return{};var i=Ut(e,n+16),o=Ut(e,n-20)==117853008;if(o){var p=Ut(e,n-12);o=Ut(e,p)==101075792,o&&(r=Ut(e,p+32),i=Ut(e,p+48))}for(var h=t&&t.filter,l=0;l<r;++l){var u=Up(e,i,o),c=u[0],d=u[1],y=u[2],f=u[3],g=u[4],b=u[5],v=Yp(e,b);i=g,(!h||h({name:f,size:d,originalSize:y,compression:c}))&&(c?c==8?a[f]=Dp(e.subarray(v,v+d),{out:new jt(y)}):Dt(14,"unknown compression type "+c):a[f]=ri(e,v,v+d))}return a}var Yo=200,Uo=64*1024*1024,Xo=new TextDecoder("utf-8",{fatal:!0});function ps(e){if(!e||e.startsWith("/")||/^[A-Za-z]:/.test(e)||e.includes("\\")||e.includes("\0")||e.split("/").includes(".."))throw new Error(`ZIP entry ${JSON.stringify(e)}: path must be relative, without .. or backslashes`)}function Wp(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),a=(d="(archive)")=>{throw new Error(`ZIP entry ${JSON.stringify(d)}: invalid or truncated ZIP`)},n=d=>d>=0&&d+2<=e.length?t.getUint16(d,!0):a(),r=d=>d>=0&&d+4<=e.length?t.getUint32(d,!0):a(),i=e.length-22;for(;i>=Math.max(0,e.length-65557)&&!(r(i)===101010256&&i+22+n(i+20)===e.length);i--);(i<0||i<e.length-65557)&&a(),(n(i+4)||n(i+6)||n(i+8)!==n(i+10))&&a();let o=n(i+10),p=r(i+16),h=p+r(i+12);h!==i&&a();let l=[],u=new Set,c=p;for(let d=0;d<o;d++){(c+46>h||r(c)!==33639248)&&a();let y=n(c+28),f=c+46+y+n(c+30)+n(c+32);f>h&&a();let g;try{g=Xo.decode(e.subarray(c+46,c+46+y))}catch{throw new Error("ZIP entry (invalid UTF-8 name): invalid filename")}if(ps(g),d>=Yo)throw new Error(`ZIP entry ${JSON.stringify(g)}: more than ${Yo} entries`);if(u.has(g))throw new Error(`ZIP entry ${JSON.stringify(g)}: duplicate entry`);u.add(g);let b=r(c+24),v=r(c+20),s=r(c+42);if(b>Uo||v>Uo)throw new Error(`ZIP entry ${JSON.stringify(g)}: exceeds 64 MB`);if(n(c+10)!==0)throw new Error(`ZIP entry ${JSON.stringify(g)}: expected stored compression (method 0)`);if(n(c+8)&1)throw new Error(`ZIP entry ${JSON.stringify(g)}: encrypted entries are not supported`);(v!==b||s+30>p||r(s)!==67324752)&&a(g);let m=s+30+n(s+26)+n(s+28);(m+b>p||n(s+8)!==0||n(s+6)!==n(c+8))&&a(g);let w;try{w=Xo.decode(e.subarray(s+30,s+30+n(s+26)))}catch{a(g)}w!==g&&a(g),l.push({name:g,offset:s,start:m,size:b,central:c}),c=f}return c!==h&&a(),{files:l}}function Vp(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),a=Wp(t),n=Gp(t,{filter:i=>i.name!=="__proto__"}),r=Object.create(null);for(let i of a.files){let o=i.name==="__proto__"?t.slice(i.start,i.start+i.size):n[i.name];if(!(o instanceof Uint8Array)||o.length!==i.size)throw new Error(`ZIP entry ${JSON.stringify(i.name)}: invalid size`);r[i.name]=o}return r}var Zp=e=>JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(e));function Ya(e,t){try{return Zp(e)}catch{throw new Error(`${t}: invalid UTF-8 JSON`)}}function cs(e,t,a,n){return["layers.json","base.png","hairmask.png",...n?.cloth?.length?["base_cloth.png"]:[],...Object.keys(e?.layers??{}).map(r=>`${r}.png`),...t?["sprites/sprites.json",...Object.keys(t.layers??{}).map(r=>`sprites/${r}.png`)]:[],...a?["overlays/overlays.json",...(Array.isArray(a.overlays)?a.overlays:[]).flatMap(r=>typeof r?.file=="string"?[`overlays/${r.file}`]:[])]:[]]}function ds(e){let t=Cp(e);if(t.length)throw new Error(t.join(`
`))}function gs(e){return!!e&&typeof e=="object"&&"manifest"in e&&"rig"in e&&"assets"in e&&"release"in e}function Xr(e){let t=Vp(e);if(!Object.hasOwn(t,"avatar.json"))throw new Error("avatar.json: missing file in .mavatar archive");ds(t);let a=Jn(Ya(t["avatar.json"],"avatar.json")),n=Qr(Ya(t["rig.json"],"rig.json")),r=t["built/overlays/overlays.json"]?Ya(t["built/overlays/overlays.json"],"built/overlays/overlays.json"):void 0,i=cs(Ya(t["built/layers.json"],"built/layers.json"),t["built/sprites/sprites.json"]?Ya(t["built/sprites/sprites.json"],"built/sprites/sprites.json"):void 0,r,n),o={},p=[],h=()=>{p.splice(0).forEach(l=>URL.revokeObjectURL(l))};try{for(let l of new Set(i)){let u=URL.createObjectURL(new Blob([new Uint8Array(t[`built/${l}`])],{type:l.endsWith(".json")?"application/json":"image/png"}));p.push(u),o[l]=u}}catch(l){throw h(),l}return{manifest:a,rig:n,assets:o,release:h}}async function Kp(e,t={}){if(gs(e))return e;if(e instanceof Blob)return Xr(await e.arrayBuffer());if(e instanceof ArrayBuffer||e instanceof Uint8Array)return Xr(e);let a=new URL(e,typeof location>"u"?void 0:location.href);if(/\.mavatar$/i.test(a.pathname)){let b=await fetch(a);if(!b.ok)throw new Error(`.mavatar: could not load (${b.status})`);return Xr(await b.arrayBuffer())}a.pathname.endsWith("/")||(a.pathname+="/");let n=b=>{let v=new URL(a);return v.pathname+=b.split("/").map(encodeURIComponent).join("/"),t.version!==void 0&&v.searchParams.set("v",String(t.version)),v.href},r={};async function i(b,v=!1){let s=await fetch(n(b));if(v&&(s.status===404||s.ok&&s.headers.get("content-type")?.includes("text/html")))return;if(!s.ok)throw new Error(`${b}: could not load (${s.status})`);let m=new Uint8Array(await s.arrayBuffer());return r[b]=m,Ya(m,b)}let o=t.rigFile??"rig.json";ps(o);let[p,h,l,u,c]=await Promise.all([i(o),i("built/layers.json"),i("avatar.json",!0),i("built/sprites/sprites.json",!0),i("built/overlays/overlays.json",!0)]);Array.isArray(p?.eyes)&&Array.isArray(h?.eyes)&&(p.eyes=p.eyes.map((b,v)=>{if(!b||typeof b!="object")return b;let s={...b};for(let m of["x0","x1","top","bot"])s[m]===void 0&&(s[m]=h.eyes[v]?.[m]);return s})),r["rig.json"]=new TextEncoder().encode(JSON.stringify(p));let d=cs(h,u,c,p);for(let b of d)b.endsWith(".png")&&(r[`built/${b}`]={size:1});ds(r);let y=Qr(p),f=Object.fromEntries(d.map(b=>[b,n(`built/${b}`)])),g=decodeURIComponent(a.pathname.split("/").filter(Boolean).at(-1)??"Avatar");return{manifest:l===void 0?Lp(g):Jn(l),rig:y,assets:f,release(){}}}async function us(e,t,a={}){let n=!gs(t),r=await Kp(t);try{let i=a.lipSync===void 0?r.manifest.lipSync:{...r.manifest.lipSync,...ei(a.lipSync)},o=a.expressions===void 0?r.manifest.expressions:Mp(r.manifest.expressions,ni(a.expressions)),p=await Tp(e,{...a,...i===void 0?{}:{lipSync:i},...o===void 0?{}:{expressions:o},rig:r.rig,assets:r.assets}),h=p.destroy.bind(p),l=!1;return Object.assign(p,{package:r,destroy(){if(!l){l=!0;try{h()}finally{n&&r.release()}}}})}catch(i){throw n&&r.release(),i}}var ii=Object.freeze(["default","sakura","cyber","moonlight"]),fs=Object.freeze({"grab-nape-squint.webp":"grab_nape","grab-nape.webp":"grab_nape","idle.webp":"idle","idle-2.webp":"idle","idle-3.webp":"idle","hum.webp":"idle","thinking.webp":"thinking","asking.webp":"thinking","writing.webp":"working","typing-bongo.webp":"working","reading.webp":"working","running.webp":"working","searching.webp":"working","delegating.webp":"working","listening.webp":"working","compact.webp":"working","happy.webp":"happy","pat.webp":"happy","puffed.webp":"happy","coaxed.webp":"happy","forgiven.webp":"happy","proud.webp":"happy","surprised.webp":"happy","stretch.webp":"stretch","sulk.webp":"sulk","tired.webp":"sulk","sleeping.webp":"sleeping"}),hs=Object.freeze({idle:"idle",bored:"idle",thinking:"thinking",planning:"thinking",writing:"working",coding:"working",working:"working",reading:"working",terminal:"working",searching:"working",browser:"working",delegating:"working",listening:"working",happy:"happy",pat:"happy",puffed:"happy",coaxed:"happy",forgiven:"happy",proud:"happy",praising:"happy",surprised:"happy",stretch:"stretch",sulk:"sulk",tired:"sulk",sleeping:"sleeping",grab_nape:"grab_nape"}),qc=Object.freeze({idle:"open",working:"open",thinking:"open",happy:"smile",stretch:"closed_then_open",sulk:"open",sleeping:"closed",grab_nape:"squint_baked"});function ms(e,{isDragging:t=!1,headpat:a=!1,isPeeking:n=!1,isTyping:r=!1,isWalking:i=!1,hasOverrideSprite:o=!1,overrideSprite:p=""}={}){if(n||i)return null;if(t)return"grab_nape";if(a)return"happy";if(r)return"working";if(o&&p){let l=String(p).toLowerCase();return Object.prototype.hasOwnProperty.call(fs,l)?fs[l]:null}let h=String(e||"idle").toLowerCase();return Object.prototype.hasOwnProperty.call(hs,h)?hs[h]:null}function Jp(e){return!Number.isFinite(e)||e<0||e>=.16?1:e<.02?1-e/.02*.85:e<.12?0:.35+(e-.12)/.04*.65}var Qn=new Map;async function Qp(e){if(Qn.has(e))return Qn.get(e);let t=fetch(e).then(a=>{if(!a.ok)throw new Error(`Failed to fetch ${e} (${a.status})`);return a.arrayBuffer()}).catch(a=>{throw Qn.delete(e),a});return Qn.set(e,t),t}function he(e,t,a){return Math.max(t,Math.min(a,e))}var Qt=Object.freeze({codingBreathPeriodSec:3.8,workingBreathPeriodSec:3.9,thinkingBreathPeriodSec:4.2,eyeScanLinePeriodSec:3.4,nodPeriodSec:5,nodDurationSec:1.1,nodPitchDeg:1.5,nodTiltDeg:1.25});function oi(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function ec(e,{activity:t="reading",smoothX:a=0,smoothY:n=0,blinkVal:r=1}={}){let i=String(t||"reading").toLowerCase(),o=i==="thinking"||i==="planning",p=i==="writing"||i==="coding"||i==="working",h=i==="reading"||i==="searching"||i==="browser",l=o?Qt.thinkingBreathPeriodSec:p?Qt.codingBreathPeriodSec:Qt.workingBreathPeriodSec,u=.5+.5*Math.sin(e*Math.PI*2/l),c=Qt.nodPeriodSec,d=Math.floor(e/c),y=e-d*c,f=0;if(y>=.4&&y<=.4+Qt.nodDurationSec){let s=Math.sin((y-.4)/Qt.nodDurationSec*Math.PI);f=s*s}let g=d%2===0?1:-1,b=-Qt.nodPitchDeg*f,v=Qt.nodTiltDeg*f*g;if(p)return{eyeOpen:r,breathPeriodSec:l,breath:u,angleX:he(a*2.2+Math.sin(e*.42)*.75,-7,7),angleY:he(-2.4-n*1.1+u*.45+b,-8,4),angleZ:he(Math.sin(e*.3)*.35+v*.75,-5,5),bodyAngleX:he(a*.45,-1.5,1.5),bodyAngleZ:he(Math.sin(e*.25)*.22+v*.12,-1.5,1.5),gazeX:he(Math.sin(e*.55)*.14+a*.18,-.55,.55),gazeY:he(-.24-n*.1+Math.cos(e*.45)*.025,-.5,.2),armSwingL:.015*u,armSwingR:.015*u,elbowBendL:.14,elbowBendR:.14};if(o)return{eyeOpen:r,breathPeriodSec:l,breath:u,angleX:he(-3.8+a*4.2+Math.sin(e*.45)*.8,-10,10),angleY:he(2.6-n*2.2+u*.7+b*.65,-8,10),angleZ:he(-4.2+Math.sin(e*.38)*.7+v*.85,-9,9),bodyAngleX:he(a*1.1+Math.sin(e*.35)*.4,-3,3),bodyAngleZ:he(Math.sin(e*.35)*.55+v*.25,-3,3),gazeX:he(-.34+a*.22+Math.sin(e*.45)*.09,-.75,.75),gazeY:he(.26-n*.16+Math.cos(e*.35)*.05,-.4,.75),armSwingL:.02*u,armSwingR:.02*u,elbowBendL:.08,elbowBendR:.08};if(h){let s=Qt.eyeScanLinePeriodSec,m=Math.floor(e/s),w=(e-m*s)/s,x=w<.8?-.44+oi(w/.8)*.88:.44-oi((w-.8)/.2)*.88,M=m%3*.06,R=(m+1)%3*.06,H=w>=.8?oi((w-.8)/.2):0,le=-.16-(M+(R-M)*H);return{eyeOpen:r,breathPeriodSec:l,breath:u,angleX:he(a*2.6+x*1.6,-8,8),angleY:he(-1.8-n*1.4+u*.55+b,-8,6),angleZ:he(Math.sin(e*.32)*.5+v,-6,6),bodyAngleX:he(a*.8+Math.sin(e*.28)*.35,-2.5,2.5),bodyAngleZ:he(Math.sin(e*.28)*.4+v*.2,-2.5,2.5),gazeX:he(x+a*.16,-.75,.75),gazeY:he(le-n*.1,-.55,.35),armSwingL:.03*u,armSwingR:.03*u,elbowBendL:.12,elbowBendR:.12}}return{eyeOpen:r,breathPeriodSec:l,breath:u,angleX:he(a*3+Math.sin(e*.42)*1.1,-9,9),angleY:he(-1.5-n*1.6+u*.6+b,-8,6),angleZ:he(Math.sin(e*.36)*.55+v,-6,6),bodyAngleX:he(a*.9+Math.sin(e*.3)*.4,-2.5,2.5),bodyAngleZ:he(Math.sin(e*.3)*.45+v*.2,-2.5,2.5),gazeX:he(Math.sin(e*.48)*.16+a*.22,-.65,.65),gazeY:he(-.14-n*.14,-.5,.35),armSwingL:.03*u,armSwingR:.03*u,elbowBendL:.1,elbowBendR:.1}}function er(e){if(!e)return;let t=Math.min(2,window.devicePixelRatio||1),a=e.parentElement,n=e.clientWidth||a?.clientWidth||175,r=e.clientHeight||a?.clientHeight||202,i=Math.max(1,Math.round(n*t)),o=Math.max(1,Math.round(r*t));(e.width!==i||e.height!==o)&&(e.width=i,e.height=o)}function bs({canvas:e,grabCanvas:t=null,mavatarBaseUrl:a="/mavatar",resolveMavatarBytes:n=null,initialSkin:r="default",onReady:i=null,onFallback:o=null}={}){let p=e,h=t||(()=>{let G=document.createElement("canvas");return G.className="gp-mavatar-canvas gp-mavatar-grab",G.setAttribute("data-variant","grab_nape"),G.setAttribute("aria-hidden","true"),p&&p.parentElement&&p.parentElement.appendChild(G),G})();h.setAttribute("data-variant","grab_nape");let l=null,u=null,c=ii.includes(r)?r:"default",d="idle",y="reading",f=0,g=!1,b=!1,v=!1,s=null,m=0,w=0,x=0,M=0,R=0,H=0,le=0,D=0,Z=0,E=0,$=2.6,z=-10,q=0;function k(G=performance.now()){return q>G&&d!=="grab_nape"&&d!=="sleeping"&&d!=="stretch"}function X(G){l&&(G==="happy"||k()?l.setExpression("smile"):l.setExpression("neutral"))}function Y(){let G=g&&d!=="grab_nape"&&!!l,ee=g&&d==="grab_nape"&&!!u;p&&p.classList.toggle("is-active",G),h&&(p&&p.parentElement&&h.parentElement!==p.parentElement&&p.parentElement.appendChild(h),h.classList.toggle("is-active",ee))}function O(G){if(D=0,b||!g||document.hidden)return;let ee=Z?he((G-Z)/1e3,.004,.05):1/60;Z=G,E+=ee;let oe=1-Math.exp(-ee*8.5);if(M+=(w-M)*oe,R+=(x-R)*oe,d==="grab_nape"&&u){er(h);let te=E,be=Math.sin(te*4.4),Le=Math.sin(te*5.8),Ae=he(H/520,-1.25,1.25),je=.5+.5*Math.sin(te*Math.PI*2*.45);u.setExpression("neutral"),u.setParameters({angleX:he(-Ae*14+be*5.5,-24,24),angleY:he(-5+Math.sin(te*3.6)*3.2,-12,8),angleZ:he(-le*.65+be*7.5,-24,24),bodyAngleX:he(-Ae*8.2+be*2.2,-10,10),bodyAngleZ:he(-le*.58-Ae*3+be*5.5,-10,10),gazeX:0,gazeY:0,eyeLOpen:1,eyeROpen:1,eyeSmile:0,eyeSmileL:0,armSwingL:he(.42+Le*.55-Ae*.45,-1,1),armSwingR:he(.42-Le*.55+Ae*.45,-1,1),elbowBendL:he(.32+.24*Math.sin(te*5.8),0,1),elbowBendR:he(.32+.24*Math.cos(te*5.8),0,1),breath:je},1),u.advance(ee,1/ee),D=requestAnimationFrame(O);return}if(!l)return;er(p);let ge=k(),N=ge?"happy":d;X(N),(N==="idle"||N==="working"||N==="thinking"||N==="sulk"||N==="stretch"&&E-f>=2.05)&&E>=$&&(z=E,$=E+3.2+(Math.sin(E*12.9898)*.5+.5)*2.4);let L=Jp(E-z),F=N==="sleeping"?.22:N==="thinking"?1/Qt.thinkingBreathPeriodSec:N==="working"?1/Qt.workingBreathPeriodSec:.31,C=.5+.5*Math.sin(E*Math.PI*2*F),j=0,ne=0,P=0,ae=0,re=0,T=0,_=0,K=1,ie=0,ce=0,me=0,xe=0,we=0,ye=0,ze=0,ke=0;if(N==="sleeping")K=0,j=Math.sin(E*.5)*2,ne=-6.5+C*2.6,P=5.5+Math.sin(E*.4)*1.4,re=1.5;else if(N==="working"||N==="thinking"){let te=ec(E,{activity:N==="thinking"?"thinking":y,smoothX:M,smoothY:R,blinkVal:L});K=te.eyeOpen,C=te.breath,j=te.angleX,ne=te.angleY,P=te.angleZ,ae=te.bodyAngleX,re=te.bodyAngleZ,T=te.gazeX,_=te.gazeY,we=te.armSwingL,ye=te.armSwingR,ze=te.elbowBendL,ke=te.elbowBendR}else if(N==="happy")K=0,ie=1,ce=ge?.68:.45,me=.22,j=he(Math.sin(E*3.8)*8.5+M*5,-18,18),ne=he(Math.abs(Math.sin(E*4.4))*5.5+C*1.5,-8,15),P=he(Math.sin(E*3.8)*7.8,-13,13),ae=he(Math.sin(E*3.8)*2.8,-6,6),re=he(Math.sin(E*3.8+.3)*3.6,-7,7);else if(N==="stretch"){let te=Math.max(0,E-f);if(te<1.85){let be=Math.sin(te/1.85*Math.PI);K=0,ne=18*be,P=Math.sin(te*2.1)*4.5*be,ae=he(-5.5*be,-8,8),re=Math.sin(te*2.1)*2.8*be,we=-.55*be,ye=-.55*be,ze=.15*be,ke=.15*be}else if(te<2.1){let be=(te-1.85)/.25;K=he(be,0,1),ne=C*1.6,P=Math.sin(E*.6)*1.6}else K=L,ne=C*1.6,P=Math.sin(E*.6)*1.6}else N==="sulk"?(K=L,me=-.28,xe=-.35,j=he(Math.sin(E*1.4)*3.5+M*4,-12,12),ne=he(-9.5+C*1.2,-16,4),P=he(Math.sin(E*2.4)*5,-10,10),re=he(Math.sin(E*2.4)*2.2,-5,5),T=he(Math.sin(E*1.2)*.22+M*.3,-.7,.7),_=-.35):(K=L,j=he(M*22+Math.sin(E*.7)*2.8,-28,28),ne=he(-R*15+Math.cos(E*.55)*1.8+C*1.4,-20,20),P=he(-M*6.5+Math.sin(E*.45)*2,-11,11),ae=he(M*5.5,-8,8),re=he(Math.sin(E*.45)*1.8,-5,5),T=he(M*.95,-1,1),_=he(-R*.85,-1,1));l.setParameters({angleX:j,angleY:ne,angleZ:P,bodyAngleX:ae,bodyAngleZ:re,gazeX:T,gazeY:_,eyeLOpen:K,eyeROpen:K,eyeSmile:ie,eyeSmileL:ie,blush:ce,browY:me,browAngle:xe,armSwingL:we,armSwingR:ye,elbowBendL:ze,elbowBendR:ke,breath:C},1),l.advance(ee,1/ee),D=requestAnimationFrame(O)}function J(){!D&&!b&&g&&!document.hidden&&(l||u)&&(Z=0,D=requestAnimationFrame(O))}function U(){D&&(cancelAnimationFrame(D),D=0)}async function B(G,ee,oe){let ge=typeof n=="function"?n(ee):null;if(!ge){let A=await Qp(oe);ge=new Uint8Array(A.slice(0))}if(!ge)throw new Error(`Missing mavatar archive ${ee}`);let N=await us(G,ge,{manual:!0});return N.setAutoIdle(!1),N.setAutoMotion(!1),N}async function W(G){let ee=ii.includes(G)?G:"default";if(l&&u&&ee===c)return!0;let oe=++m;c=ee;let ge=a.replace(/\/$/,"");try{er(p),er(h);let N=await B(p,ee,`${ge}/${ee}.mavatar`);if(b||oe!==m){try{N.destroy()}catch{}return!1}let A=null;try{A=await B(h,`${ee}-grab-nape`,`${ge}/${ee}-grab-nape.mavatar`)}catch{A=null}if(b||oe!==m){try{N.destroy()}catch{}try{A?.destroy()}catch{}return!1}if(l)try{l.destroy()}catch{}if(u)try{u.destroy()}catch{}return l=N,u=A,v=!1,X(d),Y(),typeof i=="function"&&i(),J(),!0}catch(N){return oe===m&&(v=!0,s=String(N?.message||N),typeof o=="function"&&o(N)),!1}}let V=()=>{document.hidden?U():J()};return document.addEventListener("visibilitychange",V),W(c),{setMode(G,{activity:ee=""}={}){if(ee&&(y=String(ee)),!G){g=!1,Y(),U();return}G!==d&&(d=G,f=E,X(G)),g=!0,Y(),J()},setActivity(G){G&&(y=String(G))},setSkin(G){let ee=ii.includes(G)?G:"default";ee!==c&&W(ee)},setPointer(G,ee){w=he(G,-1,1),x=he(ee,-1,1)},setDragMotion({vx:G=0,angleDeg:ee=0}={}){H=Number.isFinite(G)?G:0,le=Number.isFinite(ee)?ee:0},triggerPokeShy(G=2800){let ee=Math.max(1200,Number(G)||2800);q=performance.now()+ee,X("happy")},clearPokeShy(){q=0,X(d)},isReadyForMode(G){return v?!1:G==="grab_nape"?!!u:!!l},isReady(){return!!l&&!v},getLastError(){return s},destroy(){if(b=!0,U(),document.removeEventListener("visibilitychange",V),l){try{l.destroy()}catch{}l=null}if(u){try{u.destroy()}catch{}u=null}try{!t&&h.parentElement&&h.remove()}catch{}}}}function ys({isEnabled:e=()=>!0}={}){let t=null;function a(){if(!e()||typeof window>"u")return null;let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;if(!t)try{t=new i}catch{return null}if(t.state==="suspended")try{t.resume().catch(()=>{})}catch{}return t}function n(i,{type:o="sine",freqStart:p,freqEnd:h,startOffset:l=0,duration:u=.12,peak:c=.055}){let d=i.currentTime+l,y=i.createOscillator(),f=i.createGain();y.type=o,y.frequency.setValueAtTime(p,d),h&&h!==p&&y.frequency.exponentialRampToValueAtTime(Math.max(20,h),d+u),f.gain.setValueAtTime(1e-4,d),f.gain.linearRampToValueAtTime(c,d+Math.min(.02,u*.25)),f.gain.exponentialRampToValueAtTime(1e-4,d+u),y.connect(f),f.connect(i.destination),y.start(d),y.stop(d+u+.015)}function r(i){if(!e())return!1;let o=a();if(!o)return!1;try{return i==="CHIME"?(n(o,{type:"sine",freqStart:1046.5,freqEnd:1174.7,duration:.09,peak:.045}),n(o,{type:"sine",freqStart:1567.98,freqEnd:1567.98,startOffset:.07,duration:.13,peak:.04})):i==="PURR"?(n(o,{type:"triangle",freqStart:120,freqEnd:138,duration:.14,peak:.055}),n(o,{type:"triangle",freqStart:132,freqEnd:112,startOffset:.15,duration:.16,peak:.045})):i==="SPARKLE"?(n(o,{type:"sine",freqStart:1318.5,startOffset:0,duration:.08,peak:.04}),n(o,{type:"sine",freqStart:1661.2,startOffset:.055,duration:.09,peak:.042}),n(o,{type:"sine",freqStart:1975.5,startOffset:.11,duration:.14,peak:.045})):i==="BOING"?(n(o,{type:"sine",freqStart:250,freqEnd:520,duration:.09,peak:.05}),n(o,{type:"sine",freqStart:520,freqEnd:310,startOffset:.08,duration:.1,peak:.035})):i==="ANGRY"&&(n(o,{type:"sawtooth",freqStart:230,freqEnd:170,duration:.08,peak:.03}),n(o,{type:"sawtooth",freqStart:210,freqEnd:145,startOffset:.09,duration:.09,peak:.03})),!0}catch{return!1}}return{play:r,unlock:()=>!!a()}}var vs={quiet:[75e3,14e4],normal:[35e3,65e3],lively:[18e3,32e3]};function xs(e="normal",t=Math.random){let a=vs[e]||vs.normal,[n,r]=a,i=Math.max(0,Math.min(.999999,Number(t())));return Math.round(n+i*(r-n))}function ws(e={}){return!(!e||typeof e!="object"||e.isDragging||e.isDropping||e.isSleeping||e.isChatOpen||e.isWaitingReply||e.isApprovalActive||e.isAgentBusy||e.isContextMenuOpen||e.isHiddenByBlacklist||e.isSettingsOpen)}var tr={catgirl:[{pose:"loaf",text:"\u50CF\u5C0F\u9762\u5305\u4E00\u6837\u8DB4\u5728\u8FB9\u4E0A\u966A\u4F60\u5199\u4EE3\u7801\u55B5~"},{pose:"stretch",text:"\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726 \u4E3B\u4EBA\u4E5F\u52A8\u52A8\u80A9\u8180\u5440"},{pose:"drink",text:"\u5428\u5428\u5428\u70AB\u534A\u676F\u6C34\uFF0C\u63D0\u9192\u4E3B\u4EBA\u522B\u4E00\u76F4\u76EF\u7740\u5C4F\u5E55~"},{pose:"yawn",text:"\u54C8\u554A\u2026\u4EE3\u7801\u8DD1\u5F97\u633A\u7A33\u561B\uFF0C\u6211\u5728\u65C1\u8FB9\u772F\u4F1A\u513F\u773C\u775B\u55B5"},{pose:"happy",text:"\u56DB\u8292\u661F\u53D1\u9970\u4E00\u95EA\u4E00\u95EA\u7684\uFF0C\u4ECA\u5929\u624B\u611F\u4E0D\u9519\u5BF9\u5427\u2726"},{pose:"thinking",text:"\u6211\u5728\u6084\u6084\u6570\u4E3B\u4EBA\u4E00\u5171\u6572\u4E86\u591A\u5C11\u6B21\u56DE\u8F66\u952E\u55B5\u2026"}],roast_dev:[{pose:"puffed",text:"\u8FD9\u4E48\u4E45\u6CA1\u52A8\u9759\uFF0C\u4E0D\u4F1A\u5728\u618B\u4E00\u4E2A\u60CA\u5929\u5927\u91CD\u6784\u5427\uFF1F"},{pose:"drink",text:"\u5148\u559D\u53E3\u5496\u5561\u51B7\u9759\u4E0B\uFF0C\u7B49\u4E0B Bug \u81EA\u5DF1\u5C31\u8DD1\u51FA\u6765\u4E86"},{pose:"loaf",text:"\u8DB4\u7740\u56F4\u89C2\u4F60\u5199\u4EE3\u7801\u6BD4\u770B\u756A\u4E0B\u996D\u591A\u4E86\u3002"},{pose:"stretch",text:"\u9888\u690E\u53D1\u51FA\u6297\u8BAE\u8B66\u544A\u5566\uFF0C\u4F38\u4E2A\u61D2\u8170\u518D\u7EE7\u7EED\u5377\uFF01"},{pose:"thinking",text:"\u521A\u624D\u90A3\u6BB5\u903B\u8F91\u6211\u770B\u633A\u987A\u773C\u7684\uFF0C\u53EF\u522B\u624B\u6ED1\u5220\u6389\u4E86\u554A~"},{pose:"proud",text:"\u4ECA\u65E5\u62A5\u9519\u8BA1\u6570\u8FD8\u7B97\u53EF\u63A7\uFF0C\u7EE7\u7EED\u4FDD\u6301\u96F6\u7EA2\u5B57\uFF01"}],gentle_senpai:[{pose:"drink",text:"\u7A0D\u5FAE\u62BF\u4E00\u53E3\u6E29\u6C34\u6B47\u5341\u79D2\u5427\uFF0C\u8282\u594F\u6162\u4E00\u70B9\u4E5F\u6CA1\u5173\u7CFB~"},{pose:"loaf",text:"\u6211\u5C31\u5B89\u9759\u8DB4\u5728\u4E00\u65C1\u5B88\u7740\uFF0C\u9047\u5230\u96BE\u9898\u968F\u65F6\u70B9\u6211\u8BF4\u8BDD\u54E6"},{pose:"stretch",text:"\u4E45\u5750\u5BB9\u6613\u80A9\u9178\u5462\uFF0C\u4E00\u8D77\u62AC\u624B\u4F38\u4E2A\u61D2\u8170\u5427\u2726"},{pose:"happy",text:"\u4E00\u70B9\u70B9\u63A8\u8FDB\u5C31\u5DF2\u7ECF\u5F88\u68D2\u5566\uFF0C\u4E0D\u7528\u6025\u7740\u4E00\u53E3\u5403\u6210\u80D6\u5B50~"},{pose:"yawn",text:"\u773C\u775B\u89C9\u5F97\u5E72\u7684\u8BDD\uFF0C\u8BB0\u5F97\u671B\u4E24\u773C\u7A97\u5916\u653E\u677E\u4E00\u4E0B"}],tsundere:[{pose:"puffed",text:"\u54FC\uFF0C\u6211\u624D\u4E0D\u662F\u4E00\u76F4\u5728\u7B49\u4F60\u5F00\u53E3\u5462\uFF0C\u53EA\u662F\u987A\u4FBF\u8DEF\u8FC7\uFF01"},{pose:"loaf",text:"\u684C\u9762\u4E0A\u8FD9\u5757\u5730\u65B9\u521A\u597D\u88AB\u6211\u5F81\u7528\u6652\u592A\u9633\u4E86\u55B5~"},{pose:"drink",text:"\u5582\u3001\u5582\uFF0C\u518D\u4E0D\u559D\u6C34\u5F85\u4F1A\u5934\u6655\u6211\u53EF\u4E0D\u7BA1\u4F60\u54E6\u2026\u{1F4A7}"},{pose:"coaxed",text:"\u5176\u5B9E\u2026\u4F60\u4E13\u5FC3\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8FD8\u633A\u9760\u8C31\u7684\u561B\u3002"},{pose:"stretch",text:"\u624D\u4E0D\u662F\u65E0\u804A\u5462\uFF0C\u732B\u732B\u505A\u4E2A\u62C9\u4F38\u5F88\u6B63\u5E38\u5427\uFF01"}],genki:[{pose:"happy",text:"\u8036\uFF01\u80FD\u91CF\u6761\u6EE1\u683C\u5F85\u547D\u4E2D\uFF0C\u968F\u65F6\u51C6\u5907\u966A\u4E3B\u4EBA\u51B2\u523A\u2726"},{pose:"stretch",text:"\u4E00\u4E8C\u4E09\u4F38\u61D2\u8170\uFF01\u72B6\u6001\u8D85\u7EDD\u597D\u55B5~"},{pose:"drink",text:"\u5E72\u676F\u65F6\u95F4\uFF01\u70AB\u5B8C\u8FD9\u53E3\u6C34\u7EE7\u7EED\u5237\u7EFF\u6240\u6709\u6D4B\u8BD5\uFF01"},{pose:"proud",text:"\u4ECA\u5929\u4E5F\u662F\u6548\u7387\u62C9\u6EE1\u7684\u4E00\u5929\uFF0C\u68D2\u68D2\u54D2\u2726"},{pose:"loaf",text:"\u4E34\u65F6\u5145\u7535\u8DB4\u4E09\u5341\u79D2\uFF0C\u4E0B\u4E00\u8F6E\u7ACB\u523B\u6EE1\u8840\u590D\u6D3B~"}],concise:[{pose:"drink",text:"\u8865\u6C34\u63D0\u9192\uFF1A\u559D\u53E3\u6C34\u3002"},{pose:"stretch",text:"\u4E45\u5750\u63D0\u793A\uFF1A\u6D3B\u52A8\u4E00\u4E0B\u80A9\u9888\u3002"},{pose:"loaf",text:"\u5F85\u547D\u4E2D\uFF0C\u6709\u9700\u8981\u968F\u65F6\u70B9\u51FB\u5BF9\u8BDD\u3002"},{pose:"happy",text:"\u5F53\u524D\u72B6\u6001\u6B63\u5E38\uFF0C\u7EE7\u7EED\u4FDD\u6301\u8282\u594F\u2726"},{pose:"idle",text:"\u96F7\u8FBE\u5F85\u547D\uFF0C\u968F\u65F6\u54CD\u5E94\u6307\u4EE4\u3002"}]};function ks(e,t={},a=Math.random){let n=Array.isArray(e)&&e.length?e:tr.catgirl,r=t?.lastLine||"",i=t?.lastPose||"",o=n.filter(l=>l.text!==r&&l.pose!==i);o.length||(o=n.filter(l=>l.text!==r)),o.length||(o=n.filter(l=>l.pose!==i)),o.length||(o=n);let p=Math.max(0,Math.min(.999999,Number(a()))),h=o[Math.floor(p*o.length)];return{text:h.text,pose:h.pose}}var ar="0.9.0-d4854c1a";function tc(e){if(!(e>0)||!Number.isFinite(e))return"\u5373\u5C06\u5237\u65B0";let t=Math.max(1,Math.round(e/1e3)),a=Math.floor(t/86400),n=Math.floor(t%86400/3600),r=Math.floor(t%3600/60);return a?a+"d"+n+"h":n?n+"h"+r+"m":Math.max(1,r)+"m"}function ac(e,t){try{let A=function(){let S=pe?.settings?.skin||"default",Q=jn(W,S,!1);p.style.setProperty("--pet-accent",Q.accent),h.style.setProperty("--pet-accent",Q.accent)},L=function(){if(!N)return;let S=!!String(oe?.value||"").trim()&&!$t;N.classList.toggle("is-ready",S)},me=function(){try{let Q=String(window.location?.pathname||"").match(/\/c\/([a-zA-Z0-9_-]{8,96})/);if(Q)return Q[1];let Se=String(window.location?.hash||"").match(/\/c\/([a-zA-Z0-9_-]{8,96})/);if(Se)return Se[1]}catch{}return""},we=function(S=!1){let Q=me();Q&&(S||Q!==xe)&&(xe=Q,nt({type:"meterRefresh",conversationId:Q}))},Ie=function(S){if(!S)return!1;if(Ae.has(S))return!0;let Q=new Image,Ce=()=>{Ae.add(S),n()&&Ee(!0)};return Q.onload=()=>{typeof Q.decode=="function"?Q.decode().then(Ce,Ce):Ce()},Q.onerror=()=>{Ae.add(S)},Q.src=S,!1},nt=function(S){try{typeof window.__geminiPetCmd=="function"&&window.__geminiPetCmd(JSON.stringify(S))}catch{}},pi=function(){try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(S=>{S!==p&&(S.removeAttribute("data-gp-live"),S.remove())})}catch{}},Ka=function(S=Date.now()){return!!($t||qt&&S<sa)},wn=function(S,Q,Ce=6500){Ct&&(clearTimeout(Ct),Ct=null),qt=S||"",ha=Q||"",sa=qt?Date.now()+Ce:0,qt&&(Ct=setTimeout(()=>{if(Ct=null,!n()){At();return}Date.now()>=sa-30&&(qt="",ha="",sa=0,Ee(!0))},Ce+40)),Ee(!0)},sr=function(){Gt&&(clearTimeout(Gt),Gt=null),oa&&(clearTimeout(oa),oa=null)},St=function(S,Q,Ce=3600,Se=""){if(!n()){At();return}sr();let _e=Math.max(600,Number(Ce)||3600);pt=S,Oe=Q,Ma=Se,ct=Date.now()+_e,Ee(!0),Gt=setTimeout(()=>{if(Gt=null,!n()){At();return}Date.now()>=ct-30&&(pt="",Oe="",Ma="",ct=0,Ee(!0))},_e+40)},ci=function(S=!0){let Q=Date.now();Ve&&(clearTimeout(Ve),Ve=null),Me=Q+500,S&&te.triggerPokeShy(2800),Ee(!0),Ve=setTimeout(()=>{Ve=null,Me=0,n()&&Ee(!0)},520)},Ms=function(){let S=Date.now();if(Pa=S,Je.play("PURR"),sr(),ci(!0),ct>S&&(pt==="dizzy"||pt==="redhot")||$e&&$e.getShakeScore()>=5){$e&&$e.setShakeScore(0),ct=0,St("coaxed","\u54FC\u2026\u5495\u565C\u565C\u2026\u624D\u4E0D\u662F\u56E0\u4E3A\u88AB\u987A\u6BDB\u624D\u539F\u8C05\u4F60\u55B5\uFF01",3400,"\u2665"),nt({type:"headpat"});return}if(pe?.main?.status==="error"){ct=0,St("forgiven","\u597D\u561B\u2026\u770B\u5728\u4E3B\u4EBA\u6478\u5934\u54C4\u6211\u7684\u4EFD\u4E0A\uFF0C\u5C31\u4E0D\u8DDF\u62A5\u9519\u8BA1\u8F83\u5566\u55B5~",3200,"\u2665"),nt({type:"headpat"});return}fa=S+2800,Ee(!0),oa=setTimeout(()=>{oa=null,n()&&Ee(!0)},2850),nt({type:"headpat"}),pe?.chatOnline&&pe?.settings?.ambientAiEnabled!==!1&&nt({type:"ambientPoke",kind:"pat"})},cr=function(S){if(Mt=!!S,W.style.display=Mt?"":"none",Mt){Je.unlock(),A();let Q=pe?.affinity?.label||"",Ce=(pe?.tonePresets||[]).find(Se=>Se.id===(pe?.settings?.tonePreset||"catgirl"));V&&(V.textContent=Ce?.label||"Gemini \u5A18"),G&&(G.textContent=Q),L(),setTimeout(()=>{try{oe?.focus()}catch{}},20)}else $t||wn("","",0);Ee(!0)},dr=function(){if(!n()){At();return}let S=Date.now();if(Pa=S,pe?.settings?.typingSync===!1||pe?.settings?.staticFocusMode)return;let Q=S<kn;kn=S+2200,Fa&&clearTimeout(Fa),Fa=setTimeout(()=>{Fa=null,n()&&Date.now()>=kn-20&&Ee(!0)},2250),!Q&&!$e?.isDragging()&&Ee(!0),pr.notifyInput(),vn=vn.filter(Se=>S-Se<1500),vn.push(S);let Ce=pe?.main?.status||"idle";$e.isDragging()||fa>S||Ka(S)||Ce!=="idle"&&Ce!=="bored"||(vn.length>=9?(pt!=="happy"||S>ct-500)&&St("happy","\u54C7\uFF01\u4E3B\u4EBA\u6253\u5B57\u624B\u901F\u597D\u50CF\u95EA\u7535\u5440\u2726",2400,"\u2726"):!at&&pt!=="dizzy"&&pt!=="redhot"&&(pt!=="listening"||S>ct-400)&&St("listening","\u55EF\u55EF\uFF0C\u8BA4\u771F\u542C\u4E3B\u4EBA\u6572\u6307\u4EE4\u4E2D\u55B5\uFF5E",2e3,"\u266A"))},Ss=function(S){if(!S)return!1;if(p.parentElement!==S){try{getComputedStyle(S).position==="static"&&(S.style.position="relative")}catch{}S.appendChild(p),Va=S}try{ye.attachToAnchor(S)}catch{}let Q=Cr(S);if(Sa!==Q){if(Sa)try{Sa.removeEventListener("input",dr,!0)}catch{}Sa=Q,Sa.addEventListener("input",dr,!0)}return!0},As=function(S="render"){if(!n())return At(),!1;pi();let Q=Ja.probe(S);if(Q&&Va&&!ye.el.isConnected)try{ye.attachToAnchor(Va)}catch{}return Q&&we(!1),Q},Es=function(S){let Ce=(S==="loaf"?-2:-8)+lt;p.style.right=Math.round(zt)+"px",p.style.bottom="calc(100% + "+Math.round(Ce)+"px)"},di=function(){let S=Number(pe?.settings?.quotaThreshold??5);return Number.isFinite(S)?Math.max(1,Math.min(50,Math.round(S))):5},gr=function(S){if(!S||!Array.isArray(S.groups)||!S.groups.length)return ta;ir=S;let Q=String(S?.speed?.model||pe?.main?.modelName||""),Ce=/claude|anthropic|sonnet|opus|haiku|gpt/i.test(Q),Se=S.groups.find(Ot=>{let aa=((Ot.id||"")+" "+(Ot.name||"")).toLowerCase();return Ce?/3p|claude|anthropic|gpt/.test(aa):/gemini/.test(aa)})||S.groups[0];if(!Se)return ta;let _e=Ot=>{if(!Ot||Ot.available===!1||Ot.disabled)return null;if(Ot.expired)return 1;let aa=typeof Ot.remaining=="number"?Ot.remaining:Ot.remainingFraction;return typeof aa=="number"&&Number.isFinite(aa)&&aa>=0&&aa<=1?aa:null},rt=Se.windows?.["5h"]||Se.fiveHour,xt=Se.windows?.weekly||Se.weekly,gt=_e(rt),Ft=_e(xt),He=[];gt!==null&&He.push("5h "+Math.round(gt*100)+"%"),Ft!==null&&He.push("\u5468 "+Math.round(Ft*100)+"%");let Et=Se.name||Se.id||"\u5F53\u524D\u6A21\u578B",ya=He.length?Et+" \xB7 "+He.join(" \xB7 "):Et,Ba=null,It=null,Ue=null;gt!==null&&(Ft===null||gt<=Ft)?(Ba="5h\u989D\u5EA6",It=gt,Ue=rt):Ft!==null&&(Ba="\u5468\u989D\u5EA6",It=Ft,Ue=xt);let Qe=di(),ht=It!==null&&It<Qe/100,va=It!==null?It*100:100,Vt=va<1&&va>0?va.toFixed(1):String(Math.round(va)),fr=Ue?.resetAt?Math.max(0,Date.parse(Ue.resetAt)-Date.now()):0,Te=tc(fr);ta={groupName:Et,fivePct:gt!==null?Math.round(gt*100):null,weekPct:Ft!==null?Math.round(Ft*100):null,minFrac:It,isLow:ht,summaryText:ya,alertText:ht?"\u26A0 "+Et+" "+Ba+"\u4EC5\u5269 "+Vt+"%\uFF08"+Te+"\u540E\u5237\u65B0\uFF09\uFF0C\u5FEB\u6CA1\u7535\u5566\u55B5\u{1F50B}":""};let Ze=pe?.settings?.quotaAlert!==!1,wt=Date.now();return ht&&Ze&&(!or||wt-li>3e5)&&(li=wt,St("tired",ta.alertText,7e3,"\u{1F50B}"),nt({type:"quotaAlert",message:ta.alertText})),or=ht,Da()&&ba&&ba.ensureSettingsMounted(),ta},Ee=function(S){if(!As()||!pe)return;let Q=pe.settings||{},Ce=Q.displayMode!=="desktop";if(p.setAttribute("data-hidden",Ce?"0":"1"),!Ce)return;let Se=Date.now(),_e=pe.main||{},rt=pe.subagents||[],xt=Array.isArray(pe.pendingConfirmations)?pe.pendingConfirmations:[],gt=xt.find(se=>se.kind==="approval"),Ft=pe.ambientBubble&&(!pe.ambientBubble.expiresAt||Se<pe.ambientBubble.expiresAt)?pe.ambientBubble:null,He=Se<fa,Et=Se<ct&&pt,ya=Ka(Se),Ba=Se<I,It=ya||_e.active&&_e.status!=="idle"&&_e.status!=="bored"&&_e.status!=="sleeping";pe.compactEvent&&pe.compactEvent.id&&pe.compactEvent.id!==P&&(P=pe.compactEvent.id,Q.compactNotify!==!1&&!$e.isDragging()&&!It&&St("compact",pe.compactEvent.summary||"\u4E0A\u4E0B\u6587\u5DF2\u81EA\u52A8\u538B\u7F29\u7626\u8EAB",3e3,""));let Ue=Ft&&!gt&&!Mt&&!ya&&!It?Ft:null;if(Ue&&Ue.id!==ne){if(ne=Ue.id,sr(),ct=0,fa=0,Q.soundEnabled!==!1){let de=Ue.mood;Je.play(de==="redhot"||de==="puffed"?"ANGRY":de==="pat"||de==="coaxed"?"PURR":de==="celebrating"?"SPARKLE":"CHIME")}let se=Math.max(1200,(Ue.expiresAt||Se+8500)-Se);ae&&clearTimeout(ae),ae=setTimeout(()=>{!j&&n()&&Ee(!0)},se+120)}let Qe=$e.isDragging(),ht=$e.isDragMoved(),va=$e.getShakeScore(),Vt=_e.status||"idle",fr=!xn||Vt==="error"||Vt==="waiting_approval"||Vt==="celebrating"||Vt==="praising";if(Vt!==xn){if(fr||Se-rr>=si)xn=Vt,rr=Se,ma&&(clearTimeout(ma),ma=null);else if(!ma){let se=Math.max(40,si-(Se-rr)+10);ma=setTimeout(()=>{ma=null,n()&&Ee(!0)},se)}}let Te=xn||Vt,Ze=_e.actionText||"\u5F85\u673A\u4E2D";typeof Ze=="string"&&Ze.includes("Gemini \u5A18\u5DF2\u4E0A\u7EBF")?_t?Ze="\u6B63\u5728\u5F85\u673A\uFF0C\u968F\u65F6\u53EB\u6211\u55B5~":_t=!0:(_e.active||Vt&&Vt!=="idle")&&(_t=!0);let wt="";Qe&&ht?va>=9?(Te="redhot",Ze="\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",wt="\u{1F4A2}"):va>=5?(Te="dizzy",Ze="\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",wt="\u{1F4AB}"):(Te="grab_nape",Ze="\u545C\u54C7\u54C7\u522B\u62CE\u4EBA\u5BB6\u540E\u9888\u76AE\u561B >_<",wt="\u{1F4A6}"):gt?(Te="waiting_approval",Ze=gt.summary||_e.actionText||"\u6709\u540E\u53F0\u5BF9\u8BDD\u6B63\u5728\u7B49 Allow/Reject \u786E\u8BA4\u55B5\uFF01",wt="\u23F3"):ya?$t?(Te="thinking",Ze="\u8BA4\u771F\u601D\u8003\u56DE\u590D\u4E2D\u2026",wt="\u{1F4AD}"):(Te=qt,Ze=ha||"\u2026",wt="\u2726"):He?(Te="pat",Ze=at==="loaf"?"\u8DB4\u7740\u88AB\u4E3B\u4EBA\u547C\u565C\u547C\u565C\u2026\u6696\u547C\u547C\u7684\u55B5\uFF5E":"\u547C\u565C\u565C\u2026\u518D\u591A\u6478\u4E24\u4E0B\u55B5\uFF5E",wt="\u2665"):_e.status==="praising"&&(!Et||pt==="loaf")?(Te="praising",Ze=_e.praiseLine||_e.actionText||"\u8F9B\u82E6\u5566~ \u8FD9\u5757\u4EA4\u63A5\u5F97\u5F88\u6F02\u4EAE\uFF01",wt="\u2665"):Et?(Te=pt,Ze=Oe||Li[pt]||Ze,wt=Ma||""):lt>28?(Te="floating",Ze="\u60AC\u505C\u5728\u534A\u7A7A\u5077\u770B\u4E3B\u4EBA\u5199\u5B57~\uFF08\u62D6\u4E0B\u53BB\u6216\u70B9\u5F52\u4F4D\u843D\u4E0B\uFF09"):at==="float"?(Te="floating",Ze=It?"\u53CD\u91CD\u529B\u60AC\u6D6E\u76EF\u7740\u5E72\u6D3B\u4E2D\uFF1A"+(_e.actionText||"\u5DE5\u4F5C"):"\u53CD\u2014\u2014\u91CD\u2014\u2014\u529B\u2014\u2014\u55B5\uFF5E\uFF08\u6B63\u5728\u7A7A\u4E2D\u7FFB\u8EAB\uFF09"):at==="loaf"?(Te="loaf",Ze=It?"\u8DB4\u5728\u8F93\u5165\u6846\u4E0A\u76D1\u5DE5\u4E2D\uFF1A"+(_e.actionText||"\u5DE5\u4F5C"):"\u8212\u8212\u670D\u670D\u8DB4\u5728\u8F93\u5165\u6846\u7BEE\u5B50\u4E0A\u6652\u592A\u9633\u55B5\uFF5E"):Ue?(Te=Ue.mood||"happy",Ze=Ue.text||Ze,wt=Ue.mood==="celebrating"?"\u2726":Ue.mood==="oops"?"\u{1F4A6}":""):Ye!==0&&!It&&(Te="terminal",Ze=Ye>0?"\u6E9C\u8FBE\u6E9C\u8FBE\u2026\u5411\u53F3\u5DE1\u903B\u8FB9\u6846\u55B5\uFF5E":"\u54D2\u54D2\u54D2\u2026\u5728\u8F93\u5165\u6846\u4E0A\u6563\u6B65\u5DE1\u903B\u4E2D\uFF5E"),Es(Te);let Ot=pe.sentinel?.context,aa=Number(Ot?.lastCompactionAt||0),tn=Pn(Ot);Ot?.state==="AMNESIA_WINDOW"&&tn&&tn!==vt&&(dt=aa,vt=tn,ut=!1,it&&clearTimeout(it),it=setTimeout(()=>{it=null,ut=!0,Fe=tn;try{window.sessionStorage?.setItem("gp_seen_compaction_key",tn)}catch{}n()&&Ee(!0)},_i));let vi={dismissedCompactionAt:ve,dismissedCompactionKey:Fe,amnesiaUiExpired:ut},hr=Fn(pe,vi).digest+"|"+(tt?"1":"0"),_s=xt.map(se=>`${se.id}:${se.remindCount||0}:${se.canQuickAction}:${se.elapsedSec||0}`),an=re.sync(_e,{hovered:j}),xi=JSON.stringify({h:He,pk:Te,dl:Ze,fx:wt,b:nr,m:_e,s:rt,d:Q.displayMode,p:Q.praiseMode,sk:Q.skin||"default",ha:Q.headAccessory||"auto",pp:Q.pixelProps===!0,mp:at,dr:Qe&&ht,lf:lt>28,wl:Ye,lb:Ba,pj:Me>Se,fl:Wt,ap:Za,pc:_s,cpo:Mt,ab:Ue?Ue.id:"",cb:an.visible?`${an.turnId}:${an.text}`:"",cw:$t,am:qt,au:sa>Se,sn:hr});if(!S&&xi===Wa)return;Wa=xi;let wi=!1;for(let se of xt){let de=st.get(se.id);(de===void 0||(se.remindCount||0)>de)&&(wi=!0),st.set(se.id,se.remindCount||0)}if(wi&&Q.alertSound!==!1&&Je.play("CHIME"),hr!==yt){yt=hr;let se=Pi({surface:"composer",state:pe,badgeOpts:vi})+Fi({surface:"composer",state:pe,expanded:tt});se?(J.style.display="",J.innerHTML=se,J.querySelectorAll("[data-gp-amnesia-close]").forEach(de=>{de.addEventListener("mousedown",fe=>fe.stopPropagation()),de.addEventListener("click",fe=>{if(fe.stopPropagation(),ve=dt||Number(pe?.sentinel?.context?.lastCompactionAt||0)||1,Fe=vt||Pn(pe?.sentinel?.context),Fe)try{window.sessionStorage?.setItem("gp_seen_compaction_key",Fe)}catch{}Ee(!0)})}),J.querySelectorAll("[data-gp-anchor-copy]").forEach(de=>{de.addEventListener("mousedown",fe=>fe.stopPropagation()),de.addEventListener("click",fe=>{fe.stopPropagation();let Ne=de.getAttribute("data-gp-anchor-copy")||"";Ne&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(Ne).catch(()=>{})})}),J.querySelectorAll("[data-gp-sentinel-copy]").forEach(de=>{de.addEventListener("mousedown",fe=>fe.stopPropagation()),de.addEventListener("click",fe=>{fe.stopPropagation();let Ne=de.getAttribute("data-gp-sentinel-copy")||"";Ne&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(Ne).catch(()=>{})})}),J.querySelectorAll("[data-gp-sentinel-snooze]").forEach(de=>{de.addEventListener("mousedown",fe=>fe.stopPropagation()),de.addEventListener("click",fe=>{fe.stopPropagation(),nt({type:"sentinelSnooze",durationMs:9e4})})}),J.querySelectorAll("[data-gp-duty-toggle]").forEach(de=>{de.addEventListener("mousedown",fe=>fe.stopPropagation()),de.addEventListener("click",fe=>{fe.stopPropagation(),tt=!tt,Ee(!0)})}),J.querySelectorAll("[data-gp-duty-ack]").forEach(de=>{de.addEventListener("mousedown",fe=>fe.stopPropagation()),de.addEventListener("click",fe=>{fe.stopPropagation(),tt=!1,nt({type:"dutyAck"})})})):(J.style.display="none",J.innerHTML="")}let ki=JSON.stringify(xt);ki!==et&&(et=ki,To(xt,Se,ft),xt.length?(U.style.display="",U.innerHTML=Co({surface:"composer",items:xt,maxVisible:4,guardState:ft,nowMs:Se}),setTimeout(()=>{n()&&U.querySelectorAll(".gp-card-act.allow.is-cooling").forEach(se=>se.classList.remove("is-cooling"))},sn+20),U.querySelectorAll("[data-gpc-del]").forEach(se=>{se.addEventListener("mousedown",de=>de.stopPropagation()),se.addEventListener("click",de=>{de.stopPropagation();let fe=se.getAttribute("data-gpc-del");fe&&nt({type:"confirmationDismiss",id:fe})})}),U.querySelectorAll("[data-gpc-focus]").forEach(se=>{se.addEventListener("mousedown",de=>de.stopPropagation()),se.addEventListener("click",de=>{de.stopPropagation();let fe=se.getAttribute("data-gpc-focus");fe&&(se.disabled=!0,nt({type:"confirmationFocus",id:fe}),setTimeout(()=>{n()&&se.isConnected&&(se.disabled=!1)},1200))})}),U.querySelectorAll("[data-gpc-act]").forEach(se=>{se.addEventListener("mousedown",de=>de.stopPropagation()),se.addEventListener("click",de=>{de.stopPropagation();let fe=se.getAttribute("data-gpc-id"),Ne=se.getAttribute("data-gpc-act");if(fe&&Ne){let Mr=se.closest(".gp-card")?.getAttribute("data-risk")||"low",Cn=Lo({confId:fe,decision:Ne,riskLevel:Mr,nowMs:Date.now(),state:ft});if(!Cn.allowed){if(Cn.reason==="needs_arm"){let _n=se.textContent;se.classList.add("is-armed"),se.textContent="\u518D\u70B9\u786E\u8BA4",setTimeout(()=>{!n()||se.disabled||Date.now()>(ft.armedUntil.get(fe)||0)&&(se.classList.remove("is-armed"),se.textContent=_n)},qn+30)}return}se.disabled=!0,nt({type:"confirmationAction",id:fe,decision:Ne})}})}),U.querySelectorAll("[data-gpc-card]").forEach(se=>{se.addEventListener("click",de=>{de.stopPropagation();let fe=se.getAttribute("data-gpc-card");fe&&nt({type:"confirmationFocus",id:fe})})}),U.querySelector("[data-gpc-clear]")?.addEventListener("click",se=>{se.stopPropagation(),nt({type:"confirmationDismissAll"})})):(U.style.display="none",U.innerHTML=""));let mt=$e.getActiveSkin();$e.syncRigSkin(!1),O.style.display=Q.pixelProps===!0?"":"none";let xa=Te==="pat"?"pat.webp":Sr[Te]||"idle.webp";if(!He&&!Qe&&!Et&&!ya&&_e.status==="celebrating"&&rt.length>0&&Te==="celebrating")xa="proud.webp";else if(!He&&!Qe&&!Et&&!ya&&Ye!==0)xa=Za%2===0?"running.webp":"happy.webp";else if(!He&&!Qe&&!Et&&!ya&&!at&&(Te==="idle"||Te==="bored")){let se=Za%16;Te==="bored"?xa=se===6||se===7||se===14||se===15?"yawn.webp":"hum.webp":xa=se===5||se===6?"idle-2.webp":se===11||se===12?"idle-3.webp":se===15?"yawn.webp":"idle.webp"}let mr=!1,Mi=!1,br={"compact.webp":"reading.webp","grab-nape.webp":"grab-nape-squint.webp"},An=br[xa]||xa,En=(se=>{let de=br[se]||se;if(mt!=="default"){let fe="skins/"+mt+"/";if(r[fe+de])return r[fe+de];if(de==="edge_left_peek.webp"&&r[fe+"edge_right_peek.webp"])return mr=!0,r[fe+"edge_right_peek.webp"];if(de==="mini.webp"&&r[fe+"reading.webp"])return r[fe+"reading.webp"];if(r[de])return Mi=!0,r[de];if(r[fe+"idle.webp"])return r[fe+"idle.webp"]}return r[de]?r[de]:de==="edge_left_peek.webp"&&r["edge_right_peek.webp"]?(mr=!0,r["edge_right_peek.webp"]):de==="mini.webp"?r["reading.webp"]||r["idle.webp"]||"":r["idle.webp"]||$e.resolveSprite(de)})(xa),$a=_e.status==="praising"&&!Qe&&!He,Tt=["gp-main"];Qe&&ht?Tt.push("gp-dragged"):Te==="dizzy"||Te==="redhot"?Tt.push("gp-dizzy"):Te==="loaf"?Tt.push("gp-loaf"):Te==="floating"?Tt.push("gp-floating"):Ye!==0?Tt.push("gp-walking"):$a?Tt.push("gp-praising"):(He||Te==="celebrating"||Te==="happy"||Te==="coaxed")&&Tt.push("gp-happy"),Ba&&Tt.push("gp-land"),Wt!==mr&&Tt.push("gp-flip-left");let Ps='<svg class="gp-pat-hand" viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><path d="M8 16 C8 10 13 6 19 6 C25 6 29 10 29 15 C29 20 25 23 18 23 C12 23 8 20 8 16 Z" fill="#ffe8dc" stroke="#7c3aed" stroke-width="2"/><path d="M13 13 L13 18 M18 12 L18 18 M23 13 L23 18" stroke="#f472b6" stroke-width="1.8" stroke-linecap="round"/></svg>',Fs=rt.length?rt.slice(0,4).map((se,de)=>{let fe=se.status==="praised"||$a&&!se.active,Ne=fe?"happy.webp":Sr[se.status]||"thinking.webp",Zt=br[Ne]||Ne,Mr=mt!=="default"?r["skins/"+mt+"/"+Zt]||r["skins/"+mt+"/idle.webp"]||r[Zt]||"":r[Zt]||r["idle.webp"]||"",Cn=(se.role?se.role+": ":"")+(se.actionText||""),_n=de===0&&Ue?.subagentLine?Ue.subagentLine:"";return'<div class="gp-chibi-wrap" title="'+Pe(Cn)+'">'+(_n?'<div class="gp-chibi-say">'+Pe(_n)+"</div>":"")+'<div class="gp-chibi-tip">'+Pe(se.actionText||se.role)+'</div><div class="gp-chibi '+(fe?"gp-praised":"")+'" style="animation-delay:'+(de*.2).toFixed(2)+'s">'+(fe?Ps+'<span class="gp-sub-heart">\u2665</span>':"")+'<img src="'+Mr+'" alt="sub" /></div></div>'}).join(""):"",nn=!Qe&&!He&&!Et&&an.visible,Tn=!Qe&&!He&&!Et&&_e.status==="waiting_approval",yr=!!(Ue&&!Qe&&!He&&!Et&&!Tn&&!nn),Os=!Mt&&(Qe&&ht||He||Et||$a||nn||Tn||yr),vr=$a&&!Qe&&!He&&!Et?_e.praiseLine||"\u8F9B\u82E6\u5566\uFF5E\u6478\u6478\u5934\u5938\u5956\u55B5\u2726":Tn?_e.actionText||"\u23F3 \u6709\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85 Allow/Reject \u5BA1\u6279\u786E\u8BA4\u55B5\uFF01":nn?an.text:yr?Ue.text:He&&pe?.memory?.quip&&Math.random()<.35?pe.memory.quip:Ze,Rs=!nn&&typeof vr=="string"&&vr.indexOf("\u{1F4CA}")>=0?"token":Tn||Te==="tired"||Te==="redhot"||Te==="dizzy"||_e.status==="error"?"warn":He||$a||nn||Te==="pat"||Te==="coaxed"||Te==="praising"||Te==="happy"?"praise":"soft";if(Os){A();let se=h.style.display==="none",de=Ti(vr);h.style.display="",h.setAttribute("data-mood",Rs),l.getAttribute("data-raw-msg")!==de&&(l.setAttribute("data-raw-msg",de),l.innerHTML=eo(de,{escHtml:Pe}),l.title=de);let fe=yr&&Array.isArray(Ue?.chips)?Ue.chips:[];fe.length?(C.style.display="",C.innerHTML=fe.map(Ne=>'<button type="button" class="gp-chip" data-amb-id="'+Pe(Ue.id)+'" data-amb-label="'+Pe(Ne.label)+'" data-amb-intent="'+Pe(Ne.intent||Ne.label)+'">'+Pe(Ne.label)+"</button>").join(""),C.querySelectorAll(".gp-chip").forEach(Ne=>{Ne.addEventListener("mousedown",Zt=>{Zt.stopPropagation()}),Ne.addEventListener("click",Zt=>{Zt.stopPropagation(),Je.unlock(),Je.play("CHIME"),Ne.disabled=!0,nt({type:"ambientChip",utteranceId:Ne.getAttribute("data-amb-id")||"",chipLabel:Ne.getAttribute("data-amb-label")||"",chipIntent:Ne.getAttribute("data-amb-intent")||""})})})):(C.style.display="none",C.innerHTML=""),se&&(h.style.animation="none",h.offsetWidth,h.style.animation="")}else h.style.display="none",C.style.display="none",C.innerHTML="";let Si=JSON.stringify({subs:rt,isPraising:$a,subSay:Ue?.subagentLine||"",skin:mt});Si!==Ge&&(Ge=Si,rt.length?(c.style.display="",c.innerHTML=Fs):(c.style.display="none",c.innerHTML=""));let xr=!Q.staticFocusMode&&Q.typingSync!==!1&&Se<kn&&!(Qe&&ht)&&!He&&Ye===0,rn=ms(Te,{isDragging:Qe&&ht&&va<5,headpat:He,isTyping:xr,isWalking:Ye!==0,hasOverrideSprite:!!An,overrideSprite:An});te.setSkin(mt),!(Qe&&ht)&&f.style.display!==""&&(f.style.display="");let Ai=mt+":"+An;if(Ai!==Le){let se=Le.split(":")[1]||"";Le=Ai,f.src=En;let de=fe=>fe==="idle.webp"||fe==="idle-2.webp"||fe==="idle-3.webp";!(Qe&&ht)&&se&&!(de(se)&&de(An))&&(f.classList.remove("gp-state-settle"),requestAnimationFrame(()=>{n()&&!$e.isDragging()&&f.classList.add("gp-state-settle")}))}f.classList.toggle("gp-sprite-fallback",Mi);let Bs=!!En&&(f.complete&&f.naturalWidth>0&&f.src===En||Ie(En));rn&&te.isReadyForMode(rn)&&(je=rn);let Aa=!rn&&!Bs&&je&&te.isReadyForMode(je)?je:rn,Ei=xr?"coding":Te;Aa==="stretch"&&Tt.push("gp-stretch");let wr=!!(Qe&&ht||Aa==="grab_nape"),kr=Yi(Ei,{isDragging:wr,isTyping:xr,isWalking:Ye!==0,headpat:He}),Ln=wr||Ye!==0||He,wa=kr==="coding"&&!Ln;Mn=wa;let $s=!!Aa&&!wa&&te.isReadyForMode(Aa);te.setMode(wa?null:Aa,{activity:Ei}),ie.update({mode:wa?"none":kr,skin:mt,instantHide:Ln,staticFocus:!!Q.staticFocusMode}),ce.update({setting:Q.headAccessory||"auto",status:_e.status||"idle",skin:mt,instantHide:Ln||wa}),(Aa==="working"||Aa==="thinking"||kr!=="none")&&Tt.push("gp-focus-calm"),wa&&Tt.push("gp-has-bongo-sheet"),K.classList.toggle("is-active",wa),K.classList.toggle("is-static",!!Q.staticFocusMode),lr.sync({el:K,skin:mt,staticFocus:!!Q.staticFocusMode||Ln}),pr.syncCodingActive(wa&&!Q.staticFocusMode),Me>Se&&!wr&&Tt.push("gp-poke-jelly"),$s&&Tt.push("gp-has-mavatar"),d.className=Tt.join(" ");let Ea=se=>(mt!=="default"?r["skins/"+mt+"/"+se]:r[se])||"",ic=Oi(Ea),za=Ri(Te,{headpat:He,dragging:Qe&&ht,overrideSprite:xa}),zs=!1;if(Qe&&ht||(y.style.display=lt>12?"none":"",y.style.transform="",y.style.opacity="",z.style.display!=="none"&&(z.style.display="none")),zs){f.style.display!=="none"&&(f.style.display="none"),g.style.display!==""&&(g.style.display=""),M!==mt&&(M=mt,b.src=Ea("live-tail.webp"),v.src=Ea("live-ear-l.webp"),s.src=Ea("live-ear-r.webp"),x.src=Ea("live-bangs.webp"),R="",H="");let se=le&&za.expr==="idle"?"blink":za.expr,de=se==="idle",fe=mt+":"+(de?"live-body.webp":"live-body-blank.webp");fe!==R&&(R=fe,m.src=Ea(de?"live-body.webp":"live-body-blank.webp"));let Ne=de?"":zi(se),Zt=mt+":"+Ne;Zt!==H&&(H=Zt,Ne?(w.src=Ea(Ne),w.style.display="",x.style.display=""):(w.style.display="none",x.style.display="none")),g.setAttribute("data-expr",se),g.setAttribute("data-ear",za.earMode),g.setAttribute("data-tail",za.tailMode),g.style.transform=Math.abs(za.headTiltDeg)>.05?"rotate("+za.headTiltDeg.toFixed(1)+"deg)":""}else g.style.display!=="none"&&(g.style.display="none");wt?(F.style.display="",F.textContent=wt):F.style.display="none",Qe&&ht||(d.style.transform="",d.style.transformOrigin="")},gi=function(){if(Qa&&clearTimeout(Qa),!n())return;let S=xs(pe?.settings?.bubbleActivity||"normal");Qa=setTimeout(()=>{if(!n()){At();return}try{let Q=Date.now(),Ce=pe?.main||{},Se=pe?.settings||{};if(Se.displayMode==="desktop")return;if(Se.staticFocusMode){Ye!==0&&(Ye=0,Ee(!0));return}if(!(!Ka(Q)&&ws({isDragging:$e.isDragging(),isDropping:I>Q,isSleeping:Ce.status==="sleeping",isChatOpen:Mt,isWaitingReply:$t,isApprovalActive:Ce.status==="waiting_approval",isAgentBusy:!!(Ce.active&&Ce.status!=="idle"&&Ce.status!=="bored"),isContextMenuOpen:!1,isHiddenByBlacklist:!1,isSettingsOpen:Da()}))){Ce.active&&Ye!==0&&(Ye=0,Ee(!0));return}if(fa>Q||Q<ct||lt>28||at||Q-Pa<1e4)return;if(Math.random()<.25){Pa=Q;let rt=Math.max(40,(Va?.clientWidth||500)-96),xt=zt>rt*.65?-1:zt<36?1:Math.random()<.5?-1:1;Ye=xt,Wt=xt>0;let gt=Math.round(32+Math.random()*68),Ft=Math.max(18,Math.min(rt,zt+xt*gt)),He=zt-Ft;Pt&&(clearInterval(Pt),Pt=null),ea&&(clearTimeout(ea),ea=null),Ee(!0),p.style.transition="transform 1.85s cubic-bezier(0.22, 1, 0.36, 1)",p.style.transform="translate3d("+He.toFixed(1)+"px,0,0)",Pt=setInterval(()=>{if(!n()||Ye===0||$e.isDragging()){clearInterval(Pt),Pt=null;return}Za++,Ee(!1)},240),ea=setTimeout(()=>{if(ea=null,Pt&&(clearInterval(Pt),Pt=null),!n()){At();return}!$e.isDragging()&&Ye!==0&&(zt=Ft,p.classList.add("gp-no-trans"),p.style.transition="",p.style.transform="",p.offsetHeight,p.classList.remove("gp-no-trans")),Ye=0,Ee(!0)},1900)}else{Pa=Q;let rt=Se.tonePreset||"catgirl",xt=tr[rt]||tr.catgirl,gt=ks(xt,yn);yn={lastLine:gt.text,lastPose:gt.pose},St(gt.pose||"happy",gt.text,5600,"\u266A")}}finally{gi()}},S)},Ra=function(){if(n()){we(!1);try{nt({type:"pageTelemetry",...Fr()})}catch{}}},fi=function(){n()&&(D&&clearTimeout(D),D=setTimeout(()=>{D=null,n()&&(!document.hidden&&!$e.isDragging()&&g.style.display!=="none"&&g.getAttribute("data-expr")==="idle"&&(le=!0,Ee(!1),Z&&clearTimeout(Z),Z=setTimeout(()=>{Z=null,le=!1,n()&&Ee(!1)},150)),fi())},Bi()))},hi=function(){n()&&(E&&clearTimeout(E),E=setTimeout(()=>{if(E=null,!!n()){if(!document.hidden&&!$e.isDragging()&&g.style.display!=="none"&&g.getAttribute("data-ear")==="idle"){let S=Math.random()<.5?"lr-twitch-l":"lr-twitch-r";g.classList.remove("lr-twitch-l","lr-twitch-r"),g.offsetWidth,g.classList.add(S),$&&clearTimeout($),$=setTimeout(()=>{$=null,g.classList.remove("lr-twitch-l","lr-twitch-r")},360)}hi()}},$i()))},At=function(){if(!mi){mi=!0;try{D&&clearTimeout(D)}catch{}try{Z&&clearTimeout(Z)}catch{}try{E&&clearTimeout(E)}catch{}try{$&&clearTimeout($)}catch{}try{Qa&&clearTimeout(Qa)}catch{}try{ae&&clearTimeout(ae)}catch{}try{ma&&clearTimeout(ma)}catch{}try{Gt&&clearTimeout(Gt)}catch{}try{oa&&clearTimeout(oa)}catch{}try{ue&&clearTimeout(ue)}catch{}try{Ve&&clearTimeout(Ve)}catch{}try{Ct&&clearTimeout(Ct)}catch{}try{ea&&clearTimeout(ea)}catch{}try{Pt&&clearInterval(Pt)}catch{}try{clearInterval(Ts)}catch{}try{clearInterval(Ls)}catch{}try{clearInterval(Cs)}catch{}try{window.removeEventListener("focus",Ra)}catch{}try{window.removeEventListener("blur",Ra)}catch{}try{window.removeEventListener("popstate",Sn)}catch{}try{window.removeEventListener("hashchange",Sn)}catch{}try{window.removeEventListener("pointermove",be)}catch{}try{Fa&&clearTimeout(Fa)}catch{}try{pr.stop()}catch{}try{ye.destroy()}catch{}try{te.destroy()}catch{}try{re.dispose()}catch{}try{Ja.destroy()}catch{}try{it&&clearTimeout(it)}catch{}try{$e.cleanup()}catch{}try{en&&clearTimeout(en)}catch{}try{ui.disconnect()}catch{}try{Sa&&Sa.removeEventListener("input",dr,!0)}catch{}try{p.removeAttribute("data-gp-live"),p.remove()}catch{}if(n()){try{document.getElementById(la)?.remove()}catch{}try{document.getElementById(zn)?.remove()}catch{}try{window.__geminiComposerPetInst===a&&(window.__geminiComposerPetInst=null)}catch{}try{window.__geminiComposerPet?.destroy===At&&(window.__geminiComposerPet=null)}catch{}}}};if(window.__geminiComposerPet&&window.__geminiComposerPet.version===ar&&(window.__geminiComposerPet.getDebugState?.()?.dockCount||0)>0)return window.__geminiComposerPet.setState(t),"already-mounted";try{window.__geminiComposerPet?.destroy?.()}catch{}try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(S=>{S.removeAttribute("data-gp-live"),S.remove()}),document.querySelectorAll("[data-gp-meter-live]").forEach(S=>S.remove())}catch{}let a="gp-"+Math.random().toString(36).slice(2)+"-"+Date.now();window.__geminiComposerPetInst=a;let n=()=>window.__geminiComposerPetInst===a,r=e||{},i=[];setTimeout(()=>{try{for(let S of Object.values(r)){let Q=new Image;Q.src=S,typeof Q.decode=="function"&&Q.decode().catch(()=>{}),i.push(Q)}}catch{}},80);let o=document.getElementById(zn);o||(o=document.createElement("style"),o.id=zn,document.head.appendChild(o)),o.textContent=so;let p=document.createElement("div");p.id="ag-gemini-pet-dock",p.setAttribute("data-ag-no-i18n",""),p.setAttribute("data-ag-owned","1"),p.setAttribute("data-gp-live","1"),p.setAttribute("data-gp-inst",a);let h=document.createElement("div");h.className="gp-toast",h.style.display="none",h.innerHTML='<div class="gp-toast-row"><span class="gp-toast-dot"></span><span class="gp-toast-txt"></span></div>';let l=h.querySelector(".gp-toast-txt"),u=document.createElement("div");u.className="gp-stage";let c=document.createElement("div");c.className="gp-chibis",c.style.display="none";let d=document.createElement("div");d.className="gp-main",d.title="\u6309\u4F4F\u62D6\u62FD(\u677E\u624B\u81EA\u7136\u4E0B\u843D \xB7 \u6447\u6643\u4F1A\u6655) \xB7 \u5355\u51FB\u8DA3\u5473\u52A8\u4F5C \xB7 \u53CC\u51FB\u6478\u5934 \xB7 \u53F3\u952E\u5207\u6362\u8DB4\u7740/\u7AD9\u7ACB";let y=document.createElement("div");y.className="gp-shadow";let f=document.createElement("img");f.alt="Gemini \u5A18";let g=document.createElement("div");g.className="lr-stage",g.style.display="none";let b=document.createElement("img");b.className="lr-tail";let v=document.createElement("img");v.className="lr-ear-l";let s=document.createElement("img");s.className="lr-ear-r";let m=document.createElement("img");m.className="lr-body",m.alt="Gemini \u5A18";let w=document.createElement("img");w.className="lr-expr",w.style.display="none";let x=document.createElement("img");x.className="lr-bangs",x.style.display="none",g.appendChild(b),g.appendChild(v),g.appendChild(s),g.appendChild(m),g.appendChild(w),g.appendChild(x);let M="",R="",H="",le=!1,D=null,Z=null,E=null,$=null,z=document.createElement("div");z.className="gp-rig",z.style.display="none";let q=document.createElement("img");q.className="gp-rig-tail";let k=document.createElement("img");k.className="gp-rig-legl";let X=document.createElement("img");X.className="gp-rig-legr";let Y=document.createElement("img");Y.className="gp-rig-body",z.appendChild(q),z.appendChild(k),z.appendChild(X),z.appendChild(Y);let O=ho({onHop:()=>{Je.play("CHIME"),nt({type:"interaction",kind:"props"}),St("happy","\u50CF\u7D20\u5C0F\u4F19\u4F34\u548C\u5C0F\u4ED9\u4EBA\u638C\u4E5F\u5728\u8F93\u5165\u6846\u966A\u7740\u4E3B\u4EBA\u55B5\u2726",2400,"\u2726")}}),J=document.createElement("div");J.className="gp-sentinel-slot",J.style.display="none";let U=document.createElement("div");U.className="gp-stack",U.style.display="none";let B='<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 13V3.5M8 3.5L3.8 7.7M8 3.5L12.2 7.7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',W=document.createElement("div");W.className="gp-chat-pop",W.style.display="none",W.innerHTML='<div class="gp-chat-head"><span class="gp-chat-title"><span class="gp-chat-dot"></span><span class="gp-chat-name">\u539F\u7248\u732B\u5A18</span><span class="gp-chat-aff"></span></span><button type="button" class="gp-chat-close" title="\u6536\u8D77 (Esc)" aria-label="\u6536\u8D77">\xD7</button></div><div class="gp-chat-body">\u70B9\u6211\u804A\u804A\u8FD1\u51B5\uFF0C\u6216\u76F4\u63A5\u8F93\u5165 <code class="gp-cmd">/pat</code> <code class="gp-cmd">/loaf</code> <code class="gp-cmd">/sleep</code></div><form class="gp-chat-form"><input class="gp-chat-input" type="text" placeholder="\u8DDF Gemini \u5A18\u8BF4\u70B9\u5565..." /><button class="gp-chat-send" type="submit" title="\u53D1\u9001" aria-label="\u53D1\u9001">'+B+"</button></form>";let V=W.querySelector(".gp-chat-name"),G=W.querySelector(".gp-chat-aff"),ee=W.querySelector(".gp-chat-body"),oe=W.querySelector(".gp-chat-input"),ge=W.querySelector(".gp-chat-form"),N=W.querySelector(".gp-chat-send");for(let S of["mousedown","click","dblclick","contextmenu"])W.addEventListener(S,Q=>{Q.stopPropagation()});W.addEventListener("keydown",S=>{S.key==="Escape"&&!S.isComposing&&Mt&&(S.preventDefault(),S.stopPropagation(),cr(!1))}),oe?.addEventListener("input",L);let F=document.createElement("span");F.className="gp-fx",F.style.display="none";let C=document.createElement("div");C.className="gp-chips",C.style.display="none",h.appendChild(C);let j=!1,ne="",P="",ae=null,re=Ao({autoHideMs:7e3,storage:typeof window<"u"?window.sessionStorage:null,onChange:()=>{n()&&Ee(!0)}});h.addEventListener("mouseenter",()=>{j=!0,re.setHover(!0)}),h.addEventListener("mouseleave",()=>{j=!1,re.setHover(!1)}),d.appendChild(y),d.appendChild(f),d.appendChild(g),d.appendChild(z);let T=document.createElement("canvas");T.className="gp-mavatar-canvas",T.setAttribute("aria-hidden","true");let _=document.createElement("canvas");_.className="gp-mavatar-canvas gp-mavatar-grab",_.setAttribute("data-variant","grab_nape"),_.setAttribute("aria-hidden","true");let K=document.createElement("div");K.className="gp-bongo-sheet",K.setAttribute("aria-hidden","true");let ie=Xi({surface:"composer"}),ce=Zi({surface:"composer"}),xe="",ye=oo({dock:p,sendCmd:nt,esc:Pe,getConversationId:me});d.appendChild(T),d.appendChild(_),d.appendChild(K),d.appendChild(ie.el),d.appendChild(ce.el),d.appendChild(F);let ze="http://127.0.0.1:47921";for(let S of Object.values(r)){let Q=String(S||"").match(/^(https?:\/\/127\.0\.0\.1:\d+)\//);if(Q){ze=Q[1];break}}let ke=S=>{let Q=String(S||"").endsWith("-grab-nape")?"__mavatar/default-grab-nape":"__mavatar/default",Ce=r["__mavatar/"+S]||r[Q]||"";if(!Ce)return null;let Se=atob(Ce),_e=new Uint8Array(Se.length);for(let rt=0;rt<Se.length;rt++)_e[rt]=Se.charCodeAt(rt);return _e},te=bs({canvas:T,grabCanvas:_,mavatarBaseUrl:ze+"/mavatar",resolveMavatarBytes:ke,initialSkin:t?.settings?.skin||"default",onReady:()=>{n()&&Ee(!0)},onFallback:()=>{n()&&Ee(!0)}}),be=S=>{if(!n()||!T.isConnected)return;let Q=T.getBoundingClientRect();if(!Q.width||!Q.height)return;let Ce=Q.left+Q.width*.5,Se=Q.top+Q.height*.42,_e=Math.max(-1,Math.min(1,(S.clientX-Ce)/260)),rt=Math.max(-1,Math.min(1,(S.clientY-Se)/220));te.setPointer(_e,rt)};window.addEventListener("pointermove",be,{passive:!0}),u.appendChild(c),u.appendChild(O),u.appendChild(d),p.appendChild(J),p.appendChild(U),p.appendChild(W),p.appendChild(h),p.appendChild(u);let Le="",Ae=new Set,je="idle",Ge="",et="",yt="",tt=!1,dt=0,vt="",ve=0,Fe="";try{let S=window.sessionStorage?.getItem("gp_seen_compaction_key")||"";S&&(vt=S,Fe=S)}catch{}let ut=!1,it=null,ot=!1;p.addEventListener("mouseenter",()=>{ot=!0,pe?.sentinel?.context?.state==="AMNESIA_WINDOW"&&Ee(!1)}),p.addEventListener("mouseleave",()=>{ot=!1,pe?.sentinel?.context?.state==="AMNESIA_WINDOW"&&Ee(!1)});let st=new Map,ft=Eo(),pe=t,Je=ys({isEnabled:()=>pe?.settings?.soundEnabled!==!1}),Mt=!1,Xt="",Ga="",$t=!1,ua="",yn={lastLine:"",lastPose:""},fa=0,oa=null,nr=!1,zt=54,lt=0,at="",pt="",Oe="",Ma="",ct=0,Gt=null,qt="",ha="",sa=0,Ct=null,Ye=0,I=0,ue=null,Me=0,Ve=null,_t=!1,Wt=!1,Wa="",Va=null,Sa=null,vn=[],Pa=Date.now(),Za=0,si=600,xn="",rr=0,ma=null,ea=null,Pt=null,ta=null,ir=null,or=!1,li=0,$e=null,kn=0,Fa=null,lr=ji({baseUrl:ze+"/sprites",cacheBust:"bongo-v2"}),Mn=!1,pr=qi({isActive:()=>!!(n()&&pe?.settings?.displayMode!=="desktop"&&!pe?.settings?.staticFocusMode&&!$e?.isDragging()),onTap:(S,Q,Ce)=>{Mn||ie.tapPaw(Ce),lr.tapForHand(Ce)},onRest:()=>{Mn||ie.setRest(),lr.rest()},onSpark:S=>{Mn||ie.spawnSpark(S)}}),Oa=null;h.addEventListener("mousedown",S=>{S.stopPropagation(),Oa={x:S.clientX,y:S.clientY}}),h.addEventListener("click",S=>{if(S.stopPropagation(),!($e.isDragging()||pe?.main?.status==="waiting_approval")){if(Oa&&Math.hypot(S.clientX-Oa.x,S.clientY-Oa.y)>=5){Oa=null;return}if(Oa=null,re.isActive()&&!pe?.subagents?.length&&pe?.main?.status==="celebrating"){re.dismiss();return}cr(!Mt)}}),W.addEventListener("mousedown",S=>S.stopPropagation()),W.addEventListener("click",S=>S.stopPropagation()),W.querySelector(".gp-chat-close")?.addEventListener("click",S=>{S.stopPropagation(),cr(!1)}),ge?.addEventListener("submit",S=>{S.preventDefault(),S.stopPropagation();let Q=String(oe?.value||"").trim();!Q||$t||(Je.unlock(),$t=!0,ua="",Ye!==0&&(Pt&&(clearInterval(Pt),Pt=null),ea&&(clearTimeout(ea),ea=null),Ye=0,p.style.transition="",p.style.transform=""),Ct&&(clearTimeout(Ct),Ct=null),qt="",ha="",sa=0,N&&(N.disabled=!0),ee&&(ee.innerHTML='<div class="gp-chat-q">\u6211: '+Pe(Q)+'</div><div class="gp-chat-a" data-gp-stream="1">\u2026</div>',ee.scrollTop=ee.scrollHeight),oe&&(oe.value=""),L(),Ee(!0),nt({type:"chatSend",sessionId:Xt||void 0,message:Q}))}),$e=vo({dock:p,mainEl:d,mainImgEl:f,liveRigEl:g,shadowEl:y,rigEl:z,rigTailEl:q,rigLegLEl:k,rigLegREl:X,rigBodyEl:Y,toastEl:h,toastTxtEl:l,fxEl:F,sprites:r,getState:()=>pe,isAlive:n,getCustomRight:()=>zt,setCustomRight:S=>{zt=S},getCustomLift:()=>lt,setCustomLift:S=>{lt=S},getManualPose:()=>at,setManualPose:S=>{at=S},getFlipLeft:()=>Wt,setFlipLeft:S=>{Wt=S},setWalkingDir:S=>{Ye=S},getCurrentAnchor:()=>Va,setLastActivityAt:S=>{Pa=S},getLastMainFile:()=>Le,setLastMainFile:S=>{Le=S},getQuotaInfo:()=>ta,render:S=>Ee(S),setTempReaction:St,triggerHeadpat:Ms,onSound:S=>Je.play(S),onInteraction:(S,Q)=>nt({type:"interaction",kind:S,detail:Q}),onAmbientPoke:S=>nt({type:"ambientPoke",kind:S}),onPokeEffect:()=>ci(!0),onDragMotion:S=>te.setDragMotion(S),isAiActive:()=>Ka(),onLandBounce:S=>{_t=!0,Je.play("BOING"),ue&&(clearTimeout(ue),ue=null),I=Date.now()+S,Ee(!0),ue=setTimeout(()=>{ue=null,I=0,n()&&Ee(!0)},S+20)}});let Ja=So({findAnchor:Lr,isConnected:()=>p.isConnected,mountToAnchor:Ss,debounceMs:120}),ba=null;ba=Mo({getState:()=>pe,sendCmd:nt,getQuotaThreshold:di,getQuotaInfo:()=>ta,reEvaluateQuota:()=>{or=!1,ir&&gr(ir)},getManualPose:()=>at,setManualPose:S=>{at=S,lt=0},resetPetPosition:()=>{zt=54,lt=0,at="",pt="",ct=0},onPersonaPreview:S=>{let Q=Qi(S);St("happy",Q.text,3400,""),to(d,Q.fx)},render:S=>Ee(S)});let Ts=setInterval(()=>{if(!n()){At();return}if((pe?.settings||{}).displayMode==="desktop"||$e.isDragging()||Ka()||Mt||fa>Date.now()||Date.now()<ct||at)return;((pe?.main?.status||"idle")==="idle"||Ye!==0)&&(Za++,Ee(!1))},850),Qa=null;gi();let en=null,ui=new MutationObserver(()=>{if(!n()){At();return}p.isConnected||Ja.scheduleProbe("dom_mutation"),!en&&(en=setTimeout(()=>{if(en=null,!n()){At();return}pi(),!p.isConnected&&Ja.probe("dom_mutation")&&Ee(!0),!$e.isDragging()&&Da()&&ba.ensureSettingsMounted()},120))});ui.observe(document.body,{childList:!0,subtree:!0});async function ur(){let S=await co();S&&gr(S)}let Ls=setInterval(()=>{if(!n()){At();return}ur()},15e3);setTimeout(()=>{if(!n()){At();return}ur()},1500);let Sn=()=>{n()&&we(!1)},Cs=setInterval(Ra,2500);window.addEventListener("focus",Ra),window.addEventListener("blur",Ra),window.addEventListener("popstate",Sn),window.addEventListener("hashchange",Sn),setTimeout(Ra,600),fi(),hi();let mi=!1,bi=0,yi=0;return window.__geminiComposerPet={version:ar,setState(S){if(!n()){At();return}if($e.isDragging()){pe=S;return}pe=S,S?.meter&&ye.update(S.meter);let Q=Date.now();S?.visionResult?.ts&&S.visionResult.ts!==bi?(bi=S.visionResult.ts,St("vision",S.visionResult.text,8e3,"\u{1F440}")):S?.energy?.breakDue&&Q-yi>6e5?(yi=Q,St("pomodoro","\u4E3B\u4EBA\u5DF2\u7ECF\u8FDE\u7EED\u4E13\u6CE8 "+S.energy.workMinutes+" \u5206\u949F\u5566\uFF0C\u8D77\u8EAB\u559D\u53E3\u6C34\u4F38\u4E2A\u61D2\u8170\u55B5\u{1F4A7}",7500,"\u{1F4A7}")):Ee(!1),Da()&&ba.ensureSettingsMounted()},setPose(S){return at=S||"",lt=0,Ee(!0),at},playAction(S){return S==="drink"?St("drink","\u5428\u5428\u5428\uFF5E\u8865\u6EE1\u80FD\u91CF\u7EE7\u7EED\u5E72\u6D3B\uFF01",3200,"\u{1F4A7}"):S==="stretch"?St("stretch","\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726"):S==="dizzy"?St("dizzy","\u55B5\u545C\u545C\u2026\u6655\u5934\u8F6C\u5411\u4E86 >_<",3600,"\u{1F4AB}"):S==="loaf"?(at="loaf",lt=0,pt="",ct=0,Ee(!0)):S==="stand"&&(zt=54,at="",lt=0,pt="",ct=0,$e.setShakeScore(0),p.style.transform="",p.style.transition="",Ee(!0)),!0},mountSettings(){return ba.ensureSettingsMounted()},checkQuota(S){return S?gr(S):ur().then(()=>ta)},onChatEvent(S){if(!(!n()||!S||typeof S!="object")&&!ye.handleEvent(S)&&!ba?.handleEvent?.(S)){if(S.type==="start"){!Xt&&S.sessionId&&(Xt=S.sessionId),S.requestId&&(Ga=S.requestId);return}if(!(S.sessionId&&Xt&&S.sessionId!==Xt)&&!(S.requestId&&Ga&&S.requestId!==Ga)){if(S.type==="mood"&&S.mood)wn(S.mood,ua||"\u2026",6500),Je.play(S.mood==="redhot"||S.mood==="puffed"?"ANGRY":"CHIME");else if(S.type==="delta"&&S.text){if(ua+=S.text,ee){let Q=ee.querySelector('[data-gp-stream="1"]');Q?Q.textContent=ua:ee.textContent=ua,ee.scrollTop=ee.scrollHeight}}else if(S.type==="done"){$t=!1,N&&(N.disabled=!1);let Q=String(S.text||ua||"").trim();if(ee&&Q){let Ce=ee.querySelector('[data-gp-stream="1"]');Ce?Ce.textContent=Q:ee.textContent=Q,ee.scrollTop=ee.scrollHeight}S.mood&&Q?wn(S.mood,Q,5600):Ee(!0),Je.play("SPARKLE")}else if(S.type==="error"){if($t=!1,N&&(N.disabled=!1),ee){let Q=ee.querySelector('[data-gp-stream="1"]');Q?Q.textContent="\u521A\u521A\u8D70\u795E\u4E86\u4E00\u4E0B\uFF0C\u518D\u8BF4\u4E00\u904D\u597D\u4E0D\u597D\u55B5~":ee.textContent="\u521A\u521A\u8D70\u795E\u4E86\u4E00\u4E0B\uFF0C\u518D\u8BF4\u4E00\u904D\u597D\u4E0D\u597D\u55B5~",ee.scrollTop=ee.scrollHeight}wn("","",0)}}}},getTelemetry(){return Fr()},tryClickApproval(S,Q="approval"){return uo(S,Q)},focusConfirmation(S="plan_review"){return fo(S)},getDebugState(){return{version:ar,spriteCount:Object.keys(r).length,dockCount:document.querySelectorAll("#ag-gemini-pet-dock").length,customRightPx:zt,customLiftPx:lt,manualPose:at,tempMood:pt,shakeScore:$e.getShakeScore(),dragging:$e.isDragging(),mavatarReady:te.isReady(),mavatarError:te.getLastError(),quotaInfo:ta,sentinel:Ja.getSnapshot()}},destroy:At},t?.meter&&ye.update(t.meter),we(!0),Ee(!0),Da()&&ba.ensureSettingsMounted(),"mounted"}catch(a){return"err:"+String(a&&a.stack?a.stack:a)}}if(typeof window<"u"&&window.__GP_BOOT_STATE__){let e=ac(window.__GP_BOOT_SPRITES__,window.__GP_BOOT_STATE__);window.__GP_BOOT_RESULT__=e}})();
/*! fflate
MIT License

Copyright (c) 2026 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
