/* GSU Lab links 1.0.1 (Dec 22 2026, late: "read" band = Read It Tonight on the reading pages; /learn-to-read gets the nightly path in door 3 and the 1.1.2 ways list)
   GSU Lab links 1.0.0 (Dec 22 2026, Claude, for the Chancellor: "Change orders should be a part of every trades book and page"; "complete this mission").
   Draws ONE band, once per page, between two sections about a quarter of the way down (above the footer when there is no safe gap):
   - trades pages: GEEN FRANKENSTEEN's Change Order Lab, with the book page link
   - learning-with-AI pages: The Night Class, with the book page link
   Skips exams, tests and certificate pages, and any page that already links to that tool.
   To undo: remove its line from the loader that calls it. */
(function(){
'use strict';
var R='https://read.globalsovereignuniversity.org/',W='https://www.globalsovereignuniversity.org/books/';
var p=location.pathname.replace(/\/+$/,'').toLowerCase();
var NO=/(exam|test|quiz|certif|verify|quid-pro-quo|donat|give|contact|about|learn-to-read|podcast)/;
var TRADE=/^\/(tradification|trade-floor|ways-to-learn-a-trade|residential-(electrical|framing)|plumbing|hvac|basic-appliance-repair|appliance-repair|stonemasons|solar-pv|building-maintenance|trades-geometry|trades-dictionary|carpentry|welding|roofing|drywall|concrete|painting|the-hiring-hall|entrepreneurship|business$|the-947-race|field-room)/;
var AI=/^\/(ways-to-read|ways-to-learn-math|digitification|computer-literacy|teachable-agents|future-of-education|ai-tpm-class|critical-thinking$|what-if|front-porch|the-front-porch|free-tutor|new-ways-to-learn)/;
/* book pages: the ebook button in GSU gold instead of the default blue (titles added after store-buttons 1.20.2) */
if(/^\/books\/[^\/]+$/.test(p)){var gb=document.createElement('style');gb.textContent='.bt-cta-row a.w-button[href*="gumroad.com"]{display:inline-block;background:#C9A84C!important;color:#000!important;font:700 17px Arial,sans-serif;border-radius:8px;padding:13px 22px;text-decoration:none}';document.head.appendChild(gb)}
var READ=/^\/(adult-literacy-lab|phonics|the-reading-climb|farnsworth-reading|karaoke-reading|reading-arsenal|second-chance|way-(listen-buttons|say-it-back|karaoke-reading))$/;
if(p==='/learn-to-read'){ltr();return}
var K=TRADE.test(p)?'lab':AI.test(p)?'night':READ.test(p)?'read':'';
if(!K||NO.test(p)&&p!=='/free-tutor')return;
var B={
lab:{h:'change-order-lab.html',i:'img/geen-frankensteen-head-160.png',a:'GEEN FRANKENSTEEN, GSU Trades spokesman',k:'Free trades tool',t:'Before the extra work, sign the change',
 d:'“It’s only a small change” has wrecked many a budget. GEEN FRANKENSTEEN’s Change Order Lab lets you write a change order, print it, and play the job from either side of the table.',b:'Open the Change Order Lab',l:'its-only-a-small-change',n:'The book: It’s Only a Small Change'},
night:{h:'the-night-class.html',i:'img/night-class-share-1200x630.jpg',a:'Miss Lazy, smiling beside a soft chair in a dim room',k:'Free learning tool',t:'The Night Class',
 d:'AI can teach you, or it can do the work and leave you no wiser. Build a question it will teach from, plan one small test for tomorrow, and play against Miss Lazy.',b:'Open The Night Class',l:'learn-it-tonight-use-it-tomorrow',n:'The book: Learn It Tonight, Use It Tomorrow'},
read:{h:'read-it-tonight.html',i:'img/read-it-tonight-share-1200x630.jpg',a:'A man at his kitchen table at night, reading the back of a food box',k:'Free, 15 minutes a night',t:'Read It Tonight, Use It Tomorrow',
 d:'The page talks to you. Hear one short page, read it, and try one of 32 ways. The next day, read one real thing.',b:'Start tonight',l:'28-ways-to-learn-to-read',n:'The book: 28 Ways to Learn to Read'}}[K];
function go(){
 if(document.getElementById('gsu-lab-band')||document.querySelector('a[href*="/'+B.h+'"]'))return;
 var c=document.createElement('style');c.textContent='#gsu-lab-band{background:#000;padding:40px 18px;border-top:1px solid rgba(201,168,76,.3)}#gsu-lab-band .in{max-width:900px;margin:0 auto;border:1px solid #C9A84C;border-radius:12px;display:flex;gap:22px;align-items:center;padding:22px;flex-wrap:wrap}#gsu-lab-band img{width:104px;height:104px;border-radius:12px;object-fit:cover;flex:none}#gsu-lab-band .tx{flex:1;min-width:240px;color:#F5F1E8;font-family:Georgia,serif}#gsu-lab-band .k{color:#FF6B5E;font:700 14px Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;margin:0 0 6px}#gsu-lab-band h3{font:400 27px/1.2 Georgia,serif;margin:0 0 8px;color:#F2C14E}#gsu-lab-band p.d{font-size:17px;line-height:1.55;margin:0;color:#E9E3D3}#gsu-lab-band .r{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}#gsu-lab-band a{display:inline-flex;align-items:center;min-height:44px;font:700 15px Arial,sans-serif;padding:8px 18px;border-radius:8px;text-decoration:none;border:2px solid #C9A84C;color:#F2C14E}#gsu-lab-band a.s{background:#C9A84C;color:#000}';
 document.head.appendChild(c);
 var s=document.createElement('section');s.id='gsu-lab-band';s.setAttribute('aria-label',B.t);
 s.innerHTML='<div class="in"><img loading="lazy" width="104" height="104" src="'+R+B.i+'" alt="'+B.a+'"><div class="tx"><p class="k">'+B.k+'</p><h3>'+B.t+'</h3><p class="d">'+B.d+'</p><div class="r"><a class="s" href="'+R+B.h+'">'+B.b+'</a><a href="'+W+B.l+'">'+B.n+'</a></div></div></div>';
 /* high on the page: between two whole sections, about a quarter of the way down, never inside running text */
 var H=document.documentElement.scrollHeight,box=document.body,n=null,i,k,big;
 for(i=0;i<4;i++){big=null;for(k=0;k<box.children.length;k++){var q=box.children[k];if(/^(DIV|MAIN|SECTION|ARTICLE)$/.test(q.tagName)&&q.offsetHeight>H*.6)big=q}if(!big)break;box=big}
 var kids=[].slice.call(box.children).filter(function(e){return e.offsetHeight>0}),text=kids.some(function(e){return /^(P|H1|H2|H3|H4|UL|OL)$/.test(e.tagName)});
 if(!text&&getComputedStyle(box).display==='block')for(k=1;k<kids.length;k++){var y=kids[k].getBoundingClientRect().top+scrollY;if(/^(DIV|SECTION|ARTICLE)$/.test(kids[k].tagName)&&getComputedStyle(kids[k]).position!=='fixed'&&y>Math.max(700,H*.12)&&y<H*.6){n=kids[k];break}}
 if(/^\/ways-to-/.test(p)){var g=document.querySelector('section[id$="-g1"]');if(g)n=g}
 if(n){n.parentNode.insertBefore(s,n);return}
 n=document.querySelector('#gsu-site-footer,footer,[class*="site-footer"]');
 while(n&&n.parentNode&&n.parentNode!==document.body)n=n.parentNode;
 if(n&&n.parentNode)n.parentNode.insertBefore(s,n);else document.body.appendChild(s);
}
/* /learn-to-read: its page code is one long embed, so the two changes are made here */
function ltr(){function f(){var T=R+'read-it-tonight.html',d=document.querySelector('.icr-door[data-door="better"] .icr-links');
 if(d&&!d.querySelector('a[href="'+T+'"]')){var a=document.createElement('a');a.className='icr-btn';a.href=T;a.textContent='Start tonight: 15 minutes';d.insertBefore(a,d.firstChild)}
 var w=window.GSUWaysToRead,b=document.getElementById('wr-band');if(b&&b.getAttribute('data-built')&&!b.querySelector('a[href="'+T+'"]')){b.removeAttribute('data-built');var s=document.createElement('script');s.src=R+'js/gsu-ways-to-read-1.1.2.js';document.head.appendChild(s)}}
 document.readyState==='complete'?setTimeout(f,300):addEventListener('load',function(){setTimeout(f,300)})}
function later(){setTimeout(go,900)}
document.readyState==='complete'?later():addEventListener('load',later);
})();
