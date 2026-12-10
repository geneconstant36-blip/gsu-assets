/* GSU THE METER BENCH v1.0.0 (Dec 10 2026, the AEO chat). Pre-approved by the Chancellor 2:21 pm ("Any other phrases with such traffic worthy of addressing, I preapprove").
   Lives on /residential-electrical-class under the hero. Answers the searches that reach the electrical ads and were never answered on the page:
   "how to use a multimeter" (399 impressions, 23 clicks alone; 2,335 impressions across the family Sep 11 - Dec 9 2026), "how to read a multimeter",
   "how to check voltage with multimeter", "how to test continuity", "how to test an outlet with a multimeter", "multimeter settings", and the GFCI family
   ("gfci outlet won't reset", "how to reset a gfci outlet", "what is a gfci outlet", about 250 impressions).
   PARTS: THE METER (a working picture of a digital multimeter: turn the dial, place the red lead, pick a job, read the screen; wrong settings show the
   STOP the meter would need, not a number); the four settings and the outlet trio in plain words; THE GFCI in plain words; THE METER BENCH on the
   Trifurcation Road (GOOD five screen-readings with hints, BETTER five job questions pass at four, BEST endless with the Ouroboros, three misses end a run);
   THE METER CARD (prints from a clean frame, one page); KEEP GOING (Lesson 7 Reading a circuit with a multimeter, Lesson 4, Lesson 6, Lesson 10, the book, the exam).
   FACTS (checked Dec 10 2026): Fluke, how to measure AC voltage / how to use a multimeter (black lead in COM, red in V-ohm, never the A jack for volts;
   connect black first and remove red first; AC has no polarity; autorange; continuity beeps when the path is closed; a CAT III meter is right for a home);
   Fluke: point-of-use AC voltage normally within -10% / +5% of nominal; CPSC GFCI fact sheet (test after installation, at least once a month, after a power
   failure: plug in a lamp, press TEST, the lamp goes out and RESET pops; if it does not trip or reset, replace it; the NEC says where GFCIs are required);
   eLCOSH / Fluke: a GFCI trips at about 5 mA (4 to 6 mA), far below the current a breaker needs. Every live-circuit line on this page says: dry hands,
   a meter rated for the job, never touch the tips, prove the meter on a known live source first. Wiring work follows local code and a licensed electrician.
   Nothing typed is sent anywhere. localStorage: gsu-mb-v1 (best run only). Reports use once per visit as 'meter-bench' (rule 12).
   Mount: <div id="gsu-mb-mount"></div>. Rollback: delete the embed that loads this file. Pure ASCII. */
