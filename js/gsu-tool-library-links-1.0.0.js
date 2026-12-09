/* GSU Tool Library links 1.0.0 (Dec 8 2026). The Chancellor, Dec 8: the Library is a Rabbit, equal to Barter;
   put it on the Campus Tour and link it from the Barter page.
   (1) Site-wide: adds The Community Tool Library to the "Take the Campus Tour" menu, just before The Class Bank
       (which keeps the last place), with the next number. The Class Bank script renumbers after it.
   (2) On /connect-trade-thrive only: a band that links to the Library, its starter kit and the kids' game.
   Each part checks for its own output and never draws twice. No tracking, nothing stored. */
(function(){
var R='https://read.globalsovereignuniversity.org/';
function addStop(){
 var li=document.querySelector('nav.gn li.gtm');if(!li)return false;
 var cols=li.querySelectorAll('.mega-col');if(!cols.length)return false;
 var a=li.querySelector('a[data-gtm-tl]'),cb=li.querySelector('a[data-gtm-cb]');
 if(!a){var nums=[].slice.call(li.querySelectorAll('.mega-col a i')).map(function(i){return parseInt(i.textContent,10)}).filter(function(v){return !isNaN(v)});
  if(!nums.length)return false;var n=Math.max.apply(null,nums)+(cb?0:1);
  a=document.createElement('a');a.href=R+'tool-library.html';a.setAttribute('data-gtm-tl','1');a.setAttribute('role','menuitem');
  a.setAttribute('aria-label','Stop '+n+': The Community Tool Library');a.innerHTML='<i aria-hidden="true">'+n+'</i>The Community Tool Library'}
 // keep it directly before The Class Bank (which stays last); with no Class Bank, keep it last
 if(cb){if(a.nextElementSibling!==cb)cb.parentNode.insertBefore(a,cb)}
 else{var last=cols[cols.length-1];if(last.lastElementChild!==a)last.appendChild(a)}
 // number in menu order when another layer has not already done so
 var stops=[].slice.call(li.querySelectorAll('.mega-col a')).filter(function(x){var i=x.querySelector('i');return i&&/^\d+$/.test(i.textContent.trim())});
 if(stops.length){var f=parseInt(stops[0].querySelector('i').textContent,10)||1;stops.forEach(function(x,k){var i=x.querySelector('i'),v=String(f+k);if(i.textContent!==v){i.textContent=v;if(x.getAttribute('aria-label')!==null)x.setAttribute('aria-label','Stop '+v+': '+x.textContent.replace(/^\d+/,'').trim())}})}
 return true;
}
function addBand(){
 if(location.pathname.replace(/\/+$/,'')!=='/connect-trade-thrive')return true;
 if(document.getElementById('gsu-tl-band'))return true;
 var before=document.querySelector('section.gsu-fb')||document.querySelector('footer');if(!before)return false;
 var css='#gsu-tl-band{background:#000;color:#F5F1E8;border-top:1px solid rgba(212,175,55,.35);border-bottom:1px solid rgba(212,175,55,.35);padding:44px 20px;font-family:Georgia,serif}'+
 '#gsu-tl-band .w{max-width:900px;margin:0 auto;text-align:center}'+
 '#gsu-tl-band .k{font-family:Arial,sans-serif;font-size:.74rem;font-weight:800;letter-spacing:.22em;text-transform:uppercase;color:#D4AF37;margin:0 0 8px}'+
 '#gsu-tl-band h2{font-size:2rem;color:#D4AF37;margin:0 0 6px;line-height:1.15}#gsu-tl-band .s{font-style:italic;font-size:1.15rem;margin:0 0 14px}'+
 '#gsu-tl-band p{font-size:1.05rem;line-height:1.6;margin:0 auto 12px;max-width:720px}#gsu-tl-band .b{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px;justify-content:center}'+
 '#gsu-tl-band a.x{font-family:Arial,sans-serif;font-weight:800;text-decoration:none;border-radius:10px;padding:12px 16px;border:2px solid #D4AF37;color:#D4AF37}'+
 '#gsu-tl-band a.x.g{background:#D4AF37;color:#000}#gsu-tl-band a.x.r{background:#C8102E;border-color:#C8102E;color:#fff}';
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 var d=document.createElement('section');d.id='gsu-tl-band';d.setAttribute('aria-label','The Community Tool Library');
 d.innerHTML='<div class="w"><p class="k">Barter’s cousin · a GSU self-reliance program</p><h2>The Community Tool Library</h2><p class="s">Give one tool. Borrow many. Bring each one back better.</p>'+
 '<p>Barter trades what you have for what you need. A tool library shares it. Your church, club, co-op or homeschool group can open one in four weeks: members join with one working tool or four hours of help, borrow for a few days, and pay no fines. The hours go in the same ledger as your barter hours. Everything you need is free.</p>'+
 '<div class="b"><a class="x g" href="'+R+'tool-library.html">Start a Tool Library</a><a class="x" href="'+R+'tool-library-kit.html">The printable Starter Kit</a><a class="x r" href="'+R+'borrow-it.html">Kids: Borrow It, Bring It Back Better</a></div></div>';
 before.parentNode.insertBefore(d,before);return true;
}
function run(){var n=0,t=setInterval(function(){addStop();addBand();if(++n>150)clearInterval(t)},200)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
