/* GSU Tour Kings 1.0.1 (Dec 22 2026): puts the three King Rabbits and A Change Order for Yourself in the "Take the Campus Tour" menu, right after The Answer ER
   and before The Loss Log (a place gsu-tour-look leaves alone), numbered 54 to 57 to match /campus-tour; and gives each a picture card. To undo: drop it from the bundle. */
(function(){'use strict';
var R='https://read.globalsovereignuniversity.org/',A=[['read-it-tonight','Read It Tonight, Use It Tomorrow',R+'read-it-tonight.html','king-read','15 minutes. The page talks to you.'],['night-class','The Night Class',R+'the-night-class.html','king-night','Make AI teach you instead.'],['change-order-lab','The Change Order Lab',R+'change-order-lab.html','king-change','Write it. Price it. Sign it first.'],['change-order-self','A Change Order for Yourself','/change-order-for-yourself','king-self','']];
function run(){var li=document.querySelector('nav.gn .gn-bot li.gtm');if(!li)return;
 var ll=li.querySelector('.mega-col > a[href="/loss-log"]');
 var er=li.querySelector('.mega-col > a[href$="#front-desk"]'),w32=li.querySelector('.mega-col > a[href="/ways-to-read"]');
 if(w32&&/28 Free Ways/.test(w32.lastChild.nodeValue||''))w32.lastChild.nodeValue=w32.lastChild.nodeValue.replace('28 Free','32 Free');
 if(ll&&!er&&n<20)return;
 if(ll)A.forEach(function(x){if(li.querySelector('.mega-col a[href="'+x[2]+'"]'))return;var a=document.createElement('a');a.href=x[2];a.setAttribute('data-gtm-add',x[0]);a.setAttribute('role','menuitem');a.innerHTML='<i aria-hidden="true"></i>'+x[1];ll.parentNode.insertBefore(a,ll);a.classList.add('gsu-tml-new')});
 var c=li.querySelector('.gsu-tml-cards');
 if(c&&!c.querySelector('[data-king]')){var f=c.children[1]||null;A.slice(0,3).forEach(function(x){var a=document.createElement('a');a.href=x[2];a.setAttribute('role','menuitem');a.setAttribute('data-king','1');a.innerHTML='<span class="p" data-kp="'+x[3]+'"></span><span class="n">King Rabbit</span><span class="t"><span class="h">'+x[1]+'</span><span class="s">'+x[4]+'</span></span>';c.insertBefore(a,f)});
  var s=document.createElement('style');s.textContent='@media(min-width:1000px){.gn-bot li.gtm .gsu-tml-cards{grid-template-columns:repeat(4,minmax(0,1fr)) !important}}';document.head.appendChild(s);
  var d=0,pics=function(){if(d)return;d=1;[].forEach.call(c.querySelectorAll('[data-kp]'),function(p){p.style.backgroundImage='url('+R+'img/tour/'+p.getAttribute('data-kp')+'.webp)'})};
  ['mouseenter','focusin','click'].forEach(function(e){li.addEventListener(e,pics)});li.addEventListener('touchstart',pics,{passive:true})}}
var n=0,t=setInterval(function(){try{run()}catch(e){}if(++n>60)clearInterval(t)},400);
})();
