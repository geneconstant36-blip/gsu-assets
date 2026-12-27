/* GSU Pass It On 2.0.2 (Dec 27 2026) = 2.0.1 with two repairs found by checking all 674 read-site pages: (1) the card is an <aside>, so the book rail never opens inside it (it did on 30 listen pages); (2) the card also goes at the end of game pages whose body is a column (flex) and of games that fill one screen under the navbar (19 pages had none); (3) the card keeps its spacing and buttons on pages that reset every element with !important (20 pages); (4) on the few games that keep their whole screen and so have no card, the "Now teach it" bar still shows after a finish and opens the teaching page. Rollback: 2.0.1.
   GSU Pass It On 2.0.1 (Dec 27 2026) = 2.0.0 with a tighter main-site page rule (book games under /bookgames/ and /bookgame-, lessons only at the top level, never on blog articles). Rollback: 2.0.0.
   GSU Pass It On 2.0.0 (Dec 27 2026). The Chancellor, Dec 26 2026: "I feel the importance of telling New Teachers a concise
   story as to their value/purpose to share what they know ... I want this story and lesson card on every game and book page."
   WHAT IT ADDS TO 1.0.0 (whose quiet line, footer line and Campus Tour stop are kept):
   (1) THE CARD, above the footer of every book page, game page and lesson page: the short story, a "Print the lesson card"
       button (to /teach-it.html, or to the book finder on /pass-it-on.html for a book), and "I taught one person".
       It sits just above the site footer; on a page with no footer it goes at the end of the page, unless the page is a
       full-screen game that does not scroll.
   (2) NOW TEACH IT: when a game or lesson says it was finished ("gsu:finish", or a micro "finish"), one slim bar at the bottom
       says so once, with a button down to the card. It closes itself after 14 seconds. No big banner.
   (3) window.GSU_LIGHTS: the world count. light() adds one for the visitor's country (the Worker reads the country; no name,
       no account); get() reads the count. Until the Worker has the /lights route it reads /data/world-count.json instead.
   OFF on a page: <body data-gsu-nopio>. Never inside a frame.
   COUNTS: tool "pass-it-on-card" (print button), tool "taught-one-person"; micro finish "taught one person <country>",
   "teach card opened", "now teach it shown".
   Loaded by return-bar.js (read site) and gsuadsaccountsetup 1.5.43 (main site). Rollback: gsu-pass-it-on-1.0.0.js. */
(function(){'use strict';if(window.GSU_PIO)return;try{if(window.top!==window.self)return}catch(e){return}window.GSU_PIO='2.0.2';
var D=document,H=location.hostname,P=location.pathname.replace(/\/+$/,'')||'/',READ='https://read.globalsovereignuniversity.org',
 U=READ+'/pass-it-on.html',T=READ+'/teach-it.html',WWW=/^(www\.)?globalsovereignuniversity\.org$/.test(H),
 RD=H==='read.globalsovereignuniversity.org'||/^(localhost|127\.0\.0\.1)$/.test(H),OWN=/^\/(pass-it-on|teach-it|learning-table)/.test(P);

/* ---- the world count ---- */
if(!window.GSU_LIGHTS)(function(){
 var API='https://gsu-leaderboard.geneconstant36.workers.dev',FILE=READ+'/data/world-count.json',K='gsu_lights_mine',cache=null,cc=null;
 function mine(){try{return +localStorage.getItem(K)||0}catch(e){return 0}}
 function country(){if(cc!==null)return Promise.resolve(cc);return fetch('https://www.globalsovereignuniversity.org/cdn-cgi/trace').then(function(r){return r.text()}).then(function(t){var m=/^loc=([A-Z]{2})$/m.exec(t);cc=m?m[1]:'';return cc}).catch(function(){cc='';return cc})}
 function shape(d,live){if(!d||typeof d.total!=='number'||!d.countries)throw 0;return{total:d.total,countries:d.countries,updated:d.updated||'',live:live}}
 function get(){if(cache)return Promise.resolve(cache);
  return fetch(API+'/lights').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){return cache=shape(d,true)})
   .catch(function(){return fetch(FILE).then(function(r){return r.json()}).then(function(d){return cache=shape(d,false)})})
   .catch(function(){return{total:0,countries:{},updated:'',live:false}})}
 function light(){try{localStorage.setItem(K,mine()+1)}catch(e){}
  try{window.dispatchEvent(new CustomEvent('gsu:tool-used',{detail:{tool:'taught-one-person'}}))}catch(e){}
  return country().then(function(c){try{window.GSU_MICRO&&window.GSU_MICRO.count('finish','taught one person'+(c?' '+c.toLowerCase():''))}catch(e){}
   return fetch(API+'/light',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({from:P.slice(0,80)})})
    .then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){return cache=shape(d,true)})
    .catch(function(){return get().then(function(d){if(d.live)return d;var n={total:d.total+1,countries:{},updated:d.updated,live:false},k;for(k in d.countries)n.countries[k]=d.countries[k];if(c)n.countries[c]=(n.countries[c]||0)+1;return cache=n})})})}
 function name(c){if(!c||c==='XX'||c==='T1')return'Somewhere on Earth';try{return new Intl.DisplayNames(['en'],{type:'region'}).of(c)||c}catch(e){return c}}
 function line(d){var n=d.total,k=0,c;for(c in d.countries)k++;return n+(n===1?' light':' lights')+' so far'+(k?', in '+k+(k===1?' country':' countries'):'')}
 window.GSU_LIGHTS={get:get,light:light,mine:mine,country:country,name:name,line:line};
})();

