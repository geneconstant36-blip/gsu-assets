/* GSU BOOK QUIZ 1.0.0 (Jan 2 2027, Claude, Modern Counterculture chat). Practice questions on the book pages themselves.
   WHAT: on a main-site /books/<slug> page with a free Chapter 1, one section, "Practice Chapter 1", directly under the
   Chapter 1 card (#gsu-ch1) and as wide as it. Three roads: Good (8 questions), Better (12), Best (all of them, mixed, never
   ends, with the Ouroboros). "Pass the phone: two players take turns". It is practice: nothing is promised or awarded.
   WHY: Gene, Jan 2 2027, 8:21 am PT: "Yes, build a practice quiz."
   HOW IT IS FED: first the list https://read.globalsovereignuniversity.org/data/book-quiz/index.json ({"v":1,"slugs":[...]}),
   then, only for a book on that list, https://read.globalsovereignuniversity.org/data/book-quiz/<slug>.json, in this shape:
   {"v":1,"slug":"<slug>","title":"<book title>","chapter":"Chapter 1: <chapter title>","questions":[{"q":"...",
   "opts":["four strings"],"a":<index of the right option, from 0>,"why":"...","ref":"Chapter 1: <chapter title>"}]}
   A question that is not exactly in that shape (or has two answers alike) is skipped. The page is left as it was, silently,
   unless ALL are true: #gsu-ch1 and #gsu-ch1-text exist and show; the chapter has 150 words or more (it looks for about
   6 seconds, while other scripts dress the chapter card); the file loads with "v":1 and this page's slug and holds 12 or
   more good questions. A book that is not on the list is normal: one small request, nothing added, no error line.
   TO GIVE A BOOK ITS QUIZ: add data/book-quiz/<slug>.json and the slug to index.json in one read-site push. No site publish.
   OFF ON ONE PAGE: <body data-gsu-noquiz>.
   TO UNDO: remove the BOOK QUIZ LOADER block (sitewide script back to gsuadsaccountsetup 1.5.71). The data files can stay.
   SENDS NOTHING ANYWHERE: it only reads its list, its data file and the Ouroboros picture. No cookies, no libraries. Kept on the
   device: the learner's best streak for the page (localStorage gsuq-best:<slug>), nothing else. On the learner's first
   answer it fires the browser event gsu:tool-used with tool "<slug>-quiz", which the sitewide script already counts.
   No animation, no transition (prefers-reduced-motion is respected as it stands); when the next thing to read is out of
   sight, the page jumps to it. */
