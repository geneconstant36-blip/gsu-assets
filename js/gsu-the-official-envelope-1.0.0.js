/* GSU THE OFFICIAL ENVELOPE v1.0.1 (Dec 10 2026, Chancellor 9:43 am: added "What the dispute letter does, and what it does not" and the Stop Contact Letter builder, checked on consumerfinance.gov; hash #stop) \u00b7 was v1.0.0 \u00b7 Dec 10 2026 \u00b7 Global Sovereign University \u00b7 page /the-official-envelope
   The Help Me Now hub for "A letter just arrived, and my stomach dropped." Built from the Chancellor's blueprint
   "The Official Envelope - part 3 of 4" (Dec 10 2026) under the approved plan "The Home Page as a Rabbit".
   FRONT DOOR: six situations, each with a first move. READ: the Four Tells (the sender, the deadline line, the specific
   claim, the appeal door) on a made-up letter. PRACTICE: the Triage Bench on the Trifurcation Road (GOOD three letters with
   hints, BETTER five with none, BEST The Pile, endless, with the Ouroboros); every letter is generated from features and
   every answer is worked out from them. DECIDE: the Mail Triage Card (prints). PROVE: the Honor Record (this device only).
   SHARE: Help someone open their mail (prints). TODAY'S ENVELOPE: one letter a day, the same for everybody.
   BENCHES: the Validation Letter Builder and the Phone Log Sheet (both print).
   Debt-collector timing checked Dec 10 2026 against the CFPB's own pages (consumerfinance.gov): after you receive the
   validation information you have 30 days to dispute in writing; a written dispute inside that window makes the collector
   pause collection until it sends verification. EVERY SENDER, NAME AND AMOUNT IN PRACTICE IS MADE UP. Not legal advice.
   No account. localStorage: gsu-oe-v1. Hash: #oe=<seed>, #today, #card, #letter, #log. Mount: <div id="gsu-oe-mount"></div>. */
