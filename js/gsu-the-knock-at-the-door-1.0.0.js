/* GSU THE KNOCK AT THE DOOR v1.0.0 \u00b7 Dec 10 2026 \u00b7 Global Sovereign University \u00b7 page /the-knock-at-the-door
   The Help Me Now hub for "My landlord or the utility company is at my door, and I do not know my rights."
   From the Chancellor's list "New Help Me Now topics" (Dec 10 2026): broken heat, rent hikes, a landlord who
   ignores you, utility shutoff notices. Takeaway: the Tenant & Utility Log Card.
   FRONT DOOR: five situations. READ: the five moves. KNOW YOUR RIGHTS. PRACTICE: the Doorstep Bench on the
   Trifurcation Road (GOOD three with hints, BETTER five / pass at four, BEST endless with the Ouroboros).
   TODAY'S QUESTION. DECIDE: the Tenant & Utility Log Card (prints). SHARE: helping a parent or neighbor (prints).
   Checked Dec 10 2026: state utility regulators and attorneys general (shutoff notices, payment plans, medical
   certificates, winter protection, LIHEAP); tenant guidance (repair requests in writing, the risk of withholding rent,
   retaliation laws). Laws differ by state and city; not legal advice. No account. localStorage gsu-kd-v1.
   Hash: #today, #card, #rights, #share. Mount: <div id="gsu-kd-mount"></div>. Repairs link to The House Call. */
