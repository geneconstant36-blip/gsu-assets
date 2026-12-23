/* GSU Lab links 1.2.0 (Dec 22 2026, 11:41 pm). The Chancellor on the King Rabbit banners: "these added banners are too big and this is not going to work. Please remove them."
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
})();
