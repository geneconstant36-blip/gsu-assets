/* GSU Turn the Engine 1.0.0 (Jan 2 2027). A 2D four-stroke engine the reader turns by hand, for Chapter 1 of Lawn and Garden Equipment.
   Use: <div id="turn-the-engine"></div> then this script. No sound, nothing moves until the reader acts, nothing is stored or sent. Facts: Chapter 1. */
(function(){'use strict';
var root=document.getElementById('turn-the-engine');if(!root||root.getAttribute('data-on'))return;root.setAttribute('data-on','1');
var css='#turn-the-engine{border:2px solid #D4AF37;border-radius:14px;background:#000;color:#f4f1e6;padding:16px;margin:0 0 26px;font:17px/1.5 system-ui,-apple-system,"Segoe UI",Arial,sans-serif}'+
'#turn-the-engine h2{margin:0 0 4px;text-align:center}#turn-the-engine .tte-in{margin:0 0 12px;text-align:center}#turn-the-engine svg{display:block;width:100%;max-width:560px;height:auto;margin:0 auto}'+
'#turn-the-engine .tte-say{min-height:5.6em;margin:10px auto;max-width:620px;text-align:center}#turn-the-engine .tte-say b{color:#F2D272;font-size:20px;display:block}'+
'#turn-the-engine .tte-row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0}#turn-the-engine button{min-height:46px;padding:8px 14px;border-radius:10px;border:2px solid #D4AF37;background:#141414;color:#f4f1e6;font:700 17px/1.2 system-ui,Arial,sans-serif;cursor:pointer}'+
'#turn-the-engine button[aria-pressed=true],#turn-the-engine button.tte-go{background:#D4AF37;color:#000}#turn-the-engine button:focus-visible,#turn-the-engine input:focus-visible{outline:3px solid #fff;outline-offset:2px}'+
'#turn-the-engine label{display:block;text-align:center;font-weight:700}#turn-the-engine input[type=range]{display:block;width:100%;max-width:560px;height:44px;margin:0 auto;accent-color:#D4AF37}#turn-the-engine .tte-h{margin:14px 0 2px;text-align:center;font-weight:700;color:#F2D272}#turn-the-engine [hidden]{display:none!important}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var t=function(x,y,s,a,f){return '<text x="'+x+'" y="'+y+'" text-anchor="'+(a||'middle')+'" fill="'+(f||'#f4f1e6')+'" font-size="24" font-weight="700" font-family="system-ui,Arial,sans-serif">'+s+'</text>';};
root.innerHTML='<h2>Turn the engine yourself</h2><p class="tte-in">Slide to turn the crankshaft. Watch the four strokes. Then take away one pillar and see what the engine does.</p>'+
'<svg viewBox="0 0 560 520" role="img" aria-label="A four-stroke engine cut open: two valves, a spark plug, a piston, a connecting rod and a crankshaft. The words below the picture say what is happening.">'+
'<rect x="14" y="92" width="166" height="46" rx="6" fill="#2b2b2b" stroke="#8a8a8a" stroke-width="3"/><rect x="380" y="92" width="166" height="46" rx="6" fill="#2b2b2b" stroke="#8a8a8a" stroke-width="3"/>'+
'<path d="M180 100H242V150H210V130H180Z" fill="#2b2b2b"/><path d="M380 100H318V150H350V130H380Z" fill="#2b2b2b"/>'+
'<g id="tte-gi"></g><g id="tte-ge"></g>'+t(97,82,'AIR + FUEL')+t(463,82,'EXHAUST')+
'<rect id="tte-gas" x="203" y="152" width="154" height="40"/>'+
'<path d="M190 140V340M370 140V340" stroke="#b9bec4" stroke-width="18" stroke-linecap="round"/><path d="M181 146H205M247 146H313M355 146H379" stroke="#b9bec4" stroke-width="16"/>'+
'<g id="tte-vi"><path d="M226 60V146" stroke="#dfe3e6" stroke-width="7"/><path d="M204 150H248L238 140H214Z" fill="#dfe3e6"/></g><g id="tte-ve"><path d="M334 60V146" stroke="#dfe3e6" stroke-width="7"/><path d="M312 150H356L346 140H322Z" fill="#dfe3e6"/></g>'+
'<rect x="269" y="70" width="22" height="46" rx="3" fill="#f4f1e6"/><rect x="265" y="112" width="30" height="20" fill="#9aa0a6"/><path d="M280 132V156" stroke="#9aa0a6" stroke-width="6"/><path id="tte-wire" d="M280 72C280 30 330 22 372 30" fill="none" stroke="#c0392b" stroke-width="7"/>'+
t(150,34,'SPARK PLUG')+'<path d="M232 30L268 70" stroke="#f4f1e6" stroke-width="2"/>'+
'<g id="tte-sp"><path d="M280 150l-16 20 12-2-8 22 26-28-12 2 10-14z" fill="#fff6b0" stroke="#ffb300" stroke-width="2"/></g>'+
'<circle cx="280" cy="424" r="86" fill="#161616" stroke="#8a8a8a" stroke-width="5"/>'+
'<g id="tte-cr"><path d="M214 428A66 66 0 0 0 346 428L318 410H242Z" fill="#5b6066"/><path d="M262 424L268 372H292L298 424Z" fill="#7b8188"/></g>'+
'<path id="tte-rod" stroke="#c9ced3" stroke-width="18" stroke-linecap="round"/><circle id="tte-pin" r="11" fill="#333" stroke="#eee" stroke-width="3"/><circle cx="280" cy="424" r="12" fill="#333" stroke="#eee" stroke-width="3"/>'+
'<g id="tte-pi"><rect x="202" y="0" width="156" height="62" rx="6" fill="#d7dbdf" stroke="#70757a" stroke-width="2"/><path d="M202 13H358M202 25H358" stroke="#555" stroke-width="5"/><circle cx="280" cy="38" r="9" fill="#333"/></g>'+
'<path id="tte-leak" d="M180 250l-30 -14M180 266l-34 2M380 250l30 -14M380 266l34 2" stroke="#F2D272" stroke-width="5" stroke-linecap="round"/>'+
t(84,300,'PISTON','middle')+'<path d="M136 292L180 292" stroke="#f4f1e6" stroke-width="2"/>'+t(92,500,'CRANKSHAFT')+'<path d="M172 488L204 470" stroke="#f4f1e6" stroke-width="2"/>'+
'<text id="tte-turn" x="470" y="500" text-anchor="middle" fill="#F2D272" font-size="24" font-weight="800" font-family="system-ui,Arial,sans-serif"></text></svg>'+
'<label for="tte-r">Turn the crankshaft</label><input id="tte-r" type="range" min="0" max="719" step="1" value="0">'+
'<div class="tte-say" aria-live="polite"><b id="tte-n"></b><span id="tte-w"></span></div>'+
'<div class="tte-row"><button type="button" class="tte-go" id="tte-play">Pull the rope</button></div>'+
'<p class="tte-h" id="tte-qh">Take away one pillar</p><div class="tte-row" id="tte-f"></div>'+
'<div class="tte-row"><button type="button" id="tte-m">Mystery engine</button></div><p class="tte-in" id="tte-sc" aria-live="polite"></p>';
var $=function(i){return document.getElementById('tte-'+i);},F=['all','fuel','air','spark','compression'],L={all:'All four working',fuel:'No fuel',air:'Blocked air filter',spark:'No spark',compression:'Low compression'},
fault='all',myst=false,done=false,right=0,tries=0,raf=0,used=false,lastKey='';
function tool(){if(used)return;used=true;try{window.dispatchEvent(new CustomEvent('gsu:tool-used',{detail:{tool:'turn-the-engine'}}));}catch(e){}}
F.forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=L[k];b.setAttribute('data-k',k);b.onclick=function(){tool();pick(k);};$('f').appendChild(b);});
var N=['Intake','Compression','Power','Exhaust'];
var W={
all:['The piston goes down. The intake valve is open, and air and fuel come in.','Both valves are closed. The piston goes up and squeezes the mixture.','The spark lights the mixture. It pushes the piston down. This stroke does the work.','The exhaust valve opens. The piston pushes the burned gas out. Then it starts again.'],
fuel:['The piston pulls in air, and no fuel comes with it. Look for an empty tank, a closed valve or a plugged jet.','It squeezes plain air.','The plug sparks, and there is nothing to burn. No push.','Plain air goes out. A plug from this engine comes out dry.'],
air:['The filter is clogged, so too little air gets in. The mixture has too much fuel.','It squeezes a wet, heavy mixture.','It burns badly. The push is weak.','Black smoke goes out. The plug turns black and sooty.'],
spark:['Air and fuel come in.','The mixture is squeezed and ready.','No spark, so nothing lights. No push.','The fuel goes out unburned. The plug comes out wet.'],
compression:['Air and fuel come in.','The mixture leaks away as the piston goes up. The rope pulls too easily.','The spark has too little to light. The engine may not even try.','Almost nothing goes out. Think of a valve, the rings or the head gasket.']};
var Q={intake:['Watch the color of what comes in.','Watch for leaks while it squeezes.','Is there a spark? Is there a push?','What goes out?']};
function hex(k,s){if(s===0)return k==='fuel'?'#2f4858':k==='air'?'#8a6a14':'#3f8f8a';if(s===1)return k==='fuel'?'#3d5f74':k==='air'?'#a67c12':k==='compression'?'#2d5552':'#62b9a8';
 if(s===2)return k==='all'?'#ff7a1a':k==='air'?'#9c4a1a':k==='fuel'?'#3d5f74':k==='spark'?'#3f8f8a':'#2d5552';return k==='all'?'#77777c':k==='air'?'#1c1c1c':k==='fuel'?'#2f4858':k==='spark'?'#3f8f8a':'#39393c';}
