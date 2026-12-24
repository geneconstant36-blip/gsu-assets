/* GSU MY WEEK 1.0.0 (Dec 23 2026, for the Chancellor: "implement your first three technologies as rapidly as possible"). The weekly streak.
   Five minutes of real learning in a day lights that day's lamp. Counting needs the page in view AND the learner doing something
   (reading, scrolling, tapping, listening) in the last minute. Works on both GSU sites together through one small cookie on this device:
   gsu_wk = goal . first week number . one two-digit code per week . today . seconds today. No name, nothing sent anywhere.
   A week is won when the learner reaches the goal they picked (2, 3 or 5 days). A spare week is earned every four won weeks, so one missed
   week does not wipe out months of work. Shows one small note when a lamp is lit, never a banner. Off on a page: <body data-gsu-noweek>. */
(function(){'use strict';
if(window.GSU_WEEK)return;try{if(window.self!==window.top)return}catch(e){return}
var NEED=300,CK='gsu_wk',LS='gsu_wk',D=864e5,R='https://read.globalsovereignuniversity.org/';
function dn(t){t=t||new Date();return Math.floor((Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()))/D)}
function wk(d){return Math.floor((d+3)/7)} /* Monday starts the week */
function dow(d){return(d+3)%7}
function get(){var m=document.cookie.match(/(?:^|; )gsu_wk=([^;]*)/),v=m&&m[1];if(!v)try{v=localStorage.getItem(LS)}catch(e){}
 var p=(v||'').split('.'),o={g:3,w0:wk(dn()),m:[],d:dn(),s:0};
 if(p.length===5&&/^[235]$/.test(p[0])&&/^\d+$/.test(p[1])&&/^([0-9a-f]{2})*$/.test(p[2])){o.g=+p[0];o.w0=+p[1];o.m=(p[2].match(/../g)||[]).map(function(x){return parseInt(x,16)});if(+p[3]===o.d)o.s=+p[4]||0}
 while(o.m.length<=wk(o.d)-o.w0&&o.m.length<500)o.m.push(0);if(o.m.length>104){o.w0+=o.m.length-104;o.m=o.m.slice(-104)}return o}
function put(o){var v=[o.g,o.w0,o.m.map(function(x){return('0'+x.toString(16)).slice(-2)}).join(''),o.d,Math.round(o.s)].join('.'),h=location.hostname;
 document.cookie=CK+'='+v+'; path=/; max-age=34560000; samesite=lax'+(/globalsovereignuniversity\.org$/.test(h)?'; domain=.globalsovereignuniversity.org; secure':'');try{localStorage.setItem(LS,v)}catch(e){}}
function count(x){var n=0,i;for(i=0;i<7;i++)if(x>>i&1)n++;return n}
function sum(o){o=o||get();var L=o.m.length-1,run=0,best=0,spare=1,used=[],i;for(i=0;i<=L;i++){if(o.m[i]&128){run++;if(run%4===0)spare=Math.min(2,spare+1)}else if(i<L){if(run&&spare){spare--;used.push(i)}else{run=0;spare=1}}best=Math.max(best,run)}
 return{goal:o.g,days:count(o.m[L]&127),mask:o.m[L]&127,won:!!(o.m[L]&128),run:run,best:best,spare:spare,used:used,weeks:o.m,today:dow(o.d),lit:!!(o.m[L]>>dow(o.d)&1),sec:o.s,need:NEED}}
function light(o){var L=o.m.length-1,b=1<<dow(o.d);if(o.m[L]&b)return false;o.m[L]|=b;if(count(o.m[L]&127)>=o.g)o.m[L]|=128;put(o);var s=sum(o);note(s);try{document.dispatchEvent(new CustomEvent('gsu:lamp',{detail:s}))}catch(e){}ring();return true}
function goal(g){var o=get(),L=o.m.length-1;o.g=g;o.m[L]=count(o.m[L]&127)>=g?o.m[L]|128:o.m[L]&127;put(o);return sum(o)}
function note(s){if(/\/my-week(\.html)?$/.test(location.pathname))return;var a=document.createElement('a');a.href=R+'my-week.html';a.id='gsu-wk-note';a.setAttribute('role','status');
 a.innerHTML='<b></b><span></span>';a.firstChild.textContent="Today's lamp is lit.";a.lastChild.textContent=s.won&&s.days===s.goal?' You won the week! See My Week':' '+s.days+' of '+s.goal+' days this week. See My Week';
 a.style.cssText='position:fixed;left:16px;bottom:112px;z-index:2147482000;max-width:290px;background:#000;color:#F5F1E8;border:2px solid #C9A84C;border-radius:12px;padding:12px 16px;font:16px/1.4 Verdana,Arial,sans-serif;text-decoration:none;box-shadow:0 0 22px rgba(201,168,76,.45)';a.firstChild.style.color='#FFF5B8';
 document.body.appendChild(a);setTimeout(function(){a.remove()},12000)}
/* tell the bell not to ring today (only if this device has the bell on) */
function ring(){try{var b=JSON.parse(localStorage.getItem('gsu_bell')||'null');if(b&&b.ep)fetch('https://gsu-live.geneconstant36.workers.dev/bell/done',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ep:b.ep}),keepalive:true}).catch(function(){})}catch(e){}}
window.GSU_WEEK={get:function(){return sum()},goal:goal,_:{get:get,put:put,light:light,dn:dn,wk:wk,sum:sum}};
if(document.body&&document.body.hasAttribute('data-gsu-noweek'))return;
var act=Date.now(),last=Date.now(),pend=0;['scroll','keydown','pointerdown','touchstart','pointermove'].forEach(function(e){addEventListener(e,function(){act=Date.now()},{passive:true,capture:true})});
setInterval(function(){var n=Date.now(),sp=false;try{sp=speechSynthesis.speaking}catch(e){}if(!sp)sp=[].some.call(document.querySelectorAll('audio,video'),function(m){return!m.paused&&!m.muted});
 if(!document.hidden&&(n-act<6e4||sp))pend+=Math.min(n-last,6000)/1000;last=n;if(pend>=14)flush()},5000);
