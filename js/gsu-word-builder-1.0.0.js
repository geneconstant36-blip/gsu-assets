/* GSU THE WORD BUILDER v1.0.0 - Dec 10 2026 (the AEO chat).
   Page: /phonics. The Homeschool campaign's Reading & Phonics ad group (1,133 impressions)
   lands here: "phonics" 79, "phonics for kids" 12, "phonics for reading" 13, "free phonics
   worksheets" 9, "phonics games" 8, "free decodable books" 5, "cvc words" 4, "sight words" 4,
   "how to teach a child to read" 4, "free phonics games" 5. The page served adults first and
   its children's card had no door. This is the door: twelve phonics patterns in teaching
   order, each with a word bank, a plain rule, decodable sentences built only from patterns
   already taught, a printable Word Sheet (a web page that prints), and the Trifurcation Road:
   GOOD hear it and tap it (first letter shown), BETTER build it from letter tiles, BEST endless
   mixed patterns with the Ouroboros. The device voice says the words (speechSynthesis); where
   there is no voice, Grown-up mode shows the word to the adult to read aloud.
   Nothing sent anywhere; the chosen pattern is kept in localStorage gsu-wb2-v1.
   Fires gsu:tool-used 'word-builder' once per visit. Pure ASCII. Mount: <div id="gsu-wbd-mount"></div>. */
