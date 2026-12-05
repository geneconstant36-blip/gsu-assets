/* GSU PODCAST OFF v1.0.0 - Dec 5 2026.
   The Chancellor, Dec 5 2026: "Cancel it." The Voice of Sovereignty podcast (Buzzsprout) is closing.
   On every page this removes the footer podcast card, Buzzsprout players and their "Hear / Listen" cards,
   Buzzsprout links and lines that name Buzzsprout, so no visitor meets a dead player or link.
   Kept on purpose: the Listen and Read player on /the-reading-climb and /karaoke-reading (#gsir-aud),
   until its audio is hosted by GSU. /podcast sends visitors to the home page. */
(function () {
  if (/^\/podcast\/?$/.test(location.pathname)) { location.replace('/'); return; }
  var RX = /buzzsprout/i;
  var CUE = /listen|podcast|hear|episode/i;
  function keep(el) { return el.id === 'gsir-aud' || (el.closest && el.closest('#gsir-ep')); }
  function card(el) {
    /* the largest small ancestor that is about the episode */
    var best = el, p = el.parentElement, n = 0;
    while (p && p !== document.body && n < 6) {
      var t = (p.textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length > 700 || p.tagName === 'SECTION' && t.length > 400 || p.tagName === 'MAIN') break;
      if (CUE.test(t)) best = p;
      p = p.parentElement; n++;
    }
    return best;
  }
  function gone(el) { if (el && el.parentNode) el.parentNode.removeChild(el); }
  function run() {
    var i, els;
    els = document.querySelectorAll('a.pod[href*="buzzsprout"]');
    for (i = 0; i < els.length; i++) gone(els[i]);
    els = document.querySelectorAll('iframe[src*="buzzsprout"],div[id^="buzzsprout-player"],audio,img[src*="buzzsprout"]');
    for (i = 0; i < els.length; i++) {
      var e = els[i];
      if (keep(e)) continue;
      if (e.tagName === 'AUDIO') {
        var src = e.getAttribute('src') || '';
        var s = e.querySelector('source');
        if (s) src += ' ' + (s.getAttribute('src') || '');
        if (!RX.test(src)) continue;
      }
      gone(card(e));
    }
    els = document.querySelectorAll('a[href*="buzzsprout"]');
    for (i = 0; i < els.length; i++) {
      var a = els[i];
      if (keep(a)) continue;
      if (a.children.length) { gone(card(a)); continue; }
      var li = a.closest('li');
      if (li && (li.textContent || '').length < 300) { gone(li); continue; }
      a.parentNode.replaceChild(document.createTextNode(a.textContent), a);
    }
    els = document.querySelectorAll('p,li');
    for (i = 0; i < els.length; i++) {
      var t = els[i].textContent || '';
      if (RX.test(t) && t.length < 300 && !keep(els[i])) gone(els[i]);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  window.addEventListener('load', run);
})();
