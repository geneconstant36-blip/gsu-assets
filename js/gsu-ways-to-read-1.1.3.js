/* GSU Ways to Learn to Read 1.1.3 - Dec 27 2026: ways 03 and 32 now say Chapter 1 is free (owner rule, Dec 23 2026). Nothing else changed. Rollback: gsu-ways-to-read-1.1.2.js.
   GSU Ways to Learn to Read 1.1.2 - Dec 22 2026: the deleted podcast entry is replaced by Farnsworth Reading (count stays 32), and the nightly path
   "Read It Tonight, Use It Tomorrow" (read.globalsovereignuniversity.org/read-it-tonight.html) is offered first on both the page and the band. Rollback: the 1.1.1 file on the Webflow CDN.
   GSU Ways to Learn to Read 1.1.1 - Nov 28 2026 ~7 pm (checker chat): 'Say It Back' and 'Read It Back' renamed 'Two-Way Speech Diagnostics: ...' per the Chancellor (industry name first, GSU's name after). Nothing else changed. NEXT EDIT of this list (e.g. the Reading Claude's H1 'Teach Sam to Read') = 1.1.2.
   Based on 1.1.0 - Nov 28 2026 (checker chat; the Chancellor approved the plan Nov 28 ~3 pm: one plain-English page per way, reachable from the top of the Reading hub).
   1.1.0: (1) each way can carry a LEARN page (its own plain-English page that explains and teaches the way) beside its TRY link (the tool itself);
   cards show "Learn how" and "Try it". Way pages so far: /way-listen-buttons, /way-say-it-back, /way-karaoke-reading, /teachable-agents.
   (2) Four newer ways added: KARAOKE Reading, Read It Back, Word Keeper, Teach to Learn (Teachable Agents / Teach Sam). The book
   "28 Ways to Learn to Read" covers the first 28; the page says so. (3) Fixes: "Listen buttons" and "Say It Back" opened one book page
   (/books/the-forensic-equalizer); they now open their own way pages. (4) BAND MODE: on any page with <div id="wr-band">, draws the
   short six-group index (used at the top of /readification). One list feeds both, so a way added here shows in both places.
   Rule kept from 1.0.x: every item links to a live page, checked before it is listed. Rollback: 6af22873aadfc859907c9bc3_gsu-ways-to-read-1.0.5.js
   ---- 1.0.5 notes ----
   GSU 28 Ways to Learn to Read 1.0.5 - Nov 9 2026 (1.0.5: Read My Paper added, 28 ways; 1.0.4: Library and Applied Learning counts corrected to the live pages; 1.0.3: phonics entry describes the real hub, no voice-recognition claim; 1.0.2: Read With Me added, 27 ways; 1.0.1: literacy-crisis banner, Chancellor's wording, NAEP 2024 figures) - builds /ways-to-read inside #wr-root.
   The literacy headline list, Chancellor's instruction Oct 31 2026. Every item links to a live page;
   each was checked before it was listed. Do not add an item until its page is live. NEW items:
   Daily Five, My Words, My Reading Speed (all at /my-reading), Read With Me (/read-with-me), Read My Paper (/read-my-paper). */
