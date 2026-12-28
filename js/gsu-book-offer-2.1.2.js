/* 2.1.2 (Dec 27 2026): the card no longer fails when the button the visitor pressed has left the page before the card is placed (seen on /phonics: "Crack the First Word" is replaced by the first word; the script stopped with an error and the card never showed on that visit). One line added in place(). Rollback: 2.1.1. */
/* 2.1.1 (Dec 25 2026): second ebook button on some book pages hidden. Rollback: 2.1.0. */
/* GSU BOOK OFFER v2.1.0 - Dec 24 2026, Claude: paperbacks now come live from data/gsu-paperback-links.json (one file to edit, nothing to publish).
   The end-of-lesson card gains its Paperback button from it, and a /books/ page whose title is in the file gains
   "Buy the paperback from GSU" when Store Buttons has not already drawn one. First titles: 28 Ways to Learn to Read and the 4th, 6th and 7th Grade Math Workbooks. Rollback: 2.0.0. */
/* GSU BOOK OFFER v2.0.0 "THE TEN DOORS" - Dec 24 2026 (Gene: "Make it today's project"). On the pages where real readers stop
   (grade 4, 6 and 7 math, the Adult Literacy Lab, homeschool, framing, home wiring, HVAC, plumbing, appliance repair) the card
   no longer interrupts at the first click. It waits at the END of the lesson, under the lesson's own check, with one book,
   its cover, one true reason, the ebook, the paperback where a GSU paperback link exists, and Chapter 1 free.
   HVAC pages now offer the HVAC book and homeowner plumbing pages the homeowner book. Counts gsu_door_seen and gsu_door_click.
   Every other page keeps the 1.0.2 card exactly. Rollback: 1.0.2 (loader in gsuadsaccountsetup 1.5.35).
   v1.0.2 - Dec 4 2026. v1.0.2: trades pages also offer The GSU Trades Library bundle (5 books, $14.99); every card ends with a free email sign-up (Gumroad Subscribe) so visitors can come back. Rollback: 1.0.1.
   v1.0.1 - Dec 3 2026. v1.0.1: plumbing pages now offer Principles of Professional Plumbing (Gene, ~3:44 am:
   "The plumbing book has now been published... make that with Google Ads visitors"); HVAC pages offer it second. Rollback: 1.0.0.
   v1.0.0 (approved by Gene, "approve", 1:13 am).
   Site-wide footer script. On the free tools and classes that Ad Grants visitors land on, it shows ONE card naming the
   GSU book behind that page, right after the visitor first uses the page (a click on a button, choice or field), or after
   45 seconds on the page. Buy links carry utm_source=gsu&utm_medium=book-offer&utm_campaign=<page> so Gumroad shows
   which page sold. Pages not in the list below are untouched. /exam-room-coach has its own offers (coach 1.1.1). */
