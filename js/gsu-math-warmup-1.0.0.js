/* GSU MATH WARM-UP 1.0.0 (Dec 25 2026, Claude, for the Chancellor: "I would ask that you invest the time and effort on other pages").
   WHY: in the 28 days to Dec 25 the grade 4, 6 and 7 math class pages were opened 425 times and a tool was used 16 times.
   On a phone the first thing to try sat more than three screens down. This puts one real question right under the title.
   Trifurcation Road: Good = 5 questions; Better = 10, one from every lesson; Best = never ends (the Ouroboros).
   Every question is written fresh from rules and numbers. A miss gives a hint and a second try, then the worked answer.
   At the end it names the lesson to start with. Scores stay on the learner's own device. Counts: tool "math-warmup"; micro finish "warm-up grade N good/better", "warm-up grade N best 10".
   Runs only on /grade-4-math-class, /grade-6-math-class, /grade-7-math-class. Grades 5 and 8 are left without it on purpose, to compare.
   Rollback: remove its one script line from each page's footer code. */
(function(){
'use strict';
var m=/\/grade-([467])-math-class\/?$/.exec(location.pathname);if(!m||document.getElementById('gsu-warm'))return;
var G=+m[1],h1=document.querySelector('h1');if(!h1)return;
function R(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function P(a){return a[R(0,a.length-1)]}
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function N(n){var s=Math.abs(n),t=(Math.round(s*100)/100).toString().split('.');t[0]=t[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');return(n<0?'−':'')+t.join('.')}
function D(n){var s=Math.abs(n),c=Math.round(s*100)%100;return(n<0?'−':'')+'$'+(c?N(Math.floor(s+1e-9))+'.'+(c<10?'0':'')+c:N(Math.round(s)))}
function F(a,b){return a+'/'+b}
function S(a,b){var g=gcd(a,b);return F(a/g,b/g)}
function T(t){t=((t%720)+720)%720;var h=Math.floor(t/60)||12,n=t%60;return h+':'+(n<10?'0':'')+n}
var L={
4:['The Classroom Store','The Festival Planner','The Pet Shop Owner','The Recipe Master','The Construction Crew','The Sports League Manager','The Savings Account','The Delivery Driver','The Garden Designer','The Business Plan'],
6:['The Nutritionist','The Banker','The Architect','The Recipe Developer','The Data Journalist','The Map Maker','The Stock Trader','The Event Planner','The Climate Scientist','The Entrepreneur'],
7:['The Bookkeeper','The Carpenter','The Farm Manager','The Shop Owner','The Event Planner','The Logistics Coordinator','The Architect','The Water Engineer','The Wildlife Biologist','The Safety Engineer']}[G];
var BOOK={4:['4th-grade-math-workbook','4th Grade Math Workbook'],6:['6th-grade-math-workbook','6th Grade Math Workbook'],7:['7th-grade-math-workbook','7th Grade Math Workbook']}[G];
/* each maker returns {q,a,w:[wrong answers built from common slips],h:hint,x:worked answer} */
var Q={
4:[
function(){var p=R(1,4)*100+R(1,19)*5,c=500-p;return{q:'A toy costs '+D(p/100)+'. You pay with a $5 bill. How much change do you get?',a:D(c/100),w:[D((c+100)/100),D((c+10)/100),D((c>10?c-5:c+20)/100)],h:'Count up from '+D(p/100)+' to $5.00.',x:'$5.00 − '+D(p/100)+' = '+D(c/100)+'.'}},
function(){var a=R(3,9),b=R(12,29);return{q:'You set up '+a+' rows of '+b+' chairs. How many chairs is that?',a:N(a*b),w:[N(a*b+a),N(a*b-10),N(a+b)],h:'Split '+b+' into '+Math.floor(b/10)*10+' and '+b%10+'. Multiply each part by '+a+', then add.',x:a+' × '+Math.floor(b/10)*10+' = '+a*Math.floor(b/10)*10+', and '+a+' × '+b%10+' = '+a*(b%10)+'. Together that is '+a*b+'.'}},
function(){var f=P([[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5]]),k=R(2,4),a=f[0],b=f[1];return{q:'Which fraction is equal to '+F(a,b)+'?',a:F(a*k,b*k),w:[F(a+k,b+k),F(a*k,b*k+1),F(a*k+1,b*k)],h:'Multiply the top and the bottom by the same number.',x:'Multiply top and bottom by '+k+': '+F(a,b)+' = '+F(a*k,b*k)+'.'}},
function(){var w=R(1,4),d=P([2,3,4,5]),n=R(1,d-1);return{q:'A recipe needs '+w+' and '+F(n,d)+' cups of flour. Your only scoop holds '+F(1,d)+' cup. How many scoops do you need?',a:N(w*d+n),w:[N(w*d),N(w+n),N(w*d+n+1)],h:'Each whole cup is '+d+' scoops.',x:w+' whole cup'+(w>1?'s are ':' is ')+w*d+' scoops. Add '+n+' more to get '+(w*d+n)+'.'}},
function(){var l=R(8,20),w=R(3,7);return{q:'A playground is '+l+' feet long and '+w+' feet wide. How many feet of fence go all the way around it?',a:N(2*(l+w))+' feet',w:[N(l*w)+' feet',N(l+w)+' feet',N(2*l+w)+' feet'],h:'Add all four sides.',x:l+' + '+w+' + '+l+' + '+w+' = '+2*(l+w)+' feet.'}},
function(){var a=[R(3,8)];while(a.length<5){var v=R(2,20);if(a.indexOf(v)<0)a.push(v)}var hi=Math.max.apply(0,a),lo=Math.min.apply(0,a);return{q:'A team scored '+a.join(', ')+' points in five games. What is the range?',a:N(hi-lo),w:[N(hi),N(hi+lo),N(hi-lo+1)],h:'The range is the biggest number minus the smallest.',x:hi+' − '+lo+' = '+(hi-lo)+'.'}},
function(){var a=R(2,8)*100+R(1,9)*10,b=R(1,6)*100+R(1,9);return{q:'You save '+D(a/100)+' on Monday and '+D(b/100)+' on Tuesday. How much is that in all?',a:D((a+b)/100),w:[D((a+b+100)/100),D((a+b+10)/100),D((a+b+9)/100)],h:'Line up the decimal points. Add the cents, then the dollars.',x:D(a/100)+' + '+D(b/100)+' = '+D((a+b)/100)+'.'}},
function(){var s=R(1,9)*60+P([10,15,20,30,40,45]),d=P([35,45,50,75,80]),e=s+d;return{q:'A driver leaves at '+T(s)+' and the trip takes '+d+' minutes. What time does the driver arrive?',a:T(e),w:[T(e+10),T(e-15),T(e+60)],h:'First count to the next hour. Then add the minutes left.',x:d+' minutes after '+T(s)+' is '+T(e)+'.'}},
function(){var n=R(4,15),b=R(3,12);return{q:'A garden has some plants. You add '+b+' more and now there are '+(n+b)+'. How many were there at first?',a:N(n),w:[N(n+2*b),N(n+1),N(n+b)],h:'Work backward. Take away the ones you added.',x:(n+b)+' − '+b+' = '+n+'.'}},
function(){var c=R(10,30),p=P([2,3]),k=R(5,15);return{q:'You sell '+c+' cups of lemonade for $'+p+' each. You spent $'+k+' on supplies. How much money did you make after paying for supplies?',a:D(c*p-k),w:[D(c*p),D(c*p+k),D(c*p-k-p)],h:'Find the money that came in. Then take away what you spent.',x:c+' × $'+p+' = $'+c*p+'. Then $'+c*p+' − $'+k+' = $'+(c*p-k)+'.'}}],
6:[
function(){var n=P([4,5,6,8,10,12]),c=R(2,6);return{q:'A box of '+n+' snack bars costs $'+n*c+'. What does one bar cost?',a:D(c),w:[D(c+1),D(n*c-n),D(n)],h:'Share the cost equally among the bars.',x:'$'+n*c+' ÷ '+n+' = $'+c+' for each bar.'}},
function(){var b=R(2,9)*10,s=b+R(1,8)*5;return{q:'An account has $'+b+'. You spend $'+s+'. What is the balance now?',a:D(b-s),w:[D(s-b),D(-(b+s)),D(b-s-10)],h:'You spent more than you had, so the balance goes below zero.',x:'$'+b+' − $'+s+' = '+D(b-s)+'. You owe $'+(s-b)+'.'}},
function(){var s=R(2,12);return{q:'A gift box is a cube. Each side is '+s+' inches. How much paper covers all six faces, with no overlap?',a:N(6*s*s)+' sq in',w:[N(s*s*s)+' sq in',N(4*s*s)+' sq in',N(s*s)+' sq in'],h:'Find the area of one face. A cube has 6 of them.',x:'One face is '+s+' × '+s+' = '+s*s+'. Six faces: 6 × '+s*s+' = '+6*s*s+' square inches.'}},
function(){var d=P([3,4,8]),w=R(2,5),n=1;return{q:'You have '+w+' and '+F(n,d)+' cups of rice. Each bag holds '+F(1,d)+' cup. How many bags can you fill?',a:N(w*d+n),w:[N(w*d),N(w+d),N(w*d+d)],h:'Ask how many '+F(1,d)+' cups are in one whole cup.',x:'One cup fills '+d+' bags, so '+w+' cups fill '+w*d+'. One more '+F(1,d)+' cup makes '+(w*d+n)+'.'}},
function(){var a=R(6,14),o=[-3,-1,0,1,3].map(function(x){return a+x*P([1,1,2])}),s=o.reduce(function(x,y){return x+y},0);while(s%5){o[4]++;s++}o.sort(function(){return Math.random()-.5});var srt=o.slice().sort(function(x,y){return x-y});return{q:'What is the mean (average) of '+o.join(', ')+'?',a:N(s/5),w:[N(srt[4]-srt[0]),N(s/5+1),N(s/5-1)],h:'Add the five numbers. Then divide by 5.',x:'The sum is '+s+'. '+s+' ÷ 5 = '+s/5+'.'}},
function(){var k=P([5,10,20,25]),i=R(2,8)+.5;return{q:'On a map, 1 inch stands for '+k+' miles. Two towns are '+i+' inches apart on the map. How far apart are they really?',a:N(i*k)+' miles',w:[N((i-.5)*k)+' miles',N((i+.5)*k)+' miles',N(i+k)+' miles'],h:'Multiply the inches by the miles in one inch.',x:i+' × '+k+' = '+N(i*k)+' miles.'}},
function(){var a=R(3,9),y=R(3,9),b=R(2,12);return{q:'What is '+a+'y − '+b+' when y = '+y+'?',a:N(a*y-b),w:[N(a*y+b),N(a*(y-b)),N(a+y-b)],h:a+'y means '+a+' times y. Multiply first.',x:a+' × '+y+' = '+a*y+'. Then '+a*y+' − '+b+' = '+(a*y-b)+'.'}},
function(){var p=P([10,15,20,25,30]),b=R(2,12)*20;return{q:'A party costs $'+b+'. You leave a '+p+'% tip. How much is the tip?',a:D(b*p/100),w:[D(b*p/100+10),D(p),D(b-b*p/100)],h:'10% of $'+b+' is $'+b/10+'. Build from there.',x:p+'% of $'+b+' = '+p/100+' × '+b+' = '+D(b*p/100)+'.'}},
function(){var a=-R(2,9),b=R(2,9),y=R(1,6);return{q:'How far apart are the points ('+N(a)+', '+y+') and ('+b+', '+y+')?',a:N(b-a)+' units',w:[N(Math.abs(b+a)||1)+' units',N(b-a+1)+' units',N(b-a+y)+' units'],h:'Count from the first point to zero, then from zero to the second point.',x:N(a)+' is '+(-a)+' from zero and '+b+' is '+b+' from zero. '+(-a)+' + '+b+' = '+(b-a)+'.'}},
function(){var r=P([[5,3],[3,1],[3,2],[4,1],[7,3]]),k=R(4,20),t=(r[0]+r[1])*k;return{q:'You ask '+t+' people about your food cart. The ratio of yes to no is '+r[0]+':'+r[1]+'. How many said yes?',a:N(r[0]*k),w:[N(r[1]*k),N(k),N(r[0]*k+k)],h:'There are '+(r[0]+r[1])+' equal parts in all. Find the size of one part.',x:t+' ÷ '+(r[0]+r[1])+' = '+k+' in each part. '+r[0]+' × '+k+' = '+r[0]*k+'.'}}],
7:[
function(){var a=R(5,20),d=a+R(3,15);return{q:'It is '+a+'°F at sunset. It drops '+d+'°F overnight. What is the temperature at dawn?',a:N(a-d)+'°F',w:[N(d-a)+'°F',N(-(a+d))+'°F',N(a-d-2)+'°F'],h:'Go down '+a+' to reach zero. Then keep going down.',x:a+' − '+d+' = '+N(a-d)+'.'}},
function(){var k=R(3,8),s=R(4,25)*10;return{q:k+' partners share a loss of '+D(-k*s)+' equally. What is each partner’s share?',a:D(-s),w:[D(s),D(-s-10),D(-k*s+k)],h:'A negative divided by a positive is negative.',x:D(-k*s)+' ÷ '+k+' = '+D(-s)+'.'}},
function(){var u=R(4,20)*10,a=R(2,4),b=a+R(2,5);return{q:'A crew of '+a+' picks '+N(u*a)+' pounds of apples in a day. At the same rate, how much does a crew of '+b+' pick?',a:N(u*b)+' pounds',w:[N(u*a+(b-a))+' pounds',N(u*a*2+10)+' pounds',N(u*(b+1))+' pounds'],h:'First find how much one person picks.',x:'One person picks '+N(u*a)+' ÷ '+a+' = '+u+'. A crew of '+b+' picks '+b+' × '+u+' = '+N(u*b)+' pounds.'}},
function(){var c=R(2,10)*20,p=P([10,15,20,25,40]);return{q:'A store pays $'+c+' for a jacket and marks it up '+p+'%. What is the selling price?',a:D(c+c*p/100),w:[D(c*p/100),D(c+p),D(c-c*p/100)],h:'Find '+p+'% of $'+c+'. Then add it to the cost.',x:p+'% of $'+c+' is '+D(c*p/100)+'. '+D(c)+' + '+D(c*p/100)+' = '+D(c+c*p/100)+'.'}},
function(){var a=R(2,9),b=R(2,9);return{q:'Which is the same as '+a+'(x + '+b+')?',a:a+'x + '+a*b,w:[a+'x + '+b,'x + '+a*b,a+'x + '+(a+b)],h:'Multiply '+a+' by both things inside the parentheses.',x:a+' × x = '+a+'x and '+a+' × '+b+' = '+a*b+', so it is '+a+'x + '+a*b+'.'}},
function(){var x=R(3,12),a=R(2,9),b=R(3,20);return{q:'A truck carries '+a+' equal boxes and '+b+' loose items, '+(a*x+b)+' items in all. How many are in each box? ('+a+'x + '+b+' = '+(a*x+b)+')',a:N(x),w:[N(x+b),N(x+1),N(a*x)],h:'Take away the loose items first. Then divide.',x:(a*x+b)+' − '+b+' = '+a*x+'. Then '+a*x+' ÷ '+a+' = '+x+'.'}},
function(){var r=R(2,10);return{q:'A round pond has a radius of '+r+' feet. What is its area? Use 3.14 for pi.',a:N(3.14*r*r)+' sq ft',w:[N(2*3.14*r)+' sq ft',N(3.14*4*r*r)+' sq ft',N(3.14*r*(r+1))+' sq ft'],h:'Area = pi × radius × radius.',x:'3.14 × '+r+' × '+r+' = 3.14 × '+r*r+' = '+N(3.14*r*r)+' square feet.'}},
function(){var l=R(5,20),w=R(3,12),d=R(2,10);return{q:'A water tank is '+l+' feet long, '+w+' feet wide and '+d+' feet deep. What is its volume?',a:N(l*w*d)+' cu ft',w:[N(l*w)+' cu ft',N(l+w+d)+' cu ft',N(2*(l*w+l*d+w*d))+' cu ft'],h:'Volume = length × width × depth.',x:l+' × '+w+' = '+l*w+'. Then '+l*w+' × '+d+' = '+N(l*w*d)+' cubic feet.'}},
function(){var s=P([20,40,50]),k=R(2,9),m=P([10,20,30,50]);return{q:'You check '+s+' of the '+N(s*m)+' trees in a forest, picked at random. '+k+' are sick. About how many trees in the whole forest are sick?',a:N(k*m),w:[N(k*10*m),N(s*m/k>1?Math.round(s*m/k):k),N(k*m+m)],h:'How many times bigger is the forest than your sample?',x:N(s*m)+' ÷ '+s+' = '+m+' times bigger. '+k+' × '+m+' = '+N(k*m)+'.'}},
function(){var t=P([8,10,12,15,20]),b=R(2,t/2);return{q:'A bin has '+t+' sensors and '+b+' are bad. You pick one without looking. What is the chance it is bad?',a:S(b,t),w:[S(t-b,t),S(1,t)===S(b,t)?S(1,b+1):S(1,t),F(b,t-b)],h:'Put the bad ones on top and all of them on the bottom. Then simplify.',x:b+' out of '+t+' is '+F(b,t)+(gcd(b,t)>1?', which simplifies to '+S(b,t):'')+'.'}}]}[G];
function make(i){for(var t=0;t<60;t++){var o=Q[i](),c=[o.a];o.w.forEach(function(x){if(c.indexOf(x)<0)c.push(x)});if(c.length===4){for(var k=3;k;k--){var j=R(0,k),s=c[k];c[k]=c[j];c[j]=s}o.c=c;o.i=i;return o}}return null}
function get(k){try{return+localStorage.getItem(k)||0}catch(e){return 0}}
function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function count(d){try{if(window.GSU_MICRO)window.GSU_MICRO.count('finish',d)}catch(e){}}
var used=false;function tool(){if(used)return;used=true;try{var H=document.documentElement;if(window.GSU_ASIDE&&document.getElementById('gsa-b')&&!H.classList.contains('gsa-chat')){H.classList.add('gsa-in');sessionStorage.setItem('gsu_aside','1')}}catch(e){}try{window.dispatchEvent(new CustomEvent('gsu:tool-used',{detail:{tool:'math-warmup'}}))}catch(e){}}
var css='#gsu-warm#gsu-warm{border:2px solid #C9A84C;border-radius:12px;background:#000;padding:16px;margin:16px 0 26px;color:#F5F1E8;font-family:Georgia,"Times New Roman",serif;clear:both}'+
'#gsu-warm#gsu-warm p{margin:0 0 10px;font-size:17px;line-height:1.5;color:#F5F1E8}'+
'#gsu-warm#gsu-warm .wt{font:700 15px/1.3 Arial,sans-serif;color:#C9A84C;margin-bottom:8px}'+
'#gsu-warm#gsu-warm .wq{font-size:21px;line-height:1.4;margin-bottom:12px}'+
'#gsu-warm#gsu-warm .wc{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:0 0 10px}'+
'#gsu-warm#gsu-warm button,#gsu-warm#gsu-warm a.wb{font:700 18px/1.25 Arial,sans-serif;min-height:50px;padding:11px 12px;border-radius:9px;border:2px solid #C9A84C;background:#000;color:#F5F1E8;cursor:pointer;text-align:center;text-decoration:none;text-transform:none;letter-spacing:0;box-sizing:border-box}'+
'#gsu-warm#gsu-warm button:hover,#gsu-warm#gsu-warm button:focus-visible,#gsu-warm#gsu-warm a.wb:hover{border-color:#FFE9A8;outline:none}'+
'#gsu-warm#gsu-warm button.yes,#gsu-warm#gsu-warm .gold,#gsu-warm#gsu-warm .on{background:#C9A84C;color:#000}'+
'#gsu-warm#gsu-warm button.no{opacity:.45;text-decoration:line-through}'+
'#gsu-warm#gsu-warm .wr3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-top:14px;border-top:1px solid rgba(201,168,76,.35);padding-top:12px}'+
'#gsu-warm#gsu-warm .wr3 button{font-size:16px;padding:8px 4px}#gsu-warm#gsu-warm .wr3 small{display:block;font:400 13px/1.25 Arial,sans-serif;margin-top:2px}'+
'#gsu-warm#gsu-warm .wl{display:flex;flex-direction:column;gap:9px;margin:0 0 12px}#gsu-warm#gsu-warm .big{font-size:26px;color:#C9A84C}'+
'#gsu-warm#gsu-warm .ring{width:44px;height:44px;border-radius:50%;vertical-align:middle;margin-right:10px}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var box=document.createElement('section');box.id='gsu-warm';box.setAttribute('aria-label','Grade '+G+' math warm-up');
box.innerHTML='<p class="wt"></p><div class="wm" aria-live="polite"></div><div class="wr3"><button type="button">Good<small>5 questions</small></button><button type="button">Better<small>one per lesson</small></button><button type="button">Best<small>never ends</small></button></div>';
h1.parentNode.insertBefore(box,h1.nextSibling);
var ttl=box.querySelector('.wt'),main=box.querySelector('.wm'),tabs=[].slice.call(box.querySelectorAll('.wr3 button')),road=0,n=0,first=0,miss=[],list=[],streak=0,bestK='gsu-warm-best-'+G,lastK='gsu-warm-last-'+G+'-';
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;if(t==='button')e.type='button';return e}
function mix(a){for(var i=a.length-1;i>0;i--){var j=R(0,i),t=a[i];a[i]=a[j];a[j]=t}return a}
function begin(r){road=r;n=0;first=0;miss=[];streak=0;tabs.forEach(function(b,i){b.classList.toggle('on',i===r);b.setAttribute('aria-pressed',i===r)});
 list=r===0?[0].concat(mix([1,2,3,4,5,6,7,8]).slice(0,4).sort(function(a,b){return a-b})):r===1?[0,1,2,3,4,5,6,7,8,9]:[];ask()}
function ask(){var o=make(road===2?R(0,9):list[n]),tries=0;main.textContent='';
 if(road===2){ttl.textContent='';var im=el('img','ring');im.src='https://read.globalsovereignuniversity.org/img/ouroboros-ring.jpg';im.alt='';im.width=im.height=44;ttl.appendChild(im);ttl.appendChild(document.createTextNode('In a row: '+streak+'. Your best: '+get(bestK)+'.'))}
 else ttl.textContent=(n===0&&!used?'Try one now. ':'')+'Question '+(n+1)+' of '+list.length;
 main.appendChild(el('p','wq',o.q));var c=el('div','wc'),fb=el('p','wf');
 o.c.forEach(function(t){var b=el('button','',t);b.onclick=function(){if(tries<0)return;tool();
  if(t===o.a){b.classList.add('yes');if(!tries){first++;streak++;if(road===2&&streak>get(bestK))put(bestK,streak);if(road===2&&streak===10)count('warm-up grade '+G+' best 10')}else if(road===2)streak=0;end('Right. '+o.x)}
  else{b.classList.add('no');b.disabled=true;tries++;if(tries===1){if(miss.indexOf(o.i)<0)miss.push(o.i);fb.textContent='Not yet. '+o.h+' Try again.'}
   else{streak=0;[].forEach.call(c.children,function(z){if(z.textContent===o.a)z.classList.add('yes')});end('Here is how it works. '+o.x)}}};c.appendChild(b)});
 function end(t){tries=-1;fb.textContent=t;var nx=el('button','gold',road!==2&&n===list.length-1?'See how I did':'Next question');nx.onclick=function(){n++;if(road!==2&&n>=list.length)done();else ask()};main.appendChild(nx);try{nx.focus({preventScroll:true})}catch(e){}}
 main.appendChild(c);main.appendChild(fb)}
function go(i){if(G===4){location.href='/grade-4-math-'+(i+1);return}if(location.hash==='#lesson-'+(i+1))history.replaceState(null,'',location.pathname+location.search);location.hash='lesson-'+(i+1)}
function lesson(i){var b=el('button','gold','Open Lesson '+(i+1)+': '+L[i]);b.onclick=function(){go(i)};return b}
function done(){var k=lastK+road,old=get(k);ttl.textContent='Your warm-up';main.textContent='';
 main.appendChild(el('p','big',first+' of '+list.length+' right on the first try'));
 if(old){main.appendChild(el('p','','Last time '+(old-1)+', today '+first+'.'+(first>old-1?' You are getting stronger.':'')))}
 put(k,first+1);count('warm-up grade '+G+(road?' better':' good'));
 var w=el('div','wl');
 if(miss.length){main.appendChild(el('p','',miss.length===1?'This lesson teaches the one you missed.':'These lessons teach the ones you missed. Start with the first.'));miss.slice().sort(function(a,b){return a-b}).slice(0,3).forEach(function(i){w.appendChild(lesson(i))})}
 else{main.appendChild(el('p','',road?'You did not miss any. Try Best, or finish the lessons and take the certificate exam.':'You did not miss any. Try Better: one question from every lesson.'));if(!road){var up=el('button','gold','Try Better');up.onclick=function(){begin(1)};w.appendChild(up)}else{var ex=el('a','wb gold','See the certificate exam');ex.href='/grade-'+G+'-math-exam';w.appendChild(ex)}}
 var ag=el('button','','Go again with new numbers');ag.onclick=function(){begin(road)};w.appendChild(ag);main.appendChild(w);
 main.appendChild(el('p','','More practice like this is in the '+BOOK[1]+' by Dr. Gene A. Constant.'));var bk=el('a','wb','See the workbook');bk.href='/books/'+BOOK[0];bk.style.display='inline-block';main.appendChild(bk)}
tabs.forEach(function(b,i){b.onclick=function(){tool();begin(i)}});
begin(0);
window.__gsuWarm={Q:Q,make:make,L:L};
})();
