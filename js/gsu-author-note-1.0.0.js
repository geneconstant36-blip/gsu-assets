/* FROM THE AUTHOR 1.0.0 (GSU, Dec 24 2026). A short true note from Dr. Constant on a book's own page, right under the cover.
   Add a book: its address name, then its paragraphs. Only words he has approved. Main site /books/ pages only. */
(function(){'use strict';if(window.GSU_ANOTE)return;window.GSU_ANOTE='1.0.0';
var N={'math-as-a-language':['Why I wrote this book',
 'In third grade they put me in the advanced class. I could work algebra in my head. I didn\u2019t build the answer. I saw it.',
 'In eighth grade, and again in college, I was ridiculed for that, in public. I took a proctored final to prove I knew the work, and I passed it. Then I stopped studying math.',
 'I wrote this book because math is a language, and nobody should be shamed for the way they speak it.']};
var m=location.pathname.match(/^\/books\/([a-z0-9-]+)\/?$/),n=m&&N[m[1]];if(!n)return;
function go(){var g=document.querySelector('.bt-hero-grid');if(!g||document.getElementById('gsu-anote'))return;
var b=document.createElement('section');b.id='gsu-anote';b.setAttribute('aria-labelledby','gsu-anote-h');
b.style.cssText='box-sizing:border-box;max-width:860px;margin:34px auto;padding:26px 30px;border-left:4px solid #C9A84C;background:#000;color:#F5F1E8;font:20px/1.6 Georgia,serif;text-align:left';
var h=document.createElement('h2');h.id='gsu-anote-h';h.textContent=n[0];h.style.cssText='font:400 28px/1.2 Georgia,serif;color:#C9A84C;margin:0 0 12px;text-align:left';b.appendChild(h);
n.slice(1).forEach(function(t){var p=document.createElement('p');p.textContent=t;p.style.cssText='margin:0 0 12px;color:#F5F1E8;font:20px/1.6 Georgia,serif';b.appendChild(p)});
var s=document.createElement('p');s.textContent='Dr. Gene A. Constant';s.style.cssText='margin:14px 0 0;color:#C9A84C;font:italic 20px/1.4 Georgia,serif';b.appendChild(s);
g.parentNode.insertBefore(b,g.nextSibling)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
