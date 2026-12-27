(()=>{function Oe(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Tn(e){return String(e||"").replace(/\s*✦+/g,"").trim()}var Si={idle:"\u5F85\u673A\u6478\u9C7C",bored:"\u65E0\u804A\u6643\u60A0",sleeping:"\u6253\u76F9\u4F11\u7720",thinking:"\u601D\u8003\u89C4\u5212",reading:"\u9605\u8BFB\u8D44\u6599",writing:"\u7F16\u5199\u4EE3\u7801",coding:"\u7F16\u5199\u4EE3\u7801",working:"\u7F16\u5199\u4EE3\u7801",terminal:"\u8FD0\u884C\u7EC8\u7AEF",searching:"\u8054\u7F51\u68C0\u7D22",browser:"\u64CD\u63A7\u7F51\u9875",delegating:"\u6307\u6325\u5B50\u4EE3\u7406",celebrating:"\u5E86\u795D\u80DC\u5229",praising:"\u6478\u5934\u5938\u5938",praised:"\u88AB\u6478\u5934\u4E2D",waiting:"\u7B49\u4F60\u56DE\u5E94",waiting_approval:"\u7B49\u5F85\u5BA1\u6279",error:"\u9047\u5230\u5F02\u5E38",loaf:"\u8DB4\u7740\u5C0F\u61A9",floating:"\u53CD\u91CD\u529B\u6D6E\u7A7A",drink:"\u559D\u6C34\u5145\u80FD",stretch:"\u4F38\u61D2\u8170\u4E2D",tired:"\u7535\u91CF\u544A\u6025",happy:"\u5F00\u5FC3\u96C0\u8DC3",proud:"\u5F97\u610F\u6D0B\u6D0B",puffed:"\u9F13\u8138\u50B2\u5A07",coaxed:"\u987A\u6BDB\u54C4\u597D",yawn:"\u72AF\u56F0\u6253\u54C8\u6B20",surprised:"\u5413\u4E86\u4E00\u8DF3",dizzy:"\u6655\u5934\u8F6C\u5411",redhot:"\u70B8\u6BDB\u7EA2\u6E29",forgiven:"\u52C9\u5F3A\u539F\u8C05",sulk:"\u59D4\u5C48\u6487\u5634",listening:"\u8BA4\u771F\u8046\u542C",vision:"\u770B\u5C4F\u5E55\u4E2D",pomodoro:"\u559D\u8336\u4F11\u606F"},Mr={idle:"idle.webp",bored:"hum.webp",sleeping:"sleeping.webp",thinking:"thinking.webp",reading:"reading.webp",writing:"writing.webp",coding:"writing.webp",working:"writing.webp",terminal:"running.webp",searching:"searching.webp",browser:"searching.webp",delegating:"delegating.webp",celebrating:"celebrate-confetti.webp",praising:"happy.webp",waiting:"asking.webp",waiting_approval:"approval-wave.webp",error:"oops.webp",loaf:"loaf.webp",floating:"float.webp",tired:"tired.webp",drink:"drink.webp",stretch:"stretch.webp",yawn:"yawn.webp",puffed:"puffed.webp",coaxed:"coaxed.webp",proud:"proud.webp",happy:"happy.webp",listening:"listening.webp",surprised:"surprised.webp",dizzy:"dizzy.webp",redhot:"redhot.webp",forgiven:"forgiven.webp",sulk:"sulk.webp",vision:"vision-peek.webp",pomodoro:"pomodoro-tea.webp",pat:"pat.webp",compact:"compact.webp",grab_nape:"grab-nape-squint.webp",dangle1:"dangle-1.webp",dangle2:"dangle-2.webp"};var Ai=`
.gp-sentinel-slot{display:flex;flex-direction:column;align-items:flex-end;gap:4px;max-width:min(320px,100%);box-sizing:border-box;pointer-events:none;}
.gp-sentinel-row{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px;align-items:center;max-width:100%;margin-bottom:6px;box-sizing:border-box;pointer-events:none;}
.gp-sentinel-dot{width:6px;height:6px;border-radius:999px;background:var(--pet-accent,#8FA2FF);flex:0 0 auto;}
.gp-sentinel-dot.is-warn{background:#fdd663;}
.gp-sentinel-dot.is-alert{background:#f28b82;}
.gp-sentinel-dot.is-accent{background:var(--pet-accent,#8FA2FF);}
.gp-sentinel-sweat{display:inline-flex;align-items:center;gap:7px;padding:7px 13px;border-radius:16px;font-size:12.5px;font-weight:450;line-height:1.45;letter-spacing:0.1px;background:rgba(27,28,31,.96);color:#e3e3e3;border:1px solid rgba(255,255,255,.08);box-shadow:0 8px 24px -6px rgba(0,0,0,.48),0 2px 6px rgba(0,0,0,.24);pointer-events:none;}
.gp-sentinel-pill{display:inline-flex;flex-wrap:wrap;align-items:center;gap:6px;max-width:min(320px,100%);padding:8px 13px;border-radius:16px;font-size:12.5px;font-weight:450;line-height:1.45;letter-spacing:0.1px;background:rgba(27,28,31,.96);color:#e3e3e3;border:1px solid rgba(255,255,255,.08);box-sizing:border-box;overflow:hidden;pointer-events:auto;box-shadow:0 8px 24px -6px rgba(0,0,0,.48),0 2px 6px rgba(0,0,0,.24);}
.gp-sentinel-pill.amnesia{flex-direction:column;align-items:flex-start;gap:6px;}
.gp-sentinel-pill.alert{border-color:rgba(242,139,130,.36);}
.gp-sentinel-head{display:flex;align-items:center;gap:7px;width:100%;white-space:nowrap;}
.gp-sentinel-title{white-space:nowrap;}
.gp-sentinel-close{border:none;background:transparent;color:#9aa0a6;font-size:14px;line-height:1;padding:0 2px;margin-left:auto;cursor:pointer;transition:color 140ms cubic-bezier(0.2,0,0,1);}
.gp-sentinel-close:hover{color:#e3e3e3;}
.gp-sentinel-anchors{display:flex;flex-wrap:wrap;gap:5px;max-width:100%;}
.gp-sentinel-btn{border:1px solid rgba(255,255,255,.10);background:rgba(255,255,255,.07);color:#e3e3e3;border-radius:999px;padding:3px 10px;font-size:11px;font-weight:500;line-height:1.35;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;box-sizing:border-box;cursor:pointer;transition:background-color 140ms cubic-bezier(0.2,0,0,1),border-color 140ms cubic-bezier(0.2,0,0,1),color 140ms cubic-bezier(0.2,0,0,1);}
.gp-sentinel-btn:hover{background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.18);color:#ffffff;}
.gp-debrief-card{background:rgba(27,28,31,.96);color:#e3e3e3;border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:10px 13px;font-size:12.5px;line-height:1.45;box-shadow:0 8px 24px -6px rgba(0,0,0,.48),0 2px 6px rgba(0,0,0,.24);pointer-events:auto;max-width:min(320px,100%);box-sizing:border-box;}
.gp-debrief-card[data-sev="alert"]{border-color:rgba(242,139,130,.4);}
.gp-debrief-card[data-sev="warn"]{border-color:rgba(253,214,99,.38);}
.gp-debrief-head{display:flex;align-items:center;gap:7px;margin-bottom:4px;font-size:12px;font-weight:600;color:#e3e3e3;}
.gp-debrief-actions{display:flex;align-items:center;gap:6px;margin-top:8px;}
.gp-debrief-tl{margin:6px 0 0;padding:6px 0 0 14px;border-top:1px solid rgba(255,255,255,.08);font-size:11px;color:#9aa0a6;max-height:120px;overflow-y:auto;}
.gp-debrief-tl li{margin-bottom:2px;}
`;function Sr(e,{includeParent:t=!1}={}){let a=String(e||"").trim();if(!a)return"";let n=a.includes("\\")?"\\":"/",r=a.split(/[\\/]+/).filter(Boolean);return r.length===0?a:!t||r.length===1?r[r.length-1]:`${r[r.length-2]}${n}${r[r.length-1]}`}var Ei=8e3;function Ln(e){if(!e||e.state!=="AMNESIA_WINDOW")return"";let t=Number(e.lastCompactionAt||0);if(t>0)return`ts:${t}`;let a=Array.isArray(e.anchors)?e.anchors.slice(0,3).join(","):"";return a?`anc:${a}`:"amnesia:1"}function _n(e,t={}){let a=e||{},n=a.sentinel?.loop||{},r=a.sentinel?.context||{},i=a.duty||{},l=(a.settings||{}).compactNotify!==!1,f=String(a.main?.status||""),p=f==="idle"||f==="sleeping"||f==="bored",m=Number(r.lastCompactionAt||0),c=Ln(r),g=!!(t.dismissedCompactionAt&&m&&t.dismissedCompactionAt===m),v=!!(t.dismissedCompactionKey&&c&&t.dismissedCompactionKey===c),d=g||v,h=!!t.amnesiaUiExpired,b=!!t.hovered,u=r.state==="HEAVY"||r.state==="FATIGUED",s=l&&r.state==="AMNESIA_WINDOW"&&!d&&!h&&(b||!p),y=Array.isArray(r.anchors)?r.anchors.slice(0,3):[],w=n.state==="ALERT",x=i.state==="DEBRIEF_READY"&&!!i.say,S=Array.isArray(i.timeline)?i.timeline.slice(0,8):[];return{showSweat:u,showAmnesia:s,lastCompactionAt:m,anchors:y,showLoopAlert:w,loopDiagnosis:String(n.diagnosis||n.say||"\u68C0\u6D4B\u5230\u91CD\u590D\u62A5\u9519\u6253\u8F6C"),loopTarget:String(n.target||""),showDebrief:x,debriefSay:String(i.say||""),debriefSeverity:String(i.severity||"info"),timeline:S,digest:[u?1:0,s?1:0,y.join(","),w?n.digest||"1":"0",x?i.digest||i.say:"0"].join("|")}}function Ti({surface:e="desktop",state:t,badgeOpts:a}={}){let n=_n(t,a);if(!n.showSweat&&!n.showAmnesia&&!n.showLoopAlert)return"";let r=['<div class="gp-sentinel-row" data-surface="'+Oe(e)+'">'];if(n.showSweat&&r.push('<span class="gp-sentinel-sweat" aria-hidden="true"><span class="gp-sentinel-dot"></span><span>\u4E0A\u4E0B\u6587\u504F\u91CD</span></span>'),n.showAmnesia){let i=new Map;for(let l of n.anchors){let f=Sr(l);i.set(f,(i.get(f)||0)+1)}let o=n.anchors.map(l=>{let f=Sr(l),p=Sr(l,{includeParent:(i.get(f)||0)>1});return'<button type="button" class="gp-sentinel-btn" data-gp-anchor-copy="'+Oe(l)+'" title="'+Oe(l)+'">'+Oe(p)+"</button>"}).join("");r.push('<div class="gp-sentinel-pill amnesia" data-gp-sentinel="amnesia"><div class="gp-sentinel-head"><span class="gp-sentinel-dot is-warn" aria-hidden="true"></span><span class="gp-sentinel-title">\u521A\u538B\u7F29\u8FC7</span><button type="button" class="gp-sentinel-close" data-gp-amnesia-close="1" title="\u5173\u95ED\u63D0\u793A" aria-label="\u5173\u95ED">\xD7</button></div>'+(o?'<div class="gp-sentinel-anchors">'+o+"</div>":"")+"</div>")}return n.showLoopAlert&&r.push('<div class="gp-sentinel-pill alert" data-gp-sentinel="loop"><span class="gp-sentinel-dot is-alert" aria-hidden="true"></span><span>'+Oe(n.loopDiagnosis.slice(0,32))+'</span><button type="button" class="gp-sentinel-btn" data-gp-sentinel-copy="'+Oe(n.loopDiagnosis)+'">\u590D\u5236</button><button type="button" class="gp-sentinel-btn" data-gp-sentinel-snooze="1">\u7A0D\u540E</button></div>'),r.push("</div>"),r.join("")}function Li({surface:e="desktop",state:t,expanded:a=!1}={}){let n=_n(t);if(!n.showDebrief)return"";let r=a&&n.timeline.length?'<ul class="gp-debrief-tl">'+n.timeline.map(o=>"<li>"+Oe(o.text||o.type||"")+"</li>").join("")+"</ul>":"",i=n.timeline.length?'<button type="button" class="gp-sentinel-btn" data-gp-duty-toggle="1">'+(a?"\u6536\u8D77\u6D41\u6C34":"\u5C55\u5F00\u6D41\u6C34("+n.timeline.length+")")+"</button>":"";return'<div class="gp-debrief-card" data-surface="'+Oe(e)+'" data-sev="'+Oe(n.debriefSeverity)+'"><div class="gp-debrief-head"><span class="gp-sentinel-dot is-accent" aria-hidden="true"></span><span>\u79BB\u5EA7\u4EA4\u63A5\u73ED</span></div><div>'+Oe(n.debriefSay)+'</div><div class="gp-debrief-actions">'+i+'<button type="button" class="gp-sentinel-btn" data-gp-duty-ack="1">\u77E5\u9053\u4E86</button></div>'+r+"</div>"}var Zs=Object.freeze(["live-tail.webp","live-ear-l.webp","live-ear-r.webp","live-body.webp","live-body-blank.webp","live-bangs.webp"]),Fc=Object.freeze(["idle","blink","happy","squint","thinking","sleeping","surprised"]),Ar=Object.freeze({earL:"26.7% 18.4%",earR:"63.6% 15.0%",tail:"71.3% 78.4%"});function _i(e){return typeof e!="function"?!1:Zs.every(t=>!!e(t))}function Ci(e="idle",t={}){let a=String(e||"idle").toLowerCase(),{headpat:n=!1,peeking:r=!1,dragging:i=!1,overrideSprite:o=""}=t;return i?{expr:"squint",earMode:"airplane",tailMode:"rest",headTiltDeg:0,useSingleFallback:!0}:r||o==="edge_right_peek.webp"||o==="edge_left_peek.webp"?{expr:"idle",earMode:"idle",tailMode:"idle",headTiltDeg:0,useSingleFallback:!0}:a==="loaf"||o==="loaf.webp"||o==="chibi/f19.webp"?{expr:"idle",earMode:"idle",tailMode:"rest",headTiltDeg:0,useSingleFallback:!0}:n||a==="pat"?{expr:"squint",earMode:"perk",tailMode:"wag",headTiltDeg:1.5,useSingleFallback:!1}:a==="thinking"||a==="planning"||a==="reading"||a==="writing"||a==="coding"||a==="searching"||a==="running"||a==="delegating"||a==="terminal"||a==="vision"?{expr:"thinking",earMode:"think",tailMode:"think",headTiltDeg:-2.4,useSingleFallback:!1}:a==="happy"||a==="celebrating"||a==="proud"||a==="praising"||a==="coaxed"||a==="forgiven"||a==="drink"||a==="stretch"?{expr:"happy",earMode:"perk",tailMode:"wag",headTiltDeg:0,useSingleFallback:!1}:a==="sleeping"||a==="tired"||a==="yawn"?{expr:"sleeping",earMode:"rest",tailMode:"rest",headTiltDeg:2,useSingleFallback:!1}:a==="surprised"||a==="waiting_approval"||a==="asking"||a==="oops"?{expr:"surprised",earMode:"perk",tailMode:"alert",headTiltDeg:0,useSingleFallback:!1}:a==="dizzy"||a==="redhot"||a==="puffed"||a==="sulk"||a==="error"?{expr:"squint",earMode:"airplane",tailMode:"alert",headTiltDeg:0,useSingleFallback:!1}:a==="floating"||a==="float"?{expr:"happy",earMode:"perk",tailMode:"idle",headTiltDeg:0,useSingleFallback:!1}:{expr:"idle",earMode:"idle",tailMode:"idle",headTiltDeg:0,useSingleFallback:!1}}function Pi(e=Math.random){let t=Math.max(0,Math.min(1,Number(e())||0));return Math.round(3500+t*2e3)}function Oi(e=Math.random){let t=Math.max(0,Math.min(1,Number(e())||0));return Math.round(4800+t*4200)}function Fi(e){return!e||e==="idle"?"":`live-expr-${e}.webp`}var Ri=`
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
`;var Lt=Object.freeze({breathPeriodSec:3.8,tapPressPx:3.5,tapDurationMs:115,restReturnMs:220,userInputMinGapMs:70,burstMinTaps:2,burstMaxTaps:4,tapStepMinMs:135,tapStepMaxMs:195,pauseMinMs:1200,pauseMaxMs:2400,sparkProbability:.45});function Ks(e=Math.random){let t=Lt.burstMaxTaps-Lt.burstMinTaps+1,a=Math.max(0,Math.min(.999999,Number(e())||0));return Lt.burstMinTaps+Math.floor(a*t)}function Js(e=Math.random){let t=Math.max(0,Math.min(1,Number(e())||0));return Math.round(Lt.pauseMinMs+t*(Lt.pauseMaxMs-Lt.pauseMinMs))}function Qs(e=Math.random){let t=Math.max(0,Math.min(1,Number(e())||0));return Math.round(Lt.tapStepMinMs+t*(Lt.tapStepMaxMs-Lt.tapStepMinMs))}function zi(e,t){e&&(e.classList.remove(t),e.offsetWidth,e.classList.add(t))}function Bi(e,{sparkClass:t="gp-prop-spark",hand:a="",symbols:n=["\u2726","+"],rng:r=Math.random}={}){if(!e||typeof document>"u"||e.querySelectorAll("."+t).length>=2)return null;let i=document.createElement("span");i.className=t,i.setAttribute("aria-hidden","true");let o=Number(r())||0,l=Number(r())||0,f=Math.round((o-.5)*12),m=Math.round((a==="left"?-14:a==="right"?14:0)+(l-.5)*10);return i.style.setProperty("--sp-dx",`${f}px`),i.style.left=`calc(50% + ${m}px)`,i.textContent=n[Math.floor((Number(r())||0)*n.length)%n.length]||"\u2726",e.appendChild(i),setTimeout(()=>{try{i.remove()}catch{}},850),i}var rn="typing-bongo-sheet.webp",Cn="typing-bongo.webp";function Ia(e,t){let a=String(t||"").trim();return!a||!e||/^data:/i.test(e)?e:`${e}${e.includes("?")?"&":"?"}v=${encodeURIComponent(a)}`}function el(e,{baseUrl:t="/sprites",cacheBust:a=""}={}){let n=String(e||"").trim();if(!n)return Ia(`${t}/${rn}`,a);if(n.includes(rn))return Ia(n,a);if(n.includes(Cn))return Ia(n.replace(Cn,rn),a);if(/^(?:https?:|\/|data:)/i.test(n))return Ia(n,a);let r=n.toLowerCase(),i=r==="default"?`${t}/${rn}`:`${t}/skins/${encodeURIComponent(r)}/${rn}`;return Ia(i,a)}function tl(e="default",{baseUrl:t="/sprites",cacheBust:a=""}={}){let n=String(e||"default").trim().toLowerCase(),r=n==="default"?`${t}/${Cn}`:`${t}/skins/${encodeURIComponent(n)}/${Cn}`;return Ia(r,a)}function $i({baseUrl:e="/sprites",cacheBust:t="",imageFactory:a=()=>typeof Image<"u"?new Image:null,onReadyChange:n=null}={}){let r=new Set,i=new Set,o=new Map,l="default",f=0,p=null;function m(y=l){return el(y,{baseUrl:e,cacheBust:t})}function c(y=l){return tl(y,{baseUrl:e,cacheBust:t})}function g(y=p){if(!y||!y.style)return!1;let w=m(l);if(r.has(w)&&!i.has(w))return y.style.backgroundImage=`url("${w}")`,y.style.backgroundSize="200% 100%",y.style.backgroundRepeat="no-repeat",y.style.backgroundPosition=f===1?"100% 0%":"0% 0%",y.dataset&&(y.dataset.bongoSheet="ready",y.dataset.bongoFrame=String(f)),!0;let S=c(l);return y.style.backgroundImage=`url("${S}")`,y.style.backgroundSize="100% 100%",y.style.backgroundRepeat="no-repeat",y.style.backgroundPosition="0% 0%",y.dataset&&(y.dataset.bongoSheet=i.has(w)?"fallback":"loading",y.dataset.bongoFrame="0"),!1}function v(y="default"){let w=m(y);if(r.has(w))return!0;if(i.has(w)||o.has(w))return!1;let x=a();if(!x)return!1;let S=()=>{o.delete(w),r.add(w),p&&g(p),typeof n=="function"&&n(y,!0)},B=()=>{o.delete(w),i.add(w),p&&g(p),typeof n=="function"&&n(y,!1)};return x.onload=()=>{typeof x.decode=="function"?x.decode().then(S,S):S()},x.onerror=B,o.set(w,x),x.src=w,!1}function d({el:y=null,skin:w="default",staticFocus:x=!1}={}){return y&&(p=y),l=String(w||"default").toLowerCase(),v(l),x&&(f=0),g(p)}function h(y){return f=y===1?1:0,g(p),f}function b(y){return h(y==="left"?1:0)}function u(){return h(0)}function s(){let y=m(l);return{skin:l,frame:f,sheetUrl:y,ready:r.has(y),failed:i.has(y)}}return{preload:v,sync:d,setFrame:h,tapForHand:b,rest:u,getState:s}}function Ii({onTap:e=()=>{},onRest:t=null,onSpark:a=null,isActive:n=()=>!0,rng:r=Math.random,now:i=()=>Date.now(),setTimer:o=(f,p)=>setTimeout(f,p),clearTimer:l=f=>clearTimeout(f)}={}){let f=!1,p=!1,m=0,c=-1/0,g="left",v=!0,d=null,h=null,b=null;function u(){d!==null&&(l(d),d=null)}function s(){h!==null&&(l(h),h=null)}function y(){b!==null&&(l(b),b=null)}function w(){y(),v=!1,b=o(()=>{b=null,v=!0,typeof t=="function"&&t()},Lt.restReturnMs)}function x(){let L=g;return g=L==="left"?"right":"left",L}function S(){if(s(),!f||!n())return;let L=Math.max(120,m-i());h=o(()=>{h=null,f&&n()&&B("ai")},L)}function B(L="ai"){if(!n()&&L==="ai")return!1;let I=i();if(p||I<m)return!1;p=!0;let $=Ks(r),H=0,M=()=>{if(d=null,!n()&&L==="ai"){p=!1;return}H+=1;let W=x();e(H,$,W),H===1&&typeof a=="function"&&(Number(r())||0)<Lt.sparkProbability&&a(W),w(),H<$?d=o(M,Qs(r)):(p=!1,m=i()+Js(r),f&&S())};return M(),!0}function G(){if(!n())return!1;let L=i();if(L-c<Lt.userInputMinGapMs)return!1;c=L,u(),p=!1;let I=x();return e(1,1,I),typeof a=="function"&&(Number(r())||0)<Lt.sparkProbability&&a(I),w(),m=Math.max(m,L+Lt.pauseMinMs),f&&S(),!0}function oe(L){let I=!!L;if(I===f)return;if(f=I,!f){u(),s(),y(),p=!1,v=!0,typeof t=="function"&&t();return}let $=i();!p&&$>=m?B("ai"):p||S()}function D(){f=!1,p=!1,v=!0,u(),s(),y(),typeof t=="function"&&t()}function Q(){return{codingActive:f,burstInFlight:p,resting:v,nextHand:g,pauseRemainingMs:Math.max(0,m-i())}}return{syncCodingActive:oe,notifyInput:G,triggerBurst:B,stop:D,getDebugState:Q}}var Di=Object.freeze({default:Object.freeze({accent:"#8FA2FF",accent2:"#F2D07A",glow:"rgba(143, 162, 255, 0.34)",glowSoft:"rgba(242, 208, 122, 0.16)",cuff:"#37477A",cuffTrim:"#F2D07A",paw:"#FFF0E8",pawShade:"#F0D5C8",deckTop:"#242A3E",deckBase:"#141826"}),sakura:Object.freeze({accent:"#FF9EBB",accent2:"#FFD9E8",glow:"rgba(255, 158, 187, 0.36)",glowSoft:"rgba(255, 217, 232, 0.18)",cuff:"#7C3854",cuffTrim:"#FFD1E3",paw:"#FFF2EE",pawShade:"#F2D5D4",deckTop:"#30222E",deckBase:"#1B131C"}),cyber:Object.freeze({accent:"#5EEAD4",accent2:"#38BDF8",glow:"rgba(94, 234, 212, 0.35)",glowSoft:"rgba(56, 189, 248, 0.18)",cuff:"#15434E",cuffTrim:"#5EEAD4",paw:"#FFF1EC",pawShade:"#E9D5D0",deckTop:"#162834",deckBase:"#0C1720"}),moonlight:Object.freeze({accent:"#E2E8F0",accent2:"#E8C987",glow:"rgba(226, 232, 240, 0.34)",glowSoft:"rgba(232, 201, 135, 0.18)",cuff:"#475066",cuffTrim:"#E8C987",paw:"#FFF3EE",pawShade:"#EBD9D3",deckTop:"#272B36",deckBase:"#161922"})});function al(e){let t=String(e||"default").toLowerCase();return Di[t]||Di.default}function Ni(e,{isDragging:t=!1,isTyping:a=!1,isPeeking:n=!1,isWalking:r=!1,headpat:i=!1}={}){if(t||n||r||i)return"none";if(a)return"coding";let o=String(e||"idle").toLowerCase();return o==="writing"||o==="coding"||o==="working"?"coding":o==="reading"||o==="searching"||o==="browser"?"reading":"none"}var qi=`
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
`,nl=`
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
`;function ji({surface:e="desktop"}={}){let t=document.createElement("div");t.className="gp-work-prop",t.setAttribute("data-surface",e==="composer"?"composer":"desktop"),t.setAttribute("data-mode","none"),t.setAttribute("data-skin","default"),t.setAttribute("data-static","0"),t.setAttribute("data-rest","1"),t.setAttribute("aria-hidden","true"),t.innerHTML=`
    <div class="gp-prop-coding">
      <div class="gp-prop-glow"></div>
      ${nl}
      <div class="gp-prop-sparks"></div>
    </div>
    <div class="gp-prop-reading">
      <div class="gp-read-bar">
        <span class="gp-read-dot"></span>
        <span class="gp-read-track"><span class="gp-read-beam"></span></span>
      </div>
    </div>
  `;let a=t.querySelector(".gp-paw-l"),n=t.querySelector(".gp-paw-r"),r=t.querySelector(".gp-prop-sparks"),i="none",o="",l=!1,f=!1;function p(h){let b=String(h||"default").toLowerCase();if(b===o)return;o=b,t.setAttribute("data-skin",b);let u=al(b);t.style.setProperty("--prop-accent",u.accent),t.style.setProperty("--prop-accent2",u.accent2),t.style.setProperty("--prop-glow",u.glow),t.style.setProperty("--prop-glow-soft",u.glowSoft),t.style.setProperty("--prop-cuff",u.cuff),t.style.setProperty("--prop-cuff-trim",u.cuffTrim),t.style.setProperty("--prop-paw",u.paw),t.style.setProperty("--prop-paw-shade",u.pawShade),t.style.setProperty("--prop-deck-top",u.deckTop),t.style.setProperty("--prop-deck-base",u.deckBase)}function m(){t.setAttribute("data-rest","1"),a&&a.classList.remove("is-tap"),n&&n.classList.remove("is-tap")}function c(h="left"){if(i!=="coding"||f||l)return!1;t.setAttribute("data-rest","0");let b=h==="right"?n:a,u=h==="right"?a:n;return u&&u.classList.remove("is-tap"),b&&zi(b,"is-tap"),!0}function g(h=""){return i!=="coding"||f||l||!r?null:Bi(r,{sparkClass:"gp-prop-spark",hand:h})}function v({mode:h="none",skin:b="default",instantHide:u=!1,staticFocus:s=!1}={}){p(b);let y=!!s;y!==l&&(l=y,t.setAttribute("data-static",l?"1":"0"),l&&m());let w=!!u,x=w?"none":h==="coding"||h==="reading"?h:"none";if(w){f=!0,i="none",t.classList.add("is-instant-hide"),t.classList.remove("is-visible"),t.setAttribute("data-mode","none"),m();return}if(f&&(f=!1,t.classList.remove("is-instant-hide")),x==="none"){i="none",t.classList.remove("is-visible"),t.setAttribute("data-mode","none"),m();return}i=x,t.setAttribute("data-mode",x),t.classList.add("is-visible")}function d(){return{mode:i,skin:o||"default",staticFocus:l,instantHide:f,visible:t.classList.contains("is-visible")&&!t.classList.contains("is-instant-hide"),resting:t.getAttribute("data-rest")==="1"}}return p("default"),{el:t,update:v,tapPaw:c,setRest:m,spawnSpark:g,getState:d}}var Er=Object.freeze([{id:"auto",label:"\u81EA\u52A8",title:"\u6DF1\u591C\u6216\u6253\u76F9\u65F6\u81EA\u52A8\u6234\u661F\u6708\u5C0F\u7761\u5E3D"},{id:"sleepcap",label:"\u7761\u5E3D",title:"\u5E38\u6234\u661F\u6708\u5C0F\u7761\u5E3D"},{id:"crown",label:"\u7687\u51A0",title:"\u5E38\u6234\u661F\u8292\u5C0F\u7687\u51A0"},{id:"beret",label:"\u8D1D\u96F7\u5E3D",title:"\u5E38\u6234\u661F\u591C\u753B\u5BB6\u8D1D\u96F7\u5E3D"},{id:"bow",label:"\u8774\u8776\u7ED3",title:"\u5E38\u6234\u661F\u8292\u8774\u8776\u7ED3"},{id:"sprout",label:"\u5C0F\u82BD\u82BD",title:"\u5E38\u6234\u661F\u8292\u5C0F\u82BD\u82BD"},{id:"off",label:"\u5173",title:"\u5173\u95ED\u5934\u9876\u914D\u9970"}]),rl=Object.freeze(Er.map(e=>e.id)),Xi=Object.freeze(["sleepcap","crown","beret","bow","sprout"]),il=Object.freeze(["beret","sleepcap","bow"]),Hi=Object.freeze({sleepcap:Object.freeze({desktopW:86,desktopH:73,desktopTop:-7,desktopLeftPct:53,composerW:36,composerH:31,composerTop:-3,composerLeftPct:53,tiltDeg:-2}),crown:Object.freeze({desktopW:52,desktopH:37,desktopTop:-1,desktopLeftPct:50,composerW:22,composerH:16,composerTop:-1,composerLeftPct:50,tiltDeg:0}),beret:Object.freeze({desktopW:78,desktopH:56,desktopTop:-1,desktopLeftPct:49,composerW:32,composerH:23,composerTop:0,composerLeftPct:49,tiltDeg:-7}),bow:Object.freeze({desktopW:58,desktopH:43,desktopTop:1,desktopLeftPct:50,composerW:25,composerH:19,composerTop:0,composerLeftPct:50,tiltDeg:0}),sprout:Object.freeze({desktopW:44,desktopH:29,desktopTop:-10,desktopLeftPct:50,composerW:19,composerH:13,composerTop:-4,composerLeftPct:50,tiltDeg:0})}),Yi=Object.freeze({default:Object.freeze({primary:"#7c6cf6",secondary:"#c084fc",trim:"#f5f0ff",gold:"#fbbf24",stroke:"#2e1f4d",glow:"rgba(167, 139, 250, 0.55)"}),sakura:Object.freeze({primary:"#f472b6",secondary:"#fda4af",trim:"#fff5f8",gold:"#fcd34d",stroke:"#5b1e39",glow:"rgba(244, 114, 182, 0.55)"}),cyber:Object.freeze({primary:"#0ea5e9",secondary:"#38bdf8",trim:"#e0f7ff",gold:"#67e8f9",stroke:"#0f2b3d",glow:"rgba(56, 189, 248, 0.60)"}),moonlight:Object.freeze({primary:"#cbd5e1",secondary:"#e2e8f0",trim:"#ffffff",gold:"#93c5fd",stroke:"#334155",glow:"rgba(191, 219, 254, 0.58)"})}),ol=new Set(["sleeping","tired","yawn","drowsy","pomodoro_tea"]);function sl(e){let t=String(e||"auto").trim().toLowerCase();return rl.includes(t)?t:"auto"}function ll(e,{status:t="idle",hour:a=null}={}){let n=sl(e);if(n==="off")return"";if(Xi.includes(n))return n;let r=String(t||"").trim().toLowerCase();if(ol.has(r))return"sleepcap";let i=Number.isFinite(a)?a:new Date().getHours();return i>=23||i<6?"sleepcap":""}function pl(e){let t=String(e||"default").toLowerCase();return Yi[t]||Yi.default}function cl(e,t="default",{baseUrl:a="/sprites",cacheBust:n="acc-v2"}={}){let r=String(e||"").trim().toLowerCase();if(!Xi.includes(r))return"";let i=String(t||"default").trim().toLowerCase()||"default",o=String(a||"/sprites").replace(/\/+$/,""),l=`acc-${r}.webp`,f=i!=="default"&&il.includes(r)?`${o}/skins/${encodeURIComponent(i)}/${l}`:`${o}/${l}`,p=String(n||"").trim();return p?`${f}?v=${encodeURIComponent(p)}`:f}function Ui(e){return e==="sleepcap"?'<svg viewBox="0 0 80 50" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 36 C18 14, 42 6, 60 12 C67 14, 71 21, 70 28 C64 24, 58 22, 52 24 C50 30, 48 34, 46 36 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><path d="M24 22 C33 14, 48 13, 58 17" stroke="var(--ha-secondary)" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/><rect x="11" y="33" width="44" height="10" rx="5" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="2.2"/><circle cx="71" cy="29" r="5.5" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="2"/><path d="M35 17 L36.6 20.4 L40 22 L36.6 23.6 L35 27 L33.4 23.6 L30 22 L33.4 20.4 Z" fill="var(--ha-gold)"/></svg>':e==="crown"?'<svg viewBox="0 0 64 44" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 34 L7 14 L21 23 L32 8 L43 23 L57 14 L54 34 Z" fill="var(--ha-gold)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><rect x="10" y="32" width="44" height="7" rx="3.2" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.2"/><circle cx="7" cy="12" r="2.6" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="1.6"/><circle cx="32" cy="6.5" r="3" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="1.6"/><circle cx="57" cy="12" r="2.6" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="1.6"/><path d="M32 19 L34.6 24 L32 29 L29.4 24 Z" fill="var(--ha-secondary)" stroke="var(--ha-stroke)" stroke-width="1.4"/></svg>':e==="beret"?'<svg viewBox="0 0 80 44" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M39 7 C39 3, 44 3, 45 7" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linecap="round"/><path d="M12 29 C8 16, 25 8, 44 9 C64 10, 74 19, 68 29 C61 36, 22 37, 12 29 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><path d="M19 20 C29 13, 49 12, 60 18" stroke="var(--ha-secondary)" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/><path d="M16 30 C27 35, 52 35, 64 29" stroke="var(--ha-trim)" stroke-width="3" stroke-linecap="round"/><path d="M55 20 L56.4 22.8 L59.2 24.2 L56.4 25.6 L55 28.4 L53.6 25.6 L50.8 24.2 L53.6 22.8 Z" fill="var(--ha-gold)"/></svg>':e==="bow"?'<svg viewBox="0 0 72 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M34 20 L12 9 C7 13, 7 27, 12 31 L34 22 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><path d="M38 20 L60 9 C65 13, 65 27, 60 31 L38 22 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><path d="M16 16 L28 20 L16 24" stroke="var(--ha-secondary)" stroke-width="2" stroke-linecap="round"/><path d="M56 16 L44 20 L56 24" stroke="var(--ha-secondary)" stroke-width="2" stroke-linecap="round"/><rect x="30" y="14" width="12" height="12" rx="4" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="2.2"/><path d="M36 16 L37.3 18.7 L40 20 L37.3 21.3 L36 24 L34.7 21.3 L32 20 L34.7 18.7 Z" fill="var(--ha-gold)"/></svg>':'<svg viewBox="0 0 56 52" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M28 46 C28 35, 28 26, 29 19" stroke="#2e5a36" stroke-width="3" stroke-linecap="round"/><path d="M28 24 C17 23, 10 16, 11 8 C20 8, 27 14, 28 24 Z" fill="#6ee7b7" stroke="#1e4631" stroke-width="2.2" stroke-linejoin="round"/><path d="M29 22 C39 21, 46 14, 46 6 C37 6, 30 12, 29 22 Z" fill="#34d399" stroke="#1e4631" stroke-width="2.2" stroke-linejoin="round"/><path d="M28 6 L29.4 9 L32.4 10.4 L29.4 11.8 L28 14.8 L26.6 11.8 L23.6 10.4 L26.6 9 Z" fill="var(--ha-gold)"/></svg>'}var Gi=`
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
`;function Wi({surface:e="desktop",baseUrl:t="/sprites",cacheBust:a="acc-v2"}={}){let n=e==="composer",r=document.createElement("div");r.className="gp-head-acc",r.setAttribute("aria-hidden","true"),r.dataset.surface=n?"composer":"desktop",r.dataset.accessory="",r.dataset.skin="default";let i="",o="",l="",f=!1,p=new Set;function m(d){let h=String(d||"default").toLowerCase();if(h===o)return;o=h;let b=pl(h);r.dataset.skin=h,r.style.setProperty("--ha-primary",b.primary),r.style.setProperty("--ha-secondary",b.secondary),r.style.setProperty("--ha-trim",b.trim),r.style.setProperty("--ha-gold",b.gold),r.style.setProperty("--ha-stroke",b.stroke),r.style.setProperty("--ha-glow",b.glow)}function c(d,h){let b=cl(d,h,{baseUrl:t,cacheBust:a});if(!b||p.has(b)){l="",r.innerHTML=Ui(d);return}if(l!==b)if(l=b,typeof r.appendChild=="function"&&typeof document.createElement=="function"){let u=document.createElement("img");u.className="gp-head-acc-img",u.alt="",u.setAttribute("draggable","false"),u.src=b;let s=()=>{p.add(b),i===d&&l===b&&(l="",r.innerHTML=Ui(d))};typeof u.addEventListener=="function"?u.addEventListener("error",s,{once:!0}):u.onerror=s,r.innerHTML="",r.appendChild(u)}else r.innerHTML=`<img class="gp-head-acc-img" alt="" draggable="false" src="${b}" />`}function g(d,h){let b=d!==i;if(i=d,r.dataset.accessory=d,!d){l="",r.innerHTML="";return}if(b){let u=Hi[d]||Hi.sleepcap,s=n?u.composerW:u.desktopW,y=n?u.composerH:u.desktopH,w=n?u.composerTop:u.desktopTop,x=n?u.composerLeftPct:u.desktopLeftPct;r.style.width=`${s}px`,r.style.height=`${y}px`,r.style.top=`${w}px`,r.style.left=`${x}%`,r.style.setProperty("--ha-tilt",`${u.tiltDeg||0}deg`)}c(d,h)}function v({setting:d="auto",status:h="idle",skin:b="default",instantHide:u=!1,hour:s=null}={}){m(b);let y=u?"":ll(d,{status:h,hour:s});return u?(r.classList.add("is-instant-hide"),r.classList.remove("is-visible"),f=!1,""):(r.classList.remove("is-instant-hide"),y?(g(y,o),f||(r.classList.add("is-visible"),f=!0)):(r.classList.remove("is-visible"),f=!1),y)}return m("default"),{el:r,update:v,getState(){return{accessory:i,skin:o,src:l,visible:f,instantHide:r.classList.contains("is-instant-hide")}}}}var dl=Object.freeze({catgirl:Object.freeze({text:"\u539F\u7248\u732B\u5A18\u5DF2\u5C31\u4F4D\uFF0C\u4ECA\u5929\u4E5F\u4E00\u8D77\u6572\u51FA\u597D\u4EE3\u7801\u55B5~ [emote:happy]",fx:"stars"}),roast_dev:Object.freeze({text:"\u6BD2\u820C\u642D\u5B50\u4E0A\u7EBF\uFF1A\u5148\u770B\u8FB9\u754C\u6761\u4EF6\u548C\u65E5\u5FD7\uFF0C\u522B\u5199\u7384\u5B66\u4EE3\u7801\u3002[emote:bolt]",fx:"bolt"}),gentle_senpai:Object.freeze({text:"\u6E29\u67D4\u5B66\u59D0\u6A21\u5F0F\u5F00\u597D\u5566\uFF0C\u7D2F\u4E86\u5C31\u6B47\u53E3\u6C14\uFF0C\u6211\u4EEC\u6162\u6162\u63A8\u8FDB~ [emote:love]",fx:"hearts"}),tsundere:Object.freeze({text:"\u54FC\uFF0C\u624D\u4E0D\u662F\u7279\u5730\u966A\u4F60\u6539 Bug \u5462\uFF0C\u53EF\u522B\u5199\u592A\u6162\u4E86\uFF01[emote:grumpy]",fx:"bolt"}),genki:Object.freeze({text:"\u5143\u6C14\u6EE1\u683C\uFF01\u4F60\u6572\u4E0B\u7684\u6BCF\u4E00\u884C\u90FD\u95EA\u95EA\u53D1\u5149\uFF0C\u51B2\u5440\uFF01[emote:happy]",fx:"stars"}),concise:Object.freeze({text:"\u5DF2\u5207\u81F3\u7B80\u6D01\u52A9\u624B\u6A21\u5F0F\uFF0C\u805A\u7126\u7ED3\u8BBA\u4E0E\u884C\u52A8\u3002[emote:thinking]",fx:"stars"})});function Ki(e){let t=String(e||"catgirl").trim().toLowerCase();return dl[t]||{text:"\u4EBA\u8BBE\u5DF2\u5207\u6362\u5B8C\u6210\uFF0C\u7EE7\u7EED\u966A\u4F60\u5199\u4EE3\u7801~ [emote:happy]",fx:"stars"}}var gl=Object.freeze({happy:"happy",\u5F00\u5FC3:"happy",\u559C:"happy",\u597D\u8036:"happy",love:"love",\u7231\u5FC3:"love",\u8D34\u8D34:"love",heart:"love",thinking:"thinking",\u601D\u8003:"thinking",\u60F3:"thinking",sleepy:"sleepy",\u56F0:"sleepy",\u6253\u76F9:"sleepy",zzz:"sleepy",grumpy:"grumpy",\u50B2\u5A07:"grumpy",\u54FC:"grumpy",\u4E0D\u6EE1:"grumpy",bolt:"bolt",\u95EA\u7535:"bolt",\u9707\u60CA:"bolt",\u60CA:"bolt",thumbs_up:"thumbs_up",\u70B9\u8D5E:"thumbs_up",\u8D5E:"thumbs_up",666:"thumbs_up"}),Vi=Object.freeze({happy:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#fde047" stroke="#713f12" stroke-width="1.4"/><path d="M6.3 8.8 C6.8 7.5, 8.2 7.5, 8.7 8.8 M11.3 8.8 C11.8 7.5, 13.2 7.5, 13.7 8.8" stroke="#713f12" stroke-width="1.5" stroke-linecap="round"/><path d="M6.8 12.2 C8 14.3, 12 14.3, 13.2 12.2" stroke="#713f12" stroke-width="1.5" stroke-linecap="round"/></svg>',love:'<svg viewBox="0 0 20 20" fill="none"><path d="M10 16.8 C4.5 13, 2.5 9.6, 2.5 6.8 C2.5 4.4, 4.4 2.8, 6.6 2.8 C8.1 2.8, 9.3 3.6, 10 4.8 C10.7 3.6, 11.9 2.8, 13.4 2.8 C15.6 2.8, 17.5 4.4, 17.5 6.8 C17.5 9.6, 15.5 13, 10 16.8 Z" fill="#f472b6" stroke="#831843" stroke-width="1.3"/></svg>',thinking:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#bae6fd" stroke="#0c4a6e" stroke-width="1.4"/><circle cx="7.4" cy="8.4" r="1.2" fill="#0c4a6e"/><circle cx="12.6" cy="8.4" r="1.2" fill="#0c4a6e"/><path d="M7.5 13.2 L12.5 12.4" stroke="#0c4a6e" stroke-width="1.5" stroke-linecap="round"/></svg>',sleepy:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#ddd6fe" stroke="#4c1d95" stroke-width="1.4"/><path d="M6 9.5 H8.8 M11.2 9.5 H14" stroke="#4c1d95" stroke-width="1.5" stroke-linecap="round"/><circle cx="10" cy="13.2" r="1.3" fill="#4c1d95"/></svg>',grumpy:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#fecdd3" stroke="#881337" stroke-width="1.4"/><path d="M6.2 7.4 L8.8 8.8 M13.8 7.4 L11.2 8.8" stroke="#881337" stroke-width="1.5" stroke-linecap="round"/><path d="M7.2 13.6 C8.5 12.2, 11.5 12.2, 12.8 13.6" stroke="#881337" stroke-width="1.5" stroke-linecap="round"/></svg>',bolt:'<svg viewBox="0 0 20 20" fill="none"><path d="M11.6 2 L4.2 11.2 H9.6 L8.4 18 L15.8 8.8 H10.4 Z" fill="#fbbf24" stroke="#78350f" stroke-width="1.3" stroke-linejoin="round"/></svg>',thumbs_up:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#bbf7d0" stroke="#14532d" stroke-width="1.4"/><path d="M6.4 10.4 L8.9 12.8 L13.8 7.4" stroke="#14532d" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'}),Zi=/\[(?:emote|表情包|贴纸)\s*[:：]\s*([^\[\]\r\n]{1,20})\]/gi,ul=/(```[\s\S]*?```|`[^`\r\n]+`)/g;function fl(e){let t=String(e||"").trim().toLowerCase().replace(/[-\s]+/g,"_");return gl[t]||""}function hl(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ji(e,{escHtml:t=hl}={}){let a=String(e||"");return a?a.split(ul).map((r,i)=>{if(i%2===1)return t(r);let o="",l=0;Zi.lastIndex=0;let f;for(;(f=Zi.exec(r))!==null;){let p=fl(f[1]);!p||!Vi[p]||(o+=t(r.slice(l,f.index)),o+=`<span class="gp-inline-emote" data-emote="${p}" aria-hidden="true">${Vi[p]}</span>`,l=f.index+f[0].length)}return o+=t(r.slice(l)),o}).join(""):""}function Qi(e,t="stars"){if(!e||typeof document>"u"||!t||t==="none")return 0;let a=t==="hearts"?["\u2665","\u2726"]:t==="bolt"?["\u26A1","\u2726"]:["\u2726","\u2727"],n=4;for(let r=0;r<n;r+=1){let i=document.createElement("span");i.className=`gp-fx-particle gp-fx-${t}`,i.setAttribute("aria-hidden","true");let o=Math.round((r-1.5)*14+(Math.random()-.5)*8),l=-Math.round(18+Math.random()*14);i.style.setProperty("--fx-dx",`${o}px`),i.style.setProperty("--fx-dy",`${l}px`),i.style.left=`calc(50% + ${Math.round((r-1.5)*10)}px)`,i.textContent=a[r%a.length],e.appendChild(i),setTimeout(()=>{try{i.remove()}catch{}},920)}return n}var eo=`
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
`;var ml='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.4 8a5.4 5.4 0 1 1-1.35-3.6"/><path d="M13.4 3.4v2.9h-2.9"/></svg>',bl='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h10M3 11h10M8 1.8v3.2M6.2 3.4L8 5.2l1.8-1.8M8 14.2V11M6.2 12.6L8 10.8l1.8 1.8"/></svg>',yl='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.2 4.2L2.4 7l2.8 2.8"/><path d="M2.6 7h6.7a3.8 3.8 0 1 1 0 7.6H7"/></svg>',vl='<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 2.5h5l-1 4 2 2v1H4.5v-1l2-2-1-4zM8 9.5V14"/></svg>',xl='<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4.5h10M6 4.5V3h4v1.5M5 4.5l.6 8.5h4.8l.6-8.5"/></svg>',wl='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="7" cy="7" r="4.4"/><path d="M10.4 10.4L13.8 13.8"/></svg>',kl='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" aria-hidden="true"><path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6"/></svg>',Ml='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="5.8"/><path d="M8 7.3v3.5"/><circle cx="8" cy="5.2" r="0.7" fill="currentColor" stroke="none"/></svg>',Sl='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M8 3.2v9.6M3.2 8h9.6"/></svg>',Al='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.2l6 11H2l6-11z"/><path d="M8 6.4v3.2"/><circle cx="8" cy="11.3" r="0.65" fill="currentColor" stroke="none"/></svg>',Da={tools:"#8ab4f8",replies:"#c58af9",system:"#81c995",summary:"#fdd663",user:"#f28b82"};function et(e){let t=Math.max(0,Math.round(Number(e)||0));return t>=1e3?`${(t/1e3).toFixed(t>=1e5?0:1)}K`:String(t)}function El(e){let t=Math.round(Number(e)||0);if(t===0)return"";let a=t>0?"+":"-",n=Math.abs(t);return n>=1e3?`${a}${(n/1e3).toFixed(1)}K`:`${a}${n}`}function Pn(e){if(!e)return"";let t=Date.parse(e);if(!Number.isFinite(t))return"";let a=Math.max(0,Math.round((t-Date.now())/6e4));if(a<60)return`${a}m \u540E\u91CD\u7F6E`;let n=Math.floor(a/60),r=a%60;return n<24?r?`${n}h ${r}m \u540E\u91CD\u7F6E`:`${n}h \u540E\u91CD\u7F6E`:`${Math.floor(n/24)}d ${n%24}h \u540E\u91CD\u7F6E`}function to(e){if(!e)return"";let t=Date.parse(e);if(!Number.isFinite(t))return"";let a=Math.max(0,Math.round((t-Date.now())/6e4));if(a<60)return`${a}m`;let n=Math.floor(a/60),r=a%60;return n<24?r?`${n}h${r}m`:`${n}h`:`${Math.floor(n/24)}d${n%24}h`}function Tl(e){let t=String(e||"").trim();return t?t.replace(/[_-]+/g," ").replace(/\b([a-z])/g,a=>a.toUpperCase()):""}function Ll(e){let t=Number(e);return!Number.isFinite(t)||t<=0?"":t<1e3?`${Math.round(t)}ms`:`${(t/1e3).toFixed(1)}s`}function ao(e){return e>=75?"#f28b82":e>=45?"#fdd663":"#81c995"}function On(e){return e<=15?"#f28b82":e<=40?"#fdd663":"#81c995"}function Fn(e,t,a=14,n=2.1){let r=Math.max(0,Math.min(100,Number(e)||0)),i=5.6,o=2*Math.PI*i,l=r>0?Math.max(4,r):0,f=o*(1-l/100);return`<svg viewBox="0 0 16 16" width="${a}" height="${a}" class="gp-mp-ring-svg" aria-hidden="true"><circle cx="8" cy="8" r="${i}" fill="none" stroke="var(--gp-mp-track)" stroke-width="${n}"/><circle cx="8" cy="8" r="${i}" fill="none" stroke="${t}" stroke-width="${n}" stroke-linecap="round" stroke-dasharray="${o.toFixed(1)}" stroke-dashoffset="${f.toFixed(1)}" transform="rotate(-90 8 8)"/></svg>`}var no=`
.gp-meter-wrap {
  --gp-mp-surface: #1b1c1f;
  --gp-mp-surface-2: #24262b;
  --gp-mp-surface-hover: rgba(255, 255, 255, 0.085);
  --gp-mp-border: rgba(255, 255, 255, 0.08);
  --gp-mp-border-soft: rgba(255, 255, 255, 0.07);
  --gp-mp-fg: #e3e3e3;
  --gp-mp-fg-muted: #c4c7c5;
  --gp-mp-fg-subtle: #9aa0a6;
  --gp-mp-primary: #8ab4f8;
  --gp-mp-primary-fill: #a8c7fa;
  --gp-mp-on-primary: #062e6f;
  --gp-mp-primary-tonal: rgba(138, 180, 248, 0.14);
  --gp-mp-primary-border: rgba(138, 180, 248, 0.36);
  --gp-mp-track: rgba(255, 255, 255, 0.14);
  --gp-mp-pill-bg: rgba(27, 28, 31, 0.94);
  --gp-mp-pill-bg-hover: rgba(36, 38, 43, 0.98);
  --gp-mp-pill-border: rgba(255, 255, 255, 0.08);
  --gp-mp-pill-fg: #e3e3e3;
  --gp-mp-shadow: 0 16px 40px rgba(0, 0, 0, 0.48), 0 2px 8px rgba(0, 0, 0, 0.24);
  --gp-mp-input-bg: #131314;
  color-scheme: dark;
  caret-color: var(--gp-mp-primary);
  position: absolute;
  right: 112px;
  bottom: 4px;
  z-index: 30;
  pointer-events: auto;
  font-family: "Google Sans Text", "Segoe UI Variable", "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, Roboto, sans-serif;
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
  --gp-mp-surface-2: #f0f4f9;
  --gp-mp-surface-hover: #e3e8ef;
  --gp-mp-border: rgba(31, 31, 31, 0.10);
  --gp-mp-border-soft: rgba(31, 31, 31, 0.08);
  --gp-mp-fg: #1f1f1f;
  --gp-mp-fg-muted: #444746;
  --gp-mp-fg-subtle: #5f6368;
  --gp-mp-primary: #1a73e8;
  --gp-mp-primary-fill: #1a73e8;
  --gp-mp-on-primary: #ffffff;
  --gp-mp-primary-tonal: rgba(26, 115, 232, 0.1);
  --gp-mp-primary-border: rgba(26, 115, 232, 0.32);
  --gp-mp-track: rgba(31, 31, 31, 0.12);
  --gp-mp-pill-bg: #ffffff;
  --gp-mp-pill-bg-hover: #f0f4f9;
  --gp-mp-pill-border: rgba(31, 31, 31, 0.12);
  --gp-mp-pill-fg: #1f1f1f;
  --gp-mp-shadow: 0 12px 32px rgba(31, 31, 31, 0.14), 0 2px 6px rgba(31, 31, 31, 0.06);
  --gp-mp-input-bg: #f0f4f9;
  color-scheme: light;
}
.gp-meter-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 11px 0 8px;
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
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);
  cursor: pointer;
  transition: background-color 140ms cubic-bezier(0.2, 0, 0, 1), border-color 140ms cubic-bezier(0.2, 0, 0, 1), color 140ms cubic-bezier(0.2, 0, 0, 1), transform 140ms cubic-bezier(0.2, 0, 0, 1);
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
  border-radius: 20px;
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
  transition: background-color 140ms cubic-bezier(0.2, 0, 0, 1), color 140ms cubic-bezier(0.2, 0, 0, 1);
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
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.02em;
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
  border-radius: 14px;
  padding: 10px 11px;
  background: var(--gp-mp-surface-2);
  border: none;
}
.gp-mp-qcard.is-active {
  background: var(--gp-mp-primary-tonal);
  border: none;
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
  border-top: 1px solid var(--gp-mp-border-soft);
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
  transition: filter 140ms cubic-bezier(0.2, 0, 0, 1), background-color 140ms cubic-bezier(0.2, 0, 0, 1), transform 140ms cubic-bezier(0.2, 0, 0, 1);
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
  border-radius: 10px;
  background: var(--gp-mp-input-bg);
  color: var(--gp-mp-fg);
  font-family: inherit;
  font-size: 12px;
  line-height: 1.5;
  padding: 7px 9px;
  box-sizing: border-box;
  outline: none;
  box-shadow: none;
  transition: border-color 140ms cubic-bezier(0.2, 0, 0, 1);
}
.gp-mp-note-ta:focus {
  border-color: var(--gp-mp-primary);
  outline: none;
  box-shadow: none;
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
  transition: border-color 140ms cubic-bezier(0.2, 0, 0, 1);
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
  box-shadow: none;
  min-width: 0;
}
.gp-mp-search-in:focus {
  outline: none;
  box-shadow: none;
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
`;function ro({dock:e,sendCmd:t,esc:a,getConversationId:n}){let r=document.createElement("div");r.className="gp-meter-wrap",r.setAttribute("data-gp-meter-live","1"),r.setAttribute("data-ag-no-i18n",""),r.setAttribute("data-ag-owned","1"),r.setAttribute("data-prism-ignore","1"),r.addEventListener("pointerdown",F=>F.stopPropagation()),r.addEventListener("click",F=>F.stopPropagation());let i=document.createElement("button");i.type="button",i.className="gp-meter-pill",i.setAttribute("aria-haspopup","dialog"),i.setAttribute("aria-expanded","false"),i.innerHTML=`${Fn(0,"#81c995",14,2.1)}<span class="gp-mp-pill-tok">0</span>`;let o=document.createElement("div");o.className="gp-meter-pop",o.setAttribute("role","dialog"),o.setAttribute("aria-label","\u4E0A\u4E0B\u6587\u4E0E\u914D\u989D\u4EEA\u8868\u76D8"),o.innerHTML=`
    <div class="gp-mp-head">
      <div class="gp-mp-tabs" role="tablist">
        <button type="button" role="tab" class="gp-mp-tab is-active" data-mp-tab="meter" aria-selected="true">\u4E0A\u4E0B\u6587</button>
        <button type="button" role="tab" class="gp-mp-tab" data-mp-tab="notes" aria-selected="false">\u7B14\u8BB0</button>
        <button type="button" role="tab" class="gp-mp-tab" data-mp-tab="search" aria-selected="false">\u641C\u7D22</button>
      </div>
      <div class="gp-mp-head-acts">
        <button type="button" class="gp-mp-iconbtn" data-mp-refresh title="\u5237\u65B0\u989D\u5EA6\u4E0E\u4E0A\u4E0B\u6587" aria-label="\u5237\u65B0">${ml}</button>
        <button type="button" class="gp-mp-iconbtn" data-mp-close title="\u5173\u95ED (Esc)" aria-label="\u5173\u95ED">${kl}</button>
      </div>
    </div>
    <div class="gp-mp-body" data-mp-body></div>
  `,r.appendChild(i),r.appendChild(o),e.appendChild(r);let l=!1,f="meter",p={conversationId:"",tokens:0,maxTokens:512e3,pct:0,deltaTokens:0,hasDelta:!1,hasData:!1,breakdown:{system:0,summary:0,tools:0,replies:0,user:0},activeQuotaGroup:"",modelName:"",cacheHitPct:null,lastTurnTtftMs:null,lastTurnTps:null,checkpointCount:0,compactions:[],totalSavedTokens:0,canUndo:!1,lsConnected:!1,autoCompactEnabled:!1,autoCompactThreshold:2e5,defaultAutoCompactEnabled:!1,defaultAutoCompactThreshold:2e5,lastAutoCompactError:null,quota:{available:!1,gemini:null,other:null}},m=[],c="",g=null,v="",d="all",h=[],b=0,u=null,s="",y=0,w=o.querySelector("[data-mp-body]");function x(){try{let F=typeof n=="function"?String(n()||"").trim():"";if(F)return F}catch{}return p.conversationId||""}function S(F){try{if(F&&F.nodeType===1)return r.parentElement!==F&&F.appendChild(r),r.classList.add("is-host-top"),!0}catch{}return e&&r.parentElement!==e&&e.appendChild(r),r.classList.remove("is-host-top"),!1}function B(F){if(l=!!F,o.classList.toggle("is-open",l),i.setAttribute("aria-expanded",l?"true":"false"),l){if(o.style.left="",o.style.right="",r.classList.contains("is-host-top"))try{let X=i.getBoundingClientRect(),E=X.left+344-(window.innerWidth-12);E>0&&(o.style.left=`${-Math.min(E,X.left-12)}px`)}catch{}let K=x();t({type:"meterRefresh",conversationId:K}),f==="notes"&&K&&t({type:"meterNotesGet",conversationId:K}),H()}}function G(F){s=F||"";let K=w.querySelector("[data-mp-toast]");K&&(K.textContent=s)}function oe(){let F=Math.max(0,Math.min(100,Number(p.pct)||0)),K=ao(F),X=p.quota||{},E="",Z=X.gemini?.fiveHour,J=X.other?.fiveHour,V=p.activeQuotaGroup||"";if(X.available&&(Z||J)){let ce=[];if(Z){let j=On(Z.pct),T=V==="gemini"||!V?"gp-mp-qchip is-active":"gp-mp-qchip";ce.push(`<span class="${T}" title="Gemini 5\u5C0F\u65F6\u5269\u4F59\u989D\u5EA6: ${Z.pct}% ${a(Pn(Z.resetTime))}"><span class="gp-mp-qdot" style="background:${j}"></span><span class="gp-mp-qkey">G</span><span class="gp-mp-qpct">${Z.pct}%</span></span>`)}if(J){let j=On(J.pct),T=V==="other"?"gp-mp-qchip is-active":"gp-mp-qchip";ce.push(`<span class="${T}" title="Other 5\u5C0F\u65F6\u5269\u4F59\u989D\u5EA6: ${J.pct}% ${a(Pn(J.resetTime))}"><span class="gp-mp-qdot" style="background:${j}"></span><span class="gp-mp-qkey">O</span><span class="gp-mp-qpct">${J.pct}%</span></span>`)}E=`<span class="gp-mp-quotas">${ce.join("")}</span>`}let ne=p.breakdown||{},se=X.available&&(Z||J)?`
5h \u5269\u4F59\u989D\u5EA6: ${Z?`Gemini ${Z.pct}%`:""}${Z&&J?" \xB7 ":""}${J?`Other ${J.pct}%`:""}`:"";i.title=`\u4E0A\u4E0B\u6587 ${et(p.tokens)} / 512K (${F}%)
\u5DE5\u5177 ${et(ne.tools)} \xB7 \u56DE\u590D ${et(ne.replies)} \xB7 \u7CFB\u7EDF ${et(ne.system)} \xB7 \u6458\u8981 ${et(ne.summary)} \xB7 \u7528\u6237 ${et(ne.user)}${se}`,i.setAttribute("aria-label",`\u4E0A\u4E0B\u6587\u5DF2\u7528 ${et(p.tokens)} (${F}%)${Z?`\uFF0CGemini 5\u5C0F\u65F6\u989D\u5EA6 ${Z.pct}%`:""}${J?`\uFF0COther 5\u5C0F\u65F6\u989D\u5EA6 ${J.pct}%`:""}`),i.innerHTML=`${Fn(F,K,14,2.1)}<span class="gp-mp-pill-tok">${et(p.tokens)}</span>${E}`}function D(F,K,X){if(!K)return`<div class="gp-mp-qcard"><div class="gp-mp-qtitle"><span>${a(F)}</span><span style="color:var(--gp-mp-fg-subtle)">--</span></div><div style="font-size:11px;color:var(--gp-mp-fg-subtle)">\u6682\u65E0\u6570\u636E</div></div>`;let E=[];if(K.fiveHour){let Z=to(K.fiveHour.resetTime);E.push(`<span class="gp-mp-qring" title="5\u5C0F\u65F6\u989D\u5EA6 \xB7 ${a(Pn(K.fiveHour.resetTime))}"><span class="gp-mp-qring-l">${Fn(K.fiveHour.pct,On(K.fiveHour.pct),16,2.2)}<span><span class="gp-mp-qlbl">5h</span> ${K.fiveHour.pct}%</span></span>${Z?`<span class="gp-mp-qreset">${a(Z)}</span>`:""}</span>`)}if(K.weekly){let Z=to(K.weekly.resetTime);E.push(`<span class="gp-mp-qring" title="\u5468\u989D\u5EA6 \xB7 ${a(Pn(K.weekly.resetTime))}"><span class="gp-mp-qring-l">${Fn(K.weekly.pct,On(K.weekly.pct),16,2.2)}<span><span class="gp-mp-qlbl">W</span> ${K.weekly.pct}%</span></span>${Z?`<span class="gp-mp-qreset">${a(Z)}</span>`:""}</span>`)}return`<div class="gp-mp-qcard${X?" is-active":""}"><div class="gp-mp-qtitle"><span>${a(F)}</span>${X?'<span class="gp-mp-qbadge">\u5F53\u524D</span>':""}</div><div class="gp-mp-qrings">${E.join("")}</div></div>`}function Q(){let F=Math.max(0,Math.min(100,Number(p.pct)||0)),K=ao(F),X=Number(p.maxTokens)||512e3,E=p.breakdown||{},Z=Number(p.autoCompactThreshold)||2e5,J=Math.max(2,Math.min(98,Math.round(Z/X*100))),V=p.quota||{},ne=p.hasDelta?El(p.deltaTokens):"",se=["tools","replies","system","summary","user"],ce=se.reduce((ve,We)=>ve+Math.max(0,Number(E[We])||0),0),j="";if(ce>0&&F>0){let ve=Math.max(F,1.5);j=se.map(We=>{let Te=Math.max(0,Number(E[We])||0);return Te?`<div class="gp-mp-bar-seg" style="width:${(Te/ce*ve).toFixed(2)}%;background:${Da[We]}"></div>`:""}).join("")}else F>0&&(j=`<div class="gp-mp-bar-seg" style="width:${F}%;background:${K}"></div>`);let T=Tl(p.modelName),P=[];typeof p.cacheHitPct=="number"&&Number.isFinite(p.cacheHitPct)&&P.push(`<span class="gp-mp-tel-item">\u7F13\u5B58 <span class="gp-mp-tel-val">${p.cacheHitPct}%</span></span>`);let z=Ll(p.lastTurnTtftMs);z&&P.push(`<span class="gp-mp-tel-item">\u9996\u5B57 <span class="gp-mp-tel-val">${z}</span></span>`),typeof p.lastTurnTps=="number"&&Number.isFinite(p.lastTurnTps)&&p.lastTurnTps>0&&P.push(`<span class="gp-mp-tel-item gp-mp-tel-val">${p.lastTurnTps} tok/s</span>`);let R=T||P.length?`<div class="gp-mp-telemetry"><div class="gp-mp-tel-row">${T?`<span class="gp-mp-tel-model" title="${a(p.modelName)}">${a(T)}</span>`:"<span></span>"}${P.length?`<span class="gp-mp-tel-metrics">${P.join("")}</span>`:""}</div></div>`:"",q=p.lastAutoCompactError,A=q&&q.error?`<div class="gp-mp-alert"><span class="gp-mp-alert-l">${Al}<span class="gp-mp-alert-txt">\u81EA\u52A8\u538B\u7F29\u5931\u8D25\uFF1A${a(q.error)}</span></span><button type="button" class="gp-mp-alert-btn" data-mp-retry-compact ${p.lsConnected?"":"disabled"}>\u91CD\u8BD5</button></div>`:"",k=Array.isArray(p.compactions)?p.compactions:[],Y=Number(p.totalSavedTokens)||0,ee=k.length?`<details class="gp-mp-history"><summary><span>\u538B\u7F29\u8BB0\u5F55 (${k.length})</span><span class="gp-mp-history-sum">\u7D2F\u8BA1\u7701 ${et(Y)}</span></summary><div class="gp-mp-history-list">${k.slice(0,5).map(ve=>`<div class="gp-mp-hrow"><span>${et(ve.beforeTokens)} \u2192 ${et(ve.afterTokens)}</span><span class="gp-mp-hsaved">\u7701 ${et(ve.savedTokens)}</span></div>`).join("")}</div></details>`:"",_=!!p.defaultAutoCompactEnabled,O=Number(p.defaultAutoCompactThreshold)||2e5,te=_&&Z!==O,ie=p.lsConnected?"":`<div class="gp-mp-hint">${Ml}<span>\u91CD\u542F\u4E00\u6B21 Antigravity \u540E\u5C06\u6FC0\u6D3B\u5B9E\u65F6\u6A21\u578B\u989D\u5EA6\u73AF\u4E0E\u4E00\u952E\u538B\u7F29 / \u64A4\u9500\u3002</span></div>`;w.innerHTML=`
      <div class="gp-mp-bigrow">
        <span class="gp-mp-bigtok-wrap">
          <span class="gp-mp-bigtok">${et(p.tokens)}</span>
          <span class="gp-mp-cap">/ ${et(X)}</span>
        </span>
        <span class="gp-mp-meta-right">
          ${ne?`<span class="gp-mp-delta">${ne} \u672C\u8F6E</span>`:""}
          <span class="gp-mp-pct-chip" style="color:${K}">${F}%</span>
        </span>
      </div>
      <div class="gp-mp-bar">
        ${j}
        ${p.autoCompactEnabled?`<div class="gp-mp-bar-pin" style="left:${J}%" title="\u81EA\u52A8\u538B\u7F29\u9608\u503C ${et(Z)}"></div>`:""}
      </div>
      ${R}
      <div class="gp-mp-legend">
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${Da.tools}"></span>\u5DE5\u5177\u4E0E\u6587\u4EF6</span><span class="gp-mp-leg-v">${et(E.tools)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${Da.replies}"></span>\u6A21\u578B\u56DE\u590D</span><span class="gp-mp-leg-v">${et(E.replies)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${Da.system}"></span>\u7CFB\u7EDF\u4E0A\u4E0B\u6587</span><span class="gp-mp-leg-v">${et(E.system)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${Da.summary}"></span>\u538B\u7F29\u6458\u8981</span><span class="gp-mp-leg-v">${et(E.summary)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${Da.user}"></span>\u7528\u6237\u8F93\u5165</span><span class="gp-mp-leg-v">${et(E.user)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:var(--gp-mp-fg-subtle)"></span>\u5DF2\u538B\u7F29\u6B21\u6570</span><span class="gp-mp-leg-v">${Number(p.checkpointCount)||0}</span></div>
      </div>
      ${A}
      ${ie}
      ${ee}
      ${V.available?`<div class="gp-mp-quota">${D("Gemini",V.gemini,p.activeQuotaGroup==="gemini")}${D("Other",V.other,p.activeQuotaGroup==="other")}</div>`:""}
      <div class="gp-mp-actions">
        <button type="button" class="gp-mp-btn" data-mp-compact ${p.lsConnected?"":"disabled"}>${bl}<span>\u7ACB\u5373\u538B\u7F29</span></button>
        <button type="button" class="gp-mp-btn is-secondary" data-mp-undo ${p.lsConnected&&p.canUndo?"":"disabled"}>${yl}<span>\u64A4\u9500\u538B\u7F29</span></button>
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
            <span>\u65B0\u5BF9\u8BDD\u9ED8\u8BA4\u5F00\u542F${_?` (${et(O)})`:""}</span>
            ${te?'<button type="button" class="gp-mp-def-btn" data-mp-set-default-th>\u8BBE\u4E3A\u9ED8\u8BA4</button>':""}
          </span>
          <label class="gp-mp-switch" aria-label="\u65B0\u5BF9\u8BDD\u9ED8\u8BA4\u5F00\u542F\u81EA\u52A8\u538B\u7F29">
            <input type="checkbox" data-mp-default-auto-chk ${_?"checked":""}/>
            <span class="gp-mp-switch-track"></span>
          </label>
        </div>
      </div>
      ${s?`<div class="gp-mp-toast" data-mp-toast>${a(s)}</div>`:'<div class="gp-mp-toast" data-mp-toast style="display:none"></div>'}
    `,w.querySelector("[data-mp-compact]")?.addEventListener("click",()=>{let ve=w.querySelector("[data-mp-toast]");ve&&(ve.style.display=""),G("\u6B63\u5728\u53D1\u9001\u538B\u7F29\u6307\u4EE4..."),t({type:"meterCompact",conversationId:x()})}),w.querySelector("[data-mp-retry-compact]")?.addEventListener("click",()=>{let ve=w.querySelector("[data-mp-toast]");ve&&(ve.style.display=""),G("\u6B63\u5728\u91CD\u8BD5\u538B\u7F29..."),t({type:"meterCompact",conversationId:x()})}),w.querySelector("[data-mp-undo]")?.addEventListener("click",()=>{let ve=w.querySelector("[data-mp-toast]");ve&&(ve.style.display=""),G("\u6B63\u5728\u64A4\u9500\u4E0A\u6B21\u538B\u7F29..."),t({type:"meterUndoCompact",conversationId:x()})});let pe=w.querySelector("[data-mp-auto-chk]"),be=w.querySelector("[data-mp-default-auto-chk]"),ye=w.querySelector("[data-mp-th-range]"),xe=w.querySelector("[data-mp-th-val]");pe?.addEventListener("change",()=>{p.autoCompactEnabled=!!pe.checked,t({type:"meterConfig",conversationId:x(),autoCompactEnabled:p.autoCompactEnabled,autoCompactThreshold:p.autoCompactThreshold}),Q()}),be?.addEventListener("change",()=>{let ve=!!be.checked;p.defaultAutoCompactEnabled=ve,ve&&(p.defaultAutoCompactThreshold=p.autoCompactThreshold),t({type:"meterConfig",scope:"default",conversationId:x(),autoCompactEnabled:ve,autoCompactThreshold:p.autoCompactThreshold}),Q()}),w.querySelector("[data-mp-set-default-th]")?.addEventListener("click",()=>{p.defaultAutoCompactEnabled=!0,p.defaultAutoCompactThreshold=p.autoCompactThreshold,t({type:"meterConfig",scope:"default",conversationId:x(),autoCompactEnabled:!0,autoCompactThreshold:p.autoCompactThreshold}),Q()}),ye?.addEventListener("input",()=>{let ve=Number(ye.value)||2e5;p.autoCompactThreshold=ve,xe&&(xe.textContent=et(ve))}),ye?.addEventListener("change",()=>{let ve=Number(ye.value)||2e5;p.autoCompactThreshold=ve,t({type:"meterConfig",conversationId:x(),autoCompactEnabled:p.autoCompactEnabled,autoCompactThreshold:ve})})}function L(){g&&clearTimeout(g),g=setTimeout(()=>{g=null,t({type:"meterNotesSave",conversationId:x(),cards:m})},450)}function I(){let F=[...m].sort((X,E)=>(E.pinned?1:0)-(X.pinned?1:0)),K=F.length?F.map(X=>`
          <div class="gp-mp-note-card${X.pinned?" is-pinned":""}" data-note-id="${a(X.id)}">
            <div class="gp-mp-note-bar">
              <button type="button" class="gp-mp-iconbtn" data-note-pin="${a(X.id)}" title="${X.pinned?"\u53D6\u6D88\u7F6E\u9876":"\u7F6E\u9876"}">${vl}</button>
              <button type="button" class="gp-mp-iconbtn" data-note-del="${a(X.id)}" title="\u5220\u9664">${xl}</button>
            </div>
            <textarea class="gp-mp-note-ta" data-note-ta="${a(X.id)}" placeholder="\u8BB0\u5F55\u5F53\u524D\u5BF9\u8BDD\u8981\u70B9\uFF0C\u81EA\u52A8\u4FDD\u5B58...">${a(X.text||"")}</textarea>
          </div>
        `).join(""):'<div class="gp-mp-empty">\u5F53\u524D\u5BF9\u8BDD\u8FD8\u6CA1\u6709\u7B14\u8BB0\uFF0C\u70B9\u53F3\u4E0A\u89D2\u65B0\u5EFA\u4E00\u6761</div>';w.innerHTML=`
      <div class="gp-mp-note-head">
        <span style="font-size:11.5px;color:var(--gp-mp-fg-muted)">\u6309\u5F53\u524D\u5BF9\u8BDD\u81EA\u52A8\u4FDD\u5B58</span>
        <button type="button" class="gp-mp-btn" style="flex:0 0 auto;height:28px;padding:0 12px" data-note-add>${Sl}<span>\u65B0\u5EFA\u7B14\u8BB0</span></button>
      </div>
      ${K}
    `,w.querySelector("[data-note-add]")?.addEventListener("click",()=>{m.unshift({id:`n_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,text:"",pinned:!1,updatedAt:Date.now()}),I(),L(),w.querySelector("textarea")?.focus()}),w.querySelectorAll("[data-note-pin]").forEach(X=>{X.addEventListener("click",()=>{let E=X.getAttribute("data-note-pin"),Z=m.find(J=>J.id===E);Z&&(Z.pinned=!Z.pinned,Z.updatedAt=Date.now(),I(),L())})}),w.querySelectorAll("[data-note-del]").forEach(X=>{X.addEventListener("click",()=>{let E=X.getAttribute("data-note-del");m=m.filter(Z=>Z.id!==E),I(),L()})}),w.querySelectorAll("[data-note-ta]").forEach(X=>{X.addEventListener("input",()=>{let E=X.getAttribute("data-note-ta"),Z=m.find(J=>J.id===E);Z&&(Z.text=X.value,Z.updatedAt=Date.now(),L())})})}function $(){let F=v?h.length?h.map(E=>`
            <div class="gp-mp-sitem">
              <div class="gp-mp-smeta">
                <span class="gp-mp-stag">${E.source==="note"?"\u7B14\u8BB0":E.role==="user"?"\u7528\u6237":"\u56DE\u590D"}</span>
                ${E.beforeCompact?'<span class="gp-mp-stag is-warn">\u538B\u7F29\u524D</span>':""}
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${a(E.title||E.conversationId)}</span>
              </div>
              <div class="gp-mp-ssnip">${a(E.snippet||"")}</div>
            </div>
          `).join(""):`<div class="gp-mp-empty">\u672A\u627E\u5230\u5339\u914D\u9879\uFF08\u5DF2\u626B\u63CF ${b} \u4E2A\u4F1A\u8BDD\uFF09</div>`:'<div class="gp-mp-empty">\u8F93\u5165\u5173\u952E\u8BCD\u8DE8\u5BF9\u8BDD\u68C0\u7D22\u5386\u53F2\u6D88\u606F\u4E0E\u7B14\u8BB0</div>';w.innerHTML=`
      <div class="gp-mp-search-row">
        <div class="gp-mp-search-box">
          ${wl}
          <input type="text" class="gp-mp-search-in" data-mp-q placeholder="\u641C\u7D22\u5BF9\u8BDD\u8BB0\u5F55\u4E0E\u7B14\u8BB0..." value="${a(v)}"/>
        </div>
        <button type="button" class="gp-mp-scope-btn" data-mp-scope>${d==="current"?"\u5F53\u524D\u5BF9\u8BDD":"\u5168\u90E8\u5BF9\u8BDD"}</button>
      </div>
      <div>${F}</div>
    `;let K=w.querySelector("[data-mp-q]"),X=()=>{u&&clearTimeout(u),u=setTimeout(()=>{if(u=null,!v.trim()){h=[],$();return}t({type:"meterSearch",query:v,scope:d,conversationId:x()})},220)};K?.addEventListener("input",()=>{v=K.value,X()}),w.querySelector("[data-mp-scope]")?.addEventListener("click",()=>{d=d==="all"?"current":"all",$(),v.trim()&&X()})}function H(){l&&(f==="meter"?Q():f==="notes"?I():$())}function M(F){f=F,o.querySelectorAll("[data-mp-tab]").forEach(X=>{let E=X.getAttribute("data-mp-tab")===F;X.classList.toggle("is-active",E),X.setAttribute("aria-selected",E?"true":"false")});let K=x();F==="notes"&&K&&c!==K&&(c=K,t({type:"meterNotesGet",conversationId:K})),H()}i.addEventListener("click",()=>B(!l)),o.querySelectorAll("[data-mp-tab]").forEach(F=>{F.addEventListener("click",()=>M(F.getAttribute("data-mp-tab")||"meter"))}),o.querySelector("[data-mp-refresh]")?.addEventListener("click",()=>{let F=w.querySelector("[data-mp-toast]");F&&(F.style.display=""),G("\u6B63\u5728\u5237\u65B0..."),t({type:"meterRefresh",forceQuota:!0,conversationId:x()})}),o.querySelector("[data-mp-close]")?.addEventListener("click",()=>B(!1));let W=F=>{l&&!r.contains(F.target)&&B(!1)},U=F=>{l&&F.key==="Escape"&&!F.isComposing&&(F.preventDefault(),B(!1),i.focus())};return document.addEventListener("click",W),document.addEventListener("keydown",U),{el:r,attachToAnchor:S,update(F){if(!F||typeof F!="object")return;let K=typeof n=="function"?String(n()||"").trim():"";if(K&&F.conversationId&&F.conversationId!==K){let E=Date.now();E-y>1200&&(y=E,t({type:"meterRefresh",conversationId:K}));return}let X=F.conversationId&&F.conversationId!==p.conversationId;p={...p,...F},oe(),X&&(c="",l&&f==="notes"&&(c=p.conversationId,t({type:"meterNotesGet",conversationId:p.conversationId}))),l&&f==="meter"&&Q()},handleEvent(F){if(!F||typeof F!="object")return!1;if(F.type==="meterNotes")return m=Array.isArray(F.cards)?F.cards:[],F.conversationId&&(c=F.conversationId),l&&f==="notes"&&I(),!0;if(F.type==="meterSearch"){if(h=Array.isArray(F.results)?F.results:[],b=Number(F.scannedChats)||0,l&&f==="search"){let K=document.activeElement?.matches?.("[data-mp-q]");if($(),K){let X=w.querySelector("[data-mp-q]");X&&(X.focus(),X.setSelectionRange(X.value.length,X.value.length))}}return!0}if(F.type==="meterActionResult"){let K=w.querySelector("[data-mp-toast]");return K&&(K.style.display=""),F.ok?G(F.action==="undo"?"\u5DF2\u64A4\u9500\u4E0A\u6B21\u538B\u7F29":"\u5DF2\u53D1\u9001 /compact \u538B\u7F29\u6307\u4EE4"):G(F.error||"\u64CD\u4F5C\u5931\u8D25"),!0}return!1},close(){B(!1)},destroy(){document.removeEventListener("click",W),document.removeEventListener("keydown",U),g&&clearTimeout(g),u&&clearTimeout(u);try{r.remove()}catch{}}}}var Rn="ag-gemini-pet-composer-css",io=`
${Ri}
${qi}
${Gi}
${eo}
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
${Ai}
${no}
`;var Jt="ag-gemini-pet-settings-sec",fo=new Set(["Appearance","\u5916\u89C2","\u5916\u89C0","\u5916\u89B3","General","\u901A\u7528","\u4E00\u822C"]);function on(){let e=Array.from(document.querySelectorAll('[data-testid="agent-input-box"] .surface-composer-card')).filter(n=>!n.closest('[data-testid="subagent-tab-conversation"]')),t=e.find(n=>n.offsetWidth>0&&n.offsetHeight>0);if(t||e[0])return t||e[0];let a=Array.from(document.querySelectorAll('[data-testid="agent-input-box"]')).filter(n=>!n.closest('[data-testid="subagent-tab-conversation"]'));return a.find(n=>n.offsetWidth>0&&n.offsetHeight>0)||a[0]||null}function sn(e){return e?e.closest('[data-testid="agent-input-box"]')||e:null}function ja(){return!!document.querySelector('[role="dialog"]')}function ho(){let e=null;for(let n of document.querySelectorAll('[role="dialog"] h2'))if(fo.has((n.textContent||"").trim())&&(e=n.closest("div.p-6")||n.parentElement?.parentElement,e))break;if(!e)return null;let t=Array.from(e.querySelectorAll("div.space-y-2")).filter(n=>!n.id.startsWith("ag-cs-")&&n.id!==Jt&&!n.parentElement?.closest("div.space-y-2")),a=t[t.length-1];return{panel:e,mountParent:a?.parentElement||e}}async function mo(){try{let e=null;return typeof window.agPulseHost?.getMetrics=="function"&&(e=await window.agPulseHost.getMetrics({force:!1}).catch(()=>null)),!e&&typeof window.__agPrismMetricsBridge?.getMetrics=="function"&&(e=await window.__agPrismMetricsBridge.getMetrics({force:!1}).catch(()=>null)),e}catch{return null}}var _l=/^(Allow|Allow Once|Always Allow|Approve|Approve & Proceed|Accept|Accept all|Accept All|Proceed|Run|Run command|Confirm|允许|仅此次允许|允许本次|始终允许|总是允许|同意|同意并继续|批准|批准并执行|继续|继续执行|运行|执行|执行方案|执行计划|确定|确认)(\s.*)?$/i,Cl=/^(Confirm|继续|运行|执行|确定|确认)$/i,oo=/^(Always Allow|始终允许|总是允许)(\s.*)?$/i,Pl=/^(Reject|Deny|Decline|Cancel|Skip|拒绝|取消|跳过)(\s.*)?$/i,Ol=/^Cancel\s*\(Ctrl/i,Fl=/^(Proceed|Proceed with plan|Approve plan|Approve & Proceed|Accept plan|Execute plan|批准方案|批准并执行|同意方案|同意并继续|确认方案|确认执行|继续执行|执行计划|执行方案|开始执行)$/i,bo='[data-lexical-editor="true"][contenteditable="true"], [contenteditable="true"], textarea',so='button[type="submit"], button[aria-label="\u53D1\u9001"], button[aria-label="Send"], button[data-testid*="send" i]';function zn(e){return!!e?.closest?.("#ag-gemini-pet-dock")}function Bn(e,t){if(!e)return null;if(typeof e.querySelectorAll=="function"){let n=Array.from(e.querySelectorAll(t)||[]).find(r=>!zn(r));if(n)return n}if(typeof e.querySelector=="function"){let a=e.querySelector(t);if(a&&!zn(a))return a}return null}function Kt(e){return(e?.textContent||e?.getAttribute?.("aria-label")||e?.getAttribute?.("title")||"").replace(/\s+/g," ").trim()}function Rl(e){if(!e)return!1;try{if(e.querySelector?.("#"+Jt))return!0;let t=e.querySelectorAll?.("h2")||[];for(let a of t)if(fo.has((a.textContent||"").trim()))return!0}catch{}return!1}function yo(e){if(!e||e.disabled||e.getAttribute?.("aria-disabled")==="true"||zn(e))return!1;let t=e.closest('[role="dialog"]');if(t&&Rl(t)||e.closest(".agy-aux-tab")||e.closest('[data-testid="background-task-row"]')||e.closest('[data-testid="conversation-row-sidebar"]')||e.closest('[data-testid="agent-input-box"]')||e.closest('nav, [role="navigation"], [role="menubar"], [role="tablist"], [role="toolbar"]'))return!1;let a=e.getBoundingClientRect();return a.width>8&&a.height>8}function lo(e){return!(!e||e===document.body||e===document.documentElement||e.tagName==="MAIN")}function zl(e,t=6){if(!e||typeof e.querySelectorAll!="function")return!0;try{return e.querySelectorAll('button, [role="button"]').length<=t}catch{return!0}}function $n(){try{let e=Array.from(document.querySelectorAll('button, [role="button"]')).filter(yo),t=e.filter(i=>_l.test(Kt(i))),a=e.filter(i=>{let o=Kt(i);return Pl.test(o)&&!Ol.test(o)}),n=new Map;for(let i of t){let o=Kt(i),l=Cl.test(o),f=i.parentElement,p=f?.parentElement,m=p?.parentElement,c=d=>lo(d)&&(!l||zl(d,6)),g=(c(f)?a.find(d=>f.contains(d)):null)||(c(p)?a.find(d=>p.contains(d)):null)||(!l&&lo(m)?a.find(d=>m.contains(d)):null);if(!g)continue;let v=n.get(g);(!v||oo.test(Kt(v.allowBtn))&&!oo.test(o))&&n.set(g,{allowBtn:i,rejectBtn:g})}let r=Array.from(n.values());if(r.length===1)return{found:!0,unique:!0,allowBtn:r[0].allowBtn,rejectBtn:r[0].rejectBtn,allowLabel:Kt(r[0].allowBtn).slice(0,24),rejectLabel:Kt(r[0].rejectBtn).slice(0,24)};if(r.length>1)return{found:!0,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}catch{}return{found:!1,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}function In(){try{let t=Array.from(document.querySelectorAll('button, [role="button"]')).filter(yo).filter(a=>Fl.test(Kt(a)));if(t.length===1)return{found:!0,unique:!0,proceedBtn:t[0],proceedLabel:Kt(t[0]).slice(0,24)};if(t.length>1)return{found:!0,unique:!1,proceedBtn:null,proceedLabel:""}}catch{}return{found:!1,unique:!1,proceedBtn:null,proceedLabel:""}}function Tr(){try{let e=typeof location<"u"?String(location.pathname||""):"",t=/\/c\/([a-zA-Z0-9_-]+)/.exec(e);return t?t[1]:""}catch{return""}}function Bl(e=40){let t=[],a=new Set,n=r=>{let i=String(r||"").trim();!i||a.has(i)||(a.add(i),t.push(i))};try{let r=document.querySelectorAll?.('[data-testid="conversation-row-sidebar"][data-cascade-id]')||[];for(let i of r)if(n(i.getAttribute?.("data-cascade-id")),t.length>=e)return t}catch{}try{let r=document.querySelectorAll?.('a[href*="/c/"]')||[];for(let i of r){let o=String(i.getAttribute?.("href")||""),l=/^\/c\/([a-zA-Z0-9_-]+)(?:[?#]|$)/.exec(o);if(l&&(n(l[1]),t.length>=e))break}}catch{}return t}function qa(e){return new Promise(t=>setTimeout(t,e))}function po(e){let t=Bn(e,'[data-testid="input-cancel-button"]');if(!t||t.disabled||t.getAttribute?.("aria-disabled")==="true")return!1;if(typeof t.getBoundingClientRect=="function"){let a=t.getBoundingClientRect();return a.width>0&&a.height>0}return!0}async function vo(e,t=2400){let a=String(e||"").trim();if(!a||a.startsWith("target:")||a.startsWith("sidebar:"))return{switched:!0,alreadyActive:!0};if(Tr()===a)return{switched:!0,alreadyActive:!0};let n=null;try{let o=Array.from(document.querySelectorAll?.('[data-testid="conversation-row-sidebar"][data-cascade-id]')||[]).find(l=>String(l.getAttribute?.("data-cascade-id")||"").trim()===a)||null;o&&(n=o.querySelector?.('a[href*="/c/"]')||o)}catch{}if(!n)try{n=Array.from(document.querySelectorAll?.('a[href*="/c/"]')||[]).find(o=>{let l=String(o.getAttribute?.("href")||"");return l==="/c/"+a||l.startsWith("/c/"+a+"?")||l.startsWith("/c/"+a+"#")})||null}catch{}if(!n)return{switched:!1,reason:"conv_link_not_found"};try{n.click()}catch{return{switched:!1,reason:"switch_click_error"}}let r=Date.now()+Math.max(200,Number(t)||2400);for(;Date.now()<r;){if(Tr()===a){await qa(180);let i=Date.now()+900;for(;Date.now()<i;){let o=sn(on());if($n().found||In().found||Bn(o,bo))break;await qa(75)}return{switched:!0,alreadyActive:!1}}await qa(80)}return{switched:!1,reason:"switch_timeout"}}function Na(e){return e?e.tagName==="TEXTAREA"||e.tagName==="INPUT"?String(e.value||"").trim():String(e.textContent||"").trim():""}function co(e){if(!e||zn(e)||e.disabled||e.getAttribute?.("aria-disabled")==="true")return!1;if(typeof e.getBoundingClientRect=="function"){let t=e.getBoundingClientRect();if(t.width<=0||t.height<=0)return!1}return!0}function go(e){if(!e)return null;if(typeof e.querySelectorAll=="function"){let a=Array.from(e.querySelectorAll(so)||[]).find(co);if(a)return a}if(typeof e.querySelector=="function"){let t=e.querySelector(so);if(co(t))return t}return null}async function uo(e){let t=String(e||"").trim();if(!t)return{submitted:!1,reason:"empty_reply"};let a=on(),n=sn(a);if(!n)return{submitted:!1,reason:"input_not_found"};if(po(n))return{submitted:!1,reason:"agent_running"};let r=Bn(n,bo);if(!r)return{submitted:!1,reason:"editor_not_found"};if(Na(r).length>0){try{r.focus?.({preventScroll:!0})}catch{}return{submitted:!1,reason:"editor_not_empty"}}try{r.focus?.({preventScroll:!0})}catch{}if(r.tagName==="TEXTAREA"||r.tagName==="INPUT"){let f=r.tagName==="TEXTAREA"?globalThis.HTMLTextAreaElement?.prototype:globalThis.HTMLInputElement?.prototype,p=f?Object.getOwnPropertyDescriptor(f,"value")?.set:null;p?p.call(r,t):r.value=t;try{r.dispatchEvent?.(new Event("input",{bubbles:!0}))}catch{}}else{try{let p=typeof window<"u"?window.getSelection?.():null;if(p&&typeof document<"u"&&document.createRange){let m=document.createRange();m.selectNodeContents(r),m.collapse(!1),p.removeAllRanges(),p.addRange(m)}}catch{}let f=!1;try{f=!!document.execCommand?.("insertText",!1,t)}catch{}if(!f||Na(r).length===0)try{typeof InputEvent=="function"&&r.dispatchEvent?.(new InputEvent("beforeinput",{inputType:"insertText",data:t,bubbles:!0,cancelable:!0}))}catch{}if(Na(r).length===0)try{if(typeof ClipboardEvent=="function"&&typeof DataTransfer=="function"){let p=new DataTransfer;p.setData("text/plain",t),r.dispatchEvent?.(new ClipboardEvent("paste",{clipboardData:p,bubbles:!0,cancelable:!0}))}}catch{}}let i=Na(r).length>0;for(let f=0;f<3&&!i;f++)await qa(80),i=Na(r).length>0;if(!i)return{submitted:!1,reason:"insert_failed"};let o=go(n);for(let f=0;f<5&&!o;f++)await qa(60),o=go(n);if(o)try{o.click()}catch{return{submitted:!1,reason:"submit_click_error"}}else try{r.dispatchEvent?.(new KeyboardEvent("keydown",{key:"Enter",code:"Enter",keyCode:13,which:13,bubbles:!0,cancelable:!0}))}catch{return{submitted:!1,reason:"submit_key_error"}}let l=Date.now()+700;for(;Date.now()<l;)if(await qa(70),Na(r).length===0||po(n))return{submitted:!0,mode:"composer_reply",text:t};return{submitted:!1,reason:"submit_not_verified"}}function Lr(e,t="approval"){let a=$n(),n=null,r="not_found";if(a.found&&a.unique?n=e==="reject"?a.rejectBtn:a.allowBtn:a.found&&(r="not_unique"),!n&&t==="plan_review"&&e!=="reject"){let i=In();i.found&&i.unique?n=i.proceedBtn:i.found&&(r="not_unique")}if(!n)return{clicked:!1,reason:r};if(n.disabled||n.getAttribute?.("aria-disabled")==="true")return{clicked:!1,reason:"disabled"};try{try{n.focus?.({preventScroll:!0})}catch{}return n.click(),{clicked:!0,label:Kt(n).slice(0,24)}}catch{return{clicked:!1,reason:"click_error"}}}async function xo(e,t="approval",{sessionId:a="",replyText:n=""}={}){let r=!1;if(a){let o=await vo(a,1800);if(!o.switched)return{clicked:!1,reason:o.reason||"switch_failed",switched:!1};r=!o.alreadyActive}let i=Lr(e,t);if(i.clicked)return{...i,mode:"button_click",switched:r};if(t==="plan_review"&&i.reason==="not_found"){if(e!=="reject"){let l=await uo(n||"\u786E\u8BA4\uFF0C\u6309\u6B64\u65B9\u6848\u7EE7\u7EED\u6267\u884C");return l.submitted?{clicked:!0,mode:"composer_reply",label:l.text.slice(0,24),switched:r}:{clicked:!1,reason:l.reason||"reply_failed",switched:r}}let o=String(n||"").trim();if(o){let l=await uo(o);return l.submitted?{clicked:!0,mode:"composer_reply",label:l.text.slice(0,24),switched:r}:{clicked:!1,reason:l.reason||"reply_failed",switched:r}}return Dn("plan_review"),{clicked:!1,reason:"needs_feedback",focused:!0,switched:r}}return{clicked:!1,reason:i.reason||"not_found",switched:r}}function _r(){let e=$n(),t=In(),a=0;try{let n=document.querySelectorAll('[data-testid*="approval" i], [aria-label*="Waiting" i], [aria-label*="Approval" i]');for(let r of n){let i=String(r.getAttribute("aria-label")||"");/^close\b/i.test(i)||!r.closest("#ag-gemini-pet-dock")&&r.offsetWidth>0&&r.offsetHeight>0&&(a+=1)}}catch{}return{hasFocus:typeof document.hasFocus=="function"?document.hasFocus():!0,title:document.title||"",activeConversationId:Tr(),sidebarConversationIds:Bl(),visibleApproval:{found:e.found,unique:e.unique,allowLabel:e.allowLabel,rejectLabel:e.rejectLabel},visiblePlan:{found:t.found,unique:t.unique,proceedLabel:t.proceedLabel},sidebarPendingCount:a}}function Dn(e="plan_review"){try{let t=e==="plan_review"?In():null,a=$n(),n=e==="plan_review"&&t?.proceedBtn||a?.allowBtn||null;if(n){try{n.scrollIntoView?.({behavior:"smooth",block:"center"})}catch{}try{let o=n.style.outline,l=n.style.boxShadow;n.style.outline="2px solid #8FA2FF",n.style.boxShadow="0 0 0 4px rgba(143, 162, 255, 0.28)",setTimeout(()=>{try{n.style.outline=o,n.style.boxShadow=l}catch{}},1600)}catch{}try{n.focus?.({preventScroll:!0})}catch{}return{focused:!0,mode:"button",label:Kt(n).slice(0,24)}}let r=on(),i=sn(r);if(i){try{i.scrollIntoView?.({behavior:"smooth",block:"end"})}catch{}let o=Bn(i,'textarea, [contenteditable="true"], input');if(o)try{o.focus?.({preventScroll:!0})}catch{}return{focused:!0,mode:"input",label:""}}}catch{}return{focused:!1,mode:"none",label:""}}async function wo(e="plan_review",{sessionId:t=""}={}){let a=!1;if(t){let n=await vo(t,1800);a=!!(n.switched&&!n.alreadyActive)}return{...Dn(e),switched:a}}function ko({onHop:e}){let t=document.createElement("div");return t.className="gp-props",t.title="\u50CF\u7D20\u5C0F\u4F19\u4F34 & \u5C0F\u4ED9\u4EBA\u638C\u76C6\u683D \xB7 \u70B9\u4E00\u70B9\u4E00\u8D77\u8E66\u54D2\u55B5",t.innerHTML='<svg class="gp-pix-buddy" viewBox="0 0 18 14" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="11" height="8" fill="#d97757" /><rect x="1" y="6" width="2" height="1" fill="#d97757" /><rect x="2" y="7" width="1" height="1" fill="#d97757" /><rect x="1" y="8" width="2" height="1" fill="#d97757" /><rect x="14" y="7" width="3" height="2" fill="#d97757" /><rect x="6" y="4" width="1" height="3" fill="#18181b" /><rect x="10" y="4" width="1" height="3" fill="#18181b" /><rect x="4" y="10" width="1" height="4" fill="#d97757" /><rect x="6" y="10" width="1" height="4" fill="#d97757" /><rect x="10" y="10" width="1" height="4" fill="#d97757" /><rect x="12" y="10" width="1" height="4" fill="#d97757" /></svg><div class="gp-pix-catwrap"><svg class="gp-pix-cat" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="1" width="1" height="2" fill="#9b7ede" /><rect x="3" y="2" width="1" height="1" fill="#9b7ede" /><rect x="11" y="1" width="1" height="2" fill="#9b7ede" /><rect x="10" y="2" width="1" height="1" fill="#9b7ede" /><rect x="2" y="3" width="10" height="8" fill="#9b7ede" /><rect x="4" y="5" width="1" height="3" fill="#18181b" /><rect x="9" y="5" width="1" height="3" fill="#18181b" /><rect x="12" y="9" width="2" height="1" fill="#8b5cf6" /><rect x="13" y="4" width="1" height="5" fill="#8b5cf6" /><rect x="3" y="11" width="1" height="4" fill="#9b7ede" /><rect x="5" y="11" width="1" height="4" fill="#9b7ede" /><rect x="8" y="11" width="1" height="4" fill="#9b7ede" /><rect x="10" y="11" width="1" height="4" fill="#9b7ede" /></svg><svg class="gp-pix-cactus" viewBox="0 0 10 12" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="2" height="6" fill="#4ade80" /><rect x="5" y="3" width="1" height="5" fill="#86efac" /><rect x="1" y="4" width="1" height="3" fill="#4ade80" /><rect x="2" y="6" width="1" height="1" fill="#4ade80" /><rect x="7" y="5" width="1" height="2" fill="#22c55e" /><rect x="6" y="6" width="1" height="1" fill="#22c55e" /><rect x="1" y="8" width="8" height="1" fill="#a16207" /><rect x="2" y="9" width="6" height="2" fill="#854d0e" /><rect x="3" y="11" width="4" height="1" fill="#713f12" /></svg></div>',t.addEventListener("click",a=>{a.stopPropagation(),t.classList.remove("gp-props-hop"),t.offsetWidth,t.classList.add("gp-props-hop"),setTimeout(()=>t.classList.remove("gp-props-hop"),520),typeof e=="function"&&e()}),t}var qn=Object.freeze({napeOrigin:"50% 8%",footOrigin:"50% 100%",stiffness:145,damping:9.5,velocityToAngleDeg:.036,maxTiltDeg:30,gravityStretchY:1.055,gravityPinchX:.968,holdSwayAmpDeg:3.6,holdSwayFreqHz:1.05,sleepEps:.02,landingDurationMs:360});function Nn(e,t,a){return Number.isFinite(e)?Math.max(t,Math.min(a,e)):t}function Mo(e={}){let t={...qn,...e},a=0,n=0,r=0;return{reset(){a=0,n=0,r=0},getState(){return{angleDeg:a,angularVelDeg:n,stretchBlend:r}},step(i,{vxPxPerSec:o=0,holding:l=!0,timeSec:f=0}={}){let p=Nn(i,.001,.05),m=Nn(o*t.velocityToAngleDeg,-t.maxTiltDeg,t.maxTiltDeg),c=l?Math.sin(f*Math.PI*2*t.holdSwayFreqHz)*t.holdSwayAmpDeg:0,g=Nn(m+c,-t.maxTiltDeg,t.maxTiltDeg),v=t.stiffness*(g-a)-t.damping*n;n+=v*p,a+=n*p,a>t.maxTiltDeg?(a=t.maxTiltDeg,n>0&&(n*=-.25)):a<-t.maxTiltDeg&&(a=-t.maxTiltDeg,n<0&&(n*=-.25));let d=l?1:0,h=Math.min(1,p*12);r+=(d-r)*h;let b=Math.min(.018,Math.abs(a)/t.maxTiltDeg*.018),u=1+(t.gravityStretchY-1+b)*r,s=1-(1-t.gravityPinchX+b*.5)*r,y=!l&&Math.abs(a)<t.sleepEps&&Math.abs(n)<t.sleepEps&&r<.01;return y?(a=0,n=0,r=0,{angleDeg:0,angularVelDeg:0,scaleX:1,scaleY:1,settled:!0}):{angleDeg:a,angularVelDeg:n,scaleX:s,scaleY:u,settled:y}}}}function So(e,t=120){let a=Nn((Number(e)||0)/Math.max(1,t),0,1),n=1-Math.pow(1-a,1.6);return{scale:Number((1-n*.58).toFixed(3)),opacity:Number((.9-n*.74).toFixed(3)),blurPx:Number((2+n*3.5).toFixed(2))}}var Ao=["\u55B5\uFF01\uFF1F\u5E72\u561B\u7A81\u7136\u6233\u6211\u5440\uFF5E","\uFF08\u8033\u6735\u6296\u4E86\u6296\uFF09\u5728\u5F85\u547D\u5462\u55B5\u2726","\u8981\u6478\u5934\u8BF7\u53CC\u51FB\uFF0C\u8981\u6362\u5730\u65B9\u5C31\u62CE\u8D77\u6211\u62D6\u8D70\u55B5\uFF5E","\u266A \u5C3E\u5DF4\u501F\u4F60\u634F\u4E00\u79D2\uFF0C\u4E0D\u8BB8\u62FD\u592A\u7528\u529B\uFF01","\u4E3B\u4EBA\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8BB0\u5F97\u591A\u559D\u6C34\u55B5\u{1F4A7}"];function Eo({dock:e,mainEl:t,mainImgEl:a,liveRigEl:n,shadowEl:r,rigEl:i,rigTailEl:o,rigLegLEl:l,rigLegREl:f,rigBodyEl:p,toastEl:m,toastTxtEl:c,fxEl:g,sprites:v,getState:d,isAlive:h,getCustomRight:b,setCustomRight:u,getCustomLift:s,setCustomLift:y,getManualPose:w,setManualPose:x,getFlipLeft:S,setFlipLeft:B,setWalkingDir:G,getCurrentAnchor:oe,setLastActivityAt:D,getLastMainFile:Q,setLastMainFile:L,getQuotaInfo:I,render:$,setTempReaction:H,triggerHeadpat:M,onLandBounce:W,onSound:U,onInteraction:F,onAmbientPoke:K,onPokeEffect:X,onDragMotion:E,isAiActive:Z}){let J=!1,V=!1,ne=0,se=0,ce=54,j=0,T=0,P=0,z=0,R=0,q=0,A=0,k=0,Y=0,ee=0,_=0,O=0,te=Mo(),ie="",pe=440,be=0,ye=null,xe=null,ve=0,We="";function Te(){let ge=d()?.settings?.skin;return ge&&ge!=="default"?ge:"default"}function re(ge){return!1}function ue(ge){let $e=Te();if($e!=="default"){let it="skins/"+$e+"/";return v[it+ge]||v[it+"float.webp"]||v[it+"idle.webp"]||v[ge]||v["idle.webp"]||""}return v[ge]||v["idle.webp"]||""}function Le(ge){let $e=Te();!ge&&$e===We||(We=$e,ie="",o.src=ue("rig-tail.webp"),l.src=ue("rig-leg-l.webp"),f.src=ue("rig-leg-r.webp"),p.src=ue("rig-body.webp"))}Le(!0);function Me(ge){let $e=Te();return $e!=="default"?!!v["skins/"+$e+"/"+ge]:!!v[ge]}function je(){return Me("grab-nape-squint.webp")?"grab-nape-squint.webp":"dangle-1.webp"}function He(){return O>=9?{key:"redhot",file:"redhot.webp",toast:"\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",fx:"\u{1F4A2}",isGrab:!1}:O>=5?{key:"dizzy",file:"dizzy.webp",toast:"\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",fx:"\u{1F4AB}",isGrab:!1}:{key:"grab_nape",file:je(),toast:"\u545C\u54C7\u54C7\u522B\u62CE\u4EBA\u5BB6\u540E\u9888\u76AE\u561B >_<",fx:"\u{1F4A6}",isGrab:!0}}function ze(ge){if(be=0,!h()||!J||!V)return;Le(!1);let $e=typeof ge=="number"?ge:performance.now(),it=ee?Math.min(.05,Math.max(.001,($e-ee)/1e3)):1/60;ee=$e;let ot=te.step(it,{vxPxPerSec:Y,holding:!0,timeSec:$e/1e3});_=ot.angleDeg;try{E?.({vx:Y,angleDeg:ot.angleDeg})}catch{}Y*=.72,Math.abs(Y)<4&&(Y=0);let dt=He(),Be=Te(),Ie=dt.file;e.style.transform="translate3d("+T.toFixed(1)+"px,"+P.toFixed(1)+"px,0)",t.style.transformOrigin=qn.napeOrigin,t.style.transform="rotate("+ot.angleDeg.toFixed(2)+"deg) scale("+ot.scaleX.toFixed(3)+","+ot.scaleY.toFixed(3)+")";let _e=Math.max(8,z),Ye=So(_e,160);r.style.display="",r.style.transform="translate3d(0,"+Math.min(92,_e).toFixed(1)+"px,0) rotate("+(-ot.angleDeg).toFixed(2)+"deg) scale("+Ye.scale+")",r.style.opacity=String(Ye.opacity),i.style.display!=="none"&&(i.style.display="none"),a.style.display!==""&&(a.style.display=""),a.style.transform=S()?"scaleX(-1)":"";let ya=Be+":"+dt.key;if(ya!==ie){ie=ya;let ca=ue(Ie);ca&&(L(Be+":"+Ie),a.src=ca),$(!0),m.style.display="",m.setAttribute("data-mood",dt.key==="redhot"||dt.key==="dizzy"?"warn":"soft"),c.textContent=dt.toast,dt.fx?(g.style.display="",g.textContent=dt.fx):g.style.display="none"}J&&V&&(be=requestAnimationFrame(ze))}function tt(){!be&&J&&V&&(be=requestAnimationFrame(ze))}let nt=ge=>{if(ge.button===0){ge.preventDefault(),ge.stopPropagation(),ye&&(clearTimeout(ye),ye=null),e.style.transition="",e.style.transform="",J=!0,V=!1,ne=ge.clientX,se=ge.clientY,T=0,P=0,z=0,q=ge.clientX,A=performance.now(),k=0,Y=0,ee=0,_=0,te.reset();try{E?.({vx:0,angleDeg:0})}catch{}O=0,ce=b(),j=s(),pe=Math.max(20,(oe()?.clientWidth||520)-84),R=Date.now(),D(R),G(0)}},At=ge=>{if(!J)return;if((ge.buttons&1)===0){rt(ge);return}let $e=ge.clientX-ne,it=ge.clientY-se;if(!V&&Math.hypot($e,it)>5){V=!0,xe&&(clearTimeout(xe),xe=null),e.classList.add("gp-no-trans"),ie="",t.className="gp-main gp-dragged",t.style.transformOrigin=qn.napeOrigin,n&&(n.style.display="none"),a.style.display!==""&&(a.style.display=""),ee=performance.now();try{U?.("BOING")}catch{}try{F?.("drag")}catch{}}if(!V)return;let ot=Math.max(4,Math.min(pe,ce-$e)),dt=Math.max(-16,Math.min(260,j-it));T=ce-ot,P=-(dt-j),z=dt;let Be=performance.now(),Ie=Math.max(.008,(Be-A)/1e3);A=Be;let _e=ge.clientX-q;q=ge.clientX,Math.abs(_e)>7&&Math.abs(k)>7&&_e>0!=k>0?O=Math.min(14,O+2):Math.abs(_e)<2&&(O=Math.max(0,O-.15)),Math.abs(_e)>2&&(k=_e,B(_e<-3));let Ye=Math.max(-1800,Math.min(1800,_e/Ie));Y=Y*.45+Ye*.55,tt()},rt=ge=>{if(!J)return;be&&(cancelAnimationFrame(be),be=0);let $e=V||ge&&typeof ge.clientX=="number"&&Math.hypot(ge.clientX-ne,ge.clientY-se)>=5,it=Math.max(20,(oe()?.clientWidth||520)-84),ot=Math.max(4,Math.min(it,ce-T)),dt=Math.max(-16,Math.min(260,j-P));J=!1,V=!1,ie="",_=0,Y=0,z=0,ee=0,te.reset();try{E?.({vx:0,angleDeg:0})}catch{}if(t.style.transform="",t.style.transformOrigin="",t.classList.remove("gp-dragged"),r.style.transform="",r.style.opacity="",r.style.display="",g.style.display="none",g.textContent="",!$e){e.classList.remove("gp-no-trans"),xe&&clearTimeout(xe),xe=setTimeout(()=>{if(xe=null,typeof Z=="function"&&Z())return;let Be=d();if(Be?.chatOnline&&Be?.settings?.ambientAiEnabled!==!1&&typeof K=="function"){H("happy","\u55B5\u545C~\u7A81\u7136\u6233\u4EBA\u5BB6\u5E72\u561B\u5440 >///<",6500,"\u{1F4AD}");try{X?.("poke")}catch{}try{U?.("CHIME")}catch{}try{F?.("poke")}catch{}try{K("poke")}catch{}return}let Ie=I(),_e=ve%5;if(ve++,_e===0)H("drink","\u5428\u5428\u5428\uFF5E\u51B0\u5976\u8336\u5145\u80FD\u55B5\u{1F4A7}",3200,"\u{1F4A7}");else if(_e===1)H("stretch","\u4F38\u2014\u2014\u4E2A\u2014\u2014\u5927\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726");else if(_e===2&&(Ie||Be?.main?.turnTokenReport)){let Ye=Be?.main?.turnTokenReport?Be.main.turnTokenReport+(Ie?" | "+Ie.summaryText:""):"\u{1F50B} "+Ie.summaryText;H(Ie?.isLow?"tired":"happy",Ye,4e3,"\u{1F4CA}");try{X?.("poke")}catch{}}else if(_e===3){H("puffed","\u54FC\uFF01\u522B\u8001\u6233\u4EBA\u5BB6\u8138\u988A\u561B\u8981\u9F13\u5305\u4E86\u55B5(\uFF61\u2022\u02C7\u2038\u02C7\u2022\uFF61)",2800,"\u{1F4A2}");try{X?.("poke")}catch{}}else{let Ye=Ao[Math.floor(Math.random()*Ao.length)];H("surprised",Ye,2800,"\u2726");try{X?.("poke")}catch{}}try{U?.("CHIME")}catch{}try{F?.("poke")}catch{}},230);return}u(ot),y(0),T=0,P=0;try{if(O>=8){try{U?.("ANGRY")}catch{}try{F?.("shake_redhot")}catch{}H("redhot","\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u5FEB\u53CC\u51FB\u6478\u5934\u624D\u6D88\u6C14\u55B5\uFF01\uFF01",6e3,"\u{1F4A2}")}else if(O>=5){try{U?.("ANGRY")}catch{}try{F?.("shake_dizzy")}catch{}H("dizzy","\u6655\u4E4E\u4E4E\u7684\u2026\u53CC\u51FB\u6478\u5934\u5E2E\u6211\u9192\u9192\u795E\u55B5 >_<",4800,"\u{1F4AB}")}else $(!0)}catch(Be){try{console.error("[gemini-pet] rig-physics onUp render failed:",Be)}catch{}let Ie=ue("idle.webp");Ie&&(a.src=Ie),e.classList.remove("gp-no-trans"),e.style.transform="",e.style.transition=""}if(dt!==0){let Be=Math.round(Math.min(440,Math.max(170,140+Math.abs(dt)*1.3)));e.classList.add("gp-no-trans"),e.style.transform="translate3d(0px,"+(-dt).toFixed(1)+"px,0)",e.offsetHeight,e.classList.remove("gp-no-trans"),e.style.transition="transform "+Be+"ms cubic-bezier(0.32, 0, 0.84, 0.48)",e.style.transform="translate3d(0px,0px,0)",ye&&clearTimeout(ye),ye=setTimeout(()=>{ye=null,e.style.transition="",e.style.transform="",W(420)},Be)}else e.classList.remove("gp-no-trans"),e.style.transform="",W(380)};t.addEventListener("mousedown",nt),t.addEventListener("contextmenu",ge=>{ge.preventDefault(),ge.stopPropagation();let $e=w()==="loaf"?"":"loaf";x($e),y(0),D(Date.now());try{F?.($e==="loaf"?"loaf":"stand")}catch{}H($e==="loaf"?"loaf":"happy",$e==="loaf"?"\u8DB4\u5728\u8F93\u5165\u6846\u8FB9\u4E0A\u6B47\u4F1A\u513F\u55B5\uFF5E":"\u7AD9\u8D77\u6765\u4F38\u5C55\u4E00\u4E0B\u55B5\u2726",1800,"\u2726")}),t.addEventListener("dblclick",ge=>{ge.stopPropagation(),xe&&(clearTimeout(xe),xe=null),!(J||V)&&M()});let Dt=()=>{document.hidden&&J&&rt()};return window.addEventListener("mousemove",At),window.addEventListener("mouseup",rt),window.addEventListener("pointercancel",rt),window.addEventListener("blur",rt),document.addEventListener("visibilitychange",Dt),{getActiveSkin:Te,resolveSprite:ue,syncRigSkin:Le,isDragging:()=>J,isDragMoved:()=>V,getDragTiltDeg:()=>_,getShakeScore:()=>O,setShakeScore:ge=>{O=ge},cleanup(){try{be&&cancelAnimationFrame(be),be=0}catch{}try{xe&&clearTimeout(xe)}catch{}try{ye&&clearTimeout(ye)}catch{}try{window.removeEventListener("mousemove",At)}catch{}try{window.removeEventListener("mouseup",rt)}catch{}try{window.removeEventListener("pointercancel",rt)}catch{}try{window.removeEventListener("blur",rt)}catch{}try{document.removeEventListener("visibilitychange",Dt)}catch{}}}}var To={default:{dark:{accent:"#8FA2FF",soft:"rgba(143, 162, 255, 0.18)",ring:"rgba(143, 162, 255, 0.45)",fg:"#0f172a"},light:{accent:"#4F46E5",soft:"rgba(79, 70, 229, 0.14)",ring:"rgba(79, 70, 229, 0.42)",fg:"#ffffff"}},sakura:{dark:{accent:"#FF9EBB",soft:"rgba(255, 158, 187, 0.20)",ring:"rgba(255, 158, 187, 0.48)",fg:"#1f1020"},light:{accent:"#C81E68",soft:"rgba(200, 30, 104, 0.14)",ring:"rgba(200, 30, 104, 0.42)",fg:"#ffffff"}},cyber:{dark:{accent:"#5EEAD4",soft:"rgba(94, 234, 212, 0.18)",ring:"rgba(94, 234, 212, 0.45)",fg:"#06201e"},light:{accent:"#0F766E",soft:"rgba(15, 118, 110, 0.14)",ring:"rgba(15, 118, 110, 0.42)",fg:"#ffffff"}},moonlight:{dark:{accent:"#E8C987",soft:"rgba(232, 201, 135, 0.20)",ring:"rgba(232, 201, 135, 0.48)",fg:"#1e1608"},light:{accent:"#B45309",soft:"rgba(180, 83, 9, 0.14)",ring:"rgba(180, 83, 9, 0.42)",fg:"#ffffff"}}};function jn(e,t=!1){let a=To[e]||To.default;return t?a.light:a.dark}function Hn(e,t,a=!1){if(!e)return jn(t,a);let n=jn(t,a);return e.style.setProperty("--pet-accent",n.accent),e.style.setProperty("--pet-accent-soft",n.soft),e.style.setProperty("--pet-accent-ring",n.ring),e.style.setProperty("--pet-accent-fg",n.fg),n}function Fe(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function $l(e){try{let t=[e,e?.parentElement,document.body,document.documentElement];for(let a of t){if(!a)continue;let n=getComputedStyle(a).backgroundColor,r=n&&n.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([0-9.]+))?\)/i);if(!r||(r[4]===void 0?1:Number(r[4]))<.2)continue;return .299*Number(r[1])+.587*Number(r[2])+.114*Number(r[3])>145}}catch{}return!1}function bt(e,t,a){return'<button type="button" class="gps-toggle" role="switch" aria-checked="'+(t?"true":"false")+'" aria-label="'+Fe(a)+'" '+e+'="1"></button>'}function Ge(e){return e?'<span class="gps-help" title="'+Fe(e)+'" aria-label="'+Fe(e)+'">?</span>':""}function Lo(e){if(!e)return"";let t=[];return typeof e.fivePct=="number"&&t.push("5h "+e.fivePct+"%"),typeof e.weekPct=="number"&&t.push("\u5468 "+e.weekPct+"%"),t.length?t.join(" \xB7 "):e.summaryText||""}var _o="gp_settings_collapsed_v1",Il=[{id:"bark",label:"Bark",url:"https://api.day.app/<KEY>/"},{id:"ntfy",label:"ntfy",url:"https://ntfy.sh/<TOPIC>"},{id:"feishu",label:"\u98DE\u4E66",url:"https://open.feishu.cn/open-apis/bot/v2/hook/<TOKEN>"},{id:"dingtalk",label:"\u9489\u9489",url:"https://oapi.dingtalk.com/robot/send?access_token=<TOKEN>"},{id:"telegram",label:"Telegram",url:"https://api.telegram.org/bot<BOT_TOKEN>/sendMessage?chat_id=<CHAT_ID>"}];function Dl(e){let t=String(e||"").trim().toLowerCase();return t?t.includes("feishu.cn")||t.includes("larksuite.com")?"\u5DF2\u914D\u7F6E \xB7 \u98DE\u4E66":t.includes("dingtalk.com")?"\u5DF2\u914D\u7F6E \xB7 \u9489\u9489":t.includes("api.telegram.org")?"\u5DF2\u914D\u7F6E \xB7 Telegram":t.includes("api.day.app")||t.includes("/push")?"\u5DF2\u914D\u7F6E \xB7 Bark":t.includes("ntfy.")?"\u5DF2\u914D\u7F6E \xB7 ntfy":"\u5DF2\u914D\u7F6E \xB7 \u81EA\u5B9A\u4E49":"\u672A\u914D\u7F6E"}function Nl(){try{let e=globalThis.localStorage?.getItem?.(_o);if(e==="0"||e==="false")return!1}catch{}return!0}function ql(e){try{globalThis.localStorage?.setItem?.(_o,e?"1":"0")}catch{}}function Co({getState:e,sendCmd:t,getQuotaThreshold:a,getQuotaInfo:n,reEvaluateQuota:r,getManualPose:i,setManualPose:o,resetPetPosition:l,onPersonaPreview:f=null,render:p}){let m="",c="appearance",g=Nl(),v=!1,d=!1,h="",b=!1,u=!1,s=!1,y=!1,w="",x=null,S=new Map;function B(I,$,H){let M=$l($);return I.setAttribute("data-gps-theme",M?"light":"dark"),Hn(I,H,M),M}function G(I,$="global"){w=$;let H=I.querySelector('[data-gps-saved="1"]');H&&H.classList.add("show"),x&&clearTimeout(x),x=setTimeout(()=>{w="";let M=document.getElementById(Jt)?.querySelector('[data-gps-saved="1"]');M&&M.classList.remove("show")},1200)}function oe(I,$,H){I&&I.addEventListener("click",M=>{if(M.stopPropagation(),I.dataset.armed==="1"){I.dataset.armed="";let U=S.get(I);U&&clearTimeout(U),S.delete(I),I.textContent=$,H();return}I.dataset.armed="1",I.textContent="\u518D\u70B9\u786E\u8BA4";let W=setTimeout(()=>{I.dataset.armed="",I.textContent=$,S.delete(I)},2600);S.set(I,W)})}function D(I,$){let H=$?.closest?.('[role="dialog"]')||I.closest?.('[role="dialog"]');if(H){let M=H.querySelector('button[aria-label*="Close" i], button[aria-label*="\u5173\u95ED"], button[title*="Close" i], button[title*="\u5173\u95ED"]');if(M&&!I.contains(M)){M.click();return}try{H.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",code:"Escape",bubbles:!0,cancelable:!0}))}catch{}}}function Q(){let I=ho();if(!I)return!1;let{panel:$,mountParent:H}=I,M=document.getElementById(Jt);if(M&&!$.contains(M)){try{M.remove()}catch{}M=null}M||(M=document.createElement("div"),M.id=Jt,M.className="space-y-2",M.setAttribute("data-ag-no-i18n",""),M.setAttribute("data-ag-owned","1"),M.setAttribute("data-prism-ignore","1"),H.appendChild(M),m="");let W=e(),U=W?.settings||{},F=U.skin||"default",K=U.headAccessory||"auto",X=B(M,$,F),E=document.activeElement;if(E&&M.contains(E)&&/^(INPUT|TEXTAREA|SELECT)$/i.test(E.tagName))return!0;let Z=W?.energy||{},J=W?.memory||{},V=Array.isArray(J.facts)?J.facts:[],ne=W?.affinity||{},se=U.chatProvider||{},ce=Array.isArray(W?.tonePresets)&&W.tonePresets.length?W.tonePresets:[{id:"catgirl",label:"\u539F\u7248\u732B\u5A18"},{id:"roast_dev",label:"\u6BD2\u820C\u5F00\u53D1\u642D\u5B50"},{id:"gentle_senpai",label:"\u6E29\u67D4\u5B66\u59D0"},{id:"tsundere",label:"\u50B2\u5A07\u732B\u5A18"},{id:"genki",label:"\u5143\u6C14\u5C11\u5973"},{id:"concise",label:"\u7B80\u6D01\u52A9\u624B"}],j=U.tonePreset||"catgirl",T=U.customPrompt||"",P=U.bubbleActivity||"normal",z=U.soundEnabled!==!1,R=U.crossSessionAlert!==!1,q=U.bgPlanAlert||"approval_and_plan",A=U.alertSound!==!1,k=Number(U.approvalRemindSec??120),Y=U.ambientAiEnabled!==!1,ee=!!U.quickChatPill,_=U.ambientCooldown||"normal",O=Number(U.ambientDailyCap??80),te=U.sceneAwareness!==!1,ie=U.subagentDialogue!==!1,pe=U.awayWebhookUrl||"",be=U.webhookOnAutoCompact!==!1,ye=U.webhookOnQuotaAlert!==!1,xe=Dl(pe),ve=Il.map(N=>'<button type="button" class="gps-ghost-btn" data-gps-wh-tpl="'+Fe(N.url)+'" title="\u586B\u5165 '+Fe(N.label)+' \u6A21\u677F">'+Fe(N.label)+"</button>").join(""),We=W?.ambientStats||{},Te=Number(We.todayCalls||0),re=se.protocol==="openai"?"openai":"gemini",ue=a(),Le=U.tokenReport!==!1,Me=U.compactNotify!==!1,je=U.desktopAttach!==!1,He=U.typingSync!==!1,ze=Number(U.pomodoroMin??45),tt=U.pixelProps===!0,nt=!!U.staticFocusMode,At=n(),rt=U.displayMode||"both",Dt=U.praiseMode!==!1,ge=U.quotaAlert!==!1,$e=Number(W?.totalPendingCount||0),it=Array.isArray(W?.availableSkins)&&W.availableSkins.length?W.availableSkins:[{id:"default",name:"\u661F\u5149\u539F\u7248"},{id:"sakura",name:"\u6A31\u82B1\u7C89\u604B"},{id:"cyber",name:"\u8D5B\u535A\u51B0\u84DD"},{id:"moonlight",name:"\u6708\u5149\u94F6\u767D"}],ot=JSON.stringify({tab:c,col:g,pf:v,wf:d,mf:u,rf:s,df:y,whu:pe,whc:be,whq:ye,wht:h,whg:b,dm:rt,pm:Dt,qa:ge,tr:Le,cmp:Me,stf:nt,lt:X,at:je,ts:He,pmo:ze,sk:F,ha:K,skins:it.map(N=>N.id+":"+N.name),pp:tt,qth:ue,qt:Lo(At),dr:!!U.desktopRunning,mp:i()||"",wm:Z.workMinutes||0,tp:j,cp:T,ba:P,snd:z,pr:re,bu:se.baseUrl||"",md:se.model||"",ak:!!se.apiKeyConfigured,af:ne.label||"",fc:V.map(N=>N.id+":"+N.text),co:!!W?.chatOnline,cs:R,bp:q,as:A,rs:k,am:Y,qc:ee,ac:_,ap:O,atd:Te,sc:te,sd:ie,pc:$e});if(ot===m&&M.childElementCount>0)return!0;m=ot;let dt=it.map(N=>{let fe=jn(N.id,X).accent;return'<button type="button" class="gps-skin-pill '+(F===N.id?"active":"")+'" data-gps-skin="'+Fe(N.id)+'" title="'+Fe(N.description||N.name)+'"><span class="gps-skin-swatch" style="background:'+Fe(fe)+'"></span><span>'+Fe(N.name||N.id)+"</span></button>"}).join(""),Be=ce.map(N=>'<button type="button" class="gps-pill-btn '+(N.id===j?"active":"")+'" data-gps-tone-btn="'+Fe(N.id)+'" title="'+Fe(N.desc||N.label)+'">'+Fe(N.label)+"</button>").join(""),Ie=V.length?V.map(N=>'<span class="gps-fact-chip">'+Fe(N.text||N)+'<button type="button" class="gps-fact-del" data-gps-del-fact="'+Fe(N.id||"")+'" title="\u5FD8\u6389\u8FD9\u6761\u8BB0\u5FC6">\xD7</button></span>').join(""):'<span class="gps-empty-note">\u6682\u65E0\u957F\u671F\u8BB0\u5FC6\uFF0C\u65E5\u5E38\u966A\u4F34\u4E2D\u4F1A\u81EA\u52A8\u8BB0\u5F55\u4E2A\u4EBA\u4E60\u60EF</span>',_e=rt==="both"?"\u53CC\u5F00":rt==="desktop"?"\u4EC5\u684C\u9762":"\u4EC5\u5185\u7F6E",Ye=U.desktopRunning?"\u684C\u9762\u5728\u7EBF":_e,ca=it.find(N=>N.id===F)?.name||F,gt=Lo(At),aa=(ne.label||"Lv.1")+" \xB7 \u4E13\u6CE8 "+(Z.workMinutes||0)+"m"+(gt?" \xB7 "+gt:""),Nt=T.trim().length,La=Nt?"\u5DF2\u586B "+Nt+" \u5B57":"\u70B9\u51FB\u8865\u5145\u79F0\u547C\u4E0E\u504F\u597D",da=Te+"/"+(O===0?"\u221E":O),zt=se.model||"gemini-flash-lite-latest",Je=(re==="openai"?"OpenAI":"Gemini")+" \xB7 "+zt+(se.apiKeyConfigured?" \xB7 \u5DF2\u914DKey":""),_a="\u5938\u5938 \xB7 Token \xB7 \u81EA\u52A8\u538B\u7F29 \xB7 "+(ge?"\u4F4E\u989D\u5EA6<"+ue+"%":"\u9884\u8B66\u5173"),na=Er.map(N=>'<button type="button" class="gps-btn '+(K===N.id?"active":"")+'" data-gps-head-acc="'+Fe(N.id)+'" title="'+Fe(N.title)+'">'+Fe(N.label)+"</button>").join(""),Gt="";c==="appearance"?Gt='<div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u89D2\u8272\u6362\u88C5\u76AE\u80A4</span>'+Ge("\u5207\u6362\u76AE\u80A4\u5B9E\u65F6\u540C\u6B65\u4E3B\u9898\u70B9\u7F00\u8272\uFF0C\u652F\u6301\u70ED\u63D2\u62D4 skins \u76EE\u5F55")+'</div><div class="gps-skin-row">'+dt+'</div></div><div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u5934\u9876\u5C0F\u914D\u9970</span>'+Ge("\u76AE\u80A4\u81EA\u9002\u5E94\u77E2\u91CF\u5934\u9970\uFF0C\u81EA\u52A8\u6A21\u5F0F\u5728\u6DF1\u591C\u6216\u6253\u76F9\u65F6\u6234\u4E0A\u661F\u6708\u5C0F\u7761\u5E3D")+'</div><div class="gps-tone-wrap">'+na+'</div></div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u663E\u793A\u6A21\u5F0F</span>'+Ge("\u9009\u62E9\u8F93\u5165\u6846\u8FB9\u6CBF\u5185\u7F6E\u3001Windows \u684C\u9762\u60AC\u6D6E\u5BA0\u6216\u53CC\u5F00")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(rt==="in_app"?"active":"")+'" data-gps-mode="in_app">\u4EC5\u5185\u7F6E</button><button type="button" class="gps-btn '+(rt==="desktop"?"active":"")+'" data-gps-mode="desktop">\u4EC5\u684C\u9762</button><button type="button" class="gps-btn '+(rt==="both"?"active":"")+'" data-gps-mode="both">\u53CC\u5F00</button></div></div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u8F93\u5165\u6846\u59FF\u6001</span>'+Ge("\u652F\u6301\u6309\u4F4F\u62D6\u62FD\u3001\u53F3\u952E\u5207\u6362\u8DB4\u7740\u4E0E\u53CC\u51FB\u6478\u5934")+'</div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(i()===""?"active":"")+'" data-gps-pose="stand">\u7AD9\u7ACB</button><button type="button" class="gps-btn '+(i()==="loaf"?"active":"")+'" data-gps-pose="loaf">\u6258\u816E\u8DB4\u7740</button></div><button type="button" class="gps-ghost-btn" data-gps-reset="1" title="\u5C06\u8F93\u5165\u6846\u8FB9\u6CBF\u5C0F\u5BA0\u6062\u590D\u5230\u9ED8\u8BA4\u4F4D\u7F6E">\u5F52\u4F4D</button></div></div><div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u5FEB\u6377\u6302\u4EF6\u4E0E\u8054\u52A8</span>'+Ge("\u63A7\u5236\u684C\u9762\u78C1\u5438\u8D34\u5408\u3001\u6572\u7801\u8282\u594F\u8DDF\u968F\u4E0E\u50CF\u7D20\u5C0F\u6302\u4EF6")+'</div><div class="gps-grid-3"><div class="gps-cap-toggle" title="\u684C\u9762\u5BA0\u81EA\u52A8\u8D34\u5408\u6D3B\u8DC3\u7A97\u53E3\u4E0A\u6CBF"><span>\u684C\u9762\u78C1\u5438</span>'+bt("data-gps-attach-toggle",je,"\u684C\u9762\u78C1\u5438")+'</div><div class="gps-cap-toggle" title="\u968F\u952E\u76D8\u8F93\u5165\u8282\u594F\u8F7B\u5FEB\u5F8B\u52A8"><span>\u6572\u7801\u540C\u6B65</span>'+bt("data-gps-typing-toggle",He,"\u6572\u7801\u540C\u6B65")+'</div><div class="gps-cap-toggle" title="\u5728\u8F93\u5165\u6846\u4E0A\u6CBF\u663E\u793A\u50CF\u7D20\u5C0F\u732B\u3001\u5C0F\u602A\u4E0E\u76C6\u683D"><span>\u50CF\u7D20\u6302\u4EF6</span>'+bt("data-gps-props-toggle",tt,"\u50CF\u7D20\u5C0F\u4F19\u4F34\u6302\u4EF6")+"</div></div></div>":c==="ai"?Gt='<div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u4F34\u968F\u5F0F\u771F AI</span>'+Ge("\u70B9\u51FB\u684C\u5BA0\u3001\u62A5\u9519\u8FDE\u51FB\u6216\u957F\u4EFB\u52A1\u6536\u5DE5\u65F6\u4E3B\u52A8\u81EA\u7136\u642D\u8BDD\uFF0C\u9644\u4E00\u952E\u63A5\u832C\u80F6\u56CA")+"</div>"+bt("data-gps-amb-toggle",Y,"\u4F34\u968F\u5F0F\u771F AI")+'</div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u5E38\u9A7B\u968F\u624B\u804A\u80F6\u56CA</span>'+Ge("\u5F00\u542F\u540E\u5728\u684C\u5BA0\u65C1\u5E38\u9A7B\u300C\u968F\u624B\u804A\u300D\u5165\u53E3\uFF1B\u5173\u95ED\u65F6\u60AC\u505C\u684C\u5BA0\u6216\u6309 Alt+G \u547C\u51FA")+"</div>"+bt("data-gps-quickchat-toggle",ee,"\u5E38\u9A7B\u968F\u624B\u804A\u80F6\u56CA")+'</div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u6C14\u6CE1\u6D3B\u8DC3\u5EA6</span>'+Ge("\u63A7\u5236\u65E5\u5E38\u96F6\u6D88\u8017\u672C\u5730\u5192\u6CE1\u95F2\u804A\u9891\u7387")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(P==="quiet"?"active":"")+'" data-gps-activity="quiet">\u5B89\u9759</button><button type="button" class="gps-btn '+(P==="normal"?"active":"")+'" data-gps-activity="normal">\u9002\u4E2D</button><button type="button" class="gps-btn '+(P==="lively"?"active":"")+'" data-gps-activity="lively">\u6D3B\u6CFC</button></div></div><div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u4EBA\u8BBE\u8BED\u6C14\u9884\u8BBE</span>'+Ge("\u5207\u6362\u5BF9\u8BDD\u4E0E\u4F34\u968F\u65C1\u767D\u7684\u53E3\u543B\u98CE\u683C")+'</div><div class="gps-tone-wrap">'+Be+'</div></div><div class="gps-row"><div class="gps-dual"><div class="gps-dual-cell"><div class="gps-label-row"><span class="gps-label">\u4E3B\u52A8\u51B7\u5374</span>'+Ge("\u4E3B\u52A8\u642D\u8BDD\u6700\u5C0F\u89E6\u53D1\u95F4\u9694")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(_==="quiet"?"active":"")+'" data-gps-ambcd="quiet">6m</button><button type="button" class="gps-btn '+(_==="normal"?"active":"")+'" data-gps-ambcd="normal">3m</button><button type="button" class="gps-btn '+(_==="lively"?"active":"")+'" data-gps-ambcd="lively">1.5m</button></div></div><div class="gps-dual-cell"><div class="gps-label-row"><span class="gps-label">\u6BCF\u65E5\u4E0A\u9650</span>'+Ge("\u6BCF\u65E5\u4E3B\u52A8 AI \u8C03\u7528\u4E0A\u9650\uFF0C0 \u4E3A\u4E0D\u9650\u6B21")+'</div><div class="gps-inline"><input type="number" class="gps-num" min="0" max="500" value="'+O+'" data-gps-ambcap-input="1" title="\u6BCF\u65E5\u4E3B\u52A8 AI \u8C03\u7528\u4E0A\u9650 (0=\u4E0D\u9650)" /><span class="gps-unit">\u6B21/\u5929</span></div></div></div></div><div class="gps-row"><details class="gps-fold" data-gps-prompt-fold="1"'+(v?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u81EA\u5B9A\u4E49\u4EBA\u8BBE\u8865\u5145</span>'+Ge("\u8FFD\u52A0\u79F0\u547C\u6216\u504F\u597D\uFF08\u6700\u591A 600 \u5B57\uFF0C\u81EA\u52A8\u53BB AI \u5BA2\u670D\u8154\uFF09")+'</span><span class="gps-fold-meta">'+Fe(La)+'</span></summary><div class="gps-fold-body"><textarea class="gps-textarea" data-gps-prompt="1" placeholder="\u4F8B\u5982\uFF1A\u53EB\u6211\u963F\u54F2\uFF0C\u6211\u662F\u5168\u6808\u5DE5\u7A0B\u5E08\uFF0C\u559C\u6B22\u7B80\u77ED\u5410\u69FD\u98CE\u683C...">'+Fe(T)+'</textarea><div class="gps-inline" style="justify-content:flex-end"><button type="button" class="gps-ghost-btn is-primary" data-gps-save-prompt="1">\u4FDD\u5B58\u4EBA\u8BBE</button></div></div></details></div>':c==="remind"?Gt='<div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u8DE8\u5BF9\u8BDD\u5F85\u786E\u8BA4\u63D0\u9192</span>'+Ge("\u540E\u53F0\u7A97\u53E3\u6216\u6807\u7B7E\u9875\u5361\u5728 Allow/Reject \u65F6\u5728\u684C\u5BA0\u9876\u90E8\u5806\u53E0\u5361\u7247\u63D0\u793A")+"</div>"+bt("data-gps-cross-toggle",R,"\u8DE8\u5BF9\u8BDD\u5F85\u786E\u8BA4\u63D0\u9192")+'</div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u63D0\u9192\u7B56\u7565</span>'+Ge("\u63A7\u5236\u5BA1\u6279\u4E4B\u5916\u662F\u5426\u540C\u65F6\u63D0\u9192\u65B9\u6848\u5F85\u62CD\u677F\u4E0E\u540E\u53F0\u8F6E\u6B21\u5B8C\u7ED3")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(q==="approval_only"?"active":"")+'" data-gps-bgplan="approval_only">\u4EC5\u5BA1\u6279</button><button type="button" class="gps-btn '+(q==="approval_and_plan"?"active":"")+'" data-gps-bgplan="approval_and_plan">\u5BA1\u6279+\u65B9\u6848</button><button type="button" class="gps-btn '+(q==="all"?"active":"")+'" data-gps-bgplan="all">\u5168\u5F00</button></div></div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u4E8C\u6B21\u8F7B\u50AC\u95F4\u9694</span>'+Ge("\u957F\u65F6\u95F4\u672A\u5BA1\u6279\u65F6\u518D\u6B21\u8F7B\u63D0\u793A\u7684\u95F4\u9694")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(k===0?"active":"")+'" data-gps-remind="0">\u4E0D\u91CD\u50AC</button><button type="button" class="gps-btn '+(k===60?"active":"")+'" data-gps-remind="60">60s</button><button type="button" class="gps-btn '+(k===120?"active":"")+'" data-gps-remind="120">120s</button><button type="button" class="gps-btn '+(k===300?"active":"")+'" data-gps-remind="300">300s</button></div></div><div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u58F0\u97F3\u4E0E\u9632\u6253\u6270</span>'+Ge("\u9759\u9ED8\u9632\u6253\u6270\u4E0E\u8F7B\u63D0\u793A\u97F3\u6548\u603B\u63A7")+'</div><div class="gps-grid-2x2"><div class="gps-cap-toggle" title="\u4E00\u952E\u6682\u505C\u968F\u673A\u5C0F\u52A8\u4F5C\u5192\u6CE1\u4E0E\u81EA\u4E3B\u6563\u6B65\u5DE1\u903B\uFF0C\u4EC5\u4FDD\u7559\u771F\u5B9E AI \u4E0E\u5BA1\u6279\u63D0\u9192"><span>\u4E13\u6CE8\u9759\u6001\u6A21\u5F0F</span>'+bt("data-gps-static-toggle",nt,"\u4E13\u6CE8\u9759\u6001\u6A21\u5F0F")+'</div><div class="gps-cap-toggle" title="\u5168\u5C4F\u6E38\u620F\u9ED1\u540D\u5355\u81EA\u52A8\u9690\u8EAB\u4F11\u7720\uFF1B\u9000\u51FA\u6E38\u620F/AFK \u56DE\u5F52\u81EA\u7136\u642D\u8BDD\uFF0C\u4E0D\u4F20 URL \u9690\u79C1"><span>\u5168\u5C4F\u6E38\u620F\u9759\u9ED8</span>'+bt("data-gps-scene-toggle",te,"\u5168\u5C4F\u6E38\u620F\u9759\u9ED8")+'</div><div class="gps-cap-toggle" title="\u6478\u5934\u547C\u565C\u3001\u5F39\u6027\u843D\u70B9\u3001\u56DE\u590D\u5B8C\u6210\u7B49\u96F6\u7D20\u6750\u8F7B\u63D0\u793A\u97F3"><span>Web Audio \u8F7B\u97F3\u6548</span>'+bt("data-gps-sound-toggle",z,"Web Audio \u8F7B\u97F3\u6548")+'</div><div class="gps-cap-toggle" title="\u540E\u53F0\u5BA1\u6279\u5361\u7247\u6D6E\u51FA\u6216\u4E8C\u6B21\u8F7B\u50AC\u65F6\u64AD\u653E\u8F7B\u63D0\u793A\u97F3"><span>\u5F85\u786E\u8BA4\u5361\u7247\u63D0\u9192\u97F3</span>'+bt("data-gps-alertsound-toggle",A,"\u5F85\u786E\u8BA4\u5361\u7247\u63D0\u9192\u97F3")+'</div></div></div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u4E45\u5750\u559D\u6C34\u756A\u8304\u949F</span>'+Ge("\u8FDE\u7EED\u4E13\u6CE8\u8FBE\u8BBE\u5B9A\u65F6\u957F\u540E\u7AEF\u51FA\u5976\u8336\u63D0\u9192\u4F11\u606F")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(ze===0?"active":"")+'" data-gps-pomo="0">\u5173\u95ED</button><button type="button" class="gps-btn '+(ze===30?"active":"")+'" data-gps-pomo="30">30m</button><button type="button" class="gps-btn '+(ze===45?"active":"")+'" data-gps-pomo="45">45m</button><button type="button" class="gps-btn '+(ze===60?"active":"")+'" data-gps-pomo="60">60m</button></div></div><div class="gps-row"><details class="gps-fold" data-gps-webhook-fold="1"'+(d?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u8FDC\u7A0B\u901A\u77E5 Webhook</span>'+Ge("\u652F\u6301 Bark / ntfy / \u98DE\u4E66 / \u9489\u9489 / Telegram / \u901A\u7528 JSON\uFF1B\u81EA\u52A8\u8D70\u7CFB\u7EDF\u4EE3\u7406")+'</span><span class="gps-fold-meta">'+Fe(xe)+'</span></summary><div class="gps-fold-body"><div class="gps-inline"><input class="gps-input" style="flex:1;min-width:160px" data-gps-webhook-url="1" placeholder="https://api.day.app/<KEY>/ \u6216\u673A\u5668\u4EBA Webhook URL" value="'+Fe(pe)+'" /><button type="button" class="gps-ghost-btn is-primary" data-gps-save-webhook="1">\u4FDD\u5B58</button><button type="button" class="gps-ghost-btn" data-gps-test-webhook="1"'+(b?" disabled":"")+">"+(b?"\u53D1\u9001\u4E2D\u2026":"\u6D4B\u8BD5\u63A8\u9001")+'</button></div><div class="gps-inline" style="flex-wrap:wrap;gap:4px">'+ve+'</div><div class="gps-subrow"><span class="gps-label">\u89E6\u53D1\u4E8B\u4EF6</span><div class="gps-toggle-pair"><span class="gps-toggle-item"><span>\u81EA\u52A8\u538B\u7F29</span>'+bt("data-gps-wh-compact-toggle",be,"\u81EA\u52A8\u538B\u7F29\u63A8\u9001")+'</span><span class="gps-toggle-item"><span>\u4F4E\u989D\u5EA6</span>'+bt("data-gps-wh-quota-toggle",ye,"\u4F4E\u989D\u5EA6\u9884\u8B66\u63A8\u9001")+'</span></div></div><div class="gps-empty-note" data-gps-webhook-status="1"'+(h?"":' style="display:none"')+">"+Fe(h)+"</div></div></details></div>":Gt='<div class="gps-row"><details class="gps-fold" data-gps-model-fold="1"'+(u?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u6A21\u578B\u4E0E API Key \u914D\u7F6E</span>'+Ge("\u652F\u6301 Gemini \u5B98\u65B9\u6D41\u5F0F\u63A5\u53E3\uFF08\u81EA\u52A8\u8D70\u7CFB\u7EDF\u4EE3\u7406\uFF09\u6216 OpenAI / \u672C\u5730 Ollama")+'</span><span class="gps-fold-meta">'+Fe(Je)+'</span></summary><div class="gps-fold-body"><div class="gps-inline" style="justify-content:space-between"><span class="gps-label-row"><span class="gps-label">\u63A5\u53E3\u534F\u8BAE</span>'+Ge("\u5B98\u65B9 Gemini \u81EA\u52A8\u8D70\u4EE3\u7406\uFF1BOpenAI \u53EF\u63A5\u672C\u5730 Ollama")+'</span><div class="gps-seg"><button type="button" class="gps-btn '+(re==="gemini"?"active":"")+'" data-gps-proto="gemini">Gemini</button><button type="button" class="gps-btn '+(re==="openai"?"active":"")+'" data-gps-proto="openai">OpenAI / Ollama</button></div></div><div class="gps-inline"><input class="gps-input" style="flex:1;min-width:130px" data-gps-baseurl="1" placeholder="'+(re==="openai"?"Base URL (\u5982 http://127.0.0.1:11434/v1)":"\u5B98\u65B9\u9ED8\u8BA4\u7559\u7A7A")+'" value="'+Fe(se.baseUrl||"")+'" /><input class="gps-input" style="width:140px" data-gps-model="1" placeholder="Model \u540D\u79F0" value="'+Fe(se.model||"gemini-flash-lite-latest")+'" /></div><div class="gps-inline"><input class="gps-input" type="password" style="flex:1;min-width:140px" data-gps-apikey="1" placeholder="'+(se.apiKeyConfigured?"\u5DF2\u914D\u7F6E Key (\u7559\u7A7A\u4FDD\u7559)":"API Key / \u7559\u7A7A\u7528\u73AF\u5883\u53D8\u91CF")+'" value="" /><button type="button" class="gps-ghost-btn is-primary" data-gps-save-provider="1">\u5E94\u7528</button><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-key="1">\u6E05 Key</button></div></div></details></div><div class="gps-row"><details class="gps-fold" data-gps-report-fold="1"'+(s?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u72B6\u6001\u64AD\u62A5\u4E0E\u989D\u5EA6\u9884\u8B66</span>'+Ge("\u7BA1\u7406\u5B50\u4EE3\u7406\u5938\u5938\u53CC\u7C27\u3001Token \u6D88\u8017\u6C47\u62A5\u3001\u81EA\u52A8\u538B\u7F29\u64AD\u62A5\u4E0E\u4F4E\u989D\u5EA6\u9608\u503C")+'</span><span class="gps-fold-meta">'+Fe(_a)+'</span></summary><div class="gps-fold-body"><div class="gps-subrow"><div class="gps-label-row"><span class="gps-label">\u5B50\u4EE3\u7406\u5938\u5938\u4E0E\u53CC\u7C27</span>'+Ge("\u5B50\u4EE3\u7406\u5B8C\u6210\u4EA4\u63A5\u65F6\u6478\u5934\u5938\u5956\u5E76\u5728\u5C0F\u5206\u8EAB\u5934\u9876\u6F14\u51FA\u77ED\u5BF9\u767D")+'</div><div class="gps-toggle-pair"><span class="gps-toggle-item"><span>\u5938\u5938</span>'+bt("data-gps-praise-toggle",Dt,"\u5B50\u4EE3\u7406\u5938\u5938")+'</span><span class="gps-toggle-item"><span>\u53CC\u7C27</span>'+bt("data-gps-subdlg-toggle",ie,"\u591A\u5206\u8EAB\u53CC\u7C27")+'</span></div></div><div class="gps-subrow"><div class="gps-label-row"><span class="gps-label">\u8FD0\u884C\u6C47\u62A5 Token</span>'+Ge("\u6BCF\u8F6E\u6267\u884C\u7ED3\u675F\u65F6\u5C55\u793A\u65B0\u8F93\u5165/\u8F93\u51FA/\u7F13\u5B58\u547D\u4E2D\u6D88\u8017\u7EDF\u8BA1")+"</div>"+bt("data-gps-tok-toggle",Le,"\u6C47\u62A5 Token")+'</div><div class="gps-subrow"><div class="gps-label-row"><span class="gps-label">\u81EA\u52A8\u538B\u7F29\u684C\u5BA0\u64AD\u62A5</span>'+Ge("\u68C0\u6D4B\u5230\u4E0A\u4E0B\u6587\u81EA\u52A8\u538B\u7F29\u65F6\u5C55\u793A\u8F7B\u91CF\u63D0\u793A\u4E0E\u7626\u8EAB\u52A8\u4F5C")+"</div>"+bt("data-gps-compact-toggle",Me,"\u81EA\u52A8\u538B\u7F29\u684C\u5BA0\u64AD\u62A5")+'</div><div class="gps-subrow"><div class="gps-label-row"><span class="gps-label">\u4F4E\u989D\u5EA6\u9884\u8B66</span>'+Ge("\u6A21\u578B 5h \u6216\u5468\u989D\u5EA6\u4F4E\u4E8E\u8BBE\u5B9A\u6BD4\u4F8B\u65F6\u53D1\u51FA\u63D0\u9192")+'</div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(ge&&ue===5?"active":"")+'" data-gps-qth="5">5%</button><button type="button" class="gps-btn '+(ge&&ue===10?"active":"")+'" data-gps-qth="10">10%</button><button type="button" class="gps-btn '+(ge&&ue===20?"active":"")+'" data-gps-qth="20">20%</button><button type="button" class="gps-btn '+(ge&&ue===30?"active":"")+'" data-gps-qth="30">30%</button></div><input type="number" class="gps-num" min="1" max="50" value="'+ue+'" title="\u81EA\u5B9A\u4E49\u9608\u503C (1-50%)" data-gps-qinput="1" />'+bt("data-gps-quota-toggle",ge,"\u4F4E\u989D\u5EA6\u9884\u8B66")+'</div></div></div></details></div><div class="gps-row"><details class="gps-fold" data-gps-data-fold="1"'+(y?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u8BB0\u5FC6\u4E0E\u4F1A\u8BDD\u6570\u636E</span>'+Ge("\u5168\u90E8\u6570\u636E\u4EC5\u5B58\u4E8E\u672C\u673A\uFF1B\u70B9\u51FB\u6807\u7B7E\u53EF\u5355\u6761\u9057\u5FD8\uFF0C\u6E05\u7A7A\u6309\u94AE\u9700\u4E8C\u6B21\u786E\u8BA4")+'</span><span class="gps-fold-meta">'+V.length+'/30 \u6761\u8BB0\u5FC6</span></summary><div class="gps-fold-body"><div class="gps-inline" style="justify-content:space-between"><span class="gps-empty-note">\u70B9\u51FB\u6807\u7B7E\u53EF\u5355\u6761\u9057\u5FD8\uFF0C\u6E05\u7A7A\u9700\u4E8C\u6B21\u70B9\u51FB</span><div class="gps-inline"><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-mem="1">\u6E05\u7A7A\u8BB0\u5FC6</button><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-conv="1">\u6E05\u7A7A\u4F1A\u8BDD</button></div></div><div class="gps-facts">'+Ie+"</div></div></details></div>";let Wt=g?"\u5C55\u5F00 Gemini \u5A18\u684C\u5BA0\u8BBE\u7F6E":"\u6536\u8D77 Gemini \u5A18\u684C\u5BA0\u8BBE\u7F6E";M.innerHTML='<div class="gps-shell'+(g?" is-collapsed":"")+'"><div class="gps-topbar" data-gps-topbar="1" aria-expanded="'+(g?"false":"true")+'"><div class="gps-top-left"><span class="gps-dot"></span><span class="gps-brand-title">Gemini \u5A18\u684C\u5BA0</span><span class="gps-status-pill is-accent">'+Fe(Ye)+'</span><span class="gps-skin-tag">'+Fe(ca)+'</span><span class="gps-saved '+(w?"show":"")+'" data-gps-saved="1">\u5DF2\u4FDD\u5B58</span></div><div class="gps-top-right"><span class="gps-meta">'+Fe(aa)+'</span><button type="button" class="gps-chevron-btn" data-gps-collapse-toggle="1" title="'+Wt+'" aria-label="'+Wt+'" aria-expanded="'+(g?"false":"true")+'"><svg class="gps-chevron" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span class="gps-top-sep" aria-hidden="true"></span><button type="button" class="gps-close" data-gps-close="1" title="\u5173\u95ED\u8BBE\u7F6E" aria-label="\u5173\u95ED\u8BBE\u7F6E">\xD7</button></div></div><div class="gps-drawer"><div class="gps-drawer-inner"><div class="gps-tabs" role="tablist"><button type="button" role="tab" class="gps-tab '+(c==="appearance"?"active":"")+'" aria-selected="'+(c==="appearance"?"true":"false")+'" data-gps-tab="appearance"><span>\u5916\u89C2</span></button><button type="button" role="tab" class="gps-tab '+(c==="ai"?"active":"")+'" aria-selected="'+(c==="ai"?"true":"false")+'" data-gps-tab="ai"><span>\u4EBA\u8BBE</span><span class="gps-tab-badge">'+Fe(da)+'</span></button><button type="button" role="tab" class="gps-tab '+(c==="remind"?"active":"")+'" aria-selected="'+(c==="remind"?"true":"false")+'" data-gps-tab="remind"><span>\u63D0\u9192</span>'+($e>0?'<span class="gps-tab-badge">'+$e+"</span>":"")+'</button><button type="button" role="tab" class="gps-tab '+(c==="advanced"?"active":"")+'" aria-selected="'+(c==="advanced"?"true":"false")+'" data-gps-tab="advanced"><span>\u9AD8\u7EA7</span><span class="gps-tab-badge">'+V.length+'/30</span></button></div><div class="gps-body" data-gps-tabpanel="'+Fe(c)+'">'+Gt+"</div></div></div></div>";let va=N=>{g=!!N,ql(g);let fe=document.getElementById(Jt),ke=fe?.querySelector?.(".gps-shell"),Ze=fe?.querySelector?.("[data-gps-collapse-toggle]"),pt=fe?.querySelector?.("[data-gps-topbar]");if(ke&&ke.classList){ke.classList.toggle("is-collapsed",g);let ct=g?"\u5C55\u5F00 Gemini \u5A18\u684C\u5BA0\u8BBE\u7F6E":"\u6536\u8D77 Gemini \u5A18\u684C\u5BA0\u8BBE\u7F6E";Ze&&(Ze.setAttribute("aria-expanded",g?"false":"true"),Ze.setAttribute("title",ct),Ze.setAttribute("aria-label",ct)),pt&&pt.setAttribute("aria-expanded",g?"false":"true");try{let Ct=JSON.parse(m||"{}");Ct.col=g,m=JSON.stringify(Ct)}catch{}return}Q()},Ce=(N,fe,ke=!1)=>{W?.settings&&Object.assign(W.settings,fe),t({type:"settings",patch:fe}),G(M,N),Q(),ke&&p(!0)};M.querySelector("[data-gps-topbar]")?.addEventListener("click",N=>{N.target?.closest?.("[data-gps-close], [data-gps-collapse-toggle]")||(N.stopPropagation(),va(!g))}),M.querySelector("[data-gps-collapse-toggle]")?.addEventListener("click",N=>{N.stopPropagation(),va(!g)}),M.querySelector("[data-gps-close]")?.addEventListener("click",N=>{N.stopPropagation(),D(M,$)}),M.querySelectorAll("[data-gps-tab]").forEach(N=>{N.addEventListener("click",fe=>{fe.stopPropagation();let ke=N.getAttribute("data-gps-tab")||"appearance";ke!==c&&(c=ke,Q())})}),M.querySelectorAll("[data-gps-skin]").forEach(N=>{N.addEventListener("click",fe=>{fe.stopPropagation();let ke=N.getAttribute("data-gps-skin")||"default";B(M,$,ke),Ce("appearance",{skin:ke},!0)})}),M.querySelectorAll("[data-gps-head-acc]").forEach(N=>{N.addEventListener("click",fe=>{fe.stopPropagation();let ke=N.getAttribute("data-gps-head-acc")||"auto";Ce("appearance",{headAccessory:ke},!0)})}),M.querySelectorAll("[data-gps-mode]").forEach(N=>{N.addEventListener("click",fe=>{fe.stopPropagation();let ke=N.getAttribute("data-gps-mode");Ce("appearance",{displayMode:ke},!0)})}),M.querySelectorAll("[data-gps-pose]").forEach(N=>{N.addEventListener("click",fe=>{fe.stopPropagation();let ke=N.getAttribute("data-gps-pose");o(ke==="loaf"?"loaf":""),G(M,"appearance"),Q(),p(!0)})}),M.querySelector("[data-gps-reset]")?.addEventListener("click",N=>{N.stopPropagation(),l(),G(M,"appearance"),Q(),p(!0)}),M.querySelector("[data-gps-props-toggle]")?.addEventListener("click",N=>{N.stopPropagation(),Ce("appearance",{pixelProps:!tt},!0)}),M.querySelector("[data-gps-attach-toggle]")?.addEventListener("click",N=>{N.stopPropagation(),Ce("appearance",{desktopAttach:!je})}),M.querySelector("[data-gps-typing-toggle]")?.addEventListener("click",N=>{N.stopPropagation(),Ce("appearance",{typingSync:!He},!0)}),M.querySelector("[data-gps-amb-toggle]")?.addEventListener("click",N=>{N.stopPropagation(),Ce("ai",{ambientAiEnabled:!Y})}),M.querySelector("[data-gps-quickchat-toggle]")?.addEventListener("click",N=>{N.stopPropagation(),Ce("ai",{quickChatPill:!ee})}),M.querySelectorAll("[data-gps-activity]").forEach(N=>{N.addEventListener("click",fe=>{fe.stopPropagation(),Ce("ai",{bubbleActivity:N.getAttribute("data-gps-activity")||"normal"})})}),M.querySelectorAll("[data-gps-tone-btn]").forEach(N=>{N.addEventListener("click",fe=>{fe.stopPropagation();let ke=N.getAttribute("data-gps-tone-btn")||"catgirl";Ce("ai",{tonePreset:ke}),typeof f=="function"&&f(ke)})}),M.querySelectorAll("[data-gps-ambcd]").forEach(N=>{N.addEventListener("click",fe=>{fe.stopPropagation(),Ce("ai",{ambientCooldown:N.getAttribute("data-gps-ambcd")||"normal"})})});let Ca=M.querySelector("[data-gps-ambcap-input]");Ca&&Ca.addEventListener("change",N=>{N.stopPropagation();let fe=Math.max(0,Math.min(500,Math.round(Number(Ca.value)||0)));Ce("ai",{ambientDailyCap:fe})});let Pa=M.querySelector("[data-gps-prompt-fold]");Pa&&Pa.addEventListener("toggle",()=>{v=Pa.open}),M.querySelector("[data-gps-save-prompt]")?.addEventListener("click",N=>{N.stopPropagation();let fe=M.querySelector("[data-gps-prompt]")?.value||"";Ce("ai",{customPrompt:fe.trim()})}),M.querySelector("[data-gps-cross-toggle]")?.addEventListener("click",N=>{N.stopPropagation(),Ce("remind",{crossSessionAlert:!R})}),M.querySelectorAll("[data-gps-bgplan]").forEach(N=>{N.addEventListener("click",fe=>{fe.stopPropagation(),Ce("remind",{bgPlanAlert:N.getAttribute("data-gps-bgplan")||"approval_and_plan"})})}),M.querySelectorAll("[data-gps-remind]").forEach(N=>{N.addEventListener("click",fe=>{fe.stopPropagation(),Ce("remind",{approvalRemindSec:Number(N.getAttribute("data-gps-remind")||120)})})}),M.querySelector("[data-gps-static-toggle]")?.addEventListener("click",N=>{N.stopPropagation(),Ce("remind",{staticFocusMode:!nt},!0)}),M.querySelector("[data-gps-scene-toggle]")?.addEventListener("click",N=>{N.stopPropagation(),Ce("remind",{sceneAwareness:!te})}),M.querySelector("[data-gps-sound-toggle]")?.addEventListener("click",N=>{N.stopPropagation(),Ce("remind",{soundEnabled:!z})}),M.querySelector("[data-gps-alertsound-toggle]")?.addEventListener("click",N=>{N.stopPropagation(),Ce("remind",{alertSound:!A})}),M.querySelectorAll("[data-gps-pomo]").forEach(N=>{N.addEventListener("click",fe=>{fe.stopPropagation(),Ce("remind",{pomodoroMin:Number(N.getAttribute("data-gps-pomo")||45)})})});let xa=M.querySelector("[data-gps-webhook-fold]");xa&&xa.addEventListener("toggle",()=>{d=xa.open}),M.querySelectorAll("[data-gps-wh-tpl]").forEach(N=>{N.addEventListener("click",fe=>{fe.stopPropagation(),d=!0;let ke=N.getAttribute("data-gps-wh-tpl")||"",Ze=M.querySelector("[data-gps-webhook-url]");Ze&&(Ze.value=ke,Ze.focus())})}),M.querySelector("[data-gps-save-webhook]")?.addEventListener("click",N=>{N.stopPropagation(),d=!0;let fe=(M.querySelector("[data-gps-webhook-url]")?.value||"").trim();if(fe&&!/^https?:\/\//i.test(fe)){h="URL \u9700\u4EE5 http:// \u6216 https:// \u5F00\u5934";let ke=M.querySelector("[data-gps-webhook-status]");ke&&(ke.style.display="",ke.textContent=h);return}h=fe?"\u5DF2\u4FDD\u5B58 Webhook \u5730\u5740":"\u5DF2\u6E05\u9664 Webhook \u5730\u5740",Ce("remind",{awayWebhookUrl:fe})}),M.querySelector("[data-gps-test-webhook]")?.addEventListener("click",N=>{N.stopPropagation(),d=!0;let fe=(M.querySelector("[data-gps-webhook-url]")?.value||"").trim();if(!fe||!/^https?:\/\//i.test(fe)){h="\u8BF7\u5148\u586B\u5199\u6709\u6548\u7684 http(s):// Webhook URL";let pt=M.querySelector("[data-gps-webhook-status]");pt&&(pt.style.display="",pt.textContent=h);return}b=!0,h="\u6B63\u5728\u53D1\u9001\u6D4B\u8BD5\u63A8\u9001...",t({type:"webhookTest",url:fe});let ke=M.querySelector("[data-gps-webhook-status]");ke&&(ke.style.display="",ke.textContent=h);let Ze=M.querySelector("[data-gps-test-webhook]");Ze&&(Ze.disabled=!0,Ze.textContent="\u53D1\u9001\u4E2D\u2026")}),M.querySelector("[data-gps-wh-compact-toggle]")?.addEventListener("click",N=>{N.stopPropagation(),d=!0,Ce("remind",{webhookOnAutoCompact:!be})}),M.querySelector("[data-gps-wh-quota-toggle]")?.addEventListener("click",N=>{N.stopPropagation(),d=!0,Ce("remind",{webhookOnQuotaAlert:!ye})});let ra=M.querySelector("[data-gps-model-fold]");ra&&ra.addEventListener("toggle",()=>{u=ra.open}),M.querySelectorAll("[data-gps-proto]").forEach(N=>{N.addEventListener("click",fe=>{fe.stopPropagation(),u=!0;let ke=N.getAttribute("data-gps-proto")==="openai"?"openai":"gemini";W?.settings?.chatProvider&&(W.settings.chatProvider.protocol=ke),t({type:"settings",patch:{chatProvider:{protocol:ke}}}),G(M,"advanced"),Q()})}),M.querySelector("[data-gps-save-provider]")?.addEventListener("click",N=>{N.stopPropagation(),u=!0;let fe=M.querySelector("[data-gps-baseurl]")?.value||"",ke=M.querySelector("[data-gps-model]")?.value||"",Ze=M.querySelector("[data-gps-apikey]")?.value||"",pt={protocol:re,baseUrl:fe,model:ke};Ze.trim()&&(pt.apiKey=Ze.trim()),t({type:"settings",patch:{chatProvider:pt}});let ct=M.querySelector("[data-gps-apikey]");ct&&(ct.value=""),G(M,"advanced")}),oe(M.querySelector("[data-gps-clear-key]"),"\u6E05 Key",()=>{u=!0,t({type:"settings",patch:{chatProvider:{clearApiKey:!0}}}),G(M,"advanced")});let qt=M.querySelector("[data-gps-report-fold]");qt&&qt.addEventListener("toggle",()=>{s=qt.open}),M.querySelector("[data-gps-praise-toggle]")?.addEventListener("click",N=>{N.stopPropagation(),Ce("advanced",{praiseMode:!Dt})}),M.querySelector("[data-gps-subdlg-toggle]")?.addEventListener("click",N=>{N.stopPropagation(),Ce("advanced",{subagentDialogue:!ie})}),M.querySelector("[data-gps-tok-toggle]")?.addEventListener("click",N=>{N.stopPropagation(),Ce("advanced",{tokenReport:!Le},!0)}),M.querySelector("[data-gps-compact-toggle]")?.addEventListener("click",N=>{N.stopPropagation(),Ce("advanced",{compactNotify:!Me})});let wa=N=>{let fe=Math.max(1,Math.min(50,Math.round(Number(N)||5)));Ce("advanced",{quotaAlert:!0,quotaThreshold:fe}),r()};M.querySelectorAll("[data-gps-qth]").forEach(N=>{N.addEventListener("click",fe=>{fe.stopPropagation(),wa(N.getAttribute("data-gps-qth"))})});let Vt=M.querySelector("[data-gps-qinput]");Vt&&Vt.addEventListener("change",N=>{N.stopPropagation(),wa(Vt.value)}),M.querySelector("[data-gps-quota-toggle]")?.addEventListener("click",N=>{N.stopPropagation(),Ce("advanced",{quotaAlert:!ge})});let ia=M.querySelector("[data-gps-data-fold]");return ia&&ia.addEventListener("toggle",()=>{y=ia.open}),M.querySelectorAll("[data-gps-del-fact]").forEach(N=>{N.addEventListener("click",fe=>{fe.stopPropagation();let ke=N.getAttribute("data-gps-del-fact");ke&&(t({type:"deleteFact",id:ke}),G(M,"advanced"))})}),oe(M.querySelector("[data-gps-clear-mem]"),"\u6E05\u7A7A\u8BB0\u5FC6",()=>{y=!0,t({type:"clearMemory"}),G(M,"advanced")}),oe(M.querySelector("[data-gps-clear-conv]"),"\u6E05\u7A7A\u4F1A\u8BDD",()=>{y=!0,t({type:"clearConversations"}),G(M,"advanced")}),!0}function L(I){if(!I||I.type!=="webhookTestResult")return!1;b=!1;let $=I.provider?String(I.provider):"webhook";h=I.ok?`\u6D4B\u8BD5\u6210\u529F (${$}${I.status?` \xB7 HTTP ${I.status}`:""})`:`\u6D4B\u8BD5\u5931\u8D25 (${$}): ${I.error||"\u672A\u77E5\u9519\u8BEF"}`;let H=document.getElementById(Jt);if(H){let M=H.querySelector("[data-gps-webhook-status]");M&&(M.style.display="",M.textContent=h);let W=H.querySelector("[data-gps-test-webhook]");W&&(W.disabled=!1,W.textContent="\u6D4B\u8BD5\u63A8\u9001")}return!0}return{ensureSettingsMounted:Q,handleEvent:L}}var Ro="gp_chat_pinned_v1",jl='<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 13V3.5M8 3.5L3.8 7.7M8 3.5L12.2 7.7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',Hl='<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 2.5h4l-.6 4 2.1 2.2v1H4.5v-1l2.1-2.2L6 2.5Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/><path d="M8 9.7v4" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/></svg>',Yl='<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 3.2v9.6M3.2 8h9.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',Ul='<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',Xl='<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 4.5C3 3.67 3.67 3 4.5 3h7c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5H7.2L4.2 13.4c-.3.24-.75.02-.75-.36V11H4.5C3.67 11 3 10.33 3 9.5v-5Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/><circle cx="6.2" cy="7" r="0.7" fill="currentColor"/><circle cx="8" cy="7" r="0.7" fill="currentColor"/><circle cx="9.8" cy="7" r="0.7" fill="currentColor"/></svg>',Po=[{cmd:"/pat",label:"\u6478\u6478\u5934",desc:"\u987A\u6BDB\u5145\u80FD"},{cmd:"/loaf",label:"\u8DB4\u4E0B",desc:"\u6258\u816E\u6B47\u4F1A\u513F"},{cmd:"/sleep",label:"\u6253\u76F9",desc:"\u7F29\u56E2\u5C0F\u7761"},{cmd:"/wake",label:"\u9192\u9192",desc:"\u77AC\u95F4\u6E05\u9192"},{cmd:"/drink",label:"\u559D\u6C34",desc:"\u8865\u6C34\u7EED\u547D"},{cmd:"/stretch",label:"\u4F38\u61D2\u8170",desc:"\u6D3B\u52A8\u80A9\u9888"},{cmd:"/float",label:"\u6F02\u6D6E",desc:"\u53CD\u91CD\u529B\u5DE1\u903B"},{cmd:"/vision",label:"\u770B\u5C4F",desc:"\u7785\u7785\u5F53\u524D\u5C4F\u5E55"}],Oo=[{label:"\u6478\u5934",text:"/pat",kind:"cmd"},{label:"\u8DB4\u4E0B",text:"/loaf",kind:"cmd"},{label:"\u6253\u76F9",text:"/sleep",kind:"cmd"},{label:"\u770B\u5C4F",text:"/vision",kind:"cmd"}];function Qt(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Gl(e){let t=String(e||"").trim();if(!t.startsWith("/")||/\s/.test(t))return[];let a=t.toLowerCase();if(a==="/")return Po.slice();let n=a.slice(1);return Po.filter(r=>r.cmd.toLowerCase().startsWith(a)||r.label.toLowerCase().includes(n)||r.desc.toLowerCase().includes(n))}function Wl(e){let t=String(e?.main?.status||""),a=!!e?.sentinel?.loopGuard?.active,n=Number(e?.meter?.pct||0),r=String(e?.sentinel?.contextSense?.band||""),i=null;return t==="error"||a?i={label:"\u7785\u7785\u62A5\u9519",text:"\u5E2E\u6211\u7785\u7785\u521A\u624D\u7684\u62A5\u9519\u539F\u56E0",kind:"ctx"}:n>=75||r==="HEAVY"||r==="FATIGUED"?i={label:"\u4E0A\u4E0B\u6587\u504F\u91CD",text:"\u5F53\u524D\u4E0A\u4E0B\u6587\u5FEB\u6EE1\u4E86\uFF0C\u5E2E\u6211\u603B\u7ED3\u4E0B\u91CD\u70B9\u5427",kind:"ctx"}:t==="celebrating"||t==="praising"?i={label:"\u5938\u5938\u6211",text:"\u521A\u641E\u5B9A\u4E00\u6CE2\u6D3B\uFF0C\u5FEB\u5938\u5938\u6211",kind:"ctx"}:t==="waiting_approval"&&(i={label:"\u770B\u4E0B\u5F85\u5BA1\u6279",text:"\u73B0\u5728\u5361\u5728\u5F85\u786E\u8BA4\u4E86\uFF0C\u5E2E\u6211\u770B\u770B\u8981\u6CE8\u610F\u5565",kind:"ctx"}),i?[i,...Oo.slice(0,3)]:Oo.slice()}function Fo(e){return e?.chatOnline===!1?"\u804A\u804A\u5929\u6216\u8F93\u5165 / \u89E6\u53D1\u52A8\u4F5C":"Alt+G \u968F\u65F6\u804A \xB7 \u8F93\u5165 / \u9009\u52A8\u4F5C"}function Vl(){try{return globalThis.localStorage?.getItem?.(Ro)==="1"}catch{return!1}}function Zl(e){try{globalThis.localStorage?.setItem?.(Ro,e?"1":"0")}catch{}}function zo({getState:e,sendCmd:t,isAlive:a=()=>!0,ignoreOutsideEls:n=[],onOpenChange:r,onBeforeSend:i,onMoodState:o,onSound:l,onRender:f,applyAccent:p=Hn}={}){let m=!1,c=Vl(),g=!1,v=!1,d="",h="",b="",u=[],s=[],y=0,w="",x=document.createElement("div");x.className="gp-chat-pop",x.style.display="none",x.innerHTML='<div class="gp-chat-head"><span class="gp-chat-title"><span class="gp-chat-dot"></span><span class="gp-chat-name">Gemini \u5A18</span><span class="gp-chat-aff"></span></span><div class="gp-chat-actions"><button type="button" class="gp-chat-icon-btn gp-chat-pin" title="\u9489\u4F4F\u5BF9\u8BDD\u7A97" aria-label="\u9489\u4F4F\u5BF9\u8BDD\u7A97" aria-pressed="false">'+Hl+'</button><button type="button" class="gp-chat-icon-btn gp-chat-clear" title="\u5F00\u542F\u65B0\u5BF9\u8BDD" aria-label="\u5F00\u542F\u65B0\u5BF9\u8BDD" style="display:none">'+Yl+'</button><button type="button" class="gp-chat-icon-btn gp-chat-close" title="\u6536\u8D77 (Esc)" aria-label="\u6536\u8D77">'+Ul+'</button></div></div><div class="gp-chat-thread" style="display:none"></div><div class="gp-chat-chips"></div><div class="gp-chat-input-wrap"><div class="gp-slash-menu" style="display:none"></div><form class="gp-chat-form"><input class="gp-chat-input" type="text" placeholder="'+Qt(Fo(e?.()))+'" /><button class="gp-chat-send" type="submit" title="\u53D1\u9001" aria-label="\u53D1\u9001">'+jl+"</button></form></div>";let S=document.createElement("button");S.type="button",S.className="gp-chat-fab",S.title="\u968F\u624B\u804A (Alt+G)",S.setAttribute("aria-label","\u968F\u624B\u804A (Alt+G)"),S.innerHTML=Xl+'<span class="gp-chat-fab-label">\u968F\u624B\u804A</span>';let B=x.querySelector(".gp-chat-name"),G=x.querySelector(".gp-chat-aff"),oe=x.querySelector(".gp-chat-pin"),D=x.querySelector(".gp-chat-clear"),Q=x.querySelector(".gp-chat-close"),L=x.querySelector(".gp-chat-thread"),I=x.querySelector(".gp-chat-chips"),$=x.querySelector(".gp-slash-menu"),H=x.querySelector(".gp-chat-form"),M=x.querySelector(".gp-chat-input"),W=x.querySelector(".gp-chat-send");function U(){oe&&(oe.classList?.toggle?.("is-pinned",c),oe.setAttribute("aria-pressed",c?"true":"false"),oe.title=c?"\u53D6\u6D88\u9489\u4F4F":"\u9489\u4F4F\u5BF9\u8BDD\u7A97")}U();function F(A){let k=A||e?.()?.settings?.skin||"default";return p(x,k,!1)}function K(){if(!W)return;let A=!!String(M?.value||"").trim()&&!g;W.disabled=g,W.classList?.toggle?.("is-ready",A)}function X(A=e?.()){let k=A?.affinity?.label||"",Y=(A?.tonePresets||[]).find(ee=>ee.id===(A?.settings?.tonePreset||"catgirl"));B&&(B.textContent=Y?.label||"Gemini \u5A18"),G&&(G.textContent=k),M&&(M.placeholder=Fo(A))}function E(){if(!L)return;let A=u.length>0;if(L.style.display=A?"":"none",D&&(D.style.display=A?"":"none"),I&&(I.style.display=A?"none":""),!A){L.innerHTML="";return}L.innerHTML=u.map(k=>k.role==="user"?'<div class="gp-chat-msg is-user">'+Qt(k.text)+"</div>":k.role==="seed"?'<div class="gp-chat-msg is-seed">'+Qt(k.text)+"</div>":'<div class="gp-chat-msg is-model"'+(k.streaming?' data-gp-stream="1"':"")+">"+Qt(k.text)+"</div>").join(""),L.scrollTop=L.scrollHeight||0}function Z(A=e?.(),k=!1){if(!I)return;let Y=Wl(A),ee=Y.map(O=>O.kind+":"+O.label+":"+O.text).join("|");if(!k&&ee===w&&I.innerHTML)return;w=ee,I.innerHTML=Y.map(O=>'<button type="button" class="gp-chat-chip'+(O.kind==="ctx"?" is-ctx":"")+'" data-gp-chip-text="'+Qt(O.text)+'" title="'+Qt(O.text)+'">'+Qt(O.label)+"</button>").join("");let _=I.querySelectorAll(".gp-chat-chip")||[];for(let O of _)O.addEventListener("mousedown",te=>{te?.stopPropagation?.()}),O.addEventListener("click",te=>{te?.stopPropagation?.();let ie=O.getAttribute("data-gp-chip-text")||"";ie&&P(ie)})}function J(){s=[],y=0,$&&($.style.display="none",$.innerHTML="")}function V(){if(!$)return;if(!s.length){$.style.display="none",$.innerHTML="";return}$.style.display="",$.innerHTML=s.map((k,Y)=>'<button type="button" class="gp-slash-item'+(Y===y?" is-active":"")+'" data-gp-slash-cmd="'+Qt(k.cmd)+'"><span class="gp-slash-cmd">'+Qt(k.cmd)+'</span><span class="gp-slash-desc">'+Qt(k.label+" \xB7 "+k.desc)+"</span></button>").join("");let A=$.querySelectorAll(".gp-slash-item")||[];for(let k of A)k.addEventListener("mousedown",Y=>{Y?.preventDefault?.(),Y?.stopPropagation?.()}),k.addEventListener("click",Y=>{Y?.stopPropagation?.();let ee=k.getAttribute("data-gp-slash-cmd")||"";ee&&P(ee)})}function ne(A=e?.()){let k=A?.settings||{},Y=k.displayMode==="desktop";S.classList?.toggle?.("is-always",!!k.quickChatPill),S.style.display=!m&&!Y?"":"none"}function se(A=e?.()){X(A),Z(A,!1),ne(A),F(A?.settings?.skin||"default")}function ce({seedLine:A=""}={}){m=!0,x.style.display="";let k=e?.();se(k);let Y=Tn(String(A||"").trim());if(Y){let ee=u[u.length-1];(!ee||ee.text!==Y)&&(u.push({role:"seed",text:Y}),u.length>10&&(u=u.slice(-10)))}E(),K(),v||(v=!0,t?.({type:"chatHistory",sessionId:d||void 0})),r?.(!0),setTimeout(()=>{try{M?.focus?.()}catch{}},20)}function j(){m&&(m=!1,x.style.display="none",J(),ne(e?.()),r?.(!1))}function T(A){m?j():ce(A)}function P(A){let k=String(A||"").trim();return!k||g?!1:(i?.(),g=!0,b="",u.push({role:"user",text:k}),u.push({role:"model",text:"\u2026",streaming:!0}),u.length>10&&(u=u.slice(-10)),M&&(M.value=""),J(),E(),K(),f?.(!0),t?.({type:"chatSend",sessionId:d||void 0,message:k}),!0)}function z(A){if(!A||typeof A!="object")return!1;if(A.type==="chatHistory"){if(A.sessionId&&(d=A.sessionId),A.reset)return u=[],g=!1,b="",E(),Z(e?.(),!0),K(),!0;if(!g){let k=Array.isArray(A.messages)?A.messages.slice(-6).map(_=>({role:_.role==="user"?"user":"model",text:String(_.text||""),mood:_.mood||""})):[],Y=u.filter(_=>_.role==="seed"),ee=k.slice();for(let _ of Y)ee.some(O=>O.text===_.text)||ee.push(_);u=ee.slice(-8),E(),K()}return!0}if(A.type==="start")return!d&&A.sessionId&&(d=A.sessionId),A.requestId&&(h=A.requestId),!0;if(A.type!=="mood"&&A.type!=="delta"&&A.type!=="done"&&A.type!=="error")return!1;if(A.sessionId&&d&&A.sessionId!==d||A.requestId&&h&&A.requestId!==h)return!0;if(A.type==="mood"&&A.mood)return o?.(A.mood,b||"\u2026",6500),l?.(A.mood==="redhot"||A.mood==="puffed"?"ANGRY":"CHIME"),!0;if(A.type==="delta"&&A.text){b+=A.text;let k=u[u.length-1];k&&k.role==="model"&&(k.text=b);let Y=L?.querySelector?.('[data-gp-stream="1"]');return Y?(Y.textContent=b,L&&(L.scrollTop=L.scrollHeight||0)):E(),!0}if(A.type==="done"){g=!1;let k=String(A.text||b||"").trim(),Y=u[u.length-1];return Y&&Y.role==="model"?(Y.text=k||Y.text,Y.streaming=!1):k&&u.push({role:"model",text:k}),E(),K(),A.mood&&k?o?.(A.mood,k,5600):f?.(!0),l?.("SPARKLE"),!0}if(A.type==="error"){g=!1;let k="\u521A\u521A\u8D70\u795E\u4E86\u4E00\u4E0B\uFF0C\u518D\u8BF4\u4E00\u904D\u597D\u4E0D\u597D\u55B5~",Y=u[u.length-1];return Y&&Y.role==="model"?(Y.text=k,Y.streaming=!1):u.push({role:"model",text:k}),E(),K(),o?.("","",0),!0}return!1}for(let A of["mousedown","click","dblclick","contextmenu"])x.addEventListener(A,k=>{k?.stopPropagation?.()});S.addEventListener("mousedown",A=>{A?.stopPropagation?.()}),S.addEventListener("click",A=>{A?.stopPropagation?.(),T()}),oe?.addEventListener("click",A=>{A?.stopPropagation?.(),c=!c,Zl(c),U()}),D?.addEventListener("click",A=>{A?.stopPropagation?.(),t?.({type:"chatReset",sessionId:d||void 0})}),Q?.addEventListener("click",A=>{A?.stopPropagation?.(),j()}),M?.addEventListener("input",()=>{K(),s=Gl(M.value),y=0,V()}),x.addEventListener("keydown",A=>{if(A){if(s.length&&!A.isComposing){if(A.key==="ArrowDown"){A.preventDefault?.(),A.stopPropagation?.(),y=(y+1)%s.length,V();return}if(A.key==="ArrowUp"){A.preventDefault?.(),A.stopPropagation?.(),y=(y-1+s.length)%s.length,V();return}if(A.key==="Tab"||A.key==="Enter"){A.preventDefault?.(),A.stopPropagation?.();let k=s[y];k&&P(k.cmd);return}if(A.key==="Escape"){A.preventDefault?.(),A.stopPropagation?.(),J();return}}A.key==="Escape"&&!A.isComposing&&m&&(A.preventDefault?.(),A.stopPropagation?.(),j())}}),H?.addEventListener("submit",A=>{A?.preventDefault?.(),A?.stopPropagation?.(),P(M?.value||"")});let R=A=>{if(!(!a()||!A)&&A.altKey&&!A.ctrlKey&&!A.metaKey&&!A.shiftKey){let k=String(A.key||"").toLowerCase();(A.code==="KeyG"||k==="g")&&(A.preventDefault?.(),T())}},q=A=>{if(!a()||!m||c||!A)return;let k=A.target;if(!(k&&(x.contains?.(k)||S.contains?.(k)))){for(let Y of n)if(Y&&k&&Y.contains?.(k))return;j()}};return globalThis.window?.addEventListener?.("keydown",R),globalThis.document?.addEventListener?.("mousedown",q),Z(e?.(),!0),ne(e?.()),{el:x,fabEl:S,isOpen:()=>m,isPinned:()=>c,isWaiting:()=>g,getSessionId:()=>d,getMessages:()=>u.slice(),open:ce,close:j,toggle:T,sendMessage:P,syncAccent:F,syncContext:se,handleEvent:z,destroy(){try{globalThis.window?.removeEventListener?.("keydown",R)}catch{}try{globalThis.document?.removeEventListener?.("mousedown",q)}catch{}}}}var Bt=Object.freeze({DETACHED:"DETACHED",MOUNTING:"MOUNTING",MOUNTED:"MOUNTED",DEGRADED:"DEGRADED",RECOVERING:"RECOVERING"});function Bo({findAnchor:e,isConnected:t,mountToAnchor:a,debounceMs:n=120,baseBackoffMs:r=300,maxBackoffMs:i=8e3,degradeThreshold:o=5,nowMs:l=()=>Date.now(),onStateChange:f=()=>{}}={}){let p=Bt.DETACHED,m=0,c=0,g=0,v="init",d=!1,h=!1,b=null,u=null;function s(D,Q){if(Q&&(v=String(Q)),p!==D){p=D;try{f(w())}catch{}}}function y(){b&&(clearTimeout(b),b=null),u&&(clearTimeout(u),u=null)}function w(){return{state:p,failCount:m,remountCount:c,nextRetryAt:g,lastReason:v}}function x(D){h||u||(u=setTimeout(()=>{u=null,h||S("backoff_retry")},Math.max(20,D)))}function S(D="probe"){if(h)return!1;let Q=l();if(p===Bt.MOUNTED){if(typeof t=="function"?!!t():!0)return!0;s(Bt.RECOVERING,D||"detached_from_dom")}else if(p===Bt.DEGRADED){if(D!=="dom_mutation"&&D!=="manual")return!1;s(Bt.RECOVERING,D)}else if(p===Bt.DETACHED){if(g>Q&&D==="probe")return!1;s(Bt.MOUNTING,D)}let L=typeof e=="function"?e():null;if(L&&typeof a=="function"&&a(L))return d&&p===Bt.RECOVERING&&(c+=1),d=!0,m=0,g=0,u&&(clearTimeout(u),u=null),s(Bt.MOUNTED,D||"mounted"),!0;if(m+=1,m>=o)return g=0,u&&(clearTimeout(u),u=null),s(Bt.DEGRADED,D||"anchor_missing_degraded"),!1;let I=Math.min(i,r*Math.pow(2,Math.max(0,m-1)));return g=Q+I,s(Bt.DETACHED,D||"anchor_missing"),x(I),!1}function B(D="dom_mutation"){h||b||(b=setTimeout(()=>{b=null,h||S(D)},Math.max(10,n)))}function G(){h||(y(),m=0,g=0,d=!1,s(Bt.DETACHED,"reset"))}function oe(){h=!0,y()}return{probe:S,scheduleProbe:B,reset:G,destroy:oe,getSnapshot:w}}function $o({autoHideMs:e=7e3,storageKey:t="gp_seen_celebrate_turn_id",storage:a=null,nowFn:n=()=>Date.now(),onChange:r=null}={}){let i=new Set;try{let x=a?.getItem?.(t);x&&i.add(String(x))}catch{}let o="",l="",f=e,p=0,m=!1,c=!1,g=!1,v=null;function d(){v&&(clearTimeout(v),v=null)}function h(x){if(x){i.add(x);try{a?.setItem?.(t,x)}catch{}}}function b(x){d();let S=Math.max(0,Number(x)||0);if(S===0){g=!0,p=0,typeof r=="function"&&r();return}p=n()+S,v=setTimeout(()=>{if(v=null,m){f=0;return}g=!0,f=0,p=0,typeof r=="function"&&r()},S)}function u(x={},S={}){let B=n(),G=x?.status||"",oe=String(x?.turnId||"").trim(),D=String(x?.reactionText||"").trim();if(G!=="celebrating"||!oe||!D)return o&&G!=="celebrating"&&(d(),o="",l="",c=!1,g=!1,f=e,p=0),{visible:!1,text:"",turnId:""};if(o===oe&&!c&&!g&&!m&&p>0&&B>=p&&(g=!0,f=0,p=0,d()),oe!==o){if(i.has(oe))return{visible:!1,text:"",turnId:oe,deduped:!0};h(oe),o=oe,l=D,c=!1,g=!1,f=e,typeof S.hovered=="boolean"&&(m=S.hovered),m?(d(),p=0):b(e)}else D!==l&&!c&&!g&&(l=D);let Q=!!(o&&l&&!c&&!g);return{visible:Q,text:Q?l:"",turnId:o,dismissed:c,expired:g}}function s(x){let S=!!x;if(S===m||(m=S,!o||c||g))return;let B=n();m?(p>0&&(f=Math.max(250,p-B)),d(),p=0):b(Math.max(250,f))}function y(){return o?(c=!0,g=!0,f=0,p=0,d(),h(o),typeof r=="function"&&r(),!0):!1}function w(){d()}return{sync:u,setHover:s,dismiss:y,dispose:w,isActive:()=>!!(o&&l&&!c&&!g),getState:()=>({activeTurnId:o,activeText:l,hovered:m,dismissed:c,expired:g,remainingMs:f})}}var ln=450,Yn=2600;function Io(){return{firstSeenAt:new Map,armedUntil:new Map}}function Do(e,t=Date.now(),a){if(!a||!a.firstSeenAt)return;let n=new Set;for(let r of e||[])!r||!r.id||(n.add(r.id),a.firstSeenAt.has(r.id)||a.firstSeenAt.set(r.id,t));for(let r of Array.from(a.firstSeenAt.keys()))n.has(r)||(a.firstSeenAt.delete(r),a.armedUntil?.delete(r))}function No({confId:e,decision:t,riskLevel:a="low",nowMs:n=Date.now(),state:r}={}){if(String(t||"").toLowerCase()==="reject")return{allowed:!0,reason:"ok"};if(!e||!r)return{allowed:!0,reason:"ok"};let o=r.firstSeenAt?.get(e);if(typeof o=="number"){let l=n-o;if(l>=0&&l<ln)return{allowed:!1,reason:"cooling",remainingMs:ln-l}}if(a==="high"){let l=r.armedUntil?.get(e)||0;return n>l?(r.armedUntil?.set(e,n+Yn),{allowed:!1,reason:"needs_arm",remainingMs:Yn}):(r.armedUntil?.delete(e),{allowed:!0,reason:"ok",ackHighRisk:!0})}return{allowed:!0,reason:"ok"}}function Kl(e){return e==="plan_review"?'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="2.5" width="10" height="11" rx="1.5"/><path d="M5.5 6h5M5.5 8.8h5M5.5 11.4h3"/></svg>':e==="turn_done"?'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg>':'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5L14 13H2L8 2.5z"/><path d="M8 6.5v3M8 11.3h.01"/></svg>'}function qo({surface:e="desktop",items:t=[],maxVisible:a=4,guardState:n=null,nowMs:r=Date.now()}={}){let i=Array.isArray(t)?t:[];if(!i.length)return"";let o=i.slice(0,Math.max(1,a)),l=Math.max(0,i.length-o.length),f=e==="desktop",p=o.map(c=>{let g=c.kind==="plan_review"?"plan":c.kind==="turn_done"?"done":"",v=Kl(c.kind),d=c.kind==="plan_review"&&c.subtype==="question",h=c.kind==="plan_review"?`${v}${d?"\u7B49\u4F60\u56DE\u7B54":"\u7B49\u62CD\u677F"}`:c.kind==="turn_done"?`${v}\u5DF2\u5B8C\u6210`:`${v}\u5F85\u5BA1\u6279`,b=d?"\u53BB\u56DE\u7B54":"\u53BB\u62CD\u677F",u=Oe(c.id),s=c.riskLevel||"low",y=s==="high",w=n?.firstSeenAt?.get(c.id),x=typeof w=="number"&&r-w>=0&&r-w<ln,S=y&&(n?.armedUntil?.get(c.id)||0)>=r,B=(x?" is-cooling":"")+(S?" is-armed":""),G=S?"\u518D\u70B9\u786E\u8BA4":"\u5141\u8BB8",oe=S?"\u518D\u70B9\u786E\u8BA4":"\u62CD\u677F\u901A\u8FC7",D="";if(f){c.kind==="approval"&&c.canQuickAction?D='<div class="conf-actions"><button class="conf-act allow'+B+'" data-conf-act="allow" data-conf-id="'+u+'">'+G+'</button><button class="conf-act reject" data-conf-act="reject" data-conf-id="'+u+'">\u62D2\u7EDD</button><button class="conf-act" data-conf-focus="1" data-conf-id="'+u+'">\u53BB\u67E5\u770B</button></div>':c.kind==="approval"?D='<div class="conf-actions"><button class="conf-act allow" data-conf-focus="1" data-conf-id="'+u+'">\u53BB\u5BA1\u6279</button></div>':c.kind==="plan_review"&&(D='<div class="conf-actions">'+(c.canQuickAction?'<button class="conf-act allow'+B+'" data-conf-act="allow" data-conf-id="'+u+'">'+oe+'</button><button class="conf-act reject" data-conf-act="reject" data-conf-id="'+u+'">\u9000\u56DE</button><button class="conf-act" data-conf-focus="1" data-conf-id="'+u+'">\u53BB\u67E5\u770B</button>':'<button class="conf-act allow" data-conf-focus="1" data-conf-id="'+u+'">'+b+'</button><button class="conf-act" data-conf-dis="'+u+'">\u5FFD\u7565</button>')+"</div>");let L=y?'<span class="conf-kind risk">\u9AD8\u5371</span>':"";return'<div class="conf-card'+(y?" conf-risk-high":"")+'" data-conf-id="'+u+'" data-risk="'+Oe(s)+'" data-conf-wt="'+Oe(c.windowTitle||"")+'" data-conf-pn="'+Oe(c.projectName||"")+'"><div class="conf-head"><span class="conf-proj"><span class="conf-dot" style="background:'+Oe(c.projectColor||"#a1a1aa")+'"></span>'+Oe((c.projectName||"Antigravity")+" \xB7 "+(c.sessionTitle||""))+'</span><span class="conf-right">'+L+'<span class="conf-kind '+g+'">'+h+'</span><span class="conf-time">'+(c.elapsedSec||0)+'s</span><button class="conf-dismiss" title="\u5FFD\u7565" data-conf-dis="'+u+'">\xD7</button></span></div><div class="conf-sum">'+Oe(c.summary||"")+"</div>"+D+"</div>"}c.kind==="approval"&&c.canQuickAction?D='<div class="gp-card-acts"><button type="button" class="gp-card-act allow'+B+'" data-gpc-act="allow" data-gpc-id="'+u+'">'+G+'</button><button type="button" class="gp-card-act reject" data-gpc-act="reject" data-gpc-id="'+u+'">\u62D2\u7EDD</button><button type="button" class="gp-card-act" data-gpc-focus="'+u+'">\u53BB\u67E5\u770B</button></div>':c.kind==="approval"?D='<div class="gp-card-acts"><button type="button" class="gp-card-act" data-gpc-focus="'+u+'">\u53BB\u5BA1\u6279</button></div>':c.kind==="plan_review"&&(D=c.canQuickAction?'<div class="gp-card-acts"><button type="button" class="gp-card-act allow'+B+'" data-gpc-act="allow" data-gpc-id="'+u+'">'+oe+'</button><button type="button" class="gp-card-act reject" data-gpc-act="reject" data-gpc-id="'+u+'">\u9000\u56DE</button><button type="button" class="gp-card-act" data-gpc-focus="'+u+'">\u53BB\u67E5\u770B</button></div>':'<div class="gp-card-acts"><button type="button" class="gp-card-act" data-gpc-focus="'+u+'">'+b+'</button><button type="button" class="gp-card-act" data-gpc-del="'+u+'">\u5FFD\u7565</button></div>');let Q=y?'<span class="gp-card-kind risk">\u9AD8\u5371</span>':"";return'<div class="gp-card'+(y?" gp-risk-high":"")+'" data-gpc-card="'+u+'" data-risk="'+Oe(s)+'"><div class="gp-card-head"><span class="gp-card-proj"><span class="gp-card-dot" style="background:'+Oe(c.projectColor||"#a1a1aa")+'"></span>'+Oe((c.projectName||"Antigravity")+" \xB7 "+(c.sessionTitle||""))+'</span><span class="gp-card-meta">'+Q+'<span class="gp-card-kind '+g+'">'+h+"</span><span>"+(c.elapsedSec||0)+'s</span><button type="button" class="gp-card-del" data-gpc-del="'+u+'" title="\u5FFD\u7565">\xD7</button></span></div><div class="gp-card-sum">'+Oe(c.summary||"")+"</div>"+D+"</div>"}).join("");if(f){let c=l>0?'<div class="conf-overflow"><span>+'+l+' \u6761\u5F85\u786E\u8BA4</span><button class="conf-dismiss" id="btnDismissAllConf" title="\u5FFD\u7565\u5168\u90E8">\u5FFD\u7565\u5168\u90E8</button></div>':"";return'<div class="approval-stack" id="approvalStack">'+p+c+"</div>"}let m=l>0?'<div class="gp-stack-more"><span>+'+l+' \u6761\u5F85\u786E\u8BA4</span><button type="button" class="gp-card-del" data-gpc-clear="1" title="\u5FFD\u7565\u5168\u90E8">\u5FFD\u7565\u5168\u90E8</button></div>':"";return p+m}function Ta(e,t){let a=[0];for(let o=1;o<e.length;o++)a.push(a.at(-1)+Math.hypot(e[o][0]-e[o-1][0],e[o][1]-e[o-1][1]));let n=Math.max(0,Math.min(1,t))*a.at(-1),r=1;for(;r<e.length-1&&a[r]<n;)r++;let i=(n-a[r-1])/Math.max(1e-9,a[r]-a[r-1]);return e[r-1].map((o,l)=>o+(e[r][l]-o)*i)}var Yr=e=>e.slice(1).reduce((t,a,n)=>t+Math.hypot(a[0]-e[n][0],a[1]-e[n][1]),0);function Jl(e,t){let a=0,n=Yr(e),r=[];for(let o=1;o<e.length;o++){let l=e[o-1],f=e[o],p=f[0]-l[0],m=f[1]-l[1],c=Math.hypot(p,m);for(let g=1;g<t.length;g++){let v=t[g-1],d=t[g],h=d[0]-v[0],b=d[1]-v[1],u=p*b-m*h;if(Math.abs(u)<1e-9)continue;let s=((v[0]-l[0])*b-(v[1]-l[1])*h)/u,y=((v[0]-l[0])*m-(v[1]-l[1])*p)/u;s>=-1e-8&&s<=1+1e-8&&y>=-1e-8&&y<=1+1e-8&&r.push((a+s*c)/n)}a+=c}let i=r.filter((o,l)=>r.findIndex(f=>Math.abs(o-f)<1e-7)===l);if(i.length!==1)throw new RangeError("Each tier must cross every column exactly once");return i[0]}function is(e){let t=!!(e.seams?.length||e.tiers?.length),a=e.seams?.length||(e.columns??8),n=e.seams?.length?e.seams:Array.from({length:a},(m,c)=>[Ta(e.waist,c/(a-1)),Ta(e.hem,c/(a-1))]);if(t&&n.some(m=>Yr(m)<1))throw new RangeError("Columns must have nonzero source length");let r=n.map(m=>[0,...e.tiers?.length?e.tiers.map(c=>Jl(m,c)):[.5],1]);for(let m of r)if(m.some((c,g)=>g>0&&c-m[g-1]<.001))throw new RangeError("Tier intersections must be ordered from waist to hem, with nonzero links");let i=r[0].length-1,o=t?Math.max(2,Math.ceil(((e.rows??5)-1)/i)):0,l=t?i*o+1:e.rows??5,f=new Float64Array(l*a*2),p=[];for(let m=0;m<a;m++){p[m]=[];for(let c=0;c<l;c++){let g=t?Math.min(i-1,Math.floor(c/o)):0,v=t?(c-g*o)/o:c/(l-1),d=t?r[m][g]+(r[m][g+1]-r[m][g])*v:v;p[m].push(d),f.set(Ta(n[m],d),(c*a+m)*2)}}if(t)for(let m=0;m<l-1;m++)for(let c=0;c<a-1;c++){let g=(m*a+c)*2,v=g+2,d=g+a*2,h=d+2,b=(u,s,y)=>(f[s]-f[u])*(f[y+1]-f[u+1])-(f[s+1]-f[u+1])*(f[y]-f[u]);if(b(g,v,h)<=1e-6||b(g,h,d)<=1e-6)throw new RangeError("Columns must be ordered left to right without crossing")}return{custom:t,cols:a,rows:l,rest:f,seams:n,joints:r,fractions:p,lengths:n.map(Yr),top:n.map(m=>m[0])}}var qe=(e,t,a)=>{(typeof e!="number"||!Number.isFinite(e))&&a.push(`${t}: expected a finite number`)},yt=(e,t,a)=>{qe(e,t,a),typeof e=="number"&&e<=0&&a.push(`${t}: must be positive`)},pa=(e,t,a)=>{qe(e,t,a),typeof e=="number"&&e<0&&a.push(`${t}: must be nonnegative`)},Ql=(e,t,a)=>{pa(e,t,a),typeof e=="number"&&(!Number.isInteger(e)||e>8)&&a.push(`${t}: expected an integer from 0 to 8`)},$t=(e,t,a)=>{yt(e,t,a),typeof e=="number"&&!Number.isInteger(e)&&a.push(`${t}: expected an integer`)},pn=(e,t,a)=>{qe(e,t,a),typeof e=="number"&&!Number.isInteger(e)&&a.push(`${t}: expected an integer`)},Un=(e,t,a)=>{(typeof e!="string"||!e.trim())&&a.push(`${t}: expected a non-empty string`)},_t=(e,t=0,a=1/0)=>(n,r,i)=>{if(!Array.isArray(n)){i.push(`${r}: expected an array`);return}(n.length<t||n.length>a)&&i.push(`${r}: expected ${t}..${a} items`),n.forEach((o,l)=>e(o,`${r}[${l}]`,i))},Ke=_t(qe,2,2),St=(e,t,a)=>{Ke(e,t,a),Array.isArray(e)&&e.length===2&&e[0]>=e[1]&&a.push(`${t}: start must be less than end`)},Ue=(e,t=[])=>(a,n,r)=>{if(!a||typeof a!="object"||Array.isArray(a)){r.push(`${n}: expected an object`);return}let i=a;for(let[o,l]of Object.entries(e))i[o]===void 0&&t.includes(o)||l(i[o],`${n}.${o}`,r)},fn={cx:qe,cy:qe,rx:yt,ry:yt},ea=Ue(fn),Ha=_t(Ke,3),oa=_t(Ke,2),Ya=(e,t,a)=>{qe(e,t,a),typeof e=="number"&&(e<0||e>1)&&a.push(`${t}: must be between 0 and 1`)},ep=e=>Ue({version:(t,a,n)=>{t!==1&&n.push(`${a}: only version 1 is supported`)},image:Ue({width:$t,height:$t}),head:Ue({...fn,shiftX:qe,shiftY:qe,pivotX:qe,pivotY:qe,maxRoll:qe,weightBand:St,turnBand:St,weightOutline:Ha,weightFeather:yt},["weightOutline","weightFeather"]),body:Ue({pivotX:qe,pivotY:qe,maxRoll:qe,breathBand:St,rollBand:St,chest:ea,shoulders:_t(ea),hip:Ue({shift:qe,band:St})},["hip"]),face:Ue({nose:ea,mouth:ea,eyeA:ea,eyeB:ea,earL:ea,earR:ea,brow:Ue({...fn,band:St}),jaw:Ue({...fn,band:St})}),buns:Ue({bunL:ea,bunR:ea},["bunL","bunR"]),eyes:_t(Ue({opening:Ha,roi:Ha,x0:qe,x1:qe,top:_t(qe,24,24),bot:_t(qe,24,24)},e?["x0","x1","top","bot"]:[]),2,2),mouth:Ue({cx:qe,cy:qe,angle:qe,halfLen:yt,bow:qe,area:Ue({...fn,angle:qe})}),cheeks:_t(Ke,2,2),strands:_t(Ue({name:Un,nodes:oa,sigma:yt,k:yt,max:yt})),accessories:_t(Ue({name:Un,pivot:Ke,tip:Ke,split:Ya,box:_t(pn,4,4),color:Ue({redness:Ya,minRed:qe})})),hand:Ue({outline:Ha,jaw:oa,jawRange:St,background:Ha,elbow:Ke,wrist:Ke,knuckle:Ke,contact:Ke,forearmShare:Ya,armBand:St,wristBand:St,handBand:St,fingerXBand:St,fingerYBand:St,pinBand:St}),cloth:_t(Ue({name:Un,outline:Ha,waist:oa,hem:oa,columns:$t,rows:$t,stiffness:yt,damping:yt,max:yt,tierGain:yt,highModeDamping:yt,responseGain:yt,swing:yt,follow:Ya,cohesion:Ql,wind:pa,behind:(t,a,n)=>{typeof t!="boolean"&&n.push(`${a}: expected a boolean`)},parent:Un,scale:yt,seams:_t(oa,0,64),tiers:_t(oa,0,8)},["tierGain","highModeDamping","seams","tiers","responseGain","columns","rows","stiffness","damping","max","swing","follow","cohesion","wind","behind","parent","scale"])),legs:Ue({spine:Ya,bob:pa,twist:pa,pelvis:Ke,shift:pa,tilt:pa,bend:pa,band:St,split:oa,left:Ue({hip:Ke,knee:Ke,ankle:Ke}),right:Ue({hip:Ke,knee:Ke,ankle:Ke})},["spine","bob","twist"]),arms:Ue({swing:pa,bend:pa,inward:Ya,left:Ue({shoulder:Ke,elbow:Ke,wrist:Ke,split:oa}),right:Ue({shoulder:Ke,elbow:Ke,wrist:Ke,split:oa})},["swing","bend","inward"]),mesh:Ue({baseCell:$t,fine:Ue({x0:pn,x1:pn,y0:pn,y1:pn,cell:$t}),handCell:$t,tasselCell:$t,eyeBallCell:$t,eyeCell:$t,spriteCell:$t,clothCell:$t},["clothCell"]),view:Ue({padTop:qe,padSide:qe,gazeCenter:Ke,irisTravel:yt},["gazeCenter","irisTravel"])},["buns","strands","accessories","hand","cloth","legs","arms"]);function os(e,t={}){let a=[];if(ep(t.draft??!1)(e,"rig",a),a.length)return a;let n=e;n.eyes.forEach((i,o)=>{let l=["x0","x1","top","bot"];if(!(t.draft&&l.every(f=>i[f]===void 0))){if(l.some(f=>i[f]===void 0)){a.push(`rig.eyes[${o}]: supply all x0/x1/top/bot fields or omit all in a draft`);return}i.x0>=i.x1&&a.push(`rig.eyes[${o}].x1: must exceed x0`),i.top.some((f,p)=>f>i.bot[p])&&a.push(`rig.eyes[${o}].top: must not exceed bottom curve`)}}),(n.mesh.fine.x0>=n.mesh.fine.x1||n.mesh.fine.y0>=n.mesh.fine.y1)&&a.push("rig.mesh.fine: rectangle must have positive area"),(n.view.padTop<=-1||n.view.padTop>=1||n.view.padSide<=-.5)&&a.push("rig.view: margins must leave a positive viewport");for(let[i,o]of(n.strands??[]).entries())o.nodes.some((l,f)=>f>0&&l[0]===o.nodes[f-1][0]&&l[1]===o.nodes[f-1][1])&&a.push(`rig.strands[${i}].nodes: consecutive nodes must differ`);for(let[i,o]of(n.accessories??[]).entries())(o.box[0]<0||o.box[1]<0||o.box[2]>n.image.width||o.box[3]>n.image.height)&&a.push(`rig.accessories[${i}].box: rectangle must stay inside the image`),(o.split<=0||o.split>=1)&&a.push(`rig.accessories[${i}].split: must be strictly between 0 and 1`),o.pivot.every((l,f)=>l===o.tip[f])&&a.push(`rig.accessories[${i}].tip: must differ from pivot`),(o.box[0]>=o.box[2]||o.box[1]>=o.box[3])&&a.push(`rig.accessories[${i}].box: rectangle must have positive area`);let r=new Set;if(n.legs){(n.legs.twist??0)>15&&a.push("rig.legs.twist: must be between 0 and 15 degrees");let i=n.legs;for(let o of["left","right"]){let l=i[o];i.band[0]<l.hip[1]&&l.hip[1]<l.knee[1]&&l.knee[1]<l.ankle[1]||a.push(`rig.legs.${o}: require band start < hip y < knee y < ankle y`)}i.split.some((o,l)=>l>0&&o[1]<=i.split[l-1][1])&&a.push("rig.legs.split: y coordinates must increase")}if(n.arms){(n.arms.swing??4)>10&&a.push("rig.arms.swing: must be between 0 and 10 degrees"),(n.arms.bend??6)>12&&a.push("rig.arms.bend: must be between 0 and 12 degrees");for(let i of["left","right"]){let o=n.arms[i],l=`rig.arms.${i}`;o.shoulder[1]<o.elbow[1]&&o.elbow[1]<o.wrist[1]||a.push(`${l}: require shoulder y < elbow y < wrist y`);for(let[f,p]of Object.entries({shoulder:[o.shoulder],elbow:[o.elbow],wrist:[o.wrist],split:o.split}))p.some(([m,c])=>m<0||c<0||m>=n.image.width||c>=n.image.height)&&a.push(`${l}.${f}: points must stay inside the image`);if(o.split.some((f,p)=>p>0&&f[1]<=o.split[p-1][1]))a.push(`${l}.split: y coordinates must increase`);else{let f=p=>{let m=0;for(;m<o.split.length-2&&p>o.split[m+1][1];)m++;let c=o.split[m],g=o.split[m+1],v=Math.max(0,Math.min(1,(p-c[1])/(g[1]-c[1])));return c[0]+(g[0]-c[0])*v};[o.elbow,o.wrist].some(([p,m])=>i==="left"?f(m)<=p:f(m)>=p)&&a.push(`${l}.split: must lie on the body side of elbow and wrist`)}}}for(let[i,o]of(n.cloth??[]).entries()){if((!/^[A-Za-z0-9_-]+$/.test(o.name)||r.has(o.name))&&a.push(`rig.cloth[${i}].name: must be a unique layer-safe name`),o.parent!==void 0&&!r.has(o.parent)&&a.push(`rig.cloth[${i}].parent: must name an earlier cloth entry`),((o.columns??2)<2||(o.rows??2)<2)&&a.push(`rig.cloth[${i}]: columns and rows must be at least 2`),o.seams?.length===1&&a.push(`rig.cloth[${i}].seams: at least two columns required`),o.seams?.length||o.tiers?.length){o.seams?.some(l=>l.some((f,p)=>p>0&&f[1]<=l[p-1][1]))&&a.push(`rig.cloth[${i}].seams: y must increase from waist to hem`);try{is(o)}catch(l){a.push(`rig.cloth[${i}]: ${l instanceof Error?l.message:String(l)}`)}}r.add(o.name)}return a}function Zr(e){let t=os(e);if(t.length)throw new Error(`Invalid rig:
${t.join(`
`)}`);return structuredClone(e)}var tp=(e,t,a)=>{let n=Math.min(1,Math.max(0,(a-e)/(t-e)));return n*n*(3-2*n)},ap=16;function ss(e){let t=e?.weightOutline;if(!Array.isArray(t)||t.length<3)return null;let a=Number.isFinite(e.weightFeather)&&e.weightFeather>0?e.weightFeather:ap;function n(r,i){let o=!1,l=1/0;for(let f=0,p=t.length-1;f<t.length;p=f++){let[m,c]=t[p],[g,v]=t[f];c>i!=v>i&&r<m+(i-c)*(g-m)/(v-c)&&(o=!o);let d=g-m,h=v-c,b=Math.min(1,Math.max(0,((r-m)*d+(i-c)*h)/(d*d+h*h||1)));l=Math.min(l,Math.hypot(r-m-d*b,i-c-h*b))}return o?0:l}return(r,i)=>1-tp(0,a,n(r,i))}var Ua=(e,t,a)=>Math.max(t,Math.min(a,e)),Yt=(e,t,a)=>{let n=Ua((a-e)/(t-e),0,1);return n*n*(3-2*n)},Kn=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),Xn=(e,t,a)=>{let n=e[0]-t[0],r=e[1]-t[1],i=Math.cos(a),o=Math.sin(a);return[t[0]+n*i-r*o,t[1]+n*o+r*i]};function jo(e,t,a,n){let r=Kn(e,t),i=Kn(a,n),o=(t[0]-e[0])/r,l=(t[1]-e[1])/r,f=(n[0]-a[0])/i,p=(n[1]-a[1])/i,m=i/r,c=[f*m*o+p*l,f*m*l-p*o,p*m*o-f*l,p*m*l+f*o];return[...c,a[0]-c[0]*e[0]-c[1]*e[1],a[1]-c[2]*e[0]-c[3]*e[1]]}var Ho=(e,t)=>[t[0]*e[0]+t[1]*e[1]+t[4],t[2]*e[0]+t[3]*e[1]+t[5]],Cr=Object.freeze({spine:.7,bob:2,twist:0});function np(e,t,a=null){if(!e)return null;let n=[e.left,e.right].map(($,H)=>{let M=Kn($.hip,$.knee),W=Kn($.knee,$.ankle),U=Math.min(M,W)*.05,F=Math.hypot(M,U),K=Math.hypot(W,U),X=$.ankle[0]-$.hip[0],E=$.ankle[1]-$.hip[1],Z=X*($.knee[1]-$.hip[1])-E*($.knee[0]-$.hip[0]);return{...$,u:F,v:K,depth:U,lateral:Z/Math.hypot(X,E),side:Math.sign(Z)||(H?1:-1)}}),r=ss(a),i=(e.twist??0)>0,o=(e.twist??0)*Math.PI/180,l=Math.max(1,...n.map($=>Math.abs($.hip[0]-e.pelvis[0])*1.35)),f=Math.max(t.chest.rx,...t.shoulders.map($=>Math.abs($.cx-t.chest.cx)+$.rx)),p=[0,0],m=[0,0],c=0,g=($,H,M,W)=>{let U=$-H,F=Math.max(0,1-(U/M)**2);return U*(Math.cos(W)-1)+M*.75*F*F*Math.sin(W)},v=[0,0,0],d=[0,0,0],h=0,b=0,u=0,s=0,y;function w($,H){let M=Ua($.weightShift??0,-1,1),W=Math.min(Math.max(H,0),.05),U=m[0],F=i?o*Ua(.4*M+(W?.6*Math.tanh((M-u)/W):0),-1,1):0;if(!W)i&&(p.fill(F),m.fill(0),c=0),v.fill(M),d.fill(0),h=0,b=0;else{let K=(e.bob??Cr.bob)*Math.min(1,Math.abs(M-u)/W/1.5),X=Math.ceil(W*240),E=W/X;for(let Z=0;Z<X;Z++){for(let J=0;J<3;J++){let V=J?v[J-1]:M;d[J]+=(576*(V-v[J])-2*.9*24*d[J])*E,v[J]+=d[J]*E}if(i)for(let J=0;J<2;J++){let V=J?p[0]:F;m[J]+=(196*(V-p[J])-2*.95*14*m[J])*E,p[J]+=m[J]*E}b+=(576*(K-h)-2*.9*24*b)*E,h+=b*E}}i&&W&&(c=(m[0]-U)/W),u=M,s++}let x=Math.min(...n.map($=>$.ankle[1])),S,B,G;function oe($){let H=Ua($.weightShift??0,-1,1),M=Ua($.bodyAngleX??0,-10,10);if(H===S&&M===B&&s===y)return G;S=H,B=M,y=s;let W=-e.tilt*H,U=e.shift*H+M/10*(t.hip?.shift??e.shift),F=i?s?p[0]:o*.4*H:0,K=i?-(1-(e.spine??Cr.spine))*(s?p[1]:F):0,X=j=>{let T=Xn(j,e.pelvis,W);return i&&(T[0]+=g(j[0],e.pelvis[0],l,F)),T[0]+=U,T},E=n.map(j=>X(j.hip)),Z=n.map((j,T)=>j.lateral+j.side*e.bend*Math.max(0,T?-H:H)**2),J=H*H+(M/10)**2,V=e.bend**2/Math.min(...n.map(j=>j.u+j.v))*J,ne=j=>(j+Math.hypot(j,V))/2,se=h+e.bend**2/Math.min(...n.map(j=>j.u+j.v))*H*H;for(let j=0;j<n.length;j++){let T=n[j],P=E[j],z=P[0]-T.ankle[0],R=Math.sqrt(Math.max(0,T.u*T.u-Z[j]**2))+Math.sqrt(Math.max(0,T.v*T.v-Z[j]**2)),q=T.ankle[1]-Math.sqrt(Math.max(0,R*R-z*z))-P[1];se+=ne(q-se)}let ce=n.map((j,T)=>{let P=[E[T][0],E[T][1]+se],z=j.ankle;if(!H&&!M&&!h&&!F)return{hip:j.hip,knee:j.knee,ankle:z,hip3:[...j.hip,0],knee3:[...j.knee,j.depth],ankle3:[...z,0],upper:[1,0,0,1,0,0],lower:[1,0,0,1,0,0]};let R=z[0]-P[0],q=z[1]-P[1],A=Math.hypot(R,q),k=(j.u*j.u-j.v*j.v+A*A)/(2*A),Y=Math.sqrt(Math.max(0,j.u*j.u-k*k)),ee=[P[0]+R/A*k-q/A*Z[T],P[1]+q/A*k+R/A*Z[T]],_=Math.sqrt(Math.max(0,Y*Y-Z[T]**2));return{hip:P,knee:ee,ankle:z,hip3:[...P,0],knee3:[...ee,_],ankle3:[...z,0],upper:jo(j.hip,j.knee,P,ee),lower:jo(j.knee,j.ankle,ee,z)}});return G={ws:H,bx:M,angle:W,shift:U,drop:se,bones:ce,...i&&{twist:{pelvis:F,shoulder:K,head:0,acceleration:c}},trunk:{spine:v[0],chest:v[1],head:v[2],bob:h}},G}function D($){let H=e.split,M=0;for(;M<H.length-2&&$>H[M+1][1];)M++;let W=H[M],U=H[M+1],F=Ua(($-W[1])/(U[1]-W[1]),0,1);return W[0]+(U[0]-W[0])*F}function Q($,H){let M=H>=e.split[0][1]?+($>=D(H)):Yt(D(H)-4,D(H)+4,$),W=n.map(U=>({leg:Yt(e.band[0],U.hip[1],H),shin:Yt(U.knee[1]-45,U.knee[1]+45,H),pin:1-Yt(U.ankle[1]-55,U.ankle[1],H)}));return r?{right:M,perBone:W,headSide:r($,H)}:{right:M,perBone:W}}function L($,H,M,W,U){let F=oe(U);if(!F.ws&&!F.bx&&!F.trunk.chest&&!F.trunk.head&&!h&&!F.twist?.pelvis&&!F.twist?.shoulder)return;let K=[e.pelvis[0]+F.shift,e.pelvis[1]+F.drop],X=1-Yt(Math.min(t.chest.cy,e.pelvis[1]-1),e.pelvis[1],M),E=1-Yt(...e.band,M),Z=e.spine??Cr.spine,J=e.tilt*(1-Z)*F.trunk.chest,V=e.shift*(1.12*F.trunk.chest-F.ws)+Math.sin(J)*Math.max(0,e.pelvis[1]-t.chest.cy),ne=P=>{let z=Xn(P,e.pelvis,F.angle);z[0]+=F.shift,z[1]+=F.drop;let R=Xn(z,K,(J-F.angle)*E);return R[0]+=V*X,R},se=ne($),ce=W.headSide??1;if(a){let P=(1-Yt(...a.weightBand,M))*ce,z=ne([a.pivotX,a.pivotY]),R=-e.tilt*(1-Z)*F.trunk.head*P,q=Xn(se,z,R);se[0]=q[0]+e.shift*1.12*(F.trunk.head-F.trunk.chest)*P,se[1]=q[1]}if(i){let P=t.chest.cy+Math.max(40,(e.pelvis[1]-t.chest.cy)*.5),z=Yt(t.chest.cy,P,M),R=F.twist.shoulder+(F.twist.pelvis-F.twist.shoulder)*z,q=t.chest.cx+(e.pelvis[0]-t.chest.cx)*z,A=f+(l-f)*z,k=a?ce===1?Yt(...a.weightBand,M):1-(1-Yt(...a.weightBand,M))*ce:1;se[0]+=g(H,q,A,R)*k}let j=0,T=0;n.forEach((P,z)=>{let R=F.bones[z],q=W.perBone[z],A=Ho($,R.upper),k=Ho($,R.lower),Y=A[0]+(k[0]-A[0])*q.shin,ee=A[1]+(k[1]-A[1])*q.shin,_=z?W.right:1-W.right;j+=((se[0]-$[0])*(1-q.leg)+(Y-$[0])*q.leg)*q.pin*_,T+=((se[1]-$[1])*(1-q.leg)+(ee-$[1])*q.leg)*q.pin*_}),$[0]+=j,$[1]+=T}function I($){return 1-Yt(x-55,x,$)}return{frame:oe,weights:Q,apply:L,pin:I,step:w}}var Ea=(e,t,a)=>Math.max(t,Math.min(a,e)),cn=(e,t=0)=>Number.isFinite(e)?e:t,dn=(e,t,a)=>{let n=Ea((a-e)/Math.max(1e-6,t-e),0,1);return n*n*(3-2*n)},Pr=(e,t,a)=>{let n=e[0]-t[0],r=e[1]-t[1],i=Math.cos(a),o=Math.sin(a);return[t[0]+n*i-r*o,t[1]+n*o+r*i]},hn=Object.freeze({swing:4,bend:6,inward:.4});function rp(e,t,a=null){if(!e)return null;let n=Ea(cn(e.swing,hn.swing),0,10)*Math.PI/180,r=Ea(cn(e.bend,hn.bend),0,12)*Math.PI/180,i=Ea(cn(e.inward,hn.inward),0,1),o=[e.left,e.right];function l(c,g){let v=0;for(;v<c.length-2&&g>c[v+1][1];)v++;let d=c[v],h=c[v+1],b=Ea((g-d[1])/Math.max(1e-6,h[1]-d[1]),0,1);return d[0]+(h[0]-d[0])*b}function f(c,g){return o.map((v,d)=>{let h=Math.max(1,v.elbow[1]-v.shoulder[1]),b=Math.max(1,v.wrist[1]-v.elbow[1]),u=Math.max(1,Math.min(h,b,t.chest.ry)*.2),s=l(v.split,g),y=d?c-s:s-c,w=+(y>=0),x=dn(-u,u,y),S=dn(v.split[0][1]-u,v.split[0][1],g);return{arm:(x+(w-x)*S)*dn(v.shoulder[1],v.shoulder[1]+h*.55,g)*(1-dn(v.split.at(-1)[1],v.split.at(-1)[1]+u,g)),forearm:dn(v.elbow[1]-u,v.elbow[1]+u,g)}})}function p(c,g=v=>[...v]){return o.map((v,d)=>{let h=d?"R":"L",b=d?-1:1,u=Ea(cn(c[`armSwing${h}`]),-1,1);return{shoulder:g(v.shoulder),elbow:g(v.elbow),swing:b*n*u*(u<0?i:1),bend:-b*r*Ea(cn(c[`elbowBend${h}`]),0,1)}})}function m(c,g,v,d,h,b=p(h)){let u=[...c];b.forEach((s,y)=>{if(!d[y].arm||!s.swing&&!s.bend)return;let w=s.swing?Pr(u,s.shoulder,s.swing):u,x=s.swing?Pr(s.elbow,s.shoulder,s.swing):s.elbow,S=s.bend?Pr(w,x,s.bend):w;c[0]+=(w[0]-u[0]+(S[0]-w[0])*d[y].forearm)*d[y].arm,c[1]+=(w[1]-u[1]+(S[1]-w[1])*d[y].forearm)*d[y].arm})}return{weights:f,frame:p,apply:m}}var Gn=[{id:"angleX",label:"Face angle X",min:-30,max:30,def:0,group:"Head and body"},{id:"angleY",label:"Face angle Y",min:-30,max:30,def:0,group:"Head and body"},{id:"angleZ",label:"Face roll",min:-30,max:30,def:0,group:"Head and body"},{id:"bodyAngleX",label:"Body angle X",min:-10,max:10,def:0,group:"Head and body"},{id:"bodyAngleZ",label:"Body roll",min:-10,max:10,def:0,group:"Head and body"},{id:"breath",label:"Breath",min:0,max:1,def:0,group:"Head and body"},{id:"eyeLOpen",label:"Left eye open",min:0,max:1.25,def:1,group:"Eyes and brows"},{id:"eyeROpen",label:"Right eye open",min:0,max:1.25,def:1,group:"Eyes and brows"},{id:"eyeSmile",label:"Eye smile",min:0,max:1,def:0,group:"Eyes and brows"},{id:"gazeX",label:"Gaze X",min:-1,max:1,def:0,group:"Eyes and brows"},{id:"gazeY",label:"Gaze Y",min:-1,max:1,def:0,group:"Eyes and brows"},{id:"browY",label:"Brow Y",min:-1,max:1,def:0,group:"Eyes and brows"},{id:"browAngle",label:"Brow angle",min:-1,max:1,def:0,group:"Eyes and brows"},{id:"mouthOpen",label:"Mouth open",min:0,max:1,def:0,group:"Mouth and cheeks"},{id:"mouthForm",label:"Mouth form (i to o)",min:-1,max:1,def:0,group:"Mouth and cheeks"},{id:"blush",label:"Blush",min:0,max:1,def:0,group:"Mouth and cheeks"},{id:"armAngle",label:"Arm angle",min:-10,max:10,def:0,group:"Hand"},{id:"handAngle",label:"Wrist angle",min:-10,max:10,def:0,group:"Hand"},{id:"fingerTap",label:"Finger tap",min:0,max:1,def:0,group:"Hand"},{id:"weightShift",label:"Weight shift",min:-1,max:1,def:0,group:"Legs"},...["L","R"].flatMap(e=>[{id:`armSwing${e}`,label:`Arm swing ${e}`,min:-1,max:1,def:0,group:"Arms"},{id:`elbowBend${e}`,label:`Elbow bend ${e}`,min:0,max:1,def:0,group:"Arms"}])];function ip(e){let t={w:e.image.width,h:e.image.height},a=(T,P,z)=>z?Math.exp(-(((T-z.cx)/z.rx)**2+((P-z.cy)/z.ry)**2)):0,n=24,r=e.eyes;function i(T,P){let z=Math.min(1,Math.max(0,P))*(n-1),R=Math.min(Math.floor(z),n-2),q=z-R;return T[R]+(T[R+1]-T[R])*q}function o(T,P,z,R){P=Math.min(1,Math.max(0,P));let q=i(T.top,P),A=i(T.bot,P),k=1-z,Y=4*P*(1-P),ee=i(T.bot,.5)-i(T.top,.5),_=T.top[0]+(T.top[n-1]-T.top[0])*P-.3*ee*Y,O=Math.max(q,A+1+(_-A-1)*R);return[(O-q)*Math.max(k,-.07),k>0?(O-A)*k*R:0]}let l=[[-2,1],[-1,2],[0,3],[1,2],[2,1]],f=5;function p(T,P,z,R){let q=0,A=0;for(let[_,O]of l){let[te,ie]=o(T,(P+_*f-T.x0)/(T.x1-T.x0),z,R);q+=te*O/9,A+=ie*O/9}let k=Math.min(1,Math.max(0,(P-T.x0)/(T.x1-T.x0))),Y=i(T.top,k),ee=i(T.bot,k);return{top:Y,bot:ee,b:1-z,lid:Y+q,bc:ee+A}}function m(T,P,z,R,q,A){let k=p(T,z,q,A);return P==="lash"?k.lid-(k.top-R)*(1-.3*Math.min(1,Math.max(0,k.b))):P==="low"?R+(k.bc-k.bot):P==="crease"?R+(k.lid-k.top)*.22:R}function c(T,P,z){let R=Math.min(1,Math.max(0,1-P));return T==="low"?1-Math.min(1,R*z*1.2):T==="crease"?1-.45*R:1}let g=e.mouth,v=e.cheeks,d=e.head,h=e.body,b=np(e.legs,h,d),u=rp(e.arms,h,e.legs),s=(T,P,z)=>{let R=Math.min(1,Math.max(0,(z-T)/(P-T)));return R*R*(3-2*R)},y=ss(d)??(()=>1);function w(T,P){return(1-s(...d.weightBand,P))*y(T,P)}function x(T,P){return(1-s(...d.turnBand,P))*y(T,P)}let S=e.strands??[];function B(T,P,z){let R=1/0,q=0,A=z.length-1;for(let k=0;k<A;k++){let[Y,ee]=z[k],[_,O]=z[k+1],te=_-Y,ie=O-ee,pe=Math.min(1,Math.max(0,((T-Y)*te+(P-ee)*ie)/(te*te+ie*ie))),be=Math.hypot(T-Y-te*pe,P-ee-ie*pe);be<R&&(R=be,q=(k+pe)/A)}return[R,q]}function G(T,P,z){if(z<.02)return[];let R=[],q=0;S.forEach((k,Y)=>{let[ee,_]=B(T,P,k.nodes),O=Math.exp(-((ee/k.sigma)**2));O<.02||(R.push([Y,O,_]),q+=O)});let A=Math.max(1,q);return R.map(([k,Y,ee])=>[k,z*Y/A*s(.04,.55,ee),ee])}function oe(T,P,z=1){return{head:w(T,P),turn:x(T,P),strands:G(T,P,z),bunL:a(T,P,e.buns?.bunL),bunR:a(T,P,e.buns?.bunR),brow:a(T,P,e.face.brow)*(1-s(...e.face.brow.band,P)),jaw:a(T,P,e.face.jaw)*s(...e.face.jaw.band,P),nose:a(T,P,e.face.nose),mouth:a(T,P,e.face.mouth),eyeA:a(T,P,e.face.eyeA),eyeB:a(T,P,e.face.eyeB),earR:a(T,P,e.face.earR),earL:a(T,P,e.face.earL),chest:a(T,P,h.chest),breath:1-s(...h.breathBand,P),shoulder:h.shoulders.reduce((R,q)=>R+a(T,P,q),0),...b&&{legs:b.weights(T,P)},...u&&{arms:u.weights(T,P)}}}function D(T,P,z,R){let q=(T-d.cx)/d.rx,A=(P-d.cy)/d.ry,k=1-q*q-A*A;if(k<=0)return[0,0];let Y=s(0,.84,k);return[z*d.shiftX*Y,-R*d.shiftY*Y]}function Q(T,P,z,R){let q=Math.cos(R),A=Math.sin(R),k=T[0]-P,Y=T[1]-z;T[0]=P+k*q-Y*A,T[1]=z+k*A+Y*q}function L(T,P,z,R=P){let q=D(T[0],T[1],z.angleX/30,z.angleY/30);T[0]+=q[0]*R,T[1]+=q[1]*R,!(P<=0)&&Q(T,d.pivotX,d.pivotY,-z.angleZ/30*d.maxRoll*P)}function I(T,P,z,R=0,q=1,A=0,k){b&&b.apply(T,T[0],P,k??b.weights(T[0],P),z);let Y=T[0],ee=T[1],_=z.breath;T[1]-=_*(5*q+4*A),T[0]+=(T[0]-h.chest.cx)*.012*_*R;let O=h.hip;if(b||(T[0]+=z.bodyAngleX/10*(O?O.shift*(1-s(...O.band,P)):7+9*R)),Q(T,h.pivotX,h.pivotY,-z.bodyAngleZ/10*h.maxRoll*(1-s(...h.rollBand,P))),b){let te=b.pin(P);T[0]=Y+(T[0]-Y)*te,T[1]=ee+(T[1]-ee)*te}}let $,H;function M(T,P,z,R,q,A){let k=A;if(k[0]=T,k[1]=P,b&&!b.pin(P))return k;let Y=q.gain;for(let[O,te,ie]of z.strands){let pe=q.strands?.[O];if(!pe)continue;let be=ie*3,ye=Math.min(2,Math.floor(be)),xe=be-ye;k[0]+=(pe[ye][0]+(pe[ye+1][0]-pe[ye][0])*xe)*te*Y,k[1]+=(pe[ye][1]+(pe[ye+1][1]-pe[ye][1])*xe)*te*Y}if(k[0]+=(q.bunL[0]*z.bunL+q.bunR[0]*z.bunR)*Y,k[1]+=(q.bunL[1]*z.bunL+q.bunR[1]*z.bunR)*Y,k[1]-=R.browY*7*z.brow,z.brow>.01){let O=R.browAngle*.12*z.brow;k[1]+=(T-e.face.brow.cx)*Math.sin(O)}k[1]+=R.mouthOpen*3.5*z.jaw;let ee=R.angleX/30,_=R.angleY/30;if(k[0]+=ee*(8*z.nose+5*z.mouth)+(T-e.face.eyeA.cx)*.12*ee*z.eyeA-(T-e.face.eyeB.cx)*.12*ee*z.eyeB-ee*9*z.earR+ee*4*z.earL-ee*10*(z.bunL+z.bunR),k[1]-=_*(6*z.nose+3*z.mouth),k[1]+=(P-e.face.eyeA.cy)*-.06*Math.abs(_)*z.eyeA+(P-e.face.eyeB.cy)*-.06*Math.abs(_)*z.eyeB,L(k,z.head,R,z.turn),I(k,P,R,z.chest,z.breath,z.shoulder,z.legs),u&&z.arms.some(O=>O.arm>0)){let O=[R.angleX,R.angleY,R.angleZ,R.bodyAngleX,R.bodyAngleZ,R.breath,R.armSwingL,R.armSwingR,R.elbowBendL,R.elbowBendR,b?.frame(R)];(!$||O.some((te,ie)=>te!==$[ie]))&&($=O,H=u.frame(R,te=>{let ie=[...te],pe=oe(...te,0);return L(ie,pe.head,R,pe.turn),I(ie,te[1],R,pe.chest,pe.breath,pe.shoulder,pe.legs),ie})),u.apply(k,T,P,z.arms,R,H)}return k}let W=e.hand,U=W?.elbow??[0,0],F=W?.wrist??[0,0],K=W?.knuckle??[0,0],X=W?.contact??[0,0],E=W?.forearmShare??0;function Z(T,P){return W?{arm:1-s(...W.armBand,P),wrist:1-s(...W.wristBand,P),hand:1-s(...W.handBand,P),finger:s(...W.fingerXBand,T)*(1-s(...W.fingerYBand,P)),pinBottom:s(...W.pinBand,P)}:{arm:0,wrist:0,hand:0,finger:0,pinBottom:0}}let J=(T,P,z,R)=>{let q=T[0]-P[0],A=T[1]-P[1];return[P[0]+q*z-A*R,P[1]+q*R+A*z]},V=T=>Math.atan2(T[1],T[0]);function ne(T){let P=[...X];L(P,w(...X),T,x(...X)),I(P,X[1],T,0,1,0);let z=[...U];I(z,U[1],T,0,0,0);let R=(V([P[0]-z[0],P[1]-z[1]])-V([X[0]-U[0],X[1]-U[1]]))*E,q=Math.cos(R),A=Math.sin(R),k=te=>{let ie=J(te,U,q,A);return[ie[0]+z[0]-U[0],ie[1]+z[1]-U[1]]},Y=k(F),ee=k(X),_=V([P[0]-Y[0],P[1]-Y[1]])-V([ee[0]-Y[0],ee[1]-Y[1]]),O=Math.min(1.03,Math.max(.97,Math.hypot(P[0]-Y[0],P[1]-Y[1])/Math.hypot(ee[0]-Y[0],ee[1]-Y[1])));return{tr:k,w:Y,b:_,k:O}}function se(T,P,z,R,q,A){let k=[T,P];k=J(k,K,Math.cos(R.fingerTap*.07*z.finger),Math.sin(R.fingerTap*.07*z.finger));let Y=-R.handAngle/10*.045*z.wrist,ee=-R.armAngle/10*.015*z.arm;k=J(k,F,Math.cos(Y),Math.sin(Y)),k=J(k,U,Math.cos(ee),Math.sin(ee)),k=q.tr(k);let _=q.b*z.hand,O=1+(q.k-1)*z.hand;return k=J(k,q.w,Math.cos(_)*O,Math.sin(_)*O),k[1]+=(P-k[1])*z.pinBottom,A[0]=k[0],A[1]=k[1],A}let ce=e.accessories??[];function j(T,P,z,R){let q=oe(T.pivot[0],T.pivot[1]);return M(T.pivot[0],T.pivot[1],q,P,z,R)}return{legs:b,stepBody:(T,P)=>b?.step(T,P),IMG:t,EYES:r,MOUTH:g,CHEEKS:v,STRANDS:S,TASSELS:ce,headWeight:w,turnWeight:x,baseWeights:oe,deformBase:M,applyHead:L,applyBody:I,handWeights:Z,handFrame:ne,deformHand:se,eyePartY:m,eyePartAlpha:c,tasselAnchor:j}}function op(e,t,a,n=!1){let r=n?Math.max(t,a)*2:1,i=new Float32Array(e.length),o=Math.SQRT2;for(let l=0;l<a;l++)for(let f=0;f<t;f++){let p=l*t+f;e[p]<=3||(i[p]=Math.min(f?i[p-1]+1:r,l?i[p-t]+1:r,f&&l?i[p-t-1]+o:r,l&&f+1<t?i[p-t+1]+o:r))}for(let l=a-1;l>=0;l--)for(let f=t-1;f>=0;f--){let p=l*t+f;!e[p]||e[p]<=3||(i[p]=Math.min(i[p],f+1<t?i[p+1]+1:r,l+1<a?i[p+t]+1:r,f&&l+1<a?i[p+t-1]+o:r,f+1<t&&l+1<a?i[p+t+1]+o:r))}return i}function Or(e,t,a){return Math.exp(-(((e-a.cx)/a.rx)**2+((t-a.cy)/a.ry)**2))}function sp(e,t,a){let n=((e-a.head.cx)/a.head.rx)**2+((t-a.head.cy)/a.head.ry)**2,r=a.head.rx*.8*Math.sqrt(Math.max(0,1-n))+a.body.chest.rx*.23*Or(e,t,a.body.chest);r+=a.face.nose.rx*.2*Or(e,t,a.face.nose);for(let[i,o]of a.cheeks)r+=a.head.rx*.012*Or(e,t,{cx:i,cy:o,rx:a.head.rx*.3,ry:a.head.ry*.16});return r}function Jn(e,t,a,n){let r=new Float32Array(e.length),i=new Float32Array(e.length),o=(l,f,p,m,c,g)=>{for(let v=0;v<m;v++){let d=v*g,h=0,b=0;for(let u=0;u<Math.min(n,p-1)+1;u++)h+=l[d+u*c],b++;for(let u=0;u<p;u++){f[d+u*c]=h/b;let s=u+n+1,y=u-n;s<p&&(h+=l[d+s*c],b++),y>=0&&(h-=l[d+y*c],b--)}}};return o(e,r,t,a,1,t),o(r,i,a,t,t,1),i}function lp(e,t,a,n){let r=Jn(e,a,n,1),i=Jn(e,a,n,6),o=new Float32Array(e.length);for(let p=0;p<o.length;p++)o[p]=t[p]>128?r[p]-i[p]:0;let l=new Float32Array(e.length*2),f=(p,m)=>o[Math.max(0,Math.min(n-1,m))*a+Math.max(0,Math.min(a-1,p))];for(let p=0;p<n;p++)for(let m=0;m<a;m++){let c=p*a+m;t[c]<=128||(l[2*c]=Math.max(-1,Math.min(1,-(f(m+1,p)-f(m-1,p))*4)),l[2*c+1]=Math.max(-1,Math.min(1,-(f(m,p+1)-f(m,p-1))*4)))}return l}function pp(e,t,a,n,r,i=!0,o){let l=!!r&&n[0]===0&&n[1]===0&&n[2]===r.image.width&&n[3]===r.image.height,f=op(e,t,a,l),p=new Float32Array(e.length),m=n[2]/t,c=n[3]/a,g=Math.min(m,c),v=Math.min(n[2],n[3])*.08;for(let s=0;s<a;s++)for(let y=0;y<t;y++){let w=s*t+y;p[w]=(i?Math.sqrt(f[w]*g*v)*.55:0)+(r?sp(n[0]+(y+.5)*m,n[1]+(s+.5)*c,r):0)}let d=Math.max(1,Math.round(Math.min(t,a)*.02));p.set(Jn(Jn(p,t,a,d),t,a,d));let h=o?lp(o,e,t,a):null,b=new Uint8Array(t*a*4),u=(s,y)=>p[Math.max(0,Math.min(a-1,y))*t+Math.max(0,Math.min(t-1,s))];for(let s=0;s<a;s++)for(let y=0;y<t;y++){let w=-(u(y+2,s)-u(y-2,s))/(4*m),x=-(u(y,s+2)-u(y,s-2))/(4*c),S=Math.hypot(w,x,1),B=(s*t+y)*4,G=s*t+y;b[B]=Math.round((w/S*.5+.5)*255),b[B+1]=Math.round((x/S*.5+.5)*255),b[B+2]=Math.round(((h?.[2*G]??0)*.5+.5)*255),b[B+3]=Math.round(((h?.[2*G+1]??0)*.5+.5)*255)}return b}var Yo=new WeakMap;function cp(e,t,a,n){let r=JSON.stringify([t,a.head,a.body.chest,a.face.nose,a.cheeks,n]),i=Yo.get(e);if(i?.key===r)return{...i,computed:!1,ms:0};let o=performance.now(),l=Math.min(1,512/Math.max(e.width,e.height)),f=Math.max(1,Math.round(e.width*l)),p=Math.max(1,Math.round(e.height*l)),m=document.createElement("canvas");m.width=f,m.height=p;let c=m.getContext("2d",{willReadFrequently:!0});c.drawImage(e,0,0,f,p);let g=c.getImageData(0,0,f,p).data,v=new Uint8Array(f*p),d=new Float32Array(f*p);for(let b=0;b<v.length;b++)v[b]=g[4*b+3],d[b]=(.2126*g[4*b]+.7152*g[4*b+1]+.0722*g[4*b+2])/255;let h={key:r,data:pp(v,f,p,t,a,n,n?d:void 0),width:f,height:p};return Yo.set(e,h),{...h,computed:!0,ms:performance.now()-o}}var Wa=Object.freeze({enabled:!1,x:.2,y:.2,z:.45,color:16777215,strength:.8,intensity:.8,ambient:.4,mode:"soft",shadow:!1,reach:1.2,ambientColor:15659256,softness:.45,specular:.12,rim:.3,detail:.4}),Uo={x:[0,1],y:[0,1],z:[.1,2],color:[0,16777215],strength:[0,1],intensity:[0,2],ambient:[0,1],reach:[.2,3],ambientColor:[0,16777215],softness:[0,1],specular:[0,1],rim:[0,1],detail:[0,1]},dp=new Set(["color","ambientColor"]);function gp(e){if(!e||typeof e!="object"||Array.isArray(e))return null;let t=e;if(Object.keys(t).length!==Object.keys(Wa).length||Object.keys(t).some(n=>!(n in Wa))||![!0,!1].includes(t.enabled)||![!0,!1].includes(t.shadow)||!["soft","cel"].includes(t.mode))return null;let a={...Wa,enabled:t.enabled,shadow:t.shadow,mode:t.mode};for(let n of Object.keys(Uo)){let r=t[n],[i,o]=Uo[n];if(typeof r!="number"||!Number.isFinite(r)||dp.has(n)&&!Number.isInteger(r))return null;a[n]=Math.max(i,Math.min(o,r))}return a}var Wn=-.1,up=.9,fp=1,hp=1.06;function mp(e,t){return[(.5-e)*.12,(.5-t)*.12]}function bp(e,t,a,n){let r=e*Math.PI/180,i=t*Math.PI/180,o=-a/30*n,l=Math.cos(r),f=Math.sin(r),p=Math.cos(i),m=Math.sin(i),c=Math.cos(o),g=Math.sin(o);return[c*l,g*l,-f,c*f*m-g*p,g*f*m+c*p,l*m,c*f*p+g*m,g*f*p-c*m,l*p]}var Ur=class{constructor(t,a){this.gl=t,this.program=a(t,`#version 300 es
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
      }`),this.vao=t.createVertexArray(),this.targets=[]}target(t,a){let n=this.gl,r=n.createTexture(),i=n.createFramebuffer();if(n.bindTexture(n.TEXTURE_2D,r),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,t,a,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.bindFramebuffer(n.FRAMEBUFFER,i),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)throw new Error("Shadow framebuffer unavailable");return{texture:r,framebuffer:i}}begin(t,a){let n=this.gl;(this.width!==t||this.height!==a)&&(this.clearTargets(),this.width=t,this.height=a,this.targets=[this.target(t,a),this.target(Math.ceil(t/2),Math.ceil(a/2))]),n.bindFramebuffer(n.FRAMEBUFFER,this.targets[0].framebuffer),n.viewport(0,0,t,a),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)}composite(t){let a=this.gl,{prog:n,u:r}=this.program,i=this.width,o=this.height;a.useProgram(n),a.bindVertexArray(this.vao),a.activeTexture(a.TEXTURE0),a.uniform1i(r.uTex,0),a.disable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,this.targets[1].framebuffer),a.viewport(0,0,Math.ceil(i/2),Math.ceil(o/2)),a.bindTexture(a.TEXTURE_2D,this.targets[0].texture),a.uniform1i(r.uPass,0),a.uniform2f(r.uShift,0,0),a.uniform2f(r.uStep,3/i,0),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,i,o),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.enable(a.BLEND),a.bindTexture(a.TEXTURE_2D,this.targets[1].texture);let l=mp(t.x,t.y);a.uniform1i(r.uPass,1),a.uniform2f(r.uShift,l[0],-l[1]),a.uniform2f(r.uStep,0,3/o),a.drawArrays(a.TRIANGLES,0,3),a.bindTexture(a.TEXTURE_2D,this.targets[0].texture),a.uniform1i(r.uPass,2),a.drawArrays(a.TRIANGLES,0,3),a.bindVertexArray(null)}clearTargets(){for(let t of this.targets)this.gl.deleteTexture(t.texture),this.gl.deleteFramebuffer(t.framebuffer);this.targets=[]}destroy(){this.clearTargets(),this.gl.deleteProgram(this.program.prog),this.gl.deleteVertexArray(this.vao)}};function yp(e,t){let{IMG:a,EYES:n,MOUTH:r,CHEEKS:i}=e,o=`#version 300 es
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
      n = normalize(n + vec3((encoded.ba * 2.0 - 1.0) * uSurface.w * ${up.toFixed(3)}, 0.0));
      n = normalize(mix(n, uHeadRotation * n, vHeadWeight));
      vec2 toLight = (uLight.xy - vScreen) * vec2(uAspect, 1.0);
      vec3 light = normalize(vec3(toLight, uLight.z));
      float ndl = dot(n, light);
      float diffuse;
      if (uCel == 1) {
        float w = 0.01 + uSurface.x * 0.08;
        diffuse = 0.2 + 0.45 * smoothstep(${Wn.toFixed(3)} - w, ${Wn.toFixed(3)} + w, ndl) + 0.35 * smoothstep(0.55 - w, 0.55 + w, ndl);
      } else {
        float s = 0.05 + uSurface.x * 0.5;
        diffuse = smoothstep(${Wn.toFixed(3)} - s, ${Wn.toFixed(3)} + s, ndl) * (0.35 + 0.65 * max(0.0, ndl));
      }
      float reach = dot(toLight, toLight) / (uLighting.w * uLighting.w);
      float attenuation = 1.0 / (1.0 + reach);
      vec3 radiance = uLightColor * uLighting.y * attenuation;
      // A light close to the surface may brighten a little, but must not bleach painted colours.
      vec3 irradiance = min(uAmbientColor * uLighting.z + radiance * diffuse, vec3(${hp.toFixed(3)}));
      // Painted shadows are deeper versions of the base colour, not grey: multiply by the colour
      // itself as the surface turns away from the light.
      vec3 albedo = c.rgb / max(c.a, 1e-4);
      float dark = 1.0 - clamp(dot(irradiance, vec3(0.3333)), 0.0, 1.0);
      vec3 shaded = c.rgb * mix(vec3(1.0), albedo, dark * ${fp.toFixed(3)}) * irradiance;
      float specular = pow(max(dot(n, normalize(light + vec3(0.0, 0.0, 1.0))), 0.0), 60.0) * uSurface.y;
      if (uCel == 1) specular = smoothstep(0.3, 0.35, specular) * uSurface.y;
      vec2 side = length(n.xy) > 0.001 ? normalize(n.xy) : vec2(0.0);
      float rim = pow(1.0 - max(n.z, 0.0), 4.0) * smoothstep(-0.2, 0.7, dot(side, normalize(toLight + vec2(1e-4)))) * uSurface.z;
      shaded += radiance * (specular * max(0.0, ndl) + rim) * c.a;
      // Strength blends between the original painting and the relit result; alpha is unchanged.
      c.rgb = clamp(mix(c.rgb, shaded, uLighting.x), vec3(0.0), vec3(c.a));
      outColor = c * uAlpha;`),m=`#version 300 es
  in vec2 aPos; uniform vec2 uScale; uniform vec2 uOffset;
  void main() { gl_Position = vec4(aPos * uScale + uOffset, 0.0, 1.0); gl_PointSize = 7.0; }`,c=`#version 300 es
  precision mediump float; uniform vec4 uColor; out vec4 o; void main() { o = uColor; }`;function g(b,u,s){let y=b.createProgram();for(let[S,B]of[[b.VERTEX_SHADER,u],[b.FRAGMENT_SHADER,s]]){let G=b.createShader(S);if(b.shaderSource(G,B),b.compileShader(G),!b.getShaderParameter(G,b.COMPILE_STATUS))throw new Error(b.getShaderInfoLog(G));b.attachShader(y,G),b.deleteShader(G)}if(b.bindAttribLocation(y,0,"aPos"),b.bindAttribLocation(y,1,"aUv"),b.bindAttribLocation(y,2,"aHeadWeight"),b.linkProgram(y),!b.getProgramParameter(y,b.LINK_STATUS))throw new Error(b.getProgramInfoLog(y));let w={},x=b.getProgramParameter(y,b.ACTIVE_UNIFORMS);for(let S=0;S<x;S++){let B=b.getActiveUniform(y,S).name.replace("[0]","");w[B]=b.getUniformLocation(y,B)}return{prog:y,u:w}}function v(b,u,s,y){let w=[b],x=b;for(;x<b+u-.5;){let S=y&&x>=y.from&&x<y.to?y.cell:s;x=Math.min(b+u,x+S),w.push(x)}return w}function d(b,u,s,y,w=null){let[x,S,B,G]=b,oe=v(x,B,u,w&&{from:w.x0,to:w.x1,cell:w.cell}),D=v(S,G,u,w&&{from:w.y0,to:w.y1,cell:w.cell}),Q=oe.length-1,L=D.length-1,I=(Q+1)*(L+1),$=new Float32Array(I*2),H=new Float32Array(I*2);for(let K=0;K<=L;K++)for(let X=0;X<=Q;X++){let E=K*(Q+1)+X;$[E*2]=oe[X],$[E*2+1]=D[K],H[E*2]=(oe[X]-x)/B,H[E*2+1]=(D[K]-S)/G}let M=[],W=[],U=s.length/y,F=y===1?0:1;for(let K=0;K<L;K++)for(let X=0;X<Q;X++){let E=Math.floor(oe[X]-x)*F-2,Z=Math.ceil(oe[X+1]-x)*F+2,J=Math.floor(D[K]-S)*F-2,V=Math.ceil(D[K+1]-S)*F+2,ne=!1;for(let P=Math.max(0,J);P<Math.min(U,V)&&!ne;P+=1)for(let z=Math.max(0,E);z<Math.min(y,Z);z+=1)if(s[P*y+z]>3){ne=!0;break}if(!ne)continue;let se=K*(Q+1)+X,ce=se+1,j=se+Q+1,T=j+1;M.push(se,ce,j,ce,T,j),W.push(se,ce,se,j,ce,j),X===Q-1&&W.push(ce,T),K===L-1&&W.push(j,T)}return{rect:b,cols:Q,rows:L,rest:$,uv:H,pos:new Float32Array($),tris:new Uint32Array(M),lines:new Uint32Array(W)}}class h{constructor(u,{padTop:s=0,padSide:y=0,fit:w="contain"}={}){this.pad={top:s,side:y},this.fit=w;let x=u.getContext("webgl2",{premultipliedAlpha:!0,antialias:!0,alpha:!0,preserveDrawingBuffer:!0});if(!x)throw new Error("WebGL2 is not available");this.gl=x,this.canvas=u,this.main=g(x,o,l),this.line=g(x,m,c),this.layers=[],this.lighting=Wa,this.lightingStats={normalMs:0,computedLayers:0,cachedLayers:0},x.enable(x.BLEND),x.blendFunc(x.ONE,x.ONE_MINUS_SRC_ALPHA)}texture(u){let s=this.gl,y=s.createTexture();return s.bindTexture(s.TEXTURE_2D,y),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,u),s.generateMipmap(s.TEXTURE_2D),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),y}addLayer(u,s,y,w={}){let x=this.gl,S=x.createVertexArray();x.bindVertexArray(S);let B=x.createBuffer();x.bindBuffer(x.ARRAY_BUFFER,B),x.bufferData(x.ARRAY_BUFFER,y.pos,x.DYNAMIC_DRAW);for(let $ of[this.main,this.line]){let H=x.getAttribLocation($.prog,"aPos");x.enableVertexAttribArray(H),x.vertexAttribPointer(H,2,x.FLOAT,!1,0,0)}let G=x.createBuffer();x.bindBuffer(x.ARRAY_BUFFER,G),x.bufferData(x.ARRAY_BUFFER,y.uv,x.STATIC_DRAW);let oe=x.getAttribLocation(this.main.prog,"aUv");x.enableVertexAttribArray(oe),x.vertexAttribPointer(oe,2,x.FLOAT,!1,0,0);let D=x.createBuffer();x.bindBuffer(x.ELEMENT_ARRAY_BUFFER,D),x.bufferData(x.ELEMENT_ARRAY_BUFFER,y.tris,x.STATIC_DRAW),x.bindVertexArray(null);let Q=x.createBuffer();x.bindBuffer(x.ELEMENT_ARRAY_BUFFER,Q),x.bufferData(x.ELEMENT_ARRAY_BUFFER,y.lines,x.STATIC_DRAW);let L=w.face?1:0;w.eyeBall!==void 0&&(L=2+w.eyeBall),w.halfEye!==void 0&&(L=4+w.halfEye);let I={name:u,image:s,mesh:y,tex:this.texture(s),vao:S,posBuf:B,uvBuf:G,triBuf:D,lineBuf:Q,visible:!0,faceMode:L,color:w.color||[1,1,1,1]};return this.layers.push(I),I}destroy(){let u=this.gl;for(let s of this.layers){u.deleteTexture(s.tex),s.normal&&u.deleteTexture(s.normal),s.headBuf&&u.deleteBuffer(s.headBuf),u.deleteVertexArray(s.vao);for(let y of[s.posBuf,s.uvBuf,s.triBuf,s.lineBuf])u.deleteBuffer(y)}u.deleteProgram(this.main.prog),u.deleteProgram(this.line.prog),this.lit&&u.deleteProgram(this.lit.prog),this.shadow?.destroy(),this.layers.length=0}setLighting(u){if(this.lighting=gp({...Wa,...u})??Wa,!this.lighting.enabled)return;let s=this.gl;this.lit||(this.lit=g(s,f,p));for(let y of this.layers){if(y.normal||y.overlay)continue;let w=cp(y.image,y.mesh.rect,t,!/^(eye|mouth)/.test(y.name));this.lightingStats.normalMs+=w.ms,this.lightingStats[w.computed?"computedLayers":"cachedLayers"]++,y.normal=s.createTexture(),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,y.normal),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,w.width,w.height,0,s.RGBA,s.UNSIGNED_BYTE,w.data),s.generateMipmap(s.TEXTURE_2D),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE);let x=new Float32Array(y.mesh.rest.length/2);for(let S=0;S<x.length;S++)x[S]=e.headWeight(y.mesh.rest[S*2],y.mesh.rest[S*2+1]);y.headBuf=s.createBuffer(),s.bindVertexArray(y.vao),s.bindBuffer(s.ARRAY_BUFFER,y.headBuf),s.bufferData(s.ARRAY_BUFFER,x,s.STATIC_DRAW),s.enableVertexAttribArray(2),s.vertexAttribPointer(2,1,s.FLOAT,!1,0,0)}s.bindVertexArray(null),this.lighting.shadow&&!this.shadow&&(this.shadow=new Ur(s,g))}resize(){let u=this.canvas,s=Math.min(window.devicePixelRatio||1,2),y=Math.round(u.clientWidth*s),w=Math.round(u.clientHeight*s);(u.width!==y||u.height!==w)&&(u.width=y,u.height=w);let x=(this.fit==="cover"?Math.max:Math.min)(y/(a.w*(1+2*this.pad.side)),w/(a.h*(1+this.pad.top))),S=(y-a.w*x)/2,B=(w-a.h*x)/(this.fit==="cover"?2:1);this.scale=[2*x/y,-2*x/w],this.offset=[-1+2*S/y,1-2*B/w],this.pxScale=x,this.pxOff=[S,B]}draw(u){let s=this.gl;this.resize(),s.viewport(0,0,this.canvas.width,this.canvas.height),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT);let y=this.lighting.enabled,w=y&&this.lighting.shadow;w&&this.shadow.begin(this.canvas.width,this.canvas.height);let x=y?this.lit:this.main;if(this.current=x,s.useProgram(x.prog),y){let S=this.lighting;s.uniform1i(x.u.uNormal,1),s.uniform3f(x.u.uLight,S.x,S.y,S.z),s.uniform3f(x.u.uLightColor,(S.color>>16&255)/255,(S.color>>8&255)/255,(S.color&255)/255),s.uniform3f(x.u.uAmbientColor,(S.ambientColor>>16&255)/255,(S.ambientColor>>8&255)/255,(S.ambientColor&255)/255),s.uniform4f(x.u.uLighting,S.strength,S.intensity,S.ambient,S.reach),s.uniform4f(x.u.uSurface,S.softness,S.specular,S.rim,S.detail),s.uniform1f(x.u.uAspect,this.canvas.width/this.canvas.height),s.uniform1i(x.u.uCel,S.mode==="cel"?1:0),s.uniformMatrix3fv(x.u.uHeadRotation,!1,bp(u.angleX??0,u.angleY??0,u.angleZ??0,t.head.maxRoll))}s.uniform2fv(x.u.uScale,this.scale),s.uniform2fv(x.u.uOffset,this.offset),s.uniform1i(x.u.uTex,0),s.uniform4fv(x.u.uEyeBox,n.flatMap(S=>[S.x0,S.x1,0,0])),s.uniform1fv(x.u.uEyeTop,n.flatMap(S=>S.top)),s.uniform1fv(x.u.uEyeBot,n.flatMap(S=>S.bot)),s.uniform4fv(x.u.uEyeState,u.eyes),s.uniform4f(x.u.uMouth,r.cx,r.cy,r.angle,r.halfLen),s.uniform4f(x.u.uMouthState,u.mouthOpen,u.mouthForm,r.bow,0),s.uniform4f(x.u.uCheeks,i[0][0],i[0][1],i[1][0],i[1][1]),s.uniform1f(x.u.uCheek,u.cheek),s.activeTexture(s.TEXTURE0);for(let S of this.layers)!S.visible||S.overlay||this.drawLayer(S,S.alpha??1);if(this.original&&u.originalAlpha>0&&this.drawLayer(this.original,u.originalAlpha),w&&this.shadow.composite(this.lighting),u.showMesh){let S=this.line;s.useProgram(S.prog),s.uniform2fv(S.u.uScale,this.scale),s.uniform2fv(S.u.uOffset,this.offset);for(let B of this.layers)!B.visible||B.overlay||(s.bindVertexArray(B.vao),s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,B.lineBuf),s.uniform4fv(S.u.uColor,B.color),s.drawElements(s.LINES,B.mesh.lines.length,s.UNSIGNED_INT,0),s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,B.triBuf));u.joints?.length&&this.drawPoints(u.joints),s.bindVertexArray(null)}}drawLayer(u,s){let y=this.gl,w=this.current;y.useProgram(w.prog),y.bindVertexArray(u.vao),y.bindBuffer(y.ARRAY_BUFFER,u.posBuf),y.bufferSubData(y.ARRAY_BUFFER,0,u.mesh.pos),this.lighting.enabled&&(y.activeTexture(y.TEXTURE1),y.bindTexture(y.TEXTURE_2D,u.normal),y.activeTexture(y.TEXTURE0)),y.bindTexture(y.TEXTURE_2D,u.tex),y.uniform4fv(w.u.uRect,u.mesh.rect),y.uniform1i(w.u.uFace,u.faceMode),y.uniform1f(w.u.uAlpha,s),y.drawElements(y.TRIANGLES,u.mesh.tris.length,y.UNSIGNED_INT,0)}drawPoints(u){let s=this.gl,y=this.line;if(!this.pointBuf){this.pointBuf=s.createBuffer(),this.pointVao=s.createVertexArray(),s.bindVertexArray(this.pointVao),s.bindBuffer(s.ARRAY_BUFFER,this.pointBuf);let w=s.getAttribLocation(y.prog,"aPos");s.enableVertexAttribArray(w),s.vertexAttribPointer(w,2,s.FLOAT,!1,0,0)}s.bindVertexArray(this.pointVao),s.bindBuffer(s.ARRAY_BUFFER,this.pointBuf),s.bufferData(s.ARRAY_BUFFER,new Float32Array(u.flat()),s.DYNAMIC_DRAW),s.uniform4f(y.u.uColor,1,.85,.2,1),s.drawArrays(s.POINTS,0,u.length)}toImage(u,s){if(!this.pxOff)return null;let y=this.canvas.width/this.canvas.clientWidth;return[(u*y-this.pxOff[0])/this.pxScale,(s*y-this.pxOff[1])/this.pxScale]}}return{Renderer:h,buildGrid:d}}function vp(e,t){let{applyHead:a,applyBody:n,TASSELS:r,tasselAnchor:i}=e,o=(t.strands??[]).map(s=>{if(s.nodes.length===4)return s;let y=Array.from({length:4},(w,x)=>{let S=x/3*(s.nodes.length-1),B=Math.min(s.nodes.length-2,Math.floor(S)),G=S-B;return[0,1].map(oe=>s.nodes[B][oe]+(s.nodes[B+1][oe]-s.nodes[B][oe])*G)});return{...s,nodes:y}}),l=[0,300,200,140],f=.9,p=7,m={stiff:1.7,damp:1.6,couple:.85,reach:.9,bind:4},c=Math.min(6,o.filter(s=>s.name.startsWith("bang")).length),g={freq:.7,zeta:.22,hang:.85,inertia:.32,wind:.03,max:.55,smooth:6},v=(s,y)=>[s[0]*Math.cos(y)-s[1]*Math.sin(y),s[0]*Math.sin(y)+s[1]*Math.cos(y)],d=(s,y)=>{let w=Math.hypot(s[0],s[1]);if(w<1e-6)return s;let x=y*Math.tanh(w/y)/w;return[s[0]*x,s[1]*x]},h=Object.fromEntries(Object.entries(t.buns??{}).map(([s,y])=>[s,{at:[y.cx,y.cy],k:260,c:11,hang:3,max:4}])),b=(s,y)=>{let w=Math.hypot(s[0],s[1]);w>y&&(s[0]*=y/w,s[1]*=y/w)};class u{constructor(){this.gain=1,this.out={gain:1,bunL:[0,0],bunR:[0,0]},this.hair={};for(let y of Object.keys(h))this.hair[y]={p:null,v:[0,0]},this.out[y]=[0,0];this.strands=o.map(()=>({p:null,v:[[0,0],[0,0],[0,0],[0,0]]})),this.out.strands=o.map(()=>[[0,0],[0,0],[0,0],[0,0]]),this.chains=r.map(y=>{let w=y.tip[0]-y.pivot[0],x=y.tip[1]-y.pivot[1],S=Math.hypot(w,x),B=[w/S,x/S];return{t:y,dir:B,L1:S*y.split,L2:S*(1-y.split),pts:null,prev:null,phi:[0,0],anchor:[0,0]}}),this.time=0}hairAnchor(y,w){let x=[y[0],y[1]];return a(x,1,w),n(x,y[1],w),x}step(y,w){e.stepBody?.(y,w);let x=Math.max(1,Math.ceil(w/(1/240))),S=Math.min(w,.05)/x,B=-y.angleZ/30*t.head.maxRoll-y.bodyAngleZ/10*t.body.maxRoll,G=this.gain;o.forEach((D,Q)=>{let L=this.strands[Q],I=this.out.strands[Q],$=D.nodes.map(M=>this.hairAnchor(M,y));L.p||(L.p=$.map(M=>[...M]));let H=Q*1.7;for(let M=0;M<x;M++){let W=this.time+M*S;for(let U=1;U<4;U++){let F=Math.hypot(D.nodes[U][0]-D.nodes[0][0],D.nodes[U][1]-D.nodes[0][1]),K=(Math.sin(W*1.3)*.5+Math.sin(W*3.1)*.3+Math.sin(W*4.7+H)*.2)*D.max*.1*U/3,X=[L.p[U-1][0]-$[U-1][0],L.p[U-1][1]-$[U-1][1]],E=$[U][0]+X[0]*f*m.couple-Math.sin(B)*F*.12+K,Z=$[U][1]+X[1]*f*m.couple,J=l[U]*D.k*m.stiff/Math.max(.35,G),V=p*m.damp*Math.sqrt(m.stiff)/Math.max(.5,Math.sqrt(G)),ne=L.v[U],se=L.p[U];ne[0]+=(J*(E-se[0])-V*ne[0])*S,ne[1]+=(J*(Z-se[1])-V*ne[1])*S,se[0]+=ne[0]*S,se[1]+=ne[1]*S}L.p[0]=[...$[0]]}for(let M=0;M<4;M++){let W=[L.p[M][0]-$[M][0],L.p[M][1]-$[M][1]];I[M]=d(W,Math.max(.5,D.max*m.reach*Math.max(1,G)*M/3))}});for(let[D,Q]of Object.entries(h)){let L=this.hair[D],I=this.hairAnchor(Q.at,y),$=Math.sin(this.time*1.3+Q.at[0]*.01)*.6+Math.sin(this.time*2.9+Q.at[1]*.02)*.4,H=I[0]-Math.sin(B)*Q.hang+$*Q.max*.12,M=I[1];L.p||(L.p=[H,M]);let W=Q.k/Math.max(.35,G),U=Q.c/Math.max(.5,Math.sqrt(G));for(let K=0;K<x;K++)L.v[0]+=(W*(H-L.p[0])-U*L.v[0])*S,L.v[1]+=(W*(M-L.p[1])-U*L.v[1])*S,L.p[0]+=L.v[0]*S,L.p[1]+=L.v[1]*S;let F=[L.p[0]-I[0],L.p[1]-I[1]];b(F,Q.max*Math.max(1,G)),this.out[D]=F}this.out.gain=1;let oe=this.out.strands;for(let D=0;D<m.bind;D++)for(let Q=1;Q<4;Q++){let L=oe.slice(0,c).map(I=>[...I[Q]]);for(let I=0;I<c;I++){let $=L[Math.max(0,I-1)],H=L[Math.min(c-1,I+1)];for(let M of[0,1])oe[I][Q][M]=L[I][M]*.5+($[M]+H[M])*.25}}for(let D of this.chains){let Q=i(D.t,y,this.out,[0,0]);D.st||(D.st={th:[0,0],w:[0,0],pos:[...Q],vel:[0,0],acc:[0,0]});let L=D.st,I=g,$=[(Q[0]-L.pos[0])/Math.max(w,.001),(Q[1]-L.pos[1])/Math.max(w,.001)],H=1-Math.exp(-w*I.smooth),M=[($[0]-L.vel[0])/Math.max(w,.001),($[1]-L.vel[1])/Math.max(w,.001)];L.acc=[L.acc[0]+(M[0]-L.acc[0])*H,L.acc[1]+(M[1]-L.acc[1])*H],L.vel=[L.vel[0]+($[0]-L.vel[0])*H,L.vel[1]+($[1]-L.vel[1])*H],L.pos=[...Q];let W=[-D.dir[1],D.dir[0]],U=-(L.acc[0]*W[0]+L.acc[1]*W[1])/(D.L1+D.L2)*I.inertia,F=(Math.sin(this.time*.9+D.t.pivot[0])*.6+Math.sin(this.time*.37+D.t.pivot[1])*.4)*I.wind,K=-B*I.hang+F,X=2*Math.PI*I.freq/Math.sqrt(Math.max(.4,G)),E=X*1.35;for(let ne=0;ne<x;ne++){let se=-X*X*(L.th[0]-K)-2*I.zeta*X*L.w[0]+U;L.w[0]+=se*S,L.th[0]+=L.w[0]*S;let ce=-E*E*(L.th[1]-L.th[0])-2*I.zeta*E*L.w[1]+U*.4+se*.5;L.w[1]+=ce*S,L.th[1]+=L.w[1]*S}L.th[0]=Math.max(-.55,Math.min(I.max,L.th[0])),L.th[1]=Math.max(-.55*1.4,Math.min(I.max*1.4,L.th[1])),D.phi=[L.th[0],L.th[1]];let Z=v(D.dir,L.th[0]),J=v(D.dir,L.th[1]),V=[Q[0]+Z[0]*D.L1,Q[1]+Z[1]*D.L1];D.pts=[[...Q],V,[V[0]+J[0]*D.L2,V[1]+J[1]*D.L2]],D.anchor=Q}return this.time+=w,this.out}}return{Physics:u}}var ls=(e,t)=>e.reduce((a,n,r)=>a+n*t[r],0);function xp(e,t){let a=t.length,n=Array.from({length:a},()=>Array(a).fill(0));for(let o=0;o<a;o++)for(let l=0;l<=o;l++){let f=e[o][l];for(let p=0;p<l;p++)f-=n[o][p]*n[l][p];n[o][l]=o===l?Math.sqrt(Math.max(1e-18,f)):f/n[l][l]}let r=[],i=[];for(let o=0;o<a;o++)r[o]=(t[o]-ls(n[o].slice(0,o),r))/n[o][o];for(let o=a-1;o>=0;o--){let l=r[o];for(let f=o+1;f<a;f++)l-=n[f][o]*i[f];i[o]=l/n[o][o]}return i}function wp(e){let t=e.map(r=>[...r]),a=t.length,n=t.map((r,i)=>t.map((o,l)=>+(i===l)));for(let r=0;r<100*a*a;r++){let i=0,o=1,l=0;for(let d=0;d<a;d++)for(let h=d+1;h<a;h++)Math.abs(t[d][h])>l&&(l=Math.abs(t[d][h]),i=d,o=h);if(l<1e-12)break;let f=.5*Math.atan2(2*t[i][o],t[o][o]-t[i][i]),p=Math.cos(f),m=Math.sin(f),c=t[i][i],g=t[o][o],v=t[i][o];for(let d=0;d<a;d++)if(d!==i&&d!==o){let h=t[d][i],b=t[d][o];t[d][i]=t[i][d]=p*h-m*b,t[d][o]=t[o][d]=m*h+p*b}t[i][i]=p*p*c-2*m*p*v+m*m*g,t[o][o]=m*m*c+2*m*p*v+p*p*g,t[i][o]=t[o][i]=0;for(let d=0;d<a;d++){let h=n[d][i],b=n[d][o];n[d][i]=p*h-m*b,n[d][o]=m*h+p*b}}return{values:t.map((r,i)=>r[i]),vectors:n}}function kp(e,t,a,n=1){let r=e.map((c,g)=>e.slice(g).reduce((v,d)=>v+d,0)),i=e.map((c,g)=>e.map((v,d)=>r[Math.max(g,d)]*c*v)),o=e.map((c,g)=>t*r[g]*c),l=o.map(Math.sqrt),f=wp(i.map((c,g)=>c.map((v,d)=>v/l[g]/l[d]))),p=f.values.indexOf(Math.max(...f.values)),m=e.map((c,g)=>e.map((v,d)=>l[g]*l[d]*f.values.reduce((h,b,u)=>h+f.vectors[g][u]*f.vectors[d][u]*2*a*Math.sqrt(b)*(u===p?1:n),0)));return{lengths:e,mass:r,coefficient:i,stiffness:o,damping:m,frequencies:f.values.map(c=>1/Math.sqrt(c)/(2*Math.PI)).sort((c,g)=>c-g),angles:e.map(()=>0),velocities:e.map(()=>0)}}function Fr(e,t=e.angles,a=e.velocities){let n=e.stiffness.reduce((r,i,o)=>r+i*(1-Math.cos(t[o])),0);for(let r=0;r<t.length;r++)for(let i=0;i<t.length;i++)n+=.5*e.coefficient[r][i]*Math.cos(t[r]-t[i])*a[r]*a[i];return n}function Mp(e,t,a=0,n=1){let r=e.angles,i=e.velocities,o=e.coefficient.map((m,c)=>m.map((g,v)=>g*Math.cos(r[c]-r[v]))),l=r.map((m,c)=>ls(o[c],i)+t*(-e.stiffness[c]*n*Math.sin(m)-a*e.mass[c]*e.lengths[c]*Math.cos(m)-e.coefficient[c].reduce((g,v,d)=>g+v*Math.sin(m-r[d])*i[d]*i[d],0))),f=xp(o.map((m,c)=>m.map((g,v)=>g+t*e.damping[c][v])),l),p=r.map((m,c)=>m+t*f[c]);if(a===0&&n===1){let m=Fr(e),c=Fr(e,p,f.map(()=>0)),g=Fr(e,p,f);if(g>m)if(c>m)p=[...r],f=i.map(v=>v*.999);else{let v=Math.sqrt(Math.max(0,(m-c)/Math.max(1e-30,g-c)));f=f.map(d=>d*v)}}e.angles=p,e.velocities=f}var ps=Object.freeze({responseGain:1,swing:1,stiffness:1,damping:1,follow:.85,cohesion:3,wind:.05,max:20}),cs=Object.freeze({tierGain:1,highModeDamping:1});function Sp(e){if(!e||typeof e!="object"||Array.isArray(e))throw new TypeError("Expected cloth tuning");for(let[t,a]of Object.entries(e)){if(!Object.hasOwn(ps,t)&&!Object.hasOwn(cs,t))throw new RangeError(`Unknown cloth tuning: ${t}`);if(typeof a!="number"||!Number.isFinite(a))throw new RangeError(`${t}: expected a finite number`);if(["tierGain","highModeDamping","responseGain","swing","stiffness","damping","max"].includes(t)&&a<=0)throw new RangeError(`${t}: must be positive`);if(["follow","wind"].includes(t)&&(a<0||t==="follow"&&a>1))throw new RangeError(`${t}: out of range`);if(t==="cohesion"&&(!Number.isInteger(a)||a<0||a>8))throw new RangeError("cohesion: expected an integer from 0 to 8")}}function Xo(e,t){let a=[0];for(let r=1;r<e.length;r++)a.push(a[r-1]+Math.hypot(e[r][0]-e[r-1][0],e[r][1]-e[r-1][1]));let n=a.at(-1);return Array.from({length:t},(r,i)=>{let o=n*i/(t-1),l=1;for(;l<e.length-1&&a[l]<o;)l++;let f=(o-a[l-1])/Math.max(1e-9,a[l]-a[l-1]);return[0,1].map(p=>e[l-1][p]+(e[l][p]-e[l-1][p])*f)})}function Ap(e,t){let{baseWeights:a,deformBase:n}=e,r={bounceHz:2.6,zeta:.25},i=t.legs?.8/((Math.hypot(...t.legs.left.ankle.map((g,v)=>g-t.legs.left.hip[v]))+Math.hypot(...t.legs.right.ankle.map((g,v)=>g-t.legs.right.hip[v])))/2):1.6/t.image.height,o=.8,l=(t.cloth??[]).map(g=>{let v=is(g),d=v.custom?v.cols:g.columns??8,h=v.custom?v.rows:g.rows??5,b=Xo(g.waist,d),u=Xo(g.hem,d),s=new Float64Array(h*d*2);for(let w=0;w<h;w++)for(let x=0;x<d;x++){let S=w/(h-1),B=(w*d+x)*2;s[B]=b[x][0]+(u[x][0]-b[x][0])*S,s[B+1]=b[x][1]+(u[x][1]-b[x][1])*S}v.custom&&s.set(v.rest);let y=Array.from({length:d},(w,x)=>{let S=x*2,B=((h-1)*d+x)*2;return!v.custom&&Math.hypot(s[B]-s[S],s[B+1]-s[S+1])<=1});return{grid:v,pinned:y,pendulums:[],systemKey:null,c:g,gravity:9.80665/(g.scale===void 0?i:g.scale/1e3),tuning:Object.fromEntries(Object.entries({...ps,...cs}).map(([w,x])=>[w,g[w]??x])),cols:d,rows:h,rest:s,top:v.custom?v.top:b,weights:(v.custom?v.top:b).map(([w,x])=>a(w,x,0)),target:new Float64Array(s.length),previous:null,pivotVelocity:new Float64Array(d*2),angle:new Float64Array(d),angularVelocity:new Float64Array(d),lowerAngle:new Float64Array(d),lowerAngularVelocity:new Float64Array(d),bounce:new Float64Array(d),bounceVelocity:new Float64Array(d),out:Float64Array.from(s),physicalOut:Float64Array.from(s),parent:null,parentLoc:null,meshes:[]}}),f=Object.fromEntries(l.map(g=>[g.c.name,g]));function p(g,v,d){let h=g.grid.custom||g.pinned.some(Boolean),b=null;for(let u=0;u<g.rows-1;u++)for(let s=0;s<g.cols-1;s++){let y=[(u*g.cols+s)*2,(u*g.cols+s+1)*2,((u+1)*g.cols+s+1)*2,((u+1)*g.cols+s)*2],[w,x,S,B,G,oe,D,Q]=y.flatMap(H=>[g.rest[H],g.rest[H+1]]),L=.5,I=.5;for(let H=0;H<10;H++){let M=w*(1-L)*(1-I)+S*L*(1-I)+G*L*I+D*(1-L)*I-v,W=x*(1-L)*(1-I)+B*L*(1-I)+oe*L*I+Q*(1-L)*I-d,U=(S-w)*(1-I)+(G-D)*I,F=(B-x)*(1-I)+(oe-Q)*I,K=(D-w)*(1-L)+(G-S)*L,X=(Q-x)*(1-L)+(oe-B)*L,E=U*X-F*K;if(Math.abs(E)<1e-9)break;L-=(M*X-W*K)/E,I-=(U*W-F*M)/E}let $=Math.max(0,-L,L-1)+Math.max(0,-I,I-1);if(h){let H=Math.max(0,Math.min(1,L)),M=Math.max(0,Math.min(1,I)),W=w*(1-H)*(1-M)+S*H*(1-M)+G*H*M+D*(1-H)*M,U=x*(1-H)*(1-M)+B*H*(1-M)+oe*H*M+Q*(1-H)*M;$=Math.hypot(W-v,U-d)}(!b||$<b.miss)&&(b={q:y,s:L,t:I,miss:$})}if(b.s=Math.min(h?1:4,Math.max(h?0:-3,b.s)),b.t=Math.min(h?1:4,Math.max(h?0:-3,b.t)),h){let u=[0,0];m(g.rest,b,u),b.offset=[v-u[0],d-u[1]]}return b}function m(g,v,d){let{q:h,s:b,t:u}=v,s=[(1-b)*(1-u),b*(1-u),b*u,(1-b)*u];d[0]=v.offset?.[0]??0,d[1]=v.offset?.[1]??0;for(let y=0;y<4;y++)d[0]+=g[h[y]]*s[y],d[1]+=g[h[y]+1]*s[y];return d}for(let g of l)g.c.parent&&(g.parent=f[g.c.parent],g.parentLoc=g.top.map(([v,d])=>p(g.parent,v,d)));class c{constructor(){this.gain=1,this.time=0}setTuning(v,d){if(Sp(d),v!==null&&!Object.hasOwn(f,v))throw new RangeError(`Unknown cloth: ${v}`);for(let h of l)(v===null||h.c.name===v)&&Object.assign(h.tuning,d)}attach(v,d){let h=f[v],b=[];for(let u=0;u<d.rest.length;u+=2)b.push(p(h,d.rest[u],d.rest[u+1]));h.meshes.push({mesh:d,locs:b})}step(v,d,h){if(d<0)return;let b=Math.min(d,.05),u=Math.max(1,Math.ceil(b*240)),s=b/u,y=[0,0];for(let w of l){let{cols:x,rows:S,rest:B,target:G,out:oe,angle:D,angularVelocity:Q,lowerAngle:L,lowerAngularVelocity:I,bounce:$,bounceVelocity:H}=w,{stiffness:M,damping:W,max:U,swing:F,follow:K,cohesion:X,wind:E,responseGain:Z,tierGain:J,highModeDamping:V}=w.tuning,ne=this.gain*(Z??1),se=new Float64Array(x*2),ce=new Float64Array(x*2),j=new Float64Array(x*2);for(let R=0;R<x;R++){w.parent?m(w.parent.physicalOut,w.parentLoc[R],y):n(w.top[R][0],w.top[R][1],w.weights[R],v,h,y),se[R*2]=y[0],se[R*2+1]=y[1],w.parent&&m(w.parent.out,w.parentLoc[R],y),ce[R*2]=y[0],ce[R*2+1]=y[1];for(let q=0;q<2;q++){let A=R*2+q,k=w.previous&&b>0?(se[A]-w.previous[A])/b:0;j[A]=b>0?(k-w.pivotVelocity[A])/b:0,w.pivotVelocity[A]=k}for(let q=0;q<S;q++){let A=(q*x+R)*2;G[A]=B[A]+y[0]-w.top[R][0],G[A+1]=B[A+1]+y[1]-w.top[R][1]}}w.previous=se;let T=F*Math.sqrt(M),P=2*Math.PI*r.bounceHz;if(w.grid.custom){let R=`${T}:${W}:${V}`;if(w.systemKey!==R){let ee=w.pendulums;w.pendulums=w.grid.lengths.map((_,O)=>{let te=w.grid.joints[O],ie=kp(te.slice(1).map((pe,be)=>(pe-te[be])*_*o),w.gravity*T**2,r.zeta*W,V);return ee[O]&&(ie.angles=ee[O].angles,ie.velocities=ee[O].velocities),ie}),w.systemKey=R}let q=Math.max(...w.pendulums.flatMap(ee=>ee.frequencies)),A=Math.max(u,Math.ceil(b*q*32)),k=b/A;for(let ee=0;ee<A;ee++){let _=this.time+(ee+1)*k,O=(Math.sin(_*1.1)*.6+Math.sin(_*2.3)*.4)*U*E;for(let te=0;te<x;te++){let ie=j[te*2+1],pe=Math.max(w.gravity*.1,w.gravity-ie),be=Math.max(-8*w.gravity,Math.min(8*w.gravity,j[te*2]))-pe*O/w.grid.lengths[te];Mp(w.pendulums[te],k,be,pe/w.gravity),H[te]+=(-(P**2)*$[te]-2*P*H[te]-ie*.15)*k,$[te]+=H[te]*k}}for(let ee=0;b>0&&ee<X;ee++)for(let _ of["angles","velocities"]){let O=w.pendulums.map(te=>[...te[_]]);w.pendulums.forEach((te,ie)=>{te[_]=O[ie].map((pe,be)=>.5*pe+.25*(O[Math.max(0,ie-1)][be]+O[Math.min(x-1,ie+1)][be]))})}let Y=(ee,_,O,te=1)=>{for(let ie=0;ie<x;ie++){let pe=w.grid.joints[ie],be=w.grid.seams[ie],ye=w.grid.lengths[ie],xe=U*.1*Math.tanh($[ie]*O/(U*.1)),ve=2*Math.asin(Math.min(.95,(U-Math.abs(xe))/(2*ye))),We=w.pendulums[ie].angles[0],Te=w.pendulums[ie].angles.map(ue=>{let Le=te===1?ue:We+(ue-We)*te;return ve*Math.tanh(Le*O/ve)}),re=[Array.from(_.slice(ie*2,ie*2+2))];for(let ue=0;ue<Te.length;ue++){let Le=Ta(be,pe[ue]),Me=Ta(be,pe[ue+1]),je=Me[0]-Le[0],He=Me[1]-Le[1],ze=Te[ue];re.push([re[ue][0]+je*Math.cos(ze)+He*Math.sin(ze),re[ue][1]-je*Math.sin(ze)+He*Math.cos(ze)])}for(let ue=0;ue<S;ue++){let Le=w.grid.fractions[ie][ue],Me=0;for(;Me<Te.length-1&&Le>pe[Me+1]+1e-9;)Me++;let je=Ta(be,pe[Me]),He=Ta(be,Le),ze=(Le-pe[Me])/(pe[Me+1]-pe[Me]),tt=Te[Me]*(1-.1*(1-K)*(1-ze)),nt=He[0]-je[0],At=He[1]-je[1],rt=(ue*x+ie)*2;ee[rt]=re[Me][0]+nt*Math.cos(tt)+At*Math.sin(tt),ee[rt+1]=re[Me][1]-nt*Math.sin(tt)+At*Math.cos(tt)+xe*Le}}};Y(w.physicalOut,se,1),Y(oe,ce,ne,J);continue}for(let R=0;R<u;R++){let q=this.time+(R+1)*s,A=(Math.sin(q*1.1)*.6+Math.sin(q*2.3)*.4)*U*E;for(let k=0;k<x;k++){if(w.pinned[k])continue;let Y=k*2,ee=((S-1)*x+k)*2,_=Math.max(1,Math.hypot(B[ee]-B[Y],B[ee+1]-B[Y+1])),O=Math.max(w.gravity*.1,w.gravity-j[Y+1]),te=o*_/2,ie=O/te*T*T,pe=Math.sqrt(ie),be=r.zeta*W,ye=pe*Math.sqrt(2-Math.SQRT2),xe=pe*Math.sqrt(2+Math.SQRT2),ve=2*be*ye*xe/(ye+xe),We=2*be/(ye+xe),Te=D[k]-L[k],re=Math.cos(Te),ue=Math.sin(Te),Le=Q[k],Me=I[k],je=(Math.max(-8*w.gravity,Math.min(8*w.gravity,j[Y]))-O*A/_)/te,He=ve*(2*Le+re*Me)+We*2*ie*Le,ze=ve*(re*Le+Me)+We*ie*Me,tt=-2*ie*Math.sin(D[k])-ue*Me*Me-2*je*Math.cos(D[k])-He,nt=-ie*Math.sin(L[k])+ue*Le*Le-je*Math.cos(L[k])-ze,At=2-re*re;Q[k]+=(tt-re*nt)/At*s,I[k]+=(2*nt-re*tt)/At*s,D[k]+=Q[k]*s,L[k]+=I[k]*s,H[k]+=(-P*P*$[k]-2*P*H[k]-j[Y+1]*.15)*s,$[k]+=H[k]*s}}for(let R=0;b>0&&R<X;R++)for(let q of[D,Q,L,I]){let A=q.slice();for(let k=0;k<x;k++)q[k]=w.pinned[k]?0:A[k]*.5+(A[Math.max(0,k-1)]+A[Math.min(x-1,k+1)])*.25}let z=(R,q,A)=>{for(let k=0;k<x;k++){let Y=k*2,ee=((S-1)*x+k)*2;if(w.pinned[k]){for(let Te=0;Te<S;Te++){let re=(Te*x+k)*2;R[re]=B[re]+q[Y]-B[Y],R[re+1]=B[re+1]+q[Y+1]-B[Y+1]}continue}let _=Math.max(1,Math.hypot(B[ee]-B[Y],B[ee+1]-B[Y+1])),O=U*.1*Math.tanh($[k]*A/(U*.1)),te=2*Math.asin(Math.min(.95,(U-Math.abs(O))/(2*_))),ie=te*Math.tanh(D[k]*A/te),pe=te*Math.tanh(L[k]*A/te),be=.1*(1-K),ye=(B[ee]-B[Y])/2,xe=(B[ee+1]-B[Y+1])/2,ve=q[Y]+ye*Math.cos(ie)+xe*Math.sin(ie),We=q[Y+1]-ye*Math.sin(ie)+xe*Math.cos(ie);for(let Te=0;Te<S;Te++){let re=Te/(S-1),ue=(Te*x+k)*2,Le=re<=.5,Me=Le?re*2:(re-.5)*2,je=(Le?ie:pe)*(1-be+be*Me),He=Math.cos(je),ze=Math.sin(je),tt=ye*Me,nt=xe*Me;R[ue]=(Le?q[Y]:ve)+tt*He+nt*ze,R[ue+1]=(Le?q[Y+1]:We)-tt*ze+nt*He+O*re}}};z(w.physicalOut,se,1),z(oe,ce,ne)}this.time+=b}deform(){let v=[0,0];for(let d of l)for(let{mesh:h,locs:b}of d.meshes)for(let u=0;u<b.length;u++)m(d.out,b[u],v),h.pos[u*2]=v[0],h.pos[u*2+1]=v[1]}get grids(){return l.map(v=>({name:v.c.name,cols:v.cols,rows:v.rows,nodes:v.out}))}}return{Cloth:c,garments:l}}function Ep(e,t){let{baseWeights:a,deformBase:n,MOUTH:r}=e,i=(x,S,B)=>{let G=Math.min(1,Math.max(0,(B-x)/(S-x)));return G*G*(3-2*G)},o=t.mouth.area,l={a:{sprite:"mouth_a",ref:.9,width:1},aHalf:{sprite:"mouth_a_half",ref:.55,width:1},i:{sprite:"mouth_i",ref:.55,width:1},e:{sprite:"mouth_a_half",ref:.65,width:1.06},o:{sprite:"mouth_o",ref:.75,width:1},u:{sprite:"mouth_o",ref:.75,width:.78}},f=.16,p=["angry","sad"];function m(x,S){let B=(D,Q,L)=>D>=Q-(S?.07:0)&&D<L+(S?.07:0),G=[["i",-9,-.55],["e",-.55,-.2],["a",-.2,.35],["o",.35,.75],["u",.75,9]],oe=S&&G.find(D=>D[0]===S||S==="aHalf"&&D[0]==="a");return oe&&B(x,oe[1],oe[2])?oe[0]:G.find(D=>x>=D[1]&&x<D[2])[0]}let c=.75,g=.3,v=.06,d=["sad","surprise"];function h(x,S,B=null){return B&&x>=g?B:x>=c?null:x<g?S>=.5?"eyes_smile":"eyes_closed":"eyes_half"}function b(x,S,B=null){if(x<f)return null;let G=m(S,B);return G==="a"?x>=.6?"a":"aHalf":G}function u(x){return r.cy+(x-r.cx)*Math.tan(r.angle)}function s(){return o.cx}function y(x,S){let B=Math.cos(-o.angle),G=Math.sin(-o.angle),oe=x-o.cx,D=S-o.cy,Q=(oe*B-D*G)/o.rx,L=(oe*G+D*B)/o.ry;return 1-i(.55,.95,Math.hypot(Q,L))}function w(x,S,B,G,oe){let D={},Q=E=>E.startsWith("eyes_closed")||E.startsWith("eyes_smile"),L=E=>p.some(Z=>E===`mouth_${Z}`),I=E=>Q(E)?1:E.startsWith("eyes_")?0:L(E)?2:3,$=Object.entries(S.layers).sort((E,Z)=>I(E[0])-I(Z[0]));for(let[E,Z]of $){let J=G(Z,t.mesh.spriteCell,oe(B[E]),B[E].width),V=[],ne=[];for(let j=0;j<J.rest.length/2;j++){let T=J.rest[j*2],P=J.rest[j*2+1];V.push(a(T,P,0)),ne.push(E.startsWith("mouth")?y(T,P):0)}let se=E==="eyes_half_0"?0:E==="eyes_half_1"?1:void 0,ce=x.addLayer(E,B[E],J,{color:[.4,1,.8,.6],halfEye:se});ce.visible=!1,D[E]={mesh:J,W:V,inner:ne,layer:ce}}let H=[0,1].map(E=>!!(D[`eyes_closed_${E}`]&&D[`eyes_half_${E}`])),M=Object.values(l).some(E=>D[E.sprite]),W=(E,Z)=>(E==="eyes_smile"&&!D[`eyes_smile_${Z}`]&&(E="eyes_closed"),E==="open"||D[`${E}_${Z}`]?E:"open"),U=[0,0],F=null,K=[0,1].map(()=>({cur:"open",prev:"open",t:1}));function X(E,Z,J,V,ne=1){let se=E.mesh.rest,ce=E.mesh.pos;for(let j=0;j<E.W.length;j++){let T=se[j*2],P=se[j*2+1],z=E.inner[j];if(z>0){let R=u(T);P=R+(P-R)*(1+(V-1)*z),T=s()+(T-s())*(1+(ne-1)*z)}n(T,P,E.W[j],Z,J,U),ce[j*2]=U[0],ce[j*2+1]=U[1]}}return{update(E,Z,J=1/60,V=null){for(let P of Object.values(D))P.layer.visible=!1;let ne=[!1,!1];[[E.eyeROpen,E.eyeSmile],[E.eyeLOpen,E.eyeSmileL??E.eyeSmile]].forEach(([P,z],R)=>{let q=K[R],A=d.includes(V)&&D[`eyes_${V}_${R}`]?`eyes_${V}`:null,k=W(h(P,z,A)??"open",R);k!==q.cur&&(q.prev=q.cur,q.cur=k,q.t=0),q.t=J>0?Math.min(1,q.t+J/v):1;let Y=i(0,1,q.t),ee=(O,te)=>{if(O==="open"||te<=.001)return;let ie=D[`${O}_${R}`];ie&&(ie.layer.visible=!0,ie.layer.alpha=te,X(ie,E,Z,1))},_=O=>O==="open"?-1:Q(O)?1:0;q.t>=1?ee(q.cur,1):_(q.cur)>_(q.prev)?(ee(q.prev,1),ee(q.cur,Y)):(ee(q.cur,1),ee(q.prev,1-Y)),ne[R]=q.cur!=="open"&&Y>=.999});let se=b(E.mouthOpen,E.mouthForm,F);F=se;let ce=se&&l[se],j=ce&&D[ce.sprite],T=p.includes(V)&&D[`mouth_${V}`];if(T&&(!j||E.mouthOpen<f+.04)&&(T.layer.visible=!0,T.layer.alpha=1,X(T,E,Z,1)),j){j.layer.visible=!0,j.layer.alpha=i(f,f+.04,E.mouthOpen);let P=Math.min(1.1,Math.max(.5,E.mouthOpen/ce.ref));X(j,E,Z,P,ce.width)}return{eyes:ne,mouth:se,mouthDrawn:M&&(!ce||!!j)}},eyesDrawn:H}}return{createSprites:w,mouthShape:b,eyeSprite:h}}var Go={angry:"angry",angryTalk:"angry",sad:"sad",sadTalk:"sad",surprise:"surprise",surprisedTalk:"surprise"};function Tp(e,t){return e&&e!=="neutral"?Go[e]??null:(t&&Go[t])??null}function Lp(e,t,a,n=6){let r=t,i=a,o=-1,l=-1;for(let m=0;m<a;m++){let c=m*t;for(let g=0;g<t;g++)e[c+g]>3&&(g<r&&(r=g),g>o&&(o=g),m<i&&(i=m),m>l&&(l=m))}if(o<0)return null;let f=Math.max(0,r-n),p=Math.max(0,i-n);return[f,p,Math.min(t,o+1+n)-f,Math.min(a,l+1+n)-p]}function _p(e,t,a,n,r,i,o=16,l,f,p){let m=new Map;for(let c of t.overlays){let g=a[c.name];if(l!==void 0&&g.width!==l||f!==void 0&&g.height!==f)throw new Error(`overlay ${c.name}: image size does not match base.png`);let v=r(g),d=Lp(v,g.width,g.height);if(!d)continue;let[h,b,u,s]=d,y=new Uint8Array(u*s);for(let B=0;B<s;B++)y.set(v.subarray((b+B)*g.width+h,(b+B)*g.width+h+u),B*u);let w=n(d,o,y,u),x=[];for(let B=0;B<w.rest.length;B+=2){let G=i(w.rest[B],w.rest[B+1],0);x.push({...G,brow:0,jaw:0})}let S=e.addLayer(`overlay_${c.name}`,p(g,d),w);S.visible=!1,m.set(c.name,{mesh:w,weights:x,layer:S})}return{set(c){let g=new Set(c);for(let[v,d]of m)d.layer.visible=g.has(v)},update(c,g,v,d){for(let{mesh:h,weights:b,layer:u}of m.values())if(u.visible)for(let s=0;s<b.length;s++)v(h.rest[s*2],h.rest[s*2+1],b[s],c,g,d),h.pos[s*2]=d[0],h.pos[s*2+1]=d[1]}}}function Kr(e){if(!e||typeof e!="object"||Array.isArray(e))throw new TypeError("lipSync: expected an object");let t=e,a={};for(let n of["granularity","openness","closeSpeed"]){let r=t[n];if(r!==void 0){if(typeof r!="number"||!Number.isFinite(r)||r<0||r>1)throw new RangeError(`lipSync.${n}: expected 0\u20131`);a[n]=r}}if(t.preset!==void 0){if(!["calm","default","lively","subtle","big","custom"].includes(t.preset))throw new RangeError("lipSync.preset: expected calm, default, lively, subtle, big or custom");a.preset=t.preset}return a}function Wo(e={},t={granularity:.5,openness:.5,closeSpeed:.5}){let a=Kr(e);return{granularity:a.granularity??t.granularity,openness:a.openness??t.openness,closeSpeed:a.closeSpeed??t.closeSpeed}}var ba=(e,t,a,n)=>e===.5?a:e<.5?t+(a-t)*e*2:a+(n-a)*(e-.5)*2;function Vo(e){return{arm:ba(e.granularity,.2,.6,.9),trigger:ba(e.granularity,.65,.8,.95),relax:ba(e.granularity,1.5,5,12),range:ba(e.granularity,.7,.3,.05),risePower:ba(e.granularity,.05,.3,.8),openness:ba(e.openness,.55,1,1.25),audioRelease:ba(e.closeSpeed,6,32,45),kanaRelease:ba(e.closeSpeed,6,22,45)}}var Cp=new Set(["angleX","angleY","angleZ","bodyAngleX","bodyAngleZ","armAngle","handAngle","gazeX","gazeY"]),Jr={nod:{label:"Nod",dur:1.7,tracks:{angleY:[[0,0],[.32,-13],[.62,2],[.95,-9],[1.3,1],[1.7,0]],angleZ:[[0,0],[.4,-2],[1,-1],[1.7,0]],bodyAngleX:[[0,0],[.5,-1.5],[1.7,0]],eyeSmile:[[0,0],[.3,.45],[1.3,.45],[1.7,0]],eyeOpen:[[0,1],[.3,.72],[1.3,.72],[1.7,1]],mouthOpen:[[0,0],[.3,.12],[1.3,.12],[1.7,0]],mouthForm:[[0,0],[.3,-.6],[1.7,-.3]]}},tilt:{label:"Head tilt",dur:2.6,tracks:{angleZ:[[0,0],[.55,17],[2,15],[2.6,0]],angleX:[[0,0],[.6,8],[2,7],[2.6,0]],angleY:[[0,0],[.6,4],[2.6,0]],bodyAngleZ:[[0,0],[.8,3],[2,3],[2.6,0]],gazeX:[[0,0],[.4,.5],[2.1,.4],[2.6,0]],gazeY:[[0,0],[.4,.35],[2.1,.3],[2.6,0]],browAngle:[[0,0],[.5,-.7],[2.1,-.6],[2.6,0]],browY:[[0,0],[.5,.35],[2.1,.3],[2.6,0]]}},think:{label:"Thinking",dur:3.6,tracks:{angleX:[[0,0],[.7,-11],[3,-9],[3.6,0]],angleY:[[0,0],[.7,9],[3,8],[3.6,0]],angleZ:[[0,0],[.8,6],[3,5],[3.6,0]],gazeX:[[0,0],[.35,-.8],[3.1,-.7],[3.6,0]],gazeY:[[0,0],[.35,.7],[3.1,.6],[3.6,0]],handAngle:[[0,0],[.6,3],[3,3],[3.6,0]],fingerTap:[[0,0],[.9,0],[1.05,1],[1.2,0],[1.4,1],[1.55,0],[1.75,1],[1.9,0],[2.3,0],[2.45,1],[2.6,0],[3.6,0]],browY:[[0,0],[.6,.25],[3,.2],[3.6,0]],browAngle:[[0,0],[.6,-.3],[3,-.3],[3.6,0]],mouthForm:[[0,0],[.6,.4],[3.6,0]]}},giggle:{label:"Chuckle",dur:2.2,tracks:{eyeOpen:[[0,1],[.2,0],[1.8,0],[2.2,1]],eyeSmile:[[0,0],[.2,1],[1.8,1],[2.2,0]],mouthOpen:[[0,0],[.2,.5],[.45,.32],[.7,.55],[.95,.34],[1.2,.5],[1.8,.3],[2.1,0]],mouthForm:[[0,0],[.2,-.8],[2.2,-.2]],blush:[[0,0],[.3,.7],[1.8,.7],[2.2,.1]],angleY:[[0,0],[.2,-5],[.45,-1],[.7,-6],[.95,-2],[1.2,-5],[1.6,-2],[2.2,0]],angleZ:[[0,0],[.3,-6],[1.8,-5],[2.2,0]],bodyAngleZ:[[0,0],[.25,2],[.5,-1],[.75,2],[1,-1],[1.3,1.5],[2.2,0]],browY:[[0,0],[.3,.3],[1.8,.3],[2.2,0]]}},surprise:{label:"Surprise",dur:2,tracks:{angleY:[[0,0],[.12,10],[.5,6],[1.5,5],[2,0]],angleX:[[0,0],[.12,-4],[2,0]],bodyAngleX:[[0,0],[.15,-4],[1.5,-3],[2,0]],eyeOpen:[[0,1],[.1,1.25],[1.5,1.2],[2,1]],browY:[[0,0],[.1,1],[1.5,.9],[2,0]],mouthOpen:[[0,0],[.12,.6],[1.4,.45],[2,0]],mouthForm:[[0,0],[.12,.6],[1.5,.55],[2,0]],armAngle:[[0,0],[.15,-4],[1.5,-3],[2,0]]}},shy:{label:"Shy",dur:3.2,tracks:{angleX:[[0,0],[.6,14],[2.6,12],[3.2,0]],angleY:[[0,0],[.6,-9],[2.6,-8],[3.2,0]],angleZ:[[0,0],[.7,-8],[2.6,-7],[3.2,0]],gazeX:[[0,0],[.3,.8],[1.6,.8],[1.9,-.3],[2.2,.8],[2.8,.6],[3.2,0]],gazeY:[[0,0],[.3,-.5],[2.8,-.4],[3.2,0]],eyeOpen:[[0,1],[.5,.75],[2.7,.75],[3.2,1]],eyeSmile:[[0,0],[.5,.5],[2.7,.5],[3.2,0]],blush:[[0,0],[.8,1],[2.7,1],[3.2,0]],browAngle:[[0,0],[.5,-.6],[2.7,-.5],[3.2,0]],mouthForm:[[0,0],[.5,-.4],[3.2,0]],handAngle:[[0,0],[.8,4],[2.6,4],[3.2,0]]}},no:{label:"Shake head",dur:1.9,tracks:{angleX:[[0,0],[.2,13],[.45,-13],[.7,12],[.95,-10],[1.2,5],[1.5,0]],angleY:[[0,0],[.2,-3],[1.3,-3],[1.9,0]],bodyAngleX:[[0,0],[.3,1.5],[.6,-1.5],[.9,1],[1.3,0]],eyeOpen:[[0,1],[.15,0],[1.4,0],[1.9,1]],eyeSmile:[[0,0],[.15,1],[1.4,1],[1.9,0]],browAngle:[[0,0],[.2,-.5],[1.4,-.5],[1.9,0]]}},wink:{label:"Wink",dur:2,tracks:{angleZ:[[0,0],[.35,-13],[1.5,-12],[2,0]],angleX:[[0,0],[.35,9],[1.5,8],[2,0]],bodyAngleZ:[[0,0],[.5,-2],[1.5,-2],[2,0]],eyeOpenL:[[0,1],[.25,1],[.4,0],[1.4,0],[1.6,1]],eyeSmileL:[[0,0],[.3,1],[1.5,1],[1.7,0]],mouthOpen:[[0,0],[2,0]],mouthForm:[[0,0],[.35,-.8],[2,0]],blush:[[0,0],[.4,.5],[1.6,.5],[2,0]]}},greet:{label:"Greeting",dur:2.6,tracks:{angleY:[[0,0],[.7,-18],[1.2,-17],[1.9,2],[2.6,0]],bodyAngleX:[[0,0],[.8,2],[1.8,0]],bodyAngleZ:[[0,0],[.8,1.5],[2,0]],armAngle:[[0,0],[.8,3],[2,0]],eyeOpen:[[0,1],[.5,0],[1.4,0],[1.8,1]],eyeSmile:[[0,0],[.5,1],[1.6,1],[2.3,.4],[2.6,0]],mouthOpen:[[0,0],[1.6,0],[1.8,.3],[2.3,.2],[2.6,0]],mouthForm:[[0,0],[1.6,-.8],[2.6,-.3]],blush:[[0,0],[1.6,.3],[2.6,0]]}}},Qr={lookAround:{label:"Look around",dur:5.2,idle:!0,tracks:{gazeX:[[0,0],[.25,-.85],[1.5,-.8],[1.8,.1],[2.1,.85],[3.4,.8],[3.7,0],[5.2,0]],gazeY:[[0,0],[.25,.15],[1.8,.25],[2.1,.1],[3.7,0],[5.2,0]],angleX:[[0,0],[.7,-20],[1.6,-18],[2.5,19],[3.5,17],[4.4,0],[5.2,0]],angleY:[[0,0],[.7,3],[1.8,5],[2.5,3],[4.4,0]],angleZ:[[0,0],[.8,4],[1.8,0],[2.6,-4],[4.4,0]],bodyAngleX:[[0,0],[1,-4],[2.8,4],[4.6,0]],bodyAngleZ:[[0,0],[1,1.5],[2.8,-1.5],[4.6,0]],handAngle:[[0,0],[1,-2],[2.8,2],[4.6,0]],browY:[[0,0],[.5,.35],[3.6,.3],[4.4,0]],breath:[[0,.2],[.6,.85],[3.6,.7],[4.6,0],[5.2,.1]]}},glance:{label:"Side glance",dur:4.6,idle:!0,tracks:{gazeX:[[0,0],[.18,.9],[2.6,.85],[2.9,.15],[3.2,0],[4.6,0]],gazeY:[[0,0],[.18,.4],[2.6,.35],[3.2,0]],angleX:[[0,0],[.6,13],[2.6,11],[3.6,0]],angleY:[[0,0],[.6,6],[2.6,5],[3.6,0]],angleZ:[[0,0],[.7,-5],[2.6,-4],[3.6,0]],bodyAngleX:[[0,0],[1,2.5],[2.8,2],[4,0]],eyeOpen:[[0,1],[.3,1.06],[2.5,1.05],[2.8,.85],[3.4,1]],browY:[[0,0],[.4,.4],[2.5,.35],[3.4,0]],browAngle:[[0,0],[.4,-.2],[2.5,-.2],[3.4,0]],breath:[[0,0],[.5,.6],[2.6,.55],[3.8,0],[4.6,.3]]}},sway:{label:"Sway",dur:7,idle:!0,tracks:{bodyAngleZ:[[0,0],[1.6,6],[3.4,-6],[5.2,5],[7,0]],bodyAngleX:[[0,0],[1.6,3],[3.4,-3],[5.2,2.5],[7,0]],angleZ:[[0,0],[1.8,-10],[3.6,10],[5.4,-8],[7,0]],angleX:[[0,0],[1.8,6],[3.6,-6],[5.4,5],[7,0]],angleY:[[0,0],[.9,3],[1.8,0],[2.7,3],[3.6,0],[4.5,3],[5.4,0],[7,0]],armAngle:[[0,0],[1.6,3],[3.4,-3],[5.2,2],[7,0]],handAngle:[[0,0],[1.8,-4],[3.6,4],[5.4,-3],[7,0]],gazeX:[[0,0],[1.8,-.3],[3.6,.3],[5.4,-.2],[7,0]],eyeOpen:[[0,1],[.8,.82],[6.2,.82],[7,1]],eyeSmile:[[0,0],[.8,.35],[6.2,.35],[7,0]],breath:[[0,0],[.9,1],[1.8,0],[2.7,1],[3.6,0],[4.5,1],[5.4,0],[6.3,.8],[7,0]]}},sigh:{label:"Sigh",dur:5.6,idle:!0,tracks:{breath:[[0,0],[1.3,1.25],[1.9,1.25],[3.6,0],[5.6,0]],angleY:[[0,0],[1.3,9],[1.9,9],[3.3,-9],[4.6,-6],[5.6,0]],angleZ:[[0,0],[1.3,-3],[3.3,5],[5.6,0]],bodyAngleX:[[0,0],[1.3,-2.5],[3.3,2.5],[5.6,0]],bodyAngleZ:[[0,0],[1.9,1],[3.3,-1.5],[5.6,0]],armAngle:[[0,0],[1.3,-2.5],[3.3,2],[5.6,0]],gazeY:[[0,0],[1.2,.4],[2,.3],[3.2,-.4],[4.8,-.2],[5.6,0]],eyeOpen:[[0,1],[1,.95],[1.9,.6],[3.4,.6],[4.6,.78],[5.6,1]],browY:[[0,0],[1.3,.35],[3.2,-.2],[5.6,0]],browAngle:[[0,0],[1.9,-.4],[4.6,-.35],[5.6,0]]}},doze:{label:"Drowsy",dur:7.2,idle:!0,tracks:{eyeOpen:[[0,1],[1.8,.78],[3.2,.62],[4.5,.55],[4.75,1.1],[5.6,1.05],[7.2,1]],angleY:[[0,0],[1.8,-6],[3.2,-9],[4.5,-17],[4.75,5],[5.6,2],[7.2,0]],angleZ:[[0,0],[2,4],[4.5,10],[4.75,-2],[7.2,0]],angleX:[[0,0],[4.5,-4],[4.75,3],[5.4,-6],[6.2,5],[7.2,0]],bodyAngleZ:[[0,0],[4.5,3],[4.8,-2],[7.2,0]],bodyAngleX:[[0,0],[4.5,2],[4.8,-1.5],[7.2,0]],armAngle:[[0,0],[4.5,3],[4.8,-2],[7.2,0]],handAngle:[[0,0],[4.5,5],[4.8,-1],[7.2,0]],gazeY:[[0,0],[4.5,-.4],[4.75,.2],[7.2,0]],gazeX:[[0,0],[4.8,0],[5.3,-.6],[6.1,.6],[6.8,0]],browY:[[0,0],[4.5,-.35],[4.75,.8],[5.8,.3],[7.2,0]],breath:[[0,0],[1.1,.7],[2.6,0],[3.8,.6],[4.5,.2],[4.8,1.1],[6,.2],[7.2,0]]}},stretch:{label:"Stretch",dur:6.2,idle:!0,tracks:{angleZ:[[0,0],[1.3,-22],[2.3,-21],[3.8,20],[4.8,19],[6.2,0]],angleY:[[0,0],[1.3,5],[2.3,7],[3.1,-3],[3.8,5],[4.8,6],[6.2,0]],angleX:[[0,0],[1.3,-5],[3.8,5],[6.2,0]],bodyAngleZ:[[0,0],[1.3,4],[3.8,-4],[6.2,0]],bodyAngleX:[[0,0],[1.3,-2],[3.8,2],[6.2,0]],armAngle:[[0,0],[1.3,2],[3.8,-2],[6.2,0]],eyeOpen:[[0,1],[.8,.62],[4.9,.62],[5.6,1]],browAngle:[[0,0],[1,-.3],[4.9,-.3],[5.8,0]],breath:[[0,0],[1.3,1.1],[2.3,.9],[3.1,.2],[3.8,1.1],[4.8,.9],[6.2,0]]}},lean:{label:"Peek",dur:4.8,idle:!0,tracks:{bodyAngleX:[[0,0],[.9,6],[3.4,6],[4.4,0]],bodyAngleZ:[[0,0],[.9,-3],[3.4,-3],[4.4,0]],angleX:[[0,0],[.9,9],[2,7],[2.6,10],[3.4,8],[4.4,0]],angleY:[[0,0],[.9,-6],[3.4,-5],[4.4,0]],angleZ:[[0,0],[.9,10],[2.2,12],[3.4,9],[4.4,0]],armAngle:[[0,0],[.9,-3],[3.4,-3],[4.4,0]],handAngle:[[0,0],[.9,3],[3.4,3],[4.4,0]],gazeY:[[0,0],[.6,.45],[3.4,.4],[4.2,0]],gazeX:[[0,0],[1.5,0],[1.8,-.3],[2.3,.2],[2.8,0],[4.2,0]],eyeOpen:[[0,1],[.6,1.1],[3.4,1.08],[4.2,1]],browY:[[0,0],[.6,.45],[3.4,.4],[4.2,0]],browAngle:[[0,0],[.6,-.3],[3.4,-.3],[4.2,0]],blush:[[0,0],[1.2,.25],[3.4,.25],[4.4,0]],breath:[[0,0],[.8,.8],[3.4,.6],[4.4,0],[4.8,.2]]}},hum:{label:"Listen",dur:5.6,idle:!0,tracks:{angleY:[[0,0],[.45,-5],[.9,2],[1.35,-5],[1.8,2],[2.25,-5],[2.7,2],[3.15,-5],[3.6,2],[4.05,-4],[4.8,0]],angleZ:[[0,0],[.9,8],[1.8,-8],[2.7,8],[3.6,-8],[4.6,0]],angleX:[[0,0],[.9,4],[1.8,-4],[2.7,4],[3.6,-4],[4.6,0]],bodyAngleZ:[[0,0],[.9,-3],[1.8,3],[2.7,-3],[3.6,3],[4.6,0]],bodyAngleX:[[0,0],[1.8,2],[3.6,-2],[4.8,0]],handAngle:[[0,0],[.9,3],[1.8,-3],[2.7,3],[3.6,-3],[4.6,0]],fingerTap:[[0,0],[.45,1],[.9,0],[1.35,1],[1.8,0],[2.25,1],[2.7,0],[3.15,1],[3.6,0],[5.6,0]],gazeX:[[0,0],[.9,.3],[1.8,-.3],[2.7,.3],[3.6,-.3],[4.6,0]],eyeOpen:[[0,1],[.4,.72],[4.6,.72],[5.3,1]],eyeSmile:[[0,0],[.4,.55],[4.6,.55],[5.3,0]],blush:[[0,0],[.8,.3],[4.6,.3],[5.6,0]],browY:[[0,0],[.5,.25],[4.6,.25],[5.4,0]],breath:[[0,0],[.9,.9],[1.8,.2],[2.7,.9],[3.6,.2],[4.6,.8],[5.6,0]]}},tap:{label:"Tap",dur:5,idle:!0,tracks:{gazeX:[[0,0],[.3,-.6],[2.2,-.5],[2.5,-.1],[2.8,-.6],[4.2,-.5],[4.7,0]],gazeY:[[0,0],[.3,.55],[4.2,.5],[4.7,0]],angleX:[[0,0],[.8,-11],[2.4,-9],[3,-12],[4.2,-10],[5,0]],angleY:[[0,0],[.8,8],[4.2,7],[5,0]],angleZ:[[0,0],[.8,6],[2.4,4],[3,7],[4.2,5],[5,0]],bodyAngleX:[[0,0],[1,-2],[4.2,-2],[5,0]],handAngle:[[0,0],[.8,3],[4.2,3],[5,0]],fingerTap:[[0,0],[.9,0],[1.05,1],[1.2,0],[1.4,1],[1.55,0],[1.75,1],[1.9,0],[2.6,0],[2.75,1],[2.9,0],[3.1,1],[3.25,0],[5,0]],browY:[[0,0],[.6,.3],[4.2,.25],[5,0]],browAngle:[[0,0],[.6,-.35],[4.2,-.3],[5,0]],eyeOpen:[[0,1],[.6,.9],[4.2,.9],[5,1]],breath:[[0,0],[.8,.7],[2.2,.4],[3.2,.8],[4.4,0],[5,.2]]}},readNote:{label:"Read script",dur:2.6,idle:!0,tracks:{gazeY:[[0,0],[.2,-.85],[1.5,-.8],[1.75,0],[2.6,0]],gazeX:[[0,0],[.2,-.15],[1.5,-.1],[1.75,0]],angleY:[[0,0],[.45,-9],[1.5,-8],[2,1],[2.6,0]],angleZ:[[0,0],[.5,2],[1.6,2],[2.6,0]],eyeOpen:[[0,1],[.3,.78],[1.5,.78],[1.75,1]],breath:[[0,.3],[.8,.5],[1.8,.2],[2.6,.4]]}},waiting:{label:"Fidget",dur:6.4,idle:!0,tracks:{bodyAngleZ:[[0,0],[.9,5],[2.4,4],[3.3,-5],[5.2,-4],[6.4,0]],bodyAngleX:[[0,0],[.9,3],[3.3,-3],[5.2,-2],[6.4,0]],angleZ:[[0,0],[1,-6],[2.4,-4],[3.4,6],[5.2,5],[6.4,0]],angleX:[[0,0],[1.2,-8],[2.2,2],[3.6,12],[5,10],[6.2,0]],angleY:[[0,0],[1.2,-3],[2.2,2],[3.6,-2],[6.2,0]],armAngle:[[0,0],[.9,3],[3.3,-3],[5.2,-2],[6.4,0]],handAngle:[[0,0],[1.2,3],[3.4,-3],[6.4,0]],fingerTap:[[0,0],[4.2,0],[4.35,1],[4.5,0],[4.7,1],[4.85,0],[6.4,0]],gazeX:[[0,0],[.9,-.7],[1.9,-.6],[2.1,0],[2.7,0],[2.9,.8],[5,.7],[5.4,0],[6.4,0]],gazeY:[[0,0],[.9,-.2],[2.1,0],[2.9,.3],[5.4,0]],eyeOpen:[[0,1],[2,1],[2.2,1.06],[2.8,1.05],[3.1,.85],[5.4,.85],[6.2,1]],browAngle:[[0,0],[.9,-.35],[2,-.35],[2.3,0],[3.1,-.4],[5.4,-.35],[6.4,0]],browY:[[0,0],[2.2,.4],[2.8,.35],[3.2,0],[6.4,0]],breath:[[0,.3],[.9,.8],[2,.3],[2.6,.9],[3.4,.2],[4.4,.8],[5.6,0],[6.4,.2]]}},spaceOut:{label:"Daydream",dur:7.4,idle:!0,tracks:{gazeX:[[0,0],[1.4,-.55],[4.8,-.6],[5.6,.1],[7,0]],gazeY:[[0,0],[1.4,.6],[4.8,.55],[5.6,0],[7,0]],angleX:[[0,0],[2,-9],[4.8,-10],[6,2],[7.4,0]],angleY:[[0,0],[2,7],[4.8,8],[6,-2],[7.4,0]],angleZ:[[0,0],[2,9],[4.8,11],[6,2],[7.4,0]],bodyAngleZ:[[0,0],[2.2,3],[4.8,3.5],[6.4,0]],bodyAngleX:[[0,0],[2.2,-2],[4.8,-2],[6.4,0]],handAngle:[[0,0],[2.2,4],[4.8,5],[6.4,0]],armAngle:[[0,0],[2.2,2],[4.8,2],[6.4,0]],eyeOpen:[[0,1],[1.4,.8],[3,.8],[3.35,.56],[3.8,.8],[4.8,.8],[5.6,1.04],[6.4,1]],browY:[[0,0],[1.6,.15],[4.8,.15],[5.6,.35],[6.6,0]],breath:[[0,0],[1.6,.9],[3.4,0],[5,.9],[6.2,.1],[7.4,0]]}}};function Pp(e,t){if(t<=e[0][0])return e[0][1];let a=e.length-1;if(t>=e[a][0])return e[a][1];let n=0;for(;t>e[n+1][0];)n++;let[r,i]=e[n],[o,l]=e[n+1],f=h=>h<=0||h>=a?0:(e[h+1][1]-e[h-1][1])/(e[h+1][0]-e[h-1][0]),p=o-r,m=(t-r)/p,c=f(n)*p,g=f(n+1)*p,v=m*m,d=v*m;return(2*d-3*v+1)*i+(d-2*v+m)*c+(-2*d+3*v)*l+(d-v)*g}var mn={a:{open:.9,form:0,label:"\u3042"},i:{open:.5,form:-.85,label:"\u3044"},u:{open:.4,form:.9,label:"\u3046"},e:{open:.62,form:-.4,label:"\u3048"},o:{open:.75,form:.6,label:"\u304A"},n:{open:0,form:null,label:"\u3093"}},Op={a:"\u3042\u304B\u3055\u305F\u306A\u306F\u307E\u3084\u3089\u308F\u304C\u3056\u3060\u3070\u3071\u3041",i:"\u3044\u304D\u3057\u3061\u306B\u3072\u307F\u308A\u304E\u3058\u3062\u3073\u3074\u3043",u:"\u3046\u304F\u3059\u3064\u306C\u3075\u3080\u3086\u308B\u3050\u305A\u3065\u3076\u3077\u3045\u3094",e:"\u3048\u3051\u305B\u3066\u306D\u3078\u3081\u308C\u3052\u305C\u3067\u3079\u307A\u3047",o:"\u304A\u3053\u305D\u3068\u306E\u307B\u3082\u3088\u308D\u3092\u3054\u305E\u3069\u307C\u307D\u3049"},ds={};for(let[e,t]of Object.entries(Op))for(let a of t)ds[a]=e;var Fp=new Set([..."\u307E\u307F\u3080\u3081\u3082\u3070\u3073\u3076\u3079\u307C\u3071\u3074\u3077\u307A\u307D"]),Rp=new Set([..."\u3042\u3044\u3046\u3048\u304A\u3041\u3043\u3045\u3047\u3049"]),Zo={\u3083:"a",\u3085:"u",\u3087:"o"},zp=new Set([..."\u3001\u3002\uFF0C\uFF0E,.\uFF01\uFF1F!? \u3000\u2026"]),Bp=e=>e.replace(/[ァ-ヶ]/g,t=>String.fromCharCode(t.charCodeAt(0)-96));function $p(e,t=.14){let a=[];for(let n of Bp(e)){let r=a[a.length-1];if(Zo[n]&&r){r.vowel=Zo[n];continue}if(n==="\u30FC"&&r){r.dur+=t;continue}if(n==="\u3063"){a.push({vowel:"n",dur:t*.8,onset:null});continue}if(n==="\u3093"){a.push({vowel:"n",dur:t,onset:null});continue}if(zp.has(n)){a.push({vowel:"n",dur:t*2.2,onset:null});continue}let i=ds[n];i&&a.push({vowel:i,dur:t,onset:Fp.has(n)?"lips":Rp.has(n)?null:"consonant"})}return a}function Ip(e,t,a=.5){if(a!==.5)return Dp(e,t,a);let n=0;for(let r of e){if(t<n+r.dur){let i=(t-n)/r.dur,o=mn[r.vowel],l=r.onset==="lips"?.05:r.onset==="consonant"?.45:1,f=i<.35?l+(1-l)*(i/.35):1;return{open:o.open*f,form:o.form,vowel:r.vowel}}n+=r.dur}return null}function Dp(e,t,a){let n=a<.5?(.5-a)*.72:0,r=0,i=0,o=null;for(let l of e){let f=l.vowel;if(l.vowel==="n"?n&&l.dur<=.2&&o?f=o:(i=0,o=null):((!o||i>=n)&&(o=l.vowel,i=0),i+=l.dur,n&&(f=o)),t<r+l.dur){let p=mn[f],m=l.onset==="lips"?.05:l.onset==="consonant"?.45:1,c=a<.5?1-(1-m)*a*2:m*(2-a*2),g=Math.min(l.dur*.35,.05),v=(t-r)/g;return{open:p.open*(v<1?c+(1-c)*v:1),form:p.form,vowel:f}}r+=l.dur}return null}var Rr={...Jr,...Qr},Ko={amp:1,stiff:1.8},Np=/^(angle|bodyAngle|armAngle|handAngle)/,qp=new Set(["eyeOpen","eyeOpenL","eyeSmileL","eyeSmile","mouthOpen","mouthForm","blush","browY","browAngle"]),Vn=(e,t,a)=>{let n=Math.min(1,Math.max(0,(a-e)/(t-e)));return n*n*(3-2*n)};function Jo(e,t){let a=Math.floor(e),n=e-a,r=o=>{let l=Math.sin((o+t*57.3)*127.1)*43758.5453;return l-Math.floor(l)},i=n*n*(3-2*n);return(r(a)*(1-i)+r(a+1)*i)*2-1}var sa=(e,t)=>Jo(e,t)*.7+Jo(e*2.3,t+9)*.3,Ot=(e,t,a)=>Math.max(t,Math.min(a,e)),gs={normal:{label:"Neutral",p:{}},smile:{label:"Smile",p:{eyeOpen:0,eyeSmile:1,blush:.35,browY:.2}},shy:{label:"Blush",p:{eyeOpen:.78,eyeSmile:.5,blush:1,browAngle:-.5,browY:-.1,glance:[.7,.35]}},jito:{label:"Half-lidded",p:{eyeOpen:.5,browY:-.5,browAngle:.6}},surprise:{label:"Surprise",p:{eyeOpen:1.22,browY:1,mouthOpen:.6,mouthForm:.6}},wink:{label:"Wink",p:{eyeOpenL:0,eyeSmileL:1,blush:.3}},happyTalk:{label:"happy",p:{eyeOpen:.8,eyeSmile:.45,blush:.35,browY:.25,mouthForm:-.5}},sadTalk:{label:"sad",p:{eyeOpen:.78,browAngle:-.8,browY:-.2,mouthForm:.3,glance:[0,-.35]}},angryTalk:{label:"angry",p:{eyeOpen:.72,browAngle:.85,browY:-.55,mouthForm:.2}},surprisedTalk:{label:"surprised",p:{eyeOpen:1.18,browY:.9,mouthForm:.9}},relaxedTalk:{label:"relaxed",p:{eyeOpen:.82,eyeSmile:.35,blush:.15,browY:.1}}},Qo={happy:["happyTalk","nod"],sad:["sadTalk","sigh"],angry:["angryTalk","no"],surprised:["surprisedTalk","surprise"],relaxed:["relaxedTalk","sway"],neutral:["normal",null]},jp={gazeX:[260,.9],gazeY:[260,.9],angleX:[55,.72],angleY:[55,.72],angleZ:[45,.75],bodyAngleX:[14,.9],bodyAngleZ:[12,.9],weightShift:[14,.9],armAngle:[20,.85],handAngle:[30,.8]};function Hp(e){let t=(e+.45)%5,a=t<2.5?-.7:.7,n=-a,r=t%2.5;if(r>=.9)return n;let i=r/.9,o=i*i*i*(10+i*(-15+6*i));return a+(n-a)*o}var Xr=class{constructor(t,a=!1,n=null){this.armRig=n,this.armFollow=0,this.armVelocity=0,this.planted=a,this.mode="auto",this.P=Object.fromEntries(Gn.map(r=>[r.id,r.def])),this.manual={...this.P},this.cur={...this.P},this.vel=Object.fromEntries(Gn.map(r=>[r.id,0])),this.expr="normal",this.exprMix={},this.t=0,this.blink={t:0,start:1.5,double:!1},this.gaze={x:0,y:0,next:0},this.tap={next:4,until:-1},this.pointer=null,this.faceCenter=[...t],this.lipOpen=null,this.lipForm=0,this.speaking=!1,this.voice=0,this.mouth=0,this.vowel="a",this.vowelForm=0,this.lipSync=Wo(),this.lipMotion=Vo(this.lipSync),this.syllableArmed=!0,this.voicePeak=0,this.voiceTrough=0,this.kana=null,this.lipHold=null,this.emotionUntil=0,this.talkGain=1,this.play=null,this.autoMotion=!0,this.nextAuto=14,this.autoIdle=!0,this.nextIdle=3,this.lastAuto=null,this.onMotion=null}setExpression(t){this.expr=t}hasMotion(t){return t in Rr}setVoiceLevel(t){this.voice=Math.min(1,Math.max(0,Number(t)||0))}setLipSync(t){this.lipSync=Wo(t,this.lipSync),this.lipMotion=Vo(this.lipSync)}setSpeaking(t){t!==this.speaking&&(this.speaking=!!t,t||(this.emotionUntil=this.t+1.2,this.voice=0))}setEmotion(t,{playMotion:a=!0}={}){let n=Qo[t]??Qo.neutral;this.expr=n[0],this.emotionUntil=1/0,n[1]&&a&&this.playMotion(n[1])}speakKana(t,{speed:a,loop:n=!1}={}){this.lipHold=null;let r=$p(t,a===void 0?.14:1/Ot(Number(a)||7,4,12));this.kana=r.length?{moras:r,t:0,loop:n,duration:r.reduce((i,o)=>i+o.dur,0)}:null}holdMouth(t){this.kana=null,this.lipHold=Object.hasOwn(mn,t)?t:null}stopLipSync(){this.kana=null,this.lipHold=null,this.lipOpen=null,this.mouth=0}getLipSyncState(){return{active:this.kana!==null||this.lipHold!==null,open:this.P.mouthOpen,form:this.P.mouthForm}}speechMouth(t){if(this.kana||this.lipHold){let g;if(this.lipHold?g=mn[this.lipHold]:(this.kana.t+=t,this.kana.loop&&(this.kana.t%=this.kana.duration),g=Ip(this.kana.moras,this.kana.t,this.lipSync.granularity)),!g)return this.kana=null,this.mouth>.01?[this.mouth*=this.lipSync.closeSpeed===.5?.6:Math.exp(-t*this.lipMotion.kanaRelease),this.vowelForm]:null;let v=this.lipMotion.openness===1?g.open:Math.min(1,g.open*this.lipMotion.openness),d=v>this.mouth?1-Math.exp(-t*30):1-Math.exp(-t*this.lipMotion.kanaRelease);return this.mouth+=(v-this.mouth)*d,g.form!==null&&(this.vowelForm=g.form),[this.mouth,this.vowelForm]}let a=this.speaking?this.voice:0,n=1-Math.exp(-t*this.lipMotion.relax);this.voicePeak=a>this.voicePeak?a:this.voicePeak+(a-this.voicePeak)*n,this.voiceTrough=a<this.voiceTrough?a:this.voiceTrough+(a-this.voiceTrough)*n;let r=Math.max(this.voicePeak,.05);if(a<r*this.lipMotion.arm)this.syllableArmed=!0;else if(this.syllableArmed&&a>r*this.lipMotion.trigger&&a>.1){this.syllableArmed=!1;let g=Math.random();this.vowel=g<.4?"a":g<.58?"o":g<.74?"e":g<.88?"i":"u"}let i=this.voicePeak-this.voiceTrough,o=i<r*this.lipMotion.range?1:Math.max(0,(a-this.voiceTrough)/i),l=mn[this.vowel??"a"],f=Math.min(1,Math.pow(a,.7)*1.15)*Math.pow(o,this.lipMotion.risePower),p=this.speaking?Math.min(.95,f)*(.45+.55*l.open/.9):0,m=this.lipMotion.openness===1?p:Math.min(1,p*this.lipMotion.openness),c=m>this.mouth?1-Math.exp(-t*40):1-Math.exp(-t*this.lipMotion.audioRelease);return this.mouth+=(m-this.mouth)*c,this.speaking&&(this.vowelForm=l.form),this.speaking||this.mouth>.01?[this.mouth,this.vowelForm]:null}breathValue(t){this.breathPhase=(this.breathPhase??0)+t/(this.breathPeriod??3.8),this.breathPhase>=1&&(this.breathPhase-=1,this.breathPeriod=3.2+Math.random()*1.4);let a=this.breathPhase;return a<.4?Vn(0,.4,a):a<.88?1-Vn(.4,.88,a):0}playRandom(t){let a=t.filter(n=>n!==this.lastAuto);this.playMotion(a[Math.floor(Math.random()*a.length)])}playMotion(t){this.lastAuto=t,this.play={id:t,t:0},this.onMotion?.(t)}blinkValue(t){let a=this.blink;if(a.t+=t,a.t<a.start)return 1;let n=(a.t-a.start)/.17;return n>=1?(a.double?(a.double=!1,a.start=a.t+.07):(a.start=a.t+1.8+Math.random()*4.2,a.double=Math.random()<.18),1):n<.45?1-n/.45:(n-.45)/.55}update(t){this.t+=t;let a=this.t,n={};for(let d of Gn)n[d.id]=d.def;if(this.mode==="manual")Object.assign(n,this.manual);else if(this.mode==="auto"){if(n.angleX=sa(a*.18,1)*10+this.gaze.x*11,n.angleY=sa(a*.15,2)*6-1+this.gaze.y*7,n.angleZ=sa(a*.12,3)*10,n.bodyAngleX=sa(a*.1,4)*5*(this.planted?.35:1),n.bodyAngleZ=sa(a*.09,5)*4*(this.planted?.35:1),n.weightShift=this.planted?Hp(a):.7*Math.sin(a*Math.PI*2/5),n.armAngle=sa(a*.14,6)*5,n.handAngle=sa(a*.21,7)*5,a>this.gaze.next){let d=Math.random();this.gaze.x=d<.45?0:(Math.random()*2-1)*.8,this.gaze.y=d<.45?0:(Math.random()*2-1)*.5,this.gaze.next=a+.8+Math.random()*2.5}if(n.gazeX=this.gaze.x+n.angleX/60,n.gazeY=this.gaze.y+n.angleY/60,a>this.tap.next&&(this.tap.until=a+1.1,this.tap.next=a+5+Math.random()*6),this.speaking){this.nextIdle=Math.max(this.nextIdle,a+2.5),this.nextAuto=Math.max(this.nextAuto,a+6);let d=this.talkGain;this.talkNod=(this.talkNod??0)+(this.voice*7*d-(this.talkNod??0))*Math.min(1,t*6),n.angleY-=this.talkNod,n.angleX+=sa(a*.6,11)*5*d,n.angleZ+=sa(a*.5,12)*4*d}!this.speaking&&a>this.emotionUntil&&(this.expr="normal",this.emotionUntil=1/0),this.speaking||(!this.play&&this.autoMotion&&a>this.nextAuto?(this.playRandom(Object.keys(Jr).filter(d=>d!=="surprise")),this.nextAuto=a+15+Math.random()*10,this.nextIdle=Math.max(this.nextIdle,a+5)):!this.play&&this.autoIdle&&a>this.nextIdle&&(this.playRandom(Object.keys(Qr)),this.nextIdle=a+5+Math.random()*5))}else if(this.mode==="mouse"&&this.pointer){let d=(this.pointer[0]-this.faceCenter[0])/500,h=(this.pointer[1]-this.faceCenter[1])/500;n.angleX=Ot(d*30,-30,30),n.angleY=Ot(-h*30,-30,30),n.angleZ=Ot(-d*h*25,-12,12),n.bodyAngleX=Ot(d*10,-10,10)*.6,n.gazeX=Ot(d*1.4,-1,1),n.gazeY=Ot(-h*1.4,-1,1),n.handAngle=Ot(d*4,-5,5)}this.mode!=="manual"&&(n.breath=this.breathValue(t),a<this.tap.until&&(n.fingerTap=Math.max(0,Math.sin((this.tap.until-a)*Math.PI*3.6))**2));let r=null,i=0;if(this.play){let d=Rr[this.play.id];if(this.play.t+=t,this.play.t>=d.dur)this.play=null,this.onMotion?.(null);else{r={};for(let[h,b]of Object.entries(d.tracks))r[h]=Pp(b,this.play.t)*(d.idle&&Np.test(h)?Ko.amp:1);i=Vn(0,.15,this.play.t)*(1-Vn(d.dur-.25,d.dur,this.play.t));for(let[h,b]of Object.entries(r))Cp.has(h)?n[h]+=b:h==="breath"?n[h]+=(b-n[h])*i:qp.has(h)||(n[h]=Math.max(n[h],Math.max(0,b)))}}if(this.mode!=="manual"&&(n.angleY+=n.breath*1.6),this.armRig?.arms&&this.mode!=="manual"){let{arms:d,body:h,legs:b}=this.armRig,u=-n.bodyAngleZ/10*h.maxRoll+(b?b.tilt*(1-(b.spine??.7))*n.weightShift:0),s=Ot(t,0,.05),y=Math.ceil(s*240);for(let S=0;S<y;S++){let B=s/y;this.armVelocity+=(100*(-u*.65-this.armFollow)-18*this.armVelocity)*B,this.armFollow+=this.armVelocity*B}let w=(d.swing??hn.swing)*Math.PI/180,x=d.inward??hn.inward;for(let[S,B]of[["L",1],["R",-1]]){let G=B*this.armFollow,oe=w*(G<0?x:1);n[`armSwing${S}`]=Ot((oe>0?G/oe:0)+(n.breath-.5)*.06,-1,1),n[`elbowBend${S}`]=n.breath*.025}}let o=gs[this.expr].p,l=["eyeOpen","eyeOpenL","eyeSmileL","eyeSmile","mouthOpen","mouthForm","blush","browY","browAngle","gx","gy"],f={eyeOpen:o.eyeOpen??1,eyeOpenL:o.eyeOpenL??o.eyeOpen??1,eyeSmileL:o.eyeSmileL??o.eyeSmile??0,eyeSmile:o.eyeSmile??0,mouthOpen:o.mouthOpen??0,mouthForm:o.mouthForm??0,blush:o.blush??0,browY:o.browY??0,browAngle:o.browAngle??0,gx:o.glance?.[0]??0,gy:o.glance?.[1]??0},p=1-Math.exp(-t*9);for(let d of l)this.exprMix[d]===void 0&&(this.exprMix[d]=f[d]),this.exprMix[d]+=(f[d]-this.exprMix[d])*p;let m=this.exprMix,c={};for(let d of Gn){let h=d.id;if(this.mode==="manual"&&!r){c[h]=n[h],this.cur[h]=n[h],this.vel[h]=0;continue}let[b,u]=jp[h]??[120,.95];r&&/^angle|^body/.test(h)&&(Rr[this.play?.id??""]?.idle?(b*=Ko.stiff,u=.8):/^angle/.test(h)&&(b*=4.5,u=.75));let s=2*Math.sqrt(b)*u;this.vel[h]+=(b*(n[h]-this.cur[h])-s*this.vel[h])*t,this.cur[h]+=this.vel[h]*t,c[h]=this.cur[h]}let g=1;if(this.mode!=="manual"?(g=this.blinkValue(t),c.eyeROpen=m.eyeOpen*g,c.eyeLOpen=m.eyeOpenL*g,c.eyeSmile=m.eyeSmile,c.eyeSmileL=m.eyeSmileL,c.mouthOpen=m.mouthOpen,c.mouthForm=m.mouthForm,c.blush=m.blush,c.browY=m.browY+(c.angleY>0?c.angleY/60:0)-(1-g)*.18,c.browAngle=m.browAngle,c.gazeX=Ot(c.gazeX+m.gx,-1,1),c.gazeY=Ot(c.gazeY+m.gy,-1,1)):c.eyeSmileL=c.eyeSmile,r){let d=(b,u)=>{c[b]+=(u-c[b])*i},h=b=>Math.min(1.3,Math.max(0,b));"eyeOpen"in r&&(d("eyeROpen",h(r.eyeOpen)*g),"eyeOpenL"in r||d("eyeLOpen",h(r.eyeOpen)*g)),"eyeOpenL"in r&&d("eyeLOpen",h(r.eyeOpenL)*g),"eyeSmile"in r&&(d("eyeSmile",r.eyeSmile),"eyeSmileL"in r||d("eyeSmileL",r.eyeSmile)),"eyeSmileL"in r&&d("eyeSmileL",r.eyeSmileL);for(let b of["mouthOpen","mouthForm","blush","browY","browAngle"])b in r&&d(b,b==="mouthOpen"||b==="blush"?Math.max(0,r[b]):r[b])}let v=this.speechMouth(t);return v?(this.lipOpen=v[0],this.lipForm=v[1]):this.lipOpen!==null&&!this.speaking&&!this.kana&&(this.lipOpen=null),this.lipOpen!==null&&(c.mouthOpen=Math.max(c.mouthOpen*.3,this.lipOpen),c.mouthForm=Ot(this.lipForm,-1,1)),this.P=c,c}},Qn={neutral:"normal",smile:"smile",shy:"shy",surprise:"surprise",halfLidded:"jito",angry:"angryTalk",sad:"sadTalk",wink:"wink"},Yp={sad:{pitch:-6,gy:-.45}},gn=(e,t,a)=>Math.max(t,Math.min(a,e)),un=Object.freeze({eyeOpen:1,eyeOpenL:1,eyeSmile:0,eyeSmileL:0,blush:0,browY:0,browAngle:0,mouthOpen:0,mouthForm:0,gx:0,gy:0,pitch:0});function Up(e,t={}){let a=gs[Qn[e]]?.p??{},n=Yp[e]??{},r=e==="neutral"?void 0:t[e]?.mouthOpen;return{eyeOpen:a.eyeOpen??1,eyeOpenL:a.eyeOpenL??a.eyeOpen??1,eyeSmile:a.eyeSmile??0,eyeSmileL:a.eyeSmileL??a.eyeSmile??0,blush:a.blush??0,browY:a.browY??0,browAngle:a.browAngle??0,mouthOpen:r??a.mouthOpen??0,mouthForm:a.mouthForm??0,gx:a.glance?.[0]??0,gy:n.gy??a.glance?.[1]??0,pitch:n.pitch??0}}function Xp(e,t){let a={...e};return a.eyeROpen=(e.eyeROpen??1)*t.eyeOpen,a.eyeLOpen=(e.eyeLOpen??1)*t.eyeOpenL,a.eyeSmile=Math.max(e.eyeSmile??0,t.eyeSmile),a.eyeSmileL=Math.max(e.eyeSmileL??e.eyeSmile??0,t.eyeSmileL),a.blush=Math.max(e.blush??0,t.blush),a.browY=gn((e.browY??0)+t.browY,-1,1),a.browAngle=gn((e.browAngle??0)+t.browAngle,-1,1),a.mouthOpen=Math.max(e.mouthOpen??0,t.mouthOpen),t.mouthOpen>(e.mouthOpen??0)&&(a.mouthForm=t.mouthForm),a.gazeX=gn((e.gazeX??0)+t.gx,-1,1),a.gazeY=gn((e.gazeY??0)+t.gy,-1,1),a.angleY=gn((e.angleY??0)+t.pitch,-30,30),a}var Gr=class{name="neutral";mix={...un};constructor(t={}){this.settings=t}set(t){this.name=Object.hasOwn(Qn,t)?t:"neutral"}get active(){return this.name!=="neutral"||Object.keys(un).some(t=>Math.abs(this.mix[t]-un[t])>.001)}apply(t,a){if(!this.active)return this.mix={...un},t;let n=Up(this.name,this.settings),r=1-Math.exp(-Math.max(0,a)*12);for(let i of Object.keys(un))this.mix[i]+=(n[i]-this.mix[i])*r;return Xp(t,this.mix)}},es=e=>!!e&&typeof e=="object"&&!Array.isArray(e);function ei(e){if(!es(e))throw new TypeError("expressions: expected an object");let t={};for(let[a,n]of Object.entries(e)){if(a==="neutral"||!Object.hasOwn(Qn,a))continue;if(!es(n))throw new TypeError(`expressions.${a}: expected an object`);let r={},i=n.mouthOpen;if(i!==void 0){if(typeof i!="number"||!Number.isFinite(i)||i<0||i>1)throw new RangeError(`expressions.${a}.mouthOpen: expected 0\u20131`);r.mouthOpen=i}t[a]=r}return t}function Gp(e={},t={}){let a={};for(let n of new Set([...Object.keys(e),...Object.keys(t)]))a[n]={...e[n],...t[n]};return a}var ts=["ball","low","crease","lash"],zr=new Map,Br=new Map;async function $r(e){return Br.has(e)||Br.set(e,fetch(e).then(t=>{if(!t.ok)throw new Error(`failed to load ${e}`);return t.json()})),Br.get(e)}function Ir(e){if(zr.has(e))return zr.get(e);let t=new Promise((a,n)=>{let r=new Image;r.onload=()=>a(r),r.onerror=()=>n(new Error(`failed to load ${e}`)),r.src=e});return zr.set(e,t),t}function us(e,t){let a=document.createElement("canvas");a.width=e.width,a.height=e.height;let n=a.getContext("2d");n.drawImage(e,0,0);let r=n.getImageData(0,0,a.width,a.height).data,i=new Uint8Array(a.width*a.height);for(let o=0;o<i.length;o++)i[o]=r[o*4+t];return i}var Sa=e=>us(e,3);function Wp(e,[t,a,n,r]){let i=document.createElement("canvas");return i.width=n,i.height=r,i.getContext("2d").drawImage(e,t,a,n,r,0,0,n,r),i}function Vp(e,t){let[a,n]=e.t.pivot,r=e.dir,i=e.pts,o=(v,d,h)=>{let b=Math.min(1,Math.max(0,(h-v)/(d-v)));return b*b*(3-2*b)},l=Math.cos(e.phi[0]),f=Math.sin(e.phi[0]),p=Math.cos(e.phi[1]),m=Math.sin(e.phi[1]),c=t.rest,g=t.pos;for(let v=0;v<c.length;v+=2){let d=c[v]-a,h=c[v+1]-n,b=d*r[0]+h*r[1],u=i[0][0]+d*l-h*f,s=i[0][1]+d*f+h*l,y=d-r[0]*e.L1,w=h-r[1]*e.L1,x=i[1][0]+y*p-w*m,S=i[1][1]+y*m+w*p,B=o(e.L1*.55,e.L1*1.35,b);g[v]=u+(x-u)*B,g[v+1]=s+(S-s)*B}}async function Zp(e,t){if(!t.assets&&t.assetsBase===void 0)throw new Error("createMeshAvatar requires assets or assetsBase.");let a=t.rig,n=ip(a),{IMG:r,EYES:i,baseWeights:o,deformBase:l,eyePartY:f,eyePartAlpha:p,handWeights:m,handFrame:c,deformHand:g,TASSELS:v}=n,{Renderer:d,buildGrid:h}=yp(n,a),{Physics:b}=vp(n,a),{Cloth:u}=Ap(n,a),s=a.cloth??[],{createSprites:y}=Ep(n,a),w=(t.assetsBase??"").replace(/\/?$/,"/"),x=(_,O)=>{if(t.assets){if(!t.assets[_])throw new Error(`Missing project asset: ${_}`);return t.assets[_]}return`${w}${_}${O===void 0?"":`?b=${O}`}`},S=await $r(x("layers.json")),B=[s.length?"base_cloth":"base",...a.hand?["hand"]:[],...v.map(_=>_.name),...s.map(_=>`cloth_${_.name}`),...[0,1].flatMap(_=>ts.map(O=>`eye${_}_${O}`)),"hairmask"],G=Object.fromEntries(await Promise.all(B.map(async _=>[_,await Ir(x(`${_}.png`,S.build))])));s.length&&(G.base=G.base_cloth);let oe=us(G.hairmask,0),D=(_,O)=>oe[Math.min(r.h-1,Math.max(0,Math.round(O)))*r.w+Math.min(r.w-1,Math.max(0,Math.round(_)))]/255,Q=new d(e,{padTop:t.padTop??a.view.padTop,padSide:t.padSide??a.view.padSide,fit:t.fit}),L={base:[0,0,r.w,r.h],...S.layers},I=new u,$=_=>{let O=`cloth_${_.name}`,te=h(L[O],a.mesh.clothCell??8,Sa(G[O]),G[O].width);I.attach(_.name,te),Q.addLayer(O,G[O],te)};s.filter(_=>_.behind).forEach($);let H=h(L.base,a.mesh.baseCell,Sa(G.base),G.base.width,a.mesh.fine),M=[];for(let _=0;_<H.rest.length/2;_++){let O=H.rest[_*2],te=H.rest[_*2+1];M.push(o(O,te,D(O,te)))}Q.addLayer("base",G.base,H,{face:!0});let W=[];i.forEach((_,O)=>{for(let te of ts){let ie=`eye${O}_${te}`,pe=h(L[ie],te==="ball"?a.mesh.eyeBallCell:a.mesh.eyeCell,Sa(G[ie]),G[ie].width),be=[];for(let xe=0;xe<pe.rest.length/2;xe++)be.push(o(pe.rest[xe*2],pe.rest[xe*2+1],0));let ye=Q.addLayer(ie,G[ie],pe,{eyeBall:te==="ball"?O:void 0});W.push({e:_,eye:O,part:te,mesh:pe,W:be,layer:ye})}});let U=null;try{{let _=await $r(x("sprites/sprites.json")),O=Object.fromEntries(await Promise.all(Object.keys(_.layers).map(async te=>[te,await Ir(x(`sprites/${te}.png`,_.build))])));U=y(Q,_,O,h,Sa)}}catch(_){console.warn("eye / mouth sprites not loaded:",_)}s.filter(_=>!_.behind).forEach($);let F=null;try{let _=await $r(x("overlays/overlays.json")),O=Object.fromEntries(await Promise.all(_.overlays.map(async te=>[te.name,await Ir(x(`overlays/${te.file}`))])));F=_p(Q,_,O,h,Sa,o,a.mesh.spriteCell,r.w,r.h,Wp)}catch(_){t.assets?.["overlays/overlays.json"]&&console.warn("overlay layers not loaded:",_)}let K=v.map(_=>{let O=h(L[_.name],a.mesh.tasselCell,Sa(G[_.name]),G[_.name].width);return Q.addLayer(_.name,G[_.name],O)}),X=a.hand?h(L.hand,a.mesh.handCell,Sa(G.hand),G.hand.width):{rest:[],pos:[]},E=[];for(let _=0;_<X.rest.length/2;_++)E.push(m(X.rest[_*2],X.rest[_*2+1]));a.hand&&Q.addLayer("hand",G.hand,X);let Z=new b,J=new Xr(a.view.gazeCenter??[a.head.cx,a.head.cy],!!a.legs,a.arms?a:null);t.lipSync!==void 0&&J.setLipSync(t.lipSync);let V=new Set;J.onMotion=_=>{for(let O of V)O(_)};let ne={},se=1,ce={},j={},T=new Gr(t.expressions===void 0?void 0:ei(t.expressions)),P=!0,z=[0,0];function R(_){let O={...J.update(_)};for(let[pe,be]of Object.entries(ne)){let ye=se*(ce[pe]??1);O[pe]=ye===1?be:(O[pe]??0)+(be-(O[pe]??0))*ye}J.lipOpen!==null&&(O.mouthOpen=J.P.mouthOpen,(!t.preserveMouthForm||ne.mouthForm===void 0)&&(O.mouthForm=J.P.mouthForm));let te=T.apply(O,_),ie=P?te:O;return j=ie,ie}function q(_){let O=R(_),te=Z.step(O,_),ie=H.pos,pe=H.rest;for(let re=0;re<M.length;re++)l(pe[re*2],pe[re*2+1],M[re],O,te,z),ie[re*2]=z[0],ie[re*2+1]=z[1];let be=(re,ue)=>U?.eyesDrawn[ue]?1:re;for(let re of W){let ue=be(re.eye===0?O.eyeROpen:O.eyeLOpen,re.eye),Le=re.eye===0?O.eyeSmile:O.eyeSmileL??O.eyeSmile;re.layer.alpha=p(re.part,ue,Le);let Me=re.mesh.rest,je=re.mesh.pos;for(let He=0;He<re.W.length;He++){let ze=Me[He*2],tt=Me[He*2+1];l(ze,f(re.e,re.part,ze,tt,ue,Le),re.W[He],O,te,z),je[He*2]=z[0],je[He*2+1]=z[1]}}let ye=U?.update(O,te,_,Tp(T.name,J.mode==="manual"?null:J.expr));if(ye)for(let re of W)ye.eyes[re.eye]&&(re.layer.alpha=0);F?.update(O,te,l,z);let xe=X.pos,ve=X.rest,We=c(O);for(let re=0;re<E.length;re++)g(ve[re*2],ve[re*2+1],E[re],O,We,z),xe[re*2]=z[0],xe[re*2+1]=z[1];Z.chains.forEach((re,ue)=>Vp(re,K[ue].mesh)),s.length&&(I.step(O,_,te),I.deform());let Te=a.view.irisTravel??7;Q.draw({angleX:O.angleX,angleY:O.angleY,angleZ:O.angleZ,eyes:[be(O.eyeROpen,0),O.eyeSmile,O.gazeX*Te,-O.gazeY*Te*.6,be(O.eyeLOpen,1),O.eyeSmileL??O.eyeSmile,O.gazeX*Te*.85,-O.gazeY*Te*.6],mouthOpen:ye?.mouthDrawn?0:O.mouthOpen,mouthForm:O.mouthForm,cheek:O.blush,showMesh:!1,originalAlpha:0,joints:[]})}let A=0,k=performance.now(),Y=!1,ee=_=>{let O=Math.min(.05,(_-k)/1e3);k=_,q(O),A=requestAnimationFrame(ee)};return t.manual||(A=requestAnimationFrame(ee)),{motions:[...Object.entries(Jr).map(([_,O])=>({id:_,label:O.label,idle:!1})),...Object.entries(Qr).map(([_,O])=>({id:_,label:O.label,idle:!0}))],setParameters(_,O=1,te={}){ne={..._},se=Math.min(1,Math.max(0,Number(O)||0)),ce=Object.fromEntries(Object.entries(te??{}).map(([ie,pe])=>[ie,Math.min(1,Math.max(0,Number(pe)||0))]))},getParameters(){return{...j}},setVoiceLevel(_){J.setVoiceLevel(_)},setLipSync(_){J.setLipSync(_)},setSpeaking(_){J.setSpeaking(_)},setEmotion(_,O){J.setEmotion(_,O)},setExpression(_,{parameters:O=!0}={}){T.set(_),P=O},setOverlays(_){F?.set(_)},getExpression(){return{name:T.name,active:T.active}},setTalkGain(_){J.talkGain=Math.max(0,Number(_)||0)},play(_){J.hasMotion(_)&&J.playMotion(_)},speakKana(_,O){J.speakKana(String(_??""),O)},holdMouth(_){J.holdMouth(_)},stopLipSync(){J.stopLipSync()},getLipSyncState(){return J.getLipSyncState()},setAutoIdle(_){J.autoIdle=!!_},setLighting(_){Q.setLighting(_)},getLightingStats(){return{...Q.lightingStats}},setAutoMotion(_){J.autoMotion=!!_},setSwayGain(_){Z.gain=_,I.gain=_},setClothTuning(_,O){I.setTuning(_,O)},onMotion(_){return V.add(_),()=>V.delete(_)},advance(_,O=60){if(!Y)if(_===0)q(0);else for(let te=0;te<Math.round(_*O);te++)q(1/O)},advanceParameters(_){Y||R(_)},destroy(){Y||(Y=!0,cancelAnimationFrame(A),V.clear(),Q.destroy())}}}var dd=Object.keys(Qn);async function Kp(e,t){return Zp(e,{...t,rig:Zr(t.rig)})}function er(e){if(!e||typeof e!="object"||Array.isArray(e))throw new Error("avatar.json: expected an object");let t=e,a=[];t.format!=="mesh-avatar"&&a.push('avatar.json.format: expected "mesh-avatar"'),t.version!==1&&a.push(`avatar.json.version: unsupported version ${JSON.stringify(t.version)??"missing"} (expected 1)`),(typeof t.name!="string"||!t.name.trim())&&a.push("avatar.json.name: expected a non-empty string");let n={format:"mesh-avatar",version:1,name:t.name};for(let r of["author","license","thumbnail","source"])t[r]!==void 0&&(typeof t[r]!="string"?a.push(`avatar.json.${r}: expected a string`):n[r]=t[r]);if(t.studio!==void 0){let r=t.studio;!r||typeof r!="object"||Array.isArray(r)||!("version"in r)||typeof r.version!="string"||!r.version.trim()?a.push("avatar.json.studio.version: expected a non-empty string"):n.studio={version:r.version}}if(t.lipSync!==void 0)try{n.lipSync=Kr(t.lipSync)}catch(r){a.push(`avatar.json.lipSync: ${r instanceof Error?r.message:String(r)}`)}if(t.expressions!==void 0)try{n.expressions=ei(t.expressions)}catch(r){a.push(`avatar.json.expressions: ${r instanceof Error?r.message:String(r)}`)}if(a.length)throw new Error(a.join(`
`));return n}function Jp(e){return er({format:"mesh-avatar",version:1,name:e})}var Zn=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Aa=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(a=>typeof a=="number"&&Number.isFinite(a)),Dr=(e,t)=>Object.hasOwn(e,t);function Qp(e){let t=[];function a(v,d=!0){if(!Dr(e,v)){d&&t.push(`${v}: missing file`);return}let h=e[v];if(!(h instanceof Uint8Array)){t.push(`${v}: JSON bytes are required`);return}let b;try{b=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(h))}catch{t.push(`${v}: invalid UTF-8 JSON`);return}if(!Zn(b)){t.push(`${v}: expected an object`);return}return b}function n(v,d,h=!0){return v.version===1||h&&v.version===void 0?!0:(t.push(`${d}.version: unsupported version ${JSON.stringify(v.version)??"missing"} (expected 1)`),!1)}function r(v){if(!Dr(e,v)){t.push(`${v}: missing file`);return}let d=e[v],h=d instanceof Uint8Array?d.byteLength:d?.size;(!Number.isSafeInteger(h)||h<=0)&&t.push(`${v}: expected a non-empty file`)}function i(v,d,h,b){if(!Zn(v)){t.push(`${d}.layers: expected a layer rectangle map`);return}for(let[u,s]of Object.entries(v)){let y=`${d}.layers.${u}`;if(!/^[A-Za-z0-9_-]+$/.test(u)){t.push(`${y}: expected a safe layer name (letters, digits, hyphens or underscores)`);continue}!Aa(s,4)||!s.every(Number.isInteger)||s[0]<0||s[1]<0||s[2]<=0||s[3]<=0?t.push(`${y}: expected [x, y, width, height] with non-negative integer origins and positive integer dimensions`):b&&(s[0]+s[2]>b[0]||s[1]+s[3]>b[1])&&t.push(`${y}: rectangle must stay inside the image`),r(`${h}/${u}.png`)}return v}function o(v,d){(typeof v.build!="string"||!v.build.trim())&&t.push(`${d}.build: expected a non-empty string`)}let l=a("avatar.json",!1);if(l)try{er(l)}catch(v){t.push(v.message)}let f=a("rig.json"),p;if(f&&n(f,"rig.json",!1)){let v=os(f);t.push(...v.map(d=>`rig.json: ${d}`)),v.length||(p=f)}r("built/base.png"),r("built/hairmask.png"),p?.cloth?.length&&r("built/base_cloth.png");let m=a("built/layers.json");if(m&&n(m,"built/layers.json")){o(m,"built/layers.json");let v;!Aa(m.size,2)||!m.size.every(h=>Number.isInteger(h)&&h>0)?t.push("built/layers.json.size: expected [width, height] with positive integer dimensions"):(v=m.size,p&&(v[0]!==p.image.width||v[1]!==p.image.height)&&t.push("built/layers.json.size: must match rig.json.image"));let d=i(m.layers,"built/layers.json","built",v);if(p&&d){let h=[...p.eyes.flatMap((b,u)=>["ball","low","crease","lash"].map(s=>`eye${u}_${s}`)),...p.hand?["hand"]:[],...(p.accessories??[]).map(b=>b.name),...(p.cloth??[]).map(b=>`cloth_${b.name}`)];for(let b of h)Dr(d,b)||t.push(`built/layers.json.layers.${b}: missing required layer`)}!Array.isArray(m.eyes)||m.eyes.length!==2?t.push("built/layers.json.eyes: expected two eye curves"):m.eyes.forEach((h,b)=>{let u=`built/layers.json.eyes[${b}]`;if(!Zn(h)){t.push(`${u}: expected an object`);return}Aa([h.x0,h.x1],2)&&h.x0<h.x1||t.push(`${u}: expected finite x0 < x1`);for(let s of["top","bot"])Aa(h[s],24)||t.push(`${u}.${s}: expected 24 finite numbers`);if(Aa(h.top,24)&&Aa(h.bot,24)&&h.top.some((s,y)=>s>h.bot[y])&&t.push(`${u}.top: must not exceed bottom curve`),p)for(let s of["x0","x1","top","bot"]){let y=h[s],w=p.eyes[b][s];(Array.isArray(w)?Aa(y,w.length)&&y.every((x,S)=>x===w[S]):y===w)||t.push(`${u}.${s}: must match rig.json.eyes[${b}].${s}`)}})}let c=a("built/sprites/sprites.json",!1);c&&n(c,"built/sprites/sprites.json")&&(o(c,"built/sprites/sprites.json"),i(c.layers,"built/sprites/sprites.json","built/sprites",p?[p.image.width,p.image.height]:void 0));let g=a("built/overlays/overlays.json",!1);if(g&&n(g,"built/overlays/overlays.json"))if(!Array.isArray(g.overlays))t.push("built/overlays/overlays.json.overlays: expected an array");else{let v=new Set;for(let[d,h]of g.overlays.entries()){let b=`built/overlays/overlays.json.overlays[${d}]`;if(!Zn(h)||typeof h.name!="string"||!/^[A-Za-z0-9_-]+$/.test(h.name)||typeof h.file!="string"||!/^[A-Za-z0-9_-]+\.png$/.test(h.file)){t.push(`${b}: expected { name, file } with safe names`);continue}v.has(h.name)&&t.push(`${b}.name: duplicate overlay name`),v.add(h.name),r(`built/overlays/${h.file}`)}}return t}var Rt=Uint8Array,Ga=Uint16Array,ec=Int32Array,fs=new Rt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),hs=new Rt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),tc=new Rt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ms=function(e,t){for(var a=new Ga(31),n=0;n<31;++n)a[n]=t+=1<<e[n-1];for(var r=new ec(a[30]),n=1;n<30;++n)for(var i=a[n];i<a[n+1];++i)r[i]=i-a[n]<<5|n;return{b:a,r}},bs=ms(fs,2),ys=bs.b,ac=bs.r;ys[28]=258,ac[258]=28;var vs=ms(hs,0),nc=vs.b,gd=vs.r,Wr=new Ga(32768);for(Re=0;Re<32768;++Re)la=(Re&43690)>>1|(Re&21845)<<1,la=(la&52428)>>2|(la&13107)<<2,la=(la&61680)>>4|(la&3855)<<4,Wr[Re]=((la&65280)>>8|(la&255)<<8)>>1;var la,Re,bn=(function(e,t,a){for(var n=e.length,r=0,i=new Ga(t);r<n;++r)e[r]&&++i[e[r]-1];var o=new Ga(t);for(r=1;r<t;++r)o[r]=o[r-1]+i[r-1]<<1;var l;if(a){l=new Ga(1<<t);var f=15-t;for(r=0;r<n;++r)if(e[r])for(var p=r<<4|e[r],m=t-e[r],c=o[e[r]-1]++<<m,g=c|(1<<m)-1;c<=g;++c)l[Wr[c]>>f]=p}else for(l=new Ga(n),r=0;r<n;++r)e[r]&&(l[r]=Wr[o[e[r]-1]++]>>15-e[r]);return l}),yn=new Rt(288);for(Re=0;Re<144;++Re)yn[Re]=8;var Re;for(Re=144;Re<256;++Re)yn[Re]=9;var Re;for(Re=256;Re<280;++Re)yn[Re]=7;var Re;for(Re=280;Re<288;++Re)yn[Re]=8;var Re,xs=new Rt(32);for(Re=0;Re<32;++Re)xs[Re]=5;var Re;var rc=bn(yn,9,1);var ic=bn(xs,5,1),Nr=function(e){for(var t=e[0],a=1;a<e.length;++a)e[a]>t&&(t=e[a]);return t},Ut=function(e,t,a){var n=t/8|0;return(e[n]|e[n+1]<<8)>>(t&7)&a},qr=function(e,t){var a=t/8|0;return(e[a]|e[a+1]<<8|e[a+2]<<16)>>(t&7)},oc=function(e){return(e+7)/8|0},ti=function(e,t,a){return(t==null||t<0)&&(t=0),(a==null||a>e.length)&&(a=e.length),new Rt(e.subarray(t,a))},sc=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Ft=function(e,t,a){var n=new Error(t||sc[e]);if(n.code=e,Error.captureStackTrace&&Error.captureStackTrace(n,Ft),!a)throw n;return n},lc=function(e,t,a,n){var r=e.length,i=n?n.length:0;if(!r||t.f&&!t.l)return a||new Rt(0);var o=!a,l=o||t.i!=2,f=t.i;o&&(a=new Rt(r*3));var p=function(P){var z=a.length;if(P>z){var R=new Rt(Math.max(z*2,P));R.set(a),a=R}},m=t.f||0,c=t.p||0,g=t.b||0,v=t.l,d=t.d,h=t.m,b=t.n,u=r*8;do{if(!v){m=Ut(e,c,1);var s=Ut(e,c+1,3);if(c+=3,s)if(s==1)v=rc,d=ic,h=9,b=5;else if(s==2){var y=Ut(e,c,31)+257,w=Ut(e,c+10,15)+4,x=y+Ut(e,c+5,31)+1;c+=14;for(var S=new Rt(x),B=new Rt(19),G=0;G<w;++G)B[tc[G]]=Ut(e,c+G*3,7);c+=w*3;for(var oe=Nr(B),D=(1<<oe)-1,Q=bn(B,oe,1),G=0;G<x;){var L=Q[Ut(e,c,D)];c+=L&15;var I=L>>4;if(I<16)S[G++]=I;else{var $=0,H=0;for(I==16?(H=3+Ut(e,c,3),c+=2,$=S[G-1]):I==17?(H=3+Ut(e,c,7),c+=3):I==18&&(H=11+Ut(e,c,127),c+=7);H--;)S[G++]=$}}var M=S.subarray(0,y),W=S.subarray(y);h=Nr(M),b=Nr(W),v=bn(M,h,1),d=bn(W,b,1)}else Ft(1);else{var I=oc(c)+4,U=e[I-4]|e[I-3]<<8,F=I+U;if(F>r){f&&Ft(0);break}l&&p(g+U),a.set(e.subarray(I,F),g),t.b=g+=U,t.p=c=F*8,t.f=m;continue}if(c>u){f&&Ft(0);break}}l&&p(g+131072);for(var K=(1<<h)-1,X=(1<<b)-1,E=c;;E=c){var $=v[qr(e,c)&K],Z=$>>4;if(c+=$&15,c>u){f&&Ft(0);break}if($||Ft(2),Z<256)a[g++]=Z;else if(Z==256){E=c,v=null;break}else{var J=Z-254;if(Z>264){var G=Z-257,V=fs[G];J=Ut(e,c,(1<<V)-1)+ys[G],c+=V}var ne=d[qr(e,c)&X],se=ne>>4;ne||Ft(3),c+=ne&15;var W=nc[se];if(se>3){var V=hs[se];W+=qr(e,c)&(1<<V)-1,c+=V}if(c>u){f&&Ft(0);break}l&&p(g+131072);var ce=g+J;if(g<W){var j=i-W,T=Math.min(W,ce);for(j+g<0&&Ft(3);g<T;++g)a[g]=n[j+g]}for(;g<ce;++g)a[g]=a[g-W]}}t.l=v,t.p=E,t.b=g,t.f=m,v&&(m=1,t.m=h,t.d=d,t.n=b)}while(!m);return g!=a.length&&o?ti(a,0,g):a.subarray(0,g)};var pc=new Rt(0);var ta=function(e,t){return e[t]|e[t+1]<<8},It=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},jr=function(e,t){return It(e,t)+It(e,t+4)*4294967296};function cc(e,t){return lc(e,{i:2},t&&t.out,t&&t.dictionary)}var Vr=typeof TextDecoder<"u"&&new TextDecoder,dc=0;try{Vr.decode(pc,{stream:!0}),dc=1}catch{}var gc=function(e){for(var t="",a=0;;){var n=e[a++],r=(n>127)+(n>223)+(n>239);if(a+r>e.length)return{s:t,r:ti(e,a-1)};r?r==3?(n=((n&15)<<18|(e[a++]&63)<<12|(e[a++]&63)<<6|e[a++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):r&1?t+=String.fromCharCode((n&31)<<6|e[a++]&63):t+=String.fromCharCode((n&15)<<12|(e[a++]&63)<<6|e[a++]&63):t+=String.fromCharCode(n)}};function uc(e,t){if(t){for(var a="",n=0;n<e.length;n+=16384)a+=String.fromCharCode.apply(null,e.subarray(n,n+16384));return a}else{if(Vr)return Vr.decode(e);var r=gc(e),i=r.s,a=r.r;return a.length&&Ft(8),i}}var fc=function(e,t){return t+30+ta(e,t+26)+ta(e,t+28)},hc=function(e,t,a){var n=ta(e,t+28),r=ta(e,t+30),i=uc(e.subarray(t+46,t+46+n),!(ta(e,t+8)&2048)),o=t+46+n,l=mc(e,o,r,a,It(e,t+20),It(e,t+24),It(e,t+42)),f=l[0],p=l[1],m=l[2];return[ta(e,t+10),f,p,i,o+r+ta(e,t+32),m]},mc=function(e,t,a,n,r,i,o){var l=r==4294967295,f=i==4294967295,p=o==4294967295,m=t+a,c=l+f+p;if(n&&c){for(;t+4<m;t+=4+ta(e,t+2))if(ta(e,t)==1)return[l?jr(e,t+4+8*f):r,f?jr(e,t+4):i,p?jr(e,t+4+8*(f+l)):o,1];n<2&&Ft(13)}return[r,i,o,0]};function bc(e,t){for(var a={},n=e.length-22;It(e,n)!=101010256;--n)(!n||e.length-n>65558)&&Ft(13);var r=ta(e,n+8);if(!r)return{};var i=It(e,n+16),o=It(e,n-20)==117853008;if(o){var l=It(e,n-12);o=It(e,l)==101075792,o&&(r=It(e,l+32),i=It(e,l+48))}for(var f=t&&t.filter,p=0;p<r;++p){var m=hc(e,i,o),c=m[0],g=m[1],v=m[2],d=m[3],h=m[4],b=m[5],u=fc(e,b);i=h,(!f||f({name:d,size:g,originalSize:v,compression:c}))&&(c?c==8?a[d]=cc(e.subarray(u,u+g),{out:new Rt(v)}):Ft(14,"unknown compression type "+c):a[d]=ti(e,u,u+g))}return a}var as=200,ns=64*1024*1024,rs=new TextDecoder("utf-8",{fatal:!0});function ws(e){if(!e||e.startsWith("/")||/^[A-Za-z]:/.test(e)||e.includes("\\")||e.includes("\0")||e.split("/").includes(".."))throw new Error(`ZIP entry ${JSON.stringify(e)}: path must be relative, without .. or backslashes`)}function yc(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),a=(g="(archive)")=>{throw new Error(`ZIP entry ${JSON.stringify(g)}: invalid or truncated ZIP`)},n=g=>g>=0&&g+2<=e.length?t.getUint16(g,!0):a(),r=g=>g>=0&&g+4<=e.length?t.getUint32(g,!0):a(),i=e.length-22;for(;i>=Math.max(0,e.length-65557)&&!(r(i)===101010256&&i+22+n(i+20)===e.length);i--);(i<0||i<e.length-65557)&&a(),(n(i+4)||n(i+6)||n(i+8)!==n(i+10))&&a();let o=n(i+10),l=r(i+16),f=l+r(i+12);f!==i&&a();let p=[],m=new Set,c=l;for(let g=0;g<o;g++){(c+46>f||r(c)!==33639248)&&a();let v=n(c+28),d=c+46+v+n(c+30)+n(c+32);d>f&&a();let h;try{h=rs.decode(e.subarray(c+46,c+46+v))}catch{throw new Error("ZIP entry (invalid UTF-8 name): invalid filename")}if(ws(h),g>=as)throw new Error(`ZIP entry ${JSON.stringify(h)}: more than ${as} entries`);if(m.has(h))throw new Error(`ZIP entry ${JSON.stringify(h)}: duplicate entry`);m.add(h);let b=r(c+24),u=r(c+20),s=r(c+42);if(b>ns||u>ns)throw new Error(`ZIP entry ${JSON.stringify(h)}: exceeds 64 MB`);if(n(c+10)!==0)throw new Error(`ZIP entry ${JSON.stringify(h)}: expected stored compression (method 0)`);if(n(c+8)&1)throw new Error(`ZIP entry ${JSON.stringify(h)}: encrypted entries are not supported`);(u!==b||s+30>l||r(s)!==67324752)&&a(h);let y=s+30+n(s+26)+n(s+28);(y+b>l||n(s+8)!==0||n(s+6)!==n(c+8))&&a(h);let w;try{w=rs.decode(e.subarray(s+30,s+30+n(s+26)))}catch{a(h)}w!==h&&a(h),p.push({name:h,offset:s,start:y,size:b,central:c}),c=d}return c!==f&&a(),{files:p}}function vc(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),a=yc(t),n=bc(t,{filter:i=>i.name!=="__proto__"}),r=Object.create(null);for(let i of a.files){let o=i.name==="__proto__"?t.slice(i.start,i.start+i.size):n[i.name];if(!(o instanceof Uint8Array)||o.length!==i.size)throw new Error(`ZIP entry ${JSON.stringify(i.name)}: invalid size`);r[i.name]=o}return r}var xc=e=>JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(e));function Xa(e,t){try{return xc(e)}catch{throw new Error(`${t}: invalid UTF-8 JSON`)}}function ks(e,t,a,n){return["layers.json","base.png","hairmask.png",...n?.cloth?.length?["base_cloth.png"]:[],...Object.keys(e?.layers??{}).map(r=>`${r}.png`),...t?["sprites/sprites.json",...Object.keys(t.layers??{}).map(r=>`sprites/${r}.png`)]:[],...a?["overlays/overlays.json",...(Array.isArray(a.overlays)?a.overlays:[]).flatMap(r=>typeof r?.file=="string"?[`overlays/${r.file}`]:[])]:[]]}function Ms(e){let t=Qp(e);if(t.length)throw new Error(t.join(`
`))}function Ss(e){return!!e&&typeof e=="object"&&"manifest"in e&&"rig"in e&&"assets"in e&&"release"in e}function Hr(e){let t=vc(e);if(!Object.hasOwn(t,"avatar.json"))throw new Error("avatar.json: missing file in .mavatar archive");Ms(t);let a=er(Xa(t["avatar.json"],"avatar.json")),n=Zr(Xa(t["rig.json"],"rig.json")),r=t["built/overlays/overlays.json"]?Xa(t["built/overlays/overlays.json"],"built/overlays/overlays.json"):void 0,i=ks(Xa(t["built/layers.json"],"built/layers.json"),t["built/sprites/sprites.json"]?Xa(t["built/sprites/sprites.json"],"built/sprites/sprites.json"):void 0,r,n),o={},l=[],f=()=>{l.splice(0).forEach(p=>URL.revokeObjectURL(p))};try{for(let p of new Set(i)){let m=URL.createObjectURL(new Blob([new Uint8Array(t[`built/${p}`])],{type:p.endsWith(".json")?"application/json":"image/png"}));l.push(m),o[p]=m}}catch(p){throw f(),p}return{manifest:a,rig:n,assets:o,release:f}}async function wc(e,t={}){if(Ss(e))return e;if(e instanceof Blob)return Hr(await e.arrayBuffer());if(e instanceof ArrayBuffer||e instanceof Uint8Array)return Hr(e);let a=new URL(e,typeof location>"u"?void 0:location.href);if(/\.mavatar$/i.test(a.pathname)){let b=await fetch(a);if(!b.ok)throw new Error(`.mavatar: could not load (${b.status})`);return Hr(await b.arrayBuffer())}a.pathname.endsWith("/")||(a.pathname+="/");let n=b=>{let u=new URL(a);return u.pathname+=b.split("/").map(encodeURIComponent).join("/"),t.version!==void 0&&u.searchParams.set("v",String(t.version)),u.href},r={};async function i(b,u=!1){let s=await fetch(n(b));if(u&&(s.status===404||s.ok&&s.headers.get("content-type")?.includes("text/html")))return;if(!s.ok)throw new Error(`${b}: could not load (${s.status})`);let y=new Uint8Array(await s.arrayBuffer());return r[b]=y,Xa(y,b)}let o=t.rigFile??"rig.json";ws(o);let[l,f,p,m,c]=await Promise.all([i(o),i("built/layers.json"),i("avatar.json",!0),i("built/sprites/sprites.json",!0),i("built/overlays/overlays.json",!0)]);Array.isArray(l?.eyes)&&Array.isArray(f?.eyes)&&(l.eyes=l.eyes.map((b,u)=>{if(!b||typeof b!="object")return b;let s={...b};for(let y of["x0","x1","top","bot"])s[y]===void 0&&(s[y]=f.eyes[u]?.[y]);return s})),r["rig.json"]=new TextEncoder().encode(JSON.stringify(l));let g=ks(f,m,c,l);for(let b of g)b.endsWith(".png")&&(r[`built/${b}`]={size:1});Ms(r);let v=Zr(l),d=Object.fromEntries(g.map(b=>[b,n(`built/${b}`)])),h=decodeURIComponent(a.pathname.split("/").filter(Boolean).at(-1)??"Avatar");return{manifest:p===void 0?Jp(h):er(p),rig:v,assets:d,release(){}}}async function As(e,t,a={}){let n=!Ss(t),r=await wc(t);try{let i=a.lipSync===void 0?r.manifest.lipSync:{...r.manifest.lipSync,...Kr(a.lipSync)},o=a.expressions===void 0?r.manifest.expressions:Gp(r.manifest.expressions,ei(a.expressions)),l=await Kp(e,{...a,...i===void 0?{}:{lipSync:i},...o===void 0?{}:{expressions:o},rig:r.rig,assets:r.assets}),f=l.destroy.bind(l),p=!1;return Object.assign(l,{package:r,destroy(){if(!p){p=!0;try{f()}finally{n&&r.release()}}}})}catch(i){throw n&&r.release(),i}}var ai=Object.freeze(["default","sakura","cyber","moonlight"]),Es=Object.freeze({"grab-nape-squint.webp":"grab_nape","grab-nape.webp":"grab_nape","idle.webp":"idle","idle-2.webp":"idle","idle-3.webp":"idle","hum.webp":"idle","thinking.webp":"thinking","asking.webp":"thinking","writing.webp":"working","typing-bongo.webp":"working","reading.webp":"working","running.webp":"working","searching.webp":"working","delegating.webp":"working","listening.webp":"working","compact.webp":"working","happy.webp":"happy","pat.webp":"happy","puffed.webp":"happy","coaxed.webp":"happy","forgiven.webp":"happy","proud.webp":"happy","surprised.webp":"happy","stretch.webp":"stretch","sulk.webp":"sulk","tired.webp":"sulk","sleeping.webp":"sleeping"}),Ts=Object.freeze({idle:"idle",bored:"idle",thinking:"thinking",planning:"thinking",writing:"working",coding:"working",working:"working",reading:"working",terminal:"working",searching:"working",browser:"working",delegating:"working",listening:"working",happy:"happy",pat:"happy",puffed:"happy",coaxed:"happy",forgiven:"happy",proud:"happy",praising:"happy",surprised:"happy",stretch:"stretch",sulk:"sulk",tired:"sulk",sleeping:"sleeping",grab_nape:"grab_nape"}),hd=Object.freeze({idle:"open",working:"open",thinking:"open",happy:"smile",stretch:"closed_then_open",sulk:"open",sleeping:"closed",grab_nape:"squint_baked"});function Ls(e,{isDragging:t=!1,headpat:a=!1,isPeeking:n=!1,isTyping:r=!1,isWalking:i=!1,hasOverrideSprite:o=!1,overrideSprite:l=""}={}){if(n||i)return null;if(t)return"grab_nape";if(a)return"happy";if(r)return"working";if(o&&l){let p=String(l).toLowerCase();return Object.prototype.hasOwnProperty.call(Es,p)?Es[p]:null}let f=String(e||"idle").toLowerCase();return Object.prototype.hasOwnProperty.call(Ts,f)?Ts[f]:null}function kc(e){return!Number.isFinite(e)||e<0||e>=.16?1:e<.02?1-e/.02*.85:e<.12?0:.35+(e-.12)/.04*.65}var tr=new Map;async function Mc(e){if(tr.has(e))return tr.get(e);let t=fetch(e).then(a=>{if(!a.ok)throw new Error(`Failed to fetch ${e} (${a.status})`);return a.arrayBuffer()}).catch(a=>{throw tr.delete(e),a});return tr.set(e,t),t}function me(e,t,a){return Math.max(t,Math.min(a,e))}var Xt=Object.freeze({codingBreathPeriodSec:3.8,workingBreathPeriodSec:3.9,thinkingBreathPeriodSec:4.2,eyeScanLinePeriodSec:3.4,nodPeriodSec:5,nodDurationSec:1.1,nodPitchDeg:1.5,nodTiltDeg:1.25});function ni(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Sc(e,{activity:t="reading",smoothX:a=0,smoothY:n=0,blinkVal:r=1}={}){let i=String(t||"reading").toLowerCase(),o=i==="thinking"||i==="planning",l=i==="writing"||i==="coding"||i==="working",f=i==="reading"||i==="searching"||i==="browser",p=o?Xt.thinkingBreathPeriodSec:l?Xt.codingBreathPeriodSec:Xt.workingBreathPeriodSec,m=.5+.5*Math.sin(e*Math.PI*2/p),c=Xt.nodPeriodSec,g=Math.floor(e/c),v=e-g*c,d=0;if(v>=.4&&v<=.4+Xt.nodDurationSec){let s=Math.sin((v-.4)/Xt.nodDurationSec*Math.PI);d=s*s}let h=g%2===0?1:-1,b=-Xt.nodPitchDeg*d,u=Xt.nodTiltDeg*d*h;if(l)return{eyeOpen:r,breathPeriodSec:p,breath:m,angleX:me(a*2.2+Math.sin(e*.42)*.75,-7,7),angleY:me(-2.4-n*1.1+m*.45+b,-8,4),angleZ:me(Math.sin(e*.3)*.35+u*.75,-5,5),bodyAngleX:me(a*.45,-1.5,1.5),bodyAngleZ:me(Math.sin(e*.25)*.22+u*.12,-1.5,1.5),gazeX:me(Math.sin(e*.55)*.14+a*.18,-.55,.55),gazeY:me(-.24-n*.1+Math.cos(e*.45)*.025,-.5,.2),armSwingL:.015*m,armSwingR:.015*m,elbowBendL:.14,elbowBendR:.14};if(o)return{eyeOpen:r,breathPeriodSec:p,breath:m,angleX:me(-3.8+a*4.2+Math.sin(e*.45)*.8,-10,10),angleY:me(2.6-n*2.2+m*.7+b*.65,-8,10),angleZ:me(-4.2+Math.sin(e*.38)*.7+u*.85,-9,9),bodyAngleX:me(a*1.1+Math.sin(e*.35)*.4,-3,3),bodyAngleZ:me(Math.sin(e*.35)*.55+u*.25,-3,3),gazeX:me(-.34+a*.22+Math.sin(e*.45)*.09,-.75,.75),gazeY:me(.26-n*.16+Math.cos(e*.35)*.05,-.4,.75),armSwingL:.02*m,armSwingR:.02*m,elbowBendL:.08,elbowBendR:.08};if(f){let s=Xt.eyeScanLinePeriodSec,y=Math.floor(e/s),w=(e-y*s)/s,x=w<.8?-.44+ni(w/.8)*.88:.44-ni((w-.8)/.2)*.88,S=y%3*.06,B=(y+1)%3*.06,G=w>=.8?ni((w-.8)/.2):0,oe=-.16-(S+(B-S)*G);return{eyeOpen:r,breathPeriodSec:p,breath:m,angleX:me(a*2.6+x*1.6,-8,8),angleY:me(-1.8-n*1.4+m*.55+b,-8,6),angleZ:me(Math.sin(e*.32)*.5+u,-6,6),bodyAngleX:me(a*.8+Math.sin(e*.28)*.35,-2.5,2.5),bodyAngleZ:me(Math.sin(e*.28)*.4+u*.2,-2.5,2.5),gazeX:me(x+a*.16,-.75,.75),gazeY:me(oe-n*.1,-.55,.35),armSwingL:.03*m,armSwingR:.03*m,elbowBendL:.12,elbowBendR:.12}}return{eyeOpen:r,breathPeriodSec:p,breath:m,angleX:me(a*3+Math.sin(e*.42)*1.1,-9,9),angleY:me(-1.5-n*1.6+m*.6+b,-8,6),angleZ:me(Math.sin(e*.36)*.55+u,-6,6),bodyAngleX:me(a*.9+Math.sin(e*.3)*.4,-2.5,2.5),bodyAngleZ:me(Math.sin(e*.3)*.45+u*.2,-2.5,2.5),gazeX:me(Math.sin(e*.48)*.16+a*.22,-.65,.65),gazeY:me(-.14-n*.14,-.5,.35),armSwingL:.03*m,armSwingR:.03*m,elbowBendL:.1,elbowBendR:.1}}function ar(e){if(!e)return;let t=Math.min(2,window.devicePixelRatio||1),a=e.parentElement,n=e.clientWidth||a?.clientWidth||175,r=e.clientHeight||a?.clientHeight||202,i=Math.max(1,Math.round(n*t)),o=Math.max(1,Math.round(r*t));(e.width!==i||e.height!==o)&&(e.width=i,e.height=o)}function _s({canvas:e,grabCanvas:t=null,mavatarBaseUrl:a="/mavatar",resolveMavatarBytes:n=null,initialSkin:r="default",onReady:i=null,onFallback:o=null}={}){let l=e,f=t||(()=>{let V=document.createElement("canvas");return V.className="gp-mavatar-canvas gp-mavatar-grab",V.setAttribute("data-variant","grab_nape"),V.setAttribute("aria-hidden","true"),l&&l.parentElement&&l.parentElement.appendChild(V),V})();f.setAttribute("data-variant","grab_nape");let p=null,m=null,c=ai.includes(r)?r:"default",g="idle",v="reading",d=0,h=!1,b=!1,u=!1,s=null,y=0,w=0,x=0,S=0,B=0,G=0,oe=0,D=0,Q=0,L=0,I=2.6,$=-10,H=0;function M(V=performance.now()){return H>V&&g!=="grab_nape"&&g!=="sleeping"&&g!=="stretch"}function W(V){p&&(V==="happy"||M()?p.setExpression("smile"):p.setExpression("neutral"))}function U(){let V=h&&g!=="grab_nape"&&!!p,ne=h&&g==="grab_nape"&&!!m;l&&l.classList.toggle("is-active",V),f&&(l&&l.parentElement&&f.parentElement!==l.parentElement&&l.parentElement.appendChild(f),f.classList.toggle("is-active",ne))}function F(V){if(D=0,b||!h||document.hidden)return;let ne=Q?me((V-Q)/1e3,.004,.05):1/60;Q=V,L+=ne;let se=1-Math.exp(-ne*8.5);if(S+=(w-S)*se,B+=(x-B)*se,g==="grab_nape"&&m){ar(f);let re=L,ue=Math.sin(re*4.4),Le=Math.sin(re*5.8),Me=me(G/520,-1.25,1.25),je=.5+.5*Math.sin(re*Math.PI*2*.45);m.setExpression("neutral"),m.setParameters({angleX:me(-Me*14+ue*5.5,-24,24),angleY:me(-5+Math.sin(re*3.6)*3.2,-12,8),angleZ:me(-oe*.65+ue*7.5,-24,24),bodyAngleX:me(-Me*8.2+ue*2.2,-10,10),bodyAngleZ:me(-oe*.58-Me*3+ue*5.5,-10,10),gazeX:0,gazeY:0,eyeLOpen:1,eyeROpen:1,eyeSmile:0,eyeSmileL:0,armSwingL:me(.42+Le*.55-Me*.45,-1,1),armSwingR:me(.42-Le*.55+Me*.45,-1,1),elbowBendL:me(.32+.24*Math.sin(re*5.8),0,1),elbowBendR:me(.32+.24*Math.cos(re*5.8),0,1),breath:je},1),m.advance(ne,1/ne),D=requestAnimationFrame(F);return}if(!p)return;ar(l);let ce=M(),j=ce?"happy":g;W(j),(j==="idle"||j==="working"||j==="thinking"||j==="sulk"||j==="stretch"&&L-d>=2.05)&&L>=I&&($=L,I=L+3.2+(Math.sin(L*12.9898)*.5+.5)*2.4);let P=kc(L-$),z=j==="sleeping"?.22:j==="thinking"?1/Xt.thinkingBreathPeriodSec:j==="working"?1/Xt.workingBreathPeriodSec:.31,R=.5+.5*Math.sin(L*Math.PI*2*z),q=0,A=0,k=0,Y=0,ee=0,_=0,O=0,te=1,ie=0,pe=0,be=0,ye=0,xe=0,ve=0,We=0,Te=0;if(j==="sleeping")te=0,q=Math.sin(L*.5)*2,A=-6.5+R*2.6,k=5.5+Math.sin(L*.4)*1.4,ee=1.5;else if(j==="working"||j==="thinking"){let re=Sc(L,{activity:j==="thinking"?"thinking":v,smoothX:S,smoothY:B,blinkVal:P});te=re.eyeOpen,R=re.breath,q=re.angleX,A=re.angleY,k=re.angleZ,Y=re.bodyAngleX,ee=re.bodyAngleZ,_=re.gazeX,O=re.gazeY,xe=re.armSwingL,ve=re.armSwingR,We=re.elbowBendL,Te=re.elbowBendR}else if(j==="happy")te=0,ie=1,pe=ce?.68:.45,be=.22,q=me(Math.sin(L*3.8)*8.5+S*5,-18,18),A=me(Math.abs(Math.sin(L*4.4))*5.5+R*1.5,-8,15),k=me(Math.sin(L*3.8)*7.8,-13,13),Y=me(Math.sin(L*3.8)*2.8,-6,6),ee=me(Math.sin(L*3.8+.3)*3.6,-7,7);else if(j==="stretch"){let re=Math.max(0,L-d);if(re<1.85){let ue=Math.sin(re/1.85*Math.PI);te=0,A=18*ue,k=Math.sin(re*2.1)*4.5*ue,Y=me(-5.5*ue,-8,8),ee=Math.sin(re*2.1)*2.8*ue,xe=-.55*ue,ve=-.55*ue,We=.15*ue,Te=.15*ue}else if(re<2.1){let ue=(re-1.85)/.25;te=me(ue,0,1),A=R*1.6,k=Math.sin(L*.6)*1.6}else te=P,A=R*1.6,k=Math.sin(L*.6)*1.6}else j==="sulk"?(te=P,be=-.28,ye=-.35,q=me(Math.sin(L*1.4)*3.5+S*4,-12,12),A=me(-9.5+R*1.2,-16,4),k=me(Math.sin(L*2.4)*5,-10,10),ee=me(Math.sin(L*2.4)*2.2,-5,5),_=me(Math.sin(L*1.2)*.22+S*.3,-.7,.7),O=-.35):(te=P,q=me(S*22+Math.sin(L*.7)*2.8,-28,28),A=me(-B*15+Math.cos(L*.55)*1.8+R*1.4,-20,20),k=me(-S*6.5+Math.sin(L*.45)*2,-11,11),Y=me(S*5.5,-8,8),ee=me(Math.sin(L*.45)*1.8,-5,5),_=me(S*.95,-1,1),O=me(-B*.85,-1,1));p.setParameters({angleX:q,angleY:A,angleZ:k,bodyAngleX:Y,bodyAngleZ:ee,gazeX:_,gazeY:O,eyeLOpen:te,eyeROpen:te,eyeSmile:ie,eyeSmileL:ie,blush:pe,browY:be,browAngle:ye,armSwingL:xe,armSwingR:ve,elbowBendL:We,elbowBendR:Te,breath:R},1),p.advance(ne,1/ne),D=requestAnimationFrame(F)}function K(){!D&&!b&&h&&!document.hidden&&(p||m)&&(Q=0,D=requestAnimationFrame(F))}function X(){D&&(cancelAnimationFrame(D),D=0)}async function E(V,ne,se){let ce=typeof n=="function"?n(ne):null;if(!ce){let T=await Mc(se);ce=new Uint8Array(T.slice(0))}if(!ce)throw new Error(`Missing mavatar archive ${ne}`);let j=await As(V,ce,{manual:!0});return j.setAutoIdle(!1),j.setAutoMotion(!1),j}async function Z(V){let ne=ai.includes(V)?V:"default";if(p&&m&&ne===c)return!0;let se=++y;c=ne;let ce=a.replace(/\/$/,"");try{ar(l),ar(f);let j=await E(l,ne,`${ce}/${ne}.mavatar`);if(b||se!==y){try{j.destroy()}catch{}return!1}let T=null;try{T=await E(f,`${ne}-grab-nape`,`${ce}/${ne}-grab-nape.mavatar`)}catch{T=null}if(b||se!==y){try{j.destroy()}catch{}try{T?.destroy()}catch{}return!1}if(p)try{p.destroy()}catch{}if(m)try{m.destroy()}catch{}return p=j,m=T,u=!1,W(g),U(),typeof i=="function"&&i(),K(),!0}catch(j){return se===y&&(u=!0,s=String(j?.message||j),typeof o=="function"&&o(j)),!1}}let J=()=>{document.hidden?X():K()};return document.addEventListener("visibilitychange",J),Z(c),{setMode(V,{activity:ne=""}={}){if(ne&&(v=String(ne)),!V){h=!1,U(),X();return}V!==g&&(g=V,d=L,W(V)),h=!0,U(),K()},setActivity(V){V&&(v=String(V))},setSkin(V){let ne=ai.includes(V)?V:"default";ne!==c&&Z(ne)},setPointer(V,ne){w=me(V,-1,1),x=me(ne,-1,1)},setDragMotion({vx:V=0,angleDeg:ne=0}={}){G=Number.isFinite(V)?V:0,oe=Number.isFinite(ne)?ne:0},triggerPokeShy(V=2800){let ne=Math.max(1200,Number(V)||2800);H=performance.now()+ne,W("happy")},clearPokeShy(){H=0,W(g)},isReadyForMode(V){return u?!1:V==="grab_nape"?!!m:!!p},isReady(){return!!p&&!u},getLastError(){return s},destroy(){if(b=!0,X(),document.removeEventListener("visibilitychange",J),p){try{p.destroy()}catch{}p=null}if(m){try{m.destroy()}catch{}m=null}try{!t&&f.parentElement&&f.remove()}catch{}}}}function Cs({isEnabled:e=()=>!0}={}){let t=null;function a(){if(!e()||typeof window>"u")return null;let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;if(!t)try{t=new i}catch{return null}if(t.state==="suspended")try{t.resume().catch(()=>{})}catch{}return t}function n(i,{type:o="sine",freqStart:l,freqEnd:f,startOffset:p=0,duration:m=.12,peak:c=.055}){let g=i.currentTime+p,v=i.createOscillator(),d=i.createGain();v.type=o,v.frequency.setValueAtTime(l,g),f&&f!==l&&v.frequency.exponentialRampToValueAtTime(Math.max(20,f),g+m),d.gain.setValueAtTime(1e-4,g),d.gain.linearRampToValueAtTime(c,g+Math.min(.02,m*.25)),d.gain.exponentialRampToValueAtTime(1e-4,g+m),v.connect(d),d.connect(i.destination),v.start(g),v.stop(g+m+.015)}function r(i){if(!e())return!1;let o=a();if(!o)return!1;try{return i==="CHIME"?(n(o,{type:"sine",freqStart:1046.5,freqEnd:1174.7,duration:.09,peak:.045}),n(o,{type:"sine",freqStart:1567.98,freqEnd:1567.98,startOffset:.07,duration:.13,peak:.04})):i==="PURR"?(n(o,{type:"triangle",freqStart:120,freqEnd:138,duration:.14,peak:.055}),n(o,{type:"triangle",freqStart:132,freqEnd:112,startOffset:.15,duration:.16,peak:.045})):i==="SPARKLE"?(n(o,{type:"sine",freqStart:1318.5,startOffset:0,duration:.08,peak:.04}),n(o,{type:"sine",freqStart:1661.2,startOffset:.055,duration:.09,peak:.042}),n(o,{type:"sine",freqStart:1975.5,startOffset:.11,duration:.14,peak:.045})):i==="BOING"?(n(o,{type:"sine",freqStart:250,freqEnd:520,duration:.09,peak:.05}),n(o,{type:"sine",freqStart:520,freqEnd:310,startOffset:.08,duration:.1,peak:.035})):i==="ANGRY"&&(n(o,{type:"sawtooth",freqStart:230,freqEnd:170,duration:.08,peak:.03}),n(o,{type:"sawtooth",freqStart:210,freqEnd:145,startOffset:.09,duration:.09,peak:.03})),!0}catch{return!1}}return{play:r,unlock:()=>!!a()}}var Ps={quiet:[75e3,14e4],normal:[35e3,65e3],lively:[18e3,32e3]};function Os(e="normal",t=Math.random){let a=Ps[e]||Ps.normal,[n,r]=a,i=Math.max(0,Math.min(.999999,Number(t())));return Math.round(n+i*(r-n))}function Fs(e={}){return!(!e||typeof e!="object"||e.isDragging||e.isDropping||e.isSleeping||e.isChatOpen||e.isWaitingReply||e.isApprovalActive||e.isAgentBusy||e.isContextMenuOpen||e.isHiddenByBlacklist||e.isSettingsOpen)}var nr={catgirl:[{pose:"loaf",text:"\u50CF\u5C0F\u9762\u5305\u4E00\u6837\u8DB4\u5728\u8FB9\u4E0A\u966A\u4F60\u5199\u4EE3\u7801\u55B5~"},{pose:"stretch",text:"\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726 \u4E3B\u4EBA\u4E5F\u52A8\u52A8\u80A9\u8180\u5440"},{pose:"drink",text:"\u5428\u5428\u5428\u70AB\u534A\u676F\u6C34\uFF0C\u63D0\u9192\u4E3B\u4EBA\u522B\u4E00\u76F4\u76EF\u7740\u5C4F\u5E55~"},{pose:"yawn",text:"\u54C8\u554A\u2026\u4EE3\u7801\u8DD1\u5F97\u633A\u7A33\u561B\uFF0C\u6211\u5728\u65C1\u8FB9\u772F\u4F1A\u513F\u773C\u775B\u55B5"},{pose:"happy",text:"\u56DB\u8292\u661F\u53D1\u9970\u4E00\u95EA\u4E00\u95EA\u7684\uFF0C\u4ECA\u5929\u624B\u611F\u4E0D\u9519\u5BF9\u5427\u2726"},{pose:"thinking",text:"\u6211\u5728\u6084\u6084\u6570\u4E3B\u4EBA\u4E00\u5171\u6572\u4E86\u591A\u5C11\u6B21\u56DE\u8F66\u952E\u55B5\u2026"}],roast_dev:[{pose:"puffed",text:"\u8FD9\u4E48\u4E45\u6CA1\u52A8\u9759\uFF0C\u4E0D\u4F1A\u5728\u618B\u4E00\u4E2A\u60CA\u5929\u5927\u91CD\u6784\u5427\uFF1F"},{pose:"drink",text:"\u5148\u559D\u53E3\u5496\u5561\u51B7\u9759\u4E0B\uFF0C\u7B49\u4E0B Bug \u81EA\u5DF1\u5C31\u8DD1\u51FA\u6765\u4E86"},{pose:"loaf",text:"\u8DB4\u7740\u56F4\u89C2\u4F60\u5199\u4EE3\u7801\u6BD4\u770B\u756A\u4E0B\u996D\u591A\u4E86\u3002"},{pose:"stretch",text:"\u9888\u690E\u53D1\u51FA\u6297\u8BAE\u8B66\u544A\u5566\uFF0C\u4F38\u4E2A\u61D2\u8170\u518D\u7EE7\u7EED\u5377\uFF01"},{pose:"thinking",text:"\u521A\u624D\u90A3\u6BB5\u903B\u8F91\u6211\u770B\u633A\u987A\u773C\u7684\uFF0C\u53EF\u522B\u624B\u6ED1\u5220\u6389\u4E86\u554A~"},{pose:"proud",text:"\u4ECA\u65E5\u62A5\u9519\u8BA1\u6570\u8FD8\u7B97\u53EF\u63A7\uFF0C\u7EE7\u7EED\u4FDD\u6301\u96F6\u7EA2\u5B57\uFF01"}],gentle_senpai:[{pose:"drink",text:"\u7A0D\u5FAE\u62BF\u4E00\u53E3\u6E29\u6C34\u6B47\u5341\u79D2\u5427\uFF0C\u8282\u594F\u6162\u4E00\u70B9\u4E5F\u6CA1\u5173\u7CFB~"},{pose:"loaf",text:"\u6211\u5C31\u5B89\u9759\u8DB4\u5728\u4E00\u65C1\u5B88\u7740\uFF0C\u9047\u5230\u96BE\u9898\u968F\u65F6\u70B9\u6211\u8BF4\u8BDD\u54E6"},{pose:"stretch",text:"\u4E45\u5750\u5BB9\u6613\u80A9\u9178\u5462\uFF0C\u4E00\u8D77\u62AC\u624B\u4F38\u4E2A\u61D2\u8170\u5427\u2726"},{pose:"happy",text:"\u4E00\u70B9\u70B9\u63A8\u8FDB\u5C31\u5DF2\u7ECF\u5F88\u68D2\u5566\uFF0C\u4E0D\u7528\u6025\u7740\u4E00\u53E3\u5403\u6210\u80D6\u5B50~"},{pose:"yawn",text:"\u773C\u775B\u89C9\u5F97\u5E72\u7684\u8BDD\uFF0C\u8BB0\u5F97\u671B\u4E24\u773C\u7A97\u5916\u653E\u677E\u4E00\u4E0B"}],tsundere:[{pose:"puffed",text:"\u54FC\uFF0C\u6211\u624D\u4E0D\u662F\u4E00\u76F4\u5728\u7B49\u4F60\u5F00\u53E3\u5462\uFF0C\u53EA\u662F\u987A\u4FBF\u8DEF\u8FC7\uFF01"},{pose:"loaf",text:"\u684C\u9762\u4E0A\u8FD9\u5757\u5730\u65B9\u521A\u597D\u88AB\u6211\u5F81\u7528\u6652\u592A\u9633\u4E86\u55B5~"},{pose:"drink",text:"\u5582\u3001\u5582\uFF0C\u518D\u4E0D\u559D\u6C34\u5F85\u4F1A\u5934\u6655\u6211\u53EF\u4E0D\u7BA1\u4F60\u54E6\u2026\u{1F4A7}"},{pose:"coaxed",text:"\u5176\u5B9E\u2026\u4F60\u4E13\u5FC3\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8FD8\u633A\u9760\u8C31\u7684\u561B\u3002"},{pose:"stretch",text:"\u624D\u4E0D\u662F\u65E0\u804A\u5462\uFF0C\u732B\u732B\u505A\u4E2A\u62C9\u4F38\u5F88\u6B63\u5E38\u5427\uFF01"}],genki:[{pose:"happy",text:"\u8036\uFF01\u80FD\u91CF\u6761\u6EE1\u683C\u5F85\u547D\u4E2D\uFF0C\u968F\u65F6\u51C6\u5907\u966A\u4E3B\u4EBA\u51B2\u523A\u2726"},{pose:"stretch",text:"\u4E00\u4E8C\u4E09\u4F38\u61D2\u8170\uFF01\u72B6\u6001\u8D85\u7EDD\u597D\u55B5~"},{pose:"drink",text:"\u5E72\u676F\u65F6\u95F4\uFF01\u70AB\u5B8C\u8FD9\u53E3\u6C34\u7EE7\u7EED\u5237\u7EFF\u6240\u6709\u6D4B\u8BD5\uFF01"},{pose:"proud",text:"\u4ECA\u5929\u4E5F\u662F\u6548\u7387\u62C9\u6EE1\u7684\u4E00\u5929\uFF0C\u68D2\u68D2\u54D2\u2726"},{pose:"loaf",text:"\u4E34\u65F6\u5145\u7535\u8DB4\u4E09\u5341\u79D2\uFF0C\u4E0B\u4E00\u8F6E\u7ACB\u523B\u6EE1\u8840\u590D\u6D3B~"}],concise:[{pose:"drink",text:"\u8865\u6C34\u63D0\u9192\uFF1A\u559D\u53E3\u6C34\u3002"},{pose:"stretch",text:"\u4E45\u5750\u63D0\u793A\uFF1A\u6D3B\u52A8\u4E00\u4E0B\u80A9\u9888\u3002"},{pose:"loaf",text:"\u5F85\u547D\u4E2D\uFF0C\u6709\u9700\u8981\u968F\u65F6\u70B9\u51FB\u5BF9\u8BDD\u3002"},{pose:"happy",text:"\u5F53\u524D\u72B6\u6001\u6B63\u5E38\uFF0C\u7EE7\u7EED\u4FDD\u6301\u8282\u594F\u2726"},{pose:"idle",text:"\u96F7\u8FBE\u5F85\u547D\uFF0C\u968F\u65F6\u54CD\u5E94\u6307\u4EE4\u3002"}]};function Rs(e,t={},a=Math.random){let n=Array.isArray(e)&&e.length?e:nr.catgirl,r=t?.lastLine||"",i=t?.lastPose||"",o=n.filter(p=>p.text!==r&&p.pose!==i);o.length||(o=n.filter(p=>p.text!==r)),o.length||(o=n.filter(p=>p.pose!==i)),o.length||(o=n);let l=Math.max(0,Math.min(.999999,Number(a()))),f=o[Math.floor(l*o.length)];return{text:f.text,pose:f.pose}}var rr="0.9.0-ce118fb1";function Ac(e){if(!(e>0)||!Number.isFinite(e))return"\u5373\u5C06\u5237\u65B0";let t=Math.max(1,Math.round(e/1e3)),a=Math.floor(t/86400),n=Math.floor(t%86400/3600),r=Math.floor(t%3600/60);return a?a+"d"+n+"h":n?n+"h"+r+"m":Math.max(1,r)+"m"}function Ec(e,t){try{let J=function(){let C=E?.settings?.skin||"default",ae=Z.syncAccent(C);l.style.setProperty("--pet-accent",ae.accent),f.style.setProperty("--pet-accent",ae.accent)},k=function(){try{let ae=String(window.location?.pathname||"").match(/\/c\/([a-zA-Z0-9_-]{8,96})/);if(ae)return ae[1];let we=String(window.location?.hash||"").match(/\/c\/([a-zA-Z0-9_-]{8,96})/);if(we)return we[1]}catch{}return""},ee=function(C=!1){let ae=k();ae&&(C||ae!==Y)&&(Y=ae,st({type:"meterRefresh",conversationId:ae}))},We=function(C){if(!C)return!1;if(xe.has(C))return!0;let ae=new Image,Ae=()=>{xe.add(C),n()&&Se(!0)};return ae.onload=()=>{typeof ae.decode=="function"?ae.decode().then(Ae,Ae):Ae()},ae.onerror=()=>{xe.add(C)},ae.src=C,!1},st=function(C){try{typeof window.__geminiPetCmd=="function"&&window.__geminiPetCmd(JSON.stringify(C))}catch{}},ii=function(){try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(C=>{C!==l&&(C.removeAttribute("data-gp-live"),C.remove())})}catch{}},Va=function(C=Date.now()){return!!(Z.isWaiting()||Nt&&C<da)},oi=function(C,ae,Ae=6500){zt&&(clearTimeout(zt),zt=null),Nt=C||"",La=ae||"",da=Nt?Date.now()+Ae:0,Nt&&(zt=setTimeout(()=>{if(zt=null,!n()){wt();return}Date.now()>=da-30&&(Nt="",La="",da=0,Se(!0))},Ae+40)),Se(!0)},sr=function(){aa&&(clearTimeout(aa),aa=null),ot&&(clearTimeout(ot),ot=null)},ft=function(C,ae,Ae=3600,we=""){if(!n()){wt();return}sr();let Pe=Math.max(600,Number(Ae)||3600);Ye=C,ya=ae,ca=we,gt=Date.now()+Pe,Se(!0),aa=setTimeout(()=>{if(aa=null,!n()){wt();return}Date.now()>=gt-30&&(Ye="",ya="",ca="",gt=0,Se(!0))},Pe+40)},si=function(C=!0){let ae=Date.now();Wt&&(clearTimeout(Wt),Wt=null),Gt=ae+500,C&&pe.triggerPokeShy(2800),Se(!0),Wt=setTimeout(()=>{Wt=null,Gt=0,n()&&Se(!0)},520)},zs=function(){let C=Date.now();if(Vt=C,ge.play("PURR"),sr(),si(!0),gt>C&&(Ye==="dizzy"||Ye==="redhot")||De&&De.getShakeScore()>=5){De&&De.setShakeScore(0),gt=0,ft("coaxed","\u54FC\u2026\u5495\u565C\u565C\u2026\u624D\u4E0D\u662F\u56E0\u4E3A\u88AB\u987A\u6BDB\u624D\u539F\u8C05\u4F60\u55B5\uFF01",3400,"\u2665"),st({type:"headpat"});return}if(E?.main?.status==="error"){gt=0,ft("forgiven","\u597D\u561B\u2026\u770B\u5728\u4E3B\u4EBA\u6478\u5934\u54C4\u6211\u7684\u4EFD\u4E0A\uFF0C\u5C31\u4E0D\u8DDF\u62A5\u9519\u8BA1\u8F83\u5566\u55B5~",3200,"\u2665"),st({type:"headpat"});return}it=C+2800,Se(!0),ot=setTimeout(()=>{ot=null,n()&&Se(!0)},2850),st({type:"headpat"}),E?.chatOnline&&E?.settings?.ambientAiEnabled!==!1&&st({type:"ambientPoke",kind:"pat"})},cr=function(){if(!n()){wt();return}let C=Date.now();if(Vt=C,E?.settings?.typingSync===!1||E?.settings?.staticFocusMode)return;let ae=C<vn;vn=C+2200,Oa&&clearTimeout(Oa),Oa=setTimeout(()=>{Oa=null,n()&&Date.now()>=vn-20&&Se(!0)},2250),!ae&&!De?.isDragging()&&Se(!0),pr.notifyInput(),wa=wa.filter(we=>C-we<1500),wa.push(C);let Ae=E?.main?.status||"idle";De.isDragging()||it>C||Va(C)||Ae!=="idle"&&Ae!=="bored"||(wa.length>=9?(Ye!=="happy"||C>gt-500)&&ft("happy","\u54C7\uFF01\u4E3B\u4EBA\u6253\u5B57\u624B\u901F\u597D\u50CF\u95EA\u7535\u5440\u2726",2400,"\u2726"):!_e&&Ye!=="dizzy"&&Ye!=="redhot"&&(Ye!=="listening"||C>gt-400)&&ft("listening","\u55EF\u55EF\uFF0C\u8BA4\u771F\u542C\u4E3B\u4EBA\u6572\u6307\u4EE4\u4E2D\u55B5\uFF5E",2e3,"\u266A"))},Bs=function(C){if(!C)return!1;if(l.parentElement!==C){try{getComputedStyle(C).position==="static"&&(C.style.position="relative")}catch{}C.appendChild(l),ra=C}try{_.attachToAnchor(C)}catch{}let ae=sn(C);if(qt!==ae){if(qt)try{qt.removeEventListener("input",cr,!0)}catch{}qt=ae,qt.addEventListener("input",cr,!0)}return!0},$s=function(C="render"){if(!n())return wt(),!1;ii();let ae=Za.probe(C);if(ae&&ra&&!_.el.isConnected)try{_.attachToAnchor(ra)}catch{}return ae&&ee(!1),ae},Is=function(C){let Ae=(C==="loaf"?-2:-8)+Ie;l.style.right=Math.round(Be)+"px",l.style.bottom="calc(100% + "+Math.round(Ae)+"px)"},li=function(){let C=Number(E?.settings?.quotaThreshold??5);return Number.isFinite(C)?Math.max(1,Math.min(50,Math.round(C))):5},dr=function(C){if(!C||!Array.isArray(C.groups)||!C.groups.length)return Ct;ir=C;let ae=String(C?.speed?.model||E?.main?.modelName||""),Ae=/claude|anthropic|sonnet|opus|haiku|gpt/i.test(ae),we=C.groups.find(Tt=>{let Zt=((Tt.id||"")+" "+(Tt.name||"")).toLowerCase();return Ae?/3p|claude|anthropic|gpt/.test(Zt):/gemini/.test(Zt)})||C.groups[0];if(!we)return Ct;let Pe=Tt=>{if(!Tt||Tt.available===!1||Tt.disabled)return null;if(Tt.expired)return 1;let Zt=typeof Tt.remaining=="number"?Tt.remaining:Tt.remainingFraction;return typeof Zt=="number"&&Number.isFinite(Zt)&&Zt>=0&&Zt<=1?Zt:null},lt=we.windows?.["5h"]||we.fiveHour,vt=we.windows?.weekly||we.weekly,ut=Pe(lt),Et=Pe(vt),Xe=[];ut!==null&&Xe.push("5h "+Math.round(ut*100)+"%"),Et!==null&&Xe.push("\u5468 "+Math.round(Et*100)+"%");let kt=we.name||we.id||"\u5F53\u524D\u6A21\u578B",ua=Xe.length?kt+" \xB7 "+Xe.join(" \xB7 "):kt,za=null,Pt=null,Ve=null;ut!==null&&(Et===null||ut<=Et)?(za="5h\u989D\u5EA6",Pt=ut,Ve=lt):Et!==null&&(za="\u5468\u989D\u5EA6",Pt=Et,Ve=vt);let at=li(),ht=Pt!==null&&Pt<at/100,fa=Pt!==null?Pt*100:100,jt=fa<1&&fa>0?fa.toFixed(1):String(Math.round(fa)),ur=Ve?.resetAt?Math.max(0,Date.parse(Ve.resetAt)-Date.now()):0,Ee=Ac(ur);Ct={groupName:kt,fivePct:ut!==null?Math.round(ut*100):null,weekPct:Et!==null?Math.round(Et*100):null,minFrac:Pt,isLow:ht,summaryText:ua,alertText:ht?"\u26A0 "+kt+" "+za+"\u4EC5\u5269 "+jt+"%\uFF08"+Ee+"\u540E\u5237\u65B0\uFF09\uFF0C\u5FEB\u6CA1\u7535\u5566\u55B5\u{1F50B}":""};let Qe=E?.settings?.quotaAlert!==!1,xt=Date.now();return ht&&Qe&&(!or||xt-ri>3e5)&&(ri=xt,ft("tired",Ct.alertText,7e3,"\u{1F50B}"),st({type:"quotaAlert",message:Ct.alertText})),or=ht,ja()&&ga&&ga.ensureSettingsMounted(),Ct},Se=function(C){if(!(!$s()||!E))try{let ae=E.settings||{},Ae=ae.displayMode!=="desktop";if(l.setAttribute("data-hidden",Ae?"0":"1"),!Ae)return;let we=Date.now(),Pe=E.main||{},lt=E.subagents||[],vt=Array.isArray(E.pendingConfirmations)?E.pendingConfirmations:[],ut=vt.find(le=>le.kind==="approval"),Et=E.ambientBubble&&(!E.ambientBubble.expiresAt||we<E.ambientBubble.expiresAt)?E.ambientBubble:null,Xe=we<it,kt=we<gt&&Ye,ua=Va(we),za=we<_a,Pt=ua||Pe.active&&Pe.status!=="idle"&&Pe.status!=="bored"&&Pe.status!=="sleeping";E.compactEvent&&E.compactEvent.id&&E.compactEvent.id!==j&&(j=E.compactEvent.id,ae.compactNotify!==!1&&!De.isDragging()&&!Pt&&ft("compact",E.compactEvent.summary||"\u4E0A\u4E0B\u6587\u5DF2\u81EA\u52A8\u538B\u7F29\u7626\u8EAB",3e3,""));let Ve=Et&&!ut&&!Z.isOpen()&&!ua&&!Pt?Et:null;if(Ve&&Ve.id!==ce){if(ce=Ve.id,sr(),gt=0,it=0,ae.soundEnabled!==!1){let de=Ve.mood;ge.play(de==="redhot"||de==="puffed"?"ANGRY":de==="pat"||de==="coaxed"?"PURR":de==="celebrating"?"SPARKLE":"CHIME")}let le=Math.max(1200,(Ve.expiresAt||we+8500)-we);T&&clearTimeout(T),T=setTimeout(()=>{!se&&n()&&Se(!0)},le+120)}let at=De.isDragging(),ht=De.isDragMoved(),fa=De.getShakeScore(),jt=Pe.status||"idle",ur=!fe||jt==="error"||jt==="waiting_approval"||jt==="celebrating"||jt==="praising";if(jt!==fe){if(ur||we-ke>=N)fe=jt,ke=we,Ze&&(clearTimeout(Ze),Ze=null);else if(!Ze){let le=Math.max(40,N-(we-ke)+10);Ze=setTimeout(()=>{Ze=null,n()&&Se(!0)},le)}}let Ee=fe||jt,Qe=Pe.actionText||"\u5F85\u673A\u4E2D";typeof Qe=="string"&&Qe.includes("Gemini \u5A18\u5DF2\u4E0A\u7EBF")?va?Qe="\u6B63\u5728\u5F85\u673A\uFF0C\u968F\u65F6\u53EB\u6211\u55B5~":va=!0:(Pe.active||jt&&jt!=="idle")&&(va=!0);let xt="";at&&ht?fa>=9?(Ee="redhot",Qe="\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",xt="\u{1F4A2}"):fa>=5?(Ee="dizzy",Qe="\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",xt="\u{1F4AB}"):(Ee="grab_nape",Qe="\u545C\u54C7\u54C7\u522B\u62CE\u4EBA\u5BB6\u540E\u9888\u76AE\u561B >_<",xt="\u{1F4A6}"):ut?(Ee="waiting_approval",Qe=ut.summary||Pe.actionText||"\u6709\u540E\u53F0\u5BF9\u8BDD\u6B63\u5728\u7B49 Allow/Reject \u786E\u8BA4\u55B5\uFF01",xt="\u23F3"):ua?Z.isWaiting()?(Ee="thinking",Qe="\u8BA4\u771F\u601D\u8003\u56DE\u590D\u4E2D\u2026",xt="\u{1F4AD}"):(Ee=Nt,Qe=La||"\u2026",xt="\u2726"):Xe?(Ee="pat",Qe=_e==="loaf"?"\u8DB4\u7740\u88AB\u4E3B\u4EBA\u547C\u565C\u547C\u565C\u2026\u6696\u547C\u547C\u7684\u55B5\uFF5E":"\u547C\u565C\u565C\u2026\u518D\u591A\u6478\u4E24\u4E0B\u55B5\uFF5E",xt="\u2665"):Pe.status==="praising"&&(!kt||Ye==="loaf")?(Ee="praising",Qe=Pe.praiseLine||Pe.actionText||"\u8F9B\u82E6\u5566~ \u8FD9\u5757\u4EA4\u63A5\u5F97\u5F88\u6F02\u4EAE\uFF01",xt="\u2665"):kt?(Ee=Ye,Qe=ya||Si[Ye]||Qe,xt=ca||""):Ie>28?(Ee="floating",Qe="\u60AC\u505C\u5728\u534A\u7A7A\u5077\u770B\u4E3B\u4EBA\u5199\u5B57~\uFF08\u62D6\u4E0B\u53BB\u6216\u70B9\u5F52\u4F4D\u843D\u4E0B\uFF09"):_e==="float"?(Ee="floating",Qe=Pt?"\u53CD\u91CD\u529B\u60AC\u6D6E\u76EF\u7740\u5E72\u6D3B\u4E2D\uFF1A"+(Pe.actionText||"\u5DE5\u4F5C"):"\u53CD\u2014\u2014\u91CD\u2014\u2014\u529B\u2014\u2014\u55B5\uFF5E\uFF08\u6B63\u5728\u7A7A\u4E2D\u7FFB\u8EAB\uFF09"):_e==="loaf"?(Ee="loaf",Qe=Pt?"\u8DB4\u5728\u8F93\u5165\u6846\u4E0A\u76D1\u5DE5\u4E2D\uFF1A"+(Pe.actionText||"\u5DE5\u4F5C"):"\u8212\u8212\u670D\u670D\u8DB4\u5728\u8F93\u5165\u6846\u7BEE\u5B50\u4E0A\u6652\u592A\u9633\u55B5\uFF5E"):Ve?(Ee=Ve.mood||"happy",Qe=Ve.text||Qe,xt=Ve.mood==="celebrating"?"\u2726":Ve.mood==="oops"?"\u{1F4A6}":""):Je!==0&&!Pt&&(Ee="terminal",Qe=Je>0?"\u6E9C\u8FBE\u6E9C\u8FBE\u2026\u5411\u53F3\u5DE1\u903B\u8FB9\u6846\u55B5\uFF5E":"\u54D2\u54D2\u54D2\u2026\u5728\u8F93\u5165\u6846\u4E0A\u6563\u6B65\u5DE1\u903B\u4E2D\uFF5E"),Is(Ee);let Tt=E.sentinel?.context,Zt=Number(Tt?.lastCompactionAt||0),Qa=Ln(Tt);Tt?.state==="AMNESIA_WINDOW"&&Qa&&Qa!==je&&(Me=Zt,je=Qa,tt=!1,nt&&clearTimeout(nt),nt=setTimeout(()=>{nt=null,tt=!0,ze=Qa;try{window.sessionStorage?.setItem("gp_seen_compaction_key",Qa)}catch{}n()&&Se(!0)},Ei));let mi={dismissedCompactionAt:He,dismissedCompactionKey:ze,amnesiaUiExpired:tt},fr=_n(E,mi).digest+"|"+(Le?"1":"0"),js=vt.map(le=>`${le.id}:${le.remindCount||0}:${le.canQuickAction}:${le.elapsedSec||0}`),en=P.sync(Pe,{hovered:se}),bi=JSON.stringify({h:Xe,pk:Ee,dl:Qe,fx:xt,b:dt,m:Pe,s:lt,d:ae.displayMode,p:ae.praiseMode,sk:ae.skin||"default",ha:ae.headAccessory||"auto",pp:ae.pixelProps===!0,mp:_e,dr:at&&ht,lf:Ie>28,wl:Je,lb:za,pj:Gt>we,fl:Ce,ap:ia,pc:js,cpo:Z.isOpen(),ab:Ve?Ve.id:"",cb:en.visible?`${en.turnId}:${en.text}`:"",cw:Z.isWaiting(),am:Nt,au:da>we,sn:fr,qc:!!ae.quickChatPill});if(!C&&bi===Ca)return;Ca=bi;let yi=!1;for(let le of vt){let de=rt.get(le.id);(de===void 0||(le.remindCount||0)>de)&&(yi=!0),rt.set(le.id,le.remindCount||0)}if(yi&&ae.alertSound!==!1&&ge.play("CHIME"),fr!==ue){ue=fr;let le=Ti({surface:"composer",state:E,badgeOpts:mi})+Li({surface:"composer",state:E,expanded:Le});le?(K.style.display="",K.innerHTML=le,K.querySelectorAll("[data-gp-amnesia-close]").forEach(de=>{de.addEventListener("mousedown",he=>he.stopPropagation()),de.addEventListener("click",he=>{if(he.stopPropagation(),He=Me||Number(E?.sentinel?.context?.lastCompactionAt||0)||1,ze=je||Ln(E?.sentinel?.context),ze)try{window.sessionStorage?.setItem("gp_seen_compaction_key",ze)}catch{}Se(!0)})}),K.querySelectorAll("[data-gp-anchor-copy]").forEach(de=>{de.addEventListener("mousedown",he=>he.stopPropagation()),de.addEventListener("click",he=>{he.stopPropagation();let Ne=de.getAttribute("data-gp-anchor-copy")||"";Ne&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(Ne).catch(()=>{})})}),K.querySelectorAll("[data-gp-sentinel-copy]").forEach(de=>{de.addEventListener("mousedown",he=>he.stopPropagation()),de.addEventListener("click",he=>{he.stopPropagation();let Ne=de.getAttribute("data-gp-sentinel-copy")||"";Ne&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(Ne).catch(()=>{})})}),K.querySelectorAll("[data-gp-sentinel-snooze]").forEach(de=>{de.addEventListener("mousedown",he=>he.stopPropagation()),de.addEventListener("click",he=>{he.stopPropagation(),st({type:"sentinelSnooze",durationMs:9e4})})}),K.querySelectorAll("[data-gp-duty-toggle]").forEach(de=>{de.addEventListener("mousedown",he=>he.stopPropagation()),de.addEventListener("click",he=>{he.stopPropagation(),Le=!Le,Se(!0)})}),K.querySelectorAll("[data-gp-duty-ack]").forEach(de=>{de.addEventListener("mousedown",he=>he.stopPropagation()),de.addEventListener("click",he=>{he.stopPropagation(),Le=!1,st({type:"dutyAck"})})})):(K.style.display="none",K.innerHTML="")}let vi=JSON.stringify(vt);vi!==re&&(re=vi,Do(vt,we,Dt),vt.length?(X.style.display="",X.innerHTML=qo({surface:"composer",items:vt,maxVisible:4,guardState:Dt,nowMs:we}),setTimeout(()=>{n()&&X.querySelectorAll(".gp-card-act.allow.is-cooling").forEach(le=>le.classList.remove("is-cooling"))},ln+20),X.querySelectorAll("[data-gpc-del]").forEach(le=>{le.addEventListener("mousedown",de=>de.stopPropagation()),le.addEventListener("click",de=>{de.stopPropagation();let he=le.getAttribute("data-gpc-del");he&&st({type:"confirmationDismiss",id:he})})}),X.querySelectorAll("[data-gpc-focus]").forEach(le=>{le.addEventListener("mousedown",de=>de.stopPropagation()),le.addEventListener("click",de=>{de.stopPropagation();let he=le.getAttribute("data-gpc-focus");he&&(le.disabled=!0,st({type:"confirmationFocus",id:he}),setTimeout(()=>{n()&&le.isConnected&&(le.disabled=!1)},1200))})}),X.querySelectorAll("[data-gpc-act]").forEach(le=>{le.addEventListener("mousedown",de=>de.stopPropagation()),le.addEventListener("click",de=>{de.stopPropagation();let he=le.getAttribute("data-gpc-id"),Ne=le.getAttribute("data-gpc-act");if(he&&Ne){let kr=le.closest(".gp-card")?.getAttribute("data-risk")||"low",nn=No({confId:he,decision:Ne,riskLevel:kr,nowMs:Date.now(),state:Dt});if(!nn.allowed){if(nn.reason==="needs_arm"){let En=le.textContent;le.classList.add("is-armed"),le.textContent="\u518D\u70B9\u786E\u8BA4",setTimeout(()=>{!n()||le.disabled||Date.now()>(Dt.armedUntil.get(he)||0)&&(le.classList.remove("is-armed"),le.textContent=En)},Yn+30)}return}le.disabled=!0,st({type:"confirmationAction",id:he,decision:Ne,ackHighRisk:!!nn.ackHighRisk}),setTimeout(()=>{n()&&le.isConnected&&le.disabled&&(le.disabled=!1)},5e3)}})}),X.querySelectorAll("[data-gpc-card]").forEach(le=>{le.addEventListener("click",de=>{de.stopPropagation();let he=le.getAttribute("data-gpc-card");he&&st({type:"confirmationFocus",id:he})})}),X.querySelector("[data-gpc-clear]")?.addEventListener("click",le=>{le.stopPropagation(),st({type:"confirmationDismissAll"})})):(X.style.display="none",X.innerHTML=""));let mt=De.getActiveSkin();De.syncRigSkin(!1),F.style.display=ae.pixelProps===!0?"":"none";let ha=Ee==="pat"?"pat.webp":Mr[Ee]||"idle.webp";if(!Xe&&!at&&!kt&&!ua&&Pe.status==="celebrating"&&lt.length>0&&Ee==="celebrating")ha="proud.webp";else if(!Xe&&!at&&!kt&&!ua&&Je!==0)ha=ia%2===0?"running.webp":"happy.webp";else if(!Xe&&!at&&!kt&&!ua&&!_e&&(Ee==="idle"||Ee==="bored")){let le=ia%16;Ee==="bored"?ha=le===6||le===7||le===14||le===15?"yawn.webp":"hum.webp":ha=le===5||le===6?"idle-2.webp":le===11||le===12?"idle-3.webp":le===15?"yawn.webp":"idle.webp"}let hr=!1,xi=!1,mr={"compact.webp":"reading.webp","grab-nape.webp":"grab-nape-squint.webp"},kn=mr[ha]||ha,Mn=(le=>{let de=mr[le]||le;if(mt!=="default"){let he="skins/"+mt+"/";if(r[he+de])return r[he+de];if(de==="edge_left_peek.webp"&&r[he+"edge_right_peek.webp"])return hr=!0,r[he+"edge_right_peek.webp"];if(de==="mini.webp"&&r[he+"reading.webp"])return r[he+"reading.webp"];if(r[de])return xi=!0,r[de];if(r[he+"idle.webp"])return r[he+"idle.webp"]}return r[de]?r[de]:de==="edge_left_peek.webp"&&r["edge_right_peek.webp"]?(hr=!0,r["edge_right_peek.webp"]):de==="mini.webp"?r["reading.webp"]||r["idle.webp"]||"":r["idle.webp"]||De.resolveSprite(de)})(ha),Ba=Pe.status==="praising"&&!at&&!Xe,Mt=["gp-main"];at&&ht?Mt.push("gp-dragged"):Ee==="dizzy"||Ee==="redhot"?Mt.push("gp-dizzy"):Ee==="loaf"?Mt.push("gp-loaf"):Ee==="floating"?Mt.push("gp-floating"):Je!==0?Mt.push("gp-walking"):Ba?Mt.push("gp-praising"):(Xe||Ee==="celebrating"||Ee==="happy"||Ee==="coaxed")&&Mt.push("gp-happy"),za&&Mt.push("gp-land"),Ce!==hr&&Mt.push("gp-flip-left");let Hs='<svg class="gp-pat-hand" viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><path d="M8 16 C8 10 13 6 19 6 C25 6 29 10 29 15 C29 20 25 23 18 23 C12 23 8 20 8 16 Z" fill="#ffe8dc" stroke="#7c3aed" stroke-width="2"/><path d="M13 13 L13 18 M18 12 L18 18 M23 13 L23 18" stroke="#f472b6" stroke-width="1.8" stroke-linecap="round"/></svg>',Ys=lt.length?lt.slice(0,4).map((le,de)=>{let he=le.status==="praised"||Ba&&!le.active,Ne=he?"happy.webp":Mr[le.status]||"thinking.webp",Ht=mr[Ne]||Ne,kr=mt!=="default"?r["skins/"+mt+"/"+Ht]||r["skins/"+mt+"/idle.webp"]||r[Ht]||"":r[Ht]||r["idle.webp"]||"",nn=(le.role?le.role+": ":"")+(le.actionText||""),En=de===0&&Ve?.subagentLine?Ve.subagentLine:"";return'<div class="gp-chibi-wrap" title="'+Oe(nn)+'">'+(En?'<div class="gp-chibi-say">'+Oe(En)+"</div>":"")+'<div class="gp-chibi-tip">'+Oe(le.actionText||le.role)+'</div><div class="gp-chibi '+(he?"gp-praised":"")+'" style="animation-delay:'+(de*.2).toFixed(2)+'s">'+(he?Hs+'<span class="gp-sub-heart">\u2665</span>':"")+'<img src="'+kr+'" alt="sub" /></div></div>'}).join(""):"",tn=!at&&!Xe&&!kt&&en.visible,Sn=!at&&!Xe&&!kt&&Pe.status==="waiting_approval",br=!!(Ve&&!at&&!Xe&&!kt&&!Sn&&!tn);Z.syncContext(E);let Us=!Z.isOpen()&&(at&&ht||Xe||kt||Ba||tn||Sn||br),yr=Ba&&!at&&!Xe&&!kt?Pe.praiseLine||"\u8F9B\u82E6\u5566\uFF5E\u6478\u6478\u5934\u5938\u5956\u55B5\u2726":Sn?Pe.actionText||"\u23F3 \u6709\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85 Allow/Reject \u5BA1\u6279\u786E\u8BA4\u55B5\uFF01":tn?en.text:br?Ve.text:Xe&&E?.memory?.quip&&Math.random()<.35?E.memory.quip:Qe,Xs=!tn&&typeof yr=="string"&&yr.indexOf("\u{1F4CA}")>=0?"token":Sn||Ee==="tired"||Ee==="redhot"||Ee==="dizzy"||Pe.status==="error"?"warn":Xe||Ba||tn||Ee==="pat"||Ee==="coaxed"||Ee==="praising"||Ee==="happy"?"praise":"soft";if(Us){J();let le=f.style.display==="none",de=Tn(yr);f.style.display="",f.setAttribute("data-mood",Xs),p.getAttribute("data-raw-msg")!==de&&(p.setAttribute("data-raw-msg",de),p.innerHTML=Ji(de,{escHtml:Oe}),p.title=de);let he=br&&Array.isArray(Ve?.chips)?Ve.chips:[];he.length?(ne.style.display="",ne.innerHTML=he.map(Ne=>'<button type="button" class="gp-chip" data-amb-id="'+Oe(Ve.id)+'" data-amb-label="'+Oe(Ne.label)+'" data-amb-intent="'+Oe(Ne.intent||Ne.label)+'">'+Oe(Ne.label)+"</button>").join(""),ne.querySelectorAll(".gp-chip").forEach(Ne=>{Ne.addEventListener("mousedown",Ht=>{Ht.stopPropagation()}),Ne.addEventListener("click",Ht=>{Ht.stopPropagation(),ge.unlock(),ge.play("CHIME"),Ne.disabled=!0,st({type:"ambientChip",utteranceId:Ne.getAttribute("data-amb-id")||"",chipLabel:Ne.getAttribute("data-amb-label")||"",chipIntent:Ne.getAttribute("data-amb-intent")||""})})})):(ne.style.display="none",ne.innerHTML=""),le&&(f.style.animation="none",f.offsetWidth,f.style.animation="")}else f.style.display="none",ne.style.display="none",ne.innerHTML="";let wi=JSON.stringify({subs:lt,isPraising:Ba,subSay:Ve?.subagentLine||"",skin:mt});wi!==Te&&(Te=wi,lt.length?(c.style.display="",c.innerHTML=Ys):(c.style.display="none",c.innerHTML=""));let vr=!ae.staticFocusMode&&ae.typingSync!==!1&&we<vn&&!(at&&ht)&&!Xe&&Je===0,an=Ls(Ee,{isDragging:at&&ht&&fa<5,headpat:Xe,isTyping:vr,isWalking:Je!==0,hasOverrideSprite:!!kn,overrideSprite:kn});pe.setSkin(mt),!(at&&ht)&&d.style.display!==""&&(d.style.display="");let ki=mt+":"+kn;if(ki!==ye){let le=ye.split(":")[1]||"";ye=ki,d.src=Mn;let de=he=>he==="idle.webp"||he==="idle-2.webp"||he==="idle-3.webp";!(at&&ht)&&le&&!(de(le)&&de(kn))&&(d.classList.remove("gp-state-settle"),requestAnimationFrame(()=>{n()&&!De.isDragging()&&d.classList.add("gp-state-settle")}))}d.classList.toggle("gp-sprite-fallback",xi);let Gs=!!Mn&&(d.complete&&d.naturalWidth>0&&d.src===Mn||We(Mn));an&&pe.isReadyForMode(an)&&(ve=an);let ka=!an&&!Gs&&ve&&pe.isReadyForMode(ve)?ve:an,Mi=vr?"coding":Ee;ka==="stretch"&&Mt.push("gp-stretch");let xr=!!(at&&ht||ka==="grab_nape"),wr=Ni(Mi,{isDragging:xr,isTyping:vr,isWalking:Je!==0,headpat:Xe}),An=xr||Je!==0||Xe,ma=wr==="coding"&&!An;xn=ma;let Ws=!!ka&&!ma&&pe.isReadyForMode(ka);pe.setMode(ma?null:ka,{activity:Mi}),A.update({mode:ma?"none":wr,skin:mt,instantHide:An,staticFocus:!!ae.staticFocusMode}),te.update({setting:ae.headAccessory||"auto",status:Pe.status||"idle",skin:mt,instantHide:An||ma}),(ka==="working"||ka==="thinking"||wr!=="none")&&Mt.push("gp-focus-calm"),ma&&Mt.push("gp-has-bongo-sheet"),q.classList.toggle("is-active",ma),q.classList.toggle("is-static",!!ae.staticFocusMode),lr.sync({el:q,skin:mt,staticFocus:!!ae.staticFocusMode||An}),pr.syncCodingActive(ma&&!ae.staticFocusMode),Gt>we&&!xr&&Mt.push("gp-poke-jelly"),Ws&&Mt.push("gp-has-mavatar"),g.className=Mt.join(" ");let Ma=le=>(mt!=="default"?r["skins/"+mt+"/"+le]:r[le])||"",_c=_i(Ma),$a=Ci(Ee,{headpat:Xe,dragging:at&&ht,overrideSprite:ha}),Vs=!1;if(at&&ht||(v.style.display=Ie>12?"none":"",v.style.transform="",v.style.opacity="",$.style.display!=="none"&&($.style.display="none")),Vs){d.style.display!=="none"&&(d.style.display="none"),h.style.display!==""&&(h.style.display=""),S!==mt&&(S=mt,b.src=Ma("live-tail.webp"),u.src=Ma("live-ear-l.webp"),s.src=Ma("live-ear-r.webp"),x.src=Ma("live-bangs.webp"),B="",G="");let le=oe&&$a.expr==="idle"?"blink":$a.expr,de=le==="idle",he=mt+":"+(de?"live-body.webp":"live-body-blank.webp");he!==B&&(B=he,y.src=Ma(de?"live-body.webp":"live-body-blank.webp"));let Ne=de?"":Fi(le),Ht=mt+":"+Ne;Ht!==G&&(G=Ht,Ne?(w.src=Ma(Ne),w.style.display="",x.style.display=""):(w.style.display="none",x.style.display="none")),h.setAttribute("data-expr",le),h.setAttribute("data-ear",$a.earMode),h.setAttribute("data-tail",$a.tailMode),h.style.transform=Math.abs($a.headTiltDeg)>.05?"rotate("+$a.headTiltDeg.toFixed(1)+"deg)":""}else h.style.display!=="none"&&(h.style.display="none");xt?(V.style.display="",V.textContent=xt):V.style.display="none",at&&ht||(g.style.transform="",g.style.transformOrigin=""),Pa++,xa=null}catch(ae){throw xa=String(ae&&ae.stack?ae.stack:ae),ae}},pi=function(){if(Ka&&clearTimeout(Ka),!n())return;let C=Os(E?.settings?.bubbleActivity||"normal");Ka=setTimeout(()=>{if(!n()){wt();return}try{let ae=Date.now(),Ae=E?.main||{},we=E?.settings||{};if(we.displayMode==="desktop")return;if(we.staticFocusMode){Je!==0&&(Je=0,Se(!0));return}if(!(!Va(ae)&&Fs({isDragging:De.isDragging(),isDropping:_a>ae,isSleeping:Ae.status==="sleeping",isChatOpen:Z.isOpen(),isWaitingReply:Z.isWaiting(),isApprovalActive:Ae.status==="waiting_approval",isAgentBusy:!!(Ae.active&&Ae.status!=="idle"&&Ae.status!=="bored"),isContextMenuOpen:!1,isHiddenByBlacklist:!1,isSettingsOpen:ja()}))){Ae.active&&Je!==0&&(Je=0,Se(!0));return}if(it>ae||ae<gt||Ie>28||_e||ae-Vt<1e4)return;if(Math.random()<.25){Vt=ae;let lt=Math.max(40,(ra?.clientWidth||500)-96),vt=Be>lt*.65?-1:Be<36?1:Math.random()<.5?-1:1;Je=vt,Ce=vt>0;let ut=Math.round(32+Math.random()*68),Et=Math.max(18,Math.min(lt,Be+vt*ut)),Xe=Be-Et;ct&&(clearInterval(ct),ct=null),pt&&(clearTimeout(pt),pt=null),Se(!0),l.style.transition="transform 1.85s cubic-bezier(0.22, 1, 0.36, 1)",l.style.transform="translate3d("+Xe.toFixed(1)+"px,0,0)",ct=setInterval(()=>{if(!n()||Je===0||De.isDragging()){clearInterval(ct),ct=null;return}ia++,Se(!1)},240),pt=setTimeout(()=>{if(pt=null,ct&&(clearInterval(ct),ct=null),!n()){wt();return}!De.isDragging()&&Je!==0&&(Be=Et,l.classList.add("gp-no-trans"),l.style.transition="",l.style.transform="",l.offsetHeight,l.classList.remove("gp-no-trans")),Je=0,Se(!0)},1900)}else{Vt=ae;let lt=we.tonePreset||"catgirl",vt=nr[lt]||nr.catgirl,ut=Rs(vt,$e);$e={lastLine:ut.text,lastPose:ut.pose},ft(ut.pose||"happy",ut.text,5600,"\u266A")}}finally{pi()}},C)},Ra=function(){if(n()){ee(!1);try{st({type:"pageTelemetry",..._r()})}catch{}}},di=function(){n()&&(D&&clearTimeout(D),D=setTimeout(()=>{D=null,n()&&(!document.hidden&&!De.isDragging()&&h.style.display!=="none"&&h.getAttribute("data-expr")==="idle"&&(oe=!0,Se(!1),Q&&clearTimeout(Q),Q=setTimeout(()=>{Q=null,oe=!1,n()&&Se(!1)},150)),di())},Pi()))},gi=function(){n()&&(L&&clearTimeout(L),L=setTimeout(()=>{if(L=null,!!n()){if(!document.hidden&&!De.isDragging()&&h.style.display!=="none"&&h.getAttribute("data-ear")==="idle"){let C=Math.random()<.5?"lr-twitch-l":"lr-twitch-r";h.classList.remove("lr-twitch-l","lr-twitch-r"),h.offsetWidth,h.classList.add(C),I&&clearTimeout(I),I=setTimeout(()=>{I=null,h.classList.remove("lr-twitch-l","lr-twitch-r")},360)}gi()}},Oi()))},wt=function(){if(!ui){ui=!0;try{D&&clearTimeout(D)}catch{}try{Q&&clearTimeout(Q)}catch{}try{L&&clearTimeout(L)}catch{}try{I&&clearTimeout(I)}catch{}try{Ka&&clearTimeout(Ka)}catch{}try{T&&clearTimeout(T)}catch{}try{Ze&&clearTimeout(Ze)}catch{}try{aa&&clearTimeout(aa)}catch{}try{ot&&clearTimeout(ot)}catch{}try{na&&clearTimeout(na)}catch{}try{Wt&&clearTimeout(Wt)}catch{}try{zt&&clearTimeout(zt)}catch{}try{pt&&clearTimeout(pt)}catch{}try{ct&&clearInterval(ct)}catch{}try{clearInterval(Ds)}catch{}try{clearInterval(Ns)}catch{}try{clearInterval(qs)}catch{}try{window.removeEventListener("focus",Ra)}catch{}try{window.removeEventListener("blur",Ra)}catch{}try{window.removeEventListener("popstate",wn)}catch{}try{window.removeEventListener("hashchange",wn)}catch{}try{window.removeEventListener("pointermove",be)}catch{}try{Oa&&clearTimeout(Oa)}catch{}try{pr.stop()}catch{}try{_.destroy()}catch{}try{Z.destroy()}catch{}try{pe.destroy()}catch{}try{P.dispose()}catch{}try{Za.destroy()}catch{}try{nt&&clearTimeout(nt)}catch{}try{De.cleanup()}catch{}try{Ja&&clearTimeout(Ja)}catch{}try{ci.disconnect()}catch{}try{qt&&qt.removeEventListener("input",cr,!0)}catch{}try{l.removeAttribute("data-gp-live"),l.remove()}catch{}if(n()){try{document.getElementById(Jt)?.remove()}catch{}try{document.getElementById(Rn)?.remove()}catch{}try{window.__geminiComposerPetInst===a&&(window.__geminiComposerPetInst=null)}catch{}try{window.__geminiComposerPet?.destroy===wt&&(window.__geminiComposerPet=null)}catch{}}}};if(window.__geminiComposerPet&&window.__geminiComposerPet.version===rr&&(window.__geminiComposerPet.getDebugState?.()?.dockCount||0)>0)return window.__geminiComposerPet.setState(t),"already-mounted";try{window.__geminiComposerPet?.destroy?.()}catch{}try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(C=>{C.removeAttribute("data-gp-live"),C.remove()}),document.querySelectorAll("[data-gp-meter-live]").forEach(C=>C.remove())}catch{}let a="gp-"+Math.random().toString(36).slice(2)+"-"+Date.now();window.__geminiComposerPetInst=a;let n=()=>window.__geminiComposerPetInst===a,r=e||{},i=[];setTimeout(()=>{try{for(let C of Object.values(r)){let ae=new Image;ae.src=C,typeof ae.decode=="function"&&ae.decode().catch(()=>{}),i.push(ae)}}catch{}},80);let o=document.getElementById(Rn);o||(o=document.createElement("style"),o.id=Rn,document.head.appendChild(o)),o.textContent=io;let l=document.createElement("div");l.id="ag-gemini-pet-dock",l.setAttribute("data-ag-no-i18n",""),l.setAttribute("data-ag-owned","1"),l.setAttribute("data-gp-live","1"),l.setAttribute("data-gp-inst",a);let f=document.createElement("div");f.className="gp-toast",f.style.display="none",f.innerHTML='<div class="gp-toast-row"><span class="gp-toast-dot"></span><span class="gp-toast-txt"></span></div>';let p=f.querySelector(".gp-toast-txt"),m=document.createElement("div");m.className="gp-stage";let c=document.createElement("div");c.className="gp-chibis",c.style.display="none";let g=document.createElement("div");g.className="gp-main",g.title="\u6309\u4F4F\u62D6\u62FD(\u677E\u624B\u81EA\u7136\u4E0B\u843D \xB7 \u6447\u6643\u4F1A\u6655) \xB7 \u5355\u51FB\u8DA3\u5473\u52A8\u4F5C \xB7 \u53CC\u51FB\u6478\u5934 \xB7 \u53F3\u952E\u5207\u6362\u8DB4\u7740/\u7AD9\u7ACB";let v=document.createElement("div");v.className="gp-shadow";let d=document.createElement("img");d.alt="Gemini \u5A18";let h=document.createElement("div");h.className="lr-stage",h.style.display="none";let b=document.createElement("img");b.className="lr-tail";let u=document.createElement("img");u.className="lr-ear-l";let s=document.createElement("img");s.className="lr-ear-r";let y=document.createElement("img");y.className="lr-body",y.alt="Gemini \u5A18";let w=document.createElement("img");w.className="lr-expr",w.style.display="none";let x=document.createElement("img");x.className="lr-bangs",x.style.display="none",h.appendChild(b),h.appendChild(u),h.appendChild(s),h.appendChild(y),h.appendChild(w),h.appendChild(x);let S="",B="",G="",oe=!1,D=null,Q=null,L=null,I=null,$=document.createElement("div");$.className="gp-rig",$.style.display="none";let H=document.createElement("img");H.className="gp-rig-tail";let M=document.createElement("img");M.className="gp-rig-legl";let W=document.createElement("img");W.className="gp-rig-legr";let U=document.createElement("img");U.className="gp-rig-body",$.appendChild(H),$.appendChild(M),$.appendChild(W),$.appendChild(U);let F=ko({onHop:()=>{ge.play("CHIME"),st({type:"interaction",kind:"props"}),ft("happy","\u50CF\u7D20\u5C0F\u4F19\u4F34\u548C\u5C0F\u4ED9\u4EBA\u638C\u4E5F\u5728\u8F93\u5165\u6846\u966A\u7740\u4E3B\u4EBA\u55B5\u2726",2400,"\u2726")}}),K=document.createElement("div");K.className="gp-sentinel-slot",K.style.display="none";let X=document.createElement("div");X.className="gp-stack",X.style.display="none";let E=t,Z=zo({getState:()=>E,sendCmd:C=>st(C),isAlive:n,ignoreOutsideEls:[f],onOpenChange(C){C?(ge.unlock(),J()):Z.isWaiting()||oi("","",0),Se(!0)},onBeforeSend(){ge.unlock(),Je!==0&&(ct&&(clearInterval(ct),ct=null),pt&&(clearTimeout(pt),pt=null),Je=0,l.style.transition="",l.style.transform=""),zt&&(clearTimeout(zt),zt=null),Nt="",La="",da=0},onMoodState:(C,ae,Ae)=>oi(C,ae,Ae),onSound:C=>ge.play(C),onRender:C=>Se(C)}),V=document.createElement("span");V.className="gp-fx",V.style.display="none";let ne=document.createElement("div");ne.className="gp-chips",ne.style.display="none",f.appendChild(ne);let se=!1,ce="",j="",T=null,P=$o({autoHideMs:7e3,storage:typeof window<"u"?window.sessionStorage:null,onChange:()=>{n()&&Se(!0)}});f.addEventListener("mouseenter",()=>{se=!0,P.setHover(!0)}),f.addEventListener("mouseleave",()=>{se=!1,P.setHover(!1)}),g.appendChild(v),g.appendChild(d),g.appendChild(h),g.appendChild($);let z=document.createElement("canvas");z.className="gp-mavatar-canvas",z.setAttribute("aria-hidden","true");let R=document.createElement("canvas");R.className="gp-mavatar-canvas gp-mavatar-grab",R.setAttribute("data-variant","grab_nape"),R.setAttribute("aria-hidden","true");let q=document.createElement("div");q.className="gp-bongo-sheet",q.setAttribute("aria-hidden","true");let A=ji({surface:"composer"}),Y="",_=ro({dock:l,sendCmd:st,esc:Oe,getConversationId:k});g.appendChild(z),g.appendChild(R),g.appendChild(q),g.appendChild(A.el),g.appendChild(V);let O="http://127.0.0.1:47921";for(let C of Object.values(r)){let ae=String(C||"").match(/^(https?:\/\/127\.0\.0\.1:\d+)\//);if(ae){O=ae[1];break}}let te=Wi({surface:"composer",baseUrl:O+"/sprites",cacheBust:"acc-v2"});g.insertBefore(te.el,V);let ie=C=>{let ae=String(C||"").endsWith("-grab-nape")?"__mavatar/default-grab-nape":"__mavatar/default",Ae=r["__mavatar/"+C]||r[ae]||"";if(!Ae)return null;let we=atob(Ae),Pe=new Uint8Array(we.length);for(let lt=0;lt<we.length;lt++)Pe[lt]=we.charCodeAt(lt);return Pe},pe=_s({canvas:z,grabCanvas:R,mavatarBaseUrl:O+"/mavatar",resolveMavatarBytes:ie,initialSkin:t?.settings?.skin||"default",onReady:()=>{n()&&Se(!0)},onFallback:()=>{n()&&Se(!0)}}),be=C=>{if(!n()||!z.isConnected)return;let ae=z.getBoundingClientRect();if(!ae.width||!ae.height)return;let Ae=ae.left+ae.width*.5,we=ae.top+ae.height*.42,Pe=Math.max(-1,Math.min(1,(C.clientX-Ae)/260)),lt=Math.max(-1,Math.min(1,(C.clientY-we)/220));pe.setPointer(Pe,lt)};window.addEventListener("pointermove",be,{passive:!0}),m.appendChild(c),m.appendChild(F),m.appendChild(g),l.appendChild(K),l.appendChild(X),l.appendChild(Z.el),l.appendChild(Z.fabEl),l.appendChild(f),l.appendChild(m);let ye="",xe=new Set,ve="idle",Te="",re="",ue="",Le=!1,Me=0,je="",He=0,ze="";try{let C=window.sessionStorage?.getItem("gp_seen_compaction_key")||"";C&&(je=C,ze=C)}catch{}let tt=!1,nt=null,At=!1;l.addEventListener("mouseenter",()=>{At=!0,E?.sentinel?.context?.state==="AMNESIA_WINDOW"&&Se(!1)}),l.addEventListener("mouseleave",()=>{At=!1,E?.sentinel?.context?.state==="AMNESIA_WINDOW"&&Se(!1)});let rt=new Map,Dt=Io(),ge=Cs({isEnabled:()=>E?.settings?.soundEnabled!==!1}),$e={lastLine:"",lastPose:""},it=0,ot=null,dt=!1,Be=54,Ie=0,_e="",Ye="",ya="",ca="",gt=0,aa=null,Nt="",La="",da=0,zt=null,Je=0,_a=0,na=null,Gt=0,Wt=null,va=!1,Ce=!1,Ca="",Pa=0,xa=null,ra=null,qt=null,wa=[],Vt=Date.now(),ia=0,N=600,fe="",ke=0,Ze=null,pt=null,ct=null,Ct=null,ir=null,or=!1,ri=0,De=null,vn=0,Oa=null,lr=$i({baseUrl:O+"/sprites",cacheBust:"bongo-v2"}),xn=!1,pr=Ii({isActive:()=>!!(n()&&E?.settings?.displayMode!=="desktop"&&!E?.settings?.staticFocusMode&&!De?.isDragging()),onTap:(C,ae,Ae)=>{xn||A.tapPaw(Ae),lr.tapForHand(Ae)},onRest:()=>{xn||A.setRest(),lr.rest()},onSpark:C=>{xn||A.spawnSpark(C)}}),Fa=null;f.addEventListener("mousedown",C=>{C.stopPropagation(),Fa={x:C.clientX,y:C.clientY}}),f.addEventListener("click",C=>{if(C.stopPropagation(),De.isDragging()||E?.main?.status==="waiting_approval")return;if(Fa&&Math.hypot(C.clientX-Fa.x,C.clientY-Fa.y)>=5){Fa=null;return}if(Fa=null,P.isActive()&&!E?.subagents?.length&&E?.main?.status==="celebrating"){P.dismiss();return}let ae=String(p.getAttribute("data-raw-msg")||"").trim();Z.isOpen()?Z.close():Z.open({seedLine:ae})}),De=Eo({dock:l,mainEl:g,mainImgEl:d,liveRigEl:h,shadowEl:v,rigEl:$,rigTailEl:H,rigLegLEl:M,rigLegREl:W,rigBodyEl:U,toastEl:f,toastTxtEl:p,fxEl:V,sprites:r,getState:()=>E,isAlive:n,getCustomRight:()=>Be,setCustomRight:C=>{Be=C},getCustomLift:()=>Ie,setCustomLift:C=>{Ie=C},getManualPose:()=>_e,setManualPose:C=>{_e=C},getFlipLeft:()=>Ce,setFlipLeft:C=>{Ce=C},setWalkingDir:C=>{Je=C},getCurrentAnchor:()=>ra,setLastActivityAt:C=>{Vt=C},getLastMainFile:()=>ye,setLastMainFile:C=>{ye=C},getQuotaInfo:()=>Ct,render:C=>Se(C),setTempReaction:ft,triggerHeadpat:zs,onSound:C=>ge.play(C),onInteraction:(C,ae)=>st({type:"interaction",kind:C,detail:ae}),onAmbientPoke:C=>st({type:"ambientPoke",kind:C}),onPokeEffect:()=>si(!0),onDragMotion:C=>pe.setDragMotion(C),isAiActive:()=>Va(),onLandBounce:C=>{va=!0,ge.play("BOING"),na&&(clearTimeout(na),na=null),_a=Date.now()+C,Se(!0),na=setTimeout(()=>{na=null,_a=0,n()&&Se(!0)},C+20)}});let Za=Bo({findAnchor:on,isConnected:()=>l.isConnected,mountToAnchor:Bs,debounceMs:120}),ga=null;ga=Co({getState:()=>E,sendCmd:st,getQuotaThreshold:li,getQuotaInfo:()=>Ct,reEvaluateQuota:()=>{or=!1,ir&&dr(ir)},getManualPose:()=>_e,setManualPose:C=>{_e=C,Ie=0},resetPetPosition:()=>{Be=54,Ie=0,_e="",Ye="",gt=0},onPersonaPreview:C=>{let ae=Ki(C);ft("happy",ae.text,3400,""),Qi(g,ae.fx)},render:C=>Se(C)});let Ds=setInterval(()=>{if(!n()){wt();return}if((E?.settings||{}).displayMode==="desktop"||De.isDragging()||Va()||Z.isOpen()||it>Date.now()||Date.now()<gt||_e)return;((E?.main?.status||"idle")==="idle"||Je!==0)&&(ia++,Se(!1))},850),Ka=null;pi();let Ja=null,ci=new MutationObserver(()=>{if(!n()){wt();return}l.isConnected||Za.scheduleProbe("dom_mutation"),!Ja&&(Ja=setTimeout(()=>{if(Ja=null,!n()){wt();return}ii(),!l.isConnected&&Za.probe("dom_mutation")&&Se(!0),!De.isDragging()&&ja()&&ga.ensureSettingsMounted()},120))});ci.observe(document.body,{childList:!0,subtree:!0});async function gr(){let C=await mo();C&&dr(C)}let Ns=setInterval(()=>{if(!n()){wt();return}gr()},15e3);setTimeout(()=>{if(!n()){wt();return}gr()},1500);let wn=()=>{n()&&ee(!1)},qs=setInterval(Ra,2500);window.addEventListener("focus",Ra),window.addEventListener("blur",Ra),window.addEventListener("popstate",wn),window.addEventListener("hashchange",wn),setTimeout(Ra,600),di(),gi();let ui=!1,fi=0,hi=0;return window.__geminiComposerPet={version:rr,setState(C){if(!n()){wt();return}if(De.isDragging()){E=C;return}E=C,C?.meter&&_.update(C.meter);let ae=Date.now();C?.visionResult?.ts&&C.visionResult.ts!==fi?(fi=C.visionResult.ts,ft("vision",C.visionResult.text,8e3,"\u{1F440}")):C?.energy?.breakDue&&ae-hi>6e5?(hi=ae,ft("pomodoro","\u4E3B\u4EBA\u5DF2\u7ECF\u8FDE\u7EED\u4E13\u6CE8 "+C.energy.workMinutes+" \u5206\u949F\u5566\uFF0C\u8D77\u8EAB\u559D\u53E3\u6C34\u4F38\u4E2A\u61D2\u8170\u55B5\u{1F4A7}",7500,"\u{1F4A7}")):Se(!1),ja()&&ga.ensureSettingsMounted()},setPose(C){return _e=C||"",Ie=0,Se(!0),_e},playAction(C){return C==="drink"?ft("drink","\u5428\u5428\u5428\uFF5E\u8865\u6EE1\u80FD\u91CF\u7EE7\u7EED\u5E72\u6D3B\uFF01",3200,"\u{1F4A7}"):C==="stretch"?ft("stretch","\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726"):C==="dizzy"?ft("dizzy","\u55B5\u545C\u545C\u2026\u6655\u5934\u8F6C\u5411\u4E86 >_<",3600,"\u{1F4AB}"):C==="loaf"?(_e="loaf",Ie=0,Ye="",gt=0,Se(!0)):C==="stand"&&(Be=54,_e="",Ie=0,Ye="",gt=0,De.setShakeScore(0),l.style.transform="",l.style.transition="",Se(!0)),!0},mountSettings(){return ga.ensureSettingsMounted()},checkQuota(C){return C?dr(C):gr().then(()=>Ct)},onChatEvent(C){if(!(!n()||!C||typeof C!="object")){if(C.type==="confirmationActionResult"){if(C.acted){let ae=C.decision==="reject"?C.mode==="composer_reply"?"\u5DF2\u9000\u56DE\u65B9\u6848\uFF0C\u5DF2\u53D1\u9001\u53CD\u9988":"\u5DF2\u62D2\u7EDD\uFF1A\u70B9\u51FB\u4E86\u300C"+(C.label||"\u62D2\u7EDD")+"\u300D":C.mode==="composer_reply"?"\u5DF2\u62CD\u677F\u901A\u8FC7\uFF0C\u5DF2\u5728\u5BF9\u5E94\u4F1A\u8BDD\u81EA\u52A8\u53D1\u9001\u786E\u8BA4\u7EE7\u7EED\u6267\u884C":"\u5DF2\u62CD\u677F\u901A\u8FC7\uFF1A\u70B9\u51FB\u4E86\u300C"+(C.label||"\u786E\u8BA4")+"\u300D";ft("happy",ae,3200)}else{try{let we=String(C.id||"").replace(/"/g,'\\"');X.querySelectorAll('[data-gpc-act][data-gpc-id="'+we+'"]').forEach(Pe=>{Pe.disabled=!1})}catch{}let Ae={editor_not_empty:"\u8BE5\u4F1A\u8BDD\u8F93\u5165\u6846\u6709\u672A\u53D1\u8349\u7A3F\uFF0C\u5DF2\u5207\u8FC7\u53BB\u9632\u8986\u76D6",agent_running:"\u8BE5\u4F1A\u8BDD\u4ECD\u5728\u8FD0\u884C\u4E2D\uFF0C\u5DF2\u5207\u8FC7\u53BB\u67E5\u770B",conv_link_not_found:"\u672A\u5728\u4FA7\u8FB9\u680F\u627E\u5230\u8BE5\u4F1A\u8BDD",switch_timeout:"\u5207\u6362\u4F1A\u8BDD\u8D85\u65F6\uFF0C\u8BF7\u624B\u52A8\u67E5\u770B",needs_feedback:"\u9700\u8981\u8865\u5145\u62D2\u7EDD\u539F\u56E0\uFF0C\u5DF2\u5207\u5230\u8F93\u5165\u6846",submit_not_verified:"\u53D1\u9001\u540E\u672A\u786E\u8BA4\u63D0\u4EA4\u6210\u529F\uFF0C\u5DF2\u5207\u8FC7\u53BB\u4F9B\u4F60\u786E\u8BA4",high_risk_confirmation_required:"\u9AD8\u5371\u64CD\u4F5C\u9700\u4E8C\u6B21\u70B9\u51FB\u786E\u8BA4"}[C.reason||C.error]||"\u672A\u547D\u4E2D\u53EF\u70B9\u6309\u94AE\uFF0C\u5DF2\u5207\u5230\u5BF9\u5E94\u4F1A\u8BDD\u4F9B\u4F60\u786E\u8BA4";ft("asking",Ae,3600)}return}_.handleEvent(C)||ga?.handleEvent?.(C)||Z.handleEvent(C)}},getTelemetry(){return _r()},tryClickApproval(C,ae="approval"){return Lr(C,ae)},executeConfirmationAction(C,ae="approval",Ae={}){return xo(C,ae,Ae)},focusConfirmation(C="plan_review",ae={}){return ae&&ae.sessionId?wo(C,ae):Dn(C)},getDebugState(){return{version:rr,spriteCount:Object.keys(r).length,dockCount:document.querySelectorAll("#ag-gemini-pet-dock").length,customRightPx:Be,customLiftPx:Ie,manualPose:_e,tempMood:Ye,shakeScore:De.getShakeScore(),dragging:De.isDragging(),renderCount:Pa,lastRenderError:xa,mavatarReady:pe.isReady(),mavatarError:pe.getLastError(),quotaInfo:Ct,sentinel:Za.getSnapshot()}},destroy:wt},t?.meter&&_.update(t.meter),ee(!0),Se(!0),ja()&&ga.ensureSettingsMounted(),"mounted"}catch(a){try{destroySelf()}catch{}return"err:"+String(a&&a.stack?a.stack:a)}}if(typeof window<"u"&&window.__GP_BOOT_STATE__){let e=Ec(window.__GP_BOOT_SPRITES__,window.__GP_BOOT_STATE__);window.__GP_BOOT_RESULT__=e}})();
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
