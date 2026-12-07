/* EduVerse Study Workspace
   A full-screen split view: the paper or notes on one side; Knovo, calculators and a working sheet on the other.
   Open with EV.openWorkspace(path, title). Working is saved on this device and can be saved as a PDF. */
(function(){
"use strict";
var EV=window.EV,LV=window.EVLive;if(!EV)return;
var LSKEY='ev_ws_v1';
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]});}
function $(s,r){return (r||document).querySelector(s);}
function readStore(){try{return JSON.parse(localStorage.getItem(LSKEY)||'{}')||{};}catch(e){return {};}}
function writeStore(o){try{localStorage.setItem(LSKEY,JSON.stringify(o));return true;}catch(e){return false;}}
var BASE=(function(){var s=document.querySelector('script[src$="workspace.js"]');return s&&s.src?s.src.replace(/[^\/]*$/,''):'';})();

var CSS='\
#wsRoot{position:fixed;inset:0;z-index:300;background:var(--void,#030405);color:var(--ivory,#eceee8);display:flex;flex-direction:column;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}\
#wsRoot[hidden]{display:none}\
#wsRoot *{box-sizing:border-box}\
.wsHead{display:flex;align-items:center;gap:10px;padding:8px 12px;border-bottom:1px solid var(--rim2,rgba(255,255,255,.14));background:var(--deck,#0b0e12);flex-wrap:wrap}\
.wsHead .ttl{flex:1;min-width:120px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\
.wsHead .ttl small{display:block;font-weight:500;color:var(--dim,#8b939c);font-size:.72rem}\
.wsSeg{display:flex;border:1px solid var(--rim2,rgba(255,255,255,.14));border-radius:10px;overflow:hidden}\
.wsSeg button{border:0;background:transparent;color:var(--dim,#8b939c);padding:7px 11px;font:inherit;font-size:.78rem;cursor:pointer}\
.wsSeg button.on{background:var(--gold,#f0b429);color:#241a00;font-weight:700}\
.wsB{border:1px solid var(--rim2,rgba(255,255,255,.14));background:var(--deck2,#12171d);color:var(--ivory,#eceee8);border-radius:10px;padding:7px 12px;font:inherit;font-size:.8rem;cursor:pointer}\
.wsB:hover{border-color:var(--gold,#f0b429)}\
.wsB.gold{background:var(--gold,#f0b429);color:#241a00;border-color:var(--gold,#f0b429);font-weight:700}\
.wsB.on{border-color:var(--gold,#f0b429);color:var(--gold,#f0b429)}\
.wsSplit{flex:1;min-height:0;display:flex}\
.wsSplit.stack{flex-direction:column}\
.wsPaper,.wsTools{min-width:0;min-height:0;display:flex;flex-direction:column;overflow:hidden}\
.wsPaper{flex:0 0 56%;background:#1a1d22}\
.wsTools{flex:1 1 0;background:var(--deck,#0b0e12)}\
.wsPaper iframe,.wsPaper .wsMsg{flex:1;width:100%;border:0;background:#2a2d33}\
.wsMsg{display:grid;place-items:center;text-align:center;padding:24px;color:var(--dim,#8b939c)}\
.wsDiv{flex:0 0 12px;background:var(--deck2,#12171d);position:relative;cursor:col-resize;touch-action:none;border-left:1px solid var(--rim2,rgba(255,255,255,.14));border-right:1px solid var(--rim2,rgba(255,255,255,.14))}\
.wsSplit.stack .wsDiv{cursor:row-resize;border:0;border-top:1px solid var(--rim2,rgba(255,255,255,.14));border-bottom:1px solid var(--rim2,rgba(255,255,255,.14))}\
.wsDiv::after{content:"";position:absolute;left:50%;top:50%;width:4px;height:44px;margin:-22px 0 0 -2px;border-radius:3px;background:var(--dim,#8b939c);opacity:.6}\
.wsSplit.stack .wsDiv::after{width:44px;height:4px;margin:-2px 0 0 -22px}\
.wsDiv:hover::after,.wsDiv.drag::after{background:var(--gold,#f0b429);opacity:1}\
.wsSplit.drag iframe{pointer-events:none}\
.wsSplit.focus .wsTools,.wsSplit.focus .wsDiv{display:none}\
.wsSplit.focus .wsPaper{flex:1 1 auto!important}\
.wsTabs{display:flex;gap:4px;padding:6px 8px;border-bottom:1px solid var(--rim2,rgba(255,255,255,.14));overflow-x:auto;flex:none}\
.wsTabs button{border:0;background:transparent;color:var(--dim,#8b939c);padding:7px 12px;border-radius:9px;font:inherit;font-weight:600;font-size:.82rem;white-space:nowrap;cursor:pointer}\
.wsTabs button.on{background:var(--goldsoft,rgba(240,180,41,.13));color:var(--gold,#f0b429)}\
.wsPane{flex:1;min-height:0;display:flex;flex-direction:column}\
.wsPane[hidden]{display:none}\
.wsPane iframe{flex:1;border:0;width:100%;background:#10151f}\
.wsLog{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:10px}\
.wsAsk{display:flex;gap:6px;padding:8px;border-top:1px solid var(--rim2,rgba(255,255,255,.14));flex:none}\
.wsAsk textarea{flex:1;min-width:0;resize:none;height:42px;border:1px solid var(--rim2,rgba(255,255,255,.14));background:var(--deck2,#12171d);color:var(--ivory,#eceee8);border-radius:10px;padding:10px;font:inherit}\
.wsChips{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 8px}\
.wsChips button{border:1px solid var(--rim2,rgba(255,255,255,.14));background:transparent;color:var(--dim,#8b939c);border-radius:999px;padding:5px 11px;font:inherit;font-size:.76rem;cursor:pointer}\
.wsChips button:hover{color:var(--teal,#2fe0cd);border-color:var(--tealline,rgba(47,224,205,.38))}\
.wsTool{display:flex;gap:6px;align-items:center;padding:6px 8px;flex-wrap:wrap;border-bottom:1px solid var(--rim2,rgba(255,255,255,.14));flex:none}\
.wsTool .sw{width:22px;height:22px;border-radius:50%;border:2px solid var(--rim2,rgba(255,255,255,.14));padding:0;cursor:pointer}\
.wsTool .sw.on{border-color:#fff}\
.wsTool .sp{flex:1}\
.wsSheetWrap{flex:1;min-height:0;overflow:auto;background:#2a2d33;padding:10px}\
.wsSheet{position:relative;margin:0 auto;width:100%;max-width:900px;background:#fffefb;box-shadow:0 6px 24px rgba(0,0,0,.45)}\
.wsSheet canvas{display:block;width:100%;height:auto;touch-action:none;cursor:crosshair}\
.wsSheet canvas.move{touch-action:pan-y;cursor:grab}\
.wsNote{font-size:.7rem;color:var(--dim,#8b939c);padding:5px 12px;border-top:1px solid var(--rim2,rgba(255,255,255,.14));flex:none}\
.wsMenu{position:absolute;right:12px;top:54px;z-index:5;background:var(--deck,#0b0e12);border:1px solid var(--rim2,rgba(255,255,255,.14));border-radius:12px;padding:6px;min-width:270px;max-height:60vh;overflow:auto;box-shadow:0 20px 50px rgba(0,0,0,.6)}\
.wsMenu button{display:block;width:100%;text-align:left;border:0;background:transparent;color:inherit;font:inherit;font-size:.82rem;padding:9px 10px;border-radius:8px;cursor:pointer}\
.wsMenu button:hover{background:var(--deck2,#12171d)}\
.wsMenu small{display:block;color:var(--dim,#8b939c)}\
#wsCycle{display:none}\
.wsSplit.tools .wsPaper,.wsSplit.tools .wsDiv{display:none}\
.wsSplit.tools .wsTools{flex:1 1 auto}\
@media (max-width:900px) and (orientation:portrait){.wsSplit{flex-direction:column}.wsDiv{cursor:row-resize;border:0;border-top:1px solid var(--rim2,rgba(255,255,255,.14));border-bottom:1px solid var(--rim2,rgba(255,255,255,.14))}.wsDiv::after{width:44px;height:4px;margin:-2px 0 0 -22px}}\
@media (max-width:900px),(max-height:500px){.wsHead{flex-wrap:nowrap;gap:6px;padding:6px 8px}.wsHead .ttl{min-width:0;font-size:.9rem}.wsHead .ttl small{display:none}.wsSeg{display:none}#wsCycle{display:inline-block}#wsTab{display:none}.wsB{padding:7px 10px}#wsSess .long,#wsClose .long{display:none}.wsNote{display:none}.wsChips{flex-wrap:nowrap;overflow-x:auto;padding-bottom:6px}.wsChips button{white-space:nowrap}.wsTabs{padding:4px 6px}.wsTabs button{padding:6px 10px}}\
@media (max-height:500px){.wsTool{padding:3px 6px}.wsAsk{padding:5px}}\
';

