/* GSU KARAOKE in the Subjects menu, v1.0.2, Dec 13 2026 (v1.0.2 adds the gold "The GSU Choir Music favorites - 2026" link left of Subjects, hidden on phones). v1.0.1: Dec 12 2026 (retries after page load, for pages that build the menu late).
   Adds a "KARAOKE: Sing to Learn" heading at the top of the Subjects menu and a
   "KARAOKE" line under each subject that has songs. To undo: remove this script
   from the site in Webflow (Site settings > Custom code > registered scripts). */
(function(){
  var R='https://read.globalsovereignuniversity.org/';
  var MAP0={
    '/readification':['KARAOKE Reading','/karaoke-reading'],
    '/writification':['KARAOKE Writing',R+'karaoke-writing'],
    '/mathification':['KARAOKE Math','/karaoke-math'],
    '/financification':['KARAOKE Money',R+'karaoke-money'],
    '/science':['KARAOKE Science',R+'karaoke-science'],
    '/digitification':['KARAOKE Digital Skills',R+'karaoke-digital'],
    '/health-vitality':['KARAOKE Health & First Aid',R+'karaoke-health'],
    '/critical-thinking':['KARAOKE Thinking',R+'karaoke-thinking'],
    '/geographication':['KARAOKE Geography',R+'karaoke-geography'],
    '/historification':['KARAOKE American History',R+'karaoke-american-history'],
    '/civics':['KARAOKE Civics',R+'karaoke-civics'],
    '/tradification':['KARAOKE Trades',R+'karaoke-trades'],
    '/business':['KARAOKE Business',R+'karaoke-business']
  };
  function link(t,h,sub){var a=document.createElement('a');a.href=h;if(sub)a.className='mega-sub';
    a.textContent=(sub?'↳ ':'')+t+' ';var s=document.createElement('span');s.className='gn-new';s.textContent='Sing';a.appendChild(s);a.setAttribute('data-gsu-kar','1');return a;}
  function run(){
    var megas=document.querySelectorAll('nav.gn .mega');
    for(var m=0;m<megas.length;m++){var mega=megas[m];
      if(mega.querySelector('[data-gsu-kar]'))continue;
      var col=mega.querySelector('.mega-col');if(!col)continue;
      var h=document.createElement('h4');h.textContent='KARAOKE: Sing to Learn';h.setAttribute('data-gsu-kar','1');
      var top=link('KARAOKE Everything: 13 subjects',R+'karaoke',false);
      col.insertBefore(top,col.firstChild);col.insertBefore(h,top);
      var MAP={};for(var q in MAP0)MAP[q]=MAP0[q];
      var as=mega.querySelectorAll('a[href]');
      for(var i=0;i<as.length;i++){var k=as[i].getAttribute('href');
        if(MAP[k]&&!as[i].getAttribute('data-gsu-kar')){var n=link(MAP[k][0],MAP[k][1],true);
          as[i].parentNode.insertBefore(n,as[i].nextSibling);delete MAP[k];}}
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  window.addEventListener('load',run);[800,2000,4000].forEach(function(t){setTimeout(run,t)});
})();

/* GSU Choir link left of Subjects v1.0.0 Dec 13 2026. Hidden on narrow phones, where the bar is full. */
(function(){function r(){var u=document.querySelector('nav.gn .gn-bot ul');if(!u||u.querySelector('[data-gsu-choir]'))return;if(!document.getElementById('gsu-choir-nav-css')){var st=document.createElement('style');st.id='gsu-choir-nav-css';st.textContent='@media(max-width:900px){li[data-gsu-choir]{display:none!important}}';document.head.appendChild(st)}var li=document.createElement('li');li.setAttribute('role','none');li.setAttribute('data-gsu-choir','1');li.style.cssText='display:flex;align-items:center';var a=document.createElement('a');a.href='https://read.globalsovereignuniversity.org/gsu-choir.html';a.setAttribute('role','menuitem');a.textContent='The GSU Choir Music favorites - 2026';a.style.cssText='color:#D4AF37;font-weight:700;text-decoration:none;white-space:nowrap;margin-right:22px';li.appendChild(a);var s=u.querySelector('li.has-mega');u.insertBefore(li,s||u.firstChild)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',r);else r();setTimeout(r,1500)})();

/* GSU What If Machine in the navbar + the Subjects menu in black and gold, v1.0.0, Dec 14 2026 (the What If chat).
   The Chancellor, Dec 14: "Redesign the subjects' drop-down menu and give our What IF the strongest position throughout the Navbar."
   Rides inside the menu script (the site is at its 15-script limit). Adds, and removes nothing:
   1. a gold "The What If Machine" button, first in the lower bar ("What If?" under 1200 px; hidden at 767 px and below, where the bar is full);
   2. a gold What If Machine banner at the top of the Subjects panel, above the Atlas, and the same banner at the top of the Campus Tour panel;
   3. a "Find it fast" box in the Subjects panel that narrows the list as the visitor types;
   4. one more line in the gold announcement bar (second in turn; five lines, 8 seconds each);
   5. the Subjects panel in true black and gold, its links in balanced columns (5, then 4 under 1200 px, 3 under 1000, 2 on phones).
   It also keeps the lower bar clear of the "Read or listen in your language" pill: the Choir link hides at 1009 px and below (was 900)
   and the Tour button drops "Take the" at 1100 px and below (was 920).
   Reads nothing, stores nothing. TO UNDO: point the loader back to gsu-karaoke-menu-1.0.2.js (loader 1.3.2). */
(function(){
  var U="https://read.globalsovereignuniversity.org/what-if-machine.html";
  var CSS=".gn .gn-announce .ann-0{position:absolute;left:0;right:0;top:7px;display:block;padding:0 16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;animation:gsuAnn1 40s linear infinite}\n.gn .gn-announce .ann-1{animation:gsuAnn0 40s linear infinite}\n.gn .gn-announce .ann-2{animation:gsuAnn2 40s linear infinite}\n.gn .gn-announce .ann-3{animation:gsuAnn3 40s linear infinite}\n.gn .gn-announce .ann-4{animation:gsuAnn4 40s linear infinite}\n@keyframes gsuAnn0{0%,17%{opacity:1;visibility:visible}20%,97%{opacity:0;visibility:hidden}100%{opacity:1;visibility:visible}}\n@keyframes gsuAnn1{0%,17%{opacity:0;visibility:hidden}20%,37%{opacity:1;visibility:visible}40%,100%{opacity:0;visibility:hidden}}\n@keyframes gsuAnn2{0%,37%{opacity:0;visibility:hidden}40%,57%{opacity:1;visibility:visible}60%,100%{opacity:0;visibility:hidden}}\n@keyframes gsuAnn3{0%,57%{opacity:0;visibility:hidden}60%,77%{opacity:1;visibility:visible}80%,100%{opacity:0;visibility:hidden}}\n@keyframes gsuAnn4{0%,77%{opacity:0;visibility:hidden}80%,97%{opacity:1;visibility:visible}100%{opacity:0;visibility:hidden}}\n.gn-bot li.gsu-wif-li{align-items:center;margin-right:8px}\n.gn-bot li.gsu-wif-li>a{height:auto;gap:8px;padding:5px 16px 5px 6px;border-radius:999px;background:linear-gradient(180deg,#FFE7A8,#D4AF37);color:#000;font-weight:800;letter-spacing:.2px;white-space:nowrap;text-decoration:none;box-shadow:0 0 0 1px #000,0 0 14px rgba(212,175,55,.45)}\n.gn-bot li.gsu-wif-li>a:hover,.gn-bot li.gsu-wif-li>a:focus-visible{background:linear-gradient(180deg,#fff,#FFE7A8);color:#000}\n.gn-bot li.gsu-wif-li .k{width:24px;height:24px;flex:none}\n.gn-bot li.gsu-wif-li .b{display:none}\n@media (min-width:768px){.gn-bot .wr{padding-right:269px}}\n@media (max-width:1199px){.gn-bot li.gsu-wif-li .a{display:none}.gn-bot li.gsu-wif-li .b{display:inline}}\n@media (max-width:1100px){.gn-bot li.gtm .gtm-a{display:none}}\n@media (max-width:1009px){.gn-bot li[data-gsu-choir]{display:none !important}}\n@media (max-width:767px){.gn-bot li.gsu-wif-li{display:none}}\n.gn-bot li.has-mega{position:static}\n.gn-bot .wr{position:relative}\n.gn-bot li.has-mega:not(.gtm) .mega{display:flex !important;flex-direction:column;background:#000 !important;border:1px solid rgba(212,175,55,.45) !important;border-top:2px solid #D4AF37 !important;width:min(1240px,calc(100vw - 32px)) !important;padding:20px 24px 22px !important}\n.gn-bot li.has-mega:not(.gtm) .mega>*{flex:none}\n.gn-bot li.has-mega:has(.gsu-wif-f input:focus) .mega{opacity:1;visibility:visible;transform:translateX(-50%) translateY(0);transition:opacity .18s,transform .18s}\n.gn-bot .mega .gsu-wif{order:-2}\n.gn-bot .mega .gsu-atn{order:-1}\n.gn-bot .mega .gsu-wif-f{order:0}\n.gn-bot .mega .mega-cols{order:1}\n.gsu-wif{display:flex;flex-wrap:wrap;align-items:center;gap:10px 20px;margin:0 0 12px;padding:11px 22px;background:linear-gradient(135deg,#FFE7A8,#D4AF37 46%,#B8922A);border:2px solid #FFE7A8;border-radius:8px;text-decoration:none !important;color:#000 !important;box-sizing:border-box;width:100%}\n.gsu-wif:hover,.gsu-wif:focus-visible{border-color:#fff;box-shadow:0 0 22px rgba(255,231,168,.45)}\n.gsu-wif .k{flex:none;width:62px;height:62px}\n.gsu-wif .t{flex:1 1 320px;min-width:0}\n.gsu-wif .h{display:block;font:700 clamp(23px,2.4vw,30px)/1.1 Georgia,'Times New Roman',serif;color:#000}\n.gsu-wif .s{display:block;margin-top:3px;font:15.5px/1.4 Georgia,'Times New Roman',serif;color:#000}\n.gsu-wif .d{display:block;margin-top:2px;font:700 12.5px/1.45 Arial,sans-serif;color:#2a2205}\n.gsu-wif .g{flex:none;background:#000;color:#FFE7A8;font:700 14px/1 Arial,sans-serif;letter-spacing:.04em;padding:14px 20px;border-radius:999px;white-space:nowrap}\n.gsu-wif:hover .g{background:#C8102E;color:#fff}\n.gn-bot li.gtm .mega .gsu-wif{margin:0 0 14px;padding:10px 18px}\n.gn-bot li.has-mega:not(.gtm) .mega .gsu-atn{margin:0 0 12px;padding:9px 20px;border-width:1px}\n.gn-bot li.has-mega:not(.gtm) .mega .gsu-atn .h{font-size:21px}\n.gn-bot li.has-mega:not(.gtm) .mega .gsu-atn .s{font-size:13.5px;line-height:1.4;margin-top:2px}\n.gn-bot li.has-mega:not(.gtm) .mega .gsu-atn .g{padding:10px 14px;font-size:12px}\n.gn-bot li.gtm .mega .gsu-wif .k{width:48px;height:48px}\n.gn-bot li.gtm .mega .gsu-wif .h{font-size:22px}\n.gn-bot li.gtm .mega .gsu-wif .d{display:none}\n.gsu-wif-f{display:flex;align-items:center;gap:12px;margin:0 0 12px;font:700 13px/1 Arial,sans-serif;color:#D4AF37}\n.gsu-wif-f input{flex:1;min-width:0;background:#000;color:#fff;border:1px solid rgba(212,175,55,.6);border-radius:999px;padding:9px 16px;font:15px/1.2 Arial,sans-serif;outline:0;box-sizing:border-box}\n.gsu-wif-f input::placeholder{color:#b9b09a}\n.gsu-wif-f input:focus{border-color:#FFE7A8;box-shadow:0 0 0 2px rgba(212,175,55,.35)}\n.gsu-wif-n{display:none;margin:2px 0 0;font:15px/1.5 Georgia,serif;color:#F5F1E8}\n.gn-bot li.has-mega:not(.gtm) .mega-cols{display:block !important;column-count:5;column-gap:26px}\n.gn-bot li.has-mega:not(.gtm) .mega-col{display:contents}\n.gn-bot li.has-mega:not(.gtm) .mega-col h4{color:#D4AF37;font-size:11px;border-bottom:1px solid rgba(212,175,55,.4);break-after:avoid;break-inside:avoid;margin-top:14px}\n.gn-bot li.has-mega:not(.gtm) .mega-col:first-child>h4:first-child{margin-top:0}\n.gn-bot li.has-mega:not(.gtm) .mega-col a{break-inside:avoid;padding:4px 6px 4px 8px;font-size:13px;color:#F5F1E8}\n.gn-bot li.has-mega:not(.gtm) .mega-col a.mega-sub{font-size:12.5px;opacity:1;color:#d9d2c0}\n.gn-bot li.has-mega:not(.gtm) .mega-col a:hover,.gn-bot li.has-mega:not(.gtm) .mega-col a:focus-visible{background:rgba(212,175,55,.14);border-left-color:#D4AF37;color:#FFE7A8}\n.gn-bot li.has-mega:not(.gtm) .mega-col a .gn-new{color:#D4AF37;border-color:rgba(212,175,55,.6)}\n@media (max-width:1199px){.gn-bot li.has-mega:not(.gtm) .mega-cols{column-count:4}}\n@media (max-width:999px){.gn-bot li.has-mega:not(.gtm) .mega-cols{column-count:3;column-gap:20px}}\n@media (max-width:760px){.gn-bot li.has-mega:not(.gtm) .mega{width:calc(100vw - 16px) !important;padding:14px 14px 16px !important}.gn-bot li.has-mega:not(.gtm) .mega-cols{column-count:2;column-gap:16px}.gsu-wif{padding:10px 12px;gap:8px 12px}.gsu-wif .k{width:44px;height:44px}.gsu-wif .t{flex:1 1 180px}.gsu-wif .h{font-size:22px}.gsu-wif .s{font-size:14px;line-height:1.35}.gsu-wif .d{display:none}.gsu-wif .g{width:100%;text-align:center;box-sizing:border-box;padding:11px 14px}.gsu-wif-f span{display:none}.gn-bot li.has-mega:not(.gtm) .mega .gsu-atn{padding:9px 12px;gap:8px 12px}.gn-bot li.has-mega:not(.gtm) .mega .gsu-atn .h{font-size:19px}.gn-bot li.has-mega:not(.gtm) .mega .gsu-atn .s{font-size:13px}}\n@media (max-width:359px){.gn-bot li.has-mega:not(.gtm) .mega-cols{column-count:1}}";
  var ANN="<span class=\"globe\">🎛️</span>NEW · The What If Machine — tell it what is stuck. It answers you and asks one question back &rarr;";
  var BTN="<a href=\"https://read.globalsovereignuniversity.org/what-if-machine.html\" role=\"menuitem\" aria-label=\"The What If Machine\"><svg class=\"k\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"11.4\" fill=\"#000\"/><circle cx=\"12\" cy=\"12\" r=\"8.3\" fill=\"none\" stroke=\"#D4AF37\" stroke-width=\"1.3\" stroke-dasharray=\"1.2 2.14\"/><rect x=\"10\" y=\"2.6\" width=\"4\" height=\"18.8\" rx=\"2\" fill=\"#D4AF37\"/><path d=\"M12 3.5l1.7 4.3h-3.4z\" fill=\"#C8102E\"/></svg><span class=\"a\">The What If Machine</span><span class=\"b\">What If?</span></a>";
  var BAN="<a class=\"gsu-wif\" href=\"https://read.globalsovereignuniversity.org/what-if-machine.html\" role=\"menuitem\"><svg class=\"k\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"11.4\" fill=\"#000\"/><circle cx=\"12\" cy=\"12\" r=\"8.3\" fill=\"none\" stroke=\"#D4AF37\" stroke-width=\"1.3\" stroke-dasharray=\"1.2 2.14\"/><rect x=\"10\" y=\"2.6\" width=\"4\" height=\"18.8\" rx=\"2\" fill=\"#D4AF37\"/><path d=\"M12 3.5l1.7 4.3h-3.4z\" fill=\"#C8102E\"/></svg><span class=\"t\"><span class=\"h\">The What If Machine</span><span class=\"s\">Stuck on something? Tell the machine. It reads every word, answers you, and asks one question back.</span><span class=\"d\">Back: visit a turning point. Across: something is stuck. Forward: run an idea 20 years.</span></span><span class=\"g\">Start the machine</span></a><label class=\"gsu-wif-f\"><span>Find it fast</span><input type=\"search\" autocomplete=\"off\" placeholder=\"Type a subject, a tool or a class\" aria-label=\"Find in the Subjects menu\"></label>";
  function find(mega){
    var f=mega.querySelector('.gsu-wif-f input'),cols=mega.querySelector('.mega-cols');if(!f||!cols||f.__w)return;f.__w=1;
    var no=document.createElement('p');no.className='gsu-wif-n';no.textContent='Nothing in the menu matches that. Try one word, or use the search at the top of the page.';
    cols.parentNode.insertBefore(no,cols.nextSibling);
    f.addEventListener('input',function(){
      var q=f.value.toLowerCase().replace(/\s+/g,' ').trim(),els=cols.querySelectorAll('h4,a'),head=null,headHit=false,any=false,shown=0;
      for(var i=0;i<els.length;i++){var e=els[i],t=(e.textContent||'').toLowerCase();
        if(e.tagName==='H4'){if(head)head.style.display=(!q||any)?'':'none';head=e;headHit=!!q&&t.indexOf(q)>-1;any=false;}
        else{var ok=!q||headHit||t.indexOf(q)>-1;e.style.display=ok?'':'none';if(ok){any=true;shown++;}}}
      if(head)head.style.display=(!q||any)?'':'none';
      no.style.display=(q&&!shown)?'block':'none';
    });
    f.addEventListener('keydown',function(e){if(e.key==='Enter'&&f.value.trim()){var as=cols.querySelectorAll('a');for(var i=0;i<as.length;i++){if(as[i].style.display!=='none'){e.preventDefault();as[i].focus();break;}}}});
  }
  function run(){try{
    var nav=document.querySelector('nav.gn');if(!nav)return;
    if(!document.getElementById('gsu-wif-css')){var st=document.createElement('style');st.id='gsu-wif-css';st.textContent=CSS;document.head.appendChild(st);}
    var an=nav.querySelector('.gn-announce');
    if(an&&an.querySelector('.ann-1')&&!an.querySelector('.ann-0')){var a=document.createElement('a');a.className='ann-0';a.href=U;a.innerHTML=ANN;an.appendChild(a);}
    var ul=nav.querySelector('.gn-bot ul');
    if(ul&&!ul.querySelector('.gsu-wif-li')){var li=document.createElement('li');li.setAttribute('role','none');li.className='gsu-wif-li';li.innerHTML=BTN;ul.insertBefore(li,ul.firstChild);}
    var sub=nav.querySelector('.gn-bot li.has-mega:not(.gtm)'),mega=sub&&sub.querySelector('.mega'),cols=mega&&mega.querySelector('.mega-cols');
    if(cols&&!mega.querySelector('.gsu-wif')){var t=document.createElement('div');t.innerHTML=BAN;while(t.firstChild)mega.insertBefore(t.firstChild,cols);}
    if(mega)find(mega);
    var hd=nav.querySelector('.gn-bot li.gtm .mega .gtm-hd'),b=mega&&mega.querySelector('.gsu-wif');
    if(hd&&b&&!hd.parentNode.querySelector('.gsu-wif'))hd.parentNode.insertBefore(b.cloneNode(true),hd);
  }catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  window.addEventListener('load',run);[800,2000,4000].forEach(function(t){setTimeout(run,t)});
})();
