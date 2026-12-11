/* GSU THE MORNING BELL v1.0.0 - Dec 10 2026 (the AEO chat).
   Page: /homeschool. The Search Terms report's biggest homeschool phrase is
   "free homeschool curriculum with daily lesson plans" (130 impressions), with
   "free homeschool curriculum", "free online homeschool programs", "free self
   paced homeschool programs" and "how can i homeschool my child for free" behind
   it. GSU has 45 scripted 30-minute lesson plans and five grade math classes;
   nothing on the page laid them out as DAYS. This does: pick the child's age,
   get twenty school days (four weeks), three lessons a day (language, math,
   the wider world), each a door to the GSU lesson plan or class lesson; mark
   days done on this device; print the week or the whole month.
   Lesson-plan PDFs are the one PDF exception in the Chancellor's rules.
   No account, nothing sent anywhere; the start date and the done marks live in
   localStorage gsu-mb-v1. Fires gsu:tool-used 'morning-bell' once per visit.
   Pure ASCII. Mount: <div id="gsu-mb-mount"></div>. */
(function(){
  'use strict';
  var MOUNT=document.getElementById('gsu-mb-mount'); if(!MOUNT)return;
  var CDN='https://cdn.prod.website-files.com/690a4028667a2e2c27b665d0/';
  var RS='https://read.globalsovereignuniversity.org/lessons/';
  /* [slot, subject, title, lo, hi, note, url]  slot: L=language arts, M=math, W=the wider world. hi 99 = adult */
  var P=[
   ['L','Reading','The Sound Detective',5,99,'hearing sounds',CDN+'6afd987f981e4278a5645847_homeschool-lesson-30-sound-detective.pdf'],
   ['L','Reading','The Code Breaker',6,99,'phonics',CDN+'6afd987f6579859fd7d3f38b_homeschool-lesson-31-code-breaker.pdf'],
   ['L','Spelling','The Sound Map',6,99,'sounds to letters',CDN+'6ad6fd41539bacdb9121d92d_homeschool-lesson-18-sound-map.pdf'],
   ['L','Reading','Smooth, Not Fast',7,99,'fluency',CDN+'6afd98805c91e7b55a65ccd9_homeschool-lesson-32-smooth-not-fast.pdf'],
   ['L','Writing','The Whole Thought',7,99,'the sentence',CDN+'6afd9bca7875813f8cca07cc_homeschool-lesson-35-whole-thought.pdf'],
   ['L','Spelling','The Spelling Forge',7,99,'spelling that sticks',RS+'homeschool-lesson-03-spelling-forge.pdf'],
   ['L','Reading','The Word Collector',8,99,'vocabulary',CDN+'6afd98805c91e7b55a65cce9_homeschool-lesson-33-word-collector.pdf'],
   ['L','Writing','Traffic Signals',8,99,'punctuation',CDN+'6afd9bca3c350b8d8870b449_homeschool-lesson-36-traffic-signals.pdf'],
   ['L','Reading','Who Did What to Whom',8,99,'comprehension',CDN+'6afd9880f32aa945a92925f0_homeschool-lesson-34-who-did-what.pdf'],
   ['L','Writing','Tell Me What Happened',8,99,'telling a story',CDN+'6afd9bca3f721751c4028f77_homeschool-lesson-38-tell-me-what-happened.pdf'],
   ['L','Reading','The Reading Helix Climb',8,99,'all of reading',RS+'reading-helix-climb-lesson-plan.pdf'],
   ['L','Writing','One Idea, Well Kept',9,99,'the paragraph',CDN+'6afd9bca30df08d04ca1223d_homeschool-lesson-37-one-idea.pdf'],
   ['L','Writing','The Second Draft',9,99,'revising',CDN+'6afd9bcb3f721751c4028fe9_homeschool-lesson-39-second-draft.pdf'],
   ['M','Arithmetic','Make Ten',6,99,'adding and subtracting',CDN+'6afd9d369a8c11ea3a1a130b_homeschool-lesson-40-make-ten.pdf'],
   ['M','Arithmetic','Rows and Columns',7,99,'multiplying',CDN+'6afd9d37516dd7d0085c5eaf_homeschool-lesson-41-rows-and-columns.pdf'],
   ['M','Arithmetic','Fair Shares',8,99,'dividing',CDN+'6afd9d37516dd7d0085c5edd_homeschool-lesson-42-fair-shares.pdf'],
   ['M','Arithmetic','Equal Parts',8,99,'fractions',CDN+'6afd9d373f721751c4032adb_homeschool-lesson-43-equal-parts.pdf'],
   ['M','Arithmetic','Dollars and Cents',9,99,'decimals and money',CDN+'6afd9d3728122f76dc78983e_homeschool-lesson-44-dollars-and-cents.pdf'],
   ['M','Money','The Junior Money Climb',6,10,'first money sense',RS+'homeschool-lesson-05-junior-money.pdf'],
   ['M','Math Games','Kids\' Math Games',5,9,'number games, on screen or on paper','/kids-math-games'],
   ['M','Math','The Number Sprint',7,99,'mental math that climbs','/mathification'],
   ['M','Financial Literacy','The Money Climb',13,99,'money that lasts',RS+'homeschool-lesson-04-money.pdf'],
   ['W','Character','The Inner Compass',6,12,'honesty, courage, kindness',CDN+'6ad6fd431fa6e54606592301_homeschool-lesson-26-inner-compass.pdf'],
   ['W','History','Old Glory',6,12,'the flag and its story',CDN+'6ad6fd445afc8d7c96719c2f_homeschool-lesson-29-old-glory.pdf'],
   ['W','Science','The Kitchen Lab',7,14,'real experiments at home',CDN+'6ad6fd42539bacdb9121d975_homeschool-lesson-19-kitchen-lab.pdf'],
   ['W','Geography','The Living Map',7,99,'maps, directions, continents',CDN+'6ad6fd43539bacdb9121d9e3_homeschool-lesson-24-living-map.pdf'],
   ['W','Thinking','The Thinkification Climb',7,99,'thinking tools',RS+'homeschool-lesson-09-thinkification.pdf'],
   ['W','Biology','The Living World',8,14,'cells and ecosystems',CDN+'6ad6fd4246a8ba0fcef76a6d_homeschool-lesson-21-living-world.pdf'],
   ['W','History','The History Detective',8,99,'how we know what happened',CDN+'6ad6fd43f552185deb2511b5_homeschool-lesson-23-history-detective.pdf'],
   ['W','Civics','The Citizen\'s Climb',8,12,'rights and duties, for kids',CDN+'6ad6fd439ac7b88663a8d7df_homeschool-lesson-25-citizens-climb.pdf'],
   ['W','History','The First Americans',8,12,'the first peoples of this land',CDN+'6ad6fd445afc8d7c96719c1a_homeschool-lesson-28-first-americans.pdf'],
   ['W','Geography','The World Climb',8,99,'the whole world, traded',RS+'homeschool-lesson-16-world.pdf'],
   ['W','Science','The Four Sciences Climb',8,99,'science basics',RS+'homeschool-lesson-11-four-sciences.pdf'],
   ['W','Civics','The Civic Workshop',9,99,'the three branches',CDN+'6ad6fd4241d67b3f67b431c2_homeschool-lesson-20-civic-workshop.pdf'],
   ['W','Genetics','The Family Code',9,14,'DNA and heredity',CDN+'6ad6fd43b11d86fd17c6ce2e_homeschool-lesson-22-family-code.pdf'],
   ['W','Character','When No One Is Watching',10,15,'integrity',CDN+'6ad6fd44f552185deb251210_homeschool-lesson-27-no-one-watching.pdf'],
   ['W','Critical Thinking','The Manipulation Gauntlet',11,99,'spotting persuasion tricks',RS+'homeschool-lesson-02-manipulation-gauntlet.pdf'],
   ['W','Clear Thinking','The Sovereign Mind',12,99,'fallacies and logic',RS+'homeschool-lesson-14-sovereign-mind.pdf'],
   ['W','Home Repair','The Steward\'s House',12,99,'home-repair judgment',RS+'homeschool-lesson-01-stewards-house.pdf'],
   ['W','Civics','The Civic Virtue Climb',13,99,'what a citizen owes',RS+'homeschool-lesson-15-civic-virtue.pdf'],
   ['W','Entrepreneurship','The Founders Climb',13,99,'start something',RS+'homeschool-lesson-06-founders.pdf'],
   ['W','Leadership','Leadership & Influence',13,99,'leading without a title',RS+'homeschool-lesson-07-leadership.pdf'],
   ['W','History of Law','The Lawgivers Climb',13,99,'the great lawgivers',RS+'homeschool-lesson-08-lawgivers.pdf'],
   ['W','Practical Skills','The Trades Climb',13,99,'tools and trades',RS+'homeschool-lesson-12-trades.pdf'],
   ['W','Emotional Intelligence','The EQ Climb',13,99,'feelings, read and led',RS+'homeschool-lesson-13-eq.pdf'],
   ['W','Health','The Vitality Climb',13,99,'a body that works',RS+'homeschool-lesson-17-vitality.pdf'],
   ['W','Everyday Law','The Plain Law Climb',16,99,'the law in plain words',RS+'homeschool-lesson-10-plain-law.pdf']
  ];
  /* Grade math classes: ten lessons each, two sittings per lesson across the twenty days. */
  var G={9:{g:4,hub:'/grade-4-math-class',les:function(k){return '/grade-4-math-'+k}},
         10:{g:5,hub:'/grade-5-math-class'},11:{g:6,hub:'/grade-6-math-class'},
         12:{g:7,hub:'/grade-7-math-class'},13:{g:8,hub:'/grade-8-math-class'},14:{g:8,hub:'/grade-8-math-class'},
         15:{g:8,hub:'/grade-8-math-class'},16:{g:8,hub:'/grade-8-math-class'},17:{g:8,hub:'/grade-8-math-class'}};
  var KEY='gsu-mb-v1',DAYS=20,ST={age:9,start:'',done:{}};
  try{var s=JSON.parse(localStorage.getItem(KEY)||'{}');if(s&&typeof s==='object'){if(s.age)ST.age=+s.age;if(s.start)ST.start=s.start;if(s.done)ST.done=s.done}}catch(e){}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}}
  var fired=false;function used(){if(fired)return;fired=true;try{document.dispatchEvent(new CustomEvent('gsu:tool-used',{detail:{tool:'morning-bell'}}))}catch(e){}}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function fits(p,age){return age>=p[3]&&age<=p[4]}
  /* Younger children start with the simplest plans; from 13 up the pool runs from the most grown-up plan down, so Day 1 fits the learner. */
  function pool(slot,age){var a=[];for(var i=0;i<P.length;i++){if(P[i][0]===slot&&fits(P[i],age))a.push(P[i])}a.sort(function(x,y){return age>=13?(y[3]-x[3]):(x[3]-y[3])});return a}
  /* A rotation that never repeats until the pool is used up, then starts a second pass marked Better. */
  function pick(list,n){if(!list.length)return null;var pass=Math.floor(n/list.length);return {p:list[n%list.length],pass:pass}}
  function build(age){
    var L=pool('L',age),M=pool('M',age),W=pool('W',age),days=[];
    /* language arts: reading-heavy order, writing and spelling woven in */
    var Lr=L.filter(function(p){return p[1]==='Reading'}),Lo=L.filter(function(p){return p[1]!=='Reading'});
    var Lseq=[];for(var i=0,r=0,o=0;i<DAYS;i++){if(i%2===0&&r<Lr.length)Lseq.push(Lr[r++]);else if(o<Lo.length)Lseq.push(Lo[o++]);else if(r<Lr.length)Lseq.push(Lr[r++]);else Lseq.push(null)}
    var Lused=Lseq.filter(Boolean);
    for(var d=0;d<DAYS;d++){
      var lang=Lseq[d]||pick(Lused.length?Lused:L,d).p;
      var langPass=Lseq[d]?0:1;
      var math,mathPass=0,gc=G[age];
      if(gc){var k=Math.floor(d/2)+1,sit=(d%2)+1;math={cls:true,g:gc.g,k:k,sit:sit,url:gc.les?gc.les(k):gc.hub,hub:gc.hub}}
      else{var pm=pick(M,d);math=pm?pm.p:null;mathPass=pm?pm.pass:0}
      var pw=pick(W,d);
      days.push({n:d+1,lang:lang,langPass:langPass,math:math,mathPass:mathPass,world:pw?pw.p:null,worldPass:pw?pw.pass:0});
    }
    return days;
  }
  function weekdaysSince(iso){
    if(!iso)return 0;var a=new Date(iso+'T12:00:00'),b=new Date();b.setHours(12,0,0,0);if(isNaN(a))return 0;
    var n=0,t=new Date(a);while(t<b){t.setDate(t.getDate()+1);var w=t.getDay();if(w!==0&&w!==6)n++;if(n>400)break}return n;
  }
  function today(){var n=weekdaysSince(ST.start);return Math.min(DAYS,n+1)}
  function nice(iso){try{var d=new Date(iso+'T12:00:00');return d.toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'})}catch(e){return iso}}
  function todayISO(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
  function passTag(pass){return pass>0?'<span class="mb-pass">second pass: go for Better</span>':''}
  function lessonRow(tag,p,pass){
    if(!p)return '<div class="mb-les"><span class="mb-tag">'+tag+'</span><span class="mb-t">Free choice today: pick any lesson plan below.</span></div>';
    return '<div class="mb-les"><span class="mb-tag">'+tag+'</span><a class="mb-t" href="'+esc(p[6])+'" target="_blank" rel="noopener">'+esc(p[2])+'</a><span class="mb-n">'+esc(p[1])+' &middot; '+esc(p[5])+' &middot; 30 min</span>'+passTag(pass)+'</div>';
  }
  function mathRow(m,pass){
    if(!m)return lessonRow('MATH',null,0);
    if(m.cls)return '<div class="mb-les"><span class="mb-tag">MATH</span><a class="mb-t" href="'+esc(m.url)+'">Grade '+m.g+' Math, Lesson '+m.k+' of 10'+(m.sit===2?' (second sitting)':'')+'</a><span class="mb-n">'+(ST.age>=15?'the free GSU class, the foundation every trade exam assumes':'the free GSU class')+' &middot; '+(m.sit===1?'read the lesson and work the examples':'finish the practice and take the lesson check')+' &middot; 30 min</span></div>';
    return lessonRow('MATH',m,pass);
  }
  function dayCard(day,isToday,print){
    var done=!!ST.done[day.n];
    return '<article class="mb-day'+(isToday?' today':'')+(done?' done':'')+'" data-day="'+day.n+'">'+
      '<header><span class="mb-dn">Day '+day.n+'</span><span class="mb-wk">Week '+(Math.floor((day.n-1)/5)+1)+', '+['Monday','Tuesday','Wednesday','Thursday','Friday'][(day.n-1)%5]+'</span>'+(isToday?'<span class="mb-today">today</span>':'')+
      (print?'':'<label class="mb-done"><input type="checkbox" '+(done?'checked':'')+' aria-label="Day '+day.n+' done"> done</label>')+'</header>'+
      lessonRow('LANGUAGE',day.lang,day.langPass)+mathRow(day.math,day.mathPass)+lessonRow('THE WORLD',day.world,day.worldPass)+
      '</article>';
  }
  var CSS='.mb{background:#000;color:#F5F1E8;font-family:Georgia,"Times New Roman",serif;padding:56px 20px 64px;border-top:1px solid rgba(201,168,76,.22)}.mb *{box-sizing:border-box}.mb .in{max-width:1140px;margin:0 auto}'+
  '.mb .eb{color:#C9A84C;font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:.22em;text-transform:uppercase;margin:0 0 10px}.mb h2{font-size:2.1rem;line-height:1.12;margin:0 0 10px;color:#F5F1E8}.mb .lede{color:#d8d2c4;font-size:1.06rem;line-height:1.6;max-width:760px;margin:0 0 22px}'+
  '.mb .ctl{display:flex;flex-wrap:wrap;gap:12px 18px;align-items:flex-end;background:#000;border:1px solid rgba(201,168,76,.35);border-radius:12px;padding:16px 18px;margin:0 0 22px}.mb label.f{display:flex;flex-direction:column;gap:6px;font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#C9A84C;letter-spacing:.06em;text-transform:uppercase}'+
  '.mb select,.mb input[type=date]{font:16px Georgia,serif;color:#F5F1E8;background:#000;border:1px solid rgba(201,168,76,.6);border-radius:8px;padding:9px 12px;min-width:150px}.mb .btn{font:700 15px Arial,Helvetica,sans-serif;background:#C9A84C;color:#000;border:0;border-radius:8px;padding:12px 18px;cursor:pointer}.mb .btn.ghost{background:transparent;color:#C9A84C;border:1px solid #C9A84C}.mb .btn:hover{filter:brightness(1.08)}'+
  '.mb .sum{color:#d8d2c4;font-size:15px;margin:0 0 18px;line-height:1.55}.mb .sum b{color:#C9A84C}'+
  '.mb .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}.mb .mb-day{background:#000;border:1px solid rgba(201,168,76,.3);border-radius:12px;padding:14px 16px 12px}.mb .mb-day.today{border-color:#C9A84C;box-shadow:0 0 0 1px #C9A84C inset}.mb .mb-day.done{opacity:.62}'+
  '.mb .mb-day header{display:flex;flex-wrap:wrap;align-items:baseline;gap:8px 12px;border-bottom:1px solid rgba(201,168,76,.22);padding:0 0 8px;margin:0 0 10px}.mb .mb-dn{font-size:1.25rem;color:#C9A84C}.mb .mb-wk{font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#a9a293;letter-spacing:.06em;text-transform:uppercase}.mb .mb-today{font-family:Arial,Helvetica,sans-serif;font-size:11px;background:#C9A84C;color:#000;border-radius:999px;padding:2px 9px;letter-spacing:.1em;text-transform:uppercase}'+
  '.mb .mb-done{margin-left:auto;font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#d8d2c4;display:flex;gap:6px;align-items:center;cursor:pointer}.mb .mb-done input{width:17px;height:17px;accent-color:#C9A84C}'+
  '.mb .mb-les{display:grid;grid-template-columns:92px 1fr;gap:2px 10px;padding:7px 0;border-bottom:1px dashed rgba(201,168,76,.16)}.mb .mb-les:last-child{border-bottom:0}.mb .mb-tag{grid-row:1/span 3;font-family:Arial,Helvetica,sans-serif;font-size:10.5px;letter-spacing:.14em;color:#C9A84C;padding-top:4px}.mb .mb-t{color:#F5F1E8;font-size:1.02rem;line-height:1.3;text-decoration:none}.mb a.mb-t:hover{color:#C9A84C;text-decoration:underline}.mb .mb-n{color:#a9a293;font-size:13px;line-height:1.4}.mb .mb-pass{font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#6DBFA9;letter-spacing:.06em}'+
  '.mb .foot{color:#a9a293;font-size:14px;line-height:1.6;margin:22px 0 0;max-width:820px}.mb .foot a{color:#C9A84C}'+
  '@media(max-width:700px){.mb{padding:40px 14px 48px}.mb h2{font-size:1.6rem}.mb .mb-les{grid-template-columns:78px 1fr}.mb select,.mb input[type=date]{min-width:120px}}'+
  '@media print{.mb .ctl,.mb .mb-done,.mb .foot{display:none}}';
  var root=document.createElement('section');root.className='mb';root.id='morning-bell';root.setAttribute('aria-labelledby','mb-h');
  MOUNT.appendChild(root);
  var st=document.createElement('style');st.textContent=CSS;root.appendChild(st);
  var ages='';for(var a=5;a<=17;a++)ages+='<option value="'+a+'"'+(a===ST.age?' selected':'')+'>'+a+' years old</option>';
  root.insertAdjacentHTML('beforeend','<div class="in">'+
   '<p class="eb">Daily lesson plans, free</p><h2 id="mb-h">The Morning Bell</h2>'+
   '<p class="lede">A free homeschool curriculum with daily lesson plans, laid out as days. Pick your child\'s age and the bell rings twenty school days, four weeks, three lessons a day: language, math, and the wider world. Every lesson is one of GSU\'s scripted 30-minute plans or a lesson of the free grade math class. Open it and teach; mark the day done; print the week and put it on the refrigerator.</p>'+
   '<div class="ctl"><label class="f">Child\'s age<select id="mb-age">'+ages+'</select></label>'+
   '<label class="f">Day 1 is<input type="date" id="mb-start" value="'+esc(ST.start||todayISO())+'"></label>'+
   '<button class="btn" id="mb-go" type="button">Ring the bell</button>'+
   '<button class="btn ghost" id="mb-print-week" type="button">Print this week</button>'+
   '<button class="btn ghost" id="mb-print-all" type="button">Print all 20 days</button></div>'+
   '<p class="sum" id="mb-sum"></p><div class="grid" id="mb-grid"></div>'+
   '<p class="foot">Not sure which age to pick? Take the free <a href="https://read.globalsovereignuniversity.org/grade-level-check.html">Grade Level Check</a> first and choose the age that matches the result, not the birthday. Two children? Ring the bell once for each age and print both weeks. When the twenty days are done, ring it again: the plans rotate, and the second pass aims for Better. Everything here is free; the lesson plans are the only PDFs on GSU, by the Chancellor\'s rule.</p>'+
  '</div>');
  var sel=root.querySelector('#mb-age'),startIn=root.querySelector('#mb-start'),grid=root.querySelector('#mb-grid'),sum=root.querySelector('#mb-sum');
  var days=[];
  function render(){
    days=build(ST.age);var t=today(),doneN=0;for(var k in ST.done){if(ST.done[k])doneN++}
    var h='';for(var i=0;i<days.length;i++)h+=dayCard(days[i],days[i].n===t,false);
    grid.innerHTML=h;
    var gc=G[ST.age];
    sum.innerHTML='<b>Age '+ST.age+':</b> twenty days, sixty lessons'+(gc?', with the free <a href="'+gc.hub+'" style="color:#C9A84C">Grade '+gc.g+' Math class</a> as the math track':'')+'. '+(ST.start?'Day 1 was '+esc(nice(ST.start))+'; today is <b>Day '+t+'</b>. ':'Press <b>Ring the bell</b> to set Day 1 to the date above. ')+(doneN?'<b>'+doneN+' of 20</b> days marked done on this device.':'');
    grid.querySelectorAll('.mb-done input').forEach(function(cb){cb.addEventListener('change',function(){var n=cb.closest('.mb-day').getAttribute('data-day');ST.done[n]=cb.checked;if(!cb.checked)delete ST.done[n];save();used();cb.closest('.mb-day').classList.toggle('done',cb.checked);render()})});
  }
  sel.addEventListener('change',function(){ST.age=+sel.value;ST.done={};save();used();render()});
  root.querySelector('#mb-go').addEventListener('click',function(){ST.age=+sel.value;ST.start=startIn.value||todayISO();save();used();render();try{root.querySelector('.mb-day.today').scrollIntoView({behavior:'smooth',block:'center'})}catch(e){}});
  function printCard(title,list){
    used();try{if(window.GSUCount&&GSUCount.tool)GSUCount.tool('morning bell print')}catch(e){}
    var body='';for(var i=0;i<list.length;i++)body+=dayCard(list[i],false,true);
    var doc='<!DOCTYPE html><html><head><meta charset="utf-8"><title>'+esc(title)+'</title><style>body{font-family:Georgia,serif;color:#111;margin:24px;font-size:11pt}h1{font-size:18pt;margin:0 0 4px}p.s{margin:0 0 14px;color:#444;font-size:10pt}.mb-day{border:1px solid #999;border-radius:8px;padding:8px 10px;margin:0 0 10px;page-break-inside:avoid}.mb-day header{display:flex;gap:10px;align-items:baseline;border-bottom:1px solid #ccc;padding:0 0 4px;margin:0 0 6px}.mb-dn{font-size:13pt;font-weight:bold}.mb-wk{font-family:Arial,sans-serif;font-size:8pt;color:#555;text-transform:uppercase;letter-spacing:.06em}.mb-today{display:none}.mb-les{display:grid;grid-template-columns:80px 1fr;gap:0 8px;padding:4px 0;border-bottom:1px dashed #ddd}.mb-les:last-child{border:0}.mb-tag{grid-row:1/span 3;font-family:Arial,sans-serif;font-size:7.5pt;letter-spacing:.1em;color:#555;padding-top:2px}.mb-t{font-size:11pt;color:#111;text-decoration:none}.mb-n{font-size:9pt;color:#555}.mb-pass{font-family:Arial,sans-serif;font-size:8pt;color:#2a7}.mb-done{display:none}.foot{margin-top:12px;font-size:9pt;color:#555}</style></head><body><h1>'+esc(title)+'</h1><p class="s">The Morning Bell, Global Sovereign University. Age '+ST.age+'. Each lesson is a free GSU lesson plan; open it at www.globalsovereignuniversity.org/homeschool. Done: [ ] [ ] [ ] [ ] [ ]</p>'+body+'<p class="foot">Free, tuition-free, no account. Book sales fund the free seats: www.globalsovereignuniversity.org</p></body></html>';
    var f=document.createElement('iframe');f.setAttribute('aria-hidden','true');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(f);
    var w=f.contentWindow;w.document.open();w.document.write(doc);w.document.close();
    setTimeout(function(){try{w.focus();w.print()}catch(e){}setTimeout(function(){try{document.body.removeChild(f)}catch(e){}},1500)},250);
  }
  root.querySelector('#mb-print-week').addEventListener('click',function(){var t=today(),w0=Math.floor((t-1)/5)*5;printCard('This week at the kitchen table: Days '+(w0+1)+' to '+(w0+5),days.slice(w0,w0+5))});
  root.querySelector('#mb-print-all').addEventListener('click',function(){printCard('The Morning Bell: twenty school days',days)});
  render();
})();
