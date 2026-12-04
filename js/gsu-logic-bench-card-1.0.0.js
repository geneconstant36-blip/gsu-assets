/* GSU Logic Bench card 1.0.0 (Dec 4 2026). The Chancellor, Dec 4: the Logic Bench belongs on Homeschool and on the
   Critical Thinking hub. Adds one card for Basic Principles of Logic and its free Logic Bench game and lesson plan:
   on /homeschool right after The Little Economy card (or above "Free Homeschool Lesson Plans"), and on /critical-thinking
   above "Ten games. Complete mental armor." Draws once per page. No tracking, nothing stored. */
(function(){
var R='https://read.globalsovereignuniversity.org/';
function anchor(){
 var p=location.pathname.replace(/\/+$/,'');
 var hs=[].slice.call(document.querySelectorAll('h2'));
 function sec(re){var h=hs.filter(function(x){return re.test(x.textContent)})[0];return h?(h.closest('section')||h.parentElement):null}
 if(p==='/homeschool'){var le=document.getElementById('gsu-le-card');if(le)return {after:le};var s=sec(/Free Homeschool Lesson Plans/i);return s?{before:s}:null}
 if(p==='/critical-thinking'){var s2=sec(/Ten games\. Complete mental armor/i);return s2?{before:s2}:null}
 return 'skip';
}
function add(){
 if(document.getElementById('gsu-lb-card'))return true;
 var a=anchor();if(a==='skip')return true;if(!a)return false;
 var css='#gsu-lb-card{background:#000;color:#F5F1E8;border-top:1px solid rgba(212,175,55,.35);border-bottom:1px solid rgba(212,175,55,.35);padding:44px 20px;font-family:Georgia,serif}'+
 '#gsu-lb-card .w{max-width:1040px;margin:0 auto;display:flex;gap:32px;align-items:center;flex-wrap:wrap}'+
 '#gsu-lb-card img{width:240px;max-width:70vw;border-radius:6px;box-shadow:0 12px 36px rgba(0,0,0,.7)}'+
 '#gsu-lb-card .t{flex:1;min-width:280px}#gsu-lb-card .k{font-family:Arial,sans-serif;font-size:.74rem;font-weight:800;letter-spacing:.22em;text-transform:uppercase;color:#D4AF37;margin:0 0 8px}'+
 '#gsu-lb-card h2{font-size:2rem;color:#D4AF37;margin:0 0 4px;line-height:1.15}#gsu-lb-card .s{font-style:italic;font-size:1.1rem;margin:0 0 14px}'+
 '#gsu-lb-card p{font-size:1.05rem;line-height:1.6;margin:0 0 12px}#gsu-lb-card .b{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}'+
 '#gsu-lb-card a.x{font-family:Arial,sans-serif;font-weight:800;text-decoration:none;border-radius:10px;padding:12px 16px;border:2px solid #D4AF37;color:#D4AF37}'+
 '#gsu-lb-card a.x.g{background:#D4AF37;color:#000}#gsu-lb-card a.x.r{background:#C8102E;border-color:#C8102E;color:#fff}';
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 var d=document.createElement('section');d.id='gsu-lb-card';d.setAttribute('aria-label','Basic Principles of Logic and the Logic Bench');
 d.innerHTML='<div class="w"><a href="https://www.globalsovereignuniversity.org/books/basic-principles-of-logic"><img src="'+R+'img/basic-principles-of-logic-cover.jpg" alt="Basic Principles of Logic: The Architecture of Clear Thought, by Dr. Gene A Constant" loading="lazy"></a>'+
 '<div class="t"><p class="k">New book and free game</p><h2>Basic Principles of Logic</h2><p class="s">The Architecture of Clear Thought</p>'+
 '<p>Is the reason big enough to carry the conclusion? Twelve chapters, twelve infographics and real examples from breakers, invoices and furnaces. Then play the Logic Bench: two to six players on one screen sort each claim, test its form and catch the fallacy, from Good to Better to Best, with an Endless Bench and a world Hall of Fame.</p>'+
 '<div class="b"><a class="x r" href="'+R+'logic-bench.html">Play the Logic Bench free</a><a class="x g" href="'+R+'logic-bench-lesson-plan.pdf">Free lesson plan (PDF)</a><a class="x" href="'+R+'basic-principles-of-logic.html">Read Chapter 1 free</a><a class="x" href="https://www.globalsovereignuniversity.org/books/basic-principles-of-logic">The book</a></div></div></div>';
 if(a.after)a.after.parentNode.insertBefore(d,a.after.nextSibling);else a.before.parentNode.insertBefore(d,a.before);
 return true;
}
function run(){var n=0,t=setInterval(function(){if(add()||++n>75)clearInterval(t)},200)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
