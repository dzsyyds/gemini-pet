(()=>{function Fe(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Mn(e){return String(e||"").replace(/\s*✦+/g,"").trim()}var bi={idle:"\u5F85\u673A\u6478\u9C7C",bored:"\u65E0\u804A\u6643\u60A0",sleeping:"\u6253\u76F9\u4F11\u7720",thinking:"\u601D\u8003\u89C4\u5212",reading:"\u9605\u8BFB\u8D44\u6599",writing:"\u7F16\u5199\u4EE3\u7801",coding:"\u7F16\u5199\u4EE3\u7801",working:"\u7F16\u5199\u4EE3\u7801",terminal:"\u8FD0\u884C\u7EC8\u7AEF",searching:"\u8054\u7F51\u68C0\u7D22",browser:"\u64CD\u63A7\u7F51\u9875",delegating:"\u6307\u6325\u5B50\u4EE3\u7406",celebrating:"\u5E86\u795D\u80DC\u5229",praising:"\u6478\u5934\u5938\u5938",praised:"\u88AB\u6478\u5934\u4E2D",waiting:"\u7B49\u4F60\u56DE\u5E94",waiting_approval:"\u7B49\u5F85\u5BA1\u6279",error:"\u9047\u5230\u5F02\u5E38",loaf:"\u8DB4\u7740\u5C0F\u61A9",floating:"\u53CD\u91CD\u529B\u6D6E\u7A7A",drink:"\u559D\u6C34\u5145\u80FD",stretch:"\u4F38\u61D2\u8170\u4E2D",tired:"\u7535\u91CF\u544A\u6025",happy:"\u5F00\u5FC3\u96C0\u8DC3",proud:"\u5F97\u610F\u6D0B\u6D0B",puffed:"\u9F13\u8138\u50B2\u5A07",coaxed:"\u987A\u6BDB\u54C4\u597D",yawn:"\u72AF\u56F0\u6253\u54C8\u6B20",surprised:"\u5413\u4E86\u4E00\u8DF3",dizzy:"\u6655\u5934\u8F6C\u5411",redhot:"\u70B8\u6BDB\u7EA2\u6E29",forgiven:"\u52C9\u5F3A\u539F\u8C05",sulk:"\u59D4\u5C48\u6487\u5634",listening:"\u8BA4\u771F\u8046\u542C",vision:"\u770B\u5C4F\u5E55\u4E2D",pomodoro:"\u559D\u8336\u4F11\u606F"},fr={idle:"idle.webp",bored:"hum.webp",sleeping:"sleeping.webp",thinking:"thinking.webp",reading:"reading.webp",writing:"writing.webp",coding:"writing.webp",working:"writing.webp",terminal:"running.webp",searching:"searching.webp",browser:"searching.webp",delegating:"delegating.webp",celebrating:"celebrate-confetti.webp",praising:"happy.webp",waiting:"asking.webp",waiting_approval:"approval-wave.webp",error:"oops.webp",loaf:"loaf.webp",floating:"float.webp",tired:"tired.webp",drink:"drink.webp",stretch:"stretch.webp",yawn:"yawn.webp",puffed:"puffed.webp",coaxed:"coaxed.webp",proud:"proud.webp",happy:"happy.webp",listening:"listening.webp",surprised:"surprised.webp",dizzy:"dizzy.webp",redhot:"redhot.webp",forgiven:"forgiven.webp",sulk:"sulk.webp",vision:"vision-peek.webp",pomodoro:"pomodoro-tea.webp",pat:"pat.webp",compact:"compact.webp",grab_nape:"grab-nape-squint.webp",dangle1:"dangle-1.webp",dangle2:"dangle-2.webp"};var yi=`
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
`;function hr(e,{includeParent:t=!1}={}){let a=String(e||"").trim();if(!a)return"";let n=a.includes("\\")?"\\":"/",r=a.split(/[\\/]+/).filter(Boolean);return r.length===0?a:!t||r.length===1?r[r.length-1]:`${r[r.length-2]}${n}${r[r.length-1]}`}var vi=8e3;function Sn(e){if(!e||e.state!=="AMNESIA_WINDOW")return"";let t=Number(e.lastCompactionAt||0);if(t>0)return`ts:${t}`;let a=Array.isArray(e.anchors)?e.anchors.slice(0,3).join(","):"";return a?`anc:${a}`:"amnesia:1"}function An(e,t={}){let a=e||{},n=a.sentinel?.loop||{},r=a.sentinel?.context||{},i=a.duty||{},p=(a.settings||{}).compactNotify!==!1,h=String(a.main?.status||""),l=h==="idle"||h==="sleeping"||h==="bored",u=Number(r.lastCompactionAt||0),c=Sn(r),d=!!(t.dismissedCompactionAt&&u&&t.dismissedCompactionAt===u),v=!!(t.dismissedCompactionKey&&c&&t.dismissedCompactionKey===c),f=d||v,g=!!t.amnesiaUiExpired,b=!!t.hovered,y=r.state==="HEAVY"||r.state==="FATIGUED",s=p&&r.state==="AMNESIA_WINDOW"&&!f&&!g&&(b||!l),m=Array.isArray(r.anchors)?r.anchors.slice(0,3):[],w=n.state==="ALERT",x=i.state==="DEBRIEF_READY"&&!!i.say,S=Array.isArray(i.timeline)?i.timeline.slice(0,8):[];return{showSweat:y,showAmnesia:s,lastCompactionAt:u,anchors:m,showLoopAlert:w,loopDiagnosis:String(n.diagnosis||n.say||"\u68C0\u6D4B\u5230\u91CD\u590D\u62A5\u9519\u6253\u8F6C"),loopTarget:String(n.target||""),showDebrief:x,debriefSay:String(i.say||""),debriefSeverity:String(i.severity||"info"),timeline:S,digest:[y?1:0,s?1:0,m.join(","),w?n.digest||"1":"0",x?i.digest||i.say:"0"].join("|")}}function xi({surface:e="desktop",state:t,badgeOpts:a}={}){let n=An(t,a);if(!n.showSweat&&!n.showAmnesia&&!n.showLoopAlert)return"";let r=['<div class="gp-sentinel-row" data-surface="'+Fe(e)+'">'];if(n.showSweat&&r.push('<span class="gp-sentinel-sweat" aria-hidden="true"><span class="gp-sentinel-dot"></span><span>\u4E0A\u4E0B\u6587\u504F\u91CD</span></span>'),n.showAmnesia){let i=new Map;for(let p of n.anchors){let h=hr(p);i.set(h,(i.get(h)||0)+1)}let o=n.anchors.map(p=>{let h=hr(p),l=hr(p,{includeParent:(i.get(h)||0)>1});return'<button type="button" class="gp-sentinel-btn" data-gp-anchor-copy="'+Fe(p)+'" title="'+Fe(p)+'">'+Fe(l)+"</button>"}).join("");r.push('<div class="gp-sentinel-pill amnesia" data-gp-sentinel="amnesia"><div class="gp-sentinel-head"><span class="gp-sentinel-dot is-warn" aria-hidden="true"></span><span class="gp-sentinel-title">\u521A\u538B\u7F29\u8FC7</span><button type="button" class="gp-sentinel-close" data-gp-amnesia-close="1" title="\u5173\u95ED\u63D0\u793A" aria-label="\u5173\u95ED">\xD7</button></div>'+(o?'<div class="gp-sentinel-anchors">'+o+"</div>":"")+"</div>")}return n.showLoopAlert&&r.push('<div class="gp-sentinel-pill alert" data-gp-sentinel="loop"><span class="gp-sentinel-dot is-alert" aria-hidden="true"></span><span>'+Fe(n.loopDiagnosis.slice(0,32))+'</span><button type="button" class="gp-sentinel-btn" data-gp-sentinel-copy="'+Fe(n.loopDiagnosis)+'">\u590D\u5236</button><button type="button" class="gp-sentinel-btn" data-gp-sentinel-snooze="1">\u7A0D\u540E</button></div>'),r.push("</div>"),r.join("")}function wi({surface:e="desktop",state:t,expanded:a=!1}={}){let n=An(t);if(!n.showDebrief)return"";let r=a&&n.timeline.length?'<ul class="gp-debrief-tl">'+n.timeline.map(o=>"<li>"+Fe(o.text||o.type||"")+"</li>").join("")+"</ul>":"",i=n.timeline.length?'<button type="button" class="gp-sentinel-btn" data-gp-duty-toggle="1">'+(a?"\u6536\u8D77\u6D41\u6C34":"\u5C55\u5F00\u6D41\u6C34("+n.timeline.length+")")+"</button>":"";return'<div class="gp-debrief-card" data-surface="'+Fe(e)+'" data-sev="'+Fe(n.debriefSeverity)+'"><div class="gp-debrief-head"><span class="gp-sentinel-dot is-accent" aria-hidden="true"></span><span>\u79BB\u5EA7\u4EA4\u63A5\u73ED</span></div><div>'+Fe(n.debriefSay)+'</div><div class="gp-debrief-actions">'+i+'<button type="button" class="gp-sentinel-btn" data-gp-duty-ack="1">\u77E5\u9053\u4E86</button></div>'+r+"</div>"}var Fs=Object.freeze(["live-tail.webp","live-ear-l.webp","live-ear-r.webp","live-body.webp","live-body-blank.webp","live-bangs.webp"]),gc=Object.freeze(["idle","blink","happy","squint","thinking","sleeping","surprised"]),mr=Object.freeze({earL:"26.7% 18.4%",earR:"63.6% 15.0%",tail:"71.3% 78.4%"});function ki(e){return typeof e!="function"?!1:Fs.every(t=>!!e(t))}function Mi(e="idle",t={}){let a=String(e||"idle").toLowerCase(),{headpat:n=!1,peeking:r=!1,dragging:i=!1,overrideSprite:o=""}=t;return i?{expr:"squint",earMode:"airplane",tailMode:"rest",headTiltDeg:0,useSingleFallback:!0}:r||o==="edge_right_peek.webp"||o==="edge_left_peek.webp"?{expr:"idle",earMode:"idle",tailMode:"idle",headTiltDeg:0,useSingleFallback:!0}:a==="loaf"||o==="loaf.webp"||o==="chibi/f19.webp"?{expr:"idle",earMode:"idle",tailMode:"rest",headTiltDeg:0,useSingleFallback:!0}:n||a==="pat"?{expr:"squint",earMode:"perk",tailMode:"wag",headTiltDeg:1.5,useSingleFallback:!1}:a==="thinking"||a==="planning"||a==="reading"||a==="writing"||a==="coding"||a==="searching"||a==="running"||a==="delegating"||a==="terminal"||a==="vision"?{expr:"thinking",earMode:"think",tailMode:"think",headTiltDeg:-2.4,useSingleFallback:!1}:a==="happy"||a==="celebrating"||a==="proud"||a==="praising"||a==="coaxed"||a==="forgiven"||a==="drink"||a==="stretch"?{expr:"happy",earMode:"perk",tailMode:"wag",headTiltDeg:0,useSingleFallback:!1}:a==="sleeping"||a==="tired"||a==="yawn"?{expr:"sleeping",earMode:"rest",tailMode:"rest",headTiltDeg:2,useSingleFallback:!1}:a==="surprised"||a==="waiting_approval"||a==="asking"||a==="oops"?{expr:"surprised",earMode:"perk",tailMode:"alert",headTiltDeg:0,useSingleFallback:!1}:a==="dizzy"||a==="redhot"||a==="puffed"||a==="sulk"||a==="error"?{expr:"squint",earMode:"airplane",tailMode:"alert",headTiltDeg:0,useSingleFallback:!1}:a==="floating"||a==="float"?{expr:"happy",earMode:"perk",tailMode:"idle",headTiltDeg:0,useSingleFallback:!1}:{expr:"idle",earMode:"idle",tailMode:"idle",headTiltDeg:0,useSingleFallback:!1}}function Si(e=Math.random){let t=Math.max(0,Math.min(1,Number(e())||0));return Math.round(3500+t*2e3)}function Ai(e=Math.random){let t=Math.max(0,Math.min(1,Number(e())||0));return Math.round(4800+t*4200)}function Ei(e){return!e||e==="idle"?"":`live-expr-${e}.webp`}var Ti=`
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
  transform-origin: ${mr.tail};
  transition: transform 220ms ease-out;
}
.lr-ear-l {
  z-index: 2;
  transform-origin: ${mr.earL};
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
}
.lr-ear-r {
  z-index: 2;
  transform-origin: ${mr.earR};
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
`;var Lt=Object.freeze({breathPeriodSec:3.8,tapPressPx:3.5,tapDurationMs:115,restReturnMs:220,userInputMinGapMs:70,burstMinTaps:2,burstMaxTaps:4,tapStepMinMs:135,tapStepMaxMs:195,pauseMinMs:1200,pauseMaxMs:2400,sparkProbability:.45});function Os(e=Math.random){let t=Lt.burstMaxTaps-Lt.burstMinTaps+1,a=Math.max(0,Math.min(.999999,Number(e())||0));return Lt.burstMinTaps+Math.floor(a*t)}function Rs(e=Math.random){let t=Math.max(0,Math.min(1,Number(e())||0));return Math.round(Lt.pauseMinMs+t*(Lt.pauseMaxMs-Lt.pauseMinMs))}function Bs(e=Math.random){let t=Math.max(0,Math.min(1,Number(e())||0));return Math.round(Lt.tapStepMinMs+t*(Lt.tapStepMaxMs-Lt.tapStepMinMs))}function Li(e,t){e&&(e.classList.remove(t),e.offsetWidth,e.classList.add(t))}function Ci(e,{sparkClass:t="gp-prop-spark",hand:a="",symbols:n=["\u2726","+"],rng:r=Math.random}={}){if(!e||typeof document>"u"||e.querySelectorAll("."+t).length>=2)return null;let i=document.createElement("span");i.className=t,i.setAttribute("aria-hidden","true");let o=Number(r())||0,p=Number(r())||0,h=Math.round((o-.5)*12),u=Math.round((a==="left"?-14:a==="right"?14:0)+(p-.5)*10);return i.style.setProperty("--sp-dx",`${h}px`),i.style.left=`calc(50% + ${u}px)`,i.textContent=n[Math.floor((Number(r())||0)*n.length)%n.length]||"\u2726",e.appendChild(i),setTimeout(()=>{try{i.remove()}catch{}},850),i}var tn="typing-bongo-sheet.webp",En="typing-bongo.webp";function Ia(e,t){let a=String(t||"").trim();return!a||!e||/^data:/i.test(e)?e:`${e}${e.includes("?")?"&":"?"}v=${encodeURIComponent(a)}`}function zs(e,{baseUrl:t="/sprites",cacheBust:a=""}={}){let n=String(e||"").trim();if(!n)return Ia(`${t}/${tn}`,a);if(n.includes(tn))return Ia(n,a);if(n.includes(En))return Ia(n.replace(En,tn),a);if(/^(?:https?:|\/|data:)/i.test(n))return Ia(n,a);let r=n.toLowerCase(),i=r==="default"?`${t}/${tn}`:`${t}/skins/${encodeURIComponent(r)}/${tn}`;return Ia(i,a)}function $s(e="default",{baseUrl:t="/sprites",cacheBust:a=""}={}){let n=String(e||"default").trim().toLowerCase(),r=n==="default"?`${t}/${En}`:`${t}/skins/${encodeURIComponent(n)}/${En}`;return Ia(r,a)}function _i({baseUrl:e="/sprites",cacheBust:t="",imageFactory:a=()=>typeof Image<"u"?new Image:null,onReadyChange:n=null}={}){let r=new Set,i=new Set,o=new Map,p="default",h=0,l=null;function u(m=p){return zs(m,{baseUrl:e,cacheBust:t})}function c(m=p){return $s(m,{baseUrl:e,cacheBust:t})}function d(m=l){if(!m||!m.style)return!1;let w=u(p);if(r.has(w)&&!i.has(w))return m.style.backgroundImage=`url("${w}")`,m.style.backgroundSize="200% 100%",m.style.backgroundRepeat="no-repeat",m.style.backgroundPosition=h===1?"100% 0%":"0% 0%",m.dataset&&(m.dataset.bongoSheet="ready",m.dataset.bongoFrame=String(h)),!0;let S=c(p);return m.style.backgroundImage=`url("${S}")`,m.style.backgroundSize="100% 100%",m.style.backgroundRepeat="no-repeat",m.style.backgroundPosition="0% 0%",m.dataset&&(m.dataset.bongoSheet=i.has(w)?"fallback":"loading",m.dataset.bongoFrame="0"),!1}function v(m="default"){let w=u(m);if(r.has(w))return!0;if(i.has(w)||o.has(w))return!1;let x=a();if(!x)return!1;let S=()=>{o.delete(w),r.add(w),l&&d(l),typeof n=="function"&&n(m,!0)},z=()=>{o.delete(w),i.add(w),l&&d(l),typeof n=="function"&&n(m,!1)};return x.onload=()=>{typeof x.decode=="function"?x.decode().then(S,S):S()},x.onerror=z,o.set(w,x),x.src=w,!1}function f({el:m=null,skin:w="default",staticFocus:x=!1}={}){return m&&(l=m),p=String(w||"default").toLowerCase(),v(p),x&&(h=0),d(l)}function g(m){return h=m===1?1:0,d(l),h}function b(m){return g(m==="left"?1:0)}function y(){return g(0)}function s(){let m=u(p);return{skin:p,frame:h,sheetUrl:m,ready:r.has(m),failed:i.has(m)}}return{preload:v,sync:f,setFrame:g,tapForHand:b,rest:y,getState:s}}function Pi({onTap:e=()=>{},onRest:t=null,onSpark:a=null,isActive:n=()=>!0,rng:r=Math.random,now:i=()=>Date.now(),setTimer:o=(h,l)=>setTimeout(h,l),clearTimer:p=h=>clearTimeout(h)}={}){let h=!1,l=!1,u=0,c=-1/0,d="left",v=!0,f=null,g=null,b=null;function y(){f!==null&&(p(f),f=null)}function s(){g!==null&&(p(g),g=null)}function m(){b!==null&&(p(b),b=null)}function w(){m(),v=!1,b=o(()=>{b=null,v=!0,typeof t=="function"&&t()},Lt.restReturnMs)}function x(){let L=d;return d=L==="left"?"right":"left",L}function S(){if(s(),!h||!n())return;let L=Math.max(120,u-i());g=o(()=>{g=null,h&&n()&&z("ai")},L)}function z(L="ai"){if(!n()&&L==="ai")return!1;let I=i();if(l||I<u)return!1;l=!0;let $=Os(r),H=0,M=()=>{if(f=null,!n()&&L==="ai"){l=!1;return}H+=1;let W=x();e(H,$,W),H===1&&typeof a=="function"&&(Number(r())||0)<Lt.sparkProbability&&a(W),w(),H<$?f=o(M,Bs(r)):(l=!1,u=i()+Rs(r),h&&S())};return M(),!0}function U(){if(!n())return!1;let L=i();if(L-c<Lt.userInputMinGapMs)return!1;c=L,y(),l=!1;let I=x();return e(1,1,I),typeof a=="function"&&(Number(r())||0)<Lt.sparkProbability&&a(I),w(),u=Math.max(u,L+Lt.pauseMinMs),h&&S(),!0}function oe(L){let I=!!L;if(I===h)return;if(h=I,!h){y(),s(),m(),l=!1,v=!0,typeof t=="function"&&t();return}let $=i();!l&&$>=u?z("ai"):l||S()}function N(){h=!1,l=!1,v=!0,y(),s(),m(),typeof t=="function"&&t()}function Q(){return{codingActive:h,burstInFlight:l,resting:v,nextHand:d,pauseRemainingMs:Math.max(0,u-i())}}return{syncCodingActive:oe,notifyInput:U,triggerBurst:z,stop:N,getDebugState:Q}}var Fi=Object.freeze({default:Object.freeze({accent:"#8FA2FF",accent2:"#F2D07A",glow:"rgba(143, 162, 255, 0.34)",glowSoft:"rgba(242, 208, 122, 0.16)",cuff:"#37477A",cuffTrim:"#F2D07A",paw:"#FFF0E8",pawShade:"#F0D5C8",deckTop:"#242A3E",deckBase:"#141826"}),sakura:Object.freeze({accent:"#FF9EBB",accent2:"#FFD9E8",glow:"rgba(255, 158, 187, 0.36)",glowSoft:"rgba(255, 217, 232, 0.18)",cuff:"#7C3854",cuffTrim:"#FFD1E3",paw:"#FFF2EE",pawShade:"#F2D5D4",deckTop:"#30222E",deckBase:"#1B131C"}),cyber:Object.freeze({accent:"#5EEAD4",accent2:"#38BDF8",glow:"rgba(94, 234, 212, 0.35)",glowSoft:"rgba(56, 189, 248, 0.18)",cuff:"#15434E",cuffTrim:"#5EEAD4",paw:"#FFF1EC",pawShade:"#E9D5D0",deckTop:"#162834",deckBase:"#0C1720"}),moonlight:Object.freeze({accent:"#E2E8F0",accent2:"#E8C987",glow:"rgba(226, 232, 240, 0.34)",glowSoft:"rgba(232, 201, 135, 0.18)",cuff:"#475066",cuffTrim:"#E8C987",paw:"#FFF3EE",pawShade:"#EBD9D3",deckTop:"#272B36",deckBase:"#161922"})});function Is(e){let t=String(e||"default").toLowerCase();return Fi[t]||Fi.default}function Oi(e,{isDragging:t=!1,isTyping:a=!1,isPeeking:n=!1,isWalking:r=!1,headpat:i=!1}={}){if(t||n||r||i)return"none";if(a)return"coding";let o=String(e||"idle").toLowerCase();return o==="writing"||o==="coding"||o==="working"?"coding":o==="reading"||o==="searching"||o==="browser"?"reading":"none"}var Ri=`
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
`,Ns=`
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
`;function Bi({surface:e="desktop"}={}){let t=document.createElement("div");t.className="gp-work-prop",t.setAttribute("data-surface",e==="composer"?"composer":"desktop"),t.setAttribute("data-mode","none"),t.setAttribute("data-skin","default"),t.setAttribute("data-static","0"),t.setAttribute("data-rest","1"),t.setAttribute("aria-hidden","true"),t.innerHTML=`
    <div class="gp-prop-coding">
      <div class="gp-prop-glow"></div>
      ${Ns}
      <div class="gp-prop-sparks"></div>
    </div>
    <div class="gp-prop-reading">
      <div class="gp-read-bar">
        <span class="gp-read-dot"></span>
        <span class="gp-read-track"><span class="gp-read-beam"></span></span>
      </div>
    </div>
  `;let a=t.querySelector(".gp-paw-l"),n=t.querySelector(".gp-paw-r"),r=t.querySelector(".gp-prop-sparks"),i="none",o="",p=!1,h=!1;function l(g){let b=String(g||"default").toLowerCase();if(b===o)return;o=b,t.setAttribute("data-skin",b);let y=Is(b);t.style.setProperty("--prop-accent",y.accent),t.style.setProperty("--prop-accent2",y.accent2),t.style.setProperty("--prop-glow",y.glow),t.style.setProperty("--prop-glow-soft",y.glowSoft),t.style.setProperty("--prop-cuff",y.cuff),t.style.setProperty("--prop-cuff-trim",y.cuffTrim),t.style.setProperty("--prop-paw",y.paw),t.style.setProperty("--prop-paw-shade",y.pawShade),t.style.setProperty("--prop-deck-top",y.deckTop),t.style.setProperty("--prop-deck-base",y.deckBase)}function u(){t.setAttribute("data-rest","1"),a&&a.classList.remove("is-tap"),n&&n.classList.remove("is-tap")}function c(g="left"){if(i!=="coding"||h||p)return!1;t.setAttribute("data-rest","0");let b=g==="right"?n:a,y=g==="right"?a:n;return y&&y.classList.remove("is-tap"),b&&Li(b,"is-tap"),!0}function d(g=""){return i!=="coding"||h||p||!r?null:Ci(r,{sparkClass:"gp-prop-spark",hand:g})}function v({mode:g="none",skin:b="default",instantHide:y=!1,staticFocus:s=!1}={}){l(b);let m=!!s;m!==p&&(p=m,t.setAttribute("data-static",p?"1":"0"),p&&u());let w=!!y,x=w?"none":g==="coding"||g==="reading"?g:"none";if(w){h=!0,i="none",t.classList.add("is-instant-hide"),t.classList.remove("is-visible"),t.setAttribute("data-mode","none"),u();return}if(h&&(h=!1,t.classList.remove("is-instant-hide")),x==="none"){i="none",t.classList.remove("is-visible"),t.setAttribute("data-mode","none"),u();return}i=x,t.setAttribute("data-mode",x),t.classList.add("is-visible")}function f(){return{mode:i,skin:o||"default",staticFocus:p,instantHide:h,visible:t.classList.contains("is-visible")&&!t.classList.contains("is-instant-hide"),resting:t.getAttribute("data-rest")==="1"}}return l("default"),{el:t,update:v,tapPaw:c,setRest:u,spawnSpark:d,getState:f}}var br=Object.freeze([{id:"auto",label:"\u81EA\u52A8",title:"\u6DF1\u591C\u6216\u6253\u76F9\u65F6\u81EA\u52A8\u6234\u661F\u6708\u5C0F\u7761\u5E3D"},{id:"sleepcap",label:"\u7761\u5E3D",title:"\u5E38\u6234\u661F\u6708\u5C0F\u7761\u5E3D"},{id:"crown",label:"\u7687\u51A0",title:"\u5E38\u6234\u661F\u8292\u5C0F\u7687\u51A0"},{id:"beret",label:"\u8D1D\u96F7\u5E3D",title:"\u5E38\u6234\u661F\u591C\u753B\u5BB6\u8D1D\u96F7\u5E3D"},{id:"bow",label:"\u8774\u8776\u7ED3",title:"\u5E38\u6234\u661F\u8292\u8774\u8776\u7ED3"},{id:"sprout",label:"\u5C0F\u82BD\u82BD",title:"\u5E38\u6234\u661F\u8292\u5C0F\u82BD\u82BD"},{id:"off",label:"\u5173",title:"\u5173\u95ED\u5934\u9876\u914D\u9970"}]),Ds=Object.freeze(br.map(e=>e.id)),qs=Object.freeze(["sleepcap","crown","beret","bow","sprout"]),zi=Object.freeze({sleepcap:Object.freeze({desktopW:64,desktopH:40,desktopTop:-4,desktopLeftPct:50,composerW:34,composerH:22,composerTop:-5,composerLeftPct:50,tiltDeg:-6}),crown:Object.freeze({desktopW:44,desktopH:30,desktopTop:-2,desktopLeftPct:50,composerW:24,composerH:17,composerTop:-4,composerLeftPct:50,tiltDeg:0}),beret:Object.freeze({desktopW:62,desktopH:34,desktopTop:-2,desktopLeftPct:51,composerW:33,composerH:19,composerTop:-4,composerLeftPct:51,tiltDeg:-5}),bow:Object.freeze({desktopW:50,desktopH:28,desktopTop:0,desktopLeftPct:50,composerW:27,composerH:15,composerTop:-2,composerLeftPct:50,tiltDeg:2}),sprout:Object.freeze({desktopW:36,desktopH:34,desktopTop:-6,desktopLeftPct:50,composerW:20,composerH:19,composerTop:-6,composerLeftPct:50,tiltDeg:0})}),$i=Object.freeze({default:Object.freeze({primary:"#7c6cf6",secondary:"#c084fc",trim:"#f5f0ff",gold:"#fbbf24",stroke:"#2e1f4d",glow:"rgba(167, 139, 250, 0.55)"}),sakura:Object.freeze({primary:"#f472b6",secondary:"#fda4af",trim:"#fff5f8",gold:"#fcd34d",stroke:"#5b1e39",glow:"rgba(244, 114, 182, 0.55)"}),cyber:Object.freeze({primary:"#0ea5e9",secondary:"#38bdf8",trim:"#e0f7ff",gold:"#67e8f9",stroke:"#0f2b3d",glow:"rgba(56, 189, 248, 0.60)"}),moonlight:Object.freeze({primary:"#cbd5e1",secondary:"#e2e8f0",trim:"#ffffff",gold:"#93c5fd",stroke:"#334155",glow:"rgba(191, 219, 254, 0.58)"})}),js=new Set(["sleeping","tired","yawn","drowsy","pomodoro_tea"]);function Hs(e){let t=String(e||"auto").trim().toLowerCase();return Ds.includes(t)?t:"auto"}function Ys(e,{status:t="idle",hour:a=null}={}){let n=Hs(e);if(n==="off")return"";if(qs.includes(n))return n;let r=String(t||"").trim().toLowerCase();if(js.has(r))return"sleepcap";let i=Number.isFinite(a)?a:new Date().getHours();return i>=23||i<6?"sleepcap":""}function Us(e){let t=String(e||"default").toLowerCase();return $i[t]||$i.default}function Xs(e){return e==="sleepcap"?'<svg viewBox="0 0 80 50" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 36 C18 14, 42 6, 60 12 C67 14, 71 21, 70 28 C64 24, 58 22, 52 24 C50 30, 48 34, 46 36 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><path d="M24 22 C33 14, 48 13, 58 17" stroke="var(--ha-secondary)" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/><rect x="11" y="33" width="44" height="10" rx="5" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="2.2"/><circle cx="71" cy="29" r="5.5" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="2"/><path d="M35 17 L36.6 20.4 L40 22 L36.6 23.6 L35 27 L33.4 23.6 L30 22 L33.4 20.4 Z" fill="var(--ha-gold)"/></svg>':e==="crown"?'<svg viewBox="0 0 64 44" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 34 L7 14 L21 23 L32 8 L43 23 L57 14 L54 34 Z" fill="var(--ha-gold)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><rect x="10" y="32" width="44" height="7" rx="3.2" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.2"/><circle cx="7" cy="12" r="2.6" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="1.6"/><circle cx="32" cy="6.5" r="3" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="1.6"/><circle cx="57" cy="12" r="2.6" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="1.6"/><path d="M32 19 L34.6 24 L32 29 L29.4 24 Z" fill="var(--ha-secondary)" stroke="var(--ha-stroke)" stroke-width="1.4"/></svg>':e==="beret"?'<svg viewBox="0 0 80 44" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M39 7 C39 3, 44 3, 45 7" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linecap="round"/><path d="M12 29 C8 16, 25 8, 44 9 C64 10, 74 19, 68 29 C61 36, 22 37, 12 29 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><path d="M19 20 C29 13, 49 12, 60 18" stroke="var(--ha-secondary)" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/><path d="M16 30 C27 35, 52 35, 64 29" stroke="var(--ha-trim)" stroke-width="3" stroke-linecap="round"/><path d="M55 20 L56.4 22.8 L59.2 24.2 L56.4 25.6 L55 28.4 L53.6 25.6 L50.8 24.2 L53.6 22.8 Z" fill="var(--ha-gold)"/></svg>':e==="bow"?'<svg viewBox="0 0 72 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M34 20 L12 9 C7 13, 7 27, 12 31 L34 22 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><path d="M38 20 L60 9 C65 13, 65 27, 60 31 L38 22 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><path d="M16 16 L28 20 L16 24" stroke="var(--ha-secondary)" stroke-width="2" stroke-linecap="round"/><path d="M56 16 L44 20 L56 24" stroke="var(--ha-secondary)" stroke-width="2" stroke-linecap="round"/><rect x="30" y="14" width="12" height="12" rx="4" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="2.2"/><path d="M36 16 L37.3 18.7 L40 20 L37.3 21.3 L36 24 L34.7 21.3 L32 20 L34.7 18.7 Z" fill="var(--ha-gold)"/></svg>':'<svg viewBox="0 0 56 52" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M28 46 C28 35, 28 26, 29 19" stroke="#2e5a36" stroke-width="3" stroke-linecap="round"/><path d="M28 24 C17 23, 10 16, 11 8 C20 8, 27 14, 28 24 Z" fill="#6ee7b7" stroke="#1e4631" stroke-width="2.2" stroke-linejoin="round"/><path d="M29 22 C39 21, 46 14, 46 6 C37 6, 30 12, 29 22 Z" fill="#34d399" stroke="#1e4631" stroke-width="2.2" stroke-linejoin="round"/><path d="M28 6 L29.4 9 L32.4 10.4 L29.4 11.8 L28 14.8 L26.6 11.8 L23.6 10.4 L26.6 9 Z" fill="var(--ha-gold)"/></svg>'}var Ii=`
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
`;function Ni({surface:e="desktop"}={}){let t=e==="composer",a=document.createElement("div");a.className="gp-head-acc",a.setAttribute("aria-hidden","true"),a.dataset.surface=t?"composer":"desktop",a.dataset.accessory="",a.dataset.skin="default";let n="",r="",i=!1;function o(l){let u=String(l||"default").toLowerCase();if(u===r)return;r=u;let c=Us(u);a.dataset.skin=u,a.style.setProperty("--ha-primary",c.primary),a.style.setProperty("--ha-secondary",c.secondary),a.style.setProperty("--ha-trim",c.trim),a.style.setProperty("--ha-gold",c.gold),a.style.setProperty("--ha-stroke",c.stroke),a.style.setProperty("--ha-glow",c.glow)}function p(l){if(l===n)return;if(n=l,a.dataset.accessory=l,!l){a.innerHTML="";return}let u=zi[l]||zi.sleepcap,c=t?u.composerW:u.desktopW,d=t?u.composerH:u.desktopH,v=t?u.composerTop:u.desktopTop,f=t?u.composerLeftPct:u.desktopLeftPct;a.style.width=`${c}px`,a.style.height=`${d}px`,a.style.top=`${v}px`,a.style.left=`${f}%`,a.style.setProperty("--ha-tilt",`${u.tiltDeg||0}deg`),a.innerHTML=Xs(l)}function h({setting:l="auto",status:u="idle",skin:c="default",instantHide:d=!1,hour:v=null}={}){o(c);let f=d?"":Ys(l,{status:u,hour:v});return d?(a.classList.add("is-instant-hide"),a.classList.remove("is-visible"),i=!1,""):(a.classList.remove("is-instant-hide"),f?(p(f),i||(a.classList.add("is-visible"),i=!0)):(a.classList.remove("is-visible"),i=!1),f)}return o("default"),{el:a,update:h,getState(){return{accessory:n,skin:r,visible:i,instantHide:a.classList.contains("is-instant-hide")}}}}var Gs=Object.freeze({catgirl:Object.freeze({text:"\u539F\u7248\u732B\u5A18\u5DF2\u5C31\u4F4D\uFF0C\u4ECA\u5929\u4E5F\u4E00\u8D77\u6572\u51FA\u597D\u4EE3\u7801\u55B5~ [emote:happy]",fx:"stars"}),roast_dev:Object.freeze({text:"\u6BD2\u820C\u642D\u5B50\u4E0A\u7EBF\uFF1A\u5148\u770B\u8FB9\u754C\u6761\u4EF6\u548C\u65E5\u5FD7\uFF0C\u522B\u5199\u7384\u5B66\u4EE3\u7801\u3002[emote:bolt]",fx:"bolt"}),gentle_senpai:Object.freeze({text:"\u6E29\u67D4\u5B66\u59D0\u6A21\u5F0F\u5F00\u597D\u5566\uFF0C\u7D2F\u4E86\u5C31\u6B47\u53E3\u6C14\uFF0C\u6211\u4EEC\u6162\u6162\u63A8\u8FDB~ [emote:love]",fx:"hearts"}),tsundere:Object.freeze({text:"\u54FC\uFF0C\u624D\u4E0D\u662F\u7279\u5730\u966A\u4F60\u6539 Bug \u5462\uFF0C\u53EF\u522B\u5199\u592A\u6162\u4E86\uFF01[emote:grumpy]",fx:"bolt"}),genki:Object.freeze({text:"\u5143\u6C14\u6EE1\u683C\uFF01\u4F60\u6572\u4E0B\u7684\u6BCF\u4E00\u884C\u90FD\u95EA\u95EA\u53D1\u5149\uFF0C\u51B2\u5440\uFF01[emote:happy]",fx:"stars"}),concise:Object.freeze({text:"\u5DF2\u5207\u81F3\u7B80\u6D01\u52A9\u624B\u6A21\u5F0F\uFF0C\u805A\u7126\u7ED3\u8BBA\u4E0E\u884C\u52A8\u3002[emote:thinking]",fx:"stars"})});function ji(e){let t=String(e||"catgirl").trim().toLowerCase();return Gs[t]||{text:"\u4EBA\u8BBE\u5DF2\u5207\u6362\u5B8C\u6210\uFF0C\u7EE7\u7EED\u966A\u4F60\u5199\u4EE3\u7801~ [emote:happy]",fx:"stars"}}var Ws=Object.freeze({happy:"happy",\u5F00\u5FC3:"happy",\u559C:"happy",\u597D\u8036:"happy",love:"love",\u7231\u5FC3:"love",\u8D34\u8D34:"love",heart:"love",thinking:"thinking",\u601D\u8003:"thinking",\u60F3:"thinking",sleepy:"sleepy",\u56F0:"sleepy",\u6253\u76F9:"sleepy",zzz:"sleepy",grumpy:"grumpy",\u50B2\u5A07:"grumpy",\u54FC:"grumpy",\u4E0D\u6EE1:"grumpy",bolt:"bolt",\u95EA\u7535:"bolt",\u9707\u60CA:"bolt",\u60CA:"bolt",thumbs_up:"thumbs_up",\u70B9\u8D5E:"thumbs_up",\u8D5E:"thumbs_up",666:"thumbs_up"}),Di=Object.freeze({happy:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#fde047" stroke="#713f12" stroke-width="1.4"/><path d="M6.3 8.8 C6.8 7.5, 8.2 7.5, 8.7 8.8 M11.3 8.8 C11.8 7.5, 13.2 7.5, 13.7 8.8" stroke="#713f12" stroke-width="1.5" stroke-linecap="round"/><path d="M6.8 12.2 C8 14.3, 12 14.3, 13.2 12.2" stroke="#713f12" stroke-width="1.5" stroke-linecap="round"/></svg>',love:'<svg viewBox="0 0 20 20" fill="none"><path d="M10 16.8 C4.5 13, 2.5 9.6, 2.5 6.8 C2.5 4.4, 4.4 2.8, 6.6 2.8 C8.1 2.8, 9.3 3.6, 10 4.8 C10.7 3.6, 11.9 2.8, 13.4 2.8 C15.6 2.8, 17.5 4.4, 17.5 6.8 C17.5 9.6, 15.5 13, 10 16.8 Z" fill="#f472b6" stroke="#831843" stroke-width="1.3"/></svg>',thinking:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#bae6fd" stroke="#0c4a6e" stroke-width="1.4"/><circle cx="7.4" cy="8.4" r="1.2" fill="#0c4a6e"/><circle cx="12.6" cy="8.4" r="1.2" fill="#0c4a6e"/><path d="M7.5 13.2 L12.5 12.4" stroke="#0c4a6e" stroke-width="1.5" stroke-linecap="round"/></svg>',sleepy:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#ddd6fe" stroke="#4c1d95" stroke-width="1.4"/><path d="M6 9.5 H8.8 M11.2 9.5 H14" stroke="#4c1d95" stroke-width="1.5" stroke-linecap="round"/><circle cx="10" cy="13.2" r="1.3" fill="#4c1d95"/></svg>',grumpy:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#fecdd3" stroke="#881337" stroke-width="1.4"/><path d="M6.2 7.4 L8.8 8.8 M13.8 7.4 L11.2 8.8" stroke="#881337" stroke-width="1.5" stroke-linecap="round"/><path d="M7.2 13.6 C8.5 12.2, 11.5 12.2, 12.8 13.6" stroke="#881337" stroke-width="1.5" stroke-linecap="round"/></svg>',bolt:'<svg viewBox="0 0 20 20" fill="none"><path d="M11.6 2 L4.2 11.2 H9.6 L8.4 18 L15.8 8.8 H10.4 Z" fill="#fbbf24" stroke="#78350f" stroke-width="1.3" stroke-linejoin="round"/></svg>',thumbs_up:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#bbf7d0" stroke="#14532d" stroke-width="1.4"/><path d="M6.4 10.4 L8.9 12.8 L13.8 7.4" stroke="#14532d" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'}),qi=/\[(?:emote|表情包|贴纸)\s*[:：]\s*([^\[\]\r\n]{1,20})\]/gi,Vs=/(```[\s\S]*?```|`[^`\r\n]+`)/g;function Zs(e){let t=String(e||"").trim().toLowerCase().replace(/[-\s]+/g,"_");return Ws[t]||""}function Ks(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Hi(e,{escHtml:t=Ks}={}){let a=String(e||"");return a?a.split(Vs).map((r,i)=>{if(i%2===1)return t(r);let o="",p=0;qi.lastIndex=0;let h;for(;(h=qi.exec(r))!==null;){let l=Zs(h[1]);!l||!Di[l]||(o+=t(r.slice(p,h.index)),o+=`<span class="gp-inline-emote" data-emote="${l}" aria-hidden="true">${Di[l]}</span>`,p=h.index+h[0].length)}return o+=t(r.slice(p)),o}).join(""):""}function Yi(e,t="stars"){if(!e||typeof document>"u"||!t||t==="none")return 0;let a=t==="hearts"?["\u2665","\u2726"]:t==="bolt"?["\u26A1","\u2726"]:["\u2726","\u2727"],n=4;for(let r=0;r<n;r+=1){let i=document.createElement("span");i.className=`gp-fx-particle gp-fx-${t}`,i.setAttribute("aria-hidden","true");let o=Math.round((r-1.5)*14+(Math.random()-.5)*8),p=-Math.round(18+Math.random()*14);i.style.setProperty("--fx-dx",`${o}px`),i.style.setProperty("--fx-dy",`${p}px`),i.style.left=`calc(50% + ${Math.round((r-1.5)*10)}px)`,i.textContent=a[r%a.length],e.appendChild(i),setTimeout(()=>{try{i.remove()}catch{}},920)}return n}var Ui=`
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
`;var Js='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.4 8a5.4 5.4 0 1 1-1.35-3.6"/><path d="M13.4 3.4v2.9h-2.9"/></svg>',Qs='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h10M3 11h10M8 1.8v3.2M6.2 3.4L8 5.2l1.8-1.8M8 14.2V11M6.2 12.6L8 10.8l1.8 1.8"/></svg>',el='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.2 4.2L2.4 7l2.8 2.8"/><path d="M2.6 7h6.7a3.8 3.8 0 1 1 0 7.6H7"/></svg>',tl='<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 2.5h5l-1 4 2 2v1H4.5v-1l2-2-1-4zM8 9.5V14"/></svg>',al='<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4.5h10M6 4.5V3h4v1.5M5 4.5l.6 8.5h4.8l.6-8.5"/></svg>',nl='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="7" cy="7" r="4.4"/><path d="M10.4 10.4L13.8 13.8"/></svg>',rl='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" aria-hidden="true"><path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6"/></svg>',il='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="5.8"/><path d="M8 7.3v3.5"/><circle cx="8" cy="5.2" r="0.7" fill="currentColor" stroke="none"/></svg>',ol='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M8 3.2v9.6M3.2 8h9.6"/></svg>',sl='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.2l6 11H2l6-11z"/><path d="M8 6.4v3.2"/><circle cx="8" cy="11.3" r="0.65" fill="currentColor" stroke="none"/></svg>',Na={tools:"#8ab4f8",replies:"#c58af9",system:"#81c995",summary:"#fdd663",user:"#f28b82"};function et(e){let t=Math.max(0,Math.round(Number(e)||0));return t>=1e3?`${(t/1e3).toFixed(t>=1e5?0:1)}K`:String(t)}function ll(e){let t=Math.round(Number(e)||0);if(t===0)return"";let a=t>0?"+":"-",n=Math.abs(t);return n>=1e3?`${a}${(n/1e3).toFixed(1)}K`:`${a}${n}`}function Tn(e){if(!e)return"";let t=Date.parse(e);if(!Number.isFinite(t))return"";let a=Math.max(0,Math.round((t-Date.now())/6e4));if(a<60)return`${a}m \u540E\u91CD\u7F6E`;let n=Math.floor(a/60),r=a%60;return n<24?r?`${n}h ${r}m \u540E\u91CD\u7F6E`:`${n}h \u540E\u91CD\u7F6E`:`${Math.floor(n/24)}d ${n%24}h \u540E\u91CD\u7F6E`}function Xi(e){if(!e)return"";let t=Date.parse(e);if(!Number.isFinite(t))return"";let a=Math.max(0,Math.round((t-Date.now())/6e4));if(a<60)return`${a}m`;let n=Math.floor(a/60),r=a%60;return n<24?r?`${n}h${r}m`:`${n}h`:`${Math.floor(n/24)}d${n%24}h`}function pl(e){let t=String(e||"").trim();return t?t.replace(/[_-]+/g," ").replace(/\b([a-z])/g,a=>a.toUpperCase()):""}function cl(e){let t=Number(e);return!Number.isFinite(t)||t<=0?"":t<1e3?`${Math.round(t)}ms`:`${(t/1e3).toFixed(1)}s`}function Gi(e){return e>=75?"#f28b82":e>=45?"#fdd663":"#81c995"}function Ln(e){return e<=15?"#f28b82":e<=40?"#fdd663":"#81c995"}function Cn(e,t,a=14,n=2.1){let r=Math.max(0,Math.min(100,Number(e)||0)),i=5.6,o=2*Math.PI*i,p=r>0?Math.max(4,r):0,h=o*(1-p/100);return`<svg viewBox="0 0 16 16" width="${a}" height="${a}" class="gp-mp-ring-svg" aria-hidden="true"><circle cx="8" cy="8" r="${i}" fill="none" stroke="var(--gp-mp-track)" stroke-width="${n}"/><circle cx="8" cy="8" r="${i}" fill="none" stroke="${t}" stroke-width="${n}" stroke-linecap="round" stroke-dasharray="${o.toFixed(1)}" stroke-dashoffset="${h.toFixed(1)}" transform="rotate(-90 8 8)"/></svg>`}var Wi=`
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
`;function Vi({dock:e,sendCmd:t,esc:a,getConversationId:n}){let r=document.createElement("div");r.className="gp-meter-wrap",r.setAttribute("data-gp-meter-live","1"),r.setAttribute("data-ag-no-i18n",""),r.setAttribute("data-ag-owned","1"),r.setAttribute("data-prism-ignore","1"),r.addEventListener("pointerdown",O=>O.stopPropagation()),r.addEventListener("click",O=>O.stopPropagation());let i=document.createElement("button");i.type="button",i.className="gp-meter-pill",i.setAttribute("aria-haspopup","dialog"),i.setAttribute("aria-expanded","false"),i.innerHTML=`${Cn(0,"#81c995",14,2.1)}<span class="gp-mp-pill-tok">0</span>`;let o=document.createElement("div");o.className="gp-meter-pop",o.setAttribute("role","dialog"),o.setAttribute("aria-label","\u4E0A\u4E0B\u6587\u4E0E\u914D\u989D\u4EEA\u8868\u76D8"),o.innerHTML=`
    <div class="gp-mp-head">
      <div class="gp-mp-tabs" role="tablist">
        <button type="button" role="tab" class="gp-mp-tab is-active" data-mp-tab="meter" aria-selected="true">\u4E0A\u4E0B\u6587</button>
        <button type="button" role="tab" class="gp-mp-tab" data-mp-tab="notes" aria-selected="false">\u7B14\u8BB0</button>
        <button type="button" role="tab" class="gp-mp-tab" data-mp-tab="search" aria-selected="false">\u641C\u7D22</button>
      </div>
      <div class="gp-mp-head-acts">
        <button type="button" class="gp-mp-iconbtn" data-mp-refresh title="\u5237\u65B0\u989D\u5EA6\u4E0E\u4E0A\u4E0B\u6587" aria-label="\u5237\u65B0">${Js}</button>
        <button type="button" class="gp-mp-iconbtn" data-mp-close title="\u5173\u95ED (Esc)" aria-label="\u5173\u95ED">${rl}</button>
      </div>
    </div>
    <div class="gp-mp-body" data-mp-body></div>
  `,r.appendChild(i),r.appendChild(o),e.appendChild(r);let p=!1,h="meter",l={conversationId:"",tokens:0,maxTokens:512e3,pct:0,deltaTokens:0,hasDelta:!1,hasData:!1,breakdown:{system:0,summary:0,tools:0,replies:0,user:0},activeQuotaGroup:"",modelName:"",cacheHitPct:null,lastTurnTtftMs:null,lastTurnTps:null,checkpointCount:0,compactions:[],totalSavedTokens:0,canUndo:!1,lsConnected:!1,autoCompactEnabled:!1,autoCompactThreshold:2e5,defaultAutoCompactEnabled:!1,defaultAutoCompactThreshold:2e5,lastAutoCompactError:null,quota:{available:!1,gemini:null,other:null}},u=[],c="",d=null,v="",f="all",g=[],b=0,y=null,s="",m=0,w=o.querySelector("[data-mp-body]");function x(){try{let O=typeof n=="function"?String(n()||"").trim():"";if(O)return O}catch{}return l.conversationId||""}function S(O){try{if(O&&O.nodeType===1)return r.parentElement!==O&&O.appendChild(r),r.classList.add("is-host-top"),!0}catch{}return e&&r.parentElement!==e&&e.appendChild(r),r.classList.remove("is-host-top"),!1}function z(O){if(p=!!O,o.classList.toggle("is-open",p),i.setAttribute("aria-expanded",p?"true":"false"),p){if(o.style.left="",o.style.right="",r.classList.contains("is-host-top"))try{let G=i.getBoundingClientRect(),E=G.left+344-(window.innerWidth-12);E>0&&(o.style.left=`${-Math.min(E,G.left-12)}px`)}catch{}let K=x();t({type:"meterRefresh",conversationId:K}),h==="notes"&&K&&t({type:"meterNotesGet",conversationId:K}),H()}}function U(O){s=O||"";let K=w.querySelector("[data-mp-toast]");K&&(K.textContent=s)}function oe(){let O=Math.max(0,Math.min(100,Number(l.pct)||0)),K=Gi(O),G=l.quota||{},E="",Z=G.gemini?.fiveHour,J=G.other?.fiveHour,V=l.activeQuotaGroup||"";if(G.available&&(Z||J)){let ce=[];if(Z){let j=Ln(Z.pct),T=V==="gemini"||!V?"gp-mp-qchip is-active":"gp-mp-qchip";ce.push(`<span class="${T}" title="Gemini 5\u5C0F\u65F6\u5269\u4F59\u989D\u5EA6: ${Z.pct}% ${a(Tn(Z.resetTime))}"><span class="gp-mp-qdot" style="background:${j}"></span><span class="gp-mp-qkey">G</span><span class="gp-mp-qpct">${Z.pct}%</span></span>`)}if(J){let j=Ln(J.pct),T=V==="other"?"gp-mp-qchip is-active":"gp-mp-qchip";ce.push(`<span class="${T}" title="Other 5\u5C0F\u65F6\u5269\u4F59\u989D\u5EA6: ${J.pct}% ${a(Tn(J.resetTime))}"><span class="gp-mp-qdot" style="background:${j}"></span><span class="gp-mp-qkey">O</span><span class="gp-mp-qpct">${J.pct}%</span></span>`)}E=`<span class="gp-mp-quotas">${ce.join("")}</span>`}let ae=l.breakdown||{},se=G.available&&(Z||J)?`
5h \u5269\u4F59\u989D\u5EA6: ${Z?`Gemini ${Z.pct}%`:""}${Z&&J?" \xB7 ":""}${J?`Other ${J.pct}%`:""}`:"";i.title=`\u4E0A\u4E0B\u6587 ${et(l.tokens)} / 512K (${O}%)
\u5DE5\u5177 ${et(ae.tools)} \xB7 \u56DE\u590D ${et(ae.replies)} \xB7 \u7CFB\u7EDF ${et(ae.system)} \xB7 \u6458\u8981 ${et(ae.summary)} \xB7 \u7528\u6237 ${et(ae.user)}${se}`,i.setAttribute("aria-label",`\u4E0A\u4E0B\u6587\u5DF2\u7528 ${et(l.tokens)} (${O}%)${Z?`\uFF0CGemini 5\u5C0F\u65F6\u989D\u5EA6 ${Z.pct}%`:""}${J?`\uFF0COther 5\u5C0F\u65F6\u989D\u5EA6 ${J.pct}%`:""}`),i.innerHTML=`${Cn(O,K,14,2.1)}<span class="gp-mp-pill-tok">${et(l.tokens)}</span>${E}`}function N(O,K,G){if(!K)return`<div class="gp-mp-qcard"><div class="gp-mp-qtitle"><span>${a(O)}</span><span style="color:var(--gp-mp-fg-subtle)">--</span></div><div style="font-size:11px;color:var(--gp-mp-fg-subtle)">\u6682\u65E0\u6570\u636E</div></div>`;let E=[];if(K.fiveHour){let Z=Xi(K.fiveHour.resetTime);E.push(`<span class="gp-mp-qring" title="5\u5C0F\u65F6\u989D\u5EA6 \xB7 ${a(Tn(K.fiveHour.resetTime))}"><span class="gp-mp-qring-l">${Cn(K.fiveHour.pct,Ln(K.fiveHour.pct),16,2.2)}<span><span class="gp-mp-qlbl">5h</span> ${K.fiveHour.pct}%</span></span>${Z?`<span class="gp-mp-qreset">${a(Z)}</span>`:""}</span>`)}if(K.weekly){let Z=Xi(K.weekly.resetTime);E.push(`<span class="gp-mp-qring" title="\u5468\u989D\u5EA6 \xB7 ${a(Tn(K.weekly.resetTime))}"><span class="gp-mp-qring-l">${Cn(K.weekly.pct,Ln(K.weekly.pct),16,2.2)}<span><span class="gp-mp-qlbl">W</span> ${K.weekly.pct}%</span></span>${Z?`<span class="gp-mp-qreset">${a(Z)}</span>`:""}</span>`)}return`<div class="gp-mp-qcard${G?" is-active":""}"><div class="gp-mp-qtitle"><span>${a(O)}</span>${G?'<span class="gp-mp-qbadge">\u5F53\u524D</span>':""}</div><div class="gp-mp-qrings">${E.join("")}</div></div>`}function Q(){let O=Math.max(0,Math.min(100,Number(l.pct)||0)),K=Gi(O),G=Number(l.maxTokens)||512e3,E=l.breakdown||{},Z=Number(l.autoCompactThreshold)||2e5,J=Math.max(2,Math.min(98,Math.round(Z/G*100))),V=l.quota||{},ae=l.hasDelta?ll(l.deltaTokens):"",se=["tools","replies","system","summary","user"],ce=se.reduce((ve,We)=>ve+Math.max(0,Number(E[We])||0),0),j="";if(ce>0&&O>0){let ve=Math.max(O,1.5);j=se.map(We=>{let Ee=Math.max(0,Number(E[We])||0);return Ee?`<div class="gp-mp-bar-seg" style="width:${(Ee/ce*ve).toFixed(2)}%;background:${Na[We]}"></div>`:""}).join("")}else O>0&&(j=`<div class="gp-mp-bar-seg" style="width:${O}%;background:${K}"></div>`);let T=pl(l.modelName),_=[];typeof l.cacheHitPct=="number"&&Number.isFinite(l.cacheHitPct)&&_.push(`<span class="gp-mp-tel-item">\u7F13\u5B58 <span class="gp-mp-tel-val">${l.cacheHitPct}%</span></span>`);let B=cl(l.lastTurnTtftMs);B&&_.push(`<span class="gp-mp-tel-item">\u9996\u5B57 <span class="gp-mp-tel-val">${B}</span></span>`),typeof l.lastTurnTps=="number"&&Number.isFinite(l.lastTurnTps)&&l.lastTurnTps>0&&_.push(`<span class="gp-mp-tel-item gp-mp-tel-val">${l.lastTurnTps} tok/s</span>`);let R=T||_.length?`<div class="gp-mp-telemetry"><div class="gp-mp-tel-row">${T?`<span class="gp-mp-tel-model" title="${a(l.modelName)}">${a(T)}</span>`:"<span></span>"}${_.length?`<span class="gp-mp-tel-metrics">${_.join("")}</span>`:""}</div></div>`:"",q=l.lastAutoCompactError,A=q&&q.error?`<div class="gp-mp-alert"><span class="gp-mp-alert-l">${sl}<span class="gp-mp-alert-txt">\u81EA\u52A8\u538B\u7F29\u5931\u8D25\uFF1A${a(q.error)}</span></span><button type="button" class="gp-mp-alert-btn" data-mp-retry-compact ${l.lsConnected?"":"disabled"}>\u91CD\u8BD5</button></div>`:"",k=Array.isArray(l.compactions)?l.compactions:[],Y=Number(l.totalSavedTokens)||0,te=k.length?`<details class="gp-mp-history"><summary><span>\u538B\u7F29\u8BB0\u5F55 (${k.length})</span><span class="gp-mp-history-sum">\u7D2F\u8BA1\u7701 ${et(Y)}</span></summary><div class="gp-mp-history-list">${k.slice(0,5).map(ve=>`<div class="gp-mp-hrow"><span>${et(ve.beforeTokens)} \u2192 ${et(ve.afterTokens)}</span><span class="gp-mp-hsaved">\u7701 ${et(ve.savedTokens)}</span></div>`).join("")}</div></details>`:"",C=!!l.defaultAutoCompactEnabled,P=Number(l.defaultAutoCompactThreshold)||2e5,ee=C&&Z!==P,ie=l.lsConnected?"":`<div class="gp-mp-hint">${il}<span>\u91CD\u542F\u4E00\u6B21 Antigravity \u540E\u5C06\u6FC0\u6D3B\u5B9E\u65F6\u6A21\u578B\u989D\u5EA6\u73AF\u4E0E\u4E00\u952E\u538B\u7F29 / \u64A4\u9500\u3002</span></div>`;w.innerHTML=`
      <div class="gp-mp-bigrow">
        <span class="gp-mp-bigtok-wrap">
          <span class="gp-mp-bigtok">${et(l.tokens)}</span>
          <span class="gp-mp-cap">/ ${et(G)}</span>
        </span>
        <span class="gp-mp-meta-right">
          ${ae?`<span class="gp-mp-delta">${ae} \u672C\u8F6E</span>`:""}
          <span class="gp-mp-pct-chip" style="color:${K}">${O}%</span>
        </span>
      </div>
      <div class="gp-mp-bar">
        ${j}
        ${l.autoCompactEnabled?`<div class="gp-mp-bar-pin" style="left:${J}%" title="\u81EA\u52A8\u538B\u7F29\u9608\u503C ${et(Z)}"></div>`:""}
      </div>
      ${R}
      <div class="gp-mp-legend">
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${Na.tools}"></span>\u5DE5\u5177\u4E0E\u6587\u4EF6</span><span class="gp-mp-leg-v">${et(E.tools)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${Na.replies}"></span>\u6A21\u578B\u56DE\u590D</span><span class="gp-mp-leg-v">${et(E.replies)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${Na.system}"></span>\u7CFB\u7EDF\u4E0A\u4E0B\u6587</span><span class="gp-mp-leg-v">${et(E.system)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${Na.summary}"></span>\u538B\u7F29\u6458\u8981</span><span class="gp-mp-leg-v">${et(E.summary)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${Na.user}"></span>\u7528\u6237\u8F93\u5165</span><span class="gp-mp-leg-v">${et(E.user)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:var(--gp-mp-fg-subtle)"></span>\u5DF2\u538B\u7F29\u6B21\u6570</span><span class="gp-mp-leg-v">${Number(l.checkpointCount)||0}</span></div>
      </div>
      ${A}
      ${ie}
      ${te}
      ${V.available?`<div class="gp-mp-quota">${N("Gemini",V.gemini,l.activeQuotaGroup==="gemini")}${N("Other",V.other,l.activeQuotaGroup==="other")}</div>`:""}
      <div class="gp-mp-actions">
        <button type="button" class="gp-mp-btn" data-mp-compact ${l.lsConnected?"":"disabled"}>${Qs}<span>\u7ACB\u5373\u538B\u7F29</span></button>
        <button type="button" class="gp-mp-btn is-secondary" data-mp-undo ${l.lsConnected&&l.canUndo?"":"disabled"}>${el}<span>\u64A4\u9500\u538B\u7F29</span></button>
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
          <input class="gp-mp-range" type="range" min="10000" max="500000" step="10000" value="${Z}" data-mp-th-range aria-label="\u81EA\u52A8\u538B\u7F29\u9608\u503C"/>
          <span class="gp-mp-th-val" data-mp-th-val>${et(Z)}</span>
        </div>
        <div class="gp-mp-default-row">
          <span class="gp-mp-def-left">
            <span>\u65B0\u5BF9\u8BDD\u9ED8\u8BA4\u5F00\u542F${C?` (${et(P)})`:""}</span>
            ${ee?'<button type="button" class="gp-mp-def-btn" data-mp-set-default-th>\u8BBE\u4E3A\u9ED8\u8BA4</button>':""}
          </span>
          <label class="gp-mp-switch" aria-label="\u65B0\u5BF9\u8BDD\u9ED8\u8BA4\u5F00\u542F\u81EA\u52A8\u538B\u7F29">
            <input type="checkbox" data-mp-default-auto-chk ${C?"checked":""}/>
            <span class="gp-mp-switch-track"></span>
          </label>
        </div>
      </div>
      ${s?`<div class="gp-mp-toast" data-mp-toast>${a(s)}</div>`:'<div class="gp-mp-toast" data-mp-toast style="display:none"></div>'}
    `,w.querySelector("[data-mp-compact]")?.addEventListener("click",()=>{let ve=w.querySelector("[data-mp-toast]");ve&&(ve.style.display=""),U("\u6B63\u5728\u53D1\u9001\u538B\u7F29\u6307\u4EE4..."),t({type:"meterCompact",conversationId:x()})}),w.querySelector("[data-mp-retry-compact]")?.addEventListener("click",()=>{let ve=w.querySelector("[data-mp-toast]");ve&&(ve.style.display=""),U("\u6B63\u5728\u91CD\u8BD5\u538B\u7F29..."),t({type:"meterCompact",conversationId:x()})}),w.querySelector("[data-mp-undo]")?.addEventListener("click",()=>{let ve=w.querySelector("[data-mp-toast]");ve&&(ve.style.display=""),U("\u6B63\u5728\u64A4\u9500\u4E0A\u6B21\u538B\u7F29..."),t({type:"meterUndoCompact",conversationId:x()})});let pe=w.querySelector("[data-mp-auto-chk]"),be=w.querySelector("[data-mp-default-auto-chk]"),ye=w.querySelector("[data-mp-th-range]"),xe=w.querySelector("[data-mp-th-val]");pe?.addEventListener("change",()=>{l.autoCompactEnabled=!!pe.checked,t({type:"meterConfig",conversationId:x(),autoCompactEnabled:l.autoCompactEnabled,autoCompactThreshold:l.autoCompactThreshold}),Q()}),be?.addEventListener("change",()=>{let ve=!!be.checked;l.defaultAutoCompactEnabled=ve,ve&&(l.defaultAutoCompactThreshold=l.autoCompactThreshold),t({type:"meterConfig",scope:"default",conversationId:x(),autoCompactEnabled:ve,autoCompactThreshold:l.autoCompactThreshold}),Q()}),w.querySelector("[data-mp-set-default-th]")?.addEventListener("click",()=>{l.defaultAutoCompactEnabled=!0,l.defaultAutoCompactThreshold=l.autoCompactThreshold,t({type:"meterConfig",scope:"default",conversationId:x(),autoCompactEnabled:!0,autoCompactThreshold:l.autoCompactThreshold}),Q()}),ye?.addEventListener("input",()=>{let ve=Number(ye.value)||2e5;l.autoCompactThreshold=ve,xe&&(xe.textContent=et(ve))}),ye?.addEventListener("change",()=>{let ve=Number(ye.value)||2e5;l.autoCompactThreshold=ve,t({type:"meterConfig",conversationId:x(),autoCompactEnabled:l.autoCompactEnabled,autoCompactThreshold:ve})})}function L(){d&&clearTimeout(d),d=setTimeout(()=>{d=null,t({type:"meterNotesSave",conversationId:x(),cards:u})},450)}function I(){let O=[...u].sort((G,E)=>(E.pinned?1:0)-(G.pinned?1:0)),K=O.length?O.map(G=>`
          <div class="gp-mp-note-card${G.pinned?" is-pinned":""}" data-note-id="${a(G.id)}">
            <div class="gp-mp-note-bar">
              <button type="button" class="gp-mp-iconbtn" data-note-pin="${a(G.id)}" title="${G.pinned?"\u53D6\u6D88\u7F6E\u9876":"\u7F6E\u9876"}">${tl}</button>
              <button type="button" class="gp-mp-iconbtn" data-note-del="${a(G.id)}" title="\u5220\u9664">${al}</button>
            </div>
            <textarea class="gp-mp-note-ta" data-note-ta="${a(G.id)}" placeholder="\u8BB0\u5F55\u5F53\u524D\u5BF9\u8BDD\u8981\u70B9\uFF0C\u81EA\u52A8\u4FDD\u5B58...">${a(G.text||"")}</textarea>
          </div>
        `).join(""):'<div class="gp-mp-empty">\u5F53\u524D\u5BF9\u8BDD\u8FD8\u6CA1\u6709\u7B14\u8BB0\uFF0C\u70B9\u53F3\u4E0A\u89D2\u65B0\u5EFA\u4E00\u6761</div>';w.innerHTML=`
      <div class="gp-mp-note-head">
        <span style="font-size:11.5px;color:var(--gp-mp-fg-muted)">\u6309\u5F53\u524D\u5BF9\u8BDD\u81EA\u52A8\u4FDD\u5B58</span>
        <button type="button" class="gp-mp-btn" style="flex:0 0 auto;height:28px;padding:0 12px" data-note-add>${ol}<span>\u65B0\u5EFA\u7B14\u8BB0</span></button>
      </div>
      ${K}
    `,w.querySelector("[data-note-add]")?.addEventListener("click",()=>{u.unshift({id:`n_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,text:"",pinned:!1,updatedAt:Date.now()}),I(),L(),w.querySelector("textarea")?.focus()}),w.querySelectorAll("[data-note-pin]").forEach(G=>{G.addEventListener("click",()=>{let E=G.getAttribute("data-note-pin"),Z=u.find(J=>J.id===E);Z&&(Z.pinned=!Z.pinned,Z.updatedAt=Date.now(),I(),L())})}),w.querySelectorAll("[data-note-del]").forEach(G=>{G.addEventListener("click",()=>{let E=G.getAttribute("data-note-del");u=u.filter(Z=>Z.id!==E),I(),L()})}),w.querySelectorAll("[data-note-ta]").forEach(G=>{G.addEventListener("input",()=>{let E=G.getAttribute("data-note-ta"),Z=u.find(J=>J.id===E);Z&&(Z.text=G.value,Z.updatedAt=Date.now(),L())})})}function $(){let O=v?g.length?g.map(E=>`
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
          ${nl}
          <input type="text" class="gp-mp-search-in" data-mp-q placeholder="\u641C\u7D22\u5BF9\u8BDD\u8BB0\u5F55\u4E0E\u7B14\u8BB0..." value="${a(v)}"/>
        </div>
        <button type="button" class="gp-mp-scope-btn" data-mp-scope>${f==="current"?"\u5F53\u524D\u5BF9\u8BDD":"\u5168\u90E8\u5BF9\u8BDD"}</button>
      </div>
      <div>${O}</div>
    `;let K=w.querySelector("[data-mp-q]"),G=()=>{y&&clearTimeout(y),y=setTimeout(()=>{if(y=null,!v.trim()){g=[],$();return}t({type:"meterSearch",query:v,scope:f,conversationId:x()})},220)};K?.addEventListener("input",()=>{v=K.value,G()}),w.querySelector("[data-mp-scope]")?.addEventListener("click",()=>{f=f==="all"?"current":"all",$(),v.trim()&&G()})}function H(){p&&(h==="meter"?Q():h==="notes"?I():$())}function M(O){h=O,o.querySelectorAll("[data-mp-tab]").forEach(G=>{let E=G.getAttribute("data-mp-tab")===O;G.classList.toggle("is-active",E),G.setAttribute("aria-selected",E?"true":"false")});let K=x();O==="notes"&&K&&c!==K&&(c=K,t({type:"meterNotesGet",conversationId:K})),H()}i.addEventListener("click",()=>z(!p)),o.querySelectorAll("[data-mp-tab]").forEach(O=>{O.addEventListener("click",()=>M(O.getAttribute("data-mp-tab")||"meter"))}),o.querySelector("[data-mp-refresh]")?.addEventListener("click",()=>{let O=w.querySelector("[data-mp-toast]");O&&(O.style.display=""),U("\u6B63\u5728\u5237\u65B0..."),t({type:"meterRefresh",forceQuota:!0,conversationId:x()})}),o.querySelector("[data-mp-close]")?.addEventListener("click",()=>z(!1));let W=O=>{p&&!r.contains(O.target)&&z(!1)},X=O=>{p&&O.key==="Escape"&&!O.isComposing&&(O.preventDefault(),z(!1),i.focus())};return document.addEventListener("click",W),document.addEventListener("keydown",X),{el:r,attachToAnchor:S,update(O){if(!O||typeof O!="object")return;let K=typeof n=="function"?String(n()||"").trim():"";if(K&&O.conversationId&&O.conversationId!==K){let E=Date.now();E-m>1200&&(m=E,t({type:"meterRefresh",conversationId:K}));return}let G=O.conversationId&&O.conversationId!==l.conversationId;l={...l,...O},oe(),G&&(c="",p&&h==="notes"&&(c=l.conversationId,t({type:"meterNotesGet",conversationId:l.conversationId}))),p&&h==="meter"&&Q()},handleEvent(O){if(!O||typeof O!="object")return!1;if(O.type==="meterNotes")return u=Array.isArray(O.cards)?O.cards:[],O.conversationId&&(c=O.conversationId),p&&h==="notes"&&I(),!0;if(O.type==="meterSearch"){if(g=Array.isArray(O.results)?O.results:[],b=Number(O.scannedChats)||0,p&&h==="search"){let K=document.activeElement?.matches?.("[data-mp-q]");if($(),K){let G=w.querySelector("[data-mp-q]");G&&(G.focus(),G.setSelectionRange(G.value.length,G.value.length))}}return!0}if(O.type==="meterActionResult"){let K=w.querySelector("[data-mp-toast]");return K&&(K.style.display=""),O.ok?U(O.action==="undo"?"\u5DF2\u64A4\u9500\u4E0A\u6B21\u538B\u7F29":"\u5DF2\u53D1\u9001 /compact \u538B\u7F29\u6307\u4EE4"):U(O.error||"\u64CD\u4F5C\u5931\u8D25"),!0}return!1},close(){z(!1)},destroy(){document.removeEventListener("click",W),document.removeEventListener("keydown",X),d&&clearTimeout(d),y&&clearTimeout(y);try{r.remove()}catch{}}}}var _n="ag-gemini-pet-composer-css",Zi=`
${Ti}
${Ri}
${Ii}
${Ui}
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
${yi}
${Wi}
`;var ia="ag-gemini-pet-settings-sec",dl=new Set(["Appearance","\u5916\u89C2","\u5916\u89C0","\u5916\u89B3","General","\u901A\u7528","\u4E00\u822C"]);function yr(){let e=Array.from(document.querySelectorAll('[data-testid="agent-input-box"] .surface-composer-card')).filter(n=>!n.closest('[data-testid="subagent-tab-conversation"]')),t=e.find(n=>n.offsetWidth>0&&n.offsetHeight>0);if(t||e[0])return t||e[0];let a=Array.from(document.querySelectorAll('[data-testid="agent-input-box"]')).filter(n=>!n.closest('[data-testid="subagent-tab-conversation"]'));return a.find(n=>n.offsetWidth>0&&n.offsetHeight>0)||a[0]||null}function vr(e){return e?e.closest('[data-testid="agent-input-box"]')||e:null}function Da(){return!!document.querySelector('[role="dialog"]')}function Ji(){let e=null;for(let n of document.querySelectorAll('[role="dialog"] h2'))if(dl.has((n.textContent||"").trim())&&(e=n.closest("div.p-6")||n.parentElement?.parentElement,e))break;if(!e)return null;let t=Array.from(e.querySelectorAll("div.space-y-2")).filter(n=>!n.id.startsWith("ag-cs-")&&n.id!==ia&&!n.parentElement?.closest("div.space-y-2")),a=t[t.length-1];return{panel:e,mountParent:a?.parentElement||e}}async function Qi(){try{let e=null;return typeof window.agPulseHost?.getMetrics=="function"&&(e=await window.agPulseHost.getMetrics({force:!1}).catch(()=>null)),!e&&typeof window.__agPrismMetricsBridge?.getMetrics=="function"&&(e=await window.__agPrismMetricsBridge.getMetrics({force:!1}).catch(()=>null)),e}catch{return null}}var gl=/^(Allow|Allow Once|Always Allow|Approve|Accept|Accept all|Proceed|Run|Run command|Confirm|允许|仅此次允许|始终允许|同意|批准|继续执行|运行|执行|确定|确认)(\s.*)?$/i,Ki=/^(Always Allow|始终允许)(\s.*)?$/i,ul=/^(Reject|Deny|Decline|Cancel|Skip|拒绝|取消|跳过)(\s.*)?$/i,fl=/^Cancel\s*\(Ctrl/i,hl=/^(Proceed|Proceed with plan|Approve plan|Accept plan|批准方案|同意方案|确认执行|继续执行)$/i;function Kt(e){return(e?.textContent||e?.getAttribute?.("aria-label")||e?.getAttribute?.("title")||"").replace(/\s+/g," ").trim()}function eo(e){if(!e||e.disabled||e.getAttribute?.("aria-disabled")==="true"||e.closest("#ag-gemini-pet-dock")||e.closest('[role="dialog"]')||e.closest(".agy-aux-tab")||e.closest('[data-testid="background-task-row"]'))return!1;let t=e.getBoundingClientRect();return t.width>8&&t.height>8}function xr(){try{let e=Array.from(document.querySelectorAll('button, [role="button"]')).filter(eo),t=e.filter(i=>gl.test(Kt(i))),a=e.filter(i=>{let o=Kt(i);return ul.test(o)&&!fl.test(o)}),n=new Map;for(let i of t){let o=i.parentElement,p=o?.parentElement,h=p&&p!==document.body&&p!==document.documentElement?p:null,l=(o?a.find(c=>o.contains(c)):null)||(h?a.find(c=>h.contains(c)):null);if(!l)continue;let u=n.get(l);(!u||Ki.test(Kt(u.allowBtn))&&!Ki.test(Kt(i)))&&n.set(l,{allowBtn:i,rejectBtn:l})}let r=Array.from(n.values());if(r.length===1)return{found:!0,unique:!0,allowBtn:r[0].allowBtn,rejectBtn:r[0].rejectBtn,allowLabel:Kt(r[0].allowBtn).slice(0,24),rejectLabel:Kt(r[0].rejectBtn).slice(0,24)};if(r.length>1)return{found:!0,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}catch{}return{found:!1,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}function wr(){try{let t=Array.from(document.querySelectorAll('button, [role="button"]')).filter(eo).filter(a=>hl.test(Kt(a)));if(t.length===1)return{found:!0,unique:!0,proceedBtn:t[0],proceedLabel:Kt(t[0]).slice(0,24)};if(t.length>1)return{found:!0,unique:!1,proceedBtn:null,proceedLabel:""}}catch{}return{found:!1,unique:!1,proceedBtn:null,proceedLabel:""}}function to(e,t="approval"){let a=xr(),n=null,r="not_found";if(a.found&&a.unique?n=e==="reject"?a.rejectBtn:a.allowBtn:a.found&&(r="not_unique"),!n&&t==="plan_review"&&e!=="reject"){let i=wr();i.found&&i.unique?n=i.proceedBtn:i.found&&(r="not_unique")}if(!n)return{clicked:!1,reason:r};if(n.disabled||n.getAttribute?.("aria-disabled")==="true")return{clicked:!1,reason:"disabled"};try{try{n.focus?.({preventScroll:!0})}catch{}return n.click(),{clicked:!0,label:Kt(n).slice(0,24)}}catch{return{clicked:!1,reason:"click_error"}}}function kr(){let e=xr(),t=wr(),a=0;try{let n=document.querySelectorAll('[data-testid*="approval" i], [aria-label*="Waiting" i], [aria-label*="Approval" i]');for(let r of n){let i=String(r.getAttribute("aria-label")||"");/^close\b/i.test(i)||!r.closest("#ag-gemini-pet-dock")&&r.offsetWidth>0&&r.offsetHeight>0&&(a+=1)}}catch{}return{hasFocus:typeof document.hasFocus=="function"?document.hasFocus():!0,title:document.title||"",visibleApproval:{found:e.found,unique:e.unique,allowLabel:e.allowLabel,rejectLabel:e.rejectLabel},visiblePlan:{found:t.found,unique:t.unique,proceedLabel:t.proceedLabel},sidebarPendingCount:a}}function ao(e="plan_review"){try{let t=e==="plan_review"?wr():null,a=xr(),n=e==="plan_review"&&t?.proceedBtn||a?.allowBtn||null;if(n){try{n.scrollIntoView?.({behavior:"smooth",block:"center"})}catch{}try{let o=n.style.outline,p=n.style.boxShadow;n.style.outline="2px solid #8FA2FF",n.style.boxShadow="0 0 0 4px rgba(143, 162, 255, 0.28)",setTimeout(()=>{try{n.style.outline=o,n.style.boxShadow=p}catch{}},1600)}catch{}try{n.focus?.({preventScroll:!0})}catch{}return{focused:!0,mode:"button",label:Kt(n).slice(0,24)}}let r=yr(),i=vr(r);if(i){try{i.scrollIntoView?.({behavior:"smooth",block:"end"})}catch{}let o=i.querySelector('textarea, [contenteditable="true"], input');if(o)try{o.focus?.({preventScroll:!0})}catch{}return{focused:!0,mode:"input",label:""}}}catch{}return{focused:!1,mode:"none",label:""}}function no({onHop:e}){let t=document.createElement("div");return t.className="gp-props",t.title="\u50CF\u7D20\u5C0F\u4F19\u4F34 & \u5C0F\u4ED9\u4EBA\u638C\u76C6\u683D \xB7 \u70B9\u4E00\u70B9\u4E00\u8D77\u8E66\u54D2\u55B5",t.innerHTML='<svg class="gp-pix-buddy" viewBox="0 0 18 14" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="11" height="8" fill="#d97757" /><rect x="1" y="6" width="2" height="1" fill="#d97757" /><rect x="2" y="7" width="1" height="1" fill="#d97757" /><rect x="1" y="8" width="2" height="1" fill="#d97757" /><rect x="14" y="7" width="3" height="2" fill="#d97757" /><rect x="6" y="4" width="1" height="3" fill="#18181b" /><rect x="10" y="4" width="1" height="3" fill="#18181b" /><rect x="4" y="10" width="1" height="4" fill="#d97757" /><rect x="6" y="10" width="1" height="4" fill="#d97757" /><rect x="10" y="10" width="1" height="4" fill="#d97757" /><rect x="12" y="10" width="1" height="4" fill="#d97757" /></svg><div class="gp-pix-catwrap"><svg class="gp-pix-cat" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="1" width="1" height="2" fill="#9b7ede" /><rect x="3" y="2" width="1" height="1" fill="#9b7ede" /><rect x="11" y="1" width="1" height="2" fill="#9b7ede" /><rect x="10" y="2" width="1" height="1" fill="#9b7ede" /><rect x="2" y="3" width="10" height="8" fill="#9b7ede" /><rect x="4" y="5" width="1" height="3" fill="#18181b" /><rect x="9" y="5" width="1" height="3" fill="#18181b" /><rect x="12" y="9" width="2" height="1" fill="#8b5cf6" /><rect x="13" y="4" width="1" height="5" fill="#8b5cf6" /><rect x="3" y="11" width="1" height="4" fill="#9b7ede" /><rect x="5" y="11" width="1" height="4" fill="#9b7ede" /><rect x="8" y="11" width="1" height="4" fill="#9b7ede" /><rect x="10" y="11" width="1" height="4" fill="#9b7ede" /></svg><svg class="gp-pix-cactus" viewBox="0 0 10 12" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="2" height="6" fill="#4ade80" /><rect x="5" y="3" width="1" height="5" fill="#86efac" /><rect x="1" y="4" width="1" height="3" fill="#4ade80" /><rect x="2" y="6" width="1" height="1" fill="#4ade80" /><rect x="7" y="5" width="1" height="2" fill="#22c55e" /><rect x="6" y="6" width="1" height="1" fill="#22c55e" /><rect x="1" y="8" width="8" height="1" fill="#a16207" /><rect x="2" y="9" width="6" height="2" fill="#854d0e" /><rect x="3" y="11" width="4" height="1" fill="#713f12" /></svg></div>',t.addEventListener("click",a=>{a.stopPropagation(),t.classList.remove("gp-props-hop"),t.offsetWidth,t.classList.add("gp-props-hop"),setTimeout(()=>t.classList.remove("gp-props-hop"),520),typeof e=="function"&&e()}),t}var Fn=Object.freeze({napeOrigin:"50% 8%",footOrigin:"50% 100%",stiffness:145,damping:9.5,velocityToAngleDeg:.036,maxTiltDeg:30,gravityStretchY:1.055,gravityPinchX:.968,holdSwayAmpDeg:3.6,holdSwayFreqHz:1.05,sleepEps:.02,landingDurationMs:360});function Pn(e,t,a){return Number.isFinite(e)?Math.max(t,Math.min(a,e)):t}function ro(e={}){let t={...Fn,...e},a=0,n=0,r=0;return{reset(){a=0,n=0,r=0},getState(){return{angleDeg:a,angularVelDeg:n,stretchBlend:r}},step(i,{vxPxPerSec:o=0,holding:p=!0,timeSec:h=0}={}){let l=Pn(i,.001,.05),u=Pn(o*t.velocityToAngleDeg,-t.maxTiltDeg,t.maxTiltDeg),c=p?Math.sin(h*Math.PI*2*t.holdSwayFreqHz)*t.holdSwayAmpDeg:0,d=Pn(u+c,-t.maxTiltDeg,t.maxTiltDeg),v=t.stiffness*(d-a)-t.damping*n;n+=v*l,a+=n*l,a>t.maxTiltDeg?(a=t.maxTiltDeg,n>0&&(n*=-.25)):a<-t.maxTiltDeg&&(a=-t.maxTiltDeg,n<0&&(n*=-.25));let f=p?1:0,g=Math.min(1,l*12);r+=(f-r)*g;let b=Math.min(.018,Math.abs(a)/t.maxTiltDeg*.018),y=1+(t.gravityStretchY-1+b)*r,s=1-(1-t.gravityPinchX+b*.5)*r,m=!p&&Math.abs(a)<t.sleepEps&&Math.abs(n)<t.sleepEps&&r<.01;return m?(a=0,n=0,r=0,{angleDeg:0,angularVelDeg:0,scaleX:1,scaleY:1,settled:!0}):{angleDeg:a,angularVelDeg:n,scaleX:s,scaleY:y,settled:m}}}}function io(e,t=120){let a=Pn((Number(e)||0)/Math.max(1,t),0,1),n=1-Math.pow(1-a,1.6);return{scale:Number((1-n*.58).toFixed(3)),opacity:Number((.9-n*.74).toFixed(3)),blurPx:Number((2+n*3.5).toFixed(2))}}var oo=["\u55B5\uFF01\uFF1F\u5E72\u561B\u7A81\u7136\u6233\u6211\u5440\uFF5E","\uFF08\u8033\u6735\u6296\u4E86\u6296\uFF09\u5728\u5F85\u547D\u5462\u55B5\u2726","\u8981\u6478\u5934\u8BF7\u53CC\u51FB\uFF0C\u8981\u6362\u5730\u65B9\u5C31\u62CE\u8D77\u6211\u62D6\u8D70\u55B5\uFF5E","\u266A \u5C3E\u5DF4\u501F\u4F60\u634F\u4E00\u79D2\uFF0C\u4E0D\u8BB8\u62FD\u592A\u7528\u529B\uFF01","\u4E3B\u4EBA\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8BB0\u5F97\u591A\u559D\u6C34\u55B5\u{1F4A7}"];function so({dock:e,mainEl:t,mainImgEl:a,liveRigEl:n,shadowEl:r,rigEl:i,rigTailEl:o,rigLegLEl:p,rigLegREl:h,rigBodyEl:l,toastEl:u,toastTxtEl:c,fxEl:d,sprites:v,getState:f,isAlive:g,getCustomRight:b,setCustomRight:y,getCustomLift:s,setCustomLift:m,getManualPose:w,setManualPose:x,getFlipLeft:S,setFlipLeft:z,setWalkingDir:U,getCurrentAnchor:oe,setLastActivityAt:N,getLastMainFile:Q,setLastMainFile:L,getQuotaInfo:I,render:$,setTempReaction:H,triggerHeadpat:M,onLandBounce:W,onSound:X,onInteraction:O,onAmbientPoke:K,onPokeEffect:G,onDragMotion:E,isAiActive:Z}){let J=!1,V=!1,ae=0,se=0,ce=54,j=0,T=0,_=0,B=0,R=0,q=0,A=0,k=0,Y=0,te=0,C=0,P=0,ee=ro(),ie="",pe=440,be=0,ye=null,xe=null,ve=0,We="";function Ee(){let ge=f()?.settings?.skin;return ge&&ge!=="default"?ge:"default"}function re(ge){return!1}function ue(ge){let $e=Ee();if($e!=="default"){let it="skins/"+$e+"/";return v[it+ge]||v[it+"float.webp"]||v[it+"idle.webp"]||v[ge]||v["idle.webp"]||""}return v[ge]||v["idle.webp"]||""}function Te(ge){let $e=Ee();!ge&&$e===We||(We=$e,ie="",o.src=ue("rig-tail.webp"),p.src=ue("rig-leg-l.webp"),h.src=ue("rig-leg-r.webp"),l.src=ue("rig-body.webp"))}Te(!0);function ke(ge){let $e=Ee();return $e!=="default"?!!v["skins/"+$e+"/"+ge]:!!v[ge]}function je(){return ke("grab-nape-squint.webp")?"grab-nape-squint.webp":"dangle-1.webp"}function He(){return P>=9?{key:"redhot",file:"redhot.webp",toast:"\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",fx:"\u{1F4A2}",isGrab:!1}:P>=5?{key:"dizzy",file:"dizzy.webp",toast:"\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",fx:"\u{1F4AB}",isGrab:!1}:{key:"grab_nape",file:je(),toast:"\u545C\u54C7\u54C7\u522B\u62CE\u4EBA\u5BB6\u540E\u9888\u76AE\u561B >_<",fx:"\u{1F4A6}",isGrab:!0}}function Be(ge){if(be=0,!g()||!J||!V)return;Te(!1);let $e=typeof ge=="number"?ge:performance.now(),it=te?Math.min(.05,Math.max(.001,($e-te)/1e3)):1/60;te=$e;let ot=ee.step(it,{vxPxPerSec:Y,holding:!0,timeSec:$e/1e3});C=ot.angleDeg;try{E?.({vx:Y,angleDeg:ot.angleDeg})}catch{}Y*=.72,Math.abs(Y)<4&&(Y=0);let dt=He(),ze=Ee(),Ie=dt.file;e.style.transform="translate3d("+T.toFixed(1)+"px,"+_.toFixed(1)+"px,0)",t.style.transformOrigin=Fn.napeOrigin,t.style.transform="rotate("+ot.angleDeg.toFixed(2)+"deg) scale("+ot.scaleX.toFixed(3)+","+ot.scaleY.toFixed(3)+")";let Ce=Math.max(8,B),Ye=io(Ce,160);r.style.display="",r.style.transform="translate3d(0,"+Math.min(92,Ce).toFixed(1)+"px,0) rotate("+(-ot.angleDeg).toFixed(2)+"deg) scale("+Ye.scale+")",r.style.opacity=String(Ye.opacity),i.style.display!=="none"&&(i.style.display="none"),a.style.display!==""&&(a.style.display=""),a.style.transform=S()?"scaleX(-1)":"";let ya=ze+":"+dt.key;if(ya!==ie){ie=ya;let ca=ue(Ie);ca&&(L(ze+":"+Ie),a.src=ca),$(!0),u.style.display="",u.setAttribute("data-mood",dt.key==="redhot"||dt.key==="dizzy"?"warn":"soft"),c.textContent=dt.toast,dt.fx?(d.style.display="",d.textContent=dt.fx):d.style.display="none"}J&&V&&(be=requestAnimationFrame(Be))}function tt(){!be&&J&&V&&(be=requestAnimationFrame(Be))}let nt=ge=>{if(ge.button===0){ge.preventDefault(),ge.stopPropagation(),ye&&(clearTimeout(ye),ye=null),e.style.transition="",e.style.transform="",J=!0,V=!1,ae=ge.clientX,se=ge.clientY,T=0,_=0,B=0,q=ge.clientX,A=performance.now(),k=0,Y=0,te=0,C=0,ee.reset();try{E?.({vx:0,angleDeg:0})}catch{}P=0,ce=b(),j=s(),pe=Math.max(20,(oe()?.clientWidth||520)-84),R=Date.now(),N(R),U(0)}},At=ge=>{if(!J)return;if((ge.buttons&1)===0){rt(ge);return}let $e=ge.clientX-ae,it=ge.clientY-se;if(!V&&Math.hypot($e,it)>5){V=!0,xe&&(clearTimeout(xe),xe=null),e.classList.add("gp-no-trans"),ie="",t.className="gp-main gp-dragged",t.style.transformOrigin=Fn.napeOrigin,n&&(n.style.display="none"),a.style.display!==""&&(a.style.display=""),te=performance.now();try{X?.("BOING")}catch{}try{O?.("drag")}catch{}}if(!V)return;let ot=Math.max(4,Math.min(pe,ce-$e)),dt=Math.max(-16,Math.min(260,j-it));T=ce-ot,_=-(dt-j),B=dt;let ze=performance.now(),Ie=Math.max(.008,(ze-A)/1e3);A=ze;let Ce=ge.clientX-q;q=ge.clientX,Math.abs(Ce)>7&&Math.abs(k)>7&&Ce>0!=k>0?P=Math.min(14,P+2):Math.abs(Ce)<2&&(P=Math.max(0,P-.15)),Math.abs(Ce)>2&&(k=Ce,z(Ce<-3));let Ye=Math.max(-1800,Math.min(1800,Ce/Ie));Y=Y*.45+Ye*.55,tt()},rt=ge=>{if(!J)return;be&&(cancelAnimationFrame(be),be=0);let $e=V||ge&&typeof ge.clientX=="number"&&Math.hypot(ge.clientX-ae,ge.clientY-se)>=5,it=Math.max(20,(oe()?.clientWidth||520)-84),ot=Math.max(4,Math.min(it,ce-T)),dt=Math.max(-16,Math.min(260,j-_));J=!1,V=!1,ie="",C=0,Y=0,B=0,te=0,ee.reset();try{E?.({vx:0,angleDeg:0})}catch{}if(t.style.transform="",t.style.transformOrigin="",t.classList.remove("gp-dragged"),r.style.transform="",r.style.opacity="",r.style.display="",d.style.display="none",d.textContent="",!$e){e.classList.remove("gp-no-trans"),xe&&clearTimeout(xe),xe=setTimeout(()=>{if(xe=null,typeof Z=="function"&&Z())return;let ze=f();if(ze?.chatOnline&&ze?.settings?.ambientAiEnabled!==!1&&typeof K=="function"){H("happy","\u55B5\u545C~\u7A81\u7136\u6233\u4EBA\u5BB6\u5E72\u561B\u5440 >///<",6500,"\u{1F4AD}");try{G?.("poke")}catch{}try{X?.("CHIME")}catch{}try{O?.("poke")}catch{}try{K("poke")}catch{}return}let Ie=I(),Ce=ve%5;if(ve++,Ce===0)H("drink","\u5428\u5428\u5428\uFF5E\u51B0\u5976\u8336\u5145\u80FD\u55B5\u{1F4A7}",3200,"\u{1F4A7}");else if(Ce===1)H("stretch","\u4F38\u2014\u2014\u4E2A\u2014\u2014\u5927\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726");else if(Ce===2&&(Ie||ze?.main?.turnTokenReport)){let Ye=ze?.main?.turnTokenReport?ze.main.turnTokenReport+(Ie?" | "+Ie.summaryText:""):"\u{1F50B} "+Ie.summaryText;H(Ie?.isLow?"tired":"happy",Ye,4e3,"\u{1F4CA}");try{G?.("poke")}catch{}}else if(Ce===3){H("puffed","\u54FC\uFF01\u522B\u8001\u6233\u4EBA\u5BB6\u8138\u988A\u561B\u8981\u9F13\u5305\u4E86\u55B5(\uFF61\u2022\u02C7\u2038\u02C7\u2022\uFF61)",2800,"\u{1F4A2}");try{G?.("poke")}catch{}}else{let Ye=oo[Math.floor(Math.random()*oo.length)];H("surprised",Ye,2800,"\u2726");try{G?.("poke")}catch{}}try{X?.("CHIME")}catch{}try{O?.("poke")}catch{}},230);return}y(ot),m(0),T=0,_=0;try{if(P>=8){try{X?.("ANGRY")}catch{}try{O?.("shake_redhot")}catch{}H("redhot","\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u5FEB\u53CC\u51FB\u6478\u5934\u624D\u6D88\u6C14\u55B5\uFF01\uFF01",6e3,"\u{1F4A2}")}else if(P>=5){try{X?.("ANGRY")}catch{}try{O?.("shake_dizzy")}catch{}H("dizzy","\u6655\u4E4E\u4E4E\u7684\u2026\u53CC\u51FB\u6478\u5934\u5E2E\u6211\u9192\u9192\u795E\u55B5 >_<",4800,"\u{1F4AB}")}else $(!0)}catch(ze){try{console.error("[gemini-pet] rig-physics onUp render failed:",ze)}catch{}let Ie=ue("idle.webp");Ie&&(a.src=Ie),e.classList.remove("gp-no-trans"),e.style.transform="",e.style.transition=""}if(dt!==0){let ze=Math.round(Math.min(440,Math.max(170,140+Math.abs(dt)*1.3)));e.classList.add("gp-no-trans"),e.style.transform="translate3d(0px,"+(-dt).toFixed(1)+"px,0)",e.offsetHeight,e.classList.remove("gp-no-trans"),e.style.transition="transform "+ze+"ms cubic-bezier(0.32, 0, 0.84, 0.48)",e.style.transform="translate3d(0px,0px,0)",ye&&clearTimeout(ye),ye=setTimeout(()=>{ye=null,e.style.transition="",e.style.transform="",W(420)},ze)}else e.classList.remove("gp-no-trans"),e.style.transform="",W(380)};t.addEventListener("mousedown",nt),t.addEventListener("contextmenu",ge=>{ge.preventDefault(),ge.stopPropagation();let $e=w()==="loaf"?"":"loaf";x($e),m(0),N(Date.now());try{O?.($e==="loaf"?"loaf":"stand")}catch{}H($e==="loaf"?"loaf":"happy",$e==="loaf"?"\u8DB4\u5728\u8F93\u5165\u6846\u8FB9\u4E0A\u6B47\u4F1A\u513F\u55B5\uFF5E":"\u7AD9\u8D77\u6765\u4F38\u5C55\u4E00\u4E0B\u55B5\u2726",1800,"\u2726")}),t.addEventListener("dblclick",ge=>{ge.stopPropagation(),xe&&(clearTimeout(xe),xe=null),!(J||V)&&M()});let Nt=()=>{document.hidden&&J&&rt()};return window.addEventListener("mousemove",At),window.addEventListener("mouseup",rt),window.addEventListener("pointercancel",rt),window.addEventListener("blur",rt),document.addEventListener("visibilitychange",Nt),{getActiveSkin:Ee,resolveSprite:ue,syncRigSkin:Te,isDragging:()=>J,isDragMoved:()=>V,getDragTiltDeg:()=>C,getShakeScore:()=>P,setShakeScore:ge=>{P=ge},cleanup(){try{be&&cancelAnimationFrame(be),be=0}catch{}try{xe&&clearTimeout(xe)}catch{}try{ye&&clearTimeout(ye)}catch{}try{window.removeEventListener("mousemove",At)}catch{}try{window.removeEventListener("mouseup",rt)}catch{}try{window.removeEventListener("pointercancel",rt)}catch{}try{window.removeEventListener("blur",rt)}catch{}try{document.removeEventListener("visibilitychange",Nt)}catch{}}}}var lo={default:{dark:{accent:"#8FA2FF",soft:"rgba(143, 162, 255, 0.18)",ring:"rgba(143, 162, 255, 0.45)",fg:"#0f172a"},light:{accent:"#4F46E5",soft:"rgba(79, 70, 229, 0.14)",ring:"rgba(79, 70, 229, 0.42)",fg:"#ffffff"}},sakura:{dark:{accent:"#FF9EBB",soft:"rgba(255, 158, 187, 0.20)",ring:"rgba(255, 158, 187, 0.48)",fg:"#1f1020"},light:{accent:"#C81E68",soft:"rgba(200, 30, 104, 0.14)",ring:"rgba(200, 30, 104, 0.42)",fg:"#ffffff"}},cyber:{dark:{accent:"#5EEAD4",soft:"rgba(94, 234, 212, 0.18)",ring:"rgba(94, 234, 212, 0.45)",fg:"#06201e"},light:{accent:"#0F766E",soft:"rgba(15, 118, 110, 0.14)",ring:"rgba(15, 118, 110, 0.42)",fg:"#ffffff"}},moonlight:{dark:{accent:"#E8C987",soft:"rgba(232, 201, 135, 0.20)",ring:"rgba(232, 201, 135, 0.48)",fg:"#1e1608"},light:{accent:"#B45309",soft:"rgba(180, 83, 9, 0.14)",ring:"rgba(180, 83, 9, 0.42)",fg:"#ffffff"}}};function On(e,t=!1){let a=lo[e]||lo.default;return t?a.light:a.dark}function Rn(e,t,a=!1){if(!e)return On(t,a);let n=On(t,a);return e.style.setProperty("--pet-accent",n.accent),e.style.setProperty("--pet-accent-soft",n.soft),e.style.setProperty("--pet-accent-ring",n.ring),e.style.setProperty("--pet-accent-fg",n.fg),n}function Oe(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ml(e){try{let t=[e,e?.parentElement,document.body,document.documentElement];for(let a of t){if(!a)continue;let n=getComputedStyle(a).backgroundColor,r=n&&n.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([0-9.]+))?\)/i);if(!r||(r[4]===void 0?1:Number(r[4]))<.2)continue;return .299*Number(r[1])+.587*Number(r[2])+.114*Number(r[3])>145}}catch{}return!1}function mt(e,t,a){return'<button type="button" class="gps-toggle" role="switch" aria-checked="'+(t?"true":"false")+'" aria-label="'+Oe(a)+'" '+e+'="1"></button>'}function Ge(e){return e?'<span class="gps-help" title="'+Oe(e)+'" aria-label="'+Oe(e)+'">?</span>':""}function po(e){if(!e)return"";let t=[];return typeof e.fivePct=="number"&&t.push("5h "+e.fivePct+"%"),typeof e.weekPct=="number"&&t.push("\u5468 "+e.weekPct+"%"),t.length?t.join(" \xB7 "):e.summaryText||""}var co="gp_settings_collapsed_v1",bl=[{id:"bark",label:"Bark",url:"https://api.day.app/<KEY>/"},{id:"ntfy",label:"ntfy",url:"https://ntfy.sh/<TOPIC>"},{id:"feishu",label:"\u98DE\u4E66",url:"https://open.feishu.cn/open-apis/bot/v2/hook/<TOKEN>"},{id:"dingtalk",label:"\u9489\u9489",url:"https://oapi.dingtalk.com/robot/send?access_token=<TOKEN>"},{id:"telegram",label:"Telegram",url:"https://api.telegram.org/bot<BOT_TOKEN>/sendMessage?chat_id=<CHAT_ID>"}];function yl(e){let t=String(e||"").trim().toLowerCase();return t?t.includes("feishu.cn")||t.includes("larksuite.com")?"\u5DF2\u914D\u7F6E \xB7 \u98DE\u4E66":t.includes("dingtalk.com")?"\u5DF2\u914D\u7F6E \xB7 \u9489\u9489":t.includes("api.telegram.org")?"\u5DF2\u914D\u7F6E \xB7 Telegram":t.includes("api.day.app")||t.includes("/push")?"\u5DF2\u914D\u7F6E \xB7 Bark":t.includes("ntfy.")?"\u5DF2\u914D\u7F6E \xB7 ntfy":"\u5DF2\u914D\u7F6E \xB7 \u81EA\u5B9A\u4E49":"\u672A\u914D\u7F6E"}function vl(){try{let e=globalThis.localStorage?.getItem?.(co);if(e==="0"||e==="false")return!1}catch{}return!0}function xl(e){try{globalThis.localStorage?.setItem?.(co,e?"1":"0")}catch{}}function go({getState:e,sendCmd:t,getQuotaThreshold:a,getQuotaInfo:n,reEvaluateQuota:r,getManualPose:i,setManualPose:o,resetPetPosition:p,onPersonaPreview:h=null,render:l}){let u="",c="appearance",d=vl(),v=!1,f=!1,g="",b=!1,y=!1,s=!1,m=!1,w="",x=null,S=new Map;function z(I,$,H){let M=ml($);return I.setAttribute("data-gps-theme",M?"light":"dark"),Rn(I,H,M),M}function U(I,$="global"){w=$;let H=I.querySelector('[data-gps-saved="1"]');H&&H.classList.add("show"),x&&clearTimeout(x),x=setTimeout(()=>{w="";let M=document.getElementById(ia)?.querySelector('[data-gps-saved="1"]');M&&M.classList.remove("show")},1200)}function oe(I,$,H){I&&I.addEventListener("click",M=>{if(M.stopPropagation(),I.dataset.armed==="1"){I.dataset.armed="";let X=S.get(I);X&&clearTimeout(X),S.delete(I),I.textContent=$,H();return}I.dataset.armed="1",I.textContent="\u518D\u70B9\u786E\u8BA4";let W=setTimeout(()=>{I.dataset.armed="",I.textContent=$,S.delete(I)},2600);S.set(I,W)})}function N(I,$){let H=$?.closest?.('[role="dialog"]')||I.closest?.('[role="dialog"]');if(H){let M=H.querySelector('button[aria-label*="Close" i], button[aria-label*="\u5173\u95ED"], button[title*="Close" i], button[title*="\u5173\u95ED"]');if(M&&!I.contains(M)){M.click();return}try{H.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",code:"Escape",bubbles:!0,cancelable:!0}))}catch{}}}function Q(){let I=Ji();if(!I)return!1;let{panel:$,mountParent:H}=I,M=document.getElementById(ia);if(M&&!$.contains(M)){try{M.remove()}catch{}M=null}M||(M=document.createElement("div"),M.id=ia,M.className="space-y-2",M.setAttribute("data-ag-no-i18n",""),M.setAttribute("data-ag-owned","1"),M.setAttribute("data-prism-ignore","1"),H.appendChild(M),u="");let W=e(),X=W?.settings||{},O=X.skin||"default",K=X.headAccessory||"auto",G=z(M,$,O),E=document.activeElement;if(E&&M.contains(E)&&/^(INPUT|TEXTAREA|SELECT)$/i.test(E.tagName))return!0;let Z=W?.energy||{},J=W?.memory||{},V=Array.isArray(J.facts)?J.facts:[],ae=W?.affinity||{},se=X.chatProvider||{},ce=Array.isArray(W?.tonePresets)&&W.tonePresets.length?W.tonePresets:[{id:"catgirl",label:"\u539F\u7248\u732B\u5A18"},{id:"roast_dev",label:"\u6BD2\u820C\u5F00\u53D1\u642D\u5B50"},{id:"gentle_senpai",label:"\u6E29\u67D4\u5B66\u59D0"},{id:"tsundere",label:"\u50B2\u5A07\u732B\u5A18"},{id:"genki",label:"\u5143\u6C14\u5C11\u5973"},{id:"concise",label:"\u7B80\u6D01\u52A9\u624B"}],j=X.tonePreset||"catgirl",T=X.customPrompt||"",_=X.bubbleActivity||"normal",B=X.soundEnabled!==!1,R=X.crossSessionAlert!==!1,q=X.bgPlanAlert||"approval_and_plan",A=X.alertSound!==!1,k=Number(X.approvalRemindSec??120),Y=X.ambientAiEnabled!==!1,te=!!X.quickChatPill,C=X.ambientCooldown||"normal",P=Number(X.ambientDailyCap??80),ee=X.sceneAwareness!==!1,ie=X.subagentDialogue!==!1,pe=X.awayWebhookUrl||"",be=X.webhookOnAutoCompact!==!1,ye=X.webhookOnQuotaAlert!==!1,xe=yl(pe),ve=bl.map(D=>'<button type="button" class="gps-ghost-btn" data-gps-wh-tpl="'+Oe(D.url)+'" title="\u586B\u5165 '+Oe(D.label)+' \u6A21\u677F">'+Oe(D.label)+"</button>").join(""),We=W?.ambientStats||{},Ee=Number(We.todayCalls||0),re=se.protocol==="openai"?"openai":"gemini",ue=a(),Te=X.tokenReport!==!1,ke=X.compactNotify!==!1,je=X.desktopAttach!==!1,He=X.typingSync!==!1,Be=Number(X.pomodoroMin??45),tt=X.pixelProps===!0,nt=!!X.staticFocusMode,At=n(),rt=X.displayMode||"both",Nt=X.praiseMode!==!1,ge=X.quotaAlert!==!1,$e=Number(W?.totalPendingCount||0),it=Array.isArray(W?.availableSkins)&&W.availableSkins.length?W.availableSkins:[{id:"default",name:"\u661F\u5149\u539F\u7248"},{id:"sakura",name:"\u6A31\u82B1\u7C89\u604B"},{id:"cyber",name:"\u8D5B\u535A\u51B0\u84DD"},{id:"moonlight",name:"\u6708\u5149\u94F6\u767D"}],ot=JSON.stringify({tab:c,col:d,pf:v,wf:f,mf:y,rf:s,df:m,whu:pe,whc:be,whq:ye,wht:g,whg:b,dm:rt,pm:Nt,qa:ge,tr:Te,cmp:ke,stf:nt,lt:G,at:je,ts:He,pmo:Be,sk:O,ha:K,skins:it.map(D=>D.id+":"+D.name),pp:tt,qth:ue,qt:po(At),dr:!!X.desktopRunning,mp:i()||"",wm:Z.workMinutes||0,tp:j,cp:T,ba:_,snd:B,pr:re,bu:se.baseUrl||"",md:se.model||"",ak:!!se.apiKeyConfigured,af:ae.label||"",fc:V.map(D=>D.id+":"+D.text),co:!!W?.chatOnline,cs:R,bp:q,as:A,rs:k,am:Y,qc:te,ac:C,ap:P,atd:Ee,sc:ee,sd:ie,pc:$e});if(ot===u&&M.childElementCount>0)return!0;u=ot;let dt=it.map(D=>{let fe=On(D.id,G).accent;return'<button type="button" class="gps-skin-pill '+(O===D.id?"active":"")+'" data-gps-skin="'+Oe(D.id)+'" title="'+Oe(D.description||D.name)+'"><span class="gps-skin-swatch" style="background:'+Oe(fe)+'"></span><span>'+Oe(D.name||D.id)+"</span></button>"}).join(""),ze=ce.map(D=>'<button type="button" class="gps-pill-btn '+(D.id===j?"active":"")+'" data-gps-tone-btn="'+Oe(D.id)+'" title="'+Oe(D.desc||D.label)+'">'+Oe(D.label)+"</button>").join(""),Ie=V.length?V.map(D=>'<span class="gps-fact-chip">'+Oe(D.text||D)+'<button type="button" class="gps-fact-del" data-gps-del-fact="'+Oe(D.id||"")+'" title="\u5FD8\u6389\u8FD9\u6761\u8BB0\u5FC6">\xD7</button></span>').join(""):'<span class="gps-empty-note">\u6682\u65E0\u957F\u671F\u8BB0\u5FC6\uFF0C\u65E5\u5E38\u966A\u4F34\u4E2D\u4F1A\u81EA\u52A8\u8BB0\u5F55\u4E2A\u4EBA\u4E60\u60EF</span>',Ce=rt==="both"?"\u53CC\u5F00":rt==="desktop"?"\u4EC5\u684C\u9762":"\u4EC5\u5185\u7F6E",Ye=X.desktopRunning?"\u684C\u9762\u5728\u7EBF":Ce,ca=it.find(D=>D.id===O)?.name||O,gt=po(At),ta=(ae.label||"Lv.1")+" \xB7 \u4E13\u6CE8 "+(Z.workMinutes||0)+"m"+(gt?" \xB7 "+gt:""),Dt=T.trim().length,La=Dt?"\u5DF2\u586B "+Dt+" \u5B57":"\u70B9\u51FB\u8865\u5145\u79F0\u547C\u4E0E\u504F\u597D",da=Ee+"/"+(P===0?"\u221E":P),Bt=se.model||"gemini-flash-lite-latest",Je=(re==="openai"?"OpenAI":"Gemini")+" \xB7 "+Bt+(se.apiKeyConfigured?" \xB7 \u5DF2\u914DKey":""),Ca="\u5938\u5938 \xB7 Token \xB7 \u81EA\u52A8\u538B\u7F29 \xB7 "+(ge?"\u4F4E\u989D\u5EA6<"+ue+"%":"\u9884\u8B66\u5173"),aa=br.map(D=>'<button type="button" class="gps-btn '+(K===D.id?"active":"")+'" data-gps-head-acc="'+Oe(D.id)+'" title="'+Oe(D.title)+'">'+Oe(D.label)+"</button>").join(""),Gt="";c==="appearance"?Gt='<div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u89D2\u8272\u6362\u88C5\u76AE\u80A4</span>'+Ge("\u5207\u6362\u76AE\u80A4\u5B9E\u65F6\u540C\u6B65\u4E3B\u9898\u70B9\u7F00\u8272\uFF0C\u652F\u6301\u70ED\u63D2\u62D4 skins \u76EE\u5F55")+'</div><div class="gps-skin-row">'+dt+'</div></div><div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u5934\u9876\u5C0F\u914D\u9970</span>'+Ge("\u76AE\u80A4\u81EA\u9002\u5E94\u77E2\u91CF\u5934\u9970\uFF0C\u81EA\u52A8\u6A21\u5F0F\u5728\u6DF1\u591C\u6216\u6253\u76F9\u65F6\u6234\u4E0A\u661F\u6708\u5C0F\u7761\u5E3D")+'</div><div class="gps-tone-wrap">'+aa+'</div></div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u663E\u793A\u6A21\u5F0F</span>'+Ge("\u9009\u62E9\u8F93\u5165\u6846\u8FB9\u6CBF\u5185\u7F6E\u3001Windows \u684C\u9762\u60AC\u6D6E\u5BA0\u6216\u53CC\u5F00")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(rt==="in_app"?"active":"")+'" data-gps-mode="in_app">\u4EC5\u5185\u7F6E</button><button type="button" class="gps-btn '+(rt==="desktop"?"active":"")+'" data-gps-mode="desktop">\u4EC5\u684C\u9762</button><button type="button" class="gps-btn '+(rt==="both"?"active":"")+'" data-gps-mode="both">\u53CC\u5F00</button></div></div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u8F93\u5165\u6846\u59FF\u6001</span>'+Ge("\u652F\u6301\u6309\u4F4F\u62D6\u62FD\u3001\u53F3\u952E\u5207\u6362\u8DB4\u7740\u4E0E\u53CC\u51FB\u6478\u5934")+'</div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(i()===""?"active":"")+'" data-gps-pose="stand">\u7AD9\u7ACB</button><button type="button" class="gps-btn '+(i()==="loaf"?"active":"")+'" data-gps-pose="loaf">\u6258\u816E\u8DB4\u7740</button></div><button type="button" class="gps-ghost-btn" data-gps-reset="1" title="\u5C06\u8F93\u5165\u6846\u8FB9\u6CBF\u5C0F\u5BA0\u6062\u590D\u5230\u9ED8\u8BA4\u4F4D\u7F6E">\u5F52\u4F4D</button></div></div><div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u5FEB\u6377\u6302\u4EF6\u4E0E\u8054\u52A8</span>'+Ge("\u63A7\u5236\u684C\u9762\u78C1\u5438\u8D34\u5408\u3001\u6572\u7801\u8282\u594F\u8DDF\u968F\u4E0E\u50CF\u7D20\u5C0F\u6302\u4EF6")+'</div><div class="gps-grid-3"><div class="gps-cap-toggle" title="\u684C\u9762\u5BA0\u81EA\u52A8\u8D34\u5408\u6D3B\u8DC3\u7A97\u53E3\u4E0A\u6CBF"><span>\u684C\u9762\u78C1\u5438</span>'+mt("data-gps-attach-toggle",je,"\u684C\u9762\u78C1\u5438")+'</div><div class="gps-cap-toggle" title="\u968F\u952E\u76D8\u8F93\u5165\u8282\u594F\u8F7B\u5FEB\u5F8B\u52A8"><span>\u6572\u7801\u540C\u6B65</span>'+mt("data-gps-typing-toggle",He,"\u6572\u7801\u540C\u6B65")+'</div><div class="gps-cap-toggle" title="\u5728\u8F93\u5165\u6846\u4E0A\u6CBF\u663E\u793A\u50CF\u7D20\u5C0F\u732B\u3001\u5C0F\u602A\u4E0E\u76C6\u683D"><span>\u50CF\u7D20\u6302\u4EF6</span>'+mt("data-gps-props-toggle",tt,"\u50CF\u7D20\u5C0F\u4F19\u4F34\u6302\u4EF6")+"</div></div></div>":c==="ai"?Gt='<div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u4F34\u968F\u5F0F\u771F AI</span>'+Ge("\u70B9\u51FB\u684C\u5BA0\u3001\u62A5\u9519\u8FDE\u51FB\u6216\u957F\u4EFB\u52A1\u6536\u5DE5\u65F6\u4E3B\u52A8\u81EA\u7136\u642D\u8BDD\uFF0C\u9644\u4E00\u952E\u63A5\u832C\u80F6\u56CA")+"</div>"+mt("data-gps-amb-toggle",Y,"\u4F34\u968F\u5F0F\u771F AI")+'</div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u5E38\u9A7B\u968F\u624B\u804A\u80F6\u56CA</span>'+Ge("\u5F00\u542F\u540E\u5728\u684C\u5BA0\u65C1\u5E38\u9A7B\u300C\u968F\u624B\u804A\u300D\u5165\u53E3\uFF1B\u5173\u95ED\u65F6\u60AC\u505C\u684C\u5BA0\u6216\u6309 Alt+G \u547C\u51FA")+"</div>"+mt("data-gps-quickchat-toggle",te,"\u5E38\u9A7B\u968F\u624B\u804A\u80F6\u56CA")+'</div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u6C14\u6CE1\u6D3B\u8DC3\u5EA6</span>'+Ge("\u63A7\u5236\u65E5\u5E38\u96F6\u6D88\u8017\u672C\u5730\u5192\u6CE1\u95F2\u804A\u9891\u7387")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(_==="quiet"?"active":"")+'" data-gps-activity="quiet">\u5B89\u9759</button><button type="button" class="gps-btn '+(_==="normal"?"active":"")+'" data-gps-activity="normal">\u9002\u4E2D</button><button type="button" class="gps-btn '+(_==="lively"?"active":"")+'" data-gps-activity="lively">\u6D3B\u6CFC</button></div></div><div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u4EBA\u8BBE\u8BED\u6C14\u9884\u8BBE</span>'+Ge("\u5207\u6362\u5BF9\u8BDD\u4E0E\u4F34\u968F\u65C1\u767D\u7684\u53E3\u543B\u98CE\u683C")+'</div><div class="gps-tone-wrap">'+ze+'</div></div><div class="gps-row"><div class="gps-dual"><div class="gps-dual-cell"><div class="gps-label-row"><span class="gps-label">\u4E3B\u52A8\u51B7\u5374</span>'+Ge("\u4E3B\u52A8\u642D\u8BDD\u6700\u5C0F\u89E6\u53D1\u95F4\u9694")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(C==="quiet"?"active":"")+'" data-gps-ambcd="quiet">6m</button><button type="button" class="gps-btn '+(C==="normal"?"active":"")+'" data-gps-ambcd="normal">3m</button><button type="button" class="gps-btn '+(C==="lively"?"active":"")+'" data-gps-ambcd="lively">1.5m</button></div></div><div class="gps-dual-cell"><div class="gps-label-row"><span class="gps-label">\u6BCF\u65E5\u4E0A\u9650</span>'+Ge("\u6BCF\u65E5\u4E3B\u52A8 AI \u8C03\u7528\u4E0A\u9650\uFF0C0 \u4E3A\u4E0D\u9650\u6B21")+'</div><div class="gps-inline"><input type="number" class="gps-num" min="0" max="500" value="'+P+'" data-gps-ambcap-input="1" title="\u6BCF\u65E5\u4E3B\u52A8 AI \u8C03\u7528\u4E0A\u9650 (0=\u4E0D\u9650)" /><span class="gps-unit">\u6B21/\u5929</span></div></div></div></div><div class="gps-row"><details class="gps-fold" data-gps-prompt-fold="1"'+(v?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u81EA\u5B9A\u4E49\u4EBA\u8BBE\u8865\u5145</span>'+Ge("\u8FFD\u52A0\u79F0\u547C\u6216\u504F\u597D\uFF08\u6700\u591A 600 \u5B57\uFF0C\u81EA\u52A8\u53BB AI \u5BA2\u670D\u8154\uFF09")+'</span><span class="gps-fold-meta">'+Oe(La)+'</span></summary><div class="gps-fold-body"><textarea class="gps-textarea" data-gps-prompt="1" placeholder="\u4F8B\u5982\uFF1A\u53EB\u6211\u963F\u54F2\uFF0C\u6211\u662F\u5168\u6808\u5DE5\u7A0B\u5E08\uFF0C\u559C\u6B22\u7B80\u77ED\u5410\u69FD\u98CE\u683C...">'+Oe(T)+'</textarea><div class="gps-inline" style="justify-content:flex-end"><button type="button" class="gps-ghost-btn is-primary" data-gps-save-prompt="1">\u4FDD\u5B58\u4EBA\u8BBE</button></div></div></details></div>':c==="remind"?Gt='<div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u8DE8\u5BF9\u8BDD\u5F85\u786E\u8BA4\u63D0\u9192</span>'+Ge("\u540E\u53F0\u7A97\u53E3\u6216\u6807\u7B7E\u9875\u5361\u5728 Allow/Reject \u65F6\u5728\u684C\u5BA0\u9876\u90E8\u5806\u53E0\u5361\u7247\u63D0\u793A")+"</div>"+mt("data-gps-cross-toggle",R,"\u8DE8\u5BF9\u8BDD\u5F85\u786E\u8BA4\u63D0\u9192")+'</div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u63D0\u9192\u7B56\u7565</span>'+Ge("\u63A7\u5236\u5BA1\u6279\u4E4B\u5916\u662F\u5426\u540C\u65F6\u63D0\u9192\u65B9\u6848\u5F85\u62CD\u677F\u4E0E\u540E\u53F0\u8F6E\u6B21\u5B8C\u7ED3")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(q==="approval_only"?"active":"")+'" data-gps-bgplan="approval_only">\u4EC5\u5BA1\u6279</button><button type="button" class="gps-btn '+(q==="approval_and_plan"?"active":"")+'" data-gps-bgplan="approval_and_plan">\u5BA1\u6279+\u65B9\u6848</button><button type="button" class="gps-btn '+(q==="all"?"active":"")+'" data-gps-bgplan="all">\u5168\u5F00</button></div></div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u4E8C\u6B21\u8F7B\u50AC\u95F4\u9694</span>'+Ge("\u957F\u65F6\u95F4\u672A\u5BA1\u6279\u65F6\u518D\u6B21\u8F7B\u63D0\u793A\u7684\u95F4\u9694")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(k===0?"active":"")+'" data-gps-remind="0">\u4E0D\u91CD\u50AC</button><button type="button" class="gps-btn '+(k===60?"active":"")+'" data-gps-remind="60">60s</button><button type="button" class="gps-btn '+(k===120?"active":"")+'" data-gps-remind="120">120s</button><button type="button" class="gps-btn '+(k===300?"active":"")+'" data-gps-remind="300">300s</button></div></div><div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u58F0\u97F3\u4E0E\u9632\u6253\u6270</span>'+Ge("\u9759\u9ED8\u9632\u6253\u6270\u4E0E\u8F7B\u63D0\u793A\u97F3\u6548\u603B\u63A7")+'</div><div class="gps-grid-2x2"><div class="gps-cap-toggle" title="\u4E00\u952E\u6682\u505C\u968F\u673A\u5C0F\u52A8\u4F5C\u5192\u6CE1\u4E0E\u81EA\u4E3B\u6563\u6B65\u5DE1\u903B\uFF0C\u4EC5\u4FDD\u7559\u771F\u5B9E AI \u4E0E\u5BA1\u6279\u63D0\u9192"><span>\u4E13\u6CE8\u9759\u6001\u6A21\u5F0F</span>'+mt("data-gps-static-toggle",nt,"\u4E13\u6CE8\u9759\u6001\u6A21\u5F0F")+'</div><div class="gps-cap-toggle" title="\u5168\u5C4F\u6E38\u620F\u9ED1\u540D\u5355\u81EA\u52A8\u9690\u8EAB\u4F11\u7720\uFF1B\u9000\u51FA\u6E38\u620F/AFK \u56DE\u5F52\u81EA\u7136\u642D\u8BDD\uFF0C\u4E0D\u4F20 URL \u9690\u79C1"><span>\u5168\u5C4F\u6E38\u620F\u9759\u9ED8</span>'+mt("data-gps-scene-toggle",ee,"\u5168\u5C4F\u6E38\u620F\u9759\u9ED8")+'</div><div class="gps-cap-toggle" title="\u6478\u5934\u547C\u565C\u3001\u5F39\u6027\u843D\u70B9\u3001\u56DE\u590D\u5B8C\u6210\u7B49\u96F6\u7D20\u6750\u8F7B\u63D0\u793A\u97F3"><span>Web Audio \u8F7B\u97F3\u6548</span>'+mt("data-gps-sound-toggle",B,"Web Audio \u8F7B\u97F3\u6548")+'</div><div class="gps-cap-toggle" title="\u540E\u53F0\u5BA1\u6279\u5361\u7247\u6D6E\u51FA\u6216\u4E8C\u6B21\u8F7B\u50AC\u65F6\u64AD\u653E\u8F7B\u63D0\u793A\u97F3"><span>\u5F85\u786E\u8BA4\u5361\u7247\u63D0\u9192\u97F3</span>'+mt("data-gps-alertsound-toggle",A,"\u5F85\u786E\u8BA4\u5361\u7247\u63D0\u9192\u97F3")+'</div></div></div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u4E45\u5750\u559D\u6C34\u756A\u8304\u949F</span>'+Ge("\u8FDE\u7EED\u4E13\u6CE8\u8FBE\u8BBE\u5B9A\u65F6\u957F\u540E\u7AEF\u51FA\u5976\u8336\u63D0\u9192\u4F11\u606F")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(Be===0?"active":"")+'" data-gps-pomo="0">\u5173\u95ED</button><button type="button" class="gps-btn '+(Be===30?"active":"")+'" data-gps-pomo="30">30m</button><button type="button" class="gps-btn '+(Be===45?"active":"")+'" data-gps-pomo="45">45m</button><button type="button" class="gps-btn '+(Be===60?"active":"")+'" data-gps-pomo="60">60m</button></div></div><div class="gps-row"><details class="gps-fold" data-gps-webhook-fold="1"'+(f?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u8FDC\u7A0B\u901A\u77E5 Webhook</span>'+Ge("\u652F\u6301 Bark / ntfy / \u98DE\u4E66 / \u9489\u9489 / Telegram / \u901A\u7528 JSON\uFF1B\u81EA\u52A8\u8D70\u7CFB\u7EDF\u4EE3\u7406")+'</span><span class="gps-fold-meta">'+Oe(xe)+'</span></summary><div class="gps-fold-body"><div class="gps-inline"><input class="gps-input" style="flex:1;min-width:160px" data-gps-webhook-url="1" placeholder="https://api.day.app/<KEY>/ \u6216\u673A\u5668\u4EBA Webhook URL" value="'+Oe(pe)+'" /><button type="button" class="gps-ghost-btn is-primary" data-gps-save-webhook="1">\u4FDD\u5B58</button><button type="button" class="gps-ghost-btn" data-gps-test-webhook="1"'+(b?" disabled":"")+">"+(b?"\u53D1\u9001\u4E2D\u2026":"\u6D4B\u8BD5\u63A8\u9001")+'</button></div><div class="gps-inline" style="flex-wrap:wrap;gap:4px">'+ve+'</div><div class="gps-subrow"><span class="gps-label">\u89E6\u53D1\u4E8B\u4EF6</span><div class="gps-toggle-pair"><span class="gps-toggle-item"><span>\u81EA\u52A8\u538B\u7F29</span>'+mt("data-gps-wh-compact-toggle",be,"\u81EA\u52A8\u538B\u7F29\u63A8\u9001")+'</span><span class="gps-toggle-item"><span>\u4F4E\u989D\u5EA6</span>'+mt("data-gps-wh-quota-toggle",ye,"\u4F4E\u989D\u5EA6\u9884\u8B66\u63A8\u9001")+'</span></div></div><div class="gps-empty-note" data-gps-webhook-status="1"'+(g?"":' style="display:none"')+">"+Oe(g)+"</div></div></details></div>":Gt='<div class="gps-row"><details class="gps-fold" data-gps-model-fold="1"'+(y?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u6A21\u578B\u4E0E API Key \u914D\u7F6E</span>'+Ge("\u652F\u6301 Gemini \u5B98\u65B9\u6D41\u5F0F\u63A5\u53E3\uFF08\u81EA\u52A8\u8D70\u7CFB\u7EDF\u4EE3\u7406\uFF09\u6216 OpenAI / \u672C\u5730 Ollama")+'</span><span class="gps-fold-meta">'+Oe(Je)+'</span></summary><div class="gps-fold-body"><div class="gps-inline" style="justify-content:space-between"><span class="gps-label-row"><span class="gps-label">\u63A5\u53E3\u534F\u8BAE</span>'+Ge("\u5B98\u65B9 Gemini \u81EA\u52A8\u8D70\u4EE3\u7406\uFF1BOpenAI \u53EF\u63A5\u672C\u5730 Ollama")+'</span><div class="gps-seg"><button type="button" class="gps-btn '+(re==="gemini"?"active":"")+'" data-gps-proto="gemini">Gemini</button><button type="button" class="gps-btn '+(re==="openai"?"active":"")+'" data-gps-proto="openai">OpenAI / Ollama</button></div></div><div class="gps-inline"><input class="gps-input" style="flex:1;min-width:130px" data-gps-baseurl="1" placeholder="'+(re==="openai"?"Base URL (\u5982 http://127.0.0.1:11434/v1)":"\u5B98\u65B9\u9ED8\u8BA4\u7559\u7A7A")+'" value="'+Oe(se.baseUrl||"")+'" /><input class="gps-input" style="width:140px" data-gps-model="1" placeholder="Model \u540D\u79F0" value="'+Oe(se.model||"gemini-flash-lite-latest")+'" /></div><div class="gps-inline"><input class="gps-input" type="password" style="flex:1;min-width:140px" data-gps-apikey="1" placeholder="'+(se.apiKeyConfigured?"\u5DF2\u914D\u7F6E Key (\u7559\u7A7A\u4FDD\u7559)":"API Key / \u7559\u7A7A\u7528\u73AF\u5883\u53D8\u91CF")+'" value="" /><button type="button" class="gps-ghost-btn is-primary" data-gps-save-provider="1">\u5E94\u7528</button><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-key="1">\u6E05 Key</button></div></div></details></div><div class="gps-row"><details class="gps-fold" data-gps-report-fold="1"'+(s?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u72B6\u6001\u64AD\u62A5\u4E0E\u989D\u5EA6\u9884\u8B66</span>'+Ge("\u7BA1\u7406\u5B50\u4EE3\u7406\u5938\u5938\u53CC\u7C27\u3001Token \u6D88\u8017\u6C47\u62A5\u3001\u81EA\u52A8\u538B\u7F29\u64AD\u62A5\u4E0E\u4F4E\u989D\u5EA6\u9608\u503C")+'</span><span class="gps-fold-meta">'+Oe(Ca)+'</span></summary><div class="gps-fold-body"><div class="gps-subrow"><div class="gps-label-row"><span class="gps-label">\u5B50\u4EE3\u7406\u5938\u5938\u4E0E\u53CC\u7C27</span>'+Ge("\u5B50\u4EE3\u7406\u5B8C\u6210\u4EA4\u63A5\u65F6\u6478\u5934\u5938\u5956\u5E76\u5728\u5C0F\u5206\u8EAB\u5934\u9876\u6F14\u51FA\u77ED\u5BF9\u767D")+'</div><div class="gps-toggle-pair"><span class="gps-toggle-item"><span>\u5938\u5938</span>'+mt("data-gps-praise-toggle",Nt,"\u5B50\u4EE3\u7406\u5938\u5938")+'</span><span class="gps-toggle-item"><span>\u53CC\u7C27</span>'+mt("data-gps-subdlg-toggle",ie,"\u591A\u5206\u8EAB\u53CC\u7C27")+'</span></div></div><div class="gps-subrow"><div class="gps-label-row"><span class="gps-label">\u8FD0\u884C\u6C47\u62A5 Token</span>'+Ge("\u6BCF\u8F6E\u6267\u884C\u7ED3\u675F\u65F6\u5C55\u793A\u65B0\u8F93\u5165/\u8F93\u51FA/\u7F13\u5B58\u547D\u4E2D\u6D88\u8017\u7EDF\u8BA1")+"</div>"+mt("data-gps-tok-toggle",Te,"\u6C47\u62A5 Token")+'</div><div class="gps-subrow"><div class="gps-label-row"><span class="gps-label">\u81EA\u52A8\u538B\u7F29\u684C\u5BA0\u64AD\u62A5</span>'+Ge("\u68C0\u6D4B\u5230\u4E0A\u4E0B\u6587\u81EA\u52A8\u538B\u7F29\u65F6\u5C55\u793A\u8F7B\u91CF\u63D0\u793A\u4E0E\u7626\u8EAB\u52A8\u4F5C")+"</div>"+mt("data-gps-compact-toggle",ke,"\u81EA\u52A8\u538B\u7F29\u684C\u5BA0\u64AD\u62A5")+'</div><div class="gps-subrow"><div class="gps-label-row"><span class="gps-label">\u4F4E\u989D\u5EA6\u9884\u8B66</span>'+Ge("\u6A21\u578B 5h \u6216\u5468\u989D\u5EA6\u4F4E\u4E8E\u8BBE\u5B9A\u6BD4\u4F8B\u65F6\u53D1\u51FA\u63D0\u9192")+'</div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(ge&&ue===5?"active":"")+'" data-gps-qth="5">5%</button><button type="button" class="gps-btn '+(ge&&ue===10?"active":"")+'" data-gps-qth="10">10%</button><button type="button" class="gps-btn '+(ge&&ue===20?"active":"")+'" data-gps-qth="20">20%</button><button type="button" class="gps-btn '+(ge&&ue===30?"active":"")+'" data-gps-qth="30">30%</button></div><input type="number" class="gps-num" min="1" max="50" value="'+ue+'" title="\u81EA\u5B9A\u4E49\u9608\u503C (1-50%)" data-gps-qinput="1" />'+mt("data-gps-quota-toggle",ge,"\u4F4E\u989D\u5EA6\u9884\u8B66")+'</div></div></div></details></div><div class="gps-row"><details class="gps-fold" data-gps-data-fold="1"'+(m?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u8BB0\u5FC6\u4E0E\u4F1A\u8BDD\u6570\u636E</span>'+Ge("\u5168\u90E8\u6570\u636E\u4EC5\u5B58\u4E8E\u672C\u673A\uFF1B\u70B9\u51FB\u6807\u7B7E\u53EF\u5355\u6761\u9057\u5FD8\uFF0C\u6E05\u7A7A\u6309\u94AE\u9700\u4E8C\u6B21\u786E\u8BA4")+'</span><span class="gps-fold-meta">'+V.length+'/30 \u6761\u8BB0\u5FC6</span></summary><div class="gps-fold-body"><div class="gps-inline" style="justify-content:space-between"><span class="gps-empty-note">\u70B9\u51FB\u6807\u7B7E\u53EF\u5355\u6761\u9057\u5FD8\uFF0C\u6E05\u7A7A\u9700\u4E8C\u6B21\u70B9\u51FB</span><div class="gps-inline"><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-mem="1">\u6E05\u7A7A\u8BB0\u5FC6</button><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-conv="1">\u6E05\u7A7A\u4F1A\u8BDD</button></div></div><div class="gps-facts">'+Ie+"</div></div></details></div>";let Wt=d?"\u5C55\u5F00 Gemini \u5A18\u684C\u5BA0\u8BBE\u7F6E":"\u6536\u8D77 Gemini \u5A18\u684C\u5BA0\u8BBE\u7F6E";M.innerHTML='<div class="gps-shell'+(d?" is-collapsed":"")+'"><div class="gps-topbar" data-gps-topbar="1" aria-expanded="'+(d?"false":"true")+'"><div class="gps-top-left"><span class="gps-dot"></span><span class="gps-brand-title">Gemini \u5A18\u684C\u5BA0</span><span class="gps-status-pill is-accent">'+Oe(Ye)+'</span><span class="gps-skin-tag">'+Oe(ca)+'</span><span class="gps-saved '+(w?"show":"")+'" data-gps-saved="1">\u5DF2\u4FDD\u5B58</span></div><div class="gps-top-right"><span class="gps-meta">'+Oe(ta)+'</span><button type="button" class="gps-chevron-btn" data-gps-collapse-toggle="1" title="'+Wt+'" aria-label="'+Wt+'" aria-expanded="'+(d?"false":"true")+'"><svg class="gps-chevron" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span class="gps-top-sep" aria-hidden="true"></span><button type="button" class="gps-close" data-gps-close="1" title="\u5173\u95ED\u8BBE\u7F6E" aria-label="\u5173\u95ED\u8BBE\u7F6E">\xD7</button></div></div><div class="gps-drawer"><div class="gps-drawer-inner"><div class="gps-tabs" role="tablist"><button type="button" role="tab" class="gps-tab '+(c==="appearance"?"active":"")+'" aria-selected="'+(c==="appearance"?"true":"false")+'" data-gps-tab="appearance"><span>\u5916\u89C2</span></button><button type="button" role="tab" class="gps-tab '+(c==="ai"?"active":"")+'" aria-selected="'+(c==="ai"?"true":"false")+'" data-gps-tab="ai"><span>\u4EBA\u8BBE</span><span class="gps-tab-badge">'+Oe(da)+'</span></button><button type="button" role="tab" class="gps-tab '+(c==="remind"?"active":"")+'" aria-selected="'+(c==="remind"?"true":"false")+'" data-gps-tab="remind"><span>\u63D0\u9192</span>'+($e>0?'<span class="gps-tab-badge">'+$e+"</span>":"")+'</button><button type="button" role="tab" class="gps-tab '+(c==="advanced"?"active":"")+'" aria-selected="'+(c==="advanced"?"true":"false")+'" data-gps-tab="advanced"><span>\u9AD8\u7EA7</span><span class="gps-tab-badge">'+V.length+'/30</span></button></div><div class="gps-body" data-gps-tabpanel="'+Oe(c)+'">'+Gt+"</div></div></div></div>";let va=D=>{d=!!D,xl(d);let fe=document.getElementById(ia),we=fe?.querySelector?.(".gps-shell"),Ze=fe?.querySelector?.("[data-gps-collapse-toggle]"),pt=fe?.querySelector?.("[data-gps-topbar]");if(we&&we.classList){we.classList.toggle("is-collapsed",d);let ct=d?"\u5C55\u5F00 Gemini \u5A18\u684C\u5BA0\u8BBE\u7F6E":"\u6536\u8D77 Gemini \u5A18\u684C\u5BA0\u8BBE\u7F6E";Ze&&(Ze.setAttribute("aria-expanded",d?"false":"true"),Ze.setAttribute("title",ct),Ze.setAttribute("aria-label",ct)),pt&&pt.setAttribute("aria-expanded",d?"false":"true");try{let _t=JSON.parse(u||"{}");_t.col=d,u=JSON.stringify(_t)}catch{}return}Q()},_e=(D,fe,we=!1)=>{W?.settings&&Object.assign(W.settings,fe),t({type:"settings",patch:fe}),U(M,D),Q(),we&&l(!0)};M.querySelector("[data-gps-topbar]")?.addEventListener("click",D=>{D.target?.closest?.("[data-gps-close], [data-gps-collapse-toggle]")||(D.stopPropagation(),va(!d))}),M.querySelector("[data-gps-collapse-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),va(!d)}),M.querySelector("[data-gps-close]")?.addEventListener("click",D=>{D.stopPropagation(),N(M,$)}),M.querySelectorAll("[data-gps-tab]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation();let we=D.getAttribute("data-gps-tab")||"appearance";we!==c&&(c=we,Q())})}),M.querySelectorAll("[data-gps-skin]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation();let we=D.getAttribute("data-gps-skin")||"default";z(M,$,we),_e("appearance",{skin:we},!0)})}),M.querySelectorAll("[data-gps-head-acc]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation();let we=D.getAttribute("data-gps-head-acc")||"auto";_e("appearance",{headAccessory:we},!0)})}),M.querySelectorAll("[data-gps-mode]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation();let we=D.getAttribute("data-gps-mode");_e("appearance",{displayMode:we},!0)})}),M.querySelectorAll("[data-gps-pose]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation();let we=D.getAttribute("data-gps-pose");o(we==="loaf"?"loaf":""),U(M,"appearance"),Q(),l(!0)})}),M.querySelector("[data-gps-reset]")?.addEventListener("click",D=>{D.stopPropagation(),p(),U(M,"appearance"),Q(),l(!0)}),M.querySelector("[data-gps-props-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("appearance",{pixelProps:!tt},!0)}),M.querySelector("[data-gps-attach-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("appearance",{desktopAttach:!je})}),M.querySelector("[data-gps-typing-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("appearance",{typingSync:!He},!0)}),M.querySelector("[data-gps-amb-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("ai",{ambientAiEnabled:!Y})}),M.querySelector("[data-gps-quickchat-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("ai",{quickChatPill:!te})}),M.querySelectorAll("[data-gps-activity]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation(),_e("ai",{bubbleActivity:D.getAttribute("data-gps-activity")||"normal"})})}),M.querySelectorAll("[data-gps-tone-btn]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation();let we=D.getAttribute("data-gps-tone-btn")||"catgirl";_e("ai",{tonePreset:we}),typeof h=="function"&&h(we)})}),M.querySelectorAll("[data-gps-ambcd]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation(),_e("ai",{ambientCooldown:D.getAttribute("data-gps-ambcd")||"normal"})})});let _a=M.querySelector("[data-gps-ambcap-input]");_a&&_a.addEventListener("change",D=>{D.stopPropagation();let fe=Math.max(0,Math.min(500,Math.round(Number(_a.value)||0)));_e("ai",{ambientDailyCap:fe})});let Pa=M.querySelector("[data-gps-prompt-fold]");Pa&&Pa.addEventListener("toggle",()=>{v=Pa.open}),M.querySelector("[data-gps-save-prompt]")?.addEventListener("click",D=>{D.stopPropagation();let fe=M.querySelector("[data-gps-prompt]")?.value||"";_e("ai",{customPrompt:fe.trim()})}),M.querySelector("[data-gps-cross-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("remind",{crossSessionAlert:!R})}),M.querySelectorAll("[data-gps-bgplan]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation(),_e("remind",{bgPlanAlert:D.getAttribute("data-gps-bgplan")||"approval_and_plan"})})}),M.querySelectorAll("[data-gps-remind]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation(),_e("remind",{approvalRemindSec:Number(D.getAttribute("data-gps-remind")||120)})})}),M.querySelector("[data-gps-static-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("remind",{staticFocusMode:!nt},!0)}),M.querySelector("[data-gps-scene-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("remind",{sceneAwareness:!ee})}),M.querySelector("[data-gps-sound-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("remind",{soundEnabled:!B})}),M.querySelector("[data-gps-alertsound-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("remind",{alertSound:!A})}),M.querySelectorAll("[data-gps-pomo]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation(),_e("remind",{pomodoroMin:Number(D.getAttribute("data-gps-pomo")||45)})})});let xa=M.querySelector("[data-gps-webhook-fold]");xa&&xa.addEventListener("toggle",()=>{f=xa.open}),M.querySelectorAll("[data-gps-wh-tpl]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation(),f=!0;let we=D.getAttribute("data-gps-wh-tpl")||"",Ze=M.querySelector("[data-gps-webhook-url]");Ze&&(Ze.value=we,Ze.focus())})}),M.querySelector("[data-gps-save-webhook]")?.addEventListener("click",D=>{D.stopPropagation(),f=!0;let fe=(M.querySelector("[data-gps-webhook-url]")?.value||"").trim();if(fe&&!/^https?:\/\//i.test(fe)){g="URL \u9700\u4EE5 http:// \u6216 https:// \u5F00\u5934";let we=M.querySelector("[data-gps-webhook-status]");we&&(we.style.display="",we.textContent=g);return}g=fe?"\u5DF2\u4FDD\u5B58 Webhook \u5730\u5740":"\u5DF2\u6E05\u9664 Webhook \u5730\u5740",_e("remind",{awayWebhookUrl:fe})}),M.querySelector("[data-gps-test-webhook]")?.addEventListener("click",D=>{D.stopPropagation(),f=!0;let fe=(M.querySelector("[data-gps-webhook-url]")?.value||"").trim();if(!fe||!/^https?:\/\//i.test(fe)){g="\u8BF7\u5148\u586B\u5199\u6709\u6548\u7684 http(s):// Webhook URL";let pt=M.querySelector("[data-gps-webhook-status]");pt&&(pt.style.display="",pt.textContent=g);return}b=!0,g="\u6B63\u5728\u53D1\u9001\u6D4B\u8BD5\u63A8\u9001...",t({type:"webhookTest",url:fe});let we=M.querySelector("[data-gps-webhook-status]");we&&(we.style.display="",we.textContent=g);let Ze=M.querySelector("[data-gps-test-webhook]");Ze&&(Ze.disabled=!0,Ze.textContent="\u53D1\u9001\u4E2D\u2026")}),M.querySelector("[data-gps-wh-compact-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),f=!0,_e("remind",{webhookOnAutoCompact:!be})}),M.querySelector("[data-gps-wh-quota-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),f=!0,_e("remind",{webhookOnQuotaAlert:!ye})});let na=M.querySelector("[data-gps-model-fold]");na&&na.addEventListener("toggle",()=>{y=na.open}),M.querySelectorAll("[data-gps-proto]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation(),y=!0;let we=D.getAttribute("data-gps-proto")==="openai"?"openai":"gemini";W?.settings?.chatProvider&&(W.settings.chatProvider.protocol=we),t({type:"settings",patch:{chatProvider:{protocol:we}}}),U(M,"advanced"),Q()})}),M.querySelector("[data-gps-save-provider]")?.addEventListener("click",D=>{D.stopPropagation(),y=!0;let fe=M.querySelector("[data-gps-baseurl]")?.value||"",we=M.querySelector("[data-gps-model]")?.value||"",Ze=M.querySelector("[data-gps-apikey]")?.value||"",pt={protocol:re,baseUrl:fe,model:we};Ze.trim()&&(pt.apiKey=Ze.trim()),t({type:"settings",patch:{chatProvider:pt}});let ct=M.querySelector("[data-gps-apikey]");ct&&(ct.value=""),U(M,"advanced")}),oe(M.querySelector("[data-gps-clear-key]"),"\u6E05 Key",()=>{y=!0,t({type:"settings",patch:{chatProvider:{clearApiKey:!0}}}),U(M,"advanced")});let qt=M.querySelector("[data-gps-report-fold]");qt&&qt.addEventListener("toggle",()=>{s=qt.open}),M.querySelector("[data-gps-praise-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("advanced",{praiseMode:!Nt})}),M.querySelector("[data-gps-subdlg-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("advanced",{subagentDialogue:!ie})}),M.querySelector("[data-gps-tok-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("advanced",{tokenReport:!Te},!0)}),M.querySelector("[data-gps-compact-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("advanced",{compactNotify:!ke})});let wa=D=>{let fe=Math.max(1,Math.min(50,Math.round(Number(D)||5)));_e("advanced",{quotaAlert:!0,quotaThreshold:fe}),r()};M.querySelectorAll("[data-gps-qth]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation(),wa(D.getAttribute("data-gps-qth"))})});let Vt=M.querySelector("[data-gps-qinput]");Vt&&Vt.addEventListener("change",D=>{D.stopPropagation(),wa(Vt.value)}),M.querySelector("[data-gps-quota-toggle]")?.addEventListener("click",D=>{D.stopPropagation(),_e("advanced",{quotaAlert:!ge})});let ra=M.querySelector("[data-gps-data-fold]");return ra&&ra.addEventListener("toggle",()=>{m=ra.open}),M.querySelectorAll("[data-gps-del-fact]").forEach(D=>{D.addEventListener("click",fe=>{fe.stopPropagation();let we=D.getAttribute("data-gps-del-fact");we&&(t({type:"deleteFact",id:we}),U(M,"advanced"))})}),oe(M.querySelector("[data-gps-clear-mem]"),"\u6E05\u7A7A\u8BB0\u5FC6",()=>{m=!0,t({type:"clearMemory"}),U(M,"advanced")}),oe(M.querySelector("[data-gps-clear-conv]"),"\u6E05\u7A7A\u4F1A\u8BDD",()=>{m=!0,t({type:"clearConversations"}),U(M,"advanced")}),!0}function L(I){if(!I||I.type!=="webhookTestResult")return!1;b=!1;let $=I.provider?String(I.provider):"webhook";g=I.ok?`\u6D4B\u8BD5\u6210\u529F (${$}${I.status?` \xB7 HTTP ${I.status}`:""})`:`\u6D4B\u8BD5\u5931\u8D25 (${$}): ${I.error||"\u672A\u77E5\u9519\u8BEF"}`;let H=document.getElementById(ia);if(H){let M=H.querySelector("[data-gps-webhook-status]");M&&(M.style.display="",M.textContent=g);let W=H.querySelector("[data-gps-test-webhook]");W&&(W.disabled=!1,W.textContent="\u6D4B\u8BD5\u63A8\u9001")}return!0}return{ensureSettingsMounted:Q,handleEvent:L}}var mo="gp_chat_pinned_v1",wl='<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 13V3.5M8 3.5L3.8 7.7M8 3.5L12.2 7.7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',kl='<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 2.5h4l-.6 4 2.1 2.2v1H4.5v-1l2.1-2.2L6 2.5Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/><path d="M8 9.7v4" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/></svg>',Ml='<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 3.2v9.6M3.2 8h9.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',Sl='<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',Al='<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 4.5C3 3.67 3.67 3 4.5 3h7c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5H7.2L4.2 13.4c-.3.24-.75.02-.75-.36V11H4.5C3.67 11 3 10.33 3 9.5v-5Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/><circle cx="6.2" cy="7" r="0.7" fill="currentColor"/><circle cx="8" cy="7" r="0.7" fill="currentColor"/><circle cx="9.8" cy="7" r="0.7" fill="currentColor"/></svg>',uo=[{cmd:"/pat",label:"\u6478\u6478\u5934",desc:"\u987A\u6BDB\u5145\u80FD"},{cmd:"/loaf",label:"\u8DB4\u4E0B",desc:"\u6258\u816E\u6B47\u4F1A\u513F"},{cmd:"/sleep",label:"\u6253\u76F9",desc:"\u7F29\u56E2\u5C0F\u7761"},{cmd:"/wake",label:"\u9192\u9192",desc:"\u77AC\u95F4\u6E05\u9192"},{cmd:"/drink",label:"\u559D\u6C34",desc:"\u8865\u6C34\u7EED\u547D"},{cmd:"/stretch",label:"\u4F38\u61D2\u8170",desc:"\u6D3B\u52A8\u80A9\u9888"},{cmd:"/float",label:"\u6F02\u6D6E",desc:"\u53CD\u91CD\u529B\u5DE1\u903B"},{cmd:"/vision",label:"\u770B\u5C4F",desc:"\u7785\u7785\u5F53\u524D\u5C4F\u5E55"}],fo=[{label:"\u6478\u5934",text:"/pat",kind:"cmd"},{label:"\u8DB4\u4E0B",text:"/loaf",kind:"cmd"},{label:"\u6253\u76F9",text:"/sleep",kind:"cmd"},{label:"\u770B\u5C4F",text:"/vision",kind:"cmd"}];function Jt(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function El(e){let t=String(e||"").trim();if(!t.startsWith("/")||/\s/.test(t))return[];let a=t.toLowerCase();if(a==="/")return uo.slice();let n=a.slice(1);return uo.filter(r=>r.cmd.toLowerCase().startsWith(a)||r.label.toLowerCase().includes(n)||r.desc.toLowerCase().includes(n))}function Tl(e){let t=String(e?.main?.status||""),a=!!e?.sentinel?.loopGuard?.active,n=Number(e?.meter?.pct||0),r=String(e?.sentinel?.contextSense?.band||""),i=null;return t==="error"||a?i={label:"\u7785\u7785\u62A5\u9519",text:"\u5E2E\u6211\u7785\u7785\u521A\u624D\u7684\u62A5\u9519\u539F\u56E0",kind:"ctx"}:n>=75||r==="HEAVY"||r==="FATIGUED"?i={label:"\u4E0A\u4E0B\u6587\u504F\u91CD",text:"\u5F53\u524D\u4E0A\u4E0B\u6587\u5FEB\u6EE1\u4E86\uFF0C\u5E2E\u6211\u603B\u7ED3\u4E0B\u91CD\u70B9\u5427",kind:"ctx"}:t==="celebrating"||t==="praising"?i={label:"\u5938\u5938\u6211",text:"\u521A\u641E\u5B9A\u4E00\u6CE2\u6D3B\uFF0C\u5FEB\u5938\u5938\u6211",kind:"ctx"}:t==="waiting_approval"&&(i={label:"\u770B\u4E0B\u5F85\u5BA1\u6279",text:"\u73B0\u5728\u5361\u5728\u5F85\u786E\u8BA4\u4E86\uFF0C\u5E2E\u6211\u770B\u770B\u8981\u6CE8\u610F\u5565",kind:"ctx"}),i?[i,...fo.slice(0,3)]:fo.slice()}function ho(e){return e?.chatOnline===!1?"\u804A\u804A\u5929\u6216\u8F93\u5165 / \u89E6\u53D1\u52A8\u4F5C":"Alt+G \u968F\u65F6\u804A \xB7 \u8F93\u5165 / \u9009\u52A8\u4F5C"}function Ll(){try{return globalThis.localStorage?.getItem?.(mo)==="1"}catch{return!1}}function Cl(e){try{globalThis.localStorage?.setItem?.(mo,e?"1":"0")}catch{}}function bo({getState:e,sendCmd:t,isAlive:a=()=>!0,ignoreOutsideEls:n=[],onOpenChange:r,onBeforeSend:i,onMoodState:o,onSound:p,onRender:h,applyAccent:l=Rn}={}){let u=!1,c=Ll(),d=!1,v=!1,f="",g="",b="",y=[],s=[],m=0,w="",x=document.createElement("div");x.className="gp-chat-pop",x.style.display="none",x.innerHTML='<div class="gp-chat-head"><span class="gp-chat-title"><span class="gp-chat-dot"></span><span class="gp-chat-name">Gemini \u5A18</span><span class="gp-chat-aff"></span></span><div class="gp-chat-actions"><button type="button" class="gp-chat-icon-btn gp-chat-pin" title="\u9489\u4F4F\u5BF9\u8BDD\u7A97" aria-label="\u9489\u4F4F\u5BF9\u8BDD\u7A97" aria-pressed="false">'+kl+'</button><button type="button" class="gp-chat-icon-btn gp-chat-clear" title="\u5F00\u542F\u65B0\u5BF9\u8BDD" aria-label="\u5F00\u542F\u65B0\u5BF9\u8BDD" style="display:none">'+Ml+'</button><button type="button" class="gp-chat-icon-btn gp-chat-close" title="\u6536\u8D77 (Esc)" aria-label="\u6536\u8D77">'+Sl+'</button></div></div><div class="gp-chat-thread" style="display:none"></div><div class="gp-chat-chips"></div><div class="gp-chat-input-wrap"><div class="gp-slash-menu" style="display:none"></div><form class="gp-chat-form"><input class="gp-chat-input" type="text" placeholder="'+Jt(ho(e?.()))+'" /><button class="gp-chat-send" type="submit" title="\u53D1\u9001" aria-label="\u53D1\u9001">'+wl+"</button></form></div>";let S=document.createElement("button");S.type="button",S.className="gp-chat-fab",S.title="\u968F\u624B\u804A (Alt+G)",S.setAttribute("aria-label","\u968F\u624B\u804A (Alt+G)"),S.innerHTML=Al+'<span class="gp-chat-fab-label">\u968F\u624B\u804A</span>';let z=x.querySelector(".gp-chat-name"),U=x.querySelector(".gp-chat-aff"),oe=x.querySelector(".gp-chat-pin"),N=x.querySelector(".gp-chat-clear"),Q=x.querySelector(".gp-chat-close"),L=x.querySelector(".gp-chat-thread"),I=x.querySelector(".gp-chat-chips"),$=x.querySelector(".gp-slash-menu"),H=x.querySelector(".gp-chat-form"),M=x.querySelector(".gp-chat-input"),W=x.querySelector(".gp-chat-send");function X(){oe&&(oe.classList?.toggle?.("is-pinned",c),oe.setAttribute("aria-pressed",c?"true":"false"),oe.title=c?"\u53D6\u6D88\u9489\u4F4F":"\u9489\u4F4F\u5BF9\u8BDD\u7A97")}X();function O(A){let k=A||e?.()?.settings?.skin||"default";return l(x,k,!1)}function K(){if(!W)return;let A=!!String(M?.value||"").trim()&&!d;W.disabled=d,W.classList?.toggle?.("is-ready",A)}function G(A=e?.()){let k=A?.affinity?.label||"",Y=(A?.tonePresets||[]).find(te=>te.id===(A?.settings?.tonePreset||"catgirl"));z&&(z.textContent=Y?.label||"Gemini \u5A18"),U&&(U.textContent=k),M&&(M.placeholder=ho(A))}function E(){if(!L)return;let A=y.length>0;if(L.style.display=A?"":"none",N&&(N.style.display=A?"":"none"),I&&(I.style.display=A?"none":""),!A){L.innerHTML="";return}L.innerHTML=y.map(k=>k.role==="user"?'<div class="gp-chat-msg is-user">'+Jt(k.text)+"</div>":k.role==="seed"?'<div class="gp-chat-msg is-seed">'+Jt(k.text)+"</div>":'<div class="gp-chat-msg is-model"'+(k.streaming?' data-gp-stream="1"':"")+">"+Jt(k.text)+"</div>").join(""),L.scrollTop=L.scrollHeight||0}function Z(A=e?.(),k=!1){if(!I)return;let Y=Tl(A),te=Y.map(P=>P.kind+":"+P.label+":"+P.text).join("|");if(!k&&te===w&&I.innerHTML)return;w=te,I.innerHTML=Y.map(P=>'<button type="button" class="gp-chat-chip'+(P.kind==="ctx"?" is-ctx":"")+'" data-gp-chip-text="'+Jt(P.text)+'" title="'+Jt(P.text)+'">'+Jt(P.label)+"</button>").join("");let C=I.querySelectorAll(".gp-chat-chip")||[];for(let P of C)P.addEventListener("mousedown",ee=>{ee?.stopPropagation?.()}),P.addEventListener("click",ee=>{ee?.stopPropagation?.();let ie=P.getAttribute("data-gp-chip-text")||"";ie&&_(ie)})}function J(){s=[],m=0,$&&($.style.display="none",$.innerHTML="")}function V(){if(!$)return;if(!s.length){$.style.display="none",$.innerHTML="";return}$.style.display="",$.innerHTML=s.map((k,Y)=>'<button type="button" class="gp-slash-item'+(Y===m?" is-active":"")+'" data-gp-slash-cmd="'+Jt(k.cmd)+'"><span class="gp-slash-cmd">'+Jt(k.cmd)+'</span><span class="gp-slash-desc">'+Jt(k.label+" \xB7 "+k.desc)+"</span></button>").join("");let A=$.querySelectorAll(".gp-slash-item")||[];for(let k of A)k.addEventListener("mousedown",Y=>{Y?.preventDefault?.(),Y?.stopPropagation?.()}),k.addEventListener("click",Y=>{Y?.stopPropagation?.();let te=k.getAttribute("data-gp-slash-cmd")||"";te&&_(te)})}function ae(A=e?.()){let k=A?.settings||{},Y=k.displayMode==="desktop";S.classList?.toggle?.("is-always",!!k.quickChatPill),S.style.display=!u&&!Y?"":"none"}function se(A=e?.()){G(A),Z(A,!1),ae(A),O(A?.settings?.skin||"default")}function ce({seedLine:A=""}={}){u=!0,x.style.display="";let k=e?.();se(k);let Y=Mn(String(A||"").trim());if(Y){let te=y[y.length-1];(!te||te.text!==Y)&&(y.push({role:"seed",text:Y}),y.length>10&&(y=y.slice(-10)))}E(),K(),v||(v=!0,t?.({type:"chatHistory",sessionId:f||void 0})),r?.(!0),setTimeout(()=>{try{M?.focus?.()}catch{}},20)}function j(){u&&(u=!1,x.style.display="none",J(),ae(e?.()),r?.(!1))}function T(A){u?j():ce(A)}function _(A){let k=String(A||"").trim();return!k||d?!1:(i?.(),d=!0,b="",y.push({role:"user",text:k}),y.push({role:"model",text:"\u2026",streaming:!0}),y.length>10&&(y=y.slice(-10)),M&&(M.value=""),J(),E(),K(),h?.(!0),t?.({type:"chatSend",sessionId:f||void 0,message:k}),!0)}function B(A){if(!A||typeof A!="object")return!1;if(A.type==="chatHistory"){if(A.sessionId&&(f=A.sessionId),A.reset)return y=[],d=!1,b="",E(),Z(e?.(),!0),K(),!0;if(!d){let k=Array.isArray(A.messages)?A.messages.slice(-6).map(C=>({role:C.role==="user"?"user":"model",text:String(C.text||""),mood:C.mood||""})):[],Y=y.filter(C=>C.role==="seed"),te=k.slice();for(let C of Y)te.some(P=>P.text===C.text)||te.push(C);y=te.slice(-8),E(),K()}return!0}if(A.type==="start")return!f&&A.sessionId&&(f=A.sessionId),A.requestId&&(g=A.requestId),!0;if(A.type!=="mood"&&A.type!=="delta"&&A.type!=="done"&&A.type!=="error")return!1;if(A.sessionId&&f&&A.sessionId!==f||A.requestId&&g&&A.requestId!==g)return!0;if(A.type==="mood"&&A.mood)return o?.(A.mood,b||"\u2026",6500),p?.(A.mood==="redhot"||A.mood==="puffed"?"ANGRY":"CHIME"),!0;if(A.type==="delta"&&A.text){b+=A.text;let k=y[y.length-1];k&&k.role==="model"&&(k.text=b);let Y=L?.querySelector?.('[data-gp-stream="1"]');return Y?(Y.textContent=b,L&&(L.scrollTop=L.scrollHeight||0)):E(),!0}if(A.type==="done"){d=!1;let k=String(A.text||b||"").trim(),Y=y[y.length-1];return Y&&Y.role==="model"?(Y.text=k||Y.text,Y.streaming=!1):k&&y.push({role:"model",text:k}),E(),K(),A.mood&&k?o?.(A.mood,k,5600):h?.(!0),p?.("SPARKLE"),!0}if(A.type==="error"){d=!1;let k="\u521A\u521A\u8D70\u795E\u4E86\u4E00\u4E0B\uFF0C\u518D\u8BF4\u4E00\u904D\u597D\u4E0D\u597D\u55B5~",Y=y[y.length-1];return Y&&Y.role==="model"?(Y.text=k,Y.streaming=!1):y.push({role:"model",text:k}),E(),K(),o?.("","",0),!0}return!1}for(let A of["mousedown","click","dblclick","contextmenu"])x.addEventListener(A,k=>{k?.stopPropagation?.()});S.addEventListener("mousedown",A=>{A?.stopPropagation?.()}),S.addEventListener("click",A=>{A?.stopPropagation?.(),T()}),oe?.addEventListener("click",A=>{A?.stopPropagation?.(),c=!c,Cl(c),X()}),N?.addEventListener("click",A=>{A?.stopPropagation?.(),t?.({type:"chatReset",sessionId:f||void 0})}),Q?.addEventListener("click",A=>{A?.stopPropagation?.(),j()}),M?.addEventListener("input",()=>{K(),s=El(M.value),m=0,V()}),x.addEventListener("keydown",A=>{if(A){if(s.length&&!A.isComposing){if(A.key==="ArrowDown"){A.preventDefault?.(),A.stopPropagation?.(),m=(m+1)%s.length,V();return}if(A.key==="ArrowUp"){A.preventDefault?.(),A.stopPropagation?.(),m=(m-1+s.length)%s.length,V();return}if(A.key==="Tab"||A.key==="Enter"){A.preventDefault?.(),A.stopPropagation?.();let k=s[m];k&&_(k.cmd);return}if(A.key==="Escape"){A.preventDefault?.(),A.stopPropagation?.(),J();return}}A.key==="Escape"&&!A.isComposing&&u&&(A.preventDefault?.(),A.stopPropagation?.(),j())}}),H?.addEventListener("submit",A=>{A?.preventDefault?.(),A?.stopPropagation?.(),_(M?.value||"")});let R=A=>{if(!(!a()||!A)&&A.altKey&&!A.ctrlKey&&!A.metaKey&&!A.shiftKey){let k=String(A.key||"").toLowerCase();(A.code==="KeyG"||k==="g")&&(A.preventDefault?.(),T())}},q=A=>{if(!a()||!u||c||!A)return;let k=A.target;if(!(k&&(x.contains?.(k)||S.contains?.(k)))){for(let Y of n)if(Y&&k&&Y.contains?.(k))return;j()}};return globalThis.window?.addEventListener?.("keydown",R),globalThis.document?.addEventListener?.("mousedown",q),Z(e?.(),!0),ae(e?.()),{el:x,fabEl:S,isOpen:()=>u,isPinned:()=>c,isWaiting:()=>d,getSessionId:()=>f,getMessages:()=>y.slice(),open:ce,close:j,toggle:T,sendMessage:_,syncAccent:O,syncContext:se,handleEvent:B,destroy(){try{globalThis.window?.removeEventListener?.("keydown",R)}catch{}try{globalThis.document?.removeEventListener?.("mousedown",q)}catch{}}}}var zt=Object.freeze({DETACHED:"DETACHED",MOUNTING:"MOUNTING",MOUNTED:"MOUNTED",DEGRADED:"DEGRADED",RECOVERING:"RECOVERING"});function yo({findAnchor:e,isConnected:t,mountToAnchor:a,debounceMs:n=120,baseBackoffMs:r=300,maxBackoffMs:i=8e3,degradeThreshold:o=5,nowMs:p=()=>Date.now(),onStateChange:h=()=>{}}={}){let l=zt.DETACHED,u=0,c=0,d=0,v="init",f=!1,g=!1,b=null,y=null;function s(N,Q){if(Q&&(v=String(Q)),l!==N){l=N;try{h(w())}catch{}}}function m(){b&&(clearTimeout(b),b=null),y&&(clearTimeout(y),y=null)}function w(){return{state:l,failCount:u,remountCount:c,nextRetryAt:d,lastReason:v}}function x(N){g||y||(y=setTimeout(()=>{y=null,g||S("backoff_retry")},Math.max(20,N)))}function S(N="probe"){if(g)return!1;let Q=p();if(l===zt.MOUNTED){if(typeof t=="function"?!!t():!0)return!0;s(zt.RECOVERING,N||"detached_from_dom")}else if(l===zt.DEGRADED){if(N!=="dom_mutation"&&N!=="manual")return!1;s(zt.RECOVERING,N)}else if(l===zt.DETACHED){if(d>Q&&N==="probe")return!1;s(zt.MOUNTING,N)}let L=typeof e=="function"?e():null;if(L&&typeof a=="function"&&a(L))return f&&l===zt.RECOVERING&&(c+=1),f=!0,u=0,d=0,y&&(clearTimeout(y),y=null),s(zt.MOUNTED,N||"mounted"),!0;if(u+=1,u>=o)return d=0,y&&(clearTimeout(y),y=null),s(zt.DEGRADED,N||"anchor_missing_degraded"),!1;let I=Math.min(i,r*Math.pow(2,Math.max(0,u-1)));return d=Q+I,s(zt.DETACHED,N||"anchor_missing"),x(I),!1}function z(N="dom_mutation"){g||b||(b=setTimeout(()=>{b=null,g||S(N)},Math.max(10,n)))}function U(){g||(m(),u=0,d=0,f=!1,s(zt.DETACHED,"reset"))}function oe(){g=!0,m()}return{probe:S,scheduleProbe:z,reset:U,destroy:oe,getSnapshot:w}}function vo({autoHideMs:e=7e3,storageKey:t="gp_seen_celebrate_turn_id",storage:a=null,nowFn:n=()=>Date.now(),onChange:r=null}={}){let i=new Set;try{let x=a?.getItem?.(t);x&&i.add(String(x))}catch{}let o="",p="",h=e,l=0,u=!1,c=!1,d=!1,v=null;function f(){v&&(clearTimeout(v),v=null)}function g(x){if(x){i.add(x);try{a?.setItem?.(t,x)}catch{}}}function b(x){f();let S=Math.max(0,Number(x)||0);if(S===0){d=!0,l=0,typeof r=="function"&&r();return}l=n()+S,v=setTimeout(()=>{if(v=null,u){h=0;return}d=!0,h=0,l=0,typeof r=="function"&&r()},S)}function y(x={},S={}){let z=n(),U=x?.status||"",oe=String(x?.turnId||"").trim(),N=String(x?.reactionText||"").trim();if(U!=="celebrating"||!oe||!N)return o&&U!=="celebrating"&&(f(),o="",p="",c=!1,d=!1,h=e,l=0),{visible:!1,text:"",turnId:""};if(o===oe&&!c&&!d&&!u&&l>0&&z>=l&&(d=!0,h=0,l=0,f()),oe!==o){if(i.has(oe))return{visible:!1,text:"",turnId:oe,deduped:!0};g(oe),o=oe,p=N,c=!1,d=!1,h=e,typeof S.hovered=="boolean"&&(u=S.hovered),u?(f(),l=0):b(e)}else N!==p&&!c&&!d&&(p=N);let Q=!!(o&&p&&!c&&!d);return{visible:Q,text:Q?p:"",turnId:o,dismissed:c,expired:d}}function s(x){let S=!!x;if(S===u||(u=S,!o||c||d))return;let z=n();u?(l>0&&(h=Math.max(250,l-z)),f(),l=0):b(Math.max(250,h))}function m(){return o?(c=!0,d=!0,h=0,l=0,f(),g(o),typeof r=="function"&&r(),!0):!1}function w(){f()}return{sync:y,setHover:s,dismiss:m,dispose:w,isActive:()=>!!(o&&p&&!c&&!d),getState:()=>({activeTurnId:o,activeText:p,hovered:u,dismissed:c,expired:d,remainingMs:h})}}var an=450,Bn=2600;function xo(){return{firstSeenAt:new Map,armedUntil:new Map}}function wo(e,t=Date.now(),a){if(!a||!a.firstSeenAt)return;let n=new Set;for(let r of e||[])!r||!r.id||(n.add(r.id),a.firstSeenAt.has(r.id)||a.firstSeenAt.set(r.id,t));for(let r of Array.from(a.firstSeenAt.keys()))n.has(r)||(a.firstSeenAt.delete(r),a.armedUntil?.delete(r))}function ko({confId:e,decision:t,riskLevel:a="low",nowMs:n=Date.now(),state:r}={}){if(String(t||"").toLowerCase()==="reject")return{allowed:!0,reason:"ok"};if(!e||!r)return{allowed:!0,reason:"ok"};let o=r.firstSeenAt?.get(e);if(typeof o=="number"){let p=n-o;if(p>=0&&p<an)return{allowed:!1,reason:"cooling",remainingMs:an-p}}if(a==="high"){let p=r.armedUntil?.get(e)||0;return n>p?(r.armedUntil?.set(e,n+Bn),{allowed:!1,reason:"needs_arm",remainingMs:Bn}):(r.armedUntil?.delete(e),{allowed:!0,reason:"ok",ackHighRisk:!0})}return{allowed:!0,reason:"ok"}}function _l(e){return e==="plan_review"?'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="2.5" width="10" height="11" rx="1.5"/><path d="M5.5 6h5M5.5 8.8h5M5.5 11.4h3"/></svg>':e==="turn_done"?'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg>':'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5L14 13H2L8 2.5z"/><path d="M8 6.5v3M8 11.3h.01"/></svg>'}function Mo({surface:e="desktop",items:t=[],maxVisible:a=4,guardState:n=null,nowMs:r=Date.now()}={}){let i=Array.isArray(t)?t:[];if(!i.length)return"";let o=i.slice(0,Math.max(1,a)),p=Math.max(0,i.length-o.length),h=e==="desktop",l=o.map(c=>{let d=c.kind==="plan_review"?"plan":c.kind==="turn_done"?"done":"",v=_l(c.kind),f=c.kind==="plan_review"?`${v}\u7B49\u62CD\u677F`:c.kind==="turn_done"?`${v}\u5DF2\u5B8C\u6210`:`${v}\u5F85\u5BA1\u6279`,g=Fe(c.id),b=c.riskLevel||"low",y=b==="high",s=n?.firstSeenAt?.get(c.id),m=typeof s=="number"&&r-s>=0&&r-s<an,w=y&&(n?.armedUntil?.get(c.id)||0)>=r,x=(m?" is-cooling":"")+(w?" is-armed":""),S=w?"\u518D\u70B9\u786E\u8BA4":"\u5141\u8BB8",z=w?"\u518D\u70B9\u786E\u8BA4":"\u540C\u610F\u7EE7\u7EED",U="";if(h){c.kind==="approval"&&c.canQuickAction?U='<div class="conf-actions"><button class="conf-act allow'+x+'" data-conf-act="allow" data-conf-id="'+g+'">'+S+'</button><button class="conf-act reject" data-conf-act="reject" data-conf-id="'+g+'">\u62D2\u7EDD</button></div>':c.kind==="plan_review"&&(U='<div class="conf-actions">'+(c.canQuickAction?'<button class="conf-act allow'+x+'" data-conf-act="allow" data-conf-id="'+g+'">'+z+'</button><button class="conf-act" data-conf-focus="1" data-conf-id="'+g+'">\u53BB\u67E5\u770B</button>':'<button class="conf-act allow" data-conf-focus="1" data-conf-id="'+g+'">\u53BB\u62CD\u677F</button>')+'<button class="conf-act" data-conf-dis="'+g+'">\u5DF2\u5904\u7406</button></div>');let N=y?'<span class="conf-kind risk">\u9AD8\u5371</span>':"";return'<div class="conf-card'+(y?" conf-risk-high":"")+'" data-conf-id="'+g+'" data-risk="'+Fe(b)+'" data-conf-wt="'+Fe(c.windowTitle||"")+'" data-conf-pn="'+Fe(c.projectName||"")+'"><div class="conf-head"><span class="conf-proj"><span class="conf-dot" style="background:'+Fe(c.projectColor||"#a1a1aa")+'"></span>'+Fe((c.projectName||"Antigravity")+" \xB7 "+(c.sessionTitle||""))+'</span><span class="conf-right">'+N+'<span class="conf-kind '+d+'">'+f+'</span><span class="conf-time">'+(c.elapsedSec||0)+'s</span><button class="conf-dismiss" title="\u5FFD\u7565" data-conf-dis="'+g+'">\xD7</button></span></div><div class="conf-sum">'+Fe(c.summary||"")+"</div>"+U+"</div>"}c.kind==="approval"&&c.canQuickAction?U='<div class="gp-card-acts"><button type="button" class="gp-card-act allow'+x+'" data-gpc-act="allow" data-gpc-id="'+g+'">'+S+'</button><button type="button" class="gp-card-act reject" data-gpc-act="reject" data-gpc-id="'+g+'">\u62D2\u7EDD</button></div>':c.kind==="plan_review"&&(U=c.canQuickAction?'<div class="gp-card-acts"><button type="button" class="gp-card-act allow'+x+'" data-gpc-act="allow" data-gpc-id="'+g+'">'+z+'</button><button type="button" class="gp-card-act" data-gpc-focus="'+g+'">\u53BB\u67E5\u770B</button><button type="button" class="gp-card-act" data-gpc-del="'+g+'">\u5DF2\u5904\u7406</button></div>':'<div class="gp-card-acts"><button type="button" class="gp-card-act" data-gpc-focus="'+g+'">\u53BB\u62CD\u677F</button><button type="button" class="gp-card-act" data-gpc-del="'+g+'">\u5DF2\u5904\u7406</button></div>');let oe=y?'<span class="gp-card-kind risk">\u9AD8\u5371</span>':"";return'<div class="gp-card'+(y?" gp-risk-high":"")+'" data-gpc-card="'+g+'" data-risk="'+Fe(b)+'"><div class="gp-card-head"><span class="gp-card-proj"><span class="gp-card-dot" style="background:'+Fe(c.projectColor||"#a1a1aa")+'"></span>'+Fe((c.projectName||"Antigravity")+" \xB7 "+(c.sessionTitle||""))+'</span><span class="gp-card-meta">'+oe+'<span class="gp-card-kind '+d+'">'+f+"</span><span>"+(c.elapsedSec||0)+'s</span><button type="button" class="gp-card-del" data-gpc-del="'+g+'" title="\u5FFD\u7565">\xD7</button></span></div><div class="gp-card-sum">'+Fe(c.summary||"")+"</div>"+U+"</div>"}).join("");if(h){let c=p>0?'<div class="conf-overflow"><span>+'+p+' \u6761\u5F85\u786E\u8BA4</span><button class="conf-dismiss" id="btnDismissAllConf" title="\u5FFD\u7565\u5168\u90E8">\u5FFD\u7565\u5168\u90E8</button></div>':"";return'<div class="approval-stack" id="approvalStack">'+l+c+"</div>"}let u=p>0?'<div class="gp-stack-more"><span>+'+p+' \u6761\u5F85\u786E\u8BA4</span><button type="button" class="gp-card-del" data-gpc-clear="1" title="\u5FFD\u7565\u5168\u90E8">\u5FFD\u7565\u5168\u90E8</button></div>':"";return l+u}function Ta(e,t){let a=[0];for(let o=1;o<e.length;o++)a.push(a.at(-1)+Math.hypot(e[o][0]-e[o-1][0],e[o][1]-e[o-1][1]));let n=Math.max(0,Math.min(1,t))*a.at(-1),r=1;for(;r<e.length-1&&a[r]<n;)r++;let i=(n-a[r-1])/Math.max(1e-9,a[r]-a[r-1]);return e[r-1].map((o,p)=>o+(e[r][p]-o)*i)}var $r=e=>e.slice(1).reduce((t,a,n)=>t+Math.hypot(a[0]-e[n][0],a[1]-e[n][1]),0);function Pl(e,t){let a=0,n=$r(e),r=[];for(let o=1;o<e.length;o++){let p=e[o-1],h=e[o],l=h[0]-p[0],u=h[1]-p[1],c=Math.hypot(l,u);for(let d=1;d<t.length;d++){let v=t[d-1],f=t[d],g=f[0]-v[0],b=f[1]-v[1],y=l*b-u*g;if(Math.abs(y)<1e-9)continue;let s=((v[0]-p[0])*b-(v[1]-p[1])*g)/y,m=((v[0]-p[0])*u-(v[1]-p[1])*l)/y;s>=-1e-8&&s<=1+1e-8&&m>=-1e-8&&m<=1+1e-8&&r.push((a+s*c)/n)}a+=c}let i=r.filter((o,p)=>r.findIndex(h=>Math.abs(o-h)<1e-7)===p);if(i.length!==1)throw new RangeError("Each tier must cross every column exactly once");return i[0]}function qo(e){let t=!!(e.seams?.length||e.tiers?.length),a=e.seams?.length||(e.columns??8),n=e.seams?.length?e.seams:Array.from({length:a},(u,c)=>[Ta(e.waist,c/(a-1)),Ta(e.hem,c/(a-1))]);if(t&&n.some(u=>$r(u)<1))throw new RangeError("Columns must have nonzero source length");let r=n.map(u=>[0,...e.tiers?.length?e.tiers.map(c=>Pl(u,c)):[.5],1]);for(let u of r)if(u.some((c,d)=>d>0&&c-u[d-1]<.001))throw new RangeError("Tier intersections must be ordered from waist to hem, with nonzero links");let i=r[0].length-1,o=t?Math.max(2,Math.ceil(((e.rows??5)-1)/i)):0,p=t?i*o+1:e.rows??5,h=new Float64Array(p*a*2),l=[];for(let u=0;u<a;u++){l[u]=[];for(let c=0;c<p;c++){let d=t?Math.min(i-1,Math.floor(c/o)):0,v=t?(c-d*o)/o:c/(p-1),f=t?r[u][d]+(r[u][d+1]-r[u][d])*v:v;l[u].push(f),h.set(Ta(n[u],f),(c*a+u)*2)}}if(t)for(let u=0;u<p-1;u++)for(let c=0;c<a-1;c++){let d=(u*a+c)*2,v=d+2,f=d+a*2,g=f+2,b=(y,s,m)=>(h[s]-h[y])*(h[m+1]-h[y+1])-(h[s+1]-h[y+1])*(h[m]-h[y]);if(b(d,v,g)<=1e-6||b(d,g,f)<=1e-6)throw new RangeError("Columns must be ordered left to right without crossing")}return{custom:t,cols:a,rows:p,rest:h,seams:n,joints:r,fractions:l,lengths:n.map($r),top:n.map(u=>u[0])}}var qe=(e,t,a)=>{(typeof e!="number"||!Number.isFinite(e))&&a.push(`${t}: expected a finite number`)},bt=(e,t,a)=>{qe(e,t,a),typeof e=="number"&&e<=0&&a.push(`${t}: must be positive`)},pa=(e,t,a)=>{qe(e,t,a),typeof e=="number"&&e<0&&a.push(`${t}: must be nonnegative`)},Fl=(e,t,a)=>{pa(e,t,a),typeof e=="number"&&(!Number.isInteger(e)||e>8)&&a.push(`${t}: expected an integer from 0 to 8`)},$t=(e,t,a)=>{bt(e,t,a),typeof e=="number"&&!Number.isInteger(e)&&a.push(`${t}: expected an integer`)},nn=(e,t,a)=>{qe(e,t,a),typeof e=="number"&&!Number.isInteger(e)&&a.push(`${t}: expected an integer`)},zn=(e,t,a)=>{(typeof e!="string"||!e.trim())&&a.push(`${t}: expected a non-empty string`)},Ct=(e,t=0,a=1/0)=>(n,r,i)=>{if(!Array.isArray(n)){i.push(`${r}: expected an array`);return}(n.length<t||n.length>a)&&i.push(`${r}: expected ${t}..${a} items`),n.forEach((o,p)=>e(o,`${r}[${p}]`,i))},Ke=Ct(qe,2,2),St=(e,t,a)=>{Ke(e,t,a),Array.isArray(e)&&e.length===2&&e[0]>=e[1]&&a.push(`${t}: start must be less than end`)},Ue=(e,t=[])=>(a,n,r)=>{if(!a||typeof a!="object"||Array.isArray(a)){r.push(`${n}: expected an object`);return}let i=a;for(let[o,p]of Object.entries(e))i[o]===void 0&&t.includes(o)||p(i[o],`${n}.${o}`,r)},pn={cx:qe,cy:qe,rx:bt,ry:bt},Qt=Ue(pn),qa=Ct(Ke,3),oa=Ct(Ke,2),ja=(e,t,a)=>{qe(e,t,a),typeof e=="number"&&(e<0||e>1)&&a.push(`${t}: must be between 0 and 1`)},Ol=e=>Ue({version:(t,a,n)=>{t!==1&&n.push(`${a}: only version 1 is supported`)},image:Ue({width:$t,height:$t}),head:Ue({...pn,shiftX:qe,shiftY:qe,pivotX:qe,pivotY:qe,maxRoll:qe,weightBand:St,turnBand:St,weightOutline:qa,weightFeather:bt},["weightOutline","weightFeather"]),body:Ue({pivotX:qe,pivotY:qe,maxRoll:qe,breathBand:St,rollBand:St,chest:Qt,shoulders:Ct(Qt),hip:Ue({shift:qe,band:St})},["hip"]),face:Ue({nose:Qt,mouth:Qt,eyeA:Qt,eyeB:Qt,earL:Qt,earR:Qt,brow:Ue({...pn,band:St}),jaw:Ue({...pn,band:St})}),buns:Ue({bunL:Qt,bunR:Qt},["bunL","bunR"]),eyes:Ct(Ue({opening:qa,roi:qa,x0:qe,x1:qe,top:Ct(qe,24,24),bot:Ct(qe,24,24)},e?["x0","x1","top","bot"]:[]),2,2),mouth:Ue({cx:qe,cy:qe,angle:qe,halfLen:bt,bow:qe,area:Ue({...pn,angle:qe})}),cheeks:Ct(Ke,2,2),strands:Ct(Ue({name:zn,nodes:oa,sigma:bt,k:bt,max:bt})),accessories:Ct(Ue({name:zn,pivot:Ke,tip:Ke,split:ja,box:Ct(nn,4,4),color:Ue({redness:ja,minRed:qe})})),hand:Ue({outline:qa,jaw:oa,jawRange:St,background:qa,elbow:Ke,wrist:Ke,knuckle:Ke,contact:Ke,forearmShare:ja,armBand:St,wristBand:St,handBand:St,fingerXBand:St,fingerYBand:St,pinBand:St}),cloth:Ct(Ue({name:zn,outline:qa,waist:oa,hem:oa,columns:$t,rows:$t,stiffness:bt,damping:bt,max:bt,tierGain:bt,highModeDamping:bt,responseGain:bt,swing:bt,follow:ja,cohesion:Fl,wind:pa,behind:(t,a,n)=>{typeof t!="boolean"&&n.push(`${a}: expected a boolean`)},parent:zn,scale:bt,seams:Ct(oa,0,64),tiers:Ct(oa,0,8)},["tierGain","highModeDamping","seams","tiers","responseGain","columns","rows","stiffness","damping","max","swing","follow","cohesion","wind","behind","parent","scale"])),legs:Ue({spine:ja,bob:pa,twist:pa,pelvis:Ke,shift:pa,tilt:pa,bend:pa,band:St,split:oa,left:Ue({hip:Ke,knee:Ke,ankle:Ke}),right:Ue({hip:Ke,knee:Ke,ankle:Ke})},["spine","bob","twist"]),arms:Ue({swing:pa,bend:pa,inward:ja,left:Ue({shoulder:Ke,elbow:Ke,wrist:Ke,split:oa}),right:Ue({shoulder:Ke,elbow:Ke,wrist:Ke,split:oa})},["swing","bend","inward"]),mesh:Ue({baseCell:$t,fine:Ue({x0:nn,x1:nn,y0:nn,y1:nn,cell:$t}),handCell:$t,tasselCell:$t,eyeBallCell:$t,eyeCell:$t,spriteCell:$t,clothCell:$t},["clothCell"]),view:Ue({padTop:qe,padSide:qe,gazeCenter:Ke,irisTravel:bt},["gazeCenter","irisTravel"])},["buns","strands","accessories","hand","cloth","legs","arms"]);function jo(e,t={}){let a=[];if(Ol(t.draft??!1)(e,"rig",a),a.length)return a;let n=e;n.eyes.forEach((i,o)=>{let p=["x0","x1","top","bot"];if(!(t.draft&&p.every(h=>i[h]===void 0))){if(p.some(h=>i[h]===void 0)){a.push(`rig.eyes[${o}]: supply all x0/x1/top/bot fields or omit all in a draft`);return}i.x0>=i.x1&&a.push(`rig.eyes[${o}].x1: must exceed x0`),i.top.some((h,l)=>h>i.bot[l])&&a.push(`rig.eyes[${o}].top: must not exceed bottom curve`)}}),(n.mesh.fine.x0>=n.mesh.fine.x1||n.mesh.fine.y0>=n.mesh.fine.y1)&&a.push("rig.mesh.fine: rectangle must have positive area"),(n.view.padTop<=-1||n.view.padTop>=1||n.view.padSide<=-.5)&&a.push("rig.view: margins must leave a positive viewport");for(let[i,o]of(n.strands??[]).entries())o.nodes.some((p,h)=>h>0&&p[0]===o.nodes[h-1][0]&&p[1]===o.nodes[h-1][1])&&a.push(`rig.strands[${i}].nodes: consecutive nodes must differ`);for(let[i,o]of(n.accessories??[]).entries())(o.box[0]<0||o.box[1]<0||o.box[2]>n.image.width||o.box[3]>n.image.height)&&a.push(`rig.accessories[${i}].box: rectangle must stay inside the image`),(o.split<=0||o.split>=1)&&a.push(`rig.accessories[${i}].split: must be strictly between 0 and 1`),o.pivot.every((p,h)=>p===o.tip[h])&&a.push(`rig.accessories[${i}].tip: must differ from pivot`),(o.box[0]>=o.box[2]||o.box[1]>=o.box[3])&&a.push(`rig.accessories[${i}].box: rectangle must have positive area`);let r=new Set;if(n.legs){(n.legs.twist??0)>15&&a.push("rig.legs.twist: must be between 0 and 15 degrees");let i=n.legs;for(let o of["left","right"]){let p=i[o];i.band[0]<p.hip[1]&&p.hip[1]<p.knee[1]&&p.knee[1]<p.ankle[1]||a.push(`rig.legs.${o}: require band start < hip y < knee y < ankle y`)}i.split.some((o,p)=>p>0&&o[1]<=i.split[p-1][1])&&a.push("rig.legs.split: y coordinates must increase")}if(n.arms){(n.arms.swing??4)>10&&a.push("rig.arms.swing: must be between 0 and 10 degrees"),(n.arms.bend??6)>12&&a.push("rig.arms.bend: must be between 0 and 12 degrees");for(let i of["left","right"]){let o=n.arms[i],p=`rig.arms.${i}`;o.shoulder[1]<o.elbow[1]&&o.elbow[1]<o.wrist[1]||a.push(`${p}: require shoulder y < elbow y < wrist y`);for(let[h,l]of Object.entries({shoulder:[o.shoulder],elbow:[o.elbow],wrist:[o.wrist],split:o.split}))l.some(([u,c])=>u<0||c<0||u>=n.image.width||c>=n.image.height)&&a.push(`${p}.${h}: points must stay inside the image`);if(o.split.some((h,l)=>l>0&&h[1]<=o.split[l-1][1]))a.push(`${p}.split: y coordinates must increase`);else{let h=l=>{let u=0;for(;u<o.split.length-2&&l>o.split[u+1][1];)u++;let c=o.split[u],d=o.split[u+1],v=Math.max(0,Math.min(1,(l-c[1])/(d[1]-c[1])));return c[0]+(d[0]-c[0])*v};[o.elbow,o.wrist].some(([l,u])=>i==="left"?h(u)<=l:h(u)>=l)&&a.push(`${p}.split: must lie on the body side of elbow and wrist`)}}}for(let[i,o]of(n.cloth??[]).entries()){if((!/^[A-Za-z0-9_-]+$/.test(o.name)||r.has(o.name))&&a.push(`rig.cloth[${i}].name: must be a unique layer-safe name`),o.parent!==void 0&&!r.has(o.parent)&&a.push(`rig.cloth[${i}].parent: must name an earlier cloth entry`),((o.columns??2)<2||(o.rows??2)<2)&&a.push(`rig.cloth[${i}]: columns and rows must be at least 2`),o.seams?.length===1&&a.push(`rig.cloth[${i}].seams: at least two columns required`),o.seams?.length||o.tiers?.length){o.seams?.some(p=>p.some((h,l)=>l>0&&h[1]<=p[l-1][1]))&&a.push(`rig.cloth[${i}].seams: y must increase from waist to hem`);try{qo(o)}catch(p){a.push(`rig.cloth[${i}]: ${p instanceof Error?p.message:String(p)}`)}}r.add(o.name)}return a}function Hr(e){let t=jo(e);if(t.length)throw new Error(`Invalid rig:
${t.join(`
`)}`);return structuredClone(e)}var Rl=(e,t,a)=>{let n=Math.min(1,Math.max(0,(a-e)/(t-e)));return n*n*(3-2*n)},Bl=16;function Ho(e){let t=e?.weightOutline;if(!Array.isArray(t)||t.length<3)return null;let a=Number.isFinite(e.weightFeather)&&e.weightFeather>0?e.weightFeather:Bl;function n(r,i){let o=!1,p=1/0;for(let h=0,l=t.length-1;h<t.length;l=h++){let[u,c]=t[l],[d,v]=t[h];c>i!=v>i&&r<u+(i-c)*(d-u)/(v-c)&&(o=!o);let f=d-u,g=v-c,b=Math.min(1,Math.max(0,((r-u)*f+(i-c)*g)/(f*f+g*g||1)));p=Math.min(p,Math.hypot(r-u-f*b,i-c-g*b))}return o?0:p}return(r,i)=>1-Rl(0,a,n(r,i))}var Ha=(e,t,a)=>Math.max(t,Math.min(a,e)),Yt=(e,t,a)=>{let n=Ha((a-e)/(t-e),0,1);return n*n*(3-2*n)},jn=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),$n=(e,t,a)=>{let n=e[0]-t[0],r=e[1]-t[1],i=Math.cos(a),o=Math.sin(a);return[t[0]+n*i-r*o,t[1]+n*o+r*i]};function So(e,t,a,n){let r=jn(e,t),i=jn(a,n),o=(t[0]-e[0])/r,p=(t[1]-e[1])/r,h=(n[0]-a[0])/i,l=(n[1]-a[1])/i,u=i/r,c=[h*u*o+l*p,h*u*p-l*o,l*u*o-h*p,l*u*p+h*o];return[...c,a[0]-c[0]*e[0]-c[1]*e[1],a[1]-c[2]*e[0]-c[3]*e[1]]}var Ao=(e,t)=>[t[0]*e[0]+t[1]*e[1]+t[4],t[2]*e[0]+t[3]*e[1]+t[5]],Mr=Object.freeze({spine:.7,bob:2,twist:0});function zl(e,t,a=null){if(!e)return null;let n=[e.left,e.right].map(($,H)=>{let M=jn($.hip,$.knee),W=jn($.knee,$.ankle),X=Math.min(M,W)*.05,O=Math.hypot(M,X),K=Math.hypot(W,X),G=$.ankle[0]-$.hip[0],E=$.ankle[1]-$.hip[1],Z=G*($.knee[1]-$.hip[1])-E*($.knee[0]-$.hip[0]);return{...$,u:O,v:K,depth:X,lateral:Z/Math.hypot(G,E),side:Math.sign(Z)||(H?1:-1)}}),r=Ho(a),i=(e.twist??0)>0,o=(e.twist??0)*Math.PI/180,p=Math.max(1,...n.map($=>Math.abs($.hip[0]-e.pelvis[0])*1.35)),h=Math.max(t.chest.rx,...t.shoulders.map($=>Math.abs($.cx-t.chest.cx)+$.rx)),l=[0,0],u=[0,0],c=0,d=($,H,M,W)=>{let X=$-H,O=Math.max(0,1-(X/M)**2);return X*(Math.cos(W)-1)+M*.75*O*O*Math.sin(W)},v=[0,0,0],f=[0,0,0],g=0,b=0,y=0,s=0,m;function w($,H){let M=Ha($.weightShift??0,-1,1),W=Math.min(Math.max(H,0),.05),X=u[0],O=i?o*Ha(.4*M+(W?.6*Math.tanh((M-y)/W):0),-1,1):0;if(!W)i&&(l.fill(O),u.fill(0),c=0),v.fill(M),f.fill(0),g=0,b=0;else{let K=(e.bob??Mr.bob)*Math.min(1,Math.abs(M-y)/W/1.5),G=Math.ceil(W*240),E=W/G;for(let Z=0;Z<G;Z++){for(let J=0;J<3;J++){let V=J?v[J-1]:M;f[J]+=(576*(V-v[J])-2*.9*24*f[J])*E,v[J]+=f[J]*E}if(i)for(let J=0;J<2;J++){let V=J?l[0]:O;u[J]+=(196*(V-l[J])-2*.95*14*u[J])*E,l[J]+=u[J]*E}b+=(576*(K-g)-2*.9*24*b)*E,g+=b*E}}i&&W&&(c=(u[0]-X)/W),y=M,s++}let x=Math.min(...n.map($=>$.ankle[1])),S,z,U;function oe($){let H=Ha($.weightShift??0,-1,1),M=Ha($.bodyAngleX??0,-10,10);if(H===S&&M===z&&s===m)return U;S=H,z=M,m=s;let W=-e.tilt*H,X=e.shift*H+M/10*(t.hip?.shift??e.shift),O=i?s?l[0]:o*.4*H:0,K=i?-(1-(e.spine??Mr.spine))*(s?l[1]:O):0,G=j=>{let T=$n(j,e.pelvis,W);return i&&(T[0]+=d(j[0],e.pelvis[0],p,O)),T[0]+=X,T},E=n.map(j=>G(j.hip)),Z=n.map((j,T)=>j.lateral+j.side*e.bend*Math.max(0,T?-H:H)**2),J=H*H+(M/10)**2,V=e.bend**2/Math.min(...n.map(j=>j.u+j.v))*J,ae=j=>(j+Math.hypot(j,V))/2,se=g+e.bend**2/Math.min(...n.map(j=>j.u+j.v))*H*H;for(let j=0;j<n.length;j++){let T=n[j],_=E[j],B=_[0]-T.ankle[0],R=Math.sqrt(Math.max(0,T.u*T.u-Z[j]**2))+Math.sqrt(Math.max(0,T.v*T.v-Z[j]**2)),q=T.ankle[1]-Math.sqrt(Math.max(0,R*R-B*B))-_[1];se+=ae(q-se)}let ce=n.map((j,T)=>{let _=[E[T][0],E[T][1]+se],B=j.ankle;if(!H&&!M&&!g&&!O)return{hip:j.hip,knee:j.knee,ankle:B,hip3:[...j.hip,0],knee3:[...j.knee,j.depth],ankle3:[...B,0],upper:[1,0,0,1,0,0],lower:[1,0,0,1,0,0]};let R=B[0]-_[0],q=B[1]-_[1],A=Math.hypot(R,q),k=(j.u*j.u-j.v*j.v+A*A)/(2*A),Y=Math.sqrt(Math.max(0,j.u*j.u-k*k)),te=[_[0]+R/A*k-q/A*Z[T],_[1]+q/A*k+R/A*Z[T]],C=Math.sqrt(Math.max(0,Y*Y-Z[T]**2));return{hip:_,knee:te,ankle:B,hip3:[..._,0],knee3:[...te,C],ankle3:[...B,0],upper:So(j.hip,j.knee,_,te),lower:So(j.knee,j.ankle,te,B)}});return U={ws:H,bx:M,angle:W,shift:X,drop:se,bones:ce,...i&&{twist:{pelvis:O,shoulder:K,head:0,acceleration:c}},trunk:{spine:v[0],chest:v[1],head:v[2],bob:g}},U}function N($){let H=e.split,M=0;for(;M<H.length-2&&$>H[M+1][1];)M++;let W=H[M],X=H[M+1],O=Ha(($-W[1])/(X[1]-W[1]),0,1);return W[0]+(X[0]-W[0])*O}function Q($,H){let M=H>=e.split[0][1]?+($>=N(H)):Yt(N(H)-4,N(H)+4,$),W=n.map(X=>({leg:Yt(e.band[0],X.hip[1],H),shin:Yt(X.knee[1]-45,X.knee[1]+45,H),pin:1-Yt(X.ankle[1]-55,X.ankle[1],H)}));return r?{right:M,perBone:W,headSide:r($,H)}:{right:M,perBone:W}}function L($,H,M,W,X){let O=oe(X);if(!O.ws&&!O.bx&&!O.trunk.chest&&!O.trunk.head&&!g&&!O.twist?.pelvis&&!O.twist?.shoulder)return;let K=[e.pelvis[0]+O.shift,e.pelvis[1]+O.drop],G=1-Yt(Math.min(t.chest.cy,e.pelvis[1]-1),e.pelvis[1],M),E=1-Yt(...e.band,M),Z=e.spine??Mr.spine,J=e.tilt*(1-Z)*O.trunk.chest,V=e.shift*(1.12*O.trunk.chest-O.ws)+Math.sin(J)*Math.max(0,e.pelvis[1]-t.chest.cy),ae=_=>{let B=$n(_,e.pelvis,O.angle);B[0]+=O.shift,B[1]+=O.drop;let R=$n(B,K,(J-O.angle)*E);return R[0]+=V*G,R},se=ae($),ce=W.headSide??1;if(a){let _=(1-Yt(...a.weightBand,M))*ce,B=ae([a.pivotX,a.pivotY]),R=-e.tilt*(1-Z)*O.trunk.head*_,q=$n(se,B,R);se[0]=q[0]+e.shift*1.12*(O.trunk.head-O.trunk.chest)*_,se[1]=q[1]}if(i){let _=t.chest.cy+Math.max(40,(e.pelvis[1]-t.chest.cy)*.5),B=Yt(t.chest.cy,_,M),R=O.twist.shoulder+(O.twist.pelvis-O.twist.shoulder)*B,q=t.chest.cx+(e.pelvis[0]-t.chest.cx)*B,A=h+(p-h)*B,k=a?ce===1?Yt(...a.weightBand,M):1-(1-Yt(...a.weightBand,M))*ce:1;se[0]+=d(H,q,A,R)*k}let j=0,T=0;n.forEach((_,B)=>{let R=O.bones[B],q=W.perBone[B],A=Ao($,R.upper),k=Ao($,R.lower),Y=A[0]+(k[0]-A[0])*q.shin,te=A[1]+(k[1]-A[1])*q.shin,C=B?W.right:1-W.right;j+=((se[0]-$[0])*(1-q.leg)+(Y-$[0])*q.leg)*q.pin*C,T+=((se[1]-$[1])*(1-q.leg)+(te-$[1])*q.leg)*q.pin*C}),$[0]+=j,$[1]+=T}function I($){return 1-Yt(x-55,x,$)}return{frame:oe,weights:Q,apply:L,pin:I,step:w}}var Ea=(e,t,a)=>Math.max(t,Math.min(a,e)),rn=(e,t=0)=>Number.isFinite(e)?e:t,on=(e,t,a)=>{let n=Ea((a-e)/Math.max(1e-6,t-e),0,1);return n*n*(3-2*n)},Sr=(e,t,a)=>{let n=e[0]-t[0],r=e[1]-t[1],i=Math.cos(a),o=Math.sin(a);return[t[0]+n*i-r*o,t[1]+n*o+r*i]},cn=Object.freeze({swing:4,bend:6,inward:.4});function $l(e,t,a=null){if(!e)return null;let n=Ea(rn(e.swing,cn.swing),0,10)*Math.PI/180,r=Ea(rn(e.bend,cn.bend),0,12)*Math.PI/180,i=Ea(rn(e.inward,cn.inward),0,1),o=[e.left,e.right];function p(c,d){let v=0;for(;v<c.length-2&&d>c[v+1][1];)v++;let f=c[v],g=c[v+1],b=Ea((d-f[1])/Math.max(1e-6,g[1]-f[1]),0,1);return f[0]+(g[0]-f[0])*b}function h(c,d){return o.map((v,f)=>{let g=Math.max(1,v.elbow[1]-v.shoulder[1]),b=Math.max(1,v.wrist[1]-v.elbow[1]),y=Math.max(1,Math.min(g,b,t.chest.ry)*.2),s=p(v.split,d),m=f?c-s:s-c,w=+(m>=0),x=on(-y,y,m),S=on(v.split[0][1]-y,v.split[0][1],d);return{arm:(x+(w-x)*S)*on(v.shoulder[1],v.shoulder[1]+g*.55,d)*(1-on(v.split.at(-1)[1],v.split.at(-1)[1]+y,d)),forearm:on(v.elbow[1]-y,v.elbow[1]+y,d)}})}function l(c,d=v=>[...v]){return o.map((v,f)=>{let g=f?"R":"L",b=f?-1:1,y=Ea(rn(c[`armSwing${g}`]),-1,1);return{shoulder:d(v.shoulder),elbow:d(v.elbow),swing:b*n*y*(y<0?i:1),bend:-b*r*Ea(rn(c[`elbowBend${g}`]),0,1)}})}function u(c,d,v,f,g,b=l(g)){let y=[...c];b.forEach((s,m)=>{if(!f[m].arm||!s.swing&&!s.bend)return;let w=s.swing?Sr(y,s.shoulder,s.swing):y,x=s.swing?Sr(s.elbow,s.shoulder,s.swing):s.elbow,S=s.bend?Sr(w,x,s.bend):w;c[0]+=(w[0]-y[0]+(S[0]-w[0])*f[m].forearm)*f[m].arm,c[1]+=(w[1]-y[1]+(S[1]-w[1])*f[m].forearm)*f[m].arm})}return{weights:h,frame:l,apply:u}}var In=[{id:"angleX",label:"Face angle X",min:-30,max:30,def:0,group:"Head and body"},{id:"angleY",label:"Face angle Y",min:-30,max:30,def:0,group:"Head and body"},{id:"angleZ",label:"Face roll",min:-30,max:30,def:0,group:"Head and body"},{id:"bodyAngleX",label:"Body angle X",min:-10,max:10,def:0,group:"Head and body"},{id:"bodyAngleZ",label:"Body roll",min:-10,max:10,def:0,group:"Head and body"},{id:"breath",label:"Breath",min:0,max:1,def:0,group:"Head and body"},{id:"eyeLOpen",label:"Left eye open",min:0,max:1.25,def:1,group:"Eyes and brows"},{id:"eyeROpen",label:"Right eye open",min:0,max:1.25,def:1,group:"Eyes and brows"},{id:"eyeSmile",label:"Eye smile",min:0,max:1,def:0,group:"Eyes and brows"},{id:"gazeX",label:"Gaze X",min:-1,max:1,def:0,group:"Eyes and brows"},{id:"gazeY",label:"Gaze Y",min:-1,max:1,def:0,group:"Eyes and brows"},{id:"browY",label:"Brow Y",min:-1,max:1,def:0,group:"Eyes and brows"},{id:"browAngle",label:"Brow angle",min:-1,max:1,def:0,group:"Eyes and brows"},{id:"mouthOpen",label:"Mouth open",min:0,max:1,def:0,group:"Mouth and cheeks"},{id:"mouthForm",label:"Mouth form (i to o)",min:-1,max:1,def:0,group:"Mouth and cheeks"},{id:"blush",label:"Blush",min:0,max:1,def:0,group:"Mouth and cheeks"},{id:"armAngle",label:"Arm angle",min:-10,max:10,def:0,group:"Hand"},{id:"handAngle",label:"Wrist angle",min:-10,max:10,def:0,group:"Hand"},{id:"fingerTap",label:"Finger tap",min:0,max:1,def:0,group:"Hand"},{id:"weightShift",label:"Weight shift",min:-1,max:1,def:0,group:"Legs"},...["L","R"].flatMap(e=>[{id:`armSwing${e}`,label:`Arm swing ${e}`,min:-1,max:1,def:0,group:"Arms"},{id:`elbowBend${e}`,label:`Elbow bend ${e}`,min:0,max:1,def:0,group:"Arms"}])];function Il(e){let t={w:e.image.width,h:e.image.height},a=(T,_,B)=>B?Math.exp(-(((T-B.cx)/B.rx)**2+((_-B.cy)/B.ry)**2)):0,n=24,r=e.eyes;function i(T,_){let B=Math.min(1,Math.max(0,_))*(n-1),R=Math.min(Math.floor(B),n-2),q=B-R;return T[R]+(T[R+1]-T[R])*q}function o(T,_,B,R){_=Math.min(1,Math.max(0,_));let q=i(T.top,_),A=i(T.bot,_),k=1-B,Y=4*_*(1-_),te=i(T.bot,.5)-i(T.top,.5),C=T.top[0]+(T.top[n-1]-T.top[0])*_-.3*te*Y,P=Math.max(q,A+1+(C-A-1)*R);return[(P-q)*Math.max(k,-.07),k>0?(P-A)*k*R:0]}let p=[[-2,1],[-1,2],[0,3],[1,2],[2,1]],h=5;function l(T,_,B,R){let q=0,A=0;for(let[C,P]of p){let[ee,ie]=o(T,(_+C*h-T.x0)/(T.x1-T.x0),B,R);q+=ee*P/9,A+=ie*P/9}let k=Math.min(1,Math.max(0,(_-T.x0)/(T.x1-T.x0))),Y=i(T.top,k),te=i(T.bot,k);return{top:Y,bot:te,b:1-B,lid:Y+q,bc:te+A}}function u(T,_,B,R,q,A){let k=l(T,B,q,A);return _==="lash"?k.lid-(k.top-R)*(1-.3*Math.min(1,Math.max(0,k.b))):_==="low"?R+(k.bc-k.bot):_==="crease"?R+(k.lid-k.top)*.22:R}function c(T,_,B){let R=Math.min(1,Math.max(0,1-_));return T==="low"?1-Math.min(1,R*B*1.2):T==="crease"?1-.45*R:1}let d=e.mouth,v=e.cheeks,f=e.head,g=e.body,b=zl(e.legs,g,f),y=$l(e.arms,g,e.legs),s=(T,_,B)=>{let R=Math.min(1,Math.max(0,(B-T)/(_-T)));return R*R*(3-2*R)},m=Ho(f)??(()=>1);function w(T,_){return(1-s(...f.weightBand,_))*m(T,_)}function x(T,_){return(1-s(...f.turnBand,_))*m(T,_)}let S=e.strands??[];function z(T,_,B){let R=1/0,q=0,A=B.length-1;for(let k=0;k<A;k++){let[Y,te]=B[k],[C,P]=B[k+1],ee=C-Y,ie=P-te,pe=Math.min(1,Math.max(0,((T-Y)*ee+(_-te)*ie)/(ee*ee+ie*ie))),be=Math.hypot(T-Y-ee*pe,_-te-ie*pe);be<R&&(R=be,q=(k+pe)/A)}return[R,q]}function U(T,_,B){if(B<.02)return[];let R=[],q=0;S.forEach((k,Y)=>{let[te,C]=z(T,_,k.nodes),P=Math.exp(-((te/k.sigma)**2));P<.02||(R.push([Y,P,C]),q+=P)});let A=Math.max(1,q);return R.map(([k,Y,te])=>[k,B*Y/A*s(.04,.55,te),te])}function oe(T,_,B=1){return{head:w(T,_),turn:x(T,_),strands:U(T,_,B),bunL:a(T,_,e.buns?.bunL),bunR:a(T,_,e.buns?.bunR),brow:a(T,_,e.face.brow)*(1-s(...e.face.brow.band,_)),jaw:a(T,_,e.face.jaw)*s(...e.face.jaw.band,_),nose:a(T,_,e.face.nose),mouth:a(T,_,e.face.mouth),eyeA:a(T,_,e.face.eyeA),eyeB:a(T,_,e.face.eyeB),earR:a(T,_,e.face.earR),earL:a(T,_,e.face.earL),chest:a(T,_,g.chest),breath:1-s(...g.breathBand,_),shoulder:g.shoulders.reduce((R,q)=>R+a(T,_,q),0),...b&&{legs:b.weights(T,_)},...y&&{arms:y.weights(T,_)}}}function N(T,_,B,R){let q=(T-f.cx)/f.rx,A=(_-f.cy)/f.ry,k=1-q*q-A*A;if(k<=0)return[0,0];let Y=s(0,.84,k);return[B*f.shiftX*Y,-R*f.shiftY*Y]}function Q(T,_,B,R){let q=Math.cos(R),A=Math.sin(R),k=T[0]-_,Y=T[1]-B;T[0]=_+k*q-Y*A,T[1]=B+k*A+Y*q}function L(T,_,B,R=_){let q=N(T[0],T[1],B.angleX/30,B.angleY/30);T[0]+=q[0]*R,T[1]+=q[1]*R,!(_<=0)&&Q(T,f.pivotX,f.pivotY,-B.angleZ/30*f.maxRoll*_)}function I(T,_,B,R=0,q=1,A=0,k){b&&b.apply(T,T[0],_,k??b.weights(T[0],_),B);let Y=T[0],te=T[1],C=B.breath;T[1]-=C*(5*q+4*A),T[0]+=(T[0]-g.chest.cx)*.012*C*R;let P=g.hip;if(b||(T[0]+=B.bodyAngleX/10*(P?P.shift*(1-s(...P.band,_)):7+9*R)),Q(T,g.pivotX,g.pivotY,-B.bodyAngleZ/10*g.maxRoll*(1-s(...g.rollBand,_))),b){let ee=b.pin(_);T[0]=Y+(T[0]-Y)*ee,T[1]=te+(T[1]-te)*ee}}let $,H;function M(T,_,B,R,q,A){let k=A;if(k[0]=T,k[1]=_,b&&!b.pin(_))return k;let Y=q.gain;for(let[P,ee,ie]of B.strands){let pe=q.strands?.[P];if(!pe)continue;let be=ie*3,ye=Math.min(2,Math.floor(be)),xe=be-ye;k[0]+=(pe[ye][0]+(pe[ye+1][0]-pe[ye][0])*xe)*ee*Y,k[1]+=(pe[ye][1]+(pe[ye+1][1]-pe[ye][1])*xe)*ee*Y}if(k[0]+=(q.bunL[0]*B.bunL+q.bunR[0]*B.bunR)*Y,k[1]+=(q.bunL[1]*B.bunL+q.bunR[1]*B.bunR)*Y,k[1]-=R.browY*7*B.brow,B.brow>.01){let P=R.browAngle*.12*B.brow;k[1]+=(T-e.face.brow.cx)*Math.sin(P)}k[1]+=R.mouthOpen*3.5*B.jaw;let te=R.angleX/30,C=R.angleY/30;if(k[0]+=te*(8*B.nose+5*B.mouth)+(T-e.face.eyeA.cx)*.12*te*B.eyeA-(T-e.face.eyeB.cx)*.12*te*B.eyeB-te*9*B.earR+te*4*B.earL-te*10*(B.bunL+B.bunR),k[1]-=C*(6*B.nose+3*B.mouth),k[1]+=(_-e.face.eyeA.cy)*-.06*Math.abs(C)*B.eyeA+(_-e.face.eyeB.cy)*-.06*Math.abs(C)*B.eyeB,L(k,B.head,R,B.turn),I(k,_,R,B.chest,B.breath,B.shoulder,B.legs),y&&B.arms.some(P=>P.arm>0)){let P=[R.angleX,R.angleY,R.angleZ,R.bodyAngleX,R.bodyAngleZ,R.breath,R.armSwingL,R.armSwingR,R.elbowBendL,R.elbowBendR,b?.frame(R)];(!$||P.some((ee,ie)=>ee!==$[ie]))&&($=P,H=y.frame(R,ee=>{let ie=[...ee],pe=oe(...ee,0);return L(ie,pe.head,R,pe.turn),I(ie,ee[1],R,pe.chest,pe.breath,pe.shoulder,pe.legs),ie})),y.apply(k,T,_,B.arms,R,H)}return k}let W=e.hand,X=W?.elbow??[0,0],O=W?.wrist??[0,0],K=W?.knuckle??[0,0],G=W?.contact??[0,0],E=W?.forearmShare??0;function Z(T,_){return W?{arm:1-s(...W.armBand,_),wrist:1-s(...W.wristBand,_),hand:1-s(...W.handBand,_),finger:s(...W.fingerXBand,T)*(1-s(...W.fingerYBand,_)),pinBottom:s(...W.pinBand,_)}:{arm:0,wrist:0,hand:0,finger:0,pinBottom:0}}let J=(T,_,B,R)=>{let q=T[0]-_[0],A=T[1]-_[1];return[_[0]+q*B-A*R,_[1]+q*R+A*B]},V=T=>Math.atan2(T[1],T[0]);function ae(T){let _=[...G];L(_,w(...G),T,x(...G)),I(_,G[1],T,0,1,0);let B=[...X];I(B,X[1],T,0,0,0);let R=(V([_[0]-B[0],_[1]-B[1]])-V([G[0]-X[0],G[1]-X[1]]))*E,q=Math.cos(R),A=Math.sin(R),k=ee=>{let ie=J(ee,X,q,A);return[ie[0]+B[0]-X[0],ie[1]+B[1]-X[1]]},Y=k(O),te=k(G),C=V([_[0]-Y[0],_[1]-Y[1]])-V([te[0]-Y[0],te[1]-Y[1]]),P=Math.min(1.03,Math.max(.97,Math.hypot(_[0]-Y[0],_[1]-Y[1])/Math.hypot(te[0]-Y[0],te[1]-Y[1])));return{tr:k,w:Y,b:C,k:P}}function se(T,_,B,R,q,A){let k=[T,_];k=J(k,K,Math.cos(R.fingerTap*.07*B.finger),Math.sin(R.fingerTap*.07*B.finger));let Y=-R.handAngle/10*.045*B.wrist,te=-R.armAngle/10*.015*B.arm;k=J(k,O,Math.cos(Y),Math.sin(Y)),k=J(k,X,Math.cos(te),Math.sin(te)),k=q.tr(k);let C=q.b*B.hand,P=1+(q.k-1)*B.hand;return k=J(k,q.w,Math.cos(C)*P,Math.sin(C)*P),k[1]+=(_-k[1])*B.pinBottom,A[0]=k[0],A[1]=k[1],A}let ce=e.accessories??[];function j(T,_,B,R){let q=oe(T.pivot[0],T.pivot[1]);return M(T.pivot[0],T.pivot[1],q,_,B,R)}return{legs:b,stepBody:(T,_)=>b?.step(T,_),IMG:t,EYES:r,MOUTH:d,CHEEKS:v,STRANDS:S,TASSELS:ce,headWeight:w,turnWeight:x,baseWeights:oe,deformBase:M,applyHead:L,applyBody:I,handWeights:Z,handFrame:ae,deformHand:se,eyePartY:u,eyePartAlpha:c,tasselAnchor:j}}function Nl(e,t,a,n=!1){let r=n?Math.max(t,a)*2:1,i=new Float32Array(e.length),o=Math.SQRT2;for(let p=0;p<a;p++)for(let h=0;h<t;h++){let l=p*t+h;e[l]<=3||(i[l]=Math.min(h?i[l-1]+1:r,p?i[l-t]+1:r,h&&p?i[l-t-1]+o:r,p&&h+1<t?i[l-t+1]+o:r))}for(let p=a-1;p>=0;p--)for(let h=t-1;h>=0;h--){let l=p*t+h;!e[l]||e[l]<=3||(i[l]=Math.min(i[l],h+1<t?i[l+1]+1:r,p+1<a?i[l+t]+1:r,h&&p+1<a?i[l+t-1]+o:r,h+1<t&&p+1<a?i[l+t+1]+o:r))}return i}function Ar(e,t,a){return Math.exp(-(((e-a.cx)/a.rx)**2+((t-a.cy)/a.ry)**2))}function Dl(e,t,a){let n=((e-a.head.cx)/a.head.rx)**2+((t-a.head.cy)/a.head.ry)**2,r=a.head.rx*.8*Math.sqrt(Math.max(0,1-n))+a.body.chest.rx*.23*Ar(e,t,a.body.chest);r+=a.face.nose.rx*.2*Ar(e,t,a.face.nose);for(let[i,o]of a.cheeks)r+=a.head.rx*.012*Ar(e,t,{cx:i,cy:o,rx:a.head.rx*.3,ry:a.head.ry*.16});return r}function Hn(e,t,a,n){let r=new Float32Array(e.length),i=new Float32Array(e.length),o=(p,h,l,u,c,d)=>{for(let v=0;v<u;v++){let f=v*d,g=0,b=0;for(let y=0;y<Math.min(n,l-1)+1;y++)g+=p[f+y*c],b++;for(let y=0;y<l;y++){h[f+y*c]=g/b;let s=y+n+1,m=y-n;s<l&&(g+=p[f+s*c],b++),m>=0&&(g-=p[f+m*c],b--)}}};return o(e,r,t,a,1,t),o(r,i,a,t,t,1),i}function ql(e,t,a,n){let r=Hn(e,a,n,1),i=Hn(e,a,n,6),o=new Float32Array(e.length);for(let l=0;l<o.length;l++)o[l]=t[l]>128?r[l]-i[l]:0;let p=new Float32Array(e.length*2),h=(l,u)=>o[Math.max(0,Math.min(n-1,u))*a+Math.max(0,Math.min(a-1,l))];for(let l=0;l<n;l++)for(let u=0;u<a;u++){let c=l*a+u;t[c]<=128||(p[2*c]=Math.max(-1,Math.min(1,-(h(u+1,l)-h(u-1,l))*4)),p[2*c+1]=Math.max(-1,Math.min(1,-(h(u,l+1)-h(u,l-1))*4)))}return p}function jl(e,t,a,n,r,i=!0,o){let p=!!r&&n[0]===0&&n[1]===0&&n[2]===r.image.width&&n[3]===r.image.height,h=Nl(e,t,a,p),l=new Float32Array(e.length),u=n[2]/t,c=n[3]/a,d=Math.min(u,c),v=Math.min(n[2],n[3])*.08;for(let s=0;s<a;s++)for(let m=0;m<t;m++){let w=s*t+m;l[w]=(i?Math.sqrt(h[w]*d*v)*.55:0)+(r?Dl(n[0]+(m+.5)*u,n[1]+(s+.5)*c,r):0)}let f=Math.max(1,Math.round(Math.min(t,a)*.02));l.set(Hn(Hn(l,t,a,f),t,a,f));let g=o?ql(o,e,t,a):null,b=new Uint8Array(t*a*4),y=(s,m)=>l[Math.max(0,Math.min(a-1,m))*t+Math.max(0,Math.min(t-1,s))];for(let s=0;s<a;s++)for(let m=0;m<t;m++){let w=-(y(m+2,s)-y(m-2,s))/(4*u),x=-(y(m,s+2)-y(m,s-2))/(4*c),S=Math.hypot(w,x,1),z=(s*t+m)*4,U=s*t+m;b[z]=Math.round((w/S*.5+.5)*255),b[z+1]=Math.round((x/S*.5+.5)*255),b[z+2]=Math.round(((g?.[2*U]??0)*.5+.5)*255),b[z+3]=Math.round(((g?.[2*U+1]??0)*.5+.5)*255)}return b}var Eo=new WeakMap;function Hl(e,t,a,n){let r=JSON.stringify([t,a.head,a.body.chest,a.face.nose,a.cheeks,n]),i=Eo.get(e);if(i?.key===r)return{...i,computed:!1,ms:0};let o=performance.now(),p=Math.min(1,512/Math.max(e.width,e.height)),h=Math.max(1,Math.round(e.width*p)),l=Math.max(1,Math.round(e.height*p)),u=document.createElement("canvas");u.width=h,u.height=l;let c=u.getContext("2d",{willReadFrequently:!0});c.drawImage(e,0,0,h,l);let d=c.getImageData(0,0,h,l).data,v=new Uint8Array(h*l),f=new Float32Array(h*l);for(let b=0;b<v.length;b++)v[b]=d[4*b+3],f[b]=(.2126*d[4*b]+.7152*d[4*b+1]+.0722*d[4*b+2])/255;let g={key:r,data:jl(v,h,l,t,a,n,n?f:void 0),width:h,height:l};return Eo.set(e,g),{...g,computed:!0,ms:performance.now()-o}}var Xa=Object.freeze({enabled:!1,x:.2,y:.2,z:.45,color:16777215,strength:.8,intensity:.8,ambient:.4,mode:"soft",shadow:!1,reach:1.2,ambientColor:15659256,softness:.45,specular:.12,rim:.3,detail:.4}),To={x:[0,1],y:[0,1],z:[.1,2],color:[0,16777215],strength:[0,1],intensity:[0,2],ambient:[0,1],reach:[.2,3],ambientColor:[0,16777215],softness:[0,1],specular:[0,1],rim:[0,1],detail:[0,1]},Yl=new Set(["color","ambientColor"]);function Ul(e){if(!e||typeof e!="object"||Array.isArray(e))return null;let t=e;if(Object.keys(t).length!==Object.keys(Xa).length||Object.keys(t).some(n=>!(n in Xa))||![!0,!1].includes(t.enabled)||![!0,!1].includes(t.shadow)||!["soft","cel"].includes(t.mode))return null;let a={...Xa,enabled:t.enabled,shadow:t.shadow,mode:t.mode};for(let n of Object.keys(To)){let r=t[n],[i,o]=To[n];if(typeof r!="number"||!Number.isFinite(r)||Yl.has(n)&&!Number.isInteger(r))return null;a[n]=Math.max(i,Math.min(o,r))}return a}var Nn=-.1,Xl=.9,Gl=1,Wl=1.06;function Vl(e,t){return[(.5-e)*.12,(.5-t)*.12]}function Zl(e,t,a,n){let r=e*Math.PI/180,i=t*Math.PI/180,o=-a/30*n,p=Math.cos(r),h=Math.sin(r),l=Math.cos(i),u=Math.sin(i),c=Math.cos(o),d=Math.sin(o);return[c*p,d*p,-h,c*h*u-d*l,d*h*u+c*l,p*u,c*h*l+d*u,d*h*l-c*u,p*l]}var Ir=class{constructor(t,a){this.gl=t,this.program=a(t,`#version 300 es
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
      }`),this.vao=t.createVertexArray(),this.targets=[]}target(t,a){let n=this.gl,r=n.createTexture(),i=n.createFramebuffer();if(n.bindTexture(n.TEXTURE_2D,r),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,t,a,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.bindFramebuffer(n.FRAMEBUFFER,i),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)throw new Error("Shadow framebuffer unavailable");return{texture:r,framebuffer:i}}begin(t,a){let n=this.gl;(this.width!==t||this.height!==a)&&(this.clearTargets(),this.width=t,this.height=a,this.targets=[this.target(t,a),this.target(Math.ceil(t/2),Math.ceil(a/2))]),n.bindFramebuffer(n.FRAMEBUFFER,this.targets[0].framebuffer),n.viewport(0,0,t,a),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)}composite(t){let a=this.gl,{prog:n,u:r}=this.program,i=this.width,o=this.height;a.useProgram(n),a.bindVertexArray(this.vao),a.activeTexture(a.TEXTURE0),a.uniform1i(r.uTex,0),a.disable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,this.targets[1].framebuffer),a.viewport(0,0,Math.ceil(i/2),Math.ceil(o/2)),a.bindTexture(a.TEXTURE_2D,this.targets[0].texture),a.uniform1i(r.uPass,0),a.uniform2f(r.uShift,0,0),a.uniform2f(r.uStep,3/i,0),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,i,o),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.enable(a.BLEND),a.bindTexture(a.TEXTURE_2D,this.targets[1].texture);let p=Vl(t.x,t.y);a.uniform1i(r.uPass,1),a.uniform2f(r.uShift,p[0],-p[1]),a.uniform2f(r.uStep,0,3/o),a.drawArrays(a.TRIANGLES,0,3),a.bindTexture(a.TEXTURE_2D,this.targets[0].texture),a.uniform1i(r.uPass,2),a.drawArrays(a.TRIANGLES,0,3),a.bindVertexArray(null)}clearTargets(){for(let t of this.targets)this.gl.deleteTexture(t.texture),this.gl.deleteFramebuffer(t.framebuffer);this.targets=[]}destroy(){this.clearTargets(),this.gl.deleteProgram(this.program.prog),this.gl.deleteVertexArray(this.vao)}};function Kl(e,t){let{IMG:a,EYES:n,MOUTH:r,CHEEKS:i}=e,o=`#version 300 es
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
      n = normalize(n + vec3((encoded.ba * 2.0 - 1.0) * uSurface.w * ${Xl.toFixed(3)}, 0.0));
      n = normalize(mix(n, uHeadRotation * n, vHeadWeight));
      vec2 toLight = (uLight.xy - vScreen) * vec2(uAspect, 1.0);
      vec3 light = normalize(vec3(toLight, uLight.z));
      float ndl = dot(n, light);
      float diffuse;
      if (uCel == 1) {
        float w = 0.01 + uSurface.x * 0.08;
        diffuse = 0.2 + 0.45 * smoothstep(${Nn.toFixed(3)} - w, ${Nn.toFixed(3)} + w, ndl) + 0.35 * smoothstep(0.55 - w, 0.55 + w, ndl);
      } else {
        float s = 0.05 + uSurface.x * 0.5;
        diffuse = smoothstep(${Nn.toFixed(3)} - s, ${Nn.toFixed(3)} + s, ndl) * (0.35 + 0.65 * max(0.0, ndl));
      }
      float reach = dot(toLight, toLight) / (uLighting.w * uLighting.w);
      float attenuation = 1.0 / (1.0 + reach);
      vec3 radiance = uLightColor * uLighting.y * attenuation;
      // A light close to the surface may brighten a little, but must not bleach painted colours.
      vec3 irradiance = min(uAmbientColor * uLighting.z + radiance * diffuse, vec3(${Wl.toFixed(3)}));
      // Painted shadows are deeper versions of the base colour, not grey: multiply by the colour
      // itself as the surface turns away from the light.
      vec3 albedo = c.rgb / max(c.a, 1e-4);
      float dark = 1.0 - clamp(dot(irradiance, vec3(0.3333)), 0.0, 1.0);
      vec3 shaded = c.rgb * mix(vec3(1.0), albedo, dark * ${Gl.toFixed(3)}) * irradiance;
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
  precision mediump float; uniform vec4 uColor; out vec4 o; void main() { o = uColor; }`;function d(b,y,s){let m=b.createProgram();for(let[S,z]of[[b.VERTEX_SHADER,y],[b.FRAGMENT_SHADER,s]]){let U=b.createShader(S);if(b.shaderSource(U,z),b.compileShader(U),!b.getShaderParameter(U,b.COMPILE_STATUS))throw new Error(b.getShaderInfoLog(U));b.attachShader(m,U),b.deleteShader(U)}if(b.bindAttribLocation(m,0,"aPos"),b.bindAttribLocation(m,1,"aUv"),b.bindAttribLocation(m,2,"aHeadWeight"),b.linkProgram(m),!b.getProgramParameter(m,b.LINK_STATUS))throw new Error(b.getProgramInfoLog(m));let w={},x=b.getProgramParameter(m,b.ACTIVE_UNIFORMS);for(let S=0;S<x;S++){let z=b.getActiveUniform(m,S).name.replace("[0]","");w[z]=b.getUniformLocation(m,z)}return{prog:m,u:w}}function v(b,y,s,m){let w=[b],x=b;for(;x<b+y-.5;){let S=m&&x>=m.from&&x<m.to?m.cell:s;x=Math.min(b+y,x+S),w.push(x)}return w}function f(b,y,s,m,w=null){let[x,S,z,U]=b,oe=v(x,z,y,w&&{from:w.x0,to:w.x1,cell:w.cell}),N=v(S,U,y,w&&{from:w.y0,to:w.y1,cell:w.cell}),Q=oe.length-1,L=N.length-1,I=(Q+1)*(L+1),$=new Float32Array(I*2),H=new Float32Array(I*2);for(let K=0;K<=L;K++)for(let G=0;G<=Q;G++){let E=K*(Q+1)+G;$[E*2]=oe[G],$[E*2+1]=N[K],H[E*2]=(oe[G]-x)/z,H[E*2+1]=(N[K]-S)/U}let M=[],W=[],X=s.length/m,O=m===1?0:1;for(let K=0;K<L;K++)for(let G=0;G<Q;G++){let E=Math.floor(oe[G]-x)*O-2,Z=Math.ceil(oe[G+1]-x)*O+2,J=Math.floor(N[K]-S)*O-2,V=Math.ceil(N[K+1]-S)*O+2,ae=!1;for(let _=Math.max(0,J);_<Math.min(X,V)&&!ae;_+=1)for(let B=Math.max(0,E);B<Math.min(m,Z);B+=1)if(s[_*m+B]>3){ae=!0;break}if(!ae)continue;let se=K*(Q+1)+G,ce=se+1,j=se+Q+1,T=j+1;M.push(se,ce,j,ce,T,j),W.push(se,ce,se,j,ce,j),G===Q-1&&W.push(ce,T),K===L-1&&W.push(j,T)}return{rect:b,cols:Q,rows:L,rest:$,uv:H,pos:new Float32Array($),tris:new Uint32Array(M),lines:new Uint32Array(W)}}class g{constructor(y,{padTop:s=0,padSide:m=0,fit:w="contain"}={}){this.pad={top:s,side:m},this.fit=w;let x=y.getContext("webgl2",{premultipliedAlpha:!0,antialias:!0,alpha:!0,preserveDrawingBuffer:!0});if(!x)throw new Error("WebGL2 is not available");this.gl=x,this.canvas=y,this.main=d(x,o,p),this.line=d(x,u,c),this.layers=[],this.lighting=Xa,this.lightingStats={normalMs:0,computedLayers:0,cachedLayers:0},x.enable(x.BLEND),x.blendFunc(x.ONE,x.ONE_MINUS_SRC_ALPHA)}texture(y){let s=this.gl,m=s.createTexture();return s.bindTexture(s.TEXTURE_2D,m),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,y),s.generateMipmap(s.TEXTURE_2D),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),m}addLayer(y,s,m,w={}){let x=this.gl,S=x.createVertexArray();x.bindVertexArray(S);let z=x.createBuffer();x.bindBuffer(x.ARRAY_BUFFER,z),x.bufferData(x.ARRAY_BUFFER,m.pos,x.DYNAMIC_DRAW);for(let $ of[this.main,this.line]){let H=x.getAttribLocation($.prog,"aPos");x.enableVertexAttribArray(H),x.vertexAttribPointer(H,2,x.FLOAT,!1,0,0)}let U=x.createBuffer();x.bindBuffer(x.ARRAY_BUFFER,U),x.bufferData(x.ARRAY_BUFFER,m.uv,x.STATIC_DRAW);let oe=x.getAttribLocation(this.main.prog,"aUv");x.enableVertexAttribArray(oe),x.vertexAttribPointer(oe,2,x.FLOAT,!1,0,0);let N=x.createBuffer();x.bindBuffer(x.ELEMENT_ARRAY_BUFFER,N),x.bufferData(x.ELEMENT_ARRAY_BUFFER,m.tris,x.STATIC_DRAW),x.bindVertexArray(null);let Q=x.createBuffer();x.bindBuffer(x.ELEMENT_ARRAY_BUFFER,Q),x.bufferData(x.ELEMENT_ARRAY_BUFFER,m.lines,x.STATIC_DRAW);let L=w.face?1:0;w.eyeBall!==void 0&&(L=2+w.eyeBall),w.halfEye!==void 0&&(L=4+w.halfEye);let I={name:y,image:s,mesh:m,tex:this.texture(s),vao:S,posBuf:z,uvBuf:U,triBuf:N,lineBuf:Q,visible:!0,faceMode:L,color:w.color||[1,1,1,1]};return this.layers.push(I),I}destroy(){let y=this.gl;for(let s of this.layers){y.deleteTexture(s.tex),s.normal&&y.deleteTexture(s.normal),s.headBuf&&y.deleteBuffer(s.headBuf),y.deleteVertexArray(s.vao);for(let m of[s.posBuf,s.uvBuf,s.triBuf,s.lineBuf])y.deleteBuffer(m)}y.deleteProgram(this.main.prog),y.deleteProgram(this.line.prog),this.lit&&y.deleteProgram(this.lit.prog),this.shadow?.destroy(),this.layers.length=0}setLighting(y){if(this.lighting=Ul({...Xa,...y})??Xa,!this.lighting.enabled)return;let s=this.gl;this.lit||(this.lit=d(s,h,l));for(let m of this.layers){if(m.normal||m.overlay)continue;let w=Hl(m.image,m.mesh.rect,t,!/^(eye|mouth)/.test(m.name));this.lightingStats.normalMs+=w.ms,this.lightingStats[w.computed?"computedLayers":"cachedLayers"]++,m.normal=s.createTexture(),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,m.normal),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,w.width,w.height,0,s.RGBA,s.UNSIGNED_BYTE,w.data),s.generateMipmap(s.TEXTURE_2D),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE);let x=new Float32Array(m.mesh.rest.length/2);for(let S=0;S<x.length;S++)x[S]=e.headWeight(m.mesh.rest[S*2],m.mesh.rest[S*2+1]);m.headBuf=s.createBuffer(),s.bindVertexArray(m.vao),s.bindBuffer(s.ARRAY_BUFFER,m.headBuf),s.bufferData(s.ARRAY_BUFFER,x,s.STATIC_DRAW),s.enableVertexAttribArray(2),s.vertexAttribPointer(2,1,s.FLOAT,!1,0,0)}s.bindVertexArray(null),this.lighting.shadow&&!this.shadow&&(this.shadow=new Ir(s,d))}resize(){let y=this.canvas,s=Math.min(window.devicePixelRatio||1,2),m=Math.round(y.clientWidth*s),w=Math.round(y.clientHeight*s);(y.width!==m||y.height!==w)&&(y.width=m,y.height=w);let x=(this.fit==="cover"?Math.max:Math.min)(m/(a.w*(1+2*this.pad.side)),w/(a.h*(1+this.pad.top))),S=(m-a.w*x)/2,z=(w-a.h*x)/(this.fit==="cover"?2:1);this.scale=[2*x/m,-2*x/w],this.offset=[-1+2*S/m,1-2*z/w],this.pxScale=x,this.pxOff=[S,z]}draw(y){let s=this.gl;this.resize(),s.viewport(0,0,this.canvas.width,this.canvas.height),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT);let m=this.lighting.enabled,w=m&&this.lighting.shadow;w&&this.shadow.begin(this.canvas.width,this.canvas.height);let x=m?this.lit:this.main;if(this.current=x,s.useProgram(x.prog),m){let S=this.lighting;s.uniform1i(x.u.uNormal,1),s.uniform3f(x.u.uLight,S.x,S.y,S.z),s.uniform3f(x.u.uLightColor,(S.color>>16&255)/255,(S.color>>8&255)/255,(S.color&255)/255),s.uniform3f(x.u.uAmbientColor,(S.ambientColor>>16&255)/255,(S.ambientColor>>8&255)/255,(S.ambientColor&255)/255),s.uniform4f(x.u.uLighting,S.strength,S.intensity,S.ambient,S.reach),s.uniform4f(x.u.uSurface,S.softness,S.specular,S.rim,S.detail),s.uniform1f(x.u.uAspect,this.canvas.width/this.canvas.height),s.uniform1i(x.u.uCel,S.mode==="cel"?1:0),s.uniformMatrix3fv(x.u.uHeadRotation,!1,Zl(y.angleX??0,y.angleY??0,y.angleZ??0,t.head.maxRoll))}s.uniform2fv(x.u.uScale,this.scale),s.uniform2fv(x.u.uOffset,this.offset),s.uniform1i(x.u.uTex,0),s.uniform4fv(x.u.uEyeBox,n.flatMap(S=>[S.x0,S.x1,0,0])),s.uniform1fv(x.u.uEyeTop,n.flatMap(S=>S.top)),s.uniform1fv(x.u.uEyeBot,n.flatMap(S=>S.bot)),s.uniform4fv(x.u.uEyeState,y.eyes),s.uniform4f(x.u.uMouth,r.cx,r.cy,r.angle,r.halfLen),s.uniform4f(x.u.uMouthState,y.mouthOpen,y.mouthForm,r.bow,0),s.uniform4f(x.u.uCheeks,i[0][0],i[0][1],i[1][0],i[1][1]),s.uniform1f(x.u.uCheek,y.cheek),s.activeTexture(s.TEXTURE0);for(let S of this.layers)!S.visible||S.overlay||this.drawLayer(S,S.alpha??1);if(this.original&&y.originalAlpha>0&&this.drawLayer(this.original,y.originalAlpha),w&&this.shadow.composite(this.lighting),y.showMesh){let S=this.line;s.useProgram(S.prog),s.uniform2fv(S.u.uScale,this.scale),s.uniform2fv(S.u.uOffset,this.offset);for(let z of this.layers)!z.visible||z.overlay||(s.bindVertexArray(z.vao),s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,z.lineBuf),s.uniform4fv(S.u.uColor,z.color),s.drawElements(s.LINES,z.mesh.lines.length,s.UNSIGNED_INT,0),s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,z.triBuf));y.joints?.length&&this.drawPoints(y.joints),s.bindVertexArray(null)}}drawLayer(y,s){let m=this.gl,w=this.current;m.useProgram(w.prog),m.bindVertexArray(y.vao),m.bindBuffer(m.ARRAY_BUFFER,y.posBuf),m.bufferSubData(m.ARRAY_BUFFER,0,y.mesh.pos),this.lighting.enabled&&(m.activeTexture(m.TEXTURE1),m.bindTexture(m.TEXTURE_2D,y.normal),m.activeTexture(m.TEXTURE0)),m.bindTexture(m.TEXTURE_2D,y.tex),m.uniform4fv(w.u.uRect,y.mesh.rect),m.uniform1i(w.u.uFace,y.faceMode),m.uniform1f(w.u.uAlpha,s),m.drawElements(m.TRIANGLES,y.mesh.tris.length,m.UNSIGNED_INT,0)}drawPoints(y){let s=this.gl,m=this.line;if(!this.pointBuf){this.pointBuf=s.createBuffer(),this.pointVao=s.createVertexArray(),s.bindVertexArray(this.pointVao),s.bindBuffer(s.ARRAY_BUFFER,this.pointBuf);let w=s.getAttribLocation(m.prog,"aPos");s.enableVertexAttribArray(w),s.vertexAttribPointer(w,2,s.FLOAT,!1,0,0)}s.bindVertexArray(this.pointVao),s.bindBuffer(s.ARRAY_BUFFER,this.pointBuf),s.bufferData(s.ARRAY_BUFFER,new Float32Array(y.flat()),s.DYNAMIC_DRAW),s.uniform4f(m.u.uColor,1,.85,.2,1),s.drawArrays(s.POINTS,0,y.length)}toImage(y,s){if(!this.pxOff)return null;let m=this.canvas.width/this.canvas.clientWidth;return[(y*m-this.pxOff[0])/this.pxScale,(s*m-this.pxOff[1])/this.pxScale]}}return{Renderer:g,buildGrid:f}}function Jl(e,t){let{applyHead:a,applyBody:n,TASSELS:r,tasselAnchor:i}=e,o=(t.strands??[]).map(s=>{if(s.nodes.length===4)return s;let m=Array.from({length:4},(w,x)=>{let S=x/3*(s.nodes.length-1),z=Math.min(s.nodes.length-2,Math.floor(S)),U=S-z;return[0,1].map(oe=>s.nodes[z][oe]+(s.nodes[z+1][oe]-s.nodes[z][oe])*U)});return{...s,nodes:m}}),p=[0,300,200,140],h=.9,l=7,u={stiff:1.7,damp:1.6,couple:.85,reach:.9,bind:4},c=Math.min(6,o.filter(s=>s.name.startsWith("bang")).length),d={freq:.7,zeta:.22,hang:.85,inertia:.32,wind:.03,max:.55,smooth:6},v=(s,m)=>[s[0]*Math.cos(m)-s[1]*Math.sin(m),s[0]*Math.sin(m)+s[1]*Math.cos(m)],f=(s,m)=>{let w=Math.hypot(s[0],s[1]);if(w<1e-6)return s;let x=m*Math.tanh(w/m)/w;return[s[0]*x,s[1]*x]},g=Object.fromEntries(Object.entries(t.buns??{}).map(([s,m])=>[s,{at:[m.cx,m.cy],k:260,c:11,hang:3,max:4}])),b=(s,m)=>{let w=Math.hypot(s[0],s[1]);w>m&&(s[0]*=m/w,s[1]*=m/w)};class y{constructor(){this.gain=1,this.out={gain:1,bunL:[0,0],bunR:[0,0]},this.hair={};for(let m of Object.keys(g))this.hair[m]={p:null,v:[0,0]},this.out[m]=[0,0];this.strands=o.map(()=>({p:null,v:[[0,0],[0,0],[0,0],[0,0]]})),this.out.strands=o.map(()=>[[0,0],[0,0],[0,0],[0,0]]),this.chains=r.map(m=>{let w=m.tip[0]-m.pivot[0],x=m.tip[1]-m.pivot[1],S=Math.hypot(w,x),z=[w/S,x/S];return{t:m,dir:z,L1:S*m.split,L2:S*(1-m.split),pts:null,prev:null,phi:[0,0],anchor:[0,0]}}),this.time=0}hairAnchor(m,w){let x=[m[0],m[1]];return a(x,1,w),n(x,m[1],w),x}step(m,w){e.stepBody?.(m,w);let x=Math.max(1,Math.ceil(w/(1/240))),S=Math.min(w,.05)/x,z=-m.angleZ/30*t.head.maxRoll-m.bodyAngleZ/10*t.body.maxRoll,U=this.gain;o.forEach((N,Q)=>{let L=this.strands[Q],I=this.out.strands[Q],$=N.nodes.map(M=>this.hairAnchor(M,m));L.p||(L.p=$.map(M=>[...M]));let H=Q*1.7;for(let M=0;M<x;M++){let W=this.time+M*S;for(let X=1;X<4;X++){let O=Math.hypot(N.nodes[X][0]-N.nodes[0][0],N.nodes[X][1]-N.nodes[0][1]),K=(Math.sin(W*1.3)*.5+Math.sin(W*3.1)*.3+Math.sin(W*4.7+H)*.2)*N.max*.1*X/3,G=[L.p[X-1][0]-$[X-1][0],L.p[X-1][1]-$[X-1][1]],E=$[X][0]+G[0]*h*u.couple-Math.sin(z)*O*.12+K,Z=$[X][1]+G[1]*h*u.couple,J=p[X]*N.k*u.stiff/Math.max(.35,U),V=l*u.damp*Math.sqrt(u.stiff)/Math.max(.5,Math.sqrt(U)),ae=L.v[X],se=L.p[X];ae[0]+=(J*(E-se[0])-V*ae[0])*S,ae[1]+=(J*(Z-se[1])-V*ae[1])*S,se[0]+=ae[0]*S,se[1]+=ae[1]*S}L.p[0]=[...$[0]]}for(let M=0;M<4;M++){let W=[L.p[M][0]-$[M][0],L.p[M][1]-$[M][1]];I[M]=f(W,Math.max(.5,N.max*u.reach*Math.max(1,U)*M/3))}});for(let[N,Q]of Object.entries(g)){let L=this.hair[N],I=this.hairAnchor(Q.at,m),$=Math.sin(this.time*1.3+Q.at[0]*.01)*.6+Math.sin(this.time*2.9+Q.at[1]*.02)*.4,H=I[0]-Math.sin(z)*Q.hang+$*Q.max*.12,M=I[1];L.p||(L.p=[H,M]);let W=Q.k/Math.max(.35,U),X=Q.c/Math.max(.5,Math.sqrt(U));for(let K=0;K<x;K++)L.v[0]+=(W*(H-L.p[0])-X*L.v[0])*S,L.v[1]+=(W*(M-L.p[1])-X*L.v[1])*S,L.p[0]+=L.v[0]*S,L.p[1]+=L.v[1]*S;let O=[L.p[0]-I[0],L.p[1]-I[1]];b(O,Q.max*Math.max(1,U)),this.out[N]=O}this.out.gain=1;let oe=this.out.strands;for(let N=0;N<u.bind;N++)for(let Q=1;Q<4;Q++){let L=oe.slice(0,c).map(I=>[...I[Q]]);for(let I=0;I<c;I++){let $=L[Math.max(0,I-1)],H=L[Math.min(c-1,I+1)];for(let M of[0,1])oe[I][Q][M]=L[I][M]*.5+($[M]+H[M])*.25}}for(let N of this.chains){let Q=i(N.t,m,this.out,[0,0]);N.st||(N.st={th:[0,0],w:[0,0],pos:[...Q],vel:[0,0],acc:[0,0]});let L=N.st,I=d,$=[(Q[0]-L.pos[0])/Math.max(w,.001),(Q[1]-L.pos[1])/Math.max(w,.001)],H=1-Math.exp(-w*I.smooth),M=[($[0]-L.vel[0])/Math.max(w,.001),($[1]-L.vel[1])/Math.max(w,.001)];L.acc=[L.acc[0]+(M[0]-L.acc[0])*H,L.acc[1]+(M[1]-L.acc[1])*H],L.vel=[L.vel[0]+($[0]-L.vel[0])*H,L.vel[1]+($[1]-L.vel[1])*H],L.pos=[...Q];let W=[-N.dir[1],N.dir[0]],X=-(L.acc[0]*W[0]+L.acc[1]*W[1])/(N.L1+N.L2)*I.inertia,O=(Math.sin(this.time*.9+N.t.pivot[0])*.6+Math.sin(this.time*.37+N.t.pivot[1])*.4)*I.wind,K=-z*I.hang+O,G=2*Math.PI*I.freq/Math.sqrt(Math.max(.4,U)),E=G*1.35;for(let ae=0;ae<x;ae++){let se=-G*G*(L.th[0]-K)-2*I.zeta*G*L.w[0]+X;L.w[0]+=se*S,L.th[0]+=L.w[0]*S;let ce=-E*E*(L.th[1]-L.th[0])-2*I.zeta*E*L.w[1]+X*.4+se*.5;L.w[1]+=ce*S,L.th[1]+=L.w[1]*S}L.th[0]=Math.max(-.55,Math.min(I.max,L.th[0])),L.th[1]=Math.max(-.55*1.4,Math.min(I.max*1.4,L.th[1])),N.phi=[L.th[0],L.th[1]];let Z=v(N.dir,L.th[0]),J=v(N.dir,L.th[1]),V=[Q[0]+Z[0]*N.L1,Q[1]+Z[1]*N.L1];N.pts=[[...Q],V,[V[0]+J[0]*N.L2,V[1]+J[1]*N.L2]],N.anchor=Q}return this.time+=w,this.out}}return{Physics:y}}var Yo=(e,t)=>e.reduce((a,n,r)=>a+n*t[r],0);function Ql(e,t){let a=t.length,n=Array.from({length:a},()=>Array(a).fill(0));for(let o=0;o<a;o++)for(let p=0;p<=o;p++){let h=e[o][p];for(let l=0;l<p;l++)h-=n[o][l]*n[p][l];n[o][p]=o===p?Math.sqrt(Math.max(1e-18,h)):h/n[p][p]}let r=[],i=[];for(let o=0;o<a;o++)r[o]=(t[o]-Yo(n[o].slice(0,o),r))/n[o][o];for(let o=a-1;o>=0;o--){let p=r[o];for(let h=o+1;h<a;h++)p-=n[h][o]*i[h];i[o]=p/n[o][o]}return i}function ep(e){let t=e.map(r=>[...r]),a=t.length,n=t.map((r,i)=>t.map((o,p)=>+(i===p)));for(let r=0;r<100*a*a;r++){let i=0,o=1,p=0;for(let f=0;f<a;f++)for(let g=f+1;g<a;g++)Math.abs(t[f][g])>p&&(p=Math.abs(t[f][g]),i=f,o=g);if(p<1e-12)break;let h=.5*Math.atan2(2*t[i][o],t[o][o]-t[i][i]),l=Math.cos(h),u=Math.sin(h),c=t[i][i],d=t[o][o],v=t[i][o];for(let f=0;f<a;f++)if(f!==i&&f!==o){let g=t[f][i],b=t[f][o];t[f][i]=t[i][f]=l*g-u*b,t[f][o]=t[o][f]=u*g+l*b}t[i][i]=l*l*c-2*u*l*v+u*u*d,t[o][o]=u*u*c+2*u*l*v+l*l*d,t[i][o]=t[o][i]=0;for(let f=0;f<a;f++){let g=n[f][i],b=n[f][o];n[f][i]=l*g-u*b,n[f][o]=u*g+l*b}}return{values:t.map((r,i)=>r[i]),vectors:n}}function tp(e,t,a,n=1){let r=e.map((c,d)=>e.slice(d).reduce((v,f)=>v+f,0)),i=e.map((c,d)=>e.map((v,f)=>r[Math.max(d,f)]*c*v)),o=e.map((c,d)=>t*r[d]*c),p=o.map(Math.sqrt),h=ep(i.map((c,d)=>c.map((v,f)=>v/p[d]/p[f]))),l=h.values.indexOf(Math.max(...h.values)),u=e.map((c,d)=>e.map((v,f)=>p[d]*p[f]*h.values.reduce((g,b,y)=>g+h.vectors[d][y]*h.vectors[f][y]*2*a*Math.sqrt(b)*(y===l?1:n),0)));return{lengths:e,mass:r,coefficient:i,stiffness:o,damping:u,frequencies:h.values.map(c=>1/Math.sqrt(c)/(2*Math.PI)).sort((c,d)=>c-d),angles:e.map(()=>0),velocities:e.map(()=>0)}}function Er(e,t=e.angles,a=e.velocities){let n=e.stiffness.reduce((r,i,o)=>r+i*(1-Math.cos(t[o])),0);for(let r=0;r<t.length;r++)for(let i=0;i<t.length;i++)n+=.5*e.coefficient[r][i]*Math.cos(t[r]-t[i])*a[r]*a[i];return n}function ap(e,t,a=0,n=1){let r=e.angles,i=e.velocities,o=e.coefficient.map((u,c)=>u.map((d,v)=>d*Math.cos(r[c]-r[v]))),p=r.map((u,c)=>Yo(o[c],i)+t*(-e.stiffness[c]*n*Math.sin(u)-a*e.mass[c]*e.lengths[c]*Math.cos(u)-e.coefficient[c].reduce((d,v,f)=>d+v*Math.sin(u-r[f])*i[f]*i[f],0))),h=Ql(o.map((u,c)=>u.map((d,v)=>d+t*e.damping[c][v])),p),l=r.map((u,c)=>u+t*h[c]);if(a===0&&n===1){let u=Er(e),c=Er(e,l,h.map(()=>0)),d=Er(e,l,h);if(d>u)if(c>u)l=[...r],h=i.map(v=>v*.999);else{let v=Math.sqrt(Math.max(0,(u-c)/Math.max(1e-30,d-c)));h=h.map(f=>f*v)}}e.angles=l,e.velocities=h}var Uo=Object.freeze({responseGain:1,swing:1,stiffness:1,damping:1,follow:.85,cohesion:3,wind:.05,max:20}),Xo=Object.freeze({tierGain:1,highModeDamping:1});function np(e){if(!e||typeof e!="object"||Array.isArray(e))throw new TypeError("Expected cloth tuning");for(let[t,a]of Object.entries(e)){if(!Object.hasOwn(Uo,t)&&!Object.hasOwn(Xo,t))throw new RangeError(`Unknown cloth tuning: ${t}`);if(typeof a!="number"||!Number.isFinite(a))throw new RangeError(`${t}: expected a finite number`);if(["tierGain","highModeDamping","responseGain","swing","stiffness","damping","max"].includes(t)&&a<=0)throw new RangeError(`${t}: must be positive`);if(["follow","wind"].includes(t)&&(a<0||t==="follow"&&a>1))throw new RangeError(`${t}: out of range`);if(t==="cohesion"&&(!Number.isInteger(a)||a<0||a>8))throw new RangeError("cohesion: expected an integer from 0 to 8")}}function Lo(e,t){let a=[0];for(let r=1;r<e.length;r++)a.push(a[r-1]+Math.hypot(e[r][0]-e[r-1][0],e[r][1]-e[r-1][1]));let n=a.at(-1);return Array.from({length:t},(r,i)=>{let o=n*i/(t-1),p=1;for(;p<e.length-1&&a[p]<o;)p++;let h=(o-a[p-1])/Math.max(1e-9,a[p]-a[p-1]);return[0,1].map(l=>e[p-1][l]+(e[p][l]-e[p-1][l])*h)})}function rp(e,t){let{baseWeights:a,deformBase:n}=e,r={bounceHz:2.6,zeta:.25},i=t.legs?.8/((Math.hypot(...t.legs.left.ankle.map((d,v)=>d-t.legs.left.hip[v]))+Math.hypot(...t.legs.right.ankle.map((d,v)=>d-t.legs.right.hip[v])))/2):1.6/t.image.height,o=.8,p=(t.cloth??[]).map(d=>{let v=qo(d),f=v.custom?v.cols:d.columns??8,g=v.custom?v.rows:d.rows??5,b=Lo(d.waist,f),y=Lo(d.hem,f),s=new Float64Array(g*f*2);for(let w=0;w<g;w++)for(let x=0;x<f;x++){let S=w/(g-1),z=(w*f+x)*2;s[z]=b[x][0]+(y[x][0]-b[x][0])*S,s[z+1]=b[x][1]+(y[x][1]-b[x][1])*S}v.custom&&s.set(v.rest);let m=Array.from({length:f},(w,x)=>{let S=x*2,z=((g-1)*f+x)*2;return!v.custom&&Math.hypot(s[z]-s[S],s[z+1]-s[S+1])<=1});return{grid:v,pinned:m,pendulums:[],systemKey:null,c:d,gravity:9.80665/(d.scale===void 0?i:d.scale/1e3),tuning:Object.fromEntries(Object.entries({...Uo,...Xo}).map(([w,x])=>[w,d[w]??x])),cols:f,rows:g,rest:s,top:v.custom?v.top:b,weights:(v.custom?v.top:b).map(([w,x])=>a(w,x,0)),target:new Float64Array(s.length),previous:null,pivotVelocity:new Float64Array(f*2),angle:new Float64Array(f),angularVelocity:new Float64Array(f),lowerAngle:new Float64Array(f),lowerAngularVelocity:new Float64Array(f),bounce:new Float64Array(f),bounceVelocity:new Float64Array(f),out:Float64Array.from(s),physicalOut:Float64Array.from(s),parent:null,parentLoc:null,meshes:[]}}),h=Object.fromEntries(p.map(d=>[d.c.name,d]));function l(d,v,f){let g=d.grid.custom||d.pinned.some(Boolean),b=null;for(let y=0;y<d.rows-1;y++)for(let s=0;s<d.cols-1;s++){let m=[(y*d.cols+s)*2,(y*d.cols+s+1)*2,((y+1)*d.cols+s+1)*2,((y+1)*d.cols+s)*2],[w,x,S,z,U,oe,N,Q]=m.flatMap(H=>[d.rest[H],d.rest[H+1]]),L=.5,I=.5;for(let H=0;H<10;H++){let M=w*(1-L)*(1-I)+S*L*(1-I)+U*L*I+N*(1-L)*I-v,W=x*(1-L)*(1-I)+z*L*(1-I)+oe*L*I+Q*(1-L)*I-f,X=(S-w)*(1-I)+(U-N)*I,O=(z-x)*(1-I)+(oe-Q)*I,K=(N-w)*(1-L)+(U-S)*L,G=(Q-x)*(1-L)+(oe-z)*L,E=X*G-O*K;if(Math.abs(E)<1e-9)break;L-=(M*G-W*K)/E,I-=(X*W-O*M)/E}let $=Math.max(0,-L,L-1)+Math.max(0,-I,I-1);if(g){let H=Math.max(0,Math.min(1,L)),M=Math.max(0,Math.min(1,I)),W=w*(1-H)*(1-M)+S*H*(1-M)+U*H*M+N*(1-H)*M,X=x*(1-H)*(1-M)+z*H*(1-M)+oe*H*M+Q*(1-H)*M;$=Math.hypot(W-v,X-f)}(!b||$<b.miss)&&(b={q:m,s:L,t:I,miss:$})}if(b.s=Math.min(g?1:4,Math.max(g?0:-3,b.s)),b.t=Math.min(g?1:4,Math.max(g?0:-3,b.t)),g){let y=[0,0];u(d.rest,b,y),b.offset=[v-y[0],f-y[1]]}return b}function u(d,v,f){let{q:g,s:b,t:y}=v,s=[(1-b)*(1-y),b*(1-y),b*y,(1-b)*y];f[0]=v.offset?.[0]??0,f[1]=v.offset?.[1]??0;for(let m=0;m<4;m++)f[0]+=d[g[m]]*s[m],f[1]+=d[g[m]+1]*s[m];return f}for(let d of p)d.c.parent&&(d.parent=h[d.c.parent],d.parentLoc=d.top.map(([v,f])=>l(d.parent,v,f)));class c{constructor(){this.gain=1,this.time=0}setTuning(v,f){if(np(f),v!==null&&!Object.hasOwn(h,v))throw new RangeError(`Unknown cloth: ${v}`);for(let g of p)(v===null||g.c.name===v)&&Object.assign(g.tuning,f)}attach(v,f){let g=h[v],b=[];for(let y=0;y<f.rest.length;y+=2)b.push(l(g,f.rest[y],f.rest[y+1]));g.meshes.push({mesh:f,locs:b})}step(v,f,g){if(f<0)return;let b=Math.min(f,.05),y=Math.max(1,Math.ceil(b*240)),s=b/y,m=[0,0];for(let w of p){let{cols:x,rows:S,rest:z,target:U,out:oe,angle:N,angularVelocity:Q,lowerAngle:L,lowerAngularVelocity:I,bounce:$,bounceVelocity:H}=w,{stiffness:M,damping:W,max:X,swing:O,follow:K,cohesion:G,wind:E,responseGain:Z,tierGain:J,highModeDamping:V}=w.tuning,ae=this.gain*(Z??1),se=new Float64Array(x*2),ce=new Float64Array(x*2),j=new Float64Array(x*2);for(let R=0;R<x;R++){w.parent?u(w.parent.physicalOut,w.parentLoc[R],m):n(w.top[R][0],w.top[R][1],w.weights[R],v,g,m),se[R*2]=m[0],se[R*2+1]=m[1],w.parent&&u(w.parent.out,w.parentLoc[R],m),ce[R*2]=m[0],ce[R*2+1]=m[1];for(let q=0;q<2;q++){let A=R*2+q,k=w.previous&&b>0?(se[A]-w.previous[A])/b:0;j[A]=b>0?(k-w.pivotVelocity[A])/b:0,w.pivotVelocity[A]=k}for(let q=0;q<S;q++){let A=(q*x+R)*2;U[A]=z[A]+m[0]-w.top[R][0],U[A+1]=z[A+1]+m[1]-w.top[R][1]}}w.previous=se;let T=O*Math.sqrt(M),_=2*Math.PI*r.bounceHz;if(w.grid.custom){let R=`${T}:${W}:${V}`;if(w.systemKey!==R){let te=w.pendulums;w.pendulums=w.grid.lengths.map((C,P)=>{let ee=w.grid.joints[P],ie=tp(ee.slice(1).map((pe,be)=>(pe-ee[be])*C*o),w.gravity*T**2,r.zeta*W,V);return te[P]&&(ie.angles=te[P].angles,ie.velocities=te[P].velocities),ie}),w.systemKey=R}let q=Math.max(...w.pendulums.flatMap(te=>te.frequencies)),A=Math.max(y,Math.ceil(b*q*32)),k=b/A;for(let te=0;te<A;te++){let C=this.time+(te+1)*k,P=(Math.sin(C*1.1)*.6+Math.sin(C*2.3)*.4)*X*E;for(let ee=0;ee<x;ee++){let ie=j[ee*2+1],pe=Math.max(w.gravity*.1,w.gravity-ie),be=Math.max(-8*w.gravity,Math.min(8*w.gravity,j[ee*2]))-pe*P/w.grid.lengths[ee];ap(w.pendulums[ee],k,be,pe/w.gravity),H[ee]+=(-(_**2)*$[ee]-2*_*H[ee]-ie*.15)*k,$[ee]+=H[ee]*k}}for(let te=0;b>0&&te<G;te++)for(let C of["angles","velocities"]){let P=w.pendulums.map(ee=>[...ee[C]]);w.pendulums.forEach((ee,ie)=>{ee[C]=P[ie].map((pe,be)=>.5*pe+.25*(P[Math.max(0,ie-1)][be]+P[Math.min(x-1,ie+1)][be]))})}let Y=(te,C,P,ee=1)=>{for(let ie=0;ie<x;ie++){let pe=w.grid.joints[ie],be=w.grid.seams[ie],ye=w.grid.lengths[ie],xe=X*.1*Math.tanh($[ie]*P/(X*.1)),ve=2*Math.asin(Math.min(.95,(X-Math.abs(xe))/(2*ye))),We=w.pendulums[ie].angles[0],Ee=w.pendulums[ie].angles.map(ue=>{let Te=ee===1?ue:We+(ue-We)*ee;return ve*Math.tanh(Te*P/ve)}),re=[Array.from(C.slice(ie*2,ie*2+2))];for(let ue=0;ue<Ee.length;ue++){let Te=Ta(be,pe[ue]),ke=Ta(be,pe[ue+1]),je=ke[0]-Te[0],He=ke[1]-Te[1],Be=Ee[ue];re.push([re[ue][0]+je*Math.cos(Be)+He*Math.sin(Be),re[ue][1]-je*Math.sin(Be)+He*Math.cos(Be)])}for(let ue=0;ue<S;ue++){let Te=w.grid.fractions[ie][ue],ke=0;for(;ke<Ee.length-1&&Te>pe[ke+1]+1e-9;)ke++;let je=Ta(be,pe[ke]),He=Ta(be,Te),Be=(Te-pe[ke])/(pe[ke+1]-pe[ke]),tt=Ee[ke]*(1-.1*(1-K)*(1-Be)),nt=He[0]-je[0],At=He[1]-je[1],rt=(ue*x+ie)*2;te[rt]=re[ke][0]+nt*Math.cos(tt)+At*Math.sin(tt),te[rt+1]=re[ke][1]-nt*Math.sin(tt)+At*Math.cos(tt)+xe*Te}}};Y(w.physicalOut,se,1),Y(oe,ce,ae,J);continue}for(let R=0;R<y;R++){let q=this.time+(R+1)*s,A=(Math.sin(q*1.1)*.6+Math.sin(q*2.3)*.4)*X*E;for(let k=0;k<x;k++){if(w.pinned[k])continue;let Y=k*2,te=((S-1)*x+k)*2,C=Math.max(1,Math.hypot(z[te]-z[Y],z[te+1]-z[Y+1])),P=Math.max(w.gravity*.1,w.gravity-j[Y+1]),ee=o*C/2,ie=P/ee*T*T,pe=Math.sqrt(ie),be=r.zeta*W,ye=pe*Math.sqrt(2-Math.SQRT2),xe=pe*Math.sqrt(2+Math.SQRT2),ve=2*be*ye*xe/(ye+xe),We=2*be/(ye+xe),Ee=N[k]-L[k],re=Math.cos(Ee),ue=Math.sin(Ee),Te=Q[k],ke=I[k],je=(Math.max(-8*w.gravity,Math.min(8*w.gravity,j[Y]))-P*A/C)/ee,He=ve*(2*Te+re*ke)+We*2*ie*Te,Be=ve*(re*Te+ke)+We*ie*ke,tt=-2*ie*Math.sin(N[k])-ue*ke*ke-2*je*Math.cos(N[k])-He,nt=-ie*Math.sin(L[k])+ue*Te*Te-je*Math.cos(L[k])-Be,At=2-re*re;Q[k]+=(tt-re*nt)/At*s,I[k]+=(2*nt-re*tt)/At*s,N[k]+=Q[k]*s,L[k]+=I[k]*s,H[k]+=(-_*_*$[k]-2*_*H[k]-j[Y+1]*.15)*s,$[k]+=H[k]*s}}for(let R=0;b>0&&R<G;R++)for(let q of[N,Q,L,I]){let A=q.slice();for(let k=0;k<x;k++)q[k]=w.pinned[k]?0:A[k]*.5+(A[Math.max(0,k-1)]+A[Math.min(x-1,k+1)])*.25}let B=(R,q,A)=>{for(let k=0;k<x;k++){let Y=k*2,te=((S-1)*x+k)*2;if(w.pinned[k]){for(let Ee=0;Ee<S;Ee++){let re=(Ee*x+k)*2;R[re]=z[re]+q[Y]-z[Y],R[re+1]=z[re+1]+q[Y+1]-z[Y+1]}continue}let C=Math.max(1,Math.hypot(z[te]-z[Y],z[te+1]-z[Y+1])),P=X*.1*Math.tanh($[k]*A/(X*.1)),ee=2*Math.asin(Math.min(.95,(X-Math.abs(P))/(2*C))),ie=ee*Math.tanh(N[k]*A/ee),pe=ee*Math.tanh(L[k]*A/ee),be=.1*(1-K),ye=(z[te]-z[Y])/2,xe=(z[te+1]-z[Y+1])/2,ve=q[Y]+ye*Math.cos(ie)+xe*Math.sin(ie),We=q[Y+1]-ye*Math.sin(ie)+xe*Math.cos(ie);for(let Ee=0;Ee<S;Ee++){let re=Ee/(S-1),ue=(Ee*x+k)*2,Te=re<=.5,ke=Te?re*2:(re-.5)*2,je=(Te?ie:pe)*(1-be+be*ke),He=Math.cos(je),Be=Math.sin(je),tt=ye*ke,nt=xe*ke;R[ue]=(Te?q[Y]:ve)+tt*He+nt*Be,R[ue+1]=(Te?q[Y+1]:We)-tt*Be+nt*He+P*re}}};B(w.physicalOut,se,1),B(oe,ce,ae)}this.time+=b}deform(){let v=[0,0];for(let f of p)for(let{mesh:g,locs:b}of f.meshes)for(let y=0;y<b.length;y++)u(f.out,b[y],v),g.pos[y*2]=v[0],g.pos[y*2+1]=v[1]}get grids(){return p.map(v=>({name:v.c.name,cols:v.cols,rows:v.rows,nodes:v.out}))}}return{Cloth:c,garments:p}}function ip(e,t){let{baseWeights:a,deformBase:n,MOUTH:r}=e,i=(x,S,z)=>{let U=Math.min(1,Math.max(0,(z-x)/(S-x)));return U*U*(3-2*U)},o=t.mouth.area,p={a:{sprite:"mouth_a",ref:.9,width:1},aHalf:{sprite:"mouth_a_half",ref:.55,width:1},i:{sprite:"mouth_i",ref:.55,width:1},e:{sprite:"mouth_a_half",ref:.65,width:1.06},o:{sprite:"mouth_o",ref:.75,width:1},u:{sprite:"mouth_o",ref:.75,width:.78}},h=.16,l=["angry","sad"];function u(x,S){let z=(N,Q,L)=>N>=Q-(S?.07:0)&&N<L+(S?.07:0),U=[["i",-9,-.55],["e",-.55,-.2],["a",-.2,.35],["o",.35,.75],["u",.75,9]],oe=S&&U.find(N=>N[0]===S||S==="aHalf"&&N[0]==="a");return oe&&z(x,oe[1],oe[2])?oe[0]:U.find(N=>x>=N[1]&&x<N[2])[0]}let c=.75,d=.3,v=.06,f=["sad","surprise"];function g(x,S,z=null){return z&&x>=d?z:x>=c?null:x<d?S>=.5?"eyes_smile":"eyes_closed":"eyes_half"}function b(x,S,z=null){if(x<h)return null;let U=u(S,z);return U==="a"?x>=.6?"a":"aHalf":U}function y(x){return r.cy+(x-r.cx)*Math.tan(r.angle)}function s(){return o.cx}function m(x,S){let z=Math.cos(-o.angle),U=Math.sin(-o.angle),oe=x-o.cx,N=S-o.cy,Q=(oe*z-N*U)/o.rx,L=(oe*U+N*z)/o.ry;return 1-i(.55,.95,Math.hypot(Q,L))}function w(x,S,z,U,oe){let N={},Q=E=>E.startsWith("eyes_closed")||E.startsWith("eyes_smile"),L=E=>l.some(Z=>E===`mouth_${Z}`),I=E=>Q(E)?1:E.startsWith("eyes_")?0:L(E)?2:3,$=Object.entries(S.layers).sort((E,Z)=>I(E[0])-I(Z[0]));for(let[E,Z]of $){let J=U(Z,t.mesh.spriteCell,oe(z[E]),z[E].width),V=[],ae=[];for(let j=0;j<J.rest.length/2;j++){let T=J.rest[j*2],_=J.rest[j*2+1];V.push(a(T,_,0)),ae.push(E.startsWith("mouth")?m(T,_):0)}let se=E==="eyes_half_0"?0:E==="eyes_half_1"?1:void 0,ce=x.addLayer(E,z[E],J,{color:[.4,1,.8,.6],halfEye:se});ce.visible=!1,N[E]={mesh:J,W:V,inner:ae,layer:ce}}let H=[0,1].map(E=>!!(N[`eyes_closed_${E}`]&&N[`eyes_half_${E}`])),M=Object.values(p).some(E=>N[E.sprite]),W=(E,Z)=>(E==="eyes_smile"&&!N[`eyes_smile_${Z}`]&&(E="eyes_closed"),E==="open"||N[`${E}_${Z}`]?E:"open"),X=[0,0],O=null,K=[0,1].map(()=>({cur:"open",prev:"open",t:1}));function G(E,Z,J,V,ae=1){let se=E.mesh.rest,ce=E.mesh.pos;for(let j=0;j<E.W.length;j++){let T=se[j*2],_=se[j*2+1],B=E.inner[j];if(B>0){let R=y(T);_=R+(_-R)*(1+(V-1)*B),T=s()+(T-s())*(1+(ae-1)*B)}n(T,_,E.W[j],Z,J,X),ce[j*2]=X[0],ce[j*2+1]=X[1]}}return{update(E,Z,J=1/60,V=null){for(let _ of Object.values(N))_.layer.visible=!1;let ae=[!1,!1];[[E.eyeROpen,E.eyeSmile],[E.eyeLOpen,E.eyeSmileL??E.eyeSmile]].forEach(([_,B],R)=>{let q=K[R],A=f.includes(V)&&N[`eyes_${V}_${R}`]?`eyes_${V}`:null,k=W(g(_,B,A)??"open",R);k!==q.cur&&(q.prev=q.cur,q.cur=k,q.t=0),q.t=J>0?Math.min(1,q.t+J/v):1;let Y=i(0,1,q.t),te=(P,ee)=>{if(P==="open"||ee<=.001)return;let ie=N[`${P}_${R}`];ie&&(ie.layer.visible=!0,ie.layer.alpha=ee,G(ie,E,Z,1))},C=P=>P==="open"?-1:Q(P)?1:0;q.t>=1?te(q.cur,1):C(q.cur)>C(q.prev)?(te(q.prev,1),te(q.cur,Y)):(te(q.cur,1),te(q.prev,1-Y)),ae[R]=q.cur!=="open"&&Y>=.999});let se=b(E.mouthOpen,E.mouthForm,O);O=se;let ce=se&&p[se],j=ce&&N[ce.sprite],T=l.includes(V)&&N[`mouth_${V}`];if(T&&(!j||E.mouthOpen<h+.04)&&(T.layer.visible=!0,T.layer.alpha=1,G(T,E,Z,1)),j){j.layer.visible=!0,j.layer.alpha=i(h,h+.04,E.mouthOpen);let _=Math.min(1.1,Math.max(.5,E.mouthOpen/ce.ref));G(j,E,Z,_,ce.width)}return{eyes:ae,mouth:se,mouthDrawn:M&&(!ce||!!j)}},eyesDrawn:H}}return{createSprites:w,mouthShape:b,eyeSprite:g}}var Co={angry:"angry",angryTalk:"angry",sad:"sad",sadTalk:"sad",surprise:"surprise",surprisedTalk:"surprise"};function op(e,t){return e&&e!=="neutral"?Co[e]??null:(t&&Co[t])??null}function sp(e,t,a,n=6){let r=t,i=a,o=-1,p=-1;for(let u=0;u<a;u++){let c=u*t;for(let d=0;d<t;d++)e[c+d]>3&&(d<r&&(r=d),d>o&&(o=d),u<i&&(i=u),u>p&&(p=u))}if(o<0)return null;let h=Math.max(0,r-n),l=Math.max(0,i-n);return[h,l,Math.min(t,o+1+n)-h,Math.min(a,p+1+n)-l]}function lp(e,t,a,n,r,i,o=16,p,h,l){let u=new Map;for(let c of t.overlays){let d=a[c.name];if(p!==void 0&&d.width!==p||h!==void 0&&d.height!==h)throw new Error(`overlay ${c.name}: image size does not match base.png`);let v=r(d),f=sp(v,d.width,d.height);if(!f)continue;let[g,b,y,s]=f,m=new Uint8Array(y*s);for(let z=0;z<s;z++)m.set(v.subarray((b+z)*d.width+g,(b+z)*d.width+g+y),z*y);let w=n(f,o,m,y),x=[];for(let z=0;z<w.rest.length;z+=2){let U=i(w.rest[z],w.rest[z+1],0);x.push({...U,brow:0,jaw:0})}let S=e.addLayer(`overlay_${c.name}`,l(d,f),w);S.visible=!1,u.set(c.name,{mesh:w,weights:x,layer:S})}return{set(c){let d=new Set(c);for(let[v,f]of u)f.layer.visible=d.has(v)},update(c,d,v,f){for(let{mesh:g,weights:b,layer:y}of u.values())if(y.visible)for(let s=0;s<b.length;s++)v(g.rest[s*2],g.rest[s*2+1],b[s],c,d,f),g.pos[s*2]=f[0],g.pos[s*2+1]=f[1]}}}function Yr(e){if(!e||typeof e!="object"||Array.isArray(e))throw new TypeError("lipSync: expected an object");let t=e,a={};for(let n of["granularity","openness","closeSpeed"]){let r=t[n];if(r!==void 0){if(typeof r!="number"||!Number.isFinite(r)||r<0||r>1)throw new RangeError(`lipSync.${n}: expected 0\u20131`);a[n]=r}}if(t.preset!==void 0){if(!["calm","default","lively","subtle","big","custom"].includes(t.preset))throw new RangeError("lipSync.preset: expected calm, default, lively, subtle, big or custom");a.preset=t.preset}return a}function _o(e={},t={granularity:.5,openness:.5,closeSpeed:.5}){let a=Yr(e);return{granularity:a.granularity??t.granularity,openness:a.openness??t.openness,closeSpeed:a.closeSpeed??t.closeSpeed}}var ba=(e,t,a,n)=>e===.5?a:e<.5?t+(a-t)*e*2:a+(n-a)*(e-.5)*2;function Po(e){return{arm:ba(e.granularity,.2,.6,.9),trigger:ba(e.granularity,.65,.8,.95),relax:ba(e.granularity,1.5,5,12),range:ba(e.granularity,.7,.3,.05),risePower:ba(e.granularity,.05,.3,.8),openness:ba(e.openness,.55,1,1.25),audioRelease:ba(e.closeSpeed,6,32,45),kanaRelease:ba(e.closeSpeed,6,22,45)}}var pp=new Set(["angleX","angleY","angleZ","bodyAngleX","bodyAngleZ","armAngle","handAngle","gazeX","gazeY"]),Ur={nod:{label:"Nod",dur:1.7,tracks:{angleY:[[0,0],[.32,-13],[.62,2],[.95,-9],[1.3,1],[1.7,0]],angleZ:[[0,0],[.4,-2],[1,-1],[1.7,0]],bodyAngleX:[[0,0],[.5,-1.5],[1.7,0]],eyeSmile:[[0,0],[.3,.45],[1.3,.45],[1.7,0]],eyeOpen:[[0,1],[.3,.72],[1.3,.72],[1.7,1]],mouthOpen:[[0,0],[.3,.12],[1.3,.12],[1.7,0]],mouthForm:[[0,0],[.3,-.6],[1.7,-.3]]}},tilt:{label:"Head tilt",dur:2.6,tracks:{angleZ:[[0,0],[.55,17],[2,15],[2.6,0]],angleX:[[0,0],[.6,8],[2,7],[2.6,0]],angleY:[[0,0],[.6,4],[2.6,0]],bodyAngleZ:[[0,0],[.8,3],[2,3],[2.6,0]],gazeX:[[0,0],[.4,.5],[2.1,.4],[2.6,0]],gazeY:[[0,0],[.4,.35],[2.1,.3],[2.6,0]],browAngle:[[0,0],[.5,-.7],[2.1,-.6],[2.6,0]],browY:[[0,0],[.5,.35],[2.1,.3],[2.6,0]]}},think:{label:"Thinking",dur:3.6,tracks:{angleX:[[0,0],[.7,-11],[3,-9],[3.6,0]],angleY:[[0,0],[.7,9],[3,8],[3.6,0]],angleZ:[[0,0],[.8,6],[3,5],[3.6,0]],gazeX:[[0,0],[.35,-.8],[3.1,-.7],[3.6,0]],gazeY:[[0,0],[.35,.7],[3.1,.6],[3.6,0]],handAngle:[[0,0],[.6,3],[3,3],[3.6,0]],fingerTap:[[0,0],[.9,0],[1.05,1],[1.2,0],[1.4,1],[1.55,0],[1.75,1],[1.9,0],[2.3,0],[2.45,1],[2.6,0],[3.6,0]],browY:[[0,0],[.6,.25],[3,.2],[3.6,0]],browAngle:[[0,0],[.6,-.3],[3,-.3],[3.6,0]],mouthForm:[[0,0],[.6,.4],[3.6,0]]}},giggle:{label:"Chuckle",dur:2.2,tracks:{eyeOpen:[[0,1],[.2,0],[1.8,0],[2.2,1]],eyeSmile:[[0,0],[.2,1],[1.8,1],[2.2,0]],mouthOpen:[[0,0],[.2,.5],[.45,.32],[.7,.55],[.95,.34],[1.2,.5],[1.8,.3],[2.1,0]],mouthForm:[[0,0],[.2,-.8],[2.2,-.2]],blush:[[0,0],[.3,.7],[1.8,.7],[2.2,.1]],angleY:[[0,0],[.2,-5],[.45,-1],[.7,-6],[.95,-2],[1.2,-5],[1.6,-2],[2.2,0]],angleZ:[[0,0],[.3,-6],[1.8,-5],[2.2,0]],bodyAngleZ:[[0,0],[.25,2],[.5,-1],[.75,2],[1,-1],[1.3,1.5],[2.2,0]],browY:[[0,0],[.3,.3],[1.8,.3],[2.2,0]]}},surprise:{label:"Surprise",dur:2,tracks:{angleY:[[0,0],[.12,10],[.5,6],[1.5,5],[2,0]],angleX:[[0,0],[.12,-4],[2,0]],bodyAngleX:[[0,0],[.15,-4],[1.5,-3],[2,0]],eyeOpen:[[0,1],[.1,1.25],[1.5,1.2],[2,1]],browY:[[0,0],[.1,1],[1.5,.9],[2,0]],mouthOpen:[[0,0],[.12,.6],[1.4,.45],[2,0]],mouthForm:[[0,0],[.12,.6],[1.5,.55],[2,0]],armAngle:[[0,0],[.15,-4],[1.5,-3],[2,0]]}},shy:{label:"Shy",dur:3.2,tracks:{angleX:[[0,0],[.6,14],[2.6,12],[3.2,0]],angleY:[[0,0],[.6,-9],[2.6,-8],[3.2,0]],angleZ:[[0,0],[.7,-8],[2.6,-7],[3.2,0]],gazeX:[[0,0],[.3,.8],[1.6,.8],[1.9,-.3],[2.2,.8],[2.8,.6],[3.2,0]],gazeY:[[0,0],[.3,-.5],[2.8,-.4],[3.2,0]],eyeOpen:[[0,1],[.5,.75],[2.7,.75],[3.2,1]],eyeSmile:[[0,0],[.5,.5],[2.7,.5],[3.2,0]],blush:[[0,0],[.8,1],[2.7,1],[3.2,0]],browAngle:[[0,0],[.5,-.6],[2.7,-.5],[3.2,0]],mouthForm:[[0,0],[.5,-.4],[3.2,0]],handAngle:[[0,0],[.8,4],[2.6,4],[3.2,0]]}},no:{label:"Shake head",dur:1.9,tracks:{angleX:[[0,0],[.2,13],[.45,-13],[.7,12],[.95,-10],[1.2,5],[1.5,0]],angleY:[[0,0],[.2,-3],[1.3,-3],[1.9,0]],bodyAngleX:[[0,0],[.3,1.5],[.6,-1.5],[.9,1],[1.3,0]],eyeOpen:[[0,1],[.15,0],[1.4,0],[1.9,1]],eyeSmile:[[0,0],[.15,1],[1.4,1],[1.9,0]],browAngle:[[0,0],[.2,-.5],[1.4,-.5],[1.9,0]]}},wink:{label:"Wink",dur:2,tracks:{angleZ:[[0,0],[.35,-13],[1.5,-12],[2,0]],angleX:[[0,0],[.35,9],[1.5,8],[2,0]],bodyAngleZ:[[0,0],[.5,-2],[1.5,-2],[2,0]],eyeOpenL:[[0,1],[.25,1],[.4,0],[1.4,0],[1.6,1]],eyeSmileL:[[0,0],[.3,1],[1.5,1],[1.7,0]],mouthOpen:[[0,0],[2,0]],mouthForm:[[0,0],[.35,-.8],[2,0]],blush:[[0,0],[.4,.5],[1.6,.5],[2,0]]}},greet:{label:"Greeting",dur:2.6,tracks:{angleY:[[0,0],[.7,-18],[1.2,-17],[1.9,2],[2.6,0]],bodyAngleX:[[0,0],[.8,2],[1.8,0]],bodyAngleZ:[[0,0],[.8,1.5],[2,0]],armAngle:[[0,0],[.8,3],[2,0]],eyeOpen:[[0,1],[.5,0],[1.4,0],[1.8,1]],eyeSmile:[[0,0],[.5,1],[1.6,1],[2.3,.4],[2.6,0]],mouthOpen:[[0,0],[1.6,0],[1.8,.3],[2.3,.2],[2.6,0]],mouthForm:[[0,0],[1.6,-.8],[2.6,-.3]],blush:[[0,0],[1.6,.3],[2.6,0]]}}},Xr={lookAround:{label:"Look around",dur:5.2,idle:!0,tracks:{gazeX:[[0,0],[.25,-.85],[1.5,-.8],[1.8,.1],[2.1,.85],[3.4,.8],[3.7,0],[5.2,0]],gazeY:[[0,0],[.25,.15],[1.8,.25],[2.1,.1],[3.7,0],[5.2,0]],angleX:[[0,0],[.7,-20],[1.6,-18],[2.5,19],[3.5,17],[4.4,0],[5.2,0]],angleY:[[0,0],[.7,3],[1.8,5],[2.5,3],[4.4,0]],angleZ:[[0,0],[.8,4],[1.8,0],[2.6,-4],[4.4,0]],bodyAngleX:[[0,0],[1,-4],[2.8,4],[4.6,0]],bodyAngleZ:[[0,0],[1,1.5],[2.8,-1.5],[4.6,0]],handAngle:[[0,0],[1,-2],[2.8,2],[4.6,0]],browY:[[0,0],[.5,.35],[3.6,.3],[4.4,0]],breath:[[0,.2],[.6,.85],[3.6,.7],[4.6,0],[5.2,.1]]}},glance:{label:"Side glance",dur:4.6,idle:!0,tracks:{gazeX:[[0,0],[.18,.9],[2.6,.85],[2.9,.15],[3.2,0],[4.6,0]],gazeY:[[0,0],[.18,.4],[2.6,.35],[3.2,0]],angleX:[[0,0],[.6,13],[2.6,11],[3.6,0]],angleY:[[0,0],[.6,6],[2.6,5],[3.6,0]],angleZ:[[0,0],[.7,-5],[2.6,-4],[3.6,0]],bodyAngleX:[[0,0],[1,2.5],[2.8,2],[4,0]],eyeOpen:[[0,1],[.3,1.06],[2.5,1.05],[2.8,.85],[3.4,1]],browY:[[0,0],[.4,.4],[2.5,.35],[3.4,0]],browAngle:[[0,0],[.4,-.2],[2.5,-.2],[3.4,0]],breath:[[0,0],[.5,.6],[2.6,.55],[3.8,0],[4.6,.3]]}},sway:{label:"Sway",dur:7,idle:!0,tracks:{bodyAngleZ:[[0,0],[1.6,6],[3.4,-6],[5.2,5],[7,0]],bodyAngleX:[[0,0],[1.6,3],[3.4,-3],[5.2,2.5],[7,0]],angleZ:[[0,0],[1.8,-10],[3.6,10],[5.4,-8],[7,0]],angleX:[[0,0],[1.8,6],[3.6,-6],[5.4,5],[7,0]],angleY:[[0,0],[.9,3],[1.8,0],[2.7,3],[3.6,0],[4.5,3],[5.4,0],[7,0]],armAngle:[[0,0],[1.6,3],[3.4,-3],[5.2,2],[7,0]],handAngle:[[0,0],[1.8,-4],[3.6,4],[5.4,-3],[7,0]],gazeX:[[0,0],[1.8,-.3],[3.6,.3],[5.4,-.2],[7,0]],eyeOpen:[[0,1],[.8,.82],[6.2,.82],[7,1]],eyeSmile:[[0,0],[.8,.35],[6.2,.35],[7,0]],breath:[[0,0],[.9,1],[1.8,0],[2.7,1],[3.6,0],[4.5,1],[5.4,0],[6.3,.8],[7,0]]}},sigh:{label:"Sigh",dur:5.6,idle:!0,tracks:{breath:[[0,0],[1.3,1.25],[1.9,1.25],[3.6,0],[5.6,0]],angleY:[[0,0],[1.3,9],[1.9,9],[3.3,-9],[4.6,-6],[5.6,0]],angleZ:[[0,0],[1.3,-3],[3.3,5],[5.6,0]],bodyAngleX:[[0,0],[1.3,-2.5],[3.3,2.5],[5.6,0]],bodyAngleZ:[[0,0],[1.9,1],[3.3,-1.5],[5.6,0]],armAngle:[[0,0],[1.3,-2.5],[3.3,2],[5.6,0]],gazeY:[[0,0],[1.2,.4],[2,.3],[3.2,-.4],[4.8,-.2],[5.6,0]],eyeOpen:[[0,1],[1,.95],[1.9,.6],[3.4,.6],[4.6,.78],[5.6,1]],browY:[[0,0],[1.3,.35],[3.2,-.2],[5.6,0]],browAngle:[[0,0],[1.9,-.4],[4.6,-.35],[5.6,0]]}},doze:{label:"Drowsy",dur:7.2,idle:!0,tracks:{eyeOpen:[[0,1],[1.8,.78],[3.2,.62],[4.5,.55],[4.75,1.1],[5.6,1.05],[7.2,1]],angleY:[[0,0],[1.8,-6],[3.2,-9],[4.5,-17],[4.75,5],[5.6,2],[7.2,0]],angleZ:[[0,0],[2,4],[4.5,10],[4.75,-2],[7.2,0]],angleX:[[0,0],[4.5,-4],[4.75,3],[5.4,-6],[6.2,5],[7.2,0]],bodyAngleZ:[[0,0],[4.5,3],[4.8,-2],[7.2,0]],bodyAngleX:[[0,0],[4.5,2],[4.8,-1.5],[7.2,0]],armAngle:[[0,0],[4.5,3],[4.8,-2],[7.2,0]],handAngle:[[0,0],[4.5,5],[4.8,-1],[7.2,0]],gazeY:[[0,0],[4.5,-.4],[4.75,.2],[7.2,0]],gazeX:[[0,0],[4.8,0],[5.3,-.6],[6.1,.6],[6.8,0]],browY:[[0,0],[4.5,-.35],[4.75,.8],[5.8,.3],[7.2,0]],breath:[[0,0],[1.1,.7],[2.6,0],[3.8,.6],[4.5,.2],[4.8,1.1],[6,.2],[7.2,0]]}},stretch:{label:"Stretch",dur:6.2,idle:!0,tracks:{angleZ:[[0,0],[1.3,-22],[2.3,-21],[3.8,20],[4.8,19],[6.2,0]],angleY:[[0,0],[1.3,5],[2.3,7],[3.1,-3],[3.8,5],[4.8,6],[6.2,0]],angleX:[[0,0],[1.3,-5],[3.8,5],[6.2,0]],bodyAngleZ:[[0,0],[1.3,4],[3.8,-4],[6.2,0]],bodyAngleX:[[0,0],[1.3,-2],[3.8,2],[6.2,0]],armAngle:[[0,0],[1.3,2],[3.8,-2],[6.2,0]],eyeOpen:[[0,1],[.8,.62],[4.9,.62],[5.6,1]],browAngle:[[0,0],[1,-.3],[4.9,-.3],[5.8,0]],breath:[[0,0],[1.3,1.1],[2.3,.9],[3.1,.2],[3.8,1.1],[4.8,.9],[6.2,0]]}},lean:{label:"Peek",dur:4.8,idle:!0,tracks:{bodyAngleX:[[0,0],[.9,6],[3.4,6],[4.4,0]],bodyAngleZ:[[0,0],[.9,-3],[3.4,-3],[4.4,0]],angleX:[[0,0],[.9,9],[2,7],[2.6,10],[3.4,8],[4.4,0]],angleY:[[0,0],[.9,-6],[3.4,-5],[4.4,0]],angleZ:[[0,0],[.9,10],[2.2,12],[3.4,9],[4.4,0]],armAngle:[[0,0],[.9,-3],[3.4,-3],[4.4,0]],handAngle:[[0,0],[.9,3],[3.4,3],[4.4,0]],gazeY:[[0,0],[.6,.45],[3.4,.4],[4.2,0]],gazeX:[[0,0],[1.5,0],[1.8,-.3],[2.3,.2],[2.8,0],[4.2,0]],eyeOpen:[[0,1],[.6,1.1],[3.4,1.08],[4.2,1]],browY:[[0,0],[.6,.45],[3.4,.4],[4.2,0]],browAngle:[[0,0],[.6,-.3],[3.4,-.3],[4.2,0]],blush:[[0,0],[1.2,.25],[3.4,.25],[4.4,0]],breath:[[0,0],[.8,.8],[3.4,.6],[4.4,0],[4.8,.2]]}},hum:{label:"Listen",dur:5.6,idle:!0,tracks:{angleY:[[0,0],[.45,-5],[.9,2],[1.35,-5],[1.8,2],[2.25,-5],[2.7,2],[3.15,-5],[3.6,2],[4.05,-4],[4.8,0]],angleZ:[[0,0],[.9,8],[1.8,-8],[2.7,8],[3.6,-8],[4.6,0]],angleX:[[0,0],[.9,4],[1.8,-4],[2.7,4],[3.6,-4],[4.6,0]],bodyAngleZ:[[0,0],[.9,-3],[1.8,3],[2.7,-3],[3.6,3],[4.6,0]],bodyAngleX:[[0,0],[1.8,2],[3.6,-2],[4.8,0]],handAngle:[[0,0],[.9,3],[1.8,-3],[2.7,3],[3.6,-3],[4.6,0]],fingerTap:[[0,0],[.45,1],[.9,0],[1.35,1],[1.8,0],[2.25,1],[2.7,0],[3.15,1],[3.6,0],[5.6,0]],gazeX:[[0,0],[.9,.3],[1.8,-.3],[2.7,.3],[3.6,-.3],[4.6,0]],eyeOpen:[[0,1],[.4,.72],[4.6,.72],[5.3,1]],eyeSmile:[[0,0],[.4,.55],[4.6,.55],[5.3,0]],blush:[[0,0],[.8,.3],[4.6,.3],[5.6,0]],browY:[[0,0],[.5,.25],[4.6,.25],[5.4,0]],breath:[[0,0],[.9,.9],[1.8,.2],[2.7,.9],[3.6,.2],[4.6,.8],[5.6,0]]}},tap:{label:"Tap",dur:5,idle:!0,tracks:{gazeX:[[0,0],[.3,-.6],[2.2,-.5],[2.5,-.1],[2.8,-.6],[4.2,-.5],[4.7,0]],gazeY:[[0,0],[.3,.55],[4.2,.5],[4.7,0]],angleX:[[0,0],[.8,-11],[2.4,-9],[3,-12],[4.2,-10],[5,0]],angleY:[[0,0],[.8,8],[4.2,7],[5,0]],angleZ:[[0,0],[.8,6],[2.4,4],[3,7],[4.2,5],[5,0]],bodyAngleX:[[0,0],[1,-2],[4.2,-2],[5,0]],handAngle:[[0,0],[.8,3],[4.2,3],[5,0]],fingerTap:[[0,0],[.9,0],[1.05,1],[1.2,0],[1.4,1],[1.55,0],[1.75,1],[1.9,0],[2.6,0],[2.75,1],[2.9,0],[3.1,1],[3.25,0],[5,0]],browY:[[0,0],[.6,.3],[4.2,.25],[5,0]],browAngle:[[0,0],[.6,-.35],[4.2,-.3],[5,0]],eyeOpen:[[0,1],[.6,.9],[4.2,.9],[5,1]],breath:[[0,0],[.8,.7],[2.2,.4],[3.2,.8],[4.4,0],[5,.2]]}},readNote:{label:"Read script",dur:2.6,idle:!0,tracks:{gazeY:[[0,0],[.2,-.85],[1.5,-.8],[1.75,0],[2.6,0]],gazeX:[[0,0],[.2,-.15],[1.5,-.1],[1.75,0]],angleY:[[0,0],[.45,-9],[1.5,-8],[2,1],[2.6,0]],angleZ:[[0,0],[.5,2],[1.6,2],[2.6,0]],eyeOpen:[[0,1],[.3,.78],[1.5,.78],[1.75,1]],breath:[[0,.3],[.8,.5],[1.8,.2],[2.6,.4]]}},waiting:{label:"Fidget",dur:6.4,idle:!0,tracks:{bodyAngleZ:[[0,0],[.9,5],[2.4,4],[3.3,-5],[5.2,-4],[6.4,0]],bodyAngleX:[[0,0],[.9,3],[3.3,-3],[5.2,-2],[6.4,0]],angleZ:[[0,0],[1,-6],[2.4,-4],[3.4,6],[5.2,5],[6.4,0]],angleX:[[0,0],[1.2,-8],[2.2,2],[3.6,12],[5,10],[6.2,0]],angleY:[[0,0],[1.2,-3],[2.2,2],[3.6,-2],[6.2,0]],armAngle:[[0,0],[.9,3],[3.3,-3],[5.2,-2],[6.4,0]],handAngle:[[0,0],[1.2,3],[3.4,-3],[6.4,0]],fingerTap:[[0,0],[4.2,0],[4.35,1],[4.5,0],[4.7,1],[4.85,0],[6.4,0]],gazeX:[[0,0],[.9,-.7],[1.9,-.6],[2.1,0],[2.7,0],[2.9,.8],[5,.7],[5.4,0],[6.4,0]],gazeY:[[0,0],[.9,-.2],[2.1,0],[2.9,.3],[5.4,0]],eyeOpen:[[0,1],[2,1],[2.2,1.06],[2.8,1.05],[3.1,.85],[5.4,.85],[6.2,1]],browAngle:[[0,0],[.9,-.35],[2,-.35],[2.3,0],[3.1,-.4],[5.4,-.35],[6.4,0]],browY:[[0,0],[2.2,.4],[2.8,.35],[3.2,0],[6.4,0]],breath:[[0,.3],[.9,.8],[2,.3],[2.6,.9],[3.4,.2],[4.4,.8],[5.6,0],[6.4,.2]]}},spaceOut:{label:"Daydream",dur:7.4,idle:!0,tracks:{gazeX:[[0,0],[1.4,-.55],[4.8,-.6],[5.6,.1],[7,0]],gazeY:[[0,0],[1.4,.6],[4.8,.55],[5.6,0],[7,0]],angleX:[[0,0],[2,-9],[4.8,-10],[6,2],[7.4,0]],angleY:[[0,0],[2,7],[4.8,8],[6,-2],[7.4,0]],angleZ:[[0,0],[2,9],[4.8,11],[6,2],[7.4,0]],bodyAngleZ:[[0,0],[2.2,3],[4.8,3.5],[6.4,0]],bodyAngleX:[[0,0],[2.2,-2],[4.8,-2],[6.4,0]],handAngle:[[0,0],[2.2,4],[4.8,5],[6.4,0]],armAngle:[[0,0],[2.2,2],[4.8,2],[6.4,0]],eyeOpen:[[0,1],[1.4,.8],[3,.8],[3.35,.56],[3.8,.8],[4.8,.8],[5.6,1.04],[6.4,1]],browY:[[0,0],[1.6,.15],[4.8,.15],[5.6,.35],[6.6,0]],breath:[[0,0],[1.6,.9],[3.4,0],[5,.9],[6.2,.1],[7.4,0]]}}};function cp(e,t){if(t<=e[0][0])return e[0][1];let a=e.length-1;if(t>=e[a][0])return e[a][1];let n=0;for(;t>e[n+1][0];)n++;let[r,i]=e[n],[o,p]=e[n+1],h=g=>g<=0||g>=a?0:(e[g+1][1]-e[g-1][1])/(e[g+1][0]-e[g-1][0]),l=o-r,u=(t-r)/l,c=h(n)*l,d=h(n+1)*l,v=u*u,f=v*u;return(2*f-3*v+1)*i+(f-2*v+u)*c+(-2*f+3*v)*p+(f-v)*d}var dn={a:{open:.9,form:0,label:"\u3042"},i:{open:.5,form:-.85,label:"\u3044"},u:{open:.4,form:.9,label:"\u3046"},e:{open:.62,form:-.4,label:"\u3048"},o:{open:.75,form:.6,label:"\u304A"},n:{open:0,form:null,label:"\u3093"}},dp={a:"\u3042\u304B\u3055\u305F\u306A\u306F\u307E\u3084\u3089\u308F\u304C\u3056\u3060\u3070\u3071\u3041",i:"\u3044\u304D\u3057\u3061\u306B\u3072\u307F\u308A\u304E\u3058\u3062\u3073\u3074\u3043",u:"\u3046\u304F\u3059\u3064\u306C\u3075\u3080\u3086\u308B\u3050\u305A\u3065\u3076\u3077\u3045\u3094",e:"\u3048\u3051\u305B\u3066\u306D\u3078\u3081\u308C\u3052\u305C\u3067\u3079\u307A\u3047",o:"\u304A\u3053\u305D\u3068\u306E\u307B\u3082\u3088\u308D\u3092\u3054\u305E\u3069\u307C\u307D\u3049"},Go={};for(let[e,t]of Object.entries(dp))for(let a of t)Go[a]=e;var gp=new Set([..."\u307E\u307F\u3080\u3081\u3082\u3070\u3073\u3076\u3079\u307C\u3071\u3074\u3077\u307A\u307D"]),up=new Set([..."\u3042\u3044\u3046\u3048\u304A\u3041\u3043\u3045\u3047\u3049"]),Fo={\u3083:"a",\u3085:"u",\u3087:"o"},fp=new Set([..."\u3001\u3002\uFF0C\uFF0E,.\uFF01\uFF1F!? \u3000\u2026"]),hp=e=>e.replace(/[ァ-ヶ]/g,t=>String.fromCharCode(t.charCodeAt(0)-96));function mp(e,t=.14){let a=[];for(let n of hp(e)){let r=a[a.length-1];if(Fo[n]&&r){r.vowel=Fo[n];continue}if(n==="\u30FC"&&r){r.dur+=t;continue}if(n==="\u3063"){a.push({vowel:"n",dur:t*.8,onset:null});continue}if(n==="\u3093"){a.push({vowel:"n",dur:t,onset:null});continue}if(fp.has(n)){a.push({vowel:"n",dur:t*2.2,onset:null});continue}let i=Go[n];i&&a.push({vowel:i,dur:t,onset:gp.has(n)?"lips":up.has(n)?null:"consonant"})}return a}function bp(e,t,a=.5){if(a!==.5)return yp(e,t,a);let n=0;for(let r of e){if(t<n+r.dur){let i=(t-n)/r.dur,o=dn[r.vowel],p=r.onset==="lips"?.05:r.onset==="consonant"?.45:1,h=i<.35?p+(1-p)*(i/.35):1;return{open:o.open*h,form:o.form,vowel:r.vowel}}n+=r.dur}return null}function yp(e,t,a){let n=a<.5?(.5-a)*.72:0,r=0,i=0,o=null;for(let p of e){let h=p.vowel;if(p.vowel==="n"?n&&p.dur<=.2&&o?h=o:(i=0,o=null):((!o||i>=n)&&(o=p.vowel,i=0),i+=p.dur,n&&(h=o)),t<r+p.dur){let l=dn[h],u=p.onset==="lips"?.05:p.onset==="consonant"?.45:1,c=a<.5?1-(1-u)*a*2:u*(2-a*2),d=Math.min(p.dur*.35,.05),v=(t-r)/d;return{open:l.open*(v<1?c+(1-c)*v:1),form:l.form,vowel:h}}r+=p.dur}return null}var Tr={...Ur,...Xr},Oo={amp:1,stiff:1.8},vp=/^(angle|bodyAngle|armAngle|handAngle)/,xp=new Set(["eyeOpen","eyeOpenL","eyeSmileL","eyeSmile","mouthOpen","mouthForm","blush","browY","browAngle"]),Dn=(e,t,a)=>{let n=Math.min(1,Math.max(0,(a-e)/(t-e)));return n*n*(3-2*n)};function Ro(e,t){let a=Math.floor(e),n=e-a,r=o=>{let p=Math.sin((o+t*57.3)*127.1)*43758.5453;return p-Math.floor(p)},i=n*n*(3-2*n);return(r(a)*(1-i)+r(a+1)*i)*2-1}var sa=(e,t)=>Ro(e,t)*.7+Ro(e*2.3,t+9)*.3,Ft=(e,t,a)=>Math.max(t,Math.min(a,e)),Wo={normal:{label:"Neutral",p:{}},smile:{label:"Smile",p:{eyeOpen:0,eyeSmile:1,blush:.35,browY:.2}},shy:{label:"Blush",p:{eyeOpen:.78,eyeSmile:.5,blush:1,browAngle:-.5,browY:-.1,glance:[.7,.35]}},jito:{label:"Half-lidded",p:{eyeOpen:.5,browY:-.5,browAngle:.6}},surprise:{label:"Surprise",p:{eyeOpen:1.22,browY:1,mouthOpen:.6,mouthForm:.6}},wink:{label:"Wink",p:{eyeOpenL:0,eyeSmileL:1,blush:.3}},happyTalk:{label:"happy",p:{eyeOpen:.8,eyeSmile:.45,blush:.35,browY:.25,mouthForm:-.5}},sadTalk:{label:"sad",p:{eyeOpen:.78,browAngle:-.8,browY:-.2,mouthForm:.3,glance:[0,-.35]}},angryTalk:{label:"angry",p:{eyeOpen:.72,browAngle:.85,browY:-.55,mouthForm:.2}},surprisedTalk:{label:"surprised",p:{eyeOpen:1.18,browY:.9,mouthForm:.9}},relaxedTalk:{label:"relaxed",p:{eyeOpen:.82,eyeSmile:.35,blush:.15,browY:.1}}},Bo={happy:["happyTalk","nod"],sad:["sadTalk","sigh"],angry:["angryTalk","no"],surprised:["surprisedTalk","surprise"],relaxed:["relaxedTalk","sway"],neutral:["normal",null]},wp={gazeX:[260,.9],gazeY:[260,.9],angleX:[55,.72],angleY:[55,.72],angleZ:[45,.75],bodyAngleX:[14,.9],bodyAngleZ:[12,.9],weightShift:[14,.9],armAngle:[20,.85],handAngle:[30,.8]};function kp(e){let t=(e+.45)%5,a=t<2.5?-.7:.7,n=-a,r=t%2.5;if(r>=.9)return n;let i=r/.9,o=i*i*i*(10+i*(-15+6*i));return a+(n-a)*o}var Nr=class{constructor(t,a=!1,n=null){this.armRig=n,this.armFollow=0,this.armVelocity=0,this.planted=a,this.mode="auto",this.P=Object.fromEntries(In.map(r=>[r.id,r.def])),this.manual={...this.P},this.cur={...this.P},this.vel=Object.fromEntries(In.map(r=>[r.id,0])),this.expr="normal",this.exprMix={},this.t=0,this.blink={t:0,start:1.5,double:!1},this.gaze={x:0,y:0,next:0},this.tap={next:4,until:-1},this.pointer=null,this.faceCenter=[...t],this.lipOpen=null,this.lipForm=0,this.speaking=!1,this.voice=0,this.mouth=0,this.vowel="a",this.vowelForm=0,this.lipSync=_o(),this.lipMotion=Po(this.lipSync),this.syllableArmed=!0,this.voicePeak=0,this.voiceTrough=0,this.kana=null,this.lipHold=null,this.emotionUntil=0,this.talkGain=1,this.play=null,this.autoMotion=!0,this.nextAuto=14,this.autoIdle=!0,this.nextIdle=3,this.lastAuto=null,this.onMotion=null}setExpression(t){this.expr=t}hasMotion(t){return t in Tr}setVoiceLevel(t){this.voice=Math.min(1,Math.max(0,Number(t)||0))}setLipSync(t){this.lipSync=_o(t,this.lipSync),this.lipMotion=Po(this.lipSync)}setSpeaking(t){t!==this.speaking&&(this.speaking=!!t,t||(this.emotionUntil=this.t+1.2,this.voice=0))}setEmotion(t,{playMotion:a=!0}={}){let n=Bo[t]??Bo.neutral;this.expr=n[0],this.emotionUntil=1/0,n[1]&&a&&this.playMotion(n[1])}speakKana(t,{speed:a,loop:n=!1}={}){this.lipHold=null;let r=mp(t,a===void 0?.14:1/Ft(Number(a)||7,4,12));this.kana=r.length?{moras:r,t:0,loop:n,duration:r.reduce((i,o)=>i+o.dur,0)}:null}holdMouth(t){this.kana=null,this.lipHold=Object.hasOwn(dn,t)?t:null}stopLipSync(){this.kana=null,this.lipHold=null,this.lipOpen=null,this.mouth=0}getLipSyncState(){return{active:this.kana!==null||this.lipHold!==null,open:this.P.mouthOpen,form:this.P.mouthForm}}speechMouth(t){if(this.kana||this.lipHold){let d;if(this.lipHold?d=dn[this.lipHold]:(this.kana.t+=t,this.kana.loop&&(this.kana.t%=this.kana.duration),d=bp(this.kana.moras,this.kana.t,this.lipSync.granularity)),!d)return this.kana=null,this.mouth>.01?[this.mouth*=this.lipSync.closeSpeed===.5?.6:Math.exp(-t*this.lipMotion.kanaRelease),this.vowelForm]:null;let v=this.lipMotion.openness===1?d.open:Math.min(1,d.open*this.lipMotion.openness),f=v>this.mouth?1-Math.exp(-t*30):1-Math.exp(-t*this.lipMotion.kanaRelease);return this.mouth+=(v-this.mouth)*f,d.form!==null&&(this.vowelForm=d.form),[this.mouth,this.vowelForm]}let a=this.speaking?this.voice:0,n=1-Math.exp(-t*this.lipMotion.relax);this.voicePeak=a>this.voicePeak?a:this.voicePeak+(a-this.voicePeak)*n,this.voiceTrough=a<this.voiceTrough?a:this.voiceTrough+(a-this.voiceTrough)*n;let r=Math.max(this.voicePeak,.05);if(a<r*this.lipMotion.arm)this.syllableArmed=!0;else if(this.syllableArmed&&a>r*this.lipMotion.trigger&&a>.1){this.syllableArmed=!1;let d=Math.random();this.vowel=d<.4?"a":d<.58?"o":d<.74?"e":d<.88?"i":"u"}let i=this.voicePeak-this.voiceTrough,o=i<r*this.lipMotion.range?1:Math.max(0,(a-this.voiceTrough)/i),p=dn[this.vowel??"a"],h=Math.min(1,Math.pow(a,.7)*1.15)*Math.pow(o,this.lipMotion.risePower),l=this.speaking?Math.min(.95,h)*(.45+.55*p.open/.9):0,u=this.lipMotion.openness===1?l:Math.min(1,l*this.lipMotion.openness),c=u>this.mouth?1-Math.exp(-t*40):1-Math.exp(-t*this.lipMotion.audioRelease);return this.mouth+=(u-this.mouth)*c,this.speaking&&(this.vowelForm=p.form),this.speaking||this.mouth>.01?[this.mouth,this.vowelForm]:null}breathValue(t){this.breathPhase=(this.breathPhase??0)+t/(this.breathPeriod??3.8),this.breathPhase>=1&&(this.breathPhase-=1,this.breathPeriod=3.2+Math.random()*1.4);let a=this.breathPhase;return a<.4?Dn(0,.4,a):a<.88?1-Dn(.4,.88,a):0}playRandom(t){let a=t.filter(n=>n!==this.lastAuto);this.playMotion(a[Math.floor(Math.random()*a.length)])}playMotion(t){this.lastAuto=t,this.play={id:t,t:0},this.onMotion?.(t)}blinkValue(t){let a=this.blink;if(a.t+=t,a.t<a.start)return 1;let n=(a.t-a.start)/.17;return n>=1?(a.double?(a.double=!1,a.start=a.t+.07):(a.start=a.t+1.8+Math.random()*4.2,a.double=Math.random()<.18),1):n<.45?1-n/.45:(n-.45)/.55}update(t){this.t+=t;let a=this.t,n={};for(let f of In)n[f.id]=f.def;if(this.mode==="manual")Object.assign(n,this.manual);else if(this.mode==="auto"){if(n.angleX=sa(a*.18,1)*10+this.gaze.x*11,n.angleY=sa(a*.15,2)*6-1+this.gaze.y*7,n.angleZ=sa(a*.12,3)*10,n.bodyAngleX=sa(a*.1,4)*5*(this.planted?.35:1),n.bodyAngleZ=sa(a*.09,5)*4*(this.planted?.35:1),n.weightShift=this.planted?kp(a):.7*Math.sin(a*Math.PI*2/5),n.armAngle=sa(a*.14,6)*5,n.handAngle=sa(a*.21,7)*5,a>this.gaze.next){let f=Math.random();this.gaze.x=f<.45?0:(Math.random()*2-1)*.8,this.gaze.y=f<.45?0:(Math.random()*2-1)*.5,this.gaze.next=a+.8+Math.random()*2.5}if(n.gazeX=this.gaze.x+n.angleX/60,n.gazeY=this.gaze.y+n.angleY/60,a>this.tap.next&&(this.tap.until=a+1.1,this.tap.next=a+5+Math.random()*6),this.speaking){this.nextIdle=Math.max(this.nextIdle,a+2.5),this.nextAuto=Math.max(this.nextAuto,a+6);let f=this.talkGain;this.talkNod=(this.talkNod??0)+(this.voice*7*f-(this.talkNod??0))*Math.min(1,t*6),n.angleY-=this.talkNod,n.angleX+=sa(a*.6,11)*5*f,n.angleZ+=sa(a*.5,12)*4*f}!this.speaking&&a>this.emotionUntil&&(this.expr="normal",this.emotionUntil=1/0),this.speaking||(!this.play&&this.autoMotion&&a>this.nextAuto?(this.playRandom(Object.keys(Ur).filter(f=>f!=="surprise")),this.nextAuto=a+15+Math.random()*10,this.nextIdle=Math.max(this.nextIdle,a+5)):!this.play&&this.autoIdle&&a>this.nextIdle&&(this.playRandom(Object.keys(Xr)),this.nextIdle=a+5+Math.random()*5))}else if(this.mode==="mouse"&&this.pointer){let f=(this.pointer[0]-this.faceCenter[0])/500,g=(this.pointer[1]-this.faceCenter[1])/500;n.angleX=Ft(f*30,-30,30),n.angleY=Ft(-g*30,-30,30),n.angleZ=Ft(-f*g*25,-12,12),n.bodyAngleX=Ft(f*10,-10,10)*.6,n.gazeX=Ft(f*1.4,-1,1),n.gazeY=Ft(-g*1.4,-1,1),n.handAngle=Ft(f*4,-5,5)}this.mode!=="manual"&&(n.breath=this.breathValue(t),a<this.tap.until&&(n.fingerTap=Math.max(0,Math.sin((this.tap.until-a)*Math.PI*3.6))**2));let r=null,i=0;if(this.play){let f=Tr[this.play.id];if(this.play.t+=t,this.play.t>=f.dur)this.play=null,this.onMotion?.(null);else{r={};for(let[g,b]of Object.entries(f.tracks))r[g]=cp(b,this.play.t)*(f.idle&&vp.test(g)?Oo.amp:1);i=Dn(0,.15,this.play.t)*(1-Dn(f.dur-.25,f.dur,this.play.t));for(let[g,b]of Object.entries(r))pp.has(g)?n[g]+=b:g==="breath"?n[g]+=(b-n[g])*i:xp.has(g)||(n[g]=Math.max(n[g],Math.max(0,b)))}}if(this.mode!=="manual"&&(n.angleY+=n.breath*1.6),this.armRig?.arms&&this.mode!=="manual"){let{arms:f,body:g,legs:b}=this.armRig,y=-n.bodyAngleZ/10*g.maxRoll+(b?b.tilt*(1-(b.spine??.7))*n.weightShift:0),s=Ft(t,0,.05),m=Math.ceil(s*240);for(let S=0;S<m;S++){let z=s/m;this.armVelocity+=(100*(-y*.65-this.armFollow)-18*this.armVelocity)*z,this.armFollow+=this.armVelocity*z}let w=(f.swing??cn.swing)*Math.PI/180,x=f.inward??cn.inward;for(let[S,z]of[["L",1],["R",-1]]){let U=z*this.armFollow,oe=w*(U<0?x:1);n[`armSwing${S}`]=Ft((oe>0?U/oe:0)+(n.breath-.5)*.06,-1,1),n[`elbowBend${S}`]=n.breath*.025}}let o=Wo[this.expr].p,p=["eyeOpen","eyeOpenL","eyeSmileL","eyeSmile","mouthOpen","mouthForm","blush","browY","browAngle","gx","gy"],h={eyeOpen:o.eyeOpen??1,eyeOpenL:o.eyeOpenL??o.eyeOpen??1,eyeSmileL:o.eyeSmileL??o.eyeSmile??0,eyeSmile:o.eyeSmile??0,mouthOpen:o.mouthOpen??0,mouthForm:o.mouthForm??0,blush:o.blush??0,browY:o.browY??0,browAngle:o.browAngle??0,gx:o.glance?.[0]??0,gy:o.glance?.[1]??0},l=1-Math.exp(-t*9);for(let f of p)this.exprMix[f]===void 0&&(this.exprMix[f]=h[f]),this.exprMix[f]+=(h[f]-this.exprMix[f])*l;let u=this.exprMix,c={};for(let f of In){let g=f.id;if(this.mode==="manual"&&!r){c[g]=n[g],this.cur[g]=n[g],this.vel[g]=0;continue}let[b,y]=wp[g]??[120,.95];r&&/^angle|^body/.test(g)&&(Tr[this.play?.id??""]?.idle?(b*=Oo.stiff,y=.8):/^angle/.test(g)&&(b*=4.5,y=.75));let s=2*Math.sqrt(b)*y;this.vel[g]+=(b*(n[g]-this.cur[g])-s*this.vel[g])*t,this.cur[g]+=this.vel[g]*t,c[g]=this.cur[g]}let d=1;if(this.mode!=="manual"?(d=this.blinkValue(t),c.eyeROpen=u.eyeOpen*d,c.eyeLOpen=u.eyeOpenL*d,c.eyeSmile=u.eyeSmile,c.eyeSmileL=u.eyeSmileL,c.mouthOpen=u.mouthOpen,c.mouthForm=u.mouthForm,c.blush=u.blush,c.browY=u.browY+(c.angleY>0?c.angleY/60:0)-(1-d)*.18,c.browAngle=u.browAngle,c.gazeX=Ft(c.gazeX+u.gx,-1,1),c.gazeY=Ft(c.gazeY+u.gy,-1,1)):c.eyeSmileL=c.eyeSmile,r){let f=(b,y)=>{c[b]+=(y-c[b])*i},g=b=>Math.min(1.3,Math.max(0,b));"eyeOpen"in r&&(f("eyeROpen",g(r.eyeOpen)*d),"eyeOpenL"in r||f("eyeLOpen",g(r.eyeOpen)*d)),"eyeOpenL"in r&&f("eyeLOpen",g(r.eyeOpenL)*d),"eyeSmile"in r&&(f("eyeSmile",r.eyeSmile),"eyeSmileL"in r||f("eyeSmileL",r.eyeSmile)),"eyeSmileL"in r&&f("eyeSmileL",r.eyeSmileL);for(let b of["mouthOpen","mouthForm","blush","browY","browAngle"])b in r&&f(b,b==="mouthOpen"||b==="blush"?Math.max(0,r[b]):r[b])}let v=this.speechMouth(t);return v?(this.lipOpen=v[0],this.lipForm=v[1]):this.lipOpen!==null&&!this.speaking&&!this.kana&&(this.lipOpen=null),this.lipOpen!==null&&(c.mouthOpen=Math.max(c.mouthOpen*.3,this.lipOpen),c.mouthForm=Ft(this.lipForm,-1,1)),this.P=c,c}},Yn={neutral:"normal",smile:"smile",shy:"shy",surprise:"surprise",halfLidded:"jito",angry:"angryTalk",sad:"sadTalk",wink:"wink"},Mp={sad:{pitch:-6,gy:-.45}},sn=(e,t,a)=>Math.max(t,Math.min(a,e)),ln=Object.freeze({eyeOpen:1,eyeOpenL:1,eyeSmile:0,eyeSmileL:0,blush:0,browY:0,browAngle:0,mouthOpen:0,mouthForm:0,gx:0,gy:0,pitch:0});function Sp(e,t={}){let a=Wo[Yn[e]]?.p??{},n=Mp[e]??{},r=e==="neutral"?void 0:t[e]?.mouthOpen;return{eyeOpen:a.eyeOpen??1,eyeOpenL:a.eyeOpenL??a.eyeOpen??1,eyeSmile:a.eyeSmile??0,eyeSmileL:a.eyeSmileL??a.eyeSmile??0,blush:a.blush??0,browY:a.browY??0,browAngle:a.browAngle??0,mouthOpen:r??a.mouthOpen??0,mouthForm:a.mouthForm??0,gx:a.glance?.[0]??0,gy:n.gy??a.glance?.[1]??0,pitch:n.pitch??0}}function Ap(e,t){let a={...e};return a.eyeROpen=(e.eyeROpen??1)*t.eyeOpen,a.eyeLOpen=(e.eyeLOpen??1)*t.eyeOpenL,a.eyeSmile=Math.max(e.eyeSmile??0,t.eyeSmile),a.eyeSmileL=Math.max(e.eyeSmileL??e.eyeSmile??0,t.eyeSmileL),a.blush=Math.max(e.blush??0,t.blush),a.browY=sn((e.browY??0)+t.browY,-1,1),a.browAngle=sn((e.browAngle??0)+t.browAngle,-1,1),a.mouthOpen=Math.max(e.mouthOpen??0,t.mouthOpen),t.mouthOpen>(e.mouthOpen??0)&&(a.mouthForm=t.mouthForm),a.gazeX=sn((e.gazeX??0)+t.gx,-1,1),a.gazeY=sn((e.gazeY??0)+t.gy,-1,1),a.angleY=sn((e.angleY??0)+t.pitch,-30,30),a}var Dr=class{name="neutral";mix={...ln};constructor(t={}){this.settings=t}set(t){this.name=Object.hasOwn(Yn,t)?t:"neutral"}get active(){return this.name!=="neutral"||Object.keys(ln).some(t=>Math.abs(this.mix[t]-ln[t])>.001)}apply(t,a){if(!this.active)return this.mix={...ln},t;let n=Sp(this.name,this.settings),r=1-Math.exp(-Math.max(0,a)*12);for(let i of Object.keys(ln))this.mix[i]+=(n[i]-this.mix[i])*r;return Ap(t,this.mix)}},zo=e=>!!e&&typeof e=="object"&&!Array.isArray(e);function Gr(e){if(!zo(e))throw new TypeError("expressions: expected an object");let t={};for(let[a,n]of Object.entries(e)){if(a==="neutral"||!Object.hasOwn(Yn,a))continue;if(!zo(n))throw new TypeError(`expressions.${a}: expected an object`);let r={},i=n.mouthOpen;if(i!==void 0){if(typeof i!="number"||!Number.isFinite(i)||i<0||i>1)throw new RangeError(`expressions.${a}.mouthOpen: expected 0\u20131`);r.mouthOpen=i}t[a]=r}return t}function Ep(e={},t={}){let a={};for(let n of new Set([...Object.keys(e),...Object.keys(t)]))a[n]={...e[n],...t[n]};return a}var $o=["ball","low","crease","lash"],Lr=new Map,Cr=new Map;async function _r(e){return Cr.has(e)||Cr.set(e,fetch(e).then(t=>{if(!t.ok)throw new Error(`failed to load ${e}`);return t.json()})),Cr.get(e)}function Pr(e){if(Lr.has(e))return Lr.get(e);let t=new Promise((a,n)=>{let r=new Image;r.onload=()=>a(r),r.onerror=()=>n(new Error(`failed to load ${e}`)),r.src=e});return Lr.set(e,t),t}function Vo(e,t){let a=document.createElement("canvas");a.width=e.width,a.height=e.height;let n=a.getContext("2d");n.drawImage(e,0,0);let r=n.getImageData(0,0,a.width,a.height).data,i=new Uint8Array(a.width*a.height);for(let o=0;o<i.length;o++)i[o]=r[o*4+t];return i}var Sa=e=>Vo(e,3);function Tp(e,[t,a,n,r]){let i=document.createElement("canvas");return i.width=n,i.height=r,i.getContext("2d").drawImage(e,t,a,n,r,0,0,n,r),i}function Lp(e,t){let[a,n]=e.t.pivot,r=e.dir,i=e.pts,o=(v,f,g)=>{let b=Math.min(1,Math.max(0,(g-v)/(f-v)));return b*b*(3-2*b)},p=Math.cos(e.phi[0]),h=Math.sin(e.phi[0]),l=Math.cos(e.phi[1]),u=Math.sin(e.phi[1]),c=t.rest,d=t.pos;for(let v=0;v<c.length;v+=2){let f=c[v]-a,g=c[v+1]-n,b=f*r[0]+g*r[1],y=i[0][0]+f*p-g*h,s=i[0][1]+f*h+g*p,m=f-r[0]*e.L1,w=g-r[1]*e.L1,x=i[1][0]+m*l-w*u,S=i[1][1]+m*u+w*l,z=o(e.L1*.55,e.L1*1.35,b);d[v]=y+(x-y)*z,d[v+1]=s+(S-s)*z}}async function Cp(e,t){if(!t.assets&&t.assetsBase===void 0)throw new Error("createMeshAvatar requires assets or assetsBase.");let a=t.rig,n=Il(a),{IMG:r,EYES:i,baseWeights:o,deformBase:p,eyePartY:h,eyePartAlpha:l,handWeights:u,handFrame:c,deformHand:d,TASSELS:v}=n,{Renderer:f,buildGrid:g}=Kl(n,a),{Physics:b}=Jl(n,a),{Cloth:y}=rp(n,a),s=a.cloth??[],{createSprites:m}=ip(n,a),w=(t.assetsBase??"").replace(/\/?$/,"/"),x=(C,P)=>{if(t.assets){if(!t.assets[C])throw new Error(`Missing project asset: ${C}`);return t.assets[C]}return`${w}${C}${P===void 0?"":`?b=${P}`}`},S=await _r(x("layers.json")),z=[s.length?"base_cloth":"base",...a.hand?["hand"]:[],...v.map(C=>C.name),...s.map(C=>`cloth_${C.name}`),...[0,1].flatMap(C=>$o.map(P=>`eye${C}_${P}`)),"hairmask"],U=Object.fromEntries(await Promise.all(z.map(async C=>[C,await Pr(x(`${C}.png`,S.build))])));s.length&&(U.base=U.base_cloth);let oe=Vo(U.hairmask,0),N=(C,P)=>oe[Math.min(r.h-1,Math.max(0,Math.round(P)))*r.w+Math.min(r.w-1,Math.max(0,Math.round(C)))]/255,Q=new f(e,{padTop:t.padTop??a.view.padTop,padSide:t.padSide??a.view.padSide,fit:t.fit}),L={base:[0,0,r.w,r.h],...S.layers},I=new y,$=C=>{let P=`cloth_${C.name}`,ee=g(L[P],a.mesh.clothCell??8,Sa(U[P]),U[P].width);I.attach(C.name,ee),Q.addLayer(P,U[P],ee)};s.filter(C=>C.behind).forEach($);let H=g(L.base,a.mesh.baseCell,Sa(U.base),U.base.width,a.mesh.fine),M=[];for(let C=0;C<H.rest.length/2;C++){let P=H.rest[C*2],ee=H.rest[C*2+1];M.push(o(P,ee,N(P,ee)))}Q.addLayer("base",U.base,H,{face:!0});let W=[];i.forEach((C,P)=>{for(let ee of $o){let ie=`eye${P}_${ee}`,pe=g(L[ie],ee==="ball"?a.mesh.eyeBallCell:a.mesh.eyeCell,Sa(U[ie]),U[ie].width),be=[];for(let xe=0;xe<pe.rest.length/2;xe++)be.push(o(pe.rest[xe*2],pe.rest[xe*2+1],0));let ye=Q.addLayer(ie,U[ie],pe,{eyeBall:ee==="ball"?P:void 0});W.push({e:C,eye:P,part:ee,mesh:pe,W:be,layer:ye})}});let X=null;try{{let C=await _r(x("sprites/sprites.json")),P=Object.fromEntries(await Promise.all(Object.keys(C.layers).map(async ee=>[ee,await Pr(x(`sprites/${ee}.png`,C.build))])));X=m(Q,C,P,g,Sa)}}catch(C){console.warn("eye / mouth sprites not loaded:",C)}s.filter(C=>!C.behind).forEach($);let O=null;try{let C=await _r(x("overlays/overlays.json")),P=Object.fromEntries(await Promise.all(C.overlays.map(async ee=>[ee.name,await Pr(x(`overlays/${ee.file}`))])));O=lp(Q,C,P,g,Sa,o,a.mesh.spriteCell,r.w,r.h,Tp)}catch(C){t.assets?.["overlays/overlays.json"]&&console.warn("overlay layers not loaded:",C)}let K=v.map(C=>{let P=g(L[C.name],a.mesh.tasselCell,Sa(U[C.name]),U[C.name].width);return Q.addLayer(C.name,U[C.name],P)}),G=a.hand?g(L.hand,a.mesh.handCell,Sa(U.hand),U.hand.width):{rest:[],pos:[]},E=[];for(let C=0;C<G.rest.length/2;C++)E.push(u(G.rest[C*2],G.rest[C*2+1]));a.hand&&Q.addLayer("hand",U.hand,G);let Z=new b,J=new Nr(a.view.gazeCenter??[a.head.cx,a.head.cy],!!a.legs,a.arms?a:null);t.lipSync!==void 0&&J.setLipSync(t.lipSync);let V=new Set;J.onMotion=C=>{for(let P of V)P(C)};let ae={},se=1,ce={},j={},T=new Dr(t.expressions===void 0?void 0:Gr(t.expressions)),_=!0,B=[0,0];function R(C){let P={...J.update(C)};for(let[pe,be]of Object.entries(ae)){let ye=se*(ce[pe]??1);P[pe]=ye===1?be:(P[pe]??0)+(be-(P[pe]??0))*ye}J.lipOpen!==null&&(P.mouthOpen=J.P.mouthOpen,(!t.preserveMouthForm||ae.mouthForm===void 0)&&(P.mouthForm=J.P.mouthForm));let ee=T.apply(P,C),ie=_?ee:P;return j=ie,ie}function q(C){let P=R(C),ee=Z.step(P,C),ie=H.pos,pe=H.rest;for(let re=0;re<M.length;re++)p(pe[re*2],pe[re*2+1],M[re],P,ee,B),ie[re*2]=B[0],ie[re*2+1]=B[1];let be=(re,ue)=>X?.eyesDrawn[ue]?1:re;for(let re of W){let ue=be(re.eye===0?P.eyeROpen:P.eyeLOpen,re.eye),Te=re.eye===0?P.eyeSmile:P.eyeSmileL??P.eyeSmile;re.layer.alpha=l(re.part,ue,Te);let ke=re.mesh.rest,je=re.mesh.pos;for(let He=0;He<re.W.length;He++){let Be=ke[He*2],tt=ke[He*2+1];p(Be,h(re.e,re.part,Be,tt,ue,Te),re.W[He],P,ee,B),je[He*2]=B[0],je[He*2+1]=B[1]}}let ye=X?.update(P,ee,C,op(T.name,J.mode==="manual"?null:J.expr));if(ye)for(let re of W)ye.eyes[re.eye]&&(re.layer.alpha=0);O?.update(P,ee,p,B);let xe=G.pos,ve=G.rest,We=c(P);for(let re=0;re<E.length;re++)d(ve[re*2],ve[re*2+1],E[re],P,We,B),xe[re*2]=B[0],xe[re*2+1]=B[1];Z.chains.forEach((re,ue)=>Lp(re,K[ue].mesh)),s.length&&(I.step(P,C,ee),I.deform());let Ee=a.view.irisTravel??7;Q.draw({angleX:P.angleX,angleY:P.angleY,angleZ:P.angleZ,eyes:[be(P.eyeROpen,0),P.eyeSmile,P.gazeX*Ee,-P.gazeY*Ee*.6,be(P.eyeLOpen,1),P.eyeSmileL??P.eyeSmile,P.gazeX*Ee*.85,-P.gazeY*Ee*.6],mouthOpen:ye?.mouthDrawn?0:P.mouthOpen,mouthForm:P.mouthForm,cheek:P.blush,showMesh:!1,originalAlpha:0,joints:[]})}let A=0,k=performance.now(),Y=!1,te=C=>{let P=Math.min(.05,(C-k)/1e3);k=C,q(P),A=requestAnimationFrame(te)};return t.manual||(A=requestAnimationFrame(te)),{motions:[...Object.entries(Ur).map(([C,P])=>({id:C,label:P.label,idle:!1})),...Object.entries(Xr).map(([C,P])=>({id:C,label:P.label,idle:!0}))],setParameters(C,P=1,ee={}){ae={...C},se=Math.min(1,Math.max(0,Number(P)||0)),ce=Object.fromEntries(Object.entries(ee??{}).map(([ie,pe])=>[ie,Math.min(1,Math.max(0,Number(pe)||0))]))},getParameters(){return{...j}},setVoiceLevel(C){J.setVoiceLevel(C)},setLipSync(C){J.setLipSync(C)},setSpeaking(C){J.setSpeaking(C)},setEmotion(C,P){J.setEmotion(C,P)},setExpression(C,{parameters:P=!0}={}){T.set(C),_=P},setOverlays(C){O?.set(C)},getExpression(){return{name:T.name,active:T.active}},setTalkGain(C){J.talkGain=Math.max(0,Number(C)||0)},play(C){J.hasMotion(C)&&J.playMotion(C)},speakKana(C,P){J.speakKana(String(C??""),P)},holdMouth(C){J.holdMouth(C)},stopLipSync(){J.stopLipSync()},getLipSyncState(){return J.getLipSyncState()},setAutoIdle(C){J.autoIdle=!!C},setLighting(C){Q.setLighting(C)},getLightingStats(){return{...Q.lightingStats}},setAutoMotion(C){J.autoMotion=!!C},setSwayGain(C){Z.gain=C,I.gain=C},setClothTuning(C,P){I.setTuning(C,P)},onMotion(C){return V.add(C),()=>V.delete(C)},advance(C,P=60){if(!Y)if(C===0)q(0);else for(let ee=0;ee<Math.round(C*P);ee++)q(1/P)},advanceParameters(C){Y||R(C)},destroy(){Y||(Y=!0,cancelAnimationFrame(A),V.clear(),Q.destroy())}}}var Yc=Object.keys(Yn);async function _p(e,t){return Cp(e,{...t,rig:Hr(t.rig)})}function Un(e){if(!e||typeof e!="object"||Array.isArray(e))throw new Error("avatar.json: expected an object");let t=e,a=[];t.format!=="mesh-avatar"&&a.push('avatar.json.format: expected "mesh-avatar"'),t.version!==1&&a.push(`avatar.json.version: unsupported version ${JSON.stringify(t.version)??"missing"} (expected 1)`),(typeof t.name!="string"||!t.name.trim())&&a.push("avatar.json.name: expected a non-empty string");let n={format:"mesh-avatar",version:1,name:t.name};for(let r of["author","license","thumbnail","source"])t[r]!==void 0&&(typeof t[r]!="string"?a.push(`avatar.json.${r}: expected a string`):n[r]=t[r]);if(t.studio!==void 0){let r=t.studio;!r||typeof r!="object"||Array.isArray(r)||!("version"in r)||typeof r.version!="string"||!r.version.trim()?a.push("avatar.json.studio.version: expected a non-empty string"):n.studio={version:r.version}}if(t.lipSync!==void 0)try{n.lipSync=Yr(t.lipSync)}catch(r){a.push(`avatar.json.lipSync: ${r instanceof Error?r.message:String(r)}`)}if(t.expressions!==void 0)try{n.expressions=Gr(t.expressions)}catch(r){a.push(`avatar.json.expressions: ${r instanceof Error?r.message:String(r)}`)}if(a.length)throw new Error(a.join(`
`));return n}function Pp(e){return Un({format:"mesh-avatar",version:1,name:e})}var qn=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Aa=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(a=>typeof a=="number"&&Number.isFinite(a)),Fr=(e,t)=>Object.hasOwn(e,t);function Fp(e){let t=[];function a(v,f=!0){if(!Fr(e,v)){f&&t.push(`${v}: missing file`);return}let g=e[v];if(!(g instanceof Uint8Array)){t.push(`${v}: JSON bytes are required`);return}let b;try{b=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(g))}catch{t.push(`${v}: invalid UTF-8 JSON`);return}if(!qn(b)){t.push(`${v}: expected an object`);return}return b}function n(v,f,g=!0){return v.version===1||g&&v.version===void 0?!0:(t.push(`${f}.version: unsupported version ${JSON.stringify(v.version)??"missing"} (expected 1)`),!1)}function r(v){if(!Fr(e,v)){t.push(`${v}: missing file`);return}let f=e[v],g=f instanceof Uint8Array?f.byteLength:f?.size;(!Number.isSafeInteger(g)||g<=0)&&t.push(`${v}: expected a non-empty file`)}function i(v,f,g,b){if(!qn(v)){t.push(`${f}.layers: expected a layer rectangle map`);return}for(let[y,s]of Object.entries(v)){let m=`${f}.layers.${y}`;if(!/^[A-Za-z0-9_-]+$/.test(y)){t.push(`${m}: expected a safe layer name (letters, digits, hyphens or underscores)`);continue}!Aa(s,4)||!s.every(Number.isInteger)||s[0]<0||s[1]<0||s[2]<=0||s[3]<=0?t.push(`${m}: expected [x, y, width, height] with non-negative integer origins and positive integer dimensions`):b&&(s[0]+s[2]>b[0]||s[1]+s[3]>b[1])&&t.push(`${m}: rectangle must stay inside the image`),r(`${g}/${y}.png`)}return v}function o(v,f){(typeof v.build!="string"||!v.build.trim())&&t.push(`${f}.build: expected a non-empty string`)}let p=a("avatar.json",!1);if(p)try{Un(p)}catch(v){t.push(v.message)}let h=a("rig.json"),l;if(h&&n(h,"rig.json",!1)){let v=jo(h);t.push(...v.map(f=>`rig.json: ${f}`)),v.length||(l=h)}r("built/base.png"),r("built/hairmask.png"),l?.cloth?.length&&r("built/base_cloth.png");let u=a("built/layers.json");if(u&&n(u,"built/layers.json")){o(u,"built/layers.json");let v;!Aa(u.size,2)||!u.size.every(g=>Number.isInteger(g)&&g>0)?t.push("built/layers.json.size: expected [width, height] with positive integer dimensions"):(v=u.size,l&&(v[0]!==l.image.width||v[1]!==l.image.height)&&t.push("built/layers.json.size: must match rig.json.image"));let f=i(u.layers,"built/layers.json","built",v);if(l&&f){let g=[...l.eyes.flatMap((b,y)=>["ball","low","crease","lash"].map(s=>`eye${y}_${s}`)),...l.hand?["hand"]:[],...(l.accessories??[]).map(b=>b.name),...(l.cloth??[]).map(b=>`cloth_${b.name}`)];for(let b of g)Fr(f,b)||t.push(`built/layers.json.layers.${b}: missing required layer`)}!Array.isArray(u.eyes)||u.eyes.length!==2?t.push("built/layers.json.eyes: expected two eye curves"):u.eyes.forEach((g,b)=>{let y=`built/layers.json.eyes[${b}]`;if(!qn(g)){t.push(`${y}: expected an object`);return}Aa([g.x0,g.x1],2)&&g.x0<g.x1||t.push(`${y}: expected finite x0 < x1`);for(let s of["top","bot"])Aa(g[s],24)||t.push(`${y}.${s}: expected 24 finite numbers`);if(Aa(g.top,24)&&Aa(g.bot,24)&&g.top.some((s,m)=>s>g.bot[m])&&t.push(`${y}.top: must not exceed bottom curve`),l)for(let s of["x0","x1","top","bot"]){let m=g[s],w=l.eyes[b][s];(Array.isArray(w)?Aa(m,w.length)&&m.every((x,S)=>x===w[S]):m===w)||t.push(`${y}.${s}: must match rig.json.eyes[${b}].${s}`)}})}let c=a("built/sprites/sprites.json",!1);c&&n(c,"built/sprites/sprites.json")&&(o(c,"built/sprites/sprites.json"),i(c.layers,"built/sprites/sprites.json","built/sprites",l?[l.image.width,l.image.height]:void 0));let d=a("built/overlays/overlays.json",!1);if(d&&n(d,"built/overlays/overlays.json"))if(!Array.isArray(d.overlays))t.push("built/overlays/overlays.json.overlays: expected an array");else{let v=new Set;for(let[f,g]of d.overlays.entries()){let b=`built/overlays/overlays.json.overlays[${f}]`;if(!qn(g)||typeof g.name!="string"||!/^[A-Za-z0-9_-]+$/.test(g.name)||typeof g.file!="string"||!/^[A-Za-z0-9_-]+\.png$/.test(g.file)){t.push(`${b}: expected { name, file } with safe names`);continue}v.has(g.name)&&t.push(`${b}.name: duplicate overlay name`),v.add(g.name),r(`built/overlays/${g.file}`)}}return t}var Rt=Uint8Array,Ua=Uint16Array,Op=Int32Array,Zo=new Rt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ko=new Rt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Rp=new Rt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Jo=function(e,t){for(var a=new Ua(31),n=0;n<31;++n)a[n]=t+=1<<e[n-1];for(var r=new Op(a[30]),n=1;n<30;++n)for(var i=a[n];i<a[n+1];++i)r[i]=i-a[n]<<5|n;return{b:a,r}},Qo=Jo(Zo,2),es=Qo.b,Bp=Qo.r;es[28]=258,Bp[258]=28;var ts=Jo(Ko,0),zp=ts.b,Uc=ts.r,qr=new Ua(32768);for(Re=0;Re<32768;++Re)la=(Re&43690)>>1|(Re&21845)<<1,la=(la&52428)>>2|(la&13107)<<2,la=(la&61680)>>4|(la&3855)<<4,qr[Re]=((la&65280)>>8|(la&255)<<8)>>1;var la,Re,gn=(function(e,t,a){for(var n=e.length,r=0,i=new Ua(t);r<n;++r)e[r]&&++i[e[r]-1];var o=new Ua(t);for(r=1;r<t;++r)o[r]=o[r-1]+i[r-1]<<1;var p;if(a){p=new Ua(1<<t);var h=15-t;for(r=0;r<n;++r)if(e[r])for(var l=r<<4|e[r],u=t-e[r],c=o[e[r]-1]++<<u,d=c|(1<<u)-1;c<=d;++c)p[qr[c]>>h]=l}else for(p=new Ua(n),r=0;r<n;++r)e[r]&&(p[r]=qr[o[e[r]-1]++]>>15-e[r]);return p}),un=new Rt(288);for(Re=0;Re<144;++Re)un[Re]=8;var Re;for(Re=144;Re<256;++Re)un[Re]=9;var Re;for(Re=256;Re<280;++Re)un[Re]=7;var Re;for(Re=280;Re<288;++Re)un[Re]=8;var Re,as=new Rt(32);for(Re=0;Re<32;++Re)as[Re]=5;var Re;var $p=gn(un,9,1);var Ip=gn(as,5,1),Or=function(e){for(var t=e[0],a=1;a<e.length;++a)e[a]>t&&(t=e[a]);return t},Ut=function(e,t,a){var n=t/8|0;return(e[n]|e[n+1]<<8)>>(t&7)&a},Rr=function(e,t){var a=t/8|0;return(e[a]|e[a+1]<<8|e[a+2]<<16)>>(t&7)},Np=function(e){return(e+7)/8|0},Wr=function(e,t,a){return(t==null||t<0)&&(t=0),(a==null||a>e.length)&&(a=e.length),new Rt(e.subarray(t,a))},Dp=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Ot=function(e,t,a){var n=new Error(t||Dp[e]);if(n.code=e,Error.captureStackTrace&&Error.captureStackTrace(n,Ot),!a)throw n;return n},qp=function(e,t,a,n){var r=e.length,i=n?n.length:0;if(!r||t.f&&!t.l)return a||new Rt(0);var o=!a,p=o||t.i!=2,h=t.i;o&&(a=new Rt(r*3));var l=function(_){var B=a.length;if(_>B){var R=new Rt(Math.max(B*2,_));R.set(a),a=R}},u=t.f||0,c=t.p||0,d=t.b||0,v=t.l,f=t.d,g=t.m,b=t.n,y=r*8;do{if(!v){u=Ut(e,c,1);var s=Ut(e,c+1,3);if(c+=3,s)if(s==1)v=$p,f=Ip,g=9,b=5;else if(s==2){var m=Ut(e,c,31)+257,w=Ut(e,c+10,15)+4,x=m+Ut(e,c+5,31)+1;c+=14;for(var S=new Rt(x),z=new Rt(19),U=0;U<w;++U)z[Rp[U]]=Ut(e,c+U*3,7);c+=w*3;for(var oe=Or(z),N=(1<<oe)-1,Q=gn(z,oe,1),U=0;U<x;){var L=Q[Ut(e,c,N)];c+=L&15;var I=L>>4;if(I<16)S[U++]=I;else{var $=0,H=0;for(I==16?(H=3+Ut(e,c,3),c+=2,$=S[U-1]):I==17?(H=3+Ut(e,c,7),c+=3):I==18&&(H=11+Ut(e,c,127),c+=7);H--;)S[U++]=$}}var M=S.subarray(0,m),W=S.subarray(m);g=Or(M),b=Or(W),v=gn(M,g,1),f=gn(W,b,1)}else Ot(1);else{var I=Np(c)+4,X=e[I-4]|e[I-3]<<8,O=I+X;if(O>r){h&&Ot(0);break}p&&l(d+X),a.set(e.subarray(I,O),d),t.b=d+=X,t.p=c=O*8,t.f=u;continue}if(c>y){h&&Ot(0);break}}p&&l(d+131072);for(var K=(1<<g)-1,G=(1<<b)-1,E=c;;E=c){var $=v[Rr(e,c)&K],Z=$>>4;if(c+=$&15,c>y){h&&Ot(0);break}if($||Ot(2),Z<256)a[d++]=Z;else if(Z==256){E=c,v=null;break}else{var J=Z-254;if(Z>264){var U=Z-257,V=Zo[U];J=Ut(e,c,(1<<V)-1)+es[U],c+=V}var ae=f[Rr(e,c)&G],se=ae>>4;ae||Ot(3),c+=ae&15;var W=zp[se];if(se>3){var V=Ko[se];W+=Rr(e,c)&(1<<V)-1,c+=V}if(c>y){h&&Ot(0);break}p&&l(d+131072);var ce=d+J;if(d<W){var j=i-W,T=Math.min(W,ce);for(j+d<0&&Ot(3);d<T;++d)a[d]=n[j+d]}for(;d<ce;++d)a[d]=a[d-W]}}t.l=v,t.p=E,t.b=d,t.f=u,v&&(u=1,t.m=g,t.d=f,t.n=b)}while(!u);return d!=a.length&&o?Wr(a,0,d):a.subarray(0,d)};var jp=new Rt(0);var ea=function(e,t){return e[t]|e[t+1]<<8},It=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},Br=function(e,t){return It(e,t)+It(e,t+4)*4294967296};function Hp(e,t){return qp(e,{i:2},t&&t.out,t&&t.dictionary)}var jr=typeof TextDecoder<"u"&&new TextDecoder,Yp=0;try{jr.decode(jp,{stream:!0}),Yp=1}catch{}var Up=function(e){for(var t="",a=0;;){var n=e[a++],r=(n>127)+(n>223)+(n>239);if(a+r>e.length)return{s:t,r:Wr(e,a-1)};r?r==3?(n=((n&15)<<18|(e[a++]&63)<<12|(e[a++]&63)<<6|e[a++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):r&1?t+=String.fromCharCode((n&31)<<6|e[a++]&63):t+=String.fromCharCode((n&15)<<12|(e[a++]&63)<<6|e[a++]&63):t+=String.fromCharCode(n)}};function Xp(e,t){if(t){for(var a="",n=0;n<e.length;n+=16384)a+=String.fromCharCode.apply(null,e.subarray(n,n+16384));return a}else{if(jr)return jr.decode(e);var r=Up(e),i=r.s,a=r.r;return a.length&&Ot(8),i}}var Gp=function(e,t){return t+30+ea(e,t+26)+ea(e,t+28)},Wp=function(e,t,a){var n=ea(e,t+28),r=ea(e,t+30),i=Xp(e.subarray(t+46,t+46+n),!(ea(e,t+8)&2048)),o=t+46+n,p=Vp(e,o,r,a,It(e,t+20),It(e,t+24),It(e,t+42)),h=p[0],l=p[1],u=p[2];return[ea(e,t+10),h,l,i,o+r+ea(e,t+32),u]},Vp=function(e,t,a,n,r,i,o){var p=r==4294967295,h=i==4294967295,l=o==4294967295,u=t+a,c=p+h+l;if(n&&c){for(;t+4<u;t+=4+ea(e,t+2))if(ea(e,t)==1)return[p?Br(e,t+4+8*h):r,h?Br(e,t+4):i,l?Br(e,t+4+8*(h+p)):o,1];n<2&&Ot(13)}return[r,i,o,0]};function Zp(e,t){for(var a={},n=e.length-22;It(e,n)!=101010256;--n)(!n||e.length-n>65558)&&Ot(13);var r=ea(e,n+8);if(!r)return{};var i=It(e,n+16),o=It(e,n-20)==117853008;if(o){var p=It(e,n-12);o=It(e,p)==101075792,o&&(r=It(e,p+32),i=It(e,p+48))}for(var h=t&&t.filter,l=0;l<r;++l){var u=Wp(e,i,o),c=u[0],d=u[1],v=u[2],f=u[3],g=u[4],b=u[5],y=Gp(e,b);i=g,(!h||h({name:f,size:d,originalSize:v,compression:c}))&&(c?c==8?a[f]=Hp(e.subarray(y,y+d),{out:new Rt(v)}):Ot(14,"unknown compression type "+c):a[f]=Wr(e,y,y+d))}return a}var Io=200,No=64*1024*1024,Do=new TextDecoder("utf-8",{fatal:!0});function ns(e){if(!e||e.startsWith("/")||/^[A-Za-z]:/.test(e)||e.includes("\\")||e.includes("\0")||e.split("/").includes(".."))throw new Error(`ZIP entry ${JSON.stringify(e)}: path must be relative, without .. or backslashes`)}function Kp(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),a=(d="(archive)")=>{throw new Error(`ZIP entry ${JSON.stringify(d)}: invalid or truncated ZIP`)},n=d=>d>=0&&d+2<=e.length?t.getUint16(d,!0):a(),r=d=>d>=0&&d+4<=e.length?t.getUint32(d,!0):a(),i=e.length-22;for(;i>=Math.max(0,e.length-65557)&&!(r(i)===101010256&&i+22+n(i+20)===e.length);i--);(i<0||i<e.length-65557)&&a(),(n(i+4)||n(i+6)||n(i+8)!==n(i+10))&&a();let o=n(i+10),p=r(i+16),h=p+r(i+12);h!==i&&a();let l=[],u=new Set,c=p;for(let d=0;d<o;d++){(c+46>h||r(c)!==33639248)&&a();let v=n(c+28),f=c+46+v+n(c+30)+n(c+32);f>h&&a();let g;try{g=Do.decode(e.subarray(c+46,c+46+v))}catch{throw new Error("ZIP entry (invalid UTF-8 name): invalid filename")}if(ns(g),d>=Io)throw new Error(`ZIP entry ${JSON.stringify(g)}: more than ${Io} entries`);if(u.has(g))throw new Error(`ZIP entry ${JSON.stringify(g)}: duplicate entry`);u.add(g);let b=r(c+24),y=r(c+20),s=r(c+42);if(b>No||y>No)throw new Error(`ZIP entry ${JSON.stringify(g)}: exceeds 64 MB`);if(n(c+10)!==0)throw new Error(`ZIP entry ${JSON.stringify(g)}: expected stored compression (method 0)`);if(n(c+8)&1)throw new Error(`ZIP entry ${JSON.stringify(g)}: encrypted entries are not supported`);(y!==b||s+30>p||r(s)!==67324752)&&a(g);let m=s+30+n(s+26)+n(s+28);(m+b>p||n(s+8)!==0||n(s+6)!==n(c+8))&&a(g);let w;try{w=Do.decode(e.subarray(s+30,s+30+n(s+26)))}catch{a(g)}w!==g&&a(g),l.push({name:g,offset:s,start:m,size:b,central:c}),c=f}return c!==h&&a(),{files:l}}function Jp(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),a=Kp(t),n=Zp(t,{filter:i=>i.name!=="__proto__"}),r=Object.create(null);for(let i of a.files){let o=i.name==="__proto__"?t.slice(i.start,i.start+i.size):n[i.name];if(!(o instanceof Uint8Array)||o.length!==i.size)throw new Error(`ZIP entry ${JSON.stringify(i.name)}: invalid size`);r[i.name]=o}return r}var Qp=e=>JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(e));function Ya(e,t){try{return Qp(e)}catch{throw new Error(`${t}: invalid UTF-8 JSON`)}}function rs(e,t,a,n){return["layers.json","base.png","hairmask.png",...n?.cloth?.length?["base_cloth.png"]:[],...Object.keys(e?.layers??{}).map(r=>`${r}.png`),...t?["sprites/sprites.json",...Object.keys(t.layers??{}).map(r=>`sprites/${r}.png`)]:[],...a?["overlays/overlays.json",...(Array.isArray(a.overlays)?a.overlays:[]).flatMap(r=>typeof r?.file=="string"?[`overlays/${r.file}`]:[])]:[]]}function is(e){let t=Fp(e);if(t.length)throw new Error(t.join(`
`))}function os(e){return!!e&&typeof e=="object"&&"manifest"in e&&"rig"in e&&"assets"in e&&"release"in e}function zr(e){let t=Jp(e);if(!Object.hasOwn(t,"avatar.json"))throw new Error("avatar.json: missing file in .mavatar archive");is(t);let a=Un(Ya(t["avatar.json"],"avatar.json")),n=Hr(Ya(t["rig.json"],"rig.json")),r=t["built/overlays/overlays.json"]?Ya(t["built/overlays/overlays.json"],"built/overlays/overlays.json"):void 0,i=rs(Ya(t["built/layers.json"],"built/layers.json"),t["built/sprites/sprites.json"]?Ya(t["built/sprites/sprites.json"],"built/sprites/sprites.json"):void 0,r,n),o={},p=[],h=()=>{p.splice(0).forEach(l=>URL.revokeObjectURL(l))};try{for(let l of new Set(i)){let u=URL.createObjectURL(new Blob([new Uint8Array(t[`built/${l}`])],{type:l.endsWith(".json")?"application/json":"image/png"}));p.push(u),o[l]=u}}catch(l){throw h(),l}return{manifest:a,rig:n,assets:o,release:h}}async function ec(e,t={}){if(os(e))return e;if(e instanceof Blob)return zr(await e.arrayBuffer());if(e instanceof ArrayBuffer||e instanceof Uint8Array)return zr(e);let a=new URL(e,typeof location>"u"?void 0:location.href);if(/\.mavatar$/i.test(a.pathname)){let b=await fetch(a);if(!b.ok)throw new Error(`.mavatar: could not load (${b.status})`);return zr(await b.arrayBuffer())}a.pathname.endsWith("/")||(a.pathname+="/");let n=b=>{let y=new URL(a);return y.pathname+=b.split("/").map(encodeURIComponent).join("/"),t.version!==void 0&&y.searchParams.set("v",String(t.version)),y.href},r={};async function i(b,y=!1){let s=await fetch(n(b));if(y&&(s.status===404||s.ok&&s.headers.get("content-type")?.includes("text/html")))return;if(!s.ok)throw new Error(`${b}: could not load (${s.status})`);let m=new Uint8Array(await s.arrayBuffer());return r[b]=m,Ya(m,b)}let o=t.rigFile??"rig.json";ns(o);let[p,h,l,u,c]=await Promise.all([i(o),i("built/layers.json"),i("avatar.json",!0),i("built/sprites/sprites.json",!0),i("built/overlays/overlays.json",!0)]);Array.isArray(p?.eyes)&&Array.isArray(h?.eyes)&&(p.eyes=p.eyes.map((b,y)=>{if(!b||typeof b!="object")return b;let s={...b};for(let m of["x0","x1","top","bot"])s[m]===void 0&&(s[m]=h.eyes[y]?.[m]);return s})),r["rig.json"]=new TextEncoder().encode(JSON.stringify(p));let d=rs(h,u,c,p);for(let b of d)b.endsWith(".png")&&(r[`built/${b}`]={size:1});is(r);let v=Hr(p),f=Object.fromEntries(d.map(b=>[b,n(`built/${b}`)])),g=decodeURIComponent(a.pathname.split("/").filter(Boolean).at(-1)??"Avatar");return{manifest:l===void 0?Pp(g):Un(l),rig:v,assets:f,release(){}}}async function ss(e,t,a={}){let n=!os(t),r=await ec(t);try{let i=a.lipSync===void 0?r.manifest.lipSync:{...r.manifest.lipSync,...Yr(a.lipSync)},o=a.expressions===void 0?r.manifest.expressions:Ep(r.manifest.expressions,Gr(a.expressions)),p=await _p(e,{...a,...i===void 0?{}:{lipSync:i},...o===void 0?{}:{expressions:o},rig:r.rig,assets:r.assets}),h=p.destroy.bind(p),l=!1;return Object.assign(p,{package:r,destroy(){if(!l){l=!0;try{h()}finally{n&&r.release()}}}})}catch(i){throw n&&r.release(),i}}var Vr=Object.freeze(["default","sakura","cyber","moonlight"]),ls=Object.freeze({"grab-nape-squint.webp":"grab_nape","grab-nape.webp":"grab_nape","idle.webp":"idle","idle-2.webp":"idle","idle-3.webp":"idle","hum.webp":"idle","thinking.webp":"thinking","asking.webp":"thinking","writing.webp":"working","typing-bongo.webp":"working","reading.webp":"working","running.webp":"working","searching.webp":"working","delegating.webp":"working","listening.webp":"working","compact.webp":"working","happy.webp":"happy","pat.webp":"happy","puffed.webp":"happy","coaxed.webp":"happy","forgiven.webp":"happy","proud.webp":"happy","surprised.webp":"happy","stretch.webp":"stretch","sulk.webp":"sulk","tired.webp":"sulk","sleeping.webp":"sleeping"}),ps=Object.freeze({idle:"idle",bored:"idle",thinking:"thinking",planning:"thinking",writing:"working",coding:"working",working:"working",reading:"working",terminal:"working",searching:"working",browser:"working",delegating:"working",listening:"working",happy:"happy",pat:"happy",puffed:"happy",coaxed:"happy",forgiven:"happy",proud:"happy",praising:"happy",surprised:"happy",stretch:"stretch",sulk:"sulk",tired:"sulk",sleeping:"sleeping",grab_nape:"grab_nape"}),Wc=Object.freeze({idle:"open",working:"open",thinking:"open",happy:"smile",stretch:"closed_then_open",sulk:"open",sleeping:"closed",grab_nape:"squint_baked"});function cs(e,{isDragging:t=!1,headpat:a=!1,isPeeking:n=!1,isTyping:r=!1,isWalking:i=!1,hasOverrideSprite:o=!1,overrideSprite:p=""}={}){if(n||i)return null;if(t)return"grab_nape";if(a)return"happy";if(r)return"working";if(o&&p){let l=String(p).toLowerCase();return Object.prototype.hasOwnProperty.call(ls,l)?ls[l]:null}let h=String(e||"idle").toLowerCase();return Object.prototype.hasOwnProperty.call(ps,h)?ps[h]:null}function tc(e){return!Number.isFinite(e)||e<0||e>=.16?1:e<.02?1-e/.02*.85:e<.12?0:.35+(e-.12)/.04*.65}var Xn=new Map;async function ac(e){if(Xn.has(e))return Xn.get(e);let t=fetch(e).then(a=>{if(!a.ok)throw new Error(`Failed to fetch ${e} (${a.status})`);return a.arrayBuffer()}).catch(a=>{throw Xn.delete(e),a});return Xn.set(e,t),t}function me(e,t,a){return Math.max(t,Math.min(a,e))}var Xt=Object.freeze({codingBreathPeriodSec:3.8,workingBreathPeriodSec:3.9,thinkingBreathPeriodSec:4.2,eyeScanLinePeriodSec:3.4,nodPeriodSec:5,nodDurationSec:1.1,nodPitchDeg:1.5,nodTiltDeg:1.25});function Zr(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function nc(e,{activity:t="reading",smoothX:a=0,smoothY:n=0,blinkVal:r=1}={}){let i=String(t||"reading").toLowerCase(),o=i==="thinking"||i==="planning",p=i==="writing"||i==="coding"||i==="working",h=i==="reading"||i==="searching"||i==="browser",l=o?Xt.thinkingBreathPeriodSec:p?Xt.codingBreathPeriodSec:Xt.workingBreathPeriodSec,u=.5+.5*Math.sin(e*Math.PI*2/l),c=Xt.nodPeriodSec,d=Math.floor(e/c),v=e-d*c,f=0;if(v>=.4&&v<=.4+Xt.nodDurationSec){let s=Math.sin((v-.4)/Xt.nodDurationSec*Math.PI);f=s*s}let g=d%2===0?1:-1,b=-Xt.nodPitchDeg*f,y=Xt.nodTiltDeg*f*g;if(p)return{eyeOpen:r,breathPeriodSec:l,breath:u,angleX:me(a*2.2+Math.sin(e*.42)*.75,-7,7),angleY:me(-2.4-n*1.1+u*.45+b,-8,4),angleZ:me(Math.sin(e*.3)*.35+y*.75,-5,5),bodyAngleX:me(a*.45,-1.5,1.5),bodyAngleZ:me(Math.sin(e*.25)*.22+y*.12,-1.5,1.5),gazeX:me(Math.sin(e*.55)*.14+a*.18,-.55,.55),gazeY:me(-.24-n*.1+Math.cos(e*.45)*.025,-.5,.2),armSwingL:.015*u,armSwingR:.015*u,elbowBendL:.14,elbowBendR:.14};if(o)return{eyeOpen:r,breathPeriodSec:l,breath:u,angleX:me(-3.8+a*4.2+Math.sin(e*.45)*.8,-10,10),angleY:me(2.6-n*2.2+u*.7+b*.65,-8,10),angleZ:me(-4.2+Math.sin(e*.38)*.7+y*.85,-9,9),bodyAngleX:me(a*1.1+Math.sin(e*.35)*.4,-3,3),bodyAngleZ:me(Math.sin(e*.35)*.55+y*.25,-3,3),gazeX:me(-.34+a*.22+Math.sin(e*.45)*.09,-.75,.75),gazeY:me(.26-n*.16+Math.cos(e*.35)*.05,-.4,.75),armSwingL:.02*u,armSwingR:.02*u,elbowBendL:.08,elbowBendR:.08};if(h){let s=Xt.eyeScanLinePeriodSec,m=Math.floor(e/s),w=(e-m*s)/s,x=w<.8?-.44+Zr(w/.8)*.88:.44-Zr((w-.8)/.2)*.88,S=m%3*.06,z=(m+1)%3*.06,U=w>=.8?Zr((w-.8)/.2):0,oe=-.16-(S+(z-S)*U);return{eyeOpen:r,breathPeriodSec:l,breath:u,angleX:me(a*2.6+x*1.6,-8,8),angleY:me(-1.8-n*1.4+u*.55+b,-8,6),angleZ:me(Math.sin(e*.32)*.5+y,-6,6),bodyAngleX:me(a*.8+Math.sin(e*.28)*.35,-2.5,2.5),bodyAngleZ:me(Math.sin(e*.28)*.4+y*.2,-2.5,2.5),gazeX:me(x+a*.16,-.75,.75),gazeY:me(oe-n*.1,-.55,.35),armSwingL:.03*u,armSwingR:.03*u,elbowBendL:.12,elbowBendR:.12}}return{eyeOpen:r,breathPeriodSec:l,breath:u,angleX:me(a*3+Math.sin(e*.42)*1.1,-9,9),angleY:me(-1.5-n*1.6+u*.6+b,-8,6),angleZ:me(Math.sin(e*.36)*.55+y,-6,6),bodyAngleX:me(a*.9+Math.sin(e*.3)*.4,-2.5,2.5),bodyAngleZ:me(Math.sin(e*.3)*.45+y*.2,-2.5,2.5),gazeX:me(Math.sin(e*.48)*.16+a*.22,-.65,.65),gazeY:me(-.14-n*.14,-.5,.35),armSwingL:.03*u,armSwingR:.03*u,elbowBendL:.1,elbowBendR:.1}}function Gn(e){if(!e)return;let t=Math.min(2,window.devicePixelRatio||1),a=e.parentElement,n=e.clientWidth||a?.clientWidth||175,r=e.clientHeight||a?.clientHeight||202,i=Math.max(1,Math.round(n*t)),o=Math.max(1,Math.round(r*t));(e.width!==i||e.height!==o)&&(e.width=i,e.height=o)}function ds({canvas:e,grabCanvas:t=null,mavatarBaseUrl:a="/mavatar",resolveMavatarBytes:n=null,initialSkin:r="default",onReady:i=null,onFallback:o=null}={}){let p=e,h=t||(()=>{let V=document.createElement("canvas");return V.className="gp-mavatar-canvas gp-mavatar-grab",V.setAttribute("data-variant","grab_nape"),V.setAttribute("aria-hidden","true"),p&&p.parentElement&&p.parentElement.appendChild(V),V})();h.setAttribute("data-variant","grab_nape");let l=null,u=null,c=Vr.includes(r)?r:"default",d="idle",v="reading",f=0,g=!1,b=!1,y=!1,s=null,m=0,w=0,x=0,S=0,z=0,U=0,oe=0,N=0,Q=0,L=0,I=2.6,$=-10,H=0;function M(V=performance.now()){return H>V&&d!=="grab_nape"&&d!=="sleeping"&&d!=="stretch"}function W(V){l&&(V==="happy"||M()?l.setExpression("smile"):l.setExpression("neutral"))}function X(){let V=g&&d!=="grab_nape"&&!!l,ae=g&&d==="grab_nape"&&!!u;p&&p.classList.toggle("is-active",V),h&&(p&&p.parentElement&&h.parentElement!==p.parentElement&&p.parentElement.appendChild(h),h.classList.toggle("is-active",ae))}function O(V){if(N=0,b||!g||document.hidden)return;let ae=Q?me((V-Q)/1e3,.004,.05):1/60;Q=V,L+=ae;let se=1-Math.exp(-ae*8.5);if(S+=(w-S)*se,z+=(x-z)*se,d==="grab_nape"&&u){Gn(h);let re=L,ue=Math.sin(re*4.4),Te=Math.sin(re*5.8),ke=me(U/520,-1.25,1.25),je=.5+.5*Math.sin(re*Math.PI*2*.45);u.setExpression("neutral"),u.setParameters({angleX:me(-ke*14+ue*5.5,-24,24),angleY:me(-5+Math.sin(re*3.6)*3.2,-12,8),angleZ:me(-oe*.65+ue*7.5,-24,24),bodyAngleX:me(-ke*8.2+ue*2.2,-10,10),bodyAngleZ:me(-oe*.58-ke*3+ue*5.5,-10,10),gazeX:0,gazeY:0,eyeLOpen:1,eyeROpen:1,eyeSmile:0,eyeSmileL:0,armSwingL:me(.42+Te*.55-ke*.45,-1,1),armSwingR:me(.42-Te*.55+ke*.45,-1,1),elbowBendL:me(.32+.24*Math.sin(re*5.8),0,1),elbowBendR:me(.32+.24*Math.cos(re*5.8),0,1),breath:je},1),u.advance(ae,1/ae),N=requestAnimationFrame(O);return}if(!l)return;Gn(p);let ce=M(),j=ce?"happy":d;W(j),(j==="idle"||j==="working"||j==="thinking"||j==="sulk"||j==="stretch"&&L-f>=2.05)&&L>=I&&($=L,I=L+3.2+(Math.sin(L*12.9898)*.5+.5)*2.4);let _=tc(L-$),B=j==="sleeping"?.22:j==="thinking"?1/Xt.thinkingBreathPeriodSec:j==="working"?1/Xt.workingBreathPeriodSec:.31,R=.5+.5*Math.sin(L*Math.PI*2*B),q=0,A=0,k=0,Y=0,te=0,C=0,P=0,ee=1,ie=0,pe=0,be=0,ye=0,xe=0,ve=0,We=0,Ee=0;if(j==="sleeping")ee=0,q=Math.sin(L*.5)*2,A=-6.5+R*2.6,k=5.5+Math.sin(L*.4)*1.4,te=1.5;else if(j==="working"||j==="thinking"){let re=nc(L,{activity:j==="thinking"?"thinking":v,smoothX:S,smoothY:z,blinkVal:_});ee=re.eyeOpen,R=re.breath,q=re.angleX,A=re.angleY,k=re.angleZ,Y=re.bodyAngleX,te=re.bodyAngleZ,C=re.gazeX,P=re.gazeY,xe=re.armSwingL,ve=re.armSwingR,We=re.elbowBendL,Ee=re.elbowBendR}else if(j==="happy")ee=0,ie=1,pe=ce?.68:.45,be=.22,q=me(Math.sin(L*3.8)*8.5+S*5,-18,18),A=me(Math.abs(Math.sin(L*4.4))*5.5+R*1.5,-8,15),k=me(Math.sin(L*3.8)*7.8,-13,13),Y=me(Math.sin(L*3.8)*2.8,-6,6),te=me(Math.sin(L*3.8+.3)*3.6,-7,7);else if(j==="stretch"){let re=Math.max(0,L-f);if(re<1.85){let ue=Math.sin(re/1.85*Math.PI);ee=0,A=18*ue,k=Math.sin(re*2.1)*4.5*ue,Y=me(-5.5*ue,-8,8),te=Math.sin(re*2.1)*2.8*ue,xe=-.55*ue,ve=-.55*ue,We=.15*ue,Ee=.15*ue}else if(re<2.1){let ue=(re-1.85)/.25;ee=me(ue,0,1),A=R*1.6,k=Math.sin(L*.6)*1.6}else ee=_,A=R*1.6,k=Math.sin(L*.6)*1.6}else j==="sulk"?(ee=_,be=-.28,ye=-.35,q=me(Math.sin(L*1.4)*3.5+S*4,-12,12),A=me(-9.5+R*1.2,-16,4),k=me(Math.sin(L*2.4)*5,-10,10),te=me(Math.sin(L*2.4)*2.2,-5,5),C=me(Math.sin(L*1.2)*.22+S*.3,-.7,.7),P=-.35):(ee=_,q=me(S*22+Math.sin(L*.7)*2.8,-28,28),A=me(-z*15+Math.cos(L*.55)*1.8+R*1.4,-20,20),k=me(-S*6.5+Math.sin(L*.45)*2,-11,11),Y=me(S*5.5,-8,8),te=me(Math.sin(L*.45)*1.8,-5,5),C=me(S*.95,-1,1),P=me(-z*.85,-1,1));l.setParameters({angleX:q,angleY:A,angleZ:k,bodyAngleX:Y,bodyAngleZ:te,gazeX:C,gazeY:P,eyeLOpen:ee,eyeROpen:ee,eyeSmile:ie,eyeSmileL:ie,blush:pe,browY:be,browAngle:ye,armSwingL:xe,armSwingR:ve,elbowBendL:We,elbowBendR:Ee,breath:R},1),l.advance(ae,1/ae),N=requestAnimationFrame(O)}function K(){!N&&!b&&g&&!document.hidden&&(l||u)&&(Q=0,N=requestAnimationFrame(O))}function G(){N&&(cancelAnimationFrame(N),N=0)}async function E(V,ae,se){let ce=typeof n=="function"?n(ae):null;if(!ce){let T=await ac(se);ce=new Uint8Array(T.slice(0))}if(!ce)throw new Error(`Missing mavatar archive ${ae}`);let j=await ss(V,ce,{manual:!0});return j.setAutoIdle(!1),j.setAutoMotion(!1),j}async function Z(V){let ae=Vr.includes(V)?V:"default";if(l&&u&&ae===c)return!0;let se=++m;c=ae;let ce=a.replace(/\/$/,"");try{Gn(p),Gn(h);let j=await E(p,ae,`${ce}/${ae}.mavatar`);if(b||se!==m){try{j.destroy()}catch{}return!1}let T=null;try{T=await E(h,`${ae}-grab-nape`,`${ce}/${ae}-grab-nape.mavatar`)}catch{T=null}if(b||se!==m){try{j.destroy()}catch{}try{T?.destroy()}catch{}return!1}if(l)try{l.destroy()}catch{}if(u)try{u.destroy()}catch{}return l=j,u=T,y=!1,W(d),X(),typeof i=="function"&&i(),K(),!0}catch(j){return se===m&&(y=!0,s=String(j?.message||j),typeof o=="function"&&o(j)),!1}}let J=()=>{document.hidden?G():K()};return document.addEventListener("visibilitychange",J),Z(c),{setMode(V,{activity:ae=""}={}){if(ae&&(v=String(ae)),!V){g=!1,X(),G();return}V!==d&&(d=V,f=L,W(V)),g=!0,X(),K()},setActivity(V){V&&(v=String(V))},setSkin(V){let ae=Vr.includes(V)?V:"default";ae!==c&&Z(ae)},setPointer(V,ae){w=me(V,-1,1),x=me(ae,-1,1)},setDragMotion({vx:V=0,angleDeg:ae=0}={}){U=Number.isFinite(V)?V:0,oe=Number.isFinite(ae)?ae:0},triggerPokeShy(V=2800){let ae=Math.max(1200,Number(V)||2800);H=performance.now()+ae,W("happy")},clearPokeShy(){H=0,W(d)},isReadyForMode(V){return y?!1:V==="grab_nape"?!!u:!!l},isReady(){return!!l&&!y},getLastError(){return s},destroy(){if(b=!0,G(),document.removeEventListener("visibilitychange",J),l){try{l.destroy()}catch{}l=null}if(u){try{u.destroy()}catch{}u=null}try{!t&&h.parentElement&&h.remove()}catch{}}}}function gs({isEnabled:e=()=>!0}={}){let t=null;function a(){if(!e()||typeof window>"u")return null;let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;if(!t)try{t=new i}catch{return null}if(t.state==="suspended")try{t.resume().catch(()=>{})}catch{}return t}function n(i,{type:o="sine",freqStart:p,freqEnd:h,startOffset:l=0,duration:u=.12,peak:c=.055}){let d=i.currentTime+l,v=i.createOscillator(),f=i.createGain();v.type=o,v.frequency.setValueAtTime(p,d),h&&h!==p&&v.frequency.exponentialRampToValueAtTime(Math.max(20,h),d+u),f.gain.setValueAtTime(1e-4,d),f.gain.linearRampToValueAtTime(c,d+Math.min(.02,u*.25)),f.gain.exponentialRampToValueAtTime(1e-4,d+u),v.connect(f),f.connect(i.destination),v.start(d),v.stop(d+u+.015)}function r(i){if(!e())return!1;let o=a();if(!o)return!1;try{return i==="CHIME"?(n(o,{type:"sine",freqStart:1046.5,freqEnd:1174.7,duration:.09,peak:.045}),n(o,{type:"sine",freqStart:1567.98,freqEnd:1567.98,startOffset:.07,duration:.13,peak:.04})):i==="PURR"?(n(o,{type:"triangle",freqStart:120,freqEnd:138,duration:.14,peak:.055}),n(o,{type:"triangle",freqStart:132,freqEnd:112,startOffset:.15,duration:.16,peak:.045})):i==="SPARKLE"?(n(o,{type:"sine",freqStart:1318.5,startOffset:0,duration:.08,peak:.04}),n(o,{type:"sine",freqStart:1661.2,startOffset:.055,duration:.09,peak:.042}),n(o,{type:"sine",freqStart:1975.5,startOffset:.11,duration:.14,peak:.045})):i==="BOING"?(n(o,{type:"sine",freqStart:250,freqEnd:520,duration:.09,peak:.05}),n(o,{type:"sine",freqStart:520,freqEnd:310,startOffset:.08,duration:.1,peak:.035})):i==="ANGRY"&&(n(o,{type:"sawtooth",freqStart:230,freqEnd:170,duration:.08,peak:.03}),n(o,{type:"sawtooth",freqStart:210,freqEnd:145,startOffset:.09,duration:.09,peak:.03})),!0}catch{return!1}}return{play:r,unlock:()=>!!a()}}var us={quiet:[75e3,14e4],normal:[35e3,65e3],lively:[18e3,32e3]};function fs(e="normal",t=Math.random){let a=us[e]||us.normal,[n,r]=a,i=Math.max(0,Math.min(.999999,Number(t())));return Math.round(n+i*(r-n))}function hs(e={}){return!(!e||typeof e!="object"||e.isDragging||e.isDropping||e.isSleeping||e.isChatOpen||e.isWaitingReply||e.isApprovalActive||e.isAgentBusy||e.isContextMenuOpen||e.isHiddenByBlacklist||e.isSettingsOpen)}var Wn={catgirl:[{pose:"loaf",text:"\u50CF\u5C0F\u9762\u5305\u4E00\u6837\u8DB4\u5728\u8FB9\u4E0A\u966A\u4F60\u5199\u4EE3\u7801\u55B5~"},{pose:"stretch",text:"\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726 \u4E3B\u4EBA\u4E5F\u52A8\u52A8\u80A9\u8180\u5440"},{pose:"drink",text:"\u5428\u5428\u5428\u70AB\u534A\u676F\u6C34\uFF0C\u63D0\u9192\u4E3B\u4EBA\u522B\u4E00\u76F4\u76EF\u7740\u5C4F\u5E55~"},{pose:"yawn",text:"\u54C8\u554A\u2026\u4EE3\u7801\u8DD1\u5F97\u633A\u7A33\u561B\uFF0C\u6211\u5728\u65C1\u8FB9\u772F\u4F1A\u513F\u773C\u775B\u55B5"},{pose:"happy",text:"\u56DB\u8292\u661F\u53D1\u9970\u4E00\u95EA\u4E00\u95EA\u7684\uFF0C\u4ECA\u5929\u624B\u611F\u4E0D\u9519\u5BF9\u5427\u2726"},{pose:"thinking",text:"\u6211\u5728\u6084\u6084\u6570\u4E3B\u4EBA\u4E00\u5171\u6572\u4E86\u591A\u5C11\u6B21\u56DE\u8F66\u952E\u55B5\u2026"}],roast_dev:[{pose:"puffed",text:"\u8FD9\u4E48\u4E45\u6CA1\u52A8\u9759\uFF0C\u4E0D\u4F1A\u5728\u618B\u4E00\u4E2A\u60CA\u5929\u5927\u91CD\u6784\u5427\uFF1F"},{pose:"drink",text:"\u5148\u559D\u53E3\u5496\u5561\u51B7\u9759\u4E0B\uFF0C\u7B49\u4E0B Bug \u81EA\u5DF1\u5C31\u8DD1\u51FA\u6765\u4E86"},{pose:"loaf",text:"\u8DB4\u7740\u56F4\u89C2\u4F60\u5199\u4EE3\u7801\u6BD4\u770B\u756A\u4E0B\u996D\u591A\u4E86\u3002"},{pose:"stretch",text:"\u9888\u690E\u53D1\u51FA\u6297\u8BAE\u8B66\u544A\u5566\uFF0C\u4F38\u4E2A\u61D2\u8170\u518D\u7EE7\u7EED\u5377\uFF01"},{pose:"thinking",text:"\u521A\u624D\u90A3\u6BB5\u903B\u8F91\u6211\u770B\u633A\u987A\u773C\u7684\uFF0C\u53EF\u522B\u624B\u6ED1\u5220\u6389\u4E86\u554A~"},{pose:"proud",text:"\u4ECA\u65E5\u62A5\u9519\u8BA1\u6570\u8FD8\u7B97\u53EF\u63A7\uFF0C\u7EE7\u7EED\u4FDD\u6301\u96F6\u7EA2\u5B57\uFF01"}],gentle_senpai:[{pose:"drink",text:"\u7A0D\u5FAE\u62BF\u4E00\u53E3\u6E29\u6C34\u6B47\u5341\u79D2\u5427\uFF0C\u8282\u594F\u6162\u4E00\u70B9\u4E5F\u6CA1\u5173\u7CFB~"},{pose:"loaf",text:"\u6211\u5C31\u5B89\u9759\u8DB4\u5728\u4E00\u65C1\u5B88\u7740\uFF0C\u9047\u5230\u96BE\u9898\u968F\u65F6\u70B9\u6211\u8BF4\u8BDD\u54E6"},{pose:"stretch",text:"\u4E45\u5750\u5BB9\u6613\u80A9\u9178\u5462\uFF0C\u4E00\u8D77\u62AC\u624B\u4F38\u4E2A\u61D2\u8170\u5427\u2726"},{pose:"happy",text:"\u4E00\u70B9\u70B9\u63A8\u8FDB\u5C31\u5DF2\u7ECF\u5F88\u68D2\u5566\uFF0C\u4E0D\u7528\u6025\u7740\u4E00\u53E3\u5403\u6210\u80D6\u5B50~"},{pose:"yawn",text:"\u773C\u775B\u89C9\u5F97\u5E72\u7684\u8BDD\uFF0C\u8BB0\u5F97\u671B\u4E24\u773C\u7A97\u5916\u653E\u677E\u4E00\u4E0B"}],tsundere:[{pose:"puffed",text:"\u54FC\uFF0C\u6211\u624D\u4E0D\u662F\u4E00\u76F4\u5728\u7B49\u4F60\u5F00\u53E3\u5462\uFF0C\u53EA\u662F\u987A\u4FBF\u8DEF\u8FC7\uFF01"},{pose:"loaf",text:"\u684C\u9762\u4E0A\u8FD9\u5757\u5730\u65B9\u521A\u597D\u88AB\u6211\u5F81\u7528\u6652\u592A\u9633\u4E86\u55B5~"},{pose:"drink",text:"\u5582\u3001\u5582\uFF0C\u518D\u4E0D\u559D\u6C34\u5F85\u4F1A\u5934\u6655\u6211\u53EF\u4E0D\u7BA1\u4F60\u54E6\u2026\u{1F4A7}"},{pose:"coaxed",text:"\u5176\u5B9E\u2026\u4F60\u4E13\u5FC3\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8FD8\u633A\u9760\u8C31\u7684\u561B\u3002"},{pose:"stretch",text:"\u624D\u4E0D\u662F\u65E0\u804A\u5462\uFF0C\u732B\u732B\u505A\u4E2A\u62C9\u4F38\u5F88\u6B63\u5E38\u5427\uFF01"}],genki:[{pose:"happy",text:"\u8036\uFF01\u80FD\u91CF\u6761\u6EE1\u683C\u5F85\u547D\u4E2D\uFF0C\u968F\u65F6\u51C6\u5907\u966A\u4E3B\u4EBA\u51B2\u523A\u2726"},{pose:"stretch",text:"\u4E00\u4E8C\u4E09\u4F38\u61D2\u8170\uFF01\u72B6\u6001\u8D85\u7EDD\u597D\u55B5~"},{pose:"drink",text:"\u5E72\u676F\u65F6\u95F4\uFF01\u70AB\u5B8C\u8FD9\u53E3\u6C34\u7EE7\u7EED\u5237\u7EFF\u6240\u6709\u6D4B\u8BD5\uFF01"},{pose:"proud",text:"\u4ECA\u5929\u4E5F\u662F\u6548\u7387\u62C9\u6EE1\u7684\u4E00\u5929\uFF0C\u68D2\u68D2\u54D2\u2726"},{pose:"loaf",text:"\u4E34\u65F6\u5145\u7535\u8DB4\u4E09\u5341\u79D2\uFF0C\u4E0B\u4E00\u8F6E\u7ACB\u523B\u6EE1\u8840\u590D\u6D3B~"}],concise:[{pose:"drink",text:"\u8865\u6C34\u63D0\u9192\uFF1A\u559D\u53E3\u6C34\u3002"},{pose:"stretch",text:"\u4E45\u5750\u63D0\u793A\uFF1A\u6D3B\u52A8\u4E00\u4E0B\u80A9\u9888\u3002"},{pose:"loaf",text:"\u5F85\u547D\u4E2D\uFF0C\u6709\u9700\u8981\u968F\u65F6\u70B9\u51FB\u5BF9\u8BDD\u3002"},{pose:"happy",text:"\u5F53\u524D\u72B6\u6001\u6B63\u5E38\uFF0C\u7EE7\u7EED\u4FDD\u6301\u8282\u594F\u2726"},{pose:"idle",text:"\u96F7\u8FBE\u5F85\u547D\uFF0C\u968F\u65F6\u54CD\u5E94\u6307\u4EE4\u3002"}]};function ms(e,t={},a=Math.random){let n=Array.isArray(e)&&e.length?e:Wn.catgirl,r=t?.lastLine||"",i=t?.lastPose||"",o=n.filter(l=>l.text!==r&&l.pose!==i);o.length||(o=n.filter(l=>l.text!==r)),o.length||(o=n.filter(l=>l.pose!==i)),o.length||(o=n);let p=Math.max(0,Math.min(.999999,Number(a()))),h=o[Math.floor(p*o.length)];return{text:h.text,pose:h.pose}}var Vn="0.9.0-c68e6be5";function rc(e){if(!(e>0)||!Number.isFinite(e))return"\u5373\u5C06\u5237\u65B0";let t=Math.max(1,Math.round(e/1e3)),a=Math.floor(t/86400),n=Math.floor(t%86400/3600),r=Math.floor(t%3600/60);return a?a+"d"+n+"h":n?n+"h"+r+"m":Math.max(1,r)+"m"}function ic(e,t){try{let J=function(){let F=E?.settings?.skin||"default",ne=Z.syncAccent(F);p.style.setProperty("--pet-accent",ne.accent),h.style.setProperty("--pet-accent",ne.accent)},Y=function(){try{let ne=String(window.location?.pathname||"").match(/\/c\/([a-zA-Z0-9_-]{8,96})/);if(ne)return ne[1];let Se=String(window.location?.hash||"").match(/\/c\/([a-zA-Z0-9_-]{8,96})/);if(Se)return Se[1]}catch{}return""},C=function(F=!1){let ne=Y();ne&&(F||ne!==te)&&(te=ne,st({type:"meterRefresh",conversationId:ne}))},We=function(F){if(!F)return!1;if(xe.has(F))return!0;let ne=new Image,Le=()=>{xe.add(F),n()&&Me(!0)};return ne.onload=()=>{typeof ne.decode=="function"?ne.decode().then(Le,Le):Le()},ne.onerror=()=>{xe.add(F)},ne.src=F,!1},st=function(F){try{typeof window.__geminiPetCmd=="function"&&window.__geminiPetCmd(JSON.stringify(F))}catch{}},Jr=function(){try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(F=>{F!==p&&(F.removeAttribute("data-gp-live"),F.remove())})}catch{}},Ga=function(F=Date.now()){return!!(Z.isWaiting()||Dt&&F<da)},Qr=function(F,ne,Le=6500){Bt&&(clearTimeout(Bt),Bt=null),Dt=F||"",La=ne||"",da=Dt?Date.now()+Le:0,Dt&&(Bt=setTimeout(()=>{if(Bt=null,!n()){wt();return}Date.now()>=da-30&&(Dt="",La="",da=0,Me(!0))},Le+40)),Me(!0)},Jn=function(){ta&&(clearTimeout(ta),ta=null),ot&&(clearTimeout(ot),ot=null)},xt=function(F,ne,Le=3600,Se=""){if(!n()){wt();return}Jn();let Pe=Math.max(600,Number(Le)||3600);Ye=F,ya=ne,ca=Se,gt=Date.now()+Pe,Me(!0),ta=setTimeout(()=>{if(ta=null,!n()){wt();return}Date.now()>=gt-30&&(Ye="",ya="",ca="",gt=0,Me(!0))},Pe+40)},ei=function(F=!0){let ne=Date.now();Wt&&(clearTimeout(Wt),Wt=null),Gt=ne+500,F&&pe.triggerPokeShy(2800),Me(!0),Wt=setTimeout(()=>{Wt=null,Gt=0,n()&&Me(!0)},520)},bs=function(){let F=Date.now();if(Vt=F,ge.play("PURR"),Jn(),ei(!0),gt>F&&(Ye==="dizzy"||Ye==="redhot")||Ne&&Ne.getShakeScore()>=5){Ne&&Ne.setShakeScore(0),gt=0,xt("coaxed","\u54FC\u2026\u5495\u565C\u565C\u2026\u624D\u4E0D\u662F\u56E0\u4E3A\u88AB\u987A\u6BDB\u624D\u539F\u8C05\u4F60\u55B5\uFF01",3400,"\u2665"),st({type:"headpat"});return}if(E?.main?.status==="error"){gt=0,xt("forgiven","\u597D\u561B\u2026\u770B\u5728\u4E3B\u4EBA\u6478\u5934\u54C4\u6211\u7684\u4EFD\u4E0A\uFF0C\u5C31\u4E0D\u8DDF\u62A5\u9519\u8BA1\u8F83\u5566\u55B5~",3200,"\u2665"),st({type:"headpat"});return}it=F+2800,Me(!0),ot=setTimeout(()=>{ot=null,n()&&Me(!0)},2850),st({type:"headpat"}),E?.chatOnline&&E?.settings?.ambientAiEnabled!==!1&&st({type:"ambientPoke",kind:"pat"})},tr=function(){if(!n()){wt();return}let F=Date.now();if(Vt=F,E?.settings?.typingSync===!1||E?.settings?.staticFocusMode)return;let ne=F<fn;fn=F+2200,Fa&&clearTimeout(Fa),Fa=setTimeout(()=>{Fa=null,n()&&Date.now()>=fn-20&&Me(!0)},2250),!ne&&!Ne?.isDragging()&&Me(!0),er.notifyInput(),wa=wa.filter(Se=>F-Se<1500),wa.push(F);let Le=E?.main?.status||"idle";Ne.isDragging()||it>F||Ga(F)||Le!=="idle"&&Le!=="bored"||(wa.length>=9?(Ye!=="happy"||F>gt-500)&&xt("happy","\u54C7\uFF01\u4E3B\u4EBA\u6253\u5B57\u624B\u901F\u597D\u50CF\u95EA\u7535\u5440\u2726",2400,"\u2726"):!Ce&&Ye!=="dizzy"&&Ye!=="redhot"&&(Ye!=="listening"||F>gt-400)&&xt("listening","\u55EF\u55EF\uFF0C\u8BA4\u771F\u542C\u4E3B\u4EBA\u6572\u6307\u4EE4\u4E2D\u55B5\uFF5E",2e3,"\u266A"))},ys=function(F){if(!F)return!1;if(p.parentElement!==F){try{getComputedStyle(F).position==="static"&&(F.style.position="relative")}catch{}F.appendChild(p),na=F}try{P.attachToAnchor(F)}catch{}let ne=vr(F);if(qt!==ne){if(qt)try{qt.removeEventListener("input",tr,!0)}catch{}qt=ne,qt.addEventListener("input",tr,!0)}return!0},vs=function(F="render"){if(!n())return wt(),!1;Jr();let ne=Wa.probe(F);if(ne&&na&&!P.el.isConnected)try{P.attachToAnchor(na)}catch{}return ne&&C(!1),ne},xs=function(F){let Le=(F==="loaf"?-2:-8)+Ie;p.style.right=Math.round(ze)+"px",p.style.bottom="calc(100% + "+Math.round(Le)+"px)"},ti=function(){let F=Number(E?.settings?.quotaThreshold??5);return Number.isFinite(F)?Math.max(1,Math.min(50,Math.round(F))):5},ar=function(F){if(!F||!Array.isArray(F.groups)||!F.groups.length)return _t;Zn=F;let ne=String(F?.speed?.model||E?.main?.modelName||""),Le=/claude|anthropic|sonnet|opus|haiku|gpt/i.test(ne),Se=F.groups.find(Tt=>{let Zt=((Tt.id||"")+" "+(Tt.name||"")).toLowerCase();return Le?/3p|claude|anthropic|gpt/.test(Zt):/gemini/.test(Zt)})||F.groups[0];if(!Se)return _t;let Pe=Tt=>{if(!Tt||Tt.available===!1||Tt.disabled)return null;if(Tt.expired)return 1;let Zt=typeof Tt.remaining=="number"?Tt.remaining:Tt.remainingFraction;return typeof Zt=="number"&&Number.isFinite(Zt)&&Zt>=0&&Zt<=1?Zt:null},lt=Se.windows?.["5h"]||Se.fiveHour,yt=Se.windows?.weekly||Se.weekly,ut=Pe(lt),Et=Pe(yt),Xe=[];ut!==null&&Xe.push("5h "+Math.round(ut*100)+"%"),Et!==null&&Xe.push("\u5468 "+Math.round(Et*100)+"%");let kt=Se.name||Se.id||"\u5F53\u524D\u6A21\u578B",ua=Xe.length?kt+" \xB7 "+Xe.join(" \xB7 "):kt,Ba=null,Pt=null,Ve=null;ut!==null&&(Et===null||ut<=Et)?(Ba="5h\u989D\u5EA6",Pt=ut,Ve=lt):Et!==null&&(Ba="\u5468\u989D\u5EA6",Pt=Et,Ve=yt);let at=ti(),ft=Pt!==null&&Pt<at/100,fa=Pt!==null?Pt*100:100,jt=fa<1&&fa>0?fa.toFixed(1):String(Math.round(fa)),rr=Ve?.resetAt?Math.max(0,Date.parse(Ve.resetAt)-Date.now()):0,Ae=rc(rr);_t={groupName:kt,fivePct:ut!==null?Math.round(ut*100):null,weekPct:Et!==null?Math.round(Et*100):null,minFrac:Pt,isLow:ft,summaryText:ua,alertText:ft?"\u26A0 "+kt+" "+Ba+"\u4EC5\u5269 "+jt+"%\uFF08"+Ae+"\u540E\u5237\u65B0\uFF09\uFF0C\u5FEB\u6CA1\u7535\u5566\u55B5\u{1F50B}":""};let Qe=E?.settings?.quotaAlert!==!1,vt=Date.now();return ft&&Qe&&(!Kn||vt-Kr>3e5)&&(Kr=vt,xt("tired",_t.alertText,7e3,"\u{1F50B}"),st({type:"quotaAlert",message:_t.alertText})),Kn=ft,Da()&&ga&&ga.ensureSettingsMounted(),_t},Me=function(F){if(!(!vs()||!E))try{let ne=E.settings||{},Le=ne.displayMode!=="desktop";if(p.setAttribute("data-hidden",Le?"0":"1"),!Le)return;let Se=Date.now(),Pe=E.main||{},lt=E.subagents||[],yt=Array.isArray(E.pendingConfirmations)?E.pendingConfirmations:[],ut=yt.find(le=>le.kind==="approval"),Et=E.ambientBubble&&(!E.ambientBubble.expiresAt||Se<E.ambientBubble.expiresAt)?E.ambientBubble:null,Xe=Se<it,kt=Se<gt&&Ye,ua=Ga(Se),Ba=Se<Ca,Pt=ua||Pe.active&&Pe.status!=="idle"&&Pe.status!=="bored"&&Pe.status!=="sleeping";E.compactEvent&&E.compactEvent.id&&E.compactEvent.id!==j&&(j=E.compactEvent.id,ne.compactNotify!==!1&&!Ne.isDragging()&&!Pt&&xt("compact",E.compactEvent.summary||"\u4E0A\u4E0B\u6587\u5DF2\u81EA\u52A8\u538B\u7F29\u7626\u8EAB",3e3,""));let Ve=Et&&!ut&&!Z.isOpen()&&!ua&&!Pt?Et:null;if(Ve&&Ve.id!==ce){if(ce=Ve.id,Jn(),gt=0,it=0,ne.soundEnabled!==!1){let de=Ve.mood;ge.play(de==="redhot"||de==="puffed"?"ANGRY":de==="pat"||de==="coaxed"?"PURR":de==="celebrating"?"SPARKLE":"CHIME")}let le=Math.max(1200,(Ve.expiresAt||Se+8500)-Se);T&&clearTimeout(T),T=setTimeout(()=>{!se&&n()&&Me(!0)},le+120)}let at=Ne.isDragging(),ft=Ne.isDragMoved(),fa=Ne.getShakeScore(),jt=Pe.status||"idle",rr=!fe||jt==="error"||jt==="waiting_approval"||jt==="celebrating"||jt==="praising";if(jt!==fe){if(rr||Se-we>=D)fe=jt,we=Se,Ze&&(clearTimeout(Ze),Ze=null);else if(!Ze){let le=Math.max(40,D-(Se-we)+10);Ze=setTimeout(()=>{Ze=null,n()&&Me(!0)},le)}}let Ae=fe||jt,Qe=Pe.actionText||"\u5F85\u673A\u4E2D";typeof Qe=="string"&&Qe.includes("Gemini \u5A18\u5DF2\u4E0A\u7EBF")?va?Qe="\u6B63\u5728\u5F85\u673A\uFF0C\u968F\u65F6\u53EB\u6211\u55B5~":va=!0:(Pe.active||jt&&jt!=="idle")&&(va=!0);let vt="";at&&ft?fa>=9?(Ae="redhot",Qe="\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",vt="\u{1F4A2}"):fa>=5?(Ae="dizzy",Qe="\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",vt="\u{1F4AB}"):(Ae="grab_nape",Qe="\u545C\u54C7\u54C7\u522B\u62CE\u4EBA\u5BB6\u540E\u9888\u76AE\u561B >_<",vt="\u{1F4A6}"):ut?(Ae="waiting_approval",Qe=ut.summary||Pe.actionText||"\u6709\u540E\u53F0\u5BF9\u8BDD\u6B63\u5728\u7B49 Allow/Reject \u786E\u8BA4\u55B5\uFF01",vt="\u23F3"):ua?Z.isWaiting()?(Ae="thinking",Qe="\u8BA4\u771F\u601D\u8003\u56DE\u590D\u4E2D\u2026",vt="\u{1F4AD}"):(Ae=Dt,Qe=La||"\u2026",vt="\u2726"):Xe?(Ae="pat",Qe=Ce==="loaf"?"\u8DB4\u7740\u88AB\u4E3B\u4EBA\u547C\u565C\u547C\u565C\u2026\u6696\u547C\u547C\u7684\u55B5\uFF5E":"\u547C\u565C\u565C\u2026\u518D\u591A\u6478\u4E24\u4E0B\u55B5\uFF5E",vt="\u2665"):Pe.status==="praising"&&(!kt||Ye==="loaf")?(Ae="praising",Qe=Pe.praiseLine||Pe.actionText||"\u8F9B\u82E6\u5566~ \u8FD9\u5757\u4EA4\u63A5\u5F97\u5F88\u6F02\u4EAE\uFF01",vt="\u2665"):kt?(Ae=Ye,Qe=ya||bi[Ye]||Qe,vt=ca||""):Ie>28?(Ae="floating",Qe="\u60AC\u505C\u5728\u534A\u7A7A\u5077\u770B\u4E3B\u4EBA\u5199\u5B57~\uFF08\u62D6\u4E0B\u53BB\u6216\u70B9\u5F52\u4F4D\u843D\u4E0B\uFF09"):Ce==="float"?(Ae="floating",Qe=Pt?"\u53CD\u91CD\u529B\u60AC\u6D6E\u76EF\u7740\u5E72\u6D3B\u4E2D\uFF1A"+(Pe.actionText||"\u5DE5\u4F5C"):"\u53CD\u2014\u2014\u91CD\u2014\u2014\u529B\u2014\u2014\u55B5\uFF5E\uFF08\u6B63\u5728\u7A7A\u4E2D\u7FFB\u8EAB\uFF09"):Ce==="loaf"?(Ae="loaf",Qe=Pt?"\u8DB4\u5728\u8F93\u5165\u6846\u4E0A\u76D1\u5DE5\u4E2D\uFF1A"+(Pe.actionText||"\u5DE5\u4F5C"):"\u8212\u8212\u670D\u670D\u8DB4\u5728\u8F93\u5165\u6846\u7BEE\u5B50\u4E0A\u6652\u592A\u9633\u55B5\uFF5E"):Ve?(Ae=Ve.mood||"happy",Qe=Ve.text||Qe,vt=Ve.mood==="celebrating"?"\u2726":Ve.mood==="oops"?"\u{1F4A6}":""):Je!==0&&!Pt&&(Ae="terminal",Qe=Je>0?"\u6E9C\u8FBE\u6E9C\u8FBE\u2026\u5411\u53F3\u5DE1\u903B\u8FB9\u6846\u55B5\uFF5E":"\u54D2\u54D2\u54D2\u2026\u5728\u8F93\u5165\u6846\u4E0A\u6563\u6B65\u5DE1\u903B\u4E2D\uFF5E"),xs(Ae);let Tt=E.sentinel?.context,Zt=Number(Tt?.lastCompactionAt||0),Ka=Sn(Tt);Tt?.state==="AMNESIA_WINDOW"&&Ka&&Ka!==je&&(ke=Zt,je=Ka,tt=!1,nt&&clearTimeout(nt),nt=setTimeout(()=>{nt=null,tt=!0,Be=Ka;try{window.sessionStorage?.setItem("gp_seen_compaction_key",Ka)}catch{}n()&&Me(!0)},vi));let pi={dismissedCompactionAt:He,dismissedCompactionKey:Be,amnesiaUiExpired:tt},ir=An(E,pi).digest+"|"+(Te?"1":"0"),Ss=yt.map(le=>`${le.id}:${le.remindCount||0}:${le.canQuickAction}:${le.elapsedSec||0}`),Ja=_.sync(Pe,{hovered:se}),ci=JSON.stringify({h:Xe,pk:Ae,dl:Qe,fx:vt,b:dt,m:Pe,s:lt,d:ne.displayMode,p:ne.praiseMode,sk:ne.skin||"default",ha:ne.headAccessory||"auto",pp:ne.pixelProps===!0,mp:Ce,dr:at&&ft,lf:Ie>28,wl:Je,lb:Ba,pj:Gt>Se,fl:_e,ap:ra,pc:Ss,cpo:Z.isOpen(),ab:Ve?Ve.id:"",cb:Ja.visible?`${Ja.turnId}:${Ja.text}`:"",cw:Z.isWaiting(),am:Dt,au:da>Se,sn:ir,qc:!!ne.quickChatPill});if(!F&&ci===_a)return;_a=ci;let di=!1;for(let le of yt){let de=rt.get(le.id);(de===void 0||(le.remindCount||0)>de)&&(di=!0),rt.set(le.id,le.remindCount||0)}if(di&&ne.alertSound!==!1&&ge.play("CHIME"),ir!==ue){ue=ir;let le=xi({surface:"composer",state:E,badgeOpts:pi})+wi({surface:"composer",state:E,expanded:Te});le?(K.style.display="",K.innerHTML=le,K.querySelectorAll("[data-gp-amnesia-close]").forEach(de=>{de.addEventListener("mousedown",he=>he.stopPropagation()),de.addEventListener("click",he=>{if(he.stopPropagation(),He=ke||Number(E?.sentinel?.context?.lastCompactionAt||0)||1,Be=je||Sn(E?.sentinel?.context),Be)try{window.sessionStorage?.setItem("gp_seen_compaction_key",Be)}catch{}Me(!0)})}),K.querySelectorAll("[data-gp-anchor-copy]").forEach(de=>{de.addEventListener("mousedown",he=>he.stopPropagation()),de.addEventListener("click",he=>{he.stopPropagation();let De=de.getAttribute("data-gp-anchor-copy")||"";De&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(De).catch(()=>{})})}),K.querySelectorAll("[data-gp-sentinel-copy]").forEach(de=>{de.addEventListener("mousedown",he=>he.stopPropagation()),de.addEventListener("click",he=>{he.stopPropagation();let De=de.getAttribute("data-gp-sentinel-copy")||"";De&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(De).catch(()=>{})})}),K.querySelectorAll("[data-gp-sentinel-snooze]").forEach(de=>{de.addEventListener("mousedown",he=>he.stopPropagation()),de.addEventListener("click",he=>{he.stopPropagation(),st({type:"sentinelSnooze",durationMs:9e4})})}),K.querySelectorAll("[data-gp-duty-toggle]").forEach(de=>{de.addEventListener("mousedown",he=>he.stopPropagation()),de.addEventListener("click",he=>{he.stopPropagation(),Te=!Te,Me(!0)})}),K.querySelectorAll("[data-gp-duty-ack]").forEach(de=>{de.addEventListener("mousedown",he=>he.stopPropagation()),de.addEventListener("click",he=>{he.stopPropagation(),Te=!1,st({type:"dutyAck"})})})):(K.style.display="none",K.innerHTML="")}let gi=JSON.stringify(yt);gi!==re&&(re=gi,wo(yt,Se,Nt),yt.length?(G.style.display="",G.innerHTML=Mo({surface:"composer",items:yt,maxVisible:4,guardState:Nt,nowMs:Se}),setTimeout(()=>{n()&&G.querySelectorAll(".gp-card-act.allow.is-cooling").forEach(le=>le.classList.remove("is-cooling"))},an+20),G.querySelectorAll("[data-gpc-del]").forEach(le=>{le.addEventListener("mousedown",de=>de.stopPropagation()),le.addEventListener("click",de=>{de.stopPropagation();let he=le.getAttribute("data-gpc-del");he&&st({type:"confirmationDismiss",id:he})})}),G.querySelectorAll("[data-gpc-focus]").forEach(le=>{le.addEventListener("mousedown",de=>de.stopPropagation()),le.addEventListener("click",de=>{de.stopPropagation();let he=le.getAttribute("data-gpc-focus");he&&(le.disabled=!0,st({type:"confirmationFocus",id:he}),setTimeout(()=>{n()&&le.isConnected&&(le.disabled=!1)},1200))})}),G.querySelectorAll("[data-gpc-act]").forEach(le=>{le.addEventListener("mousedown",de=>de.stopPropagation()),le.addEventListener("click",de=>{de.stopPropagation();let he=le.getAttribute("data-gpc-id"),De=le.getAttribute("data-gpc-act");if(he&&De){let ur=le.closest(".gp-card")?.getAttribute("data-risk")||"low",wn=ko({confId:he,decision:De,riskLevel:ur,nowMs:Date.now(),state:Nt});if(!wn.allowed){if(wn.reason==="needs_arm"){let kn=le.textContent;le.classList.add("is-armed"),le.textContent="\u518D\u70B9\u786E\u8BA4",setTimeout(()=>{!n()||le.disabled||Date.now()>(Nt.armedUntil.get(he)||0)&&(le.classList.remove("is-armed"),le.textContent=kn)},Bn+30)}return}le.disabled=!0,st({type:"confirmationAction",id:he,decision:De})}})}),G.querySelectorAll("[data-gpc-card]").forEach(le=>{le.addEventListener("click",de=>{de.stopPropagation();let he=le.getAttribute("data-gpc-card");he&&st({type:"confirmationFocus",id:he})})}),G.querySelector("[data-gpc-clear]")?.addEventListener("click",le=>{le.stopPropagation(),st({type:"confirmationDismissAll"})})):(G.style.display="none",G.innerHTML=""));let ht=Ne.getActiveSkin();Ne.syncRigSkin(!1),O.style.display=ne.pixelProps===!0?"":"none";let ha=Ae==="pat"?"pat.webp":fr[Ae]||"idle.webp";if(!Xe&&!at&&!kt&&!ua&&Pe.status==="celebrating"&&lt.length>0&&Ae==="celebrating")ha="proud.webp";else if(!Xe&&!at&&!kt&&!ua&&Je!==0)ha=ra%2===0?"running.webp":"happy.webp";else if(!Xe&&!at&&!kt&&!ua&&!Ce&&(Ae==="idle"||Ae==="bored")){let le=ra%16;Ae==="bored"?ha=le===6||le===7||le===14||le===15?"yawn.webp":"hum.webp":ha=le===5||le===6?"idle-2.webp":le===11||le===12?"idle-3.webp":le===15?"yawn.webp":"idle.webp"}let or=!1,ui=!1,sr={"compact.webp":"reading.webp","grab-nape.webp":"grab-nape-squint.webp"},bn=sr[ha]||ha,yn=(le=>{let de=sr[le]||le;if(ht!=="default"){let he="skins/"+ht+"/";if(r[he+de])return r[he+de];if(de==="edge_left_peek.webp"&&r[he+"edge_right_peek.webp"])return or=!0,r[he+"edge_right_peek.webp"];if(de==="mini.webp"&&r[he+"reading.webp"])return r[he+"reading.webp"];if(r[de])return ui=!0,r[de];if(r[he+"idle.webp"])return r[he+"idle.webp"]}return r[de]?r[de]:de==="edge_left_peek.webp"&&r["edge_right_peek.webp"]?(or=!0,r["edge_right_peek.webp"]):de==="mini.webp"?r["reading.webp"]||r["idle.webp"]||"":r["idle.webp"]||Ne.resolveSprite(de)})(ha),za=Pe.status==="praising"&&!at&&!Xe,Mt=["gp-main"];at&&ft?Mt.push("gp-dragged"):Ae==="dizzy"||Ae==="redhot"?Mt.push("gp-dizzy"):Ae==="loaf"?Mt.push("gp-loaf"):Ae==="floating"?Mt.push("gp-floating"):Je!==0?Mt.push("gp-walking"):za?Mt.push("gp-praising"):(Xe||Ae==="celebrating"||Ae==="happy"||Ae==="coaxed")&&Mt.push("gp-happy"),Ba&&Mt.push("gp-land"),_e!==or&&Mt.push("gp-flip-left");let As='<svg class="gp-pat-hand" viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><path d="M8 16 C8 10 13 6 19 6 C25 6 29 10 29 15 C29 20 25 23 18 23 C12 23 8 20 8 16 Z" fill="#ffe8dc" stroke="#7c3aed" stroke-width="2"/><path d="M13 13 L13 18 M18 12 L18 18 M23 13 L23 18" stroke="#f472b6" stroke-width="1.8" stroke-linecap="round"/></svg>',Es=lt.length?lt.slice(0,4).map((le,de)=>{let he=le.status==="praised"||za&&!le.active,De=he?"happy.webp":fr[le.status]||"thinking.webp",Ht=sr[De]||De,ur=ht!=="default"?r["skins/"+ht+"/"+Ht]||r["skins/"+ht+"/idle.webp"]||r[Ht]||"":r[Ht]||r["idle.webp"]||"",wn=(le.role?le.role+": ":"")+(le.actionText||""),kn=de===0&&Ve?.subagentLine?Ve.subagentLine:"";return'<div class="gp-chibi-wrap" title="'+Fe(wn)+'">'+(kn?'<div class="gp-chibi-say">'+Fe(kn)+"</div>":"")+'<div class="gp-chibi-tip">'+Fe(le.actionText||le.role)+'</div><div class="gp-chibi '+(he?"gp-praised":"")+'" style="animation-delay:'+(de*.2).toFixed(2)+'s">'+(he?As+'<span class="gp-sub-heart">\u2665</span>':"")+'<img src="'+ur+'" alt="sub" /></div></div>'}).join(""):"",Qa=!at&&!Xe&&!kt&&Ja.visible,vn=!at&&!Xe&&!kt&&Pe.status==="waiting_approval",lr=!!(Ve&&!at&&!Xe&&!kt&&!vn&&!Qa);Z.syncContext(E);let Ts=!Z.isOpen()&&(at&&ft||Xe||kt||za||Qa||vn||lr),pr=za&&!at&&!Xe&&!kt?Pe.praiseLine||"\u8F9B\u82E6\u5566\uFF5E\u6478\u6478\u5934\u5938\u5956\u55B5\u2726":vn?Pe.actionText||"\u23F3 \u6709\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85 Allow/Reject \u5BA1\u6279\u786E\u8BA4\u55B5\uFF01":Qa?Ja.text:lr?Ve.text:Xe&&E?.memory?.quip&&Math.random()<.35?E.memory.quip:Qe,Ls=!Qa&&typeof pr=="string"&&pr.indexOf("\u{1F4CA}")>=0?"token":vn||Ae==="tired"||Ae==="redhot"||Ae==="dizzy"||Pe.status==="error"?"warn":Xe||za||Qa||Ae==="pat"||Ae==="coaxed"||Ae==="praising"||Ae==="happy"?"praise":"soft";if(Ts){J();let le=h.style.display==="none",de=Mn(pr);h.style.display="",h.setAttribute("data-mood",Ls),l.getAttribute("data-raw-msg")!==de&&(l.setAttribute("data-raw-msg",de),l.innerHTML=Hi(de,{escHtml:Fe}),l.title=de);let he=lr&&Array.isArray(Ve?.chips)?Ve.chips:[];he.length?(ae.style.display="",ae.innerHTML=he.map(De=>'<button type="button" class="gp-chip" data-amb-id="'+Fe(Ve.id)+'" data-amb-label="'+Fe(De.label)+'" data-amb-intent="'+Fe(De.intent||De.label)+'">'+Fe(De.label)+"</button>").join(""),ae.querySelectorAll(".gp-chip").forEach(De=>{De.addEventListener("mousedown",Ht=>{Ht.stopPropagation()}),De.addEventListener("click",Ht=>{Ht.stopPropagation(),ge.unlock(),ge.play("CHIME"),De.disabled=!0,st({type:"ambientChip",utteranceId:De.getAttribute("data-amb-id")||"",chipLabel:De.getAttribute("data-amb-label")||"",chipIntent:De.getAttribute("data-amb-intent")||""})})})):(ae.style.display="none",ae.innerHTML=""),le&&(h.style.animation="none",h.offsetWidth,h.style.animation="")}else h.style.display="none",ae.style.display="none",ae.innerHTML="";let fi=JSON.stringify({subs:lt,isPraising:za,subSay:Ve?.subagentLine||"",skin:ht});fi!==Ee&&(Ee=fi,lt.length?(c.style.display="",c.innerHTML=Es):(c.style.display="none",c.innerHTML=""));let cr=!ne.staticFocusMode&&ne.typingSync!==!1&&Se<fn&&!(at&&ft)&&!Xe&&Je===0,en=cs(Ae,{isDragging:at&&ft&&fa<5,headpat:Xe,isTyping:cr,isWalking:Je!==0,hasOverrideSprite:!!bn,overrideSprite:bn});pe.setSkin(ht),!(at&&ft)&&f.style.display!==""&&(f.style.display="");let hi=ht+":"+bn;if(hi!==ye){let le=ye.split(":")[1]||"";ye=hi,f.src=yn;let de=he=>he==="idle.webp"||he==="idle-2.webp"||he==="idle-3.webp";!(at&&ft)&&le&&!(de(le)&&de(bn))&&(f.classList.remove("gp-state-settle"),requestAnimationFrame(()=>{n()&&!Ne.isDragging()&&f.classList.add("gp-state-settle")}))}f.classList.toggle("gp-sprite-fallback",ui);let Cs=!!yn&&(f.complete&&f.naturalWidth>0&&f.src===yn||We(yn));en&&pe.isReadyForMode(en)&&(ve=en);let ka=!en&&!Cs&&ve&&pe.isReadyForMode(ve)?ve:en,mi=cr?"coding":Ae;ka==="stretch"&&Mt.push("gp-stretch");let dr=!!(at&&ft||ka==="grab_nape"),gr=Oi(mi,{isDragging:dr,isTyping:cr,isWalking:Je!==0,headpat:Xe}),xn=dr||Je!==0||Xe,ma=gr==="coding"&&!xn;hn=ma;let _s=!!ka&&!ma&&pe.isReadyForMode(ka);pe.setMode(ma?null:ka,{activity:mi}),A.update({mode:ma?"none":gr,skin:ht,instantHide:xn,staticFocus:!!ne.staticFocusMode}),k.update({setting:ne.headAccessory||"auto",status:Pe.status||"idle",skin:ht,instantHide:xn||ma}),(ka==="working"||ka==="thinking"||gr!=="none")&&Mt.push("gp-focus-calm"),ma&&Mt.push("gp-has-bongo-sheet"),q.classList.toggle("is-active",ma),q.classList.toggle("is-static",!!ne.staticFocusMode),Qn.sync({el:q,skin:ht,staticFocus:!!ne.staticFocusMode||xn}),er.syncCodingActive(ma&&!ne.staticFocusMode),Gt>Se&&!dr&&Mt.push("gp-poke-jelly"),_s&&Mt.push("gp-has-mavatar"),d.className=Mt.join(" ");let Ma=le=>(ht!=="default"?r["skins/"+ht+"/"+le]:r[le])||"",lc=ki(Ma),$a=Mi(Ae,{headpat:Xe,dragging:at&&ft,overrideSprite:ha}),Ps=!1;if(at&&ft||(v.style.display=Ie>12?"none":"",v.style.transform="",v.style.opacity="",$.style.display!=="none"&&($.style.display="none")),Ps){f.style.display!=="none"&&(f.style.display="none"),g.style.display!==""&&(g.style.display=""),S!==ht&&(S=ht,b.src=Ma("live-tail.webp"),y.src=Ma("live-ear-l.webp"),s.src=Ma("live-ear-r.webp"),x.src=Ma("live-bangs.webp"),z="",U="");let le=oe&&$a.expr==="idle"?"blink":$a.expr,de=le==="idle",he=ht+":"+(de?"live-body.webp":"live-body-blank.webp");he!==z&&(z=he,m.src=Ma(de?"live-body.webp":"live-body-blank.webp"));let De=de?"":Ei(le),Ht=ht+":"+De;Ht!==U&&(U=Ht,De?(w.src=Ma(De),w.style.display="",x.style.display=""):(w.style.display="none",x.style.display="none")),g.setAttribute("data-expr",le),g.setAttribute("data-ear",$a.earMode),g.setAttribute("data-tail",$a.tailMode),g.style.transform=Math.abs($a.headTiltDeg)>.05?"rotate("+$a.headTiltDeg.toFixed(1)+"deg)":""}else g.style.display!=="none"&&(g.style.display="none");vt?(V.style.display="",V.textContent=vt):V.style.display="none",at&&ft||(d.style.transform="",d.style.transformOrigin=""),Pa++,xa=null}catch(ne){throw xa=String(ne&&ne.stack?ne.stack:ne),ne}},ai=function(){if(Va&&clearTimeout(Va),!n())return;let F=fs(E?.settings?.bubbleActivity||"normal");Va=setTimeout(()=>{if(!n()){wt();return}try{let ne=Date.now(),Le=E?.main||{},Se=E?.settings||{};if(Se.displayMode==="desktop")return;if(Se.staticFocusMode){Je!==0&&(Je=0,Me(!0));return}if(!(!Ga(ne)&&hs({isDragging:Ne.isDragging(),isDropping:Ca>ne,isSleeping:Le.status==="sleeping",isChatOpen:Z.isOpen(),isWaitingReply:Z.isWaiting(),isApprovalActive:Le.status==="waiting_approval",isAgentBusy:!!(Le.active&&Le.status!=="idle"&&Le.status!=="bored"),isContextMenuOpen:!1,isHiddenByBlacklist:!1,isSettingsOpen:Da()}))){Le.active&&Je!==0&&(Je=0,Me(!0));return}if(it>ne||ne<gt||Ie>28||Ce||ne-Vt<1e4)return;if(Math.random()<.25){Vt=ne;let lt=Math.max(40,(na?.clientWidth||500)-96),yt=ze>lt*.65?-1:ze<36?1:Math.random()<.5?-1:1;Je=yt,_e=yt>0;let ut=Math.round(32+Math.random()*68),Et=Math.max(18,Math.min(lt,ze+yt*ut)),Xe=ze-Et;ct&&(clearInterval(ct),ct=null),pt&&(clearTimeout(pt),pt=null),Me(!0),p.style.transition="transform 1.85s cubic-bezier(0.22, 1, 0.36, 1)",p.style.transform="translate3d("+Xe.toFixed(1)+"px,0,0)",ct=setInterval(()=>{if(!n()||Je===0||Ne.isDragging()){clearInterval(ct),ct=null;return}ra++,Me(!1)},240),pt=setTimeout(()=>{if(pt=null,ct&&(clearInterval(ct),ct=null),!n()){wt();return}!Ne.isDragging()&&Je!==0&&(ze=Et,p.classList.add("gp-no-trans"),p.style.transition="",p.style.transform="",p.offsetHeight,p.classList.remove("gp-no-trans")),Je=0,Me(!0)},1900)}else{Vt=ne;let lt=Se.tonePreset||"catgirl",yt=Wn[lt]||Wn.catgirl,ut=ms(yt,$e);$e={lastLine:ut.text,lastPose:ut.pose},xt(ut.pose||"happy",ut.text,5600,"\u266A")}}finally{ai()}},F)},Ra=function(){if(n()){C(!1);try{st({type:"pageTelemetry",...kr()})}catch{}}},ri=function(){n()&&(N&&clearTimeout(N),N=setTimeout(()=>{N=null,n()&&(!document.hidden&&!Ne.isDragging()&&g.style.display!=="none"&&g.getAttribute("data-expr")==="idle"&&(oe=!0,Me(!1),Q&&clearTimeout(Q),Q=setTimeout(()=>{Q=null,oe=!1,n()&&Me(!1)},150)),ri())},Si()))},ii=function(){n()&&(L&&clearTimeout(L),L=setTimeout(()=>{if(L=null,!!n()){if(!document.hidden&&!Ne.isDragging()&&g.style.display!=="none"&&g.getAttribute("data-ear")==="idle"){let F=Math.random()<.5?"lr-twitch-l":"lr-twitch-r";g.classList.remove("lr-twitch-l","lr-twitch-r"),g.offsetWidth,g.classList.add(F),I&&clearTimeout(I),I=setTimeout(()=>{I=null,g.classList.remove("lr-twitch-l","lr-twitch-r")},360)}ii()}},Ai()))},wt=function(){if(!oi){oi=!0;try{N&&clearTimeout(N)}catch{}try{Q&&clearTimeout(Q)}catch{}try{L&&clearTimeout(L)}catch{}try{I&&clearTimeout(I)}catch{}try{Va&&clearTimeout(Va)}catch{}try{T&&clearTimeout(T)}catch{}try{Ze&&clearTimeout(Ze)}catch{}try{ta&&clearTimeout(ta)}catch{}try{ot&&clearTimeout(ot)}catch{}try{aa&&clearTimeout(aa)}catch{}try{Wt&&clearTimeout(Wt)}catch{}try{Bt&&clearTimeout(Bt)}catch{}try{pt&&clearTimeout(pt)}catch{}try{ct&&clearInterval(ct)}catch{}try{clearInterval(ws)}catch{}try{clearInterval(ks)}catch{}try{clearInterval(Ms)}catch{}try{window.removeEventListener("focus",Ra)}catch{}try{window.removeEventListener("blur",Ra)}catch{}try{window.removeEventListener("popstate",mn)}catch{}try{window.removeEventListener("hashchange",mn)}catch{}try{window.removeEventListener("pointermove",be)}catch{}try{Fa&&clearTimeout(Fa)}catch{}try{er.stop()}catch{}try{P.destroy()}catch{}try{Z.destroy()}catch{}try{pe.destroy()}catch{}try{_.dispose()}catch{}try{Wa.destroy()}catch{}try{nt&&clearTimeout(nt)}catch{}try{Ne.cleanup()}catch{}try{Za&&clearTimeout(Za)}catch{}try{ni.disconnect()}catch{}try{qt&&qt.removeEventListener("input",tr,!0)}catch{}try{p.removeAttribute("data-gp-live"),p.remove()}catch{}if(n()){try{document.getElementById(ia)?.remove()}catch{}try{document.getElementById(_n)?.remove()}catch{}try{window.__geminiComposerPetInst===a&&(window.__geminiComposerPetInst=null)}catch{}try{window.__geminiComposerPet?.destroy===wt&&(window.__geminiComposerPet=null)}catch{}}}};if(window.__geminiComposerPet&&window.__geminiComposerPet.version===Vn&&(window.__geminiComposerPet.getDebugState?.()?.dockCount||0)>0)return window.__geminiComposerPet.setState(t),"already-mounted";try{window.__geminiComposerPet?.destroy?.()}catch{}try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(F=>{F.removeAttribute("data-gp-live"),F.remove()}),document.querySelectorAll("[data-gp-meter-live]").forEach(F=>F.remove())}catch{}let a="gp-"+Math.random().toString(36).slice(2)+"-"+Date.now();window.__geminiComposerPetInst=a;let n=()=>window.__geminiComposerPetInst===a,r=e||{},i=[];setTimeout(()=>{try{for(let F of Object.values(r)){let ne=new Image;ne.src=F,typeof ne.decode=="function"&&ne.decode().catch(()=>{}),i.push(ne)}}catch{}},80);let o=document.getElementById(_n);o||(o=document.createElement("style"),o.id=_n,document.head.appendChild(o)),o.textContent=Zi;let p=document.createElement("div");p.id="ag-gemini-pet-dock",p.setAttribute("data-ag-no-i18n",""),p.setAttribute("data-ag-owned","1"),p.setAttribute("data-gp-live","1"),p.setAttribute("data-gp-inst",a);let h=document.createElement("div");h.className="gp-toast",h.style.display="none",h.innerHTML='<div class="gp-toast-row"><span class="gp-toast-dot"></span><span class="gp-toast-txt"></span></div>';let l=h.querySelector(".gp-toast-txt"),u=document.createElement("div");u.className="gp-stage";let c=document.createElement("div");c.className="gp-chibis",c.style.display="none";let d=document.createElement("div");d.className="gp-main",d.title="\u6309\u4F4F\u62D6\u62FD(\u677E\u624B\u81EA\u7136\u4E0B\u843D \xB7 \u6447\u6643\u4F1A\u6655) \xB7 \u5355\u51FB\u8DA3\u5473\u52A8\u4F5C \xB7 \u53CC\u51FB\u6478\u5934 \xB7 \u53F3\u952E\u5207\u6362\u8DB4\u7740/\u7AD9\u7ACB";let v=document.createElement("div");v.className="gp-shadow";let f=document.createElement("img");f.alt="Gemini \u5A18";let g=document.createElement("div");g.className="lr-stage",g.style.display="none";let b=document.createElement("img");b.className="lr-tail";let y=document.createElement("img");y.className="lr-ear-l";let s=document.createElement("img");s.className="lr-ear-r";let m=document.createElement("img");m.className="lr-body",m.alt="Gemini \u5A18";let w=document.createElement("img");w.className="lr-expr",w.style.display="none";let x=document.createElement("img");x.className="lr-bangs",x.style.display="none",g.appendChild(b),g.appendChild(y),g.appendChild(s),g.appendChild(m),g.appendChild(w),g.appendChild(x);let S="",z="",U="",oe=!1,N=null,Q=null,L=null,I=null,$=document.createElement("div");$.className="gp-rig",$.style.display="none";let H=document.createElement("img");H.className="gp-rig-tail";let M=document.createElement("img");M.className="gp-rig-legl";let W=document.createElement("img");W.className="gp-rig-legr";let X=document.createElement("img");X.className="gp-rig-body",$.appendChild(H),$.appendChild(M),$.appendChild(W),$.appendChild(X);let O=no({onHop:()=>{ge.play("CHIME"),st({type:"interaction",kind:"props"}),xt("happy","\u50CF\u7D20\u5C0F\u4F19\u4F34\u548C\u5C0F\u4ED9\u4EBA\u638C\u4E5F\u5728\u8F93\u5165\u6846\u966A\u7740\u4E3B\u4EBA\u55B5\u2726",2400,"\u2726")}}),K=document.createElement("div");K.className="gp-sentinel-slot",K.style.display="none";let G=document.createElement("div");G.className="gp-stack",G.style.display="none";let E=t,Z=bo({getState:()=>E,sendCmd:F=>st(F),isAlive:n,ignoreOutsideEls:[h],onOpenChange(F){F?(ge.unlock(),J()):Z.isWaiting()||Qr("","",0),Me(!0)},onBeforeSend(){ge.unlock(),Je!==0&&(ct&&(clearInterval(ct),ct=null),pt&&(clearTimeout(pt),pt=null),Je=0,p.style.transition="",p.style.transform=""),Bt&&(clearTimeout(Bt),Bt=null),Dt="",La="",da=0},onMoodState:(F,ne,Le)=>Qr(F,ne,Le),onSound:F=>ge.play(F),onRender:F=>Me(F)}),V=document.createElement("span");V.className="gp-fx",V.style.display="none";let ae=document.createElement("div");ae.className="gp-chips",ae.style.display="none",h.appendChild(ae);let se=!1,ce="",j="",T=null,_=vo({autoHideMs:7e3,storage:typeof window<"u"?window.sessionStorage:null,onChange:()=>{n()&&Me(!0)}});h.addEventListener("mouseenter",()=>{se=!0,_.setHover(!0)}),h.addEventListener("mouseleave",()=>{se=!1,_.setHover(!1)}),d.appendChild(v),d.appendChild(f),d.appendChild(g),d.appendChild($);let B=document.createElement("canvas");B.className="gp-mavatar-canvas",B.setAttribute("aria-hidden","true");let R=document.createElement("canvas");R.className="gp-mavatar-canvas gp-mavatar-grab",R.setAttribute("data-variant","grab_nape"),R.setAttribute("aria-hidden","true");let q=document.createElement("div");q.className="gp-bongo-sheet",q.setAttribute("aria-hidden","true");let A=Bi({surface:"composer"}),k=Ni({surface:"composer"}),te="",P=Vi({dock:p,sendCmd:st,esc:Fe,getConversationId:Y});d.appendChild(B),d.appendChild(R),d.appendChild(q),d.appendChild(A.el),d.appendChild(k.el),d.appendChild(V);let ee="http://127.0.0.1:47921";for(let F of Object.values(r)){let ne=String(F||"").match(/^(https?:\/\/127\.0\.0\.1:\d+)\//);if(ne){ee=ne[1];break}}let ie=F=>{let ne=String(F||"").endsWith("-grab-nape")?"__mavatar/default-grab-nape":"__mavatar/default",Le=r["__mavatar/"+F]||r[ne]||"";if(!Le)return null;let Se=atob(Le),Pe=new Uint8Array(Se.length);for(let lt=0;lt<Se.length;lt++)Pe[lt]=Se.charCodeAt(lt);return Pe},pe=ds({canvas:B,grabCanvas:R,mavatarBaseUrl:ee+"/mavatar",resolveMavatarBytes:ie,initialSkin:t?.settings?.skin||"default",onReady:()=>{n()&&Me(!0)},onFallback:()=>{n()&&Me(!0)}}),be=F=>{if(!n()||!B.isConnected)return;let ne=B.getBoundingClientRect();if(!ne.width||!ne.height)return;let Le=ne.left+ne.width*.5,Se=ne.top+ne.height*.42,Pe=Math.max(-1,Math.min(1,(F.clientX-Le)/260)),lt=Math.max(-1,Math.min(1,(F.clientY-Se)/220));pe.setPointer(Pe,lt)};window.addEventListener("pointermove",be,{passive:!0}),u.appendChild(c),u.appendChild(O),u.appendChild(d),p.appendChild(K),p.appendChild(G),p.appendChild(Z.el),p.appendChild(Z.fabEl),p.appendChild(h),p.appendChild(u);let ye="",xe=new Set,ve="idle",Ee="",re="",ue="",Te=!1,ke=0,je="",He=0,Be="";try{let F=window.sessionStorage?.getItem("gp_seen_compaction_key")||"";F&&(je=F,Be=F)}catch{}let tt=!1,nt=null,At=!1;p.addEventListener("mouseenter",()=>{At=!0,E?.sentinel?.context?.state==="AMNESIA_WINDOW"&&Me(!1)}),p.addEventListener("mouseleave",()=>{At=!1,E?.sentinel?.context?.state==="AMNESIA_WINDOW"&&Me(!1)});let rt=new Map,Nt=xo(),ge=gs({isEnabled:()=>E?.settings?.soundEnabled!==!1}),$e={lastLine:"",lastPose:""},it=0,ot=null,dt=!1,ze=54,Ie=0,Ce="",Ye="",ya="",ca="",gt=0,ta=null,Dt="",La="",da=0,Bt=null,Je=0,Ca=0,aa=null,Gt=0,Wt=null,va=!1,_e=!1,_a="",Pa=0,xa=null,na=null,qt=null,wa=[],Vt=Date.now(),ra=0,D=600,fe="",we=0,Ze=null,pt=null,ct=null,_t=null,Zn=null,Kn=!1,Kr=0,Ne=null,fn=0,Fa=null,Qn=_i({baseUrl:ee+"/sprites",cacheBust:"bongo-v2"}),hn=!1,er=Pi({isActive:()=>!!(n()&&E?.settings?.displayMode!=="desktop"&&!E?.settings?.staticFocusMode&&!Ne?.isDragging()),onTap:(F,ne,Le)=>{hn||A.tapPaw(Le),Qn.tapForHand(Le)},onRest:()=>{hn||A.setRest(),Qn.rest()},onSpark:F=>{hn||A.spawnSpark(F)}}),Oa=null;h.addEventListener("mousedown",F=>{F.stopPropagation(),Oa={x:F.clientX,y:F.clientY}}),h.addEventListener("click",F=>{if(F.stopPropagation(),Ne.isDragging()||E?.main?.status==="waiting_approval")return;if(Oa&&Math.hypot(F.clientX-Oa.x,F.clientY-Oa.y)>=5){Oa=null;return}if(Oa=null,_.isActive()&&!E?.subagents?.length&&E?.main?.status==="celebrating"){_.dismiss();return}let ne=String(l.getAttribute("data-raw-msg")||"").trim();Z.isOpen()?Z.close():Z.open({seedLine:ne})}),Ne=so({dock:p,mainEl:d,mainImgEl:f,liveRigEl:g,shadowEl:v,rigEl:$,rigTailEl:H,rigLegLEl:M,rigLegREl:W,rigBodyEl:X,toastEl:h,toastTxtEl:l,fxEl:V,sprites:r,getState:()=>E,isAlive:n,getCustomRight:()=>ze,setCustomRight:F=>{ze=F},getCustomLift:()=>Ie,setCustomLift:F=>{Ie=F},getManualPose:()=>Ce,setManualPose:F=>{Ce=F},getFlipLeft:()=>_e,setFlipLeft:F=>{_e=F},setWalkingDir:F=>{Je=F},getCurrentAnchor:()=>na,setLastActivityAt:F=>{Vt=F},getLastMainFile:()=>ye,setLastMainFile:F=>{ye=F},getQuotaInfo:()=>_t,render:F=>Me(F),setTempReaction:xt,triggerHeadpat:bs,onSound:F=>ge.play(F),onInteraction:(F,ne)=>st({type:"interaction",kind:F,detail:ne}),onAmbientPoke:F=>st({type:"ambientPoke",kind:F}),onPokeEffect:()=>ei(!0),onDragMotion:F=>pe.setDragMotion(F),isAiActive:()=>Ga(),onLandBounce:F=>{va=!0,ge.play("BOING"),aa&&(clearTimeout(aa),aa=null),Ca=Date.now()+F,Me(!0),aa=setTimeout(()=>{aa=null,Ca=0,n()&&Me(!0)},F+20)}});let Wa=yo({findAnchor:yr,isConnected:()=>p.isConnected,mountToAnchor:ys,debounceMs:120}),ga=null;ga=go({getState:()=>E,sendCmd:st,getQuotaThreshold:ti,getQuotaInfo:()=>_t,reEvaluateQuota:()=>{Kn=!1,Zn&&ar(Zn)},getManualPose:()=>Ce,setManualPose:F=>{Ce=F,Ie=0},resetPetPosition:()=>{ze=54,Ie=0,Ce="",Ye="",gt=0},onPersonaPreview:F=>{let ne=ji(F);xt("happy",ne.text,3400,""),Yi(d,ne.fx)},render:F=>Me(F)});let ws=setInterval(()=>{if(!n()){wt();return}if((E?.settings||{}).displayMode==="desktop"||Ne.isDragging()||Ga()||Z.isOpen()||it>Date.now()||Date.now()<gt||Ce)return;((E?.main?.status||"idle")==="idle"||Je!==0)&&(ra++,Me(!1))},850),Va=null;ai();let Za=null,ni=new MutationObserver(()=>{if(!n()){wt();return}p.isConnected||Wa.scheduleProbe("dom_mutation"),!Za&&(Za=setTimeout(()=>{if(Za=null,!n()){wt();return}Jr(),!p.isConnected&&Wa.probe("dom_mutation")&&Me(!0),!Ne.isDragging()&&Da()&&ga.ensureSettingsMounted()},120))});ni.observe(document.body,{childList:!0,subtree:!0});async function nr(){let F=await Qi();F&&ar(F)}let ks=setInterval(()=>{if(!n()){wt();return}nr()},15e3);setTimeout(()=>{if(!n()){wt();return}nr()},1500);let mn=()=>{n()&&C(!1)},Ms=setInterval(Ra,2500);window.addEventListener("focus",Ra),window.addEventListener("blur",Ra),window.addEventListener("popstate",mn),window.addEventListener("hashchange",mn),setTimeout(Ra,600),ri(),ii();let oi=!1,si=0,li=0;return window.__geminiComposerPet={version:Vn,setState(F){if(!n()){wt();return}if(Ne.isDragging()){E=F;return}E=F,F?.meter&&P.update(F.meter);let ne=Date.now();F?.visionResult?.ts&&F.visionResult.ts!==si?(si=F.visionResult.ts,xt("vision",F.visionResult.text,8e3,"\u{1F440}")):F?.energy?.breakDue&&ne-li>6e5?(li=ne,xt("pomodoro","\u4E3B\u4EBA\u5DF2\u7ECF\u8FDE\u7EED\u4E13\u6CE8 "+F.energy.workMinutes+" \u5206\u949F\u5566\uFF0C\u8D77\u8EAB\u559D\u53E3\u6C34\u4F38\u4E2A\u61D2\u8170\u55B5\u{1F4A7}",7500,"\u{1F4A7}")):Me(!1),Da()&&ga.ensureSettingsMounted()},setPose(F){return Ce=F||"",Ie=0,Me(!0),Ce},playAction(F){return F==="drink"?xt("drink","\u5428\u5428\u5428\uFF5E\u8865\u6EE1\u80FD\u91CF\u7EE7\u7EED\u5E72\u6D3B\uFF01",3200,"\u{1F4A7}"):F==="stretch"?xt("stretch","\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726"):F==="dizzy"?xt("dizzy","\u55B5\u545C\u545C\u2026\u6655\u5934\u8F6C\u5411\u4E86 >_<",3600,"\u{1F4AB}"):F==="loaf"?(Ce="loaf",Ie=0,Ye="",gt=0,Me(!0)):F==="stand"&&(ze=54,Ce="",Ie=0,Ye="",gt=0,Ne.setShakeScore(0),p.style.transform="",p.style.transition="",Me(!0)),!0},mountSettings(){return ga.ensureSettingsMounted()},checkQuota(F){return F?ar(F):nr().then(()=>_t)},onChatEvent(F){!n()||!F||typeof F!="object"||P.handleEvent(F)||ga?.handleEvent?.(F)||Z.handleEvent(F)},getTelemetry(){return kr()},tryClickApproval(F,ne="approval"){return to(F,ne)},focusConfirmation(F="plan_review"){return ao(F)},getDebugState(){return{version:Vn,spriteCount:Object.keys(r).length,dockCount:document.querySelectorAll("#ag-gemini-pet-dock").length,customRightPx:ze,customLiftPx:Ie,manualPose:Ce,tempMood:Ye,shakeScore:Ne.getShakeScore(),dragging:Ne.isDragging(),renderCount:Pa,lastRenderError:xa,mavatarReady:pe.isReady(),mavatarError:pe.getLastError(),quotaInfo:_t,sentinel:Wa.getSnapshot()}},destroy:wt},t?.meter&&P.update(t.meter),C(!0),Me(!0),Da()&&ga.ensureSettingsMounted(),"mounted"}catch(a){try{destroySelf()}catch{}return"err:"+String(a&&a.stack?a.stack:a)}}if(typeof window<"u"&&window.__GP_BOOT_STATE__){let e=ic(window.__GP_BOOT_SPRITES__,window.__GP_BOOT_STATE__);window.__GP_BOOT_RESULT__=e}})();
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
