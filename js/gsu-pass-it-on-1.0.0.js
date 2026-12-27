/* GSU Pass It On 1.0.0 (Dec 26 2026). The Chancellor: every buyer of a book "can become a teacher and share that knowledge with countless others ...
   we should elevate that and make this known concisely." One quiet line, no banner:
   (1) under the first lesson-plan link on a page (book pages and game pages): "With this plan, you can teach someone else."
   (2) main site only: one line in the footer, and stop 102 at the end of the Take the Campus Tour menu (the gsu-tour-101 way).
   Links to read.globalsovereignuniversity.org/pass-it-on.html. Loaded by gsu-footer.js (read site) and gsuadsaccountsetup (main site). */
(function(){'use strict';if(window.GSU_PIO)return;try{if(window.top!==window.self)return}catch(e){return}window.GSU_PIO='1.0.0';
var U='https://read.globalsovereignuniversity.org/pass-it-on.html',WWW=/^(www\.)?globalsovereignuniversity\.org$/.test(location.hostname);
if(/^\/pass-it-on/.test(location.pathname))return;
function line(){if(document.getElementById('gsu-pio'))return true;
 var as=[].slice.call(document.querySelectorAll('a[href*="lesson-plan"]')).filter(function(a){return /lesson-plans?[^\/]*\.(pdf|html)([?#]|$)/i.test(a.href)&&!a.closest('nav,header,footer,#gsu-return-bar,#gsu-site-footer')&&a.offsetParent!==null});
 if(!as.length)return false;
 var a=as[0],b=a.closest('ul,ol,table')||a.closest('p'),inside=false,par=a.parentNode,fl=function(e){return /flex|grid/.test(getComputedStyle(e).display)};
 if(!b){b=a;if(par&&!/^(BODY|MAIN)$/.test(par.tagName)&&par.textContent.length<500){b=par;inside=!fl(par)}}
 if(!inside&&b.parentNode!==document.body&&fl(b.parentNode)&&b.parentNode.parentNode&&b.parentNode.textContent.length<900)b=b.parentNode;
 var cs=getComputedStyle(a),clear=/rgba\(\d+, \d+, \d+, 0\)|transparent/.test(cs.backgroundColor)&&cs.backgroundImage==='none',col=clear?cs.color:'#D4AF37';
 var many=as.filter(function(x){return b.contains(x)&&x.href!==a.href}).length>0;
 var p=document.createElement('p');p.id='gsu-pio';p.setAttribute('style','margin:10px 0;font-size:17px;line-height:1.5');
 p.innerHTML='With '+(many?'these plans':'this plan')+', you can teach someone else. <a href="'+U+'" style="color:'+col+';text-decoration:underline">Read it. Teach it. Pass it on.</a>';
 if(b.tagName==='P'){var bs=getComputedStyle(b);p.style.paddingLeft=bs.paddingLeft;p.style.paddingRight=bs.paddingRight;if(parseFloat(bs.marginLeft)<60)p.style.marginLeft=bs.marginLeft}
 if(inside)b.appendChild(p);else b.parentNode.insertBefore(p,b.nextSibling);return true}
function foot(){if(document.getElementById('gsu-pio-f'))return true;var f=document.querySelector('.gsu-footer,footer');if(!f)return false;
 var p=document.createElement('p');p.id='gsu-pio-f';p.setAttribute('style','text-align:center;margin:0;padding:12px 14px 4px;font:16px/1.5 Georgia,serif;color:#F3EEE3');
 p.innerHTML='A book teaches one person. A book with a lesson plan makes a teacher. <a href="'+U+'" style="color:#FFE7A8;text-decoration:underline">Read it. Teach it. Pass it on.</a>';
 f.insertBefore(p,f.firstChild);return true}
function tour(){var li=document.querySelector('nav.gn .gn-bot li.gtm');if(!li)return false;if(li.querySelector('.mega-col a[href="'+U+'"]'))return true;
 var l=li.querySelector('.mega-col > a[href$="/how-you-say-it.html"]'),c=l&&l.parentNode;if(!c||!c.__gsuLock||c.lastElementChild!==l)return false;
 var a=document.createElement('a');a.href=U;a.setAttribute('data-gtm-cb','3');a.setAttribute('data-gtm-add','pass-it-on');a.setAttribute('role','menuitem');a.className='gsu-tml-new';a.innerHTML='<i aria-hidden="true"></i>Read It. Teach It. Pass It On.';c.appendChild(a);return true}
var n=0,L=0,F=!WWW,T=!WWW;function go(){var t=setInterval(function(){try{L=L||line();F=F||foot();T=T||tour()}catch(e){}if((L&&F&&T)||++n>70)clearInterval(t)},500)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
