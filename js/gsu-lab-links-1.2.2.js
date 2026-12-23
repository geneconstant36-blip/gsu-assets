/* GSU Lab links 1.2.1 (Dec 23 2026: offline library page fixes) = 1.2.0 (Dec 22 2026, 11:41 pm). The Chancellor on the King Rabbit banners: "these added banners are too big and this is not going to work. Please remove them."
   All banners and bands are gone from every page. What stays: /learn-to-read door 3 and its 32-ways list; the gold ebook button on book pages. */
(function(){
'use strict';
var R='https://read.globalsovereignuniversity.org/',p=location.pathname.replace(/\/+$/,'').toLowerCase();
/* book pages: the ebook button in GSU gold instead of the default blue (titles added after store-buttons 1.20.2) */
if(/^\/books\/[^\/]+$/.test(p)){var gb=document.createElement('style');gb.textContent='.bt-cta-row a.w-button[href*="gumroad.com"]{display:inline-block;background:#C9A84C!important;color:#000!important;font:700 17px Arial,sans-serif;border-radius:8px;padding:13px 22px;text-decoration:none}';document.head.appendChild(gb)}
if(p==='/learn-to-read')ltr();
/* /learn-to-read: its page code is one long embed, so the two changes are made here */
function ltr(){function f(){var T=R+'read-it-tonight.html',d=document.querySelector('.icr-door[data-door="better"] .icr-links');
 if(d&&!d.querySelector('a[href="'+T+'"]')){var a=document.createElement('a');a.className='icr-btn';a.href=T;a.textContent='Start tonight: 15 minutes';d.insertBefore(a,d.firstChild)}
 var w=window.GSUWaysToRead,b=document.getElementById('wr-band');if(b&&b.getAttribute('data-built')&&!b.querySelector('a[href="'+T+'"]')){b.removeAttribute('data-built');var s=document.createElement('script');s.src=R+'js/gsu-ways-to-read-1.1.2.js';document.head.appendChild(s)}}
 document.readyState==='complete'?setTimeout(f,300):addEventListener('load',function(){setTimeout(f,300)})}

/* 1.2.1 (Dec 23 2026): "No free books, period." The offline library is now a lean 35 MB file with Chapter 1 of each book. These two pages are long embeds, so the numbers and the link are corrected here. */
if(p==='/university-on-a-stick'||p==='/download')fixPack();
function fixPack(){var Z=R+'gsu-university-on-a-stick.zip',N=[[/Chapter 1 of 69 GSU books, five complete homeschool books,/g,'Chapter 1 of more than 90 GSU books,'],[/^69$/,'90+'],[/46(\s)MB/g,'35$1MB'],[/84(\s)MB/g,'55$1MB'],
 [/Printable PDFs \(17 homeschool lesson plans and more\)/,'Printable lesson plans (PDF)'],[/His video and the book/,'Chapter 1 of the book'],[/^ are included\./,' is included.'],
 [/559 files/g,'790 files'],[/^559$/,'790'],[/^497$/,'632'],[/497 web pages/g,'632 web pages'],[/497 ready/ig,'632 ready'],[/^20$/,'78'],[/20 printable PDFs/ig,'78 printable lesson plans'],[/^Printable PDFs$/i,'Printable lesson plans'],
 [/5 September 2026/,'23 December 2026'],[/Maths textbook readers for grades four through seven, the reading programme/,'Chapter 1 of more than 90 books, the reading program'],
 [/Ten complete homeschool lessons, the Talking Toolbox wall cards, the HVAC apprentice.s field guide, and more\./,'Lesson plans for homeschool families, teachers and trades crews.'],
 [/11 packaged kits/,'5 packaged kits'],[/First Reader, Money & Numbers, the Trades Survival Pack, and the full certification exam wall\./,'First Reader, Money & Numbers, and the Trades Survival Pack.'],
 [/\s*(\u2014|-)\s*plus GENO.s introduction video/,'']];
 function f(){document.querySelectorAll('a[href*="gsu-assets/archive/refs/heads/main.zip"]').forEach(function(a){a.href=Z});
  document.querySelectorAll('.uosx tr').forEach(function(r){var t=r.textContent;if(/Complete homeschool books/.test(t))r.remove();else if(/Downloadable kits/.test(t))r.cells[1].textContent='5'});
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){var q=n.parentNode&&n.parentNode.nodeName;if(q==='SCRIPT'||q==='STYLE')continue;var v=n.nodeValue,o=v;
   var u=v.trim();N.forEach(function(k){if(k[0].source.charAt(0)==='^'&&k[0].source.slice(-1)==='$'){if(k[0].test(u))v=v.replace(u,k[1])}else v=v.replace(k[0],k[1])});if(v!==o)n.nodeValue=v}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f()}

/* 1.2.2 (Dec 23 2026): (1) The World Climb reader now holds Chapter 1 only, so the free class says so. (2) My Week counts learning on this site too. */
var wc=p.match(/^\/world-climb-(class|\d+)$/);if(wc){var fw=function(){document.querySelectorAll('a[href*="world-climb.html"]').forEach(function(a){a.href=R+'world-climb.html#ch-1';if(/^Read chapter/i.test(a.textContent.trim()))a.textContent='Read Chapter 1, free';else if(/Read the book free/i.test(a.textContent))a.textContent='Read Chapter 1 free';else if(/Open The World Climb reader/.test(a.textContent))a.textContent='Open Chapter 1 \u2192'});
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){var v=n.nodeValue;if(/Read the whole book, free/.test(v))n.nodeValue=v.replace('Read the whole book, free','Read Chapter 1, free');else if(/All fourteen chapters and the Barter Dictionary are in the reading room/.test(v))n.nodeValue=v.replace('All fourteen chapters and the Barter Dictionary are in the reading room','The Introduction and Chapter 1 are in the reading room')}};document.readyState==='loading'?document.addEventListener('DOMContentLoaded',fw):fw()}
if(!window.GSU_WEEK&&!document.querySelector('script[src*="gsu-week-"]')){var gw=document.createElement('script');gw.src=R+'js/gsu-week-1.0.0.js';gw.defer=true;document.head.appendChild(gw)}
})();
