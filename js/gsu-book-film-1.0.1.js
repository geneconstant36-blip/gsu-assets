/* GSU Book Film 1.0.1 (Dec 27 2026; 1.0.0 was never published: on a phone its words touched the screen edges). On a book page whose book has a 40-second silent film, the film is shown just above Chapter 1.
   WHERE: www.globalsovereignuniversity.org/books/<slug> only, and only for a book listed in /data/book-films.json on the read site.
   WHAT: a still picture with Play (video: controls, muted, preload none), the same words printed under it. Nothing loads until Play is pressed.
   To give a book a film: add one row to /data/book-films.json: ["/books/slug","Book name","/img/slug-film.mp4","/img/slug-film-poster.jpg","In words: ..."].
   OFF on a page: <body data-gsu-nofilm>. Loaded by gsuadsaccountsetup 1.5.52. Rollback: loader 1.5.50. */
(function(){'use strict';if(window.GSU_BOOK_FILM)return;try{if(window.top!==window.self)return}catch(e){return}
var D=document,P=location.pathname.replace(/\/+$/,''),READ='https://read.globalsovereignuniversity.org';
if(!/^(www\.)?globalsovereignuniversity\.org$/.test(location.hostname)||!/^\/books\/[^\/]+$/.test(P))return;
window.GSU_BOOK_FILM='1.0.1';
function go(){try{if(D.body.hasAttribute('data-gsu-nofilm')||D.getElementById('gsu-book-film'))return;
 fetch(READ+'/data/book-films.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(rows){
  var row=null;for(var i=0;i<rows.length;i++)if(rows[i][0]===P){row=rows[i];break}
  if(!row||D.getElementById('gsu-book-film'))return;
  var at=D.getElementById('gsu-ch1'),grid=D.querySelector('.bt-hero-grid');if(!at&&!grid)return;
  var s=D.createElement('section');s.id='gsu-book-film';s.setAttribute('aria-label','The book in 40 seconds, a silent film');
  s.style.cssText='display:block;box-sizing:border-box;width:100%;max-width:792px;margin:28px auto;padding:0 16px 4px;background:#000;clear:both';
  var h=D.createElement('h2');h.textContent='The book in 40 seconds';h.style.cssText='margin:0 0 12px;text-align:center;color:#C9A84C;font:700 26px/1.25 Georgia,serif';s.appendChild(h);
  var v=D.createElement('video');v.controls=true;v.muted=true;v.setAttribute('playsinline','');v.preload='none';v.poster=READ+row[3];v.width=1280;v.height=720;
  v.setAttribute('aria-describedby','gsu-book-film-t');v.style.cssText='display:block;width:100%;height:auto;background:#000;border:2px solid #C9A84C;border-radius:14px;box-sizing:border-box';
  var src=D.createElement('source');src.src=READ+row[2];src.type='video/mp4';v.appendChild(src);s.appendChild(v);
  var p=D.createElement('p');p.id='gsu-book-film-t';p.textContent=row[4];p.style.cssText='margin:12px 0 0;color:#CFC6B4;font:17px/1.5 Arial,sans-serif;text-align:left';s.appendChild(p);
  /* counted in Google Analytics only (event book_film_play); it is NOT sent as a 'Free Tool Used' ad conversion, so film plays cannot steer the ad bidding */
  var once=false;v.addEventListener('play',function(){if(once)return;once=true;try{if(typeof window.gtag==='function')window.gtag('event','book_film_play',{book_page:P})}catch(e){}});
  if(at)at.parentNode.insertBefore(s,at);else grid.parentNode.insertBefore(s,grid.nextSibling);
 }).catch(function(){})}catch(e){}}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',go);else go();
})();
