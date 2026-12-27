/* ============================================================
   GSU SITE FOOTER v1.0.0 (Dec 15 2026, the What If chat)
   The main site's footer (www.globalsovereignuniversity.org), drawn on a read-site page.
   The Chancellor, Dec 15 2026: "Are you able to add our sitewide navbar on this type of page?
   ... as well as the sitewide footer if you can do so."

   One line in any read.globalsovereignuniversity.org page, just before </body>:
     <script src="/gsu-footer.js" defer></script>
   The navbar on these pages is /return-bar.js; this is its partner at the bottom.

   Links copied from the www footer on Dec 15 2026. The www footer's "GENO answers voice calls
   on every page" box is left out here, because read-site pages do not carry the call button.
   Does nothing inside an iframe, nothing when <body data-gsu-nofooter> is set, nothing in print.
   Dec 22 2026: 'Check a Certificate' (/verify) added to Foundation, matching www footer v3.2.
   Dec 26 2026: 'Read it. Teach it. Pass it on.' under the name.
   Dec 27 2026: 'Teach It: free lesson plans' first in Learn; 'Free class: How to Teach One Person' under Check a Certificate.
   Idempotent. No counting, no cookies, nothing sent.
   ============================================================ */
(function () {
  'use strict';
  if (window.top !== window.self) return;
  function go() {
    if (document.getElementById('gsu-site-footer')) return;
    if (document.body.hasAttribute('data-gsu-nofooter')) return;
    var W = 'https://www.globalsovereignuniversity.org', R = 'https://read.globalsovereignuniversity.org';
    var cols = [
      ['Learn', [[R+'/lesson-plans.html','Teach It: free lesson plans'],['/homeschool','Homeschool'],['/tradification','Trades'],['/readification','Reading'],['/writification','Writing'],['/mathification','Math'],['/science','Science'],['/historification','The American Story'],['/civics','Civics'],['/financification','Financial Literacy'],['/humanics','Humanics'],['/critical-thinking','Critical Thinking'],['/digitification','Computer Literacy'],['/language-lab','Language Lab'],['/comprehension-bridge','Comprehension Bridge'],['/phonics','Phonics & Adult Literacy'],['/budget-master','Budget Master']]],
      ['Library', [['/library','Browse the Full Library'],['/disruption-series','The Disruption Trilogy'],['/library#sovereign-trades','Sovereign Trades Series'],['/library#sovereign-intelligence','Sovereign Intelligence Series'],['/library#history-americans','History of the Americans'],['/library#digital-farm','Digital Farm Series'],['/library#behavior','Behavior Series'],['/library#healthy-republic','Healthy Republic Series'],['/library#trivium','Sovereign Mind Trivium'],['/library#you-series','You Series'],['/library#standalone','Standalone Titles'],['https://constantgene.gumroad.com','GSU Bookstore ↗']]],
      ['Foundation', [['/about','About GSU'],['/verify','Check a Certificate'],[R+'/teach-one-person.html','Free class: How to Teach One Person'],['/quid-pro-quo','Donations · Books for Books'],['/about#founder','Founder · Dr. Gene A. Constant'],['/mission','Mission'],['/deep-research','Deep Research'],['/contact','Contact'],['/about#nonprofit','501(c)(3) Status']]],
      ['Connect', [['/contact','Talk to GSU'],['/contact','Contact Form'],['https://www.tiktok.com/@drgeneaconstantdba','Dr. Gene on TikTok ↗'],['https://www.youtube.com/@GSUGlobalSovereignUniversity','GSU on YouTube ↗']]]
    ];
    function href(h) { return h.indexOf('http') === 0 ? h : W + h; }
    function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
    var css = '#gsu-site-footer{text-align:left;background:#000;color:#CFC6B4;border-top:2px solid #D4AF37;font:15px/1.55 Arial,Helvetica,sans-serif;margin-top:40px;padding:34px 18px 22px}' +
      '#gsu-site-footer .f-in{max-width:1100px;margin:0 auto}' +
      '#gsu-site-footer .f-top{display:grid;grid-template-columns:1.4fr repeat(4,1fr);gap:24px}' +
      '#gsu-site-footer h4{color:#D4AF37;font:800 14px Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;margin:0 0 10px}' +
      '#gsu-site-footer a{color:#F3EEE3;text-decoration:none}#gsu-site-footer a:hover{color:#FFE7A8;text-decoration:underline}' +
      '#gsu-site-footer ul{list-style:none;margin:0;padding:0}#gsu-site-footer li{margin:0 0 6px}' +
      '#gsu-site-footer .f-name{color:#FFE7A8;font:800 20px Arial,sans-serif;margin:0 0 4px}' +
      '#gsu-site-footer .f-tag{color:#D4AF37;font-weight:700;margin:0 0 10px}' +
      '#gsu-site-footer .f-btn{display:inline-block;background:#D4AF37;color:#000!important;font-weight:800;padding:9px 14px;border-radius:8px;margin-top:10px}' +
      '#gsu-site-footer .f-bot{border-top:1px solid #333;margin-top:26px;padding-top:14px;display:flex;flex-wrap:wrap;gap:8px 18px;justify-content:space-between;font-size:13px}' +
      '#gsu-site-footer .f-bot span a{margin-left:14px}' +
      '@media(max-width:900px){#gsu-site-footer .f-top{grid-template-columns:1fr 1fr}}' +
      '@media(max-width:520px){#gsu-site-footer .f-top{grid-template-columns:1fr}}' +
      '@media print{#gsu-site-footer{display:none!important}}';
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var h = '<div class="f-in"><div class="f-top"><div>' +
      '<p class="f-name">Global Sovereign University</p>' +
      '<p class="f-tag">Free Education for All</p>' +
      '<p><a href="/pass-it-on.html"><b>Read it. Teach it. Pass it on.</b></a><br>A book with a lesson plan makes a teacher.</p>' +
      '<p>Building a Bridge to Freedom Through Education — Not Handouts. Free curriculum for grades 4-8 plus the trades. No login. No paywall. Always.</p>' +
      '<p>The Foundation for Global Instruction operates Global Sovereign University (GSU).<br>501(c)(3) Nonprofit · EIN 39-2716552<br>4075 Aerial Way #147<br>Eugene, Oregon 97402-8740, USA</p>' +
      '<a class="f-btn" href="' + W + '/quid-pro-quo">Donate · Get Books</a></div>';
    cols.forEach(function (c) {
      h += '<div><h4>' + c[0] + '</h4><ul>' + c[1].map(function (l) {
        var ext = l[0].indexOf('http') === 0 && l[0].indexOf(W) !== 0 && l[0].indexOf(R + '/') !== 0;
        return '<li><a href="' + href(l[0]) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(l[1]) + '</a></li>';
      }).join('') + '</ul></div>';
    });
    h += '</div><div class="f-bot"><div>&copy; ' + new Date().getFullYear() + ' The Foundation for Global Instruction · All rights reserved</div>' +
      '<span><a href="' + W + '/about#privacy">Privacy</a><a href="' + W + '/about#terms">Terms</a><a href="' + W + '/about#accessibility">Accessibility</a><a href="' + W + '/sitemap.xml">Sitemap</a></span></div></div>';
    var f = document.createElement('footer'); f.id = 'gsu-site-footer'; f.setAttribute('role', 'contentinfo'); f.innerHTML = h;
    document.body.appendChild(f);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