(function () { try {
  var W = window, D = document, m = /^\/books\/([^\/]+)\/?$/.exec(location.pathname);
  if (!m || W.top !== W.self || W.GSU_BOOK_QUIZ) return;
  W.GSU_BOOK_QUIZ = '1.0.0';
  var slug = m[1].toLowerCase();
  if (!/^[a-z0-9-]+$/.test(slug) || slug === 'index') return;
  var HOST = 'https://read.globalsovereignuniversity.org/', KEY = 'gsuq-best:' + slug;
  var ROADS = [['Good', 8, '8 questions'], ['Better', 12, '12 questions'], ['Best', 0, 'all of them, mixed, never ends']];
  var pool = [], ch = null, box = null, S = null, E = { roads: [] };
  var tries = 0, moves = 0, road = 0, best = 0, two = false, used = false, locked = false;
  /* & stands for "#gsuq ": every rule stays inside the quiz */
  var CSS = ('&{box-sizing:border-box;max-width:820px;margin:0 auto 36px;padding:0 24px;font:17px/1.55 Georgia,serif;color:#f5f1e8;text-align:left}' +
    '&*{box-sizing:border-box;transition:none;animation:none}' +
    '&.gsuq-card{background:#000;border:1px solid #C9A84C;border-radius:12px;padding:28px 26px 22px}' +
    '&h2{margin:0 0 6px;padding:0;font:400 27px/1.25 Georgia,serif;letter-spacing:0;text-transform:none;color:#C9A84C}' +
    '&.gsuq-t{margin:0 0 14px}' +
    '&button{display:block;width:100%;min-height:44px;margin:0 0 8px;padding:10px 14px;font:400 17px/1.4 Georgia,serif;letter-spacing:0;text-transform:none;text-align:left;color:#f5f1e8;background:#000;border:1px solid #C9A84C;border-radius:8px;box-shadow:none;cursor:pointer;-webkit-appearance:none;appearance:none}' +
    '&button:focus{outline:3px solid #f5f1e8;outline-offset:2px}' +
    '&button:focus:not(:focus-visible){outline:none}' +
    '&.gsuq-roads{display:grid;grid-template-columns:repeat(3,1fr);grid-gap:10px;gap:10px}' +
    '&.gsuq-road{display:flex;align-items:center}' +
    '&.gsuq-road b{display:block;font-size:18px;color:#C9A84C}' +
    '&.gsuq-road small{display:block;font-size:14px;line-height:1.35}' +
    '&.gsuq-on{background:#C9A84C}&.gsuq-on b,&.gsuq-on small{color:#000}' +
    '&img{display:block;flex:0 0 32px;width:32px;height:32px;max-width:none;margin:0 10px 0 0;border-radius:50%;object-fit:cover}' +
    '&.gsuq-two{display:flex;align-items:center;padding:6px 0;border-color:#000}' +
    '&.gsuq-sw{flex:0 0 auto;min-width:46px;margin:0 10px 0 0;padding:5px 8px;border:1px solid #C9A84C;border-radius:6px;font-size:14px;font-weight:700;line-height:1.3;text-align:center;color:#C9A84C}' +
    '&[aria-checked=true] .gsuq-sw{background:#C9A84C;color:#000}' +
    '&.gsuq-pan{margin:6px 0 0;padding:16px 0 0;border-top:1px solid #C9A84C}' +
    '&.gsuq-score{margin:0 0 10px;font-size:16px}' +
    '&.gsuq-score *{display:inline-block;margin:0 18px 0 0}&.gsuq-score b{color:#C9A84C}' +
    '&.gsuq-q{margin:0 0 14px;font-size:20px;font-weight:700;line-height:1.45;outline:none}' +
    '&[aria-disabled]{cursor:default}' +
    '&.gsuq-ok{border-color:#3fb950;box-shadow:0 0 0 1px #3fb950}&.gsuq-no{border-color:#ff6b6b;box-shadow:0 0 0 1px #ff6b6b}' +
    '&.gsuq-tag{display:block;margin:2px 0 0;font-size:14px;font-weight:700}&.gsuq-ok span,&.gsuq-good{color:#3fb950}&.gsuq-no span,&.gsuq-bad{color:#ff6b6b}' +
    '&.gsuq-fb div{margin:8px 0 0}&.gsuq-fb .gsuq-ref{font-size:16px;color:#C9A84C}' +
    '&.gsuq-b{display:inline-block;width:auto;margin:14px 10px 6px 0;padding:10px 20px;font-weight:700;text-align:center;color:#000;background:#C9A84C}' +
    '&.gsuq-o{color:#C9A84C;background:#000}' +
    '&.gsuq-res{margin:0 0 6px;font-size:27px;line-height:1.3;color:#C9A84C;outline:none}' +
    '@media(hover:hover){&.gsuq-opt:not([aria-disabled]):hover{border-color:#f5f1e8}}' +
    '@media(max-width:640px){&{padding:0 12px}&.gsuq-card{padding:20px 16px 14px}&.gsuq-roads{display:block}&.gsuq-b{display:block;width:100%;margin:12px 0 0}}').replace(/&/g, '#gsuq ');

  function el(t, c, x, p) { var e = D.createElement(t); if (c) e.className = c; if (x) e.textContent = x; if (p) p.appendChild(e); return e; }
  function btn(c, x, p, f) { var b = el('button', c, x, p); b.type = 'button'; b.onclick = f; return b; }
  function show(e, on) { e.style.display = on ? '' : 'none'; }
  function str(s) { return typeof s === 'string' && /\S/.test(s); }
  function off() { return D.body && D.body.hasAttribute('data-gsu-noquiz'); }
  function mix(a) { var b = a.slice(), i = b.length, j, t; while (i > 1) { j = Math.floor(Math.random() * i--); t = b[i]; b[i] = b[j]; b[j] = t; } return b; }
  function keep(v) { try { if (v) W.localStorage.setItem(KEY, String(v)); else return parseInt(W.localStorage.getItem(KEY), 10) || 0; } catch (e) {} return 0; }
  function good(q) {
    var i, j;
    if (!q || !str(q.q) || !str(q.why) || !str(q.ref) || !Array.isArray(q.opts) || q.opts.length !== 4 || [0, 1, 2, 3].indexOf(q.a) < 0) return false;
    for (i = 0; i < 4; i++) { if (!str(q.opts[i])) return false; for (j = 0; j < i; j++) if (q.opts[j] === q.opts[i]) return false; }
    return true;
  }

  /* 1. Is there a free Chapter 1 here? Look now, then every half second for about 6 seconds. */
  function wait() {
    if (off()) return;
    var t = D.getElementById('gsu-ch1-text'), w;
    ch = D.getElementById('gsu-ch1');
    w = ch && ch.parentNode && ch.offsetHeight && t ? (t.textContent || '').replace(/^\s+|\s+$/g, '') : '';
    if (w && w.split(/\s+/).length >= 150) load(); else if (++tries < 13) setTimeout(wait, 500);
  }

  /* 2. Two small network calls: the list of books that have questions, then this book's questions. A book that is not on
     the list ends here after the list, with no error line. Anything but a good file ends here, quietly. */
  function get(name, f) {
    var x = new XMLHttpRequest();
    x.open('GET', HOST + 'data/book-quiz/' + name + '.json');
    x.onload = function () { try { if (x.status === 200) f(JSON.parse(x.responseText)); } catch (e) {} };
    x.send();
  }
  function load() {
    get('index', function (L) {
      if (!L || L.v !== 1 || !Array.isArray(L.slugs) || L.slugs.indexOf(slug) < 0) return;
      get(slug, function (d) {
        var q = d && d.v === 1 && d.slug === slug && Array.isArray(d.questions) ? d.questions : [], i;
        for (i = 0; i < q.length; i++) if (good(q[i])) pool.push(q[i]);
        if (pool.length >= 12) build(d);
      });
    });
  }

  /* 3. The section, directly after the Chapter 1 card. */
  function place() { try { if (ch.parentNode && ch.nextElementSibling !== box && moves++ < 6) ch.parentNode.insertBefore(box, ch.nextSibling); } catch (e) {} }
  function build(d) {
    if (D.getElementById('gsuq') || !ch.parentNode || off()) return;
    var c, g, a, i, mo;
    el('style', '', CSS, D.head);
    box = el('section'); box.id = 'gsuq';
    box.setAttribute('aria-label', 'Practice questions for Chapter 1' + (str(d.title) ? ' of ' + d.title : ''));
    c = el('div', 'gsuq-card', '', box);
    el('h2', '', 'Practice Chapter 1', c);
    el('div', 'gsuq-t', 'Free. No signup. Every answer is in the chapter above.', c);
    g = el('div', 'gsuq-roads', '', c); g.setAttribute('role', 'group'); g.setAttribute('aria-label', 'Pick your road');
    for (i = 0; i < 3; i++) (function (i) {
      var b = btn('gsuq-road', '', g, function () { start(i, null, true); }), im, s;
      if (i === 2) {
        im = el('img', '', '', b); im.alt = 'The Ouroboros'; im.width = im.height = 32;
        im.setAttribute('loading', 'lazy'); im.src = HOST + 'img/ouroboros-ring.jpg';
      }
      s = el('span', '', '', b); el('b', '', ROADS[i][0], s); el('small', '', ROADS[i][2], s);
      E.roads.push(b);
    })(i);
    E.two = btn('gsuq-two', '', c, function () { two = !two; sw(); start(road, null, true); });
    E.two.setAttribute('role', 'switch');
    E.sw = el('span', 'gsuq-sw', '', E.two); el('span', '', 'Pass the phone: two players take turns', E.two); sw();
    g = E.game = el('div', 'gsuq-pan', '', c);
    E.score = el('div', 'gsuq-score', '', g);
    E.q = el('div', 'gsuq-q', '', g); E.q.tabIndex = -1;
    E.opts = el('div', '', '', g);
    E.fb = el('div', 'gsuq-fb', '', g); E.fb.setAttribute('role', 'status'); E.fb.setAttribute('aria-live', 'polite');
    a = el('div', '', '', g);
    E.next = btn('gsuq-b', '', a, next);
    E.stop = btn('gsuq-b gsuq-o', 'Stop', a, finish);
    g = E.done = el('div', 'gsuq-pan', '', c);
    E.res = el('div', 'gsuq-res', '', g); E.res.tabIndex = -1;
    E.more = el('div', '', '', g);
    a = el('div', '', '', g);
    btn('gsuq-b', 'Go again', a, function () { start(road, null, true); });
    E.miss = btn('gsuq-b gsuq-o', 'Try the ones you missed', a, function () { start(road, S.missed, true); });
    E.up = btn('gsuq-b gsuq-o', 'Take the next road', a, function () { start(road + 1, null, true); });
    best = keep();
    start(0);
    place();
    /* other scripts may still add things after the chapter card: stay directly under it (10 seconds, 6 moves at most) */
    try { mo = new MutationObserver(place); mo.observe(D.body, { childList: true, subtree: true }); setTimeout(function () { mo.disconnect(); }, 10000); } catch (e) {}
  }
  function sw() { E.two.setAttribute('aria-checked', two ? 'true' : 'false'); E.sw.textContent = two ? 'On' : 'Off'; }

  /* How far down the page's own fixed header reaches. */
  function head() {
    var y = 0, n, f;
    for (; y < W.innerHeight / 3; y += 12) {
      n = D.elementFromPoint(W.innerWidth / 2, y); f = 0;
      while (n && n.nodeType === 1 && n !== D.documentElement) { if (/fixed|sticky/.test(W.getComputedStyle(n).position)) { f = 1; break; } n = n.parentNode; }
      if (!f) break;
    }
    return y + 10;
  }
  /* Jump, only when needed: keep the top of a in sight; with b, bring the bottom of b in sight without losing a. */
  function see(a, b) {
    try {
      var t = a.getBoundingClientRect().top - head(), low = W.innerHeight - 12, d = 0;
      if (b) { d = b.getBoundingClientRect().bottom - low; d = d > 0 ? Math.min(d, Math.max(t, 0)) : 0; }
      else if (t < 0 || E.opts.getBoundingClientRect().bottom > low) d = t;
      if (!d) return;
      try { if (!('scrollBehavior' in D.documentElement.style)) throw 0; W.scrollBy({ top: d, left: 0, behavior: 'instant' }); } catch (x) { W.scrollBy(0, d); }
    } catch (e) {}
  }
  function focus(e) { try { e.focus({ preventScroll: true }); } catch (x) {} }

  /* 4. Play. */
  function start(r, list, f) {
    var n = ROADS[r][1], i;
    road = r;
    S = { n: list ? list.length : n, list: list ? mix(list) : n ? mix(pool).slice(0, n) : mix(pool), i: 0, k: 0, right: [0, 0], done: [0, 0], streak: 0, missed: [], turn: 0 };
    for (i = 0; i < 3; i++) { E.roads[i].className = 'gsuq-road' + (i === r ? ' gsuq-on' : ''); E.roads[i].setAttribute('aria-pressed', i === r ? 'true' : 'false'); }
    show(E.done, 0); show(E.game, 1); show(E.stop, !S.n);
    ask(f);
  }
  function line() {
    var a = ['Question ' + S.k + (S.n ? ' of ' + S.n : '')], i;
    if (two) a.push('Player 1: ' + S.right[0] + ' right', 'Player 2: ' + S.right[1] + ' right');
    else a.push('Right ' + S.right[0], 'Streak ' + S.streak, 'Best streak ' + best);
    E.score.textContent = '';
    if (two) el('b', '', 'Player ' + (S.turn + 1) + ', your turn', E.score);
    for (i = 0; i < a.length; i++) el('span', '', a[i], E.score);
  }
  function ask(f) {
    var q, o, i, last;
    if (S.i >= S.list.length) { /* the Best road: the pool ran out, so mix it again and go on */
      last = S.cur;
      do { S.list = mix(pool); } while (S.list[0] === last);
      S.i = 0;
    }
    q = S.cur = S.list[S.i];
    do { o = mix([0, 1, 2, 3]).join(''); } while (o === (q._o || '0123')); /* a new order every time */
    q._o = o;
    locked = false; S.k++;
    E.q.textContent = q.q; E.opts.textContent = ''; E.fb.textContent = ''; show(E.next, 0);
    for (i = 0; i < 4; i++) (function (k) {
      var b = btn('gsuq-opt', q.opts[k], E.opts, function () { answer(k, b); });
      b._k = k;
    })(+o.charAt(i));
    line();
    if (f) { focus(E.q); see(E.score); }
  }
  function answer(k, b) {
    if (locked) return;
    locked = true;
    var q = S.cur, p = two ? S.turn : 0, ok = k === q.a, bs = E.opts.children, i, t;
    S.done[p]++;
    if (ok) { S.right[p]++; S.streak++; if (!two && S.streak > best) keep(best = S.streak); }
    else { S.streak = 0; if (S.missed.indexOf(q) < 0) S.missed.push(q); }
    for (i = 0; i < bs.length; i++) {
      bs[i].setAttribute('aria-disabled', 'true');
      if (bs[i]._k === q.a) { bs[i].className += ' gsuq-ok'; el('span', 'gsuq-tag', 'Right answer', bs[i]); }
      else if (bs[i] === b) { b.className += ' gsuq-no'; el('span', 'gsuq-tag', 'Your pick', b); }
    }
    t = el('div', '', '', E.fb); el('b', ok ? 'gsuq-good' : 'gsuq-bad', ok ? 'Right.' : 'Not yet.', t);
    t.appendChild(D.createTextNode(' The answer: ' + q.opts[q.a]));
    el('div', '', q.why, E.fb);
    el('div', 'gsuq-ref', 'Find it in: ' + q.ref, E.fb);
    line();
    E.next.textContent = S.n && S.i + 1 >= S.n ? 'See how you did' : 'Next question';
    show(E.next, 1); focus(E.next); see(E.fb, E.next);
    if (!used) { used = true; try { W.dispatchEvent(new CustomEvent('gsu:tool-used', { detail: { tool: slug + '-quiz' } })); } catch (x) {} }
  }
  function next() {
    if (!locked) return;
    S.i++;
    if (two) S.turn = 1 - S.turn;
    if (S.n && S.i >= S.n) finish(); else ask(true);
  }
  function finish() {
    var a = S.right[0], b = S.right[1], n = S.done[0] + S.done[1];
    show(E.game, 0); show(E.done, 1);
    E.res.textContent = !n ? 'No questions answered yet.' : two ? 'Player 1 got ' + a + ' of ' + S.done[0] + '. Player 2 got ' + b + ' of ' + S.done[1] + '.' : 'You got ' + a + ' of ' + n + '.';
    E.more.textContent = !n ? '' : two ? (a === b ? 'It is a tie.' : 'Player ' + (a > b ? 1 : 2) + ' got more.') : 'Best streak: ' + best + '.';
    show(E.miss, S.missed.length); show(E.up, road < 2);
    focus(E.res); see(E.res);
  }

  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', wait); else wait();
} catch (e) {} })();
