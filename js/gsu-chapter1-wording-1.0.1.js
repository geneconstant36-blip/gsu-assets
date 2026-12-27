/* GSU Chapter 1 wording 1.0.1 - Dec 27 2026 (1.0.1: a sentence is corrected once only; in 1.0.0 the second pass repeated the $3.99 sentence on /solar-pv-class). ONE-FILE ALTERNATIVE to pasting the corrected embeds by hand.
   Owner rule Dec 23 2026: Chapter 1 is free, the whole ebook is $3.99. On the pages listed here, and nowhere else,
   it swaps the old "whole book free" sentences for true ones, in visible text and in JSON-LD, after the page loads.
   Not listed on purpose: /computer-literacy (and lessons, challenge), /modern-tpm-class, /hvac-trade.
   The old words stay in the page source until the embeds themselves are corrected. */
(function(){'use strict';
var L=[["Read the whole book free in the ","Read Chapter 1 free in the "],[", or keep a copy.",", or keep the whole book for $3.99."]];
var P={
 "/solar-pv-class": [
  [
   "Read the whole book free, or listen to it, on the ",
   "Read Chapter 1 free, or listen to it, on the "
  ],
  [
   ". The class is free. The book is how",
   ". The whole ebook is $3.99 in the GSU Bookstore. The class is free. The book is how"
  ]
 ],
 "/tpm": [
  [
   "read the book free",
   "read Chapter 1 free"
  ]
 ],
 "/dr-152-modern-tpm": [
  [
   "Read the whole book free at ",
   "Read Chapter 1 free at "
  ]
 ],
 "/residential-framing": [
  [
   "The complete book, on this site \u00b7",
   "Chapter 1, on this site \u00b7"
  ]
 ],
 "/learning-center": [
  [
   "All twenty chapters are free to read in your browser from Tab 2.",
   "Chapter 1 is free to read in your browser from Tab 2."
  ],
  [
   "Read the Full Book \u2014 Free \u2192",
   "Read Chapter 1 Free \u2192"
  ]
 ],
 "/civics": [
  [
   "Read the entire book free",
   "Read Chapter 1 free"
  ],
  [
   "in the Sovereign Reading Room \u2014 or tap Listen",
   "in the Sovereign Reading Room, or tap Listen"
  ],
  [
   "Reading is free, forever \u2014 whole books, read aloud on request, GENO on call.",
   "Chapter 1 of every book is free, read aloud on request, with GENO on call."
  ]
 ],
 "/linguification": [
  [
   "Five language books are open right now \u2014 whole books, free.",
   "Chapter 1 of five language books is open right now, free."
  ]
 ],
 "/writification": [
  [
   "All eight books free to read today.",
   "Chapter 1 of all eight books is free to read today."
  ],
  [
   "All eight Writing Helix books are free to read in full in GSU\u2019s Calm Reader.",
   "Chapter 1 of each Writing Helix book is free to read in GSU\u2019s Calm Reader."
  ],
  [
   "All eight Writing Helix books are free to read in full in GSU\\u2019s Calm Reader.",
   "Chapter 1 of each Writing Helix book is free to read in GSU\\u2019s Calm Reader."
  ]
 ],
 "/readification": [
  [
   "Every book named here is ",
   "Chapter 1 of every book named here is "
  ],
  [
   "free to read in full on this site",
   "free on this site"
  ],
  [
   "The GSU Library \u2014 full books, free forever",
   "The GSU Library: Chapter 1 of every book, free"
  ]
 ],
 "/spellification": [
  [
   "Five Free Books. One Staircase.",
   "Five Books. Chapter 1 Free. One Staircase."
  ],
  [
   "All five are free to read in your browser, with a Listen button on every chapter.",
   "Chapter 1 of all five is free to read in your browser, with a Listen button."
  ]
 ],
 "/frankenstein-exchange": [
  [
   "Read it free, cover to cover, right now \u2014",
   "Read Chapter 1 free right now \u2014"
  ],
  [
   "Read it free \u2014 the whole book",
   "Read Chapter 1 free"
  ],
  [
   "the complete World Climb free to read and hear",
   "Chapter 1 of The World Climb free to read and hear"
  ]
 ],
 "/silent-language": [
  [
   "and five language books free in the Reading Room.",
   "and Chapter 1 of five language books free in the Reading Room."
  ]
 ],
 "/way-listen-buttons": [
  [
   "and on the free full books in the GSU Reading Room.",
   "and on the free first chapters in the GSU Reading Room."
  ],
  [
   "The Reading Room: free full books",
   "The Reading Room: free first chapters"
  ]
 ]
};
var p=location.pathname.replace(/\/+$/,'').toLowerCase(),F=/^\/(solar-pv|appliance-repair)-([1-9]|1[0-2])$|^\/modern-tpm-([1-9]|1[0-9]|20)$/.test(p)?L:P[p];
if(!F)return;
function fix(s){for(var i=0;i<F.length;i++)if(s.indexOf(F[i][0])>-1&&s.indexOf(F[i][1])<0)s=s.split(F[i][0]).join(F[i][1]);return s}
function run(){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),n,v;
 while((n=w.nextNode())){var t=n.parentNode&&n.parentNode.nodeName;if(t==='SCRIPT'||t==='STYLE'||t==='TEXTAREA')continue;v=fix(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v}
 [].forEach.call(document.querySelectorAll('script[type="application/ld+json"]'),function(e){v=fix(e.textContent);if(v!==e.textContent)e.textContent=v})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
addEventListener('load',function(){setTimeout(run,800)});
})();
