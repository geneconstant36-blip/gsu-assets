/* GSU EBOOK SALE (main site) - Dec 28 2026, Gene's order. Loaded by the Webflow page script GSUEbookSaleLoader. Self-expires after Jan 26 2027. */
/* GSU EBOOK SALE RIBBON - Dec 28 2026, the Chancellor's order: every single GSU ebook $1.99 (was $3.99), 50% off, 30 days.
   Main-site copy (Webflow footer bundle). Turns itself off after Jan 26 2027 (Pacific).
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

/* GSU EBOOK SALE PRICE TEXT - Dec 28 2026: during the sale, visible "$3.99" ebook prices on main-site pages read "$1.99 (50% off, was $3.99)".
   Stops after Jan 26 2027 (Pacific). TO UNDO EARLY: delete this block. */
(function () {
  try {
    if (window.GSU_SALE_TEXT || Date.now() > Date.parse('2027-01-27T08:00:00Z')) return;
    window.GSU_SALE_TEXT = 1;
    var NEW = '$1.99 (50% off, was $3.99)';
    function fix(root) {
      var w = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, null), n, list = [];
      while ((n = w.nextNode())) {
        var v = n.nodeValue;
        if (v.indexOf('$3.99') < 0 || v.indexOf('$1.99') >= 0) continue;
        var p = n.parentNode; if (!p) continue;
        var tag = p.nodeName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'TEXTAREA' || tag === 'S') continue;
        if (p.closest && p.closest('#gsu-sale-ribbon')) continue;
        list.push(n);
      }
      list.forEach(function (t) { t.nodeValue = t.nodeValue.split('$3.99').join(NEW); });
    }
    function start() {
      fix();
      var busy = false;
      var mo = new MutationObserver(function () { if (busy) return; busy = true; setTimeout(function () { fix(); busy = false; }, 120); });
      mo.observe(document.body, { childList: true, subtree: true, characterData: true });
      setTimeout(function () { mo.disconnect(); fix(); }, 15000);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  } catch (e) {}
})();
