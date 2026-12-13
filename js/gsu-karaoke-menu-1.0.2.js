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
