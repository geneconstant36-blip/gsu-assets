/* ============================================================
   GSU PASSPORT STAMPS v1.0.0 (Dec 15 2026, the What If chat)
   Feeds the Learner's Passport on /rewards.html. The Chancellor approved rewards that recognize
   effort for homeschoolers, tradespeople, entrepreneurs and seasoned learners (Dec 15 2026).

   On every read-site page (loaded by /return-bar.js) it counts the seconds the page is open and
   in view, and keeps a small record on THIS DEVICE ONLY (localStorage "gsuPassport"):
     pages[key] = { t: title, s: seconds, f: first day, l: last day, r: stars given (from /gsu-rate.js) }
   A page earns a Passport stamp at 3 minutes of time in view. Nothing is sent anywhere.
   A page can opt out with <body data-gsu-nostamp>. TO UNDO: delete the loader block in /return-bar.js.
   ============================================================ */
(function () {
  'use strict';
  if (window.__gsuPassport) return; window.__gsuPassport = 1;
  try { if (window.self !== window.top) return; } catch (e) { return; }
  var K = 'gsuPassport';
  var key = (location.pathname.split('/').pop() || 'home').replace(/\.html?$/i, '') || 'home';
  if (/^(404|rewards)$/i.test(key)) return;
  function load() { try { return JSON.parse(localStorage.getItem(K)) || { pages: {} }; } catch (e) { return { pages: {} }; } }
  function save(d) { try { localStorage.setItem(K, JSON.stringify(d)); } catch (e) {} }
  var day = new Date().toISOString().slice(0, 10), pending = 0, last = Date.now();
  function tick() {
    var now = Date.now();
    if (!document.hidden) pending += Math.min(now - last, 20000);
    last = now;
  }
  function flush() {
    tick();
    if (pending < 1000 || (document.body && document.body.hasAttribute('data-gsu-nostamp'))) return;
    var d = load(); d.pages = d.pages || {};
    var p = d.pages[key] || { s: 0, f: day };
    p.s = (p.s || 0) + Math.round(pending / 1000); p.l = day;
    p.t = (document.title || key).replace(/\s*[|–—]\s*Global Sovereign University.*$/i, '').slice(0, 90);
    d.pages[key] = p; save(d); pending = 0;
  }
  window.GSU_PASSPORT = {
    rate: function (k, n) { var d = load(); d.pages = d.pages || {}; var p = d.pages[k] || { s: 0, f: day, t: document.title }; p.r = n; p.l = day; d.pages[k] = p; save(d); }
  };
  setInterval(tick, 5000);
  setInterval(flush, 15000);
  document.addEventListener('visibilitychange', function () { if (document.hidden) flush(); else last = Date.now(); });
  window.addEventListener('pagehide', flush);
})();
