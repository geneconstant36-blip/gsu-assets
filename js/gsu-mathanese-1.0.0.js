/* DO YOU SPEAK MATHANESE? 1.0.0 (Dec 31 2026, for the Chancellor: "We are going to have some fun here and say 'Do YOU Speak Mathanese?'").
   ON /books/math-as-a-language: (1) a slim band above the cover with his line and one button; when a hero picture is listed for this
   page in /data/book-heroes.json the picture takes the band's place, with no new script and no site publish;
   (2) the Mathanese test, right under the book's cover and buy button: everyday words into math, and math into words.
   Good = 5 questions; Better = 10; Best = never ends (the Ouroboros). Every question is made fresh from rules in this file and follows
   what the book teaches: place value, order of operations, translation, dialects, friendly numbers, the equal sign as balance.
   ON /grade-4 to /grade-8-math-class: one small link to the test, below the first question (and below the grade's own book, where shown).
   Scores stay on the learner's own device. Counts: tool "mathanese"; micro finish "mathanese good", "mathanese better", "mathanese best 10".
   Loaded by gsuadsaccountsetup 1.5.67. TO UNDO: apply 1.5.66 and publish. */
(function(){
'use strict';
if(window.GSU_MATHANESE||window.top!==window.self)return;window.GSU_MATHANESE='1.0.0';
var D=document,P=location.pathname.replace(/\/+$/,''),SLUG='math-as-a-language',BK='/books/'+SLUG,A='https://read.globalsovereignuniversity.org/';
function el(t,c,x){var e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;if(t==='button')e.type='button';return e}
function watch(f){f();try{var o=new MutationObserver(f);o.observe(D.documentElement,{childList:true,subtree:true});setTimeout(function(){f();o.disconnect()},20000)}catch(e){}}
function tally(n){try{if(window.GSUCount&&typeof GSUCount.tool==='function')GSUCount.tool(n)}catch(e){}}
function css(t){var s=el('style');s.textContent=t;D.head.appendChild(s)}

/* ---------- the small link on the five math class pages ---------- */
var g=/^\/grade-([4-8])-math-class$/.exec(P);
if(g){var link=null,mv=0;watch(function(){
  var needBook=/[467]/.test(g[1]),t=D.getElementById('gsu-but')||(needBook?null:(D.getElementById('gsu-warm')||D.getElementById('gsu-try')));
  if(!t||!t.parentNode)return;
  if(!link){css('#gsu-mathanese-link{display:block;box-sizing:border-box;max-width:860px;margin:16px auto;padding:13px 16px;border:1px solid #C9A84C;border-radius:9px;background:#000;color:#F5F1E8!important;text-decoration:none!important;font:17px/1.4 Georgia,serif}#gsu-mathanese-link b{display:block;color:#F2C14E;font:700 19px/1.3 Arial,sans-serif}#gsu-mathanese-link:hover,#gsu-mathanese-link:focus-visible{border-color:#FFE9A8;outline:none}');
    link=el('a');link.id='gsu-mathanese-link';link.href=BK+'#mathanese';link.appendChild(el('b','','Do YOU speak Mathanese?'));link.appendChild(D.createTextNode('Math is a language. Try five quick questions, free.'));
    link.addEventListener('click',function(){tally('mathanese link: class page')})}
  if(t.nextElementSibling!==link&&mv<12){mv++;t.parentNode.insertBefore(link,t.nextSibling)}});return}
if(P!==BK)return;

/* ---------- question makers ---------- */
function R(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function K(a){return a[R(0,a.length-1)]}
var ONE=['','one','two','three','four','five','six','seven','eight','nine'],TEN=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
var CAP=function(s){return s.charAt(0).toUpperCase()+s.slice(1)};
/* q question, big = the phrase to translate, a answer, w wrong answers, h hint, x why */
var Q=[
function(){var h=R(2,9),o=R(2,9);while(o===h)o=R(2,9);return{q:'Write this in Mathanese:',big:CAP(ONE[h])+' hundred '+ONE[o],a:''+(h*100+o),w:[''+h+'00'+o,''+(h*100+o*10),''+h+o],h:'Hundreds, tens, ones. There are no tens, so something must hold that place.',x:'The zero holds the tens place: '+h+' hundreds, 0 tens, '+o+' ones.'}},
function(){var k=R(3,12);return{q:'Say this in Mathanese. Call the number n:',big:'\u201c'+k+' less than a number\u201d',a:'n \u2212 '+k,w:[k+' \u2212 n','n + '+k,k+' < n'],h:'Pretend the number is 20. What would you do to it?',x:'Start with the number, then take '+k+' away. English says the '+k+' first. Mathanese writes it last.'}},
function(){var d=K([['1/2','50%','0.5',['20%','12%','5%']],['1/4','25%','0.25',['14%','40%','4%']],['3/4','75%','0.75',['34%','43%','70%']],['1/5','20%','0.2',['15%','5%','50%']],['1/10','10%','0.1',['1%','11%','110%']],['3/10','30%','0.3',['3%','13%','33%']],['2/5','40%','0.4',['25%','20%','52%']]]);return{q:'Fractions and percents are two dialects. Which percent says the same thing?',big:d[0],a:d[1],w:d[3],h:'Percent means \u201cout of 100.\u201d Cut 100 into '+d[0].split('/')[1]+' equal parts.',x:d[0]+', '+d[2]+' and '+d[1]+' are three ways to say one amount.'}},
function(){var a=R(2,9),b=R(2,6),c=R(3,6);return{q:'Grammar check. What does this sentence equal?',big:a+' + '+b+' \u00d7 '+c,a:''+(a+b*c),w:[''+(a+b)*c,''+(a+b+c),''+(a*b+c)],h:'In Mathanese, multiplying is read before adding.',x:b+' \u00d7 '+c+' = '+b*c+' comes first. Then '+a+' + '+b*c+' = '+(a+b*c)+'.'}},
function(){var k=R(3,9),n=K([['Maria','Sam','books'],['Ann','Joe','tickets'],['Rosa','Ben','coins']]);return{q:n[0]+' has '+k+' more '+n[2]+' than '+n[1]+'. '+n[1]+' has s '+n[2]+'. How many does '+n[0]+' have?',a:'s + '+k,w:['s \u2212 '+k,k+' \u00d7 s',k+' \u2212 s'],h:'Who has more? Start with '+n[1]+'\u2019s '+n[2]+'.',x:'Start with '+n[1]+'\u2019s s, then add the '+k+' extra.'}},
function(){var a=R(2,5),b=R(6,9);return{q:'Now the other way. What does this say in English?',big:a+'(n + '+b+')',a:CAP(ONE[a])+' times the sum of a number and '+b,w:[CAP(ONE[a])+' times a number, plus '+b,'A number plus '+(a+b),CAP(ONE[b])+' times the sum of a number and '+a],h:'The parentheses hold a whole phrase together.',x:'First add '+b+' to the number. Then take '+ONE[a]+' of that whole amount.'}},
function(){var t=R(2,6)*10,m=R(3,8);return{q:'Fluent speakers use friendly numbers. Which one equals this?',big:(t-1)+' \u00d7 '+m,a:t+' \u00d7 '+m+' \u2212 '+m,w:[t+' \u00d7 '+m+' \u2212 1',t+' \u00d7 '+m+' + '+m,t+' \u00d7 '+m+' \u2212 '+(t-1)],h:t+' groups of '+m+' is one group too many.',x:t+' \u00d7 '+m+' = '+t*m+'. Take away one group of '+m+': '+(t-1)*m+'.'}},
function(){var n=R(3,6),u=R(2,5);while(u===n)u=R(2,5);return{q:n+' pounds of apples cost $'+n*u+'. Which sentence gives the price of one pound?',a:n*u+' \u00f7 '+n,w:[n+' \u00f7 '+n*u,n*u+' \u00d7 '+n,n*u+' \u2212 '+n],h:'Share the cost equally among the pounds.',x:'$'+n*u+' shared by '+n+' pounds is $'+u+' for each pound.'}},
function(){var a=R(6,9),b=R(5,9),c=R(2,4);return{q:'The equal sign means balance. What number goes in the blank?',big:a+' + '+b+' = __ + '+c,a:''+(a+b-c),w:[''+(a+b),''+(a+b+c),''+(a+b-c-1)],h:'Both sides must weigh the same. The left side is '+(a+b)+'.',x:(a+b)+' on the left. '+(a+b-c)+' + '+c+' = '+(a+b)+' on the right. It balances.'}},
function(){var t=R(9,15),k=R(2,5),n=K([['Tom','Ann'],['Lee','Kim'],['Max','Eve']]);return{q:n[0]+' has '+t+' marbles. That is '+k+' more than '+n[1]+' has. Which sentence finds '+n[1]+'\u2019s marbles?',a:t+' \u2212 '+k,w:[t+' + '+k,t+' \u00d7 '+k,k+' \u2212 '+t],h:'Who has fewer marbles? The word \u201cmore\u201d does not always mean add.',x:n[0]+' has more, so '+n[1]+' has fewer: '+t+' \u2212 '+k+' = '+(t-k)+'.'}}];
function make(i){for(var t=0;t<80;t++){var o=Q[i](),c=[o.a];o.w.forEach(function(x){if(c.indexOf(x)<0)c.push(x)});if(c.length===4){for(var k=3;k;k--){var j=R(0,k),s=c[k];c[k]=c[j];c[j]=s}o.c=c;return o}}return null}
function get(k){try{return+localStorage.getItem(k)||0}catch(e){return 0}}
function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function count(d){try{if(window.GSU_MICRO)window.GSU_MICRO.count('finish',d)}catch(e){}}
var used=false;function tool(){if(used)return;used=true;try{window.dispatchEvent(new CustomEvent('gsu:tool-used',{detail:{tool:'mathanese'}}))}catch(e){}}

var box=null,band=null;
function styles(){css('#mathanese#mathanese{box-sizing:border-box;scroll-margin-top:150px;max-width:860px;margin:26px auto;padding:18px;border:2px solid #C9A84C;border-radius:12px;background:#000;color:#F5F1E8;font-family:Georgia,serif;text-align:left}'+
'#mathanese#mathanese h2{margin:0 0 6px;font:700 30px/1.2 Georgia,serif;color:#F2C14E;text-align:left}'+
'#mathanese#mathanese p{margin:0 0 10px;font-size:18px;line-height:1.5;color:#F5F1E8}'+
'#mathanese#mathanese .mt{font:700 15px/1.4 Arial,sans-serif;color:#C9A84C}'+
'#mathanese#mathanese .mq{font-size:20px;line-height:1.4}'+
'#mathanese#mathanese .mb{font:700 28px/1.3 Arial,sans-serif;color:#F2C14E;margin:0 0 14px}'+
'#mathanese#mathanese .mc{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:0 0 12px}#mathanese#mathanese .mc.long{grid-template-columns:1fr}'+
'#mathanese#mathanese button,#mathanese#mathanese a.ma{font:700 18px/1.3 Arial,sans-serif;min-height:50px;padding:11px 12px;border-radius:9px;border:2px solid #C9A84C;background:#000;color:#F5F1E8;cursor:pointer;text-align:center;text-decoration:none;text-transform:none;letter-spacing:0;box-sizing:border-box}'+
'#mathanese#mathanese button:hover,#mathanese#mathanese button:focus-visible,#mathanese#mathanese a.ma:hover,#mathanese#mathanese a.ma:focus-visible{border-color:#FFE9A8;outline:none}'+
'#mathanese#mathanese button.yes,#mathanese#mathanese .gold,#mathanese#mathanese .on{background:#C9A84C;color:#000}'+
'#mathanese#mathanese button.no{opacity:.45;text-decoration:line-through}'+
'#mathanese#mathanese .mr{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-top:14px;border-top:1px solid rgba(201,168,76,.35);padding-top:12px}#mathanese#mathanese .mr button{font-size:16px;padding:8px 4px}#mathanese#mathanese .mr small{display:block;font:400 14px/1.25 Arial,sans-serif;margin-top:2px}'+
'#mathanese#mathanese .ml{display:flex;flex-direction:column;gap:9px;margin:4px 0 10px}#mathanese#mathanese .ring{width:44px;height:44px;border-radius:50%;vertical-align:middle;margin-right:10px}'+
'@media(min-width:900px){#mathanese#mathanese{scroll-margin-top:200px}}#gsu-mathanese-band{box-sizing:border-box;max-width:1100px;margin:6px auto 18px;padding:12px 16px;text-align:center;background:#000}#gsu-mathanese-band .t{margin:0 0 10px;font:700 clamp(27px,5vw,46px)/1.15 Georgia,serif;color:#F2C14E}#gsu-mathanese-band .t em{font-style:normal;color:#FFF}'+
'#gsu-mathanese-band a{display:inline-block;padding:12px 22px;border-radius:26px;background:#C9A84C;color:#000!important;font:700 18px/1.3 Arial,sans-serif;text-decoration:none!important}#gsu-mathanese-band img{display:block;width:100%;height:auto;margin:0 0 12px}')}

function build(){
 box=el('section');box.id='mathanese';box.setAttribute('aria-labelledby','mathanese-h');
 var h=el('h2','','Do YOU speak Mathanese?');h.id='mathanese-h';box.appendChild(h);
 box.appendChild(el('p','','Math is a language, and you already know some of it. Translate five short phrases. A wrong guess still helps you learn.'));
 var ttl=el('p','mt'),main=el('div','mm'),row=el('div','mr');main.setAttribute('aria-live','polite');box.appendChild(ttl);box.appendChild(main);box.appendChild(row);
 var tabs=[['Good','5 questions'],['Better','10 questions'],['Best','never ends']].map(function(t,i){var b=el('button','',t[0]);b.appendChild(el('small','',t[1]));b.onclick=function(){tool();begin(i)};row.appendChild(b);return b});
 var road=0,n=0,first=0,streak=0,list=[];
 function begin(r){road=r;n=first=streak=0;tabs.forEach(function(b,i){b.classList.toggle('on',i===r);b.setAttribute('aria-pressed',i===r)});list=r===0?[0,1,2,3,4]:[0,1,2,3,4,5,6,7,8,9];ask()}
 function ask(){var o=make(road===2?R(0,9):list[n]),tries=0;main.textContent='';ttl.textContent='';
  if(road===2){var im=el('img','ring');im.src=A+'img/ouroboros-ring.jpg';im.alt='';im.width=im.height=44;ttl.appendChild(im);ttl.appendChild(D.createTextNode('In a row: '+streak+'. Your best: '+get('gsu-mathanese-best')+'.'))}
  else ttl.textContent='Question '+(n+1)+' of '+list.length;
  main.appendChild(el('p','mq',o.q));if(o.big)main.appendChild(el('p','mb',o.big));
  var c=el('div','mc'+(o.c.some(function(t){return t.length>16})?' long':'')),fb=el('p');
  function end(t){tries=-1;fb.textContent=t;var last=road!==2&&n===list.length-1,nx=el('button','gold',last?'See how I did':'Next question');nx.onclick=function(){n++;if(last)done();else ask()};main.appendChild(nx);try{nx.focus({preventScroll:true})}catch(e){}}
  o.c.forEach(function(t){var b=el('button','',t);b.onclick=function(){if(tries<0)return;tool();
   if(t===o.a){b.classList.add('yes');if(!tries){first++;streak++;if(road===2){if(streak>get('gsu-mathanese-best'))put('gsu-mathanese-best',streak);if(streak===10)count('mathanese best 10')}}end('Right. '+o.x)}
   else{b.classList.add('no');b.disabled=true;tries++;streak=0;if(tries===1)fb.textContent='Not yet. '+o.h+' Try again.';else{[].forEach.call(c.children,function(z){if(z.textContent===o.a)z.classList.add('yes')});end('Here is how it works. '+o.x)}}};c.appendChild(b)});
  main.appendChild(c);main.appendChild(fb)}
 function link(t,u,gold,out){var a=el('a','ma'+(gold?' gold':''),t);a.href=u;if(out){a.target='_blank';a.rel='noopener'}return a}
 function done(){var N=list.length,k='gsu-mathanese-last-'+road,old=get(k);main.textContent='';ttl.textContent='Your result';count('mathanese '+(road?'better':'good'));
  main.appendChild(el('p','mb',first===N?'You speak Mathanese!':first>=N*.6?'You are getting fluent.':'You just learned some new words.'));
  main.appendChild(el('p','',first+' of '+N+' right on the first try.'+(old?' Last time: '+(old-1)+'.':'')));put(k,first+1);
  var w=el('div','ml'),b;
  if(!road){b=el('button','gold','Try Better: ten questions');b.onclick=function(){begin(1)};w.appendChild(b)}
  w.appendChild(link('Buy the ebook from GSU, $3.99','https://constantgene.gumroad.com/l/'+SLUG+'?utm_source=gsu-website&utm_medium=buy-button&utm_campaign=mathanese',road===1,1));
  if(D.getElementById('gsu-ch1'))w.appendChild(link('Read Chapter 1 free','#gsu-ch1'));
  w.appendChild(link('Play the five Thinking Games','/math-games'));
  b=el('button','','Ask a friend: do YOU speak Mathanese?');b.onclick=function(){var u='https://www.globalsovereignuniversity.org'+BK+'#mathanese',t='Do YOU speak Mathanese? I got '+first+' of '+N+'. Try it, free:';tally('mathanese share');
   if(navigator.share)navigator.share({title:'Do YOU speak Mathanese?',text:t,url:u}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(t+' '+u).then(function(){b.textContent='Copied. Now paste it to a friend.'},function(){b.textContent=u});else b.textContent=u};w.appendChild(b);
  b=el('button','','Go again with new questions');b.onclick=function(){begin(road)};w.appendChild(b);main.appendChild(w);
  main.appendChild(el('p','','This is a game for fun and practice. It is not a graded test.'))}
 begin(0)}

function makeBand(){
 band=el('div');band.id='gsu-mathanese-band';
 var t=el('p','t');t.appendChild(D.createTextNode('Do '));t.appendChild(el('em','','YOU'));t.appendChild(D.createTextNode(' Speak Mathanese?'));band.appendChild(t);
 var a=el('a','','Take the 5-question test, free');a.href='#mathanese';band.appendChild(a);
 try{fetch(A+'data/book-heroes.json').then(function(r){return r.ok?r.json():null}).then(function(j){var h=j&&j[SLUG];if(!h||!h.wide)return;
  var p=el('picture');if(h.tall){var s=el('source');s.media='(max-width:700px)';s.srcset=A+h.tall;p.appendChild(s)}
  var i=el('img');i.alt=h.alt||'';i.src=A+h.wide;p.appendChild(i);i.onload=function(){t.style.display=h.hasWords?'none':''};band.insertBefore(p,t)}).catch(function(){})}catch(e){}}

styles();var moved=0,jumped=false;
watch(function(){var gr=D.querySelector('.bt-hero-grid');if(!gr||!gr.parentNode)return;
 if(!box){makeBand();build()}
 if(moved<16){
  if(gr.previousElementSibling!==band){moved++;gr.parentNode.insertBefore(band,gr)}
  if(gr.nextElementSibling!==box){moved++;gr.parentNode.insertBefore(box,gr.nextSibling)}}
 if(!jumped&&location.hash==='#mathanese'){jumped=true;[300,1500,3500].forEach(function(ms){setTimeout(function(){if(!used&&window.scrollY<box.getBoundingClientRect().top+window.scrollY+400)box.scrollIntoView()},ms)})}});
window.GSU_MATHANESE_TEST={Q:Q,make:make};
})();
