/* ============================================================
   GSU 5-STAR RATING v1.1.0 (Dec 15 2026, the What If chat; 1.1.0: a rating also marks the Learner's Passport, /gsu-passport.js)
   The Chancellor, Dec 15 2026: "Add the 5-star rating system of ours to our What If page and any
   other page that does not have one."

   The same widget, look and Firebase store (gsu-handshake, collection lesson_ratings, one voter
   document per anonymous visitor) as the paste-in "GSU 5-STAR RATING WIDGET" already on 36 pages,
   so every rating lands in the same place. The key is the page file name, exactly as before.

   Loaded by /return-bar.js on every read-site page. It draws the box only when:
     - the page has no #gsu-rate of its own (the 36 pasted widgets are left alone),
     - <body> has no data-gsu-norate,
     - the page is not 404 or an index/list page named in SKIP.
   The Firebase code loads only when the box scrolls near the screen, so pages stay fast.
   Placement: just before the site footer (#gsu-site-footer) if there is one, otherwise at the end
   of <main>, otherwise at the end of <body>. Hidden in print.
   Label: <body data-rate-label="Rate the What If Machine"> sets the words; default "Rate this page".
   ============================================================ */
(function () {
  'use strict';
  if (window.__gsuRate) return; window.__gsuRate = 1;
  try { if (window.self !== window.top) return; } catch (e) { return; }
  var SKIP = /^(404|index|sitemap)$/i;
  var KEY = (location.pathname.split('/').pop() || '').replace(/\.html?$/i, '');
  if (!KEY) { var segs = location.pathname.split('/').filter(Boolean); KEY = segs.length ? segs.join('-') : 'home'; }
  function go() {
    var b = document.body; if (!b) return;
    if (document.getElementById('gsu-rate') || b.hasAttribute('data-gsu-norate') || SKIP.test(KEY)) return;
    var label = b.getAttribute('data-rate-label') || 'Rate this page';
    var st = document.createElement('style');
    st.textContent = '#gsu-rate{max-width:640px;margin:30px auto;padding:22px 24px;background:#000;border:1px solid #C9A84C;border-radius:14px;font-family:Inter,system-ui,Arial,sans-serif;color:#F5F1E8;text-align:center;box-shadow:0 6px 22px rgba(201,168,76,.12)}' +
      '#gsu-rate .rt{font-family:Georgia,serif;color:#C9A84C;font-size:1.1rem;margin-bottom:6px}' +
      '#gsu-rate-avg{font-size:.95rem;color:#B0A06E;margin-bottom:12px}' +
      '#gsu-rate-stars{font-size:2.1rem;line-height:1;letter-spacing:8px;cursor:pointer;user-select:none}' +
      '#gsu-rate-stars span{color:#5b5430}' +
      '#gsu-rate-msg{font-size:.85rem;color:#B0A06E;margin-top:10px;min-height:1.1em}' +
      '@media print{#gsu-rate{display:none!important}}';
    document.head.appendChild(st);
    var box = document.createElement('div'); box.id = 'gsu-rate';
    box.innerHTML = '<div class="rt"></div><div id="gsu-rate-avg">Loading ratings&hellip;</div>' +
      '<div id="gsu-rate-stars" role="radiogroup">' + [1, 2, 3, 4, 5].map(function (v) {
        return '<span data-v="' + v + '" role="radio" tabindex="0" aria-label="' + v + ' star' + (v > 1 ? 's' : '') + '">&#9734;</span>';
      }).join('') + '</div><div id="gsu-rate-msg"></div>';
    box.querySelector('.rt').textContent = label;
    box.querySelector('#gsu-rate-stars').setAttribute('aria-label', label);
    var foot = document.getElementById('gsu-site-footer');
    var main = document.querySelector('main');
    if (foot && foot.parentNode) foot.parentNode.insertBefore(box, foot);
    else if (main) main.appendChild(box);
    else b.appendChild(box);
    var started = false;
    function start() {
      if (started) return; started = true;
      var s = document.createElement('script'); s.type = 'module';
      s.textContent = MODULE.replace('__KEY__', JSON.stringify(KEY));
      document.body.appendChild(s);
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); start(); } }, { rootMargin: '600px' });
      io.observe(box);
    } else start();
  }
  var MODULE = [
    'import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";',
    'import { getAuth, onAuthStateChanged, signInAnonymously } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";',
    'import { getFirestore, doc, getDoc, runTransaction } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";',
    'const cfg={apiKey:"AIzaSyARIAF3fVoGReq27aY9u5SgNq6mlrw7SKc",authDomain:"gsu-handshake.firebaseapp.com",projectId:"gsu-handshake",appId:"1:301089416765:web:dff926a7aa52191e9a6c54"};',
    'const app=getApps().length?getApp():initializeApp(cfg);const auth=getAuth(app),db=getFirestore(app);',
    'const KEY=__KEY__;const aRef=doc(db,"lesson_ratings",KEY);',
    'const stars=[...document.querySelectorAll("#gsu-rate-stars span")];const avgEl=document.getElementById("gsu-rate-avg"),msgEl=document.getElementById("gsu-rate-msg");',
    'let uid=null,myVote=0,hover=0;',
    'function paint(n){stars.forEach(s=>{const on=(+s.dataset.v)<=n;s.innerHTML=on?"&#9733;":"&#9734;";s.style.color=on?"#C9A84C":"#5b5430";});}',
    'function showAvg(sum,count){if(!count){avgEl.textContent="Be the first to rate it";paint(hover||myVote);return;}const a=sum/count;paint(hover||myVote||Math.round(a));avgEl.innerHTML=\'<span style="color:#C9A84C;font-weight:600;">\'+a.toFixed(1)+\' &#9733;</span> &middot; \'+count+\' rating\'+(count==1?"":"s");}',
    'stars.forEach(s=>{s.addEventListener("mouseenter",()=>{hover=+s.dataset.v;paint(hover);});s.addEventListener("mouseleave",()=>{hover=0;paint(myVote);});s.addEventListener("click",()=>vote(+s.dataset.v));s.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();vote(+s.dataset.v);}});});',
    'async function load(){try{const snap=await getDoc(aRef);const d=snap.exists()?snap.data():{sum:0,count:0};showAvg(d.sum||0,d.count||0);}catch(e){avgEl.textContent="Ratings unavailable right now";}}',
    'async function vote(n){if(!uid){msgEl.textContent="Connecting\\u2026 tap again in a moment";return;}msgEl.textContent="Saving\\u2026";try{await runTransaction(db,async(tx)=>{const vRef=doc(db,"lesson_ratings",KEY,"voters",uid);const aS=await tx.get(aRef);const vS=await tx.get(vRef);let sum=(aS.exists()&&aS.data().sum)||0,count=(aS.exists()&&aS.data().count)||0;const prev=vS.exists()?(vS.data().stars||0):0;if(prev){sum=sum-prev+n;}else{sum+=n;count+=1;}tx.set(aRef,{sum,count},{merge:true});tx.set(vRef,{stars:n});});myVote=n;try{window.GSU_PASSPORT&&window.GSU_PASSPORT.rate(KEY,n)}catch(x){}msgEl.textContent="Thank you \\u2014 your rating is saved!";await load();}catch(e){msgEl.textContent="Could not save your rating";}}',
    'onAuthStateChanged(auth,(u)=>{if(u){uid=u.uid;getDoc(doc(db,"lesson_ratings",KEY,"voters",u.uid)).then(s=>{if(s.exists()){myVote=s.data().stars||0;paint(myVote);msgEl.textContent="You rated this \\u2014 tap a star to change it";}}).catch(()=>{});}else{signInAnonymously(auth).catch(()=>{msgEl.textContent="Ratings unavailable right now";});}});',
    'load();'
  ].join('\n');
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(go, 50); });
  else setTimeout(go, 50);
})();
