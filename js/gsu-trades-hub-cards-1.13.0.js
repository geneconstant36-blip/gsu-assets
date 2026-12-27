/* GSU · Applied Learning hub (/games) · Trades book companions · v1.13.0 · Dec 27 2026 (adds The Inspector’s Eye)
   Adds the Practical Trades Series book activities to "The Trades" section
   and updates the counts. The hub itself is a static Webflow embed; this file only
   appends cards. TO UNDO: remove this script from the /games page. */
(function () {
  var R = 'https://read.globalsovereignuniversity.org/';
  var ITEMS = [
    ['preapprentice-live-dead-live.html', 'Live, Dead, Live', 'The Pre-Apprentice Primer'],
    ['apprentice-find-the-fault.html', 'Find the Fault', 'The Apprentice\u2019s Field Guide'],
    ['trace-the-fault.html', 'Trace the Fault', 'Applied Electrical Troubleshooting'],
    ['charge-it-right.html', 'Charge It Right', 'EV Charging & Home Battery Storage'],
    ['vent-nothing.html', 'Vent Nothing', 'EPA 608 Certification Study Guide'],
    ['hold-the-cold.html', 'Hold the Cold', 'Commercial Refrigeration and VRF Systems'],
    ['the-right-trade.html', 'The Right Trade', 'How to Choose Your Trade'],
    ['zero-energy.html', 'Zero Energy', 'Industrial Maintenance Safety'],
    ['journeyman-road.html', 'The Journeyman\u2019s Road', 'Apprenticeship: Learning, History, and Future'],
    ['square-the-frame.html', 'Square the Frame', 'Beyond the Basics: A 10-Step Guide to Complex Residential Framing'],
    ['feather-the-seam.html', 'Feather the Seam', 'Fixing Drywall: How to Install Drywall'],
    ['mind-the-gap.html', 'Mind the Gap', 'Professional Flooring: Installing and Repairing Wood, Tile, and Carpet'],
    ['shingle-lap.html', 'Shingle Lap', 'The Clear View: A Master Guide to Window Installation and Repair'],
    ['draft-hunter.html', 'Draft Hunter', 'Installing Window Screens and Window Insulation'],
    ['running-bond.html', 'Running Bond', 'From Earth to Edifice'],
    ['true-grain.html', 'True Grain', 'Woodworking Repair and Restoration'],
    ['grain-and-vein.html', 'Grain and Vein', 'Stone and Wood Decor'],
    ['hour-bank.html', 'The Hour Bank', 'The 14,000-Hour Apprenticeship'],
    ['make-ready.html', 'Make Ready', 'Multifamily Maintenance Operations and Unit Turnovers'],
    ['walk-through.html', 'The Walk-Through', 'The Home Safety Inspection'],
    ['inspectors-eye.html', 'The Inspector’s Eye', 'Home Building Inspector']
  ];
  function run() {
    var hub = document.querySelector('.al');
    if (!hub || hub.getAttribute('data-trades-added')) return;
    var heads = hub.querySelectorAll('h3.al-cat'), head = null;
    for (var i = 0; i < heads.length; i++) if (/^\s*The Trades/.test(heads[i].textContent)) head = heads[i];
    if (!head) return;
    var grid = head.nextElementSibling;
    if (!grid || !grid.classList.contains('al-grid')) return;
    var added = 0;
    ITEMS.forEach(function (it) {
      if (grid.querySelector('a[href="' + R + it[0] + '"]')) return;
      var a = document.createElement('a');
      a.className = 'al-card'; a.href = R + it[0];
      var n = document.createElement('span'); n.className = 'al-n';
      n.textContent = it[1] + ' \u2014 ' + it[2];
      var g = document.createElement('span'); g.className = 'al-go';
      g.textContent = 'Open \u2192';
      a.appendChild(n); a.appendChild(g); grid.appendChild(a); added++;
    });
    var sp = head.querySelector('span');
    if (sp) sp.textContent = String(grid.querySelectorAll('a.al-card').length);
    var c = hub.querySelector('.al-count');
    if (c && added) c.innerHTML = c.innerHTML.replace(/(\d+)\s+activities/, function (m, d) { return (parseInt(d, 10) + added) + ' activities'; });
    hub.setAttribute('data-trades-added', '1');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
