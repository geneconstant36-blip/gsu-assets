/* GSU Lab links 1.1.1 (Dec 22 2026, night). The Chancellor: "I want to see banners similar in attention getting as the Answer ER. The night class is
   Homeschooling and adult education. Read it is literacy and homeschooling. The change order is pure trades."
   Still picture banners (img/king-*-wide.webp, phones under 700 px: king-*-phone.webp), whole banner is the link, one per page near the top;
   homeschool pages get two (The Night Class and Read It Tonight). Also: /learn-to-read door 3 and its 32-ways list (from 1.0.1); gold ebook button on book pages.
   Skips exams, tests, certificates, donation and contact pages. To undo: 1.0.1. */
(function(){
'use strict';
var R='https://read.globalsovereignuniversity.org/';
var p=location.pathname.replace(/\/+$/,'').toLowerCase();
var NO=/(exam|test$|quiz|certif|verify|quid-pro-quo|donat|^\/give|contact|^\/about|thank-you|application|^\/first-)/;
var TRADE=/^\/(tradification|trade-floor|ways-to-learn-a-trade|the-call-in|residential-(electrical|framing)|plumbing|hvac|basic-appliance-repair|appliance-repair|stonemasons|solar-pv|building-maintenance|trades-geometry|trades-dictionary|carpent|welding|welder|roof|drywall|concrete|painter|painting|ironworker|millwright|elevator|boilermaker|heavy-equipment|glazier|lineman|shop-math|tool-bench|fault-bench|night-call|crew-commander|how-to-|the-hiring-hall|field-room|dictionary-of-equivalence|cross-industry-translator|before-you-sign|the-house-call)/;
var BOTH=/^\/(homeschool|homeschool-guide|record-kit|the-second-report-card|skills-map|six-rooms|begin|second-chance)$/;
var READ=/^\/(ways-to-read|two-ways-to-read|adult-literacy-lab|phon|the-reading-climb|farnsworth-reading|karaoke-reading|reading-|read-with-me|read-my-paper|my-reading|readification|linguification|spellification|spelling-patterns|syllable-types|morphology-mouth|digraph|vowel-valley|minimal-pairs-lab|the-mouth-that|the-sound-before|word-family|word-hunter|bridge-to-big-words|comprehension-(bridge|quest)|context-clues|main-idea-master|vocabulary-|speed-reader|fractured-words|you-are-what-you-read|open-my-book|learn-to-read|way-|helix-pillars\/)/;
var NIGHT=/^\/(ways-to-learn-math|digitification|computer-literacy|teachable-agents|future-of-education|ai-|critical-thinking$|what-if$|front-porch|free-tutor|new-ways-to-learn|learning-center|career-guidance|essential-skills|how-your-brain-learns|study-strategy|finish-what-you-started|self-reliance|robot-proof|entrepreneurship|business$|forge-your-future|mini-workshops|thinkification|writification|writing-that|from-blank-page|find-your-voice|mathification|math-at-home|grade-\d-math-class|the-hybrid-turn|life-command-center|learner-intake|goal-getter)/;
/* book pages: the ebook button in GSU gold instead of the default blue (titles added after store-buttons 1.20.2) */
if(/^\/books\/[^\/]+$/.test(p)){var gb=document.createElement('style');gb.textContent='.bt-cta-row a.w-button[href*="gumroad.com"]{display:inline-block;background:#C9A84C!important;color:#000!important;font:700 17px Arial,sans-serif;border-radius:8px;padding:13px 22px;text-decoration:none}';document.head.appendChild(gb)}
if(p==='/learn-to-read')ltr();
var K=NO.test(p)?[]:BOTH.test(p)?['night','read']:TRADE.test(p)?['change']:READ.test(p)?['read']:NIGHT.test(p)?['night']:[];
if(!K.length)return;
var B={change:['change-order-lab.html','Only a small change? The Change Order Lab: write it, price it, sign it first. Open the Lab'],
night:['the-night-class.html','AI did it for me? The Night Class: make AI teach you instead. Start class'],
read:['read-it-tonight.html','Reading is hard? Read It Tonight: 15 minutes, and the page talks to you. Start Night 1']};
function go(){
 if(document.getElementById('gsu-lab-band'))return;
 var c=document.createElement('style');c.textContent='#gsu-lab-band{background:#000;padding:22px 0;margin:0;width:100%;position:relative;z-index:1}#gsu-lab-band a{display:block;max-width:1600px;margin:0 auto;text-decoration:none;border:0}#gsu-lab-band a+a{margin-top:12px}#gsu-lab-band img{display:block;width:100%;height:auto;margin:0;border:0;border-radius:0;max-width:none}#gsu-lab-band a:hover{filter:brightness(1.18)}#gsu-lab-band a:focus-visible{outline:3px solid #fff;outline-offset:2px}';
 document.head.appendChild(c);
 var s=document.createElement('div');s.id='gsu-lab-band';s.setAttribute('role','region');s.setAttribute('aria-label','Free classes to start tonight');
 s.innerHTML=K.map(function(k){return'<a href="'+R+B[k][0]+'" data-king="'+k+'"><picture><source media="(max-width:699px)" srcset="'+R+'img/king-'+k+'-phone.webp"><img src="'+R+'img/king-'+k+'-wide.webp" width="3200" height="260" alt="'+B[k][1]+'" decoding="async"></picture></a>'}).join('');
 /* near the top: after the first whole section (the page's own headline), never inside running text */
 var H=document.documentElement.scrollHeight,box=document.body,n=null,i,k,big;
 for(i=0;i<4;i++){big=null;for(k=0;k<box.children.length;k++){var q=box.children[k];if(/^(DIV|MAIN|SECTION|ARTICLE)$/.test(q.tagName)&&q.offsetHeight>H*.6)big=q}if(!big)break;box=big}
 var kids=[].slice.call(box.children).filter(function(e){return e.offsetHeight>0}),text=kids.some(function(e){return /^(P|H1|H2|H3|H4|UL|OL)$/.test(e.tagName)});
 if(!text&&getComputedStyle(box).display==='block')for(k=1;k<kids.length;k++){var y=kids[k].getBoundingClientRect().top+scrollY;if(/^(DIV|SECTION|ARTICLE)$/.test(kids[k].tagName)&&getComputedStyle(kids[k]).position!=='fixed'&&y>480&&y<Math.min(H*.6,1600)){n=kids[k];break}}
 if(/^\/ways-to-/.test(p)){var g=document.querySelector('section[id$="-g1"]');if(g)n=g}
 if(n){n.parentNode.insertBefore(s,n);return}
 /* no safe gap: directly under the strips at the top of the page */
 n=document.getElementById('gsu-ticker-nav')||document.getElementById('gsu-answer-er');if(n&&n.offsetHeight){n.parentNode.insertBefore(s,n.nextSibling);return}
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
