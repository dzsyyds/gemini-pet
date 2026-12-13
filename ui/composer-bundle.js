(()=>{function _e(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ti(e){return String(e||"").replace(/\s*✦+/g,"").trim()}var Li={idle:"\u5F85\u673A\u6478\u9C7C",bored:"\u65E0\u804A\u6643\u60A0",sleeping:"\u6253\u76F9\u4F11\u7720",thinking:"\u601D\u8003\u89C4\u5212",reading:"\u9605\u8BFB\u8D44\u6599",writing:"\u7F16\u5199\u4EE3\u7801",coding:"\u7F16\u5199\u4EE3\u7801",working:"\u7F16\u5199\u4EE3\u7801",terminal:"\u8FD0\u884C\u7EC8\u7AEF",searching:"\u8054\u7F51\u68C0\u7D22",browser:"\u64CD\u63A7\u7F51\u9875",delegating:"\u6307\u6325\u5B50\u4EE3\u7406",celebrating:"\u5E86\u795D\u80DC\u5229",praising:"\u6478\u5934\u5938\u5938",praised:"\u88AB\u6478\u5934\u4E2D",waiting:"\u7B49\u4F60\u56DE\u5E94",waiting_approval:"\u7B49\u5F85\u5BA1\u6279",error:"\u9047\u5230\u5F02\u5E38",loaf:"\u8DB4\u7740\u5C0F\u61A9",floating:"\u53CD\u91CD\u529B\u6D6E\u7A7A",drink:"\u559D\u6C34\u5145\u80FD",stretch:"\u4F38\u61D2\u8170\u4E2D",tired:"\u7535\u91CF\u544A\u6025",happy:"\u5F00\u5FC3\u96C0\u8DC3",proud:"\u5F97\u610F\u6D0B\u6D0B",puffed:"\u9F13\u8138\u50B2\u5A07",coaxed:"\u987A\u6BDB\u54C4\u597D",yawn:"\u72AF\u56F0\u6253\u54C8\u6B20",surprised:"\u5413\u4E86\u4E00\u8DF3",dizzy:"\u6655\u5934\u8F6C\u5411",redhot:"\u70B8\u6BDB\u7EA2\u6E29",forgiven:"\u52C9\u5F3A\u539F\u8C05",sulk:"\u59D4\u5C48\u6487\u5634",listening:"\u8BA4\u771F\u8046\u542C",vision:"\u770B\u5C4F\u5E55\u4E2D",pomodoro:"\u559D\u8336\u4F11\u606F"},Mr={idle:"idle.webp",bored:"hum.webp",sleeping:"sleeping.webp",thinking:"thinking.webp",reading:"reading.webp",writing:"writing.webp",coding:"writing.webp",working:"writing.webp",terminal:"running.webp",searching:"searching.webp",browser:"searching.webp",delegating:"delegating.webp",celebrating:"celebrate-confetti.webp",praising:"happy.webp",waiting:"asking.webp",waiting_approval:"approval-wave.webp",error:"oops.webp",loaf:"loaf.webp",floating:"float.webp",tired:"tired.webp",drink:"drink.webp",stretch:"stretch.webp",yawn:"yawn.webp",puffed:"puffed.webp",coaxed:"coaxed.webp",proud:"proud.webp",happy:"happy.webp",listening:"listening.webp",surprised:"surprised.webp",dizzy:"dizzy.webp",redhot:"redhot.webp",forgiven:"forgiven.webp",sulk:"sulk.webp",vision:"vision-peek.webp",pomodoro:"pomodoro-tea.webp",pat:"pat.webp",compact:"compact.webp",dangle1:"dangle-1.webp",dangle2:"dangle-2.webp"};var _i=`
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
`;function Sr(e,{includeParent:t=!1}={}){let a=String(e||"").trim();if(!a)return"";let n=a.includes("\\")?"\\":"/",r=a.split(/[\\/]+/).filter(Boolean);return r.length===0?a:!t||r.length===1?r[r.length-1]:`${r[r.length-2]}${n}${r[r.length-1]}`}var Ci=8e3;function Pn(e){if(!e||e.state!=="AMNESIA_WINDOW")return"";let t=Number(e.lastCompactionAt||0);if(t>0)return`ts:${t}`;let a=Array.isArray(e.anchors)?e.anchors.slice(0,3).join(","):"";return a?`anc:${a}`:"amnesia:1"}function Fn(e,t={}){let a=e||{},n=a.sentinel?.loop||{},r=a.sentinel?.context||{},i=a.duty||{},l=(a.settings||{}).compactNotify!==!1,h=String(a.main?.status||""),p=h==="idle"||h==="sleeping"||h==="bored",g=Number(r.lastCompactionAt||0),c=Pn(r),d=!!(t.dismissedCompactionAt&&g&&t.dismissedCompactionAt===g),y=!!(t.dismissedCompactionKey&&c&&t.dismissedCompactionKey===c),f=d||y,u=!!t.amnesiaUiExpired,b=!!t.hovered,v=r.state==="HEAVY"||r.state==="FATIGUED",s=l&&r.state==="AMNESIA_WINDOW"&&!f&&!u&&(b||!p),m=Array.isArray(r.anchors)?r.anchors.slice(0,3):[],k=n.state==="ALERT",x=i.state==="DEBRIEF_READY"&&!!i.say,M=Array.isArray(i.timeline)?i.timeline.slice(0,8):[];return{showSweat:v,showAmnesia:s,lastCompactionAt:g,anchors:m,showLoopAlert:k,loopDiagnosis:String(n.diagnosis||n.say||"\u68C0\u6D4B\u5230\u91CD\u590D\u62A5\u9519\u6253\u8F6C"),loopTarget:String(n.target||""),showDebrief:x,debriefSay:String(i.say||""),debriefSeverity:String(i.severity||"info"),timeline:M,digest:[v?1:0,s?1:0,m.join(","),k?n.digest||"1":"0",x?i.digest||i.say:"0"].join("|")}}function Pi({surface:e="desktop",state:t,badgeOpts:a}={}){let n=Fn(t,a);if(!n.showSweat&&!n.showAmnesia&&!n.showLoopAlert)return"";let r=['<div class="gp-sentinel-row" data-surface="'+_e(e)+'">'];if(n.showSweat&&r.push('<span class="gp-sentinel-sweat" aria-hidden="true"><span class="gp-sentinel-dot"></span><span>\u4E0A\u4E0B\u6587\u504F\u91CD</span></span>'),n.showAmnesia){let i=new Map;for(let l of n.anchors){let h=Sr(l);i.set(h,(i.get(h)||0)+1)}let o=n.anchors.map(l=>{let h=Sr(l),p=Sr(l,{includeParent:(i.get(h)||0)>1});return'<button type="button" class="gp-sentinel-btn" data-gp-anchor-copy="'+_e(l)+'" title="'+_e(l)+'">'+_e(p)+"</button>"}).join("");r.push('<div class="gp-sentinel-pill amnesia" data-gp-sentinel="amnesia"><div class="gp-sentinel-head"><span class="gp-sentinel-dot is-warn" aria-hidden="true"></span><span class="gp-sentinel-title">\u521A\u538B\u7F29\u8FC7</span><button type="button" class="gp-sentinel-close" data-gp-amnesia-close="1" title="\u5173\u95ED\u63D0\u793A" aria-label="\u5173\u95ED">\xD7</button></div>'+(o?'<div class="gp-sentinel-anchors">'+o+"</div>":"")+"</div>")}return n.showLoopAlert&&r.push('<div class="gp-sentinel-pill alert" data-gp-sentinel="loop"><span class="gp-sentinel-dot is-alert" aria-hidden="true"></span><span>'+_e(n.loopDiagnosis.slice(0,32))+'</span><button type="button" class="gp-sentinel-btn" data-gp-sentinel-copy="'+_e(n.loopDiagnosis)+'">\u590D\u5236</button><button type="button" class="gp-sentinel-btn" data-gp-sentinel-snooze="1">\u7A0D\u540E</button></div>'),r.push("</div>"),r.join("")}function Fi({surface:e="desktop",state:t,expanded:a=!1}={}){let n=Fn(t);if(!n.showDebrief)return"";let r=a&&n.timeline.length?'<ul class="gp-debrief-tl">'+n.timeline.map(o=>"<li>"+_e(o.text||o.type||"")+"</li>").join("")+"</ul>":"",i=n.timeline.length?'<button type="button" class="gp-sentinel-btn" data-gp-duty-toggle="1">'+(a?"\u6536\u8D77\u6D41\u6C34":"\u5C55\u5F00\u6D41\u6C34("+n.timeline.length+")")+"</button>":"";return'<div class="gp-debrief-card" data-surface="'+_e(e)+'" data-sev="'+_e(n.debriefSeverity)+'"><div class="gp-debrief-head"><span class="gp-sentinel-dot is-accent" aria-hidden="true"></span><span>\u79BB\u5EA7\u4EA4\u63A5\u73ED</span></div><div>'+_e(n.debriefSay)+'</div><div class="gp-debrief-actions">'+i+'<button type="button" class="gp-sentinel-btn" data-gp-duty-ack="1">\u77E5\u9053\u4E86</button></div>'+r+"</div>"}var Is=Object.freeze(["live-tail.webp","live-ear-l.webp","live-ear-r.webp","live-body.webp","live-body-blank.webp","live-bangs.webp"]),nc=Object.freeze(["idle","blink","happy","squint","thinking","sleeping","surprised"]),Ar=Object.freeze({earL:"26.7% 18.4%",earR:"63.6% 15.0%",tail:"71.3% 78.4%"});function Oi(e){return typeof e!="function"?!1:Is.every(t=>!!e(t))}function Ri(e="idle",t={}){let a=String(e||"idle").toLowerCase(),{headpat:n=!1,peeking:r=!1,dragging:i=!1,overrideSprite:o=""}=t;return i?{expr:"squint",earMode:"airplane",tailMode:"rest",headTiltDeg:0,useSingleFallback:!0}:r||o==="edge_right_peek.webp"||o==="edge_left_peek.webp"?{expr:"idle",earMode:"idle",tailMode:"idle",headTiltDeg:0,useSingleFallback:!0}:a==="loaf"||o==="loaf.webp"||o==="chibi/f19.webp"?{expr:"idle",earMode:"idle",tailMode:"rest",headTiltDeg:0,useSingleFallback:!0}:n||a==="pat"?{expr:"squint",earMode:"perk",tailMode:"wag",headTiltDeg:1.5,useSingleFallback:!1}:a==="thinking"||a==="planning"||a==="reading"||a==="writing"||a==="coding"||a==="searching"||a==="running"||a==="delegating"||a==="terminal"||a==="vision"?{expr:"thinking",earMode:"think",tailMode:"think",headTiltDeg:-2.4,useSingleFallback:!1}:a==="happy"||a==="celebrating"||a==="proud"||a==="praising"||a==="coaxed"||a==="forgiven"||a==="drink"||a==="stretch"?{expr:"happy",earMode:"perk",tailMode:"wag",headTiltDeg:0,useSingleFallback:!1}:a==="sleeping"||a==="tired"||a==="yawn"?{expr:"sleeping",earMode:"rest",tailMode:"rest",headTiltDeg:2,useSingleFallback:!1}:a==="surprised"||a==="waiting_approval"||a==="asking"||a==="oops"?{expr:"surprised",earMode:"perk",tailMode:"alert",headTiltDeg:0,useSingleFallback:!1}:a==="dizzy"||a==="redhot"||a==="puffed"||a==="sulk"||a==="error"?{expr:"squint",earMode:"airplane",tailMode:"alert",headTiltDeg:0,useSingleFallback:!1}:a==="floating"||a==="float"?{expr:"happy",earMode:"perk",tailMode:"idle",headTiltDeg:0,useSingleFallback:!1}:{expr:"idle",earMode:"idle",tailMode:"idle",headTiltDeg:0,useSingleFallback:!1}}function Bi(e=Math.random){let t=Math.max(0,Math.min(1,Number(e())||0));return Math.round(3500+t*2e3)}function zi(e=Math.random){let t=Math.max(0,Math.min(1,Number(e())||0));return Math.round(4800+t*4200)}function Ii(e){return!e||e==="idle"?"":`live-expr-${e}.webp`}var Di=`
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
  transform-origin: ${Ar.tail};
  transition: transform 220ms ease-out;
}
.lr-ear-l {
  z-index: 2;
  transform-origin: ${Ar.earL};
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
}
.lr-ear-r {
  z-index: 2;
  transform-origin: ${Ar.earR};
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
`;var Pt=Object.freeze({breathPeriodSec:3.8,tapPressPx:3.5,tapDurationMs:115,restReturnMs:220,userInputMinGapMs:70,burstMinTaps:2,burstMaxTaps:4,tapStepMinMs:135,tapStepMaxMs:195,pauseMinMs:1200,pauseMaxMs:2400,sparkProbability:.45});function Ds(e=Math.random){let t=Pt.burstMaxTaps-Pt.burstMinTaps+1,a=Math.max(0,Math.min(.999999,Number(e())||0));return Pt.burstMinTaps+Math.floor(a*t)}function $s(e=Math.random){let t=Math.max(0,Math.min(1,Number(e())||0));return Math.round(Pt.pauseMinMs+t*(Pt.pauseMaxMs-Pt.pauseMinMs))}function Ns(e=Math.random){let t=Math.max(0,Math.min(1,Number(e())||0));return Math.round(Pt.tapStepMinMs+t*(Pt.tapStepMaxMs-Pt.tapStepMinMs))}function $i(e,t){e&&(e.classList.remove(t),e.offsetWidth,e.classList.add(t))}function Ni(e,{sparkClass:t="gp-prop-spark",hand:a="",symbols:n=["\u2726","+"],rng:r=Math.random}={}){if(!e||typeof document>"u"||e.querySelectorAll("."+t).length>=2)return null;let i=document.createElement("span");i.className=t,i.setAttribute("aria-hidden","true");let o=Number(r())||0,l=Number(r())||0,h=Math.round((o-.5)*12),g=Math.round((a==="left"?-14:a==="right"?14:0)+(l-.5)*10);return i.style.setProperty("--sp-dx",`${h}px`),i.style.left=`calc(50% + ${g}px)`,i.textContent=n[Math.floor((Number(r())||0)*n.length)%n.length]||"\u2726",e.appendChild(i),setTimeout(()=>{try{i.remove()}catch{}},850),i}var nn="typing-bongo-sheet.webp",On="typing-bongo.webp";function za(e,t){let a=String(t||"").trim();return!a||!e||/^data:/i.test(e)?e:`${e}${e.includes("?")?"&":"?"}v=${encodeURIComponent(a)}`}function js(e,{baseUrl:t="/sprites",cacheBust:a=""}={}){let n=String(e||"").trim();if(!n)return za(`${t}/${nn}`,a);if(n.includes(nn))return za(n,a);if(n.includes(On))return za(n.replace(On,nn),a);if(/^(?:https?:|\/|data:)/i.test(n))return za(n,a);let r=n.toLowerCase(),i=r==="default"?`${t}/${nn}`:`${t}/skins/${encodeURIComponent(r)}/${nn}`;return za(i,a)}function qs(e="default",{baseUrl:t="/sprites",cacheBust:a=""}={}){let n=String(e||"default").trim().toLowerCase(),r=n==="default"?`${t}/${On}`:`${t}/skins/${encodeURIComponent(n)}/${On}`;return za(r,a)}function ji({baseUrl:e="/sprites",cacheBust:t="",imageFactory:a=()=>typeof Image<"u"?new Image:null,onReadyChange:n=null}={}){let r=new Set,i=new Set,o=new Map,l="default",h=0,p=null;function g(m=l){return js(m,{baseUrl:e,cacheBust:t})}function c(m=l){return qs(m,{baseUrl:e,cacheBust:t})}function d(m=p){if(!m||!m.style)return!1;let k=g(l);if(r.has(k)&&!i.has(k))return m.style.backgroundImage=`url("${k}")`,m.style.backgroundSize="200% 100%",m.style.backgroundRepeat="no-repeat",m.style.backgroundPosition=h===1?"100% 0%":"0% 0%",m.dataset&&(m.dataset.bongoSheet="ready",m.dataset.bongoFrame=String(h)),!0;let M=c(l);return m.style.backgroundImage=`url("${M}")`,m.style.backgroundSize="100% 100%",m.style.backgroundRepeat="no-repeat",m.style.backgroundPosition="0% 0%",m.dataset&&(m.dataset.bongoSheet=i.has(k)?"fallback":"loading",m.dataset.bongoFrame="0"),!1}function y(m="default"){let k=g(m);if(r.has(k))return!0;if(i.has(k)||o.has(k))return!1;let x=a();if(!x)return!1;let M=()=>{o.delete(k),r.add(k),p&&d(p),typeof n=="function"&&n(m,!0)},B=()=>{o.delete(k),i.add(k),p&&d(p),typeof n=="function"&&n(m,!1)};return x.onload=()=>{typeof x.decode=="function"?x.decode().then(M,M):M()},x.onerror=B,o.set(k,x),x.src=k,!1}function f({el:m=null,skin:k="default",staticFocus:x=!1}={}){return m&&(p=m),l=String(k||"default").toLowerCase(),y(l),x&&(h=0),d(p)}function u(m){return h=m===1?1:0,d(p),h}function b(m){return u(m==="left"?1:0)}function v(){return u(0)}function s(){let m=g(l);return{skin:l,frame:h,sheetUrl:m,ready:r.has(m),failed:i.has(m)}}return{preload:y,sync:f,setFrame:u,tapForHand:b,rest:v,getState:s}}function qi({onTap:e=()=>{},onRest:t=null,onSpark:a=null,isActive:n=()=>!0,rng:r=Math.random,now:i=()=>Date.now(),setTimer:o=(h,p)=>setTimeout(h,p),clearTimer:l=h=>clearTimeout(h)}={}){let h=!1,p=!1,g=0,c=-1/0,d="left",y=!0,f=null,u=null,b=null;function v(){f!==null&&(l(f),f=null)}function s(){u!==null&&(l(u),u=null)}function m(){b!==null&&(l(b),b=null)}function k(){m(),y=!1,b=o(()=>{b=null,y=!0,typeof t=="function"&&t()},Pt.restReturnMs)}function x(){let w=d;return d=w==="left"?"right":"left",w}function M(){if(s(),!h||!n())return;let w=Math.max(120,g-i());u=o(()=>{u=null,h&&n()&&B("ai")},w)}function B(w="ai"){if(!n()&&w==="ai")return!1;let j=i();if(p||j<g)return!1;p=!0;let O=Ds(r),Y=0,V=()=>{if(f=null,!n()&&w==="ai"){p=!1;return}Y+=1;let Q=x();e(Y,O,Q),Y===1&&typeof a=="function"&&(Number(r())||0)<Pt.sparkProbability&&a(Q),k(),Y<O?f=o(V,Ns(r)):(p=!1,g=i()+$s(r),h&&M())};return V(),!0}function q(){if(!n())return!1;let w=i();if(w-c<Pt.userInputMinGapMs)return!1;c=w,v(),p=!1;let j=x();return e(1,1,j),typeof a=="function"&&(Number(r())||0)<Pt.sparkProbability&&a(j),k(),g=Math.max(g,w+Pt.pauseMinMs),h&&M(),!0}function ae(w){let j=!!w;if(j===h)return;if(h=j,!h){v(),s(),m(),p=!1,y=!0,typeof t=="function"&&t();return}let O=i();!p&&O>=g?B("ai"):p||M()}function R(){h=!1,p=!1,y=!0,v(),s(),m(),typeof t=="function"&&t()}function H(){return{codingActive:h,burstInFlight:p,resting:y,nextHand:d,pauseRemainingMs:Math.max(0,g-i())}}return{syncCodingActive:ae,notifyInput:q,triggerBurst:B,stop:R,getDebugState:H}}var Yi=Object.freeze({default:Object.freeze({accent:"#8FA2FF",accent2:"#F2D07A",glow:"rgba(143, 162, 255, 0.34)",glowSoft:"rgba(242, 208, 122, 0.16)",cuff:"#37477A",cuffTrim:"#F2D07A",paw:"#FFF0E8",pawShade:"#F0D5C8",deckTop:"#242A3E",deckBase:"#141826"}),sakura:Object.freeze({accent:"#FF9EBB",accent2:"#FFD9E8",glow:"rgba(255, 158, 187, 0.36)",glowSoft:"rgba(255, 217, 232, 0.18)",cuff:"#7C3854",cuffTrim:"#FFD1E3",paw:"#FFF2EE",pawShade:"#F2D5D4",deckTop:"#30222E",deckBase:"#1B131C"}),cyber:Object.freeze({accent:"#5EEAD4",accent2:"#38BDF8",glow:"rgba(94, 234, 212, 0.35)",glowSoft:"rgba(56, 189, 248, 0.18)",cuff:"#15434E",cuffTrim:"#5EEAD4",paw:"#FFF1EC",pawShade:"#E9D5D0",deckTop:"#162834",deckBase:"#0C1720"}),moonlight:Object.freeze({accent:"#E2E8F0",accent2:"#E8C987",glow:"rgba(226, 232, 240, 0.34)",glowSoft:"rgba(232, 201, 135, 0.18)",cuff:"#475066",cuffTrim:"#E8C987",paw:"#FFF3EE",pawShade:"#EBD9D3",deckTop:"#272B36",deckBase:"#161922"})});function Ys(e){let t=String(e||"default").toLowerCase();return Yi[t]||Yi.default}function Hi(e,{isDragging:t=!1,isTyping:a=!1,isPeeking:n=!1,isWalking:r=!1,headpat:i=!1}={}){if(t||n||r||i)return"none";if(a)return"coding";let o=String(e||"idle").toLowerCase();return o==="writing"||o==="coding"||o==="working"?"coding":o==="reading"||o==="searching"||o==="browser"?"reading":"none"}var Ui=`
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
`,Hs=`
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
      ${Hs}
      <div class="gp-prop-sparks"></div>
    </div>
    <div class="gp-prop-reading">
      <div class="gp-read-bar">
        <span class="gp-read-dot"></span>
        <span class="gp-read-track"><span class="gp-read-beam"></span></span>
      </div>
    </div>
  `;let a=t.querySelector(".gp-paw-l"),n=t.querySelector(".gp-paw-r"),r=t.querySelector(".gp-prop-sparks"),i="none",o="",l=!1,h=!1;function p(u){let b=String(u||"default").toLowerCase();if(b===o)return;o=b,t.setAttribute("data-skin",b);let v=Ys(b);t.style.setProperty("--prop-accent",v.accent),t.style.setProperty("--prop-accent2",v.accent2),t.style.setProperty("--prop-glow",v.glow),t.style.setProperty("--prop-glow-soft",v.glowSoft),t.style.setProperty("--prop-cuff",v.cuff),t.style.setProperty("--prop-cuff-trim",v.cuffTrim),t.style.setProperty("--prop-paw",v.paw),t.style.setProperty("--prop-paw-shade",v.pawShade),t.style.setProperty("--prop-deck-top",v.deckTop),t.style.setProperty("--prop-deck-base",v.deckBase)}function g(){t.setAttribute("data-rest","1"),a&&a.classList.remove("is-tap"),n&&n.classList.remove("is-tap")}function c(u="left"){if(i!=="coding"||h||l)return!1;t.setAttribute("data-rest","0");let b=u==="right"?n:a,v=u==="right"?a:n;return v&&v.classList.remove("is-tap"),b&&$i(b,"is-tap"),!0}function d(u=""){return i!=="coding"||h||l||!r?null:Ni(r,{sparkClass:"gp-prop-spark",hand:u})}function y({mode:u="none",skin:b="default",instantHide:v=!1,staticFocus:s=!1}={}){p(b);let m=!!s;m!==l&&(l=m,t.setAttribute("data-static",l?"1":"0"),l&&g());let k=!!v,x=k?"none":u==="coding"||u==="reading"?u:"none";if(k){h=!0,i="none",t.classList.add("is-instant-hide"),t.classList.remove("is-visible"),t.setAttribute("data-mode","none"),g();return}if(h&&(h=!1,t.classList.remove("is-instant-hide")),x==="none"){i="none",t.classList.remove("is-visible"),t.setAttribute("data-mode","none"),g();return}i=x,t.setAttribute("data-mode",x),t.classList.add("is-visible")}function f(){return{mode:i,skin:o||"default",staticFocus:l,instantHide:h,visible:t.classList.contains("is-visible")&&!t.classList.contains("is-instant-hide"),resting:t.getAttribute("data-rest")==="1"}}return p("default"),{el:t,update:y,tapPaw:c,setRest:g,spawnSpark:d,getState:f}}var Er=Object.freeze([{id:"auto",label:"\u81EA\u52A8",title:"\u6DF1\u591C\u6216\u6253\u76F9\u65F6\u81EA\u52A8\u6234\u661F\u6708\u5C0F\u7761\u5E3D"},{id:"sleepcap",label:"\u7761\u5E3D",title:"\u5E38\u6234\u661F\u6708\u5C0F\u7761\u5E3D"},{id:"crown",label:"\u7687\u51A0",title:"\u5E38\u6234\u661F\u8292\u5C0F\u7687\u51A0"},{id:"beret",label:"\u8D1D\u96F7\u5E3D",title:"\u5E38\u6234\u661F\u591C\u753B\u5BB6\u8D1D\u96F7\u5E3D"},{id:"bow",label:"\u8774\u8776\u7ED3",title:"\u5E38\u6234\u661F\u8292\u8774\u8776\u7ED3"},{id:"sprout",label:"\u5C0F\u82BD\u82BD",title:"\u5E38\u6234\u661F\u8292\u5C0F\u82BD\u82BD"},{id:"off",label:"\u5173",title:"\u5173\u95ED\u5934\u9876\u914D\u9970"}]),Us=Object.freeze(Er.map(e=>e.id)),Xs=Object.freeze(["sleepcap","crown","beret","bow","sprout"]),Gi=Object.freeze({sleepcap:Object.freeze({desktopW:64,desktopH:40,desktopTop:-4,desktopLeftPct:50,composerW:34,composerH:22,composerTop:-5,composerLeftPct:50,tiltDeg:-6}),crown:Object.freeze({desktopW:44,desktopH:30,desktopTop:-2,desktopLeftPct:50,composerW:24,composerH:17,composerTop:-4,composerLeftPct:50,tiltDeg:0}),beret:Object.freeze({desktopW:62,desktopH:34,desktopTop:-2,desktopLeftPct:51,composerW:33,composerH:19,composerTop:-4,composerLeftPct:51,tiltDeg:-5}),bow:Object.freeze({desktopW:50,desktopH:28,desktopTop:0,desktopLeftPct:50,composerW:27,composerH:15,composerTop:-2,composerLeftPct:50,tiltDeg:2}),sprout:Object.freeze({desktopW:36,desktopH:34,desktopTop:-6,desktopLeftPct:50,composerW:20,composerH:19,composerTop:-6,composerLeftPct:50,tiltDeg:0})}),Wi=Object.freeze({default:Object.freeze({primary:"#7c6cf6",secondary:"#c084fc",trim:"#f5f0ff",gold:"#fbbf24",stroke:"#2e1f4d",glow:"rgba(167, 139, 250, 0.55)"}),sakura:Object.freeze({primary:"#f472b6",secondary:"#fda4af",trim:"#fff5f8",gold:"#fcd34d",stroke:"#5b1e39",glow:"rgba(244, 114, 182, 0.55)"}),cyber:Object.freeze({primary:"#0ea5e9",secondary:"#38bdf8",trim:"#e0f7ff",gold:"#67e8f9",stroke:"#0f2b3d",glow:"rgba(56, 189, 248, 0.60)"}),moonlight:Object.freeze({primary:"#cbd5e1",secondary:"#e2e8f0",trim:"#ffffff",gold:"#93c5fd",stroke:"#334155",glow:"rgba(191, 219, 254, 0.58)"})}),Gs=new Set(["sleeping","tired","yawn","drowsy","pomodoro_tea"]);function Ws(e){let t=String(e||"auto").trim().toLowerCase();return Us.includes(t)?t:"auto"}function Vs(e,{status:t="idle",hour:a=null}={}){let n=Ws(e);if(n==="off")return"";if(Xs.includes(n))return n;let r=String(t||"").trim().toLowerCase();if(Gs.has(r))return"sleepcap";let i=Number.isFinite(a)?a:new Date().getHours();return i>=23||i<6?"sleepcap":""}function Zs(e){let t=String(e||"default").toLowerCase();return Wi[t]||Wi.default}function Ks(e){return e==="sleepcap"?'<svg viewBox="0 0 80 50" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 36 C18 14, 42 6, 60 12 C67 14, 71 21, 70 28 C64 24, 58 22, 52 24 C50 30, 48 34, 46 36 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><path d="M24 22 C33 14, 48 13, 58 17" stroke="var(--ha-secondary)" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/><rect x="11" y="33" width="44" height="10" rx="5" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="2.2"/><circle cx="71" cy="29" r="5.5" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="2"/><path d="M35 17 L36.6 20.4 L40 22 L36.6 23.6 L35 27 L33.4 23.6 L30 22 L33.4 20.4 Z" fill="var(--ha-gold)"/></svg>':e==="crown"?'<svg viewBox="0 0 64 44" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 34 L7 14 L21 23 L32 8 L43 23 L57 14 L54 34 Z" fill="var(--ha-gold)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><rect x="10" y="32" width="44" height="7" rx="3.2" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.2"/><circle cx="7" cy="12" r="2.6" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="1.6"/><circle cx="32" cy="6.5" r="3" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="1.6"/><circle cx="57" cy="12" r="2.6" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="1.6"/><path d="M32 19 L34.6 24 L32 29 L29.4 24 Z" fill="var(--ha-secondary)" stroke="var(--ha-stroke)" stroke-width="1.4"/></svg>':e==="beret"?'<svg viewBox="0 0 80 44" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M39 7 C39 3, 44 3, 45 7" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linecap="round"/><path d="M12 29 C8 16, 25 8, 44 9 C64 10, 74 19, 68 29 C61 36, 22 37, 12 29 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><path d="M19 20 C29 13, 49 12, 60 18" stroke="var(--ha-secondary)" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/><path d="M16 30 C27 35, 52 35, 64 29" stroke="var(--ha-trim)" stroke-width="3" stroke-linecap="round"/><path d="M55 20 L56.4 22.8 L59.2 24.2 L56.4 25.6 L55 28.4 L53.6 25.6 L50.8 24.2 L53.6 22.8 Z" fill="var(--ha-gold)"/></svg>':e==="bow"?'<svg viewBox="0 0 72 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M34 20 L12 9 C7 13, 7 27, 12 31 L34 22 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><path d="M38 20 L60 9 C65 13, 65 27, 60 31 L38 22 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><path d="M16 16 L28 20 L16 24" stroke="var(--ha-secondary)" stroke-width="2" stroke-linecap="round"/><path d="M56 16 L44 20 L56 24" stroke="var(--ha-secondary)" stroke-width="2" stroke-linecap="round"/><rect x="30" y="14" width="12" height="12" rx="4" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="2.2"/><path d="M36 16 L37.3 18.7 L40 20 L37.3 21.3 L36 24 L34.7 21.3 L32 20 L34.7 18.7 Z" fill="var(--ha-gold)"/></svg>':'<svg viewBox="0 0 56 52" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M28 46 C28 35, 28 26, 29 19" stroke="#2e5a36" stroke-width="3" stroke-linecap="round"/><path d="M28 24 C17 23, 10 16, 11 8 C20 8, 27 14, 28 24 Z" fill="#6ee7b7" stroke="#1e4631" stroke-width="2.2" stroke-linejoin="round"/><path d="M29 22 C39 21, 46 14, 46 6 C37 6, 30 12, 29 22 Z" fill="#34d399" stroke="#1e4631" stroke-width="2.2" stroke-linejoin="round"/><path d="M28 6 L29.4 9 L32.4 10.4 L29.4 11.8 L28 14.8 L26.6 11.8 L23.6 10.4 L26.6 9 Z" fill="var(--ha-gold)"/></svg>'}var Vi=`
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
`;function Zi({surface:e="desktop"}={}){let t=e==="composer",a=document.createElement("div");a.className="gp-head-acc",a.setAttribute("aria-hidden","true"),a.dataset.surface=t?"composer":"desktop",a.dataset.accessory="",a.dataset.skin="default";let n="",r="",i=!1;function o(p){let g=String(p||"default").toLowerCase();if(g===r)return;r=g;let c=Zs(g);a.dataset.skin=g,a.style.setProperty("--ha-primary",c.primary),a.style.setProperty("--ha-secondary",c.secondary),a.style.setProperty("--ha-trim",c.trim),a.style.setProperty("--ha-gold",c.gold),a.style.setProperty("--ha-stroke",c.stroke),a.style.setProperty("--ha-glow",c.glow)}function l(p){if(p===n)return;if(n=p,a.dataset.accessory=p,!p){a.innerHTML="";return}let g=Gi[p]||Gi.sleepcap,c=t?g.composerW:g.desktopW,d=t?g.composerH:g.desktopH,y=t?g.composerTop:g.desktopTop,f=t?g.composerLeftPct:g.desktopLeftPct;a.style.width=`${c}px`,a.style.height=`${d}px`,a.style.top=`${y}px`,a.style.left=`${f}%`,a.style.setProperty("--ha-tilt",`${g.tiltDeg||0}deg`),a.innerHTML=Ks(p)}function h({setting:p="auto",status:g="idle",skin:c="default",instantHide:d=!1,hour:y=null}={}){o(c);let f=d?"":Vs(p,{status:g,hour:y});return d?(a.classList.add("is-instant-hide"),a.classList.remove("is-visible"),i=!1,""):(a.classList.remove("is-instant-hide"),f?(l(f),i||(a.classList.add("is-visible"),i=!0)):(a.classList.remove("is-visible"),i=!1),f)}return o("default"),{el:a,update:h,getState(){return{accessory:n,skin:r,visible:i,instantHide:a.classList.contains("is-instant-hide")}}}}var Js=Object.freeze({catgirl:Object.freeze({text:"\u539F\u7248\u732B\u5A18\u5DF2\u5C31\u4F4D\uFF0C\u4ECA\u5929\u4E5F\u4E00\u8D77\u6572\u51FA\u597D\u4EE3\u7801\u55B5~ [emote:happy]",fx:"stars"}),roast_dev:Object.freeze({text:"\u6BD2\u820C\u642D\u5B50\u4E0A\u7EBF\uFF1A\u5148\u770B\u8FB9\u754C\u6761\u4EF6\u548C\u65E5\u5FD7\uFF0C\u522B\u5199\u7384\u5B66\u4EE3\u7801\u3002[emote:bolt]",fx:"bolt"}),gentle_senpai:Object.freeze({text:"\u6E29\u67D4\u5B66\u59D0\u6A21\u5F0F\u5F00\u597D\u5566\uFF0C\u7D2F\u4E86\u5C31\u6B47\u53E3\u6C14\uFF0C\u6211\u4EEC\u6162\u6162\u63A8\u8FDB~ [emote:love]",fx:"hearts"}),tsundere:Object.freeze({text:"\u54FC\uFF0C\u624D\u4E0D\u662F\u7279\u5730\u966A\u4F60\u6539 Bug \u5462\uFF0C\u53EF\u522B\u5199\u592A\u6162\u4E86\uFF01[emote:grumpy]",fx:"bolt"}),genki:Object.freeze({text:"\u5143\u6C14\u6EE1\u683C\uFF01\u4F60\u6572\u4E0B\u7684\u6BCF\u4E00\u884C\u90FD\u95EA\u95EA\u53D1\u5149\uFF0C\u51B2\u5440\uFF01[emote:happy]",fx:"stars"}),concise:Object.freeze({text:"\u5DF2\u5207\u81F3\u7B80\u6D01\u52A9\u624B\u6A21\u5F0F\uFF0C\u805A\u7126\u7ED3\u8BBA\u4E0E\u884C\u52A8\u3002[emote:thinking]",fx:"stars"})});function Qi(e){let t=String(e||"catgirl").trim().toLowerCase();return Js[t]||{text:"\u4EBA\u8BBE\u5DF2\u5207\u6362\u5B8C\u6210\uFF0C\u7EE7\u7EED\u966A\u4F60\u5199\u4EE3\u7801~ [emote:happy]",fx:"stars"}}var Qs=Object.freeze({happy:"happy",\u5F00\u5FC3:"happy",\u559C:"happy",\u597D\u8036:"happy",love:"love",\u7231\u5FC3:"love",\u8D34\u8D34:"love",heart:"love",thinking:"thinking",\u601D\u8003:"thinking",\u60F3:"thinking",sleepy:"sleepy",\u56F0:"sleepy",\u6253\u76F9:"sleepy",zzz:"sleepy",grumpy:"grumpy",\u50B2\u5A07:"grumpy",\u54FC:"grumpy",\u4E0D\u6EE1:"grumpy",bolt:"bolt",\u95EA\u7535:"bolt",\u9707\u60CA:"bolt",\u60CA:"bolt",thumbs_up:"thumbs_up",\u70B9\u8D5E:"thumbs_up",\u8D5E:"thumbs_up",666:"thumbs_up"}),Ki=Object.freeze({happy:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#fde047" stroke="#713f12" stroke-width="1.4"/><path d="M6.3 8.8 C6.8 7.5, 8.2 7.5, 8.7 8.8 M11.3 8.8 C11.8 7.5, 13.2 7.5, 13.7 8.8" stroke="#713f12" stroke-width="1.5" stroke-linecap="round"/><path d="M6.8 12.2 C8 14.3, 12 14.3, 13.2 12.2" stroke="#713f12" stroke-width="1.5" stroke-linecap="round"/></svg>',love:'<svg viewBox="0 0 20 20" fill="none"><path d="M10 16.8 C4.5 13, 2.5 9.6, 2.5 6.8 C2.5 4.4, 4.4 2.8, 6.6 2.8 C8.1 2.8, 9.3 3.6, 10 4.8 C10.7 3.6, 11.9 2.8, 13.4 2.8 C15.6 2.8, 17.5 4.4, 17.5 6.8 C17.5 9.6, 15.5 13, 10 16.8 Z" fill="#f472b6" stroke="#831843" stroke-width="1.3"/></svg>',thinking:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#bae6fd" stroke="#0c4a6e" stroke-width="1.4"/><circle cx="7.4" cy="8.4" r="1.2" fill="#0c4a6e"/><circle cx="12.6" cy="8.4" r="1.2" fill="#0c4a6e"/><path d="M7.5 13.2 L12.5 12.4" stroke="#0c4a6e" stroke-width="1.5" stroke-linecap="round"/></svg>',sleepy:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#ddd6fe" stroke="#4c1d95" stroke-width="1.4"/><path d="M6 9.5 H8.8 M11.2 9.5 H14" stroke="#4c1d95" stroke-width="1.5" stroke-linecap="round"/><circle cx="10" cy="13.2" r="1.3" fill="#4c1d95"/></svg>',grumpy:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#fecdd3" stroke="#881337" stroke-width="1.4"/><path d="M6.2 7.4 L8.8 8.8 M13.8 7.4 L11.2 8.8" stroke="#881337" stroke-width="1.5" stroke-linecap="round"/><path d="M7.2 13.6 C8.5 12.2, 11.5 12.2, 12.8 13.6" stroke="#881337" stroke-width="1.5" stroke-linecap="round"/></svg>',bolt:'<svg viewBox="0 0 20 20" fill="none"><path d="M11.6 2 L4.2 11.2 H9.6 L8.4 18 L15.8 8.8 H10.4 Z" fill="#fbbf24" stroke="#78350f" stroke-width="1.3" stroke-linejoin="round"/></svg>',thumbs_up:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#bbf7d0" stroke="#14532d" stroke-width="1.4"/><path d="M6.4 10.4 L8.9 12.8 L13.8 7.4" stroke="#14532d" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'}),Ji=/\[(?:emote|表情包|贴纸)\s*[:：]\s*([^\[\]\r\n]{1,20})\]/gi,el=/(```[\s\S]*?```|`[^`\r\n]+`)/g;function tl(e){let t=String(e||"").trim().toLowerCase().replace(/[-\s]+/g,"_");return Qs[t]||""}function al(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function eo(e,{escHtml:t=al}={}){let a=String(e||"");return a?a.split(el).map((r,i)=>{if(i%2===1)return t(r);let o="",l=0;Ji.lastIndex=0;let h;for(;(h=Ji.exec(r))!==null;){let p=tl(h[1]);!p||!Ki[p]||(o+=t(r.slice(l,h.index)),o+=`<span class="gp-inline-emote" data-emote="${p}" aria-hidden="true">${Ki[p]}</span>`,l=h.index+h[0].length)}return o+=t(r.slice(l)),o}).join(""):""}function to(e,t="stars"){if(!e||typeof document>"u"||!t||t==="none")return 0;let a=t==="hearts"?["\u2665","\u2726"]:t==="bolt"?["\u26A1","\u2726"]:["\u2726","\u2727"],n=4;for(let r=0;r<n;r+=1){let i=document.createElement("span");i.className=`gp-fx-particle gp-fx-${t}`,i.setAttribute("aria-hidden","true");let o=Math.round((r-1.5)*14+(Math.random()-.5)*8),l=-Math.round(18+Math.random()*14);i.style.setProperty("--fx-dx",`${o}px`),i.style.setProperty("--fx-dy",`${l}px`),i.style.left=`calc(50% + ${Math.round((r-1.5)*10)}px)`,i.textContent=a[r%a.length],e.appendChild(i),setTimeout(()=>{try{i.remove()}catch{}},920)}return n}var ao=`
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
`;var nl='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.4 8a5.4 5.4 0 1 1-1.35-3.6"/><path d="M13.4 3.4v2.9h-2.9"/></svg>',rl='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h10M3 11h10M8 1.8v3.2M6.2 3.4L8 5.2l1.8-1.8M8 14.2V11M6.2 12.6L8 10.8l1.8 1.8"/></svg>',il='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.2 4.2L2.4 7l2.8 2.8"/><path d="M2.6 7h6.7a3.8 3.8 0 1 1 0 7.6H7"/></svg>',ol='<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 2.5h5l-1 4 2 2v1H4.5v-1l2-2-1-4zM8 9.5V14"/></svg>',sl='<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4.5h10M6 4.5V3h4v1.5M5 4.5l.6 8.5h4.8l.6-8.5"/></svg>',ll='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="7" cy="7" r="4.4"/><path d="M10.4 10.4L13.8 13.8"/></svg>',pl='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" aria-hidden="true"><path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6"/></svg>',cl='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="5.8"/><path d="M8 7.3v3.5"/><circle cx="8" cy="5.2" r="0.7" fill="currentColor" stroke="none"/></svg>',dl='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M8 3.2v9.6M3.2 8h9.6"/></svg>',Ia={tools:"#8ab4f8",replies:"#c58af9",system:"#81c995",summary:"#fdd663",user:"#f28b82"};function st(e){let t=Math.max(0,Math.round(Number(e)||0));return t>=1e3?`${(t/1e3).toFixed(t>=1e5?0:1)}K`:String(t)}function gl(e){let t=Math.round(Number(e)||0);if(t===0)return"";let a=t>0?"+":"-",n=Math.abs(t);return n>=1e3?`${a}${(n/1e3).toFixed(1)}K`:`${a}${n}`}function Rn(e){if(!e)return"";let t=Date.parse(e);if(!Number.isFinite(t))return"";let a=Math.max(0,Math.round((t-Date.now())/6e4));if(a<60)return`${a}m \u540E\u91CD\u7F6E`;let n=Math.floor(a/60),r=a%60;return n<24?r?`${n}h ${r}m \u540E\u91CD\u7F6E`:`${n}h \u540E\u91CD\u7F6E`:`${Math.floor(n/24)}d ${n%24}h \u540E\u91CD\u7F6E`}function no(e){return e>=75?"#f28b82":e>=45?"#fdd663":"#81c995"}function Bn(e){return e<=15?"#f28b82":e<=40?"#fdd663":"#81c995"}function zn(e,t,a=14,n=2.1){let r=Math.max(0,Math.min(100,Number(e)||0)),i=5.6,o=2*Math.PI*i,l=r>0?Math.max(4,r):0,h=o*(1-l/100);return`<svg viewBox="0 0 16 16" width="${a}" height="${a}" class="gp-mp-ring-svg" aria-hidden="true"><circle cx="8" cy="8" r="${i}" fill="none" stroke="var(--gp-mp-track)" stroke-width="${n}"/><circle cx="8" cy="8" r="${i}" fill="none" stroke="${t}" stroke-width="${n}" stroke-linecap="round" stroke-dasharray="${o.toFixed(1)}" stroke-dashoffset="${h.toFixed(1)}" transform="rotate(-90 8 8)"/></svg>`}var ro=`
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
  max-height: 430px;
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
  flex-wrap: wrap;
  gap: 6px 10px;
  align-items: center;
}
.gp-mp-qring {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--gp-mp-fg);
  font-variant-numeric: tabular-nums;
}
.gp-mp-qlbl {
  color: var(--gp-mp-fg-muted);
  font-weight: 500;
  margin-right: 1px;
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
`;function io({dock:e,sendCmd:t,esc:a,getConversationId:n}){let r=document.createElement("div");r.className="gp-meter-wrap",r.setAttribute("data-gp-meter-live","1"),r.setAttribute("data-ag-no-i18n",""),r.setAttribute("data-ag-owned","1"),r.setAttribute("data-prism-ignore","1"),r.addEventListener("pointerdown",F=>F.stopPropagation()),r.addEventListener("click",F=>F.stopPropagation());let i=document.createElement("button");i.type="button",i.className="gp-meter-pill",i.setAttribute("aria-haspopup","dialog"),i.setAttribute("aria-expanded","false"),i.innerHTML=`${zn(0,"#81c995",14,2.1)}<span class="gp-mp-pill-tok">0</span>`;let o=document.createElement("div");o.className="gp-meter-pop",o.setAttribute("role","dialog"),o.setAttribute("aria-label","\u4E0A\u4E0B\u6587\u4E0E\u914D\u989D\u4EEA\u8868\u76D8"),o.innerHTML=`
    <div class="gp-mp-head">
      <div class="gp-mp-tabs" role="tablist">
        <button type="button" role="tab" class="gp-mp-tab is-active" data-mp-tab="meter" aria-selected="true">\u4E0A\u4E0B\u6587</button>
        <button type="button" role="tab" class="gp-mp-tab" data-mp-tab="notes" aria-selected="false">\u7B14\u8BB0</button>
        <button type="button" role="tab" class="gp-mp-tab" data-mp-tab="search" aria-selected="false">\u641C\u7D22</button>
      </div>
      <div class="gp-mp-head-acts">
        <button type="button" class="gp-mp-iconbtn" data-mp-refresh title="\u5237\u65B0\u989D\u5EA6\u4E0E\u4E0A\u4E0B\u6587" aria-label="\u5237\u65B0">${nl}</button>
        <button type="button" class="gp-mp-iconbtn" data-mp-close title="\u5173\u95ED (Esc)" aria-label="\u5173\u95ED">${pl}</button>
      </div>
    </div>
    <div class="gp-mp-body" data-mp-body></div>
  `,r.appendChild(i),r.appendChild(o),e.appendChild(r);let l=!1,h="meter",p={conversationId:"",tokens:0,maxTokens:512e3,pct:0,deltaTokens:0,hasDelta:!1,hasData:!1,breakdown:{system:0,summary:0,tools:0,replies:0,user:0},activeQuotaGroup:"",canUndo:!1,lsConnected:!1,autoCompactEnabled:!1,autoCompactThreshold:2e5,quota:{available:!1,gemini:null,other:null}},g=[],c="",d=null,y="",f="all",u=[],b=0,v=null,s="",m=0,k=o.querySelector("[data-mp-body]");function x(){try{let F=typeof n=="function"?String(n()||"").trim():"";if(F)return F}catch{}return p.conversationId||""}function M(F){try{if(F&&F.nodeType===1)return r.parentElement!==F&&F.appendChild(r),r.classList.add("is-host-top"),!0}catch{}return e&&r.parentElement!==e&&e.appendChild(r),r.classList.remove("is-host-top"),!1}function B(F){if(l=!!F,o.classList.toggle("is-open",l),i.setAttribute("aria-expanded",l?"true":"false"),l){if(o.style.left="",o.style.right="",r.classList.contains("is-host-top"))try{let N=i.getBoundingClientRect(),I=N.left+344-(window.innerWidth-12);I>0&&(o.style.left=`${-Math.min(I,N.left-12)}px`)}catch{}let K=x();t({type:"meterRefresh",conversationId:K}),h==="notes"&&K&&t({type:"meterNotesGet",conversationId:K}),Y()}}function q(F){s=F||"";let K=k.querySelector("[data-mp-toast]");K&&(K.textContent=s)}function ae(){let F=Math.max(0,Math.min(100,Number(p.pct)||0)),K=no(F),N=p.quota||{},I="",U=N.gemini?.fiveHour,X=N.other?.fiveHour,W=p.activeQuotaGroup||"";if(N.available&&(U||X)){let de=[];if(U){let D=Bn(U.pct),A=W==="gemini"||!W?"gp-mp-qchip is-active":"gp-mp-qchip";de.push(`<span class="${A}" title="Gemini 5\u5C0F\u65F6\u5269\u4F59\u989D\u5EA6: ${U.pct}% ${a(Rn(U.resetTime))}"><span class="gp-mp-qdot" style="background:${D}"></span><span class="gp-mp-qkey">G</span><span class="gp-mp-qpct">${U.pct}%</span></span>`)}if(X){let D=Bn(X.pct),A=W==="other"?"gp-mp-qchip is-active":"gp-mp-qchip";de.push(`<span class="${A}" title="Other 5\u5C0F\u65F6\u5269\u4F59\u989D\u5EA6: ${X.pct}% ${a(Rn(X.resetTime))}"><span class="gp-mp-qdot" style="background:${D}"></span><span class="gp-mp-qkey">O</span><span class="gp-mp-qpct">${X.pct}%</span></span>`)}I=`<span class="gp-mp-quotas">${de.join("")}</span>`}let J=p.breakdown||{},le=N.available&&(U||X)?`
5h \u5269\u4F59\u989D\u5EA6: ${U?`Gemini ${U.pct}%`:""}${U&&X?" \xB7 ":""}${X?`Other ${X.pct}%`:""}`:"";i.title=`\u4E0A\u4E0B\u6587 ${st(p.tokens)} / 512K (${F}%)
\u5DE5\u5177 ${st(J.tools)} \xB7 \u56DE\u590D ${st(J.replies)} \xB7 \u7CFB\u7EDF ${st(J.system)} \xB7 \u6458\u8981 ${st(J.summary)} \xB7 \u7528\u6237 ${st(J.user)}${le}`,i.setAttribute("aria-label",`\u4E0A\u4E0B\u6587\u5DF2\u7528 ${st(p.tokens)} (${F}%)${U?`\uFF0CGemini 5\u5C0F\u65F6\u989D\u5EA6 ${U.pct}%`:""}${X?`\uFF0COther 5\u5C0F\u65F6\u989D\u5EA6 ${X.pct}%`:""}`),i.innerHTML=`${zn(F,K,14,2.1)}<span class="gp-mp-pill-tok">${st(p.tokens)}</span>${I}`}function R(F,K,N){if(!K)return`<div class="gp-mp-qcard"><div class="gp-mp-qtitle"><span>${a(F)}</span><span style="color:var(--gp-mp-fg-subtle)">--</span></div><div style="font-size:11px;color:var(--gp-mp-fg-subtle)">\u6682\u65E0\u6570\u636E</div></div>`;let I=[];return K.fiveHour&&I.push(`<span class="gp-mp-qring" title="5\u5C0F\u65F6\u989D\u5EA6 \xB7 ${a(Rn(K.fiveHour.resetTime))}">${zn(K.fiveHour.pct,Bn(K.fiveHour.pct),18,2.2)}<span><span class="gp-mp-qlbl">5h</span> ${K.fiveHour.pct}%</span></span>`),K.weekly&&I.push(`<span class="gp-mp-qring" title="\u5468\u989D\u5EA6 \xB7 ${a(Rn(K.weekly.resetTime))}">${zn(K.weekly.pct,Bn(K.weekly.pct),18,2.2)}<span><span class="gp-mp-qlbl">W</span> ${K.weekly.pct}%</span></span>`),`<div class="gp-mp-qcard${N?" is-active":""}"><div class="gp-mp-qtitle"><span>${a(F)}</span>${N?'<span class="gp-mp-qbadge">\u5F53\u524D</span>':""}</div><div class="gp-mp-qrings">${I.join("")}</div></div>`}function H(){let F=Math.max(0,Math.min(100,Number(p.pct)||0)),K=no(F),N=Number(p.maxTokens)||512e3,I=p.breakdown||{},U=Number(p.autoCompactThreshold)||2e5,X=Math.max(2,Math.min(98,Math.round(U/N*100))),W=p.quota||{},J=p.hasDelta?gl(p.deltaTokens):"",le=["tools","replies","system","summary","user"],de=le.reduce((z,te)=>z+Math.max(0,Number(I[te])||0),0),D="";if(de>0&&F>0){let z=Math.max(F,1.5);D=le.map(te=>{let P=Math.max(0,Number(I[te])||0);return P?`<div class="gp-mp-bar-seg" style="width:${(P/de*z).toFixed(2)}%;background:${Ia[te]}"></div>`:""}).join("")}else F>0&&(D=`<div class="gp-mp-bar-seg" style="width:${F}%;background:${K}"></div>`);let A=p.lsConnected?"":`<div class="gp-mp-hint">${cl}<span>\u91CD\u542F\u4E00\u6B21 Antigravity \u540E\u5C06\u6FC0\u6D3B\u5B9E\u65F6\u6A21\u578B\u989D\u5EA6\u73AF\u4E0E\u4E00\u952E\u538B\u7F29 / \u64A4\u9500\u3002</span></div>`;k.innerHTML=`
      <div class="gp-mp-bigrow">
        <span class="gp-mp-bigtok-wrap">
          <span class="gp-mp-bigtok">${st(p.tokens)}</span>
          <span class="gp-mp-cap">/ ${st(N)}</span>
        </span>
        <span class="gp-mp-meta-right">
          ${J?`<span class="gp-mp-delta">${J} \u672C\u8F6E</span>`:""}
          <span class="gp-mp-pct-chip" style="color:${K}">${F}%</span>
        </span>
      </div>
      <div class="gp-mp-bar">
        ${D}
        ${p.autoCompactEnabled?`<div class="gp-mp-bar-pin" style="left:${X}%" title="\u81EA\u52A8\u538B\u7F29\u9608\u503C ${st(U)}"></div>`:""}
      </div>
      <div class="gp-mp-legend">
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${Ia.tools}"></span>\u5DE5\u5177\u4E0E\u6587\u4EF6</span><span class="gp-mp-leg-v">${st(I.tools)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${Ia.replies}"></span>\u6A21\u578B\u56DE\u590D</span><span class="gp-mp-leg-v">${st(I.replies)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${Ia.system}"></span>\u7CFB\u7EDF\u4E0A\u4E0B\u6587</span><span class="gp-mp-leg-v">${st(I.system)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${Ia.summary}"></span>\u538B\u7F29\u6458\u8981</span><span class="gp-mp-leg-v">${st(I.summary)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${Ia.user}"></span>\u7528\u6237\u8F93\u5165</span><span class="gp-mp-leg-v">${st(I.user)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:var(--gp-mp-fg-subtle)"></span>\u5DF2\u538B\u7F29\u6B21\u6570</span><span class="gp-mp-leg-v">${Number(p.checkpointCount)||0}</span></div>
      </div>
      ${A}
      ${W.available?`<div class="gp-mp-quota">${R("Gemini",W.gemini,p.activeQuotaGroup==="gemini")}${R("Other",W.other,p.activeQuotaGroup==="other")}</div>`:""}
      <div class="gp-mp-actions">
        <button type="button" class="gp-mp-btn" data-mp-compact ${p.lsConnected?"":"disabled"}>${rl}<span>\u7ACB\u5373\u538B\u7F29</span></button>
        <button type="button" class="gp-mp-btn is-secondary" data-mp-undo ${p.lsConnected&&p.canUndo?"":"disabled"}>${il}<span>\u64A4\u9500\u538B\u7F29</span></button>
      </div>
      <div class="gp-mp-auto">
        <div class="gp-mp-autorow">
          <div>
            <div>\u667A\u80FD\u81EA\u52A8\u538B\u7F29</div>
            <div class="gp-mp-autosub">\u672C\u8F6E\u56DE\u590D\u5B8C\u6210\u540E\u8D85\u8FC7\u9608\u503C\u81EA\u52A8\u89E6\u53D1</div>
          </div>
          <label class="gp-mp-switch" aria-label="\u667A\u80FD\u81EA\u52A8\u538B\u7F29">
            <input type="checkbox" data-mp-auto-chk ${p.autoCompactEnabled?"checked":""}/>
            <span class="gp-mp-switch-track"></span>
          </label>
        </div>
        <div class="gp-mp-range-wrap">
          <input class="gp-mp-range" type="range" min="10000" max="500000" step="10000" value="${U}" data-mp-th-range aria-label="\u81EA\u52A8\u538B\u7F29\u9608\u503C"/>
          <span class="gp-mp-th-val" data-mp-th-val>${st(U)}</span>
        </div>
      </div>
      ${s?`<div class="gp-mp-toast" data-mp-toast>${a(s)}</div>`:'<div class="gp-mp-toast" data-mp-toast style="display:none"></div>'}
    `,k.querySelector("[data-mp-compact]")?.addEventListener("click",()=>{let z=k.querySelector("[data-mp-toast]");z&&(z.style.display=""),q("\u6B63\u5728\u53D1\u9001\u538B\u7F29\u6307\u4EE4..."),t({type:"meterCompact",conversationId:x()})}),k.querySelector("[data-mp-undo]")?.addEventListener("click",()=>{let z=k.querySelector("[data-mp-toast]");z&&(z.style.display=""),q("\u6B63\u5728\u64A4\u9500\u4E0A\u6B21\u538B\u7F29..."),t({type:"meterUndoCompact",conversationId:x()})});let E=k.querySelector("[data-mp-auto-chk]"),_=k.querySelector("[data-mp-th-range]"),L=k.querySelector("[data-mp-th-val]");E?.addEventListener("change",()=>{p.autoCompactEnabled=!!E.checked,t({type:"meterConfig",conversationId:x(),autoCompactEnabled:p.autoCompactEnabled,autoCompactThreshold:p.autoCompactThreshold}),H()}),_?.addEventListener("input",()=>{let z=Number(_.value)||2e5;p.autoCompactThreshold=z,L&&(L.textContent=st(z))}),_?.addEventListener("change",()=>{let z=Number(_.value)||2e5;p.autoCompactThreshold=z,t({type:"meterConfig",conversationId:x(),autoCompactEnabled:p.autoCompactEnabled,autoCompactThreshold:z})})}function w(){d&&clearTimeout(d),d=setTimeout(()=>{d=null,t({type:"meterNotesSave",conversationId:x(),cards:g})},450)}function j(){let F=[...g].sort((N,I)=>(I.pinned?1:0)-(N.pinned?1:0)),K=F.length?F.map(N=>`
          <div class="gp-mp-note-card${N.pinned?" is-pinned":""}" data-note-id="${a(N.id)}">
            <div class="gp-mp-note-bar">
              <button type="button" class="gp-mp-iconbtn" data-note-pin="${a(N.id)}" title="${N.pinned?"\u53D6\u6D88\u7F6E\u9876":"\u7F6E\u9876"}">${ol}</button>
              <button type="button" class="gp-mp-iconbtn" data-note-del="${a(N.id)}" title="\u5220\u9664">${sl}</button>
            </div>
            <textarea class="gp-mp-note-ta" data-note-ta="${a(N.id)}" placeholder="\u8BB0\u5F55\u5F53\u524D\u5BF9\u8BDD\u8981\u70B9\uFF0C\u81EA\u52A8\u4FDD\u5B58...">${a(N.text||"")}</textarea>
          </div>
        `).join(""):'<div class="gp-mp-empty">\u5F53\u524D\u5BF9\u8BDD\u8FD8\u6CA1\u6709\u7B14\u8BB0\uFF0C\u70B9\u53F3\u4E0A\u89D2\u65B0\u5EFA\u4E00\u6761</div>';k.innerHTML=`
      <div class="gp-mp-note-head">
        <span style="font-size:11.5px;color:var(--gp-mp-fg-muted)">\u6309\u5F53\u524D\u5BF9\u8BDD\u81EA\u52A8\u4FDD\u5B58</span>
        <button type="button" class="gp-mp-btn" style="flex:0 0 auto;height:28px;padding:0 12px" data-note-add>${dl}<span>\u65B0\u5EFA\u7B14\u8BB0</span></button>
      </div>
      ${K}
    `,k.querySelector("[data-note-add]")?.addEventListener("click",()=>{g.unshift({id:`n_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,text:"",pinned:!1,updatedAt:Date.now()}),j(),w(),k.querySelector("textarea")?.focus()}),k.querySelectorAll("[data-note-pin]").forEach(N=>{N.addEventListener("click",()=>{let I=N.getAttribute("data-note-pin"),U=g.find(X=>X.id===I);U&&(U.pinned=!U.pinned,U.updatedAt=Date.now(),j(),w())})}),k.querySelectorAll("[data-note-del]").forEach(N=>{N.addEventListener("click",()=>{let I=N.getAttribute("data-note-del");g=g.filter(U=>U.id!==I),j(),w()})}),k.querySelectorAll("[data-note-ta]").forEach(N=>{N.addEventListener("input",()=>{let I=N.getAttribute("data-note-ta"),U=g.find(X=>X.id===I);U&&(U.text=N.value,U.updatedAt=Date.now(),w())})})}function O(){let F=y?u.length?u.map(I=>`
            <div class="gp-mp-sitem">
              <div class="gp-mp-smeta">
                <span class="gp-mp-stag">${I.source==="note"?"\u7B14\u8BB0":I.role==="user"?"\u7528\u6237":"\u56DE\u590D"}</span>
                ${I.beforeCompact?'<span class="gp-mp-stag is-warn">\u538B\u7F29\u524D</span>':""}
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${a(I.title||I.conversationId)}</span>
              </div>
              <div class="gp-mp-ssnip">${a(I.snippet||"")}</div>
            </div>
          `).join(""):`<div class="gp-mp-empty">\u672A\u627E\u5230\u5339\u914D\u9879\uFF08\u5DF2\u626B\u63CF ${b} \u4E2A\u4F1A\u8BDD\uFF09</div>`:'<div class="gp-mp-empty">\u8F93\u5165\u5173\u952E\u8BCD\u8DE8\u5BF9\u8BDD\u68C0\u7D22\u5386\u53F2\u6D88\u606F\u4E0E\u7B14\u8BB0</div>';k.innerHTML=`
      <div class="gp-mp-search-row">
        <div class="gp-mp-search-box">
          ${ll}
          <input type="text" class="gp-mp-search-in" data-mp-q placeholder="\u641C\u7D22\u5BF9\u8BDD\u8BB0\u5F55\u4E0E\u7B14\u8BB0..." value="${a(y)}"/>
        </div>
        <button type="button" class="gp-mp-scope-btn" data-mp-scope>${f==="current"?"\u5F53\u524D\u5BF9\u8BDD":"\u5168\u90E8\u5BF9\u8BDD"}</button>
      </div>
      <div>${F}</div>
    `;let K=k.querySelector("[data-mp-q]"),N=()=>{v&&clearTimeout(v),v=setTimeout(()=>{if(v=null,!y.trim()){u=[],O();return}t({type:"meterSearch",query:y,scope:f,conversationId:x()})},220)};K?.addEventListener("input",()=>{y=K.value,N()}),k.querySelector("[data-mp-scope]")?.addEventListener("click",()=>{f=f==="all"?"current":"all",O(),y.trim()&&N()})}function Y(){l&&(h==="meter"?H():h==="notes"?j():O())}function V(F){h=F,o.querySelectorAll("[data-mp-tab]").forEach(N=>{let I=N.getAttribute("data-mp-tab")===F;N.classList.toggle("is-active",I),N.setAttribute("aria-selected",I?"true":"false")});let K=x();F==="notes"&&K&&c!==K&&(c=K,t({type:"meterNotesGet",conversationId:K})),Y()}i.addEventListener("click",()=>B(!l)),o.querySelectorAll("[data-mp-tab]").forEach(F=>{F.addEventListener("click",()=>V(F.getAttribute("data-mp-tab")||"meter"))}),o.querySelector("[data-mp-refresh]")?.addEventListener("click",()=>{let F=k.querySelector("[data-mp-toast]");F&&(F.style.display=""),q("\u6B63\u5728\u5237\u65B0..."),t({type:"meterRefresh",forceQuota:!0,conversationId:x()})}),o.querySelector("[data-mp-close]")?.addEventListener("click",()=>B(!1));let Q=F=>{l&&!r.contains(F.target)&&B(!1)},re=F=>{l&&F.key==="Escape"&&!F.isComposing&&(F.preventDefault(),B(!1),i.focus())};return document.addEventListener("click",Q),document.addEventListener("keydown",re),{el:r,attachToAnchor:M,update(F){if(!F||typeof F!="object")return;let K=typeof n=="function"?String(n()||"").trim():"";if(K&&F.conversationId&&F.conversationId!==K){let I=Date.now();I-m>1200&&(m=I,t({type:"meterRefresh",conversationId:K}));return}let N=F.conversationId&&F.conversationId!==p.conversationId;p={...p,...F},ae(),N&&(c="",l&&h==="notes"&&(c=p.conversationId,t({type:"meterNotesGet",conversationId:p.conversationId}))),l&&h==="meter"&&H()},handleEvent(F){if(!F||typeof F!="object")return!1;if(F.type==="meterNotes")return g=Array.isArray(F.cards)?F.cards:[],F.conversationId&&(c=F.conversationId),l&&h==="notes"&&j(),!0;if(F.type==="meterSearch"){if(u=Array.isArray(F.results)?F.results:[],b=Number(F.scannedChats)||0,l&&h==="search"){let K=document.activeElement?.matches?.("[data-mp-q]");if(O(),K){let N=k.querySelector("[data-mp-q]");N&&(N.focus(),N.setSelectionRange(N.value.length,N.value.length))}}return!0}if(F.type==="meterActionResult"){let K=k.querySelector("[data-mp-toast]");return K&&(K.style.display=""),F.ok?q(F.action==="undo"?"\u5DF2\u64A4\u9500\u4E0A\u6B21\u538B\u7F29":"\u5DF2\u53D1\u9001 /compact \u538B\u7F29\u6307\u4EE4"):q(F.error||"\u64CD\u4F5C\u5931\u8D25"),!0}return!1},close(){B(!1)},destroy(){document.removeEventListener("click",Q),document.removeEventListener("keydown",re),d&&clearTimeout(d),v&&clearTimeout(v);try{r.remove()}catch{}}}}var In="ag-gemini-pet-composer-css",oo=`
${Di}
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
${_i}
${ro}
`;var ua="ag-gemini-pet-settings-sec",ul=new Set(["Appearance","\u5916\u89C2","\u5916\u89C0","\u5916\u89B3","General","\u901A\u7528","\u4E00\u822C"]);function Tr(){let e=Array.from(document.querySelectorAll('[data-testid="agent-input-box"] .surface-composer-card')).filter(n=>!n.closest('[data-testid="subagent-tab-conversation"]')),t=e.find(n=>n.offsetWidth>0&&n.offsetHeight>0);if(t||e[0])return t||e[0];let a=Array.from(document.querySelectorAll('[data-testid="agent-input-box"]')).filter(n=>!n.closest('[data-testid="subagent-tab-conversation"]'));return a.find(n=>n.offsetWidth>0&&n.offsetHeight>0)||a[0]||null}function Lr(e){return e?e.closest('[data-testid="agent-input-box"]')||e:null}function Da(){return!!document.querySelector('[role="dialog"]')}function lo(){let e=null;for(let n of document.querySelectorAll('[role="dialog"] h2'))if(ul.has((n.textContent||"").trim())&&(e=n.closest("div.p-6")||n.parentElement?.parentElement,e))break;if(!e)return null;let t=Array.from(e.querySelectorAll("div.space-y-2")).filter(n=>!n.id.startsWith("ag-cs-")&&n.id!==ua&&!n.parentElement?.closest("div.space-y-2")),a=t[t.length-1];return{panel:e,mountParent:a?.parentElement||e}}async function po(){try{let e=null;return typeof window.agPulseHost?.getMetrics=="function"&&(e=await window.agPulseHost.getMetrics({force:!1}).catch(()=>null)),!e&&typeof window.__agPrismMetricsBridge?.getMetrics=="function"&&(e=await window.__agPrismMetricsBridge.getMetrics({force:!1}).catch(()=>null)),e}catch{return null}}var fl=/^(Allow|Allow Once|Always Allow|Approve|Accept|Accept all|Proceed|Run|Run command|Confirm|允许|仅此次允许|始终允许|同意|批准|继续执行|运行|执行|确定|确认)(\s.*)?$/i,so=/^(Always Allow|始终允许)(\s.*)?$/i,hl=/^(Reject|Deny|Decline|Cancel|Skip|拒绝|取消|跳过)(\s.*)?$/i,ml=/^Cancel\s*\(Ctrl/i,bl=/^(Proceed|Proceed with plan|Approve plan|Accept plan|批准方案|同意方案|确认执行|继续执行)$/i;function ea(e){return(e?.textContent||e?.getAttribute?.("aria-label")||e?.getAttribute?.("title")||"").replace(/\s+/g," ").trim()}function co(e){if(!e||e.disabled||e.getAttribute?.("aria-disabled")==="true"||e.closest("#ag-gemini-pet-dock")||e.closest('[role="dialog"]')||e.closest(".agy-aux-tab")||e.closest('[data-testid="background-task-row"]'))return!1;let t=e.getBoundingClientRect();return t.width>8&&t.height>8}function _r(){try{let e=Array.from(document.querySelectorAll('button, [role="button"]')).filter(co),t=e.filter(i=>fl.test(ea(i))),a=e.filter(i=>{let o=ea(i);return hl.test(o)&&!ml.test(o)}),n=new Map;for(let i of t){let o=i.parentElement,l=o?.parentElement,h=l&&l!==document.body&&l!==document.documentElement?l:null,p=(o?a.find(c=>o.contains(c)):null)||(h?a.find(c=>h.contains(c)):null);if(!p)continue;let g=n.get(p);(!g||so.test(ea(g.allowBtn))&&!so.test(ea(i)))&&n.set(p,{allowBtn:i,rejectBtn:p})}let r=Array.from(n.values());if(r.length===1)return{found:!0,unique:!0,allowBtn:r[0].allowBtn,rejectBtn:r[0].rejectBtn,allowLabel:ea(r[0].allowBtn).slice(0,24),rejectLabel:ea(r[0].rejectBtn).slice(0,24)};if(r.length>1)return{found:!0,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}catch{}return{found:!1,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}function Cr(){try{let t=Array.from(document.querySelectorAll('button, [role="button"]')).filter(co).filter(a=>bl.test(ea(a)));if(t.length===1)return{found:!0,unique:!0,proceedBtn:t[0],proceedLabel:ea(t[0]).slice(0,24)};if(t.length>1)return{found:!0,unique:!1,proceedBtn:null,proceedLabel:""}}catch{}return{found:!1,unique:!1,proceedBtn:null,proceedLabel:""}}function go(e,t="approval"){let a=_r(),n=null,r="not_found";if(a.found&&a.unique?n=e==="reject"?a.rejectBtn:a.allowBtn:a.found&&(r="not_unique"),!n&&t==="plan_review"&&e!=="reject"){let i=Cr();i.found&&i.unique?n=i.proceedBtn:i.found&&(r="not_unique")}if(!n)return{clicked:!1,reason:r};if(n.disabled||n.getAttribute?.("aria-disabled")==="true")return{clicked:!1,reason:"disabled"};try{try{n.focus?.({preventScroll:!0})}catch{}return n.click(),{clicked:!0,label:ea(n).slice(0,24)}}catch{return{clicked:!1,reason:"click_error"}}}function Pr(){let e=_r(),t=Cr(),a=0;try{let n=document.querySelectorAll('[data-testid*="approval" i], [aria-label*="Waiting" i], [aria-label*="Approval" i]');for(let r of n){let i=String(r.getAttribute("aria-label")||"");/^close\b/i.test(i)||!r.closest("#ag-gemini-pet-dock")&&r.offsetWidth>0&&r.offsetHeight>0&&(a+=1)}}catch{}return{hasFocus:typeof document.hasFocus=="function"?document.hasFocus():!0,title:document.title||"",visibleApproval:{found:e.found,unique:e.unique,allowLabel:e.allowLabel,rejectLabel:e.rejectLabel},visiblePlan:{found:t.found,unique:t.unique,proceedLabel:t.proceedLabel},sidebarPendingCount:a}}function uo(e="plan_review"){try{let t=e==="plan_review"?Cr():null,a=_r(),n=e==="plan_review"&&t?.proceedBtn||a?.allowBtn||null;if(n){try{n.scrollIntoView?.({behavior:"smooth",block:"center"})}catch{}try{let o=n.style.outline,l=n.style.boxShadow;n.style.outline="2px solid #8FA2FF",n.style.boxShadow="0 0 0 4px rgba(143, 162, 255, 0.28)",setTimeout(()=>{try{n.style.outline=o,n.style.boxShadow=l}catch{}},1600)}catch{}try{n.focus?.({preventScroll:!0})}catch{}return{focused:!0,mode:"button",label:ea(n).slice(0,24)}}let r=Tr(),i=Lr(r);if(i){try{i.scrollIntoView?.({behavior:"smooth",block:"end"})}catch{}let o=i.querySelector('textarea, [contenteditable="true"], input');if(o)try{o.focus?.({preventScroll:!0})}catch{}return{focused:!0,mode:"input",label:""}}}catch{}return{focused:!1,mode:"none",label:""}}function fo({onHop:e}){let t=document.createElement("div");return t.className="gp-props",t.title="\u50CF\u7D20\u5C0F\u4F19\u4F34 & \u5C0F\u4ED9\u4EBA\u638C\u76C6\u683D \xB7 \u70B9\u4E00\u70B9\u4E00\u8D77\u8E66\u54D2\u55B5",t.innerHTML='<svg class="gp-pix-buddy" viewBox="0 0 18 14" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="11" height="8" fill="#d97757" /><rect x="1" y="6" width="2" height="1" fill="#d97757" /><rect x="2" y="7" width="1" height="1" fill="#d97757" /><rect x="1" y="8" width="2" height="1" fill="#d97757" /><rect x="14" y="7" width="3" height="2" fill="#d97757" /><rect x="6" y="4" width="1" height="3" fill="#18181b" /><rect x="10" y="4" width="1" height="3" fill="#18181b" /><rect x="4" y="10" width="1" height="4" fill="#d97757" /><rect x="6" y="10" width="1" height="4" fill="#d97757" /><rect x="10" y="10" width="1" height="4" fill="#d97757" /><rect x="12" y="10" width="1" height="4" fill="#d97757" /></svg><div class="gp-pix-catwrap"><svg class="gp-pix-cat" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="1" width="1" height="2" fill="#9b7ede" /><rect x="3" y="2" width="1" height="1" fill="#9b7ede" /><rect x="11" y="1" width="1" height="2" fill="#9b7ede" /><rect x="10" y="2" width="1" height="1" fill="#9b7ede" /><rect x="2" y="3" width="10" height="8" fill="#9b7ede" /><rect x="4" y="5" width="1" height="3" fill="#18181b" /><rect x="9" y="5" width="1" height="3" fill="#18181b" /><rect x="12" y="9" width="2" height="1" fill="#8b5cf6" /><rect x="13" y="4" width="1" height="5" fill="#8b5cf6" /><rect x="3" y="11" width="1" height="4" fill="#9b7ede" /><rect x="5" y="11" width="1" height="4" fill="#9b7ede" /><rect x="8" y="11" width="1" height="4" fill="#9b7ede" /><rect x="10" y="11" width="1" height="4" fill="#9b7ede" /></svg><svg class="gp-pix-cactus" viewBox="0 0 10 12" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="2" height="6" fill="#4ade80" /><rect x="5" y="3" width="1" height="5" fill="#86efac" /><rect x="1" y="4" width="1" height="3" fill="#4ade80" /><rect x="2" y="6" width="1" height="1" fill="#4ade80" /><rect x="7" y="5" width="1" height="2" fill="#22c55e" /><rect x="6" y="6" width="1" height="1" fill="#22c55e" /><rect x="1" y="8" width="8" height="1" fill="#a16207" /><rect x="2" y="9" width="6" height="2" fill="#854d0e" /><rect x="3" y="11" width="4" height="1" fill="#713f12" /></svg></div>',t.addEventListener("click",a=>{a.stopPropagation(),t.classList.remove("gp-props-hop"),t.offsetWidth,t.classList.add("gp-props-hop"),setTimeout(()=>t.classList.remove("gp-props-hop"),520),typeof e=="function"&&e()}),t}var $n=Object.freeze({napeOrigin:"50% 8%",footOrigin:"50% 100%",stiffness:145,damping:9.5,velocityToAngleDeg:.036,maxTiltDeg:30,gravityStretchY:1.055,gravityPinchX:.968,holdSwayAmpDeg:3.6,holdSwayFreqHz:1.05,sleepEps:.02,landingDurationMs:360});function Dn(e,t,a){return Number.isFinite(e)?Math.max(t,Math.min(a,e)):t}function ho(e={}){let t={...$n,...e},a=0,n=0,r=0;return{reset(){a=0,n=0,r=0},getState(){return{angleDeg:a,angularVelDeg:n,stretchBlend:r}},step(i,{vxPxPerSec:o=0,holding:l=!0,timeSec:h=0}={}){let p=Dn(i,.001,.05),g=Dn(o*t.velocityToAngleDeg,-t.maxTiltDeg,t.maxTiltDeg),c=l?Math.sin(h*Math.PI*2*t.holdSwayFreqHz)*t.holdSwayAmpDeg:0,d=Dn(g+c,-t.maxTiltDeg,t.maxTiltDeg),y=t.stiffness*(d-a)-t.damping*n;n+=y*p,a+=n*p,a>t.maxTiltDeg?(a=t.maxTiltDeg,n>0&&(n*=-.25)):a<-t.maxTiltDeg&&(a=-t.maxTiltDeg,n<0&&(n*=-.25));let f=l?1:0,u=Math.min(1,p*12);r+=(f-r)*u;let b=Math.min(.018,Math.abs(a)/t.maxTiltDeg*.018),v=1+(t.gravityStretchY-1+b)*r,s=1-(1-t.gravityPinchX+b*.5)*r,m=!l&&Math.abs(a)<t.sleepEps&&Math.abs(n)<t.sleepEps&&r<.01;return m?(a=0,n=0,r=0,{angleDeg:0,angularVelDeg:0,scaleX:1,scaleY:1,settled:!0}):{angleDeg:a,angularVelDeg:n,scaleX:s,scaleY:v,settled:m}}}}function mo(e,t=120){let a=Dn((Number(e)||0)/Math.max(1,t),0,1),n=1-Math.pow(1-a,1.6);return{scale:Number((1-n*.58).toFixed(3)),opacity:Number((.9-n*.74).toFixed(3)),blurPx:Number((2+n*3.5).toFixed(2))}}var bo=["\u55B5\uFF01\uFF1F\u5E72\u561B\u7A81\u7136\u6233\u6211\u5440\uFF5E","\uFF08\u8033\u6735\u6296\u4E86\u6296\uFF09\u5728\u5F85\u547D\u5462\u55B5\u2726","\u8981\u6478\u5934\u8BF7\u53CC\u51FB\uFF0C\u8981\u6362\u5730\u65B9\u5C31\u62CE\u8D77\u6211\u62D6\u8D70\u55B5\uFF5E","\u266A \u5C3E\u5DF4\u501F\u4F60\u634F\u4E00\u79D2\uFF0C\u4E0D\u8BB8\u62FD\u592A\u7528\u529B\uFF01","\u4E3B\u4EBA\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8BB0\u5F97\u591A\u559D\u6C34\u55B5\u{1F4A7}"];function yo({dock:e,mainEl:t,mainImgEl:a,liveRigEl:n,shadowEl:r,rigEl:i,rigTailEl:o,rigLegLEl:l,rigLegREl:h,rigBodyEl:p,toastEl:g,toastTxtEl:c,fxEl:d,sprites:y,getState:f,isAlive:u,getCustomRight:b,setCustomRight:v,getCustomLift:s,setCustomLift:m,getManualPose:k,setManualPose:x,getFlipLeft:M,setFlipLeft:B,setWalkingDir:q,getCurrentAnchor:ae,setLastActivityAt:R,getLastMainFile:H,setLastMainFile:w,getQuotaInfo:j,render:O,setTempReaction:Y,triggerHeadpat:V,onLandBounce:Q,onSound:re,onInteraction:F,onAmbientPoke:K,onPokeEffect:N,onDragMotion:I,isAiActive:U}){let X=!1,W=!1,J=0,le=0,de=54,D=0,A=0,E=0,_=0,L=0,z=0,te=0,P=0,ne=0,ie=0,T=0,C=0,G=ho(),oe="",ge=440,me=0,xe=null,be=null,Re=0,He="";function Te(){let ye=f()?.settings?.skin;return ye&&ye!=="default"?ye:"default"}function ee(ye){return!1}function he(ye){let Pe=Te();if(Pe!=="default"){let ht="skins/"+Pe+"/";return y[ht+ye]||y[ht+"float.webp"]||y[ht+"idle.webp"]||y[ye]||y["idle.webp"]||""}return y[ye]||y["idle.webp"]||""}function we(ye){let Pe=Te();!ye&&Pe===He||(He=Pe,oe="",o.src=he("rig-tail.webp"),l.src=he("rig-leg-l.webp"),h.src=he("rig-leg-r.webp"),p.src=he("rig-body.webp"))}we(!0);function Me(ye){let Pe=Te();return Pe!=="default"?!!y["skins/"+Pe+"/"+ye]:!!y[ye]}function De(){return Me("grab-nape-squint.webp")?"grab-nape-squint.webp":"dangle-1.webp"}function qe(){return C>=9?{key:"redhot",file:"redhot.webp",toast:"\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",fx:"\u{1F4A2}",isGrab:!1}:C>=5?{key:"dizzy",file:"dizzy.webp",toast:"\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",fx:"\u{1F4AB}",isGrab:!1}:{key:"grab_nape",file:De(),toast:"\u545C\u54C7\u54C7\u522B\u62CE\u4EBA\u5BB6\u540E\u9888\u76AE\u561B >_<",fx:"\u{1F4A6}",isGrab:!0}}function Ze(ye){if(me=0,!u()||!X||!W)return;we(!1);let Pe=typeof ye=="number"?ye:performance.now(),ht=ie?Math.min(.05,Math.max(.001,(Pe-ie)/1e3)):1/60;ie=Pe;let at=G.step(ht,{vxPxPerSec:ne,holding:!0,timeSec:Pe/1e3});T=at.angleDeg;try{I?.({vx:ne,angleDeg:at.angleDeg})}catch{}ne*=.72,Math.abs(ne)<4&&(ne=0);let rt=qe(),it=Te(),lt=rt.file;e.style.transform="translate3d("+A.toFixed(1)+"px,"+E.toFixed(1)+"px,0)",t.style.transformOrigin=$n.napeOrigin,t.style.transform="rotate("+at.angleDeg.toFixed(2)+"deg) scale("+at.scaleX.toFixed(3)+","+at.scaleY.toFixed(3)+")";let pe=Math.max(8,_),Ge=mo(pe,160);r.style.display="",r.style.transform="translate3d(0,"+Math.min(92,pe).toFixed(1)+"px,0) rotate("+(-at.angleDeg).toFixed(2)+"deg) scale("+Ge.scale+")",r.style.opacity=String(Ge.opacity),i.style.display!=="none"&&(i.style.display="none"),a.style.display!==""&&(a.style.display=""),a.style.transform=M()?"scaleX(-1)":"";let vt=it+":"+rt.key;if(vt!==oe){oe=vt;let At=he(lt);At&&(w(it+":"+lt),a.src=At),O(!0),g.style.display="",g.setAttribute("data-mood",rt.key==="redhot"||rt.key==="dizzy"?"warn":"soft"),c.textContent=rt.toast,rt.fx?(d.style.display="",d.textContent=rt.fx):d.style.display="none"}X&&W&&(me=requestAnimationFrame(Ze))}function nt(){!me&&X&&W&&(me=requestAnimationFrame(Ze))}let yt=ye=>{if(ye.button===0){ye.preventDefault(),ye.stopPropagation(),xe&&(clearTimeout(xe),xe=null),e.style.transition="",e.style.transform="",X=!0,W=!1,J=ye.clientX,le=ye.clientY,A=0,E=0,_=0,z=ye.clientX,te=performance.now(),P=0,ne=0,ie=0,T=0,G.reset();try{I?.({vx:0,angleDeg:0})}catch{}C=0,de=b(),D=s(),ge=Math.max(20,(ae()?.clientWidth||520)-84),L=Date.now(),R(L),q(0)}},ut=ye=>{if(!X)return;if((ye.buttons&1)===0){ft(ye);return}let Pe=ye.clientX-J,ht=ye.clientY-le;if(!W&&Math.hypot(Pe,ht)>5){W=!0,be&&(clearTimeout(be),be=null),e.classList.add("gp-no-trans"),oe="",t.className="gp-main gp-dragged",t.style.transformOrigin=$n.napeOrigin,n&&(n.style.display="none"),a.style.display!==""&&(a.style.display=""),ie=performance.now();try{re?.("BOING")}catch{}try{F?.("drag")}catch{}}if(!W)return;let at=Math.max(4,Math.min(ge,de-Pe)),rt=Math.max(-16,Math.min(260,D-ht));A=de-at,E=-(rt-D),_=rt;let it=performance.now(),lt=Math.max(.008,(it-te)/1e3);te=it;let pe=ye.clientX-z;z=ye.clientX,Math.abs(pe)>7&&Math.abs(P)>7&&pe>0!=P>0?C=Math.min(14,C+2):Math.abs(pe)<2&&(C=Math.max(0,C-.15)),Math.abs(pe)>2&&(P=pe,B(pe<-3));let Ge=Math.max(-1800,Math.min(1800,pe/lt));ne=ne*.45+Ge*.55,nt()},ft=ye=>{if(!X)return;me&&(cancelAnimationFrame(me),me=0);let Pe=W||ye&&typeof ye.clientX=="number"&&Math.hypot(ye.clientX-J,ye.clientY-le)>=5,ht=Math.max(20,(ae()?.clientWidth||520)-84),at=Math.max(4,Math.min(ht,de-A)),rt=Math.max(-16,Math.min(260,D-E));X=!1,W=!1,oe="",T=0,ne=0,_=0,ie=0,G.reset();try{I?.({vx:0,angleDeg:0})}catch{}if(t.style.transform="",t.style.transformOrigin="",t.classList.remove("gp-dragged"),r.style.transform="",r.style.opacity="",r.style.display="",d.style.display="none",d.textContent="",!Pe){e.classList.remove("gp-no-trans"),be&&clearTimeout(be),be=setTimeout(()=>{if(be=null,typeof U=="function"&&U())return;let it=f();if(it?.chatOnline&&it?.settings?.ambientAiEnabled!==!1&&typeof K=="function"){Y("happy","\u55B5\u545C~\u7A81\u7136\u6233\u4EBA\u5BB6\u5E72\u561B\u5440 >///<",6500,"\u{1F4AD}");try{N?.("poke")}catch{}try{re?.("CHIME")}catch{}try{F?.("poke")}catch{}try{K("poke")}catch{}return}let lt=j(),pe=Re%5;if(Re++,pe===0)Y("drink","\u5428\u5428\u5428\uFF5E\u51B0\u5976\u8336\u5145\u80FD\u55B5\u{1F4A7}",3200,"\u{1F4A7}");else if(pe===1)Y("stretch","\u4F38\u2014\u2014\u4E2A\u2014\u2014\u5927\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726");else if(pe===2&&(lt||it?.main?.turnTokenReport)){let Ge=it?.main?.turnTokenReport?it.main.turnTokenReport+(lt?" | "+lt.summaryText:""):"\u{1F50B} "+lt.summaryText;Y(lt?.isLow?"tired":"happy",Ge,4e3,"\u{1F4CA}");try{N?.("poke")}catch{}}else if(pe===3){Y("puffed","\u54FC\uFF01\u522B\u8001\u6233\u4EBA\u5BB6\u8138\u988A\u561B\u8981\u9F13\u5305\u4E86\u55B5(\uFF61\u2022\u02C7\u2038\u02C7\u2022\uFF61)",2800,"\u{1F4A2}");try{N?.("poke")}catch{}}else{let Ge=bo[Math.floor(Math.random()*bo.length)];Y("surprised",Ge,2800,"\u2726");try{N?.("poke")}catch{}}try{re?.("CHIME")}catch{}try{F?.("poke")}catch{}},230);return}v(at),m(0),A=0,E=0;try{if(C>=8){try{re?.("ANGRY")}catch{}try{F?.("shake_redhot")}catch{}Y("redhot","\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u5FEB\u53CC\u51FB\u6478\u5934\u624D\u6D88\u6C14\u55B5\uFF01\uFF01",6e3,"\u{1F4A2}")}else if(C>=5){try{re?.("ANGRY")}catch{}try{F?.("shake_dizzy")}catch{}Y("dizzy","\u6655\u4E4E\u4E4E\u7684\u2026\u53CC\u51FB\u6478\u5934\u5E2E\u6211\u9192\u9192\u795E\u55B5 >_<",4800,"\u{1F4AB}")}else O(!0)}catch{}if(rt!==0){let it=Math.round(Math.min(440,Math.max(170,140+Math.abs(rt)*1.3)));e.classList.add("gp-no-trans"),e.style.transform="translate3d(0px,"+(-rt).toFixed(1)+"px,0)",e.offsetHeight,e.classList.remove("gp-no-trans"),e.style.transition="transform "+it+"ms cubic-bezier(0.32, 0, 0.84, 0.48)",e.style.transform="translate3d(0px,0px,0)",xe&&clearTimeout(xe),xe=setTimeout(()=>{xe=null,e.style.transition="",e.style.transform="",Q(420)},it)}else e.classList.remove("gp-no-trans"),e.style.transform="",Q(380)};t.addEventListener("mousedown",yt),t.addEventListener("contextmenu",ye=>{ye.preventDefault(),ye.stopPropagation();let Pe=k()==="loaf"?"":"loaf";x(Pe),m(0),R(Date.now());try{F?.(Pe==="loaf"?"loaf":"stand")}catch{}Y(Pe==="loaf"?"loaf":"happy",Pe==="loaf"?"\u8DB4\u5728\u8F93\u5165\u6846\u8FB9\u4E0A\u6B47\u4F1A\u513F\u55B5\uFF5E":"\u7AD9\u8D77\u6765\u4F38\u5C55\u4E00\u4E0B\u55B5\u2726",1800,"\u2726")}),t.addEventListener("dblclick",ye=>{ye.stopPropagation(),be&&(clearTimeout(be),be=null),!(X||W)&&V()});let sa=()=>{document.hidden&&X&&ft()};return window.addEventListener("mousemove",ut),window.addEventListener("mouseup",ft),window.addEventListener("pointercancel",ft),window.addEventListener("blur",ft),document.addEventListener("visibilitychange",sa),{getActiveSkin:Te,resolveSprite:he,syncRigSkin:we,isDragging:()=>X,isDragMoved:()=>W,getDragTiltDeg:()=>T,getShakeScore:()=>C,setShakeScore:ye=>{C=ye},cleanup(){try{me&&cancelAnimationFrame(me),me=0}catch{}try{be&&clearTimeout(be)}catch{}try{xe&&clearTimeout(xe)}catch{}try{window.removeEventListener("mousemove",ut)}catch{}try{window.removeEventListener("mouseup",ft)}catch{}try{window.removeEventListener("pointercancel",ft)}catch{}try{window.removeEventListener("blur",ft)}catch{}try{document.removeEventListener("visibilitychange",sa)}catch{}}}}var vo={default:{dark:{accent:"#8FA2FF",soft:"rgba(143, 162, 255, 0.18)",ring:"rgba(143, 162, 255, 0.45)",fg:"#0f172a"},light:{accent:"#4F46E5",soft:"rgba(79, 70, 229, 0.14)",ring:"rgba(79, 70, 229, 0.42)",fg:"#ffffff"}},sakura:{dark:{accent:"#FF9EBB",soft:"rgba(255, 158, 187, 0.20)",ring:"rgba(255, 158, 187, 0.48)",fg:"#1f1020"},light:{accent:"#C81E68",soft:"rgba(200, 30, 104, 0.14)",ring:"rgba(200, 30, 104, 0.42)",fg:"#ffffff"}},cyber:{dark:{accent:"#5EEAD4",soft:"rgba(94, 234, 212, 0.18)",ring:"rgba(94, 234, 212, 0.45)",fg:"#06201e"},light:{accent:"#0F766E",soft:"rgba(15, 118, 110, 0.14)",ring:"rgba(15, 118, 110, 0.42)",fg:"#ffffff"}},moonlight:{dark:{accent:"#E8C987",soft:"rgba(232, 201, 135, 0.20)",ring:"rgba(232, 201, 135, 0.48)",fg:"#1e1608"},light:{accent:"#B45309",soft:"rgba(180, 83, 9, 0.14)",ring:"rgba(180, 83, 9, 0.42)",fg:"#ffffff"}}};function Nn(e,t=!1){let a=vo[e]||vo.default;return t?a.light:a.dark}function jn(e,t,a=!1){if(!e)return Nn(t,a);let n=Nn(t,a);return e.style.setProperty("--pet-accent",n.accent),e.style.setProperty("--pet-accent-soft",n.soft),e.style.setProperty("--pet-accent-ring",n.ring),e.style.setProperty("--pet-accent-fg",n.fg),n}function je(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function yl(e){try{let t=[e,e?.parentElement,document.body,document.documentElement];for(let a of t){if(!a)continue;let n=getComputedStyle(a).backgroundColor,r=n&&n.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([0-9.]+))?\)/i);if(!r||(r[4]===void 0?1:Number(r[4]))<.2)continue;return .299*Number(r[1])+.587*Number(r[2])+.114*Number(r[3])>145}}catch{}return!1}function Ft(e,t,a){return'<button type="button" class="gps-toggle" role="switch" aria-checked="'+(t?"true":"false")+'" aria-label="'+je(a)+'" '+e+'="1"></button>'}function Ue(e){return e?'<span class="gps-help" title="'+je(e)+'" aria-label="'+je(e)+'">?</span>':""}function xo(e){if(!e)return"";let t=[];return typeof e.fivePct=="number"&&t.push("5h "+e.fivePct+"%"),typeof e.weekPct=="number"&&t.push("\u5468 "+e.weekPct+"%"),t.length?t.join(" \xB7 "):e.summaryText||""}var wo="gp_settings_collapsed_v1";function vl(){try{let e=globalThis.localStorage?.getItem?.(wo);if(e==="0"||e==="false")return!1}catch{}return!0}function xl(e){try{globalThis.localStorage?.setItem?.(wo,e?"1":"0")}catch{}}function ko({getState:e,sendCmd:t,getQuotaThreshold:a,getQuotaInfo:n,reEvaluateQuota:r,getManualPose:i,setManualPose:o,resetPetPosition:l,onPersonaPreview:h=null,render:p}){let g="",c="appearance",d=vl(),y=!1,f=!1,u=!1,b=!1,v="",s=null,m=new Map;function k(ae,R,H){let w=yl(R);return ae.setAttribute("data-gps-theme",w?"light":"dark"),jn(ae,H,w),w}function x(ae,R="global"){v=R;let H=ae.querySelector('[data-gps-saved="1"]');H&&H.classList.add("show"),s&&clearTimeout(s),s=setTimeout(()=>{v="";let w=document.getElementById(ua)?.querySelector('[data-gps-saved="1"]');w&&w.classList.remove("show")},1200)}function M(ae,R,H){ae&&ae.addEventListener("click",w=>{if(w.stopPropagation(),ae.dataset.armed==="1"){ae.dataset.armed="";let O=m.get(ae);O&&clearTimeout(O),m.delete(ae),ae.textContent=R,H();return}ae.dataset.armed="1",ae.textContent="\u518D\u70B9\u786E\u8BA4";let j=setTimeout(()=>{ae.dataset.armed="",ae.textContent=R,m.delete(ae)},2600);m.set(ae,j)})}function B(ae,R){let H=R?.closest?.('[role="dialog"]')||ae.closest?.('[role="dialog"]');if(H){let w=H.querySelector('button[aria-label*="Close" i], button[aria-label*="\u5173\u95ED"], button[title*="Close" i], button[title*="\u5173\u95ED"]');if(w&&!ae.contains(w)){w.click();return}try{H.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",code:"Escape",bubbles:!0,cancelable:!0}))}catch{}}}function q(){let ae=lo();if(!ae)return!1;let{panel:R,mountParent:H}=ae,w=document.getElementById(ua);if(w&&!R.contains(w)){try{w.remove()}catch{}w=null}w||(w=document.createElement("div"),w.id=ua,w.className="space-y-2",w.setAttribute("data-ag-no-i18n",""),w.setAttribute("data-ag-owned","1"),w.setAttribute("data-prism-ignore","1"),H.appendChild(w),g="");let j=e(),O=j?.settings||{},Y=O.skin||"default",V=O.headAccessory||"auto",Q=k(w,R,Y),re=document.activeElement;if(re&&w.contains(re)&&/^(INPUT|TEXTAREA|SELECT)$/i.test(re.tagName))return!0;let F=j?.energy||{},K=j?.memory||{},N=Array.isArray(K.facts)?K.facts:[],I=j?.affinity||{},U=O.chatProvider||{},X=Array.isArray(j?.tonePresets)&&j.tonePresets.length?j.tonePresets:[{id:"catgirl",label:"\u539F\u7248\u732B\u5A18"},{id:"roast_dev",label:"\u6BD2\u820C\u5F00\u53D1\u642D\u5B50"},{id:"gentle_senpai",label:"\u6E29\u67D4\u5B66\u59D0"},{id:"tsundere",label:"\u50B2\u5A07\u732B\u5A18"},{id:"genki",label:"\u5143\u6C14\u5C11\u5973"},{id:"concise",label:"\u7B80\u6D01\u52A9\u624B"}],W=O.tonePreset||"catgirl",J=O.customPrompt||"",le=O.bubbleActivity||"normal",de=O.soundEnabled!==!1,D=O.crossSessionAlert!==!1,A=O.bgPlanAlert||"approval_and_plan",E=O.alertSound!==!1,_=Number(O.approvalRemindSec??120),L=O.ambientAiEnabled!==!1,z=O.ambientCooldown||"normal",te=Number(O.ambientDailyCap??80),P=O.sceneAwareness!==!1,ne=O.subagentDialogue!==!1,ie=j?.ambientStats||{},T=Number(ie.todayCalls||0),C=U.protocol==="openai"?"openai":"gemini",G=a(),oe=O.tokenReport!==!1,ge=O.compactNotify!==!1,me=O.desktopAttach!==!1,xe=O.typingSync!==!1,be=Number(O.pomodoroMin??45),Re=O.pixelProps===!0,He=!!O.staticFocusMode,Te=n(),ee=O.displayMode||"both",he=O.praiseMode!==!1,we=O.quotaAlert!==!1,Me=Number(j?.totalPendingCount||0),De=Array.isArray(j?.availableSkins)&&j.availableSkins.length?j.availableSkins:[{id:"default",name:"\u661F\u5149\u539F\u7248"},{id:"sakura",name:"\u6A31\u82B1\u7C89\u604B"},{id:"cyber",name:"\u8D5B\u535A\u51B0\u84DD"},{id:"moonlight",name:"\u6708\u5149\u94F6\u767D"}],qe=JSON.stringify({tab:c,col:d,pf:y,mf:f,rf:u,df:b,dm:ee,pm:he,qa:we,tr:oe,cmp:ge,stf:He,lt:Q,at:me,ts:xe,pmo:be,sk:Y,ha:V,skins:De.map($=>$.id+":"+$.name),pp:Re,qth:G,qt:xo(Te),dr:!!O.desktopRunning,mp:i()||"",wm:F.workMinutes||0,tp:W,cp:J,ba:le,snd:de,pr:C,bu:U.baseUrl||"",md:U.model||"",ak:!!U.apiKeyConfigured,af:I.label||"",fc:N.map($=>$.id+":"+$.text),co:!!j?.chatOnline,cs:D,bp:A,as:E,rs:_,am:L,ac:z,ap:te,atd:T,sc:P,sd:ne,pc:Me});if(qe===g&&w.childElementCount>0)return!0;g=qe;let Ze=De.map($=>{let ve=Nn($.id,Q).accent;return'<button type="button" class="gps-skin-pill '+(Y===$.id?"active":"")+'" data-gps-skin="'+je($.id)+'" title="'+je($.description||$.name)+'"><span class="gps-skin-swatch" style="background:'+je(ve)+'"></span><span>'+je($.name||$.id)+"</span></button>"}).join(""),nt=X.map($=>'<button type="button" class="gps-pill-btn '+($.id===W?"active":"")+'" data-gps-tone-btn="'+je($.id)+'" title="'+je($.desc||$.label)+'">'+je($.label)+"</button>").join(""),yt=N.length?N.map($=>'<span class="gps-fact-chip">'+je($.text||$)+'<button type="button" class="gps-fact-del" data-gps-del-fact="'+je($.id||"")+'" title="\u5FD8\u6389\u8FD9\u6761\u8BB0\u5FC6">\xD7</button></span>').join(""):'<span class="gps-empty-note">\u6682\u65E0\u957F\u671F\u8BB0\u5FC6\uFF0C\u65E5\u5E38\u966A\u4F34\u4E2D\u4F1A\u81EA\u52A8\u8BB0\u5F55\u4E2A\u4EBA\u4E60\u60EF</span>',ut=ee==="both"?"\u53CC\u5F00":ee==="desktop"?"\u4EC5\u684C\u9762":"\u4EC5\u5185\u7F6E",ft=O.desktopRunning?"\u684C\u9762\u5728\u7EBF":ut,ye=De.find($=>$.id===Y)?.name||Y,Pe=xo(Te),ht=(I.label||"Lv.1")+" \xB7 \u4E13\u6CE8 "+(F.workMinutes||0)+"m"+(Pe?" \xB7 "+Pe:""),at=J.trim().length,rt=at?"\u5DF2\u586B "+at+" \u5B57":"\u70B9\u51FB\u8865\u5145\u79F0\u547C\u4E0E\u504F\u597D",it=T+"/"+(te===0?"\u221E":te),lt=U.model||"gemini-flash-lite-latest",pe=(C==="openai"?"OpenAI":"Gemini")+" \xB7 "+lt+(U.apiKeyConfigured?" \xB7 \u5DF2\u914DKey":""),Ge="\u5938\u5938 \xB7 Token \xB7 \u81EA\u52A8\u538B\u7F29 \xB7 "+(we?"\u4F4E\u989D\u5EA6<"+G+"%":"\u9884\u8B66\u5173"),vt=Er.map($=>'<button type="button" class="gps-btn '+(V===$.id?"active":"")+'" data-gps-head-acc="'+je($.id)+'" title="'+je($.title)+'">'+je($.label)+"</button>").join(""),At="";c==="appearance"?At='<div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u89D2\u8272\u6362\u88C5\u76AE\u80A4</span>'+Ue("\u5207\u6362\u76AE\u80A4\u5B9E\u65F6\u540C\u6B65\u4E3B\u9898\u70B9\u7F00\u8272\uFF0C\u652F\u6301\u70ED\u63D2\u62D4 skins \u76EE\u5F55")+'</div><div class="gps-skin-row">'+Ze+'</div></div><div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u5934\u9876\u5C0F\u914D\u9970</span>'+Ue("\u76AE\u80A4\u81EA\u9002\u5E94\u77E2\u91CF\u5934\u9970\uFF0C\u81EA\u52A8\u6A21\u5F0F\u5728\u6DF1\u591C\u6216\u6253\u76F9\u65F6\u6234\u4E0A\u661F\u6708\u5C0F\u7761\u5E3D")+'</div><div class="gps-tone-wrap">'+vt+'</div></div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u663E\u793A\u6A21\u5F0F</span>'+Ue("\u9009\u62E9\u8F93\u5165\u6846\u8FB9\u6CBF\u5185\u7F6E\u3001Windows \u684C\u9762\u60AC\u6D6E\u5BA0\u6216\u53CC\u5F00")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(ee==="in_app"?"active":"")+'" data-gps-mode="in_app">\u4EC5\u5185\u7F6E</button><button type="button" class="gps-btn '+(ee==="desktop"?"active":"")+'" data-gps-mode="desktop">\u4EC5\u684C\u9762</button><button type="button" class="gps-btn '+(ee==="both"?"active":"")+'" data-gps-mode="both">\u53CC\u5F00</button></div></div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u8F93\u5165\u6846\u59FF\u6001</span>'+Ue("\u652F\u6301\u6309\u4F4F\u62D6\u62FD\u3001\u53F3\u952E\u5207\u6362\u8DB4\u7740\u4E0E\u53CC\u51FB\u6478\u5934")+'</div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(i()===""?"active":"")+'" data-gps-pose="stand">\u7AD9\u7ACB</button><button type="button" class="gps-btn '+(i()==="loaf"?"active":"")+'" data-gps-pose="loaf">\u6258\u816E\u8DB4\u7740</button></div><button type="button" class="gps-ghost-btn" data-gps-reset="1" title="\u5C06\u8F93\u5165\u6846\u8FB9\u6CBF\u5C0F\u5BA0\u6062\u590D\u5230\u9ED8\u8BA4\u4F4D\u7F6E">\u5F52\u4F4D</button></div></div><div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u5FEB\u6377\u6302\u4EF6\u4E0E\u8054\u52A8</span>'+Ue("\u63A7\u5236\u684C\u9762\u78C1\u5438\u8D34\u5408\u3001\u6572\u7801\u8282\u594F\u8DDF\u968F\u4E0E\u50CF\u7D20\u5C0F\u6302\u4EF6")+'</div><div class="gps-grid-3"><div class="gps-cap-toggle" title="\u684C\u9762\u5BA0\u81EA\u52A8\u8D34\u5408\u6D3B\u8DC3\u7A97\u53E3\u4E0A\u6CBF"><span>\u684C\u9762\u78C1\u5438</span>'+Ft("data-gps-attach-toggle",me,"\u684C\u9762\u78C1\u5438")+'</div><div class="gps-cap-toggle" title="\u968F\u952E\u76D8\u8F93\u5165\u8282\u594F\u8F7B\u5FEB\u5F8B\u52A8"><span>\u6572\u7801\u540C\u6B65</span>'+Ft("data-gps-typing-toggle",xe,"\u6572\u7801\u540C\u6B65")+'</div><div class="gps-cap-toggle" title="\u5728\u8F93\u5165\u6846\u4E0A\u6CBF\u663E\u793A\u50CF\u7D20\u5C0F\u732B\u3001\u5C0F\u602A\u4E0E\u76C6\u683D"><span>\u50CF\u7D20\u6302\u4EF6</span>'+Ft("data-gps-props-toggle",Re,"\u50CF\u7D20\u5C0F\u4F19\u4F34\u6302\u4EF6")+"</div></div></div>":c==="ai"?At='<div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u4F34\u968F\u5F0F\u771F AI</span>'+Ue("\u70B9\u51FB\u684C\u5BA0\u3001\u62A5\u9519\u8FDE\u51FB\u6216\u957F\u4EFB\u52A1\u6536\u5DE5\u65F6\u4E3B\u52A8\u81EA\u7136\u642D\u8BDD\uFF0C\u9644\u4E00\u952E\u63A5\u832C\u80F6\u56CA")+"</div>"+Ft("data-gps-amb-toggle",L,"\u4F34\u968F\u5F0F\u771F AI")+'</div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u6C14\u6CE1\u6D3B\u8DC3\u5EA6</span>'+Ue("\u63A7\u5236\u65E5\u5E38\u96F6\u6D88\u8017\u672C\u5730\u5192\u6CE1\u95F2\u804A\u9891\u7387")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(le==="quiet"?"active":"")+'" data-gps-activity="quiet">\u5B89\u9759</button><button type="button" class="gps-btn '+(le==="normal"?"active":"")+'" data-gps-activity="normal">\u9002\u4E2D</button><button type="button" class="gps-btn '+(le==="lively"?"active":"")+'" data-gps-activity="lively">\u6D3B\u6CFC</button></div></div><div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u4EBA\u8BBE\u8BED\u6C14\u9884\u8BBE</span>'+Ue("\u5207\u6362\u5BF9\u8BDD\u4E0E\u4F34\u968F\u65C1\u767D\u7684\u53E3\u543B\u98CE\u683C")+'</div><div class="gps-tone-wrap">'+nt+'</div></div><div class="gps-row"><div class="gps-dual"><div class="gps-dual-cell"><div class="gps-label-row"><span class="gps-label">\u4E3B\u52A8\u51B7\u5374</span>'+Ue("\u4E3B\u52A8\u642D\u8BDD\u6700\u5C0F\u89E6\u53D1\u95F4\u9694")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(z==="quiet"?"active":"")+'" data-gps-ambcd="quiet">6m</button><button type="button" class="gps-btn '+(z==="normal"?"active":"")+'" data-gps-ambcd="normal">3m</button><button type="button" class="gps-btn '+(z==="lively"?"active":"")+'" data-gps-ambcd="lively">1.5m</button></div></div><div class="gps-dual-cell"><div class="gps-label-row"><span class="gps-label">\u6BCF\u65E5\u4E0A\u9650</span>'+Ue("\u6BCF\u65E5\u4E3B\u52A8 AI \u8C03\u7528\u4E0A\u9650\uFF0C0 \u4E3A\u4E0D\u9650\u6B21")+'</div><div class="gps-inline"><input type="number" class="gps-num" min="0" max="500" value="'+te+'" data-gps-ambcap-input="1" title="\u6BCF\u65E5\u4E3B\u52A8 AI \u8C03\u7528\u4E0A\u9650 (0=\u4E0D\u9650)" /><span class="gps-unit">\u6B21/\u5929</span></div></div></div></div><div class="gps-row"><details class="gps-fold" data-gps-prompt-fold="1"'+(y?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u81EA\u5B9A\u4E49\u4EBA\u8BBE\u8865\u5145</span>'+Ue("\u8FFD\u52A0\u79F0\u547C\u6216\u504F\u597D\uFF08\u6700\u591A 600 \u5B57\uFF0C\u81EA\u52A8\u53BB AI \u5BA2\u670D\u8154\uFF09")+'</span><span class="gps-fold-meta">'+je(rt)+'</span></summary><div class="gps-fold-body"><textarea class="gps-textarea" data-gps-prompt="1" placeholder="\u4F8B\u5982\uFF1A\u53EB\u6211\u963F\u54F2\uFF0C\u6211\u662F\u5168\u6808\u5DE5\u7A0B\u5E08\uFF0C\u559C\u6B22\u7B80\u77ED\u5410\u69FD\u98CE\u683C...">'+je(J)+'</textarea><div class="gps-inline" style="justify-content:flex-end"><button type="button" class="gps-ghost-btn is-primary" data-gps-save-prompt="1">\u4FDD\u5B58\u4EBA\u8BBE</button></div></div></details></div>':c==="remind"?At='<div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u8DE8\u5BF9\u8BDD\u5F85\u786E\u8BA4\u63D0\u9192</span>'+Ue("\u540E\u53F0\u7A97\u53E3\u6216\u6807\u7B7E\u9875\u5361\u5728 Allow/Reject \u65F6\u5728\u684C\u5BA0\u9876\u90E8\u5806\u53E0\u5361\u7247\u63D0\u793A")+"</div>"+Ft("data-gps-cross-toggle",D,"\u8DE8\u5BF9\u8BDD\u5F85\u786E\u8BA4\u63D0\u9192")+'</div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u63D0\u9192\u7B56\u7565</span>'+Ue("\u63A7\u5236\u5BA1\u6279\u4E4B\u5916\u662F\u5426\u540C\u65F6\u63D0\u9192\u65B9\u6848\u5F85\u62CD\u677F\u4E0E\u540E\u53F0\u8F6E\u6B21\u5B8C\u7ED3")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(A==="approval_only"?"active":"")+'" data-gps-bgplan="approval_only">\u4EC5\u5BA1\u6279</button><button type="button" class="gps-btn '+(A==="approval_and_plan"?"active":"")+'" data-gps-bgplan="approval_and_plan">\u5BA1\u6279+\u65B9\u6848</button><button type="button" class="gps-btn '+(A==="all"?"active":"")+'" data-gps-bgplan="all">\u5168\u5F00</button></div></div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u4E8C\u6B21\u8F7B\u50AC\u95F4\u9694</span>'+Ue("\u957F\u65F6\u95F4\u672A\u5BA1\u6279\u65F6\u518D\u6B21\u8F7B\u63D0\u793A\u7684\u95F4\u9694")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(_===0?"active":"")+'" data-gps-remind="0">\u4E0D\u91CD\u50AC</button><button type="button" class="gps-btn '+(_===60?"active":"")+'" data-gps-remind="60">60s</button><button type="button" class="gps-btn '+(_===120?"active":"")+'" data-gps-remind="120">120s</button><button type="button" class="gps-btn '+(_===300?"active":"")+'" data-gps-remind="300">300s</button></div></div><div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u58F0\u97F3\u4E0E\u9632\u6253\u6270</span>'+Ue("\u9759\u9ED8\u9632\u6253\u6270\u4E0E\u8F7B\u63D0\u793A\u97F3\u6548\u603B\u63A7")+'</div><div class="gps-grid-2x2"><div class="gps-cap-toggle" title="\u4E00\u952E\u6682\u505C\u968F\u673A\u5C0F\u52A8\u4F5C\u5192\u6CE1\u4E0E\u81EA\u4E3B\u6563\u6B65\u5DE1\u903B\uFF0C\u4EC5\u4FDD\u7559\u771F\u5B9E AI \u4E0E\u5BA1\u6279\u63D0\u9192"><span>\u4E13\u6CE8\u9759\u6001\u6A21\u5F0F</span>'+Ft("data-gps-static-toggle",He,"\u4E13\u6CE8\u9759\u6001\u6A21\u5F0F")+'</div><div class="gps-cap-toggle" title="\u5168\u5C4F\u6E38\u620F\u9ED1\u540D\u5355\u81EA\u52A8\u9690\u8EAB\u4F11\u7720\uFF1B\u9000\u51FA\u6E38\u620F/AFK \u56DE\u5F52\u81EA\u7136\u642D\u8BDD\uFF0C\u4E0D\u4F20 URL \u9690\u79C1"><span>\u5168\u5C4F\u6E38\u620F\u9759\u9ED8</span>'+Ft("data-gps-scene-toggle",P,"\u5168\u5C4F\u6E38\u620F\u9759\u9ED8")+'</div><div class="gps-cap-toggle" title="\u6478\u5934\u547C\u565C\u3001\u5F39\u6027\u843D\u70B9\u3001\u56DE\u590D\u5B8C\u6210\u7B49\u96F6\u7D20\u6750\u8F7B\u63D0\u793A\u97F3"><span>Web Audio \u8F7B\u97F3\u6548</span>'+Ft("data-gps-sound-toggle",de,"Web Audio \u8F7B\u97F3\u6548")+'</div><div class="gps-cap-toggle" title="\u540E\u53F0\u5BA1\u6279\u5361\u7247\u6D6E\u51FA\u6216\u4E8C\u6B21\u8F7B\u50AC\u65F6\u64AD\u653E\u8F7B\u63D0\u793A\u97F3"><span>\u5F85\u786E\u8BA4\u5361\u7247\u63D0\u9192\u97F3</span>'+Ft("data-gps-alertsound-toggle",E,"\u5F85\u786E\u8BA4\u5361\u7247\u63D0\u9192\u97F3")+'</div></div></div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u4E45\u5750\u559D\u6C34\u756A\u8304\u949F</span>'+Ue("\u8FDE\u7EED\u4E13\u6CE8\u8FBE\u8BBE\u5B9A\u65F6\u957F\u540E\u7AEF\u51FA\u5976\u8336\u63D0\u9192\u4F11\u606F")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(be===0?"active":"")+'" data-gps-pomo="0">\u5173\u95ED</button><button type="button" class="gps-btn '+(be===30?"active":"")+'" data-gps-pomo="30">30m</button><button type="button" class="gps-btn '+(be===45?"active":"")+'" data-gps-pomo="45">45m</button><button type="button" class="gps-btn '+(be===60?"active":"")+'" data-gps-pomo="60">60m</button></div></div>':At='<div class="gps-row"><details class="gps-fold" data-gps-model-fold="1"'+(f?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u6A21\u578B\u4E0E API Key \u914D\u7F6E</span>'+Ue("\u652F\u6301 Gemini \u5B98\u65B9\u6D41\u5F0F\u63A5\u53E3\uFF08\u81EA\u52A8\u8D70\u7CFB\u7EDF\u4EE3\u7406\uFF09\u6216 OpenAI / \u672C\u5730 Ollama")+'</span><span class="gps-fold-meta">'+je(pe)+'</span></summary><div class="gps-fold-body"><div class="gps-inline" style="justify-content:space-between"><span class="gps-label-row"><span class="gps-label">\u63A5\u53E3\u534F\u8BAE</span>'+Ue("\u5B98\u65B9 Gemini \u81EA\u52A8\u8D70\u4EE3\u7406\uFF1BOpenAI \u53EF\u63A5\u672C\u5730 Ollama")+'</span><div class="gps-seg"><button type="button" class="gps-btn '+(C==="gemini"?"active":"")+'" data-gps-proto="gemini">Gemini</button><button type="button" class="gps-btn '+(C==="openai"?"active":"")+'" data-gps-proto="openai">OpenAI / Ollama</button></div></div><div class="gps-inline"><input class="gps-input" style="flex:1;min-width:130px" data-gps-baseurl="1" placeholder="'+(C==="openai"?"Base URL (\u5982 http://127.0.0.1:11434/v1)":"\u5B98\u65B9\u9ED8\u8BA4\u7559\u7A7A")+'" value="'+je(U.baseUrl||"")+'" /><input class="gps-input" style="width:140px" data-gps-model="1" placeholder="Model \u540D\u79F0" value="'+je(U.model||"gemini-flash-lite-latest")+'" /></div><div class="gps-inline"><input class="gps-input" type="password" style="flex:1;min-width:140px" data-gps-apikey="1" placeholder="'+(U.apiKeyConfigured?"\u5DF2\u914D\u7F6E Key (\u7559\u7A7A\u4FDD\u7559)":"API Key / \u7559\u7A7A\u7528\u73AF\u5883\u53D8\u91CF")+'" value="" /><button type="button" class="gps-ghost-btn is-primary" data-gps-save-provider="1">\u5E94\u7528</button><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-key="1">\u6E05 Key</button></div></div></details></div><div class="gps-row"><details class="gps-fold" data-gps-report-fold="1"'+(u?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u72B6\u6001\u64AD\u62A5\u4E0E\u989D\u5EA6\u9884\u8B66</span>'+Ue("\u7BA1\u7406\u5B50\u4EE3\u7406\u5938\u5938\u53CC\u7C27\u3001Token \u6D88\u8017\u6C47\u62A5\u3001\u81EA\u52A8\u538B\u7F29\u64AD\u62A5\u4E0E\u4F4E\u989D\u5EA6\u9608\u503C")+'</span><span class="gps-fold-meta">'+je(Ge)+'</span></summary><div class="gps-fold-body"><div class="gps-subrow"><div class="gps-label-row"><span class="gps-label">\u5B50\u4EE3\u7406\u5938\u5938\u4E0E\u53CC\u7C27</span>'+Ue("\u5B50\u4EE3\u7406\u5B8C\u6210\u4EA4\u63A5\u65F6\u6478\u5934\u5938\u5956\u5E76\u5728\u5C0F\u5206\u8EAB\u5934\u9876\u6F14\u51FA\u77ED\u5BF9\u767D")+'</div><div class="gps-toggle-pair"><span class="gps-toggle-item"><span>\u5938\u5938</span>'+Ft("data-gps-praise-toggle",he,"\u5B50\u4EE3\u7406\u5938\u5938")+'</span><span class="gps-toggle-item"><span>\u53CC\u7C27</span>'+Ft("data-gps-subdlg-toggle",ne,"\u591A\u5206\u8EAB\u53CC\u7C27")+'</span></div></div><div class="gps-subrow"><div class="gps-label-row"><span class="gps-label">\u8FD0\u884C\u6C47\u62A5 Token</span>'+Ue("\u6BCF\u8F6E\u6267\u884C\u7ED3\u675F\u65F6\u5C55\u793A\u65B0\u8F93\u5165/\u8F93\u51FA/\u7F13\u5B58\u547D\u4E2D\u6D88\u8017\u7EDF\u8BA1")+"</div>"+Ft("data-gps-tok-toggle",oe,"\u6C47\u62A5 Token")+'</div><div class="gps-subrow"><div class="gps-label-row"><span class="gps-label">\u81EA\u52A8\u538B\u7F29\u684C\u5BA0\u64AD\u62A5</span>'+Ue("\u68C0\u6D4B\u5230\u4E0A\u4E0B\u6587\u81EA\u52A8\u538B\u7F29\u65F6\u5C55\u793A\u8F7B\u91CF\u63D0\u793A\u4E0E\u7626\u8EAB\u52A8\u4F5C")+"</div>"+Ft("data-gps-compact-toggle",ge,"\u81EA\u52A8\u538B\u7F29\u684C\u5BA0\u64AD\u62A5")+'</div><div class="gps-subrow"><div class="gps-label-row"><span class="gps-label">\u4F4E\u989D\u5EA6\u9884\u8B66</span>'+Ue("\u6A21\u578B 5h \u6216\u5468\u989D\u5EA6\u4F4E\u4E8E\u8BBE\u5B9A\u6BD4\u4F8B\u65F6\u53D1\u51FA\u63D0\u9192")+'</div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(we&&G===5?"active":"")+'" data-gps-qth="5">5%</button><button type="button" class="gps-btn '+(we&&G===10?"active":"")+'" data-gps-qth="10">10%</button><button type="button" class="gps-btn '+(we&&G===20?"active":"")+'" data-gps-qth="20">20%</button><button type="button" class="gps-btn '+(we&&G===30?"active":"")+'" data-gps-qth="30">30%</button></div><input type="number" class="gps-num" min="1" max="50" value="'+G+'" title="\u81EA\u5B9A\u4E49\u9608\u503C (1-50%)" data-gps-qinput="1" />'+Ft("data-gps-quota-toggle",we,"\u4F4E\u989D\u5EA6\u9884\u8B66")+'</div></div></div></details></div><div class="gps-row"><details class="gps-fold" data-gps-data-fold="1"'+(b?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u8BB0\u5FC6\u4E0E\u4F1A\u8BDD\u6570\u636E</span>'+Ue("\u5168\u90E8\u6570\u636E\u4EC5\u5B58\u4E8E\u672C\u673A\uFF1B\u70B9\u51FB\u6807\u7B7E\u53EF\u5355\u6761\u9057\u5FD8\uFF0C\u6E05\u7A7A\u6309\u94AE\u9700\u4E8C\u6B21\u786E\u8BA4")+'</span><span class="gps-fold-meta">'+N.length+'/30 \u6761\u8BB0\u5FC6</span></summary><div class="gps-fold-body"><div class="gps-inline" style="justify-content:space-between"><span class="gps-empty-note">\u70B9\u51FB\u6807\u7B7E\u53EF\u5355\u6761\u9057\u5FD8\uFF0C\u6E05\u7A7A\u9700\u4E8C\u6B21\u70B9\u51FB</span><div class="gps-inline"><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-mem="1">\u6E05\u7A7A\u8BB0\u5FC6</button><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-conv="1">\u6E05\u7A7A\u4F1A\u8BDD</button></div></div><div class="gps-facts">'+yt+"</div></div></details></div>";let Ea=d?"\u5C55\u5F00 Gemini \u5A18\u684C\u5BA0\u8BBE\u7F6E":"\u6536\u8D77 Gemini \u5A18\u684C\u5BA0\u8BBE\u7F6E";w.innerHTML='<div class="gps-shell'+(d?" is-collapsed":"")+'"><div class="gps-topbar" data-gps-topbar="1" aria-expanded="'+(d?"false":"true")+'"><div class="gps-top-left"><span class="gps-dot"></span><span class="gps-brand-title">Gemini \u5A18\u684C\u5BA0</span><span class="gps-status-pill is-accent">'+je(ft)+'</span><span class="gps-skin-tag">'+je(ye)+'</span><span class="gps-saved '+(v?"show":"")+'" data-gps-saved="1">\u5DF2\u4FDD\u5B58</span></div><div class="gps-top-right"><span class="gps-meta">'+je(ht)+'</span><button type="button" class="gps-chevron-btn" data-gps-collapse-toggle="1" title="'+Ea+'" aria-label="'+Ea+'" aria-expanded="'+(d?"false":"true")+'"><svg class="gps-chevron" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span class="gps-top-sep" aria-hidden="true"></span><button type="button" class="gps-close" data-gps-close="1" title="\u5173\u95ED\u8BBE\u7F6E" aria-label="\u5173\u95ED\u8BBE\u7F6E">\xD7</button></div></div><div class="gps-drawer"><div class="gps-drawer-inner"><div class="gps-tabs" role="tablist"><button type="button" role="tab" class="gps-tab '+(c==="appearance"?"active":"")+'" aria-selected="'+(c==="appearance"?"true":"false")+'" data-gps-tab="appearance"><span>\u5916\u89C2</span></button><button type="button" role="tab" class="gps-tab '+(c==="ai"?"active":"")+'" aria-selected="'+(c==="ai"?"true":"false")+'" data-gps-tab="ai"><span>\u4EBA\u8BBE</span><span class="gps-tab-badge">'+je(it)+'</span></button><button type="button" role="tab" class="gps-tab '+(c==="remind"?"active":"")+'" aria-selected="'+(c==="remind"?"true":"false")+'" data-gps-tab="remind"><span>\u63D0\u9192</span>'+(Me>0?'<span class="gps-tab-badge">'+Me+"</span>":"")+'</button><button type="button" role="tab" class="gps-tab '+(c==="advanced"?"active":"")+'" aria-selected="'+(c==="advanced"?"true":"false")+'" data-gps-tab="advanced"><span>\u9AD8\u7EA7</span><span class="gps-tab-badge">'+N.length+'/30</span></button></div><div class="gps-body" data-gps-tabpanel="'+je(c)+'">'+At+"</div></div></div></div>";let Rt=$=>{d=!!$,xl(d);let ve=document.getElementById(ua),Fe=ve?.querySelector?.(".gps-shell"),We=ve?.querySelector?.("[data-gps-collapse-toggle]"),Bt=ve?.querySelector?.("[data-gps-topbar]");if(Fe&&Fe.classList){Fe.classList.toggle("is-collapsed",d);let Tt=d?"\u5C55\u5F00 Gemini \u5A18\u684C\u5BA0\u8BBE\u7F6E":"\u6536\u8D77 Gemini \u5A18\u684C\u5BA0\u8BBE\u7F6E";We&&(We.setAttribute("aria-expanded",d?"false":"true"),We.setAttribute("title",Tt),We.setAttribute("aria-label",Tt)),Bt&&Bt.setAttribute("aria-expanded",d?"false":"true");try{let ha=JSON.parse(g||"{}");ha.col=d,g=JSON.stringify(ha)}catch{}return}q()},Ce=($,ve,Fe=!1)=>{j?.settings&&Object.assign(j.settings,ve),t({type:"settings",patch:ve}),x(w,$),q(),Fe&&p(!0)};w.querySelector("[data-gps-topbar]")?.addEventListener("click",$=>{$.target?.closest?.("[data-gps-close], [data-gps-collapse-toggle]")||($.stopPropagation(),Rt(!d))}),w.querySelector("[data-gps-collapse-toggle]")?.addEventListener("click",$=>{$.stopPropagation(),Rt(!d)}),w.querySelector("[data-gps-close]")?.addEventListener("click",$=>{$.stopPropagation(),B(w,R)}),w.querySelectorAll("[data-gps-tab]").forEach($=>{$.addEventListener("click",ve=>{ve.stopPropagation();let Fe=$.getAttribute("data-gps-tab")||"appearance";Fe!==c&&(c=Fe,q())})}),w.querySelectorAll("[data-gps-skin]").forEach($=>{$.addEventListener("click",ve=>{ve.stopPropagation();let Fe=$.getAttribute("data-gps-skin")||"default";k(w,R,Fe),Ce("appearance",{skin:Fe},!0)})}),w.querySelectorAll("[data-gps-head-acc]").forEach($=>{$.addEventListener("click",ve=>{ve.stopPropagation();let Fe=$.getAttribute("data-gps-head-acc")||"auto";Ce("appearance",{headAccessory:Fe},!0)})}),w.querySelectorAll("[data-gps-mode]").forEach($=>{$.addEventListener("click",ve=>{ve.stopPropagation();let Fe=$.getAttribute("data-gps-mode");Ce("appearance",{displayMode:Fe},!0)})}),w.querySelectorAll("[data-gps-pose]").forEach($=>{$.addEventListener("click",ve=>{ve.stopPropagation();let Fe=$.getAttribute("data-gps-pose");o(Fe==="loaf"?"loaf":""),x(w,"appearance"),q(),p(!0)})}),w.querySelector("[data-gps-reset]")?.addEventListener("click",$=>{$.stopPropagation(),l(),x(w,"appearance"),q(),p(!0)}),w.querySelector("[data-gps-props-toggle]")?.addEventListener("click",$=>{$.stopPropagation(),Ce("appearance",{pixelProps:!Re},!0)}),w.querySelector("[data-gps-attach-toggle]")?.addEventListener("click",$=>{$.stopPropagation(),Ce("appearance",{desktopAttach:!me})}),w.querySelector("[data-gps-typing-toggle]")?.addEventListener("click",$=>{$.stopPropagation(),Ce("appearance",{typingSync:!xe},!0)}),w.querySelector("[data-gps-amb-toggle]")?.addEventListener("click",$=>{$.stopPropagation(),Ce("ai",{ambientAiEnabled:!L})}),w.querySelectorAll("[data-gps-activity]").forEach($=>{$.addEventListener("click",ve=>{ve.stopPropagation(),Ce("ai",{bubbleActivity:$.getAttribute("data-gps-activity")||"normal"})})}),w.querySelectorAll("[data-gps-tone-btn]").forEach($=>{$.addEventListener("click",ve=>{ve.stopPropagation();let Fe=$.getAttribute("data-gps-tone-btn")||"catgirl";Ce("ai",{tonePreset:Fe}),typeof h=="function"&&h(Fe)})}),w.querySelectorAll("[data-gps-ambcd]").forEach($=>{$.addEventListener("click",ve=>{ve.stopPropagation(),Ce("ai",{ambientCooldown:$.getAttribute("data-gps-ambcd")||"normal"})})});let Ta=w.querySelector("[data-gps-ambcap-input]");Ta&&Ta.addEventListener("change",$=>{$.stopPropagation();let ve=Math.max(0,Math.min(500,Math.round(Number(Ta.value)||0)));Ce("ai",{ambientDailyCap:ve})});let Vt=w.querySelector("[data-gps-prompt-fold]");Vt&&Vt.addEventListener("toggle",()=>{y=Vt.open}),w.querySelector("[data-gps-save-prompt]")?.addEventListener("click",$=>{$.stopPropagation();let ve=w.querySelector("[data-gps-prompt]")?.value||"";Ce("ai",{customPrompt:ve.trim()})}),w.querySelector("[data-gps-cross-toggle]")?.addEventListener("click",$=>{$.stopPropagation(),Ce("remind",{crossSessionAlert:!D})}),w.querySelectorAll("[data-gps-bgplan]").forEach($=>{$.addEventListener("click",ve=>{ve.stopPropagation(),Ce("remind",{bgPlanAlert:$.getAttribute("data-gps-bgplan")||"approval_and_plan"})})}),w.querySelectorAll("[data-gps-remind]").forEach($=>{$.addEventListener("click",ve=>{ve.stopPropagation(),Ce("remind",{approvalRemindSec:Number($.getAttribute("data-gps-remind")||120)})})}),w.querySelector("[data-gps-static-toggle]")?.addEventListener("click",$=>{$.stopPropagation(),Ce("remind",{staticFocusMode:!He},!0)}),w.querySelector("[data-gps-scene-toggle]")?.addEventListener("click",$=>{$.stopPropagation(),Ce("remind",{sceneAwareness:!P})}),w.querySelector("[data-gps-sound-toggle]")?.addEventListener("click",$=>{$.stopPropagation(),Ce("remind",{soundEnabled:!de})}),w.querySelector("[data-gps-alertsound-toggle]")?.addEventListener("click",$=>{$.stopPropagation(),Ce("remind",{alertSound:!E})}),w.querySelectorAll("[data-gps-pomo]").forEach($=>{$.addEventListener("click",ve=>{ve.stopPropagation(),Ce("remind",{pomodoroMin:Number($.getAttribute("data-gps-pomo")||45)})})});let Yt=w.querySelector("[data-gps-model-fold]");Yt&&Yt.addEventListener("toggle",()=>{f=Yt.open}),w.querySelectorAll("[data-gps-proto]").forEach($=>{$.addEventListener("click",ve=>{ve.stopPropagation(),f=!0;let Fe=$.getAttribute("data-gps-proto")==="openai"?"openai":"gemini";j?.settings?.chatProvider&&(j.settings.chatProvider.protocol=Fe),t({type:"settings",patch:{chatProvider:{protocol:Fe}}}),x(w,"advanced"),q()})}),w.querySelector("[data-gps-save-provider]")?.addEventListener("click",$=>{$.stopPropagation(),f=!0;let ve=w.querySelector("[data-gps-baseurl]")?.value||"",Fe=w.querySelector("[data-gps-model]")?.value||"",We=w.querySelector("[data-gps-apikey]")?.value||"",Bt={protocol:C,baseUrl:ve,model:Fe};We.trim()&&(Bt.apiKey=We.trim()),t({type:"settings",patch:{chatProvider:Bt}});let Tt=w.querySelector("[data-gps-apikey]");Tt&&(Tt.value=""),x(w,"advanced")}),M(w.querySelector("[data-gps-clear-key]"),"\u6E05 Key",()=>{f=!0,t({type:"settings",patch:{chatProvider:{clearApiKey:!0}}}),x(w,"advanced")});let Ua=w.querySelector("[data-gps-report-fold]");Ua&&Ua.addEventListener("toggle",()=>{u=Ua.open}),w.querySelector("[data-gps-praise-toggle]")?.addEventListener("click",$=>{$.stopPropagation(),Ce("advanced",{praiseMode:!he})}),w.querySelector("[data-gps-subdlg-toggle]")?.addEventListener("click",$=>{$.stopPropagation(),Ce("advanced",{subagentDialogue:!ne})}),w.querySelector("[data-gps-tok-toggle]")?.addEventListener("click",$=>{$.stopPropagation(),Ce("advanced",{tokenReport:!oe},!0)}),w.querySelector("[data-gps-compact-toggle]")?.addEventListener("click",$=>{$.stopPropagation(),Ce("advanced",{compactNotify:!ge})});let Et=$=>{let ve=Math.max(1,Math.min(50,Math.round(Number($)||5)));Ce("advanced",{quotaAlert:!0,quotaThreshold:ve}),r()};w.querySelectorAll("[data-gps-qth]").forEach($=>{$.addEventListener("click",ve=>{ve.stopPropagation(),Et($.getAttribute("data-gps-qth"))})});let pt=w.querySelector("[data-gps-qinput]");pt&&pt.addEventListener("change",$=>{$.stopPropagation(),Et(pt.value)}),w.querySelector("[data-gps-quota-toggle]")?.addEventListener("click",$=>{$.stopPropagation(),Ce("advanced",{quotaAlert:!we})});let Ke=w.querySelector("[data-gps-data-fold]");return Ke&&Ke.addEventListener("toggle",()=>{b=Ke.open}),w.querySelectorAll("[data-gps-del-fact]").forEach($=>{$.addEventListener("click",ve=>{ve.stopPropagation();let Fe=$.getAttribute("data-gps-del-fact");Fe&&(t({type:"deleteFact",id:Fe}),x(w,"advanced"))})}),M(w.querySelector("[data-gps-clear-mem]"),"\u6E05\u7A7A\u8BB0\u5FC6",()=>{b=!0,t({type:"clearMemory"}),x(w,"advanced")}),M(w.querySelector("[data-gps-clear-conv]"),"\u6E05\u7A7A\u4F1A\u8BDD",()=>{b=!0,t({type:"clearConversations"}),x(w,"advanced")}),!0}return{ensureSettingsMounted:q}}var Nt=Object.freeze({DETACHED:"DETACHED",MOUNTING:"MOUNTING",MOUNTED:"MOUNTED",DEGRADED:"DEGRADED",RECOVERING:"RECOVERING"});function Mo({findAnchor:e,isConnected:t,mountToAnchor:a,debounceMs:n=120,baseBackoffMs:r=300,maxBackoffMs:i=8e3,degradeThreshold:o=5,nowMs:l=()=>Date.now(),onStateChange:h=()=>{}}={}){let p=Nt.DETACHED,g=0,c=0,d=0,y="init",f=!1,u=!1,b=null,v=null;function s(R,H){if(H&&(y=String(H)),p!==R){p=R;try{h(k())}catch{}}}function m(){b&&(clearTimeout(b),b=null),v&&(clearTimeout(v),v=null)}function k(){return{state:p,failCount:g,remountCount:c,nextRetryAt:d,lastReason:y}}function x(R){u||v||(v=setTimeout(()=>{v=null,u||M("backoff_retry")},Math.max(20,R)))}function M(R="probe"){if(u)return!1;let H=l();if(p===Nt.MOUNTED){if(typeof t=="function"?!!t():!0)return!0;s(Nt.RECOVERING,R||"detached_from_dom")}else if(p===Nt.DEGRADED){if(R!=="dom_mutation"&&R!=="manual")return!1;s(Nt.RECOVERING,R)}else if(p===Nt.DETACHED){if(d>H&&R==="probe")return!1;s(Nt.MOUNTING,R)}let w=typeof e=="function"?e():null;if(w&&typeof a=="function"&&a(w))return f&&p===Nt.RECOVERING&&(c+=1),f=!0,g=0,d=0,v&&(clearTimeout(v),v=null),s(Nt.MOUNTED,R||"mounted"),!0;if(g+=1,g>=o)return d=0,v&&(clearTimeout(v),v=null),s(Nt.DEGRADED,R||"anchor_missing_degraded"),!1;let j=Math.min(i,r*Math.pow(2,Math.max(0,g-1)));return d=H+j,s(Nt.DETACHED,R||"anchor_missing"),x(j),!1}function B(R="dom_mutation"){u||b||(b=setTimeout(()=>{b=null,u||M(R)},Math.max(10,n)))}function q(){u||(m(),g=0,d=0,f=!1,s(Nt.DETACHED,"reset"))}function ae(){u=!0,m()}return{probe:M,scheduleProbe:B,reset:q,destroy:ae,getSnapshot:k}}function So({autoHideMs:e=7e3,storageKey:t="gp_seen_celebrate_turn_id",storage:a=null,nowFn:n=()=>Date.now(),onChange:r=null}={}){let i=new Set;try{let x=a?.getItem?.(t);x&&i.add(String(x))}catch{}let o="",l="",h=e,p=0,g=!1,c=!1,d=!1,y=null;function f(){y&&(clearTimeout(y),y=null)}function u(x){if(x){i.add(x);try{a?.setItem?.(t,x)}catch{}}}function b(x){f();let M=Math.max(0,Number(x)||0);if(M===0){d=!0,p=0,typeof r=="function"&&r();return}p=n()+M,y=setTimeout(()=>{if(y=null,g){h=0;return}d=!0,h=0,p=0,typeof r=="function"&&r()},M)}function v(x={},M={}){let B=n(),q=x?.status||"",ae=String(x?.turnId||"").trim(),R=String(x?.reactionText||"").trim();if(q!=="celebrating"||!ae||!R)return o&&q!=="celebrating"&&(f(),o="",l="",c=!1,d=!1,h=e,p=0),{visible:!1,text:"",turnId:""};if(o===ae&&!c&&!d&&!g&&p>0&&B>=p&&(d=!0,h=0,p=0,f()),ae!==o){if(i.has(ae))return{visible:!1,text:"",turnId:ae,deduped:!0};u(ae),o=ae,l=R,c=!1,d=!1,h=e,typeof M.hovered=="boolean"&&(g=M.hovered),g?(f(),p=0):b(e)}else R!==l&&!c&&!d&&(l=R);let H=!!(o&&l&&!c&&!d);return{visible:H,text:H?l:"",turnId:o,dismissed:c,expired:d}}function s(x){let M=!!x;if(M===g||(g=M,!o||c||d))return;let B=n();g?(p>0&&(h=Math.max(250,p-B)),f(),p=0):b(Math.max(250,h))}function m(){return o?(c=!0,d=!0,h=0,p=0,f(),u(o),typeof r=="function"&&r(),!0):!1}function k(){f()}return{sync:v,setHover:s,dismiss:m,dispose:k,isActive:()=>!!(o&&l&&!c&&!d),getState:()=>({activeTurnId:o,activeText:l,hovered:g,dismissed:c,expired:d,remainingMs:h})}}var rn=450,qn=2600;function Ao(){return{firstSeenAt:new Map,armedUntil:new Map}}function Eo(e,t=Date.now(),a){if(!a||!a.firstSeenAt)return;let n=new Set;for(let r of e||[])!r||!r.id||(n.add(r.id),a.firstSeenAt.has(r.id)||a.firstSeenAt.set(r.id,t));for(let r of Array.from(a.firstSeenAt.keys()))n.has(r)||(a.firstSeenAt.delete(r),a.armedUntil?.delete(r))}function To({confId:e,decision:t,riskLevel:a="low",nowMs:n=Date.now(),state:r}={}){if(String(t||"").toLowerCase()==="reject")return{allowed:!0,reason:"ok"};if(!e||!r)return{allowed:!0,reason:"ok"};let o=r.firstSeenAt?.get(e);if(typeof o=="number"){let l=n-o;if(l>=0&&l<rn)return{allowed:!1,reason:"cooling",remainingMs:rn-l}}if(a==="high"){let l=r.armedUntil?.get(e)||0;return n>l?(r.armedUntil?.set(e,n+qn),{allowed:!1,reason:"needs_arm",remainingMs:qn}):(r.armedUntil?.delete(e),{allowed:!0,reason:"ok",ackHighRisk:!0})}return{allowed:!0,reason:"ok"}}function wl(e){return e==="plan_review"?'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="2.5" width="10" height="11" rx="1.5"/><path d="M5.5 6h5M5.5 8.8h5M5.5 11.4h3"/></svg>':e==="turn_done"?'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg>':'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5L14 13H2L8 2.5z"/><path d="M8 6.5v3M8 11.3h.01"/></svg>'}function Lo({surface:e="desktop",items:t=[],maxVisible:a=4,guardState:n=null,nowMs:r=Date.now()}={}){let i=Array.isArray(t)?t:[];if(!i.length)return"";let o=i.slice(0,Math.max(1,a)),l=Math.max(0,i.length-o.length),h=e==="desktop",p=o.map(c=>{let d=c.kind==="plan_review"?"plan":c.kind==="turn_done"?"done":"",y=wl(c.kind),f=c.kind==="plan_review"?`${y}\u7B49\u62CD\u677F`:c.kind==="turn_done"?`${y}\u5DF2\u5B8C\u6210`:`${y}\u5F85\u5BA1\u6279`,u=_e(c.id),b=c.riskLevel||"low",v=b==="high",s=n?.firstSeenAt?.get(c.id),m=typeof s=="number"&&r-s>=0&&r-s<rn,k=v&&(n?.armedUntil?.get(c.id)||0)>=r,x=(m?" is-cooling":"")+(k?" is-armed":""),M=k?"\u518D\u70B9\u786E\u8BA4":"\u5141\u8BB8",B=k?"\u518D\u70B9\u786E\u8BA4":"\u540C\u610F\u7EE7\u7EED",q="";if(h){c.kind==="approval"&&c.canQuickAction?q='<div class="conf-actions"><button class="conf-act allow'+x+'" data-conf-act="allow" data-conf-id="'+u+'">'+M+'</button><button class="conf-act reject" data-conf-act="reject" data-conf-id="'+u+'">\u62D2\u7EDD</button></div>':c.kind==="plan_review"&&(q='<div class="conf-actions">'+(c.canQuickAction?'<button class="conf-act allow'+x+'" data-conf-act="allow" data-conf-id="'+u+'">'+B+'</button><button class="conf-act" data-conf-focus="1" data-conf-id="'+u+'">\u53BB\u67E5\u770B</button>':'<button class="conf-act allow" data-conf-focus="1" data-conf-id="'+u+'">\u53BB\u62CD\u677F</button>')+'<button class="conf-act" data-conf-dis="'+u+'">\u5DF2\u5904\u7406</button></div>');let R=v?'<span class="conf-kind risk">\u9AD8\u5371</span>':"";return'<div class="conf-card'+(v?" conf-risk-high":"")+'" data-conf-id="'+u+'" data-risk="'+_e(b)+'" data-conf-wt="'+_e(c.windowTitle||"")+'" data-conf-pn="'+_e(c.projectName||"")+'"><div class="conf-head"><span class="conf-proj"><span class="conf-dot" style="background:'+_e(c.projectColor||"#a1a1aa")+'"></span>'+_e((c.projectName||"Antigravity")+" \xB7 "+(c.sessionTitle||""))+'</span><span class="conf-right">'+R+'<span class="conf-kind '+d+'">'+f+'</span><span class="conf-time">'+(c.elapsedSec||0)+'s</span><button class="conf-dismiss" title="\u5FFD\u7565" data-conf-dis="'+u+'">\xD7</button></span></div><div class="conf-sum">'+_e(c.summary||"")+"</div>"+q+"</div>"}c.kind==="approval"&&c.canQuickAction?q='<div class="gp-card-acts"><button type="button" class="gp-card-act allow'+x+'" data-gpc-act="allow" data-gpc-id="'+u+'">'+M+'</button><button type="button" class="gp-card-act reject" data-gpc-act="reject" data-gpc-id="'+u+'">\u62D2\u7EDD</button></div>':c.kind==="plan_review"&&(q=c.canQuickAction?'<div class="gp-card-acts"><button type="button" class="gp-card-act allow'+x+'" data-gpc-act="allow" data-gpc-id="'+u+'">'+B+'</button><button type="button" class="gp-card-act" data-gpc-focus="'+u+'">\u53BB\u67E5\u770B</button><button type="button" class="gp-card-act" data-gpc-del="'+u+'">\u5DF2\u5904\u7406</button></div>':'<div class="gp-card-acts"><button type="button" class="gp-card-act" data-gpc-focus="'+u+'">\u53BB\u62CD\u677F</button><button type="button" class="gp-card-act" data-gpc-del="'+u+'">\u5DF2\u5904\u7406</button></div>');let ae=v?'<span class="gp-card-kind risk">\u9AD8\u5371</span>':"";return'<div class="gp-card'+(v?" gp-risk-high":"")+'" data-gpc-card="'+u+'" data-risk="'+_e(b)+'"><div class="gp-card-head"><span class="gp-card-proj"><span class="gp-card-dot" style="background:'+_e(c.projectColor||"#a1a1aa")+'"></span>'+_e((c.projectName||"Antigravity")+" \xB7 "+(c.sessionTitle||""))+'</span><span class="gp-card-meta">'+ae+'<span class="gp-card-kind '+d+'">'+f+"</span><span>"+(c.elapsedSec||0)+'s</span><button type="button" class="gp-card-del" data-gpc-del="'+u+'" title="\u5FFD\u7565">\xD7</button></span></div><div class="gp-card-sum">'+_e(c.summary||"")+"</div>"+q+"</div>"}).join("");if(h){let c=l>0?'<div class="conf-overflow"><span>+'+l+' \u6761\u5F85\u786E\u8BA4</span><button class="conf-dismiss" id="btnDismissAllConf" title="\u5FFD\u7565\u5168\u90E8">\u5FFD\u7565\u5168\u90E8</button></div>':"";return'<div class="approval-stack" id="approvalStack">'+p+c+"</div>"}let g=l>0?'<div class="gp-stack-more"><span>+'+l+' \u6761\u5F85\u786E\u8BA4</span><button type="button" class="gp-card-del" data-gpc-clear="1" title="\u5FFD\u7565\u5168\u90E8">\u5FFD\u7565\u5168\u90E8</button></div>':"";return p+g}function Aa(e,t){let a=[0];for(let o=1;o<e.length;o++)a.push(a.at(-1)+Math.hypot(e[o][0]-e[o-1][0],e[o][1]-e[o-1][1]));let n=Math.max(0,Math.min(1,t))*a.at(-1),r=1;for(;r<e.length-1&&a[r]<n;)r++;let i=(n-a[r-1])/Math.max(1e-9,a[r]-a[r-1]);return e[r-1].map((o,l)=>o+(e[r][l]-o)*i)}var Xr=e=>e.slice(1).reduce((t,a,n)=>t+Math.hypot(a[0]-e[n][0],a[1]-e[n][1]),0);function kl(e,t){let a=0,n=Xr(e),r=[];for(let o=1;o<e.length;o++){let l=e[o-1],h=e[o],p=h[0]-l[0],g=h[1]-l[1],c=Math.hypot(p,g);for(let d=1;d<t.length;d++){let y=t[d-1],f=t[d],u=f[0]-y[0],b=f[1]-y[1],v=p*b-g*u;if(Math.abs(v)<1e-9)continue;let s=((y[0]-l[0])*b-(y[1]-l[1])*u)/v,m=((y[0]-l[0])*g-(y[1]-l[1])*p)/v;s>=-1e-8&&s<=1+1e-8&&m>=-1e-8&&m<=1+1e-8&&r.push((a+s*c)/n)}a+=c}let i=r.filter((o,l)=>r.findIndex(h=>Math.abs(o-h)<1e-7)===l);if(i.length!==1)throw new RangeError("Each tier must cross every column exactly once");return i[0]}function Xo(e){let t=!!(e.seams?.length||e.tiers?.length),a=e.seams?.length||(e.columns??8),n=e.seams?.length?e.seams:Array.from({length:a},(g,c)=>[Aa(e.waist,c/(a-1)),Aa(e.hem,c/(a-1))]);if(t&&n.some(g=>Xr(g)<1))throw new RangeError("Columns must have nonzero source length");let r=n.map(g=>[0,...e.tiers?.length?e.tiers.map(c=>kl(g,c)):[.5],1]);for(let g of r)if(g.some((c,d)=>d>0&&c-g[d-1]<.001))throw new RangeError("Tier intersections must be ordered from waist to hem, with nonzero links");let i=r[0].length-1,o=t?Math.max(2,Math.ceil(((e.rows??5)-1)/i)):0,l=t?i*o+1:e.rows??5,h=new Float64Array(l*a*2),p=[];for(let g=0;g<a;g++){p[g]=[];for(let c=0;c<l;c++){let d=t?Math.min(i-1,Math.floor(c/o)):0,y=t?(c-d*o)/o:c/(l-1),f=t?r[g][d]+(r[g][d+1]-r[g][d])*y:y;p[g].push(f),h.set(Aa(n[g],f),(c*a+g)*2)}}if(t)for(let g=0;g<l-1;g++)for(let c=0;c<a-1;c++){let d=(g*a+c)*2,y=d+2,f=d+a*2,u=f+2,b=(v,s,m)=>(h[s]-h[v])*(h[m+1]-h[v+1])-(h[s+1]-h[v+1])*(h[m]-h[v]);if(b(d,y,u)<=1e-6||b(d,u,f)<=1e-6)throw new RangeError("Columns must be ordered left to right without crossing")}return{custom:t,cols:a,rows:l,rest:h,seams:n,joints:r,fractions:p,lengths:n.map(Xr),top:n.map(g=>g[0])}}var Ie=(e,t,a)=>{(typeof e!="number"||!Number.isFinite(e))&&a.push(`${t}: expected a finite number`)},gt=(e,t,a)=>{Ie(e,t,a),typeof e=="number"&&e<=0&&a.push(`${t}: must be positive`)},oa=(e,t,a)=>{Ie(e,t,a),typeof e=="number"&&e<0&&a.push(`${t}: must be nonnegative`)},Ml=(e,t,a)=>{oa(e,t,a),typeof e=="number"&&(!Number.isInteger(e)||e>8)&&a.push(`${t}: expected an integer from 0 to 8`)},jt=(e,t,a)=>{gt(e,t,a),typeof e=="number"&&!Number.isInteger(e)&&a.push(`${t}: expected an integer`)},on=(e,t,a)=>{Ie(e,t,a),typeof e=="number"&&!Number.isInteger(e)&&a.push(`${t}: expected an integer`)},Yn=(e,t,a)=>{(typeof e!="string"||!e.trim())&&a.push(`${t}: expected a non-empty string`)},Ot=(e,t=0,a=1/0)=>(n,r,i)=>{if(!Array.isArray(n)){i.push(`${r}: expected an array`);return}(n.length<t||n.length>a)&&i.push(`${r}: expected ${t}..${a} items`),n.forEach((o,l)=>e(o,`${r}[${l}]`,i))},Xe=Ot(Ie,2,2),St=(e,t,a)=>{Xe(e,t,a),Array.isArray(e)&&e.length===2&&e[0]>=e[1]&&a.push(`${t}: start must be less than end`)},$e=(e,t=[])=>(a,n,r)=>{if(!a||typeof a!="object"||Array.isArray(a)){r.push(`${n}: expected an object`);return}let i=a;for(let[o,l]of Object.entries(e))i[o]===void 0&&t.includes(o)||l(i[o],`${n}.${o}`,r)},dn={cx:Ie,cy:Ie,rx:gt,ry:gt},ta=$e(dn),$a=Ot(Xe,3),na=Ot(Xe,2),Na=(e,t,a)=>{Ie(e,t,a),typeof e=="number"&&(e<0||e>1)&&a.push(`${t}: must be between 0 and 1`)},Sl=e=>$e({version:(t,a,n)=>{t!==1&&n.push(`${a}: only version 1 is supported`)},image:$e({width:jt,height:jt}),head:$e({...dn,shiftX:Ie,shiftY:Ie,pivotX:Ie,pivotY:Ie,maxRoll:Ie,weightBand:St,turnBand:St,weightOutline:$a,weightFeather:gt},["weightOutline","weightFeather"]),body:$e({pivotX:Ie,pivotY:Ie,maxRoll:Ie,breathBand:St,rollBand:St,chest:ta,shoulders:Ot(ta),hip:$e({shift:Ie,band:St})},["hip"]),face:$e({nose:ta,mouth:ta,eyeA:ta,eyeB:ta,earL:ta,earR:ta,brow:$e({...dn,band:St}),jaw:$e({...dn,band:St})}),buns:$e({bunL:ta,bunR:ta},["bunL","bunR"]),eyes:Ot($e({opening:$a,roi:$a,x0:Ie,x1:Ie,top:Ot(Ie,24,24),bot:Ot(Ie,24,24)},e?["x0","x1","top","bot"]:[]),2,2),mouth:$e({cx:Ie,cy:Ie,angle:Ie,halfLen:gt,bow:Ie,area:$e({...dn,angle:Ie})}),cheeks:Ot(Xe,2,2),strands:Ot($e({name:Yn,nodes:na,sigma:gt,k:gt,max:gt})),accessories:Ot($e({name:Yn,pivot:Xe,tip:Xe,split:Na,box:Ot(on,4,4),color:$e({redness:Na,minRed:Ie})})),hand:$e({outline:$a,jaw:na,jawRange:St,background:$a,elbow:Xe,wrist:Xe,knuckle:Xe,contact:Xe,forearmShare:Na,armBand:St,wristBand:St,handBand:St,fingerXBand:St,fingerYBand:St,pinBand:St}),cloth:Ot($e({name:Yn,outline:$a,waist:na,hem:na,columns:jt,rows:jt,stiffness:gt,damping:gt,max:gt,tierGain:gt,highModeDamping:gt,responseGain:gt,swing:gt,follow:Na,cohesion:Ml,wind:oa,behind:(t,a,n)=>{typeof t!="boolean"&&n.push(`${a}: expected a boolean`)},parent:Yn,scale:gt,seams:Ot(na,0,64),tiers:Ot(na,0,8)},["tierGain","highModeDamping","seams","tiers","responseGain","columns","rows","stiffness","damping","max","swing","follow","cohesion","wind","behind","parent","scale"])),legs:$e({spine:Na,bob:oa,twist:oa,pelvis:Xe,shift:oa,tilt:oa,bend:oa,band:St,split:na,left:$e({hip:Xe,knee:Xe,ankle:Xe}),right:$e({hip:Xe,knee:Xe,ankle:Xe})},["spine","bob","twist"]),arms:$e({swing:oa,bend:oa,inward:Na,left:$e({shoulder:Xe,elbow:Xe,wrist:Xe,split:na}),right:$e({shoulder:Xe,elbow:Xe,wrist:Xe,split:na})},["swing","bend","inward"]),mesh:$e({baseCell:jt,fine:$e({x0:on,x1:on,y0:on,y1:on,cell:jt}),handCell:jt,tasselCell:jt,eyeBallCell:jt,eyeCell:jt,spriteCell:jt,clothCell:jt},["clothCell"]),view:$e({padTop:Ie,padSide:Ie,gazeCenter:Xe,irisTravel:gt},["gazeCenter","irisTravel"])},["buns","strands","accessories","hand","cloth","legs","arms"]);function Go(e,t={}){let a=[];if(Sl(t.draft??!1)(e,"rig",a),a.length)return a;let n=e;n.eyes.forEach((i,o)=>{let l=["x0","x1","top","bot"];if(!(t.draft&&l.every(h=>i[h]===void 0))){if(l.some(h=>i[h]===void 0)){a.push(`rig.eyes[${o}]: supply all x0/x1/top/bot fields or omit all in a draft`);return}i.x0>=i.x1&&a.push(`rig.eyes[${o}].x1: must exceed x0`),i.top.some((h,p)=>h>i.bot[p])&&a.push(`rig.eyes[${o}].top: must not exceed bottom curve`)}}),(n.mesh.fine.x0>=n.mesh.fine.x1||n.mesh.fine.y0>=n.mesh.fine.y1)&&a.push("rig.mesh.fine: rectangle must have positive area"),(n.view.padTop<=-1||n.view.padTop>=1||n.view.padSide<=-.5)&&a.push("rig.view: margins must leave a positive viewport");for(let[i,o]of(n.strands??[]).entries())o.nodes.some((l,h)=>h>0&&l[0]===o.nodes[h-1][0]&&l[1]===o.nodes[h-1][1])&&a.push(`rig.strands[${i}].nodes: consecutive nodes must differ`);for(let[i,o]of(n.accessories??[]).entries())(o.box[0]<0||o.box[1]<0||o.box[2]>n.image.width||o.box[3]>n.image.height)&&a.push(`rig.accessories[${i}].box: rectangle must stay inside the image`),(o.split<=0||o.split>=1)&&a.push(`rig.accessories[${i}].split: must be strictly between 0 and 1`),o.pivot.every((l,h)=>l===o.tip[h])&&a.push(`rig.accessories[${i}].tip: must differ from pivot`),(o.box[0]>=o.box[2]||o.box[1]>=o.box[3])&&a.push(`rig.accessories[${i}].box: rectangle must have positive area`);let r=new Set;if(n.legs){(n.legs.twist??0)>15&&a.push("rig.legs.twist: must be between 0 and 15 degrees");let i=n.legs;for(let o of["left","right"]){let l=i[o];i.band[0]<l.hip[1]&&l.hip[1]<l.knee[1]&&l.knee[1]<l.ankle[1]||a.push(`rig.legs.${o}: require band start < hip y < knee y < ankle y`)}i.split.some((o,l)=>l>0&&o[1]<=i.split[l-1][1])&&a.push("rig.legs.split: y coordinates must increase")}if(n.arms){(n.arms.swing??4)>10&&a.push("rig.arms.swing: must be between 0 and 10 degrees"),(n.arms.bend??6)>12&&a.push("rig.arms.bend: must be between 0 and 12 degrees");for(let i of["left","right"]){let o=n.arms[i],l=`rig.arms.${i}`;o.shoulder[1]<o.elbow[1]&&o.elbow[1]<o.wrist[1]||a.push(`${l}: require shoulder y < elbow y < wrist y`);for(let[h,p]of Object.entries({shoulder:[o.shoulder],elbow:[o.elbow],wrist:[o.wrist],split:o.split}))p.some(([g,c])=>g<0||c<0||g>=n.image.width||c>=n.image.height)&&a.push(`${l}.${h}: points must stay inside the image`);if(o.split.some((h,p)=>p>0&&h[1]<=o.split[p-1][1]))a.push(`${l}.split: y coordinates must increase`);else{let h=p=>{let g=0;for(;g<o.split.length-2&&p>o.split[g+1][1];)g++;let c=o.split[g],d=o.split[g+1],y=Math.max(0,Math.min(1,(p-c[1])/(d[1]-c[1])));return c[0]+(d[0]-c[0])*y};[o.elbow,o.wrist].some(([p,g])=>i==="left"?h(g)<=p:h(g)>=p)&&a.push(`${l}.split: must lie on the body side of elbow and wrist`)}}}for(let[i,o]of(n.cloth??[]).entries()){if((!/^[A-Za-z0-9_-]+$/.test(o.name)||r.has(o.name))&&a.push(`rig.cloth[${i}].name: must be a unique layer-safe name`),o.parent!==void 0&&!r.has(o.parent)&&a.push(`rig.cloth[${i}].parent: must name an earlier cloth entry`),((o.columns??2)<2||(o.rows??2)<2)&&a.push(`rig.cloth[${i}]: columns and rows must be at least 2`),o.seams?.length===1&&a.push(`rig.cloth[${i}].seams: at least two columns required`),o.seams?.length||o.tiers?.length){o.seams?.some(l=>l.some((h,p)=>p>0&&h[1]<=l[p-1][1]))&&a.push(`rig.cloth[${i}].seams: y must increase from waist to hem`);try{Xo(o)}catch(l){a.push(`rig.cloth[${i}]: ${l instanceof Error?l.message:String(l)}`)}}r.add(o.name)}return a}function Jr(e){let t=Go(e);if(t.length)throw new Error(`Invalid rig:
${t.join(`
`)}`);return structuredClone(e)}var Al=(e,t,a)=>{let n=Math.min(1,Math.max(0,(a-e)/(t-e)));return n*n*(3-2*n)},El=16;function Wo(e){let t=e?.weightOutline;if(!Array.isArray(t)||t.length<3)return null;let a=Number.isFinite(e.weightFeather)&&e.weightFeather>0?e.weightFeather:El;function n(r,i){let o=!1,l=1/0;for(let h=0,p=t.length-1;h<t.length;p=h++){let[g,c]=t[p],[d,y]=t[h];c>i!=y>i&&r<g+(i-c)*(d-g)/(y-c)&&(o=!o);let f=d-g,u=y-c,b=Math.min(1,Math.max(0,((r-g)*f+(i-c)*u)/(f*f+u*u||1)));l=Math.min(l,Math.hypot(r-g-f*b,i-c-u*b))}return o?0:l}return(r,i)=>1-Al(0,a,n(r,i))}var ja=(e,t,a)=>Math.max(t,Math.min(a,e)),Xt=(e,t,a)=>{let n=ja((a-e)/(t-e),0,1);return n*n*(3-2*n)},Vn=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),Hn=(e,t,a)=>{let n=e[0]-t[0],r=e[1]-t[1],i=Math.cos(a),o=Math.sin(a);return[t[0]+n*i-r*o,t[1]+n*o+r*i]};function _o(e,t,a,n){let r=Vn(e,t),i=Vn(a,n),o=(t[0]-e[0])/r,l=(t[1]-e[1])/r,h=(n[0]-a[0])/i,p=(n[1]-a[1])/i,g=i/r,c=[h*g*o+p*l,h*g*l-p*o,p*g*o-h*l,p*g*l+h*o];return[...c,a[0]-c[0]*e[0]-c[1]*e[1],a[1]-c[2]*e[0]-c[3]*e[1]]}var Co=(e,t)=>[t[0]*e[0]+t[1]*e[1]+t[4],t[2]*e[0]+t[3]*e[1]+t[5]],Fr=Object.freeze({spine:.7,bob:2,twist:0});function Tl(e,t,a=null){if(!e)return null;let n=[e.left,e.right].map((O,Y)=>{let V=Vn(O.hip,O.knee),Q=Vn(O.knee,O.ankle),re=Math.min(V,Q)*.05,F=Math.hypot(V,re),K=Math.hypot(Q,re),N=O.ankle[0]-O.hip[0],I=O.ankle[1]-O.hip[1],U=N*(O.knee[1]-O.hip[1])-I*(O.knee[0]-O.hip[0]);return{...O,u:F,v:K,depth:re,lateral:U/Math.hypot(N,I),side:Math.sign(U)||(Y?1:-1)}}),r=Wo(a),i=(e.twist??0)>0,o=(e.twist??0)*Math.PI/180,l=Math.max(1,...n.map(O=>Math.abs(O.hip[0]-e.pelvis[0])*1.35)),h=Math.max(t.chest.rx,...t.shoulders.map(O=>Math.abs(O.cx-t.chest.cx)+O.rx)),p=[0,0],g=[0,0],c=0,d=(O,Y,V,Q)=>{let re=O-Y,F=Math.max(0,1-(re/V)**2);return re*(Math.cos(Q)-1)+V*.75*F*F*Math.sin(Q)},y=[0,0,0],f=[0,0,0],u=0,b=0,v=0,s=0,m;function k(O,Y){let V=ja(O.weightShift??0,-1,1),Q=Math.min(Math.max(Y,0),.05),re=g[0],F=i?o*ja(.4*V+(Q?.6*Math.tanh((V-v)/Q):0),-1,1):0;if(!Q)i&&(p.fill(F),g.fill(0),c=0),y.fill(V),f.fill(0),u=0,b=0;else{let K=(e.bob??Fr.bob)*Math.min(1,Math.abs(V-v)/Q/1.5),N=Math.ceil(Q*240),I=Q/N;for(let U=0;U<N;U++){for(let X=0;X<3;X++){let W=X?y[X-1]:V;f[X]+=(576*(W-y[X])-2*.9*24*f[X])*I,y[X]+=f[X]*I}if(i)for(let X=0;X<2;X++){let W=X?p[0]:F;g[X]+=(196*(W-p[X])-2*.95*14*g[X])*I,p[X]+=g[X]*I}b+=(576*(K-u)-2*.9*24*b)*I,u+=b*I}}i&&Q&&(c=(g[0]-re)/Q),v=V,s++}let x=Math.min(...n.map(O=>O.ankle[1])),M,B,q;function ae(O){let Y=ja(O.weightShift??0,-1,1),V=ja(O.bodyAngleX??0,-10,10);if(Y===M&&V===B&&s===m)return q;M=Y,B=V,m=s;let Q=-e.tilt*Y,re=e.shift*Y+V/10*(t.hip?.shift??e.shift),F=i?s?p[0]:o*.4*Y:0,K=i?-(1-(e.spine??Fr.spine))*(s?p[1]:F):0,N=D=>{let A=Hn(D,e.pelvis,Q);return i&&(A[0]+=d(D[0],e.pelvis[0],l,F)),A[0]+=re,A},I=n.map(D=>N(D.hip)),U=n.map((D,A)=>D.lateral+D.side*e.bend*Math.max(0,A?-Y:Y)**2),X=Y*Y+(V/10)**2,W=e.bend**2/Math.min(...n.map(D=>D.u+D.v))*X,J=D=>(D+Math.hypot(D,W))/2,le=u+e.bend**2/Math.min(...n.map(D=>D.u+D.v))*Y*Y;for(let D=0;D<n.length;D++){let A=n[D],E=I[D],_=E[0]-A.ankle[0],L=Math.sqrt(Math.max(0,A.u*A.u-U[D]**2))+Math.sqrt(Math.max(0,A.v*A.v-U[D]**2)),z=A.ankle[1]-Math.sqrt(Math.max(0,L*L-_*_))-E[1];le+=J(z-le)}let de=n.map((D,A)=>{let E=[I[A][0],I[A][1]+le],_=D.ankle;if(!Y&&!V&&!u&&!F)return{hip:D.hip,knee:D.knee,ankle:_,hip3:[...D.hip,0],knee3:[...D.knee,D.depth],ankle3:[..._,0],upper:[1,0,0,1,0,0],lower:[1,0,0,1,0,0]};let L=_[0]-E[0],z=_[1]-E[1],te=Math.hypot(L,z),P=(D.u*D.u-D.v*D.v+te*te)/(2*te),ne=Math.sqrt(Math.max(0,D.u*D.u-P*P)),ie=[E[0]+L/te*P-z/te*U[A],E[1]+z/te*P+L/te*U[A]],T=Math.sqrt(Math.max(0,ne*ne-U[A]**2));return{hip:E,knee:ie,ankle:_,hip3:[...E,0],knee3:[...ie,T],ankle3:[..._,0],upper:_o(D.hip,D.knee,E,ie),lower:_o(D.knee,D.ankle,ie,_)}});return q={ws:Y,bx:V,angle:Q,shift:re,drop:le,bones:de,...i&&{twist:{pelvis:F,shoulder:K,head:0,acceleration:c}},trunk:{spine:y[0],chest:y[1],head:y[2],bob:u}},q}function R(O){let Y=e.split,V=0;for(;V<Y.length-2&&O>Y[V+1][1];)V++;let Q=Y[V],re=Y[V+1],F=ja((O-Q[1])/(re[1]-Q[1]),0,1);return Q[0]+(re[0]-Q[0])*F}function H(O,Y){let V=Y>=e.split[0][1]?+(O>=R(Y)):Xt(R(Y)-4,R(Y)+4,O),Q=n.map(re=>({leg:Xt(e.band[0],re.hip[1],Y),shin:Xt(re.knee[1]-45,re.knee[1]+45,Y),pin:1-Xt(re.ankle[1]-55,re.ankle[1],Y)}));return r?{right:V,perBone:Q,headSide:r(O,Y)}:{right:V,perBone:Q}}function w(O,Y,V,Q,re){let F=ae(re);if(!F.ws&&!F.bx&&!F.trunk.chest&&!F.trunk.head&&!u&&!F.twist?.pelvis&&!F.twist?.shoulder)return;let K=[e.pelvis[0]+F.shift,e.pelvis[1]+F.drop],N=1-Xt(Math.min(t.chest.cy,e.pelvis[1]-1),e.pelvis[1],V),I=1-Xt(...e.band,V),U=e.spine??Fr.spine,X=e.tilt*(1-U)*F.trunk.chest,W=e.shift*(1.12*F.trunk.chest-F.ws)+Math.sin(X)*Math.max(0,e.pelvis[1]-t.chest.cy),J=E=>{let _=Hn(E,e.pelvis,F.angle);_[0]+=F.shift,_[1]+=F.drop;let L=Hn(_,K,(X-F.angle)*I);return L[0]+=W*N,L},le=J(O),de=Q.headSide??1;if(a){let E=(1-Xt(...a.weightBand,V))*de,_=J([a.pivotX,a.pivotY]),L=-e.tilt*(1-U)*F.trunk.head*E,z=Hn(le,_,L);le[0]=z[0]+e.shift*1.12*(F.trunk.head-F.trunk.chest)*E,le[1]=z[1]}if(i){let E=t.chest.cy+Math.max(40,(e.pelvis[1]-t.chest.cy)*.5),_=Xt(t.chest.cy,E,V),L=F.twist.shoulder+(F.twist.pelvis-F.twist.shoulder)*_,z=t.chest.cx+(e.pelvis[0]-t.chest.cx)*_,te=h+(l-h)*_,P=a?de===1?Xt(...a.weightBand,V):1-(1-Xt(...a.weightBand,V))*de:1;le[0]+=d(Y,z,te,L)*P}let D=0,A=0;n.forEach((E,_)=>{let L=F.bones[_],z=Q.perBone[_],te=Co(O,L.upper),P=Co(O,L.lower),ne=te[0]+(P[0]-te[0])*z.shin,ie=te[1]+(P[1]-te[1])*z.shin,T=_?Q.right:1-Q.right;D+=((le[0]-O[0])*(1-z.leg)+(ne-O[0])*z.leg)*z.pin*T,A+=((le[1]-O[1])*(1-z.leg)+(ie-O[1])*z.leg)*z.pin*T}),O[0]+=D,O[1]+=A}function j(O){return 1-Xt(x-55,x,O)}return{frame:ae,weights:H,apply:w,pin:j,step:k}}var Sa=(e,t,a)=>Math.max(t,Math.min(a,e)),sn=(e,t=0)=>Number.isFinite(e)?e:t,ln=(e,t,a)=>{let n=Sa((a-e)/Math.max(1e-6,t-e),0,1);return n*n*(3-2*n)},Or=(e,t,a)=>{let n=e[0]-t[0],r=e[1]-t[1],i=Math.cos(a),o=Math.sin(a);return[t[0]+n*i-r*o,t[1]+n*o+r*i]},gn=Object.freeze({swing:4,bend:6,inward:.4});function Ll(e,t,a=null){if(!e)return null;let n=Sa(sn(e.swing,gn.swing),0,10)*Math.PI/180,r=Sa(sn(e.bend,gn.bend),0,12)*Math.PI/180,i=Sa(sn(e.inward,gn.inward),0,1),o=[e.left,e.right];function l(c,d){let y=0;for(;y<c.length-2&&d>c[y+1][1];)y++;let f=c[y],u=c[y+1],b=Sa((d-f[1])/Math.max(1e-6,u[1]-f[1]),0,1);return f[0]+(u[0]-f[0])*b}function h(c,d){return o.map((y,f)=>{let u=Math.max(1,y.elbow[1]-y.shoulder[1]),b=Math.max(1,y.wrist[1]-y.elbow[1]),v=Math.max(1,Math.min(u,b,t.chest.ry)*.2),s=l(y.split,d),m=f?c-s:s-c,k=+(m>=0),x=ln(-v,v,m),M=ln(y.split[0][1]-v,y.split[0][1],d);return{arm:(x+(k-x)*M)*ln(y.shoulder[1],y.shoulder[1]+u*.55,d)*(1-ln(y.split.at(-1)[1],y.split.at(-1)[1]+v,d)),forearm:ln(y.elbow[1]-v,y.elbow[1]+v,d)}})}function p(c,d=y=>[...y]){return o.map((y,f)=>{let u=f?"R":"L",b=f?-1:1,v=Sa(sn(c[`armSwing${u}`]),-1,1);return{shoulder:d(y.shoulder),elbow:d(y.elbow),swing:b*n*v*(v<0?i:1),bend:-b*r*Sa(sn(c[`elbowBend${u}`]),0,1)}})}function g(c,d,y,f,u,b=p(u)){let v=[...c];b.forEach((s,m)=>{if(!f[m].arm||!s.swing&&!s.bend)return;let k=s.swing?Or(v,s.shoulder,s.swing):v,x=s.swing?Or(s.elbow,s.shoulder,s.swing):s.elbow,M=s.bend?Or(k,x,s.bend):k;c[0]+=(k[0]-v[0]+(M[0]-k[0])*f[m].forearm)*f[m].arm,c[1]+=(k[1]-v[1]+(M[1]-k[1])*f[m].forearm)*f[m].arm})}return{weights:h,frame:p,apply:g}}var Un=[{id:"angleX",label:"Face angle X",min:-30,max:30,def:0,group:"Head and body"},{id:"angleY",label:"Face angle Y",min:-30,max:30,def:0,group:"Head and body"},{id:"angleZ",label:"Face roll",min:-30,max:30,def:0,group:"Head and body"},{id:"bodyAngleX",label:"Body angle X",min:-10,max:10,def:0,group:"Head and body"},{id:"bodyAngleZ",label:"Body roll",min:-10,max:10,def:0,group:"Head and body"},{id:"breath",label:"Breath",min:0,max:1,def:0,group:"Head and body"},{id:"eyeLOpen",label:"Left eye open",min:0,max:1.25,def:1,group:"Eyes and brows"},{id:"eyeROpen",label:"Right eye open",min:0,max:1.25,def:1,group:"Eyes and brows"},{id:"eyeSmile",label:"Eye smile",min:0,max:1,def:0,group:"Eyes and brows"},{id:"gazeX",label:"Gaze X",min:-1,max:1,def:0,group:"Eyes and brows"},{id:"gazeY",label:"Gaze Y",min:-1,max:1,def:0,group:"Eyes and brows"},{id:"browY",label:"Brow Y",min:-1,max:1,def:0,group:"Eyes and brows"},{id:"browAngle",label:"Brow angle",min:-1,max:1,def:0,group:"Eyes and brows"},{id:"mouthOpen",label:"Mouth open",min:0,max:1,def:0,group:"Mouth and cheeks"},{id:"mouthForm",label:"Mouth form (i to o)",min:-1,max:1,def:0,group:"Mouth and cheeks"},{id:"blush",label:"Blush",min:0,max:1,def:0,group:"Mouth and cheeks"},{id:"armAngle",label:"Arm angle",min:-10,max:10,def:0,group:"Hand"},{id:"handAngle",label:"Wrist angle",min:-10,max:10,def:0,group:"Hand"},{id:"fingerTap",label:"Finger tap",min:0,max:1,def:0,group:"Hand"},{id:"weightShift",label:"Weight shift",min:-1,max:1,def:0,group:"Legs"},...["L","R"].flatMap(e=>[{id:`armSwing${e}`,label:`Arm swing ${e}`,min:-1,max:1,def:0,group:"Arms"},{id:`elbowBend${e}`,label:`Elbow bend ${e}`,min:0,max:1,def:0,group:"Arms"}])];function _l(e){let t={w:e.image.width,h:e.image.height},a=(A,E,_)=>_?Math.exp(-(((A-_.cx)/_.rx)**2+((E-_.cy)/_.ry)**2)):0,n=24,r=e.eyes;function i(A,E){let _=Math.min(1,Math.max(0,E))*(n-1),L=Math.min(Math.floor(_),n-2),z=_-L;return A[L]+(A[L+1]-A[L])*z}function o(A,E,_,L){E=Math.min(1,Math.max(0,E));let z=i(A.top,E),te=i(A.bot,E),P=1-_,ne=4*E*(1-E),ie=i(A.bot,.5)-i(A.top,.5),T=A.top[0]+(A.top[n-1]-A.top[0])*E-.3*ie*ne,C=Math.max(z,te+1+(T-te-1)*L);return[(C-z)*Math.max(P,-.07),P>0?(C-te)*P*L:0]}let l=[[-2,1],[-1,2],[0,3],[1,2],[2,1]],h=5;function p(A,E,_,L){let z=0,te=0;for(let[T,C]of l){let[G,oe]=o(A,(E+T*h-A.x0)/(A.x1-A.x0),_,L);z+=G*C/9,te+=oe*C/9}let P=Math.min(1,Math.max(0,(E-A.x0)/(A.x1-A.x0))),ne=i(A.top,P),ie=i(A.bot,P);return{top:ne,bot:ie,b:1-_,lid:ne+z,bc:ie+te}}function g(A,E,_,L,z,te){let P=p(A,_,z,te);return E==="lash"?P.lid-(P.top-L)*(1-.3*Math.min(1,Math.max(0,P.b))):E==="low"?L+(P.bc-P.bot):E==="crease"?L+(P.lid-P.top)*.22:L}function c(A,E,_){let L=Math.min(1,Math.max(0,1-E));return A==="low"?1-Math.min(1,L*_*1.2):A==="crease"?1-.45*L:1}let d=e.mouth,y=e.cheeks,f=e.head,u=e.body,b=Tl(e.legs,u,f),v=Ll(e.arms,u,e.legs),s=(A,E,_)=>{let L=Math.min(1,Math.max(0,(_-A)/(E-A)));return L*L*(3-2*L)},m=Wo(f)??(()=>1);function k(A,E){return(1-s(...f.weightBand,E))*m(A,E)}function x(A,E){return(1-s(...f.turnBand,E))*m(A,E)}let M=e.strands??[];function B(A,E,_){let L=1/0,z=0,te=_.length-1;for(let P=0;P<te;P++){let[ne,ie]=_[P],[T,C]=_[P+1],G=T-ne,oe=C-ie,ge=Math.min(1,Math.max(0,((A-ne)*G+(E-ie)*oe)/(G*G+oe*oe))),me=Math.hypot(A-ne-G*ge,E-ie-oe*ge);me<L&&(L=me,z=(P+ge)/te)}return[L,z]}function q(A,E,_){if(_<.02)return[];let L=[],z=0;M.forEach((P,ne)=>{let[ie,T]=B(A,E,P.nodes),C=Math.exp(-((ie/P.sigma)**2));C<.02||(L.push([ne,C,T]),z+=C)});let te=Math.max(1,z);return L.map(([P,ne,ie])=>[P,_*ne/te*s(.04,.55,ie),ie])}function ae(A,E,_=1){return{head:k(A,E),turn:x(A,E),strands:q(A,E,_),bunL:a(A,E,e.buns?.bunL),bunR:a(A,E,e.buns?.bunR),brow:a(A,E,e.face.brow)*(1-s(...e.face.brow.band,E)),jaw:a(A,E,e.face.jaw)*s(...e.face.jaw.band,E),nose:a(A,E,e.face.nose),mouth:a(A,E,e.face.mouth),eyeA:a(A,E,e.face.eyeA),eyeB:a(A,E,e.face.eyeB),earR:a(A,E,e.face.earR),earL:a(A,E,e.face.earL),chest:a(A,E,u.chest),breath:1-s(...u.breathBand,E),shoulder:u.shoulders.reduce((L,z)=>L+a(A,E,z),0),...b&&{legs:b.weights(A,E)},...v&&{arms:v.weights(A,E)}}}function R(A,E,_,L){let z=(A-f.cx)/f.rx,te=(E-f.cy)/f.ry,P=1-z*z-te*te;if(P<=0)return[0,0];let ne=s(0,.84,P);return[_*f.shiftX*ne,-L*f.shiftY*ne]}function H(A,E,_,L){let z=Math.cos(L),te=Math.sin(L),P=A[0]-E,ne=A[1]-_;A[0]=E+P*z-ne*te,A[1]=_+P*te+ne*z}function w(A,E,_,L=E){let z=R(A[0],A[1],_.angleX/30,_.angleY/30);A[0]+=z[0]*L,A[1]+=z[1]*L,!(E<=0)&&H(A,f.pivotX,f.pivotY,-_.angleZ/30*f.maxRoll*E)}function j(A,E,_,L=0,z=1,te=0,P){b&&b.apply(A,A[0],E,P??b.weights(A[0],E),_);let ne=A[0],ie=A[1],T=_.breath;A[1]-=T*(5*z+4*te),A[0]+=(A[0]-u.chest.cx)*.012*T*L;let C=u.hip;if(b||(A[0]+=_.bodyAngleX/10*(C?C.shift*(1-s(...C.band,E)):7+9*L)),H(A,u.pivotX,u.pivotY,-_.bodyAngleZ/10*u.maxRoll*(1-s(...u.rollBand,E))),b){let G=b.pin(E);A[0]=ne+(A[0]-ne)*G,A[1]=ie+(A[1]-ie)*G}}let O,Y;function V(A,E,_,L,z,te){let P=te;if(P[0]=A,P[1]=E,b&&!b.pin(E))return P;let ne=z.gain;for(let[C,G,oe]of _.strands){let ge=z.strands?.[C];if(!ge)continue;let me=oe*3,xe=Math.min(2,Math.floor(me)),be=me-xe;P[0]+=(ge[xe][0]+(ge[xe+1][0]-ge[xe][0])*be)*G*ne,P[1]+=(ge[xe][1]+(ge[xe+1][1]-ge[xe][1])*be)*G*ne}if(P[0]+=(z.bunL[0]*_.bunL+z.bunR[0]*_.bunR)*ne,P[1]+=(z.bunL[1]*_.bunL+z.bunR[1]*_.bunR)*ne,P[1]-=L.browY*7*_.brow,_.brow>.01){let C=L.browAngle*.12*_.brow;P[1]+=(A-e.face.brow.cx)*Math.sin(C)}P[1]+=L.mouthOpen*3.5*_.jaw;let ie=L.angleX/30,T=L.angleY/30;if(P[0]+=ie*(8*_.nose+5*_.mouth)+(A-e.face.eyeA.cx)*.12*ie*_.eyeA-(A-e.face.eyeB.cx)*.12*ie*_.eyeB-ie*9*_.earR+ie*4*_.earL-ie*10*(_.bunL+_.bunR),P[1]-=T*(6*_.nose+3*_.mouth),P[1]+=(E-e.face.eyeA.cy)*-.06*Math.abs(T)*_.eyeA+(E-e.face.eyeB.cy)*-.06*Math.abs(T)*_.eyeB,w(P,_.head,L,_.turn),j(P,E,L,_.chest,_.breath,_.shoulder,_.legs),v&&_.arms.some(C=>C.arm>0)){let C=[L.angleX,L.angleY,L.angleZ,L.bodyAngleX,L.bodyAngleZ,L.breath,L.armSwingL,L.armSwingR,L.elbowBendL,L.elbowBendR,b?.frame(L)];(!O||C.some((G,oe)=>G!==O[oe]))&&(O=C,Y=v.frame(L,G=>{let oe=[...G],ge=ae(...G,0);return w(oe,ge.head,L,ge.turn),j(oe,G[1],L,ge.chest,ge.breath,ge.shoulder,ge.legs),oe})),v.apply(P,A,E,_.arms,L,Y)}return P}let Q=e.hand,re=Q?.elbow??[0,0],F=Q?.wrist??[0,0],K=Q?.knuckle??[0,0],N=Q?.contact??[0,0],I=Q?.forearmShare??0;function U(A,E){return Q?{arm:1-s(...Q.armBand,E),wrist:1-s(...Q.wristBand,E),hand:1-s(...Q.handBand,E),finger:s(...Q.fingerXBand,A)*(1-s(...Q.fingerYBand,E)),pinBottom:s(...Q.pinBand,E)}:{arm:0,wrist:0,hand:0,finger:0,pinBottom:0}}let X=(A,E,_,L)=>{let z=A[0]-E[0],te=A[1]-E[1];return[E[0]+z*_-te*L,E[1]+z*L+te*_]},W=A=>Math.atan2(A[1],A[0]);function J(A){let E=[...N];w(E,k(...N),A,x(...N)),j(E,N[1],A,0,1,0);let _=[...re];j(_,re[1],A,0,0,0);let L=(W([E[0]-_[0],E[1]-_[1]])-W([N[0]-re[0],N[1]-re[1]]))*I,z=Math.cos(L),te=Math.sin(L),P=G=>{let oe=X(G,re,z,te);return[oe[0]+_[0]-re[0],oe[1]+_[1]-re[1]]},ne=P(F),ie=P(N),T=W([E[0]-ne[0],E[1]-ne[1]])-W([ie[0]-ne[0],ie[1]-ne[1]]),C=Math.min(1.03,Math.max(.97,Math.hypot(E[0]-ne[0],E[1]-ne[1])/Math.hypot(ie[0]-ne[0],ie[1]-ne[1])));return{tr:P,w:ne,b:T,k:C}}function le(A,E,_,L,z,te){let P=[A,E];P=X(P,K,Math.cos(L.fingerTap*.07*_.finger),Math.sin(L.fingerTap*.07*_.finger));let ne=-L.handAngle/10*.045*_.wrist,ie=-L.armAngle/10*.015*_.arm;P=X(P,F,Math.cos(ne),Math.sin(ne)),P=X(P,re,Math.cos(ie),Math.sin(ie)),P=z.tr(P);let T=z.b*_.hand,C=1+(z.k-1)*_.hand;return P=X(P,z.w,Math.cos(T)*C,Math.sin(T)*C),P[1]+=(E-P[1])*_.pinBottom,te[0]=P[0],te[1]=P[1],te}let de=e.accessories??[];function D(A,E,_,L){let z=ae(A.pivot[0],A.pivot[1]);return V(A.pivot[0],A.pivot[1],z,E,_,L)}return{legs:b,stepBody:(A,E)=>b?.step(A,E),IMG:t,EYES:r,MOUTH:d,CHEEKS:y,STRANDS:M,TASSELS:de,headWeight:k,turnWeight:x,baseWeights:ae,deformBase:V,applyHead:w,applyBody:j,handWeights:U,handFrame:J,deformHand:le,eyePartY:g,eyePartAlpha:c,tasselAnchor:D}}function Cl(e,t,a,n=!1){let r=n?Math.max(t,a)*2:1,i=new Float32Array(e.length),o=Math.SQRT2;for(let l=0;l<a;l++)for(let h=0;h<t;h++){let p=l*t+h;e[p]<=3||(i[p]=Math.min(h?i[p-1]+1:r,l?i[p-t]+1:r,h&&l?i[p-t-1]+o:r,l&&h+1<t?i[p-t+1]+o:r))}for(let l=a-1;l>=0;l--)for(let h=t-1;h>=0;h--){let p=l*t+h;!e[p]||e[p]<=3||(i[p]=Math.min(i[p],h+1<t?i[p+1]+1:r,l+1<a?i[p+t]+1:r,h&&l+1<a?i[p+t-1]+o:r,h+1<t&&l+1<a?i[p+t+1]+o:r))}return i}function Rr(e,t,a){return Math.exp(-(((e-a.cx)/a.rx)**2+((t-a.cy)/a.ry)**2))}function Pl(e,t,a){let n=((e-a.head.cx)/a.head.rx)**2+((t-a.head.cy)/a.head.ry)**2,r=a.head.rx*.8*Math.sqrt(Math.max(0,1-n))+a.body.chest.rx*.23*Rr(e,t,a.body.chest);r+=a.face.nose.rx*.2*Rr(e,t,a.face.nose);for(let[i,o]of a.cheeks)r+=a.head.rx*.012*Rr(e,t,{cx:i,cy:o,rx:a.head.rx*.3,ry:a.head.ry*.16});return r}function Zn(e,t,a,n){let r=new Float32Array(e.length),i=new Float32Array(e.length),o=(l,h,p,g,c,d)=>{for(let y=0;y<g;y++){let f=y*d,u=0,b=0;for(let v=0;v<Math.min(n,p-1)+1;v++)u+=l[f+v*c],b++;for(let v=0;v<p;v++){h[f+v*c]=u/b;let s=v+n+1,m=v-n;s<p&&(u+=l[f+s*c],b++),m>=0&&(u-=l[f+m*c],b--)}}};return o(e,r,t,a,1,t),o(r,i,a,t,t,1),i}function Fl(e,t,a,n){let r=Zn(e,a,n,1),i=Zn(e,a,n,6),o=new Float32Array(e.length);for(let p=0;p<o.length;p++)o[p]=t[p]>128?r[p]-i[p]:0;let l=new Float32Array(e.length*2),h=(p,g)=>o[Math.max(0,Math.min(n-1,g))*a+Math.max(0,Math.min(a-1,p))];for(let p=0;p<n;p++)for(let g=0;g<a;g++){let c=p*a+g;t[c]<=128||(l[2*c]=Math.max(-1,Math.min(1,-(h(g+1,p)-h(g-1,p))*4)),l[2*c+1]=Math.max(-1,Math.min(1,-(h(g,p+1)-h(g,p-1))*4)))}return l}function Ol(e,t,a,n,r,i=!0,o){let l=!!r&&n[0]===0&&n[1]===0&&n[2]===r.image.width&&n[3]===r.image.height,h=Cl(e,t,a,l),p=new Float32Array(e.length),g=n[2]/t,c=n[3]/a,d=Math.min(g,c),y=Math.min(n[2],n[3])*.08;for(let s=0;s<a;s++)for(let m=0;m<t;m++){let k=s*t+m;p[k]=(i?Math.sqrt(h[k]*d*y)*.55:0)+(r?Pl(n[0]+(m+.5)*g,n[1]+(s+.5)*c,r):0)}let f=Math.max(1,Math.round(Math.min(t,a)*.02));p.set(Zn(Zn(p,t,a,f),t,a,f));let u=o?Fl(o,e,t,a):null,b=new Uint8Array(t*a*4),v=(s,m)=>p[Math.max(0,Math.min(a-1,m))*t+Math.max(0,Math.min(t-1,s))];for(let s=0;s<a;s++)for(let m=0;m<t;m++){let k=-(v(m+2,s)-v(m-2,s))/(4*g),x=-(v(m,s+2)-v(m,s-2))/(4*c),M=Math.hypot(k,x,1),B=(s*t+m)*4,q=s*t+m;b[B]=Math.round((k/M*.5+.5)*255),b[B+1]=Math.round((x/M*.5+.5)*255),b[B+2]=Math.round(((u?.[2*q]??0)*.5+.5)*255),b[B+3]=Math.round(((u?.[2*q+1]??0)*.5+.5)*255)}return b}var Po=new WeakMap;function Rl(e,t,a,n){let r=JSON.stringify([t,a.head,a.body.chest,a.face.nose,a.cheeks,n]),i=Po.get(e);if(i?.key===r)return{...i,computed:!1,ms:0};let o=performance.now(),l=Math.min(1,512/Math.max(e.width,e.height)),h=Math.max(1,Math.round(e.width*l)),p=Math.max(1,Math.round(e.height*l)),g=document.createElement("canvas");g.width=h,g.height=p;let c=g.getContext("2d",{willReadFrequently:!0});c.drawImage(e,0,0,h,p);let d=c.getImageData(0,0,h,p).data,y=new Uint8Array(h*p),f=new Float32Array(h*p);for(let b=0;b<y.length;b++)y[b]=d[4*b+3],f[b]=(.2126*d[4*b]+.7152*d[4*b+1]+.0722*d[4*b+2])/255;let u={key:r,data:Ol(y,h,p,t,a,n,n?f:void 0),width:h,height:p};return Po.set(e,u),{...u,computed:!0,ms:performance.now()-o}}var Ha=Object.freeze({enabled:!1,x:.2,y:.2,z:.45,color:16777215,strength:.8,intensity:.8,ambient:.4,mode:"soft",shadow:!1,reach:1.2,ambientColor:15659256,softness:.45,specular:.12,rim:.3,detail:.4}),Fo={x:[0,1],y:[0,1],z:[.1,2],color:[0,16777215],strength:[0,1],intensity:[0,2],ambient:[0,1],reach:[.2,3],ambientColor:[0,16777215],softness:[0,1],specular:[0,1],rim:[0,1],detail:[0,1]},Bl=new Set(["color","ambientColor"]);function zl(e){if(!e||typeof e!="object"||Array.isArray(e))return null;let t=e;if(Object.keys(t).length!==Object.keys(Ha).length||Object.keys(t).some(n=>!(n in Ha))||![!0,!1].includes(t.enabled)||![!0,!1].includes(t.shadow)||!["soft","cel"].includes(t.mode))return null;let a={...Ha,enabled:t.enabled,shadow:t.shadow,mode:t.mode};for(let n of Object.keys(Fo)){let r=t[n],[i,o]=Fo[n];if(typeof r!="number"||!Number.isFinite(r)||Bl.has(n)&&!Number.isInteger(r))return null;a[n]=Math.max(i,Math.min(o,r))}return a}var Xn=-.1,Il=.9,Dl=1,$l=1.06;function Nl(e,t){return[(.5-e)*.12,(.5-t)*.12]}function jl(e,t,a,n){let r=e*Math.PI/180,i=t*Math.PI/180,o=-a/30*n,l=Math.cos(r),h=Math.sin(r),p=Math.cos(i),g=Math.sin(i),c=Math.cos(o),d=Math.sin(o);return[c*l,d*l,-h,c*h*g-d*p,d*h*g+c*p,l*g,c*h*p+d*g,d*h*p-c*g,l*p]}var Gr=class{constructor(t,a){this.gl=t,this.program=a(t,`#version 300 es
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
      }`),this.vao=t.createVertexArray(),this.targets=[]}target(t,a){let n=this.gl,r=n.createTexture(),i=n.createFramebuffer();if(n.bindTexture(n.TEXTURE_2D,r),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,t,a,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.bindFramebuffer(n.FRAMEBUFFER,i),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)throw new Error("Shadow framebuffer unavailable");return{texture:r,framebuffer:i}}begin(t,a){let n=this.gl;(this.width!==t||this.height!==a)&&(this.clearTargets(),this.width=t,this.height=a,this.targets=[this.target(t,a),this.target(Math.ceil(t/2),Math.ceil(a/2))]),n.bindFramebuffer(n.FRAMEBUFFER,this.targets[0].framebuffer),n.viewport(0,0,t,a),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)}composite(t){let a=this.gl,{prog:n,u:r}=this.program,i=this.width,o=this.height;a.useProgram(n),a.bindVertexArray(this.vao),a.activeTexture(a.TEXTURE0),a.uniform1i(r.uTex,0),a.disable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,this.targets[1].framebuffer),a.viewport(0,0,Math.ceil(i/2),Math.ceil(o/2)),a.bindTexture(a.TEXTURE_2D,this.targets[0].texture),a.uniform1i(r.uPass,0),a.uniform2f(r.uShift,0,0),a.uniform2f(r.uStep,3/i,0),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,i,o),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.enable(a.BLEND),a.bindTexture(a.TEXTURE_2D,this.targets[1].texture);let l=Nl(t.x,t.y);a.uniform1i(r.uPass,1),a.uniform2f(r.uShift,l[0],-l[1]),a.uniform2f(r.uStep,0,3/o),a.drawArrays(a.TRIANGLES,0,3),a.bindTexture(a.TEXTURE_2D,this.targets[0].texture),a.uniform1i(r.uPass,2),a.drawArrays(a.TRIANGLES,0,3),a.bindVertexArray(null)}clearTargets(){for(let t of this.targets)this.gl.deleteTexture(t.texture),this.gl.deleteFramebuffer(t.framebuffer);this.targets=[]}destroy(){this.clearTargets(),this.gl.deleteProgram(this.program.prog),this.gl.deleteVertexArray(this.vao)}};function ql(e,t){let{IMG:a,EYES:n,MOUTH:r,CHEEKS:i}=e,o=`#version 300 es
  in vec2 aPos; in vec2 aUv;
  uniform vec2 uScale; uniform vec2 uOffset;
  out vec2 vUv;
  void main() { vUv = aUv; gl_Position = vec4(aPos * uScale + uOffset, 0.0, 1.0); }`,l=`#version 300 es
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
  }`,h=o.replace("out vec2 vUv;","in float aHeadWeight; out float vHeadWeight; out vec2 vScreen; out vec2 vUv;").replace("vUv = aUv;","vHeadWeight = aHeadWeight; vScreen = vec2((aPos.x * uScale.x + uOffset.x + 1.0) * 0.5, (1.0 - aPos.y * uScale.y - uOffset.y) * 0.5); vUv = aUv;"),p=l.replace("uniform sampler2D uTex;",`uniform sampler2D uTex;
    uniform sampler2D uNormal; in float vHeadWeight; in vec2 vScreen;
    uniform mat3 uHeadRotation; uniform vec3 uLight; uniform vec3 uLightColor; uniform vec3 uAmbientColor;
    uniform vec4 uLighting; uniform vec4 uSurface; uniform float uAspect; uniform int uCel;`).replace("outColor = c * uAlpha;",`
      // RG hold the smooth surface normal, BA the painting's relief (see lighting/normals.ts).
      vec4 encoded = texture(uNormal, materialUv);
      vec2 base = encoded.rg * 2.0 - 1.0;
      vec3 n = vec3(base, sqrt(max(0.0, 1.0 - dot(base, base))));
      n = normalize(n + vec3((encoded.ba * 2.0 - 1.0) * uSurface.w * ${Il.toFixed(3)}, 0.0));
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
      vec3 irradiance = min(uAmbientColor * uLighting.z + radiance * diffuse, vec3(${$l.toFixed(3)}));
      // Painted shadows are deeper versions of the base colour, not grey: multiply by the colour
      // itself as the surface turns away from the light.
      vec3 albedo = c.rgb / max(c.a, 1e-4);
      float dark = 1.0 - clamp(dot(irradiance, vec3(0.3333)), 0.0, 1.0);
      vec3 shaded = c.rgb * mix(vec3(1.0), albedo, dark * ${Dl.toFixed(3)}) * irradiance;
      float specular = pow(max(dot(n, normalize(light + vec3(0.0, 0.0, 1.0))), 0.0), 60.0) * uSurface.y;
      if (uCel == 1) specular = smoothstep(0.3, 0.35, specular) * uSurface.y;
      vec2 side = length(n.xy) > 0.001 ? normalize(n.xy) : vec2(0.0);
      float rim = pow(1.0 - max(n.z, 0.0), 4.0) * smoothstep(-0.2, 0.7, dot(side, normalize(toLight + vec2(1e-4)))) * uSurface.z;
      shaded += radiance * (specular * max(0.0, ndl) + rim) * c.a;
      // Strength blends between the original painting and the relit result; alpha is unchanged.
      c.rgb = clamp(mix(c.rgb, shaded, uLighting.x), vec3(0.0), vec3(c.a));
      outColor = c * uAlpha;`),g=`#version 300 es
  in vec2 aPos; uniform vec2 uScale; uniform vec2 uOffset;
  void main() { gl_Position = vec4(aPos * uScale + uOffset, 0.0, 1.0); gl_PointSize = 7.0; }`,c=`#version 300 es
  precision mediump float; uniform vec4 uColor; out vec4 o; void main() { o = uColor; }`;function d(b,v,s){let m=b.createProgram();for(let[M,B]of[[b.VERTEX_SHADER,v],[b.FRAGMENT_SHADER,s]]){let q=b.createShader(M);if(b.shaderSource(q,B),b.compileShader(q),!b.getShaderParameter(q,b.COMPILE_STATUS))throw new Error(b.getShaderInfoLog(q));b.attachShader(m,q),b.deleteShader(q)}if(b.bindAttribLocation(m,0,"aPos"),b.bindAttribLocation(m,1,"aUv"),b.bindAttribLocation(m,2,"aHeadWeight"),b.linkProgram(m),!b.getProgramParameter(m,b.LINK_STATUS))throw new Error(b.getProgramInfoLog(m));let k={},x=b.getProgramParameter(m,b.ACTIVE_UNIFORMS);for(let M=0;M<x;M++){let B=b.getActiveUniform(m,M).name.replace("[0]","");k[B]=b.getUniformLocation(m,B)}return{prog:m,u:k}}function y(b,v,s,m){let k=[b],x=b;for(;x<b+v-.5;){let M=m&&x>=m.from&&x<m.to?m.cell:s;x=Math.min(b+v,x+M),k.push(x)}return k}function f(b,v,s,m,k=null){let[x,M,B,q]=b,ae=y(x,B,v,k&&{from:k.x0,to:k.x1,cell:k.cell}),R=y(M,q,v,k&&{from:k.y0,to:k.y1,cell:k.cell}),H=ae.length-1,w=R.length-1,j=(H+1)*(w+1),O=new Float32Array(j*2),Y=new Float32Array(j*2);for(let K=0;K<=w;K++)for(let N=0;N<=H;N++){let I=K*(H+1)+N;O[I*2]=ae[N],O[I*2+1]=R[K],Y[I*2]=(ae[N]-x)/B,Y[I*2+1]=(R[K]-M)/q}let V=[],Q=[],re=s.length/m,F=m===1?0:1;for(let K=0;K<w;K++)for(let N=0;N<H;N++){let I=Math.floor(ae[N]-x)*F-2,U=Math.ceil(ae[N+1]-x)*F+2,X=Math.floor(R[K]-M)*F-2,W=Math.ceil(R[K+1]-M)*F+2,J=!1;for(let E=Math.max(0,X);E<Math.min(re,W)&&!J;E+=1)for(let _=Math.max(0,I);_<Math.min(m,U);_+=1)if(s[E*m+_]>3){J=!0;break}if(!J)continue;let le=K*(H+1)+N,de=le+1,D=le+H+1,A=D+1;V.push(le,de,D,de,A,D),Q.push(le,de,le,D,de,D),N===H-1&&Q.push(de,A),K===w-1&&Q.push(D,A)}return{rect:b,cols:H,rows:w,rest:O,uv:Y,pos:new Float32Array(O),tris:new Uint32Array(V),lines:new Uint32Array(Q)}}class u{constructor(v,{padTop:s=0,padSide:m=0,fit:k="contain"}={}){this.pad={top:s,side:m},this.fit=k;let x=v.getContext("webgl2",{premultipliedAlpha:!0,antialias:!0,alpha:!0,preserveDrawingBuffer:!0});if(!x)throw new Error("WebGL2 is not available");this.gl=x,this.canvas=v,this.main=d(x,o,l),this.line=d(x,g,c),this.layers=[],this.lighting=Ha,this.lightingStats={normalMs:0,computedLayers:0,cachedLayers:0},x.enable(x.BLEND),x.blendFunc(x.ONE,x.ONE_MINUS_SRC_ALPHA)}texture(v){let s=this.gl,m=s.createTexture();return s.bindTexture(s.TEXTURE_2D,m),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,v),s.generateMipmap(s.TEXTURE_2D),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),m}addLayer(v,s,m,k={}){let x=this.gl,M=x.createVertexArray();x.bindVertexArray(M);let B=x.createBuffer();x.bindBuffer(x.ARRAY_BUFFER,B),x.bufferData(x.ARRAY_BUFFER,m.pos,x.DYNAMIC_DRAW);for(let O of[this.main,this.line]){let Y=x.getAttribLocation(O.prog,"aPos");x.enableVertexAttribArray(Y),x.vertexAttribPointer(Y,2,x.FLOAT,!1,0,0)}let q=x.createBuffer();x.bindBuffer(x.ARRAY_BUFFER,q),x.bufferData(x.ARRAY_BUFFER,m.uv,x.STATIC_DRAW);let ae=x.getAttribLocation(this.main.prog,"aUv");x.enableVertexAttribArray(ae),x.vertexAttribPointer(ae,2,x.FLOAT,!1,0,0);let R=x.createBuffer();x.bindBuffer(x.ELEMENT_ARRAY_BUFFER,R),x.bufferData(x.ELEMENT_ARRAY_BUFFER,m.tris,x.STATIC_DRAW),x.bindVertexArray(null);let H=x.createBuffer();x.bindBuffer(x.ELEMENT_ARRAY_BUFFER,H),x.bufferData(x.ELEMENT_ARRAY_BUFFER,m.lines,x.STATIC_DRAW);let w=k.face?1:0;k.eyeBall!==void 0&&(w=2+k.eyeBall),k.halfEye!==void 0&&(w=4+k.halfEye);let j={name:v,image:s,mesh:m,tex:this.texture(s),vao:M,posBuf:B,uvBuf:q,triBuf:R,lineBuf:H,visible:!0,faceMode:w,color:k.color||[1,1,1,1]};return this.layers.push(j),j}destroy(){let v=this.gl;for(let s of this.layers){v.deleteTexture(s.tex),s.normal&&v.deleteTexture(s.normal),s.headBuf&&v.deleteBuffer(s.headBuf),v.deleteVertexArray(s.vao);for(let m of[s.posBuf,s.uvBuf,s.triBuf,s.lineBuf])v.deleteBuffer(m)}v.deleteProgram(this.main.prog),v.deleteProgram(this.line.prog),this.lit&&v.deleteProgram(this.lit.prog),this.shadow?.destroy(),this.layers.length=0}setLighting(v){if(this.lighting=zl({...Ha,...v})??Ha,!this.lighting.enabled)return;let s=this.gl;this.lit||(this.lit=d(s,h,p));for(let m of this.layers){if(m.normal||m.overlay)continue;let k=Rl(m.image,m.mesh.rect,t,!/^(eye|mouth)/.test(m.name));this.lightingStats.normalMs+=k.ms,this.lightingStats[k.computed?"computedLayers":"cachedLayers"]++,m.normal=s.createTexture(),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,m.normal),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,k.width,k.height,0,s.RGBA,s.UNSIGNED_BYTE,k.data),s.generateMipmap(s.TEXTURE_2D),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE);let x=new Float32Array(m.mesh.rest.length/2);for(let M=0;M<x.length;M++)x[M]=e.headWeight(m.mesh.rest[M*2],m.mesh.rest[M*2+1]);m.headBuf=s.createBuffer(),s.bindVertexArray(m.vao),s.bindBuffer(s.ARRAY_BUFFER,m.headBuf),s.bufferData(s.ARRAY_BUFFER,x,s.STATIC_DRAW),s.enableVertexAttribArray(2),s.vertexAttribPointer(2,1,s.FLOAT,!1,0,0)}s.bindVertexArray(null),this.lighting.shadow&&!this.shadow&&(this.shadow=new Gr(s,d))}resize(){let v=this.canvas,s=Math.min(window.devicePixelRatio||1,2),m=Math.round(v.clientWidth*s),k=Math.round(v.clientHeight*s);(v.width!==m||v.height!==k)&&(v.width=m,v.height=k);let x=(this.fit==="cover"?Math.max:Math.min)(m/(a.w*(1+2*this.pad.side)),k/(a.h*(1+this.pad.top))),M=(m-a.w*x)/2,B=(k-a.h*x)/(this.fit==="cover"?2:1);this.scale=[2*x/m,-2*x/k],this.offset=[-1+2*M/m,1-2*B/k],this.pxScale=x,this.pxOff=[M,B]}draw(v){let s=this.gl;this.resize(),s.viewport(0,0,this.canvas.width,this.canvas.height),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT);let m=this.lighting.enabled,k=m&&this.lighting.shadow;k&&this.shadow.begin(this.canvas.width,this.canvas.height);let x=m?this.lit:this.main;if(this.current=x,s.useProgram(x.prog),m){let M=this.lighting;s.uniform1i(x.u.uNormal,1),s.uniform3f(x.u.uLight,M.x,M.y,M.z),s.uniform3f(x.u.uLightColor,(M.color>>16&255)/255,(M.color>>8&255)/255,(M.color&255)/255),s.uniform3f(x.u.uAmbientColor,(M.ambientColor>>16&255)/255,(M.ambientColor>>8&255)/255,(M.ambientColor&255)/255),s.uniform4f(x.u.uLighting,M.strength,M.intensity,M.ambient,M.reach),s.uniform4f(x.u.uSurface,M.softness,M.specular,M.rim,M.detail),s.uniform1f(x.u.uAspect,this.canvas.width/this.canvas.height),s.uniform1i(x.u.uCel,M.mode==="cel"?1:0),s.uniformMatrix3fv(x.u.uHeadRotation,!1,jl(v.angleX??0,v.angleY??0,v.angleZ??0,t.head.maxRoll))}s.uniform2fv(x.u.uScale,this.scale),s.uniform2fv(x.u.uOffset,this.offset),s.uniform1i(x.u.uTex,0),s.uniform4fv(x.u.uEyeBox,n.flatMap(M=>[M.x0,M.x1,0,0])),s.uniform1fv(x.u.uEyeTop,n.flatMap(M=>M.top)),s.uniform1fv(x.u.uEyeBot,n.flatMap(M=>M.bot)),s.uniform4fv(x.u.uEyeState,v.eyes),s.uniform4f(x.u.uMouth,r.cx,r.cy,r.angle,r.halfLen),s.uniform4f(x.u.uMouthState,v.mouthOpen,v.mouthForm,r.bow,0),s.uniform4f(x.u.uCheeks,i[0][0],i[0][1],i[1][0],i[1][1]),s.uniform1f(x.u.uCheek,v.cheek),s.activeTexture(s.TEXTURE0);for(let M of this.layers)!M.visible||M.overlay||this.drawLayer(M,M.alpha??1);if(this.original&&v.originalAlpha>0&&this.drawLayer(this.original,v.originalAlpha),k&&this.shadow.composite(this.lighting),v.showMesh){let M=this.line;s.useProgram(M.prog),s.uniform2fv(M.u.uScale,this.scale),s.uniform2fv(M.u.uOffset,this.offset);for(let B of this.layers)!B.visible||B.overlay||(s.bindVertexArray(B.vao),s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,B.lineBuf),s.uniform4fv(M.u.uColor,B.color),s.drawElements(s.LINES,B.mesh.lines.length,s.UNSIGNED_INT,0),s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,B.triBuf));v.joints?.length&&this.drawPoints(v.joints),s.bindVertexArray(null)}}drawLayer(v,s){let m=this.gl,k=this.current;m.useProgram(k.prog),m.bindVertexArray(v.vao),m.bindBuffer(m.ARRAY_BUFFER,v.posBuf),m.bufferSubData(m.ARRAY_BUFFER,0,v.mesh.pos),this.lighting.enabled&&(m.activeTexture(m.TEXTURE1),m.bindTexture(m.TEXTURE_2D,v.normal),m.activeTexture(m.TEXTURE0)),m.bindTexture(m.TEXTURE_2D,v.tex),m.uniform4fv(k.u.uRect,v.mesh.rect),m.uniform1i(k.u.uFace,v.faceMode),m.uniform1f(k.u.uAlpha,s),m.drawElements(m.TRIANGLES,v.mesh.tris.length,m.UNSIGNED_INT,0)}drawPoints(v){let s=this.gl,m=this.line;if(!this.pointBuf){this.pointBuf=s.createBuffer(),this.pointVao=s.createVertexArray(),s.bindVertexArray(this.pointVao),s.bindBuffer(s.ARRAY_BUFFER,this.pointBuf);let k=s.getAttribLocation(m.prog,"aPos");s.enableVertexAttribArray(k),s.vertexAttribPointer(k,2,s.FLOAT,!1,0,0)}s.bindVertexArray(this.pointVao),s.bindBuffer(s.ARRAY_BUFFER,this.pointBuf),s.bufferData(s.ARRAY_BUFFER,new Float32Array(v.flat()),s.DYNAMIC_DRAW),s.uniform4f(m.u.uColor,1,.85,.2,1),s.drawArrays(s.POINTS,0,v.length)}toImage(v,s){if(!this.pxOff)return null;let m=this.canvas.width/this.canvas.clientWidth;return[(v*m-this.pxOff[0])/this.pxScale,(s*m-this.pxOff[1])/this.pxScale]}}return{Renderer:u,buildGrid:f}}function Yl(e,t){let{applyHead:a,applyBody:n,TASSELS:r,tasselAnchor:i}=e,o=(t.strands??[]).map(s=>{if(s.nodes.length===4)return s;let m=Array.from({length:4},(k,x)=>{let M=x/3*(s.nodes.length-1),B=Math.min(s.nodes.length-2,Math.floor(M)),q=M-B;return[0,1].map(ae=>s.nodes[B][ae]+(s.nodes[B+1][ae]-s.nodes[B][ae])*q)});return{...s,nodes:m}}),l=[0,300,200,140],h=.9,p=7,g={stiff:1.7,damp:1.6,couple:.85,reach:.9,bind:4},c=Math.min(6,o.filter(s=>s.name.startsWith("bang")).length),d={freq:.7,zeta:.22,hang:.85,inertia:.32,wind:.03,max:.55,smooth:6},y=(s,m)=>[s[0]*Math.cos(m)-s[1]*Math.sin(m),s[0]*Math.sin(m)+s[1]*Math.cos(m)],f=(s,m)=>{let k=Math.hypot(s[0],s[1]);if(k<1e-6)return s;let x=m*Math.tanh(k/m)/k;return[s[0]*x,s[1]*x]},u=Object.fromEntries(Object.entries(t.buns??{}).map(([s,m])=>[s,{at:[m.cx,m.cy],k:260,c:11,hang:3,max:4}])),b=(s,m)=>{let k=Math.hypot(s[0],s[1]);k>m&&(s[0]*=m/k,s[1]*=m/k)};class v{constructor(){this.gain=1,this.out={gain:1,bunL:[0,0],bunR:[0,0]},this.hair={};for(let m of Object.keys(u))this.hair[m]={p:null,v:[0,0]},this.out[m]=[0,0];this.strands=o.map(()=>({p:null,v:[[0,0],[0,0],[0,0],[0,0]]})),this.out.strands=o.map(()=>[[0,0],[0,0],[0,0],[0,0]]),this.chains=r.map(m=>{let k=m.tip[0]-m.pivot[0],x=m.tip[1]-m.pivot[1],M=Math.hypot(k,x),B=[k/M,x/M];return{t:m,dir:B,L1:M*m.split,L2:M*(1-m.split),pts:null,prev:null,phi:[0,0],anchor:[0,0]}}),this.time=0}hairAnchor(m,k){let x=[m[0],m[1]];return a(x,1,k),n(x,m[1],k),x}step(m,k){e.stepBody?.(m,k);let x=Math.max(1,Math.ceil(k/(1/240))),M=Math.min(k,.05)/x,B=-m.angleZ/30*t.head.maxRoll-m.bodyAngleZ/10*t.body.maxRoll,q=this.gain;o.forEach((R,H)=>{let w=this.strands[H],j=this.out.strands[H],O=R.nodes.map(V=>this.hairAnchor(V,m));w.p||(w.p=O.map(V=>[...V]));let Y=H*1.7;for(let V=0;V<x;V++){let Q=this.time+V*M;for(let re=1;re<4;re++){let F=Math.hypot(R.nodes[re][0]-R.nodes[0][0],R.nodes[re][1]-R.nodes[0][1]),K=(Math.sin(Q*1.3)*.5+Math.sin(Q*3.1)*.3+Math.sin(Q*4.7+Y)*.2)*R.max*.1*re/3,N=[w.p[re-1][0]-O[re-1][0],w.p[re-1][1]-O[re-1][1]],I=O[re][0]+N[0]*h*g.couple-Math.sin(B)*F*.12+K,U=O[re][1]+N[1]*h*g.couple,X=l[re]*R.k*g.stiff/Math.max(.35,q),W=p*g.damp*Math.sqrt(g.stiff)/Math.max(.5,Math.sqrt(q)),J=w.v[re],le=w.p[re];J[0]+=(X*(I-le[0])-W*J[0])*M,J[1]+=(X*(U-le[1])-W*J[1])*M,le[0]+=J[0]*M,le[1]+=J[1]*M}w.p[0]=[...O[0]]}for(let V=0;V<4;V++){let Q=[w.p[V][0]-O[V][0],w.p[V][1]-O[V][1]];j[V]=f(Q,Math.max(.5,R.max*g.reach*Math.max(1,q)*V/3))}});for(let[R,H]of Object.entries(u)){let w=this.hair[R],j=this.hairAnchor(H.at,m),O=Math.sin(this.time*1.3+H.at[0]*.01)*.6+Math.sin(this.time*2.9+H.at[1]*.02)*.4,Y=j[0]-Math.sin(B)*H.hang+O*H.max*.12,V=j[1];w.p||(w.p=[Y,V]);let Q=H.k/Math.max(.35,q),re=H.c/Math.max(.5,Math.sqrt(q));for(let K=0;K<x;K++)w.v[0]+=(Q*(Y-w.p[0])-re*w.v[0])*M,w.v[1]+=(Q*(V-w.p[1])-re*w.v[1])*M,w.p[0]+=w.v[0]*M,w.p[1]+=w.v[1]*M;let F=[w.p[0]-j[0],w.p[1]-j[1]];b(F,H.max*Math.max(1,q)),this.out[R]=F}this.out.gain=1;let ae=this.out.strands;for(let R=0;R<g.bind;R++)for(let H=1;H<4;H++){let w=ae.slice(0,c).map(j=>[...j[H]]);for(let j=0;j<c;j++){let O=w[Math.max(0,j-1)],Y=w[Math.min(c-1,j+1)];for(let V of[0,1])ae[j][H][V]=w[j][V]*.5+(O[V]+Y[V])*.25}}for(let R of this.chains){let H=i(R.t,m,this.out,[0,0]);R.st||(R.st={th:[0,0],w:[0,0],pos:[...H],vel:[0,0],acc:[0,0]});let w=R.st,j=d,O=[(H[0]-w.pos[0])/Math.max(k,.001),(H[1]-w.pos[1])/Math.max(k,.001)],Y=1-Math.exp(-k*j.smooth),V=[(O[0]-w.vel[0])/Math.max(k,.001),(O[1]-w.vel[1])/Math.max(k,.001)];w.acc=[w.acc[0]+(V[0]-w.acc[0])*Y,w.acc[1]+(V[1]-w.acc[1])*Y],w.vel=[w.vel[0]+(O[0]-w.vel[0])*Y,w.vel[1]+(O[1]-w.vel[1])*Y],w.pos=[...H];let Q=[-R.dir[1],R.dir[0]],re=-(w.acc[0]*Q[0]+w.acc[1]*Q[1])/(R.L1+R.L2)*j.inertia,F=(Math.sin(this.time*.9+R.t.pivot[0])*.6+Math.sin(this.time*.37+R.t.pivot[1])*.4)*j.wind,K=-B*j.hang+F,N=2*Math.PI*j.freq/Math.sqrt(Math.max(.4,q)),I=N*1.35;for(let J=0;J<x;J++){let le=-N*N*(w.th[0]-K)-2*j.zeta*N*w.w[0]+re;w.w[0]+=le*M,w.th[0]+=w.w[0]*M;let de=-I*I*(w.th[1]-w.th[0])-2*j.zeta*I*w.w[1]+re*.4+le*.5;w.w[1]+=de*M,w.th[1]+=w.w[1]*M}w.th[0]=Math.max(-.55,Math.min(j.max,w.th[0])),w.th[1]=Math.max(-.55*1.4,Math.min(j.max*1.4,w.th[1])),R.phi=[w.th[0],w.th[1]];let U=y(R.dir,w.th[0]),X=y(R.dir,w.th[1]),W=[H[0]+U[0]*R.L1,H[1]+U[1]*R.L1];R.pts=[[...H],W,[W[0]+X[0]*R.L2,W[1]+X[1]*R.L2]],R.anchor=H}return this.time+=k,this.out}}return{Physics:v}}var Vo=(e,t)=>e.reduce((a,n,r)=>a+n*t[r],0);function Hl(e,t){let a=t.length,n=Array.from({length:a},()=>Array(a).fill(0));for(let o=0;o<a;o++)for(let l=0;l<=o;l++){let h=e[o][l];for(let p=0;p<l;p++)h-=n[o][p]*n[l][p];n[o][l]=o===l?Math.sqrt(Math.max(1e-18,h)):h/n[l][l]}let r=[],i=[];for(let o=0;o<a;o++)r[o]=(t[o]-Vo(n[o].slice(0,o),r))/n[o][o];for(let o=a-1;o>=0;o--){let l=r[o];for(let h=o+1;h<a;h++)l-=n[h][o]*i[h];i[o]=l/n[o][o]}return i}function Ul(e){let t=e.map(r=>[...r]),a=t.length,n=t.map((r,i)=>t.map((o,l)=>+(i===l)));for(let r=0;r<100*a*a;r++){let i=0,o=1,l=0;for(let f=0;f<a;f++)for(let u=f+1;u<a;u++)Math.abs(t[f][u])>l&&(l=Math.abs(t[f][u]),i=f,o=u);if(l<1e-12)break;let h=.5*Math.atan2(2*t[i][o],t[o][o]-t[i][i]),p=Math.cos(h),g=Math.sin(h),c=t[i][i],d=t[o][o],y=t[i][o];for(let f=0;f<a;f++)if(f!==i&&f!==o){let u=t[f][i],b=t[f][o];t[f][i]=t[i][f]=p*u-g*b,t[f][o]=t[o][f]=g*u+p*b}t[i][i]=p*p*c-2*g*p*y+g*g*d,t[o][o]=g*g*c+2*g*p*y+p*p*d,t[i][o]=t[o][i]=0;for(let f=0;f<a;f++){let u=n[f][i],b=n[f][o];n[f][i]=p*u-g*b,n[f][o]=g*u+p*b}}return{values:t.map((r,i)=>r[i]),vectors:n}}function Xl(e,t,a,n=1){let r=e.map((c,d)=>e.slice(d).reduce((y,f)=>y+f,0)),i=e.map((c,d)=>e.map((y,f)=>r[Math.max(d,f)]*c*y)),o=e.map((c,d)=>t*r[d]*c),l=o.map(Math.sqrt),h=Ul(i.map((c,d)=>c.map((y,f)=>y/l[d]/l[f]))),p=h.values.indexOf(Math.max(...h.values)),g=e.map((c,d)=>e.map((y,f)=>l[d]*l[f]*h.values.reduce((u,b,v)=>u+h.vectors[d][v]*h.vectors[f][v]*2*a*Math.sqrt(b)*(v===p?1:n),0)));return{lengths:e,mass:r,coefficient:i,stiffness:o,damping:g,frequencies:h.values.map(c=>1/Math.sqrt(c)/(2*Math.PI)).sort((c,d)=>c-d),angles:e.map(()=>0),velocities:e.map(()=>0)}}function Br(e,t=e.angles,a=e.velocities){let n=e.stiffness.reduce((r,i,o)=>r+i*(1-Math.cos(t[o])),0);for(let r=0;r<t.length;r++)for(let i=0;i<t.length;i++)n+=.5*e.coefficient[r][i]*Math.cos(t[r]-t[i])*a[r]*a[i];return n}function Gl(e,t,a=0,n=1){let r=e.angles,i=e.velocities,o=e.coefficient.map((g,c)=>g.map((d,y)=>d*Math.cos(r[c]-r[y]))),l=r.map((g,c)=>Vo(o[c],i)+t*(-e.stiffness[c]*n*Math.sin(g)-a*e.mass[c]*e.lengths[c]*Math.cos(g)-e.coefficient[c].reduce((d,y,f)=>d+y*Math.sin(g-r[f])*i[f]*i[f],0))),h=Hl(o.map((g,c)=>g.map((d,y)=>d+t*e.damping[c][y])),l),p=r.map((g,c)=>g+t*h[c]);if(a===0&&n===1){let g=Br(e),c=Br(e,p,h.map(()=>0)),d=Br(e,p,h);if(d>g)if(c>g)p=[...r],h=i.map(y=>y*.999);else{let y=Math.sqrt(Math.max(0,(g-c)/Math.max(1e-30,d-c)));h=h.map(f=>f*y)}}e.angles=p,e.velocities=h}var Zo=Object.freeze({responseGain:1,swing:1,stiffness:1,damping:1,follow:.85,cohesion:3,wind:.05,max:20}),Ko=Object.freeze({tierGain:1,highModeDamping:1});function Wl(e){if(!e||typeof e!="object"||Array.isArray(e))throw new TypeError("Expected cloth tuning");for(let[t,a]of Object.entries(e)){if(!Object.hasOwn(Zo,t)&&!Object.hasOwn(Ko,t))throw new RangeError(`Unknown cloth tuning: ${t}`);if(typeof a!="number"||!Number.isFinite(a))throw new RangeError(`${t}: expected a finite number`);if(["tierGain","highModeDamping","responseGain","swing","stiffness","damping","max"].includes(t)&&a<=0)throw new RangeError(`${t}: must be positive`);if(["follow","wind"].includes(t)&&(a<0||t==="follow"&&a>1))throw new RangeError(`${t}: out of range`);if(t==="cohesion"&&(!Number.isInteger(a)||a<0||a>8))throw new RangeError("cohesion: expected an integer from 0 to 8")}}function Oo(e,t){let a=[0];for(let r=1;r<e.length;r++)a.push(a[r-1]+Math.hypot(e[r][0]-e[r-1][0],e[r][1]-e[r-1][1]));let n=a.at(-1);return Array.from({length:t},(r,i)=>{let o=n*i/(t-1),l=1;for(;l<e.length-1&&a[l]<o;)l++;let h=(o-a[l-1])/Math.max(1e-9,a[l]-a[l-1]);return[0,1].map(p=>e[l-1][p]+(e[l][p]-e[l-1][p])*h)})}function Vl(e,t){let{baseWeights:a,deformBase:n}=e,r={bounceHz:2.6,zeta:.25},i=t.legs?.8/((Math.hypot(...t.legs.left.ankle.map((d,y)=>d-t.legs.left.hip[y]))+Math.hypot(...t.legs.right.ankle.map((d,y)=>d-t.legs.right.hip[y])))/2):1.6/t.image.height,o=.8,l=(t.cloth??[]).map(d=>{let y=Xo(d),f=y.custom?y.cols:d.columns??8,u=y.custom?y.rows:d.rows??5,b=Oo(d.waist,f),v=Oo(d.hem,f),s=new Float64Array(u*f*2);for(let k=0;k<u;k++)for(let x=0;x<f;x++){let M=k/(u-1),B=(k*f+x)*2;s[B]=b[x][0]+(v[x][0]-b[x][0])*M,s[B+1]=b[x][1]+(v[x][1]-b[x][1])*M}y.custom&&s.set(y.rest);let m=Array.from({length:f},(k,x)=>{let M=x*2,B=((u-1)*f+x)*2;return!y.custom&&Math.hypot(s[B]-s[M],s[B+1]-s[M+1])<=1});return{grid:y,pinned:m,pendulums:[],systemKey:null,c:d,gravity:9.80665/(d.scale===void 0?i:d.scale/1e3),tuning:Object.fromEntries(Object.entries({...Zo,...Ko}).map(([k,x])=>[k,d[k]??x])),cols:f,rows:u,rest:s,top:y.custom?y.top:b,weights:(y.custom?y.top:b).map(([k,x])=>a(k,x,0)),target:new Float64Array(s.length),previous:null,pivotVelocity:new Float64Array(f*2),angle:new Float64Array(f),angularVelocity:new Float64Array(f),lowerAngle:new Float64Array(f),lowerAngularVelocity:new Float64Array(f),bounce:new Float64Array(f),bounceVelocity:new Float64Array(f),out:Float64Array.from(s),physicalOut:Float64Array.from(s),parent:null,parentLoc:null,meshes:[]}}),h=Object.fromEntries(l.map(d=>[d.c.name,d]));function p(d,y,f){let u=d.grid.custom||d.pinned.some(Boolean),b=null;for(let v=0;v<d.rows-1;v++)for(let s=0;s<d.cols-1;s++){let m=[(v*d.cols+s)*2,(v*d.cols+s+1)*2,((v+1)*d.cols+s+1)*2,((v+1)*d.cols+s)*2],[k,x,M,B,q,ae,R,H]=m.flatMap(Y=>[d.rest[Y],d.rest[Y+1]]),w=.5,j=.5;for(let Y=0;Y<10;Y++){let V=k*(1-w)*(1-j)+M*w*(1-j)+q*w*j+R*(1-w)*j-y,Q=x*(1-w)*(1-j)+B*w*(1-j)+ae*w*j+H*(1-w)*j-f,re=(M-k)*(1-j)+(q-R)*j,F=(B-x)*(1-j)+(ae-H)*j,K=(R-k)*(1-w)+(q-M)*w,N=(H-x)*(1-w)+(ae-B)*w,I=re*N-F*K;if(Math.abs(I)<1e-9)break;w-=(V*N-Q*K)/I,j-=(re*Q-F*V)/I}let O=Math.max(0,-w,w-1)+Math.max(0,-j,j-1);if(u){let Y=Math.max(0,Math.min(1,w)),V=Math.max(0,Math.min(1,j)),Q=k*(1-Y)*(1-V)+M*Y*(1-V)+q*Y*V+R*(1-Y)*V,re=x*(1-Y)*(1-V)+B*Y*(1-V)+ae*Y*V+H*(1-Y)*V;O=Math.hypot(Q-y,re-f)}(!b||O<b.miss)&&(b={q:m,s:w,t:j,miss:O})}if(b.s=Math.min(u?1:4,Math.max(u?0:-3,b.s)),b.t=Math.min(u?1:4,Math.max(u?0:-3,b.t)),u){let v=[0,0];g(d.rest,b,v),b.offset=[y-v[0],f-v[1]]}return b}function g(d,y,f){let{q:u,s:b,t:v}=y,s=[(1-b)*(1-v),b*(1-v),b*v,(1-b)*v];f[0]=y.offset?.[0]??0,f[1]=y.offset?.[1]??0;for(let m=0;m<4;m++)f[0]+=d[u[m]]*s[m],f[1]+=d[u[m]+1]*s[m];return f}for(let d of l)d.c.parent&&(d.parent=h[d.c.parent],d.parentLoc=d.top.map(([y,f])=>p(d.parent,y,f)));class c{constructor(){this.gain=1,this.time=0}setTuning(y,f){if(Wl(f),y!==null&&!Object.hasOwn(h,y))throw new RangeError(`Unknown cloth: ${y}`);for(let u of l)(y===null||u.c.name===y)&&Object.assign(u.tuning,f)}attach(y,f){let u=h[y],b=[];for(let v=0;v<f.rest.length;v+=2)b.push(p(u,f.rest[v],f.rest[v+1]));u.meshes.push({mesh:f,locs:b})}step(y,f,u){if(f<0)return;let b=Math.min(f,.05),v=Math.max(1,Math.ceil(b*240)),s=b/v,m=[0,0];for(let k of l){let{cols:x,rows:M,rest:B,target:q,out:ae,angle:R,angularVelocity:H,lowerAngle:w,lowerAngularVelocity:j,bounce:O,bounceVelocity:Y}=k,{stiffness:V,damping:Q,max:re,swing:F,follow:K,cohesion:N,wind:I,responseGain:U,tierGain:X,highModeDamping:W}=k.tuning,J=this.gain*(U??1),le=new Float64Array(x*2),de=new Float64Array(x*2),D=new Float64Array(x*2);for(let L=0;L<x;L++){k.parent?g(k.parent.physicalOut,k.parentLoc[L],m):n(k.top[L][0],k.top[L][1],k.weights[L],y,u,m),le[L*2]=m[0],le[L*2+1]=m[1],k.parent&&g(k.parent.out,k.parentLoc[L],m),de[L*2]=m[0],de[L*2+1]=m[1];for(let z=0;z<2;z++){let te=L*2+z,P=k.previous&&b>0?(le[te]-k.previous[te])/b:0;D[te]=b>0?(P-k.pivotVelocity[te])/b:0,k.pivotVelocity[te]=P}for(let z=0;z<M;z++){let te=(z*x+L)*2;q[te]=B[te]+m[0]-k.top[L][0],q[te+1]=B[te+1]+m[1]-k.top[L][1]}}k.previous=le;let A=F*Math.sqrt(V),E=2*Math.PI*r.bounceHz;if(k.grid.custom){let L=`${A}:${Q}:${W}`;if(k.systemKey!==L){let ie=k.pendulums;k.pendulums=k.grid.lengths.map((T,C)=>{let G=k.grid.joints[C],oe=Xl(G.slice(1).map((ge,me)=>(ge-G[me])*T*o),k.gravity*A**2,r.zeta*Q,W);return ie[C]&&(oe.angles=ie[C].angles,oe.velocities=ie[C].velocities),oe}),k.systemKey=L}let z=Math.max(...k.pendulums.flatMap(ie=>ie.frequencies)),te=Math.max(v,Math.ceil(b*z*32)),P=b/te;for(let ie=0;ie<te;ie++){let T=this.time+(ie+1)*P,C=(Math.sin(T*1.1)*.6+Math.sin(T*2.3)*.4)*re*I;for(let G=0;G<x;G++){let oe=D[G*2+1],ge=Math.max(k.gravity*.1,k.gravity-oe),me=Math.max(-8*k.gravity,Math.min(8*k.gravity,D[G*2]))-ge*C/k.grid.lengths[G];Gl(k.pendulums[G],P,me,ge/k.gravity),Y[G]+=(-(E**2)*O[G]-2*E*Y[G]-oe*.15)*P,O[G]+=Y[G]*P}}for(let ie=0;b>0&&ie<N;ie++)for(let T of["angles","velocities"]){let C=k.pendulums.map(G=>[...G[T]]);k.pendulums.forEach((G,oe)=>{G[T]=C[oe].map((ge,me)=>.5*ge+.25*(C[Math.max(0,oe-1)][me]+C[Math.min(x-1,oe+1)][me]))})}let ne=(ie,T,C,G=1)=>{for(let oe=0;oe<x;oe++){let ge=k.grid.joints[oe],me=k.grid.seams[oe],xe=k.grid.lengths[oe],be=re*.1*Math.tanh(O[oe]*C/(re*.1)),Re=2*Math.asin(Math.min(.95,(re-Math.abs(be))/(2*xe))),He=k.pendulums[oe].angles[0],Te=k.pendulums[oe].angles.map(he=>{let we=G===1?he:He+(he-He)*G;return Re*Math.tanh(we*C/Re)}),ee=[Array.from(T.slice(oe*2,oe*2+2))];for(let he=0;he<Te.length;he++){let we=Aa(me,ge[he]),Me=Aa(me,ge[he+1]),De=Me[0]-we[0],qe=Me[1]-we[1],Ze=Te[he];ee.push([ee[he][0]+De*Math.cos(Ze)+qe*Math.sin(Ze),ee[he][1]-De*Math.sin(Ze)+qe*Math.cos(Ze)])}for(let he=0;he<M;he++){let we=k.grid.fractions[oe][he],Me=0;for(;Me<Te.length-1&&we>ge[Me+1]+1e-9;)Me++;let De=Aa(me,ge[Me]),qe=Aa(me,we),Ze=(we-ge[Me])/(ge[Me+1]-ge[Me]),nt=Te[Me]*(1-.1*(1-K)*(1-Ze)),yt=qe[0]-De[0],ut=qe[1]-De[1],ft=(he*x+oe)*2;ie[ft]=ee[Me][0]+yt*Math.cos(nt)+ut*Math.sin(nt),ie[ft+1]=ee[Me][1]-yt*Math.sin(nt)+ut*Math.cos(nt)+be*we}}};ne(k.physicalOut,le,1),ne(ae,de,J,X);continue}for(let L=0;L<v;L++){let z=this.time+(L+1)*s,te=(Math.sin(z*1.1)*.6+Math.sin(z*2.3)*.4)*re*I;for(let P=0;P<x;P++){if(k.pinned[P])continue;let ne=P*2,ie=((M-1)*x+P)*2,T=Math.max(1,Math.hypot(B[ie]-B[ne],B[ie+1]-B[ne+1])),C=Math.max(k.gravity*.1,k.gravity-D[ne+1]),G=o*T/2,oe=C/G*A*A,ge=Math.sqrt(oe),me=r.zeta*Q,xe=ge*Math.sqrt(2-Math.SQRT2),be=ge*Math.sqrt(2+Math.SQRT2),Re=2*me*xe*be/(xe+be),He=2*me/(xe+be),Te=R[P]-w[P],ee=Math.cos(Te),he=Math.sin(Te),we=H[P],Me=j[P],De=(Math.max(-8*k.gravity,Math.min(8*k.gravity,D[ne]))-C*te/T)/G,qe=Re*(2*we+ee*Me)+He*2*oe*we,Ze=Re*(ee*we+Me)+He*oe*Me,nt=-2*oe*Math.sin(R[P])-he*Me*Me-2*De*Math.cos(R[P])-qe,yt=-oe*Math.sin(w[P])+he*we*we-De*Math.cos(w[P])-Ze,ut=2-ee*ee;H[P]+=(nt-ee*yt)/ut*s,j[P]+=(2*yt-ee*nt)/ut*s,R[P]+=H[P]*s,w[P]+=j[P]*s,Y[P]+=(-E*E*O[P]-2*E*Y[P]-D[ne+1]*.15)*s,O[P]+=Y[P]*s}}for(let L=0;b>0&&L<N;L++)for(let z of[R,H,w,j]){let te=z.slice();for(let P=0;P<x;P++)z[P]=k.pinned[P]?0:te[P]*.5+(te[Math.max(0,P-1)]+te[Math.min(x-1,P+1)])*.25}let _=(L,z,te)=>{for(let P=0;P<x;P++){let ne=P*2,ie=((M-1)*x+P)*2;if(k.pinned[P]){for(let Te=0;Te<M;Te++){let ee=(Te*x+P)*2;L[ee]=B[ee]+z[ne]-B[ne],L[ee+1]=B[ee+1]+z[ne+1]-B[ne+1]}continue}let T=Math.max(1,Math.hypot(B[ie]-B[ne],B[ie+1]-B[ne+1])),C=re*.1*Math.tanh(O[P]*te/(re*.1)),G=2*Math.asin(Math.min(.95,(re-Math.abs(C))/(2*T))),oe=G*Math.tanh(R[P]*te/G),ge=G*Math.tanh(w[P]*te/G),me=.1*(1-K),xe=(B[ie]-B[ne])/2,be=(B[ie+1]-B[ne+1])/2,Re=z[ne]+xe*Math.cos(oe)+be*Math.sin(oe),He=z[ne+1]-xe*Math.sin(oe)+be*Math.cos(oe);for(let Te=0;Te<M;Te++){let ee=Te/(M-1),he=(Te*x+P)*2,we=ee<=.5,Me=we?ee*2:(ee-.5)*2,De=(we?oe:ge)*(1-me+me*Me),qe=Math.cos(De),Ze=Math.sin(De),nt=xe*Me,yt=be*Me;L[he]=(we?z[ne]:Re)+nt*qe+yt*Ze,L[he+1]=(we?z[ne+1]:He)-nt*Ze+yt*qe+C*ee}}};_(k.physicalOut,le,1),_(ae,de,J)}this.time+=b}deform(){let y=[0,0];for(let f of l)for(let{mesh:u,locs:b}of f.meshes)for(let v=0;v<b.length;v++)g(f.out,b[v],y),u.pos[v*2]=y[0],u.pos[v*2+1]=y[1]}get grids(){return l.map(y=>({name:y.c.name,cols:y.cols,rows:y.rows,nodes:y.out}))}}return{Cloth:c,garments:l}}function Zl(e,t){let{baseWeights:a,deformBase:n,MOUTH:r}=e,i=(x,M,B)=>{let q=Math.min(1,Math.max(0,(B-x)/(M-x)));return q*q*(3-2*q)},o=t.mouth.area,l={a:{sprite:"mouth_a",ref:.9,width:1},aHalf:{sprite:"mouth_a_half",ref:.55,width:1},i:{sprite:"mouth_i",ref:.55,width:1},e:{sprite:"mouth_a_half",ref:.65,width:1.06},o:{sprite:"mouth_o",ref:.75,width:1},u:{sprite:"mouth_o",ref:.75,width:.78}},h=.16,p=["angry","sad"];function g(x,M){let B=(R,H,w)=>R>=H-(M?.07:0)&&R<w+(M?.07:0),q=[["i",-9,-.55],["e",-.55,-.2],["a",-.2,.35],["o",.35,.75],["u",.75,9]],ae=M&&q.find(R=>R[0]===M||M==="aHalf"&&R[0]==="a");return ae&&B(x,ae[1],ae[2])?ae[0]:q.find(R=>x>=R[1]&&x<R[2])[0]}let c=.75,d=.3,y=.06,f=["sad","surprise"];function u(x,M,B=null){return B&&x>=d?B:x>=c?null:x<d?M>=.5?"eyes_smile":"eyes_closed":"eyes_half"}function b(x,M,B=null){if(x<h)return null;let q=g(M,B);return q==="a"?x>=.6?"a":"aHalf":q}function v(x){return r.cy+(x-r.cx)*Math.tan(r.angle)}function s(){return o.cx}function m(x,M){let B=Math.cos(-o.angle),q=Math.sin(-o.angle),ae=x-o.cx,R=M-o.cy,H=(ae*B-R*q)/o.rx,w=(ae*q+R*B)/o.ry;return 1-i(.55,.95,Math.hypot(H,w))}function k(x,M,B,q,ae){let R={},H=I=>I.startsWith("eyes_closed")||I.startsWith("eyes_smile"),w=I=>p.some(U=>I===`mouth_${U}`),j=I=>H(I)?1:I.startsWith("eyes_")?0:w(I)?2:3,O=Object.entries(M.layers).sort((I,U)=>j(I[0])-j(U[0]));for(let[I,U]of O){let X=q(U,t.mesh.spriteCell,ae(B[I]),B[I].width),W=[],J=[];for(let D=0;D<X.rest.length/2;D++){let A=X.rest[D*2],E=X.rest[D*2+1];W.push(a(A,E,0)),J.push(I.startsWith("mouth")?m(A,E):0)}let le=I==="eyes_half_0"?0:I==="eyes_half_1"?1:void 0,de=x.addLayer(I,B[I],X,{color:[.4,1,.8,.6],halfEye:le});de.visible=!1,R[I]={mesh:X,W,inner:J,layer:de}}let Y=[0,1].map(I=>!!(R[`eyes_closed_${I}`]&&R[`eyes_half_${I}`])),V=Object.values(l).some(I=>R[I.sprite]),Q=(I,U)=>(I==="eyes_smile"&&!R[`eyes_smile_${U}`]&&(I="eyes_closed"),I==="open"||R[`${I}_${U}`]?I:"open"),re=[0,0],F=null,K=[0,1].map(()=>({cur:"open",prev:"open",t:1}));function N(I,U,X,W,J=1){let le=I.mesh.rest,de=I.mesh.pos;for(let D=0;D<I.W.length;D++){let A=le[D*2],E=le[D*2+1],_=I.inner[D];if(_>0){let L=v(A);E=L+(E-L)*(1+(W-1)*_),A=s()+(A-s())*(1+(J-1)*_)}n(A,E,I.W[D],U,X,re),de[D*2]=re[0],de[D*2+1]=re[1]}}return{update(I,U,X=1/60,W=null){for(let E of Object.values(R))E.layer.visible=!1;let J=[!1,!1];[[I.eyeROpen,I.eyeSmile],[I.eyeLOpen,I.eyeSmileL??I.eyeSmile]].forEach(([E,_],L)=>{let z=K[L],te=f.includes(W)&&R[`eyes_${W}_${L}`]?`eyes_${W}`:null,P=Q(u(E,_,te)??"open",L);P!==z.cur&&(z.prev=z.cur,z.cur=P,z.t=0),z.t=X>0?Math.min(1,z.t+X/y):1;let ne=i(0,1,z.t),ie=(C,G)=>{if(C==="open"||G<=.001)return;let oe=R[`${C}_${L}`];oe&&(oe.layer.visible=!0,oe.layer.alpha=G,N(oe,I,U,1))},T=C=>C==="open"?-1:H(C)?1:0;z.t>=1?ie(z.cur,1):T(z.cur)>T(z.prev)?(ie(z.prev,1),ie(z.cur,ne)):(ie(z.cur,1),ie(z.prev,1-ne)),J[L]=z.cur!=="open"&&ne>=.999});let le=b(I.mouthOpen,I.mouthForm,F);F=le;let de=le&&l[le],D=de&&R[de.sprite],A=p.includes(W)&&R[`mouth_${W}`];if(A&&(!D||I.mouthOpen<h+.04)&&(A.layer.visible=!0,A.layer.alpha=1,N(A,I,U,1)),D){D.layer.visible=!0,D.layer.alpha=i(h,h+.04,I.mouthOpen);let E=Math.min(1.1,Math.max(.5,I.mouthOpen/de.ref));N(D,I,U,E,de.width)}return{eyes:J,mouth:le,mouthDrawn:V&&(!de||!!D)}},eyesDrawn:Y}}return{createSprites:k,mouthShape:b,eyeSprite:u}}var Ro={angry:"angry",angryTalk:"angry",sad:"sad",sadTalk:"sad",surprise:"surprise",surprisedTalk:"surprise"};function Kl(e,t){return e&&e!=="neutral"?Ro[e]??null:(t&&Ro[t])??null}function Jl(e,t,a,n=6){let r=t,i=a,o=-1,l=-1;for(let g=0;g<a;g++){let c=g*t;for(let d=0;d<t;d++)e[c+d]>3&&(d<r&&(r=d),d>o&&(o=d),g<i&&(i=g),g>l&&(l=g))}if(o<0)return null;let h=Math.max(0,r-n),p=Math.max(0,i-n);return[h,p,Math.min(t,o+1+n)-h,Math.min(a,l+1+n)-p]}function Ql(e,t,a,n,r,i,o=16,l,h,p){let g=new Map;for(let c of t.overlays){let d=a[c.name];if(l!==void 0&&d.width!==l||h!==void 0&&d.height!==h)throw new Error(`overlay ${c.name}: image size does not match base.png`);let y=r(d),f=Jl(y,d.width,d.height);if(!f)continue;let[u,b,v,s]=f,m=new Uint8Array(v*s);for(let B=0;B<s;B++)m.set(y.subarray((b+B)*d.width+u,(b+B)*d.width+u+v),B*v);let k=n(f,o,m,v),x=[];for(let B=0;B<k.rest.length;B+=2){let q=i(k.rest[B],k.rest[B+1],0);x.push({...q,brow:0,jaw:0})}let M=e.addLayer(`overlay_${c.name}`,p(d,f),k);M.visible=!1,g.set(c.name,{mesh:k,weights:x,layer:M})}return{set(c){let d=new Set(c);for(let[y,f]of g)f.layer.visible=d.has(y)},update(c,d,y,f){for(let{mesh:u,weights:b,layer:v}of g.values())if(v.visible)for(let s=0;s<b.length;s++)y(u.rest[s*2],u.rest[s*2+1],b[s],c,d,f),u.pos[s*2]=f[0],u.pos[s*2+1]=f[1]}}}function Qr(e){if(!e||typeof e!="object"||Array.isArray(e))throw new TypeError("lipSync: expected an object");let t=e,a={};for(let n of["granularity","openness","closeSpeed"]){let r=t[n];if(r!==void 0){if(typeof r!="number"||!Number.isFinite(r)||r<0||r>1)throw new RangeError(`lipSync.${n}: expected 0\u20131`);a[n]=r}}if(t.preset!==void 0){if(!["calm","default","lively","subtle","big","custom"].includes(t.preset))throw new RangeError("lipSync.preset: expected calm, default, lively, subtle, big or custom");a.preset=t.preset}return a}function Bo(e={},t={granularity:.5,openness:.5,closeSpeed:.5}){let a=Qr(e);return{granularity:a.granularity??t.granularity,openness:a.openness??t.openness,closeSpeed:a.closeSpeed??t.closeSpeed}}var fa=(e,t,a,n)=>e===.5?a:e<.5?t+(a-t)*e*2:a+(n-a)*(e-.5)*2;function zo(e){return{arm:fa(e.granularity,.2,.6,.9),trigger:fa(e.granularity,.65,.8,.95),relax:fa(e.granularity,1.5,5,12),range:fa(e.granularity,.7,.3,.05),risePower:fa(e.granularity,.05,.3,.8),openness:fa(e.openness,.55,1,1.25),audioRelease:fa(e.closeSpeed,6,32,45),kanaRelease:fa(e.closeSpeed,6,22,45)}}var ep=new Set(["angleX","angleY","angleZ","bodyAngleX","bodyAngleZ","armAngle","handAngle","gazeX","gazeY"]),ei={nod:{label:"Nod",dur:1.7,tracks:{angleY:[[0,0],[.32,-13],[.62,2],[.95,-9],[1.3,1],[1.7,0]],angleZ:[[0,0],[.4,-2],[1,-1],[1.7,0]],bodyAngleX:[[0,0],[.5,-1.5],[1.7,0]],eyeSmile:[[0,0],[.3,.45],[1.3,.45],[1.7,0]],eyeOpen:[[0,1],[.3,.72],[1.3,.72],[1.7,1]],mouthOpen:[[0,0],[.3,.12],[1.3,.12],[1.7,0]],mouthForm:[[0,0],[.3,-.6],[1.7,-.3]]}},tilt:{label:"Head tilt",dur:2.6,tracks:{angleZ:[[0,0],[.55,17],[2,15],[2.6,0]],angleX:[[0,0],[.6,8],[2,7],[2.6,0]],angleY:[[0,0],[.6,4],[2.6,0]],bodyAngleZ:[[0,0],[.8,3],[2,3],[2.6,0]],gazeX:[[0,0],[.4,.5],[2.1,.4],[2.6,0]],gazeY:[[0,0],[.4,.35],[2.1,.3],[2.6,0]],browAngle:[[0,0],[.5,-.7],[2.1,-.6],[2.6,0]],browY:[[0,0],[.5,.35],[2.1,.3],[2.6,0]]}},think:{label:"Thinking",dur:3.6,tracks:{angleX:[[0,0],[.7,-11],[3,-9],[3.6,0]],angleY:[[0,0],[.7,9],[3,8],[3.6,0]],angleZ:[[0,0],[.8,6],[3,5],[3.6,0]],gazeX:[[0,0],[.35,-.8],[3.1,-.7],[3.6,0]],gazeY:[[0,0],[.35,.7],[3.1,.6],[3.6,0]],handAngle:[[0,0],[.6,3],[3,3],[3.6,0]],fingerTap:[[0,0],[.9,0],[1.05,1],[1.2,0],[1.4,1],[1.55,0],[1.75,1],[1.9,0],[2.3,0],[2.45,1],[2.6,0],[3.6,0]],browY:[[0,0],[.6,.25],[3,.2],[3.6,0]],browAngle:[[0,0],[.6,-.3],[3,-.3],[3.6,0]],mouthForm:[[0,0],[.6,.4],[3.6,0]]}},giggle:{label:"Chuckle",dur:2.2,tracks:{eyeOpen:[[0,1],[.2,0],[1.8,0],[2.2,1]],eyeSmile:[[0,0],[.2,1],[1.8,1],[2.2,0]],mouthOpen:[[0,0],[.2,.5],[.45,.32],[.7,.55],[.95,.34],[1.2,.5],[1.8,.3],[2.1,0]],mouthForm:[[0,0],[.2,-.8],[2.2,-.2]],blush:[[0,0],[.3,.7],[1.8,.7],[2.2,.1]],angleY:[[0,0],[.2,-5],[.45,-1],[.7,-6],[.95,-2],[1.2,-5],[1.6,-2],[2.2,0]],angleZ:[[0,0],[.3,-6],[1.8,-5],[2.2,0]],bodyAngleZ:[[0,0],[.25,2],[.5,-1],[.75,2],[1,-1],[1.3,1.5],[2.2,0]],browY:[[0,0],[.3,.3],[1.8,.3],[2.2,0]]}},surprise:{label:"Surprise",dur:2,tracks:{angleY:[[0,0],[.12,10],[.5,6],[1.5,5],[2,0]],angleX:[[0,0],[.12,-4],[2,0]],bodyAngleX:[[0,0],[.15,-4],[1.5,-3],[2,0]],eyeOpen:[[0,1],[.1,1.25],[1.5,1.2],[2,1]],browY:[[0,0],[.1,1],[1.5,.9],[2,0]],mouthOpen:[[0,0],[.12,.6],[1.4,.45],[2,0]],mouthForm:[[0,0],[.12,.6],[1.5,.55],[2,0]],armAngle:[[0,0],[.15,-4],[1.5,-3],[2,0]]}},shy:{label:"Shy",dur:3.2,tracks:{angleX:[[0,0],[.6,14],[2.6,12],[3.2,0]],angleY:[[0,0],[.6,-9],[2.6,-8],[3.2,0]],angleZ:[[0,0],[.7,-8],[2.6,-7],[3.2,0]],gazeX:[[0,0],[.3,.8],[1.6,.8],[1.9,-.3],[2.2,.8],[2.8,.6],[3.2,0]],gazeY:[[0,0],[.3,-.5],[2.8,-.4],[3.2,0]],eyeOpen:[[0,1],[.5,.75],[2.7,.75],[3.2,1]],eyeSmile:[[0,0],[.5,.5],[2.7,.5],[3.2,0]],blush:[[0,0],[.8,1],[2.7,1],[3.2,0]],browAngle:[[0,0],[.5,-.6],[2.7,-.5],[3.2,0]],mouthForm:[[0,0],[.5,-.4],[3.2,0]],handAngle:[[0,0],[.8,4],[2.6,4],[3.2,0]]}},no:{label:"Shake head",dur:1.9,tracks:{angleX:[[0,0],[.2,13],[.45,-13],[.7,12],[.95,-10],[1.2,5],[1.5,0]],angleY:[[0,0],[.2,-3],[1.3,-3],[1.9,0]],bodyAngleX:[[0,0],[.3,1.5],[.6,-1.5],[.9,1],[1.3,0]],eyeOpen:[[0,1],[.15,0],[1.4,0],[1.9,1]],eyeSmile:[[0,0],[.15,1],[1.4,1],[1.9,0]],browAngle:[[0,0],[.2,-.5],[1.4,-.5],[1.9,0]]}},wink:{label:"Wink",dur:2,tracks:{angleZ:[[0,0],[.35,-13],[1.5,-12],[2,0]],angleX:[[0,0],[.35,9],[1.5,8],[2,0]],bodyAngleZ:[[0,0],[.5,-2],[1.5,-2],[2,0]],eyeOpenL:[[0,1],[.25,1],[.4,0],[1.4,0],[1.6,1]],eyeSmileL:[[0,0],[.3,1],[1.5,1],[1.7,0]],mouthOpen:[[0,0],[2,0]],mouthForm:[[0,0],[.35,-.8],[2,0]],blush:[[0,0],[.4,.5],[1.6,.5],[2,0]]}},greet:{label:"Greeting",dur:2.6,tracks:{angleY:[[0,0],[.7,-18],[1.2,-17],[1.9,2],[2.6,0]],bodyAngleX:[[0,0],[.8,2],[1.8,0]],bodyAngleZ:[[0,0],[.8,1.5],[2,0]],armAngle:[[0,0],[.8,3],[2,0]],eyeOpen:[[0,1],[.5,0],[1.4,0],[1.8,1]],eyeSmile:[[0,0],[.5,1],[1.6,1],[2.3,.4],[2.6,0]],mouthOpen:[[0,0],[1.6,0],[1.8,.3],[2.3,.2],[2.6,0]],mouthForm:[[0,0],[1.6,-.8],[2.6,-.3]],blush:[[0,0],[1.6,.3],[2.6,0]]}}},ti={lookAround:{label:"Look around",dur:5.2,idle:!0,tracks:{gazeX:[[0,0],[.25,-.85],[1.5,-.8],[1.8,.1],[2.1,.85],[3.4,.8],[3.7,0],[5.2,0]],gazeY:[[0,0],[.25,.15],[1.8,.25],[2.1,.1],[3.7,0],[5.2,0]],angleX:[[0,0],[.7,-20],[1.6,-18],[2.5,19],[3.5,17],[4.4,0],[5.2,0]],angleY:[[0,0],[.7,3],[1.8,5],[2.5,3],[4.4,0]],angleZ:[[0,0],[.8,4],[1.8,0],[2.6,-4],[4.4,0]],bodyAngleX:[[0,0],[1,-4],[2.8,4],[4.6,0]],bodyAngleZ:[[0,0],[1,1.5],[2.8,-1.5],[4.6,0]],handAngle:[[0,0],[1,-2],[2.8,2],[4.6,0]],browY:[[0,0],[.5,.35],[3.6,.3],[4.4,0]],breath:[[0,.2],[.6,.85],[3.6,.7],[4.6,0],[5.2,.1]]}},glance:{label:"Side glance",dur:4.6,idle:!0,tracks:{gazeX:[[0,0],[.18,.9],[2.6,.85],[2.9,.15],[3.2,0],[4.6,0]],gazeY:[[0,0],[.18,.4],[2.6,.35],[3.2,0]],angleX:[[0,0],[.6,13],[2.6,11],[3.6,0]],angleY:[[0,0],[.6,6],[2.6,5],[3.6,0]],angleZ:[[0,0],[.7,-5],[2.6,-4],[3.6,0]],bodyAngleX:[[0,0],[1,2.5],[2.8,2],[4,0]],eyeOpen:[[0,1],[.3,1.06],[2.5,1.05],[2.8,.85],[3.4,1]],browY:[[0,0],[.4,.4],[2.5,.35],[3.4,0]],browAngle:[[0,0],[.4,-.2],[2.5,-.2],[3.4,0]],breath:[[0,0],[.5,.6],[2.6,.55],[3.8,0],[4.6,.3]]}},sway:{label:"Sway",dur:7,idle:!0,tracks:{bodyAngleZ:[[0,0],[1.6,6],[3.4,-6],[5.2,5],[7,0]],bodyAngleX:[[0,0],[1.6,3],[3.4,-3],[5.2,2.5],[7,0]],angleZ:[[0,0],[1.8,-10],[3.6,10],[5.4,-8],[7,0]],angleX:[[0,0],[1.8,6],[3.6,-6],[5.4,5],[7,0]],angleY:[[0,0],[.9,3],[1.8,0],[2.7,3],[3.6,0],[4.5,3],[5.4,0],[7,0]],armAngle:[[0,0],[1.6,3],[3.4,-3],[5.2,2],[7,0]],handAngle:[[0,0],[1.8,-4],[3.6,4],[5.4,-3],[7,0]],gazeX:[[0,0],[1.8,-.3],[3.6,.3],[5.4,-.2],[7,0]],eyeOpen:[[0,1],[.8,.82],[6.2,.82],[7,1]],eyeSmile:[[0,0],[.8,.35],[6.2,.35],[7,0]],breath:[[0,0],[.9,1],[1.8,0],[2.7,1],[3.6,0],[4.5,1],[5.4,0],[6.3,.8],[7,0]]}},sigh:{label:"Sigh",dur:5.6,idle:!0,tracks:{breath:[[0,0],[1.3,1.25],[1.9,1.25],[3.6,0],[5.6,0]],angleY:[[0,0],[1.3,9],[1.9,9],[3.3,-9],[4.6,-6],[5.6,0]],angleZ:[[0,0],[1.3,-3],[3.3,5],[5.6,0]],bodyAngleX:[[0,0],[1.3,-2.5],[3.3,2.5],[5.6,0]],bodyAngleZ:[[0,0],[1.9,1],[3.3,-1.5],[5.6,0]],armAngle:[[0,0],[1.3,-2.5],[3.3,2],[5.6,0]],gazeY:[[0,0],[1.2,.4],[2,.3],[3.2,-.4],[4.8,-.2],[5.6,0]],eyeOpen:[[0,1],[1,.95],[1.9,.6],[3.4,.6],[4.6,.78],[5.6,1]],browY:[[0,0],[1.3,.35],[3.2,-.2],[5.6,0]],browAngle:[[0,0],[1.9,-.4],[4.6,-.35],[5.6,0]]}},doze:{label:"Drowsy",dur:7.2,idle:!0,tracks:{eyeOpen:[[0,1],[1.8,.78],[3.2,.62],[4.5,.55],[4.75,1.1],[5.6,1.05],[7.2,1]],angleY:[[0,0],[1.8,-6],[3.2,-9],[4.5,-17],[4.75,5],[5.6,2],[7.2,0]],angleZ:[[0,0],[2,4],[4.5,10],[4.75,-2],[7.2,0]],angleX:[[0,0],[4.5,-4],[4.75,3],[5.4,-6],[6.2,5],[7.2,0]],bodyAngleZ:[[0,0],[4.5,3],[4.8,-2],[7.2,0]],bodyAngleX:[[0,0],[4.5,2],[4.8,-1.5],[7.2,0]],armAngle:[[0,0],[4.5,3],[4.8,-2],[7.2,0]],handAngle:[[0,0],[4.5,5],[4.8,-1],[7.2,0]],gazeY:[[0,0],[4.5,-.4],[4.75,.2],[7.2,0]],gazeX:[[0,0],[4.8,0],[5.3,-.6],[6.1,.6],[6.8,0]],browY:[[0,0],[4.5,-.35],[4.75,.8],[5.8,.3],[7.2,0]],breath:[[0,0],[1.1,.7],[2.6,0],[3.8,.6],[4.5,.2],[4.8,1.1],[6,.2],[7.2,0]]}},stretch:{label:"Stretch",dur:6.2,idle:!0,tracks:{angleZ:[[0,0],[1.3,-22],[2.3,-21],[3.8,20],[4.8,19],[6.2,0]],angleY:[[0,0],[1.3,5],[2.3,7],[3.1,-3],[3.8,5],[4.8,6],[6.2,0]],angleX:[[0,0],[1.3,-5],[3.8,5],[6.2,0]],bodyAngleZ:[[0,0],[1.3,4],[3.8,-4],[6.2,0]],bodyAngleX:[[0,0],[1.3,-2],[3.8,2],[6.2,0]],armAngle:[[0,0],[1.3,2],[3.8,-2],[6.2,0]],eyeOpen:[[0,1],[.8,.62],[4.9,.62],[5.6,1]],browAngle:[[0,0],[1,-.3],[4.9,-.3],[5.8,0]],breath:[[0,0],[1.3,1.1],[2.3,.9],[3.1,.2],[3.8,1.1],[4.8,.9],[6.2,0]]}},lean:{label:"Peek",dur:4.8,idle:!0,tracks:{bodyAngleX:[[0,0],[.9,6],[3.4,6],[4.4,0]],bodyAngleZ:[[0,0],[.9,-3],[3.4,-3],[4.4,0]],angleX:[[0,0],[.9,9],[2,7],[2.6,10],[3.4,8],[4.4,0]],angleY:[[0,0],[.9,-6],[3.4,-5],[4.4,0]],angleZ:[[0,0],[.9,10],[2.2,12],[3.4,9],[4.4,0]],armAngle:[[0,0],[.9,-3],[3.4,-3],[4.4,0]],handAngle:[[0,0],[.9,3],[3.4,3],[4.4,0]],gazeY:[[0,0],[.6,.45],[3.4,.4],[4.2,0]],gazeX:[[0,0],[1.5,0],[1.8,-.3],[2.3,.2],[2.8,0],[4.2,0]],eyeOpen:[[0,1],[.6,1.1],[3.4,1.08],[4.2,1]],browY:[[0,0],[.6,.45],[3.4,.4],[4.2,0]],browAngle:[[0,0],[.6,-.3],[3.4,-.3],[4.2,0]],blush:[[0,0],[1.2,.25],[3.4,.25],[4.4,0]],breath:[[0,0],[.8,.8],[3.4,.6],[4.4,0],[4.8,.2]]}},hum:{label:"Listen",dur:5.6,idle:!0,tracks:{angleY:[[0,0],[.45,-5],[.9,2],[1.35,-5],[1.8,2],[2.25,-5],[2.7,2],[3.15,-5],[3.6,2],[4.05,-4],[4.8,0]],angleZ:[[0,0],[.9,8],[1.8,-8],[2.7,8],[3.6,-8],[4.6,0]],angleX:[[0,0],[.9,4],[1.8,-4],[2.7,4],[3.6,-4],[4.6,0]],bodyAngleZ:[[0,0],[.9,-3],[1.8,3],[2.7,-3],[3.6,3],[4.6,0]],bodyAngleX:[[0,0],[1.8,2],[3.6,-2],[4.8,0]],handAngle:[[0,0],[.9,3],[1.8,-3],[2.7,3],[3.6,-3],[4.6,0]],fingerTap:[[0,0],[.45,1],[.9,0],[1.35,1],[1.8,0],[2.25,1],[2.7,0],[3.15,1],[3.6,0],[5.6,0]],gazeX:[[0,0],[.9,.3],[1.8,-.3],[2.7,.3],[3.6,-.3],[4.6,0]],eyeOpen:[[0,1],[.4,.72],[4.6,.72],[5.3,1]],eyeSmile:[[0,0],[.4,.55],[4.6,.55],[5.3,0]],blush:[[0,0],[.8,.3],[4.6,.3],[5.6,0]],browY:[[0,0],[.5,.25],[4.6,.25],[5.4,0]],breath:[[0,0],[.9,.9],[1.8,.2],[2.7,.9],[3.6,.2],[4.6,.8],[5.6,0]]}},tap:{label:"Tap",dur:5,idle:!0,tracks:{gazeX:[[0,0],[.3,-.6],[2.2,-.5],[2.5,-.1],[2.8,-.6],[4.2,-.5],[4.7,0]],gazeY:[[0,0],[.3,.55],[4.2,.5],[4.7,0]],angleX:[[0,0],[.8,-11],[2.4,-9],[3,-12],[4.2,-10],[5,0]],angleY:[[0,0],[.8,8],[4.2,7],[5,0]],angleZ:[[0,0],[.8,6],[2.4,4],[3,7],[4.2,5],[5,0]],bodyAngleX:[[0,0],[1,-2],[4.2,-2],[5,0]],handAngle:[[0,0],[.8,3],[4.2,3],[5,0]],fingerTap:[[0,0],[.9,0],[1.05,1],[1.2,0],[1.4,1],[1.55,0],[1.75,1],[1.9,0],[2.6,0],[2.75,1],[2.9,0],[3.1,1],[3.25,0],[5,0]],browY:[[0,0],[.6,.3],[4.2,.25],[5,0]],browAngle:[[0,0],[.6,-.35],[4.2,-.3],[5,0]],eyeOpen:[[0,1],[.6,.9],[4.2,.9],[5,1]],breath:[[0,0],[.8,.7],[2.2,.4],[3.2,.8],[4.4,0],[5,.2]]}},readNote:{label:"Read script",dur:2.6,idle:!0,tracks:{gazeY:[[0,0],[.2,-.85],[1.5,-.8],[1.75,0],[2.6,0]],gazeX:[[0,0],[.2,-.15],[1.5,-.1],[1.75,0]],angleY:[[0,0],[.45,-9],[1.5,-8],[2,1],[2.6,0]],angleZ:[[0,0],[.5,2],[1.6,2],[2.6,0]],eyeOpen:[[0,1],[.3,.78],[1.5,.78],[1.75,1]],breath:[[0,.3],[.8,.5],[1.8,.2],[2.6,.4]]}},waiting:{label:"Fidget",dur:6.4,idle:!0,tracks:{bodyAngleZ:[[0,0],[.9,5],[2.4,4],[3.3,-5],[5.2,-4],[6.4,0]],bodyAngleX:[[0,0],[.9,3],[3.3,-3],[5.2,-2],[6.4,0]],angleZ:[[0,0],[1,-6],[2.4,-4],[3.4,6],[5.2,5],[6.4,0]],angleX:[[0,0],[1.2,-8],[2.2,2],[3.6,12],[5,10],[6.2,0]],angleY:[[0,0],[1.2,-3],[2.2,2],[3.6,-2],[6.2,0]],armAngle:[[0,0],[.9,3],[3.3,-3],[5.2,-2],[6.4,0]],handAngle:[[0,0],[1.2,3],[3.4,-3],[6.4,0]],fingerTap:[[0,0],[4.2,0],[4.35,1],[4.5,0],[4.7,1],[4.85,0],[6.4,0]],gazeX:[[0,0],[.9,-.7],[1.9,-.6],[2.1,0],[2.7,0],[2.9,.8],[5,.7],[5.4,0],[6.4,0]],gazeY:[[0,0],[.9,-.2],[2.1,0],[2.9,.3],[5.4,0]],eyeOpen:[[0,1],[2,1],[2.2,1.06],[2.8,1.05],[3.1,.85],[5.4,.85],[6.2,1]],browAngle:[[0,0],[.9,-.35],[2,-.35],[2.3,0],[3.1,-.4],[5.4,-.35],[6.4,0]],browY:[[0,0],[2.2,.4],[2.8,.35],[3.2,0],[6.4,0]],breath:[[0,.3],[.9,.8],[2,.3],[2.6,.9],[3.4,.2],[4.4,.8],[5.6,0],[6.4,.2]]}},spaceOut:{label:"Daydream",dur:7.4,idle:!0,tracks:{gazeX:[[0,0],[1.4,-.55],[4.8,-.6],[5.6,.1],[7,0]],gazeY:[[0,0],[1.4,.6],[4.8,.55],[5.6,0],[7,0]],angleX:[[0,0],[2,-9],[4.8,-10],[6,2],[7.4,0]],angleY:[[0,0],[2,7],[4.8,8],[6,-2],[7.4,0]],angleZ:[[0,0],[2,9],[4.8,11],[6,2],[7.4,0]],bodyAngleZ:[[0,0],[2.2,3],[4.8,3.5],[6.4,0]],bodyAngleX:[[0,0],[2.2,-2],[4.8,-2],[6.4,0]],handAngle:[[0,0],[2.2,4],[4.8,5],[6.4,0]],armAngle:[[0,0],[2.2,2],[4.8,2],[6.4,0]],eyeOpen:[[0,1],[1.4,.8],[3,.8],[3.35,.56],[3.8,.8],[4.8,.8],[5.6,1.04],[6.4,1]],browY:[[0,0],[1.6,.15],[4.8,.15],[5.6,.35],[6.6,0]],breath:[[0,0],[1.6,.9],[3.4,0],[5,.9],[6.2,.1],[7.4,0]]}}};function tp(e,t){if(t<=e[0][0])return e[0][1];let a=e.length-1;if(t>=e[a][0])return e[a][1];let n=0;for(;t>e[n+1][0];)n++;let[r,i]=e[n],[o,l]=e[n+1],h=u=>u<=0||u>=a?0:(e[u+1][1]-e[u-1][1])/(e[u+1][0]-e[u-1][0]),p=o-r,g=(t-r)/p,c=h(n)*p,d=h(n+1)*p,y=g*g,f=y*g;return(2*f-3*y+1)*i+(f-2*y+g)*c+(-2*f+3*y)*l+(f-y)*d}var un={a:{open:.9,form:0,label:"\u3042"},i:{open:.5,form:-.85,label:"\u3044"},u:{open:.4,form:.9,label:"\u3046"},e:{open:.62,form:-.4,label:"\u3048"},o:{open:.75,form:.6,label:"\u304A"},n:{open:0,form:null,label:"\u3093"}},ap={a:"\u3042\u304B\u3055\u305F\u306A\u306F\u307E\u3084\u3089\u308F\u304C\u3056\u3060\u3070\u3071\u3041",i:"\u3044\u304D\u3057\u3061\u306B\u3072\u307F\u308A\u304E\u3058\u3062\u3073\u3074\u3043",u:"\u3046\u304F\u3059\u3064\u306C\u3075\u3080\u3086\u308B\u3050\u305A\u3065\u3076\u3077\u3045\u3094",e:"\u3048\u3051\u305B\u3066\u306D\u3078\u3081\u308C\u3052\u305C\u3067\u3079\u307A\u3047",o:"\u304A\u3053\u305D\u3068\u306E\u307B\u3082\u3088\u308D\u3092\u3054\u305E\u3069\u307C\u307D\u3049"},Jo={};for(let[e,t]of Object.entries(ap))for(let a of t)Jo[a]=e;var np=new Set([..."\u307E\u307F\u3080\u3081\u3082\u3070\u3073\u3076\u3079\u307C\u3071\u3074\u3077\u307A\u307D"]),rp=new Set([..."\u3042\u3044\u3046\u3048\u304A\u3041\u3043\u3045\u3047\u3049"]),Io={\u3083:"a",\u3085:"u",\u3087:"o"},ip=new Set([..."\u3001\u3002\uFF0C\uFF0E,.\uFF01\uFF1F!? \u3000\u2026"]),op=e=>e.replace(/[ァ-ヶ]/g,t=>String.fromCharCode(t.charCodeAt(0)-96));function sp(e,t=.14){let a=[];for(let n of op(e)){let r=a[a.length-1];if(Io[n]&&r){r.vowel=Io[n];continue}if(n==="\u30FC"&&r){r.dur+=t;continue}if(n==="\u3063"){a.push({vowel:"n",dur:t*.8,onset:null});continue}if(n==="\u3093"){a.push({vowel:"n",dur:t,onset:null});continue}if(ip.has(n)){a.push({vowel:"n",dur:t*2.2,onset:null});continue}let i=Jo[n];i&&a.push({vowel:i,dur:t,onset:np.has(n)?"lips":rp.has(n)?null:"consonant"})}return a}function lp(e,t,a=.5){if(a!==.5)return pp(e,t,a);let n=0;for(let r of e){if(t<n+r.dur){let i=(t-n)/r.dur,o=un[r.vowel],l=r.onset==="lips"?.05:r.onset==="consonant"?.45:1,h=i<.35?l+(1-l)*(i/.35):1;return{open:o.open*h,form:o.form,vowel:r.vowel}}n+=r.dur}return null}function pp(e,t,a){let n=a<.5?(.5-a)*.72:0,r=0,i=0,o=null;for(let l of e){let h=l.vowel;if(l.vowel==="n"?n&&l.dur<=.2&&o?h=o:(i=0,o=null):((!o||i>=n)&&(o=l.vowel,i=0),i+=l.dur,n&&(h=o)),t<r+l.dur){let p=un[h],g=l.onset==="lips"?.05:l.onset==="consonant"?.45:1,c=a<.5?1-(1-g)*a*2:g*(2-a*2),d=Math.min(l.dur*.35,.05),y=(t-r)/d;return{open:p.open*(y<1?c+(1-c)*y:1),form:p.form,vowel:h}}r+=l.dur}return null}var zr={...ei,...ti},Do={amp:1,stiff:1.8},cp=/^(angle|bodyAngle|armAngle|handAngle)/,dp=new Set(["eyeOpen","eyeOpenL","eyeSmileL","eyeSmile","mouthOpen","mouthForm","blush","browY","browAngle"]),Gn=(e,t,a)=>{let n=Math.min(1,Math.max(0,(a-e)/(t-e)));return n*n*(3-2*n)};function $o(e,t){let a=Math.floor(e),n=e-a,r=o=>{let l=Math.sin((o+t*57.3)*127.1)*43758.5453;return l-Math.floor(l)},i=n*n*(3-2*n);return(r(a)*(1-i)+r(a+1)*i)*2-1}var ra=(e,t)=>$o(e,t)*.7+$o(e*2.3,t+9)*.3,It=(e,t,a)=>Math.max(t,Math.min(a,e)),Qo={normal:{label:"Neutral",p:{}},smile:{label:"Smile",p:{eyeOpen:0,eyeSmile:1,blush:.35,browY:.2}},shy:{label:"Blush",p:{eyeOpen:.78,eyeSmile:.5,blush:1,browAngle:-.5,browY:-.1,glance:[.7,.35]}},jito:{label:"Half-lidded",p:{eyeOpen:.5,browY:-.5,browAngle:.6}},surprise:{label:"Surprise",p:{eyeOpen:1.22,browY:1,mouthOpen:.6,mouthForm:.6}},wink:{label:"Wink",p:{eyeOpenL:0,eyeSmileL:1,blush:.3}},happyTalk:{label:"happy",p:{eyeOpen:.8,eyeSmile:.45,blush:.35,browY:.25,mouthForm:-.5}},sadTalk:{label:"sad",p:{eyeOpen:.78,browAngle:-.8,browY:-.2,mouthForm:.3,glance:[0,-.35]}},angryTalk:{label:"angry",p:{eyeOpen:.72,browAngle:.85,browY:-.55,mouthForm:.2}},surprisedTalk:{label:"surprised",p:{eyeOpen:1.18,browY:.9,mouthForm:.9}},relaxedTalk:{label:"relaxed",p:{eyeOpen:.82,eyeSmile:.35,blush:.15,browY:.1}}},No={happy:["happyTalk","nod"],sad:["sadTalk","sigh"],angry:["angryTalk","no"],surprised:["surprisedTalk","surprise"],relaxed:["relaxedTalk","sway"],neutral:["normal",null]},gp={gazeX:[260,.9],gazeY:[260,.9],angleX:[55,.72],angleY:[55,.72],angleZ:[45,.75],bodyAngleX:[14,.9],bodyAngleZ:[12,.9],weightShift:[14,.9],armAngle:[20,.85],handAngle:[30,.8]};function up(e){let t=(e+.45)%5,a=t<2.5?-.7:.7,n=-a,r=t%2.5;if(r>=.9)return n;let i=r/.9,o=i*i*i*(10+i*(-15+6*i));return a+(n-a)*o}var Wr=class{constructor(t,a=!1,n=null){this.armRig=n,this.armFollow=0,this.armVelocity=0,this.planted=a,this.mode="auto",this.P=Object.fromEntries(Un.map(r=>[r.id,r.def])),this.manual={...this.P},this.cur={...this.P},this.vel=Object.fromEntries(Un.map(r=>[r.id,0])),this.expr="normal",this.exprMix={},this.t=0,this.blink={t:0,start:1.5,double:!1},this.gaze={x:0,y:0,next:0},this.tap={next:4,until:-1},this.pointer=null,this.faceCenter=[...t],this.lipOpen=null,this.lipForm=0,this.speaking=!1,this.voice=0,this.mouth=0,this.vowel="a",this.vowelForm=0,this.lipSync=Bo(),this.lipMotion=zo(this.lipSync),this.syllableArmed=!0,this.voicePeak=0,this.voiceTrough=0,this.kana=null,this.lipHold=null,this.emotionUntil=0,this.talkGain=1,this.play=null,this.autoMotion=!0,this.nextAuto=14,this.autoIdle=!0,this.nextIdle=3,this.lastAuto=null,this.onMotion=null}setExpression(t){this.expr=t}hasMotion(t){return t in zr}setVoiceLevel(t){this.voice=Math.min(1,Math.max(0,Number(t)||0))}setLipSync(t){this.lipSync=Bo(t,this.lipSync),this.lipMotion=zo(this.lipSync)}setSpeaking(t){t!==this.speaking&&(this.speaking=!!t,t||(this.emotionUntil=this.t+1.2,this.voice=0))}setEmotion(t,{playMotion:a=!0}={}){let n=No[t]??No.neutral;this.expr=n[0],this.emotionUntil=1/0,n[1]&&a&&this.playMotion(n[1])}speakKana(t,{speed:a,loop:n=!1}={}){this.lipHold=null;let r=sp(t,a===void 0?.14:1/It(Number(a)||7,4,12));this.kana=r.length?{moras:r,t:0,loop:n,duration:r.reduce((i,o)=>i+o.dur,0)}:null}holdMouth(t){this.kana=null,this.lipHold=Object.hasOwn(un,t)?t:null}stopLipSync(){this.kana=null,this.lipHold=null,this.lipOpen=null,this.mouth=0}getLipSyncState(){return{active:this.kana!==null||this.lipHold!==null,open:this.P.mouthOpen,form:this.P.mouthForm}}speechMouth(t){if(this.kana||this.lipHold){let d;if(this.lipHold?d=un[this.lipHold]:(this.kana.t+=t,this.kana.loop&&(this.kana.t%=this.kana.duration),d=lp(this.kana.moras,this.kana.t,this.lipSync.granularity)),!d)return this.kana=null,this.mouth>.01?[this.mouth*=this.lipSync.closeSpeed===.5?.6:Math.exp(-t*this.lipMotion.kanaRelease),this.vowelForm]:null;let y=this.lipMotion.openness===1?d.open:Math.min(1,d.open*this.lipMotion.openness),f=y>this.mouth?1-Math.exp(-t*30):1-Math.exp(-t*this.lipMotion.kanaRelease);return this.mouth+=(y-this.mouth)*f,d.form!==null&&(this.vowelForm=d.form),[this.mouth,this.vowelForm]}let a=this.speaking?this.voice:0,n=1-Math.exp(-t*this.lipMotion.relax);this.voicePeak=a>this.voicePeak?a:this.voicePeak+(a-this.voicePeak)*n,this.voiceTrough=a<this.voiceTrough?a:this.voiceTrough+(a-this.voiceTrough)*n;let r=Math.max(this.voicePeak,.05);if(a<r*this.lipMotion.arm)this.syllableArmed=!0;else if(this.syllableArmed&&a>r*this.lipMotion.trigger&&a>.1){this.syllableArmed=!1;let d=Math.random();this.vowel=d<.4?"a":d<.58?"o":d<.74?"e":d<.88?"i":"u"}let i=this.voicePeak-this.voiceTrough,o=i<r*this.lipMotion.range?1:Math.max(0,(a-this.voiceTrough)/i),l=un[this.vowel??"a"],h=Math.min(1,Math.pow(a,.7)*1.15)*Math.pow(o,this.lipMotion.risePower),p=this.speaking?Math.min(.95,h)*(.45+.55*l.open/.9):0,g=this.lipMotion.openness===1?p:Math.min(1,p*this.lipMotion.openness),c=g>this.mouth?1-Math.exp(-t*40):1-Math.exp(-t*this.lipMotion.audioRelease);return this.mouth+=(g-this.mouth)*c,this.speaking&&(this.vowelForm=l.form),this.speaking||this.mouth>.01?[this.mouth,this.vowelForm]:null}breathValue(t){this.breathPhase=(this.breathPhase??0)+t/(this.breathPeriod??3.8),this.breathPhase>=1&&(this.breathPhase-=1,this.breathPeriod=3.2+Math.random()*1.4);let a=this.breathPhase;return a<.4?Gn(0,.4,a):a<.88?1-Gn(.4,.88,a):0}playRandom(t){let a=t.filter(n=>n!==this.lastAuto);this.playMotion(a[Math.floor(Math.random()*a.length)])}playMotion(t){this.lastAuto=t,this.play={id:t,t:0},this.onMotion?.(t)}blinkValue(t){let a=this.blink;if(a.t+=t,a.t<a.start)return 1;let n=(a.t-a.start)/.17;return n>=1?(a.double?(a.double=!1,a.start=a.t+.07):(a.start=a.t+1.8+Math.random()*4.2,a.double=Math.random()<.18),1):n<.45?1-n/.45:(n-.45)/.55}update(t){this.t+=t;let a=this.t,n={};for(let f of Un)n[f.id]=f.def;if(this.mode==="manual")Object.assign(n,this.manual);else if(this.mode==="auto"){if(n.angleX=ra(a*.18,1)*10+this.gaze.x*11,n.angleY=ra(a*.15,2)*6-1+this.gaze.y*7,n.angleZ=ra(a*.12,3)*10,n.bodyAngleX=ra(a*.1,4)*5*(this.planted?.35:1),n.bodyAngleZ=ra(a*.09,5)*4*(this.planted?.35:1),n.weightShift=this.planted?up(a):.7*Math.sin(a*Math.PI*2/5),n.armAngle=ra(a*.14,6)*5,n.handAngle=ra(a*.21,7)*5,a>this.gaze.next){let f=Math.random();this.gaze.x=f<.45?0:(Math.random()*2-1)*.8,this.gaze.y=f<.45?0:(Math.random()*2-1)*.5,this.gaze.next=a+.8+Math.random()*2.5}if(n.gazeX=this.gaze.x+n.angleX/60,n.gazeY=this.gaze.y+n.angleY/60,a>this.tap.next&&(this.tap.until=a+1.1,this.tap.next=a+5+Math.random()*6),this.speaking){this.nextIdle=Math.max(this.nextIdle,a+2.5),this.nextAuto=Math.max(this.nextAuto,a+6);let f=this.talkGain;this.talkNod=(this.talkNod??0)+(this.voice*7*f-(this.talkNod??0))*Math.min(1,t*6),n.angleY-=this.talkNod,n.angleX+=ra(a*.6,11)*5*f,n.angleZ+=ra(a*.5,12)*4*f}!this.speaking&&a>this.emotionUntil&&(this.expr="normal",this.emotionUntil=1/0),this.speaking||(!this.play&&this.autoMotion&&a>this.nextAuto?(this.playRandom(Object.keys(ei).filter(f=>f!=="surprise")),this.nextAuto=a+15+Math.random()*10,this.nextIdle=Math.max(this.nextIdle,a+5)):!this.play&&this.autoIdle&&a>this.nextIdle&&(this.playRandom(Object.keys(ti)),this.nextIdle=a+5+Math.random()*5))}else if(this.mode==="mouse"&&this.pointer){let f=(this.pointer[0]-this.faceCenter[0])/500,u=(this.pointer[1]-this.faceCenter[1])/500;n.angleX=It(f*30,-30,30),n.angleY=It(-u*30,-30,30),n.angleZ=It(-f*u*25,-12,12),n.bodyAngleX=It(f*10,-10,10)*.6,n.gazeX=It(f*1.4,-1,1),n.gazeY=It(-u*1.4,-1,1),n.handAngle=It(f*4,-5,5)}this.mode!=="manual"&&(n.breath=this.breathValue(t),a<this.tap.until&&(n.fingerTap=Math.max(0,Math.sin((this.tap.until-a)*Math.PI*3.6))**2));let r=null,i=0;if(this.play){let f=zr[this.play.id];if(this.play.t+=t,this.play.t>=f.dur)this.play=null,this.onMotion?.(null);else{r={};for(let[u,b]of Object.entries(f.tracks))r[u]=tp(b,this.play.t)*(f.idle&&cp.test(u)?Do.amp:1);i=Gn(0,.15,this.play.t)*(1-Gn(f.dur-.25,f.dur,this.play.t));for(let[u,b]of Object.entries(r))ep.has(u)?n[u]+=b:u==="breath"?n[u]+=(b-n[u])*i:dp.has(u)||(n[u]=Math.max(n[u],Math.max(0,b)))}}if(this.mode!=="manual"&&(n.angleY+=n.breath*1.6),this.armRig?.arms&&this.mode!=="manual"){let{arms:f,body:u,legs:b}=this.armRig,v=-n.bodyAngleZ/10*u.maxRoll+(b?b.tilt*(1-(b.spine??.7))*n.weightShift:0),s=It(t,0,.05),m=Math.ceil(s*240);for(let M=0;M<m;M++){let B=s/m;this.armVelocity+=(100*(-v*.65-this.armFollow)-18*this.armVelocity)*B,this.armFollow+=this.armVelocity*B}let k=(f.swing??gn.swing)*Math.PI/180,x=f.inward??gn.inward;for(let[M,B]of[["L",1],["R",-1]]){let q=B*this.armFollow,ae=k*(q<0?x:1);n[`armSwing${M}`]=It((ae>0?q/ae:0)+(n.breath-.5)*.06,-1,1),n[`elbowBend${M}`]=n.breath*.025}}let o=Qo[this.expr].p,l=["eyeOpen","eyeOpenL","eyeSmileL","eyeSmile","mouthOpen","mouthForm","blush","browY","browAngle","gx","gy"],h={eyeOpen:o.eyeOpen??1,eyeOpenL:o.eyeOpenL??o.eyeOpen??1,eyeSmileL:o.eyeSmileL??o.eyeSmile??0,eyeSmile:o.eyeSmile??0,mouthOpen:o.mouthOpen??0,mouthForm:o.mouthForm??0,blush:o.blush??0,browY:o.browY??0,browAngle:o.browAngle??0,gx:o.glance?.[0]??0,gy:o.glance?.[1]??0},p=1-Math.exp(-t*9);for(let f of l)this.exprMix[f]===void 0&&(this.exprMix[f]=h[f]),this.exprMix[f]+=(h[f]-this.exprMix[f])*p;let g=this.exprMix,c={};for(let f of Un){let u=f.id;if(this.mode==="manual"&&!r){c[u]=n[u],this.cur[u]=n[u],this.vel[u]=0;continue}let[b,v]=gp[u]??[120,.95];r&&/^angle|^body/.test(u)&&(zr[this.play?.id??""]?.idle?(b*=Do.stiff,v=.8):/^angle/.test(u)&&(b*=4.5,v=.75));let s=2*Math.sqrt(b)*v;this.vel[u]+=(b*(n[u]-this.cur[u])-s*this.vel[u])*t,this.cur[u]+=this.vel[u]*t,c[u]=this.cur[u]}let d=1;if(this.mode!=="manual"?(d=this.blinkValue(t),c.eyeROpen=g.eyeOpen*d,c.eyeLOpen=g.eyeOpenL*d,c.eyeSmile=g.eyeSmile,c.eyeSmileL=g.eyeSmileL,c.mouthOpen=g.mouthOpen,c.mouthForm=g.mouthForm,c.blush=g.blush,c.browY=g.browY+(c.angleY>0?c.angleY/60:0)-(1-d)*.18,c.browAngle=g.browAngle,c.gazeX=It(c.gazeX+g.gx,-1,1),c.gazeY=It(c.gazeY+g.gy,-1,1)):c.eyeSmileL=c.eyeSmile,r){let f=(b,v)=>{c[b]+=(v-c[b])*i},u=b=>Math.min(1.3,Math.max(0,b));"eyeOpen"in r&&(f("eyeROpen",u(r.eyeOpen)*d),"eyeOpenL"in r||f("eyeLOpen",u(r.eyeOpen)*d)),"eyeOpenL"in r&&f("eyeLOpen",u(r.eyeOpenL)*d),"eyeSmile"in r&&(f("eyeSmile",r.eyeSmile),"eyeSmileL"in r||f("eyeSmileL",r.eyeSmile)),"eyeSmileL"in r&&f("eyeSmileL",r.eyeSmileL);for(let b of["mouthOpen","mouthForm","blush","browY","browAngle"])b in r&&f(b,b==="mouthOpen"||b==="blush"?Math.max(0,r[b]):r[b])}let y=this.speechMouth(t);return y?(this.lipOpen=y[0],this.lipForm=y[1]):this.lipOpen!==null&&!this.speaking&&!this.kana&&(this.lipOpen=null),this.lipOpen!==null&&(c.mouthOpen=Math.max(c.mouthOpen*.3,this.lipOpen),c.mouthForm=It(this.lipForm,-1,1)),this.P=c,c}},Kn={neutral:"normal",smile:"smile",shy:"shy",surprise:"surprise",halfLidded:"jito",angry:"angryTalk",sad:"sadTalk",wink:"wink"},fp={sad:{pitch:-6,gy:-.45}},pn=(e,t,a)=>Math.max(t,Math.min(a,e)),cn=Object.freeze({eyeOpen:1,eyeOpenL:1,eyeSmile:0,eyeSmileL:0,blush:0,browY:0,browAngle:0,mouthOpen:0,mouthForm:0,gx:0,gy:0,pitch:0});function hp(e,t={}){let a=Qo[Kn[e]]?.p??{},n=fp[e]??{},r=e==="neutral"?void 0:t[e]?.mouthOpen;return{eyeOpen:a.eyeOpen??1,eyeOpenL:a.eyeOpenL??a.eyeOpen??1,eyeSmile:a.eyeSmile??0,eyeSmileL:a.eyeSmileL??a.eyeSmile??0,blush:a.blush??0,browY:a.browY??0,browAngle:a.browAngle??0,mouthOpen:r??a.mouthOpen??0,mouthForm:a.mouthForm??0,gx:a.glance?.[0]??0,gy:n.gy??a.glance?.[1]??0,pitch:n.pitch??0}}function mp(e,t){let a={...e};return a.eyeROpen=(e.eyeROpen??1)*t.eyeOpen,a.eyeLOpen=(e.eyeLOpen??1)*t.eyeOpenL,a.eyeSmile=Math.max(e.eyeSmile??0,t.eyeSmile),a.eyeSmileL=Math.max(e.eyeSmileL??e.eyeSmile??0,t.eyeSmileL),a.blush=Math.max(e.blush??0,t.blush),a.browY=pn((e.browY??0)+t.browY,-1,1),a.browAngle=pn((e.browAngle??0)+t.browAngle,-1,1),a.mouthOpen=Math.max(e.mouthOpen??0,t.mouthOpen),t.mouthOpen>(e.mouthOpen??0)&&(a.mouthForm=t.mouthForm),a.gazeX=pn((e.gazeX??0)+t.gx,-1,1),a.gazeY=pn((e.gazeY??0)+t.gy,-1,1),a.angleY=pn((e.angleY??0)+t.pitch,-30,30),a}var Vr=class{name="neutral";mix={...cn};constructor(t={}){this.settings=t}set(t){this.name=Object.hasOwn(Kn,t)?t:"neutral"}get active(){return this.name!=="neutral"||Object.keys(cn).some(t=>Math.abs(this.mix[t]-cn[t])>.001)}apply(t,a){if(!this.active)return this.mix={...cn},t;let n=hp(this.name,this.settings),r=1-Math.exp(-Math.max(0,a)*12);for(let i of Object.keys(cn))this.mix[i]+=(n[i]-this.mix[i])*r;return mp(t,this.mix)}},jo=e=>!!e&&typeof e=="object"&&!Array.isArray(e);function ai(e){if(!jo(e))throw new TypeError("expressions: expected an object");let t={};for(let[a,n]of Object.entries(e)){if(a==="neutral"||!Object.hasOwn(Kn,a))continue;if(!jo(n))throw new TypeError(`expressions.${a}: expected an object`);let r={},i=n.mouthOpen;if(i!==void 0){if(typeof i!="number"||!Number.isFinite(i)||i<0||i>1)throw new RangeError(`expressions.${a}.mouthOpen: expected 0\u20131`);r.mouthOpen=i}t[a]=r}return t}function bp(e={},t={}){let a={};for(let n of new Set([...Object.keys(e),...Object.keys(t)]))a[n]={...e[n],...t[n]};return a}var qo=["ball","low","crease","lash"],Ir=new Map,Dr=new Map;async function $r(e){return Dr.has(e)||Dr.set(e,fetch(e).then(t=>{if(!t.ok)throw new Error(`failed to load ${e}`);return t.json()})),Dr.get(e)}function Nr(e){if(Ir.has(e))return Ir.get(e);let t=new Promise((a,n)=>{let r=new Image;r.onload=()=>a(r),r.onerror=()=>n(new Error(`failed to load ${e}`)),r.src=e});return Ir.set(e,t),t}function es(e,t){let a=document.createElement("canvas");a.width=e.width,a.height=e.height;let n=a.getContext("2d");n.drawImage(e,0,0);let r=n.getImageData(0,0,a.width,a.height).data,i=new Uint8Array(a.width*a.height);for(let o=0;o<i.length;o++)i[o]=r[o*4+t];return i}var ka=e=>es(e,3);function yp(e,[t,a,n,r]){let i=document.createElement("canvas");return i.width=n,i.height=r,i.getContext("2d").drawImage(e,t,a,n,r,0,0,n,r),i}function vp(e,t){let[a,n]=e.t.pivot,r=e.dir,i=e.pts,o=(y,f,u)=>{let b=Math.min(1,Math.max(0,(u-y)/(f-y)));return b*b*(3-2*b)},l=Math.cos(e.phi[0]),h=Math.sin(e.phi[0]),p=Math.cos(e.phi[1]),g=Math.sin(e.phi[1]),c=t.rest,d=t.pos;for(let y=0;y<c.length;y+=2){let f=c[y]-a,u=c[y+1]-n,b=f*r[0]+u*r[1],v=i[0][0]+f*l-u*h,s=i[0][1]+f*h+u*l,m=f-r[0]*e.L1,k=u-r[1]*e.L1,x=i[1][0]+m*p-k*g,M=i[1][1]+m*g+k*p,B=o(e.L1*.55,e.L1*1.35,b);d[y]=v+(x-v)*B,d[y+1]=s+(M-s)*B}}async function xp(e,t){if(!t.assets&&t.assetsBase===void 0)throw new Error("createMeshAvatar requires assets or assetsBase.");let a=t.rig,n=_l(a),{IMG:r,EYES:i,baseWeights:o,deformBase:l,eyePartY:h,eyePartAlpha:p,handWeights:g,handFrame:c,deformHand:d,TASSELS:y}=n,{Renderer:f,buildGrid:u}=ql(n,a),{Physics:b}=Yl(n,a),{Cloth:v}=Vl(n,a),s=a.cloth??[],{createSprites:m}=Zl(n,a),k=(t.assetsBase??"").replace(/\/?$/,"/"),x=(T,C)=>{if(t.assets){if(!t.assets[T])throw new Error(`Missing project asset: ${T}`);return t.assets[T]}return`${k}${T}${C===void 0?"":`?b=${C}`}`},M=await $r(x("layers.json")),B=[s.length?"base_cloth":"base",...a.hand?["hand"]:[],...y.map(T=>T.name),...s.map(T=>`cloth_${T.name}`),...[0,1].flatMap(T=>qo.map(C=>`eye${T}_${C}`)),"hairmask"],q=Object.fromEntries(await Promise.all(B.map(async T=>[T,await Nr(x(`${T}.png`,M.build))])));s.length&&(q.base=q.base_cloth);let ae=es(q.hairmask,0),R=(T,C)=>ae[Math.min(r.h-1,Math.max(0,Math.round(C)))*r.w+Math.min(r.w-1,Math.max(0,Math.round(T)))]/255,H=new f(e,{padTop:t.padTop??a.view.padTop,padSide:t.padSide??a.view.padSide,fit:t.fit}),w={base:[0,0,r.w,r.h],...M.layers},j=new v,O=T=>{let C=`cloth_${T.name}`,G=u(w[C],a.mesh.clothCell??8,ka(q[C]),q[C].width);j.attach(T.name,G),H.addLayer(C,q[C],G)};s.filter(T=>T.behind).forEach(O);let Y=u(w.base,a.mesh.baseCell,ka(q.base),q.base.width,a.mesh.fine),V=[];for(let T=0;T<Y.rest.length/2;T++){let C=Y.rest[T*2],G=Y.rest[T*2+1];V.push(o(C,G,R(C,G)))}H.addLayer("base",q.base,Y,{face:!0});let Q=[];i.forEach((T,C)=>{for(let G of qo){let oe=`eye${C}_${G}`,ge=u(w[oe],G==="ball"?a.mesh.eyeBallCell:a.mesh.eyeCell,ka(q[oe]),q[oe].width),me=[];for(let be=0;be<ge.rest.length/2;be++)me.push(o(ge.rest[be*2],ge.rest[be*2+1],0));let xe=H.addLayer(oe,q[oe],ge,{eyeBall:G==="ball"?C:void 0});Q.push({e:T,eye:C,part:G,mesh:ge,W:me,layer:xe})}});let re=null;try{{let T=await $r(x("sprites/sprites.json")),C=Object.fromEntries(await Promise.all(Object.keys(T.layers).map(async G=>[G,await Nr(x(`sprites/${G}.png`,T.build))])));re=m(H,T,C,u,ka)}}catch(T){console.warn("eye / mouth sprites not loaded:",T)}s.filter(T=>!T.behind).forEach(O);let F=null;try{let T=await $r(x("overlays/overlays.json")),C=Object.fromEntries(await Promise.all(T.overlays.map(async G=>[G.name,await Nr(x(`overlays/${G.file}`))])));F=Ql(H,T,C,u,ka,o,a.mesh.spriteCell,r.w,r.h,yp)}catch(T){t.assets?.["overlays/overlays.json"]&&console.warn("overlay layers not loaded:",T)}let K=y.map(T=>{let C=u(w[T.name],a.mesh.tasselCell,ka(q[T.name]),q[T.name].width);return H.addLayer(T.name,q[T.name],C)}),N=a.hand?u(w.hand,a.mesh.handCell,ka(q.hand),q.hand.width):{rest:[],pos:[]},I=[];for(let T=0;T<N.rest.length/2;T++)I.push(g(N.rest[T*2],N.rest[T*2+1]));a.hand&&H.addLayer("hand",q.hand,N);let U=new b,X=new Wr(a.view.gazeCenter??[a.head.cx,a.head.cy],!!a.legs,a.arms?a:null);t.lipSync!==void 0&&X.setLipSync(t.lipSync);let W=new Set;X.onMotion=T=>{for(let C of W)C(T)};let J={},le=1,de={},D={},A=new Vr(t.expressions===void 0?void 0:ai(t.expressions)),E=!0,_=[0,0];function L(T){let C={...X.update(T)};for(let[ge,me]of Object.entries(J)){let xe=le*(de[ge]??1);C[ge]=xe===1?me:(C[ge]??0)+(me-(C[ge]??0))*xe}X.lipOpen!==null&&(C.mouthOpen=X.P.mouthOpen,(!t.preserveMouthForm||J.mouthForm===void 0)&&(C.mouthForm=X.P.mouthForm));let G=A.apply(C,T),oe=E?G:C;return D=oe,oe}function z(T){let C=L(T),G=U.step(C,T),oe=Y.pos,ge=Y.rest;for(let ee=0;ee<V.length;ee++)l(ge[ee*2],ge[ee*2+1],V[ee],C,G,_),oe[ee*2]=_[0],oe[ee*2+1]=_[1];let me=(ee,he)=>re?.eyesDrawn[he]?1:ee;for(let ee of Q){let he=me(ee.eye===0?C.eyeROpen:C.eyeLOpen,ee.eye),we=ee.eye===0?C.eyeSmile:C.eyeSmileL??C.eyeSmile;ee.layer.alpha=p(ee.part,he,we);let Me=ee.mesh.rest,De=ee.mesh.pos;for(let qe=0;qe<ee.W.length;qe++){let Ze=Me[qe*2],nt=Me[qe*2+1];l(Ze,h(ee.e,ee.part,Ze,nt,he,we),ee.W[qe],C,G,_),De[qe*2]=_[0],De[qe*2+1]=_[1]}}let xe=re?.update(C,G,T,Kl(A.name,X.mode==="manual"?null:X.expr));if(xe)for(let ee of Q)xe.eyes[ee.eye]&&(ee.layer.alpha=0);F?.update(C,G,l,_);let be=N.pos,Re=N.rest,He=c(C);for(let ee=0;ee<I.length;ee++)d(Re[ee*2],Re[ee*2+1],I[ee],C,He,_),be[ee*2]=_[0],be[ee*2+1]=_[1];U.chains.forEach((ee,he)=>vp(ee,K[he].mesh)),s.length&&(j.step(C,T,G),j.deform());let Te=a.view.irisTravel??7;H.draw({angleX:C.angleX,angleY:C.angleY,angleZ:C.angleZ,eyes:[me(C.eyeROpen,0),C.eyeSmile,C.gazeX*Te,-C.gazeY*Te*.6,me(C.eyeLOpen,1),C.eyeSmileL??C.eyeSmile,C.gazeX*Te*.85,-C.gazeY*Te*.6],mouthOpen:xe?.mouthDrawn?0:C.mouthOpen,mouthForm:C.mouthForm,cheek:C.blush,showMesh:!1,originalAlpha:0,joints:[]})}let te=0,P=performance.now(),ne=!1,ie=T=>{let C=Math.min(.05,(T-P)/1e3);P=T,z(C),te=requestAnimationFrame(ie)};return t.manual||(te=requestAnimationFrame(ie)),{motions:[...Object.entries(ei).map(([T,C])=>({id:T,label:C.label,idle:!1})),...Object.entries(ti).map(([T,C])=>({id:T,label:C.label,idle:!0}))],setParameters(T,C=1,G={}){J={...T},le=Math.min(1,Math.max(0,Number(C)||0)),de=Object.fromEntries(Object.entries(G??{}).map(([oe,ge])=>[oe,Math.min(1,Math.max(0,Number(ge)||0))]))},getParameters(){return{...D}},setVoiceLevel(T){X.setVoiceLevel(T)},setLipSync(T){X.setLipSync(T)},setSpeaking(T){X.setSpeaking(T)},setEmotion(T,C){X.setEmotion(T,C)},setExpression(T,{parameters:C=!0}={}){A.set(T),E=C},setOverlays(T){F?.set(T)},getExpression(){return{name:A.name,active:A.active}},setTalkGain(T){X.talkGain=Math.max(0,Number(T)||0)},play(T){X.hasMotion(T)&&X.playMotion(T)},speakKana(T,C){X.speakKana(String(T??""),C)},holdMouth(T){X.holdMouth(T)},stopLipSync(){X.stopLipSync()},getLipSyncState(){return X.getLipSyncState()},setAutoIdle(T){X.autoIdle=!!T},setLighting(T){H.setLighting(T)},getLightingStats(){return{...H.lightingStats}},setAutoMotion(T){X.autoMotion=!!T},setSwayGain(T){U.gain=T,j.gain=T},setClothTuning(T,C){j.setTuning(T,C)},onMotion(T){return W.add(T),()=>W.delete(T)},advance(T,C=60){if(!ne)if(T===0)z(0);else for(let G=0;G<Math.round(T*C);G++)z(1/C)},advanceParameters(T){ne||L(T)},destroy(){ne||(ne=!0,cancelAnimationFrame(te),W.clear(),H.destroy())}}}var Fc=Object.keys(Kn);async function wp(e,t){return xp(e,{...t,rig:Jr(t.rig)})}function Jn(e){if(!e||typeof e!="object"||Array.isArray(e))throw new Error("avatar.json: expected an object");let t=e,a=[];t.format!=="mesh-avatar"&&a.push('avatar.json.format: expected "mesh-avatar"'),t.version!==1&&a.push(`avatar.json.version: unsupported version ${JSON.stringify(t.version)??"missing"} (expected 1)`),(typeof t.name!="string"||!t.name.trim())&&a.push("avatar.json.name: expected a non-empty string");let n={format:"mesh-avatar",version:1,name:t.name};for(let r of["author","license","thumbnail","source"])t[r]!==void 0&&(typeof t[r]!="string"?a.push(`avatar.json.${r}: expected a string`):n[r]=t[r]);if(t.studio!==void 0){let r=t.studio;!r||typeof r!="object"||Array.isArray(r)||!("version"in r)||typeof r.version!="string"||!r.version.trim()?a.push("avatar.json.studio.version: expected a non-empty string"):n.studio={version:r.version}}if(t.lipSync!==void 0)try{n.lipSync=Qr(t.lipSync)}catch(r){a.push(`avatar.json.lipSync: ${r instanceof Error?r.message:String(r)}`)}if(t.expressions!==void 0)try{n.expressions=ai(t.expressions)}catch(r){a.push(`avatar.json.expressions: ${r instanceof Error?r.message:String(r)}`)}if(a.length)throw new Error(a.join(`
`));return n}function kp(e){return Jn({format:"mesh-avatar",version:1,name:e})}var Wn=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Ma=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(a=>typeof a=="number"&&Number.isFinite(a)),jr=(e,t)=>Object.hasOwn(e,t);function Mp(e){let t=[];function a(y,f=!0){if(!jr(e,y)){f&&t.push(`${y}: missing file`);return}let u=e[y];if(!(u instanceof Uint8Array)){t.push(`${y}: JSON bytes are required`);return}let b;try{b=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(u))}catch{t.push(`${y}: invalid UTF-8 JSON`);return}if(!Wn(b)){t.push(`${y}: expected an object`);return}return b}function n(y,f,u=!0){return y.version===1||u&&y.version===void 0?!0:(t.push(`${f}.version: unsupported version ${JSON.stringify(y.version)??"missing"} (expected 1)`),!1)}function r(y){if(!jr(e,y)){t.push(`${y}: missing file`);return}let f=e[y],u=f instanceof Uint8Array?f.byteLength:f?.size;(!Number.isSafeInteger(u)||u<=0)&&t.push(`${y}: expected a non-empty file`)}function i(y,f,u,b){if(!Wn(y)){t.push(`${f}.layers: expected a layer rectangle map`);return}for(let[v,s]of Object.entries(y)){let m=`${f}.layers.${v}`;if(!/^[A-Za-z0-9_-]+$/.test(v)){t.push(`${m}: expected a safe layer name (letters, digits, hyphens or underscores)`);continue}!Ma(s,4)||!s.every(Number.isInteger)||s[0]<0||s[1]<0||s[2]<=0||s[3]<=0?t.push(`${m}: expected [x, y, width, height] with non-negative integer origins and positive integer dimensions`):b&&(s[0]+s[2]>b[0]||s[1]+s[3]>b[1])&&t.push(`${m}: rectangle must stay inside the image`),r(`${u}/${v}.png`)}return y}function o(y,f){(typeof y.build!="string"||!y.build.trim())&&t.push(`${f}.build: expected a non-empty string`)}let l=a("avatar.json",!1);if(l)try{Jn(l)}catch(y){t.push(y.message)}let h=a("rig.json"),p;if(h&&n(h,"rig.json",!1)){let y=Go(h);t.push(...y.map(f=>`rig.json: ${f}`)),y.length||(p=h)}r("built/base.png"),r("built/hairmask.png"),p?.cloth?.length&&r("built/base_cloth.png");let g=a("built/layers.json");if(g&&n(g,"built/layers.json")){o(g,"built/layers.json");let y;!Ma(g.size,2)||!g.size.every(u=>Number.isInteger(u)&&u>0)?t.push("built/layers.json.size: expected [width, height] with positive integer dimensions"):(y=g.size,p&&(y[0]!==p.image.width||y[1]!==p.image.height)&&t.push("built/layers.json.size: must match rig.json.image"));let f=i(g.layers,"built/layers.json","built",y);if(p&&f){let u=[...p.eyes.flatMap((b,v)=>["ball","low","crease","lash"].map(s=>`eye${v}_${s}`)),...p.hand?["hand"]:[],...(p.accessories??[]).map(b=>b.name),...(p.cloth??[]).map(b=>`cloth_${b.name}`)];for(let b of u)jr(f,b)||t.push(`built/layers.json.layers.${b}: missing required layer`)}!Array.isArray(g.eyes)||g.eyes.length!==2?t.push("built/layers.json.eyes: expected two eye curves"):g.eyes.forEach((u,b)=>{let v=`built/layers.json.eyes[${b}]`;if(!Wn(u)){t.push(`${v}: expected an object`);return}Ma([u.x0,u.x1],2)&&u.x0<u.x1||t.push(`${v}: expected finite x0 < x1`);for(let s of["top","bot"])Ma(u[s],24)||t.push(`${v}.${s}: expected 24 finite numbers`);if(Ma(u.top,24)&&Ma(u.bot,24)&&u.top.some((s,m)=>s>u.bot[m])&&t.push(`${v}.top: must not exceed bottom curve`),p)for(let s of["x0","x1","top","bot"]){let m=u[s],k=p.eyes[b][s];(Array.isArray(k)?Ma(m,k.length)&&m.every((x,M)=>x===k[M]):m===k)||t.push(`${v}.${s}: must match rig.json.eyes[${b}].${s}`)}})}let c=a("built/sprites/sprites.json",!1);c&&n(c,"built/sprites/sprites.json")&&(o(c,"built/sprites/sprites.json"),i(c.layers,"built/sprites/sprites.json","built/sprites",p?[p.image.width,p.image.height]:void 0));let d=a("built/overlays/overlays.json",!1);if(d&&n(d,"built/overlays/overlays.json"))if(!Array.isArray(d.overlays))t.push("built/overlays/overlays.json.overlays: expected an array");else{let y=new Set;for(let[f,u]of d.overlays.entries()){let b=`built/overlays/overlays.json.overlays[${f}]`;if(!Wn(u)||typeof u.name!="string"||!/^[A-Za-z0-9_-]+$/.test(u.name)||typeof u.file!="string"||!/^[A-Za-z0-9_-]+\.png$/.test(u.file)){t.push(`${b}: expected { name, file } with safe names`);continue}y.has(u.name)&&t.push(`${b}.name: duplicate overlay name`),y.add(u.name),r(`built/overlays/${u.file}`)}}return t}var $t=Uint8Array,Ya=Uint16Array,Sp=Int32Array,ts=new $t([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),as=new $t([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ap=new $t([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ns=function(e,t){for(var a=new Ya(31),n=0;n<31;++n)a[n]=t+=1<<e[n-1];for(var r=new Sp(a[30]),n=1;n<30;++n)for(var i=a[n];i<a[n+1];++i)r[i]=i-a[n]<<5|n;return{b:a,r}},rs=ns(ts,2),is=rs.b,Ep=rs.r;is[28]=258,Ep[258]=28;var os=ns(as,0),Tp=os.b,Oc=os.r,Zr=new Ya(32768);for(Oe=0;Oe<32768;++Oe)ia=(Oe&43690)>>1|(Oe&21845)<<1,ia=(ia&52428)>>2|(ia&13107)<<2,ia=(ia&61680)>>4|(ia&3855)<<4,Zr[Oe]=((ia&65280)>>8|(ia&255)<<8)>>1;var ia,Oe,fn=(function(e,t,a){for(var n=e.length,r=0,i=new Ya(t);r<n;++r)e[r]&&++i[e[r]-1];var o=new Ya(t);for(r=1;r<t;++r)o[r]=o[r-1]+i[r-1]<<1;var l;if(a){l=new Ya(1<<t);var h=15-t;for(r=0;r<n;++r)if(e[r])for(var p=r<<4|e[r],g=t-e[r],c=o[e[r]-1]++<<g,d=c|(1<<g)-1;c<=d;++c)l[Zr[c]>>h]=p}else for(l=new Ya(n),r=0;r<n;++r)e[r]&&(l[r]=Zr[o[e[r]-1]++]>>15-e[r]);return l}),hn=new $t(288);for(Oe=0;Oe<144;++Oe)hn[Oe]=8;var Oe;for(Oe=144;Oe<256;++Oe)hn[Oe]=9;var Oe;for(Oe=256;Oe<280;++Oe)hn[Oe]=7;var Oe;for(Oe=280;Oe<288;++Oe)hn[Oe]=8;var Oe,ss=new $t(32);for(Oe=0;Oe<32;++Oe)ss[Oe]=5;var Oe;var Lp=fn(hn,9,1);var _p=fn(ss,5,1),qr=function(e){for(var t=e[0],a=1;a<e.length;++a)e[a]>t&&(t=e[a]);return t},Gt=function(e,t,a){var n=t/8|0;return(e[n]|e[n+1]<<8)>>(t&7)&a},Yr=function(e,t){var a=t/8|0;return(e[a]|e[a+1]<<8|e[a+2]<<16)>>(t&7)},Cp=function(e){return(e+7)/8|0},ni=function(e,t,a){return(t==null||t<0)&&(t=0),(a==null||a>e.length)&&(a=e.length),new $t(e.subarray(t,a))},Pp=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Dt=function(e,t,a){var n=new Error(t||Pp[e]);if(n.code=e,Error.captureStackTrace&&Error.captureStackTrace(n,Dt),!a)throw n;return n},Fp=function(e,t,a,n){var r=e.length,i=n?n.length:0;if(!r||t.f&&!t.l)return a||new $t(0);var o=!a,l=o||t.i!=2,h=t.i;o&&(a=new $t(r*3));var p=function(E){var _=a.length;if(E>_){var L=new $t(Math.max(_*2,E));L.set(a),a=L}},g=t.f||0,c=t.p||0,d=t.b||0,y=t.l,f=t.d,u=t.m,b=t.n,v=r*8;do{if(!y){g=Gt(e,c,1);var s=Gt(e,c+1,3);if(c+=3,s)if(s==1)y=Lp,f=_p,u=9,b=5;else if(s==2){var m=Gt(e,c,31)+257,k=Gt(e,c+10,15)+4,x=m+Gt(e,c+5,31)+1;c+=14;for(var M=new $t(x),B=new $t(19),q=0;q<k;++q)B[Ap[q]]=Gt(e,c+q*3,7);c+=k*3;for(var ae=qr(B),R=(1<<ae)-1,H=fn(B,ae,1),q=0;q<x;){var w=H[Gt(e,c,R)];c+=w&15;var j=w>>4;if(j<16)M[q++]=j;else{var O=0,Y=0;for(j==16?(Y=3+Gt(e,c,3),c+=2,O=M[q-1]):j==17?(Y=3+Gt(e,c,7),c+=3):j==18&&(Y=11+Gt(e,c,127),c+=7);Y--;)M[q++]=O}}var V=M.subarray(0,m),Q=M.subarray(m);u=qr(V),b=qr(Q),y=fn(V,u,1),f=fn(Q,b,1)}else Dt(1);else{var j=Cp(c)+4,re=e[j-4]|e[j-3]<<8,F=j+re;if(F>r){h&&Dt(0);break}l&&p(d+re),a.set(e.subarray(j,F),d),t.b=d+=re,t.p=c=F*8,t.f=g;continue}if(c>v){h&&Dt(0);break}}l&&p(d+131072);for(var K=(1<<u)-1,N=(1<<b)-1,I=c;;I=c){var O=y[Yr(e,c)&K],U=O>>4;if(c+=O&15,c>v){h&&Dt(0);break}if(O||Dt(2),U<256)a[d++]=U;else if(U==256){I=c,y=null;break}else{var X=U-254;if(U>264){var q=U-257,W=ts[q];X=Gt(e,c,(1<<W)-1)+is[q],c+=W}var J=f[Yr(e,c)&N],le=J>>4;J||Dt(3),c+=J&15;var Q=Tp[le];if(le>3){var W=as[le];Q+=Yr(e,c)&(1<<W)-1,c+=W}if(c>v){h&&Dt(0);break}l&&p(d+131072);var de=d+X;if(d<Q){var D=i-Q,A=Math.min(Q,de);for(D+d<0&&Dt(3);d<A;++d)a[d]=n[D+d]}for(;d<de;++d)a[d]=a[d-Q]}}t.l=y,t.p=I,t.b=d,t.f=g,y&&(g=1,t.m=u,t.d=f,t.n=b)}while(!g);return d!=a.length&&o?ni(a,0,d):a.subarray(0,d)};var Op=new $t(0);var aa=function(e,t){return e[t]|e[t+1]<<8},qt=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},Hr=function(e,t){return qt(e,t)+qt(e,t+4)*4294967296};function Rp(e,t){return Fp(e,{i:2},t&&t.out,t&&t.dictionary)}var Kr=typeof TextDecoder<"u"&&new TextDecoder,Bp=0;try{Kr.decode(Op,{stream:!0}),Bp=1}catch{}var zp=function(e){for(var t="",a=0;;){var n=e[a++],r=(n>127)+(n>223)+(n>239);if(a+r>e.length)return{s:t,r:ni(e,a-1)};r?r==3?(n=((n&15)<<18|(e[a++]&63)<<12|(e[a++]&63)<<6|e[a++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):r&1?t+=String.fromCharCode((n&31)<<6|e[a++]&63):t+=String.fromCharCode((n&15)<<12|(e[a++]&63)<<6|e[a++]&63):t+=String.fromCharCode(n)}};function Ip(e,t){if(t){for(var a="",n=0;n<e.length;n+=16384)a+=String.fromCharCode.apply(null,e.subarray(n,n+16384));return a}else{if(Kr)return Kr.decode(e);var r=zp(e),i=r.s,a=r.r;return a.length&&Dt(8),i}}var Dp=function(e,t){return t+30+aa(e,t+26)+aa(e,t+28)},$p=function(e,t,a){var n=aa(e,t+28),r=aa(e,t+30),i=Ip(e.subarray(t+46,t+46+n),!(aa(e,t+8)&2048)),o=t+46+n,l=Np(e,o,r,a,qt(e,t+20),qt(e,t+24),qt(e,t+42)),h=l[0],p=l[1],g=l[2];return[aa(e,t+10),h,p,i,o+r+aa(e,t+32),g]},Np=function(e,t,a,n,r,i,o){var l=r==4294967295,h=i==4294967295,p=o==4294967295,g=t+a,c=l+h+p;if(n&&c){for(;t+4<g;t+=4+aa(e,t+2))if(aa(e,t)==1)return[l?Hr(e,t+4+8*h):r,h?Hr(e,t+4):i,p?Hr(e,t+4+8*(h+l)):o,1];n<2&&Dt(13)}return[r,i,o,0]};function jp(e,t){for(var a={},n=e.length-22;qt(e,n)!=101010256;--n)(!n||e.length-n>65558)&&Dt(13);var r=aa(e,n+8);if(!r)return{};var i=qt(e,n+16),o=qt(e,n-20)==117853008;if(o){var l=qt(e,n-12);o=qt(e,l)==101075792,o&&(r=qt(e,l+32),i=qt(e,l+48))}for(var h=t&&t.filter,p=0;p<r;++p){var g=$p(e,i,o),c=g[0],d=g[1],y=g[2],f=g[3],u=g[4],b=g[5],v=Dp(e,b);i=u,(!h||h({name:f,size:d,originalSize:y,compression:c}))&&(c?c==8?a[f]=Rp(e.subarray(v,v+d),{out:new $t(y)}):Dt(14,"unknown compression type "+c):a[f]=ni(e,v,v+d))}return a}var Yo=200,Ho=64*1024*1024,Uo=new TextDecoder("utf-8",{fatal:!0});function ls(e){if(!e||e.startsWith("/")||/^[A-Za-z]:/.test(e)||e.includes("\\")||e.includes("\0")||e.split("/").includes(".."))throw new Error(`ZIP entry ${JSON.stringify(e)}: path must be relative, without .. or backslashes`)}function qp(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),a=(d="(archive)")=>{throw new Error(`ZIP entry ${JSON.stringify(d)}: invalid or truncated ZIP`)},n=d=>d>=0&&d+2<=e.length?t.getUint16(d,!0):a(),r=d=>d>=0&&d+4<=e.length?t.getUint32(d,!0):a(),i=e.length-22;for(;i>=Math.max(0,e.length-65557)&&!(r(i)===101010256&&i+22+n(i+20)===e.length);i--);(i<0||i<e.length-65557)&&a(),(n(i+4)||n(i+6)||n(i+8)!==n(i+10))&&a();let o=n(i+10),l=r(i+16),h=l+r(i+12);h!==i&&a();let p=[],g=new Set,c=l;for(let d=0;d<o;d++){(c+46>h||r(c)!==33639248)&&a();let y=n(c+28),f=c+46+y+n(c+30)+n(c+32);f>h&&a();let u;try{u=Uo.decode(e.subarray(c+46,c+46+y))}catch{throw new Error("ZIP entry (invalid UTF-8 name): invalid filename")}if(ls(u),d>=Yo)throw new Error(`ZIP entry ${JSON.stringify(u)}: more than ${Yo} entries`);if(g.has(u))throw new Error(`ZIP entry ${JSON.stringify(u)}: duplicate entry`);g.add(u);let b=r(c+24),v=r(c+20),s=r(c+42);if(b>Ho||v>Ho)throw new Error(`ZIP entry ${JSON.stringify(u)}: exceeds 64 MB`);if(n(c+10)!==0)throw new Error(`ZIP entry ${JSON.stringify(u)}: expected stored compression (method 0)`);if(n(c+8)&1)throw new Error(`ZIP entry ${JSON.stringify(u)}: encrypted entries are not supported`);(v!==b||s+30>l||r(s)!==67324752)&&a(u);let m=s+30+n(s+26)+n(s+28);(m+b>l||n(s+8)!==0||n(s+6)!==n(c+8))&&a(u);let k;try{k=Uo.decode(e.subarray(s+30,s+30+n(s+26)))}catch{a(u)}k!==u&&a(u),p.push({name:u,offset:s,start:m,size:b,central:c}),c=f}return c!==h&&a(),{files:p}}function Yp(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),a=qp(t),n=jp(t,{filter:i=>i.name!=="__proto__"}),r=Object.create(null);for(let i of a.files){let o=i.name==="__proto__"?t.slice(i.start,i.start+i.size):n[i.name];if(!(o instanceof Uint8Array)||o.length!==i.size)throw new Error(`ZIP entry ${JSON.stringify(i.name)}: invalid size`);r[i.name]=o}return r}var Hp=e=>JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(e));function qa(e,t){try{return Hp(e)}catch{throw new Error(`${t}: invalid UTF-8 JSON`)}}function ps(e,t,a,n){return["layers.json","base.png","hairmask.png",...n?.cloth?.length?["base_cloth.png"]:[],...Object.keys(e?.layers??{}).map(r=>`${r}.png`),...t?["sprites/sprites.json",...Object.keys(t.layers??{}).map(r=>`sprites/${r}.png`)]:[],...a?["overlays/overlays.json",...(Array.isArray(a.overlays)?a.overlays:[]).flatMap(r=>typeof r?.file=="string"?[`overlays/${r.file}`]:[])]:[]]}function cs(e){let t=Mp(e);if(t.length)throw new Error(t.join(`
`))}function ds(e){return!!e&&typeof e=="object"&&"manifest"in e&&"rig"in e&&"assets"in e&&"release"in e}function Ur(e){let t=Yp(e);if(!Object.hasOwn(t,"avatar.json"))throw new Error("avatar.json: missing file in .mavatar archive");cs(t);let a=Jn(qa(t["avatar.json"],"avatar.json")),n=Jr(qa(t["rig.json"],"rig.json")),r=t["built/overlays/overlays.json"]?qa(t["built/overlays/overlays.json"],"built/overlays/overlays.json"):void 0,i=ps(qa(t["built/layers.json"],"built/layers.json"),t["built/sprites/sprites.json"]?qa(t["built/sprites/sprites.json"],"built/sprites/sprites.json"):void 0,r,n),o={},l=[],h=()=>{l.splice(0).forEach(p=>URL.revokeObjectURL(p))};try{for(let p of new Set(i)){let g=URL.createObjectURL(new Blob([new Uint8Array(t[`built/${p}`])],{type:p.endsWith(".json")?"application/json":"image/png"}));l.push(g),o[p]=g}}catch(p){throw h(),p}return{manifest:a,rig:n,assets:o,release:h}}async function Up(e,t={}){if(ds(e))return e;if(e instanceof Blob)return Ur(await e.arrayBuffer());if(e instanceof ArrayBuffer||e instanceof Uint8Array)return Ur(e);let a=new URL(e,typeof location>"u"?void 0:location.href);if(/\.mavatar$/i.test(a.pathname)){let b=await fetch(a);if(!b.ok)throw new Error(`.mavatar: could not load (${b.status})`);return Ur(await b.arrayBuffer())}a.pathname.endsWith("/")||(a.pathname+="/");let n=b=>{let v=new URL(a);return v.pathname+=b.split("/").map(encodeURIComponent).join("/"),t.version!==void 0&&v.searchParams.set("v",String(t.version)),v.href},r={};async function i(b,v=!1){let s=await fetch(n(b));if(v&&(s.status===404||s.ok&&s.headers.get("content-type")?.includes("text/html")))return;if(!s.ok)throw new Error(`${b}: could not load (${s.status})`);let m=new Uint8Array(await s.arrayBuffer());return r[b]=m,qa(m,b)}let o=t.rigFile??"rig.json";ls(o);let[l,h,p,g,c]=await Promise.all([i(o),i("built/layers.json"),i("avatar.json",!0),i("built/sprites/sprites.json",!0),i("built/overlays/overlays.json",!0)]);Array.isArray(l?.eyes)&&Array.isArray(h?.eyes)&&(l.eyes=l.eyes.map((b,v)=>{if(!b||typeof b!="object")return b;let s={...b};for(let m of["x0","x1","top","bot"])s[m]===void 0&&(s[m]=h.eyes[v]?.[m]);return s})),r["rig.json"]=new TextEncoder().encode(JSON.stringify(l));let d=ps(h,g,c,l);for(let b of d)b.endsWith(".png")&&(r[`built/${b}`]={size:1});cs(r);let y=Jr(l),f=Object.fromEntries(d.map(b=>[b,n(`built/${b}`)])),u=decodeURIComponent(a.pathname.split("/").filter(Boolean).at(-1)??"Avatar");return{manifest:p===void 0?kp(u):Jn(p),rig:y,assets:f,release(){}}}async function gs(e,t,a={}){let n=!ds(t),r=await Up(t);try{let i=a.lipSync===void 0?r.manifest.lipSync:{...r.manifest.lipSync,...Qr(a.lipSync)},o=a.expressions===void 0?r.manifest.expressions:bp(r.manifest.expressions,ai(a.expressions)),l=await wp(e,{...a,...i===void 0?{}:{lipSync:i},...o===void 0?{}:{expressions:o},rig:r.rig,assets:r.assets}),h=l.destroy.bind(l),p=!1;return Object.assign(l,{package:r,destroy(){if(!p){p=!0;try{h()}finally{n&&r.release()}}}})}catch(i){throw n&&r.release(),i}}var ri=Object.freeze(["default","sakura","cyber","moonlight"]),us=Object.freeze({"grab-nape-squint.webp":"grab_nape","grab-nape.webp":"grab_nape","idle.webp":"idle","idle-2.webp":"idle","idle-3.webp":"idle","hum.webp":"idle","thinking.webp":"thinking","asking.webp":"thinking","writing.webp":"working","typing-bongo.webp":"working","reading.webp":"working","running.webp":"working","searching.webp":"working","delegating.webp":"working","listening.webp":"working","compact.webp":"working","happy.webp":"happy","pat.webp":"happy","puffed.webp":"happy","coaxed.webp":"happy","forgiven.webp":"happy","proud.webp":"happy","surprised.webp":"happy","stretch.webp":"stretch","sulk.webp":"sulk","tired.webp":"sulk","sleeping.webp":"sleeping"}),fs=Object.freeze({idle:"idle",bored:"idle",thinking:"thinking",planning:"thinking",writing:"working",coding:"working",working:"working",reading:"working",terminal:"working",searching:"working",browser:"working",delegating:"working",listening:"working",happy:"happy",pat:"happy",puffed:"happy",coaxed:"happy",forgiven:"happy",proud:"happy",praising:"happy",surprised:"happy",stretch:"stretch",sulk:"sulk",tired:"sulk",sleeping:"sleeping",grab_nape:"grab_nape"}),zc=Object.freeze({idle:"open",working:"open",thinking:"open",happy:"smile",stretch:"closed_then_open",sulk:"open",sleeping:"closed",grab_nape:"squint_baked"});function hs(e,{isDragging:t=!1,headpat:a=!1,isPeeking:n=!1,isTyping:r=!1,isWalking:i=!1,hasOverrideSprite:o=!1,overrideSprite:l=""}={}){if(n||i)return null;if(t)return"grab_nape";if(a)return"happy";if(r)return"working";if(o&&l){let p=String(l).toLowerCase();return Object.prototype.hasOwnProperty.call(us,p)?us[p]:null}let h=String(e||"idle").toLowerCase();return Object.prototype.hasOwnProperty.call(fs,h)?fs[h]:null}function Xp(e){return!Number.isFinite(e)||e<0||e>=.16?1:e<.02?1-e/.02*.85:e<.12?0:.35+(e-.12)/.04*.65}var Qn=new Map;async function Gp(e){if(Qn.has(e))return Qn.get(e);let t=fetch(e).then(a=>{if(!a.ok)throw new Error(`Failed to fetch ${e} (${a.status})`);return a.arrayBuffer()}).catch(a=>{throw Qn.delete(e),a});return Qn.set(e,t),t}function fe(e,t,a){return Math.max(t,Math.min(a,e))}var Wt=Object.freeze({codingBreathPeriodSec:3.8,workingBreathPeriodSec:3.9,thinkingBreathPeriodSec:4.2,eyeScanLinePeriodSec:3.4,nodPeriodSec:5,nodDurationSec:1.1,nodPitchDeg:1.5,nodTiltDeg:1.25});function ii(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Wp(e,{activity:t="reading",smoothX:a=0,smoothY:n=0,blinkVal:r=1}={}){let i=String(t||"reading").toLowerCase(),o=i==="thinking"||i==="planning",l=i==="writing"||i==="coding"||i==="working",h=i==="reading"||i==="searching"||i==="browser",p=o?Wt.thinkingBreathPeriodSec:l?Wt.codingBreathPeriodSec:Wt.workingBreathPeriodSec,g=.5+.5*Math.sin(e*Math.PI*2/p),c=Wt.nodPeriodSec,d=Math.floor(e/c),y=e-d*c,f=0;if(y>=.4&&y<=.4+Wt.nodDurationSec){let s=Math.sin((y-.4)/Wt.nodDurationSec*Math.PI);f=s*s}let u=d%2===0?1:-1,b=-Wt.nodPitchDeg*f,v=Wt.nodTiltDeg*f*u;if(l)return{eyeOpen:r,breathPeriodSec:p,breath:g,angleX:fe(a*2.2+Math.sin(e*.42)*.75,-7,7),angleY:fe(-2.4-n*1.1+g*.45+b,-8,4),angleZ:fe(Math.sin(e*.3)*.35+v*.75,-5,5),bodyAngleX:fe(a*.45,-1.5,1.5),bodyAngleZ:fe(Math.sin(e*.25)*.22+v*.12,-1.5,1.5),gazeX:fe(Math.sin(e*.55)*.14+a*.18,-.55,.55),gazeY:fe(-.24-n*.1+Math.cos(e*.45)*.025,-.5,.2),armSwingL:.015*g,armSwingR:.015*g,elbowBendL:.14,elbowBendR:.14};if(o)return{eyeOpen:r,breathPeriodSec:p,breath:g,angleX:fe(-3.8+a*4.2+Math.sin(e*.45)*.8,-10,10),angleY:fe(2.6-n*2.2+g*.7+b*.65,-8,10),angleZ:fe(-4.2+Math.sin(e*.38)*.7+v*.85,-9,9),bodyAngleX:fe(a*1.1+Math.sin(e*.35)*.4,-3,3),bodyAngleZ:fe(Math.sin(e*.35)*.55+v*.25,-3,3),gazeX:fe(-.34+a*.22+Math.sin(e*.45)*.09,-.75,.75),gazeY:fe(.26-n*.16+Math.cos(e*.35)*.05,-.4,.75),armSwingL:.02*g,armSwingR:.02*g,elbowBendL:.08,elbowBendR:.08};if(h){let s=Wt.eyeScanLinePeriodSec,m=Math.floor(e/s),k=(e-m*s)/s,x=k<.8?-.44+ii(k/.8)*.88:.44-ii((k-.8)/.2)*.88,M=m%3*.06,B=(m+1)%3*.06,q=k>=.8?ii((k-.8)/.2):0,ae=-.16-(M+(B-M)*q);return{eyeOpen:r,breathPeriodSec:p,breath:g,angleX:fe(a*2.6+x*1.6,-8,8),angleY:fe(-1.8-n*1.4+g*.55+b,-8,6),angleZ:fe(Math.sin(e*.32)*.5+v,-6,6),bodyAngleX:fe(a*.8+Math.sin(e*.28)*.35,-2.5,2.5),bodyAngleZ:fe(Math.sin(e*.28)*.4+v*.2,-2.5,2.5),gazeX:fe(x+a*.16,-.75,.75),gazeY:fe(ae-n*.1,-.55,.35),armSwingL:.03*g,armSwingR:.03*g,elbowBendL:.12,elbowBendR:.12}}return{eyeOpen:r,breathPeriodSec:p,breath:g,angleX:fe(a*3+Math.sin(e*.42)*1.1,-9,9),angleY:fe(-1.5-n*1.6+g*.6+b,-8,6),angleZ:fe(Math.sin(e*.36)*.55+v,-6,6),bodyAngleX:fe(a*.9+Math.sin(e*.3)*.4,-2.5,2.5),bodyAngleZ:fe(Math.sin(e*.3)*.45+v*.2,-2.5,2.5),gazeX:fe(Math.sin(e*.48)*.16+a*.22,-.65,.65),gazeY:fe(-.14-n*.14,-.5,.35),armSwingL:.03*g,armSwingR:.03*g,elbowBendL:.1,elbowBendR:.1}}function er(e){if(!e)return;let t=Math.min(2,window.devicePixelRatio||1),a=e.parentElement,n=e.clientWidth||a?.clientWidth||175,r=e.clientHeight||a?.clientHeight||202,i=Math.max(1,Math.round(n*t)),o=Math.max(1,Math.round(r*t));(e.width!==i||e.height!==o)&&(e.width=i,e.height=o)}function ms({canvas:e,grabCanvas:t=null,mavatarBaseUrl:a="/mavatar",resolveMavatarBytes:n=null,initialSkin:r="default",onReady:i=null,onFallback:o=null}={}){let l=e,h=t||(()=>{let W=document.createElement("canvas");return W.className="gp-mavatar-canvas gp-mavatar-grab",W.setAttribute("data-variant","grab_nape"),W.setAttribute("aria-hidden","true"),l&&l.parentElement&&l.parentElement.appendChild(W),W})();h.setAttribute("data-variant","grab_nape");let p=null,g=null,c=ri.includes(r)?r:"default",d="idle",y="reading",f=0,u=!1,b=!1,v=!1,s=null,m=0,k=0,x=0,M=0,B=0,q=0,ae=0,R=0,H=0,w=0,j=2.6,O=-10,Y=0;function V(W=performance.now()){return Y>W&&d!=="grab_nape"&&d!=="sleeping"&&d!=="stretch"}function Q(W){p&&(W==="happy"||V()?p.setExpression("smile"):p.setExpression("neutral"))}function re(){let W=u&&d!=="grab_nape"&&!!p,J=u&&d==="grab_nape"&&!!g;l&&l.classList.toggle("is-active",W),h&&(l&&l.parentElement&&h.parentElement!==l.parentElement&&l.parentElement.appendChild(h),h.classList.toggle("is-active",J))}function F(W){if(R=0,b||!u||document.hidden)return;let J=H?fe((W-H)/1e3,.004,.05):1/60;H=W,w+=J;let le=1-Math.exp(-J*8.5);if(M+=(k-M)*le,B+=(x-B)*le,d==="grab_nape"&&g){er(h);let ee=w,he=Math.sin(ee*4.4),we=Math.sin(ee*5.8),Me=fe(q/520,-1.25,1.25),De=.5+.5*Math.sin(ee*Math.PI*2*.45);g.setExpression("neutral"),g.setParameters({angleX:fe(-Me*14+he*5.5,-24,24),angleY:fe(-5+Math.sin(ee*3.6)*3.2,-12,8),angleZ:fe(-ae*.65+he*7.5,-24,24),bodyAngleX:fe(-Me*8.2+he*2.2,-10,10),bodyAngleZ:fe(-ae*.58-Me*3+he*5.5,-10,10),gazeX:0,gazeY:0,eyeLOpen:1,eyeROpen:1,eyeSmile:0,eyeSmileL:0,armSwingL:fe(.42+we*.55-Me*.45,-1,1),armSwingR:fe(.42-we*.55+Me*.45,-1,1),elbowBendL:fe(.32+.24*Math.sin(ee*5.8),0,1),elbowBendR:fe(.32+.24*Math.cos(ee*5.8),0,1),breath:De},1),g.advance(J,1/J),R=requestAnimationFrame(F);return}if(!p)return;er(l);let de=V(),D=de?"happy":d;Q(D),(D==="idle"||D==="working"||D==="thinking"||D==="sulk"||D==="stretch"&&w-f>=2.05)&&w>=j&&(O=w,j=w+3.2+(Math.sin(w*12.9898)*.5+.5)*2.4);let E=Xp(w-O),_=D==="sleeping"?.22:D==="thinking"?1/Wt.thinkingBreathPeriodSec:D==="working"?1/Wt.workingBreathPeriodSec:.31,L=.5+.5*Math.sin(w*Math.PI*2*_),z=0,te=0,P=0,ne=0,ie=0,T=0,C=0,G=1,oe=0,ge=0,me=0,xe=0,be=0,Re=0,He=0,Te=0;if(D==="sleeping")G=0,z=Math.sin(w*.5)*2,te=-6.5+L*2.6,P=5.5+Math.sin(w*.4)*1.4,ie=1.5;else if(D==="working"||D==="thinking"){let ee=Wp(w,{activity:D==="thinking"?"thinking":y,smoothX:M,smoothY:B,blinkVal:E});G=ee.eyeOpen,L=ee.breath,z=ee.angleX,te=ee.angleY,P=ee.angleZ,ne=ee.bodyAngleX,ie=ee.bodyAngleZ,T=ee.gazeX,C=ee.gazeY,be=ee.armSwingL,Re=ee.armSwingR,He=ee.elbowBendL,Te=ee.elbowBendR}else if(D==="happy")G=0,oe=1,ge=de?.68:.45,me=.22,z=fe(Math.sin(w*3.8)*8.5+M*5,-18,18),te=fe(Math.abs(Math.sin(w*4.4))*5.5+L*1.5,-8,15),P=fe(Math.sin(w*3.8)*7.8,-13,13),ne=fe(Math.sin(w*3.8)*2.8,-6,6),ie=fe(Math.sin(w*3.8+.3)*3.6,-7,7);else if(D==="stretch"){let ee=Math.max(0,w-f);if(ee<1.85){let he=Math.sin(ee/1.85*Math.PI);G=0,te=18*he,P=Math.sin(ee*2.1)*4.5*he,ne=fe(-5.5*he,-8,8),ie=Math.sin(ee*2.1)*2.8*he,be=-.55*he,Re=-.55*he,He=.15*he,Te=.15*he}else if(ee<2.1){let he=(ee-1.85)/.25;G=fe(he,0,1),te=L*1.6,P=Math.sin(w*.6)*1.6}else G=E,te=L*1.6,P=Math.sin(w*.6)*1.6}else D==="sulk"?(G=E,me=-.28,xe=-.35,z=fe(Math.sin(w*1.4)*3.5+M*4,-12,12),te=fe(-9.5+L*1.2,-16,4),P=fe(Math.sin(w*2.4)*5,-10,10),ie=fe(Math.sin(w*2.4)*2.2,-5,5),T=fe(Math.sin(w*1.2)*.22+M*.3,-.7,.7),C=-.35):(G=E,z=fe(M*22+Math.sin(w*.7)*2.8,-28,28),te=fe(-B*15+Math.cos(w*.55)*1.8+L*1.4,-20,20),P=fe(-M*6.5+Math.sin(w*.45)*2,-11,11),ne=fe(M*5.5,-8,8),ie=fe(Math.sin(w*.45)*1.8,-5,5),T=fe(M*.95,-1,1),C=fe(-B*.85,-1,1));p.setParameters({angleX:z,angleY:te,angleZ:P,bodyAngleX:ne,bodyAngleZ:ie,gazeX:T,gazeY:C,eyeLOpen:G,eyeROpen:G,eyeSmile:oe,eyeSmileL:oe,blush:ge,browY:me,browAngle:xe,armSwingL:be,armSwingR:Re,elbowBendL:He,elbowBendR:Te,breath:L},1),p.advance(J,1/J),R=requestAnimationFrame(F)}function K(){!R&&!b&&u&&!document.hidden&&(p||g)&&(H=0,R=requestAnimationFrame(F))}function N(){R&&(cancelAnimationFrame(R),R=0)}async function I(W,J,le){let de=typeof n=="function"?n(J):null;if(!de){let A=await Gp(le);de=new Uint8Array(A.slice(0))}if(!de)throw new Error(`Missing mavatar archive ${J}`);let D=await gs(W,de,{manual:!0});return D.setAutoIdle(!1),D.setAutoMotion(!1),D}async function U(W){let J=ri.includes(W)?W:"default";if(p&&g&&J===c)return!0;let le=++m;c=J;let de=a.replace(/\/$/,"");try{er(l),er(h);let D=await I(l,J,`${de}/${J}.mavatar`);if(b||le!==m){try{D.destroy()}catch{}return!1}let A=null;try{A=await I(h,`${J}-grab-nape`,`${de}/${J}-grab-nape.mavatar`)}catch{A=null}if(b||le!==m){try{D.destroy()}catch{}try{A?.destroy()}catch{}return!1}if(p)try{p.destroy()}catch{}if(g)try{g.destroy()}catch{}return p=D,g=A,v=!1,Q(d),re(),typeof i=="function"&&i(),K(),!0}catch(D){return le===m&&(v=!0,s=String(D?.message||D),typeof o=="function"&&o(D)),!1}}let X=()=>{document.hidden?N():K()};return document.addEventListener("visibilitychange",X),U(c),{setMode(W,{activity:J=""}={}){if(J&&(y=String(J)),!W){u=!1,re(),N();return}W!==d&&(d=W,f=w,Q(W)),u=!0,re(),K()},setActivity(W){W&&(y=String(W))},setSkin(W){let J=ri.includes(W)?W:"default";J!==c&&U(J)},setPointer(W,J){k=fe(W,-1,1),x=fe(J,-1,1)},setDragMotion({vx:W=0,angleDeg:J=0}={}){q=Number.isFinite(W)?W:0,ae=Number.isFinite(J)?J:0},triggerPokeShy(W=2800){let J=Math.max(1200,Number(W)||2800);Y=performance.now()+J,Q("happy")},clearPokeShy(){Y=0,Q(d)},isReadyForMode(W){return v?!1:W==="grab_nape"?!!g:!!p},isReady(){return!!p&&!v},getLastError(){return s},destroy(){if(b=!0,N(),document.removeEventListener("visibilitychange",X),p){try{p.destroy()}catch{}p=null}if(g){try{g.destroy()}catch{}g=null}try{!t&&h.parentElement&&h.remove()}catch{}}}}function bs({isEnabled:e=()=>!0}={}){let t=null;function a(){if(!e()||typeof window>"u")return null;let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;if(!t)try{t=new i}catch{return null}if(t.state==="suspended")try{t.resume().catch(()=>{})}catch{}return t}function n(i,{type:o="sine",freqStart:l,freqEnd:h,startOffset:p=0,duration:g=.12,peak:c=.055}){let d=i.currentTime+p,y=i.createOscillator(),f=i.createGain();y.type=o,y.frequency.setValueAtTime(l,d),h&&h!==l&&y.frequency.exponentialRampToValueAtTime(Math.max(20,h),d+g),f.gain.setValueAtTime(1e-4,d),f.gain.linearRampToValueAtTime(c,d+Math.min(.02,g*.25)),f.gain.exponentialRampToValueAtTime(1e-4,d+g),y.connect(f),f.connect(i.destination),y.start(d),y.stop(d+g+.015)}function r(i){if(!e())return!1;let o=a();if(!o)return!1;try{return i==="CHIME"?(n(o,{type:"sine",freqStart:1046.5,freqEnd:1174.7,duration:.09,peak:.045}),n(o,{type:"sine",freqStart:1567.98,freqEnd:1567.98,startOffset:.07,duration:.13,peak:.04})):i==="PURR"?(n(o,{type:"triangle",freqStart:120,freqEnd:138,duration:.14,peak:.055}),n(o,{type:"triangle",freqStart:132,freqEnd:112,startOffset:.15,duration:.16,peak:.045})):i==="SPARKLE"?(n(o,{type:"sine",freqStart:1318.5,startOffset:0,duration:.08,peak:.04}),n(o,{type:"sine",freqStart:1661.2,startOffset:.055,duration:.09,peak:.042}),n(o,{type:"sine",freqStart:1975.5,startOffset:.11,duration:.14,peak:.045})):i==="BOING"?(n(o,{type:"sine",freqStart:250,freqEnd:520,duration:.09,peak:.05}),n(o,{type:"sine",freqStart:520,freqEnd:310,startOffset:.08,duration:.1,peak:.035})):i==="ANGRY"&&(n(o,{type:"sawtooth",freqStart:230,freqEnd:170,duration:.08,peak:.03}),n(o,{type:"sawtooth",freqStart:210,freqEnd:145,startOffset:.09,duration:.09,peak:.03})),!0}catch{return!1}}return{play:r,unlock:()=>!!a()}}var ys={quiet:[75e3,14e4],normal:[35e3,65e3],lively:[18e3,32e3]};function vs(e="normal",t=Math.random){let a=ys[e]||ys.normal,[n,r]=a,i=Math.max(0,Math.min(.999999,Number(t())));return Math.round(n+i*(r-n))}function xs(e={}){return!(!e||typeof e!="object"||e.isDragging||e.isDropping||e.isSleeping||e.isChatOpen||e.isWaitingReply||e.isApprovalActive||e.isAgentBusy||e.isContextMenuOpen||e.isHiddenByBlacklist||e.isSettingsOpen)}var tr={catgirl:[{pose:"loaf",text:"\u50CF\u5C0F\u9762\u5305\u4E00\u6837\u8DB4\u5728\u8FB9\u4E0A\u966A\u4F60\u5199\u4EE3\u7801\u55B5~"},{pose:"stretch",text:"\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726 \u4E3B\u4EBA\u4E5F\u52A8\u52A8\u80A9\u8180\u5440"},{pose:"drink",text:"\u5428\u5428\u5428\u70AB\u534A\u676F\u6C34\uFF0C\u63D0\u9192\u4E3B\u4EBA\u522B\u4E00\u76F4\u76EF\u7740\u5C4F\u5E55~"},{pose:"yawn",text:"\u54C8\u554A\u2026\u4EE3\u7801\u8DD1\u5F97\u633A\u7A33\u561B\uFF0C\u6211\u5728\u65C1\u8FB9\u772F\u4F1A\u513F\u773C\u775B\u55B5"},{pose:"happy",text:"\u56DB\u8292\u661F\u53D1\u9970\u4E00\u95EA\u4E00\u95EA\u7684\uFF0C\u4ECA\u5929\u624B\u611F\u4E0D\u9519\u5BF9\u5427\u2726"},{pose:"thinking",text:"\u6211\u5728\u6084\u6084\u6570\u4E3B\u4EBA\u4E00\u5171\u6572\u4E86\u591A\u5C11\u6B21\u56DE\u8F66\u952E\u55B5\u2026"}],roast_dev:[{pose:"puffed",text:"\u8FD9\u4E48\u4E45\u6CA1\u52A8\u9759\uFF0C\u4E0D\u4F1A\u5728\u618B\u4E00\u4E2A\u60CA\u5929\u5927\u91CD\u6784\u5427\uFF1F"},{pose:"drink",text:"\u5148\u559D\u53E3\u5496\u5561\u51B7\u9759\u4E0B\uFF0C\u7B49\u4E0B Bug \u81EA\u5DF1\u5C31\u8DD1\u51FA\u6765\u4E86"},{pose:"loaf",text:"\u8DB4\u7740\u56F4\u89C2\u4F60\u5199\u4EE3\u7801\u6BD4\u770B\u756A\u4E0B\u996D\u591A\u4E86\u3002"},{pose:"stretch",text:"\u9888\u690E\u53D1\u51FA\u6297\u8BAE\u8B66\u544A\u5566\uFF0C\u4F38\u4E2A\u61D2\u8170\u518D\u7EE7\u7EED\u5377\uFF01"},{pose:"thinking",text:"\u521A\u624D\u90A3\u6BB5\u903B\u8F91\u6211\u770B\u633A\u987A\u773C\u7684\uFF0C\u53EF\u522B\u624B\u6ED1\u5220\u6389\u4E86\u554A~"},{pose:"proud",text:"\u4ECA\u65E5\u62A5\u9519\u8BA1\u6570\u8FD8\u7B97\u53EF\u63A7\uFF0C\u7EE7\u7EED\u4FDD\u6301\u96F6\u7EA2\u5B57\uFF01"}],gentle_senpai:[{pose:"drink",text:"\u7A0D\u5FAE\u62BF\u4E00\u53E3\u6E29\u6C34\u6B47\u5341\u79D2\u5427\uFF0C\u8282\u594F\u6162\u4E00\u70B9\u4E5F\u6CA1\u5173\u7CFB~"},{pose:"loaf",text:"\u6211\u5C31\u5B89\u9759\u8DB4\u5728\u4E00\u65C1\u5B88\u7740\uFF0C\u9047\u5230\u96BE\u9898\u968F\u65F6\u70B9\u6211\u8BF4\u8BDD\u54E6"},{pose:"stretch",text:"\u4E45\u5750\u5BB9\u6613\u80A9\u9178\u5462\uFF0C\u4E00\u8D77\u62AC\u624B\u4F38\u4E2A\u61D2\u8170\u5427\u2726"},{pose:"happy",text:"\u4E00\u70B9\u70B9\u63A8\u8FDB\u5C31\u5DF2\u7ECF\u5F88\u68D2\u5566\uFF0C\u4E0D\u7528\u6025\u7740\u4E00\u53E3\u5403\u6210\u80D6\u5B50~"},{pose:"yawn",text:"\u773C\u775B\u89C9\u5F97\u5E72\u7684\u8BDD\uFF0C\u8BB0\u5F97\u671B\u4E24\u773C\u7A97\u5916\u653E\u677E\u4E00\u4E0B"}],tsundere:[{pose:"puffed",text:"\u54FC\uFF0C\u6211\u624D\u4E0D\u662F\u4E00\u76F4\u5728\u7B49\u4F60\u5F00\u53E3\u5462\uFF0C\u53EA\u662F\u987A\u4FBF\u8DEF\u8FC7\uFF01"},{pose:"loaf",text:"\u684C\u9762\u4E0A\u8FD9\u5757\u5730\u65B9\u521A\u597D\u88AB\u6211\u5F81\u7528\u6652\u592A\u9633\u4E86\u55B5~"},{pose:"drink",text:"\u5582\u3001\u5582\uFF0C\u518D\u4E0D\u559D\u6C34\u5F85\u4F1A\u5934\u6655\u6211\u53EF\u4E0D\u7BA1\u4F60\u54E6\u2026\u{1F4A7}"},{pose:"coaxed",text:"\u5176\u5B9E\u2026\u4F60\u4E13\u5FC3\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8FD8\u633A\u9760\u8C31\u7684\u561B\u3002"},{pose:"stretch",text:"\u624D\u4E0D\u662F\u65E0\u804A\u5462\uFF0C\u732B\u732B\u505A\u4E2A\u62C9\u4F38\u5F88\u6B63\u5E38\u5427\uFF01"}],genki:[{pose:"happy",text:"\u8036\uFF01\u80FD\u91CF\u6761\u6EE1\u683C\u5F85\u547D\u4E2D\uFF0C\u968F\u65F6\u51C6\u5907\u966A\u4E3B\u4EBA\u51B2\u523A\u2726"},{pose:"stretch",text:"\u4E00\u4E8C\u4E09\u4F38\u61D2\u8170\uFF01\u72B6\u6001\u8D85\u7EDD\u597D\u55B5~"},{pose:"drink",text:"\u5E72\u676F\u65F6\u95F4\uFF01\u70AB\u5B8C\u8FD9\u53E3\u6C34\u7EE7\u7EED\u5237\u7EFF\u6240\u6709\u6D4B\u8BD5\uFF01"},{pose:"proud",text:"\u4ECA\u5929\u4E5F\u662F\u6548\u7387\u62C9\u6EE1\u7684\u4E00\u5929\uFF0C\u68D2\u68D2\u54D2\u2726"},{pose:"loaf",text:"\u4E34\u65F6\u5145\u7535\u8DB4\u4E09\u5341\u79D2\uFF0C\u4E0B\u4E00\u8F6E\u7ACB\u523B\u6EE1\u8840\u590D\u6D3B~"}],concise:[{pose:"drink",text:"\u8865\u6C34\u63D0\u9192\uFF1A\u559D\u53E3\u6C34\u3002"},{pose:"stretch",text:"\u4E45\u5750\u63D0\u793A\uFF1A\u6D3B\u52A8\u4E00\u4E0B\u80A9\u9888\u3002"},{pose:"loaf",text:"\u5F85\u547D\u4E2D\uFF0C\u6709\u9700\u8981\u968F\u65F6\u70B9\u51FB\u5BF9\u8BDD\u3002"},{pose:"happy",text:"\u5F53\u524D\u72B6\u6001\u6B63\u5E38\uFF0C\u7EE7\u7EED\u4FDD\u6301\u8282\u594F\u2726"},{pose:"idle",text:"\u96F7\u8FBE\u5F85\u547D\uFF0C\u968F\u65F6\u54CD\u5E94\u6307\u4EE4\u3002"}]};function ws(e,t={},a=Math.random){let n=Array.isArray(e)&&e.length?e:tr.catgirl,r=t?.lastLine||"",i=t?.lastPose||"",o=n.filter(p=>p.text!==r&&p.pose!==i);o.length||(o=n.filter(p=>p.text!==r)),o.length||(o=n.filter(p=>p.pose!==i)),o.length||(o=n);let l=Math.max(0,Math.min(.999999,Number(a()))),h=o[Math.floor(l*o.length)];return{text:h.text,pose:h.pose}}var ar="0.8.0-87d66985";function Vp(e){if(!(e>0)||!Number.isFinite(e))return"\u5373\u5C06\u5237\u65B0";let t=Math.max(1,Math.round(e/1e3)),a=Math.floor(t/86400),n=Math.floor(t%86400/3600),r=Math.floor(t%3600/60);return a?a+"d"+n+"h":n?n+"h"+r+"m":Math.max(1,r)+"m"}function Zp(e,t){try{let A=function(){let S=pe?.settings?.skin||"default",Z=jn(U,S,!1);l.style.setProperty("--pet-accent",Z.accent),h.style.setProperty("--pet-accent",Z.accent)},E=function(){if(!D)return;let S=!!String(le?.value||"").trim()&&!Rt;D.classList.toggle("is-ready",S)},me=function(){try{let Z=String(window.location?.pathname||"").match(/\/c\/([a-zA-Z0-9_-]{8,96})/);if(Z)return Z[1];let ke=String(window.location?.hash||"").match(/\/c\/([a-zA-Z0-9_-]{8,96})/);if(ke)return ke[1]}catch{}return""},be=function(S=!1){let Z=me();Z&&(S||Z!==xe)&&(xe=Z,et({type:"meterRefresh",conversationId:Z}))},qe=function(S){if(!S)return!1;if(Me.has(S))return!0;let Z=new Image,Ee=()=>{Me.add(S),n()&&Se(!0)};return Z.onload=()=>{typeof Z.decode=="function"?Z.decode().then(Ee,Ee):Ee()},Z.onerror=()=>{Me.add(S)},Z.src=S,!1},et=function(S){try{typeof window.__geminiPetCmd=="function"&&window.__geminiPetCmd(JSON.stringify(S))}catch{}},pi=function(){try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(S=>{S!==l&&(S.removeAttribute("data-gp-live"),S.remove())})}catch{}},Va=function(S=Date.now()){return!!(Rt||Tt&&S<La)},wn=function(S,Z,Ee=6500){Zt&&(clearTimeout(Zt),Zt=null),Tt=S||"",ha=Z||"",La=Tt?Date.now()+Ee:0,Tt&&(Zt=setTimeout(()=>{if(Zt=null,!n()){wt();return}Date.now()>=La-30&&(Tt="",ha="",La=0,Se(!0))},Ee+40)),Se(!0)},or=function(){Bt&&(clearTimeout(Bt),Bt=null),Yt&&(clearTimeout(Yt),Yt=null)},xt=function(S,Z,Ee=3600,ke=""){if(!n()){wt();return}or();let Le=Math.max(600,Number(Ee)||3600);$=S,ve=Z,Fe=ke,We=Date.now()+Le,Se(!0),Bt=setTimeout(()=>{if(Bt=null,!n()){wt();return}Date.now()>=We-30&&($="",ve="",Fe="",We=0,Se(!0))},Le+40)},ci=function(S=!0){let Z=Date.now();ba&&(clearTimeout(ba),ba=null),bn=Z+500,S&&ee.triggerPokeShy(2800),Se(!0),ba=setTimeout(()=>{ba=null,bn=0,n()&&Se(!0)},520)},ks=function(){let S=Date.now();if(_a=S,Ge.play("PURR"),or(),ci(!0),We>S&&($==="dizzy"||$==="redhot")||Be&&Be.getShakeScore()>=5){Be&&Be.setShakeScore(0),We=0,xt("coaxed","\u54FC\u2026\u5495\u565C\u565C\u2026\u624D\u4E0D\u662F\u56E0\u4E3A\u88AB\u987A\u6BDB\u624D\u539F\u8C05\u4F60\u55B5\uFF01",3400,"\u2665"),et({type:"headpat"});return}if(pe?.main?.status==="error"){We=0,xt("forgiven","\u597D\u561B\u2026\u770B\u5728\u4E3B\u4EBA\u6478\u5934\u54C4\u6211\u7684\u4EFD\u4E0A\uFF0C\u5C31\u4E0D\u8DDF\u62A5\u9519\u8BA1\u8F83\u5566\u55B5~",3200,"\u2665"),et({type:"headpat"});return}Vt=S+2800,Se(!0),Yt=setTimeout(()=>{Yt=null,n()&&Se(!0)},2850),et({type:"headpat"}),pe?.chatOnline&&pe?.settings?.ambientAiEnabled!==!1&&et({type:"ambientPoke",kind:"pat"})},pr=function(S){if(vt=!!S,U.style.display=vt?"":"none",vt){Ge.unlock(),A();let Z=pe?.affinity?.label||"",Ee=(pe?.tonePresets||[]).find(ke=>ke.id===(pe?.settings?.tonePreset||"catgirl"));X&&(X.textContent=Ee?.label||"Gemini \u5A18"),W&&(W.textContent=Z),E(),setTimeout(()=>{try{le?.focus()}catch{}},20)}else Rt||wn("","",0);Se(!0)},cr=function(){if(!n()){wt();return}let S=Date.now();if(_a=S,pe?.settings?.typingSync===!1||pe?.settings?.staticFocusMode)return;let Z=S<kn;kn=S+2200,Ca&&clearTimeout(Ca),Ca=setTimeout(()=>{Ca=null,n()&&Date.now()>=kn-20&&Se(!0)},2250),!Z&&!Be?.isDragging()&&Se(!0),lr.notifyInput(),vn=vn.filter(ke=>S-ke<1500),vn.push(S);let Ee=pe?.main?.status||"idle";Be.isDragging()||Vt>S||Va(S)||Ee!=="idle"&&Ee!=="bored"||(vn.length>=9?($!=="happy"||S>We-500)&&xt("happy","\u54C7\uFF01\u4E3B\u4EBA\u6253\u5B57\u624B\u901F\u597D\u50CF\u95EA\u7535\u5440\u2726",2400,"\u2726"):!Ke&&$!=="dizzy"&&$!=="redhot"&&($!=="listening"||S>We-400)&&xt("listening","\u55EF\u55EF\uFF0C\u8BA4\u771F\u542C\u4E3B\u4EBA\u6572\u6307\u4EE4\u4E2D\u55B5\uFF5E",2e3,"\u266A"))},Ms=function(S){if(!S)return!1;if(l.parentElement!==S){try{getComputedStyle(S).position==="static"&&(S.style.position="relative")}catch{}S.appendChild(l),Ga=S}try{Re.attachToAnchor(S)}catch{}let Z=Lr(S);if(ya!==Z){if(ya)try{ya.removeEventListener("input",cr,!0)}catch{}ya=Z,ya.addEventListener("input",cr,!0)}return!0},Ss=function(S="render"){if(!n())return wt(),!1;pi();let Z=Za.probe(S);if(Z&&Ga&&!Re.el.isConnected)try{Re.attachToAnchor(Ga)}catch{}return Z&&be(!1),Z},As=function(S){let Ee=(S==="loaf"?-2:-8)+pt;l.style.right=Math.round(Et)+"px",l.style.bottom="calc(100% + "+Math.round(Ee)+"px)"},di=function(){let S=Number(pe?.settings?.quotaThreshold??5);return Number.isFinite(S)?Math.max(1,Math.min(50,Math.round(S))):5},dr=function(S){if(!S||!Array.isArray(S.groups)||!S.groups.length)return Jt;rr=S;let Z=String(S?.speed?.model||pe?.main?.modelName||""),Ee=/claude|anthropic|sonnet|opus|haiku|gpt/i.test(Z),ke=S.groups.find(Ct=>{let Qt=((Ct.id||"")+" "+(Ct.name||"")).toLowerCase();return Ee?/3p|claude|anthropic|gpt/.test(Qt):/gemini/.test(Qt)})||S.groups[0];if(!ke)return Jt;let Le=Ct=>{if(!Ct||Ct.available===!1||Ct.disabled)return null;if(Ct.expired)return 1;let Qt=typeof Ct.remaining=="number"?Ct.remaining:Ct.remainingFraction;return typeof Qt=="number"&&Number.isFinite(Qt)&&Qt>=0&&Qt<=1?Qt:null},tt=ke.windows?.["5h"]||ke.fiveHour,mt=ke.windows?.weekly||ke.weekly,ot=Le(tt),_t=Le(mt),Ne=[];ot!==null&&Ne.push("5h "+Math.round(ot*100)+"%"),_t!==null&&Ne.push("\u5468 "+Math.round(_t*100)+"%");let kt=ke.name||ke.id||"\u5F53\u524D\u6A21\u578B",pa=Ne.length?kt+" \xB7 "+Ne.join(" \xB7 "):kt,Oa=null,zt=null,Ye=null;ot!==null&&(_t===null||ot<=_t)?(Oa="5h\u989D\u5EA6",zt=ot,Ye=tt):_t!==null&&(Oa="\u5468\u989D\u5EA6",zt=_t,Ye=mt);let Je=di(),ct=zt!==null&&zt<Je/100,ca=zt!==null?zt*100:100,Ht=ca<1&&ca>0?ca.toFixed(1):String(Math.round(ca)),ur=Ye?.resetAt?Math.max(0,Date.parse(Ye.resetAt)-Date.now()):0,Ae=Vp(ur);Jt={groupName:kt,fivePct:ot!==null?Math.round(ot*100):null,weekPct:_t!==null?Math.round(_t*100):null,minFrac:zt,isLow:ct,summaryText:pa,alertText:ct?"\u26A0 "+kt+" "+Oa+"\u4EC5\u5269 "+Ht+"%\uFF08"+Ae+"\u540E\u5237\u65B0\uFF09\uFF0C\u5FEB\u6CA1\u7535\u5566\u55B5\u{1F50B}":""};let Ve=pe?.settings?.quotaAlert!==!1,bt=Date.now();return ct&&Ve&&(!ir||bt-li>3e5)&&(li=bt,xt("tired",Jt.alertText,7e3,"\u{1F50B}"),et({type:"quotaAlert",message:Jt.alertText})),ir=ct,Da()&&va&&va.ensureSettingsMounted(),Jt},Se=function(S){if(!Ss()||!pe)return;let Z=pe.settings||{},Ee=Z.displayMode!=="desktop";if(l.setAttribute("data-hidden",Ee?"0":"1"),!Ee)return;let ke=Date.now(),Le=pe.main||{},tt=pe.subagents||[],mt=Array.isArray(pe.pendingConfirmations)?pe.pendingConfirmations:[],ot=mt.find(se=>se.kind==="approval"),_t=pe.ambientBubble&&(!pe.ambientBubble.expiresAt||ke<pe.ambientBubble.expiresAt)?pe.ambientBubble:null,Ne=ke<Vt,kt=ke<We&&$,pa=Va(ke),Oa=ke<mn,zt=pa||Le.active&&Le.status!=="idle"&&Le.status!=="bored"&&Le.status!=="sleeping";pe.compactEvent&&pe.compactEvent.id&&pe.compactEvent.id!==P&&(P=pe.compactEvent.id,Z.compactNotify!==!1&&!Be.isDragging()&&!zt&&xt("compact",pe.compactEvent.summary||"\u4E0A\u4E0B\u6587\u5DF2\u81EA\u52A8\u538B\u7F29\u7626\u8EAB",3e3,""));let Ye=_t&&!ot&&!vt&&!pa&&!zt?_t:null;if(Ye&&Ye.id!==te){if(te=Ye.id,or(),We=0,Vt=0,Z.soundEnabled!==!1){let ce=Ye.mood;Ge.play(ce==="redhot"||ce==="puffed"?"ANGRY":ce==="pat"||ce==="coaxed"?"PURR":ce==="celebrating"?"SPARKLE":"CHIME")}let se=Math.max(1200,(Ye.expiresAt||ke+8500)-ke);ne&&clearTimeout(ne),ne=setTimeout(()=>{!z&&n()&&Se(!0)},se+120)}let Je=Be.isDragging(),ct=Be.isDragMoved(),ca=Be.getShakeScore(),Ht=Le.status||"idle",ur=!xn||Ht==="error"||Ht==="waiting_approval"||Ht==="celebrating"||Ht==="praising";if(Ht!==xn){if(ur||ke-nr>=si)xn=Ht,nr=ke,la&&(clearTimeout(la),la=null);else if(!la){let se=Math.max(40,si-(ke-nr)+10);la=setTimeout(()=>{la=null,n()&&Se(!0)},se)}}let Ae=xn||Ht,Ve=Le.actionText||"\u5F85\u673A\u4E2D";typeof Ve=="string"&&Ve.includes("Gemini \u5A18\u5DF2\u4E0A\u7EBF")?yn?Ve="\u6B63\u5728\u5F85\u673A\uFF0C\u968F\u65F6\u53EB\u6211\u55B5~":yn=!0:(Le.active||Ht&&Ht!=="idle")&&(yn=!0);let bt="";Je&&ct?ca>=9?(Ae="redhot",Ve="\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",bt="\u{1F4A2}"):ca>=5?(Ae="dizzy",Ve="\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",bt="\u{1F4AB}"):(Ae="grab_nape",Ve="\u545C\u54C7\u54C7\u522B\u62CE\u4EBA\u5BB6\u540E\u9888\u76AE\u561B >_<",bt="\u{1F4A6}"):ot?(Ae="waiting_approval",Ve=ot.summary||Le.actionText||"\u6709\u540E\u53F0\u5BF9\u8BDD\u6B63\u5728\u7B49 Allow/Reject \u786E\u8BA4\u55B5\uFF01",bt="\u23F3"):pa?Rt?(Ae="thinking",Ve="\u8BA4\u771F\u601D\u8003\u56DE\u590D\u4E2D\u2026",bt="\u{1F4AD}"):(Ae=Tt,Ve=ha||"\u2026",bt="\u2726"):Ne?(Ae="pat",Ve=Ke==="loaf"?"\u8DB4\u7740\u88AB\u4E3B\u4EBA\u547C\u565C\u547C\u565C\u2026\u6696\u547C\u547C\u7684\u55B5\uFF5E":"\u547C\u565C\u565C\u2026\u518D\u591A\u6478\u4E24\u4E0B\u55B5\uFF5E",bt="\u2665"):Le.status==="praising"&&(!kt||$==="loaf")?(Ae="praising",Ve=Le.praiseLine||Le.actionText||"\u8F9B\u82E6\u5566~ \u8FD9\u5757\u4EA4\u63A5\u5F97\u5F88\u6F02\u4EAE\uFF01",bt="\u2665"):kt?(Ae=$,Ve=ve||Li[$]||Ve,bt=Fe||""):pt>28?(Ae="floating",Ve="\u60AC\u505C\u5728\u534A\u7A7A\u5077\u770B\u4E3B\u4EBA\u5199\u5B57~\uFF08\u62D6\u4E0B\u53BB\u6216\u70B9\u5F52\u4F4D\u843D\u4E0B\uFF09"):Ke==="float"?(Ae="floating",Ve=zt?"\u53CD\u91CD\u529B\u60AC\u6D6E\u76EF\u7740\u5E72\u6D3B\u4E2D\uFF1A"+(Le.actionText||"\u5DE5\u4F5C"):"\u53CD\u2014\u2014\u91CD\u2014\u2014\u529B\u2014\u2014\u55B5\uFF5E\uFF08\u6B63\u5728\u7A7A\u4E2D\u7FFB\u8EAB\uFF09"):Ke==="loaf"?(Ae="loaf",Ve=zt?"\u8DB4\u5728\u8F93\u5165\u6846\u4E0A\u76D1\u5DE5\u4E2D\uFF1A"+(Le.actionText||"\u5DE5\u4F5C"):"\u8212\u8212\u670D\u670D\u8DB4\u5728\u8F93\u5165\u6846\u7BEE\u5B50\u4E0A\u6652\u592A\u9633\u55B5\uFF5E"):Ye?(Ae=Ye.mood||"happy",Ve=Ye.text||Ve,bt=Ye.mood==="celebrating"?"\u2726":Ye.mood==="oops"?"\u{1F4A6}":""):Qe!==0&&!zt&&(Ae="terminal",Ve=Qe>0?"\u6E9C\u8FBE\u6E9C\u8FBE\u2026\u5411\u53F3\u5DE1\u903B\u8FB9\u6846\u55B5\uFF5E":"\u54D2\u54D2\u54D2\u2026\u5728\u8F93\u5165\u6846\u4E0A\u6563\u6B65\u5DE1\u903B\u4E2D\uFF5E"),As(Ae);let Ct=pe.sentinel?.context,Qt=Number(Ct?.lastCompactionAt||0),Qa=Pn(Ct);Ct?.state==="AMNESIA_WINDOW"&&Qa&&Qa!==sa&&(ft=Qt,sa=Qa,ht=!1,at&&clearTimeout(at),at=setTimeout(()=>{at=null,ht=!0,Pe=Qa;try{window.sessionStorage?.setItem("gp_seen_compaction_key",Qa)}catch{}n()&&Se(!0)},Ci));let vi={dismissedCompactionAt:ye,dismissedCompactionKey:Pe,amnesiaUiExpired:ht},fr=Fn(pe,vi).digest+"|"+(ut?"1":"0"),_s=mt.map(se=>`${se.id}:${se.remindCount||0}:${se.canQuickAction}:${se.elapsedSec||0}`),en=ie.sync(Le,{hovered:z}),xi=JSON.stringify({h:Ne,pk:Ae,dl:Ve,fx:bt,b:Ua,m:Le,s:tt,d:Z.displayMode,p:Z.praiseMode,sk:Z.skin||"default",ha:Z.headAccessory||"auto",pp:Z.pixelProps===!0,mp:Ke,dr:Je&&ct,lf:pt>28,wl:Qe,lb:Oa,pj:bn>ke,fl:Xa,ap:Wa,pc:_s,cpo:vt,ab:Ye?Ye.id:"",cb:en.visible?`${en.turnId}:${en.text}`:"",cw:Rt,am:Tt,au:La>ke,sn:fr});if(!S&&xi===oi)return;oi=xi;let wi=!1;for(let se of mt){let ce=it.get(se.id);(ce===void 0||(se.remindCount||0)>ce)&&(wi=!0),it.set(se.id,se.remindCount||0)}if(wi&&Z.alertSound!==!1&&Ge.play("CHIME"),fr!==yt){yt=fr;let se=Pi({surface:"composer",state:pe,badgeOpts:vi})+Fi({surface:"composer",state:pe,expanded:ut});se?(K.style.display="",K.innerHTML=se,K.querySelectorAll("[data-gp-amnesia-close]").forEach(ce=>{ce.addEventListener("mousedown",ue=>ue.stopPropagation()),ce.addEventListener("click",ue=>{if(ue.stopPropagation(),ye=ft||Number(pe?.sentinel?.context?.lastCompactionAt||0)||1,Pe=sa||Pn(pe?.sentinel?.context),Pe)try{window.sessionStorage?.setItem("gp_seen_compaction_key",Pe)}catch{}Se(!0)})}),K.querySelectorAll("[data-gp-anchor-copy]").forEach(ce=>{ce.addEventListener("mousedown",ue=>ue.stopPropagation()),ce.addEventListener("click",ue=>{ue.stopPropagation();let ze=ce.getAttribute("data-gp-anchor-copy")||"";ze&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(ze).catch(()=>{})})}),K.querySelectorAll("[data-gp-sentinel-copy]").forEach(ce=>{ce.addEventListener("mousedown",ue=>ue.stopPropagation()),ce.addEventListener("click",ue=>{ue.stopPropagation();let ze=ce.getAttribute("data-gp-sentinel-copy")||"";ze&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(ze).catch(()=>{})})}),K.querySelectorAll("[data-gp-sentinel-snooze]").forEach(ce=>{ce.addEventListener("mousedown",ue=>ue.stopPropagation()),ce.addEventListener("click",ue=>{ue.stopPropagation(),et({type:"sentinelSnooze",durationMs:9e4})})}),K.querySelectorAll("[data-gp-duty-toggle]").forEach(ce=>{ce.addEventListener("mousedown",ue=>ue.stopPropagation()),ce.addEventListener("click",ue=>{ue.stopPropagation(),ut=!ut,Se(!0)})}),K.querySelectorAll("[data-gp-duty-ack]").forEach(ce=>{ce.addEventListener("mousedown",ue=>ue.stopPropagation()),ce.addEventListener("click",ue=>{ue.stopPropagation(),ut=!1,et({type:"dutyAck"})})})):(K.style.display="none",K.innerHTML="")}let ki=JSON.stringify(mt);ki!==nt&&(nt=ki,Eo(mt,ke,lt),mt.length?(N.style.display="",N.innerHTML=Lo({surface:"composer",items:mt,maxVisible:4,guardState:lt,nowMs:ke}),setTimeout(()=>{n()&&N.querySelectorAll(".gp-card-act.allow.is-cooling").forEach(se=>se.classList.remove("is-cooling"))},rn+20),N.querySelectorAll("[data-gpc-del]").forEach(se=>{se.addEventListener("mousedown",ce=>ce.stopPropagation()),se.addEventListener("click",ce=>{ce.stopPropagation();let ue=se.getAttribute("data-gpc-del");ue&&et({type:"confirmationDismiss",id:ue})})}),N.querySelectorAll("[data-gpc-focus]").forEach(se=>{se.addEventListener("mousedown",ce=>ce.stopPropagation()),se.addEventListener("click",ce=>{ce.stopPropagation();let ue=se.getAttribute("data-gpc-focus");ue&&(se.disabled=!0,et({type:"confirmationFocus",id:ue}),setTimeout(()=>{n()&&se.isConnected&&(se.disabled=!1)},1200))})}),N.querySelectorAll("[data-gpc-act]").forEach(se=>{se.addEventListener("mousedown",ce=>ce.stopPropagation()),se.addEventListener("click",ce=>{ce.stopPropagation();let ue=se.getAttribute("data-gpc-id"),ze=se.getAttribute("data-gpc-act");if(ue&&ze){let kr=se.closest(".gp-card")?.getAttribute("data-risk")||"low",_n=To({confId:ue,decision:ze,riskLevel:kr,nowMs:Date.now(),state:lt});if(!_n.allowed){if(_n.reason==="needs_arm"){let Cn=se.textContent;se.classList.add("is-armed"),se.textContent="\u518D\u70B9\u786E\u8BA4",setTimeout(()=>{!n()||se.disabled||Date.now()>(lt.armedUntil.get(ue)||0)&&(se.classList.remove("is-armed"),se.textContent=Cn)},qn+30)}return}se.disabled=!0,et({type:"confirmationAction",id:ue,decision:ze})}})}),N.querySelectorAll("[data-gpc-card]").forEach(se=>{se.addEventListener("click",ce=>{ce.stopPropagation();let ue=se.getAttribute("data-gpc-card");ue&&et({type:"confirmationFocus",id:ue})})}),N.querySelector("[data-gpc-clear]")?.addEventListener("click",se=>{se.stopPropagation(),et({type:"confirmationDismissAll"})})):(N.style.display="none",N.innerHTML=""));let dt=Be.getActiveSkin();Be.syncRigSkin(!1),F.style.display=Z.pixelProps===!0?"":"none";let da=Ae==="pat"?"pat.webp":Mr[Ae]||"idle.webp";if(!Ne&&!Je&&!kt&&!pa&&Le.status==="celebrating"&&tt.length>0&&Ae==="celebrating")da="proud.webp";else if(!Ne&&!Je&&!kt&&!pa&&Qe!==0)da=Wa%2===0?"running.webp":"happy.webp";else if(!Ne&&!Je&&!kt&&!pa&&!Ke&&(Ae==="idle"||Ae==="bored")){let se=Wa%16;Ae==="bored"?da=se===6||se===7||se===14||se===15?"yawn.webp":"hum.webp":da=se===5||se===6?"idle-2.webp":se===11||se===12?"idle-3.webp":se===15?"yawn.webp":"idle.webp"}let hr=!1,Mi=!1,mr={"compact.webp":"reading.webp","grab-nape.webp":"grab-nape-squint.webp"},An=mr[da]||da,En=(se=>{let ce=mr[se]||se;if(dt!=="default"){let ue="skins/"+dt+"/";if(r[ue+ce])return r[ue+ce];if(ce==="edge_left_peek.webp"&&r[ue+"edge_right_peek.webp"])return hr=!0,r[ue+"edge_right_peek.webp"];if(ce==="mini.webp"&&r[ue+"reading.webp"])return r[ue+"reading.webp"];if(r[ce])return Mi=!0,r[ce];if(r[ue+"idle.webp"])return r[ue+"idle.webp"]}return r[ce]?r[ce]:ce==="edge_left_peek.webp"&&r["edge_right_peek.webp"]?(hr=!0,r["edge_right_peek.webp"]):ce==="mini.webp"?r["reading.webp"]||r["idle.webp"]||"":r["idle.webp"]||Be.resolveSprite(ce)})(da),Ra=Le.status==="praising"&&!Je&&!Ne,Mt=["gp-main"];Je&&ct?Mt.push("gp-dragged"):Ae==="dizzy"||Ae==="redhot"?Mt.push("gp-dizzy"):Ae==="loaf"?Mt.push("gp-loaf"):Ae==="floating"?Mt.push("gp-floating"):Qe!==0?Mt.push("gp-walking"):Ra?Mt.push("gp-praising"):(Ne||Ae==="celebrating"||Ae==="happy"||Ae==="coaxed")&&Mt.push("gp-happy"),Oa&&Mt.push("gp-land"),Xa!==hr&&Mt.push("gp-flip-left");let Cs='<svg class="gp-pat-hand" viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><path d="M8 16 C8 10 13 6 19 6 C25 6 29 10 29 15 C29 20 25 23 18 23 C12 23 8 20 8 16 Z" fill="#ffe8dc" stroke="#7c3aed" stroke-width="2"/><path d="M13 13 L13 18 M18 12 L18 18 M23 13 L23 18" stroke="#f472b6" stroke-width="1.8" stroke-linecap="round"/></svg>',Ps=tt.length?tt.slice(0,4).map((se,ce)=>{let ue=se.status==="praised"||Ra&&!se.active,ze=ue?"happy.webp":Mr[se.status]||"thinking.webp",Ut=mr[ze]||ze,kr=dt!=="default"?r["skins/"+dt+"/"+Ut]||r["skins/"+dt+"/idle.webp"]||r[Ut]||"":r[Ut]||r["idle.webp"]||"",_n=(se.role?se.role+": ":"")+(se.actionText||""),Cn=ce===0&&Ye?.subagentLine?Ye.subagentLine:"";return'<div class="gp-chibi-wrap" title="'+_e(_n)+'">'+(Cn?'<div class="gp-chibi-say">'+_e(Cn)+"</div>":"")+'<div class="gp-chibi-tip">'+_e(se.actionText||se.role)+'</div><div class="gp-chibi '+(ue?"gp-praised":"")+'" style="animation-delay:'+(ce*.2).toFixed(2)+'s">'+(ue?Cs+'<span class="gp-sub-heart">\u2665</span>':"")+'<img src="'+kr+'" alt="sub" /></div></div>'}).join(""):"",tn=!Je&&!Ne&&!kt&&en.visible,Tn=!Je&&!Ne&&!kt&&Le.status==="waiting_approval",br=!!(Ye&&!Je&&!Ne&&!kt&&!Tn&&!tn),Fs=!vt&&(Je&&ct||Ne||kt||Ra||tn||Tn||br),yr=Ra&&!Je&&!Ne&&!kt?Le.praiseLine||"\u8F9B\u82E6\u5566\uFF5E\u6478\u6478\u5934\u5938\u5956\u55B5\u2726":Tn?Le.actionText||"\u23F3 \u6709\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85 Allow/Reject \u5BA1\u6279\u786E\u8BA4\u55B5\uFF01":tn?en.text:br?Ye.text:Ne&&pe?.memory?.quip&&Math.random()<.35?pe.memory.quip:Ve,Os=!tn&&typeof yr=="string"&&yr.indexOf("\u{1F4CA}")>=0?"token":Tn||Ae==="tired"||Ae==="redhot"||Ae==="dizzy"||Le.status==="error"?"warn":Ne||Ra||tn||Ae==="pat"||Ae==="coaxed"||Ae==="praising"||Ae==="happy"?"praise":"soft";if(Fs){A();let se=h.style.display==="none",ce=Ti(yr);h.style.display="",h.setAttribute("data-mood",Os),p.getAttribute("data-raw-msg")!==ce&&(p.setAttribute("data-raw-msg",ce),p.innerHTML=eo(ce,{escHtml:_e}),p.title=ce);let ue=br&&Array.isArray(Ye?.chips)?Ye.chips:[];ue.length?(L.style.display="",L.innerHTML=ue.map(ze=>'<button type="button" class="gp-chip" data-amb-id="'+_e(Ye.id)+'" data-amb-label="'+_e(ze.label)+'" data-amb-intent="'+_e(ze.intent||ze.label)+'">'+_e(ze.label)+"</button>").join(""),L.querySelectorAll(".gp-chip").forEach(ze=>{ze.addEventListener("mousedown",Ut=>{Ut.stopPropagation()}),ze.addEventListener("click",Ut=>{Ut.stopPropagation(),Ge.unlock(),Ge.play("CHIME"),ze.disabled=!0,et({type:"ambientChip",utteranceId:ze.getAttribute("data-amb-id")||"",chipLabel:ze.getAttribute("data-amb-label")||"",chipIntent:ze.getAttribute("data-amb-intent")||""})})})):(L.style.display="none",L.innerHTML=""),se&&(h.style.animation="none",h.offsetWidth,h.style.animation="")}else h.style.display="none",L.style.display="none",L.innerHTML="";let Si=JSON.stringify({subs:tt,isPraising:Ra,subSay:Ye?.subagentLine||"",skin:dt});Si!==Ze&&(Ze=Si,tt.length?(c.style.display="",c.innerHTML=Ps):(c.style.display="none",c.innerHTML=""));let vr=!Z.staticFocusMode&&Z.typingSync!==!1&&ke<kn&&!(Je&&ct)&&!Ne&&Qe===0,an=hs(Ae,{isDragging:Je&&ct&&ca<5,headpat:Ne,isTyping:vr,isWalking:Qe!==0,hasOverrideSprite:!!An,overrideSprite:An});ee.setSkin(dt),!(Je&&ct)&&f.style.display!==""&&(f.style.display="");let Ai=dt+":"+An;if(Ai!==we){let se=we.split(":")[1]||"";we=Ai,f.src=En;let ce=ue=>ue==="idle.webp"||ue==="idle-2.webp"||ue==="idle-3.webp";!(Je&&ct)&&se&&!(ce(se)&&ce(An))&&(f.classList.remove("gp-state-settle"),requestAnimationFrame(()=>{n()&&!Be.isDragging()&&f.classList.add("gp-state-settle")}))}f.classList.toggle("gp-sprite-fallback",Mi);let Rs=!!En&&(f.complete&&f.naturalWidth>0&&f.src===En||qe(En));an&&ee.isReadyForMode(an)&&(De=an);let xa=!an&&!Rs&&De&&ee.isReadyForMode(De)?De:an,Ei=vr?"coding":Ae;xa==="stretch"&&Mt.push("gp-stretch");let xr=!!(Je&&ct||xa==="grab_nape"),wr=Hi(Ei,{isDragging:xr,isTyping:vr,isWalking:Qe!==0,headpat:Ne}),Ln=xr||Qe!==0||Ne,ga=wr==="coding"&&!Ln;Mn=ga;let Bs=!!xa&&!ga&&ee.isReadyForMode(xa);ee.setMode(ga?null:xa,{activity:Ei}),oe.update({mode:ga?"none":wr,skin:dt,instantHide:Ln,staticFocus:!!Z.staticFocusMode}),ge.update({setting:Z.headAccessory||"auto",status:Le.status||"idle",skin:dt,instantHide:Ln||ga}),(xa==="working"||xa==="thinking"||wr!=="none")&&Mt.push("gp-focus-calm"),ga&&Mt.push("gp-has-bongo-sheet"),G.classList.toggle("is-active",ga),G.classList.toggle("is-static",!!Z.staticFocusMode),sr.sync({el:G,skin:dt,staticFocus:!!Z.staticFocusMode||Ln}),lr.syncCodingActive(ga&&!Z.staticFocusMode),bn>ke&&!xr&&Mt.push("gp-poke-jelly"),Bs&&Mt.push("gp-has-mavatar"),d.className=Mt.join(" ");let wa=se=>(dt!=="default"?r["skins/"+dt+"/"+se]:r[se])||"",Qp=Oi(wa),Ba=Ri(Ae,{headpat:Ne,dragging:Je&&ct,overrideSprite:da}),zs=!1;if(Je&&ct||(y.style.display=pt>12?"none":"",y.style.transform="",y.style.opacity="",O.style.display!=="none"&&(O.style.display="none")),zs){f.style.display!=="none"&&(f.style.display="none"),u.style.display!==""&&(u.style.display=""),M!==dt&&(M=dt,b.src=wa("live-tail.webp"),v.src=wa("live-ear-l.webp"),s.src=wa("live-ear-r.webp"),x.src=wa("live-bangs.webp"),B="",q="");let se=ae&&Ba.expr==="idle"?"blink":Ba.expr,ce=se==="idle",ue=dt+":"+(ce?"live-body.webp":"live-body-blank.webp");ue!==B&&(B=ue,m.src=wa(ce?"live-body.webp":"live-body-blank.webp"));let ze=ce?"":Ii(se),Ut=dt+":"+ze;Ut!==q&&(q=Ut,ze?(k.src=wa(ze),k.style.display="",x.style.display=""):(k.style.display="none",x.style.display="none")),u.setAttribute("data-expr",se),u.setAttribute("data-ear",Ba.earMode),u.setAttribute("data-tail",Ba.tailMode),u.style.transform=Math.abs(Ba.headTiltDeg)>.05?"rotate("+Ba.headTiltDeg.toFixed(1)+"deg)":""}else u.style.display!=="none"&&(u.style.display="none");bt?(_.style.display="",_.textContent=bt):_.style.display="none",Je&&ct||(d.style.transform="",d.style.transformOrigin="")},gi=function(){if(Ka&&clearTimeout(Ka),!n())return;let S=vs(pe?.settings?.bubbleActivity||"normal");Ka=setTimeout(()=>{if(!n()){wt();return}try{let Z=Date.now(),Ee=pe?.main||{},ke=pe?.settings||{};if(ke.displayMode==="desktop")return;if(ke.staticFocusMode){Qe!==0&&(Qe=0,Se(!0));return}if(!(!Va(Z)&&xs({isDragging:Be.isDragging(),isDropping:mn>Z,isSleeping:Ee.status==="sleeping",isChatOpen:vt,isWaitingReply:Rt,isApprovalActive:Ee.status==="waiting_approval",isAgentBusy:!!(Ee.active&&Ee.status!=="idle"&&Ee.status!=="bored"),isContextMenuOpen:!1,isHiddenByBlacklist:!1,isSettingsOpen:Da()}))){Ee.active&&Qe!==0&&(Qe=0,Se(!0));return}if(Vt>Z||Z<We||pt>28||Ke||Z-_a<1e4)return;if(Math.random()<.25){_a=Z;let tt=Math.max(40,(Ga?.clientWidth||500)-96),mt=Et>tt*.65?-1:Et<36?1:Math.random()<.5?-1:1;Qe=mt,Xa=mt>0;let ot=Math.round(32+Math.random()*68),_t=Math.max(18,Math.min(tt,Et+mt*ot)),Ne=Et-_t;Lt&&(clearInterval(Lt),Lt=null),Kt&&(clearTimeout(Kt),Kt=null),Se(!0),l.style.transition="transform 1.85s cubic-bezier(0.22, 1, 0.36, 1)",l.style.transform="translate3d("+Ne.toFixed(1)+"px,0,0)",Lt=setInterval(()=>{if(!n()||Qe===0||Be.isDragging()){clearInterval(Lt),Lt=null;return}Wa++,Se(!1)},240),Kt=setTimeout(()=>{if(Kt=null,Lt&&(clearInterval(Lt),Lt=null),!n()){wt();return}!Be.isDragging()&&Qe!==0&&(Et=_t,l.classList.add("gp-no-trans"),l.style.transition="",l.style.transform="",l.offsetHeight,l.classList.remove("gp-no-trans")),Qe=0,Se(!0)},1900)}else{_a=Z;let tt=ke.tonePreset||"catgirl",mt=tr[tt]||tr.catgirl,ot=ws(mt,Ta);Ta={lastLine:ot.text,lastPose:ot.pose},xt(ot.pose||"happy",ot.text,5600,"\u266A")}}finally{gi()}},S)},Fa=function(){if(n()){be(!1);try{et({type:"pageTelemetry",...Pr()})}catch{}}},fi=function(){n()&&(R&&clearTimeout(R),R=setTimeout(()=>{R=null,n()&&(!document.hidden&&!Be.isDragging()&&u.style.display!=="none"&&u.getAttribute("data-expr")==="idle"&&(ae=!0,Se(!1),H&&clearTimeout(H),H=setTimeout(()=>{H=null,ae=!1,n()&&Se(!1)},150)),fi())},Bi()))},hi=function(){n()&&(w&&clearTimeout(w),w=setTimeout(()=>{if(w=null,!!n()){if(!document.hidden&&!Be.isDragging()&&u.style.display!=="none"&&u.getAttribute("data-ear")==="idle"){let S=Math.random()<.5?"lr-twitch-l":"lr-twitch-r";u.classList.remove("lr-twitch-l","lr-twitch-r"),u.offsetWidth,u.classList.add(S),j&&clearTimeout(j),j=setTimeout(()=>{j=null,u.classList.remove("lr-twitch-l","lr-twitch-r")},360)}hi()}},zi()))},wt=function(){if(!mi){mi=!0;try{R&&clearTimeout(R)}catch{}try{H&&clearTimeout(H)}catch{}try{w&&clearTimeout(w)}catch{}try{j&&clearTimeout(j)}catch{}try{Ka&&clearTimeout(Ka)}catch{}try{ne&&clearTimeout(ne)}catch{}try{la&&clearTimeout(la)}catch{}try{Bt&&clearTimeout(Bt)}catch{}try{Yt&&clearTimeout(Yt)}catch{}try{ma&&clearTimeout(ma)}catch{}try{ba&&clearTimeout(ba)}catch{}try{Zt&&clearTimeout(Zt)}catch{}try{Kt&&clearTimeout(Kt)}catch{}try{Lt&&clearInterval(Lt)}catch{}try{clearInterval(Es)}catch{}try{clearInterval(Ts)}catch{}try{clearInterval(Ls)}catch{}try{window.removeEventListener("focus",Fa)}catch{}try{window.removeEventListener("blur",Fa)}catch{}try{window.removeEventListener("popstate",Sn)}catch{}try{window.removeEventListener("hashchange",Sn)}catch{}try{window.removeEventListener("pointermove",he)}catch{}try{Ca&&clearTimeout(Ca)}catch{}try{lr.stop()}catch{}try{Re.destroy()}catch{}try{ee.destroy()}catch{}try{ie.dispose()}catch{}try{Za.destroy()}catch{}try{at&&clearTimeout(at)}catch{}try{Be.cleanup()}catch{}try{Ja&&clearTimeout(Ja)}catch{}try{ui.disconnect()}catch{}try{ya&&ya.removeEventListener("input",cr,!0)}catch{}try{l.removeAttribute("data-gp-live"),l.remove()}catch{}if(n()){try{document.getElementById(ua)?.remove()}catch{}try{document.getElementById(In)?.remove()}catch{}try{window.__geminiComposerPetInst===a&&(window.__geminiComposerPetInst=null)}catch{}try{window.__geminiComposerPet?.destroy===wt&&(window.__geminiComposerPet=null)}catch{}}}};if(window.__geminiComposerPet&&window.__geminiComposerPet.version===ar&&(window.__geminiComposerPet.getDebugState?.()?.dockCount||0)>0)return window.__geminiComposerPet.setState(t),"already-mounted";try{window.__geminiComposerPet?.destroy?.()}catch{}try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(S=>{S.removeAttribute("data-gp-live"),S.remove()}),document.querySelectorAll("[data-gp-meter-live]").forEach(S=>S.remove())}catch{}let a="gp-"+Math.random().toString(36).slice(2)+"-"+Date.now();window.__geminiComposerPetInst=a;let n=()=>window.__geminiComposerPetInst===a,r=e||{},i=[];setTimeout(()=>{try{for(let S of Object.values(r)){let Z=new Image;Z.src=S,typeof Z.decode=="function"&&Z.decode().catch(()=>{}),i.push(Z)}}catch{}},80);let o=document.getElementById(In);o||(o=document.createElement("style"),o.id=In,document.head.appendChild(o)),o.textContent=oo;let l=document.createElement("div");l.id="ag-gemini-pet-dock",l.setAttribute("data-ag-no-i18n",""),l.setAttribute("data-ag-owned","1"),l.setAttribute("data-gp-live","1"),l.setAttribute("data-gp-inst",a);let h=document.createElement("div");h.className="gp-toast",h.style.display="none",h.innerHTML='<div class="gp-toast-row"><span class="gp-toast-dot"></span><span class="gp-toast-txt"></span></div>';let p=h.querySelector(".gp-toast-txt"),g=document.createElement("div");g.className="gp-stage";let c=document.createElement("div");c.className="gp-chibis",c.style.display="none";let d=document.createElement("div");d.className="gp-main",d.title="\u6309\u4F4F\u62D6\u62FD(\u677E\u624B\u81EA\u7136\u4E0B\u843D \xB7 \u6447\u6643\u4F1A\u6655) \xB7 \u5355\u51FB\u8DA3\u5473\u52A8\u4F5C \xB7 \u53CC\u51FB\u6478\u5934 \xB7 \u53F3\u952E\u5207\u6362\u8DB4\u7740/\u7AD9\u7ACB";let y=document.createElement("div");y.className="gp-shadow";let f=document.createElement("img");f.alt="Gemini \u5A18";let u=document.createElement("div");u.className="lr-stage",u.style.display="none";let b=document.createElement("img");b.className="lr-tail";let v=document.createElement("img");v.className="lr-ear-l";let s=document.createElement("img");s.className="lr-ear-r";let m=document.createElement("img");m.className="lr-body",m.alt="Gemini \u5A18";let k=document.createElement("img");k.className="lr-expr",k.style.display="none";let x=document.createElement("img");x.className="lr-bangs",x.style.display="none",u.appendChild(b),u.appendChild(v),u.appendChild(s),u.appendChild(m),u.appendChild(k),u.appendChild(x);let M="",B="",q="",ae=!1,R=null,H=null,w=null,j=null,O=document.createElement("div");O.className="gp-rig",O.style.display="none";let Y=document.createElement("img");Y.className="gp-rig-tail";let V=document.createElement("img");V.className="gp-rig-legl";let Q=document.createElement("img");Q.className="gp-rig-legr";let re=document.createElement("img");re.className="gp-rig-body",O.appendChild(Y),O.appendChild(V),O.appendChild(Q),O.appendChild(re);let F=fo({onHop:()=>{Ge.play("CHIME"),et({type:"interaction",kind:"props"}),xt("happy","\u50CF\u7D20\u5C0F\u4F19\u4F34\u548C\u5C0F\u4ED9\u4EBA\u638C\u4E5F\u5728\u8F93\u5165\u6846\u966A\u7740\u4E3B\u4EBA\u55B5\u2726",2400,"\u2726")}}),K=document.createElement("div");K.className="gp-sentinel-slot",K.style.display="none";let N=document.createElement("div");N.className="gp-stack",N.style.display="none";let I='<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 13V3.5M8 3.5L3.8 7.7M8 3.5L12.2 7.7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',U=document.createElement("div");U.className="gp-chat-pop",U.style.display="none",U.innerHTML='<div class="gp-chat-head"><span class="gp-chat-title"><span class="gp-chat-dot"></span><span class="gp-chat-name">\u539F\u7248\u732B\u5A18</span><span class="gp-chat-aff"></span></span><button type="button" class="gp-chat-close" title="\u6536\u8D77 (Esc)" aria-label="\u6536\u8D77">\xD7</button></div><div class="gp-chat-body">\u70B9\u6211\u804A\u804A\u8FD1\u51B5\uFF0C\u6216\u76F4\u63A5\u8F93\u5165 <code class="gp-cmd">/pat</code> <code class="gp-cmd">/loaf</code> <code class="gp-cmd">/sleep</code></div><form class="gp-chat-form"><input class="gp-chat-input" type="text" placeholder="\u8DDF Gemini \u5A18\u8BF4\u70B9\u5565..." /><button class="gp-chat-send" type="submit" title="\u53D1\u9001" aria-label="\u53D1\u9001">'+I+"</button></form>";let X=U.querySelector(".gp-chat-name"),W=U.querySelector(".gp-chat-aff"),J=U.querySelector(".gp-chat-body"),le=U.querySelector(".gp-chat-input"),de=U.querySelector(".gp-chat-form"),D=U.querySelector(".gp-chat-send");for(let S of["mousedown","click","dblclick","contextmenu"])U.addEventListener(S,Z=>{Z.stopPropagation()});U.addEventListener("keydown",S=>{S.key==="Escape"&&!S.isComposing&&vt&&(S.preventDefault(),S.stopPropagation(),pr(!1))}),le?.addEventListener("input",E);let _=document.createElement("span");_.className="gp-fx",_.style.display="none";let L=document.createElement("div");L.className="gp-chips",L.style.display="none",h.appendChild(L);let z=!1,te="",P="",ne=null,ie=So({autoHideMs:7e3,storage:typeof window<"u"?window.sessionStorage:null,onChange:()=>{n()&&Se(!0)}});h.addEventListener("mouseenter",()=>{z=!0,ie.setHover(!0)}),h.addEventListener("mouseleave",()=>{z=!1,ie.setHover(!1)}),d.appendChild(y),d.appendChild(f),d.appendChild(u),d.appendChild(O);let T=document.createElement("canvas");T.className="gp-mavatar-canvas",T.setAttribute("aria-hidden","true");let C=document.createElement("canvas");C.className="gp-mavatar-canvas gp-mavatar-grab",C.setAttribute("data-variant","grab_nape"),C.setAttribute("aria-hidden","true");let G=document.createElement("div");G.className="gp-bongo-sheet",G.setAttribute("aria-hidden","true");let oe=Xi({surface:"composer"}),ge=Zi({surface:"composer"}),xe="",Re=io({dock:l,sendCmd:et,esc:_e,getConversationId:me});d.appendChild(T),d.appendChild(C),d.appendChild(G),d.appendChild(oe.el),d.appendChild(ge.el),d.appendChild(_);let He="http://127.0.0.1:47921";for(let S of Object.values(r)){let Z=String(S||"").match(/^(https?:\/\/127\.0\.0\.1:\d+)\//);if(Z){He=Z[1];break}}let Te=S=>{let Z=String(S||"").endsWith("-grab-nape")?"__mavatar/default-grab-nape":"__mavatar/default",Ee=r["__mavatar/"+S]||r[Z]||"";if(!Ee)return null;let ke=atob(Ee),Le=new Uint8Array(ke.length);for(let tt=0;tt<ke.length;tt++)Le[tt]=ke.charCodeAt(tt);return Le},ee=ms({canvas:T,grabCanvas:C,mavatarBaseUrl:He+"/mavatar",resolveMavatarBytes:Te,initialSkin:t?.settings?.skin||"default",onReady:()=>{n()&&Se(!0)},onFallback:()=>{n()&&Se(!0)}}),he=S=>{if(!n()||!T.isConnected)return;let Z=T.getBoundingClientRect();if(!Z.width||!Z.height)return;let Ee=Z.left+Z.width*.5,ke=Z.top+Z.height*.42,Le=Math.max(-1,Math.min(1,(S.clientX-Ee)/260)),tt=Math.max(-1,Math.min(1,(S.clientY-ke)/220));ee.setPointer(Le,tt)};window.addEventListener("pointermove",he,{passive:!0}),g.appendChild(c),g.appendChild(F),g.appendChild(d),l.appendChild(K),l.appendChild(N),l.appendChild(U),l.appendChild(h),l.appendChild(g);let we="",Me=new Set,De="idle",Ze="",nt="",yt="",ut=!1,ft=0,sa="",ye=0,Pe="";try{let S=window.sessionStorage?.getItem("gp_seen_compaction_key")||"";S&&(sa=S,Pe=S)}catch{}let ht=!1,at=null,rt=!1;l.addEventListener("mouseenter",()=>{rt=!0,pe?.sentinel?.context?.state==="AMNESIA_WINDOW"&&Se(!1)}),l.addEventListener("mouseleave",()=>{rt=!1,pe?.sentinel?.context?.state==="AMNESIA_WINDOW"&&Se(!1)});let it=new Map,lt=Ao(),pe=t,Ge=bs({isEnabled:()=>pe?.settings?.soundEnabled!==!1}),vt=!1,At="",Ea="",Rt=!1,Ce="",Ta={lastLine:"",lastPose:""},Vt=0,Yt=null,Ua=!1,Et=54,pt=0,Ke="",$="",ve="",Fe="",We=0,Bt=null,Tt="",ha="",La=0,Zt=null,Qe=0,mn=0,ma=null,bn=0,ba=null,yn=!1,Xa=!1,oi="",Ga=null,ya=null,vn=[],_a=Date.now(),Wa=0,si=600,xn="",nr=0,la=null,Kt=null,Lt=null,Jt=null,rr=null,ir=!1,li=0,Be=null,kn=0,Ca=null,sr=ji({baseUrl:He+"/sprites",cacheBust:"bongo-v2"}),Mn=!1,lr=qi({isActive:()=>!!(n()&&pe?.settings?.displayMode!=="desktop"&&!pe?.settings?.staticFocusMode&&!Be?.isDragging()),onTap:(S,Z,Ee)=>{Mn||oe.tapPaw(Ee),sr.tapForHand(Ee)},onRest:()=>{Mn||oe.setRest(),sr.rest()},onSpark:S=>{Mn||oe.spawnSpark(S)}}),Pa=null;h.addEventListener("mousedown",S=>{S.stopPropagation(),Pa={x:S.clientX,y:S.clientY}}),h.addEventListener("click",S=>{if(S.stopPropagation(),!(Be.isDragging()||pe?.main?.status==="waiting_approval")){if(Pa&&Math.hypot(S.clientX-Pa.x,S.clientY-Pa.y)>=5){Pa=null;return}if(Pa=null,ie.isActive()&&!pe?.subagents?.length&&pe?.main?.status==="celebrating"){ie.dismiss();return}pr(!vt)}}),U.addEventListener("mousedown",S=>S.stopPropagation()),U.addEventListener("click",S=>S.stopPropagation()),U.querySelector(".gp-chat-close")?.addEventListener("click",S=>{S.stopPropagation(),pr(!1)}),de?.addEventListener("submit",S=>{S.preventDefault(),S.stopPropagation();let Z=String(le?.value||"").trim();!Z||Rt||(Ge.unlock(),Rt=!0,Ce="",Qe!==0&&(Lt&&(clearInterval(Lt),Lt=null),Kt&&(clearTimeout(Kt),Kt=null),Qe=0,l.style.transition="",l.style.transform=""),Zt&&(clearTimeout(Zt),Zt=null),Tt="",ha="",La=0,D&&(D.disabled=!0),J&&(J.innerHTML='<div class="gp-chat-q">\u6211: '+_e(Z)+'</div><div class="gp-chat-a" data-gp-stream="1">\u2026</div>',J.scrollTop=J.scrollHeight),le&&(le.value=""),E(),Se(!0),et({type:"chatSend",sessionId:At||void 0,message:Z}))}),Be=yo({dock:l,mainEl:d,mainImgEl:f,liveRigEl:u,shadowEl:y,rigEl:O,rigTailEl:Y,rigLegLEl:V,rigLegREl:Q,rigBodyEl:re,toastEl:h,toastTxtEl:p,fxEl:_,sprites:r,getState:()=>pe,isAlive:n,getCustomRight:()=>Et,setCustomRight:S=>{Et=S},getCustomLift:()=>pt,setCustomLift:S=>{pt=S},getManualPose:()=>Ke,setManualPose:S=>{Ke=S},getFlipLeft:()=>Xa,setFlipLeft:S=>{Xa=S},setWalkingDir:S=>{Qe=S},getCurrentAnchor:()=>Ga,setLastActivityAt:S=>{_a=S},getLastMainFile:()=>we,setLastMainFile:S=>{we=S},getQuotaInfo:()=>Jt,render:S=>Se(S),setTempReaction:xt,triggerHeadpat:ks,onSound:S=>Ge.play(S),onInteraction:(S,Z)=>et({type:"interaction",kind:S,detail:Z}),onAmbientPoke:S=>et({type:"ambientPoke",kind:S}),onPokeEffect:()=>ci(!0),onDragMotion:S=>ee.setDragMotion(S),isAiActive:()=>Va(),onLandBounce:S=>{yn=!0,Ge.play("BOING"),ma&&(clearTimeout(ma),ma=null),mn=Date.now()+S,Se(!0),ma=setTimeout(()=>{ma=null,mn=0,n()&&Se(!0)},S+20)}});let Za=Mo({findAnchor:Tr,isConnected:()=>l.isConnected,mountToAnchor:Ms,debounceMs:120}),va=null;va=ko({getState:()=>pe,sendCmd:et,getQuotaThreshold:di,getQuotaInfo:()=>Jt,reEvaluateQuota:()=>{ir=!1,rr&&dr(rr)},getManualPose:()=>Ke,setManualPose:S=>{Ke=S,pt=0},resetPetPosition:()=>{Et=54,pt=0,Ke="",$="",We=0},onPersonaPreview:S=>{let Z=Qi(S);xt("happy",Z.text,3400,""),to(d,Z.fx)},render:S=>Se(S)});let Es=setInterval(()=>{if(!n()){wt();return}if((pe?.settings||{}).displayMode==="desktop"||Be.isDragging()||Va()||vt||Vt>Date.now()||Date.now()<We||Ke)return;((pe?.main?.status||"idle")==="idle"||Qe!==0)&&(Wa++,Se(!1))},850),Ka=null;gi();let Ja=null,ui=new MutationObserver(()=>{if(!n()){wt();return}l.isConnected||Za.scheduleProbe("dom_mutation"),!Ja&&(Ja=setTimeout(()=>{if(Ja=null,!n()){wt();return}pi(),!l.isConnected&&Za.probe("dom_mutation")&&Se(!0),!Be.isDragging()&&Da()&&va.ensureSettingsMounted()},120))});ui.observe(document.body,{childList:!0,subtree:!0});async function gr(){let S=await po();S&&dr(S)}let Ts=setInterval(()=>{if(!n()){wt();return}gr()},15e3);setTimeout(()=>{if(!n()){wt();return}gr()},1500);let Sn=()=>{n()&&be(!1)},Ls=setInterval(Fa,2500);window.addEventListener("focus",Fa),window.addEventListener("blur",Fa),window.addEventListener("popstate",Sn),window.addEventListener("hashchange",Sn),setTimeout(Fa,600),fi(),hi();let mi=!1,bi=0,yi=0;return window.__geminiComposerPet={version:ar,setState(S){if(!n()){wt();return}if(Be.isDragging()){pe=S;return}pe=S,S?.meter&&Re.update(S.meter);let Z=Date.now();S?.visionResult?.ts&&S.visionResult.ts!==bi?(bi=S.visionResult.ts,xt("vision",S.visionResult.text,8e3,"\u{1F440}")):S?.energy?.breakDue&&Z-yi>6e5?(yi=Z,xt("pomodoro","\u4E3B\u4EBA\u5DF2\u7ECF\u8FDE\u7EED\u4E13\u6CE8 "+S.energy.workMinutes+" \u5206\u949F\u5566\uFF0C\u8D77\u8EAB\u559D\u53E3\u6C34\u4F38\u4E2A\u61D2\u8170\u55B5\u{1F4A7}",7500,"\u{1F4A7}")):Se(!1),Da()&&va.ensureSettingsMounted()},setPose(S){return Ke=S||"",pt=0,Se(!0),Ke},playAction(S){return S==="drink"?xt("drink","\u5428\u5428\u5428\uFF5E\u8865\u6EE1\u80FD\u91CF\u7EE7\u7EED\u5E72\u6D3B\uFF01",3200,"\u{1F4A7}"):S==="stretch"?xt("stretch","\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726"):S==="dizzy"?xt("dizzy","\u55B5\u545C\u545C\u2026\u6655\u5934\u8F6C\u5411\u4E86 >_<",3600,"\u{1F4AB}"):S==="loaf"?(Ke="loaf",pt=0,$="",We=0,Se(!0)):S==="stand"&&(Et=54,Ke="",pt=0,$="",We=0,Be.setShakeScore(0),l.style.transform="",l.style.transition="",Se(!0)),!0},mountSettings(){return va.ensureSettingsMounted()},checkQuota(S){return S?dr(S):gr().then(()=>Jt)},onChatEvent(S){if(!(!n()||!S||typeof S!="object")&&!Re.handleEvent(S)){if(S.type==="start"){!At&&S.sessionId&&(At=S.sessionId),S.requestId&&(Ea=S.requestId);return}if(!(S.sessionId&&At&&S.sessionId!==At)&&!(S.requestId&&Ea&&S.requestId!==Ea)){if(S.type==="mood"&&S.mood)wn(S.mood,Ce||"\u2026",6500),Ge.play(S.mood==="redhot"||S.mood==="puffed"?"ANGRY":"CHIME");else if(S.type==="delta"&&S.text){if(Ce+=S.text,J){let Z=J.querySelector('[data-gp-stream="1"]');Z?Z.textContent=Ce:J.textContent=Ce,J.scrollTop=J.scrollHeight}}else if(S.type==="done"){Rt=!1,D&&(D.disabled=!1);let Z=String(S.text||Ce||"").trim();if(J&&Z){let Ee=J.querySelector('[data-gp-stream="1"]');Ee?Ee.textContent=Z:J.textContent=Z,J.scrollTop=J.scrollHeight}S.mood&&Z?wn(S.mood,Z,5600):Se(!0),Ge.play("SPARKLE")}else if(S.type==="error"){if(Rt=!1,D&&(D.disabled=!1),J){let Z=J.querySelector('[data-gp-stream="1"]');Z?Z.textContent="\u521A\u521A\u8D70\u795E\u4E86\u4E00\u4E0B\uFF0C\u518D\u8BF4\u4E00\u904D\u597D\u4E0D\u597D\u55B5~":J.textContent="\u521A\u521A\u8D70\u795E\u4E86\u4E00\u4E0B\uFF0C\u518D\u8BF4\u4E00\u904D\u597D\u4E0D\u597D\u55B5~",J.scrollTop=J.scrollHeight}wn("","",0)}}}},getTelemetry(){return Pr()},tryClickApproval(S,Z="approval"){return go(S,Z)},focusConfirmation(S="plan_review"){return uo(S)},getDebugState(){return{version:ar,spriteCount:Object.keys(r).length,dockCount:document.querySelectorAll("#ag-gemini-pet-dock").length,customRightPx:Et,customLiftPx:pt,manualPose:Ke,tempMood:$,shakeScore:Be.getShakeScore(),dragging:Be.isDragging(),mavatarReady:ee.isReady(),mavatarError:ee.getLastError(),quotaInfo:Jt,sentinel:Za.getSnapshot()}},destroy:wt},t?.meter&&Re.update(t.meter),be(!0),Se(!0),Da()&&va.ensureSettingsMounted(),"mounted"}catch(a){return"err:"+String(a&&a.stack?a.stack:a)}}if(typeof window<"u"&&window.__GP_BOOT_STATE__){let e=Zp(window.__GP_BOOT_SPRITES__,window.__GP_BOOT_STATE__);window.__GP_BOOT_RESULT__=e}})();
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
