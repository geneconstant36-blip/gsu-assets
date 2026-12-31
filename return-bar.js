/* ============================================================
   GSU RETURN BAR v3.3.1 (3.3.1 Dec 30 2026: the Open My Book link now reads Read & Hear My Book, the Chancellor's new name; same address. 3.3.0 Dec 15 2026, the What If chat: also loads /gsu-rate.js, the shared 5-star rating box, on every page that does not already have one - the Chancellor: "Add the 5-star rating system ... to any other page that does not have one". 3.2.0 Dec 14 2026, the What If chat: a gold "What If Machine" link, first in the link row - the Chancellor: "give our What IF the strongest position throughout the Navbar"; nothing else changed. 3.1.0 Dec 11 2026: registers /sw.js for Offline GSU; 3.0.1 Dec 10 2026, the AEO chat; 3.0.1: the room at the top is made with an !important rule so pages that set html padding !important still move down) = THE SITE NAVBAR ON EVERY READ-SITE PAGE
   ------------------------------------------------------------
   The Chancellor, 2:21 pm: "Will you find the means of getting a navbar on the header?
   Too many of our pages coming from GitHub cuts the visitor off our website."

   One line in any read.globalsovereignuniversity.org page, just before </body>:
     <script src="/return-bar.js" defer></script>
   (298 pages carried this line already for v2.1; v3.0 keeps the file name so every one of them
   changes at once, and the line was added to every other stand-alone page on Dec 10 2026.)

   WHAT v3.0 DRAWS: a 44 px bar pinned to the top, the site's own black and gold: the GSU wordmark
   (home); when the visitor came from a page on www, a "Back to <that page>" link (kept from v2);
   then the main site's own navbar links (Start Here, Everything, Homeschool, Library, Open My Book,
   Certificates, Campus Tour, Donate; every address answered 200 on Dec 10); and on wide screens the
   v2.1 trust line (501(c)(3) Nonprofit, Free Forever, No Logins - all still true). On a phone the
   link row scrolls sideways; nothing is hidden.

   HOW IT FITS A PAGE IT WAS NOT DESIGNED FOR: the html element gets 44 px more top padding so no
   content is covered; any element the page pins near the top (position fixed or sticky with top under
   44 px) is moved down 44 px; scroll-padding-top keeps #anchor jumps visible. Does nothing inside an
   iframe (the main site has its navbar there), nothing when <body data-gsu-nonav> is set, nothing in
   print. The v2 data-gsu-nooffset flag is no longer needed (the shift handles a page's own header)
   and is ignored. Idempotent. No counting, no cookies, nothing sent.

   v2.1 (Aug 8 2026) is in git history (gold gradient strip, Back link + Library / Free Tutor /
   Certification + trust line). TO ROLL BACK: restore that version of this file.
   ============================================================ */
