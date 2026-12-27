(()=>{function Fe(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Mn(e){return String(e||"").replace(/\s*✦+/g,"").trim()}var Mi={idle:"\u5F85\u673A\u6478\u9C7C",bored:"\u65E0\u804A\u6643\u60A0",sleeping:"\u6253\u76F9\u4F11\u7720",thinking:"\u601D\u8003\u89C4\u5212",reading:"\u9605\u8BFB\u8D44\u6599",writing:"\u7F16\u5199\u4EE3\u7801",coding:"\u7F16\u5199\u4EE3\u7801",working:"\u7F16\u5199\u4EE3\u7801",terminal:"\u8FD0\u884C\u7EC8\u7AEF",searching:"\u8054\u7F51\u68C0\u7D22",browser:"\u64CD\u63A7\u7F51\u9875",delegating:"\u6307\u6325\u5B50\u4EE3\u7406",celebrating:"\u5E86\u795D\u80DC\u5229",praising:"\u6478\u5934\u5938\u5938",praised:"\u88AB\u6478\u5934\u4E2D",waiting:"\u7B49\u4F60\u56DE\u5E94",waiting_approval:"\u7B49\u5F85\u5BA1\u6279",error:"\u9047\u5230\u5F02\u5E38",loaf:"\u8DB4\u7740\u5C0F\u61A9",floating:"\u53CD\u91CD\u529B\u6D6E\u7A7A",drink:"\u559D\u6C34\u5145\u80FD",stretch:"\u4F38\u61D2\u8170\u4E2D",tired:"\u7535\u91CF\u544A\u6025",happy:"\u5F00\u5FC3\u96C0\u8DC3",proud:"\u5F97\u610F\u6D0B\u6D0B",puffed:"\u9F13\u8138\u50B2\u5A07",coaxed:"\u987A\u6BDB\u54C4\u597D",yawn:"\u72AF\u56F0\u6253\u54C8\u6B20",surprised:"\u5413\u4E86\u4E00\u8DF3",dizzy:"\u6655\u5934\u8F6C\u5411",redhot:"\u70B8\u6BDB\u7EA2\u6E29",forgiven:"\u52C9\u5F3A\u539F\u8C05",sulk:"\u59D4\u5C48\u6487\u5634",listening:"\u8BA4\u771F\u8046\u542C",vision:"\u770B\u5C4F\u5E55\u4E2D",pomodoro:"\u559D\u8336\u4F11\u606F"},yr={idle:"idle.webp",bored:"hum.webp",sleeping:"sleeping.webp",thinking:"thinking.webp",reading:"reading.webp",writing:"writing.webp",coding:"writing.webp",working:"writing.webp",terminal:"running.webp",searching:"searching.webp",browser:"searching.webp",delegating:"delegating.webp",celebrating:"celebrate-confetti.webp",praising:"happy.webp",waiting:"asking.webp",waiting_approval:"approval-wave.webp",error:"oops.webp",loaf:"loaf.webp",floating:"float.webp",tired:"tired.webp",drink:"drink.webp",stretch:"stretch.webp",yawn:"yawn.webp",puffed:"puffed.webp",coaxed:"coaxed.webp",proud:"proud.webp",happy:"happy.webp",listening:"listening.webp",surprised:"surprised.webp",dizzy:"dizzy.webp",redhot:"redhot.webp",forgiven:"forgiven.webp",sulk:"sulk.webp",vision:"vision-peek.webp",pomodoro:"pomodoro-tea.webp",pat:"pat.webp",compact:"compact.webp",grab_nape:"grab-nape-squint.webp",dangle1:"dangle-1.webp",dangle2:"dangle-2.webp"};var Si=`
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
`;function vr(e,{includeParent:t=!1}={}){let a=String(e||"").trim();if(!a)return"";let n=a.includes("\\")?"\\":"/",r=a.split(/[\\/]+/).filter(Boolean);return r.length===0?a:!t||r.length===1?r[r.length-1]:`${r[r.length-2]}${n}${r[r.length-1]}`}var Ai=8e3;function Sn(e){if(!e||e.state!=="AMNESIA_WINDOW")return"";let t=Number(e.lastCompactionAt||0);if(t>0)return`ts:${t}`;let a=Array.isArray(e.anchors)?e.anchors.slice(0,3).join(","):"";return a?`anc:${a}`:"amnesia:1"}function An(e,t={}){let a=e||{},n=a.sentinel?.loop||{},r=a.sentinel?.context||{},i=a.duty||{},l=(a.settings||{}).compactNotify!==!1,f=String(a.main?.status||""),p=f==="idle"||f==="sleeping"||f==="bored",b=Number(r.lastCompactionAt||0),c=Sn(r),g=!!(t.dismissedCompactionAt&&b&&t.dismissedCompactionAt===b),x=!!(t.dismissedCompactionKey&&c&&t.dismissedCompactionKey===c),u=g||x,d=!!t.amnesiaUiExpired,h=!!t.hovered,m=r.state==="HEAVY"||r.state==="FATIGUED",s=l&&r.state==="AMNESIA_WINDOW"&&!u&&!d&&(h||!p),y=Array.isArray(r.anchors)?r.anchors.slice(0,3):[],w=n.state==="ALERT",v=i.state==="DEBRIEF_READY"&&!!i.say,S=Array.isArray(i.timeline)?i.timeline.slice(0,8):[];return{showSweat:m,showAmnesia:s,lastCompactionAt:b,anchors:y,showLoopAlert:w,loopDiagnosis:String(n.diagnosis||n.say||"\u68C0\u6D4B\u5230\u91CD\u590D\u62A5\u9519\u6253\u8F6C"),loopTarget:String(n.target||""),showDebrief:v,debriefSay:String(i.say||""),debriefSeverity:String(i.severity||"info"),timeline:S,digest:[m?1:0,s?1:0,y.join(","),w?n.digest||"1":"0",v?i.digest||i.say:"0"].join("|")}}function Ei({surface:e="desktop",state:t,badgeOpts:a}={}){let n=An(t,a);if(!n.showSweat&&!n.showAmnesia&&!n.showLoopAlert)return"";let r=['<div class="gp-sentinel-row" data-surface="'+Fe(e)+'">'];if(n.showSweat&&r.push('<span class="gp-sentinel-sweat" aria-hidden="true"><span class="gp-sentinel-dot"></span><span>\u4E0A\u4E0B\u6587\u504F\u91CD</span></span>'),n.showAmnesia){let i=new Map;for(let l of n.anchors){let f=vr(l);i.set(f,(i.get(f)||0)+1)}let o=n.anchors.map(l=>{let f=vr(l),p=vr(l,{includeParent:(i.get(f)||0)>1});return'<button type="button" class="gp-sentinel-btn" data-gp-anchor-copy="'+Fe(l)+'" title="'+Fe(l)+'">'+Fe(p)+"</button>"}).join("");r.push('<div class="gp-sentinel-pill amnesia" data-gp-sentinel="amnesia"><div class="gp-sentinel-head"><span class="gp-sentinel-dot is-warn" aria-hidden="true"></span><span class="gp-sentinel-title">\u521A\u538B\u7F29\u8FC7</span><button type="button" class="gp-sentinel-close" data-gp-amnesia-close="1" title="\u5173\u95ED\u63D0\u793A" aria-label="\u5173\u95ED">\xD7</button></div>'+(o?'<div class="gp-sentinel-anchors">'+o+"</div>":"")+"</div>")}return n.showLoopAlert&&r.push('<div class="gp-sentinel-pill alert" data-gp-sentinel="loop"><span class="gp-sentinel-dot is-alert" aria-hidden="true"></span><span>'+Fe(n.loopDiagnosis.slice(0,32))+'</span><button type="button" class="gp-sentinel-btn" data-gp-sentinel-copy="'+Fe(n.loopDiagnosis)+'">\u590D\u5236</button><button type="button" class="gp-sentinel-btn" data-gp-sentinel-snooze="1">\u7A0D\u540E</button></div>'),r.push("</div>"),r.join("")}function Ti({surface:e="desktop",state:t,expanded:a=!1}={}){let n=An(t);if(!n.showDebrief)return"";let r=a&&n.timeline.length?'<ul class="gp-debrief-tl">'+n.timeline.map(o=>"<li>"+Fe(o.text||o.type||"")+"</li>").join("")+"</ul>":"",i=n.timeline.length?'<button type="button" class="gp-sentinel-btn" data-gp-duty-toggle="1">'+(a?"\u6536\u8D77\u6D41\u6C34":"\u5C55\u5F00\u6D41\u6C34("+n.timeline.length+")")+"</button>":"";return'<div class="gp-debrief-card" data-surface="'+Fe(e)+'" data-sev="'+Fe(n.debriefSeverity)+'"><div class="gp-debrief-head"><span class="gp-sentinel-dot is-accent" aria-hidden="true"></span><span>\u79BB\u5EA7\u4EA4\u63A5\u73ED</span></div><div>'+Fe(n.debriefSay)+'</div><div class="gp-debrief-actions">'+i+'<button type="button" class="gp-sentinel-btn" data-gp-duty-ack="1">\u77E5\u9053\u4E86</button></div>'+r+"</div>"}var Hs=Object.freeze(["live-tail.webp","live-ear-l.webp","live-ear-r.webp","live-body.webp","live-body-blank.webp","live-bangs.webp"]),Sc=Object.freeze(["idle","blink","happy","squint","thinking","sleeping","surprised"]),xr=Object.freeze({earL:"26.7% 18.4%",earR:"63.6% 15.0%",tail:"71.3% 78.4%"});function Li(e){return typeof e!="function"?!1:Hs.every(t=>!!e(t))}function Ci(e="idle",t={}){let a=String(e||"idle").toLowerCase(),{headpat:n=!1,peeking:r=!1,dragging:i=!1,overrideSprite:o=""}=t;return i?{expr:"squint",earMode:"airplane",tailMode:"rest",headTiltDeg:0,useSingleFallback:!0}:r||o==="edge_right_peek.webp"||o==="edge_left_peek.webp"?{expr:"idle",earMode:"idle",tailMode:"idle",headTiltDeg:0,useSingleFallback:!0}:a==="loaf"||o==="loaf.webp"||o==="chibi/f19.webp"?{expr:"idle",earMode:"idle",tailMode:"rest",headTiltDeg:0,useSingleFallback:!0}:n||a==="pat"?{expr:"squint",earMode:"perk",tailMode:"wag",headTiltDeg:1.5,useSingleFallback:!1}:a==="thinking"||a==="planning"||a==="reading"||a==="writing"||a==="coding"||a==="searching"||a==="running"||a==="delegating"||a==="terminal"||a==="vision"?{expr:"thinking",earMode:"think",tailMode:"think",headTiltDeg:-2.4,useSingleFallback:!1}:a==="happy"||a==="celebrating"||a==="proud"||a==="praising"||a==="coaxed"||a==="forgiven"||a==="drink"||a==="stretch"?{expr:"happy",earMode:"perk",tailMode:"wag",headTiltDeg:0,useSingleFallback:!1}:a==="sleeping"||a==="tired"||a==="yawn"?{expr:"sleeping",earMode:"rest",tailMode:"rest",headTiltDeg:2,useSingleFallback:!1}:a==="surprised"||a==="waiting_approval"||a==="asking"||a==="oops"?{expr:"surprised",earMode:"perk",tailMode:"alert",headTiltDeg:0,useSingleFallback:!1}:a==="dizzy"||a==="redhot"||a==="puffed"||a==="sulk"||a==="error"?{expr:"squint",earMode:"airplane",tailMode:"alert",headTiltDeg:0,useSingleFallback:!1}:a==="floating"||a==="float"?{expr:"happy",earMode:"perk",tailMode:"idle",headTiltDeg:0,useSingleFallback:!1}:{expr:"idle",earMode:"idle",tailMode:"idle",headTiltDeg:0,useSingleFallback:!1}}function _i(e=Math.random){let t=Math.max(0,Math.min(1,Number(e())||0));return Math.round(3500+t*2e3)}function Pi(e=Math.random){let t=Math.max(0,Math.min(1,Number(e())||0));return Math.round(4800+t*4200)}function Fi(e){return!e||e==="idle"?"":`live-expr-${e}.webp`}var Oi=`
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
  transform-origin: ${xr.tail};
  transition: transform 220ms ease-out;
}
.lr-ear-l {
  z-index: 2;
  transform-origin: ${xr.earL};
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
}
.lr-ear-r {
  z-index: 2;
  transform-origin: ${xr.earR};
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
`;var Lt=Object.freeze({breathPeriodSec:3.8,tapPressPx:3.5,tapDurationMs:115,restReturnMs:220,userInputMinGapMs:70,burstMinTaps:2,burstMaxTaps:4,tapStepMinMs:135,tapStepMaxMs:195,pauseMinMs:1200,pauseMaxMs:2400,sparkProbability:.45});function Ys(e=Math.random){let t=Lt.burstMaxTaps-Lt.burstMinTaps+1,a=Math.max(0,Math.min(.999999,Number(e())||0));return Lt.burstMinTaps+Math.floor(a*t)}function Us(e=Math.random){let t=Math.max(0,Math.min(1,Number(e())||0));return Math.round(Lt.pauseMinMs+t*(Lt.pauseMaxMs-Lt.pauseMinMs))}function Xs(e=Math.random){let t=Math.max(0,Math.min(1,Number(e())||0));return Math.round(Lt.tapStepMinMs+t*(Lt.tapStepMaxMs-Lt.tapStepMinMs))}function Ri(e,t){e&&(e.classList.remove(t),e.offsetWidth,e.classList.add(t))}function Bi(e,{sparkClass:t="gp-prop-spark",hand:a="",symbols:n=["\u2726","+"],rng:r=Math.random}={}){if(!e||typeof document>"u"||e.querySelectorAll("."+t).length>=2)return null;let i=document.createElement("span");i.className=t,i.setAttribute("aria-hidden","true");let o=Number(r())||0,l=Number(r())||0,f=Math.round((o-.5)*12),b=Math.round((a==="left"?-14:a==="right"?14:0)+(l-.5)*10);return i.style.setProperty("--sp-dx",`${f}px`),i.style.left=`calc(50% + ${b}px)`,i.textContent=n[Math.floor((Number(r())||0)*n.length)%n.length]||"\u2726",e.appendChild(i),setTimeout(()=>{try{i.remove()}catch{}},850),i}var tn="typing-bongo-sheet.webp",En="typing-bongo.webp";function Ia(e,t){let a=String(t||"").trim();return!a||!e||/^data:/i.test(e)?e:`${e}${e.includes("?")?"&":"?"}v=${encodeURIComponent(a)}`}function Gs(e,{baseUrl:t="/sprites",cacheBust:a=""}={}){let n=String(e||"").trim();if(!n)return Ia(`${t}/${tn}`,a);if(n.includes(tn))return Ia(n,a);if(n.includes(En))return Ia(n.replace(En,tn),a);if(/^(?:https?:|\/|data:)/i.test(n))return Ia(n,a);let r=n.toLowerCase(),i=r==="default"?`${t}/${tn}`:`${t}/skins/${encodeURIComponent(r)}/${tn}`;return Ia(i,a)}function Ws(e="default",{baseUrl:t="/sprites",cacheBust:a=""}={}){let n=String(e||"default").trim().toLowerCase(),r=n==="default"?`${t}/${En}`:`${t}/skins/${encodeURIComponent(n)}/${En}`;return Ia(r,a)}function $i({baseUrl:e="/sprites",cacheBust:t="",imageFactory:a=()=>typeof Image<"u"?new Image:null,onReadyChange:n=null}={}){let r=new Set,i=new Set,o=new Map,l="default",f=0,p=null;function b(y=l){return Gs(y,{baseUrl:e,cacheBust:t})}function c(y=l){return Ws(y,{baseUrl:e,cacheBust:t})}function g(y=p){if(!y||!y.style)return!1;let w=b(l);if(r.has(w)&&!i.has(w))return y.style.backgroundImage=`url("${w}")`,y.style.backgroundSize="200% 100%",y.style.backgroundRepeat="no-repeat",y.style.backgroundPosition=f===1?"100% 0%":"0% 0%",y.dataset&&(y.dataset.bongoSheet="ready",y.dataset.bongoFrame=String(f)),!0;let S=c(l);return y.style.backgroundImage=`url("${S}")`,y.style.backgroundSize="100% 100%",y.style.backgroundRepeat="no-repeat",y.style.backgroundPosition="0% 0%",y.dataset&&(y.dataset.bongoSheet=i.has(w)?"fallback":"loading",y.dataset.bongoFrame="0"),!1}function x(y="default"){let w=b(y);if(r.has(w))return!0;if(i.has(w)||o.has(w))return!1;let v=a();if(!v)return!1;let S=()=>{o.delete(w),r.add(w),p&&g(p),typeof n=="function"&&n(y,!0)},$=()=>{o.delete(w),i.add(w),p&&g(p),typeof n=="function"&&n(y,!1)};return v.onload=()=>{typeof v.decode=="function"?v.decode().then(S,S):S()},v.onerror=$,o.set(w,v),v.src=w,!1}function u({el:y=null,skin:w="default",staticFocus:v=!1}={}){return y&&(p=y),l=String(w||"default").toLowerCase(),x(l),v&&(f=0),g(p)}function d(y){return f=y===1?1:0,g(p),f}function h(y){return d(y==="left"?1:0)}function m(){return d(0)}function s(){let y=b(l);return{skin:l,frame:f,sheetUrl:y,ready:r.has(y),failed:i.has(y)}}return{preload:x,sync:u,setFrame:d,tapForHand:h,rest:m,getState:s}}function zi({onTap:e=()=>{},onRest:t=null,onSpark:a=null,isActive:n=()=>!0,rng:r=Math.random,now:i=()=>Date.now(),setTimer:o=(f,p)=>setTimeout(f,p),clearTimer:l=f=>clearTimeout(f)}={}){let f=!1,p=!1,b=0,c=-1/0,g="left",x=!0,u=null,d=null,h=null;function m(){u!==null&&(l(u),u=null)}function s(){d!==null&&(l(d),d=null)}function y(){h!==null&&(l(h),h=null)}function w(){y(),x=!1,h=o(()=>{h=null,x=!0,typeof t=="function"&&t()},Lt.restReturnMs)}function v(){let L=g;return g=L==="left"?"right":"left",L}function S(){if(s(),!f||!n())return;let L=Math.max(120,b-i());d=o(()=>{d=null,f&&n()&&$("ai")},L)}function $(L="ai"){if(!n()&&L==="ai")return!1;let I=i();if(p||I<b)return!1;p=!0;let z=Ys(r),Y=0,M=()=>{if(u=null,!n()&&L==="ai"){p=!1;return}Y+=1;let W=v();e(Y,z,W),Y===1&&typeof a=="function"&&(Number(r())||0)<Lt.sparkProbability&&a(W),w(),Y<z?u=o(M,Xs(r)):(p=!1,b=i()+Us(r),f&&S())};return M(),!0}function H(){if(!n())return!1;let L=i();if(L-c<Lt.userInputMinGapMs)return!1;c=L,m(),p=!1;let I=v();return e(1,1,I),typeof a=="function"&&(Number(r())||0)<Lt.sparkProbability&&a(I),w(),b=Math.max(b,L+Lt.pauseMinMs),f&&S(),!0}function oe(L){let I=!!L;if(I===f)return;if(f=I,!f){m(),s(),y(),p=!1,x=!0,typeof t=="function"&&t();return}let z=i();!p&&z>=b?$("ai"):p||S()}function N(){f=!1,p=!1,x=!0,m(),s(),y(),typeof t=="function"&&t()}function Q(){return{codingActive:f,burstInFlight:p,resting:x,nextHand:g,pauseRemainingMs:Math.max(0,b-i())}}return{syncCodingActive:oe,notifyInput:H,triggerBurst:$,stop:N,getDebugState:Q}}var Ii=Object.freeze({default:Object.freeze({accent:"#8FA2FF",accent2:"#F2D07A",glow:"rgba(143, 162, 255, 0.34)",glowSoft:"rgba(242, 208, 122, 0.16)",cuff:"#37477A",cuffTrim:"#F2D07A",paw:"#FFF0E8",pawShade:"#F0D5C8",deckTop:"#242A3E",deckBase:"#141826"}),sakura:Object.freeze({accent:"#FF9EBB",accent2:"#FFD9E8",glow:"rgba(255, 158, 187, 0.36)",glowSoft:"rgba(255, 217, 232, 0.18)",cuff:"#7C3854",cuffTrim:"#FFD1E3",paw:"#FFF2EE",pawShade:"#F2D5D4",deckTop:"#30222E",deckBase:"#1B131C"}),cyber:Object.freeze({accent:"#5EEAD4",accent2:"#38BDF8",glow:"rgba(94, 234, 212, 0.35)",glowSoft:"rgba(56, 189, 248, 0.18)",cuff:"#15434E",cuffTrim:"#5EEAD4",paw:"#FFF1EC",pawShade:"#E9D5D0",deckTop:"#162834",deckBase:"#0C1720"}),moonlight:Object.freeze({accent:"#E2E8F0",accent2:"#E8C987",glow:"rgba(226, 232, 240, 0.34)",glowSoft:"rgba(232, 201, 135, 0.18)",cuff:"#475066",cuffTrim:"#E8C987",paw:"#FFF3EE",pawShade:"#EBD9D3",deckTop:"#272B36",deckBase:"#161922"})});function Vs(e){let t=String(e||"default").toLowerCase();return Ii[t]||Ii.default}function Ni(e,{isDragging:t=!1,isTyping:a=!1,isPeeking:n=!1,isWalking:r=!1,headpat:i=!1}={}){if(t||n||r||i)return"none";if(a)return"coding";let o=String(e||"idle").toLowerCase();return o==="writing"||o==="coding"||o==="working"?"coding":o==="reading"||o==="searching"||o==="browser"?"reading":"none"}var Di=`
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
`,Zs=`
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
`;function qi({surface:e="desktop"}={}){let t=document.createElement("div");t.className="gp-work-prop",t.setAttribute("data-surface",e==="composer"?"composer":"desktop"),t.setAttribute("data-mode","none"),t.setAttribute("data-skin","default"),t.setAttribute("data-static","0"),t.setAttribute("data-rest","1"),t.setAttribute("aria-hidden","true"),t.innerHTML=`
    <div class="gp-prop-coding">
      <div class="gp-prop-glow"></div>
      ${Zs}
      <div class="gp-prop-sparks"></div>
    </div>
    <div class="gp-prop-reading">
      <div class="gp-read-bar">
        <span class="gp-read-dot"></span>
        <span class="gp-read-track"><span class="gp-read-beam"></span></span>
      </div>
    </div>
  `;let a=t.querySelector(".gp-paw-l"),n=t.querySelector(".gp-paw-r"),r=t.querySelector(".gp-prop-sparks"),i="none",o="",l=!1,f=!1;function p(d){let h=String(d||"default").toLowerCase();if(h===o)return;o=h,t.setAttribute("data-skin",h);let m=Vs(h);t.style.setProperty("--prop-accent",m.accent),t.style.setProperty("--prop-accent2",m.accent2),t.style.setProperty("--prop-glow",m.glow),t.style.setProperty("--prop-glow-soft",m.glowSoft),t.style.setProperty("--prop-cuff",m.cuff),t.style.setProperty("--prop-cuff-trim",m.cuffTrim),t.style.setProperty("--prop-paw",m.paw),t.style.setProperty("--prop-paw-shade",m.pawShade),t.style.setProperty("--prop-deck-top",m.deckTop),t.style.setProperty("--prop-deck-base",m.deckBase)}function b(){t.setAttribute("data-rest","1"),a&&a.classList.remove("is-tap"),n&&n.classList.remove("is-tap")}function c(d="left"){if(i!=="coding"||f||l)return!1;t.setAttribute("data-rest","0");let h=d==="right"?n:a,m=d==="right"?a:n;return m&&m.classList.remove("is-tap"),h&&Ri(h,"is-tap"),!0}function g(d=""){return i!=="coding"||f||l||!r?null:Bi(r,{sparkClass:"gp-prop-spark",hand:d})}function x({mode:d="none",skin:h="default",instantHide:m=!1,staticFocus:s=!1}={}){p(h);let y=!!s;y!==l&&(l=y,t.setAttribute("data-static",l?"1":"0"),l&&b());let w=!!m,v=w?"none":d==="coding"||d==="reading"?d:"none";if(w){f=!0,i="none",t.classList.add("is-instant-hide"),t.classList.remove("is-visible"),t.setAttribute("data-mode","none"),b();return}if(f&&(f=!1,t.classList.remove("is-instant-hide")),v==="none"){i="none",t.classList.remove("is-visible"),t.setAttribute("data-mode","none"),b();return}i=v,t.setAttribute("data-mode",v),t.classList.add("is-visible")}function u(){return{mode:i,skin:o||"default",staticFocus:l,instantHide:f,visible:t.classList.contains("is-visible")&&!t.classList.contains("is-instant-hide"),resting:t.getAttribute("data-rest")==="1"}}return p("default"),{el:t,update:x,tapPaw:c,setRest:b,spawnSpark:g,getState:u}}var wr=Object.freeze([{id:"auto",label:"\u81EA\u52A8",title:"\u6DF1\u591C\u6216\u6253\u76F9\u65F6\u81EA\u52A8\u6234\u661F\u6708\u5C0F\u7761\u5E3D"},{id:"sleepcap",label:"\u7761\u5E3D",title:"\u5E38\u6234\u661F\u6708\u5C0F\u7761\u5E3D"},{id:"crown",label:"\u7687\u51A0",title:"\u5E38\u6234\u661F\u8292\u5C0F\u7687\u51A0"},{id:"beret",label:"\u8D1D\u96F7\u5E3D",title:"\u5E38\u6234\u661F\u591C\u753B\u5BB6\u8D1D\u96F7\u5E3D"},{id:"bow",label:"\u8774\u8776\u7ED3",title:"\u5E38\u6234\u661F\u8292\u8774\u8776\u7ED3"},{id:"sprout",label:"\u5C0F\u82BD\u82BD",title:"\u5E38\u6234\u661F\u8292\u5C0F\u82BD\u82BD"},{id:"off",label:"\u5173",title:"\u5173\u95ED\u5934\u9876\u914D\u9970"}]),Ks=Object.freeze(wr.map(e=>e.id)),Ui=Object.freeze(["sleepcap","crown","beret","bow","sprout"]),Js=Object.freeze(["beret","sleepcap","bow"]),ji=Object.freeze({sleepcap:Object.freeze({desktopW:86,desktopH:73,desktopTop:-7,desktopLeftPct:53,composerW:36,composerH:31,composerTop:-3,composerLeftPct:53,tiltDeg:-2}),crown:Object.freeze({desktopW:52,desktopH:37,desktopTop:-1,desktopLeftPct:50,composerW:22,composerH:16,composerTop:-1,composerLeftPct:50,tiltDeg:0}),beret:Object.freeze({desktopW:78,desktopH:56,desktopTop:-1,desktopLeftPct:49,composerW:32,composerH:23,composerTop:0,composerLeftPct:49,tiltDeg:-7}),bow:Object.freeze({desktopW:58,desktopH:43,desktopTop:1,desktopLeftPct:50,composerW:25,composerH:19,composerTop:0,composerLeftPct:50,tiltDeg:0}),sprout:Object.freeze({desktopW:44,desktopH:29,desktopTop:-10,desktopLeftPct:50,composerW:19,composerH:13,composerTop:-4,composerLeftPct:50,tiltDeg:0})}),Hi=Object.freeze({default:Object.freeze({primary:"#7c6cf6",secondary:"#c084fc",trim:"#f5f0ff",gold:"#fbbf24",stroke:"#2e1f4d",glow:"rgba(167, 139, 250, 0.55)"}),sakura:Object.freeze({primary:"#f472b6",secondary:"#fda4af",trim:"#fff5f8",gold:"#fcd34d",stroke:"#5b1e39",glow:"rgba(244, 114, 182, 0.55)"}),cyber:Object.freeze({primary:"#0ea5e9",secondary:"#38bdf8",trim:"#e0f7ff",gold:"#67e8f9",stroke:"#0f2b3d",glow:"rgba(56, 189, 248, 0.60)"}),moonlight:Object.freeze({primary:"#cbd5e1",secondary:"#e2e8f0",trim:"#ffffff",gold:"#93c5fd",stroke:"#334155",glow:"rgba(191, 219, 254, 0.58)"})}),Qs=new Set(["sleeping","tired","yawn","drowsy","pomodoro_tea"]);function el(e){let t=String(e||"auto").trim().toLowerCase();return Ks.includes(t)?t:"auto"}function tl(e,{status:t="idle",hour:a=null}={}){let n=el(e);if(n==="off")return"";if(Ui.includes(n))return n;let r=String(t||"").trim().toLowerCase();if(Qs.has(r))return"sleepcap";let i=Number.isFinite(a)?a:new Date().getHours();return i>=23||i<6?"sleepcap":""}function al(e){let t=String(e||"default").toLowerCase();return Hi[t]||Hi.default}function nl(e,t="default",{baseUrl:a="/sprites",cacheBust:n="acc-v2"}={}){let r=String(e||"").trim().toLowerCase();if(!Ui.includes(r))return"";let i=String(t||"default").trim().toLowerCase()||"default",o=String(a||"/sprites").replace(/\/+$/,""),l=`acc-${r}.webp`,f=i!=="default"&&Js.includes(r)?`${o}/skins/${encodeURIComponent(i)}/${l}`:`${o}/${l}`,p=String(n||"").trim();return p?`${f}?v=${encodeURIComponent(p)}`:f}function Yi(e){return e==="sleepcap"?'<svg viewBox="0 0 80 50" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 36 C18 14, 42 6, 60 12 C67 14, 71 21, 70 28 C64 24, 58 22, 52 24 C50 30, 48 34, 46 36 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><path d="M24 22 C33 14, 48 13, 58 17" stroke="var(--ha-secondary)" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/><rect x="11" y="33" width="44" height="10" rx="5" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="2.2"/><circle cx="71" cy="29" r="5.5" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="2"/><path d="M35 17 L36.6 20.4 L40 22 L36.6 23.6 L35 27 L33.4 23.6 L30 22 L33.4 20.4 Z" fill="var(--ha-gold)"/></svg>':e==="crown"?'<svg viewBox="0 0 64 44" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 34 L7 14 L21 23 L32 8 L43 23 L57 14 L54 34 Z" fill="var(--ha-gold)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><rect x="10" y="32" width="44" height="7" rx="3.2" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.2"/><circle cx="7" cy="12" r="2.6" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="1.6"/><circle cx="32" cy="6.5" r="3" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="1.6"/><circle cx="57" cy="12" r="2.6" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="1.6"/><path d="M32 19 L34.6 24 L32 29 L29.4 24 Z" fill="var(--ha-secondary)" stroke="var(--ha-stroke)" stroke-width="1.4"/></svg>':e==="beret"?'<svg viewBox="0 0 80 44" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M39 7 C39 3, 44 3, 45 7" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linecap="round"/><path d="M12 29 C8 16, 25 8, 44 9 C64 10, 74 19, 68 29 C61 36, 22 37, 12 29 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><path d="M19 20 C29 13, 49 12, 60 18" stroke="var(--ha-secondary)" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/><path d="M16 30 C27 35, 52 35, 64 29" stroke="var(--ha-trim)" stroke-width="3" stroke-linecap="round"/><path d="M55 20 L56.4 22.8 L59.2 24.2 L56.4 25.6 L55 28.4 L53.6 25.6 L50.8 24.2 L53.6 22.8 Z" fill="var(--ha-gold)"/></svg>':e==="bow"?'<svg viewBox="0 0 72 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M34 20 L12 9 C7 13, 7 27, 12 31 L34 22 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><path d="M38 20 L60 9 C65 13, 65 27, 60 31 L38 22 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><path d="M16 16 L28 20 L16 24" stroke="var(--ha-secondary)" stroke-width="2" stroke-linecap="round"/><path d="M56 16 L44 20 L56 24" stroke="var(--ha-secondary)" stroke-width="2" stroke-linecap="round"/><rect x="30" y="14" width="12" height="12" rx="4" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="2.2"/><path d="M36 16 L37.3 18.7 L40 20 L37.3 21.3 L36 24 L34.7 21.3 L32 20 L34.7 18.7 Z" fill="var(--ha-gold)"/></svg>':'<svg viewBox="0 0 56 52" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M28 46 C28 35, 28 26, 29 19" stroke="#2e5a36" stroke-width="3" stroke-linecap="round"/><path d="M28 24 C17 23, 10 16, 11 8 C20 8, 27 14, 28 24 Z" fill="#6ee7b7" stroke="#1e4631" stroke-width="2.2" stroke-linejoin="round"/><path d="M29 22 C39 21, 46 14, 46 6 C37 6, 30 12, 29 22 Z" fill="#34d399" stroke="#1e4631" stroke-width="2.2" stroke-linejoin="round"/><path d="M28 6 L29.4 9 L32.4 10.4 L29.4 11.8 L28 14.8 L26.6 11.8 L23.6 10.4 L26.6 9 Z" fill="var(--ha-gold)"/></svg>'}var Xi=`
.gp-head-acc {
  position: absolute;
  left: 50%;
  top: -2px;
  z-index: 5;
  pointer-events: none;
  opacity: 0;
  visibility: hidden;
  transform: translate3d(-50%, 3px, 0) scale(0.94);
  transform-origin: center bottom;
  transition: opacity 0.2s ease, transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.2s ease;
  filter: drop-shadow(0 2px 3px rgba(18, 12, 36, 0.34)) drop-shadow(0 0 6px var(--ha-glow, rgba(167, 139, 250, 0.28)));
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
.gp-head-acc-img,
.gp-head-acc svg {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center bottom;
  pointer-events: none;
  user-select: none;
  -webkit-user-drag: none;
}
@keyframes gpHeadAccFloat {
  0%, 100% { transform: translate3d(-50%, 0px, 0) rotate(var(--ha-tilt, 0deg)); }
  50% { transform: translate3d(-50%, 0.8px, 0) rotate(calc(var(--ha-tilt, 0deg) + 0.8deg)); }
}
`;function Gi({surface:e="desktop",baseUrl:t="/sprites",cacheBust:a="acc-v2"}={}){let n=e==="composer",r=document.createElement("div");r.className="gp-head-acc",r.setAttribute("aria-hidden","true"),r.dataset.surface=n?"composer":"desktop",r.dataset.accessory="",r.dataset.skin="default";let i="",o="",l="",f=!1,p=new Set;function b(u){let d=String(u||"default").toLowerCase();if(d===o)return;o=d;let h=al(d);r.dataset.skin=d,r.style.setProperty("--ha-primary",h.primary),r.style.setProperty("--ha-secondary",h.secondary),r.style.setProperty("--ha-trim",h.trim),r.style.setProperty("--ha-gold",h.gold),r.style.setProperty("--ha-stroke",h.stroke),r.style.setProperty("--ha-glow",h.glow)}function c(u,d){let h=nl(u,d,{baseUrl:t,cacheBust:a});if(!h||p.has(h)){l="",r.innerHTML=Yi(u);return}if(l!==h)if(l=h,typeof r.appendChild=="function"&&typeof document.createElement=="function"){let m=document.createElement("img");m.className="gp-head-acc-img",m.alt="",m.setAttribute("draggable","false"),m.src=h;let s=()=>{p.add(h),i===u&&l===h&&(l="",r.innerHTML=Yi(u))};typeof m.addEventListener=="function"?m.addEventListener("error",s,{once:!0}):m.onerror=s,r.innerHTML="",r.appendChild(m)}else r.innerHTML=`<img class="gp-head-acc-img" alt="" draggable="false" src="${h}" />`}function g(u,d){let h=u!==i;if(i=u,r.dataset.accessory=u,!u){l="",r.innerHTML="";return}if(h){let m=ji[u]||ji.sleepcap,s=n?m.composerW:m.desktopW,y=n?m.composerH:m.desktopH,w=n?m.composerTop:m.desktopTop,v=n?m.composerLeftPct:m.desktopLeftPct;r.style.width=`${s}px`,r.style.height=`${y}px`,r.style.top=`${w}px`,r.style.left=`${v}%`,r.style.setProperty("--ha-tilt",`${m.tiltDeg||0}deg`)}c(u,d)}function x({setting:u="auto",status:d="idle",skin:h="default",instantHide:m=!1,hour:s=null}={}){b(h);let y=m?"":tl(u,{status:d,hour:s});return m?(r.classList.add("is-instant-hide"),r.classList.remove("is-visible"),f=!1,""):(r.classList.remove("is-instant-hide"),y?(g(y,o),f||(r.classList.add("is-visible"),f=!0)):(r.classList.remove("is-visible"),f=!1),y)}return b("default"),{el:r,update:x,getState(){return{accessory:i,skin:o,src:l,visible:f,instantHide:r.classList.contains("is-instant-hide")}}}}var rl=Object.freeze({catgirl:Object.freeze({text:"\u539F\u7248\u732B\u5A18\u5DF2\u5C31\u4F4D\uFF0C\u4ECA\u5929\u4E5F\u4E00\u8D77\u6572\u51FA\u597D\u4EE3\u7801\u55B5~ [emote:happy]",fx:"stars"}),roast_dev:Object.freeze({text:"\u6BD2\u820C\u642D\u5B50\u4E0A\u7EBF\uFF1A\u5148\u770B\u8FB9\u754C\u6761\u4EF6\u548C\u65E5\u5FD7\uFF0C\u522B\u5199\u7384\u5B66\u4EE3\u7801\u3002[emote:bolt]",fx:"bolt"}),gentle_senpai:Object.freeze({text:"\u6E29\u67D4\u5B66\u59D0\u6A21\u5F0F\u5F00\u597D\u5566\uFF0C\u7D2F\u4E86\u5C31\u6B47\u53E3\u6C14\uFF0C\u6211\u4EEC\u6162\u6162\u63A8\u8FDB~ [emote:love]",fx:"hearts"}),tsundere:Object.freeze({text:"\u54FC\uFF0C\u624D\u4E0D\u662F\u7279\u5730\u966A\u4F60\u6539 Bug \u5462\uFF0C\u53EF\u522B\u5199\u592A\u6162\u4E86\uFF01[emote:grumpy]",fx:"bolt"}),genki:Object.freeze({text:"\u5143\u6C14\u6EE1\u683C\uFF01\u4F60\u6572\u4E0B\u7684\u6BCF\u4E00\u884C\u90FD\u95EA\u95EA\u53D1\u5149\uFF0C\u51B2\u5440\uFF01[emote:happy]",fx:"stars"}),concise:Object.freeze({text:"\u5DF2\u5207\u81F3\u7B80\u6D01\u52A9\u624B\u6A21\u5F0F\uFF0C\u805A\u7126\u7ED3\u8BBA\u4E0E\u884C\u52A8\u3002[emote:thinking]",fx:"stars"})});function Zi(e){let t=String(e||"catgirl").trim().toLowerCase();return rl[t]||{text:"\u4EBA\u8BBE\u5DF2\u5207\u6362\u5B8C\u6210\uFF0C\u7EE7\u7EED\u966A\u4F60\u5199\u4EE3\u7801~ [emote:happy]",fx:"stars"}}var il=Object.freeze({happy:"happy",\u5F00\u5FC3:"happy",\u559C:"happy",\u597D\u8036:"happy",love:"love",\u7231\u5FC3:"love",\u8D34\u8D34:"love",heart:"love",thinking:"thinking",\u601D\u8003:"thinking",\u60F3:"thinking",sleepy:"sleepy",\u56F0:"sleepy",\u6253\u76F9:"sleepy",zzz:"sleepy",grumpy:"grumpy",\u50B2\u5A07:"grumpy",\u54FC:"grumpy",\u4E0D\u6EE1:"grumpy",bolt:"bolt",\u95EA\u7535:"bolt",\u9707\u60CA:"bolt",\u60CA:"bolt",thumbs_up:"thumbs_up",\u70B9\u8D5E:"thumbs_up",\u8D5E:"thumbs_up",666:"thumbs_up"}),Wi=Object.freeze({happy:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#fde047" stroke="#713f12" stroke-width="1.4"/><path d="M6.3 8.8 C6.8 7.5, 8.2 7.5, 8.7 8.8 M11.3 8.8 C11.8 7.5, 13.2 7.5, 13.7 8.8" stroke="#713f12" stroke-width="1.5" stroke-linecap="round"/><path d="M6.8 12.2 C8 14.3, 12 14.3, 13.2 12.2" stroke="#713f12" stroke-width="1.5" stroke-linecap="round"/></svg>',love:'<svg viewBox="0 0 20 20" fill="none"><path d="M10 16.8 C4.5 13, 2.5 9.6, 2.5 6.8 C2.5 4.4, 4.4 2.8, 6.6 2.8 C8.1 2.8, 9.3 3.6, 10 4.8 C10.7 3.6, 11.9 2.8, 13.4 2.8 C15.6 2.8, 17.5 4.4, 17.5 6.8 C17.5 9.6, 15.5 13, 10 16.8 Z" fill="#f472b6" stroke="#831843" stroke-width="1.3"/></svg>',thinking:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#bae6fd" stroke="#0c4a6e" stroke-width="1.4"/><circle cx="7.4" cy="8.4" r="1.2" fill="#0c4a6e"/><circle cx="12.6" cy="8.4" r="1.2" fill="#0c4a6e"/><path d="M7.5 13.2 L12.5 12.4" stroke="#0c4a6e" stroke-width="1.5" stroke-linecap="round"/></svg>',sleepy:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#ddd6fe" stroke="#4c1d95" stroke-width="1.4"/><path d="M6 9.5 H8.8 M11.2 9.5 H14" stroke="#4c1d95" stroke-width="1.5" stroke-linecap="round"/><circle cx="10" cy="13.2" r="1.3" fill="#4c1d95"/></svg>',grumpy:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#fecdd3" stroke="#881337" stroke-width="1.4"/><path d="M6.2 7.4 L8.8 8.8 M13.8 7.4 L11.2 8.8" stroke="#881337" stroke-width="1.5" stroke-linecap="round"/><path d="M7.2 13.6 C8.5 12.2, 11.5 12.2, 12.8 13.6" stroke="#881337" stroke-width="1.5" stroke-linecap="round"/></svg>',bolt:'<svg viewBox="0 0 20 20" fill="none"><path d="M11.6 2 L4.2 11.2 H9.6 L8.4 18 L15.8 8.8 H10.4 Z" fill="#fbbf24" stroke="#78350f" stroke-width="1.3" stroke-linejoin="round"/></svg>',thumbs_up:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#bbf7d0" stroke="#14532d" stroke-width="1.4"/><path d="M6.4 10.4 L8.9 12.8 L13.8 7.4" stroke="#14532d" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'}),Vi=/\[(?:emote|表情包|贴纸)\s*[:：]\s*([^\[\]\r\n]{1,20})\]/gi,ol=/(```[\s\S]*?```|`[^`\r\n]+`)/g;function sl(e){let t=String(e||"").trim().toLowerCase().replace(/[-\s]+/g,"_");return il[t]||""}function ll(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ki(e,{escHtml:t=ll}={}){let a=String(e||"");return a?a.split(ol).map((r,i)=>{if(i%2===1)return t(r);let o="",l=0;Vi.lastIndex=0;let f;for(;(f=Vi.exec(r))!==null;){let p=sl(f[1]);!p||!Wi[p]||(o+=t(r.slice(l,f.index)),o+=`<span class="gp-inline-emote" data-emote="${p}" aria-hidden="true">${Wi[p]}</span>`,l=f.index+f[0].length)}return o+=t(r.slice(l)),o}).join(""):""}function Ji(e,t="stars"){if(!e||typeof document>"u"||!t||t==="none")return 0;let a=t==="hearts"?["\u2665","\u2726"]:t==="bolt"?["\u26A1","\u2726"]:["\u2726","\u2727"],n=4;for(let r=0;r<n;r+=1){let i=document.createElement("span");i.className=`gp-fx-particle gp-fx-${t}`,i.setAttribute("aria-hidden","true");let o=Math.round((r-1.5)*14+(Math.random()-.5)*8),l=-Math.round(18+Math.random()*14);i.style.setProperty("--fx-dx",`${o}px`),i.style.setProperty("--fx-dy",`${l}px`),i.style.left=`calc(50% + ${Math.round((r-1.5)*10)}px)`,i.textContent=a[r%a.length],e.appendChild(i),setTimeout(()=>{try{i.remove()}catch{}},920)}return n}var Qi=`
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
`;var pl='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.4 8a5.4 5.4 0 1 1-1.35-3.6"/><path d="M13.4 3.4v2.9h-2.9"/></svg>',cl='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h10M3 11h10M8 1.8v3.2M6.2 3.4L8 5.2l1.8-1.8M8 14.2V11M6.2 12.6L8 10.8l1.8 1.8"/></svg>',dl='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.2 4.2L2.4 7l2.8 2.8"/><path d="M2.6 7h6.7a3.8 3.8 0 1 1 0 7.6H7"/></svg>',gl='<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 2.5h5l-1 4 2 2v1H4.5v-1l2-2-1-4zM8 9.5V14"/></svg>',ul='<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4.5h10M6 4.5V3h4v1.5M5 4.5l.6 8.5h4.8l.6-8.5"/></svg>',fl='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="7" cy="7" r="4.4"/><path d="M10.4 10.4L13.8 13.8"/></svg>',hl='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" aria-hidden="true"><path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6"/></svg>',ml='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="5.8"/><path d="M8 7.3v3.5"/><circle cx="8" cy="5.2" r="0.7" fill="currentColor" stroke="none"/></svg>',bl='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M8 3.2v9.6M3.2 8h9.6"/></svg>',yl='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.2l6 11H2l6-11z"/><path d="M8 6.4v3.2"/><circle cx="8" cy="11.3" r="0.65" fill="currentColor" stroke="none"/></svg>',Na={tools:"#8ab4f8",replies:"#c58af9",system:"#81c995",summary:"#fdd663",user:"#f28b82"};function et(e){let t=Math.max(0,Math.round(Number(e)||0));return t>=1e3?`${(t/1e3).toFixed(t>=1e5?0:1)}K`:String(t)}function vl(e){let t=Math.round(Number(e)||0);if(t===0)return"";let a=t>0?"+":"-",n=Math.abs(t);return n>=1e3?`${a}${(n/1e3).toFixed(1)}K`:`${a}${n}`}function Tn(e){if(!e)return"";let t=Date.parse(e);if(!Number.isFinite(t))return"";let a=Math.max(0,Math.round((t-Date.now())/6e4));if(a<60)return`${a}m \u540E\u91CD\u7F6E`;let n=Math.floor(a/60),r=a%60;return n<24?r?`${n}h ${r}m \u540E\u91CD\u7F6E`:`${n}h \u540E\u91CD\u7F6E`:`${Math.floor(n/24)}d ${n%24}h \u540E\u91CD\u7F6E`}function eo(e){if(!e)return"";let t=Date.parse(e);if(!Number.isFinite(t))return"";let a=Math.max(0,Math.round((t-Date.now())/6e4));if(a<60)return`${a}m`;let n=Math.floor(a/60),r=a%60;return n<24?r?`${n}h${r}m`:`${n}h`:`${Math.floor(n/24)}d${n%24}h`}function xl(e){let t=String(e||"").trim();return t?t.replace(/[_-]+/g," ").replace(/\b([a-z])/g,a=>a.toUpperCase()):""}function wl(e){let t=Number(e);return!Number.isFinite(t)||t<=0?"":t<1e3?`${Math.round(t)}ms`:`${(t/1e3).toFixed(1)}s`}function to(e){return e>=75?"#f28b82":e>=45?"#fdd663":"#81c995"}function Ln(e){return e<=15?"#f28b82":e<=40?"#fdd663":"#81c995"}function Cn(e,t,a=14,n=2.1){let r=Math.max(0,Math.min(100,Number(e)||0)),i=5.6,o=2*Math.PI*i,l=r>0?Math.max(4,r):0,f=o*(1-l/100);return`<svg viewBox="0 0 16 16" width="${a}" height="${a}" class="gp-mp-ring-svg" aria-hidden="true"><circle cx="8" cy="8" r="${i}" fill="none" stroke="var(--gp-mp-track)" stroke-width="${n}"/><circle cx="8" cy="8" r="${i}" fill="none" stroke="${t}" stroke-width="${n}" stroke-linecap="round" stroke-dasharray="${o.toFixed(1)}" stroke-dashoffset="${f.toFixed(1)}" transform="rotate(-90 8 8)"/></svg>`}var ao=`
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
`;function no({dock:e,sendCmd:t,esc:a,getConversationId:n}){let r=document.createElement("div");r.className="gp-meter-wrap",r.setAttribute("data-gp-meter-live","1"),r.setAttribute("data-ag-no-i18n",""),r.setAttribute("data-ag-owned","1"),r.setAttribute("data-prism-ignore","1"),r.addEventListener("pointerdown",O=>O.stopPropagation()),r.addEventListener("click",O=>O.stopPropagation());let i=document.createElement("button");i.type="button",i.className="gp-meter-pill",i.setAttribute("aria-haspopup","dialog"),i.setAttribute("aria-expanded","false"),i.innerHTML=`${Cn(0,"#81c995",14,2.1)}<span class="gp-mp-pill-tok">0</span>`;let o=document.createElement("div");o.className="gp-meter-pop",o.setAttribute("role","dialog"),o.setAttribute("aria-label","\u4E0A\u4E0B\u6587\u4E0E\u914D\u989D\u4EEA\u8868\u76D8"),o.innerHTML=`
    <div class="gp-mp-head">
      <div class="gp-mp-tabs" role="tablist">
        <button type="button" role="tab" class="gp-mp-tab is-active" data-mp-tab="meter" aria-selected="true">\u4E0A\u4E0B\u6587</button>
        <button type="button" role="tab" class="gp-mp-tab" data-mp-tab="notes" aria-selected="false">\u7B14\u8BB0</button>
        <button type="button" role="tab" class="gp-mp-tab" data-mp-tab="search" aria-selected="false">\u641C\u7D22</button>
      </div>
      <div class="gp-mp-head-acts">
        <button type="button" class="gp-mp-iconbtn" data-mp-refresh title="\u5237\u65B0\u989D\u5EA6\u4E0E\u4E0A\u4E0B\u6587" aria-label="\u5237\u65B0">${pl}</button>
        <button type="button" class="gp-mp-iconbtn" data-mp-close title="\u5173\u95ED (Esc)" aria-label="\u5173\u95ED">${hl}</button>
      </div>
    </div>
    <div class="gp-mp-body" data-mp-body></div>
  `,r.appendChild(i),r.appendChild(o),e.appendChild(r);let l=!1,f="meter",p={conversationId:"",tokens:0,maxTokens:512e3,pct:0,deltaTokens:0,hasDelta:!1,hasData:!1,breakdown:{system:0,summary:0,tools:0,replies:0,user:0},activeQuotaGroup:"",modelName:"",cacheHitPct:null,lastTurnTtftMs:null,lastTurnTps:null,checkpointCount:0,compactions:[],totalSavedTokens:0,canUndo:!1,lsConnected:!1,autoCompactEnabled:!1,autoCompactThreshold:2e5,defaultAutoCompactEnabled:!1,defaultAutoCompactThreshold:2e5,lastAutoCompactError:null,quota:{available:!1,gemini:null,other:null}},b=[],c="",g=null,x="",u="all",d=[],h=0,m=null,s="",y=0,w=o.querySelector("[data-mp-body]");function v(){try{let O=typeof n=="function"?String(n()||"").trim():"";if(O)return O}catch{}return p.conversationId||""}function S(O){try{if(O&&O.nodeType===1)return r.parentElement!==O&&O.appendChild(r),r.classList.add("is-host-top"),!0}catch{}return e&&r.parentElement!==e&&e.appendChild(r),r.classList.remove("is-host-top"),!1}function $(O){if(l=!!O,o.classList.toggle("is-open",l),i.setAttribute("aria-expanded",l?"true":"false"),l){if(o.style.left="",o.style.right="",r.classList.contains("is-host-top"))try{let G=i.getBoundingClientRect(),E=G.left+344-(window.innerWidth-12);E>0&&(o.style.left=`${-Math.min(E,G.left-12)}px`)}catch{}let K=v();t({type:"meterRefresh",conversationId:K}),f==="notes"&&K&&t({type:"meterNotesGet",conversationId:K}),Y()}}function H(O){s=O||"";let K=w.querySelector("[data-mp-toast]");K&&(K.textContent=s)}function oe(){let O=Math.max(0,Math.min(100,Number(p.pct)||0)),K=to(O),G=p.quota||{},E="",Z=G.gemini?.fiveHour,J=G.other?.fiveHour,V=p.activeQuotaGroup||"";if(G.available&&(Z||J)){let ce=[];if(Z){let j=Ln(Z.pct),T=V==="gemini"||!V?"gp-mp-qchip is-active":"gp-mp-qchip";ce.push(`<span class="${T}" title="Gemini 5\u5C0F\u65F6\u5269\u4F59\u989D\u5EA6: ${Z.pct}% ${a(Tn(Z.resetTime))}"><span class="gp-mp-qdot" style="background:${j}"></span><span class="gp-mp-qkey">G</span><span class="gp-mp-qpct">${Z.pct}%</span></span>`)}if(J){let j=Ln(J.pct),T=V==="other"?"gp-mp-qchip is-active":"gp-mp-qchip";ce.push(`<span class="${T}" title="Other 5\u5C0F\u65F6\u5269\u4F59\u989D\u5EA6: ${J.pct}% ${a(Tn(J.resetTime))}"><span class="gp-mp-qdot" style="background:${j}"></span><span class="gp-mp-qkey">O</span><span class="gp-mp-qpct">${J.pct}%</span></span>`)}E=`<span class="gp-mp-quotas">${ce.join("")}</span>`}let ne=p.breakdown||{},se=G.available&&(Z||J)?`
5h \u5269\u4F59\u989D\u5EA6: ${Z?`Gemini ${Z.pct}%`:""}${Z&&J?" \xB7 ":""}${J?`Other ${J.pct}%`:""}`:"";i.title=`\u4E0A\u4E0B\u6587 ${et(p.tokens)} / 512K (${O}%)
\u5DE5\u5177 ${et(ne.tools)} \xB7 \u56DE\u590D ${et(ne.replies)} \xB7 \u7CFB\u7EDF ${et(ne.system)} \xB7 \u6458\u8981 ${et(ne.summary)} \xB7 \u7528\u6237 ${et(ne.user)}${se}`,i.setAttribute("aria-label",`\u4E0A\u4E0B\u6587\u5DF2\u7528 ${et(p.tokens)} (${O}%)${Z?`\uFF0CGemini 5\u5C0F\u65F6\u989D\u5EA6 ${Z.pct}%`:""}${J?`\uFF0COther 5\u5C0F\u65F6\u989D\u5EA6 ${J.pct}%`:""}`),i.innerHTML=`${Cn(O,K,14,2.1)}<span class="gp-mp-pill-tok">${et(p.tokens)}</span>${E}`}function N(O,K,G){if(!K)return`<div class="gp-mp-qcard"><div class="gp-mp-qtitle"><span>${a(O)}</span><span style="color:var(--gp-mp-fg-subtle)">--</span></div><div style="font-size:11px;color:var(--gp-mp-fg-subtle)">\u6682\u65E0\u6570\u636E</div></div>`;let E=[];if(K.fiveHour){let Z=eo(K.fiveHour.resetTime);E.push(`<span class="gp-mp-qring" title="5\u5C0F\u65F6\u989D\u5EA6 \xB7 ${a(Tn(K.fiveHour.resetTime))}"><span class="gp-mp-qring-l">${Cn(K.fiveHour.pct,Ln(K.fiveHour.pct),16,2.2)}<span><span class="gp-mp-qlbl">5h</span> ${K.fiveHour.pct}%</span></span>${Z?`<span class="gp-mp-qreset">${a(Z)}</span>`:""}</span>`)}if(K.weekly){let Z=eo(K.weekly.resetTime);E.push(`<span class="gp-mp-qring" title="\u5468\u989D\u5EA6 \xB7 ${a(Tn(K.weekly.resetTime))}"><span class="gp-mp-qring-l">${Cn(K.weekly.pct,Ln(K.weekly.pct),16,2.2)}<span><span class="gp-mp-qlbl">W</span> ${K.weekly.pct}%</span></span>${Z?`<span class="gp-mp-qreset">${a(Z)}</span>`:""}</span>`)}return`<div class="gp-mp-qcard${G?" is-active":""}"><div class="gp-mp-qtitle"><span>${a(O)}</span>${G?'<span class="gp-mp-qbadge">\u5F53\u524D</span>':""}</div><div class="gp-mp-qrings">${E.join("")}</div></div>`}function Q(){let O=Math.max(0,Math.min(100,Number(p.pct)||0)),K=to(O),G=Number(p.maxTokens)||512e3,E=p.breakdown||{},Z=Number(p.autoCompactThreshold)||2e5,J=Math.max(2,Math.min(98,Math.round(Z/G*100))),V=p.quota||{},ne=p.hasDelta?vl(p.deltaTokens):"",se=["tools","replies","system","summary","user"],ce=se.reduce((ve,We)=>ve+Math.max(0,Number(E[We])||0),0),j="";if(ce>0&&O>0){let ve=Math.max(O,1.5);j=se.map(We=>{let Te=Math.max(0,Number(E[We])||0);return Te?`<div class="gp-mp-bar-seg" style="width:${(Te/ce*ve).toFixed(2)}%;background:${Na[We]}"></div>`:""}).join("")}else O>0&&(j=`<div class="gp-mp-bar-seg" style="width:${O}%;background:${K}"></div>`);let T=xl(p.modelName),_=[];typeof p.cacheHitPct=="number"&&Number.isFinite(p.cacheHitPct)&&_.push(`<span class="gp-mp-tel-item">\u7F13\u5B58 <span class="gp-mp-tel-val">${p.cacheHitPct}%</span></span>`);let B=wl(p.lastTurnTtftMs);B&&_.push(`<span class="gp-mp-tel-item">\u9996\u5B57 <span class="gp-mp-tel-val">${B}</span></span>`),typeof p.lastTurnTps=="number"&&Number.isFinite(p.lastTurnTps)&&p.lastTurnTps>0&&_.push(`<span class="gp-mp-tel-item gp-mp-tel-val">${p.lastTurnTps} tok/s</span>`);let R=T||_.length?`<div class="gp-mp-telemetry"><div class="gp-mp-tel-row">${T?`<span class="gp-mp-tel-model" title="${a(p.modelName)}">${a(T)}</span>`:"<span></span>"}${_.length?`<span class="gp-mp-tel-metrics">${_.join("")}</span>`:""}</div></div>`:"",q=p.lastAutoCompactError,A=q&&q.error?`<div class="gp-mp-alert"><span class="gp-mp-alert-l">${yl}<span class="gp-mp-alert-txt">\u81EA\u52A8\u538B\u7F29\u5931\u8D25\uFF1A${a(q.error)}</span></span><button type="button" class="gp-mp-alert-btn" data-mp-retry-compact ${p.lsConnected?"":"disabled"}>\u91CD\u8BD5</button></div>`:"",k=Array.isArray(p.compactions)?p.compactions:[],U=Number(p.totalSavedTokens)||0,ee=k.length?`<details class="gp-mp-history"><summary><span>\u538B\u7F29\u8BB0\u5F55 (${k.length})</span><span class="gp-mp-history-sum">\u7D2F\u8BA1\u7701 ${et(U)}</span></summary><div class="gp-mp-history-list">${k.slice(0,5).map(ve=>`<div class="gp-mp-hrow"><span>${et(ve.beforeTokens)} \u2192 ${et(ve.afterTokens)}</span><span class="gp-mp-hsaved">\u7701 ${et(ve.savedTokens)}</span></div>`).join("")}</div></details>`:"",C=!!p.defaultAutoCompactEnabled,F=Number(p.defaultAutoCompactThreshold)||2e5,te=C&&Z!==F,ie=p.lsConnected?"":`<div class="gp-mp-hint">${ml}<span>\u91CD\u542F\u4E00\u6B21 Antigravity \u540E\u5C06\u6FC0\u6D3B\u5B9E\u65F6\u6A21\u578B\u989D\u5EA6\u73AF\u4E0E\u4E00\u952E\u538B\u7F29 / \u64A4\u9500\u3002</span></div>`;w.innerHTML=`
      <div class="gp-mp-bigrow">
        <span class="gp-mp-bigtok-wrap">
          <span class="gp-mp-bigtok">${et(p.tokens)}</span>
          <span class="gp-mp-cap">/ ${et(G)}</span>
        </span>
        <span class="gp-mp-meta-right">
          ${ne?`<span class="gp-mp-delta">${ne} \u672C\u8F6E</span>`:""}
          <span class="gp-mp-pct-chip" style="color:${K}">${O}%</span>
        </span>
      </div>
      <div class="gp-mp-bar">
        ${j}
        ${p.autoCompactEnabled?`<div class="gp-mp-bar-pin" style="left:${J}%" title="\u81EA\u52A8\u538B\u7F29\u9608\u503C ${et(Z)}"></div>`:""}
      </div>
      ${R}
      <div class="gp-mp-legend">
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${Na.tools}"></span>\u5DE5\u5177\u4E0E\u6587\u4EF6</span><span class="gp-mp-leg-v">${et(E.tools)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${Na.replies}"></span>\u6A21\u578B\u56DE\u590D</span><span class="gp-mp-leg-v">${et(E.replies)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${Na.system}"></span>\u7CFB\u7EDF\u4E0A\u4E0B\u6587</span><span class="gp-mp-leg-v">${et(E.system)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${Na.summary}"></span>\u538B\u7F29\u6458\u8981</span><span class="gp-mp-leg-v">${et(E.summary)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${Na.user}"></span>\u7528\u6237\u8F93\u5165</span><span class="gp-mp-leg-v">${et(E.user)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:var(--gp-mp-fg-subtle)"></span>\u5DF2\u538B\u7F29\u6B21\u6570</span><span class="gp-mp-leg-v">${Number(p.checkpointCount)||0}</span></div>
      </div>
      ${A}
      ${ie}
      ${ee}
      ${V.available?`<div class="gp-mp-quota">${N("Gemini",V.gemini,p.activeQuotaGroup==="gemini")}${N("Other",V.other,p.activeQuotaGroup==="other")}</div>`:""}
      <div class="gp-mp-actions">
        <button type="button" class="gp-mp-btn" data-mp-compact ${p.lsConnected?"":"disabled"}>${cl}<span>\u7ACB\u5373\u538B\u7F29</span></button>
        <button type="button" class="gp-mp-btn is-secondary" data-mp-undo ${p.lsConnected&&p.canUndo?"":"disabled"}>${dl}<span>\u64A4\u9500\u538B\u7F29</span></button>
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
          <input class="gp-mp-range" type="range" min="10000" max="500000" step="10000" value="${Z}" data-mp-th-range aria-label="\u81EA\u52A8\u538B\u7F29\u9608\u503C"/>
          <span class="gp-mp-th-val" data-mp-th-val>${et(Z)}</span>
        </div>
        <div class="gp-mp-default-row">
          <span class="gp-mp-def-left">
            <span>\u65B0\u5BF9\u8BDD\u9ED8\u8BA4\u5F00\u542F${C?` (${et(F)})`:""}</span>
            ${te?'<button type="button" class="gp-mp-def-btn" data-mp-set-default-th>\u8BBE\u4E3A\u9ED8\u8BA4</button>':""}
          </span>
          <label class="gp-mp-switch" aria-label="\u65B0\u5BF9\u8BDD\u9ED8\u8BA4\u5F00\u542F\u81EA\u52A8\u538B\u7F29">
            <input type="checkbox" data-mp-default-auto-chk ${C?"checked":""}/>
            <span class="gp-mp-switch-track"></span>
          </label>
        </div>
      </div>
      ${s?`<div class="gp-mp-toast" data-mp-toast>${a(s)}</div>`:'<div class="gp-mp-toast" data-mp-toast style="display:none"></div>'}
    `,w.querySelector("[data-mp-compact]")?.addEventListener("click",()=>{let ve=w.querySelector("[data-mp-toast]");ve&&(ve.style.display=""),H("\u6B63\u5728\u53D1\u9001\u538B\u7F29\u6307\u4EE4..."),t({type:"meterCompact",conversationId:v()})}),w.querySelector("[data-mp-retry-compact]")?.addEventListener("click",()=>{let ve=w.querySelector("[data-mp-toast]");ve&&(ve.style.display=""),H("\u6B63\u5728\u91CD\u8BD5\u538B\u7F29..."),t({type:"meterCompact",conversationId:v()})}),w.querySelector("[data-mp-undo]")?.addEventListener("click",()=>{let ve=w.querySelector("[data-mp-toast]");ve&&(ve.style.display=""),H("\u6B63\u5728\u64A4\u9500\u4E0A\u6B21\u538B\u7F29..."),t({type:"meterUndoCompact",conversationId:v()})});let pe=w.querySelector("[data-mp-auto-chk]"),be=w.querySelector("[data-mp-default-auto-chk]"),ye=w.querySelector("[data-mp-th-range]"),xe=w.querySelector("[data-mp-th-val]");pe?.addEventListener("change",()=>{p.autoCompactEnabled=!!pe.checked,t({type:"meterConfig",conversationId:v(),autoCompactEnabled:p.autoCompactEnabled,autoCompactThreshold:p.autoCompactThreshold}),Q()}),be?.addEventListener("change",()=>{let ve=!!be.checked;p.defaultAutoCompactEnabled=ve,ve&&(p.defaultAutoCompactThreshold=p.autoCompactThreshold),t({type:"meterConfig",scope:"default",conversationId:v(),autoCompactEnabled:ve,autoCompactThreshold:p.autoCompactThreshold}),Q()}),w.querySelector("[data-mp-set-default-th]")?.addEventListener("click",()=>{p.defaultAutoCompactEnabled=!0,p.defaultAutoCompactThreshold=p.autoCompactThreshold,t({type:"meterConfig",scope:"default",conversationId:v(),autoCompactEnabled:!0,autoCompactThreshold:p.autoCompactThreshold}),Q()}),ye?.addEventListener("input",()=>{let ve=Number(ye.value)||2e5;p.autoCompactThreshold=ve,xe&&(xe.textContent=et(ve))}),ye?.addEventListener("change",()=>{let ve=Number(ye.value)||2e5;p.autoCompactThreshold=ve,t({type:"meterConfig",conversationId:v(),autoCompactEnabled:p.autoCompactEnabled,autoCompactThreshold:ve})})}function L(){g&&clearTimeout(g),g=setTimeout(()=>{g=null,t({type:"meterNotesSave",conversationId:v(),cards:b})},450)}function I(){let O=[...b].sort((G,E)=>(E.pinned?1:0)-(G.pinned?1:0)),K=O.length?O.map(G=>`
          <div class="gp-mp-note-card${G.pinned?" is-pinned":""}" data-note-id="${a(G.id)}">
            <div class="gp-mp-note-bar">
              <button type="button" class="gp-mp-iconbtn" data-note-pin="${a(G.id)}" title="${G.pinned?"\u53D6\u6D88\u7F6E\u9876":"\u7F6E\u9876"}">${gl}</button>
              <button type="button" class="gp-mp-iconbtn" data-note-del="${a(G.id)}" title="\u5220\u9664">${ul}</button>
            </div>
            <textarea class="gp-mp-note-ta" data-note-ta="${a(G.id)}" placeholder="\u8BB0\u5F55\u5F53\u524D\u5BF9\u8BDD\u8981\u70B9\uFF0C\u81EA\u52A8\u4FDD\u5B58...">${a(G.text||"")}</textarea>
          </div>
        `).join(""):'<div class="gp-mp-empty">\u5F53\u524D\u5BF9\u8BDD\u8FD8\u6CA1\u6709\u7B14\u8BB0\uFF0C\u70B9\u53F3\u4E0A\u89D2\u65B0\u5EFA\u4E00\u6761</div>';w.innerHTML=`
      <div class="gp-mp-note-head">
        <span style="font-size:11.5px;color:var(--gp-mp-fg-muted)">\u6309\u5F53\u524D\u5BF9\u8BDD\u81EA\u52A8\u4FDD\u5B58</span>
        <button type="button" class="gp-mp-btn" style="flex:0 0 auto;height:28px;padding:0 12px" data-note-add>${bl}<span>\u65B0\u5EFA\u7B14\u8BB0</span></button>
      </div>
      ${K}
    `,w.querySelector("[data-note-add]")?.addEventListener("click",()=>{b.unshift({id:`n_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,text:"",pinned:!1,updatedAt:Date.now()}),I(),L(),w.querySelector("textarea")?.focus()}),w.querySelectorAll("[data-note-pin]").forEach(G=>{G.addEventListener("click",()=>{let E=G.getAttribute("data-note-pin"),Z=b.find(J=>J.id===E);Z&&(Z.pinned=!Z.pinned,Z.updatedAt=Date.now(),I(),L())})}),w.querySelectorAll("[data-note-del]").forEach(G=>{G.addEventListener("click",()=>{let E=G.getAttribute("data-note-del");b=b.filter(Z=>Z.id!==E),I(),L()})}),w.querySelectorAll("[data-note-ta]").forEach(G=>{G.addEventListener("input",()=>{let E=G.getAttribute("data-note-ta"),Z=b.find(J=>J.id===E);Z&&(Z.text=G.value,Z.updatedAt=Date.now(),L())})})}function z(){let O=x?d.length?d.map(E=>`
            <div class="gp-mp-sitem">
              <div class="gp-mp-smeta">
                <span class="gp-mp-stag">${E.source==="note"?"\u7B14\u8BB0":E.role==="user"?"\u7528\u6237":"\u56DE\u590D"}</span>
                ${E.beforeCompact?'<span class="gp-mp-stag is-warn">\u538B\u7F29\u524D</span>':""}
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${a(E.title||E.conversationId)}</span>
              </div>
              <div class="gp-mp-ssnip">${a(E.snippet||"")}</div>
            </div>
          `).join(""):`<div class="gp-mp-empty">\u672A\u627E\u5230\u5339\u914D\u9879\uFF08\u5DF2\u626B\u63CF ${h} \u4E2A\u4F1A\u8BDD\uFF09</div>`:'<div class="gp-mp-empty">\u8F93\u5165\u5173\u952E\u8BCD\u8DE8\u5BF9\u8BDD\u68C0\u7D22\u5386\u53F2\u6D88\u606F\u4E0E\u7B14\u8BB0</div>';w.innerHTML=`
      <div class="gp-mp-search-row">
        <div class="gp-mp-search-box">
          ${fl}
          <input type="text" class="gp-mp-search-in" data-mp-q placeholder="\u641C\u7D22\u5BF9\u8BDD\u8BB0\u5F55\u4E0E\u7B14\u8BB0..." value="${a(x)}"/>
        </div>
        <button type="button" class="gp-mp-scope-btn" data-mp-scope>${u==="current"?"\u5F53\u524D\u5BF9\u8BDD":"\u5168\u90E8\u5BF9\u8BDD"}</button>
      </div>
      <div>${O}</div>
    `;let K=w.querySelector("[data-mp-q]"),G=()=>{m&&clearTimeout(m),m=setTimeout(()=>{if(m=null,!x.trim()){d=[],z();return}t({type:"meterSearch",query:x,scope:u,conversationId:v()})},220)};K?.addEventListener("input",()=>{x=K.value,G()}),w.querySelector("[data-mp-scope]")?.addEventListener("click",()=>{u=u==="all"?"current":"all",z(),x.trim()&&G()})}function Y(){l&&(f==="meter"?Q():f==="notes"?I():z())}function M(O){f=O,o.querySelectorAll("[data-mp-tab]").forEach(G=>{let E=G.getAttribute("data-mp-tab")===O;G.classList.toggle("is-active",E),G.setAttribute("aria-selected",E?"true":"false")});let K=v();O==="notes"&&K&&c!==K&&(c=K,t({type:"meterNotesGet",conversationId:K})),Y()}i.addEventListener("click",()=>$(!l)),o.querySelectorAll("[data-mp-tab]").forEach(O=>{O.addEventListener("click",()=>M(O.getAttribute("data-mp-tab")||"meter"))}),o.querySelector("[data-mp-refresh]")?.addEventListener("click",()=>{let O=w.querySelector("[data-mp-toast]");O&&(O.style.display=""),H("\u6B63\u5728\u5237\u65B0..."),t({type:"meterRefresh",forceQuota:!0,conversationId:v()})}),o.querySelector("[data-mp-close]")?.addEventListener("click",()=>$(!1));let W=O=>{l&&!r.contains(O.target)&&$(!1)},X=O=>{l&&O.key==="Escape"&&!O.isComposing&&(O.preventDefault(),$(!1),i.focus())};return document.addEventListener("click",W),document.addEventListener("keydown",X),{el:r,attachToAnchor:S,update(O){if(!O||typeof O!="object")return;let K=typeof n=="function"?String(n()||"").trim():"";if(K&&O.conversationId&&O.conversationId!==K){let E=Date.now();E-y>1200&&(y=E,t({type:"meterRefresh",conversationId:K}));return}let G=O.conversationId&&O.conversationId!==p.conversationId;p={...p,...O},oe(),G&&(c="",l&&f==="notes"&&(c=p.conversationId,t({type:"meterNotesGet",conversationId:p.conversationId}))),l&&f==="meter"&&Q()},handleEvent(O){if(!O||typeof O!="object")return!1;if(O.type==="meterNotes")return b=Array.isArray(O.cards)?O.cards:[],O.conversationId&&(c=O.conversationId),l&&f==="notes"&&I(),!0;if(O.type==="meterSearch"){if(d=Array.isArray(O.results)?O.results:[],h=Number(O.scannedChats)||0,l&&f==="search"){let K=document.activeElement?.matches?.("[data-mp-q]");if(z(),K){let G=w.querySelector("[data-mp-q]");G&&(G.focus(),G.setSelectionRange(G.value.length,G.value.length))}}return!0}if(O.type==="meterActionResult"){let K=w.querySelector("[data-mp-toast]");return K&&(K.style.display=""),O.ok?H(O.action==="undo"?"\u5DF2\u64A4\u9500\u4E0A\u6B21\u538B\u7F29":"\u5DF2\u53D1\u9001 /compact \u538B\u7F29\u6307\u4EE4"):H(O.error||"\u64CD\u4F5C\u5931\u8D25"),!0}return!1},close(){$(!1)},destroy(){document.removeEventListener("click",W),document.removeEventListener("keydown",X),g&&clearTimeout(g),m&&clearTimeout(m);try{r.remove()}catch{}}}}var _n="ag-gemini-pet-composer-css",ro=`
${Oi}
${Di}
${Xi}
${Qi}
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
  width: 308px;
  box-sizing: border-box;
  background: rgba(22, 24, 36, 0.94);
  backdrop-filter: blur(18px) saturate(140%);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  color: #EEF0F8;
  border: 1px solid rgba(255, 255, 255, 0.10);
  border-radius: 15px;
  padding: 11px 12px 12px;
  margin-bottom: 6px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 12px 28px -8px rgba(0, 0, 0, 0.55);
  pointer-events: auto;
  font-family: "Segoe UI Variable", "PingFang SC", "Microsoft YaHei UI", system-ui, sans-serif;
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
  padding: 5px 9px;
  border-radius: 10px 10px 3px 10px;
  background: var(--pet-accent-soft);
  border: 1px solid var(--pet-accent-ring);
  color: #F2F4FB;
  font-size: 12px;
}
#ag-gemini-pet-dock .gp-chat-msg.is-model {
  align-self: flex-start;
  max-width: 94%;
  padding: 5px 9px;
  border-radius: 10px 10px 10px 3px;
  background: rgba(255, 255, 255, 0.055);
  color: #EEF0F8;
}
#ag-gemini-pet-dock .gp-chat-msg.is-seed {
  align-self: flex-start;
  max-width: 94%;
  padding: 5px 9px;
  border-radius: 9px;
  border-left: 2px solid var(--pet-accent);
  background: rgba(255, 255, 255, 0.035);
  color: rgba(226, 232, 248, 0.86);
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
  padding: 0 6px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  background: rgba(255, 255, 255, 0.05);
  color: rgba(236, 240, 252, 0.86);
  font-size: 11.5px;
  font-weight: 500;
  font-family: inherit;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
  transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease;
}
#ag-gemini-pet-dock .gp-chat-chip:hover {
  background: rgba(255, 255, 255, 0.11);
  border-color: rgba(255, 255, 255, 0.18);
  color: #FFFFFF;
}
#ag-gemini-pet-dock .gp-chat-chip.is-ctx {
  flex: 1.35 1 0;
  background: var(--pet-accent-soft);
  border-color: var(--pet-accent-ring);
  color: #F4F6FF;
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
  padding: 4px;
  border-radius: 11px;
  background: rgba(18, 20, 31, 0.97);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.55);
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
#ag-gemini-pet-dock .gp-chat-fab {
  position: absolute;
  right: 84px;
  bottom: 10px;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 26px;
  padding: 0 9px;
  border-radius: 999px;
  background: rgba(22, 24, 36, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: rgba(238, 240, 248, 0.9);
  font-size: 11.5px;
  font-weight: 500;
  font-family: "Segoe UI Variable", "PingFang SC", "Microsoft YaHei UI", system-ui, sans-serif;
  white-space: nowrap;
  cursor: pointer;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
  pointer-events: none;
  opacity: 0;
  transform: translateY(2px);
  transition: opacity 0.16s ease, transform 0.14s ease, border-color 0.14s ease, color 0.14s ease;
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
${Si}
${ao}
`;var Jt="ag-gemini-pet-settings-sec",so=new Set(["Appearance","\u5916\u89C2","\u5916\u89C0","\u5916\u89B3","General","\u901A\u7528","\u4E00\u822C"]);function Fn(){let e=Array.from(document.querySelectorAll('[data-testid="agent-input-box"] .surface-composer-card')).filter(n=>!n.closest('[data-testid="subagent-tab-conversation"]')),t=e.find(n=>n.offsetWidth>0&&n.offsetHeight>0);if(t||e[0])return t||e[0];let a=Array.from(document.querySelectorAll('[data-testid="agent-input-box"]')).filter(n=>!n.closest('[data-testid="subagent-tab-conversation"]'));return a.find(n=>n.offsetWidth>0&&n.offsetHeight>0)||a[0]||null}function On(e){return e?e.closest('[data-testid="agent-input-box"]')||e:null}function Da(){return!!document.querySelector('[role="dialog"]')}function lo(){let e=null;for(let n of document.querySelectorAll('[role="dialog"] h2'))if(so.has((n.textContent||"").trim())&&(e=n.closest("div.p-6")||n.parentElement?.parentElement,e))break;if(!e)return null;let t=Array.from(e.querySelectorAll("div.space-y-2")).filter(n=>!n.id.startsWith("ag-cs-")&&n.id!==Jt&&!n.parentElement?.closest("div.space-y-2")),a=t[t.length-1];return{panel:e,mountParent:a?.parentElement||e}}async function po(){try{let e=null;return typeof window.agPulseHost?.getMetrics=="function"&&(e=await window.agPulseHost.getMetrics({force:!1}).catch(()=>null)),!e&&typeof window.__agPrismMetricsBridge?.getMetrics=="function"&&(e=await window.__agPrismMetricsBridge.getMetrics({force:!1}).catch(()=>null)),e}catch{return null}}var kl=/^(Allow|Allow Once|Always Allow|Approve|Approve & Proceed|Accept|Accept all|Accept All|Proceed|Run|Run command|Confirm|允许|仅此次允许|允许本次|始终允许|总是允许|同意|同意并继续|批准|批准并执行|继续|继续执行|运行|执行|执行方案|执行计划|确定|确认)(\s.*)?$/i,io=/^(Always Allow|始终允许|总是允许)(\s.*)?$/i,Ml=/^(Reject|Deny|Decline|Cancel|Skip|拒绝|取消|跳过)(\s.*)?$/i,Sl=/^Cancel\s*\(Ctrl/i,Al=/^(Proceed|Proceed with plan|Approve plan|Approve & Proceed|Accept plan|Execute plan|批准方案|批准并执行|同意方案|同意并继续|确认方案|确认执行|继续执行|执行计划|执行方案|开始执行)$/i;function Kt(e){return(e?.textContent||e?.getAttribute?.("aria-label")||e?.getAttribute?.("title")||"").replace(/\s+/g," ").trim()}function El(e){if(!e)return!1;try{if(e.querySelector?.("#"+Jt))return!0;let t=e.querySelectorAll?.("h2")||[];for(let a of t)if(so.has((a.textContent||"").trim()))return!0}catch{}return!1}function co(e){if(!e||e.disabled||e.getAttribute?.("aria-disabled")==="true"||e.closest("#ag-gemini-pet-dock"))return!1;let t=e.closest('[role="dialog"]');if(t&&El(t)||e.closest(".agy-aux-tab")||e.closest('[data-testid="background-task-row"]'))return!1;let a=e.getBoundingClientRect();return a.width>8&&a.height>8}function kr(e){return!(!e||e===document.body||e===document.documentElement||e.tagName==="MAIN")}function Ar(){try{let e=Array.from(document.querySelectorAll('button, [role="button"]')).filter(co),t=e.filter(i=>kl.test(Kt(i))),a=e.filter(i=>{let o=Kt(i);return Ml.test(o)&&!Sl.test(o)}),n=new Map;for(let i of t){let o=i.parentElement,l=o?.parentElement,f=l?.parentElement,p=(kr(o)?a.find(c=>o.contains(c)):null)||(kr(l)?a.find(c=>l.contains(c)):null)||(kr(f)?a.find(c=>f.contains(c)):null);if(!p)continue;let b=n.get(p);(!b||io.test(Kt(b.allowBtn))&&!io.test(Kt(i)))&&n.set(p,{allowBtn:i,rejectBtn:p})}let r=Array.from(n.values());if(r.length===1)return{found:!0,unique:!0,allowBtn:r[0].allowBtn,rejectBtn:r[0].rejectBtn,allowLabel:Kt(r[0].allowBtn).slice(0,24),rejectLabel:Kt(r[0].rejectBtn).slice(0,24)};if(r.length>1)return{found:!0,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}catch{}return{found:!1,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}function Er(){try{let t=Array.from(document.querySelectorAll('button, [role="button"]')).filter(co).filter(a=>Al.test(Kt(a)));if(t.length===1)return{found:!0,unique:!0,proceedBtn:t[0],proceedLabel:Kt(t[0]).slice(0,24)};if(t.length>1)return{found:!0,unique:!1,proceedBtn:null,proceedLabel:""}}catch{}return{found:!1,unique:!1,proceedBtn:null,proceedLabel:""}}function Sr(){try{let e=typeof location<"u"?String(location.pathname||""):"",t=/\/c\/([a-zA-Z0-9_-]+)/.exec(e);return t?t[1]:""}catch{return""}}function Tl(e=40){let t=[],a=new Set;try{let n=document.querySelectorAll?.('a[href*="/c/"]')||[];for(let r of n){let i=String(r.getAttribute?.("href")||""),o=/^\/c\/([a-zA-Z0-9_-]+)(?:[?#]|$)/.exec(i);if(o&&!a.has(o[1])&&(a.add(o[1]),t.push(o[1]),t.length>=e))break}}catch{}return t}function Pn(e){return new Promise(t=>setTimeout(t,e))}async function go(e,t=1800){let a=String(e||"").trim();if(!a||a.startsWith("target:")||a.startsWith("sidebar:"))return{switched:!0,alreadyActive:!0};if(Sr()===a)return{switched:!0,alreadyActive:!0};let n=null;try{n=Array.from(document.querySelectorAll?.('a[href*="/c/"]')||[]).find(o=>{let l=String(o.getAttribute?.("href")||"");return l==="/c/"+a||l.startsWith("/c/"+a+"?")||l.startsWith("/c/"+a+"#")})||null}catch{}if(!n)return{switched:!1,reason:"conv_link_not_found"};try{n.click()}catch{return{switched:!1,reason:"switch_click_error"}}let r=Date.now()+Math.max(200,Number(t)||1800);for(;Date.now()<r;){if(Sr()===a)return await Pn(260),{switched:!0,alreadyActive:!1};await Pn(80)}return{switched:!1,reason:"switch_timeout"}}function Mr(e){return e?e.tagName==="TEXTAREA"||e.tagName==="INPUT"?String(e.value||"").trim():String(e.textContent||"").trim():""}async function oo(e){let t=String(e||"").trim();if(!t)return{submitted:!1,reason:"empty_reply"};let a=Fn(),n=On(a);if(!n)return{submitted:!1,reason:"input_not_found"};let r=n.querySelector?.('[data-testid="input-cancel-button"]');if(r&&!r.disabled){let l=typeof r.getBoundingClientRect=="function"?r.getBoundingClientRect():{width:0,height:0};if(l.width>0&&l.height>0)return{submitted:!1,reason:"agent_running"}}let i=n.querySelector?.('[data-lexical-editor="true"][contenteditable="true"], [contenteditable="true"], textarea');if(!i)return{submitted:!1,reason:"editor_not_found"};if(Mr(i).length>0){try{i.focus?.({preventScroll:!0})}catch{}return{submitted:!1,reason:"editor_not_empty"}}try{i.focus?.({preventScroll:!0})}catch{}if(i.tagName==="TEXTAREA"||i.tagName==="INPUT"){let l=i.tagName==="TEXTAREA"?globalThis.HTMLTextAreaElement?.prototype:globalThis.HTMLInputElement?.prototype,f=l?Object.getOwnPropertyDescriptor(l,"value")?.set:null;f?f.call(i,t):i.value=t;try{i.dispatchEvent?.(new Event("input",{bubbles:!0}))}catch{}}else{try{let f=typeof window<"u"?window.getSelection?.():null;if(f&&typeof document<"u"&&document.createRange){let p=document.createRange();p.selectNodeContents(i),p.collapse(!1),f.removeAllRanges(),f.addRange(p)}}catch{}let l=!1;try{l=!!document.execCommand?.("insertText",!1,t)}catch{}if(!l||Mr(i).length===0)try{typeof InputEvent=="function"&&i.dispatchEvent?.(new InputEvent("beforeinput",{inputType:"insertText",data:t,bubbles:!0,cancelable:!0}))}catch{}}if(await Pn(100),Mr(i).length===0)return{submitted:!1,reason:"insert_failed"};let o=n.querySelector?.('button[type="submit"], button[aria-label="\u53D1\u9001"], button[aria-label="Send"]');if(o&&!o.disabled&&o.getAttribute?.("aria-disabled")!=="true")try{o.click()}catch{return{submitted:!1,reason:"submit_click_error"}}else try{i.dispatchEvent?.(new KeyboardEvent("keydown",{key:"Enter",code:"Enter",keyCode:13,which:13,bubbles:!0,cancelable:!0}))}catch{return{submitted:!1,reason:"submit_key_error"}}return await Pn(160),{submitted:!0,mode:"composer_reply",text:t}}function Tr(e,t="approval"){let a=Ar(),n=null,r="not_found";if(a.found&&a.unique?n=e==="reject"?a.rejectBtn:a.allowBtn:a.found&&(r="not_unique"),!n&&t==="plan_review"&&e!=="reject"){let i=Er();i.found&&i.unique?n=i.proceedBtn:i.found&&(r="not_unique")}if(!n)return{clicked:!1,reason:r};if(n.disabled||n.getAttribute?.("aria-disabled")==="true")return{clicked:!1,reason:"disabled"};try{try{n.focus?.({preventScroll:!0})}catch{}return n.click(),{clicked:!0,label:Kt(n).slice(0,24)}}catch{return{clicked:!1,reason:"click_error"}}}async function uo(e,t="approval",{sessionId:a="",replyText:n=""}={}){let r=!1;if(a){let o=await go(a,1800);if(!o.switched)return{clicked:!1,reason:o.reason||"switch_failed",switched:!1};r=!o.alreadyActive}let i=Tr(e,t);if(i.clicked)return{...i,mode:"button_click",switched:r};if(t==="plan_review"&&i.reason==="not_found"){if(e!=="reject"){let l=await oo(n||"\u786E\u8BA4\uFF0C\u6309\u6B64\u65B9\u6848\u7EE7\u7EED\u6267\u884C");return l.submitted?{clicked:!0,mode:"composer_reply",label:l.text.slice(0,24),switched:r}:{clicked:!1,reason:l.reason||"reply_failed",switched:r}}let o=String(n||"").trim();if(o){let l=await oo(o);return l.submitted?{clicked:!0,mode:"composer_reply",label:l.text.slice(0,24),switched:r}:{clicked:!1,reason:l.reason||"reply_failed",switched:r}}return Rn("plan_review"),{clicked:!1,reason:"needs_feedback",focused:!0,switched:r}}return{clicked:!1,reason:i.reason||"not_found",switched:r}}function Lr(){let e=Ar(),t=Er(),a=0;try{let n=document.querySelectorAll('[data-testid*="approval" i], [aria-label*="Waiting" i], [aria-label*="Approval" i]');for(let r of n){let i=String(r.getAttribute("aria-label")||"");/^close\b/i.test(i)||!r.closest("#ag-gemini-pet-dock")&&r.offsetWidth>0&&r.offsetHeight>0&&(a+=1)}}catch{}return{hasFocus:typeof document.hasFocus=="function"?document.hasFocus():!0,title:document.title||"",activeConversationId:Sr(),sidebarConversationIds:Tl(),visibleApproval:{found:e.found,unique:e.unique,allowLabel:e.allowLabel,rejectLabel:e.rejectLabel},visiblePlan:{found:t.found,unique:t.unique,proceedLabel:t.proceedLabel},sidebarPendingCount:a}}function Rn(e="plan_review"){try{let t=e==="plan_review"?Er():null,a=Ar(),n=e==="plan_review"&&t?.proceedBtn||a?.allowBtn||null;if(n){try{n.scrollIntoView?.({behavior:"smooth",block:"center"})}catch{}try{let o=n.style.outline,l=n.style.boxShadow;n.style.outline="2px solid #8FA2FF",n.style.boxShadow="0 0 0 4px rgba(143, 162, 255, 0.28)",setTimeout(()=>{try{n.style.outline=o,n.style.boxShadow=l}catch{}},1600)}catch{}try{n.focus?.({preventScroll:!0})}catch{}return{focused:!0,mode:"button",label:Kt(n).slice(0,24)}}let r=Fn(),i=On(r);if(i){try{i.scrollIntoView?.({behavior:"smooth",block:"end"})}catch{}let o=i.querySelector('textarea, [contenteditable="true"], input');if(o)try{o.focus?.({preventScroll:!0})}catch{}return{focused:!0,mode:"input",label:""}}}catch{}return{focused:!1,mode:"none",label:""}}async function fo(e="plan_review",{sessionId:t=""}={}){let a=!1;if(t){let n=await go(t,1800);a=!!(n.switched&&!n.alreadyActive)}return{...Rn(e),switched:a}}function ho({onHop:e}){let t=document.createElement("div");return t.className="gp-props",t.title="\u50CF\u7D20\u5C0F\u4F19\u4F34 & \u5C0F\u4ED9\u4EBA\u638C\u76C6\u683D \xB7 \u70B9\u4E00\u70B9\u4E00\u8D77\u8E66\u54D2\u55B5",t.innerHTML='<svg class="gp-pix-buddy" viewBox="0 0 18 14" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="11" height="8" fill="#d97757" /><rect x="1" y="6" width="2" height="1" fill="#d97757" /><rect x="2" y="7" width="1" height="1" fill="#d97757" /><rect x="1" y="8" width="2" height="1" fill="#d97757" /><rect x="14" y="7" width="3" height="2" fill="#d97757" /><rect x="6" y="4" width="1" height="3" fill="#18181b" /><rect x="10" y="4" width="1" height="3" fill="#18181b" /><rect x="4" y="10" width="1" height="4" fill="#d97757" /><rect x="6" y="10" width="1" height="4" fill="#d97757" /><rect x="10" y="10" width="1" height="4" fill="#d97757" /><rect x="12" y="10" width="1" height="4" fill="#d97757" /></svg><div class="gp-pix-catwrap"><svg class="gp-pix-cat" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="1" width="1" height="2" fill="#9b7ede" /><rect x="3" y="2" width="1" height="1" fill="#9b7ede" /><rect x="11" y="1" width="1" height="2" fill="#9b7ede" /><rect x="10" y="2" width="1" height="1" fill="#9b7ede" /><rect x="2" y="3" width="10" height="8" fill="#9b7ede" /><rect x="4" y="5" width="1" height="3" fill="#18181b" /><rect x="9" y="5" width="1" height="3" fill="#18181b" /><rect x="12" y="9" width="2" height="1" fill="#8b5cf6" /><rect x="13" y="4" width="1" height="5" fill="#8b5cf6" /><rect x="3" y="11" width="1" height="4" fill="#9b7ede" /><rect x="5" y="11" width="1" height="4" fill="#9b7ede" /><rect x="8" y="11" width="1" height="4" fill="#9b7ede" /><rect x="10" y="11" width="1" height="4" fill="#9b7ede" /></svg><svg class="gp-pix-cactus" viewBox="0 0 10 12" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="2" height="6" fill="#4ade80" /><rect x="5" y="3" width="1" height="5" fill="#86efac" /><rect x="1" y="4" width="1" height="3" fill="#4ade80" /><rect x="2" y="6" width="1" height="1" fill="#4ade80" /><rect x="7" y="5" width="1" height="2" fill="#22c55e" /><rect x="6" y="6" width="1" height="1" fill="#22c55e" /><rect x="1" y="8" width="8" height="1" fill="#a16207" /><rect x="2" y="9" width="6" height="2" fill="#854d0e" /><rect x="3" y="11" width="4" height="1" fill="#713f12" /></svg></div>',t.addEventListener("click",a=>{a.stopPropagation(),t.classList.remove("gp-props-hop"),t.offsetWidth,t.classList.add("gp-props-hop"),setTimeout(()=>t.classList.remove("gp-props-hop"),520),typeof e=="function"&&e()}),t}var $n=Object.freeze({napeOrigin:"50% 8%",footOrigin:"50% 100%",stiffness:145,damping:9.5,velocityToAngleDeg:.036,maxTiltDeg:30,gravityStretchY:1.055,gravityPinchX:.968,holdSwayAmpDeg:3.6,holdSwayFreqHz:1.05,sleepEps:.02,landingDurationMs:360});function Bn(e,t,a){return Number.isFinite(e)?Math.max(t,Math.min(a,e)):t}function mo(e={}){let t={...$n,...e},a=0,n=0,r=0;return{reset(){a=0,n=0,r=0},getState(){return{angleDeg:a,angularVelDeg:n,stretchBlend:r}},step(i,{vxPxPerSec:o=0,holding:l=!0,timeSec:f=0}={}){let p=Bn(i,.001,.05),b=Bn(o*t.velocityToAngleDeg,-t.maxTiltDeg,t.maxTiltDeg),c=l?Math.sin(f*Math.PI*2*t.holdSwayFreqHz)*t.holdSwayAmpDeg:0,g=Bn(b+c,-t.maxTiltDeg,t.maxTiltDeg),x=t.stiffness*(g-a)-t.damping*n;n+=x*p,a+=n*p,a>t.maxTiltDeg?(a=t.maxTiltDeg,n>0&&(n*=-.25)):a<-t.maxTiltDeg&&(a=-t.maxTiltDeg,n<0&&(n*=-.25));let u=l?1:0,d=Math.min(1,p*12);r+=(u-r)*d;let h=Math.min(.018,Math.abs(a)/t.maxTiltDeg*.018),m=1+(t.gravityStretchY-1+h)*r,s=1-(1-t.gravityPinchX+h*.5)*r,y=!l&&Math.abs(a)<t.sleepEps&&Math.abs(n)<t.sleepEps&&r<.01;return y?(a=0,n=0,r=0,{angleDeg:0,angularVelDeg:0,scaleX:1,scaleY:1,settled:!0}):{angleDeg:a,angularVelDeg:n,scaleX:s,scaleY:m,settled:y}}}}function bo(e,t=120){let a=Bn((Number(e)||0)/Math.max(1,t),0,1),n=1-Math.pow(1-a,1.6);return{scale:Number((1-n*.58).toFixed(3)),opacity:Number((.9-n*.74).toFixed(3)),blurPx:Number((2+n*3.5).toFixed(2))}}var yo=["\u55B5\uFF01\uFF1F\u5E72\u561B\u7A81\u7136\u6233\u6211\u5440\uFF5E","\uFF08\u8033\u6735\u6296\u4E86\u6296\uFF09\u5728\u5F85\u547D\u5462\u55B5\u2726","\u8981\u6478\u5934\u8BF7\u53CC\u51FB\uFF0C\u8981\u6362\u5730\u65B9\u5C31\u62CE\u8D77\u6211\u62D6\u8D70\u55B5\uFF5E","\u266A \u5C3E\u5DF4\u501F\u4F60\u634F\u4E00\u79D2\uFF0C\u4E0D\u8BB8\u62FD\u592A\u7528\u529B\uFF01","\u4E3B\u4EBA\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8BB0\u5F97\u591A\u559D\u6C34\u55B5\u{1F4A7}"];function vo({dock:e,mainEl:t,mainImgEl:a,liveRigEl:n,shadowEl:r,rigEl:i,rigTailEl:o,rigLegLEl:l,rigLegREl:f,rigBodyEl:p,toastEl:b,toastTxtEl:c,fxEl:g,sprites:x,getState:u,isAlive:d,getCustomRight:h,setCustomRight:m,getCustomLift:s,setCustomLift:y,getManualPose:w,setManualPose:v,getFlipLeft:S,setFlipLeft:$,setWalkingDir:H,getCurrentAnchor:oe,setLastActivityAt:N,getLastMainFile:Q,setLastMainFile:L,getQuotaInfo:I,render:z,setTempReaction:Y,triggerHeadpat:M,onLandBounce:W,onSound:X,onInteraction:O,onAmbientPoke:K,onPokeEffect:G,onDragMotion:E,isAiActive:Z}){let J=!1,V=!1,ne=0,se=0,ce=54,j=0,T=0,_=0,B=0,R=0,q=0,A=0,k=0,U=0,ee=0,C=0,F=0,te=mo(),ie="",pe=440,be=0,ye=null,xe=null,ve=0,We="";function Te(){let ge=u()?.settings?.skin;return ge&&ge!=="default"?ge:"default"}function re(ge){return!1}function ue(ge){let ze=Te();if(ze!=="default"){let it="skins/"+ze+"/";return x[it+ge]||x[it+"float.webp"]||x[it+"idle.webp"]||x[ge]||x["idle.webp"]||""}return x[ge]||x["idle.webp"]||""}function Le(ge){let ze=Te();!ge&&ze===We||(We=ze,ie="",o.src=ue("rig-tail.webp"),l.src=ue("rig-leg-l.webp"),f.src=ue("rig-leg-r.webp"),p.src=ue("rig-body.webp"))}Le(!0);function Me(ge){let ze=Te();return ze!=="default"?!!x["skins/"+ze+"/"+ge]:!!x[ge]}function je(){return Me("grab-nape-squint.webp")?"grab-nape-squint.webp":"dangle-1.webp"}function He(){return F>=9?{key:"redhot",file:"redhot.webp",toast:"\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",fx:"\u{1F4A2}",isGrab:!1}:F>=5?{key:"dizzy",file:"dizzy.webp",toast:"\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",fx:"\u{1F4AB}",isGrab:!1}:{key:"grab_nape",file:je(),toast:"\u545C\u54C7\u54C7\u522B\u62CE\u4EBA\u5BB6\u540E\u9888\u76AE\u561B >_<",fx:"\u{1F4A6}",isGrab:!0}}function Be(ge){if(be=0,!d()||!J||!V)return;Le(!1);let ze=typeof ge=="number"?ge:performance.now(),it=ee?Math.min(.05,Math.max(.001,(ze-ee)/1e3)):1/60;ee=ze;let ot=te.step(it,{vxPxPerSec:U,holding:!0,timeSec:ze/1e3});C=ot.angleDeg;try{E?.({vx:U,angleDeg:ot.angleDeg})}catch{}U*=.72,Math.abs(U)<4&&(U=0);let dt=He(),$e=Te(),Ie=dt.file;e.style.transform="translate3d("+T.toFixed(1)+"px,"+_.toFixed(1)+"px,0)",t.style.transformOrigin=$n.napeOrigin,t.style.transform="rotate("+ot.angleDeg.toFixed(2)+"deg) scale("+ot.scaleX.toFixed(3)+","+ot.scaleY.toFixed(3)+")";let Ce=Math.max(8,B),Ye=bo(Ce,160);r.style.display="",r.style.transform="translate3d(0,"+Math.min(92,Ce).toFixed(1)+"px,0) rotate("+(-ot.angleDeg).toFixed(2)+"deg) scale("+Ye.scale+")",r.style.opacity=String(Ye.opacity),i.style.display!=="none"&&(i.style.display="none"),a.style.display!==""&&(a.style.display=""),a.style.transform=S()?"scaleX(-1)":"";let ya=$e+":"+dt.key;if(ya!==ie){ie=ya;let ca=ue(Ie);ca&&(L($e+":"+Ie),a.src=ca),z(!0),b.style.display="",b.setAttribute("data-mood",dt.key==="redhot"||dt.key==="dizzy"?"warn":"soft"),c.textContent=dt.toast,dt.fx?(g.style.display="",g.textContent=dt.fx):g.style.display="none"}J&&V&&(be=requestAnimationFrame(Be))}function tt(){!be&&J&&V&&(be=requestAnimationFrame(Be))}let nt=ge=>{if(ge.button===0){ge.preventDefault(),ge.stopPropagation(),ye&&(clearTimeout(ye),ye=null),e.style.transition="",e.style.transform="",J=!0,V=!1,ne=ge.clientX,se=ge.clientY,T=0,_=0,B=0,q=ge.clientX,A=performance.now(),k=0,U=0,ee=0,C=0,te.reset();try{E?.({vx:0,angleDeg:0})}catch{}F=0,ce=h(),j=s(),pe=Math.max(20,(oe()?.clientWidth||520)-84),R=Date.now(),N(R),H(0)}},At=ge=>{if(!J)return;if((ge.buttons&1)===0){rt(ge);return}let ze=ge.clientX-ne,it=ge.clientY-se;if(!V&&Math.hypot(ze,it)>5){V=!0,xe&&(clearTimeout(xe),xe=null),e.classList.add("gp-no-trans"),ie="",t.className="gp-main gp-dragged",t.style.transformOrigin=$n.napeOrigin,n&&(n.style.display="none"),a.style.display!==""&&(a.style.display=""),ee=performance.now();try{X?.("BOING")}catch{}try{O?.("drag")}catch{}}if(!V)return;let ot=Math.max(4,Math.min(pe,ce-ze)),dt=Math.max(-16,Math.min(260,j-it));T=ce-ot,_=-(dt-j),B=dt;let $e=performance.now(),Ie=Math.max(.008,($e-A)/1e3);A=$e;let Ce=ge.clientX-q;q=ge.clientX,Math.abs(Ce)>7&&Math.abs(k)>7&&Ce>0!=k>0?F=Math.min(14,F+2):Math.abs(Ce)<2&&(F=Math.max(0,F-.15)),Math.abs(Ce)>2&&(k=Ce,$(Ce<-3));let Ye=Math.max(-1800,Math.min(1800,Ce/Ie));U=U*.45+Ye*.55,tt()},rt=ge=>{if(!J)return;be&&(cancelAnimationFrame(be),be=0);let ze=V||ge&&typeof ge.clientX=="number"&&Math.hypot(ge.clientX-ne,ge.clientY-se)>=5,it=Math.max(20,(oe()?.clientWidth||520)-84),ot=Math.max(4,Math.min(it,ce-T)),dt=Math.max(-16,Math.min(260,j-_));J=!1,V=!1,ie="",C=0,U=0,B=0,ee=0,te.reset();try{E?.({vx:0,angleDeg:0})}catch{}if(t.style.transform="",t.style.transformOrigin="",t.classList.remove("gp-dragged"),r.style.transform="",r.style.opacity="",r.style.display="",g.style.display="none",g.textContent="",!ze){e.classList.remove("gp-no-trans"),xe&&clearTimeout(xe),xe=setTimeout(()=>{if(xe=null,typeof Z=="function"&&Z())return;let $e=u();if($e?.chatOnline&&$e?.settings?.ambientAiEnabled!==!1&&typeof K=="function"){Y("happy","\u55B5\u545C~\u7A81\u7136\u6233\u4EBA\u5BB6\u5E72\u561B\u5440 >///<",6500,"\u{1F4AD}");try{G?.("poke")}catch{}try{X?.("CHIME")}catch{}try{O?.("poke")}catch{}try{K("poke")}catch{}return}let Ie=I(),Ce=ve%5;if(ve++,Ce===0)Y("drink","\u5428\u5428\u5428\uFF5E\u51B0\u5976\u8336\u5145\u80FD\u55B5\u{1F4A7}",3200,"\u{1F4A7}");else if(Ce===1)Y("stretch","\u4F38\u2014\u2014\u4E2A\u2014\u2014\u5927\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726");else if(Ce===2&&(Ie||$e?.main?.turnTokenReport)){let Ye=$e?.main?.turnTokenReport?$e.main.turnTokenReport+(Ie?" | "+Ie.summaryText:""):"\u{1F50B} "+Ie.summaryText;Y(Ie?.isLow?"tired":"happy",Ye,4e3,"\u{1F4CA}");try{G?.("poke")}catch{}}else if(Ce===3){Y("puffed","\u54FC\uFF01\u522B\u8001\u6233\u4EBA\u5BB6\u8138\u988A\u561B\u8981\u9F13\u5305\u4E86\u55B5(\uFF61\u2022\u02C7\u2038\u02C7\u2022\uFF61)",2800,"\u{1F4A2}");try{G?.("poke")}catch{}}else{let Ye=yo[Math.floor(Math.random()*yo.length)];Y("surprised",Ye,2800,"\u2726");try{G?.("poke")}catch{}}try{X?.("CHIME")}catch{}try{O?.("poke")}catch{}},230);return}m(ot),y(0),T=0,_=0;try{if(F>=8){try{X?.("ANGRY")}catch{}try{O?.("shake_redhot")}catch{}Y("redhot","\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u5FEB\u53CC\u51FB\u6478\u5934\u624D\u6D88\u6C14\u55B5\uFF01\uFF01",6e3,"\u{1F4A2}")}else if(F>=5){try{X?.("ANGRY")}catch{}try{O?.("shake_dizzy")}catch{}Y("dizzy","\u6655\u4E4E\u4E4E\u7684\u2026\u53CC\u51FB\u6478\u5934\u5E2E\u6211\u9192\u9192\u795E\u55B5 >_<",4800,"\u{1F4AB}")}else z(!0)}catch($e){try{console.error("[gemini-pet] rig-physics onUp render failed:",$e)}catch{}let Ie=ue("idle.webp");Ie&&(a.src=Ie),e.classList.remove("gp-no-trans"),e.style.transform="",e.style.transition=""}if(dt!==0){let $e=Math.round(Math.min(440,Math.max(170,140+Math.abs(dt)*1.3)));e.classList.add("gp-no-trans"),e.style.transform="translate3d(0px,"+(-dt).toFixed(1)+"px,0)",e.offsetHeight,e.classList.remove("gp-no-trans"),e.style.transition="transform "+$e+"ms cubic-bezier(0.32, 0, 0.84, 0.48)",e.style.transform="translate3d(0px,0px,0)",ye&&clearTimeout(ye),ye=setTimeout(()=>{ye=null,e.style.transition="",e.style.transform="",W(420)},$e)}else e.classList.remove("gp-no-trans"),e.style.transform="",W(380)};t.addEventListener("mousedown",nt),t.addEventListener("contextmenu",ge=>{ge.preventDefault(),ge.stopPropagation();let ze=w()==="loaf"?"":"loaf";v(ze),y(0),N(Date.now());try{O?.(ze==="loaf"?"loaf":"stand")}catch{}Y(ze==="loaf"?"loaf":"happy",ze==="loaf"?"\u8DB4\u5728\u8F93\u5165\u6846\u8FB9\u4E0A\u6B47\u4F1A\u513F\u55B5\uFF5E":"\u7AD9\u8D77\u6765\u4F38\u5C55\u4E00\u4E0B\u55B5\u2726",1800,"\u2726")}),t.addEventListener("dblclick",ge=>{ge.stopPropagation(),xe&&(clearTimeout(xe),xe=null),!(J||V)&&M()});let Nt=()=>{document.hidden&&J&&rt()};return window.addEventListener("mousemove",At),window.addEventListener("mouseup",rt),window.addEventListener("pointercancel",rt),window.addEventListener("blur",rt),document.addEventListener("visibilitychange",Nt),{getActiveSkin:Te,resolveSprite:ue,syncRigSkin:Le,isDragging:()=>J,isDragMoved:()=>V,getDragTiltDeg:()=>C,getShakeScore:()=>F,setShakeScore:ge=>{F=ge},cleanup(){try{be&&cancelAnimationFrame(be),be=0}catch{}try{xe&&clearTimeout(xe)}catch{}try{ye&&clearTimeout(ye)}catch{}try{window.removeEventListener("mousemove",At)}catch{}try{window.removeEventListener("mouseup",rt)}catch{}try{window.removeEventListener("pointercancel",rt)}catch{}try{window.removeEventListener("blur",rt)}catch{}try{document.removeEventListener("visibilitychange",Nt)}catch{}}}}var xo={default:{dark:{accent:"#8FA2FF",soft:"rgba(143, 162, 255, 0.18)",ring:"rgba(143, 162, 255, 0.45)",fg:"#0f172a"},light:{accent:"#4F46E5",soft:"rgba(79, 70, 229, 0.14)",ring:"rgba(79, 70, 229, 0.42)",fg:"#ffffff"}},sakura:{dark:{accent:"#FF9EBB",soft:"rgba(255, 158, 187, 0.20)",ring:"rgba(255, 158, 187, 0.48)",fg:"#1f1020"},light:{accent:"#C81E68",soft:"rgba(200, 30, 104, 0.14)",ring:"rgba(200, 30, 104, 0.42)",fg:"#ffffff"}},cyber:{dark:{accent:"#5EEAD4",soft:"rgba(94, 234, 212, 0.18)",ring:"rgba(94, 234, 212, 0.45)",fg:"#06201e"},light:{accent:"#0F766E",soft:"rgba(15, 118, 110, 0.14)",ring:"rgba(15, 118, 110, 0.42)",fg:"#ffffff"}},moonlight:{dark:{accent:"#E8C987",soft:"rgba(232, 201, 135, 0.20)",ring:"rgba(232, 201, 135, 0.48)",fg:"#1e1608"},light:{accent:"#B45309",soft:"rgba(180, 83, 9, 0.14)",ring:"rgba(180, 83, 9, 0.42)",fg:"#ffffff"}}};function zn(e,t=!1){let a=xo[e]||xo.default;return t?a.light:a.dark}function In(e,t,a=!1){if(!e)return zn(t,a);let n=zn(t,a);return e.style.setProperty("--pet-accent",n.accent),e.style.setProperty("--pet-accent-soft",n.soft),e.style.setProperty("--pet-accent-ring",n.ring),e.style.setProperty("--pet-accent-fg",n.fg),n}function Oe(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ll(e){try{let t=[e,e?.parentElement,document.body,document.documentElement];for(let a of t){if(!a)continue;let n=getComputedStyle(a).backgroundColor,r=n&&n.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([0-9.]+))?\)/i);if(!r||(r[4]===void 0?1:Number(r[4]))<.2)continue;return .299*Number(r[1])+.587*Number(r[2])+.114*Number(r[3])>145}}catch{}return!1}function bt(e,t,a){return'<button type="button" class="gps-toggle" role="switch" aria-checked="'+(t?"true":"false")+'" aria-label="'+Oe(a)+'" '+e+'="1"></button>'}function Ge(e){return e?'<span class="gps-help" title="'+Oe(e)+'" aria-label="'+Oe(e)+'">?</span>':""}function wo(e){if(!e)return"";let t=[];return typeof e.fivePct=="number"&&t.push("5h "+e.fivePct+"%"),typeof e.weekPct=="number"&&t.push("\u5468 "+e.weekPct+"%"),t.length?t.join(" \xB7 "):e.summaryText||""}var ko="gp_settings_collapsed_v1",Cl=[{id:"bark",label:"Bark",url:"https://api.day.app/<KEY>/"},{id:"ntfy",label:"ntfy",url:"https://ntfy.sh/<TOPIC>"},{id:"feishu",label:"\u98DE\u4E66",url:"https://open.feishu.cn/open-apis/bot/v2/hook/<TOKEN>"},{id:"dingtalk",label:"\u9489\u9489",url:"https://oapi.dingtalk.com/robot/send?access_token=<TOKEN>"},{id:"telegram",label:"Telegram",url:"https://api.telegram.org/bot<BOT_TOKEN>/sendMessage?chat_id=<CHAT_ID>"}];function _l(e){let t=String(e||"").trim().toLowerCase();return t?t.includes("feishu.cn")||t.includes("larksuite.com")?"\u5DF2\u914D\u7F6E \xB7 \u98DE\u4E66":t.includes("dingtalk.com")?"\u5DF2\u914D\u7F6E \xB7 \u9489\u9489":t.includes("api.telegram.org")?"\u5DF2\u914D\u7F6E \xB7 Telegram":t.includes("api.day.app")||t.includes("/push")?"\u5DF2\u914D\u7F6E \xB7 Bark":t.includes("ntfy.")?"\u5DF2\u914D\u7F6E \xB7 ntfy":"\u5DF2\u914D\u7F6E \xB7 \u81EA\u5B9A\u4E49":"\u672A\u914D\u7F6E"}function Pl(){try{let e=globalThis.localStorage?.getItem?.(ko);if(e==="0"||e==="false")return!1}catch{}return!0}function Fl(e){try{globalThis.localStorage?.setItem?.(ko,e?"1":"0")}catch{}}function Mo({getState:e,sendCmd:t,getQuotaThreshold:a,getQuotaInfo:n,reEvaluateQuota:r,getManualPose:i,setManualPose:o,resetPetPosition:l,onPersonaPreview:f=null,render:p}){let b="",c="appearance",g=Pl(),x=!1,u=!1,d="",h=!1,m=!1,s=!1,y=!1,w="",v=null,S=new Map;function $(I,z,Y){let M=Ll(z);return I.setAttribute("data-gps-theme",M?"light":"dark"),In(I,Y,M),M}function H(I,z="global"){w=z;let Y=I.querySelector('[data-gps-saved="1"]');Y&&Y.classList.add("show"),v&&clearTimeout(v),v=setTimeout(()=>{w="";let M=document.getElementById(Jt)?.querySelector('[data-gps-saved="1"]');M&&M.classList.remove("show")},1200)}function oe(I,z,Y){I&&I.addEventListener("click",M=>{if(M.stopPropagation(),I.dataset.armed==="1"){I.dataset.armed="";let X=S.get(I);X&&clearTimeout(X),S.delete(I),I.textContent=z,Y();return}I.dataset.armed="1",I.textContent="\u518D\u70B9\u786E\u8BA4";let W=setTimeout(()=>{I.dataset.armed="",I.textContent=z,S.delete(I)},2600);S.set(I,W)})}function N(I,z){let Y=z?.closest?.('[role="dialog"]')||I.closest?.('[role="dialog"]');if(Y){let M=Y.querySelector('button[aria-label*="Close" i], button[aria-label*="\u5173\u95ED"], button[title*="Close" i], button[title*="\u5173\u95ED"]');if(M&&!I.contains(M)){M.click();return}try{Y.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",code:"Escape",bubbles:!0,cancelable:!0}))}catch{}}}function Q(){let I=lo();if(!I)return!1;let{panel:z,mountParent:Y}=I,M=document.getElementById(Jt);if(M&&!z.contains(M)){try{M.remove()}catch{}M=null}M||(M=document.createElement("div"),M.id=Jt,M.className="space-y-2",M.setAttribute("data-ag-no-i18n",""),M.setAttribute("data-ag-owned","1"),M.setAttribute("data-prism-ignore","1"),Y.appendChild(M),b="");let W=e(),X=W?.settings||{},O=X.skin||"default",K=X.headAccessory||"auto",G=$(M,z,O),E=document.activeElement;if(E&&M.contains(E)&&/^(INPUT|TEXTAREA|SELECT)$/i.test(E.tagName))return!0;let Z=W?.energy||{},J=W?.memory||{},V=Array.isArray(J.facts)?J.facts:[],ne=W?.affinity||{},se=X.chatProvider||{},ce=Array.isArray(W?.tonePresets)&&W.tonePresets.length?W.tonePresets:[{id:"catgirl",label:"\u539F\u7248\u732B\u5A18"},{id:"roast_dev",label:"\u6BD2\u820C\u5F00\u53D1\u642D\u5B50"},{id:"gentle_senpai",label:"\u6E29\u67D4\u5B66\u59D0"},{id:"tsundere",label:"\u50B2\u5A07\u732B\u5A18"},{id:"genki",label:"\u5143\u6C14\u5C11\u5973"},{id:"concise",label:"\u7B80\u6D01\u52A9\u624B"}],j=X.tonePreset||"catgirl",T=X.customPrompt||"",_=X.bubbleActivity||"normal",B=X.soundEnabled!==!1,R=X.crossSessionAlert!==!1,q=X.bgPlanAlert||"approval_and_plan",A=X.alertSound!==!1,k=Number(X.approvalRemindSec??120),U=X.ambientAiEnabled!==!1,ee=!!X.quickChatPill,C=X.ambientCooldown||"normal",F=Number(X.ambientDailyCap??80),te=X.sceneAwareness!==!1,ie=X.subagentDialogue!==!1,pe=X.awayWebhookUrl||"",be=X.webhookOnAutoCompact!==!1,ye=X.webhookOnQuotaAlert!==!1,xe=_l(pe),ve=Cl.map(D=>'<button type="button" class="gps-ghost-btn" data-gps-wh-tpl="'+Oe(D.url)+'" title="\u586B\u5165 '+Oe(D.label)+' \u6A21\u677F">'+Oe(D.label)+"</button>").join(""),We=W?.ambientStats||{},Te=Number(We.todayCalls||0),re=se.protocol==="openai"?"openai":"gemini",ue=a(),Le=X.tokenReport!==!1,Me=X.compactNotify!==!1,je=X.desktopAttach!==!1,He=X.typingSync!==!1,Be=Number(X.pomodoroMin??45),tt=X.pixelProps===!0,nt=!!X.staticFocusMode,At=n(),rt=X.displayMode||"both",Nt=X.praiseMode!==!1,ge=X.quotaAlert!==!1,ze=Number(W?.totalPendingCount||0),it=Array.isArray(W?.availableSkins)&&W.availableSkins.length?W.availableSkins:[{id:"default",name:"\u661F\u5149\u539F\u7248"},{id:"sakura",name:"\u6A31\u82B1\u7C89\u604B"},{id:"cyber",name:"\u8D5B\u535A\u51B0\u84DD"},{id:"moonlight",name:"\u6708\u5149\u94F6\u767D"}],ot=JSON.stringify({tab:c,col:g,pf:x,wf:u,mf:m,rf:s,df:y,whu:pe,whc:be,whq:ye,wht:d,whg:h,dm:rt,pm:Nt,qa:ge,tr:Le,cmp:Me,stf:nt,lt:G,at:je,ts:He,pmo:Be,sk:O,ha:K,skins:it.map(D=>D.id+":"+D.name),pp:tt,qth:ue,qt:wo(At),dr:!!X.desktopRunning,mp:i()||"",wm:Z.workMinutes||0,tp:j,cp:T,ba:_,snd:B,pr:re,bu:se.baseUrl||"",md:se.model||"",ak:!!se.apiKeyConfigured,af:ne.label||"",fc:V.map(D=>D.id+":"+D.text),co:!!W?.chatOnline,cs:R,bp:q,as:A,rs:k,am:U,qc:ee,ac:C,ap:F,atd:Te,sc:te,sd:ie,pc:ze});if(ot===b&&M.childElementCount>0)return!0;b=ot;let dt=it.map(D=>{let fe=zn(D.id,G).accent;return'<button type="button" class="gps-skin-pill '+(O===D.id?"active":"")+'" data-gps-skin="'+Oe(D.id)+'" title="'+Oe(D.description||D.name)+'"><span class="gps-skin-swatch" style="background:'+Oe(fe)+'"></span><span>'+Oe(D.name||D.id)+"</span></button>"}).join(""),$e=ce.map(D=>'<button type="button" class="gps-pill-btn '+(D.id===j?"active":"")+'" data-gps-tone-btn="'+Oe(D.id)+'" title="'+Oe(D.desc||D.label)+'">'+Oe(D.label)+"</button>").join(""),Ie=V.length?V.map(D=>'<span class="gps-fact-chip">'+Oe(D.text||D)+'<button type="button" class="gps-fact-del" data-gps-del-fact="'+Oe(D.id||"")+'" title="\u5FD8\u6389\u8FD9\u6761\u8BB0\u5FC6">\xD7</button></span>').join(""):'<span class="gps-empty-note">\u6682\u65E0\u957F\u671F\u8BB0\u5FC6\uFF0C\u65E5\u5E38\u966A\u4F34\u4E2D\u4F1A\u81EA\u52A8\u8BB0\u5F55\u4E2A\u4EBA\u4E60\u60EF</span>',Ce=rt==="both"?"\u53CC\u5F00":rt==="desktop"?"\u4EC5\u684C\u9762":"\u4EC5\u5185\u7F6E",Ye=X.desktopRunning?"\u684C\u9762\u5728\u7EBF":Ce,ca=it.find(D=>D.id===O)?.name||O,gt=wo(At),aa=(ne.label||"Lv.1")+" \xB7 \u4E13\u6CE8 "+(Z.workMinutes||0)+"m"+(gt?" \xB7 "+gt:""),Dt=T.trim().length,La=Dt?"\u5DF2\u586B "+Dt+" \u5B57":"\u70B9\u51FB\u8865\u5145\u79F0\u547C\u4E0E\u504F\u597D",da=Te+"/"+(F===0?"\u221E":F),Bt=se.model||"gemini-flash-lite-latest",Je=(re==="openai"?"OpenAI":"Gemini")+" \xB7 "+Bt+(se.apiKeyConfigured?" \xB7 \u5DF2\u914DKey":""),Ca="\u5938\u5938 \xB7 Token \xB7 \u81EA\u52A8\u538B\u7F29 \xB7 "+(ge?"\u4F4E\u989D\u5EA6<"+ue+"%":"\u9884\u8B66\u5173"),na=wr.map(D=>'<button type="button" class="gps-btn '+(K===D.id?"active":"")+'" data-gps-head-acc="'+Oe(D.id)+'" title="'+Oe(D.title)+'">'+Oe(D.label)+"</button>").join(""),Gt="";c==="appearance"?Gt='<div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u89D2\u8272\u6362\u88C5\u76AE\u80A4</span>'+Ge("\u5207\u6362\u76AE\u80A4\u5B9E\u65F6\u540C\u6B65\u4E3B\u9898\u70B9\u7F00\u8272\uFF0C\u652F\u6301\u70ED\u63D2\u62D4 skins \u76EE\u5F55")+'</div><div class="gps-skin-row">'+dt+'</div></div><div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u5934\u9876\u5C0F\u914D\u9970</span>'+Ge("\u76AE\u80A4\u81EA\u9002\u5E94\u77E2\u91CF\u5934\u9970\uFF0C\u81EA\u52A8\u6A21\u5F0F\u5728\u6DF1\u591C\u6216\u6253\u76F9\u65F6\u6234\u4E0A\u661F\u6708\u5C0F\u7761\u5E3D")+'</div><div class="gps-tone-wrap">'+na+'</div></div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u663E\u793A\u6A21\u5F0F</span>'+Ge("\u9009\u62E9\u8F93\u5165\u6846\u8FB9\u6CBF\u5185\u7F6E\u3001Windows \u684C\u9762\u60AC\u6D6E\u5BA0\u6216\u53CC\u5F00")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(rt==="in_app"?"active":"")+'" data-gps-mode="in_app">\u4EC5\u5185\u7F6E</button><button type="button" class="gps-btn '+(rt==="desktop"?"active":"")+'" data-gps-mode="desktop">\u4EC5\u684C\u9762</button><button type="button" class="gps-btn '+(rt==="both"?"active":"")+'" data-gps-mode="both">\u53CC\u5F00</button></div></div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u8F93\u5165\u6846\u59FF\u6001</span>'+Ge("\u652F\u6301\u6309\u4F4F\u62D6\u62FD\u3001\u53F3\u952E\u5207\u6362\u8DB4\u7740\u4E0E\u53CC\u51FB\u6478\u5934")+'</div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(i()===""?"active":"")+'" data-gps-pose="stand">\u7AD9\u7ACB</button><button type="button" class="gps-btn '+(i()==="loaf"?"active":"")+'" data-gps-pose="loaf">\u6258\u816E\u8DB4\u7740</button></div><button type="button" class="gps-ghost-btn" data-gps-reset="1" title="\u5C06\u8F93\u5165\u6846\u8FB9\u6CBF\u5C0F\u5BA0\u6062\u590D\u5230\u9ED8\u8BA4\u4F4D\u7F6E">\u5F52\u4F4D</button></div></div><div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u5FEB\u6377\u6302\u4EF6\u4E0E\u8054\u52A8</span>'+Ge("\u63A7\u5236\u684C\u9762\u78C1\u5438\u8D34\u5408\u3001\u6572\u7801\u8282\u594F\u8DDF\u968F\u4E0E\u50CF\u7D20\u5C0F\u6302\u4EF6")+'</div><div class="gps-grid-3"><div class="gps-cap-toggle" title="\u684C\u9762\u5BA0\u81EA\u52A8\u8D34\u5408\u6D3B\u8DC3\u7A97\u53E3\u4E0A\u6CBF"><span>\u684C\u9762\u78C1\u5438</span>'+bt("data-gps-attach-toggle",je,"\u684C\u9762\u78C1\u5438")+'</div><div class="gps-cap-toggle" title="\u968F\u952E\u76D8\u8F93\u5165\u8282\u594F\u8F7B\u5FEB\u5F8B\u52A8"><span>\u6572\u7801\u540C\u6B65</span>'+bt("data-gps-typing-toggle",He,"\u6572\u7801\u540C\u6B65")+'</div><div class="gps-cap-toggle" title="\u5728\u8F93\u5165\u6846\u4E0A\u6CBF\u663E\u793A\u50CF\u7D20\u5C0F\u732B\u3001\u5C0F\u602A\u4E0E\u76C6\u683D"><span>\u50CF\u7D20\u6302\u4EF6</span>'+bt("data-gps-props-toggle",tt,"\u50CF\u7D20\u5C0F\u4F19\u4F34\u6302\u4EF6")+"</div></div></div>":c==="ai"?Gt='<div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u4F34\u968F\u5F0F\u771F AI</span>'+Ge("\u70B9\u51FB\u684C\u5BA0\u3001\u62A5\u9519\u8FDE\u51FB\u6216\u957F\u4EFB\u52A1\u6536\u5DE5\u65F6\u4E3B\u52A8\u81EA\u7136\u642D\u8BDD\uFF0C\u9644\u4E00\u952E\u63A5\u832C\u80F6\u56CA")+"</div>"+bt("data-gps-amb-toggle",U,"\u4F34\u968F\u5F0F\u771F AI")+'</div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u5E38\u9A7B\u968F\u624B\u804A\u80F6\u56CA</span>'+Ge("\u5F00\u542F\u540E\u5728\u684C\u5BA0\u65C1\u5E38\u9A7B\u300C\u968F\u624B\u804A\u300D\u5165\u53E3\uFF1B\u5173\u95ED\u65F6\u60AC\u505C\u684C\u5BA0\u6216\u6309 Alt+G \u547C\u51FA")+"</div>"+bt("data-gps-quickchat-toggle",ee,"\u5E38\u9A7B\u968F\u624B\u804A\u80F6\u56CA")+'</div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u6C14\u6CE1\u6D3B\u8DC3\u5EA6</span>'+Ge("\u63A7\u5236\u65E5\u5E38\u96F6\u6D88\u8017\u672C\u5730\u5192\u6CE1\u95F2\u804A\u9891\u7387")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(_==="quiet"?"active":"")+'" data-gps-activity="quiet">\u5B89\u9759</button><button type="button" class="gps-btn '+(_==="normal"?"active":"")+'" data-gps-activity="normal">\u9002\u4E2D</button><button type="button" class="gps-btn '+(_==="lively"?"active":"")+'" data-gps-activity="lively">\u6D3B\u6CFC</button></div></div><div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u4EBA\u8BBE\u8BED\u6C14\u9884\u8BBE</span>'+Ge("\u5207\u6362\u5BF9\u8BDD\u4E0E\u4F34\u968F\u65C1\u767D\u7684\u53E3\u543B\u98CE\u683C")+'</div><div class="gps-tone-wrap">'+$e+'</div></div><div class="gps-row"><div class="gps-dual"><div class="gps-dual-cell"><div class="gps-label-row"><span class="gps-label">\u4E3B\u52A8\u51B7\u5374</span>'+Ge("\u4E3B\u52A8\u642D\u8BDD\u6700\u5C0F\u89E6\u53D1\u95F4\u9694")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(C==="quiet"?"active":"")+'" data-gps-ambcd="quiet">6m</button><button type="button" class="gps-btn '+(C==="normal"?"active":"")+'" data-gps-ambcd="normal">3m</button><button type="button" class="gps-btn '+(C==="lively"?"active":"")+'" data-gps-ambcd="lively">1.5m</button></div></div><div class="gps-dual-cell"><div class="gps-label-row"><span class="gps-label">\u6BCF\u65E5\u4E0A\u9650</span>'+Ge("\u6BCF\u65E5\u4E3B\u52A8 AI \u8C03\u7528\u4E0A\u9650\uFF0C0 \u4E3A\u4E0D\u9650\u6B21")+'</div><div class="gps-inline"><input type="number" class="gps-num" min="0" max="500" value="'+F+'" data-gps-ambcap-input="1" title="\u6BCF\u65E5\u4E3B\u52A8 AI \u8C03\u7528\u4E0A\u9650 (0=\u4E0D\u9650)" /><span class="gps-unit">\u6B21/\u5929</span></div></div></div></div><div class="gps-row"><details class="gps-fold" data-gps-prompt-fold="1"'+(x?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u81EA\u5B9A\u4E49\u4EBA\u8BBE\u8865\u5145</span>'+Ge("\u8FFD\u52A0\u79F0\u547C\u6216\u504F\u597D\uFF08\u6700\u591A 600 \u5B57\uFF0C\u81EA\u52A8\u53BB AI \u5BA2\u670D\u8154\uFF09")+'</span><span class="gps-fold-meta">'+Oe(La)+'</span></summary><div class="gps-fold-body"><textarea class="gps-textarea" data-gps-prompt="1" placeholder="\u4F8B\u5982\uFF1A\u53EB\u6211\u963F\u54F2\uFF0C\u6211\u662F\u5168\u6808\u5DE5\u7A0B\u5E08\uFF0C\u559C\u6B22\u7B80\u77ED\u5410\u69FD\u98CE\u683C...">'+Oe(T)+'</textarea><div class="gps-inline" style="justify-content:flex-end"><button type="button" class="gps-ghost-btn is-primary" data-gps-save-prompt="1">\u4FDD\u5B58\u4EBA\u8BBE</button></div></div></details></div>':c==="remind"?Gt='<div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u8DE8\u5BF9\u8BDD\u5F85\u786E\u8BA4\u63D0\u9192</span>'+Ge("\u540E\u53F0\u7A97\u53E3\u6216\u6807\u7B7E\u9875\u5361\u5728 Allow/Reject \u65F6\u5728\u684C\u5BA0\u9876\u90E8\u5806\u53E0\u5361\u7247\u63D0\u793A")+"</div>"+bt("data-gps-cross-toggle",R,"\u8DE8\u5BF9\u8BDD\u5F85\u786E\u8BA4\u63D0\u9192")+'</div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u63D0\u9192\u7B56\u7565</span>'+Ge("\u63A7\u5236\u5BA1\u6279\u4E4B\u5916\u662F\u5426\u540C\u65F6\u63D0\u9192\u65B9\u6848\u5F85\u62CD\u677F\u4E0E\u540E\u53F0\u8F6E\u6B21\u5B8C\u7ED3")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(q==="approval_only"?"active":"")+'" data-gps-bgplan="approval_only">\u4EC5\u5BA1\u6279</button><button type="button" class="gps-btn '+(q==="approval_and_plan"?"active":"")+'" data-gps-bgplan="approval_and_plan">\u5BA1\u6279+\u65B9\u6848</button><button type="button" class="gps-btn '+(q==="all"?"active":"")+'" data-gps-bgplan="all">\u5168\u5F00</button></div></div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u4E8C\u6B21\u8F7B\u50AC\u95F4\u9694</span>'+Ge("\u957F\u65F6\u95F4\u672A\u5BA1\u6279\u65F6\u518D\u6B21\u8F7B\u63D0\u793A\u7684\u95F4\u9694")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(k===0?"active":"")+'" data-gps-remind="0">\u4E0D\u91CD\u50AC</button><button type="button" class="gps-btn '+(k===60?"active":"")+'" data-gps-remind="60">60s</button><button type="button" class="gps-btn '+(k===120?"active":"")+'" data-gps-remind="120">120s</button><button type="button" class="gps-btn '+(k===300?"active":"")+'" data-gps-remind="300">300s</button></div></div><div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u58F0\u97F3\u4E0E\u9632\u6253\u6270</span>'+Ge("\u9759\u9ED8\u9632\u6253\u6270\u4E0E\u8F7B\u63D0\u793A\u97F3\u6548\u603B\u63A7")+'</div><div class="gps-grid-2x2"><div class="gps-cap-toggle" title="\u4E00\u952E\u6682\u505C\u968F\u673A\u5C0F\u52A8\u4F5C\u5192\u6CE1\u4E0E\u81EA\u4E3B\u6563\u6B65\u5DE1\u903B\uFF0C\u4EC5\u4FDD\u7559\u771F\u5B9E AI \u4E0E\u5BA1\u6279\u63D0\u9192"><span>\u4E13\u6CE8\u9759\u6001\u6A21\u5F0F</span>'+bt("data-gps-static-toggle",nt,"\u4E13\u6CE8\u9759\u6001\u6A21\u5F0F")+'</div><div class="gps-cap-toggle" title="\u5168\u5C4F\u6E38\u620F\u9ED1\u540D\u5355\u81EA\u52A8\u9690\u8EAB\u4F11\u7720\uFF1B\u9000\u51FA\u6E38\u620F/AFK \u56DE\u5F52\u81EA\u7136\u642D\u8BDD\uFF0C\u4E0D\u4F20 URL \u9690\u79C1"><span>\u5168\u5C4F\u6E38\u620F\u9759\u9ED8</span>'+bt("data-gps-scene-toggle",te,"\u5168\u5C4F\u6E38\u620F\u9759\u9ED8")+'</div><div class="gps-cap-toggle" title="\u6478\u5934\u547C\u565C\u3001\u5F39\u6027\u843D\u70B9\u3001\u56DE\u590D\u5B8C\u6210\u7B49\u96F6\u7D20\u6750\u8F7B\u63D0\u793A\u97F3"><span>Web Audio \u8F7B\u97F3\u6548</span>'+bt("data-gps-sound-toggle",B,"Web Audio \u8F7B\u97F3\u6548")+'</div><div class="gps-cap-toggle" title="\u540E\u53F0\u5BA1\u6279\u5361\u7247\u6D6E\u51FA\u6216\u4E8C\u6B21\u8F7B\u50AC\u65F6\u64AD\u653E\u8F7B\u63D0\u793A\u97F3"><span>\u5F85\u786E\u8BA4\u5361\u7247\u63D0\u9192\u97F3</span>'+bt("data-gps-alertsound-toggle",A,"\u5F85\u786E\u8BA4\u5361\u7247\u63D0\u9192\u97F3")+'</div></div></div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u4E45\u5750\u559D\u6C34\u756A\u8304\u949F</span>'+Ge("\u8FDE\u7EED\u4E13\u6CE8\u8FBE\u8BBE\u5B9A\u65F6\u957F\u540E\u7AEF\u51FA\u5976\u8336\u63D0\u9192\u4F11\u606F")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(Be===0?"active":"")+'" data-gps-pomo="0">\u5173\u95ED</button><button type="button" class="gps-btn '+(Be===30?"active":"")+'" data-gps-pomo="30">30m</button><button type="button" class="gps-btn '+(Be===45?"active":"")+'" data-gps-pomo="45">45m</button><button type="button" class="gps-btn '+(Be===60?"active":"")+'" data-gps-pomo="60">60m</button></div></div><div class="gps-row"><details class="gps-fold" data-gps-webhook-fold="1"'+(u?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u8FDC\u7A0B\u901A\u77E5 Webhook</span>'+Ge("\u652F\u6301 Bark / ntfy / \u98DE\u4E66 / \u9489\u9489 / Telegram / \u901A\u7528 JSON\uFF1B\u81EA\u52A8\u8D70\u7CFB\u7EDF\u4EE3\u7406")+'</span><span class="gps-fold-meta">'+Oe(xe)+'</span></summary><div class="gps-fold-body"><div class="gps-inline"><input class="gps-input" style="flex:1;min-width:160px" data-gps-webhook-url="1" placeholder="https://api.day.app/<KEY>/ \u6216\u673A\u5668\u4EBA Webhook URL" value="'+Oe(pe)+'" /><button type="button" class="gps-ghost-btn is-primary" data-gps-save-webhook="1">\u4FDD\u5B58</button><button type="button" class="gps-ghost-btn" data-gps-test-webhook="1"'+(h?" disabled":"")+">"+(h?"\u53D1\u9001\u4E2D\u2026":"\u6D4B\u8BD5\u63A8\u9001")+'</button></div><div class="gps-inline" style="flex-wrap:wrap;gap:4px">'+ve+'</div><div class="gps-subrow"><span class="gps-label">\u89E6\u53D1\u4E8B\u4EF6</span><div class="gps-toggle-pair"><span class="gps-toggle-item"><span>\u81EA\u52A8\u538B\u7F29</span>'+bt("data-gps-wh-compact-toggle",be,"\u81EA\u52A8\u538B\u7F29\u63A8\u9001")+'</span><span class="gps-toggle-item"><span>\u4F4E\u989D\u5EA6</span>'+bt("data-gps-wh-quota-toggle",ye,"\u4F4E\u989D\u5EA6\u9884\u8B66\u63A8\u9001")+'</span></div></div><div class="gps-empty-note" data-gps-webhook-status="1"'+(d?"":' style="display:none"')+">"+Oe(d)+"</div></div></details></div>":Gt='<div class="gps-row"><details class="gps-fold" data-gps-model-fold="1"'+(m?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u6A21\u578B\u4E0E API Key \u914D\u7F6E</span>'+Ge("\u652F\u6301 Gemini \u5B98\u65B9\u6D41\u5F0F\u63A5\u53E3\uFF08\u81EA\u52A8\u8D70\u7CFB\u7EDF\u4EE3\u7406\uFF09\u6216 OpenAI / \u672C\u5730 Ollama")+'</span><span class="gps-fold-meta">'+Oe(Je)+'</span></summary><div class="gps-fold-body"><div class="gps-inline" style="justify-content:space-between"><span class="gps-label-row"><span class="gps-label">\u63A5\u53E3\u534F\u8BAE</span>'+Ge("\u5B98\u65B9 Gemini \u81EA\u52A8\u8D70\u4EE3\u7406\uFF1BOpenAI \u53EF\u63A5\u672C\u5730 Ollama")+'</span><div class="gps-seg"><button type="button" class="gps-btn '+(re==="gemini"?"active":"")+'" data-gps-proto="gemini">Gemini</button><button type="button" class="gps-btn '+(re==="openai"?"active":"")+'" data-gps-proto="openai">OpenAI / Ollama</button></div></div><div class="gps-inline"><input class="gps-input" style="flex:1;min-width:130px" data-gps-baseurl="1" placeholder="'+(re==="openai"?"Base URL (\u5982 http://127.0.0.1:11434/v1)":"\u5B98\u65B9\u9ED8\u8BA4\u7559\u7A7A")+'" value="'+Oe(se.baseUrl||"")+'" /><input class="gps-input" style="width:140px" data-gps-model="1" placeholder="Model \u540D\u79F0" value="'+Oe(se.model||"gemini-flash-lite-latest")+'" /></div><div class="gps-inline"><input class="gps-input" type="password" style="flex:1;min-width:140px" data-gps-apikey="1" placeholder="'+(se.apiKeyConfigured?"\u5DF2\u914D\u7F6E Key (\u7559\u7A7A\u4FDD\u7559)":"API Key / \u7559\u7A7A\u7528\u73AF\u5883\u53D8\u91CF")+'" value="" /><button type="button" class="gps-ghost-btn is-primary" data-gps-save-provider="1">\u5E94\u7528</button><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-key="1">\u6E05 Key</button></div></div></details></div><div class="gps-row"><details class="gps-fold" data-gps-report-fold="1"'+(s?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u72B6\u6001\u64AD\u62A5\u4E0E\u989D\u5EA6\u9884\u8B66</span>'+Ge("\u7BA1\u7406\u5B50\u4EE3\u7406\u5938\u5938\u53CC\u7C27\u3001Token \u6D88\u8017\u6C47\u62A5\u3001\u81EA\u52A8\u538B\u7F29\u64AD\u62A5\u4E0E\u4F4E\u989D\u5EA6\u9608\u503C")+'</span><span class="gps-fold-meta">'+Oe(Ca)+'</span></summary><div class="gps-fold-body"><div class="gps-subrow"><div class="gps-label-row"><span class="gps-label">\u5B50\u4EE3\u7406\u5938\u5938\u4E0E\u53CC\u7C27</span>'+Ge("\u5B50\u4EE3\u7406\u5B8C\u6210\u4EA4\u63A5\u65F6\u6478\u5934\u5938\u5956\u5E76\u5728\u5C0F\u5206\u8EAB\u5934\u9876\u6F14\u51FA\u77ED\u5BF9\u767D")+'</div><div class="gps-toggle-pair"><span class="gps-toggle-item"><span>\u5938\u5938</span>'+bt("data-gps-praise-toggle",Nt,"\u5B50\u4EE3\u7406\u5938\u5938")+'</span><span class="gps-toggle-item"><span>\u53CC\u7C27</span>'+bt("data-gps-subdlg-toggle",ie,"\u591A\u5206\u8EAB\u53CC\u7C27")+'</span></div></div><div class="gps-subrow"><div class="gps-label-row"><span class="gps-label">\u8FD0\u884C\u6C47\u62A5 Token</span>'+Ge("\u6BCF\u8F6E\u6267\u884C\u7ED3\u675F\u65F6\u5C55\u793A\u65B0\u8F93\u5165/\u8F93\u51FA/\u7F13\u5B58\u547D\u4E2D\u6D88\u8017\u7EDF\u8BA1")+"</div>"+bt("data-gps-tok-toggle",Le,"\u6C47\u62A5 Token")+'</div><div class="gps-subrow"><div class="gps-label-row"><span class="gps-label">\u81EA\u52A8\u538B\u7F29\u684C\u5BA0\u64AD\u62A5</span>'+Ge("\u68C0\u6D4B\u5230\u4E0A\u4E0B\u6587\u81EA\u52A8\u538B\u7F29\u65F6\u5C55\u793A\u8F7B\u91CF\u63D0\u793A\u4E0E\u7626\u8EAB\u52A8\u4F5C")+"</div>"+bt("data-gps-compact-toggle",Me,"\u81EA\u52A8\u538B\u7F29\u684C\u5BA0\u64AD\u62A5")+'</div><div class="gps-subrow"><div class="gps-label-row"><span class="gps-label">\u4F4E\u989D\u5EA6\u9884\u8B66</span>'+Ge("\u6A21\u578B 5h \u6216\u5468\u989D\u5EA6\u4F4E\u4E8E\u8BBE\u5B9A\u6BD4\u4F8B\u65F6\u53D1\u51FA\u63D0\u9192")+'</div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(ge&&ue===5?"active":"")+'" data-gps-qth="5">5%</button><button type="button" class="gps-btn '+(ge&&ue===10?"active":"")+'" data-gps-qth="10">10%</button><button type="button" class="gps-btn '+(ge&&ue===20?"active":"")+'" data-gps-qth="20">20%</button><button type="button" class="gps-btn '+(ge&&ue===30?"active":"")+'" data-gps-qth="30">30%</button></div><input type="number" class="gps-num" min="1" max="50" value="'+ue+'" title="\u81EA\u5B9A\u4E49\u9608\u503C (1-50%)" data-gps-qinput="1" />'+bt("data-gps-quota-toggle",ge,"\u4F4E\u989D\u5EA6\u9884\u8B66")+'</div></div></div></details></div><div class="gps-row"><details class="gps-fold" data-gps-data-fold="1"'+(y?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u8BB0\u5FC6\u4E0E\u4F1A\u8BDD\u6570\u636E</span>'+Ge("\u5168\u90E8\u6570\u636E\u4EC5\u5B58\u4E8E\u672C\u673A\uFF1B\u70B9\u51FB\u6807\u7B7E\u53EF\u5355\u6761\u9057\u5FD8\uFF0C\u6E05\u7A7A\u6309\u94AE\u9700\u4E8C\u6B21\u786E\u8BA4")+'</span><span class="gps-fold-meta">'+V.length+'/30 \u6761\u8BB0\u5FC6</span></summary><div class="gps-fold-body"><div class="gps-inline" style="justify-content:space-between"><span class="gps-empty-note">\u70B9\u51FB\u6807\u7B7E\u53EF\u5355\u6761\u9057\u5FD8\uFF0C\u6E05\u7A7A\u9700\u4E8C\u6B21\u70B9\u51FB</span><div class="gps-inline"><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-mem="1">\u6E05\u7A7A\u8BB0\u5FC6</button><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-conv="1">\u6E05\u7A7A\u4F1A\u8BDD</button></div></div><div class="gps-facts">'+Ie+"</div></div></details></div>";let Wt=g?"\u5C55\u5F00 Gemini \u5A18\u684C\u5BA0\u8BBE\u7F6E":"\u6536\u8D77 Gemini \u5A18\u684C\u5BA0\u8BBE\u7F6E";M.innerHTML='<div class="gps-shell'+(g?" is-collapsed":"")+'"><div class="gps-topbar" data-gps-topbar="1" aria-expanded="'+(g?"false":"true")+'"><div class="gps-top-left"><span class="gps-dot"></span><span class="gps-brand-title">Gemini \u5A18\u684C\u5BA0</span><span class="gps-status-pill is-accent">'+Oe(Ye)+'</span><span class="gps-skin-tag">'+Oe(ca)+'</span><span class="gps-saved '+(w?"show":"")+'" data-gps-saved="1">\u5DF2\u4FDD\u5B58</span></div><div class="gps-top-right"><span class="gps-meta">'+Oe(aa)+'</span><button type="button" class="gps-chevron-btn" data-gps-collapse-toggle="1" title="'+Wt+'" aria-label="'+Wt+'" aria-expanded="'+(g?"false":"true")+'"><svg class="gps-chevron" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span class="gps-top-sep" aria-hidden="true"></span><button type="button" class="gps-close" data-gps-close="1" title="\u5173\u95ED\u8BBE\u7F6E" aria-label="\u5173\u95ED\u8BBE\u7F6E">\xD7</button></div></div><div class="gps-drawer"><div class="gps-drawer-inner"><div class="gps-tabs" role="tablist"><button type="button" role="tab" class="gps-tab '+(c==="appearance"?"active":"")+'" aria-selected="'+(c==="appearance"?"true":"false")+'" data-gps-tab="appearance"><span>\u5916\u89C2</span></button><button type="button" role="tab" class="gps-tab '+(c==="ai"?"active":"")+'" aria-selected="'+(c==="ai"?"true":"false")+'" data-gps-tab="ai"><span>\u4EBA\u8BBE</span><span class="gps-tab-badge">'+Oe(da)+'</span></button><button type="button" role="tab" class="gps-tab '+(c==="remind"?"active":"")+'" aria-selected="'+(c==="remind"?"true":"false")+'" data-gps-tab="remind"><span>\u63D0\u9192</span>'+(ze>0?'<span class="gps-tab-badge">'+ze+"</span>":"")+'</button><button type="button" role="tab" class="gps-tab '+(c==="advanced"?"active":"")+'" aria-selected="'+(c==="advanced"?"true":"false")+'" data-gps-tab="advanced"><span>\u9AD8\u7EA7</span><span class="gps-tab-badge">'+V.length+'/30</span></button></div><div class="gps-body" data-gps-tabpanel="'+Oe(c)+'">'+Gt+"</div></div></div></div>";let va=D=>{g=!!D,Fl(g);let fe=document.getElementById(Jt),ke=fe?.querySelector?.(".gps-shell"),Ze=fe?.querySelector?.("[data-gps-collapse-toggle]"),pt=fe?.querySelector?.("[data-gps-topbar]");if(ke&&ke.classList){ke.classList.toggle("is-collapsed",g);let ct=g?"\u5C55\u5F00 Gemini \u5A18\u684C\u5BA0\u8BBE\u7F6E":"\u6536\u8D77 Gemini \u5A18\u684C\u5BA0\u8BBE\u7F6E";Ze&&(Ze.setAttribute("aria-expanded",g?"false":"true"),Ze.setAttribute("title",ct),Ze.setAttribute("aria-label",ct)),pt&&pt.setAttribute("aria-expanded",g?"false":"true");try{let _t=JSON.parse(b||"{}");_t.col=g,b=JSON.stringify(_t)}catch{}return}Q()},_e=(D,fe,ke=!1)=>{W?.settings&&Object.assign(W.settings,fe),t({type:"settings",patch:fe}),H(M,D),Q(),ke&&p(!0)};M.querySelector("[data-gps-topbar]")?.addEventListener("click",D=>{D.target?.closest?.("[data-gps-close], [data-gps-collapse-toggle]")||(D.stopPropagation(),va(!g))}),M.querySelector("[data-gps-collapse-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),va(!g)}),M.querySelector("[data-gps-close]")?.addEventListener("click",D=>{D.stopPropagation(),N(M,z)}),M.querySelectorAll("[data-gps-tab]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation();let ke=D.getAttribute("data-gps-tab")||"appearance";ke!==c&&(c=ke,Q())})}),M.querySelectorAll("[data-gps-skin]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation();let ke=D.getAttribute("data-gps-skin")||"default";$(M,z,ke),_e("appearance",{skin:ke},!0)})}),M.querySelectorAll("[data-gps-head-acc]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation();let ke=D.getAttribute("data-gps-head-acc")||"auto";_e("appearance",{headAccessory:ke},!0)})}),M.querySelectorAll("[data-gps-mode]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation();let ke=D.getAttribute("data-gps-mode");_e("appearance",{displayMode:ke},!0)})}),M.querySelectorAll("[data-gps-pose]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation();let ke=D.getAttribute("data-gps-pose");o(ke==="loaf"?"loaf":""),H(M,"appearance"),Q(),p(!0)})}),M.querySelector("[data-gps-reset]")?.addEventListener("click",D=>{D.stopPropagation(),l(),H(M,"appearance"),Q(),p(!0)}),M.querySelector("[data-gps-props-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("appearance",{pixelProps:!tt},!0)}),M.querySelector("[data-gps-attach-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("appearance",{desktopAttach:!je})}),M.querySelector("[data-gps-typing-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("appearance",{typingSync:!He},!0)}),M.querySelector("[data-gps-amb-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("ai",{ambientAiEnabled:!U})}),M.querySelector("[data-gps-quickchat-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("ai",{quickChatPill:!ee})}),M.querySelectorAll("[data-gps-activity]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation(),_e("ai",{bubbleActivity:D.getAttribute("data-gps-activity")||"normal"})})}),M.querySelectorAll("[data-gps-tone-btn]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation();let ke=D.getAttribute("data-gps-tone-btn")||"catgirl";_e("ai",{tonePreset:ke}),typeof f=="function"&&f(ke)})}),M.querySelectorAll("[data-gps-ambcd]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation(),_e("ai",{ambientCooldown:D.getAttribute("data-gps-ambcd")||"normal"})})});let _a=M.querySelector("[data-gps-ambcap-input]");_a&&_a.addEventListener("change",D=>{D.stopPropagation();let fe=Math.max(0,Math.min(500,Math.round(Number(_a.value)||0)));_e("ai",{ambientDailyCap:fe})});let Pa=M.querySelector("[data-gps-prompt-fold]");Pa&&Pa.addEventListener("toggle",()=>{x=Pa.open}),M.querySelector("[data-gps-save-prompt]")?.addEventListener("click",D=>{D.stopPropagation();let fe=M.querySelector("[data-gps-prompt]")?.value||"";_e("ai",{customPrompt:fe.trim()})}),M.querySelector("[data-gps-cross-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("remind",{crossSessionAlert:!R})}),M.querySelectorAll("[data-gps-bgplan]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation(),_e("remind",{bgPlanAlert:D.getAttribute("data-gps-bgplan")||"approval_and_plan"})})}),M.querySelectorAll("[data-gps-remind]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation(),_e("remind",{approvalRemindSec:Number(D.getAttribute("data-gps-remind")||120)})})}),M.querySelector("[data-gps-static-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("remind",{staticFocusMode:!nt},!0)}),M.querySelector("[data-gps-scene-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("remind",{sceneAwareness:!te})}),M.querySelector("[data-gps-sound-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("remind",{soundEnabled:!B})}),M.querySelector("[data-gps-alertsound-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("remind",{alertSound:!A})}),M.querySelectorAll("[data-gps-pomo]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation(),_e("remind",{pomodoroMin:Number(D.getAttribute("data-gps-pomo")||45)})})});let xa=M.querySelector("[data-gps-webhook-fold]");xa&&xa.addEventListener("toggle",()=>{u=xa.open}),M.querySelectorAll("[data-gps-wh-tpl]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation(),u=!0;let ke=D.getAttribute("data-gps-wh-tpl")||"",Ze=M.querySelector("[data-gps-webhook-url]");Ze&&(Ze.value=ke,Ze.focus())})}),M.querySelector("[data-gps-save-webhook]")?.addEventListener("click",D=>{D.stopPropagation(),u=!0;let fe=(M.querySelector("[data-gps-webhook-url]")?.value||"").trim();if(fe&&!/^https?:\/\//i.test(fe)){d="URL \u9700\u4EE5 http:// \u6216 https:// \u5F00\u5934";let ke=M.querySelector("[data-gps-webhook-status]");ke&&(ke.style.display="",ke.textContent=d);return}d=fe?"\u5DF2\u4FDD\u5B58 Webhook \u5730\u5740":"\u5DF2\u6E05\u9664 Webhook \u5730\u5740",_e("remind",{awayWebhookUrl:fe})}),M.querySelector("[data-gps-test-webhook]")?.addEventListener("click",D=>{D.stopPropagation(),u=!0;let fe=(M.querySelector("[data-gps-webhook-url]")?.value||"").trim();if(!fe||!/^https?:\/\//i.test(fe)){d="\u8BF7\u5148\u586B\u5199\u6709\u6548\u7684 http(s):// Webhook URL";let pt=M.querySelector("[data-gps-webhook-status]");pt&&(pt.style.display="",pt.textContent=d);return}h=!0,d="\u6B63\u5728\u53D1\u9001\u6D4B\u8BD5\u63A8\u9001...",t({type:"webhookTest",url:fe});let ke=M.querySelector("[data-gps-webhook-status]");ke&&(ke.style.display="",ke.textContent=d);let Ze=M.querySelector("[data-gps-test-webhook]");Ze&&(Ze.disabled=!0,Ze.textContent="\u53D1\u9001\u4E2D\u2026")}),M.querySelector("[data-gps-wh-compact-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),u=!0,_e("remind",{webhookOnAutoCompact:!be})}),M.querySelector("[data-gps-wh-quota-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),u=!0,_e("remind",{webhookOnQuotaAlert:!ye})});let ra=M.querySelector("[data-gps-model-fold]");ra&&ra.addEventListener("toggle",()=>{m=ra.open}),M.querySelectorAll("[data-gps-proto]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation(),m=!0;let ke=D.getAttribute("data-gps-proto")==="openai"?"openai":"gemini";W?.settings?.chatProvider&&(W.settings.chatProvider.protocol=ke),t({type:"settings",patch:{chatProvider:{protocol:ke}}}),H(M,"advanced"),Q()})}),M.querySelector("[data-gps-save-provider]")?.addEventListener("click",D=>{D.stopPropagation(),m=!0;let fe=M.querySelector("[data-gps-baseurl]")?.value||"",ke=M.querySelector("[data-gps-model]")?.value||"",Ze=M.querySelector("[data-gps-apikey]")?.value||"",pt={protocol:re,baseUrl:fe,model:ke};Ze.trim()&&(pt.apiKey=Ze.trim()),t({type:"settings",patch:{chatProvider:pt}});let ct=M.querySelector("[data-gps-apikey]");ct&&(ct.value=""),H(M,"advanced")}),oe(M.querySelector("[data-gps-clear-key]"),"\u6E05 Key",()=>{m=!0,t({type:"settings",patch:{chatProvider:{clearApiKey:!0}}}),H(M,"advanced")});let qt=M.querySelector("[data-gps-report-fold]");qt&&qt.addEventListener("toggle",()=>{s=qt.open}),M.querySelector("[data-gps-praise-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("advanced",{praiseMode:!Nt})}),M.querySelector("[data-gps-subdlg-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("advanced",{subagentDialogue:!ie})}),M.querySelector("[data-gps-tok-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("advanced",{tokenReport:!Le},!0)}),M.querySelector("[data-gps-compact-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("advanced",{compactNotify:!Me})});let wa=D=>{let fe=Math.max(1,Math.min(50,Math.round(Number(D)||5)));_e("advanced",{quotaAlert:!0,quotaThreshold:fe}),r()};M.querySelectorAll("[data-gps-qth]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation(),wa(D.getAttribute("data-gps-qth"))})});let Vt=M.querySelector("[data-gps-qinput]");Vt&&Vt.addEventListener("change",D=>{D.stopPropagation(),wa(Vt.value)}),M.querySelector("[data-gps-quota-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("advanced",{quotaAlert:!ge})});let ia=M.querySelector("[data-gps-data-fold]");return ia&&ia.addEventListener("toggle",()=>{y=ia.open}),M.querySelectorAll("[data-gps-del-fact]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation();let ke=D.getAttribute("data-gps-del-fact");ke&&(t({type:"deleteFact",id:ke}),H(M,"advanced"))})}),oe(M.querySelector("[data-gps-clear-mem]"),"\u6E05\u7A7A\u8BB0\u5FC6",()=>{y=!0,t({type:"clearMemory"}),H(M,"advanced")}),oe(M.querySelector("[data-gps-clear-conv]"),"\u6E05\u7A7A\u4F1A\u8BDD",()=>{y=!0,t({type:"clearConversations"}),H(M,"advanced")}),!0}function L(I){if(!I||I.type!=="webhookTestResult")return!1;h=!1;let z=I.provider?String(I.provider):"webhook";d=I.ok?`\u6D4B\u8BD5\u6210\u529F (${z}${I.status?` \xB7 HTTP ${I.status}`:""})`:`\u6D4B\u8BD5\u5931\u8D25 (${z}): ${I.error||"\u672A\u77E5\u9519\u8BEF"}`;let Y=document.getElementById(Jt);if(Y){let M=Y.querySelector("[data-gps-webhook-status]");M&&(M.style.display="",M.textContent=d);let W=Y.querySelector("[data-gps-test-webhook]");W&&(W.disabled=!1,W.textContent="\u6D4B\u8BD5\u63A8\u9001")}return!0}return{ensureSettingsMounted:Q,handleEvent:L}}var To="gp_chat_pinned_v1",Ol='<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 13V3.5M8 3.5L3.8 7.7M8 3.5L12.2 7.7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',Rl='<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 2.5h4l-.6 4 2.1 2.2v1H4.5v-1l2.1-2.2L6 2.5Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/><path d="M8 9.7v4" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/></svg>',Bl='<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 3.2v9.6M3.2 8h9.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',$l='<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',zl='<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 4.5C3 3.67 3.67 3 4.5 3h7c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5H7.2L4.2 13.4c-.3.24-.75.02-.75-.36V11H4.5C3.67 11 3 10.33 3 9.5v-5Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/><circle cx="6.2" cy="7" r="0.7" fill="currentColor"/><circle cx="8" cy="7" r="0.7" fill="currentColor"/><circle cx="9.8" cy="7" r="0.7" fill="currentColor"/></svg>',So=[{cmd:"/pat",label:"\u6478\u6478\u5934",desc:"\u987A\u6BDB\u5145\u80FD"},{cmd:"/loaf",label:"\u8DB4\u4E0B",desc:"\u6258\u816E\u6B47\u4F1A\u513F"},{cmd:"/sleep",label:"\u6253\u76F9",desc:"\u7F29\u56E2\u5C0F\u7761"},{cmd:"/wake",label:"\u9192\u9192",desc:"\u77AC\u95F4\u6E05\u9192"},{cmd:"/drink",label:"\u559D\u6C34",desc:"\u8865\u6C34\u7EED\u547D"},{cmd:"/stretch",label:"\u4F38\u61D2\u8170",desc:"\u6D3B\u52A8\u80A9\u9888"},{cmd:"/float",label:"\u6F02\u6D6E",desc:"\u53CD\u91CD\u529B\u5DE1\u903B"},{cmd:"/vision",label:"\u770B\u5C4F",desc:"\u7785\u7785\u5F53\u524D\u5C4F\u5E55"}],Ao=[{label:"\u6478\u5934",text:"/pat",kind:"cmd"},{label:"\u8DB4\u4E0B",text:"/loaf",kind:"cmd"},{label:"\u6253\u76F9",text:"/sleep",kind:"cmd"},{label:"\u770B\u5C4F",text:"/vision",kind:"cmd"}];function Qt(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Il(e){let t=String(e||"").trim();if(!t.startsWith("/")||/\s/.test(t))return[];let a=t.toLowerCase();if(a==="/")return So.slice();let n=a.slice(1);return So.filter(r=>r.cmd.toLowerCase().startsWith(a)||r.label.toLowerCase().includes(n)||r.desc.toLowerCase().includes(n))}function Nl(e){let t=String(e?.main?.status||""),a=!!e?.sentinel?.loopGuard?.active,n=Number(e?.meter?.pct||0),r=String(e?.sentinel?.contextSense?.band||""),i=null;return t==="error"||a?i={label:"\u7785\u7785\u62A5\u9519",text:"\u5E2E\u6211\u7785\u7785\u521A\u624D\u7684\u62A5\u9519\u539F\u56E0",kind:"ctx"}:n>=75||r==="HEAVY"||r==="FATIGUED"?i={label:"\u4E0A\u4E0B\u6587\u504F\u91CD",text:"\u5F53\u524D\u4E0A\u4E0B\u6587\u5FEB\u6EE1\u4E86\uFF0C\u5E2E\u6211\u603B\u7ED3\u4E0B\u91CD\u70B9\u5427",kind:"ctx"}:t==="celebrating"||t==="praising"?i={label:"\u5938\u5938\u6211",text:"\u521A\u641E\u5B9A\u4E00\u6CE2\u6D3B\uFF0C\u5FEB\u5938\u5938\u6211",kind:"ctx"}:t==="waiting_approval"&&(i={label:"\u770B\u4E0B\u5F85\u5BA1\u6279",text:"\u73B0\u5728\u5361\u5728\u5F85\u786E\u8BA4\u4E86\uFF0C\u5E2E\u6211\u770B\u770B\u8981\u6CE8\u610F\u5565",kind:"ctx"}),i?[i,...Ao.slice(0,3)]:Ao.slice()}function Eo(e){return e?.chatOnline===!1?"\u804A\u804A\u5929\u6216\u8F93\u5165 / \u89E6\u53D1\u52A8\u4F5C":"Alt+G \u968F\u65F6\u804A \xB7 \u8F93\u5165 / \u9009\u52A8\u4F5C"}function Dl(){try{return globalThis.localStorage?.getItem?.(To)==="1"}catch{return!1}}function ql(e){try{globalThis.localStorage?.setItem?.(To,e?"1":"0")}catch{}}function Lo({getState:e,sendCmd:t,isAlive:a=()=>!0,ignoreOutsideEls:n=[],onOpenChange:r,onBeforeSend:i,onMoodState:o,onSound:l,onRender:f,applyAccent:p=In}={}){let b=!1,c=Dl(),g=!1,x=!1,u="",d="",h="",m=[],s=[],y=0,w="",v=document.createElement("div");v.className="gp-chat-pop",v.style.display="none",v.innerHTML='<div class="gp-chat-head"><span class="gp-chat-title"><span class="gp-chat-dot"></span><span class="gp-chat-name">Gemini \u5A18</span><span class="gp-chat-aff"></span></span><div class="gp-chat-actions"><button type="button" class="gp-chat-icon-btn gp-chat-pin" title="\u9489\u4F4F\u5BF9\u8BDD\u7A97" aria-label="\u9489\u4F4F\u5BF9\u8BDD\u7A97" aria-pressed="false">'+Rl+'</button><button type="button" class="gp-chat-icon-btn gp-chat-clear" title="\u5F00\u542F\u65B0\u5BF9\u8BDD" aria-label="\u5F00\u542F\u65B0\u5BF9\u8BDD" style="display:none">'+Bl+'</button><button type="button" class="gp-chat-icon-btn gp-chat-close" title="\u6536\u8D77 (Esc)" aria-label="\u6536\u8D77">'+$l+'</button></div></div><div class="gp-chat-thread" style="display:none"></div><div class="gp-chat-chips"></div><div class="gp-chat-input-wrap"><div class="gp-slash-menu" style="display:none"></div><form class="gp-chat-form"><input class="gp-chat-input" type="text" placeholder="'+Qt(Eo(e?.()))+'" /><button class="gp-chat-send" type="submit" title="\u53D1\u9001" aria-label="\u53D1\u9001">'+Ol+"</button></form></div>";let S=document.createElement("button");S.type="button",S.className="gp-chat-fab",S.title="\u968F\u624B\u804A (Alt+G)",S.setAttribute("aria-label","\u968F\u624B\u804A (Alt+G)"),S.innerHTML=zl+'<span class="gp-chat-fab-label">\u968F\u624B\u804A</span>';let $=v.querySelector(".gp-chat-name"),H=v.querySelector(".gp-chat-aff"),oe=v.querySelector(".gp-chat-pin"),N=v.querySelector(".gp-chat-clear"),Q=v.querySelector(".gp-chat-close"),L=v.querySelector(".gp-chat-thread"),I=v.querySelector(".gp-chat-chips"),z=v.querySelector(".gp-slash-menu"),Y=v.querySelector(".gp-chat-form"),M=v.querySelector(".gp-chat-input"),W=v.querySelector(".gp-chat-send");function X(){oe&&(oe.classList?.toggle?.("is-pinned",c),oe.setAttribute("aria-pressed",c?"true":"false"),oe.title=c?"\u53D6\u6D88\u9489\u4F4F":"\u9489\u4F4F\u5BF9\u8BDD\u7A97")}X();function O(A){let k=A||e?.()?.settings?.skin||"default";return p(v,k,!1)}function K(){if(!W)return;let A=!!String(M?.value||"").trim()&&!g;W.disabled=g,W.classList?.toggle?.("is-ready",A)}function G(A=e?.()){let k=A?.affinity?.label||"",U=(A?.tonePresets||[]).find(ee=>ee.id===(A?.settings?.tonePreset||"catgirl"));$&&($.textContent=U?.label||"Gemini \u5A18"),H&&(H.textContent=k),M&&(M.placeholder=Eo(A))}function E(){if(!L)return;let A=m.length>0;if(L.style.display=A?"":"none",N&&(N.style.display=A?"":"none"),I&&(I.style.display=A?"none":""),!A){L.innerHTML="";return}L.innerHTML=m.map(k=>k.role==="user"?'<div class="gp-chat-msg is-user">'+Qt(k.text)+"</div>":k.role==="seed"?'<div class="gp-chat-msg is-seed">'+Qt(k.text)+"</div>":'<div class="gp-chat-msg is-model"'+(k.streaming?' data-gp-stream="1"':"")+">"+Qt(k.text)+"</div>").join(""),L.scrollTop=L.scrollHeight||0}function Z(A=e?.(),k=!1){if(!I)return;let U=Nl(A),ee=U.map(F=>F.kind+":"+F.label+":"+F.text).join("|");if(!k&&ee===w&&I.innerHTML)return;w=ee,I.innerHTML=U.map(F=>'<button type="button" class="gp-chat-chip'+(F.kind==="ctx"?" is-ctx":"")+'" data-gp-chip-text="'+Qt(F.text)+'" title="'+Qt(F.text)+'">'+Qt(F.label)+"</button>").join("");let C=I.querySelectorAll(".gp-chat-chip")||[];for(let F of C)F.addEventListener("mousedown",te=>{te?.stopPropagation?.()}),F.addEventListener("click",te=>{te?.stopPropagation?.();let ie=F.getAttribute("data-gp-chip-text")||"";ie&&_(ie)})}function J(){s=[],y=0,z&&(z.style.display="none",z.innerHTML="")}function V(){if(!z)return;if(!s.length){z.style.display="none",z.innerHTML="";return}z.style.display="",z.innerHTML=s.map((k,U)=>'<button type="button" class="gp-slash-item'+(U===y?" is-active":"")+'" data-gp-slash-cmd="'+Qt(k.cmd)+'"><span class="gp-slash-cmd">'+Qt(k.cmd)+'</span><span class="gp-slash-desc">'+Qt(k.label+" \xB7 "+k.desc)+"</span></button>").join("");let A=z.querySelectorAll(".gp-slash-item")||[];for(let k of A)k.addEventListener("mousedown",U=>{U?.preventDefault?.(),U?.stopPropagation?.()}),k.addEventListener("click",U=>{U?.stopPropagation?.();let ee=k.getAttribute("data-gp-slash-cmd")||"";ee&&_(ee)})}function ne(A=e?.()){let k=A?.settings||{},U=k.displayMode==="desktop";S.classList?.toggle?.("is-always",!!k.quickChatPill),S.style.display=!b&&!U?"":"none"}function se(A=e?.()){G(A),Z(A,!1),ne(A),O(A?.settings?.skin||"default")}function ce({seedLine:A=""}={}){b=!0,v.style.display="";let k=e?.();se(k);let U=Mn(String(A||"").trim());if(U){let ee=m[m.length-1];(!ee||ee.text!==U)&&(m.push({role:"seed",text:U}),m.length>10&&(m=m.slice(-10)))}E(),K(),x||(x=!0,t?.({type:"chatHistory",sessionId:u||void 0})),r?.(!0),setTimeout(()=>{try{M?.focus?.()}catch{}},20)}function j(){b&&(b=!1,v.style.display="none",J(),ne(e?.()),r?.(!1))}function T(A){b?j():ce(A)}function _(A){let k=String(A||"").trim();return!k||g?!1:(i?.(),g=!0,h="",m.push({role:"user",text:k}),m.push({role:"model",text:"\u2026",streaming:!0}),m.length>10&&(m=m.slice(-10)),M&&(M.value=""),J(),E(),K(),f?.(!0),t?.({type:"chatSend",sessionId:u||void 0,message:k}),!0)}function B(A){if(!A||typeof A!="object")return!1;if(A.type==="chatHistory"){if(A.sessionId&&(u=A.sessionId),A.reset)return m=[],g=!1,h="",E(),Z(e?.(),!0),K(),!0;if(!g){let k=Array.isArray(A.messages)?A.messages.slice(-6).map(C=>({role:C.role==="user"?"user":"model",text:String(C.text||""),mood:C.mood||""})):[],U=m.filter(C=>C.role==="seed"),ee=k.slice();for(let C of U)ee.some(F=>F.text===C.text)||ee.push(C);m=ee.slice(-8),E(),K()}return!0}if(A.type==="start")return!u&&A.sessionId&&(u=A.sessionId),A.requestId&&(d=A.requestId),!0;if(A.type!=="mood"&&A.type!=="delta"&&A.type!=="done"&&A.type!=="error")return!1;if(A.sessionId&&u&&A.sessionId!==u||A.requestId&&d&&A.requestId!==d)return!0;if(A.type==="mood"&&A.mood)return o?.(A.mood,h||"\u2026",6500),l?.(A.mood==="redhot"||A.mood==="puffed"?"ANGRY":"CHIME"),!0;if(A.type==="delta"&&A.text){h+=A.text;let k=m[m.length-1];k&&k.role==="model"&&(k.text=h);let U=L?.querySelector?.('[data-gp-stream="1"]');return U?(U.textContent=h,L&&(L.scrollTop=L.scrollHeight||0)):E(),!0}if(A.type==="done"){g=!1;let k=String(A.text||h||"").trim(),U=m[m.length-1];return U&&U.role==="model"?(U.text=k||U.text,U.streaming=!1):k&&m.push({role:"model",text:k}),E(),K(),A.mood&&k?o?.(A.mood,k,5600):f?.(!0),l?.("SPARKLE"),!0}if(A.type==="error"){g=!1;let k="\u521A\u521A\u8D70\u795E\u4E86\u4E00\u4E0B\uFF0C\u518D\u8BF4\u4E00\u904D\u597D\u4E0D\u597D\u55B5~",U=m[m.length-1];return U&&U.role==="model"?(U.text=k,U.streaming=!1):m.push({role:"model",text:k}),E(),K(),o?.("","",0),!0}return!1}for(let A of["mousedown","click","dblclick","contextmenu"])v.addEventListener(A,k=>{k?.stopPropagation?.()});S.addEventListener("mousedown",A=>{A?.stopPropagation?.()}),S.addEventListener("click",A=>{A?.stopPropagation?.(),T()}),oe?.addEventListener("click",A=>{A?.stopPropagation?.(),c=!c,ql(c),X()}),N?.addEventListener("click",A=>{A?.stopPropagation?.(),t?.({type:"chatReset",sessionId:u||void 0})}),Q?.addEventListener("click",A=>{A?.stopPropagation?.(),j()}),M?.addEventListener("input",()=>{K(),s=Il(M.value),y=0,V()}),v.addEventListener("keydown",A=>{if(A){if(s.length&&!A.isComposing){if(A.key==="ArrowDown"){A.preventDefault?.(),A.stopPropagation?.(),y=(y+1)%s.length,V();return}if(A.key==="ArrowUp"){A.preventDefault?.(),A.stopPropagation?.(),y=(y-1+s.length)%s.length,V();return}if(A.key==="Tab"||A.key==="Enter"){A.preventDefault?.(),A.stopPropagation?.();let k=s[y];k&&_(k.cmd);return}if(A.key==="Escape"){A.preventDefault?.(),A.stopPropagation?.(),J();return}}A.key==="Escape"&&!A.isComposing&&b&&(A.preventDefault?.(),A.stopPropagation?.(),j())}}),Y?.addEventListener("submit",A=>{A?.preventDefault?.(),A?.stopPropagation?.(),_(M?.value||"")});let R=A=>{if(!(!a()||!A)&&A.altKey&&!A.ctrlKey&&!A.metaKey&&!A.shiftKey){let k=String(A.key||"").toLowerCase();(A.code==="KeyG"||k==="g")&&(A.preventDefault?.(),T())}},q=A=>{if(!a()||!b||c||!A)return;let k=A.target;if(!(k&&(v.contains?.(k)||S.contains?.(k)))){for(let U of n)if(U&&k&&U.contains?.(k))return;j()}};return globalThis.window?.addEventListener?.("keydown",R),globalThis.document?.addEventListener?.("mousedown",q),Z(e?.(),!0),ne(e?.()),{el:v,fabEl:S,isOpen:()=>b,isPinned:()=>c,isWaiting:()=>g,getSessionId:()=>u,getMessages:()=>m.slice(),open:ce,close:j,toggle:T,sendMessage:_,syncAccent:O,syncContext:se,handleEvent:B,destroy(){try{globalThis.window?.removeEventListener?.("keydown",R)}catch{}try{globalThis.document?.removeEventListener?.("mousedown",q)}catch{}}}}var $t=Object.freeze({DETACHED:"DETACHED",MOUNTING:"MOUNTING",MOUNTED:"MOUNTED",DEGRADED:"DEGRADED",RECOVERING:"RECOVERING"});function Co({findAnchor:e,isConnected:t,mountToAnchor:a,debounceMs:n=120,baseBackoffMs:r=300,maxBackoffMs:i=8e3,degradeThreshold:o=5,nowMs:l=()=>Date.now(),onStateChange:f=()=>{}}={}){let p=$t.DETACHED,b=0,c=0,g=0,x="init",u=!1,d=!1,h=null,m=null;function s(N,Q){if(Q&&(x=String(Q)),p!==N){p=N;try{f(w())}catch{}}}function y(){h&&(clearTimeout(h),h=null),m&&(clearTimeout(m),m=null)}function w(){return{state:p,failCount:b,remountCount:c,nextRetryAt:g,lastReason:x}}function v(N){d||m||(m=setTimeout(()=>{m=null,d||S("backoff_retry")},Math.max(20,N)))}function S(N="probe"){if(d)return!1;let Q=l();if(p===$t.MOUNTED){if(typeof t=="function"?!!t():!0)return!0;s($t.RECOVERING,N||"detached_from_dom")}else if(p===$t.DEGRADED){if(N!=="dom_mutation"&&N!=="manual")return!1;s($t.RECOVERING,N)}else if(p===$t.DETACHED){if(g>Q&&N==="probe")return!1;s($t.MOUNTING,N)}let L=typeof e=="function"?e():null;if(L&&typeof a=="function"&&a(L))return u&&p===$t.RECOVERING&&(c+=1),u=!0,b=0,g=0,m&&(clearTimeout(m),m=null),s($t.MOUNTED,N||"mounted"),!0;if(b+=1,b>=o)return g=0,m&&(clearTimeout(m),m=null),s($t.DEGRADED,N||"anchor_missing_degraded"),!1;let I=Math.min(i,r*Math.pow(2,Math.max(0,b-1)));return g=Q+I,s($t.DETACHED,N||"anchor_missing"),v(I),!1}function $(N="dom_mutation"){d||h||(h=setTimeout(()=>{h=null,d||S(N)},Math.max(10,n)))}function H(){d||(y(),b=0,g=0,u=!1,s($t.DETACHED,"reset"))}function oe(){d=!0,y()}return{probe:S,scheduleProbe:$,reset:H,destroy:oe,getSnapshot:w}}function _o({autoHideMs:e=7e3,storageKey:t="gp_seen_celebrate_turn_id",storage:a=null,nowFn:n=()=>Date.now(),onChange:r=null}={}){let i=new Set;try{let v=a?.getItem?.(t);v&&i.add(String(v))}catch{}let o="",l="",f=e,p=0,b=!1,c=!1,g=!1,x=null;function u(){x&&(clearTimeout(x),x=null)}function d(v){if(v){i.add(v);try{a?.setItem?.(t,v)}catch{}}}function h(v){u();let S=Math.max(0,Number(v)||0);if(S===0){g=!0,p=0,typeof r=="function"&&r();return}p=n()+S,x=setTimeout(()=>{if(x=null,b){f=0;return}g=!0,f=0,p=0,typeof r=="function"&&r()},S)}function m(v={},S={}){let $=n(),H=v?.status||"",oe=String(v?.turnId||"").trim(),N=String(v?.reactionText||"").trim();if(H!=="celebrating"||!oe||!N)return o&&H!=="celebrating"&&(u(),o="",l="",c=!1,g=!1,f=e,p=0),{visible:!1,text:"",turnId:""};if(o===oe&&!c&&!g&&!b&&p>0&&$>=p&&(g=!0,f=0,p=0,u()),oe!==o){if(i.has(oe))return{visible:!1,text:"",turnId:oe,deduped:!0};d(oe),o=oe,l=N,c=!1,g=!1,f=e,typeof S.hovered=="boolean"&&(b=S.hovered),b?(u(),p=0):h(e)}else N!==l&&!c&&!g&&(l=N);let Q=!!(o&&l&&!c&&!g);return{visible:Q,text:Q?l:"",turnId:o,dismissed:c,expired:g}}function s(v){let S=!!v;if(S===b||(b=S,!o||c||g))return;let $=n();b?(p>0&&(f=Math.max(250,p-$)),u(),p=0):h(Math.max(250,f))}function y(){return o?(c=!0,g=!0,f=0,p=0,u(),d(o),typeof r=="function"&&r(),!0):!1}function w(){u()}return{sync:m,setHover:s,dismiss:y,dispose:w,isActive:()=>!!(o&&l&&!c&&!g),getState:()=>({activeTurnId:o,activeText:l,hovered:b,dismissed:c,expired:g,remainingMs:f})}}var an=450,Nn=2600;function Po(){return{firstSeenAt:new Map,armedUntil:new Map}}function Fo(e,t=Date.now(),a){if(!a||!a.firstSeenAt)return;let n=new Set;for(let r of e||[])!r||!r.id||(n.add(r.id),a.firstSeenAt.has(r.id)||a.firstSeenAt.set(r.id,t));for(let r of Array.from(a.firstSeenAt.keys()))n.has(r)||(a.firstSeenAt.delete(r),a.armedUntil?.delete(r))}function Oo({confId:e,decision:t,riskLevel:a="low",nowMs:n=Date.now(),state:r}={}){if(String(t||"").toLowerCase()==="reject")return{allowed:!0,reason:"ok"};if(!e||!r)return{allowed:!0,reason:"ok"};let o=r.firstSeenAt?.get(e);if(typeof o=="number"){let l=n-o;if(l>=0&&l<an)return{allowed:!1,reason:"cooling",remainingMs:an-l}}if(a==="high"){let l=r.armedUntil?.get(e)||0;return n>l?(r.armedUntil?.set(e,n+Nn),{allowed:!1,reason:"needs_arm",remainingMs:Nn}):(r.armedUntil?.delete(e),{allowed:!0,reason:"ok",ackHighRisk:!0})}return{allowed:!0,reason:"ok"}}function jl(e){return e==="plan_review"?'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="2.5" width="10" height="11" rx="1.5"/><path d="M5.5 6h5M5.5 8.8h5M5.5 11.4h3"/></svg>':e==="turn_done"?'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg>':'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5L14 13H2L8 2.5z"/><path d="M8 6.5v3M8 11.3h.01"/></svg>'}function Ro({surface:e="desktop",items:t=[],maxVisible:a=4,guardState:n=null,nowMs:r=Date.now()}={}){let i=Array.isArray(t)?t:[];if(!i.length)return"";let o=i.slice(0,Math.max(1,a)),l=Math.max(0,i.length-o.length),f=e==="desktop",p=o.map(c=>{let g=c.kind==="plan_review"?"plan":c.kind==="turn_done"?"done":"",x=jl(c.kind),u=c.kind==="plan_review"?`${x}\u7B49\u62CD\u677F`:c.kind==="turn_done"?`${x}\u5DF2\u5B8C\u6210`:`${x}\u5F85\u5BA1\u6279`,d=Fe(c.id),h=c.riskLevel||"low",m=h==="high",s=n?.firstSeenAt?.get(c.id),y=typeof s=="number"&&r-s>=0&&r-s<an,w=m&&(n?.armedUntil?.get(c.id)||0)>=r,v=(y?" is-cooling":"")+(w?" is-armed":""),S=w?"\u518D\u70B9\u786E\u8BA4":"\u5141\u8BB8",$=w?"\u518D\u70B9\u786E\u8BA4":"\u62CD\u677F\u901A\u8FC7",H="";if(f){c.kind==="approval"&&c.canQuickAction?H='<div class="conf-actions"><button class="conf-act allow'+v+'" data-conf-act="allow" data-conf-id="'+d+'">'+S+'</button><button class="conf-act reject" data-conf-act="reject" data-conf-id="'+d+'">\u62D2\u7EDD</button><button class="conf-act" data-conf-focus="1" data-conf-id="'+d+'">\u53BB\u67E5\u770B</button></div>':c.kind==="approval"?H='<div class="conf-actions"><button class="conf-act allow" data-conf-focus="1" data-conf-id="'+d+'">\u53BB\u5BA1\u6279</button></div>':c.kind==="plan_review"&&(H='<div class="conf-actions">'+(c.canQuickAction?'<button class="conf-act allow'+v+'" data-conf-act="allow" data-conf-id="'+d+'">'+$+'</button><button class="conf-act" data-conf-focus="1" data-conf-id="'+d+'">\u53BB\u67E5\u770B</button>':'<button class="conf-act allow" data-conf-focus="1" data-conf-id="'+d+'">\u53BB\u62CD\u677F</button>')+'<button class="conf-act" data-conf-dis="'+d+'">\u5FFD\u7565</button></div>');let N=m?'<span class="conf-kind risk">\u9AD8\u5371</span>':"";return'<div class="conf-card'+(m?" conf-risk-high":"")+'" data-conf-id="'+d+'" data-risk="'+Fe(h)+'" data-conf-wt="'+Fe(c.windowTitle||"")+'" data-conf-pn="'+Fe(c.projectName||"")+'"><div class="conf-head"><span class="conf-proj"><span class="conf-dot" style="background:'+Fe(c.projectColor||"#a1a1aa")+'"></span>'+Fe((c.projectName||"Antigravity")+" \xB7 "+(c.sessionTitle||""))+'</span><span class="conf-right">'+N+'<span class="conf-kind '+g+'">'+u+'</span><span class="conf-time">'+(c.elapsedSec||0)+'s</span><button class="conf-dismiss" title="\u5FFD\u7565" data-conf-dis="'+d+'">\xD7</button></span></div><div class="conf-sum">'+Fe(c.summary||"")+"</div>"+H+"</div>"}c.kind==="approval"&&c.canQuickAction?H='<div class="gp-card-acts"><button type="button" class="gp-card-act allow'+v+'" data-gpc-act="allow" data-gpc-id="'+d+'">'+S+'</button><button type="button" class="gp-card-act reject" data-gpc-act="reject" data-gpc-id="'+d+'">\u62D2\u7EDD</button><button type="button" class="gp-card-act" data-gpc-focus="'+d+'">\u53BB\u67E5\u770B</button></div>':c.kind==="approval"?H='<div class="gp-card-acts"><button type="button" class="gp-card-act" data-gpc-focus="'+d+'">\u53BB\u5BA1\u6279</button></div>':c.kind==="plan_review"&&(H=c.canQuickAction?'<div class="gp-card-acts"><button type="button" class="gp-card-act allow'+v+'" data-gpc-act="allow" data-gpc-id="'+d+'">'+$+'</button><button type="button" class="gp-card-act" data-gpc-focus="'+d+'">\u53BB\u67E5\u770B</button><button type="button" class="gp-card-act" data-gpc-del="'+d+'">\u5FFD\u7565</button></div>':'<div class="gp-card-acts"><button type="button" class="gp-card-act" data-gpc-focus="'+d+'">\u53BB\u62CD\u677F</button><button type="button" class="gp-card-act" data-gpc-del="'+d+'">\u5FFD\u7565</button></div>');let oe=m?'<span class="gp-card-kind risk">\u9AD8\u5371</span>':"";return'<div class="gp-card'+(m?" gp-risk-high":"")+'" data-gpc-card="'+d+'" data-risk="'+Fe(h)+'"><div class="gp-card-head"><span class="gp-card-proj"><span class="gp-card-dot" style="background:'+Fe(c.projectColor||"#a1a1aa")+'"></span>'+Fe((c.projectName||"Antigravity")+" \xB7 "+(c.sessionTitle||""))+'</span><span class="gp-card-meta">'+oe+'<span class="gp-card-kind '+g+'">'+u+"</span><span>"+(c.elapsedSec||0)+'s</span><button type="button" class="gp-card-del" data-gpc-del="'+d+'" title="\u5FFD\u7565">\xD7</button></span></div><div class="gp-card-sum">'+Fe(c.summary||"")+"</div>"+H+"</div>"}).join("");if(f){let c=l>0?'<div class="conf-overflow"><span>+'+l+' \u6761\u5F85\u786E\u8BA4</span><button class="conf-dismiss" id="btnDismissAllConf" title="\u5FFD\u7565\u5168\u90E8">\u5FFD\u7565\u5168\u90E8</button></div>':"";return'<div class="approval-stack" id="approvalStack">'+p+c+"</div>"}let b=l>0?'<div class="gp-stack-more"><span>+'+l+' \u6761\u5F85\u786E\u8BA4</span><button type="button" class="gp-card-del" data-gpc-clear="1" title="\u5FFD\u7565\u5168\u90E8">\u5FFD\u7565\u5168\u90E8</button></div>':"";return p+b}function Ta(e,t){let a=[0];for(let o=1;o<e.length;o++)a.push(a.at(-1)+Math.hypot(e[o][0]-e[o-1][0],e[o][1]-e[o-1][1]));let n=Math.max(0,Math.min(1,t))*a.at(-1),r=1;for(;r<e.length-1&&a[r]<n;)r++;let i=(n-a[r-1])/Math.max(1e-9,a[r]-a[r-1]);return e[r-1].map((o,l)=>o+(e[r][l]-o)*i)}var Hr=e=>e.slice(1).reduce((t,a,n)=>t+Math.hypot(a[0]-e[n][0],a[1]-e[n][1]),0);function Hl(e,t){let a=0,n=Hr(e),r=[];for(let o=1;o<e.length;o++){let l=e[o-1],f=e[o],p=f[0]-l[0],b=f[1]-l[1],c=Math.hypot(p,b);for(let g=1;g<t.length;g++){let x=t[g-1],u=t[g],d=u[0]-x[0],h=u[1]-x[1],m=p*h-b*d;if(Math.abs(m)<1e-9)continue;let s=((x[0]-l[0])*h-(x[1]-l[1])*d)/m,y=((x[0]-l[0])*b-(x[1]-l[1])*p)/m;s>=-1e-8&&s<=1+1e-8&&y>=-1e-8&&y<=1+1e-8&&r.push((a+s*c)/n)}a+=c}let i=r.filter((o,l)=>r.findIndex(f=>Math.abs(o-f)<1e-7)===l);if(i.length!==1)throw new RangeError("Each tier must cross every column exactly once");return i[0]}function Jo(e){let t=!!(e.seams?.length||e.tiers?.length),a=e.seams?.length||(e.columns??8),n=e.seams?.length?e.seams:Array.from({length:a},(b,c)=>[Ta(e.waist,c/(a-1)),Ta(e.hem,c/(a-1))]);if(t&&n.some(b=>Hr(b)<1))throw new RangeError("Columns must have nonzero source length");let r=n.map(b=>[0,...e.tiers?.length?e.tiers.map(c=>Hl(b,c)):[.5],1]);for(let b of r)if(b.some((c,g)=>g>0&&c-b[g-1]<.001))throw new RangeError("Tier intersections must be ordered from waist to hem, with nonzero links");let i=r[0].length-1,o=t?Math.max(2,Math.ceil(((e.rows??5)-1)/i)):0,l=t?i*o+1:e.rows??5,f=new Float64Array(l*a*2),p=[];for(let b=0;b<a;b++){p[b]=[];for(let c=0;c<l;c++){let g=t?Math.min(i-1,Math.floor(c/o)):0,x=t?(c-g*o)/o:c/(l-1),u=t?r[b][g]+(r[b][g+1]-r[b][g])*x:x;p[b].push(u),f.set(Ta(n[b],u),(c*a+b)*2)}}if(t)for(let b=0;b<l-1;b++)for(let c=0;c<a-1;c++){let g=(b*a+c)*2,x=g+2,u=g+a*2,d=u+2,h=(m,s,y)=>(f[s]-f[m])*(f[y+1]-f[m+1])-(f[s+1]-f[m+1])*(f[y]-f[m]);if(h(g,x,d)<=1e-6||h(g,d,u)<=1e-6)throw new RangeError("Columns must be ordered left to right without crossing")}return{custom:t,cols:a,rows:l,rest:f,seams:n,joints:r,fractions:p,lengths:n.map(Hr),top:n.map(b=>b[0])}}var qe=(e,t,a)=>{(typeof e!="number"||!Number.isFinite(e))&&a.push(`${t}: expected a finite number`)},yt=(e,t,a)=>{qe(e,t,a),typeof e=="number"&&e<=0&&a.push(`${t}: must be positive`)},pa=(e,t,a)=>{qe(e,t,a),typeof e=="number"&&e<0&&a.push(`${t}: must be nonnegative`)},Yl=(e,t,a)=>{pa(e,t,a),typeof e=="number"&&(!Number.isInteger(e)||e>8)&&a.push(`${t}: expected an integer from 0 to 8`)},zt=(e,t,a)=>{yt(e,t,a),typeof e=="number"&&!Number.isInteger(e)&&a.push(`${t}: expected an integer`)},nn=(e,t,a)=>{qe(e,t,a),typeof e=="number"&&!Number.isInteger(e)&&a.push(`${t}: expected an integer`)},Dn=(e,t,a)=>{(typeof e!="string"||!e.trim())&&a.push(`${t}: expected a non-empty string`)},Ct=(e,t=0,a=1/0)=>(n,r,i)=>{if(!Array.isArray(n)){i.push(`${r}: expected an array`);return}(n.length<t||n.length>a)&&i.push(`${r}: expected ${t}..${a} items`),n.forEach((o,l)=>e(o,`${r}[${l}]`,i))},Ke=Ct(qe,2,2),St=(e,t,a)=>{Ke(e,t,a),Array.isArray(e)&&e.length===2&&e[0]>=e[1]&&a.push(`${t}: start must be less than end`)},Ue=(e,t=[])=>(a,n,r)=>{if(!a||typeof a!="object"||Array.isArray(a)){r.push(`${n}: expected an object`);return}let i=a;for(let[o,l]of Object.entries(e))i[o]===void 0&&t.includes(o)||l(i[o],`${n}.${o}`,r)},pn={cx:qe,cy:qe,rx:yt,ry:yt},ea=Ue(pn),qa=Ct(Ke,3),oa=Ct(Ke,2),ja=(e,t,a)=>{qe(e,t,a),typeof e=="number"&&(e<0||e>1)&&a.push(`${t}: must be between 0 and 1`)},Ul=e=>Ue({version:(t,a,n)=>{t!==1&&n.push(`${a}: only version 1 is supported`)},image:Ue({width:zt,height:zt}),head:Ue({...pn,shiftX:qe,shiftY:qe,pivotX:qe,pivotY:qe,maxRoll:qe,weightBand:St,turnBand:St,weightOutline:qa,weightFeather:yt},["weightOutline","weightFeather"]),body:Ue({pivotX:qe,pivotY:qe,maxRoll:qe,breathBand:St,rollBand:St,chest:ea,shoulders:Ct(ea),hip:Ue({shift:qe,band:St})},["hip"]),face:Ue({nose:ea,mouth:ea,eyeA:ea,eyeB:ea,earL:ea,earR:ea,brow:Ue({...pn,band:St}),jaw:Ue({...pn,band:St})}),buns:Ue({bunL:ea,bunR:ea},["bunL","bunR"]),eyes:Ct(Ue({opening:qa,roi:qa,x0:qe,x1:qe,top:Ct(qe,24,24),bot:Ct(qe,24,24)},e?["x0","x1","top","bot"]:[]),2,2),mouth:Ue({cx:qe,cy:qe,angle:qe,halfLen:yt,bow:qe,area:Ue({...pn,angle:qe})}),cheeks:Ct(Ke,2,2),strands:Ct(Ue({name:Dn,nodes:oa,sigma:yt,k:yt,max:yt})),accessories:Ct(Ue({name:Dn,pivot:Ke,tip:Ke,split:ja,box:Ct(nn,4,4),color:Ue({redness:ja,minRed:qe})})),hand:Ue({outline:qa,jaw:oa,jawRange:St,background:qa,elbow:Ke,wrist:Ke,knuckle:Ke,contact:Ke,forearmShare:ja,armBand:St,wristBand:St,handBand:St,fingerXBand:St,fingerYBand:St,pinBand:St}),cloth:Ct(Ue({name:Dn,outline:qa,waist:oa,hem:oa,columns:zt,rows:zt,stiffness:yt,damping:yt,max:yt,tierGain:yt,highModeDamping:yt,responseGain:yt,swing:yt,follow:ja,cohesion:Yl,wind:pa,behind:(t,a,n)=>{typeof t!="boolean"&&n.push(`${a}: expected a boolean`)},parent:Dn,scale:yt,seams:Ct(oa,0,64),tiers:Ct(oa,0,8)},["tierGain","highModeDamping","seams","tiers","responseGain","columns","rows","stiffness","damping","max","swing","follow","cohesion","wind","behind","parent","scale"])),legs:Ue({spine:ja,bob:pa,twist:pa,pelvis:Ke,shift:pa,tilt:pa,bend:pa,band:St,split:oa,left:Ue({hip:Ke,knee:Ke,ankle:Ke}),right:Ue({hip:Ke,knee:Ke,ankle:Ke})},["spine","bob","twist"]),arms:Ue({swing:pa,bend:pa,inward:ja,left:Ue({shoulder:Ke,elbow:Ke,wrist:Ke,split:oa}),right:Ue({shoulder:Ke,elbow:Ke,wrist:Ke,split:oa})},["swing","bend","inward"]),mesh:Ue({baseCell:zt,fine:Ue({x0:nn,x1:nn,y0:nn,y1:nn,cell:zt}),handCell:zt,tasselCell:zt,eyeBallCell:zt,eyeCell:zt,spriteCell:zt,clothCell:zt},["clothCell"]),view:Ue({padTop:qe,padSide:qe,gazeCenter:Ke,irisTravel:yt},["gazeCenter","irisTravel"])},["buns","strands","accessories","hand","cloth","legs","arms"]);function Qo(e,t={}){let a=[];if(Ul(t.draft??!1)(e,"rig",a),a.length)return a;let n=e;n.eyes.forEach((i,o)=>{let l=["x0","x1","top","bot"];if(!(t.draft&&l.every(f=>i[f]===void 0))){if(l.some(f=>i[f]===void 0)){a.push(`rig.eyes[${o}]: supply all x0/x1/top/bot fields or omit all in a draft`);return}i.x0>=i.x1&&a.push(`rig.eyes[${o}].x1: must exceed x0`),i.top.some((f,p)=>f>i.bot[p])&&a.push(`rig.eyes[${o}].top: must not exceed bottom curve`)}}),(n.mesh.fine.x0>=n.mesh.fine.x1||n.mesh.fine.y0>=n.mesh.fine.y1)&&a.push("rig.mesh.fine: rectangle must have positive area"),(n.view.padTop<=-1||n.view.padTop>=1||n.view.padSide<=-.5)&&a.push("rig.view: margins must leave a positive viewport");for(let[i,o]of(n.strands??[]).entries())o.nodes.some((l,f)=>f>0&&l[0]===o.nodes[f-1][0]&&l[1]===o.nodes[f-1][1])&&a.push(`rig.strands[${i}].nodes: consecutive nodes must differ`);for(let[i,o]of(n.accessories??[]).entries())(o.box[0]<0||o.box[1]<0||o.box[2]>n.image.width||o.box[3]>n.image.height)&&a.push(`rig.accessories[${i}].box: rectangle must stay inside the image`),(o.split<=0||o.split>=1)&&a.push(`rig.accessories[${i}].split: must be strictly between 0 and 1`),o.pivot.every((l,f)=>l===o.tip[f])&&a.push(`rig.accessories[${i}].tip: must differ from pivot`),(o.box[0]>=o.box[2]||o.box[1]>=o.box[3])&&a.push(`rig.accessories[${i}].box: rectangle must have positive area`);let r=new Set;if(n.legs){(n.legs.twist??0)>15&&a.push("rig.legs.twist: must be between 0 and 15 degrees");let i=n.legs;for(let o of["left","right"]){let l=i[o];i.band[0]<l.hip[1]&&l.hip[1]<l.knee[1]&&l.knee[1]<l.ankle[1]||a.push(`rig.legs.${o}: require band start < hip y < knee y < ankle y`)}i.split.some((o,l)=>l>0&&o[1]<=i.split[l-1][1])&&a.push("rig.legs.split: y coordinates must increase")}if(n.arms){(n.arms.swing??4)>10&&a.push("rig.arms.swing: must be between 0 and 10 degrees"),(n.arms.bend??6)>12&&a.push("rig.arms.bend: must be between 0 and 12 degrees");for(let i of["left","right"]){let o=n.arms[i],l=`rig.arms.${i}`;o.shoulder[1]<o.elbow[1]&&o.elbow[1]<o.wrist[1]||a.push(`${l}: require shoulder y < elbow y < wrist y`);for(let[f,p]of Object.entries({shoulder:[o.shoulder],elbow:[o.elbow],wrist:[o.wrist],split:o.split}))p.some(([b,c])=>b<0||c<0||b>=n.image.width||c>=n.image.height)&&a.push(`${l}.${f}: points must stay inside the image`);if(o.split.some((f,p)=>p>0&&f[1]<=o.split[p-1][1]))a.push(`${l}.split: y coordinates must increase`);else{let f=p=>{let b=0;for(;b<o.split.length-2&&p>o.split[b+1][1];)b++;let c=o.split[b],g=o.split[b+1],x=Math.max(0,Math.min(1,(p-c[1])/(g[1]-c[1])));return c[0]+(g[0]-c[0])*x};[o.elbow,o.wrist].some(([p,b])=>i==="left"?f(b)<=p:f(b)>=p)&&a.push(`${l}.split: must lie on the body side of elbow and wrist`)}}}for(let[i,o]of(n.cloth??[]).entries()){if((!/^[A-Za-z0-9_-]+$/.test(o.name)||r.has(o.name))&&a.push(`rig.cloth[${i}].name: must be a unique layer-safe name`),o.parent!==void 0&&!r.has(o.parent)&&a.push(`rig.cloth[${i}].parent: must name an earlier cloth entry`),((o.columns??2)<2||(o.rows??2)<2)&&a.push(`rig.cloth[${i}]: columns and rows must be at least 2`),o.seams?.length===1&&a.push(`rig.cloth[${i}].seams: at least two columns required`),o.seams?.length||o.tiers?.length){o.seams?.some(l=>l.some((f,p)=>p>0&&f[1]<=l[p-1][1]))&&a.push(`rig.cloth[${i}].seams: y must increase from waist to hem`);try{Jo(o)}catch(l){a.push(`rig.cloth[${i}]: ${l instanceof Error?l.message:String(l)}`)}}r.add(o.name)}return a}function Vr(e){let t=Qo(e);if(t.length)throw new Error(`Invalid rig:
${t.join(`
`)}`);return structuredClone(e)}var Xl=(e,t,a)=>{let n=Math.min(1,Math.max(0,(a-e)/(t-e)));return n*n*(3-2*n)},Gl=16;function es(e){let t=e?.weightOutline;if(!Array.isArray(t)||t.length<3)return null;let a=Number.isFinite(e.weightFeather)&&e.weightFeather>0?e.weightFeather:Gl;function n(r,i){let o=!1,l=1/0;for(let f=0,p=t.length-1;f<t.length;p=f++){let[b,c]=t[p],[g,x]=t[f];c>i!=x>i&&r<b+(i-c)*(g-b)/(x-c)&&(o=!o);let u=g-b,d=x-c,h=Math.min(1,Math.max(0,((r-b)*u+(i-c)*d)/(u*u+d*d||1)));l=Math.min(l,Math.hypot(r-b-u*h,i-c-d*h))}return o?0:l}return(r,i)=>1-Xl(0,a,n(r,i))}var Ha=(e,t,a)=>Math.max(t,Math.min(a,e)),Yt=(e,t,a)=>{let n=Ha((a-e)/(t-e),0,1);return n*n*(3-2*n)},Xn=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),qn=(e,t,a)=>{let n=e[0]-t[0],r=e[1]-t[1],i=Math.cos(a),o=Math.sin(a);return[t[0]+n*i-r*o,t[1]+n*o+r*i]};function Bo(e,t,a,n){let r=Xn(e,t),i=Xn(a,n),o=(t[0]-e[0])/r,l=(t[1]-e[1])/r,f=(n[0]-a[0])/i,p=(n[1]-a[1])/i,b=i/r,c=[f*b*o+p*l,f*b*l-p*o,p*b*o-f*l,p*b*l+f*o];return[...c,a[0]-c[0]*e[0]-c[1]*e[1],a[1]-c[2]*e[0]-c[3]*e[1]]}var $o=(e,t)=>[t[0]*e[0]+t[1]*e[1]+t[4],t[2]*e[0]+t[3]*e[1]+t[5]],Cr=Object.freeze({spine:.7,bob:2,twist:0});function Wl(e,t,a=null){if(!e)return null;let n=[e.left,e.right].map((z,Y)=>{let M=Xn(z.hip,z.knee),W=Xn(z.knee,z.ankle),X=Math.min(M,W)*.05,O=Math.hypot(M,X),K=Math.hypot(W,X),G=z.ankle[0]-z.hip[0],E=z.ankle[1]-z.hip[1],Z=G*(z.knee[1]-z.hip[1])-E*(z.knee[0]-z.hip[0]);return{...z,u:O,v:K,depth:X,lateral:Z/Math.hypot(G,E),side:Math.sign(Z)||(Y?1:-1)}}),r=es(a),i=(e.twist??0)>0,o=(e.twist??0)*Math.PI/180,l=Math.max(1,...n.map(z=>Math.abs(z.hip[0]-e.pelvis[0])*1.35)),f=Math.max(t.chest.rx,...t.shoulders.map(z=>Math.abs(z.cx-t.chest.cx)+z.rx)),p=[0,0],b=[0,0],c=0,g=(z,Y,M,W)=>{let X=z-Y,O=Math.max(0,1-(X/M)**2);return X*(Math.cos(W)-1)+M*.75*O*O*Math.sin(W)},x=[0,0,0],u=[0,0,0],d=0,h=0,m=0,s=0,y;function w(z,Y){let M=Ha(z.weightShift??0,-1,1),W=Math.min(Math.max(Y,0),.05),X=b[0],O=i?o*Ha(.4*M+(W?.6*Math.tanh((M-m)/W):0),-1,1):0;if(!W)i&&(p.fill(O),b.fill(0),c=0),x.fill(M),u.fill(0),d=0,h=0;else{let K=(e.bob??Cr.bob)*Math.min(1,Math.abs(M-m)/W/1.5),G=Math.ceil(W*240),E=W/G;for(let Z=0;Z<G;Z++){for(let J=0;J<3;J++){let V=J?x[J-1]:M;u[J]+=(576*(V-x[J])-2*.9*24*u[J])*E,x[J]+=u[J]*E}if(i)for(let J=0;J<2;J++){let V=J?p[0]:O;b[J]+=(196*(V-p[J])-2*.95*14*b[J])*E,p[J]+=b[J]*E}h+=(576*(K-d)-2*.9*24*h)*E,d+=h*E}}i&&W&&(c=(b[0]-X)/W),m=M,s++}let v=Math.min(...n.map(z=>z.ankle[1])),S,$,H;function oe(z){let Y=Ha(z.weightShift??0,-1,1),M=Ha(z.bodyAngleX??0,-10,10);if(Y===S&&M===$&&s===y)return H;S=Y,$=M,y=s;let W=-e.tilt*Y,X=e.shift*Y+M/10*(t.hip?.shift??e.shift),O=i?s?p[0]:o*.4*Y:0,K=i?-(1-(e.spine??Cr.spine))*(s?p[1]:O):0,G=j=>{let T=qn(j,e.pelvis,W);return i&&(T[0]+=g(j[0],e.pelvis[0],l,O)),T[0]+=X,T},E=n.map(j=>G(j.hip)),Z=n.map((j,T)=>j.lateral+j.side*e.bend*Math.max(0,T?-Y:Y)**2),J=Y*Y+(M/10)**2,V=e.bend**2/Math.min(...n.map(j=>j.u+j.v))*J,ne=j=>(j+Math.hypot(j,V))/2,se=d+e.bend**2/Math.min(...n.map(j=>j.u+j.v))*Y*Y;for(let j=0;j<n.length;j++){let T=n[j],_=E[j],B=_[0]-T.ankle[0],R=Math.sqrt(Math.max(0,T.u*T.u-Z[j]**2))+Math.sqrt(Math.max(0,T.v*T.v-Z[j]**2)),q=T.ankle[1]-Math.sqrt(Math.max(0,R*R-B*B))-_[1];se+=ne(q-se)}let ce=n.map((j,T)=>{let _=[E[T][0],E[T][1]+se],B=j.ankle;if(!Y&&!M&&!d&&!O)return{hip:j.hip,knee:j.knee,ankle:B,hip3:[...j.hip,0],knee3:[...j.knee,j.depth],ankle3:[...B,0],upper:[1,0,0,1,0,0],lower:[1,0,0,1,0,0]};let R=B[0]-_[0],q=B[1]-_[1],A=Math.hypot(R,q),k=(j.u*j.u-j.v*j.v+A*A)/(2*A),U=Math.sqrt(Math.max(0,j.u*j.u-k*k)),ee=[_[0]+R/A*k-q/A*Z[T],_[1]+q/A*k+R/A*Z[T]],C=Math.sqrt(Math.max(0,U*U-Z[T]**2));return{hip:_,knee:ee,ankle:B,hip3:[..._,0],knee3:[...ee,C],ankle3:[...B,0],upper:Bo(j.hip,j.knee,_,ee),lower:Bo(j.knee,j.ankle,ee,B)}});return H={ws:Y,bx:M,angle:W,shift:X,drop:se,bones:ce,...i&&{twist:{pelvis:O,shoulder:K,head:0,acceleration:c}},trunk:{spine:x[0],chest:x[1],head:x[2],bob:d}},H}function N(z){let Y=e.split,M=0;for(;M<Y.length-2&&z>Y[M+1][1];)M++;let W=Y[M],X=Y[M+1],O=Ha((z-W[1])/(X[1]-W[1]),0,1);return W[0]+(X[0]-W[0])*O}function Q(z,Y){let M=Y>=e.split[0][1]?+(z>=N(Y)):Yt(N(Y)-4,N(Y)+4,z),W=n.map(X=>({leg:Yt(e.band[0],X.hip[1],Y),shin:Yt(X.knee[1]-45,X.knee[1]+45,Y),pin:1-Yt(X.ankle[1]-55,X.ankle[1],Y)}));return r?{right:M,perBone:W,headSide:r(z,Y)}:{right:M,perBone:W}}function L(z,Y,M,W,X){let O=oe(X);if(!O.ws&&!O.bx&&!O.trunk.chest&&!O.trunk.head&&!d&&!O.twist?.pelvis&&!O.twist?.shoulder)return;let K=[e.pelvis[0]+O.shift,e.pelvis[1]+O.drop],G=1-Yt(Math.min(t.chest.cy,e.pelvis[1]-1),e.pelvis[1],M),E=1-Yt(...e.band,M),Z=e.spine??Cr.spine,J=e.tilt*(1-Z)*O.trunk.chest,V=e.shift*(1.12*O.trunk.chest-O.ws)+Math.sin(J)*Math.max(0,e.pelvis[1]-t.chest.cy),ne=_=>{let B=qn(_,e.pelvis,O.angle);B[0]+=O.shift,B[1]+=O.drop;let R=qn(B,K,(J-O.angle)*E);return R[0]+=V*G,R},se=ne(z),ce=W.headSide??1;if(a){let _=(1-Yt(...a.weightBand,M))*ce,B=ne([a.pivotX,a.pivotY]),R=-e.tilt*(1-Z)*O.trunk.head*_,q=qn(se,B,R);se[0]=q[0]+e.shift*1.12*(O.trunk.head-O.trunk.chest)*_,se[1]=q[1]}if(i){let _=t.chest.cy+Math.max(40,(e.pelvis[1]-t.chest.cy)*.5),B=Yt(t.chest.cy,_,M),R=O.twist.shoulder+(O.twist.pelvis-O.twist.shoulder)*B,q=t.chest.cx+(e.pelvis[0]-t.chest.cx)*B,A=f+(l-f)*B,k=a?ce===1?Yt(...a.weightBand,M):1-(1-Yt(...a.weightBand,M))*ce:1;se[0]+=g(Y,q,A,R)*k}let j=0,T=0;n.forEach((_,B)=>{let R=O.bones[B],q=W.perBone[B],A=$o(z,R.upper),k=$o(z,R.lower),U=A[0]+(k[0]-A[0])*q.shin,ee=A[1]+(k[1]-A[1])*q.shin,C=B?W.right:1-W.right;j+=((se[0]-z[0])*(1-q.leg)+(U-z[0])*q.leg)*q.pin*C,T+=((se[1]-z[1])*(1-q.leg)+(ee-z[1])*q.leg)*q.pin*C}),z[0]+=j,z[1]+=T}function I(z){return 1-Yt(v-55,v,z)}return{frame:oe,weights:Q,apply:L,pin:I,step:w}}var Ea=(e,t,a)=>Math.max(t,Math.min(a,e)),rn=(e,t=0)=>Number.isFinite(e)?e:t,on=(e,t,a)=>{let n=Ea((a-e)/Math.max(1e-6,t-e),0,1);return n*n*(3-2*n)},_r=(e,t,a)=>{let n=e[0]-t[0],r=e[1]-t[1],i=Math.cos(a),o=Math.sin(a);return[t[0]+n*i-r*o,t[1]+n*o+r*i]},cn=Object.freeze({swing:4,bend:6,inward:.4});function Vl(e,t,a=null){if(!e)return null;let n=Ea(rn(e.swing,cn.swing),0,10)*Math.PI/180,r=Ea(rn(e.bend,cn.bend),0,12)*Math.PI/180,i=Ea(rn(e.inward,cn.inward),0,1),o=[e.left,e.right];function l(c,g){let x=0;for(;x<c.length-2&&g>c[x+1][1];)x++;let u=c[x],d=c[x+1],h=Ea((g-u[1])/Math.max(1e-6,d[1]-u[1]),0,1);return u[0]+(d[0]-u[0])*h}function f(c,g){return o.map((x,u)=>{let d=Math.max(1,x.elbow[1]-x.shoulder[1]),h=Math.max(1,x.wrist[1]-x.elbow[1]),m=Math.max(1,Math.min(d,h,t.chest.ry)*.2),s=l(x.split,g),y=u?c-s:s-c,w=+(y>=0),v=on(-m,m,y),S=on(x.split[0][1]-m,x.split[0][1],g);return{arm:(v+(w-v)*S)*on(x.shoulder[1],x.shoulder[1]+d*.55,g)*(1-on(x.split.at(-1)[1],x.split.at(-1)[1]+m,g)),forearm:on(x.elbow[1]-m,x.elbow[1]+m,g)}})}function p(c,g=x=>[...x]){return o.map((x,u)=>{let d=u?"R":"L",h=u?-1:1,m=Ea(rn(c[`armSwing${d}`]),-1,1);return{shoulder:g(x.shoulder),elbow:g(x.elbow),swing:h*n*m*(m<0?i:1),bend:-h*r*Ea(rn(c[`elbowBend${d}`]),0,1)}})}function b(c,g,x,u,d,h=p(d)){let m=[...c];h.forEach((s,y)=>{if(!u[y].arm||!s.swing&&!s.bend)return;let w=s.swing?_r(m,s.shoulder,s.swing):m,v=s.swing?_r(s.elbow,s.shoulder,s.swing):s.elbow,S=s.bend?_r(w,v,s.bend):w;c[0]+=(w[0]-m[0]+(S[0]-w[0])*u[y].forearm)*u[y].arm,c[1]+=(w[1]-m[1]+(S[1]-w[1])*u[y].forearm)*u[y].arm})}return{weights:f,frame:p,apply:b}}var jn=[{id:"angleX",label:"Face angle X",min:-30,max:30,def:0,group:"Head and body"},{id:"angleY",label:"Face angle Y",min:-30,max:30,def:0,group:"Head and body"},{id:"angleZ",label:"Face roll",min:-30,max:30,def:0,group:"Head and body"},{id:"bodyAngleX",label:"Body angle X",min:-10,max:10,def:0,group:"Head and body"},{id:"bodyAngleZ",label:"Body roll",min:-10,max:10,def:0,group:"Head and body"},{id:"breath",label:"Breath",min:0,max:1,def:0,group:"Head and body"},{id:"eyeLOpen",label:"Left eye open",min:0,max:1.25,def:1,group:"Eyes and brows"},{id:"eyeROpen",label:"Right eye open",min:0,max:1.25,def:1,group:"Eyes and brows"},{id:"eyeSmile",label:"Eye smile",min:0,max:1,def:0,group:"Eyes and brows"},{id:"gazeX",label:"Gaze X",min:-1,max:1,def:0,group:"Eyes and brows"},{id:"gazeY",label:"Gaze Y",min:-1,max:1,def:0,group:"Eyes and brows"},{id:"browY",label:"Brow Y",min:-1,max:1,def:0,group:"Eyes and brows"},{id:"browAngle",label:"Brow angle",min:-1,max:1,def:0,group:"Eyes and brows"},{id:"mouthOpen",label:"Mouth open",min:0,max:1,def:0,group:"Mouth and cheeks"},{id:"mouthForm",label:"Mouth form (i to o)",min:-1,max:1,def:0,group:"Mouth and cheeks"},{id:"blush",label:"Blush",min:0,max:1,def:0,group:"Mouth and cheeks"},{id:"armAngle",label:"Arm angle",min:-10,max:10,def:0,group:"Hand"},{id:"handAngle",label:"Wrist angle",min:-10,max:10,def:0,group:"Hand"},{id:"fingerTap",label:"Finger tap",min:0,max:1,def:0,group:"Hand"},{id:"weightShift",label:"Weight shift",min:-1,max:1,def:0,group:"Legs"},...["L","R"].flatMap(e=>[{id:`armSwing${e}`,label:`Arm swing ${e}`,min:-1,max:1,def:0,group:"Arms"},{id:`elbowBend${e}`,label:`Elbow bend ${e}`,min:0,max:1,def:0,group:"Arms"}])];function Zl(e){let t={w:e.image.width,h:e.image.height},a=(T,_,B)=>B?Math.exp(-(((T-B.cx)/B.rx)**2+((_-B.cy)/B.ry)**2)):0,n=24,r=e.eyes;function i(T,_){let B=Math.min(1,Math.max(0,_))*(n-1),R=Math.min(Math.floor(B),n-2),q=B-R;return T[R]+(T[R+1]-T[R])*q}function o(T,_,B,R){_=Math.min(1,Math.max(0,_));let q=i(T.top,_),A=i(T.bot,_),k=1-B,U=4*_*(1-_),ee=i(T.bot,.5)-i(T.top,.5),C=T.top[0]+(T.top[n-1]-T.top[0])*_-.3*ee*U,F=Math.max(q,A+1+(C-A-1)*R);return[(F-q)*Math.max(k,-.07),k>0?(F-A)*k*R:0]}let l=[[-2,1],[-1,2],[0,3],[1,2],[2,1]],f=5;function p(T,_,B,R){let q=0,A=0;for(let[C,F]of l){let[te,ie]=o(T,(_+C*f-T.x0)/(T.x1-T.x0),B,R);q+=te*F/9,A+=ie*F/9}let k=Math.min(1,Math.max(0,(_-T.x0)/(T.x1-T.x0))),U=i(T.top,k),ee=i(T.bot,k);return{top:U,bot:ee,b:1-B,lid:U+q,bc:ee+A}}function b(T,_,B,R,q,A){let k=p(T,B,q,A);return _==="lash"?k.lid-(k.top-R)*(1-.3*Math.min(1,Math.max(0,k.b))):_==="low"?R+(k.bc-k.bot):_==="crease"?R+(k.lid-k.top)*.22:R}function c(T,_,B){let R=Math.min(1,Math.max(0,1-_));return T==="low"?1-Math.min(1,R*B*1.2):T==="crease"?1-.45*R:1}let g=e.mouth,x=e.cheeks,u=e.head,d=e.body,h=Wl(e.legs,d,u),m=Vl(e.arms,d,e.legs),s=(T,_,B)=>{let R=Math.min(1,Math.max(0,(B-T)/(_-T)));return R*R*(3-2*R)},y=es(u)??(()=>1);function w(T,_){return(1-s(...u.weightBand,_))*y(T,_)}function v(T,_){return(1-s(...u.turnBand,_))*y(T,_)}let S=e.strands??[];function $(T,_,B){let R=1/0,q=0,A=B.length-1;for(let k=0;k<A;k++){let[U,ee]=B[k],[C,F]=B[k+1],te=C-U,ie=F-ee,pe=Math.min(1,Math.max(0,((T-U)*te+(_-ee)*ie)/(te*te+ie*ie))),be=Math.hypot(T-U-te*pe,_-ee-ie*pe);be<R&&(R=be,q=(k+pe)/A)}return[R,q]}function H(T,_,B){if(B<.02)return[];let R=[],q=0;S.forEach((k,U)=>{let[ee,C]=$(T,_,k.nodes),F=Math.exp(-((ee/k.sigma)**2));F<.02||(R.push([U,F,C]),q+=F)});let A=Math.max(1,q);return R.map(([k,U,ee])=>[k,B*U/A*s(.04,.55,ee),ee])}function oe(T,_,B=1){return{head:w(T,_),turn:v(T,_),strands:H(T,_,B),bunL:a(T,_,e.buns?.bunL),bunR:a(T,_,e.buns?.bunR),brow:a(T,_,e.face.brow)*(1-s(...e.face.brow.band,_)),jaw:a(T,_,e.face.jaw)*s(...e.face.jaw.band,_),nose:a(T,_,e.face.nose),mouth:a(T,_,e.face.mouth),eyeA:a(T,_,e.face.eyeA),eyeB:a(T,_,e.face.eyeB),earR:a(T,_,e.face.earR),earL:a(T,_,e.face.earL),chest:a(T,_,d.chest),breath:1-s(...d.breathBand,_),shoulder:d.shoulders.reduce((R,q)=>R+a(T,_,q),0),...h&&{legs:h.weights(T,_)},...m&&{arms:m.weights(T,_)}}}function N(T,_,B,R){let q=(T-u.cx)/u.rx,A=(_-u.cy)/u.ry,k=1-q*q-A*A;if(k<=0)return[0,0];let U=s(0,.84,k);return[B*u.shiftX*U,-R*u.shiftY*U]}function Q(T,_,B,R){let q=Math.cos(R),A=Math.sin(R),k=T[0]-_,U=T[1]-B;T[0]=_+k*q-U*A,T[1]=B+k*A+U*q}function L(T,_,B,R=_){let q=N(T[0],T[1],B.angleX/30,B.angleY/30);T[0]+=q[0]*R,T[1]+=q[1]*R,!(_<=0)&&Q(T,u.pivotX,u.pivotY,-B.angleZ/30*u.maxRoll*_)}function I(T,_,B,R=0,q=1,A=0,k){h&&h.apply(T,T[0],_,k??h.weights(T[0],_),B);let U=T[0],ee=T[1],C=B.breath;T[1]-=C*(5*q+4*A),T[0]+=(T[0]-d.chest.cx)*.012*C*R;let F=d.hip;if(h||(T[0]+=B.bodyAngleX/10*(F?F.shift*(1-s(...F.band,_)):7+9*R)),Q(T,d.pivotX,d.pivotY,-B.bodyAngleZ/10*d.maxRoll*(1-s(...d.rollBand,_))),h){let te=h.pin(_);T[0]=U+(T[0]-U)*te,T[1]=ee+(T[1]-ee)*te}}let z,Y;function M(T,_,B,R,q,A){let k=A;if(k[0]=T,k[1]=_,h&&!h.pin(_))return k;let U=q.gain;for(let[F,te,ie]of B.strands){let pe=q.strands?.[F];if(!pe)continue;let be=ie*3,ye=Math.min(2,Math.floor(be)),xe=be-ye;k[0]+=(pe[ye][0]+(pe[ye+1][0]-pe[ye][0])*xe)*te*U,k[1]+=(pe[ye][1]+(pe[ye+1][1]-pe[ye][1])*xe)*te*U}if(k[0]+=(q.bunL[0]*B.bunL+q.bunR[0]*B.bunR)*U,k[1]+=(q.bunL[1]*B.bunL+q.bunR[1]*B.bunR)*U,k[1]-=R.browY*7*B.brow,B.brow>.01){let F=R.browAngle*.12*B.brow;k[1]+=(T-e.face.brow.cx)*Math.sin(F)}k[1]+=R.mouthOpen*3.5*B.jaw;let ee=R.angleX/30,C=R.angleY/30;if(k[0]+=ee*(8*B.nose+5*B.mouth)+(T-e.face.eyeA.cx)*.12*ee*B.eyeA-(T-e.face.eyeB.cx)*.12*ee*B.eyeB-ee*9*B.earR+ee*4*B.earL-ee*10*(B.bunL+B.bunR),k[1]-=C*(6*B.nose+3*B.mouth),k[1]+=(_-e.face.eyeA.cy)*-.06*Math.abs(C)*B.eyeA+(_-e.face.eyeB.cy)*-.06*Math.abs(C)*B.eyeB,L(k,B.head,R,B.turn),I(k,_,R,B.chest,B.breath,B.shoulder,B.legs),m&&B.arms.some(F=>F.arm>0)){let F=[R.angleX,R.angleY,R.angleZ,R.bodyAngleX,R.bodyAngleZ,R.breath,R.armSwingL,R.armSwingR,R.elbowBendL,R.elbowBendR,h?.frame(R)];(!z||F.some((te,ie)=>te!==z[ie]))&&(z=F,Y=m.frame(R,te=>{let ie=[...te],pe=oe(...te,0);return L(ie,pe.head,R,pe.turn),I(ie,te[1],R,pe.chest,pe.breath,pe.shoulder,pe.legs),ie})),m.apply(k,T,_,B.arms,R,Y)}return k}let W=e.hand,X=W?.elbow??[0,0],O=W?.wrist??[0,0],K=W?.knuckle??[0,0],G=W?.contact??[0,0],E=W?.forearmShare??0;function Z(T,_){return W?{arm:1-s(...W.armBand,_),wrist:1-s(...W.wristBand,_),hand:1-s(...W.handBand,_),finger:s(...W.fingerXBand,T)*(1-s(...W.fingerYBand,_)),pinBottom:s(...W.pinBand,_)}:{arm:0,wrist:0,hand:0,finger:0,pinBottom:0}}let J=(T,_,B,R)=>{let q=T[0]-_[0],A=T[1]-_[1];return[_[0]+q*B-A*R,_[1]+q*R+A*B]},V=T=>Math.atan2(T[1],T[0]);function ne(T){let _=[...G];L(_,w(...G),T,v(...G)),I(_,G[1],T,0,1,0);let B=[...X];I(B,X[1],T,0,0,0);let R=(V([_[0]-B[0],_[1]-B[1]])-V([G[0]-X[0],G[1]-X[1]]))*E,q=Math.cos(R),A=Math.sin(R),k=te=>{let ie=J(te,X,q,A);return[ie[0]+B[0]-X[0],ie[1]+B[1]-X[1]]},U=k(O),ee=k(G),C=V([_[0]-U[0],_[1]-U[1]])-V([ee[0]-U[0],ee[1]-U[1]]),F=Math.min(1.03,Math.max(.97,Math.hypot(_[0]-U[0],_[1]-U[1])/Math.hypot(ee[0]-U[0],ee[1]-U[1])));return{tr:k,w:U,b:C,k:F}}function se(T,_,B,R,q,A){let k=[T,_];k=J(k,K,Math.cos(R.fingerTap*.07*B.finger),Math.sin(R.fingerTap*.07*B.finger));let U=-R.handAngle/10*.045*B.wrist,ee=-R.armAngle/10*.015*B.arm;k=J(k,O,Math.cos(U),Math.sin(U)),k=J(k,X,Math.cos(ee),Math.sin(ee)),k=q.tr(k);let C=q.b*B.hand,F=1+(q.k-1)*B.hand;return k=J(k,q.w,Math.cos(C)*F,Math.sin(C)*F),k[1]+=(_-k[1])*B.pinBottom,A[0]=k[0],A[1]=k[1],A}let ce=e.accessories??[];function j(T,_,B,R){let q=oe(T.pivot[0],T.pivot[1]);return M(T.pivot[0],T.pivot[1],q,_,B,R)}return{legs:h,stepBody:(T,_)=>h?.step(T,_),IMG:t,EYES:r,MOUTH:g,CHEEKS:x,STRANDS:S,TASSELS:ce,headWeight:w,turnWeight:v,baseWeights:oe,deformBase:M,applyHead:L,applyBody:I,handWeights:Z,handFrame:ne,deformHand:se,eyePartY:b,eyePartAlpha:c,tasselAnchor:j}}function Kl(e,t,a,n=!1){let r=n?Math.max(t,a)*2:1,i=new Float32Array(e.length),o=Math.SQRT2;for(let l=0;l<a;l++)for(let f=0;f<t;f++){let p=l*t+f;e[p]<=3||(i[p]=Math.min(f?i[p-1]+1:r,l?i[p-t]+1:r,f&&l?i[p-t-1]+o:r,l&&f+1<t?i[p-t+1]+o:r))}for(let l=a-1;l>=0;l--)for(let f=t-1;f>=0;f--){let p=l*t+f;!e[p]||e[p]<=3||(i[p]=Math.min(i[p],f+1<t?i[p+1]+1:r,l+1<a?i[p+t]+1:r,f&&l+1<a?i[p+t-1]+o:r,f+1<t&&l+1<a?i[p+t+1]+o:r))}return i}function Pr(e,t,a){return Math.exp(-(((e-a.cx)/a.rx)**2+((t-a.cy)/a.ry)**2))}function Jl(e,t,a){let n=((e-a.head.cx)/a.head.rx)**2+((t-a.head.cy)/a.head.ry)**2,r=a.head.rx*.8*Math.sqrt(Math.max(0,1-n))+a.body.chest.rx*.23*Pr(e,t,a.body.chest);r+=a.face.nose.rx*.2*Pr(e,t,a.face.nose);for(let[i,o]of a.cheeks)r+=a.head.rx*.012*Pr(e,t,{cx:i,cy:o,rx:a.head.rx*.3,ry:a.head.ry*.16});return r}function Gn(e,t,a,n){let r=new Float32Array(e.length),i=new Float32Array(e.length),o=(l,f,p,b,c,g)=>{for(let x=0;x<b;x++){let u=x*g,d=0,h=0;for(let m=0;m<Math.min(n,p-1)+1;m++)d+=l[u+m*c],h++;for(let m=0;m<p;m++){f[u+m*c]=d/h;let s=m+n+1,y=m-n;s<p&&(d+=l[u+s*c],h++),y>=0&&(d-=l[u+y*c],h--)}}};return o(e,r,t,a,1,t),o(r,i,a,t,t,1),i}function Ql(e,t,a,n){let r=Gn(e,a,n,1),i=Gn(e,a,n,6),o=new Float32Array(e.length);for(let p=0;p<o.length;p++)o[p]=t[p]>128?r[p]-i[p]:0;let l=new Float32Array(e.length*2),f=(p,b)=>o[Math.max(0,Math.min(n-1,b))*a+Math.max(0,Math.min(a-1,p))];for(let p=0;p<n;p++)for(let b=0;b<a;b++){let c=p*a+b;t[c]<=128||(l[2*c]=Math.max(-1,Math.min(1,-(f(b+1,p)-f(b-1,p))*4)),l[2*c+1]=Math.max(-1,Math.min(1,-(f(b,p+1)-f(b,p-1))*4)))}return l}function ep(e,t,a,n,r,i=!0,o){let l=!!r&&n[0]===0&&n[1]===0&&n[2]===r.image.width&&n[3]===r.image.height,f=Kl(e,t,a,l),p=new Float32Array(e.length),b=n[2]/t,c=n[3]/a,g=Math.min(b,c),x=Math.min(n[2],n[3])*.08;for(let s=0;s<a;s++)for(let y=0;y<t;y++){let w=s*t+y;p[w]=(i?Math.sqrt(f[w]*g*x)*.55:0)+(r?Jl(n[0]+(y+.5)*b,n[1]+(s+.5)*c,r):0)}let u=Math.max(1,Math.round(Math.min(t,a)*.02));p.set(Gn(Gn(p,t,a,u),t,a,u));let d=o?Ql(o,e,t,a):null,h=new Uint8Array(t*a*4),m=(s,y)=>p[Math.max(0,Math.min(a-1,y))*t+Math.max(0,Math.min(t-1,s))];for(let s=0;s<a;s++)for(let y=0;y<t;y++){let w=-(m(y+2,s)-m(y-2,s))/(4*b),v=-(m(y,s+2)-m(y,s-2))/(4*c),S=Math.hypot(w,v,1),$=(s*t+y)*4,H=s*t+y;h[$]=Math.round((w/S*.5+.5)*255),h[$+1]=Math.round((v/S*.5+.5)*255),h[$+2]=Math.round(((d?.[2*H]??0)*.5+.5)*255),h[$+3]=Math.round(((d?.[2*H+1]??0)*.5+.5)*255)}return h}var zo=new WeakMap;function tp(e,t,a,n){let r=JSON.stringify([t,a.head,a.body.chest,a.face.nose,a.cheeks,n]),i=zo.get(e);if(i?.key===r)return{...i,computed:!1,ms:0};let o=performance.now(),l=Math.min(1,512/Math.max(e.width,e.height)),f=Math.max(1,Math.round(e.width*l)),p=Math.max(1,Math.round(e.height*l)),b=document.createElement("canvas");b.width=f,b.height=p;let c=b.getContext("2d",{willReadFrequently:!0});c.drawImage(e,0,0,f,p);let g=c.getImageData(0,0,f,p).data,x=new Uint8Array(f*p),u=new Float32Array(f*p);for(let h=0;h<x.length;h++)x[h]=g[4*h+3],u[h]=(.2126*g[4*h]+.7152*g[4*h+1]+.0722*g[4*h+2])/255;let d={key:r,data:ep(x,f,p,t,a,n,n?u:void 0),width:f,height:p};return zo.set(e,d),{...d,computed:!0,ms:performance.now()-o}}var Xa=Object.freeze({enabled:!1,x:.2,y:.2,z:.45,color:16777215,strength:.8,intensity:.8,ambient:.4,mode:"soft",shadow:!1,reach:1.2,ambientColor:15659256,softness:.45,specular:.12,rim:.3,detail:.4}),Io={x:[0,1],y:[0,1],z:[.1,2],color:[0,16777215],strength:[0,1],intensity:[0,2],ambient:[0,1],reach:[.2,3],ambientColor:[0,16777215],softness:[0,1],specular:[0,1],rim:[0,1],detail:[0,1]},ap=new Set(["color","ambientColor"]);function np(e){if(!e||typeof e!="object"||Array.isArray(e))return null;let t=e;if(Object.keys(t).length!==Object.keys(Xa).length||Object.keys(t).some(n=>!(n in Xa))||![!0,!1].includes(t.enabled)||![!0,!1].includes(t.shadow)||!["soft","cel"].includes(t.mode))return null;let a={...Xa,enabled:t.enabled,shadow:t.shadow,mode:t.mode};for(let n of Object.keys(Io)){let r=t[n],[i,o]=Io[n];if(typeof r!="number"||!Number.isFinite(r)||ap.has(n)&&!Number.isInteger(r))return null;a[n]=Math.max(i,Math.min(o,r))}return a}var Hn=-.1,rp=.9,ip=1,op=1.06;function sp(e,t){return[(.5-e)*.12,(.5-t)*.12]}function lp(e,t,a,n){let r=e*Math.PI/180,i=t*Math.PI/180,o=-a/30*n,l=Math.cos(r),f=Math.sin(r),p=Math.cos(i),b=Math.sin(i),c=Math.cos(o),g=Math.sin(o);return[c*l,g*l,-f,c*f*b-g*p,g*f*b+c*p,l*b,c*f*p+g*b,g*f*p-c*b,l*p]}var Yr=class{constructor(t,a){this.gl=t,this.program=a(t,`#version 300 es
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
      }`),this.vao=t.createVertexArray(),this.targets=[]}target(t,a){let n=this.gl,r=n.createTexture(),i=n.createFramebuffer();if(n.bindTexture(n.TEXTURE_2D,r),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,t,a,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.bindFramebuffer(n.FRAMEBUFFER,i),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)throw new Error("Shadow framebuffer unavailable");return{texture:r,framebuffer:i}}begin(t,a){let n=this.gl;(this.width!==t||this.height!==a)&&(this.clearTargets(),this.width=t,this.height=a,this.targets=[this.target(t,a),this.target(Math.ceil(t/2),Math.ceil(a/2))]),n.bindFramebuffer(n.FRAMEBUFFER,this.targets[0].framebuffer),n.viewport(0,0,t,a),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)}composite(t){let a=this.gl,{prog:n,u:r}=this.program,i=this.width,o=this.height;a.useProgram(n),a.bindVertexArray(this.vao),a.activeTexture(a.TEXTURE0),a.uniform1i(r.uTex,0),a.disable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,this.targets[1].framebuffer),a.viewport(0,0,Math.ceil(i/2),Math.ceil(o/2)),a.bindTexture(a.TEXTURE_2D,this.targets[0].texture),a.uniform1i(r.uPass,0),a.uniform2f(r.uShift,0,0),a.uniform2f(r.uStep,3/i,0),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,i,o),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.enable(a.BLEND),a.bindTexture(a.TEXTURE_2D,this.targets[1].texture);let l=sp(t.x,t.y);a.uniform1i(r.uPass,1),a.uniform2f(r.uShift,l[0],-l[1]),a.uniform2f(r.uStep,0,3/o),a.drawArrays(a.TRIANGLES,0,3),a.bindTexture(a.TEXTURE_2D,this.targets[0].texture),a.uniform1i(r.uPass,2),a.drawArrays(a.TRIANGLES,0,3),a.bindVertexArray(null)}clearTargets(){for(let t of this.targets)this.gl.deleteTexture(t.texture),this.gl.deleteFramebuffer(t.framebuffer);this.targets=[]}destroy(){this.clearTargets(),this.gl.deleteProgram(this.program.prog),this.gl.deleteVertexArray(this.vao)}};function pp(e,t){let{IMG:a,EYES:n,MOUTH:r,CHEEKS:i}=e,o=`#version 300 es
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
  }`,f=o.replace("out vec2 vUv;","in float aHeadWeight; out float vHeadWeight; out vec2 vScreen; out vec2 vUv;").replace("vUv = aUv;","vHeadWeight = aHeadWeight; vScreen = vec2((aPos.x * uScale.x + uOffset.x + 1.0) * 0.5, (1.0 - aPos.y * uScale.y - uOffset.y) * 0.5); vUv = aUv;"),p=l.replace("uniform sampler2D uTex;",`uniform sampler2D uTex;
    uniform sampler2D uNormal; in float vHeadWeight; in vec2 vScreen;
    uniform mat3 uHeadRotation; uniform vec3 uLight; uniform vec3 uLightColor; uniform vec3 uAmbientColor;
    uniform vec4 uLighting; uniform vec4 uSurface; uniform float uAspect; uniform int uCel;`).replace("outColor = c * uAlpha;",`
      // RG hold the smooth surface normal, BA the painting's relief (see lighting/normals.ts).
      vec4 encoded = texture(uNormal, materialUv);
      vec2 base = encoded.rg * 2.0 - 1.0;
      vec3 n = vec3(base, sqrt(max(0.0, 1.0 - dot(base, base))));
      n = normalize(n + vec3((encoded.ba * 2.0 - 1.0) * uSurface.w * ${rp.toFixed(3)}, 0.0));
      n = normalize(mix(n, uHeadRotation * n, vHeadWeight));
      vec2 toLight = (uLight.xy - vScreen) * vec2(uAspect, 1.0);
      vec3 light = normalize(vec3(toLight, uLight.z));
      float ndl = dot(n, light);
      float diffuse;
      if (uCel == 1) {
        float w = 0.01 + uSurface.x * 0.08;
        diffuse = 0.2 + 0.45 * smoothstep(${Hn.toFixed(3)} - w, ${Hn.toFixed(3)} + w, ndl) + 0.35 * smoothstep(0.55 - w, 0.55 + w, ndl);
      } else {
        float s = 0.05 + uSurface.x * 0.5;
        diffuse = smoothstep(${Hn.toFixed(3)} - s, ${Hn.toFixed(3)} + s, ndl) * (0.35 + 0.65 * max(0.0, ndl));
      }
      float reach = dot(toLight, toLight) / (uLighting.w * uLighting.w);
      float attenuation = 1.0 / (1.0 + reach);
      vec3 radiance = uLightColor * uLighting.y * attenuation;
      // A light close to the surface may brighten a little, but must not bleach painted colours.
      vec3 irradiance = min(uAmbientColor * uLighting.z + radiance * diffuse, vec3(${op.toFixed(3)}));
      // Painted shadows are deeper versions of the base colour, not grey: multiply by the colour
      // itself as the surface turns away from the light.
      vec3 albedo = c.rgb / max(c.a, 1e-4);
      float dark = 1.0 - clamp(dot(irradiance, vec3(0.3333)), 0.0, 1.0);
      vec3 shaded = c.rgb * mix(vec3(1.0), albedo, dark * ${ip.toFixed(3)}) * irradiance;
      float specular = pow(max(dot(n, normalize(light + vec3(0.0, 0.0, 1.0))), 0.0), 60.0) * uSurface.y;
      if (uCel == 1) specular = smoothstep(0.3, 0.35, specular) * uSurface.y;
      vec2 side = length(n.xy) > 0.001 ? normalize(n.xy) : vec2(0.0);
      float rim = pow(1.0 - max(n.z, 0.0), 4.0) * smoothstep(-0.2, 0.7, dot(side, normalize(toLight + vec2(1e-4)))) * uSurface.z;
      shaded += radiance * (specular * max(0.0, ndl) + rim) * c.a;
      // Strength blends between the original painting and the relit result; alpha is unchanged.
      c.rgb = clamp(mix(c.rgb, shaded, uLighting.x), vec3(0.0), vec3(c.a));
      outColor = c * uAlpha;`),b=`#version 300 es
  in vec2 aPos; uniform vec2 uScale; uniform vec2 uOffset;
  void main() { gl_Position = vec4(aPos * uScale + uOffset, 0.0, 1.0); gl_PointSize = 7.0; }`,c=`#version 300 es
  precision mediump float; uniform vec4 uColor; out vec4 o; void main() { o = uColor; }`;function g(h,m,s){let y=h.createProgram();for(let[S,$]of[[h.VERTEX_SHADER,m],[h.FRAGMENT_SHADER,s]]){let H=h.createShader(S);if(h.shaderSource(H,$),h.compileShader(H),!h.getShaderParameter(H,h.COMPILE_STATUS))throw new Error(h.getShaderInfoLog(H));h.attachShader(y,H),h.deleteShader(H)}if(h.bindAttribLocation(y,0,"aPos"),h.bindAttribLocation(y,1,"aUv"),h.bindAttribLocation(y,2,"aHeadWeight"),h.linkProgram(y),!h.getProgramParameter(y,h.LINK_STATUS))throw new Error(h.getProgramInfoLog(y));let w={},v=h.getProgramParameter(y,h.ACTIVE_UNIFORMS);for(let S=0;S<v;S++){let $=h.getActiveUniform(y,S).name.replace("[0]","");w[$]=h.getUniformLocation(y,$)}return{prog:y,u:w}}function x(h,m,s,y){let w=[h],v=h;for(;v<h+m-.5;){let S=y&&v>=y.from&&v<y.to?y.cell:s;v=Math.min(h+m,v+S),w.push(v)}return w}function u(h,m,s,y,w=null){let[v,S,$,H]=h,oe=x(v,$,m,w&&{from:w.x0,to:w.x1,cell:w.cell}),N=x(S,H,m,w&&{from:w.y0,to:w.y1,cell:w.cell}),Q=oe.length-1,L=N.length-1,I=(Q+1)*(L+1),z=new Float32Array(I*2),Y=new Float32Array(I*2);for(let K=0;K<=L;K++)for(let G=0;G<=Q;G++){let E=K*(Q+1)+G;z[E*2]=oe[G],z[E*2+1]=N[K],Y[E*2]=(oe[G]-v)/$,Y[E*2+1]=(N[K]-S)/H}let M=[],W=[],X=s.length/y,O=y===1?0:1;for(let K=0;K<L;K++)for(let G=0;G<Q;G++){let E=Math.floor(oe[G]-v)*O-2,Z=Math.ceil(oe[G+1]-v)*O+2,J=Math.floor(N[K]-S)*O-2,V=Math.ceil(N[K+1]-S)*O+2,ne=!1;for(let _=Math.max(0,J);_<Math.min(X,V)&&!ne;_+=1)for(let B=Math.max(0,E);B<Math.min(y,Z);B+=1)if(s[_*y+B]>3){ne=!0;break}if(!ne)continue;let se=K*(Q+1)+G,ce=se+1,j=se+Q+1,T=j+1;M.push(se,ce,j,ce,T,j),W.push(se,ce,se,j,ce,j),G===Q-1&&W.push(ce,T),K===L-1&&W.push(j,T)}return{rect:h,cols:Q,rows:L,rest:z,uv:Y,pos:new Float32Array(z),tris:new Uint32Array(M),lines:new Uint32Array(W)}}class d{constructor(m,{padTop:s=0,padSide:y=0,fit:w="contain"}={}){this.pad={top:s,side:y},this.fit=w;let v=m.getContext("webgl2",{premultipliedAlpha:!0,antialias:!0,alpha:!0,preserveDrawingBuffer:!0});if(!v)throw new Error("WebGL2 is not available");this.gl=v,this.canvas=m,this.main=g(v,o,l),this.line=g(v,b,c),this.layers=[],this.lighting=Xa,this.lightingStats={normalMs:0,computedLayers:0,cachedLayers:0},v.enable(v.BLEND),v.blendFunc(v.ONE,v.ONE_MINUS_SRC_ALPHA)}texture(m){let s=this.gl,y=s.createTexture();return s.bindTexture(s.TEXTURE_2D,y),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,m),s.generateMipmap(s.TEXTURE_2D),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),y}addLayer(m,s,y,w={}){let v=this.gl,S=v.createVertexArray();v.bindVertexArray(S);let $=v.createBuffer();v.bindBuffer(v.ARRAY_BUFFER,$),v.bufferData(v.ARRAY_BUFFER,y.pos,v.DYNAMIC_DRAW);for(let z of[this.main,this.line]){let Y=v.getAttribLocation(z.prog,"aPos");v.enableVertexAttribArray(Y),v.vertexAttribPointer(Y,2,v.FLOAT,!1,0,0)}let H=v.createBuffer();v.bindBuffer(v.ARRAY_BUFFER,H),v.bufferData(v.ARRAY_BUFFER,y.uv,v.STATIC_DRAW);let oe=v.getAttribLocation(this.main.prog,"aUv");v.enableVertexAttribArray(oe),v.vertexAttribPointer(oe,2,v.FLOAT,!1,0,0);let N=v.createBuffer();v.bindBuffer(v.ELEMENT_ARRAY_BUFFER,N),v.bufferData(v.ELEMENT_ARRAY_BUFFER,y.tris,v.STATIC_DRAW),v.bindVertexArray(null);let Q=v.createBuffer();v.bindBuffer(v.ELEMENT_ARRAY_BUFFER,Q),v.bufferData(v.ELEMENT_ARRAY_BUFFER,y.lines,v.STATIC_DRAW);let L=w.face?1:0;w.eyeBall!==void 0&&(L=2+w.eyeBall),w.halfEye!==void 0&&(L=4+w.halfEye);let I={name:m,image:s,mesh:y,tex:this.texture(s),vao:S,posBuf:$,uvBuf:H,triBuf:N,lineBuf:Q,visible:!0,faceMode:L,color:w.color||[1,1,1,1]};return this.layers.push(I),I}destroy(){let m=this.gl;for(let s of this.layers){m.deleteTexture(s.tex),s.normal&&m.deleteTexture(s.normal),s.headBuf&&m.deleteBuffer(s.headBuf),m.deleteVertexArray(s.vao);for(let y of[s.posBuf,s.uvBuf,s.triBuf,s.lineBuf])m.deleteBuffer(y)}m.deleteProgram(this.main.prog),m.deleteProgram(this.line.prog),this.lit&&m.deleteProgram(this.lit.prog),this.shadow?.destroy(),this.layers.length=0}setLighting(m){if(this.lighting=np({...Xa,...m})??Xa,!this.lighting.enabled)return;let s=this.gl;this.lit||(this.lit=g(s,f,p));for(let y of this.layers){if(y.normal||y.overlay)continue;let w=tp(y.image,y.mesh.rect,t,!/^(eye|mouth)/.test(y.name));this.lightingStats.normalMs+=w.ms,this.lightingStats[w.computed?"computedLayers":"cachedLayers"]++,y.normal=s.createTexture(),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,y.normal),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,w.width,w.height,0,s.RGBA,s.UNSIGNED_BYTE,w.data),s.generateMipmap(s.TEXTURE_2D),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE);let v=new Float32Array(y.mesh.rest.length/2);for(let S=0;S<v.length;S++)v[S]=e.headWeight(y.mesh.rest[S*2],y.mesh.rest[S*2+1]);y.headBuf=s.createBuffer(),s.bindVertexArray(y.vao),s.bindBuffer(s.ARRAY_BUFFER,y.headBuf),s.bufferData(s.ARRAY_BUFFER,v,s.STATIC_DRAW),s.enableVertexAttribArray(2),s.vertexAttribPointer(2,1,s.FLOAT,!1,0,0)}s.bindVertexArray(null),this.lighting.shadow&&!this.shadow&&(this.shadow=new Yr(s,g))}resize(){let m=this.canvas,s=Math.min(window.devicePixelRatio||1,2),y=Math.round(m.clientWidth*s),w=Math.round(m.clientHeight*s);(m.width!==y||m.height!==w)&&(m.width=y,m.height=w);let v=(this.fit==="cover"?Math.max:Math.min)(y/(a.w*(1+2*this.pad.side)),w/(a.h*(1+this.pad.top))),S=(y-a.w*v)/2,$=(w-a.h*v)/(this.fit==="cover"?2:1);this.scale=[2*v/y,-2*v/w],this.offset=[-1+2*S/y,1-2*$/w],this.pxScale=v,this.pxOff=[S,$]}draw(m){let s=this.gl;this.resize(),s.viewport(0,0,this.canvas.width,this.canvas.height),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT);let y=this.lighting.enabled,w=y&&this.lighting.shadow;w&&this.shadow.begin(this.canvas.width,this.canvas.height);let v=y?this.lit:this.main;if(this.current=v,s.useProgram(v.prog),y){let S=this.lighting;s.uniform1i(v.u.uNormal,1),s.uniform3f(v.u.uLight,S.x,S.y,S.z),s.uniform3f(v.u.uLightColor,(S.color>>16&255)/255,(S.color>>8&255)/255,(S.color&255)/255),s.uniform3f(v.u.uAmbientColor,(S.ambientColor>>16&255)/255,(S.ambientColor>>8&255)/255,(S.ambientColor&255)/255),s.uniform4f(v.u.uLighting,S.strength,S.intensity,S.ambient,S.reach),s.uniform4f(v.u.uSurface,S.softness,S.specular,S.rim,S.detail),s.uniform1f(v.u.uAspect,this.canvas.width/this.canvas.height),s.uniform1i(v.u.uCel,S.mode==="cel"?1:0),s.uniformMatrix3fv(v.u.uHeadRotation,!1,lp(m.angleX??0,m.angleY??0,m.angleZ??0,t.head.maxRoll))}s.uniform2fv(v.u.uScale,this.scale),s.uniform2fv(v.u.uOffset,this.offset),s.uniform1i(v.u.uTex,0),s.uniform4fv(v.u.uEyeBox,n.flatMap(S=>[S.x0,S.x1,0,0])),s.uniform1fv(v.u.uEyeTop,n.flatMap(S=>S.top)),s.uniform1fv(v.u.uEyeBot,n.flatMap(S=>S.bot)),s.uniform4fv(v.u.uEyeState,m.eyes),s.uniform4f(v.u.uMouth,r.cx,r.cy,r.angle,r.halfLen),s.uniform4f(v.u.uMouthState,m.mouthOpen,m.mouthForm,r.bow,0),s.uniform4f(v.u.uCheeks,i[0][0],i[0][1],i[1][0],i[1][1]),s.uniform1f(v.u.uCheek,m.cheek),s.activeTexture(s.TEXTURE0);for(let S of this.layers)!S.visible||S.overlay||this.drawLayer(S,S.alpha??1);if(this.original&&m.originalAlpha>0&&this.drawLayer(this.original,m.originalAlpha),w&&this.shadow.composite(this.lighting),m.showMesh){let S=this.line;s.useProgram(S.prog),s.uniform2fv(S.u.uScale,this.scale),s.uniform2fv(S.u.uOffset,this.offset);for(let $ of this.layers)!$.visible||$.overlay||(s.bindVertexArray($.vao),s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,$.lineBuf),s.uniform4fv(S.u.uColor,$.color),s.drawElements(s.LINES,$.mesh.lines.length,s.UNSIGNED_INT,0),s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,$.triBuf));m.joints?.length&&this.drawPoints(m.joints),s.bindVertexArray(null)}}drawLayer(m,s){let y=this.gl,w=this.current;y.useProgram(w.prog),y.bindVertexArray(m.vao),y.bindBuffer(y.ARRAY_BUFFER,m.posBuf),y.bufferSubData(y.ARRAY_BUFFER,0,m.mesh.pos),this.lighting.enabled&&(y.activeTexture(y.TEXTURE1),y.bindTexture(y.TEXTURE_2D,m.normal),y.activeTexture(y.TEXTURE0)),y.bindTexture(y.TEXTURE_2D,m.tex),y.uniform4fv(w.u.uRect,m.mesh.rect),y.uniform1i(w.u.uFace,m.faceMode),y.uniform1f(w.u.uAlpha,s),y.drawElements(y.TRIANGLES,m.mesh.tris.length,y.UNSIGNED_INT,0)}drawPoints(m){let s=this.gl,y=this.line;if(!this.pointBuf){this.pointBuf=s.createBuffer(),this.pointVao=s.createVertexArray(),s.bindVertexArray(this.pointVao),s.bindBuffer(s.ARRAY_BUFFER,this.pointBuf);let w=s.getAttribLocation(y.prog,"aPos");s.enableVertexAttribArray(w),s.vertexAttribPointer(w,2,s.FLOAT,!1,0,0)}s.bindVertexArray(this.pointVao),s.bindBuffer(s.ARRAY_BUFFER,this.pointBuf),s.bufferData(s.ARRAY_BUFFER,new Float32Array(m.flat()),s.DYNAMIC_DRAW),s.uniform4f(y.u.uColor,1,.85,.2,1),s.drawArrays(s.POINTS,0,m.length)}toImage(m,s){if(!this.pxOff)return null;let y=this.canvas.width/this.canvas.clientWidth;return[(m*y-this.pxOff[0])/this.pxScale,(s*y-this.pxOff[1])/this.pxScale]}}return{Renderer:d,buildGrid:u}}function cp(e,t){let{applyHead:a,applyBody:n,TASSELS:r,tasselAnchor:i}=e,o=(t.strands??[]).map(s=>{if(s.nodes.length===4)return s;let y=Array.from({length:4},(w,v)=>{let S=v/3*(s.nodes.length-1),$=Math.min(s.nodes.length-2,Math.floor(S)),H=S-$;return[0,1].map(oe=>s.nodes[$][oe]+(s.nodes[$+1][oe]-s.nodes[$][oe])*H)});return{...s,nodes:y}}),l=[0,300,200,140],f=.9,p=7,b={stiff:1.7,damp:1.6,couple:.85,reach:.9,bind:4},c=Math.min(6,o.filter(s=>s.name.startsWith("bang")).length),g={freq:.7,zeta:.22,hang:.85,inertia:.32,wind:.03,max:.55,smooth:6},x=(s,y)=>[s[0]*Math.cos(y)-s[1]*Math.sin(y),s[0]*Math.sin(y)+s[1]*Math.cos(y)],u=(s,y)=>{let w=Math.hypot(s[0],s[1]);if(w<1e-6)return s;let v=y*Math.tanh(w/y)/w;return[s[0]*v,s[1]*v]},d=Object.fromEntries(Object.entries(t.buns??{}).map(([s,y])=>[s,{at:[y.cx,y.cy],k:260,c:11,hang:3,max:4}])),h=(s,y)=>{let w=Math.hypot(s[0],s[1]);w>y&&(s[0]*=y/w,s[1]*=y/w)};class m{constructor(){this.gain=1,this.out={gain:1,bunL:[0,0],bunR:[0,0]},this.hair={};for(let y of Object.keys(d))this.hair[y]={p:null,v:[0,0]},this.out[y]=[0,0];this.strands=o.map(()=>({p:null,v:[[0,0],[0,0],[0,0],[0,0]]})),this.out.strands=o.map(()=>[[0,0],[0,0],[0,0],[0,0]]),this.chains=r.map(y=>{let w=y.tip[0]-y.pivot[0],v=y.tip[1]-y.pivot[1],S=Math.hypot(w,v),$=[w/S,v/S];return{t:y,dir:$,L1:S*y.split,L2:S*(1-y.split),pts:null,prev:null,phi:[0,0],anchor:[0,0]}}),this.time=0}hairAnchor(y,w){let v=[y[0],y[1]];return a(v,1,w),n(v,y[1],w),v}step(y,w){e.stepBody?.(y,w);let v=Math.max(1,Math.ceil(w/(1/240))),S=Math.min(w,.05)/v,$=-y.angleZ/30*t.head.maxRoll-y.bodyAngleZ/10*t.body.maxRoll,H=this.gain;o.forEach((N,Q)=>{let L=this.strands[Q],I=this.out.strands[Q],z=N.nodes.map(M=>this.hairAnchor(M,y));L.p||(L.p=z.map(M=>[...M]));let Y=Q*1.7;for(let M=0;M<v;M++){let W=this.time+M*S;for(let X=1;X<4;X++){let O=Math.hypot(N.nodes[X][0]-N.nodes[0][0],N.nodes[X][1]-N.nodes[0][1]),K=(Math.sin(W*1.3)*.5+Math.sin(W*3.1)*.3+Math.sin(W*4.7+Y)*.2)*N.max*.1*X/3,G=[L.p[X-1][0]-z[X-1][0],L.p[X-1][1]-z[X-1][1]],E=z[X][0]+G[0]*f*b.couple-Math.sin($)*O*.12+K,Z=z[X][1]+G[1]*f*b.couple,J=l[X]*N.k*b.stiff/Math.max(.35,H),V=p*b.damp*Math.sqrt(b.stiff)/Math.max(.5,Math.sqrt(H)),ne=L.v[X],se=L.p[X];ne[0]+=(J*(E-se[0])-V*ne[0])*S,ne[1]+=(J*(Z-se[1])-V*ne[1])*S,se[0]+=ne[0]*S,se[1]+=ne[1]*S}L.p[0]=[...z[0]]}for(let M=0;M<4;M++){let W=[L.p[M][0]-z[M][0],L.p[M][1]-z[M][1]];I[M]=u(W,Math.max(.5,N.max*b.reach*Math.max(1,H)*M/3))}});for(let[N,Q]of Object.entries(d)){let L=this.hair[N],I=this.hairAnchor(Q.at,y),z=Math.sin(this.time*1.3+Q.at[0]*.01)*.6+Math.sin(this.time*2.9+Q.at[1]*.02)*.4,Y=I[0]-Math.sin($)*Q.hang+z*Q.max*.12,M=I[1];L.p||(L.p=[Y,M]);let W=Q.k/Math.max(.35,H),X=Q.c/Math.max(.5,Math.sqrt(H));for(let K=0;K<v;K++)L.v[0]+=(W*(Y-L.p[0])-X*L.v[0])*S,L.v[1]+=(W*(M-L.p[1])-X*L.v[1])*S,L.p[0]+=L.v[0]*S,L.p[1]+=L.v[1]*S;let O=[L.p[0]-I[0],L.p[1]-I[1]];h(O,Q.max*Math.max(1,H)),this.out[N]=O}this.out.gain=1;let oe=this.out.strands;for(let N=0;N<b.bind;N++)for(let Q=1;Q<4;Q++){let L=oe.slice(0,c).map(I=>[...I[Q]]);for(let I=0;I<c;I++){let z=L[Math.max(0,I-1)],Y=L[Math.min(c-1,I+1)];for(let M of[0,1])oe[I][Q][M]=L[I][M]*.5+(z[M]+Y[M])*.25}}for(let N of this.chains){let Q=i(N.t,y,this.out,[0,0]);N.st||(N.st={th:[0,0],w:[0,0],pos:[...Q],vel:[0,0],acc:[0,0]});let L=N.st,I=g,z=[(Q[0]-L.pos[0])/Math.max(w,.001),(Q[1]-L.pos[1])/Math.max(w,.001)],Y=1-Math.exp(-w*I.smooth),M=[(z[0]-L.vel[0])/Math.max(w,.001),(z[1]-L.vel[1])/Math.max(w,.001)];L.acc=[L.acc[0]+(M[0]-L.acc[0])*Y,L.acc[1]+(M[1]-L.acc[1])*Y],L.vel=[L.vel[0]+(z[0]-L.vel[0])*Y,L.vel[1]+(z[1]-L.vel[1])*Y],L.pos=[...Q];let W=[-N.dir[1],N.dir[0]],X=-(L.acc[0]*W[0]+L.acc[1]*W[1])/(N.L1+N.L2)*I.inertia,O=(Math.sin(this.time*.9+N.t.pivot[0])*.6+Math.sin(this.time*.37+N.t.pivot[1])*.4)*I.wind,K=-$*I.hang+O,G=2*Math.PI*I.freq/Math.sqrt(Math.max(.4,H)),E=G*1.35;for(let ne=0;ne<v;ne++){let se=-G*G*(L.th[0]-K)-2*I.zeta*G*L.w[0]+X;L.w[0]+=se*S,L.th[0]+=L.w[0]*S;let ce=-E*E*(L.th[1]-L.th[0])-2*I.zeta*E*L.w[1]+X*.4+se*.5;L.w[1]+=ce*S,L.th[1]+=L.w[1]*S}L.th[0]=Math.max(-.55,Math.min(I.max,L.th[0])),L.th[1]=Math.max(-.55*1.4,Math.min(I.max*1.4,L.th[1])),N.phi=[L.th[0],L.th[1]];let Z=x(N.dir,L.th[0]),J=x(N.dir,L.th[1]),V=[Q[0]+Z[0]*N.L1,Q[1]+Z[1]*N.L1];N.pts=[[...Q],V,[V[0]+J[0]*N.L2,V[1]+J[1]*N.L2]],N.anchor=Q}return this.time+=w,this.out}}return{Physics:m}}var ts=(e,t)=>e.reduce((a,n,r)=>a+n*t[r],0);function dp(e,t){let a=t.length,n=Array.from({length:a},()=>Array(a).fill(0));for(let o=0;o<a;o++)for(let l=0;l<=o;l++){let f=e[o][l];for(let p=0;p<l;p++)f-=n[o][p]*n[l][p];n[o][l]=o===l?Math.sqrt(Math.max(1e-18,f)):f/n[l][l]}let r=[],i=[];for(let o=0;o<a;o++)r[o]=(t[o]-ts(n[o].slice(0,o),r))/n[o][o];for(let o=a-1;o>=0;o--){let l=r[o];for(let f=o+1;f<a;f++)l-=n[f][o]*i[f];i[o]=l/n[o][o]}return i}function gp(e){let t=e.map(r=>[...r]),a=t.length,n=t.map((r,i)=>t.map((o,l)=>+(i===l)));for(let r=0;r<100*a*a;r++){let i=0,o=1,l=0;for(let u=0;u<a;u++)for(let d=u+1;d<a;d++)Math.abs(t[u][d])>l&&(l=Math.abs(t[u][d]),i=u,o=d);if(l<1e-12)break;let f=.5*Math.atan2(2*t[i][o],t[o][o]-t[i][i]),p=Math.cos(f),b=Math.sin(f),c=t[i][i],g=t[o][o],x=t[i][o];for(let u=0;u<a;u++)if(u!==i&&u!==o){let d=t[u][i],h=t[u][o];t[u][i]=t[i][u]=p*d-b*h,t[u][o]=t[o][u]=b*d+p*h}t[i][i]=p*p*c-2*b*p*x+b*b*g,t[o][o]=b*b*c+2*b*p*x+p*p*g,t[i][o]=t[o][i]=0;for(let u=0;u<a;u++){let d=n[u][i],h=n[u][o];n[u][i]=p*d-b*h,n[u][o]=b*d+p*h}}return{values:t.map((r,i)=>r[i]),vectors:n}}function up(e,t,a,n=1){let r=e.map((c,g)=>e.slice(g).reduce((x,u)=>x+u,0)),i=e.map((c,g)=>e.map((x,u)=>r[Math.max(g,u)]*c*x)),o=e.map((c,g)=>t*r[g]*c),l=o.map(Math.sqrt),f=gp(i.map((c,g)=>c.map((x,u)=>x/l[g]/l[u]))),p=f.values.indexOf(Math.max(...f.values)),b=e.map((c,g)=>e.map((x,u)=>l[g]*l[u]*f.values.reduce((d,h,m)=>d+f.vectors[g][m]*f.vectors[u][m]*2*a*Math.sqrt(h)*(m===p?1:n),0)));return{lengths:e,mass:r,coefficient:i,stiffness:o,damping:b,frequencies:f.values.map(c=>1/Math.sqrt(c)/(2*Math.PI)).sort((c,g)=>c-g),angles:e.map(()=>0),velocities:e.map(()=>0)}}function Fr(e,t=e.angles,a=e.velocities){let n=e.stiffness.reduce((r,i,o)=>r+i*(1-Math.cos(t[o])),0);for(let r=0;r<t.length;r++)for(let i=0;i<t.length;i++)n+=.5*e.coefficient[r][i]*Math.cos(t[r]-t[i])*a[r]*a[i];return n}function fp(e,t,a=0,n=1){let r=e.angles,i=e.velocities,o=e.coefficient.map((b,c)=>b.map((g,x)=>g*Math.cos(r[c]-r[x]))),l=r.map((b,c)=>ts(o[c],i)+t*(-e.stiffness[c]*n*Math.sin(b)-a*e.mass[c]*e.lengths[c]*Math.cos(b)-e.coefficient[c].reduce((g,x,u)=>g+x*Math.sin(b-r[u])*i[u]*i[u],0))),f=dp(o.map((b,c)=>b.map((g,x)=>g+t*e.damping[c][x])),l),p=r.map((b,c)=>b+t*f[c]);if(a===0&&n===1){let b=Fr(e),c=Fr(e,p,f.map(()=>0)),g=Fr(e,p,f);if(g>b)if(c>b)p=[...r],f=i.map(x=>x*.999);else{let x=Math.sqrt(Math.max(0,(b-c)/Math.max(1e-30,g-c)));f=f.map(u=>u*x)}}e.angles=p,e.velocities=f}var as=Object.freeze({responseGain:1,swing:1,stiffness:1,damping:1,follow:.85,cohesion:3,wind:.05,max:20}),ns=Object.freeze({tierGain:1,highModeDamping:1});function hp(e){if(!e||typeof e!="object"||Array.isArray(e))throw new TypeError("Expected cloth tuning");for(let[t,a]of Object.entries(e)){if(!Object.hasOwn(as,t)&&!Object.hasOwn(ns,t))throw new RangeError(`Unknown cloth tuning: ${t}`);if(typeof a!="number"||!Number.isFinite(a))throw new RangeError(`${t}: expected a finite number`);if(["tierGain","highModeDamping","responseGain","swing","stiffness","damping","max"].includes(t)&&a<=0)throw new RangeError(`${t}: must be positive`);if(["follow","wind"].includes(t)&&(a<0||t==="follow"&&a>1))throw new RangeError(`${t}: out of range`);if(t==="cohesion"&&(!Number.isInteger(a)||a<0||a>8))throw new RangeError("cohesion: expected an integer from 0 to 8")}}function No(e,t){let a=[0];for(let r=1;r<e.length;r++)a.push(a[r-1]+Math.hypot(e[r][0]-e[r-1][0],e[r][1]-e[r-1][1]));let n=a.at(-1);return Array.from({length:t},(r,i)=>{let o=n*i/(t-1),l=1;for(;l<e.length-1&&a[l]<o;)l++;let f=(o-a[l-1])/Math.max(1e-9,a[l]-a[l-1]);return[0,1].map(p=>e[l-1][p]+(e[l][p]-e[l-1][p])*f)})}function mp(e,t){let{baseWeights:a,deformBase:n}=e,r={bounceHz:2.6,zeta:.25},i=t.legs?.8/((Math.hypot(...t.legs.left.ankle.map((g,x)=>g-t.legs.left.hip[x]))+Math.hypot(...t.legs.right.ankle.map((g,x)=>g-t.legs.right.hip[x])))/2):1.6/t.image.height,o=.8,l=(t.cloth??[]).map(g=>{let x=Jo(g),u=x.custom?x.cols:g.columns??8,d=x.custom?x.rows:g.rows??5,h=No(g.waist,u),m=No(g.hem,u),s=new Float64Array(d*u*2);for(let w=0;w<d;w++)for(let v=0;v<u;v++){let S=w/(d-1),$=(w*u+v)*2;s[$]=h[v][0]+(m[v][0]-h[v][0])*S,s[$+1]=h[v][1]+(m[v][1]-h[v][1])*S}x.custom&&s.set(x.rest);let y=Array.from({length:u},(w,v)=>{let S=v*2,$=((d-1)*u+v)*2;return!x.custom&&Math.hypot(s[$]-s[S],s[$+1]-s[S+1])<=1});return{grid:x,pinned:y,pendulums:[],systemKey:null,c:g,gravity:9.80665/(g.scale===void 0?i:g.scale/1e3),tuning:Object.fromEntries(Object.entries({...as,...ns}).map(([w,v])=>[w,g[w]??v])),cols:u,rows:d,rest:s,top:x.custom?x.top:h,weights:(x.custom?x.top:h).map(([w,v])=>a(w,v,0)),target:new Float64Array(s.length),previous:null,pivotVelocity:new Float64Array(u*2),angle:new Float64Array(u),angularVelocity:new Float64Array(u),lowerAngle:new Float64Array(u),lowerAngularVelocity:new Float64Array(u),bounce:new Float64Array(u),bounceVelocity:new Float64Array(u),out:Float64Array.from(s),physicalOut:Float64Array.from(s),parent:null,parentLoc:null,meshes:[]}}),f=Object.fromEntries(l.map(g=>[g.c.name,g]));function p(g,x,u){let d=g.grid.custom||g.pinned.some(Boolean),h=null;for(let m=0;m<g.rows-1;m++)for(let s=0;s<g.cols-1;s++){let y=[(m*g.cols+s)*2,(m*g.cols+s+1)*2,((m+1)*g.cols+s+1)*2,((m+1)*g.cols+s)*2],[w,v,S,$,H,oe,N,Q]=y.flatMap(Y=>[g.rest[Y],g.rest[Y+1]]),L=.5,I=.5;for(let Y=0;Y<10;Y++){let M=w*(1-L)*(1-I)+S*L*(1-I)+H*L*I+N*(1-L)*I-x,W=v*(1-L)*(1-I)+$*L*(1-I)+oe*L*I+Q*(1-L)*I-u,X=(S-w)*(1-I)+(H-N)*I,O=($-v)*(1-I)+(oe-Q)*I,K=(N-w)*(1-L)+(H-S)*L,G=(Q-v)*(1-L)+(oe-$)*L,E=X*G-O*K;if(Math.abs(E)<1e-9)break;L-=(M*G-W*K)/E,I-=(X*W-O*M)/E}let z=Math.max(0,-L,L-1)+Math.max(0,-I,I-1);if(d){let Y=Math.max(0,Math.min(1,L)),M=Math.max(0,Math.min(1,I)),W=w*(1-Y)*(1-M)+S*Y*(1-M)+H*Y*M+N*(1-Y)*M,X=v*(1-Y)*(1-M)+$*Y*(1-M)+oe*Y*M+Q*(1-Y)*M;z=Math.hypot(W-x,X-u)}(!h||z<h.miss)&&(h={q:y,s:L,t:I,miss:z})}if(h.s=Math.min(d?1:4,Math.max(d?0:-3,h.s)),h.t=Math.min(d?1:4,Math.max(d?0:-3,h.t)),d){let m=[0,0];b(g.rest,h,m),h.offset=[x-m[0],u-m[1]]}return h}function b(g,x,u){let{q:d,s:h,t:m}=x,s=[(1-h)*(1-m),h*(1-m),h*m,(1-h)*m];u[0]=x.offset?.[0]??0,u[1]=x.offset?.[1]??0;for(let y=0;y<4;y++)u[0]+=g[d[y]]*s[y],u[1]+=g[d[y]+1]*s[y];return u}for(let g of l)g.c.parent&&(g.parent=f[g.c.parent],g.parentLoc=g.top.map(([x,u])=>p(g.parent,x,u)));class c{constructor(){this.gain=1,this.time=0}setTuning(x,u){if(hp(u),x!==null&&!Object.hasOwn(f,x))throw new RangeError(`Unknown cloth: ${x}`);for(let d of l)(x===null||d.c.name===x)&&Object.assign(d.tuning,u)}attach(x,u){let d=f[x],h=[];for(let m=0;m<u.rest.length;m+=2)h.push(p(d,u.rest[m],u.rest[m+1]));d.meshes.push({mesh:u,locs:h})}step(x,u,d){if(u<0)return;let h=Math.min(u,.05),m=Math.max(1,Math.ceil(h*240)),s=h/m,y=[0,0];for(let w of l){let{cols:v,rows:S,rest:$,target:H,out:oe,angle:N,angularVelocity:Q,lowerAngle:L,lowerAngularVelocity:I,bounce:z,bounceVelocity:Y}=w,{stiffness:M,damping:W,max:X,swing:O,follow:K,cohesion:G,wind:E,responseGain:Z,tierGain:J,highModeDamping:V}=w.tuning,ne=this.gain*(Z??1),se=new Float64Array(v*2),ce=new Float64Array(v*2),j=new Float64Array(v*2);for(let R=0;R<v;R++){w.parent?b(w.parent.physicalOut,w.parentLoc[R],y):n(w.top[R][0],w.top[R][1],w.weights[R],x,d,y),se[R*2]=y[0],se[R*2+1]=y[1],w.parent&&b(w.parent.out,w.parentLoc[R],y),ce[R*2]=y[0],ce[R*2+1]=y[1];for(let q=0;q<2;q++){let A=R*2+q,k=w.previous&&h>0?(se[A]-w.previous[A])/h:0;j[A]=h>0?(k-w.pivotVelocity[A])/h:0,w.pivotVelocity[A]=k}for(let q=0;q<S;q++){let A=(q*v+R)*2;H[A]=$[A]+y[0]-w.top[R][0],H[A+1]=$[A+1]+y[1]-w.top[R][1]}}w.previous=se;let T=O*Math.sqrt(M),_=2*Math.PI*r.bounceHz;if(w.grid.custom){let R=`${T}:${W}:${V}`;if(w.systemKey!==R){let ee=w.pendulums;w.pendulums=w.grid.lengths.map((C,F)=>{let te=w.grid.joints[F],ie=up(te.slice(1).map((pe,be)=>(pe-te[be])*C*o),w.gravity*T**2,r.zeta*W,V);return ee[F]&&(ie.angles=ee[F].angles,ie.velocities=ee[F].velocities),ie}),w.systemKey=R}let q=Math.max(...w.pendulums.flatMap(ee=>ee.frequencies)),A=Math.max(m,Math.ceil(h*q*32)),k=h/A;for(let ee=0;ee<A;ee++){let C=this.time+(ee+1)*k,F=(Math.sin(C*1.1)*.6+Math.sin(C*2.3)*.4)*X*E;for(let te=0;te<v;te++){let ie=j[te*2+1],pe=Math.max(w.gravity*.1,w.gravity-ie),be=Math.max(-8*w.gravity,Math.min(8*w.gravity,j[te*2]))-pe*F/w.grid.lengths[te];fp(w.pendulums[te],k,be,pe/w.gravity),Y[te]+=(-(_**2)*z[te]-2*_*Y[te]-ie*.15)*k,z[te]+=Y[te]*k}}for(let ee=0;h>0&&ee<G;ee++)for(let C of["angles","velocities"]){let F=w.pendulums.map(te=>[...te[C]]);w.pendulums.forEach((te,ie)=>{te[C]=F[ie].map((pe,be)=>.5*pe+.25*(F[Math.max(0,ie-1)][be]+F[Math.min(v-1,ie+1)][be]))})}let U=(ee,C,F,te=1)=>{for(let ie=0;ie<v;ie++){let pe=w.grid.joints[ie],be=w.grid.seams[ie],ye=w.grid.lengths[ie],xe=X*.1*Math.tanh(z[ie]*F/(X*.1)),ve=2*Math.asin(Math.min(.95,(X-Math.abs(xe))/(2*ye))),We=w.pendulums[ie].angles[0],Te=w.pendulums[ie].angles.map(ue=>{let Le=te===1?ue:We+(ue-We)*te;return ve*Math.tanh(Le*F/ve)}),re=[Array.from(C.slice(ie*2,ie*2+2))];for(let ue=0;ue<Te.length;ue++){let Le=Ta(be,pe[ue]),Me=Ta(be,pe[ue+1]),je=Me[0]-Le[0],He=Me[1]-Le[1],Be=Te[ue];re.push([re[ue][0]+je*Math.cos(Be)+He*Math.sin(Be),re[ue][1]-je*Math.sin(Be)+He*Math.cos(Be)])}for(let ue=0;ue<S;ue++){let Le=w.grid.fractions[ie][ue],Me=0;for(;Me<Te.length-1&&Le>pe[Me+1]+1e-9;)Me++;let je=Ta(be,pe[Me]),He=Ta(be,Le),Be=(Le-pe[Me])/(pe[Me+1]-pe[Me]),tt=Te[Me]*(1-.1*(1-K)*(1-Be)),nt=He[0]-je[0],At=He[1]-je[1],rt=(ue*v+ie)*2;ee[rt]=re[Me][0]+nt*Math.cos(tt)+At*Math.sin(tt),ee[rt+1]=re[Me][1]-nt*Math.sin(tt)+At*Math.cos(tt)+xe*Le}}};U(w.physicalOut,se,1),U(oe,ce,ne,J);continue}for(let R=0;R<m;R++){let q=this.time+(R+1)*s,A=(Math.sin(q*1.1)*.6+Math.sin(q*2.3)*.4)*X*E;for(let k=0;k<v;k++){if(w.pinned[k])continue;let U=k*2,ee=((S-1)*v+k)*2,C=Math.max(1,Math.hypot($[ee]-$[U],$[ee+1]-$[U+1])),F=Math.max(w.gravity*.1,w.gravity-j[U+1]),te=o*C/2,ie=F/te*T*T,pe=Math.sqrt(ie),be=r.zeta*W,ye=pe*Math.sqrt(2-Math.SQRT2),xe=pe*Math.sqrt(2+Math.SQRT2),ve=2*be*ye*xe/(ye+xe),We=2*be/(ye+xe),Te=N[k]-L[k],re=Math.cos(Te),ue=Math.sin(Te),Le=Q[k],Me=I[k],je=(Math.max(-8*w.gravity,Math.min(8*w.gravity,j[U]))-F*A/C)/te,He=ve*(2*Le+re*Me)+We*2*ie*Le,Be=ve*(re*Le+Me)+We*ie*Me,tt=-2*ie*Math.sin(N[k])-ue*Me*Me-2*je*Math.cos(N[k])-He,nt=-ie*Math.sin(L[k])+ue*Le*Le-je*Math.cos(L[k])-Be,At=2-re*re;Q[k]+=(tt-re*nt)/At*s,I[k]+=(2*nt-re*tt)/At*s,N[k]+=Q[k]*s,L[k]+=I[k]*s,Y[k]+=(-_*_*z[k]-2*_*Y[k]-j[U+1]*.15)*s,z[k]+=Y[k]*s}}for(let R=0;h>0&&R<G;R++)for(let q of[N,Q,L,I]){let A=q.slice();for(let k=0;k<v;k++)q[k]=w.pinned[k]?0:A[k]*.5+(A[Math.max(0,k-1)]+A[Math.min(v-1,k+1)])*.25}let B=(R,q,A)=>{for(let k=0;k<v;k++){let U=k*2,ee=((S-1)*v+k)*2;if(w.pinned[k]){for(let Te=0;Te<S;Te++){let re=(Te*v+k)*2;R[re]=$[re]+q[U]-$[U],R[re+1]=$[re+1]+q[U+1]-$[U+1]}continue}let C=Math.max(1,Math.hypot($[ee]-$[U],$[ee+1]-$[U+1])),F=X*.1*Math.tanh(z[k]*A/(X*.1)),te=2*Math.asin(Math.min(.95,(X-Math.abs(F))/(2*C))),ie=te*Math.tanh(N[k]*A/te),pe=te*Math.tanh(L[k]*A/te),be=.1*(1-K),ye=($[ee]-$[U])/2,xe=($[ee+1]-$[U+1])/2,ve=q[U]+ye*Math.cos(ie)+xe*Math.sin(ie),We=q[U+1]-ye*Math.sin(ie)+xe*Math.cos(ie);for(let Te=0;Te<S;Te++){let re=Te/(S-1),ue=(Te*v+k)*2,Le=re<=.5,Me=Le?re*2:(re-.5)*2,je=(Le?ie:pe)*(1-be+be*Me),He=Math.cos(je),Be=Math.sin(je),tt=ye*Me,nt=xe*Me;R[ue]=(Le?q[U]:ve)+tt*He+nt*Be,R[ue+1]=(Le?q[U+1]:We)-tt*Be+nt*He+F*re}}};B(w.physicalOut,se,1),B(oe,ce,ne)}this.time+=h}deform(){let x=[0,0];for(let u of l)for(let{mesh:d,locs:h}of u.meshes)for(let m=0;m<h.length;m++)b(u.out,h[m],x),d.pos[m*2]=x[0],d.pos[m*2+1]=x[1]}get grids(){return l.map(x=>({name:x.c.name,cols:x.cols,rows:x.rows,nodes:x.out}))}}return{Cloth:c,garments:l}}function bp(e,t){let{baseWeights:a,deformBase:n,MOUTH:r}=e,i=(v,S,$)=>{let H=Math.min(1,Math.max(0,($-v)/(S-v)));return H*H*(3-2*H)},o=t.mouth.area,l={a:{sprite:"mouth_a",ref:.9,width:1},aHalf:{sprite:"mouth_a_half",ref:.55,width:1},i:{sprite:"mouth_i",ref:.55,width:1},e:{sprite:"mouth_a_half",ref:.65,width:1.06},o:{sprite:"mouth_o",ref:.75,width:1},u:{sprite:"mouth_o",ref:.75,width:.78}},f=.16,p=["angry","sad"];function b(v,S){let $=(N,Q,L)=>N>=Q-(S?.07:0)&&N<L+(S?.07:0),H=[["i",-9,-.55],["e",-.55,-.2],["a",-.2,.35],["o",.35,.75],["u",.75,9]],oe=S&&H.find(N=>N[0]===S||S==="aHalf"&&N[0]==="a");return oe&&$(v,oe[1],oe[2])?oe[0]:H.find(N=>v>=N[1]&&v<N[2])[0]}let c=.75,g=.3,x=.06,u=["sad","surprise"];function d(v,S,$=null){return $&&v>=g?$:v>=c?null:v<g?S>=.5?"eyes_smile":"eyes_closed":"eyes_half"}function h(v,S,$=null){if(v<f)return null;let H=b(S,$);return H==="a"?v>=.6?"a":"aHalf":H}function m(v){return r.cy+(v-r.cx)*Math.tan(r.angle)}function s(){return o.cx}function y(v,S){let $=Math.cos(-o.angle),H=Math.sin(-o.angle),oe=v-o.cx,N=S-o.cy,Q=(oe*$-N*H)/o.rx,L=(oe*H+N*$)/o.ry;return 1-i(.55,.95,Math.hypot(Q,L))}function w(v,S,$,H,oe){let N={},Q=E=>E.startsWith("eyes_closed")||E.startsWith("eyes_smile"),L=E=>p.some(Z=>E===`mouth_${Z}`),I=E=>Q(E)?1:E.startsWith("eyes_")?0:L(E)?2:3,z=Object.entries(S.layers).sort((E,Z)=>I(E[0])-I(Z[0]));for(let[E,Z]of z){let J=H(Z,t.mesh.spriteCell,oe($[E]),$[E].width),V=[],ne=[];for(let j=0;j<J.rest.length/2;j++){let T=J.rest[j*2],_=J.rest[j*2+1];V.push(a(T,_,0)),ne.push(E.startsWith("mouth")?y(T,_):0)}let se=E==="eyes_half_0"?0:E==="eyes_half_1"?1:void 0,ce=v.addLayer(E,$[E],J,{color:[.4,1,.8,.6],halfEye:se});ce.visible=!1,N[E]={mesh:J,W:V,inner:ne,layer:ce}}let Y=[0,1].map(E=>!!(N[`eyes_closed_${E}`]&&N[`eyes_half_${E}`])),M=Object.values(l).some(E=>N[E.sprite]),W=(E,Z)=>(E==="eyes_smile"&&!N[`eyes_smile_${Z}`]&&(E="eyes_closed"),E==="open"||N[`${E}_${Z}`]?E:"open"),X=[0,0],O=null,K=[0,1].map(()=>({cur:"open",prev:"open",t:1}));function G(E,Z,J,V,ne=1){let se=E.mesh.rest,ce=E.mesh.pos;for(let j=0;j<E.W.length;j++){let T=se[j*2],_=se[j*2+1],B=E.inner[j];if(B>0){let R=m(T);_=R+(_-R)*(1+(V-1)*B),T=s()+(T-s())*(1+(ne-1)*B)}n(T,_,E.W[j],Z,J,X),ce[j*2]=X[0],ce[j*2+1]=X[1]}}return{update(E,Z,J=1/60,V=null){for(let _ of Object.values(N))_.layer.visible=!1;let ne=[!1,!1];[[E.eyeROpen,E.eyeSmile],[E.eyeLOpen,E.eyeSmileL??E.eyeSmile]].forEach(([_,B],R)=>{let q=K[R],A=u.includes(V)&&N[`eyes_${V}_${R}`]?`eyes_${V}`:null,k=W(d(_,B,A)??"open",R);k!==q.cur&&(q.prev=q.cur,q.cur=k,q.t=0),q.t=J>0?Math.min(1,q.t+J/x):1;let U=i(0,1,q.t),ee=(F,te)=>{if(F==="open"||te<=.001)return;let ie=N[`${F}_${R}`];ie&&(ie.layer.visible=!0,ie.layer.alpha=te,G(ie,E,Z,1))},C=F=>F==="open"?-1:Q(F)?1:0;q.t>=1?ee(q.cur,1):C(q.cur)>C(q.prev)?(ee(q.prev,1),ee(q.cur,U)):(ee(q.cur,1),ee(q.prev,1-U)),ne[R]=q.cur!=="open"&&U>=.999});let se=h(E.mouthOpen,E.mouthForm,O);O=se;let ce=se&&l[se],j=ce&&N[ce.sprite],T=p.includes(V)&&N[`mouth_${V}`];if(T&&(!j||E.mouthOpen<f+.04)&&(T.layer.visible=!0,T.layer.alpha=1,G(T,E,Z,1)),j){j.layer.visible=!0,j.layer.alpha=i(f,f+.04,E.mouthOpen);let _=Math.min(1.1,Math.max(.5,E.mouthOpen/ce.ref));G(j,E,Z,_,ce.width)}return{eyes:ne,mouth:se,mouthDrawn:M&&(!ce||!!j)}},eyesDrawn:Y}}return{createSprites:w,mouthShape:h,eyeSprite:d}}var Do={angry:"angry",angryTalk:"angry",sad:"sad",sadTalk:"sad",surprise:"surprise",surprisedTalk:"surprise"};function yp(e,t){return e&&e!=="neutral"?Do[e]??null:(t&&Do[t])??null}function vp(e,t,a,n=6){let r=t,i=a,o=-1,l=-1;for(let b=0;b<a;b++){let c=b*t;for(let g=0;g<t;g++)e[c+g]>3&&(g<r&&(r=g),g>o&&(o=g),b<i&&(i=b),b>l&&(l=b))}if(o<0)return null;let f=Math.max(0,r-n),p=Math.max(0,i-n);return[f,p,Math.min(t,o+1+n)-f,Math.min(a,l+1+n)-p]}function xp(e,t,a,n,r,i,o=16,l,f,p){let b=new Map;for(let c of t.overlays){let g=a[c.name];if(l!==void 0&&g.width!==l||f!==void 0&&g.height!==f)throw new Error(`overlay ${c.name}: image size does not match base.png`);let x=r(g),u=vp(x,g.width,g.height);if(!u)continue;let[d,h,m,s]=u,y=new Uint8Array(m*s);for(let $=0;$<s;$++)y.set(x.subarray((h+$)*g.width+d,(h+$)*g.width+d+m),$*m);let w=n(u,o,y,m),v=[];for(let $=0;$<w.rest.length;$+=2){let H=i(w.rest[$],w.rest[$+1],0);v.push({...H,brow:0,jaw:0})}let S=e.addLayer(`overlay_${c.name}`,p(g,u),w);S.visible=!1,b.set(c.name,{mesh:w,weights:v,layer:S})}return{set(c){let g=new Set(c);for(let[x,u]of b)u.layer.visible=g.has(x)},update(c,g,x,u){for(let{mesh:d,weights:h,layer:m}of b.values())if(m.visible)for(let s=0;s<h.length;s++)x(d.rest[s*2],d.rest[s*2+1],h[s],c,g,u),d.pos[s*2]=u[0],d.pos[s*2+1]=u[1]}}}function Zr(e){if(!e||typeof e!="object"||Array.isArray(e))throw new TypeError("lipSync: expected an object");let t=e,a={};for(let n of["granularity","openness","closeSpeed"]){let r=t[n];if(r!==void 0){if(typeof r!="number"||!Number.isFinite(r)||r<0||r>1)throw new RangeError(`lipSync.${n}: expected 0\u20131`);a[n]=r}}if(t.preset!==void 0){if(!["calm","default","lively","subtle","big","custom"].includes(t.preset))throw new RangeError("lipSync.preset: expected calm, default, lively, subtle, big or custom");a.preset=t.preset}return a}function qo(e={},t={granularity:.5,openness:.5,closeSpeed:.5}){let a=Zr(e);return{granularity:a.granularity??t.granularity,openness:a.openness??t.openness,closeSpeed:a.closeSpeed??t.closeSpeed}}var ba=(e,t,a,n)=>e===.5?a:e<.5?t+(a-t)*e*2:a+(n-a)*(e-.5)*2;function jo(e){return{arm:ba(e.granularity,.2,.6,.9),trigger:ba(e.granularity,.65,.8,.95),relax:ba(e.granularity,1.5,5,12),range:ba(e.granularity,.7,.3,.05),risePower:ba(e.granularity,.05,.3,.8),openness:ba(e.openness,.55,1,1.25),audioRelease:ba(e.closeSpeed,6,32,45),kanaRelease:ba(e.closeSpeed,6,22,45)}}var wp=new Set(["angleX","angleY","angleZ","bodyAngleX","bodyAngleZ","armAngle","handAngle","gazeX","gazeY"]),Kr={nod:{label:"Nod",dur:1.7,tracks:{angleY:[[0,0],[.32,-13],[.62,2],[.95,-9],[1.3,1],[1.7,0]],angleZ:[[0,0],[.4,-2],[1,-1],[1.7,0]],bodyAngleX:[[0,0],[.5,-1.5],[1.7,0]],eyeSmile:[[0,0],[.3,.45],[1.3,.45],[1.7,0]],eyeOpen:[[0,1],[.3,.72],[1.3,.72],[1.7,1]],mouthOpen:[[0,0],[.3,.12],[1.3,.12],[1.7,0]],mouthForm:[[0,0],[.3,-.6],[1.7,-.3]]}},tilt:{label:"Head tilt",dur:2.6,tracks:{angleZ:[[0,0],[.55,17],[2,15],[2.6,0]],angleX:[[0,0],[.6,8],[2,7],[2.6,0]],angleY:[[0,0],[.6,4],[2.6,0]],bodyAngleZ:[[0,0],[.8,3],[2,3],[2.6,0]],gazeX:[[0,0],[.4,.5],[2.1,.4],[2.6,0]],gazeY:[[0,0],[.4,.35],[2.1,.3],[2.6,0]],browAngle:[[0,0],[.5,-.7],[2.1,-.6],[2.6,0]],browY:[[0,0],[.5,.35],[2.1,.3],[2.6,0]]}},think:{label:"Thinking",dur:3.6,tracks:{angleX:[[0,0],[.7,-11],[3,-9],[3.6,0]],angleY:[[0,0],[.7,9],[3,8],[3.6,0]],angleZ:[[0,0],[.8,6],[3,5],[3.6,0]],gazeX:[[0,0],[.35,-.8],[3.1,-.7],[3.6,0]],gazeY:[[0,0],[.35,.7],[3.1,.6],[3.6,0]],handAngle:[[0,0],[.6,3],[3,3],[3.6,0]],fingerTap:[[0,0],[.9,0],[1.05,1],[1.2,0],[1.4,1],[1.55,0],[1.75,1],[1.9,0],[2.3,0],[2.45,1],[2.6,0],[3.6,0]],browY:[[0,0],[.6,.25],[3,.2],[3.6,0]],browAngle:[[0,0],[.6,-.3],[3,-.3],[3.6,0]],mouthForm:[[0,0],[.6,.4],[3.6,0]]}},giggle:{label:"Chuckle",dur:2.2,tracks:{eyeOpen:[[0,1],[.2,0],[1.8,0],[2.2,1]],eyeSmile:[[0,0],[.2,1],[1.8,1],[2.2,0]],mouthOpen:[[0,0],[.2,.5],[.45,.32],[.7,.55],[.95,.34],[1.2,.5],[1.8,.3],[2.1,0]],mouthForm:[[0,0],[.2,-.8],[2.2,-.2]],blush:[[0,0],[.3,.7],[1.8,.7],[2.2,.1]],angleY:[[0,0],[.2,-5],[.45,-1],[.7,-6],[.95,-2],[1.2,-5],[1.6,-2],[2.2,0]],angleZ:[[0,0],[.3,-6],[1.8,-5],[2.2,0]],bodyAngleZ:[[0,0],[.25,2],[.5,-1],[.75,2],[1,-1],[1.3,1.5],[2.2,0]],browY:[[0,0],[.3,.3],[1.8,.3],[2.2,0]]}},surprise:{label:"Surprise",dur:2,tracks:{angleY:[[0,0],[.12,10],[.5,6],[1.5,5],[2,0]],angleX:[[0,0],[.12,-4],[2,0]],bodyAngleX:[[0,0],[.15,-4],[1.5,-3],[2,0]],eyeOpen:[[0,1],[.1,1.25],[1.5,1.2],[2,1]],browY:[[0,0],[.1,1],[1.5,.9],[2,0]],mouthOpen:[[0,0],[.12,.6],[1.4,.45],[2,0]],mouthForm:[[0,0],[.12,.6],[1.5,.55],[2,0]],armAngle:[[0,0],[.15,-4],[1.5,-3],[2,0]]}},shy:{label:"Shy",dur:3.2,tracks:{angleX:[[0,0],[.6,14],[2.6,12],[3.2,0]],angleY:[[0,0],[.6,-9],[2.6,-8],[3.2,0]],angleZ:[[0,0],[.7,-8],[2.6,-7],[3.2,0]],gazeX:[[0,0],[.3,.8],[1.6,.8],[1.9,-.3],[2.2,.8],[2.8,.6],[3.2,0]],gazeY:[[0,0],[.3,-.5],[2.8,-.4],[3.2,0]],eyeOpen:[[0,1],[.5,.75],[2.7,.75],[3.2,1]],eyeSmile:[[0,0],[.5,.5],[2.7,.5],[3.2,0]],blush:[[0,0],[.8,1],[2.7,1],[3.2,0]],browAngle:[[0,0],[.5,-.6],[2.7,-.5],[3.2,0]],mouthForm:[[0,0],[.5,-.4],[3.2,0]],handAngle:[[0,0],[.8,4],[2.6,4],[3.2,0]]}},no:{label:"Shake head",dur:1.9,tracks:{angleX:[[0,0],[.2,13],[.45,-13],[.7,12],[.95,-10],[1.2,5],[1.5,0]],angleY:[[0,0],[.2,-3],[1.3,-3],[1.9,0]],bodyAngleX:[[0,0],[.3,1.5],[.6,-1.5],[.9,1],[1.3,0]],eyeOpen:[[0,1],[.15,0],[1.4,0],[1.9,1]],eyeSmile:[[0,0],[.15,1],[1.4,1],[1.9,0]],browAngle:[[0,0],[.2,-.5],[1.4,-.5],[1.9,0]]}},wink:{label:"Wink",dur:2,tracks:{angleZ:[[0,0],[.35,-13],[1.5,-12],[2,0]],angleX:[[0,0],[.35,9],[1.5,8],[2,0]],bodyAngleZ:[[0,0],[.5,-2],[1.5,-2],[2,0]],eyeOpenL:[[0,1],[.25,1],[.4,0],[1.4,0],[1.6,1]],eyeSmileL:[[0,0],[.3,1],[1.5,1],[1.7,0]],mouthOpen:[[0,0],[2,0]],mouthForm:[[0,0],[.35,-.8],[2,0]],blush:[[0,0],[.4,.5],[1.6,.5],[2,0]]}},greet:{label:"Greeting",dur:2.6,tracks:{angleY:[[0,0],[.7,-18],[1.2,-17],[1.9,2],[2.6,0]],bodyAngleX:[[0,0],[.8,2],[1.8,0]],bodyAngleZ:[[0,0],[.8,1.5],[2,0]],armAngle:[[0,0],[.8,3],[2,0]],eyeOpen:[[0,1],[.5,0],[1.4,0],[1.8,1]],eyeSmile:[[0,0],[.5,1],[1.6,1],[2.3,.4],[2.6,0]],mouthOpen:[[0,0],[1.6,0],[1.8,.3],[2.3,.2],[2.6,0]],mouthForm:[[0,0],[1.6,-.8],[2.6,-.3]],blush:[[0,0],[1.6,.3],[2.6,0]]}}},Jr={lookAround:{label:"Look around",dur:5.2,idle:!0,tracks:{gazeX:[[0,0],[.25,-.85],[1.5,-.8],[1.8,.1],[2.1,.85],[3.4,.8],[3.7,0],[5.2,0]],gazeY:[[0,0],[.25,.15],[1.8,.25],[2.1,.1],[3.7,0],[5.2,0]],angleX:[[0,0],[.7,-20],[1.6,-18],[2.5,19],[3.5,17],[4.4,0],[5.2,0]],angleY:[[0,0],[.7,3],[1.8,5],[2.5,3],[4.4,0]],angleZ:[[0,0],[.8,4],[1.8,0],[2.6,-4],[4.4,0]],bodyAngleX:[[0,0],[1,-4],[2.8,4],[4.6,0]],bodyAngleZ:[[0,0],[1,1.5],[2.8,-1.5],[4.6,0]],handAngle:[[0,0],[1,-2],[2.8,2],[4.6,0]],browY:[[0,0],[.5,.35],[3.6,.3],[4.4,0]],breath:[[0,.2],[.6,.85],[3.6,.7],[4.6,0],[5.2,.1]]}},glance:{label:"Side glance",dur:4.6,idle:!0,tracks:{gazeX:[[0,0],[.18,.9],[2.6,.85],[2.9,.15],[3.2,0],[4.6,0]],gazeY:[[0,0],[.18,.4],[2.6,.35],[3.2,0]],angleX:[[0,0],[.6,13],[2.6,11],[3.6,0]],angleY:[[0,0],[.6,6],[2.6,5],[3.6,0]],angleZ:[[0,0],[.7,-5],[2.6,-4],[3.6,0]],bodyAngleX:[[0,0],[1,2.5],[2.8,2],[4,0]],eyeOpen:[[0,1],[.3,1.06],[2.5,1.05],[2.8,.85],[3.4,1]],browY:[[0,0],[.4,.4],[2.5,.35],[3.4,0]],browAngle:[[0,0],[.4,-.2],[2.5,-.2],[3.4,0]],breath:[[0,0],[.5,.6],[2.6,.55],[3.8,0],[4.6,.3]]}},sway:{label:"Sway",dur:7,idle:!0,tracks:{bodyAngleZ:[[0,0],[1.6,6],[3.4,-6],[5.2,5],[7,0]],bodyAngleX:[[0,0],[1.6,3],[3.4,-3],[5.2,2.5],[7,0]],angleZ:[[0,0],[1.8,-10],[3.6,10],[5.4,-8],[7,0]],angleX:[[0,0],[1.8,6],[3.6,-6],[5.4,5],[7,0]],angleY:[[0,0],[.9,3],[1.8,0],[2.7,3],[3.6,0],[4.5,3],[5.4,0],[7,0]],armAngle:[[0,0],[1.6,3],[3.4,-3],[5.2,2],[7,0]],handAngle:[[0,0],[1.8,-4],[3.6,4],[5.4,-3],[7,0]],gazeX:[[0,0],[1.8,-.3],[3.6,.3],[5.4,-.2],[7,0]],eyeOpen:[[0,1],[.8,.82],[6.2,.82],[7,1]],eyeSmile:[[0,0],[.8,.35],[6.2,.35],[7,0]],breath:[[0,0],[.9,1],[1.8,0],[2.7,1],[3.6,0],[4.5,1],[5.4,0],[6.3,.8],[7,0]]}},sigh:{label:"Sigh",dur:5.6,idle:!0,tracks:{breath:[[0,0],[1.3,1.25],[1.9,1.25],[3.6,0],[5.6,0]],angleY:[[0,0],[1.3,9],[1.9,9],[3.3,-9],[4.6,-6],[5.6,0]],angleZ:[[0,0],[1.3,-3],[3.3,5],[5.6,0]],bodyAngleX:[[0,0],[1.3,-2.5],[3.3,2.5],[5.6,0]],bodyAngleZ:[[0,0],[1.9,1],[3.3,-1.5],[5.6,0]],armAngle:[[0,0],[1.3,-2.5],[3.3,2],[5.6,0]],gazeY:[[0,0],[1.2,.4],[2,.3],[3.2,-.4],[4.8,-.2],[5.6,0]],eyeOpen:[[0,1],[1,.95],[1.9,.6],[3.4,.6],[4.6,.78],[5.6,1]],browY:[[0,0],[1.3,.35],[3.2,-.2],[5.6,0]],browAngle:[[0,0],[1.9,-.4],[4.6,-.35],[5.6,0]]}},doze:{label:"Drowsy",dur:7.2,idle:!0,tracks:{eyeOpen:[[0,1],[1.8,.78],[3.2,.62],[4.5,.55],[4.75,1.1],[5.6,1.05],[7.2,1]],angleY:[[0,0],[1.8,-6],[3.2,-9],[4.5,-17],[4.75,5],[5.6,2],[7.2,0]],angleZ:[[0,0],[2,4],[4.5,10],[4.75,-2],[7.2,0]],angleX:[[0,0],[4.5,-4],[4.75,3],[5.4,-6],[6.2,5],[7.2,0]],bodyAngleZ:[[0,0],[4.5,3],[4.8,-2],[7.2,0]],bodyAngleX:[[0,0],[4.5,2],[4.8,-1.5],[7.2,0]],armAngle:[[0,0],[4.5,3],[4.8,-2],[7.2,0]],handAngle:[[0,0],[4.5,5],[4.8,-1],[7.2,0]],gazeY:[[0,0],[4.5,-.4],[4.75,.2],[7.2,0]],gazeX:[[0,0],[4.8,0],[5.3,-.6],[6.1,.6],[6.8,0]],browY:[[0,0],[4.5,-.35],[4.75,.8],[5.8,.3],[7.2,0]],breath:[[0,0],[1.1,.7],[2.6,0],[3.8,.6],[4.5,.2],[4.8,1.1],[6,.2],[7.2,0]]}},stretch:{label:"Stretch",dur:6.2,idle:!0,tracks:{angleZ:[[0,0],[1.3,-22],[2.3,-21],[3.8,20],[4.8,19],[6.2,0]],angleY:[[0,0],[1.3,5],[2.3,7],[3.1,-3],[3.8,5],[4.8,6],[6.2,0]],angleX:[[0,0],[1.3,-5],[3.8,5],[6.2,0]],bodyAngleZ:[[0,0],[1.3,4],[3.8,-4],[6.2,0]],bodyAngleX:[[0,0],[1.3,-2],[3.8,2],[6.2,0]],armAngle:[[0,0],[1.3,2],[3.8,-2],[6.2,0]],eyeOpen:[[0,1],[.8,.62],[4.9,.62],[5.6,1]],browAngle:[[0,0],[1,-.3],[4.9,-.3],[5.8,0]],breath:[[0,0],[1.3,1.1],[2.3,.9],[3.1,.2],[3.8,1.1],[4.8,.9],[6.2,0]]}},lean:{label:"Peek",dur:4.8,idle:!0,tracks:{bodyAngleX:[[0,0],[.9,6],[3.4,6],[4.4,0]],bodyAngleZ:[[0,0],[.9,-3],[3.4,-3],[4.4,0]],angleX:[[0,0],[.9,9],[2,7],[2.6,10],[3.4,8],[4.4,0]],angleY:[[0,0],[.9,-6],[3.4,-5],[4.4,0]],angleZ:[[0,0],[.9,10],[2.2,12],[3.4,9],[4.4,0]],armAngle:[[0,0],[.9,-3],[3.4,-3],[4.4,0]],handAngle:[[0,0],[.9,3],[3.4,3],[4.4,0]],gazeY:[[0,0],[.6,.45],[3.4,.4],[4.2,0]],gazeX:[[0,0],[1.5,0],[1.8,-.3],[2.3,.2],[2.8,0],[4.2,0]],eyeOpen:[[0,1],[.6,1.1],[3.4,1.08],[4.2,1]],browY:[[0,0],[.6,.45],[3.4,.4],[4.2,0]],browAngle:[[0,0],[.6,-.3],[3.4,-.3],[4.2,0]],blush:[[0,0],[1.2,.25],[3.4,.25],[4.4,0]],breath:[[0,0],[.8,.8],[3.4,.6],[4.4,0],[4.8,.2]]}},hum:{label:"Listen",dur:5.6,idle:!0,tracks:{angleY:[[0,0],[.45,-5],[.9,2],[1.35,-5],[1.8,2],[2.25,-5],[2.7,2],[3.15,-5],[3.6,2],[4.05,-4],[4.8,0]],angleZ:[[0,0],[.9,8],[1.8,-8],[2.7,8],[3.6,-8],[4.6,0]],angleX:[[0,0],[.9,4],[1.8,-4],[2.7,4],[3.6,-4],[4.6,0]],bodyAngleZ:[[0,0],[.9,-3],[1.8,3],[2.7,-3],[3.6,3],[4.6,0]],bodyAngleX:[[0,0],[1.8,2],[3.6,-2],[4.8,0]],handAngle:[[0,0],[.9,3],[1.8,-3],[2.7,3],[3.6,-3],[4.6,0]],fingerTap:[[0,0],[.45,1],[.9,0],[1.35,1],[1.8,0],[2.25,1],[2.7,0],[3.15,1],[3.6,0],[5.6,0]],gazeX:[[0,0],[.9,.3],[1.8,-.3],[2.7,.3],[3.6,-.3],[4.6,0]],eyeOpen:[[0,1],[.4,.72],[4.6,.72],[5.3,1]],eyeSmile:[[0,0],[.4,.55],[4.6,.55],[5.3,0]],blush:[[0,0],[.8,.3],[4.6,.3],[5.6,0]],browY:[[0,0],[.5,.25],[4.6,.25],[5.4,0]],breath:[[0,0],[.9,.9],[1.8,.2],[2.7,.9],[3.6,.2],[4.6,.8],[5.6,0]]}},tap:{label:"Tap",dur:5,idle:!0,tracks:{gazeX:[[0,0],[.3,-.6],[2.2,-.5],[2.5,-.1],[2.8,-.6],[4.2,-.5],[4.7,0]],gazeY:[[0,0],[.3,.55],[4.2,.5],[4.7,0]],angleX:[[0,0],[.8,-11],[2.4,-9],[3,-12],[4.2,-10],[5,0]],angleY:[[0,0],[.8,8],[4.2,7],[5,0]],angleZ:[[0,0],[.8,6],[2.4,4],[3,7],[4.2,5],[5,0]],bodyAngleX:[[0,0],[1,-2],[4.2,-2],[5,0]],handAngle:[[0,0],[.8,3],[4.2,3],[5,0]],fingerTap:[[0,0],[.9,0],[1.05,1],[1.2,0],[1.4,1],[1.55,0],[1.75,1],[1.9,0],[2.6,0],[2.75,1],[2.9,0],[3.1,1],[3.25,0],[5,0]],browY:[[0,0],[.6,.3],[4.2,.25],[5,0]],browAngle:[[0,0],[.6,-.35],[4.2,-.3],[5,0]],eyeOpen:[[0,1],[.6,.9],[4.2,.9],[5,1]],breath:[[0,0],[.8,.7],[2.2,.4],[3.2,.8],[4.4,0],[5,.2]]}},readNote:{label:"Read script",dur:2.6,idle:!0,tracks:{gazeY:[[0,0],[.2,-.85],[1.5,-.8],[1.75,0],[2.6,0]],gazeX:[[0,0],[.2,-.15],[1.5,-.1],[1.75,0]],angleY:[[0,0],[.45,-9],[1.5,-8],[2,1],[2.6,0]],angleZ:[[0,0],[.5,2],[1.6,2],[2.6,0]],eyeOpen:[[0,1],[.3,.78],[1.5,.78],[1.75,1]],breath:[[0,.3],[.8,.5],[1.8,.2],[2.6,.4]]}},waiting:{label:"Fidget",dur:6.4,idle:!0,tracks:{bodyAngleZ:[[0,0],[.9,5],[2.4,4],[3.3,-5],[5.2,-4],[6.4,0]],bodyAngleX:[[0,0],[.9,3],[3.3,-3],[5.2,-2],[6.4,0]],angleZ:[[0,0],[1,-6],[2.4,-4],[3.4,6],[5.2,5],[6.4,0]],angleX:[[0,0],[1.2,-8],[2.2,2],[3.6,12],[5,10],[6.2,0]],angleY:[[0,0],[1.2,-3],[2.2,2],[3.6,-2],[6.2,0]],armAngle:[[0,0],[.9,3],[3.3,-3],[5.2,-2],[6.4,0]],handAngle:[[0,0],[1.2,3],[3.4,-3],[6.4,0]],fingerTap:[[0,0],[4.2,0],[4.35,1],[4.5,0],[4.7,1],[4.85,0],[6.4,0]],gazeX:[[0,0],[.9,-.7],[1.9,-.6],[2.1,0],[2.7,0],[2.9,.8],[5,.7],[5.4,0],[6.4,0]],gazeY:[[0,0],[.9,-.2],[2.1,0],[2.9,.3],[5.4,0]],eyeOpen:[[0,1],[2,1],[2.2,1.06],[2.8,1.05],[3.1,.85],[5.4,.85],[6.2,1]],browAngle:[[0,0],[.9,-.35],[2,-.35],[2.3,0],[3.1,-.4],[5.4,-.35],[6.4,0]],browY:[[0,0],[2.2,.4],[2.8,.35],[3.2,0],[6.4,0]],breath:[[0,.3],[.9,.8],[2,.3],[2.6,.9],[3.4,.2],[4.4,.8],[5.6,0],[6.4,.2]]}},spaceOut:{label:"Daydream",dur:7.4,idle:!0,tracks:{gazeX:[[0,0],[1.4,-.55],[4.8,-.6],[5.6,.1],[7,0]],gazeY:[[0,0],[1.4,.6],[4.8,.55],[5.6,0],[7,0]],angleX:[[0,0],[2,-9],[4.8,-10],[6,2],[7.4,0]],angleY:[[0,0],[2,7],[4.8,8],[6,-2],[7.4,0]],angleZ:[[0,0],[2,9],[4.8,11],[6,2],[7.4,0]],bodyAngleZ:[[0,0],[2.2,3],[4.8,3.5],[6.4,0]],bodyAngleX:[[0,0],[2.2,-2],[4.8,-2],[6.4,0]],handAngle:[[0,0],[2.2,4],[4.8,5],[6.4,0]],armAngle:[[0,0],[2.2,2],[4.8,2],[6.4,0]],eyeOpen:[[0,1],[1.4,.8],[3,.8],[3.35,.56],[3.8,.8],[4.8,.8],[5.6,1.04],[6.4,1]],browY:[[0,0],[1.6,.15],[4.8,.15],[5.6,.35],[6.6,0]],breath:[[0,0],[1.6,.9],[3.4,0],[5,.9],[6.2,.1],[7.4,0]]}}};function kp(e,t){if(t<=e[0][0])return e[0][1];let a=e.length-1;if(t>=e[a][0])return e[a][1];let n=0;for(;t>e[n+1][0];)n++;let[r,i]=e[n],[o,l]=e[n+1],f=d=>d<=0||d>=a?0:(e[d+1][1]-e[d-1][1])/(e[d+1][0]-e[d-1][0]),p=o-r,b=(t-r)/p,c=f(n)*p,g=f(n+1)*p,x=b*b,u=x*b;return(2*u-3*x+1)*i+(u-2*x+b)*c+(-2*u+3*x)*l+(u-x)*g}var dn={a:{open:.9,form:0,label:"\u3042"},i:{open:.5,form:-.85,label:"\u3044"},u:{open:.4,form:.9,label:"\u3046"},e:{open:.62,form:-.4,label:"\u3048"},o:{open:.75,form:.6,label:"\u304A"},n:{open:0,form:null,label:"\u3093"}},Mp={a:"\u3042\u304B\u3055\u305F\u306A\u306F\u307E\u3084\u3089\u308F\u304C\u3056\u3060\u3070\u3071\u3041",i:"\u3044\u304D\u3057\u3061\u306B\u3072\u307F\u308A\u304E\u3058\u3062\u3073\u3074\u3043",u:"\u3046\u304F\u3059\u3064\u306C\u3075\u3080\u3086\u308B\u3050\u305A\u3065\u3076\u3077\u3045\u3094",e:"\u3048\u3051\u305B\u3066\u306D\u3078\u3081\u308C\u3052\u305C\u3067\u3079\u307A\u3047",o:"\u304A\u3053\u305D\u3068\u306E\u307B\u3082\u3088\u308D\u3092\u3054\u305E\u3069\u307C\u307D\u3049"},rs={};for(let[e,t]of Object.entries(Mp))for(let a of t)rs[a]=e;var Sp=new Set([..."\u307E\u307F\u3080\u3081\u3082\u3070\u3073\u3076\u3079\u307C\u3071\u3074\u3077\u307A\u307D"]),Ap=new Set([..."\u3042\u3044\u3046\u3048\u304A\u3041\u3043\u3045\u3047\u3049"]),Ho={\u3083:"a",\u3085:"u",\u3087:"o"},Ep=new Set([..."\u3001\u3002\uFF0C\uFF0E,.\uFF01\uFF1F!? \u3000\u2026"]),Tp=e=>e.replace(/[ァ-ヶ]/g,t=>String.fromCharCode(t.charCodeAt(0)-96));function Lp(e,t=.14){let a=[];for(let n of Tp(e)){let r=a[a.length-1];if(Ho[n]&&r){r.vowel=Ho[n];continue}if(n==="\u30FC"&&r){r.dur+=t;continue}if(n==="\u3063"){a.push({vowel:"n",dur:t*.8,onset:null});continue}if(n==="\u3093"){a.push({vowel:"n",dur:t,onset:null});continue}if(Ep.has(n)){a.push({vowel:"n",dur:t*2.2,onset:null});continue}let i=rs[n];i&&a.push({vowel:i,dur:t,onset:Sp.has(n)?"lips":Ap.has(n)?null:"consonant"})}return a}function Cp(e,t,a=.5){if(a!==.5)return _p(e,t,a);let n=0;for(let r of e){if(t<n+r.dur){let i=(t-n)/r.dur,o=dn[r.vowel],l=r.onset==="lips"?.05:r.onset==="consonant"?.45:1,f=i<.35?l+(1-l)*(i/.35):1;return{open:o.open*f,form:o.form,vowel:r.vowel}}n+=r.dur}return null}function _p(e,t,a){let n=a<.5?(.5-a)*.72:0,r=0,i=0,o=null;for(let l of e){let f=l.vowel;if(l.vowel==="n"?n&&l.dur<=.2&&o?f=o:(i=0,o=null):((!o||i>=n)&&(o=l.vowel,i=0),i+=l.dur,n&&(f=o)),t<r+l.dur){let p=dn[f],b=l.onset==="lips"?.05:l.onset==="consonant"?.45:1,c=a<.5?1-(1-b)*a*2:b*(2-a*2),g=Math.min(l.dur*.35,.05),x=(t-r)/g;return{open:p.open*(x<1?c+(1-c)*x:1),form:p.form,vowel:f}}r+=l.dur}return null}var Or={...Kr,...Jr},Yo={amp:1,stiff:1.8},Pp=/^(angle|bodyAngle|armAngle|handAngle)/,Fp=new Set(["eyeOpen","eyeOpenL","eyeSmileL","eyeSmile","mouthOpen","mouthForm","blush","browY","browAngle"]),Yn=(e,t,a)=>{let n=Math.min(1,Math.max(0,(a-e)/(t-e)));return n*n*(3-2*n)};function Uo(e,t){let a=Math.floor(e),n=e-a,r=o=>{let l=Math.sin((o+t*57.3)*127.1)*43758.5453;return l-Math.floor(l)},i=n*n*(3-2*n);return(r(a)*(1-i)+r(a+1)*i)*2-1}var sa=(e,t)=>Uo(e,t)*.7+Uo(e*2.3,t+9)*.3,Ft=(e,t,a)=>Math.max(t,Math.min(a,e)),is={normal:{label:"Neutral",p:{}},smile:{label:"Smile",p:{eyeOpen:0,eyeSmile:1,blush:.35,browY:.2}},shy:{label:"Blush",p:{eyeOpen:.78,eyeSmile:.5,blush:1,browAngle:-.5,browY:-.1,glance:[.7,.35]}},jito:{label:"Half-lidded",p:{eyeOpen:.5,browY:-.5,browAngle:.6}},surprise:{label:"Surprise",p:{eyeOpen:1.22,browY:1,mouthOpen:.6,mouthForm:.6}},wink:{label:"Wink",p:{eyeOpenL:0,eyeSmileL:1,blush:.3}},happyTalk:{label:"happy",p:{eyeOpen:.8,eyeSmile:.45,blush:.35,browY:.25,mouthForm:-.5}},sadTalk:{label:"sad",p:{eyeOpen:.78,browAngle:-.8,browY:-.2,mouthForm:.3,glance:[0,-.35]}},angryTalk:{label:"angry",p:{eyeOpen:.72,browAngle:.85,browY:-.55,mouthForm:.2}},surprisedTalk:{label:"surprised",p:{eyeOpen:1.18,browY:.9,mouthForm:.9}},relaxedTalk:{label:"relaxed",p:{eyeOpen:.82,eyeSmile:.35,blush:.15,browY:.1}}},Xo={happy:["happyTalk","nod"],sad:["sadTalk","sigh"],angry:["angryTalk","no"],surprised:["surprisedTalk","surprise"],relaxed:["relaxedTalk","sway"],neutral:["normal",null]},Op={gazeX:[260,.9],gazeY:[260,.9],angleX:[55,.72],angleY:[55,.72],angleZ:[45,.75],bodyAngleX:[14,.9],bodyAngleZ:[12,.9],weightShift:[14,.9],armAngle:[20,.85],handAngle:[30,.8]};function Rp(e){let t=(e+.45)%5,a=t<2.5?-.7:.7,n=-a,r=t%2.5;if(r>=.9)return n;let i=r/.9,o=i*i*i*(10+i*(-15+6*i));return a+(n-a)*o}var Ur=class{constructor(t,a=!1,n=null){this.armRig=n,this.armFollow=0,this.armVelocity=0,this.planted=a,this.mode="auto",this.P=Object.fromEntries(jn.map(r=>[r.id,r.def])),this.manual={...this.P},this.cur={...this.P},this.vel=Object.fromEntries(jn.map(r=>[r.id,0])),this.expr="normal",this.exprMix={},this.t=0,this.blink={t:0,start:1.5,double:!1},this.gaze={x:0,y:0,next:0},this.tap={next:4,until:-1},this.pointer=null,this.faceCenter=[...t],this.lipOpen=null,this.lipForm=0,this.speaking=!1,this.voice=0,this.mouth=0,this.vowel="a",this.vowelForm=0,this.lipSync=qo(),this.lipMotion=jo(this.lipSync),this.syllableArmed=!0,this.voicePeak=0,this.voiceTrough=0,this.kana=null,this.lipHold=null,this.emotionUntil=0,this.talkGain=1,this.play=null,this.autoMotion=!0,this.nextAuto=14,this.autoIdle=!0,this.nextIdle=3,this.lastAuto=null,this.onMotion=null}setExpression(t){this.expr=t}hasMotion(t){return t in Or}setVoiceLevel(t){this.voice=Math.min(1,Math.max(0,Number(t)||0))}setLipSync(t){this.lipSync=qo(t,this.lipSync),this.lipMotion=jo(this.lipSync)}setSpeaking(t){t!==this.speaking&&(this.speaking=!!t,t||(this.emotionUntil=this.t+1.2,this.voice=0))}setEmotion(t,{playMotion:a=!0}={}){let n=Xo[t]??Xo.neutral;this.expr=n[0],this.emotionUntil=1/0,n[1]&&a&&this.playMotion(n[1])}speakKana(t,{speed:a,loop:n=!1}={}){this.lipHold=null;let r=Lp(t,a===void 0?.14:1/Ft(Number(a)||7,4,12));this.kana=r.length?{moras:r,t:0,loop:n,duration:r.reduce((i,o)=>i+o.dur,0)}:null}holdMouth(t){this.kana=null,this.lipHold=Object.hasOwn(dn,t)?t:null}stopLipSync(){this.kana=null,this.lipHold=null,this.lipOpen=null,this.mouth=0}getLipSyncState(){return{active:this.kana!==null||this.lipHold!==null,open:this.P.mouthOpen,form:this.P.mouthForm}}speechMouth(t){if(this.kana||this.lipHold){let g;if(this.lipHold?g=dn[this.lipHold]:(this.kana.t+=t,this.kana.loop&&(this.kana.t%=this.kana.duration),g=Cp(this.kana.moras,this.kana.t,this.lipSync.granularity)),!g)return this.kana=null,this.mouth>.01?[this.mouth*=this.lipSync.closeSpeed===.5?.6:Math.exp(-t*this.lipMotion.kanaRelease),this.vowelForm]:null;let x=this.lipMotion.openness===1?g.open:Math.min(1,g.open*this.lipMotion.openness),u=x>this.mouth?1-Math.exp(-t*30):1-Math.exp(-t*this.lipMotion.kanaRelease);return this.mouth+=(x-this.mouth)*u,g.form!==null&&(this.vowelForm=g.form),[this.mouth,this.vowelForm]}let a=this.speaking?this.voice:0,n=1-Math.exp(-t*this.lipMotion.relax);this.voicePeak=a>this.voicePeak?a:this.voicePeak+(a-this.voicePeak)*n,this.voiceTrough=a<this.voiceTrough?a:this.voiceTrough+(a-this.voiceTrough)*n;let r=Math.max(this.voicePeak,.05);if(a<r*this.lipMotion.arm)this.syllableArmed=!0;else if(this.syllableArmed&&a>r*this.lipMotion.trigger&&a>.1){this.syllableArmed=!1;let g=Math.random();this.vowel=g<.4?"a":g<.58?"o":g<.74?"e":g<.88?"i":"u"}let i=this.voicePeak-this.voiceTrough,o=i<r*this.lipMotion.range?1:Math.max(0,(a-this.voiceTrough)/i),l=dn[this.vowel??"a"],f=Math.min(1,Math.pow(a,.7)*1.15)*Math.pow(o,this.lipMotion.risePower),p=this.speaking?Math.min(.95,f)*(.45+.55*l.open/.9):0,b=this.lipMotion.openness===1?p:Math.min(1,p*this.lipMotion.openness),c=b>this.mouth?1-Math.exp(-t*40):1-Math.exp(-t*this.lipMotion.audioRelease);return this.mouth+=(b-this.mouth)*c,this.speaking&&(this.vowelForm=l.form),this.speaking||this.mouth>.01?[this.mouth,this.vowelForm]:null}breathValue(t){this.breathPhase=(this.breathPhase??0)+t/(this.breathPeriod??3.8),this.breathPhase>=1&&(this.breathPhase-=1,this.breathPeriod=3.2+Math.random()*1.4);let a=this.breathPhase;return a<.4?Yn(0,.4,a):a<.88?1-Yn(.4,.88,a):0}playRandom(t){let a=t.filter(n=>n!==this.lastAuto);this.playMotion(a[Math.floor(Math.random()*a.length)])}playMotion(t){this.lastAuto=t,this.play={id:t,t:0},this.onMotion?.(t)}blinkValue(t){let a=this.blink;if(a.t+=t,a.t<a.start)return 1;let n=(a.t-a.start)/.17;return n>=1?(a.double?(a.double=!1,a.start=a.t+.07):(a.start=a.t+1.8+Math.random()*4.2,a.double=Math.random()<.18),1):n<.45?1-n/.45:(n-.45)/.55}update(t){this.t+=t;let a=this.t,n={};for(let u of jn)n[u.id]=u.def;if(this.mode==="manual")Object.assign(n,this.manual);else if(this.mode==="auto"){if(n.angleX=sa(a*.18,1)*10+this.gaze.x*11,n.angleY=sa(a*.15,2)*6-1+this.gaze.y*7,n.angleZ=sa(a*.12,3)*10,n.bodyAngleX=sa(a*.1,4)*5*(this.planted?.35:1),n.bodyAngleZ=sa(a*.09,5)*4*(this.planted?.35:1),n.weightShift=this.planted?Rp(a):.7*Math.sin(a*Math.PI*2/5),n.armAngle=sa(a*.14,6)*5,n.handAngle=sa(a*.21,7)*5,a>this.gaze.next){let u=Math.random();this.gaze.x=u<.45?0:(Math.random()*2-1)*.8,this.gaze.y=u<.45?0:(Math.random()*2-1)*.5,this.gaze.next=a+.8+Math.random()*2.5}if(n.gazeX=this.gaze.x+n.angleX/60,n.gazeY=this.gaze.y+n.angleY/60,a>this.tap.next&&(this.tap.until=a+1.1,this.tap.next=a+5+Math.random()*6),this.speaking){this.nextIdle=Math.max(this.nextIdle,a+2.5),this.nextAuto=Math.max(this.nextAuto,a+6);let u=this.talkGain;this.talkNod=(this.talkNod??0)+(this.voice*7*u-(this.talkNod??0))*Math.min(1,t*6),n.angleY-=this.talkNod,n.angleX+=sa(a*.6,11)*5*u,n.angleZ+=sa(a*.5,12)*4*u}!this.speaking&&a>this.emotionUntil&&(this.expr="normal",this.emotionUntil=1/0),this.speaking||(!this.play&&this.autoMotion&&a>this.nextAuto?(this.playRandom(Object.keys(Kr).filter(u=>u!=="surprise")),this.nextAuto=a+15+Math.random()*10,this.nextIdle=Math.max(this.nextIdle,a+5)):!this.play&&this.autoIdle&&a>this.nextIdle&&(this.playRandom(Object.keys(Jr)),this.nextIdle=a+5+Math.random()*5))}else if(this.mode==="mouse"&&this.pointer){let u=(this.pointer[0]-this.faceCenter[0])/500,d=(this.pointer[1]-this.faceCenter[1])/500;n.angleX=Ft(u*30,-30,30),n.angleY=Ft(-d*30,-30,30),n.angleZ=Ft(-u*d*25,-12,12),n.bodyAngleX=Ft(u*10,-10,10)*.6,n.gazeX=Ft(u*1.4,-1,1),n.gazeY=Ft(-d*1.4,-1,1),n.handAngle=Ft(u*4,-5,5)}this.mode!=="manual"&&(n.breath=this.breathValue(t),a<this.tap.until&&(n.fingerTap=Math.max(0,Math.sin((this.tap.until-a)*Math.PI*3.6))**2));let r=null,i=0;if(this.play){let u=Or[this.play.id];if(this.play.t+=t,this.play.t>=u.dur)this.play=null,this.onMotion?.(null);else{r={};for(let[d,h]of Object.entries(u.tracks))r[d]=kp(h,this.play.t)*(u.idle&&Pp.test(d)?Yo.amp:1);i=Yn(0,.15,this.play.t)*(1-Yn(u.dur-.25,u.dur,this.play.t));for(let[d,h]of Object.entries(r))wp.has(d)?n[d]+=h:d==="breath"?n[d]+=(h-n[d])*i:Fp.has(d)||(n[d]=Math.max(n[d],Math.max(0,h)))}}if(this.mode!=="manual"&&(n.angleY+=n.breath*1.6),this.armRig?.arms&&this.mode!=="manual"){let{arms:u,body:d,legs:h}=this.armRig,m=-n.bodyAngleZ/10*d.maxRoll+(h?h.tilt*(1-(h.spine??.7))*n.weightShift:0),s=Ft(t,0,.05),y=Math.ceil(s*240);for(let S=0;S<y;S++){let $=s/y;this.armVelocity+=(100*(-m*.65-this.armFollow)-18*this.armVelocity)*$,this.armFollow+=this.armVelocity*$}let w=(u.swing??cn.swing)*Math.PI/180,v=u.inward??cn.inward;for(let[S,$]of[["L",1],["R",-1]]){let H=$*this.armFollow,oe=w*(H<0?v:1);n[`armSwing${S}`]=Ft((oe>0?H/oe:0)+(n.breath-.5)*.06,-1,1),n[`elbowBend${S}`]=n.breath*.025}}let o=is[this.expr].p,l=["eyeOpen","eyeOpenL","eyeSmileL","eyeSmile","mouthOpen","mouthForm","blush","browY","browAngle","gx","gy"],f={eyeOpen:o.eyeOpen??1,eyeOpenL:o.eyeOpenL??o.eyeOpen??1,eyeSmileL:o.eyeSmileL??o.eyeSmile??0,eyeSmile:o.eyeSmile??0,mouthOpen:o.mouthOpen??0,mouthForm:o.mouthForm??0,blush:o.blush??0,browY:o.browY??0,browAngle:o.browAngle??0,gx:o.glance?.[0]??0,gy:o.glance?.[1]??0},p=1-Math.exp(-t*9);for(let u of l)this.exprMix[u]===void 0&&(this.exprMix[u]=f[u]),this.exprMix[u]+=(f[u]-this.exprMix[u])*p;let b=this.exprMix,c={};for(let u of jn){let d=u.id;if(this.mode==="manual"&&!r){c[d]=n[d],this.cur[d]=n[d],this.vel[d]=0;continue}let[h,m]=Op[d]??[120,.95];r&&/^angle|^body/.test(d)&&(Or[this.play?.id??""]?.idle?(h*=Yo.stiff,m=.8):/^angle/.test(d)&&(h*=4.5,m=.75));let s=2*Math.sqrt(h)*m;this.vel[d]+=(h*(n[d]-this.cur[d])-s*this.vel[d])*t,this.cur[d]+=this.vel[d]*t,c[d]=this.cur[d]}let g=1;if(this.mode!=="manual"?(g=this.blinkValue(t),c.eyeROpen=b.eyeOpen*g,c.eyeLOpen=b.eyeOpenL*g,c.eyeSmile=b.eyeSmile,c.eyeSmileL=b.eyeSmileL,c.mouthOpen=b.mouthOpen,c.mouthForm=b.mouthForm,c.blush=b.blush,c.browY=b.browY+(c.angleY>0?c.angleY/60:0)-(1-g)*.18,c.browAngle=b.browAngle,c.gazeX=Ft(c.gazeX+b.gx,-1,1),c.gazeY=Ft(c.gazeY+b.gy,-1,1)):c.eyeSmileL=c.eyeSmile,r){let u=(h,m)=>{c[h]+=(m-c[h])*i},d=h=>Math.min(1.3,Math.max(0,h));"eyeOpen"in r&&(u("eyeROpen",d(r.eyeOpen)*g),"eyeOpenL"in r||u("eyeLOpen",d(r.eyeOpen)*g)),"eyeOpenL"in r&&u("eyeLOpen",d(r.eyeOpenL)*g),"eyeSmile"in r&&(u("eyeSmile",r.eyeSmile),"eyeSmileL"in r||u("eyeSmileL",r.eyeSmile)),"eyeSmileL"in r&&u("eyeSmileL",r.eyeSmileL);for(let h of["mouthOpen","mouthForm","blush","browY","browAngle"])h in r&&u(h,h==="mouthOpen"||h==="blush"?Math.max(0,r[h]):r[h])}let x=this.speechMouth(t);return x?(this.lipOpen=x[0],this.lipForm=x[1]):this.lipOpen!==null&&!this.speaking&&!this.kana&&(this.lipOpen=null),this.lipOpen!==null&&(c.mouthOpen=Math.max(c.mouthOpen*.3,this.lipOpen),c.mouthForm=Ft(this.lipForm,-1,1)),this.P=c,c}},Wn={neutral:"normal",smile:"smile",shy:"shy",surprise:"surprise",halfLidded:"jito",angry:"angryTalk",sad:"sadTalk",wink:"wink"},Bp={sad:{pitch:-6,gy:-.45}},sn=(e,t,a)=>Math.max(t,Math.min(a,e)),ln=Object.freeze({eyeOpen:1,eyeOpenL:1,eyeSmile:0,eyeSmileL:0,blush:0,browY:0,browAngle:0,mouthOpen:0,mouthForm:0,gx:0,gy:0,pitch:0});function $p(e,t={}){let a=is[Wn[e]]?.p??{},n=Bp[e]??{},r=e==="neutral"?void 0:t[e]?.mouthOpen;return{eyeOpen:a.eyeOpen??1,eyeOpenL:a.eyeOpenL??a.eyeOpen??1,eyeSmile:a.eyeSmile??0,eyeSmileL:a.eyeSmileL??a.eyeSmile??0,blush:a.blush??0,browY:a.browY??0,browAngle:a.browAngle??0,mouthOpen:r??a.mouthOpen??0,mouthForm:a.mouthForm??0,gx:a.glance?.[0]??0,gy:n.gy??a.glance?.[1]??0,pitch:n.pitch??0}}function zp(e,t){let a={...e};return a.eyeROpen=(e.eyeROpen??1)*t.eyeOpen,a.eyeLOpen=(e.eyeLOpen??1)*t.eyeOpenL,a.eyeSmile=Math.max(e.eyeSmile??0,t.eyeSmile),a.eyeSmileL=Math.max(e.eyeSmileL??e.eyeSmile??0,t.eyeSmileL),a.blush=Math.max(e.blush??0,t.blush),a.browY=sn((e.browY??0)+t.browY,-1,1),a.browAngle=sn((e.browAngle??0)+t.browAngle,-1,1),a.mouthOpen=Math.max(e.mouthOpen??0,t.mouthOpen),t.mouthOpen>(e.mouthOpen??0)&&(a.mouthForm=t.mouthForm),a.gazeX=sn((e.gazeX??0)+t.gx,-1,1),a.gazeY=sn((e.gazeY??0)+t.gy,-1,1),a.angleY=sn((e.angleY??0)+t.pitch,-30,30),a}var Xr=class{name="neutral";mix={...ln};constructor(t={}){this.settings=t}set(t){this.name=Object.hasOwn(Wn,t)?t:"neutral"}get active(){return this.name!=="neutral"||Object.keys(ln).some(t=>Math.abs(this.mix[t]-ln[t])>.001)}apply(t,a){if(!this.active)return this.mix={...ln},t;let n=$p(this.name,this.settings),r=1-Math.exp(-Math.max(0,a)*12);for(let i of Object.keys(ln))this.mix[i]+=(n[i]-this.mix[i])*r;return zp(t,this.mix)}},Go=e=>!!e&&typeof e=="object"&&!Array.isArray(e);function Qr(e){if(!Go(e))throw new TypeError("expressions: expected an object");let t={};for(let[a,n]of Object.entries(e)){if(a==="neutral"||!Object.hasOwn(Wn,a))continue;if(!Go(n))throw new TypeError(`expressions.${a}: expected an object`);let r={},i=n.mouthOpen;if(i!==void 0){if(typeof i!="number"||!Number.isFinite(i)||i<0||i>1)throw new RangeError(`expressions.${a}.mouthOpen: expected 0\u20131`);r.mouthOpen=i}t[a]=r}return t}function Ip(e={},t={}){let a={};for(let n of new Set([...Object.keys(e),...Object.keys(t)]))a[n]={...e[n],...t[n]};return a}var Wo=["ball","low","crease","lash"],Rr=new Map,Br=new Map;async function $r(e){return Br.has(e)||Br.set(e,fetch(e).then(t=>{if(!t.ok)throw new Error(`failed to load ${e}`);return t.json()})),Br.get(e)}function zr(e){if(Rr.has(e))return Rr.get(e);let t=new Promise((a,n)=>{let r=new Image;r.onload=()=>a(r),r.onerror=()=>n(new Error(`failed to load ${e}`)),r.src=e});return Rr.set(e,t),t}function os(e,t){let a=document.createElement("canvas");a.width=e.width,a.height=e.height;let n=a.getContext("2d");n.drawImage(e,0,0);let r=n.getImageData(0,0,a.width,a.height).data,i=new Uint8Array(a.width*a.height);for(let o=0;o<i.length;o++)i[o]=r[o*4+t];return i}var Sa=e=>os(e,3);function Np(e,[t,a,n,r]){let i=document.createElement("canvas");return i.width=n,i.height=r,i.getContext("2d").drawImage(e,t,a,n,r,0,0,n,r),i}function Dp(e,t){let[a,n]=e.t.pivot,r=e.dir,i=e.pts,o=(x,u,d)=>{let h=Math.min(1,Math.max(0,(d-x)/(u-x)));return h*h*(3-2*h)},l=Math.cos(e.phi[0]),f=Math.sin(e.phi[0]),p=Math.cos(e.phi[1]),b=Math.sin(e.phi[1]),c=t.rest,g=t.pos;for(let x=0;x<c.length;x+=2){let u=c[x]-a,d=c[x+1]-n,h=u*r[0]+d*r[1],m=i[0][0]+u*l-d*f,s=i[0][1]+u*f+d*l,y=u-r[0]*e.L1,w=d-r[1]*e.L1,v=i[1][0]+y*p-w*b,S=i[1][1]+y*b+w*p,$=o(e.L1*.55,e.L1*1.35,h);g[x]=m+(v-m)*$,g[x+1]=s+(S-s)*$}}async function qp(e,t){if(!t.assets&&t.assetsBase===void 0)throw new Error("createMeshAvatar requires assets or assetsBase.");let a=t.rig,n=Zl(a),{IMG:r,EYES:i,baseWeights:o,deformBase:l,eyePartY:f,eyePartAlpha:p,handWeights:b,handFrame:c,deformHand:g,TASSELS:x}=n,{Renderer:u,buildGrid:d}=pp(n,a),{Physics:h}=cp(n,a),{Cloth:m}=mp(n,a),s=a.cloth??[],{createSprites:y}=bp(n,a),w=(t.assetsBase??"").replace(/\/?$/,"/"),v=(C,F)=>{if(t.assets){if(!t.assets[C])throw new Error(`Missing project asset: ${C}`);return t.assets[C]}return`${w}${C}${F===void 0?"":`?b=${F}`}`},S=await $r(v("layers.json")),$=[s.length?"base_cloth":"base",...a.hand?["hand"]:[],...x.map(C=>C.name),...s.map(C=>`cloth_${C.name}`),...[0,1].flatMap(C=>Wo.map(F=>`eye${C}_${F}`)),"hairmask"],H=Object.fromEntries(await Promise.all($.map(async C=>[C,await zr(v(`${C}.png`,S.build))])));s.length&&(H.base=H.base_cloth);let oe=os(H.hairmask,0),N=(C,F)=>oe[Math.min(r.h-1,Math.max(0,Math.round(F)))*r.w+Math.min(r.w-1,Math.max(0,Math.round(C)))]/255,Q=new u(e,{padTop:t.padTop??a.view.padTop,padSide:t.padSide??a.view.padSide,fit:t.fit}),L={base:[0,0,r.w,r.h],...S.layers},I=new m,z=C=>{let F=`cloth_${C.name}`,te=d(L[F],a.mesh.clothCell??8,Sa(H[F]),H[F].width);I.attach(C.name,te),Q.addLayer(F,H[F],te)};s.filter(C=>C.behind).forEach(z);let Y=d(L.base,a.mesh.baseCell,Sa(H.base),H.base.width,a.mesh.fine),M=[];for(let C=0;C<Y.rest.length/2;C++){let F=Y.rest[C*2],te=Y.rest[C*2+1];M.push(o(F,te,N(F,te)))}Q.addLayer("base",H.base,Y,{face:!0});let W=[];i.forEach((C,F)=>{for(let te of Wo){let ie=`eye${F}_${te}`,pe=d(L[ie],te==="ball"?a.mesh.eyeBallCell:a.mesh.eyeCell,Sa(H[ie]),H[ie].width),be=[];for(let xe=0;xe<pe.rest.length/2;xe++)be.push(o(pe.rest[xe*2],pe.rest[xe*2+1],0));let ye=Q.addLayer(ie,H[ie],pe,{eyeBall:te==="ball"?F:void 0});W.push({e:C,eye:F,part:te,mesh:pe,W:be,layer:ye})}});let X=null;try{{let C=await $r(v("sprites/sprites.json")),F=Object.fromEntries(await Promise.all(Object.keys(C.layers).map(async te=>[te,await zr(v(`sprites/${te}.png`,C.build))])));X=y(Q,C,F,d,Sa)}}catch(C){console.warn("eye / mouth sprites not loaded:",C)}s.filter(C=>!C.behind).forEach(z);let O=null;try{let C=await $r(v("overlays/overlays.json")),F=Object.fromEntries(await Promise.all(C.overlays.map(async te=>[te.name,await zr(v(`overlays/${te.file}`))])));O=xp(Q,C,F,d,Sa,o,a.mesh.spriteCell,r.w,r.h,Np)}catch(C){t.assets?.["overlays/overlays.json"]&&console.warn("overlay layers not loaded:",C)}let K=x.map(C=>{let F=d(L[C.name],a.mesh.tasselCell,Sa(H[C.name]),H[C.name].width);return Q.addLayer(C.name,H[C.name],F)}),G=a.hand?d(L.hand,a.mesh.handCell,Sa(H.hand),H.hand.width):{rest:[],pos:[]},E=[];for(let C=0;C<G.rest.length/2;C++)E.push(b(G.rest[C*2],G.rest[C*2+1]));a.hand&&Q.addLayer("hand",H.hand,G);let Z=new h,J=new Ur(a.view.gazeCenter??[a.head.cx,a.head.cy],!!a.legs,a.arms?a:null);t.lipSync!==void 0&&J.setLipSync(t.lipSync);let V=new Set;J.onMotion=C=>{for(let F of V)F(C)};let ne={},se=1,ce={},j={},T=new Xr(t.expressions===void 0?void 0:Qr(t.expressions)),_=!0,B=[0,0];function R(C){let F={...J.update(C)};for(let[pe,be]of Object.entries(ne)){let ye=se*(ce[pe]??1);F[pe]=ye===1?be:(F[pe]??0)+(be-(F[pe]??0))*ye}J.lipOpen!==null&&(F.mouthOpen=J.P.mouthOpen,(!t.preserveMouthForm||ne.mouthForm===void 0)&&(F.mouthForm=J.P.mouthForm));let te=T.apply(F,C),ie=_?te:F;return j=ie,ie}function q(C){let F=R(C),te=Z.step(F,C),ie=Y.pos,pe=Y.rest;for(let re=0;re<M.length;re++)l(pe[re*2],pe[re*2+1],M[re],F,te,B),ie[re*2]=B[0],ie[re*2+1]=B[1];let be=(re,ue)=>X?.eyesDrawn[ue]?1:re;for(let re of W){let ue=be(re.eye===0?F.eyeROpen:F.eyeLOpen,re.eye),Le=re.eye===0?F.eyeSmile:F.eyeSmileL??F.eyeSmile;re.layer.alpha=p(re.part,ue,Le);let Me=re.mesh.rest,je=re.mesh.pos;for(let He=0;He<re.W.length;He++){let Be=Me[He*2],tt=Me[He*2+1];l(Be,f(re.e,re.part,Be,tt,ue,Le),re.W[He],F,te,B),je[He*2]=B[0],je[He*2+1]=B[1]}}let ye=X?.update(F,te,C,yp(T.name,J.mode==="manual"?null:J.expr));if(ye)for(let re of W)ye.eyes[re.eye]&&(re.layer.alpha=0);O?.update(F,te,l,B);let xe=G.pos,ve=G.rest,We=c(F);for(let re=0;re<E.length;re++)g(ve[re*2],ve[re*2+1],E[re],F,We,B),xe[re*2]=B[0],xe[re*2+1]=B[1];Z.chains.forEach((re,ue)=>Dp(re,K[ue].mesh)),s.length&&(I.step(F,C,te),I.deform());let Te=a.view.irisTravel??7;Q.draw({angleX:F.angleX,angleY:F.angleY,angleZ:F.angleZ,eyes:[be(F.eyeROpen,0),F.eyeSmile,F.gazeX*Te,-F.gazeY*Te*.6,be(F.eyeLOpen,1),F.eyeSmileL??F.eyeSmile,F.gazeX*Te*.85,-F.gazeY*Te*.6],mouthOpen:ye?.mouthDrawn?0:F.mouthOpen,mouthForm:F.mouthForm,cheek:F.blush,showMesh:!1,originalAlpha:0,joints:[]})}let A=0,k=performance.now(),U=!1,ee=C=>{let F=Math.min(.05,(C-k)/1e3);k=C,q(F),A=requestAnimationFrame(ee)};return t.manual||(A=requestAnimationFrame(ee)),{motions:[...Object.entries(Kr).map(([C,F])=>({id:C,label:F.label,idle:!1})),...Object.entries(Jr).map(([C,F])=>({id:C,label:F.label,idle:!0}))],setParameters(C,F=1,te={}){ne={...C},se=Math.min(1,Math.max(0,Number(F)||0)),ce=Object.fromEntries(Object.entries(te??{}).map(([ie,pe])=>[ie,Math.min(1,Math.max(0,Number(pe)||0))]))},getParameters(){return{...j}},setVoiceLevel(C){J.setVoiceLevel(C)},setLipSync(C){J.setLipSync(C)},setSpeaking(C){J.setSpeaking(C)},setEmotion(C,F){J.setEmotion(C,F)},setExpression(C,{parameters:F=!0}={}){T.set(C),_=F},setOverlays(C){O?.set(C)},getExpression(){return{name:T.name,active:T.active}},setTalkGain(C){J.talkGain=Math.max(0,Number(C)||0)},play(C){J.hasMotion(C)&&J.playMotion(C)},speakKana(C,F){J.speakKana(String(C??""),F)},holdMouth(C){J.holdMouth(C)},stopLipSync(){J.stopLipSync()},getLipSyncState(){return J.getLipSyncState()},setAutoIdle(C){J.autoIdle=!!C},setLighting(C){Q.setLighting(C)},getLightingStats(){return{...Q.lightingStats}},setAutoMotion(C){J.autoMotion=!!C},setSwayGain(C){Z.gain=C,I.gain=C},setClothTuning(C,F){I.setTuning(C,F)},onMotion(C){return V.add(C),()=>V.delete(C)},advance(C,F=60){if(!U)if(C===0)q(0);else for(let te=0;te<Math.round(C*F);te++)q(1/F)},advanceParameters(C){U||R(C)},destroy(){U||(U=!0,cancelAnimationFrame(A),V.clear(),Q.destroy())}}}var ad=Object.keys(Wn);async function jp(e,t){return qp(e,{...t,rig:Vr(t.rig)})}function Vn(e){if(!e||typeof e!="object"||Array.isArray(e))throw new Error("avatar.json: expected an object");let t=e,a=[];t.format!=="mesh-avatar"&&a.push('avatar.json.format: expected "mesh-avatar"'),t.version!==1&&a.push(`avatar.json.version: unsupported version ${JSON.stringify(t.version)??"missing"} (expected 1)`),(typeof t.name!="string"||!t.name.trim())&&a.push("avatar.json.name: expected a non-empty string");let n={format:"mesh-avatar",version:1,name:t.name};for(let r of["author","license","thumbnail","source"])t[r]!==void 0&&(typeof t[r]!="string"?a.push(`avatar.json.${r}: expected a string`):n[r]=t[r]);if(t.studio!==void 0){let r=t.studio;!r||typeof r!="object"||Array.isArray(r)||!("version"in r)||typeof r.version!="string"||!r.version.trim()?a.push("avatar.json.studio.version: expected a non-empty string"):n.studio={version:r.version}}if(t.lipSync!==void 0)try{n.lipSync=Zr(t.lipSync)}catch(r){a.push(`avatar.json.lipSync: ${r instanceof Error?r.message:String(r)}`)}if(t.expressions!==void 0)try{n.expressions=Qr(t.expressions)}catch(r){a.push(`avatar.json.expressions: ${r instanceof Error?r.message:String(r)}`)}if(a.length)throw new Error(a.join(`
`));return n}function Hp(e){return Vn({format:"mesh-avatar",version:1,name:e})}var Un=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Aa=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(a=>typeof a=="number"&&Number.isFinite(a)),Ir=(e,t)=>Object.hasOwn(e,t);function Yp(e){let t=[];function a(x,u=!0){if(!Ir(e,x)){u&&t.push(`${x}: missing file`);return}let d=e[x];if(!(d instanceof Uint8Array)){t.push(`${x}: JSON bytes are required`);return}let h;try{h=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(d))}catch{t.push(`${x}: invalid UTF-8 JSON`);return}if(!Un(h)){t.push(`${x}: expected an object`);return}return h}function n(x,u,d=!0){return x.version===1||d&&x.version===void 0?!0:(t.push(`${u}.version: unsupported version ${JSON.stringify(x.version)??"missing"} (expected 1)`),!1)}function r(x){if(!Ir(e,x)){t.push(`${x}: missing file`);return}let u=e[x],d=u instanceof Uint8Array?u.byteLength:u?.size;(!Number.isSafeInteger(d)||d<=0)&&t.push(`${x}: expected a non-empty file`)}function i(x,u,d,h){if(!Un(x)){t.push(`${u}.layers: expected a layer rectangle map`);return}for(let[m,s]of Object.entries(x)){let y=`${u}.layers.${m}`;if(!/^[A-Za-z0-9_-]+$/.test(m)){t.push(`${y}: expected a safe layer name (letters, digits, hyphens or underscores)`);continue}!Aa(s,4)||!s.every(Number.isInteger)||s[0]<0||s[1]<0||s[2]<=0||s[3]<=0?t.push(`${y}: expected [x, y, width, height] with non-negative integer origins and positive integer dimensions`):h&&(s[0]+s[2]>h[0]||s[1]+s[3]>h[1])&&t.push(`${y}: rectangle must stay inside the image`),r(`${d}/${m}.png`)}return x}function o(x,u){(typeof x.build!="string"||!x.build.trim())&&t.push(`${u}.build: expected a non-empty string`)}let l=a("avatar.json",!1);if(l)try{Vn(l)}catch(x){t.push(x.message)}let f=a("rig.json"),p;if(f&&n(f,"rig.json",!1)){let x=Qo(f);t.push(...x.map(u=>`rig.json: ${u}`)),x.length||(p=f)}r("built/base.png"),r("built/hairmask.png"),p?.cloth?.length&&r("built/base_cloth.png");let b=a("built/layers.json");if(b&&n(b,"built/layers.json")){o(b,"built/layers.json");let x;!Aa(b.size,2)||!b.size.every(d=>Number.isInteger(d)&&d>0)?t.push("built/layers.json.size: expected [width, height] with positive integer dimensions"):(x=b.size,p&&(x[0]!==p.image.width||x[1]!==p.image.height)&&t.push("built/layers.json.size: must match rig.json.image"));let u=i(b.layers,"built/layers.json","built",x);if(p&&u){let d=[...p.eyes.flatMap((h,m)=>["ball","low","crease","lash"].map(s=>`eye${m}_${s}`)),...p.hand?["hand"]:[],...(p.accessories??[]).map(h=>h.name),...(p.cloth??[]).map(h=>`cloth_${h.name}`)];for(let h of d)Ir(u,h)||t.push(`built/layers.json.layers.${h}: missing required layer`)}!Array.isArray(b.eyes)||b.eyes.length!==2?t.push("built/layers.json.eyes: expected two eye curves"):b.eyes.forEach((d,h)=>{let m=`built/layers.json.eyes[${h}]`;if(!Un(d)){t.push(`${m}: expected an object`);return}Aa([d.x0,d.x1],2)&&d.x0<d.x1||t.push(`${m}: expected finite x0 < x1`);for(let s of["top","bot"])Aa(d[s],24)||t.push(`${m}.${s}: expected 24 finite numbers`);if(Aa(d.top,24)&&Aa(d.bot,24)&&d.top.some((s,y)=>s>d.bot[y])&&t.push(`${m}.top: must not exceed bottom curve`),p)for(let s of["x0","x1","top","bot"]){let y=d[s],w=p.eyes[h][s];(Array.isArray(w)?Aa(y,w.length)&&y.every((v,S)=>v===w[S]):y===w)||t.push(`${m}.${s}: must match rig.json.eyes[${h}].${s}`)}})}let c=a("built/sprites/sprites.json",!1);c&&n(c,"built/sprites/sprites.json")&&(o(c,"built/sprites/sprites.json"),i(c.layers,"built/sprites/sprites.json","built/sprites",p?[p.image.width,p.image.height]:void 0));let g=a("built/overlays/overlays.json",!1);if(g&&n(g,"built/overlays/overlays.json"))if(!Array.isArray(g.overlays))t.push("built/overlays/overlays.json.overlays: expected an array");else{let x=new Set;for(let[u,d]of g.overlays.entries()){let h=`built/overlays/overlays.json.overlays[${u}]`;if(!Un(d)||typeof d.name!="string"||!/^[A-Za-z0-9_-]+$/.test(d.name)||typeof d.file!="string"||!/^[A-Za-z0-9_-]+\.png$/.test(d.file)){t.push(`${h}: expected { name, file } with safe names`);continue}x.has(d.name)&&t.push(`${h}.name: duplicate overlay name`),x.add(d.name),r(`built/overlays/${d.file}`)}}return t}var Rt=Uint8Array,Ua=Uint16Array,Up=Int32Array,ss=new Rt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ls=new Rt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Xp=new Rt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ps=function(e,t){for(var a=new Ua(31),n=0;n<31;++n)a[n]=t+=1<<e[n-1];for(var r=new Up(a[30]),n=1;n<30;++n)for(var i=a[n];i<a[n+1];++i)r[i]=i-a[n]<<5|n;return{b:a,r}},cs=ps(ss,2),ds=cs.b,Gp=cs.r;ds[28]=258,Gp[258]=28;var gs=ps(ls,0),Wp=gs.b,nd=gs.r,Gr=new Ua(32768);for(Re=0;Re<32768;++Re)la=(Re&43690)>>1|(Re&21845)<<1,la=(la&52428)>>2|(la&13107)<<2,la=(la&61680)>>4|(la&3855)<<4,Gr[Re]=((la&65280)>>8|(la&255)<<8)>>1;var la,Re,gn=(function(e,t,a){for(var n=e.length,r=0,i=new Ua(t);r<n;++r)e[r]&&++i[e[r]-1];var o=new Ua(t);for(r=1;r<t;++r)o[r]=o[r-1]+i[r-1]<<1;var l;if(a){l=new Ua(1<<t);var f=15-t;for(r=0;r<n;++r)if(e[r])for(var p=r<<4|e[r],b=t-e[r],c=o[e[r]-1]++<<b,g=c|(1<<b)-1;c<=g;++c)l[Gr[c]>>f]=p}else for(l=new Ua(n),r=0;r<n;++r)e[r]&&(l[r]=Gr[o[e[r]-1]++]>>15-e[r]);return l}),un=new Rt(288);for(Re=0;Re<144;++Re)un[Re]=8;var Re;for(Re=144;Re<256;++Re)un[Re]=9;var Re;for(Re=256;Re<280;++Re)un[Re]=7;var Re;for(Re=280;Re<288;++Re)un[Re]=8;var Re,us=new Rt(32);for(Re=0;Re<32;++Re)us[Re]=5;var Re;var Vp=gn(un,9,1);var Zp=gn(us,5,1),Nr=function(e){for(var t=e[0],a=1;a<e.length;++a)e[a]>t&&(t=e[a]);return t},Ut=function(e,t,a){var n=t/8|0;return(e[n]|e[n+1]<<8)>>(t&7)&a},Dr=function(e,t){var a=t/8|0;return(e[a]|e[a+1]<<8|e[a+2]<<16)>>(t&7)},Kp=function(e){return(e+7)/8|0},ei=function(e,t,a){return(t==null||t<0)&&(t=0),(a==null||a>e.length)&&(a=e.length),new Rt(e.subarray(t,a))},Jp=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Ot=function(e,t,a){var n=new Error(t||Jp[e]);if(n.code=e,Error.captureStackTrace&&Error.captureStackTrace(n,Ot),!a)throw n;return n},Qp=function(e,t,a,n){var r=e.length,i=n?n.length:0;if(!r||t.f&&!t.l)return a||new Rt(0);var o=!a,l=o||t.i!=2,f=t.i;o&&(a=new Rt(r*3));var p=function(_){var B=a.length;if(_>B){var R=new Rt(Math.max(B*2,_));R.set(a),a=R}},b=t.f||0,c=t.p||0,g=t.b||0,x=t.l,u=t.d,d=t.m,h=t.n,m=r*8;do{if(!x){b=Ut(e,c,1);var s=Ut(e,c+1,3);if(c+=3,s)if(s==1)x=Vp,u=Zp,d=9,h=5;else if(s==2){var y=Ut(e,c,31)+257,w=Ut(e,c+10,15)+4,v=y+Ut(e,c+5,31)+1;c+=14;for(var S=new Rt(v),$=new Rt(19),H=0;H<w;++H)$[Xp[H]]=Ut(e,c+H*3,7);c+=w*3;for(var oe=Nr($),N=(1<<oe)-1,Q=gn($,oe,1),H=0;H<v;){var L=Q[Ut(e,c,N)];c+=L&15;var I=L>>4;if(I<16)S[H++]=I;else{var z=0,Y=0;for(I==16?(Y=3+Ut(e,c,3),c+=2,z=S[H-1]):I==17?(Y=3+Ut(e,c,7),c+=3):I==18&&(Y=11+Ut(e,c,127),c+=7);Y--;)S[H++]=z}}var M=S.subarray(0,y),W=S.subarray(y);d=Nr(M),h=Nr(W),x=gn(M,d,1),u=gn(W,h,1)}else Ot(1);else{var I=Kp(c)+4,X=e[I-4]|e[I-3]<<8,O=I+X;if(O>r){f&&Ot(0);break}l&&p(g+X),a.set(e.subarray(I,O),g),t.b=g+=X,t.p=c=O*8,t.f=b;continue}if(c>m){f&&Ot(0);break}}l&&p(g+131072);for(var K=(1<<d)-1,G=(1<<h)-1,E=c;;E=c){var z=x[Dr(e,c)&K],Z=z>>4;if(c+=z&15,c>m){f&&Ot(0);break}if(z||Ot(2),Z<256)a[g++]=Z;else if(Z==256){E=c,x=null;break}else{var J=Z-254;if(Z>264){var H=Z-257,V=ss[H];J=Ut(e,c,(1<<V)-1)+ds[H],c+=V}var ne=u[Dr(e,c)&G],se=ne>>4;ne||Ot(3),c+=ne&15;var W=Wp[se];if(se>3){var V=ls[se];W+=Dr(e,c)&(1<<V)-1,c+=V}if(c>m){f&&Ot(0);break}l&&p(g+131072);var ce=g+J;if(g<W){var j=i-W,T=Math.min(W,ce);for(j+g<0&&Ot(3);g<T;++g)a[g]=n[j+g]}for(;g<ce;++g)a[g]=a[g-W]}}t.l=x,t.p=E,t.b=g,t.f=b,x&&(b=1,t.m=d,t.d=u,t.n=h)}while(!b);return g!=a.length&&o?ei(a,0,g):a.subarray(0,g)};var ec=new Rt(0);var ta=function(e,t){return e[t]|e[t+1]<<8},It=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},qr=function(e,t){return It(e,t)+It(e,t+4)*4294967296};function tc(e,t){return Qp(e,{i:2},t&&t.out,t&&t.dictionary)}var Wr=typeof TextDecoder<"u"&&new TextDecoder,ac=0;try{Wr.decode(ec,{stream:!0}),ac=1}catch{}var nc=function(e){for(var t="",a=0;;){var n=e[a++],r=(n>127)+(n>223)+(n>239);if(a+r>e.length)return{s:t,r:ei(e,a-1)};r?r==3?(n=((n&15)<<18|(e[a++]&63)<<12|(e[a++]&63)<<6|e[a++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):r&1?t+=String.fromCharCode((n&31)<<6|e[a++]&63):t+=String.fromCharCode((n&15)<<12|(e[a++]&63)<<6|e[a++]&63):t+=String.fromCharCode(n)}};function rc(e,t){if(t){for(var a="",n=0;n<e.length;n+=16384)a+=String.fromCharCode.apply(null,e.subarray(n,n+16384));return a}else{if(Wr)return Wr.decode(e);var r=nc(e),i=r.s,a=r.r;return a.length&&Ot(8),i}}var ic=function(e,t){return t+30+ta(e,t+26)+ta(e,t+28)},oc=function(e,t,a){var n=ta(e,t+28),r=ta(e,t+30),i=rc(e.subarray(t+46,t+46+n),!(ta(e,t+8)&2048)),o=t+46+n,l=sc(e,o,r,a,It(e,t+20),It(e,t+24),It(e,t+42)),f=l[0],p=l[1],b=l[2];return[ta(e,t+10),f,p,i,o+r+ta(e,t+32),b]},sc=function(e,t,a,n,r,i,o){var l=r==4294967295,f=i==4294967295,p=o==4294967295,b=t+a,c=l+f+p;if(n&&c){for(;t+4<b;t+=4+ta(e,t+2))if(ta(e,t)==1)return[l?qr(e,t+4+8*f):r,f?qr(e,t+4):i,p?qr(e,t+4+8*(f+l)):o,1];n<2&&Ot(13)}return[r,i,o,0]};function lc(e,t){for(var a={},n=e.length-22;It(e,n)!=101010256;--n)(!n||e.length-n>65558)&&Ot(13);var r=ta(e,n+8);if(!r)return{};var i=It(e,n+16),o=It(e,n-20)==117853008;if(o){var l=It(e,n-12);o=It(e,l)==101075792,o&&(r=It(e,l+32),i=It(e,l+48))}for(var f=t&&t.filter,p=0;p<r;++p){var b=oc(e,i,o),c=b[0],g=b[1],x=b[2],u=b[3],d=b[4],h=b[5],m=ic(e,h);i=d,(!f||f({name:u,size:g,originalSize:x,compression:c}))&&(c?c==8?a[u]=tc(e.subarray(m,m+g),{out:new Rt(x)}):Ot(14,"unknown compression type "+c):a[u]=ei(e,m,m+g))}return a}var Vo=200,Zo=64*1024*1024,Ko=new TextDecoder("utf-8",{fatal:!0});function fs(e){if(!e||e.startsWith("/")||/^[A-Za-z]:/.test(e)||e.includes("\\")||e.includes("\0")||e.split("/").includes(".."))throw new Error(`ZIP entry ${JSON.stringify(e)}: path must be relative, without .. or backslashes`)}function pc(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),a=(g="(archive)")=>{throw new Error(`ZIP entry ${JSON.stringify(g)}: invalid or truncated ZIP`)},n=g=>g>=0&&g+2<=e.length?t.getUint16(g,!0):a(),r=g=>g>=0&&g+4<=e.length?t.getUint32(g,!0):a(),i=e.length-22;for(;i>=Math.max(0,e.length-65557)&&!(r(i)===101010256&&i+22+n(i+20)===e.length);i--);(i<0||i<e.length-65557)&&a(),(n(i+4)||n(i+6)||n(i+8)!==n(i+10))&&a();let o=n(i+10),l=r(i+16),f=l+r(i+12);f!==i&&a();let p=[],b=new Set,c=l;for(let g=0;g<o;g++){(c+46>f||r(c)!==33639248)&&a();let x=n(c+28),u=c+46+x+n(c+30)+n(c+32);u>f&&a();let d;try{d=Ko.decode(e.subarray(c+46,c+46+x))}catch{throw new Error("ZIP entry (invalid UTF-8 name): invalid filename")}if(fs(d),g>=Vo)throw new Error(`ZIP entry ${JSON.stringify(d)}: more than ${Vo} entries`);if(b.has(d))throw new Error(`ZIP entry ${JSON.stringify(d)}: duplicate entry`);b.add(d);let h=r(c+24),m=r(c+20),s=r(c+42);if(h>Zo||m>Zo)throw new Error(`ZIP entry ${JSON.stringify(d)}: exceeds 64 MB`);if(n(c+10)!==0)throw new Error(`ZIP entry ${JSON.stringify(d)}: expected stored compression (method 0)`);if(n(c+8)&1)throw new Error(`ZIP entry ${JSON.stringify(d)}: encrypted entries are not supported`);(m!==h||s+30>l||r(s)!==67324752)&&a(d);let y=s+30+n(s+26)+n(s+28);(y+h>l||n(s+8)!==0||n(s+6)!==n(c+8))&&a(d);let w;try{w=Ko.decode(e.subarray(s+30,s+30+n(s+26)))}catch{a(d)}w!==d&&a(d),p.push({name:d,offset:s,start:y,size:h,central:c}),c=u}return c!==f&&a(),{files:p}}function cc(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),a=pc(t),n=lc(t,{filter:i=>i.name!=="__proto__"}),r=Object.create(null);for(let i of a.files){let o=i.name==="__proto__"?t.slice(i.start,i.start+i.size):n[i.name];if(!(o instanceof Uint8Array)||o.length!==i.size)throw new Error(`ZIP entry ${JSON.stringify(i.name)}: invalid size`);r[i.name]=o}return r}var dc=e=>JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(e));function Ya(e,t){try{return dc(e)}catch{throw new Error(`${t}: invalid UTF-8 JSON`)}}function hs(e,t,a,n){return["layers.json","base.png","hairmask.png",...n?.cloth?.length?["base_cloth.png"]:[],...Object.keys(e?.layers??{}).map(r=>`${r}.png`),...t?["sprites/sprites.json",...Object.keys(t.layers??{}).map(r=>`sprites/${r}.png`)]:[],...a?["overlays/overlays.json",...(Array.isArray(a.overlays)?a.overlays:[]).flatMap(r=>typeof r?.file=="string"?[`overlays/${r.file}`]:[])]:[]]}function ms(e){let t=Yp(e);if(t.length)throw new Error(t.join(`
`))}function bs(e){return!!e&&typeof e=="object"&&"manifest"in e&&"rig"in e&&"assets"in e&&"release"in e}function jr(e){let t=cc(e);if(!Object.hasOwn(t,"avatar.json"))throw new Error("avatar.json: missing file in .mavatar archive");ms(t);let a=Vn(Ya(t["avatar.json"],"avatar.json")),n=Vr(Ya(t["rig.json"],"rig.json")),r=t["built/overlays/overlays.json"]?Ya(t["built/overlays/overlays.json"],"built/overlays/overlays.json"):void 0,i=hs(Ya(t["built/layers.json"],"built/layers.json"),t["built/sprites/sprites.json"]?Ya(t["built/sprites/sprites.json"],"built/sprites/sprites.json"):void 0,r,n),o={},l=[],f=()=>{l.splice(0).forEach(p=>URL.revokeObjectURL(p))};try{for(let p of new Set(i)){let b=URL.createObjectURL(new Blob([new Uint8Array(t[`built/${p}`])],{type:p.endsWith(".json")?"application/json":"image/png"}));l.push(b),o[p]=b}}catch(p){throw f(),p}return{manifest:a,rig:n,assets:o,release:f}}async function gc(e,t={}){if(bs(e))return e;if(e instanceof Blob)return jr(await e.arrayBuffer());if(e instanceof ArrayBuffer||e instanceof Uint8Array)return jr(e);let a=new URL(e,typeof location>"u"?void 0:location.href);if(/\.mavatar$/i.test(a.pathname)){let h=await fetch(a);if(!h.ok)throw new Error(`.mavatar: could not load (${h.status})`);return jr(await h.arrayBuffer())}a.pathname.endsWith("/")||(a.pathname+="/");let n=h=>{let m=new URL(a);return m.pathname+=h.split("/").map(encodeURIComponent).join("/"),t.version!==void 0&&m.searchParams.set("v",String(t.version)),m.href},r={};async function i(h,m=!1){let s=await fetch(n(h));if(m&&(s.status===404||s.ok&&s.headers.get("content-type")?.includes("text/html")))return;if(!s.ok)throw new Error(`${h}: could not load (${s.status})`);let y=new Uint8Array(await s.arrayBuffer());return r[h]=y,Ya(y,h)}let o=t.rigFile??"rig.json";fs(o);let[l,f,p,b,c]=await Promise.all([i(o),i("built/layers.json"),i("avatar.json",!0),i("built/sprites/sprites.json",!0),i("built/overlays/overlays.json",!0)]);Array.isArray(l?.eyes)&&Array.isArray(f?.eyes)&&(l.eyes=l.eyes.map((h,m)=>{if(!h||typeof h!="object")return h;let s={...h};for(let y of["x0","x1","top","bot"])s[y]===void 0&&(s[y]=f.eyes[m]?.[y]);return s})),r["rig.json"]=new TextEncoder().encode(JSON.stringify(l));let g=hs(f,b,c,l);for(let h of g)h.endsWith(".png")&&(r[`built/${h}`]={size:1});ms(r);let x=Vr(l),u=Object.fromEntries(g.map(h=>[h,n(`built/${h}`)])),d=decodeURIComponent(a.pathname.split("/").filter(Boolean).at(-1)??"Avatar");return{manifest:p===void 0?Hp(d):Vn(p),rig:x,assets:u,release(){}}}async function ys(e,t,a={}){let n=!bs(t),r=await gc(t);try{let i=a.lipSync===void 0?r.manifest.lipSync:{...r.manifest.lipSync,...Zr(a.lipSync)},o=a.expressions===void 0?r.manifest.expressions:Ip(r.manifest.expressions,Qr(a.expressions)),l=await jp(e,{...a,...i===void 0?{}:{lipSync:i},...o===void 0?{}:{expressions:o},rig:r.rig,assets:r.assets}),f=l.destroy.bind(l),p=!1;return Object.assign(l,{package:r,destroy(){if(!p){p=!0;try{f()}finally{n&&r.release()}}}})}catch(i){throw n&&r.release(),i}}var ti=Object.freeze(["default","sakura","cyber","moonlight"]),vs=Object.freeze({"grab-nape-squint.webp":"grab_nape","grab-nape.webp":"grab_nape","idle.webp":"idle","idle-2.webp":"idle","idle-3.webp":"idle","hum.webp":"idle","thinking.webp":"thinking","asking.webp":"thinking","writing.webp":"working","typing-bongo.webp":"working","reading.webp":"working","running.webp":"working","searching.webp":"working","delegating.webp":"working","listening.webp":"working","compact.webp":"working","happy.webp":"happy","pat.webp":"happy","puffed.webp":"happy","coaxed.webp":"happy","forgiven.webp":"happy","proud.webp":"happy","surprised.webp":"happy","stretch.webp":"stretch","sulk.webp":"sulk","tired.webp":"sulk","sleeping.webp":"sleeping"}),xs=Object.freeze({idle:"idle",bored:"idle",thinking:"thinking",planning:"thinking",writing:"working",coding:"working",working:"working",reading:"working",terminal:"working",searching:"working",browser:"working",delegating:"working",listening:"working",happy:"happy",pat:"happy",puffed:"happy",coaxed:"happy",forgiven:"happy",proud:"happy",praising:"happy",surprised:"happy",stretch:"stretch",sulk:"sulk",tired:"sulk",sleeping:"sleeping",grab_nape:"grab_nape"}),od=Object.freeze({idle:"open",working:"open",thinking:"open",happy:"smile",stretch:"closed_then_open",sulk:"open",sleeping:"closed",grab_nape:"squint_baked"});function ws(e,{isDragging:t=!1,headpat:a=!1,isPeeking:n=!1,isTyping:r=!1,isWalking:i=!1,hasOverrideSprite:o=!1,overrideSprite:l=""}={}){if(n||i)return null;if(t)return"grab_nape";if(a)return"happy";if(r)return"working";if(o&&l){let p=String(l).toLowerCase();return Object.prototype.hasOwnProperty.call(vs,p)?vs[p]:null}let f=String(e||"idle").toLowerCase();return Object.prototype.hasOwnProperty.call(xs,f)?xs[f]:null}function uc(e){return!Number.isFinite(e)||e<0||e>=.16?1:e<.02?1-e/.02*.85:e<.12?0:.35+(e-.12)/.04*.65}var Zn=new Map;async function fc(e){if(Zn.has(e))return Zn.get(e);let t=fetch(e).then(a=>{if(!a.ok)throw new Error(`Failed to fetch ${e} (${a.status})`);return a.arrayBuffer()}).catch(a=>{throw Zn.delete(e),a});return Zn.set(e,t),t}function me(e,t,a){return Math.max(t,Math.min(a,e))}var Xt=Object.freeze({codingBreathPeriodSec:3.8,workingBreathPeriodSec:3.9,thinkingBreathPeriodSec:4.2,eyeScanLinePeriodSec:3.4,nodPeriodSec:5,nodDurationSec:1.1,nodPitchDeg:1.5,nodTiltDeg:1.25});function ai(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function hc(e,{activity:t="reading",smoothX:a=0,smoothY:n=0,blinkVal:r=1}={}){let i=String(t||"reading").toLowerCase(),o=i==="thinking"||i==="planning",l=i==="writing"||i==="coding"||i==="working",f=i==="reading"||i==="searching"||i==="browser",p=o?Xt.thinkingBreathPeriodSec:l?Xt.codingBreathPeriodSec:Xt.workingBreathPeriodSec,b=.5+.5*Math.sin(e*Math.PI*2/p),c=Xt.nodPeriodSec,g=Math.floor(e/c),x=e-g*c,u=0;if(x>=.4&&x<=.4+Xt.nodDurationSec){let s=Math.sin((x-.4)/Xt.nodDurationSec*Math.PI);u=s*s}let d=g%2===0?1:-1,h=-Xt.nodPitchDeg*u,m=Xt.nodTiltDeg*u*d;if(l)return{eyeOpen:r,breathPeriodSec:p,breath:b,angleX:me(a*2.2+Math.sin(e*.42)*.75,-7,7),angleY:me(-2.4-n*1.1+b*.45+h,-8,4),angleZ:me(Math.sin(e*.3)*.35+m*.75,-5,5),bodyAngleX:me(a*.45,-1.5,1.5),bodyAngleZ:me(Math.sin(e*.25)*.22+m*.12,-1.5,1.5),gazeX:me(Math.sin(e*.55)*.14+a*.18,-.55,.55),gazeY:me(-.24-n*.1+Math.cos(e*.45)*.025,-.5,.2),armSwingL:.015*b,armSwingR:.015*b,elbowBendL:.14,elbowBendR:.14};if(o)return{eyeOpen:r,breathPeriodSec:p,breath:b,angleX:me(-3.8+a*4.2+Math.sin(e*.45)*.8,-10,10),angleY:me(2.6-n*2.2+b*.7+h*.65,-8,10),angleZ:me(-4.2+Math.sin(e*.38)*.7+m*.85,-9,9),bodyAngleX:me(a*1.1+Math.sin(e*.35)*.4,-3,3),bodyAngleZ:me(Math.sin(e*.35)*.55+m*.25,-3,3),gazeX:me(-.34+a*.22+Math.sin(e*.45)*.09,-.75,.75),gazeY:me(.26-n*.16+Math.cos(e*.35)*.05,-.4,.75),armSwingL:.02*b,armSwingR:.02*b,elbowBendL:.08,elbowBendR:.08};if(f){let s=Xt.eyeScanLinePeriodSec,y=Math.floor(e/s),w=(e-y*s)/s,v=w<.8?-.44+ai(w/.8)*.88:.44-ai((w-.8)/.2)*.88,S=y%3*.06,$=(y+1)%3*.06,H=w>=.8?ai((w-.8)/.2):0,oe=-.16-(S+($-S)*H);return{eyeOpen:r,breathPeriodSec:p,breath:b,angleX:me(a*2.6+v*1.6,-8,8),angleY:me(-1.8-n*1.4+b*.55+h,-8,6),angleZ:me(Math.sin(e*.32)*.5+m,-6,6),bodyAngleX:me(a*.8+Math.sin(e*.28)*.35,-2.5,2.5),bodyAngleZ:me(Math.sin(e*.28)*.4+m*.2,-2.5,2.5),gazeX:me(v+a*.16,-.75,.75),gazeY:me(oe-n*.1,-.55,.35),armSwingL:.03*b,armSwingR:.03*b,elbowBendL:.12,elbowBendR:.12}}return{eyeOpen:r,breathPeriodSec:p,breath:b,angleX:me(a*3+Math.sin(e*.42)*1.1,-9,9),angleY:me(-1.5-n*1.6+b*.6+h,-8,6),angleZ:me(Math.sin(e*.36)*.55+m,-6,6),bodyAngleX:me(a*.9+Math.sin(e*.3)*.4,-2.5,2.5),bodyAngleZ:me(Math.sin(e*.3)*.45+m*.2,-2.5,2.5),gazeX:me(Math.sin(e*.48)*.16+a*.22,-.65,.65),gazeY:me(-.14-n*.14,-.5,.35),armSwingL:.03*b,armSwingR:.03*b,elbowBendL:.1,elbowBendR:.1}}function Kn(e){if(!e)return;let t=Math.min(2,window.devicePixelRatio||1),a=e.parentElement,n=e.clientWidth||a?.clientWidth||175,r=e.clientHeight||a?.clientHeight||202,i=Math.max(1,Math.round(n*t)),o=Math.max(1,Math.round(r*t));(e.width!==i||e.height!==o)&&(e.width=i,e.height=o)}function ks({canvas:e,grabCanvas:t=null,mavatarBaseUrl:a="/mavatar",resolveMavatarBytes:n=null,initialSkin:r="default",onReady:i=null,onFallback:o=null}={}){let l=e,f=t||(()=>{let V=document.createElement("canvas");return V.className="gp-mavatar-canvas gp-mavatar-grab",V.setAttribute("data-variant","grab_nape"),V.setAttribute("aria-hidden","true"),l&&l.parentElement&&l.parentElement.appendChild(V),V})();f.setAttribute("data-variant","grab_nape");let p=null,b=null,c=ti.includes(r)?r:"default",g="idle",x="reading",u=0,d=!1,h=!1,m=!1,s=null,y=0,w=0,v=0,S=0,$=0,H=0,oe=0,N=0,Q=0,L=0,I=2.6,z=-10,Y=0;function M(V=performance.now()){return Y>V&&g!=="grab_nape"&&g!=="sleeping"&&g!=="stretch"}function W(V){p&&(V==="happy"||M()?p.setExpression("smile"):p.setExpression("neutral"))}function X(){let V=d&&g!=="grab_nape"&&!!p,ne=d&&g==="grab_nape"&&!!b;l&&l.classList.toggle("is-active",V),f&&(l&&l.parentElement&&f.parentElement!==l.parentElement&&l.parentElement.appendChild(f),f.classList.toggle("is-active",ne))}function O(V){if(N=0,h||!d||document.hidden)return;let ne=Q?me((V-Q)/1e3,.004,.05):1/60;Q=V,L+=ne;let se=1-Math.exp(-ne*8.5);if(S+=(w-S)*se,$+=(v-$)*se,g==="grab_nape"&&b){Kn(f);let re=L,ue=Math.sin(re*4.4),Le=Math.sin(re*5.8),Me=me(H/520,-1.25,1.25),je=.5+.5*Math.sin(re*Math.PI*2*.45);b.setExpression("neutral"),b.setParameters({angleX:me(-Me*14+ue*5.5,-24,24),angleY:me(-5+Math.sin(re*3.6)*3.2,-12,8),angleZ:me(-oe*.65+ue*7.5,-24,24),bodyAngleX:me(-Me*8.2+ue*2.2,-10,10),bodyAngleZ:me(-oe*.58-Me*3+ue*5.5,-10,10),gazeX:0,gazeY:0,eyeLOpen:1,eyeROpen:1,eyeSmile:0,eyeSmileL:0,armSwingL:me(.42+Le*.55-Me*.45,-1,1),armSwingR:me(.42-Le*.55+Me*.45,-1,1),elbowBendL:me(.32+.24*Math.sin(re*5.8),0,1),elbowBendR:me(.32+.24*Math.cos(re*5.8),0,1),breath:je},1),b.advance(ne,1/ne),N=requestAnimationFrame(O);return}if(!p)return;Kn(l);let ce=M(),j=ce?"happy":g;W(j),(j==="idle"||j==="working"||j==="thinking"||j==="sulk"||j==="stretch"&&L-u>=2.05)&&L>=I&&(z=L,I=L+3.2+(Math.sin(L*12.9898)*.5+.5)*2.4);let _=uc(L-z),B=j==="sleeping"?.22:j==="thinking"?1/Xt.thinkingBreathPeriodSec:j==="working"?1/Xt.workingBreathPeriodSec:.31,R=.5+.5*Math.sin(L*Math.PI*2*B),q=0,A=0,k=0,U=0,ee=0,C=0,F=0,te=1,ie=0,pe=0,be=0,ye=0,xe=0,ve=0,We=0,Te=0;if(j==="sleeping")te=0,q=Math.sin(L*.5)*2,A=-6.5+R*2.6,k=5.5+Math.sin(L*.4)*1.4,ee=1.5;else if(j==="working"||j==="thinking"){let re=hc(L,{activity:j==="thinking"?"thinking":x,smoothX:S,smoothY:$,blinkVal:_});te=re.eyeOpen,R=re.breath,q=re.angleX,A=re.angleY,k=re.angleZ,U=re.bodyAngleX,ee=re.bodyAngleZ,C=re.gazeX,F=re.gazeY,xe=re.armSwingL,ve=re.armSwingR,We=re.elbowBendL,Te=re.elbowBendR}else if(j==="happy")te=0,ie=1,pe=ce?.68:.45,be=.22,q=me(Math.sin(L*3.8)*8.5+S*5,-18,18),A=me(Math.abs(Math.sin(L*4.4))*5.5+R*1.5,-8,15),k=me(Math.sin(L*3.8)*7.8,-13,13),U=me(Math.sin(L*3.8)*2.8,-6,6),ee=me(Math.sin(L*3.8+.3)*3.6,-7,7);else if(j==="stretch"){let re=Math.max(0,L-u);if(re<1.85){let ue=Math.sin(re/1.85*Math.PI);te=0,A=18*ue,k=Math.sin(re*2.1)*4.5*ue,U=me(-5.5*ue,-8,8),ee=Math.sin(re*2.1)*2.8*ue,xe=-.55*ue,ve=-.55*ue,We=.15*ue,Te=.15*ue}else if(re<2.1){let ue=(re-1.85)/.25;te=me(ue,0,1),A=R*1.6,k=Math.sin(L*.6)*1.6}else te=_,A=R*1.6,k=Math.sin(L*.6)*1.6}else j==="sulk"?(te=_,be=-.28,ye=-.35,q=me(Math.sin(L*1.4)*3.5+S*4,-12,12),A=me(-9.5+R*1.2,-16,4),k=me(Math.sin(L*2.4)*5,-10,10),ee=me(Math.sin(L*2.4)*2.2,-5,5),C=me(Math.sin(L*1.2)*.22+S*.3,-.7,.7),F=-.35):(te=_,q=me(S*22+Math.sin(L*.7)*2.8,-28,28),A=me(-$*15+Math.cos(L*.55)*1.8+R*1.4,-20,20),k=me(-S*6.5+Math.sin(L*.45)*2,-11,11),U=me(S*5.5,-8,8),ee=me(Math.sin(L*.45)*1.8,-5,5),C=me(S*.95,-1,1),F=me(-$*.85,-1,1));p.setParameters({angleX:q,angleY:A,angleZ:k,bodyAngleX:U,bodyAngleZ:ee,gazeX:C,gazeY:F,eyeLOpen:te,eyeROpen:te,eyeSmile:ie,eyeSmileL:ie,blush:pe,browY:be,browAngle:ye,armSwingL:xe,armSwingR:ve,elbowBendL:We,elbowBendR:Te,breath:R},1),p.advance(ne,1/ne),N=requestAnimationFrame(O)}function K(){!N&&!h&&d&&!document.hidden&&(p||b)&&(Q=0,N=requestAnimationFrame(O))}function G(){N&&(cancelAnimationFrame(N),N=0)}async function E(V,ne,se){let ce=typeof n=="function"?n(ne):null;if(!ce){let T=await fc(se);ce=new Uint8Array(T.slice(0))}if(!ce)throw new Error(`Missing mavatar archive ${ne}`);let j=await ys(V,ce,{manual:!0});return j.setAutoIdle(!1),j.setAutoMotion(!1),j}async function Z(V){let ne=ti.includes(V)?V:"default";if(p&&b&&ne===c)return!0;let se=++y;c=ne;let ce=a.replace(/\/$/,"");try{Kn(l),Kn(f);let j=await E(l,ne,`${ce}/${ne}.mavatar`);if(h||se!==y){try{j.destroy()}catch{}return!1}let T=null;try{T=await E(f,`${ne}-grab-nape`,`${ce}/${ne}-grab-nape.mavatar`)}catch{T=null}if(h||se!==y){try{j.destroy()}catch{}try{T?.destroy()}catch{}return!1}if(p)try{p.destroy()}catch{}if(b)try{b.destroy()}catch{}return p=j,b=T,m=!1,W(g),X(),typeof i=="function"&&i(),K(),!0}catch(j){return se===y&&(m=!0,s=String(j?.message||j),typeof o=="function"&&o(j)),!1}}let J=()=>{document.hidden?G():K()};return document.addEventListener("visibilitychange",J),Z(c),{setMode(V,{activity:ne=""}={}){if(ne&&(x=String(ne)),!V){d=!1,X(),G();return}V!==g&&(g=V,u=L,W(V)),d=!0,X(),K()},setActivity(V){V&&(x=String(V))},setSkin(V){let ne=ti.includes(V)?V:"default";ne!==c&&Z(ne)},setPointer(V,ne){w=me(V,-1,1),v=me(ne,-1,1)},setDragMotion({vx:V=0,angleDeg:ne=0}={}){H=Number.isFinite(V)?V:0,oe=Number.isFinite(ne)?ne:0},triggerPokeShy(V=2800){let ne=Math.max(1200,Number(V)||2800);Y=performance.now()+ne,W("happy")},clearPokeShy(){Y=0,W(g)},isReadyForMode(V){return m?!1:V==="grab_nape"?!!b:!!p},isReady(){return!!p&&!m},getLastError(){return s},destroy(){if(h=!0,G(),document.removeEventListener("visibilitychange",J),p){try{p.destroy()}catch{}p=null}if(b){try{b.destroy()}catch{}b=null}try{!t&&f.parentElement&&f.remove()}catch{}}}}function Ms({isEnabled:e=()=>!0}={}){let t=null;function a(){if(!e()||typeof window>"u")return null;let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;if(!t)try{t=new i}catch{return null}if(t.state==="suspended")try{t.resume().catch(()=>{})}catch{}return t}function n(i,{type:o="sine",freqStart:l,freqEnd:f,startOffset:p=0,duration:b=.12,peak:c=.055}){let g=i.currentTime+p,x=i.createOscillator(),u=i.createGain();x.type=o,x.frequency.setValueAtTime(l,g),f&&f!==l&&x.frequency.exponentialRampToValueAtTime(Math.max(20,f),g+b),u.gain.setValueAtTime(1e-4,g),u.gain.linearRampToValueAtTime(c,g+Math.min(.02,b*.25)),u.gain.exponentialRampToValueAtTime(1e-4,g+b),x.connect(u),u.connect(i.destination),x.start(g),x.stop(g+b+.015)}function r(i){if(!e())return!1;let o=a();if(!o)return!1;try{return i==="CHIME"?(n(o,{type:"sine",freqStart:1046.5,freqEnd:1174.7,duration:.09,peak:.045}),n(o,{type:"sine",freqStart:1567.98,freqEnd:1567.98,startOffset:.07,duration:.13,peak:.04})):i==="PURR"?(n(o,{type:"triangle",freqStart:120,freqEnd:138,duration:.14,peak:.055}),n(o,{type:"triangle",freqStart:132,freqEnd:112,startOffset:.15,duration:.16,peak:.045})):i==="SPARKLE"?(n(o,{type:"sine",freqStart:1318.5,startOffset:0,duration:.08,peak:.04}),n(o,{type:"sine",freqStart:1661.2,startOffset:.055,duration:.09,peak:.042}),n(o,{type:"sine",freqStart:1975.5,startOffset:.11,duration:.14,peak:.045})):i==="BOING"?(n(o,{type:"sine",freqStart:250,freqEnd:520,duration:.09,peak:.05}),n(o,{type:"sine",freqStart:520,freqEnd:310,startOffset:.08,duration:.1,peak:.035})):i==="ANGRY"&&(n(o,{type:"sawtooth",freqStart:230,freqEnd:170,duration:.08,peak:.03}),n(o,{type:"sawtooth",freqStart:210,freqEnd:145,startOffset:.09,duration:.09,peak:.03})),!0}catch{return!1}}return{play:r,unlock:()=>!!a()}}var Ss={quiet:[75e3,14e4],normal:[35e3,65e3],lively:[18e3,32e3]};function As(e="normal",t=Math.random){let a=Ss[e]||Ss.normal,[n,r]=a,i=Math.max(0,Math.min(.999999,Number(t())));return Math.round(n+i*(r-n))}function Es(e={}){return!(!e||typeof e!="object"||e.isDragging||e.isDropping||e.isSleeping||e.isChatOpen||e.isWaitingReply||e.isApprovalActive||e.isAgentBusy||e.isContextMenuOpen||e.isHiddenByBlacklist||e.isSettingsOpen)}var Jn={catgirl:[{pose:"loaf",text:"\u50CF\u5C0F\u9762\u5305\u4E00\u6837\u8DB4\u5728\u8FB9\u4E0A\u966A\u4F60\u5199\u4EE3\u7801\u55B5~"},{pose:"stretch",text:"\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726 \u4E3B\u4EBA\u4E5F\u52A8\u52A8\u80A9\u8180\u5440"},{pose:"drink",text:"\u5428\u5428\u5428\u70AB\u534A\u676F\u6C34\uFF0C\u63D0\u9192\u4E3B\u4EBA\u522B\u4E00\u76F4\u76EF\u7740\u5C4F\u5E55~"},{pose:"yawn",text:"\u54C8\u554A\u2026\u4EE3\u7801\u8DD1\u5F97\u633A\u7A33\u561B\uFF0C\u6211\u5728\u65C1\u8FB9\u772F\u4F1A\u513F\u773C\u775B\u55B5"},{pose:"happy",text:"\u56DB\u8292\u661F\u53D1\u9970\u4E00\u95EA\u4E00\u95EA\u7684\uFF0C\u4ECA\u5929\u624B\u611F\u4E0D\u9519\u5BF9\u5427\u2726"},{pose:"thinking",text:"\u6211\u5728\u6084\u6084\u6570\u4E3B\u4EBA\u4E00\u5171\u6572\u4E86\u591A\u5C11\u6B21\u56DE\u8F66\u952E\u55B5\u2026"}],roast_dev:[{pose:"puffed",text:"\u8FD9\u4E48\u4E45\u6CA1\u52A8\u9759\uFF0C\u4E0D\u4F1A\u5728\u618B\u4E00\u4E2A\u60CA\u5929\u5927\u91CD\u6784\u5427\uFF1F"},{pose:"drink",text:"\u5148\u559D\u53E3\u5496\u5561\u51B7\u9759\u4E0B\uFF0C\u7B49\u4E0B Bug \u81EA\u5DF1\u5C31\u8DD1\u51FA\u6765\u4E86"},{pose:"loaf",text:"\u8DB4\u7740\u56F4\u89C2\u4F60\u5199\u4EE3\u7801\u6BD4\u770B\u756A\u4E0B\u996D\u591A\u4E86\u3002"},{pose:"stretch",text:"\u9888\u690E\u53D1\u51FA\u6297\u8BAE\u8B66\u544A\u5566\uFF0C\u4F38\u4E2A\u61D2\u8170\u518D\u7EE7\u7EED\u5377\uFF01"},{pose:"thinking",text:"\u521A\u624D\u90A3\u6BB5\u903B\u8F91\u6211\u770B\u633A\u987A\u773C\u7684\uFF0C\u53EF\u522B\u624B\u6ED1\u5220\u6389\u4E86\u554A~"},{pose:"proud",text:"\u4ECA\u65E5\u62A5\u9519\u8BA1\u6570\u8FD8\u7B97\u53EF\u63A7\uFF0C\u7EE7\u7EED\u4FDD\u6301\u96F6\u7EA2\u5B57\uFF01"}],gentle_senpai:[{pose:"drink",text:"\u7A0D\u5FAE\u62BF\u4E00\u53E3\u6E29\u6C34\u6B47\u5341\u79D2\u5427\uFF0C\u8282\u594F\u6162\u4E00\u70B9\u4E5F\u6CA1\u5173\u7CFB~"},{pose:"loaf",text:"\u6211\u5C31\u5B89\u9759\u8DB4\u5728\u4E00\u65C1\u5B88\u7740\uFF0C\u9047\u5230\u96BE\u9898\u968F\u65F6\u70B9\u6211\u8BF4\u8BDD\u54E6"},{pose:"stretch",text:"\u4E45\u5750\u5BB9\u6613\u80A9\u9178\u5462\uFF0C\u4E00\u8D77\u62AC\u624B\u4F38\u4E2A\u61D2\u8170\u5427\u2726"},{pose:"happy",text:"\u4E00\u70B9\u70B9\u63A8\u8FDB\u5C31\u5DF2\u7ECF\u5F88\u68D2\u5566\uFF0C\u4E0D\u7528\u6025\u7740\u4E00\u53E3\u5403\u6210\u80D6\u5B50~"},{pose:"yawn",text:"\u773C\u775B\u89C9\u5F97\u5E72\u7684\u8BDD\uFF0C\u8BB0\u5F97\u671B\u4E24\u773C\u7A97\u5916\u653E\u677E\u4E00\u4E0B"}],tsundere:[{pose:"puffed",text:"\u54FC\uFF0C\u6211\u624D\u4E0D\u662F\u4E00\u76F4\u5728\u7B49\u4F60\u5F00\u53E3\u5462\uFF0C\u53EA\u662F\u987A\u4FBF\u8DEF\u8FC7\uFF01"},{pose:"loaf",text:"\u684C\u9762\u4E0A\u8FD9\u5757\u5730\u65B9\u521A\u597D\u88AB\u6211\u5F81\u7528\u6652\u592A\u9633\u4E86\u55B5~"},{pose:"drink",text:"\u5582\u3001\u5582\uFF0C\u518D\u4E0D\u559D\u6C34\u5F85\u4F1A\u5934\u6655\u6211\u53EF\u4E0D\u7BA1\u4F60\u54E6\u2026\u{1F4A7}"},{pose:"coaxed",text:"\u5176\u5B9E\u2026\u4F60\u4E13\u5FC3\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8FD8\u633A\u9760\u8C31\u7684\u561B\u3002"},{pose:"stretch",text:"\u624D\u4E0D\u662F\u65E0\u804A\u5462\uFF0C\u732B\u732B\u505A\u4E2A\u62C9\u4F38\u5F88\u6B63\u5E38\u5427\uFF01"}],genki:[{pose:"happy",text:"\u8036\uFF01\u80FD\u91CF\u6761\u6EE1\u683C\u5F85\u547D\u4E2D\uFF0C\u968F\u65F6\u51C6\u5907\u966A\u4E3B\u4EBA\u51B2\u523A\u2726"},{pose:"stretch",text:"\u4E00\u4E8C\u4E09\u4F38\u61D2\u8170\uFF01\u72B6\u6001\u8D85\u7EDD\u597D\u55B5~"},{pose:"drink",text:"\u5E72\u676F\u65F6\u95F4\uFF01\u70AB\u5B8C\u8FD9\u53E3\u6C34\u7EE7\u7EED\u5237\u7EFF\u6240\u6709\u6D4B\u8BD5\uFF01"},{pose:"proud",text:"\u4ECA\u5929\u4E5F\u662F\u6548\u7387\u62C9\u6EE1\u7684\u4E00\u5929\uFF0C\u68D2\u68D2\u54D2\u2726"},{pose:"loaf",text:"\u4E34\u65F6\u5145\u7535\u8DB4\u4E09\u5341\u79D2\uFF0C\u4E0B\u4E00\u8F6E\u7ACB\u523B\u6EE1\u8840\u590D\u6D3B~"}],concise:[{pose:"drink",text:"\u8865\u6C34\u63D0\u9192\uFF1A\u559D\u53E3\u6C34\u3002"},{pose:"stretch",text:"\u4E45\u5750\u63D0\u793A\uFF1A\u6D3B\u52A8\u4E00\u4E0B\u80A9\u9888\u3002"},{pose:"loaf",text:"\u5F85\u547D\u4E2D\uFF0C\u6709\u9700\u8981\u968F\u65F6\u70B9\u51FB\u5BF9\u8BDD\u3002"},{pose:"happy",text:"\u5F53\u524D\u72B6\u6001\u6B63\u5E38\uFF0C\u7EE7\u7EED\u4FDD\u6301\u8282\u594F\u2726"},{pose:"idle",text:"\u96F7\u8FBE\u5F85\u547D\uFF0C\u968F\u65F6\u54CD\u5E94\u6307\u4EE4\u3002"}]};function Ts(e,t={},a=Math.random){let n=Array.isArray(e)&&e.length?e:Jn.catgirl,r=t?.lastLine||"",i=t?.lastPose||"",o=n.filter(p=>p.text!==r&&p.pose!==i);o.length||(o=n.filter(p=>p.text!==r)),o.length||(o=n.filter(p=>p.pose!==i)),o.length||(o=n);let l=Math.max(0,Math.min(.999999,Number(a()))),f=o[Math.floor(l*o.length)];return{text:f.text,pose:f.pose}}var Qn="0.9.0-af3d81aa";function mc(e){if(!(e>0)||!Number.isFinite(e))return"\u5373\u5C06\u5237\u65B0";let t=Math.max(1,Math.round(e/1e3)),a=Math.floor(t/86400),n=Math.floor(t%86400/3600),r=Math.floor(t%3600/60);return a?a+"d"+n+"h":n?n+"h"+r+"m":Math.max(1,r)+"m"}function bc(e,t){try{let J=function(){let P=E?.settings?.skin||"default",ae=Z.syncAccent(P);l.style.setProperty("--pet-accent",ae.accent),f.style.setProperty("--pet-accent",ae.accent)},k=function(){try{let ae=String(window.location?.pathname||"").match(/\/c\/([a-zA-Z0-9_-]{8,96})/);if(ae)return ae[1];let we=String(window.location?.hash||"").match(/\/c\/([a-zA-Z0-9_-]{8,96})/);if(we)return we[1]}catch{}return""},ee=function(P=!1){let ae=k();ae&&(P||ae!==U)&&(U=ae,st({type:"meterRefresh",conversationId:ae}))},We=function(P){if(!P)return!1;if(xe.has(P))return!0;let ae=new Image,Ae=()=>{xe.add(P),n()&&Se(!0)};return ae.onload=()=>{typeof ae.decode=="function"?ae.decode().then(Ae,Ae):Ae()},ae.onerror=()=>{xe.add(P)},ae.src=P,!1},st=function(P){try{typeof window.__geminiPetCmd=="function"&&window.__geminiPetCmd(JSON.stringify(P))}catch{}},ri=function(){try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(P=>{P!==l&&(P.removeAttribute("data-gp-live"),P.remove())})}catch{}},Ga=function(P=Date.now()){return!!(Z.isWaiting()||Dt&&P<da)},ii=function(P,ae,Ae=6500){Bt&&(clearTimeout(Bt),Bt=null),Dt=P||"",La=ae||"",da=Dt?Date.now()+Ae:0,Dt&&(Bt=setTimeout(()=>{if(Bt=null,!n()){wt();return}Date.now()>=da-30&&(Dt="",La="",da=0,Se(!0))},Ae+40)),Se(!0)},ar=function(){aa&&(clearTimeout(aa),aa=null),ot&&(clearTimeout(ot),ot=null)},ft=function(P,ae,Ae=3600,we=""){if(!n()){wt();return}ar();let Pe=Math.max(600,Number(Ae)||3600);Ye=P,ya=ae,ca=we,gt=Date.now()+Pe,Se(!0),aa=setTimeout(()=>{if(aa=null,!n()){wt();return}Date.now()>=gt-30&&(Ye="",ya="",ca="",gt=0,Se(!0))},Pe+40)},oi=function(P=!0){let ae=Date.now();Wt&&(clearTimeout(Wt),Wt=null),Gt=ae+500,P&&pe.triggerPokeShy(2800),Se(!0),Wt=setTimeout(()=>{Wt=null,Gt=0,n()&&Se(!0)},520)},Ls=function(){let P=Date.now();if(Vt=P,ge.play("PURR"),ar(),oi(!0),gt>P&&(Ye==="dizzy"||Ye==="redhot")||Ne&&Ne.getShakeScore()>=5){Ne&&Ne.setShakeScore(0),gt=0,ft("coaxed","\u54FC\u2026\u5495\u565C\u565C\u2026\u624D\u4E0D\u662F\u56E0\u4E3A\u88AB\u987A\u6BDB\u624D\u539F\u8C05\u4F60\u55B5\uFF01",3400,"\u2665"),st({type:"headpat"});return}if(E?.main?.status==="error"){gt=0,ft("forgiven","\u597D\u561B\u2026\u770B\u5728\u4E3B\u4EBA\u6478\u5934\u54C4\u6211\u7684\u4EFD\u4E0A\uFF0C\u5C31\u4E0D\u8DDF\u62A5\u9519\u8BA1\u8F83\u5566\u55B5~",3200,"\u2665"),st({type:"headpat"});return}it=P+2800,Se(!0),ot=setTimeout(()=>{ot=null,n()&&Se(!0)},2850),st({type:"headpat"}),E?.chatOnline&&E?.settings?.ambientAiEnabled!==!1&&st({type:"ambientPoke",kind:"pat"})},ir=function(){if(!n()){wt();return}let P=Date.now();if(Vt=P,E?.settings?.typingSync===!1||E?.settings?.staticFocusMode)return;let ae=P<fn;fn=P+2200,Fa&&clearTimeout(Fa),Fa=setTimeout(()=>{Fa=null,n()&&Date.now()>=fn-20&&Se(!0)},2250),!ae&&!Ne?.isDragging()&&Se(!0),rr.notifyInput(),wa=wa.filter(we=>P-we<1500),wa.push(P);let Ae=E?.main?.status||"idle";Ne.isDragging()||it>P||Ga(P)||Ae!=="idle"&&Ae!=="bored"||(wa.length>=9?(Ye!=="happy"||P>gt-500)&&ft("happy","\u54C7\uFF01\u4E3B\u4EBA\u6253\u5B57\u624B\u901F\u597D\u50CF\u95EA\u7535\u5440\u2726",2400,"\u2726"):!Ce&&Ye!=="dizzy"&&Ye!=="redhot"&&(Ye!=="listening"||P>gt-400)&&ft("listening","\u55EF\u55EF\uFF0C\u8BA4\u771F\u542C\u4E3B\u4EBA\u6572\u6307\u4EE4\u4E2D\u55B5\uFF5E",2e3,"\u266A"))},Cs=function(P){if(!P)return!1;if(l.parentElement!==P){try{getComputedStyle(P).position==="static"&&(P.style.position="relative")}catch{}P.appendChild(l),ra=P}try{C.attachToAnchor(P)}catch{}let ae=On(P);if(qt!==ae){if(qt)try{qt.removeEventListener("input",ir,!0)}catch{}qt=ae,qt.addEventListener("input",ir,!0)}return!0},_s=function(P="render"){if(!n())return wt(),!1;ri();let ae=Wa.probe(P);if(ae&&ra&&!C.el.isConnected)try{C.attachToAnchor(ra)}catch{}return ae&&ee(!1),ae},Ps=function(P){let Ae=(P==="loaf"?-2:-8)+Ie;l.style.right=Math.round($e)+"px",l.style.bottom="calc(100% + "+Math.round(Ae)+"px)"},si=function(){let P=Number(E?.settings?.quotaThreshold??5);return Number.isFinite(P)?Math.max(1,Math.min(50,Math.round(P))):5},or=function(P){if(!P||!Array.isArray(P.groups)||!P.groups.length)return _t;er=P;let ae=String(P?.speed?.model||E?.main?.modelName||""),Ae=/claude|anthropic|sonnet|opus|haiku|gpt/i.test(ae),we=P.groups.find(Tt=>{let Zt=((Tt.id||"")+" "+(Tt.name||"")).toLowerCase();return Ae?/3p|claude|anthropic|gpt/.test(Zt):/gemini/.test(Zt)})||P.groups[0];if(!we)return _t;let Pe=Tt=>{if(!Tt||Tt.available===!1||Tt.disabled)return null;if(Tt.expired)return 1;let Zt=typeof Tt.remaining=="number"?Tt.remaining:Tt.remainingFraction;return typeof Zt=="number"&&Number.isFinite(Zt)&&Zt>=0&&Zt<=1?Zt:null},lt=we.windows?.["5h"]||we.fiveHour,vt=we.windows?.weekly||we.weekly,ut=Pe(lt),Et=Pe(vt),Xe=[];ut!==null&&Xe.push("5h "+Math.round(ut*100)+"%"),Et!==null&&Xe.push("\u5468 "+Math.round(Et*100)+"%");let kt=we.name||we.id||"\u5F53\u524D\u6A21\u578B",ua=Xe.length?kt+" \xB7 "+Xe.join(" \xB7 "):kt,Ba=null,Pt=null,Ve=null;ut!==null&&(Et===null||ut<=Et)?(Ba="5h\u989D\u5EA6",Pt=ut,Ve=lt):Et!==null&&(Ba="\u5468\u989D\u5EA6",Pt=Et,Ve=vt);let at=si(),ht=Pt!==null&&Pt<at/100,fa=Pt!==null?Pt*100:100,jt=fa<1&&fa>0?fa.toFixed(1):String(Math.round(fa)),lr=Ve?.resetAt?Math.max(0,Date.parse(Ve.resetAt)-Date.now()):0,Ee=mc(lr);_t={groupName:kt,fivePct:ut!==null?Math.round(ut*100):null,weekPct:Et!==null?Math.round(Et*100):null,minFrac:Pt,isLow:ht,summaryText:ua,alertText:ht?"\u26A0 "+kt+" "+Ba+"\u4EC5\u5269 "+jt+"%\uFF08"+Ee+"\u540E\u5237\u65B0\uFF09\uFF0C\u5FEB\u6CA1\u7535\u5566\u55B5\u{1F50B}":""};let Qe=E?.settings?.quotaAlert!==!1,xt=Date.now();return ht&&Qe&&(!tr||xt-ni>3e5)&&(ni=xt,ft("tired",_t.alertText,7e3,"\u{1F50B}"),st({type:"quotaAlert",message:_t.alertText})),tr=ht,Da()&&ga&&ga.ensureSettingsMounted(),_t},Se=function(P){if(!(!_s()||!E))try{let ae=E.settings||{},Ae=ae.displayMode!=="desktop";if(l.setAttribute("data-hidden",Ae?"0":"1"),!Ae)return;let we=Date.now(),Pe=E.main||{},lt=E.subagents||[],vt=Array.isArray(E.pendingConfirmations)?E.pendingConfirmations:[],ut=vt.find(le=>le.kind==="approval"),Et=E.ambientBubble&&(!E.ambientBubble.expiresAt||we<E.ambientBubble.expiresAt)?E.ambientBubble:null,Xe=we<it,kt=we<gt&&Ye,ua=Ga(we),Ba=we<Ca,Pt=ua||Pe.active&&Pe.status!=="idle"&&Pe.status!=="bored"&&Pe.status!=="sleeping";E.compactEvent&&E.compactEvent.id&&E.compactEvent.id!==j&&(j=E.compactEvent.id,ae.compactNotify!==!1&&!Ne.isDragging()&&!Pt&&ft("compact",E.compactEvent.summary||"\u4E0A\u4E0B\u6587\u5DF2\u81EA\u52A8\u538B\u7F29\u7626\u8EAB",3e3,""));let Ve=Et&&!ut&&!Z.isOpen()&&!ua&&!Pt?Et:null;if(Ve&&Ve.id!==ce){if(ce=Ve.id,ar(),gt=0,it=0,ae.soundEnabled!==!1){let de=Ve.mood;ge.play(de==="redhot"||de==="puffed"?"ANGRY":de==="pat"||de==="coaxed"?"PURR":de==="celebrating"?"SPARKLE":"CHIME")}let le=Math.max(1200,(Ve.expiresAt||we+8500)-we);T&&clearTimeout(T),T=setTimeout(()=>{!se&&n()&&Se(!0)},le+120)}let at=Ne.isDragging(),ht=Ne.isDragMoved(),fa=Ne.getShakeScore(),jt=Pe.status||"idle",lr=!fe||jt==="error"||jt==="waiting_approval"||jt==="celebrating"||jt==="praising";if(jt!==fe){if(lr||we-ke>=D)fe=jt,ke=we,Ze&&(clearTimeout(Ze),Ze=null);else if(!Ze){let le=Math.max(40,D-(we-ke)+10);Ze=setTimeout(()=>{Ze=null,n()&&Se(!0)},le)}}let Ee=fe||jt,Qe=Pe.actionText||"\u5F85\u673A\u4E2D";typeof Qe=="string"&&Qe.includes("Gemini \u5A18\u5DF2\u4E0A\u7EBF")?va?Qe="\u6B63\u5728\u5F85\u673A\uFF0C\u968F\u65F6\u53EB\u6211\u55B5~":va=!0:(Pe.active||jt&&jt!=="idle")&&(va=!0);let xt="";at&&ht?fa>=9?(Ee="redhot",Qe="\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",xt="\u{1F4A2}"):fa>=5?(Ee="dizzy",Qe="\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",xt="\u{1F4AB}"):(Ee="grab_nape",Qe="\u545C\u54C7\u54C7\u522B\u62CE\u4EBA\u5BB6\u540E\u9888\u76AE\u561B >_<",xt="\u{1F4A6}"):ut?(Ee="waiting_approval",Qe=ut.summary||Pe.actionText||"\u6709\u540E\u53F0\u5BF9\u8BDD\u6B63\u5728\u7B49 Allow/Reject \u786E\u8BA4\u55B5\uFF01",xt="\u23F3"):ua?Z.isWaiting()?(Ee="thinking",Qe="\u8BA4\u771F\u601D\u8003\u56DE\u590D\u4E2D\u2026",xt="\u{1F4AD}"):(Ee=Dt,Qe=La||"\u2026",xt="\u2726"):Xe?(Ee="pat",Qe=Ce==="loaf"?"\u8DB4\u7740\u88AB\u4E3B\u4EBA\u547C\u565C\u547C\u565C\u2026\u6696\u547C\u547C\u7684\u55B5\uFF5E":"\u547C\u565C\u565C\u2026\u518D\u591A\u6478\u4E24\u4E0B\u55B5\uFF5E",xt="\u2665"):Pe.status==="praising"&&(!kt||Ye==="loaf")?(Ee="praising",Qe=Pe.praiseLine||Pe.actionText||"\u8F9B\u82E6\u5566~ \u8FD9\u5757\u4EA4\u63A5\u5F97\u5F88\u6F02\u4EAE\uFF01",xt="\u2665"):kt?(Ee=Ye,Qe=ya||Mi[Ye]||Qe,xt=ca||""):Ie>28?(Ee="floating",Qe="\u60AC\u505C\u5728\u534A\u7A7A\u5077\u770B\u4E3B\u4EBA\u5199\u5B57~\uFF08\u62D6\u4E0B\u53BB\u6216\u70B9\u5F52\u4F4D\u843D\u4E0B\uFF09"):Ce==="float"?(Ee="floating",Qe=Pt?"\u53CD\u91CD\u529B\u60AC\u6D6E\u76EF\u7740\u5E72\u6D3B\u4E2D\uFF1A"+(Pe.actionText||"\u5DE5\u4F5C"):"\u53CD\u2014\u2014\u91CD\u2014\u2014\u529B\u2014\u2014\u55B5\uFF5E\uFF08\u6B63\u5728\u7A7A\u4E2D\u7FFB\u8EAB\uFF09"):Ce==="loaf"?(Ee="loaf",Qe=Pt?"\u8DB4\u5728\u8F93\u5165\u6846\u4E0A\u76D1\u5DE5\u4E2D\uFF1A"+(Pe.actionText||"\u5DE5\u4F5C"):"\u8212\u8212\u670D\u670D\u8DB4\u5728\u8F93\u5165\u6846\u7BEE\u5B50\u4E0A\u6652\u592A\u9633\u55B5\uFF5E"):Ve?(Ee=Ve.mood||"happy",Qe=Ve.text||Qe,xt=Ve.mood==="celebrating"?"\u2726":Ve.mood==="oops"?"\u{1F4A6}":""):Je!==0&&!Pt&&(Ee="terminal",Qe=Je>0?"\u6E9C\u8FBE\u6E9C\u8FBE\u2026\u5411\u53F3\u5DE1\u903B\u8FB9\u6846\u55B5\uFF5E":"\u54D2\u54D2\u54D2\u2026\u5728\u8F93\u5165\u6846\u4E0A\u6563\u6B65\u5DE1\u903B\u4E2D\uFF5E"),Ps(Ee);let Tt=E.sentinel?.context,Zt=Number(Tt?.lastCompactionAt||0),Ka=Sn(Tt);Tt?.state==="AMNESIA_WINDOW"&&Ka&&Ka!==je&&(Me=Zt,je=Ka,tt=!1,nt&&clearTimeout(nt),nt=setTimeout(()=>{nt=null,tt=!0,Be=Ka;try{window.sessionStorage?.setItem("gp_seen_compaction_key",Ka)}catch{}n()&&Se(!0)},Ai));let hi={dismissedCompactionAt:He,dismissedCompactionKey:Be,amnesiaUiExpired:tt},pr=An(E,hi).digest+"|"+(Le?"1":"0"),Bs=vt.map(le=>`${le.id}:${le.remindCount||0}:${le.canQuickAction}:${le.elapsedSec||0}`),Ja=_.sync(Pe,{hovered:se}),mi=JSON.stringify({h:Xe,pk:Ee,dl:Qe,fx:xt,b:dt,m:Pe,s:lt,d:ae.displayMode,p:ae.praiseMode,sk:ae.skin||"default",ha:ae.headAccessory||"auto",pp:ae.pixelProps===!0,mp:Ce,dr:at&&ht,lf:Ie>28,wl:Je,lb:Ba,pj:Gt>we,fl:_e,ap:ia,pc:Bs,cpo:Z.isOpen(),ab:Ve?Ve.id:"",cb:Ja.visible?`${Ja.turnId}:${Ja.text}`:"",cw:Z.isWaiting(),am:Dt,au:da>we,sn:pr,qc:!!ae.quickChatPill});if(!P&&mi===_a)return;_a=mi;let bi=!1;for(let le of vt){let de=rt.get(le.id);(de===void 0||(le.remindCount||0)>de)&&(bi=!0),rt.set(le.id,le.remindCount||0)}if(bi&&ae.alertSound!==!1&&ge.play("CHIME"),pr!==ue){ue=pr;let le=Ei({surface:"composer",state:E,badgeOpts:hi})+Ti({surface:"composer",state:E,expanded:Le});le?(K.style.display="",K.innerHTML=le,K.querySelectorAll("[data-gp-amnesia-close]").forEach(de=>{de.addEventListener("mousedown",he=>he.stopPropagation()),de.addEventListener("click",he=>{if(he.stopPropagation(),He=Me||Number(E?.sentinel?.context?.lastCompactionAt||0)||1,Be=je||Sn(E?.sentinel?.context),Be)try{window.sessionStorage?.setItem("gp_seen_compaction_key",Be)}catch{}Se(!0)})}),K.querySelectorAll("[data-gp-anchor-copy]").forEach(de=>{de.addEventListener("mousedown",he=>he.stopPropagation()),de.addEventListener("click",he=>{he.stopPropagation();let De=de.getAttribute("data-gp-anchor-copy")||"";De&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(De).catch(()=>{})})}),K.querySelectorAll("[data-gp-sentinel-copy]").forEach(de=>{de.addEventListener("mousedown",he=>he.stopPropagation()),de.addEventListener("click",he=>{he.stopPropagation();let De=de.getAttribute("data-gp-sentinel-copy")||"";De&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(De).catch(()=>{})})}),K.querySelectorAll("[data-gp-sentinel-snooze]").forEach(de=>{de.addEventListener("mousedown",he=>he.stopPropagation()),de.addEventListener("click",he=>{he.stopPropagation(),st({type:"sentinelSnooze",durationMs:9e4})})}),K.querySelectorAll("[data-gp-duty-toggle]").forEach(de=>{de.addEventListener("mousedown",he=>he.stopPropagation()),de.addEventListener("click",he=>{he.stopPropagation(),Le=!Le,Se(!0)})}),K.querySelectorAll("[data-gp-duty-ack]").forEach(de=>{de.addEventListener("mousedown",he=>he.stopPropagation()),de.addEventListener("click",he=>{he.stopPropagation(),Le=!1,st({type:"dutyAck"})})})):(K.style.display="none",K.innerHTML="")}let yi=JSON.stringify(vt);yi!==re&&(re=yi,Fo(vt,we,Nt),vt.length?(G.style.display="",G.innerHTML=Ro({surface:"composer",items:vt,maxVisible:4,guardState:Nt,nowMs:we}),setTimeout(()=>{n()&&G.querySelectorAll(".gp-card-act.allow.is-cooling").forEach(le=>le.classList.remove("is-cooling"))},an+20),G.querySelectorAll("[data-gpc-del]").forEach(le=>{le.addEventListener("mousedown",de=>de.stopPropagation()),le.addEventListener("click",de=>{de.stopPropagation();let he=le.getAttribute("data-gpc-del");he&&st({type:"confirmationDismiss",id:he})})}),G.querySelectorAll("[data-gpc-focus]").forEach(le=>{le.addEventListener("mousedown",de=>de.stopPropagation()),le.addEventListener("click",de=>{de.stopPropagation();let he=le.getAttribute("data-gpc-focus");he&&(le.disabled=!0,st({type:"confirmationFocus",id:he}),setTimeout(()=>{n()&&le.isConnected&&(le.disabled=!1)},1200))})}),G.querySelectorAll("[data-gpc-act]").forEach(le=>{le.addEventListener("mousedown",de=>de.stopPropagation()),le.addEventListener("click",de=>{de.stopPropagation();let he=le.getAttribute("data-gpc-id"),De=le.getAttribute("data-gpc-act");if(he&&De){let br=le.closest(".gp-card")?.getAttribute("data-risk")||"low",wn=Oo({confId:he,decision:De,riskLevel:br,nowMs:Date.now(),state:Nt});if(!wn.allowed){if(wn.reason==="needs_arm"){let kn=le.textContent;le.classList.add("is-armed"),le.textContent="\u518D\u70B9\u786E\u8BA4",setTimeout(()=>{!n()||le.disabled||Date.now()>(Nt.armedUntil.get(he)||0)&&(le.classList.remove("is-armed"),le.textContent=kn)},Nn+30)}return}le.disabled=!0,st({type:"confirmationAction",id:he,decision:De})}})}),G.querySelectorAll("[data-gpc-card]").forEach(le=>{le.addEventListener("click",de=>{de.stopPropagation();let he=le.getAttribute("data-gpc-card");he&&st({type:"confirmationFocus",id:he})})}),G.querySelector("[data-gpc-clear]")?.addEventListener("click",le=>{le.stopPropagation(),st({type:"confirmationDismissAll"})})):(G.style.display="none",G.innerHTML=""));let mt=Ne.getActiveSkin();Ne.syncRigSkin(!1),O.style.display=ae.pixelProps===!0?"":"none";let ha=Ee==="pat"?"pat.webp":yr[Ee]||"idle.webp";if(!Xe&&!at&&!kt&&!ua&&Pe.status==="celebrating"&&lt.length>0&&Ee==="celebrating")ha="proud.webp";else if(!Xe&&!at&&!kt&&!ua&&Je!==0)ha=ia%2===0?"running.webp":"happy.webp";else if(!Xe&&!at&&!kt&&!ua&&!Ce&&(Ee==="idle"||Ee==="bored")){let le=ia%16;Ee==="bored"?ha=le===6||le===7||le===14||le===15?"yawn.webp":"hum.webp":ha=le===5||le===6?"idle-2.webp":le===11||le===12?"idle-3.webp":le===15?"yawn.webp":"idle.webp"}let cr=!1,vi=!1,dr={"compact.webp":"reading.webp","grab-nape.webp":"grab-nape-squint.webp"},bn=dr[ha]||ha,yn=(le=>{let de=dr[le]||le;if(mt!=="default"){let he="skins/"+mt+"/";if(r[he+de])return r[he+de];if(de==="edge_left_peek.webp"&&r[he+"edge_right_peek.webp"])return cr=!0,r[he+"edge_right_peek.webp"];if(de==="mini.webp"&&r[he+"reading.webp"])return r[he+"reading.webp"];if(r[de])return vi=!0,r[de];if(r[he+"idle.webp"])return r[he+"idle.webp"]}return r[de]?r[de]:de==="edge_left_peek.webp"&&r["edge_right_peek.webp"]?(cr=!0,r["edge_right_peek.webp"]):de==="mini.webp"?r["reading.webp"]||r["idle.webp"]||"":r["idle.webp"]||Ne.resolveSprite(de)})(ha),$a=Pe.status==="praising"&&!at&&!Xe,Mt=["gp-main"];at&&ht?Mt.push("gp-dragged"):Ee==="dizzy"||Ee==="redhot"?Mt.push("gp-dizzy"):Ee==="loaf"?Mt.push("gp-loaf"):Ee==="floating"?Mt.push("gp-floating"):Je!==0?Mt.push("gp-walking"):$a?Mt.push("gp-praising"):(Xe||Ee==="celebrating"||Ee==="happy"||Ee==="coaxed")&&Mt.push("gp-happy"),Ba&&Mt.push("gp-land"),_e!==cr&&Mt.push("gp-flip-left");let $s='<svg class="gp-pat-hand" viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><path d="M8 16 C8 10 13 6 19 6 C25 6 29 10 29 15 C29 20 25 23 18 23 C12 23 8 20 8 16 Z" fill="#ffe8dc" stroke="#7c3aed" stroke-width="2"/><path d="M13 13 L13 18 M18 12 L18 18 M23 13 L23 18" stroke="#f472b6" stroke-width="1.8" stroke-linecap="round"/></svg>',zs=lt.length?lt.slice(0,4).map((le,de)=>{let he=le.status==="praised"||$a&&!le.active,De=he?"happy.webp":yr[le.status]||"thinking.webp",Ht=dr[De]||De,br=mt!=="default"?r["skins/"+mt+"/"+Ht]||r["skins/"+mt+"/idle.webp"]||r[Ht]||"":r[Ht]||r["idle.webp"]||"",wn=(le.role?le.role+": ":"")+(le.actionText||""),kn=de===0&&Ve?.subagentLine?Ve.subagentLine:"";return'<div class="gp-chibi-wrap" title="'+Fe(wn)+'">'+(kn?'<div class="gp-chibi-say">'+Fe(kn)+"</div>":"")+'<div class="gp-chibi-tip">'+Fe(le.actionText||le.role)+'</div><div class="gp-chibi '+(he?"gp-praised":"")+'" style="animation-delay:'+(de*.2).toFixed(2)+'s">'+(he?$s+'<span class="gp-sub-heart">\u2665</span>':"")+'<img src="'+br+'" alt="sub" /></div></div>'}).join(""):"",Qa=!at&&!Xe&&!kt&&Ja.visible,vn=!at&&!Xe&&!kt&&Pe.status==="waiting_approval",gr=!!(Ve&&!at&&!Xe&&!kt&&!vn&&!Qa);Z.syncContext(E);let Is=!Z.isOpen()&&(at&&ht||Xe||kt||$a||Qa||vn||gr),ur=$a&&!at&&!Xe&&!kt?Pe.praiseLine||"\u8F9B\u82E6\u5566\uFF5E\u6478\u6478\u5934\u5938\u5956\u55B5\u2726":vn?Pe.actionText||"\u23F3 \u6709\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85 Allow/Reject \u5BA1\u6279\u786E\u8BA4\u55B5\uFF01":Qa?Ja.text:gr?Ve.text:Xe&&E?.memory?.quip&&Math.random()<.35?E.memory.quip:Qe,Ns=!Qa&&typeof ur=="string"&&ur.indexOf("\u{1F4CA}")>=0?"token":vn||Ee==="tired"||Ee==="redhot"||Ee==="dizzy"||Pe.status==="error"?"warn":Xe||$a||Qa||Ee==="pat"||Ee==="coaxed"||Ee==="praising"||Ee==="happy"?"praise":"soft";if(Is){J();let le=f.style.display==="none",de=Mn(ur);f.style.display="",f.setAttribute("data-mood",Ns),p.getAttribute("data-raw-msg")!==de&&(p.setAttribute("data-raw-msg",de),p.innerHTML=Ki(de,{escHtml:Fe}),p.title=de);let he=gr&&Array.isArray(Ve?.chips)?Ve.chips:[];he.length?(ne.style.display="",ne.innerHTML=he.map(De=>'<button type="button" class="gp-chip" data-amb-id="'+Fe(Ve.id)+'" data-amb-label="'+Fe(De.label)+'" data-amb-intent="'+Fe(De.intent||De.label)+'">'+Fe(De.label)+"</button>").join(""),ne.querySelectorAll(".gp-chip").forEach(De=>{De.addEventListener("mousedown",Ht=>{Ht.stopPropagation()}),De.addEventListener("click",Ht=>{Ht.stopPropagation(),ge.unlock(),ge.play("CHIME"),De.disabled=!0,st({type:"ambientChip",utteranceId:De.getAttribute("data-amb-id")||"",chipLabel:De.getAttribute("data-amb-label")||"",chipIntent:De.getAttribute("data-amb-intent")||""})})})):(ne.style.display="none",ne.innerHTML=""),le&&(f.style.animation="none",f.offsetWidth,f.style.animation="")}else f.style.display="none",ne.style.display="none",ne.innerHTML="";let xi=JSON.stringify({subs:lt,isPraising:$a,subSay:Ve?.subagentLine||"",skin:mt});xi!==Te&&(Te=xi,lt.length?(c.style.display="",c.innerHTML=zs):(c.style.display="none",c.innerHTML=""));let fr=!ae.staticFocusMode&&ae.typingSync!==!1&&we<fn&&!(at&&ht)&&!Xe&&Je===0,en=ws(Ee,{isDragging:at&&ht&&fa<5,headpat:Xe,isTyping:fr,isWalking:Je!==0,hasOverrideSprite:!!bn,overrideSprite:bn});pe.setSkin(mt),!(at&&ht)&&u.style.display!==""&&(u.style.display="");let wi=mt+":"+bn;if(wi!==ye){let le=ye.split(":")[1]||"";ye=wi,u.src=yn;let de=he=>he==="idle.webp"||he==="idle-2.webp"||he==="idle-3.webp";!(at&&ht)&&le&&!(de(le)&&de(bn))&&(u.classList.remove("gp-state-settle"),requestAnimationFrame(()=>{n()&&!Ne.isDragging()&&u.classList.add("gp-state-settle")}))}u.classList.toggle("gp-sprite-fallback",vi);let Ds=!!yn&&(u.complete&&u.naturalWidth>0&&u.src===yn||We(yn));en&&pe.isReadyForMode(en)&&(ve=en);let ka=!en&&!Ds&&ve&&pe.isReadyForMode(ve)?ve:en,ki=fr?"coding":Ee;ka==="stretch"&&Mt.push("gp-stretch");let hr=!!(at&&ht||ka==="grab_nape"),mr=Ni(ki,{isDragging:hr,isTyping:fr,isWalking:Je!==0,headpat:Xe}),xn=hr||Je!==0||Xe,ma=mr==="coding"&&!xn;hn=ma;let qs=!!ka&&!ma&&pe.isReadyForMode(ka);pe.setMode(ma?null:ka,{activity:ki}),A.update({mode:ma?"none":mr,skin:mt,instantHide:xn,staticFocus:!!ae.staticFocusMode}),te.update({setting:ae.headAccessory||"auto",status:Pe.status||"idle",skin:mt,instantHide:xn||ma}),(ka==="working"||ka==="thinking"||mr!=="none")&&Mt.push("gp-focus-calm"),ma&&Mt.push("gp-has-bongo-sheet"),q.classList.toggle("is-active",ma),q.classList.toggle("is-static",!!ae.staticFocusMode),nr.sync({el:q,skin:mt,staticFocus:!!ae.staticFocusMode||xn}),rr.syncCodingActive(ma&&!ae.staticFocusMode),Gt>we&&!hr&&Mt.push("gp-poke-jelly"),qs&&Mt.push("gp-has-mavatar"),g.className=Mt.join(" ");let Ma=le=>(mt!=="default"?r["skins/"+mt+"/"+le]:r[le])||"",xc=Li(Ma),za=Ci(Ee,{headpat:Xe,dragging:at&&ht,overrideSprite:ha}),js=!1;if(at&&ht||(x.style.display=Ie>12?"none":"",x.style.transform="",x.style.opacity="",z.style.display!=="none"&&(z.style.display="none")),js){u.style.display!=="none"&&(u.style.display="none"),d.style.display!==""&&(d.style.display=""),S!==mt&&(S=mt,h.src=Ma("live-tail.webp"),m.src=Ma("live-ear-l.webp"),s.src=Ma("live-ear-r.webp"),v.src=Ma("live-bangs.webp"),$="",H="");let le=oe&&za.expr==="idle"?"blink":za.expr,de=le==="idle",he=mt+":"+(de?"live-body.webp":"live-body-blank.webp");he!==$&&($=he,y.src=Ma(de?"live-body.webp":"live-body-blank.webp"));let De=de?"":Fi(le),Ht=mt+":"+De;Ht!==H&&(H=Ht,De?(w.src=Ma(De),w.style.display="",v.style.display=""):(w.style.display="none",v.style.display="none")),d.setAttribute("data-expr",le),d.setAttribute("data-ear",za.earMode),d.setAttribute("data-tail",za.tailMode),d.style.transform=Math.abs(za.headTiltDeg)>.05?"rotate("+za.headTiltDeg.toFixed(1)+"deg)":""}else d.style.display!=="none"&&(d.style.display="none");xt?(V.style.display="",V.textContent=xt):V.style.display="none",at&&ht||(g.style.transform="",g.style.transformOrigin=""),Pa++,xa=null}catch(ae){throw xa=String(ae&&ae.stack?ae.stack:ae),ae}},li=function(){if(Va&&clearTimeout(Va),!n())return;let P=As(E?.settings?.bubbleActivity||"normal");Va=setTimeout(()=>{if(!n()){wt();return}try{let ae=Date.now(),Ae=E?.main||{},we=E?.settings||{};if(we.displayMode==="desktop")return;if(we.staticFocusMode){Je!==0&&(Je=0,Se(!0));return}if(!(!Ga(ae)&&Es({isDragging:Ne.isDragging(),isDropping:Ca>ae,isSleeping:Ae.status==="sleeping",isChatOpen:Z.isOpen(),isWaitingReply:Z.isWaiting(),isApprovalActive:Ae.status==="waiting_approval",isAgentBusy:!!(Ae.active&&Ae.status!=="idle"&&Ae.status!=="bored"),isContextMenuOpen:!1,isHiddenByBlacklist:!1,isSettingsOpen:Da()}))){Ae.active&&Je!==0&&(Je=0,Se(!0));return}if(it>ae||ae<gt||Ie>28||Ce||ae-Vt<1e4)return;if(Math.random()<.25){Vt=ae;let lt=Math.max(40,(ra?.clientWidth||500)-96),vt=$e>lt*.65?-1:$e<36?1:Math.random()<.5?-1:1;Je=vt,_e=vt>0;let ut=Math.round(32+Math.random()*68),Et=Math.max(18,Math.min(lt,$e+vt*ut)),Xe=$e-Et;ct&&(clearInterval(ct),ct=null),pt&&(clearTimeout(pt),pt=null),Se(!0),l.style.transition="transform 1.85s cubic-bezier(0.22, 1, 0.36, 1)",l.style.transform="translate3d("+Xe.toFixed(1)+"px,0,0)",ct=setInterval(()=>{if(!n()||Je===0||Ne.isDragging()){clearInterval(ct),ct=null;return}ia++,Se(!1)},240),pt=setTimeout(()=>{if(pt=null,ct&&(clearInterval(ct),ct=null),!n()){wt();return}!Ne.isDragging()&&Je!==0&&($e=Et,l.classList.add("gp-no-trans"),l.style.transition="",l.style.transform="",l.offsetHeight,l.classList.remove("gp-no-trans")),Je=0,Se(!0)},1900)}else{Vt=ae;let lt=we.tonePreset||"catgirl",vt=Jn[lt]||Jn.catgirl,ut=Ts(vt,ze);ze={lastLine:ut.text,lastPose:ut.pose},ft(ut.pose||"happy",ut.text,5600,"\u266A")}}finally{li()}},P)},Ra=function(){if(n()){ee(!1);try{st({type:"pageTelemetry",...Lr()})}catch{}}},ci=function(){n()&&(N&&clearTimeout(N),N=setTimeout(()=>{N=null,n()&&(!document.hidden&&!Ne.isDragging()&&d.style.display!=="none"&&d.getAttribute("data-expr")==="idle"&&(oe=!0,Se(!1),Q&&clearTimeout(Q),Q=setTimeout(()=>{Q=null,oe=!1,n()&&Se(!1)},150)),ci())},_i()))},di=function(){n()&&(L&&clearTimeout(L),L=setTimeout(()=>{if(L=null,!!n()){if(!document.hidden&&!Ne.isDragging()&&d.style.display!=="none"&&d.getAttribute("data-ear")==="idle"){let P=Math.random()<.5?"lr-twitch-l":"lr-twitch-r";d.classList.remove("lr-twitch-l","lr-twitch-r"),d.offsetWidth,d.classList.add(P),I&&clearTimeout(I),I=setTimeout(()=>{I=null,d.classList.remove("lr-twitch-l","lr-twitch-r")},360)}di()}},Pi()))},wt=function(){if(!gi){gi=!0;try{N&&clearTimeout(N)}catch{}try{Q&&clearTimeout(Q)}catch{}try{L&&clearTimeout(L)}catch{}try{I&&clearTimeout(I)}catch{}try{Va&&clearTimeout(Va)}catch{}try{T&&clearTimeout(T)}catch{}try{Ze&&clearTimeout(Ze)}catch{}try{aa&&clearTimeout(aa)}catch{}try{ot&&clearTimeout(ot)}catch{}try{na&&clearTimeout(na)}catch{}try{Wt&&clearTimeout(Wt)}catch{}try{Bt&&clearTimeout(Bt)}catch{}try{pt&&clearTimeout(pt)}catch{}try{ct&&clearInterval(ct)}catch{}try{clearInterval(Fs)}catch{}try{clearInterval(Os)}catch{}try{clearInterval(Rs)}catch{}try{window.removeEventListener("focus",Ra)}catch{}try{window.removeEventListener("blur",Ra)}catch{}try{window.removeEventListener("popstate",mn)}catch{}try{window.removeEventListener("hashchange",mn)}catch{}try{window.removeEventListener("pointermove",be)}catch{}try{Fa&&clearTimeout(Fa)}catch{}try{rr.stop()}catch{}try{C.destroy()}catch{}try{Z.destroy()}catch{}try{pe.destroy()}catch{}try{_.dispose()}catch{}try{Wa.destroy()}catch{}try{nt&&clearTimeout(nt)}catch{}try{Ne.cleanup()}catch{}try{Za&&clearTimeout(Za)}catch{}try{pi.disconnect()}catch{}try{qt&&qt.removeEventListener("input",ir,!0)}catch{}try{l.removeAttribute("data-gp-live"),l.remove()}catch{}if(n()){try{document.getElementById(Jt)?.remove()}catch{}try{document.getElementById(_n)?.remove()}catch{}try{window.__geminiComposerPetInst===a&&(window.__geminiComposerPetInst=null)}catch{}try{window.__geminiComposerPet?.destroy===wt&&(window.__geminiComposerPet=null)}catch{}}}};if(window.__geminiComposerPet&&window.__geminiComposerPet.version===Qn&&(window.__geminiComposerPet.getDebugState?.()?.dockCount||0)>0)return window.__geminiComposerPet.setState(t),"already-mounted";try{window.__geminiComposerPet?.destroy?.()}catch{}try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(P=>{P.removeAttribute("data-gp-live"),P.remove()}),document.querySelectorAll("[data-gp-meter-live]").forEach(P=>P.remove())}catch{}let a="gp-"+Math.random().toString(36).slice(2)+"-"+Date.now();window.__geminiComposerPetInst=a;let n=()=>window.__geminiComposerPetInst===a,r=e||{},i=[];setTimeout(()=>{try{for(let P of Object.values(r)){let ae=new Image;ae.src=P,typeof ae.decode=="function"&&ae.decode().catch(()=>{}),i.push(ae)}}catch{}},80);let o=document.getElementById(_n);o||(o=document.createElement("style"),o.id=_n,document.head.appendChild(o)),o.textContent=ro;let l=document.createElement("div");l.id="ag-gemini-pet-dock",l.setAttribute("data-ag-no-i18n",""),l.setAttribute("data-ag-owned","1"),l.setAttribute("data-gp-live","1"),l.setAttribute("data-gp-inst",a);let f=document.createElement("div");f.className="gp-toast",f.style.display="none",f.innerHTML='<div class="gp-toast-row"><span class="gp-toast-dot"></span><span class="gp-toast-txt"></span></div>';let p=f.querySelector(".gp-toast-txt"),b=document.createElement("div");b.className="gp-stage";let c=document.createElement("div");c.className="gp-chibis",c.style.display="none";let g=document.createElement("div");g.className="gp-main",g.title="\u6309\u4F4F\u62D6\u62FD(\u677E\u624B\u81EA\u7136\u4E0B\u843D \xB7 \u6447\u6643\u4F1A\u6655) \xB7 \u5355\u51FB\u8DA3\u5473\u52A8\u4F5C \xB7 \u53CC\u51FB\u6478\u5934 \xB7 \u53F3\u952E\u5207\u6362\u8DB4\u7740/\u7AD9\u7ACB";let x=document.createElement("div");x.className="gp-shadow";let u=document.createElement("img");u.alt="Gemini \u5A18";let d=document.createElement("div");d.className="lr-stage",d.style.display="none";let h=document.createElement("img");h.className="lr-tail";let m=document.createElement("img");m.className="lr-ear-l";let s=document.createElement("img");s.className="lr-ear-r";let y=document.createElement("img");y.className="lr-body",y.alt="Gemini \u5A18";let w=document.createElement("img");w.className="lr-expr",w.style.display="none";let v=document.createElement("img");v.className="lr-bangs",v.style.display="none",d.appendChild(h),d.appendChild(m),d.appendChild(s),d.appendChild(y),d.appendChild(w),d.appendChild(v);let S="",$="",H="",oe=!1,N=null,Q=null,L=null,I=null,z=document.createElement("div");z.className="gp-rig",z.style.display="none";let Y=document.createElement("img");Y.className="gp-rig-tail";let M=document.createElement("img");M.className="gp-rig-legl";let W=document.createElement("img");W.className="gp-rig-legr";let X=document.createElement("img");X.className="gp-rig-body",z.appendChild(Y),z.appendChild(M),z.appendChild(W),z.appendChild(X);let O=ho({onHop:()=>{ge.play("CHIME"),st({type:"interaction",kind:"props"}),ft("happy","\u50CF\u7D20\u5C0F\u4F19\u4F34\u548C\u5C0F\u4ED9\u4EBA\u638C\u4E5F\u5728\u8F93\u5165\u6846\u966A\u7740\u4E3B\u4EBA\u55B5\u2726",2400,"\u2726")}}),K=document.createElement("div");K.className="gp-sentinel-slot",K.style.display="none";let G=document.createElement("div");G.className="gp-stack",G.style.display="none";let E=t,Z=Lo({getState:()=>E,sendCmd:P=>st(P),isAlive:n,ignoreOutsideEls:[f],onOpenChange(P){P?(ge.unlock(),J()):Z.isWaiting()||ii("","",0),Se(!0)},onBeforeSend(){ge.unlock(),Je!==0&&(ct&&(clearInterval(ct),ct=null),pt&&(clearTimeout(pt),pt=null),Je=0,l.style.transition="",l.style.transform=""),Bt&&(clearTimeout(Bt),Bt=null),Dt="",La="",da=0},onMoodState:(P,ae,Ae)=>ii(P,ae,Ae),onSound:P=>ge.play(P),onRender:P=>Se(P)}),V=document.createElement("span");V.className="gp-fx",V.style.display="none";let ne=document.createElement("div");ne.className="gp-chips",ne.style.display="none",f.appendChild(ne);let se=!1,ce="",j="",T=null,_=_o({autoHideMs:7e3,storage:typeof window<"u"?window.sessionStorage:null,onChange:()=>{n()&&Se(!0)}});f.addEventListener("mouseenter",()=>{se=!0,_.setHover(!0)}),f.addEventListener("mouseleave",()=>{se=!1,_.setHover(!1)}),g.appendChild(x),g.appendChild(u),g.appendChild(d),g.appendChild(z);let B=document.createElement("canvas");B.className="gp-mavatar-canvas",B.setAttribute("aria-hidden","true");let R=document.createElement("canvas");R.className="gp-mavatar-canvas gp-mavatar-grab",R.setAttribute("data-variant","grab_nape"),R.setAttribute("aria-hidden","true");let q=document.createElement("div");q.className="gp-bongo-sheet",q.setAttribute("aria-hidden","true");let A=qi({surface:"composer"}),U="",C=no({dock:l,sendCmd:st,esc:Fe,getConversationId:k});g.appendChild(B),g.appendChild(R),g.appendChild(q),g.appendChild(A.el),g.appendChild(V);let F="http://127.0.0.1:47921";for(let P of Object.values(r)){let ae=String(P||"").match(/^(https?:\/\/127\.0\.0\.1:\d+)\//);if(ae){F=ae[1];break}}let te=Gi({surface:"composer",baseUrl:F+"/sprites",cacheBust:"acc-v2"});g.insertBefore(te.el,V);let ie=P=>{let ae=String(P||"").endsWith("-grab-nape")?"__mavatar/default-grab-nape":"__mavatar/default",Ae=r["__mavatar/"+P]||r[ae]||"";if(!Ae)return null;let we=atob(Ae),Pe=new Uint8Array(we.length);for(let lt=0;lt<we.length;lt++)Pe[lt]=we.charCodeAt(lt);return Pe},pe=ks({canvas:B,grabCanvas:R,mavatarBaseUrl:F+"/mavatar",resolveMavatarBytes:ie,initialSkin:t?.settings?.skin||"default",onReady:()=>{n()&&Se(!0)},onFallback:()=>{n()&&Se(!0)}}),be=P=>{if(!n()||!B.isConnected)return;let ae=B.getBoundingClientRect();if(!ae.width||!ae.height)return;let Ae=ae.left+ae.width*.5,we=ae.top+ae.height*.42,Pe=Math.max(-1,Math.min(1,(P.clientX-Ae)/260)),lt=Math.max(-1,Math.min(1,(P.clientY-we)/220));pe.setPointer(Pe,lt)};window.addEventListener("pointermove",be,{passive:!0}),b.appendChild(c),b.appendChild(O),b.appendChild(g),l.appendChild(K),l.appendChild(G),l.appendChild(Z.el),l.appendChild(Z.fabEl),l.appendChild(f),l.appendChild(b);let ye="",xe=new Set,ve="idle",Te="",re="",ue="",Le=!1,Me=0,je="",He=0,Be="";try{let P=window.sessionStorage?.getItem("gp_seen_compaction_key")||"";P&&(je=P,Be=P)}catch{}let tt=!1,nt=null,At=!1;l.addEventListener("mouseenter",()=>{At=!0,E?.sentinel?.context?.state==="AMNESIA_WINDOW"&&Se(!1)}),l.addEventListener("mouseleave",()=>{At=!1,E?.sentinel?.context?.state==="AMNESIA_WINDOW"&&Se(!1)});let rt=new Map,Nt=Po(),ge=Ms({isEnabled:()=>E?.settings?.soundEnabled!==!1}),ze={lastLine:"",lastPose:""},it=0,ot=null,dt=!1,$e=54,Ie=0,Ce="",Ye="",ya="",ca="",gt=0,aa=null,Dt="",La="",da=0,Bt=null,Je=0,Ca=0,na=null,Gt=0,Wt=null,va=!1,_e=!1,_a="",Pa=0,xa=null,ra=null,qt=null,wa=[],Vt=Date.now(),ia=0,D=600,fe="",ke=0,Ze=null,pt=null,ct=null,_t=null,er=null,tr=!1,ni=0,Ne=null,fn=0,Fa=null,nr=$i({baseUrl:F+"/sprites",cacheBust:"bongo-v2"}),hn=!1,rr=zi({isActive:()=>!!(n()&&E?.settings?.displayMode!=="desktop"&&!E?.settings?.staticFocusMode&&!Ne?.isDragging()),onTap:(P,ae,Ae)=>{hn||A.tapPaw(Ae),nr.tapForHand(Ae)},onRest:()=>{hn||A.setRest(),nr.rest()},onSpark:P=>{hn||A.spawnSpark(P)}}),Oa=null;f.addEventListener("mousedown",P=>{P.stopPropagation(),Oa={x:P.clientX,y:P.clientY}}),f.addEventListener("click",P=>{if(P.stopPropagation(),Ne.isDragging()||E?.main?.status==="waiting_approval")return;if(Oa&&Math.hypot(P.clientX-Oa.x,P.clientY-Oa.y)>=5){Oa=null;return}if(Oa=null,_.isActive()&&!E?.subagents?.length&&E?.main?.status==="celebrating"){_.dismiss();return}let ae=String(p.getAttribute("data-raw-msg")||"").trim();Z.isOpen()?Z.close():Z.open({seedLine:ae})}),Ne=vo({dock:l,mainEl:g,mainImgEl:u,liveRigEl:d,shadowEl:x,rigEl:z,rigTailEl:Y,rigLegLEl:M,rigLegREl:W,rigBodyEl:X,toastEl:f,toastTxtEl:p,fxEl:V,sprites:r,getState:()=>E,isAlive:n,getCustomRight:()=>$e,setCustomRight:P=>{$e=P},getCustomLift:()=>Ie,setCustomLift:P=>{Ie=P},getManualPose:()=>Ce,setManualPose:P=>{Ce=P},getFlipLeft:()=>_e,setFlipLeft:P=>{_e=P},setWalkingDir:P=>{Je=P},getCurrentAnchor:()=>ra,setLastActivityAt:P=>{Vt=P},getLastMainFile:()=>ye,setLastMainFile:P=>{ye=P},getQuotaInfo:()=>_t,render:P=>Se(P),setTempReaction:ft,triggerHeadpat:Ls,onSound:P=>ge.play(P),onInteraction:(P,ae)=>st({type:"interaction",kind:P,detail:ae}),onAmbientPoke:P=>st({type:"ambientPoke",kind:P}),onPokeEffect:()=>oi(!0),onDragMotion:P=>pe.setDragMotion(P),isAiActive:()=>Ga(),onLandBounce:P=>{va=!0,ge.play("BOING"),na&&(clearTimeout(na),na=null),Ca=Date.now()+P,Se(!0),na=setTimeout(()=>{na=null,Ca=0,n()&&Se(!0)},P+20)}});let Wa=Co({findAnchor:Fn,isConnected:()=>l.isConnected,mountToAnchor:Cs,debounceMs:120}),ga=null;ga=Mo({getState:()=>E,sendCmd:st,getQuotaThreshold:si,getQuotaInfo:()=>_t,reEvaluateQuota:()=>{tr=!1,er&&or(er)},getManualPose:()=>Ce,setManualPose:P=>{Ce=P,Ie=0},resetPetPosition:()=>{$e=54,Ie=0,Ce="",Ye="",gt=0},onPersonaPreview:P=>{let ae=Zi(P);ft("happy",ae.text,3400,""),Ji(g,ae.fx)},render:P=>Se(P)});let Fs=setInterval(()=>{if(!n()){wt();return}if((E?.settings||{}).displayMode==="desktop"||Ne.isDragging()||Ga()||Z.isOpen()||it>Date.now()||Date.now()<gt||Ce)return;((E?.main?.status||"idle")==="idle"||Je!==0)&&(ia++,Se(!1))},850),Va=null;li();let Za=null,pi=new MutationObserver(()=>{if(!n()){wt();return}l.isConnected||Wa.scheduleProbe("dom_mutation"),!Za&&(Za=setTimeout(()=>{if(Za=null,!n()){wt();return}ri(),!l.isConnected&&Wa.probe("dom_mutation")&&Se(!0),!Ne.isDragging()&&Da()&&ga.ensureSettingsMounted()},120))});pi.observe(document.body,{childList:!0,subtree:!0});async function sr(){let P=await po();P&&or(P)}let Os=setInterval(()=>{if(!n()){wt();return}sr()},15e3);setTimeout(()=>{if(!n()){wt();return}sr()},1500);let mn=()=>{n()&&ee(!1)},Rs=setInterval(Ra,2500);window.addEventListener("focus",Ra),window.addEventListener("blur",Ra),window.addEventListener("popstate",mn),window.addEventListener("hashchange",mn),setTimeout(Ra,600),ci(),di();let gi=!1,ui=0,fi=0;return window.__geminiComposerPet={version:Qn,setState(P){if(!n()){wt();return}if(Ne.isDragging()){E=P;return}E=P,P?.meter&&C.update(P.meter);let ae=Date.now();P?.visionResult?.ts&&P.visionResult.ts!==ui?(ui=P.visionResult.ts,ft("vision",P.visionResult.text,8e3,"\u{1F440}")):P?.energy?.breakDue&&ae-fi>6e5?(fi=ae,ft("pomodoro","\u4E3B\u4EBA\u5DF2\u7ECF\u8FDE\u7EED\u4E13\u6CE8 "+P.energy.workMinutes+" \u5206\u949F\u5566\uFF0C\u8D77\u8EAB\u559D\u53E3\u6C34\u4F38\u4E2A\u61D2\u8170\u55B5\u{1F4A7}",7500,"\u{1F4A7}")):Se(!1),Da()&&ga.ensureSettingsMounted()},setPose(P){return Ce=P||"",Ie=0,Se(!0),Ce},playAction(P){return P==="drink"?ft("drink","\u5428\u5428\u5428\uFF5E\u8865\u6EE1\u80FD\u91CF\u7EE7\u7EED\u5E72\u6D3B\uFF01",3200,"\u{1F4A7}"):P==="stretch"?ft("stretch","\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726"):P==="dizzy"?ft("dizzy","\u55B5\u545C\u545C\u2026\u6655\u5934\u8F6C\u5411\u4E86 >_<",3600,"\u{1F4AB}"):P==="loaf"?(Ce="loaf",Ie=0,Ye="",gt=0,Se(!0)):P==="stand"&&($e=54,Ce="",Ie=0,Ye="",gt=0,Ne.setShakeScore(0),l.style.transform="",l.style.transition="",Se(!0)),!0},mountSettings(){return ga.ensureSettingsMounted()},checkQuota(P){return P?or(P):sr().then(()=>_t)},onChatEvent(P){if(!(!n()||!P||typeof P!="object")){if(P.type==="confirmationActionResult"){if(P.acted){let ae=P.mode==="composer_reply"?"\u5DF2\u62CD\u677F\u901A\u8FC7\uFF0C\u5DF2\u5728\u5BF9\u5E94\u4F1A\u8BDD\u81EA\u52A8\u53D1\u9001\u786E\u8BA4\u7EE7\u7EED\u6267\u884C":"\u5DF2\u62CD\u677F\u901A\u8FC7\uFF1A\u70B9\u51FB\u4E86\u300C"+(P.label||"\u786E\u8BA4")+"\u300D";ft("happy",ae,3200)}else{try{let we=String(P.id||"").replace(/"/g,'\\"');G.querySelectorAll('[data-gpc-act][data-gpc-id="'+we+'"]').forEach(Pe=>{Pe.disabled=!1})}catch{}let Ae={editor_not_empty:"\u8BE5\u4F1A\u8BDD\u8F93\u5165\u6846\u6709\u672A\u53D1\u8349\u7A3F\uFF0C\u5DF2\u5207\u8FC7\u53BB\u9632\u8986\u76D6",agent_running:"\u8BE5\u4F1A\u8BDD\u4ECD\u5728\u8FD0\u884C\u4E2D\uFF0C\u5DF2\u5207\u8FC7\u53BB\u67E5\u770B",conv_link_not_found:"\u672A\u5728\u4FA7\u8FB9\u680F\u627E\u5230\u8BE5\u4F1A\u8BDD",switch_timeout:"\u5207\u6362\u4F1A\u8BDD\u8D85\u65F6\uFF0C\u8BF7\u624B\u52A8\u67E5\u770B",needs_feedback:"\u9700\u8981\u8865\u5145\u62D2\u7EDD\u539F\u56E0\uFF0C\u5DF2\u5207\u5230\u8F93\u5165\u6846"}[P.reason]||"\u672A\u547D\u4E2D\u53EF\u70B9\u6309\u94AE\uFF0C\u5DF2\u5207\u5230\u5BF9\u5E94\u4F1A\u8BDD\u4F9B\u4F60\u786E\u8BA4";ft("asking",Ae,3600)}return}C.handleEvent(P)||ga?.handleEvent?.(P)||Z.handleEvent(P)}},getTelemetry(){return Lr()},tryClickApproval(P,ae="approval"){return Tr(P,ae)},executeConfirmationAction(P,ae="approval",Ae={}){return uo(P,ae,Ae)},focusConfirmation(P="plan_review",ae={}){return ae&&ae.sessionId?fo(P,ae):Rn(P)},getDebugState(){return{version:Qn,spriteCount:Object.keys(r).length,dockCount:document.querySelectorAll("#ag-gemini-pet-dock").length,customRightPx:$e,customLiftPx:Ie,manualPose:Ce,tempMood:Ye,shakeScore:Ne.getShakeScore(),dragging:Ne.isDragging(),renderCount:Pa,lastRenderError:xa,mavatarReady:pe.isReady(),mavatarError:pe.getLastError(),quotaInfo:_t,sentinel:Wa.getSnapshot()}},destroy:wt},t?.meter&&C.update(t.meter),ee(!0),Se(!0),Da()&&ga.ensureSettingsMounted(),"mounted"}catch(a){try{destroySelf()}catch{}return"err:"+String(a&&a.stack?a.stack:a)}}if(typeof window<"u"&&window.__GP_BOOT_STATE__){let e=bc(window.__GP_BOOT_SPRITES__,window.__GP_BOOT_STATE__);window.__GP_BOOT_RESULT__=e}})();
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