(function(){
'use strict';
var U='https://www.globalsovereignuniversity.org/';
var OURO='https://cdn.prod.website-files.com/690a4028667a2e2c27b665d0/6afcd946ea95d46e48cda92c_gsu-ouroboros-144.webp';
var m=document.getElementById('gsu-kd-mount');
if(!m){m=document.createElement('div');m.id='gsu-kd-mount';(document.currentScript&&document.currentScript.parentNode||document.body).appendChild(m)}
if(m.getAttribute('data-on'))return;m.setAttribute('data-on','1');
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function $(s,r){return (r||m).querySelector(s)}
function $$(s,r){return [].slice.call((r||m).querySelectorAll(s))}
var ST={pass:0,done:0,best:0,today:{d:'',ok:null,streak:0,last:''}};
try{var raw=localStorage.getItem('gsu-kd-v1');if(raw){var o=JSON.parse(raw);for(var k in o)ST[k]=o[k]}}catch(e){}
function save(){try{localStorage.setItem('gsu-kd-v1',JSON.stringify(ST))}catch(e){}}
var used=0;function touch(){used++;if(used===3&&typeof window.GSU_TOOL_USED==='function'){try{window.GSU_TOOL_USED('The Knock at the Door')}catch(e){}}}

var WHO=[
{t:'A shutoff notice came for my power, gas or water',n:'Call the utility today, before the date on the notice. Ask: \u201cWhat payment plan can you offer?\u201d and \u201cDo I qualify for any help or protection?\u201d If someone in your home is seriously ill, say so and ask how a medical certificate works. Write down the name, the date and what was agreed.',go:'#kd-rights'},
{t:'The heat is out, or something is broken',n:'Ask your landlord for the repair in writing (a letter, email or text you keep), with the date and photos. If it is dangerous right now (gas smell, no heat in freezing weather, sparks), get safe first and call for help.',go:'#kd-read'},
{t:'My rent is going up',n:'Read the notice for three things: how much, starting when, and how much warning you were given. Then check your lease and your city or state rules on notice. Ask questions in writing and keep the answers.',go:'#kd-bench'},
{t:'My landlord ignores me',n:'Keep asking in writing, and keep a log of every request: the date, what you asked, and what happened. Do not stop paying rent on your own; in many places that can lead to eviction. Ask your local housing inspector or tenant help line what your options are.',go:'#kd-card'},
{t:'I am helping a parent or neighbor',n:'Sit down with the notice together. Help them make one call and write down what was said. Print the Log Card for their refrigerator.',go:'#kd-share'}
];
var MOVES=[
['1 \u00b7 Safe','Gas smell, sparks, flooding, or no heat in freezing weather: get everyone safe first. Call 911 or the gas company\u2019s emergency line for gas. The paperwork can wait an hour.'],
['2 \u00b7 Read','Find the date, the amount, and who to call on any notice. A date on a shutoff notice is the most important number on the page.'],
['3 \u00b7 Call early','Call the utility or the landlord before the date, not after. Ask what plans and help programs exist. Ask, \u201cWhat are all my options?\u201d'],
['4 \u00b7 Write it down','Every request, every call, every promise: the date, the name, what was said. Follow a phone call with a short letter, email or text that repeats it.'],
['5 \u00b7 Keep paying what you can','Do not stop paying rent on your own. If you agree to a plan, agree only to payments you can really make.']
];

var BANK=[
['The utility says: \u201cIf you call us before the shutoff date, we can talk about a payment plan.\u201d',0,'True. Call early. Utilities in many states must offer or explain payment plans before they shut service off.'],
['Your landlord says: \u201cYou told me about the leak on the phone. That counts. No need to write it down.\u201d',1,'Not wise. Put repair requests in writing, with the date and photos, so you can prove when you asked.'],
['A friend says: \u201cJust stop paying rent until the heat is fixed.\u201d',1,'Not wise. Withholding rent on your own can lead to eviction. Some places have a legal process for it; ask a tenant help line first.'],
['The utility offers a plan you know you cannot afford. You agree to it anyway.',1,'Not wise. Agree only to payments you can make. In some places the number of plans you can get is limited.'],
['Someone in your home is seriously ill. You ask the utility about a medical certificate.',0,'True, and smart. Many states let a doctor\u2019s certificate delay a shutoff for a set time. You still owe the bill.'],
['Your landlord changes the locks because rent is late.',1,'In most states, no. A landlord generally needs a court order to remove a tenant. Call a tenant help line or legal aid right away.'],
['The rent increase notice gives you only a few days\u2019 warning.',2,'It depends on your lease and your city or state, which set how much notice is required. Ask in writing, and check with a tenant help line.'],
['You keep a log: date, what you asked for, who you talked to, what they promised.',0,'True. A simple log is your best evidence.'],
['A caller says: \u201cPay with a gift card in the next hour or your power goes off today.\u201d',1,'Not true. That is a common scam. Hang up and call the number printed on your own bill.'],
['You can get help paying a heating bill in many places through an energy assistance program.',0,'True. LIHEAP and local programs help many households; ask your utility or your local community action agency.'],
['After you complain to the housing inspector, your landlord raises your rent the next week.',2,'It depends, and it may be illegal. Many states have laws against retaliation for reporting problems. Write down the dates.'],
['You take dated photos of the broken heater and the water damage.',0,'True. Photos with dates back up your written request.'],
['Your landlord says: \u201cI\u2019ll fix it. No need to put anything in writing.\u201d',2,'It depends on how much you trust it. Be polite, and send a short note anyway: \u201cThank you for agreeing on [date] to fix the heat.\u201d'],
['The shutoff notice date has passed. It is too late to call.',1,'Not true. Call anyway. Ask about reconnection, payment plans and help programs.'],
['In winter, some states limit or delay heating shutoffs.',0,'True in many states, with rules that differ by state. Ask your utility or your state utility commission.'],
['You smell gas. You email your landlord and wait for an answer.',1,'No. Leave the building and call the gas company\u2019s emergency line or 911 from outside.'],
['The utility says the bill is right, but it doubled. You ask for an explanation and a meter check.',0,'True. You can ask questions about a bill. If you get nowhere, your state utility commission takes complaints.'],
['You sign a lease change you have not read because the landlord is in a hurry.',1,'Not wise. Ask for time to read it. Before You Sign has a card for this.'],
['You pay rent in cash and get no receipt.',1,'Not wise. Ask for a written receipt every time, or pay in a way that leaves a record.'],
['You save every letter, notice and receipt in one folder.',0,'True. One folder turns a crisis into a list.']
];
var ANS=['True','Not true','It depends: ask, and get it in writing'];
function rng(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
var order=[],pos=0;function draw(){if(!order.length||pos>=order.length){order=BANK.map(function(_,i){return i});var R=rng(Math.floor(Math.random()*2147483000));for(var i=order.length-1;i>0;i--){var j=Math.floor(R()*(i+1)),t=order[i];order[i]=order[j];order[j]=t}pos=0}return BANK[order[pos++]]}
var TOOLS=[
['Repairs and bills',[['The House Call','the-house-call','Find what is really wrong before you pay for a repair'],['Make the Month','make-the-month','When the bill lands in a tight month'],['The Official Envelope','the-official-envelope','When the notice is a scary letter']]],
['Papers and calls',[['Before You Sign','before-you-sign','Read the lease before you sign it'],['The Hang-Up','the-hang-up','When a \u201cutility\u201d caller wants money now'],['Ask GENO','free-tutor','Read a hard paper with you, in 83 languages']]]
];
var CSS='.kd{background:#000;color:#d9d4c7;font-family:"Source Serif 4",Georgia,"Times New Roman",serif;font-size:18px;line-height:1.6;padding:40px max(16px,env(safe-area-inset-left,0px)) 56px max(16px,env(safe-area-inset-right,0px))}.kd *{box-sizing:border-box}.kd .w{max-width:1000px;margin:0 auto}.kd h1,.kd h2,.kd h3,.kd .lab,.kd button,.kd .tab{font-family:Oswald,"Arial Narrow",Arial,sans-serif}.kd .lab{font-size:13px;letter-spacing:.16em;text-transform:uppercase;color:#d6b25e;margin:0 0 10px}.kd h1{font-size:clamp(50px,10vw,108px);line-height:.95;font-weight:600;color:#f2d27a;margin:0}.kd h2{font-size:clamp(26px,4vw,38px);line-height:1.12;font-weight:600;color:#fff;margin:0 0 12px}.kd h3{font-size:21px;font-weight:600;color:#fff;margin:0 0 8px}.kd p{margin:0 0 14px;max-width:66ch}.kd b{color:#fff}.kd a{color:#f2d27a}.kd .q{font-family:Oswald,"Arial Narrow",Arial,sans-serif;font-size:clamp(24px,3.6vw,34px);color:#f2d27a;margin:0 0 8px;line-height:1.2}.kd .lede{font-size:clamp(20px,2.6vw,24px);line-height:1.45;color:#fff;max-width:42ch;margin-top:18px}.kd .hero{display:block}.kd section{padding:44px 0 0;margin-top:44px;border-top:1px solid rgba(214,178,94,.32)}.kd .door{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:10px;margin-top:18px}.kd button{cursor:pointer;font-size:16px;letter-spacing:.03em;border-radius:6px}.kd .door button,.kd .opt{background:#000;color:#fff;border:1px solid rgba(214,178,94,.5);padding:14px 14px;text-align:left;font-size:17px;line-height:1.3}.kd .door button:hover,.kd .opt:hover{border-color:#f2d27a;color:#f2d27a}.kd .door button[aria-pressed="true"]{background:#d6b25e;color:#000;border-color:#d6b25e}.kd .go{background:#d6b25e;color:#000;border:1px solid #d6b25e;padding:11px 18px;font-weight:600}.kd .go:hover{background:#f2d27a}.kd .ghost{background:#000;color:#f2d27a;border:1px solid rgba(214,178,94,.6);padding:10px 16px}.kd .ghost:hover{border-color:#f2d27a}.kd .red{background:#c8102e;color:#fff;border:1px solid #c8102e;padding:11px 18px;font-weight:600}.kd .row{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}.kd .tabs{display:flex;flex-wrap:wrap;gap:6px;margin:22px 0 0}.kd .tab{background:#000;color:#d9d4c7;border:1px solid rgba(214,178,94,.4);border-bottom:0;border-radius:6px 6px 0 0;padding:9px 16px;font-size:15px;letter-spacing:.1em;text-transform:uppercase}.kd .tab[aria-selected="true"]{background:#d6b25e;color:#000;border-color:#d6b25e;font-weight:600}.kd .pane{border:1px solid rgba(214,178,94,.5);border-radius:0 8px 8px 8px;padding:22px 20px;background:#000}.kd .claim{border-left:4px solid #d6b25e;padding:4px 0 4px 16px;margin:0 0 18px}.kd .claim .hd{font-size:clamp(21px,3vw,27px);line-height:1.3;color:#fff;margin:0 0 6px}.kd .claim .mk{font-size:13px;color:#b9b09a;font-family:Arial,sans-serif;letter-spacing:.04em}.kd .ln{display:grid;grid-template-columns:150px minmax(0,1fr);gap:4px 16px;padding:10px 0;border-top:1px solid rgba(214,178,94,.2)}.kd .ln .k{font-family:Oswald,Arial,sans-serif;font-size:14px;letter-spacing:.12em;text-transform:uppercase;color:#d6b25e;padding-top:3px}.kd .ln .n{display:block;font-size:15.5px;color:#b9b09a;margin-top:3px}.kd .side{border:1px dashed rgba(214,178,94,.6);border-radius:8px;padding:14px 16px;margin:14px 0}.kd .qq{font-size:20px;color:#fff;margin:18px 0 10px}.kd .opts{display:grid;gap:8px;max-width:640px}.kd .opt.ok{border-color:#3fae6a;color:#9fe0b6}.kd .opt.no{border-color:#c8102e;color:#f3a3ae}.kd .opt[disabled]{cursor:default}.kd .fb{border-left:3px solid #d6b25e;padding:6px 0 6px 14px;margin:12px 0;color:#fff;max-width:640px}.kd .hint{font-size:15.5px;color:#b9b09a;font-style:italic}.kd .sure button{background:#000;color:#fff;border:1px solid rgba(214,178,94,.5);padding:9px 14px}.kd .sure button[aria-pressed="true"]{background:#d6b25e;color:#000}.kd table{border-collapse:collapse;margin:10px 0;font-size:16.5px}.kd td,.kd th{border:1px solid rgba(214,178,94,.35);padding:7px 12px;text-align:left}.kd th{font-family:Oswald,Arial,sans-serif;font-weight:400;letter-spacing:.08em;color:#d6b25e;text-transform:uppercase;font-size:14px}.kd .road{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:12px 0}.kd .road button{background:#000;color:#fff;border:1px solid rgba(214,178,94,.5);padding:14px;text-align:left}.kd .road button b{display:block;font-size:20px;color:#f2d27a;letter-spacing:.08em}.kd .road button span{font-family:"Source Serif 4",Georgia,serif;font-size:15.5px;color:#d9d4c7;letter-spacing:0}.kd .ouro{display:flex;gap:14px;align-items:center}.kd .ouro img{width:64px;height:64px;flex:none}.kd .grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;margin-top:16px}.kd .box{border:1px solid rgba(214,178,94,.4);border-radius:8px;padding:18px}.kd .box p{font-size:16.5px}.kd .eg{color:#fff;font-style:italic}.kd .card{background:#fff;color:#000;border-radius:8px;padding:22px 24px;max-width:560px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5}.kd .card h3{color:#000;font-family:Arial,Helvetica,sans-serif;font-size:22px;margin:0 0 10px}.kd .card li{margin:0 0 8px}.kd .card p{color:#000}.kd .card b{color:#000}.kd .card ol,.kd .card ul{padding-left:22px;margin:0 0 10px}.kd .tools a{display:block;padding:8px 0;border-top:1px solid rgba(214,178,94,.2);text-decoration:none}.kd .tools a b{color:#f2d27a}.kd .tools a span{display:block;font-size:15.5px;color:#d9d4c7}.kd .small{font-size:15.5px;color:#b9b09a}.kd .ban{border:1px solid #c8102e;border-radius:8px;padding:12px 16px;margin:0 0 16px;color:#fff}@media (max-width:640px){.kd{font-size:17px}.kd .hero{grid-template-columns:1fr}.kd .bob{display:none}.kd .ln{grid-template-columns:1fr}.kd .pane{padding:18px 14px}}@media print{body.kd-print *{visibility:hidden !important}body.kd-print .kd .card.pr,body.kd-print .kd .card.pr *{visibility:visible !important}body.kd-print .kd .card.pr{position:absolute;left:0;top:0;max-width:none;width:100%;border-radius:0}}.kd .stand{border:1px solid rgba(214,178,94,.5);border-radius:8px;padding:16px 18px;margin:18px 0 0}.kd textarea,.kd input[type=number]{width:100%;background:#000;color:#fff;border:1px solid rgba(214,178,94,.6);border-radius:6px;font:17px/1.5 "Source Serif 4",Georgia,serif;padding:10px 12px}.kd input[type=number]{max-width:150px}.kd label.f{display:block;font-size:16px;margin:0 0 12px}.kd label.f span{display:block;color:#d9d4c7;margin:0 0 4px}.kd .calc{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:4px 18px}'+
'.kd .mine label{display:block;margin:0 0 14px}.kd .mine label b{display:block;margin:0 0 2px}.kd .mine label span{display:block;font-size:15.5px;color:#b9b09a;margin:0 0 5px}'+
'.kd .mine input[type=text]{width:100%;background:#000;color:#fff;border:1px solid rgba(214,178,94,.6);border-radius:6px;font:17px/1.5 "Source Serif 4",Georgia,serif;padding:10px 12px}'+
'.kd .card.pr{margin-top:6px}.kd .chk label{display:flex;gap:10px;align-items:flex-start;font-size:17px;color:#fff;margin:0 0 12px;cursor:pointer}.kd .chk input{width:22px;height:22px;flex:none;margin-top:3px;accent-color:#d6b25e}.kd .stand .tools{margin-top:8px}';
CSS+='.kd .ltr{background:#f5f1e8;color:#111;border-radius:6px;padding:20px 22px;margin:0 0 18px;font-family:Georgia,"Times New Roman",serif;max-width:680px;box-shadow:0 6px 24px rgba(0,0,0,.5)}.kd .ltr p{color:#111;font-size:16.5px;margin:0 0 10px;max-width:none}.kd .ltr .from{font-family:Arial,sans-serif;font-weight:700;font-size:15px;color:#111;letter-spacing:.02em}.kd .ltr .to{font-family:Arial,sans-serif;font-size:13.5px;color:#444}.kd .ltr .nb{font-style:italic;color:#7a1b1b}.kd .ltr .mk{font-family:Arial,sans-serif;font-size:12px;color:#666;margin:6px 0 0}.kd .lb label{display:block;margin:0 0 12px}.kd .lb label span{display:block;font-size:15.5px;color:#d9d4c7;margin:0 0 4px}.kd .lb input{width:100%;background:#000;color:#fff;border:1px solid rgba(214,178,94,.6);border-radius:6px;font:17px/1.5 Georgia,serif;padding:9px 12px}.kd .card table{width:100%}.kd .card td,.kd .card th{border:1px solid #000;color:#000;padding:10px 6px;font-size:13px}.kd .card th{font-family:Arial,sans-serif;letter-spacing:0;text-transform:none;color:#000}';
CSS+='.kd .steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:14px;margin:6px 0 18px}.kd .steps .box p{margin:0;font-size:16.5px;line-height:1.5}.kd .rights li{margin:0 0 8px}.kd .calm{border-left:3px solid #d6b25e;padding:4px 0 4px 14px;color:#fff}';
var who=null,quiz=null;
function shell(){
 var d='';WHO.forEach(function(S,i){d+='<button type="button" data-k="'+i+'" aria-pressed="false">'+esc(S.t)+'</button>'});
 var st='';MOVES.forEach(function(x){st+='<div class="box"><p class="lab">'+x[0]+'</p><p>'+esc(x[1])+'</p></div>'});
 var tl='';TOOLS.forEach(function(g){tl+='<div class="box tools"><p class="lab">'+g[0]+'</p>';g[1].forEach(function(t){tl+='<a href="'+U+t[1]+'"><b>'+esc(t[0])+'</b><span>'+esc(t[2])+'</span></a>'});tl+='</div>'});
 var rows='';for(var i=0;i<7;i++)rows+='<tr><td>&nbsp;</td><td></td><td></td><td></td></tr>';
 m.innerHTML='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;600&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&display=swap"><style>'+CSS+'</style>'+
 '<div class="kd"><div class="w">'+
 '<div class="hero"><div><p class="lab">Help me now \u00b7 Global Sovereign University \u00b7 Free \u00b7 No account</p><h1>The Knock at the Door</h1>'+
 '<p class="q" style="margin-top:22px">\u201cThe heat is out, the rent is going up, or the power is about to be cut off. What do I do?\u201d</p>'+
 '<p class="lede">Most housing trouble gets worse in silence. It gets better on paper.</p>'+
 '<p>Here you learn five moves for any notice or broken thing, your rights with landlords and utilities, practice on sentences people really hear, and print the <b>Tenant &amp; Utility Log Card</b> that keeps your record for you.</p></div></div>'+
 '<div class="ban" style="margin-top:22px"><b>Gas smell, sparks, flooding, or no heat in freezing weather? Get everyone safe first.</b> For gas, leave and call the gas company\u2019s emergency line or 911 from outside.</div>'+

 '<section id="kd-door"><p class="lab">Start here</p><h2>What is happening at your door?</h2><p>Pick the one closest to your situation. You get a first move.</p><div class="door">'+d+'</div><div id="kd-hit"></div></section>'+

 '<section id="kd-read"><p class="lab">1 \u00b7 Read</p><h2>Five moves for any notice or broken thing</h2><p class="calm">Safe, Read, Call early, Write it down, Keep paying what you can.</p><div class="steps">'+st+'</div></section>'+

 '<section id="kd-rights"><p class="lab">2 \u00b7 Know your rights</p><h2>Landlords, utilities and paper</h2>'+
 '<ul class="rights"><li><b>A shutoff notice is not the end.</b> In many states the utility must tell you your options before it cuts service: payment plans, help programs, and protections for serious illness or winter weather. Call before the date.</li><li><b>Help paying.</b> Energy assistance (LIHEAP) and local programs help many households. Ask your utility or your local community action agency.</li><li><b>Repairs in writing.</b> Ask for repairs in writing, with the date and photos, and keep a copy. If nothing happens, your local housing or building inspector may be able to inspect.</li><li><b>Do not stop paying rent on your own.</b> Some places have a legal way to withhold rent or to repair and deduct, with strict steps. Done wrong, it can lead to eviction. Ask a tenant help line or legal aid first.</li><li><b>No lockouts.</b> In most states a landlord needs a court order to remove a tenant; changing the locks or cutting off utilities to force you out is generally not allowed.</li><li><b>No punishment for asking.</b> Many states protect tenants from retaliation for asking for repairs or reporting problems.</li></ul>'+
 '<p class="small">Laws differ by state and city. Your state utility commission takes complaints about utilities; a local tenant help line or legal aid office can tell you your rights as a renter.</p></section>'+

 '<section id="kd-bench"><p class="lab">3 \u00b7 Practice</p><h2>The Doorstep Bench</h2><p>Landlords, utilities, friends and scammers all say confident things. Some are true. Some are not. Some depend. Practice now, before the knock.</p><div id="kd-pb"></div></section>'+

 '<section id="kd-today"><p class="lab">One a day</p><h2>Today\u2019s Doorstep Question</h2><p>One sentence a day, the same for everybody. One try that counts.</p><div id="kd-td"></div></section>'+

 '<section id="kd-card"><p class="lab">4 \u00b7 Decide</p><h2>The Tenant &amp; Utility Log Card</h2><p>Print it, put it on the refrigerator, and write down every request and every call. It is your record if anything goes wrong.</p>'+
 '<div class="card pr" data-pr="card"><h3>TENANT &amp; UTILITY LOG \u00b7 Keep on the refrigerator</h3><p><b>Gas smell, sparks, flooding, no heat in freezing weather: get safe first.</b></p>'+
 '<p><b>Five moves:</b> 1 SAFE first. 2 READ the date, the amount, who to call. 3 CALL EARLY, before the date: \u201cWhat are all my options?\u201d 4 WRITE IT DOWN: date, name, what was said; follow every call with a note. 5 KEEP PAYING what I can; never stop rent on my own.</p>'+
 '<p><b>Landlord:</b> ____________ \u00b7 <b>Utility account #:</b> ____________ \u00b7 <b>Tenant help line:</b> ____________</p>'+
 '<table><tr><th>Date</th><th>Who</th><th>What I asked or was told</th><th>What happened</th></tr>'+rows+'</table>'+
 '<p style="font-size:12px">Global Sovereign University \u00b7 globalsovereignuniversity.org/the-knock-at-the-door \u00b7 Free \u00b7 This card teaches; it is not legal advice.</p></div>'+
 '<div class="row"><button type="button" class="go" data-act="print" data-which="card">Print the Log Card</button></div></section>'+

 '<section id="kd-share"><p class="lab">5 \u00b7 Share</p><h2>Helping a parent or neighbor with a notice</h2><p>Older neighbors often hide a shutoff notice out of embarrassment. This is how to help.</p>'+
 '<div class="card pr" data-pr="share"><h3>Helping someone with a notice at the door</h3><ol><li><b>Sit beside them</b>, not across. Ask, \u201cMay I read it with you?\u201d</li><li><b>Find the date</b> and circle it.</li><li><b>Make one call together</b>, on speaker, to the number printed on their own bill. Ask: \u201cWhat are all the options? Is there a payment plan or help program?\u201d</li><li><b>Mention illness</b> if anyone in the home is seriously ill, and ask about a medical certificate.</li><li><b>Write it down</b>: the date, the name, what was agreed.</li><li><b>Put the Log Card on the refrigerator</b>, and check back before the next due date.</li></ol><p style="font-size:12px">Global Sovereign University \u00b7 globalsovereignuniversity.org/the-knock-at-the-door \u00b7 Free</p></div>'+
 '<div class="row"><button type="button" class="go" data-act="print" data-which="share">Print the helper guide</button></div></section>'+

 '<section id="kd-tools"><p class="lab">Keep going at GSU</p><h2>Other free doors</h2><div class="grid2">'+tl+'</div></section>'+

 '<section id="kd-why"><p class="lab">6 \u00b7 Where this comes from</p><h2>Borrowed, and said so</h2>'+
 '<p><b>Shutoff protections</b> come from state utility commissions and attorneys general (for example Ohio, Illinois, Washington and Connecticut), which describe notice, payment plans, medical certificates and winter protection. The details differ by state.</p>'+
 '<p><b>Repair requests in writing</b> and the risk of withholding rent come from tenant guidance by cities, legal aid groups and AARP.</p>'+
 '<p><b>The Log Card</b> is a ship\u2019s log for your home: what gets written down gets done.</p>'+
 '<p class="small">This page teaches; it is not legal advice. Laws differ by state and city. Your answers stay only on this device.</p></section>'+
 '</div></div>';
}
function openWho(i){who=WHO[i];touch();$$('#kd-door .door button').forEach(function(b,j){b.setAttribute('aria-pressed',j===i?'true':'false')});
 $('#kd-hit').innerHTML='<div class="stand"><p class="lab">Your first move</p><p style="color:#fff">'+esc(who.n)+'</p><p><a href="'+who.go+'" data-jump="'+who.go+'">Take me there \u2192</a></p></div>'}
var LV={g:'GOOD',b:'BETTER',x:'BEST \u00b7 Endless'};
function bench(){
 var p=$('#kd-pb'),h='';
 if(quiz){var q=quiz.q;h='<p class="lab">'+LV[quiz.lv]+(quiz.lv==='x'?' \u00b7 run of '+quiz.run:' \u00b7 '+(quiz.i+1)+' of '+quiz.n)+'</p><p class="qq">'+esc(q[0])+'</p>';
  if(quiz.lv==='g'&&quiz.pick<0)h+='<p class="hint">Hint: ask yourself, does this keep me safe and keep a record?</p>';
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
 $('#kd-td').innerHTML=h;
}
function printOne(w){
 var c=$('.card.pr[data-pr="'+w+'"]');if(!c)return;
 var f=document.createElement('iframe');f.setAttribute('aria-hidden','true');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(f);
 var dd=f.contentWindow.document;dd.open();dd.write('<!doctype html><html><head><meta charset="utf-8"><title>The Knock at the Door - Global Sovereign University</title><style>@page{margin:.5in}body{font-family:Arial,Helvetica,sans-serif;color:#000;font-size:12.5pt;line-height:1.4;margin:0}h3{font-size:16pt;margin:0 0 8px}p{margin:0 0 8px}ul,ol{margin:0 0 8px;padding-left:22px}li{margin:0 0 5px}.card{border:2px dashed #000;padding:16px 18px}</style></head><body><div class="card">'+c.innerHTML+'</div></body></html>');dd.close();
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
var H=location.hash;if(/today/.test(H))go('#kd-today',300);else if(/card/.test(H))go('#kd-card',300);else if(/rights/.test(H))go('#kd-rights',300);else if(/share/.test(H))go('#kd-share',300);
})();
