/* GSU Class Bank links 1.0.1 (Dec 4 2026). The Chancellor, Dec 4: the Class Bank earned a Rabbit; its place is #72.
   (1) Site-wide: adds The Class Bank as the LAST stop of the "Take the Campus Tour" menu, after every other stop
       has loaded, and keeps every stop numbered in order (1.0.0 sat at 53 and pushed later stops down by one).
   (2) On /homeschool only: a card for The Little Economy with its cover, the free Class Bank game,
       the free parent and teacher lesson plan, and the book link, placed above "Free Homeschool Lesson Plans".
   Each part checks for its own output and never draws twice. No tracking, nothing stored. */
(function(){
var R='https://read.globalsovereignuniversity.org/';
function addStop(){
 var li=document.querySelector('nav.gn li.gtm');if(!li)return false;
 var cols=li.querySelectorAll('.mega-col');if(!cols.length)return false;
 var a=li.querySelector('a[data-gtm-cb]');
 if(!a){a=document.createElement('a');a.href=R+'class-bank.html';a.setAttribute('data-gtm-cb','1');a.setAttribute('role','menuitem');a.innerHTML='<i aria-hidden="true"></i>The Class Bank'}
 var last=cols[cols.length-1];
 if(last.lastElementChild!==a)last.appendChild(a);
 // number every stop in menu order, starting from the first stop's own number
 var stops=[].slice.call(li.querySelectorAll('.mega-col a')).filter(function(x){var i=x.querySelector('i');return i&&(/^\d+$/.test(i.textContent.trim())||x===a)});
 if(!stops.length)return true;
 var n=parseInt(stops[0].querySelector('i').textContent,10)||1;
 stops.forEach(function(x,k){var i=x.querySelector('i'),v=String(n+k);if(i.textContent!==v)i.textContent=v;var lab=x.getAttribute('aria-label');var t=x.textContent.replace(/^\d+/,'').trim();var nl='Stop '+v+': '+t;if(lab!==null&&lab!==nl)x.setAttribute('aria-label',nl);if(x===a&&lab===null)x.setAttribute('aria-label',nl)});
 return true;
}
function addCard(){
 if(location.pathname.replace(/\/+$/,'')!=='/homeschool')return true;
 if(document.getElementById('gsu-le-card'))return true;
 var h=[].slice.call(document.querySelectorAll('h2')).filter(function(x){return /Free Homeschool Lesson Plans/i.test(x.textContent)})[0];
 if(!h)return false;
 var sec=h.closest('section')||h.parentElement;
 var css='#gsu-le-card{background:#000;color:#F5F1E8;border-top:1px solid rgba(212,175,55,.35);border-bottom:1px solid rgba(212,175,55,.35);padding:44px 20px;font-family:Georgia,serif}'+
 '#gsu-le-card .w{max-width:1040px;margin:0 auto;display:flex;gap:32px;align-items:center;flex-wrap:wrap}'+
 '#gsu-le-card img{width:240px;max-width:70vw;border-radius:6px;box-shadow:0 12px 36px rgba(0,0,0,.7)}'+
 '#gsu-le-card .t{flex:1;min-width:280px}#gsu-le-card .k{font-family:Arial,sans-serif;font-size:.74rem;font-weight:800;letter-spacing:.22em;text-transform:uppercase;color:#D4AF37;margin:0 0 8px}'+
 '#gsu-le-card h2{font-size:2rem;color:#D4AF37;margin:0 0 4px;line-height:1.15}#gsu-le-card .s{font-style:italic;font-size:1.1rem;margin:0 0 14px}'+
 '#gsu-le-card p{font-size:1.05rem;line-height:1.6;margin:0 0 12px}#gsu-le-card .b{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}'+
 '#gsu-le-card a.x{font-family:Arial,sans-serif;font-weight:800;text-decoration:none;border-radius:10px;padding:12px 16px;border:2px solid #D4AF37;color:#D4AF37}'+
 '#gsu-le-card a.x.g{background:#D4AF37;color:#000}#gsu-le-card a.x.r{background:#C8102E;border-color:#C8102E;color:#fff}';
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 var d=document.createElement('section');d.id='gsu-le-card';d.setAttribute('aria-label','The Little Economy and the Class Bank');
 d.innerHTML='<div class="w"><a href="'+R+'the-little-economy.html"><img src="'+R+'img/the-little-economy-cover.jpg" alt="The Little Economy by Dr. Gene A Constant: children running a classroom town with their own money"></a>'+
 '<div class="t"><p class="k">New homeschool project · The Little Economist Trilogy, Book 3</p><h2>The Little Economy</h2><p class="s">How One Classroom Built a Town with Its Own Money</p>'+
 '<p>Room 12 mints its own money, takes jobs, pays rent, opens a bank, holds Market Day, starts businesses and votes on a Common Pot. Then turn your kitchen table into a town with the free Class Bank game: three players is the sweet spot, and every finished game is ranked on the Hall of Fame.</p>'+
 '<div class="b"><a class="x r" href="'+R+'class-bank.html">Play the Class Bank free</a><a class="x g" href="'+R+'class-bank-lesson-plan.pdf">Free lesson plan (PDF)</a><a class="x" href="'+R+'the-little-economy.html">Read Chapter 1 free</a></div></div></div>';
 sec.parentNode.insertBefore(d,sec);return true;
}
function run(){var n=0,obs=false,t=setInterval(function(){var a=addStop(),b=addCard();
 if(a&&!obs&&window.MutationObserver){obs=true;var li=document.querySelector('nav.gn li.gtm'),busy=false;
  new MutationObserver(function(){if(busy)return;busy=true;setTimeout(function(){addStop();busy=false},60)}).observe(li,{childList:true,subtree:true})}
 if((a&&b&&n>50)||++n>150)clearInterval(t)},200)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
