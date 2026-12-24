/* GSU Tour 101 1.0.0 (Dec 23 2026). Puts How You Say It at the end of the "Take the Campus Tour" menu as stop 101, after The Class Bank (100).
   The Chancellor: "a definite YES my friend, Campus Tour stop 101". It carries data-gtm-cb so both ordering scripts (gsu-tour-look 1.0.0 and
   gsu-tour-menu 1.1.2) leave it in the last place, and it waits until gsu-tour-menu has locked the columns. Loaded by gsu-week-1.0.0.js. */
(function(){'use strict';if(window.GSU_T101)return;window.GSU_T101=1;
var U='https://read.globalsovereignuniversity.org/how-you-say-it.html',n=0;
var t=setInterval(function(){try{var li=document.querySelector('nav.gn .gn-bot li.gtm');if(li){
 if(li.querySelector('.mega-col a[href="'+U+'"]')){clearInterval(t);return}
 var cb=li.querySelector('.mega-col > a[data-gtm-cb]'),c=cb&&cb.parentNode;
 if(c&&c.__gsuLock&&c.lastElementChild===cb){var a=document.createElement('a');a.href=U;a.setAttribute('data-gtm-cb','2');a.setAttribute('data-gtm-add','how-you-say-it');a.setAttribute('role','menuitem');a.className='gsu-tml-new';a.innerHTML='<i aria-hidden="true"></i>How You Say It';c.appendChild(a);clearInterval(t);return}}}catch(e){}
 if(++n>150)clearInterval(t)},400);
})();
