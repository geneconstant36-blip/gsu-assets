/* GSU THE WALL BENCH v1.0.0 (Dec 10 2026, the AEO chat; pre-approved by the Chancellor 2:21 pm: "Any other phrases with such traffic
   worthy of addressing, I preapprove"). Lives on /residential-framing-class under The Lumber Yard. Answers the biggest framing search
   that reaches this page and was never answered on it: "how to frame a wall" (172 impressions, 10 clicks) and its family, "framing a wall",
   "how to build a wall", "how to frame an interior wall", "how to frame a wall in an existing room", "how to frame a basement wall",
   "how to frame a window", "how far apart are wall studs", "how to measure 16 on center" (Google Ads Search Terms, Sep 11 - Dec 9 2026:
   about 450 impressions across the wall family).
   PARTS: THE WALL (type a length, pick a height, spacing, stud size, where it stands and one opening; the bench draws the wall to scale,
   marks the layout lines at 15-1/4 and every 16, and writes the cut list and the stud count); HOW TO FRAME A WALL in nine steps with
   this wall's numbers in them; the three places a wall stands (exterior, an existing room, a basement) and what changes; THE WALL BENCH on
   the Trifurcation Road (GOOD five layout questions with hints, BETTER five job questions pass at four, BEST endless with the Ouroboros,
   three misses end a run); THE WALL CARD (prints from a clean frame, one page, with this wall's cut list); KEEP GOING.
   FACTS: a dry 2x4 is 1-1/2 by 3-1/2 (PS 20), so the first layout line is at spacing minus 3/4 (15-1/4 for 16 on center) and the stud sits
   past the line; precut studs are 92-5/8 for an 8-foot wall (97-1/8 with a sole plate and a double top plate), 104-5/8 for 9 feet,
   116-5/8 for 10 feet; jack length = rough opening height minus the 1-1/2 sole plate; header length = rough opening width plus 3; wood on
   concrete is pressure treated (IRC R317); nailing follows the fastening schedule (IRC Table R602.3(1): two 16d common end nails through a
   plate into a stud, 16d at 16 inches on center for a sole plate to joists). The class's lessons 3 and 4 teach the same numbers.
   Header sizes here are the common starting point; the span table and the local code decide on a real house. Checked Dec 10 2026.
   Nothing typed is sent anywhere. localStorage: gsu-wb-v1 (best run only). Reports use once per visit as 'wall-bench' (rule 12).
   Mount: <div id="gsu-wb-mount"></div>. Rollback: delete the embed that loads this file. */