function flush(){if(!pend)return;var o=get();o.s+=pend;pend=0;if(o.s>=NEED&&!(o.m[o.m.length-1]>>dow(o.d)&1))light(o);else put(o)}
addEventListener('pagehide',flush);document.addEventListener('visibilitychange',function(){if(document.hidden)flush();else last=Date.now()});
})();
/* GSU MICRO MEASURES loader (Dec 23 2026): one line here covers both GSU sites. To switch it off, delete this line. */
(function(){try{if(window.GSU_MICRO||window.top!==window.self||document.querySelector('script[src*="gsu-micro-"]'))return;var s=document.createElement('script');s.src='https://read.globalsovereignuniversity.org/js/gsu-micro-1.0.1.js';s.async=true;document.head.appendChild(s)}catch(e){}})();
/* GSU TOUR 101 loader (Dec 23 2026): How You Say It in the Campus Tour menu. Main site only. Delete this line to take it out. */
(function(){try{if(window.GSU_T101||window.top!==window.self||location.hostname.indexOf('read.')===0)return;var s=document.createElement('script');s.src='https://read.globalsovereignuniversity.org/js/gsu-tour-101-1.0.0.js';s.async=true;document.head.appendChild(s)}catch(e){}})();
/* FROM THE AUTHOR loader (Dec 24 2026): his short note on a book's own page. Main site /books/ only. Delete this line to take it out. */
(function(){try{if(window.GSU_ANOTE||window.top!==window.self||location.hostname.indexOf('read.')===0||location.pathname.indexOf('/books/')!==0)return;var s=document.createElement('script');s.src='https://read.globalsovereignuniversity.org/js/gsu-author-note-1.0.0.js';s.async=true;document.head.appendChild(s)}catch(e){}})();
/* GENO'S GREETING STEPS ASIDE (Dec 24 2026, approved by the Chancellor: "GENO is blocking a lot of real estate"). The bubble shows once per visit, then closes by itself:
   6 seconds on a phone, 10 on a computer. GENO himself stays where he is, and a tap still opens him. Never closes under a finger, a mouse or the keyboard. Delete these lines to undo. */
(function(){try{if(window.GSU_GENO_NOTE||window.top!==window.self)return;window.GSU_GENO_NOTE=1;
var K='gsu_geno_said',said=false;try{said=sessionStorage.getItem(K)==='1'}catch(e){}
var s=document.createElement('style');s.textContent='#geno-dock.gd-said .gd-note{display:none!important}';document.head.appendChild(s);
var n=0,t=setInterval(function(){var d=document.getElementById('geno-dock');if(!d){if(++n>60)clearInterval(t);return}clearInterval(t);
 if(said){d.classList.add('gd-said');return}
 (function wait(ms){setTimeout(function(){var b=d.querySelector('.gd-note');if(b&&(b.matches(':hover')||b.contains(document.activeElement)))return wait(2000);d.classList.add('gd-said');try{sessionStorage.setItem(K,'1')}catch(e){}},ms)})(innerWidth<=700?6000:10000)},500)}catch(e){}})();
/* STEP ASIDE loader (Dec 24 2026): on phones, one small GENO head in place of the figure, the language button and the call bar. Main site only. Delete this line to undo. */
(function(){try{if(window.GSU_ASIDE||window.top!==window.self||location.hostname.indexOf('read.')===0||!matchMedia('(max-width:900px)').matches)return;var s=document.createElement('script');s.src='https://read.globalsovereignuniversity.org/js/gsu-step-aside-1.0.0.js';s.async=true;document.head.appendChild(s)}catch(e){}})();
/* THE TOP OF EVERY PAGE (Dec 24 2026): the space kept for the menu was 32 px too short, so the menu hid the top of the "Help me! Anyone! Please!" strip at every screen size. This keeps the space exactly as tall as the menu. Main site only. */
(function(){try{var h=document.documentElement,n=document.querySelector('nav.gn'),s=document.querySelector('.gn-spacer');if(!n||!s||window.GSU_TOPFIT)return;window.GSU_TOPFIT=1;
var c=document.createElement('style');c.textContent='.gn-spacer.gn-spacer.gn-spacer{height:var(--gsu-nav-h)!important}';
function fit(){if(getComputedStyle(n).position!=='fixed')return;var v=n.getBoundingClientRect().height;if(v>40&&v<innerHeight*.6)h.style.setProperty('--gsu-nav-h',v+'px')}
fit();if(h.style.getPropertyValue('--gsu-nav-h'))document.head.appendChild(c);if(window.ResizeObserver)new ResizeObserver(fit).observe(n);addEventListener('resize',fit)}catch(e){}})();
