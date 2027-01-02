/* GSU CHAPTER READER 1.1.0 · Jan 2 2027 · Global Sovereign University
   1.1.0 = 1.0.0 plus two options for the older reading rooms, which have no <article id="ch">:
   data-root="CSS selector of the chapter text", data-door="CSS selector of the page's own Listen button" (the new reader takes it over),
   data-in="CSS selector": read only what stands inside it (leaves out the tutor box and a printed list of chapters).
   Also new: the Book of the Month sign stands above the reader instead of covering its buttons. Nothing else changed.
   The word-by-word ("karaoke") reader for the free Chapter 1 pages on read.globalsovereignuniversity.org.
   Why: on Jan 2 2027 the Chancellor saw that these pages only boxed a whole paragraph while it was read.
   The reader is there so a person can practice reading: see each word light up as it is spoken, then say it back.
   It gives these pages what the book pages on the main site have: Listen / Pause / Stop, the sentence shaded,
   each spoken word lit in gold, voice, speed, follow, tap a paragraph to start there, progress, sleep timer,
   and Say It Back. The voice is always the device's own voice. GENO does not read books.
   Needs: <article id="ch">. Uses <button id="listen"> if the page has one.
   Options on the script tag:  data-tool="name-listen"  the name sent with gsu:tool-used
                               data-keep="1"            leave the page's own Listen door alone (pages with the
                                                        Chancellor's recorded voice) and add a second door.
   The page text is never rewritten: lighting uses the CSS Highlight API, or a drawn box where that is missing.
   GSU receives and stores no sound. TO UNDO on a page: remove this script line and restore the old inline listener. */