/* ---- 1.0.0: the quiet line, the footer line, the tour stop ---- */
function line(){if(D.getElementById('gsu-pio'))return true;
 var as=[].slice.call(D.querySelectorAll('a[href*="lesson-plan"]')).filter(function(a){return /lesson-plans?[^\/]*\.(pdf|html)([?#]|$)/i.test(a.href)&&!a.closest('nav,header,footer,#gsu-return-bar,#gsu-site-footer,#gsu-pio-card')&&a.offsetParent!==null});
 if(!as.length)return false;
 var a=as[0],b=a.closest('ul,ol,table')||a.closest('p'),inside=false,par=a.parentNode,fl=function(e){return /flex|grid/.test(getComputedStyle(e).display)};
 if(!b){b=a;if(par&&!/^(BODY|MAIN)$/.test(par.tagName)&&par.textContent.length<500){b=par;inside=!fl(par)}}
 if(!inside&&b.parentNode!==D.body&&fl(b.parentNode)&&b.parentNode.parentNode&&b.parentNode.textContent.length<900)b=b.parentNode;
 var cs=getComputedStyle(a),clear=/rgba\(\d+, \d+, \d+, 0\)|transparent/.test(cs.backgroundColor)&&cs.backgroundImage==='none',col=clear?cs.color:'#D4AF37';
 var many=as.filter(function(x){return b.contains(x)&&x.href!==a.href}).length>0;
 var p=D.createElement('p');p.id='gsu-pio';p.setAttribute('style','margin:10px 0;font-size:17px;line-height:1.5');
 p.innerHTML='With '+(many?'these plans':'this plan')+', you can teach someone else. <a href="'+U+'" style="color:'+col+';text-decoration:underline">Read it. Teach it. Pass it on.</a>';
 if(b.tagName==='P'){var bs=getComputedStyle(b);p.style.paddingLeft=bs.paddingLeft;p.style.paddingRight=bs.paddingRight;if(parseFloat(bs.marginLeft)<60)p.style.marginLeft=bs.marginLeft}
 if(inside)b.appendChild(p);else b.parentNode.insertBefore(p,b.nextSibling);return true}
function foot(){if(D.getElementById('gsu-pio-f'))return true;var f=D.querySelector('.gsu-footer,footer');if(!f)return false;
 var p=D.createElement('p');p.id='gsu-pio-f';p.setAttribute('style','text-align:center;margin:0;padding:12px 14px 4px;font:16px/1.5 Georgia,serif;color:#F3EEE3');
 p.innerHTML='A book teaches one person. A book with a lesson plan makes a teacher. <a href="'+U+'" style="color:#FFE7A8;text-decoration:underline">Read it. Teach it. Pass it on.</a>';
 f.insertBefore(p,f.firstChild);return true}
function tour(){var li=D.querySelector('nav.gn .gn-bot li.gtm');if(!li)return false;if(li.querySelector('.mega-col a[href="'+U+'"]'))return true;
 var l=li.querySelector('.mega-col > a[href$="/how-you-say-it.html"]'),c=l&&l.parentNode;if(!c||!c.__gsuLock||c.lastElementChild!==l)return false;
 var a=D.createElement('a');a.href=U;a.setAttribute('data-gtm-cb','3');a.setAttribute('data-gtm-add','pass-it-on');a.setAttribute('role','menuitem');a.className='gsu-tml-new';a.innerHTML='<i aria-hidden="true"></i>Read It. Teach It. Pass It On.';c.appendChild(a);return true}

/* ---- 2.0.0: the card ---- */
function kind(){if(OWN||!D.body||D.body.hasAttribute('data-gsu-nopio'))return'';
 if(WWW){if(/^\/books\/[^\/]+$/.test(P))return'book';if(/^\/post\//.test(P))return'';if(/-bookgame$|-game$|^\/bookgame-|^\/bookgames\/[^\/]+$|^\/make-24$/.test(P))return'game';if(/^\/[^\/]+(-\d{1,2}|-class)$/.test(P)||window.GSU_LESSON||window.CLX)return'lesson';return''}
 if(!RD)return'';
 if(/^\/(index\.html)?$/.test(P)||/embed|dashboard|transcript|roster|lesson-plan|coming-soon|bookstore|-hub\.html$|\/cert-|certification|\/(404|verify|search|books-a-to-z|campus-map|campus-3d|my-week|open-my-book|karaoke)(\.html)?$/i.test(P))return'';
 if(/(-book|-reader)\.html$|\/listen-|-listen-/.test(P))return'book';
 return'game'}
function title(){var h=D.querySelector('h1'),t=h&&(h.innerText||h.textContent||'').replace(/\s+/g,' ').trim();
 if(!t||t.length>90||t.length<3)t=(D.title||'').split(/ \| | [\u2013\u2014] /)[0].trim();
 t=t.replace(/[\u2190-\u21FF\u2300-\u27BF\u2B00-\u2BFF\uFE0F\u200D]|[\uD83C-\uD83E][\uDC00-\uDFFF]/g,'').replace(/\s+/g,' ').trim();return t.slice(0,110)}
function used(t){try{window.dispatchEvent(new CustomEvent('gsu:tool-used',{detail:{tool:t}}))}catch(e){}}
function fin(d){try{window.GSU_MICRO&&window.GSU_MICRO.count('finish',d)}catch(e){}}
var CSS='#gsu-pio-card{display:block;float:none;flex:0 0 auto;box-sizing:border-box;width:calc(100% - 24px);max-width:820px;margin:34px auto;padding:20px 20px 18px;background:#000;border:2px solid #D4AF37;border-radius:14px;color:#F3EEE3;font:18px/1.55 Georgia,serif;text-align:left;clear:both;position:relative;z-index:1}'+
 '#gsu-pio-card *{box-sizing:border-box}#gsu-pio-card .k{font:800 14px/1.3 Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#D4AF37;margin:0 0 6px}'+
 '#gsu-pio-card h2{font:800 26px/1.2 Arial,sans-serif;color:#FFE7A8;margin:0 0 10px;padding:0;border:0;text-align:left;text-transform:none;letter-spacing:0}'+
 '#gsu-pio-card p{margin:0 0 12px;color:#F3EEE3;font:18px/1.55 Georgia,serif}#gsu-pio-card .sig{font-style:italic;color:#CFC6B4;font-size:16px}'+
 '#gsu-pio-card .steps{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px;padding:0;list-style:none}#gsu-pio-card .steps li{flex:1 1 150px;margin:0;background:#0F6E56;color:#fff;border-radius:10px;padding:9px 12px;font:800 16px/1.3 Arial,sans-serif}'+
 '#gsu-pio-card .steps b{display:inline-block;width:26px;height:26px;border-radius:50%;background:#fff;color:#0B4F3E;text-align:center;line-height:26px;margin-right:8px;font-size:15px}'+
 '#gsu-pio-card .b{display:inline-block;font:800 17px/1.25 Arial,sans-serif;border:2px solid #D4AF37;background:#000;color:#FFE7A8;border-radius:10px;padding:11px 15px;margin:0 8px 8px 0;cursor:pointer;text-decoration:none}'+
 '#gsu-pio-card .b.m{background:#D4AF37;color:#000}#gsu-pio-card .b:disabled{opacity:.6;cursor:default}#gsu-pio-card a.t{color:#FFE7A8;text-decoration:underline;font-size:16px}#gsu-pio-card .msg{min-height:0;color:#FFE7A8;margin:4px 0 0}'+
 '#gsu-pio-bar{position:fixed;left:0;right:0;bottom:0;z-index:2147483000;background:#000;border-top:2px solid #D4AF37;color:#F3EEE3;font:800 17px/1.3 Arial,sans-serif;padding:10px 12px;display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;text-align:center}'+
 '#gsu-pio-bar button{font:800 16px/1.2 Arial,sans-serif;border-radius:10px;padding:9px 14px;cursor:pointer;border:2px solid #D4AF37;background:#D4AF37;color:#000}#gsu-pio-bar button.x{background:#000;color:#FFE7A8}'+
 '@media(max-width:600px){#gsu-pio-card{padding:16px 14px 14px;margin:26px auto}#gsu-pio-card h2{font-size:22px}#gsu-pio-card p{font-size:17px;line-height:1.5}#gsu-pio-card .steps{gap:6px}#gsu-pio-card .steps li{flex:1 1 84px;padding:7px 6px;font-size:14px;text-align:center}#gsu-pio-card .steps b{display:none}#gsu-pio-card .b{display:block;margin:0 0 8px;text-align:center}#gsu-pio-bar{font-size:16px;padding:8px 10px}}'+
 '@media print{#gsu-pio-card,#gsu-pio-bar{display:none!important}}';
/* some pages reset every element with !important (margin, padding, button borders); the card and the bar hold their own shape */
function IMP(c){return c.replace(/\{([^{}]*)\}/g,function(m,b){return'{'+b.split(';').map(function(x){return x&&x.indexOf(':')>0&&x.indexOf('!important')<0?x+'!important':x}).join(';')+'}'})}
var waits=0;
function card(){if(D.getElementById('gsu-pio-card'))return true;var k=kind();if(!k)return true;
 var f=D.getElementById('gsu-site-footer')||(WWW&&D.querySelector('.gsu-footer,footer')),host=null,before=null;
 if(f&&f.parentNode){host=f.parentNode;before=f}
 else{if(WWW||++waits<7)return false;/* three seconds for the footer; most read-site pages have none */
  var de=D.documentElement,b=D.body,hid=function(e){return /hidden|clip/.test(getComputedStyle(e).overflowY)},blk=function(e){return e&&/^(block|flow-root)$/.test(getComputedStyle(e).display)},
   col=function(e){var c=getComputedStyle(e);if(c.display!=='flex'||!/^column/.test(c.flexDirection))return false;/* a column that can grow, not one held to the screen's height */
    var q=D.createElement('div');q.style.cssText='flex:0 0 120px;height:120px;width:1px;margin:0;padding:0;border:0;visibility:hidden';var a=e.offsetHeight;e.appendChild(q);var g=e.offsetHeight>=a+100;e.removeChild(q);return g};
  if(Math.max(de.scrollHeight,b.scrollHeight)<=window.innerHeight+4||hid(b)||hid(de))return true;/* a page that cannot scroll keeps its screen */
  var m=D.querySelector('main');host=blk(m)&&m.offsetHeight>200?m:(blk(b)||col(b))?b:null;if(!host)return true}
 if(!D.getElementById('gsu-pio-css')){var st=D.createElement('style');st.id='gsu-pio-css';st.textContent=IMP(CSS);D.head.appendChild(st)}
 var t=title(),here=location.origin+location.pathname,
  go=k==='book'?U+'?b='+encodeURIComponent(t)+'#find':T+'?k='+k+'&t='+encodeURIComponent(t)+'&u='+encodeURIComponent(here)+'#card',
  s=D.createElement('aside');s.id='gsu-pio-card';s.setAttribute('aria-label','Read it. Teach it. Pass it on.');
 s.innerHTML='<p class="k">Read it. Teach it. Pass it on.</p><h2>'+(k==='book'?'Bought this book? Now teach it.':'Now teach it to one person')+'</h2>'+
  '<ol class="steps"><li><b>1</b>Read it</li><li><b>2</b>Teach it</li><li><b>3</b>Pass it on</li></ol>'+
  '<p>You know something now that somebody near you does not. That makes you a teacher. In 1972 a stranger gave me one hour of his time, and it changed the rest of my life. Give somebody your hour.</p>'+
  '<p class="sig">Dr. Gene A. Constant, founder of Global Sovereign University</p>'+
  '<p style="margin:0"><a class="b m" id="gsu-pio-go" href="'+go+'">'+(k==='book'?'Print this book\u2019s lesson card':'Print the lesson card')+'</a><button class="b" id="gsu-pio-one" type="button">I taught one person</button></p>'+
  '<p class="msg" id="gsu-pio-msg" aria-live="polite"></p><p style="margin:6px 0 0"><a class="t" href="'+T+'">Why you? See how it works</a></p>';
 host.insertBefore(s,before);
 D.getElementById('gsu-pio-go').addEventListener('click',function(){used('pass-it-on-card');fin('teach card opened')});
 D.getElementById('gsu-pio-one').addEventListener('click',function(e){e.target.disabled=true;var m=D.getElementById('gsu-pio-msg');m.textContent='Thank you. Counting your light\u2026';
  window.GSU_LIGHTS.light().then(function(d){m.textContent='Thank you. '+window.GSU_LIGHTS.line(d)+'. Now ask them: \u201cWho will you teach?\u201d'}).catch(function(){m.textContent='Thank you. Now ask them: \u201cWho will you teach?\u201d'})});
 return true}

/* ---- 2.0.0: now teach it ---- */
var shown=false;
function bar(){var k=kind();if(shown||!k)return;shown=true;try{if(sessionStorage.getItem('gsu_pio_bar')==='x')return}catch(e){}
 if(!D.getElementById('gsu-pio-css')){var st=D.createElement('style');st.id='gsu-pio-css';st.textContent=IMP(CSS);D.head.appendChild(st)}
 var b=D.createElement('div');b.id='gsu-pio-bar';b.setAttribute('role','status');
 b.innerHTML='<span>You finished it. Now teach it to one person.</span><button type="button" id="gsu-pio-how">Show me how</button><button type="button" class="x" id="gsu-pio-x" aria-label="Close">Close</button>';
 D.body.appendChild(b);fin('now teach it shown');var t=setTimeout(off,14000);
 function off(){clearTimeout(t);if(b.parentNode)b.parentNode.removeChild(b)}
 D.getElementById('gsu-pio-how').addEventListener('click',function(){off();var c=D.getElementById('gsu-pio-card');if(c){c.scrollIntoView({behavior:'smooth',block:'center'});var g=D.getElementById('gsu-pio-go');if(g)try{g.focus({preventScroll:true})}catch(e){}}
  else{/* a game that keeps its whole screen has no card: go to the teaching page */var t=title();location.href=k==='book'?U+'?b='+encodeURIComponent(t)+'#find':T+'?k='+k+'&t='+encodeURIComponent(t)+'&u='+encodeURIComponent(location.origin+location.pathname)+'#card'}});
 D.getElementById('gsu-pio-x').addEventListener('click',function(){off();try{sessionStorage.setItem('gsu_pio_bar','x')}catch(e){}})}
var OURS=/^(taught one|teach card|now teach|story |lit one|book opened|lesson plan|teach |thank you|my lesson plan)/;
D.addEventListener('gsu:finish',function(){setTimeout(bar,900)});
function hook(){var M=window.GSU_MICRO;if(!M||M.__pio)return !!M;var o=M.count;M.count=function(w,d){try{if(w==='finish'&&!OURS.test(String(d||'')))setTimeout(bar,900)}catch(e){}return o.apply(this,arguments)};M.__pio=1;return true}

var n=0,L=OWN?1:0,F=!WWW,TR=!WWW,C=0,HK=0;
function go(){var t=setInterval(function(){try{L=L||line();F=F||foot();TR=TR||tour();C=C||card();HK=HK||hook()}catch(e){}if((L&&F&&TR&&C&&HK)||++n>70)clearInterval(t)},500)}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',go);else go();
})();
