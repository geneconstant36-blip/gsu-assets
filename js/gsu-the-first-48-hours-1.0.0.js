/* GSU THE FIRST 48 HOURS v1.0.0 \u00b7 Dec 10 2026 \u00b7 Global Sovereign University \u00b7 page /the-first-48-hours
   The Help Me Now hub for "Someone I love has died, and I do not know what to do first." From the Chancellor's list
   "New Help Me Now topics - second of three parts" (Dec 10 2026): a calm, step-by-step anchor right after a death,
   the order of the first calls, securing documents, avoiding rushed funeral costs, and the First Calls Card.
   FRONT DOOR: five situations, each with a first move. READ: the first calls, hour by hour, and the papers to find.
   KNOW YOUR RIGHTS: the FTC Funeral Rule in plain words. PRACTICE: the Calm Bench on the Trifurcation Road (GOOD three
   with hints, BETTER five / pass at four, BEST endless with the Ouroboros): true, not true, or ask in writing.
   TODAY'S QUESTION: one a day. DECIDE: the First Calls Card (prints). SHARE: how to help a grieving friend (prints).
   Facts checked Dec 10 2026 on ftc.gov (Funeral Rule; Debts and Deceased Relatives) and ssa.gov (reporting a death).
   Not legal advice. No account. localStorage: gsu-ff-v1. Hash: #today, #card, #rights, #share. Mount: <div id="gsu-ff-mount"></div>. */
