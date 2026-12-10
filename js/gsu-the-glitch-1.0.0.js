/* GSU THE GLITCH v1.0.0 \u00b7 Dec 10 2026 \u00b7 Global Sovereign University \u00b7 page /the-glitch
   The Help Me Now hub for "I am locked out of my email, my bank, or a government account, and I do not know how to get back in."
   From the Chancellor's list "New Help Me Now topics" (Dec 10 2026): safe account recovery and simple offline backup habits that
   need no technical background. Takeaway: the Offline Recovery Card. Links to Computer Literacy Unlocked for depth.
   FRONT DOOR: five situations. READ: five moves. KNOW YOUR RIGHTS (safety rules). PRACTICE: the Glitch Bench on the Trifurcation
   Road (GOOD/BETTER/BEST endless with the Ouroboros). TODAY'S QUESTION. DECIDE: the Offline Recovery Card (prints; it never holds
   passwords). Checked Dec 10 2026 on consumer.ftc.gov (recovering hacked email and social accounts; two-factor; IdentityTheft.gov).
   localStorage gsu-gl-v1. Hash: #today, #card, #rights. Mount: <div id="gsu-gl-mount"></div>. */
(function(){
'use strict';
var U='https://www.globalsovereignuniversity.org/';
var OURO='https://cdn.prod.website-files.com/690a4028667a2e2c27b665d0/6afcd946ea95d46e48cda92c_gsu-ouroboros-144.webp';
var m=document.getElementById('gsu-gl-mount');
if(!m){m=document.createElement('div');m.id='gsu-gl-mount';(document.currentScript&&document.currentScript.parentNode||document.body).appendChild(m)}
if(m.getAttribute('data-on'))return;m.setAttribute('data-on','1');
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function $(s,r){return (r||m).querySelector(s)}
function $$(s,r){return [].slice.call((r||m).querySelectorAll(s))}
var ST={pass:0,done:0,best:0,today:{d:'',ok:null,streak:0,last:''}};
try{var raw=localStorage.getItem('gsu-gl-v1');if(raw){var o=JSON.parse(raw);for(var k in o)ST[k]=o[k]}}catch(e){}
function save(){try{localStorage.setItem('gsu-gl-v1',JSON.stringify(ST))}catch(e){}}
var used=0;function touch(){used++;if(used===3&&typeof window.GSU_TOOL_USED==='function'){try{window.GSU_TOOL_USED('The Glitch')}catch(e){}}}

var WHO=[
{t:'I forgot my password',n:'Go to the real sign-in page by typing the address yourself (or using the official app), and choose \u201cForgot password.\u201d The reset goes to your recovery email or phone. Never use a link from a text or email you did not ask for.',go:'#gl-read'},
{t:'Someone hacked my email or social media',n:'Use the company\u2019s official recovery page to get back in. Then change the password, turn on two-step sign-in, check the recovery email and phone, and tell your contacts not to trust messages from \u201cyou.\u201d',go:'#gl-rights'},
{t:'My bank or a government account locked me out',n:'Call the number printed on your card, statement, or the agency\u2019s own website, never a number from a pop-up or a text. Have your ID ready. Locking you out after wrong tries is usually a safety feature, not a punishment.',go:'#gl-rights'},
{t:'I got a new phone and lost my codes',n:'Look for the backup codes you saved when you set up two-step sign-in. If you have none, use the account\u2019s official recovery steps; it can take days. Then print the Recovery Card so next time is easy.',go:'#gl-card'},
{t:'A pop-up says my computer is infected and to call a number',n:'Do not call. That is a tech-support scam. Close the browser (on most computers, hold the power button if it will not close). No real company puts a phone number in a warning pop-up.',go:'#gl-bench'}
];
var MOVES=[
['1 \u00b7 Stop','Do not click links in a text or email that says your account is locked. Do not call numbers from pop-ups. Scammers make lockouts look urgent.'],
['2 \u00b7 Go direct','Type the website yourself, use the official app, or call the number printed on your card or statement. That is the only safe door.'],
['3 \u00b7 Recover','Use \u201cForgot password\u201d or the account\u2019s recovery page. The code goes to your recovery email or phone. Never read a code to anyone who calls you.'],
['4 \u00b7 Lock it','New password, two-step sign-in on, recovery email and phone checked, strange sign-ins logged out.'],
['5 \u00b7 Write it down, offline','Print the Recovery Card: which email recovers which account, where your backup codes are kept, your phone carrier\u2019s support number. Never write passwords on it.']
];
var BANK=[
['A text says: \u201cYour bank account is locked. Tap this link to unlock it.\u201d',1,'Not safe. Do not tap. Open your bank\u2019s app or call the number on your card.'],
['Someone from \u201csupport\u201d calls and asks you to read them the code just sent to your phone.',1,'Never. That code is the key to your account. Real support never asks for it.'],
['You turn on two-step sign-in for your email.',0,'True, and wise. A thief with your password still cannot get in without the second step.'],
['You use the same password for your email and your bank.',1,'Not wise. If one leaks, both are open. Your email deserves its own strong password.'],
['You print your backup codes and keep them with your important papers at home.',0,'True. Paper cannot be hacked. Keep them somewhere safe, not in your wallet.'],
['A pop-up says: \u201cVirus detected! Call Microsoft now at this number.\u201d',1,'Not true. That is a tech-support scam. Close the browser; do not call.'],
['You are locked out after too many wrong tries. You wait and then use \u201cForgot password.\u201d',0,'True. Lockouts after wrong tries protect you. Wait, then reset through the official page.'],
['A free app promises to \u201crecover any account\u201d if you sign in with your password.',1,'Not safe. Never give your password to a third-party app. Use the account\u2019s own recovery page.'],
['You write your passwords on a sticky note on the computer screen.',1,'Not wise. Anyone who visits can read it. A notebook kept in a drawer at home is safer; a password manager is safer still.'],
['Your friends get strange messages from your account. You tell them not to trust messages from you for now.',0,'True. Warn your contacts, then recover and secure the account.'],
['After you get back in, you check the recovery email and phone number on the account.',0,'True. Hackers often change them so they can get back in later.'],
['Your email was hacked, and the hacker also had your bank details.',2,'It depends on what they saw. Change passwords, call your bank, and if your personal information was stolen, report it at IdentityTheft.gov for a recovery plan.'],
['The government website asks you to verify your identity with a photo of your ID.',2,'It depends. Only do this on the agency\u2019s real website you typed in yourself, never through a link sent to you.'],
['You use public Wi-Fi at a coffee shop to log into your bank.',2,'It depends. Public Wi-Fi is usually not secure. Use your phone\u2019s data or wait until you are home.'],
['You keep the recovery phone number on your accounts up to date when you change phones.',0,'True. An old number can lock you out for good.'],
['A caller says your account will be closed in one hour unless you buy gift cards.',1,'Not true. That is a scam. No real company asks for gift cards.'],
['You sign out of accounts on a library or shared computer.',0,'True. Always sign out, and never let the browser save your password there.'],
['A message from \u201cyour bank\u201d has your name and the last four digits of your card. That proves it is real.',1,'Not true. Scammers often have bits of real information. Go direct anyway.'],
['You set up a password manager or a paper password book kept at home.',0,'True. Either beats reusing one password everywhere.'],
['You approve a sign-in alert on your phone that you did not start, just to make the alerts stop.',1,'Never. That lets the thief in. Deny it, then change your password.']
];
var ANS=['True','Not true','It depends: go direct and check'];
function rng(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
var order=[],pos=0;function draw(){if(!order.length||pos>=order.length){order=BANK.map(function(_,i){return i});var R=rng(Math.floor(Math.random()*2147483000));for(var i=order.length-1;i>0;i--){var j=Math.floor(R()*(i+1)),t=order[i];order[i]=order[j];order[j]=t}pos=0}return BANK[order[pos++]]}
var TOOLS=[
['Learn more',[['Computer Literacy Unlocked','computer-literacy-class','Learn the computer from the start'],['Solid Ground','solid-ground','When technology moves too fast'],['Ask GENO','free-tutor','Ask how, in your own language']]],
['Scams and money',[['The Hang-Up','the-hang-up','When a \u201csupport\u201d caller wants money'],['The Dispute Bench','the-dispute-bench','When a thief charged your card'],['The Official Envelope','the-official-envelope','When a scary letter arrives']]]
];
var CSS='.gl{background:#000;color:#d9d4c7;font-family:"Source Serif 4",Georgia,"Times New Roman",serif;font-size:18px;line-height:1.6;padding:40px max(16px,env(safe-area-inset-left,0px)) 56px max(16px,env(safe-area-inset-right,0px))}.gl *{box-sizing:border-box}.gl .w{max-width:1000px;margin:0 auto}.gl h1,.gl h2,.gl h3,.gl .lab,.gl button,.gl .tab{font-family:Oswald,"Arial Narrow",Arial,sans-serif}.gl .lab{font-size:13px;letter-spacing:.16em;text-transform:uppercase;color:#d6b25e;margin:0 0 10px}.gl h1{font-size:clamp(50px,10vw,108px);line-height:.95;font-weight:600;color:#f2d27a;margin:0}.gl h2{font-size:clamp(26px,4vw,38px);line-height:1.12;font-weight:600;color:#fff;margin:0 0 12px}.gl h3{font-size:21px;font-weight:600;color:#fff;margin:0 0 8px}.gl p{margin:0 0 14px;max-width:66ch}.gl b{color:#fff}.gl a{color:#f2d27a}.gl .q{font-family:Oswald,"Arial Narrow",Arial,sans-serif;font-size:clamp(24px,3.6vw,34px);color:#f2d27a;margin:0 0 8px;line-height:1.2}.gl .lede{font-size:clamp(20px,2.6vw,24px);line-height:1.45;color:#fff;max-width:42ch;margin-top:18px}.gl .hero{display:block}.gl section{padding:44px 0 0;margin-top:44px;border-top:1px solid rgba(214,178,94,.32)}.gl .door{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:10px;margin-top:18px}.gl button{cursor:pointer;font-size:16px;letter-spacing:.03em;border-radius:6px}.gl .door button,.gl .opt{background:#000;color:#fff;border:1px solid rgba(214,178,94,.5);padding:14px 14px;text-align:left;font-size:17px;line-height:1.3}.gl .door button:hover,.gl .opt:hover{border-color:#f2d27a;color:#f2d27a}.gl .door button[aria-pressed="true"]{background:#d6b25e;color:#000;border-color:#d6b25e}.gl .go{background:#d6b25e;color:#000;border:1px solid #d6b25e;padding:11px 18px;font-weight:600}.gl .go:hover{background:#f2d27a}.gl .ghost{background:#000;color:#f2d27a;border:1px solid rgba(214,178,94,.6);padding:10px 16px}.gl .ghost:hover{border-color:#f2d27a}.gl .red{background:#c8102e;color:#fff;border:1px solid #c8102e;padding:11px 18px;font-weight:600}.gl .row{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}.gl .tabs{display:flex;flex-wrap:wrap;gap:6px;margin:22px 0 0}.gl .tab{background:#000;color:#d9d4c7;border:1px solid rgba(214,178,94,.4);border-bottom:0;border-radius:6px 6px 0 0;padding:9px 16px;font-size:15px;letter-spacing:.1em;text-transform:uppercase}.gl .tab[aria-selected="true"]{background:#d6b25e;color:#000;border-color:#d6b25e;font-weight:600}.gl .pane{border:1px solid rgba(214,178,94,.5);border-radius:0 8px 8px 8px;padding:22px 20px;background:#000}.gl .claim{border-left:4px solid #d6b25e;padding:4px 0 4px 16px;margin:0 0 18px}.gl .claim .hd{font-size:clamp(21px,3vw,27px);line-height:1.3;color:#fff;margin:0 0 6px}.gl .claim .mk{font-size:13px;color:#b9b09a;font-family:Arial,sans-serif;letter-spacing:.04em}.gl .ln{display:grid;grid-template-columns:150px minmax(0,1fr);gap:4px 16px;padding:10px 0;border-top:1px solid rgba(214,178,94,.2)}.gl .ln .k{font-family:Oswald,Arial,sans-serif;font-size:14px;letter-spacing:.12em;text-transform:uppercase;color:#d6b25e;padding-top:3px}.gl .ln .n{display:block;font-size:15.5px;color:#b9b09a;margin-top:3px}.gl .side{border:1px dashed rgba(214,178,94,.6);border-radius:8px;padding:14px 16px;margin:14px 0}.gl .qq{font-size:20px;color:#fff;margin:18px 0 10px}.gl .opts{display:grid;gap:8px;max-width:640px}.gl .opt.ok{border-color:#3fae6a;color:#9fe0b6}.gl .opt.no{border-color:#c8102e;color:#f3a3ae}.gl .opt[disabled]{cursor:default}.gl .fb{border-left:3px solid #d6b25e;padding:6px 0 6px 14px;margin:12px 0;color:#fff;max-width:640px}.gl .hint{font-size:15.5px;color:#b9b09a;font-style:italic}.gl .sure button{background:#000;color:#fff;border:1px solid rgba(214,178,94,.5);padding:9px 14px}.gl .sure button[aria-pressed="true"]{background:#d6b25e;color:#000}.gl table{border-collapse:collapse;margin:10px 0;font-size:16.5px}.gl td,.gl th{border:1px solid rgba(214,178,94,.35);padding:7px 12px;text-align:left}.gl th{font-family:Oswald,Arial,sans-serif;font-weight:400;letter-spacing:.08em;color:#d6b25e;text-transform:uppercase;font-size:14px}.gl .road{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:12px 0}.gl .road button{background:#000;color:#fff;border:1px solid rgba(214,178,94,.5);padding:14px;text-align:left}.gl .road button b{display:block;font-size:20px;color:#f2d27a;letter-spacing:.08em}.gl .road button span{font-family:"Source Serif 4",Georgia,serif;font-size:15.5px;color:#d9d4c7;letter-spacing:0}.gl .ouro{display:flex;gap:14px;align-items:center}.gl .ouro img{width:64px;height:64px;flex:none}.gl .grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;margin-top:16px}.gl .box{border:1px solid rgba(214,178,94,.4);border-radius:8px;padding:18px}.gl .box p{font-size:16.5px}.gl .eg{color:#fff;font-style:italic}.gl .card{background:#fff;color:#000;border-radius:8px;padding:22px 24px;max-width:560px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5}.gl .card h3{color:#000;font-family:Arial,Helvetica,sans-serif;font-size:22px;margin:0 0 10px}.gl .card li{margin:0 0 8px}.gl .card p{color:#000}.gl .card b{color:#000}.gl .card ol,.gl .card ul{padding-left:22px;margin:0 0 10px}.gl .tools a{display:block;padding:8px 0;border-top:1px solid rgba(214,178,94,.2);text-decoration:none}.gl .tools a b{color:#f2d27a}.gl .tools a span{display:block;font-size:15.5px;color:#d9d4c7}.gl .small{font-size:15.5px;color:#b9b09a}.gl .ban{border:1px solid #c8102e;border-radius:8px;padding:12px 16px;margin:0 0 16px;color:#fff}@media (max-width:640px){.gl{font-size:17px}.gl .hero{grid-template-columns:1fr}.gl .bob{display:none}.gl .ln{grid-template-columns:1fr}.gl .pane{padding:18px 14px}}@media print{body.gl-print *{visibility:hidden !important}body.gl-print .gl .card.pr,body.gl-print .gl .card.pr *{visibility:visible !important}body.gl-print .gl .card.pr{position:absolute;left:0;top:0;max-width:none;width:100%;border-radius:0}}.gl .stand{border:1px solid rgba(214,178,94,.5);border-radius:8px;padding:16px 18px;margin:18px 0 0}.gl textarea,.gl input[type=number]{width:100%;background:#000;color:#fff;border:1px solid rgba(214,178,94,.6);border-radius:6px;font:17px/1.5 "Source Serif 4",Georgia,serif;padding:10px 12px}.gl input[type=number]{max-width:150px}.gl label.f{display:block;font-size:16px;margin:0 0 12px}.gl label.f span{display:block;color:#d9d4c7;margin:0 0 4px}.gl .calc{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:4px 18px}'+
'.gl .mine label{display:block;margin:0 0 14px}.gl .mine label b{display:block;margin:0 0 2px}.gl .mine label span{display:block;font-size:15.5px;color:#b9b09a;margin:0 0 5px}'+
'.gl .mine input[type=text]{width:100%;background:#000;color:#fff;border:1px solid rgba(214,178,94,.6);border-radius:6px;font:17px/1.5 "Source Serif 4",Georgia,serif;padding:10px 12px}'+
'.gl .card.pr{margin-top:6px}.gl .chk label{display:flex;gap:10px;align-items:flex-start;font-size:17px;color:#fff;margin:0 0 12px;cursor:pointer}.gl .chk input{width:22px;height:22px;flex:none;margin-top:3px;accent-color:#d6b25e}.gl .stand .tools{margin-top:8px}';
CSS+='.gl .ltr{background:#f5f1e8;color:#111;border-radius:6px;padding:20px 22px;margin:0 0 18px;font-family:Georgia,"Times New Roman",serif;max-width:680px;box-shadow:0 6px 24px rgba(0,0,0,.5)}.gl .ltr p{color:#111;font-size:16.5px;margin:0 0 10px;max-width:none}.gl .ltr .from{font-family:Arial,sans-serif;font-weight:700;font-size:15px;color:#111;letter-spacing:.02em}.gl .ltr .to{font-family:Arial,sans-serif;font-size:13.5px;color:#444}.gl .ltr .nb{font-style:italic;color:#7a1b1b}.gl .ltr .mk{font-family:Arial,sans-serif;font-size:12px;color:#666;margin:6px 0 0}.gl .lb label{display:block;margin:0 0 12px}.gl .lb label span{display:block;font-size:15.5px;color:#d9d4c7;margin:0 0 4px}.gl .lb input{width:100%;background:#000;color:#fff;border:1px solid rgba(214,178,94,.6);border-radius:6px;font:17px/1.5 Georgia,serif;padding:9px 12px}.gl .card table{width:100%}.gl .card td,.gl .card th{border:1px solid #000;color:#000;padding:10px 6px;font-size:13px}.gl .card th{font-family:Arial,sans-serif;letter-spacing:0;text-transform:none;color:#000}';
CSS+='.gl .steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:14px;margin:6px 0 18px}.gl .steps .box p{margin:0;font-size:16.5px;line-height:1.5}.gl .rights li{margin:0 0 8px}.gl .calm{border-left:3px solid #d6b25e;padding:4px 0 4px 14px;color:#fff}';
var who=null,quiz=null;
function shell(){
 var d='';WHO.forEach(function(S,i){d+='<button type="button" data-k="'+i+'" aria-pressed="false">'+esc(S.t)+'</button>'});
 var st='';MOVES.forEach(function(x){st+='<div class="box"><p class="lab">'+x[0]+'</p><p>'+esc(x[1])+'</p></div>'});
 var tl='';TOOLS.forEach(function(g){tl+='<div class="box tools"><p class="lab">'+g[0]+'</p>';g[1].forEach(function(t){tl+='<a href="'+U+t[1]+'"><b>'+esc(t[0])+'</b><span>'+esc(t[2])+'</span></a>'});tl+='</div>'});
 var rows='';['Email (the master key)','Bank','Phone carrier','Social Security / government','Health portal','Other'].forEach(function(r){rows+='<tr><td>'+r+'</td><td>&nbsp;</td><td></td><td></td></tr>'});
 m.innerHTML='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;600&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&display=swap"><style>'+CSS+'</style>'+
 '<div class="gl"><div class="w">'+
 '<div class="hero"><div><p class="lab">Help me now \u00b7 Global Sovereign University \u00b7 Free \u00b7 No account</p><h1>The Glitch</h1>'+
 '<p class="q" style="margin-top:22px">\u201cI am locked out of my email, my bank, or a government account, and I do not know how to get back in.\u201d</p>'+
 '<p class="lede">You do not need to be good with computers. You need five safe moves and one card on paper.</p>'+
 '<p>Lockouts are where scammers wait. Here you learn the one safe door back into any account, practice telling real messages from fake ones, and print the <b>Offline Recovery Card</b> so the next lockout takes minutes, not weeks.</p></div></div>'+

 '<section id="gl-door"><p class="lab">Start here</p><h2>What happened?</h2><p>Pick the one closest to your situation. You get a first move.</p><div class="door">'+d+'</div><div id="gl-hit"></div></section>'+

 '<section id="gl-read"><p class="lab">1 \u00b7 Read</p><h2>Five safe moves back in</h2><p class="calm">Stop, Go direct, Recover, Lock it, Write it down offline.</p><div class="steps">'+st+'</div></section>'+

 '<section id="gl-rights"><p class="lab">2 \u00b7 Know the rules</p><h2>The rules that keep you safe</h2>'+
 '<ul class="rights"><li><b>The only safe door is the one you open.</b> Type the website yourself, use the official app, or call the number printed on your card or statement.</li><li><b>Codes are keys.</b> Never read a code from a text or app to anyone who contacts you, whoever they say they are.</li><li><b>Two-step sign-in.</b> Turn it on for email and money accounts. A thief with your password still cannot get in without the second step. Save the backup codes on paper at home.</li><li><b>Your email is the master key.</b> Most other accounts reset through it. Give it its own strong password.</li><li><b>Hacked?</b> Recover the account through the company\u2019s official page, change the password, check the recovery email and phone, and warn your contacts. If your personal information was stolen, report it at IdentityTheft.gov for a personal recovery plan.</li><li><b>Pop-ups with phone numbers are scams.</b> Real companies do not put a number in a virus warning.</li></ul>'+
 '<p class="small">This page teaches safe habits; it is not technical support for any company. GSU will never ask for your password or codes.</p></section>'+

 '<section id="gl-bench"><p class="lab">3 \u00b7 Practice</p><h2>The Glitch Bench</h2><p>Texts, pop-ups and callers all sound official. Some messages are real. Many are not. Practice now, before the lockout.</p><div id="gl-pb"></div></section>'+

 '<section id="gl-today"><p class="lab">One a day</p><h2>Today\u2019s Glitch Question</h2><p>One sentence a day, the same for everybody. One try that counts.</p><div id="gl-td"></div></section>'+

 '<section id="gl-card"><p class="lab">4 \u00b7 Decide</p><h2>The Offline Recovery Card</h2><p>Fill it in by hand, at home, and keep it with your important papers. It never holds passwords. It tells you which door to use when you are locked out.</p>'+
 '<div class="card pr" data-pr="card"><h3>OFFLINE RECOVERY CARD \u00b7 Keep with your important papers \u00b7 NO PASSWORDS</h3>'+
 '<p><b>Five safe moves:</b> 1 STOP: no links from texts, no numbers from pop-ups. 2 GO DIRECT: type the site, use the app, or call the number on my card. 3 RECOVER: \u201cForgot password\u201d; never read a code to anyone. 4 LOCK IT: new password, two-step on, check recovery email and phone. 5 WRITE IT DOWN here.</p>'+
 '<table><tr><th>Account</th><th>Signs in with (email or user name)</th><th>Recovers through (email or phone)</th><th>Backup codes kept where</th></tr>'+rows+'</table>'+
 '<p><b>Phone carrier support number:</b> ____________ \u00b7 <b>Carrier account PIN kept where:</b> ____________</p>'+
 '<p><b>A person I trust to help:</b> ____________ \u00b7 <b>If my identity is stolen:</b> IdentityTheft.gov</p>'+
 '<p style="font-size:12px">Global Sovereign University \u00b7 globalsovereignuniversity.org/the-glitch \u00b7 Free \u00b7 Never write passwords on this card.</p></div>'+
 '<div class="row"><button type="button" class="go" data-act="print" data-which="card">Print the Recovery Card</button></div></section>'+

 '<section id="gl-tools"><p class="lab">Keep going at GSU</p><h2>Other free doors</h2><div class="grid2">'+tl+'</div></section>'+

 '<section id="gl-why"><p class="lab">5 \u00b7 Where this comes from</p><h2>Borrowed, and said so</h2>'+
 '<p><b>Recovering hacked accounts and two-step sign-in:</b> the Federal Trade Commission\u2019s consumer advice, including IdentityTheft.gov for stolen personal information.</p>'+
 '<p><b>The Offline Recovery Card</b> is a radioman\u2019s habit: when the network goes down, the paper log still works.</p>'+
 '<p class="small">This page teaches; it is not technical support for any company. Your answers stay only on this device.</p></section>'+
 '</div></div>';
}
function openWho(i){who=WHO[i];touch();$$('#gl-door .door button').forEach(function(b,j){b.setAttribute('aria-pressed',j===i?'true':'false')});
 $('#gl-hit').innerHTML='<div class="stand"><p class="lab">Your first move</p><p style="color:#fff">'+esc(who.n)+'</p><p><a href="'+who.go+'" data-jump="'+who.go+'">Take me there \u2192</a></p></div>'}
var LV={g:'GOOD',b:'BETTER',x:'BEST \u00b7 Endless'};
function bench(){
 var p=$('#gl-pb'),h='';
 if(quiz){var q=quiz.q;h='<p class="lab">'+LV[quiz.lv]+(quiz.lv==='x'?' \u00b7 run of '+quiz.run:' \u00b7 '+(quiz.i+1)+' of '+quiz.n)+'</p><p class="qq">'+esc(q[0])+'</p>';
  if(quiz.lv==='g'&&quiz.pick<0)h+='<p class="hint">Hint: ask yourself, did I open this door, or did someone open it for me?</p>';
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
 $('#gl-td').innerHTML=h;
}
function printOne(w){
 var c=$('.card.pr[data-pr="'+w+'"]');if(!c)return;
 var f=document.createElement('iframe');f.setAttribute('aria-hidden','true');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(f);
 var dd=f.contentWindow.document;dd.open();dd.write('<!doctype html><html><head><meta charset="utf-8"><title>The Glitch - Global Sovereign University</title><style>@page{margin:.5in}body{font-family:Arial,Helvetica,sans-serif;color:#000;font-size:12.5pt;line-height:1.4;margin:0}h3{font-size:16pt;margin:0 0 8px}p{margin:0 0 8px}ul,ol{margin:0 0 8px;padding-left:22px}li{margin:0 0 5px}.card{border:2px dashed #000;padding:16px 18px}</style></head><body><div class="card">'+c.innerHTML+'</div></body></html>');dd.close();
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
var H=location.hash;if(/today/.test(H))go('#gl-today',300);else if(/card/.test(H))go('#gl-card',300);else if(/rights/.test(H))go('#gl-rights',300);else if(/share/.test(H))go('#gl-share',300);
})();
