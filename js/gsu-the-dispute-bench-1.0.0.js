/* GSU THE DISPUTE BENCH v1.0.0 \u00b7 Dec 10 2026 \u00b7 Global Sovereign University \u00b7 page /the-dispute-bench
   The Help Me Now hub for "I was charged for something I did not get, or for more than I agreed to, and I want my money back."
   The other half of Before You Sign: that hub is before you sign, this one is after it went wrong. From the Chancellor's list
   "New Help Me Now topics" (Dec 10 2026): hidden subscriptions, denied warranties, unfair service charges. Takeaway: the
   Dispute & Refund Script Card. FRONT DOOR: five situations. READ: five moves. KNOW YOUR RIGHTS. PRACTICE: the Dispute Bench on
   the Trifurcation Road (GOOD/BETTER/BEST endless with the Ouroboros). TODAY'S QUESTION. DECIDE: the Script Card (prints) and
   the Card Dispute Letter Builder (prints; nothing typed leaves the device). Checked Dec 10 2026 on consumerfinance.gov and
   consumer.ftc.gov (60-day written billing-error notice for credit cards; 30 days to acknowledge; debit protections weaker; free
   trials and auto-renewals). The FTC 'click to cancel' rule was blocked by a court in July 2025, so the page does not promise it.
   Not legal advice. localStorage gsu-db-v1. Hash: #today, #card, #rights, #letter. Mount: <div id="gsu-db-mount"></div>. */