var root=null,S=null;
function build(){
  if(root)return;
  var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  root=document.createElement('div');root.id='wsRoot';root.hidden=true;root.setAttribute('role','dialog');root.setAttribute('aria-label','Study workspace');
  root.innerHTML=
  '<div class="wsHead"><div class="ttl"><span id="wsTitle"></span><small>Study workspace</small></div>'+
  '<div class="wsSeg" role="group" aria-label="Layout"><button data-l="side" class="on">Side by side</button><button data-l="stack">Stacked</button><button data-l="tools">Tools only</button><button data-l="focus">Paper only</button></div>'+
  '<button class="wsB" id="wsCycle" title="Change layout">▤ Layout</button>'+
  '<button class="wsB" id="wsSess">☰<span class="long"> My workspaces ▾</span></button><button class="wsB" id="wsTab" title="Open the paper in its own browser tab">Open in tab</button><button class="wsB gold" id="wsClose" aria-label="Close workspace">✕<span class="long"> Close</span></button></div>'+
  '<div class="wsSplit" id="wsSplit">'+
    '<section class="wsPaper" id="wsPaper"><div class="wsMsg" id="wsPaperMsg">Opening your paper…</div></section>'+
    '<div class="wsDiv" id="wsDiv" role="separator" aria-label="Drag to resize" tabindex="0"></div>'+
    '<section class="wsTools"><div class="wsTabs" role="tablist"><button class="on" data-p="knovo">✦ Knovo</button><button data-p="chk" id="wsChkTab" hidden>✔ Check answers</button><button data-p="calc">Calculator</button><button data-p="graph">Graph</button><button data-p="sheet">Working sheet</button><button data-p="ms" id="wsMsTab" hidden>Mark scheme</button></div>'+
      '<div class="wsPane" id="pKnovo"><div class="wsLog" id="wsLog"></div><div class="wsChips" id="wsChips"></div><form class="wsAsk" id="wsAsk"><textarea id="wsQ" placeholder="Ask Knovo about this paper…" rows="1"></textarea><button class="wsB gold">Ask</button></form></div>'+
      '<div class="wsPane" id="pCalc" hidden></div><div class="wsPane" id="pGraph" hidden></div><div class="wsPane" id="pMs" hidden></div><div class="wsPane" id="pChk" hidden style="overflow:auto"></div>'+
      '<div class="wsPane" id="pSheet" hidden>'+
        '<div class="wsTool"><button class="wsB on" data-t="pen">Pen</button><button class="wsB" data-t="hl">Highlighter</button><button class="wsB" data-t="er">Eraser</button><button class="wsB" data-t="move" title="Scroll the sheet with your finger">Scroll</button>'+
        '<button class="sw on" data-c="#9ec1ff" style="background:#9ec1ff" aria-label="Blue"></button><button class="sw" data-c="#ff7aa8" style="background:#ff7aa8" aria-label="Pink"></button><button class="sw" data-c="#5ee39a" style="background:#5ee39a" aria-label="Green"></button><button class="sw" data-c="#1a1a1a" style="background:#1a1a1a" aria-label="Black"></button>'+
        '<span class="sp"></span><button class="wsB" id="shUndo">Undo</button><button class="wsB" id="shClear">Clear page</button></div>'+
        '<div class="wsSheetWrap" id="shWrap"><div class="wsSheet"><canvas id="shCv"></canvas></div></div>'+
        '<div class="wsTool"><button class="wsB" id="shPrev">◀</button><span id="shPg">Page 1 of 1</span><button class="wsB" id="shNext">▶</button><button class="wsB" id="shAdd">+ New page</button><span class="sp"></span><span id="shSaved" class="wsNote" style="border:0;padding:0"></span><button class="wsB gold" id="shPdf">Save as PDF</button></div>'+
      '</div>'+
      '<div class="wsNote">Knovo can see the name of this paper. Your working is saved on this device.</div>'+
    '</section></div>';
  document.body.appendChild(root);

  /* layout */
  var split=$('#wsSplit',root),paper=$('#wsPaper',root),div=$('#wsDiv',root);
  var mq=window.matchMedia('(max-width:900px) and (orientation:portrait)');
  function vertical(){return split.classList.contains('stack')||mq.matches;}
  function setLayout(l){
    split.classList.toggle('stack',l==='stack');split.classList.toggle('focus',l==='focus');split.classList.toggle('tools',l==='tools');
    root.querySelectorAll('.wsSeg button').forEach(function(x){x.classList.toggle('on',x.dataset.l===l);});
    split.dataset.layout=l;paper.style.flexBasis=(l==='stack'||mq.matches)?(mq.matches?'40%':'48%'):'56%';setTimeout(sizeSheet,40);}
  root._setLayout=setLayout;
  root.querySelectorAll('.wsSeg button').forEach(function(b){b.onclick=function(){setLayout(b.dataset.l);};});
  $('#wsCycle',root).onclick=function(){var order=['stack','tools','focus'],c=split.dataset.layout||'stack';setLayout(order[(order.indexOf(c)+1)%order.length]);
    EV.toast({stack:'Paper and tools',tools:'Tools only',focus:'Paper only'}[split.dataset.layout]);};
  div.addEventListener('pointerdown',function(e){div.setPointerCapture(e.pointerId);div._d=1;div.classList.add('drag');split.classList.add('drag');});
  div.addEventListener('pointermove',function(e){if(!div._d)return;var r=split.getBoundingClientRect(),p=vertical()?(e.clientY-r.top)/r.height:(e.clientX-r.left)/r.width;
    paper.style.flexBasis=(Math.max(.2,Math.min(.8,p))*100)+'%';sizeSheet();});
  function endDrag(){div._d=0;div.classList.remove('drag');split.classList.remove('drag');}
  div.addEventListener('pointerup',endDrag);div.addEventListener('pointercancel',endDrag);
  div.addEventListener('keydown',function(e){var cur=parseFloat(paper.style.flexBasis)||56,k=e.key;
    if(k==='ArrowLeft'||k==='ArrowUp')cur-=3;else if(k==='ArrowRight'||k==='ArrowDown')cur+=3;else return;
    paper.style.flexBasis=Math.max(20,Math.min(80,cur))+'%';sizeSheet();e.preventDefault();});

  /* tabs */
  root.querySelectorAll('.wsTabs button').forEach(function(b){b.onclick=function(){showPane(b.dataset.p);};});
  $('#wsClose',root).onclick=closeWs;
  $('#wsTab',root).onclick=function(){if(!S)return;if(/^paid\//.test(S.path)&&EV.openPaid)EV.openPaid(S.path);else window.open(EV.pdfView(S.path),'_blank');};
  $('#wsSess',root).onclick=function(e){e.stopPropagation();sessionsMenu();};
  root.addEventListener('click',function(e){var m=$('.wsMenu',root);if(m&&!m.contains(e.target)&&e.target.id!=='wsSess')m.remove();});
  window.addEventListener('resize',function(){if(root&&!root.hidden)sizeSheet();});
  initKnovoUI();initSheetUI();
}
function showPane(p){
  var map={knovo:'#pKnovo',calc:'#pCalc',graph:'#pGraph',sheet:'#pSheet',ms:'#pMs',chk:'#pChk'};
  root.querySelectorAll('.wsTabs button').forEach(function(x){x.classList.toggle('on',x.dataset.p===p);});
  Object.keys(map).forEach(function(k){$(map[k],root).hidden=(k!==p);});
  if(p==='calc'&&!$('#pCalc iframe',root)){$('#pCalc',root).innerHTML='<iframe title="Scientific calculator" src="'+BASE+'tools/calculator.html"></iframe>';}
  if(p==='ms'&&S&&S.ms&&!$('#pMs iframe',root)){var pm=$('#pMs',root),want=S.ms;
    if(/^paid\//.test(want)){pm.innerHTML='<div class="wsMsg">Opening the mark scheme… large files can take a moment.</div>';
      LV.paidBlob(want).then(function(b){if(!S||S.ms!==want)return;if(S.msUrl)URL.revokeObjectURL(S.msUrl);S.msUrl=URL.createObjectURL(b);pm.innerHTML='<iframe title="Mark scheme" src="'+S.msUrl+'#view=FitH&navpanes=0"></iframe>';},function(){if(S&&S.ms===want)pm.innerHTML='<div class="wsMsg"><b>The mark scheme could not be opened.</b><br>Please sign in again or try later.</div>';});}
    else pm.innerHTML='<iframe title="Mark scheme" src="'+EV.pdfView(want)+'#view=FitH&navpanes=0"></iframe>';}
  if(p==='chk'&&S&&S.ms&&EV.checker&&!$('#pChk .ck',root)){EV.checker.mount($('#pChk',root),{ms:S.ms,path:S.path,title:S.title});}
  if(p==='graph'&&!$('#pGraph iframe',root)){$('#pGraph',root).innerHTML='<iframe title="Graphing calculator" src="'+BASE+'tools/graphing.html"></iframe>';}
  if(p==='sheet')setTimeout(sizeSheet,20);
}

/* ---------------- Knovo ---------------- */
var conv=null;
function initKnovoUI(){
  var form=$('#wsAsk',root),ta=$('#wsQ',root);
  form.addEventListener('submit',function(e){e.preventDefault();var v=ta.value;ta.value='';ask(v);});
  ta.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();form.requestSubmit();}});
  $('#wsChips',root).addEventListener('click',function(e){var b=e.target.closest('button');if(b)ask(b.dataset.q);});
}
function ask(text){
  if(!conv||!String(text||'').trim())return;
  $('#wsChips',root).hidden=true;
  EV.kSend(conv,text);
}
function resetKnovo(){
  var log=$('#wsLog',root);log.innerHTML='';
  conv={turns:[],log:log,mode:'chat',ctx:{label:S.title,ref:null,topic:null,extra:'The student has this paper or notes open next to the chat: "'+S.title+'". Help them with questions from it. If they ask about a specific question, ask them to type or photograph it, because you cannot see the PDF itself.'}};
  EV.kBubble(log,'a','<p><b>Hi!</b> You have <b>'+esc(S.title)+'</b> open. Ask me anything about it, or send a photo of a question with the Knovo page. I can explain, mark your working, or give a hint without the answer.</p>');
  var ch=$('#wsChips',root);ch.hidden=false;
  ch.innerHTML=['Give me a hint, not the answer','Explain how to approach a 6-mark question','Mark my working (I will paste it)','Make 3 quick revision questions on this topic'].map(function(q){return '<button type="button" data-q="'+esc(q)+'">'+esc(q)+'</button>';}).join('');
}

