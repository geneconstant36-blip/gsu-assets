/* GSU TRY ONE NOW 1.1.0 (Dec 25 2026: adds From Risk to Reward, whose pages build themselves late, Computer Literacy lesson 1, and the front doors:
   Math, the free courses list, the framing reader, Entrepreneurship, TPM, Modern TPM, Biology.) 1.0.0 (Dec 25 2026, Claude, for the Chancellor: "Proceed and fix every page where a lesson is present and measured").
   WHY: on 290 lesson pages, at phone size, the first question sat a median of 9,700 pixels down, more than ten screens. Learners seldom reached it.
   WHAT: one box under the title asks a question from the lesson at once. Nothing is invented: a lesson page uses its own questions
   (window.GSU_LESSON.build or window.CLX.quiz); a class front page uses data/try-one/<class>.json, copied from its lessons;
   grades 5 and 8 math use the class's own question list. Grades 4, 6 and 7 have the Math Warm-Up instead.
   Good = 3 questions; Better = one from every part (on a front page, one from every lesson, 10 at most); Best = never ends (the Ouroboros).
   Miss once: a word of help and another try. Miss twice: the worked answer, and a button to the part that teaches it.
   The lesson's own check and its saved progress are not touched. Scores stay on the learner's device.
   COUNTS: tool "try-one"; micro finish "try one good" / "try one better" / "try one best 10".
   Loaded by gsuadsaccountsetup 1.5.41. Rollback: 1.5.40. */