function puffs(el,x0,x1,d,c,p){var o='',i,x;for(i=0;i<4;i++){x=x0+(x1-x0)*(((i/4)+p*1.5)%1);o+='<circle cx="'+x.toFixed(1)+'" cy="'+(108+((i%2)*14))+'" r="7" fill="'+c+'" stroke="#fff" stroke-opacity=".35"/>';}el.innerHTML=d?o:'';}
function draw(a){a=((a%720)+720)%720;var s=Math.min(3,Math.floor(a/180)),p=(a%180)/180,r=a*Math.PI/180,cx=280,cy=424,R=52,K=128;
 var px=cx+R*Math.sin(r),py=cy-R*Math.cos(r),wy=py-Math.sqrt(K*K-Math.pow(R*Math.sin(r),2)),top=wy-38;
 $('pi').setAttribute('transform','translate(0 '+top.toFixed(1)+')');$('rod').setAttribute('d','M280 '+wy.toFixed(1)+'L'+px.toFixed(1)+' '+py.toFixed(1));$('pin').setAttribute('cx',px);$('pin').setAttribute('cy',py);$('cr').setAttribute('transform','rotate('+(a%360)+' 280 424)');
 var g=$('gas');g.setAttribute('height',Math.max(4,top-152).toFixed(1));g.setAttribute('fill',hex(fault,s));
 var li=s===0?Math.sin(Math.PI*p)*20:0,le=s===3?Math.sin(Math.PI*p)*20:0;$('vi').setAttribute('transform','translate(0 '+li.toFixed(1)+')');$('ve').setAttribute('transform','translate(0 '+le.toFixed(1)+')');
 $('sp').style.display=(a>=345&&a<=385&&fault!=='spark')?'':'none';$('leak').style.display=(fault==='compression'&&s===1&&p>.15)?'':'none';
 puffs($('gi'),24,232,s===0&&p>.05&&p<.95,hex(fault,0),p*(fault==='air'?.4:1));puffs($('ge'),330,536,s===3&&p>.05&&p<.95,hex(fault,3),p);
 $('turn').textContent='TURN '+(a<360?1:2)+' OF 2';
 var key=s+fault+myst+done;if(key!==lastKey){lastKey=key;$('n').textContent=(s+1)+'. '+N[s];$('w').textContent=myst&&!done?Q.intake[s]:W[fault][s];}
 $('r').setAttribute('aria-valuetext','Stroke '+(s+1)+', '+N[s]);}