(function(){
'use strict';
var OURO='https://cdn.prod.website-files.com/690a4028667a2e2c27b665d0/6afcd946ea95d46e48cda92c_gsu-ouroboros-144.webp';
var m=document.getElementById('gsu-wb-mount');
if(!m){m=document.createElement('div');m.id='gsu-wb-mount';(document.currentScript&&document.currentScript.parentNode||document.body).appendChild(m)}
if(m.getAttribute('data-on'))return;m.setAttribute('data-on','1');
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function $(s,r){return (r||m).querySelector(s)}
function $$(s,r){return [].slice.call((r||m).querySelectorAll(s))}
var ST={best:0,runs:0,pass:0};
try{var raw=localStorage.getItem('gsu-wb-v1');if(raw){var o=JSON.parse(raw);for(var k in o)ST[k]=o[k]}}catch(e){}
function save(){try{localStorage.setItem('gsu-wb-v1',JSON.stringify(ST))}catch(e){}}
var usedSent=false;function touch(){if(usedSent)return;usedSent=true;try{window.dispatchEvent(new CustomEvent('gsu:tool-used',{detail:{tool:'wall-bench'}}))}catch(e){}}

/* ---- numbers ---- */
function frac(x){x=Math.round(x*16)/16;var neg=x<0;x=Math.abs(x);var w=Math.floor(x),r=x-w;var n=Math.round(r*16),d=16;while(n>0&&n%2===0){n/=2;d/=2}
 var s=n?n+'/'+d:'';var out=w===0?(s||'0'):(s?w+'-'+s:String(w));return (neg?'-':'')+out}
function ftin(x){var f=Math.floor(x/12),i=x-f*12;if(f===0)return frac(i)+' in';return f+' ft'+(i>0.01?' '+frac(i)+' in':'')}
function inWord(x){return frac(x)+' in'}
var HEIGHTS={h8:{H:97.125,stud:92.625,name:'8 ft wall (97-1/8 tall, precut studs 92-5/8)'},h9:{H:109.125,stud:104.625,name:'9 ft wall (109-1/8 tall, precut studs 104-5/8)'},h10:{H:121.125,stud:116.625,name:'10 ft wall (121-1/8 tall, precut studs 116-5/8)'}};
var OPEN={none:{name:'No opening'},d36:{name:'Door, 36 in (R.O. 38-1/2 x 82-1/2)',kind:'door',W:38.5,Hr:82.5},d32:{name:'Door, 32 in (R.O. 34-1/2 x 82-1/2)',kind:'door',W:34.5,Hr:82.5},d30:{name:'Door, 30 in (R.O. 32-1/2 x 82-1/2)',kind:'door',W:32.5,Hr:82.5},
 w3648:{name:'Window, R.O. 36 x 48',kind:'win',W:36,Hw:48},w4836:{name:'Window, R.O. 48 x 36',kind:'win',W:48,Hw:36},w3636:{name:'Window, R.O. 36 x 36',kind:'win',W:36,Hw:36},w2436:{name:'Window, R.O. 24 x 36',kind:'win',W:24,Hw:36}};

/* state */
var S={ft:12,inch:0,h:'h8',H:97.125,sp:16,sz:'2x4',where:'ext',op:'none',x0:null,sill:null};

function compute(){
 var L=S.ft*12+S.inch;if(L<36)L=36;if(L>600)L=600;
 var H=S.h==='c'?S.H:HEIGHTS[S.h].H;if(H<60)H=60;if(H<=0||isNaN(H))H=97.125;
 var studLen=H-4.5,studTop=H-3,sp=S.sp,thick=S.sz==='2x6'?5.5:3.5;
 var lines=[];for(var k=0;;k++){var ln=sp-0.75+k*sp;if(ln+1.5>L-1.5+0.001)break;lines.push(ln)}
 var studs=[{x:0,t:'end'}].concat(lines.map(function(x){return {x:x,t:'lay'}})).concat([{x:L-1.5,t:'end'}]);
 var notes=[],op=null;
 var o=OPEN[S.op];
 if(o&&o.kind){
  var W=o.W,Hr=o.kind==='door'?o.Hr:null,sill=null,Hw=null;
  if(o.kind==='win'){Hw=o.Hw;sill=S.sill===null?Math.round((82.5-Hw)*4)/4:S.sill;if(sill<6)sill=6;Hr=sill+Hw;if(Hr>studTop-3){Hr=studTop-3;sill=Hr-Hw;notes.push('The window head was lowered to leave room for a header under the top plate.')}}
  if(Hr>studTop-1.5){Hr=studTop-1.5;notes.push('The rough opening height was lowered to fit under the top plate.')}
  var minX=4.5,maxX=L-W-4.5;
  var x0=S.x0===null?Math.round((L-W)/2*4)/4:S.x0;
  if(maxX<minX){op=null;notes.push('This wall is too short for that opening with a king and a jack on each side. Make the wall longer or the opening smaller.')}
  else{if(x0<minX){x0=minX;notes.push('The opening was moved right so a king and a jack fit between it and the end of the wall.')}if(x0>maxX){x0=maxX;notes.push('The opening was moved left so a king and a jack fit between it and the end of the wall.')}
   var hd;if(S.where==='int'){hd=1.5}else{hd=W<=48?5.5:W<=72?7.25:9.25}
   var hName=S.where==='int'?'one 2x4 laid flat (a non-bearing partition; code allows it, the plan rules)':(W<=48?'two 2x6':W<=72?'two 2x8':'two 2x10')+(thick===3.5?' on edge with a 1/2-inch plywood spacer between them (3-1/2 thick, flush with a 2x4 wall)':' on edge, packed out to the 5-1/2 wall, or an engineered header');
   if(Hr+hd>studTop){hd=studTop-Hr;notes.push('The header fills the space up to the top plate: no cripples above it.')}
   var cripUp=studTop-(Hr+hd);
   var zoneL=x0-3,zoneR=x0+W+3;
   studs=studs.filter(function(s){return s.x+1.5<=zoneL+0.001||s.x>=zoneR-0.001});
   var upPos=lines.filter(function(x){return x>=x0-0.001&&x+1.5<=x0+W+0.001});
   var lowPos=[];
   if(o.kind==='win'){lowPos=upPos.slice();if(lowPos.length===0||lowPos[0]>x0+0.01)lowPos.unshift(x0);if(lowPos[lowPos.length-1]<x0+W-1.5-0.01)lowPos.push(x0+W-1.5)}
   op={kind:o.kind,W:W,Hr:Hr,x0:x0,hd:hd,hName:hName,jack:Hr-1.5,header:W+3,cripUp:cripUp,upPos:upPos,sill:sill,Hw:Hw,lowPos:lowPos,lowLen:sill!==null?sill-3:0}
  }
 }
 var commons=studs.length;
 var sheets=Math.ceil(L/48);
 return {L:L,H:H,studLen:studLen,studTop:studTop,sp:sp,thick:thick,lines:lines,studs:studs,op:op,notes:notes,commons:commons,sheets:sheets}
}

/* ---- drawing ---- */
function svgWall(c){
 var box=$('#wb-draw');var W=Math.max(320,Math.min(960,(box&&box.clientWidth?box.clientWidth:960)-22));var narrow=W<620;
 var pad=narrow?16:34,sc=(W-pad*2)/c.L,hpx=c.H*sc;if(hpx>560){sc=560/c.H;hpx=560}
 var wpx=c.L*sc,ox=pad+(W-pad*2-wpx)/2,oy=40,vh=hpx+oy+76;
 function X(x){return (ox+x*sc).toFixed(1)}function Y(y){return (oy+hpx-y*sc).toFixed(1)}
 var g='',gold='#C9A84C';
 function rect(x,y,w,h,cls){return '<rect x="'+X(x)+'" y="'+Y(y+h)+'" width="'+(w*sc).toFixed(1)+'" height="'+(h*sc).toFixed(1)+'" class="'+cls+'"/>'}
 function txt(x,y,s,cls,anchor){return '<text x="'+x+'" y="'+y+'" class="'+(cls||'')+'"'+(anchor?' text-anchor="'+anchor+'"':'')+'>'+esc(s)+'</text>'}
 g+=rect(0,0,c.L,1.5,'pl')+rect(0,c.H-1.5,c.L,1.5,'pl')+rect(0,c.H-3,c.L,1.5,'pl');
 c.studs.forEach(function(s){g+=rect(s.x,1.5,1.5,c.studLen,'st')});
 if(c.op){var o=c.op;
  g+=rect(o.x0-3,1.5,1.5,c.studLen,'st')+rect(o.x0+o.W+1.5,1.5,1.5,c.studLen,'st');
  g+=rect(o.x0-1.5,1.5,1.5,o.jack,'jk')+rect(o.x0+o.W,1.5,1.5,o.jack,'jk');
  g+=rect(o.x0-1.5,o.Hr,o.W+3,o.hd,'hd');
  if(o.cripUp>0.75)o.upPos.forEach(function(x){g+=rect(x,o.Hr+o.hd,1.5,o.cripUp,'st')});
  if(o.kind==='win'){g+=rect(o.x0,o.sill-1.5,o.W,1.5,'hd');o.lowPos.forEach(function(x){g+=rect(x,1.5,1.5,o.lowLen,'st')})}
  var mid=ox+(o.x0+o.W/2)*sc;
  g+=txt(X(o.x0-2.25),Y(o.Hr*0.85),'K','lb','middle')+txt(X(o.x0+o.W+2.25),Y(o.Hr*0.85),'K','lb','middle');
  g+=txt(X(o.x0-0.75),Y(o.jack*0.18),'J','lb','middle')+txt(X(o.x0+o.W+0.75),Y(o.jack*0.18),'J','lb','middle');
  g+=txt(mid,(parseFloat(Y(o.Hr+o.hd))+parseFloat(Y(o.Hr)))/2+5,o.hd>=3?'HEADER':'H','lb','middle');
  if(o.cripUp*sc>18)g+=txt(mid,Y((o.Hr+o.hd+c.studTop)/2)+4,'C','lb','middle');
  if(o.kind==='win'){if(o.W*sc>60)g+=txt(mid,Y(o.sill-0.75)+4,'SILL','lb','middle');if(o.lowLen*sc>18)g+=txt(mid,Y(o.lowLen/2+1.5)+4,'C','lb','middle')}
  var roS=frac(o.W)+' x '+frac(o.kind==='win'?o.Hw:o.Hr),roY=Y(o.kind==='win'?(o.sill+o.Hr)/2:o.Hr/2);if(narrow){g+=txt(mid,roY-8,'R.O.','ro','middle')+txt(mid,roY+9,roS,'ro','middle')}else{g+=txt(mid,roY,'R.O. '+roS,'ro','middle')}
 }
 /* layout lines on the sole plate */
 c.lines.forEach(function(x,i){var px=X(x);g+='<line x1="'+px+'" y1="'+Y(-0.2)+'" x2="'+px+'" y2="'+(oy+hpx+14)+'" class="ln"/>';if(narrow?(i===0||i===c.lines.length-1):(i<2||i===c.lines.length-1))g+=txt(px,oy+hpx+30,frac(x),'dm','middle')});
 g+='<line x1="'+X(0)+'" y1="'+(oy+hpx+50)+'" x2="'+X(c.L)+'" y2="'+(oy+hpx+50)+'" class="dim"/>';
 if(narrow){g+=txt(ox+wpx/2,oy+hpx+66,ftin(c.L)+' long, '+ftin(c.H)+' tall','dm','middle')+txt(ox+wpx/2,oy+hpx+82,'studs '+inWord(c.studLen)+', '+c.sp+' in on center','dm','middle');vh+=16;g+=txt(ox,oy-16,'first line at '+frac(c.sp-0.75)+'; studs sit PAST the line','dm')}
 else{g+=txt(ox+wpx/2,oy+hpx+66,ftin(c.L)+' long, '+ftin(c.H)+' tall, studs '+inWord(c.studLen)+', '+c.sp+' in on center','dm','middle');g+=txt(ox,oy-16,'studs sit PAST each line; the first line is at '+frac(c.sp-0.75)+' so the stud centers land on '+c.sp+', '+(c.sp*2)+', '+(c.sp*3)+'...','dm')}
 return '<svg viewBox="0 0 '+W+' '+vh+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The wall drawn to scale: sole plate, double top plate, studs on layout, and the opening with its kings, jacks, header and cripples"><style>.pl{fill:#1a160c;stroke:'+gold+';stroke-width:1.2}.st{fill:#111;stroke:'+gold+';stroke-width:1}.jk{fill:#2a2208;stroke:#F2C14E;stroke-width:1}.hd{fill:#3a2d0a;stroke:#F2C14E;stroke-width:1.2}.ln{stroke:#F2C14E;stroke-width:1;stroke-dasharray:3 3}.dim{stroke:'+gold+';stroke-width:1}.lb{fill:#F2C14E;font:bold 13px Arial,Helvetica,sans-serif}.ro{fill:#F5F1E8;font:14px Arial,Helvetica,sans-serif}.dm{fill:#D9D2C5;font:13px Arial,Helvetica,sans-serif}</style>'+g+'</svg>'
}

/* ---- the cut list and the steps ---- */
function cutList(c){
 var r=[],pt=S.where==='bsmt';
 r.push(['Sole plate'+(pt?' (pressure treated)':''),'1 at '+ftin(c.L)+(pt?', PT, on a sill gasket':'')]);
 r.push(['Top plates','2 at '+ftin(c.L)+' (the second one laps the corners and breaks at least 4 ft from a break in the first)']);
 r.push(['Common studs','<b>'+c.commons+'</b> at '+inWord(c.studLen)+(S.h!=='c'?' (precut)':'')+': two ends and '+(c.commons-2)+' on layout']);
 if(c.op){var o=c.op;
  r.push(['King studs','2 at '+inWord(c.studLen)+', full height, one each side of the opening']);
  r.push(['Jack studs (trimmers)','2 at '+inWord(o.jack)+' = rough opening height '+frac(o.Hr)+' minus the 1-1/2 sole plate']);
  r.push(['Header','length '+inWord(o.header)+' = rough opening '+frac(o.W)+' + 3 (1-1/2 on each jack); '+o.hName]);
  if(o.cripUp>0.75)r.push(['Cripples above the header',o.upPos.length+' at '+inWord(o.cripUp)+', on the regular layout so the sheathing still lands on wood']);
  if(o.kind==='win'){r.push(['Rough sill','1 at '+inWord(o.W)+', flat, between the jacks; its top is '+inWord(o.sill)+' off the subfloor']);r.push(['Cripples under the sill',o.lowPos.length+' at '+inWord(o.lowLen)])}
 }
 if(S.where==='ext')r.push(['Sheathing','about '+c.sheets+' sheets of 4x8 (vertical) for this length; every sheet edge lands on a stud center']);
 r.push(['Nails','two 16d through each plate into every stud end; jacks to kings every 16 in; header through the kings, four 16d each end; sole plate to the floor, 16d every 16 in'+(pt?' (concrete screws or pins into a slab, about every 4 ft)':'')]);
 return r
}
function steps(c){
 var o=c.op,sp=c.sp;
 return [
  ['Snap the line','Snap a chalk line on the floor where the sole plate sits ('+ftin(c.L)+' here). Check it from two other walls. A mistake on this line moves the whole wall.'],
  ['Cut the plates, mark them together','Cut three plates at '+ftin(c.L)+'. Lay the sole plate and one top plate side by side, hook the tape on the same end, draw the first line at <b>'+frac(sp-0.75)+'</b>, then every '+sp+' ('+c.lines.slice(0,3).map(frac).join(', ')+'...). Mark an X PAST each line. The stud sits on the X, so its center lands on '+sp+', '+(sp*2)+', '+(sp*3)+' and the sheet edges land on wood.'],
  ['Mark the opening'+(o?'':' (none here)'),o?'Mark K, J and the header on both plates: kings at '+frac(o.x0-3)+' and '+frac(o.x0+o.W+1.5)+', jacks inside them, the rough opening '+frac(o.W)+' wide between the jacks. Cripples above keep the '+sp+'-inch layout.':'No opening on this wall. When there is one, mark K (king), J (jack) and the header on both plates with a letter, so nobody puts a full stud where a jack belongs.'],
  ['Cut and crown the studs','Count: '+c.commons+' common studs'+(o?', 2 kings, 2 jacks at '+inWord(o.jack)+(o.cripUp>0.75?', '+o.upPos.length+' cripples at '+inWord(o.cripUp):'')+(o.kind==='win'?', '+o.lowPos.length+' sill cripples at '+inWord(o.lowLen):''):'')+'. Sight each stud along its edge and turn every crown the same way, so the wall face stays straight for the drywall.'],
  ['Nail it flat on the deck','Set each stud on its X between the plates and drive two 16d nails through the plate into each stud end, both plates. Use the second top plate only after the wall is up'+(S.where==='room'?' (see the existing-room note below)':'')+'.'],
  ['Build the opening in the flat wall',o?'Nail the jacks to the kings. Set the header ('+inWord(o.header)+', '+(o.hd>=3?'two boards and a spacer':'flat 2x4')+') on the jacks and nail through the kings into it. '+(o.cripUp>0.75?'Cripples go above it on layout. ':'')+(o.kind==='win'?'Set the rough sill on its cripples at '+inWord(o.sill)+'. ':'')+'The top of the jacks is the top of the rough opening: '+inWord(o.Hr)+' off the subfloor.':'Nothing to build here. On a wall with a door or window this is where the header goes on its jacks while everything is flat and easy to reach.'],
  ['Square it','Measure both diagonals corner to corner. Equal means square. Push the long corner until they match, then tack a sheet of sheathing or a diagonal brace to hold it.'],
  ['Raise, brace, plumb','Get help. Toe the sole plate to the chalk line, tip the wall up from the top, and brace it at once with a 2x4 from high on the wall to a block nailed to the floor. Plumb it with a level, then fix the brace.'],
  ['Nail it off','Nail the sole plate through the subfloor into the joists, 16d every 16 in. Add the second top plate so it laps the corner and ties the walls together. Every nail here is part of the load path.']
 ]
}
var WHERE={ext:['An exterior or bearing wall','It carries the floors and roof above, so the header sizes come from the span table and the plan, the studs are 16 on center unless the plan says otherwise, and the wall is sheathed with 4x8 sheets whose edges land on stud centers. Raise the exterior walls first, brace them, then the interior walls. Anything that touches concrete (a sill on a slab or a foundation) is pressure treated.'],
 int:['An interior partition (not bearing)','It holds up drywall and doors, not the house. Code lets a non-bearing wall carry a flat 2x4 as a header and, in many cases, 24-inch spacing; the plan rules. The parts, the layout and the nailing are the same as a bearing wall, so build it the same way and it will never be the weak wall.'],
 room:['A new wall in an existing room','A wall tipped up in a finished room jams on the ceiling before it is plumb, and ceilings are rarely level. Measure the height in several places and build the wall 1/4 inch short of the LOWEST point, then shim between the top plate and the ceiling and nail through the shims. Or nail the plates in place first (find the joists; add blocking between them if the wall runs parallel) and toenail each stud with three or four 8d nails a side. Use a single top plate; the second is not needed when the plates are nailed to the joists.'],
 bsmt:['A basement wall on concrete','The sole plate is pressure treated on a foam sill gasket, fastened to the slab with concrete screws or powder-driven pins about every 4 feet. Hold the new wall 1/2 to 1 inch off the foundation wall so the framing never touches damp concrete (rigid foam against the foundation first is better still). The top plate nails to the joists above, or to blocking between them. Basement ceilings vary, so measure the height at each end and use the shorter.']};

/* ---- bench questions ---- */
function pick(arr,n){var a=arr.slice(),o=[];while(o.length<n&&a.length){o.push(a.splice(Math.floor(Math.random()*a.length),1)[0])}return o}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function ri(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function mc(q,a,wrong,h,x){var o=shuffle([a].concat(wrong.filter(function(w,i,arr){return w!==a&&arr.indexOf(w)===i}).slice(0,3)));return {q:q,a:a,o:o,h:h||'',x:x}}
function qFirstLine(h){var sp=Math.random()<0.7?16:24;return mc('Studs are '+sp+' inches on center. Where does the FIRST layout line go?',frac(sp-0.75),[String(sp),frac(sp-1.5),frac(sp+0.75)],h?'A 2x4 is 1-1/2 thick, so its center is 3/4 in from its edge.':'',
 'The stud sits past the line, so the line goes at '+sp+' minus 3/4 = '+frac(sp-0.75)+'. Then the stud center lands on '+sp+' exactly.')}
function qNth(h){var sp=Math.random()<0.7?16:24,n=ri(2,7);var a=frac(sp-0.75+(n-1)*sp);return mc('At '+sp+' on center, where is layout line number '+n+'?',a,[frac(sp*n),frac(sp*n-0.75+sp),frac(sp*(n-1))],h?'First line at '+frac(sp-0.75)+', then add '+sp+' each time.':'',
 'Line '+n+' is at '+frac(sp-0.75)+' + '+(n-1)+' x '+sp+' = '+a+'. The stud past it is centered on '+(sp*n)+'.')}
function qStuds(h){var ft=ri(6,20),L=ft*12,sp=Math.random()<0.75?16:24;var n=0;for(var k=0;;k++){var ln=sp-0.75+k*sp;if(ln+1.5>L-1.5+0.001)break;n++}var a=String(n+2);
 return mc('A '+ft+'-foot wall, '+sp+' on center, no openings. How many studs, end to end?',a,[String(n+1),String(n+3),String(n+4),String(n)],h?'Count the layout lines, then add the two end studs.':'','There are '+n+' layout lines between the ends, plus a stud at each end: '+a+'. Corners and openings add more.')}
function qJack(h){var ro=[80,82,82.5,84,96][ri(0,4)];var a=frac(ro-1.5);return mc('The rough opening is '+frac(ro)+' tall. How long are the jack studs?',a,[frac(ro),frac(ro-4),frac(ro+1.5),frac(ro-3)],h?'The jacks stand on the sole plate; the header sits on the jacks.':'',
 'Jack = rough opening height minus the 1-1/2 sole plate = '+a+'. The header\'s height matters for the cripples above it, not the jacks below it.')}
function qHeader(h){var ro=[32.5,34.5,36,38.5,48,60,72][ri(0,6)];var a=frac(ro+3);return mc('The rough opening is '+frac(ro)+' wide. How long is the header?',a,[frac(ro),frac(ro+1.5),frac(ro+6),frac(ro+4)],h?'It bears 1-1/2 on a jack at each end.':'',
 'Header = rough opening width + 3 = '+a+'. One and a half inches of bearing on each jack.')}
function qStudLen(h){var H=[97.125,109.125,121.125,96,108][ri(0,4)];var a=frac(H-4.5);return mc('A wall is '+frac(H)+' tall with a sole plate and a double top plate. How long are the studs?',a,[frac(H-3),frac(H-1.5),frac(H),frac(H-6)],h?'Three plates, 1-1/2 each.':'',
 'Three plates take 4-1/2 inches: '+frac(H)+' minus 4-1/2 = '+a+(H===97.125?'. That is the precut stud at the yard.':'.'))}
var FACTS=[
 {q:'Which member sits on top of the jack studs?',a:'The header',o:['The header','The king stud','The sole plate','A cripple'],x:'The header rests on the jacks, so the top of the jacks is the top of the rough opening.'},
 {q:'Why does the first layout line go at 15-1/4 and not 16?',a:'So the stud CENTER lands on 16',o:['So the stud CENTER lands on 16','To leave room for the end stud','Because tapes start at 3/4','So the drywall overlaps'],x:'The stud sits past the line. Its center is 3/4 in from its edge, so a line at 15-1/4 puts the center on 16 and the sheet edge on wood.'},
 {q:'Which plate is pressure treated in a basement wall?',a:'The sole plate on the concrete',o:['The sole plate on the concrete','The top plate','Both top plates','None of them'],x:'Wood that touches concrete is pressure treated (IRC R317). The plates in the air are ordinary lumber.'},
 {q:'A wall framed flat is square when...',a:'Both diagonals measure the same',o:['Both diagonals measure the same','The studs are all crowned up','The plates are the same length','A level reads plumb on one stud'],x:'Equal diagonals, corner to corner, mean square. Push the long corner until they match.'},
 {q:'How many 16d nails go through a plate into each stud end?',a:'Two',o:['Two','One','Four','Six'],x:'Two 16d common end nails through the plate into the stud end, top and bottom (the fastening schedule, IRC Table R602.3(1)).'},
 {q:'Cripples above a header are placed...',a:'On the regular 16-inch layout',o:['On the regular 16-inch layout','Only at the two ends of the header','Wherever they are easiest to nail','Every 8 inches'],x:'They keep the layout going so the sheathing still lands on wood above the opening.'},
 {q:'A new wall tipped up in a finished room jams on the ceiling because...',a:'It swings on its diagonal and ceilings are not level',o:['It swings on its diagonal and ceilings are not level','Studs expand when they stand up','The sole plate is too thick','The chalk line was snapped wrong'],x:'Build it 1/4 in short of the lowest ceiling point and shim the top, or nail the plates up first and toenail the studs.'},
 {q:'Which studs run the full height beside a door?',a:'The kings',o:['The kings','The jacks','The cripples','The trimmers'],x:'Kings run full height and hold the assembly in line; the jacks (trimmers) stop under the header.'},
 {q:'What lands on a stud center when the studs are 16 on center?',a:'The edge of every 4x8 sheet',o:['The edge of every 4x8 sheet','The middle of every sheet','The electrical boxes','The second top plate'],x:'48 is three times 16, so each sheet edge lands on the middle of a stud and can be nailed.'},
 {q:'Which wall goes up first?',a:'The exterior walls',o:['The exterior walls','The closet walls','The longest interior wall','Whichever is nearest the door'],x:'Raise and brace the exterior walls, check the corners, then the interior walls.'}
];
function factQ(f){return {q:f.q,a:f.a,o:shuffle(f.o),h:'',x:f.x}}
function goodSet(){return [qFirstLine(true),qNth(true),qStuds(true),qJack(true),factQ(pick(FACTS,1)[0])]}
function betterSet(){return shuffle([qHeader(false),qStudLen(false),qStuds(false)].concat(pick(FACTS,2).map(factQ)))}
function bestQ(){var r=Math.random();if(r<0.15)return qFirstLine(false);if(r<0.3)return qNth(false);if(r<0.45)return qStuds(false);if(r<0.58)return qJack(false);if(r<0.7)return qHeader(false);if(r<0.8)return qStudLen(false);return factQ(pick(FACTS,1)[0])}

/* ---- CSS and layout ---- */
var CSS='.wb{background:#000;color:#F5F1E8;font-family:Georgia,"Times New Roman",serif;font-size:18px;line-height:1.55;padding:36px max(16px,env(safe-area-inset-left,0px)) 40px max(16px,env(safe-area-inset-right,0px))}.wb *{box-sizing:border-box}.wb .w{max-width:1000px;margin:0 auto}.wb .lab{font-size:13px;letter-spacing:.16em;text-transform:uppercase;color:#C9A84C;margin:0 0 8px;font-family:Arial,Helvetica,sans-serif}.wb h2{font-size:clamp(28px,4.4vw,42px);line-height:1.1;color:#F2C14E;margin:0 0 10px}.wb h3{font-size:22px;color:#F2C14E;margin:0 0 8px}.wb h4{font-size:18px;color:#fff;margin:0 0 6px}.wb p{margin:0 0 12px;max-width:70ch}.wb a{color:#F2C14E}.wb b{color:#fff}.wb section{padding:30px 0 0;margin-top:30px;border-top:1px solid rgba(201,168,76,.35)}.wb .lede{font-size:clamp(19px,2.4vw,23px);color:#fff;max-width:50ch}.wb .ctl{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px 14px;margin:14px 0 16px;border:1px solid rgba(201,168,76,.35);border-radius:10px;padding:14px}.wb label{display:block;font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#C9A84C;margin:0 0 4px}.wb input,.wb select{width:100%;background:#000;color:#fff;border:1px solid rgba(201,168,76,.6);border-radius:6px;padding:8px 9px;font:16px Arial,Helvetica,sans-serif}.wb input:focus,.wb select:focus{outline:2px solid #F2C14E;outline-offset:1px}.wb .row2{display:grid;grid-template-columns:1fr 1fr;gap:6px}.wb .draw{border:1.5px solid #C9A84C;border-radius:10px;padding:10px;background:#000}.wb svg{width:100%;height:auto;display:block}.wb .note{font-size:16px;color:#D9D2C5}.wb .warn{color:#F2C14E;font-size:16px}.wb table{border-collapse:collapse;width:100%;font-size:16px;margin:8px 0 12px}.wb th,.wb td{border-bottom:1px solid rgba(201,168,76,.3);padding:7px 8px;text-align:left;vertical-align:top}.wb th{color:#C9A84C;font-family:Arial,Helvetica,sans-serif;font-size:13px;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}.wb ol{margin:0;padding:0 0 0 22px}.wb ol li{margin:0 0 12px;max-width:72ch}.wb ol li b.t{color:#F2C14E}.wb .two{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px}.wb .box{border:1px solid rgba(201,168,76,.35);border-radius:8px;padding:14px 16px}.wb .box[aria-current="true"]{border-color:#F2C14E;box-shadow:0 0 0 1px #F2C14E inset}.wb .box p{margin:0;font-size:16.5px}.wb button{cursor:pointer;font-family:Arial,Helvetica,sans-serif;font-size:16px;border-radius:6px}.wb .road{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:12px 0}.wb .road button{background:#000;color:#fff;border:1px solid rgba(201,168,76,.55);padding:14px;text-align:left;font-size:16px;line-height:1.3}.wb .road button b{display:block;font-size:19px;color:#F2C14E;margin-bottom:4px}.wb .road button:hover{border-color:#F2C14E}.wb .road button[aria-pressed="true"]{background:#C9A84C;color:#000}.wb .road button[aria-pressed="true"] b{color:#000}.wb .ouro{display:flex;align-items:center;gap:12px;margin:6px 0 14px}.wb .ouro img{width:56px;height:56px;flex:0 0 56px}.wb .opts{display:grid;gap:8px;margin:10px 0}.wb .opt{background:#000;color:#fff;border:1px solid rgba(201,168,76,.55);padding:12px 14px;text-align:left;font-size:17px;font-family:Georgia,serif}.wb .opt:hover{border-color:#F2C14E;color:#F2C14E}.wb .opt.ok{background:#C9A84C;color:#000;border-color:#C9A84C}.wb .opt.no{border-color:#c0392b;color:#F5F1E8}.wb .go{background:#C9A84C;color:#000;border:1px solid #C9A84C;padding:12px 20px;font-weight:700;font-size:17px}.wb .go:hover{background:#F2C14E}.wb .ghost{background:#000;color:#F2C14E;border:1px solid rgba(201,168,76,.6);padding:12px 18px}.wb .fb{border:1px solid rgba(201,168,76,.35);border-radius:8px;padding:12px 14px;margin:10px 0}.wb .small{font-size:15px;color:#D9D2C5}.wb .keep{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}.wb .keep a{display:block;border:1px solid rgba(201,168,76,.45);border-radius:8px;padding:14px;color:#F5F1E8;text-decoration:none;font-size:16px;line-height:1.4}.wb .keep a b{display:block;color:#F2C14E;font-size:18px;margin-bottom:4px}.wb .keep a:hover{border-color:#F2C14E}@media(max-width:700px){.wb{font-size:17px;padding-top:28px}.wb .ctl{grid-template-columns:1fr 1fr}}@media print{.wb{display:none}}';
var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);

function sel(id,opts,val){return '<select id="'+id+'">'+Object.keys(opts).map(function(k){return '<option value="'+k+'"'+(k===val?' selected':'')+'>'+esc(typeof opts[k]==='string'?opts[k]:opts[k].name)+'</option>'}).join('')+'</select>'}
var WHERE_OPTS={ext:'Exterior / bearing',int:'Interior, not bearing',room:'In an existing room',bsmt:'Basement, on concrete'};
var HOPTS={h8:'8 ft (studs 92-5/8)',h9:'9 ft (studs 104-5/8)',h10:'10 ft (studs 116-5/8)',c:'Other (type it)'};
m.innerHTML='<div class="wb" id="wall-bench"><div class="w">'+
'<p class="lab">Free &middot; nothing to sign up for &middot; works on a phone at the lumber yard</p><h2>The Wall Bench</h2>'+
'<p class="lede">How to frame a wall, with your wall\'s numbers in it. Type the length, pick the height and one opening, and the bench draws the wall to scale, marks the layout and writes the cut list.</p>'+
'<div class="ctl">'+
'<div><label for="wb-ft">Wall length</label><div class="row2"><input id="wb-ft" type="number" min="3" max="50" step="1" value="12" aria-label="feet"><input id="wb-in" type="number" min="0" max="11" step="1" value="0" aria-label="inches"></div><span class="small">feet / inches</span></div>'+
'<div><label for="wb-h">Height</label>'+sel('wb-h',HOPTS,'h8')+'<input id="wb-hc" type="number" min="60" max="180" step="0.125" value="97.125" style="display:none;margin-top:6px" aria-label="wall height in inches"></div>'+
'<div><label for="wb-sp">Stud spacing</label><select id="wb-sp"><option value="16">16 in on center</option><option value="24">24 in on center</option></select></div>'+
'<div><label for="wb-sz">Stud size</label><select id="wb-sz"><option value="2x4">2x4</option><option value="2x6">2x6</option></select></div>'+
'<div><label for="wb-where">Where it stands</label>'+sel('wb-where',WHERE_OPTS,'ext')+'</div>'+
'<div><label for="wb-op">One opening</label>'+sel('wb-op',OPEN,'none')+'</div>'+
'<div id="wb-posw" style="display:none"><label for="wb-x0">Opening starts at (in from left)</label><input id="wb-x0" type="number" min="0" step="0.25"></div>'+
'<div id="wb-sillw" style="display:none"><label for="wb-sill">Sill height (in off the floor)</label><input id="wb-sill" type="number" min="6" step="0.25"></div>'+
'</div>'+
'<div class="draw" id="wb-draw"></div><div id="wb-notes"></div>'+
'<section><p class="lab">The cut list</p><h3 id="wb-cl-h">What this wall takes</h3><table id="wb-cl"></table><p class="note">Studs here are counted end to end for one straight wall. Corners, a wall that meets this one, and a second opening add studs: plan two or three extra per corner and three per added opening.</p></section>'+
'<section><p class="lab">The method</p><h3>How to frame a wall, in nine steps</h3><ol id="wb-steps"></ol></section>'+
'<section><p class="lab">Where the wall stands</p><h3>Three places a wall goes, and what changes</h3><div class="two" id="wb-where-box"></div></section>'+
'<section id="wb-bench"><p class="lab">Practice &middot; The Trifurcation Road</p><h3>The Wall Bench challenge</h3><p>Good, Better, Best. Best never ends.</p>'+
'<div class="road"><button type="button" data-lv="g"><b>GOOD</b>Five layout questions. A hint with each.</button><button type="button" data-lv="b"><b>BETTER</b>Five job questions. No hints. Four right is a pass.</button><button type="button" data-lv="x"><b>BEST</b>Endless. Three misses end the run. How many in a row?</button></div>'+
'<div class="ouro"><img src="'+OURO+'" alt="The Ouroboros, the sign of a challenge with no end" width="56" height="56" loading="lazy"><p class="small" style="margin:0">BEST never ends. Your best run: <span id="wb-best">'+ST.best+'</span>. BETTER passes: <span id="wb-pass">'+ST.pass+'</span>. Kept on this device only.</p></div>'+
'<div id="wb-play"></div></section>'+
'<section><p class="lab">Take it to the job</p><h3>The Wall Card</h3><p>The nine steps, the layout rule, the nailing and this wall\'s cut list on one page. Print it and tape it to the saw horse.</p><button type="button" class="go" id="wb-print">Print the Wall Card</button></section>'+
'<section><p class="lab">Keep going</p><h3>Now that you can see the wall</h3><div class="keep">'+
'<a href="/residential-framing-3"><b>Lesson 3: Wall framing 101</b>Plates, studs, kings, jacks, headers and cripples, and the rough opening arithmetic. Free.</a>'+
'<a href="/residential-framing-4"><b>Lesson 4: Wall layout and assembly</b>The chalk line, pulling layout, corners, building flat, raising and bracing. Free.</a>'+
'<a href="#lumber-yard"><b>The Lumber Yard</b>Why a 2x4 is 1-1/2 by 3-1/2, every size drawn to scale, the grade stamp in plain words.</a>'+
'<a href="/trades-geometry-class"><b>Trades Geometry class</b>Diagonals, squares and the math under every cut, with a free certificate exam.</a>'+
'<a href="https://read.globalsovereignuniversity.org/residential-framing-reader.html"><b>Read Chapter 1 free</b>Residential Framing, the book behind the class, read aloud if you like.</a>'+
'<a href="https://constantgene.gumroad.com/l/residential-framing"><b>Buy the ebook from GSU, $3.99</b>PDF and EPUB. The book is how the Foundation pays for the free class.</a>'+
'</div></section>'+
'<div class="small" style="margin-top:22px">Sizes: American Softwood Lumber Standard PS 20. Nailing: the fastening schedule, IRC Table R602.3(1). Wood on concrete: IRC R317. Precut stud lengths as sold. Checked December 10, 2026. This bench teaches; the header sizes are the common starting point, and the plan, the span tables and your local code decide the job.</div>'+
'</div></div>';

/* ---- render ---- */
var C=null;
function render(){
 C=compute();
 $('#wb-draw').innerHTML=svgWall(C);
 $('#wb-notes').innerHTML=C.notes.length?'<p class="warn" style="margin-top:10px">'+C.notes.map(esc).join(' ')+'</p>':'';
 $('#wb-cl-h').textContent='What this wall takes: '+ftin(C.L)+', '+(S.sz)+' studs, '+C.sp+' on center'+(C.op?', one '+(C.op.kind==='door'?'door':'window'):'');
 $('#wb-cl').innerHTML=cutList(C).map(function(r){return '<tr><th>'+esc(r[0])+'</th><td>'+r[1]+'</td></tr>'}).join('');
 $('#wb-steps').innerHTML=steps(C).map(function(s){return '<li><b class="t">'+esc(s[0])+'.</b> '+s[1]+'</li>'}).join('');
 $('#wb-where-box').innerHTML=Object.keys(WHERE).map(function(k){return '<div class="box" aria-current="'+(k===S.where?'true':'false')+'"><h4>'+esc(WHERE[k][0])+'</h4><p>'+esc(WHERE[k][1])+'</p></div>'}).join('');
}
function readCtl(){
 S.ft=parseInt($('#wb-ft').value,10)||0;S.inch=parseInt($('#wb-in').value,10)||0;if(S.inch<0)S.inch=0;if(S.inch>11)S.inch=11;
 S.h=$('#wb-h').value;$('#wb-hc').style.display=S.h==='c'?'block':'none';if(S.h==='c'){S.H=parseFloat($('#wb-hc').value)||97.125}
 S.sp=parseInt($('#wb-sp').value,10);S.sz=$('#wb-sz').value;S.where=$('#wb-where').value;S.op=$('#wb-op').value;
 var o=OPEN[S.op];$('#wb-posw').style.display=o&&o.kind?'block':'none';$('#wb-sillw').style.display=o&&o.kind==='win'?'block':'none';
}
function onChange(ev){var id=ev&&ev.target&&ev.target.id;
 if(id==='wb-op'){S.x0=null;S.sill=null}
 if(id==='wb-x0'){var v=parseFloat($('#wb-x0').value);S.x0=isNaN(v)?null:v}
 if(id==='wb-sill'){var w=parseFloat($('#wb-sill').value);S.sill=isNaN(w)?null:w}
 readCtl();render();
 if(C.op){if(id!=='wb-x0')$('#wb-x0').value=C.op.x0;if(C.op.kind==='win'&&id!=='wb-sill')$('#wb-sill').value=C.op.sill}
 if(ev)touch()}
$$('input,select',$('.ctl')).forEach(function(el){el.addEventListener('change',onChange);el.addEventListener('input',onChange)});
readCtl();render();
var rsz=null;window.addEventListener('resize',function(){clearTimeout(rsz);rsz=setTimeout(function(){if(C)$('#wb-draw').innerHTML=svgWall(C)},150)});

/* ---- bench ---- */
var P=$('#wb-play'),lv='',qs=[],qi=0,right=0,miss=0,run=0;
function startLv(l){lv=l;qi=0;right=0;miss=0;run=0;$$('.road button').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-lv')===l?'true':'false')});qs=l==='g'?goodSet():l==='b'?betterSet():[];touch();next()}
function next(){var q;if(lv==='x'){q=bestQ()}else{if(qi>=qs.length)return finish();q=qs[qi]}
 P.innerHTML='<div class="fb"><b>'+(lv==='x'?'Run: '+run+' in a row &middot; misses '+miss+' of 3':'Question '+(qi+1)+' of '+qs.length+' &middot; right so far: '+right)+'</b></div><h4>'+esc(q.q)+'</h4>'+(q.h?'<p class="note">Hint: '+esc(q.h)+'</p>':'')+'<div class="opts">'+q.o.map(function(o){return '<button type="button" class="opt">'+esc(o)+'</button>'}).join('')+'</div><div id="wb-x"></div>';
 $$('.opt',P).forEach(function(bt){bt.addEventListener('click',function(){if(P.getAttribute('data-lock'))return;P.setAttribute('data-lock','1');var ok=bt.textContent===q.a;bt.className='opt '+(ok?'ok':'no');if(!ok){$$('.opt',P).forEach(function(x){if(x.textContent===q.a)x.className='opt ok'})}
  if(ok){right++;run++}else{miss++}
  $('#wb-x').innerHTML='<div class="fb">'+(ok?'<b>Right.</b> ':'<b>Not that one.</b> ')+esc(q.x)+'</div><button type="button" class="go" id="wb-n">'+(lv==='x'&&miss>=3?'See the run':(lv!=='x'&&qi+1>=qs.length)?'See the result':'Next')+'</button>';
  $('#wb-n').addEventListener('click',function(){P.removeAttribute('data-lock');if(lv==='x'){if(run>ST.best){ST.best=run;save();$('#wb-best').textContent=ST.best}if(miss>=3)return finish();next()}else{qi++;next()}})})})}
function finish(){var h;if(lv==='g'){h='<h4>GOOD: '+right+' of 5.</h4><p>'+(right>=4?'You can pull layout. Try BETTER.':'Read the nine steps once more; the 15-1/4 rule does most of the work.')+'</p>'}
 else if(lv==='b'){var pass=right>=4;if(pass){ST.pass++;save();$('#wb-pass').textContent=ST.pass}h='<h4>BETTER: '+right+' of 5. '+(pass?'A pass.':'Not yet; four is a pass.')+'</h4><p>'+(pass?'Now the endless road.':'Lessons 3 and 4 of the class cover all of this. Then try again.')+'</p>'}
 else{ST.runs++;save();h='<h4>BEST: '+run+' in a row.</h4><p>Your best on this device is '+ST.best+'. The road never ends; come back and beat it.</p>'}
 P.innerHTML='<div class="fb">'+h+'<button type="button" class="go" id="wb-again">Again</button> <button type="button" class="ghost" id="wb-l4">Lesson 4: Wall layout and assembly</button></div>';
 $('#wb-again').addEventListener('click',function(){startLv(lv)});$('#wb-l4').addEventListener('click',function(){location.href='/residential-framing-4'})}
$$('.road button').forEach(function(b){b.addEventListener('click',function(){startLv(b.getAttribute('data-lv'))})});

/* ---- the card ---- */
function strip(s){return String(s).replace(/<[^>]+>/g,'')}
function cardHTML(){var c=C||compute();
 return '<h3>THE WALL CARD &middot; '+esc(ftin(c.L))+' x '+esc(ftin(c.H))+', '+esc(S.sz)+' at '+c.sp+' on center'+(c.op?', one '+(c.op.kind==='door'?'door':'window')+' R.O. '+esc(frac(c.op.W))+' x '+esc(frac(c.op.kind==='win'?c.op.Hw:c.op.Hr)):'')+'</h3>'+
 '<p><b>Layout rule:</b> hook the tape on the end of the plate, first line at <b>'+esc(frac(c.sp-0.75))+'</b>, then every '+c.sp+'. X past the line; the stud sits on the X; centers land on '+c.sp+', '+(c.sp*2)+', '+(c.sp*3)+'. Mark both plates side by side. K = king, J = jack, C = cripple.</p>'+
 '<table><tr><th>Member</th><th>This wall</th></tr>'+cutList(c).map(function(r){return '<tr><td><b>'+esc(r[0])+'</b></td><td>'+esc(strip(r[1]))+'</td></tr>'}).join('')+'</table>'+
 '<p><b>Nine steps:</b> '+steps(c).map(function(s,i){return (i+1)+'. '+esc(s[0])}).join(' &middot; ')+'.</p>'+
 '<p><b>Arithmetic:</b> stud = wall height minus 4-1/2 (three plates) &middot; jack = R.O. height minus 1-1/2 &middot; header = R.O. width plus 3 &middot; door R.O. = door width plus about 2 to 2-1/2 &middot; window R.O. from the maker\'s sheet &middot; square = equal diagonals.</p>'+
 '<p><b>Where it stands:</b> '+esc(WHERE[S.where][0])+'. '+esc(WHERE[S.where][1])+'</p>'+
 '<p class="f">Global Sovereign University &middot; globalsovereignuniversity.org/residential-framing-class &middot; Free &middot; This card teaches; the plan, the span tables and your local code decide the job. Nailing: IRC Table R602.3(1).</p>'}
function printCard(){touch();try{if(window.GSUCount&&typeof GSUCount.tool==='function')GSUCount.tool('wall card print')}catch(e){}
 var f=document.createElement('iframe');f.setAttribute('aria-hidden','true');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden';document.body.appendChild(f);
 var d=f.contentWindow.document;d.open();d.write('<!doctype html><html><head><meta charset="utf-8"><title>The Wall Card</title><style>@page{margin:.5in}body{font-family:Arial,Helvetica,sans-serif;color:#000;font-size:11.5pt;line-height:1.35;margin:0}h3{font-size:15pt;margin:0 0 8px}p{margin:0 0 8px}table{border-collapse:collapse;width:100%;margin:6px 0 10px;font-size:10.5pt}th,td{border:1px solid #000;padding:3px 6px;text-align:left;vertical-align:top}th{font-size:9pt;text-transform:uppercase}.f{font-size:9pt;margin-top:10px}.card{border:2px dashed #000;padding:16px 18px}</style></head><body><div class="card">'+cardHTML()+'</div></body></html>');d.close();
 setTimeout(function(){try{f.contentWindow.focus();f.contentWindow.print()}catch(e){}setTimeout(function(){try{document.body.removeChild(f)}catch(e){}},4000)},300)}
$('#wb-print').addEventListener('click',printCard);
})();
