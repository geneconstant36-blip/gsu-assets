/* GSU STEP ASIDE 1.0.0 (Dec 24 2026, approved by the Chancellor: "Yes, fix GENO's overlap now."). Phones only, main site.
   Three things floated over the bottom of every phone screen: GENO, the "Write in your language" button and the white call bar. Now one small GENO head stands there instead.
   Tap it and choose: talk or chat with GENO, or write in your own language. On the first page of a visit GENO greets full size for 6 seconds, then becomes the small head.
   If the head would land on a button, it moves to the other corner; if both corners are taken it waits out of sight until the page moves. While the chat is open the language
   button stays away, because it covered the typing box. Loaded by gsu-week-1.0.0.js. To undo: delete its loader line. */
(function(){if(window.GSU_ASIDE||window.top!==window.self||!matchMedia('(max-width:900px)').matches)return;window.GSU_ASIDE={version:'1.0.0'};
var d=document,H=d.documentElement,B,M,K='gsu_aside',ss=function(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}};
var css=d.createElement('style');css.textContent='@media(max-width:900px){.gsa-in #geno-dock,.gsa-in button.MC,.gsa-in elevenlabs-convai,.gsa-chat #geno-dock,.gsa-chat button.MC{visibility:hidden!important;pointer-events:none!important}.gsa-in #geno-dock *,.gsa-chat #geno-dock *{visibility:hidden!important;pointer-events:none!important}}'+
'#gsa-b{position:fixed;right:8px;bottom:14px;z-index:9998;width:64px;height:72px;padding:0;margin:0;border:0;background:transparent;cursor:pointer;display:none;transition:opacity .2s;-webkit-tap-highlight-color:transparent}.gsa-in #gsa-b{display:block}#gsa-b.l{right:auto;left:8px}#gsa-b.off{opacity:0;pointer-events:none}'+
'#gsa-b img{position:absolute;top:0;left:2px;width:60px;height:51px;display:block;filter:drop-shadow(0 0 1px #000) drop-shadow(0 2px 8px rgba(0,0,0,.8))}#gsa-b span{position:absolute;left:0;right:0;bottom:0;background:#000;color:#F2C14E;border:1.5px solid #C9A84C;border-radius:9px;font:bold 13px/18px Arial,sans-serif;text-align:center}'+
'#gsa-b:focus-visible,#gsa-m button:focus-visible{outline:3px solid #fff;outline-offset:2px}'+
'#gsa-m{position:fixed;right:10px;left:10px;bottom:94px;z-index:9999;max-width:360px;margin-left:auto;background:#000;color:#F5F1E8;border:2px solid #C9A84C;border-radius:14px;padding:12px;box-shadow:0 8px 30px rgba(0,0,0,.8);box-sizing:border-box}#gsa-m[hidden]{display:none}#gsa-m button{display:block;width:100%;min-height:52px;margin:0 0 8px;padding:10px 14px;border-radius:10px;border:2px solid #C9A84C;background:#C9A84C;color:#000;font:bold 18px/1.3 Arial,sans-serif;text-align:left;cursor:pointer}#gsa-m button.w{background:#000;color:#F5F1E8}#gsa-m button.q{border:0;background:transparent;color:#F5F1E8;font-weight:400;font-size:16px;min-height:44px;margin:0;text-decoration:underline}@media print{#gsa-b,#gsa-m{display:none!important}}';
d.head.appendChild(css);
if(ss(K))H.classList.add('gsa-in'); /* later pages: small from the start, no flash */
var touched=false,chat=0,timer=0;
function build(){B=d.createElement('button');B.id='gsa-b';B.type='button';B.setAttribute('aria-expanded','false');B.setAttribute('aria-label','Help: talk or chat with GENO, or write in your language');B.innerHTML='<img src="https://read.globalsovereignuniversity.org/img/geno-head-clean-160.webp" width="60" height="51" alt=""><span>Help</span>';
 M=d.createElement('div');M.id='gsa-m';M.hidden=true;M.setAttribute('role','group');M.setAttribute('aria-label','Help');d.body.appendChild(M);d.body.appendChild(B);
 B.onclick=function(){M.hidden?show():shut()};
 M.onclick=function(e){var b=e.target.closest('button');if(!b)return;shut();if(b.dataset.a==='g')d.dispatchEvent(new CustomEvent('geno:open'));else if(b.dataset.a==='w'){var w=d.querySelector('button.MC');w&&w.click()}else{ss('gsu_aside_off','1');B.remove()}};
 d.addEventListener('keydown',function(e){if(e.key==='Escape'&&!M.hidden){shut();B.focus()}});
 d.addEventListener('pointerdown',function(e){if(!M.hidden&&!M.contains(e.target)&&!B.contains(e.target))shut()},true)}
function show(){M.innerHTML=(d.querySelector('elevenlabs-convai')?'<button type="button" data-a="g">Talk or chat with GENO</button>':'')+(d.querySelector('button.MC')?'<button type="button" class="w" data-a="w">Write to us in your language</button>':'')+'<button type="button" class="q" data-a="x">Put this away for now</button>';M.hidden=false;B.setAttribute('aria-expanded','true')}
function shut(){M.hidden=true;B.setAttribute('aria-expanded','false')}
/* is something to press mostly under this corner? big cards do not count: they can be pressed elsewhere */
var P='a[href],button,input,select,textarea,summary,label,[role=button],[onclick]';
function taken(left){var x0=left?8:innerWidth-72,y0=innerHeight-86,hit=false;[[8,8],[32,8],[56,8],[8,36],[32,36],[56,36],[8,64],[32,64],[56,64]].forEach(function(q){if(hit)return;d.elementsFromPoint(x0+q[0],y0+q[1]).some(function(n){if(B.contains(n)||M.contains(n))return false;var e=n.closest(P);if(!e){return false}if(e.closest('#geno-dock,elevenlabs-convai')||e.matches('button.MC'))return false;var r=e.getBoundingClientRect(),w=Math.min(r.right,x0+64)-Math.max(r.left,x0),h=Math.min(r.bottom,y0+72)-Math.max(r.top,y0);if(w>0&&h>0&&w*h/(r.width*r.height)>.22)hit=true;return hit})});return hit}
function place(){if(!B||!M.hidden||!H.classList.contains('gsa-in'))return;if(d.activeElement===B)return;var r=taken(false),l=r&&taken(true);B.classList.toggle('l',r&&!l);B.classList.toggle('off',r&&l)}
function tuck(){ss(K,'1');H.classList.remove('gsa-chat');H.classList.add('gsa-in');place()}
/* the chat: 'open' while its window or a call is up */
function state(){var w=d.querySelector('elevenlabs-convai'),s=w&&w.shadowRoot;if(!s)return'none';if(s.querySelector('textarea,[role=dialog]'))return'open';var t=[].map.call(s.querySelectorAll('button'),function(b){return(b.getAttribute('aria-label')||b.textContent||'').toLowerCase()}).join('|');return/end|hang|mute/.test(t)?'open':'idle'}
function watch(){clearInterval(timer);var n=0,was=false;timer=setInterval(function(){var o=state();if(o==='open'){was=true;n=0;return}n++;if(was?n>=2:n>=50){clearInterval(timer);tuck()}},500)}
d.addEventListener('geno:open',function(){touched=true;M&&shut();H.classList.remove('gsa-in');H.classList.add('gsa-chat');watch()},true);
var n=0,t=setInterval(function(){if(!d.querySelector('#geno-dock,button.MC')){if(++n>60)clearInterval(t);return}clearInterval(t);
 if(ss('gsu_aside_off')){H.classList.add('gsa-in');return}
 build();
 if(ss(K))tuck();else setTimeout(function(){if(state()==='open'){H.classList.add('gsa-chat');watch()}else if(!touched)tuck()},6000);
 var z=0;addEventListener('scroll',function(){clearTimeout(z);z=setTimeout(place,160)},{passive:true});addEventListener('resize',place);setInterval(place,1500)},400);
})();