(function(){
'use strict';
var U='https://www.globalsovereignuniversity.org/';
var OURO='https://cdn.prod.website-files.com/690a4028667a2e2c27b665d0/6afcd946ea95d46e48cda92c_gsu-ouroboros-144.webp';
var m=document.getElementById('gsu-ff-mount');
if(!m){m=document.createElement('div');m.id='gsu-ff-mount';(document.currentScript&&document.currentScript.parentNode||document.body).appendChild(m)}
if(m.getAttribute('data-on'))return;m.setAttribute('data-on','1');
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function $(s,r){return (r||m).querySelector(s)}
function $$(s,r){return [].slice.call((r||m).querySelectorAll(s))}
var ST={pass:0,done:0,best:0,today:{d:'',ok:null,streak:0,last:''}};
try{var raw=localStorage.getItem('gsu-ff-v1');if(raw){var o=JSON.parse(raw);for(var k in o)ST[k]=o[k]}}catch(e){}
function save(){try{localStorage.setItem('gsu-ff-v1',JSON.stringify(ST))}catch(e){}}
var used=0;function touch(){used++;if(used===3&&typeof window.GSU_TOOL_USED==='function'){try{window.GSU_TOOL_USED('The First 48 Hours')}catch(e){}}}

var WHO=[
{t:'It just happened, at home',n:'If the death was sudden or unexpected, call 911. If the person was under hospice care, call the hospice nurse instead; they will guide the next steps. You do not have to do anything else in the next hour. Sit down. Call one person who can come and sit with you.',go:'#ff-read'},
{t:'It happened in a hospital or care home',n:'The staff will guide the first steps. They will ask which funeral home to call. You do not have to decide in the hallway: ask for an hour, call one person you trust, and remember you can call more than one funeral home and ask for prices.',go:'#ff-rights'},
{t:'A funeral home wants a decision now',n:'You have the right to a written, itemized price list, and to buy only what you want. Ask for the General Price List, take it home, and decide with someone beside you. A good funeral home will wait.',go:'#ff-rights'},
{t:'Someone is calling about their bills',n:'Do not promise to pay anything from your own money. Usually the person\u2019s debts are paid from what they left behind (the estate), not by the family. Ask the caller to put everything in writing, and give them the name of the person handling the estate.',go:'#ff-bench'},
{t:'I am helping a friend who lost someone',n:'Bring food, not questions. Offer one plain job: \u201cI will make the calls to the church and the employer,\u201d or \u201cI will sit with you at the funeral home.\u201d The guide below shows the rest.',go:'#ff-share'}
];

var STEPS=[
['The first hour','<li>If the death was unexpected, call <b>911</b>. If the person was in hospice, call the <b>hospice nurse</b>.</li><li>Call <b>one person</b> who can come and sit with you.</li><li>Nothing else has to happen yet. It is all right to sit.</li>'],
['The first day','<li>Choose a <b>funeral home</b>. You may call more than one and ask for prices by phone.</li><li>Tell close family, then the person\u2019s <b>employer</b>, and the <b>place of worship</b> if they had one.</li><li>Look after what cannot wait: <b>children, pets, the house, the car, the medicines</b> (lock them away).</li>'],
['The second day','<li>Order <b>several certified death certificates</b>, usually through the funeral home. Banks, insurers and agencies each want one.</li><li>Give the funeral home the person\u2019s <b>Social Security number</b>. Funeral homes usually report the death to Social Security. If no funeral home is involved, call Social Security yourself.</li><li>Find the <b>papers</b> (list below) and put them in one folder.</li><li>Do not <b>pay any debt</b> from your own money, and do not <b>sign a funeral contract</b> on the first visit.</li>']
];
var PAPERS=['A will, or the name of the lawyer who wrote one','Life insurance policies, and any burial policy or prepaid funeral contract','Bank, retirement and pension statements','The deed or lease, and car titles','Military discharge papers (DD-214) if they served; veterans may have burial benefits, so ask the VA','Recent bills, so you know what to stop, pause or report','Their phone, keys and passwords, kept safe and not used to pay anything'];

/* ---- the Calm Bench: statements a grieving family hears; every answer is fixed from the facts on this page ---- */
var BANK=[
['A funeral director says: \u201cThe law requires embalming.\u201d',1,'Not true as a rule. No state law requires routine embalming for every death. Some situations may call for it; ask them to show you the rule in writing.'],
['A funeral home says: \u201cOur prices come as a package only.\u201d',1,'Not true. Under the FTC Funeral Rule you can buy only the goods and services you want. The General Price List shows each price on its own.'],
['A funeral home says: \u201cFor cremation you must buy one of our caskets.\u201d',1,'Not true. A funeral home cannot require a casket for a direct cremation. A simple container is enough.'],
['A funeral home says: \u201cYou may not bring a casket you bought somewhere else.\u201d',1,'Not true. You can buy a casket or urn elsewhere, and the funeral home cannot charge you a fee for using it.'],
['You ask a funeral home for prices over the phone.',0,'True: they must tell you their prices by phone if you ask. Call two or three before you choose.'],
['When you visit, the funeral home hands you a printed price list to keep.',0,'True: that is the General Price List. You may keep it and take it home to compare.'],
['A caller says: \u201cAs his daughter, you have to pay your father\u2019s credit card.\u201d',1,'Usually not true. Debts are paid from the estate, what the person left behind. Family members usually do not pay from their own money, unless, for example, they cosigned.'],
['A collector says: \u201cYou cosigned your mother\u2019s car loan, so it is still yours.\u201d',2,'This one can be true: a cosigner usually still owes the debt. Ask for the loan papers in writing before you pay anything, and keep a copy.'],
['A caller says: \u201cJust send something small now to show good faith.\u201d',1,'Wait. Do not pay anything until you know who legally owes it. Ask for everything in writing, and give the name of the person handling the estate.'],
['The funeral home says they will report the death to Social Security.',0,'True: funeral homes usually do this. Give them the person\u2019s Social Security number so they can.'],
['A neighbor says: \u201cYou can report the death to Social Security by email.\u201d',1,'Not true. Social Security takes death reports by phone or in person, not by email or online. Usually the funeral home reports it for you.'],
['Someone says: \u201cYou only need one death certificate.\u201d',1,'Not true. Banks, insurers, pension plans and agencies each ask for a certified copy. Order several at the start.'],
['A friend says: \u201cPut his birth date and home address in the obituary.\u201d',2,'Think twice. Thieves read obituaries. Many families leave out the birth date, the home address and the mother\u2019s maiden name.'],
['A salesperson says: \u201cThis sealed casket will preserve the body forever.\u201d',1,'Not true, and the Funeral Rule forbids claims like that. No casket preserves a body forever.'],
['The cemetery says you need an outer burial container (a vault or liner).',2,'This can be true: many cemeteries require one, but the law does not. Ask the cemetery to show you its rule in writing, and compare prices.'],
['A funeral home says: \u201cSign today, or we cannot hold the date.\u201d',2,'Pressure, not a rule. Ask what deposit holds the date, get the itemized statement in writing, and decide with someone beside you.'],
['You find a prepaid funeral contract in his papers.',0,'Good find. Call that funeral home first; much may already be paid for. Ask for a copy of the contract.'],
['He served in the military. Someone says veterans get nothing.',1,'Not true. Many veterans can be buried in a national cemetery and may have other burial benefits. Find the DD-214 and ask the VA.'],
['A caller says: \u201cIf you do not pay, it goes on YOUR credit report.\u201d',1,'Usually not true for a debt that was only the deceased person\u2019s. Do not pay from your own money because of a threat. Ask for it in writing.'],
['The bank says the account was in both names.',2,'This depends. A joint account often passes to the other owner. Ask the bank exactly how the account was titled, in writing.']
];
var ANS=['True','Not true','It depends: ask for it in writing'];
function rng(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
var order=[],pos=0;function draw(){if(!order.length||pos>=order.length){order=BANK.map(function(_,i){return i});var R=rng(Math.floor(Math.random()*2147483000));for(var i=order.length-1;i>0;i--){var j=Math.floor(R()*(i+1)),t=order[i];order[i]=order[j];order[j]=t}pos=0}return BANK[order[pos++]]}

var TOOLS=[
['The paperwork that follows',[['The Official Envelope','the-official-envelope','When the letters start arriving'],['Before You Sign','before-you-sign','Read the funeral contract before you sign it'],['Make the Month','make-the-month','When one income is suddenly gone']]],
['Carrying the load',[['Share the Load','share-the-load','Hand one whole job to someone else'],['The Porch Light','the-porch-light','When the house goes quiet afterward'],['Ask GENO','free-tutor','Read a hard paper with you, in 83 languages']]]
];
var CSS='.ff{background:#000;color:#d9d4c7;font-family:"Source Serif 4",Georgia,"Times New Roman",serif;font-size:18px;line-height:1.6;padding:40px max(16px,env(safe-area-inset-left,0px)) 56px max(16px,env(safe-area-inset-right,0px))}.ff *{box-sizing:border-box}.ff .w{max-width:1000px;margin:0 auto}.ff h1,.ff h2,.ff h3,.ff .lab,.ff button,.ff .tab{font-family:Oswald,"Arial Narrow",Arial,sans-serif}.ff .lab{font-size:13px;letter-spacing:.16em;text-transform:uppercase;color:#d6b25e;margin:0 0 10px}.ff h1{font-size:clamp(50px,10vw,108px);line-height:.95;font-weight:600;color:#f2d27a;margin:0}.ff h2{font-size:clamp(26px,4vw,38px);line-height:1.12;font-weight:600;color:#fff;margin:0 0 12px}.ff h3{font-size:21px;font-weight:600;color:#fff;margin:0 0 8px}.ff p{margin:0 0 14px;max-width:66ch}.ff b{color:#fff}.ff a{color:#f2d27a}.ff .q{font-family:Oswald,"Arial Narrow",Arial,sans-serif;font-size:clamp(24px,3.6vw,34px);color:#f2d27a;margin:0 0 8px;line-height:1.2}.ff .lede{font-size:clamp(20px,2.6vw,24px);line-height:1.45;color:#fff;max-width:42ch;margin-top:18px}.ff .hero{display:block}.ff section{padding:44px 0 0;margin-top:44px;border-top:1px solid rgba(214,178,94,.32)}.ff .door{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:10px;margin-top:18px}.ff button{cursor:pointer;font-size:16px;letter-spacing:.03em;border-radius:6px}.ff .door button,.ff .opt{background:#000;color:#fff;border:1px solid rgba(214,178,94,.5);padding:14px 14px;text-align:left;font-size:17px;line-height:1.3}.ff .door button:hover,.ff .opt:hover{border-color:#f2d27a;color:#f2d27a}.ff .door button[aria-pressed="true"]{background:#d6b25e;color:#000;border-color:#d6b25e}.ff .go{background:#d6b25e;color:#000;border:1px solid #d6b25e;padding:11px 18px;font-weight:600}.ff .go:hover{background:#f2d27a}.ff .ghost{background:#000;color:#f2d27a;border:1px solid rgba(214,178,94,.6);padding:10px 16px}.ff .ghost:hover{border-color:#f2d27a}.ff .red{background:#c8102e;color:#fff;border:1px solid #c8102e;padding:11px 18px;font-weight:600}.ff .row{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}.ff .tabs{display:flex;flex-wrap:wrap;gap:6px;margin:22px 0 0}.ff .tab{background:#000;color:#d9d4c7;border:1px solid rgba(214,178,94,.4);border-bottom:0;border-radius:6px 6px 0 0;padding:9px 16px;font-size:15px;letter-spacing:.1em;text-transform:uppercase}.ff .tab[aria-selected="true"]{background:#d6b25e;color:#000;border-color:#d6b25e;font-weight:600}.ff .pane{border:1px solid rgba(214,178,94,.5);border-radius:0 8px 8px 8px;padding:22px 20px;background:#000}.ff .claim{border-left:4px solid #d6b25e;padding:4px 0 4px 16px;margin:0 0 18px}.ff .claim .hd{font-size:clamp(21px,3vw,27px);line-height:1.3;color:#fff;margin:0 0 6px}.ff .claim .mk{font-size:13px;color:#b9b09a;font-family:Arial,sans-serif;letter-spacing:.04em}.ff .ln{display:grid;grid-template-columns:150px minmax(0,1fr);gap:4px 16px;padding:10px 0;border-top:1px solid rgba(214,178,94,.2)}.ff .ln .k{font-family:Oswald,Arial,sans-serif;font-size:14px;letter-spacing:.12em;text-transform:uppercase;color:#d6b25e;padding-top:3px}.ff .ln .n{display:block;font-size:15.5px;color:#b9b09a;margin-top:3px}.ff .side{border:1px dashed rgba(214,178,94,.6);border-radius:8px;padding:14px 16px;margin:14px 0}.ff .qq{font-size:20px;color:#fff;margin:18px 0 10px}.ff .opts{display:grid;gap:8px;max-width:640px}.ff .opt.ok{border-color:#3fae6a;color:#9fe0b6}.ff .opt.no{border-color:#c8102e;color:#f3a3ae}.ff .opt[disabled]{cursor:default}.ff .fb{border-left:3px solid #d6b25e;padding:6px 0 6px 14px;margin:12px 0;color:#fff;max-width:640px}.ff .hint{font-size:15.5px;color:#b9b09a;font-style:italic}.ff .sure button{background:#000;color:#fff;border:1px solid rgba(214,178,94,.5);padding:9px 14px}.ff .sure button[aria-pressed="true"]{background:#d6b25e;color:#000}.ff table{border-collapse:collapse;margin:10px 0;font-size:16.5px}.ff td,.ff th{border:1px solid rgba(214,178,94,.35);padding:7px 12px;text-align:left}.ff th{font-family:Oswald,Arial,sans-serif;font-weight:400;letter-spacing:.08em;color:#d6b25e;text-transform:uppercase;font-size:14px}.ff .road{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:12px 0}.ff .road button{background:#000;color:#fff;border:1px solid rgba(214,178,94,.5);padding:14px;text-align:left}.ff .road button b{display:block;font-size:20px;color:#f2d27a;letter-spacing:.08em}.ff .road button span{font-family:"Source Serif 4",Georgia,serif;font-size:15.5px;color:#d9d4c7;letter-spacing:0}.ff .ouro{display:flex;gap:14px;align-items:center}.ff .ouro img{width:64px;height:64px;flex:none}.ff .grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;margin-top:16px}.ff .box{border:1px solid rgba(214,178,94,.4);border-radius:8px;padding:18px}.ff .box p{font-size:16.5px}.ff .eg{color:#fff;font-style:italic}.ff .card{background:#fff;color:#000;border-radius:8px;padding:22px 24px;max-width:560px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5}.ff .card h3{color:#000;font-family:Arial,Helvetica,sans-serif;font-size:22px;margin:0 0 10px}.ff .card li{margin:0 0 8px}.ff .card p{color:#000}.ff .card b{color:#000}.ff .card ol,.ff .card ul{padding-left:22px;margin:0 0 10px}.ff .tools a{display:block;padding:8px 0;border-top:1px solid rgba(214,178,94,.2);text-decoration:none}.ff .tools a b{color:#f2d27a}.ff .tools a span{display:block;font-size:15.5px;color:#d9d4c7}.ff .small{font-size:15.5px;color:#b9b09a}.ff .ban{border:1px solid #c8102e;border-radius:8px;padding:12px 16px;margin:0 0 16px;color:#fff}@media (max-width:640px){.ff{font-size:17px}.ff .hero{grid-template-columns:1fr}.ff .bob{display:none}.ff .ln{grid-template-columns:1fr}.ff .pane{padding:18px 14px}}@media print{body.ff-print *{visibility:hidden !important}body.ff-print .ff .card.pr,body.ff-print .ff .card.pr *{visibility:visible !important}body.ff-print .ff .card.pr{position:absolute;left:0;top:0;max-width:none;width:100%;border-radius:0}}.ff .stand{border:1px solid rgba(214,178,94,.5);border-radius:8px;padding:16px 18px;margin:18px 0 0}.ff textarea,.ff input[type=number]{width:100%;background:#000;color:#fff;border:1px solid rgba(214,178,94,.6);border-radius:6px;font:17px/1.5 "Source Serif 4",Georgia,serif;padding:10px 12px}.ff input[type=number]{max-width:150px}.ff label.f{display:block;font-size:16px;margin:0 0 12px}.ff label.f span{display:block;color:#d9d4c7;margin:0 0 4px}.ff .calc{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:4px 18px}'+
'.ff .mine label{display:block;margin:0 0 14px}.ff .mine label b{display:block;margin:0 0 2px}.ff .mine label span{display:block;font-size:15.5px;color:#b9b09a;margin:0 0 5px}'+
'.ff .mine input[type=text]{width:100%;background:#000;color:#fff;border:1px solid rgba(214,178,94,.6);border-radius:6px;font:17px/1.5 "Source Serif 4",Georgia,serif;padding:10px 12px}'+
'.ff .card.pr{margin-top:6px}.ff .chk label{display:flex;gap:10px;align-items:flex-start;font-size:17px;color:#fff;margin:0 0 12px;cursor:pointer}.ff .chk input{width:22px;height:22px;flex:none;margin-top:3px;accent-color:#d6b25e}.ff .stand .tools{margin-top:8px}';
CSS+='.ff .ltr{background:#f5f1e8;color:#111;border-radius:6px;padding:20px 22px;margin:0 0 18px;font-family:Georgia,"Times New Roman",serif;max-width:680px;box-shadow:0 6px 24px rgba(0,0,0,.5)}.ff .ltr p{color:#111;font-size:16.5px;margin:0 0 10px;max-width:none}.ff .ltr .from{font-family:Arial,sans-serif;font-weight:700;font-size:15px;color:#111;letter-spacing:.02em}.ff .ltr .to{font-family:Arial,sans-serif;font-size:13.5px;color:#444}.ff .ltr .nb{font-style:italic;color:#7a1b1b}.ff .ltr .mk{font-family:Arial,sans-serif;font-size:12px;color:#666;margin:6px 0 0}.ff .lb label{display:block;margin:0 0 12px}.ff .lb label span{display:block;font-size:15.5px;color:#d9d4c7;margin:0 0 4px}.ff .lb input{width:100%;background:#000;color:#fff;border:1px solid rgba(214,178,94,.6);border-radius:6px;font:17px/1.5 Georgia,serif;padding:9px 12px}.ff .card table{width:100%}.ff .card td,.ff .card th{border:1px solid #000;color:#000;padding:10px 6px;font-size:13px}.ff .card th{font-family:Arial,sans-serif;letter-spacing:0;text-transform:none;color:#000}';
CSS+='.ff .steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:14px;margin:6px 0 18px}.ff .steps .box ul{margin:0;padding-left:20px}.ff .steps .box li{margin:0 0 8px;font-size:16.5px;line-height:1.5}.ff .rights li{margin:0 0 8px}.ff .calm{border-left:3px solid #d6b25e;padding:4px 0 4px 14px;color:#fff}';
var who=null,step='practice',quiz=null;
function shell(){
 var d='';WHO.forEach(function(S,i){d+='<button type="button" data-k="'+i+'" aria-pressed="false">'+esc(S.t)+'</button>'});
 var st='';STEPS.forEach(function(x){st+='<div class="box"><p class="lab">'+x[0]+'</p><ul>'+x[1]+'</ul></div>'});
 var pp='';PAPERS.forEach(function(x){pp+='<li>'+esc(x)+'</li>'});
 var tl='';TOOLS.forEach(function(g){tl+='<div class="box tools"><p class="lab">'+g[0]+'</p>';g[1].forEach(function(t){tl+='<a href="'+U+t[1]+'"><b>'+esc(t[0])+'</b><span>'+esc(t[2])+'</span></a>'});tl+='</div>'});
 m.innerHTML='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;600&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&display=swap"><style>'+CSS+'</style>'+
 '<div class="ff"><div class="w">'+
 '<div class="hero"><div><p class="lab">Help me now \u00b7 Global Sovereign University \u00b7 Free \u00b7 No account</p><h1>The First 48 Hours</h1>'+
 '<p class="q" style="margin-top:22px">\u201cSomeone I love has died, and I do not know what to do first.\u201d</p>'+
 '<p class="lede">You do not have to do everything today. You have to do a few things, in order.</p>'+
 '<p>In the first two days after a death, families are asked to make big decisions while they can hardly think. Some people take advantage of that. This page gives you the order of the first calls, the papers to find, your rights at the funeral home, and a <b>First Calls Card</b> to keep by the phone.</p></div></div>'+
 '<div class="ban" style="margin-top:22px"><b>If someone has just died at home and it was not expected, call 911.</b> If they were under hospice care, call the hospice nurse. If the grief feels too heavy to carry, you can call or text <b>988</b> any hour, free (Suicide and Crisis Lifeline, United States).</div>'+

 '<section id="ff-door"><p class="lab">Start here</p><h2>Where are you right now?</h2><p>Pick the one closest to your situation. You get a first move.</p><div class="door">'+d+'</div><div id="ff-hit"></div></section>'+

 '<section id="ff-read"><p class="lab">1 \u00b7 Read</p><h2>The first calls, in order</h2><p class="calm">One step at a time. If a step does not fit your family, skip it.</p><div class="steps">'+st+'</div>'+
 '<h3>Papers to find and keep in one folder</h3><ul>'+pp+'</ul></section>'+

 '<section id="ff-rights"><p class="lab">2 \u00b7 Know your rights</p><h2>At the funeral home</h2><p>A federal rule from the Federal Trade Commission, the Funeral Rule, protects you. In plain words:</p>'+
 '<ul class="rights"><li><b>Prices in writing.</b> When you visit, you get a General Price List to keep, with each item priced on its own. You can also ask for prices over the phone.</li><li><b>Only what you want.</b> You do not have to buy a package. Pick the goods and services you want, and pay only for those.</li><li><b>No routine embalming rule.</b> No state law requires embalming for every death. A funeral home must ask your permission before embalming for a fee.</li><li><b>Your own casket or urn.</b> You may buy it somewhere else. The funeral home cannot refuse it or charge you a fee for using it.</li><li><b>No casket for direct cremation.</b> A simple container is enough.</li><li><b>An itemized statement</b> of what you chose, with prices, before you pay.</li></ul>'+
 '<p class="small">Cemeteries without a funeral home on site, and casket or monument sellers, are not covered by the Funeral Rule. Ask them for prices in writing too.</p></section>'+

 '<section id="ff-bench"><p class="lab">3 \u00b7 Practice</p><h2>The Calm Bench</h2><p>Families hear many confident sentences in these two days. Some are true. Some are not. Some depend. Practice telling them apart now, on a calm day, so you are ready when it matters, for yourself or for someone you love.</p><div id="ff-pb"></div></section>'+

 '<section id="ff-today"><p class="lab">One a day</p><h2>Today\u2019s Question</h2><p>One sentence a day, the same for everybody. One try that counts.</p><div id="ff-td"></div></section>'+

 '<section id="ff-card"><p class="lab">4 \u00b7 Decide</p><h2>The First Calls Card</h2><p>Fill it in on a calm day and keep it by the phone or in the folder with your will. When the day comes, the card does the remembering.</p>'+
 '<div class="card pr" data-pr="card"><h3>THE FIRST CALLS CARD \u00b7 Keep by the phone</h3><p><b>First hour:</b> unexpected death at home: call 911. Under hospice: call the hospice nurse ____________. Then call one person to sit with me: ____________</p>'+
 '<p><b>First day:</b></p><ul><li>\u2610 Funeral home (call two or three for prices): ____________</li><li>\u2610 Close family: ____________</li><li>\u2610 Employer: ____________ \u00b7 Place of worship: ____________</li><li>\u2610 Children, pets, house, car, medicines looked after</li></ul>'+
 '<p><b>Second day:</b></p><ul><li>\u2610 Order several certified death certificates (number: ____ )</li><li>\u2610 Funeral home reports to Social Security (give them the Social Security number)</li><li>\u2610 Papers in one folder: will, insurance, bank, deed and titles, DD-214, bills</li></ul>'+
 '<p><b>Never on the first day:</b> pay a debt from my own money \u00b7 sign a funeral contract on the first visit \u00b7 put the birth date or home address in an obituary.</p><p><b>My rights at the funeral home:</b> a price list to keep \u00b7 buy only what I want \u00b7 no routine embalming law \u00b7 my own casket or urn is allowed \u00b7 an itemized statement before I pay.</p>'+
 '<p style="font-size:12px">Global Sovereign University \u00b7 globalsovereignuniversity.org/the-first-48-hours \u00b7 Free \u00b7 This card teaches; it is not legal advice.</p></div>'+
 '<div class="row"><button type="button" class="go" data-act="print" data-which="card">Print the First Calls Card</button></div></section>'+

 '<section id="ff-share"><p class="lab">5 \u00b7 Share</p><h2>How to help a friend in the first 48 hours</h2><p>Most people want to help and do not know how. This page gives them one plain job.</p>'+
 '<div class="card pr" data-pr="share"><h3>Helping someone in the first 48 hours after a death</h3><ol><li><b>Show up with food,</b> not questions. Leave it at the door if they need quiet.</li><li><b>Offer one job by name:</b> \u201cI will call the employer and the church,\u201d or \u201cI will pick up the children Thursday.\u201d</li><li><b>Go with them to the funeral home.</b> Hold the price list. Ask, \u201cMay we take this home and decide tomorrow?\u201d</li><li><b>Guard the phone.</b> If a caller asks for money for the person\u2019s bills, write down the name and number and say, \u201cPlease send it in writing.\u201d</li><li><b>Keep the folder:</b> will, insurance, bank papers, death certificates, in one place.</li><li><b>Come back in two weeks,</b> when the visitors have gone home.</li></ol><p style="font-size:12px">Global Sovereign University \u00b7 globalsovereignuniversity.org/the-first-48-hours \u00b7 Free</p></div>'+
 '<div class="row"><button type="button" class="go" data-act="print" data-which="share">Print the helper guide</button></div></section>'+

 '<section id="ff-tools"><p class="lab">Keep going at GSU</p><h2>Other free doors</h2><div class="grid2">'+tl+'</div></section>'+

 '<section id="ff-why"><p class="lab">6 \u00b7 Where this comes from</p><h2>Borrowed, and said so</h2>'+
 '<p><b>Your rights at the funeral home</b> come from the Federal Trade Commission\u2019s Funeral Rule, explained for families at consumer.ftc.gov. The FTC also explains that family members usually do not have to pay a relative\u2019s debts from their own money, with exceptions such as cosigners and some spouses.</p>'+
 '<p><b>Reporting the death:</b> the Social Security Administration (ssa.gov) says funeral homes generally report the death for you; if no funeral home is involved, you call Social Security.</p>'+
 '<p><b>The order of the first calls</b> is the hospice nurse\u2019s and the chaplain\u2019s habit: first the person, then the house, then the paper.</p>'+
 '<p class="small">This page teaches; it is not legal advice. Laws differ by state. For an estate with property or debts, a probate court clerk or a legal aid office can explain the next steps. Your answers stay only on this device.</p></section>'+
 '</div></div>';
}
function openWho(i){who=WHO[i];touch();$$('#ff-door .door button').forEach(function(b,j){b.setAttribute('aria-pressed',j===i?'true':'false')});
 $('#ff-hit').innerHTML='<div class="stand"><p class="lab">Your first move</p><p style="color:#fff">'+esc(who.n)+'</p><p><a href="'+who.go+'" data-jump="'+who.go+'">Take me there \u2192</a></p></div>'}
var LV={g:'GOOD',b:'BETTER',x:'BEST \u00b7 Endless'};
function bench(){
 var p=$('#ff-pb'),h='';
 if(quiz){var q=quiz.q;h='<p class="lab">'+LV[quiz.lv]+(quiz.lv==='x'?' \u00b7 run of '+quiz.run:' \u00b7 '+(quiz.i+1)+' of '+quiz.n)+'</p><p class="qq">'+esc(q[0])+'</p>';
  if(quiz.lv==='g'&&quiz.pick<0)h+='<p class="hint">Hint: ask yourself, is this a rule, or is it pressure?</p>';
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
 $('#ff-td').innerHTML=h;
}
function printOne(w){
 var c=$('.card.pr[data-pr="'+w+'"]');if(!c)return;
 var f=document.createElement('iframe');f.setAttribute('aria-hidden','true');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(f);
 var dd=f.contentWindow.document;dd.open();dd.write('<!doctype html><html><head><meta charset="utf-8"><title>The First 48 Hours - Global Sovereign University</title><style>@page{margin:.5in}body{font-family:Arial,Helvetica,sans-serif;color:#000;font-size:12.5pt;line-height:1.4;margin:0}h3{font-size:16pt;margin:0 0 8px}p{margin:0 0 8px}ul,ol{margin:0 0 8px;padding-left:22px}li{margin:0 0 5px}.card{border:2px dashed #000;padding:16px 18px}</style></head><body><div class="card">'+c.innerHTML+'</div></body></html>');dd.close();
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
var H=location.hash;if(/today/.test(H))go('#ff-today',300);else if(/card/.test(H))go('#ff-card',300);else if(/rights/.test(H))go('#ff-rights',300);else if(/share/.test(H))go('#ff-share',300);
})();
