/* GSU site footer bundle 1.0.2 (Dec 17 2026): part 03 is now amazon-off 1.6.0: on a /books page whose paperback GSU sells itself through an IngramSpark Share & Sell link (the INGRAM list, same slugs as Store Buttons 1.20.0), nothing is linked to Amazon any more: no title/cover link, no 'Buy the paperback on Amazon' button, and a link to that book's own Amazon paperback is removed. Every other page is unchanged. Rollback: 1.0.1.
   1.0.1 (Dec 14 2026): part 03 is now amazon-off 1.5.0 and part 07 tour-menu 1.0.5 (were 1.0.0 and 1.0.3; the newer copies left the Site Footer component).
   1.0.0 (Dec 14 2026): the 11 deferred site-wide footer scripts, same order, one file.
   Parts: read-lang 1.3.0, book-rails 1.1.0, amazon-off 1.0.0, link-mend 1.0.0, read-along 1.0.1, say-it-back 1.3.0,
   tour-menu 1.0.3, sourcing-comparator 1.0.0, tour-stops 1.0.0, class-bank-links 1.0.1, podcast-off 1.0.0. Each part isolated by try/catch. */
/* ---- part 01.js ---- */
try{
/* GSU Read, hear, ask v1.3.0 - Sep 20 2026. THE THREE DOORS: read it in your language, hear it in your language, then talk it through with GENO. v1.2.0 rewrites the panel copy at the Chancellor's instruction: the old text taught the browser's tools and never mentioned that GSU has its own reader or that GENO speaks 83 languages. The page reader is ONE-WAY - the device voice reads the page aloud; a learner cannot speak to the book. GENO is the two-way half and is a TUTOR, not a teacher, and never reads the book aloud. v1.3.0 adds MOVE ONE of the GENO discoverability plan, Chancellor's instruction Sep 20: put the OFFER on the button, not the name. (a) the nav's 'GENO' button now reads 'Ask GENO' and carries a title that says what it does - a stranger cannot guess what a four-letter name means; (b) every reading page with a Listen bar gets one line under it inviting a spoken question in the reader's own language; (c) the panel's browser read-aloud steps moved OUT of door one and into a fallback inside door two, because they contradicted the Listen bar. The nav label is changed here, in the DOM, deliberately: the navbar lives in 28KB of site-wide head code and a full rewrite of it to change one word is the riskier edit. If the head template is ever rewritten, move the label there and delete relabelNav() below. v1.1.1 waited for the site nav, which is built by script after load. Site-wide. */
(function(){if(document.getElementById('gsurl-css'))return;var st=document.createElement('style');st.id='gsurl-css';st.textContent=".gsurl-btn{position:absolute;right:16px;top:50%;transform:translateY(-50%);display:inline-flex;align-items:center;gap:7px;background:transparent;color:#e7c766;border:1px solid #c8a44d;border-radius:999px;padding:6px 13px;font:600 13px/1.1 Arial,Helvetica,sans-serif;cursor:pointer;white-space:nowrap}\n.gsurl-btn:hover,.gsurl-btn[aria-expanded=\"true\"]{background:#c8a44d;color:#0b0b0b}\n.gsurl-btn:focus-visible{outline:2px solid #fff;outline-offset:2px}\n.gsurl-btn svg{width:16px;height:16px;flex:0 0 16px}\n.gsurl-btn.gsurl-float{position:fixed;top:12px;transform:none;z-index:10000;background:#0b0b0b}\n.gsurl-panel{position:fixed;z-index:10001;right:16px;width:370px;max-width:calc(100vw - 24px);max-height:calc(100vh - 40px);overflow:auto;background:#141210;color:#ece6d8;border:1px solid #c8a44d;border-radius:10px;box-shadow:0 14px 40px rgba(0,0,0,.65);padding:18px 18px 14px;font:15px/1.5 Georgia,\"Iowan Old Style\",Palatino,serif;text-align:left}\n.gsurl-panel[hidden]{display:none!important}\n.gsurl-panel h2{font:600 19px/1.25 Georgia,\"Iowan Old Style\",Palatino,serif;color:#ece6d8;margin:0 34px 6px 0;text-transform:none;letter-spacing:0}\n.gsurl-panel p{margin:0 0 10px;color:#cfc7b6;font-size:15px}\n.gsurl-panel .gsurl-for{font:600 12px/1.2 Arial,Helvetica,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#c8a44d;margin:12px 0 6px}\n.gsurl-panel ol{margin:0 0 8px;padding-left:22px}\n.gsurl-panel .gsurl-sub{font:600 13px/1.3 Arial,Helvetica,sans-serif;color:#ece6d8;margin:8px 0 4px}\n.gsurl-panel li{margin:0 0 6px;color:#ece6d8}\n.gsurl-panel details{border-top:1px solid #2c2922;margin-top:10px;padding-top:8px}\n.gsurl-panel summary{cursor:pointer;color:#e7c766;font:600 14px/1.4 Arial,Helvetica,sans-serif}\n.gsurl-panel details .gsurl-for{margin-top:10px}\n.gsurl-panel .gsurl-fine{font-size:13px;color:#a79f8e;border-top:1px solid #2c2922;padding-top:10px;margin-top:10px}\n.gsurl-panel .gsurl-fine p{font-size:13px;color:#a79f8e;margin:0 0 6px}\n.gsurl-x{position:absolute;top:10px;right:10px;width:32px;height:32px;border-radius:50%;border:1px solid #2c2922;background:transparent;color:#ece6d8;font:20px/1 Arial,sans-serif;cursor:pointer}\n.gsurl-x:hover{border-color:#c8a44d;color:#e7c766}\n.gsurl-note{display:block;flex-basis:100%;font:13px/1.4 Arial,Helvetica,sans-serif;color:#e7c766;margin-top:4px}\n@media (max-width:767px){.gsurl-btn{right:10px;padding:6px 11px;font-size:12px;max-width:calc(100% - 150px);white-space:normal;text-align:left;line-height:1.15}.gsurl-panel{right:12px;left:12px;width:auto;max-width:none}}";(document.head||document.documentElement).appendChild(st);})();
(function(){
if(window.__gsuReadLang)return; window.__gsuReadLang=true;

var ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h9M8.5 3v2M6 5c1 3.5 3.5 6 7 7.5M11 5c-.8 3.8-3.5 7-7 8.5"/><path d="M13 21l4.5-10L22 21M14.6 17.5h5.8"/></svg>';

var LABELS={es:'Lee o escucha en tu idioma',fr:'Lire ou écouter dans votre langue',pt:'Leia ou ouça no seu idioma',de:'In Ihrer Sprache lesen oder hören',it:'Leggi o ascolta nella tua lingua',zh:'用你的语言阅读或收听',ja:'あなたの言語で読む・聞く',ko:'내 언어로 읽기·듣기',ar:'اقرأ أو استمع بلغتك',hi:'अपनी भाषा में पढ़ें या सुनें',ru:'Читать или слушать на вашем языке',uk:'Читати або слухати вашою мовою',vi:'Đọc hoặc nghe bằng ngôn ngữ của bạn',tl:'Basahin o pakinggan sa iyong wika',pl:'Czytaj lub słuchaj w swoim języku'};

var ua=navigator.userAgent||'';
var isIOS=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
var isAndroid=/Android/.test(ua);

var SPEAK="Turn on <b>Speak Screen</b> once, in Settings&nbsp;→ Accessibility&nbsp;→ Spoken Content. Then swipe down from the top of the screen with two fingers.";
var STEPS={
 'chrome-desktop':['Chrome on a computer',
  ['Right-click an empty spot on the page (not a picture or a link).','Choose <b>Translate to</b> and your language.','To pick a different language, click the translate icon at the right end of the address bar, then its&nbsp;⋮&nbsp;menu.'],
  ['Chrome on a computer does not reliably read pages aloud. Open this page in <b>Microsoft Edge</b>, which comes with Windows, then right-click and choose <b>Read aloud</b>. On a Mac, use Safari.']],
 'chrome-android':['Chrome on Android',
  ['Tap the&nbsp;<b>⋮</b>&nbsp;menu at the top right.','Tap <b>Translate</b>.','If your language is not shown, tap the&nbsp;⋮&nbsp;on the translate bar and choose it.'],
  ['Tap the&nbsp;<b>⋮</b>&nbsp;menu again, then <b>Listen to this page</b>. It sits just below Translate.','You can change the voice and speed in the player, and it keeps reading with the screen locked.']],
 'chrome-ios':['Chrome on iPhone or iPad',
  ['Tap the&nbsp;<b>⋯</b>&nbsp;menu.','Tap <b>Translate</b>.','If your language is not shown, tap the translate bar to choose it.'],
  ['Chrome on iPhone has no read-aloud button, but your iPhone does. '+SPEAK]],
 'safari-ios':['Safari on iPhone or iPad',
  ['Tap the page menu button at the left end of the address bar.','Tap <b>Translate to</b> and your language.','No Translate option? Safari may not support your language yet. Chrome for iPhone supports more.'],
  ['Tap the same page menu button, then <b>Listen to Page</b>.','If Listen to Page is missing or greyed out, use your iPhone instead. '+SPEAK]],
 'safari-mac':['Safari on a Mac',
  ['Click the translate icon in the address bar, or open the <b>View</b> menu and choose <b>Translation</b>.','Choose your language.'],
  ['Open the <b>Edit</b> menu, choose <b>Speech</b>, then <b>Start Speaking</b>.']],
 'edge':['Microsoft Edge',
  ['Right-click an empty spot on the page. On a phone, open the&nbsp;<b>☰</b>&nbsp;menu.','Choose <b>Translate</b> and your language.'],
  ['Right-click the page and choose <b>Read aloud</b>. On a phone, open the&nbsp;<b>☰</b>&nbsp;menu and tap <b>Read aloud</b>.','Pick a voice for your language in the Read aloud settings.']],
 'firefox':['Firefox',
  ['Click the translation icon in the address bar, or open the&nbsp;<b>☰</b>&nbsp;menu and choose <b>Translate page</b>.','Choose your language, then <b>Translate</b>.'],
  ['If the address bar shows a page icon for <b>Reader View</b>, click it, then use the headphones button to listen. If not, Microsoft Edge or Safari can read the page aloud.']],
 'other':['Other browsers',
  ['Open your browser\'s menu and look for <b>Translate</b>.','If there is none, Google Chrome can translate any page for free.'],
  ['Look in the same menu for <b>Read aloud</b> or <b>Listen</b>.']]
};
function detect(){
 if(/Edg(e|A|iOS)?\//.test(ua))return'edge';
 if(/Firefox|FxiOS/.test(ua))return'firefox';
 if(/OPR\/|SamsungBrowser/.test(ua))return'other';
 if(/CriOS/.test(ua))return'chrome-ios';
 if(isIOS&&/Safari/.test(ua))return'safari-ios';
 if(/Chrome\//.test(ua))return isAndroid?'chrome-android':'chrome-desktop';
 if(/Safari/.test(ua)&&/Macintosh/.test(ua))return'safari-mac';
 return'other';
}
function list(a){return '<ol>'+a.map(function(t){return'<li>'+t+'</li>'}).join('')+'</ol>';}
function block(key){var s=STEPS[key];return '<p class="gsurl-for">'+s[0]+'</p>'+list(s[1]);}
function aloud(key){var s=STEPS[key];return '<p class="gsurl-for">'+s[0]+'</p>'+list(s[2]);}

function build(row){
 if(document.getElementById('gsurl-btn'))return;
 var mine=detect();
 var lang=((navigator.languages&&navigator.languages[0])||navigator.language||'en').toLowerCase().split('-')[0];
 var label=LABELS[lang]||'Read or listen in your language';

 var btn=document.createElement('button');
 btn.type='button';btn.id='gsurl-btn';btn.className='gsurl-btn';
 btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','gsurl-panel');
 if(LABELS[lang]){btn.setAttribute('translate','no');btn.setAttribute('aria-label',label+' · Read or listen in your language');}
 btn.innerHTML=ICON+'<span>'+label+'</span>';

 if(row){if(getComputedStyle(row).position==='static')row.style.position='relative';row.appendChild(btn);}
 else{btn.classList.add('gsurl-float');document.body.appendChild(btn);}

 var others=Object.keys(STEPS).filter(function(k){return k!==mine&&k!=='other'}).map(block).join('');
 var panel=document.createElement('div');
 panel.id='gsurl-panel';panel.className='gsurl-panel';panel.hidden=true;
 panel.setAttribute('role','dialog');panel.setAttribute('aria-labelledby','gsurl-title');
 panel.innerHTML='<button type="button" class="gsurl-x" aria-label="Close">\u00d7</button>'
 +'<h2 id="gsurl-title">Three ways in, and all of them free</h2>'
 +'<p>No one should be shut out of learning by what it costs or by what language they read in. So this page can be <b>read</b> in your language, <b>heard</b> in your language, and <b>talked through</b> with a tutor who speaks 83 of them.</p>'
 +'<p class="gsurl-for">One \u00b7 Read it in your language</p>'
 +'<p>Your browser translates any GSU page for free. Do this first \u2014 everything else follows the page.</p>'
 +block(mine)
 +'<details><summary>Using a different browser?</summary>'+others+block('other')+'</details>'
 +'<p class="gsurl-for">Two \u00b7 Hear it in your language</p>'
 +'<p>On our reading pages there is a <b>Listen</b> bar at the foot of the screen. Translate the page, then press Listen: your own device reads it aloud, and the voice follows the language you chose. Tap any paragraph to start from there. It reads to you \u2014 you cannot speak back to the book, and nothing you read or hear is sent anywhere.</p>'
 +'<details><summary>No Listen bar on this page?</summary><p>Your browser can read the page aloud instead.</p>'+aloud(mine)+'</details>'
 +'<p class="gsurl-for">Three \u00b7 Talk it through with GENO</p>'
 +'<p>GENO is our AI tutor, and the half of this that talks back. Ask him what a word meant, or why a step works, out loud and in your own language \u2014 he converses in 83. He does not read the book to you; that is what Listen is for. Use the <b>Talk in your language</b> button, or the GENO button in the menu.</p>'
 +'<p><a href="/language-lab" style="color:#e7c766">Learning the language itself? Open the GENO Language Lab &rarr;</a></p>'
 +'<div class="gsurl-fine">'
 +'<p><b>Honest limits.</b> Translation is done by machine, so some words come out wrong. Text inside pictures stays in English.</p>'
 +'<p>Listening uses the voices already on your device. If it has no voice for your language, it may read with an English accent, or not read at all \u2014 you can still read the translated page.</p>'
 +'<p>To go back to English, open the same menu and choose <b>Show original</b>.</p>'
 +'</div>';
 document.body.appendChild(panel);

 function place(){var r=btn.getBoundingClientRect();panel.style.top=Math.max(8,Math.round(r.bottom+8))+'px';}
 function open(){place();panel.hidden=false;btn.setAttribute('aria-expanded','true');panel.querySelector('.gsurl-x').focus();}
 function close(back){panel.hidden=true;btn.setAttribute('aria-expanded','false');if(back)btn.focus();}
 btn.addEventListener('click',function(e){e.stopPropagation();panel.hidden?open():close(false);});
 panel.querySelector('.gsurl-x').addEventListener('click',function(){close(true)});
 document.addEventListener('click',function(e){if(!panel.hidden&&!panel.contains(e.target)&&e.target!==btn)close(false)});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!panel.hidden)close(true)});
 window.addEventListener('resize',function(){if(!panel.hidden)place()});
 window.addEventListener('scroll',function(){if(!panel.hidden)place()},{passive:true});
}

/* When the browser translates the page, point any Listen voice picker at a matching voice */
var lastLang='';
function pageLang(){
 var h=document.documentElement,l=(h.getAttribute('lang')||'').toLowerCase();
 var translated=/translated-(ltr|rtl)/.test(h.className)||(l&&!/^en/.test(l));
 return translated&&l&&!/^en/.test(l)?l:'';
}
function syncVoice(){
 var l=pageLang(); if(l===lastLang)return; lastLang=l;
 window.GSU_PAGE_LANG=l||'en';
 try{document.dispatchEvent(new CustomEvent('gsu:pagelang',{detail:{lang:l||'en'}}))}catch(e){}
 var sel=document.getElementById('voiceSel'),synth=window.speechSynthesis;
 if(!sel||!synth)return;
 var note=document.getElementById('gsurl-note');
 if(!note){var host=sel.closest('.in')||sel.parentNode;note=document.createElement('span');note.id='gsurl-note';note.className='gsurl-note';note.setAttribute('aria-live','polite');host.appendChild(note);}
 var stop=document.getElementById('stopBtn');
 if(synth.speaking&&stop)stop.click();
 var want=(l||'en').split('-')[0];
 var voices=synth.getVoices();
 if(!voices.length){note.textContent='';return;}
 var exact=voices.filter(function(v){return v.lang&&v.lang.toLowerCase().replace('_','-')===l})[0];
 var match=exact||voices.filter(function(v){return v.lang&&v.lang.toLowerCase().split(/[-_]/)[0]===want})[0];
 if(match){
  sel.value=match.voiceURI; sel.dispatchEvent(new Event('change',{bubbles:true}));
  note.textContent=l?('Voice switched to '+match.name+' for the translated page.'):'';
 }else{
  var NAMES={es:'Spanish',fr:'French',pt:'Portuguese',de:'German',it:'Italian',zh:'Chinese',ja:'Japanese',ko:'Korean',ar:'Arabic',hi:'Hindi',ru:'Russian',uk:'Ukrainian',vi:'Vietnamese',tl:'Tagalog',fil:'Filipino',pl:'Polish',tr:'Turkish',fa:'Persian',ur:'Urdu',bn:'Bengali',sw:'Swahili',ht:'Haitian Creole',so:'Somali',am:'Amharic'};
  var name=NAMES[want]||want; try{var dn=new Intl.DisplayNames(['en'],{type:'language'}).of(want); if(dn&&dn.toLowerCase()!==want)name=dn;}catch(e){}
  note.textContent='This device has no '+name+' voice, so Listen cannot read the translation aloud. You can still read it.';
 }
}
function watch(){
 new MutationObserver(function(){syncVoice()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang','class']});
 if(window.speechSynthesis)window.speechSynthesis.addEventListener&&window.speechSynthesis.addEventListener('voiceschanged',function(){setTimeout(function(){if(pageLang()){lastLang='\u0000';syncVoice();}},60);});
}

function findRow(cb){var n=0;(function t(){var row=document.querySelector('nav.gn .gn-bot .wr');if(row||n++>=60){cb(row)}else{setTimeout(t,100)}})();}
/* MOVE ONE - the offer, not the name */
function relabelNav(){
 var tries=0;
 (function t(){
  var a=document.querySelector('nav.gn .gen');
  if(a){
   var sp=a.querySelector('span');
   if(sp&&/^\s*GENO\s*$/i.test(sp.textContent)){sp.textContent='Ask GENO';}
   a.setAttribute('title','Ask a question out loud, in your own language \u2014 free');
   a.setAttribute('aria-label','Ask GENO a question out loud, in your own language');
   return;
  }
  if(tries++<60)setTimeout(t,120);
 })();
}
function readerInvite(){
 var tries=0;
 (function t(){
  var player=document.querySelector('#gsubar .player, .player #playBtn');
  var host=document.querySelector('#gsubar .wrap')||document.querySelector('#gsubar');
  if(player&&host&&!document.getElementById('gsu-ask-line')){
   var st=document.createElement('style');
   st.textContent='#gsu-ask-line{margin:18px 0 0;padding:14px 16px;border:1px solid rgba(201,168,76,.42);background:rgba(201,168,76,.06);font:15px/1.5 Georgia,serif;color:#e8e2d4;border-radius:4px}#gsu-ask-line b{color:#e7c766}#gsu-ask-line button{margin-left:8px;background:#c8a44d;color:#0b0b0b;border:none;border-radius:999px;padding:7px 14px;font:700 12px/1 Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;cursor:pointer}#gsu-ask-line button:hover{background:#e0c063}';
   document.head.appendChild(st);
   var p=document.createElement('p');
   p.id='gsu-ask-line';
   p.innerHTML='<b>Stuck on a paragraph?</b> Ask about it out loud, in your own language, and a tutor answers. Free, no account. <button type="button">Ask out loud</button>';
   p.querySelector('button').addEventListener('click',function(){document.dispatchEvent(new CustomEvent('geno:open'));});
   var reader=document.getElementById('reader');
   if(reader&&reader.parentNode){reader.parentNode.insertBefore(p,reader);}else{host.appendChild(p);}
   return;
  }
  if(tries++<60)setTimeout(t,150);
 })();
}
function start(){watch();findRow(build);relabelNav();readerInvite();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

}catch(e){try{console.error('GSU site bundle part 01.js',e)}catch(_){}}
/* ---- part 02.js ---- */
try{
/* GSU BOOK RAILS v1.1.0 · Oct 26 2026 · site-wide, loaded from the Site Footer custom code.
   v1.1.0: NO STORE LINKS. Each book opens its own page on globalsovereignuniversity.org (where the Buy from GSU
   button lives): Fractured Words -> /fractured-words, Every Way We Speak -> /books/every-way-we-speak. Same tab.
   The class name is now gsbr (was gsr): AMAZON OFF 1.0.0 hides the old gsr rails because they pointed to the old store.
   These do not, so they show again. Rollback: point the footer back at gsu-book-rails-1.0.2.js.
   Puts two founder's books in the empty margins beside the content on wide screens:
   LEFT  Fractured Words, Fractured Worlds   RIGHT Every Way We Speak
   HOW IT DECIDES: it never assumes a width. As the reader scrolls it measures the real content beside the rail
   at that moment and shows a rail only while that side has room. Each side is judged separately.
   It hides itself near the footer, on print, on exam pages, and on each book's own pages.
   It waits until the reader has scrolled a little. A one-line hook rotates slowly (not under prefers-reduced-motion).
   A close button hides both rails for the rest of the visit (sessionStorage only). No tracking. */
(function(){
 if(window.__gsuRails)return;window.__gsuRails=1;
 var W=176,GAP=22,MINW=1280,MINH=700;
 var P=location.pathname.replace(/\/+$/,'')||'/';
 if(/(^|-)exam(\b|$)|\/exam/.test(P)||/[?&]norails/.test(location.search))return;
 try{if(sessionStorage.getItem('gsuRailsOff'))return}catch(e){}
 var BOOKS=[
  {side:'left',id:'fw',skip:/^\/(fractured-words|two-ways-to-read)$/,
   cover:'https://cdn.prod.website-files.com/690a4028667a2e2c27b665d0/6ab89052b1dfa034eb74f67d_fw-cover.webp',
   title:'Fractured Words, Fractured Worlds',sub:'What Screens Do to the Reading Brain and to Empathy',
   hooks:['Scrolling is not reading.','Screens are changing how we read, and how we feel for one another.','What is happening to the reading brain, and what you can do about it.'],
   href:'/fractured-words',cta:'See the book'},
  {side:'right',id:'ew',skip:/^\/(every-way-we-speak|books\/every-way-we-speak|every-way-class|every-way-\d+|language-lab)$/,
   cover:'https://cdn.prod.website-files.com/690a4029667a2e2c27b6667a/6ab4dc0b895bccab590d4bc7_6ab4dbb06efa79fcda09a5ad_every-way-we-speak-cover.webp',
   title:'Every Way We Speak',sub:'Four Doors. One Language. Endless Connection.',
   hooks:['Words are only one of ten channels.','Tone, face, space, time, silence: every one of them speaks.','Four doors to being understood, in any language.'],
   href:'/books/every-way-we-speak',cta:'See the book'}
 ].filter(function(b){return !b.skip.test(P)});
 if(!BOOKS.length)return;
 var css='.gsbr{position:fixed;top:50%;width:'+W+'px;z-index:40;box-sizing:border-box;padding:14px 14px 12px;background:rgba(10,10,14,.92);border:1px solid rgba(201,168,76,.45);color:#F5F1E8;font-family:Georgia,"Times New Roman",serif;text-align:center;opacity:0;visibility:hidden;transform:translateY(-50%) translateX(var(--gsbr-x));transition:opacity .5s ease,transform .5s ease,visibility 0s linear .5s;box-shadow:0 10px 30px rgba(0,0,0,.45)}'
  +'.gsbr.on{opacity:1;visibility:visible;transform:translateY(-50%);transition:opacity .5s ease,transform .5s ease,visibility 0s}'
  +'.gsbr.left{left:'+GAP+'px;--gsbr-x:-14px}.gsbr.right{right:'+GAP+'px;--gsbr-x:14px}'
  +'.gsbr .k{font:700 9.5px/1.3 Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#C9A84C;margin:0 0 9px}'
  +'.gsbr a.c{display:block;text-decoration:none;color:inherit}'
  +'.gsbr img{display:block;width:124px;height:auto;margin:0 auto 10px;border:1px solid rgba(201,168,76,.35);transition:transform .35s ease;transform:rotate(-2deg)}'
  +'.gsbr.right img{transform:rotate(2deg)}.gsbr a.c:hover img,.gsbr a.c:focus img{transform:rotate(0) scale(1.04)}'
  +'.gsbr .t{font-size:14.5px;line-height:1.25;margin:0 0 4px}.gsbr .s{font-size:11.5px;line-height:1.35;color:rgba(245,241,232,.6);margin:0 0 9px}'
  +'.gsbr .h{font-style:italic;font-size:13px;line-height:1.4;min-height:3.9em;margin:0 0 10px;color:#F5F1E8;transition:opacity .4s ease}'
  +'.gsbr a{text-decoration:none!important}.gsbr a.c,.gsbr a.c:hover{color:#F5F1E8!important}.gsbr a.b,.gsbr a.b:hover{color:#000!important}'
  +'.gsbr .b{display:inline-block;font:700 10.5px/1 Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;padding:9px 11px;background:#C9A84C;color:#000}'
  +'.gsbr .f{font:10px/1.35 Arial,sans-serif;color:rgba(245,241,232,.38);margin:8px 0 0}'
  +'.gsbr .x{position:absolute;top:3px;right:5px;background:none;border:0;color:rgba(245,241,232,.45);font:16px/1 Arial,sans-serif;cursor:pointer;padding:4px}.gsbr .x:hover{color:#C9A84C}'
  +'@media print{.gsbr{display:none!important}}'
  +'@media (prefers-reduced-motion:reduce){.gsbr,.gsbr img,.gsbr .h{transition:none!important}}';
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 var rails=BOOKS.map(function(b){var el=document.createElement('aside');el.className='gsbr '+b.side;el.setAttribute('aria-label','Book from GSU\u2019s founder: '+b.title);
  var tgt='';
  el.innerHTML='<button class="x" type="button" aria-label="Hide these book notes">\u00d7</button><p class="k">From our founder</p><a class="c" href="'+b.href+'"'+tgt+'><img src="'+b.cover+'" alt="'+esc(b.title)+', book cover" width="124" height="186" loading="lazy"><p class="t">'+esc(b.title)+'</p><p class="s">'+esc(b.sub)+'</p></a><p class="h" aria-live="off">'+esc(b.hooks[0])+'</p><a class="b" href="'+b.href+'"'+tgt+'>'+b.cta+'</a>'+'<p class="f">Book sales fund GSU.</p>';
  el.__b=b;el.__i=0;document.body.appendChild(el);
  el.querySelector('.x').onclick=function(){try{sessionStorage.setItem('gsuRailsOff','1')}catch(e){}rails.forEach(function(r){r.remove()});off=true};
  return el});
 var off=false;
 /* measure: extremes of real content, ignoring nav, footer, fixed layers, our rails and full-bleed boxes */
 var SEL='h1,h2,h3,h4,p,li,img,figure,table,pre,blockquote,button,input,select,textarea,svg,canvas,iframe,video,label,.w-embed>div';
 function isChrome(n){for(;n&&n!==document.body;n=n.parentElement){if(n.classList&&n.classList.contains('gsbr'))return true;var t=n.tagName;if(t==='NAV'||t==='HEADER'||t==='FOOTER')return true;var c=(n.className&&n.className.baseVal!==undefined)?n.className.baseVal:(n.className||'');if(/(^|\s)(w-nav|gn-|gsu-nav|navbar|site-footer|footer)/i.test(c))return true;var cs=getComputedStyle(n);if(cs.position==='fixed'||cs.position==='sticky')return true}return false}
 function extents(top,bot){var vw=document.documentElement.clientWidth,L=vw,R=0,els=document.querySelectorAll(SEL),n=0;if(top==null){top=-1e9;bot=1e9}
  for(var i=0;i<els.length;i++){var e=els[i],r=e.getBoundingClientRect();if(r.width<2||r.height<2)continue;if(r.width>vw*0.92)continue;if(r.right<0||r.left>vw)continue;if(r.bottom<top||r.top>bot)continue;
   var cs=getComputedStyle(e);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity===0)continue;if(isChrome(e))continue;
   if(r.left<L)L=r.left;if(r.right>R)R=r.right;n++}
  return{L:L,R:R,vw:vw,n:n}}
 var room={left:false,right:false};
 /* the rail is fixed, so the only content that matters is what is beside it RIGHT NOW: the band the rail occupies,
    plus a margin so it fades before anything reaches it. Re-judged as the reader scrolls. */
 function measure(){var vw=document.documentElement.clientWidth,vh=innerHeight;
  if(vw<MINW||vh<MINH){room.left=room.right=false;return}
  var h=0;rails.forEach(function(r){h=Math.max(h,r.offsetHeight)});h=h||340;
  var top=vh/2-h/2-90,bot=vh/2+h/2+90,x=extents(top,bot),need=W+GAP*2;
  if(!x.n){room.left=room.right=true;return}
  room.left=x.L>=need;room.right=(x.vw-x.R)>=need}
 function footerNear(){var f=document.querySelector('footer,[class*="site-footer"],[class*="footer"]'),vh=innerHeight;
  if(f){var r=f.getBoundingClientRect();if(r.height>40&&r.top<vh-20)return true}
  var d=document.documentElement;return d.scrollHeight-(scrollY+vh)<120}
 function sync(){if(off)return;var engaged=scrollY>Math.min(360,innerHeight*.4),hide=footerNear();
  rails.forEach(function(r){var ok=room[r.__b.side]&&engaged&&!hide;r.classList.toggle('on',ok);r.setAttribute('aria-hidden',ok?'false':'true')})}
 var busy=false;function onScroll(){if(busy)return;busy=true;setTimeout(function(){busy=false;measure();sync()},140)}
 var t;function remeasure(){clearTimeout(t);t=setTimeout(function(){measure();sync()},180)}
 addEventListener('resize',remeasure,{passive:true});addEventListener('scroll',onScroll,{passive:true});addEventListener('load',remeasure);
 setTimeout(remeasure,1200);setTimeout(remeasure,4000);
 if(window.ResizeObserver){try{new ResizeObserver(remeasure).observe(document.body)}catch(e){}}
 remeasure();
 if(!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))setInterval(function(){if(off||document.hidden)return;
  rails.forEach(function(r){if(!r.classList.contains('on'))return;var h=r.querySelector('.h'),b=r.__b;r.__i=(r.__i+1)%b.hooks.length;h.style.opacity=0;setTimeout(function(){h.textContent=b.hooks[r.__i];h.style.opacity=1},400)})},11000);
 window.GSU_RAILS={measure:measure,room:room,extents:extents,rails:rails,BOOKS:BOOKS,sync:sync};
})();

}catch(e){try{console.error('GSU site bundle part 02.js',e)}catch(_){}}
/* ---- part 03.js ---- */
try{
/* GSU AMAZON OFF v1.6.0 · Dec 17 2026 · site-wide, loaded from the site footer code (bundle 1.0.2).
   v1.6.0, Dec 17 2026 (Claude, the Chancellor's single chat): INGRAM list = /books pages whose paperback is sold by GSU through an
     IngramSpark Share & Sell link (Store Buttons 1.20.0 draws that button). On those pages MINE is null, so this script adds no
     Amazon title/cover link and no Amazon paperback button, and a link to the book's own Amazon paperback is removed
     (unwrapped if it holds a picture or heading or sits in a sentence). The Chancellor's Dec 17 ruling: one paperback path per
     title. Generated list; table of record: data/gsu-paperback-links.json on the read site. No other change. Rollback: v1.5.0 (bundle 1.0.1).
   v1.5.0, Nov 29 2026 (Reading Claude): 15 more paperbacks ALLOWED and 18 /books pages given their book, read from the Chancellor's three
     saved Amazon search pages of Nov 29, 11:18 PM (each line bylined Gene A Constant, ID from the page's own product link). Newly allowed:
     B0HRV18QVY, B0HS37Y81V, B0HS5QZ9KP, B0HS9BJVQ8, B0HSHJ1T73, B0HS7CXZFW, B0HSGBQ69T, B0HSSQK8MT, B0HSGLP8DJ, B0HSM57LWL, B0HST9DCNV, B0HSHPWZP1, B0HSSHS6PG, B0HS8ZHBDT, B0HRQNRRN3. 50 Essential Tools to Think for Yourself (B0HS8ZHBDT) and 50 Ways to Master the Digital Age (B0HRQNRRN3) are allowed but have no
     GSU page yet. Store Buttons 1.19.0 adds the priced buttons on the same pages. No other change. Rollback: v1.4.0 asset 6b0920e5eb7d88a0d0ac5d23
     sha384-BAP4g3gBA44Qpkntw1002JD9qQuU+I38+9SR7pS349sTXY2ZzfBcFhR9LYXVM6gQ
   v1.4.0, Nov 26 2026: The Reading Climb paperback B0HST9S6G4 ALLOWED and given its page (/books/the-reading-climb), read from the Chancellor's Amazon search page of Nov 24. No other change. Rollback: 6af8821a8231f3a47fa135f2_gsu-amazon-off-1.3.0.js sha384-7Yn1utoejMm3LiGNPF10hFjOlDSrfFIwL4jMymSBA5sR6HHbq8pKJxRQeY40tKeY
   v1.3.0, Chancellor's Amazon search page Nov 14 2026 (7:27 AM): four more paperbacks ALLOWED and given their page:
     28 Ways to Learn to Read B0HRHX3NQP (/books/28-ways-to-learn-to-read), 50 Ways to Learn a Trade B0HRHXQCJX
     (/books/50-ways-to-learn-a-trade), 50 Ways to Learn Math B0HRHZ58YL (/books/50-ways-to-learn-math), 60 Resources to
     Create or Grow Your Business B0HRMVK4F7 (/books/60-resources-to-create-or-grow-your-business, page to come). The Broken
     Mirror B0HR9Q6VH2 gets its page (/books/the-broken-mirror); Desirable Difficulty gets /books/desirable-difficulty.
     Rollback: 6af4ce45717f0cae582ce204_gsu-amazon-off-1.2.0.js sha384-U+rc3IQfqtR5Bl5dNGqY5VT3KYggXltkFls/9TQn/l98ADoJ5Gd1LGbZbjKqT2Mh
   v1.0.0 (Oct 22 2026) turned Amazon off on GSU after the KDP account was terminated.
   v1.2.0, Chancellor's word Nov 11 2026: Desirable Difficulty B0HR9Z1J48 (no GSU page yet) and Surprise Is Constant B0HRB1N558 (/books/surprise-is-constant) added.
   v1.1.0, Chancellor's ruling Nov 11 2026: the 26 paperbacks below (sold on Amazon) are ALLOWED.
     - A link to one of these paperbacks (amazon.com/dp/{ID}) is kept.
     - On that book's own GSU page, the book's TITLE and COVER link to its Amazon sales page,
       and a "Buy the paperback on Amazon" button is added beside the GSU store button.
     - Every other Amazon link is handled exactly as in v1.0.0 (removed or unwrapped).
   Never links IngramSpark. No tracking, nothing transmitted. */
(function(){
 if(window.__gsuAmazonOff)return;window.__gsuAmazonOff=1;
 var AMZ=/(^|\.)amazon\.[a-z.]+$|(^|\.)amzn\.(to|com)$|(^|\.)a\.co$/i;
 var ALLOW=["B0HQNKVM2J", "B0HQBLMVLL", "B0HPDY36JY", "B0HPQR3Y88", "B0HQG65VZ9", "B0HQGK63VJ", "B0HPF7PR7F", "B0HPF4PK1Q", "B0HQBQMSYS", "B0HQKCYDCZ", "B0HPFCKGP6", "B0HPPWZHNY", "B0HQVYYPCR", "B0HQB8CX99", "B0HPPX2MC2", "B0HPQ1DXZY", "B0HPPZLH9S", "B0HQ643DMZ", "B0HPSR63XD", "B0HPFFMDGF", "B0HPSHM6W5", "B0HPF5MGC2", "B0HP7GV97M", "B0HPDY8XJG", "B0HPDQN45F", "B0HR9Q6VH2", "B0HR9Z1J48", "B0HRB1N558", "B0HRHX3NQP", "B0HRHXQCJX", "B0HRHZ58YL", "B0HRMVK4F7", "B0HST9S6G4", "B0HRV18QVY", "B0HS37Y81V", "B0HS5QZ9KP", "B0HS9BJVQ8", "B0HSHJ1T73", "B0HS7CXZFW", "B0HSGBQ69T", "B0HSSQK8MT", "B0HSGLP8DJ", "B0HSM57LWL", "B0HST9DCNV", "B0HSHPWZP1", "B0HSSHS6PG", "B0HS8ZHBDT", "B0HRQNRRN3"];
 var PAGES={"/books/the-reading-climb": "B0HST9S6G4", "/books/surprise-is-constant": "B0HRB1N558", "/books/the-broken-mirror": "B0HR9Q6VH2", "/books/desirable-difficulty": "B0HR9Z1J48", "/books/28-ways-to-learn-to-read": "B0HRHX3NQP", "/books/50-ways-to-learn-a-trade": "B0HRHXQCJX", "/books/50-ways-to-learn-math": "B0HRHZ58YL", "/books/60-resources-to-create-or-grow-your-business": "B0HRMVK4F7", "/books/read-the-room": "B0HQNKVM2J", "/books/math-as-a-language": "B0HQBLMVLL", "/books/basic-appliance-repair": "B0HPDY36JY", "/books/word-of-mouth": "B0HPQR3Y88", "/books/the-privacy-blueprint": "B0HQG65VZ9", "/books/the-ultimate-guide-to-understanding-blueprints": "B0HQGK63VJ", "/books/carpentry-without-the-crew": "B0HPF7PR7F", "/books/every-way-we-speak": "B0HPF4PK1Q", "/books/dynamic-stability": "B0HQBQMSYS", "/books/from-risk-to-reward": "B0HQKCYDCZ", "/books/trades-geometry": "B0HPFCKGP6", "/books/residential-framing": "B0HPPWZHNY", "/books/catastrophizing-book": "B0HQVYYPCR", "/books/igniting-change": "B0HQB8CX99", "/books/the-unschooling-high-school-handbook": "B0HPPX2MC2", "/books/basics-of-home-wiring": "B0HPQ1DXZY", "/books/anxiety-and-fear": "B0HPPZLH9S", "/books/the-forensic-equalizer": "B0HQ643DMZ", "/books/solar-photovoltaic-pv-installers": "B0HPSR63XD", "/books/predatory-human-behavior": "B0HPFFMDGF", "/books/creating-tomorrows-opportunities": "B0HPSHM6W5", "/books/the-ceiling-tile-installers-blueprint": "B0HPF5MGC2", "/books/tpm-education-and-training": "B0HP7GV97M", "/books/modern-total-productive-maintenance-tpm": "B0HPDY8XJG", "/fractured-words": "B0HPDQN45F", "/books/50-ways-to-master-human-communication": "B0HRV18QVY", "/books/ai-tpm-a-profound-paradox": "B0HS37Y81V", "/books/asymmetrical-local-marketing": "B0HS5QZ9KP", "/books/critical-thinking-for-kids": "B0HS9BJVQ8", "/books/iso-9000-quality-management": "B0HSHJ1T73", "/books/total-productive-maintenance-book-7": "B0HSHJ1T73", "/books/risk-based-manufacturing": "B0HS7CXZFW", "/books/risk-based-thinking-rbt": "B0HS7CXZFW", "/books/she-tpm": "B0HSGBQ69T", "/books/safety-health-and-environment-she-tpm": "B0HSGBQ69T", "/books/tpm-2-0": "B0HSSQK8MT", "/books/knowledge-workers-tpm": "B0HSGLP8DJ", "/books/office-tpm-total-productive-maintenance": "B0HSGLP8DJ", "/books/the-stonemasons-discipline": "B0HSM57LWL", "/books/thought-soup": "B0HST9DCNV", "/books/tqmain-duo-core-model": "B0HSHPWZP1", "/books/total-productive-maintenance": "B0HSHPWZP1", "/books/translating-the-divide": "B0HSSHS6PG"};
 var INGRAM={'/books/hvac-apprentices-field-guide':1,'/books/principles-of-professional-plumbing':1,'/books/trades-business-math':1,'/books/job-site-math':1,'/books/trades-algebra':1,'/books/50-ways-to-learn-a-trade':1,'/books/the-stonemasons-discipline':1,'/books/solar-photovoltaic-pv-installers':1,'/books/basics-of-home-wiring':1,'/books/carpentry-without-the-crew':1,'/books/trades-geometry':1,'/books/the-ceiling-tile-installers-blueprint':1,'/books/the-ultimate-guide-to-understanding-blueprints':1,'/books/basic-appliance-repair':1};
 var P=location.pathname.replace(/\/+$/,'')||'/';
 var BOOKPAGE=P.indexOf('/books/')===0;
 var OWNAMZ=INGRAM[P]?(PAGES[P]||null):null; /* 1.6.0: this page's Amazon paperback, to be removed, when GSU sells the paperback itself */
 var MINE=INGRAM[P]?null:(PAGES[P]||null);
 function dp(id){return 'https://www.amazon.com/dp/'+id}
 function css(){if(document.getElementById('gsu-amz-off-css'))return;var h=document.head||document.documentElement;if(!h)return;
  var st=document.createElement('style');st.id='gsu-amz-off-css';
  st.textContent='.gsr{display:none!important}a.gsu-free-read{text-decoration:none}'+
   'a.gsu-amz-title,a.gsu-amz-title:hover{color:inherit;text-decoration:none}a.gsu-amz-cover{display:inline-block;cursor:pointer}'+
   'a.gsu-amz-buy{display:inline-block;margin:10px 10px 0 0;padding:12px 22px;border-radius:8px;background:#000;color:#f4cf6b;border:2px solid #d4a63a;font-weight:700;text-decoration:none;font-family:inherit;line-height:1.2}'+
   'a.gsu-amz-buy:hover{background:#d4a63a;color:#000}';h.appendChild(st)}
 function amzId(a){try{var u=new URL(a.getAttribute('href'),location.href);if(!AMZ.test(u.hostname))return null;
   var m=u.pathname.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/i);return m?m[1].toUpperCase():''}catch(e){return null}}
 function isAmz(a){try{var u=new URL(a.getAttribute('href'),location.href);return AMZ.test(u.hostname)&&!/\/images\//.test(u.pathname)}catch(e){return false}}
 function readerLink(){
  var as=document.querySelectorAll('a[href*="read.globalsovereignuniversity.org"]');
  for(var i=0;i<as.length;i++){var h=as[i].getAttribute('href');
   if(/grade-level-check|reading-room|barter|fluency-game|climb/i.test(h))continue;
   if(/\.html/.test(h))return h}
  return null}
 function unwrap(a){var p=a.parentNode;if(!p)return;while(a.firstChild)p.insertBefore(a.firstChild,a);p.removeChild(a)}
 function inSentence(a){var p=a.parentElement;if(!p)return false;
  var t=(p.textContent||'').trim(),own=(a.textContent||'').trim();
  return /^(P|LI|SPAN|EM|STRONG|TD|DD|BLOCKQUOTE)$/.test(p.tagName)&&t.length>own.length+25}
 var swapped=false;
 function fix(a){
  var hv=a.getAttribute('href');if(!hv||a.__gsuAmz===hv||!isAmz(a))return;
  var id=amzId(a);
  if(OWNAMZ&&id===OWNAMZ){var bg=a.querySelector('img,picture,svg,h1,h2,h3,h4,p,div');if(bg||inSentence(a)){unwrap(a);return}a.parentNode&&a.parentNode.removeChild(a);return}
  if(id&&ALLOW.indexOf(id)>-1){a.setAttribute('href',dp(id));a.setAttribute('target','_blank');a.setAttribute('rel','noopener');a.__gsuAmz=a.getAttribute('href');return}
  if(MINE&&!/\/(dp|gp\/product)\//.test(a.getAttribute('href'))&&/9798|paperback/i.test(a.getAttribute('href')+a.textContent)){
   a.setAttribute('href',dp(MINE));a.setAttribute('target','_blank');a.setAttribute('rel','noopener');a.__gsuAmz=a.getAttribute('href');return}
  var big=a.querySelector('img,picture,svg,h1,h2,h3,h4,p,div');
  if(big){unwrap(a);return}
  if(inSentence(a)){unwrap(a);return}
  if(BOOKPAGE&&!swapped){var r=readerLink();
   if(r){swapped=true;a.setAttribute('href',r);a.removeAttribute('target');a.setAttribute('rel','noopener');
    a.classList.add('gsu-free-read');a.textContent='Read it free here';return}}
  a.parentNode&&a.parentNode.removeChild(a)}
 function link(el,cls,label){var a=document.createElement('a');a.href=dp(MINE);a.target='_blank';a.rel='noopener';a.className=cls;
  a.setAttribute('aria-label',label);a.__gsuAmz=dp(MINE);el.parentNode.insertBefore(a,el);a.appendChild(el);return a}
 function decorate(){
  if(!MINE||document.querySelector('a.gsu-amz-buy'))return;
  var label='Buy the paperback on Amazon';
  var h1=document.querySelector('h1.bt-book-title')||document.querySelector('h1');
  var cov=document.querySelector('img.bt-cover-img');
  if(h1&&!h1.closest('a'))link(h1,'gsu-amz-title',label);
  if(cov&&!cov.closest('a'))link(cov,'gsu-amz-cover',label);
  var b=document.createElement('a');b.href=dp(MINE);b.target='_blank';b.rel='noopener';b.className='gsu-amz-buy';b.textContent=label;b.__gsuAmz=dp(MINE);
  var own=[].some.call(document.querySelectorAll('a[href="'+dp(MINE)+'"]'),function(x){return !/gsu-amz-(title|cover)/.test(x.className)&&x.offsetParent});
  if(own)return;
  var store=document.querySelector('a.gsu-store-btn');
  if(store&&store.parentNode){store.parentNode.insertBefore(b,store.nextSibling)}
  else{var t=(h1&&h1.closest('a'))||h1;if(t&&t.parentNode)t.parentNode.insertBefore(b,t.nextSibling)}}
 function run(root){css();if(!document.body)return;var as=(root||document).querySelectorAll?(root||document).querySelectorAll('a[href]'):[];
  for(var i=0;i<as.length;i++)fix(as[i]);decorate();dedupe()}
 function dedupe(){if(!MINE)return;var mine=document.querySelector('a.gsu-amz-buy');if(!mine)return;
  var other=[].some.call(document.querySelectorAll('a[href="'+dp(MINE)+'"]'),function(x){return x!==mine&&!/gsu-amz-(title|cover|buy)/.test(x.className)&&x.offsetParent});
  if(other)mine.parentNode.removeChild(mine)}
 var q=0;function sch(){if(q)return;q=1;setTimeout(function(){q=0;run(document)},60)}
 function watch(){if(window.MutationObserver&&document.documentElement){new MutationObserver(sch).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['href']})}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){watch();run(document)});else{watch();run(document)}
 addEventListener('load',function(){run(document);setTimeout(function(){run(document)},1500)});
 window.GSU_AMAZON_OFF={version:'1.6.0',run:run};
})();

}catch(e){try{console.error('GSU site bundle part 03.js',e)}catch(_){}}
/* ---- part 04.js ---- */
try{
/* GSU LINK MEND 1.0.0 · Oct 25 2026 · site-wide, loaded from the Site Footer custom code.
   WHY: the Oct 25 full-site link check found 64 dead links that visitors can click (56 to GSU
   pages that do not exist, 8 to outside pages that are gone). They sit inside the page code of
   about 40 pages. This script mends them in the visitor's browser on every page, including
   links that carousels add later, until each page's own code is cleaned.
   WHAT IT DOES: a dead link with a clear live replacement is pointed at that page; a dead link
   with no true replacement keeps its words but stops being a link, so nobody lands on a
   "Page Not Found". Amazon links are left to GSU AMAZON OFF, which already handles them.
   No tracking, nothing transmitted. TO UNDO: delete the LINK MEND block from the footer code. */
(function(){
 if(window.__gsuLinkMend)return;window.__gsuLinkMend=1;
 var GSU=/^https?:\/\/(www\.)?globalsovereignuniversity\.org/i;
 /* dead GSU path -> live replacement ('' = no true replacement: keep the words, drop the link) */
 var MOVE={
  '/books':'/library','/civicification':'/civics','/scientification':'/science',
  '/trades-technical-hub':'/tradification','/trades':'/tradification',
  '/donate':'/quid-pro-quo','/about-gsu':'/about','/privacy':'/about','/terms':'/about','/accessibility':'/about',
  '/meet-geno':'/geno','/free-posters':'/posters','/financification_hub.html':'/financification',
  '/the-science-of-reading':'/post/what-is-the-science-of-reading',
  '/deep-research/dr-132-reading-helix':'/post/no-one-reads-alone-the-reading-helix-framework',
  '/deep-research/capability-gap':'/deep-research','/deep-research/money-before-middle-school':'/deep-research',
  '/cross-figures-game':'/bookgames/cross-figures','/which-animal':'/bookgames/which-animal-are-you',
  '/critical-thinking-kids-bookgame':'/bookgames/critical-thinking-kids-bookgame',
  '/40-percent-off':'','/50-percent-sale-math-trick':'','/a-bank-teller-made-a-small-mistake':'',
  '/be-there-in-20-minutes':'','/split-the-bill-like-a-pro':'','/the-check-is-on-the-table':'',
  '/the-grocery-store-is-lying':'','/the-lemonade-stand-that-made-50-dollars':'',
  '/the-money-question-you-ask-every-single-day':'','/the-walk-of-shame-back-to-aisle-7':'',
  '/where-did-my-money-go':'','/your-boss-knows-this-formula-do-you':'',
  '/architecture-of-decisiveness':'','/architecture-of-moral-display':'',
  '/cognitive-sovereignty-synthetic-intimacy':'','/learned-helplessness-neurobiology':'',
  '/misinformation-ecosystem':'','/blog/why-i-gave-away-my-most-personal-book':'',
  '/bookgames/debate-helix-trial':'','/bookgames/map-skills':'','/bookgames/root-raider':'',
  '/bookgames/syllable-slayer':'','/focus-zone':'','/time-ninja':'','/gsu-curriculum-map':'',
  '/hashtags-quest':'','/logic-puzzles':'','/number-cross-puzzles':'','/plumber-simulator':'',
  '/reading-the-room':'','/skill-roi-calculator':''
 };
 /* dead outside addresses (matched by start of the address) */
 var OUT=[
  ['https://geneconstant36-blip.github.io/gsu-assets/gsu-bookstore.html','https://constantgene.gumroad.com'],
  ['https://www.gofundme.com/f/turn-wisdom-into-a-legacy','/quid-pro-quo'],
  ['https://read.globalsovereignuniversity.org/civic-literacy-for-kids-comprehension.html',''],
  ['https://read.globalsovereignuniversity.org/the-civic-workshop-comprehension.html',''],
  ['https://read.globalsovereignuniversity.org/irreality/chapter-1.html',''],
  ['https://apps.irs.gov/app/understandingTaxes/',''],
  ['https://www.cisa.gov/topics/cybersecurity-best-practices/cybersecurity-resources-small-businesses',''],
  ['https://www.shopify.com/learn',''],['https://www.sciepublish.com/article/pii/572',''],
  ['https://civilizationbuilders.net',''],['about:blank',''],['https://about:blank','']
 ];
 function target(h){
  if(!h)return null;
  for(var i=0;i<OUT.length;i++)if(h.indexOf(OUT[i][0])===0)return OUT[i][1];
  var p=h;
  if(!/^[a-z]+:/i.test(p)&&p.charAt(0)!=='/'&&p.charAt(0)!=='#'){try{p=new URL(p,location.href).href}catch(e){return null}}
  if(GSU.test(p))p=p.replace(GSU,'');
  else if(p.charAt(0)!=='/')return null;
  p=p.split('#')[0].split('?')[0].replace(/\/+$/,'')||'/';
  return Object.prototype.hasOwnProperty.call(MOVE,p)?MOVE[p]:null;
 }
 function unwrap(a){
  var s=document.createElement('span');
  if(a.className)s.className=a.className;
  var st=a.getAttribute('style');if(st)s.setAttribute('style',st);
  while(a.firstChild)s.appendChild(a.firstChild);
  a.parentNode.replaceChild(s,a);
 }
 function mend(){
  var a=document.querySelectorAll('a[href]');
  for(var i=0;i<a.length;i++){
   var t=target(a[i].getAttribute('href'));
   if(t===null)continue;
   if(t)a[i].setAttribute('href',t);else unwrap(a[i]);
  }
 }
 mend();
 var q=0;function sch(){if(q)return;q=1;(window.requestAnimationFrame||setTimeout)(function(){q=0;mend()})}
 if(window.MutationObserver)new MutationObserver(sch).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['href']});
 document.addEventListener('DOMContentLoaded',mend);
})();

}catch(e){try{console.error('GSU site bundle part 04.js',e)}catch(_){}}
/* ---- part 05.js ---- */
try{
/* GSU Read-Along 1.0.1 - Oct 31 2026 - Global Sovereign University
   1.0.1 FIX: most Listen players queue every sentence at once. 1.0.0 only honoured the LAST queued
   sentence, so the lighting worked on one-sentence players but not on book pages, lessons or readers.
   Each sentence now lights when it actually starts; a Stop/cancel still clears everything.
   Lights up each word as the page's Listen button reads it aloud, so a reader can follow along.
   Works with every existing GSU Listen player without changing them: it watches what the browser
   is asked to speak, finds that sentence on the page, shades the sentence, and lights the word.
   - Uses the browser's CSS Highlight API, so the page text is never rewritten or moved.
   - Some voices (often the online "Google" voices in Chrome) do not report word timing. With those,
     the sentence being read is shaded instead of the single word.
   - Nothing is sent anywhere. To turn it off on a device: localStorage 'gsu-ra-off' = '1'.
   Loaded from the site footer code (site scripts are at Webflow's 15-script limit). */
(function(){
 'use strict';
 var S=window.speechSynthesis;
 if(!S||typeof S.speak!=='function'||S.__gsuRA)return;
 S.__gsuRA=true;
 var HL=!!(window.CSS&&CSS.highlights&&window.Highlight);
 function off(){try{return localStorage.getItem('gsu-ra-off')==='1'}catch(e){return false}}
 if(HL){
  var st=document.createElement('style');st.id='gsu-ra-css';
  st.textContent='::highlight(gsu-ra-line){background-color:rgba(242,193,78,.24)}'+
   '::highlight(gsu-ra-word){background-color:#F2C14E;color:#000}';
  (document.head||document.documentElement).appendChild(st);
 }
 function clear(which){if(!HL)return;if(!which||which==='w')CSS.highlights.delete('gsu-ra-word');if(!which||which==='l')CSS.highlights.delete('gsu-ra-line');}
 /* normalized text of an element, with a map back to (text node, offset) */
 function build(el){
  var out='',map=[],w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
   var p=n.parentNode;while(p&&p!==el){if(/^(SCRIPT|STYLE|NOSCRIPT|BUTTON|SELECT)$/.test(p.nodeName))return NodeFilter.FILTER_REJECT;p=p.parentNode}
   return NodeFilter.FILTER_ACCEPT}});
  var n,sp=true;
  while((n=w.nextNode())){var t=n.nodeValue;for(var i=0;i<t.length;i++){var c=t[i];
   if(/\s/.test(c)){if(!sp){out+=' ';map.push([n,i]);sp=true}}else{out+=c;map.push([n,i]);sp=false}}}
  while(out.length&&out[out.length-1]===' '){out=out.slice(0,-1);map.pop()}
  return {t:out,m:map};
 }
 function normChunk(s){var out='',idx=[],sp=true;for(var i=0;i<s.length;i++){var c=s[i];
  if(/\s/.test(c)){if(!sp){out+=' ';idx.push(i);sp=true}}else{out+=c;idx.push(i);sp=false}}
  while(out.length&&out[out.length-1]===' '){out=out.slice(0,-1);idx.pop()}return {t:out,i:idx}}
 function rangeOf(b,a,z){if(a<0||z<=a||z>b.m.length)return null;var r=document.createRange();
  var s=b.m[a],e=b.m[z-1];try{r.setStart(s[0],s[1]);r.setEnd(e[0],e[1]+1)}catch(x){return null}return r}
 var last={el:null,pos:0};
 function locate(text){
  var c=normChunk(text);if(c.t.length<2)return null;
  var cands=[],sp=document.querySelectorAll('.speaking');for(var i=0;i<sp.length;i++)cands.push(sp[i]);
  if(last.el&&cands.indexOf(last.el)<0&&document.contains(last.el))cands.push(last.el);
  for(var k=0;k<cands.length;k++){var r=find(cands[k],c);if(r)return r}
  var all=document.querySelectorAll('main p,main li,main h1,main h2,main h3,main h4,main blockquote,article p,article li,p,li,h1,h2,h3,h4,blockquote,td,.blk,.part');
  for(var j=0;j<all.length&&j<4000;j++){var r2=find(all[j],c);if(r2)return r2}
  return null;
 }
 function find(el,c){
  var b=build(el),from=(el===last.el)?last.pos:0,a=b.t.indexOf(c.t,from);
  if(a<0&&from)a=b.t.indexOf(c.t);
  if(a<0&&c.t.length>40){a=b.t.indexOf(c.t.slice(0,40),from);if(a<0)a=b.t.indexOf(c.t.slice(0,40))}
  if(a<0)return null;
  last.el=el;last.pos=a+Math.max(1,Math.min(c.t.length,b.t.length-a));
  return {b:b,a:a,c:c,el:el};
 }
 function follow(r){
  var box=document.getElementById('follow')||document.querySelector('input[type=checkbox][id*=follow]');
  if(box&&!box.checked)return;
  var q=r.getBoundingClientRect();if(!q||(!q.width&&!q.height))return;
  if(q.bottom>window.innerHeight-70||q.top<70){
   var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
   window.scrollBy({top:q.top-window.innerHeight/2,behavior:reduce?'auto':'smooth'});
  }
 }
 var orig=S.speak.bind(S),origCancel=S.cancel.bind(S),gen=0,cur=null;
 S.speak=function(u){
  try{
   if(HL&&u&&typeof u.text==='string'&&!off()){
    var g=gen,hit=locate(u.text),words=0;
    if(hit){
     u.addEventListener('start',function(){if(g!==gen)return;cur=u;clear('w');
      var line=rangeOf(hit.b,hit.a,hit.a+hit.c.t.length);if(line)CSS.highlights.set('gsu-ra-line',new Highlight(line));});
     u.addEventListener('boundary',function(e){
      if(g!==gen||cur!==u||(e.name&&e.name!=='word'))return;
      var ci=hit.c.i.indexOf(e.charIndex);if(ci<0){for(var k=0;k<hit.c.i.length;k++){if(hit.c.i[k]>=e.charIndex){ci=k;break}}}
      if(ci<0)return;
      var len=e.charLength>0?e.charLength:((hit.c.t.slice(ci).match(/^\S+/)||[''])[0].length);
      var wsub=hit.c.t.substr(ci,len).replace(/[\s]+$/,''),lead=(wsub.match(/^["'\u201C\u2018(\[]+/)||[''])[0].length;wsub=wsub.slice(lead).replace(/[,.;:!?"'\u201D\u2019)\]]+$/,'');if(wsub.length)ci+=lead;else wsub=hit.c.t.substr(ci,len).trim();len=wsub.length;if(!len)return;
      var r=rangeOf(hit.b,hit.a+ci,hit.a+ci+len);if(!r)return;
      CSS.highlights.set('gsu-ra-word',new Highlight(r));words++;
      if(words%4===1)follow(r);
     });
     var done=function(){if(g===gen&&cur===u){clear('w')}};
     u.addEventListener('end',done);u.addEventListener('error',done);
    }
   }
  }catch(x){}
  return orig(u);
 };
 S.cancel=function(){gen++;cur=null;clear();last={el:null,pos:0};return origCancel()};
 window.GSUReadAlong={version:'1.0.1',highlightAPI:HL,_build:build,_locate:locate};
})();

}catch(e){try{console.error('GSU site bundle part 05.js',e)}catch(_){}}
/* ---- part 06.js ---- */
try{
/* GSU Say It Back 1.3.0 - Oct 31 2026
   1.3.0: READ WITH ME. The leader presses "Read With Me" in the Say It Back panel and gets a 6-character
   code. The partner opens /read-with-me (or the link the leader sends) and their page follows the
   leader's sentence, live, on a second device. Firestore collection read_with (rules added Oct 31 2026):
   holds only the page, the sentence and its position; the leader's room is deleted when they stop.
   1.2.0: feeds the Reading Mirror (/my-reading), on this device only: missed words go to My Words,
   words read correctly count toward graduation (3 different days), and each reading adds a
   words-correct-per-minute estimate to My Reading Speed. Exposes window.GSUReadingMirror so the
   footer Word Dictionary can add looked-up words. Off on /my-reading and /ways-to-read.
   1.1.1: skips bylines and title lines ("Dr. Gene A Constant \u00b7 ..."); adds "Ask GENO for help" after a
   sentence with missed words, which opens GENO with that sentence and the missed words. - Global Sovereign University
   SITE-WIDE: on every reading page (a book's Chapter 1, class lessons, free readers, Calm Reader books)
   the learner can read a sentence out loud and see which words came through clearly. Works best in Chrome and Edge.
   OPTIONAL: nothing listens until the learner turns it on, agrees to the notice, and presses the mic button.
   The browser does the listening (Chrome and Edge send the sound to Google or Microsoft; Safari may use Apple).
   GSU receives and stores nothing. It checks whether each word was heard, not whether it was pronounced perfectly.
   1.1.0: no pilot list. Shows on any page that has a Listen control and at least four paragraphs of reading;
   never on exam pages. Loaded from the site footer code (site scripts are at Webflow's 15-script limit). */
(function(){
'use strict';
var path=(location.pathname||'').replace(/\/+$/,'')||'/';
if(window.__gsuSB||/(^|-|\/)exam(\/|$)/.test(path)||/-exam$/.test(path)||{'/new-ways-to-learn':1,'/campus-tour':1,'/my-reading':1,'/ways-to-read':1,'/read-with-me':1}[path])return;window.__gsuSB=1;
var ISCH1=false;
var SR=window.SpeechRecognition||window.webkitSpeechRecognition,S=window.speechSynthesis;
var HL=!!(window.CSS&&CSS.highlights&&window.Highlight);
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}}

var css=document.createElement('style');css.id='gsb-css';css.textContent=
'.gsb-wrap{margin:12px 0 16px}.gsb-open{display:inline-block;margin:10px 0 0 0;font-family:Arial,sans-serif;font-size:1rem;font-weight:700;border-radius:999px;padding:12px 20px;cursor:pointer;background:transparent;color:#C9A84C;border:2px solid #C9A84C}'+
'.gsb-open:hover{background:rgba(201,168,76,.12)}'+
'.gsb-note{font-family:Arial,sans-serif;font-size:.85rem;color:#a9a294;margin:8px 0 0}'+
'#gsb{position:fixed;left:0;right:0;bottom:0;z-index:2147483000;background:#0a0a0a;border-top:3px solid #C9A84C;box-shadow:0 -12px 40px rgba(0,0,0,.85);color:#F5F1E8;font-family:Georgia,serif;max-height:62vh;overflow:auto;padding:16px 18px 18px}'+
'#gsb .in{max-width:860px;margin:0 auto}'+
'#gsb .top{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:6px}'+
'#gsb .k{font-family:Arial,sans-serif;font-size:.74rem;letter-spacing:.2em;text-transform:uppercase;color:#6DBFA9;margin:0}'+
'#gsb button{font-family:Arial,sans-serif;font-size:.95rem;border-radius:6px;padding:9px 14px;cursor:pointer;border:1px solid #C9A84C;background:transparent;color:#C9A84C;margin:4px 6px 4px 0}'+
'#gsb button.pri{background:#C9A84C;color:#000;font-weight:700}'+
'#gsb button.mic{background:#C9A84C;color:#000;font-weight:700;font-size:1.05rem;padding:12px 20px}'+
'#gsb button.mic.on{background:#b3261e;border-color:#b3261e;color:#fff}'+
'#gsb button.stop{border-color:#666;color:#bbb}'+'#gsb button.geno{border-color:#6DBFA9;color:#6DBFA9}'+'#gsb .rw{margin:0 0 6px}#gsb .rw .rwk{color:#6DBFA9;font-family:Arial,sans-serif;font-size:.78rem;letter-spacing:.14em;text-transform:uppercase;margin:4px 0}#gsb .rw .rwc{font-family:Arial,sans-serif;font-size:2rem;font-weight:800;letter-spacing:.3em;color:#C9A84C;margin:2px 0}#gsb .rw .rwm{font-family:Arial,sans-serif;font-size:.86rem;color:#bdb7a8;margin:4px 0}#gsb .rw .rwh{font-family:Arial,sans-serif;font-size:.8rem;color:#8f8a7d}#gsb button.rwb{border-color:#6DBFA9;color:#6DBFA9}'+
'#gsb button:focus-visible{outline:3px solid #6DBFA9;outline-offset:2px}'+
'#gsb .sent{font-size:1.32rem;line-height:1.7;margin:8px 0 10px;color:#F5F1E8}'+
'#gsb .sent span{border-radius:4px;padding:0 2px;transition:background .15s,color .15s}'+
'#gsb .sent span.ok{background:#1f5f35;color:#fff}'+
'#gsb .sent span.miss{text-decoration:underline;text-decoration-color:#e8a33a;text-decoration-thickness:3px;text-underline-offset:5px}'+
'#gsb .msg{font-size:1.02rem;margin:6px 0;min-height:1.5em}'+
'#gsb .good{color:#7fd99a}#gsb .soft{color:#f0c36f}'+
'#gsb .missed button{font-size:.92rem;padding:6px 11px}'+
'#gsb .where{font-family:Arial,sans-serif;font-size:.82rem;color:#8f897c}'+
'#gsb .warn{border-left:3px solid #c0503a;background:#1a0d0a;padding:12px 14px;border-radius:4px;color:#f0d9d2;font-size:.98rem;line-height:1.55}'+
'#gsb .warn p{margin:0 0 8px}'+
'#gsb .forget{background:none;border:none;color:#8f897c;text-decoration:underline;font-size:.82rem;padding:2px;margin:0}'+
'::highlight(gsu-sb-line){background-color:rgba(109,191,169,.22)}'+
'@media(max-width:600px){#gsb .sent{font-size:1.15rem}#gsb{max-height:70vh}}';
document.head.appendChild(css);

/* ---------- words ---------- */
var HOMO=[['to','too','two'],['there','their',"they're"],['its',"it's"],['your',"you're"],['know','no'],['write','right'],['one','won'],['for','four'],['by','buy','bye'],['new','knew'],['hear','here'],['whole','hole'],['weight','wait'],['so','sew'],['be','bee'],['see','sea'],['we','wee'],['our','hour'],['would','wood'],['through','threw'],['piece','peace'],['ate','eight'],['meat','meet'],['rode','road'],['tail','tale']];
var HM={};HOMO.forEach(function(g){g.forEach(function(w){HM[w]=g})});
function parts(raw){
 return String(raw).toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/(\d),(?=\d)/g,'$1')
  .split(/[\s\u2013\u2014\-\/]+/).map(function(t){return t.replace(/^[^a-z0-9]+|[^a-z0-9]+$/g,'').replace(/[^a-z0-9']/g,'')}).filter(Boolean);
}
function same(a,b){if(a===b)return true;if(a.replace(/'/g,'')===b.replace(/'/g,''))return true;var g=HM[a];return !!(g&&g.indexOf(b)>=0)}
function lcs(a,b){ /* returns set of matched indexes in a */
 var n=a.length,m=b.length,L=[],i,j;for(i=0;i<=n;i++){L.push(new Array(m+1).fill(0))}
 for(i=n-1;i>=0;i--)for(j=m-1;j>=0;j--)L[i][j]=same(a[i],b[j])?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
 var hit={};i=0;j=0;while(i<n&&j<m){if(same(a[i],b[j])){hit[i]=1;i++;j++}else if(L[i+1][j]>=L[i][j+1])i++;else j++}
 return hit;
}

/* ---------- sentences from the chapter ---------- */
var sents=[],cur=0;
function buildSentences(txt){
 var nodes=[].slice.call(txt.querySelectorAll('.gsulr-t,p,li,blockquote')).filter(function(n){return n.matches('p,li,blockquote')&&!n.parentElement.closest('li,blockquote')&&!n.closest('nav,header,footer,form,#gsb,.gsb-note,.gsu-lib,#gsu-star-strip,.w-nav,[role=dialog]')&&(n.offsetParent!==null||n.closest('#gsu-ch1'))&&n.textContent.trim().length>1});
 var startAt=0;
 for(var i=0;ISCH1&&i<nodes.length;i++){var prev=nodes[i].previousElementSibling;if(prev&&/^H[2-4]$/.test(prev.nodeName)&&/^chapter\s*1\b/i.test(prev.textContent.trim())){startAt=i;break}}
 var seen={};
 nodes.slice(startAt).forEach(function(n){
  var t=n.textContent.replace(/\s+/g,' ').trim();if(t.length<2)return;
  if(!ISCH1&&!/[.!?]["\u201D\u2019)]*$/.test(t)&&t.split(' ').length<8)return;
  if(/^(by\s+)?dr\.?\s+gene\s+a\.?\s+constant\b/i.test(t)&&(/\u00b7|\|/.test(t)||t.length<60))return;
  if(/\u00b7/.test(t)&&!/[.!?]["\u201D\u2019)]*$/.test(t))return;
  var raw=t.match(/[^.!?]+(?:[.!?]+["\u201D\u2019)]*|$)/g)||[t],list=[];
  raw.forEach(function(seg){var last=list.length?list[list.length-1]:'';
   if(last&&/(?:^|\s)(?:Dr|Mr|Mrs|Ms|St|Jr|Sr|No|Vol|vs|etc|e\.g|i\.e|U\.S|a\.m|p\.m|[A-Z])\.$/.test(last.trim()))list[list.length-1]=last+seg;else list.push(seg)});
  list.forEach(function(s){s=s.trim();if(parts(s).length<1)return;sents.push({node:n,text:s})});
 });
}
function lineRange(s){
 if(!HL)return null;
 var w=document.createTreeWalker(s.node,NodeFilter.SHOW_TEXT),n,flat='',map=[],sp=true;
 while((n=w.nextNode())){for(var i=0;i<n.nodeValue.length;i++){var c=n.nodeValue[i];if(/\s/.test(c)){if(!sp){flat+=' ';map.push([n,i]);sp=true}}else{flat+=c;map.push([n,i]);sp=false}}}
 var a=flat.indexOf(s.text);if(a<0)return null;var z=a+s.text.length-1;
 try{var r=document.createRange();r.setStart(map[a][0],map[a][1]);r.setEnd(map[z][0],map[z][1]+1);return r}catch(e){return null}
}

/* ---------- panel ---------- */

/* ---------- Reading Mirror store (same format as gsu-my-reading) ---------- */
var RMK='gsu-reading-mirror',SKIP={a:1,an:1,the:1,to:1,of:1,and:1,in:1,is:1,it:1,on:1,at:1,or:1,as:1,be:1,by:1,we:1,he:1,she:1,i:1};
function rmGet(){var d;try{d=JSON.parse(localStorage.getItem(RMK)||'{}')||{}}catch(e){d={}}d.words=d.words||{};d.grad=d.grad||{};d.runs=d.runs||[];d.daily=d.daily||{};return d}
function rmSet(d){try{if(d.runs.length>500)d.runs=d.runs.slice(-500);localStorage.setItem(RMK,JSON.stringify(d))}catch(e){}}
function rmKey(w){return String(w||'').toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/^[^a-z]+|[^a-z]+$/g,'')}
function rmDay(){var t=new Date();return t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2)}
function rmAdd(list,src){var d=rmGet(),now=Date.now(),ch=0;list.forEach(function(w){var k=rmKey(w);if(k.length<2||SKIP[k])return;if(d.grad[k])delete d.grad[k];var o=d.words[k]||{n:0,f:now,ok:[],src:src};o.n++;o.l=now;o.src=o.src||src;d.words[k]=o;ch=1});if(ch)rmSet(d)}
function rmHeard(list){var d=rmGet(),day=rmDay(),ch=0;list.forEach(function(w){var k=rmKey(w),o=d.words[k];if(!o)return;o.ok=o.ok||[];if(o.ok.indexOf(day)<0){o.ok.push(day);ch=1}if(o.ok.length>=3){d.grad[k]={d:day,n:o.n};delete d.words[k]}});if(ch)rmSet(d)}
function rmRun(got,n,ms,src){if(n<4||!ms||ms<1500||ms>180000)return;var d=rmGet();d.runs.push({t:Date.now(),g:got,n:n,ms:ms,s:src});rmSet(d)}
window.GSUReadingMirror={look:function(w){rmAdd([w],'dict')},miss:rmAdd,heard:rmHeard,run:rmRun,get:rmGet};
var t0=0,tLast=0;

/* ---------- Read With Me (two devices, one sentence) ---------- */
var RWCODE=(function(){var m=/[?&]rw=([A-Z2-9]{6})(&|$)/.exec(location.search||'');return m?m[1]:null})();
var RW={role:null,code:null,ref:null,fs:null,uid:null,unsub:null,timer:null,w:0,last:null};
var FBV='https://www.gstatic.com/firebasejs/10.12.0/';
var FBC={apiKey:'AIzaSyARIAF3fVoGReq27aY9u5SgNq6mlrw7SKc',authDomain:'gsu-handshake.firebaseapp.com',projectId:'gsu-handshake',storageBucket:'gsu-handshake.firebasestorage.app',messagingSenderId:'301089416765',appId:'1:301089416765:web:dff926a7aa52191e9a6c54'};
function rwFire(){return Promise.all([import(FBV+'firebase-app.js'),import(FBV+'firebase-auth.js'),import(FBV+'firebase-firestore.js')]).then(function(m){
 var app=m[0].getApps().filter(function(a){return a.name==='gsu-rw'})[0]||m[0].initializeApp(FBC,'gsu-rw');
 RW.fs=m[2];RW.db=m[2].getFirestore(app);return m[1].signInAnonymously(m[1].getAuth(app)).then(function(c){RW.uid=c.user.uid})})}
function rwNew(){var A='ABCDEFGHJKMNPQRSTUVWXYZ23456789',c='';for(var i=0;i<6;i++)c+=A.charAt(Math.floor(Math.random()*A.length));return c}
function rwData(){var s=sents[cur]||{text:''};return {host:RW.uid,url:path,title:String(document.title||'').slice(0,120),s:String(s.text).slice(0,800),i:cur,w:RW.w|0,t:RW.fs.serverTimestamp()}}
function rwPush(now){if(RW.role!=='lead'||!RW.ref)return;clearTimeout(RW.timer);RW.timer=setTimeout(function(){RW.fs.setDoc(RW.ref,rwData()).catch(function(){rwSay('The connection dropped. Your partner may stop following. Press End and start again.')})},now?0:250)}
function rwBox(){return panel&&panel.querySelector('#gsb-rw')}
function rwSay(t){var b=rwBox();if(!b)return;var m=b.querySelector('.rwm');if(m)m.textContent=t}
function rwLink(){return 'https://www.globalsovereignuniversity.org'+path+'?rw='+RW.code}
function rwLead(){
 var b=rwBox();if(!b)return;b.innerHTML='<p class="rwm">Opening a reading room\u2026</p>';
 rwFire().then(function(){
  var tries=0;
  function attempt(){RW.code=rwNew();RW.ref=RW.fs.doc(RW.db,'read_with',RW.code);RW.role='lead';RW.w=0;
   return RW.fs.setDoc(RW.ref,rwData()).then(function(){rwLeadUI()}).catch(function(){if(++tries<4)return attempt();RW.role=null;b.innerHTML='<p class="rwm">Read With Me could not open a room just now. Check the internet connection and try again.</p>'})}
  return attempt();
 }).catch(function(){b.innerHTML='<p class="rwm">Read With Me could not connect. Check the internet connection and try again.</p>'});
}
function rwLeadUI(){
 var b=rwBox();if(!b)return;
 b.innerHTML='<p class="rwk">\uD83D\uDC65 Read With Me is on</p><p class="rwc">'+RW.code+'</p><p class="rwm">Your partner opens <b>globalsovereignuniversity.org/read-with-me</b> on their own phone or computer and types this code. Their screen follows your sentence as you move through the page.</p>';
 var sh=el('button','pri','Send the link');sh.type='button';sh.onclick=function(){var u=rwLink();if(navigator.share){navigator.share({title:'Read with me',text:'Read along with me on GSU. Code: '+RW.code,url:u}).catch(function(){})}else{try{navigator.clipboard.writeText(u);rwSay('Link copied. Paste it into a text or email to your partner.')}catch(e){rwSay(u)}}};
 var en=el('button','','End Read With Me');en.type='button';en.onclick=rwEnd;b.appendChild(sh);b.appendChild(en);
}
function rwEnd(){if(RW.role==='lead'&&RW.ref){try{RW.fs.deleteDoc(RW.ref)}catch(e){}}if(RW.unsub){try{RW.unsub()}catch(e){}}RW.role=null;RW.ref=null;RW.unsub=null;var b=rwBox();if(b)rwIdle()}
function rwIdle(){var b=rwBox();if(!b)return;b.innerHTML='';var x=el('button','rwb','\uD83D\uDC65 Read With Me');x.type='button';x.title='Read together with someone on another phone or computer';x.onclick=rwLead;b.appendChild(x);b.appendChild(el('span','rwh',' Read together with someone on another device.'))}
function rwFollow(){
 RW.role='follow';RW.code=RWCODE;
 var b=rwBox();if(b)b.innerHTML='<p class="rwk">\uD83D\uDC65 Reading with your partner \u00b7 '+RWCODE+'</p><p class="rwm">Connecting\u2026</p>';
 rwFire().then(function(){RW.ref=RW.fs.doc(RW.db,'read_with',RWCODE);
  RW.unsub=RW.fs.onSnapshot(RW.ref,function(snap){
   if(!snap.exists()){rwSay('Your partner has ended Read With Me, or the code is not right. You can keep reading on your own.');return}
   var d=snap.data();RW.last=d;
   if(d.url!==path){var bx=rwBox();if(bx)bx.innerHTML='<p class="rwk">\uD83D\uDC65 Reading with your partner \u00b7 '+RWCODE+'</p><p class="rwm">Your partner moved to another page. <a href="'+d.url+'?rw='+RWCODE+'" style="color:#C9A84C">Go there with them \u2192</a></p>';return}
   if(typeof d.i==='number'&&d.i>=0&&d.i<sents.length&&d.i!==cur){cur=d.i;if(panel&&panel.querySelector('#gsb-sent'))load()}
   var same=sents[cur]&&sents[cur].text.slice(0,800)===d.s;
   var bx2=rwBox();if(bx2&&!bx2.querySelector('.rwk'))bx2.innerHTML='<p class="rwk"></p><p class="rwm"></p>';
   if(bx2){bx2.querySelector('.rwk').textContent='\uD83D\uDC65 Reading with your partner \u00b7 '+RWCODE;
    bx2.querySelector('.rwm').textContent=(same?'You are on the same sentence as your partner.':'Your partner is reading: \u201C'+d.s+'\u201D')+(d.w>0?' They have read '+d.w+' word'+(d.w>1?'s':'')+' of it aloud so far.':'')}
  },function(){rwSay('Read With Me lost its connection. Check the internet connection and reload the page.')});
 }).catch(function(){rwSay('Read With Me could not connect. Check the internet connection and reload the page.')});
}
var panel=null,rec=null,listening=false,words=[],flat=[],owner=[],heardAll='',hideBar=null;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function stopRec(){if(rec){try{rec.onend=null;rec.abort()}catch(e){}}rec=null;listening=false;var b=panel&&panel.querySelector('.mic');if(b){b.classList.remove('on');b.textContent='\uD83C\uDF99 Read this sentence aloud'}}
function close(){
 if(RW.role)rwEnd();
 stopRec();if(S)S.cancel();if(HL)CSS.highlights.delete('gsu-sb-line');
 if(panel){panel.remove();panel=null}
 var bar=document.getElementById('gsulr');if(bar&&hideBar!==null){bar.style.display=hideBar;hideBar=null}
}
function say(t,rate){if(!S)return;stopRec();S.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=rate||.85;S.speak(u)}
function open(follow){
 if(panel){panel.querySelector('button').focus();return}
 if(S)S.cancel();
 var bar=document.getElementById('gsulr');if(bar){hideBar=bar.style.display;bar.style.display='none'}
 var more=document.querySelector('#gsu-ch1 .c1-more');if(more)more.click();
 panel=el('div');panel.id='gsb';panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Say It Back');
 panel.innerHTML='<div class="in"><div class="top"><p class="k">Say It Back \u00b7 optional</p><button type="button" class="stop" id="gsb-x">Stop using \u2715</button></div><div id="gsb-rw" class="rw"></div><div id="gsb-body"></div></div>';
 document.body.appendChild(panel);
 panel.querySelector('#gsb-x').onclick=close;
 if(follow){practice();rwFollow();return}
 rwIdle();
 if(!SR){body().innerHTML='<p class="msg soft">This browser cannot listen to speech, so Say It Back is not available here. Say It Back works best in Chrome and Edge. Everything else on this page still works.</p>';return}
 if(ls('gsu-sb-yes')==='1')practice();else consent();
}
function body(){return panel.querySelector('#gsb-body')}
function consent(){
 body().innerHTML='<div class="warn"><p><b>Before your microphone turns on, please read this.</b></p>'+
 '<p>This is optional. Turn it on with one click and stop with one click. Reading this page does not need it. It works best in Chrome and Edge.</p>'+
 '<p>GSU does not record, receive or keep your voice. Your browser does the listening. In Chrome and Edge the sound goes to Google or Microsoft to be turned into text. Safari may use Apple\u2019s servers.</p>'+
 '<p>It checks whether the computer heard each word. It does not grade your pronunciation. Computers sometimes mishear accents, quiet voices and noisy rooms. If it misses a word you said, that is the computer\u2019s limit, not yours.</p>'+
 '<button type="button" class="pri" id="gsb-yes">I understand. Turn it on.</button><button type="button" id="gsb-no">No thanks</button></div>';
 body().querySelector('#gsb-yes').onclick=function(){ls('gsu-sb-yes','1');practice();if(RW.role==='follow'&&RW.last){rwSay('Back with your partner.')}};
 body().querySelector('#gsb-no').onclick=close;
}
function practice(){
 var b=body();
 b.innerHTML='<p class="where" id="gsb-where"></p><div class="sent" id="gsb-sent" aria-live="polite"></div>'+
 '<div><button type="button" class="mic" id="gsb-mic">\uD83C\uDF99 Read this sentence aloud</button><button type="button" id="gsb-hear">\uD83D\uDD0A Hear it first</button></div>'+
 '<p class="msg" id="gsb-msg" aria-live="polite">Press the microphone button, then read the sentence out loud at a normal pace.</p>'+
 '<div class="missed" id="gsb-missed"></div>'+
 '<div><button type="button" id="gsb-prev">\u2190 Back</button><button type="button" id="gsb-again">Try again</button><button type="button" class="pri" id="gsb-next">Next sentence \u2192</button></div>'+
 '<p class="where">Green means the computer heard the word. Numbers are not checked. GSU keeps nothing. Missed words go to <a href="/my-reading" style="color:#C9A84C">\uD83D\uDCC8 My Reading</a>, saved only on this device. <button type="button" class="forget" id="gsb-forget">Ask me again next time</button></p>';
 b.querySelector('#gsb-mic').onclick=function(){if(!SR){var m=panel.querySelector('#gsb-msg');m.className='msg soft';m.textContent='This browser cannot listen to speech. You can still follow along and press Hear it first. Reading aloud works best in Chrome and Edge.';return}if(ls('gsu-sb-yes')!=='1'){consent();return}listening?finish():listen()};
 b.querySelector('#gsb-hear').onclick=function(){say(sents[cur].text,.9)};
 b.querySelector('#gsb-prev').onclick=function(){if(cur>0){cur--;load()}};
 b.querySelector('#gsb-next').onclick=function(){if(cur<sents.length-1){cur++;load()}};
 b.querySelector('#gsb-again').onclick=function(){load();listen()};
 b.querySelector('#gsb-forget').onclick=function(){ls('gsu-sb-yes',null);close()};
 load();
}
function load(){
 stopRec();if(S)S.cancel();
 var s=sents[cur];ls('gsu-sb-pos-'+path,String(cur));
 panel.querySelector('#gsb-where').textContent=(ISCH1?'Chapter 1 \u00b7 sentence ':'Sentence ')+(cur+1)+' of '+sents.length;
 var box=panel.querySelector('#gsb-sent');box.innerHTML='';words=[];flat=[];owner=[];
 s.text.split(/\s+/).forEach(function(w,i){var sp=el('span','',w);box.appendChild(sp);box.appendChild(document.createTextNode(' '));
  var p=parts(w),num=p.length&&p.every(function(x){return /^[0-9]/.test(x)});words.push({el:sp,text:w,parts:p,count:p.length>0&&!num});p.forEach(function(x){flat.push(x);owner.push(i)})});
 panel.querySelector('#gsb-missed').innerHTML='';panel.querySelector('#gsb-msg').className='msg';
 panel.querySelector('#gsb-msg').textContent='Press the microphone button, then read the sentence out loud at a normal pace.';
RW.w=0;rwPush();
 var r=lineRange(s);if(r){CSS.highlights.set('gsu-sb-line',new Highlight(r));
  var q=r.getBoundingClientRect(),room=window.innerHeight-(panel.offsetHeight||0);
  if(q.top<80||q.bottom>room-20)window.scrollBy({top:q.top-Math.max(90,(room-q.height)/2),behavior:'smooth'})}
}
function score(text){
 var heard=parts(text),hit=lcs(flat,heard),okWord={};
 words.forEach(function(w,i){w.ok=false});
 var need={};flat.forEach(function(p,k){need[owner[k]]=(need[owner[k]]||0)+1;if(hit[k])okWord[owner[k]]=(okWord[owner[k]]||0)+1});
 var n=0,got=0;
 words.forEach(function(w,i){if(!w.count)return;n++;w.ok=okWord[i]===need[i];if(w.ok)got++;w.el.className=w.ok?'ok':''});
 return {n:n,got:got};
}
function listen(){
 if(!SR||listening)return;if(S)S.cancel();
 rec=new SR();rec.lang='en-US';rec.continuous=true;rec.interimResults=true;rec.maxAlternatives=1;
 var finals='',latest='',err=null;listening=true;t0=Date.now();tLast=0;
 var mic=panel.querySelector('#gsb-mic');mic.classList.add('on');mic.textContent='\u25A0 I\u2019m done reading';
 var msg=panel.querySelector('#gsb-msg');msg.className='msg';msg.textContent='Listening\u2026 read the sentence now. Press \u201CI\u2019m done reading\u201D when you finish.';
 panel.querySelector('#gsb-missed').innerHTML='';words.forEach(function(w){w.el.className=''});
 rec.onresult=function(e){tLast=Date.now();var interim='';for(var i=e.resultIndex;i<e.results.length;i++){if(e.results[i].isFinal)finals+=' '+e.results[i][0].transcript;else interim+=' '+e.results[i][0].transcript}
  latest=finals+' '+interim;var sc=score(latest);if(RW.role==='lead'){RW.w=sc.got;rwPush()}if(sc.n&&sc.got===sc.n)finish()};
 rec.onerror=function(e){err=e.error};
 rec.onend=function(){if(listening){listening=false;report(latest,err)}};
 try{rec.start()}catch(x){listening=false;report('', 'start')}
 heardAll='';rec._get=function(){return latest};
}
function finish(){if(!rec)return;var r=rec;listening=false;var t=r._get?r._get():'';try{r.onend=null;r.stop()}catch(e){}rec=null;report(t,null)}
function report(text,err){
 var mic=panel&&panel.querySelector('#gsb-mic');if(!mic)return;mic.classList.remove('on');mic.textContent='\uD83C\uDF99 Read this sentence aloud';
 var msg=panel.querySelector('#gsb-msg'),miss=panel.querySelector('#gsb-missed');
 if(err==='not-allowed'||err==='service-not-allowed'){msg.className='msg soft';msg.textContent='The microphone is blocked. Allow it for this site in your browser settings, or press Stop using. Reading this page does not need it.';return}
 if(!String(text).trim()){msg.className='msg soft';msg.textContent=(err==='network')?'Your browser could not reach its speech service. Check the internet connection and try again.':'The computer did not hear anything. Move closer to the microphone and press it again.';return}
 var sc=score(text),missed=words.filter(function(w){return w.count&&!w.ok});
 try{rmRun(sc.got,sc.n,(tLast||Date.now())-t0,'sb');rmHeard(words.filter(function(w){return w.count&&w.ok}).map(function(w){return w.text}));rmAdd(missed.map(function(w){return w.text}),'sb')}catch(x){}
 missed.forEach(function(w){w.el.className='miss'});
 if(!missed.length){msg.className='msg good';msg.textContent='\u2713 Every word was heard. Well read. Press Next sentence when you are ready.';miss.innerHTML='';return}
 msg.className='msg soft';msg.textContent='The computer heard '+sc.got+' of '+sc.n+' words. The underlined words were not heard. Tap one to hear it, then try again.';
 miss.innerHTML='';missed.slice(0,12).forEach(function(w){var b=el('button','','\uD83D\uDD0A '+w.text.replace(/^[^\w\u00C0-\u024F]+|[^\w\u00C0-\u024F]+$/g,''));b.type='button';b.onclick=function(){say(w.parts.join(' '),.75)};miss.appendChild(b)});
 var gw=missed.slice(0,8).map(function(w){return w.text.replace(/^[^\w\u00C0-\u024F]+|[^\w\u00C0-\u024F]+$/g,'')}).join(', ');
 var gb=el('button','geno','\uD83E\uDD16 Ask GENO for help');gb.type='button';gb.onclick=function(){askGeno(sents[cur].text,gw)};miss.appendChild(gb);
}

function askGeno(sentence,words){
 try{sessionStorage.setItem('geno-book-context',JSON.stringify({role:'reading coach',opener:'I am practicing reading aloud. Help me with this sentence: \u201C'+sentence+'\u201D. These words gave me trouble: '+words+'. Please say them slowly, break them into parts, and tell me what they mean.'}))}catch(e){}
 if(S)S.cancel();
 try{document.dispatchEvent(new CustomEvent('geno:open',{cancelable:true}))}catch(e){}
 try{window.dispatchEvent(new CustomEvent('geno:open'))}catch(e){}
 var m=panel&&panel.querySelector('#gsb-msg');if(m){m.className='msg soft';m.textContent='GENO is opening. Tell him the sentence and the words you want help with. To talk with GENO, your browser will ask to use your microphone.'}
}
/* ---------- entry button ---------- */
var tries=0;
function readingArea(){
 var ps=[].slice.call(document.querySelectorAll('p')).filter(function(p){return p.offsetParent&&(p.textContent||'').trim().length>80&&!p.closest('nav,header,footer,form,.gsu-lib,[role=dialog]')});
 if(ps.length<4)return null;
 var cnt=new Map(),best=null,bv=0;
 ps.forEach(function(p){var a=p.parentElement;for(var i=0;i<6&&a&&a!==document.documentElement;i++,a=a.parentElement){cnt.set(a,(cnt.get(a)||0)+1)}});
 cnt.forEach(function(v,el){if(v>bv||(v===bv&&best&&best.contains(el))){bv=v;best=el}});
 return bv>=4?best:null;
}
function listenCtl(){
 return document.querySelector('#gsu-ch1 .c1-go,#playBtn,#gcrSay,#nw-rplay')||document.getElementById('gsulr')||
  [].slice.call(document.querySelectorAll('button,[role=button]')).filter(function(b){return b.offsetParent&&/(^|\W)listen(\W|$)/i.test(b.textContent)&&!b.closest('#gsurl-btn,nav,header,footer')})[0]||null;
}
(function boot(){
 if(document.querySelector('.gsb-open'))return;
 var txt=document.getElementById('gsu-ch1-text'),go=document.querySelector('#gsu-ch1 .c1-go'),anchor=null;
 if(txt&&go&&txt.querySelector('.gsulr-t')){ISCH1=true;anchor=go}
 else if(txt||document.getElementById('gsu-ch1')){if(++tries<100)setTimeout(boot,150);return}
 else{
  var ctl=listenCtl();
  if(!ctl){if(++tries<40)setTimeout(boot,250);return}
  txt=readingArea();if(!txt)return;
  anchor=(ctl.id==='gsulr'||ctl.closest('#gsulr'))?null:ctl;
 }
 buildSentences(txt);if(!sents.length)return;
 var saved=parseInt(ls('gsu-sb-pos-'+path),10);if(saved>=0&&saved<sents.length)cur=saved;
 var b=el('button','gsb-open','\uD83C\uDF99 Say It Back');b.type='button';b.onclick=function(){
  if(!(parseInt(ls('gsu-sb-pos-'+path),10)>=0)){for(var i=0;i<sents.length;i++){var r=sents[i].node.getBoundingClientRect();if(r.bottom>80){cur=i;break}}}
  open()};
 var n=el('p','gsb-note','Optional. Read a sentence out loud and see which words came through clearly. Works best in Chrome and Edge. The microphone stays off until you press it.');
 var wrap=el('div','gsb-wrap');wrap.appendChild(b);wrap.appendChild(n);
 if(anchor){anchor.insertAdjacentElement('afterend',wrap)}
 else{var first=sents[0].node;first.insertAdjacentElement('beforebegin',wrap)}
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&panel)close()});
 if(RWCODE)open(true);
})();
window.GSUSayItBack={version:'1.3.0',_parts:parts,_lcs:lcs};
})();

}catch(e){try{console.error('GSU site bundle part 06.js',e)}catch(_){}}
/* ---- part 07.js ---- */
try{
/* GSU Tour Menu 1.0.5 (Nov 18 2026). v1.0.5: 52 The Loss Log (/loss-log), the companion tool of Book 11, The Efficiency Classroom. v1.0.4: 51 Before You Sign.
   Earlier header, kept: GSU Tour Menu 1.0.3 (Nov 18 2026). 1.0.1, same night, the Chancellor: "THIS IS PERFECT... Add these links": four entries
   added after 42: 43 Thought Soup, 44 Translating the Divide, 45 The Sovereign Barter Exchange, 46 The Reading Climb.
   v1.0.2 (Nov 18 2026): the Chancellor asked that the new Help Me Now hubs be added: 47 The Plumb Line, 48 The Hiring Hall, 49 Make the Month.
   v1.0.3 (Nov 18 2026): 50 The Shellbreaker Protocol added; the Chancellor found it had no link anywhere on the site.
   ENTRIES 43 TO 50 ARE NOT YET STOPS ON /campus-tour (its oval 43 is still the ending); numbers 2 to 42 match the ovals.
   Rollback: 6afd678ae2e9f22ea75abc8d_gsu-tour-menu-1.0.0.js sha384-p+z1uWzAhr4wseO/i4gOzx30mynilkStTNOPfd1h5UfDdq+0i2gYjehUiqyehnIR
   1.0.0 (Nov 18 2026). The Chancellor, Nov 18: put "Take the Campus Tour" and the tour's stops in the
   site-wide navbar, each with a numbered circle like the ovals on /campus-tour. Adds ONE button beside "Subjects" in the
   lower nav bar; it opens a black panel listing the tour's 41 linked stops (ovals 2 to 42; ovals 1 and 43 are the welcome
   and the ending, so they are the "Start the tour with GENO" button). Numbers match the ovals on /campus-tour.
   The Atlas notice that the footer adds to every menu is hidden in this panel only. On narrow screens the button reads
   "Campus Tour" then "Tour", and the "Read or listen in your language" pill is given less width so the two never overlap.
   Reads nothing, stores nothing, changes nothing else in the menu. Stop list copied from gsu-campus-tour-1.2.8.js:
   WHEN THE TOUR GAINS A STOP, ADD IT HERE TOO. TO UNDO: remove this script from the site scripts. */
(function(){
'use strict';
var R='https://read.globalsovereignuniversity.org/';
var S=[
[2,'Read along','/new-ways-to-learn#nw-read'],
[3,'Practice the words','/new-ways-to-learn#nw-cards'],
[4,'Say It Back','/books/the-forensic-equalizer'],
[5,'The Forensic Equalizer','/books/the-forensic-equalizer'],
[6,'The Forensic Equalizer hub','/forensic-equalizer'],
[7,'Read My Paper','/read-my-paper'],
[8,'Ask GENO','#geno'],
[9,'The School Without Walls','/mission'],
[10,'A school in your pocket','/university-on-a-stick'],
[11,'The What If Machine','/what-if'],
[12,'The Golden Tree of Knowledge','/constantine-matrices'],
[13,'Awaken the Architect Within','/master-architect'],
[14,'The Wishing Lamp',R+'wishing-lamp.html'],
[15,'The Library That Remembers You','/library'],
[16,'The Applied Learning Flywheel',R+'gamification-flywheel-hub.html'],
[17,'The Sovereign Barter',R+'barter.html'],
[18,'The Barter Bookshelf',R+'barter-bookshelf.html'],
[19,'The Sovereign Explorer',R+'solar-system-explorer.html'],
[20,'The Talking Toolbox','/tradification#gsu-tool-bench'],
[21,'Civics','/civics'],
[22,'The Graduation Bell',R+'the-graduation-bell.html'],
[23,'The Sovereign Transcript',R+'sovereign-transcript.html'],
[24,'The Biggest Prize on Campus','/disruption-series'],
[25,'Today’s Summit','/todays-summit'],
[26,'The Learning Arcade',R+'learning-arcade.html'],
[27,'Twenty subject hubs','/begin'],
[28,'Beyond the Classroom','/civilization-builders'],
[29,'The Deep Research Vault','/deep-research'],
[30,'Free Tools for Independent Thinkers','/sovereign-stack'],
[31,'The Grade Level Check',R+'grade-level-check.html'],
[32,'Every Way We Speak','/language-lab'],
[33,'The Certification Hall','/certification'],
[34,'From paycheck to owner','/entrepreneurship'],
[35,'The Fork in the Road','/fork-in-the-road'],
[36,'The Sovereign Campus','/sovereign-campus'],
[37,'Reading Is a Skill','/adult-literacy-lab'],
[38,'28 Free Ways to Learn to Read','/ways-to-read'],
[39,'The Dictionary of Equivalence','/dictionary-of-equivalence'],
[40,'Forge Your Future','/forge-your-future'],
[41,'The Cross-Industry Translator','/cross-industry-translator'],
[42,'The Language Bridge','/language-bridge'],
[43,'Thought Soup','/thought-soup'],
[44,'Translating the Divide','/translating-the-divide'],
[45,'The Sovereign Barter Exchange',R+'sovereign-barter-exchange.html'],
[46,'The Reading Climb','/the-reading-climb'],
[47,'The Plumb Line','/the-plumb-line'],
[48,'The Hiring Hall','/the-hiring-hall'],
[49,'Make the Month','/make-the-month'],
[50,'The Shellbreaker Protocol','/shellbreaker-protocol'],
[51,'Before You Sign','/before-you-sign'],
[52,'The Loss Log','/loss-log']
];
var CSS=
'.gn-bot .wr{position:relative}'+
'.gn-bot li.gtm{position:static}'+
'.gn-bot li.gtm>button{white-space:nowrap}'+
'.gn-bot li.gtm .mega{background:#000 !important;border:1px solid rgba(201,168,76,.45) !important;border-top:2px solid #C9A84C !important}'+
'.gn-bot .gtm-hd{display:flex;align-items:center;flex-wrap:wrap;gap:8px 16px;margin:0 0 14px;padding:0 0 12px;border-bottom:1px solid rgba(201,168,76,.35)}'+
'.gn-bot .gtm-hd b{font:700 19px Georgia,serif;color:#C9A84C;letter-spacing:.2px}'+
'.gn-bot .gtm-hd span{font-size:13.5px;color:#F5F1E8}'+
'.gn-bot .gtm-hd a.gtm-go{margin-left:auto;background:#C8102E;color:#fff;font-size:14px;font-weight:700;padding:8px 18px;border-radius:999px;white-space:nowrap}'+
'.gn-bot .gtm-hd a.gtm-go:hover{background:#E0193A}'+
'.gn-bot li.gtm .mega-col a{display:flex;align-items:center;gap:10px;color:#F5F1E8;padding:4px 6px 4px 4px;border-left:0}'+
'.gn-bot li.gtm .mega-col a i{flex:0 0 28px;width:28px;height:28px;border:1.5px solid #C9A84C;border-radius:50%;display:flex;align-items:center;justify-content:center;font:600 12.5px Arial,sans-serif;color:#C9A84C;font-style:normal;transition:background .12s,color .12s}'+
'.gn-bot li.gtm .mega-col a:hover{background:rgba(201,168,76,.12);color:#FFE9A8}'+
'.gn-bot li.gtm .mega-col a:hover i,.gn-bot li.gtm .mega-col a:focus-visible i{background:#C9A84C;color:#000}'+
'.gn-bot li.gtm .mega .gsu-atn{display:none !important}'+
'@media (max-width:920px){.gn-bot li.gtm .gtm-a{display:none}}'+
'@media (max-width:767px){.gn-bot .gtm-hd a.gtm-go{margin-left:0}.gn-bot .wr{justify-content:flex-start}.gn-bot .wr .gsurl-btn{max-width:calc(100% - 232px)}}'+
'@media (max-width:420px){.gn-bot li.gtm .gtm-b{display:none}.gn-bot .wr .gsurl-btn{max-width:calc(100% - 205px)}}';
function esc(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function build(){
 var ul=document.querySelector('nav.gn .gn-bot ul');
 if(!ul||ul.querySelector('li.gtm'))return !!ul;
 var st=document.createElement('style');st.id='gtm-css';st.textContent=CSS;document.head.appendChild(st);
 var per=Math.ceil(S.length/4),h='';
 for(var c=0;c<4;c++){h+='<div class="mega-col">';
  for(var i=c*per;i<Math.min(S.length,(c+1)*per);i++){var s=S[i];
   h+='<a href="'+(s[2]==='#geno'?'/campus-tour':s[2])+'"'+(s[2]==='#geno'?' data-gtm-geno="1"':'')+' role="menuitem" aria-label="Stop '+s[0]+': '+esc(s[1])+'"><i aria-hidden="true">'+s[0]+'</i>'+esc(s[1])+'</a>'}
  h+='</div>'}
 var li=document.createElement('li');li.className='has-mega gtm';li.setAttribute('role','none');
 li.innerHTML='<button type="button" aria-haspopup="true" aria-expanded="false" role="menuitem" aria-label="Take the Campus Tour"><span><span class="gtm-a">Take the </span><span class="gtm-b">Campus </span>Tour</span> <span class="caret">▼</span></button>'+
  '<div class="mega" role="menu"><div class="gtm-hd"><b>Take the Campus Tour</b><span>Walk it with GENO, or go straight to any stop.</span>'+
  '<a class="gtm-go" href="/campus-tour" role="menuitem">Start the tour with GENO</a></div><div class="mega-cols">'+h+'</div></div>';
 ul.appendChild(li);
 var btn=li.querySelector('button');
 function shut(){li.classList.remove('open');btn.setAttribute('aria-expanded','false')}
 btn.addEventListener('click',function(e){e.preventDefault();var o=li.classList.contains('open');
  ul.querySelectorAll('li.open').forEach(function(x){if(x!==li){x.classList.remove('open');var b=x.querySelector('button');if(b)b.setAttribute('aria-expanded','false')}});
  li.classList.toggle('open',!o);btn.setAttribute('aria-expanded',!o?'true':'false')});
 ul.querySelectorAll('li.has-mega:not(.gtm)>button').forEach(function(b){b.addEventListener('click',shut)});
 var g=li.querySelector('a[data-gtm-geno]');
 if(g)g.addEventListener('click',function(e){var n=document.querySelector('nav.gn a.gen');if(n){e.preventDefault();shut();n.click()}});
 return true;
}
function start(){if(build())return;var n=0,t=setInterval(function(){if(build()||++n>40)clearInterval(t)},150)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

}catch(e){try{console.error('GSU site bundle part 07.js',e)}catch(_){}}
/* ---- part 08.js ---- */
try{
/* GSU SOURCING STRATEGY COMPARATOR v1.0.0 - Nov 23 2026.
   The interactive teaching aid for The Smart Procurement Playbook for Small Business (Deep Research for Small Businesses).
   Runs ONLY on /books/the-smart-procurement-playbook-for-small-business. Does nothing on any other page.
   Inserts one section directly under the book's title block. No network calls, nothing stored, no tracking.
   TO UNDO: delete this file's script tag from the site footer code. */
(function () {
  var SLUG = 'the-smart-procurement-playbook-for-small-business';
  var p = (location.pathname.replace(/\/+$/, '') || '/').toLowerCase();
  if (p !== '/books/' + SLUG && !window.__GSU_SC_FORCE) return;

  var CRIT = [
    { id: 'cost', name: 'Total Landed Cost', color: '#4C8DF6', w: 29 },
    { id: 'lead', name: 'Lead Time & Agility', color: '#3FBF6E', w: 33 },
    { id: 'rel', name: 'Delivery Reliability', color: '#9B7FE0', w: 25 },
    { id: 'pay', name: 'Payment Terms & Flexibility', color: '#D9A21B', w: 13 }
  ];
  /* Raw 0-100 teaching scores per criterion, in the order cost, lead, rel, pay. */
  var STRAT = [
    { name: 'Consolidated Regional Partner (80/20 Split)', short: 'Consolidated Regional (80/20)', s: [79, 82, 92, 83],
      note: 'Balanced TCO performer for core recurring categories with lower supply-chain fragility.' },
    { name: 'Local Agile Distributor', short: 'Local Agile Distributor', s: [62, 94, 88, 80],
      note: 'Fast, flexible replenishment from a nearby distributor, at a modest price premium.' },
    { name: 'National GPO Contract', short: 'National GPO Contract', s: [84, 76, 86, 73],
      note: 'Pre-negotiated national pricing and terms with little admin work, but less flexible on rush needs.' },
    { name: 'Low-Cost Offshore Bulk', short: 'Low-Cost Offshore Bulk', s: [93, 32, 60, 35],
      note: 'Lowest unit price on large orders, but long lead times, upfront cash and higher disruption risk.' }
  ];
  var PRESETS = [
    { name: 'Balanced SMB Default', w: [29, 33, 25, 13] },
    { name: 'Cash-Constrained Startup', w: [40, 15, 15, 30] },
    { name: 'Zero-Downtime Operations', w: [15, 30, 45, 10] }
  ];

  var css = '#gsu-sc{box-sizing:border-box;max-width:1100px;margin:28px auto;padding:0 16px;font-family:Georgia,serif;color:#F5F1E8}' +
    '#gsu-sc *{box-sizing:border-box}' +
    '#gsu-sc .sc-k{font-family:Arial,sans-serif;font-size:13px;letter-spacing:.2em;text-transform:uppercase;color:#C9A84C;margin:0 0 6px}' +
    '#gsu-sc h2{font-size:28px;line-height:1.2;margin:0 0 6px;color:#F5F1E8;font-weight:700}' +
    '#gsu-sc .sc-sub{font-size:17px;line-height:1.5;color:#cfc9b8;margin:0 0 18px}' +
    '#gsu-sc .sc-card{background:#111;border:1px solid rgba(201,168,76,.35);border-radius:22px;padding:20px 22px;margin:0 0 16px}' +
    '#gsu-sc .sc-top{display:flex;gap:18px;justify-content:space-between;align-items:flex-start;flex-wrap:wrap}' +
    '#gsu-sc .sc-lbl{font-family:Arial,sans-serif;font-size:13px;color:#a9a392;margin:0 0 4px}' +
    '#gsu-sc .sc-win{font-size:24px;font-weight:700;line-height:1.25;margin:0}' +
    '#gsu-sc .sc-score{font-family:"Courier New",monospace;font-size:48px;line-height:1;color:#F5F1E8}' +
    '#gsu-sc .sc-score small{font-size:16px;color:#a9a392}' +
    '#gsu-sc .sc-note{border-top:1px solid rgba(255,255,255,.14);margin-top:14px;padding-top:12px;display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;font-size:16px;line-height:1.5;color:#e4dfd0}' +
    '#gsu-sc .sc-gap{font-family:Arial,sans-serif;font-size:14px;color:#a9a392;white-space:nowrap}' +
    '#gsu-sc .sc-chips{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 16px}' +
    '#gsu-sc .sc-chip{font-family:Arial,sans-serif;font-size:14px;color:#F5F1E8;background:#222;border:1px solid #3a3a3a;border-radius:999px;padding:9px 16px;cursor:pointer}' +
    '#gsu-sc .sc-chip:hover,#gsu-sc .sc-chip:focus-visible{border-color:#C9A84C;outline:none}' +
    '#gsu-sc .sc-chip.on{background:#C9A84C;color:#000;border-color:#C9A84C;font-weight:700}' +
    '#gsu-sc .sc-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px 34px}' +
    '#gsu-sc .sc-row{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 6px;font-family:Arial,sans-serif;font-size:15px}' +
    '#gsu-sc .sc-dot{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:9px;vertical-align:-1px}' +
    '#gsu-sc .sc-pct{background:#2a2a2a;border-radius:999px;padding:4px 12px;font-size:15px;min-width:52px;text-align:center}' +
    '#gsu-sc input[type=range]{width:100%;height:30px;accent-color:#C9A84C;cursor:pointer;margin:0}' +
    '#gsu-sc .sc-bars{margin:8px 0 0}' +
    '#gsu-sc .sc-bar{display:grid;grid-template-columns:minmax(120px,210px) 1fr 54px;align-items:center;gap:12px;padding:7px 8px;border-radius:12px;cursor:pointer;font-family:Arial,sans-serif;font-size:14px}' +
    '#gsu-sc .sc-bar:hover,#gsu-sc .sc-bar:focus-visible,#gsu-sc .sc-bar.sel{background:#1d1d1d;outline:none}' +
    '#gsu-sc .sc-bar:focus-visible{box-shadow:0 0 0 2px #C9A84C}' +
    '#gsu-sc .sc-track{display:flex;height:30px;background:#1a1a1a;border-radius:10px;overflow:hidden;gap:2px}' +
    '#gsu-sc .sc-seg{height:100%;transition:width .25s}' +
    '#gsu-sc .sc-tot{font-family:"Courier New",monospace;font-size:15px;text-align:right}' +
    '#gsu-sc .sc-axis{display:grid;grid-template-columns:minmax(120px,210px) 1fr 54px;gap:12px;padding:0 8px;font-family:"Courier New",monospace;font-size:13px;color:#a9a392}' +
    '#gsu-sc .sc-axis div:nth-child(2){display:flex;justify-content:space-between}' +
    '#gsu-sc .sc-ins{background:#0b0b0b;border:1px solid #2c2c2c;border-radius:14px;padding:14px 16px;margin:14px 0 0;font-family:Arial,sans-serif;font-size:15px;line-height:1.6}' +
    '#gsu-sc .sc-ins b{color:#C9A84C}' +
    '#gsu-sc table{width:100%;border-collapse:collapse;margin:8px 0 0;font-size:14px}' +
    '#gsu-sc th,#gsu-sc td{text-align:left;padding:5px 8px;border-bottom:1px solid #262626}' +
    '#gsu-sc td.n,#gsu-sc th.n{text-align:right;font-family:"Courier New",monospace}' +
    '#gsu-sc .sc-leg{display:flex;flex-wrap:wrap;gap:8px 22px;margin:14px 0 0;font-family:Arial,sans-serif;font-size:14px;font-style:italic;color:#cfc9b8}' +
    '#gsu-sc .sc-foot{font-family:Arial,sans-serif;font-size:13px;line-height:1.55;color:#a9a392;margin:12px 0 0}' +
    '@media(max-width:700px){#gsu-sc .sc-grid{grid-template-columns:1fr}#gsu-sc .sc-bar,#gsu-sc .sc-axis{grid-template-columns:1fr 44px}#gsu-sc .sc-bar .sc-name{grid-column:1/-1}#gsu-sc .sc-axis div:first-child{display:none}#gsu-sc .sc-score{font-size:38px}}';

  var raw = CRIT.map(function (c) { return c.w; });
  var sel = 0, preset = 0;

  function weights() {
    var sum = raw.reduce(function (a, b) { return a + b; }, 0) || 1;
    return raw.map(function (v) { return v / sum * 100; });
  }
  function rank() {
    var w = weights();
    var rows = STRAT.map(function (s, i) {
      var parts = s.s.map(function (v, k) { return v * w[k] / 100; });
      return { i: i, parts: parts, total: parts.reduce(function (a, b) { return a + b; }, 0) };
    });
    rows.sort(function (a, b) { return b.total - a.total; });
    return { rows: rows, w: w };
  }
  function f1(x) { return (Math.round(x * 10) / 10).toFixed(1); }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  var root = document.createElement('section');
  root.id = 'gsu-sc';
  root.setAttribute('aria-label', 'SMB Sourcing Strategy Comparator, an interactive teaching aid');
  root.innerHTML = '<style>' + css + '</style>' +
    '<p class="sc-k">Interactive teaching aid · Deep Research</p>' +
    '<h2>SMB Sourcing Strategy Comparator</h2>' +
    '<p class="sc-sub">Adjust the priority weights to rank four procurement models by weighted composite score.</p>' +
    '<div class="sc-card" id="sc-hero" aria-live="polite"></div>' +
    '<div class="sc-card"><p class="sc-lbl">Priority Presets</p><div class="sc-chips" id="sc-chips"></div><div class="sc-grid" id="sc-sliders"></div></div>' +
    '<div class="sc-card"><h2 style="font-size:22px">Weighted Composite Ranking</h2>' +
    '<p class="sc-lbl">Hover, tap, or use the up and down arrow keys on a bar to inspect raw and weighted scores.</p>' +
    '<div class="sc-bars" id="sc-bars" role="listbox" aria-label="Strategies ranked by weighted score"></div>' +
    '<div class="sc-axis"><div></div><div><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div><div></div></div>' +
    '<div class="sc-ins" id="sc-ins"></div><div class="sc-leg" id="sc-leg"></div>' +
    '<p class="sc-foot">Teaching estimates for a typical small business, not measurements of any real supplier. Change the weights to match your own priorities, then test the result against real quotes. A Global Sovereign University teaching aid for The Smart Procurement Playbook for Small Business.</p></div>';

  var chipsEl = root.querySelector('#sc-chips'), slEl = root.querySelector('#sc-sliders');
  PRESETS.forEach(function (pr, k) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'sc-chip'; b.textContent = pr.name;
    b.addEventListener('click', function () { raw = pr.w.slice(); preset = k; syncSliders(); draw(); });
    chipsEl.appendChild(b);
  });
  var sliders = [], pcts = [];
  CRIT.forEach(function (c, k) {
    var d = document.createElement('div');
    d.innerHTML = '<div class="sc-row"><span><span class="sc-dot" style="background:' + c.color + '"></span>' + c.name + '</span><span class="sc-pct" id="sc-p' + k + '"></span></div>' +
      '<input type="range" min="0" max="100" step="1" value="' + raw[k] + '" id="sc-r' + k + '" aria-label="' + c.name + ' priority weight">';
    slEl.appendChild(d);
  });
  CRIT.forEach(function (c, k) {
    var r = root.querySelector('#sc-r' + k); sliders.push(r); pcts.push(root.querySelector('#sc-p' + k));
    r.addEventListener('input', function () { raw[k] = +r.value; preset = -1; draw(); });
  });
  function syncSliders() { sliders.forEach(function (r, k) { r.value = raw[k]; }); }

  var leg = root.querySelector('#sc-leg');
  CRIT.forEach(function (c) { leg.innerHTML += '<span><span class="sc-dot" style="background:' + c.color + '"></span>' + c.name + '</span>'; });

  function draw() {
    var R = rank(), top = R.rows[0], second = R.rows[1];
    pcts.forEach(function (el, k) { el.textContent = Math.round(R.w[k]) + '%'; });
    [].forEach.call(chipsEl.children, function (b, k) { b.className = 'sc-chip' + (k === preset ? ' on' : ''); });
    var hero = root.querySelector('#sc-hero');
    hero.innerHTML = '<div class="sc-top"><div><p class="sc-lbl">Top-Ranked Strategy</p><p class="sc-win">' + esc(STRAT[top.i].name) + '</p></div>' +
      '<div class="sc-score">' + f1(top.total) + '<small> / 100</small></div></div>' +
      '<div class="sc-note"><span>' + esc(STRAT[top.i].note) + '</span><span class="sc-gap">+' + f1(top.total - second.total) + ' pts over #2</span></div>';
    var bars = root.querySelector('#sc-bars'); bars.innerHTML = '';
    R.rows.forEach(function (row, pos) {
      var el = document.createElement('div');
      el.className = 'sc-bar' + (row.i === sel ? ' sel' : '');
      el.tabIndex = 0; el.setAttribute('role', 'option'); el.setAttribute('aria-selected', row.i === sel ? 'true' : 'false');
      el.dataset.i = row.i; el.dataset.pos = pos;
      el.setAttribute('aria-label', STRAT[row.i].short + ', rank ' + (pos + 1) + ', score ' + f1(row.total));
      var segs = row.parts.map(function (v, k) { return '<div class="sc-seg" style="width:' + v + '%;background:' + CRIT[k].color + '"></div>'; }).join('');
      el.innerHTML = '<span class="sc-name">' + esc(STRAT[row.i].short) + '</span><div class="sc-track">' + segs + '</div><span class="sc-tot">' + f1(row.total) + '</span>';
      el.addEventListener('mouseenter', function () { sel = row.i; inspect(R); mark(); });
      el.addEventListener('click', function () { sel = row.i; inspect(R); mark(); });
      el.addEventListener('focus', function () { sel = row.i; inspect(R); mark(); });
      el.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0; if (!d) return;
        e.preventDefault(); var n = bars.children[pos + d]; if (n) n.focus();
      });
      bars.appendChild(el);
    });
    inspect(R);
  }
  function mark() {
    [].forEach.call(root.querySelectorAll('.sc-bar'), function (b) {
      var on = +b.dataset.i === sel; b.classList.toggle('sel', on); b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }
  function inspect(R) {
    var row = R.rows.filter(function (r) { return r.i === sel; })[0] || R.rows[0];
    var t = '<b>' + esc(STRAT[row.i].name) + '</b> scores <b>' + f1(row.total) + '</b>. Raw score x your weight = points:' +
      '<table><tr><th>Priority</th><th class="n">Raw</th><th class="n">Weight</th><th class="n">Points</th></tr>';
    CRIT.forEach(function (c, k) {
      t += '<tr><td><span class="sc-dot" style="background:' + c.color + '"></span>' + c.name + '</td><td class="n">' + STRAT[row.i].s[k] +
        '</td><td class="n">' + Math.round(R.w[k]) + '%</td><td class="n">' + f1(row.parts[k]) + '</td></tr>';
    });
    root.querySelector('#sc-ins').innerHTML = t + '</table>';
  }

  function place() {
    if (document.getElementById('gsu-sc')) return true;
    var hero = document.querySelector('.bt-hero-grid');
    if (!hero || !hero.parentNode) return false;
    hero.parentNode.insertBefore(root, hero.nextSibling);
    draw();
    return true;
  }
  function go() { if (!place()) { var n = 0, t = setInterval(function () { if (place() || ++n > 40) clearInterval(t); }, 250); } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();

}catch(e){try{console.error('GSU site bundle part 08.js',e)}catch(_){}}
/* ---- part 09.js ---- */
try{
/* GSU Tour Stops 1.0.0 (Dec 10 2026, the AEO chat). The Chancellor, Dec 10, 8:33 pm: "Yes to the additional Campus Tour innovations."
   Adds five stops to the site-wide "Take the Campus Tour" menu, the teaching tools built Dec 10 for the searches that reach the trade pages:
     The Lumber Yard (/residential-framing-class#lumber-yard), The Wall Bench (/residential-framing-class#wall-bench),
     The Meter Bench (/residential-electrical-class#meter-bench), The HVAC Practice Test (/hvac-class#hvac-practice-test),
     The Fix-It Bench (/plumbing-class#fix-it-bench).
   They go at the end of the last column, BEFORE The Class Bank, which gsu-class-bank-links keeps as the last stop (the Chancellor's
   Dec 4 ruling) and which renumbers every stop in order; this script numbers its own stops the same way so the menu is right even
   before that script runs. Each stop is added once (data-gtm-add), never twice. Reads nothing, stores nothing, changes nothing else.
   Hosted on the read site; loaded from the site footer code (site scripts are at Webflow's 15-script limit). TO UNDO: delete its tag. */
(function(){
'use strict';
var ADD=[
 ['lumber-yard','The Lumber Yard','/residential-framing-class#lumber-yard'],
 ['wall-bench','The Wall Bench','/residential-framing-class#wall-bench'],
 ['meter-bench','The Meter Bench','/residential-electrical-class#meter-bench'],
 ['hvac-practice-test','The HVAC Practice Test','/hvac-class#hvac-practice-test'],
 ['fix-it-bench','The Fix-It Bench','/plumbing-class#fix-it-bench']
];
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function place(){
 var li=document.querySelector('nav.gn li.gtm');if(!li)return false;
 var cols=li.querySelectorAll('.mega-col');if(!cols.length)return false;
 var last=cols[cols.length-1];
 var cb=last.querySelector('a[data-gtm-cb]');
 var anchors=ADD.map(function(s){var a=li.querySelector('a[data-gtm-add="'+s[0]+'"]');
  if(!a){a=document.createElement('a');a.href=s[2];a.setAttribute('data-gtm-add',s[0]);a.setAttribute('role','menuitem');a.innerHTML='<i aria-hidden="true"></i>'+esc(s[1])}
  return a});
 /* the five stay together and in order; they are placed once, before The Class Bank when it is there, and left alone after that
    (other scripts own the last place and the one before it; fighting them would churn the menu every tick) */
 var tail=cb&&cb.parentNode===last?cb:null,ok=true;
 anchors.forEach(function(a,k){if(!a.parentNode)ok=false;else if(k<anchors.length-1&&a.nextElementSibling!==anchors[k+1])ok=false});
 if(!ok){anchors.forEach(function(a){if(tail)last.insertBefore(a,tail);else last.appendChild(a)})}
 /* number every stop in menu order from the first stop's own number */
 var stops=[].slice.call(li.querySelectorAll('.mega-col a')).filter(function(x){var i=x.querySelector('i');return i&&(/^\d+$/.test(i.textContent.trim())||x.hasAttribute('data-gtm-add')||x.hasAttribute('data-gtm-cb'))});
 if(stops.length){var n=parseInt(stops[0].querySelector('i').textContent,10)||1;
  stops.forEach(function(x,k){var i=x.querySelector('i'),v=String(n+k);if(i.textContent!==v)i.textContent=v;var t=x.textContent.replace(/^\d+/,'').trim(),nl='Stop '+v+': '+t;if(x.getAttribute('aria-label')!==nl)x.setAttribute('aria-label',nl)})}
 return true;
}
function run(){var n=0,obs=false,busy=false,t=setInterval(function(){var ok=place();
 if(ok&&!obs&&window.MutationObserver){obs=true;var li=document.querySelector('nav.gn li.gtm');
  new MutationObserver(function(){if(busy)return;busy=true;setTimeout(function(){place();busy=false},80)}).observe(li,{childList:true,subtree:true})}
 if((ok&&n>25)||++n>150)clearInterval(t)},200)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();

}catch(e){try{console.error('GSU site bundle part 09.js',e)}catch(_){}}
/* ---- part 10.js ---- */
try{
/* GSU Class Bank links 1.0.1 (Dec 4 2026). The Chancellor, Dec 4: the Class Bank earned a Rabbit; its place is #72.
   (1) Site-wide: adds The Class Bank as the LAST stop of the "Take the Campus Tour" menu, after every other stop
       has loaded, and keeps every stop numbered in order (1.0.0 sat at 53 and pushed later stops down by one).
   (2) On /homeschool only: a card for The Little Economy with its cover, the free Class Bank game,
       the free parent and teacher lesson plan, and the book link, placed above "Free Homeschool Lesson Plans".
   Each part checks for its own output and never draws twice. No tracking, nothing stored. */
(function(){
var R='https://read.globalsovereignuniversity.org/';
function addStop(){
 var li=document.querySelector('nav.gn li.gtm');if(!li)return false;
 var cols=li.querySelectorAll('.mega-col');if(!cols.length)return false;
 var a=li.querySelector('a[data-gtm-cb]');
 if(!a){a=document.createElement('a');a.href=R+'class-bank.html';a.setAttribute('data-gtm-cb','1');a.setAttribute('role','menuitem');a.innerHTML='<i aria-hidden="true"></i>The Class Bank'}
 var last=cols[cols.length-1];
 if(last.lastElementChild!==a)last.appendChild(a);
 // number every stop in menu order, starting from the first stop's own number
 var stops=[].slice.call(li.querySelectorAll('.mega-col a')).filter(function(x){var i=x.querySelector('i');return i&&(/^\d+$/.test(i.textContent.trim())||x===a)});
 if(!stops.length)return true;
 var n=parseInt(stops[0].querySelector('i').textContent,10)||1;
 stops.forEach(function(x,k){var i=x.querySelector('i'),v=String(n+k);if(i.textContent!==v)i.textContent=v;var lab=x.getAttribute('aria-label');var t=x.textContent.replace(/^\d+/,'').trim();var nl='Stop '+v+': '+t;if(lab!==null&&lab!==nl)x.setAttribute('aria-label',nl);if(x===a&&lab===null)x.setAttribute('aria-label',nl)});
 return true;
}
function addCard(){
 if(location.pathname.replace(/\/+$/,'')!=='/homeschool')return true;
 if(document.getElementById('gsu-le-card'))return true;
 var h=[].slice.call(document.querySelectorAll('h2')).filter(function(x){return /Free Homeschool Lesson Plans/i.test(x.textContent)})[0];
 if(!h)return false;
 var sec=h.closest('section')||h.parentElement;
 var css='#gsu-le-card{background:#000;color:#F5F1E8;border-top:1px solid rgba(212,175,55,.35);border-bottom:1px solid rgba(212,175,55,.35);padding:44px 20px;font-family:Georgia,serif}'+
 '#gsu-le-card .w{max-width:1040px;margin:0 auto;display:flex;gap:32px;align-items:center;flex-wrap:wrap}'+
 '#gsu-le-card img{width:240px;max-width:70vw;border-radius:6px;box-shadow:0 12px 36px rgba(0,0,0,.7)}'+
 '#gsu-le-card .t{flex:1;min-width:280px}#gsu-le-card .k{font-family:Arial,sans-serif;font-size:.74rem;font-weight:800;letter-spacing:.22em;text-transform:uppercase;color:#D4AF37;margin:0 0 8px}'+
 '#gsu-le-card h2{font-size:2rem;color:#D4AF37;margin:0 0 4px;line-height:1.15}#gsu-le-card .s{font-style:italic;font-size:1.1rem;margin:0 0 14px}'+
 '#gsu-le-card p{font-size:1.05rem;line-height:1.6;margin:0 0 12px}#gsu-le-card .b{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}'+
 '#gsu-le-card a.x{font-family:Arial,sans-serif;font-weight:800;text-decoration:none;border-radius:10px;padding:12px 16px;border:2px solid #D4AF37;color:#D4AF37}'+
 '#gsu-le-card a.x.g{background:#D4AF37;color:#000}#gsu-le-card a.x.r{background:#C8102E;border-color:#C8102E;color:#fff}';
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 var d=document.createElement('section');d.id='gsu-le-card';d.setAttribute('aria-label','The Little Economy and the Class Bank');
 d.innerHTML='<div class="w"><a href="'+R+'the-little-economy.html"><img src="'+R+'img/the-little-economy-cover.jpg" alt="The Little Economy by Dr. Gene A Constant: children running a classroom town with their own money"></a>'+
 '<div class="t"><p class="k">New homeschool project · The Little Economist Trilogy, Book 3</p><h2>The Little Economy</h2><p class="s">How One Classroom Built a Town with Its Own Money</p>'+
 '<p>Room 12 mints its own money, takes jobs, pays rent, opens a bank, holds Market Day, starts businesses and votes on a Common Pot. Then turn your kitchen table into a town with the free Class Bank game: three players is the sweet spot, and every finished game is ranked on the Hall of Fame.</p>'+
 '<div class="b"><a class="x r" href="'+R+'class-bank.html">Play the Class Bank free</a><a class="x g" href="'+R+'class-bank-lesson-plan.pdf">Free lesson plan (PDF)</a><a class="x" href="'+R+'the-little-economy.html">Read Chapter 1 free</a></div></div></div>';
 sec.parentNode.insertBefore(d,sec);return true;
}
function run(){var n=0,obs=false,t=setInterval(function(){var a=addStop(),b=addCard();
 if(a&&!obs&&window.MutationObserver){obs=true;var li=document.querySelector('nav.gn li.gtm'),busy=false;
  new MutationObserver(function(){if(busy)return;busy=true;setTimeout(function(){addStop();busy=false},60)}).observe(li,{childList:true,subtree:true})}
 if((a&&b&&n>50)||++n>150)clearInterval(t)},200)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();

}catch(e){try{console.error('GSU site bundle part 10.js',e)}catch(_){}}
/* ---- part 11.js ---- */
try{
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

}catch(e){try{console.error('GSU site bundle part 11.js',e)}catch(_){}}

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
      d.style.cssText = 'background:#000;border-top:2px solid #C9A84C;border-bottom:2px solid #C9A84C;color:#F5F1E8;text-align:center;font:600 16px/1.45 Arial,sans-serif;padding:10px 14px;margin:0';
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
