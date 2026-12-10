/* GSU THE FENDER BENDER v1.0.0 \u00b7 Dec 10 2026 \u00b7 Global Sovereign University \u00b7 page /the-fender-bender
   The Help Me Now hub for "I was just in a car accident, and I do not know what to do first." From the Chancellor's list
   "New Help Me Now topics - second of three parts" (Dec 10 2026). Hero pictures: his own (crashed car, glowing clock).
   FRONT DOOR: five situations. READ: the six moves at the roadside. KNOW YOUR RIGHTS: tows, repair shops, estimates,
   papers. PRACTICE: the Roadside Bench on the Trifurcation Road (GOOD three with hints, BETTER five / pass at four,
   BEST endless with the Ouroboros): true, not true, or it depends. TODAY'S QUESTION. DECIDE: the Glovebox Card (prints).
   SHARE: when someone you love calls from the roadside (prints). Checked Dec 10 2026 against insurer and consumer guides
   (Insurance Information Institute advice as carried by insurers; AAA; state anti-steering laws such as California's
   Auto Body Repair Consumer Bill of Rights). Laws differ by state; not legal advice. No account. localStorage gsu-fb-v1.
   Hash: #today, #card, #rights, #share. Mount: <div id="gsu-fb-mount"></div>. */
(function(){
'use strict';
var U='https://www.globalsovereignuniversity.org/';
var OURO='https://cdn.prod.website-files.com/690a4028667a2e2c27b665d0/6afcd946ea95d46e48cda92c_gsu-ouroboros-144.webp';
var m=document.getElementById('gsu-fb-mount');
if(!m){m=document.createElement('div');m.id='gsu-fb-mount';(document.currentScript&&document.currentScript.parentNode||document.body).appendChild(m)}
if(m.getAttribute('data-on'))return;m.setAttribute('data-on','1');
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function $(s,r){return (r||m).querySelector(s)}
function $$(s,r){return [].slice.call((r||m).querySelectorAll(s))}
var ST={pass:0,done:0,best:0,today:{d:'',ok:null,streak:0,last:''}};
try{var raw=localStorage.getItem('gsu-fb-v1');if(raw){var o=JSON.parse(raw);for(var k in o)ST[k]=o[k]}}catch(e){}
function save(){try{localStorage.setItem('gsu-fb-v1',JSON.stringify(ST))}catch(e){}}
var used=0;function touch(){used++;if(used===3&&typeof window.GSU_TOOL_USED==='function'){try{window.GSU_TOOL_USED('The Fender Bender')}catch(e){}}}

var WHO=[
{t:'It just happened. Nobody is hurt.',n:'Turn on your hazard lights. If the cars can move and it is safe, pull to the shoulder; if not, leave the car and move yourself away from traffic. Then go down the six moves below, one at a time. Breathe first.',go:'#fb-read'},
{t:'The other driver wants to skip insurance',n:'You can listen, but get their name, phone, insurance, license and plate anyway, and take photos. Damage that looks small often costs more than it looks. Without their information you have nothing if they change their mind.',go:'#fb-bench'},
{t:'A tow truck showed up that I did not call',n:'Ask, \u201cWho called you?\u201d You do not have to sign anything or let them take your car. Call your insurer or your roadside service and use the tow they send, unless the police tell you otherwise.',go:'#fb-rights'},
{t:'An insurance company keeps calling me',n:'Report the crash to your own insurer first. If the other driver\u2019s insurer wants a recorded statement, you can ask to wait until you have talked with your own insurer. Write down every call: name, date and claim number.',go:'#fb-rights'},
{t:'Someone I love just called from the road',n:'First question: \u201cIs anyone hurt?\u201d If yes, they call 911. If no, ask them to turn on the hazard lights and step away from traffic. Then read them the six moves, one at a time.',go:'#fb-share'}
];
var MOVES=[
['1 \u00b7 Safe','Hazard lights on. If the cars can move and it is safe, pull to the shoulder. If not, leave the car where it is and move yourself away from traffic. Smoke or fire: get everyone out and well away.'],
['2 \u00b7 Call','If anyone is hurt, or the road is blocked, call 911. Ask whether an officer will come and how to get a report. Write down the officer\u2019s name and the report number.'],
['3 \u00b7 Swap','Names, phone numbers, insurance company and policy number, driver\u2019s license and license plate numbers, and the car\u2019s make, model and color. Photograph their license and insurance card if they agree.'],
['4 \u00b7 Shoot','Photos of every car from all sides, the plates, the damage close up, the whole scene, the road, signs and weather. Get witnesses\u2019 names and phone numbers.'],
['5 \u00b7 Say little','Be polite. Stick to facts. Do not argue about who was at fault, and do not sign anything except for the police or your own insurer.'],
['6 \u00b7 Tell','Report the crash to your own insurer as soon as you can, even if it was not your fault. If anything hurts, get checked. Some injuries show up a day or two later.']
];

var BANK=[
['The other driver says: \u201cLet\u2019s skip insurance. I\u2019ll give you $200 cash.\u201d',2,'It depends, and it is risky. Damage often costs more than it looks, and some injuries show up later. Get their name, insurance, license and plate anyway, and take photos.'],
['Someone tells you: \u201cSay you\u2019re sorry it was your fault. It keeps things friendly.\u201d',1,'Not wise. Be polite and stick to facts. Who was at fault is for the police and the insurers to sort out.'],
['A tow truck nobody called arrives. The driver says: \u201cSign here and I\u2019ll take it.\u201d',1,'Not true that you must. Ask who called them. Use the tow your insurer, your roadside service or the police send.'],
['Your insurer says: \u201cYou have to use our repair shop.\u201d',2,'It depends on your state, and in many states you choose. Ask the insurer to put its rule in writing, and get your own estimate.'],
['You take photos of both license plates.',0,'True, and a good habit. Plates, damage, the whole scene, the road and the weather.'],
['Nobody is hurt, so you can drive off without swapping information.',1,'Not true. Never leave the scene before exchanging information with the other driver.'],
['The cars still run, and traffic is close. You pull onto the shoulder.',0,'True: if it is safe and the cars can move, get out of traffic and turn on the hazard lights.'],
['You feel fine, so you will never need a doctor.',2,'It depends. Some injuries, like whiplash, can show up a day or two later. If anything starts to hurt, get checked.'],
['The other driver\u2019s insurer wants a recorded statement right now.',2,'It depends. You can ask to wait until you have talked with your own insurer. Write down the caller\u2019s name and claim number.'],
['You write down the other driver\u2019s insurance company and policy number.',0,'True. That, with their name, phone, license and plate, is what you need.'],
['A police officer comes to every crash, no matter how small.',2,'It depends on where you live and on what happened. If no officer comes, ask how to file a report yourself.'],
['You note the time, the place, the weather and the road.',0,'True. Small details help a claims adjuster see what happened.'],
['The body shop says: \u201cSign this repair order before we write the estimate.\u201d',1,'Not wise. Get a written estimate first, and read what you sign.'],
['It was not your fault, so you do not need to tell your own insurer.',1,'Not true. Tell your own insurer promptly, even when the other driver was at fault.'],
['Smoke is coming from under the hood. You stay in the car to keep warm.',1,'No. Get everyone out, move well away from the car, and call 911.'],
['The other driver says their license is at home and gives only a first name.',2,'It depends. Photograph their car and plate, get witnesses, and call the police if they will not share more.'],
['A friend says: \u201cPost the crash photos online right away.\u201d',1,'Not wise. Keep your photos for your insurer until the claim is settled.'],
['You back into a parked car. The owner is not around. You leave a note with your name and phone number.',0,'True, and in many places you must also report it to the police. Take photos too.'],
['A stranger at the scene hands you a card for a lawyer and a clinic: \u201cCall them today.\u201d',1,'You do not have to. Take your time, and choose your own doctor and, if you need one, your own lawyer.'],
['You ask witnesses for their names and phone numbers.',0,'True. A witness can settle a disagreement about what happened.']
];
var ANS=['True','Not true','It depends: ask, and get it in writing'];
function rng(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
var order=[],pos=0;function draw(){if(!order.length||pos>=order.length){order=BANK.map(function(_,i){return i});var R=rng(Math.floor(Math.random()*2147483000));for(var i=order.length-1;i>0;i--){var j=Math.floor(R()*(i+1)),t=order[i];order[i]=order[j];order[j]=t}pos=0}return BANK[order[pos++]]}
var TOOLS=[
['After the crash',[['The Official Envelope','the-official-envelope','When the claim letters start arriving'],['Before You Sign','before-you-sign','Read the repair order before you sign it'],['Make the Month','make-the-month','When the deductible lands in a tight month']]],
['If someone is hurt, or a caller wants money',[['First Aid','first-aid','Learn bleeding control and CPR, free'],['The Hang-Up','the-hang-up','When a caller after the crash wants money'],['Ask GENO','free-tutor','Read a hard paper with you, in 83 languages']]]
];
var CSS='.fb{background:#000;color:#d9d4c7;font-family:"Source Serif 4",Georgia,"Times New Roman",serif;font-size:18px;line-height:1.6;padding:40px max(16px,env(safe-area-inset-left,0px)) 56px max(16px,env(safe-area-inset-right,0px))}.fb *{box-sizing:border-box}.fb .w{max-width:1000px;margin:0 auto}.fb h1,.fb h2,.fb h3,.fb .lab,.fb button,.fb .tab{font-family:Oswald,"Arial Narrow",Arial,sans-serif}.fb .lab{font-size:13px;letter-spacing:.16em;text-transform:uppercase;color:#d6b25e;margin:0 0 10px}.fb h1{font-size:clamp(50px,10vw,108px);line-height:.95;font-weight:600;color:#f2d27a;margin:0}.fb h2{font-size:clamp(26px,4vw,38px);line-height:1.12;font-weight:600;color:#fff;margin:0 0 12px}.fb h3{font-size:21px;font-weight:600;color:#fff;margin:0 0 8px}.fb p{margin:0 0 14px;max-width:66ch}.fb b{color:#fff}.fb a{color:#f2d27a}.fb .q{font-family:Oswald,"Arial Narrow",Arial,sans-serif;font-size:clamp(24px,3.6vw,34px);color:#f2d27a;margin:0 0 8px;line-height:1.2}.fb .lede{font-size:clamp(20px,2.6vw,24px);line-height:1.45;color:#fff;max-width:42ch;margin-top:18px}.fb .hero{display:block}.fb section{padding:44px 0 0;margin-top:44px;border-top:1px solid rgba(214,178,94,.32)}.fb .door{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:10px;margin-top:18px}.fb button{cursor:pointer;font-size:16px;letter-spacing:.03em;border-radius:6px}.fb .door button,.fb .opt{background:#000;color:#fff;border:1px solid rgba(214,178,94,.5);padding:14px 14px;text-align:left;font-size:17px;line-height:1.3}.fb .door button:hover,.fb .opt:hover{border-color:#f2d27a;color:#f2d27a}.fb .door button[aria-pressed="true"]{background:#d6b25e;color:#000;border-color:#d6b25e}.fb .go{background:#d6b25e;color:#000;border:1px solid #d6b25e;padding:11px 18px;font-weight:600}.fb .go:hover{background:#f2d27a}.fb .ghost{background:#000;color:#f2d27a;border:1px solid rgba(214,178,94,.6);padding:10px 16px}.fb .ghost:hover{border-color:#f2d27a}.fb .red{background:#c8102e;color:#fff;border:1px solid #c8102e;padding:11px 18px;font-weight:600}.fb .row{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}.fb .tabs{display:flex;flex-wrap:wrap;gap:6px;margin:22px 0 0}.fb .tab{background:#000;color:#d9d4c7;border:1px solid rgba(214,178,94,.4);border-bottom:0;border-radius:6px 6px 0 0;padding:9px 16px;font-size:15px;letter-spacing:.1em;text-transform:uppercase}.fb .tab[aria-selected="true"]{background:#d6b25e;color:#000;border-color:#d6b25e;font-weight:600}.fb .pane{border:1px solid rgba(214,178,94,.5);border-radius:0 8px 8px 8px;padding:22px 20px;background:#000}.fb .claim{border-left:4px solid #d6b25e;padding:4px 0 4px 16px;margin:0 0 18px}.fb .claim .hd{font-size:clamp(21px,3vw,27px);line-height:1.3;color:#fff;margin:0 0 6px}.fb .claim .mk{font-size:13px;color:#b9b09a;font-family:Arial,sans-serif;letter-spacing:.04em}.fb .ln{display:grid;grid-template-columns:150px minmax(0,1fr);gap:4px 16px;padding:10px 0;border-top:1px solid rgba(214,178,94,.2)}.fb .ln .k{font-family:Oswald,Arial,sans-serif;font-size:14px;letter-spacing:.12em;text-transform:uppercase;color:#d6b25e;padding-top:3px}.fb .ln .n{display:block;font-size:15.5px;color:#b9b09a;margin-top:3px}.fb .side{border:1px dashed rgba(214,178,94,.6);border-radius:8px;padding:14px 16px;margin:14px 0}.fb .qq{font-size:20px;color:#fff;margin:18px 0 10px}.fb .opts{display:grid;gap:8px;max-width:640px}.fb .opt.ok{border-color:#3fae6a;color:#9fe0b6}.fb .opt.no{border-color:#c8102e;color:#f3a3ae}.fb .opt[disabled]{cursor:default}.fb .fbk{border-left:3px solid #d6b25e;padding:6px 0 6px 14px;margin:12px 0;color:#fff;max-width:640px}.fb .hint{font-size:15.5px;color:#b9b09a;font-style:italic}.fb .sure button{background:#000;color:#fff;border:1px solid rgba(214,178,94,.5);padding:9px 14px}.fb .sure button[aria-pressed="true"]{background:#d6b25e;color:#000}.fb table{border-collapse:collapse;margin:10px 0;font-size:16.5px}.fb td,.fb th{border:1px solid rgba(214,178,94,.35);padding:7px 12px;text-align:left}.fb th{font-family:Oswald,Arial,sans-serif;font-weight:400;letter-spacing:.08em;color:#d6b25e;text-transform:uppercase;font-size:14px}.fb .road{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:12px 0}.fb .road button{background:#000;color:#fff;border:1px solid rgba(214,178,94,.5);padding:14px;text-align:left}.fb .road button b{display:block;font-size:20px;color:#f2d27a;letter-spacing:.08em}.fb .road button span{font-family:"Source Serif 4",Georgia,serif;font-size:15.5px;color:#d9d4c7;letter-spacing:0}.fb .ouro{display:flex;gap:14px;align-items:center}.fb .ouro img{width:64px;height:64px;flex:none}.fb .grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;margin-top:16px}.fb .box{border:1px solid rgba(214,178,94,.4);border-radius:8px;padding:18px}.fb .box p{font-size:16.5px}.fb .eg{color:#fff;font-style:italic}.fb .card{background:#fff;color:#000;border-radius:8px;padding:22px 24px;max-width:560px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5}.fb .card h3{color:#000;font-family:Arial,Helvetica,sans-serif;font-size:22px;margin:0 0 10px}.fb .card li{margin:0 0 8px}.fb .card p{color:#000}.fb .card b{color:#000}.fb .card ol,.fb .card ul{padding-left:22px;margin:0 0 10px}.fb .tools a{display:block;padding:8px 0;border-top:1px solid rgba(214,178,94,.2);text-decoration:none}.fb .tools a b{color:#f2d27a}.fb .tools a span{display:block;font-size:15.5px;color:#d9d4c7}.fb .small{font-size:15.5px;color:#b9b09a}.fb .ban{border:1px solid #c8102e;border-radius:8px;padding:12px 16px;margin:0 0 16px;color:#fff}@media (max-width:640px){.fb{font-size:17px}.fb .hero{grid-template-columns:1fr}.fb .bob{display:none}.fb .ln{grid-template-columns:1fr}.fb .pane{padding:18px 14px}}@media print{body.fb-print *{visibility:hidden !important}body.fb-print .fb .card.pr,body.fb-print .fb .card.pr *{visibility:visible !important}body.fb-print .fb .card.pr{position:absolute;left:0;top:0;max-width:none;width:100%;border-radius:0}}.fb .stand{border:1px solid rgba(214,178,94,.5);border-radius:8px;padding:16px 18px;margin:18px 0 0}.fb textarea,.fb input[type=number]{width:100%;background:#000;color:#fff;border:1px solid rgba(214,178,94,.6);border-radius:6px;font:17px/1.5 "Source Serif 4",Georgia,serif;padding:10px 12px}.fb input[type=number]{max-width:150px}.fb label.f{display:block;font-size:16px;margin:0 0 12px}.fb label.f span{display:block;color:#d9d4c7;margin:0 0 4px}.fb .calc{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:4px 18px}'+
'.fb .mine label{display:block;margin:0 0 14px}.fb .mine label b{display:block;margin:0 0 2px}.fb .mine label span{display:block;font-size:15.5px;color:#b9b09a;margin:0 0 5px}'+
'.fb .mine input[type=text]{width:100%;background:#000;color:#fff;border:1px solid rgba(214,178,94,.6);border-radius:6px;font:17px/1.5 "Source Serif 4",Georgia,serif;padding:10px 12px}'+
'.fb .card.pr{margin-top:6px}.fb .chk label{display:flex;gap:10px;align-items:flex-start;font-size:17px;color:#fff;margin:0 0 12px;cursor:pointer}.fb .chk input{width:22px;height:22px;flex:none;margin-top:3px;accent-color:#d6b25e}.fb .stand .tools{margin-top:8px}';
CSS+='.fb .ltr{background:#f5f1e8;color:#111;border-radius:6px;padding:20px 22px;margin:0 0 18px;font-family:Georgia,"Times New Roman",serif;max-width:680px;box-shadow:0 6px 24px rgba(0,0,0,.5)}.fb .ltr p{color:#111;font-size:16.5px;margin:0 0 10px;max-width:none}.fb .ltr .from{font-family:Arial,sans-serif;font-weight:700;font-size:15px;color:#111;letter-spacing:.02em}.fb .ltr .to{font-family:Arial,sans-serif;font-size:13.5px;color:#444}.fb .ltr .nb{font-style:italic;color:#7a1b1b}.fb .ltr .mk{font-family:Arial,sans-serif;font-size:12px;color:#666;margin:6px 0 0}.fb .lb label{display:block;margin:0 0 12px}.fb .lb label span{display:block;font-size:15.5px;color:#d9d4c7;margin:0 0 4px}.fb .lb input{width:100%;background:#000;color:#fff;border:1px solid rgba(214,178,94,.6);border-radius:6px;font:17px/1.5 Georgia,serif;padding:9px 12px}.fb .card table{width:100%}.fb .card td,.fb .card th{border:1px solid #000;color:#000;padding:10px 6px;font-size:13px}.fb .card th{font-family:Arial,sans-serif;letter-spacing:0;text-transform:none;color:#000}';
CSS+='.fb .steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:14px;margin:6px 0 18px}.fb .steps .box p{margin:0;font-size:16.5px;line-height:1.5}.fb .rights li{margin:0 0 8px}.fb .calm{border-left:3px solid #d6b25e;padding:4px 0 4px 14px;color:#fff}';
var who=null,quiz=null;
function shell(){
 var d='';WHO.forEach(function(S,i){d+='<button type="button" data-k="'+i+'" aria-pressed="false">'+esc(S.t)+'</button>'});
 var st='';MOVES.forEach(function(x){st+='<div class="box"><p class="lab">'+x[0]+'</p><p>'+esc(x[1])+'</p></div>'});
 var tl='';TOOLS.forEach(function(g){tl+='<div class="box tools"><p class="lab">'+g[0]+'</p>';g[1].forEach(function(t){tl+='<a href="'+U+t[1]+'"><b>'+esc(t[0])+'</b><span>'+esc(t[2])+'</span></a>'});tl+='</div>'});
 var lines='';for(var i=0;i<6;i++)lines+='<tr><td>&nbsp;</td><td></td></tr>';
 m.innerHTML='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;600&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&display=swap"><style>'+CSS+'</style>'+
 '<div class="fb"><div class="w">'+
 '<div class="hero"><div><p class="lab">Help me now \u00b7 Global Sovereign University \u00b7 Free \u00b7 No account</p><h1>The Fender Bender</h1>'+
 '<p class="q" style="margin-top:22px">\u201cI was just in a car accident, and I do not know what to do first.\u201d</p>'+
 '<p class="lede">Your heart is pounding. That is normal. You need six moves, in order.</p>'+
 '<p>Minutes after a crash, people sign papers, accept tows they did not call, and say things they regret. Here you learn the six moves at the roadside, your rights with tows and repair shops, practice on the sentences people really hear, and print the <b>Glovebox Card</b> that does the remembering for you.</p></div></div>'+
 '<div class="ban" style="margin-top:22px"><b>If anyone is hurt, if there is smoke or fire, or if the road is blocked, call 911 now.</b> Get everyone away from traffic. Nothing on this page matters more than that.</div>'+

 '<section id="fb-door"><p class="lab">Start here</p><h2>Where are you right now?</h2><p>Pick the one closest to your situation. You get a first move.</p><div class="door">'+d+'</div><div id="fb-hit"></div></section>'+

 '<section id="fb-read"><p class="lab">1 \u00b7 Read</p><h2>The six moves at the roadside</h2><p class="calm">Safe, Call, Swap, Shoot, Say little, Tell. In that order.</p><div class="steps">'+st+'</div></section>'+

 '<section id="fb-rights"><p class="lab">2 \u00b7 Know your rights</p><h2>Tows, shops and papers</h2>'+
 '<ul class="rights"><li><b>A tow you did not call.</b> Ask who sent it. You do not have to sign or hand over your keys. Use the tow your insurer, your roadside service or the police send.</li><li><b>Your repair shop.</b> Many states protect your right to choose where your car is fixed, even when your insurer has its own list of shops. Ask your insurer to put any rule in writing.</li><li><b>A written estimate first.</b> Read it before you sign a repair order.</li><li><b>Papers at the scene.</b> Sign only for the police or your own insurer.</li><li><b>Your own insurer.</b> Report the crash promptly, even when it was not your fault. Your policy explains your deadlines.</li><li><b>Your words.</b> You can ask the other driver\u2019s insurer to wait for a recorded statement until you have talked with your own insurer.</li></ul>'+
 '<p class="small">Laws differ by state. Your state\u2019s insurance department explains your rights and takes complaints about insurers.</p></section>'+

 '<section id="fb-bench"><p class="lab">3 \u00b7 Practice</p><h2>The Roadside Bench</h2><p>At the roadside you will hear confident sentences from strangers, tow drivers and insurers. Some are true. Some are not. Some depend. Practice now, on a calm day.</p><div id="fb-pb"></div></section>'+

 '<section id="fb-today"><p class="lab">One a day</p><h2>Today\u2019s Question</h2><p>One sentence a day, the same for everybody. One try that counts.</p><div id="fb-td"></div></section>'+

 '<section id="fb-card"><p class="lab">4 \u00b7 Decide</p><h2>The Glovebox Card</h2><p>Fill in your numbers, print it, fold it, and keep it with your registration and insurance card.</p>'+
 '<div class="card pr" data-pr="card"><h3>THE GLOVEBOX CARD \u00b7 Keep with your insurance card</h3><p><b>Anyone hurt, smoke, fire, or road blocked: call 911.</b></p>'+
 '<p><b>The six moves:</b> 1 SAFE: hazard lights, shoulder if you can, away from traffic. 2 CALL: 911 if needed; officer\u2019s name and report number. 3 SWAP: names, phones, insurer and policy number, license, plate, car. 4 SHOOT: every car, the plates, the damage, the scene, witnesses. 5 SAY LITTLE: facts only, no fault, sign nothing but police or my insurer. 6 TELL: my insurer today; a doctor if anything hurts.</p>'+
 '<p><b>My insurer:</b> ____________ \u00b7 <b>Policy #:</b> ____________ \u00b7 <b>Claims phone:</b> ____________ \u00b7 <b>Roadside help:</b> ____________</p>'+
 '<table><tr><th>The other driver</th><th></th></tr><tr><td>Name and phone</td><td></td></tr><tr><td>Insurer and policy #</td><td></td></tr><tr><td>License # and plate #</td><td></td></tr><tr><td>Car: make, model, color</td><td></td></tr><tr><td>Witness name and phone</td><td></td></tr><tr><td>Officer, badge, report #</td><td></td></tr></table>'+
 '<p style="font-size:12px">Global Sovereign University \u00b7 globalsovereignuniversity.org/the-fender-bender \u00b7 Free \u00b7 This card teaches; it is not legal advice.</p></div>'+
 '<div class="row"><button type="button" class="go" data-act="print" data-which="card">Print the Glovebox Card</button></div></section>'+

 '<section id="fb-share"><p class="lab">5 \u00b7 Share</p><h2>When someone you love calls from the roadside</h2><p>Teenagers, new drivers and elderly parents often call family first. This is what to say.</p>'+
 '<div class="card pr" data-pr="share"><h3>When someone calls you from a crash</h3><ol><li><b>\u201cIs anyone hurt?\u201d</b> If yes, or if there is smoke or fire: \u201cHang up and call 911 now.\u201d</li><li><b>\u201cTurn on the hazard lights and step away from traffic.\u201d</b></li><li><b>\u201cTake a breath. Do not argue, and do not sign anything.\u201d</b></li><li><b>\u201cGet their name, phone, insurance, license and plate. Photograph everything.\u201d</b></li><li><b>\u201cIf a tow truck you did not call shows up, ask who sent it.\u201d</b></li><li><b>\u201cI am on my way,\u201d</b> or \u201cCall me back when the officer leaves.\u201d</li></ol><p style="font-size:12px">Global Sovereign University \u00b7 globalsovereignuniversity.org/the-fender-bender \u00b7 Free</p></div>'+
 '<div class="row"><button type="button" class="go" data-act="print" data-which="share">Print the family guide</button></div></section>'+

 '<section id="fb-tools"><p class="lab">Keep going at GSU</p><h2>Other free doors</h2><div class="grid2">'+tl+'</div></section>'+

 '<section id="fb-why"><p class="lab">6 \u00b7 Where this comes from</p><h2>Borrowed, and said so</h2>'+
 '<p><b>The six moves</b> follow the advice insurers, AAA and the Insurance Information Institute give drivers: get safe, call for help when needed, exchange information, photograph the scene, avoid arguing about fault, and report to your insurer.</p>'+
 '<p><b>Your choice of repair shop</b> is protected by law in many states; California\u2019s Auto Body Repair Consumer Bill of Rights is one example. Your state insurance department can tell you the rule where you live.</p>'+
 '<p><b>The Glovebox Card</b> is a pilot\u2019s habit: a checklist does the remembering when your heart is pounding.</p>'+
 '<p class="small">This page teaches; it is not legal advice. Laws differ by state. Your answers stay only on this device.</p></section>'+
 '</div></div>';
}
function openWho(i){who=WHO[i];touch();$$('#fb-door .door button').forEach(function(b,j){b.setAttribute('aria-pressed',j===i?'true':'false')});
 $('#fb-hit').innerHTML='<div class="stand"><p class="lab">Your first move</p><p style="color:#fff">'+esc(who.n)+'</p><p><a href="'+who.go+'" data-jump="'+who.go+'">Take me there \u2192</a></p></div>'}
var LV={g:'GOOD',b:'BETTER',x:'BEST \u00b7 Endless'};
function bench(){
 var p=$('#fb-pb'),h='';
 if(quiz){var q=quiz.q;h='<p class="lab">'+LV[quiz.lv]+(quiz.lv==='x'?' \u00b7 run of '+quiz.run:' \u00b7 '+(quiz.i+1)+' of '+quiz.n)+'</p><p class="qq">'+esc(q[0])+'</p>';
  if(quiz.lv==='g'&&quiz.pick<0)h+='<p class="hint">Hint: ask yourself, does this keep me safe and keep my record?</p>';
  h+='<div class="opts">';ANS.forEach(function(o,i){var c='opt';if(quiz.pick>=0){if(i===q[1])c+=' ok';else if(i===quiz.pick)c+=' no'}h+='<button type="button" class="'+c+'" data-o="'+i+'"'+(quiz.pick>=0?' disabled':'')+'>'+o+'</button>'});h+='</div>';
  if(quiz.pick>=0){h+='<p class="fbk"><b>'+(quiz.pick===q[1]?'Right.':'Not this time.')+'</b> '+esc(q[2])+'</p>';
   var end=quiz.lv==='x'?quiz.pick!==q[1]:quiz.i+1>=quiz.n;
   if(end){if(quiz.lv==='x')h+='<p>Run over at <b>'+quiz.run+'</b>. Best: <b>'+ST.best+'</b>.</p>';else h+='<p>'+quiz.right+' of '+quiz.n+' right.'+(quiz.lv==='b'?(quiz.right>=4?' <b>A pass.</b>':' Four is a pass. Try again.'):'')+'</p>';
    h+='<div class="row"><button type="button" class="go" data-lv="'+quiz.lv+'">Again</button><button type="button" class="ghost" data-act="road">Back to the roads</button></div>'}
   else h+='<div class="row"><button type="button" class="go" data-act="next">Next</button></div>'}
 }else{
  h='<div class="road"><button type="button" data-lv="g"><b>GOOD</b><span>Three sentences. A hint with each one.</span></button><button type="button" data-lv="b"><b>BETTER</b><span>Five sentences. No hints. Four right is a pass.</span></button><button type="button" data-lv="x"><b>BEST</b><span>Endless. How many in a row?</span></button></div>'+
  '<div class="ouro"><img src="'+OURO+'" alt="The Ouroboros, the sign of a challenge with no end" width="64" height="64" loading="lazy"><p class="small" style="margin:0">BEST never ends. Your best run: <b>'+ST.best+'</b>. BETTER passes: <b>'+ST.pass+'</b>. Sentences answered: <b>'+ST.done+'</b>. Kept on this device only.</p></div>';
 }
 p.innerHTML=h;
}
function startQuiz(lv){touch();quiz={lv:lv,n:lv==='g'?3:lv==='b'?5:1e9,i:0,right:0,run:0,pick:-1,q:draw()}}
function answer(i){if(!quiz||quiz.pick>=0)return;quiz.pick=i;var ok=i===quiz.q[1];ST.done++;if(ok){quiz.right++;if(quiz.lv==='x'){quiz.run++;if(quiz.run>ST.best)ST.best=quiz.run}}
 var end=quiz.lv==='x'?!ok:quiz.i+1>=quiz.n;if(end&&quiz.lv==='b'&&quiz.right>=4)ST.pass++;save()}
function dayKey(d){d=d||new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function today(pick){
 var d=new Date(),n=Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/864e5),q=BANK[(n*7)%BANK.length],k=dayKey(),done=ST.today.d===k;
 if(pick!=null&&!done){var ok=pick===q[1],y=new Date();y.setDate(y.getDate()-1);ST.today.streak=ok?(ST.today.last===dayKey(y)?ST.today.streak+1:1):0;ST.today.d=k;ST.today.ok=ok;ST.today.pick=pick;if(ok)ST.today.last=k;save();done=true;touch()}
 var h='<p class="qq">'+esc(q[0])+'</p><div class="opts">';ANS.forEach(function(o,i){var c='opt';if(done){if(i===q[1])c+=' ok';else if(i===ST.today.pick)c+=' no'}h+='<button type="button" class="'+c+'" data-td="'+i+'"'+(done?' disabled':'')+'>'+o+'</button>'});h+='</div>';
 if(done)h+='<p class="fbk"><b>'+(ST.today.ok?'Right.':'Not today.')+'</b> '+esc(q[2])+'</p><p class="small">Days in a row: <b>'+ST.today.streak+'</b>. A new question tomorrow.</p>';
 $('#fb-td').innerHTML=h;
}
function printOne(w){
 var c=$('.card.pr[data-pr="'+w+'"]');if(!c)return;
 var f=document.createElement('iframe');f.setAttribute('aria-hidden','true');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(f);
 var dd=f.contentWindow.document;dd.open();dd.write('<!doctype html><html><head><meta charset="utf-8"><title>The Fender Bender - Global Sovereign University</title><style>@page{margin:.5in}body{font-family:Arial,Helvetica,sans-serif;color:#000;font-size:12.5pt;line-height:1.4;margin:0}h3{font-size:16pt;margin:0 0 8px}p{margin:0 0 8px}ul,ol{margin:0 0 8px;padding-left:22px}li{margin:0 0 5px}.card{border:2px dashed #000;padding:16px 18px}</style></head><body><div class="card">'+c.innerHTML+'</div></body></html>');dd.close();
 setTimeout(function(){try{f.contentWindow.focus();f.contentWindow.print()}catch(e){}setTimeout(function(){f.remove()},1500)},250);
}
function go(sel,d){setTimeout(function(){var e=document.querySelector(sel);if(e)e.scrollIntoView({behavior:'smooth',block:'start'})},d||0)}
shell();bench();today();
m.addEventListener('click',function(e){
 var b=e.target.closest('button,a[data-jump]');if(!b)return;
 if(b.hasAttribute('data-jump')){e.preventDefault();go(b.getAttribute('data-jump'));return}
 if(b.hasAttribute('data-k')){openWho(+b.getAttribute('data-k'));return}
 if(b.hasAttribute('data-lv')){startQuiz(b.getAttribute('data-lv'));bench();return}
 if(b.hasAttribute('data-o')){answer(+b.getAttribute('data-o'));bench();return}
 if(b.hasAttribute('data-td')){today(+b.getAttribute('data-td'));return}
 var a=b.getAttribute('data-act');
 if(a==='next'){quiz.i++;quiz.pick=-1;quiz.q=draw();bench()}
 else if(a==='road'){quiz=null;bench()}
 else if(a==='print'){touch();printOne(b.getAttribute('data-which'))}
});
var H=location.hash;if(/today/.test(H))go('#fb-today',300);else if(/card/.test(H))go('#fb-card',300);else if(/rights/.test(H))go('#fb-rights',300);else if(/share/.test(H))go('#fb-share',300);
})();
