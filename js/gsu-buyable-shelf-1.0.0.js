/* GSU Buyable Shelf 1.0.0 (Dec 27 2026). On a book page that has no buy button, a small shelf of up to three GSU books on the same subject
   that can be bought today, each a link to its own GSU book page.
   WHERE: www.globalsovereignuniversity.org/books/<slug> only. Never in a frame, never with <body data-gsu-noshelf>.
   WHEN: the store buttons draw as the page becomes ready (with one retry at 0.4 s, and an Amazon clean-up 1.5 s after load). This looks 2.5 s after load
   and again 1.5 s later; a buy button at either look means it does nothing. If a buy button turns up in the next minute, the shelf takes itself away.
   SAME BOOK: a buyable book with the same main title (edition words and language names set aside) comes first, and the words say "This edition".
   SUBJECT: any other book counts only when one of its subject keywords (/data/buyable-books.json) is in this page's own title or keywords
   (/data/pass-it-on-books.json, or the page heading when the page has no row). Shared title words add to the score; a lesson plan wins a tie.
   No match: nothing is drawn. Loaded by gsuadsaccountsetup 1.5.50. Rollback: loader 1.5.47. */
(function(){'use strict';if(window.GSU_SHELF)return;try{if(window.top!==window.self)return}catch(e){return}
var D=document,P=location.pathname.replace(/\/+$/,''),READ='https://read.globalsovereignuniversity.org';
if(!/^(www\.)?globalsovereignuniversity\.org$/.test(location.hostname)||!/^\/books\/[^\/]+$/.test(P))return;
window.GSU_SHELF='1.0.0';

/* ---- the match ---- */
var STOP=' a an the and or of to in on for with your you it is how that from by at as not be can do what why who when into my i we our are their them this its book guide complete practical edition issue volume vol life way use master one real world ';
function nz(x){return String(x||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u2019']/g,'').replace(/&/g,' and ').replace(/[^a-z0-9]+/g,' ').trim().split(' ').map(function(w){return w.length>3&&/[^su]s$/.test(w)?w.slice(0,-1):w}).join(' ')}
function head(t){return String(t||'').split(/:|[\u2013\u2014]|\s-\s/)[0]}
/* the main title alone: "The Great Lawgivers, Edition 2" and "THE GREAT LAWGIVERS - 4th & 5th Grade Edition" are one book */
function core(t){return nz(head(t)).replace(/\b(edition \d+|(\d+(st|nd|rd|th)( and \d+(st|nd|rd|th))?( grade)?|second|third|revised|enlarged|new|japanese|german|french|spanish|hindi|arabic|english) edition|in (japanese|german|french|spanish|hindi|arabic|english)|japanese|german|deutsch|french|francai|spanish|espanol|hindi|arabic)\b/g,' ').replace(/\s+/g,' ').trim()}
function pick(own,rows){/* own: [title, address, plan, keywords]; gives {same: row or null, more: [rows]} */
 var main=' '+nz(head(own[0]))+' ',all=' '+nz(own[0])+' '+nz(own[3])+' ',me=core(own[0]),plans={},same=null,more=[],hits=[];
 rows.forEach(function(r,i){if(r[1]===own[1])return;var s=0,k={},w={};
  r[2].split(',').forEach(function(q){q=' '+nz(q)+' ';if(q==='  '||k[q])return;k[q]=1;if(all.indexOf(q)>=0)s+=(q.trim().indexOf(' ')>0?4:3)+(main.indexOf(q)>=0?3:0)});
  var eq=me&&core(r[0])===me;if(!s&&!eq)return;
  nz(r[0]).split(' ').forEach(function(x){if(x&&STOP.indexOf(' '+x+' ')<0&&!w[x]&&all.indexOf(' '+x+' ')>=0){w[x]=1;s++}});
  hits.push({r:r,s:s,i:i,eq:eq})});
 hits.sort(function(a,b){return b.s-a.s||(b.r[3]?1:0)-(a.r[3]?1:0)||a.i-b.i});
 hits.forEach(function(h){if(h.eq&&!same){same=h.r;if(h.r[3])plans[h.r[3]]=1}});
 var rest=hits.filter(function(h){return !h.eq});
 rest.forEach(function(h){if(more.length>=(same?2:3)||h.s<rest[0].s*.55||h.r[3]&&plans[h.r[3]])return;/* two pages with one lesson plan are one book */if(h.r[3])plans[h.r[3]]=1;more.push(h.r)});
 return{same:same,more:more}}

/* ---- the page ---- */
var STORE=/gumroad\.com\/l\/|amazon\.|amzn\.|ingramspark|shop\.ingram/i;
function vis(e){var r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>2&&r.height>2&&s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>.05}
function buy(){return[].some.call(D.querySelectorAll('a[href]'),function(a){return !a.closest('nav,footer,.w-nav,.gsu-footer,#gsu-shelf')&&(STORE.test(a.getAttribute('href'))||/^buy\b/i.test((a.innerText||'').trim()))&&vis(a)})}
function get(f){return fetch(READ+f).then(function(r){if(!r.ok)throw 0;return r.json()})}
var CSS='#gsu-shelf{display:block;float:none;clear:none;position:static;box-sizing:border-box;width:100%;max-width:620px;margin:16px 0 8px;padding:14px 16px 8px;background:#000;border:2px solid #C9A84C;border-radius:12px;color:#F5F1E8;font:17px/1.45 Arial,sans-serif;text-align:left;overflow-wrap:break-word}'+
 '#gsu-shelf *{box-sizing:border-box}#gsu-shelf h2{font:700 19px/1.3 Arial,sans-serif;color:#F5F1E8;margin:0 0 4px;padding:0;border:0;background:none;text-align:left;text-transform:none;letter-spacing:0}'+
 '#gsu-shelf p{font:17px/1.45 Arial,sans-serif;color:#F5F1E8;margin:0 0 6px;padding:0;max-width:none}#gsu-shelf ul{list-style:none;margin:0 0 6px;padding:0}'+
 '#gsu-shelf li{display:block;margin:0;padding:9px 0;border-top:1px solid #C9A84C;font:17px/1.4 Arial,sans-serif;color:#F5F1E8;list-style:none}#gsu-shelf li:before,#gsu-shelf li:after{content:none}'+
 '#gsu-shelf a{display:inline;color:#C9A84C;font:700 17px/1.4 Arial,sans-serif;text-decoration:underline;background:none;border:0;padding:0;margin:0}#gsu-shelf a:hover{color:#F5F1E8}#gsu-shelf a:focus-visible{outline:3px solid #F5F1E8;outline-offset:3px}'+
 '#gsu-shelf span{display:block;margin:2px 0 0;font:16px/1.4 Arial,sans-serif;color:#F5F1E8}@media print{#gsu-shelf{display:none}}';
function draw(m){if(!m.same&&!m.more.length||D.getElementById('gsu-shelf'))return;
 var col=D.querySelector('.bt-info-col'),h1=D.querySelector('h1.bt-book-title')||D.querySelector('h1');if(!col&&!h1)return;
 var st=D.createElement('style');st.textContent=CSS.replace(/([^{};]+:[^{};]+)(?=[;}])/g,'$1!important');D.head.appendChild(st);
 var s=D.createElement('aside');s.id='gsu-shelf';s.setAttribute('aria-label','GSU books you can get today');
 function put(tag,t,to){var e=D.createElement(tag);e.textContent=t;to.appendChild(e);return e}
 function list(words,rows){put('p',words,s);var u=put('ul','',s);rows.forEach(function(r){var li=put('li','',u);put('a',r[0],li).href=r[1];if(r[3])put('span','Free lesson plan',li)})}
 put('h2',m.same?'This edition is not in the GSU store yet.':'This title is not in the GSU store yet.',s);
 if(m.same){list('The edition you can get today:',[m.same]);if(m.more.length)list('More GSU books on this subject:',m.more)}
 else list('GSU books on this subject you can get today:',m.more);
 s.addEventListener('click',function(e){if(e.target.closest('a'))try{window.GSU_MICRO&&window.GSU_MICRO.count('finish','book shelf opened')}catch(x){}});
 /* where the buy button would be: right under the description, beside or below the cover */
 var ds=col&&col.querySelectorAll(':scope > .bt-short-desc,:scope > .bt-tagline'),last=ds&&ds[ds.length-1];
 if(last)col.insertBefore(s,last.nextSibling);else if(col)col.appendChild(s);else h1.parentNode.insertBefore(s,h1.nextSibling);
 var n=0,t=setInterval(function(){if(buy()){s.remove();clearInterval(t)}else if(++n>30)clearInterval(t)},2000)}
function off(){return D.body.hasAttribute('data-gsu-noshelf')||buy()}
function go(){setTimeout(function(){if(off())return;
 Promise.all([get('/data/buyable-books.json'),get('/data/pass-it-on-books.json').catch(function(){return[]}),new Promise(function(r){setTimeout(r,1500)})]).then(function(d){
  if(off())return;var h=D.querySelector('h1.bt-book-title')||D.querySelector('h1'),own=d[1].filter(function(r){return r[1]===P})[0]||[h?h.textContent:'',P,'',''];
  draw(pick(own,d[0]))}).catch(function(){})},2500)}
if(D.readyState==='complete')go();else window.addEventListener('load',go);
})();
