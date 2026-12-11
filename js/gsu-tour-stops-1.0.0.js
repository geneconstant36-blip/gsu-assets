/* GSU Tour Stops 1.0.0 (Dec 10 2026, the AEO chat). The Chancellor, Dec 10, 8:33 pm: "Yes to the additional Campus Tour innovations."
   Adds five stops to the site-wide "Take the Campus Tour" menu, the teaching tools built Dec 10 for the searches that reach the trade pages:
     The Lumber Yard (/residential-framing-class#lumber-yard), The Wall Bench (/residential-framing-class#wall-bench),
     The Meter Bench (/residential-electrical-class#meter-bench), The HVAC Practice Test (/hvac-class#hvac-practice-test),
     The Fix-It Bench (/plumbing-class#fix-it-bench).
   They go at the end of the last column, BEFORE The Class Bank, which gsu-class-bank-links keeps as the last stop (the Chancellor's
   Dec 4 ruling) and which renumbers every stop in order; this script numbers its own stops the same way so the menu is right even
   before that script runs. Each stop is added once (data-gtm-add), never twice. Reads nothing, stores nothing, changes nothing else.
   Hosted on the read site; loaded from the site footer code (site scripts are at Webflow's 15-script limit). TO UNDO: delete its tag. */
(function(){
'use strict';
var ADD=[
 ['lumber-yard','The Lumber Yard','/residential-framing-class#lumber-yard'],
 ['wall-bench','The Wall Bench','/residential-framing-class#wall-bench'],
 ['meter-bench','The Meter Bench','/residential-electrical-class#meter-bench'],
 ['hvac-practice-test','The HVAC Practice Test','/hvac-class#hvac-practice-test'],
 ['fix-it-bench','The Fix-It Bench','/plumbing-class#fix-it-bench']
];
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function place(){
 var li=document.querySelector('nav.gn li.gtm');if(!li)return false;
 var cols=li.querySelectorAll('.mega-col');if(!cols.length)return false;
 var last=cols[cols.length-1];
 var cb=last.querySelector('a[data-gtm-cb]');
 var anchors=ADD.map(function(s){var a=li.querySelector('a[data-gtm-add="'+s[0]+'"]');
  if(!a){a=document.createElement('a');a.href=s[2];a.setAttribute('data-gtm-add',s[0]);a.setAttribute('role','menuitem');a.innerHTML='<i aria-hidden="true"></i>'+esc(s[1])}
  return a});
 /* the five stay together and in order; they are placed once, before The Class Bank when it is there, and left alone after that
    (other scripts own the last place and the one before it; fighting them would churn the menu every tick) */
 var tail=cb&&cb.parentNode===last?cb:null,ok=true;
 anchors.forEach(function(a,k){if(!a.parentNode)ok=false;else if(k<anchors.length-1&&a.nextElementSibling!==anchors[k+1])ok=false});
 if(!ok){anchors.forEach(function(a){if(tail)last.insertBefore(a,tail);else last.appendChild(a)})}
 /* number every stop in menu order from the first stop's own number */
 var stops=[].slice.call(li.querySelectorAll('.mega-col a')).filter(function(x){var i=x.querySelector('i');return i&&(/^\d+$/.test(i.textContent.trim())||x.hasAttribute('data-gtm-add')||x.hasAttribute('data-gtm-cb'))});
 if(stops.length){var n=parseInt(stops[0].querySelector('i').textContent,10)||1;
  stops.forEach(function(x,k){var i=x.querySelector('i'),v=String(n+k);if(i.textContent!==v)i.textContent=v;var t=x.textContent.replace(/^\d+/,'').trim(),nl='Stop '+v+': '+t;if(x.getAttribute('aria-label')!==nl)x.setAttribute('aria-label',nl)})}
 return true;
}
function run(){var n=0,obs=false,busy=false,t=setInterval(function(){var ok=place();
 if(ok&&!obs&&window.MutationObserver){obs=true;var li=document.querySelector('nav.gn li.gtm');
  new MutationObserver(function(){if(busy)return;busy=true;setTimeout(function(){place();busy=false},80)}).observe(li,{childList:true,subtree:true})}
 if((ok&&n>25)||++n>150)clearInterval(t)},200)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