(function(){
'use strict';
var tries0=0;(function boot(){if(/^\/from-risk-to-reward-\d+\/?$/.test(location.pathname)&&!(window.CLX&&window.CLX.quiz&&document.querySelector('#quiz .q'))){if(++tries0<80)setTimeout(boot,250);return}main0()})();
function main0(){
if(window.top!==window.self||document.getElementById('gsu-try')||document.getElementById('gsu-warm'))return;
var D=document,path=location.pathname.replace(/\/$/,''),L=window.GSU_LESSON,C=window.CLX||(window.GSU_CLU_L1_Q?{quiz:window.GSU_CLU_L1_Q}:null);
var HUB={'/ai-tpm-class':'ai-tpm','/biology-class':'biology','/building-maintenance-class':'building-maintenance','/civic-literacy-class':'civic-literacy','/computer-literacy-class':'computer-literacy','/every-way-class':'every-way','/first-americans-class':'first-americans','/hvac-class':'hvac','/hvac-trade':'hvac','/little-economy-class':'little-economy','/modern-tpm-class':'modern-tpm','/old-glory-class':'old-glory','/org-chart-class':'roc','/plumbing-class':'plumbing','/plumbing-basics':'plumbing','/residential-electrical-class':'residential-electrical','/residential-framing-class':'residential-framing','/solar-pv-class':'solar-pv','/solar-pv':'solar-pv','/basic-appliance-repair':'appliance-repair','/stonemasons-class':'stonemasons','/surprise-class':'surprise','/the-12-freedoms-class':'12-freedoms','/tpm-class':'tpm','/trades-geometry-class':'trades-geometry','/world-climb-class':'world-climb','/from-risk-to-reward-class':'from-risk-to-reward','/entrepreneurship':'from-risk-to-reward','/tpm':'tpm','/modern-tpm':'modern-tpm','/biology':'biology','/residential-framing-reader':'residential-framing','/mathification':'door-math','/free-courses-with-certificates':'door-courses'};
var GM=/^\/grade-([58])-math-class$/.exec(path);if(GM){GM=window['GSU_G'+GM[1]];if(!GM||!GM.lessons)return}
var hub=GM?'math':HUB[path],mode=L&&L.concepts&&L.build?'L':C&&C.quiz&&C.quiz.length?'C':hub?'H':'';
if(!mode)return;
function R(n){return Math.floor(Math.random()*n)}
function mix(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=R(i+1),t=a[i];a[i]=a[j];a[j]=t}return a}
function el(t,c,x){var e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;if(t==='button')e.type='button';return e}
function get(k){try{return+localStorage.getItem(k)||0}catch(e){return 0}}
function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function count(d){try{if(window.GSU_MICRO)window.GSU_MICRO.count('finish',d)}catch(e){}}
var used=false;
function tool(){if(used)return;used=true;
 try{var H=D.documentElement;if(window.GSU_ASIDE&&D.getElementById('gsa-b')&&!H.classList.contains('gsa-chat')){H.classList.add('gsa-in');sessionStorage.setItem('gsu_aside','1')}}catch(e){}
 try{window.dispatchEvent(new CustomEvent('gsu:tool-used',{detail:{tool:'try-one'}}))}catch(e){}}
/* reads 12, 12.5, 85%, $1,200, 12' 4 1/2", 7 3/8" (same rules as the lesson engine) */
function parse(s){s=String(s||'').trim().toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/\u2212/g,'-').replace(/[$,%]/g,'').trim();
 if(!s)return null;var x=s.match(/^(-?\d+(?:\.\d+)?|-?\.\d+)(?:\s*(?:parts|minutes|min|seconds|sec|hours|percent|people|pieces|studs|joists|sheets|boards|amps|volts|watts|square feet|sq ft|cubic yards|yards))?$/);if(x)return parseFloat(x[1]);
 var ft=0,r=s,m=r.match(/^(-?\d+(?:\.\d+)?)\s*(?:'|ft|feet|foot|f)\s*(.*)$/);if(m){ft=parseFloat(m[1]);r=m[2]}
 r=r.replace(/"|inches|inch|in/g,'').trim();if(!r)return m?ft:null;
 var mm=r.match(/^(\d+(?:\.\d+)?)\s+(\d+)\s*\/\s*(\d+)$/),i;
 if(mm)i=+mm[1]+mm[2]/mm[3];else if((mm=r.match(/^(\d+)\s*\/\s*(\d+)$/)))i=mm[1]/mm[2];else if(/^\d+(\.\d+)?$/.test(r))i=parseFloat(r);else return null;
 return ft+i/12}
/* the bare number, whatever unit follows it: 41", 14.2 A, 3.00x */
function plain(s){s=String(s||'').replace(/\u2212/g,'-').replace(/[$,]/g,'').trim();var m=s.match(/^(-?\d+)\s+(\d+)\s*\/\s*(\d+)/);if(m)return+m[1]+m[2]/m[3];m=s.match(/^(\d+)\s*\/\s*(\d+)/);if(m)return m[1]/m[2];m=s.match(/^-?(\d+(\.\d+)?|\.\d+)/);return m?parseFloat(m[0]):null}
/* null = cannot read it; feet and inches first, then the plain number when the answer has no feet in it */
function grade(o,t){var v=parse(t),p=plain(t),near=function(x){return x!==null&&Math.abs(x-o.n)<=o.t+1e-9};if(v===null&&p===null)return null;if(near(v))return true;if(/'/.test(o.s))return false;return near(p)||(/"$/.test(o.s)&&p!==null&&near(p/12))}
/* parts: [{name, get()->question, go()}]; question {q, o, a, y, n, t, s, p, h, w} */
var parts=[],bank=null;
function jump(id){var e=D.getElementById(id);if(!e)return;e.scrollIntoView({behavior:'smooth',block:'start'});try{e.classList.add('flash');setTimeout(function(){e.classList.remove('flash')},2200)}catch(x){}}
function fromL(o){var r={q:o.q,w:o.w,h:o.hint};if(o.opts){r.o=o.opts;r.a=o.ans;r.y=o.why}else{r.n=o.ans;r.t=o.tol||0;r.p=o.ph;r.s=o.fa?o.fa(o.ans):String(o.ans)}return r}
/* most learners have not read the lesson yet, so questions that ask what "the chapter" says wait until the others are used */
var CH=/\bchapter\b|\bthe book\b|\blesson\b/i;
function deal(a){var d=[];return function(){if(!d.length){d=mix(a);d=d.filter(function(q){return CH.test(q.q)}).concat(d.filter(function(q){return!CH.test(q.q)}))}return d.pop()}}
function fresh(id){var o,i;for(i=0;i<14;i++){o=L.build(id);if(o&&!CH.test(o.q))break}return fromL(o)}
function setup(){
 if(mode==='L')parts=L.concepts.map(function(c){return{name:c.name,get:function(){return fresh(c.id)},go:D.getElementById(c.id)?function(){jump(c.id)}:null}});
 if(mode==='C'){var by={},ord=[];C.quiz.forEach(function(q){if(!by[q.c]){by[q.c]=[];ord.push(q.c)}by[q.c].push({q:q.q,o:q.o,a:q.a,w:q.w})});
  parts=ord.map(function(c){var id='p'+String(c).replace(/\D/g,''),s=D.getElementById(id),h=s&&s.querySelector('h2');return{name:h?h.textContent.trim():'',get:deal(by[c]),go:h?function(){jump(id)}:null}})}
 if(mode==='H')parts=bank.lessons.map(function(x){return{name:x.l||'Lesson '+x.n+': '+x.t,get:deal(x.q),go:function(){if(location.hash&&location.hash===x.u)history.replaceState(null,'',location.pathname+location.search);location.href=x.u}}});
 parts=parts.filter(function(p){try{return!!p.get().q}catch(e){return false}})}
var css='#gsu-try#gsu-try{display:block;border:2px solid #C9A84C;border-radius:12px;background:#000;padding:16px;margin:16px 0 26px;color:#F5F1E8;font-family:Georgia,"Times New Roman",serif;clear:both;box-sizing:border-box;text-align:left;max-width:860px}'+
'#gsu-try#gsu-try.wide{margin:18px auto;width:calc(100% - 32px)}'+
'#gsu-try#gsu-try p{margin:0 0 10px;padding:0;font-size:17px;line-height:1.5;color:#F5F1E8;text-align:left;max-width:none}'+
'#gsu-try#gsu-try .wt{font:700 15px/1.35 Arial,sans-serif;color:#C9A84C;margin-bottom:8px}'+
'#gsu-try#gsu-try .wq{font-size:20px;line-height:1.42;margin-bottom:12px}#gsu-try#gsu-try .wf{white-space:pre-line}'+
'#gsu-try#gsu-try .wc,#gsu-try#gsu-try .wl{display:flex;flex-direction:column;gap:9px;margin:0 0 12px}'+
'#gsu-try#gsu-try button{font:400 17px/1.35 Arial,sans-serif;min-height:48px;padding:11px 14px;margin:0;border-radius:9px;border:2px solid #C9A84C;background:#000;color:#F5F1E8;cursor:pointer;text-align:left;text-transform:none;letter-spacing:0;box-sizing:border-box;width:auto}'+
'#gsu-try#gsu-try button:hover,#gsu-try#gsu-try button:focus-visible{border-color:#FFE9A8;outline:none}'+
'#gsu-try#gsu-try button.yes,#gsu-try#gsu-try button.gold,#gsu-try#gsu-try button.on{background:#C9A84C;color:#000}#gsu-try#gsu-try button.gold{font-weight:700}'+
'#gsu-try#gsu-try button.no{opacity:.45;text-decoration:line-through}'+
'#gsu-try#gsu-try .row{display:flex;flex-wrap:wrap;gap:9px;margin:0 0 10px}'+
'#gsu-try#gsu-try input{font:700 20px Arial,sans-serif;flex:1 1 150px;min-width:0;min-height:48px;padding:8px 12px;border-radius:9px;border:2px solid #C9A84C;background:#000;color:#F5F1E8;box-sizing:border-box;margin:0}#gsu-try#gsu-try input::placeholder{color:rgba(245,241,232,.6);font-weight:400;font-size:16px}'+
'#gsu-try#gsu-try .wr3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px;border-top:1px solid rgba(201,168,76,.35);padding-top:12px}'+
'#gsu-try#gsu-try .wr3 button{font-size:16px;font-weight:700;padding:8px 4px;text-align:center}#gsu-try#gsu-try .wr3 small{display:block;font:400 13px/1.25 Arial,sans-serif;margin-top:2px;color:inherit}'+
'#gsu-try#gsu-try .big{font-size:25px;color:#C9A84C}#gsu-try#gsu-try .ring{display:inline-block;width:44px;height:44px;border-radius:50%;vertical-align:middle;margin:0 10px 0 0}@media print{#gsu-try{display:none!important}}';
var box,ttl,main,tabs,subj='',road=0,n=0,first=0,miss=[],list=[],streak=0,K='gsu-try-'+path.slice(1);
function go(p,label){var b=el('button','gold',label);b.onclick=function(){p.go()};return b}
function begin(r){road=r;n=0;first=0;miss=[];streak=0;tabs.forEach(function(b,i){b.classList.toggle('on',i===r);b.setAttribute('aria-pressed',i===r)});
 var all=parts.map(function(_,i){return i});
 if(r===0)list=mode==='H'?[0].concat(mix(all.slice(1)).slice(0,2).sort(function(a,b){return a-b})):all.slice(0,3);
 else if(r===1)list=all.length>10?mix(all).slice(0,10).sort(function(a,b){return a-b}):all;
 while(r===0&&list.length<3)list.push(list[list.length-1]);
 ask()}
function dull(h){return!h||/chapter would defend|could defend|accountable for the outcome/i.test(h)}
function ask(){var pi=road===2?R(parts.length):list[n],pt=parts[pi],o=pt.get(),tries=0,over=false;main.textContent='';ttl.textContent='';
 if(road===2){var im=el('img','ring');im.src='https://read.globalsovereignuniversity.org/img/ouroboros-ring.jpg';im.alt='';im.width=im.height=44;ttl.appendChild(im);ttl.appendChild(D.createTextNode('In a row: '+streak+'. Your best: '+get(K+'-best')+'.'))}
 else ttl.textContent=(n===0&&!used?(subj?subj+'. ':'')+'Try one now. A wrong guess still helps you learn. ':'')+'Question '+(n+1)+' of '+list.length;
 main.appendChild(el('p','wq',o.q));var fb=el('p','wf'),opts=[];
 function missed(){if(miss.indexOf(pi)<0)miss.push(pi)}
 function win(){if(!tries){first++;streak++;if(road===2){if(streak>get(K+'-best'))put(K+'-best',streak);if(streak===10)count('try one best 10')}}else streak=0;end('Right. '+o.w,false)}
 function lose(lead){tries++;missed();if(tries===1){fb.textContent=lead}else{streak=0;opts.forEach(function(b){if(b._i===o.a)b.classList.add('yes')});end((o.n!=null?'The answer is '+o.s+'.\n':'')+o.w,true)}}
 function end(t,help){over=true;fb.textContent=t;var w=el('div','row'),nx=el('button','gold',road!==2&&n===list.length-1?'See how I did':'Next question');nx.onclick=function(){n++;if(road!==2&&n>=list.length)done();else ask()};w.appendChild(nx);
  if(help&&pt.go&&mode!=='H'){var t2=el('button','','Read the part that teaches this');t2.onclick=pt.go;w.appendChild(t2)}
  main.appendChild(w);try{nx.focus({preventScroll:true})}catch(e){}}
 if(o.o){var c=el('div','wc'),ix=o.o.map(function(_,i){return i}),last=/^(none|all|both|neither)\b/i;ix=mix(ix);ix=ix.filter(function(i){return!last.test(o.o[i])}).concat(ix.filter(function(i){return last.test(o.o[i])}));
  ix.forEach(function(i){var b=el('button','',o.o[i]);b._i=i;opts.push(b);b.onclick=function(){if(over)return;tool();
   if(i===o.a){b.classList.add('yes');win()}else{b.classList.add('no');b.disabled=true;var y=o.y&&o.y[i];lose('Not yet. '+(y?String(y).replace(/^Not this one\.\s*/i,'')+' ':dull(o.h)?'':o.h+' ')+'Try again.')}};c.appendChild(b)});
  main.appendChild(c);main.appendChild(fb)}
 else{var f=el('form','row'),inp=el('input'),ck=el('button','gold','Check');ck.type='submit';inp.type='text';inp.autocomplete='off';inp.placeholder=o.p||'Your answer';inp.setAttribute('aria-label','Your answer');f.appendChild(inp);f.appendChild(ck);
  f.onsubmit=function(e){e.preventDefault();if(over)return;var g=grade(o,inp.value);tool();if(g===null){fb.textContent='Type your answer as a number'+(o.p?', like this: '+o.p.replace(/^e\.g\.\s*/i,''):'')+'.';return}
   if(g)win();else lose('Not yet. '+(dull(o.h)?'':o.h+' ')+'Try again.')};
  main.appendChild(f);main.appendChild(fb)}}
function done(){var k=K+'-last'+road,old=get(k);ttl.textContent='How you did';main.textContent='';
 main.appendChild(el('p','big',first+' of '+list.length+' right on the first try'));
 if(old)main.appendChild(el('p','','Last time '+(old-1)+', today '+first+'.'+(first>old-1?' You are getting stronger.':'')));
 put(k,first+1);count('try one '+(road?'better':'good'));
 var w=el('div','wl'),ms=miss.slice().sort(function(a,b){return a-b}).filter(function(i){return parts[i].go&&parts[i].name});
 if(ms.length){main.appendChild(el('p','',mode==='H'?(bank.one?'Here is where to learn what you missed.'+(ms.length>1?' Start with the first.':''):ms.length>1?'These lessons teach what you missed. Start with the first.':'This lesson teaches what you missed.'):(ms.length>1?'These parts of the lesson teach what you missed. Start with the first.':'This part of the lesson teaches what you missed.')));
  ms.slice(0,3).forEach(function(i){w.appendChild(go(parts[i],(mode==='H'?'Open ':'Read: ')+parts[i].name))})}
 else if(!road&&parts.length>1){main.appendChild(el('p','','You did not miss any. Try Better: '+(mode==='H'?'one from '+(parts.length>10?'ten '+many+'.':'every '+one+'.'):'one from every part of this lesson.')));var up=el('button','gold','Try Better');up.onclick=function(){begin(1)};w.appendChild(up)}
 else{main.appendChild(el('p','',mode==='H'?'You did not miss any. Open a '+one+', or try Best.':'You did not miss any. Read on for the reasons behind each answer.'));if(parts[0].go)w.appendChild(go(parts[0],mode==='H'?'Open '+parts[0].name:'Start the lesson'))}
 var ag=el('button','','Go again');ag.onclick=function(){begin(road)};w.appendChild(ag);main.appendChild(w)}
/* under the title; when a tall picture pushes the title down the page, above the picture instead */
function Y(e){return e.getBoundingClientRect().top+window.pageYOffset}
function place(){var hs=[].filter.call(D.querySelectorAll('h1'),function(h){return h.offsetHeight>5&&h.offsetWidth>40}),h=hs[0];if(!h)return false;
 if(Y(h)<1000){h.parentNode.insertBefore(box,h.nextSibling);var z=box.getBoundingClientRect();if(z.width<Math.min(320,innerWidth*.78)||z.right>innerWidth+1)box.remove();else return true}
 var e=h,b=D.body;while(e.parentNode&&e.parentNode!==b&&!/^(MAIN)$/.test(e.parentNode.tagName)&&Y(e.parentNode)>260)e=e.parentNode;
 var s=e;while(s.previousElementSibling){var q=s.previousElementSibling;if(/^(SCRIPT|STYLE|LINK)$/.test(q.tagName)||!q.offsetHeight){s=q;continue}if(Y(q)<250||q.closest('nav,header')||q.querySelector('nav,.gn-announce'))break;s=q}
 s.parentNode.insertBefore(box,s);box.className='wide';subj=h.textContent.replace(/\s+/g,' ').split(':')[0].trim();if(subj.length>44)subj='';return true}
var one='lesson',many='lessons';
function start(){if(bank&&bank.one){one=bank.one;many=one==='class'?'classes':one+'s'}setup();if(!parts.length)return;
 var st=D.createElement('style');st.textContent=css;D.head.appendChild(st);
 box=D.createElement('section');box.id='gsu-try';box.setAttribute('aria-label','Try one now');box.innerHTML='<p class="wt"></p><div class="wm" aria-live="polite"></div><div class="wr3"></div>';
 ttl=box.querySelector('.wt');main=box.querySelector('.wm');
 var t=[['Good','3 questions'],['Better',mode==='H'?(parts.length>10?'ten '+many:'every '+one):'every part'],['Best','never ends']],w=box.querySelector('.wr3');
 tabs=t.map(function(x,i){var b=el('button','',x[0]);b.appendChild(el('small','',x[1]));b.onclick=function(){tool();begin(i)};w.appendChild(b);return b});
 if(!place())return;begin(0);window.__gsuTry={mode:mode,parts:parts,grade:grade}}
function run(){if(mode!=='H')return start();if(GM){bank={lessons:GM.lessons.map(function(x){return{n:x.n,u:'#lesson-'+x.n,t:x.title,q:x.quiz.map(function(q){return{q:q.q,o:q.c,a:q.a,w:q.w}})}})};return start()}fetch('https://read.globalsovereignuniversity.org/data/try-one/'+hub+'.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){bank=j;start()}).catch(function(){})}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',run);else run();
}
})();