(function () {
  'use strict';
  if (window.__gsuReturnBar) return;
  window.__gsuReturnBar = true;
  try { if (window.self !== window.top) return; } catch (e) { return; }

  var HOME = 'https://www.globalsovereignuniversity.org';
  var H = 44;
  var LINKS = [
    ['/begin', 'Start Here'],
    ['/future-of-education', 'Everything'],
    ['/homeschool', 'Homeschool'],
    ['/library', 'Library'],
    ['/open-my-book', 'Read &amp; Hear My Book'],
    ['/certification', 'Certificates'],
    ['https://read.globalsovereignuniversity.org/teach-it.html', 'Teach It'],
    ['/campus-tour', 'Campus Tour'],
    ['https://read.globalsovereignuniversity.org/my-week.html', 'My Week']
  ];
  var TRUST = { text: '501(c)(3) Nonprofit \u00b7 Free Forever \u00b7 No Logins', href: HOME + '/mission' };

  /* Back destination: the referring www page, if there is one. */
  var backUrl = '', backLabel = '';
  var ref = document.referrer || '';
  if (ref && ref.indexOf('globalsovereignuniversity.org') !== -1 && ref.indexOf('read.globalsovereignuniversity.org') === -1) {
    try {
      var u = new URL(ref);
      var seg = u.pathname.replace(/\/+$/, '').split('/').filter(Boolean);
      var pretty = seg.length ? decodeURIComponent(seg[seg.length - 1]).replace(/[-_]+/g, ' ').replace(/\.[a-z]{2,4}$/i, '').replace(/\b\w/g, function (c) { return c.toUpperCase(); }) : 'Home';
      if (pretty.length > 26) pretty = pretty.slice(0, 24).trim() + '\u2026';
      backUrl = ref; backLabel = '\u2190 Back to ' + pretty;
    } catch (e) { backUrl = ''; }
  }

  var css =
    '#gsu-return-bar{position:fixed;top:0;left:0;right:0;height:' + H + 'px;z-index:2147483000;background:#000;border-bottom:1px solid #C9A84C;display:flex;align-items:center;gap:12px;padding:0 12px;box-sizing:border-box;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1;letter-spacing:.02em;-webkit-font-smoothing:antialiased;text-align:left}' +
    '#gsu-return-bar *{box-sizing:border-box}' +
    '#gsu-return-bar .rb-home{color:#F2C14E;text-decoration:none;font-weight:700;font-size:15px;white-space:nowrap;letter-spacing:.06em;flex:0 0 auto}' +
    '#gsu-return-bar .rb-home span{font-weight:400;color:#F5F1E8;font-size:12px;letter-spacing:.02em;margin-left:8px}' +
    '#gsu-return-bar .rb-back{color:#F2C14E;text-decoration:none;white-space:nowrap;flex:0 0 auto;padding:8px 9px;border:1px solid rgba(201,168,76,.55);border-radius:5px}' +
    '#gsu-return-bar .rb-back:hover,#gsu-return-bar .rb-back:focus{border-color:#F2C14E;outline:none}' +
    '#gsu-return-bar .rb-links{display:flex;align-items:center;gap:2px;flex:1 1 auto;min-width:0;overflow-x:auto;overflow-y:hidden;white-space:nowrap;scrollbar-width:none;-ms-overflow-style:none}' +
    '#gsu-return-bar .rb-links::-webkit-scrollbar{display:none}' +
    '#gsu-return-bar .rb-links a{color:#F5F1E8;text-decoration:none;padding:8px 9px;border-radius:5px;flex:0 0 auto;font-weight:400}' +
    '#gsu-return-bar .rb-links a:hover,#gsu-return-bar .rb-links a:focus{color:#F2C14E;background:rgba(201,168,76,.12);outline:none;text-decoration:none}' +
    '#gsu-return-bar .rb-donate{color:#000!important;background:#C9A84C;font-weight:700!important;margin-left:4px}' +
    '#gsu-return-bar .rb-links a.rb-wif{color:#000;background:linear-gradient(180deg,#FFE7A8,#D4AF37);font-weight:700;border-radius:999px;padding:6px 13px;margin-right:4px}' +
    '#gsu-return-bar .rb-links a.rb-wif:hover,#gsu-return-bar .rb-links a.rb-wif:focus{color:#000;background:linear-gradient(180deg,#fff,#FFE7A8)}' +
    '#gsu-return-bar .rb-donate:hover,#gsu-return-bar .rb-donate:focus{background:#F2C14E!important;color:#000!important}' +
    '#gsu-return-bar .rb-trust{color:#D9D2C5;text-decoration:none;white-space:nowrap;font-size:12px;flex:0 0 auto;margin-left:auto}' +
    '#gsu-return-bar .rb-trust:hover{color:#F2C14E}' +
    '@media(max-width:1100px){#gsu-return-bar .rb-trust{display:none}}' +
    '@media(max-width:700px){#gsu-return-bar{gap:8px;padding:0 10px}#gsu-return-bar .rb-home span{display:none}#gsu-return-bar .rb-links a{padding:8px 7px}#gsu-return-bar .rb-back{padding:7px 7px;max-width:40vw;overflow:hidden;text-overflow:ellipsis}}' +
    '@media print{#gsu-return-bar{display:none!important}}';

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }

  function build() {
    var b = document.body;
    if (!b || document.getElementById('gsu-return-bar') || b.hasAttribute('data-gsu-nonav')) return;
    var style = document.createElement('style'); style.id = 'gsu-return-bar-style'; style.appendChild(document.createTextNode(css));
    (document.head || document.documentElement).appendChild(style);
    var h = '<a class="rb-home" href="' + HOME + '/">GSU<span>Global Sovereign University</span></a>';
    if (backUrl) h += '<a class="rb-back" href="' + esc(backUrl) + '">' + esc(backLabel) + '</a>';
    h += '<div class="rb-links">';
    h += '<a class="rb-wif" href="https://read.globalsovereignuniversity.org/what-if-machine.html">What If Machine</a>';
    for (var i = 0; i < LINKS.length; i++) h += '<a href="' + (LINKS[i][0].charAt(0) === '/' ? HOME : '') + LINKS[i][0] + '">' + LINKS[i][1] + '</a>';
    h += '<a class="rb-donate" href="' + HOME + '/quid-pro-quo">Donate</a></div>';
    h += '<a class="rb-trust" href="' + TRUST.href + '">' + TRUST.text + '</a>';
    var bar = document.createElement('nav'); bar.id = 'gsu-return-bar'; bar.setAttribute('aria-label', 'Global Sovereign University');
    bar.innerHTML = h;
    b.insertBefore(bar, b.firstChild);
    /* make room */
    var de = document.documentElement;
    var pt = parseFloat(getComputedStyle(de).paddingTop) || 0;
    /* a rule with !important, added after the page's own styles, so a page that wrote html{padding:0 !important} still makes room */
    var room = document.createElement('style'); room.id = 'gsu-return-bar-room';
    room.appendChild(document.createTextNode('html{padding-top:' + (pt + H) + 'px !important;scroll-padding-top:' + H + 'px}@media print{html{padding-top:' + pt + 'px !important}}'));
    (document.head || de).appendChild(room);
    shift(bar);
    if (document.readyState !== 'complete') window.addEventListener('load', function () { shift(bar); });
  }

  /* move anything the page itself pins near the top */
  function shift(bar) {
    var all = document.querySelectorAll('body *'), k, el, cs, t, r;
    for (k = 0; k < all.length; k++) {
      el = all[k];
      if (el === bar || bar.contains(el) || el.getAttribute('data-gsu-rb')) continue;
      if (el.tagName.indexOf('-') !== -1) continue; /* custom elements such as the GENO widget host */
      cs = getComputedStyle(el);
      if (cs.position !== 'fixed' && cs.position !== 'sticky') continue;
      t = parseFloat(cs.top); if (isNaN(t) || t >= H) continue;
      r = el.getBoundingClientRect();
      if (r.top < H && r.bottom > 0) { el.style.top = (t + H) + 'px'; el.setAttribute('data-gsu-rb', '1'); }
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();

/* GSU OFFLINE registration (added Dec 11 2026, return-bar 3.1.0): every read-site page that
   loads this bar also registers /sw.js, so pages a learner has opened keep working with no
   signal. TO UNDO: delete this block (and see the TO TURN OFF note in /sw.js). */
(function () {
  try {
    if ('serviceWorker' in navigator && location.protocol === 'https:') {
      window.addEventListener('load', function () { navigator.serviceWorker.register('/sw.js').catch(function () {}); });
    }
  } catch (e) {}
})();

/* GSU 5-STAR RATING and PASSPORT STAMPS loader (added Dec 15 2026, return-bar 3.3.0; also loads /gsu-passport.js, the on-device Learner's Passport stamps): loads /gsu-rate.js, which draws the
   site's 5-star rating box on any read-site page that has no #gsu-rate of its own. Same Firebase store
   as the pasted widgets. A page can opt out with <body data-gsu-norate>. TO UNDO: delete this block. */
(function () {
  try {
    if (window.self !== window.top) return;
    if (document.querySelector('script[src="/gsu-rate.js"]')) return;
    var s = document.createElement('script'); s.src = '/gsu-rate.js'; s.defer = true;
    (document.head || document.documentElement).appendChild(s);
    if (!document.querySelector('script[src="/gsu-passport.js"]')) {
      var p = document.createElement('script'); p.src = '/gsu-passport.js'; p.defer = true;
      (document.head || document.documentElement).appendChild(p);
    }
  } catch (e) {}
})();

/* GSU BOOK RAIL loader (added Dec 22 2026, return-bar 3.4.0; the Chancellor: "vertical auto-scrolling carousels containing published books that link to our buttons"
   on the reading pages). The file decides which pages are reading pages and where the box is safe. TO UNDO: delete this block.
   Dec 28 2026: now loads 1.3.0 (the cards show the ebook sale price; the Book of the Month display and its sign are built in and stay
   off until the sale link is filled in). TO GO BACK: load /js/gsu-book-rail-1.2.2.js again.
   12:45 pm: now loads 1.3.1 = the Book of the Month is ON (Blueprints paperback $14.99 through Jan 31 2027, the Chancellor's sale link). OFFER OFF ONLY: load 1.3.0.
   1:27 pm: now loads 1.4.0 = on wide screens the Book of the Month is a narrow tall card at the top, in the free margin beside the lesson (the Chancellor, 1:10 pm: "The ad is buried in the middle. Please move it to the top"). TO GO BACK: 1.3.1. */
(function(){try{if(window.GSU_BOOK_RAIL||window.top!==window.self||document.querySelector('script[src*="gsu-book-rail"]'))return;var s=document.createElement('script');s.src='/js/gsu-book-rail-1.4.0.js';s.defer=true;document.head.appendChild(s)}catch(e){}})();

/* GSU MY WEEK loader (added Dec 23 2026, return-bar 3.5.0): the weekly streak. Five minutes of learning lights the day's lamp. TO UNDO: delete this block and the My Week line in LINKS. */
(function(){try{if(window.GSU_WEEK||window.top!==window.self||document.querySelector('script[src*="gsu-week-"]'))return;var s=document.createElement('script');s.src='/js/gsu-week-1.0.0.js';s.defer=true;document.head.appendChild(s)}catch(e){}})();

/* READ IT. TEACH IT. PASS IT ON. (Dec 26 2026): one quiet line under a page's lesson-plan link, to /pass-it-on.html.
   Dec 27 2026: 2.0.0 adds the story and lesson card above the footer of every game, book and lesson page, "Now teach it"
   when a game or lesson is finished, and the world count. TO UNDO: put 1.0.0 back in the line below.
   Dec 27 2026, later: 2.1.0 (the book's own lesson plan on the card, certificate tests, one line on pages with no path), and 'Teach It' in LINKS. TO UNDO: 2.0.2. */
(function () {
  try { if (window.top !== window.self || document.querySelector('script[src*="gsu-pass-it-on"]')) return; } catch (e) { return; }
  var s = document.createElement('script'); s.src = '/js/gsu-pass-it-on-2.1.0.js'; s.defer = true; document.head.appendChild(s);
})();

/* GSU EBOOK SALE RIBBON - Dec 28 2026, the Chancellor's order: every single GSU ebook $1.99 (was $3.99), 50% off, 30 days.
   Shows on every read-site page that loads return-bar.js. Turns itself off after Jan 26 2027 (Pacific).
   TO UNDO EARLY: delete this block. */
(function () {
  try {
    if (window.top !== window.self || window.GSU_SALE_RIBBON) return;
    window.GSU_SALE_RIBBON = 1;
    if (Date.now() > Date.parse('2027-01-27T08:00:00Z')) return;
    function add() {
      if (document.getElementById('gsu-sale-ribbon')) return;
      var d = document.createElement('div');
      d.id = 'gsu-sale-ribbon';
      d.setAttribute('role', 'note');
      d.style.cssText = 'background:#000;border-top:2px solid #C9A84C;border-bottom:2px solid #C9A84C;color:#F5F1E8;text-align:center;font:600 16px/1.45 Arial,sans-serif;padding:10px 14px 10px 96px;margin:0';
      d.innerHTML = '<span style="color:#FFE7A8;font-weight:800;letter-spacing:.04em">50% OFF EVERY GSU EBOOK</span> &nbsp;·&nbsp; <s style="opacity:.75">$3.99</s> <b style="color:#FFE7A8;font-size:19px">$1.99</b> &nbsp;·&nbsp; full-color PDF + EPUB &nbsp;·&nbsp; for a limited time, through January 26, 2027 &nbsp;·&nbsp; <a href="https://constantgene.gumroad.com/" style="color:#FFE7A8">Shop the GSU Bookstore</a>';
      document.body.insertBefore(d, document.body.firstChild);
    }
    if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
  } catch (e) {}
})();
