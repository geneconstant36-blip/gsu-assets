/* GSU Porch Nav 1.0.0 (Dec 13 2026). The Chancellor, Dec 13, 10:17 pm: "Yes I would like for you to do that."
   1. Adds The Front Porch (the hub for older adults) as a stop in the site-wide "Take the Campus Tour" menu, at the end of the
      last column, BEFORE The Class Bank, which gsu-class-bank-links keeps as the last stop (his Dec 4 ruling). Numbered like the
      other stops (data-gtm-add), so gsu-tour-stops and gsu-class-bank-links renumber it with the rest. Placed once, never twice.
      The book titles (The Front Porch book, The Living Library, The Burning Library) are NOT tour stops: the tour is for innovation.
   2. Adds a "For Seasoned Learners" group at the top of the last column of the Subjects menu: The Front Porch, Scam or Real?,
      Porch Games and Hall of Fame, The GSU Choir, and The Living Library Trilogy (one link, the Front Porch book page).
   Reads nothing, stores nothing, changes nothing else. Hosted on the read site; loaded from the site footer code (site scripts are
   at Webflow's 15-script limit). TO UNDO: delete its tag in the site footer code. */
(function(){
'use strict';
var R='https://read.globalsovereignuniversity.org/';
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function tour(){
 var li=document.querySelector('nav.gn li.gtm');if(!li)return false;
 var cols=li.querySelectorAll('.mega-col');if(!cols.length)return false;
 if(li.querySelector('a[data-gtm-add="front-porch"]'))return true;
 var last=cols[cols.length-1],cb=li.querySelector('a[data-gtm-cb]');
 var a=document.createElement('a');a.href=R+'front-porch.html';a.setAttribute('data-gtm-add','front-porch');a.setAttribute('role','menuitem');
 a.innerHTML='<i aria-hidden="true"></i>'+esc('The Front Porch');
 if(cb)cb.parentNode.insertBefore(a,cb);else last.appendChild(a);
 var stops=[].slice.call(li.querySelectorAll('.mega-col a')).filter(function(x){var i=x.querySelector('i');return i&&(/^\d+$/.test(i.textContent.trim())||x.hasAttribute('data-gtm-add')||x.hasAttribute('data-gtm-cb'))});
 if(stops.length){var n=parseInt(stops[0].querySelector('i').textContent,10)||1;
  stops.forEach(function(x,k){var i=x.querySelector('i'),v=String(n+k);if(i.textContent!==v)i.textContent=v;var t=x.textContent.replace(/^\d+/,'').trim();x.setAttribute('aria-label','Stop '+v+': '+t)})}
 return true;
}
function subjects(){
 var lis=document.querySelectorAll('nav.gn li.has-mega'),li=null;
 for(var k=0;k<lis.length;k++){var b=lis[k].querySelector('button');if(b&&/^\s*Subjects/.test(b.textContent)){li=lis[k];break}}
 if(!li)return false;
 if(li.querySelector('[data-gsu-porch]'))return true;
 var cols=li.querySelectorAll('.mega-col');if(!cols.length)return false;
 var col=cols[cols.length-1],first=col.firstChild,f=document.createDocumentFragment();
 var h=document.createElement('h4');h.textContent='For Seasoned Learners';h.setAttribute('data-gsu-porch','1');f.appendChild(h);
 [['The Front Porch','front-porch.html',0],['Scam or Real?','front-porch.html#safe',1],['Porch Games and Hall of Fame','front-porch.html#sharp',1],
  ['The GSU Choir','gsu-choir.html',0],['The Living Library Trilogy','the-front-porch-book.html',0]].forEach(function(s){
  var a=document.createElement('a');a.href=R+s[1];a.setAttribute('role','menuitem');a.setAttribute('data-gsu-porch','1');
  if(s[2])a.className='mega-sub';a.textContent=(s[2]?'↳ ':'')+s[0];f.appendChild(a)});
 col.insertBefore(f,first);
 return true;
}
function run(){var n=0,t=setInterval(function(){var a=tour(),b=subjects();if((a&&b&&n>10)||++n>150)clearInterval(t)},200)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
