/* GSU MICRO MEASURES 1.0.1 (Dec 23 2026, for the Chancellor: "other measures ... on a micro level, filling in the cracks").
   Counts what happened on a page, never who did it. Sends only: the page address, one word from the list below, and a short label.
   No name, no visitor number, no cookie, nothing a person typed. Goes to GSU's own Worker (gsu-live /hit), table "micro".
   view   the page opened            real   15 seconds in view and a true tap, key, scroll or mouse move (label: where they came from)
   try    first press on a tool      half   read down to the middle        end    read to the bottom      stay   five active minutes
   back   came back on a later day   print  printed something              buy    pressed a buy button (label: book and kind)
   finish a game or lesson says "gsu:finish"   nothing  a search found nothing   friend  a secret link was opened
   broken one of our own pictures or files did not load, or the page is missing (label: the file)
   Each is counted once per page opening. Off on a page: <body data-gsu-nomicro>. */
(function(){'use strict';
if(window.GSU_MICRO)return;try{if(self!==top)return}catch(e){return}
var H=location.hostname;if(!/(^|\.)globalsovereignuniversity\.org$/.test(H)||navigator.webdriver&&!window.GSU_MICRO_TEST)return;
var U='https://gsu-live.geneconstant36.workers.dev/hit',done={},q=[],T=0,secs=0,act=0,human=false,real=false,nb=0;
window.GSU_MICRO={version:'1.0.1',count:hit};
function clean(s){return String(s||'').toLowerCase().replace(/[^a-z0-9 .\/_-]/g,' ').replace(/\s+/g,' ').trim().slice(0,80)}
function hit(w,d){d=clean(d);var k=w+'|'+d;if(done[k])return;done[k]=1;q.push([w,d]);clearTimeout(T);T=setTimeout(flush,1200)}
function flush(){clearTimeout(T);if(!q.length)return;var b=JSON.stringify({p:location.pathname,e:q.splice(0,12)});try{if(!(navigator.sendBeacon&&navigator.sendBeacon(U,b)))fetch(U,{method:'POST',body:b,keepalive:true}).catch(function(){})}catch(e){}}
function from(){var s=location.search,r='';if(/[?&](gclid|gbraid|wbraid)=/.test(s))return'google ads';try{r=document.referrer?new URL(document.referrer).hostname.replace(/^www\./,''):''}catch(e){}
 if(/[?&]utm_source=chatgpt/i.test(s))return'chatgpt.com';if(!r)return'direct';if(/globalsovereignuniversity\.org$/.test(r))return'our own site';return r}
function off(){return document.body&&document.body.hasAttribute('data-gsu-nomicro')}
function start(){if(off())return;hit('view');if(/not found|\b404\b/i.test(document.title))hit('broken','page missing');
 try{var d=new Date(),day=d.getFullYear()*400+d.getMonth()*32+d.getDate(),o=+localStorage.getItem('gsu_seen_day')||0;back=o&&o<day;if(o!==day)localStorage.setItem('gsu_seen_day',day)}catch(e){}
 tick=setInterval(beat,1000);look()}
var back=false,tick=0;
function mark(e){if(e&&e.isTrusted===false&&!window.GSU_MICRO_TEST)return;human=true;act=Date.now()}
['pointerdown','keydown','pointermove','touchstart','wheel','scroll'].forEach(function(n){addEventListener(n,mark,{passive:true,capture:true})});
function beat(){if(document.hidden)return;if(secs<15||Date.now()-act<60000)secs++;
 if(!real&&secs>=15&&human){real=true;hit('real',from());if(back)hit('back');depth()}
 if(real&&secs>=300){hit('stay');clearInterval(tick)}}
function depth(){if(!real)return;var h=document.documentElement.scrollHeight,v=innerHeight,y=scrollY+v;if(h<v*2)return;if(y>=h*.5)hit('half');if(y>=h*.9)hit('end')}
var ds=0;addEventListener('scroll',function(){if(ds)return;ds=setTimeout(function(){ds=0;depth()},700)},{passive:true});
/* store codes to book names, taken from the book rail (paperback codes by their first nine letters) */
var PB={"7Xi64guWU":"hvac-apprentices-field-guide","4Ox7CVriQ":"principles-of-professional-plumbing","c8NdhNJdR":"trades-business-math","olyCo7r3T":"job-site-math","B4hc1zF5H":"trades-algebra","G7r6TtVKI":"50-ways-to-learn-a-trade","qC4IUb7Cj":"the-stonemasons-discipline","mrdZJxHON":"solar-photovoltaic-pv-installers","GpoH4AWNd":"basics-of-home-wiring","NUSpqClBH":"carpentry-without-the-crew","7oFDXfhmW":"trades-geometry","2dxE7TRYE":"the-ceiling-tile-installers-blueprint","sU0b6GuxG":"the-ultimate-guide-to-understanding-blueprints","WXhkrdPEh":"basic-appliance-repair","mp0m8Utu0":"residential-framing"},EB={"zaaqs":"the-apprentices-field-guide","dvzthb":"the-pre-apprentice-primer","residential-electrical":"sovereign-electrician","solar-pv-installers":"solar-photovoltaic-pv-installers","understanding-blueprints":"the-ultimate-guide-to-understanding-blueprints","ceiling-tile-installers-blueprint":"the-ceiling-tile-installers-blueprint","shellbreaker-protocol":"the-shellbreaker-protocol","60-resources":"60-resources-to-create-or-grow-your-business","smart-procurement-playbook":"the-smart-procurement-playbook-for-small-business","dignity-of-the-deal":"the-dignity-of-the-deal","digital-farm":"digital-farm-7","the-great-lawgivers":"the-great-lawgivers-2","history-of-the-americans-volume-1":"history-of-the-americans-vol-1-of-5","history-of-the-americans-volume-2":"history-of-the-americans-ii","history-of-the-americans-volume-3":"history-of-the-americans","history-of-the-americans-volume-4":"history-of-the-americans-iv","think-for-yourself":"50-essential-tools-to-think-for-yourself","make-24":"make-24-game","unschooling-high-school-handbook":"the-unschooling-high-school-handbook","the-rumination-workbook":"rumination-workbook","catastrophizing-workbook":"catastrophizing-book","modern-tpm":"modern-total-productive-maintenance-tpm","ai-tpm":"ai-tpm-a-profound-paradox"};
/* an IngramSpark link does not say which book it is, so ask the page */
function name(a){var m=location.pathname.match(/^\/books\/([a-z0-9-]+)/i),n=a,i,b;if(m)return m[1];
 for(i=0;n&&i<6;i++,n=n.parentElement){b=n.querySelectorAll?n.querySelectorAll('a[href*="/books/"],a[href*="gumroad.com/l/"]'):[];var S={},k;[].forEach.call(b,function(x){var q=x.href.match(/(?:\/books\/|\/l\/)([a-z0-9-]+)/i);if(q)S[q[1].toLowerCase()]=1});k=Object.keys(S);if(k.length===1)return k[0];if(k.length>1)break}
 return a.getAttribute('data-book')||a.getAttribute('aria-label')||a.title||a.textContent}
function kind(a){var u;try{u=new URL(a.href)}catch(e){return''}
 if(/gumroad\.com$/.test(u.hostname)){var c=(u.pathname.match(/\/l\/([^\/?]+)/)||[,''])[1];return'ebook '+(EB[c]||c)}
 if(/ingramspark\.com$/.test(u.hostname))return'paperback '+(PB[(u.search.match(/params=([^&]+)/)||[,''])[1].slice(0,9)]||name(a));
 if(/(^|\.)amazon\.com$/.test(u.hostname))return'amazon '+(u.pathname.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/i)||[,''])[1];return''}
document.addEventListener('click',function(e){if(e.isTrusted===false&&!window.GSU_MICRO_TEST||off())return;var t=e.target&&e.target.closest?e.target:null;if(!t)return;
 var a=t.closest('a[href]');if(a){var k=kind(a);if(k){hit('buy',k);flush()}return}
 if(t.closest('button,input,select,textarea,canvas,[role=button],summary')&&!t.closest('nav,header,footer'))hit('try')},true);
function look(){var L=[].slice.call(document.images).filter(function(i){return i.complete&&i.currentSrc&&!i.naturalWidth});L.forEach(function(i){bad(i.currentSrc)})}
function bad(s){try{var u=new URL(s,location.href);if(!/globalsovereignuniversity\.org$/.test(u.hostname)&&!/website-files\.com$/.test(u.hostname))return;if(nb++<3)hit('broken',decodeURIComponent(u.pathname).slice(-80))}catch(e){}}
addEventListener('error',function(e){var t=e.target;if(t&&t!==window&&/^(IMG|SCRIPT|LINK|AUDIO|VIDEO|SOURCE)$/.test(t.tagName))bad(t.currentSrc||t.src||t.href)},true);
addEventListener('beforeprint',function(){hit('print')});
['finish','nothing','friend'].forEach(function(n){document.addEventListener('gsu:'+n,function(){hit(n)})});
addEventListener('pagehide',flush);document.addEventListener('visibilitychange',function(){if(document.hidden)flush()});
if(document.readyState==='complete')start();else addEventListener('load',start);
})();