(function(){
'use strict';
var OURO='https://cdn.prod.website-files.com/690a4028667a2e2c27b665d0/6afcd946ea95d46e48cda92c_gsu-ouroboros-144.webp';
var m=document.getElementById('gsu-mb-mount');
if(!m){m=document.createElement('div');m.id='gsu-mb-mount';(document.currentScript&&document.currentScript.parentNode||document.body).appendChild(m)}
if(m.getAttribute('data-on'))return;m.setAttribute('data-on','1');
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function $(s,r){return (r||m).querySelector(s)}
function $$(s,r){return [].slice.call((r||m).querySelectorAll(s))}
var ST={best:0,runs:0,pass:0};
try{var raw=localStorage.getItem('gsu-mb-v1');if(raw){var o=JSON.parse(raw);for(var k in o)ST[k]=o[k]}}catch(e){}
function save(){try{localStorage.setItem('gsu-mb-v1',JSON.stringify(ST))}catch(e){}}
var usedSent=false;function touch(){if(usedSent)return;usedSent=true;try{window.dispatchEvent(new CustomEvent('gsu:tool-used',{detail:{tool:'meter-bench'}}))}catch(e){}}

/* ---- the dial ---- */
var DIAL=[
 {k:'off',l:'OFF',s:'',d:'Off. Turn the dial here when you are done.'},
 {k:'vac',l:'V~',s:'AC volts',d:'AC volts: what comes out of the wall. Outlets, switches, light fixtures, the panel. The wavy line means alternating current.'},
 {k:'vdc',l:'V=',s:'DC volts',d:'DC volts: batteries, car electrics, chargers, doorbell transformers on the low side. The straight line with dashes means direct current.'},
 {k:'ohm',l:'\u03a9',s:'Ohms',d:'Resistance in ohms. Power OFF first, always. A heating element, a fuse, a long cord: the number tells you how hard the path fights the current.'},
 {k:'cont',l:'\u2022)))',s:'Continuity',d:'Continuity: a beep when the path is unbroken. Power OFF first, always. Fuses, cords, switches, a wire from end to end.'},
 {k:'amp',l:'A',s:'Amps',d:'Current in amps, measured IN LINE with the load, never across it. Across an outlet on A is a dead short through the meter. Most home jobs never need this setting.'}
];
var JOBS=[
 {k:'aa',t:'A fresh AA battery',ac:false,v:1.58,r:null,hot:false,note:'Red tip on the + end, black tip on the - end. A fresh cell reads about 1.5 to 1.6 volts; under 1.2 it is spent.'},
 {k:'nine',t:'A 9-volt battery',ac:false,v:9.4,r:null,hot:false,note:'Red tip on +, black on -. New reads above 9; swap it out near 7. If you put the leads on backwards you see a minus sign, not a spark.'},
 {k:'car',t:'A car battery, engine off',ac:false,v:12.6,r:null,hot:false,note:'12.6 volts is a full battery at rest; 12.2 is about half; under 12 needs a charge. Red on the + post, black on the - post.'},
 {k:'hn',t:'Wall outlet: hot to neutral',ac:true,v:121,r:null,hot:true,note:'Black tip in the long slot (neutral) first, red tip in the short slot (hot). About 120 volts is right; Fluke calls 108 to 126 normal at the outlet.'},
 {k:'hg',t:'Wall outlet: hot to ground',ac:true,v:121,r:null,hot:true,note:'Black in the round hole (ground), red in the short slot. The same 120 says the ground path is there. Near 0 here with 120 hot-to-neutral means an open ground.'},
 {k:'ng',t:'Wall outlet: neutral to ground',ac:true,v:0.4,r:null,hot:true,note:'Black in the round hole, red in the long slot. Close to zero is right. 120 here means the slots are wired backwards (reversed polarity).'},
 {k:'fuse',t:'A good fuse, out of the circuit',ac:false,v:0,r:0.3,hot:false,cont:true,note:'One tip on each end cap. A good fuse beeps and reads a fraction of an ohm. A blown fuse stays silent and shows OL.'},
 {k:'blown',t:'A blown fuse',ac:false,v:0,r:null,hot:false,cont:false,note:'No beep, OL on the screen: the wire inside is gone. OL means over limit: the path is open.'},
 {k:'cord',t:'An extension cord, unplugged',ac:false,v:0,r:0.6,hot:false,cont:true,note:'One tip on a prong, the other in the matching hole at the far end. Beep and a low number: that conductor is whole. Do all three.'},
 {k:'sw',t:'A light switch, power off, in the ON position',ac:false,v:0,r:0.1,hot:false,cont:true,note:'Tips on the two brass screws. ON should beep (closed); OFF should go silent and show OL (open). A switch that beeps both ways is welded shut.'},
 {k:'elem',t:'A water heater element, power off',ac:false,v:0,r:12.8,hot:false,cont:true,note:'Tips on the two terminals. A 4,500-watt, 240-volt element reads about 13 ohms. OL means it is burned open. Power off at the breaker, proven dead, before you touch it.'}
];
function fmt(x,unit){return (Math.round(x*10)/10).toFixed(1)+' '+unit}
/* what the screen shows for a dial, a lead jack and a job */
function read(dial,jack,job){
 if(dial==='off')return {t:'',stop:'',ok:false};
 if(dial==='amp'){if(jack!=='10a')return {t:'0.00 A',stop:'Red lead is in the V-ohm jack. On the A setting that reads nothing. Most home jobs never need amps; leave this setting alone.',ok:false};
  if(job.hot)return {t:'',stop:'STOP. The leads across an outlet on the A setting are a short circuit through the meter. That is how meters blow and people get hurt. Amps are measured in line with a load, not across a source.',ok:false};
  return {t:'0.00 A',stop:'Nothing flows: a battery or a part sitting on the bench is not a circuit. Amps are measured in line, with the meter as part of the loop.',ok:false}}
 if(jack==='10a')return {t:'0.000',stop:'Red lead is in the 10 A jack. For volts, ohms or continuity it belongs in the V-ohm jack. On a live outlet this mistake is a short circuit.',ok:false};
 if(dial==='ohm'||dial==='cont'){if(job.hot)return {t:'',stop:'STOP. Never measure ohms or continuity on a live circuit. Turn the power off at the breaker and prove it dead on V~ first; a live circuit can destroy the meter.',ok:false};
  if(job.ac===false&&job.v>0&&job.r===null)return {t:'OL',stop:'A battery has voltage on it. Ohms and continuity are for parts with no power on them. Switch to V= to read a battery.',ok:false};
  if(job.r===null)return {t:'OL',stop:'',ok:true,beep:false,why:'OL: over limit. The path is open. No beep.'};
  return {t:dial==='cont'?fmt(job.r,'\u03a9')+'  BEEP':fmt(job.r,'\u03a9'),stop:'',ok:true,beep:true,why:dial==='cont'?'A beep: the path is closed.':'A low number: the path is whole.'}}
 if(dial==='vac'){if(job.ac)return {t:fmt(job.v,'V~'),stop:'',ok:true,why:job.v>50?'Live. About 120 volts AC.':'Near zero volts AC.'};
  return {t:'0.0 V~',stop:'A battery is DC. On V~ a battery reads about zero. Turn the dial to V=.',ok:false}}
 if(dial==='vdc'){if(!job.ac&&job.v>0)return {t:fmt(job.v,'V='),stop:'',ok:true,why:'Direct current. A steady number.'};
  if(job.ac)return {t:'0.0 V=',stop:'The wall is AC. On V= it reads about zero even when it is live. Turn the dial to V~. (This is the mistake that makes people think a live outlet is dead.)',ok:false};
  return {t:'0.0 V=',stop:'No voltage on a part sitting on the bench. Use ohms or continuity for it, with the power off.',ok:false}}
 return {t:'',stop:'',ok:false};
}

/* ---- the bench ---- */
function pick(arr,n){var a=arr.slice(),o=[];while(o.length<n&&a.length){o.push(a.splice(Math.floor(Math.random()*a.length),1)[0])}return o}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
var SET={vac:'V~ (AC volts)',vdc:'V= (DC volts)',ohm:'\u03a9 (ohms)',cont:'continuity (beep)',amp:'A (amps)'};
function settingQ(hint){var j=pick(JOBS,1)[0];var ans=j.hot||j.ac?'vac':(j.r!==null||j.cont===false)?(Math.random()<0.5?'cont':'ohm'):'vdc';
 var opts=['vac','vdc','ohm','cont','amp'].filter(function(k){return k!==ans&&!(ans==='cont'&&k==='ohm')&&!(ans==='ohm'&&k==='cont')});
 var o=shuffle([ans].concat(pick(opts,3)));
 return {q:'Which setting for: '+j.t+'?',a:SET[ans],o:o.map(function(k){return SET[k]}),h:hint?(j.hot?'The wall is alternating current.':j.ac===false&&j.v>0?'A battery is direct current.':'A part with no power on it: you are testing the path, not the pressure.'):'',x:j.note}}
function screenQ(hint){var j=pick(JOBS,1)[0];var dial=j.hot||j.ac?'vac':(j.r!==null||j.cont===false)?'cont':'vdc';var r=read(dial,'vo',j);
 var ans=r.t;var pool=['OL','0.0 V~','0.0 V=','121.0 V~','1.6 V=','12.6 V=','9.4 V=','0.3 \u03a9  BEEP','0.4 V~','12.8 \u03a9  BEEP'].filter(function(x){return x!==ans});
 return {q:'Dial on '+SET[dial]+', red lead in V-ohm, black in COM: '+j.t+'. What does the screen say?',a:ans,o:shuffle([ans].concat(pick(pool,3))),h:hint?j.note.split('.')[0]+'.':'',x:(r.why||'')+' '+j.note}}
var TRIO=[
 {r:'120 / 120 / 0',a:'Wired right',x:'Hot-to-neutral 120, hot-to-ground 120, neutral-to-ground near 0: the outlet is live and the ground path is there.'},
 {r:'120 / 0 / 0',a:'Open ground',x:'Hot-to-neutral says live; hot-to-ground reads nothing: no ground path. A three-prong face with no ground behind it.'},
 {r:'0 / 0 / 0',a:'No power',x:'Nothing anywhere: the breaker is off or tripped, or the circuit is open upstream.'},
 {r:'120 / 0 / 120',a:'Hot and neutral reversed',x:'The long slot is the hot one. Reversed polarity: the lamp still lights, but the shell of a screw-in bulb is live.'},
 {r:'0 / 120 / 120',a:'Open neutral',x:'Hot is there but the neutral path is gone; the return is missing. Call it in; this one burns things out.'}
];
function trioQ(){var t=pick(TRIO,1)[0];var ans=t.a;var o=shuffle([ans].concat(pick(TRIO.filter(function(x){return x.a!==ans}).map(function(x){return x.a}),3)));
 return {q:'The outlet trio reads hot-neutral / hot-ground / neutral-ground = '+t.r+' volts. What is it telling you?',a:ans,o:o,h:'',x:t.x}}
var FACTS=[
 {q:'Which jack does the black lead always go in?',a:'COM',o:['COM','V-ohm','10 A','mA'],x:'Black in COM, every time. The red lead moves: V-ohm for volts, ohms and continuity; 10 A only for amps.'},
 {q:'You are about to measure an outlet on V~. Which lead goes on first?',a:'Black, then red; red comes off first',o:['Black, then red; red comes off first','Red, then black; black comes off first','Both at once','It does not matter on AC'],x:'Fluke: connect the common lead first, the live lead second, and remove the live lead first. Keep your fingers behind the guards; never let the tips touch each other.'},
 {q:'The screen says OL on the ohms setting. What does OL mean?',a:'Over limit: the path is open',o:['Over limit: the path is open','Overload: the meter is broken','Zero ohms','The battery in the meter is low'],x:'OL means the resistance is beyond the range: an open path. A blown fuse, a broken wire, a switch in the OFF position.'},
 {q:'Before you trust a reading of zero volts on a circuit you want to work on, what do you do?',a:'Prove the meter on a known live source, test, then prove it again',o:['Prove the meter on a known live source, test, then prove it again','Tap the meter and read again','Switch to ohms to be sure','Trust it; meters do not lie'],x:'Live-dead-live. A dead battery in the meter or a broken lead also reads zero. Prove the meter before and after.'},
 {q:'What kind of meter belongs on house wiring?',a:'One rated CAT III for the voltage, with good leads',o:['One rated CAT III for the voltage, with good leads','Any meter; the rating is marketing','A CAT I pocket meter','An analog meter only'],x:'CAT III is the rating for building wiring: it is built to take the spikes a panel or outlet can throw. Cracked leads go in the trash.'},
 {q:'A GFCI outlet trips at about how much leaking current?',a:'About 5 milliamps',o:['About 5 milliamps','15 amps','1 amp','120 volts'],x:'Four to six milliamps, thousandths of an amp, far below what a breaker needs and below what stops a heart. That is the whole point of the device.'},
 {q:'How often does the CPSC say to press TEST on a GFCI?',a:'At least once a month, and after a power failure',o:['At least once a month, and after a power failure','Once a year','Only when it trips','Never; it tests itself'],x:'After installation, at least once a month, and after a power failure: plug in a lamp, press TEST, the lamp goes out and RESET pops. If it does not, replace the GFCI.'},
 {q:'A bathroom outlet with no buttons is dead. Nothing is tripped in the panel. What do you check first?',a:'A GFCI nearby that feeds it and has tripped',o:['A GFCI nearby that feeds it and has tripped','The light bulb in the fixture','The water heater','The meter battery'],x:'One GFCI can protect the outlets downstream of it. Find the GFCI in a bathroom, kitchen, garage or outside and press RESET.'},
 {q:'The hot-to-neutral reading at an outlet is 121 volts. Fluke calls what range normal at the point of use?',a:'About 108 to 126 volts',o:['About 108 to 126 volts','Exactly 120 volts','90 to 150 volts','100 to 110 volts'],x:'Minus 10 percent to plus 5 percent of 120: about 108 to 126. Steady readings far outside that are a call to the utility or an electrician.'},
 {q:'You want to measure ohms on a heating element. What comes first?',a:'Power off at the breaker and proven dead',o:['Power off at the breaker and proven dead','Set the meter to A','Wet the terminals','Nothing; ohms are safe on live circuits'],x:'Ohms and continuity send the meter\'s own small current through the part. On a live circuit that current meets the wall\'s current and the meter loses. Off and proven dead, first.'}
];
function factQ(f){return {q:f.q,a:f.a,o:shuffle(f.o),h:'',x:f.x}}
function goodSet(){var s=[];for(var i=0;i<5;i++)s.push(i%2?settingQ(true):screenQ(true));return s}
function betterSet(){return shuffle([trioQ(),trioQ(),settingQ(false)].concat(pick(FACTS,2).map(factQ)))}
function bestQ(){var r=Math.random();if(r<0.3)return screenQ(false);if(r<0.5)return settingQ(false);if(r<0.7)return trioQ();return factQ(pick(FACTS,1)[0])}

/* ---- render ---- */
var CSS='.mb{background:#000;color:#F5F1E8;font-family:Georgia,"Times New Roman",serif;font-size:18px;line-height:1.55;padding:36px max(16px,env(safe-area-inset-left,0px)) 40px max(16px,env(safe-area-inset-right,0px))}.mb *{box-sizing:border-box}.mb .w{max-width:1000px;margin:0 auto}.mb .lab{font-size:13px;letter-spacing:.16em;text-transform:uppercase;color:#C9A84C;margin:0 0 8px;font-family:Arial,Helvetica,sans-serif}.mb h2{font-size:clamp(28px,4.4vw,42px);line-height:1.1;color:#F2C14E;margin:0 0 10px}.mb h3{font-size:22px;color:#F2C14E;margin:0 0 8px}.mb h4{font-size:18px;color:#fff;margin:0 0 6px}.mb p{margin:0 0 12px;max-width:70ch}.mb a{color:#F2C14E}.mb b{color:#fff}.mb section{padding:30px 0 0;margin-top:30px;border-top:1px solid rgba(201,168,76,.35)}.mb .lede{font-size:clamp(19px,2.4vw,23px);color:#fff;max-width:48ch}.mb .meter{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px;align-items:start;border:1.5px solid #C9A84C;border-radius:10px;padding:18px}.mb svg{width:100%;max-width:420px;height:auto;display:block;margin:0 auto}.mb .ctl{font-family:Arial,Helvetica,sans-serif;font-size:14px}.mb .ctl p{margin:10px 0 6px;color:#C9A84C;letter-spacing:.1em;text-transform:uppercase;font-size:13px}.mb button{cursor:pointer;font-family:Arial,Helvetica,sans-serif;font-size:15px;border-radius:6px}.mb .opt,.mb .bd{background:#000;color:#fff;border:1px solid rgba(201,168,76,.55);padding:8px 11px;margin:0 6px 6px 0;text-align:left}.mb .bd:hover,.mb .opt:hover{border-color:#F2C14E;color:#F2C14E}.mb .bd[aria-pressed="true"]{background:#C9A84C;color:#000;border-color:#C9A84C}.mb .scr{font-family:"Courier New",Courier,monospace;font-size:clamp(26px,4vw,40px);background:#0a1a0a;color:#9ef29e;border:2px solid #1b3b1b;border-radius:6px;padding:10px 14px;letter-spacing:.04em;min-height:62px;margin:8px 0}.mb .scr.stop{background:#1a0000;color:#ff9b8a;border-color:#5a1b1b;font-family:Georgia,serif;font-size:17px;letter-spacing:0}.mb .why{font-size:16px;color:#D9D2C5;margin:0 0 6px}.mb table{border-collapse:collapse;width:100%;max-width:620px;font-size:16px;margin:8px 0 12px}.mb th,.mb td{border-bottom:1px solid rgba(201,168,76,.3);padding:6px 8px;text-align:left;vertical-align:top}.mb th{color:#C9A84C;font-family:Arial,Helvetica,sans-serif;font-size:13px;letter-spacing:.08em;text-transform:uppercase}.mb .two{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:18px}.mb .box{border:1px solid rgba(201,168,76,.35);border-radius:8px;padding:14px 16px}.mb .box p{margin:0 0 8px;font-size:17px}.mb .road{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:12px 0}.mb .road button{background:#000;color:#fff;border:1px solid rgba(201,168,76,.55);padding:14px;text-align:left;font-size:16px;line-height:1.3}.mb .road button b{display:block;font-size:19px;color:#F2C14E;margin-bottom:4px}.mb .road button:hover{border-color:#F2C14E}.mb .road button[aria-pressed="true"]{background:#C9A84C;color:#000}.mb .road button[aria-pressed="true"] b{color:#000}.mb .opts{display:grid;gap:8px;margin:10px 0}.mb .opts .opt{font-size:17px;font-family:Georgia,serif;padding:12px 14px;margin:0}.mb .opt.ok{background:#C9A84C;color:#000;border-color:#C9A84C}.mb .opt.no{border-color:#c0392b;color:#F5F1E8}.mb .go{background:#C9A84C;color:#000;border:1px solid #C9A84C;padding:11px 18px;font-weight:700}.mb .go:hover{background:#F2C14E}.mb .ghost{background:#000;color:#F2C14E;border:1px solid #C9A84C;padding:11px 18px;font-weight:700}.mb .note{font-size:15px;color:#D9D2C5}.mb .ouro{display:flex;gap:12px;align-items:center;margin:10px 0 0}.mb .ouro img{width:56px;height:56px;border-radius:50%}.mb .fb{border-left:3px solid #C9A84C;padding:8px 12px;margin:10px 0;font-size:17px}.mb .keep{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;margin-top:12px}.mb .keep a{display:block;border:1px solid rgba(201,168,76,.55);border-radius:8px;padding:12px 14px;text-decoration:none;color:#fff}.mb .keep a b{display:block;color:#F2C14E;margin-bottom:3px}.mb .keep a:hover{border-color:#F2C14E}.mb .small{font-size:14px;color:#D9D2C5}.mb .warn{border:1px solid #c0392b;border-radius:8px;padding:12px 14px;color:#F5F1E8;font-size:16px;margin:12px 0}@media(max-width:700px){.mb .meter{grid-template-columns:1fr}.mb{font-size:17px}}';

var ANG={off:-150,vac:-90,vdc:-30,ohm:30,cont:90,amp:150};
function svgMeter(dial,jack,txt,stop){
 var a=ANG[dial]||-150;
 var labs=DIAL.map(function(d){var r=(ANG[d.k]-90)*Math.PI/180;var x=210+112*Math.cos(r),y=235+112*Math.sin(r);return '<text x="'+x.toFixed(0)+'" y="'+(y+5).toFixed(0)+'" text-anchor="middle" font-family="Arial" font-size="15" font-weight="700" fill="'+(d.k===dial?'#F2C14E':'#D9D2C5')+'">'+esc(d.l)+'</text>'}).join('');
 return '<svg viewBox="0 0 420 470" role="img" aria-label="A digital multimeter. Dial on '+esc(DIAL.filter(function(d){return d.k===dial})[0].s)+'. Red lead in the '+(jack==='10a'?'10 A':'V-ohm')+' jack. Screen: '+esc(stop?'STOP':txt||'blank')+'">'+
 '<rect x="20" y="10" width="380" height="450" rx="26" fill="#1c1c1c" stroke="#C9A84C" stroke-width="2"/>'+
 '<rect x="45" y="30" width="330" height="80" rx="8" fill="'+(stop?'#1a0000':'#0a1a0a')+'" stroke="'+(stop?'#5a1b1b':'#1b3b1b')+'" stroke-width="3"/>'+
 (stop?'<text x="210" y="78" text-anchor="middle" font-family="Arial" font-weight="700" font-size="28" fill="#ff9b8a">STOP</text>':
 '<text x="360" y="84" text-anchor="end" font-family="Courier New,monospace" font-size="'+(txt.length>8?'26':'34')+'" fill="#9ef29e">'+esc(txt||'')+'</text>')+
 '<circle cx="210" cy="235" r="78" fill="#2a2a2a" stroke="#C9A84C" stroke-width="2"/>'+
 '<g transform="rotate('+a+' 210 235)"><rect x="203" y="165" width="14" height="76" rx="7" fill="#F2C14E"/></g>'+
 '<circle cx="210" cy="235" r="10" fill="#000"/>'+labs+
 '<circle cx="110" cy="405" r="16" fill="#000" stroke="#D9D2C5" stroke-width="3"/><text x="110" y="378" text-anchor="middle" font-family="Arial" font-size="14" font-weight="700" fill="#D9D2C5">COM</text>'+
 '<circle cx="210" cy="405" r="16" fill="#000" stroke="#D9D2C5" stroke-width="3"/><text x="210" y="378" text-anchor="middle" font-family="Arial" font-size="14" font-weight="700" fill="#D9D2C5">V \u03a9</text>'+
 '<circle cx="310" cy="405" r="16" fill="#000" stroke="#D9D2C5" stroke-width="3"/><text x="310" y="378" text-anchor="middle" font-family="Arial" font-size="14" font-weight="700" fill="#D9D2C5">10 A</text>'+
 '<circle cx="110" cy="405" r="8" fill="#222"/><rect x="104" y="405" width="12" height="60" fill="#111"/>'+
 '<circle cx="'+(jack==='10a'?310:210)+'" cy="405" r="8" fill="#c0392b"/><rect x="'+(jack==='10a'?304:204)+'" y="405" width="12" height="60" fill="#8e1b12"/>'+
 '</svg>'}

m.innerHTML='<style>'+CSS+'</style><div class="mb" id="meter-bench"><div class="w">'+
'<p class="lab">The Meter Bench &middot; Free &middot; No account</p><h2>How to use a multimeter</h2>'+
'<p class="lede">Black lead in COM. Red lead in V&Omega;. Turn the dial to what you are measuring. Touch the tips to the two points. Read the screen. Try it here before you try it on a wall.</p>'+
'<div class="meter"><div id="mb-svg"></div><div class="ctl">'+
'<p>Turn the dial</p><div id="mb-dial">'+DIAL.map(function(d){return '<button type="button" class="bd" data-d="'+d.k+'" aria-pressed="'+(d.k==='off'?'true':'false')+'">'+esc(d.l)+' <span style="font-weight:400;opacity:.8">'+esc(d.s)+'</span></button>'}).join('')+'</div>'+
'<p>Red lead in</p><div id="mb-jack"><button type="button" class="bd" data-j="vo" aria-pressed="true">V &Omega; jack</button><button type="button" class="bd" data-j="10a" aria-pressed="false">10 A jack</button></div>'+
'<p>Touch the tips to</p><div id="mb-job">'+JOBS.map(function(j,i){return '<button type="button" class="bd" data-i="'+i+'" aria-pressed="'+(i===0?'true':'false')+'">'+esc(j.t)+'</button>'}).join('')+'</div>'+
'<p>The screen</p><div class="scr" id="mb-scr" aria-live="polite"></div><p class="why" id="mb-why" style="text-transform:none;letter-spacing:0;color:#D9D2C5;font-family:Georgia,serif;font-size:16px"></p>'+
'</div></div>'+
'<div class="warn"><b>Live circuits:</b> a meter rated CAT III, dry hands and dry floor, fingers behind the guards, never let the tips touch each other, black lead on first and red lead off first. Prove the meter on a known live outlet before you trust a zero. This page teaches; wiring work follows your local code and a licensed electrician.</div>'+
'<section><p class="lab">The four settings</p><h3>What the dial means</h3><table><thead><tr><th>Setting</th><th>Use it for</th><th>Power</th></tr></thead><tbody>'+
'<tr><td><b>V~</b> AC volts</td><td>Outlets, switches, fixtures, the panel. About 120 between hot and neutral; 240 across a two-pole breaker.</td><td>ON. That is the point.</td></tr>'+
'<tr><td><b>V=</b> DC volts</td><td>Batteries, cars, chargers, doorbell and thermostat wires on the low side.</td><td>ON</td></tr>'+
'<tr><td><b>&Omega;</b> ohms</td><td>Heating elements, motor windings, a long run of wire. The number is how hard the path fights.</td><td><b>OFF and proven dead</b></td></tr>'+
'<tr><td><b>&bull;)))</b> continuity</td><td>Fuses, cords, switches, is this wire whole? A beep means yes.</td><td><b>OFF and proven dead</b></td></tr>'+
'<tr><td><b>A</b> amps</td><td>Current through a load, measured in line. Across an outlet it is a short circuit. Most home jobs: leave it alone; a clamp meter does this safely.</td><td>Special case</td></tr>'+
'</tbody></table>'+
'<div class="two"><div class="box"><h4>The outlet trio</h4><p>Three readings on V~, black lead first each time:</p><p><b>Hot to neutral</b> (short slot to long slot): about 120.</p><p><b>Hot to ground</b> (short slot to round hole): about 120.</p><p><b>Neutral to ground</b> (long slot to round hole): about 0.</p><p class="small">120 / 120 / 0 is right. 120 / 0 / 0 is an open ground. 0 / 0 / 0 is no power. 120 / 0 / 120 is hot and neutral reversed. 0 / 120 / 120 is an open neutral, and that one burns things out: call it in. Lesson 7 walks every one.</p></div>'+
'<div class="box"><h4>Reading the screen</h4><p><b>OL</b> means over limit: the path is open, the number is too big to show. On ohms or continuity, that is a blown fuse or a broken wire.</p><p><b>A minus sign</b> on DC means the leads are backwards. Nothing is hurt; swap them.</p><p><b>Autorange</b> picks the range for you; if the meter has ranges, start high and come down.</p><p><b>Zero volts</b> is only true after you prove the meter on something live. Live, dead, live.</p></div></div></section>'+
'<section id="mb-gfci"><p class="lab">The outlet with the buttons</p><h3>The GFCI in plain words</h3><div class="two"><div class="box"><p>A GFCI watches the current going out on the hot and coming back on the neutral. If about 5 thousandths of an amp goes missing, through water or through a person, it cuts the power in a fraction of a second, long before a breaker would notice. Kitchens, bathrooms, garages, outdoors and anywhere near water get them; the electrical code says exactly where.</p><p><b>Test it</b> after installation, at least once a month, and after a power failure: plug in a lamp, press TEST, the lamp goes out and RESET pops; press RESET, the lamp comes back. If it will not trip or will not reset, replace it.</p></div>'+
'<div class="box"><h4>It will not reset. Four reasons, in order.</h4><p><b>1. No power to it.</b> A breaker tripped or off. A GFCI cannot reset without power; check the panel first.</p><p><b>2. A real fault downstream.</b> Something plugged in, or an outside box full of water. Unplug everything on the circuit and try again.</p><p><b>3. It is worn out.</b> Newer GFCIs lock out when their own test fails; a dead one is replaced, not reset.</p><p><b>4. It was wired backwards.</b> Line and load swapped at install; it never protected anything. An electrician job.</p><p class="small">A dead outlet with no buttons is often fed by a GFCI somewhere else: look in the bathrooms, kitchen, garage and outside, and press RESET.</p></div></div></section>'+
'<section id="mb-bench"><p class="lab">Practice &middot; The Trifurcation Road</p><h3>The Meter Bench</h3><p>Good, Better, Best. Best never ends.</p>'+
'<div class="road"><button type="button" data-lv="g"><b>GOOD</b>Five readings. Which setting, and what the screen says. A hint with each.</button><button type="button" data-lv="b"><b>BETTER</b>Five job questions: the outlet trio, the right jack, the order of the leads. Four right is a pass.</button><button type="button" data-lv="x"><b>BEST</b>Endless. Three misses end the run. How many in a row?</button></div>'+
'<div class="ouro"><img src="'+OURO+'" alt="The Ouroboros, the sign of a challenge with no end" width="56" height="56" loading="lazy"><p class="small" style="margin:0">BEST never ends. Your best run: <span id="mb-best">'+ST.best+'</span>. BETTER passes: <span id="mb-pass">'+ST.pass+'</span>. Kept on this device only.</p></div>'+
'<div id="mb-play"></div></section>'+
'<section><p class="lab">Take it to the job</p><h3>The Meter Card</h3><p>The dial, the jacks, the order of the leads, the outlet trio, the GFCI test and the never list, on one page. Print it and tape it inside the meter case.</p><button type="button" class="go" id="mb-print">Print the Meter Card</button></section>'+
'<section><p class="lab">Keep going</p><h3>Now that the meter makes sense</h3><div class="keep">'+
'<a href="/residential-electrical-7"><b>Lesson 7: Reading a circuit with a multimeter</b>Setting up safely, proving the meter, the outlet trio, continuity and resistance. Free.</a>'+
'<a href="/residential-electrical-4"><b>Lesson 4: Outlets</b>Testing, replacing and upgrading a receptacle. Free.</a>'+
'<a href="/residential-electrical-6"><b>Lesson 6: GFCI and AFCI</b>What each watches for, where each is required, testing and replacing. Free.</a>'+
'<a href="/residential-electrical-10"><b>Lesson 10: The rules that keep you alive</b>Home lockout and tagout, verifying dead, wet conditions, PPE. Free.</a>'+
'<a href="/books/basics-of-home-wiring"><b>The book: Home Electrical Basics</b>Chapter 1 free in our reader. The ebook from GSU is $3.99; it pays for the free class.</a>'+
'<a href="/residential-electrical-exam"><b>Sit the free exam</b>Thirty questions, graded on our server, a serial-numbered certificate.</a>'+
'</div></section>'+
'<div class="small" style="margin-top:22px">Meter steps and lead order: Fluke, how to measure AC voltage and how to use a multimeter. Normal outlet voltage: Fluke, minus 10 to plus 5 percent of nominal. GFCI: U.S. Consumer Product Safety Commission fact sheet (test after installation, monthly, after a power failure); trip level about 5 mA per eLCOSH and Fluke. Checked December 10, 2026. This page teaches; wiring work follows your local code and a licensed electrician.</div>'+
'</div></div>';

/* the meter */
var dial='off',jack='vo',job=JOBS[0];
function draw(){var r=read(dial,jack,job);$('#mb-svg').innerHTML=svgMeter(dial,jack,r.t,r.stop);var s=$('#mb-scr');
 if(r.stop){s.className='scr stop';s.textContent=r.stop}else{s.className='scr';s.textContent=dial==='off'?'':r.t}
 $('#mb-why').textContent=dial==='off'?'The dial is off. Turn it to the kind of thing you are measuring.':(r.stop?'':(r.why||'')+' '+job.note)}
draw();
$$('#mb-dial .bd').forEach(function(b){b.addEventListener('click',function(){$$('#mb-dial .bd').forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');dial=b.getAttribute('data-d');draw();touch()})});
$$('#mb-jack .bd').forEach(function(b){b.addEventListener('click',function(){$$('#mb-jack .bd').forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');jack=b.getAttribute('data-j');draw();touch()})});
$$('#mb-job .bd').forEach(function(b){b.addEventListener('click',function(){$$('#mb-job .bd').forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');job=JOBS[+b.getAttribute('data-i')];draw();touch()})});

/* bench */
var P=$('#mb-play'),lv='',qs=[],qi=0,right=0,miss=0,run=0;
function startLv(l){lv=l;qi=0;right=0;miss=0;run=0;$$('.road button').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-lv')===l?'true':'false')});qs=l==='g'?goodSet():l==='b'?betterSet():[];touch();next()}
function next(){var q;if(lv==='x'){q=bestQ()}else{if(qi>=qs.length)return finish();q=qs[qi]}
 P.innerHTML='<div class="fb"><b>'+(lv==='x'?'Run: '+run+' in a row &middot; misses '+miss+' of 3':'Question '+(qi+1)+' of '+qs.length+' &middot; right so far: '+right)+'</b></div><h4>'+esc(q.q)+'</h4>'+(q.h?'<p class="note">Hint: '+esc(q.h)+'</p>':'')+'<div class="opts">'+q.o.map(function(o){return '<button type="button" class="opt">'+esc(o)+'</button>'}).join('')+'</div><div id="mb-x"></div>';
 $$('.opts .opt',P).forEach(function(bt){bt.addEventListener('click',function(){if(P.getAttribute('data-lock'))return;P.setAttribute('data-lock','1');var ok=bt.textContent===q.a;bt.className='opt '+(ok?'ok':'no');if(!ok){$$('.opts .opt',P).forEach(function(x){if(x.textContent===q.a)x.className='opt ok'})}
  if(ok){right++;run++}else{miss++}
  $('#mb-x').innerHTML='<div class="fb">'+(ok?'<b>Right.</b> ':'<b>Not that one.</b> ')+esc(q.x)+'</div><button type="button" class="go" id="mb-n">'+(lv==='x'&&miss>=3?'See the run':(lv!=='x'&&qi+1>=qs.length)?'See the result':'Next')+'</button>';
  $('#mb-n').addEventListener('click',function(){P.removeAttribute('data-lock');if(lv==='x'){if(run>ST.best){ST.best=run;save();$('#mb-best').textContent=ST.best}if(miss>=3)return finish();next()}else{qi++;next()}})})})}
function finish(){var h;if(lv==='g'){h='<h4>GOOD: '+right+' of 5.</h4><p>'+(right>=4?'You can read the screen. Try BETTER.':'Turn the dial on the meter above a few more times and watch the screen. Then come back.')+'</p>'}
 else if(lv==='b'){var pass=right>=4;if(pass){ST.pass++;save();$('#mb-pass').textContent=ST.pass}h='<h4>BETTER: '+right+' of 5. '+(pass?'A pass.':'Not yet; four is a pass.')+'</h4><p>'+(pass?'Now the endless road.':'Lesson 7 walks the outlet trio and the lead order. Then try again.')+'</p>'}
 else{ST.runs++;save();h='<h4>BEST: '+run+' in a row.</h4><p>Your best on this device is '+ST.best+'. The road never ends; come back and beat it.</p>'}
 P.innerHTML='<div class="fb">'+h+'<button type="button" class="go" id="mb-again">Again</button> <button type="button" class="ghost" id="mb-l7">Lesson 7: Reading a circuit with a multimeter</button></div>';
 $('#mb-again').addEventListener('click',function(){startLv(lv)});$('#mb-l7').addEventListener('click',function(){location.href='/residential-electrical-7'})}
$$('.road button').forEach(function(b){b.addEventListener('click',function(){startLv(b.getAttribute('data-lv'))})});

/* the card */
function cardHTML(){return '<h3>THE METER CARD &middot; Tape it inside the case</h3>'+
'<p><b>Every time:</b> black lead in COM. Red lead in V&Omega; (the 10 A jack is for amps only). Black tip on first, red tip off first. Fingers behind the guards; tips never touch each other. A meter rated CAT III for house wiring; cracked leads go in the trash.</p>'+
'<table><tr><th>Dial</th><th>For</th><th>Power</th></tr><tr><td>V~</td><td>outlets, switches, fixtures, panel (about 120; 240 across two poles)</td><td>on</td></tr><tr><td>V=</td><td>batteries, cars, chargers, low-voltage wires</td><td>on</td></tr><tr><td>&Omega;</td><td>elements, windings, wire runs</td><td><b>OFF, proven dead</b></td></tr><tr><td>&bull;)))</td><td>fuses, cords, switches: beep = whole</td><td><b>OFF, proven dead</b></td></tr><tr><td>A</td><td>in line only; across an outlet = short circuit</td><td>leave it alone</td></tr></table>'+
'<p><b>Prove the meter:</b> live, dead, live. Test a known live outlet, test your circuit, test the live outlet again. Only then is zero really zero.</p>'+
'<p><b>The outlet trio (V~):</b> hot-neutral / hot-ground / neutral-ground. 120/120/0 right &middot; 120/0/0 open ground &middot; 0/0/0 no power &middot; 120/0/120 reversed &middot; 0/120/120 open neutral (call it in).</p>'+
'<p><b>Screen:</b> OL = over limit, the path is open. Minus sign on DC = leads backwards. Normal outlet voltage about 108 to 126.</p>'+
'<p><b>GFCI:</b> trips at about 5 mA. Test after install, monthly, after a power failure: lamp in, press TEST (lamp out, RESET pops), press RESET (lamp on). Will not reset: no power to it / a real fault downstream, unplug everything / worn out, replace / wired backwards, electrician. A dead outlet with no buttons: find the GFCI that feeds it and press RESET.</p>'+
'<p><b>Never:</b> ohms or continuity on a live circuit &middot; the A setting across an outlet &middot; a reading you did not prove &middot; wet hands, wet floor &middot; work inside the panel without the main off and proven dead.</p>'+
'<p class="f">Global Sovereign University &middot; globalsovereignuniversity.org/residential-electrical-class &middot; Free &middot; This card teaches; wiring work follows your local code and a licensed electrician. Sources: Fluke meter guides; CPSC GFCI fact sheet.</p>'}
function printCard(){touch();try{if(window.GSUCount&&typeof GSUCount.tool==='function')GSUCount.tool('meter card print')}catch(e){}
 var f=document.createElement('iframe');f.setAttribute('aria-hidden','true');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden';document.body.appendChild(f);
 var d=f.contentWindow.document;d.open();d.write('<!doctype html><html><head><meta charset="utf-8"><title>The Meter Card</title><style>@page{margin:.5in}body{font-family:Arial,Helvetica,sans-serif;color:#000;font-size:11.5pt;line-height:1.35;margin:0}h3{font-size:16pt;margin:0 0 8px}p{margin:0 0 7px}table{border-collapse:collapse;width:100%;margin:6px 0 8px;font-size:11pt}th,td{border:1px solid #000;padding:3px 6px;text-align:left}th{font-size:9pt;text-transform:uppercase}.f{font-size:9pt;margin-top:10px}.card{border:2px dashed #000;padding:16px 18px}</style></head><body><div class="card">'+cardHTML()+'</div></body></html>');d.close();
 setTimeout(function(){try{f.contentWindow.focus();f.contentWindow.print()}catch(e){}setTimeout(function(){try{document.body.removeChild(f)}catch(e){}},4000)},300)}
$('#mb-print').addEventListener('click',printCard);
})();