(function(){
'use strict';
var me=document.currentScript,OPT={tool:(me&&me.getAttribute('data-tool'))||((location.pathname.split('/').pop()||'chapter').replace(/\.html$/,'')+'-listen'),keep:!!(me&&me.getAttribute('data-keep')),root:(me&&me.getAttribute('data-root'))||'',door:(me&&me.getAttribute('data-door'))||'',within:(me&&me.getAttribute('data-in'))||''};
function start(){
var ch=OPT.root?document.querySelector(OPT.root):document.getElementById('ch');if(!ch||window.GSU_CHAPTER_READER)return;
var S=window.speechSynthesis,KEY='gsu-cr-'+location.pathname;
var HL=!!(window.CSS&&CSS.highlights&&window.Highlight);
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function $(i){return document.getElementById(i)}
function used(t){try{window.dispatchEvent(new CustomEvent('gsu:tool-used',{detail:{tool:t}}));document.dispatchEvent(new CustomEvent('gsu:tool-used',{detail:{tool:t}}))}catch(e){}}
var sent={};function once(t){if(!sent[t]){sent[t]=1;used(t)}}

var st=el('style');st.id='gcr-css';st.textContent=
'::highlight(gcr-line){background-color:rgba(242,193,78,.24)}::highlight(gcr-word){background-color:#F2C14E;color:#000}::highlight(gcr-say){background-color:rgba(109,191,169,.25)}'+
'.gcr-t{cursor:pointer}.gcr-t.gcr-at{box-shadow:-4px 0 0 #C9A84C}'+
'.gcr-box{position:absolute;pointer-events:none;background:rgba(242,193,78,.5);border-radius:3px;z-index:3}'+
'#gcr{position:fixed;left:50%;transform:translateX(-50%);bottom:12px;width:min(700px,calc(100vw - 16px));z-index:2147482000;background:#0b0904;border:1px solid #C9A84C;border-radius:16px;box-shadow:0 10px 34px rgba(0,0,0,.85),0 0 26px rgba(201,168,76,.2);color:#F3EEE3;font:15px/1.4 Arial,Helvetica,sans-serif;box-sizing:border-box}'+
'#gcr *{box-sizing:border-box}'+
'#gcr .row{display:flex;align-items:center;gap:8px;padding:10px}'+
'#gcr button,#gcs button{font:700 15px/1.2 Arial,Helvetica,sans-serif;min-height:44px;padding:8px 14px;border-radius:10px;border:1px solid #C9A84C;background:#000;color:#FFE7A8;cursor:pointer;margin:0}'+
'#gcr button.go,#gcs button.go{background:#C9A84C;color:#000}#gcr button.go{min-width:92px}'+
'#gcr button:focus-visible,#gcs button:focus-visible,#gcr select:focus-visible,#gcr input:focus-visible{outline:3px solid #fff;outline-offset:2px}'+
'#gcr .say{flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:14px;color:#e9e1cf}'+
'#gcr .pc{font:700 13px Arial,sans-serif;color:#FFE7A8;min-width:36px;text-align:right}'+
'#gcr .pg{position:absolute;left:14px;right:14px;top:0;height:3px;background:rgba(201,168,76,.2);overflow:hidden;border-radius:3px}#gcr .pg i{display:block;height:100%;width:0;background:#FFE7A8;transition:width .3s}'+
'#gcr .more{display:none;border-top:1px solid rgba(201,168,76,.4);padding:12px 14px 14px;max-height:56vh;overflow:auto}#gcr.open .more{display:block}'+
'#gcr .more p{margin:0 0 10px;font-size:14px;color:#CFC6B4}#gcr .more b.h{display:block;margin:12px 0 6px;color:#C9A84C;font-size:13px;letter-spacing:.06em;text-transform:uppercase}#gcr .more b.h:first-child{margin-top:0}'+
'#gcr .set{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center}#gcr .set label{display:flex;gap:8px;align-items:center;min-height:44px}'+
'#gcr select{font:15px Arial,sans-serif;background:#000;color:#F3EEE3;border:1px solid #C9A84C;border-radius:8px;min-height:44px;padding:6px;max-width:min(300px,70vw)}#gcr input[type=range]{width:150px;accent-color:#C9A84C}#gcr input[type=checkbox]{width:22px;height:22px;accent-color:#C9A84C}'+
'#gcr .set button.on{background:#C9A84C;color:#000}'+
'#gcr .back{display:none}#gcr.tuck{width:auto;left:12px;transform:none;border-radius:999px}#gcr.tuck .say,#gcr.tuck .pc,#gcr.tuck .pg,#gcr.tuck .more,#gcr.tuck #gcrMore,#gcr.tuck #gcrTuck,#gcr.tuck #gcrStop{display:none}#gcr.tuck .back{display:inline-block}'+
'@media(max-width:600px){#gcr .row{flex-wrap:wrap}#gcr .say{order:-1;flex:1 1 calc(100% - 52px)}#gcr .pc{order:-1}#gcr .row button{flex:1 1 auto;padding:8px 10px}#gcr #gcrTuck{flex:0 0 46px}}'+
'#gcs{position:fixed;left:0;right:0;bottom:0;z-index:2147482500;background:#0a0a0a;border-top:3px solid #C9A84C;box-shadow:0 -12px 40px rgba(0,0,0,.85);color:#F5F1E8;font:17px/1.55 Georgia,serif;max-height:66vh;overflow:auto;padding:14px 16px 18px}'+
'#gcs .in{max-width:820px;margin:0 auto}#gcs .top{display:flex;justify-content:space-between;align-items:center;gap:10px}#gcs h2{font:700 18px Arial,sans-serif;color:#FFE7A8;margin:0}'+
'#gcs .s{font-size:23px;line-height:1.7;margin:10px 0}#gcs .s span{border-radius:4px;padding:0 2px}#gcs .s span.ok{background:#1f5f35;color:#fff}#gcs .s span.no{text-decoration:underline;text-decoration-color:#e8a33a;text-decoration-thickness:3px;text-underline-offset:5px}'+
'#gcs .b{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}#gcs .w{font:14px Arial,sans-serif;color:#CFC6B4;margin:6px 0}#gcs button.hot{background:#b3261e;border-color:#b3261e;color:#fff}'+
'@media(max-width:600px){#gcs .s{font-size:20px}}@media(prefers-reduced-motion:reduce){#gcr .pg i{transition:none}}@media print{#gcr,#gcs,.gcr-box{display:none!important}}';
document.head.appendChild(st);

/* ---- the text: every paragraph, heading and list line, cut into sentences, each tied to its place on the page ---- */
function flat(n){var w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT),t='',m=[],sp=true,x;while((x=w.nextNode())){var v=x.nodeValue;for(var i=0;i<v.length;i++){if(/\s/.test(v[i])){if(!sp){t+=' ';m.push([x,i]);sp=true}}else{t+=v[i];m.push([x,i]);sp=false}}}
 while(t&&t[t.length-1]===' '){t=t.slice(0,-1);m.pop()}return{t:t,m:m}}
function cut(t){var out=[],a=0,re=/[.!?]+["\u201D\u2019)\]]*(?=\s|$)/g,m;
 while((m=re.exec(t))){var z=m.index+m[0].length,bit=t.slice(a,z);
  if(/(?:^|\s|\()(?:Dr|Mr|Mrs|Ms|St|Jr|Sr|No|Vol|vs|etc|Fig|e\.g|i\.e|U\.S|a\.m|p\.m|[A-Z])\.$/.test(bit)&&z<t.length)continue;
  out.push([a,z]);a=z;while(t[a]===' ')a++}
 if(a<t.length)out.push([a,t.length]);
 var fin=[];out.forEach(function(s){var b=s[0];while(s[1]-b>230){var c=t.slice(b,b+230),k=Math.max(c.lastIndexOf(', '),c.lastIndexOf('; '),c.lastIndexOf(': '));if(k<60)k=c.lastIndexOf(' ');if(k<1)break;fin.push([b,b+k+1]);b+=k+1;while(t[b]===' ')b++}fin.push([b,s[1]])});return fin}
var nodes=[],sents=[];
[].forEach.call(ch.querySelectorAll('h2,h3,h4,p,li,blockquote,figcaption,td,th'),function(n){
 if(n.querySelector('p,li,h3,h4')||n.closest('button,nav,form,[aria-hidden=true]')||(OPT.root&&n.closest('header,footer,#ch-end'))||(OPT.within&&!n.closest(OPT.within)))return;
 var f=flat(n);if(f.t.length<2)return;if(OPT.within&&n.closest('[data-ch="0"]')&&/^(Contents|Table of Contents|Chapter \d+\b.{0,160})$/.test(f.t))return;var k=nodes.length;n.classList.add('gcr-t');n.setAttribute('data-gcr',k);
 nodes.push({n:n,f:f,first:sents.length});cut(f.t).forEach(function(s){sents.push({k:k,a:s[0],z:s[1],t:f.t.slice(s[0],s[1])})})});
if(!sents.length)return;
function range(s,a,z){var m=nodes[s.k].f.m,x=m[s.a+a],y=m[s.a+z-1];if(!x||!y)return null;try{var r=document.createRange();r.setStart(x[0],x[1]);r.setEnd(y[0],y[1]+1);return r}catch(e){return null}}
var boxes=[];function unbox(){boxes.forEach(function(b){b.remove()});boxes=[]}
function light(name,r){if(HL){if(r)CSS.highlights.set(name,new Highlight(r));else CSS.highlights.delete(name);return}
 if(name!=='gcr-word')return;unbox();if(!r)return;[].forEach.call(r.getClientRects(),function(q){var b=el('div','gcr-box');b.style.cssText='left:'+(q.left+scrollX)+'px;top:'+(q.top+scrollY)+'px;width:'+q.width+'px;height:'+q.height+'px';document.body.appendChild(b);boxes.push(b)})}
function dark(){light('gcr-word',null);light('gcr-line',null)}

/* ---- the bar ---- */
var bar=el('div');bar.id='gcr';bar.setAttribute('role','region');bar.setAttribute('aria-label','Chapter 1 reader');
bar.innerHTML='<div class="pg"><i></i></div><div class="row"><button type="button" class="go" id="gcrPlay">Listen</button><button type="button" id="gcrStop">Stop</button><span class="say" id="gcrSay">Each word lights up as it is read.</span><span class="pc" id="gcrPc">0%</span><button type="button" id="gcrMore" aria-expanded="false" aria-controls="gcrBox">More</button><button type="button" id="gcrTuck" aria-label="Make the reader small" title="Make the reader small">\u2198</button><button type="button" class="back" id="gcrBack" aria-label="Show the whole reader" title="Show the whole reader">\u2197</button></div>'+
'<div class="more" id="gcrBox"><b class="h">Practice out loud</b><p>Read a sentence aloud and see which words came through.</p><button type="button" class="go" id="gcrSib">Say It Back</button>'+
'<b class="h">Voice and speed</b><div class="set"><label>Voice <select id="gcrVoice"></select></label><label>Speed <input type="range" id="gcrRate" min="0.5" max="1.5" step="0.1" value="0.9"><b id="gcrRv"></b></label><label><input type="checkbox" id="gcrFollow" checked> Follow along on the page</label></div><p id="gcrNote" style="margin-top:8px">Want to start in the middle? Tap any paragraph, then press Listen.</p>'+
'<b class="h">Sleep timer</b><div class="set" id="gcrSleep"><button type="button" data-m="0" class="on">Off</button><button type="button" data-m="10">10 min</button><button type="button" data-m="20">20 min</button><button type="button" data-m="30">30 min</button></div></div>';
document.body.appendChild(bar);
var play=$('gcrPlay'),say=$('gcrSay'),vs=$('gcrVoice'),rate=$('gcrRate'),follow=$('gcrFollow');
function pad(){document.body.style.paddingBottom=(bar.classList.contains('tuck')?70:bar.querySelector('.row').offsetHeight+30)+'px'}
function tuck(t){bar.classList.toggle('tuck',t);if(t)open(false);ls('gsu-cr-tuck',t?'1':null);pad()}
function open(o){bar.classList.toggle('open',o);$('gcrMore').textContent=o?'Close':'More';$('gcrMore').setAttribute('aria-expanded',o?'true':'false')}
/* the Book of the Month sign also lives at the foot of the screen: stand it on top of the reader, never over its buttons */
var sign=0;setInterval(function(){var s=$('gsu-botm-sign');if(s&&s.style.display!=='none'){var b=(bar.offsetHeight+20)+'px';if(s.style.bottom!==b)s.style.bottom=b;sign=s.offsetHeight+8}else sign=0},400);
$('gcrMore').onclick=function(){open(!bar.classList.contains('open'))};$('gcrTuck').onclick=function(){tuck(true)};$('gcrBack').onclick=function(){tuck(false)};

var saved={};try{saved=JSON.parse(ls(KEY)||'{}')||{}}catch(e){}
var cur=Math.min(Math.max(saved.i|0,0),sents.length-1),on=false,gen=0,vsaved=ls('gsu-cr-voice'),keepU=null,dumb=0;
if(ls('gsu-cr-rate'))rate.value=ls('gsu-cr-rate');
function rv(){$('gcrRv').textContent=(+rate.value).toFixed(1)+'\u00d7'}rv();
/* voices on the device itself report each word; many online voices do not, so a device voice is the first choice */
function rank(v){var s=0;if(/^en/i.test(v.lang))s+=8;if(/^en[-_]us/i.test(v.lang))s+=2;if(v.localService)s+=4;if(/natural|neural|premium|enhanced/i.test(v.name))s+=1;if(/samantha|aria|zira|david|alex/i.test(v.name))s+=1;if(/^(albert|bad news|bahh|bells|boing|bubbles|cellos|wobble|fred|good news|jester|junior|kathy|organ|ralph|superstar|trinoids|whisper|zarvox|grandma|grandpa|eddy|flo|reed|rocko|sandy|shelley)\b/i.test(v.name))s-=6;return s}
function voices(){if(!S)return;var v=S.getVoices().slice().sort(function(a,b){return rank(b)-rank(a)}),p=vs.value||vsaved;vs.innerHTML='';v.forEach(function(x){var o=el('option');o.textContent=x.name+' \u00b7 '+x.lang;o.value=x.voiceURI;vs.appendChild(o)});if(p&&[].some.call(vs.options,function(o){return o.value===p}))vs.value=p}
if(S){voices();if(S.addEventListener)S.addEventListener('voiceschanged',voices);else S.onvoiceschanged=voices}
else{play.disabled=true;say.textContent='This browser has no reading voice. Try Chrome, Edge or Safari.'}

function at(i){cur=i;var s=sents[i];nodes.forEach(function(x,k){x.n.classList.toggle('gcr-at',k===s.k)});var p=Math.round(i/sents.length*100);bar.querySelector('.pg i').style.width=p+'%';$('gcrPc').textContent=p+'%';ls(KEY,JSON.stringify({i:i}))}
function see(r){if(!follow.checked||!r)return;var q=r.getBoundingClientRect(),low=innerHeight-bar.offsetHeight-40-sign;if(q.top<90||q.bottom>low){var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;scrollBy({top:q.top-innerHeight*.32,behavior:calm?'auto':'smooth'})}}
function speak(text,r){var u=new SpeechSynthesisUtterance(text),v=S.getVoices().filter(function(x){return x.voiceURI===vs.value})[0];if(v){u.voice=v;u.lang=v.lang}else u.lang='en-US';u.rate=r||+rate.value||.9;keepU=u;return u}
function next(g){
 if(g!==gen||!on)return;if(cur>=sents.length){halt();at(0);$('gcrPc').textContent='100%';bar.querySelector('.pg i').style.width='100%';say.textContent='End of Chapter 1. Well done.';return}
 var s=sents[cur],u=speak(s.t),hits=0;at(cur);light('gcr-word',null);var line=range(s,0,s.t.length);light('gcr-line',line);see(line);say.textContent=s.t;
 u.onboundary=function(e){if(g!==gen||(e.name&&e.name!=='word'))return;var i=e.charIndex|0,m=/^\S+/.exec(s.t.slice(i));if(!m){return}
  var w=m[0],lead=(/^["'\u201C\u2018(\[]+/.exec(w)||[''])[0].length,core=w.slice(lead).replace(/[,.;:!?"'\u201D\u2019)\]]+$/,'');if(!core){core=w;lead=0}
  hits++;var r=range(s,i+lead,i+lead+core.length);light('gcr-word',r);if(hits%4===1)see(r)};
 u.onend=function(){if(g!==gen)return;if(!hits&&s.t.split(' ').length>4){if(++dumb===2){$('gcrNote').innerHTML='<b style="color:#FFE7A8">This voice does not mark each word, so only the sentence is shaded.</b> Choose another voice above to see every word light up.';say.textContent='Press More to pick a voice that lights each word.'}}else dumb=0;cur++;next(g)};
 u.onerror=function(e){if(g!==gen||e.error==='interrupted'||e.error==='canceled')return;if(e.error==='not-allowed'){halt();say.textContent='Press Listen to start.';return}cur++;next(g)};
 S.speak(u)}
function go(){if(!S)return;closeSay();gen++;S.cancel();on=true;play.textContent='Pause';if(cur>=sents.length)cur=0;once(OPT.tool);var g=gen;setTimeout(function(){next(g)},60)}
function halt(){gen++;on=false;if(S)S.cancel();play.textContent='Listen';dark()}
play.onclick=function(){if(on){halt();say.textContent='Paused. Press Listen to carry on.'}else go()};
$('gcrStop').onclick=function(){halt();at(0);say.textContent='Stopped. Press Listen to start from the top.'};
rate.oninput=rv;rate.onchange=function(){ls('gsu-cr-rate',rate.value);if(on)go()};
vs.onchange=function(){ls('gsu-cr-voice',vs.value);dumb=0;$('gcrNote').textContent='Want to start in the middle? Tap any paragraph, then press Listen.';if(on)go()};
var nap=null;$('gcrSleep').onclick=function(e){var b=e.target.closest('button');if(!b)return;[].forEach.call(this.children,function(x){x.classList.toggle('on',x===b)});clearTimeout(nap);var m=+b.getAttribute('data-m');if(m)nap=setTimeout(function(){halt();say.textContent='Sleep timer: reading stopped. Your place is kept.';$('gcrSleep').firstChild.click()},m*60000)};
ch.addEventListener('click',function(e){var n=e.target.closest('.gcr-t');if(!n||e.target.closest('a,button,summary,input,select')||String(getSelection()).length)return;at(nodes[+n.getAttribute('data-gcr')].first);if(panel){load();return}if(on)go();else say.textContent='Starting place set. Press Listen.'});
addEventListener('pagehide',function(){if(S)S.cancel()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(panel)closeSay();else open(false)}});

/* ---- the door at the top of the page ---- */
var door=$('listen');
if(OPT.door){var od=document.querySelector(OPT.door);if(od){var nd=od.cloneNode(true);nd.removeAttribute('onclick');nd.style.display='';od.replaceWith(nd);nd.addEventListener('click',function(){tuck(false);cur=0;go()})}door=null}
if(OPT.keep&&door){var d=el('button','door','<b>Read Along</b><span>Each word of Chapter 1 lights up in gold as your device reads it.</span>');d.type='button';d.id='gcrDoor';door.insertAdjacentElement('afterend',d);d.onclick=function(){var s=$('stop');if(s)s.click();tuck(false);cur=0;go()};door.addEventListener('click',function(){if(on)halt()})}
else if(door){door.onclick=function(){tuck(false);cur=0;go()};var sp=door.querySelector('span');if(sp)sp.textContent='Each word lights up in gold as your device reads it aloud. Read along, then say it back.'}

/* ---- Say It Back: read a sentence out loud, see which words were heard ---- */
var SR=window.SpeechRecognition||window.webkitSpeechRecognition,panel=null,rec=null,words=[],toks=[],own=[];
var SAME={};[['to','too','two'],['there','their',"they're"],['its',"it's"],['your',"you're"],['know','no'],['write','right'],['one','won'],['for','four'],['by','buy','bye'],['new','knew'],['hear','here'],['whole','hole'],['weight','wait'],['so','sew'],['be','bee'],['see','sea'],['our','hour'],['would','wood'],['through','threw'],['piece','peace'],['brake','break']].forEach(function(g){g.forEach(function(w){SAME[w]=g})});
function parts(x){return String(x).toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/(\d),(?=\d)/g,'$1').split(/[\s\u2013\u2014\-\/]+/).map(function(t){return t.replace(/[^a-z0-9']/g,'').replace(/^'+|'+$/g,'')}).filter(Boolean)}
function eq(a,b){return a===b||a.replace(/'/g,'')===b.replace(/'/g,'')||!!(SAME[a]&&SAME[a].indexOf(b)>=0)}
function match(a,b){var n=a.length,m=b.length,L=[],i,j,h={};for(i=0;i<=n;i++)L.push(new Array(m+1).fill(0));for(i=n-1;i>=0;i--)for(j=m-1;j>=0;j--)L[i][j]=eq(a[i],b[j])?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);i=j=0;while(i<n&&j<m){if(eq(a[i],b[j])){h[i]=1;i++;j++}else if(L[i+1][j]>=L[i][j+1])i++;else j++}return h}
function deaf(){if(rec){var r=rec;rec=null;try{r.onend=null;r.abort()}catch(e){}}var b=$('gcsMic');if(b){b.classList.remove('hot');b.textContent='Read it aloud'}}
function closeSay(){if(!panel)return;deaf();if(S)S.cancel();light('gcr-say',null);dark();panel.remove();panel=null;bar.style.display='';pad()}
function openSay(){halt();open(false);if(panel)return;bar.style.display='none';once('say-it-back');
 panel=el('div');panel.id='gcs';panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Say It Back');panel.innerHTML='<div class="in"><div class="top"><h2>Say It Back</h2><button type="button" id="gcsX">Close</button></div><div id="gcsB"></div></div>';document.body.appendChild(panel);$('gcsX').onclick=closeSay;
 if(SR&&ls('gsu-sb-yes')!=='1'){$('gcsB').innerHTML='<p><b>Before your microphone turns on, please read this.</b></p><p>This is optional. GSU does not record, receive or keep your voice. Your browser does the listening. In Chrome and Edge the sound goes to Google or Microsoft to be turned into text. Safari may use Apple\u2019s servers.</p><p>It checks whether the computer heard each word. It does not grade you. Computers can mishear accents, quiet voices and noisy rooms.</p><div class="b"><button type="button" class="go" id="gcsY">I understand. Turn it on.</button><button type="button" id="gcsN">No thanks</button></div>';$('gcsY').onclick=function(){ls('gsu-sb-yes','1');work()};$('gcsN').onclick=closeSay;$('gcsY').focus()}else work()}
function work(){$('gcsB').innerHTML='<p class="w" id="gcsW"></p><div class="s" id="gcsS"></div><p id="gcsM" role="status" style="margin:6px 0"></p><div class="b"><button type="button" class="go" id="gcsMic">Read it aloud</button><button type="button" id="gcsH">Hear it first</button><button type="button" id="gcsP">Back</button><button type="button" id="gcsN2">Next sentence</button></div>'+(SR?'<p class="w">Green means the computer heard the word. Underlined means it did not. Tap a word to hear it.</p>':'<p class="w">This browser cannot listen to speech, so it cannot check your words. You can still hear each sentence and read it aloud. Chrome and Edge can check your words.</p>');
 if(!SR)$('gcsMic').style.display='none';
 $('gcsMic').onclick=function(){if(rec)done();else listen()};
 $('gcsH').onclick=function(){deaf();if(!S)return;S.cancel();var s=sents[cur],u=speak(s.t);light('gcr-word',null);
  u.onboundary=function(e){if(e.name&&e.name!=='word')return;var n=s.t.slice(0,e.charIndex).split(/\s+/).filter(Boolean).length;words.forEach(function(w,i){w.e.style.background=i===n?'#F2C14E':'';w.e.style.color=i===n?'#000':''})};u.onend=u.onerror=function(){words.forEach(function(w){w.e.style.background=w.e.style.color=''})};setTimeout(function(){S.speak(u)},60)};
 $('gcsP').onclick=function(){if(cur>0){at(cur-1);load()}};$('gcsN2').onclick=function(){if(cur<sents.length-1){at(cur+1);load()}else $('gcsM').textContent='That was the last sentence of Chapter 1. Well done.'};
 if(cur>=sents.length)cur=0;load()}
function load(){if(!$('gcsS'))return;deaf();if(S)S.cancel();var s=sents[cur];at(cur);$('gcsW').textContent='Sentence '+(cur+1)+' of '+sents.length;$('gcsM').textContent='';var b=$('gcsS');b.innerHTML='';words=[];toks=[];own=[];
 s.t.split(' ').forEach(function(w,i){var e=el('span');e.textContent=w;e.style.cursor='pointer';e.onclick=function(){if(S){deaf();S.cancel();S.speak(speak(w.replace(/^[^\w]+|[^\w]+$/g,''),.7))}};b.appendChild(e);b.appendChild(document.createTextNode(' '));var p=parts(w),num=p.length&&p.every(function(x){return/^\d/.test(x)});words.push({e:e,p:p,c:p.length>0&&!num});p.forEach(function(x){toks.push(x);own.push(i)})});
 var r=range(s,0,s.t.length);light('gcr-say',r);if(r){var q=r.getBoundingClientRect(),room=innerHeight-panel.offsetHeight;if(q.top<70||q.bottom>room-10)scrollBy({top:q.top-Math.max(80,(room-q.height)/2),behavior:'smooth'})}}
function grade(t){var h=match(toks,parts(t)),need={},got={},n=0,g=0;toks.forEach(function(x,k){need[own[k]]=(need[own[k]]||0)+1;if(h[k])got[own[k]]=(got[own[k]]||0)+1});words.forEach(function(w,i){if(!w.c)return;n++;w.ok=need[i]===got[i];if(w.ok)g++;w.e.className=w.ok?'ok':''});return[g,n]}
function listen(){if(S)S.cancel();var fin='',all='',err='',r=new SR();rec=r;r.lang='en-US';r.continuous=true;r.interimResults=true;words.forEach(function(w){w.e.className=''});$('gcsMic').classList.add('hot');$('gcsMic').textContent='I\u2019m done';$('gcsM').textContent='Listening. Read the sentence now.';
 r.onresult=function(e){var mid='';for(var i=e.resultIndex;i<e.results.length;i++){if(e.results[i].isFinal)fin+=' '+e.results[i][0].transcript;else mid+=' '+e.results[i][0].transcript}all=fin+' '+mid;var q=grade(all);if(q[1]&&q[0]===q[1])done()};
 r.onerror=function(e){err=e.error};r.onend=function(){if(rec===r){rec=null;tell(all,err)}};r._t=function(){return all};try{r.start()}catch(x){rec=null;tell('','start')}}
function done(){var r=rec;if(!r)return;rec=null;r.onend=null;try{r.stop()}catch(e){}tell(r._t(),'')}
function tell(t,err){var b=$('gcsMic'),m=$('gcsM');if(!b)return;b.classList.remove('hot');b.textContent='Read it aloud';
 if(/not-allowed/.test(err)){m.textContent='The microphone is blocked. Allow it for this site in your browser settings. Listening and reading still work without it.';return}
 if(!String(t).trim()){m.textContent=err==='network'?'Your browser could not reach its speech service. Check the internet and try again.':'The computer did not hear anything. Move closer and try again.';return}
 var q=grade(t);words.forEach(function(w){if(w.c&&!w.ok)w.e.className='no'});m.textContent=q[0]===q[1]?'Every word was heard. Well read.':'The computer heard '+q[0]+' of '+q[1]+' words. Tap an underlined word to hear it, then try again.'}
$('gcrSib').onclick=openSay;

if(cur){at(cur);say.textContent='Your place is kept. Press Listen to carry on.'}
if(ls('gsu-cr-tuck'))tuck(true);pad();addEventListener('resize',pad);
window.GSU_CHAPTER_READER={version:'1.0.0',play:go,stop:halt,say:openSay,sentences:sents.length};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
