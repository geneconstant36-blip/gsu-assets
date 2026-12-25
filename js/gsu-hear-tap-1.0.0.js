/* GSU HEAR IT, TAP IT 1.0.0 (Dec 25 2026, Claude, for the Chancellor: "Proceed and fix every page where a lesson is present and measured").
   WHY: /adult-literacy-lab had 164 views and 16 tool uses in 28 days. On a phone the first button to try was two screens down, past many words.
   People who find reading hard met reading first. This box needs almost none: press the speaker, hear a word, tap the word.
   Good = 5 short words; Better = 5 longer everyday words; Best = never ends. A miss says both words aloud and lets them try again.
   Uses the voice built into the device. No voice on the device: the box does not appear. Nothing is sent; no score is shown to anyone.
   COUNTS: tool "hear-tap"; micro finish "hear tap good" / "better" / "best 10". Loaded by gsuadsaccountsetup 1.5.40. Rollback: 1.5.39. */
(function(){
'use strict';
var D=document,sy=window.speechSynthesis;if(window.top!==window.self||!sy||!window.SpeechSynthesisUtterance||D.getElementById('gsu-hear'))return;
var A=['stop step shop','push pull bush','open over oven','bus bug but','milk mill mile','sale safe salt','pay day play','help held hello','bank back band','call ball cell','name same game','work word walk','home hope house','food foot good','rent sent rest','gas bag gap','water later wafer','exit edit extra','card car cart','left lift last'],
B=['entrance exercise ounce','medicine magazine machine','appointment apartment department','signature significant signal','prescription description subscription','emergency energy emotion','deposit deliver dispose','insurance instance entrance','address adult across','receipt recipe recent','caution cushion auction','pharmacy family farmer','interview internet intersection','schedule school shadow','application appliance apology','employee empty enjoy'];
function R(n){return Math.floor(Math.random()*n)}
function mix(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=R(i+1),t=a[i];a[i]=a[j];a[j]=t}return a}
function el(t,c,x){var e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;if(t==='button')e.type='button';return e}
function get(){try{return+localStorage.getItem('gsu-hear-best')||0}catch(e){return 0}}
function put(v){try{localStorage.setItem('gsu-hear-best',v)}catch(e){}}
function count(d){try{if(window.GSU_MICRO)window.GSU_MICRO.count('finish',d)}catch(e){}}
function voice(){var v=sy.getVoices().filter(function(x){return/^en[-_]US/i.test(x.lang)});return v.filter(function(x){return x.localService})[0]||v[0]||null}
function say(list){try{sy.cancel()}catch(e){}list.forEach(function(t){var u=new SpeechSynthesisUtterance(t),v=voice();u.lang='en-US';u.rate=.8;if(v)u.voice=v;sy.speak(u)})}
var used=false;function tool(){if(used)return;used=true;try{var H=D.documentElement;if(window.GSU_ASIDE&&D.getElementById('gsa-b')&&!H.classList.contains('gsa-chat')){H.classList.add('gsa-in');sessionStorage.setItem('gsu_aside','1')}}catch(e){}
 try{window.dispatchEvent(new CustomEvent('gsu:tool-used',{detail:{tool:'hear-tap'}}))}catch(e){}}
var css='#gsu-hear#gsu-hear{display:block;border:2px solid #C9A84C;border-radius:12px;background:#000;padding:16px;margin:18px auto;width:calc(100% - 32px);max-width:640px;color:#fff;font-family:Arial,sans-serif;box-sizing:border-box;text-align:center}'+
'#gsu-hear#gsu-hear p{margin:0 0 12px;padding:0;font:700 20px/1.35 Arial,sans-serif;color:#fff;text-align:center;max-width:none}'+
'#gsu-hear#gsu-hear button,#gsu-hear#gsu-hear a.hb{display:block;width:100%;font:700 26px/1.2 Arial,sans-serif;min-height:62px;padding:12px;margin:0 0 10px;border-radius:10px;border:2px solid #C9A84C;background:#000;color:#fff;cursor:pointer;text-align:center;text-decoration:none;text-transform:none;letter-spacing:.02em;box-sizing:border-box}'+
'#gsu-hear#gsu-hear button.hs{background:#C9A84C;color:#000;display:flex;align-items:center;justify-content:center;gap:12px}#gsu-hear#gsu-hear button.hs svg{width:34px;height:34px;flex:0 0 34px}'+
'#gsu-hear#gsu-hear a.hb.gold,#gsu-hear#gsu-hear .gold,#gsu-hear#gsu-hear .yes,#gsu-hear#gsu-hear .on{background:#C9A84C;color:#000}#gsu-hear#gsu-hear .no{opacity:.4}'+
'#gsu-hear#gsu-hear button:focus-visible{outline:3px solid #fff;outline-offset:2px}#gsu-hear#gsu-hear .hr{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;border-top:1px solid rgba(201,168,76,.4);padding-top:12px;margin-top:4px}'+
'#gsu-hear#gsu-hear .hr button{font-size:18px;min-height:48px;padding:8px 4px;margin:0}#gsu-hear#gsu-hear .ring{display:inline-block;width:44px;height:44px;border-radius:50%;vertical-align:middle;margin:0 10px 0 0}@media print{#gsu-hear{display:none!important}}';
var SP='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3z" fill="#000"/><path d="M15 8.5a5 5 0 0 1 0 7M17.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"/></svg>';
var box=el('section');box.id='gsu-hear';box.setAttribute('aria-label','Hear a word, tap the word');
var top_=el('p'),main=el('div'),row=el('div','hr'),road=0,n=0,first=0,list=[],streak=0,heard=false;
var tabs=['Good','Better','Best'].map(function(t,i){var b=el('button','',t);b.onclick=function(){tool();begin(i,true)};row.appendChild(b);return b});
function speaker(t){var b=el('button','hs');b.innerHTML=SP;b.appendChild(el('span','',t));return b}
function begin(r,talk){road=r;n=0;first=0;streak=0;tabs.forEach(function(b,i){b.classList.toggle('on',i===r);b.setAttribute('aria-pressed',i===r)});list=mix(r===0?A:r===1?B:A.concat(B));if(r<2)list=list.slice(0,5);ask(talk)}
function ask(talk){if(n>=list.length&&road===2){list=mix(A.concat(B));n=0}
 var w=list[n].split(' '),word=w[0],tries=0,over=false;main.textContent='';top_.textContent='';
 if(road===2){var im=el('img','ring');im.src='https://read.globalsovereignuniversity.org/img/ouroboros-ring.jpg';im.alt='';im.width=im.height=44;top_.appendChild(im);top_.appendChild(D.createTextNode(streak+' in a row. Best: '+get()))}
 else top_.textContent=heard?(n+1)+' of 5':'Hear it. Tap it.';
 var s=speaker('Hear the word');s.onclick=function(){heard=true;tool();say([word])};main.appendChild(s);
 mix(w).forEach(function(x){var b=el('button','',x);b.lang='en';b.onclick=function(){if(over)return;
  if(!heard){heard=true;tool();say(['Listen.',word]);return}
  if(x===word){over=true;b.classList.add('yes');if(!tries){first++;streak++;if(road===2){if(streak>get())put(streak);if(streak===10)count('hear tap best 10')}}
   say(['Yes.',word]);var nx=el('button','gold',road<2&&n===4?'Done':'Next');nx.onclick=function(){n++;if(road<2&&n>=5)done();else ask(true)};main.appendChild(nx);try{nx.focus({preventScroll:true})}catch(e){}}
  else{tries++;streak=0;b.classList.add('no');b.disabled=true;say(['That word is '+x+'.','Find '+word+'.'])}};main.appendChild(b)});
 if(talk){heard=true;say([word])}}
function done(){count('hear tap '+(road?'better':'good'));top_.textContent=first+' of 5';main.textContent='';var t,b;
 if(first>=4&&!road){t='Good work. Now try longer words.';b=el('button','gold','Longer words');b.onclick=function(){begin(1,true)}}
 else{t=first>=4?'Good work. You can read longer words. Next, find your best place to start.':'Good start. Next, learn the sounds that build the words.';
  b=el('a','hb gold',first>=4?'Find my start':'Learn the sounds');
  var chk=[].filter.call(D.querySelectorAll('button'),function(x){return/^start the check$/i.test(x.textContent.trim())})[0];
  if(first>=4&&chk){b.href='#';b.onclick=function(e){e.preventDefault();chk.scrollIntoView({behavior:'smooth',block:'center'});chk.click()}}
  else b.href=first>=4?'/adult-literacy-lab':D.getElementById('all-sound-it-out')?'#all-sound-it-out':'/adult-literacy-lab#all-sound-it-out'}
 main.appendChild(el('p','',t));main.appendChild(b);var h=speaker('Hear this');h.onclick=function(){say([t])};main.appendChild(h);
 var ag=el('button','','Go again');ag.onclick=function(){begin(road,true)};main.appendChild(ag);say([t])}
function Y(e){return e.getBoundingClientRect().top+window.pageYOffset}
function place(){var h=[].filter.call(D.querySelectorAll('h1'),function(x){return x.offsetHeight>5&&x.offsetWidth>40})[0];if(!h)return false;
 var e=h;while(e.parentNode&&e.parentNode!==D.body&&e.parentNode.tagName!=='MAIN'&&Y(e.parentNode)>260)e=e.parentNode;
 var s=e;while(s.previousElementSibling){var q=s.previousElementSibling;if(/^(SCRIPT|STYLE|LINK)$/.test(q.tagName)||!q.offsetHeight){s=q;continue}if(Y(q)<250||q.closest('nav,header')||q.querySelector('nav,.gn-announce'))break;s=q}
 s.parentNode.insertBefore(box,s);return true}
function run(){var st=el('style');st.textContent=css;D.head.appendChild(st);box.appendChild(top_);box.appendChild(main);box.appendChild(row);if(!place())return;begin(0,false);window.addEventListener('pagehide',function(){try{sy.cancel()}catch(e){}});window.__gsuHear={A:A,B:B}}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',run);else run();
})();