(function(){
'use strict';
var U='https://www.globalsovereignuniversity.org/';
var OURO='https://cdn.prod.website-files.com/690a4028667a2e2c27b665d0/6afcd946ea95d46e48cda92c_gsu-ouroboros-144.webp';
var m=document.getElementById('gsu-db-mount');
if(!m){m=document.createElement('div');m.id='gsu-db-mount';(document.currentScript&&document.currentScript.parentNode||document.body).appendChild(m)}
if(m.getAttribute('data-on'))return;m.setAttribute('data-on','1');
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function $(s,r){return (r||m).querySelector(s)}
function $$(s,r){return [].slice.call((r||m).querySelectorAll(s))}
var ST={pass:0,done:0,best:0,today:{d:'',ok:null,streak:0,last:''}};
try{var raw=localStorage.getItem('gsu-db-v1');if(raw){var o=JSON.parse(raw);for(var k in o)ST[k]=o[k]}}catch(e){}
function save(){try{localStorage.setItem('gsu-db-v1',JSON.stringify(ST))}catch(e){}}
var used=0;function touch(){used++;if(used===3&&typeof window.GSU_TOOL_USED==='function'){try{window.GSU_TOOL_USED('The Dispute Bench')}catch(e){}}}

var WHO=[
{t:'A charge on my card I do not recognize',n:'Call the number on the back of your card today and say: \u201cI do not recognize this charge.\u201d If it is a credit card, follow up with a letter within 60 days of the statement that first showed it. The letter builder below writes it for you.',go:'#db-letter'},
{t:'A free trial turned into a monthly charge',n:'Cancel through the company first, and save the confirmation. If you cannot cancel, call your card company and ask them to stop the payments. Then dispute any charges after the date you cancelled.',go:'#db-rights'},
{t:'I paid for something I never got',n:'Write to the seller once, with your order number and a date to fix it by. If they do not, dispute the charge with your card company. Keep the order page, emails and tracking.',go:'#db-read'},
{t:'My warranty claim was denied',n:'Ask for the denial in writing, with the exact warranty words they are relying on. Read the warranty yourself. Then send a firm, polite letter, and if that fails, complain to your state attorney general.',go:'#db-bench'},
{t:'A repair or service bill is higher than I agreed',n:'Ask for an itemized bill and compare it with the written estimate. Pay the amount you agreed to if you must get your car or item back, and write \u201cpaid under protest\u201d on your copy. Then dispute the difference.',go:'#db-card'}
];
var MOVES=[
['1 \u00b7 Gather','Receipts, order pages, emails, the estimate, photos, the statement line. One folder. Without paper you have an argument; with paper you have a case.'],
['2 \u00b7 Ask once, in writing','Write to the seller: what happened, what you want (refund, repair, credit), and a date to answer by. Be polite and short.'],
['3 \u00b7 Go to the card','If the seller will not fix it, dispute the charge with your card company. For credit cards, send a written notice within 60 days of the statement that first showed the charge.'],
['4 \u00b7 Log every call','Date, name, what was said, what was promised. Follow every call with a short note that repeats it.'],
['5 \u00b7 Climb the ladder','Still stuck? Complain to the CFPB (cards and banks), the FTC (scams and sellers), your state attorney general, or small claims court.']
];
var BANK=[
['The seller says: \u201cOur policy is no refunds, so you cannot dispute this with your card.\u201d',1,'Not true. A store policy does not erase your right to dispute a billing error with your card company.'],
['You call the card company about a wrong charge, and you also send a written letter.',0,'True. For credit cards, the written notice within 60 days is what protects your rights. The call alone may not.'],
['The disputed charge first appeared on your statement four months ago.',2,'It depends. The legal 60-day window for credit cards has likely passed, but some card companies give more time. Ask anyway, today.'],
['Your debit card has the same legal protections as a credit card.',1,'Not true. Protections for credit cards are stronger. Some debit card companies offer more than the law requires; ask yours.'],
['A free trial asks for your card number. You set a reminder to cancel before it ends.',0,'True. Most free trials charge you if you do not cancel on time.'],
['The repair shop says: \u201cSign here and we will figure out the price after.\u201d',1,'Not wise. Get a written estimate first. Before You Sign has a card for this.'],
['You keep the cancellation confirmation email for a subscription.',0,'True. It is your proof if they keep charging you.'],
['The company says: \u201cTo cancel, you must call between 9 and 4 on weekdays.\u201d',2,'It depends on the law where you live and on your contract. Call, write down the name and time, and if charges continue, ask your card company to stop them.'],
['You are disputing a credit card charge. You must pay it in full while they investigate.',1,'Not true. You do not have to pay the disputed amount while the card company investigates. Pay the rest of your bill.'],
['The warranty denial says \u201cmisuse\u201d but gives no details. You ask for the reason in writing.',0,'True. Ask for the exact reason and the warranty words they rely on.'],
['You lose your temper on the phone so they know you are serious.',1,'Not wise. Calm and specific wins. Ask for a supervisor if you need one, and write it down.'],
['A website says: \u201cYour dispute will hurt your credit score.\u201d',2,'It depends, and usually not by itself. A dispute of a billing error is your right. Ask your card company if you are worried.'],
['You send your dispute letter to the card company\u2019s payment address.',1,'Not right. Use the address for billing errors or disputes printed on your statement. It is often different.'],
['The seller offers store credit instead of a refund. You may say no.',0,'True. You can ask for what you actually want: a refund to your card.'],
['You write a short letter: what happened, what you want, and by when.',0,'True. Short and specific gets read.'],
['A \u201crefund agent\u201d calls and says they will get your money back for a fee paid by gift card.',1,'Not true. That is a refund scam. Hang up. Real card disputes are free.'],
['The card company finds the charge was right. They must tell you why in writing.',0,'True. If they decide you are wrong, they must explain why in writing.'],
['Small claims court needs a lawyer.',1,'Not true in most places. Small claims courts are built for people without lawyers. Check your local court\u2019s rules and limits.'],
['You keep paying for a subscription you forgot, for a year, then ask for all of it back.',2,'It depends on the company and your card. Ask; you may get some back. Then check your statements every month.'],
['You photograph the broken item and the box before you send anything back.',0,'True. Photos before returns protect you if they say it arrived damaged.']
];
var ANS=['True','Not true','It depends: ask, and get it in writing'];
function rng(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
var order=[],pos=0;function draw(){if(!order.length||pos>=order.length){order=BANK.map(function(_,i){return i});var R=rng(Math.floor(Math.random()*2147483000));for(var i=order.length-1;i>0;i--){var j=Math.floor(R()*(i+1)),t=order[i];order[i]=order[j];order[j]=t}pos=0}return BANK[order[pos++]]}
var TOOLS=[
['Before and after',[['Before You Sign','before-you-sign','Read the five lines before you sign'],['The Official Envelope','the-official-envelope','When a collector writes about it'],['Make the Month','make-the-month','When the charge wrecked your month']]],
['Calls and scams',[['The Hang-Up','the-hang-up','When a \u201crefund agent\u201d calls'],['The Knock at the Door','the-knock-at-the-door','Landlords and utilities'],['Ask GENO','free-tutor','Read a hard paper with you, in 83 languages']]]
];
var CSS='.db{background:#000;color:#d9d4c7;font-family:"Source Serif 4",Georgia,"Times New Roman",serif;font-size:18px;line-height:1.6;padding:40px max(16px,env(safe-area-inset-left,0px)) 56px max(16px,env(safe-area-inset-right,0px))}.db *{box-sizing:border-box}.db .w{max-width:1000px;margin:0 auto}.db h1,.db h2,.db h3,.db .lab,.db button,.db .tab{font-family:Oswald,"Arial Narrow",Arial,sans-serif}.db .lab{font-size:13px;letter-spacing:.16em;text-transform:uppercase;color:#d6b25e;margin:0 0 10px}.db h1{font-size:clamp(50px,10vw,108px);line-height:.95;font-weight:600;color:#f2d27a;margin:0}.db h2{font-size:clamp(26px,4vw,38px);line-height:1.12;font-weight:600;color:#fff;margin:0 0 12px}.db h3{font-size:21px;font-weight:600;color:#fff;margin:0 0 8px}.db p{margin:0 0 14px;max-width:66ch}.db b{color:#fff}.db a{color:#f2d27a}.db .q{font-family:Oswald,"Arial Narrow",Arial,sans-serif;font-size:clamp(24px,3.6vw,34px);color:#f2d27a;margin:0 0 8px;line-height:1.2}.db .lede{font-size:clamp(20px,2.6vw,24px);line-height:1.45;color:#fff;max-width:42ch;margin-top:18px}.db .hero{display:block}.db section{padding:44px 0 0;margin-top:44px;border-top:1px solid rgba(214,178,94,.32)}.db .door{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:10px;margin-top:18px}.db button{cursor:pointer;font-size:16px;letter-spacing:.03em;border-radius:6px}.db .door button,.db .opt{background:#000;color:#fff;border:1px solid rgba(214,178,94,.5);padding:14px 14px;text-align:left;font-size:17px;line-height:1.3}.db .door button:hover,.db .opt:hover{border-color:#f2d27a;color:#f2d27a}.db .door button[aria-pressed="true"]{background:#d6b25e;color:#000;border-color:#d6b25e}.db .go{background:#d6b25e;color:#000;border:1px solid #d6b25e;padding:11px 18px;font-weight:600}.db .go:hover{background:#f2d27a}.db .ghost{background:#000;color:#f2d27a;border:1px solid rgba(214,178,94,.6);padding:10px 16px}.db .ghost:hover{border-color:#f2d27a}.db .red{background:#c8102e;color:#fff;border:1px solid #c8102e;padding:11px 18px;font-weight:600}.db .row{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}.db .tabs{display:flex;flex-wrap:wrap;gap:6px;margin:22px 0 0}.db .tab{background:#000;color:#d9d4c7;border:1px solid rgba(214,178,94,.4);border-bottom:0;border-radius:6px 6px 0 0;padding:9px 16px;font-size:15px;letter-spacing:.1em;text-transform:uppercase}.db .tab[aria-selected="true"]{background:#d6b25e;color:#000;border-color:#d6b25e;font-weight:600}.db .pane{border:1px solid rgba(214,178,94,.5);border-radius:0 8px 8px 8px;padding:22px 20px;background:#000}.db .claim{border-left:4px solid #d6b25e;padding:4px 0 4px 16px;margin:0 0 18px}.db .claim .hd{font-size:clamp(21px,3vw,27px);line-height:1.3;color:#fff;margin:0 0 6px}.db .claim .mk{font-size:13px;color:#b9b09a;font-family:Arial,sans-serif;letter-spacing:.04em}.db .ln{display:grid;grid-template-columns:150px minmax(0,1fr);gap:4px 16px;padding:10px 0;border-top:1px solid rgba(214,178,94,.2)}.db .ln .k{font-family:Oswald,Arial,sans-serif;font-size:14px;letter-spacing:.12em;text-transform:uppercase;color:#d6b25e;padding-top:3px}.db .ln .n{display:block;font-size:15.5px;color:#b9b09a;margin-top:3px}.db .side{border:1px dashed rgba(214,178,94,.6);border-radius:8px;padding:14px 16px;margin:14px 0}.db .qq{font-size:20px;color:#fff;margin:18px 0 10px}.db .opts{display:grid;gap:8px;max-width:640px}.db .opt.ok{border-color:#3fae6a;color:#9fe0b6}.db .opt.no{border-color:#c8102e;color:#f3a3ae}.db .opt[disabled]{cursor:default}.db .fb{border-left:3px solid #d6b25e;padding:6px 0 6px 14px;margin:12px 0;color:#fff;max-width:640px}.db .hint{font-size:15.5px;color:#b9b09a;font-style:italic}.db .sure button{background:#000;color:#fff;border:1px solid rgba(214,178,94,.5);padding:9px 14px}.db .sure button[aria-pressed="true"]{background:#d6b25e;color:#000}.db table{border-collapse:collapse;margin:10px 0;font-size:16.5px}.db td,.db th{border:1px solid rgba(214,178,94,.35);padding:7px 12px;text-align:left}.db th{font-family:Oswald,Arial,sans-serif;font-weight:400;letter-spacing:.08em;color:#d6b25e;text-transform:uppercase;font-size:14px}.db .road{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:12px 0}.db .road button{background:#000;color:#fff;border:1px solid rgba(214,178,94,.5);padding:14px;text-align:left}.db .road button b{display:block;font-size:20px;color:#f2d27a;letter-spacing:.08em}.db .road button span{font-family:"Source Serif 4",Georgia,serif;font-size:15.5px;color:#d9d4c7;letter-spacing:0}.db .ouro{display:flex;gap:14px;align-items:center}.db .ouro img{width:64px;height:64px;flex:none}.db .grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;margin-top:16px}.db .box{border:1px solid rgba(214,178,94,.4);border-radius:8px;padding:18px}.db .box p{font-size:16.5px}.db .eg{color:#fff;font-style:italic}.db .card{background:#fff;color:#000;border-radius:8px;padding:22px 24px;max-width:560px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5}.db .card h3{color:#000;font-family:Arial,Helvetica,sans-serif;font-size:22px;margin:0 0 10px}.db .card li{margin:0 0 8px}.db .card p{color:#000}.db .card b{color:#000}.db .card ol,.db .card ul{padding-left:22px;margin:0 0 10px}.db .tools a{display:block;padding:8px 0;border-top:1px solid rgba(214,178,94,.2);text-decoration:none}.db .tools a b{color:#f2d27a}.db .tools a span{display:block;font-size:15.5px;color:#d9d4c7}.db .small{font-size:15.5px;color:#b9b09a}.db .ban{border:1px solid #c8102e;border-radius:8px;padding:12px 16px;margin:0 0 16px;color:#fff}@media (max-width:640px){.db{font-size:17px}.db .hero{grid-template-columns:1fr}.db .bob{display:none}.db .ln{grid-template-columns:1fr}.db .pane{padding:18px 14px}}@media print{body.db-print *{visibility:hidden !important}body.db-print .db .card.pr,body.db-print .db .card.pr *{visibility:visible !important}body.db-print .db .card.pr{position:absolute;left:0;top:0;max-width:none;width:100%;border-radius:0}}.db .stand{border:1px solid rgba(214,178,94,.5);border-radius:8px;padding:16px 18px;margin:18px 0 0}.db textarea,.db input[type=number]{width:100%;background:#000;color:#fff;border:1px solid rgba(214,178,94,.6);border-radius:6px;font:17px/1.5 "Source Serif 4",Georgia,serif;padding:10px 12px}.db input[type=number]{max-width:150px}.db label.f{display:block;font-size:16px;margin:0 0 12px}.db label.f span{display:block;color:#d9d4c7;margin:0 0 4px}.db .calc{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:4px 18px}'+
'.db .mine label{display:block;margin:0 0 14px}.db .mine label b{display:block;margin:0 0 2px}.db .mine label span{display:block;font-size:15.5px;color:#b9b09a;margin:0 0 5px}'+
'.db .mine input[type=text]{width:100%;background:#000;color:#fff;border:1px solid rgba(214,178,94,.6);border-radius:6px;font:17px/1.5 "Source Serif 4",Georgia,serif;padding:10px 12px}'+
'.db .card.pr{margin-top:6px}.db .chk label{display:flex;gap:10px;align-items:flex-start;font-size:17px;color:#fff;margin:0 0 12px;cursor:pointer}.db .chk input{width:22px;height:22px;flex:none;margin-top:3px;accent-color:#d6b25e}.db .stand .tools{margin-top:8px}';
CSS+='.db .ltr{background:#f5f1e8;color:#111;border-radius:6px;padding:20px 22px;margin:0 0 18px;font-family:Georgia,"Times New Roman",serif;max-width:680px;box-shadow:0 6px 24px rgba(0,0,0,.5)}.db .ltr p{color:#111;font-size:16.5px;margin:0 0 10px;max-width:none}.db .ltr .from{font-family:Arial,sans-serif;font-weight:700;font-size:15px;color:#111;letter-spacing:.02em}.db .ltr .to{font-family:Arial,sans-serif;font-size:13.5px;color:#444}.db .ltr .nb{font-style:italic;color:#7a1b1b}.db .ltr .mk{font-family:Arial,sans-serif;font-size:12px;color:#666;margin:6px 0 0}.db .lb label{display:block;margin:0 0 12px}.db .lb label span{display:block;font-size:15.5px;color:#d9d4c7;margin:0 0 4px}.db .lb input{width:100%;background:#000;color:#fff;border:1px solid rgba(214,178,94,.6);border-radius:6px;font:17px/1.5 Georgia,serif;padding:9px 12px}.db .card table{width:100%}.db .card td,.db .card th{border:1px solid #000;color:#000;padding:10px 6px;font-size:13px}.db .card th{font-family:Arial,sans-serif;letter-spacing:0;text-transform:none;color:#000}';
CSS+='.db .steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:14px;margin:6px 0 18px}.db .steps .box p{margin:0;font-size:16.5px;line-height:1.5}.db .rights li{margin:0 0 8px}.db .calm{border-left:3px solid #d6b25e;padding:4px 0 4px 14px;color:#fff}.db .lb .calc input{width:100%;background:#000;color:#fff;border:1px solid rgba(214,178,94,.6);border-radius:6px;font:17px/1.5 Georgia,serif;padding:9px 12px}.db .lb label{display:block;margin:0 0 12px}.db .lb label span{display:block;font-size:15.5px;color:#d9d4c7;margin:0 0 4px}';
var who=null,quiz=null;
function fmt(d){return d.toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'})}
function letterText(){
 function v(id){var e=$('#'+id);return e&&e.value.trim()?esc(e.value.trim()):'______________'}
 var b=$('#db-letterbox');if(!b)return;
 b.innerHTML='<p>'+v('db-f-name')+'<br>'+v('db-f-addr')+'</p><p>'+fmt(new Date())+'</p><p>'+v('db-f-bank')+'<br>Billing errors / disputes address: '+v('db-f-baddr')+'</p><p><b>Re: account ending in '+v('db-f-last4')+'</b></p><p>I am writing to dispute a billing error on my account. The charge is '+v('db-f-amt')+' from '+v('db-f-merch')+', dated '+v('db-f-date')+', on the statement dated '+v('db-f-stmt')+'.</p><p>This charge is in error because: '+v('db-f-why')+'.</p><p>I ask that you remove this charge, credit any finance or other charges related to it, and send me an accurate statement. Copies of my records are enclosed.</p><p>Sincerely,</p><p><br>______________________<br>'+v('db-f-name')+'</p><p style="font-size:12px">Send within 60 days of the statement that first showed the charge, to the billing-errors address on your statement, by certified mail with a return receipt. Keep a copy. A free template from Global Sovereign University. Not legal advice.</p>';
}
function shell(){
 var d='';WHO.forEach(function(S,i){d+='<button type="button" data-k="'+i+'" aria-pressed="false">'+esc(S.t)+'</button>'});
 var st='';MOVES.forEach(function(x){st+='<div class="box"><p class="lab">'+x[0]+'</p><p>'+esc(x[1])+'</p></div>'});
 var tl='';TOOLS.forEach(function(g){tl+='<div class="box tools"><p class="lab">'+g[0]+'</p>';g[1].forEach(function(t){tl+='<a href="'+U+t[1]+'"><b>'+esc(t[0])+'</b><span>'+esc(t[2])+'</span></a>'});tl+='</div>'});
 function f(id,l){return '<label><span>'+l+'</span><input type="text" id="db-f-'+id+'"></label>'}
 m.innerHTML='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;600&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&display=swap"><style>'+CSS+'</style>'+
 '<div class="db"><div class="w">'+
 '<div class="hero"><div><p class="lab">Help me now \u00b7 Global Sovereign University \u00b7 Free \u00b7 No account</p><h1>The Dispute Bench</h1>'+
 '<p class="q" style="margin-top:22px">\u201cI was charged for something I did not get, or for more than I agreed to. I want my money back.\u201d</p>'+
 '<p class="lede">Before You Sign is for before. This is for after it went wrong.</p>'+
 '<p>Here you learn five moves, the rights that come with your card, practice on the sentences sellers really say, write a card dispute letter in two minutes, and print the <b>Dispute &amp; Refund Script Card</b> for your next call.</p></div></div>'+

 '<section id="db-door"><p class="lab">Start here</p><h2>What went wrong?</h2><p>Pick the one closest to your situation. You get a first move.</p><div class="door">'+d+'</div><div id="db-hit"></div></section>'+

 '<section id="db-read"><p class="lab">1 \u00b7 Read</p><h2>Five moves to get your money back</h2><p class="calm">Gather, Ask once in writing, Go to the card, Log every call, Climb the ladder.</p><div class="steps">'+st+'</div></section>'+

 '<section id="db-rights"><p class="lab">2 \u00b7 Know your rights</p><h2>Cards, subscriptions and warranties</h2>'+
 '<ul class="rights"><li><b>Credit cards: 60 days, in writing.</b> To protect your rights on a billing error, send a written notice to the card company within 60 days of the statement that first showed the charge. Call too, but the letter is what counts.</li><li><b>While they investigate,</b> you do not have to pay the disputed amount. Pay the rest of your bill. If they decide the charge was right, they must tell you why in writing.</li><li><b>Debit cards are weaker.</b> The law protects credit cards more than debit cards, though some banks offer more. Report a bad debit charge right away.</li><li><b>Free trials and auto-renewals.</b> If you do not cancel on time, you will probably be charged. Save every cancellation confirmation. If a company will not let you cancel, ask your card company to stop the payments.</li><li><b>Warranties.</b> Ask for any denial in writing, with the exact warranty words. Read the warranty yourself.</li><li><b>Refund \u201cagents\u201d who charge a fee are scams.</b> Card disputes are free.</li></ul>'+
 '<p class="small">Laws differ by state. Complaints about cards and banks go to the Consumer Financial Protection Bureau; scams and unfair sellers to the Federal Trade Commission; anything else to your state attorney general.</p></section>'+

 '<section id="db-bench"><p class="lab">3 \u00b7 Practice</p><h2>The Dispute Bench</h2><p>Sellers, card companies and \u201chelpers\u201d all say confident things. Some are true. Some are not. Some depend. Practice now, before the call.</p><div id="db-pb"></div></section>'+

 '<section id="db-today"><p class="lab">One a day</p><h2>Today\u2019s Dispute Question</h2><p>One sentence a day, the same for everybody. One try that counts.</p><div id="db-td"></div></section>'+

 '<section id="db-letter"><p class="lab">4 \u00b7 Write</p><h2>The Card Dispute Letter Builder</h2><p>Fill in the blanks, print it, sign it, and mail it to the <b>billing errors</b> address on your statement (often not the payment address). Nothing you type leaves this device.</p>'+
 '<div class="lb"><div class="calc">'+f('name','Your name')+f('addr','Your mailing address')+f('bank','Card company')+f('baddr','Billing-errors address on your statement')+f('last4','Last 4 digits of the card')+f('amt','Amount of the charge')+f('merch','Seller name as it shows')+f('date','Date of the charge')+f('stmt','Date of the statement')+f('why','Why it is wrong (e.g. never received, cancelled on [date], charged twice)')+'</div></div>'+
 '<div class="card pr" data-pr="letter" id="db-letterbox"></div><div class="row"><button type="button" class="go" data-act="print" data-which="letter">Print my letter</button></div></section>'+

 '<section id="db-card"><p class="lab">5 \u00b7 Decide</p><h2>The Dispute &amp; Refund Script Card</h2><p>Print it, keep it by the phone, and read from it when you call. A script keeps you calm and specific.</p>'+
 '<div class="card pr" data-pr="card"><h3>DISPUTE &amp; REFUND SCRIPT \u00b7 Read it when you call</h3>'+
 '<p><b>Open:</b> \u201cMy name is ______. I am calling about order or account ______. I was charged ______ on ______ for ______.\u201d</p>'+
 '<p><b>Say what is wrong:</b> \u201cI never received it.\u201d / \u201cI cancelled on ______.\u201d / \u201cThat is more than the written estimate of ______.\u201d / \u201cI was charged twice.\u201d</p>'+
 '<p><b>Say what you want:</b> \u201cI am asking for a refund of ______ to my card by ______.\u201d</p>'+
 '<p><b>If they stall:</b> \u201cMay I have your name and a reference number?\u201d \u00b7 \u201cPlease put that in writing.\u201d \u00b7 \u201cMay I speak with a supervisor?\u201d</p>'+
 '<p><b>If they refuse:</b> \u201cThank you. I will dispute the charge with my card company.\u201d Then send the letter within 60 days of the statement.</p>'+
 '<table><tr><th>Date</th><th>Who I spoke with</th><th>Reference #</th><th>What they promised</th></tr><tr><td>&nbsp;</td><td></td><td></td><td></td></tr><tr><td>&nbsp;</td><td></td><td></td><td></td></tr><tr><td>&nbsp;</td><td></td><td></td><td></td></tr></table>'+
 '<p style="font-size:12px">Global Sovereign University \u00b7 globalsovereignuniversity.org/the-dispute-bench \u00b7 Free \u00b7 This card teaches; it is not legal advice.</p></div>'+
 '<div class="row"><button type="button" class="go" data-act="print" data-which="card">Print the Script Card</button></div></section>'+

 '<section id="db-tools"><p class="lab">Keep going at GSU</p><h2>Other free doors</h2><div class="grid2">'+tl+'</div></section>'+

 '<section id="db-why"><p class="lab">6 \u00b7 Where this comes from</p><h2>Borrowed, and said so</h2>'+
 '<p><b>Card disputes:</b> the Consumer Financial Protection Bureau and the Federal Trade Commission explain the 60-day written notice, the card company\u2019s duty to answer, and why credit cards protect you more than debit cards.</p>'+
 '<p><b>Free trials and auto-renewals:</b> the Federal Trade Commission\u2019s consumer advice.</p>'+
 '<p><b>The Script Card</b> is a purchasing manager\u2019s habit: decide what you want before you call, and write down every promise.</p>'+
 '<p class="small">This page teaches; it is not legal advice. Laws differ by state. Your answers stay only on this device.</p></section>'+
 '</div></div>';
}
function openWho(i){who=WHO[i];touch();$$('#db-door .door button').forEach(function(b,j){b.setAttribute('aria-pressed',j===i?'true':'false')});
 $('#db-hit').innerHTML='<div class="stand"><p class="lab">Your first move</p><p style="color:#fff">'+esc(who.n)+'</p><p><a href="'+who.go+'" data-jump="'+who.go+'">Take me there \u2192</a></p></div>'}
var LV={g:'GOOD',b:'BETTER',x:'BEST \u00b7 Endless'};
function bench(){
 var p=$('#db-pb'),h='';
 if(quiz){var q=quiz.q;h='<p class="lab">'+LV[quiz.lv]+(quiz.lv==='x'?' \u00b7 run of '+quiz.run:' \u00b7 '+(quiz.i+1)+' of '+quiz.n)+'</p><p class="qq">'+esc(q[0])+'</p>';
  if(quiz.lv==='g'&&quiz.pick<0)h+='<p class="hint">Hint: ask yourself, is this the law, or just a policy someone wants me to accept?</p>';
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
 $('#db-td').innerHTML=h;
}
function printOne(w){
 var c=$('.card.pr[data-pr="'+w+'"]');if(!c)return;
 var f=document.createElement('iframe');f.setAttribute('aria-hidden','true');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(f);
 var dd=f.contentWindow.document;dd.open();dd.write('<!doctype html><html><head><meta charset="utf-8"><title>The Dispute Bench - Global Sovereign University</title><style>@page{margin:.5in}body{font-family:Arial,Helvetica,sans-serif;color:#000;font-size:12.5pt;line-height:1.4;margin:0}h3{font-size:16pt;margin:0 0 8px}p{margin:0 0 8px}ul,ol{margin:0 0 8px;padding-left:22px}li{margin:0 0 5px}.card{border:2px dashed #000;padding:16px 18px}</style></head><body><div class="card">'+c.innerHTML+'</div></body></html>');dd.close();
 setTimeout(function(){try{f.contentWindow.focus();f.contentWindow.print()}catch(e){}setTimeout(function(){f.remove()},1500)},250);
}
function go(sel,d){setTimeout(function(){var e=document.querySelector(sel);if(e)e.scrollIntoView({behavior:'smooth',block:'start'})},d||0)}
shell();bench();today();letterText();
m.addEventListener('input',function(e){if(e.target.id&&e.target.id.indexOf('db-f-')===0)letterText()});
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
var H=location.hash;if(/today/.test(H))go('#db-today',300);else if(/card/.test(H))go('#db-card',300);else if(/rights/.test(H))go('#db-rights',300);else if(/letter/.test(H))go('#db-letter',300);
})();