function stop(){if(raf)cancelAnimationFrame(raf);raf=0;$('play').textContent='Pull the rope';}
function pick(k){if(myst&&!done){if(k==='all')return;done=true;tries++;var ok=k===fault;if(ok)right++;$('sc').textContent=(ok?'Yes. ':'Not this time. ')+'It was: '+L[fault]+'. You have '+right+' of '+tries+'. Turn the engine again to see why.';$('m').textContent='Another mystery';lastKey='';marks();draw(+$('r').value);return;}
 stop();myst=false;done=false;fault=k;$('sc').textContent='';$('qh').textContent='Take away one pillar';$('m').textContent='Mystery engine';$('r').value=0;marks();draw(0);}
function marks(){[].forEach.call($('f').children,function(b){var k=b.getAttribute('data-k');b.setAttribute('aria-pressed',String((!myst||done)&&k===fault));b.hidden=myst&&!done&&k==='all';});}
$('r').oninput=function(){tool();stop();draw(+this.value);};
$('play').onclick=function(){tool();if(raf){stop();return;}this.textContent='Stop';var a=+$('r').value>=719?0:+$('r').value,last=0,end=a+(fault==='all'?720*4:fault==='air'?720*2:720),hard=end;
 function step(n){if(!last)last=n;var dt=Math.min(50,n-last);last=n;a+=dt*(fault==='all'?.2:.12);$('r').value=Math.floor(a%720);draw(a);if(a<hard){raf=requestAnimationFrame(step);}else{stop();if(!(myst&&!done)){$('n').textContent=fault==='all'?'It runs.':fault==='air'?'It runs badly.':'It will not run.';$('w').textContent=fault==='all'?'Fuel, air, spark and compression are all there. Two turns of the crankshaft give one power stroke.':'One pillar failed: '+L[fault].toLowerCase()+'. '+W[fault][2];lastKey='';}}}
 raf=requestAnimationFrame(step);};
$('m').onclick=function(){tool();stop();var k;do{k=F[1+Math.floor(Math.random()*4)];}while(k===fault&&myst);myst=true;done=false;fault=k;$('qh').textContent='Which pillar is missing?';$('sc').textContent='One pillar has failed. Turn the engine or pull the rope, then choose.';$('r').value=0;lastKey='';marks();draw(0);};
marks();draw(0);
})();