(function(){
'use strict';
var root=document.getElementById('wr-root'),band=document.getElementById('wr-band');if(root&&root.getAttribute('data-built'))root=null;if(band&&band.getAttribute('data-built'))band=null;if(!root&&!band)return;
var G=[
 ['\uD83D\uDD0A','Hear it read to you','Listening comes before reading. Hear the page while your eyes follow.',[
  ['Listen buttons','Every free chapter, lesson and full reader can be read aloud, in GENO\u2019s voice or your own device\u2019s, at the speed you choose.','/library',0,'/way-listen-buttons'],
  ['Read-Along','Each word lights up as it is spoken, and the sentence is shaded, so eyes and ears stay together.','/new-ways-to-learn#nw-read',0,'/way-karaoke-reading'],
  ['Free first chapters','Read or hear Chapter 1 of GSU books free.','/surprise-is-constant-listen'],
  ['Hear it in your language','The language button reads and translates GSU pages into the language you know best.','/language-lab'],
  ['Farnsworth Reading','Hear a phrase at real speed, then say it back. The waits are long at first, and they shrink as you get better.','/farnsworth-reading',1],
  ['KARAOKE Reading','Sing along with songs you know while every word lights up in gold the moment you hear it.','/karaoke-reading',1,'/way-karaoke-reading']]],
 ['\uD83C\uDF99','Say it yourself','Reading out loud is how a reader becomes fluent.',[
  ['Two-Way Speech Diagnostics: Say It Back','Read a sentence aloud on any reading page and see which words came through clearly.','/readification#gsu-read-it-back',0,'/way-say-it-back'],
  ['Daily Five','Five new sentences from GSU books every day, with a streak to keep.','/my-reading#mr-daily',1],
  ['Read With Me','Two people on two devices read the same sentence together. The leader moves on, and the partner\u2019s screen follows.','/read-with-me',1],
  ['Pronunciation Gym','Practice the sounds of words until they feel natural in your mouth.','/linguification#gsu-pron-gym'],
  ['Ask GENO','A free tutor in 83 languages who explains any word or idea in plain words. Say It Back hands GENO the words you missed.','/free-tutor'],
  ['Two-Way Speech Diagnostics: Read It Back','Hear a sentence, read along with it, then read it alone and see which words came through. Good, Better, Best, and it never runs out.','/readification#gsu-read-it-back',1,'/way-say-it-back']]],
 ['\u2B50','Build your words','Every word you own makes the next page easier.',[
  ['Word Dictionary','Press the ? button at the top of any page, then double-click a word to see what it means.','/new-ways-to-learn'],
  ['Book flashcards','The key words of each book, on cards that bring back the ones you missed.','/new-ways-to-learn#nw-cards'],
  ['My Words','The exact words that tripped you up, from every page you read, in one private deck. Print them, too.','/my-reading#mr-words',1],
  ['Phonics & Adult Literacy','The phonics hub: the Decoding Gauntlet, the Nine Labs and GENO by voice, for the sounds behind the letters.','/phonics'],
  ['Adult Literacy Lab','Break long words into parts in ten seconds. Private, at your own pace.','/adult-literacy-lab'],
  ['The Reading Arsenal','Nine interactive labs for phonics and reading.','/reading-arsenal'],
  ['Spelling','Patterns, rules and word roots that make spelling stick.','/spellification'],
  ['Word Keeper','The words you missed come back just before you would forget them, until they are yours for good.','/readification#gsu-word-keeper',1]]],
 ['\uD83D\uDD0D','Understand what you read','Reading is understanding, not only sounding out.',[
  ['The Comprehension Bridge','A free, guided program for reading deeply, with no grades.','/comprehension-bridge'],
  ['The Reading hub','Learn to read, teach reading and build comprehension at any age.','/readification'],
  ['The Writing hub','Sentences, paragraphs and clear thinking on the page. Writing makes readers.','/writification'],
  ['The Forensic Equalizer','Seven free tools to take a document or system apart until it makes sense.','/forensic-equalizer'],
  ['Read My Paper','Paste or photograph a lease, a bill or a letter. Hear it read aloud, then get it explained in plain words before you sign.','/read-my-paper',1],
  ['Applied Learning','Sixty-six free activities in reading, reasoning and more.','/games'],
  ['Every Way We Speak','A free twelve-lesson class on every channel of human communication.','/every-way-class'],
  ['Teach to learn','Teach it to someone else and you learn it better yourself. Find the mistake in Sam\u2019s work and show him how to fix it.','/mathification#gsu-teach-sam',1,'/teachable-agents']]],
 ['\uD83D\uDCC8','Check your progress','Seeing your own climb is what keeps you climbing.',[
  ['Grade Level Check','A free, private reading check for grades 4 to 8. No account; nothing leaves your browser.','https://read.globalsovereignuniversity.org/grade-level-check.html'],
  ['My Reading Speed','Your words read correctly per minute, week by week, saved only on your device.','/my-reading#mr-speed',1],
  ['The timed challenges','The Reading Sprint, the Decoding Gauntlet, Spell It Cold and Sentence Surgery.','/readification#gsu-reading-sprint']]],
 ['\uD83D\uDCDA','Read freely','The more you read, the better you read.',[
  ['The GSU Library','More than 330 GSU books in one place. Chapter 1 is free to read.','/library']]]
];
var RIT='https://read.globalsovereignuniversity.org/read-it-tonight.html';
var total=0;G.forEach(function(g){total+=g[3].length});
if(band){band.setAttribute('data-built','1');
 var bc=document.createElement('style');bc.textContent=
 '#wrb{background:#000;color:#F5F1E8;font-family:Georgia,"Times New Roman",serif;border-top:2px solid #C9A84C;border-bottom:2px solid #C9A84C}#wrb *{box-sizing:border-box}'+
 '#wrb .w{max-width:1040px;margin:0 auto;padding:30px 18px 26px}#wrb .k{font-family:Arial,sans-serif;color:#C9A84C;letter-spacing:.18em;font-size:13px;text-transform:uppercase;font-weight:bold;margin:0 0 6px}'+
 '#wrb h2{color:#F2C14E;font-size:clamp(26px,4.4vw,38px);line-height:1.12;margin:0 0 8px}#wrb .lead{font-size:18px;line-height:1.55;margin:0 0 18px;color:#ddd6c6}'+
 '#wrb .g{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px}#wrb .row{border:1px solid rgba(201,168,76,.35);border-radius:10px;padding:14px 16px}'+
 '#wrb .row h3{font-size:19px;margin:0 0 4px}#wrb .row h3 a{color:#F2C14E;text-decoration:none}#wrb .row p{margin:0 0 8px;font-size:15px;color:#bdb7a8;line-height:1.45}'+
 '#wrb .row ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px}#wrb .row li a{display:inline-block;font-family:Arial,sans-serif;font-size:14px;color:#F5F1E8;border:1px solid #3a3115;border-radius:16px;padding:5px 10px;text-decoration:none}'+
 '#wrb .row li a:hover{border-color:#C9A84C;color:#F2C14E}#wrb .row li a.nw{border-color:#D7263D}#wrb .row li a.nw:after{content:" NEW";color:#ff6b6b;font-weight:bold;font-size:11px}'+
 '#wrb .go{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}#wrb .go a{display:inline-block;font-family:Arial,sans-serif;font-weight:bold;font-size:16px;border-radius:8px;padding:12px 18px;text-decoration:none;border:2px solid #C9A84C;color:#F2C14E}#wrb .go a.solid{background:#C9A84C;color:#000}';
 document.head.appendChild(bc);
 var bh='<section id="wrb" aria-labelledby="wrb-h"><div class="w"><p class="k">Start here \u00b7 the Reading hub</p><h2 id="wrb-h">'+total+' free ways to learn to read, in one place</h2>'+
 '<p class="lead">Everyone learns differently. Pick the way that fits you today. Each one opens a plain-English page that explains it and shows you where to try it, free, with no account.</p><div class="g">';
 G.forEach(function(g,i){bh+='<div class="row"><h3><a href="/ways-to-read#wr-g'+i+'">'+g[1]+'</a></h3><p>'+g[2]+'</p><ul>';
  g[3].forEach(function(it){bh+='<li><a'+(it[3]?' class="nw"':'')+' href="'+(it[4]||it[2])+'">'+it[0]+'</a></li>'});bh+='</ul></div>'});
 bh+='</div><div class="go"><a class="solid" href="'+RIT+'">Start tonight: 15 minutes, read out loud to you</a><a href="/ways-to-read">See all '+total+' ways, explained</a><a href="/readification#reading-challenges">If reading has always been hard, start here</a><a href="/books/28-ways-to-learn-to-read">The book: 28 Ways to Learn to Read</a></div></div></section>';
 band.innerHTML=bh;
}
if(!root)return;root.setAttribute('data-built','1');
var css=document.createElement('style');css.textContent=
'#wr{background:#000;color:#F5F1E8;font-family:Georgia,"Times New Roman",serif;padding:34px 16px 70px}#wr .w{max-width:980px;margin:0 auto}'+
'#wr .kick{color:#6DBFA9;font-family:Arial,sans-serif;font-size:.76rem;letter-spacing:.24em;text-transform:uppercase;margin:0 0 10px}'+
'#wr h1{font-size:clamp(2.3rem,7.5vw,4.4rem);line-height:1.02;margin:0 0 14px}#wr h1 b{color:#C9A84C}'+
'#wr .lead{font-size:1.2rem;line-height:1.55;color:#ddd6c6;max-width:760px}'+
'#wr .tags{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0 4px}#wr .tags span{font-family:Arial,sans-serif;font-size:.82rem;border:1px solid #C9A84C;color:#C9A84C;border-radius:20px;padding:6px 13px}'+
'#wr .jump{display:flex;flex-wrap:wrap;gap:8px;margin:20px 0 6px}#wr .jump a{font-family:Arial,sans-serif;font-size:.86rem;color:#000;background:#C9A84C;border-radius:20px;padding:8px 14px;text-decoration:none}'+
'#wr .grp{margin:38px 0 0}#wr .grp h2{font-size:1.75rem;color:#C9A84C;margin:0 0 4px}#wr .grp .why{color:#bdb7a8;margin:0 0 14px}'+
'#wr ol{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:12px}'+
'#wr li{border:1px solid rgba(201,168,76,.28);border-left:4px solid #C9A84C;border-radius:10px;padding:14px 16px;position:relative}'+
'#wr li .num{font-family:Arial,sans-serif;color:#6DBFA9;font-size:.8rem;font-weight:700;letter-spacing:.08em}#wr li h3{font-size:1.18rem;margin:2px 0 6px;color:#F5F1E8}'+
'#wr li p{margin:0 0 8px;font-size:.98rem;line-height:1.5;color:#ddd6c6}#wr li a{font-family:Arial,sans-serif;color:#C9A84C;font-size:.9rem;text-decoration:none;font-weight:700}'+
'#wr li .new{position:absolute;top:12px;right:12px;background:#b3261e;color:#fff;font-family:Arial,sans-serif;font-size:.68rem;font-weight:700;letter-spacing:.1em;border-radius:4px;padding:3px 7px}'+
'#wr .crisis{border:2px solid #b3261e;border-radius:14px;padding:22px 24px;margin:0 0 30px;background:linear-gradient(180deg,#140404,#000)}#wr .crisis .ck{font-family:Arial,sans-serif;font-weight:800;color:#e0645c;letter-spacing:.2em;text-transform:uppercase;font-size:.85rem;margin:0 0 8px}#wr .crisis .ch{font-size:clamp(1.5rem,4.2vw,2.3rem);line-height:1.15;color:#F5F1E8;margin:0 0 12px;font-weight:700}#wr .crisis .cs{color:#ddd6c6;font-size:1.05rem;line-height:1.6;margin:0}#wr .crisis b{color:#C9A84C}#wr .crisis a{color:#bdb7a8;font-family:Arial,sans-serif;font-size:.85rem}'+
'#wr .rit{border:3px solid #C9A84C;border-radius:14px;padding:22px 24px;margin:22px 0}#wr .rit h2{color:#FFF5B8;font-size:1.8rem;line-height:1.2;margin:0 0 8px}#wr .rit p{font-size:1.12rem;line-height:1.55;margin:0 0 16px}#wr .rit a{display:inline-block;background:#C9A84C;color:#000;font-family:Arial,sans-serif;font-weight:700;font-size:1.15rem;border-radius:9px;padding:15px 24px;text-decoration:none}'+
'#wr .end{border-top:1px solid rgba(201,168,76,.3);margin-top:44px;padding-top:22px;color:#ddd6c6}';
document.head.appendChild(css);
var n=0,h='<div class="w"><div class="crisis"><p class="ck">Battling America\u2019s literacy crisis</p><p class="ch">A broken system failed a generation of trusting children and parents. GSU is answering.</p><p class="cs">In 2024, <b>40% of America\u2019s fourth graders</b> and <b>one in three eighth graders</b> read below the most basic level on the Nation\u2019s Report Card. For eighth graders, that is the worst result in the test\u2019s history. Those children grow into adults who were passed along without the skill. Every way below is free, for any age, with no account. <a href="https://www.nationsreportcard.gov/reports/reading/2024/g4_8/" rel="noopener" target="_blank">Source: NAEP 2024</a></p></div><p class="kick">Literacy at Global Sovereign University</p>'+
'<h1><b>'+total+'</b> Free Ways to Learn to Read</h1>'+
'<p class="lead">From the first sound of a letter to reading a lease, GSU gives you '+total+' different ways to build your reading. Use one, or use them all. Start wherever you are and climb as high as you want.</p>'+
'<p class="lead" style="font-size:1.02rem">The first 28 are in the book <a href="/books/28-ways-to-learn-to-read" style="color:#C9A84C">28 Ways to Learn to Read</a>; GSU keeps adding. If reading has always been hard for you, start with <a href="/readification#reading-challenges" style="color:#C9A84C">Reading Is Hard for Some Brilliant People</a>.</p>'+
'<div class="rit"><h2>Not sure where to start? Start tonight.</h2><p>Fifteen minutes a night. The page talks to you. You hear one short page, you read it, and you try one of the '+total+' ways. The next day you read one real thing, like a label or a sign.</p><a href="'+RIT+'">Read It Tonight, Use It Tomorrow</a></div><div class="tags"><span>Free, forever</span><span>No account</span><span>Private</span><span>Any age</span><span>Phone or computer</span></div>'+
'<div class="jump">'+G.map(function(g,i){return '<a href="#wr-g'+i+'">'+g[0]+' '+g[1]+' ('+g[3].length+')</a>'}).join('')+'</div>';
G.forEach(function(g,i){h+='<section class="grp" id="wr-g'+i+'"><h2>'+g[0]+' '+g[1]+'</h2><p class="why">'+g[2]+'</p><ol>';
 g[3].forEach(function(it){n++;var ext=/^https?:/.test(it[2]);h+='<li>'+(it[3]?'<span class="new">NEW</span>':'')+'<span class="num">'+(n<10?'0':'')+n+'</span><h3>'+it[0]+'</h3><p>'+it[1]+'</p>'+(it[4]?'<a href="'+it[4]+'">Learn how \u2192</a> &nbsp; <a href="'+it[2]+'">Try it \u2192</a>':'<a href="'+it[2]+'">Open \u2192</a>')+'</li>'});
 h+='</ol></section>'});
h+='<div class="end"><p>Your own record of the new reading tools (your Daily Five streak, your words and your reading speed) lives at <a href="/my-reading" style="color:#C9A84C">My Reading</a>, saved only on your device.</p><p>Speaking tools work best in Chrome and Edge. Global Sovereign University is a tuition-free 501(c)(3) nonprofit, funded by the sale of its founder\u2019s books.</p></div></div>';
var wrap=document.createElement('div');wrap.id='wr';wrap.innerHTML=h;root.appendChild(wrap);
wrap.addEventListener('click',function(e){var a=e.target.closest('[data-geno]');if(!a)return;e.preventDefault();try{document.dispatchEvent(new CustomEvent('geno:open',{cancelable:true}))}catch(x){}});
var ld=document.createElement('script');ld.type='application/ld+json';var items=[];n=0;G.forEach(function(g){g[3].forEach(function(it){n++;items.push({'@type':'ListItem','position':n,'name':it[0],'url':it[2]==='#geno'?'https://www.globalsovereignuniversity.org/language-lab':(/^https?:/.test(it[2])?it[2]:'https://www.globalsovereignuniversity.org'+it[2])})})});
ld.textContent=JSON.stringify({'@context':'https://schema.org','@type':'ItemList','name':total+' Free Ways to Learn to Read at Global Sovereign University','numberOfItems':total,'itemListElement':items});document.head.appendChild(ld);
window.GSUWaysToRead={version:'1.1.3',count:total,groups:G};
})();
