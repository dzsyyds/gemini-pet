(()=>{function Fe(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Fn(e){return String(e||"").replace(/\s*✦+/g,"").trim()}var Ci={idle:"\u5F85\u673A\u6478\u9C7C",bored:"\u65E0\u804A\u6643\u60A0",sleeping:"\u6253\u76F9\u4F11\u7720",thinking:"\u601D\u8003\u89C4\u5212",reading:"\u9605\u8BFB\u8D44\u6599",writing:"\u7F16\u5199\u4EE3\u7801",coding:"\u7F16\u5199\u4EE3\u7801",working:"\u7F16\u5199\u4EE3\u7801",terminal:"\u8FD0\u884C\u7EC8\u7AEF",searching:"\u8054\u7F51\u68C0\u7D22",browser:"\u64CD\u63A7\u7F51\u9875",delegating:"\u6307\u6325\u5B50\u4EE3\u7406",celebrating:"\u5E86\u795D\u80DC\u5229",praising:"\u6478\u5934\u5938\u5938",praised:"\u88AB\u6478\u5934\u4E2D",waiting:"\u7B49\u4F60\u56DE\u5E94",waiting_approval:"\u7B49\u5F85\u5BA1\u6279",error:"\u9047\u5230\u5F02\u5E38",loaf:"\u8DB4\u7740\u5C0F\u61A9",floating:"\u53CD\u91CD\u529B\u6D6E\u7A7A",drink:"\u559D\u6C34\u5145\u80FD",stretch:"\u4F38\u61D2\u8170\u4E2D",tired:"\u7535\u91CF\u544A\u6025",happy:"\u5F00\u5FC3\u96C0\u8DC3",proud:"\u5F97\u610F\u6D0B\u6D0B",puffed:"\u9F13\u8138\u50B2\u5A07",coaxed:"\u987A\u6BDB\u54C4\u597D",yawn:"\u72AF\u56F0\u6253\u54C8\u6B20",surprised:"\u5413\u4E86\u4E00\u8DF3",dizzy:"\u6655\u5934\u8F6C\u5411",redhot:"\u70B8\u6BDB\u7EA2\u6E29",forgiven:"\u52C9\u5F3A\u539F\u8C05",sulk:"\u59D4\u5C48\u6487\u5634",listening:"\u8BA4\u771F\u8046\u542C",vision:"\u770B\u5C4F\u5E55\u4E2D",pomodoro:"\u559D\u8336\u4F11\u606F"},Tr={idle:"idle.webp",bored:"hum.webp",sleeping:"sleeping.webp",thinking:"thinking.webp",reading:"reading.webp",writing:"writing.webp",coding:"writing.webp",working:"writing.webp",terminal:"running.webp",searching:"searching.webp",browser:"searching.webp",delegating:"delegating.webp",celebrating:"celebrate-confetti.webp",praising:"happy.webp",waiting:"asking.webp",waiting_approval:"approval-wave.webp",error:"oops.webp",loaf:"loaf.webp",floating:"float.webp",tired:"tired.webp",drink:"drink.webp",stretch:"stretch.webp",yawn:"yawn.webp",puffed:"puffed.webp",coaxed:"coaxed.webp",proud:"proud.webp",happy:"happy.webp",listening:"listening.webp",surprised:"surprised.webp",dizzy:"dizzy.webp",redhot:"redhot.webp",forgiven:"forgiven.webp",sulk:"sulk.webp",vision:"vision-peek.webp",pomodoro:"pomodoro-tea.webp",pat:"pat.webp",compact:"compact.webp",grab_nape:"grab-nape-squint.webp",dangle1:"dangle-1.webp",dangle2:"dangle-2.webp"};var Pi=`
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
`;function Lr(e,{includeParent:t=!1}={}){let a=String(e||"").trim();if(!a)return"";let n=a.includes("\\")?"\\":"/",r=a.split(/[\\/]+/).filter(Boolean);return r.length===0?a:!t||r.length===1?r[r.length-1]:`${r[r.length-2]}${n}${r[r.length-1]}`}var Oi=8e3;function Rn(e){if(!e||e.state!=="AMNESIA_WINDOW")return"";let t=Number(e.lastCompactionAt||0);if(t>0)return`ts:${t}`;let a=Array.isArray(e.anchors)?e.anchors.slice(0,3).join(","):"";return a?`anc:${a}`:"amnesia:1"}function zn(e,t={}){let a=e||{},n=a.sentinel?.loop||{},r=a.sentinel?.context||{},i=a.duty||{},l=(a.settings||{}).compactNotify!==!1,d=String(a.main?.status||""),p=d==="idle"||d==="sleeping"||d==="bored",h=Number(r.lastCompactionAt||0),u=Rn(r),f=!!(t.dismissedCompactionAt&&h&&t.dismissedCompactionAt===h),v=!!(t.dismissedCompactionKey&&u&&t.dismissedCompactionKey===u),c=f||v,m=!!t.amnesiaUiExpired,b=!!t.hovered,g=r.state==="HEAVY"||r.state==="FATIGUED",s=l&&r.state==="AMNESIA_WINDOW"&&!c&&!m&&(b||!p),y=Array.isArray(r.anchors)?r.anchors.slice(0,3):[],w=n.state==="ALERT",x=i.state==="DEBRIEF_READY"&&!!i.say,S=Array.isArray(i.timeline)?i.timeline.slice(0,8):[];return{showSweat:g,showAmnesia:s,lastCompactionAt:h,anchors:y,showLoopAlert:w,loopDiagnosis:String(n.diagnosis||n.say||"\u68C0\u6D4B\u5230\u91CD\u590D\u62A5\u9519\u6253\u8F6C"),loopTarget:String(n.target||""),showDebrief:x,debriefSay:String(i.say||""),debriefSeverity:String(i.severity||"info"),timeline:S,digest:[g?1:0,s?1:0,y.join(","),w?n.digest||"1":"0",x?i.digest||i.say:"0"].join("|")}}function Fi({surface:e="desktop",state:t,badgeOpts:a}={}){let n=zn(t,a);if(!n.showSweat&&!n.showAmnesia&&!n.showLoopAlert)return"";let r=['<div class="gp-sentinel-row" data-surface="'+Fe(e)+'">'];if(n.showSweat&&r.push('<span class="gp-sentinel-sweat" aria-hidden="true"><span class="gp-sentinel-dot"></span><span>\u4E0A\u4E0B\u6587\u504F\u91CD</span></span>'),n.showAmnesia){let i=new Map;for(let l of n.anchors){let d=Lr(l);i.set(d,(i.get(d)||0)+1)}let o=n.anchors.map(l=>{let d=Lr(l),p=Lr(l,{includeParent:(i.get(d)||0)>1});return'<button type="button" class="gp-sentinel-btn" data-gp-anchor-copy="'+Fe(l)+'" title="'+Fe(l)+'">'+Fe(p)+"</button>"}).join("");r.push('<div class="gp-sentinel-pill amnesia" data-gp-sentinel="amnesia"><div class="gp-sentinel-head"><span class="gp-sentinel-dot is-warn" aria-hidden="true"></span><span class="gp-sentinel-title">\u521A\u538B\u7F29\u8FC7</span><button type="button" class="gp-sentinel-close" data-gp-amnesia-close="1" title="\u5173\u95ED\u63D0\u793A" aria-label="\u5173\u95ED">\xD7</button></div>'+(o?'<div class="gp-sentinel-anchors">'+o+"</div>":"")+"</div>")}return n.showLoopAlert&&r.push('<div class="gp-sentinel-pill alert" data-gp-sentinel="loop"><span class="gp-sentinel-dot is-alert" aria-hidden="true"></span><span>'+Fe(n.loopDiagnosis.slice(0,32))+'</span><button type="button" class="gp-sentinel-btn" data-gp-sentinel-copy="'+Fe(n.loopDiagnosis)+'">\u590D\u5236</button><button type="button" class="gp-sentinel-btn" data-gp-sentinel-snooze="1">\u7A0D\u540E</button></div>'),r.push("</div>"),r.join("")}function Ri({surface:e="desktop",state:t,expanded:a=!1}={}){let n=zn(t);if(!n.showDebrief)return"";let r=a&&n.timeline.length?'<ul class="gp-debrief-tl">'+n.timeline.map(o=>"<li>"+Fe(o.text||o.type||"")+"</li>").join("")+"</ul>":"",i=n.timeline.length?'<button type="button" class="gp-sentinel-btn" data-gp-duty-toggle="1">'+(a?"\u6536\u8D77\u6D41\u6C34":"\u5C55\u5F00\u6D41\u6C34("+n.timeline.length+")")+"</button>":"";return'<div class="gp-debrief-card" data-surface="'+Fe(e)+'" data-sev="'+Fe(n.debriefSeverity)+'"><div class="gp-debrief-head"><span class="gp-sentinel-dot is-accent" aria-hidden="true"></span><span>\u79BB\u5EA7\u4EA4\u63A5\u73ED</span></div><div>'+Fe(n.debriefSay)+'</div><div class="gp-debrief-actions">'+i+'<button type="button" class="gp-sentinel-btn" data-gp-duty-ack="1">\u77E5\u9053\u4E86</button></div>'+r+"</div>"}var sl=Object.freeze(["live-tail.webp","live-ear-l.webp","live-ear-r.webp","live-body.webp","live-body-blank.webp","live-bangs.webp"]),Gc=Object.freeze(["idle","blink","happy","squint","thinking","sleeping","surprised"]),_r=Object.freeze({earL:"26.7% 18.4%",earR:"63.6% 15.0%",tail:"71.3% 78.4%"});function zi(e){return typeof e!="function"?!1:sl.every(t=>!!e(t))}function Bi(e="idle",t={}){let a=String(e||"idle").toLowerCase(),{headpat:n=!1,peeking:r=!1,dragging:i=!1,overrideSprite:o=""}=t;return i?{expr:"squint",earMode:"airplane",tailMode:"rest",headTiltDeg:0,useSingleFallback:!0}:r||o==="edge_right_peek.webp"||o==="edge_left_peek.webp"?{expr:"idle",earMode:"idle",tailMode:"idle",headTiltDeg:0,useSingleFallback:!0}:a==="loaf"||o==="loaf.webp"||o==="chibi/f19.webp"?{expr:"idle",earMode:"idle",tailMode:"rest",headTiltDeg:0,useSingleFallback:!0}:n||a==="pat"?{expr:"squint",earMode:"perk",tailMode:"wag",headTiltDeg:1.5,useSingleFallback:!1}:a==="thinking"||a==="planning"||a==="reading"||a==="writing"||a==="coding"||a==="searching"||a==="running"||a==="delegating"||a==="terminal"||a==="vision"?{expr:"thinking",earMode:"think",tailMode:"think",headTiltDeg:-2.4,useSingleFallback:!1}:a==="happy"||a==="celebrating"||a==="proud"||a==="praising"||a==="coaxed"||a==="forgiven"||a==="drink"||a==="stretch"?{expr:"happy",earMode:"perk",tailMode:"wag",headTiltDeg:0,useSingleFallback:!1}:a==="sleeping"||a==="tired"||a==="yawn"?{expr:"sleeping",earMode:"rest",tailMode:"rest",headTiltDeg:2,useSingleFallback:!1}:a==="surprised"||a==="waiting_approval"||a==="asking"||a==="oops"?{expr:"surprised",earMode:"perk",tailMode:"alert",headTiltDeg:0,useSingleFallback:!1}:a==="dizzy"||a==="redhot"||a==="puffed"||a==="sulk"||a==="error"?{expr:"squint",earMode:"airplane",tailMode:"alert",headTiltDeg:0,useSingleFallback:!1}:a==="floating"||a==="float"?{expr:"happy",earMode:"perk",tailMode:"idle",headTiltDeg:0,useSingleFallback:!1}:{expr:"idle",earMode:"idle",tailMode:"idle",headTiltDeg:0,useSingleFallback:!1}}function $i(e=Math.random){let t=Math.max(0,Math.min(1,Number(e())||0));return Math.round(3500+t*2e3)}function Ii(e=Math.random){let t=Math.max(0,Math.min(1,Number(e())||0));return Math.round(4800+t*4200)}function Ni(e){return!e||e==="idle"?"":`live-expr-${e}.webp`}var Di=`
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
  transform-origin: ${_r.tail};
  transition: transform 220ms ease-out;
}
.lr-ear-l {
  z-index: 2;
  transform-origin: ${_r.earL};
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
}
.lr-ear-r {
  z-index: 2;
  transform-origin: ${_r.earR};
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
`;var Ft=Object.freeze({breathPeriodSec:3.8,tapPressPx:3.5,tapDurationMs:115,restReturnMs:220,userInputMinGapMs:70,burstMinTaps:2,burstMaxTaps:4,tapStepMinMs:135,tapStepMaxMs:195,pauseMinMs:1200,pauseMaxMs:2400,sparkProbability:.45});function ll(e=Math.random){let t=Ft.burstMaxTaps-Ft.burstMinTaps+1,a=Math.max(0,Math.min(.999999,Number(e())||0));return Ft.burstMinTaps+Math.floor(a*t)}function pl(e=Math.random){let t=Math.max(0,Math.min(1,Number(e())||0));return Math.round(Ft.pauseMinMs+t*(Ft.pauseMaxMs-Ft.pauseMinMs))}function cl(e=Math.random){let t=Math.max(0,Math.min(1,Number(e())||0));return Math.round(Ft.tapStepMinMs+t*(Ft.tapStepMaxMs-Ft.tapStepMinMs))}function qi(e,t){e&&(e.classList.remove(t),e.offsetWidth,e.classList.add(t))}function ji(e,{sparkClass:t="gp-prop-spark",hand:a="",symbols:n=["\u2726","+"],rng:r=Math.random}={}){if(!e||typeof document>"u"||e.querySelectorAll("."+t).length>=2)return null;let i=document.createElement("span");i.className=t,i.setAttribute("aria-hidden","true");let o=Number(r())||0,l=Number(r())||0,d=Math.round((o-.5)*12),h=Math.round((a==="left"?-14:a==="right"?14:0)+(l-.5)*10);return i.style.setProperty("--sp-dx",`${d}px`),i.style.left=`calc(50% + ${h}px)`,i.textContent=n[Math.floor((Number(r())||0)*n.length)%n.length]||"\u2726",e.appendChild(i),setTimeout(()=>{try{i.remove()}catch{}},850),i}var gn="typing-bongo-sheet.webp",Bn="typing-bongo.webp";function Da(e,t){let a=String(t||"").trim();return!a||!e||/^data:/i.test(e)?e:`${e}${e.includes("?")?"&":"?"}v=${encodeURIComponent(a)}`}function dl(e,{baseUrl:t="/sprites",cacheBust:a=""}={}){let n=String(e||"").trim();if(!n)return Da(`${t}/${gn}`,a);if(n.includes(gn))return Da(n,a);if(n.includes(Bn))return Da(n.replace(Bn,gn),a);if(/^(?:https?:|\/|data:)/i.test(n))return Da(n,a);let r=n.toLowerCase(),i=r==="default"?`${t}/${gn}`:`${t}/skins/${encodeURIComponent(r)}/${gn}`;return Da(i,a)}function gl(e="default",{baseUrl:t="/sprites",cacheBust:a=""}={}){let n=String(e||"default").trim().toLowerCase(),r=n==="default"?`${t}/${Bn}`:`${t}/skins/${encodeURIComponent(n)}/${Bn}`;return Da(r,a)}function Hi({baseUrl:e="/sprites",cacheBust:t="",imageFactory:a=()=>typeof Image<"u"?new Image:null,onReadyChange:n=null}={}){let r=new Set,i=new Set,o=new Map,l="default",d=0,p=null;function h(y=l){return dl(y,{baseUrl:e,cacheBust:t})}function u(y=l){return gl(y,{baseUrl:e,cacheBust:t})}function f(y=p){if(!y||!y.style)return!1;let w=h(l);if(r.has(w)&&!i.has(w))return y.style.backgroundImage=`url("${w}")`,y.style.backgroundSize="200% 100%",y.style.backgroundRepeat="no-repeat",y.style.backgroundPosition=d===1?"100% 0%":"0% 0%",y.dataset&&(y.dataset.bongoSheet="ready",y.dataset.bongoFrame=String(d)),!0;let S=u(l);return y.style.backgroundImage=`url("${S}")`,y.style.backgroundSize="100% 100%",y.style.backgroundRepeat="no-repeat",y.style.backgroundPosition="0% 0%",y.dataset&&(y.dataset.bongoSheet=i.has(w)?"fallback":"loading",y.dataset.bongoFrame="0"),!1}function v(y="default"){let w=h(y);if(r.has(w))return!0;if(i.has(w)||o.has(w))return!1;let x=a();if(!x)return!1;let S=()=>{o.delete(w),r.add(w),p&&f(p),typeof n=="function"&&n(y,!0)},$=()=>{o.delete(w),i.add(w),p&&f(p),typeof n=="function"&&n(y,!1)};return x.onload=()=>{typeof x.decode=="function"?x.decode().then(S,S):S()},x.onerror=$,o.set(w,x),x.src=w,!1}function c({el:y=null,skin:w="default",staticFocus:x=!1}={}){return y&&(p=y),l=String(w||"default").toLowerCase(),v(l),x&&(d=0),f(p)}function m(y){return d=y===1?1:0,f(p),d}function b(y){return m(y==="left"?1:0)}function g(){return m(0)}function s(){let y=h(l);return{skin:l,frame:d,sheetUrl:y,ready:r.has(y),failed:i.has(y)}}return{preload:v,sync:c,setFrame:m,tapForHand:b,rest:g,getState:s}}function Yi({onTap:e=()=>{},onRest:t=null,onSpark:a=null,isActive:n=()=>!0,rng:r=Math.random,now:i=()=>Date.now(),setTimer:o=(d,p)=>setTimeout(d,p),clearTimer:l=d=>clearTimeout(d)}={}){let d=!1,p=!1,h=0,u=-1/0,f="left",v=!0,c=null,m=null,b=null;function g(){c!==null&&(l(c),c=null)}function s(){m!==null&&(l(m),m=null)}function y(){b!==null&&(l(b),b=null)}function w(){y(),v=!1,b=o(()=>{b=null,v=!0,typeof t=="function"&&t()},Ft.restReturnMs)}function x(){let L=f;return f=L==="left"?"right":"left",L}function S(){if(s(),!d||!n())return;let L=Math.max(120,h-i());m=o(()=>{m=null,d&&n()&&$("ai")},L)}function $(L="ai"){if(!n()&&L==="ai")return!1;let W=i();if(p||W<h)return!1;p=!0;let Y=ll(r),I=0,X=()=>{if(c=null,!n()&&L==="ai"){p=!1;return}I+=1;let V=x();e(I,Y,V),I===1&&typeof a=="function"&&(Number(r())||0)<Ft.sparkProbability&&a(V),w(),I<Y?c=o(X,cl(r)):(p=!1,h=i()+pl(r),d&&S())};return X(),!0}function G(){if(!n())return!1;let L=i();if(L-u<Ft.userInputMinGapMs)return!1;u=L,g(),p=!1;let W=x();return e(1,1,W),typeof a=="function"&&(Number(r())||0)<Ft.sparkProbability&&a(W),w(),h=Math.max(h,L+Ft.pauseMinMs),d&&S(),!0}function se(L){let W=!!L;if(W===d)return;if(d=W,!d){g(),s(),y(),p=!1,v=!0,typeof t=="function"&&t();return}let Y=i();!p&&Y>=h?$("ai"):p||S()}function B(){d=!1,p=!1,v=!0,g(),s(),y(),typeof t=="function"&&t()}function te(){return{codingActive:d,burstInFlight:p,resting:v,nextHand:f,pauseRemainingMs:Math.max(0,h-i())}}return{syncCodingActive:se,notifyInput:G,triggerBurst:$,stop:B,getDebugState:te}}var Ui=Object.freeze({default:Object.freeze({accent:"#8FA2FF",accent2:"#F2D07A",glow:"rgba(143, 162, 255, 0.34)",glowSoft:"rgba(242, 208, 122, 0.16)",cuff:"#37477A",cuffTrim:"#F2D07A",paw:"#FFF0E8",pawShade:"#F0D5C8",deckTop:"#242A3E",deckBase:"#141826"}),sakura:Object.freeze({accent:"#FF9EBB",accent2:"#FFD9E8",glow:"rgba(255, 158, 187, 0.36)",glowSoft:"rgba(255, 217, 232, 0.18)",cuff:"#7C3854",cuffTrim:"#FFD1E3",paw:"#FFF2EE",pawShade:"#F2D5D4",deckTop:"#30222E",deckBase:"#1B131C"}),cyber:Object.freeze({accent:"#5EEAD4",accent2:"#38BDF8",glow:"rgba(94, 234, 212, 0.35)",glowSoft:"rgba(56, 189, 248, 0.18)",cuff:"#15434E",cuffTrim:"#5EEAD4",paw:"#FFF1EC",pawShade:"#E9D5D0",deckTop:"#162834",deckBase:"#0C1720"}),moonlight:Object.freeze({accent:"#E2E8F0",accent2:"#E8C987",glow:"rgba(226, 232, 240, 0.34)",glowSoft:"rgba(232, 201, 135, 0.18)",cuff:"#475066",cuffTrim:"#E8C987",paw:"#FFF3EE",pawShade:"#EBD9D3",deckTop:"#272B36",deckBase:"#161922"})});function ul(e){let t=String(e||"default").toLowerCase();return Ui[t]||Ui.default}function Xi(e,{isDragging:t=!1,isTyping:a=!1,isPeeking:n=!1,isWalking:r=!1,headpat:i=!1}={}){if(t||n||r||i)return"none";if(a)return"coding";let o=String(e||"idle").toLowerCase();return o==="writing"||o==="coding"||o==="working"?"coding":o==="reading"||o==="searching"||o==="browser"?"reading":o==="thinking"||o==="planning"?"thinking":"none"}var Gi=`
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
@keyframes gpThinkBubbleFloat {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50% { transform: translate3d(0, -2px, 0); }
}
@keyframes gpThinkDotPulse {
  0%, 80%, 100% { opacity: 0.32; transform: scale(0.8); }
  40% { opacity: 1; transform: scale(1.1); }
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
.gp-work-prop .gp-prop-reading,
.gp-work-prop .gp-prop-thinking {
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
.gp-work-prop[data-mode="thinking"] {
  left: auto;
  right: -4px;
  top: 2px;
  bottom: auto;
  width: 44px;
  height: 34px;
  transform: translate3d(0, 4px, 0);
}
.gp-work-prop[data-mode="thinking"].is-visible {
  transform: translate3d(0, 0, 0);
}
.gp-work-prop[data-mode="thinking"].is-instant-hide {
  transform: translate3d(0, 0, 0) !important;
}
.gp-work-prop[data-surface="composer"][data-mode="thinking"] {
  left: auto;
  right: -12px;
  top: -4px;
  bottom: auto;
  width: 28px;
  height: 22px;
}
.gp-work-prop[data-mode="thinking"] .gp-prop-thinking {
  opacity: 1;
}
.gp-work-prop .gp-think-cloud {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 34px;
  height: 20px;
  border-radius: 999px;
  background: rgba(20, 24, 38, 0.78);
  border: 1px solid var(--prop-glow, rgba(143, 162, 255, 0.42));
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.28), 0 0 8px var(--prop-glow-soft, rgba(143, 162, 255, 0.22));
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  animation: gpThinkBubbleFloat 3.6s ease-in-out infinite;
}
.gp-work-prop[data-surface="composer"] .gp-think-cloud {
  width: 24px;
  height: 14px;
  gap: 2.5px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3), 0 0 5px var(--prop-glow-soft, rgba(143, 162, 255, 0.2));
}
.gp-work-prop .gp-think-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--prop-accent, #8FA2FF);
  animation: gpThinkDotPulse 1.5s ease-in-out infinite;
}
.gp-work-prop[data-surface="composer"] .gp-think-dot {
  width: 2.6px;
  height: 2.6px;
}
.gp-work-prop .gp-think-dot:nth-child(2) { animation-delay: 0.22s; }
.gp-work-prop .gp-think-dot:nth-child(3) { animation-delay: 0.44s; }
.gp-work-prop .gp-think-pearl {
  position: absolute;
  border-radius: 50%;
  background: rgba(20, 24, 38, 0.78);
  border: 1px solid var(--prop-glow, rgba(143, 162, 255, 0.42));
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
}
.gp-work-prop .gp-think-pearl-1 {
  width: 6px;
  height: 6px;
  left: 5px;
  bottom: 7px;
}
.gp-work-prop .gp-think-pearl-2 {
  width: 3.5px;
  height: 3.5px;
  left: 1px;
  bottom: 2px;
}
.gp-work-prop[data-surface="composer"] .gp-think-pearl-1 {
  width: 4px;
  height: 4px;
  left: 2px;
  bottom: 4px;
}
.gp-work-prop[data-surface="composer"] .gp-think-pearl-2 {
  width: 2.5px;
  height: 2.5px;
  left: -1px;
  bottom: 1px;
}
.gp-work-prop[data-static="1"] .gp-think-cloud,
.gp-work-prop[data-static="1"] .gp-think-dot {
  animation: none !important;
  opacity: 0.88;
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
`,fl=`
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
`;function Wi({surface:e="desktop"}={}){let t=document.createElement("div");t.className="gp-work-prop",t.setAttribute("data-surface",e==="composer"?"composer":"desktop"),t.setAttribute("data-mode","none"),t.setAttribute("data-skin","default"),t.setAttribute("data-static","0"),t.setAttribute("data-rest","1"),t.setAttribute("aria-hidden","true"),t.innerHTML=`
    <div class="gp-prop-coding">
      <div class="gp-prop-glow"></div>
      ${fl}
      <div class="gp-prop-sparks"></div>
    </div>
    <div class="gp-prop-reading">
      <div class="gp-read-bar">
        <span class="gp-read-dot"></span>
        <span class="gp-read-track"><span class="gp-read-beam"></span></span>
      </div>
    </div>
    <div class="gp-prop-thinking">
      <div class="gp-think-cloud">
        <span class="gp-think-dot"></span>
        <span class="gp-think-dot"></span>
        <span class="gp-think-dot"></span>
      </div>
      <span class="gp-think-pearl gp-think-pearl-1"></span>
      <span class="gp-think-pearl gp-think-pearl-2"></span>
    </div>
  `;let a=t.querySelector(".gp-paw-l"),n=t.querySelector(".gp-paw-r"),r=t.querySelector(".gp-prop-sparks"),i="none",o="",l=!1,d=!1;function p(m){let b=String(m||"default").toLowerCase();if(b===o)return;o=b,t.setAttribute("data-skin",b);let g=ul(b);t.style.setProperty("--prop-accent",g.accent),t.style.setProperty("--prop-accent2",g.accent2),t.style.setProperty("--prop-glow",g.glow),t.style.setProperty("--prop-glow-soft",g.glowSoft),t.style.setProperty("--prop-cuff",g.cuff),t.style.setProperty("--prop-cuff-trim",g.cuffTrim),t.style.setProperty("--prop-paw",g.paw),t.style.setProperty("--prop-paw-shade",g.pawShade),t.style.setProperty("--prop-deck-top",g.deckTop),t.style.setProperty("--prop-deck-base",g.deckBase)}function h(){t.setAttribute("data-rest","1"),a&&a.classList.remove("is-tap"),n&&n.classList.remove("is-tap")}function u(m="left"){if(i!=="coding"||d||l)return!1;t.setAttribute("data-rest","0");let b=m==="right"?n:a,g=m==="right"?a:n;return g&&g.classList.remove("is-tap"),b&&qi(b,"is-tap"),!0}function f(m=""){return i!=="coding"||d||l||!r?null:ji(r,{sparkClass:"gp-prop-spark",hand:m})}function v({mode:m="none",skin:b="default",instantHide:g=!1,staticFocus:s=!1}={}){p(b);let y=!!s;y!==l&&(l=y,t.setAttribute("data-static",l?"1":"0"),l&&h());let w=!!g,x=w?"none":m==="coding"||m==="reading"||m==="thinking"?m:"none";if(w){d=!0,i="none",t.classList.add("is-instant-hide"),t.classList.remove("is-visible"),t.setAttribute("data-mode","none"),h();return}if(d&&(d=!1,t.classList.remove("is-instant-hide")),x==="none"){i="none",t.classList.remove("is-visible"),t.setAttribute("data-mode","none"),h();return}i=x,t.setAttribute("data-mode",x),t.classList.add("is-visible")}function c(){return{mode:i,skin:o||"default",staticFocus:l,instantHide:d,visible:t.classList.contains("is-visible")&&!t.classList.contains("is-instant-hide"),resting:t.getAttribute("data-rest")==="1"}}return p("default"),{el:t,update:v,tapPaw:u,setRest:h,spawnSpark:f,getState:c}}var Cr=Object.freeze([{id:"auto",label:"\u81EA\u52A8",title:"\u6DF1\u591C\u6216\u6253\u76F9\u65F6\u81EA\u52A8\u6234\u661F\u6708\u5C0F\u7761\u5E3D"},{id:"sleepcap",label:"\u7761\u5E3D",title:"\u5E38\u6234\u661F\u6708\u5C0F\u7761\u5E3D"},{id:"crown",label:"\u7687\u51A0",title:"\u5E38\u6234\u661F\u8292\u5C0F\u7687\u51A0"},{id:"beret",label:"\u8D1D\u96F7\u5E3D",title:"\u5E38\u6234\u661F\u591C\u753B\u5BB6\u8D1D\u96F7\u5E3D"},{id:"bow",label:"\u8774\u8776\u7ED3",title:"\u5E38\u6234\u661F\u8292\u8774\u8776\u7ED3"},{id:"sprout",label:"\u5C0F\u82BD\u82BD",title:"\u5E38\u6234\u661F\u8292\u5C0F\u82BD\u82BD"},{id:"off",label:"\u5173",title:"\u5173\u95ED\u5934\u9876\u914D\u9970"}]),hl=Object.freeze(Cr.map(e=>e.id)),Ji=Object.freeze(["sleepcap","crown","beret","bow","sprout"]),ml=Object.freeze(["beret","sleepcap","bow"]),Vi=Object.freeze({sleepcap:Object.freeze({desktopW:86,desktopH:73,desktopTop:-7,desktopLeftPct:53,composerW:36,composerH:31,composerTop:-3,composerLeftPct:53,tiltDeg:-2}),crown:Object.freeze({desktopW:52,desktopH:37,desktopTop:-1,desktopLeftPct:50,composerW:22,composerH:16,composerTop:-1,composerLeftPct:50,tiltDeg:0}),beret:Object.freeze({desktopW:78,desktopH:56,desktopTop:-1,desktopLeftPct:49,composerW:32,composerH:23,composerTop:0,composerLeftPct:49,tiltDeg:-7}),bow:Object.freeze({desktopW:58,desktopH:43,desktopTop:1,desktopLeftPct:50,composerW:25,composerH:19,composerTop:0,composerLeftPct:50,tiltDeg:0}),sprout:Object.freeze({desktopW:44,desktopH:29,desktopTop:-10,desktopLeftPct:50,composerW:19,composerH:13,composerTop:-4,composerLeftPct:50,tiltDeg:0})}),Zi=Object.freeze({default:Object.freeze({primary:"#7c6cf6",secondary:"#c084fc",trim:"#f5f0ff",gold:"#fbbf24",stroke:"#2e1f4d",glow:"rgba(167, 139, 250, 0.55)"}),sakura:Object.freeze({primary:"#f472b6",secondary:"#fda4af",trim:"#fff5f8",gold:"#fcd34d",stroke:"#5b1e39",glow:"rgba(244, 114, 182, 0.55)"}),cyber:Object.freeze({primary:"#0ea5e9",secondary:"#38bdf8",trim:"#e0f7ff",gold:"#67e8f9",stroke:"#0f2b3d",glow:"rgba(56, 189, 248, 0.60)"}),moonlight:Object.freeze({primary:"#cbd5e1",secondary:"#e2e8f0",trim:"#ffffff",gold:"#93c5fd",stroke:"#334155",glow:"rgba(191, 219, 254, 0.58)"})}),bl=new Set(["sleeping","tired","yawn","drowsy","pomodoro_tea"]);function yl(e){let t=String(e||"auto").trim().toLowerCase();return hl.includes(t)?t:"auto"}function vl(e,{status:t="idle",hour:a=null}={}){let n=yl(e);if(n==="off")return"";if(Ji.includes(n))return n;let r=String(t||"").trim().toLowerCase();if(bl.has(r))return"sleepcap";let i=Number.isFinite(a)?a:new Date().getHours();return i>=23||i<6?"sleepcap":""}function xl(e){let t=String(e||"default").toLowerCase();return Zi[t]||Zi.default}function wl(e,t="default",{baseUrl:a="/sprites",cacheBust:n="acc-v2"}={}){let r=String(e||"").trim().toLowerCase();if(!Ji.includes(r))return"";let i=String(t||"default").trim().toLowerCase()||"default",o=String(a||"/sprites").replace(/\/+$/,""),l=`acc-${r}.webp`,d=i!=="default"&&ml.includes(r)?`${o}/skins/${encodeURIComponent(i)}/${l}`:`${o}/${l}`,p=String(n||"").trim();return p?`${d}?v=${encodeURIComponent(p)}`:d}function Ki(e){return e==="sleepcap"?'<svg viewBox="0 0 80 50" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 36 C18 14, 42 6, 60 12 C67 14, 71 21, 70 28 C64 24, 58 22, 52 24 C50 30, 48 34, 46 36 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><path d="M24 22 C33 14, 48 13, 58 17" stroke="var(--ha-secondary)" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/><rect x="11" y="33" width="44" height="10" rx="5" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="2.2"/><circle cx="71" cy="29" r="5.5" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="2"/><path d="M35 17 L36.6 20.4 L40 22 L36.6 23.6 L35 27 L33.4 23.6 L30 22 L33.4 20.4 Z" fill="var(--ha-gold)"/></svg>':e==="crown"?'<svg viewBox="0 0 64 44" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 34 L7 14 L21 23 L32 8 L43 23 L57 14 L54 34 Z" fill="var(--ha-gold)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><rect x="10" y="32" width="44" height="7" rx="3.2" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.2"/><circle cx="7" cy="12" r="2.6" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="1.6"/><circle cx="32" cy="6.5" r="3" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="1.6"/><circle cx="57" cy="12" r="2.6" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="1.6"/><path d="M32 19 L34.6 24 L32 29 L29.4 24 Z" fill="var(--ha-secondary)" stroke="var(--ha-stroke)" stroke-width="1.4"/></svg>':e==="beret"?'<svg viewBox="0 0 80 44" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M39 7 C39 3, 44 3, 45 7" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linecap="round"/><path d="M12 29 C8 16, 25 8, 44 9 C64 10, 74 19, 68 29 C61 36, 22 37, 12 29 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><path d="M19 20 C29 13, 49 12, 60 18" stroke="var(--ha-secondary)" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/><path d="M16 30 C27 35, 52 35, 64 29" stroke="var(--ha-trim)" stroke-width="3" stroke-linecap="round"/><path d="M55 20 L56.4 22.8 L59.2 24.2 L56.4 25.6 L55 28.4 L53.6 25.6 L50.8 24.2 L53.6 22.8 Z" fill="var(--ha-gold)"/></svg>':e==="bow"?'<svg viewBox="0 0 72 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M34 20 L12 9 C7 13, 7 27, 12 31 L34 22 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><path d="M38 20 L60 9 C65 13, 65 27, 60 31 L38 22 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/><path d="M16 16 L28 20 L16 24" stroke="var(--ha-secondary)" stroke-width="2" stroke-linecap="round"/><path d="M56 16 L44 20 L56 24" stroke="var(--ha-secondary)" stroke-width="2" stroke-linecap="round"/><rect x="30" y="14" width="12" height="12" rx="4" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="2.2"/><path d="M36 16 L37.3 18.7 L40 20 L37.3 21.3 L36 24 L34.7 21.3 L32 20 L34.7 18.7 Z" fill="var(--ha-gold)"/></svg>':'<svg viewBox="0 0 56 52" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M28 46 C28 35, 28 26, 29 19" stroke="#2e5a36" stroke-width="3" stroke-linecap="round"/><path d="M28 24 C17 23, 10 16, 11 8 C20 8, 27 14, 28 24 Z" fill="#6ee7b7" stroke="#1e4631" stroke-width="2.2" stroke-linejoin="round"/><path d="M29 22 C39 21, 46 14, 46 6 C37 6, 30 12, 29 22 Z" fill="#34d399" stroke="#1e4631" stroke-width="2.2" stroke-linejoin="round"/><path d="M28 6 L29.4 9 L32.4 10.4 L29.4 11.8 L28 14.8 L26.6 11.8 L23.6 10.4 L26.6 9 Z" fill="var(--ha-gold)"/></svg>'}var Qi=`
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
`;function eo({surface:e="desktop",baseUrl:t="/sprites",cacheBust:a="acc-v2"}={}){let n=e==="composer",r=document.createElement("div");r.className="gp-head-acc",r.setAttribute("aria-hidden","true"),r.dataset.surface=n?"composer":"desktop",r.dataset.accessory="",r.dataset.skin="default";let i="",o="",l="",d=!1,p=new Set;function h(c){let m=String(c||"default").toLowerCase();if(m===o)return;o=m;let b=xl(m);r.dataset.skin=m,r.style.setProperty("--ha-primary",b.primary),r.style.setProperty("--ha-secondary",b.secondary),r.style.setProperty("--ha-trim",b.trim),r.style.setProperty("--ha-gold",b.gold),r.style.setProperty("--ha-stroke",b.stroke),r.style.setProperty("--ha-glow",b.glow)}function u(c,m){let b=wl(c,m,{baseUrl:t,cacheBust:a});if(!b||p.has(b)){l="",r.innerHTML=Ki(c);return}if(l!==b)if(l=b,typeof r.appendChild=="function"&&typeof document.createElement=="function"){let g=document.createElement("img");g.className="gp-head-acc-img",g.alt="",g.setAttribute("draggable","false"),g.src=b;let s=()=>{p.add(b),i===c&&l===b&&(l="",r.innerHTML=Ki(c))};typeof g.addEventListener=="function"?g.addEventListener("error",s,{once:!0}):g.onerror=s,r.innerHTML="",r.appendChild(g)}else r.innerHTML=`<img class="gp-head-acc-img" alt="" draggable="false" src="${b}" />`}function f(c,m){let b=c!==i;if(i=c,r.dataset.accessory=c,!c){l="",r.innerHTML="";return}if(b){let g=Vi[c]||Vi.sleepcap,s=n?g.composerW:g.desktopW,y=n?g.composerH:g.desktopH,w=n?g.composerTop:g.desktopTop,x=n?g.composerLeftPct:g.desktopLeftPct;r.style.width=`${s}px`,r.style.height=`${y}px`,r.style.top=`${w}px`,r.style.left=`${x}%`,r.style.setProperty("--ha-tilt",`${g.tiltDeg||0}deg`)}u(c,m)}function v({setting:c="auto",status:m="idle",skin:b="default",instantHide:g=!1,hour:s=null}={}){h(b);let y=g?"":vl(c,{status:m,hour:s});return g?(r.classList.add("is-instant-hide"),r.classList.remove("is-visible"),d=!1,""):(r.classList.remove("is-instant-hide"),y?(f(y,o),d||(r.classList.add("is-visible"),d=!0)):(r.classList.remove("is-visible"),d=!1),y)}return h("default"),{el:r,update:v,getState(){return{accessory:i,skin:o,src:l,visible:d,instantHide:r.classList.contains("is-instant-hide")}}}}var kl=Object.freeze({catgirl:Object.freeze({text:"\u539F\u7248\u732B\u5A18\u5DF2\u5C31\u4F4D\uFF0C\u4ECA\u5929\u4E5F\u4E00\u8D77\u6572\u51FA\u597D\u4EE3\u7801\u55B5~ [emote:happy]",fx:"stars"}),roast_dev:Object.freeze({text:"\u6BD2\u820C\u642D\u5B50\u4E0A\u7EBF\uFF1A\u5148\u770B\u8FB9\u754C\u6761\u4EF6\u548C\u65E5\u5FD7\uFF0C\u522B\u5199\u7384\u5B66\u4EE3\u7801\u3002[emote:bolt]",fx:"bolt"}),gentle_senpai:Object.freeze({text:"\u6E29\u67D4\u5B66\u59D0\u6A21\u5F0F\u5F00\u597D\u5566\uFF0C\u7D2F\u4E86\u5C31\u6B47\u53E3\u6C14\uFF0C\u6211\u4EEC\u6162\u6162\u63A8\u8FDB~ [emote:love]",fx:"hearts"}),tsundere:Object.freeze({text:"\u54FC\uFF0C\u624D\u4E0D\u662F\u7279\u5730\u966A\u4F60\u6539 Bug \u5462\uFF0C\u53EF\u522B\u5199\u592A\u6162\u4E86\uFF01[emote:grumpy]",fx:"bolt"}),genki:Object.freeze({text:"\u5143\u6C14\u6EE1\u683C\uFF01\u4F60\u6572\u4E0B\u7684\u6BCF\u4E00\u884C\u90FD\u95EA\u95EA\u53D1\u5149\uFF0C\u51B2\u5440\uFF01[emote:happy]",fx:"stars"}),concise:Object.freeze({text:"\u5DF2\u5207\u81F3\u7B80\u6D01\u52A9\u624B\u6A21\u5F0F\uFF0C\u805A\u7126\u7ED3\u8BBA\u4E0E\u884C\u52A8\u3002[emote:thinking]",fx:"stars"})});function no(e){let t=String(e||"catgirl").trim().toLowerCase();return kl[t]||{text:"\u4EBA\u8BBE\u5DF2\u5207\u6362\u5B8C\u6210\uFF0C\u7EE7\u7EED\u966A\u4F60\u5199\u4EE3\u7801~ [emote:happy]",fx:"stars"}}var Sl=Object.freeze({happy:"happy",\u5F00\u5FC3:"happy",\u559C:"happy",\u597D\u8036:"happy",love:"love",\u7231\u5FC3:"love",\u8D34\u8D34:"love",heart:"love",thinking:"thinking",\u601D\u8003:"thinking",\u60F3:"thinking",sleepy:"sleepy",\u56F0:"sleepy",\u6253\u76F9:"sleepy",zzz:"sleepy",grumpy:"grumpy",\u50B2\u5A07:"grumpy",\u54FC:"grumpy",\u4E0D\u6EE1:"grumpy",bolt:"bolt",\u95EA\u7535:"bolt",\u9707\u60CA:"bolt",\u60CA:"bolt",thumbs_up:"thumbs_up",\u70B9\u8D5E:"thumbs_up",\u8D5E:"thumbs_up",666:"thumbs_up"}),to=Object.freeze({happy:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#fde047" stroke="#713f12" stroke-width="1.4"/><path d="M6.3 8.8 C6.8 7.5, 8.2 7.5, 8.7 8.8 M11.3 8.8 C11.8 7.5, 13.2 7.5, 13.7 8.8" stroke="#713f12" stroke-width="1.5" stroke-linecap="round"/><path d="M6.8 12.2 C8 14.3, 12 14.3, 13.2 12.2" stroke="#713f12" stroke-width="1.5" stroke-linecap="round"/></svg>',love:'<svg viewBox="0 0 20 20" fill="none"><path d="M10 16.8 C4.5 13, 2.5 9.6, 2.5 6.8 C2.5 4.4, 4.4 2.8, 6.6 2.8 C8.1 2.8, 9.3 3.6, 10 4.8 C10.7 3.6, 11.9 2.8, 13.4 2.8 C15.6 2.8, 17.5 4.4, 17.5 6.8 C17.5 9.6, 15.5 13, 10 16.8 Z" fill="#f472b6" stroke="#831843" stroke-width="1.3"/></svg>',thinking:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#bae6fd" stroke="#0c4a6e" stroke-width="1.4"/><circle cx="7.4" cy="8.4" r="1.2" fill="#0c4a6e"/><circle cx="12.6" cy="8.4" r="1.2" fill="#0c4a6e"/><path d="M7.5 13.2 L12.5 12.4" stroke="#0c4a6e" stroke-width="1.5" stroke-linecap="round"/></svg>',sleepy:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#ddd6fe" stroke="#4c1d95" stroke-width="1.4"/><path d="M6 9.5 H8.8 M11.2 9.5 H14" stroke="#4c1d95" stroke-width="1.5" stroke-linecap="round"/><circle cx="10" cy="13.2" r="1.3" fill="#4c1d95"/></svg>',grumpy:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#fecdd3" stroke="#881337" stroke-width="1.4"/><path d="M6.2 7.4 L8.8 8.8 M13.8 7.4 L11.2 8.8" stroke="#881337" stroke-width="1.5" stroke-linecap="round"/><path d="M7.2 13.6 C8.5 12.2, 11.5 12.2, 12.8 13.6" stroke="#881337" stroke-width="1.5" stroke-linecap="round"/></svg>',bolt:'<svg viewBox="0 0 20 20" fill="none"><path d="M11.6 2 L4.2 11.2 H9.6 L8.4 18 L15.8 8.8 H10.4 Z" fill="#fbbf24" stroke="#78350f" stroke-width="1.3" stroke-linejoin="round"/></svg>',thumbs_up:'<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" fill="#bbf7d0" stroke="#14532d" stroke-width="1.4"/><path d="M6.4 10.4 L8.9 12.8 L13.8 7.4" stroke="#14532d" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'}),ao=/\[(?:emote|表情包|贴纸)\s*[:：]\s*([^\[\]\r\n]{1,20})\]/gi,Ml=/(```[\s\S]*?```|`[^`\r\n]+`)/g;function Al(e){let t=String(e||"").trim().toLowerCase().replace(/[-\s]+/g,"_");return Sl[t]||""}function El(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ro(e,{escHtml:t=El}={}){let a=String(e||"");return a?a.split(Ml).map((r,i)=>{if(i%2===1)return t(r);let o="",l=0;ao.lastIndex=0;let d;for(;(d=ao.exec(r))!==null;){let p=Al(d[1]);!p||!to[p]||(o+=t(r.slice(l,d.index)),o+=`<span class="gp-inline-emote" data-emote="${p}" aria-hidden="true">${to[p]}</span>`,l=d.index+d[0].length)}return o+=t(r.slice(l)),o}).join(""):""}function io(e,t="stars"){if(!e||typeof document>"u"||!t||t==="none")return 0;let a=t==="hearts"?["\u2665","\u2726"]:t==="bolt"?["\u26A1","\u2726"]:["\u2726","\u2727"],n=4;for(let r=0;r<n;r+=1){let i=document.createElement("span");i.className=`gp-fx-particle gp-fx-${t}`,i.setAttribute("aria-hidden","true");let o=Math.round((r-1.5)*14+(Math.random()-.5)*8),l=-Math.round(18+Math.random()*14);i.style.setProperty("--fx-dx",`${o}px`),i.style.setProperty("--fx-dy",`${l}px`),i.style.left=`calc(50% + ${Math.round((r-1.5)*10)}px)`,i.textContent=a[r%a.length],e.appendChild(i),setTimeout(()=>{try{i.remove()}catch{}},920)}return n}var oo=`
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
`;var Tl='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.4 8a5.4 5.4 0 1 1-1.35-3.6"/><path d="M13.4 3.4v2.9h-2.9"/></svg>',Ll='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h10M3 11h10M8 1.8v3.2M6.2 3.4L8 5.2l1.8-1.8M8 14.2V11M6.2 12.6L8 10.8l1.8 1.8"/></svg>',_l='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.2 4.2L2.4 7l2.8 2.8"/><path d="M2.6 7h6.7a3.8 3.8 0 1 1 0 7.6H7"/></svg>',Cl='<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 2.5h5l-1 4 2 2v1H4.5v-1l2-2-1-4zM8 9.5V14"/></svg>',Pl='<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4.5h10M6 4.5V3h4v1.5M5 4.5l.6 8.5h4.8l.6-8.5"/></svg>',Ol='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="7" cy="7" r="4.4"/><path d="M10.4 10.4L13.8 13.8"/></svg>',Fl='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" aria-hidden="true"><path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6"/></svg>',Rl='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="5.8"/><path d="M8 7.3v3.5"/><circle cx="8" cy="5.2" r="0.7" fill="currentColor" stroke="none"/></svg>',zl='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M8 3.2v9.6M3.2 8h9.6"/></svg>',Bl='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.2l6 11H2l6-11z"/><path d="M8 6.4v3.2"/><circle cx="8" cy="11.3" r="0.65" fill="currentColor" stroke="none"/></svg>',qa={tools:"#8ab4f8",replies:"#c58af9",system:"#81c995",summary:"#fdd663",user:"#f28b82"};function at(e){let t=Math.max(0,Math.round(Number(e)||0));return t>=1e3?`${(t/1e3).toFixed(t>=1e5?0:1)}K`:String(t)}function $l(e){let t=Math.round(Number(e)||0);if(t===0)return"";let a=t>0?"+":"-",n=Math.abs(t);return n>=1e3?`${a}${(n/1e3).toFixed(1)}K`:`${a}${n}`}function $n(e){if(!e)return"";let t=Date.parse(e);if(!Number.isFinite(t))return"";let a=Math.max(0,Math.round((t-Date.now())/6e4));if(a<60)return`${a}m \u540E\u91CD\u7F6E`;let n=Math.floor(a/60),r=a%60;return n<24?r?`${n}h ${r}m \u540E\u91CD\u7F6E`:`${n}h \u540E\u91CD\u7F6E`:`${Math.floor(n/24)}d ${n%24}h \u540E\u91CD\u7F6E`}function so(e){if(!e)return"";let t=Date.parse(e);if(!Number.isFinite(t))return"";let a=Math.max(0,Math.round((t-Date.now())/6e4));if(a<60)return`${a}m`;let n=Math.floor(a/60),r=a%60;return n<24?r?`${n}h${r}m`:`${n}h`:`${Math.floor(n/24)}d${n%24}h`}function Il(e){let t=String(e||"").trim();return t?t.replace(/[_-]+/g," ").replace(/\b([a-z])/g,a=>a.toUpperCase()):""}function Nl(e){let t=Number(e);return!Number.isFinite(t)||t<=0?"":t<1e3?`${Math.round(t)}ms`:`${(t/1e3).toFixed(1)}s`}function lo(e){return e>=75?"#f28b82":e>=45?"#fdd663":"#81c995"}function In(e){return e<=15?"#f28b82":e<=40?"#fdd663":"#81c995"}function Nn(e,t,a=14,n=2.1){let r=Math.max(0,Math.min(100,Number(e)||0)),i=5.6,o=2*Math.PI*i,l=r>0?Math.max(4,r):0,d=o*(1-l/100);return`<svg viewBox="0 0 16 16" width="${a}" height="${a}" class="gp-mp-ring-svg" aria-hidden="true"><circle cx="8" cy="8" r="${i}" fill="none" stroke="var(--gp-mp-track)" stroke-width="${n}"/><circle cx="8" cy="8" r="${i}" fill="none" stroke="${t}" stroke-width="${n}" stroke-linecap="round" stroke-dasharray="${o.toFixed(1)}" stroke-dashoffset="${d.toFixed(1)}" transform="rotate(-90 8 8)"/></svg>`}var po=`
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
`;function co({dock:e,sendCmd:t,esc:a,getConversationId:n}){let r=document.createElement("div");r.className="gp-meter-wrap",r.setAttribute("data-gp-meter-live","1"),r.setAttribute("data-ag-no-i18n",""),r.setAttribute("data-ag-owned","1"),r.setAttribute("data-prism-ignore","1"),r.addEventListener("pointerdown",P=>P.stopPropagation()),r.addEventListener("click",P=>P.stopPropagation());let i=document.createElement("button");i.type="button",i.className="gp-meter-pill",i.setAttribute("aria-haspopup","dialog"),i.setAttribute("aria-expanded","false"),i.innerHTML=`${Nn(0,"#81c995",14,2.1)}<span class="gp-mp-pill-tok">0</span>`;let o=document.createElement("div");o.className="gp-meter-pop",o.setAttribute("role","dialog"),o.setAttribute("aria-label","\u4E0A\u4E0B\u6587\u4E0E\u914D\u989D\u4EEA\u8868\u76D8"),o.innerHTML=`
    <div class="gp-mp-head">
      <div class="gp-mp-tabs" role="tablist">
        <button type="button" role="tab" class="gp-mp-tab is-active" data-mp-tab="meter" aria-selected="true">\u4E0A\u4E0B\u6587</button>
        <button type="button" role="tab" class="gp-mp-tab" data-mp-tab="notes" aria-selected="false">\u7B14\u8BB0</button>
        <button type="button" role="tab" class="gp-mp-tab" data-mp-tab="search" aria-selected="false">\u641C\u7D22</button>
      </div>
      <div class="gp-mp-head-acts">
        <button type="button" class="gp-mp-iconbtn" data-mp-refresh title="\u5237\u65B0\u989D\u5EA6\u4E0E\u4E0A\u4E0B\u6587" aria-label="\u5237\u65B0">${Tl}</button>
        <button type="button" class="gp-mp-iconbtn" data-mp-close title="\u5173\u95ED (Esc)" aria-label="\u5173\u95ED">${Fl}</button>
      </div>
    </div>
    <div class="gp-mp-body" data-mp-body></div>
  `,r.appendChild(i),r.appendChild(o),e.appendChild(r);let l=!1,d="meter",p={conversationId:"",tokens:0,maxTokens:512e3,pct:0,deltaTokens:0,hasDelta:!1,hasData:!1,breakdown:{system:0,summary:0,tools:0,replies:0,user:0},activeQuotaGroup:"",modelName:"",cacheHitPct:null,lastTurnTtftMs:null,lastTurnTps:null,checkpointCount:0,compactions:[],totalSavedTokens:0,canUndo:!1,lsConnected:!1,autoCompactEnabled:!1,autoCompactThreshold:2e5,defaultAutoCompactEnabled:!1,defaultAutoCompactThreshold:2e5,lastAutoCompactError:null,quota:{available:!1,gemini:null,other:null}},h=[],u="",f=null,v="",c="all",m=[],b=0,g=null,s="",y=0,w=o.querySelector("[data-mp-body]");function x(){try{let P=typeof n=="function"?String(n()||"").trim():"";if(P)return P}catch{}return p.conversationId||""}function S(P){try{if(P&&P.nodeType===1)return r.parentElement!==P&&P.appendChild(r),r.classList.add("is-host-top"),!0}catch{}return e&&r.parentElement!==e&&e.appendChild(r),r.classList.remove("is-host-top"),!1}function $(P){if(l=!!P,o.classList.toggle("is-open",l),i.setAttribute("aria-expanded",l?"true":"false"),l){if(o.style.left="",o.style.right="",r.classList.contains("is-host-top"))try{let H=i.getBoundingClientRect(),E=H.left+344-(window.innerWidth-12);E>0&&(o.style.left=`${-Math.min(E,H.left-12)}px`)}catch{}let N=x();t({type:"meterRefresh",conversationId:N}),d==="notes"&&N&&t({type:"meterNotesGet",conversationId:N}),I()}}function G(P){s=P||"";let N=w.querySelector("[data-mp-toast]");N&&(N.textContent=s)}function se(){let P=Math.max(0,Math.min(100,Number(p.pct)||0)),N=lo(P),H=p.quota||{},E="",Z=H.gemini?.fiveHour,J=H.other?.fiveHour,K=p.activeQuotaGroup||"";if(H.available&&(Z||J)){let ge=[];if(Z){let D=In(Z.pct),T=K==="gemini"||!K?"gp-mp-qchip is-active":"gp-mp-qchip";ge.push(`<span class="${T}" title="Gemini 5\u5C0F\u65F6\u5269\u4F59\u989D\u5EA6: ${Z.pct}% ${a($n(Z.resetTime))}"><span class="gp-mp-qdot" style="background:${D}"></span><span class="gp-mp-qkey">G</span><span class="gp-mp-qpct">${Z.pct}%</span></span>`)}if(J){let D=In(J.pct),T=K==="other"?"gp-mp-qchip is-active":"gp-mp-qchip";ge.push(`<span class="${T}" title="Other 5\u5C0F\u65F6\u5269\u4F59\u989D\u5EA6: ${J.pct}% ${a($n(J.resetTime))}"><span class="gp-mp-qdot" style="background:${D}"></span><span class="gp-mp-qkey">O</span><span class="gp-mp-qpct">${J.pct}%</span></span>`)}E=`<span class="gp-mp-quotas">${ge.join("")}</span>`}let ne=p.breakdown||{},le=H.available&&(Z||J)?`
5h \u5269\u4F59\u989D\u5EA6: ${Z?`Gemini ${Z.pct}%`:""}${Z&&J?" \xB7 ":""}${J?`Other ${J.pct}%`:""}`:"";i.title=`\u4E0A\u4E0B\u6587 ${at(p.tokens)} / 512K (${P}%)
\u5DE5\u5177 ${at(ne.tools)} \xB7 \u56DE\u590D ${at(ne.replies)} \xB7 \u7CFB\u7EDF ${at(ne.system)} \xB7 \u6458\u8981 ${at(ne.summary)} \xB7 \u7528\u6237 ${at(ne.user)}${le}`,i.setAttribute("aria-label",`\u4E0A\u4E0B\u6587\u5DF2\u7528 ${at(p.tokens)} (${P}%)${Z?`\uFF0CGemini 5\u5C0F\u65F6\u989D\u5EA6 ${Z.pct}%`:""}${J?`\uFF0COther 5\u5C0F\u65F6\u989D\u5EA6 ${J.pct}%`:""}`),i.innerHTML=`${Nn(P,N,14,2.1)}<span class="gp-mp-pill-tok">${at(p.tokens)}</span>${E}`}function B(P,N,H){if(!N)return`<div class="gp-mp-qcard"><div class="gp-mp-qtitle"><span>${a(P)}</span><span style="color:var(--gp-mp-fg-subtle)">--</span></div><div style="font-size:11px;color:var(--gp-mp-fg-subtle)">\u6682\u65E0\u6570\u636E</div></div>`;let E=[];if(N.fiveHour){let Z=so(N.fiveHour.resetTime);E.push(`<span class="gp-mp-qring" title="5\u5C0F\u65F6\u989D\u5EA6 \xB7 ${a($n(N.fiveHour.resetTime))}"><span class="gp-mp-qring-l">${Nn(N.fiveHour.pct,In(N.fiveHour.pct),16,2.2)}<span><span class="gp-mp-qlbl">5h</span> ${N.fiveHour.pct}%</span></span>${Z?`<span class="gp-mp-qreset">${a(Z)}</span>`:""}</span>`)}if(N.weekly){let Z=so(N.weekly.resetTime);E.push(`<span class="gp-mp-qring" title="\u5468\u989D\u5EA6 \xB7 ${a($n(N.weekly.resetTime))}"><span class="gp-mp-qring-l">${Nn(N.weekly.pct,In(N.weekly.pct),16,2.2)}<span><span class="gp-mp-qlbl">W</span> ${N.weekly.pct}%</span></span>${Z?`<span class="gp-mp-qreset">${a(Z)}</span>`:""}</span>`)}return`<div class="gp-mp-qcard${H?" is-active":""}"><div class="gp-mp-qtitle"><span>${a(P)}</span>${H?'<span class="gp-mp-qbadge">\u5F53\u524D</span>':""}</div><div class="gp-mp-qrings">${E.join("")}</div></div>`}function te(){let P=Math.max(0,Math.min(100,Number(p.pct)||0)),N=lo(P),H=Number(p.maxTokens)||512e3,E=p.breakdown||{},Z=Number(p.autoCompactThreshold)||2e5,J=Math.max(2,Math.min(98,Math.round(Z/H*100))),K=p.quota||{},ne=p.hasDelta?$l(p.deltaTokens):"",le=["tools","replies","system","summary","user"],ge=le.reduce((ve,Xe)=>ve+Math.max(0,Number(E[Xe])||0),0),D="";if(ge>0&&P>0){let ve=Math.max(P,1.5);D=le.map(Xe=>{let Le=Math.max(0,Number(E[Xe])||0);return Le?`<div class="gp-mp-bar-seg" style="width:${(Le/ge*ve).toFixed(2)}%;background:${qa[Xe]}"></div>`:""}).join("")}else P>0&&(D=`<div class="gp-mp-bar-seg" style="width:${P}%;background:${N}"></div>`);let T=Il(p.modelName),O=[];typeof p.cacheHitPct=="number"&&Number.isFinite(p.cacheHitPct)&&O.push(`<span class="gp-mp-tel-item">\u7F13\u5B58 <span class="gp-mp-tel-val">${p.cacheHitPct}%</span></span>`);let z=Nl(p.lastTurnTtftMs);z&&O.push(`<span class="gp-mp-tel-item">\u9996\u5B57 <span class="gp-mp-tel-val">${z}</span></span>`),typeof p.lastTurnTps=="number"&&Number.isFinite(p.lastTurnTps)&&p.lastTurnTps>0&&O.push(`<span class="gp-mp-tel-item gp-mp-tel-val">${p.lastTurnTps} tok/s</span>`);let R=T||O.length?`<div class="gp-mp-telemetry"><div class="gp-mp-tel-row">${T?`<span class="gp-mp-tel-model" title="${a(p.modelName)}">${a(T)}</span>`:"<span></span>"}${O.length?`<span class="gp-mp-tel-metrics">${O.join("")}</span>`:""}</div></div>`:"",j=p.lastAutoCompactError,M=j&&j.error?`<div class="gp-mp-alert"><span class="gp-mp-alert-l">${Bl}<span class="gp-mp-alert-txt">\u81EA\u52A8\u538B\u7F29\u5931\u8D25\uFF1A${a(j.error)}</span></span><button type="button" class="gp-mp-alert-btn" data-mp-retry-compact ${p.lsConnected?"":"disabled"}>\u91CD\u8BD5</button></div>`:"",k=Array.isArray(p.compactions)?p.compactions:[],U=Number(p.totalSavedTokens)||0,Q=k.length?`<details class="gp-mp-history"><summary><span>\u538B\u7F29\u8BB0\u5F55 (${k.length})</span><span class="gp-mp-history-sum">\u7D2F\u8BA1\u7701 ${at(U)}</span></summary><div class="gp-mp-history-list">${k.slice(0,5).map(ve=>`<div class="gp-mp-hrow"><span>${at(ve.beforeTokens)} \u2192 ${at(ve.afterTokens)}</span><span class="gp-mp-hsaved">\u7701 ${at(ve.savedTokens)}</span></div>`).join("")}</div></details>`:"",C=!!p.defaultAutoCompactEnabled,F=Number(p.defaultAutoCompactThreshold)||2e5,ae=C&&Z!==F,re=p.lsConnected?"":`<div class="gp-mp-hint">${Rl}<span>\u91CD\u542F\u4E00\u6B21 Antigravity \u540E\u5C06\u6FC0\u6D3B\u5B9E\u65F6\u6A21\u578B\u989D\u5EA6\u73AF\u4E0E\u4E00\u952E\u538B\u7F29 / \u64A4\u9500\u3002</span></div>`;w.innerHTML=`
      <div class="gp-mp-bigrow">
        <span class="gp-mp-bigtok-wrap">
          <span class="gp-mp-bigtok">${at(p.tokens)}</span>
          <span class="gp-mp-cap">/ ${at(H)}</span>
        </span>
        <span class="gp-mp-meta-right">
          ${ne?`<span class="gp-mp-delta">${ne} \u672C\u8F6E</span>`:""}
          <span class="gp-mp-pct-chip" style="color:${N}">${P}%</span>
        </span>
      </div>
      <div class="gp-mp-bar">
        ${D}
        ${p.autoCompactEnabled?`<div class="gp-mp-bar-pin" style="left:${J}%" title="\u81EA\u52A8\u538B\u7F29\u9608\u503C ${at(Z)}"></div>`:""}
      </div>
      ${R}
      <div class="gp-mp-legend">
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${qa.tools}"></span>\u5DE5\u5177\u4E0E\u6587\u4EF6</span><span class="gp-mp-leg-v">${at(E.tools)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${qa.replies}"></span>\u6A21\u578B\u56DE\u590D</span><span class="gp-mp-leg-v">${at(E.replies)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${qa.system}"></span>\u7CFB\u7EDF\u4E0A\u4E0B\u6587</span><span class="gp-mp-leg-v">${at(E.system)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${qa.summary}"></span>\u538B\u7F29\u6458\u8981</span><span class="gp-mp-leg-v">${at(E.summary)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:${qa.user}"></span>\u7528\u6237\u8F93\u5165</span><span class="gp-mp-leg-v">${at(E.user)}</span></div>
        <div class="gp-mp-leg-item"><span class="gp-mp-leg-l"><span class="gp-mp-leg-dot" style="background:var(--gp-mp-fg-subtle)"></span>\u5DF2\u538B\u7F29\u6B21\u6570</span><span class="gp-mp-leg-v">${Number(p.checkpointCount)||0}</span></div>
      </div>
      ${M}
      ${re}
      ${Q}
      ${K.available?`<div class="gp-mp-quota">${B("Gemini",K.gemini,p.activeQuotaGroup==="gemini")}${B("Other",K.other,p.activeQuotaGroup==="other")}</div>`:""}
      <div class="gp-mp-actions">
        <button type="button" class="gp-mp-btn" data-mp-compact ${p.lsConnected?"":"disabled"}>${Ll}<span>\u7ACB\u5373\u538B\u7F29</span></button>
        <button type="button" class="gp-mp-btn is-secondary" data-mp-undo ${p.lsConnected&&p.canUndo?"":"disabled"}>${_l}<span>\u64A4\u9500\u538B\u7F29</span></button>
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
          <span class="gp-mp-th-val" data-mp-th-val>${at(Z)}</span>
        </div>
        <div class="gp-mp-default-row">
          <span class="gp-mp-def-left">
            <span>\u65B0\u5BF9\u8BDD\u9ED8\u8BA4\u5F00\u542F${C?` (${at(F)})`:""}</span>
            ${ae?'<button type="button" class="gp-mp-def-btn" data-mp-set-default-th>\u8BBE\u4E3A\u9ED8\u8BA4</button>':""}
          </span>
          <label class="gp-mp-switch" aria-label="\u65B0\u5BF9\u8BDD\u9ED8\u8BA4\u5F00\u542F\u81EA\u52A8\u538B\u7F29">
            <input type="checkbox" data-mp-default-auto-chk ${C?"checked":""}/>
            <span class="gp-mp-switch-track"></span>
          </label>
        </div>
      </div>
      ${s?`<div class="gp-mp-toast" data-mp-toast>${a(s)}</div>`:'<div class="gp-mp-toast" data-mp-toast style="display:none"></div>'}
    `,w.querySelector("[data-mp-compact]")?.addEventListener("click",()=>{let ve=w.querySelector("[data-mp-toast]");ve&&(ve.style.display=""),G("\u6B63\u5728\u53D1\u9001\u538B\u7F29\u6307\u4EE4..."),t({type:"meterCompact",conversationId:x()})}),w.querySelector("[data-mp-retry-compact]")?.addEventListener("click",()=>{let ve=w.querySelector("[data-mp-toast]");ve&&(ve.style.display=""),G("\u6B63\u5728\u91CD\u8BD5\u538B\u7F29..."),t({type:"meterCompact",conversationId:x()})}),w.querySelector("[data-mp-undo]")?.addEventListener("click",()=>{let ve=w.querySelector("[data-mp-toast]");ve&&(ve.style.display=""),G("\u6B63\u5728\u64A4\u9500\u4E0A\u6B21\u538B\u7F29..."),t({type:"meterUndoCompact",conversationId:x()})});let pe=w.querySelector("[data-mp-auto-chk]"),fe=w.querySelector("[data-mp-default-auto-chk]"),ye=w.querySelector("[data-mp-th-range]"),xe=w.querySelector("[data-mp-th-val]");pe?.addEventListener("change",()=>{p.autoCompactEnabled=!!pe.checked,t({type:"meterConfig",conversationId:x(),autoCompactEnabled:p.autoCompactEnabled,autoCompactThreshold:p.autoCompactThreshold}),te()}),fe?.addEventListener("change",()=>{let ve=!!fe.checked;p.defaultAutoCompactEnabled=ve,ve&&(p.defaultAutoCompactThreshold=p.autoCompactThreshold),t({type:"meterConfig",scope:"default",conversationId:x(),autoCompactEnabled:ve,autoCompactThreshold:p.autoCompactThreshold}),te()}),w.querySelector("[data-mp-set-default-th]")?.addEventListener("click",()=>{p.defaultAutoCompactEnabled=!0,p.defaultAutoCompactThreshold=p.autoCompactThreshold,t({type:"meterConfig",scope:"default",conversationId:x(),autoCompactEnabled:!0,autoCompactThreshold:p.autoCompactThreshold}),te()}),ye?.addEventListener("input",()=>{let ve=Number(ye.value)||2e5;p.autoCompactThreshold=ve,xe&&(xe.textContent=at(ve))}),ye?.addEventListener("change",()=>{let ve=Number(ye.value)||2e5;p.autoCompactThreshold=ve,t({type:"meterConfig",conversationId:x(),autoCompactEnabled:p.autoCompactEnabled,autoCompactThreshold:ve})})}function L(){f&&clearTimeout(f),f=setTimeout(()=>{f=null,t({type:"meterNotesSave",conversationId:x(),cards:h})},450)}function W(){let P=[...h].sort((H,E)=>(E.pinned?1:0)-(H.pinned?1:0)),N=P.length?P.map(H=>`
          <div class="gp-mp-note-card${H.pinned?" is-pinned":""}" data-note-id="${a(H.id)}">
            <div class="gp-mp-note-bar">
              <button type="button" class="gp-mp-iconbtn" data-note-pin="${a(H.id)}" title="${H.pinned?"\u53D6\u6D88\u7F6E\u9876":"\u7F6E\u9876"}">${Cl}</button>
              <button type="button" class="gp-mp-iconbtn" data-note-del="${a(H.id)}" title="\u5220\u9664">${Pl}</button>
            </div>
            <textarea class="gp-mp-note-ta" data-note-ta="${a(H.id)}" placeholder="\u8BB0\u5F55\u5F53\u524D\u5BF9\u8BDD\u8981\u70B9\uFF0C\u81EA\u52A8\u4FDD\u5B58...">${a(H.text||"")}</textarea>
          </div>
        `).join(""):'<div class="gp-mp-empty">\u5F53\u524D\u5BF9\u8BDD\u8FD8\u6CA1\u6709\u7B14\u8BB0\uFF0C\u70B9\u53F3\u4E0A\u89D2\u65B0\u5EFA\u4E00\u6761</div>';w.innerHTML=`
      <div class="gp-mp-note-head">
        <span style="font-size:11.5px;color:var(--gp-mp-fg-muted)">\u6309\u5F53\u524D\u5BF9\u8BDD\u81EA\u52A8\u4FDD\u5B58</span>
        <button type="button" class="gp-mp-btn" style="flex:0 0 auto;height:28px;padding:0 12px" data-note-add>${zl}<span>\u65B0\u5EFA\u7B14\u8BB0</span></button>
      </div>
      ${N}
    `,w.querySelector("[data-note-add]")?.addEventListener("click",()=>{h.unshift({id:`n_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,text:"",pinned:!1,updatedAt:Date.now()}),W(),L(),w.querySelector("textarea")?.focus()}),w.querySelectorAll("[data-note-pin]").forEach(H=>{H.addEventListener("click",()=>{let E=H.getAttribute("data-note-pin"),Z=h.find(J=>J.id===E);Z&&(Z.pinned=!Z.pinned,Z.updatedAt=Date.now(),W(),L())})}),w.querySelectorAll("[data-note-del]").forEach(H=>{H.addEventListener("click",()=>{let E=H.getAttribute("data-note-del");h=h.filter(Z=>Z.id!==E),W(),L()})}),w.querySelectorAll("[data-note-ta]").forEach(H=>{H.addEventListener("input",()=>{let E=H.getAttribute("data-note-ta"),Z=h.find(J=>J.id===E);Z&&(Z.text=H.value,Z.updatedAt=Date.now(),L())})})}function Y(){let P=v?m.length?m.map(E=>`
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
          ${Ol}
          <input type="text" class="gp-mp-search-in" data-mp-q placeholder="\u641C\u7D22\u5BF9\u8BDD\u8BB0\u5F55\u4E0E\u7B14\u8BB0..." value="${a(v)}"/>
        </div>
        <button type="button" class="gp-mp-scope-btn" data-mp-scope>${c==="current"?"\u5F53\u524D\u5BF9\u8BDD":"\u5168\u90E8\u5BF9\u8BDD"}</button>
      </div>
      <div>${P}</div>
    `;let N=w.querySelector("[data-mp-q]"),H=()=>{g&&clearTimeout(g),g=setTimeout(()=>{if(g=null,!v.trim()){m=[],Y();return}t({type:"meterSearch",query:v,scope:c,conversationId:x()})},220)};N?.addEventListener("input",()=>{v=N.value,H()}),w.querySelector("[data-mp-scope]")?.addEventListener("click",()=>{c=c==="all"?"current":"all",Y(),v.trim()&&H()})}function I(){l&&(d==="meter"?te():d==="notes"?W():Y())}function X(P){d=P,o.querySelectorAll("[data-mp-tab]").forEach(H=>{let E=H.getAttribute("data-mp-tab")===P;H.classList.toggle("is-active",E),H.setAttribute("aria-selected",E?"true":"false")});let N=x();P==="notes"&&N&&u!==N&&(u=N,t({type:"meterNotesGet",conversationId:N})),I()}i.addEventListener("click",()=>$(!l)),o.querySelectorAll("[data-mp-tab]").forEach(P=>{P.addEventListener("click",()=>X(P.getAttribute("data-mp-tab")||"meter"))}),o.querySelector("[data-mp-refresh]")?.addEventListener("click",()=>{let P=w.querySelector("[data-mp-toast]");P&&(P.style.display=""),G("\u6B63\u5728\u5237\u65B0..."),t({type:"meterRefresh",forceQuota:!0,conversationId:x()})}),o.querySelector("[data-mp-close]")?.addEventListener("click",()=>$(!1));let V=P=>{l&&!r.contains(P.target)&&$(!1)},A=P=>{l&&P.key==="Escape"&&!P.isComposing&&(P.preventDefault(),$(!1),i.focus())};return document.addEventListener("click",V),document.addEventListener("keydown",A),{el:r,attachToAnchor:S,update(P){if(!P||typeof P!="object")return;let N=typeof n=="function"?String(n()||"").trim():"";if(N&&P.conversationId&&P.conversationId!==N){let E=typeof document>"u"||typeof document.hasFocus!="function"?!0:document.hasFocus(),Z=Date.now();(E||l)&&Z-y>1200&&(y=Z,t({type:"meterRefresh",conversationId:N}));return}let H=P.conversationId&&P.conversationId!==p.conversationId;p={...p,...P},se(),H&&(u="",l&&d==="notes"&&(u=p.conversationId,t({type:"meterNotesGet",conversationId:p.conversationId}))),l&&d==="meter"&&te()},handleEvent(P){if(!P||typeof P!="object")return!1;if(P.type==="meterNotes")return h=Array.isArray(P.cards)?P.cards:[],P.conversationId&&(u=P.conversationId),l&&d==="notes"&&W(),!0;if(P.type==="meterSearch"){if(m=Array.isArray(P.results)?P.results:[],b=Number(P.scannedChats)||0,l&&d==="search"){let N=document.activeElement?.matches?.("[data-mp-q]");if(Y(),N){let H=w.querySelector("[data-mp-q]");H&&(H.focus(),H.setSelectionRange(H.value.length,H.value.length))}}return!0}if(P.type==="meterActionResult"){let N=w.querySelector("[data-mp-toast]");return N&&(N.style.display=""),P.ok?G(P.action==="undo"?"\u5DF2\u64A4\u9500\u4E0A\u6B21\u538B\u7F29":"\u5DF2\u53D1\u9001 /compact \u538B\u7F29\u6307\u4EE4"):G(P.error||"\u64CD\u4F5C\u5931\u8D25"),!0}return!1},close(){$(!1)},destroy(){document.removeEventListener("click",V),document.removeEventListener("keydown",A),f&&clearTimeout(f),g&&clearTimeout(g);try{r.remove()}catch{}}}}var Dn="ag-gemini-pet-composer-css",go=`
${Di}
${Gi}
${Qi}
${oo}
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
${Pi}
${po}
`;var na="ag-gemini-pet-settings-sec",xo=new Set(["Appearance","\u5916\u89C2","\u5916\u89C0","\u5916\u89B3","General","\u901A\u7528","\u4E00\u822C"]);function un(){let e=Array.from(document.querySelectorAll('[data-testid="agent-input-box"] .surface-composer-card')).filter(n=>!n.closest('[data-testid="subagent-tab-conversation"]')),t=e.find(n=>n.offsetWidth>0&&n.offsetHeight>0);if(t||e[0])return t||e[0];let a=Array.from(document.querySelectorAll('[data-testid="agent-input-box"]')).filter(n=>!n.closest('[data-testid="subagent-tab-conversation"]'));return a.find(n=>n.offsetWidth>0&&n.offsetHeight>0)||a[0]||null}function fn(e){return e?e.closest('[data-testid="agent-input-box"]')||e:null}function Ya(){return!!document.querySelector('[role="dialog"]')}function wo(){let e=null;for(let n of document.querySelectorAll('[role="dialog"] h2'))if(xo.has((n.textContent||"").trim())&&(e=n.closest("div.p-6")||n.parentElement?.parentElement,e))break;if(!e)return null;let t=Array.from(e.querySelectorAll("div.space-y-2")).filter(n=>!n.id.startsWith("ag-cs-")&&n.id!==na&&!n.parentElement?.closest("div.space-y-2")),a=t[t.length-1];return{panel:e,mountParent:a?.parentElement||e}}async function ko(){try{let e=null;return typeof window.agPulseHost?.getMetrics=="function"&&(e=await window.agPulseHost.getMetrics({force:!1}).catch(()=>null)),!e&&typeof window.__agPrismMetricsBridge?.getMetrics=="function"&&(e=await window.__agPrismMetricsBridge.getMetrics({force:!1}).catch(()=>null)),e}catch{return null}}var Dl=/^(Allow|Allow Once|Always Allow|Approve|Approve & Proceed|Accept|Accept all|Accept All|Proceed|Run|Run command|Confirm|允许|仅此次允许|允许本次|始终允许|总是允许|同意|同意并继续|批准|批准并执行|继续|继续执行|运行|执行|执行方案|执行计划|确定|确认)(?:\s*\([^)]{1,16}\))?$/i,ql=/^(Confirm|Run|Accept|Proceed|继续|运行|执行|确定|确认)(?:\s*\([^)]{1,16}\))?$/i,uo=/^(Always Allow|始终允许|总是允许)(?:\s*\([^)]{1,16}\))?$/i,jl=/^(Reject|Deny|Decline|Cancel|Skip|拒绝|取消|跳过)(?:\s*\([^)]{1,16}\))?$/i,Hl=/^Cancel\s*\(Ctrl/i,Yl=/^(Proceed|Proceed with plan|Approve plan|Approve & Proceed|Accept plan|Execute plan|批准方案|批准并执行|同意方案|同意并继续|确认方案|确认执行|继续执行|执行计划|执行方案|开始执行)$/i,So='[data-lexical-editor="true"][contenteditable="true"], [contenteditable="true"], textarea',fo='button[type="submit"], button[aria-label="\u53D1\u9001"], button[aria-label="Send"], button[data-testid*="send" i]';function qn(e){return!!e?.closest?.("#ag-gemini-pet-dock")}function jn(e,t){if(!e)return null;if(typeof e.querySelectorAll=="function"){let n=Array.from(e.querySelectorAll(t)||[]).find(r=>!qn(r));if(n)return n}if(typeof e.querySelector=="function"){let a=e.querySelector(t);if(a&&!qn(a))return a}return null}function aa(e){return(e?.textContent||e?.getAttribute?.("aria-label")||e?.getAttribute?.("title")||"").replace(/\s+/g," ").trim()}function Ul(e){if(!e)return!1;try{if(e.querySelector?.("#"+na))return!0;let t=e.querySelectorAll?.("h2")||[];for(let a of t)if(xo.has((a.textContent||"").trim()))return!0}catch{}return!1}function Mo(e){if(!e||e.disabled||e.getAttribute?.("aria-disabled")==="true"||qn(e))return!1;let t=e.closest('[role="dialog"]');if(t&&Ul(t)||e.closest(".monaco-editor")||e.closest(".agy-aux-tab")||e.closest('[data-testid="background-task-row"]')||e.closest('[data-testid="conversation-row-sidebar"]')||e.closest('[data-testid="agent-input-box"]')||e.closest('nav, [role="navigation"], [role="menubar"], [role="tablist"], [role="toolbar"]'))return!1;let a=e.getBoundingClientRect();return a.width>8&&a.height>8}function ho(e){return!(!e||e===document.body||e===document.documentElement||e.tagName==="MAIN")}function Xl(e,t=6){if(!e||typeof e.querySelectorAll!="function")return!0;try{return e.querySelectorAll('button, [role="button"]').length<=t}catch{return!0}}function Hn(){try{let e=Array.from(document.querySelectorAll('button, [role="button"]')).filter(Mo),t=e.filter(i=>{let o=aa(i);return o.length>0&&o.length<=28&&Dl.test(o)}),a=e.filter(i=>{let o=aa(i);return o.length>0&&o.length<=24&&jl.test(o)&&!Hl.test(o)}),n=new Map;for(let i of t){let o=aa(i),l=ql.test(o),d=i.parentElement,p=d?.parentElement,h=p?.parentElement,u=c=>ho(c)&&(!l||Xl(c,6)),f=(u(d)?a.find(c=>d.contains(c)):null)||(u(p)?a.find(c=>p.contains(c)):null)||(!l&&ho(h)?a.find(c=>h.contains(c)):null);if(!f)continue;let v=n.get(f);(!v||uo.test(aa(v.allowBtn))&&!uo.test(o))&&n.set(f,{allowBtn:i,rejectBtn:f})}let r=Array.from(n.values());if(r.length===1)return{found:!0,unique:!0,allowBtn:r[0].allowBtn,rejectBtn:r[0].rejectBtn,allowLabel:aa(r[0].allowBtn).slice(0,24),rejectLabel:aa(r[0].rejectBtn).slice(0,24)};if(r.length>1)return{found:!0,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}catch{}return{found:!1,unique:!1,allowBtn:null,rejectBtn:null,allowLabel:"",rejectLabel:""}}function Yn(){try{let t=Array.from(document.querySelectorAll('button, [role="button"]')).filter(Mo).filter(a=>Yl.test(aa(a)));if(t.length===1)return{found:!0,unique:!0,proceedBtn:t[0],proceedLabel:aa(t[0]).slice(0,24)};if(t.length>1)return{found:!0,unique:!1,proceedBtn:null,proceedLabel:""}}catch{}return{found:!1,unique:!1,proceedBtn:null,proceedLabel:""}}function Pr(){try{let e=typeof location<"u"?String(location.pathname||""):"",t=/\/c\/([a-zA-Z0-9_-]+)/.exec(e);return t?t[1]:""}catch{return""}}function Gl(e=40){let t=[],a=new Set,n=r=>{let i=String(r||"").trim();!i||a.has(i)||(a.add(i),t.push(i))};try{let r=document.querySelectorAll?.('[data-testid="conversation-row-sidebar"][data-cascade-id]')||[];for(let i of r)if(n(i.getAttribute?.("data-cascade-id")),t.length>=e)return t}catch{}try{let r=document.querySelectorAll?.('a[href*="/c/"]')||[];for(let i of r){let o=String(i.getAttribute?.("href")||""),l=/^\/c\/([a-zA-Z0-9_-]+)(?:[?#]|$)/.exec(o);if(l&&(n(l[1]),t.length>=e))break}}catch{}return t}function Ha(e){return new Promise(t=>setTimeout(t,e))}function mo(e){let t=jn(e,'[data-testid="input-cancel-button"]');if(!t||t.disabled||t.getAttribute?.("aria-disabled")==="true")return!1;if(typeof t.getBoundingClientRect=="function"){let a=t.getBoundingClientRect();return a.width>0&&a.height>0}return!0}async function Ao(e,t=2400){let a=String(e||"").trim();if(!a||a.startsWith("target:")||a.startsWith("sidebar:"))return{switched:!0,alreadyActive:!0};if(Pr()===a)return{switched:!0,alreadyActive:!0};let n=null;try{let o=Array.from(document.querySelectorAll?.('[data-testid="conversation-row-sidebar"][data-cascade-id]')||[]).find(l=>String(l.getAttribute?.("data-cascade-id")||"").trim()===a)||null;o&&(n=o.querySelector?.('a[href*="/c/"]')||o)}catch{}if(!n)try{n=Array.from(document.querySelectorAll?.('a[href*="/c/"]')||[]).find(o=>{let l=String(o.getAttribute?.("href")||"");return l==="/c/"+a||l.startsWith("/c/"+a+"?")||l.startsWith("/c/"+a+"#")})||null}catch{}if(!n)return{switched:!1,reason:"conv_link_not_found"};try{n.click()}catch{return{switched:!1,reason:"switch_click_error"}}let r=Date.now()+Math.max(200,Number(t)||2400);for(;Date.now()<r;){if(Pr()===a){await Ha(180);let i=Date.now()+900;for(;Date.now()<i;){let o=fn(un());if(Hn().found||Yn().found||jn(o,So))break;await Ha(75)}return{switched:!0,alreadyActive:!1}}await Ha(80)}return{switched:!1,reason:"switch_timeout"}}function ja(e){return e?e.tagName==="TEXTAREA"||e.tagName==="INPUT"?String(e.value||"").trim():String(e.textContent||"").trim():""}function bo(e){if(!e||qn(e)||e.disabled||e.getAttribute?.("aria-disabled")==="true")return!1;if(typeof e.getBoundingClientRect=="function"){let t=e.getBoundingClientRect();if(t.width<=0||t.height<=0)return!1}return!0}function yo(e){if(!e)return null;if(typeof e.querySelectorAll=="function"){let a=Array.from(e.querySelectorAll(fo)||[]).find(bo);if(a)return a}if(typeof e.querySelector=="function"){let t=e.querySelector(fo);if(bo(t))return t}return null}async function vo(e){let t=String(e||"").trim();if(!t)return{submitted:!1,reason:"empty_reply"};let a=un(),n=fn(a);if(!n)return{submitted:!1,reason:"input_not_found"};if(mo(n))return{submitted:!1,reason:"agent_running"};let r=jn(n,So);if(!r)return{submitted:!1,reason:"editor_not_found"};if(ja(r).length>0){try{r.focus?.({preventScroll:!0})}catch{}return{submitted:!1,reason:"editor_not_empty"}}try{r.focus?.({preventScroll:!0})}catch{}if(r.tagName==="TEXTAREA"||r.tagName==="INPUT"){let d=r.tagName==="TEXTAREA"?globalThis.HTMLTextAreaElement?.prototype:globalThis.HTMLInputElement?.prototype,p=d?Object.getOwnPropertyDescriptor(d,"value")?.set:null;p?p.call(r,t):r.value=t;try{r.dispatchEvent?.(new Event("input",{bubbles:!0}))}catch{}}else{try{let p=typeof window<"u"?window.getSelection?.():null;if(p&&typeof document<"u"&&document.createRange){let h=document.createRange();h.selectNodeContents(r),h.collapse(!1),p.removeAllRanges(),p.addRange(h)}}catch{}let d=!1;try{d=!!document.execCommand?.("insertText",!1,t)}catch{}if(!d||ja(r).length===0)try{typeof InputEvent=="function"&&r.dispatchEvent?.(new InputEvent("beforeinput",{inputType:"insertText",data:t,bubbles:!0,cancelable:!0}))}catch{}if(ja(r).length===0)try{if(typeof ClipboardEvent=="function"&&typeof DataTransfer=="function"){let p=new DataTransfer;p.setData("text/plain",t),r.dispatchEvent?.(new ClipboardEvent("paste",{clipboardData:p,bubbles:!0,cancelable:!0}))}}catch{}}let i=ja(r).length>0;for(let d=0;d<3&&!i;d++)await Ha(80),i=ja(r).length>0;if(!i)return{submitted:!1,reason:"insert_failed"};let o=yo(n);for(let d=0;d<5&&!o;d++)await Ha(60),o=yo(n);if(o)try{o.click()}catch{return{submitted:!1,reason:"submit_click_error"}}else try{r.dispatchEvent?.(new KeyboardEvent("keydown",{key:"Enter",code:"Enter",keyCode:13,which:13,bubbles:!0,cancelable:!0}))}catch{return{submitted:!1,reason:"submit_key_error"}}let l=Date.now()+700;for(;Date.now()<l;)if(await Ha(70),ja(r).length===0||mo(n))return{submitted:!0,mode:"composer_reply",text:t};return{submitted:!1,reason:"submit_not_verified"}}var Wl=new Set(["run_command","write_file","edit_file","write_to_file","replace_file_content","multi_replace_file_content","delete_file","ui_approval","ls_waiting","\u53D1\u73B0\u5F85\u786E\u8BA4\u6309\u94AE","allow","reject","deny","cancel","run","ok"]);function Vl({expectedSummary:e="",expectedToolName:t="",expectedCommand:a=""}={}){let n=String(t||"").trim().toLowerCase();if(n==="ui_approval"||n==="ls_waiting")return[];let o=[a,e].filter(Boolean).join(" ").replace(/发现待确认按钮[^)]*\)/g," ").replace(/^(?:[a-z_]+:\s*)/i,"").split(/[\s:,;'"`()\[\]{}<>|&]+/).map(d=>d.trim()).filter(Boolean),l=[];for(let d of o){let p=d.toLowerCase();if(!(p.length<3||Wl.has(p))&&(l.includes(p)||l.push(p),l.length>=8))break}return l}function Zl(e,t={}){if(!e||!t||typeof t!="object")return{ok:!0,skipped:!0};let a=Vl(t);if(!a.length)return{ok:!0,skipped:!0};let n=e,r="";for(let o=0;o<6&&n;o++){let l=typeof n.textContent=="string"?n.textContent.replace(/\s+/g," ").trim():"";if(l.length>=12&&l.length<=4e3){r=l.toLowerCase();break}let d=n.parentElement;if(!d||typeof document<"u"&&d===document.body)break;n=d}return r?a.some(o=>r.includes(o))?{ok:!0,skipped:!1}:{ok:!1,reason:"approval_context_mismatch"}:{ok:!0,skipped:!0}}function Or(e,t="approval",a={}){let n=Hn(),r=null,i="not_found";if(n.found&&n.unique?r=e==="reject"?n.rejectBtn:n.allowBtn:n.found&&(i="not_unique"),!r&&t==="plan_review"&&e!=="reject"){let o=Yn();o.found&&o.unique?r=o.proceedBtn:o.found&&(i="not_unique")}if(!r)return{clicked:!1,reason:i};if(r.disabled||r.getAttribute?.("aria-disabled")==="true")return{clicked:!1,reason:"disabled"};if(t==="approval"&&e!=="reject"){let o=Zl(r,a);if(!o.ok)return{clicked:!1,reason:o.reason||"approval_context_mismatch"}}try{try{r.focus?.({preventScroll:!0})}catch{}return r.click(),{clicked:!0,label:aa(r).slice(0,24)}}catch{return{clicked:!1,reason:"click_error"}}}async function Eo(e,t="approval",{sessionId:a="",replyText:n="",expectedSummary:r="",expectedToolName:i="",expectedCommand:o=""}={}){let l=!1;if(a){let p=await Ao(a,1800);if(!p.switched)return{clicked:!1,reason:p.reason||"switch_failed",switched:!1};l=!p.alreadyActive}let d=Or(e,t,{expectedSummary:r,expectedToolName:i,expectedCommand:o});if(d.clicked)return{...d,mode:"button_click",switched:l};if(t==="plan_review"&&d.reason==="not_found"){if(e!=="reject"){let h=await vo(n||"\u786E\u8BA4\uFF0C\u6309\u6B64\u65B9\u6848\u7EE7\u7EED\u6267\u884C");return h.submitted?{clicked:!0,mode:"composer_reply",label:h.text.slice(0,24),switched:l}:{clicked:!1,reason:h.reason||"reply_failed",switched:l}}let p=String(n||"").trim();if(p){let h=await vo(p);return h.submitted?{clicked:!0,mode:"composer_reply",label:h.text.slice(0,24),switched:l}:{clicked:!1,reason:h.reason||"reply_failed",switched:l}}return Un("plan_review"),{clicked:!1,reason:"needs_feedback",focused:!0,switched:l}}return{clicked:!1,reason:d.reason||"not_found",switched:l}}function Fr(){let e=Hn(),t=Yn(),a=0;try{let n=document.querySelectorAll('[data-testid*="approval" i], [aria-label*="Waiting" i], [aria-label*="Approval" i]');for(let r of n){let i=String(r.getAttribute("aria-label")||"");/^close\b/i.test(i)||!r.closest("#ag-gemini-pet-dock")&&r.offsetWidth>0&&r.offsetHeight>0&&(a+=1)}}catch{}return{hasFocus:typeof document.hasFocus=="function"?document.hasFocus():!0,title:document.title||"",activeConversationId:Pr(),sidebarConversationIds:Gl(),visibleApproval:{found:e.found,unique:e.unique,allowLabel:e.allowLabel,rejectLabel:e.rejectLabel},visiblePlan:{found:t.found,unique:t.unique,proceedLabel:t.proceedLabel},sidebarPendingCount:a}}function Un(e="plan_review"){try{let t=e==="plan_review"?Yn():null,a=Hn(),n=e==="plan_review"&&t?.proceedBtn||a?.allowBtn||null;if(n){try{n.scrollIntoView?.({behavior:"smooth",block:"center"})}catch{}try{let o=n.style.outline,l=n.style.boxShadow;n.style.outline="2px solid #8FA2FF",n.style.boxShadow="0 0 0 4px rgba(143, 162, 255, 0.28)",setTimeout(()=>{try{n.style.outline=o,n.style.boxShadow=l}catch{}},1600)}catch{}try{n.focus?.({preventScroll:!0})}catch{}return{focused:!0,mode:"button",label:aa(n).slice(0,24)}}let r=un(),i=fn(r);if(i){try{i.scrollIntoView?.({behavior:"smooth",block:"end"})}catch{}let o=jn(i,'textarea, [contenteditable="true"], input');if(o)try{o.focus?.({preventScroll:!0})}catch{}return{focused:!0,mode:"input",label:""}}}catch{}return{focused:!1,mode:"none",label:""}}async function To(e="plan_review",{sessionId:t=""}={}){let a=!1;if(t){let n=await Ao(t,1800);a=!!(n.switched&&!n.alreadyActive)}return{...Un(e),switched:a}}function Lo({onHop:e}){let t=document.createElement("div");return t.className="gp-props",t.title="\u50CF\u7D20\u5C0F\u4F19\u4F34 & \u5C0F\u4ED9\u4EBA\u638C\u76C6\u683D \xB7 \u70B9\u4E00\u70B9\u4E00\u8D77\u8E66\u54D2\u55B5",t.innerHTML='<svg class="gp-pix-buddy" viewBox="0 0 18 14" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="11" height="8" fill="#d97757" /><rect x="1" y="6" width="2" height="1" fill="#d97757" /><rect x="2" y="7" width="1" height="1" fill="#d97757" /><rect x="1" y="8" width="2" height="1" fill="#d97757" /><rect x="14" y="7" width="3" height="2" fill="#d97757" /><rect x="6" y="4" width="1" height="3" fill="#18181b" /><rect x="10" y="4" width="1" height="3" fill="#18181b" /><rect x="4" y="10" width="1" height="4" fill="#d97757" /><rect x="6" y="10" width="1" height="4" fill="#d97757" /><rect x="10" y="10" width="1" height="4" fill="#d97757" /><rect x="12" y="10" width="1" height="4" fill="#d97757" /></svg><div class="gp-pix-catwrap"><svg class="gp-pix-cat" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="1" width="1" height="2" fill="#9b7ede" /><rect x="3" y="2" width="1" height="1" fill="#9b7ede" /><rect x="11" y="1" width="1" height="2" fill="#9b7ede" /><rect x="10" y="2" width="1" height="1" fill="#9b7ede" /><rect x="2" y="3" width="10" height="8" fill="#9b7ede" /><rect x="4" y="5" width="1" height="3" fill="#18181b" /><rect x="9" y="5" width="1" height="3" fill="#18181b" /><rect x="12" y="9" width="2" height="1" fill="#8b5cf6" /><rect x="13" y="4" width="1" height="5" fill="#8b5cf6" /><rect x="3" y="11" width="1" height="4" fill="#9b7ede" /><rect x="5" y="11" width="1" height="4" fill="#9b7ede" /><rect x="8" y="11" width="1" height="4" fill="#9b7ede" /><rect x="10" y="11" width="1" height="4" fill="#9b7ede" /></svg><svg class="gp-pix-cactus" viewBox="0 0 10 12" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="2" height="6" fill="#4ade80" /><rect x="5" y="3" width="1" height="5" fill="#86efac" /><rect x="1" y="4" width="1" height="3" fill="#4ade80" /><rect x="2" y="6" width="1" height="1" fill="#4ade80" /><rect x="7" y="5" width="1" height="2" fill="#22c55e" /><rect x="6" y="6" width="1" height="1" fill="#22c55e" /><rect x="1" y="8" width="8" height="1" fill="#a16207" /><rect x="2" y="9" width="6" height="2" fill="#854d0e" /><rect x="3" y="11" width="4" height="1" fill="#713f12" /></svg></div>',t.addEventListener("click",a=>{a.stopPropagation(),t.classList.remove("gp-props-hop"),t.offsetWidth,t.classList.add("gp-props-hop"),setTimeout(()=>t.classList.remove("gp-props-hop"),520),typeof e=="function"&&e()}),t}var Gn=Object.freeze({napeOrigin:"50% 8%",footOrigin:"50% 100%",stiffness:145,damping:9.5,velocityToAngleDeg:.036,maxTiltDeg:30,gravityStretchY:1.055,gravityPinchX:.968,holdSwayAmpDeg:3.6,holdSwayFreqHz:1.05,sleepEps:.02,landingDurationMs:360});function Xn(e,t,a){return Number.isFinite(e)?Math.max(t,Math.min(a,e)):t}function _o(e={}){let t={...Gn,...e},a=0,n=0,r=0;return{reset(){a=0,n=0,r=0},getState(){return{angleDeg:a,angularVelDeg:n,stretchBlend:r}},step(i,{vxPxPerSec:o=0,holding:l=!0,timeSec:d=0}={}){let p=Xn(i,.001,.05),h=Xn(o*t.velocityToAngleDeg,-t.maxTiltDeg,t.maxTiltDeg),u=l?Math.sin(d*Math.PI*2*t.holdSwayFreqHz)*t.holdSwayAmpDeg:0,f=Xn(h+u,-t.maxTiltDeg,t.maxTiltDeg),v=t.stiffness*(f-a)-t.damping*n;n+=v*p,a+=n*p,a>t.maxTiltDeg?(a=t.maxTiltDeg,n>0&&(n*=-.25)):a<-t.maxTiltDeg&&(a=-t.maxTiltDeg,n<0&&(n*=-.25));let c=l?1:0,m=Math.min(1,p*12);r+=(c-r)*m;let b=Math.min(.018,Math.abs(a)/t.maxTiltDeg*.018),g=1+(t.gravityStretchY-1+b)*r,s=1-(1-t.gravityPinchX+b*.5)*r,y=!l&&Math.abs(a)<t.sleepEps&&Math.abs(n)<t.sleepEps&&r<.01;return y?(a=0,n=0,r=0,{angleDeg:0,angularVelDeg:0,scaleX:1,scaleY:1,settled:!0}):{angleDeg:a,angularVelDeg:n,scaleX:s,scaleY:g,settled:y}}}}function Co(e,t=120){let a=Xn((Number(e)||0)/Math.max(1,t),0,1),n=1-Math.pow(1-a,1.6);return{scale:Number((1-n*.58).toFixed(3)),opacity:Number((.9-n*.74).toFixed(3)),blurPx:Number((2+n*3.5).toFixed(2))}}var Po=["\u55B5\uFF01\uFF1F\u5E72\u561B\u7A81\u7136\u6233\u6211\u5440\uFF5E","\uFF08\u8033\u6735\u6296\u4E86\u6296\uFF09\u5728\u5F85\u547D\u5462\u55B5\u2726","\u8981\u6478\u5934\u8BF7\u53CC\u51FB\uFF0C\u8981\u6362\u5730\u65B9\u5C31\u62CE\u8D77\u6211\u62D6\u8D70\u55B5\uFF5E","\u266A \u5C3E\u5DF4\u501F\u4F60\u634F\u4E00\u79D2\uFF0C\u4E0D\u8BB8\u62FD\u592A\u7528\u529B\uFF01","\u4E3B\u4EBA\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8BB0\u5F97\u591A\u559D\u6C34\u55B5\u{1F4A7}"];function Oo({dock:e,mainEl:t,mainImgEl:a,liveRigEl:n,shadowEl:r,rigEl:i,rigTailEl:o,rigLegLEl:l,rigLegREl:d,rigBodyEl:p,toastEl:h,toastTxtEl:u,fxEl:f,sprites:v,getState:c,isAlive:m,getCustomRight:b,setCustomRight:g,getCustomLift:s,setCustomLift:y,getManualPose:w,setManualPose:x,getFlipLeft:S,setFlipLeft:$,setWalkingDir:G,getCurrentAnchor:se,setLastActivityAt:B,getLastMainFile:te,setLastMainFile:L,getQuotaInfo:W,render:Y,setTempReaction:I,triggerHeadpat:X,onLandBounce:V,onSound:A,onInteraction:P,onAmbientPoke:N,onPokeEffect:H,onDragMotion:E,isAiActive:Z}){let J=!1,K=!1,ne=0,le=0,ge=54,D=0,T=0,O=0,z=0,R=0,j=0,M=0,k=0,U=0,Q=0,C=0,F=0,ae=_o(),re="",pe=440,fe=0,ye=null,xe=null,ve=0,Xe="";function Le(){let be=c()?.settings?.skin;return be&&be!=="default"?be:"default"}function ie(be){return!1}function he(be){let Oe=Le();if(Oe!=="default"){let Ge="skins/"+Oe+"/";return v[Ge+be]||v[Ge+"float.webp"]||v[Ge+"idle.webp"]||v[be]||v["idle.webp"]||""}return v[be]||v["idle.webp"]||""}function Me(be){let Oe=Le();!be&&Oe===Xe||(Xe=Oe,re="",o.src=he("rig-tail.webp"),l.src=he("rig-leg-l.webp"),d.src=he("rig-leg-r.webp"),p.src=he("rig-body.webp"))}Me(!0);function ke(be){let Oe=Le();return Oe!=="default"?!!v["skins/"+Oe+"/"+be]:!!v[be]}function Ne(){return ke("grab-nape-squint.webp")?"grab-nape-squint.webp":"dangle-1.webp"}function De(){return F>=9?{key:"redhot",file:"redhot.webp",toast:"\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",fx:"\u{1F4A2}",isGrab:!1}:F>=5?{key:"dizzy",file:"dizzy.webp",toast:"\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",fx:"\u{1F4AB}",isGrab:!1}:{key:"grab_nape",file:Ne(),toast:"\u545C\u54C7\u54C7\u522B\u62CE\u4EBA\u5BB6\u540E\u9888\u76AE\u561B >_<",fx:"\u{1F4A6}",isGrab:!0}}function $e(be){if(fe=0,!m()||!J||!K)return;Me(!1);let Oe=typeof be=="number"?be:performance.now(),Ge=Q?Math.min(.05,Math.max(.001,(Oe-Q)/1e3)):1/60;Q=Oe;let je=ae.step(Ge,{vxPxPerSec:U,holding:!0,timeSec:Oe/1e3});C=je.angleDeg;try{E?.({vx:U,angleDeg:je.angleDeg})}catch{}U*=.72,Math.abs(U)<4&&(U=0);let st=De(),He=Le(),Ke=st.file;e.style.transform="translate3d("+T.toFixed(1)+"px,"+O.toFixed(1)+"px,0)",t.style.transformOrigin=Gn.napeOrigin,t.style.transform="rotate("+je.angleDeg.toFixed(2)+"deg) scale("+je.scaleX.toFixed(3)+","+je.scaleY.toFixed(3)+")";let ct=Math.max(8,z),rt=Co(ct,160);r.style.display="",r.style.transform="translate3d(0,"+Math.min(92,ct).toFixed(1)+"px,0) rotate("+(-je.angleDeg).toFixed(2)+"deg) scale("+rt.scale+")",r.style.opacity=String(rt.opacity),i.style.display!=="none"&&(i.style.display="none"),a.style.display!==""&&(a.style.display=""),a.style.transform=S()?"scaleX(-1)":"";let gt=He+":"+st.key;if(gt!==re){re=gt;let Je=he(Ke);Je&&(L(He+":"+Ke),a.src=Je),Y(!0),h.style.display="",h.setAttribute("data-mood",st.key==="redhot"||st.key==="dizzy"?"warn":"soft"),u.textContent=st.toast,st.fx?(f.style.display="",f.textContent=st.fx):f.style.display="none"}J&&K&&(fe=requestAnimationFrame($e))}function nt(){!fe&&J&&K&&(fe=requestAnimationFrame($e))}let Ze=be=>{if(be.button===0){be.preventDefault(),be.stopPropagation(),ye&&(clearTimeout(ye),ye=null),e.style.transition="",e.style.transform="",J=!0,K=!1,ne=be.clientX,le=be.clientY,T=0,O=0,z=0,j=be.clientX,M=performance.now(),k=0,U=0,Q=0,C=0,ae.reset();try{E?.({vx:0,angleDeg:0})}catch{}F=0,ge=b(),D=s(),pe=Math.max(20,(se()?.clientWidth||520)-84),R=Date.now(),B(R),G(0)}},Et=be=>{if(!J)return;if((be.buttons&1)===0){dt(be);return}let Oe=be.clientX-ne,Ge=be.clientY-le;if(!K&&Math.hypot(Oe,Ge)>5){K=!0,xe&&(clearTimeout(xe),xe=null),e.classList.add("gp-no-trans"),re="",t.className="gp-main gp-dragged",t.style.transformOrigin=Gn.napeOrigin,n&&(n.style.display="none"),a.style.display!==""&&(a.style.display=""),Q=performance.now();try{A?.("BOING")}catch{}try{P?.("drag")}catch{}}if(!K)return;let je=Math.max(4,Math.min(pe,ge-Oe)),st=Math.max(-16,Math.min(260,D-Ge));T=ge-je,O=-(st-D),z=st;let He=performance.now(),Ke=Math.max(.008,(He-M)/1e3);M=He;let ct=be.clientX-j;j=be.clientX,Math.abs(ct)>7&&Math.abs(k)>7&&ct>0!=k>0?F=Math.min(14,F+2):Math.abs(ct)<2&&(F=Math.max(0,F-.15)),Math.abs(ct)>2&&(k=ct,$(ct<-3));let rt=Math.max(-1800,Math.min(1800,ct/Ke));U=U*.45+rt*.55,nt()},dt=be=>{if(!J)return;fe&&(cancelAnimationFrame(fe),fe=0);let Oe=K||be&&typeof be.clientX=="number"&&Math.hypot(be.clientX-ne,be.clientY-le)>=5,Ge=Math.max(20,(se()?.clientWidth||520)-84),je=Math.max(4,Math.min(Ge,ge-T)),st=Math.max(-16,Math.min(260,D-O));J=!1,K=!1,re="",C=0,U=0,z=0,Q=0,ae.reset();try{E?.({vx:0,angleDeg:0})}catch{}if(t.style.transform="",t.style.transformOrigin="",t.classList.remove("gp-dragged"),r.style.transform="",r.style.opacity="",r.style.display="",f.style.display="none",f.textContent="",!Oe){e.classList.remove("gp-no-trans"),xe&&clearTimeout(xe),xe=setTimeout(()=>{if(xe=null,typeof Z=="function"&&Z())return;let He=c();if(He?.chatOnline&&He?.settings?.ambientAiEnabled!==!1&&typeof N=="function"){I("happy","\u55B5\u545C~\u7A81\u7136\u6233\u4EBA\u5BB6\u5E72\u561B\u5440 >///<",6500,"\u{1F4AD}");try{H?.("poke")}catch{}try{A?.("CHIME")}catch{}try{P?.("poke")}catch{}try{N("poke")}catch{}return}let Ke=W(),ct=ve%5;if(ve++,ct===0)I("drink","\u5428\u5428\u5428\uFF5E\u51B0\u5976\u8336\u5145\u80FD\u55B5\u{1F4A7}",3200,"\u{1F4A7}");else if(ct===1)I("stretch","\u4F38\u2014\u2014\u4E2A\u2014\u2014\u5927\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726");else if(ct===2&&(Ke||He?.main?.turnTokenReport)){let rt=He?.main?.turnTokenReport?He.main.turnTokenReport+(Ke?" | "+Ke.summaryText:""):"\u{1F50B} "+Ke.summaryText;I(Ke?.isLow?"tired":"happy",rt,4e3,"\u{1F4CA}");try{H?.("poke")}catch{}}else if(ct===3){I("puffed","\u54FC\uFF01\u522B\u8001\u6233\u4EBA\u5BB6\u8138\u988A\u561B\u8981\u9F13\u5305\u4E86\u55B5(\uFF61\u2022\u02C7\u2038\u02C7\u2022\uFF61)",2800,"\u{1F4A2}");try{H?.("poke")}catch{}}else{let rt=Po[Math.floor(Math.random()*Po.length)];I("surprised",rt,2800,"\u2726");try{H?.("poke")}catch{}}try{A?.("CHIME")}catch{}try{P?.("poke")}catch{}},230);return}g(je),y(0),T=0,O=0;try{if(F>=8){try{A?.("ANGRY")}catch{}try{P?.("shake_redhot")}catch{}I("redhot","\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u5FEB\u53CC\u51FB\u6478\u5934\u624D\u6D88\u6C14\u55B5\uFF01\uFF01",6e3,"\u{1F4A2}")}else if(F>=5){try{A?.("ANGRY")}catch{}try{P?.("shake_dizzy")}catch{}I("dizzy","\u6655\u4E4E\u4E4E\u7684\u2026\u53CC\u51FB\u6478\u5934\u5E2E\u6211\u9192\u9192\u795E\u55B5 >_<",4800,"\u{1F4AB}")}else Y(!0)}catch(He){try{console.error("[gemini-pet] rig-physics onUp render failed:",He)}catch{}let Ke=he("idle.webp");Ke&&(a.src=Ke),e.classList.remove("gp-no-trans"),e.style.transform="",e.style.transition=""}if(st!==0){let He=Math.round(Math.min(440,Math.max(170,140+Math.abs(st)*1.3)));e.classList.add("gp-no-trans"),e.style.transform="translate3d(0px,"+(-st).toFixed(1)+"px,0)",e.offsetHeight,e.classList.remove("gp-no-trans"),e.style.transition="transform "+He+"ms cubic-bezier(0.32, 0, 0.84, 0.48)",e.style.transform="translate3d(0px,0px,0)",ye&&clearTimeout(ye),ye=setTimeout(()=>{ye=null,e.style.transition="",e.style.transform="",V(420)},He)}else e.classList.remove("gp-no-trans"),e.style.transform="",V(380)};t.addEventListener("mousedown",Ze),t.addEventListener("contextmenu",be=>{be.preventDefault(),be.stopPropagation();let Oe=w()==="loaf"?"":"loaf";x(Oe),y(0),B(Date.now());try{P?.(Oe==="loaf"?"loaf":"stand")}catch{}I(Oe==="loaf"?"loaf":"happy",Oe==="loaf"?"\u8DB4\u5728\u8F93\u5165\u6846\u8FB9\u4E0A\u6B47\u4F1A\u513F\u55B5\uFF5E":"\u7AD9\u8D77\u6765\u4F38\u5C55\u4E00\u4E0B\u55B5\u2726",1800,"\u2726")}),t.addEventListener("dblclick",be=>{be.stopPropagation(),xe&&(clearTimeout(xe),xe=null),!(J||K)&&X()});let Wt=()=>{document.hidden&&J&&dt()};return window.addEventListener("mousemove",Et),window.addEventListener("mouseup",dt),window.addEventListener("pointercancel",dt),window.addEventListener("blur",dt),document.addEventListener("visibilitychange",Wt),{getActiveSkin:Le,resolveSprite:he,syncRigSkin:Me,isDragging:()=>J,isDragMoved:()=>K,getDragTiltDeg:()=>C,getShakeScore:()=>F,setShakeScore:be=>{F=be},cleanup(){try{fe&&cancelAnimationFrame(fe),fe=0}catch{}try{xe&&clearTimeout(xe)}catch{}try{ye&&clearTimeout(ye)}catch{}try{window.removeEventListener("mousemove",Et)}catch{}try{window.removeEventListener("mouseup",dt)}catch{}try{window.removeEventListener("pointercancel",dt)}catch{}try{window.removeEventListener("blur",dt)}catch{}try{document.removeEventListener("visibilitychange",Wt)}catch{}}}}var Fo={default:{dark:{accent:"#8FA2FF",soft:"rgba(143, 162, 255, 0.18)",ring:"rgba(143, 162, 255, 0.45)",fg:"#0f172a"},light:{accent:"#4F46E5",soft:"rgba(79, 70, 229, 0.14)",ring:"rgba(79, 70, 229, 0.42)",fg:"#ffffff"}},sakura:{dark:{accent:"#FF9EBB",soft:"rgba(255, 158, 187, 0.20)",ring:"rgba(255, 158, 187, 0.48)",fg:"#1f1020"},light:{accent:"#C81E68",soft:"rgba(200, 30, 104, 0.14)",ring:"rgba(200, 30, 104, 0.42)",fg:"#ffffff"}},cyber:{dark:{accent:"#5EEAD4",soft:"rgba(94, 234, 212, 0.18)",ring:"rgba(94, 234, 212, 0.45)",fg:"#06201e"},light:{accent:"#0F766E",soft:"rgba(15, 118, 110, 0.14)",ring:"rgba(15, 118, 110, 0.42)",fg:"#ffffff"}},moonlight:{dark:{accent:"#E8C987",soft:"rgba(232, 201, 135, 0.20)",ring:"rgba(232, 201, 135, 0.48)",fg:"#1e1608"},light:{accent:"#B45309",soft:"rgba(180, 83, 9, 0.14)",ring:"rgba(180, 83, 9, 0.42)",fg:"#ffffff"}}};function Wn(e,t=!1){let a=Fo[e]||Fo.default;return t?a.light:a.dark}function Vn(e,t,a=!1){if(!e)return Wn(t,a);let n=Wn(t,a);return e.style.setProperty("--pet-accent",n.accent),e.style.setProperty("--pet-accent-soft",n.soft),e.style.setProperty("--pet-accent-ring",n.ring),e.style.setProperty("--pet-accent-fg",n.fg),n}function Bo(e){let t=String(e||"").trim().toLowerCase().replace(/^\[|\]$/g,"").split("%")[0];if(!t)return!0;if(/^\d{1,3}(\.\d{1,3}){3}$/.test(t)){let a=t.split(".").map(Number);if(a.some(i=>!Number.isInteger(i)||i<0||i>255))return!0;let[n,r]=a;return n===0||n===10||n===127||n===100&&r>=64&&r<=127||n===169&&r===254||n===172&&r>=16&&r<=31||n===192&&r===168||n>=224}if(t.includes(":")){if(t==="::"||t==="::1"||t==="0:0:0:0:0:0:0:0"||t==="0:0:0:0:0:0:0:1")return!0;let a=/^::ffff:(\d+\.\d+\.\d+\.\d+)$/i.exec(t);if(a)return Bo(a[1]);if(/^::ffff:[0-9a-f]{1,4}:[0-9a-f]{1,4}$/i.test(t))return!0;let n=parseInt(t.split(":")[0]||"0",16);if(Number.isFinite(n)&&((n&65024)===64512||(n&65472)===65152||(n&65280)===65280))return!0}return!1}function Ro(e){let t=String(e||"").trim();if(!t)return{ok:!0,empty:!0,error:""};if(!/^https?:\/\//i.test(t))return{ok:!1,empty:!1,error:"URL \u9700\u4EE5 http:// \u6216 https:// \u5F00\u5934"};let a;try{a=new URL(t)}catch{return{ok:!1,empty:!1,error:"Webhook URL \u683C\u5F0F\u65E0\u6548"}}if(a.protocol!=="http:"&&a.protocol!=="https:")return{ok:!1,empty:!1,error:"URL \u9700\u4EE5 http:// \u6216 https:// \u5F00\u5934"};if(a.username||a.password)return{ok:!1,empty:!1,error:"\u4E0D\u652F\u6301\u5305\u542B\u8D26\u53F7\u5BC6\u7801\u7684 Webhook \u5730\u5740"};let n=String(a.hostname||"").trim().toLowerCase().replace(/^\[|\]$/g,"").replace(/\.+$/,"");return!n||!n.includes(".")&&!n.includes(":")||n==="localhost"||n.endsWith(".localhost")||n.endsWith(".local")||n.endsWith(".internal")||n==="metadata.google.internal"||Bo(n)?{ok:!1,empty:!1,error:"\u4E0D\u652F\u6301\u672C\u673A\u3001\u5185\u7F51\u6216\u53D7\u7981\u6B62\u7684 Webhook \u5730\u5740"}:{ok:!0,empty:!1,error:""}}function Re(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Kl(e){try{let t=[e,e?.parentElement,document.body,document.documentElement];for(let a of t){if(!a)continue;let n=getComputedStyle(a).backgroundColor,r=n&&n.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([0-9.]+))?\)/i);if(!r||(r[4]===void 0?1:Number(r[4]))<.2)continue;return .299*Number(r[1])+.587*Number(r[2])+.114*Number(r[3])>145}}catch{}return!1}function St(e,t,a){return'<button type="button" class="gps-toggle" role="switch" aria-checked="'+(t?"true":"false")+'" aria-label="'+Re(a)+'" '+e+'="1"></button>'}function Ue(e){return e?'<span class="gps-help" title="'+Re(e)+'" aria-label="'+Re(e)+'">?</span>':""}function zo(e){if(!e)return"";let t=[];return typeof e.fivePct=="number"&&t.push("5h "+e.fivePct+"%"),typeof e.weekPct=="number"&&t.push("\u5468 "+e.weekPct+"%"),t.length?t.join(" \xB7 "):e.summaryText||""}var $o="gp_settings_collapsed_v1",Jl=[{id:"bark",label:"Bark",url:"https://api.day.app/<KEY>/"},{id:"ntfy",label:"ntfy",url:"https://ntfy.sh/<TOPIC>"},{id:"feishu",label:"\u98DE\u4E66",url:"https://open.feishu.cn/open-apis/bot/v2/hook/<TOKEN>"},{id:"dingtalk",label:"\u9489\u9489",url:"https://oapi.dingtalk.com/robot/send?access_token=<TOKEN>"},{id:"telegram",label:"Telegram",url:"https://api.telegram.org/bot<BOT_TOKEN>/sendMessage?chat_id=<CHAT_ID>"}];function Ql(e){let t=String(e||"").trim().toLowerCase();return t?t.includes("feishu.cn")||t.includes("larksuite.com")?"\u5DF2\u914D\u7F6E \xB7 \u98DE\u4E66":t.includes("dingtalk.com")?"\u5DF2\u914D\u7F6E \xB7 \u9489\u9489":t.includes("api.telegram.org")?"\u5DF2\u914D\u7F6E \xB7 Telegram":t.includes("api.day.app")||t.includes("/push")?"\u5DF2\u914D\u7F6E \xB7 Bark":t.includes("ntfy.")?"\u5DF2\u914D\u7F6E \xB7 ntfy":"\u5DF2\u914D\u7F6E \xB7 \u81EA\u5B9A\u4E49":"\u672A\u914D\u7F6E"}function ep(){try{let e=globalThis.localStorage?.getItem?.($o);if(e==="0"||e==="false")return!1}catch{}return!0}function tp(e){try{globalThis.localStorage?.setItem?.($o,e?"1":"0")}catch{}}function Io({getState:e,sendCmd:t,getQuotaThreshold:a,getQuotaInfo:n,reEvaluateQuota:r,getManualPose:i,setManualPose:o,resetPetPosition:l,onPersonaPreview:d=null,findMount:p=wo,defaultExpanded:h=!1,render:u}){let f="",v="appearance",c=h?!1:ep(),m=!1,b=!1,g="",s=!1,y=!1,w=!1,x=!1,S="",$=null,G=new Map;function se(I,X,V){let A=Kl(X);return I.setAttribute("data-gps-theme",A?"light":"dark"),Vn(I,V,A),A}function B(I,X="global"){S=X;let V=I.querySelector('[data-gps-saved="1"]');V&&V.classList.add("show"),$&&clearTimeout($),$=setTimeout(()=>{S="";let A=document.getElementById(na)?.querySelector('[data-gps-saved="1"]');A&&A.classList.remove("show")},1200)}function te(I,X,V){I&&I.addEventListener("click",A=>{if(A.stopPropagation(),I.dataset.armed==="1"){I.dataset.armed="";let N=G.get(I);N&&clearTimeout(N),G.delete(I),I.textContent=X,V();return}I.dataset.armed="1",I.textContent="\u518D\u70B9\u786E\u8BA4";let P=setTimeout(()=>{I.dataset.armed="",I.textContent=X,G.delete(I)},2600);G.set(I,P)})}function L(I,X){let V=X?.closest?.('[role="dialog"]')||I.closest?.('[role="dialog"]');if(V){let A=V.querySelector('button[aria-label*="Close" i], button[aria-label*="\u5173\u95ED"], button[title*="Close" i], button[title*="\u5173\u95ED"]');if(A&&!I.contains(A)){A.click();return}try{V.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",code:"Escape",bubbles:!0,cancelable:!0}))}catch{}}}function W(){let I=p();if(!I)return!1;let{panel:X,mountParent:V}=I,A=document.getElementById(na);if(A&&!X.contains(A)){try{A.remove()}catch{}A=null}A||(A=document.createElement("div"),A.id=na,A.className="space-y-2",A.setAttribute("data-ag-no-i18n",""),A.setAttribute("data-ag-owned","1"),A.setAttribute("data-prism-ignore","1"),V.appendChild(A),f="");let P=e(),N=P?.settings||{},H=N.skin||"default",E=N.headAccessory||"auto",Z=se(A,X,H),J=document.activeElement;if(J&&A.contains(J)&&/^(INPUT|TEXTAREA|SELECT)$/i.test(J.tagName))return!0;let K=P?.energy||{},ne=P?.memory||{},le=Array.isArray(ne.facts)?ne.facts:[],ge=P?.affinity||{},D=N.chatProvider||{},T=Array.isArray(P?.tonePresets)&&P.tonePresets.length?P.tonePresets:[{id:"catgirl",label:"\u539F\u7248\u732B\u5A18"},{id:"roast_dev",label:"\u6BD2\u820C\u5F00\u53D1\u642D\u5B50"},{id:"gentle_senpai",label:"\u6E29\u67D4\u5B66\u59D0"},{id:"tsundere",label:"\u50B2\u5A07\u732B\u5A18"},{id:"genki",label:"\u5143\u6C14\u5C11\u5973"},{id:"concise",label:"\u7B80\u6D01\u52A9\u624B"}],O=N.tonePreset||"catgirl",z=N.customPrompt||"",R=N.bubbleActivity||"normal",j=N.soundEnabled!==!1,M=N.crossSessionAlert!==!1,k=N.bgPlanAlert||"approval_and_plan",U=N.alertSound!==!1,Q=Number(N.approvalRemindSec??120),C=N.ambientAiEnabled!==!1,F=!!N.quickChatPill,ae=N.ambientCooldown||"normal",re=Number(N.ambientDailyCap??80),pe=N.sceneAwareness!==!1,fe=N.subagentDialogue!==!1,ye=N.awayWebhookUrl||"",xe=N.webhookOnAutoCompact!==!1,ve=N.webhookOnQuotaAlert!==!1,Xe=Ql(ye),Le=Jl.map(q=>'<button type="button" class="gps-ghost-btn" data-gps-wh-tpl="'+Re(q.url)+'" title="\u586B\u5165 '+Re(q.label)+' \u6A21\u677F">'+Re(q.label)+"</button>").join(""),ie=P?.ambientStats||{},he=Number(ie.todayCalls||0),Me=D.protocol==="openai"?"openai":"gemini",ke=a(),Ne=N.tokenReport!==!1,De=N.compactNotify!==!1,$e=N.desktopAttach!==!1,nt=N.typingSync!==!1,Ze=Number(N.pomodoroMin??45),Et=N.pixelProps===!0,dt=!!N.staticFocusMode,Wt=n(),be=N.displayMode||"both",Oe=N.praiseMode!==!1,Ge=N.quotaAlert!==!1,je=Number(P?.totalPendingCount||0),st=Array.isArray(P?.availableSkins)&&P.availableSkins.length?P.availableSkins:[{id:"default",name:"\u661F\u5149\u539F\u7248"},{id:"sakura",name:"\u6A31\u82B1\u7C89\u604B"},{id:"cyber",name:"\u8D5B\u535A\u51B0\u84DD"},{id:"moonlight",name:"\u6708\u5149\u94F6\u767D"}],He=JSON.stringify({tab:v,col:c,pf:m,wf:b,mf:y,rf:w,df:x,whu:ye,whc:xe,whq:ve,wht:g,whg:s,dm:be,pm:Oe,qa:Ge,tr:Ne,cmp:De,stf:dt,lt:Z,at:$e,ts:nt,pmo:Ze,sk:H,ha:E,skins:st.map(q=>q.id+":"+q.name),pp:Et,qth:ke,qt:zo(Wt),dr:!!N.desktopRunning,mp:i()||"",wm:K.workMinutes||0,tp:O,cp:z,ba:R,snd:j,pr:Me,bu:D.baseUrl||"",md:D.model||"",ak:!!D.apiKeyConfigured,af:ge.label||"",fc:le.map(q=>q.id+":"+q.text),co:!!P?.chatOnline,cs:M,bp:k,as:U,rs:Q,am:C,qc:F,ac:ae,ap:re,atd:he,sc:pe,sd:fe,pc:je});if(He===f&&A.childElementCount>0)return!0;f=He;let Ke=st.map(q=>{let me=Wn(q.id,Z).accent;return'<button type="button" class="gps-skin-pill '+(H===q.id?"active":"")+'" data-gps-skin="'+Re(q.id)+'" title="'+Re(q.description||q.name)+'"><span class="gps-skin-swatch" style="background:'+Re(me)+'"></span><span>'+Re(q.name||q.id)+"</span></button>"}).join(""),ct=T.map(q=>'<button type="button" class="gps-pill-btn '+(q.id===O?"active":"")+'" data-gps-tone-btn="'+Re(q.id)+'" title="'+Re(q.desc||q.label)+'">'+Re(q.label)+"</button>").join(""),rt=le.length?le.map(q=>'<span class="gps-fact-chip">'+Re(q.text||q)+'<button type="button" class="gps-fact-del" data-gps-del-fact="'+Re(q.id||"")+'" title="\u5FD8\u6389\u8FD9\u6761\u8BB0\u5FC6">\xD7</button></span>').join(""):'<span class="gps-empty-note">\u6682\u65E0\u957F\u671F\u8BB0\u5FC6\uFF0C\u65E5\u5E38\u966A\u4F34\u4E2D\u4F1A\u81EA\u52A8\u8BB0\u5F55\u4E2A\u4EBA\u4E60\u60EF</span>',gt=be==="both"?"\u53CC\u5F00":be==="desktop"?"\u4EC5\u684C\u9762":"\u4EC5\u5185\u7F6E",Je=N.desktopRunning?"\u684C\u9762\u5728\u7EBF":gt,Ka=st.find(q=>q.id===H)?.name||H,_a=zo(Wt),bt=(ge.label||"Lv.1")+" \xB7 \u4E13\u6CE8 "+(K.workMinutes||0)+"m"+(_a?" \xB7 "+_a:""),Vt=z.trim().length,Zt=Vt?"\u5DF2\u586B "+Vt+" \u5B57":"\u70B9\u51FB\u8865\u5145\u79F0\u547C\u4E0E\u504F\u597D",Ca=he+"/"+(re===0?"\u221E":re),ua=D.model||"gemini-flash-lite-latest",Dt=(Me==="openai"?"OpenAI":"Gemini")+" \xB7 "+ua+(D.apiKeyConfigured?" \xB7 \u5DF2\u914DKey":""),Qe="\u5938\u5938 \xB7 Token \xB7 \u81EA\u52A8\u538B\u7F29 \xB7 "+(Ge?"\u4F4E\u989D\u5EA6<"+ke+"%":"\u9884\u8B66\u5173"),Pa=Cr.map(q=>'<button type="button" class="gps-btn '+(E===q.id?"active":"")+'" data-gps-head-acc="'+Re(q.id)+'" title="'+Re(q.title)+'">'+Re(q.label)+"</button>").join(""),zt="";v==="appearance"?zt='<div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u89D2\u8272\u6362\u88C5\u76AE\u80A4</span>'+Ue("\u5207\u6362\u76AE\u80A4\u5B9E\u65F6\u540C\u6B65\u4E3B\u9898\u70B9\u7F00\u8272\uFF0C\u652F\u6301\u70ED\u63D2\u62D4 skins \u76EE\u5F55")+'</div><div class="gps-skin-row">'+Ke+'</div></div><div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u5934\u9876\u5C0F\u914D\u9970</span>'+Ue("\u76AE\u80A4\u81EA\u9002\u5E94\u77E2\u91CF\u5934\u9970\uFF0C\u81EA\u52A8\u6A21\u5F0F\u5728\u6DF1\u591C\u6216\u6253\u76F9\u65F6\u6234\u4E0A\u661F\u6708\u5C0F\u7761\u5E3D")+'</div><div class="gps-tone-wrap">'+Pa+'</div></div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u663E\u793A\u6A21\u5F0F</span>'+Ue("\u9009\u62E9\u8F93\u5165\u6846\u8FB9\u6CBF\u5185\u7F6E\u3001Windows \u684C\u9762\u60AC\u6D6E\u5BA0\u6216\u53CC\u5F00")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(be==="in_app"?"active":"")+'" data-gps-mode="in_app">\u4EC5\u5185\u7F6E</button><button type="button" class="gps-btn '+(be==="desktop"?"active":"")+'" data-gps-mode="desktop">\u4EC5\u684C\u9762</button><button type="button" class="gps-btn '+(be==="both"?"active":"")+'" data-gps-mode="both">\u53CC\u5F00</button></div></div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u8F93\u5165\u6846\u59FF\u6001</span>'+Ue("\u652F\u6301\u6309\u4F4F\u62D6\u62FD\u3001\u53F3\u952E\u5207\u6362\u8DB4\u7740\u4E0E\u53CC\u51FB\u6478\u5934")+'</div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(i()===""?"active":"")+'" data-gps-pose="stand">\u7AD9\u7ACB</button><button type="button" class="gps-btn '+(i()==="loaf"?"active":"")+'" data-gps-pose="loaf">\u6258\u816E\u8DB4\u7740</button></div><button type="button" class="gps-ghost-btn" data-gps-reset="1" title="\u5C06\u8F93\u5165\u6846\u8FB9\u6CBF\u5C0F\u5BA0\u6062\u590D\u5230\u9ED8\u8BA4\u4F4D\u7F6E">\u5F52\u4F4D</button></div></div><div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u5FEB\u6377\u6302\u4EF6\u4E0E\u8054\u52A8</span>'+Ue("\u63A7\u5236\u684C\u9762\u78C1\u5438\u8D34\u5408\u3001\u6572\u7801\u8282\u594F\u8DDF\u968F\u4E0E\u50CF\u7D20\u5C0F\u6302\u4EF6")+'</div><div class="gps-grid-3"><div class="gps-cap-toggle" title="\u684C\u9762\u5BA0\u81EA\u52A8\u8D34\u5408\u6D3B\u8DC3\u7A97\u53E3\u4E0A\u6CBF"><span>\u684C\u9762\u78C1\u5438</span>'+St("data-gps-attach-toggle",$e,"\u684C\u9762\u78C1\u5438")+'</div><div class="gps-cap-toggle" title="\u968F\u952E\u76D8\u8F93\u5165\u8282\u594F\u8F7B\u5FEB\u5F8B\u52A8"><span>\u6572\u7801\u540C\u6B65</span>'+St("data-gps-typing-toggle",nt,"\u6572\u7801\u540C\u6B65")+'</div><div class="gps-cap-toggle" title="\u5728\u8F93\u5165\u6846\u4E0A\u6CBF\u663E\u793A\u50CF\u7D20\u5C0F\u732B\u3001\u5C0F\u602A\u4E0E\u76C6\u683D"><span>\u50CF\u7D20\u6302\u4EF6</span>'+St("data-gps-props-toggle",Et,"\u50CF\u7D20\u5C0F\u4F19\u4F34\u6302\u4EF6")+"</div></div></div>":v==="ai"?zt='<div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u4F34\u968F\u5F0F\u771F AI</span>'+Ue("\u70B9\u51FB\u684C\u5BA0\u3001\u62A5\u9519\u8FDE\u51FB\u6216\u957F\u4EFB\u52A1\u6536\u5DE5\u65F6\u4E3B\u52A8\u81EA\u7136\u642D\u8BDD\uFF0C\u9644\u4E00\u952E\u63A5\u832C\u80F6\u56CA")+"</div>"+St("data-gps-amb-toggle",C,"\u4F34\u968F\u5F0F\u771F AI")+'</div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u5E38\u9A7B\u968F\u624B\u804A\u80F6\u56CA</span>'+Ue("\u5F00\u542F\u540E\u5728\u684C\u5BA0\u65C1\u5E38\u9A7B\u300C\u968F\u624B\u804A\u300D\u5165\u53E3\uFF1B\u5173\u95ED\u65F6\u60AC\u505C\u684C\u5BA0\u6216\u6309 Alt+G \u547C\u51FA")+"</div>"+St("data-gps-quickchat-toggle",F,"\u5E38\u9A7B\u968F\u624B\u804A\u80F6\u56CA")+'</div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u6C14\u6CE1\u6D3B\u8DC3\u5EA6</span>'+Ue("\u63A7\u5236\u65E5\u5E38\u96F6\u6D88\u8017\u672C\u5730\u5192\u6CE1\u95F2\u804A\u9891\u7387")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(R==="quiet"?"active":"")+'" data-gps-activity="quiet">\u5B89\u9759</button><button type="button" class="gps-btn '+(R==="normal"?"active":"")+'" data-gps-activity="normal">\u9002\u4E2D</button><button type="button" class="gps-btn '+(R==="lively"?"active":"")+'" data-gps-activity="lively">\u6D3B\u6CFC</button></div></div><div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u4EBA\u8BBE\u8BED\u6C14\u9884\u8BBE</span>'+Ue("\u5207\u6362\u5BF9\u8BDD\u4E0E\u4F34\u968F\u65C1\u767D\u7684\u53E3\u543B\u98CE\u683C")+'</div><div class="gps-tone-wrap">'+ct+'</div></div><div class="gps-row"><div class="gps-dual"><div class="gps-dual-cell"><div class="gps-label-row"><span class="gps-label">\u4E3B\u52A8\u51B7\u5374</span>'+Ue("\u4E3B\u52A8\u642D\u8BDD\u6700\u5C0F\u89E6\u53D1\u95F4\u9694")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(ae==="quiet"?"active":"")+'" data-gps-ambcd="quiet">6m</button><button type="button" class="gps-btn '+(ae==="normal"?"active":"")+'" data-gps-ambcd="normal">3m</button><button type="button" class="gps-btn '+(ae==="lively"?"active":"")+'" data-gps-ambcd="lively">1.5m</button></div></div><div class="gps-dual-cell"><div class="gps-label-row"><span class="gps-label">\u6BCF\u65E5\u4E0A\u9650</span>'+Ue("\u6BCF\u65E5\u4E3B\u52A8 AI \u8C03\u7528\u4E0A\u9650\uFF0C0 \u4E3A\u4E0D\u9650\u6B21")+'</div><div class="gps-inline"><input type="number" class="gps-num" min="0" max="500" value="'+re+'" data-gps-ambcap-input="1" title="\u6BCF\u65E5\u4E3B\u52A8 AI \u8C03\u7528\u4E0A\u9650 (0=\u4E0D\u9650)" /><span class="gps-unit">\u6B21/\u5929</span></div></div></div></div><div class="gps-row"><details class="gps-fold" data-gps-prompt-fold="1"'+(m?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u81EA\u5B9A\u4E49\u4EBA\u8BBE\u8865\u5145</span>'+Ue("\u8FFD\u52A0\u79F0\u547C\u6216\u504F\u597D\uFF08\u6700\u591A 600 \u5B57\uFF0C\u81EA\u52A8\u53BB AI \u5BA2\u670D\u8154\uFF09")+'</span><span class="gps-fold-meta">'+Re(Zt)+'</span></summary><div class="gps-fold-body"><textarea class="gps-textarea" data-gps-prompt="1" placeholder="\u4F8B\u5982\uFF1A\u53EB\u6211\u963F\u54F2\uFF0C\u6211\u662F\u5168\u6808\u5DE5\u7A0B\u5E08\uFF0C\u559C\u6B22\u7B80\u77ED\u5410\u69FD\u98CE\u683C...">'+Re(z)+'</textarea><div class="gps-inline" style="justify-content:flex-end"><button type="button" class="gps-ghost-btn is-primary" data-gps-save-prompt="1">\u4FDD\u5B58\u4EBA\u8BBE</button></div></div></details></div>':v==="remind"?zt='<div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u8DE8\u5BF9\u8BDD\u5F85\u786E\u8BA4\u63D0\u9192</span>'+Ue("\u540E\u53F0\u7A97\u53E3\u6216\u6807\u7B7E\u9875\u5361\u5728 Allow/Reject \u65F6\u5728\u684C\u5BA0\u9876\u90E8\u5806\u53E0\u5361\u7247\u63D0\u793A")+"</div>"+St("data-gps-cross-toggle",M,"\u8DE8\u5BF9\u8BDD\u5F85\u786E\u8BA4\u63D0\u9192")+'</div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u63D0\u9192\u7B56\u7565</span>'+Ue("\u63A7\u5236\u5BA1\u6279\u4E4B\u5916\u662F\u5426\u540C\u65F6\u63D0\u9192\u65B9\u6848\u5F85\u62CD\u677F\u4E0E\u540E\u53F0\u8F6E\u6B21\u5B8C\u7ED3")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(k==="approval_only"?"active":"")+'" data-gps-bgplan="approval_only">\u4EC5\u5BA1\u6279</button><button type="button" class="gps-btn '+(k==="approval_and_plan"?"active":"")+'" data-gps-bgplan="approval_and_plan">\u5BA1\u6279+\u65B9\u6848</button><button type="button" class="gps-btn '+(k==="all"?"active":"")+'" data-gps-bgplan="all">\u5168\u5F00</button></div></div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u4E8C\u6B21\u8F7B\u50AC\u95F4\u9694</span>'+Ue("\u957F\u65F6\u95F4\u672A\u5BA1\u6279\u65F6\u518D\u6B21\u8F7B\u63D0\u793A\u7684\u95F4\u9694")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(Q===0?"active":"")+'" data-gps-remind="0">\u4E0D\u91CD\u50AC</button><button type="button" class="gps-btn '+(Q===60?"active":"")+'" data-gps-remind="60">60s</button><button type="button" class="gps-btn '+(Q===120?"active":"")+'" data-gps-remind="120">120s</button><button type="button" class="gps-btn '+(Q===300?"active":"")+'" data-gps-remind="300">300s</button></div></div><div class="gps-row gps-row-stack"><div class="gps-label-row"><span class="gps-label">\u58F0\u97F3\u4E0E\u9632\u6253\u6270</span>'+Ue("\u9759\u9ED8\u9632\u6253\u6270\u4E0E\u8F7B\u63D0\u793A\u97F3\u6548\u603B\u63A7")+'</div><div class="gps-grid-2x2"><div class="gps-cap-toggle" title="\u4E00\u952E\u6682\u505C\u968F\u673A\u5C0F\u52A8\u4F5C\u5192\u6CE1\u4E0E\u81EA\u4E3B\u6563\u6B65\u5DE1\u903B\uFF0C\u4EC5\u4FDD\u7559\u771F\u5B9E AI \u4E0E\u5BA1\u6279\u63D0\u9192"><span>\u4E13\u6CE8\u9759\u6001\u6A21\u5F0F</span>'+St("data-gps-static-toggle",dt,"\u4E13\u6CE8\u9759\u6001\u6A21\u5F0F")+'</div><div class="gps-cap-toggle" title="\u5168\u5C4F\u6E38\u620F\u9ED1\u540D\u5355\u81EA\u52A8\u9690\u8EAB\u4F11\u7720\uFF1B\u9000\u51FA\u6E38\u620F/AFK \u56DE\u5F52\u81EA\u7136\u642D\u8BDD\uFF0C\u4E0D\u4F20 URL \u9690\u79C1"><span>\u5168\u5C4F\u6E38\u620F\u9759\u9ED8</span>'+St("data-gps-scene-toggle",pe,"\u5168\u5C4F\u6E38\u620F\u9759\u9ED8")+'</div><div class="gps-cap-toggle" title="\u6478\u5934\u547C\u565C\u3001\u5F39\u6027\u843D\u70B9\u3001\u56DE\u590D\u5B8C\u6210\u7B49\u96F6\u7D20\u6750\u8F7B\u63D0\u793A\u97F3"><span>Web Audio \u8F7B\u97F3\u6548</span>'+St("data-gps-sound-toggle",j,"Web Audio \u8F7B\u97F3\u6548")+'</div><div class="gps-cap-toggle" title="\u540E\u53F0\u5BA1\u6279\u5361\u7247\u6D6E\u51FA\u6216\u4E8C\u6B21\u8F7B\u50AC\u65F6\u64AD\u653E\u8F7B\u63D0\u793A\u97F3"><span>\u5F85\u786E\u8BA4\u5361\u7247\u63D0\u9192\u97F3</span>'+St("data-gps-alertsound-toggle",U,"\u5F85\u786E\u8BA4\u5361\u7247\u63D0\u9192\u97F3")+'</div></div></div><div class="gps-row"><div class="gps-label-row"><span class="gps-label">\u4E45\u5750\u559D\u6C34\u756A\u8304\u949F</span>'+Ue("\u8FDE\u7EED\u4E13\u6CE8\u8FBE\u8BBE\u5B9A\u65F6\u957F\u540E\u7AEF\u51FA\u5976\u8336\u63D0\u9192\u4F11\u606F")+'</div><div class="gps-seg"><button type="button" class="gps-btn '+(Ze===0?"active":"")+'" data-gps-pomo="0">\u5173\u95ED</button><button type="button" class="gps-btn '+(Ze===30?"active":"")+'" data-gps-pomo="30">30m</button><button type="button" class="gps-btn '+(Ze===45?"active":"")+'" data-gps-pomo="45">45m</button><button type="button" class="gps-btn '+(Ze===60?"active":"")+'" data-gps-pomo="60">60m</button></div></div><div class="gps-row"><details class="gps-fold" data-gps-webhook-fold="1"'+(b?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u8FDC\u7A0B\u901A\u77E5 Webhook</span>'+Ue("\u652F\u6301 Bark / ntfy / \u98DE\u4E66 / \u9489\u9489 / Telegram / \u901A\u7528 JSON\uFF1B\u81EA\u52A8\u8D70\u7CFB\u7EDF\u4EE3\u7406")+'</span><span class="gps-fold-meta">'+Re(Xe)+'</span></summary><div class="gps-fold-body"><div class="gps-inline"><input class="gps-input" style="flex:1;min-width:160px" data-gps-webhook-url="1" placeholder="https://api.day.app/<KEY>/ \u6216\u673A\u5668\u4EBA Webhook URL" value="'+Re(ye)+'" /><button type="button" class="gps-ghost-btn is-primary" data-gps-save-webhook="1">\u4FDD\u5B58</button><button type="button" class="gps-ghost-btn" data-gps-test-webhook="1"'+(s?" disabled":"")+">"+(s?"\u53D1\u9001\u4E2D\u2026":"\u6D4B\u8BD5\u63A8\u9001")+'</button></div><div class="gps-inline" style="flex-wrap:wrap;gap:4px">'+Le+'</div><div class="gps-subrow"><span class="gps-label">\u89E6\u53D1\u4E8B\u4EF6</span><div class="gps-toggle-pair"><span class="gps-toggle-item"><span>\u81EA\u52A8\u538B\u7F29</span>'+St("data-gps-wh-compact-toggle",xe,"\u81EA\u52A8\u538B\u7F29\u63A8\u9001")+'</span><span class="gps-toggle-item"><span>\u4F4E\u989D\u5EA6</span>'+St("data-gps-wh-quota-toggle",ve,"\u4F4E\u989D\u5EA6\u9884\u8B66\u63A8\u9001")+'</span></div></div><div class="gps-empty-note" data-gps-webhook-status="1"'+(g?"":' style="display:none"')+">"+Re(g)+"</div></div></details></div>":zt='<div class="gps-row"><details class="gps-fold" data-gps-model-fold="1"'+(y?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u6A21\u578B\u4E0E API Key \u914D\u7F6E</span>'+Ue("\u652F\u6301 Gemini \u5B98\u65B9\u6D41\u5F0F\u63A5\u53E3\uFF08\u81EA\u52A8\u8D70\u7CFB\u7EDF\u4EE3\u7406\uFF09\u6216 OpenAI / \u672C\u5730 Ollama")+'</span><span class="gps-fold-meta">'+Re(Dt)+'</span></summary><div class="gps-fold-body"><div class="gps-inline" style="justify-content:space-between"><span class="gps-label-row"><span class="gps-label">\u63A5\u53E3\u534F\u8BAE</span>'+Ue("\u5B98\u65B9 Gemini \u81EA\u52A8\u8D70\u4EE3\u7406\uFF1BOpenAI \u53EF\u63A5\u672C\u5730 Ollama")+'</span><div class="gps-seg"><button type="button" class="gps-btn '+(Me==="gemini"?"active":"")+'" data-gps-proto="gemini">Gemini</button><button type="button" class="gps-btn '+(Me==="openai"?"active":"")+'" data-gps-proto="openai">OpenAI / Ollama</button></div></div><div class="gps-inline"><input class="gps-input" style="flex:1;min-width:130px" data-gps-baseurl="1" placeholder="'+(Me==="openai"?"Base URL (\u5982 http://127.0.0.1:11434/v1)":"\u5B98\u65B9\u9ED8\u8BA4\u7559\u7A7A")+'" value="'+Re(D.baseUrl||"")+'" /><input class="gps-input" style="width:140px" data-gps-model="1" placeholder="Model \u540D\u79F0" value="'+Re(D.model||"gemini-flash-lite-latest")+'" /></div><div class="gps-inline"><input class="gps-input" type="password" style="flex:1;min-width:140px" data-gps-apikey="1" placeholder="'+(D.apiKeyConfigured?"\u5DF2\u914D\u7F6E Key (\u7559\u7A7A\u4FDD\u7559)":"API Key / \u7559\u7A7A\u7528\u73AF\u5883\u53D8\u91CF")+'" value="" /><button type="button" class="gps-ghost-btn is-primary" data-gps-save-provider="1">\u5E94\u7528</button><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-key="1">\u6E05 Key</button></div></div></details></div><div class="gps-row"><details class="gps-fold" data-gps-report-fold="1"'+(w?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u72B6\u6001\u64AD\u62A5\u4E0E\u989D\u5EA6\u9884\u8B66</span>'+Ue("\u7BA1\u7406\u5B50\u4EE3\u7406\u5938\u5938\u53CC\u7C27\u3001Token \u6D88\u8017\u6C47\u62A5\u3001\u81EA\u52A8\u538B\u7F29\u64AD\u62A5\u4E0E\u4F4E\u989D\u5EA6\u9608\u503C")+'</span><span class="gps-fold-meta">'+Re(Qe)+'</span></summary><div class="gps-fold-body"><div class="gps-subrow"><div class="gps-label-row"><span class="gps-label">\u5B50\u4EE3\u7406\u5938\u5938\u4E0E\u53CC\u7C27</span>'+Ue("\u5B50\u4EE3\u7406\u5B8C\u6210\u4EA4\u63A5\u65F6\u6478\u5934\u5938\u5956\u5E76\u5728\u5C0F\u5206\u8EAB\u5934\u9876\u6F14\u51FA\u77ED\u5BF9\u767D")+'</div><div class="gps-toggle-pair"><span class="gps-toggle-item"><span>\u5938\u5938</span>'+St("data-gps-praise-toggle",Oe,"\u5B50\u4EE3\u7406\u5938\u5938")+'</span><span class="gps-toggle-item"><span>\u53CC\u7C27</span>'+St("data-gps-subdlg-toggle",fe,"\u591A\u5206\u8EAB\u53CC\u7C27")+'</span></div></div><div class="gps-subrow"><div class="gps-label-row"><span class="gps-label">\u8FD0\u884C\u6C47\u62A5 Token</span>'+Ue("\u6BCF\u8F6E\u6267\u884C\u7ED3\u675F\u65F6\u5C55\u793A\u65B0\u8F93\u5165/\u8F93\u51FA/\u7F13\u5B58\u547D\u4E2D\u6D88\u8017\u7EDF\u8BA1")+"</div>"+St("data-gps-tok-toggle",Ne,"\u6C47\u62A5 Token")+'</div><div class="gps-subrow"><div class="gps-label-row"><span class="gps-label">\u81EA\u52A8\u538B\u7F29\u684C\u5BA0\u64AD\u62A5</span>'+Ue("\u68C0\u6D4B\u5230\u4E0A\u4E0B\u6587\u81EA\u52A8\u538B\u7F29\u65F6\u5C55\u793A\u8F7B\u91CF\u63D0\u793A\u4E0E\u7626\u8EAB\u52A8\u4F5C")+"</div>"+St("data-gps-compact-toggle",De,"\u81EA\u52A8\u538B\u7F29\u684C\u5BA0\u64AD\u62A5")+'</div><div class="gps-subrow"><div class="gps-label-row"><span class="gps-label">\u4F4E\u989D\u5EA6\u9884\u8B66</span>'+Ue("\u6A21\u578B 5h \u6216\u5468\u989D\u5EA6\u4F4E\u4E8E\u8BBE\u5B9A\u6BD4\u4F8B\u65F6\u53D1\u51FA\u63D0\u9192")+'</div><div class="gps-inline"><div class="gps-seg"><button type="button" class="gps-btn '+(Ge&&ke===5?"active":"")+'" data-gps-qth="5">5%</button><button type="button" class="gps-btn '+(Ge&&ke===10?"active":"")+'" data-gps-qth="10">10%</button><button type="button" class="gps-btn '+(Ge&&ke===20?"active":"")+'" data-gps-qth="20">20%</button><button type="button" class="gps-btn '+(Ge&&ke===30?"active":"")+'" data-gps-qth="30">30%</button></div><input type="number" class="gps-num" min="1" max="50" value="'+ke+'" title="\u81EA\u5B9A\u4E49\u9608\u503C (1-50%)" data-gps-qinput="1" />'+St("data-gps-quota-toggle",Ge,"\u4F4E\u989D\u5EA6\u9884\u8B66")+'</div></div></div></details></div><div class="gps-row"><details class="gps-fold" data-gps-data-fold="1"'+(x?" open":"")+'><summary><span class="gps-label-row"><span class="gps-label">\u8BB0\u5FC6\u4E0E\u4F1A\u8BDD\u6570\u636E</span>'+Ue("\u5168\u90E8\u6570\u636E\u4EC5\u5B58\u4E8E\u672C\u673A\uFF1B\u70B9\u51FB\u6807\u7B7E\u53EF\u5355\u6761\u9057\u5FD8\uFF0C\u6E05\u7A7A\u6309\u94AE\u9700\u4E8C\u6B21\u786E\u8BA4")+'</span><span class="gps-fold-meta">'+le.length+'/30 \u6761\u8BB0\u5FC6</span></summary><div class="gps-fold-body"><div class="gps-inline" style="justify-content:space-between"><span class="gps-empty-note">\u70B9\u51FB\u6807\u7B7E\u53EF\u5355\u6761\u9057\u5FD8\uFF0C\u6E05\u7A7A\u9700\u4E8C\u6B21\u70B9\u51FB</span><div class="gps-inline"><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-mem="1">\u6E05\u7A7A\u8BB0\u5FC6</button><button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-conv="1">\u6E05\u7A7A\u4F1A\u8BDD</button></div></div><div class="gps-facts">'+rt+"</div></div></details></div>";let wa=c?"\u5C55\u5F00 Gemini \u5A18\u684C\u5BA0\u8BBE\u7F6E":"\u6536\u8D77 Gemini \u5A18\u684C\u5BA0\u8BBE\u7F6E";A.innerHTML='<div class="gps-shell'+(c?" is-collapsed":"")+'"><div class="gps-topbar" data-gps-topbar="1" aria-expanded="'+(c?"false":"true")+'"><div class="gps-top-left"><span class="gps-dot"></span><span class="gps-brand-title">Gemini \u5A18\u684C\u5BA0</span><span class="gps-status-pill is-accent">'+Re(Je)+'</span><span class="gps-skin-tag">'+Re(Ka)+'</span><span class="gps-saved '+(S?"show":"")+'" data-gps-saved="1">\u5DF2\u4FDD\u5B58</span></div><div class="gps-top-right"><span class="gps-meta">'+Re(bt)+'</span><button type="button" class="gps-chevron-btn" data-gps-collapse-toggle="1" title="'+wa+'" aria-label="'+wa+'" aria-expanded="'+(c?"false":"true")+'"><svg class="gps-chevron" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span class="gps-top-sep" aria-hidden="true"></span><button type="button" class="gps-close" data-gps-close="1" title="\u5173\u95ED\u8BBE\u7F6E" aria-label="\u5173\u95ED\u8BBE\u7F6E">\xD7</button></div></div><div class="gps-drawer"><div class="gps-drawer-inner"><div class="gps-tabs" role="tablist"><button type="button" role="tab" class="gps-tab '+(v==="appearance"?"active":"")+'" aria-selected="'+(v==="appearance"?"true":"false")+'" data-gps-tab="appearance"><span>\u5916\u89C2</span></button><button type="button" role="tab" class="gps-tab '+(v==="ai"?"active":"")+'" aria-selected="'+(v==="ai"?"true":"false")+'" data-gps-tab="ai"><span>\u4EBA\u8BBE</span><span class="gps-tab-badge">'+Re(Ca)+'</span></button><button type="button" role="tab" class="gps-tab '+(v==="remind"?"active":"")+'" aria-selected="'+(v==="remind"?"true":"false")+'" data-gps-tab="remind"><span>\u63D0\u9192</span>'+(je>0?'<span class="gps-tab-badge">'+je+"</span>":"")+'</button><button type="button" role="tab" class="gps-tab '+(v==="advanced"?"active":"")+'" aria-selected="'+(v==="advanced"?"true":"false")+'" data-gps-tab="advanced"><span>\u9AD8\u7EA7</span><span class="gps-tab-badge">'+le.length+'/30</span></button></div><div class="gps-body" data-gps-tabpanel="'+Re(v)+'">'+zt+"</div></div></div></div>";let Kt=q=>{c=!!q,tp(c);let me=document.getElementById(na),Ae=me?.querySelector?.(".gps-shell"),et=me?.querySelector?.("[data-gps-collapse-toggle]"),ut=me?.querySelector?.("[data-gps-topbar]");if(Ae&&Ae.classList){Ae.classList.toggle("is-collapsed",c);let pt=c?"\u5C55\u5F00 Gemini \u5A18\u684C\u5BA0\u8BBE\u7F6E":"\u6536\u8D77 Gemini \u5A18\u684C\u5BA0\u8BBE\u7F6E";et&&(et.setAttribute("aria-expanded",c?"false":"true"),et.setAttribute("title",pt),et.setAttribute("aria-label",pt)),ut&&ut.setAttribute("aria-expanded",c?"false":"true");try{let yt=JSON.parse(f||"{}");yt.col=c,f=JSON.stringify(yt)}catch{}return}W()},Ce=(q,me,Ae=!1)=>{P?.settings&&Object.assign(P.settings,me),t({type:"settings",patch:me}),B(A,q),W(),Ae&&u(!0)};A.querySelector("[data-gps-topbar]")?.addEventListener("click",q=>{q.target?.closest?.("[data-gps-close], [data-gps-collapse-toggle]")||(q.stopPropagation(),Kt(!c))}),A.querySelector("[data-gps-collapse-toggle]")?.addEventListener("click",q=>{q.stopPropagation(),Kt(!c)}),A.querySelector("[data-gps-close]")?.addEventListener("click",q=>{q.stopPropagation(),L(A,X)}),A.querySelectorAll("[data-gps-tab]").forEach(q=>{q.addEventListener("click",me=>{me.stopPropagation();let Ae=q.getAttribute("data-gps-tab")||"appearance";Ae!==v&&(v=Ae,W())})}),A.querySelectorAll("[data-gps-skin]").forEach(q=>{q.addEventListener("click",me=>{me.stopPropagation();let Ae=q.getAttribute("data-gps-skin")||"default";se(A,X,Ae),Ce("appearance",{skin:Ae},!0)})}),A.querySelectorAll("[data-gps-head-acc]").forEach(q=>{q.addEventListener("click",me=>{me.stopPropagation();let Ae=q.getAttribute("data-gps-head-acc")||"auto";Ce("appearance",{headAccessory:Ae},!0)})}),A.querySelectorAll("[data-gps-mode]").forEach(q=>{q.addEventListener("click",me=>{me.stopPropagation();let Ae=q.getAttribute("data-gps-mode");Ce("appearance",{displayMode:Ae},!0)})}),A.querySelectorAll("[data-gps-pose]").forEach(q=>{q.addEventListener("click",me=>{me.stopPropagation();let Ae=q.getAttribute("data-gps-pose");o(Ae==="loaf"?"loaf":""),B(A,"appearance"),W(),u(!0)})}),A.querySelector("[data-gps-reset]")?.addEventListener("click",q=>{q.stopPropagation(),l(),B(A,"appearance"),W(),u(!0)}),A.querySelector("[data-gps-props-toggle]")?.addEventListener("click",q=>{q.stopPropagation(),Ce("appearance",{pixelProps:!Et},!0)}),A.querySelector("[data-gps-attach-toggle]")?.addEventListener("click",q=>{q.stopPropagation(),Ce("appearance",{desktopAttach:!$e})}),A.querySelector("[data-gps-typing-toggle]")?.addEventListener("click",q=>{q.stopPropagation(),Ce("appearance",{typingSync:!nt},!0)}),A.querySelector("[data-gps-amb-toggle]")?.addEventListener("click",q=>{q.stopPropagation(),Ce("ai",{ambientAiEnabled:!C})}),A.querySelector("[data-gps-quickchat-toggle]")?.addEventListener("click",q=>{q.stopPropagation(),Ce("ai",{quickChatPill:!F})}),A.querySelectorAll("[data-gps-activity]").forEach(q=>{q.addEventListener("click",me=>{me.stopPropagation(),Ce("ai",{bubbleActivity:q.getAttribute("data-gps-activity")||"normal"})})}),A.querySelectorAll("[data-gps-tone-btn]").forEach(q=>{q.addEventListener("click",me=>{me.stopPropagation();let Ae=q.getAttribute("data-gps-tone-btn")||"catgirl";Ce("ai",{tonePreset:Ae}),typeof d=="function"&&d(Ae)})}),A.querySelectorAll("[data-gps-ambcd]").forEach(q=>{q.addEventListener("click",me=>{me.stopPropagation(),Ce("ai",{ambientCooldown:q.getAttribute("data-gps-ambcd")||"normal"})})});let sa=A.querySelector("[data-gps-ambcap-input]");sa&&sa.addEventListener("change",q=>{q.stopPropagation();let me=Math.max(0,Math.min(500,Math.round(Number(sa.value)||0)));Ce("ai",{ambientDailyCap:me})});let Oa=A.querySelector("[data-gps-prompt-fold]");Oa&&Oa.addEventListener("toggle",()=>{m=Oa.open}),A.querySelector("[data-gps-save-prompt]")?.addEventListener("click",q=>{q.stopPropagation();let me=A.querySelector("[data-gps-prompt]")?.value||"";Ce("ai",{customPrompt:me.trim()})}),A.querySelector("[data-gps-cross-toggle]")?.addEventListener("click",q=>{q.stopPropagation(),Ce("remind",{crossSessionAlert:!M})}),A.querySelectorAll("[data-gps-bgplan]").forEach(q=>{q.addEventListener("click",me=>{me.stopPropagation(),Ce("remind",{bgPlanAlert:q.getAttribute("data-gps-bgplan")||"approval_and_plan"})})}),A.querySelectorAll("[data-gps-remind]").forEach(q=>{q.addEventListener("click",me=>{me.stopPropagation(),Ce("remind",{approvalRemindSec:Number(q.getAttribute("data-gps-remind")||120)})})}),A.querySelector("[data-gps-static-toggle]")?.addEventListener("click",q=>{q.stopPropagation(),Ce("remind",{staticFocusMode:!dt},!0)}),A.querySelector("[data-gps-scene-toggle]")?.addEventListener("click",q=>{q.stopPropagation(),Ce("remind",{sceneAwareness:!pe})}),A.querySelector("[data-gps-sound-toggle]")?.addEventListener("click",q=>{q.stopPropagation(),Ce("remind",{soundEnabled:!j})}),A.querySelector("[data-gps-alertsound-toggle]")?.addEventListener("click",q=>{q.stopPropagation(),Ce("remind",{alertSound:!U})}),A.querySelectorAll("[data-gps-pomo]").forEach(q=>{q.addEventListener("click",me=>{me.stopPropagation(),Ce("remind",{pomodoroMin:Number(q.getAttribute("data-gps-pomo")||45)})})});let Fa=A.querySelector("[data-gps-webhook-fold]");Fa&&Fa.addEventListener("toggle",()=>{b=Fa.open}),A.querySelectorAll("[data-gps-wh-tpl]").forEach(q=>{q.addEventListener("click",me=>{me.stopPropagation(),b=!0;let Ae=q.getAttribute("data-gps-wh-tpl")||"",et=A.querySelector("[data-gps-webhook-url]");et&&(et.value=Ae,et.focus())})}),A.querySelector("[data-gps-save-webhook]")?.addEventListener("click",q=>{q.stopPropagation(),b=!0;let me=(A.querySelector("[data-gps-webhook-url]")?.value||"").trim(),Ae=Ro(me);if(!Ae.ok){g=Ae.error;let et=A.querySelector("[data-gps-webhook-status]");et&&(et.style.display="",et.textContent=g);return}g=me?"\u5DF2\u4FDD\u5B58 Webhook \u5730\u5740":"\u5DF2\u6E05\u9664 Webhook \u5730\u5740",Ce("remind",{awayWebhookUrl:me})}),A.querySelector("[data-gps-test-webhook]")?.addEventListener("click",q=>{q.stopPropagation(),b=!0;let me=(A.querySelector("[data-gps-webhook-url]")?.value||"").trim(),Ae=Ro(me);if(!me||!Ae.ok){g=Ae.error||"\u8BF7\u5148\u586B\u5199\u6709\u6548\u7684 http(s):// Webhook URL";let pt=A.querySelector("[data-gps-webhook-status]");pt&&(pt.style.display="",pt.textContent=g);return}s=!0,g="\u6B63\u5728\u53D1\u9001\u6D4B\u8BD5\u63A8\u9001...",t({type:"webhookTest",url:me});let et=A.querySelector("[data-gps-webhook-status]");et&&(et.style.display="",et.textContent=g);let ut=A.querySelector("[data-gps-test-webhook]");ut&&(ut.disabled=!0,ut.textContent="\u53D1\u9001\u4E2D\u2026")}),A.querySelector("[data-gps-wh-compact-toggle]")?.addEventListener("click",q=>{q.stopPropagation(),b=!0,Ce("remind",{webhookOnAutoCompact:!xe})}),A.querySelector("[data-gps-wh-quota-toggle]")?.addEventListener("click",q=>{q.stopPropagation(),b=!0,Ce("remind",{webhookOnQuotaAlert:!ve})});let ka=A.querySelector("[data-gps-model-fold]");ka&&ka.addEventListener("toggle",()=>{y=ka.open}),A.querySelectorAll("[data-gps-proto]").forEach(q=>{q.addEventListener("click",me=>{me.stopPropagation(),y=!0;let Ae=q.getAttribute("data-gps-proto")==="openai"?"openai":"gemini";P?.settings?.chatProvider&&(P.settings.chatProvider.protocol=Ae),t({type:"settings",patch:{chatProvider:{protocol:Ae}}}),B(A,"advanced"),W()})}),A.querySelector("[data-gps-save-provider]")?.addEventListener("click",q=>{q.stopPropagation(),y=!0;let me=A.querySelector("[data-gps-baseurl]")?.value||"",Ae=A.querySelector("[data-gps-model]")?.value||"",et=A.querySelector("[data-gps-apikey]")?.value||"",ut={protocol:Me,baseUrl:me,model:Ae};et.trim()&&(ut.apiKey=et.trim()),t({type:"settings",patch:{chatProvider:ut}});let pt=A.querySelector("[data-gps-apikey]");pt&&(pt.value=""),B(A,"advanced")}),te(A.querySelector("[data-gps-clear-key]"),"\u6E05 Key",()=>{y=!0,t({type:"settings",patch:{chatProvider:{clearApiKey:!0}}}),B(A,"advanced")});let la=A.querySelector("[data-gps-report-fold]");la&&la.addEventListener("toggle",()=>{w=la.open}),A.querySelector("[data-gps-praise-toggle]")?.addEventListener("click",q=>{q.stopPropagation(),Ce("advanced",{praiseMode:!Oe})}),A.querySelector("[data-gps-subdlg-toggle]")?.addEventListener("click",q=>{q.stopPropagation(),Ce("advanced",{subagentDialogue:!fe})}),A.querySelector("[data-gps-tok-toggle]")?.addEventListener("click",q=>{q.stopPropagation(),Ce("advanced",{tokenReport:!Ne},!0)}),A.querySelector("[data-gps-compact-toggle]")?.addEventListener("click",q=>{q.stopPropagation(),Ce("advanced",{compactNotify:!De})});let Jt=q=>{let me=Math.max(1,Math.min(50,Math.round(Number(q)||5)));Ce("advanced",{quotaAlert:!0,quotaThreshold:me}),r()};A.querySelectorAll("[data-gps-qth]").forEach(q=>{q.addEventListener("click",me=>{me.stopPropagation(),Jt(q.getAttribute("data-gps-qth"))})});let fa=A.querySelector("[data-gps-qinput]");fa&&fa.addEventListener("change",q=>{q.stopPropagation(),Jt(fa.value)}),A.querySelector("[data-gps-quota-toggle]")?.addEventListener("click",q=>{q.stopPropagation(),Ce("advanced",{quotaAlert:!Ge})});let Qt=A.querySelector("[data-gps-data-fold]");return Qt&&Qt.addEventListener("toggle",()=>{x=Qt.open}),A.querySelectorAll("[data-gps-del-fact]").forEach(q=>{q.addEventListener("click",me=>{me.stopPropagation();let Ae=q.getAttribute("data-gps-del-fact");Ae&&(t({type:"deleteFact",id:Ae}),B(A,"advanced"))})}),te(A.querySelector("[data-gps-clear-mem]"),"\u6E05\u7A7A\u8BB0\u5FC6",()=>{x=!0,t({type:"clearMemory"}),B(A,"advanced")}),te(A.querySelector("[data-gps-clear-conv]"),"\u6E05\u7A7A\u4F1A\u8BDD",()=>{x=!0,t({type:"clearConversations"}),B(A,"advanced")}),!0}function Y(I){if(!I||I.type!=="webhookTestResult")return!1;s=!1;let X=I.provider?String(I.provider):"webhook";g=I.ok?`\u6D4B\u8BD5\u6210\u529F (${X}${I.status?` \xB7 HTTP ${I.status}`:""})`:`\u6D4B\u8BD5\u5931\u8D25 (${X}): ${I.error||"\u672A\u77E5\u9519\u8BEF"}`;let V=document.getElementById(na);if(V){let A=V.querySelector("[data-gps-webhook-status]");A&&(A.style.display="",A.textContent=g);let P=V.querySelector("[data-gps-test-webhook]");P&&(P.disabled=!1,P.textContent="\u6D4B\u8BD5\u63A8\u9001")}return!0}return{ensureSettingsMounted:W,handleEvent:Y}}var jo="gp_chat_pinned_v1",ap='<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 13V3.5M8 3.5L3.8 7.7M8 3.5L12.2 7.7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',np='<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 2.5h4l-.6 4 2.1 2.2v1H4.5v-1l2.1-2.2L6 2.5Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/><path d="M8 9.7v4" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/></svg>',rp='<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 3.2v9.6M3.2 8h9.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',ip='<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',op='<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 4.5C3 3.67 3.67 3 4.5 3h7c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5H7.2L4.2 13.4c-.3.24-.75.02-.75-.36V11H4.5C3.67 11 3 10.33 3 9.5v-5Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/><circle cx="6.2" cy="7" r="0.7" fill="currentColor"/><circle cx="8" cy="7" r="0.7" fill="currentColor"/><circle cx="9.8" cy="7" r="0.7" fill="currentColor"/></svg>',No=[{cmd:"/pat",label:"\u6478\u6478\u5934",desc:"\u987A\u6BDB\u5145\u80FD"},{cmd:"/loaf",label:"\u8DB4\u4E0B",desc:"\u6258\u816E\u6B47\u4F1A\u513F"},{cmd:"/sleep",label:"\u6253\u76F9",desc:"\u7F29\u56E2\u5C0F\u7761"},{cmd:"/wake",label:"\u9192\u9192",desc:"\u77AC\u95F4\u6E05\u9192"},{cmd:"/drink",label:"\u559D\u6C34",desc:"\u8865\u6C34\u7EED\u547D"},{cmd:"/stretch",label:"\u4F38\u61D2\u8170",desc:"\u6D3B\u52A8\u80A9\u9888"},{cmd:"/float",label:"\u6F02\u6D6E",desc:"\u53CD\u91CD\u529B\u5DE1\u903B"},{cmd:"/vision",label:"\u770B\u5C4F",desc:"\u7785\u7785\u5F53\u524D\u5C4F\u5E55"}],Do=[{label:"\u6478\u5934",text:"/pat",kind:"cmd"},{label:"\u8DB4\u4E0B",text:"/loaf",kind:"cmd"},{label:"\u6253\u76F9",text:"/sleep",kind:"cmd"},{label:"\u770B\u5C4F",text:"/vision",kind:"cmd"}];function ra(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function sp(e){let t=String(e||"").trim();if(!t.startsWith("/")||/\s/.test(t))return[];let a=t.toLowerCase();if(a==="/")return No.slice();let n=a.slice(1);return No.filter(r=>r.cmd.toLowerCase().startsWith(a)||r.label.toLowerCase().includes(n)||r.desc.toLowerCase().includes(n))}function lp(e){let t=String(e?.main?.status||""),a=e?.sentinel?.loop?.state==="ALERT"||!!e?.sentinel?.loopGuard?.active,n=Number(e?.meter?.pct||0),r=String(e?.sentinel?.context?.state||e?.sentinel?.contextSense?.band||""),i=null;return t==="error"||a?i={label:"\u7785\u7785\u62A5\u9519",text:"\u5E2E\u6211\u7785\u7785\u521A\u624D\u7684\u62A5\u9519\u539F\u56E0",kind:"ctx"}:n>=75||r==="HEAVY"||r==="FATIGUED"?i={label:"\u4E0A\u4E0B\u6587\u504F\u91CD",text:"\u5F53\u524D\u4E0A\u4E0B\u6587\u5FEB\u6EE1\u4E86\uFF0C\u5E2E\u6211\u603B\u7ED3\u4E0B\u91CD\u70B9\u5427",kind:"ctx"}:t==="celebrating"||t==="praising"?i={label:"\u5938\u5938\u6211",text:"\u521A\u641E\u5B9A\u4E00\u6CE2\u6D3B\uFF0C\u5FEB\u5938\u5938\u6211",kind:"ctx"}:t==="waiting_approval"&&(i={label:"\u770B\u4E0B\u5F85\u5BA1\u6279",text:"\u73B0\u5728\u5361\u5728\u5F85\u786E\u8BA4\u4E86\uFF0C\u5E2E\u6211\u770B\u770B\u8981\u6CE8\u610F\u5565",kind:"ctx"}),i?[i,...Do.slice(0,3)]:Do.slice()}function qo(e){return e?.chatOnline===!1?"\u804A\u804A\u5929\u6216\u8F93\u5165 / \u89E6\u53D1\u52A8\u4F5C":"Alt+G \u968F\u65F6\u804A \xB7 \u8F93\u5165 / \u9009\u52A8\u4F5C"}function pp(){try{return globalThis.localStorage?.getItem?.(jo)==="1"}catch{return!1}}function cp(e){try{globalThis.localStorage?.setItem?.(jo,e?"1":"0")}catch{}}function Ho({getState:e,sendCmd:t,isAlive:a=()=>!0,ignoreOutsideEls:n=[],onOpenChange:r,onBeforeSend:i,onMoodState:o,onSound:l,onRender:d,applyAccent:p=Vn}={}){let h=!1,u=pp(),f=!1,v=!1,c="",m="",b="",g=[],s=[],y=0,w="",x=document.createElement("div");x.className="gp-chat-pop",x.style.display="none",x.innerHTML='<div class="gp-chat-head"><span class="gp-chat-title"><span class="gp-chat-dot"></span><span class="gp-chat-name">Gemini \u5A18</span><span class="gp-chat-aff"></span></span><div class="gp-chat-actions"><button type="button" class="gp-chat-icon-btn gp-chat-pin" title="\u9489\u4F4F\u5BF9\u8BDD\u7A97" aria-label="\u9489\u4F4F\u5BF9\u8BDD\u7A97" aria-pressed="false">'+np+'</button><button type="button" class="gp-chat-icon-btn gp-chat-clear" title="\u5F00\u542F\u65B0\u5BF9\u8BDD" aria-label="\u5F00\u542F\u65B0\u5BF9\u8BDD" style="display:none">'+rp+'</button><button type="button" class="gp-chat-icon-btn gp-chat-close" title="\u6536\u8D77 (Esc)" aria-label="\u6536\u8D77">'+ip+'</button></div></div><div class="gp-chat-thread" style="display:none"></div><div class="gp-chat-chips"></div><div class="gp-chat-input-wrap"><div class="gp-slash-menu" style="display:none"></div><form class="gp-chat-form"><input class="gp-chat-input" type="text" placeholder="'+ra(qo(e?.()))+'" /><button class="gp-chat-send" type="submit" title="\u53D1\u9001" aria-label="\u53D1\u9001">'+ap+"</button></form></div>";let S=document.createElement("button");S.type="button",S.className="gp-chat-fab",S.title="\u968F\u624B\u804A (Alt+G)",S.setAttribute("aria-label","\u968F\u624B\u804A (Alt+G)"),S.innerHTML=op+'<span class="gp-chat-fab-label">\u968F\u624B\u804A</span>';let $=x.querySelector(".gp-chat-name"),G=x.querySelector(".gp-chat-aff"),se=x.querySelector(".gp-chat-pin"),B=x.querySelector(".gp-chat-clear"),te=x.querySelector(".gp-chat-close"),L=x.querySelector(".gp-chat-thread"),W=x.querySelector(".gp-chat-chips"),Y=x.querySelector(".gp-slash-menu"),I=x.querySelector(".gp-chat-form"),X=x.querySelector(".gp-chat-input"),V=x.querySelector(".gp-chat-send");function A(){se&&(se.classList?.toggle?.("is-pinned",u),se.setAttribute("aria-pressed",u?"true":"false"),se.title=u?"\u53D6\u6D88\u9489\u4F4F":"\u9489\u4F4F\u5BF9\u8BDD\u7A97")}A();function P(M){let k=M||e?.()?.settings?.skin||"default";return p(x,k,!1)}function N(){if(!V)return;let M=!!String(X?.value||"").trim()&&!f;V.disabled=f,V.classList?.toggle?.("is-ready",M)}function H(M=e?.()){let k=M?.affinity?.label||"",U=(M?.tonePresets||[]).find(Q=>Q.id===(M?.settings?.tonePreset||"catgirl"));$&&($.textContent=U?.label||"Gemini \u5A18"),G&&(G.textContent=k),X&&(X.placeholder=qo(M))}function E(){if(!L)return;let M=g.length>0;if(L.style.display=M?"":"none",B&&(B.style.display=M?"":"none"),W&&(W.style.display=M?"none":""),!M){L.innerHTML="";return}L.innerHTML=g.map(k=>k.role==="user"?'<div class="gp-chat-msg is-user">'+ra(k.text)+"</div>":k.role==="seed"?'<div class="gp-chat-msg is-seed">'+ra(k.text)+"</div>":'<div class="gp-chat-msg is-model"'+(k.streaming?' data-gp-stream="1"':"")+">"+ra(k.text)+"</div>").join(""),L.scrollTop=L.scrollHeight||0}function Z(M=e?.(),k=!1){if(!W)return;let U=lp(M),Q=U.map(F=>F.kind+":"+F.label+":"+F.text).join("|");if(!k&&Q===w&&W.innerHTML)return;w=Q,W.innerHTML=U.map(F=>'<button type="button" class="gp-chat-chip'+(F.kind==="ctx"?" is-ctx":"")+'" data-gp-chip-text="'+ra(F.text)+'" title="'+ra(F.text)+'">'+ra(F.label)+"</button>").join("");let C=W.querySelectorAll(".gp-chat-chip")||[];for(let F of C)F.addEventListener("mousedown",ae=>{ae?.stopPropagation?.()}),F.addEventListener("click",ae=>{ae?.stopPropagation?.();let re=F.getAttribute("data-gp-chip-text")||"";re&&O(re)})}function J(){s=[],y=0,Y&&(Y.style.display="none",Y.innerHTML="")}function K(){if(!Y)return;if(!s.length){Y.style.display="none",Y.innerHTML="";return}Y.style.display="",Y.innerHTML=s.map((k,U)=>'<button type="button" class="gp-slash-item'+(U===y?" is-active":"")+'" data-gp-slash-cmd="'+ra(k.cmd)+'"><span class="gp-slash-cmd">'+ra(k.cmd)+'</span><span class="gp-slash-desc">'+ra(k.label+" \xB7 "+k.desc)+"</span></button>").join("");let M=Y.querySelectorAll(".gp-slash-item")||[];for(let k of M)k.addEventListener("mousedown",U=>{U?.preventDefault?.(),U?.stopPropagation?.()}),k.addEventListener("click",U=>{U?.stopPropagation?.();let Q=k.getAttribute("data-gp-slash-cmd")||"";Q&&O(Q)})}function ne(M=e?.()){let k=M?.settings||{},U=k.displayMode==="desktop";S.classList?.toggle?.("is-always",!!k.quickChatPill),S.style.display=!h&&!U?"":"none"}function le(M=e?.()){H(M),Z(M,!1),ne(M),P(M?.settings?.skin||"default")}function ge({seedLine:M=""}={}){h=!0,x.style.display="";let k=e?.();le(k);let U=Fn(String(M||"").trim());if(U){let Q=g[g.length-1];(!Q||Q.text!==U)&&(g.push({role:"seed",text:U}),g.length>10&&(g=g.slice(-10)))}E(),N(),v||(v=!0,t?.({type:"chatHistory",sessionId:c||void 0})),r?.(!0),setTimeout(()=>{try{X?.focus?.()}catch{}},20)}function D(){h&&(h=!1,x.style.display="none",J(),ne(e?.()),r?.(!1))}function T(M){h?D():ge(M)}function O(M){let k=String(M||"").trim();return!k||f?!1:(i?.(),f=!0,b="",g.push({role:"user",text:k}),g.push({role:"model",text:"\u2026",streaming:!0}),g.length>10&&(g=g.slice(-10)),X&&(X.value=""),J(),E(),N(),d?.(!0),t?.({type:"chatSend",sessionId:c||void 0,message:k}),!0)}function z(M){if(!M||typeof M!="object")return!1;if(M.type==="chatHistory"){if(M.sessionId&&(c=M.sessionId),M.reset)return g=[],f=!1,b="",E(),Z(e?.(),!0),N(),!0;if(!f){let k=Array.isArray(M.messages)?M.messages.slice(-6).map(C=>({role:C.role==="user"?"user":"model",text:String(C.text||""),mood:C.mood||""})):[],U=g.filter(C=>C.role==="seed"),Q=k.slice();for(let C of U)Q.some(F=>F.text===C.text)||Q.push(C);g=Q.slice(-8),E(),N()}return!0}if(M.type==="start")return!c&&M.sessionId&&(c=M.sessionId),M.requestId&&(m=M.requestId),!0;if(M.type!=="mood"&&M.type!=="delta"&&M.type!=="done"&&M.type!=="error")return!1;if(M.sessionId&&c&&M.sessionId!==c||M.requestId&&m&&M.requestId!==m)return!0;if(M.type==="mood"&&M.mood)return o?.(M.mood,b||"\u2026",6500),l?.(M.mood==="redhot"||M.mood==="puffed"?"ANGRY":"CHIME"),!0;if(M.type==="delta"&&M.text){b+=M.text;let k=g[g.length-1];k&&k.role==="model"&&(k.text=b);let U=L?.querySelector?.('[data-gp-stream="1"]');return U?(U.textContent=b,L&&(L.scrollTop=L.scrollHeight||0)):E(),!0}if(M.type==="done"){f=!1;let k=String(M.text||b||"").trim(),U=g[g.length-1];return U&&U.role==="model"?(U.text=k||U.text,U.streaming=!1):k&&g.push({role:"model",text:k}),E(),N(),M.mood&&k?o?.(M.mood,k,5600):d?.(!0),l?.("SPARKLE"),!0}if(M.type==="error"){f=!1;let k="\u521A\u521A\u8D70\u795E\u4E86\u4E00\u4E0B\uFF0C\u518D\u8BF4\u4E00\u904D\u597D\u4E0D\u597D\u55B5~",U=g[g.length-1];return U&&U.role==="model"?(U.text=k,U.streaming=!1):g.push({role:"model",text:k}),E(),N(),o?.("","",0),!0}return!1}for(let M of["mousedown","click","dblclick","contextmenu"])x.addEventListener(M,k=>{k?.stopPropagation?.()});S.addEventListener("mousedown",M=>{M?.stopPropagation?.()}),S.addEventListener("click",M=>{M?.stopPropagation?.(),T()}),se?.addEventListener("click",M=>{M?.stopPropagation?.(),u=!u,cp(u),A()}),B?.addEventListener("click",M=>{M?.stopPropagation?.(),t?.({type:"chatReset",sessionId:c||void 0})}),te?.addEventListener("click",M=>{M?.stopPropagation?.(),D()}),X?.addEventListener("input",()=>{N(),s=sp(X.value),y=0,K()}),x.addEventListener("keydown",M=>{if(M){if(s.length&&!M.isComposing){if(M.key==="ArrowDown"){M.preventDefault?.(),M.stopPropagation?.(),y=(y+1)%s.length,K();return}if(M.key==="ArrowUp"){M.preventDefault?.(),M.stopPropagation?.(),y=(y-1+s.length)%s.length,K();return}if(M.key==="Tab"||M.key==="Enter"){M.preventDefault?.(),M.stopPropagation?.();let k=s[y];k&&O(k.cmd);return}if(M.key==="Escape"){M.preventDefault?.(),M.stopPropagation?.(),J();return}}M.key==="Escape"&&!M.isComposing&&h&&(M.preventDefault?.(),M.stopPropagation?.(),D())}}),I?.addEventListener("submit",M=>{M?.preventDefault?.(),M?.stopPropagation?.(),O(X?.value||"")});let R=M=>{if(!(!a()||!M)&&M.altKey&&!M.ctrlKey&&!M.metaKey&&!M.shiftKey){let k=String(M.key||"").toLowerCase();(M.code==="KeyG"||k==="g")&&(M.preventDefault?.(),T())}},j=M=>{if(!a()||!h||u||!M)return;let k=M.target;if(!(k&&(x.contains?.(k)||S.contains?.(k)))){for(let U of n)if(U&&k&&U.contains?.(k))return;D()}};return globalThis.window?.addEventListener?.("keydown",R),globalThis.document?.addEventListener?.("mousedown",j),Z(e?.(),!0),ne(e?.()),{el:x,fabEl:S,isOpen:()=>h,isPinned:()=>u,isWaiting:()=>f,getSessionId:()=>c,getMessages:()=>g.slice(),open:ge,close:D,toggle:T,sendMessage:O,syncAccent:P,syncContext:le,handleEvent:z,destroy(){try{globalThis.window?.removeEventListener?.("keydown",R)}catch{}try{globalThis.document?.removeEventListener?.("mousedown",j)}catch{}}}}var qt=Object.freeze({DETACHED:"DETACHED",MOUNTING:"MOUNTING",MOUNTED:"MOUNTED",DEGRADED:"DEGRADED",RECOVERING:"RECOVERING"});function Yo({findAnchor:e,isConnected:t,mountToAnchor:a,debounceMs:n=120,baseBackoffMs:r=300,maxBackoffMs:i=8e3,degradeThreshold:o=5,nowMs:l=()=>Date.now(),onStateChange:d=()=>{}}={}){let p=qt.DETACHED,h=0,u=0,f=0,v="init",c=!1,m=!1,b=null,g=null;function s(B,te){if(te&&(v=String(te)),p!==B){p=B;try{d(w())}catch{}}}function y(){b&&(clearTimeout(b),b=null),g&&(clearTimeout(g),g=null)}function w(){return{state:p,failCount:h,remountCount:u,nextRetryAt:f,lastReason:v}}function x(B){m||g||(g=setTimeout(()=>{g=null,m||S("backoff_retry")},Math.max(20,B)))}function S(B="probe"){if(m)return!1;let te=l();if(p===qt.MOUNTED){if(typeof t=="function"?!!t():!0)return!0;s(qt.RECOVERING,B||"detached_from_dom")}else if(p===qt.DEGRADED){if(B!=="dom_mutation"&&B!=="manual")return!1;s(qt.RECOVERING,B)}else if(p===qt.DETACHED){if(f>te&&B==="probe")return!1;s(qt.MOUNTING,B)}let L=typeof e=="function"?e():null;if(L&&typeof a=="function"&&a(L))return c&&p===qt.RECOVERING&&(u+=1),c=!0,h=0,f=0,g&&(clearTimeout(g),g=null),s(qt.MOUNTED,B||"mounted"),!0;if(h+=1,h>=o)return f=0,g&&(clearTimeout(g),g=null),s(qt.DEGRADED,B||"anchor_missing_degraded"),!1;let W=Math.min(i,r*Math.pow(2,Math.max(0,h-1)));return f=te+W,s(qt.DETACHED,B||"anchor_missing"),x(W),!1}function $(B="dom_mutation"){m||b||(b=setTimeout(()=>{b=null,m||S(B)},Math.max(10,n)))}function G(){m||(y(),h=0,f=0,c=!1,s(qt.DETACHED,"reset"))}function se(){m=!0,y()}return{probe:S,scheduleProbe:$,reset:G,destroy:se,getSnapshot:w}}function Uo({autoHideMs:e=7e3,storageKey:t="gp_seen_celebrate_turn_id",storage:a=null,nowFn:n=()=>Date.now(),onChange:r=null}={}){let i=new Set;try{let x=a?.getItem?.(t);x&&i.add(String(x))}catch{}let o="",l="",d=e,p=0,h=!1,u=!1,f=!1,v=null;function c(){v&&(clearTimeout(v),v=null)}function m(x){if(x){i.add(x);try{a?.setItem?.(t,x)}catch{}}}function b(x){c();let S=Math.max(0,Number(x)||0);if(S===0){f=!0,p=0,typeof r=="function"&&r();return}p=n()+S,v=setTimeout(()=>{if(v=null,h){d=0;return}f=!0,d=0,p=0,typeof r=="function"&&r()},S)}function g(x={},S={}){let $=n(),G=x?.status||"",se=String(x?.turnId||"").trim(),B=String(x?.reactionText||"").trim();if(G!=="celebrating"||!se||!B)return o&&G!=="celebrating"&&(c(),o="",l="",u=!1,f=!1,d=e,p=0),{visible:!1,text:"",turnId:""};if(o===se&&!u&&!f&&!h&&p>0&&$>=p&&(f=!0,d=0,p=0,c()),se!==o){if(i.has(se))return{visible:!1,text:"",turnId:se,deduped:!0};m(se),o=se,l=B,u=!1,f=!1,d=e,typeof S.hovered=="boolean"&&(h=S.hovered),h?(c(),p=0):b(e)}else B!==l&&!u&&!f&&(l=B);let te=!!(o&&l&&!u&&!f);return{visible:te,text:te?l:"",turnId:o,dismissed:u,expired:f}}function s(x){let S=!!x;if(S===h||(h=S,!o||u||f))return;let $=n();h?(p>0&&(d=Math.max(250,p-$)),c(),p=0):b(Math.max(250,d))}function y(){return o?(u=!0,f=!0,d=0,p=0,c(),m(o),typeof r=="function"&&r(),!0):!1}function w(){c()}return{sync:g,setHover:s,dismiss:y,dispose:w,isActive:()=>!!(o&&l&&!u&&!f),getState:()=>({activeTurnId:o,activeText:l,hovered:h,dismissed:u,expired:f,remainingMs:d})}}var hn=450,Zn=2600;function Xo(){return{firstSeenAt:new Map,armedUntil:new Map}}function Go(e,t=Date.now(),a){if(!a||!a.firstSeenAt)return;let n=new Set;for(let r of e||[])!r||!r.id||(n.add(r.id),a.firstSeenAt.has(r.id)||a.firstSeenAt.set(r.id,t));for(let r of Array.from(a.firstSeenAt.keys()))n.has(r)||(a.firstSeenAt.delete(r),a.armedUntil?.delete(r))}function Wo({confId:e,decision:t,riskLevel:a="low",nowMs:n=Date.now(),state:r}={}){if(String(t||"").toLowerCase()==="reject")return{allowed:!0,reason:"ok"};if(!e||!r)return{allowed:!0,reason:"ok"};let o=r.firstSeenAt?.get(e);if(typeof o=="number"){let l=n-o;if(l>=0&&l<hn)return{allowed:!1,reason:"cooling",remainingMs:hn-l}}if(a==="high"){let l=r.armedUntil?.get(e)||0;return n>l?(r.armedUntil?.set(e,n+Zn),{allowed:!1,reason:"needs_arm",remainingMs:Zn}):(r.armedUntil?.delete(e),{allowed:!0,reason:"ok",ackHighRisk:!0})}return{allowed:!0,reason:"ok"}}function dp(e){return e==="plan_review"?'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="2.5" width="10" height="11" rx="1.5"/><path d="M5.5 6h5M5.5 8.8h5M5.5 11.4h3"/></svg>':e==="turn_done"?'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg>':'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5L14 13H2L8 2.5z"/><path d="M8 6.5v3M8 11.3h.01"/></svg>'}function Vo(e){return!Array.isArray(e)||!e.length?"":e.map(t=>`${t.id}:${t.kind||""}:${t.subtype||""}:${t.riskLevel||""}:${t.remindCount||0}:${t.canQuickAction?1:0}:${t.summary||""}:${t.projectName||""}:${t.sessionTitle||""}`).join("|")}function Zo({surface:e="desktop",items:t=[],maxVisible:a=4,guardState:n=null,nowMs:r=Date.now()}={}){let i=Array.isArray(t)?t:[];if(!i.length)return"";let o=i.slice(0,Math.max(1,a)),l=Math.max(0,i.length-o.length),d=e==="desktop",p=o.map(u=>{let f=u.kind==="plan_review"?"plan":u.kind==="turn_done"?"done":"",v=dp(u.kind),c=u.kind==="plan_review"&&u.subtype==="question",m=u.kind==="plan_review"?`${v}${c?"\u7B49\u4F60\u56DE\u7B54":"\u7B49\u62CD\u677F"}`:u.kind==="turn_done"?`${v}\u5DF2\u5B8C\u6210`:`${v}\u5F85\u5BA1\u6279`,b=c?"\u53BB\u56DE\u7B54":"\u53BB\u62CD\u677F",g=Fe(u.id),s=u.riskLevel||"low",y=s==="high",w=n?.firstSeenAt?.get(u.id),x=typeof w=="number"&&r-w>=0&&r-w<hn,S=y&&(n?.armedUntil?.get(u.id)||0)>=r,$=(x?" is-cooling":"")+(S?" is-armed":""),G=S?"\u518D\u70B9\u786E\u8BA4":"\u5141\u8BB8",se=S?"\u518D\u70B9\u786E\u8BA4":"\u62CD\u677F\u901A\u8FC7",B="";if(d){u.kind==="approval"&&u.canQuickAction?B='<div class="conf-actions"><button class="conf-act allow'+$+'" data-conf-act="allow" data-conf-id="'+g+'">'+G+'</button><button class="conf-act reject" data-conf-act="reject" data-conf-id="'+g+'">\u62D2\u7EDD</button><button class="conf-act" data-conf-focus="1" data-conf-id="'+g+'">\u53BB\u67E5\u770B</button></div>':u.kind==="approval"?B='<div class="conf-actions"><button class="conf-act allow" data-conf-focus="1" data-conf-id="'+g+'">\u53BB\u5BA1\u6279</button></div>':u.kind==="plan_review"&&(B='<div class="conf-actions">'+(u.canQuickAction?'<button class="conf-act allow'+$+'" data-conf-act="allow" data-conf-id="'+g+'">'+se+'</button><button class="conf-act reject" data-conf-act="reject" data-conf-id="'+g+'">\u9000\u56DE</button><button class="conf-act" data-conf-focus="1" data-conf-id="'+g+'">\u53BB\u67E5\u770B</button>':'<button class="conf-act allow" data-conf-focus="1" data-conf-id="'+g+'">'+b+'</button><button class="conf-act" data-conf-dis="'+g+'">\u5FFD\u7565</button>')+"</div>");let L=y?'<span class="conf-kind risk">\u9AD8\u5371</span>':"";return'<div class="conf-card'+(y?" conf-risk-high":"")+'" data-conf-id="'+g+'" data-risk="'+Fe(s)+'" data-conf-wt="'+Fe(u.windowTitle||"")+'" data-conf-pn="'+Fe(u.projectName||"")+'"><div class="conf-head"><span class="conf-proj"><span class="conf-dot" style="background:'+Fe(u.projectColor||"#a1a1aa")+'"></span>'+Fe((u.projectName||"Antigravity")+" \xB7 "+(u.sessionTitle||""))+'</span><span class="conf-right">'+L+'<span class="conf-kind '+f+'">'+m+'</span><span class="conf-time">'+(u.elapsedSec||0)+'s</span><button class="conf-dismiss" title="\u5FFD\u7565" data-conf-dis="'+g+'">\xD7</button></span></div><div class="conf-sum">'+Fe(u.summary||"")+"</div>"+B+"</div>"}u.kind==="approval"&&u.canQuickAction?B='<div class="gp-card-acts"><button type="button" class="gp-card-act allow'+$+'" data-gpc-act="allow" data-gpc-id="'+g+'">'+G+'</button><button type="button" class="gp-card-act reject" data-gpc-act="reject" data-gpc-id="'+g+'">\u62D2\u7EDD</button><button type="button" class="gp-card-act" data-gpc-focus="'+g+'">\u53BB\u67E5\u770B</button></div>':u.kind==="approval"?B='<div class="gp-card-acts"><button type="button" class="gp-card-act" data-gpc-focus="'+g+'">\u53BB\u5BA1\u6279</button></div>':u.kind==="plan_review"&&(B=u.canQuickAction?'<div class="gp-card-acts"><button type="button" class="gp-card-act allow'+$+'" data-gpc-act="allow" data-gpc-id="'+g+'">'+se+'</button><button type="button" class="gp-card-act reject" data-gpc-act="reject" data-gpc-id="'+g+'">\u9000\u56DE</button><button type="button" class="gp-card-act" data-gpc-focus="'+g+'">\u53BB\u67E5\u770B</button></div>':'<div class="gp-card-acts"><button type="button" class="gp-card-act" data-gpc-focus="'+g+'">'+b+'</button><button type="button" class="gp-card-act" data-gpc-del="'+g+'">\u5FFD\u7565</button></div>');let te=y?'<span class="gp-card-kind risk">\u9AD8\u5371</span>':"";return'<div class="gp-card'+(y?" gp-risk-high":"")+'" data-gpc-card="'+g+'" data-risk="'+Fe(s)+'"><div class="gp-card-head"><span class="gp-card-proj"><span class="gp-card-dot" style="background:'+Fe(u.projectColor||"#a1a1aa")+'"></span>'+Fe((u.projectName||"Antigravity")+" \xB7 "+(u.sessionTitle||""))+'</span><span class="gp-card-meta">'+te+'<span class="gp-card-kind '+f+'">'+m+'</span><span class="gp-card-time">'+(u.elapsedSec||0)+'s</span><button type="button" class="gp-card-del" data-gpc-del="'+g+'" title="\u5FFD\u7565">\xD7</button></span></div><div class="gp-card-sum">'+Fe(u.summary||"")+"</div>"+B+"</div>"}).join("");if(d){let u=l>0?'<div class="conf-overflow"><span>+'+l+' \u6761\u5F85\u786E\u8BA4</span><button class="conf-dismiss" id="btnDismissAllConf" title="\u5FFD\u7565\u5168\u90E8">\u5FFD\u7565\u5168\u90E8</button></div>':"";return'<div class="approval-stack" id="approvalStack">'+p+u+"</div>"}let h=l>0?'<div class="gp-stack-more"><span>+'+l+' \u6761\u5F85\u786E\u8BA4</span><button type="button" class="gp-card-del" data-gpc-clear="1" title="\u5FFD\u7565\u5168\u90E8">\u5FFD\u7565\u5168\u90E8</button></div>':"";return p+h}function La(e,t){let a=[0];for(let o=1;o<e.length;o++)a.push(a.at(-1)+Math.hypot(e[o][0]-e[o-1][0],e[o][1]-e[o-1][1]));let n=Math.max(0,Math.min(1,t))*a.at(-1),r=1;for(;r<e.length-1&&a[r]<n;)r++;let i=(n-a[r-1])/Math.max(1e-9,a[r]-a[r-1]);return e[r-1].map((o,l)=>o+(e[r][l]-o)*i)}var Wr=e=>e.slice(1).reduce((t,a,n)=>t+Math.hypot(a[0]-e[n][0],a[1]-e[n][1]),0);function gp(e,t){let a=0,n=Wr(e),r=[];for(let o=1;o<e.length;o++){let l=e[o-1],d=e[o],p=d[0]-l[0],h=d[1]-l[1],u=Math.hypot(p,h);for(let f=1;f<t.length;f++){let v=t[f-1],c=t[f],m=c[0]-v[0],b=c[1]-v[1],g=p*b-h*m;if(Math.abs(g)<1e-9)continue;let s=((v[0]-l[0])*b-(v[1]-l[1])*m)/g,y=((v[0]-l[0])*h-(v[1]-l[1])*p)/g;s>=-1e-8&&s<=1+1e-8&&y>=-1e-8&&y<=1+1e-8&&r.push((a+s*u)/n)}a+=u}let i=r.filter((o,l)=>r.findIndex(d=>Math.abs(o-d)<1e-7)===l);if(i.length!==1)throw new RangeError("Each tier must cross every column exactly once");return i[0]}function fs(e){let t=!!(e.seams?.length||e.tiers?.length),a=e.seams?.length||(e.columns??8),n=e.seams?.length?e.seams:Array.from({length:a},(h,u)=>[La(e.waist,u/(a-1)),La(e.hem,u/(a-1))]);if(t&&n.some(h=>Wr(h)<1))throw new RangeError("Columns must have nonzero source length");let r=n.map(h=>[0,...e.tiers?.length?e.tiers.map(u=>gp(h,u)):[.5],1]);for(let h of r)if(h.some((u,f)=>f>0&&u-h[f-1]<.001))throw new RangeError("Tier intersections must be ordered from waist to hem, with nonzero links");let i=r[0].length-1,o=t?Math.max(2,Math.ceil(((e.rows??5)-1)/i)):0,l=t?i*o+1:e.rows??5,d=new Float64Array(l*a*2),p=[];for(let h=0;h<a;h++){p[h]=[];for(let u=0;u<l;u++){let f=t?Math.min(i-1,Math.floor(u/o)):0,v=t?(u-f*o)/o:u/(l-1),c=t?r[h][f]+(r[h][f+1]-r[h][f])*v:v;p[h].push(c),d.set(La(n[h],c),(u*a+h)*2)}}if(t)for(let h=0;h<l-1;h++)for(let u=0;u<a-1;u++){let f=(h*a+u)*2,v=f+2,c=f+a*2,m=c+2,b=(g,s,y)=>(d[s]-d[g])*(d[y+1]-d[g+1])-(d[s+1]-d[g+1])*(d[y]-d[g]);if(b(f,v,m)<=1e-6||b(f,m,c)<=1e-6)throw new RangeError("Columns must be ordered left to right without crossing")}return{custom:t,cols:a,rows:l,rest:d,seams:n,joints:r,fractions:p,lengths:n.map(Wr),top:n.map(h=>h[0])}}var Ie=(e,t,a)=>{(typeof e!="number"||!Number.isFinite(e))&&a.push(`${t}: expected a finite number`)},Mt=(e,t,a)=>{Ie(e,t,a),typeof e=="number"&&e<=0&&a.push(`${t}: must be positive`)},ga=(e,t,a)=>{Ie(e,t,a),typeof e=="number"&&e<0&&a.push(`${t}: must be nonnegative`)},up=(e,t,a)=>{ga(e,t,a),typeof e=="number"&&(!Number.isInteger(e)||e>8)&&a.push(`${t}: expected an integer from 0 to 8`)},jt=(e,t,a)=>{Mt(e,t,a),typeof e=="number"&&!Number.isInteger(e)&&a.push(`${t}: expected an integer`)},mn=(e,t,a)=>{Ie(e,t,a),typeof e=="number"&&!Number.isInteger(e)&&a.push(`${t}: expected an integer`)},Kn=(e,t,a)=>{(typeof e!="string"||!e.trim())&&a.push(`${t}: expected a non-empty string`)},Rt=(e,t=0,a=1/0)=>(n,r,i)=>{if(!Array.isArray(n)){i.push(`${r}: expected an array`);return}(n.length<t||n.length>a)&&i.push(`${r}: expected ${t}..${a} items`),n.forEach((o,l)=>e(o,`${r}[${l}]`,i))},Ve=Rt(Ie,2,2),_t=(e,t,a)=>{Ve(e,t,a),Array.isArray(e)&&e.length===2&&e[0]>=e[1]&&a.push(`${t}: start must be less than end`)},qe=(e,t=[])=>(a,n,r)=>{if(!a||typeof a!="object"||Array.isArray(a)){r.push(`${n}: expected an object`);return}let i=a;for(let[o,l]of Object.entries(e))i[o]===void 0&&t.includes(o)||l(i[o],`${n}.${o}`,r)},wn={cx:Ie,cy:Ie,rx:Mt,ry:Mt},ia=qe(wn),Ua=Rt(Ve,3),pa=Rt(Ve,2),Xa=(e,t,a)=>{Ie(e,t,a),typeof e=="number"&&(e<0||e>1)&&a.push(`${t}: must be between 0 and 1`)},fp=e=>qe({version:(t,a,n)=>{t!==1&&n.push(`${a}: only version 1 is supported`)},image:qe({width:jt,height:jt}),head:qe({...wn,shiftX:Ie,shiftY:Ie,pivotX:Ie,pivotY:Ie,maxRoll:Ie,weightBand:_t,turnBand:_t,weightOutline:Ua,weightFeather:Mt},["weightOutline","weightFeather"]),body:qe({pivotX:Ie,pivotY:Ie,maxRoll:Ie,breathBand:_t,rollBand:_t,chest:ia,shoulders:Rt(ia),hip:qe({shift:Ie,band:_t})},["hip"]),face:qe({nose:ia,mouth:ia,eyeA:ia,eyeB:ia,earL:ia,earR:ia,brow:qe({...wn,band:_t}),jaw:qe({...wn,band:_t})}),buns:qe({bunL:ia,bunR:ia},["bunL","bunR"]),eyes:Rt(qe({opening:Ua,roi:Ua,x0:Ie,x1:Ie,top:Rt(Ie,24,24),bot:Rt(Ie,24,24)},e?["x0","x1","top","bot"]:[]),2,2),mouth:qe({cx:Ie,cy:Ie,angle:Ie,halfLen:Mt,bow:Ie,area:qe({...wn,angle:Ie})}),cheeks:Rt(Ve,2,2),strands:Rt(qe({name:Kn,nodes:pa,sigma:Mt,k:Mt,max:Mt})),accessories:Rt(qe({name:Kn,pivot:Ve,tip:Ve,split:Xa,box:Rt(mn,4,4),color:qe({redness:Xa,minRed:Ie})})),hand:qe({outline:Ua,jaw:pa,jawRange:_t,background:Ua,elbow:Ve,wrist:Ve,knuckle:Ve,contact:Ve,forearmShare:Xa,armBand:_t,wristBand:_t,handBand:_t,fingerXBand:_t,fingerYBand:_t,pinBand:_t}),cloth:Rt(qe({name:Kn,outline:Ua,waist:pa,hem:pa,columns:jt,rows:jt,stiffness:Mt,damping:Mt,max:Mt,tierGain:Mt,highModeDamping:Mt,responseGain:Mt,swing:Mt,follow:Xa,cohesion:up,wind:ga,behind:(t,a,n)=>{typeof t!="boolean"&&n.push(`${a}: expected a boolean`)},parent:Kn,scale:Mt,seams:Rt(pa,0,64),tiers:Rt(pa,0,8)},["tierGain","highModeDamping","seams","tiers","responseGain","columns","rows","stiffness","damping","max","swing","follow","cohesion","wind","behind","parent","scale"])),legs:qe({spine:Xa,bob:ga,twist:ga,pelvis:Ve,shift:ga,tilt:ga,bend:ga,band:_t,split:pa,left:qe({hip:Ve,knee:Ve,ankle:Ve}),right:qe({hip:Ve,knee:Ve,ankle:Ve})},["spine","bob","twist"]),arms:qe({swing:ga,bend:ga,inward:Xa,left:qe({shoulder:Ve,elbow:Ve,wrist:Ve,split:pa}),right:qe({shoulder:Ve,elbow:Ve,wrist:Ve,split:pa})},["swing","bend","inward"]),mesh:qe({baseCell:jt,fine:qe({x0:mn,x1:mn,y0:mn,y1:mn,cell:jt}),handCell:jt,tasselCell:jt,eyeBallCell:jt,eyeCell:jt,spriteCell:jt,clothCell:jt},["clothCell"]),view:qe({padTop:Ie,padSide:Ie,gazeCenter:Ve,irisTravel:Mt},["gazeCenter","irisTravel"])},["buns","strands","accessories","hand","cloth","legs","arms"]);function hs(e,t={}){let a=[];if(fp(t.draft??!1)(e,"rig",a),a.length)return a;let n=e;n.eyes.forEach((i,o)=>{let l=["x0","x1","top","bot"];if(!(t.draft&&l.every(d=>i[d]===void 0))){if(l.some(d=>i[d]===void 0)){a.push(`rig.eyes[${o}]: supply all x0/x1/top/bot fields or omit all in a draft`);return}i.x0>=i.x1&&a.push(`rig.eyes[${o}].x1: must exceed x0`),i.top.some((d,p)=>d>i.bot[p])&&a.push(`rig.eyes[${o}].top: must not exceed bottom curve`)}}),(n.mesh.fine.x0>=n.mesh.fine.x1||n.mesh.fine.y0>=n.mesh.fine.y1)&&a.push("rig.mesh.fine: rectangle must have positive area"),(n.view.padTop<=-1||n.view.padTop>=1||n.view.padSide<=-.5)&&a.push("rig.view: margins must leave a positive viewport");for(let[i,o]of(n.strands??[]).entries())o.nodes.some((l,d)=>d>0&&l[0]===o.nodes[d-1][0]&&l[1]===o.nodes[d-1][1])&&a.push(`rig.strands[${i}].nodes: consecutive nodes must differ`);for(let[i,o]of(n.accessories??[]).entries())(o.box[0]<0||o.box[1]<0||o.box[2]>n.image.width||o.box[3]>n.image.height)&&a.push(`rig.accessories[${i}].box: rectangle must stay inside the image`),(o.split<=0||o.split>=1)&&a.push(`rig.accessories[${i}].split: must be strictly between 0 and 1`),o.pivot.every((l,d)=>l===o.tip[d])&&a.push(`rig.accessories[${i}].tip: must differ from pivot`),(o.box[0]>=o.box[2]||o.box[1]>=o.box[3])&&a.push(`rig.accessories[${i}].box: rectangle must have positive area`);let r=new Set;if(n.legs){(n.legs.twist??0)>15&&a.push("rig.legs.twist: must be between 0 and 15 degrees");let i=n.legs;for(let o of["left","right"]){let l=i[o];i.band[0]<l.hip[1]&&l.hip[1]<l.knee[1]&&l.knee[1]<l.ankle[1]||a.push(`rig.legs.${o}: require band start < hip y < knee y < ankle y`)}i.split.some((o,l)=>l>0&&o[1]<=i.split[l-1][1])&&a.push("rig.legs.split: y coordinates must increase")}if(n.arms){(n.arms.swing??4)>10&&a.push("rig.arms.swing: must be between 0 and 10 degrees"),(n.arms.bend??6)>12&&a.push("rig.arms.bend: must be between 0 and 12 degrees");for(let i of["left","right"]){let o=n.arms[i],l=`rig.arms.${i}`;o.shoulder[1]<o.elbow[1]&&o.elbow[1]<o.wrist[1]||a.push(`${l}: require shoulder y < elbow y < wrist y`);for(let[d,p]of Object.entries({shoulder:[o.shoulder],elbow:[o.elbow],wrist:[o.wrist],split:o.split}))p.some(([h,u])=>h<0||u<0||h>=n.image.width||u>=n.image.height)&&a.push(`${l}.${d}: points must stay inside the image`);if(o.split.some((d,p)=>p>0&&d[1]<=o.split[p-1][1]))a.push(`${l}.split: y coordinates must increase`);else{let d=p=>{let h=0;for(;h<o.split.length-2&&p>o.split[h+1][1];)h++;let u=o.split[h],f=o.split[h+1],v=Math.max(0,Math.min(1,(p-u[1])/(f[1]-u[1])));return u[0]+(f[0]-u[0])*v};[o.elbow,o.wrist].some(([p,h])=>i==="left"?d(h)<=p:d(h)>=p)&&a.push(`${l}.split: must lie on the body side of elbow and wrist`)}}}for(let[i,o]of(n.cloth??[]).entries()){if((!/^[A-Za-z0-9_-]+$/.test(o.name)||r.has(o.name))&&a.push(`rig.cloth[${i}].name: must be a unique layer-safe name`),o.parent!==void 0&&!r.has(o.parent)&&a.push(`rig.cloth[${i}].parent: must name an earlier cloth entry`),((o.columns??2)<2||(o.rows??2)<2)&&a.push(`rig.cloth[${i}]: columns and rows must be at least 2`),o.seams?.length===1&&a.push(`rig.cloth[${i}].seams: at least two columns required`),o.seams?.length||o.tiers?.length){o.seams?.some(l=>l.some((d,p)=>p>0&&d[1]<=l[p-1][1]))&&a.push(`rig.cloth[${i}].seams: y must increase from waist to hem`);try{fs(o)}catch(l){a.push(`rig.cloth[${i}]: ${l instanceof Error?l.message:String(l)}`)}}r.add(o.name)}return a}function ei(e){let t=hs(e);if(t.length)throw new Error(`Invalid rig:
${t.join(`
`)}`);return structuredClone(e)}var hp=(e,t,a)=>{let n=Math.min(1,Math.max(0,(a-e)/(t-e)));return n*n*(3-2*n)},mp=16;function ms(e){let t=e?.weightOutline;if(!Array.isArray(t)||t.length<3)return null;let a=Number.isFinite(e.weightFeather)&&e.weightFeather>0?e.weightFeather:mp;function n(r,i){let o=!1,l=1/0;for(let d=0,p=t.length-1;d<t.length;p=d++){let[h,u]=t[p],[f,v]=t[d];u>i!=v>i&&r<h+(i-u)*(f-h)/(v-u)&&(o=!o);let c=f-h,m=v-u,b=Math.min(1,Math.max(0,((r-h)*c+(i-u)*m)/(c*c+m*m||1)));l=Math.min(l,Math.hypot(r-h-c*b,i-u-m*b))}return o?0:l}return(r,i)=>1-hp(0,a,n(r,i))}var Ga=(e,t,a)=>Math.max(t,Math.min(a,e)),Ut=(e,t,a)=>{let n=Ga((a-e)/(t-e),0,1);return n*n*(3-2*n)},nr=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),Jn=(e,t,a)=>{let n=e[0]-t[0],r=e[1]-t[1],i=Math.cos(a),o=Math.sin(a);return[t[0]+n*i-r*o,t[1]+n*o+r*i]};function Ko(e,t,a,n){let r=nr(e,t),i=nr(a,n),o=(t[0]-e[0])/r,l=(t[1]-e[1])/r,d=(n[0]-a[0])/i,p=(n[1]-a[1])/i,h=i/r,u=[d*h*o+p*l,d*h*l-p*o,p*h*o-d*l,p*h*l+d*o];return[...u,a[0]-u[0]*e[0]-u[1]*e[1],a[1]-u[2]*e[0]-u[3]*e[1]]}var Jo=(e,t)=>[t[0]*e[0]+t[1]*e[1]+t[4],t[2]*e[0]+t[3]*e[1]+t[5]],Rr=Object.freeze({spine:.7,bob:2,twist:0});function bp(e,t,a=null){if(!e)return null;let n=[e.left,e.right].map((Y,I)=>{let X=nr(Y.hip,Y.knee),V=nr(Y.knee,Y.ankle),A=Math.min(X,V)*.05,P=Math.hypot(X,A),N=Math.hypot(V,A),H=Y.ankle[0]-Y.hip[0],E=Y.ankle[1]-Y.hip[1],Z=H*(Y.knee[1]-Y.hip[1])-E*(Y.knee[0]-Y.hip[0]);return{...Y,u:P,v:N,depth:A,lateral:Z/Math.hypot(H,E),side:Math.sign(Z)||(I?1:-1)}}),r=ms(a),i=(e.twist??0)>0,o=(e.twist??0)*Math.PI/180,l=Math.max(1,...n.map(Y=>Math.abs(Y.hip[0]-e.pelvis[0])*1.35)),d=Math.max(t.chest.rx,...t.shoulders.map(Y=>Math.abs(Y.cx-t.chest.cx)+Y.rx)),p=[0,0],h=[0,0],u=0,f=(Y,I,X,V)=>{let A=Y-I,P=Math.max(0,1-(A/X)**2);return A*(Math.cos(V)-1)+X*.75*P*P*Math.sin(V)},v=[0,0,0],c=[0,0,0],m=0,b=0,g=0,s=0,y;function w(Y,I){let X=Ga(Y.weightShift??0,-1,1),V=Math.min(Math.max(I,0),.05),A=h[0],P=i?o*Ga(.4*X+(V?.6*Math.tanh((X-g)/V):0),-1,1):0;if(!V)i&&(p.fill(P),h.fill(0),u=0),v.fill(X),c.fill(0),m=0,b=0;else{let N=(e.bob??Rr.bob)*Math.min(1,Math.abs(X-g)/V/1.5),H=Math.ceil(V*240),E=V/H;for(let Z=0;Z<H;Z++){for(let J=0;J<3;J++){let K=J?v[J-1]:X;c[J]+=(576*(K-v[J])-2*.9*24*c[J])*E,v[J]+=c[J]*E}if(i)for(let J=0;J<2;J++){let K=J?p[0]:P;h[J]+=(196*(K-p[J])-2*.95*14*h[J])*E,p[J]+=h[J]*E}b+=(576*(N-m)-2*.9*24*b)*E,m+=b*E}}i&&V&&(u=(h[0]-A)/V),g=X,s++}let x=Math.min(...n.map(Y=>Y.ankle[1])),S,$,G;function se(Y){let I=Ga(Y.weightShift??0,-1,1),X=Ga(Y.bodyAngleX??0,-10,10);if(I===S&&X===$&&s===y)return G;S=I,$=X,y=s;let V=-e.tilt*I,A=e.shift*I+X/10*(t.hip?.shift??e.shift),P=i?s?p[0]:o*.4*I:0,N=i?-(1-(e.spine??Rr.spine))*(s?p[1]:P):0,H=D=>{let T=Jn(D,e.pelvis,V);return i&&(T[0]+=f(D[0],e.pelvis[0],l,P)),T[0]+=A,T},E=n.map(D=>H(D.hip)),Z=n.map((D,T)=>D.lateral+D.side*e.bend*Math.max(0,T?-I:I)**2),J=I*I+(X/10)**2,K=e.bend**2/Math.min(...n.map(D=>D.u+D.v))*J,ne=D=>(D+Math.hypot(D,K))/2,le=m+e.bend**2/Math.min(...n.map(D=>D.u+D.v))*I*I;for(let D=0;D<n.length;D++){let T=n[D],O=E[D],z=O[0]-T.ankle[0],R=Math.sqrt(Math.max(0,T.u*T.u-Z[D]**2))+Math.sqrt(Math.max(0,T.v*T.v-Z[D]**2)),j=T.ankle[1]-Math.sqrt(Math.max(0,R*R-z*z))-O[1];le+=ne(j-le)}let ge=n.map((D,T)=>{let O=[E[T][0],E[T][1]+le],z=D.ankle;if(!I&&!X&&!m&&!P)return{hip:D.hip,knee:D.knee,ankle:z,hip3:[...D.hip,0],knee3:[...D.knee,D.depth],ankle3:[...z,0],upper:[1,0,0,1,0,0],lower:[1,0,0,1,0,0]};let R=z[0]-O[0],j=z[1]-O[1],M=Math.hypot(R,j),k=(D.u*D.u-D.v*D.v+M*M)/(2*M),U=Math.sqrt(Math.max(0,D.u*D.u-k*k)),Q=[O[0]+R/M*k-j/M*Z[T],O[1]+j/M*k+R/M*Z[T]],C=Math.sqrt(Math.max(0,U*U-Z[T]**2));return{hip:O,knee:Q,ankle:z,hip3:[...O,0],knee3:[...Q,C],ankle3:[...z,0],upper:Ko(D.hip,D.knee,O,Q),lower:Ko(D.knee,D.ankle,Q,z)}});return G={ws:I,bx:X,angle:V,shift:A,drop:le,bones:ge,...i&&{twist:{pelvis:P,shoulder:N,head:0,acceleration:u}},trunk:{spine:v[0],chest:v[1],head:v[2],bob:m}},G}function B(Y){let I=e.split,X=0;for(;X<I.length-2&&Y>I[X+1][1];)X++;let V=I[X],A=I[X+1],P=Ga((Y-V[1])/(A[1]-V[1]),0,1);return V[0]+(A[0]-V[0])*P}function te(Y,I){let X=I>=e.split[0][1]?+(Y>=B(I)):Ut(B(I)-4,B(I)+4,Y),V=n.map(A=>({leg:Ut(e.band[0],A.hip[1],I),shin:Ut(A.knee[1]-45,A.knee[1]+45,I),pin:1-Ut(A.ankle[1]-55,A.ankle[1],I)}));return r?{right:X,perBone:V,headSide:r(Y,I)}:{right:X,perBone:V}}function L(Y,I,X,V,A){let P=se(A);if(!P.ws&&!P.bx&&!P.trunk.chest&&!P.trunk.head&&!m&&!P.twist?.pelvis&&!P.twist?.shoulder)return;let N=[e.pelvis[0]+P.shift,e.pelvis[1]+P.drop],H=1-Ut(Math.min(t.chest.cy,e.pelvis[1]-1),e.pelvis[1],X),E=1-Ut(...e.band,X),Z=e.spine??Rr.spine,J=e.tilt*(1-Z)*P.trunk.chest,K=e.shift*(1.12*P.trunk.chest-P.ws)+Math.sin(J)*Math.max(0,e.pelvis[1]-t.chest.cy),ne=O=>{let z=Jn(O,e.pelvis,P.angle);z[0]+=P.shift,z[1]+=P.drop;let R=Jn(z,N,(J-P.angle)*E);return R[0]+=K*H,R},le=ne(Y),ge=V.headSide??1;if(a){let O=(1-Ut(...a.weightBand,X))*ge,z=ne([a.pivotX,a.pivotY]),R=-e.tilt*(1-Z)*P.trunk.head*O,j=Jn(le,z,R);le[0]=j[0]+e.shift*1.12*(P.trunk.head-P.trunk.chest)*O,le[1]=j[1]}if(i){let O=t.chest.cy+Math.max(40,(e.pelvis[1]-t.chest.cy)*.5),z=Ut(t.chest.cy,O,X),R=P.twist.shoulder+(P.twist.pelvis-P.twist.shoulder)*z,j=t.chest.cx+(e.pelvis[0]-t.chest.cx)*z,M=d+(l-d)*z,k=a?ge===1?Ut(...a.weightBand,X):1-(1-Ut(...a.weightBand,X))*ge:1;le[0]+=f(I,j,M,R)*k}let D=0,T=0;n.forEach((O,z)=>{let R=P.bones[z],j=V.perBone[z],M=Jo(Y,R.upper),k=Jo(Y,R.lower),U=M[0]+(k[0]-M[0])*j.shin,Q=M[1]+(k[1]-M[1])*j.shin,C=z?V.right:1-V.right;D+=((le[0]-Y[0])*(1-j.leg)+(U-Y[0])*j.leg)*j.pin*C,T+=((le[1]-Y[1])*(1-j.leg)+(Q-Y[1])*j.leg)*j.pin*C}),Y[0]+=D,Y[1]+=T}function W(Y){return 1-Ut(x-55,x,Y)}return{frame:se,weights:te,apply:L,pin:W,step:w}}var Ta=(e,t,a)=>Math.max(t,Math.min(a,e)),bn=(e,t=0)=>Number.isFinite(e)?e:t,yn=(e,t,a)=>{let n=Ta((a-e)/Math.max(1e-6,t-e),0,1);return n*n*(3-2*n)},zr=(e,t,a)=>{let n=e[0]-t[0],r=e[1]-t[1],i=Math.cos(a),o=Math.sin(a);return[t[0]+n*i-r*o,t[1]+n*o+r*i]},kn=Object.freeze({swing:4,bend:6,inward:.4});function yp(e,t,a=null){if(!e)return null;let n=Ta(bn(e.swing,kn.swing),0,10)*Math.PI/180,r=Ta(bn(e.bend,kn.bend),0,12)*Math.PI/180,i=Ta(bn(e.inward,kn.inward),0,1),o=[e.left,e.right];function l(u,f){let v=0;for(;v<u.length-2&&f>u[v+1][1];)v++;let c=u[v],m=u[v+1],b=Ta((f-c[1])/Math.max(1e-6,m[1]-c[1]),0,1);return c[0]+(m[0]-c[0])*b}function d(u,f){return o.map((v,c)=>{let m=Math.max(1,v.elbow[1]-v.shoulder[1]),b=Math.max(1,v.wrist[1]-v.elbow[1]),g=Math.max(1,Math.min(m,b,t.chest.ry)*.2),s=l(v.split,f),y=c?u-s:s-u,w=+(y>=0),x=yn(-g,g,y),S=yn(v.split[0][1]-g,v.split[0][1],f);return{arm:(x+(w-x)*S)*yn(v.shoulder[1],v.shoulder[1]+m*.55,f)*(1-yn(v.split.at(-1)[1],v.split.at(-1)[1]+g,f)),forearm:yn(v.elbow[1]-g,v.elbow[1]+g,f)}})}function p(u,f=v=>[...v]){return o.map((v,c)=>{let m=c?"R":"L",b=c?-1:1,g=Ta(bn(u[`armSwing${m}`]),-1,1);return{shoulder:f(v.shoulder),elbow:f(v.elbow),swing:b*n*g*(g<0?i:1),bend:-b*r*Ta(bn(u[`elbowBend${m}`]),0,1)}})}function h(u,f,v,c,m,b=p(m)){let g=[...u];b.forEach((s,y)=>{if(!c[y].arm||!s.swing&&!s.bend)return;let w=s.swing?zr(g,s.shoulder,s.swing):g,x=s.swing?zr(s.elbow,s.shoulder,s.swing):s.elbow,S=s.bend?zr(w,x,s.bend):w;u[0]+=(w[0]-g[0]+(S[0]-w[0])*c[y].forearm)*c[y].arm,u[1]+=(w[1]-g[1]+(S[1]-w[1])*c[y].forearm)*c[y].arm})}return{weights:d,frame:p,apply:h}}var Qn=[{id:"angleX",label:"Face angle X",min:-30,max:30,def:0,group:"Head and body"},{id:"angleY",label:"Face angle Y",min:-30,max:30,def:0,group:"Head and body"},{id:"angleZ",label:"Face roll",min:-30,max:30,def:0,group:"Head and body"},{id:"bodyAngleX",label:"Body angle X",min:-10,max:10,def:0,group:"Head and body"},{id:"bodyAngleZ",label:"Body roll",min:-10,max:10,def:0,group:"Head and body"},{id:"breath",label:"Breath",min:0,max:1,def:0,group:"Head and body"},{id:"eyeLOpen",label:"Left eye open",min:0,max:1.25,def:1,group:"Eyes and brows"},{id:"eyeROpen",label:"Right eye open",min:0,max:1.25,def:1,group:"Eyes and brows"},{id:"eyeSmile",label:"Eye smile",min:0,max:1,def:0,group:"Eyes and brows"},{id:"gazeX",label:"Gaze X",min:-1,max:1,def:0,group:"Eyes and brows"},{id:"gazeY",label:"Gaze Y",min:-1,max:1,def:0,group:"Eyes and brows"},{id:"browY",label:"Brow Y",min:-1,max:1,def:0,group:"Eyes and brows"},{id:"browAngle",label:"Brow angle",min:-1,max:1,def:0,group:"Eyes and brows"},{id:"mouthOpen",label:"Mouth open",min:0,max:1,def:0,group:"Mouth and cheeks"},{id:"mouthForm",label:"Mouth form (i to o)",min:-1,max:1,def:0,group:"Mouth and cheeks"},{id:"blush",label:"Blush",min:0,max:1,def:0,group:"Mouth and cheeks"},{id:"armAngle",label:"Arm angle",min:-10,max:10,def:0,group:"Hand"},{id:"handAngle",label:"Wrist angle",min:-10,max:10,def:0,group:"Hand"},{id:"fingerTap",label:"Finger tap",min:0,max:1,def:0,group:"Hand"},{id:"weightShift",label:"Weight shift",min:-1,max:1,def:0,group:"Legs"},...["L","R"].flatMap(e=>[{id:`armSwing${e}`,label:`Arm swing ${e}`,min:-1,max:1,def:0,group:"Arms"},{id:`elbowBend${e}`,label:`Elbow bend ${e}`,min:0,max:1,def:0,group:"Arms"}])];function vp(e){let t={w:e.image.width,h:e.image.height},a=(T,O,z)=>z?Math.exp(-(((T-z.cx)/z.rx)**2+((O-z.cy)/z.ry)**2)):0,n=24,r=e.eyes;function i(T,O){let z=Math.min(1,Math.max(0,O))*(n-1),R=Math.min(Math.floor(z),n-2),j=z-R;return T[R]+(T[R+1]-T[R])*j}function o(T,O,z,R){O=Math.min(1,Math.max(0,O));let j=i(T.top,O),M=i(T.bot,O),k=1-z,U=4*O*(1-O),Q=i(T.bot,.5)-i(T.top,.5),C=T.top[0]+(T.top[n-1]-T.top[0])*O-.3*Q*U,F=Math.max(j,M+1+(C-M-1)*R);return[(F-j)*Math.max(k,-.07),k>0?(F-M)*k*R:0]}let l=[[-2,1],[-1,2],[0,3],[1,2],[2,1]],d=5;function p(T,O,z,R){let j=0,M=0;for(let[C,F]of l){let[ae,re]=o(T,(O+C*d-T.x0)/(T.x1-T.x0),z,R);j+=ae*F/9,M+=re*F/9}let k=Math.min(1,Math.max(0,(O-T.x0)/(T.x1-T.x0))),U=i(T.top,k),Q=i(T.bot,k);return{top:U,bot:Q,b:1-z,lid:U+j,bc:Q+M}}function h(T,O,z,R,j,M){let k=p(T,z,j,M);return O==="lash"?k.lid-(k.top-R)*(1-.3*Math.min(1,Math.max(0,k.b))):O==="low"?R+(k.bc-k.bot):O==="crease"?R+(k.lid-k.top)*.22:R}function u(T,O,z){let R=Math.min(1,Math.max(0,1-O));return T==="low"?1-Math.min(1,R*z*1.2):T==="crease"?1-.45*R:1}let f=e.mouth,v=e.cheeks,c=e.head,m=e.body,b=bp(e.legs,m,c),g=yp(e.arms,m,e.legs),s=(T,O,z)=>{let R=Math.min(1,Math.max(0,(z-T)/(O-T)));return R*R*(3-2*R)},y=ms(c)??(()=>1);function w(T,O){return(1-s(...c.weightBand,O))*y(T,O)}function x(T,O){return(1-s(...c.turnBand,O))*y(T,O)}let S=e.strands??[];function $(T,O,z){let R=1/0,j=0,M=z.length-1;for(let k=0;k<M;k++){let[U,Q]=z[k],[C,F]=z[k+1],ae=C-U,re=F-Q,pe=Math.min(1,Math.max(0,((T-U)*ae+(O-Q)*re)/(ae*ae+re*re))),fe=Math.hypot(T-U-ae*pe,O-Q-re*pe);fe<R&&(R=fe,j=(k+pe)/M)}return[R,j]}function G(T,O,z){if(z<.02)return[];let R=[],j=0;S.forEach((k,U)=>{let[Q,C]=$(T,O,k.nodes),F=Math.exp(-((Q/k.sigma)**2));F<.02||(R.push([U,F,C]),j+=F)});let M=Math.max(1,j);return R.map(([k,U,Q])=>[k,z*U/M*s(.04,.55,Q),Q])}function se(T,O,z=1){return{head:w(T,O),turn:x(T,O),strands:G(T,O,z),bunL:a(T,O,e.buns?.bunL),bunR:a(T,O,e.buns?.bunR),brow:a(T,O,e.face.brow)*(1-s(...e.face.brow.band,O)),jaw:a(T,O,e.face.jaw)*s(...e.face.jaw.band,O),nose:a(T,O,e.face.nose),mouth:a(T,O,e.face.mouth),eyeA:a(T,O,e.face.eyeA),eyeB:a(T,O,e.face.eyeB),earR:a(T,O,e.face.earR),earL:a(T,O,e.face.earL),chest:a(T,O,m.chest),breath:1-s(...m.breathBand,O),shoulder:m.shoulders.reduce((R,j)=>R+a(T,O,j),0),...b&&{legs:b.weights(T,O)},...g&&{arms:g.weights(T,O)}}}function B(T,O,z,R){let j=(T-c.cx)/c.rx,M=(O-c.cy)/c.ry,k=1-j*j-M*M;if(k<=0)return[0,0];let U=s(0,.84,k);return[z*c.shiftX*U,-R*c.shiftY*U]}function te(T,O,z,R){let j=Math.cos(R),M=Math.sin(R),k=T[0]-O,U=T[1]-z;T[0]=O+k*j-U*M,T[1]=z+k*M+U*j}function L(T,O,z,R=O){let j=B(T[0],T[1],z.angleX/30,z.angleY/30);T[0]+=j[0]*R,T[1]+=j[1]*R,!(O<=0)&&te(T,c.pivotX,c.pivotY,-z.angleZ/30*c.maxRoll*O)}function W(T,O,z,R=0,j=1,M=0,k){b&&b.apply(T,T[0],O,k??b.weights(T[0],O),z);let U=T[0],Q=T[1],C=z.breath;T[1]-=C*(5*j+4*M),T[0]+=(T[0]-m.chest.cx)*.012*C*R;let F=m.hip;if(b||(T[0]+=z.bodyAngleX/10*(F?F.shift*(1-s(...F.band,O)):7+9*R)),te(T,m.pivotX,m.pivotY,-z.bodyAngleZ/10*m.maxRoll*(1-s(...m.rollBand,O))),b){let ae=b.pin(O);T[0]=U+(T[0]-U)*ae,T[1]=Q+(T[1]-Q)*ae}}let Y,I;function X(T,O,z,R,j,M){let k=M;if(k[0]=T,k[1]=O,b&&!b.pin(O))return k;let U=j.gain;for(let[F,ae,re]of z.strands){let pe=j.strands?.[F];if(!pe)continue;let fe=re*3,ye=Math.min(2,Math.floor(fe)),xe=fe-ye;k[0]+=(pe[ye][0]+(pe[ye+1][0]-pe[ye][0])*xe)*ae*U,k[1]+=(pe[ye][1]+(pe[ye+1][1]-pe[ye][1])*xe)*ae*U}if(k[0]+=(j.bunL[0]*z.bunL+j.bunR[0]*z.bunR)*U,k[1]+=(j.bunL[1]*z.bunL+j.bunR[1]*z.bunR)*U,k[1]-=R.browY*7*z.brow,z.brow>.01){let F=R.browAngle*.12*z.brow;k[1]+=(T-e.face.brow.cx)*Math.sin(F)}k[1]+=R.mouthOpen*3.5*z.jaw;let Q=R.angleX/30,C=R.angleY/30;if(k[0]+=Q*(8*z.nose+5*z.mouth)+(T-e.face.eyeA.cx)*.12*Q*z.eyeA-(T-e.face.eyeB.cx)*.12*Q*z.eyeB-Q*9*z.earR+Q*4*z.earL-Q*10*(z.bunL+z.bunR),k[1]-=C*(6*z.nose+3*z.mouth),k[1]+=(O-e.face.eyeA.cy)*-.06*Math.abs(C)*z.eyeA+(O-e.face.eyeB.cy)*-.06*Math.abs(C)*z.eyeB,L(k,z.head,R,z.turn),W(k,O,R,z.chest,z.breath,z.shoulder,z.legs),g&&z.arms.some(F=>F.arm>0)){let F=[R.angleX,R.angleY,R.angleZ,R.bodyAngleX,R.bodyAngleZ,R.breath,R.armSwingL,R.armSwingR,R.elbowBendL,R.elbowBendR,b?.frame(R)];(!Y||F.some((ae,re)=>ae!==Y[re]))&&(Y=F,I=g.frame(R,ae=>{let re=[...ae],pe=se(...ae,0);return L(re,pe.head,R,pe.turn),W(re,ae[1],R,pe.chest,pe.breath,pe.shoulder,pe.legs),re})),g.apply(k,T,O,z.arms,R,I)}return k}let V=e.hand,A=V?.elbow??[0,0],P=V?.wrist??[0,0],N=V?.knuckle??[0,0],H=V?.contact??[0,0],E=V?.forearmShare??0;function Z(T,O){return V?{arm:1-s(...V.armBand,O),wrist:1-s(...V.wristBand,O),hand:1-s(...V.handBand,O),finger:s(...V.fingerXBand,T)*(1-s(...V.fingerYBand,O)),pinBottom:s(...V.pinBand,O)}:{arm:0,wrist:0,hand:0,finger:0,pinBottom:0}}let J=(T,O,z,R)=>{let j=T[0]-O[0],M=T[1]-O[1];return[O[0]+j*z-M*R,O[1]+j*R+M*z]},K=T=>Math.atan2(T[1],T[0]);function ne(T){let O=[...H];L(O,w(...H),T,x(...H)),W(O,H[1],T,0,1,0);let z=[...A];W(z,A[1],T,0,0,0);let R=(K([O[0]-z[0],O[1]-z[1]])-K([H[0]-A[0],H[1]-A[1]]))*E,j=Math.cos(R),M=Math.sin(R),k=ae=>{let re=J(ae,A,j,M);return[re[0]+z[0]-A[0],re[1]+z[1]-A[1]]},U=k(P),Q=k(H),C=K([O[0]-U[0],O[1]-U[1]])-K([Q[0]-U[0],Q[1]-U[1]]),F=Math.min(1.03,Math.max(.97,Math.hypot(O[0]-U[0],O[1]-U[1])/Math.hypot(Q[0]-U[0],Q[1]-U[1])));return{tr:k,w:U,b:C,k:F}}function le(T,O,z,R,j,M){let k=[T,O];k=J(k,N,Math.cos(R.fingerTap*.07*z.finger),Math.sin(R.fingerTap*.07*z.finger));let U=-R.handAngle/10*.045*z.wrist,Q=-R.armAngle/10*.015*z.arm;k=J(k,P,Math.cos(U),Math.sin(U)),k=J(k,A,Math.cos(Q),Math.sin(Q)),k=j.tr(k);let C=j.b*z.hand,F=1+(j.k-1)*z.hand;return k=J(k,j.w,Math.cos(C)*F,Math.sin(C)*F),k[1]+=(O-k[1])*z.pinBottom,M[0]=k[0],M[1]=k[1],M}let ge=e.accessories??[];function D(T,O,z,R){let j=se(T.pivot[0],T.pivot[1]);return X(T.pivot[0],T.pivot[1],j,O,z,R)}return{legs:b,stepBody:(T,O)=>b?.step(T,O),IMG:t,EYES:r,MOUTH:f,CHEEKS:v,STRANDS:S,TASSELS:ge,headWeight:w,turnWeight:x,baseWeights:se,deformBase:X,applyHead:L,applyBody:W,handWeights:Z,handFrame:ne,deformHand:le,eyePartY:h,eyePartAlpha:u,tasselAnchor:D}}function xp(e,t,a,n=!1){let r=n?Math.max(t,a)*2:1,i=new Float32Array(e.length),o=Math.SQRT2;for(let l=0;l<a;l++)for(let d=0;d<t;d++){let p=l*t+d;e[p]<=3||(i[p]=Math.min(d?i[p-1]+1:r,l?i[p-t]+1:r,d&&l?i[p-t-1]+o:r,l&&d+1<t?i[p-t+1]+o:r))}for(let l=a-1;l>=0;l--)for(let d=t-1;d>=0;d--){let p=l*t+d;!e[p]||e[p]<=3||(i[p]=Math.min(i[p],d+1<t?i[p+1]+1:r,l+1<a?i[p+t]+1:r,d&&l+1<a?i[p+t-1]+o:r,d+1<t&&l+1<a?i[p+t+1]+o:r))}return i}function Br(e,t,a){return Math.exp(-(((e-a.cx)/a.rx)**2+((t-a.cy)/a.ry)**2))}function wp(e,t,a){let n=((e-a.head.cx)/a.head.rx)**2+((t-a.head.cy)/a.head.ry)**2,r=a.head.rx*.8*Math.sqrt(Math.max(0,1-n))+a.body.chest.rx*.23*Br(e,t,a.body.chest);r+=a.face.nose.rx*.2*Br(e,t,a.face.nose);for(let[i,o]of a.cheeks)r+=a.head.rx*.012*Br(e,t,{cx:i,cy:o,rx:a.head.rx*.3,ry:a.head.ry*.16});return r}function rr(e,t,a,n){let r=new Float32Array(e.length),i=new Float32Array(e.length),o=(l,d,p,h,u,f)=>{for(let v=0;v<h;v++){let c=v*f,m=0,b=0;for(let g=0;g<Math.min(n,p-1)+1;g++)m+=l[c+g*u],b++;for(let g=0;g<p;g++){d[c+g*u]=m/b;let s=g+n+1,y=g-n;s<p&&(m+=l[c+s*u],b++),y>=0&&(m-=l[c+y*u],b--)}}};return o(e,r,t,a,1,t),o(r,i,a,t,t,1),i}function kp(e,t,a,n){let r=rr(e,a,n,1),i=rr(e,a,n,6),o=new Float32Array(e.length);for(let p=0;p<o.length;p++)o[p]=t[p]>128?r[p]-i[p]:0;let l=new Float32Array(e.length*2),d=(p,h)=>o[Math.max(0,Math.min(n-1,h))*a+Math.max(0,Math.min(a-1,p))];for(let p=0;p<n;p++)for(let h=0;h<a;h++){let u=p*a+h;t[u]<=128||(l[2*u]=Math.max(-1,Math.min(1,-(d(h+1,p)-d(h-1,p))*4)),l[2*u+1]=Math.max(-1,Math.min(1,-(d(h,p+1)-d(h,p-1))*4)))}return l}function Sp(e,t,a,n,r,i=!0,o){let l=!!r&&n[0]===0&&n[1]===0&&n[2]===r.image.width&&n[3]===r.image.height,d=xp(e,t,a,l),p=new Float32Array(e.length),h=n[2]/t,u=n[3]/a,f=Math.min(h,u),v=Math.min(n[2],n[3])*.08;for(let s=0;s<a;s++)for(let y=0;y<t;y++){let w=s*t+y;p[w]=(i?Math.sqrt(d[w]*f*v)*.55:0)+(r?wp(n[0]+(y+.5)*h,n[1]+(s+.5)*u,r):0)}let c=Math.max(1,Math.round(Math.min(t,a)*.02));p.set(rr(rr(p,t,a,c),t,a,c));let m=o?kp(o,e,t,a):null,b=new Uint8Array(t*a*4),g=(s,y)=>p[Math.max(0,Math.min(a-1,y))*t+Math.max(0,Math.min(t-1,s))];for(let s=0;s<a;s++)for(let y=0;y<t;y++){let w=-(g(y+2,s)-g(y-2,s))/(4*h),x=-(g(y,s+2)-g(y,s-2))/(4*u),S=Math.hypot(w,x,1),$=(s*t+y)*4,G=s*t+y;b[$]=Math.round((w/S*.5+.5)*255),b[$+1]=Math.round((x/S*.5+.5)*255),b[$+2]=Math.round(((m?.[2*G]??0)*.5+.5)*255),b[$+3]=Math.round(((m?.[2*G+1]??0)*.5+.5)*255)}return b}var Qo=new WeakMap;function Mp(e,t,a,n){let r=JSON.stringify([t,a.head,a.body.chest,a.face.nose,a.cheeks,n]),i=Qo.get(e);if(i?.key===r)return{...i,computed:!1,ms:0};let o=performance.now(),l=Math.min(1,512/Math.max(e.width,e.height)),d=Math.max(1,Math.round(e.width*l)),p=Math.max(1,Math.round(e.height*l)),h=document.createElement("canvas");h.width=d,h.height=p;let u=h.getContext("2d",{willReadFrequently:!0});u.drawImage(e,0,0,d,p);let f=u.getImageData(0,0,d,p).data,v=new Uint8Array(d*p),c=new Float32Array(d*p);for(let b=0;b<v.length;b++)v[b]=f[4*b+3],c[b]=(.2126*f[4*b]+.7152*f[4*b+1]+.0722*f[4*b+2])/255;let m={key:r,data:Sp(v,d,p,t,a,n,n?c:void 0),width:d,height:p};return Qo.set(e,m),{...m,computed:!0,ms:performance.now()-o}}var Za=Object.freeze({enabled:!1,x:.2,y:.2,z:.45,color:16777215,strength:.8,intensity:.8,ambient:.4,mode:"soft",shadow:!1,reach:1.2,ambientColor:15659256,softness:.45,specular:.12,rim:.3,detail:.4}),es={x:[0,1],y:[0,1],z:[.1,2],color:[0,16777215],strength:[0,1],intensity:[0,2],ambient:[0,1],reach:[.2,3],ambientColor:[0,16777215],softness:[0,1],specular:[0,1],rim:[0,1],detail:[0,1]},Ap=new Set(["color","ambientColor"]);function Ep(e){if(!e||typeof e!="object"||Array.isArray(e))return null;let t=e;if(Object.keys(t).length!==Object.keys(Za).length||Object.keys(t).some(n=>!(n in Za))||![!0,!1].includes(t.enabled)||![!0,!1].includes(t.shadow)||!["soft","cel"].includes(t.mode))return null;let a={...Za,enabled:t.enabled,shadow:t.shadow,mode:t.mode};for(let n of Object.keys(es)){let r=t[n],[i,o]=es[n];if(typeof r!="number"||!Number.isFinite(r)||Ap.has(n)&&!Number.isInteger(r))return null;a[n]=Math.max(i,Math.min(o,r))}return a}var er=-.1,Tp=.9,Lp=1,_p=1.06;function Cp(e,t){return[(.5-e)*.12,(.5-t)*.12]}function Pp(e,t,a,n){let r=e*Math.PI/180,i=t*Math.PI/180,o=-a/30*n,l=Math.cos(r),d=Math.sin(r),p=Math.cos(i),h=Math.sin(i),u=Math.cos(o),f=Math.sin(o);return[u*l,f*l,-d,u*d*h-f*p,f*d*h+u*p,l*h,u*d*p+f*h,f*d*p-u*h,l*p]}var Vr=class{constructor(t,a){this.gl=t,this.program=a(t,`#version 300 es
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
      }`),this.vao=t.createVertexArray(),this.targets=[]}target(t,a){let n=this.gl,r=n.createTexture(),i=n.createFramebuffer();if(n.bindTexture(n.TEXTURE_2D,r),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,t,a,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.bindFramebuffer(n.FRAMEBUFFER,i),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)throw new Error("Shadow framebuffer unavailable");return{texture:r,framebuffer:i}}begin(t,a){let n=this.gl;(this.width!==t||this.height!==a)&&(this.clearTargets(),this.width=t,this.height=a,this.targets=[this.target(t,a),this.target(Math.ceil(t/2),Math.ceil(a/2))]),n.bindFramebuffer(n.FRAMEBUFFER,this.targets[0].framebuffer),n.viewport(0,0,t,a),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)}composite(t){let a=this.gl,{prog:n,u:r}=this.program,i=this.width,o=this.height;a.useProgram(n),a.bindVertexArray(this.vao),a.activeTexture(a.TEXTURE0),a.uniform1i(r.uTex,0),a.disable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,this.targets[1].framebuffer),a.viewport(0,0,Math.ceil(i/2),Math.ceil(o/2)),a.bindTexture(a.TEXTURE_2D,this.targets[0].texture),a.uniform1i(r.uPass,0),a.uniform2f(r.uShift,0,0),a.uniform2f(r.uStep,3/i,0),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,i,o),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.enable(a.BLEND),a.bindTexture(a.TEXTURE_2D,this.targets[1].texture);let l=Cp(t.x,t.y);a.uniform1i(r.uPass,1),a.uniform2f(r.uShift,l[0],-l[1]),a.uniform2f(r.uStep,0,3/o),a.drawArrays(a.TRIANGLES,0,3),a.bindTexture(a.TEXTURE_2D,this.targets[0].texture),a.uniform1i(r.uPass,2),a.drawArrays(a.TRIANGLES,0,3),a.bindVertexArray(null)}clearTargets(){for(let t of this.targets)this.gl.deleteTexture(t.texture),this.gl.deleteFramebuffer(t.framebuffer);this.targets=[]}destroy(){this.clearTargets(),this.gl.deleteProgram(this.program.prog),this.gl.deleteVertexArray(this.vao)}};function Op(e,t){let{IMG:a,EYES:n,MOUTH:r,CHEEKS:i}=e,o=`#version 300 es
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
  }`,d=o.replace("out vec2 vUv;","in float aHeadWeight; out float vHeadWeight; out vec2 vScreen; out vec2 vUv;").replace("vUv = aUv;","vHeadWeight = aHeadWeight; vScreen = vec2((aPos.x * uScale.x + uOffset.x + 1.0) * 0.5, (1.0 - aPos.y * uScale.y - uOffset.y) * 0.5); vUv = aUv;"),p=l.replace("uniform sampler2D uTex;",`uniform sampler2D uTex;
    uniform sampler2D uNormal; in float vHeadWeight; in vec2 vScreen;
    uniform mat3 uHeadRotation; uniform vec3 uLight; uniform vec3 uLightColor; uniform vec3 uAmbientColor;
    uniform vec4 uLighting; uniform vec4 uSurface; uniform float uAspect; uniform int uCel;`).replace("outColor = c * uAlpha;",`
      // RG hold the smooth surface normal, BA the painting's relief (see lighting/normals.ts).
      vec4 encoded = texture(uNormal, materialUv);
      vec2 base = encoded.rg * 2.0 - 1.0;
      vec3 n = vec3(base, sqrt(max(0.0, 1.0 - dot(base, base))));
      n = normalize(n + vec3((encoded.ba * 2.0 - 1.0) * uSurface.w * ${Tp.toFixed(3)}, 0.0));
      n = normalize(mix(n, uHeadRotation * n, vHeadWeight));
      vec2 toLight = (uLight.xy - vScreen) * vec2(uAspect, 1.0);
      vec3 light = normalize(vec3(toLight, uLight.z));
      float ndl = dot(n, light);
      float diffuse;
      if (uCel == 1) {
        float w = 0.01 + uSurface.x * 0.08;
        diffuse = 0.2 + 0.45 * smoothstep(${er.toFixed(3)} - w, ${er.toFixed(3)} + w, ndl) + 0.35 * smoothstep(0.55 - w, 0.55 + w, ndl);
      } else {
        float s = 0.05 + uSurface.x * 0.5;
        diffuse = smoothstep(${er.toFixed(3)} - s, ${er.toFixed(3)} + s, ndl) * (0.35 + 0.65 * max(0.0, ndl));
      }
      float reach = dot(toLight, toLight) / (uLighting.w * uLighting.w);
      float attenuation = 1.0 / (1.0 + reach);
      vec3 radiance = uLightColor * uLighting.y * attenuation;
      // A light close to the surface may brighten a little, but must not bleach painted colours.
      vec3 irradiance = min(uAmbientColor * uLighting.z + radiance * diffuse, vec3(${_p.toFixed(3)}));
      // Painted shadows are deeper versions of the base colour, not grey: multiply by the colour
      // itself as the surface turns away from the light.
      vec3 albedo = c.rgb / max(c.a, 1e-4);
      float dark = 1.0 - clamp(dot(irradiance, vec3(0.3333)), 0.0, 1.0);
      vec3 shaded = c.rgb * mix(vec3(1.0), albedo, dark * ${Lp.toFixed(3)}) * irradiance;
      float specular = pow(max(dot(n, normalize(light + vec3(0.0, 0.0, 1.0))), 0.0), 60.0) * uSurface.y;
      if (uCel == 1) specular = smoothstep(0.3, 0.35, specular) * uSurface.y;
      vec2 side = length(n.xy) > 0.001 ? normalize(n.xy) : vec2(0.0);
      float rim = pow(1.0 - max(n.z, 0.0), 4.0) * smoothstep(-0.2, 0.7, dot(side, normalize(toLight + vec2(1e-4)))) * uSurface.z;
      shaded += radiance * (specular * max(0.0, ndl) + rim) * c.a;
      // Strength blends between the original painting and the relit result; alpha is unchanged.
      c.rgb = clamp(mix(c.rgb, shaded, uLighting.x), vec3(0.0), vec3(c.a));
      outColor = c * uAlpha;`),h=`#version 300 es
  in vec2 aPos; uniform vec2 uScale; uniform vec2 uOffset;
  void main() { gl_Position = vec4(aPos * uScale + uOffset, 0.0, 1.0); gl_PointSize = 7.0; }`,u=`#version 300 es
  precision mediump float; uniform vec4 uColor; out vec4 o; void main() { o = uColor; }`;function f(b,g,s){let y=b.createProgram();for(let[S,$]of[[b.VERTEX_SHADER,g],[b.FRAGMENT_SHADER,s]]){let G=b.createShader(S);if(b.shaderSource(G,$),b.compileShader(G),!b.getShaderParameter(G,b.COMPILE_STATUS))throw new Error(b.getShaderInfoLog(G));b.attachShader(y,G),b.deleteShader(G)}if(b.bindAttribLocation(y,0,"aPos"),b.bindAttribLocation(y,1,"aUv"),b.bindAttribLocation(y,2,"aHeadWeight"),b.linkProgram(y),!b.getProgramParameter(y,b.LINK_STATUS))throw new Error(b.getProgramInfoLog(y));let w={},x=b.getProgramParameter(y,b.ACTIVE_UNIFORMS);for(let S=0;S<x;S++){let $=b.getActiveUniform(y,S).name.replace("[0]","");w[$]=b.getUniformLocation(y,$)}return{prog:y,u:w}}function v(b,g,s,y){let w=[b],x=b;for(;x<b+g-.5;){let S=y&&x>=y.from&&x<y.to?y.cell:s;x=Math.min(b+g,x+S),w.push(x)}return w}function c(b,g,s,y,w=null){let[x,S,$,G]=b,se=v(x,$,g,w&&{from:w.x0,to:w.x1,cell:w.cell}),B=v(S,G,g,w&&{from:w.y0,to:w.y1,cell:w.cell}),te=se.length-1,L=B.length-1,W=(te+1)*(L+1),Y=new Float32Array(W*2),I=new Float32Array(W*2);for(let N=0;N<=L;N++)for(let H=0;H<=te;H++){let E=N*(te+1)+H;Y[E*2]=se[H],Y[E*2+1]=B[N],I[E*2]=(se[H]-x)/$,I[E*2+1]=(B[N]-S)/G}let X=[],V=[],A=s.length/y,P=y===1?0:1;for(let N=0;N<L;N++)for(let H=0;H<te;H++){let E=Math.floor(se[H]-x)*P-2,Z=Math.ceil(se[H+1]-x)*P+2,J=Math.floor(B[N]-S)*P-2,K=Math.ceil(B[N+1]-S)*P+2,ne=!1;for(let O=Math.max(0,J);O<Math.min(A,K)&&!ne;O+=1)for(let z=Math.max(0,E);z<Math.min(y,Z);z+=1)if(s[O*y+z]>3){ne=!0;break}if(!ne)continue;let le=N*(te+1)+H,ge=le+1,D=le+te+1,T=D+1;X.push(le,ge,D,ge,T,D),V.push(le,ge,le,D,ge,D),H===te-1&&V.push(ge,T),N===L-1&&V.push(D,T)}return{rect:b,cols:te,rows:L,rest:Y,uv:I,pos:new Float32Array(Y),tris:new Uint32Array(X),lines:new Uint32Array(V)}}class m{constructor(g,{padTop:s=0,padSide:y=0,fit:w="contain"}={}){this.pad={top:s,side:y},this.fit=w;let x=g.getContext("webgl2",{premultipliedAlpha:!0,antialias:!0,alpha:!0,preserveDrawingBuffer:!0});if(!x)throw new Error("WebGL2 is not available");this.gl=x,this.canvas=g,this.main=f(x,o,l),this.line=f(x,h,u),this.layers=[],this.lighting=Za,this.lightingStats={normalMs:0,computedLayers:0,cachedLayers:0},x.enable(x.BLEND),x.blendFunc(x.ONE,x.ONE_MINUS_SRC_ALPHA)}texture(g){let s=this.gl,y=s.createTexture();return s.bindTexture(s.TEXTURE_2D,y),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,g),s.generateMipmap(s.TEXTURE_2D),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),y}addLayer(g,s,y,w={}){let x=this.gl,S=x.createVertexArray();x.bindVertexArray(S);let $=x.createBuffer();x.bindBuffer(x.ARRAY_BUFFER,$),x.bufferData(x.ARRAY_BUFFER,y.pos,x.DYNAMIC_DRAW);for(let Y of[this.main,this.line]){let I=x.getAttribLocation(Y.prog,"aPos");x.enableVertexAttribArray(I),x.vertexAttribPointer(I,2,x.FLOAT,!1,0,0)}let G=x.createBuffer();x.bindBuffer(x.ARRAY_BUFFER,G),x.bufferData(x.ARRAY_BUFFER,y.uv,x.STATIC_DRAW);let se=x.getAttribLocation(this.main.prog,"aUv");x.enableVertexAttribArray(se),x.vertexAttribPointer(se,2,x.FLOAT,!1,0,0);let B=x.createBuffer();x.bindBuffer(x.ELEMENT_ARRAY_BUFFER,B),x.bufferData(x.ELEMENT_ARRAY_BUFFER,y.tris,x.STATIC_DRAW),x.bindVertexArray(null);let te=x.createBuffer();x.bindBuffer(x.ELEMENT_ARRAY_BUFFER,te),x.bufferData(x.ELEMENT_ARRAY_BUFFER,y.lines,x.STATIC_DRAW);let L=w.face?1:0;w.eyeBall!==void 0&&(L=2+w.eyeBall),w.halfEye!==void 0&&(L=4+w.halfEye);let W={name:g,image:s,mesh:y,tex:this.texture(s),vao:S,posBuf:$,uvBuf:G,triBuf:B,lineBuf:te,visible:!0,faceMode:L,color:w.color||[1,1,1,1]};return this.layers.push(W),W}destroy(){let g=this.gl;for(let s of this.layers){g.deleteTexture(s.tex),s.normal&&g.deleteTexture(s.normal),s.headBuf&&g.deleteBuffer(s.headBuf),g.deleteVertexArray(s.vao);for(let y of[s.posBuf,s.uvBuf,s.triBuf,s.lineBuf])g.deleteBuffer(y)}g.deleteProgram(this.main.prog),g.deleteProgram(this.line.prog),this.lit&&g.deleteProgram(this.lit.prog),this.shadow?.destroy(),this.layers.length=0}setLighting(g){if(this.lighting=Ep({...Za,...g})??Za,!this.lighting.enabled)return;let s=this.gl;this.lit||(this.lit=f(s,d,p));for(let y of this.layers){if(y.normal||y.overlay)continue;let w=Mp(y.image,y.mesh.rect,t,!/^(eye|mouth)/.test(y.name));this.lightingStats.normalMs+=w.ms,this.lightingStats[w.computed?"computedLayers":"cachedLayers"]++,y.normal=s.createTexture(),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,y.normal),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,w.width,w.height,0,s.RGBA,s.UNSIGNED_BYTE,w.data),s.generateMipmap(s.TEXTURE_2D),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE);let x=new Float32Array(y.mesh.rest.length/2);for(let S=0;S<x.length;S++)x[S]=e.headWeight(y.mesh.rest[S*2],y.mesh.rest[S*2+1]);y.headBuf=s.createBuffer(),s.bindVertexArray(y.vao),s.bindBuffer(s.ARRAY_BUFFER,y.headBuf),s.bufferData(s.ARRAY_BUFFER,x,s.STATIC_DRAW),s.enableVertexAttribArray(2),s.vertexAttribPointer(2,1,s.FLOAT,!1,0,0)}s.bindVertexArray(null),this.lighting.shadow&&!this.shadow&&(this.shadow=new Vr(s,f))}resize(){let g=this.canvas,s=Math.min(window.devicePixelRatio||1,2),y=Math.round(g.clientWidth*s),w=Math.round(g.clientHeight*s);(g.width!==y||g.height!==w)&&(g.width=y,g.height=w);let x=(this.fit==="cover"?Math.max:Math.min)(y/(a.w*(1+2*this.pad.side)),w/(a.h*(1+this.pad.top))),S=(y-a.w*x)/2,$=(w-a.h*x)/(this.fit==="cover"?2:1);this.scale=[2*x/y,-2*x/w],this.offset=[-1+2*S/y,1-2*$/w],this.pxScale=x,this.pxOff=[S,$]}draw(g){let s=this.gl;this.resize(),s.viewport(0,0,this.canvas.width,this.canvas.height),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT);let y=this.lighting.enabled,w=y&&this.lighting.shadow;w&&this.shadow.begin(this.canvas.width,this.canvas.height);let x=y?this.lit:this.main;if(this.current=x,s.useProgram(x.prog),y){let S=this.lighting;s.uniform1i(x.u.uNormal,1),s.uniform3f(x.u.uLight,S.x,S.y,S.z),s.uniform3f(x.u.uLightColor,(S.color>>16&255)/255,(S.color>>8&255)/255,(S.color&255)/255),s.uniform3f(x.u.uAmbientColor,(S.ambientColor>>16&255)/255,(S.ambientColor>>8&255)/255,(S.ambientColor&255)/255),s.uniform4f(x.u.uLighting,S.strength,S.intensity,S.ambient,S.reach),s.uniform4f(x.u.uSurface,S.softness,S.specular,S.rim,S.detail),s.uniform1f(x.u.uAspect,this.canvas.width/this.canvas.height),s.uniform1i(x.u.uCel,S.mode==="cel"?1:0),s.uniformMatrix3fv(x.u.uHeadRotation,!1,Pp(g.angleX??0,g.angleY??0,g.angleZ??0,t.head.maxRoll))}s.uniform2fv(x.u.uScale,this.scale),s.uniform2fv(x.u.uOffset,this.offset),s.uniform1i(x.u.uTex,0),s.uniform4fv(x.u.uEyeBox,n.flatMap(S=>[S.x0,S.x1,0,0])),s.uniform1fv(x.u.uEyeTop,n.flatMap(S=>S.top)),s.uniform1fv(x.u.uEyeBot,n.flatMap(S=>S.bot)),s.uniform4fv(x.u.uEyeState,g.eyes),s.uniform4f(x.u.uMouth,r.cx,r.cy,r.angle,r.halfLen),s.uniform4f(x.u.uMouthState,g.mouthOpen,g.mouthForm,r.bow,0),s.uniform4f(x.u.uCheeks,i[0][0],i[0][1],i[1][0],i[1][1]),s.uniform1f(x.u.uCheek,g.cheek),s.activeTexture(s.TEXTURE0);for(let S of this.layers)!S.visible||S.overlay||this.drawLayer(S,S.alpha??1);if(this.original&&g.originalAlpha>0&&this.drawLayer(this.original,g.originalAlpha),w&&this.shadow.composite(this.lighting),g.showMesh){let S=this.line;s.useProgram(S.prog),s.uniform2fv(S.u.uScale,this.scale),s.uniform2fv(S.u.uOffset,this.offset);for(let $ of this.layers)!$.visible||$.overlay||(s.bindVertexArray($.vao),s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,$.lineBuf),s.uniform4fv(S.u.uColor,$.color),s.drawElements(s.LINES,$.mesh.lines.length,s.UNSIGNED_INT,0),s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,$.triBuf));g.joints?.length&&this.drawPoints(g.joints),s.bindVertexArray(null)}}drawLayer(g,s){let y=this.gl,w=this.current;y.useProgram(w.prog),y.bindVertexArray(g.vao),y.bindBuffer(y.ARRAY_BUFFER,g.posBuf),y.bufferSubData(y.ARRAY_BUFFER,0,g.mesh.pos),this.lighting.enabled&&(y.activeTexture(y.TEXTURE1),y.bindTexture(y.TEXTURE_2D,g.normal),y.activeTexture(y.TEXTURE0)),y.bindTexture(y.TEXTURE_2D,g.tex),y.uniform4fv(w.u.uRect,g.mesh.rect),y.uniform1i(w.u.uFace,g.faceMode),y.uniform1f(w.u.uAlpha,s),y.drawElements(y.TRIANGLES,g.mesh.tris.length,y.UNSIGNED_INT,0)}drawPoints(g){let s=this.gl,y=this.line;if(!this.pointBuf){this.pointBuf=s.createBuffer(),this.pointVao=s.createVertexArray(),s.bindVertexArray(this.pointVao),s.bindBuffer(s.ARRAY_BUFFER,this.pointBuf);let w=s.getAttribLocation(y.prog,"aPos");s.enableVertexAttribArray(w),s.vertexAttribPointer(w,2,s.FLOAT,!1,0,0)}s.bindVertexArray(this.pointVao),s.bindBuffer(s.ARRAY_BUFFER,this.pointBuf),s.bufferData(s.ARRAY_BUFFER,new Float32Array(g.flat()),s.DYNAMIC_DRAW),s.uniform4f(y.u.uColor,1,.85,.2,1),s.drawArrays(s.POINTS,0,g.length)}toImage(g,s){if(!this.pxOff)return null;let y=this.canvas.width/this.canvas.clientWidth;return[(g*y-this.pxOff[0])/this.pxScale,(s*y-this.pxOff[1])/this.pxScale]}}return{Renderer:m,buildGrid:c}}function Fp(e,t){let{applyHead:a,applyBody:n,TASSELS:r,tasselAnchor:i}=e,o=(t.strands??[]).map(s=>{if(s.nodes.length===4)return s;let y=Array.from({length:4},(w,x)=>{let S=x/3*(s.nodes.length-1),$=Math.min(s.nodes.length-2,Math.floor(S)),G=S-$;return[0,1].map(se=>s.nodes[$][se]+(s.nodes[$+1][se]-s.nodes[$][se])*G)});return{...s,nodes:y}}),l=[0,300,200,140],d=.9,p=7,h={stiff:1.7,damp:1.6,couple:.85,reach:.9,bind:4},u=Math.min(6,o.filter(s=>s.name.startsWith("bang")).length),f={freq:.7,zeta:.22,hang:.85,inertia:.32,wind:.03,max:.55,smooth:6},v=(s,y)=>[s[0]*Math.cos(y)-s[1]*Math.sin(y),s[0]*Math.sin(y)+s[1]*Math.cos(y)],c=(s,y)=>{let w=Math.hypot(s[0],s[1]);if(w<1e-6)return s;let x=y*Math.tanh(w/y)/w;return[s[0]*x,s[1]*x]},m=Object.fromEntries(Object.entries(t.buns??{}).map(([s,y])=>[s,{at:[y.cx,y.cy],k:260,c:11,hang:3,max:4}])),b=(s,y)=>{let w=Math.hypot(s[0],s[1]);w>y&&(s[0]*=y/w,s[1]*=y/w)};class g{constructor(){this.gain=1,this.out={gain:1,bunL:[0,0],bunR:[0,0]},this.hair={};for(let y of Object.keys(m))this.hair[y]={p:null,v:[0,0]},this.out[y]=[0,0];this.strands=o.map(()=>({p:null,v:[[0,0],[0,0],[0,0],[0,0]]})),this.out.strands=o.map(()=>[[0,0],[0,0],[0,0],[0,0]]),this.chains=r.map(y=>{let w=y.tip[0]-y.pivot[0],x=y.tip[1]-y.pivot[1],S=Math.hypot(w,x),$=[w/S,x/S];return{t:y,dir:$,L1:S*y.split,L2:S*(1-y.split),pts:null,prev:null,phi:[0,0],anchor:[0,0]}}),this.time=0}hairAnchor(y,w){let x=[y[0],y[1]];return a(x,1,w),n(x,y[1],w),x}step(y,w){e.stepBody?.(y,w);let x=Math.max(1,Math.ceil(w/(1/240))),S=Math.min(w,.05)/x,$=-y.angleZ/30*t.head.maxRoll-y.bodyAngleZ/10*t.body.maxRoll,G=this.gain;o.forEach((B,te)=>{let L=this.strands[te],W=this.out.strands[te],Y=B.nodes.map(X=>this.hairAnchor(X,y));L.p||(L.p=Y.map(X=>[...X]));let I=te*1.7;for(let X=0;X<x;X++){let V=this.time+X*S;for(let A=1;A<4;A++){let P=Math.hypot(B.nodes[A][0]-B.nodes[0][0],B.nodes[A][1]-B.nodes[0][1]),N=(Math.sin(V*1.3)*.5+Math.sin(V*3.1)*.3+Math.sin(V*4.7+I)*.2)*B.max*.1*A/3,H=[L.p[A-1][0]-Y[A-1][0],L.p[A-1][1]-Y[A-1][1]],E=Y[A][0]+H[0]*d*h.couple-Math.sin($)*P*.12+N,Z=Y[A][1]+H[1]*d*h.couple,J=l[A]*B.k*h.stiff/Math.max(.35,G),K=p*h.damp*Math.sqrt(h.stiff)/Math.max(.5,Math.sqrt(G)),ne=L.v[A],le=L.p[A];ne[0]+=(J*(E-le[0])-K*ne[0])*S,ne[1]+=(J*(Z-le[1])-K*ne[1])*S,le[0]+=ne[0]*S,le[1]+=ne[1]*S}L.p[0]=[...Y[0]]}for(let X=0;X<4;X++){let V=[L.p[X][0]-Y[X][0],L.p[X][1]-Y[X][1]];W[X]=c(V,Math.max(.5,B.max*h.reach*Math.max(1,G)*X/3))}});for(let[B,te]of Object.entries(m)){let L=this.hair[B],W=this.hairAnchor(te.at,y),Y=Math.sin(this.time*1.3+te.at[0]*.01)*.6+Math.sin(this.time*2.9+te.at[1]*.02)*.4,I=W[0]-Math.sin($)*te.hang+Y*te.max*.12,X=W[1];L.p||(L.p=[I,X]);let V=te.k/Math.max(.35,G),A=te.c/Math.max(.5,Math.sqrt(G));for(let N=0;N<x;N++)L.v[0]+=(V*(I-L.p[0])-A*L.v[0])*S,L.v[1]+=(V*(X-L.p[1])-A*L.v[1])*S,L.p[0]+=L.v[0]*S,L.p[1]+=L.v[1]*S;let P=[L.p[0]-W[0],L.p[1]-W[1]];b(P,te.max*Math.max(1,G)),this.out[B]=P}this.out.gain=1;let se=this.out.strands;for(let B=0;B<h.bind;B++)for(let te=1;te<4;te++){let L=se.slice(0,u).map(W=>[...W[te]]);for(let W=0;W<u;W++){let Y=L[Math.max(0,W-1)],I=L[Math.min(u-1,W+1)];for(let X of[0,1])se[W][te][X]=L[W][X]*.5+(Y[X]+I[X])*.25}}for(let B of this.chains){let te=i(B.t,y,this.out,[0,0]);B.st||(B.st={th:[0,0],w:[0,0],pos:[...te],vel:[0,0],acc:[0,0]});let L=B.st,W=f,Y=[(te[0]-L.pos[0])/Math.max(w,.001),(te[1]-L.pos[1])/Math.max(w,.001)],I=1-Math.exp(-w*W.smooth),X=[(Y[0]-L.vel[0])/Math.max(w,.001),(Y[1]-L.vel[1])/Math.max(w,.001)];L.acc=[L.acc[0]+(X[0]-L.acc[0])*I,L.acc[1]+(X[1]-L.acc[1])*I],L.vel=[L.vel[0]+(Y[0]-L.vel[0])*I,L.vel[1]+(Y[1]-L.vel[1])*I],L.pos=[...te];let V=[-B.dir[1],B.dir[0]],A=-(L.acc[0]*V[0]+L.acc[1]*V[1])/(B.L1+B.L2)*W.inertia,P=(Math.sin(this.time*.9+B.t.pivot[0])*.6+Math.sin(this.time*.37+B.t.pivot[1])*.4)*W.wind,N=-$*W.hang+P,H=2*Math.PI*W.freq/Math.sqrt(Math.max(.4,G)),E=H*1.35;for(let ne=0;ne<x;ne++){let le=-H*H*(L.th[0]-N)-2*W.zeta*H*L.w[0]+A;L.w[0]+=le*S,L.th[0]+=L.w[0]*S;let ge=-E*E*(L.th[1]-L.th[0])-2*W.zeta*E*L.w[1]+A*.4+le*.5;L.w[1]+=ge*S,L.th[1]+=L.w[1]*S}L.th[0]=Math.max(-.55,Math.min(W.max,L.th[0])),L.th[1]=Math.max(-.55*1.4,Math.min(W.max*1.4,L.th[1])),B.phi=[L.th[0],L.th[1]];let Z=v(B.dir,L.th[0]),J=v(B.dir,L.th[1]),K=[te[0]+Z[0]*B.L1,te[1]+Z[1]*B.L1];B.pts=[[...te],K,[K[0]+J[0]*B.L2,K[1]+J[1]*B.L2]],B.anchor=te}return this.time+=w,this.out}}return{Physics:g}}var bs=(e,t)=>e.reduce((a,n,r)=>a+n*t[r],0);function Rp(e,t){let a=t.length,n=Array.from({length:a},()=>Array(a).fill(0));for(let o=0;o<a;o++)for(let l=0;l<=o;l++){let d=e[o][l];for(let p=0;p<l;p++)d-=n[o][p]*n[l][p];n[o][l]=o===l?Math.sqrt(Math.max(1e-18,d)):d/n[l][l]}let r=[],i=[];for(let o=0;o<a;o++)r[o]=(t[o]-bs(n[o].slice(0,o),r))/n[o][o];for(let o=a-1;o>=0;o--){let l=r[o];for(let d=o+1;d<a;d++)l-=n[d][o]*i[d];i[o]=l/n[o][o]}return i}function zp(e){let t=e.map(r=>[...r]),a=t.length,n=t.map((r,i)=>t.map((o,l)=>+(i===l)));for(let r=0;r<100*a*a;r++){let i=0,o=1,l=0;for(let c=0;c<a;c++)for(let m=c+1;m<a;m++)Math.abs(t[c][m])>l&&(l=Math.abs(t[c][m]),i=c,o=m);if(l<1e-12)break;let d=.5*Math.atan2(2*t[i][o],t[o][o]-t[i][i]),p=Math.cos(d),h=Math.sin(d),u=t[i][i],f=t[o][o],v=t[i][o];for(let c=0;c<a;c++)if(c!==i&&c!==o){let m=t[c][i],b=t[c][o];t[c][i]=t[i][c]=p*m-h*b,t[c][o]=t[o][c]=h*m+p*b}t[i][i]=p*p*u-2*h*p*v+h*h*f,t[o][o]=h*h*u+2*h*p*v+p*p*f,t[i][o]=t[o][i]=0;for(let c=0;c<a;c++){let m=n[c][i],b=n[c][o];n[c][i]=p*m-h*b,n[c][o]=h*m+p*b}}return{values:t.map((r,i)=>r[i]),vectors:n}}function Bp(e,t,a,n=1){let r=e.map((u,f)=>e.slice(f).reduce((v,c)=>v+c,0)),i=e.map((u,f)=>e.map((v,c)=>r[Math.max(f,c)]*u*v)),o=e.map((u,f)=>t*r[f]*u),l=o.map(Math.sqrt),d=zp(i.map((u,f)=>u.map((v,c)=>v/l[f]/l[c]))),p=d.values.indexOf(Math.max(...d.values)),h=e.map((u,f)=>e.map((v,c)=>l[f]*l[c]*d.values.reduce((m,b,g)=>m+d.vectors[f][g]*d.vectors[c][g]*2*a*Math.sqrt(b)*(g===p?1:n),0)));return{lengths:e,mass:r,coefficient:i,stiffness:o,damping:h,frequencies:d.values.map(u=>1/Math.sqrt(u)/(2*Math.PI)).sort((u,f)=>u-f),angles:e.map(()=>0),velocities:e.map(()=>0)}}function $r(e,t=e.angles,a=e.velocities){let n=e.stiffness.reduce((r,i,o)=>r+i*(1-Math.cos(t[o])),0);for(let r=0;r<t.length;r++)for(let i=0;i<t.length;i++)n+=.5*e.coefficient[r][i]*Math.cos(t[r]-t[i])*a[r]*a[i];return n}function $p(e,t,a=0,n=1){let r=e.angles,i=e.velocities,o=e.coefficient.map((h,u)=>h.map((f,v)=>f*Math.cos(r[u]-r[v]))),l=r.map((h,u)=>bs(o[u],i)+t*(-e.stiffness[u]*n*Math.sin(h)-a*e.mass[u]*e.lengths[u]*Math.cos(h)-e.coefficient[u].reduce((f,v,c)=>f+v*Math.sin(h-r[c])*i[c]*i[c],0))),d=Rp(o.map((h,u)=>h.map((f,v)=>f+t*e.damping[u][v])),l),p=r.map((h,u)=>h+t*d[u]);if(a===0&&n===1){let h=$r(e),u=$r(e,p,d.map(()=>0)),f=$r(e,p,d);if(f>h)if(u>h)p=[...r],d=i.map(v=>v*.999);else{let v=Math.sqrt(Math.max(0,(h-u)/Math.max(1e-30,f-u)));d=d.map(c=>c*v)}}e.angles=p,e.velocities=d}var ys=Object.freeze({responseGain:1,swing:1,stiffness:1,damping:1,follow:.85,cohesion:3,wind:.05,max:20}),vs=Object.freeze({tierGain:1,highModeDamping:1});function Ip(e){if(!e||typeof e!="object"||Array.isArray(e))throw new TypeError("Expected cloth tuning");for(let[t,a]of Object.entries(e)){if(!Object.hasOwn(ys,t)&&!Object.hasOwn(vs,t))throw new RangeError(`Unknown cloth tuning: ${t}`);if(typeof a!="number"||!Number.isFinite(a))throw new RangeError(`${t}: expected a finite number`);if(["tierGain","highModeDamping","responseGain","swing","stiffness","damping","max"].includes(t)&&a<=0)throw new RangeError(`${t}: must be positive`);if(["follow","wind"].includes(t)&&(a<0||t==="follow"&&a>1))throw new RangeError(`${t}: out of range`);if(t==="cohesion"&&(!Number.isInteger(a)||a<0||a>8))throw new RangeError("cohesion: expected an integer from 0 to 8")}}function ts(e,t){let a=[0];for(let r=1;r<e.length;r++)a.push(a[r-1]+Math.hypot(e[r][0]-e[r-1][0],e[r][1]-e[r-1][1]));let n=a.at(-1);return Array.from({length:t},(r,i)=>{let o=n*i/(t-1),l=1;for(;l<e.length-1&&a[l]<o;)l++;let d=(o-a[l-1])/Math.max(1e-9,a[l]-a[l-1]);return[0,1].map(p=>e[l-1][p]+(e[l][p]-e[l-1][p])*d)})}function Np(e,t){let{baseWeights:a,deformBase:n}=e,r={bounceHz:2.6,zeta:.25},i=t.legs?.8/((Math.hypot(...t.legs.left.ankle.map((f,v)=>f-t.legs.left.hip[v]))+Math.hypot(...t.legs.right.ankle.map((f,v)=>f-t.legs.right.hip[v])))/2):1.6/t.image.height,o=.8,l=(t.cloth??[]).map(f=>{let v=fs(f),c=v.custom?v.cols:f.columns??8,m=v.custom?v.rows:f.rows??5,b=ts(f.waist,c),g=ts(f.hem,c),s=new Float64Array(m*c*2);for(let w=0;w<m;w++)for(let x=0;x<c;x++){let S=w/(m-1),$=(w*c+x)*2;s[$]=b[x][0]+(g[x][0]-b[x][0])*S,s[$+1]=b[x][1]+(g[x][1]-b[x][1])*S}v.custom&&s.set(v.rest);let y=Array.from({length:c},(w,x)=>{let S=x*2,$=((m-1)*c+x)*2;return!v.custom&&Math.hypot(s[$]-s[S],s[$+1]-s[S+1])<=1});return{grid:v,pinned:y,pendulums:[],systemKey:null,c:f,gravity:9.80665/(f.scale===void 0?i:f.scale/1e3),tuning:Object.fromEntries(Object.entries({...ys,...vs}).map(([w,x])=>[w,f[w]??x])),cols:c,rows:m,rest:s,top:v.custom?v.top:b,weights:(v.custom?v.top:b).map(([w,x])=>a(w,x,0)),target:new Float64Array(s.length),previous:null,pivotVelocity:new Float64Array(c*2),angle:new Float64Array(c),angularVelocity:new Float64Array(c),lowerAngle:new Float64Array(c),lowerAngularVelocity:new Float64Array(c),bounce:new Float64Array(c),bounceVelocity:new Float64Array(c),out:Float64Array.from(s),physicalOut:Float64Array.from(s),parent:null,parentLoc:null,meshes:[]}}),d=Object.fromEntries(l.map(f=>[f.c.name,f]));function p(f,v,c){let m=f.grid.custom||f.pinned.some(Boolean),b=null;for(let g=0;g<f.rows-1;g++)for(let s=0;s<f.cols-1;s++){let y=[(g*f.cols+s)*2,(g*f.cols+s+1)*2,((g+1)*f.cols+s+1)*2,((g+1)*f.cols+s)*2],[w,x,S,$,G,se,B,te]=y.flatMap(I=>[f.rest[I],f.rest[I+1]]),L=.5,W=.5;for(let I=0;I<10;I++){let X=w*(1-L)*(1-W)+S*L*(1-W)+G*L*W+B*(1-L)*W-v,V=x*(1-L)*(1-W)+$*L*(1-W)+se*L*W+te*(1-L)*W-c,A=(S-w)*(1-W)+(G-B)*W,P=($-x)*(1-W)+(se-te)*W,N=(B-w)*(1-L)+(G-S)*L,H=(te-x)*(1-L)+(se-$)*L,E=A*H-P*N;if(Math.abs(E)<1e-9)break;L-=(X*H-V*N)/E,W-=(A*V-P*X)/E}let Y=Math.max(0,-L,L-1)+Math.max(0,-W,W-1);if(m){let I=Math.max(0,Math.min(1,L)),X=Math.max(0,Math.min(1,W)),V=w*(1-I)*(1-X)+S*I*(1-X)+G*I*X+B*(1-I)*X,A=x*(1-I)*(1-X)+$*I*(1-X)+se*I*X+te*(1-I)*X;Y=Math.hypot(V-v,A-c)}(!b||Y<b.miss)&&(b={q:y,s:L,t:W,miss:Y})}if(b.s=Math.min(m?1:4,Math.max(m?0:-3,b.s)),b.t=Math.min(m?1:4,Math.max(m?0:-3,b.t)),m){let g=[0,0];h(f.rest,b,g),b.offset=[v-g[0],c-g[1]]}return b}function h(f,v,c){let{q:m,s:b,t:g}=v,s=[(1-b)*(1-g),b*(1-g),b*g,(1-b)*g];c[0]=v.offset?.[0]??0,c[1]=v.offset?.[1]??0;for(let y=0;y<4;y++)c[0]+=f[m[y]]*s[y],c[1]+=f[m[y]+1]*s[y];return c}for(let f of l)f.c.parent&&(f.parent=d[f.c.parent],f.parentLoc=f.top.map(([v,c])=>p(f.parent,v,c)));class u{constructor(){this.gain=1,this.time=0}setTuning(v,c){if(Ip(c),v!==null&&!Object.hasOwn(d,v))throw new RangeError(`Unknown cloth: ${v}`);for(let m of l)(v===null||m.c.name===v)&&Object.assign(m.tuning,c)}attach(v,c){let m=d[v],b=[];for(let g=0;g<c.rest.length;g+=2)b.push(p(m,c.rest[g],c.rest[g+1]));m.meshes.push({mesh:c,locs:b})}step(v,c,m){if(c<0)return;let b=Math.min(c,.05),g=Math.max(1,Math.ceil(b*240)),s=b/g,y=[0,0];for(let w of l){let{cols:x,rows:S,rest:$,target:G,out:se,angle:B,angularVelocity:te,lowerAngle:L,lowerAngularVelocity:W,bounce:Y,bounceVelocity:I}=w,{stiffness:X,damping:V,max:A,swing:P,follow:N,cohesion:H,wind:E,responseGain:Z,tierGain:J,highModeDamping:K}=w.tuning,ne=this.gain*(Z??1),le=new Float64Array(x*2),ge=new Float64Array(x*2),D=new Float64Array(x*2);for(let R=0;R<x;R++){w.parent?h(w.parent.physicalOut,w.parentLoc[R],y):n(w.top[R][0],w.top[R][1],w.weights[R],v,m,y),le[R*2]=y[0],le[R*2+1]=y[1],w.parent&&h(w.parent.out,w.parentLoc[R],y),ge[R*2]=y[0],ge[R*2+1]=y[1];for(let j=0;j<2;j++){let M=R*2+j,k=w.previous&&b>0?(le[M]-w.previous[M])/b:0;D[M]=b>0?(k-w.pivotVelocity[M])/b:0,w.pivotVelocity[M]=k}for(let j=0;j<S;j++){let M=(j*x+R)*2;G[M]=$[M]+y[0]-w.top[R][0],G[M+1]=$[M+1]+y[1]-w.top[R][1]}}w.previous=le;let T=P*Math.sqrt(X),O=2*Math.PI*r.bounceHz;if(w.grid.custom){let R=`${T}:${V}:${K}`;if(w.systemKey!==R){let Q=w.pendulums;w.pendulums=w.grid.lengths.map((C,F)=>{let ae=w.grid.joints[F],re=Bp(ae.slice(1).map((pe,fe)=>(pe-ae[fe])*C*o),w.gravity*T**2,r.zeta*V,K);return Q[F]&&(re.angles=Q[F].angles,re.velocities=Q[F].velocities),re}),w.systemKey=R}let j=Math.max(...w.pendulums.flatMap(Q=>Q.frequencies)),M=Math.max(g,Math.ceil(b*j*32)),k=b/M;for(let Q=0;Q<M;Q++){let C=this.time+(Q+1)*k,F=(Math.sin(C*1.1)*.6+Math.sin(C*2.3)*.4)*A*E;for(let ae=0;ae<x;ae++){let re=D[ae*2+1],pe=Math.max(w.gravity*.1,w.gravity-re),fe=Math.max(-8*w.gravity,Math.min(8*w.gravity,D[ae*2]))-pe*F/w.grid.lengths[ae];$p(w.pendulums[ae],k,fe,pe/w.gravity),I[ae]+=(-(O**2)*Y[ae]-2*O*I[ae]-re*.15)*k,Y[ae]+=I[ae]*k}}for(let Q=0;b>0&&Q<H;Q++)for(let C of["angles","velocities"]){let F=w.pendulums.map(ae=>[...ae[C]]);w.pendulums.forEach((ae,re)=>{ae[C]=F[re].map((pe,fe)=>.5*pe+.25*(F[Math.max(0,re-1)][fe]+F[Math.min(x-1,re+1)][fe]))})}let U=(Q,C,F,ae=1)=>{for(let re=0;re<x;re++){let pe=w.grid.joints[re],fe=w.grid.seams[re],ye=w.grid.lengths[re],xe=A*.1*Math.tanh(Y[re]*F/(A*.1)),ve=2*Math.asin(Math.min(.95,(A-Math.abs(xe))/(2*ye))),Xe=w.pendulums[re].angles[0],Le=w.pendulums[re].angles.map(he=>{let Me=ae===1?he:Xe+(he-Xe)*ae;return ve*Math.tanh(Me*F/ve)}),ie=[Array.from(C.slice(re*2,re*2+2))];for(let he=0;he<Le.length;he++){let Me=La(fe,pe[he]),ke=La(fe,pe[he+1]),Ne=ke[0]-Me[0],De=ke[1]-Me[1],$e=Le[he];ie.push([ie[he][0]+Ne*Math.cos($e)+De*Math.sin($e),ie[he][1]-Ne*Math.sin($e)+De*Math.cos($e)])}for(let he=0;he<S;he++){let Me=w.grid.fractions[re][he],ke=0;for(;ke<Le.length-1&&Me>pe[ke+1]+1e-9;)ke++;let Ne=La(fe,pe[ke]),De=La(fe,Me),$e=(Me-pe[ke])/(pe[ke+1]-pe[ke]),nt=Le[ke]*(1-.1*(1-N)*(1-$e)),Ze=De[0]-Ne[0],Et=De[1]-Ne[1],dt=(he*x+re)*2;Q[dt]=ie[ke][0]+Ze*Math.cos(nt)+Et*Math.sin(nt),Q[dt+1]=ie[ke][1]-Ze*Math.sin(nt)+Et*Math.cos(nt)+xe*Me}}};U(w.physicalOut,le,1),U(se,ge,ne,J);continue}for(let R=0;R<g;R++){let j=this.time+(R+1)*s,M=(Math.sin(j*1.1)*.6+Math.sin(j*2.3)*.4)*A*E;for(let k=0;k<x;k++){if(w.pinned[k])continue;let U=k*2,Q=((S-1)*x+k)*2,C=Math.max(1,Math.hypot($[Q]-$[U],$[Q+1]-$[U+1])),F=Math.max(w.gravity*.1,w.gravity-D[U+1]),ae=o*C/2,re=F/ae*T*T,pe=Math.sqrt(re),fe=r.zeta*V,ye=pe*Math.sqrt(2-Math.SQRT2),xe=pe*Math.sqrt(2+Math.SQRT2),ve=2*fe*ye*xe/(ye+xe),Xe=2*fe/(ye+xe),Le=B[k]-L[k],ie=Math.cos(Le),he=Math.sin(Le),Me=te[k],ke=W[k],Ne=(Math.max(-8*w.gravity,Math.min(8*w.gravity,D[U]))-F*M/C)/ae,De=ve*(2*Me+ie*ke)+Xe*2*re*Me,$e=ve*(ie*Me+ke)+Xe*re*ke,nt=-2*re*Math.sin(B[k])-he*ke*ke-2*Ne*Math.cos(B[k])-De,Ze=-re*Math.sin(L[k])+he*Me*Me-Ne*Math.cos(L[k])-$e,Et=2-ie*ie;te[k]+=(nt-ie*Ze)/Et*s,W[k]+=(2*Ze-ie*nt)/Et*s,B[k]+=te[k]*s,L[k]+=W[k]*s,I[k]+=(-O*O*Y[k]-2*O*I[k]-D[U+1]*.15)*s,Y[k]+=I[k]*s}}for(let R=0;b>0&&R<H;R++)for(let j of[B,te,L,W]){let M=j.slice();for(let k=0;k<x;k++)j[k]=w.pinned[k]?0:M[k]*.5+(M[Math.max(0,k-1)]+M[Math.min(x-1,k+1)])*.25}let z=(R,j,M)=>{for(let k=0;k<x;k++){let U=k*2,Q=((S-1)*x+k)*2;if(w.pinned[k]){for(let Le=0;Le<S;Le++){let ie=(Le*x+k)*2;R[ie]=$[ie]+j[U]-$[U],R[ie+1]=$[ie+1]+j[U+1]-$[U+1]}continue}let C=Math.max(1,Math.hypot($[Q]-$[U],$[Q+1]-$[U+1])),F=A*.1*Math.tanh(Y[k]*M/(A*.1)),ae=2*Math.asin(Math.min(.95,(A-Math.abs(F))/(2*C))),re=ae*Math.tanh(B[k]*M/ae),pe=ae*Math.tanh(L[k]*M/ae),fe=.1*(1-N),ye=($[Q]-$[U])/2,xe=($[Q+1]-$[U+1])/2,ve=j[U]+ye*Math.cos(re)+xe*Math.sin(re),Xe=j[U+1]-ye*Math.sin(re)+xe*Math.cos(re);for(let Le=0;Le<S;Le++){let ie=Le/(S-1),he=(Le*x+k)*2,Me=ie<=.5,ke=Me?ie*2:(ie-.5)*2,Ne=(Me?re:pe)*(1-fe+fe*ke),De=Math.cos(Ne),$e=Math.sin(Ne),nt=ye*ke,Ze=xe*ke;R[he]=(Me?j[U]:ve)+nt*De+Ze*$e,R[he+1]=(Me?j[U+1]:Xe)-nt*$e+Ze*De+F*ie}}};z(w.physicalOut,le,1),z(se,ge,ne)}this.time+=b}deform(){let v=[0,0];for(let c of l)for(let{mesh:m,locs:b}of c.meshes)for(let g=0;g<b.length;g++)h(c.out,b[g],v),m.pos[g*2]=v[0],m.pos[g*2+1]=v[1]}get grids(){return l.map(v=>({name:v.c.name,cols:v.cols,rows:v.rows,nodes:v.out}))}}return{Cloth:u,garments:l}}function Dp(e,t){let{baseWeights:a,deformBase:n,MOUTH:r}=e,i=(x,S,$)=>{let G=Math.min(1,Math.max(0,($-x)/(S-x)));return G*G*(3-2*G)},o=t.mouth.area,l={a:{sprite:"mouth_a",ref:.9,width:1},aHalf:{sprite:"mouth_a_half",ref:.55,width:1},i:{sprite:"mouth_i",ref:.55,width:1},e:{sprite:"mouth_a_half",ref:.65,width:1.06},o:{sprite:"mouth_o",ref:.75,width:1},u:{sprite:"mouth_o",ref:.75,width:.78}},d=.16,p=["angry","sad"];function h(x,S){let $=(B,te,L)=>B>=te-(S?.07:0)&&B<L+(S?.07:0),G=[["i",-9,-.55],["e",-.55,-.2],["a",-.2,.35],["o",.35,.75],["u",.75,9]],se=S&&G.find(B=>B[0]===S||S==="aHalf"&&B[0]==="a");return se&&$(x,se[1],se[2])?se[0]:G.find(B=>x>=B[1]&&x<B[2])[0]}let u=.75,f=.3,v=.06,c=["sad","surprise"];function m(x,S,$=null){return $&&x>=f?$:x>=u?null:x<f?S>=.5?"eyes_smile":"eyes_closed":"eyes_half"}function b(x,S,$=null){if(x<d)return null;let G=h(S,$);return G==="a"?x>=.6?"a":"aHalf":G}function g(x){return r.cy+(x-r.cx)*Math.tan(r.angle)}function s(){return o.cx}function y(x,S){let $=Math.cos(-o.angle),G=Math.sin(-o.angle),se=x-o.cx,B=S-o.cy,te=(se*$-B*G)/o.rx,L=(se*G+B*$)/o.ry;return 1-i(.55,.95,Math.hypot(te,L))}function w(x,S,$,G,se){let B={},te=E=>E.startsWith("eyes_closed")||E.startsWith("eyes_smile"),L=E=>p.some(Z=>E===`mouth_${Z}`),W=E=>te(E)?1:E.startsWith("eyes_")?0:L(E)?2:3,Y=Object.entries(S.layers).sort((E,Z)=>W(E[0])-W(Z[0]));for(let[E,Z]of Y){let J=G(Z,t.mesh.spriteCell,se($[E]),$[E].width),K=[],ne=[];for(let D=0;D<J.rest.length/2;D++){let T=J.rest[D*2],O=J.rest[D*2+1];K.push(a(T,O,0)),ne.push(E.startsWith("mouth")?y(T,O):0)}let le=E==="eyes_half_0"?0:E==="eyes_half_1"?1:void 0,ge=x.addLayer(E,$[E],J,{color:[.4,1,.8,.6],halfEye:le});ge.visible=!1,B[E]={mesh:J,W:K,inner:ne,layer:ge}}let I=[0,1].map(E=>!!(B[`eyes_closed_${E}`]&&B[`eyes_half_${E}`])),X=Object.values(l).some(E=>B[E.sprite]),V=(E,Z)=>(E==="eyes_smile"&&!B[`eyes_smile_${Z}`]&&(E="eyes_closed"),E==="open"||B[`${E}_${Z}`]?E:"open"),A=[0,0],P=null,N=[0,1].map(()=>({cur:"open",prev:"open",t:1}));function H(E,Z,J,K,ne=1){let le=E.mesh.rest,ge=E.mesh.pos;for(let D=0;D<E.W.length;D++){let T=le[D*2],O=le[D*2+1],z=E.inner[D];if(z>0){let R=g(T);O=R+(O-R)*(1+(K-1)*z),T=s()+(T-s())*(1+(ne-1)*z)}n(T,O,E.W[D],Z,J,A),ge[D*2]=A[0],ge[D*2+1]=A[1]}}return{update(E,Z,J=1/60,K=null){for(let O of Object.values(B))O.layer.visible=!1;let ne=[!1,!1];[[E.eyeROpen,E.eyeSmile],[E.eyeLOpen,E.eyeSmileL??E.eyeSmile]].forEach(([O,z],R)=>{let j=N[R],M=c.includes(K)&&B[`eyes_${K}_${R}`]?`eyes_${K}`:null,k=V(m(O,z,M)??"open",R);k!==j.cur&&(j.prev=j.cur,j.cur=k,j.t=0),j.t=J>0?Math.min(1,j.t+J/v):1;let U=i(0,1,j.t),Q=(F,ae)=>{if(F==="open"||ae<=.001)return;let re=B[`${F}_${R}`];re&&(re.layer.visible=!0,re.layer.alpha=ae,H(re,E,Z,1))},C=F=>F==="open"?-1:te(F)?1:0;j.t>=1?Q(j.cur,1):C(j.cur)>C(j.prev)?(Q(j.prev,1),Q(j.cur,U)):(Q(j.cur,1),Q(j.prev,1-U)),ne[R]=j.cur!=="open"&&U>=.999});let le=b(E.mouthOpen,E.mouthForm,P);P=le;let ge=le&&l[le],D=ge&&B[ge.sprite],T=p.includes(K)&&B[`mouth_${K}`];if(T&&(!D||E.mouthOpen<d+.04)&&(T.layer.visible=!0,T.layer.alpha=1,H(T,E,Z,1)),D){D.layer.visible=!0,D.layer.alpha=i(d,d+.04,E.mouthOpen);let O=Math.min(1.1,Math.max(.5,E.mouthOpen/ge.ref));H(D,E,Z,O,ge.width)}return{eyes:ne,mouth:le,mouthDrawn:X&&(!ge||!!D)}},eyesDrawn:I}}return{createSprites:w,mouthShape:b,eyeSprite:m}}var as={angry:"angry",angryTalk:"angry",sad:"sad",sadTalk:"sad",surprise:"surprise",surprisedTalk:"surprise"};function qp(e,t){return e&&e!=="neutral"?as[e]??null:(t&&as[t])??null}function jp(e,t,a,n=6){let r=t,i=a,o=-1,l=-1;for(let h=0;h<a;h++){let u=h*t;for(let f=0;f<t;f++)e[u+f]>3&&(f<r&&(r=f),f>o&&(o=f),h<i&&(i=h),h>l&&(l=h))}if(o<0)return null;let d=Math.max(0,r-n),p=Math.max(0,i-n);return[d,p,Math.min(t,o+1+n)-d,Math.min(a,l+1+n)-p]}function Hp(e,t,a,n,r,i,o=16,l,d,p){let h=new Map;for(let u of t.overlays){let f=a[u.name];if(l!==void 0&&f.width!==l||d!==void 0&&f.height!==d)throw new Error(`overlay ${u.name}: image size does not match base.png`);let v=r(f),c=jp(v,f.width,f.height);if(!c)continue;let[m,b,g,s]=c,y=new Uint8Array(g*s);for(let $=0;$<s;$++)y.set(v.subarray((b+$)*f.width+m,(b+$)*f.width+m+g),$*g);let w=n(c,o,y,g),x=[];for(let $=0;$<w.rest.length;$+=2){let G=i(w.rest[$],w.rest[$+1],0);x.push({...G,brow:0,jaw:0})}let S=e.addLayer(`overlay_${u.name}`,p(f,c),w);S.visible=!1,h.set(u.name,{mesh:w,weights:x,layer:S})}return{set(u){let f=new Set(u);for(let[v,c]of h)c.layer.visible=f.has(v)},update(u,f,v,c){for(let{mesh:m,weights:b,layer:g}of h.values())if(g.visible)for(let s=0;s<b.length;s++)v(m.rest[s*2],m.rest[s*2+1],b[s],u,f,c),m.pos[s*2]=c[0],m.pos[s*2+1]=c[1]}}}function ti(e){if(!e||typeof e!="object"||Array.isArray(e))throw new TypeError("lipSync: expected an object");let t=e,a={};for(let n of["granularity","openness","closeSpeed"]){let r=t[n];if(r!==void 0){if(typeof r!="number"||!Number.isFinite(r)||r<0||r>1)throw new RangeError(`lipSync.${n}: expected 0\u20131`);a[n]=r}}if(t.preset!==void 0){if(!["calm","default","lively","subtle","big","custom"].includes(t.preset))throw new RangeError("lipSync.preset: expected calm, default, lively, subtle, big or custom");a.preset=t.preset}return a}function ns(e={},t={granularity:.5,openness:.5,closeSpeed:.5}){let a=ti(e);return{granularity:a.granularity??t.granularity,openness:a.openness??t.openness,closeSpeed:a.closeSpeed??t.closeSpeed}}var xa=(e,t,a,n)=>e===.5?a:e<.5?t+(a-t)*e*2:a+(n-a)*(e-.5)*2;function rs(e){return{arm:xa(e.granularity,.2,.6,.9),trigger:xa(e.granularity,.65,.8,.95),relax:xa(e.granularity,1.5,5,12),range:xa(e.granularity,.7,.3,.05),risePower:xa(e.granularity,.05,.3,.8),openness:xa(e.openness,.55,1,1.25),audioRelease:xa(e.closeSpeed,6,32,45),kanaRelease:xa(e.closeSpeed,6,22,45)}}var Yp=new Set(["angleX","angleY","angleZ","bodyAngleX","bodyAngleZ","armAngle","handAngle","gazeX","gazeY"]),ai={nod:{label:"Nod",dur:1.7,tracks:{angleY:[[0,0],[.32,-13],[.62,2],[.95,-9],[1.3,1],[1.7,0]],angleZ:[[0,0],[.4,-2],[1,-1],[1.7,0]],bodyAngleX:[[0,0],[.5,-1.5],[1.7,0]],eyeSmile:[[0,0],[.3,.45],[1.3,.45],[1.7,0]],eyeOpen:[[0,1],[.3,.72],[1.3,.72],[1.7,1]],mouthOpen:[[0,0],[.3,.12],[1.3,.12],[1.7,0]],mouthForm:[[0,0],[.3,-.6],[1.7,-.3]]}},tilt:{label:"Head tilt",dur:2.6,tracks:{angleZ:[[0,0],[.55,17],[2,15],[2.6,0]],angleX:[[0,0],[.6,8],[2,7],[2.6,0]],angleY:[[0,0],[.6,4],[2.6,0]],bodyAngleZ:[[0,0],[.8,3],[2,3],[2.6,0]],gazeX:[[0,0],[.4,.5],[2.1,.4],[2.6,0]],gazeY:[[0,0],[.4,.35],[2.1,.3],[2.6,0]],browAngle:[[0,0],[.5,-.7],[2.1,-.6],[2.6,0]],browY:[[0,0],[.5,.35],[2.1,.3],[2.6,0]]}},think:{label:"Thinking",dur:3.6,tracks:{angleX:[[0,0],[.7,-11],[3,-9],[3.6,0]],angleY:[[0,0],[.7,9],[3,8],[3.6,0]],angleZ:[[0,0],[.8,6],[3,5],[3.6,0]],gazeX:[[0,0],[.35,-.8],[3.1,-.7],[3.6,0]],gazeY:[[0,0],[.35,.7],[3.1,.6],[3.6,0]],handAngle:[[0,0],[.6,3],[3,3],[3.6,0]],fingerTap:[[0,0],[.9,0],[1.05,1],[1.2,0],[1.4,1],[1.55,0],[1.75,1],[1.9,0],[2.3,0],[2.45,1],[2.6,0],[3.6,0]],browY:[[0,0],[.6,.25],[3,.2],[3.6,0]],browAngle:[[0,0],[.6,-.3],[3,-.3],[3.6,0]],mouthForm:[[0,0],[.6,.4],[3.6,0]]}},giggle:{label:"Chuckle",dur:2.2,tracks:{eyeOpen:[[0,1],[.2,0],[1.8,0],[2.2,1]],eyeSmile:[[0,0],[.2,1],[1.8,1],[2.2,0]],mouthOpen:[[0,0],[.2,.5],[.45,.32],[.7,.55],[.95,.34],[1.2,.5],[1.8,.3],[2.1,0]],mouthForm:[[0,0],[.2,-.8],[2.2,-.2]],blush:[[0,0],[.3,.7],[1.8,.7],[2.2,.1]],angleY:[[0,0],[.2,-5],[.45,-1],[.7,-6],[.95,-2],[1.2,-5],[1.6,-2],[2.2,0]],angleZ:[[0,0],[.3,-6],[1.8,-5],[2.2,0]],bodyAngleZ:[[0,0],[.25,2],[.5,-1],[.75,2],[1,-1],[1.3,1.5],[2.2,0]],browY:[[0,0],[.3,.3],[1.8,.3],[2.2,0]]}},surprise:{label:"Surprise",dur:2,tracks:{angleY:[[0,0],[.12,10],[.5,6],[1.5,5],[2,0]],angleX:[[0,0],[.12,-4],[2,0]],bodyAngleX:[[0,0],[.15,-4],[1.5,-3],[2,0]],eyeOpen:[[0,1],[.1,1.25],[1.5,1.2],[2,1]],browY:[[0,0],[.1,1],[1.5,.9],[2,0]],mouthOpen:[[0,0],[.12,.6],[1.4,.45],[2,0]],mouthForm:[[0,0],[.12,.6],[1.5,.55],[2,0]],armAngle:[[0,0],[.15,-4],[1.5,-3],[2,0]]}},shy:{label:"Shy",dur:3.2,tracks:{angleX:[[0,0],[.6,14],[2.6,12],[3.2,0]],angleY:[[0,0],[.6,-9],[2.6,-8],[3.2,0]],angleZ:[[0,0],[.7,-8],[2.6,-7],[3.2,0]],gazeX:[[0,0],[.3,.8],[1.6,.8],[1.9,-.3],[2.2,.8],[2.8,.6],[3.2,0]],gazeY:[[0,0],[.3,-.5],[2.8,-.4],[3.2,0]],eyeOpen:[[0,1],[.5,.75],[2.7,.75],[3.2,1]],eyeSmile:[[0,0],[.5,.5],[2.7,.5],[3.2,0]],blush:[[0,0],[.8,1],[2.7,1],[3.2,0]],browAngle:[[0,0],[.5,-.6],[2.7,-.5],[3.2,0]],mouthForm:[[0,0],[.5,-.4],[3.2,0]],handAngle:[[0,0],[.8,4],[2.6,4],[3.2,0]]}},no:{label:"Shake head",dur:1.9,tracks:{angleX:[[0,0],[.2,13],[.45,-13],[.7,12],[.95,-10],[1.2,5],[1.5,0]],angleY:[[0,0],[.2,-3],[1.3,-3],[1.9,0]],bodyAngleX:[[0,0],[.3,1.5],[.6,-1.5],[.9,1],[1.3,0]],eyeOpen:[[0,1],[.15,0],[1.4,0],[1.9,1]],eyeSmile:[[0,0],[.15,1],[1.4,1],[1.9,0]],browAngle:[[0,0],[.2,-.5],[1.4,-.5],[1.9,0]]}},wink:{label:"Wink",dur:2,tracks:{angleZ:[[0,0],[.35,-13],[1.5,-12],[2,0]],angleX:[[0,0],[.35,9],[1.5,8],[2,0]],bodyAngleZ:[[0,0],[.5,-2],[1.5,-2],[2,0]],eyeOpenL:[[0,1],[.25,1],[.4,0],[1.4,0],[1.6,1]],eyeSmileL:[[0,0],[.3,1],[1.5,1],[1.7,0]],mouthOpen:[[0,0],[2,0]],mouthForm:[[0,0],[.35,-.8],[2,0]],blush:[[0,0],[.4,.5],[1.6,.5],[2,0]]}},greet:{label:"Greeting",dur:2.6,tracks:{angleY:[[0,0],[.7,-18],[1.2,-17],[1.9,2],[2.6,0]],bodyAngleX:[[0,0],[.8,2],[1.8,0]],bodyAngleZ:[[0,0],[.8,1.5],[2,0]],armAngle:[[0,0],[.8,3],[2,0]],eyeOpen:[[0,1],[.5,0],[1.4,0],[1.8,1]],eyeSmile:[[0,0],[.5,1],[1.6,1],[2.3,.4],[2.6,0]],mouthOpen:[[0,0],[1.6,0],[1.8,.3],[2.3,.2],[2.6,0]],mouthForm:[[0,0],[1.6,-.8],[2.6,-.3]],blush:[[0,0],[1.6,.3],[2.6,0]]}}},ni={lookAround:{label:"Look around",dur:5.2,idle:!0,tracks:{gazeX:[[0,0],[.25,-.85],[1.5,-.8],[1.8,.1],[2.1,.85],[3.4,.8],[3.7,0],[5.2,0]],gazeY:[[0,0],[.25,.15],[1.8,.25],[2.1,.1],[3.7,0],[5.2,0]],angleX:[[0,0],[.7,-20],[1.6,-18],[2.5,19],[3.5,17],[4.4,0],[5.2,0]],angleY:[[0,0],[.7,3],[1.8,5],[2.5,3],[4.4,0]],angleZ:[[0,0],[.8,4],[1.8,0],[2.6,-4],[4.4,0]],bodyAngleX:[[0,0],[1,-4],[2.8,4],[4.6,0]],bodyAngleZ:[[0,0],[1,1.5],[2.8,-1.5],[4.6,0]],handAngle:[[0,0],[1,-2],[2.8,2],[4.6,0]],browY:[[0,0],[.5,.35],[3.6,.3],[4.4,0]],breath:[[0,.2],[.6,.85],[3.6,.7],[4.6,0],[5.2,.1]]}},glance:{label:"Side glance",dur:4.6,idle:!0,tracks:{gazeX:[[0,0],[.18,.9],[2.6,.85],[2.9,.15],[3.2,0],[4.6,0]],gazeY:[[0,0],[.18,.4],[2.6,.35],[3.2,0]],angleX:[[0,0],[.6,13],[2.6,11],[3.6,0]],angleY:[[0,0],[.6,6],[2.6,5],[3.6,0]],angleZ:[[0,0],[.7,-5],[2.6,-4],[3.6,0]],bodyAngleX:[[0,0],[1,2.5],[2.8,2],[4,0]],eyeOpen:[[0,1],[.3,1.06],[2.5,1.05],[2.8,.85],[3.4,1]],browY:[[0,0],[.4,.4],[2.5,.35],[3.4,0]],browAngle:[[0,0],[.4,-.2],[2.5,-.2],[3.4,0]],breath:[[0,0],[.5,.6],[2.6,.55],[3.8,0],[4.6,.3]]}},sway:{label:"Sway",dur:7,idle:!0,tracks:{bodyAngleZ:[[0,0],[1.6,6],[3.4,-6],[5.2,5],[7,0]],bodyAngleX:[[0,0],[1.6,3],[3.4,-3],[5.2,2.5],[7,0]],angleZ:[[0,0],[1.8,-10],[3.6,10],[5.4,-8],[7,0]],angleX:[[0,0],[1.8,6],[3.6,-6],[5.4,5],[7,0]],angleY:[[0,0],[.9,3],[1.8,0],[2.7,3],[3.6,0],[4.5,3],[5.4,0],[7,0]],armAngle:[[0,0],[1.6,3],[3.4,-3],[5.2,2],[7,0]],handAngle:[[0,0],[1.8,-4],[3.6,4],[5.4,-3],[7,0]],gazeX:[[0,0],[1.8,-.3],[3.6,.3],[5.4,-.2],[7,0]],eyeOpen:[[0,1],[.8,.82],[6.2,.82],[7,1]],eyeSmile:[[0,0],[.8,.35],[6.2,.35],[7,0]],breath:[[0,0],[.9,1],[1.8,0],[2.7,1],[3.6,0],[4.5,1],[5.4,0],[6.3,.8],[7,0]]}},sigh:{label:"Sigh",dur:5.6,idle:!0,tracks:{breath:[[0,0],[1.3,1.25],[1.9,1.25],[3.6,0],[5.6,0]],angleY:[[0,0],[1.3,9],[1.9,9],[3.3,-9],[4.6,-6],[5.6,0]],angleZ:[[0,0],[1.3,-3],[3.3,5],[5.6,0]],bodyAngleX:[[0,0],[1.3,-2.5],[3.3,2.5],[5.6,0]],bodyAngleZ:[[0,0],[1.9,1],[3.3,-1.5],[5.6,0]],armAngle:[[0,0],[1.3,-2.5],[3.3,2],[5.6,0]],gazeY:[[0,0],[1.2,.4],[2,.3],[3.2,-.4],[4.8,-.2],[5.6,0]],eyeOpen:[[0,1],[1,.95],[1.9,.6],[3.4,.6],[4.6,.78],[5.6,1]],browY:[[0,0],[1.3,.35],[3.2,-.2],[5.6,0]],browAngle:[[0,0],[1.9,-.4],[4.6,-.35],[5.6,0]]}},doze:{label:"Drowsy",dur:7.2,idle:!0,tracks:{eyeOpen:[[0,1],[1.8,.78],[3.2,.62],[4.5,.55],[4.75,1.1],[5.6,1.05],[7.2,1]],angleY:[[0,0],[1.8,-6],[3.2,-9],[4.5,-17],[4.75,5],[5.6,2],[7.2,0]],angleZ:[[0,0],[2,4],[4.5,10],[4.75,-2],[7.2,0]],angleX:[[0,0],[4.5,-4],[4.75,3],[5.4,-6],[6.2,5],[7.2,0]],bodyAngleZ:[[0,0],[4.5,3],[4.8,-2],[7.2,0]],bodyAngleX:[[0,0],[4.5,2],[4.8,-1.5],[7.2,0]],armAngle:[[0,0],[4.5,3],[4.8,-2],[7.2,0]],handAngle:[[0,0],[4.5,5],[4.8,-1],[7.2,0]],gazeY:[[0,0],[4.5,-.4],[4.75,.2],[7.2,0]],gazeX:[[0,0],[4.8,0],[5.3,-.6],[6.1,.6],[6.8,0]],browY:[[0,0],[4.5,-.35],[4.75,.8],[5.8,.3],[7.2,0]],breath:[[0,0],[1.1,.7],[2.6,0],[3.8,.6],[4.5,.2],[4.8,1.1],[6,.2],[7.2,0]]}},stretch:{label:"Stretch",dur:6.2,idle:!0,tracks:{angleZ:[[0,0],[1.3,-22],[2.3,-21],[3.8,20],[4.8,19],[6.2,0]],angleY:[[0,0],[1.3,5],[2.3,7],[3.1,-3],[3.8,5],[4.8,6],[6.2,0]],angleX:[[0,0],[1.3,-5],[3.8,5],[6.2,0]],bodyAngleZ:[[0,0],[1.3,4],[3.8,-4],[6.2,0]],bodyAngleX:[[0,0],[1.3,-2],[3.8,2],[6.2,0]],armAngle:[[0,0],[1.3,2],[3.8,-2],[6.2,0]],eyeOpen:[[0,1],[.8,.62],[4.9,.62],[5.6,1]],browAngle:[[0,0],[1,-.3],[4.9,-.3],[5.8,0]],breath:[[0,0],[1.3,1.1],[2.3,.9],[3.1,.2],[3.8,1.1],[4.8,.9],[6.2,0]]}},lean:{label:"Peek",dur:4.8,idle:!0,tracks:{bodyAngleX:[[0,0],[.9,6],[3.4,6],[4.4,0]],bodyAngleZ:[[0,0],[.9,-3],[3.4,-3],[4.4,0]],angleX:[[0,0],[.9,9],[2,7],[2.6,10],[3.4,8],[4.4,0]],angleY:[[0,0],[.9,-6],[3.4,-5],[4.4,0]],angleZ:[[0,0],[.9,10],[2.2,12],[3.4,9],[4.4,0]],armAngle:[[0,0],[.9,-3],[3.4,-3],[4.4,0]],handAngle:[[0,0],[.9,3],[3.4,3],[4.4,0]],gazeY:[[0,0],[.6,.45],[3.4,.4],[4.2,0]],gazeX:[[0,0],[1.5,0],[1.8,-.3],[2.3,.2],[2.8,0],[4.2,0]],eyeOpen:[[0,1],[.6,1.1],[3.4,1.08],[4.2,1]],browY:[[0,0],[.6,.45],[3.4,.4],[4.2,0]],browAngle:[[0,0],[.6,-.3],[3.4,-.3],[4.2,0]],blush:[[0,0],[1.2,.25],[3.4,.25],[4.4,0]],breath:[[0,0],[.8,.8],[3.4,.6],[4.4,0],[4.8,.2]]}},hum:{label:"Listen",dur:5.6,idle:!0,tracks:{angleY:[[0,0],[.45,-5],[.9,2],[1.35,-5],[1.8,2],[2.25,-5],[2.7,2],[3.15,-5],[3.6,2],[4.05,-4],[4.8,0]],angleZ:[[0,0],[.9,8],[1.8,-8],[2.7,8],[3.6,-8],[4.6,0]],angleX:[[0,0],[.9,4],[1.8,-4],[2.7,4],[3.6,-4],[4.6,0]],bodyAngleZ:[[0,0],[.9,-3],[1.8,3],[2.7,-3],[3.6,3],[4.6,0]],bodyAngleX:[[0,0],[1.8,2],[3.6,-2],[4.8,0]],handAngle:[[0,0],[.9,3],[1.8,-3],[2.7,3],[3.6,-3],[4.6,0]],fingerTap:[[0,0],[.45,1],[.9,0],[1.35,1],[1.8,0],[2.25,1],[2.7,0],[3.15,1],[3.6,0],[5.6,0]],gazeX:[[0,0],[.9,.3],[1.8,-.3],[2.7,.3],[3.6,-.3],[4.6,0]],eyeOpen:[[0,1],[.4,.72],[4.6,.72],[5.3,1]],eyeSmile:[[0,0],[.4,.55],[4.6,.55],[5.3,0]],blush:[[0,0],[.8,.3],[4.6,.3],[5.6,0]],browY:[[0,0],[.5,.25],[4.6,.25],[5.4,0]],breath:[[0,0],[.9,.9],[1.8,.2],[2.7,.9],[3.6,.2],[4.6,.8],[5.6,0]]}},tap:{label:"Tap",dur:5,idle:!0,tracks:{gazeX:[[0,0],[.3,-.6],[2.2,-.5],[2.5,-.1],[2.8,-.6],[4.2,-.5],[4.7,0]],gazeY:[[0,0],[.3,.55],[4.2,.5],[4.7,0]],angleX:[[0,0],[.8,-11],[2.4,-9],[3,-12],[4.2,-10],[5,0]],angleY:[[0,0],[.8,8],[4.2,7],[5,0]],angleZ:[[0,0],[.8,6],[2.4,4],[3,7],[4.2,5],[5,0]],bodyAngleX:[[0,0],[1,-2],[4.2,-2],[5,0]],handAngle:[[0,0],[.8,3],[4.2,3],[5,0]],fingerTap:[[0,0],[.9,0],[1.05,1],[1.2,0],[1.4,1],[1.55,0],[1.75,1],[1.9,0],[2.6,0],[2.75,1],[2.9,0],[3.1,1],[3.25,0],[5,0]],browY:[[0,0],[.6,.3],[4.2,.25],[5,0]],browAngle:[[0,0],[.6,-.35],[4.2,-.3],[5,0]],eyeOpen:[[0,1],[.6,.9],[4.2,.9],[5,1]],breath:[[0,0],[.8,.7],[2.2,.4],[3.2,.8],[4.4,0],[5,.2]]}},readNote:{label:"Read script",dur:2.6,idle:!0,tracks:{gazeY:[[0,0],[.2,-.85],[1.5,-.8],[1.75,0],[2.6,0]],gazeX:[[0,0],[.2,-.15],[1.5,-.1],[1.75,0]],angleY:[[0,0],[.45,-9],[1.5,-8],[2,1],[2.6,0]],angleZ:[[0,0],[.5,2],[1.6,2],[2.6,0]],eyeOpen:[[0,1],[.3,.78],[1.5,.78],[1.75,1]],breath:[[0,.3],[.8,.5],[1.8,.2],[2.6,.4]]}},waiting:{label:"Fidget",dur:6.4,idle:!0,tracks:{bodyAngleZ:[[0,0],[.9,5],[2.4,4],[3.3,-5],[5.2,-4],[6.4,0]],bodyAngleX:[[0,0],[.9,3],[3.3,-3],[5.2,-2],[6.4,0]],angleZ:[[0,0],[1,-6],[2.4,-4],[3.4,6],[5.2,5],[6.4,0]],angleX:[[0,0],[1.2,-8],[2.2,2],[3.6,12],[5,10],[6.2,0]],angleY:[[0,0],[1.2,-3],[2.2,2],[3.6,-2],[6.2,0]],armAngle:[[0,0],[.9,3],[3.3,-3],[5.2,-2],[6.4,0]],handAngle:[[0,0],[1.2,3],[3.4,-3],[6.4,0]],fingerTap:[[0,0],[4.2,0],[4.35,1],[4.5,0],[4.7,1],[4.85,0],[6.4,0]],gazeX:[[0,0],[.9,-.7],[1.9,-.6],[2.1,0],[2.7,0],[2.9,.8],[5,.7],[5.4,0],[6.4,0]],gazeY:[[0,0],[.9,-.2],[2.1,0],[2.9,.3],[5.4,0]],eyeOpen:[[0,1],[2,1],[2.2,1.06],[2.8,1.05],[3.1,.85],[5.4,.85],[6.2,1]],browAngle:[[0,0],[.9,-.35],[2,-.35],[2.3,0],[3.1,-.4],[5.4,-.35],[6.4,0]],browY:[[0,0],[2.2,.4],[2.8,.35],[3.2,0],[6.4,0]],breath:[[0,.3],[.9,.8],[2,.3],[2.6,.9],[3.4,.2],[4.4,.8],[5.6,0],[6.4,.2]]}},spaceOut:{label:"Daydream",dur:7.4,idle:!0,tracks:{gazeX:[[0,0],[1.4,-.55],[4.8,-.6],[5.6,.1],[7,0]],gazeY:[[0,0],[1.4,.6],[4.8,.55],[5.6,0],[7,0]],angleX:[[0,0],[2,-9],[4.8,-10],[6,2],[7.4,0]],angleY:[[0,0],[2,7],[4.8,8],[6,-2],[7.4,0]],angleZ:[[0,0],[2,9],[4.8,11],[6,2],[7.4,0]],bodyAngleZ:[[0,0],[2.2,3],[4.8,3.5],[6.4,0]],bodyAngleX:[[0,0],[2.2,-2],[4.8,-2],[6.4,0]],handAngle:[[0,0],[2.2,4],[4.8,5],[6.4,0]],armAngle:[[0,0],[2.2,2],[4.8,2],[6.4,0]],eyeOpen:[[0,1],[1.4,.8],[3,.8],[3.35,.56],[3.8,.8],[4.8,.8],[5.6,1.04],[6.4,1]],browY:[[0,0],[1.6,.15],[4.8,.15],[5.6,.35],[6.6,0]],breath:[[0,0],[1.6,.9],[3.4,0],[5,.9],[6.2,.1],[7.4,0]]}}};function Up(e,t){if(t<=e[0][0])return e[0][1];let a=e.length-1;if(t>=e[a][0])return e[a][1];let n=0;for(;t>e[n+1][0];)n++;let[r,i]=e[n],[o,l]=e[n+1],d=m=>m<=0||m>=a?0:(e[m+1][1]-e[m-1][1])/(e[m+1][0]-e[m-1][0]),p=o-r,h=(t-r)/p,u=d(n)*p,f=d(n+1)*p,v=h*h,c=v*h;return(2*c-3*v+1)*i+(c-2*v+h)*u+(-2*c+3*v)*l+(c-v)*f}var Sn={a:{open:.9,form:0,label:"\u3042"},i:{open:.5,form:-.85,label:"\u3044"},u:{open:.4,form:.9,label:"\u3046"},e:{open:.62,form:-.4,label:"\u3048"},o:{open:.75,form:.6,label:"\u304A"},n:{open:0,form:null,label:"\u3093"}},Xp={a:"\u3042\u304B\u3055\u305F\u306A\u306F\u307E\u3084\u3089\u308F\u304C\u3056\u3060\u3070\u3071\u3041",i:"\u3044\u304D\u3057\u3061\u306B\u3072\u307F\u308A\u304E\u3058\u3062\u3073\u3074\u3043",u:"\u3046\u304F\u3059\u3064\u306C\u3075\u3080\u3086\u308B\u3050\u305A\u3065\u3076\u3077\u3045\u3094",e:"\u3048\u3051\u305B\u3066\u306D\u3078\u3081\u308C\u3052\u305C\u3067\u3079\u307A\u3047",o:"\u304A\u3053\u305D\u3068\u306E\u307B\u3082\u3088\u308D\u3092\u3054\u305E\u3069\u307C\u307D\u3049"},xs={};for(let[e,t]of Object.entries(Xp))for(let a of t)xs[a]=e;var Gp=new Set([..."\u307E\u307F\u3080\u3081\u3082\u3070\u3073\u3076\u3079\u307C\u3071\u3074\u3077\u307A\u307D"]),Wp=new Set([..."\u3042\u3044\u3046\u3048\u304A\u3041\u3043\u3045\u3047\u3049"]),is={\u3083:"a",\u3085:"u",\u3087:"o"},Vp=new Set([..."\u3001\u3002\uFF0C\uFF0E,.\uFF01\uFF1F!? \u3000\u2026"]),Zp=e=>e.replace(/[ァ-ヶ]/g,t=>String.fromCharCode(t.charCodeAt(0)-96));function Kp(e,t=.14){let a=[];for(let n of Zp(e)){let r=a[a.length-1];if(is[n]&&r){r.vowel=is[n];continue}if(n==="\u30FC"&&r){r.dur+=t;continue}if(n==="\u3063"){a.push({vowel:"n",dur:t*.8,onset:null});continue}if(n==="\u3093"){a.push({vowel:"n",dur:t,onset:null});continue}if(Vp.has(n)){a.push({vowel:"n",dur:t*2.2,onset:null});continue}let i=xs[n];i&&a.push({vowel:i,dur:t,onset:Gp.has(n)?"lips":Wp.has(n)?null:"consonant"})}return a}function Jp(e,t,a=.5){if(a!==.5)return Qp(e,t,a);let n=0;for(let r of e){if(t<n+r.dur){let i=(t-n)/r.dur,o=Sn[r.vowel],l=r.onset==="lips"?.05:r.onset==="consonant"?.45:1,d=i<.35?l+(1-l)*(i/.35):1;return{open:o.open*d,form:o.form,vowel:r.vowel}}n+=r.dur}return null}function Qp(e,t,a){let n=a<.5?(.5-a)*.72:0,r=0,i=0,o=null;for(let l of e){let d=l.vowel;if(l.vowel==="n"?n&&l.dur<=.2&&o?d=o:(i=0,o=null):((!o||i>=n)&&(o=l.vowel,i=0),i+=l.dur,n&&(d=o)),t<r+l.dur){let p=Sn[d],h=l.onset==="lips"?.05:l.onset==="consonant"?.45:1,u=a<.5?1-(1-h)*a*2:h*(2-a*2),f=Math.min(l.dur*.35,.05),v=(t-r)/f;return{open:p.open*(v<1?u+(1-u)*v:1),form:p.form,vowel:d}}r+=l.dur}return null}var Ir={...ai,...ni},os={amp:1,stiff:1.8},ec=/^(angle|bodyAngle|armAngle|handAngle)/,tc=new Set(["eyeOpen","eyeOpenL","eyeSmileL","eyeSmile","mouthOpen","mouthForm","blush","browY","browAngle"]),tr=(e,t,a)=>{let n=Math.min(1,Math.max(0,(a-e)/(t-e)));return n*n*(3-2*n)};function ss(e,t){let a=Math.floor(e),n=e-a,r=o=>{let l=Math.sin((o+t*57.3)*127.1)*43758.5453;return l-Math.floor(l)},i=n*n*(3-2*n);return(r(a)*(1-i)+r(a+1)*i)*2-1}var ca=(e,t)=>ss(e,t)*.7+ss(e*2.3,t+9)*.3,$t=(e,t,a)=>Math.max(t,Math.min(a,e)),ws={normal:{label:"Neutral",p:{}},smile:{label:"Smile",p:{eyeOpen:0,eyeSmile:1,blush:.35,browY:.2}},shy:{label:"Blush",p:{eyeOpen:.78,eyeSmile:.5,blush:1,browAngle:-.5,browY:-.1,glance:[.7,.35]}},jito:{label:"Half-lidded",p:{eyeOpen:.5,browY:-.5,browAngle:.6}},surprise:{label:"Surprise",p:{eyeOpen:1.22,browY:1,mouthOpen:.6,mouthForm:.6}},wink:{label:"Wink",p:{eyeOpenL:0,eyeSmileL:1,blush:.3}},happyTalk:{label:"happy",p:{eyeOpen:.8,eyeSmile:.45,blush:.35,browY:.25,mouthForm:-.5}},sadTalk:{label:"sad",p:{eyeOpen:.78,browAngle:-.8,browY:-.2,mouthForm:.3,glance:[0,-.35]}},angryTalk:{label:"angry",p:{eyeOpen:.72,browAngle:.85,browY:-.55,mouthForm:.2}},surprisedTalk:{label:"surprised",p:{eyeOpen:1.18,browY:.9,mouthForm:.9}},relaxedTalk:{label:"relaxed",p:{eyeOpen:.82,eyeSmile:.35,blush:.15,browY:.1}}},ls={happy:["happyTalk","nod"],sad:["sadTalk","sigh"],angry:["angryTalk","no"],surprised:["surprisedTalk","surprise"],relaxed:["relaxedTalk","sway"],neutral:["normal",null]},ac={gazeX:[260,.9],gazeY:[260,.9],angleX:[55,.72],angleY:[55,.72],angleZ:[45,.75],bodyAngleX:[14,.9],bodyAngleZ:[12,.9],weightShift:[14,.9],armAngle:[20,.85],handAngle:[30,.8]};function nc(e){let t=(e+.45)%5,a=t<2.5?-.7:.7,n=-a,r=t%2.5;if(r>=.9)return n;let i=r/.9,o=i*i*i*(10+i*(-15+6*i));return a+(n-a)*o}var Zr=class{constructor(t,a=!1,n=null){this.armRig=n,this.armFollow=0,this.armVelocity=0,this.planted=a,this.mode="auto",this.P=Object.fromEntries(Qn.map(r=>[r.id,r.def])),this.manual={...this.P},this.cur={...this.P},this.vel=Object.fromEntries(Qn.map(r=>[r.id,0])),this.expr="normal",this.exprMix={},this.t=0,this.blink={t:0,start:1.5,double:!1},this.gaze={x:0,y:0,next:0},this.tap={next:4,until:-1},this.pointer=null,this.faceCenter=[...t],this.lipOpen=null,this.lipForm=0,this.speaking=!1,this.voice=0,this.mouth=0,this.vowel="a",this.vowelForm=0,this.lipSync=ns(),this.lipMotion=rs(this.lipSync),this.syllableArmed=!0,this.voicePeak=0,this.voiceTrough=0,this.kana=null,this.lipHold=null,this.emotionUntil=0,this.talkGain=1,this.play=null,this.autoMotion=!0,this.nextAuto=14,this.autoIdle=!0,this.nextIdle=3,this.lastAuto=null,this.onMotion=null}setExpression(t){this.expr=t}hasMotion(t){return t in Ir}setVoiceLevel(t){this.voice=Math.min(1,Math.max(0,Number(t)||0))}setLipSync(t){this.lipSync=ns(t,this.lipSync),this.lipMotion=rs(this.lipSync)}setSpeaking(t){t!==this.speaking&&(this.speaking=!!t,t||(this.emotionUntil=this.t+1.2,this.voice=0))}setEmotion(t,{playMotion:a=!0}={}){let n=ls[t]??ls.neutral;this.expr=n[0],this.emotionUntil=1/0,n[1]&&a&&this.playMotion(n[1])}speakKana(t,{speed:a,loop:n=!1}={}){this.lipHold=null;let r=Kp(t,a===void 0?.14:1/$t(Number(a)||7,4,12));this.kana=r.length?{moras:r,t:0,loop:n,duration:r.reduce((i,o)=>i+o.dur,0)}:null}holdMouth(t){this.kana=null,this.lipHold=Object.hasOwn(Sn,t)?t:null}stopLipSync(){this.kana=null,this.lipHold=null,this.lipOpen=null,this.mouth=0}getLipSyncState(){return{active:this.kana!==null||this.lipHold!==null,open:this.P.mouthOpen,form:this.P.mouthForm}}speechMouth(t){if(this.kana||this.lipHold){let f;if(this.lipHold?f=Sn[this.lipHold]:(this.kana.t+=t,this.kana.loop&&(this.kana.t%=this.kana.duration),f=Jp(this.kana.moras,this.kana.t,this.lipSync.granularity)),!f)return this.kana=null,this.mouth>.01?[this.mouth*=this.lipSync.closeSpeed===.5?.6:Math.exp(-t*this.lipMotion.kanaRelease),this.vowelForm]:null;let v=this.lipMotion.openness===1?f.open:Math.min(1,f.open*this.lipMotion.openness),c=v>this.mouth?1-Math.exp(-t*30):1-Math.exp(-t*this.lipMotion.kanaRelease);return this.mouth+=(v-this.mouth)*c,f.form!==null&&(this.vowelForm=f.form),[this.mouth,this.vowelForm]}let a=this.speaking?this.voice:0,n=1-Math.exp(-t*this.lipMotion.relax);this.voicePeak=a>this.voicePeak?a:this.voicePeak+(a-this.voicePeak)*n,this.voiceTrough=a<this.voiceTrough?a:this.voiceTrough+(a-this.voiceTrough)*n;let r=Math.max(this.voicePeak,.05);if(a<r*this.lipMotion.arm)this.syllableArmed=!0;else if(this.syllableArmed&&a>r*this.lipMotion.trigger&&a>.1){this.syllableArmed=!1;let f=Math.random();this.vowel=f<.4?"a":f<.58?"o":f<.74?"e":f<.88?"i":"u"}let i=this.voicePeak-this.voiceTrough,o=i<r*this.lipMotion.range?1:Math.max(0,(a-this.voiceTrough)/i),l=Sn[this.vowel??"a"],d=Math.min(1,Math.pow(a,.7)*1.15)*Math.pow(o,this.lipMotion.risePower),p=this.speaking?Math.min(.95,d)*(.45+.55*l.open/.9):0,h=this.lipMotion.openness===1?p:Math.min(1,p*this.lipMotion.openness),u=h>this.mouth?1-Math.exp(-t*40):1-Math.exp(-t*this.lipMotion.audioRelease);return this.mouth+=(h-this.mouth)*u,this.speaking&&(this.vowelForm=l.form),this.speaking||this.mouth>.01?[this.mouth,this.vowelForm]:null}breathValue(t){this.breathPhase=(this.breathPhase??0)+t/(this.breathPeriod??3.8),this.breathPhase>=1&&(this.breathPhase-=1,this.breathPeriod=3.2+Math.random()*1.4);let a=this.breathPhase;return a<.4?tr(0,.4,a):a<.88?1-tr(.4,.88,a):0}playRandom(t){let a=t.filter(n=>n!==this.lastAuto);this.playMotion(a[Math.floor(Math.random()*a.length)])}playMotion(t){this.lastAuto=t,this.play={id:t,t:0},this.onMotion?.(t)}blinkValue(t){let a=this.blink;if(a.t+=t,a.t<a.start)return 1;let n=(a.t-a.start)/.17;return n>=1?(a.double?(a.double=!1,a.start=a.t+.07):(a.start=a.t+1.8+Math.random()*4.2,a.double=Math.random()<.18),1):n<.45?1-n/.45:(n-.45)/.55}update(t){this.t+=t;let a=this.t,n={};for(let c of Qn)n[c.id]=c.def;if(this.mode==="manual")Object.assign(n,this.manual);else if(this.mode==="auto"){if(n.angleX=ca(a*.18,1)*10+this.gaze.x*11,n.angleY=ca(a*.15,2)*6-1+this.gaze.y*7,n.angleZ=ca(a*.12,3)*10,n.bodyAngleX=ca(a*.1,4)*5*(this.planted?.35:1),n.bodyAngleZ=ca(a*.09,5)*4*(this.planted?.35:1),n.weightShift=this.planted?nc(a):.7*Math.sin(a*Math.PI*2/5),n.armAngle=ca(a*.14,6)*5,n.handAngle=ca(a*.21,7)*5,a>this.gaze.next){let c=Math.random();this.gaze.x=c<.45?0:(Math.random()*2-1)*.8,this.gaze.y=c<.45?0:(Math.random()*2-1)*.5,this.gaze.next=a+.8+Math.random()*2.5}if(n.gazeX=this.gaze.x+n.angleX/60,n.gazeY=this.gaze.y+n.angleY/60,a>this.tap.next&&(this.tap.until=a+1.1,this.tap.next=a+5+Math.random()*6),this.speaking){this.nextIdle=Math.max(this.nextIdle,a+2.5),this.nextAuto=Math.max(this.nextAuto,a+6);let c=this.talkGain;this.talkNod=(this.talkNod??0)+(this.voice*7*c-(this.talkNod??0))*Math.min(1,t*6),n.angleY-=this.talkNod,n.angleX+=ca(a*.6,11)*5*c,n.angleZ+=ca(a*.5,12)*4*c}!this.speaking&&a>this.emotionUntil&&(this.expr="normal",this.emotionUntil=1/0),this.speaking||(!this.play&&this.autoMotion&&a>this.nextAuto?(this.playRandom(Object.keys(ai).filter(c=>c!=="surprise")),this.nextAuto=a+15+Math.random()*10,this.nextIdle=Math.max(this.nextIdle,a+5)):!this.play&&this.autoIdle&&a>this.nextIdle&&(this.playRandom(Object.keys(ni)),this.nextIdle=a+5+Math.random()*5))}else if(this.mode==="mouse"&&this.pointer){let c=(this.pointer[0]-this.faceCenter[0])/500,m=(this.pointer[1]-this.faceCenter[1])/500;n.angleX=$t(c*30,-30,30),n.angleY=$t(-m*30,-30,30),n.angleZ=$t(-c*m*25,-12,12),n.bodyAngleX=$t(c*10,-10,10)*.6,n.gazeX=$t(c*1.4,-1,1),n.gazeY=$t(-m*1.4,-1,1),n.handAngle=$t(c*4,-5,5)}this.mode!=="manual"&&(n.breath=this.breathValue(t),a<this.tap.until&&(n.fingerTap=Math.max(0,Math.sin((this.tap.until-a)*Math.PI*3.6))**2));let r=null,i=0;if(this.play){let c=Ir[this.play.id];if(this.play.t+=t,this.play.t>=c.dur)this.play=null,this.onMotion?.(null);else{r={};for(let[m,b]of Object.entries(c.tracks))r[m]=Up(b,this.play.t)*(c.idle&&ec.test(m)?os.amp:1);i=tr(0,.15,this.play.t)*(1-tr(c.dur-.25,c.dur,this.play.t));for(let[m,b]of Object.entries(r))Yp.has(m)?n[m]+=b:m==="breath"?n[m]+=(b-n[m])*i:tc.has(m)||(n[m]=Math.max(n[m],Math.max(0,b)))}}if(this.mode!=="manual"&&(n.angleY+=n.breath*1.6),this.armRig?.arms&&this.mode!=="manual"){let{arms:c,body:m,legs:b}=this.armRig,g=-n.bodyAngleZ/10*m.maxRoll+(b?b.tilt*(1-(b.spine??.7))*n.weightShift:0),s=$t(t,0,.05),y=Math.ceil(s*240);for(let S=0;S<y;S++){let $=s/y;this.armVelocity+=(100*(-g*.65-this.armFollow)-18*this.armVelocity)*$,this.armFollow+=this.armVelocity*$}let w=(c.swing??kn.swing)*Math.PI/180,x=c.inward??kn.inward;for(let[S,$]of[["L",1],["R",-1]]){let G=$*this.armFollow,se=w*(G<0?x:1);n[`armSwing${S}`]=$t((se>0?G/se:0)+(n.breath-.5)*.06,-1,1),n[`elbowBend${S}`]=n.breath*.025}}let o=ws[this.expr].p,l=["eyeOpen","eyeOpenL","eyeSmileL","eyeSmile","mouthOpen","mouthForm","blush","browY","browAngle","gx","gy"],d={eyeOpen:o.eyeOpen??1,eyeOpenL:o.eyeOpenL??o.eyeOpen??1,eyeSmileL:o.eyeSmileL??o.eyeSmile??0,eyeSmile:o.eyeSmile??0,mouthOpen:o.mouthOpen??0,mouthForm:o.mouthForm??0,blush:o.blush??0,browY:o.browY??0,browAngle:o.browAngle??0,gx:o.glance?.[0]??0,gy:o.glance?.[1]??0},p=1-Math.exp(-t*9);for(let c of l)this.exprMix[c]===void 0&&(this.exprMix[c]=d[c]),this.exprMix[c]+=(d[c]-this.exprMix[c])*p;let h=this.exprMix,u={};for(let c of Qn){let m=c.id;if(this.mode==="manual"&&!r){u[m]=n[m],this.cur[m]=n[m],this.vel[m]=0;continue}let[b,g]=ac[m]??[120,.95];r&&/^angle|^body/.test(m)&&(Ir[this.play?.id??""]?.idle?(b*=os.stiff,g=.8):/^angle/.test(m)&&(b*=4.5,g=.75));let s=2*Math.sqrt(b)*g;this.vel[m]+=(b*(n[m]-this.cur[m])-s*this.vel[m])*t,this.cur[m]+=this.vel[m]*t,u[m]=this.cur[m]}let f=1;if(this.mode!=="manual"?(f=this.blinkValue(t),u.eyeROpen=h.eyeOpen*f,u.eyeLOpen=h.eyeOpenL*f,u.eyeSmile=h.eyeSmile,u.eyeSmileL=h.eyeSmileL,u.mouthOpen=h.mouthOpen,u.mouthForm=h.mouthForm,u.blush=h.blush,u.browY=h.browY+(u.angleY>0?u.angleY/60:0)-(1-f)*.18,u.browAngle=h.browAngle,u.gazeX=$t(u.gazeX+h.gx,-1,1),u.gazeY=$t(u.gazeY+h.gy,-1,1)):u.eyeSmileL=u.eyeSmile,r){let c=(b,g)=>{u[b]+=(g-u[b])*i},m=b=>Math.min(1.3,Math.max(0,b));"eyeOpen"in r&&(c("eyeROpen",m(r.eyeOpen)*f),"eyeOpenL"in r||c("eyeLOpen",m(r.eyeOpen)*f)),"eyeOpenL"in r&&c("eyeLOpen",m(r.eyeOpenL)*f),"eyeSmile"in r&&(c("eyeSmile",r.eyeSmile),"eyeSmileL"in r||c("eyeSmileL",r.eyeSmile)),"eyeSmileL"in r&&c("eyeSmileL",r.eyeSmileL);for(let b of["mouthOpen","mouthForm","blush","browY","browAngle"])b in r&&c(b,b==="mouthOpen"||b==="blush"?Math.max(0,r[b]):r[b])}let v=this.speechMouth(t);return v?(this.lipOpen=v[0],this.lipForm=v[1]):this.lipOpen!==null&&!this.speaking&&!this.kana&&(this.lipOpen=null),this.lipOpen!==null&&(u.mouthOpen=Math.max(u.mouthOpen*.3,this.lipOpen),u.mouthForm=$t(this.lipForm,-1,1)),this.P=u,u}},ir={neutral:"normal",smile:"smile",shy:"shy",surprise:"surprise",halfLidded:"jito",angry:"angryTalk",sad:"sadTalk",wink:"wink"},rc={sad:{pitch:-6,gy:-.45}},vn=(e,t,a)=>Math.max(t,Math.min(a,e)),xn=Object.freeze({eyeOpen:1,eyeOpenL:1,eyeSmile:0,eyeSmileL:0,blush:0,browY:0,browAngle:0,mouthOpen:0,mouthForm:0,gx:0,gy:0,pitch:0});function ic(e,t={}){let a=ws[ir[e]]?.p??{},n=rc[e]??{},r=e==="neutral"?void 0:t[e]?.mouthOpen;return{eyeOpen:a.eyeOpen??1,eyeOpenL:a.eyeOpenL??a.eyeOpen??1,eyeSmile:a.eyeSmile??0,eyeSmileL:a.eyeSmileL??a.eyeSmile??0,blush:a.blush??0,browY:a.browY??0,browAngle:a.browAngle??0,mouthOpen:r??a.mouthOpen??0,mouthForm:a.mouthForm??0,gx:a.glance?.[0]??0,gy:n.gy??a.glance?.[1]??0,pitch:n.pitch??0}}function oc(e,t){let a={...e};return a.eyeROpen=(e.eyeROpen??1)*t.eyeOpen,a.eyeLOpen=(e.eyeLOpen??1)*t.eyeOpenL,a.eyeSmile=Math.max(e.eyeSmile??0,t.eyeSmile),a.eyeSmileL=Math.max(e.eyeSmileL??e.eyeSmile??0,t.eyeSmileL),a.blush=Math.max(e.blush??0,t.blush),a.browY=vn((e.browY??0)+t.browY,-1,1),a.browAngle=vn((e.browAngle??0)+t.browAngle,-1,1),a.mouthOpen=Math.max(e.mouthOpen??0,t.mouthOpen),t.mouthOpen>(e.mouthOpen??0)&&(a.mouthForm=t.mouthForm),a.gazeX=vn((e.gazeX??0)+t.gx,-1,1),a.gazeY=vn((e.gazeY??0)+t.gy,-1,1),a.angleY=vn((e.angleY??0)+t.pitch,-30,30),a}var Kr=class{name="neutral";mix={...xn};constructor(t={}){this.settings=t}set(t){this.name=Object.hasOwn(ir,t)?t:"neutral"}get active(){return this.name!=="neutral"||Object.keys(xn).some(t=>Math.abs(this.mix[t]-xn[t])>.001)}apply(t,a){if(!this.active)return this.mix={...xn},t;let n=ic(this.name,this.settings),r=1-Math.exp(-Math.max(0,a)*12);for(let i of Object.keys(xn))this.mix[i]+=(n[i]-this.mix[i])*r;return oc(t,this.mix)}},ps=e=>!!e&&typeof e=="object"&&!Array.isArray(e);function ri(e){if(!ps(e))throw new TypeError("expressions: expected an object");let t={};for(let[a,n]of Object.entries(e)){if(a==="neutral"||!Object.hasOwn(ir,a))continue;if(!ps(n))throw new TypeError(`expressions.${a}: expected an object`);let r={},i=n.mouthOpen;if(i!==void 0){if(typeof i!="number"||!Number.isFinite(i)||i<0||i>1)throw new RangeError(`expressions.${a}.mouthOpen: expected 0\u20131`);r.mouthOpen=i}t[a]=r}return t}function sc(e={},t={}){let a={};for(let n of new Set([...Object.keys(e),...Object.keys(t)]))a[n]={...e[n],...t[n]};return a}var cs=["ball","low","crease","lash"],Nr=new Map,Dr=new Map;async function qr(e){return Dr.has(e)||Dr.set(e,fetch(e).then(t=>{if(!t.ok)throw new Error(`failed to load ${e}`);return t.json()})),Dr.get(e)}function jr(e){if(Nr.has(e))return Nr.get(e);let t=new Promise((a,n)=>{let r=new Image;r.onload=()=>a(r),r.onerror=()=>n(new Error(`failed to load ${e}`)),r.src=e});return Nr.set(e,t),t}function ks(e,t){let a=document.createElement("canvas");a.width=e.width,a.height=e.height;let n=a.getContext("2d");n.drawImage(e,0,0);let r=n.getImageData(0,0,a.width,a.height).data,i=new Uint8Array(a.width*a.height);for(let o=0;o<i.length;o++)i[o]=r[o*4+t];return i}var Aa=e=>ks(e,3);function lc(e,[t,a,n,r]){let i=document.createElement("canvas");return i.width=n,i.height=r,i.getContext("2d").drawImage(e,t,a,n,r,0,0,n,r),i}function pc(e,t){let[a,n]=e.t.pivot,r=e.dir,i=e.pts,o=(v,c,m)=>{let b=Math.min(1,Math.max(0,(m-v)/(c-v)));return b*b*(3-2*b)},l=Math.cos(e.phi[0]),d=Math.sin(e.phi[0]),p=Math.cos(e.phi[1]),h=Math.sin(e.phi[1]),u=t.rest,f=t.pos;for(let v=0;v<u.length;v+=2){let c=u[v]-a,m=u[v+1]-n,b=c*r[0]+m*r[1],g=i[0][0]+c*l-m*d,s=i[0][1]+c*d+m*l,y=c-r[0]*e.L1,w=m-r[1]*e.L1,x=i[1][0]+y*p-w*h,S=i[1][1]+y*h+w*p,$=o(e.L1*.55,e.L1*1.35,b);f[v]=g+(x-g)*$,f[v+1]=s+(S-s)*$}}async function cc(e,t){if(!t.assets&&t.assetsBase===void 0)throw new Error("createMeshAvatar requires assets or assetsBase.");let a=t.rig,n=vp(a),{IMG:r,EYES:i,baseWeights:o,deformBase:l,eyePartY:d,eyePartAlpha:p,handWeights:h,handFrame:u,deformHand:f,TASSELS:v}=n,{Renderer:c,buildGrid:m}=Op(n,a),{Physics:b}=Fp(n,a),{Cloth:g}=Np(n,a),s=a.cloth??[],{createSprites:y}=Dp(n,a),w=(t.assetsBase??"").replace(/\/?$/,"/"),x=(C,F)=>{if(t.assets){if(!t.assets[C])throw new Error(`Missing project asset: ${C}`);return t.assets[C]}return`${w}${C}${F===void 0?"":`?b=${F}`}`},S=await qr(x("layers.json")),$=[s.length?"base_cloth":"base",...a.hand?["hand"]:[],...v.map(C=>C.name),...s.map(C=>`cloth_${C.name}`),...[0,1].flatMap(C=>cs.map(F=>`eye${C}_${F}`)),"hairmask"],G=Object.fromEntries(await Promise.all($.map(async C=>[C,await jr(x(`${C}.png`,S.build))])));s.length&&(G.base=G.base_cloth);let se=ks(G.hairmask,0),B=(C,F)=>se[Math.min(r.h-1,Math.max(0,Math.round(F)))*r.w+Math.min(r.w-1,Math.max(0,Math.round(C)))]/255,te=new c(e,{padTop:t.padTop??a.view.padTop,padSide:t.padSide??a.view.padSide,fit:t.fit}),L={base:[0,0,r.w,r.h],...S.layers},W=new g,Y=C=>{let F=`cloth_${C.name}`,ae=m(L[F],a.mesh.clothCell??8,Aa(G[F]),G[F].width);W.attach(C.name,ae),te.addLayer(F,G[F],ae)};s.filter(C=>C.behind).forEach(Y);let I=m(L.base,a.mesh.baseCell,Aa(G.base),G.base.width,a.mesh.fine),X=[];for(let C=0;C<I.rest.length/2;C++){let F=I.rest[C*2],ae=I.rest[C*2+1];X.push(o(F,ae,B(F,ae)))}te.addLayer("base",G.base,I,{face:!0});let V=[];i.forEach((C,F)=>{for(let ae of cs){let re=`eye${F}_${ae}`,pe=m(L[re],ae==="ball"?a.mesh.eyeBallCell:a.mesh.eyeCell,Aa(G[re]),G[re].width),fe=[];for(let xe=0;xe<pe.rest.length/2;xe++)fe.push(o(pe.rest[xe*2],pe.rest[xe*2+1],0));let ye=te.addLayer(re,G[re],pe,{eyeBall:ae==="ball"?F:void 0});V.push({e:C,eye:F,part:ae,mesh:pe,W:fe,layer:ye})}});let A=null;try{{let C=await qr(x("sprites/sprites.json")),F=Object.fromEntries(await Promise.all(Object.keys(C.layers).map(async ae=>[ae,await jr(x(`sprites/${ae}.png`,C.build))])));A=y(te,C,F,m,Aa)}}catch(C){console.warn("eye / mouth sprites not loaded:",C)}s.filter(C=>!C.behind).forEach(Y);let P=null;try{let C=await qr(x("overlays/overlays.json")),F=Object.fromEntries(await Promise.all(C.overlays.map(async ae=>[ae.name,await jr(x(`overlays/${ae.file}`))])));P=Hp(te,C,F,m,Aa,o,a.mesh.spriteCell,r.w,r.h,lc)}catch(C){t.assets?.["overlays/overlays.json"]&&console.warn("overlay layers not loaded:",C)}let N=v.map(C=>{let F=m(L[C.name],a.mesh.tasselCell,Aa(G[C.name]),G[C.name].width);return te.addLayer(C.name,G[C.name],F)}),H=a.hand?m(L.hand,a.mesh.handCell,Aa(G.hand),G.hand.width):{rest:[],pos:[]},E=[];for(let C=0;C<H.rest.length/2;C++)E.push(h(H.rest[C*2],H.rest[C*2+1]));a.hand&&te.addLayer("hand",G.hand,H);let Z=new b,J=new Zr(a.view.gazeCenter??[a.head.cx,a.head.cy],!!a.legs,a.arms?a:null);t.lipSync!==void 0&&J.setLipSync(t.lipSync);let K=new Set;J.onMotion=C=>{for(let F of K)F(C)};let ne={},le=1,ge={},D={},T=new Kr(t.expressions===void 0?void 0:ri(t.expressions)),O=!0,z=[0,0];function R(C){let F={...J.update(C)};for(let[pe,fe]of Object.entries(ne)){let ye=le*(ge[pe]??1);F[pe]=ye===1?fe:(F[pe]??0)+(fe-(F[pe]??0))*ye}J.lipOpen!==null&&(F.mouthOpen=J.P.mouthOpen,(!t.preserveMouthForm||ne.mouthForm===void 0)&&(F.mouthForm=J.P.mouthForm));let ae=T.apply(F,C),re=O?ae:F;return D=re,re}function j(C){let F=R(C),ae=Z.step(F,C),re=I.pos,pe=I.rest;for(let ie=0;ie<X.length;ie++)l(pe[ie*2],pe[ie*2+1],X[ie],F,ae,z),re[ie*2]=z[0],re[ie*2+1]=z[1];let fe=(ie,he)=>A?.eyesDrawn[he]?1:ie;for(let ie of V){let he=fe(ie.eye===0?F.eyeROpen:F.eyeLOpen,ie.eye),Me=ie.eye===0?F.eyeSmile:F.eyeSmileL??F.eyeSmile;ie.layer.alpha=p(ie.part,he,Me);let ke=ie.mesh.rest,Ne=ie.mesh.pos;for(let De=0;De<ie.W.length;De++){let $e=ke[De*2],nt=ke[De*2+1];l($e,d(ie.e,ie.part,$e,nt,he,Me),ie.W[De],F,ae,z),Ne[De*2]=z[0],Ne[De*2+1]=z[1]}}let ye=A?.update(F,ae,C,qp(T.name,J.mode==="manual"?null:J.expr));if(ye)for(let ie of V)ye.eyes[ie.eye]&&(ie.layer.alpha=0);P?.update(F,ae,l,z);let xe=H.pos,ve=H.rest,Xe=u(F);for(let ie=0;ie<E.length;ie++)f(ve[ie*2],ve[ie*2+1],E[ie],F,Xe,z),xe[ie*2]=z[0],xe[ie*2+1]=z[1];Z.chains.forEach((ie,he)=>pc(ie,N[he].mesh)),s.length&&(W.step(F,C,ae),W.deform());let Le=a.view.irisTravel??7;te.draw({angleX:F.angleX,angleY:F.angleY,angleZ:F.angleZ,eyes:[fe(F.eyeROpen,0),F.eyeSmile,F.gazeX*Le,-F.gazeY*Le*.6,fe(F.eyeLOpen,1),F.eyeSmileL??F.eyeSmile,F.gazeX*Le*.85,-F.gazeY*Le*.6],mouthOpen:ye?.mouthDrawn?0:F.mouthOpen,mouthForm:F.mouthForm,cheek:F.blush,showMesh:!1,originalAlpha:0,joints:[]})}let M=0,k=performance.now(),U=!1,Q=C=>{let F=Math.min(.05,(C-k)/1e3);k=C,j(F),M=requestAnimationFrame(Q)};return t.manual||(M=requestAnimationFrame(Q)),{motions:[...Object.entries(ai).map(([C,F])=>({id:C,label:F.label,idle:!1})),...Object.entries(ni).map(([C,F])=>({id:C,label:F.label,idle:!0}))],setParameters(C,F=1,ae={}){ne={...C},le=Math.min(1,Math.max(0,Number(F)||0)),ge=Object.fromEntries(Object.entries(ae??{}).map(([re,pe])=>[re,Math.min(1,Math.max(0,Number(pe)||0))]))},getParameters(){return{...D}},setVoiceLevel(C){J.setVoiceLevel(C)},setLipSync(C){J.setLipSync(C)},setSpeaking(C){J.setSpeaking(C)},setEmotion(C,F){J.setEmotion(C,F)},setExpression(C,{parameters:F=!0}={}){T.set(C),O=F},setOverlays(C){P?.set(C)},getExpression(){return{name:T.name,active:T.active}},setTalkGain(C){J.talkGain=Math.max(0,Number(C)||0)},play(C){J.hasMotion(C)&&J.playMotion(C)},speakKana(C,F){J.speakKana(String(C??""),F)},holdMouth(C){J.holdMouth(C)},stopLipSync(){J.stopLipSync()},getLipSyncState(){return J.getLipSyncState()},setAutoIdle(C){J.autoIdle=!!C},setLighting(C){te.setLighting(C)},getLightingStats(){return{...te.lightingStats}},setAutoMotion(C){J.autoMotion=!!C},setSwayGain(C){Z.gain=C,W.gain=C},setClothTuning(C,F){W.setTuning(C,F)},onMotion(C){return K.add(C),()=>K.delete(C)},advance(C,F=60){if(!U)if(C===0)j(0);else for(let ae=0;ae<Math.round(C*F);ae++)j(1/F)},advanceParameters(C){U||R(C)},destroy(){U||(U=!0,cancelAnimationFrame(M),K.clear(),te.destroy())}}}var Ad=Object.keys(ir);async function dc(e,t){return cc(e,{...t,rig:ei(t.rig)})}function or(e){if(!e||typeof e!="object"||Array.isArray(e))throw new Error("avatar.json: expected an object");let t=e,a=[];t.format!=="mesh-avatar"&&a.push('avatar.json.format: expected "mesh-avatar"'),t.version!==1&&a.push(`avatar.json.version: unsupported version ${JSON.stringify(t.version)??"missing"} (expected 1)`),(typeof t.name!="string"||!t.name.trim())&&a.push("avatar.json.name: expected a non-empty string");let n={format:"mesh-avatar",version:1,name:t.name};for(let r of["author","license","thumbnail","source"])t[r]!==void 0&&(typeof t[r]!="string"?a.push(`avatar.json.${r}: expected a string`):n[r]=t[r]);if(t.studio!==void 0){let r=t.studio;!r||typeof r!="object"||Array.isArray(r)||!("version"in r)||typeof r.version!="string"||!r.version.trim()?a.push("avatar.json.studio.version: expected a non-empty string"):n.studio={version:r.version}}if(t.lipSync!==void 0)try{n.lipSync=ti(t.lipSync)}catch(r){a.push(`avatar.json.lipSync: ${r instanceof Error?r.message:String(r)}`)}if(t.expressions!==void 0)try{n.expressions=ri(t.expressions)}catch(r){a.push(`avatar.json.expressions: ${r instanceof Error?r.message:String(r)}`)}if(a.length)throw new Error(a.join(`
`));return n}function gc(e){return or({format:"mesh-avatar",version:1,name:e})}var ar=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Ea=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(a=>typeof a=="number"&&Number.isFinite(a)),Hr=(e,t)=>Object.hasOwn(e,t);function uc(e){let t=[];function a(v,c=!0){if(!Hr(e,v)){c&&t.push(`${v}: missing file`);return}let m=e[v];if(!(m instanceof Uint8Array)){t.push(`${v}: JSON bytes are required`);return}let b;try{b=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(m))}catch{t.push(`${v}: invalid UTF-8 JSON`);return}if(!ar(b)){t.push(`${v}: expected an object`);return}return b}function n(v,c,m=!0){return v.version===1||m&&v.version===void 0?!0:(t.push(`${c}.version: unsupported version ${JSON.stringify(v.version)??"missing"} (expected 1)`),!1)}function r(v){if(!Hr(e,v)){t.push(`${v}: missing file`);return}let c=e[v],m=c instanceof Uint8Array?c.byteLength:c?.size;(!Number.isSafeInteger(m)||m<=0)&&t.push(`${v}: expected a non-empty file`)}function i(v,c,m,b){if(!ar(v)){t.push(`${c}.layers: expected a layer rectangle map`);return}for(let[g,s]of Object.entries(v)){let y=`${c}.layers.${g}`;if(!/^[A-Za-z0-9_-]+$/.test(g)){t.push(`${y}: expected a safe layer name (letters, digits, hyphens or underscores)`);continue}!Ea(s,4)||!s.every(Number.isInteger)||s[0]<0||s[1]<0||s[2]<=0||s[3]<=0?t.push(`${y}: expected [x, y, width, height] with non-negative integer origins and positive integer dimensions`):b&&(s[0]+s[2]>b[0]||s[1]+s[3]>b[1])&&t.push(`${y}: rectangle must stay inside the image`),r(`${m}/${g}.png`)}return v}function o(v,c){(typeof v.build!="string"||!v.build.trim())&&t.push(`${c}.build: expected a non-empty string`)}let l=a("avatar.json",!1);if(l)try{or(l)}catch(v){t.push(v.message)}let d=a("rig.json"),p;if(d&&n(d,"rig.json",!1)){let v=hs(d);t.push(...v.map(c=>`rig.json: ${c}`)),v.length||(p=d)}r("built/base.png"),r("built/hairmask.png"),p?.cloth?.length&&r("built/base_cloth.png");let h=a("built/layers.json");if(h&&n(h,"built/layers.json")){o(h,"built/layers.json");let v;!Ea(h.size,2)||!h.size.every(m=>Number.isInteger(m)&&m>0)?t.push("built/layers.json.size: expected [width, height] with positive integer dimensions"):(v=h.size,p&&(v[0]!==p.image.width||v[1]!==p.image.height)&&t.push("built/layers.json.size: must match rig.json.image"));let c=i(h.layers,"built/layers.json","built",v);if(p&&c){let m=[...p.eyes.flatMap((b,g)=>["ball","low","crease","lash"].map(s=>`eye${g}_${s}`)),...p.hand?["hand"]:[],...(p.accessories??[]).map(b=>b.name),...(p.cloth??[]).map(b=>`cloth_${b.name}`)];for(let b of m)Hr(c,b)||t.push(`built/layers.json.layers.${b}: missing required layer`)}!Array.isArray(h.eyes)||h.eyes.length!==2?t.push("built/layers.json.eyes: expected two eye curves"):h.eyes.forEach((m,b)=>{let g=`built/layers.json.eyes[${b}]`;if(!ar(m)){t.push(`${g}: expected an object`);return}Ea([m.x0,m.x1],2)&&m.x0<m.x1||t.push(`${g}: expected finite x0 < x1`);for(let s of["top","bot"])Ea(m[s],24)||t.push(`${g}.${s}: expected 24 finite numbers`);if(Ea(m.top,24)&&Ea(m.bot,24)&&m.top.some((s,y)=>s>m.bot[y])&&t.push(`${g}.top: must not exceed bottom curve`),p)for(let s of["x0","x1","top","bot"]){let y=m[s],w=p.eyes[b][s];(Array.isArray(w)?Ea(y,w.length)&&y.every((x,S)=>x===w[S]):y===w)||t.push(`${g}.${s}: must match rig.json.eyes[${b}].${s}`)}})}let u=a("built/sprites/sprites.json",!1);u&&n(u,"built/sprites/sprites.json")&&(o(u,"built/sprites/sprites.json"),i(u.layers,"built/sprites/sprites.json","built/sprites",p?[p.image.width,p.image.height]:void 0));let f=a("built/overlays/overlays.json",!1);if(f&&n(f,"built/overlays/overlays.json"))if(!Array.isArray(f.overlays))t.push("built/overlays/overlays.json.overlays: expected an array");else{let v=new Set;for(let[c,m]of f.overlays.entries()){let b=`built/overlays/overlays.json.overlays[${c}]`;if(!ar(m)||typeof m.name!="string"||!/^[A-Za-z0-9_-]+$/.test(m.name)||typeof m.file!="string"||!/^[A-Za-z0-9_-]+\.png$/.test(m.file)){t.push(`${b}: expected { name, file } with safe names`);continue}v.has(m.name)&&t.push(`${b}.name: duplicate overlay name`),v.add(m.name),r(`built/overlays/${m.file}`)}}return t}var Nt=Uint8Array,Va=Uint16Array,fc=Int32Array,Ss=new Nt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ms=new Nt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),hc=new Nt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),As=function(e,t){for(var a=new Va(31),n=0;n<31;++n)a[n]=t+=1<<e[n-1];for(var r=new fc(a[30]),n=1;n<30;++n)for(var i=a[n];i<a[n+1];++i)r[i]=i-a[n]<<5|n;return{b:a,r}},Es=As(Ss,2),Ts=Es.b,mc=Es.r;Ts[28]=258,mc[258]=28;var Ls=As(Ms,0),bc=Ls.b,Ed=Ls.r,Jr=new Va(32768);for(ze=0;ze<32768;++ze)da=(ze&43690)>>1|(ze&21845)<<1,da=(da&52428)>>2|(da&13107)<<2,da=(da&61680)>>4|(da&3855)<<4,Jr[ze]=((da&65280)>>8|(da&255)<<8)>>1;var da,ze,Mn=(function(e,t,a){for(var n=e.length,r=0,i=new Va(t);r<n;++r)e[r]&&++i[e[r]-1];var o=new Va(t);for(r=1;r<t;++r)o[r]=o[r-1]+i[r-1]<<1;var l;if(a){l=new Va(1<<t);var d=15-t;for(r=0;r<n;++r)if(e[r])for(var p=r<<4|e[r],h=t-e[r],u=o[e[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)l[Jr[u]>>d]=p}else for(l=new Va(n),r=0;r<n;++r)e[r]&&(l[r]=Jr[o[e[r]-1]++]>>15-e[r]);return l}),An=new Nt(288);for(ze=0;ze<144;++ze)An[ze]=8;var ze;for(ze=144;ze<256;++ze)An[ze]=9;var ze;for(ze=256;ze<280;++ze)An[ze]=7;var ze;for(ze=280;ze<288;++ze)An[ze]=8;var ze,_s=new Nt(32);for(ze=0;ze<32;++ze)_s[ze]=5;var ze;var yc=Mn(An,9,1);var vc=Mn(_s,5,1),Yr=function(e){for(var t=e[0],a=1;a<e.length;++a)e[a]>t&&(t=e[a]);return t},Xt=function(e,t,a){var n=t/8|0;return(e[n]|e[n+1]<<8)>>(t&7)&a},Ur=function(e,t){var a=t/8|0;return(e[a]|e[a+1]<<8|e[a+2]<<16)>>(t&7)},xc=function(e){return(e+7)/8|0},ii=function(e,t,a){return(t==null||t<0)&&(t=0),(a==null||a>e.length)&&(a=e.length),new Nt(e.subarray(t,a))},wc=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],It=function(e,t,a){var n=new Error(t||wc[e]);if(n.code=e,Error.captureStackTrace&&Error.captureStackTrace(n,It),!a)throw n;return n},kc=function(e,t,a,n){var r=e.length,i=n?n.length:0;if(!r||t.f&&!t.l)return a||new Nt(0);var o=!a,l=o||t.i!=2,d=t.i;o&&(a=new Nt(r*3));var p=function(O){var z=a.length;if(O>z){var R=new Nt(Math.max(z*2,O));R.set(a),a=R}},h=t.f||0,u=t.p||0,f=t.b||0,v=t.l,c=t.d,m=t.m,b=t.n,g=r*8;do{if(!v){h=Xt(e,u,1);var s=Xt(e,u+1,3);if(u+=3,s)if(s==1)v=yc,c=vc,m=9,b=5;else if(s==2){var y=Xt(e,u,31)+257,w=Xt(e,u+10,15)+4,x=y+Xt(e,u+5,31)+1;u+=14;for(var S=new Nt(x),$=new Nt(19),G=0;G<w;++G)$[hc[G]]=Xt(e,u+G*3,7);u+=w*3;for(var se=Yr($),B=(1<<se)-1,te=Mn($,se,1),G=0;G<x;){var L=te[Xt(e,u,B)];u+=L&15;var W=L>>4;if(W<16)S[G++]=W;else{var Y=0,I=0;for(W==16?(I=3+Xt(e,u,3),u+=2,Y=S[G-1]):W==17?(I=3+Xt(e,u,7),u+=3):W==18&&(I=11+Xt(e,u,127),u+=7);I--;)S[G++]=Y}}var X=S.subarray(0,y),V=S.subarray(y);m=Yr(X),b=Yr(V),v=Mn(X,m,1),c=Mn(V,b,1)}else It(1);else{var W=xc(u)+4,A=e[W-4]|e[W-3]<<8,P=W+A;if(P>r){d&&It(0);break}l&&p(f+A),a.set(e.subarray(W,P),f),t.b=f+=A,t.p=u=P*8,t.f=h;continue}if(u>g){d&&It(0);break}}l&&p(f+131072);for(var N=(1<<m)-1,H=(1<<b)-1,E=u;;E=u){var Y=v[Ur(e,u)&N],Z=Y>>4;if(u+=Y&15,u>g){d&&It(0);break}if(Y||It(2),Z<256)a[f++]=Z;else if(Z==256){E=u,v=null;break}else{var J=Z-254;if(Z>264){var G=Z-257,K=Ss[G];J=Xt(e,u,(1<<K)-1)+Ts[G],u+=K}var ne=c[Ur(e,u)&H],le=ne>>4;ne||It(3),u+=ne&15;var V=bc[le];if(le>3){var K=Ms[le];V+=Ur(e,u)&(1<<K)-1,u+=K}if(u>g){d&&It(0);break}l&&p(f+131072);var ge=f+J;if(f<V){var D=i-V,T=Math.min(V,ge);for(D+f<0&&It(3);f<T;++f)a[f]=n[D+f]}for(;f<ge;++f)a[f]=a[f-V]}}t.l=v,t.p=E,t.b=f,t.f=h,v&&(h=1,t.m=m,t.d=c,t.n=b)}while(!h);return f!=a.length&&o?ii(a,0,f):a.subarray(0,f)};var Sc=new Nt(0);var oa=function(e,t){return e[t]|e[t+1]<<8},Ht=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},Xr=function(e,t){return Ht(e,t)+Ht(e,t+4)*4294967296};function Mc(e,t){return kc(e,{i:2},t&&t.out,t&&t.dictionary)}var Qr=typeof TextDecoder<"u"&&new TextDecoder,Ac=0;try{Qr.decode(Sc,{stream:!0}),Ac=1}catch{}var Ec=function(e){for(var t="",a=0;;){var n=e[a++],r=(n>127)+(n>223)+(n>239);if(a+r>e.length)return{s:t,r:ii(e,a-1)};r?r==3?(n=((n&15)<<18|(e[a++]&63)<<12|(e[a++]&63)<<6|e[a++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):r&1?t+=String.fromCharCode((n&31)<<6|e[a++]&63):t+=String.fromCharCode((n&15)<<12|(e[a++]&63)<<6|e[a++]&63):t+=String.fromCharCode(n)}};function Tc(e,t){if(t){for(var a="",n=0;n<e.length;n+=16384)a+=String.fromCharCode.apply(null,e.subarray(n,n+16384));return a}else{if(Qr)return Qr.decode(e);var r=Ec(e),i=r.s,a=r.r;return a.length&&It(8),i}}var Lc=function(e,t){return t+30+oa(e,t+26)+oa(e,t+28)},_c=function(e,t,a){var n=oa(e,t+28),r=oa(e,t+30),i=Tc(e.subarray(t+46,t+46+n),!(oa(e,t+8)&2048)),o=t+46+n,l=Cc(e,o,r,a,Ht(e,t+20),Ht(e,t+24),Ht(e,t+42)),d=l[0],p=l[1],h=l[2];return[oa(e,t+10),d,p,i,o+r+oa(e,t+32),h]},Cc=function(e,t,a,n,r,i,o){var l=r==4294967295,d=i==4294967295,p=o==4294967295,h=t+a,u=l+d+p;if(n&&u){for(;t+4<h;t+=4+oa(e,t+2))if(oa(e,t)==1)return[l?Xr(e,t+4+8*d):r,d?Xr(e,t+4):i,p?Xr(e,t+4+8*(d+l)):o,1];n<2&&It(13)}return[r,i,o,0]};function Pc(e,t){for(var a={},n=e.length-22;Ht(e,n)!=101010256;--n)(!n||e.length-n>65558)&&It(13);var r=oa(e,n+8);if(!r)return{};var i=Ht(e,n+16),o=Ht(e,n-20)==117853008;if(o){var l=Ht(e,n-12);o=Ht(e,l)==101075792,o&&(r=Ht(e,l+32),i=Ht(e,l+48))}for(var d=t&&t.filter,p=0;p<r;++p){var h=_c(e,i,o),u=h[0],f=h[1],v=h[2],c=h[3],m=h[4],b=h[5],g=Lc(e,b);i=m,(!d||d({name:c,size:f,originalSize:v,compression:u}))&&(u?u==8?a[c]=Mc(e.subarray(g,g+f),{out:new Nt(v)}):It(14,"unknown compression type "+u):a[c]=ii(e,g,g+f))}return a}var ds=200,gs=64*1024*1024,us=new TextDecoder("utf-8",{fatal:!0});function Cs(e){if(!e||e.startsWith("/")||/^[A-Za-z]:/.test(e)||e.includes("\\")||e.includes("\0")||e.split("/").includes(".."))throw new Error(`ZIP entry ${JSON.stringify(e)}: path must be relative, without .. or backslashes`)}function Oc(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),a=(f="(archive)")=>{throw new Error(`ZIP entry ${JSON.stringify(f)}: invalid or truncated ZIP`)},n=f=>f>=0&&f+2<=e.length?t.getUint16(f,!0):a(),r=f=>f>=0&&f+4<=e.length?t.getUint32(f,!0):a(),i=e.length-22;for(;i>=Math.max(0,e.length-65557)&&!(r(i)===101010256&&i+22+n(i+20)===e.length);i--);(i<0||i<e.length-65557)&&a(),(n(i+4)||n(i+6)||n(i+8)!==n(i+10))&&a();let o=n(i+10),l=r(i+16),d=l+r(i+12);d!==i&&a();let p=[],h=new Set,u=l;for(let f=0;f<o;f++){(u+46>d||r(u)!==33639248)&&a();let v=n(u+28),c=u+46+v+n(u+30)+n(u+32);c>d&&a();let m;try{m=us.decode(e.subarray(u+46,u+46+v))}catch{throw new Error("ZIP entry (invalid UTF-8 name): invalid filename")}if(Cs(m),f>=ds)throw new Error(`ZIP entry ${JSON.stringify(m)}: more than ${ds} entries`);if(h.has(m))throw new Error(`ZIP entry ${JSON.stringify(m)}: duplicate entry`);h.add(m);let b=r(u+24),g=r(u+20),s=r(u+42);if(b>gs||g>gs)throw new Error(`ZIP entry ${JSON.stringify(m)}: exceeds 64 MB`);if(n(u+10)!==0)throw new Error(`ZIP entry ${JSON.stringify(m)}: expected stored compression (method 0)`);if(n(u+8)&1)throw new Error(`ZIP entry ${JSON.stringify(m)}: encrypted entries are not supported`);(g!==b||s+30>l||r(s)!==67324752)&&a(m);let y=s+30+n(s+26)+n(s+28);(y+b>l||n(s+8)!==0||n(s+6)!==n(u+8))&&a(m);let w;try{w=us.decode(e.subarray(s+30,s+30+n(s+26)))}catch{a(m)}w!==m&&a(m),p.push({name:m,offset:s,start:y,size:b,central:u}),u=c}return u!==d&&a(),{files:p}}function Fc(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),a=Oc(t),n=Pc(t,{filter:i=>i.name!=="__proto__"}),r=Object.create(null);for(let i of a.files){let o=i.name==="__proto__"?t.slice(i.start,i.start+i.size):n[i.name];if(!(o instanceof Uint8Array)||o.length!==i.size)throw new Error(`ZIP entry ${JSON.stringify(i.name)}: invalid size`);r[i.name]=o}return r}var Rc=e=>JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(e));function Wa(e,t){try{return Rc(e)}catch{throw new Error(`${t}: invalid UTF-8 JSON`)}}function Ps(e,t,a,n){return["layers.json","base.png","hairmask.png",...n?.cloth?.length?["base_cloth.png"]:[],...Object.keys(e?.layers??{}).map(r=>`${r}.png`),...t?["sprites/sprites.json",...Object.keys(t.layers??{}).map(r=>`sprites/${r}.png`)]:[],...a?["overlays/overlays.json",...(Array.isArray(a.overlays)?a.overlays:[]).flatMap(r=>typeof r?.file=="string"?[`overlays/${r.file}`]:[])]:[]]}function Os(e){let t=uc(e);if(t.length)throw new Error(t.join(`
`))}function Fs(e){return!!e&&typeof e=="object"&&"manifest"in e&&"rig"in e&&"assets"in e&&"release"in e}function Gr(e){let t=Fc(e);if(!Object.hasOwn(t,"avatar.json"))throw new Error("avatar.json: missing file in .mavatar archive");Os(t);let a=or(Wa(t["avatar.json"],"avatar.json")),n=ei(Wa(t["rig.json"],"rig.json")),r=t["built/overlays/overlays.json"]?Wa(t["built/overlays/overlays.json"],"built/overlays/overlays.json"):void 0,i=Ps(Wa(t["built/layers.json"],"built/layers.json"),t["built/sprites/sprites.json"]?Wa(t["built/sprites/sprites.json"],"built/sprites/sprites.json"):void 0,r,n),o={},l=[],d=()=>{l.splice(0).forEach(p=>URL.revokeObjectURL(p))};try{for(let p of new Set(i)){let h=URL.createObjectURL(new Blob([new Uint8Array(t[`built/${p}`])],{type:p.endsWith(".json")?"application/json":"image/png"}));l.push(h),o[p]=h}}catch(p){throw d(),p}return{manifest:a,rig:n,assets:o,release:d}}async function zc(e,t={}){if(Fs(e))return e;if(e instanceof Blob)return Gr(await e.arrayBuffer());if(e instanceof ArrayBuffer||e instanceof Uint8Array)return Gr(e);let a=new URL(e,typeof location>"u"?void 0:location.href);if(/\.mavatar$/i.test(a.pathname)){let b=await fetch(a);if(!b.ok)throw new Error(`.mavatar: could not load (${b.status})`);return Gr(await b.arrayBuffer())}a.pathname.endsWith("/")||(a.pathname+="/");let n=b=>{let g=new URL(a);return g.pathname+=b.split("/").map(encodeURIComponent).join("/"),t.version!==void 0&&g.searchParams.set("v",String(t.version)),g.href},r={};async function i(b,g=!1){let s=await fetch(n(b));if(g&&(s.status===404||s.ok&&s.headers.get("content-type")?.includes("text/html")))return;if(!s.ok)throw new Error(`${b}: could not load (${s.status})`);let y=new Uint8Array(await s.arrayBuffer());return r[b]=y,Wa(y,b)}let o=t.rigFile??"rig.json";Cs(o);let[l,d,p,h,u]=await Promise.all([i(o),i("built/layers.json"),i("avatar.json",!0),i("built/sprites/sprites.json",!0),i("built/overlays/overlays.json",!0)]);Array.isArray(l?.eyes)&&Array.isArray(d?.eyes)&&(l.eyes=l.eyes.map((b,g)=>{if(!b||typeof b!="object")return b;let s={...b};for(let y of["x0","x1","top","bot"])s[y]===void 0&&(s[y]=d.eyes[g]?.[y]);return s})),r["rig.json"]=new TextEncoder().encode(JSON.stringify(l));let f=Ps(d,h,u,l);for(let b of f)b.endsWith(".png")&&(r[`built/${b}`]={size:1});Os(r);let v=ei(l),c=Object.fromEntries(f.map(b=>[b,n(`built/${b}`)])),m=decodeURIComponent(a.pathname.split("/").filter(Boolean).at(-1)??"Avatar");return{manifest:p===void 0?gc(m):or(p),rig:v,assets:c,release(){}}}async function Rs(e,t,a={}){let n=!Fs(t),r=await zc(t);try{let i=a.lipSync===void 0?r.manifest.lipSync:{...r.manifest.lipSync,...ti(a.lipSync)},o=a.expressions===void 0?r.manifest.expressions:sc(r.manifest.expressions,ri(a.expressions)),l=await dc(e,{...a,...i===void 0?{}:{lipSync:i},...o===void 0?{}:{expressions:o},rig:r.rig,assets:r.assets}),d=l.destroy.bind(l),p=!1;return Object.assign(l,{package:r,destroy(){if(!p){p=!0;try{d()}finally{n&&r.release()}}}})}catch(i){throw n&&r.release(),i}}var oi=Object.freeze(["default","sakura","cyber","moonlight"]),zs=Object.freeze({"grab-nape-squint.webp":"grab_nape","grab-nape.webp":"grab_nape","idle.webp":"idle","idle-2.webp":"idle","idle-3.webp":"idle","hum.webp":"idle","asking.webp":"thinking","writing.webp":"working","typing-bongo.webp":"working","reading.webp":"working","running.webp":"working","searching.webp":"working","delegating.webp":"working","listening.webp":"working","compact.webp":"working","happy.webp":"happy","pat.webp":"happy","puffed.webp":"happy","coaxed.webp":"happy","forgiven.webp":"happy","proud.webp":"happy","surprised.webp":"happy","stretch.webp":"stretch","sulk.webp":"sulk","tired.webp":"sulk","sleeping.webp":"sleeping"}),Bs=Object.freeze({idle:"idle",bored:"idle",writing:"working",coding:"working",working:"working",reading:"working",terminal:"working",searching:"working",browser:"working",delegating:"working",listening:"working",happy:"happy",pat:"happy",puffed:"happy",coaxed:"happy",forgiven:"happy",proud:"happy",praising:"happy",surprised:"happy",stretch:"stretch",sulk:"sulk",tired:"sulk",sleeping:"sleeping",grab_nape:"grab_nape"}),_d=Object.freeze({idle:"open",working:"open",thinking:"open",happy:"smile",stretch:"closed_then_open",sulk:"open",sleeping:"closed",grab_nape:"squint_baked"});function $s(e,{isDragging:t=!1,headpat:a=!1,isPeeking:n=!1,isTyping:r=!1,isWalking:i=!1,hasOverrideSprite:o=!1,overrideSprite:l=""}={}){if(n||i)return null;if(t)return"grab_nape";if(a)return"happy";if(r)return"working";if(o&&l){let p=String(l).toLowerCase();return Object.prototype.hasOwnProperty.call(zs,p)?zs[p]:null}let d=String(e||"idle").toLowerCase();return Object.prototype.hasOwnProperty.call(Bs,d)?Bs[d]:null}function Bc(e){return!Number.isFinite(e)||e<0||e>=.16?1:e<.02?1-e/.02*.85:e<.12?0:.35+(e-.12)/.04*.65}var sr=new Map;async function $c(e){if(sr.has(e))return sr.get(e);let t=fetch(e).then(a=>{if(!a.ok)throw new Error(`Failed to fetch ${e} (${a.status})`);return a.arrayBuffer()}).catch(a=>{throw sr.delete(e),a});return sr.set(e,t),t}function ue(e,t,a){return Math.max(t,Math.min(a,e))}var Gt=Object.freeze({codingBreathPeriodSec:3.8,workingBreathPeriodSec:3.9,thinkingBreathPeriodSec:4.2,eyeScanLinePeriodSec:3.4,nodPeriodSec:5,nodDurationSec:1.1,nodPitchDeg:1.5,nodTiltDeg:1.25});function si(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Ic(e,{activity:t="reading",smoothX:a=0,smoothY:n=0,blinkVal:r=1}={}){let i=String(t||"reading").toLowerCase(),o=i==="thinking"||i==="planning",l=i==="writing"||i==="coding"||i==="working",d=i==="reading"||i==="searching"||i==="browser",p=o?Gt.thinkingBreathPeriodSec:l?Gt.codingBreathPeriodSec:Gt.workingBreathPeriodSec,h=.5+.5*Math.sin(e*Math.PI*2/p),u=Gt.nodPeriodSec,f=Math.floor(e/u),v=e-f*u,c=0;if(v>=.4&&v<=.4+Gt.nodDurationSec){let s=Math.sin((v-.4)/Gt.nodDurationSec*Math.PI);c=s*s}let m=f%2===0?1:-1,b=-Gt.nodPitchDeg*c,g=Gt.nodTiltDeg*c*m;if(l)return{eyeOpen:r,breathPeriodSec:p,breath:h,angleX:ue(a*2.2+Math.sin(e*.42)*.75,-7,7),angleY:ue(-2.4-n*1.1+h*.45+b,-8,4),angleZ:ue(Math.sin(e*.3)*.35+g*.75,-5,5),bodyAngleX:ue(a*.45,-1.5,1.5),bodyAngleZ:ue(Math.sin(e*.25)*.22+g*.12,-1.5,1.5),gazeX:ue(Math.sin(e*.55)*.14+a*.18,-.55,.55),gazeY:ue(-.24-n*.1+Math.cos(e*.45)*.025,-.5,.2),armSwingL:.015*h,armSwingR:.015*h,elbowBendL:.14,elbowBendR:.14};if(o)return{eyeOpen:r,breathPeriodSec:p,breath:h,angleX:ue(-3.8+a*4.2+Math.sin(e*.45)*.8,-10,10),angleY:ue(2.6-n*2.2+h*.7+b*.65,-8,10),angleZ:ue(-4.2+Math.sin(e*.38)*.7+g*.85,-9,9),bodyAngleX:ue(a*1.1+Math.sin(e*.35)*.4,-3,3),bodyAngleZ:ue(Math.sin(e*.35)*.55+g*.25,-3,3),gazeX:ue(-.34+a*.22+Math.sin(e*.45)*.09,-.75,.75),gazeY:ue(.26-n*.16+Math.cos(e*.35)*.05,-.4,.75),armSwingL:.02*h,armSwingR:.02*h,elbowBendL:.08,elbowBendR:.08};if(d){let s=Gt.eyeScanLinePeriodSec,y=Math.floor(e/s),w=(e-y*s)/s,x=w<.8?-.44+si(w/.8)*.88:.44-si((w-.8)/.2)*.88,S=y%3*.06,$=(y+1)%3*.06,G=w>=.8?si((w-.8)/.2):0,se=-.16-(S+($-S)*G);return{eyeOpen:r,breathPeriodSec:p,breath:h,angleX:ue(a*2.6+x*1.6,-8,8),angleY:ue(-1.8-n*1.4+h*.55+b,-8,6),angleZ:ue(Math.sin(e*.32)*.5+g,-6,6),bodyAngleX:ue(a*.8+Math.sin(e*.28)*.35,-2.5,2.5),bodyAngleZ:ue(Math.sin(e*.28)*.4+g*.2,-2.5,2.5),gazeX:ue(x+a*.16,-.75,.75),gazeY:ue(se-n*.1,-.55,.35),armSwingL:.03*h,armSwingR:.03*h,elbowBendL:.12,elbowBendR:.12}}return{eyeOpen:r,breathPeriodSec:p,breath:h,angleX:ue(a*3+Math.sin(e*.42)*1.1,-9,9),angleY:ue(-1.5-n*1.6+h*.6+b,-8,6),angleZ:ue(Math.sin(e*.36)*.55+g,-6,6),bodyAngleX:ue(a*.9+Math.sin(e*.3)*.4,-2.5,2.5),bodyAngleZ:ue(Math.sin(e*.3)*.45+g*.2,-2.5,2.5),gazeX:ue(Math.sin(e*.48)*.16+a*.22,-.65,.65),gazeY:ue(-.14-n*.14,-.5,.35),armSwingL:.03*h,armSwingR:.03*h,elbowBendL:.1,elbowBendR:.1}}function lr(e){if(!e)return;let t=Math.min(2,window.devicePixelRatio||1),a=e.parentElement,n=e.clientWidth||a?.clientWidth||175,r=e.clientHeight||a?.clientHeight||202,i=Math.max(1,Math.round(n*t)),o=Math.max(1,Math.round(r*t));(e.width!==i||e.height!==o)&&(e.width=i,e.height=o)}function Is({canvas:e,grabCanvas:t=null,mavatarBaseUrl:a="/mavatar",resolveMavatarBytes:n=null,initialSkin:r="default",onReady:i=null,onFallback:o=null}={}){let l=e,d=t||(()=>{let K=document.createElement("canvas");return K.className="gp-mavatar-canvas gp-mavatar-grab",K.setAttribute("data-variant","grab_nape"),K.setAttribute("aria-hidden","true"),l&&l.parentElement&&l.parentElement.appendChild(K),K})();d.setAttribute("data-variant","grab_nape");let p=null,h=null,u=oi.includes(r)?r:"default",f="idle",v="reading",c=0,m=!1,b=!1,g=!1,s=null,y=0,w=0,x=0,S=0,$=0,G=0,se=0,B=0,te=0,L=0,W=2.6,Y=-10,I=0;function X(K=performance.now()){return I>K&&f!=="grab_nape"&&f!=="sleeping"&&f!=="stretch"}function V(K){p&&(K==="happy"||X()?p.setExpression("smile"):p.setExpression("neutral"))}function A(){let K=m&&f!=="grab_nape"&&!!p,ne=m&&f==="grab_nape"&&!!h;l&&l.classList.toggle("is-active",K),d&&(l&&l.parentElement&&d.parentElement!==l.parentElement&&l.parentElement.appendChild(d),d.classList.toggle("is-active",ne))}function P(K){if(B=0,b||!m||document.hidden)return;let ne=te?ue((K-te)/1e3,.004,.05):1/60;te=K,L+=ne;let le=1-Math.exp(-ne*8.5);if(S+=(w-S)*le,$+=(x-$)*le,f==="grab_nape"&&h){lr(d);let ie=L,he=Math.sin(ie*4.4),Me=Math.sin(ie*5.8),ke=ue(G/520,-1.25,1.25),Ne=.5+.5*Math.sin(ie*Math.PI*2*.45);h.setExpression("neutral"),h.setParameters({angleX:ue(-ke*14+he*5.5,-24,24),angleY:ue(-5+Math.sin(ie*3.6)*3.2,-12,8),angleZ:ue(-se*.65+he*7.5,-24,24),bodyAngleX:ue(-ke*8.2+he*2.2,-10,10),bodyAngleZ:ue(-se*.58-ke*3+he*5.5,-10,10),gazeX:0,gazeY:0,eyeLOpen:1,eyeROpen:1,eyeSmile:0,eyeSmileL:0,armSwingL:ue(.42+Me*.55-ke*.45,-1,1),armSwingR:ue(.42-Me*.55+ke*.45,-1,1),elbowBendL:ue(.32+.24*Math.sin(ie*5.8),0,1),elbowBendR:ue(.32+.24*Math.cos(ie*5.8),0,1),breath:Ne},1),h.advance(ne,1/ne),B=requestAnimationFrame(P);return}if(!p)return;lr(l);let ge=X(),D=ge?"happy":f;V(D),(D==="idle"||D==="working"||D==="thinking"||D==="sulk"||D==="stretch"&&L-c>=2.05)&&L>=W&&(Y=L,W=L+3.2+(Math.sin(L*12.9898)*.5+.5)*2.4);let O=Bc(L-Y),z=D==="sleeping"?.22:D==="thinking"?1/Gt.thinkingBreathPeriodSec:D==="working"?1/Gt.workingBreathPeriodSec:.31,R=.5+.5*Math.sin(L*Math.PI*2*z),j=0,M=0,k=0,U=0,Q=0,C=0,F=0,ae=1,re=0,pe=0,fe=0,ye=0,xe=0,ve=0,Xe=0,Le=0;if(D==="sleeping")ae=0,j=Math.sin(L*.5)*2,M=-6.5+R*2.6,k=5.5+Math.sin(L*.4)*1.4,Q=1.5;else if(D==="working"||D==="thinking"){let ie=Ic(L,{activity:D==="thinking"?"thinking":v,smoothX:S,smoothY:$,blinkVal:O});ae=ie.eyeOpen,R=ie.breath,j=ie.angleX,M=ie.angleY,k=ie.angleZ,U=ie.bodyAngleX,Q=ie.bodyAngleZ,C=ie.gazeX,F=ie.gazeY,xe=ie.armSwingL,ve=ie.armSwingR,Xe=ie.elbowBendL,Le=ie.elbowBendR}else if(D==="happy")ae=0,re=1,pe=ge?.68:.45,fe=.22,j=ue(Math.sin(L*3.8)*8.5+S*5,-18,18),M=ue(Math.abs(Math.sin(L*4.4))*5.5+R*1.5,-8,15),k=ue(Math.sin(L*3.8)*7.8,-13,13),U=ue(Math.sin(L*3.8)*2.8,-6,6),Q=ue(Math.sin(L*3.8+.3)*3.6,-7,7);else if(D==="stretch"){let ie=Math.max(0,L-c);if(ie<1.85){let he=Math.sin(ie/1.85*Math.PI);ae=0,M=18*he,k=Math.sin(ie*2.1)*4.5*he,U=ue(-5.5*he,-8,8),Q=Math.sin(ie*2.1)*2.8*he,xe=-.55*he,ve=-.55*he,Xe=.15*he,Le=.15*he}else if(ie<2.1){let he=(ie-1.85)/.25;ae=ue(he,0,1),M=R*1.6,k=Math.sin(L*.6)*1.6}else ae=O,M=R*1.6,k=Math.sin(L*.6)*1.6}else D==="sulk"?(ae=O,fe=-.28,ye=-.35,j=ue(Math.sin(L*1.4)*3.5+S*4,-12,12),M=ue(-9.5+R*1.2,-16,4),k=ue(Math.sin(L*2.4)*5,-10,10),Q=ue(Math.sin(L*2.4)*2.2,-5,5),C=ue(Math.sin(L*1.2)*.22+S*.3,-.7,.7),F=-.35):(ae=O,j=ue(S*22+Math.sin(L*.7)*2.8,-28,28),M=ue(-$*15+Math.cos(L*.55)*1.8+R*1.4,-20,20),k=ue(-S*6.5+Math.sin(L*.45)*2,-11,11),U=ue(S*5.5,-8,8),Q=ue(Math.sin(L*.45)*1.8,-5,5),C=ue(S*.95,-1,1),F=ue(-$*.85,-1,1));p.setParameters({angleX:j,angleY:M,angleZ:k,bodyAngleX:U,bodyAngleZ:Q,gazeX:C,gazeY:F,eyeLOpen:ae,eyeROpen:ae,eyeSmile:re,eyeSmileL:re,blush:pe,browY:fe,browAngle:ye,armSwingL:xe,armSwingR:ve,elbowBendL:Xe,elbowBendR:Le,breath:R},1),p.advance(ne,1/ne),B=requestAnimationFrame(P)}function N(){!B&&!b&&m&&!document.hidden&&(p||h)&&(te=0,B=requestAnimationFrame(P))}function H(){B&&(cancelAnimationFrame(B),B=0)}async function E(K,ne,le){let ge=typeof n=="function"?n(ne):null;if(!ge){let T=await $c(le);ge=new Uint8Array(T.slice(0))}if(!ge)throw new Error(`Missing mavatar archive ${ne}`);let D=await Rs(K,ge,{manual:!0});return D.setAutoIdle(!1),D.setAutoMotion(!1),D}async function Z(K){let ne=oi.includes(K)?K:"default";if(p&&h&&ne===u)return!0;let le=++y;u=ne;let ge=a.replace(/\/$/,"");try{lr(l),lr(d);let D=await E(l,ne,`${ge}/${ne}.mavatar`);if(b||le!==y){try{D.destroy()}catch{}return!1}let T=null;try{T=await E(d,`${ne}-grab-nape`,`${ge}/${ne}-grab-nape.mavatar`)}catch{T=null}if(b||le!==y){try{D.destroy()}catch{}try{T?.destroy()}catch{}return!1}if(p)try{p.destroy()}catch{}if(h)try{h.destroy()}catch{}return p=D,h=T,g=!1,V(f),A(),typeof i=="function"&&i(),N(),!0}catch(D){return le===y&&(g=!0,s=String(D?.message||D),typeof o=="function"&&o(D)),!1}}let J=()=>{document.hidden?H():N()};return document.addEventListener("visibilitychange",J),Z(u),{setMode(K,{activity:ne=""}={}){if(ne&&(v=String(ne)),!K){m=!1,A(),H();return}K!==f&&(f=K,c=L,V(K)),m=!0,A(),N()},setActivity(K){K&&(v=String(K))},setSkin(K){let ne=oi.includes(K)?K:"default";ne!==u&&Z(ne)},setPointer(K,ne){w=ue(K,-1,1),x=ue(ne,-1,1)},setDragMotion({vx:K=0,angleDeg:ne=0}={}){G=Number.isFinite(K)?K:0,se=Number.isFinite(ne)?ne:0},triggerPokeShy(K=2800){let ne=Math.max(1200,Number(K)||2800);I=performance.now()+ne,V("happy")},clearPokeShy(){I=0,V(f)},isReadyForMode(K){return g?!1:K==="grab_nape"?!!h:!!p},isReady(){return!!p&&!g},getLastError(){return s},destroy(){if(b=!0,H(),document.removeEventListener("visibilitychange",J),p){try{p.destroy()}catch{}p=null}if(h){try{h.destroy()}catch{}h=null}try{!t&&d.parentElement&&d.remove()}catch{}}}}function Ns({isEnabled:e=()=>!0}={}){let t=null;function a(){if(!e()||typeof window>"u")return null;let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;if(!t)try{t=new i}catch{return null}if(t.state==="suspended")try{t.resume().catch(()=>{})}catch{}return t}function n(i,{type:o="sine",freqStart:l,freqEnd:d,startOffset:p=0,duration:h=.12,peak:u=.055}){let f=i.currentTime+p,v=i.createOscillator(),c=i.createGain();v.type=o,v.frequency.setValueAtTime(l,f),d&&d!==l&&v.frequency.exponentialRampToValueAtTime(Math.max(20,d),f+h),c.gain.setValueAtTime(1e-4,f),c.gain.linearRampToValueAtTime(u,f+Math.min(.02,h*.25)),c.gain.exponentialRampToValueAtTime(1e-4,f+h),v.connect(c),c.connect(i.destination),v.start(f),v.stop(f+h+.015)}function r(i){if(!e())return!1;let o=a();if(!o)return!1;try{return i==="CHIME"?(n(o,{type:"sine",freqStart:1046.5,freqEnd:1174.7,duration:.09,peak:.045}),n(o,{type:"sine",freqStart:1567.98,freqEnd:1567.98,startOffset:.07,duration:.13,peak:.04})):i==="PURR"?(n(o,{type:"triangle",freqStart:120,freqEnd:138,duration:.14,peak:.055}),n(o,{type:"triangle",freqStart:132,freqEnd:112,startOffset:.15,duration:.16,peak:.045})):i==="SPARKLE"?(n(o,{type:"sine",freqStart:1318.5,startOffset:0,duration:.08,peak:.04}),n(o,{type:"sine",freqStart:1661.2,startOffset:.055,duration:.09,peak:.042}),n(o,{type:"sine",freqStart:1975.5,startOffset:.11,duration:.14,peak:.045})):i==="BOING"?(n(o,{type:"sine",freqStart:250,freqEnd:520,duration:.09,peak:.05}),n(o,{type:"sine",freqStart:520,freqEnd:310,startOffset:.08,duration:.1,peak:.035})):i==="ANGRY"&&(n(o,{type:"sawtooth",freqStart:230,freqEnd:170,duration:.08,peak:.03}),n(o,{type:"sawtooth",freqStart:210,freqEnd:145,startOffset:.09,duration:.09,peak:.03})),!0}catch{return!1}}return{play:r,unlock:()=>!!a()}}var Ds={quiet:[75e3,14e4],normal:[35e3,65e3],lively:[18e3,32e3]};function qs(e="normal",t=Math.random){let a=Ds[e]||Ds.normal,[n,r]=a,i=Math.max(0,Math.min(.999999,Number(t())));return Math.round(n+i*(r-n))}function js(e={}){return!(!e||typeof e!="object"||e.isDragging||e.isDropping||e.isSleeping||e.isChatOpen||e.isWaitingReply||e.isApprovalActive||e.isAgentBusy||e.isContextMenuOpen||e.isHiddenByBlacklist||e.isSettingsOpen)}var pr={catgirl:[{pose:"loaf",text:"\u50CF\u5C0F\u9762\u5305\u4E00\u6837\u8DB4\u5728\u8FB9\u4E0A\u966A\u4F60\u5199\u4EE3\u7801\u55B5~"},{pose:"stretch",text:"\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726 \u4E3B\u4EBA\u4E5F\u52A8\u52A8\u80A9\u8180\u5440"},{pose:"drink",text:"\u5428\u5428\u5428\u70AB\u534A\u676F\u6C34\uFF0C\u63D0\u9192\u4E3B\u4EBA\u522B\u4E00\u76F4\u76EF\u7740\u5C4F\u5E55~"},{pose:"yawn",text:"\u54C8\u554A\u2026\u4EE3\u7801\u8DD1\u5F97\u633A\u7A33\u561B\uFF0C\u6211\u5728\u65C1\u8FB9\u772F\u4F1A\u513F\u773C\u775B\u55B5"},{pose:"happy",text:"\u56DB\u8292\u661F\u53D1\u9970\u4E00\u95EA\u4E00\u95EA\u7684\uFF0C\u4ECA\u5929\u624B\u611F\u4E0D\u9519\u5BF9\u5427\u2726"},{pose:"thinking",text:"\u6211\u5728\u6084\u6084\u6570\u4E3B\u4EBA\u4E00\u5171\u6572\u4E86\u591A\u5C11\u6B21\u56DE\u8F66\u952E\u55B5\u2026"}],roast_dev:[{pose:"puffed",text:"\u8FD9\u4E48\u4E45\u6CA1\u52A8\u9759\uFF0C\u4E0D\u4F1A\u5728\u618B\u4E00\u4E2A\u60CA\u5929\u5927\u91CD\u6784\u5427\uFF1F"},{pose:"drink",text:"\u5148\u559D\u53E3\u5496\u5561\u51B7\u9759\u4E0B\uFF0C\u7B49\u4E0B Bug \u81EA\u5DF1\u5C31\u8DD1\u51FA\u6765\u4E86"},{pose:"loaf",text:"\u8DB4\u7740\u56F4\u89C2\u4F60\u5199\u4EE3\u7801\u6BD4\u770B\u756A\u4E0B\u996D\u591A\u4E86\u3002"},{pose:"stretch",text:"\u9888\u690E\u53D1\u51FA\u6297\u8BAE\u8B66\u544A\u5566\uFF0C\u4F38\u4E2A\u61D2\u8170\u518D\u7EE7\u7EED\u5377\uFF01"},{pose:"thinking",text:"\u521A\u624D\u90A3\u6BB5\u903B\u8F91\u6211\u770B\u633A\u987A\u773C\u7684\uFF0C\u53EF\u522B\u624B\u6ED1\u5220\u6389\u4E86\u554A~"},{pose:"proud",text:"\u4ECA\u65E5\u62A5\u9519\u8BA1\u6570\u8FD8\u7B97\u53EF\u63A7\uFF0C\u7EE7\u7EED\u4FDD\u6301\u96F6\u7EA2\u5B57\uFF01"}],gentle_senpai:[{pose:"drink",text:"\u7A0D\u5FAE\u62BF\u4E00\u53E3\u6E29\u6C34\u6B47\u5341\u79D2\u5427\uFF0C\u8282\u594F\u6162\u4E00\u70B9\u4E5F\u6CA1\u5173\u7CFB~"},{pose:"loaf",text:"\u6211\u5C31\u5B89\u9759\u8DB4\u5728\u4E00\u65C1\u5B88\u7740\uFF0C\u9047\u5230\u96BE\u9898\u968F\u65F6\u70B9\u6211\u8BF4\u8BDD\u54E6"},{pose:"stretch",text:"\u4E45\u5750\u5BB9\u6613\u80A9\u9178\u5462\uFF0C\u4E00\u8D77\u62AC\u624B\u4F38\u4E2A\u61D2\u8170\u5427\u2726"},{pose:"happy",text:"\u4E00\u70B9\u70B9\u63A8\u8FDB\u5C31\u5DF2\u7ECF\u5F88\u68D2\u5566\uFF0C\u4E0D\u7528\u6025\u7740\u4E00\u53E3\u5403\u6210\u80D6\u5B50~"},{pose:"yawn",text:"\u773C\u775B\u89C9\u5F97\u5E72\u7684\u8BDD\uFF0C\u8BB0\u5F97\u671B\u4E24\u773C\u7A97\u5916\u653E\u677E\u4E00\u4E0B"}],tsundere:[{pose:"puffed",text:"\u54FC\uFF0C\u6211\u624D\u4E0D\u662F\u4E00\u76F4\u5728\u7B49\u4F60\u5F00\u53E3\u5462\uFF0C\u53EA\u662F\u987A\u4FBF\u8DEF\u8FC7\uFF01"},{pose:"loaf",text:"\u684C\u9762\u4E0A\u8FD9\u5757\u5730\u65B9\u521A\u597D\u88AB\u6211\u5F81\u7528\u6652\u592A\u9633\u4E86\u55B5~"},{pose:"drink",text:"\u5582\u3001\u5582\uFF0C\u518D\u4E0D\u559D\u6C34\u5F85\u4F1A\u5934\u6655\u6211\u53EF\u4E0D\u7BA1\u4F60\u54E6\u2026\u{1F4A7}"},{pose:"coaxed",text:"\u5176\u5B9E\u2026\u4F60\u4E13\u5FC3\u5199\u4EE3\u7801\u7684\u65F6\u5019\u8FD8\u633A\u9760\u8C31\u7684\u561B\u3002"},{pose:"stretch",text:"\u624D\u4E0D\u662F\u65E0\u804A\u5462\uFF0C\u732B\u732B\u505A\u4E2A\u62C9\u4F38\u5F88\u6B63\u5E38\u5427\uFF01"}],genki:[{pose:"happy",text:"\u8036\uFF01\u80FD\u91CF\u6761\u6EE1\u683C\u5F85\u547D\u4E2D\uFF0C\u968F\u65F6\u51C6\u5907\u966A\u4E3B\u4EBA\u51B2\u523A\u2726"},{pose:"stretch",text:"\u4E00\u4E8C\u4E09\u4F38\u61D2\u8170\uFF01\u72B6\u6001\u8D85\u7EDD\u597D\u55B5~"},{pose:"drink",text:"\u5E72\u676F\u65F6\u95F4\uFF01\u70AB\u5B8C\u8FD9\u53E3\u6C34\u7EE7\u7EED\u5237\u7EFF\u6240\u6709\u6D4B\u8BD5\uFF01"},{pose:"proud",text:"\u4ECA\u5929\u4E5F\u662F\u6548\u7387\u62C9\u6EE1\u7684\u4E00\u5929\uFF0C\u68D2\u68D2\u54D2\u2726"},{pose:"loaf",text:"\u4E34\u65F6\u5145\u7535\u8DB4\u4E09\u5341\u79D2\uFF0C\u4E0B\u4E00\u8F6E\u7ACB\u523B\u6EE1\u8840\u590D\u6D3B~"}],concise:[{pose:"drink",text:"\u8865\u6C34\u63D0\u9192\uFF1A\u559D\u53E3\u6C34\u3002"},{pose:"stretch",text:"\u4E45\u5750\u63D0\u793A\uFF1A\u6D3B\u52A8\u4E00\u4E0B\u80A9\u9888\u3002"},{pose:"loaf",text:"\u5F85\u547D\u4E2D\uFF0C\u6709\u9700\u8981\u968F\u65F6\u70B9\u51FB\u5BF9\u8BDD\u3002"},{pose:"happy",text:"\u5F53\u524D\u72B6\u6001\u6B63\u5E38\uFF0C\u7EE7\u7EED\u4FDD\u6301\u8282\u594F\u2726"},{pose:"idle",text:"\u96F7\u8FBE\u5F85\u547D\uFF0C\u968F\u65F6\u54CD\u5E94\u6307\u4EE4\u3002"}]};function Hs(e,t={},a=Math.random){let n=Array.isArray(e)&&e.length?e:pr.catgirl,r=t?.lastLine||"",i=t?.lastPose||"",o=n.filter(p=>p.text!==r&&p.pose!==i);o.length||(o=n.filter(p=>p.text!==r)),o.length||(o=n.filter(p=>p.pose!==i)),o.length||(o=n);let l=Math.max(0,Math.min(.999999,Number(a()))),d=o[Math.floor(l*o.length)];return{text:d.text,pose:d.pose}}var cr="1.0.0-6ea54558";function Nc(e){if(!(e>0)||!Number.isFinite(e))return"\u5373\u5C06\u5237\u65B0";let t=Math.max(1,Math.round(e/1e3)),a=Math.floor(t/86400),n=Math.floor(t%86400/3600),r=Math.floor(t%3600/60);return a?a+"d"+n+"h":n?n+"h"+r+"m":Math.max(1,r)+"m"}function Dc(e,t){try{let J=function(){let _=E?.settings?.skin||"default",ee=Z.syncAccent(_);l.style.setProperty("--pet-accent",ee.accent),d.style.setProperty("--pet-accent",ee.accent)},k=function(){try{let ee=String(window.location?.pathname||"").match(/\/c\/([a-zA-Z0-9_-]{8,96})/);if(ee)return ee[1];let we=String(window.location?.hash||"").match(/\/c\/([a-zA-Z0-9_-]{8,96})/);if(we)return we[1]}catch{}return""},Q=function(_=!1){let ee=k();ee&&(_||ee!==U)&&(U=ee,it({type:"meterRefresh",conversationId:ee}))},Xe=function(_){if(!_)return!1;if(xe.has(_))return!0;let ee=new Image,Se=()=>{xe.add(_),n()&&Ee(!0)};return ee.onload=()=>{typeof ee.decode=="function"?ee.decode().then(Se,Se):Se()},ee.onerror=()=>{xe.add(_)},ee.src=_,!1},it=function(_){try{typeof window.__geminiPetCmd=="function"&&window.__geminiPetCmd(JSON.stringify(_))}catch{}},pi=function(){try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(_=>{_!==l&&(_.removeAttribute("data-gp-live"),_.remove())})}catch{}},Ja=function(_=Date.now()){return!!(Z.isWaiting()||Zt&&_<ua)},ci=function(_,ee,Se=6500){Dt&&(clearTimeout(Dt),Dt=null),Zt=_||"",Ca=ee||"",ua=Zt?Date.now()+Se:0,Zt&&(Dt=setTimeout(()=>{if(Dt=null,!n()){Tt();return}Date.now()>=ua-30&&(Zt="",Ca="",ua=0,Ee(!0))},Se+40)),Ee(!0)},ur=function(){Vt&&(clearTimeout(Vt),Vt=null),Ke&&(clearTimeout(Ke),Ke=null)},vt=function(_,ee,Se=3600,we=""){if(!n()){Tt();return}ur();let _e=Math.max(600,Number(Se)||3600);mt=_,Ka=ee,_a=we,bt=Date.now()+_e,Ee(!0),Vt=setTimeout(()=>{if(Vt=null,!n()){Tt();return}Date.now()>=bt-30&&(mt="",Ka="",_a="",bt=0,Ee(!0))},_e+40)},di=function(_=!0){let ee=Date.now();Kt&&(clearTimeout(Kt),Kt=null),wa=ee+500,_&&pe.triggerPokeShy(2800),Ee(!0),Kt=setTimeout(()=>{Kt=null,wa=0,n()&&Ee(!0)},520)},Ys=function(){let _=Date.now();if(Qt=_,je.play("PURR"),ur(),di(!0),bt>_&&(mt==="dizzy"||mt==="redhot")||Be&&Be.getShakeScore()>=5){Be&&Be.setShakeScore(0),bt=0,vt("coaxed","\u54FC\u2026\u5495\u565C\u565C\u2026\u624D\u4E0D\u662F\u56E0\u4E3A\u88AB\u987A\u6BDB\u624D\u539F\u8C05\u4F60\u55B5\uFF01",3400,"\u2665"),it({type:"headpat"});return}if(E?.main?.status==="error"){bt=0,vt("forgiven","\u597D\u561B\u2026\u770B\u5728\u4E3B\u4EBA\u6478\u5934\u54C4\u6211\u7684\u4EFD\u4E0A\uFF0C\u5C31\u4E0D\u8DDF\u62A5\u9519\u8BA1\u8F83\u5566\u55B5~",3200,"\u2665"),it({type:"headpat"});return}He=_+2800,Ee(!0),Ke=setTimeout(()=>{Ke=null,n()&&Ee(!0)},2850),it({type:"headpat"}),E?.chatOnline&&E?.settings?.ambientAiEnabled!==!1&&it({type:"ambientPoke",kind:"pat"})},mr=function(){if(!n()){Tt();return}let _=Date.now();if(Qt=_,E?.settings?.typingSync===!1||E?.settings?.staticFocusMode)return;let ee=_<En;En=_+2200,Ra&&clearTimeout(Ra),Ra=setTimeout(()=>{Ra=null,n()&&Date.now()>=En-20&&Ee(!0)},2250),!ee&&!Be?.isDragging()&&Ee(!0),hr.notifyInput(),fa=fa.filter(we=>_-we<1500),fa.push(_);let Se=E?.main?.status||"idle";Be.isDragging()||He>_||Ja(_)||Se!=="idle"&&Se!=="bored"||(fa.length>=9?(mt!=="happy"||_>bt-500)&&vt("happy","\u54C7\uFF01\u4E3B\u4EBA\u6253\u5B57\u624B\u901F\u597D\u50CF\u95EA\u7535\u5440\u2726",2400,"\u2726"):!Je&&mt!=="dizzy"&&mt!=="redhot"&&(mt!=="listening"||_>bt-400)&&vt("listening","\u55EF\u55EF\uFF0C\u8BA4\u771F\u542C\u4E3B\u4EBA\u6572\u6307\u4EE4\u4E2D\u55B5\uFF5E",2e3,"\u266A"))},Us=function(_){if(!_)return!1;if(l.parentElement!==_){try{getComputedStyle(_).position==="static"&&(_.style.position="relative")}catch{}_.appendChild(l),la=_}try{C.attachToAnchor(_)}catch{}let ee=fn(_);if(Jt!==ee){if(Jt)try{Jt.removeEventListener("input",mr,!0)}catch{}Jt=ee,Jt.addEventListener("input",mr,!0)}return!0},Xs=function(_="render"){if(!n())return Tt(),!1;pi();let ee=Qa.probe(_);if(ee&&la&&!C.el.isConnected)try{C.attachToAnchor(la)}catch{}return ee&&Q(!1),ee},Gs=function(_){let Se=(_==="loaf"?-2:-8)+gt;l.style.right=Math.round(rt)+"px",l.style.bottom="calc(100% + "+Math.round(Se)+"px)"},gi=function(){let _=Number(E?.settings?.quotaThreshold??5);return Number.isFinite(_)?Math.max(1,Math.min(50,Math.round(_))):5},br=function(_){if(!_||!Array.isArray(_.groups)||!_.groups.length)return ea;dr=_;let ee=String(_?.speed?.model||E?.main?.modelName||""),Se=/claude|anthropic|sonnet|opus|haiku|gpt/i.test(ee),we=_.groups.find(Pt=>{let ta=((Pt.id||"")+" "+(Pt.name||"")).toLowerCase();return Se?/3p|claude|anthropic|gpt/.test(ta):/gemini/.test(ta)})||_.groups[0];if(!we)return ea;let _e=Pt=>{if(!Pt||Pt.available===!1||Pt.disabled)return null;if(Pt.expired)return 1;let ta=typeof Pt.remaining=="number"?Pt.remaining:Pt.remainingFraction;return typeof ta=="number"&&Number.isFinite(ta)&&ta>=0&&ta<=1?ta:null},lt=we.windows?.["5h"]||we.fiveHour,ft=we.windows?.weekly||we.weekly,ht=_e(lt),Ct=_e(ft),Ye=[];ht!==null&&Ye.push("5h "+Math.round(ht*100)+"%"),Ct!==null&&Ye.push("\u5468 "+Math.round(Ct*100)+"%");let Lt=we.name||we.id||"\u5F53\u524D\u6A21\u578B",ma=Ye.length?Lt+" \xB7 "+Ye.join(" \xB7 "):Lt,Ba=null,Bt=null,We=null;ht!==null&&(Ct===null||ht<=Ct)?(Ba="5h\u989D\u5EA6",Bt=ht,We=lt):Ct!==null&&(Ba="\u5468\u989D\u5EA6",Bt=Ct,We=ft);let ot=gi(),xt=Bt!==null&&Bt<ot/100,ba=Bt!==null?Bt*100:100,Yt=ba<1&&ba>0?ba.toFixed(1):String(Math.round(ba)),vr=We?.resetAt?Math.max(0,Date.parse(We.resetAt)-Date.now()):0,Te=Nc(vr);ea={groupName:Lt,fivePct:ht!==null?Math.round(ht*100):null,weekPct:Ct!==null?Math.round(Ct*100):null,minFrac:Bt,isLow:xt,summaryText:ma,alertText:xt?"\u26A0 "+Lt+" "+Ba+"\u4EC5\u5269 "+Yt+"%\uFF08"+Te+"\u540E\u5237\u65B0\uFF09\uFF0C\u5FEB\u6CA1\u7535\u5566\u55B5\u{1F50B}":""};let tt=E?.settings?.quotaAlert!==!1,At=Date.now();return xt&&tt&&(!gr||At-li>3e5)&&(li=At,vt("tired",ea.alertText,7e3,"\u{1F50B}"),it({type:"quotaAlert",message:ea.alertText})),gr=xt,Ya()&&ha&&ha.ensureSettingsMounted(),ea},Ee=function(_){if(!(!Xs()||!E))try{let ee=E.settings||{},Se=ee.displayMode!=="desktop";if(l.setAttribute("data-hidden",Se?"0":"1"),!Se)return;let we=Date.now(),_e=E.main||{},lt=E.subagents||[],ft=Array.isArray(E.pendingConfirmations)?E.pendingConfirmations:[],ht=ft.find(oe=>oe.kind==="approval"),Ct=E.ambientBubble&&(!E.ambientBubble.expiresAt||we<E.ambientBubble.expiresAt)?E.ambientBubble:null,Ye=we<He,Lt=we<bt&&mt,ma=Ja(we),Ba=we<Pa,Bt=ma||_e.active&&_e.status!=="idle"&&_e.status!=="bored"&&_e.status!=="sleeping";E.compactEvent&&E.compactEvent.id&&E.compactEvent.id!==D&&(D=E.compactEvent.id,ee.compactNotify!==!1&&!Be.isDragging()&&!Bt&&vt("compact",E.compactEvent.summary||"\u4E0A\u4E0B\u6587\u5DF2\u81EA\u52A8\u538B\u7F29\u7626\u8EAB",3e3,""));let We=Ct&&!ht&&!Z.isOpen()&&!ma&&!Bt?Ct:null;if(We&&We.id!==ge){if(ge=We.id,ur(),bt=0,He=0,ee.soundEnabled!==!1){let de=We.mood;je.play(de==="redhot"||de==="puffed"?"ANGRY":de==="pat"||de==="coaxed"?"PURR":de==="celebrating"?"SPARKLE":"CHIME")}let oe=Math.max(1200,(We.expiresAt||we+8500)-we);T&&clearTimeout(T),T=setTimeout(()=>{!le&&n()&&Ee(!0)},oe+120)}let ot=Be.isDragging(),xt=Be.isDragMoved(),ba=Be.getShakeScore(),Yt=_e.status||"idle",vr=!Ae||Yt==="error"||Yt==="waiting_approval"||Yt==="celebrating"||Yt==="praising";if(Yt!==Ae){if(vr||we-et>=me)Ae=Yt,et=we,ut&&(clearTimeout(ut),ut=null);else if(!ut){let oe=Math.max(40,me-(we-et)+10);ut=setTimeout(()=>{ut=null,n()&&Ee(!0)},oe)}}let Te=Ae||Yt,tt=_e.actionText||"\u5F85\u673A\u4E2D";typeof tt=="string"&&tt.includes("Gemini \u5A18\u5DF2\u4E0A\u7EBF")?Ce?tt="\u6B63\u5728\u5F85\u673A\uFF0C\u968F\u65F6\u53EB\u6211\u55B5~":Ce=!0:(_e.active||Yt&&Yt!=="idle")&&(Ce=!0);let At="";ot&&xt?ba>=9?(Te="redhot",tt="\u54C8\u2014\u2014\uFF01\uFF08\u70B8\u6BDB\uFF09\u522B\u518D\u7529\u6211\u5566\u8981\u6320\u4F60\u55B5\uFF01\uFF01",At="\u{1F4A2}"):ba>=5?(Te="dizzy",tt="\u55B5\u545C\u545C\u2026\u5929\u65CB\u5730\u8F6C\u6210\u87BA\u65CB\u661F\u4E91\u4E86 >_<",At="\u{1F4AB}"):(Te="grab_nape",tt="\u545C\u54C7\u54C7\u522B\u62CE\u4EBA\u5BB6\u540E\u9888\u76AE\u561B >_<",At="\u{1F4A6}"):ht?(Te="waiting_approval",tt=ht.summary||_e.actionText||"\u6709\u540E\u53F0\u5BF9\u8BDD\u6B63\u5728\u7B49 Allow/Reject \u786E\u8BA4\u55B5\uFF01",At="\u23F3"):ma?Z.isWaiting()?(Te="thinking",tt="\u8BA4\u771F\u601D\u8003\u56DE\u590D\u4E2D\u2026",At="\u{1F4AD}"):(Te=Zt,tt=Ca||"\u2026",At="\u2726"):Ye?(Te="pat",tt=Je==="loaf"?"\u8DB4\u7740\u88AB\u4E3B\u4EBA\u547C\u565C\u547C\u565C\u2026\u6696\u547C\u547C\u7684\u55B5\uFF5E":"\u547C\u565C\u565C\u2026\u518D\u591A\u6478\u4E24\u4E0B\u55B5\uFF5E",At="\u2665"):_e.status==="praising"&&(!Lt||mt==="loaf")?(Te="praising",tt=_e.praiseLine||_e.actionText||"\u8F9B\u82E6\u5566~ \u8FD9\u5757\u4EA4\u63A5\u5F97\u5F88\u6F02\u4EAE\uFF01",At="\u2665"):Lt?(Te=mt,tt=Ka||Ci[mt]||tt,At=_a||""):gt>28?(Te="floating",tt="\u60AC\u505C\u5728\u534A\u7A7A\u5077\u770B\u4E3B\u4EBA\u5199\u5B57~\uFF08\u62D6\u4E0B\u53BB\u6216\u70B9\u5F52\u4F4D\u843D\u4E0B\uFF09"):Je==="float"?(Te="floating",tt=Bt?"\u53CD\u91CD\u529B\u60AC\u6D6E\u76EF\u7740\u5E72\u6D3B\u4E2D\uFF1A"+(_e.actionText||"\u5DE5\u4F5C"):"\u53CD\u2014\u2014\u91CD\u2014\u2014\u529B\u2014\u2014\u55B5\uFF5E\uFF08\u6B63\u5728\u7A7A\u4E2D\u7FFB\u8EAB\uFF09"):Je==="loaf"?(Te="loaf",tt=Bt?"\u8DB4\u5728\u8F93\u5165\u6846\u4E0A\u76D1\u5DE5\u4E2D\uFF1A"+(_e.actionText||"\u5DE5\u4F5C"):"\u8212\u8212\u670D\u670D\u8DB4\u5728\u8F93\u5165\u6846\u7BEE\u5B50\u4E0A\u6652\u592A\u9633\u55B5\uFF5E"):We?(Te=We.mood||"happy",tt=We.text||tt,At=We.mood==="celebrating"?"\u2726":We.mood==="oops"?"\u{1F4A6}":""):Qe!==0&&!Bt&&(Te="terminal",tt=Qe>0?"\u6E9C\u8FBE\u6E9C\u8FBE\u2026\u5411\u53F3\u5DE1\u903B\u8FB9\u6846\u55B5\uFF5E":"\u54D2\u54D2\u54D2\u2026\u5728\u8F93\u5165\u6846\u4E0A\u6563\u6B65\u5DE1\u903B\u4E2D\uFF5E"),Gs(Te);let Pt=E.sentinel?.context,ta=Number(Pt?.lastCompactionAt||0),nn=Rn(Pt);Pt?.state==="AMNESIA_WINDOW"&&nn&&nn!==Ne&&(ke=ta,Ne=nn,nt=!1,Ze&&clearTimeout(Ze),Ze=setTimeout(()=>{Ze=null,nt=!0,$e=nn;try{window.sessionStorage?.setItem("gp_seen_compaction_key",nn)}catch{}n()&&Ee(!0)},Oi));let wi={dismissedCompactionAt:De,dismissedCompactionKey:$e,amnesiaUiExpired:nt},xr=zn(E,wi).digest+"|"+(Me?"1":"0"),Ks=ft.map(oe=>`${oe.id}:${oe.remindCount||0}:${oe.canQuickAction}:${oe.elapsedSec||0}`),rn=O.sync(_e,{hovered:le}),ki=JSON.stringify({h:Ye,pk:Te,dl:tt,fx:At,b:ct,m:_e,s:lt,d:ee.displayMode,p:ee.praiseMode,sk:ee.skin||"default",ha:ee.headAccessory||"auto",pp:ee.pixelProps===!0,mp:Je,dr:ot&&xt,lf:gt>28,wl:Qe,lb:Ba,pj:wa>we,fl:sa,ap:q,pc:Ks,cpo:Z.isOpen(),ab:We?We.id:"",cb:rn.visible?`${rn.turnId}:${rn.text}`:"",cw:Z.isWaiting(),am:Zt,au:ua>we,sn:xr,qc:!!ee.quickChatPill});if(!_&&ki===Oa)return;Oa=ki;let Si=!1;for(let oe of ft){let de=dt.get(oe.id);(de===void 0||(oe.remindCount||0)>de)&&(Si=!0),dt.set(oe.id,oe.remindCount||0)}if(Si&&ee.alertSound!==!1&&je.play("CHIME"),xr!==he){he=xr;let oe=Fi({surface:"composer",state:E,badgeOpts:wi})+Ri({surface:"composer",state:E,expanded:Me});oe?(N.style.display="",N.innerHTML=oe,N.querySelectorAll("[data-gp-amnesia-close]").forEach(de=>{de.addEventListener("mousedown",ce=>ce.stopPropagation()),de.addEventListener("click",ce=>{if(ce.stopPropagation(),De=ke||Number(E?.sentinel?.context?.lastCompactionAt||0)||1,$e=Ne||Rn(E?.sentinel?.context),$e)try{window.sessionStorage?.setItem("gp_seen_compaction_key",$e)}catch{}Ee(!0)})}),N.querySelectorAll("[data-gp-anchor-copy]").forEach(de=>{de.addEventListener("mousedown",ce=>ce.stopPropagation()),de.addEventListener("click",ce=>{ce.stopPropagation();let Pe=de.getAttribute("data-gp-anchor-copy")||"";Pe&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(Pe).catch(()=>{})})}),N.querySelectorAll("[data-gp-sentinel-copy]").forEach(de=>{de.addEventListener("mousedown",ce=>ce.stopPropagation()),de.addEventListener("click",ce=>{ce.stopPropagation();let Pe=de.getAttribute("data-gp-sentinel-copy")||"";Pe&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(Pe).catch(()=>{})})}),N.querySelectorAll("[data-gp-sentinel-snooze]").forEach(de=>{de.addEventListener("mousedown",ce=>ce.stopPropagation()),de.addEventListener("click",ce=>{ce.stopPropagation(),it({type:"sentinelSnooze",durationMs:9e4})})}),N.querySelectorAll("[data-gp-duty-toggle]").forEach(de=>{de.addEventListener("mousedown",ce=>ce.stopPropagation()),de.addEventListener("click",ce=>{ce.stopPropagation(),Me=!Me,Ee(!0)})}),N.querySelectorAll("[data-gp-duty-ack]").forEach(de=>{de.addEventListener("mousedown",ce=>ce.stopPropagation()),de.addEventListener("click",ce=>{ce.stopPropagation(),Me=!1,it({type:"dutyAck"})})})):(N.style.display="none",N.innerHTML="")}let Mi=Vo(ft);if(Mi!==ie)ie=Mi,Go(ft,we,Wt),ft.length?(H.style.display="",H.innerHTML=Zo({surface:"composer",items:ft,maxVisible:4,guardState:Wt,nowMs:we}),setTimeout(()=>{n()&&H.querySelectorAll(".gp-card-act.allow.is-cooling").forEach(oe=>oe.classList.remove("is-cooling"))},hn+20),H.querySelectorAll("[data-gpc-del]").forEach(oe=>{oe.addEventListener("mousedown",de=>de.stopPropagation()),oe.addEventListener("click",de=>{de.stopPropagation();let ce=oe.getAttribute("data-gpc-del");ce&&it({type:"confirmationDismiss",id:ce})})}),H.querySelectorAll("[data-gpc-focus]").forEach(oe=>{oe.addEventListener("mousedown",de=>de.stopPropagation()),oe.addEventListener("click",de=>{de.stopPropagation();let ce=oe.getAttribute("data-gpc-focus");ce&&(oe.disabled=!0,it({type:"confirmationFocus",id:ce}),setTimeout(()=>{n()&&oe.isConnected&&(oe.disabled=!1)},1200))})}),H.querySelectorAll("[data-gpc-act]").forEach(oe=>{oe.addEventListener("mousedown",de=>de.stopPropagation()),oe.addEventListener("click",de=>{de.stopPropagation();let ce=oe.getAttribute("data-gpc-id"),Pe=oe.getAttribute("data-gpc-act");if(ce&&Pe){let Pn=oe.closest(".gp-card")?.getAttribute("data-risk")||"low",On=Wo({confId:ce,decision:Pe,riskLevel:Pn,nowMs:Date.now(),state:Wt});if(!On.allowed){if(On.reason==="needs_arm"){let Ma=oe.textContent;oe.classList.add("is-armed"),oe.textContent="\u518D\u70B9\u786E\u8BA4";let dn=new Promise(_i=>{let il=setTimeout(()=>{Oe.delete(ce),_i("")},1500);Oe.set(ce,ol=>{clearTimeout(il),Oe.delete(ce),_i(ol||"")})});Ge.set(ce,dn),it({type:"confirmationChallenge",id:ce,decision:Pe}),setTimeout(()=>{n()&&Date.now()>(Wt.armedUntil.get(ce)||0)&&(Ge.delete(ce),be.delete(ce),Oe.delete(ce),oe.disabled||(oe.classList.remove("is-armed"),oe.textContent=Ma))},Zn+30)}return}oe.disabled=!0,(async()=>{let Ma={type:"confirmationAction",id:ce,decision:Pe};if(Pn==="high"&&Pe==="allow"){let dn=be.get(ce)||"";!dn&&Ge.has(ce)&&(dn=await Ge.get(ce)),Ge.delete(ce),be.delete(ce),Oe.delete(ce),Ma.confirmNonce=dn||""}it(Ma)})(),setTimeout(()=>{n()&&oe.isConnected&&oe.disabled&&(oe.disabled=!1)},5e3)}})}),H.querySelectorAll("[data-gpc-card]").forEach(oe=>{oe.addEventListener("click",de=>{de.stopPropagation();let ce=oe.getAttribute("data-gpc-card");ce&&it({type:"confirmationFocus",id:ce})})}),H.querySelector("[data-gpc-clear]")?.addEventListener("click",oe=>{oe.stopPropagation(),it({type:"confirmationDismissAll"})})):(H.style.display="none",H.innerHTML="");else if(ft.length>0)for(let oe of ft){let de=H.querySelectorAll("[data-gpc-card]");for(let ce of de)if(ce.getAttribute("data-gpc-card")===oe.id){let Pe=ce.querySelector(".gp-card-time"),Ot=(oe.elapsedSec||0)+"s";Pe&&Pe.textContent!==Ot&&(Pe.textContent=Ot);break}}let wt=Be.getActiveSkin();Be.syncRigSkin(!1),P.style.display=ee.pixelProps===!0?"":"none";let ya=Te==="pat"?"pat.webp":Tr[Te]||"idle.webp";if(!Ye&&!ot&&!Lt&&!ma&&_e.status==="celebrating"&&lt.length>0&&Te==="celebrating")ya="proud.webp";else if(!Ye&&!ot&&!Lt&&!ma&&Qe!==0)ya=q%2===0?"running.webp":"happy.webp";else if(!Ye&&!ot&&!Lt&&!ma&&!Je&&(Te==="idle"||Te==="bored")){let oe=q%16;Te==="bored"?ya=oe===6||oe===7||oe===14||oe===15?"yawn.webp":"hum.webp":ya=oe===5||oe===6?"idle-2.webp":oe===11||oe===12?"idle-3.webp":oe===15?"yawn.webp":"idle.webp"}let wr=!1,Ai=!1,kr={"compact.webp":"reading.webp","grab-nape.webp":"grab-nape-squint.webp"},on=kr[ya]||ya,_n=(oe=>{let de=kr[oe]||oe;if(wt!=="default"){let ce="skins/"+wt+"/";if(r[ce+de])return r[ce+de];if(de==="edge_left_peek.webp"&&r[ce+"edge_right_peek.webp"])return wr=!0,r[ce+"edge_right_peek.webp"];if(de==="mini.webp"&&r[ce+"reading.webp"])return r[ce+"reading.webp"];if(r[de])return Ai=!0,r[de];if(r[ce+"idle.webp"])return r[ce+"idle.webp"]}return r[de]?r[de]:de==="edge_left_peek.webp"&&r["edge_right_peek.webp"]?(wr=!0,r["edge_right_peek.webp"]):de==="mini.webp"?r["reading.webp"]||r["idle.webp"]||"":r["idle.webp"]||Be.resolveSprite(de)})(ya),$a=_e.status==="praising"&&!ot&&!Ye,kt=["gp-main"];ot&&xt?kt.push("gp-dragged"):Te==="dizzy"||Te==="redhot"?kt.push("gp-dizzy"):Te==="loaf"?kt.push("gp-loaf"):Te==="floating"?kt.push("gp-floating"):Qe!==0?kt.push("gp-walking"):$a?kt.push("gp-praising"):(Ye||Te==="celebrating"||Te==="happy"||Te==="coaxed")&&kt.push("gp-happy"),Ba&&kt.push("gp-land"),sa!==wr&&kt.push("gp-flip-left");let Js='<svg class="gp-pat-hand" viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><path d="M8 16 C8 10 13 6 19 6 C25 6 29 10 29 15 C29 20 25 23 18 23 C12 23 8 20 8 16 Z" fill="#ffe8dc" stroke="#7c3aed" stroke-width="2"/><path d="M13 13 L13 18 M18 12 L18 18 M23 13 L23 18" stroke="#f472b6" stroke-width="1.8" stroke-linecap="round"/></svg>',Qs=lt.length?lt.slice(0,4).map((oe,de)=>{let ce=oe.status==="praised"||$a&&!oe.active,Pe=ce?"happy.webp":Tr[oe.status]||"thinking.webp",Ot=kr[Pe]||Pe,Pn=wt!=="default"?r["skins/"+wt+"/"+Ot]||r["skins/"+wt+"/idle.webp"]||r[Ot]||"":r[Ot]||r["idle.webp"]||"",On=(oe.role?oe.role+": ":"")+(oe.actionText||""),Ma=de===0&&We?.subagentLine?We.subagentLine:"";return'<div class="gp-chibi-wrap" title="'+Fe(On)+'">'+(Ma?'<div class="gp-chibi-say">'+Fe(Ma)+"</div>":"")+'<div class="gp-chibi-tip">'+Fe(oe.actionText||oe.role)+'</div><div class="gp-chibi '+(ce?"gp-praised":"")+'" style="animation-delay:'+(de*.2).toFixed(2)+'s">'+(ce?Js+'<span class="gp-sub-heart">\u2665</span>':"")+'<img src="'+Pn+'" alt="sub" /></div></div>'}).join(""):"",sn=!ot&&!Ye&&!Lt&&rn.visible,Cn=!ot&&!Ye&&!Lt&&_e.status==="waiting_approval",Sr=!!(We&&!ot&&!Ye&&!Lt&&!Cn&&!sn);Z.syncContext(E);let el=!Z.isOpen()&&(ot&&xt||Ye||Lt||$a||sn||Cn||Sr),Mr=$a&&!ot&&!Ye&&!Lt?_e.praiseLine||"\u8F9B\u82E6\u5566\uFF5E\u6478\u6478\u5934\u5938\u5956\u55B5\u2726":Cn?_e.actionText||"\u23F3 \u6709\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85 Allow/Reject \u5BA1\u6279\u786E\u8BA4\u55B5\uFF01":sn?rn.text:Sr?We.text:Ye&&E?.memory?.quip&&Math.random()<.35?E.memory.quip:tt,tl=!sn&&typeof Mr=="string"&&Mr.indexOf("\u{1F4CA}")>=0?"token":Cn||Te==="tired"||Te==="redhot"||Te==="dizzy"||_e.status==="error"?"warn":Ye||$a||sn||Te==="pat"||Te==="coaxed"||Te==="praising"||Te==="happy"?"praise":"soft";if(el){J();let oe=d.style.display==="none",de=Fn(Mr);d.style.display="",d.setAttribute("data-mood",tl),p.getAttribute("data-raw-msg")!==de&&(p.setAttribute("data-raw-msg",de),p.innerHTML=ro(de,{escHtml:Fe}),p.title=de);let ce=Sr&&Array.isArray(We?.chips)?We.chips:[];ce.length?(ne.style.display="",ne.innerHTML=ce.map(Pe=>'<button type="button" class="gp-chip" data-amb-id="'+Fe(We.id)+'" data-amb-label="'+Fe(Pe.label)+'" data-amb-intent="'+Fe(Pe.intent||Pe.label)+'">'+Fe(Pe.label)+"</button>").join(""),ne.querySelectorAll(".gp-chip").forEach(Pe=>{Pe.addEventListener("mousedown",Ot=>{Ot.stopPropagation()}),Pe.addEventListener("click",Ot=>{Ot.stopPropagation(),je.unlock(),je.play("CHIME"),Pe.disabled=!0,it({type:"ambientChip",utteranceId:Pe.getAttribute("data-amb-id")||"",chipLabel:Pe.getAttribute("data-amb-label")||"",chipIntent:Pe.getAttribute("data-amb-intent")||""})})})):(ne.style.display="none",ne.innerHTML=""),oe&&(d.style.animation="none",d.offsetWidth,d.style.animation="")}else d.style.display="none",ne.style.display="none",ne.innerHTML="";let Ei=JSON.stringify({subs:lt,isPraising:$a,subSay:We?.subagentLine||"",skin:wt});Ei!==Le&&(Le=Ei,lt.length?(u.style.display="",u.innerHTML=Qs):(u.style.display="none",u.innerHTML=""));let Ar=!ee.staticFocusMode&&ee.typingSync!==!1&&we<En&&!(ot&&xt)&&!Ye&&Qe===0,ln=$s(Te,{isDragging:ot&&xt&&ba<5,headpat:Ye,isTyping:Ar,isWalking:Qe!==0,hasOverrideSprite:!!on,overrideSprite:on});pe.setSkin(wt),!(ot&&xt)&&c.style.display!==""&&(c.style.display="");let Ti=wt+":"+on;if(Ti!==ye){let oe=ye.split(":")[1]||"";ye=Ti,c.src=_n;let de=ce=>ce==="idle.webp"||ce==="idle-2.webp"||ce==="idle-3.webp";!(ot&&xt)&&oe&&!(de(oe)&&de(on))&&(c.classList.remove("gp-state-settle"),requestAnimationFrame(()=>{n()&&!Be.isDragging()&&c.classList.add("gp-state-settle")}))}c.classList.toggle("gp-sprite-fallback",Ai);let al=!!_n&&(c.complete&&c.naturalWidth>0&&c.src===_n||Xe(_n));ln&&pe.isReadyForMode(ln)&&(ve=ln);let Ia=!ln&&!al&&ve&&pe.isReadyForMode(ve)?ve:ln,Li=Ar?"coding":on==="thinking.webp"?"thinking":Te;Ia==="stretch"&&kt.push("gp-stretch");let Er=!!(ot&&xt||Ia==="grab_nape"),pn=Xi(Li,{isDragging:Er,isTyping:Ar,isWalking:Qe!==0,headpat:Ye}),cn=Er||Qe!==0||Ye,va=pn==="coding"&&!cn;Tn=va;let nl=!!Ia&&!va&&pe.isReadyForMode(Ia);pe.setMode(va?null:Ia,{activity:Li}),M.update({mode:va?"none":pn,skin:wt,instantHide:cn,staticFocus:!!ee.staticFocusMode}),ae.update({setting:ee.headAccessory||"auto",status:_e.status||"idle",skin:wt,instantHide:cn||va}),pn==="thinking"&&!cn?(kt.push("gp-thinking"),ee.staticFocusMode&&kt.push("gp-static")):(Ia==="working"||pn!=="none"&&pn!=="thinking")&&kt.push("gp-focus-calm"),va&&kt.push("gp-has-bongo-sheet"),j.classList.toggle("is-active",va),j.classList.toggle("is-static",!!ee.staticFocusMode),fr.sync({el:j,skin:wt,staticFocus:!!ee.staticFocusMode||cn}),hr.syncCodingActive(va&&!ee.staticFocusMode),wa>we&&!Er&&kt.push("gp-poke-jelly"),nl&&kt.push("gp-has-mavatar"),f.className=kt.join(" ");let Sa=oe=>(wt!=="default"?r["skins/"+wt+"/"+oe]:r[oe])||"",Hc=zi(Sa),Na=Bi(Te,{headpat:Ye,dragging:ot&&xt,overrideSprite:ya}),rl=!1;if(ot&&xt||(v.style.display=gt>12?"none":"",v.style.transform="",v.style.opacity="",Y.style.display!=="none"&&(Y.style.display="none")),rl){c.style.display!=="none"&&(c.style.display="none"),m.style.display!==""&&(m.style.display=""),S!==wt&&(S=wt,b.src=Sa("live-tail.webp"),g.src=Sa("live-ear-l.webp"),s.src=Sa("live-ear-r.webp"),x.src=Sa("live-bangs.webp"),$="",G="");let oe=se&&Na.expr==="idle"?"blink":Na.expr,de=oe==="idle",ce=wt+":"+(de?"live-body.webp":"live-body-blank.webp");ce!==$&&($=ce,y.src=Sa(de?"live-body.webp":"live-body-blank.webp"));let Pe=de?"":Ni(oe),Ot=wt+":"+Pe;Ot!==G&&(G=Ot,Pe?(w.src=Sa(Pe),w.style.display="",x.style.display=""):(w.style.display="none",x.style.display="none")),m.setAttribute("data-expr",oe),m.setAttribute("data-ear",Na.earMode),m.setAttribute("data-tail",Na.tailMode),m.style.transform=Math.abs(Na.headTiltDeg)>.05?"rotate("+Na.headTiltDeg.toFixed(1)+"deg)":""}else m.style.display!=="none"&&(m.style.display="none");At?(K.style.display="",K.textContent=At):K.style.display="none",ot&&xt||(f.style.transform="",f.style.transformOrigin=""),Fa++,ka=null}catch(ee){throw ka=String(ee&&ee.stack?ee.stack:ee),ee}},ui=function(){if(en&&clearTimeout(en),!n())return;let _=qs(E?.settings?.bubbleActivity||"normal");en=setTimeout(()=>{if(!n()){Tt();return}try{let ee=Date.now(),Se=E?.main||{},we=E?.settings||{};if(we.displayMode==="desktop")return;if(we.staticFocusMode){Qe!==0&&(Qe=0,Ee(!0));return}if(!(!Ja(ee)&&js({isDragging:Be.isDragging(),isDropping:Pa>ee,isSleeping:Se.status==="sleeping",isChatOpen:Z.isOpen(),isWaitingReply:Z.isWaiting(),isApprovalActive:Se.status==="waiting_approval",isAgentBusy:!!(Se.active&&Se.status!=="idle"&&Se.status!=="bored"),isContextMenuOpen:!1,isHiddenByBlacklist:!1,isSettingsOpen:Ya()}))){Se.active&&Qe!==0&&(Qe=0,Ee(!0));return}if(He>ee||ee<bt||gt>28||Je||ee-Qt<1e4)return;if(Math.random()<.25){Qt=ee;let lt=Math.max(40,(la?.clientWidth||500)-96),ft=rt>lt*.65?-1:rt<36?1:Math.random()<.5?-1:1;Qe=ft,sa=ft>0;let ht=Math.round(32+Math.random()*68),Ct=Math.max(18,Math.min(lt,rt+ft*ht)),Ye=rt-Ct;yt&&(clearInterval(yt),yt=null),pt&&(clearTimeout(pt),pt=null),Ee(!0),l.style.transition="transform 1.85s cubic-bezier(0.22, 1, 0.36, 1)",l.style.transform="translate3d("+Ye.toFixed(1)+"px,0,0)",yt=setInterval(()=>{if(!n()||Qe===0||Be.isDragging()){clearInterval(yt),yt=null;return}q++,Ee(!1)},240),pt=setTimeout(()=>{if(pt=null,yt&&(clearInterval(yt),yt=null),!n()){Tt();return}!Be.isDragging()&&Qe!==0&&(rt=Ct,l.classList.add("gp-no-trans"),l.style.transition="",l.style.transform="",l.offsetHeight,l.classList.remove("gp-no-trans")),Qe=0,Ee(!0)},1900)}else{Qt=ee;let lt=we.tonePreset||"catgirl",ft=pr[lt]||pr.catgirl,ht=Hs(ft,st);st={lastLine:ht.text,lastPose:ht.pose},vt(ht.pose||"happy",ht.text,5600,"\u266A")}}finally{ui()}},_)},an=function(){if(n()){Q(!1);try{it({type:"pageTelemetry",...Fr()})}catch{}}},mi=function(){n()&&(B&&clearTimeout(B),B=setTimeout(()=>{B=null,n()&&(!document.hidden&&!Be.isDragging()&&m.style.display!=="none"&&m.getAttribute("data-expr")==="idle"&&(se=!0,Ee(!1),te&&clearTimeout(te),te=setTimeout(()=>{te=null,se=!1,n()&&Ee(!1)},150)),mi())},$i()))},bi=function(){n()&&(L&&clearTimeout(L),L=setTimeout(()=>{if(L=null,!!n()){if(!document.hidden&&!Be.isDragging()&&m.style.display!=="none"&&m.getAttribute("data-ear")==="idle"){let _=Math.random()<.5?"lr-twitch-l":"lr-twitch-r";m.classList.remove("lr-twitch-l","lr-twitch-r"),m.offsetWidth,m.classList.add(_),W&&clearTimeout(W),W=setTimeout(()=>{W=null,m.classList.remove("lr-twitch-l","lr-twitch-r")},360)}bi()}},Ii()))},Tt=function(){if(!yi){yi=!0;try{B&&clearTimeout(B)}catch{}try{te&&clearTimeout(te)}catch{}try{L&&clearTimeout(L)}catch{}try{W&&clearTimeout(W)}catch{}try{en&&clearTimeout(en)}catch{}try{T&&clearTimeout(T)}catch{}try{ut&&clearTimeout(ut)}catch{}try{Vt&&clearTimeout(Vt)}catch{}try{Ke&&clearTimeout(Ke)}catch{}try{zt&&clearTimeout(zt)}catch{}try{Kt&&clearTimeout(Kt)}catch{}try{Dt&&clearTimeout(Dt)}catch{}try{pt&&clearTimeout(pt)}catch{}try{yt&&clearInterval(yt)}catch{}try{clearInterval(Ws)}catch{}try{clearInterval(Vs)}catch{}try{clearInterval(Zs)}catch{}try{window.removeEventListener("focus",hi)}catch{}try{window.removeEventListener("blur",an)}catch{}try{window.removeEventListener("popstate",Ln)}catch{}try{window.removeEventListener("hashchange",Ln)}catch{}try{window.removeEventListener("pointermove",fe)}catch{}try{Ra&&clearTimeout(Ra)}catch{}try{hr.stop()}catch{}try{C.destroy()}catch{}try{Z.destroy()}catch{}try{pe.destroy()}catch{}try{O.dispose()}catch{}try{Qa.destroy()}catch{}try{Ze&&clearTimeout(Ze)}catch{}try{Be.cleanup()}catch{}try{tn&&clearTimeout(tn)}catch{}try{fi.disconnect()}catch{}try{Jt&&Jt.removeEventListener("input",mr,!0)}catch{}try{l.removeAttribute("data-gp-live"),l.remove()}catch{}if(n()){try{document.getElementById(na)?.remove()}catch{}try{document.getElementById(Dn)?.remove()}catch{}try{window.__geminiComposerPetInst===a&&(window.__geminiComposerPetInst=null)}catch{}try{window.__geminiComposerPet?.destroy===Tt&&(window.__geminiComposerPet=null)}catch{}}}};if(window.__geminiComposerPet&&window.__geminiComposerPet.version===cr&&(window.__geminiComposerPet.getDebugState?.()?.dockCount||0)>0)return window.__geminiComposerPet.setState(t),"already-mounted";try{window.__geminiComposerPet?.destroy?.()}catch{}try{document.querySelectorAll("#ag-gemini-pet-dock").forEach(_=>{_.removeAttribute("data-gp-live"),_.remove()}),document.querySelectorAll("[data-gp-meter-live]").forEach(_=>_.remove())}catch{}let a="gp-"+Math.random().toString(36).slice(2)+"-"+Date.now();window.__geminiComposerPetInst=a;let n=()=>window.__geminiComposerPetInst===a,r=e||{},i=[];setTimeout(()=>{try{for(let _ of Object.values(r)){let ee=new Image;ee.src=_,typeof ee.decode=="function"&&ee.decode().catch(()=>{}),i.push(ee)}}catch{}},80);let o=document.getElementById(Dn);o||(o=document.createElement("style"),o.id=Dn,document.head.appendChild(o)),o.textContent=go;let l=document.createElement("div");l.id="ag-gemini-pet-dock",l.setAttribute("data-ag-no-i18n",""),l.setAttribute("data-ag-owned","1"),l.setAttribute("data-gp-live","1"),l.setAttribute("data-gp-inst",a);let d=document.createElement("div");d.className="gp-toast",d.style.display="none",d.innerHTML='<div class="gp-toast-row"><span class="gp-toast-dot"></span><span class="gp-toast-txt"></span></div>';let p=d.querySelector(".gp-toast-txt"),h=document.createElement("div");h.className="gp-stage";let u=document.createElement("div");u.className="gp-chibis",u.style.display="none";let f=document.createElement("div");f.className="gp-main",f.title="\u6309\u4F4F\u62D6\u62FD(\u677E\u624B\u81EA\u7136\u4E0B\u843D \xB7 \u6447\u6643\u4F1A\u6655) \xB7 \u5355\u51FB\u8DA3\u5473\u52A8\u4F5C \xB7 \u53CC\u51FB\u6478\u5934 \xB7 \u53F3\u952E\u5207\u6362\u8DB4\u7740/\u7AD9\u7ACB";let v=document.createElement("div");v.className="gp-shadow";let c=document.createElement("img");c.alt="Gemini \u5A18";let m=document.createElement("div");m.className="lr-stage",m.style.display="none";let b=document.createElement("img");b.className="lr-tail";let g=document.createElement("img");g.className="lr-ear-l";let s=document.createElement("img");s.className="lr-ear-r";let y=document.createElement("img");y.className="lr-body",y.alt="Gemini \u5A18";let w=document.createElement("img");w.className="lr-expr",w.style.display="none";let x=document.createElement("img");x.className="lr-bangs",x.style.display="none",m.appendChild(b),m.appendChild(g),m.appendChild(s),m.appendChild(y),m.appendChild(w),m.appendChild(x);let S="",$="",G="",se=!1,B=null,te=null,L=null,W=null,Y=document.createElement("div");Y.className="gp-rig",Y.style.display="none";let I=document.createElement("img");I.className="gp-rig-tail";let X=document.createElement("img");X.className="gp-rig-legl";let V=document.createElement("img");V.className="gp-rig-legr";let A=document.createElement("img");A.className="gp-rig-body",Y.appendChild(I),Y.appendChild(X),Y.appendChild(V),Y.appendChild(A);let P=Lo({onHop:()=>{je.play("CHIME"),it({type:"interaction",kind:"props"}),vt("happy","\u50CF\u7D20\u5C0F\u4F19\u4F34\u548C\u5C0F\u4ED9\u4EBA\u638C\u4E5F\u5728\u8F93\u5165\u6846\u966A\u7740\u4E3B\u4EBA\u55B5\u2726",2400,"\u2726")}}),N=document.createElement("div");N.className="gp-sentinel-slot",N.style.display="none";let H=document.createElement("div");H.className="gp-stack",H.style.display="none";let E=t,Z=Ho({getState:()=>E,sendCmd:_=>it(_),isAlive:n,ignoreOutsideEls:[d],onOpenChange(_){_?(je.unlock(),J()):Z.isWaiting()||ci("","",0),Ee(!0)},onBeforeSend(){je.unlock(),Qe!==0&&(yt&&(clearInterval(yt),yt=null),pt&&(clearTimeout(pt),pt=null),Qe=0,l.style.transition="",l.style.transform=""),Dt&&(clearTimeout(Dt),Dt=null),Zt="",Ca="",ua=0},onMoodState:(_,ee,Se)=>ci(_,ee,Se),onSound:_=>je.play(_),onRender:_=>Ee(_)}),K=document.createElement("span");K.className="gp-fx",K.style.display="none";let ne=document.createElement("div");ne.className="gp-chips",ne.style.display="none",d.appendChild(ne);let le=!1,ge="",D="",T=null,O=Uo({autoHideMs:7e3,storage:typeof window<"u"?window.sessionStorage:null,onChange:()=>{n()&&Ee(!0)}});d.addEventListener("mouseenter",()=>{le=!0,O.setHover(!0)}),d.addEventListener("mouseleave",()=>{le=!1,O.setHover(!1)}),f.appendChild(v),f.appendChild(c),f.appendChild(m),f.appendChild(Y);let z=document.createElement("canvas");z.className="gp-mavatar-canvas",z.setAttribute("aria-hidden","true");let R=document.createElement("canvas");R.className="gp-mavatar-canvas gp-mavatar-grab",R.setAttribute("data-variant","grab_nape"),R.setAttribute("aria-hidden","true");let j=document.createElement("div");j.className="gp-bongo-sheet",j.setAttribute("aria-hidden","true");let M=Wi({surface:"composer"}),U="",C=co({dock:l,sendCmd:it,esc:Fe,getConversationId:k});f.appendChild(z),f.appendChild(R),f.appendChild(j),f.appendChild(M.el),f.appendChild(K);let F="http://127.0.0.1:47921";for(let _ of Object.values(r)){let ee=String(_||"").match(/^(https?:\/\/127\.0\.0\.1:\d+)\//);if(ee){F=ee[1];break}}let ae=eo({surface:"composer",baseUrl:F+"/sprites",cacheBust:"acc-v2"});f.insertBefore(ae.el,K);let re=_=>{let ee=String(_||"").endsWith("-grab-nape")?"__mavatar/default-grab-nape":"__mavatar/default",Se=r["__mavatar/"+_]||r[ee]||"";if(!Se)return null;let we=atob(Se),_e=new Uint8Array(we.length);for(let lt=0;lt<we.length;lt++)_e[lt]=we.charCodeAt(lt);return _e},pe=Is({canvas:z,grabCanvas:R,mavatarBaseUrl:F+"/mavatar",resolveMavatarBytes:re,initialSkin:t?.settings?.skin||"default",onReady:()=>{n()&&Ee(!0)},onFallback:()=>{n()&&Ee(!0)}}),fe=_=>{if(!n()||!z.isConnected)return;let ee=z.getBoundingClientRect();if(!ee.width||!ee.height)return;let Se=ee.left+ee.width*.5,we=ee.top+ee.height*.42,_e=Math.max(-1,Math.min(1,(_.clientX-Se)/260)),lt=Math.max(-1,Math.min(1,(_.clientY-we)/220));pe.setPointer(_e,lt)};window.addEventListener("pointermove",fe,{passive:!0}),h.appendChild(u),h.appendChild(P),h.appendChild(f),l.appendChild(N),l.appendChild(H),l.appendChild(Z.el),l.appendChild(Z.fabEl),l.appendChild(d),l.appendChild(h);let ye="",xe=new Set,ve="idle",Le="",ie="",he="",Me=!1,ke=0,Ne="",De=0,$e="";try{let _=window.sessionStorage?.getItem("gp_seen_compaction_key")||"";_&&(Ne=_,$e=_)}catch{}let nt=!1,Ze=null,Et=!1;l.addEventListener("mouseenter",()=>{Et=!0,E?.sentinel?.context?.state==="AMNESIA_WINDOW"&&Ee(!1)}),l.addEventListener("mouseleave",()=>{Et=!1,E?.sentinel?.context?.state==="AMNESIA_WINDOW"&&Ee(!1)});let dt=new Map,Wt=Xo(),be=new Map,Oe=new Map,Ge=new Map,je=Ns({isEnabled:()=>E?.settings?.soundEnabled!==!1}),st={lastLine:"",lastPose:""},He=0,Ke=null,ct=!1,rt=54,gt=0,Je="",mt="",Ka="",_a="",bt=0,Vt=null,Zt="",Ca="",ua=0,Dt=null,Qe=0,Pa=0,zt=null,wa=0,Kt=null,Ce=!1,sa=!1,Oa="",Fa=0,ka=null,la=null,Jt=null,fa=[],Qt=Date.now(),q=0,me=600,Ae="",et=0,ut=null,pt=null,yt=null,ea=null,dr=null,gr=!1,li=0,Be=null,En=0,Ra=null,fr=Hi({baseUrl:F+"/sprites",cacheBust:"bongo-v2"}),Tn=!1,hr=Yi({isActive:()=>!!(n()&&E?.settings?.displayMode!=="desktop"&&!E?.settings?.staticFocusMode&&!Be?.isDragging()),onTap:(_,ee,Se)=>{Tn||M.tapPaw(Se),fr.tapForHand(Se)},onRest:()=>{Tn||M.setRest(),fr.rest()},onSpark:_=>{Tn||M.spawnSpark(_)}}),za=null;d.addEventListener("mousedown",_=>{_.stopPropagation(),za={x:_.clientX,y:_.clientY}}),d.addEventListener("click",_=>{if(_.stopPropagation(),Be.isDragging()||E?.main?.status==="waiting_approval")return;if(za&&Math.hypot(_.clientX-za.x,_.clientY-za.y)>=5){za=null;return}if(za=null,O.isActive()&&!E?.subagents?.length&&E?.main?.status==="celebrating"){O.dismiss();return}let ee=String(p.getAttribute("data-raw-msg")||"").trim();Z.isOpen()?Z.close():Z.open({seedLine:ee})}),Be=Oo({dock:l,mainEl:f,mainImgEl:c,liveRigEl:m,shadowEl:v,rigEl:Y,rigTailEl:I,rigLegLEl:X,rigLegREl:V,rigBodyEl:A,toastEl:d,toastTxtEl:p,fxEl:K,sprites:r,getState:()=>E,isAlive:n,getCustomRight:()=>rt,setCustomRight:_=>{rt=_},getCustomLift:()=>gt,setCustomLift:_=>{gt=_},getManualPose:()=>Je,setManualPose:_=>{Je=_},getFlipLeft:()=>sa,setFlipLeft:_=>{sa=_},setWalkingDir:_=>{Qe=_},getCurrentAnchor:()=>la,setLastActivityAt:_=>{Qt=_},getLastMainFile:()=>ye,setLastMainFile:_=>{ye=_},getQuotaInfo:()=>ea,render:_=>Ee(_),setTempReaction:vt,triggerHeadpat:Ys,onSound:_=>je.play(_),onInteraction:(_,ee)=>it({type:"interaction",kind:_,detail:ee}),onAmbientPoke:_=>it({type:"ambientPoke",kind:_}),onPokeEffect:()=>di(!0),onDragMotion:_=>pe.setDragMotion(_),isAiActive:()=>Ja(),onLandBounce:_=>{Ce=!0,je.play("BOING"),zt&&(clearTimeout(zt),zt=null),Pa=Date.now()+_,Ee(!0),zt=setTimeout(()=>{zt=null,Pa=0,n()&&Ee(!0)},_+20)}});let Qa=Yo({findAnchor:un,isConnected:()=>l.isConnected,mountToAnchor:Us,debounceMs:120}),ha=null;ha=Io({getState:()=>E,sendCmd:it,getQuotaThreshold:gi,getQuotaInfo:()=>ea,reEvaluateQuota:()=>{gr=!1,dr&&br(dr)},getManualPose:()=>Je,setManualPose:_=>{Je=_,gt=0},resetPetPosition:()=>{rt=54,gt=0,Je="",mt="",bt=0},onPersonaPreview:_=>{let ee=no(_);vt("happy",ee.text,3400,""),io(f,ee.fx)},render:_=>Ee(_)});let Ws=setInterval(()=>{if(!n()){Tt();return}if((E?.settings||{}).displayMode==="desktop"||Be.isDragging()||Ja()||Z.isOpen()||He>Date.now()||Date.now()<bt||Je)return;((E?.main?.status||"idle")==="idle"||Qe!==0)&&(q++,Ee(!1))},850),en=null;ui();let tn=null,fi=new MutationObserver(()=>{if(!n()){Tt();return}l.isConnected||Qa.scheduleProbe("dom_mutation"),!tn&&(tn=setTimeout(()=>{if(tn=null,!n()){Tt();return}pi(),!l.isConnected&&Qa.probe("dom_mutation")&&Ee(!0),!Be.isDragging()&&Ya()&&ha.ensureSettingsMounted()},120))});fi.observe(document.body,{childList:!0,subtree:!0});async function yr(){let _=await ko();_&&br(_)}let Vs=setInterval(()=>{if(!n()){Tt();return}yr()},15e3);setTimeout(()=>{if(!n()){Tt();return}yr()},1500);let Ln=()=>{n()&&Q(!1)},hi=()=>{n()&&(Q(!0),an())},Zs=setInterval(an,2500);window.addEventListener("focus",hi),window.addEventListener("blur",an),window.addEventListener("popstate",Ln),window.addEventListener("hashchange",Ln),setTimeout(an,600),mi(),bi();let yi=!1,vi=0,xi=0;return window.__geminiComposerPet={version:cr,setState(_){if(!n()){Tt();return}if(Be.isDragging()){E=_;return}E=_,_?.meter&&C.update(_.meter);let ee=Date.now();_?.visionResult?.ts&&_.visionResult.ts!==vi?(vi=_.visionResult.ts,vt("vision",_.visionResult.text,8e3,"\u{1F440}")):_?.energy?.breakDue&&ee-xi>6e5?(xi=ee,vt("pomodoro","\u4E3B\u4EBA\u5DF2\u7ECF\u8FDE\u7EED\u4E13\u6CE8 "+_.energy.workMinutes+" \u5206\u949F\u5566\uFF0C\u8D77\u8EAB\u559D\u53E3\u6C34\u4F38\u4E2A\u61D2\u8170\u55B5\u{1F4A7}",7500,"\u{1F4A7}")):Ee(!1),Ya()&&ha.ensureSettingsMounted()},setPose(_){return Je=_||"",gt=0,Ee(!0),Je},playAction(_){return _==="drink"?vt("drink","\u5428\u5428\u5428\uFF5E\u8865\u6EE1\u80FD\u91CF\u7EE7\u7EED\u5E72\u6D3B\uFF01",3200,"\u{1F4A7}"):_==="stretch"?vt("stretch","\u4F38\u2014\u2014\u61D2\u2014\u2014\u8170\u2014\u2014\u2726",3e3,"\u2726"):_==="dizzy"?vt("dizzy","\u55B5\u545C\u545C\u2026\u6655\u5934\u8F6C\u5411\u4E86 >_<",3600,"\u{1F4AB}"):_==="loaf"?(Je="loaf",gt=0,mt="",bt=0,Ee(!0)):_==="stand"&&(rt=54,Je="",gt=0,mt="",bt=0,Be.setShakeScore(0),l.style.transform="",l.style.transition="",Ee(!0)),!0},mountSettings(){return ha.ensureSettingsMounted()},checkQuota(_){return _?br(_):yr().then(()=>ea)},onChatEvent(_){if(!(!n()||!_||typeof _!="object")){if(_.type==="confirmationChallengeResult"){let ee=String(_.id||""),Se=typeof _.confirmNonce=="string"?_.confirmNonce:"";ee&&Se&&be.set(ee,Se);let we=Oe.get(ee);typeof we=="function"&&we(Se);return}if(_.type==="confirmationActionResult"){if(_.acted){let ee=_.decision==="reject"?_.mode==="composer_reply"?"\u5DF2\u9000\u56DE\u65B9\u6848\uFF0C\u5DF2\u53D1\u9001\u53CD\u9988":"\u5DF2\u62D2\u7EDD\uFF1A\u70B9\u51FB\u4E86\u300C"+(_.label||"\u62D2\u7EDD")+"\u300D":_.mode==="composer_reply"?"\u5DF2\u62CD\u677F\u901A\u8FC7\uFF0C\u5DF2\u5728\u5BF9\u5E94\u4F1A\u8BDD\u81EA\u52A8\u53D1\u9001\u786E\u8BA4\u7EE7\u7EED\u6267\u884C":"\u5DF2\u62CD\u677F\u901A\u8FC7\uFF1A\u70B9\u51FB\u4E86\u300C"+(_.label||"\u786E\u8BA4")+"\u300D";vt("happy",ee,3200)}else{try{let we=String(_.id||"").replace(/"/g,'\\"');H.querySelectorAll('[data-gpc-act][data-gpc-id="'+we+'"]').forEach(_e=>{_e.disabled=!1})}catch{}let Se={editor_not_empty:"\u8BE5\u4F1A\u8BDD\u8F93\u5165\u6846\u6709\u672A\u53D1\u8349\u7A3F\uFF0C\u5DF2\u5207\u8FC7\u53BB\u9632\u8986\u76D6",agent_running:"\u8BE5\u4F1A\u8BDD\u4ECD\u5728\u8FD0\u884C\u4E2D\uFF0C\u5DF2\u5207\u8FC7\u53BB\u67E5\u770B",conv_link_not_found:"\u672A\u5728\u4FA7\u8FB9\u680F\u627E\u5230\u8BE5\u4F1A\u8BDD",switch_timeout:"\u5207\u6362\u4F1A\u8BDD\u8D85\u65F6\uFF0C\u8BF7\u624B\u52A8\u67E5\u770B",needs_feedback:"\u9700\u8981\u8865\u5145\u62D2\u7EDD\u539F\u56E0\uFF0C\u5DF2\u5207\u5230\u8F93\u5165\u6846",submit_not_verified:"\u53D1\u9001\u540E\u672A\u786E\u8BA4\u63D0\u4EA4\u6210\u529F\uFF0C\u5DF2\u5207\u8FC7\u53BB\u4F9B\u4F60\u786E\u8BA4",high_risk_confirmation_required:"\u9AD8\u5371\u64CD\u4F5C\u9700\u4E8C\u6B21\u70B9\u51FB\u786E\u8BA4",approval_context_mismatch:"\u9875\u9762\u4E0A\u7684\u5F85\u5BA1\u6279\u5185\u5BB9\u5DF2\u53D8\u5316\uFF0C\u5DF2\u5207\u8FC7\u53BB\u4F9B\u4F60\u6838\u5BF9",already_in_flight:"\u8BE5\u5BA1\u6279\u6B63\u5728\u5904\u7406\u4E2D\uFF0C\u8BF7\u7A0D\u5019"}[_.reason||_.error]||"\u672A\u547D\u4E2D\u53EF\u70B9\u6309\u94AE\uFF0C\u5DF2\u5207\u5230\u5BF9\u5E94\u4F1A\u8BDD\u4F9B\u4F60\u786E\u8BA4";vt("asking",Se,3600)}return}C.handleEvent(_)||ha?.handleEvent?.(_)||Z.handleEvent(_)}},getTelemetry(){return Fr()},tryClickApproval(_,ee="approval"){return Or(_,ee)},executeConfirmationAction(_,ee="approval",Se={}){return Eo(_,ee,Se)},focusConfirmation(_="plan_review",ee={}){return ee&&ee.sessionId?To(_,ee):Un(_)},getDebugState(){return{version:cr,spriteCount:Object.keys(r).length,dockCount:document.querySelectorAll("#ag-gemini-pet-dock").length,customRightPx:rt,customLiftPx:gt,manualPose:Je,tempMood:mt,shakeScore:Be.getShakeScore(),dragging:Be.isDragging(),renderCount:Fa,lastRenderError:ka,mavatarReady:pe.isReady(),mavatarError:pe.getLastError(),quotaInfo:ea,sentinel:Qa.getSnapshot()}},destroy:Tt},t?.meter&&C.update(t.meter),Q(!0),Ee(!0),Ya()&&ha.ensureSettingsMounted(),"mounted"}catch(a){try{destroySelf()}catch{}return"err:"+String(a&&a.stack?a.stack:a)}}if(typeof window<"u"&&window.__GP_BOOT_STATE__){let e=Dc(window.__GP_BOOT_SPRITES__,window.__GP_BOOT_STATE__);window.__GP_BOOT_RESULT__=e}})();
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