/* ---------------- Working sheet ---------------- */
var PG=null,cv,cx,tool='pen',color='#9ec1ff',cur=null,pageIdx=0,saveT=0;
var RATIO=1.414;
function initSheetUI(){
  cv=$('#shCv',root);cx=cv.getContext('2d');
  root.querySelectorAll('[data-t]').forEach(function(b){b.onclick=function(){tool=b.dataset.t;
    root.querySelectorAll('[data-t]').forEach(function(x){x.classList.toggle('on',x===b);});cv.classList.toggle('move',tool==='move');};});
  root.querySelectorAll('[data-c]').forEach(function(b){b.onclick=function(){color=b.dataset.c;
    root.querySelectorAll('[data-c]').forEach(function(x){x.classList.toggle('on',x===b);});
    if(tool==='er'||tool==='move'){tool='pen';root.querySelectorAll('[data-t]').forEach(function(x){x.classList.toggle('on',x.dataset.t==='pen');});cv.classList.remove('move');}};});
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.width];}  /* both axes use the width as the unit */
  cv.addEventListener('pointerdown',function(e){if(tool==='move')return;cv.setPointerCapture(e.pointerId);
    cur={t:tool,c:color,p:[pos(e)]};PG[pageIdx].push(cur);paintSheet();e.preventDefault();});
  cv.addEventListener('pointermove',function(e){if(!cur)return;cur.p.push(pos(e));paintSheet();});
  function up(){if(cur){cur=null;queueSave();}}
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  $('#shUndo',root).onclick=function(){PG[pageIdx].pop();paintSheet();queueSave();};
  $('#shClear',root).onclick=function(){if(PG[pageIdx].length&&!confirm('Clear this page of your working?'))return;PG[pageIdx]=[];paintSheet();queueSave();};
  $('#shPrev',root).onclick=function(){go(pageIdx-1);};$('#shNext',root).onclick=function(){go(pageIdx+1);};
  $('#shAdd',root).onclick=function(){PG.push([]);go(PG.length-1);queueSave();};
  $('#shPdf',root).onclick=savePdf;
}
function go(i){pageIdx=Math.max(0,Math.min(PG.length-1,i));$('#shPg',root).textContent='Page '+(pageIdx+1)+' of '+PG.length;paintSheet();$('#shWrap',root).scrollTop=0;}
function sizeSheet(){
  if(!cv||!PG)return;var w=Math.max(200,Math.round(cv.getBoundingClientRect().width||$('#shWrap',root).clientWidth-20));
  var dpr=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(w*dpr);cv.height=Math.round(w*RATIO*dpr);paintSheet();
}
function drawPage(ctx,w,strokes,forPdf){
  var h=w*RATIO;ctx.fillStyle='#fffefb';ctx.fillRect(0,0,w,h);
  ctx.strokeStyle='#e4e1d6';ctx.lineWidth=Math.max(1,w/900);
  for(var y=w*0.075;y<h;y+=w*0.04){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();}
  /* strokes go on their own layer so the eraser removes ink but not the paper */
  var lay=document.createElement('canvas');lay.width=ctx.canvas.width;lay.height=ctx.canvas.height;
  var l=lay.getContext('2d'),k=ctx.canvas.width/w;l.setTransform(k,0,0,k,0,0);l.lineCap='round';l.lineJoin='round';
  strokes.forEach(function(s){
    if(!s.p.length)return;l.save();
    if(s.t==='er'){l.globalCompositeOperation='destination-out';l.lineWidth=w*0.035;l.strokeStyle='#000';}
    else if(s.t==='hl'){l.globalAlpha=.4;l.lineWidth=w*0.03;l.strokeStyle=forPdf?darken(s.c):s.c;}
    else{l.lineWidth=Math.max(1.6,w*0.0035);l.strokeStyle=forPdf?darken(s.c):s.c;}
    l.beginPath();l.moveTo(s.p[0][0]*w,s.p[0][1]*w);s.p.forEach(function(q){l.lineTo(q[0]*w,q[1]*w);});if(s.p.length===1)l.lineTo(s.p[0][0]*w+.1,s.p[0][1]*w);l.stroke();l.restore();});
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(lay,0,0);ctx.restore();
}
/* pen colours are bright for the dark screen; on the white PDF page they are darkened */
function darken(c){var m={'#9ec1ff':'#1f4fd0','#ff7aa8':'#d6246e','#5ee39a':'#0e8a52','#1a1a1a':'#1a1a1a'};return m[c]||c;}
function paintSheet(){
  if(!cv||!PG)return;var w=cv.width/(Math.min(2,window.devicePixelRatio||1));var d=cv.width/w;
  cx.setTransform(d,0,0,d,0,0);
  /* on screen the sheet is white, so draw colours darkened too: keeps ink readable */
  drawPage(cx,w,PG[pageIdx].map(function(s){return {t:s.t,c:darken(s.c),p:s.p};}),false);
}
function queueSave(){clearTimeout(saveT);saveT=setTimeout(saveNow,500);}
function saveNow(){
  if(!S)return;var o=readStore();o.docs=o.docs||{};
  var has=PG.some(function(p){return p.length;});
  if(has)o.docs[S.path]={title:S.title,t:Date.now(),pages:PG};else delete o.docs[S.path];
  var keys=Object.keys(o.docs).sort(function(a,b){return o.docs[b].t-o.docs[a].t;});keys.slice(20).forEach(function(k){delete o.docs[k];});
  var ok=writeStore(o);var sv=$('#shSaved',root);if(sv)sv.textContent=ok?(has?'Saved on this device':''):'Could not save (storage full)';
}
function loadWork(){
  var o=readStore(),d=o.docs&&o.docs[S.path];PG=(d&&d.pages&&d.pages.length)?d.pages:[[]];pageIdx=0;
  $('#shSaved',root).textContent=d?'Restored your saved working':'';go(0);
}
/* ---- PDF writer: one JPEG page per sheet page ---- */
function savePdf(){
  var pages=PG.filter(function(p,i){return p.length||i===0;});
  var W=1240,H=Math.round(W*RATIO),jobs=pages.map(function(strokes){
    var c=document.createElement('canvas');c.width=W;c.height=H;drawPage(c.getContext('2d'),W,strokes,true);
    var d=c.toDataURL('image/jpeg',0.88).split(',')[1],bin=atob(d),u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return u;});
  var enc=function(s){var u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i)&255;return u;};
  var parts=[],len=0,offs=[];
  function push(x){var u=typeof x==='string'?enc(x):x;parts.push(u);len+=u.length;}
  function obj(n,body){offs[n]=len;push(n+' 0 obj\n');push(body);push('\nendobj\n');}
  var N=jobs.length;push('%PDF-1.4\n');
  /* 1 catalog, 2 pages, then per page: page, content, image */
  obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
  var kids=[];for(var i=0;i<N;i++)kids.push((3+i*3)+' 0 R');
  obj(2,'<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+N+' >>');
  var PW=595,PH=Math.round(595*RATIO);
  for(var j=0;j<N;j++){
    var pn=3+j*3,cn=pn+1,im=pn+2,content='q '+PW+' 0 0 '+PH+' 0 0 cm /Im0 Do Q';
    obj(pn,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+PW+' '+PH+'] /Resources << /XObject << /Im0 '+im+' 0 R >> >> /Contents '+cn+' 0 R >>');
    obj(cn,'<< /Length '+content.length+' >>\nstream\n'+content+'\nendstream');
    offs[im]=len;push(im+' 0 obj\n<< /Type /XObject /Subtype /Image /Width '+W+' /Height '+H+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jobs[j].length+' >>\nstream\n');push(jobs[j]);push('\nendstream\nendobj\n');
  }
  var total=3+N*3,xr=len;push('xref\n0 '+total+'\n0000000000 65535 f \n');
  for(var k=1;k<total;k++)push(('0000000000'+offs[k]).slice(-10)+' 00000 n \n');
  push('trailer\n<< /Size '+total+' /Root 1 0 R >>\nstartxref\n'+xr+'\n%%EOF');
  var out=new Uint8Array(len),p=0;parts.forEach(function(u){out.set(u,p);p+=u.length;});
  var blob=new Blob([out],{type:'application/pdf'}),a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download=('My working - '+S.title).replace(/[^\w .\-]+/g,'').slice(0,80)+'.pdf';document.body.appendChild(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(a.href);},4000);EV.toast('Your working was saved as a PDF.');
}

