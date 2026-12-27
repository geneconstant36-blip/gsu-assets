/* GSU Pass It On 2.1.0 (Dec 27 2026) = 2.0.2 plus, from the Teach One audit ("Do absolutely everything, everywhere"):
   (a) a book page whose title has a lesson plan in /data/pass-it-on-books.json says so: "Open this book's lesson plan" is the main button;
   (b) certificate tests (main site /...-exam, read site /cert-...) get the card at the end of the page, and "Now teach it" only after a PASS
       (read site: #passBlock or #screen-pass opens; main site: the tier line in the graded result). Nothing is shown over a running test;
   (c) blog posts get one compact block at the end of the article (#gsu-pio-post);
   (d) any other page with neither the card nor a visible link to Teach It or Pass It On gets one slim line at its very end (#gsu-pio-s);
   (e) the Campus Tour entry is added even in the shorter menus that have no "How You Say It" link;
   (f) the printed hour on /pass-it-on.html carries the GSU name, the Teach It address and its QR code.
   Nothing here is fixed to the screen except the bar that was already there. OFF: <body data-gsu-nopio>. Rollback: 2.0.2.
   GSU Pass It On 2.0.2 (Dec 27 2026) = 2.0.1 with two repairs found by checking all 674 read-site pages: (1) the card is an <aside>, so the book rail never opens inside it (it did on 30 listen pages); (2) the card also goes at the end of game pages whose body is a column (flex) and of games that fill one screen under the navbar (19 pages had none); (3) the card keeps its spacing and buttons on pages that reset every element with !important (20 pages); (4) on the few games that keep their whole screen and so have no card, the "Now teach it" bar still shows after a finish and opens the teaching page. Rollback: 2.0.1.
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
(function(){'use strict';if(window.GSU_PIO)return;try{if(window.top!==window.self)return}catch(e){return}window.GSU_PIO='2.1.0';
var D=document,H=location.hostname,P=location.pathname.replace(/\/+$/,'')||'/',READ='https://read.globalsovereignuniversity.org',
 U=READ+'/pass-it-on.html',T=READ+'/teach-it.html',WWW=/^(www\.)?globalsovereignuniversity\.org$/.test(H),
 RD=H==='read.globalsovereignuniversity.org'||/^(localhost|127\.0\.0\.1)$/.test(H),OWN=/^\/(pass-it-on|teach-it|learning-table)/.test(P),
 PROG=OWN||RD&&/^\/(teach-one-person|lesson-plans|mentors-call)(\.html)?$/.test(P),BASE=RD?'':READ;/* the program's own pages; this site's own files */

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
 var as=[].slice.call(D.querySelectorAll('a[href*="lesson-plan"]')).filter(function(a){return /lesson-plans?[^\/]*\.(pdf|html)([?#]|$)/i.test(a.href)&&!a.closest('nav,header,footer,#gsu-return-bar,#gsu-site-footer,#gsu-pio-card,#gsu-pio-post')&&a.offsetParent!==null});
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
 f.insertBefore(p,f.firstChild);drop();return true}
function drop(){var s=D.getElementById('gsu-pio-s');if(s)s.parentNode.removeChild(s)}
function tour(){var li=D.querySelector('nav.gn .gn-bot li.gtm');if(!li)return false;if(li.querySelector('.mega-col a[href="'+U+'"]'))return true;
 var l=li.querySelector('.mega-col > a[href$="/how-you-say-it.html"]'),c=l&&l.parentNode,at=null;
 if(!l){/* 2.1.0: pages without the full footer have a shorter menu that never gets that link. Other scripts hold its last places (Help Me Now, the Tool Library,
     The Class Bank last) and put them back every moment, so the entry goes in the last column just before those: nothing moves it, and the menu does not shake. */
  if(n<(li.querySelector('.gsu-tml-cards')||D.querySelector('script[src*="gsu-tour-look"]')?60:12))return false;
  var cs=li.querySelectorAll('.mega-col');c=cs[cs.length-1];if(!c||!c.lastElementChild)return false;
  at=c.querySelector(':scope > a[data-gtm-rab],:scope > a[data-gtm-hmn],:scope > a[data-gtm-tl],:scope > a[data-gtm-cb]')}
 else if(!c.__gsuLock||c.lastElementChild!==l)return false;
 var a=D.createElement('a');a.href=U;if(l)a.setAttribute('data-gtm-cb','3');a.setAttribute('data-gtm-add','pass-it-on');a.setAttribute('role','menuitem');a.className='gsu-tml-new';a.innerHTML='<i aria-hidden="true"></i>Read It. Teach It. Pass It On.';if(at)c.insertBefore(a,at);else c.appendChild(a);return true}

/* ---- 2.0.0: the card ---- */
function kind(){if(OWN||!D.body||D.body.hasAttribute('data-gsu-nopio'))return'';
 if(WWW){if(/^\/books\/[^\/]+$/.test(P))return'book';if(/^\/post\//.test(P))return'';if(/^\/[^\/]+-exam$/.test(P))return'cert';if(/-bookgame$|-game$|^\/bookgame-|^\/bookgames\/[^\/]+$|^\/make-24$/.test(P))return'game';if(/^\/[^\/]+(-\d{1,2}|-class)$/.test(P)||window.GSU_LESSON||window.CLX)return'lesson';return''}
 if(!RD)return'';
 if(/^\/(comprehension-)?cert-[^\/]*\.html$/.test(P))return'cert';if(/^\/(steelman|my-voice-my-name)\.html$/.test(P))return'book';/* the two titles whose own page is on this site under a plain name */
 if(/^\/(index\.html)?$/.test(P)||/embed|dashboard|transcript|roster|lesson-plan|coming-soon|bookstore|-hub\.html$|\/cert-|certification|\/(404|verify|search|books-a-to-z|campus-map|campus-3d|my-week|open-my-book|karaoke)(\.html)?$/i.test(P))return'';
 if(/(-book|-reader)\.html$|\/listen-|-listen-/.test(P))return'book';
 return'game'}
function title(){var h=D.querySelector('h1'),t=h&&(h.innerText||h.textContent||'').replace(/\s+/g,' ').trim();
 if(!t||t.length>90||t.length<3)t=(D.title||'').split(/ \| | [\u2013\u2014] /)[0].trim();
 t=t.replace(/[\u2190-\u21FF\u2300-\u27BF\u2B00-\u2BFF\uFE0F\u200D]|[\uD83C-\uD83E][\uDC00-\uDFFF]/g,'').replace(/\s+/g,' ').trim();return t.slice(0,110)}
/* a test page's heading changes as the test runs ("Loading", "85%"), so its subject comes from the page's own settings or title; the lesson to teach is its class */
function subject(){var X=WWW&&window.GSU_EXAM;return(X&&X.title||(D.title||'').split(/ \| | [\u2013\u2014\u00b7] /)[0].replace(/\s*:?\s*(Comprehension Certification|Certificate of Comprehension|Certification|Certificate|Exam)\b.*$/i,'')).trim().slice(0,110)}
function study(){var X=WWW&&window.GSU_EXAM,a=RD&&D.getElementById('prepLink'),h=location.origin+location.pathname,u;
 try{u=new URL(X&&X.backHref||a&&a.getAttribute('href')||h,location.href);if(a&&RD&&u.host===location.host&&!/\.html$/.test(u.pathname))u=new URL(u.pathname,'https://www.globalsovereignuniversity.org');/* the test pages write main-site addresses without the site's name */if(/^(www|read)\.globalsovereignuniversity\.org$/.test(u.hostname)&&u.pathname!=='/')h=u.origin+u.pathname}catch(e){}return h}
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
 '#gsu-pio-post{display:block;box-sizing:border-box;clear:both;margin:30px 0 10px;padding:16px 18px 12px;background:#000;border:2px solid #D4AF37;border-radius:14px;color:#F3EEE3;font:18px/1.5 Georgia,serif;text-align:left}#gsu-pio-post p{margin:0 0 10px;padding:0;color:#F3EEE3;font:18px/1.5 Georgia,serif}#gsu-pio-post p.h{font:800 21px/1.25 Arial,sans-serif;color:#FFE7A8}#gsu-pio-post p.r{margin:0}'+
 '#gsu-pio-post .b{display:inline-block;box-sizing:border-box;font:800 17px/1.25 Arial,sans-serif;border:2px solid #D4AF37;background:#000;color:#FFE7A8;border-radius:10px;padding:11px 15px;margin:0 8px 8px 0;text-decoration:none}#gsu-pio-post .b.m{background:#D4AF37;color:#000}'+
 '#gsu-pio-s{display:block;position:static;float:none;flex:0 0 auto;clear:both;box-sizing:border-box;width:100%;max-width:none;margin:0;padding:0;background:#000;border-top:1px solid #D4AF37;font:17px/1.4 Arial,sans-serif;text-align:center}#gsu-pio-s a{display:block;padding:13px 14px;color:#FFE7A8;text-decoration:none}#gsu-pio-s u{color:#FFE7A8;text-decoration:underline;white-space:nowrap}@media(max-width:600px){#gsu-pio-s.w{text-align:left}#gsu-pio-s.w a{padding:12px 90px 12px 16px}}'+
 '@media print{#gsu-pio-card,#gsu-pio-bar,#gsu-pio-post,#gsu-pio-s{display:none!important}}';
/* some pages reset every element with !important (margin, padding, button borders); the card and the bar hold their own shape */
function IMP(c){return c.replace(/\{([^{}]*)\}/g,function(m,b){return'{'+b.split(';').map(function(x){return x&&x.indexOf(':')>0&&x.indexOf('!important')<0?x+'!important':x}).join(';')+'}'})}
function css(){if(!D.getElementById('gsu-pio-css')){var st=D.createElement('style');st.id='gsu-pio-css';st.textContent=IMP(CSS);D.head.appendChild(st)}}
/* where a block can go at the end of a page; null on a page that cannot scroll (it keeps its screen) or whose layout has no end */
function hid(e){return /hidden|clip/.test(getComputedStyle(e).overflowY)}
function still(){var de=D.documentElement,b=D.body;return Math.max(de.scrollHeight,b.scrollHeight)<=window.innerHeight+4||hid(b)||hid(de)}
function blk(e){return e&&/^(block|flow-root)$/.test(getComputedStyle(e).display)}
function col(e){var c=getComputedStyle(e);if(c.display!=='flex'||!/^column/.test(c.flexDirection))return false;/* a column that can grow, not one held to the screen's height */
 var q=D.createElement('div');q.style.cssText='flex:0 0 120px;height:120px;width:1px;margin:0;padding:0;border:0;visibility:hidden';var a=e.offsetHeight;e.appendChild(q);var g=e.offsetHeight>=a+100;e.removeChild(q);return g}
function end(){if(still()&&(kind()!=='cert'||hid(D.body)||hid(D.documentElement)))return null;/* a short test page is still a page, not an app */var b=D.body,m=D.querySelector('main');return blk(m)&&m.offsetHeight>200?m:(blk(b)||col(b))?b:null}
var waits=0;
function card(){if(D.getElementById('gsu-pio-card'))return true;var k=kind();if(!k)return true;
 var f=D.getElementById('gsu-site-footer')||(WWW&&D.querySelector('.gsu-footer,footer')),host=null,before=null;
 if(f&&f.parentNode){host=f.parentNode;before=f}
 else{if(WWW||++waits<7)return false;/* three seconds for the footer; most read-site pages have none */
  host=end();if(!host)return true}
 css();
 var t=k==='cert'?subject():title(),here=k==='cert'?study():location.origin+location.pathname,
  go=k==='book'?U+'?b='+encodeURIComponent(t)+'#find':T+'?k='+(k==='cert'?'lesson':k)+'&t='+encodeURIComponent(t)+'&u='+encodeURIComponent(here)+'#card',
  s=D.createElement('aside');s.id='gsu-pio-card';s.setAttribute('aria-label','Read it. Teach it. Pass it on.');
 s.innerHTML='<p class="k">Read it. Teach it. Pass it on.</p><h2>'+(k==='book'?'Bought this book? Now teach it.':k==='cert'?'Passed the test? Now teach it to one person.':'Now teach it to one person')+'</h2>'+
  '<ol class="steps"><li><b>1</b>Read it</li><li><b>2</b>Teach it</li><li><b>3</b>Pass it on</li></ol>'+
  '<p>You know something now that somebody near you does not. That makes you a teacher. In 1972 a stranger gave me one hour of his time, and it changed the rest of my life. Give somebody your hour.</p>'+
  '<p class="sig">Dr. Gene A. Constant, founder of Global Sovereign University</p>'+
  '<p style="margin:0"><a class="b m" id="gsu-pio-go" href="'+go+'">'+(k==='book'?'Print this book\u2019s lesson card':'Print the lesson card')+'</a><button class="b" id="gsu-pio-one" type="button">I taught one person</button></p>'+
  '<p class="msg" id="gsu-pio-msg" aria-live="polite"></p><p style="margin:6px 0 0"><a class="t" href="'+T+'">Why you? See how it works</a></p>';
 host.insertBefore(s,before);drop();if(k==='book')plan();
 D.getElementById('gsu-pio-go').addEventListener('click',function(){used('pass-it-on-card');fin('teach card opened')});
 D.getElementById('gsu-pio-one').addEventListener('click',function(e){e.target.disabled=true;var m=D.getElementById('gsu-pio-msg');m.textContent='Thank you. Counting your light\u2026';
  window.GSU_LIGHTS.light().then(function(d){m.textContent='Thank you. '+window.GSU_LIGHTS.line(d)+'. Now ask them: \u201cWho will you teach?\u201d'}).catch(function(){m.textContent='Thank you. Now ask them: \u201cWho will you teach?\u201d'})});
 return true}

/* ---- 2.1.0 (a): the book's own lesson plan, when it has one ---- */
function nz(x){return String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u2019']/g,'').replace(/&/g,' and ').replace(/[^a-z0-9]+/g,' ').trim()}
function plan(){fetch(BASE+'/data/pass-it-on-books.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(L){
  var slug=P.split('/').pop().replace(/\.html$/,'').replace(/^listen-|-listen(-.*)?$|-(book|reader)$/g,''),t=nz(title()),one=function(f){var h=L.filter(f);return h.length===1?h[0]:null},
   b=one(function(r){return r[1].replace(/\.html$/,'').split('/').pop()===slug})||one(function(r){return nz(r[0])===t})||one(function(r){return nz(r[0].split(': ')[0])===t}),
   g=D.getElementById('gsu-pio-go');
  if(!b||!g||D.getElementById('gsu-pio-plan')||!/^\/[\w.-]+\.pdf$/.test(b[2]))return;
  var a=D.createElement('a');a.id='gsu-pio-plan';a.className='b m';a.href=BASE+b[2];a.target='_blank';a.rel='noopener';a.textContent='Open this book\u2019s lesson plan';
  a.addEventListener('click',function(){used('lesson plan opened');fin('lesson plan opened')});
  g.className='b';g.href=U+'?b='+encodeURIComponent(b[0].slice(0,110).trim())+'#find';g.parentNode.insertBefore(a,g)}).catch(function(){})}

/* ---- 2.1.0 (c): the end of a blog article ---- */
function post(){if(!WWW||!/^\/post\/./.test(P)||D.body.hasAttribute('data-gsu-nopio')||D.getElementById('gsu-pio-post'))return true;
 var rs=[].slice.call(D.querySelectorAll('.blog-cms_blog-post-body_component .w-richtext')),r=rs[rs.length-1];if(!r)return n>20;/* no article on the page: the slim line or the footer line serves */
 css();var s=D.createElement('aside');s.id='gsu-pio-post';s.setAttribute('aria-label','Read it. Teach it. Pass it on.');
 s.innerHTML='<p class="h">Read it. Teach it. Pass it on.</p><p>You know something now that somebody near you does not. Give that person one hour.</p><p class="r"><a class="b m" href="'+T+'">Teach It</a><a class="b" href="'+READ+'/lesson-plans.html">See every free lesson plan</a></p>';
 r.parentNode.appendChild(s);s.addEventListener('click',function(e){if(e.target.closest('a'))fin('teach link opened')});return true}

/* ---- 2.1.0 (d): one slim line where a page has no path at all ---- */
function path(){return [].some.call(D.querySelectorAll('a[href*="teach-it"],a[href*="pass-it-on"]'),function(a){return /\/(teach-it|pass-it-on)\.html/.test(a.href)&&a.getClientRects().length>0&&!a.closest('nav,.gn,#gsu-return-bar')})}
function covered(){var e=D.elementFromPoint(innerWidth/2,innerHeight/2);for(;e&&e!==D.body;e=e.parentElement){if(getComputedStyle(e).position==='fixed'){var r=e.getBoundingClientRect();if(r.width>=innerWidth*.9&&r.height>=innerHeight*.85)return true}}return false}
function slim(){if(PROG||D.body.hasAttribute('data-gsu-nopio')||D.getElementById('gsu-pio-card')||D.getElementById('gsu-pio-post')||D.getElementById('gsu-pio-s'))return true;
 if(n<10)return false;/* five seconds: the footer, the card and the page's own links come first */
 if(path())return true;if(still()||covered())return false;/* an app that fills the screen keeps it; look again in case the page opens up */
 var b=D.body,h=blk(b)||col(b)?b:end();if(!h)return true;css();
 var p=D.createElement('p');p.id='gsu-pio-s';if(WWW)p.className='w';p.innerHTML='<a href="'+(RD?'/teach-it.html':T)+'">Read it. Teach it. Pass it on. <u>Free lesson plans</u></a>';h.appendChild(p);
 p.firstChild.addEventListener('click',function(){fin('teach link opened')});return true}

/* ---- 2.1.0 (f): the printed hour (/pass-it-on.html) says where it came from ---- */
function hourFoot(){if(!RD||!/^\/pass-it-on(\.html)?$/.test(P))return;var H=D.getElementById('hour');if(!H||H.__pio)return;H.__pio=1;
 var st=D.createElement('style');st.textContent='#gsu-pio-hour{display:none}@media print{html,main,#find,#pl,#hour{background:#fff!important}#hour #gsu-pio-hour{display:flex;align-items:center;gap:10pt;margin:12pt 0 0;padding:8pt 0 0;border-top:1pt solid #999;font:10pt/1.4 Arial,sans-serif;break-inside:avoid}#gsu-pio-hour svg{width:66pt;height:66pt;flex:none;display:block}#gsu-pio-hour b{font-size:11pt}}';D.head.appendChild(st);
 function qr(){try{var q=window.qrcode(0,'M');q.addData(T);q.make();return q.createSvgTag({cellSize:4,margin:2,scalable:true})}catch(e){return''}}
 function put(){if(!H.firstChild||D.getElementById('gsu-pio-hour'))return;var d=D.createElement('div');d.id='gsu-pio-hour';d.innerHTML=qr()+'<div><b>Global Sovereign University</b><br>'+T.replace('https://','')+'</div>';H.appendChild(d)}
 new MutationObserver(put).observe(H,{childList:true});put();
 if(!window.qrcode){var s=D.createElement('script');s.src='/js/qrcode-generator-1.4.4.min.js';s.onload=function(){var d=D.getElementById('gsu-pio-hour');if(d)d.parentNode.removeChild(d);put()};D.head.appendChild(s)}}

/* ---- 2.0.0: now teach it ---- */
var shown=false;
function bar(pass){var k=kind();if(shown||!k||k==='cert'&&pass!==true)return;shown=true;/* a certificate test: only after a pass */try{if(sessionStorage.getItem('gsu_pio_bar')==='x')return}catch(e){}
 css();
 var b=D.createElement('div');b.id='gsu-pio-bar';b.setAttribute('role','status');
 b.innerHTML='<span>'+(k==='cert'?'You passed':'You finished it')+'. Now teach it to one person.</span><button type="button" id="gsu-pio-how">Show me how</button><button type="button" class="x" id="gsu-pio-x" aria-label="Close">Close</button>';
 D.body.appendChild(b);fin('now teach it shown');var t=setTimeout(off,14000);
 function off(){clearTimeout(t);if(b.parentNode)b.parentNode.removeChild(b)}
 D.getElementById('gsu-pio-how').addEventListener('click',function(){off();var c=D.getElementById('gsu-pio-card');if(c){c.scrollIntoView({behavior:'smooth',block:'center'});var g=D.getElementById('gsu-pio-plan')||D.getElementById('gsu-pio-go');if(g)try{g.focus({preventScroll:true})}catch(e){}}
  else{/* a game that keeps its whole screen has no card: go to the teaching page */var t=k==='cert'?subject():title();location.href=k==='book'?U+'?b='+encodeURIComponent(t)+'#find':T+'?k='+(k==='cert'?'lesson':k)+'&t='+encodeURIComponent(t)+'&u='+encodeURIComponent(k==='cert'?study():location.origin+location.pathname)+'#card'}});
 D.getElementById('gsu-pio-x').addEventListener('click',function(){off();try{sessionStorage.setItem('gsu_pio_bar','x')}catch(e){}})}
var OURS=/^(taught one|teach card|teach link|now teach|story |lit one|book opened|lesson plan|teach |thank you|my lesson plan)/;
D.addEventListener('gsu:finish',function(){setTimeout(bar,900)});
function pass(){if(kind()!=='cert')return true;var e=D.getElementById('passBlock')||D.getElementById('screen-pass')||D.getElementById('gsu-exam');if(!e)return n>20;
 function ok(){return e.id==='passBlock'?!e.classList.contains('hide'):e.id==='screen-pass'?e.classList.contains('active'):!!e.querySelector('.ex-result .ex-tier')}
 var o=new MutationObserver(function(){if(ok()){o.disconnect();setTimeout(function(){bar(true)},900)}});o.observe(e,{attributes:true,attributeFilter:['class'],childList:true});return true}
function hook(){var M=window.GSU_MICRO;if(!M||M.__pio)return !!M;var o=M.count;M.count=function(w,d){try{if(w==='finish'&&!OURS.test(String(d||'')))setTimeout(bar,900)}catch(e){}return o.apply(this,arguments)};M.__pio=1;return true}

var n=0,L=OWN?1:0,F=!WWW,TR=!WWW,C=0,HK=0,PO=0,PS=0,S=0;
function go(){hourFoot();var t=setInterval(function(){try{L=L||line();F=F||foot();TR=TR||tour();C=C||card();HK=HK||hook();PS=PS||pass();PO=PO||post();S=S||slim()}catch(e){}if((L&&F&&TR&&C&&HK&&PS&&PO&&S)||++n>70)clearInterval(t)},500)}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',go);else go();
})();