(function(){
"use strict";
var GR="https://constantgene.gumroad.com/l/";
/* [gumroad permalink, title, /books slug or "" if no book page] */
var B={
 wire:["basics-of-home-wiring","Basics of Home Wiring","basics-of-home-wiring"],
 pa:["phonemic-awareness","Phonemic Awareness","phonemic-awareness"],
 fluency:["reading-at-the-speed-of-thought","Reading at the Speed of Thought","reading-at-the-speed-of-thought"],
 w28:["28-ways-to-learn-to-read","28 Ways to Learn to Read","28-ways-to-learn-to-read"],
 climb:["the-reading-climb","The Reading Climb","the-reading-climb"],
 frame:["residential-framing","Residential Framing","residential-framing"],
 g4:["4th-grade-math-workbook","4th Grade Math Workbook","4th-grade-math-workbook"],
 g5:["5th-grade-math-workbook","5th Grade Math Workbook","5th-grade-math-workbook"],
 g6:["6th-grade-math-workbook","6th Grade Math Workbook","6th-grade-math-workbook"],
 g7:["7th-grade-math-workbook","7th Grade Math Workbook","7th-grade-math-workbook"],
 g8:["8th-grade-math-workbook","8th Grade Math Workbook","8th-grade-math-workbook"],
 solar:["solar-pv-installers","Solar Photovoltaic (PV) Installers","solar-photovoltaic-pv-installers"],
 deal:["dignity-of-the-deal","The Dignity of the Deal","the-dignity-of-the-deal"],
 think:["think-for-yourself","50 Essential Tools to Think for Yourself",""],
 math50:["50-ways-to-learn-math","50 Ways to Learn Math","50-ways-to-learn-math"],
 plumb:["principles-of-professional-plumbing","Principles of Professional Plumbing","principles-of-professional-plumbing"],
 trade:["50-ways-to-learn-a-trade","50 Ways to Learn a Trade","50-ways-to-learn-a-trade"],
 mtpm:["modern-tpm","Modern Total Productive Maintenance (TPM)","modern-total-productive-maintenance-tpm"],
 aitpm:["ai-tpm","AI + TPM","ai-tpm-a-profound-paradox"],
 tpmset:["zero-breakdowns-tpm-series","Zero Breakdowns: The Complete TPM Series (all 12 ebooks)",""],
 org:["the-real-org-chart","The Real Org Chart","the-real-org-chart"],
 stone:["the-stonemasons-discipline","The Stonemason's Discipline","the-stonemasons-discipline"],
 appl:["basic-appliance-repair","Basic Appliance Repair","basic-appliance-repair"],
 geo:["trades-geometry","Trades Geometry","trades-geometry"],
 surp:["surprise-is-constant","Surprise Is Constant","surprise-is-constant"],
 every:["every-way-we-speak","Every Way We Speak","every-way-we-speak"],
 tradelib:["gsu-trades-library","The GSU Trades Library: all 5 trades books",""],
 digi:["50-ways-to-master-the-digital-age","50 Ways to Master the Digital Age",""]
};
/* [path test, main book, second book or null, line] */
var R=[
 [/^\/phonics$/,"pa","fluency","Teaching a child to read? The step-by-step guide is"],
 [/^\/(reading-and-writing|new-ways-to-learn|two-ways-to-read)$/,"w28","climb","Learning to read as an adult? The full guide is"],
 [/^\/the-reading-climb$/,"climb","w28","This service comes from the book"],
 [/^\/grade-5-math/,"g5",null,"This class comes from the"],
 [/^\/grade-8-math/,"g8",null,"This class comes from the"],
 [/^\/solar-pv/,"solar",null,"This class comes from the book"],
 [/^\/read-my-paper$/,"w28","climb","Read My Paper is one of the ways in"],
 [/^\/before-you-sign$/,"deal",null,"Know what you are agreeing to. The full guide is"],
 [/^\/(the-plumb-line|claim-inspector)$/,"think",null,"Test any claim. The full toolkit is"],
 [/^\/(karaoke-reading|way-karaoke-reading)$/,"w28",null,"Reading along? The full guide is"],
 [/^\/karaoke-math$/,"math50",null,"Solving along? The full guide is"],
 [/^\/how-to-become-a-plumber/,"plumb","trade","Learning plumbing? The full guide is","tradelib"],
 [/^\/modern-tpm-class/,"mtpm",null,"This class comes from the book"],
 [/^\/ai-tpm-class/,"aitpm",null,"This class comes from the book"],
 [/^\/tpm-class/,"tpmset",null,"This class comes from"],
 [/^\/org-chart-class/,"org",null,"This class comes from the book"],
 [/^\/stonemasons-class/,"stone",null,"This class comes from the book"],
 [/^\/trades-geometry-class/,"geo",null,"This class comes from the book","tradelib"],
 [/^\/surprise-class/,"surp",null,"This class comes from the book"],
 [/^\/every-way-class/,"every",null,"This class comes from the book"],
 [/^\/computer-literacy/,"digi",null,"Going further with computers? The next step is"]
];
var path=location.pathname.replace(/\/+$/,"")||"/",rule=null;
for(var i=0;i<R.length;i++){if(R[i][0].test(path)){rule=R[i];break}}
if(!rule)return;
var camp=path.replace(/^\//,"").replace(/[^a-z0-9-]/g,"-").slice(0,60);
function u(p){return GR+p+"?utm_source=gsu&utm_medium=book-offer&utm_campaign="+camp}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var shown=0;
function card(){
  var b=B[rule[1]],b2=rule[2]?B[rule[2]]:null;
  var st=document.createElement("style");
  st.textContent=".gsu-bo{border:1px solid #C9A84C;border-radius:10px;padding:14px 16px;margin:18px auto;max-width:860px;background:#000;color:#F5F1E8;font-family:Georgia,'Times New Roman',serif;box-sizing:border-box;width:calc(100% - 32px);text-align:left}.gsu-bo p{margin:0 0 10px!important;font-size:16px!important;line-height:1.5!important;color:#F5F1E8!important}.gsu-bo .r{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.gsu-bo a{font-family:Arial,sans-serif;font-size:15px;text-decoration:none}.gsu-bo a.buy{background:#B3001B!important;color:#fff!important;font-weight:700;padding:10px 16px;border-radius:8px}.gsu-bo a.two{border:1px solid #C9A84C;color:#C9A84C!important;padding:9px 14px;border-radius:8px}.gsu-bo a.see{color:#F5F1E8!important;text-decoration:underline}";
  document.head.appendChild(st);
  var d=document.createElement("div");d.className="gsu-bo";d.setAttribute("role","complementary");d.setAttribute("aria-label","The book behind this page");
  var h="<p>"+esc(rule[3])+" <b><i>"+esc(b[1])+"</i></b>, from the GSU Bookstore. Every sale keeps GSU free.</p><div class=\"r\"><a class=\"buy\" href=\""+u(b[0])+"\">Buy from GSU \u2014 $"+(rule[1]==="tpmset"?"33.52":"3.99")+"</a>";
  if(b2)h+="<a class=\"two\" href=\""+u(b2[0])+"\">Also: "+esc(b2[1])+" \u2014 $3.99</a>";
  if(rule[4]&&B[rule[4]])h+="<a class=\"two\" href=\""+u(B[rule[4]][0])+"\">"+esc(B[rule[4]][1])+" \u2014 $14.99</a>";
  if(b[2])h+="<a class=\"see\" href=\"/books/"+b[2]+"\">See the book and read Chapter 1 free</a>";
  h+="</div><p class=\"sub\" style=\"margin:12px 0 0!important;font-size:14px!important\"><a class=\"see\" href=\"https://constantgene.gumroad.com/subscribe\" target=\"_blank\" rel=\"noopener\">Get each new GSU book and free chapter by email</a> (free; leave any time).</p>";
  d.innerHTML=h;
  return d;
}
function place(target){
  if(shown)return;shown=1;
  var d=card(),vh=window.innerHeight||800,el=target;
  if(el&&el.nodeType===1&&!document.documentElement.contains(el))el=null; /* 2.1.2: the pressed button may already be gone (a game swaps its Start button for the first question) */
  if(el&&el.nodeType===1){while(el.parentElement&&el.parentElement!==document.body&&el.parentElement.getBoundingClientRect().height<1.3*vh)el=el.parentElement}
  if(!el||el===document.body||el.closest("header,nav,footer")){var m=document.querySelector("main")||document.body;var kids=[].slice.call(m.children).filter(function(k){var r=k.getBoundingClientRect();return r.height>0&&r.bottom>0&&!k.matches("header,nav,footer,script,style")});el=kids[1]||kids[0];if(!el){m.appendChild(d);return}}
  el.parentNode.insertBefore(d,el.nextSibling);
}
function skip(t){return !t||!t.closest||t.closest("header,nav,footer,.w-nav,.gsu-bo,[id*=geno],[class*=geno],[class*=Geno],[id*=elevenlabs],elevenlabs-convai")}
document.addEventListener("click",function(e){var t=e.target;if(shown||skip(t))return;var a=t.closest("button,[role=button],input,select,textarea,label,.opt,a[href^='#']");if(a)setTimeout(function(){place(a)},400)},true);
document.addEventListener("change",function(e){if(!shown&&!skip(e.target))place(e.target)},true);
setTimeout(function(){if(!shown&&document.visibilityState==="visible")place(null)},45000);
})();


/* ===== PAPERBACK LINKS, LIVE (2.1.0): slug -> {price_usd,url,title}; only well-formed IngramSpark purchase links are used ===== */
(function(){
"use strict";
var m=null,q=[],busy=0;
window.gsuPaper=function(cb){if(m)return cb(m);q.push(cb);if(busy)return;busy=1;
 fetch("https://read.globalsovereignuniversity.org/data/gsu-paperback-links.json").then(function(r){return r.json()}).then(function(j){var o={},t=j.titles||{};
  for(var i in t){var x=t[i];if(/^https:\/\/shop\.ingramspark\.com\/b\/084\?params=[A-Za-z0-9]+$/.test(x.url)&&/^\d+\.\d\d$/.test(x.price_usd))o[x.slug]=x}
  m=o;q.forEach(function(f){try{f(m)}catch(e){}})}).catch(function(){})};
var p=location.pathname.replace(/\/+$/,"");if(p.indexOf("/books/")!==0)return;var slug=p.slice(7);
function draw(l){if(document.querySelector("a.gsu-pb-btn"))return true;var e=document.querySelector(".gsu-store-wrap a.gsu-store-btn,.bt-cta-row a.gsu-store-btn"),w=e&&e.parentNode;if(!w)return false;
 if(!document.getElementById("gsu-pbl-css")){var st=document.createElement("style");st.id="gsu-pbl-css";st.textContent="a.gsu-pb-btn{display:inline-block;margin:12px 0 0;background:#111;color:#F5F1E8;border:2px solid #F5F1E8;padding:11px 20px;border-radius:6px;font-weight:700;font-size:1rem;text-decoration:none;line-height:1.2}a.gsu-pb-btn:hover,a.gsu-pb-btn:focus{background:#F5F1E8;color:#111}a.gsu-pb-btn+.gsu-store-note{display:block;margin-top:6px;font-size:.85rem;opacity:.8}";document.head.appendChild(st)}
 var b=document.createElement("a");b.className="gsu-pb-btn";b.setAttribute("data-gsu-paperback","gsu");b.href=l.url;b.target="_blank";b.rel="noopener";b.textContent="Buy the paperback from GSU \u2014 $"+l.price_usd;b.setAttribute("aria-label","Buy the paperback from GSU for $"+l.price_usd+" (opens in a new tab)");
 var sent=0;b.addEventListener("click",function(){if(sent)return;sent=1;try{var g=window.gtag,v=parseFloat(l.price_usd);if(typeof g!=="function")return;g("event","gsu_paperback_click",{send_to:"G-PDCY5W0CQN",book:slug,channel:"ingramspark",value:v,currency:"USD",transport_type:"beacon"});g("event","conversion",{send_to:"AW-18179257989/VUKXCKii0qkdEIXtxdxD",value:v,currency:"USD",transport_type:"beacon"})}catch(x){}});
 var n=document.createElement("span");n.className="gsu-store-note";n.textContent="Printed to order and shipped by IngramSpark, GSU\u2019s printer. Every sale keeps GSU free.";
 w.appendChild(b);w.appendChild(n);return true}
/* 2.1.1: one ebook button, not two: the template's own steps aside once the styled one is on the page */
(function(){var i=0,z=setInterval(function(){if(document.querySelector(".bt-cta-row a.gsu-store-btn")){[].forEach.call(document.querySelectorAll('.bt-cta-row > a.w-button[href*="gumroad.com"]'),function(a){a.style.setProperty("display","none","important")});clearInterval(z)}else if(++i>40)clearInterval(z)},500)})();
window.gsuPaper(function(o){var l=o[slug];if(!l)return;var i=0,z=setInterval(function(){if(draw(l)||++i>40)clearInterval(z)},500)});
})();

/* ===== THE TEN DOORS (2.0.0) ===== */
(function(){
"use strict";
var IMG="https://read.globalsovereignuniversity.org/shared/doors/",GR="https://constantgene.gumroad.com/l/",IS="https://shop.ingramspark.com/b/084?params=";
/* permalink, title, reason, paperback [price, link] or null */
var B={
 g4:["4th-grade-math-workbook","4th Grade Math Workbook","The whole year in ten real jobs: 986 problems, with room to work every one on paper."],
 g6:["6th-grade-math-workbook","6th Grade Math Workbook","The whole year in ten real jobs: 353 problems, with room to work every one on paper."],
 g7:["7th-grade-math-workbook","7th Grade Math Workbook","The whole year in ten real jobs: 306 problems, with room to work every one on paper."],
 read:["28-ways-to-learn-to-read","28 Ways to Learn to Read","Twenty-eight ways to practice, a page or two at a time, and a 30-day plan so you always know what to do next."],
 frame:["residential-framing","Residential Framing","The whole house in order: lumber, floor, walls and roof. Keep it beside you on the job, where there is no signal.",["24.99","mp0m8Utu0lyqjB1FOUuPTl8cOY52xmLU3T41yTcPv0u"]],
 wire:["basics-of-home-wiring","Basics of Home Wiring","From the utility line to the breaker panel to every outlet and switch, in one book you can keep by the panel.",["29.99","GpoH4AWNdTnDHEPBJJsuewRvSU4Voq0J4HdoYnN63g2"]],
 hvac:["hvac-apprentices-field-guide","The HVAC Apprentice\u2019s Field Guide","The refrigeration cycle, EPA 608 rules, load and duct math, furnaces, heat pumps and boilers, all in one place.",["21.99","7Xi64guWU9VNETGg8ewHa3LLAyXARCSSL4WCG2DE4QS"]],
 plumb:["plumbing-maintenance-basics-guide","Plumbing Maintenance Basics Guide","Twelve chapters for the person who lives in the house: every shutoff, toilet and faucet repair."],
 appl:["basic-appliance-repair","Basic Appliance Repair","Eight appliances, their most common failures, and the three questions that tell a $40 part from a new machine.",["19.99","WXhkrdPEhXmV13rn6fY0thr3BGSgJdauEmGTPDhJgyg"]]
};
var R=[[/^\/grade-4-math/,"g4"],[/^\/grade-6-math/,"g6"],[/^\/grade-7-math/,"g7"],[/^\/adult-literacy-lab$/,"read"],[/^\/homeschool$/,"home"],[/^\/residential-framing/,"frame"],[/^\/residential-electrical/,"wire"],[/^\/hvac/,"hvac"],[/^\/plumbing/,"plumb"],[/^\/appliance-repair-/,"appl"]];
var path=location.pathname.replace(/\/+$/,"")||"/",k=null;
for(var i=0;i<R.length;i++)if(R[i][0].test(path)){k=R[i][1];break}
if(!k||/exam$/.test(path)||window.top!==window.self)return;
var camp=path.replace(/^\//,"").replace(/[^a-z0-9-]/g,"-").slice(0,60),seen=0;
function ev(n,o){try{if(typeof gtag==="function"){o.send_to="G-PDCY5W0CQN";o.page_path=location.pathname;o.transport_type="beacon";gtag("event",n,o)}}catch(e){}}
function css(){if(document.getElementById("gsu-door-css"))return;var s=document.createElement("style");s.id="gsu-door-css";
 s.textContent=".gsu-door{display:flex;gap:18px;align-items:flex-start;border:1px solid #C9A84C;border-left:5px solid #C9A84C;border-radius:10px;padding:18px;margin:26px auto;max-width:760px;width:calc(100% - 8px);background:#000;color:#F5F1E8;font-family:Georgia,'Times New Roman',serif;box-sizing:border-box;text-align:left;clear:both}.gsu-door img{width:104px!important;height:auto!important;border-radius:4px;flex:none;margin:0!important;display:block}.gsu-door .t{flex:1;min-width:0}.gsu-door p{margin:0 0 8px!important;font-size:17px!important;line-height:1.5!important;color:#F5F1E8!important}.gsu-door p.k{font:700 14px/1.4 Arial,sans-serif!important;color:#C9A84C!important}.gsu-door p.n{font-size:20px!important;font-weight:700;line-height:1.3!important}.gsu-door p.f{font-size:14px!important;margin:10px 0 0!important}.gsu-door .r{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}.gsu-door a{font:700 15px/1.2 Arial,sans-serif!important;text-decoration:none!important;padding:12px 15px;border-radius:8px;box-sizing:border-box}.gsu-door a.buy{background:#B3001B!important;color:#fff!important}.gsu-door a:not([data-d]){display:none!important}.gsu-door .r>*:not([data-d]){display:none!important}.gsu-door a.two{border:1px solid #C9A84C;color:#C9A84C!important}.gsu-door a:focus-visible{outline:3px solid #fff;outline-offset:2px}@media(max-width:520px){.gsu-door{padding:14px;gap:12px}.gsu-door img{width:74px!important}.gsu-door .r{margin-left:-86px}.gsu-door .r a{flex:1 1 100%;text-align:center}.gsu-door p.f{margin-left:-86px!important}.gsu-door.home .r{margin-left:0}.gsu-door.home .r a{flex:1 1 40%}.gsu-door.home p.f{margin-left:0!important}}";
 document.head.appendChild(s)}
function pbk(d,l){var b=B[k];if(!b||b[3]&&d.querySelector('[data-d="paperback"]'))return;b[3]=[l.price_usd,l.url.split("params=")[1]];var e=d.querySelector('[data-d="ebook"]');if(!e)return;var p=document.createElement("a");p.className="two";p.setAttribute("data-d","paperback");p.target="_blank";p.rel="noopener";p.href=l.url;p.textContent="Paperback, $"+l.price_usd;e.parentNode.insertBefore(p,e.nextSibling)}
function card(){css();var d=document.createElement("aside");d.className="gsu-door gsu-bo-x";d.setAttribute("aria-label","The book that goes with this lesson");
 if(k==="home"){var h='<div class="t"><p class="k">Teaching math at home?</p><p class="n">Which grade is your learner in?</p><p>Each workbook is a full year of math in ten real jobs, with room to work every problem. Chapter 1 is free to read.</p><div class="r">';
  [4,5,6,7,8].forEach(function(g){h+='<a class="two" data-d="grade-'+g+'" href="/books/'+g+'th-grade-math-workbook">Grade '+g+'</a>'});
  d.innerHTML=h+'</div><p class="f">Ebooks are $3.99 each. Every sale keeps GSU free.</p></div>';d.className+=" home"}
 else{var b=B[k],q="?utm_source=gsu&utm_medium=door&utm_campaign="+camp;
  d.innerHTML='<img alt="Cover of '+b[1]+'" width="104" height="135" loading="lazy" src="'+IMG+b[0]+'.jpg"><div class="t"><p class="k" aria-live="polite">When you finish here, this is the next step.</p><p class="n">'+b[1]+'</p><p>'+b[2]+'</p><div class="r"><a class="buy" data-d="ebook" href="'+GR+b[0]+q+'">Ebook, $3.99</a>'+(b[3]?'<a class="two" data-d="paperback" target="_blank" rel="noopener" href="'+IS+b[3][1]+'">Paperback, $'+b[3][0]+'</a>':"")+'<a class="two" data-d="chapter" href="/books/'+b[0]+'">Read Chapter 1 free</a></div><p class="f">Every sale keeps this class free for the next person.</p></div>'}
 d.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[data-d]");if(!a)return;var w=a.getAttribute("data-d");ev("gsu_door_click",{door:k,choice:w});
  if(w==="ebook"){try{if(typeof gtag==="function")gtag("event","conversion",{send_to:"AW-18179257989/VUKXCKii0qkdEIXtxdxD",value:3.99,currency:"USD",transport_type:"beacon"})}catch(x){}ev("gsu_store_click",{book:B[k][0],value:3.99,currency:"USD",source:"door"})}
  if(w==="paperback")ev("gsu_paperback_click",{book:B[k][0],value:parseFloat(B[k][3][0]),currency:"USD",source:"door"})},true);
 return d}
function watch(d){if(!("IntersectionObserver" in window))return;var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!seen){seen=1;o.disconnect();ev("gsu_door_seen",{door:k})}})},{threshold:.5});o.observe(d)}
function praise(){[].forEach.call(document.querySelectorAll(".gsu-door:not(.home) p.k"),function(p){p.textContent="You got it right. Here is where it goes next."})}
function after(el){if(!el||!el.parentNode)return null;if(el.nextElementSibling&&el.nextElementSibling.classList.contains("gsu-door"))return el.nextElementSibling;var d=card();el.parentNode.insertBefore(d,el.nextSibling);watch(d);return d}
/* one ask, not three: older book boxes for the SAME book beside the lesson's end step aside while the door is there */
function tidy(host,d){var ot=document.getElementById("gsu-ot-card");if(ot&&!ot.contains(d)&&ot.style.display!=="none")ot.style.setProperty("display","none","important");
 if(!B[k])return;var y0=d.getBoundingClientRect().top;
 [].forEach.call(document.querySelectorAll('main a[href*="gumroad.com/l/'+B[k][0]+'"],.tgl a[href*="gumroad.com/l/'+B[k][0]+'"],#clx a[href*="gumroad.com/l/'+B[k][0]+'"]'),function(a){if(d.contains(a)||a.__door||a.closest("#gsu-book-rail,#gsu-bl,nav,header"))return;var r=a.getBoundingClientRect();if(!r.height||Math.abs(r.top-y0)>1100)return;
  var e=a;while(e.parentElement&&!e.parentElement.contains(d)&&!e.parentElement.contains(host)&&!e.parentElement.querySelector("#tglVerdict,#quiz,button")&&e.parentElement.getBoundingClientRect().height<620)e=e.parentElement;
  a.__door=1;e.style.setProperty("display","none","important")})}
