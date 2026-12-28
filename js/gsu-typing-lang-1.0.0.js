/* GSU typing practice in other languages: engine v1.0.0, Dec 27 2026.
   One file, no libraries, no network calls. Pages are made by tools/typing-lang/build.py, which puts the language
   data (#tl-data) and the keyboard layout (#tl-layout) in the page as JSON. How to add a language: tools/typing-lang/README.md
   Part 1 (core) is plain logic and also runs in node for the tests. Part 2 draws the page. */
(function(){
'use strict';
/* ---------- Part 1: core ---------- */
var ROWS=[
 ['Backquote','Digit1','Digit2','Digit3','Digit4','Digit5','Digit6','Digit7','Digit8','Digit9','Digit0','Minus','Equal'],
 ['KeyQ','KeyW','KeyE','KeyR','KeyT','KeyY','KeyU','KeyI','KeyO','KeyP','BracketLeft','BracketRight','Backslash'],
 ['KeyA','KeyS','KeyD','KeyF','KeyG','KeyH','KeyJ','KeyK','KeyL','Semicolon','Quote'],
 ['KeyZ','KeyX','KeyC','KeyV','KeyB','KeyN','KeyM','Comma','Period','Slash'],
 ['Space']];
var ROWOF={};ROWS.forEach(function(r,i){r.forEach(function(c){ROWOF[c]=i})});
var US={Backquote:'`',Minus:'-',Equal:'=',BracketLeft:'[',BracketRight:']',Backslash:'\\',Semicolon:';',Quote:"'",Comma:',',Period:'.',Slash:'/',Space:'Space'};
function usName(code){return US[code]||code.replace(/^(Key|Digit)/,'')}
function nfc(s){return s?s.normalize('NFC'):s}

/* A layout turned into "steps": what comes out, and the key presses that make it.
   Keys a US-shape keyboard does not have (not in ROWS) still work when pressed, but are never lit. */
function makeLayout(raw){
 var L={keys:{},dead:{},steps:{}},d,b,c,i,o,single={};
 for(c in raw.keys)L.keys[c]=raw.keys[c].map(nfc);
 if(!L.keys.Space)L.keys.Space=[' ',' ','',''];
 for(d in (raw.dead||{})){L.dead[d]={};for(b in raw.dead[d])L.dead[d][nfc(b)]=nfc(raw.dead[d][b])}
 function cost(l){return [1,1.01,2.5,2.6][l]}
 function add(s){(L.steps[s.out.charAt(0)]=L.steps[s.out.charAt(0)]||[]).push(s)}
 for(c in L.keys){if(!(c in ROWOF))continue;
  for(i=0;i<4;i++){o=L.keys[c][i];if(!o)continue;
   var p={k:{code:c,shift:i%2===1,altgr:i>1},cost:cost(i)};
   if(!single[o]||single[o].cost>p.cost)single[o]=p}}
 for(o in single)if(!L.dead[o])add({out:o,seq:[single[o].k],cost:single[o].cost});
 for(d in L.dead){if(!single[d])continue;
  for(b in L.dead[d])if(single[b]&&!L.dead[b])add({out:L.dead[d][b],seq:[single[d].k,single[b].k],cost:single[d].cost+single[b].cost})}
 return L}

/* Which keys type this text: the cheapest list of steps from every place in the text to its end.
   allow(step) says whether a key that types several letters at once may be lit yet. null = a place that cannot be typed. */
function plan(L,text,allow){
 var n=text.length,best=new Array(n+1),i,j,s,list,c;best[n]={cost:0,step:null};
 for(i=n-1;i>=0;i--){best[i]=null;list=L.steps[text.charAt(i)]||[];
  for(j=0;j<list.length;j++){s=list[j];
   if(text.substr(i,s.out.length)!==s.out||!best[i+s.out.length])continue;
   c=s.cost+best[i+s.out.length].cost;
   if(s.seq.length===1&&s.out.length>1&&allow&&!allow(s))c+=100;
   if(!best[i]||c<best[i].cost)best[i]={cost:c,step:s}}}
 return best}
function steps(L,text,allow){var b=plan(L,text,allow),i=0,out=[];while(i<text.length){if(!b[i])return null;out.push(b[i].step);i+=b[i].step.out.length}return out}

/* A key that types several letters at once (Arabic lam-alef, Hindi joined letters) is lit only when its text is in
   this key lesson or an earlier one. Until then the single letters are lit. Both ways of typing are always right. */
function multiRule(goodLessons,upTo){
 var all=goodLessons.slice(0,upTo+1).map(function(l){return l.items.map(function(it){return nfc(typeof it==='string'?it:it.t||'')}).join(' ')}).join(' ');
 return function(s){return all.indexOf(s.out)>=0}}

/* One key press on the layout. st={pos,pending}; pending is a dead key waiting for its letter. */
function press(L,text,st,code,shift,altgr){
 var a=L.keys[code],o=a?a[(altgr?2:0)+(shift?1:0)]:'',r,b,pos=st.pos;
 function bad(){return {ok:false,pos:pos,pending:st.pending}}
 if(!o)return bad();
 if(st.pending){r=L.dead[st.pending][o];
  return r&&text.substr(pos,r.length)===r?{ok:true,pos:pos+r.length,pending:''}:bad()}
 if(L.dead[o]){for(b in L.dead[o]){r=L.dead[o][b];if(text.substr(pos,r.length)===r)return {ok:true,pos:pos,pending:o}}return bad()}
 return text.substr(pos,o.length)===o?{ok:true,pos:pos+o.length,pending:''}:bad()}

/* Spelling (pinyin, romaji): every way the letters so far can be read is kept. So after one "n" for the choices "nn|n",
   a second "n" makes "nn", and a key that begins the next unit takes the single "n" as done. */
function choices(u){return u[1].split('|')}
function spellStart(){return [{u:0,b:''}]}
function spellPress(units,states,ch){
 var next=[],seen={},tail='';
 function add(u,b){var k=u+'/'+b;if(!seen[k]){seen[k]=1;next.push({u:u,b:b})}}
 states.forEach(function(s){if(s.u>=units.length)return;
  choices(units[s.u]).forEach(function(c){var b=s.b+ch;if(!ch||c.substr(0,b.length)!==b)return;if(c===b)add(s.u+1,'');else add(s.u,b)})});
 var top=spellTop(next);
 if(top&&top.u===units.length)next.forEach(function(s){if(s.u<units.length)choices(units[s.u]).forEach(function(c){if(c.length>s.b.length&&c.substr(0,s.b.length)===s.b)tail+=c.charAt(s.b.length)})});
 return {ok:!!next.length,states:next.length?next:states,tail:tail}}
function spellTop(states){var t=null;states.forEach(function(s){if(!t||s.u>t.u||(s.u===t.u&&s.b.length>t.b.length))t=s});return t}
function spellNext(units,states){var t=spellTop(states),i,c;if(!t||t.u>=units.length)return '';c=choices(units[t.u]);
 for(i=0;i<c.length;i++)if(c[i].length>t.b.length&&c[i].substr(0,t.b.length)===t.b)return c[i].charAt(t.b.length);return ''}

/* Phones often type curly quotes, wide punctuation or special spaces: count them as the plain ones. One character in, one out. */
var FOLD={'\u2018':"'",'\u2019':"'",'\u201b':"'",'\u201c':'"','\u201d':'"','\u00a0':' ','\u202f':' ','\u3000':' ','\u3002':'.','\uff0e':'.','\uff61':'.','\uff0c':',','\u3001':',','\uff1f':'?','\uff01':'!','\uff1a':':','\uff1b':';','\u2013':'-','\u2014':'-'};
function fold(s){return nfc(s).replace(/[\s\S]/g,function(c){return FOLD[c]||c})}

var core={ROWS:ROWS,makeLayout:makeLayout,plan:plan,steps:steps,multiRule:multiRule,press:press,spellStart:spellStart,spellPress:spellPress,spellTop:spellTop,spellNext:spellNext,fold:fold,usName:usName};
if(typeof module!=='undefined'&&module.exports)module.exports=core;
if(typeof document==='undefined')return;

/* ---------- Part 2: the page ---------- */
var D=JSON.parse(document.getElementById('tl-data').textContent),L=makeLayout(JSON.parse(document.getElementById('tl-layout').textContent)),
 SPELL=D.mode==='spell',U=D.ui,KEY='gsu-typing-'+D.code,
 touch=!!(window.matchMedia&&matchMedia('(pointer: coarse)').matches);
function $(i){return document.getElementById('tl-'+i)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function nat(s){return '<span class="nt" lang="'+D.code+'" dir="'+D.dir+'">'+esc(s)+'</span>'}
/* French puts a space before ? ! : ; and inside its quotation marks. For display only, keep that space on the same line. */
function glue(s){return s.replace(/ (?=[?!:;\u00bb])/g,'\u00a0').replace(/\u00ab /g,'\u00ab\u00a0')}
var LEV=['good','better','best'],BY={good:[],better:[],best:[]};
D.lessons.forEach(function(l){BY[l.level].push(l)});
var S={level:'good',li:0,way:touch&&!SPELL?'b':'a',round:[],ri:0,slips:0,rights:0,t0:0,ms:0,over:false,said:0},
 text='',units=null,map=null,pos=0,pending='',spell=null,tail='',item=null,best=null,allow=null,timer=0,composing=false,used=false;

function lesson(){return BY[S.level][S.li]}
/* Typing goes through the text field in way (b), and on phones for the plain letters of pinyin and romaji. */
function field(){return S.way==='b'||(SPELL&&touch)}
function store(id,v){try{var o=JSON.parse(localStorage.getItem(KEY)||'{}');if(v){o[id]=v;localStorage.setItem(KEY,JSON.stringify(o))}return o[id]||null}catch(e){return null}}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}

/* ---- rounds ---- */
function begin(same){
 var l=lesson();clearInterval(timer);timer=0;
 if(!same){S.round=S.level==='good'?l.items.slice():shuffle(l.items);if(S.level==='better')S.round=S.round.slice(0,12)}
 S.ri=0;S.slips=0;S.rights=0;S.t0=0;S.ms=0;S.over=false;S.said=0;tail='';
 allow=SPELL?null:multiRule(BY.good,S.level==='good'?S.li:BY.good.length-1);
 $('play').style.display='block';$('result').style.display='none';
 $('stop').style.display=S.level==='best'?'inline-block':'none';$('ring').style.display=S.level==='best'?'flex':'none';
 var p=store(l.id);$('last').textContent=p?'Last time: '+p.wpm+' words a minute, '+p.acc+'% right, '+p.slips+(p.slips===1?' slip':' slips'):'';
 load();stats()}
function load(){
 item=S.round[S.ri];pos=0;pending='';
 if(SPELL){units=item.u;text=units.map(function(u){return u[0]}).join('');map=[];units.forEach(function(u,i){for(var k=0;k<u[0].length;k++)map.push(i)});spell=spellStart()}
 else{text=nfc(typeof item==='string'?item:item.t);best=plan(L,text,allow)}
 $('in').value='';draw()}
function advance(){
 S.ri++;S.said++;
 if(S.level==='best'){
  if(S.ri>=S.round.length){var last=S.round[S.round.length-1];S.round=shuffle(lesson().items);if(S.round[0]===last&&S.round.length>1)S.round.push(S.round.shift());S.ri=0}
  load();return}
 if(S.ri>=S.round.length)finish();else load()}
function finish(){
 S.ms=S.t0?Date.now()-S.t0:0;S.over=true;clearInterval(timer);timer=0;stats();
 var r=nums(),l=lesson();store(l.id,{wpm:r.wpm,acc:r.acc,slips:S.slips});
 $('rwpm').textContent=r.wpm;$('racc').textContent=r.acc+'%';$('rtime').textContent=r.time;$('rslips').textContent=S.slips;
 $('rwhat').textContent=S.level==='best'?'You typed '+S.said+(S.said===1?' sentence.':' sentences.'):'You finished: '+l.english+'.';
 $('play').style.display='none';$('result').style.display='block';
 try{$('result').focus({preventScroll:true});$('result').scrollIntoView({block:'center'})}catch(e){}
 if(!used){used=true;
  try{window.dispatchEvent(new CustomEvent('gsu:tool-used',{detail:{tool:'typing-'+D.code}}))}catch(e){}
  try{if(window.GSU_MICRO)window.GSU_MICRO.count('finish','typing '+D.code+' '+S.level)}catch(e){}}}
function nums(){
 var ms=S.over?S.ms:S.t0?Date.now()-S.t0:0,s=Math.floor(ms/1000),all=S.rights+S.slips;
 return {wpm:ms>1500?Math.round(S.rights/5/(ms/60000)):0,acc:all?Math.floor(S.rights/all*100):100,time:Math.floor(s/60)+':'+('0'+s%60).slice(-2)}}
function stats(){var n=nums();$('wpm').textContent=n.wpm;$('acc').textContent=n.acc+'%';$('time').textContent=n.time;$('slips').textContent=S.slips}
function tick(){if(!S.t0){S.t0=Date.now();timer=setInterval(stats,500)}}

/* ---- typing ---- */
function right(n){tick();S.rights+=n}
function keyEl(c){return document.querySelector('.tl-k[data-c="'+c+'"]')}
function slip(code){tick();S.slips++;stats();flash($('box'));var k=code&&keyEl(code);if(k)flash(k)}
function flash(el){el.classList.remove('bad');void el.offsetWidth;el.classList.add('bad');clearTimeout(el._t);el._t=setTimeout(function(){el.classList.remove('bad')},380)}

/* Way (a): the page reads which key was pressed and does the work of the layout itself. */
function onKey(e){
 if(S.over||field())return;
 var c=e.code,alt=(e.getModifierState&&e.getModifierState('AltGraph'))||(e.ctrlKey&&e.altKey)||(e.altKey&&needAlt());
 if(c==='Escape'){$('box').blur();return}
 if(c==='Backspace'){e.preventDefault();return}
 if(e.metaKey||(!alt&&(e.ctrlKey||e.altKey)))return;
 var np=/^Numpad[0-9]$/.test(c)&&/^[0-9]$/.test(e.key);
 if(!np&&!L.keys[c]){if(!c&&e.key&&e.key.length===1)$('note').style.display='block';return}
 e.preventDefault();if(e.repeat)return;
 if(SPELL){letter(c,np?e.key:L.keys[c][e.shiftKey?1:0]);stats();return}
 var r=np?(!pending&&text.charAt(pos)===e.key?{ok:true,pos:pos+1,pending:''}:{ok:false}):press(L,text,{pos:pos,pending:pending},c,e.shiftKey,!!alt);
 if(!r.ok){slip(c);return}
 pos=r.pos;pending=r.pending;right(1);
 if(pos>=text.length)advance();else draw();
 stats()}
function needAlt(){var k=nextKeys()[0];return !!(k&&k.altgr)}
function letter(c,ch){
 ch=(ch||'').toLowerCase();var r=spellPress(units,spell,ch);
 if(!r.ok){
  if(tail&&tail.indexOf(ch)>=0&&spell.length===1&&!spell[0].u&&!spell[0].b){tail='';return true}   /* second n of "nn" after the item was already done */
  slip(c);return false}
 tail=r.tail;spell=r.states;pos=spellTop(spell).u;right(1);
 if(pos>=units.length)advance();else draw();
 return true}

/* The text field: what the device's own keyboard types. Wrong text never stays in it. */
function feed(v){
 v=fold(v).replace(/[\r\n]/g,'');var i,c,u;
 for(i=0;i<v.length&&!S.over;i++){c=v.charAt(i);
  if(S.way==='a'){
   if(c===' '&&v.length>1&&spellNext(units,spell)!==' ')continue;
   if(!letter(codeFor(c.toLowerCase()),c))break;
   continue}
  if(c!==fold(text.charAt(pos))){
   if(i===0||c!==' ')slip(SPELL?'':codeFor(c));   /* a phone may add a space by itself after a word it completes */
   break}
  u=SPELL?units[map[pos]]:null;pos++;
  right(u?(pos>=text.length||map[pos]!==map[pos-1]?choices(u)[0].length:0):1);
  if(pos>=text.length)advance();else draw()}
 stats()}
function codeFor(ch){var s=stepFor(ch);return s?s.seq[s.seq.length-1].code:''}
function stepFor(ch){return (L.steps[ch]||[]).filter(function(x){return x.out===ch})[0]}
var WAIT=/^(ko|vi|zh|ja)/.test(D.code);
function onInput(e){
 var f=$('in'),v=f.value;
 if(!v)return;
 if(S.over||!field()){f.value='';return}
 if(composing||(e&&e.isComposing)){
  var fv=fold(v),odd=/[A-Za-z]/.test(fv)&&!/[A-Za-z]/.test(text);
  /* Phone keyboards hold a whole word open until the space key, so take the letters one by one as they come.
     Languages whose characters are still being built (Chinese, Japanese, Korean, Vietnamese) wait until the word is settled. */
  if(S.way==='a'||(touch&&!WAIT&&!odd)||fv===fold(text.slice(pos))){composing=false;f.value='';feed(v)}
  return}
 f.value='';feed(v)}
function onEnd(){composing=false;setTimeout(function(){onInput()},0)}

/* ---- drawing ---- */
function nextStep(){return SPELL||pos>=text.length?null:best[pos]&&best[pos].step}
function nextKeys(){
 if(S.over)return [];
 if(SPELL){if(S.way==='b')return [];var ss=stepFor(spellNext(units,spell));return ss?ss.seq:[]}
 var st=nextStep(),d,b,q;if(!st)return [];
 if(!pending)return st.seq;
 d=L.dead[pending];
 for(b in d)if(text.substr(pos,d[b].length)===d[b]&&(q=stepFor(b)))return q.seq;
 return []}
var NAMES={' ':'Space','\u00a0':'','\u200c':'ZWNJ','\u200d':'ZWJ','\u200e':'','\u200f':''};
function show(s){return s in NAMES?NAMES[s]:/^\p{M}/u.test(s)?'\u25cc'+s:s}
function draw(){
 var h='',box=$('text'),typed='',p=0,cur;
 if(SPELL){cur=S.way==='a'?pos:map[pos];
  h=units.map(function(u,i){   /* a kana reading gets the letters to type under it */
   var rd=u[2]||(/[a-z]/.test(u[1])?choices(u)[0]:'');
   return '<span class="u '+(i<cur?'d':i===cur?'c':'r')+'"><span class="uc">'+(u[0]===' '?'&nbsp;':esc(u[0]))+'</span><span class="ur">'+(rd?esc(rd):'&nbsp;')+'</span>'+(rd&&!/\p{Script=Latin}/u.test(rd)?'<span class="ur" lang="en">'+esc(choices(u)[0])+'</span>':'')+'</span>'}).join('');
  if(S.way==='a')typed=spellTop(spell).b}
 else if(D.join)h=glue(text).split(' ').map(function(w){var a=p,b=p+w.length,on;p=b+1;on=pos>=a&&pos<=b;
   if(on)typed=text.slice(a,pos);
   return '<span class="'+(pos>b?'d':on?'c':'r')+'">'+esc(w)+'</span>'}).join(' ');
 else{cur=glue(text);h='<span class="d">'+esc(cur.slice(0,pos))+'</span><span class="c">'+esc(cur.charAt(pos))+'</span><span class="r">'+esc(cur.slice(pos+1))+'</span>'}
 box.innerHTML=h;box.className='tl-text '+S.level+(SPELL?' spell':'');
 $('typedline').style.display=D.join||(SPELL&&S.way==='a')?'block':'none';$('typed').textContent=typed||'\u00a0';
 var en=item.en,n=S.ri+1,t=S.round.length;$('mean').style.display=en?'block':'none';$('en').textContent=en||'';
 $('count').textContent=S.level==='good'?'Line '+n+' of '+t:S.level==='better'?'Word '+n+' of '+t:'Sentence '+(S.said+1);
 drawNext()}
function drawNext(){
 document.querySelectorAll('.tl-k.nx').forEach(function(k){k.classList.remove('nx')});
 if(SPELL&&S.way==='b'){var u=units[map[pos]];$('big').textContent=u[0];$('how').textContent=u[2]?'Reading: '+u[2]:'';return}
 var ks=nextKeys(),k=ks[0];
 if(!k){$('big').textContent='';$('how').textContent='';return}
 function light(c){var e=keyEl(c);if(e)e.classList.add('nx')}
 light(k.code);if(k.shift)light(/^(Backquote|Digit[1-5]|Key[QWERTASDFGZXCVB])$/.test(k.code)?'ShiftRight':'ShiftLeft');if(k.altgr)light('AltRight');
 var a=L.keys[k.code],lab=a[(k.altgr?2:0)+(k.shift?1:0)],us=usName(k.code),plain=k.code==='Space'?'the space bar':show(a[0]),
  hold=k.shift&&k.altgr?'Hold Shift and AltGr (right Alt), then press ':k.shift?'Hold Shift and press ':k.altgr?'Hold AltGr (right Alt) and press ':'Press ',
  where=!(touch&&S.way==='b')&&k.code!=='Space'&&us.toLowerCase()!==a[0].toLowerCase()?' (the '+us+' key on a U.S. keyboard)':'',how;
 if(ks.length===2){var b=ks[1];how='First the mark '+lab+': '+hold.charAt(0).toLowerCase()+hold.slice(1)+plain+where+'. Then '+(b.shift?'Shift and ':'')+(b.code==='Space'?'the space bar':show(L.keys[b.code][0]))+'.'}
 else how=(pending?'Now the letter: '+hold.charAt(0).toLowerCase()+hold.slice(1):hold)+plain+where;
 var out=SPELL?lab:nextStep().out;
 $('big').textContent=out===' '?'\u2423':show(out);$('how').textContent=how}
function drawKeys(){
 var need={};
 if(!SPELL)D.lessons.forEach(function(l,n){l.items.forEach(function(it){(steps(L,nfc(typeof it==='string'?it:it.t),multiRule(BY.good,BY.good.length))||[]).forEach(function(s){s.seq.forEach(function(k){if(k.altgr)need[k.code+(k.shift?3:2)]=1})})})});
 var anyAlt=Object.keys(need).length>0,off=[0,1.5,1.75,2.25],W=14.5,h='';
 function key(c,x,w,inner,cls){return '<div class="tl-k '+(cls||'')+'" data-c="'+c+'" style="left:'+(x/W*100).toFixed(3)+'%;width:calc('+(w/W*100).toFixed(3)+'% - var(--gap))">'+inner+'</div>'}
 ROWS.slice(0,4).forEach(function(r,ri){h+='<div class="tl-r">';
  if(ri===3)h+=key('ShiftLeft',0,2.25,'<b class="m">Shift</b>','mod');
  r.forEach(function(c,i){var a=L.keys[c]||['','','',''],m='<b>'+esc(show(a[0]))+'</b>',al=need[c+2]?a[2]:need[c+3]?a[3]:'';
   if(a[1]&&a[1]!==a[0])m+='<i>'+esc(show(a[1]))+'</i>';
   if(al)m+='<u>'+esc(show(al))+'</u>';
   h+=key(c,off[ri]+i,1,m,(c==='KeyF'||c==='KeyJ'?'home ':'')+(al?'three':''))});
  if(ri===3)h+=key('ShiftRight',12.25,2.25,'<b class="m">Shift</b>','mod');
  h+='</div>'});
 h+='<div class="tl-r">'+key('Space',4,6,'<b class="m">Space</b>','mod')+(anyAlt?key('AltRight',10,2.25,'<b class="m">AltGr</b>','mod'):'')+'</div>';
 $('kb').innerHTML=h;$('altnote').style.display=anyAlt?'block':'none'}
function picker(){
 LEV.forEach(function(v){$(v).className=v===S.level?'on':'';$(v).setAttribute('aria-pressed',v===S.level)});
 $('pick').innerHTML=BY[S.level].map(function(l,i){return '<button type="button" data-i="'+i+'" class="'+(i===S.li?'on':'')+'" aria-pressed="'+(i===S.li)+'">'+(S.level==='good'?(i+1)+'. ':'')+esc(l.english)+nat(l.native)+'</button>'}).join('')}
function way(){
 ['a','b'].forEach(function(w){$('way'+w).className=S.way===w?'on':'';$('way'+w).setAttribute('aria-pressed',S.way===w)});
 var f=field();$('inwrap').style.display=f?'block':'none';$('box').tabIndex=f?-1:0;$('box').classList.toggle('byfield',f);
 $('in').lang=S.way==='b'?D.code:'en';$('in').placeholder=S.way==='b'?'Type here':'Type the letters here';
 $('phone').style.display=touch&&f&&(S.way==='a'||!SPELL)?'block':'none';$('note').style.display='none'}
function focus(){try{(field()?$('in'):$('box')).focus({preventScroll:true})}catch(e){}}
function go(level,li){S.level=level;S.li=li;picker();begin();focus()}
function toPanel(){$('panel').scrollIntoView({block:'start'})}

LEV.forEach(function(v){$(v).onclick=function(){go(v,0)}});
$('pick').onclick=function(e){var b=e.target.closest('button');if(b)go(S.level,+b.dataset.i)};
['a','b'].forEach(function(w){$('way'+w).onclick=function(){S.way=w;way();begin(true);focus()}});
$('again').onclick=function(){begin(true);focus();toPanel()};
$('next').onclick=function(){
 var v=S.level,i=S.li;
 if(v==='good'){if(++i>=BY.good.length){v='better';i=0}}
 else if(v==='better')i=(i+1)%BY.better.length;
 go(v,i);toPanel()};
$('stop').onclick=function(){if(S.said)finish();else{begin(true);focus()}};
$('box').addEventListener('keydown',onKey);
$('box').addEventListener('click',focus);
$('in').addEventListener('compositionstart',function(){composing=true});
$('in').addEventListener('compositionend',onEnd);
$('in').addEventListener('input',onInput);
$('in').addEventListener('keydown',function(e){if(e.key==='Enter')e.preventDefault()});
if(touch)document.documentElement.classList.add('tl-touch');
if(touch)$('waya').innerHTML='Show me the keys'+(SPELL?'':' (needs a real keyboard)')+nat(U.showkeys.replace(/\s*[(\uff08][^)\uff09]*[)\uff09]\s*/g,''));
drawKeys();picker();way();begin();
window.__gsuTL={core:core,
 state:function(){return {level:S.level,lesson:lesson().id,done:S.over,slips:S.slips,text:text,pos:pos,mode:S.way,said:S.said,line:S.ri,typing:D.mode}},
 nextKeys:function(){return nextKeys().map(function(k){return {code:k.code,shift:k.shift,altgr:k.altgr}})}};
})();