(function(){
'use strict';
var U='https://www.globalsovereignuniversity.org/';
var OURO='https://cdn.prod.website-files.com/690a4028667a2e2c27b665d0/6afcd946ea95d46e48cda92c_gsu-ouroboros-144.webp';
var m=document.getElementById('gsu-oe-mount');
if(!m){m=document.createElement('div');m.id='gsu-oe-mount';(document.currentScript&&document.currentScript.parentNode||document.body).appendChild(m)}
if(m.getAttribute('data-on'))return;m.setAttribute('data-on','1');
function rng(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function $(s,r){return (r||m).querySelector(s)}
function $$(s,r){return [].slice.call((r||m).querySelectorAll(s))}
function newSeed(){return Math.floor(Math.random()*2147483000)+1}
function money(n){return '$'+n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,',')}
var ST={pass:0,sorted:0,best:0,today:{d:'',ok:null,streak:0,last:''}};
try{var raw=localStorage.getItem('gsu-oe-v1');if(raw){var o=JSON.parse(raw);for(var k in o)ST[k]=o[k]}}catch(e){}
function save(){try{localStorage.setItem('gsu-oe-v1',JSON.stringify(ST))}catch(e){}}
var used=0;function touch(){used++;if(used===3&&typeof window.GSU_TOOL_USED==='function'){try{window.GSU_TOOL_USED('The Official Envelope')}catch(e){}}}

var WHO=[
{t:'Someone says I owe them money',n:'Do not pay yet, and do not call the number on the letter. If it is a debt collector, the law gives you 30 days after you receive the debt details to ask, in writing, for proof. Ask in writing inside that window and the collector has to stop collecting until it sends proof.',go:'#oe-benches'},
{t:'A government agency sent a notice',n:'Find the exact date on the letter and circle it. Then look up the agency\u2019s phone number yourself, on its official website or an old letter you trust, and call that number with the notice in your hand. Real agencies start with a letter like this one, and they never ask for gift cards.',go:'#oe-read'},
{t:'My insurance denied a claim',n:'A denial is not the last word. Find the sentence that tells you how to appeal and by what date, and underline it. Ask in writing for the reason and for a copy of the policy language they relied on.',go:'#oe-read'},
{t:'A landlord or utility threatened a cutoff',n:'This one goes in the Act This Week pile. Call the company at the number on your regular bill, ask what it takes to stop the cutoff, and ask about a payment plan or help programs. Write down the name and reference number of everyone you talk to.',go:'#oe-log'},
{t:'I missed a deadline and panicked',n:'Breathe. Many deadlines have a way back in: a late appeal, a hardship request, a payment plan. Call the sender at a number you looked up yourself, say plainly that you missed the date, and ask what you can still do. Get the answer in writing.',go:'#oe-log'},
{t:'I am helping someone else with their mail',n:'Sit beside them, not across from them. Open one envelope at a time and sort into three piles. The guide below walks you through it without shame or hurry.',go:'#oe-share'}
];

/* ---- the letter generator: every letter is built from features, and every answer is worked out from them ---- */
var FIRST=['Jordan','Pat','Lee','Morgan','Casey','Robin','Avery','Dana'],LAST=['Whitfield','Okafor','Lindqvist','Barrera','Hollis','Pruitt','Nakamura','Delacroix'];
var TOWN=['Cedar Fork','Pinebrook','Harbor Glen','Maple Ridge','Stonebridge','Lakeview'];
var KINDS={
 collect:{who:function(R,t){return 'Northline Recovery Services, 210 Commerce Way, Suite 4, '+t},real:true,pile:1,first:'demand'},
 tax:{who:function(R,t){return 'The '+t+' State Department of Revenue, 44 Capitol Street, '+t},real:true,pile:0,first:'look'},
 insure:{who:function(R,t){return 'Bluewater Mutual Insurance, Claims Review, 9 Harbor Plaza, '+t},real:true,pile:0,first:'look'},
 util:{who:function(R,t){return t+' Power & Light, 120 Main Street, '+t},real:true,pile:0,first:'look'},
 court:{who:function(R,t){return 'The '+t+' County Court, Civil Division, 1 Courthouse Square, '+t},real:true,pile:0,first:'look'},
 fake:{who:function(R,t){return ['Vehicle Service Notification Dept.','Property Records Office (not a government agency)','National Tax Relief Center'][Math.floor(R()*3)]},real:false,pile:2,first:'none'}
};
var KL=['collect','tax','insure','util','court','fake'];
function addDays(d,n){var x=new Date(d.getTime());x.setDate(x.getDate()+n);return x}
function fmt(d){return d.toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})}
function gen(seed){
 var R=rng(seed),k=KL[Math.floor(R()*KL.length)];if(R()<0.15)k='fake';
 var K=KINDS[k],t=TOWN[Math.floor(R()*TOWN.length)],nm=FIRST[Math.floor(R()*FIRST.length)]+' '+LAST[Math.floor(R()*LAST.length)];
 var base=new Date(2026,0,5+Math.floor(R()*300)),amt=Math.round((40+R()*2400)*100)/100,acct=String(100000+Math.floor(R()*899999));
 var L={seed:seed,k:k,real:K.real,pile:K.pile,first:K.first,to:nm,from:K.who(R,t),amt:amt,acct:acct,date:fmt(base),town:t};
 if(K.real){
  L.sender=true;L.deadline=true;L.claim=true;L.appeal=true;
  if(k==='collect'){L.due=fmt(addDays(base,35));L.body='This letter is from a debt collector. We are trying to collect a debt that you owe to Ridgeway Medical Group. Account number '+acct+'. As of '+L.date+', you owe '+money(amt)+'. This amount includes a service on March 3 and later fees. Call or write to us by '+L.due+' to dispute all or part of the debt. If you do not, we will assume our information is correct. You may also ask us for the name and address of the original creditor.';L.orig='Ridgeway Medical Group';L.note='You do not remember any bill from Ridgeway Medical Group.'}
  if(k==='tax'){L.due=fmt(addDays(base,30));L.body='Notice of Proposed Adjustment. Case number '+acct+'. We changed your 2025 state return. Our records show '+money(amt)+' in income that was not reported. This increases the tax you owe by '+money(Math.round(amt*0.05*100)/100)+'. If you agree, pay by '+L.due+'. If you do not agree, send a written explanation and any proof to the address above by '+L.due+'. You have the right to appeal; see the back of this page.'}
  if(k==='insure'){L.due=fmt(addDays(base,180));L.body='Explanation of Benefits. Claim number '+acct+'. Service on '+L.date+': '+money(amt)+'. Status: denied. Reason: the service was not pre-approved. You may appeal this decision. Send a written request for review to the address above within 180 days of this notice, by '+L.due+'. You may ask for a free copy of the policy language used to make this decision.'}
  if(k==='util'){L.due=fmt(addDays(base,10));L.body='Notice of Disconnection. Account number '+acct+'. Your account is past due by '+money(amt)+'. Service at your address will be disconnected on or after '+L.due+' unless payment or a payment arrangement is made. If you dispute this bill or need help, call the number on your regular monthly statement. Payment plans and assistance programs may be available.'}
  if(k==='court'){L.due=fmt(addDays(base,21));L.body='Summons. Case number '+acct+'. A civil complaint has been filed against you asking for '+money(amt)+'. You must file a written response with this court by '+L.due+'. If you do not respond, the court may enter a judgment against you. You may contact the court clerk or a legal aid office for information about how to respond.'}
 }else{
  L.sender=R()<0.25;L.deadline=false;L.claim=R()<0.25;L.appeal=false;
  var v=Math.floor(R()*3);L.fakev=v;
  if(v===0){L.from='Vehicle Service Notification Dept.';L.body='FINAL NOTICE. IMMEDIATE ACTION REQUIRED. Our records indicate the factory warranty on your vehicle may have expired. '+(L.claim?'Reference '+acct+'. ':'')+'Call TODAY to reactivate coverage before your file is closed. This is your last chance.'}
  if(v===1){L.from='Property Records Office';L.body='Important: you are urged to obtain a certified copy of the deed to your home. '+(L.claim?'Parcel '+acct+'. ':'')+'Return this form with a payment of $89.00 RIGHT AWAY. (In small print at the bottom: "This is not a government agency. You can get this document from your county recorder for a small fee.")'}
  if(v===2){L.from='National Tax Relief Center';L.body='URGENT. You may qualify to have your tax debt forgiven. Act NOW before the program ends. '+(L.claim?'File '+acct+'. ':'')+'Call our hotline today. Space is limited.'}
  if(L.sender)L.from+=', '+(100+Math.floor(R()*800))+' Market Street, '+t;
 }
 return L;
}
var TELLS=[['sender','The sender','A real office names itself and gives a street address and a case or account number. You can look its phone number up on your own.'],['deadline','The deadline line','A real notice gives a calendar date. "Act now," "today" and "final warning" are pressure, not dates.'],['claim','The specific claim','A real claim names the exact amount, when it happened, and the company it came from.'],['appeal','The appeal door','A lawful notice tells you how to dispute it, appeal it, or ask for proof in writing.']];
var PILES=['Pile 1 \u00b7 Act this week: a real deadline','Pile 2 \u00b7 Demand proof: a debt I cannot confirm','Pile 3 \u00b7 Shred or ignore: fake urgency'];
function letterHTML(L,notes){
 var h='<div class="ltr"><p class="from">'+esc(L.from)+'</p><p class="to">To: '+esc(L.to)+(L.real?' \u00b7 '+esc(L.date):'')+'</p><p>'+esc(L.body)+'</p>'+(L.note?'<p class="nb">'+esc(L.note)+'</p>':'')+'<p class="mk">A made-up letter. Every name, place and amount is invented.</p></div>';
 if(notes){TELLS.forEach(function(t){var on=L[t[0]];h+='<div class="ln"><span class="k">'+t[1]+'</span><span>'+(on?'<b>Here.</b> ':'<b>Missing.</b> ')+'<span class="n">'+t[2]+'</span></span></div>'})}
 return h;
}
function shuffle(a,R){for(var i=a.length-1;i>0;i--){var j=Math.floor(R()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function tellCount(L){return TELLS.filter(function(t){return L[t[0]]}).length}
function qPile(L){var why=L.pile===0?'This is a real notice with a firm calendar date ('+L.due+'). Real dates do not move because you are scared. It goes in Act This Week.':L.pile===1?'A collector is asking for money you cannot confirm. Do not pay yet. Ask in writing for proof, inside 30 days of receiving this notice, and keep a copy.':'Shouting, no real date, and no way to dispute: this is fake urgency. Shred it or toss it. Nothing here needs an answer.';
 return {L:L,q:'Which pile does this letter go in?',opts:PILES.slice(),ok:L.pile,why:why,hint:'Look for a calendar date and an appeal door first. Then ask: do I recognize this debt?'}}
function qTells(L){var n=tellCount(L),opts=['None','One','Two','Three','All four'];
 var miss=TELLS.filter(function(t){return !L[t[0]]}).map(function(t){return t[1].toLowerCase()});
 return {L:L,q:'How many of the Four Tells does this letter show? (The sender, the deadline line, the specific claim, the appeal door.)',opts:opts,ok:n,why:n===4?'All four are here: a named sender with an address, a calendar date, an exact claim, and a way to dispute or appeal.':'Missing: '+miss.join(', ')+'. The fewer tells a letter shows, the less it deserves your money or your worry.',hint:'Go through them one at a time: who, by when, exactly what, and how to fight it.'}}
var CALL=['The phone number printed on this letter','A number I look up myself: an old bill, my card, or the official website','No call at all: this one goes in the shred pile'];
function qCall(L){var ok=L.real?1:2;return {L:L,q:'If you call about this letter, which number do you use?',opts:CALL.slice(),ok:ok,why:L.real?'Look the number up yourself. A real office has a number you can find without the letter. Then the person you reach is the real one.':'Nothing here needs a call. Calling only tells the sender that your address reaches a real person.',hint:'A scary letter can print any number it likes.'}}
function qFor(L,i){return i%3===1?qTells(L):i%3===2?qCall(L):qPile(L)}

var TOOLS=[
['When the mail is about money',[['Make the Month','make-the-month','Know your own numbers before a letter does'],['Before You Sign','before-you-sign','Five lines to find before a signature'],['The Hang-Up','the-hang-up','When the letter turns into a phone call']]],
['When the mail is about health or home',[['The Exam Room Coach','exam-room-coach','Questions to bring to the doctor and the billing office'],['The House Call','the-house-call','When the notice is about a repair you cannot afford'],['The Reading Climb','the-reading-climb','Read the hard words on the page, one at a time']]],
['Talk it through',[['Ask GENO','free-tutor','The free tutor reads a sentence with you, in 83 languages'],['The Plumb Line','the-plumb-line','Check any claim before you believe it'],['Share the Load','share-the-load','When you are the one who handles everyone\u2019s mail']]]
];
var CSS='.oe{background:#000;color:#d9d4c7;font-family:"Source Serif 4",Georgia,"Times New Roman",serif;font-size:18px;line-height:1.6;padding:40px max(16px,env(safe-area-inset-left,0px)) 56px max(16px,env(safe-area-inset-right,0px))}.oe *{box-sizing:border-box}.oe .w{max-width:1000px;margin:0 auto}.oe h1,.oe h2,.oe h3,.oe .lab,.oe button,.oe .tab{font-family:Oswald,"Arial Narrow",Arial,sans-serif}.oe .lab{font-size:13px;letter-spacing:.16em;text-transform:uppercase;color:#d6b25e;margin:0 0 10px}.oe h1{font-size:clamp(50px,10vw,108px);line-height:.95;font-weight:600;color:#f2d27a;margin:0}.oe h2{font-size:clamp(26px,4vw,38px);line-height:1.12;font-weight:600;color:#fff;margin:0 0 12px}.oe h3{font-size:21px;font-weight:600;color:#fff;margin:0 0 8px}.oe p{margin:0 0 14px;max-width:66ch}.oe b{color:#fff}.oe a{color:#f2d27a}.oe .q{font-family:Oswald,"Arial Narrow",Arial,sans-serif;font-size:clamp(24px,3.6vw,34px);color:#f2d27a;margin:0 0 8px;line-height:1.2}.oe .lede{font-size:clamp(20px,2.6vw,24px);line-height:1.45;color:#fff;max-width:42ch;margin-top:18px}.oe .hero{display:block}.oe section{padding:44px 0 0;margin-top:44px;border-top:1px solid rgba(214,178,94,.32)}.oe .door{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:10px;margin-top:18px}.oe button{cursor:pointer;font-size:16px;letter-spacing:.03em;border-radius:6px}.oe .door button,.oe .opt{background:#000;color:#fff;border:1px solid rgba(214,178,94,.5);padding:14px 14px;text-align:left;font-size:17px;line-height:1.3}.oe .door button:hover,.oe .opt:hover{border-color:#f2d27a;color:#f2d27a}.oe .door button[aria-pressed="true"]{background:#d6b25e;color:#000;border-color:#d6b25e}.oe .go{background:#d6b25e;color:#000;border:1px solid #d6b25e;padding:11px 18px;font-weight:600}.oe .go:hover{background:#f2d27a}.oe .ghost{background:#000;color:#f2d27a;border:1px solid rgba(214,178,94,.6);padding:10px 16px}.oe .ghost:hover{border-color:#f2d27a}.oe .red{background:#c8102e;color:#fff;border:1px solid #c8102e;padding:11px 18px;font-weight:600}.oe .row{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}.oe .tabs{display:flex;flex-wrap:wrap;gap:6px;margin:22px 0 0}.oe .tab{background:#000;color:#d9d4c7;border:1px solid rgba(214,178,94,.4);border-bottom:0;border-radius:6px 6px 0 0;padding:9px 16px;font-size:15px;letter-spacing:.1em;text-transform:uppercase}.oe .tab[aria-selected="true"]{background:#d6b25e;color:#000;border-color:#d6b25e;font-weight:600}.oe .pane{border:1px solid rgba(214,178,94,.5);border-radius:0 8px 8px 8px;padding:22px 20px;background:#000}.oe .claim{border-left:4px solid #d6b25e;padding:4px 0 4px 16px;margin:0 0 18px}.oe .claim .hd{font-size:clamp(21px,3vw,27px);line-height:1.3;color:#fff;margin:0 0 6px}.oe .claim .mk{font-size:13px;color:#b9b09a;font-family:Arial,sans-serif;letter-spacing:.04em}.oe .ln{display:grid;grid-template-columns:150px minmax(0,1fr);gap:4px 16px;padding:10px 0;border-top:1px solid rgba(214,178,94,.2)}.oe .ln .k{font-family:Oswald,Arial,sans-serif;font-size:14px;letter-spacing:.12em;text-transform:uppercase;color:#d6b25e;padding-top:3px}.oe .ln .n{display:block;font-size:15.5px;color:#b9b09a;margin-top:3px}.oe .side{border:1px dashed rgba(214,178,94,.6);border-radius:8px;padding:14px 16px;margin:14px 0}.oe .qq{font-size:20px;color:#fff;margin:18px 0 10px}.oe .opts{display:grid;gap:8px;max-width:640px}.oe .opt.ok{border-color:#3fae6a;color:#9fe0b6}.oe .opt.no{border-color:#c8102e;color:#f3a3ae}.oe .opt[disabled]{cursor:default}.oe .fb{border-left:3px solid #d6b25e;padding:6px 0 6px 14px;margin:12px 0;color:#fff;max-width:640px}.oe .hint{font-size:15.5px;color:#b9b09a;font-style:italic}.oe .sure button{background:#000;color:#fff;border:1px solid rgba(214,178,94,.5);padding:9px 14px}.oe .sure button[aria-pressed="true"]{background:#d6b25e;color:#000}.oe table{border-collapse:collapse;margin:10px 0;font-size:16.5px}.oe td,.oe th{border:1px solid rgba(214,178,94,.35);padding:7px 12px;text-align:left}.oe th{font-family:Oswald,Arial,sans-serif;font-weight:400;letter-spacing:.08em;color:#d6b25e;text-transform:uppercase;font-size:14px}.oe .road{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:12px 0}.oe .road button{background:#000;color:#fff;border:1px solid rgba(214,178,94,.5);padding:14px;text-align:left}.oe .road button b{display:block;font-size:20px;color:#f2d27a;letter-spacing:.08em}.oe .road button span{font-family:"Source Serif 4",Georgia,serif;font-size:15.5px;color:#d9d4c7;letter-spacing:0}.oe .ouro{display:flex;gap:14px;align-items:center}.oe .ouro img{width:64px;height:64px;flex:none}.oe .grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;margin-top:16px}.oe .box{border:1px solid rgba(214,178,94,.4);border-radius:8px;padding:18px}.oe .box p{font-size:16.5px}.oe .eg{color:#fff;font-style:italic}.oe .card{background:#fff;color:#000;border-radius:8px;padding:22px 24px;max-width:560px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5}.oe .card h3{color:#000;font-family:Arial,Helvetica,sans-serif;font-size:22px;margin:0 0 10px}.oe .card li{margin:0 0 8px}.oe .card p{color:#000}.oe .card b{color:#000}.oe .card ol,.oe .card ul{padding-left:22px;margin:0 0 10px}.oe .tools a{display:block;padding:8px 0;border-top:1px solid rgba(214,178,94,.2);text-decoration:none}.oe .tools a b{color:#f2d27a}.oe .tools a span{display:block;font-size:15.5px;color:#d9d4c7}.oe .small{font-size:15.5px;color:#b9b09a}.oe .ban{border:1px solid #c8102e;border-radius:8px;padding:12px 16px;margin:0 0 16px;color:#fff}@media (max-width:640px){.oe{font-size:17px}.oe .hero{grid-template-columns:1fr}.oe .bob{display:none}.oe .ln{grid-template-columns:1fr}.oe .pane{padding:18px 14px}}@media print{body.oe-print *{visibility:hidden !important}body.oe-print .oe .card.pr,body.oe-print .oe .card.pr *{visibility:visible !important}body.oe-print .oe .card.pr{position:absolute;left:0;top:0;max-width:none;width:100%;border-radius:0}}.oe .stand{border:1px solid rgba(214,178,94,.5);border-radius:8px;padding:16px 18px;margin:18px 0 0}.oe textarea,.oe input[type=number]{width:100%;background:#000;color:#fff;border:1px solid rgba(214,178,94,.6);border-radius:6px;font:17px/1.5 "Source Serif 4",Georgia,serif;padding:10px 12px}.oe input[type=number]{max-width:150px}.oe label.f{display:block;font-size:16px;margin:0 0 12px}.oe label.f span{display:block;color:#d9d4c7;margin:0 0 4px}.oe .calc{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:4px 18px}'+
'.oe .mine label{display:block;margin:0 0 14px}.oe .mine label b{display:block;margin:0 0 2px}.oe .mine label span{display:block;font-size:15.5px;color:#b9b09a;margin:0 0 5px}'+
'.oe .mine input[type=text]{width:100%;background:#000;color:#fff;border:1px solid rgba(214,178,94,.6);border-radius:6px;font:17px/1.5 "Source Serif 4",Georgia,serif;padding:10px 12px}'+
'.oe .card.pr{margin-top:6px}.oe .chk label{display:flex;gap:10px;align-items:flex-start;font-size:17px;color:#fff;margin:0 0 12px;cursor:pointer}.oe .chk input{width:22px;height:22px;flex:none;margin-top:3px;accent-color:#d6b25e}.oe .stand .tools{margin-top:8px}';
CSS+='.oe .ltr{background:#f5f1e8;color:#111;border-radius:6px;padding:20px 22px;margin:0 0 18px;font-family:Georgia,"Times New Roman",serif;max-width:680px;box-shadow:0 6px 24px rgba(0,0,0,.5)}.oe .ltr p{color:#111;font-size:16.5px;margin:0 0 10px;max-width:none}.oe .ltr .from{font-family:Arial,sans-serif;font-weight:700;font-size:15px;color:#111;letter-spacing:.02em}.oe .ltr .to{font-family:Arial,sans-serif;font-size:13.5px;color:#444}.oe .ltr .nb{font-style:italic;color:#7a1b1b}.oe .ltr .mk{font-family:Arial,sans-serif;font-size:12px;color:#666;margin:6px 0 0}.oe .lb label{display:block;margin:0 0 12px}.oe .lb label span{display:block;font-size:15.5px;color:#d9d4c7;margin:0 0 4px}.oe .lb input{width:100%;background:#000;color:#fff;border:1px solid rgba(214,178,94,.6);border-radius:6px;font:17px/1.5 Georgia,serif;padding:9px 12px}.oe .card table{width:100%}.oe .card td,.oe .card th{border:1px solid #000;color:#000;padding:10px 6px;font-size:13px}.oe .card th{font-family:Arial,sans-serif;letter-spacing:0;text-transform:none;color:#000}';
var who=null,step='read',ex=null,quiz=null,incoming=false;
function shell(){
 var d='';WHO.forEach(function(S,i){d+='<button type="button" data-k="'+i+'" aria-pressed="false">'+esc(S.t)+'</button>'});
 var tl='';TOOLS.forEach(function(g){tl+='<div class="box tools"><p class="lab">'+g[0]+'</p>';g[1].forEach(function(t){tl+='<a href="'+U+t[1]+'"><b>'+esc(t[0])+'</b><span>'+esc(t[2])+'</span></a>'});tl+='</div>'});
 var logrows='';for(var i=0;i<8;i++)logrows+='<tr><td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td></tr>';
 m.innerHTML='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;600&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&display=swap"><style>'+CSS+'</style>'+
 '<div class="oe"><div class="w">'+
 '<div class="hero"><div><p class="lab">Help me now \u00b7 Global Sovereign University \u00b7 Free \u00b7 No account</p><h1>The Official Envelope</h1>'+
 '<p class="q" style="margin-top:22px">\u201cA letter just arrived, and my stomach dropped.\u201d</p>'+
 '<p class="lede">You do not have to be a lawyer. You have to read four things, and sort into three piles.</p>'+
 '<p>A notice from a tax office, a debt collector, a landlord or an insurance company is often written to make you freeze, or to make you pay fast. Here you learn the <b>Four Tells</b> of an official letter, <b>practice</b> on made-up notices until sorting is easy, and <b>print the card</b> that sits by your mail pile.</p></div></div>'+
 '<div class="ban" style="margin-top:22px"><b>If the letter is from a court, or says your power, water or home is about to be cut off or taken:</b> it goes in the Act This Week pile today. Court papers have a firm answer date. Call the court clerk, a legal aid office, or the company at the number on your regular bill. Do not wait for the date to pass.</div>'+

 '<section id="oe-door"><p class="lab">Start here</p><h2>What kind of letter is it?</h2><p>Pick the one closest to what is in your hand. You get a first move, and the bench opens below.</p><div class="door">'+d+'</div><div id="oe-hit"></div></section>'+

 '<section id="oe-read"><p class="lab">1 \u00b7 Read</p><h2>The Four Tells of a scary envelope</h2><p>Check these four things on any official-looking letter. A real one shows all four. Fake urgency usually shows none, or only one.</p><div id="oe-bench"></div></section>'+

 '<section id="oe-today"><p class="lab">One a day</p><h2>Today\u2019s Envelope</h2><p>One made-up letter a day, the same for everybody. One try that counts. Two minutes. Come back tomorrow for the next one.</p><div id="oe-td"></div></section>'+

 '<section id="oe-card"><p class="lab">3 \u00b7 Decide</p><h2>The Mail Triage Card</h2><p>Print it, fold it in half, and keep it where the mail gets opened. You never have to remember what to do; the card remembers for you.</p>'+
 '<div class="card pr" data-pr="card"><h3>THE MAIL TRIAGE CARD \u00b7 Keep where you open mail</h3><p><b>RULE 1: Stop before you pay, or call the number on the page.</b> Fear makes people pay bills they do not owe. Take a breath. Write today\u2019s date on the envelope.</p>'+
 '<p><b>STEP 1 \u00b7 Check the Four Tells</b></p><ul><li>\u2610 <b>Who sent it?</b> Look up their phone number yourself. Never trust the number printed on a scary letter.</li><li>\u2610 <b>Is there a real date?</b> Circle the calendar deadline. If it only says URGENT or TODAY, be suspicious.</li><li>\u2610 <b>Do they name the exact reason?</b> Circle the account number, the original company and the exact dollar amount.</li><li>\u2610 <b>How do you fight it?</b> Underline the sentence that tells you how to dispute or appeal.</li></ul>'+
 '<p><b>STEP 2 \u00b7 Sort into three piles</b></p><ul><li><b>PILE 1 \u00b7 ACT THIS WEEK:</b> court papers, certified mail, shutoff notices, government letters with a firm date.</li><li><b>PILE 2 \u00b7 DEMAND PROOF:</b> collection letters for a bill you do not recognize or already paid. Ask in writing for proof within 30 days of getting the notice. Keep a copy.</li><li><b>PILE 3 \u00b7 SHRED OR IGNORE:</b> \u201cfinal notice\u201d mailers selling warranties, deed copies or tax relief.</li></ul>'+
 '<p><b>STEP 3 \u00b7 Five questions for every agency call</b></p><ol><li>Your full name and ID number? ____________</li><li>The reference number for today\u2019s call? ____________</li><li>The exact deadline date on my file? ____________</li><li>What exact document or proof do you need? ____________</li><li>Where do I send it in writing? ____________</li></ol>'+
 '<p style="font-size:12px">Global Sovereign University \u00b7 globalsovereignuniversity.org/the-official-envelope \u00b7 Free education for all \u00b7 No login \u00b7 No cost</p></div>'+
 '<div class="row"><button type="button" class="go" data-act="print" data-which="card">Print the Mail Triage Card</button></div></section>'+

 '<section id="oe-share"><p class="lab">5 \u00b7 Share</p><h2>Help someone open their mail</h2><p>Many people let envelopes pile up because opening them feels like bad news. A calm helper changes that in an afternoon.</p>'+
 '<div class="card pr" data-pr="share"><h3>Helping someone with a pile of mail</h3><ol><li><b>Ask first.</b> \u201cWould it help if we did the mail together?\u201d It is their mail and their decision.</li><li><b>Sit beside them,</b> not across. Bring three folders or three boxes, labeled Act This Week, Demand Proof, and Shred.</li><li><b>One envelope at a time.</b> They open it. You read the Four Tells out loud together: who, by when, exactly what, how to fight it.</li><li><b>No blame.</b> Late is common. Say \u201cLet\u2019s see what we can still do,\u201d never \u201cWhy didn\u2019t you open this?\u201d</li><li><b>Calls happen together, on speaker.</b> Use a number you looked up yourself. Fill in the five questions on the Mail Triage Card.</li><li><b>Stop after an hour.</b> Put the Act This Week folder on top, with the earliest date first, and set a day to come back.</li></ol><p style="font-size:12px">Global Sovereign University \u00b7 globalsovereignuniversity.org/the-official-envelope \u00b7 Free</p></div>'+
 '<div class="row"><button type="button" class="go" data-act="print" data-which="share">Print the helper guide</button><button type="button" class="ghost" data-act="copy">Copy a practice letter to share</button></div><p class="small" id="oe-copied" aria-live="polite"></p></section>'+

 '<section id="oe-benches"><p class="lab">7 \u00b7 Benches</p><h2>The Validation Letter Builder</h2><p>If a debt collector writes about a debt you do not recognize, ask in writing for proof. Fill in the blanks, print it, sign it, and mail it. Certified mail with a return receipt gives you proof that it arrived. Keep a copy. Nothing you type leaves this device.</p>'+
 '<div class="lb"><div class="calc"><label><span>Your name</span><input type="text" id="oe-f-name"></label><label><span>Your mailing address</span><input type="text" id="oe-f-addr"></label><label><span>Collector\u2019s name</span><input type="text" id="oe-f-col"></label><label><span>Collector\u2019s address</span><input type="text" id="oe-f-caddr"></label><label><span>Account or reference number on their letter</span><input type="text" id="oe-f-acct"></label><label><span>Date on their letter</span><input type="text" id="oe-f-date"></label></div></div>'+
 '<div class="card pr" data-pr="letter" id="oe-letter"></div><div class="row"><button type="button" class="go" data-act="print" data-which="letter">Print my letter</button></div>'+
 '<div class="side" id="oe-know"><p class="lab">What the dispute letter does, and what it does not</p><ul style="margin:0;padding-left:20px"><li><b>It pauses collection, not the debt.</b> Sent in writing within 30 days of their validation notice, it makes the collector stop collecting until they send you verification. After they send it, collection can start again.</li><li><b>It does not hold anything off until a court decides.</b> A collector can still file a lawsuit. If you are ever handed court papers, answer them by the deadline on the papers; people who ignore them can lose automatically.</li><li><b>Harassment is never allowed.</b> Threats, abusive language and repeated calls meant to wear you down are against the law at any time, dispute or no dispute. Write it in your Phone Log and report it to the Consumer Financial Protection Bureau.</li><li><b>Want the calls to stop?</b> That is a second letter, below. Send the dispute first, then this one.</li></ul></div>'+
 '<h2 id="oe-stop-h" style="margin-top:34px">The Stop Contact Letter</h2><p>You have the right to tell a debt collector, in writing, to stop contacting you. Once they receive it, they must stop, except to tell you they are stopping or to tell you about a specific step such as a lawsuit. You may still owe the debt, and they can still use other legal ways to collect it. It uses the same blanks you filled in above.</p>'+
 '<div class="card pr" data-pr="stop" id="oe-stop"></div><div class="row"><button type="button" class="go" data-act="print" data-which="stop">Print my Stop Contact Letter</button></div>'+
 '<h2 id="oe-log" style="margin-top:34px">The Phone Log Sheet</h2><p>Every call about a letter gets one line. If anyone later says \u201cwe never told you that,\u201d your log says otherwise.</p>'+
 '<div class="card pr" data-pr="log"><h3>Phone Log \u00b7 About the letter from: ______________________</h3><table><tr><th>Date</th><th>Time</th><th>Number I called</th><th>Name and ID number</th><th>Reference number</th><th>What they said I must do, and by when</th></tr>'+logrows+'</table><p style="font-size:12px">Global Sovereign University \u00b7 globalsovereignuniversity.org/the-official-envelope</p></div><div class="row"><button type="button" class="go" data-act="print" data-which="log">Print the Phone Log</button></div></section>'+

 '<section id="oe-tools"><p class="lab">Keep going at GSU</p><h2>Other free doors</h2><div class="grid2">'+tl+'</div></section>'+

 '<section id="oe-why"><p class="lab">8 \u00b7 Where this comes from</p><h2>Borrowed, and said so</h2>'+
 '<p><b>The 30-day window.</b> Under the federal debt collection rule, a debt collector has to give you the details of the debt, called validation information. The U.S. Consumer Financial Protection Bureau explains that once you receive that information you have 30 days to dispute the debt in writing, and that a written dispute inside that window means the collector must pause collecting until it sends you verification. You can read it yourself at consumerfinance.gov. You can still dispute after 30 days, but the pause is tied to the window.</p>'+
 '<p><b>The appeal door.</b> Tax offices, insurers and courts publish how to appeal a decision. That habit, find the appeal sentence first, comes from the plain-language guides that legal aid offices hand out.</p>'+
 '<p><b>The paper trail.</b> The Phone Log is the clerk\u2019s habit of writing down who said what, and when. A notebook beats a memory in any dispute.</p>'+
 '<p class="small">Every sender, name and amount in practice on this page is made up. The page teaches; it is not legal advice. Laws differ by state and by country. For a lawsuit or a debt you think is wrong, a legal aid office can help, often for free. Your answers stay only on this device.</p></section>'+
 '</div></div>';
}
function openWho(i){
 who=WHO[i];touch();
 $$('#oe-door .door button').forEach(function(b,j){b.setAttribute('aria-pressed',j===i?'true':'false')});
 $('#oe-hit').innerHTML='<div class="stand"><p class="lab">Your first move</p><p style="color:#fff">'+esc(who.n)+'</p><p><a href="'+who.go+'" data-jump="'+who.go+'">Take me there \u2192</a></p></div>';
}
function newEx(){ex=gen(newSeed())}
function bench(st){
 step=st||step;if(!ex)newEx();
 var tabs=[['read','Read'],['practice','2 \u00b7 Practice'],['prove','4 \u00b7 Prove']],t='';
 tabs.forEach(function(x){t+='<button type="button" class="tab" role="tab" data-tab="'+x[0]+'" aria-selected="'+(x[0]===step?'true':'false')+'">'+x[1]+'</button>'});
 $('#oe-bench').innerHTML='<div class="tabs" role="tablist">'+t+'</div><div class="pane" id="oe-pane"></div>';pane();
}
var LV={g:'GOOD',b:'BETTER',x:'BEST \u00b7 The Pile'};
function pane(){
 var p=$('#oe-pane'),h='';if(!p)return;
 if(step==='read'){
  h=(incoming?'<p class="hint">Someone sent you this letter to look at together.</p>':'')+'<p>Here is one made-up letter, taken apart.</p>'+letterHTML(ex,true)+'<p><b>Which pile?</b> '+esc(PILES[ex.pile])+'.</p><div class="row"><button type="button" class="ghost" data-act="another">Show me another letter</button><button type="button" class="go" data-tab="practice">Now practice</button></div>';
 }else if(step==='practice'){
  if(quiz){h=quizHTML()}else{
   h='<h3>The Triage Bench, on the Trifurcation Road</h3><p>Three roads. Take the one that fits today. Every letter is made up fresh, so you can come back as often as you like.</p><div class="road"><button type="button" data-lv="g"><b>GOOD</b><span>Three letters. A hint with each one.</span></button><button type="button" data-lv="b"><b>BETTER</b><span>Five letters. No hints. Four right is a pass.</span></button><button type="button" data-lv="x"><b>BEST</b><span>The Pile. It never ends. How many in a row?</span></button></div>'+
   '<div class="ouro"><img src="'+OURO+'" alt="The Ouroboros, the sign of a challenge with no end" width="64" height="64" loading="lazy"><p class="small" style="margin:0">The Pile is an endless challenge. Your best run so far: <b>'+ST.best+'</b>.</p></div>';
  }
 }else{
  h='<h3>Prove: the Honor Record</h3><p>Pass BETTER three times and you have shown you can tell a real deadline from pressure and from a scam. It is kept on this device, on your honor.</p><table><tr><th>BETTER passes</th><td>'+ST.pass+' of 3</td></tr><tr><th>Letters sorted</th><td>'+ST.sorted+'</td></tr><tr><th>Record</th><td>'+(ST.pass>=3?'<b>Mail Sorted, Calmly.</b> Earned.':'Not yet.')+'</td></tr><tr><th>Best run on The Pile</th><td>'+ST.best+'</td></tr></table><div class="row"><button type="button" class="go" data-tab="practice">Go to practice</button></div>';
 }
 p.innerHTML=h;
}
function quizHTML(){
 var q=quiz.q,h='<p class="lab">'+LV[quiz.lv]+(quiz.lv==='x'?' \u00b7 run of '+quiz.run:' \u00b7 '+(quiz.i+1)+' of '+quiz.n)+'</p>'+letterHTML(q.L,false)+'<p class="qq">'+esc(q.q)+'</p>';
 if(quiz.lv==='g'&&q.hint&&quiz.pick<0)h+='<p class="hint">Hint: '+esc(q.hint)+'</p>';
 h+='<div class="opts">';q.opts.forEach(function(o,i){var c='opt';if(quiz.pick>=0){if(i===q.ok)c+=' ok';else if(i===quiz.pick)c+=' no'}h+='<button type="button" class="'+c+'" data-o="'+i+'"'+(quiz.pick>=0?' disabled':'')+'>'+esc(o)+'</button>'});h+='</div>';
 if(quiz.pick>=0){h+='<p class="fb"><b>'+(quiz.pick===q.ok?'Right.':'Not this time.')+'</b> '+esc(q.why)+'</p>';
  var end=quiz.lv==='x'?quiz.pick!==q.ok:quiz.i+1>=quiz.n;
  if(end){if(quiz.lv==='x')h+='<p>Run over at <b>'+quiz.run+'</b>. Best: <b>'+ST.best+'</b>.</p>';else{var pass=quiz.lv==='b'?quiz.right>=4:true;h+='<p>'+quiz.right+' of '+quiz.n+' right.'+(quiz.lv==='b'?(pass?' <b>A pass.</b>':' Four is a pass. Try again.'):'')+'</p>'}
   h+='<div class="row"><button type="button" class="go" data-lv="'+quiz.lv+'">Again</button><button type="button" class="ghost" data-act="road">Back to the roads</button></div>'}
  else h+='<div class="row"><button type="button" class="go" data-act="next">Next letter</button></div>'}
 return h;
}
function startQuiz(lv){touch();var n=lv==='g'?3:lv==='b'?5:1e9;quiz={lv:lv,n:n,i:0,right:0,run:0,pick:-1};quiz.q=qFor(gen(newSeed()),0)}
function answer(i){
 if(!quiz||quiz.pick>=0)return;quiz.pick=i;var ok=i===quiz.q.ok;ST.sorted++;
 if(ok){quiz.right++;if(quiz.lv==='x'){quiz.run++;if(quiz.run>ST.best)ST.best=quiz.run}}
 var end=quiz.lv==='x'?!ok:quiz.i+1>=quiz.n;
 if(end&&quiz.lv==='b'&&quiz.right>=4)ST.pass++;
 save();
}
function next(){quiz.i++;quiz.pick=-1;quiz.q=qFor(gen(newSeed()),quiz.i)}
/* Today's Envelope: one letter per calendar day, the same for everybody */
function dayKey(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function daySeed(){var d=new Date();return (d.getFullYear()*372+(d.getMonth()+1)*31+d.getDate())*7919}
function today(pick){
 var box=$('#oe-td'),L=gen(daySeed()),q=qPile(L),k=dayKey(),done=ST.today.d===k;
 if(pick!=null&&!done){var ok=pick===q.ok;var y=new Date();y.setDate(y.getDate()-1);var yk=y.getFullYear()+'-'+(y.getMonth()+1)+'-'+y.getDate();ST.today.streak=ok?(ST.today.last===yk?ST.today.streak+1:1):0;ST.today.d=k;ST.today.ok=ok;ST.today.pick=pick;if(ok)ST.today.last=k;save();done=true;touch()}
 var h=letterHTML(L,false)+'<p class="qq">'+esc(q.q)+'</p><div class="opts">';
 q.opts.forEach(function(o,i){var c='opt';if(done){if(i===q.ok)c+=' ok';else if(i===ST.today.pick)c+=' no'}h+='<button type="button" class="'+c+'" data-td="'+i+'"'+(done?' disabled':'')+'>'+esc(o)+'</button>'});h+='</div>';
 if(done)h+='<p class="fb"><b>'+(ST.today.ok?'Right.':'Not today.')+'</b> '+esc(q.why)+'</p><p class="small">Days in a row: <b>'+ST.today.streak+'</b>. A new envelope tomorrow.</p>';
 box.innerHTML=h;
}
function letterText(){
 function v(id){var e=$('#'+id);return e&&e.value.trim()?esc(e.value.trim()):'______________'}
 $('#oe-letter').innerHTML='<p>'+v('oe-f-name')+'<br>'+v('oe-f-addr')+'</p><p>'+fmt(new Date())+'</p><p>'+v('oe-f-col')+'<br>'+v('oe-f-caddr')+'</p><p><b>Re: account or reference number '+v('oe-f-acct')+', your letter dated '+v('oe-f-date')+'</b></p><p>I am responding to your letter about the account above. I dispute this debt, and I am asking you to verify it.</p><p>Please send me, in writing: the name and address of the original creditor; the amount you say I owe and how you arrived at it, including any interest and fees; and a copy of any document showing that I owe this debt and that you have the right to collect it.</p><p>Until you send this verification, please stop collection of this debt. Please contact me in writing only.</p><p>Sincerely,</p><p><br>______________________<br>'+v('oe-f-name')+'</p><p style="font-size:12px">Send by certified mail with a return receipt, and keep a copy. A free template from Global Sovereign University. Not legal advice.</p>';
}
function stopText(){
 function v(id){var e=$('#'+id);return e&&e.value.trim()?esc(e.value.trim()):'______________'}
 var b=$('#oe-stop');if(!b)return;
 b.innerHTML='<p>'+v('oe-f-name')+'<br>'+v('oe-f-addr')+'</p><p>'+fmt(new Date())+'</p><p>'+v('oe-f-col')+'<br>'+v('oe-f-caddr')+'</p><p><b>Re: account or reference number '+v('oe-f-acct')+', your letter dated '+v('oe-f-date')+'</b></p><p>Under the Fair Debt Collection Practices Act, I am asking you to stop all communication with me about this account, by every method: phone calls, letters, emails, text messages and messages through social media.</p><p>This letter is not an admission that I owe this debt. If I have already sent you a written dispute, that dispute stands.</p><p>Sincerely,</p><p><br>______________________<br>'+v('oe-f-name')+'</p><p style="font-size:12px">Send by certified mail with a return receipt, and keep a copy. A free template from Global Sovereign University. Not legal advice.</p>';
}
function printOne(w){
 var c=$('.card.pr[data-pr="'+w+'"]');if(!c)return;
 var f=document.createElement('iframe');f.setAttribute('aria-hidden','true');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(f);
 var d=f.contentWindow.document;d.open();d.write('<!doctype html><html><head><meta charset="utf-8"><title>The Official Envelope - Global Sovereign University</title><style>@page{margin:.5in}body{font-family:Arial,Helvetica,sans-serif;color:#000;font-size:12.5pt;line-height:1.4;margin:0}h3{font-size:16pt;margin:0 0 8px}p{margin:0 0 8px}ul,ol{margin:0 0 8px;padding-left:22px}li{margin:0 0 5px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #000;padding:12px 6px;font-size:10pt;text-align:left;vertical-align:top}.card{border:2px dashed #000;padding:16px 18px}</style></head><body><div class="card">'+c.innerHTML+'</div></body></html>');d.close();
 setTimeout(function(){try{f.contentWindow.focus();f.contentWindow.print()}catch(e){}setTimeout(function(){f.remove()},1500)},250);
}
function go(sel,d){setTimeout(function(){var e=document.querySelector(sel);if(e)e.scrollIntoView({behavior:'smooth',block:'start'})},d||0)}
function copyLink(){var u=location.origin+location.pathname+'#oe='+ex.seed;try{navigator.clipboard.writeText(u).then(function(){$('#oe-copied').textContent='Copied: '+u},function(){$('#oe-copied').textContent=u})}catch(e){$('#oe-copied').textContent=u}}
shell();
var hs=location.hash.match(/oe=(\d+)/);if(hs){ex=gen(+hs[1]);incoming=true}
bench('read');today();letterText();stopText();
m.addEventListener('input',function(e){if(e.target.id&&e.target.id.indexOf('oe-f-')===0){letterText();stopText()}});
m.addEventListener('click',function(e){
 var b=e.target.closest('button,a[data-jump]');if(!b)return;
 if(b.hasAttribute('data-jump')){e.preventDefault();go(b.getAttribute('data-jump'));return}
 if(b.hasAttribute('data-k')){openWho(+b.getAttribute('data-k'));return}
 if(b.hasAttribute('data-tab')){step=b.getAttribute('data-tab');if(step==='practice')quiz=null;bench(step);return}
 if(b.hasAttribute('data-lv')){startQuiz(b.getAttribute('data-lv'));step='practice';bench('practice');return}
 if(b.hasAttribute('data-o')){answer(+b.getAttribute('data-o'));pane();return}
 if(b.hasAttribute('data-td')){today(+b.getAttribute('data-td'));return}
 var a=b.getAttribute('data-act');
 if(a==='another'){newEx();incoming=false;pane()}
 else if(a==='next'){next();pane()}
 else if(a==='road'){quiz=null;pane()}
 else if(a==='print'){touch();printOne(b.getAttribute('data-which'))}
 else if(a==='copy'){copyLink()}
});
var H=location.hash;if(/today/.test(H))go('#oe-today',300);else if(/card/.test(H))go('#oe-card',300);else if(/letter/.test(H))go('#oe-benches',300);else if(/stop/.test(H))go('#oe-stop-h',300);else if(/log/.test(H))go('#oe-log',300);else if(hs)go('#oe-read',300);
})();