(function(){
  'use strict';
  var MOUNT=document.getElementById('gsu-wbd-mount'); if(!MOUNT)return;
  var OURO='https://cdn.prod.website-files.com/690a4028667a2e2c27b665d0/6afcd946ea95d46e48cda92c_gsu-ouroboros-144.webp';
  var PAT=[
   {id:'a',name:'Short a',ex:'cat',rule:'One vowel between two consonants says its short sound: a as in cat.',tip:'Say the three sounds slowly, c-a-t, then blend them fast. The child points to each letter as you say its sound.',
    w:'cat hat mat bat sat rat pat fat pan man can fan van ran tan bag rag tag wag cap map nap tap lap jam ham dad sad mad bad had pad'.split(' '),
    s:['The cat sat on the mat.','A man had a tan van.','Dad has a bad nap.','Pat the fat cat.']},
   {id:'e',name:'Short e',ex:'bed',rule:'Short e as in bed. The mouth opens a little wider than for short i.',tip:'Short e and short i are the two sounds children mix up most. Hold a hand under the chin: e drops the jaw more than i.',
    w:'bed red fed led wed net pet wet jet met set get let pen ten hen men den leg beg peg web yes'.split(' '),
    s:['The hen is in the pen.','Ted fed the red hen.','Get the net, Ben.','Ten men met in a den.']},
   {id:'i',name:'Short i',ex:'pig',rule:'Short i as in pig, a quick small sound.',tip:'Build a word, then change one letter: pig to big to dig. One change at a time teaches the code faster than new words do.',
    w:'pig big dig wig fig jig sit hit bit fit kit lit pin fin tin win bin lip hip dip zip rip sip'.split(' '),
    s:['The pig can dig.','Tim hid a big wig.','Sit in the tin bin.','Kim will win it.']},
   {id:'o',name:'Short o',ex:'dog',rule:'Short o as in dog, the mouth round and open.',tip:'Let the child be the teacher: they say the sounds, you blend them. Children learn a sound best the day they teach it.',
    w:'dog log fog hog jog hot pot cot dot lot not rot top hop mop pop cop box fox mom job sob'.split(' '),
    s:['The dog is on the log.','A fox sat in a box.','Mom got a hot pot.','Bob can hop on top.']},
   {id:'u',name:'Short u',ex:'sun',rule:'Short u as in sun, the sound of a small grunt.',tip:'With all five short vowels done, the child can read hundreds of real words. Mix the five in the game before moving on.',
    w:'bug hug jug mug rug tug sun run fun bun nut cut hut but cup pup mud bud tub rub cub'.split(' '),
    s:['The bug is in a mug.','Gus has fun in the sun.','A pup dug in the mud.','Cut the nut, Bud.']},
   {id:'dg',name:'Digraphs: sh, ch, th, wh, ck',ex:'ship',rule:'Two letters, one sound. sh, ch, th and wh make one new sound each; ck is just the k sound at the end of a short word.',tip:'Write the two letters on one card so the child sees them as a team, never as two sounds.',
    w:'ship shop shut fish dish wish rush chip chop chin chat rich much such thin thick that this then with when whip which duck luck sock rock kick back pack neck'.split(' '),
    s:['The fish is in the dish.','Chip and Chad chat.','This duck is thin.','Shut the shop, then rush back.']},
   {id:'bb',name:'Beginning blends',ex:'stop',rule:'Two consonants side by side at the start, each keeping its own sound, said fast: s-t-op, stop.',tip:'A blend is not a digraph: you can still hear both letters. Stretch the word like a rubber band, then snap it shut.',
    w:'stop step spot spin skip slip slam clap clip club flag flip flat glad plan plum black block brag crab crib drip drop frog grab grin trip trap trim swim snap'.split(' '),
    s:['Stop at the flag.','The frog can swim and flip.','Glen has a black clip.','Brad will grab the crab.']},
   {id:'eb',name:'Ending blends',ex:'jump',rule:'Two consonants at the end, each with its own sound: ju-m-p.',tip:'Ending blends are easy to swallow when speaking. Tap the table once for each sound so the last one is not lost.',
    w:'and hand land sand band bend send lend end mend ant tent went bent hunt must dust fast last nest best rest list milk silk help jump bump lamp camp pink sink wink bank sank'.split(' '),
    s:['Jump in the pink tent.','The ant went past the lamp.','Hand me the best milk.','We must mend the bent net.']},
   {id:'se',name:'Silent e',ex:'cake',rule:'A silent e at the end makes the vowel say its own name: cap becomes cape, kit becomes kite.',tip:'Play the magic e game: write a short word, add e with a flourish, and let the child hear the vowel change.',
    w:'cake make take lake bake name game came gate late bike like time dime ride hide kite nine pine home bone nose rope hope note cute mute tube cube rule mule'.split(' '),
    s:['Jake made a cake at home.','Mike can ride a bike.','The kite is up in the pine.','Pete has a cute mule.']},
   {id:'vt',name:'Vowel teams',ex:'boat',rule:'Two vowels together usually make one long sound: ee, ea, ai, ay, oa. The first one does the talking.',tip:'Sort the words into teams on paper: all the ee words, all the ai words. Sorting is reading with a purpose.',
    w:'see bee tree feet seed need keep sleep green eat seat meat read bean leaf team rain main tail nail wait paint day say play stay way boat coat road soap toad goat'.split(' '),
    s:['The green boat is on the road.','We eat meat and beans.','Stay and play in the rain.','I can see the bee on the leaf.']},
   {id:'rc',name:'R-controlled vowels',ex:'star',rule:'An r after the vowel changes it: ar as in car, or as in corn, er, ir and ur as in her, bird, turn.',tip:'Call r the bossy letter. The child circles the r and the vowel it bosses in every word on the sheet.',
    w:'car far jar star barn farm hard yard park dark for fork corn born horn short storm her fern bird girl dirt shirt first fur turn burn hurt church'.split(' '),
    s:['The bird is on the barn.','Her car is in the park.','Turn at the fork by the barn.','The girl hurt her arm at the farm.']},
   {id:'sw',name:'Sight words (the first forty)',ex:'the',rule:'The most common words in English. Most follow the code; a few do not. These are learned by heart because they are everywhere.',tip:'Three new sight words a week on the refrigerator door, read at every meal, is enough. Mix them into the sentences the child already reads.',
    w:'the a and to I is it in you that he was for on are as with his they at be this have from or one had by but not what all were we when your can said there use an'.split(' '),
    s:['I can see you.','They are with us.','What do you have?','We will go to the park.']}
  ];
  var KEY='gsu-wb2-v1',cur=0;
  try{var sv=localStorage.getItem(KEY);if(sv){var ix=PAT.map(function(p){return p.id}).indexOf(sv);if(ix>=0)cur=ix}}catch(e){}
  var fired=false;function used(){if(fired)return;fired=true;try{document.dispatchEvent(new CustomEvent('gsu:tool-used',{detail:{tool:'word-builder'}}))}catch(e){}}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
  var hasVoice=!!(window.speechSynthesis&&window.SpeechSynthesisUtterance);
  function say(w){if(!hasVoice)return false;try{window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(w);u.rate=0.8;u.lang='en-US';window.speechSynthesis.speak(u);return true}catch(e){return false}}
  var CSS='.wbd{background:#000;color:#F5F1E8;font-family:Georgia,"Times New Roman",serif;padding:56px 20px 64px;border-top:1px solid rgba(201,168,76,.22)}.wbd *{box-sizing:border-box}.wbd .in{max-width:1140px;margin:0 auto}'+
  '.wbd .eb{color:#C9A84C;font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:.22em;text-transform:uppercase;margin:0 0 10px}.wbd h2{font-size:2.1rem;line-height:1.12;margin:0 0 10px;color:#F5F1E8}.wbd h3{font-size:1.35rem;margin:0 0 8px;color:#C9A84C}.wbd .lede{color:#d8d2c4;font-size:1.06rem;line-height:1.6;max-width:780px;margin:0 0 22px}'+
  '.wbd .pats{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 20px}.wbd .pats button{font:600 15px/1.2 Arial,Helvetica,sans-serif;padding:9px 13px;border:1px solid rgba(201,168,76,.6);background:transparent;color:#F5F1E8;border-radius:999px;cursor:pointer}.wbd .pats button[aria-pressed=true]{background:#C9A84C;color:#000;border-color:#C9A84C}.wbd .pats button:hover{border-color:#f2d27a}'+
  '.wbd .panel{background:#000;border:1px solid rgba(201,168,76,.35);border-radius:12px;padding:18px 20px;margin:0 0 18px}.wbd .rule{font-size:1.1rem;color:#F5F1E8;margin:0 0 6px}.wbd .tip{color:#a9a293;font-size:14.5px;line-height:1.55;margin:0 0 14px}.wbd .tip b{color:#C9A84C}'+
  '.wbd .words{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}.wbd .word{font:700 22px/1 Georgia,serif;letter-spacing:.06em;background:#000;border:1px solid rgba(201,168,76,.45);border-radius:8px;padding:10px 12px;color:#F5F1E8;cursor:pointer}.wbd .word:hover{border-color:#C9A84C;color:#C9A84C}'+
  '.wbd .sents{margin:0;padding:0;list-style:none}.wbd .sents li{font-size:1.35rem;line-height:1.5;padding:6px 0;border-top:1px dashed rgba(201,168,76,.2);display:flex;gap:12px;align-items:center;flex-wrap:wrap}.wbd .sents li:first-child{border-top:0}.wbd .sents button{font:13px Arial,Helvetica,sans-serif;border:1px solid rgba(201,168,76,.5);background:transparent;color:#C9A84C;border-radius:999px;padding:4px 10px;cursor:pointer}'+
  '.wbd .btn{font:700 15px Arial,Helvetica,sans-serif;background:#C9A84C;color:#000;border:0;border-radius:8px;padding:12px 18px;cursor:pointer}.wbd .btn.ghost{background:transparent;color:#C9A84C;border:1px solid #C9A84C}.wbd .btn:hover{filter:brightness(1.08)}.wbd .row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 14px}'+
  '.wbd .road{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:0 0 16px}.wbd .tier{border:1px solid rgba(201,168,76,.35);border-radius:12px;padding:14px 16px;background:#000}.wbd .tier b{display:block;font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:.18em;color:#C9A84C;margin:0 0 6px}.wbd .tier p{margin:0 0 10px;color:#d8d2c4;font-size:14.5px;line-height:1.5}.wbd .tier img{width:36px;height:36px;vertical-align:middle;margin-left:6px}'+
  '.wbd .game{border:1px solid #C9A84C;border-radius:12px;padding:18px 20px;background:#000;display:none}.wbd .game.on{display:block}.wbd .q{font-size:1.1rem;color:#d8d2c4;margin:0 0 10px}.wbd .big{font:700 2.4rem/1.1 Georgia,serif;color:#F5F1E8;letter-spacing:.08em;margin:0 0 12px;min-height:1.2em}.wbd .opts{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 12px}.wbd .opt{font:700 26px/1 Georgia,serif;letter-spacing:.06em;background:#000;border:2px solid rgba(201,168,76,.5);border-radius:10px;padding:14px 18px;color:#F5F1E8;cursor:pointer;min-width:110px;text-align:center}.wbd .opt:hover{border-color:#C9A84C}.wbd .opt.ok{border-color:#6DBFA9;color:#6DBFA9}.wbd .opt.no{border-color:#c0392b;color:#e57373}'+
  '.wbd .tiles{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 10px}.wbd .tile{font:700 28px/1 Georgia,serif;background:#000;border:2px solid rgba(201,168,76,.5);border-radius:10px;width:54px;height:54px;color:#F5F1E8;cursor:pointer}.wbd .tile:disabled{opacity:.3;cursor:default}.wbd .slot{display:inline-block;width:54px;height:54px;border-bottom:3px solid #C9A84C;margin-right:8px;font:700 28px/54px Georgia,serif;text-align:center;color:#F5F1E8}'+
  '.wbd .fb{min-height:1.5em;color:#6DBFA9;font-size:1.05rem;margin:0 0 10px}.wbd .fb.bad{color:#e57373}.wbd .score{font-family:Arial,Helvetica,sans-serif;font-size:13px;letter-spacing:.08em;color:#a9a293;text-transform:uppercase}.wbd .grown{font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#d8d2c4;display:flex;gap:6px;align-items:center}.wbd .grown input{accent-color:#C9A84C}.wbd .gw{display:none;font:600 13px Arial,Helvetica,sans-serif;color:#C9A84C;border:1px dashed #C9A84C;border-radius:8px;padding:6px 10px}.wbd .gw.on{display:inline-block}'+
  '.wbd .foot{color:#a9a293;font-size:14px;line-height:1.6;margin:18px 0 0;max-width:820px}.wbd .foot a{color:#C9A84C}'+
  '@media(max-width:760px){.wbd{padding:40px 14px 48px}.wbd h2{font-size:1.6rem}.wbd .road{grid-template-columns:1fr}.wbd .big{font-size:2rem}.wbd .opt{font-size:22px;min-width:90px;padding:12px 14px}}@media print{.wbd{display:none}}';
  var root=document.createElement('section');root.className='wbd';root.id='word-builder';root.setAttribute('aria-labelledby','wbd-h');MOUNT.appendChild(root);
  var st=document.createElement('style');st.textContent=CSS;root.appendChild(st);
  root.insertAdjacentHTML('beforeend','<div class="in">'+
   '<p class="eb">Phonics for kids, free</p><h2 id="wbd-h">The Word Builder</h2>'+
   '<p class="lede">Free phonics for a child, in the order the science of reading teaches it: twelve patterns from short a to the first forty sight words. Pick a pattern. Tap any word to hear it. Read the sentences, built only from patterns already learned, so the child succeeds by using the code. Print the Word Sheet. Then take the road: hear it and tap it, build it from letter tiles, and the endless mix.</p>'+
   '<div class="pats" id="wbd-pats" role="tablist"></div>'+
   '<div class="panel"><h3 id="wbd-name"></h3><p class="rule" id="wbd-rule"></p><p class="tip" id="wbd-tip"></p><div class="words" id="wbd-words"></div><h3 style="font-size:1.1rem">Read it: sentences from this pattern and the ones before it</h3><ul class="sents" id="wbd-sents"></ul>'+
   '<div class="row" style="margin-top:14px"><button class="btn ghost" id="wbd-print" type="button">Print the Word Sheet</button><label class="grown"><input type="checkbox" id="wbd-grown"> Grown-up mode (no voice on this device: show me the word to say)</label></div></div>'+
   '<h3>The road: Good, Better, Best</h3>'+
   '<div class="road"><div class="tier"><b>GOOD</b><p>Hear a word, tap the one you heard. The first letter is shown. Ten words from this pattern.</p><button class="btn" data-tier="good" type="button">Hear it, tap it</button></div>'+
   '<div class="tier"><b>BETTER</b><p>Hear a word, build it from letter tiles. Two extra tiles to fool you. Ten words; eight builds pass.</p><button class="btn" data-tier="better" type="button">Build it</button></div>'+
   '<div class="tier"><b>BEST</b><p>No end. Every pattern up to this one, mixed, no first letter. Count the streak.<img src="'+OURO+'" alt="" width="36" height="36"></p><button class="btn" data-tier="best" type="button">The endless mix</button></div></div>'+
   '<div class="game" id="wbd-game"><div class="row"><span class="score" id="wbd-score"></span><span class="gw" id="wbd-gw"></span><button class="btn ghost" id="wbd-again" type="button">Say it again</button><button class="btn ghost" id="wbd-stop" type="button">Stop</button></div><p class="q" id="wbd-q"></p><div class="big" id="wbd-big"></div><div id="wbd-area"></div><p class="fb" id="wbd-fb"></p></div>'+
   '<p class="foot">The order here is the one in <a href="https://read.globalsovereignuniversity.org/the-code-that-unlocks-reading-reader.html">The Code That Unlocks Reading</a> (Chapter 1 free) and the Code Breaker lesson plan on the <a href="/homeschool">Homeschool campus</a>. For an adult, the <a href="/bookgames/phonics-protocol">Adult Phonics Protocol</a> below teaches the same code without a single picture of a duck. Words are spoken by the voice on your device; where there is none, Grown-up mode shows you the word to say.</p>'+
  '</div>');
  var $=function(id){return root.querySelector('#'+id)};
  var pats=$('wbd-pats'),grown=$('wbd-grown');
  PAT.forEach(function(p,i){var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.textContent=p.name;b.addEventListener('click',function(){cur=i;try{localStorage.setItem(KEY,p.id)}catch(e){}used();stop();renderPat()});pats.appendChild(b)});
  function renderPat(){
    var p=PAT[cur];pats.querySelectorAll('button').forEach(function(b,i){b.setAttribute('aria-pressed',i===cur?'true':'false')});
    $('wbd-name').textContent=p.name+': '+p.ex;$('wbd-rule').textContent=p.rule;$('wbd-tip').innerHTML='<b>For the grown-up:</b> '+esc(p.tip);
    $('wbd-words').innerHTML=p.w.map(function(w){return '<button class="word" type="button" data-w="'+esc(w)+'" aria-label="Hear '+esc(w)+'">'+esc(w)+'</button>'}).join('');
    $('wbd-sents').innerHTML=p.s.map(function(s){return '<li><span>'+esc(s)+'</span><button type="button" data-s="'+esc(s)+'">Hear it</button></li>'}).join('');
  }
  root.addEventListener('click',function(e){var w=e.target.closest('[data-w]');if(w){used();if(!say(w.getAttribute('data-w')))flashGrown(w.getAttribute('data-w'));return}var s=e.target.closest('[data-s]');if(s){used();if(!say(s.getAttribute('data-s')))flashGrown(s.getAttribute('data-s'))}});
  function flashGrown(t){var g=$('wbd-gw');g.textContent='Grown-up: say "'+t+'"';g.classList.add('on');setTimeout(function(){if(!grown.checked)g.classList.remove('on')},4000)}
  if(!hasVoice){grown.checked=true}
  /* ---- the road ---- */
  var G=null;
  function pool(upto){var a=[];for(var i=0;i<=upto;i++)a=a.concat(PAT[i].w.map(function(w){return {w:w,p:i}}));return a}
  function stop(){G=null;$('wbd-game').classList.remove('on');$('wbd-gw').classList.remove('on')}
  $('wbd-stop').addEventListener('click',stop);
  $('wbd-again').addEventListener('click',function(){if(G&&G.cur){if(!say(G.cur.w))flashGrown(G.cur.w)}});
  root.querySelectorAll('[data-tier]').forEach(function(b){b.addEventListener('click',function(){start(b.getAttribute('data-tier'))})});
  function start(tier){
    used();G={tier:tier,n:0,ok:0,streak:0,best:0,cur:null,done:false};
    G.list=tier==='best'?pool(cur):PAT[cur].w.map(function(w){return {w:w,p:cur}});
    $('wbd-game').classList.add('on');next();
    try{$('wbd-game').scrollIntoView({behavior:'smooth',block:'center'})}catch(e){}
  }
  function pick(){var it=G.list[Math.floor(Math.random()*G.list.length)];if(G.cur&&it.w===G.cur.w&&G.list.length>1)return pick();return it}
  function others(it,k){var same=G.list.filter(function(x){return x.w!==it.w&&(G.tier==='best'||x.p===it.p)});var out=[],used2={};same=shuffle(same);for(var i=0;i<same.length&&out.length<k;i++){if(!used2[same[i].w]){used2[same[i].w]=1;out.push(same[i])}}return out}
  function score(){var s=G.tier==='best'?'Best, endless: streak '+G.streak+' (longest '+G.best+'), '+G.ok+' right':((G.tier==='good'?'Good':'Better')+': word '+Math.min(G.n+1,10)+' of 10, '+G.ok+' right');$('wbd-score').textContent=s}
  function next(){
    if(G.done)return;
    if(G.tier!=='best'&&G.n>=10){finish();return}
    G.cur=pick();score();$('wbd-fb').textContent='';$('wbd-fb').className='fb';
    var gw=$('wbd-gw');if(grown.checked||!hasVoice){gw.textContent='Grown-up: say "'+G.cur.w+'"';gw.classList.add('on')}else gw.classList.remove('on');
    if(G.tier==='better'){
      $('wbd-q').textContent='Listen, then build the word from the tiles.';$('wbd-big').innerHTML='';
      var letters=G.cur.w.split(''),extra=shuffle('bdfgjklmnprstvw'.split('')).filter(function(c){return letters.indexOf(c)<0}).slice(0,2);
      var tiles=shuffle(letters.concat(extra));G.built=[];
      $('wbd-area').innerHTML='<div id="wbd-slots">'+letters.map(function(){return '<span class="slot"></span>'}).join('')+'</div><div class="tiles">'+tiles.map(function(c,i){return '<button class="tile" type="button" data-c="'+c+'" data-i="'+i+'">'+c+'</button>'}).join('')+'</div><div class="row"><button class="btn ghost" id="wbd-undo" type="button">Undo</button></div>';
      $('wbd-area').querySelectorAll('.tile').forEach(function(t){t.addEventListener('click',function(){if(G.built.length>=letters.length)return;G.built.push({c:t.getAttribute('data-c'),el:t});t.disabled=true;drawSlots();if(G.built.length===letters.length)checkBuild()})});
      $('wbd-undo').addEventListener('click',function(){var b=G.built.pop();if(b){b.el.disabled=false;drawSlots()}});
    }else{
      $('wbd-q').textContent=G.tier==='good'?'Listen. Which word did you hear? (It starts with the letter shown.)':'Listen. Which word did you hear?';
      $('wbd-big').textContent=G.tier==='good'?G.cur.w.charAt(0)+Array(G.cur.w.length).join(' _'):'';
      var opts=shuffle([G.cur].concat(others(G.cur,2)));
      $('wbd-area').innerHTML='<div class="opts">'+opts.map(function(o){return '<button class="opt" type="button" data-o="'+esc(o.w)+'">'+esc(o.w)+'</button>'}).join('')+'</div>';
      $('wbd-area').querySelectorAll('.opt').forEach(function(b){b.addEventListener('click',function(){answer(b)})});
    }
    setTimeout(function(){say(G.cur.w)},250);
  }
  function drawSlots(){var sl=$('wbd-slots').querySelectorAll('.slot');sl.forEach(function(s,i){s.textContent=G.built[i]?G.built[i].c:''})}
  function checkBuild(){var w=G.built.map(function(b){return b.c}).join('');var ok=w===G.cur.w;G.n++;if(ok){G.ok++;G.streak++;G.best=Math.max(G.best,G.streak)}else G.streak=0;
    var fb=$('wbd-fb');fb.textContent=ok?'Yes: '+G.cur.w+'. '+PAT[G.cur.p].name+'.':'Not yet. The word is '+G.cur.w+'. You built '+w+'. '+PAT[G.cur.p].rule;fb.className='fb'+(ok?'':' bad');
    try{if(window.GSUCount&&GSUCount.tool)GSUCount.tool('word builder '+(ok?'right':'miss'))}catch(e){}
    setTimeout(next,ok?1100:2600)}
  function answer(b){var w=b.getAttribute('data-o'),ok=w===G.cur.w;G.n++;if(ok){G.ok++;G.streak++;G.best=Math.max(G.best,G.streak)}else G.streak=0;
    $('wbd-area').querySelectorAll('.opt').forEach(function(o){o.disabled=true;if(o.getAttribute('data-o')===G.cur.w)o.classList.add('ok');else if(o===b)o.classList.add('no')});
    var fb=$('wbd-fb');fb.textContent=ok?'Yes: '+G.cur.w+'.':'Not yet. The word was '+G.cur.w+'. '+PAT[G.cur.p].rule;fb.className='fb'+(ok?'':' bad');
    setTimeout(next,ok?900:2400)}
  function finish(){G.done=true;score();var pass=G.tier==='good'?G.ok>=7:G.ok>=8;$('wbd-q').textContent='';$('wbd-big').textContent=G.ok+' of 10';
    $('wbd-area').innerHTML='';var fb=$('wbd-fb');fb.className='fb';
    fb.innerHTML=pass?(G.tier==='good'?'Good is done. Now build the words: press Better.':'Better is done. The endless mix waits: press Best, or move to the next pattern.'):'Keep going: read the word bank out loud once more, tap the words to hear them, then try again.';
    try{if(window.GSUCount&&GSUCount.tool)GSUCount.tool('word builder '+G.tier+(pass?' pass':' retry'))}catch(e){}}
  /* ---- print the Word Sheet ---- */
  $('wbd-print').addEventListener('click',function(){
    used();try{if(window.GSUCount&&GSUCount.tool)GSUCount.tool('word sheet print')}catch(e){}
    var p=PAT[cur];
    var doc='<!DOCTYPE html><html><head><meta charset="utf-8"><title>Word Sheet: '+esc(p.name)+'</title><style>body{font-family:Georgia,serif;color:#111;margin:22px;font-size:12pt}h1{font-size:20pt;margin:0 0 2px}p.r{margin:0 0 10px;font-size:11pt;color:#333}.words{display:flex;flex-wrap:wrap;gap:10px 16px;margin:0 0 14px}.w{font-size:26pt;letter-spacing:.12em;border:1px solid #bbb;border-radius:6px;padding:6px 10px}h2{font-size:14pt;margin:14px 0 6px}ol{font-size:18pt;line-height:1.7;margin:0 0 10px 22px}.trace{display:grid;grid-template-columns:1fr 1fr;gap:10px 24px}.trace div{border-bottom:1px solid #999;height:34px;font-size:20pt;letter-spacing:.14em;color:#999}.foot{margin-top:14px;font-size:9pt;color:#555}@page{margin:14mm}</style></head><body>'+
      '<h1>Word Sheet: '+esc(p.name)+'</h1><p class="r">'+esc(p.rule)+' <i>For the grown-up: '+esc(p.tip)+'</i></p>'+
      '<h2>Read the words</h2><div class="words">'+p.w.slice(0,24).map(function(w){return '<span class="w">'+esc(w)+'</span>'}).join('')+'</div>'+
      '<h2>Read the sentences</h2><ol>'+p.s.map(function(s){return '<li>'+esc(s)+'</li>'}).join('')+'</ol>'+
      '<h2>Write the words</h2><div class="trace">'+p.w.slice(0,6).map(function(w){return '<div>'+esc(w)+'</div>'}).join('')+'</div>'+
      '<p class="foot">The Word Builder, Global Sovereign University, free: www.globalsovereignuniversity.org/phonics. Book sales fund the free seats.</p></body></html>';
    var f=document.createElement('iframe');f.setAttribute('aria-hidden','true');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(f);
    var w=f.contentWindow;w.document.open();w.document.write(doc);w.document.close();
    setTimeout(function(){try{w.focus();w.print()}catch(e){}setTimeout(function(){try{document.body.removeChild(f)}catch(e){}},1500)},250);
  });
  renderPat();
})();
