/* GSU THE MEDICINE CABINET v1.0.0 \u00b7 Dec 10 2026 \u00b7 Global Sovereign University \u00b7 page /the-medicine-cabinet
   The Help Me Now hub for "I take several medicines (or I manage them for someone), and I am afraid of getting it wrong."
   From the Chancellor's list "New Help Me Now topics" (Dec 10 2026). Takeaway: the Wallet Medication & Allergy Card.
   BUILT CAREFULLY (plan, Dec 10): this page teaches label reading and keeping a medicine list to show the pharmacist. It never
   gives doses or medical advice; every section says ask your pharmacist or doctor. FRONT DOOR, READ (parts of a label), KNOW YOUR
   RIGHTS (questions you may always ask), PRACTICE (the Cabinet Bench on the Trifurcation Road, endless BEST with Ouroboros),
   TODAY'S QUESTION, DECIDE: the Wallet Card builder (prints; nothing typed leaves the device), SHARE: caring for someone else.
   Checked Dec 10 2026 against health.gov MyHealthfinder (keep a list, share it, ask the pharmacist) and pharmacist label guides.
   Poison Help 1-800-222-1222 (US). localStorage gsu-mc-v1 (bench only; the card's typed words are not saved).
   Hash: #today, #card, #read, #share. Mount: <div id="gsu-mc-mount"></div>. */