/* ---------------- Paper ---------------- */
function loadPaper(){
  var host=$('#wsPaper',root),path=S.path;
  if(S.url&&S.blob){URL.revokeObjectURL(S.url);S.url='';S.blob=false;}
  host.innerHTML='<div class="wsMsg" id="wsPaperMsg">Opening your paper… large papers can take a moment.</div>';
  function show(url){host.innerHTML='<iframe title="'+esc(S.title)+'" src="'+url+'#view=FitH&navpanes=0"></iframe>';}
  function fail(msg){host.innerHTML='<div class="wsMsg"><div><b>'+esc(msg)+'</b><br><br><button class="wsB gold" id="wsRetry">Try again</button></div></div>';var b=$('#wsRetry',host);if(b)b.onclick=loadPaper;}
  if(!/^paid\//.test(path)){S.blob=false;S.url=EV.pdfView(path);show(S.url);return;}
  LV.paidBlob(path).then(function(b){S.blob=true;S.url=URL.createObjectURL(b);show(S.url);},function(e){
    if(e&&e.code==='auth'){fail('Please sign in again to open this paper.');return;}
    if(e&&e.code==='refused'){fail('This paper is not on sale yet.');return;}
    return fetch(EV.pdfView(path),{method:'HEAD'}).then(function(r){if(r.ok){S.blob=false;S.url=EV.pdfView(path);show(S.url);return;}throw 0;}).catch(function(){
      fail(e&&e.code==='network'?'Could not connect. Check your internet and try again.':'This paper could not be opened.');});});
}
function sessionsMenu(){
  var old=$('.wsMenu',root);if(old){old.remove();return;}
  var o=readStore(),docs=o.docs||{},keys=Object.keys(docs).sort(function(a,b){return docs[b].t-docs[a].t;});
  var m=document.createElement('div');m.className='wsMenu';
  m.innerHTML=keys.length?keys.map(function(k){var d=docs[k],n=d.pages.reduce(function(s,p){return s+p.length;},0);
    return '<button type="button" data-k="'+esc(k)+'">'+esc(d.title)+'<small>'+d.pages.length+' page'+(d.pages.length>1?'s':'')+' of working · '+new Date(d.t).toLocaleDateString(undefined,{day:'numeric',month:'short'})+'</small></button>';}).join(''):
    '<div style="padding:10px;color:var(--dim,#8b939c);font-size:.82rem">Nothing saved yet. Draw on the Working sheet and it is saved on this device automatically.</div>';
  m.addEventListener('click',function(e){var b=e.target.closest('[data-k]');if(!b)return;var d=docs[b.dataset.k];m.remove();openWs(b.dataset.k,d.title);});
  root.appendChild(m);
}

/* ---------------- Open / close ---------------- */
function openWs(path,title,ms,tab){
  build();
  if(S){saveNow();if(S.blob&&S.url)URL.revokeObjectURL(S.url);if(S.msUrl)URL.revokeObjectURL(S.msUrl);}
  S={ms:ms?String(ms):'',path:String(path),title:String(title||String(path).split('/').pop().replace(/\.pdf$/i,'').replace(/[_]+/g,' ')),url:'',blob:false};
  $('#wsTitle',root).textContent=S.title;
  $('#wsMsTab',root).hidden=!S.ms;$('#wsChkTab',root).hidden=!(S.ms&&EV.checker);var pm=$('#pMs',root);if(pm)pm.innerHTML='';var pc=$('#pChk',root);if(pc)pc.innerHTML='';
  root.hidden=false;document.body.style.overflow='hidden';
  root._setLayout(window.matchMedia('(max-width:900px) and (orientation:portrait)').matches?'stack':'side');
  showPane(tab==='chk'&&S.ms&&EV.checker?'chk':'knovo');resetKnovo();loadWork();loadPaper();
  setTimeout(sizeSheet,60);
}
function closeWs(){
  if(!root)return;saveNow();root.hidden=true;document.body.style.overflow='';
  var h=$('#wsPaper',root);if(h)h.innerHTML='';
  if(S&&S.blob&&S.url){URL.revokeObjectURL(S.url);}S.url='';
  var m=$('.wsMenu',root);if(m)m.remove();
}
EV.openWorkspace=openWs;EV.closeWorkspace=closeWs;
document.addEventListener('click',function(e){
  var t=e.target.closest('[data-ws]');if(t){e.preventDefault();openWs(t.dataset.ws,t.dataset.wst,t.dataset.wsms,t.dataset.wstab);}
});
window.addEventListener('pagehide',function(){if(S)saveNow();});
})();
