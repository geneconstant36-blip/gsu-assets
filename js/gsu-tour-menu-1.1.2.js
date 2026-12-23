/* GSU Tour Menu 1.1.2 (Dec 23 2026): adds My Week, The Long Rope and GENO's Word Run before The Community Tool Library (the same place gsu-tour-look 1.0.0 gives them, so the numbers never fight); The Class Bank stays last. = 1.1.1 (Dec 22 2026, 11:50 pm). (1) Puts Read It Tonight, The Night Class, The Change Order Lab, A Change Order for Yourself and Read Back in the
   "Take the Campus Tour" menu after The Answer ER and before The Loss Log. (2) STOPS THE SHAKING the Chancellor reported ("the lines still jump, shake up
   and down throughout the two columns"): five scripts moved the same stops, each undoing the other on every mouse move. This one now owns the order: it uses
   the gsu-tour-look order (same TAIL), then locks the four columns, so a stop already in the menu cannot be moved by any script. A stop that is new to the
   menu is still let in, and the order is set once more. To add a stop after The Loss Log, put it in TAIL here and in gsu-tour-look. */
(function(){'use strict';
var R='https://read.globalsovereignuniversity.org/',A=[['read-it-tonight','Read It Tonight, Use It Tomorrow',R+'read-it-tonight.html','king-read','15 minutes. The page talks to you.'],['night-class','The Night Class',R+'the-night-class.html','king-night','Make AI teach you instead.'],['change-order-lab','The Change Order Lab',R+'change-order-lab.html','king-change','Write it. Price it. Sign it first.'],['change-order-self','A Change Order for Yourself','/change-order-for-yourself','',''],['read-back','Read Back','/read-back','',''],['my-week','My Week',R+'my-week.html','',''],['the-long-rope','The Long Rope',R+'the-long-rope.html','',''],['geno-word-run','GENO\u2019s Word Run',R+'geno-word-run.html','','']];
var TAIL=['/residential-framing-class#lumber-yard','/residential-framing-class#wall-bench','/residential-electrical-class#meter-bench','/hvac-class#hvac-practice-test','/plumbing-class#fix-it-bench','/the-porch-light','/share-the-load','/solid-ground','/the-hang-up','/the-house-call','/the-second-report-card','/the-collision','/the-strategy-table','/career-guidance','/world-climb-class','/open-my-book',R+'front-porch.html','/the-boneyard','/karaoke-reading','/karaoke-math',R+'nothing-is-lost.html',R+'rewards.html',R+'office-hours.html','/3d-tabletop','/teachable-agents','/farnsworth-reading','/before-you-sign#helper',R+'talk-without-towers.html',R+'offline.html','/the-first-48-hours','/the-fender-bender','/the-knock-at-the-door','/the-dispute-bench','/the-glitch','/the-official-envelope','/the-medicine-cabinet',R+'my-week.html',R+'the-long-rope.html',R+'geno-word-run.html',R+'tool-library.html'];
var NA=Node.prototype.appendChild,NI=Node.prototype.insertBefore,due=0;
function order(li){var cols=li.querySelectorAll('.mega-col');if(cols.length!==4)return false;var as=[].slice.call(li.querySelectorAll('.mega-col > a')),i,base=-1;
 for(i=0;i<as.length;i++)if(as[i].getAttribute('href')==='/loss-log'){base=i;break}if(base<0||as.length<40)return false;
 var un=TAIL.length-1.5,rows=as.map(function(a,j){var h=a.getAttribute('href'),k;if(j<=base&&TAIL.indexOf(h)<0)k=-1;else if(a.hasAttribute('data-gtm-cb'))k=1e6;else{k=TAIL.indexOf(h);if(k<0)k=un}return[k,j,a]});
 rows.sort(function(x,y){return x[0]-y[0]||x[1]-y[1]});
 var n=0,num=2;rows.forEach(function(r,j){var c=cols[Math.min(3,Math.floor(j/20))],prev=n&&n.parentNode===c?n:null,at=prev?prev.nextElementSibling:c.querySelector(':scope > a');
  if(r[2].parentNode!==c||at!==r[2])NI.call(c,r[2],at||null);n=r[2];
  var b=n.querySelector('i');if(b&&!n.hasAttribute('data-gsu-kar')){var v=String(num++);if(b.textContent!==v)b.textContent=v}});
 return true}
function lock(li){[].forEach.call(li.querySelectorAll('.mega-col'),function(c){if(c.__gsuLock)return;c.__gsuLock=1;
 function gate(fn){return function(n,ref){if(n&&n.parentNode&&li.contains(n))return n;var r=fn===NI?NI.call(c,n,ref&&ref.parentNode===c?ref:null):NA.call(c,n);if(!due)due=setTimeout(function(){due=0;order(li)},0);return r}}
 c.appendChild=gate(NA);c.insertBefore=gate(NI)})}
function run(){var li=document.querySelector('nav.gn .gn-bot li.gtm');if(!li)return;
 var ll=li.querySelector('.mega-col > a[href="/loss-log"]'),er=li.querySelector('.mega-col > a[href$="#front-desk"]'),w32=li.querySelector('.mega-col > a[href="/ways-to-read"]');
 if(w32&&/28 Free Ways/.test(w32.lastChild.nodeValue||''))w32.lastChild.nodeValue=w32.lastChild.nodeValue.replace('28 Free','32 Free');
 if(ll&&(er||n>20))A.forEach(function(x){if(li.querySelector('.mega-col a[href="'+x[2]+'"]'))return;var a=document.createElement('a');a.href=x[2];a.setAttribute('data-gtm-add',x[0]);a.setAttribute('role','menuitem');a.innerHTML='<i aria-hidden="true"></i>'+x[1];ll.parentNode.insertBefore(a,ll);a.classList.add('gsu-tml-new')});
 var c=li.querySelector('.gsu-tml-cards');
 if(c&&!c.querySelector('[data-king]')){var f=c.children[1]||null;A.slice(0,3).forEach(function(x){var a=document.createElement('a');a.href=x[2];a.setAttribute('role','menuitem');a.setAttribute('data-king','1');a.innerHTML='<span class="p" data-kp="'+x[3]+'"></span><span class="n">King Rabbit</span><span class="t"><span class="h">'+x[1]+'</span><span class="s">'+x[4]+'</span></span>';c.insertBefore(a,f)});
  var s=document.createElement('style');s.textContent='@media(min-width:1000px){.gn-bot li.gtm .gsu-tml-cards{grid-template-columns:repeat(4,minmax(0,1fr)) !important}}';document.head.appendChild(s);
  var d=0,pics=function(){if(d)return;d=1;[].forEach.call(c.querySelectorAll('[data-kp]'),function(p){p.style.backgroundImage='url('+R+'img/tour/'+p.getAttribute('data-kp')+'.webp)'})};
  ['mouseenter','focusin','click'].forEach(function(e){li.addEventListener(e,pics)});li.addEventListener('touchstart',pics,{passive:true})}
 if(c&&ll&&(er||n>20)&&order(li))lock(li)}
var n=0,t=setInterval(function(){try{run()}catch(e){}if(++n>100)clearInterval(t)},300);
})();