(function(){
'use strict';
var U='https://www.globalsovereignuniversity.org/';
var OURO='https://cdn.prod.website-files.com/690a4028667a2e2c27b665d0/6afcd946ea95d46e48cda92c_gsu-ouroboros-144.webp';
var m=document.getElementById('gsu-mc-mount');
if(!m){m=document.createElement('div');m.id='gsu-mc-mount';(document.currentScript&&document.currentScript.parentNode||document.body).appendChild(m)}
if(m.getAttribute('data-on'))return;m.setAttribute('data-on','1');
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function $(s,r){return (r||m).querySelector(s)}
function $$(s,r){return [].slice.call((r||m).querySelectorAll(s))}
var ST={pass:0,done:0,best:0,today:{d:'',ok:null,streak:0,last:''}};
try{var raw=localStorage.getItem('gsu-mc-v1');if(raw){var o=JSON.parse(raw);for(var k in o)ST[k]=o[k]}}catch(e){}
function save(){try{localStorage.setItem('gsu-mc-v1',JSON.stringify(ST))}catch(e){}}
var used=0;function touch(){used++;if(used===3&&typeof window.GSU_TOOL_USED==='function'){try{window.GSU_TOOL_USED('The Medicine Cabinet')}catch(e){}}}

var WHO=[
{t:'I take several medicines and lose track',n:'Write every one down, including vitamins, herbs and over-the-counter pills, using the words on each label. Then take the list to your pharmacist and ask: \u201cDo any of these work against each other, or need to be taken apart?\u201d',go:'#mc-card'},
{t:'I manage medicines for a parent or spouse',n:'Make their list first, from the bottles in the house. Bring it, and the bottles, to the next pharmacy or doctor visit. Ask the pharmacist about anything that confuses you; that is their job.',go:'#mc-share'},
{t:'I cannot read or understand my label',n:'Learn the parts of a label below. Then ask the pharmacy for large print or a label read aloud; many pharmacies offer it. You can always ask the pharmacist to explain it again.',go:'#mc-read'},
{t:'I missed a dose, or took one twice',n:'Do not guess. Call your pharmacist or the number on the bottle, and ask what to do. If someone took too much or swallowed the wrong medicine, call Poison Help at 1-800-222-1222. If they are very sick or not breathing well, call 911.',go:'#mc-bench'},
{t:'I feel strange since starting a new medicine',n:'Write down what you feel and when it started. Call your pharmacist or doctor today and ask. If it is severe (trouble breathing, swelling of the face or throat, chest pain), call 911.',go:'#mc-rights'}
];
var LABEL=[
['Your name','First check the label is for you, or for the person you are giving it to.'],
['Medicine name and strength','The name of the medicine, and how strong each pill or measure is. Make sure it matches what your doctor said.'],
['Directions','How to take it and when, in the prescriber\u2019s words. Follow the label exactly; if you are unsure, ask the pharmacist.'],
['Warning stickers','Small colored labels: take with food, may cause drowsiness, do not drink alcohol, and more. Read every one.'],
['Refills and dates','How many refills are left, and when it was filled. Old or expired medicine should be asked about, not used.'],
['Pharmacy and prescriber','Who to call with a question: the pharmacy number and the name of the person who prescribed it.']
];
var BANK=[
['A friend says: \u201cMy pills worked for me; take some of mine.\u201d',1,'Not safe. A prescription is for one person. Never share or borrow medicines. Ask your own doctor.'],
['You keep a written list of every medicine, vitamin and herb you take.',0,'True. Share it with your doctor and pharmacist at every visit.'],
['Over-the-counter medicines and vitamins do not need to be on your list.',1,'Not true. They can work against your prescriptions. Put everything on the list.'],
['You are not sure what the directions on the label mean. You call the pharmacist.',0,'True. Explaining your medicine is part of the pharmacist\u2019s job, and it is free.'],
['You missed a dose, so you take two next time to catch up.',1,'Not safe to guess. Ask your pharmacist or read the leaflet that came with it. Do not double up on your own.'],
['A website you found says you can stop your medicine as soon as you feel better.',2,'It depends on the medicine. Some must not be stopped suddenly. Ask the person who prescribed it before you stop.'],
['You check that your name is on the label before you take a new bottle home.',0,'True. Mix-ups happen. Check your name, the medicine and the strength at the counter.'],
['A warning sticker says \u201cmay cause drowsiness.\u201d You plan to drive anyway.',1,'Not wise. Ask your pharmacist how it may affect you before you drive.'],
['You ask the pharmacy for large print or a label read aloud.',0,'True. Many pharmacies offer large print, other languages, or talking labels. Ask.'],
['You put all your pills in one jar to save space.',1,'Not safe. Keep medicines in their labeled containers, or use a labeled pill organizer filled from them.'],
['Someone swallowed medicine that was not theirs. You call Poison Help.',0,'True. Poison Help is 1-800-222-1222 in the US, any hour. Call 911 if they are very sick.'],
['Your new medicine looks different from last month\u2019s.',2,'It depends. It may be a different maker, or a mistake. Ask the pharmacist before you take it.'],
['You bring all your bottles, or your list, to a new doctor\u2019s visit.',0,'True. It is the fastest way for a new doctor to see the whole picture.'],
['You leave medicines on the kitchen table where grandchildren visit.',1,'Not safe. Store medicines up and away, out of sight and reach of children.'],
['A medicine says \u201cstore in the refrigerator.\u201d You keep it in the bathroom cabinet.',1,'Not right. Follow the storage directions on the label; some medicines need the refrigerator.'],
['You write your allergies on your wallet card.',0,'True. In an emergency, it speaks for you.'],
['An online store sells your prescription medicine without a prescription, very cheap.',1,'Not safe. Medicines from unknown sellers may be fake or wrong. Use a licensed pharmacy.'],
['You feel a new rash after starting a medicine. You wait a week to see.',2,'It depends, but do not just wait. Call your pharmacist or doctor today. Trouble breathing or a swollen face or throat: call 911.'],
['You keep one pharmacy for all your prescriptions when you can.',0,'True. One pharmacy can see everything you take and catch problems.'],
['The leaflet that comes with your medicine is too long, so you throw it away.',2,'It depends. Ask the pharmacist to point out the parts that matter for you, and keep it.']
];
var ANS=['True','Not true','It depends: ask your pharmacist'];
function rng(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
var order=[],pos=0;function draw(){if(!order.length||pos>=order.length){order=BANK.map(function(_,i){return i});var R=rng(Math.floor(Math.random()*2147483000));for(var i=order.length-1;i>0;i--){var j=Math.floor(R()*(i+1)),t=order[i];order[i]=order[j];order[j]=t}pos=0}return BANK[order[pos++]]}
var TOOLS=[
['Health',[['The Exam Room Coach','exam-room-coach','Questions to ask at the doctor visit'],['First Aid','first-aid','Learn first aid and CPR, free'],['Share the Load','share-the-load','When you care for everyone']]],
['Paper and help',[['The Reading Climb','the-reading-climb','Read the paper in front of you'],['Make the Month','make-the-month','When medicine costs squeeze the month'],['Ask GENO','free-tutor','Read a label with you, in 83 languages']]]
];
var CSS='.mc{background:#000;color:#d9d4c7;font-family:"Source Serif 4",Georgia,"Times New Roman",serif;font-size:18px;line-height:1.6;padding:40px max(16px,env(safe-area-inset-left,0px)) 56px max(16px,env(safe-area-inset-right,0px))}.mc *{box-sizing:border-box}.mc .w{max-width:1000px;margin:0 auto}.mc h1,.mc h2,.mc h3,.mc .lab,.mc button,.mc .tab{font-family:Oswald,"Arial Narrow",Arial,sans-serif}.mc .lab{font-size:13px;letter-spacing:.16em;text-transform:uppercase;color:#d6b25e;margin:0 0 10px}.mc h1{font-size:clamp(50px,10vw,108px);line-height:.95;font-weight:600;color:#f2d27a;margin:0}.mc h2{font-size:clamp(26px,4vw,38px);line-height:1.12;font-weight:600;color:#fff;margin:0 0 12px}.mc h3{font-size:21px;font-weight:600;color:#fff;margin:0 0 8px}.mc p{margin:0 0 14px;max-width:66ch}.mc b{color:#fff}.mc a{color:#f2d27a}.mc .q{font-family:Oswald,"Arial Narrow",Arial,sans-serif;font-size:clamp(24px,3.6vw,34px);color:#f2d27a;margin:0 0 8px;line-height:1.2}.mc .lede{font-size:clamp(20px,2.6vw,24px);line-height:1.45;color:#fff;max-width:42ch;margin-top:18px}.mc .hero{display:block}.mc section{padding:44px 0 0;margin-top:44px;border-top:1px solid rgba(214,178,94,.32)}.mc .door{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:10px;margin-top:18px}.mc button{cursor:pointer;font-size:16px;letter-spacing:.03em;border-radius:6px}.mc .door button,.mc .opt{background:#000;color:#fff;border:1px solid rgba(214,178,94,.5);padding:14px 14px;text-align:left;font-size:17px;line-height:1.3}.mc .door button:hover,.mc .opt:hover{border-color:#f2d27a;color:#f2d27a}.mc .door button[aria-pressed="true"]{background:#d6b25e;color:#000;border-color:#d6b25e}.mc .go{background:#d6b25e;color:#000;border:1px solid #d6b25e;padding:11px 18px;font-weight:600}.mc .go:hover{background:#f2d27a}.mc .ghost{background:#000;color:#f2d27a;border:1px solid rgba(214,178,94,.6);padding:10px 16px}.mc .ghost:hover{border-color:#f2d27a}.mc .red{background:#c8102e;color:#fff;border:1px solid #c8102e;padding:11px 18px;font-weight:600}.mc .row{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}.mc .tabs{display:flex;flex-wrap:wrap;gap:6px;margin:22px 0 0}.mc .tab{background:#000;color:#d9d4c7;border:1px solid rgba(214,178,94,.4);border-bottom:0;border-radius:6px 6px 0 0;padding:9px 16px;font-size:15px;letter-spacing:.1em;text-transform:uppercase}.mc .tab[aria-selected="true"]{background:#d6b25e;color:#000;border-color:#d6b25e;font-weight:600}.mc .pane{border:1px solid rgba(214,178,94,.5);border-radius:0 8px 8px 8px;padding:22px 20px;background:#000}.mc .claim{border-left:4px solid #d6b25e;padding:4px 0 4px 16px;margin:0 0 18px}.mc .claim .hd{font-size:clamp(21px,3vw,27px);line-height:1.3;color:#fff;margin:0 0 6px}.mc .claim .mk{font-size:13px;color:#b9b09a;font-family:Arial,sans-serif;letter-spacing:.04em}.mc .ln{display:grid;grid-template-columns:150px minmax(0,1fr);gap:4px 16px;padding:10px 0;border-top:1px solid rgba(214,178,94,.2)}.mc .ln .k{font-family:Oswald,Arial,sans-serif;font-size:14px;letter-spacing:.12em;text-transform:uppercase;color:#d6b25e;padding-top:3px}.mc .ln .n{display:block;font-size:15.5px;color:#b9b09a;margin-top:3px}.mc .side{border:1px dashed rgba(214,178,94,.6);border-radius:8px;padding:14px 16px;margin:14px 0}.mc .qq{font-size:20px;color:#fff;margin:18px 0 10px}.mc .opts{display:grid;gap:8px;max-width:640px}.mc .opt.ok{border-color:#3fae6a;color:#9fe0b6}.mc .opt.no{border-color:#c8102e;color:#f3a3ae}.mc .opt[disabled]{cursor:default}.mc .fb{border-left:3px solid #d6b25e;padding:6px 0 6px 14px;margin:12px 0;color:#fff;max-width:640px}.mc .hint{font-size:15.5px;color:#b9b09a;font-style:italic}.mc .sure button{background:#000;color:#fff;border:1px solid rgba(214,178,94,.5);padding:9px 14px}.mc .sure button[aria-pressed="true"]{background:#d6b25e;color:#000}.mc table{border-collapse:collapse;margin:10px 0;font-size:16.5px}.mc td,.mc th{border:1px solid rgba(214,178,94,.35);padding:7px 12px;text-align:left}.mc th{font-family:Oswald,Arial,sans-serif;font-weight:400;letter-spacing:.08em;color:#d6b25e;text-transform:uppercase;font-size:14px}.mc .road{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:12px 0}.mc .road button{background:#000;color:#fff;border:1px solid rgba(214,178,94,.5);padding:14px;text-align:left}.mc .road button b{display:block;font-size:20px;color:#f2d27a;letter-spacing:.08em}.mc .road button span{font-family:"Source Serif 4",Georgia,serif;font-size:15.5px;color:#d9d4c7;letter-spacing:0}.mc .ouro{display:flex;gap:14px;align-items:center}.mc .ouro img{width:64px;height:64px;flex:none}.mc .grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;margin-top:16px}.mc .box{border:1px solid rgba(214,178,94,.4);border-radius:8px;padding:18px}.mc .box p{font-size:16.5px}.mc .eg{color:#fff;font-style:italic}.mc .card{background:#fff;color:#000;border-radius:8px;padding:22px 24px;max-width:560px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5}.mc .card h3{color:#000;font-family:Arial,Helvetica,sans-serif;font-size:22px;margin:0 0 10px}.mc .card li{margin:0 0 8px}.mc .card p{color:#000}.mc .card b{color:#000}.mc .card ol,.mc .card ul{padding-left:22px;margin:0 0 10px}.mc .tools a{display:block;padding:8px 0;border-top:1px solid rgba(214,178,94,.2);text-decoration:none}.mc .tools a b{color:#f2d27a}.mc .tools a span{display:block;font-size:15.5px;color:#d9d4c7}.mc .small{font-size:15.5px;color:#b9b09a}.mc .ban{border:1px solid #c8102e;border-radius:8px;padding:12px 16px;margin:0 0 16px;color:#fff}@media (max-width:640px){.mc{font-size:17px}.mc .hero{grid-template-columns:1fr}.mc .bob{display:none}.mc .ln{grid-template-columns:1fr}.mc .pane{padding:18px 14px}}@media print{body.mc-print *{visibility:hidden !important}body.mc-print .mc .card.pr,body.mc-print .mc .card.pr *{visibility:visible !important}body.mc-print .mc .card.pr{position:absolute;left:0;top:0;max-width:none;width:100%;border-radius:0}}.mc .stand{border:1px solid rgba(214,178,94,.5);border-radius:8px;padding:16px 18px;margin:18px 0 0}.mc textarea,.mc input[type=number]{width:100%;background:#000;color:#fff;border:1px solid rgba(214,178,94,.6);border-radius:6px;font:17px/1.5 "Source Serif 4",Georgia,serif;padding:10px 12px}.mc input[type=number]{max-width:150px}.mc label.f{display:block;font-size:16px;margin:0 0 12px}.mc label.f span{display:block;color:#d9d4c7;margin:0 0 4px}.mc .calc{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:4px 18px}'+
'.mc .mine label{display:block;margin:0 0 14px}.mc .mine label b{display:block;margin:0 0 2px}.mc .mine label span{display:block;font-size:15.5px;color:#b9b09a;margin:0 0 5px}'+
'.mc .mine input[type=text]{width:100%;background:#000;color:#fff;border:1px solid rgba(214,178,94,.6);border-radius:6px;font:17px/1.5 "Source Serif 4",Georgia,serif;padding:10px 12px}'+
'.mc .card.pr{margin-top:6px}.mc .chk label{display:flex;gap:10px;align-items:flex-start;font-size:17px;color:#fff;margin:0 0 12px;cursor:pointer}.mc .chk input{width:22px;height:22px;flex:none;margin-top:3px;accent-color:#d6b25e}.mc .stand .tools{margin-top:8px}';
CSS+='.mc .ltr{background:#f5f1e8;color:#111;border-radius:6px;padding:20px 22px;margin:0 0 18px;font-family:Georgia,"Times New Roman",serif;max-width:680px;box-shadow:0 6px 24px rgba(0,0,0,.5)}.mc .ltr p{color:#111;font-size:16.5px;margin:0 0 10px;max-width:none}.mc .ltr .from{font-family:Arial,sans-serif;font-weight:700;font-size:15px;color:#111;letter-spacing:.02em}.mc .ltr .to{font-family:Arial,sans-serif;font-size:13.5px;color:#444}.mc .ltr .nb{font-style:italic;color:#7a1b1b}.mc .ltr .mk{font-family:Arial,sans-serif;font-size:12px;color:#666;margin:6px 0 0}.mc .lb label{display:block;margin:0 0 12px}.mc .lb label span{display:block;font-size:15.5px;color:#d9d4c7;margin:0 0 4px}.mc .lb input{width:100%;background:#000;color:#fff;border:1px solid rgba(214,178,94,.6);border-radius:6px;font:17px/1.5 Georgia,serif;padding:9px 12px}.mc .card table{width:100%}.mc .card td,.mc .card th{border:1px solid #000;color:#000;padding:10px 6px;font-size:13px}.mc .card th{font-family:Arial,sans-serif;letter-spacing:0;text-transform:none;color:#000}';
CSS+='.mc .steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:14px;margin:6px 0 18px}.mc .steps .box p{margin:0;font-size:16.5px;line-height:1.5}.mc .rights li{margin:0 0 8px}.mc .calm{border-left:3px solid #d6b25e;padding:4px 0 4px 14px;color:#fff}.mc .lb input{width:100%;background:#000;color:#fff;border:1px solid rgba(214,178,94,.6);border-radius:6px;font:17px/1.5 Georgia,serif;padding:9px 12px}.mc .lb label{display:block;margin:0 0 12px}.mc .lb label span{display:block;font-size:15.5px;color:#d9d4c7;margin:0 0 4px}.mc .medrow{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr));gap:4px 12px;border-top:1px solid rgba(214,178,94,.25);padding-top:10px;margin-top:6px}';
var who=null,quiz=null,NROWS=8;
function cardText(){
 function v(id){var e=$('#'+id);return e&&e.value.trim()?esc(e.value.trim()):''}
 var b=$('#mc-cardbox');if(!b)return;
 var rows='';for(var i=0;i<NROWS;i++){rows+='<tr><td>'+(v('mc-n'+i)||'&nbsp;')+'</td><td>'+v('mc-s'+i)+'</td><td>'+v('mc-d'+i)+'</td><td>'+v('mc-w'+i)+'</td></tr>'}
 b.innerHTML='<h3>MY MEDICINES AND ALLERGIES \u00b7 Show this to every doctor, pharmacist and emergency worker</h3>'+
 '<p><b>Name:</b> '+(v('mc-name')||'______________')+' \u00b7 <b>Date of this list:</b> '+(v('mc-date')||'______________')+'</p>'+
 '<p><b>ALLERGIES and bad reactions:</b> '+(v('mc-all')||'______________________________')+'</p>'+
 '<table><tr><th>Medicine (as on the label)</th><th>Strength</th><th>Directions, copied from the label</th><th>What it is for</th></tr>'+rows+'</table>'+
 '<p><b>Pharmacy:</b> '+(v('mc-ph')||'______________')+' \u00b7 <b>Doctor:</b> '+(v('mc-dr')||'______________')+' \u00b7 <b>Emergency contact:</b> '+(v('mc-ec')||'______________')+'</p>'+
 '<p style="font-size:12px">Poison Help 1-800-222-1222 \u00b7 Emergency 911 \u00b7 Copy directions exactly from each label; ask your pharmacist about anything unclear. Global Sovereign University \u00b7 globalsovereignuniversity.org/the-medicine-cabinet \u00b7 This card is a list, not medical advice.</p>';
}
function shell(){
 var d='';WHO.forEach(function(S,i){d+='<button type="button" data-k="'+i+'" aria-pressed="false">'+esc(S.t)+'</button>'});
 var st='';LABEL.forEach(function(x,i){st+='<div class="box"><p class="lab">'+(i+1)+' \u00b7 '+esc(x[0])+'</p><p>'+esc(x[1])+'</p></div>'});
 var tl='';TOOLS.forEach(function(g){tl+='<div class="box tools"><p class="lab">'+g[0]+'</p>';g[1].forEach(function(t){tl+='<a href="'+U+t[1]+'"><b>'+esc(t[0])+'</b><span>'+esc(t[2])+'</span></a>'});tl+='</div>'});
 function f(id,l){return '<label><span>'+l+'</span><input type="text" id="mc-'+id+'" autocomplete="off"></label>'}
 var meds='';for(var i=0;i<NROWS;i++){meds+='<div class="medrow">'+f('n'+i,'Medicine '+(i+1)+' (name on the label)')+f('s'+i,'Strength')+f('d'+i,'Directions, copied from the label')+f('w'+i,'What it is for')+'</div>'}
 m.innerHTML='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;600&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&display=swap"><style>'+CSS+'</style>'+
 '<div class="mc"><div class="w">'+
 '<div class="hero"><div><p class="lab">Help me now \u00b7 Global Sovereign University \u00b7 Free \u00b7 No account</p><h1>The Medicine Cabinet</h1>'+
 '<p class="q" style="margin-top:22px">\u201cI take several medicines, or I manage them for someone I love, and I am afraid of getting it wrong.\u201d</p>'+
 '<p class="lede">You do not have to remember it all. You need one list, one label at a time, and a pharmacist you are not afraid to ask.</p>'+
 '<p>This page teaches you to read a medicine label, keep one list of everything you take, and print the <b>Wallet Medication &amp; Allergy Card</b>. It does not tell you how much medicine to take; your label, your pharmacist and your doctor do that.</p></div></div>'+
 '<div class="ban" style="margin-top:22px"><b>Someone took too much medicine, or the wrong one? Call Poison Help: 1-800-222-1222 (US, any hour).</b> If they are very sick, not breathing well, or will not wake up, call 911.</div>'+

 '<section id="mc-door"><p class="lab">Start here</p><h2>What is worrying you?</h2><p>Pick the one closest to your situation. You get a first move.</p><div class="door">'+d+'</div><div id="mc-hit"></div></section>'+

 '<section id="mc-read"><p class="lab">1 \u00b7 Read</p><h2>The six parts of a prescription label</h2><p class="calm">Read the label every time you pick up a medicine, even a refill. Labels look different from state to state and pharmacy to pharmacy; these parts are almost always there.</p><div class="steps">'+st+'</div></section>'+

 '<section id="mc-rights"><p class="lab">2 \u00b7 Know your rights</p><h2>Questions you may always ask</h2>'+
 '<ul class="rights"><li><b>\u201cWhat is this for, and how do I take it?\u201d</b> Your pharmacist will explain any medicine, free, every time.</li><li><b>\u201cDoes this work against anything else I take?\u201d</b> Bring your whole list, including vitamins, herbs and over-the-counter pills.</li><li><b>\u201cWhat should I do if I miss a dose?\u201d</b> Ask before it happens, and write the answer on your list.</li><li><b>\u201cWhat side effects mean I should call you?\u201d</b></li><li><b>\u201cCan I have this in large print, read aloud, or in my language?\u201d</b> Many pharmacies can.</li><li><b>\u201cIs there a less expensive version?\u201d</b> Ask about generics; only your prescriber and pharmacist can say if one fits.</li></ul>'+
 '<p class="small">This page teaches how to read and organize; it is not medical advice. Never start, stop or change a medicine without asking your doctor or pharmacist.</p></section>'+

 '<section id="mc-bench"><p class="lab">3 \u00b7 Practice</p><h2>The Cabinet Bench</h2><p>Friends, websites and old habits all give medicine advice. Some is sound. Some is dangerous. Much of it depends, and the answer is \u201cask your pharmacist.\u201d Practice spotting which is which.</p><div id="mc-pb"></div></section>'+

 '<section id="mc-today"><p class="lab">One a day</p><h2>Today\u2019s Cabinet Question</h2><p>One sentence a day, the same for everybody. One try that counts.</p><div id="mc-td"></div></section>'+

 '<section id="mc-card"><p class="lab">4 \u00b7 Decide</p><h2>The Wallet Medication &amp; Allergy Card</h2><p>Type each medicine exactly as it appears on its label, then print the card, fold it, and keep it in your wallet. Bring it to every appointment. Nothing you type is sent anywhere or saved; when you close this page, it is gone, so print it first.</p>'+
 '<div class="lb"><div class="calc">'+f('name','Your name (or the person you care for)')+f('date','Date of this list')+f('all','Allergies and bad reactions (write \u201cnone known\u201d if none)')+f('ph','Pharmacy name and phone')+f('dr','Doctor name and phone')+f('ec','Emergency contact')+'</div>'+meds+'</div>'+
 '<div class="card pr" data-pr="card" id="mc-cardbox"></div><div class="row"><button type="button" class="go" data-act="print" data-which="card">Print my card</button></div></section>'+

 '<section id="mc-share"><p class="lab">5 \u00b7 Share</p><h2>Caring for someone else\u2019s medicines</h2><p>Many people manage pills for a parent or spouse. This is how to do it safely.</p>'+
 '<div class="card pr" data-pr="share"><h3>Caring for someone\u2019s medicines</h3><ol><li><b>Make their list</b> from the bottles in the house, using the words on each label.</li><li><b>Take the list and the bottles</b> to the pharmacist and ask: \u201cIs everything here still needed? Do any of these work against each other?\u201d</li><li><b>Use one pharmacy</b> when you can, so one person sees everything.</li><li><b>Use a labeled pill organizer</b>, filled from the labeled bottles, if it helps. Ask the pharmacist to check it the first time.</li><li><b>Write down changes</b> the day they happen, and the date.</li><li><b>Keep Poison Help on the refrigerator:</b> 1-800-222-1222.</li><li><b>Store medicines up and away</b> from children and visitors.</li></ol><p style="font-size:12px">Global Sovereign University \u00b7 globalsovereignuniversity.org/the-medicine-cabinet \u00b7 Not medical advice; ask your pharmacist or doctor.</p></div>'+
 '<div class="row"><button type="button" class="go" data-act="print" data-which="share">Print the caregiver guide</button></div></section>'+

 '<section id="mc-tools"><p class="lab">Keep going at GSU</p><h2>Other free doors</h2><div class="grid2">'+tl+'</div></section>'+

 '<section id="mc-why"><p class="lab">6 \u00b7 Where this comes from</p><h2>Borrowed, and said so</h2>'+
 '<p><b>Keeping one medicine list and sharing it, and asking the pharmacist:</b> the U.S. Department of Health and Human Services\u2019 MyHealthfinder advice on using medicines safely.</p>'+
 '<p><b>The parts of a label:</b> pharmacists\u2019 guides to reading prescription labels. Labels differ by state and pharmacy.</p>'+
 '<p><b>Poison Help:</b> 1-800-222-1222 connects to your local poison center in the United States.</p>'+
 '<p class="small">This page teaches; it is not medical advice and never gives doses. Ask your pharmacist or doctor. Your bench answers stay only on this device.</p></section>'+
 '</div></div>';
}
function openWho(i){who=WHO[i];touch();$$('#mc-door .door button').forEach(function(b,j){b.setAttribute('aria-pressed',j===i?'true':'false')});
 $('#mc-hit').innerHTML='<div class="stand"><p class="lab">Your first move</p><p style="color:#fff">'+esc(who.n)+'</p><p><a href="'+who.go+'" data-jump="'+who.go+'">Take me there \u2192</a></p></div>'}
var LV={g:'GOOD',b:'BETTER',x:'BEST \u00b7 Endless'};
function bench(){
 var p=$('#mc-pb'),h='';
 if(quiz){var q=quiz.q;h='<p class="lab">'+LV[quiz.lv]+(quiz.lv==='x'?' \u00b7 run of '+quiz.run:' \u00b7 '+(quiz.i+1)+' of '+quiz.n)+'</p><p class="qq">'+esc(q[0])+'</p>';
  if(quiz.lv==='g'&&quiz.pick<0)h+='<p class="hint">Hint: when in doubt, the answer is usually: ask your pharmacist.</p>';
  h+='<div class="opts">';ANS.forEach(function(o,i){var c='opt';if(quiz.pick>=0){if(i===q[1])c+=' ok';else if(i===quiz.pick)c+=' no'}h+='<button type="button" class="'+c+'" data-o="'+i+'"'+(quiz.pick>=0?' disabled':'')+'>'+o+'</button>'});h+='</div>';
  if(quiz.pick>=0){h+='<p class="fb"><b>'+(quiz.pick===q[1]?'Right.':'Not this time.')+'</b> '+esc(q[2])+'</p>';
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
 if(done)h+='<p class="fb"><b>'+(ST.today.ok?'Right.':'Not today.')+'</b> '+esc(q[2])+'</p><p class="small">Days in a row: <b>'+ST.today.streak+'</b>. A new question tomorrow.</p>';
 $('#mc-td').innerHTML=h;
}
function printOne(w){
 var c=$('.card.pr[data-pr="'+w+'"]');if(!c)return;
 var f=document.createElement('iframe');f.setAttribute('aria-hidden','true');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(f);
 var dd=f.contentWindow.document;dd.open();dd.write('<!doctype html><html><head><meta charset="utf-8"><title>The Medicine Cabinet - Global Sovereign University</title><style>@page{margin:.5in}body{font-family:Arial,Helvetica,sans-serif;color:#000;font-size:12.5pt;line-height:1.4;margin:0}h3{font-size:16pt;margin:0 0 8px}p{margin:0 0 8px}ul,ol{margin:0 0 8px;padding-left:22px}li{margin:0 0 5px}.card{border:2px dashed #000;padding:16px 18px}</style></head><body><div class="card">'+c.innerHTML+'</div></body></html>');dd.close();
 setTimeout(function(){try{f.contentWindow.focus();f.contentWindow.print()}catch(e){}setTimeout(function(){f.remove()},1500)},250);
}
function go(sel,d){setTimeout(function(){var e=document.querySelector(sel);if(e)e.scrollIntoView({behavior:'smooth',block:'start'})},d||0)}
shell();bench();today();cardText();
m.addEventListener('input',function(e){if(e.target.id&&e.target.id.indexOf('mc-')===0)cardText()});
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
var H=location.hash;if(/today/.test(H))go('#mc-today',300);else if(/card/.test(H))go('#mc-card',300);else if(/read/.test(H))go('#mc-read',300);else if(/share/.test(H))go('#mc-share',300);
})();
