/* GSU THE LUMBER YARD v1.0.0 (Dec 10 2026, the AEO chat, on the Chancellor's order 1:53 pm: "Highest priority is the lumber question").
   Lives on /residential-framing-class under the hero. Answers the searches that reach the framing ads and are never answered:
   "what are the actual dimensions of a 2x4", "actual lumber sizes chart", "nominal vs actual lumber", "lumber grades explained",
   "what is spf lumber", "how far apart are wall studs" (Google Ads Search Terms, Sep 11 - Dec 9 2026: 148 terms, 270 impressions, 9 clicks).
   PARTS: the board picker (pick a size, see the real size, drawn end-on to scale); the whole table; the grade stamp in plain words and
   which grade goes where; THE LUMBER BENCH on the Trifurcation Road (GOOD five boards with hints, BETTER five job questions pass at
   four, BEST endless with the Ouroboros, three misses end a run); THE LUMBER CARD (prints from a clean frame, one page); KEEP GOING
   (lesson 1 "The language of lumber", the six lessons, Trades Geometry, Chapter 1 of the book, Buy from GSU).
   FACTS: dry dressed sizes from the American Softwood Lumber Standard, PS 20 (American Lumber Standard Committee, published by NIST):
   a dry 2x4 is surfaced to 1-1/2 by 3-1/2 inches (38 by 89 mm). Grade names from the National Grading Rule (Select Structural, No.1,
   No.2, No.3; Construction, Standard, Utility; Stud) as explained by WWPA and the Canadian Wood Council; the stamp parts as the
   grading agencies print them. Checked Dec 10 2026. Spans, loads and spacing on a real house follow the plan and the local code.
   Nothing typed is sent anywhere. localStorage: gsu-ly-v1 (best run only). Reports use once per visit as 'lumber-yard' (rule 12).
   Mount: <div id="gsu-ly-mount"></div>. Rollback: delete the embed that loads this file. */