function lesson(){
 var v=document.getElementById("tglVerdict"),clx=document.querySelector("#clx #quiz, #clx .quiz")||document.getElementById("quiz"),gq=[].filter.call(document.querySelectorAll(".g6quiz,.g7quiz"),function(x){return x.offsetWidth>0})[0],host=null;
 if(v)host=v.closest("section")||v.parentNode;else if(gq)host=gq;else if(clx&&document.getElementById("clx"))host=clx.closest("section")||clx.parentNode;
 if(!host)return false;
 [].forEach.call(document.querySelectorAll(".gsu-door"),function(x){if(x!==host.nextElementSibling)x.remove()});
 var dd=after(host);if(dd)tidy(host,dd);if(dd&&!host.__door){host.__door=1;new MutationObserver(function(){if(host.querySelector(".verdict.right,.fb.yes,.opt.right"))praise()}).observe(host,{subtree:true,childList:true,attributes:true,attributeFilter:["class"]})}
 return true}
/* class and hub pages: no check on the page, so it waits until a reader has really been here, then goes in BELOW what they see */
function hub(){if(document.querySelector(".gsu-door"))return true;
 var best=null,vh=innerHeight,top=1e9,list=document.querySelectorAll("main section,main>div,main>div>section,body>section,body>div>section,main article");
 [].forEach.call(list,function(s){if(s.closest("header,nav,footer,aside,.gsu-door,.gn,#gsu-book-rail")||s.parentElement.closest("section section"))return;var cs=getComputedStyle(s.parentElement).display;if(/flex|grid/.test(cs))return;var r=s.getBoundingClientRect();if(r.width<innerWidth*.6||r.height<60)return;if(r.bottom>vh+40&&r.bottom<top){top=r.bottom;best=s}});
 if(!best)return false;after(best);return true}
var t0=0,y=0;
function tick(){if(lesson())return;if(document.visibilityState==="visible")t0++;y=Math.max(y,scrollY);if(t0>=25&&y>innerHeight*.8)hub()}
function run(){lesson();setInterval(tick,1000);if(B[k]&&!B[k][3]&&window.gsuPaper)window.gsuPaper(function(m){var l=m[B[k][0]];if(!l)return;[].forEach.call(document.querySelectorAll(".gsu-door"),function(d){pbk(d,l)});if(!B[k][3])B[k][3]=[l.price_usd,l.url.split("params=")[1]]})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
})();
