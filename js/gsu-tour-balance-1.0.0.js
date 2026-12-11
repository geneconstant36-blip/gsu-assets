/* GSU Tour Balance 1.0.0 (Dec 11 2026, the book chat). The Chancellor, 11:54 am: "Spread the numbers to be a column of 20
   for the first three columns and the remaining buttons on the 4th column."
   Evens out the site-wide "Take the Campus Tour" menu: columns 1, 2 and 3 hold 20 stops each, column 4 holds the rest.
   It only MOVES the existing links between the four columns and never changes their order, so every number stays the same
   and The Class Bank stays last. Runs after the other tour scripts add their stops (tour menu, Help Me Now links, tour stops,
   Tool Library, Class Bank) and re-checks for 40 seconds; it does nothing when the columns are already right, so it never
   fights them. Reads nothing, stores nothing. Loaded from the site footer code. TO UNDO: delete its script tag. */
(function(){
'use strict';
var PER=20;
function balance(){
 var li=document.querySelector('nav.gn li.gtm');if(!li)return;
 var cols=li.querySelectorAll('.mega-col');if(cols.length!==4)return;
 var links=[].slice.call(li.querySelectorAll('.mega-col > a'));if(!links.length)return;
 var want=[PER,PER,PER,Math.max(0,links.length-3*PER)],ok=true;
 for(var c=0;c<4;c++){if(cols[c].querySelectorAll(':scope > a').length!==want[c]){ok=false;break}}
 if(ok)return;
 var k=0;
 for(c=0;c<4;c++){var n=c<3?PER:links.length;for(var j=0;j<n&&k<links.length;j++,k++)cols[c].appendChild(links[k])}
}
function run(){var n=0,t=setInterval(function(){try{balance()}catch(e){}if(++n>200)clearInterval(t)},200)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