(function(){
'use strict';
var OURO='https://cdn.prod.website-files.com/690a4028667a2e2c27b665d0/6afcd946ea95d46e48cda92c_gsu-ouroboros-144.webp';
var m=document.getElementById('gsu-ly-mount');
if(!m){m=document.createElement('div');m.id='gsu-ly-mount';(document.currentScript&&document.currentScript.parentNode||document.body).appendChild(m)}
if(m.getAttribute('data-on'))return;m.setAttribute('data-on','1');
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function $(s,r){return (r||m).querySelector(s)}
function $$(s,r){return [].slice.call((r||m).querySelectorAll(s))}
var ST={best:0,runs:0,pass:0};
try{var raw=localStorage.getItem('gsu-ly-v1');if(raw){var o=JSON.parse(raw);for(var k in o)ST[k]=o[k]}}catch(e){}
function save(){try{localStorage.setItem('gsu-ly-v1',JSON.stringify(ST))}catch(e){}}
var usedSent=false;function touch(){if(usedSent)return;usedSent=true;try{window.dispatchEvent(new CustomEvent('gsu:tool-used',{detail:{tool:'lumber-yard'}}))}catch(e){}}

/* ---- the boards: nominal name, dry dressed thickness and width in inches (as fractions and decimals) and millimetres ---- */
var B=[
 {n:'1x2',t:'3/4',w:'1-1/2',td:0.75,wd:1.5,mm:'19 x 38'},
 {n:'1x3',t:'3/4',w:'2-1/2',td:0.75,wd:2.5,mm:'19 x 64'},
 {n:'1x4',t:'3/4',w:'3-1/2',td:0.75,wd:3.5,mm:'19 x 89'},
 {n:'1x6',t:'3/4',w:'5-1/2',td:0.75,wd:5.5,mm:'19 x 140'},
 {n:'1x8',t:'3/4',w:'7-1/4',td:0.75,wd:7.25,mm:'19 x 184'},
 {n:'1x10',t:'3/4',w:'9-1/4',td:0.75,wd:9.25,mm:'19 x 235'},
 {n:'1x12',t:'3/4',w:'11-1/4',td:0.75,wd:11.25,mm:'19 x 286'},
 {n:'2x2',t:'1-1/2',w:'1-1/2',td:1.5,wd:1.5,mm:'38 x 38'},
 {n:'2x3',t:'1-1/2',w:'2-1/2',td:1.5,wd:2.5,mm:'38 x 64'},
 {n:'2x4',t:'1-1/2',w:'3-1/2',td:1.5,wd:3.5,mm:'38 x 89'},
 {n:'2x6',t:'1-1/2',w:'5-1/2',td:1.5,wd:5.5,mm:'38 x 140'},
 {n:'2x8',t:'1-1/2',w:'7-1/4',td:1.5,wd:7.25,mm:'38 x 184'},
 {n:'2x10',t:'1-1/2',w:'9-1/4',td:1.5,wd:9.25,mm:'38 x 235'},
 {n:'2x12',t:'1-1/2',w:'11-1/4',td:1.5,wd:11.25,mm:'38 x 286'},
 {n:'4x4',t:'3-1/2',w:'3-1/2',td:3.5,wd:3.5,mm:'89 x 89'},
 {n:'4x6',t:'3-1/2',w:'5-1/2',td:3.5,wd:5.5,mm:'89 x 140'},
 {n:'6x6',t:'5-1/2',w:'5-1/2',td:5.5,wd:5.5,mm:'140 x 140'}
];
function nomNums(n){var p=n.split('x');return [parseInt(p[0],10),parseInt(p[1],10)]}
function why(b){var nn=nomNums(b.n);var dt=nn[0]-b.td,dw=nn[1]-b.wd;return 'The name is the rough-sawn size. The mill planes it smooth and dries it, and '+frac(dt)+' inch comes off the thickness and '+frac(dw)+' inch off the width. Every yard in the country sells the same dressed size, so a plan drawn for a '+b.n+' fits a '+b.n+' from anywhere.'}
function frac(x){var w=Math.floor(x),r=x-w,s={0:'',0.25:'1/4',0.5:'1/2',0.75:'3/4'}[Math.round(r*4)/4];if(w===0)return s||'0';return s?w+'-'+s:String(w)}

/* ---- the grade stamp ---- */
var STAMP=[
 ['The agency mark','Which grading agency stands behind the stamp (WWPA, SPIB, WCLIB, NELMA and others, all accredited under the American Lumber Standard). No accredited mark, no legal grade.'],
 ['The mill number','Which sawmill cut it. The agency can trace a bad board back to the saw.'],
 ['The grade','How strong and how clean the board is. SEL STR (Select Structural), No.1, No.2 and No.3 for structural pieces; CONST, STAND and UTIL for light framing; STUD for load-bearing walls. Lower number, stronger board.'],
 ['The species','The wood, or a group of woods sold together because they are alike: SPF is spruce, pine and fir; Hem-Fir is hemlock and fir; DF-L is Douglas fir and larch; SYP is southern yellow pine.'],
 ['The moisture','S-DRY or KD means it was surfaced at 19 percent moisture or less and will hold its size. S-GRN means it was surfaced green and will shrink a little as it dries. KD-HT means kiln dried and heat treated, which is what shipping pallets need.']
];
var WHERE=[
 ['Studs in a wall','STUD grade, or No.2. STUD is graded for standing up straight under a load; that is all it is for.'],
 ['Plates, sills and blocking','Construction or Standard; the yard often sells them mixed as Standard and Better.'],
 ['Joists, rafters and headers','No.2 and Better is the usual call. The plan or the span table says which size and grade the job needs.'],
 ['Where it has to look good','No.1 or Select Structural. No.1 is not stronger than No.2 by the rule; it is cleaner.'],
 ['Touching concrete or the ground','Pressure-treated, with the use shown on the end tag (above ground, ground contact). Treated wood needs fasteners made for it; the tag says which.']
];

/* ---- the bench ---- */
function pick(arr,n){var a=arr.slice(),o=[];while(o.length<n&&a.length){o.push(a.splice(Math.floor(Math.random()*a.length),1)[0])}return o}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function sizeQ(b,hint){var ans=b.t+' x '+b.w+' in';var pool=B.filter(function(x){return x.t+' x '+x.w!==b.t+' x '+b.w}).map(function(x){return x.t+' x '+x.w+' in'});
 pool=pool.filter(function(v,i,s){return s.indexOf(v)===i});var nn=nomNums(b.n);var wrong=pick(pool,2).concat([nn[0]+' x '+nn[1]+' in']);
 return {q:'What is the actual size of a '+b.n+'?',a:ans,o:shuffle([ans].concat(wrong)),h:hint?'Take '+(nn[0]<2?'1/4':nn[0]<8?'1/2':'3/4')+' inch off the thickness and '+(nn[1]<2?'1/4':nn[1]<8?'1/2':'3/4')+' inch off the width.':'',x:'A '+b.n+' is dressed to '+b.t+' by '+b.w+' inches ('+b.mm+' mm). The name is the rough size before planing and drying.'}}
function nameQ(b){var ans=b.n;var wrong=pick(B.filter(function(x){return x.n!==b.n}).map(function(x){return x.n}),3);
 return {q:'Which board measures '+b.t+' by '+b.w+' inches?',a:ans,o:shuffle([ans].concat(wrong)),h:'',x:'That is a '+b.n+'. Say the nominal name at the yard; measure the dressed size on the saw.'}}
function studQ(){var oc=Math.random()<0.7?16:24;var k=2+Math.floor(Math.random()*5);var ans=String(oc*(k-1))+' in';var ws=[String(oc*k)+' in',String(oc*(k-2)<0?oc*(k+1):oc*(k-2))+' in',String(oc*(k-1)+8)+' in'];
 var ord=['first','second','third','fourth','fifth','sixth','seventh'][k-1];
 return {q:'Studs are '+oc+' inches on center. The first stud\'s center is at the corner, at 0. Where is the center of the '+ord+' stud?',a:ans,o:shuffle([ans].concat(ws.filter(function(v,i,s){return s.indexOf(v)===i&&v!==ans}).slice(0,3))),h:'',x:'Centers fall every '+oc+' inches: 0, '+oc+', '+(oc*2)+', '+(oc*3)+' and on. At 16 on center a 48-inch sheet edge lands on a stud every time; at 24, every other sheet edge.'}}
var FACTS=[
 {q:'A wall is framed with 2x4 studs. How thick is the frame before any drywall or sheathing?',a:'3-1/2 in',o:['3-1/2 in','4 in','3 in','1-1/2 in'],x:'A 2x4 is 3-1/2 inches wide, and the stud stands on its narrow face, so the wall frame is 3-1/2 inches thick.'},
 {q:'A plan calls for one solid board 11-1/4 inches wide and 3/4 inch thick. Which board is it?',a:'1x12',o:['1x12','1x10','2x12','1x8'],x:'A 1x12 is 3/4 by 11-1/4. A 2x12 is the same width but 1-1/2 thick.'},
 {q:'You are buying studs for a bearing wall. Which grade on the stamp is made for that job?',a:'STUD',o:['STUD','UTIL','Economy','STAND'],x:'STUD grade is graded for standing up under a vertical load. No.2 also does the job. Utility and Economy do not.'},
 {q:'The stamp says S-GRN. What does that tell you?',a:'It was surfaced green and will shrink a little as it dries',o:['It was surfaced green and will shrink a little as it dries','It is a green-treated board for ground contact','It is a lower grade than No.3','It was kiln dried and heat treated'],x:'S-GRN is surfaced green. S-DRY or KD was surfaced at 19 percent moisture or less and holds its size.'},
 {q:'A 2x8 and a 1x8 are both how wide?',a:'7-1/4 in',o:['7-1/4 in','8 in','7-1/2 in','7 in'],x:'Both are 7-1/4 inches wide. They differ in thickness: 1-1/2 and 3/4.'},
 {q:'A 4x8 sheet of sheathing is 48 inches wide. With studs 16 inches on center, how many stud spaces does one sheet cover?',a:'3',o:['3','4','2','6'],x:'48 divided by 16 is 3. The sheet edges land on stud centers, which is the whole reason for 16 on center.'},
 {q:'What does SPF on a grade stamp mean?',a:'Spruce, pine and fir, sold as one group',o:['Spruce, pine and fir, sold as one group','Sanded, planed and finished','Southern pine, fire rated','Structural plank, first grade'],x:'SPF is a species group: spruce, pine and fir, alike enough to be graded and sold together.'},
 {q:'Which is true of No.1 against No.2 under the grading rule?',a:'No.1 is cleaner to look at; the rule gives it no more strength',o:['No.1 is cleaner to look at; the rule gives it no more strength','No.1 is twice as strong','No.2 cannot be used in a house','No.1 is always kiln dried'],x:'The Canadian Wood Council and the grading rules put it plainly: between No.1 and No.2 there is an appearance difference, not a strength difference.'},
 {q:'Which boards usually need pressure-treated lumber?',a:'The ones that touch concrete or the ground',o:['The ones that touch concrete or the ground','All interior wall studs','Roof rafters','Window headers'],x:'Treated lumber is for wet work: sills on concrete, posts in the ground, decks. The end tag shows the use it is rated for.'},
 {q:'A dry 2x4 measures 1-1/2 by 3-1/2. A green one measures:',a:'A hair more, about 1-9/16 by 3-9/16',o:['A hair more, about 1-9/16 by 3-9/16','Exactly 2 by 4','A hair less, about 1-7/16 by 3-7/16','The same, 1-1/2 by 3-1/2'],x:'The standard sets green sizes a sixteenth bigger because the board shrinks as it dries to the dry size.'}
];
function factQ(f){return {q:f.q,a:f.a,o:shuffle(f.o),h:'',x:f.x}}
function goodSet(){return pick(B.filter(function(b){return ['2x4','2x6','1x4','4x4','2x10','2x12','1x6','2x8'].indexOf(b.n)>=0}),5).map(function(b){return sizeQ(b,true)})}
function betterSet(){return shuffle(pick(FACTS,3).map(factQ).concat([studQ(),nameQ(pick(B,1)[0])]))}
function bestQ(){var r=Math.random();if(r<0.4)return sizeQ(pick(B,1)[0],false);if(r<0.6)return nameQ(pick(B,1)[0]);if(r<0.8)return studQ();return factQ(pick(FACTS,1)[0])}

/* ---- render ---- */
var CSS='.ly{background:#000;color:#F5F1E8;font-family:Georgia,"Times New Roman",serif;font-size:18px;line-height:1.55;padding:36px max(16px,env(safe-area-inset-left,0px)) 40px max(16px,env(safe-area-inset-right,0px))}.ly *{box-sizing:border-box}.ly .w{max-width:1000px;margin:0 auto}.ly .lab{font-size:13px;letter-spacing:.16em;text-transform:uppercase;color:#C9A84C;margin:0 0 8px;font-family:Arial,Helvetica,sans-serif}.ly h2{font-size:clamp(28px,4.4vw,42px);line-height:1.1;color:#F2C14E;margin:0 0 10px}.ly h3{font-size:22px;color:#F2C14E;margin:0 0 8px}.ly h4{font-size:18px;color:#fff;margin:0 0 6px}.ly p{margin:0 0 12px;max-width:70ch}.ly a{color:#F2C14E}.ly b{color:#fff}.ly section{padding:30px 0 0;margin-top:30px;border-top:1px solid rgba(201,168,76,.35)}.ly .lede{font-size:clamp(19px,2.4vw,23px);color:#fff;max-width:48ch}.ly .boards{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 16px}.ly button{cursor:pointer;font-family:Arial,Helvetica,sans-serif;font-size:16px;border-radius:6px}.ly .bd{background:#000;color:#fff;border:1px solid rgba(201,168,76,.55);padding:9px 13px;font-weight:700}.ly .bd:hover{border-color:#F2C14E;color:#F2C14E}.ly .bd[aria-pressed="true"]{background:#C9A84C;color:#000;border-color:#C9A84C}.ly .show{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px;align-items:center;border:1.5px solid #C9A84C;border-radius:10px;padding:18px}.ly .show .big{font-size:clamp(30px,5vw,48px);color:#F2C14E;line-height:1.05;margin:0 0 6px}.ly .show .mm{color:#D9D2C5;font-size:16px}.ly svg{width:100%;height:auto;display:block}.ly table{border-collapse:collapse;width:100%;max-width:560px;font-size:16px;margin:8px 0 12px}.ly th,.ly td{border-bottom:1px solid rgba(201,168,76,.3);padding:6px 8px;text-align:left}.ly th{color:#C9A84C;font-family:Arial,Helvetica,sans-serif;font-size:13px;letter-spacing:.08em;text-transform:uppercase}.ly .two{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:18px}.ly .stamp{border:1px solid rgba(201,168,76,.35);border-radius:8px;padding:14px 16px}.ly .stamp p{margin:0 0 8px;font-size:17px}.ly .road{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:12px 0}.ly .road button{background:#000;color:#fff;border:1px solid rgba(201,168,76,.55);padding:14px;text-align:left;font-size:16px;line-height:1.3}.ly .road button b{display:block;font-size:19px;color:#F2C14E;margin-bottom:4px}.ly .road button:hover{border-color:#F2C14E}.ly .road button[aria-pressed="true"]{background:#C9A84C;color:#000}.ly .road button[aria-pressed="true"] b{color:#000}.ly .opts{display:grid;gap:8px;margin:10px 0}.ly .opt{background:#000;color:#fff;border:1px solid rgba(201,168,76,.55);padding:12px 14px;text-align:left;font-size:17px;font-family:Georgia,serif}.ly .opt:hover{border-color:#F2C14E;color:#F2C14E}.ly .opt.ok{background:#C9A84C;color:#000;border-color:#C9A84C}.ly .opt.no{border-color:#c0392b;color:#F5F1E8}.ly .go{background:#C9A84C;color:#000;border:1px solid #C9A84C;padding:11px 18px;font-weight:700}.ly .go:hover{background:#F2C14E}.ly .ghost{background:#000;color:#F2C14E;border:1px solid #C9A84C;padding:11px 18px;font-weight:700}.ly .note{font-size:15px;color:#D9D2C5}.ly .ouro{display:flex;gap:12px;align-items:center;margin:10px 0 0}.ly .ouro img{width:56px;height:56px;border-radius:50%}.ly .fb{border-left:3px solid #C9A84C;padding:8px 12px;margin:10px 0;font-size:17px}.ly .keep{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;margin-top:12px}.ly .keep a{display:block;border:1px solid rgba(201,168,76,.55);border-radius:8px;padding:12px 14px;text-decoration:none;color:#fff}.ly .keep a b{display:block;color:#F2C14E;margin-bottom:3px}.ly .keep a:hover{border-color:#F2C14E}.ly .small{font-size:14px;color:#D9D2C5}@media(max-width:700px){.ly .show{grid-template-columns:1fr}.ly{font-size:17px}}';

function svgBoard(b){var nn=nomNums(b.n);var W=nn[1],H=nn[0];var S=Math.max(W,H);var sc=200/ S;var pad=10,top=26,bot=28;var vw=W*sc+pad*2,vh=H*sc+top+bot;
 return '<svg viewBox="0 0 '+vw.toFixed(0)+' '+vh.toFixed(0)+'" role="img" aria-label="A '+b.n+' drawn end-on: the dashed outline is the name size, '+nn[0]+' by '+nn[1]+' inches; the filled board is the real size, '+b.t+' by '+b.w+' inches">'+
 '<rect x="'+pad+'" y="'+top+'" width="'+(W*sc).toFixed(1)+'" height="'+(H*sc).toFixed(1)+'" fill="none" stroke="#C9A84C" stroke-dasharray="6 5" stroke-width="2"/>'+
 '<rect x="'+pad+'" y="'+(top+(H-b.td)*sc).toFixed(1)+'" width="'+(b.wd*sc).toFixed(1)+'" height="'+(b.td*sc).toFixed(1)+'" fill="#F2C14E" opacity=".92"/>'+
 '<text x="'+pad+'" y="'+(top-9)+'" fill="#C9A84C" font-family="Arial" font-size="13">dashed: the name, '+nn[0]+' x '+nn[1]+'</text>'+
 '<text x="'+pad+'" y="'+(top+H*sc+19).toFixed(1)+'" fill="#F2C14E" font-family="Arial" font-weight="700" font-size="13">solid: the real board, '+b.t+' x '+b.w+'</text></svg>'}

function tableRows(){return B.map(function(b){return '<tr><td><b>'+b.n+'</b></td><td>'+b.t+' x '+b.w+' in</td><td>'+b.mm+' mm</td></tr>'}).join('')}

m.innerHTML='<style>'+CSS+'</style><div class="ly" id="lumber-yard"><div class="w">'+
'<p class="lab">The Lumber Yard &middot; Free &middot; No account</p><h2>What a 2x4 really is</h2>'+
'<p class="lede">A 2x4 is 1-1/2 by 3-1/2 inches. The name is the rough size before the mill planes it smooth and dries it. Pick a board and see the real size.</p>'+
'<div class="boards" id="ly-boards" role="group" aria-label="Pick a board">'+B.map(function(b,i){return '<button type="button" class="bd" data-i="'+i+'" aria-pressed="'+(b.n==='2x4'?'true':'false')+'">'+b.n+'</button>'}).join('')+'</div>'+
'<div class="show" id="ly-show"></div>'+
'<p class="note" style="margin-top:10px">Dry, dressed sizes from the American Softwood Lumber Standard (PS 20). Green lumber, stamped S-GRN, runs about a sixteenth bigger and shrinks to these sizes as it dries. A rule of thumb for 1x and 2x boards: take 1/4 inch off a name under 2, 1/2 inch off 2 through 6, and 3/4 inch off 8 and up.</p>'+
'<section><p class="lab">The whole table</p><h3>Nominal name, real size</h3><table><thead><tr><th>Name</th><th>Real size (dry)</th><th>Millimetres</th></tr></thead><tbody>'+tableRows()+'</tbody></table>'+
'<p class="note">Lengths are true: an 8-foot board is 96 inches, often a touch more. Plywood and OSB sheets are 48 by 96 inches, which is why studs sit 16 or 24 inches on center: the sheet edges land on wood.</p></section>'+
'<section><p class="lab">Read the stamp</p><h3>Lumber grades in plain words</h3><p>Every piece of framing lumber carries a stamp about two feet from one end. Five parts, every time:</p><div class="two">'+
'<div class="stamp">'+STAMP.map(function(s){return '<p><b>'+s[0]+'.</b> '+s[1]+'</p>'}).join('')+'</div>'+
'<div class="stamp"><h4>Which grade goes where</h4>'+WHERE.map(function(s){return '<p><b>'+s[0]+':</b> '+s[1]+'</p>'}).join('')+'<p class="small">The plan and your local building code decide sizes, spans and spacing on a real house. This page teaches the words.</p></div></div></section>'+
'<section id="ly-bench"><p class="lab">Practice &middot; The Trifurcation Road</p><h3>The Lumber Bench</h3><p>Good, Better, Best. Best never ends.</p>'+
'<div class="road"><button type="button" data-lv="g"><b>GOOD</b>Five boards. Name the real size. A hint with each.</button><button type="button" data-lv="b"><b>BETTER</b>Five job questions. No hints. Four right is a pass.</button><button type="button" data-lv="x"><b>BEST</b>Endless. Three misses end the run. How many in a row?</button></div>'+
'<div class="ouro"><img src="'+OURO+'" alt="The Ouroboros, the sign of a challenge with no end" width="56" height="56" loading="lazy"><p class="small" style="margin:0">BEST never ends. Your best run: <span id="ly-best">'+ST.best+'</span>. BETTER passes: <span id="ly-pass">'+ST.pass+'</span>. Kept on this device only.</p></div>'+
'<div id="ly-play"></div></section>'+
'<section><p class="lab">Take it to the yard</p><h3>The Lumber Card</h3><p>The table, the stamp, where each grade goes, and the 16-inch marks, on one page. Print it and keep it in the truck.</p><button type="button" class="go" id="ly-print">Print the Lumber Card</button></section>'+
'<section><p class="lab">Keep going</p><h3>Now that you know the words</h3><div class="keep">'+
'<a href="/residential-framing-1"><b>Lesson 1: The language of lumber</b>Grades and species, treated lumber, reading a board, crowning the studs. Free.</a>'+
'<a href="/residential-framing-3"><b>Lesson 3: Wall framing 101</b>Plates, studs, the parts of an opening, headers. Free.</a>'+
'<a href="/trades-geometry-class"><b>Trades Geometry class</b>The math under every cut, with a free certificate exam.</a>'+
'<a href="https://read.globalsovereignuniversity.org/residential-framing-reader.html"><b>Read Chapter 1 free</b>Residential Framing, the book behind the class, read aloud if you like.</a>'+
'<a href="https://constantgene.gumroad.com/l/residential-framing"><b>Buy the ebook from GSU, $3.99</b>PDF and EPUB. The book is how the Foundation pays for the free class.</a>'+
'<a href="/residential-framing-exam"><b>Sit the free exam</b>Thirty questions, graded on our server, a serial-numbered certificate.</a>'+
'</div></section>'+
'<div class="small" style="margin-top:22px">Sizes: American Softwood Lumber Standard PS 20 (American Lumber Standard Committee, published by NIST). Grades: the National Grading Rule as explained by the Western Wood Products Association and the Canadian Wood Council. Checked December 10, 2026. This page teaches; structural work on a real house follows the plan, the span tables and your local code.</div>'+
'</div></div>';

/* board picker */
var cur=B[9];
function showBoard(b){cur=b;var s=$('#ly-show');s.innerHTML='<div><p class="lab" style="margin:0">'+esc(b.n)+'</p><p class="big">'+esc(b.t)+' x '+esc(b.w)+' in</p><p class="mm">'+esc(b.mm)+' mm &middot; '+b.td+' x '+b.wd+' in</p><p style="font-size:17px">'+esc(why(b))+'</p></div><div>'+svgBoard(b)+'</div>'}
showBoard(cur);
$$('#ly-boards .bd').forEach(function(bt){bt.addEventListener('click',function(){$$('#ly-boards .bd').forEach(function(x){x.setAttribute('aria-pressed','false')});bt.setAttribute('aria-pressed','true');showBoard(B[+bt.getAttribute('data-i')]);touch()})});

/* bench */
var P=$('#ly-play'),lv='',qs=[],qi=0,right=0,miss=0,run=0;
function startLv(l){lv=l;qi=0;right=0;miss=0;run=0;$$('.road button').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-lv')===l?'true':'false')});qs=l==='g'?goodSet():l==='b'?betterSet():[];touch();next()}
function next(){var q;if(lv==='x'){q=bestQ()}else{if(qi>=qs.length)return finish();q=qs[qi]}
 P.innerHTML='<div class="fb"><b>'+(lv==='x'?'Run: '+run+' in a row &middot; misses '+miss+' of 3':'Question '+(qi+1)+' of '+qs.length+' &middot; right so far: '+right)+'</b></div><h4>'+esc(q.q)+'</h4>'+(q.h?'<p class="note">Hint: '+esc(q.h)+'</p>':'')+'<div class="opts">'+q.o.map(function(o){return '<button type="button" class="opt">'+esc(o)+'</button>'}).join('')+'</div><div id="ly-x"></div>';
 $$('.opt',P).forEach(function(bt){bt.addEventListener('click',function(){if(P.getAttribute('data-lock'))return;P.setAttribute('data-lock','1');var ok=bt.textContent===q.a;bt.className='opt '+(ok?'ok':'no');if(!ok){$$('.opt',P).forEach(function(x){if(x.textContent===q.a)x.className='opt ok'})}
  if(ok){right++;run++}else{miss++}
  $('#ly-x').innerHTML='<div class="fb">'+(ok?'<b>Right.</b> ':'<b>Not that one.</b> ')+esc(q.x)+'</div><button type="button" class="go" id="ly-n">'+(lv==='x'&&miss>=3?'See the run':(lv!=='x'&&qi+1>=qs.length)?'See the result':'Next')+'</button>';
  $('#ly-n').addEventListener('click',function(){P.removeAttribute('data-lock');if(lv==='x'){if(run>ST.best){ST.best=run;save();$('#ly-best').textContent=ST.best}if(miss>=3)return finish();next()}else{qi++;next()}})})})}
function finish(){var h;if(lv==='g'){h='<h4>GOOD: '+right+' of 5.</h4><p>'+(right>=4?'You know the sizes. Try BETTER.':'Read the table once more and come back; the rule of thumb does most of the work.')+'</p>'}
 else if(lv==='b'){var pass=right>=4;if(pass){ST.pass++;save();$('#ly-pass').textContent=ST.pass}h='<h4>BETTER: '+right+' of 5. '+(pass?'A pass.':'Not yet; four is a pass.')+'</h4><p>'+(pass?'Now the endless road.':'Lesson 1 of the class covers all of this. Then try again.')+'</p>'}
 else{ST.runs++;save();h='<h4>BEST: '+run+' in a row.</h4><p>Your best on this device is '+ST.best+'. The road never ends; come back and beat it.</p>'}
 P.innerHTML='<div class="fb">'+h+'<button type="button" class="go" id="ly-again">Again</button> <button type="button" class="ghost" id="ly-l1">Lesson 1: The language of lumber</button></div>';
 $('#ly-again').addEventListener('click',function(){startLv(lv)});$('#ly-l1').addEventListener('click',function(){location.href='/residential-framing-1'})}
$$('.road button').forEach(function(b){b.addEventListener('click',function(){startLv(b.getAttribute('data-lv'))})});

/* the card */
function cardHTML(){return '<h3>THE LUMBER CARD &middot; Keep in the truck</h3><p><b>A 2x4 is 1-1/2 by 3-1/2.</b> The name is the rough size; the real size is what you measure. Rule of thumb for 1x and 2x: take 1/4 off a name under 2, 1/2 off 2 through 6, 3/4 off 8 and up.</p>'+
'<table><tr><th>Name</th><th>Real (dry)</th><th>Name</th><th>Real (dry)</th></tr>'+(function(){var r='';for(var i=0;i<B.length;i+=2){var a=B[i],b=B[i+1];r+='<tr><td><b>'+a.n+'</b></td><td>'+a.t+' x '+a.w+'</td><td>'+(b?'<b>'+b.n+'</b>':'')+'</td><td>'+(b?b.t+' x '+b.w:'')+'</td></tr>'}return r})()+'</table>'+
'<p><b>The stamp, five parts:</b> agency mark &middot; mill number &middot; grade (SEL STR, No.1, No.2, No.3 / CONST, STAND, UTIL / STUD) &middot; species (SPF = spruce-pine-fir, Hem-Fir, DF-L, SYP) &middot; moisture (S-DRY or KD = dried, holds size; S-GRN = green, will shrink).</p>'+
'<p><b>Which grade where:</b> studs: STUD or No.2 &middot; plates, sills, blocking: Standard and Better &middot; joists, rafters, headers: No.2 and Better, per the plan &middot; must look good: No.1 or Select Structural &middot; touching concrete or ground: pressure-treated, fasteners made for it.</p>'+
'<p><b>16 inches on center:</b> stud centers at 0, 16, 32, 48, 64, 80, 96. A 48-inch sheet edge lands on a stud. (24 on center: 0, 24, 48, 72, 96.)</p>'+
'<p><b>Say it at the yard:</b> "Ten two-by-fours, eight foot, stud grade, kiln dried." Name, count, length, grade, dry.</p>'+
'<p class="f">Global Sovereign University &middot; globalsovereignuniversity.org/residential-framing-class &middot; Free &middot; This card teaches; the plan and your local code decide the job. Sizes: PS 20.</p>'}
function printCard(){touch();try{if(window.GSUCount&&typeof GSUCount.tool==='function')GSUCount.tool('lumber card print')}catch(e){}
 var f=document.createElement('iframe');f.setAttribute('aria-hidden','true');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden';document.body.appendChild(f);
 var d=f.contentWindow.document;d.open();d.write('<!doctype html><html><head><meta charset="utf-8"><title>The Lumber Card</title><style>@page{margin:.5in}body{font-family:Arial,Helvetica,sans-serif;color:#000;font-size:12pt;line-height:1.35;margin:0}h3{font-size:16pt;margin:0 0 8px}p{margin:0 0 8px}table{border-collapse:collapse;width:100%;margin:6px 0 10px;font-size:11.5pt}th,td{border:1px solid #000;padding:3px 6px;text-align:left}th{font-size:9pt;text-transform:uppercase}.f{font-size:9pt;margin-top:10px}.card{border:2px dashed #000;padding:16px 18px}</style></head><body><div class="card">'+cardHTML()+'</div></body></html>');d.close();
 setTimeout(function(){try{f.contentWindow.focus();f.contentWindow.print()}catch(e){}setTimeout(function(){try{document.body.removeChild(f)}catch(e){}},4000)},300)}
$('#ly-print').addEventListener('click',printCard);
})();
