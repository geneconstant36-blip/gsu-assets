/* 1.1.0 (Dec 23 2026): the codes only, for /when-you-cannot-be-heard.html. The face and curtain are hidden there. */
/* GSU ALL-POWERFUL MESSENGER v1.0.0 (Dec 23 2026, Claude, for the Chancellor: "build the all powerful messenger. It needs a face.")
   PAGE: /when-you-cannot-be-heard.html. One message, thirteen ways to send it, and an endless game of reading it back.
   THE FACE: the Chancellor's own radioman picture (img/messenger-face-map.webp: red = the face, green = its edge, blue = soft light),
     drawn by a WebGL shader as gold dots and dashes in smoke. It looks at the pointer, blinks, speaks and changes expression.
     No WebGL: the still picture of the radioman stands in and everything else works.
   SAFETY: no light flashes more than 3 times a second (dot 200 ms on, 200 ms off = 2.5). Reduced motion: no movement, no flashing.
   PRIVACY: nothing typed is sent anywhere. A shared message travels in the part of the link after the #, which is not sent to a server.
   Fires gsu:tool-used "when-you-cannot-be-heard" once. */
(function(){'use strict';
var $=function(i){return document.getElementById(i)},d=document,RM=matchMedia('(prefers-reduced-motion: reduce)').matches,used=false;
function tool(){if(!used){used=true;d.dispatchEvent(new CustomEvent('gsu:tool-used',{detail:'when-you-cannot-be-heard'}))}}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* ================= THE CODES ================= */
var MORSE={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..',
 0:'-----',1:'.----',2:'..---',3:'...--',4:'....-',5:'.....',6:'-....',7:'--...',8:'---..',9:'----.','.':'.-.-.-',',':'--..--','?':'..--..',"'":'.----.','!':'-.-.--'};
var RADIO={A:'Alfa',B:'Bravo',C:'Charlie',D:'Delta',E:'Echo',F:'Foxtrot',G:'Golf',H:'Hotel',I:'India',J:'Juliett',K:'Kilo',L:'Lima',M:'Mike',N:'November',O:'Oscar',P:'Papa',Q:'Quebec',R:'Romeo',S:'Sierra',T:'Tango',U:'Uniform',V:'Victor',W:'Whiskey',X:'X-ray',Y:'Yankee',Z:'Zulu',
 0:'Zero',1:'One',2:'Two',3:'Three',4:'Four',5:'Five',6:'Six',7:'Seven',8:'Eight',9:'Niner','.':'Full stop',',':'Comma','?':'Question mark'};
/* semaphore as the reader sees it: 0 straight down, then clockwise by eighths: 1 low left, 2 left, 3 high left, 4 up, 5 high right, 6 right, 7 low right */
var SEMA={A:[1,0],B:[2,0],C:[3,0],D:[4,0],E:[0,5],F:[0,6],G:[0,7],H:[2,1],I:[1,3],J:[4,6],K:[1,4],L:[1,5],M:[1,6],N:[1,7],O:[2,3],P:[2,4],Q:[2,5],R:[2,6],S:[2,7],T:[3,4],U:[3,5],V:[4,7],W:[5,6],X:[5,7],Y:[3,6],Z:[6,7]};
var BR={A:1,B:3,C:9,D:25,E:17,F:11,G:27,H:19,I:10,J:26,K:5,L:7,M:13,N:29,O:21,P:15,Q:31,R:23,S:14,T:30,U:37,V:39,W:58,X:45,Y:61,Z:53,'.':50,',':2,'?':38,'!':22,"'":4};
var NUMW=['ZERO','ONE','TWO','THREE','FOUR','FIVE','SIX','SEVEN','EIGHT','NINE'];
var GRID=['ABCDE','FGHIJ','LMNOP','QRSTU','VWXYZ'];
function tap(c){if(c==='K')c='C';for(var r=0;r<5;r++){var k=GRID[r].indexOf(c);if(k>=0)return[r+1,k+1]}return null}
function bits(c){return('0000000'+c.charCodeAt(0).toString(2)).slice(-8)}
/* flags: x from the pole */
var F={R:'#C8202F',B:'#0B3C8C',Y:'#F5C518',W:'#F7F7F2',K:'#141414'};
function rc(x,y,w,h,c){return'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+F[c]+'"/>'}
function pg(p,c){return'<polygon points="'+p+'" fill="'+F[c]+'"/>'}
function hs(s){var h=60/s.length;return s.split('').map(function(c,i){return rc(0,i*h,60,h+.3,c)}).join('')}
function vs(s){var w=60/s.length;return s.split('').map(function(c,i){return rc(i*w,0,w+.3,60,c)}).join('')}
var FLAG={A:function(){return rc(0,0,30,60,'W')+pg('30,0 60,0 45,30 60,60 30,60','B')},B:function(){return pg('0,0 60,0 45,30 60,60 0,60','R')},C:function(){return hs('BWRWB')},
 D:function(){return rc(0,0,60,60,'Y')+rc(0,15,60,30,'B')},E:function(){return hs('BR')},F:function(){return rc(0,0,60,60,'W')+pg('30,0 60,30 30,60 0,30','R')},G:function(){return vs('YBYBYB')},H:function(){return vs('WR')},
 I:function(){return rc(0,0,60,60,'Y')+'<circle cx="30" cy="30" r="14" fill="#141414"/>'},J:function(){return hs('BWB')},K:function(){return vs('YB')},L:function(){return rc(0,0,30,30,'Y')+rc(30,0,30,30,'K')+rc(0,30,30,30,'K')+rc(30,30,30,30,'Y')},
 M:function(){return rc(0,0,60,60,'B')+'<path d="M0 0L60 60M60 0L0 60" stroke="#F7F7F2" stroke-width="12"/>'},N:function(){for(var s='',i=0;i<16;i++)s+=rc(i%4*15,(i>>2)*15,15.2,15.2,(i+(i>>2))%2?'W':'B');return s},
 O:function(){return pg('0,0 60,0 60,60','R')+pg('0,0 60,60 0,60','Y')},P:function(){return rc(0,0,60,60,'B')+rc(18,18,24,24,'W')},Q:function(){return rc(0,0,60,60,'Y')},R:function(){return rc(0,0,60,60,'R')+rc(24,0,12,60,'Y')+rc(0,24,60,12,'Y')},
 S:function(){return rc(0,0,60,60,'W')+rc(18,18,24,24,'B')},T:function(){return vs('RWB')},U:function(){return rc(0,0,30,30,'R')+rc(30,0,30,30,'W')+rc(0,30,30,30,'W')+rc(30,30,30,30,'R')},V:function(){return rc(0,0,60,60,'W')+'<path d="M0 0L60 60M60 0L0 60" stroke="#C8202F" stroke-width="12"/>'},
 W:function(){return rc(0,0,60,60,'B')+rc(12,12,36,36,'W')+rc(23,23,14,14,'R')},X:function(){return rc(0,0,60,60,'W')+rc(23,0,14,60,'B')+rc(0,23,60,14,'B')},
 Y:function(){for(var s=rc(0,0,60,60,'Y'),i=0;i<5;i++){var a=12+i*24;s+=pg(a+',0 '+(a+12)+',0 0,'+(a+12)+' 0,'+a,'R')}return s},Z:function(){return pg('0,0 60,0 30,30','Y')+pg('60,0 60,60 30,30','B')+pg('0,60 60,60 30,30','R')+pg('0,0 0,60 30,30','K')}};

/* ================= DRAW ONE LETTER, EACH WAY ================= */
function person(p){var L=[],i;for(i=0;i<2;i++){var a=p[i]*Math.PI/4,dx=-Math.sin(a),dy=Math.cos(a),hx=50+dx*30,hy=46+dy*30,fx=50+dx*52,fy=46+dy*52;
  /* the flag hangs off the end of the stick */
  var px=-dy*13,py=dx*13;L.push('<line x1="50" y1="46" x2="'+hx+'" y2="'+hy+'" stroke="#F5F1E8" stroke-width="5" stroke-linecap="round"/><line x1="'+hx+'" y1="'+hy+'" x2="'+fx+'" y2="'+fy+'" stroke="#8a6a2c" stroke-width="2.4"/><polygon points="'+(hx+dx*4+px)+','+(hy+dy*4+py)+' '+(hx+dx*4-px)+','+(hy+dy*4-py)+' '+(fx-px)+','+(fy-py)+' '+(fx+px)+','+(fy+py)+'" fill="#F5C518"/><polygon points="'+(hx+dx*4+px)+','+(hy+dy*4+py)+' '+(fx-px)+','+(fy-py)+' '+(fx+px)+','+(fy+py)+'" fill="#C8202F"/>')}
 return'<svg viewBox="-8 -10 116 124" class="pic"><path d="M43 74L41 104M57 74L59 104" stroke="#cfc7b0" stroke-width="7" stroke-linecap="round"/><path d="M40 44Q50 38 60 44L58 76L42 76Z" fill="#17386f" stroke="#cfc7b0" stroke-width="1.5"/><circle cx="50" cy="31" r="8.5" fill="#d9a877"/><path d="M41 27Q50 17 59 27Z" fill="#F7F7F2"/>'+L.join('')+'</svg>'}
function flagSvg(c){var f=FLAG[c];return f?'<svg viewBox="-6 -4 72 72" class="pic"><line x1="-3" y1="-4" x2="-3" y2="68" stroke="#cfc7b0" stroke-width="2"/>'+'<svg x="0" y="0" width="60" height="60" viewBox="0 0 60 60">'+f()+'</svg></svg>':''}
function brCell(v){for(var s='',i=0;i<6;i++)s+='<circle cx="'+(i<3?20:44)+'" cy="'+(16+i%3*24)+'" r="'+(v>>i&1?9:3)+'" fill="'+(v>>i&1?'#FFE9A0':'#5d4f24')+'"/>';return'<svg viewBox="0 0 64 80" class="pic br">'+s+'</svg>'}
function braille(c,first){if(/\d/.test(c)){var n='JABCDEFGHI'[+c];return(first?brCell(60):'')+brCell(BR[n])}return BR[c]?brCell(BR[c]):''}
function tapSvg(c){var t=tap(c);if(!t)return'';for(var s='',r=0;r<5;r++)for(var k=0;k<5;k++){var on=r+1===t[0]&&k+1===t[1],ln=r+1===t[0]||k+1===t[1];s+='<circle cx="'+(12+k*19)+'" cy="'+(12+r*19)+'" r="'+(on?8.5:ln?5:3)+'" fill="'+(on?'#FFE9A0':ln?'#C9A84C':'#4a3f1c')+'"/>'}return'<svg viewBox="0 0 100 100" class="pic">'+s+'</svg>'}
function dd(c){return(MORSE[c]||'').split('').map(function(x){return'<i class="'+(x==='.'?'dt':'ds')+'"></i>'}).join('')}
function spellNum(t){return t.replace(/\d/g,function(n){return NUMW[+n]})}

var WAYS=[
 {k:'morse',n:'Morse code',s:'sound',pic:function(c){return'<span class="mc">'+dd(c)+'</span>'},cap:function(c){return(MORSE[c]||'').replace(/\./g,'dit ').replace(/-/g,'dah ').trim()},
  t:'Short sounds and long sounds, called dits and dahs. It was built for the telegraph in the 1840s. Radio carried it across oceans, and radio amateurs still use it.'},
 {k:'light',n:"Ship's light",s:'sight',pic:function(){return'<span class="lamp"><b></b></span>'},cap:function(c){return(MORSE[c]||'').length?'flash the Morse':''},
  t:'The same Morse code, sent with a shuttered lamp. Two ships can talk this way without a radio, so nobody listening on the air can hear them.'},
 {k:'semaphore',n:'Semaphore',s:'sight',pic:function(c){return SEMA[c]?person(SEMA[c]):''},cap:function(){return'two flags, two arms'},num:1,
  t:'Two hand flags, held like the hands of a clock. Each pair of places is a letter. You see the sender from the front. For a number, the sender gives a special sign first. Here, numbers are spelled as words.'},
 {k:'flags',n:'Signal flags',s:'sight',pic:flagSvg,cap:function(c){return FLAG[c]?RADIO[c]:''},num:1,
  t:'Every letter has its own flag, the same on ships of every nation. One flag flown alone can also carry a whole message. The blue and white checkered N flown above C means "I am in distress."'},
 {k:'radio',n:'Radio words',s:'sound',pic:function(c){return'<span class="rw">'+(RADIO[c]||'')+'</span>'},cap:function(){return'say the word, not the letter'},
  t:'B, D, P and T sound alike on a bad radio. So each letter gets a word that is hard to mistake. Pilots, sailors and rescue crews all use this list. The spellings Alfa and Juliett are correct.'},
 {k:'telegraph',n:'Telegraph',s:'sound',pic:function(){return'<svg viewBox="0 0 110 70" class="pic tg"><rect x="8" y="54" width="94" height="9" rx="2" fill="#6a4a1c"/><rect x="22" y="30" width="8" height="25" fill="#C9A84C"/><rect x="66" y="38" width="15" height="17" fill="#a5642a"/><g class="arm"><rect x="16" y="24" width="82" height="7" rx="3" fill="#FFE9A0"/><circle cx="96" cy="27" r="6" fill="#141414" stroke="#FFE9A0"/></g></svg>'},cap:function(){return'click ... clack'},
  t:'A wire, a magnet and a metal arm. Operators read the space between the click and the clack by ear. The first American telegraphs used a slightly different code for some letters. This page uses today\'s international code.'},
 {k:'braille',n:'Braille',s:'touch',pic:braille,cap:function(c){if(/\d/.test(c))return'number sign, then the dots';var v=BR[c],o=[];for(var i=0;i<6;i++)if(v>>i&1)o.push(i+1);return v?'dot'+(o.length>1?'s ':' ')+o.join(' '):''},
  t:'Six dots, read with the fingertips. Louis Braille worked it out in France as a teenager in the 1820s. This is letter-by-letter Braille. Most Braille books also use short forms for common words.'},
 {k:'tap',n:'Tap code',s:'sound',pic:tapSvg,cap:function(c){var t=tap(c);return t?t[0]+' taps, then '+t[1]:''},num:1,
  t:'Knock on a wall: first the row, then the place in the row. American prisoners of war in Vietnam used it to keep each other going. There are 25 places for 26 letters, so C is also used for K.'},
 {k:'bits',n:'Computer bits',s:'machine',pic:function(c){return'<span class="bt">'+bits(c).split('').map(function(b){return'<i class="'+(b==='1'?'on':'')+'">'+b+'</i>'}).join('')+'</span>'},cap:function(c){return'number '+c.charCodeAt(0)},
  t:'A computer knows only on and off. Eight of them in a row make a number, and the number stands for a letter. Every text you have ever sent traveled this way.'}
];
var BY={};WAYS.forEach(function(w){BY[w.k]=w});

/* ================= WHOLE-MESSAGE WAYS ================= */
var LANG=['Spanish|es','French|fr','German|de','Italian|it','Portuguese|pt','Swahili|sw','Tagalog|tl','Japanese|ja','Arabic|ar','Korean|ko','Chinese|zh'];
var PRE={
 'I LOVE YOU':{l:['Te quiero',"Je t'aime",'Ich liebe dich','Ti voglio bene','Eu te amo','Nakupenda','Mahal kita','大好きです','أحبك','사랑해요','我爱你'],h:'A hand over the heart. Open arms. A soft smile.',e:'warm'},
 'SEND HELP':{l:['Envíen ayuda',"Envoyez de l'aide",'Schickt Hilfe','Mandate aiuto','Enviem ajuda','Tuma msaada','Magpadala kayo ng tulong','助けを送ってください','أرسلوا المساعدة','도움을 보내 주세요','请派人来帮忙'],h:'Both arms raised in a Y, or slowly raised and lowered at the sides. Eyes wide. In the open country, three of anything, three fires or three whistles, is a known call for help.',e:'alarm'},
 'THANK YOU':{l:['Gracias','Merci','Danke','Grazie','Obrigado / Obrigada','Asante','Salamat','ありがとう','شكرًا','감사합니다','谢谢'],h:'A small nod or bow. In many places, a hand on the heart.',e:'warm'},
 'WELCOME HOME':{l:['Bienvenidos a casa','Bienvenue à la maison','Willkommen zu Hause','Bentornati a casa','Bem-vindos ao lar','Karibu nyumbani','Maligayang pag-uwi','おかえりなさい','أهلًا بك في بيتك','집에 온 걸 환영해요','欢迎回家'],h:'Arms open wide. A full smile that reaches the eyes.',e:'joy'},
 'HELLO FRIEND':{l:['Hola, amigo','Bonjour, mon ami','Hallo, mein Freund','Ciao, amico','Olá, amigo','Habari, rafiki','Kumusta, kaibigan','やあ、友だち','مرحبًا يا صديقي','안녕, 친구','你好，朋友'],h:'An open hand, held up where it can be seen. It began as a way to show you carry no weapon, or so the old story goes.',e:'joy'},
 'GOOD NIGHT':{l:['Buenas noches','Bonne nuit','Gute Nacht','Buona notte','Boa noite','Usiku mwema','Magandang gabi','おやすみなさい','تصبح على خير','안녕히 주무세요','晚安'],h:'A slow nod. Two hands together beside a tilted head.',e:'calm'}};
var PIC={I:'🙋',ME:'🙋',MY:'🙋',YOU:'👉',YOUR:'👉',WE:'👥',LOVE:'❤️',HELP:'🆘',SEND:'📨',HOME:'🏠',HOUSE:'🏠',WELCOME:'🤗',HELLO:'👋',HI:'👋',FRIEND:'🤝',FRIENDS:'🤝',GOOD:'👍',YES:'👍',NO:'👎',NOT:'🚫',NIGHT:'🌙',MOON:'🌙',DAY:'☀️',SUN:'☀️',MORNING:'🌅',THANK:'🙏',THANKS:'🙏',PLEASE:'🙏',WATER:'💧',RAIN:'🌧️',FIRE:'🔥',FOOD:'🍞',BREAD:'🍞',BOAT:'⛵',SHIP:'🚢',SEA:'🌊',BOOK:'📖',READ:'📖',WRITE:'✏️',SCHOOL:'🏫',DOG:'🐕',CAT:'🐈',BABY:'👶',MOM:'👩',MOTHER:'👩',DAD:'👨',FATHER:'👨',FAMILY:'👪',TREE:'🌳',STAR:'⭐',HAPPY:'😀',SAD:'😢',COME:'🚶',GO:'🏃',STOP:'🛑',CAR:'🚗',PHONE:'📞',CALL:'📞',MUSIC:'🎵',SING:'🎵',CHRISTMAS:'🎄',HEART:'❤️',WORLD:'🌍',PEACE:'🕊️',TIME:'⏰',MONEY:'💵',WORK:'🔨',DOCTOR:'🩺',KEY:'🔑',DOOR:'🚪',MAP:'🗺️',FISH:'🐟',BIRD:'🐦'};
function mood(m){var p=PRE[m];if(p)return p.e;if(/HELP|DANGER|FIRE|STOP|HURRY/.test(m))return'alarm';if(/LOVE|THANK|DEAR|HEART/.test(m))return'warm';if(/SAD|SORRY|MISS|GONE/.test(m))return'sad';if(/HAPPY|JOY|WIN|YES|!/.test(m))return'joy';return'calm'}
var HAND={warm:'Lean in a little. Soft eyes. A hand on the heart.',alarm:'Wide eyes, raised brows, big arm movements. People feel this before they hear a word.',sad:'Eyes down, shoulders low, a slow voice. Sit beside the person, not across from them.',joy:'A smile that wrinkles the eyes. Open hands. Quick, light movement.',calm:'Steady eyes, open hands, a slow nod.'};

/* ================= SOUND ================= */
var AC=null,quiet=false;
function ac(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC}
function tone(ms,f,v,type){if(quiet||!AC)return;var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.setValueAtTime(v,t+ms/1000-.012);g.gain.linearRampToValueAtTime(0,t+ms/1000);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+ms/1000+.02)}
function thump(f,v,l){if(quiet||!AC)return;var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type='triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.45,t+l);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+l);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+l+.02)}
var SS=window.speechSynthesis;
function speak(t,deep,done){var end=false,to;function fin(){if(end)return;end=true;clearTimeout(to);FACE.talk=0;done&&done()}
 FACE.talk=1;to=setTimeout(fin,(quiet||!SS?650:3500)+t.length*(quiet||!SS?62:130));
 if(quiet||!SS)return;try{SS.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=deep?.82:.95;u.pitch=deep?.3:.8;u.onend=fin;u.onerror=fin;SS.speak(u)}catch(e){}}
function hush(){try{SS&&SS.cancel()}catch(e){}FACE.talk=0;FACE.open=0;FACE.glow=0}

/* ================= THE FACE ================= */
var FACE={talk:0,open:0,glow:0,mood:'calm',lx:0,ly:0,ok:false};
(function(){
 var cv=$('face'),gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl){d.body.classList.add('nogl');return}
 var V='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}',
 S='precision highp float;uniform sampler2D T;uniform vec2 R;uniform float t,O,B,G,M,W,A,P;uniform vec2 L;'+
 'float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}'+
 'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}'+
 'float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}'+
 'float el(vec2 u,vec2 c,vec2 r){u=(u-c)/r;return exp(-dot(u,u));}'+
 'void main(){vec2 px=gl_FragCoord.xy;px.y=R.y-px.y;float H=min(R.y*1.0,R.x*1.28);vec2 q=(px-vec2(R.x*.5,R.y*.525))/H;'+
 /* face space: 0..1, y down; the head is .8 as wide as high */
 'vec2 u=vec2(q.x/.8+.5,q.y+.515);u.y+=sin(t*.7)*.006*A;'+
 /* turn toward the visitor: near parts (nose, brow) slide more than far parts */
 'float dep=el(u,vec2(.54,.56),vec2(.36,.42));u-=L*vec2(.034,.026)*dep;u.x+=sin(t*.43)*.006*dep*A;'+
 /* expression */
 'float bl=el(u,vec2(.445,.435),vec2(.10,.05))+el(u,vec2(.70,.435),vec2(.10,.05));u.y+=bl*(.024*W-.014*max(-M,0.));'+
 'float mc=el(u,vec2(.375,.725),vec2(.07,.05))+el(u,vec2(.70,.725),vec2(.07,.05));u.y+=mc*.026*M;u.x+=(el(u,vec2(.375,.725),vec2(.08,.05))-el(u,vec2(.70,.725),vec2(.08,.05)))*.02*max(M,0.);'+
 /* the jaw: everything under the lip line drops, and the gap is the mouth */
 'float lip=.7275-.010*M*pow(abs(u.x-.54)/.17,2.),wd=max(0.,1.-pow((u.x-.54)/.135,2.)),jw=(1.-smoothstep(.20,.36,abs(u.x-.52)));'+
 'float op=O*.078*jw,gap=op*sqrt(wd),m=0.,md=0.;vec2 s=u;'+
 'if(u.y>lip){if(u.y<lip+gap){md=(u.y-lip)/max(gap,.001);m=smoothstep(0.,.007,u.y-lip)*smoothstep(0.,.008,lip+gap-u.y);s.y=lip;}else{float k=1.-smoothstep(lip+.05,1.02,u.y);s.y=u.y-mix(op*.25,max(gap,op*.55),k);s.y=max(s.y,lip);}}'+
 /* blink: the skin above slides down over the eye */
 'float e1=el(s,vec2(.455,.507),vec2(.075,.030)),e2=el(s,vec2(.70,.507),vec2(.075,.030)),ey=clamp(e1+e2,0.,1.);'+
 'vec2 s2=s;s2.y-=.052*B*ey;s2-=L*vec2(.010,.006)*ey;'+
 'vec3 c=texture2D(T,clamp(s2,0.,1.)).rgb;float mk=c.g;if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)mk=0.;'+
 'float v=mix(c.r,c.b,.30);v=pow(v,.92);v*=1.-m*.96;'+
 /* dots and dashes: the picture is written in Morse */
 'float rh=max(R.y/96.,4.2);float row=floor(px.y/rh);float xx=px.x/rh+floor(h(vec2(row,3.))*9.);float ce=floor(xx/3.);float ds=step(.5,h(vec2(ce,row)));vec2 cc=vec2(mod(xx,3.)-1.5,fract(px.y/rh)-.5);'+
 'float hl=mix(.0,.85,ds);float dd=length(vec2(max(abs(cc.x)-hl,0.),cc.y));float ink=smoothstep(.12,-.10,dd-(.10+.50*sqrt(v)));'+
 'float f=mix(v,v*(.30+1.15*ink),.62);'+
 'vec3 g1=vec3(.10,.018,.0),g2=vec3(.62,.24,.03),g3=vec3(1.,.72,.24),g4=vec3(1.,.97,.80);vec3 col=mix(g1,g2,smoothstep(.0,.34,f));col=mix(col,g3,smoothstep(.28,.66,f));col=mix(col,g4,smoothstep(.62,1.,f));'+
 /* light from below, like a fire; brighter when it speaks */
 'float br=.92+.16*G+.10*O+.05*sin(t*1.9)*A;col*=br*(.80+.42*smoothstep(.15,.95,u.y));'+
 'float fl=fb(vec2(u.x*16.,u.y*16.+t*1.3*A));col=mix(col,vec3(.045,.008,.0)+vec3(.95,.30,.05)*pow(md,2.2)*fl*wd*(.55+.5*G)*1.15,m);'+
 'float gl=el(u,vec2(.462,.507),vec2(.020,.017))+el(u,vec2(.692,.507),vec2(.020,.017));col+=vec3(1.,.74,.30)*gl*(.22+.75*G)*(1.-B);'+
 /* smoke and embers behind and around */
 'vec2 z=vec2(q.x*2.6,q.y*2.2+t*.10*A);float sm=fb(z+vec2(fb(z*1.7+t*.05*A)*1.4,0.));float rr=length(vec2(q.x*.95,q.y+.02));'+
 'vec3 bg=vec3(.42,.12,.03)*pow(sm*1.25,2.6)*2.6*smoothstep(1.15,.15,rr)+vec3(.16,.13,.10)*pow(fb(z*1.6+4.),3.)*1.5*smoothstep(.6,-.3,q.y);bg+=vec3(.95,.30,.04)*pow(fb(vec2(q.x*4.,q.y*3.+t*.55*A)),3.)*smoothstep(.02,.62,q.y)*1.35;bg*=.75+.5*O+.4*G;'+
 'vec2 eg=vec2(q.x*24.,q.y*24.+t*1.6*A);vec2 ei=floor(eg);float er=h(ei);float em=step(.965,er)*smoothstep(.16,.0,length(fract(eg)-.5-vec2(sin(t+er*40.)*.2,0.)));bg+=vec3(1.,.62,.2)*em*smoothstep(.75,.2,abs(q.x))*(.5+.5*sin(t*2.+er*90.));'+
 'float wsp=smoothstep(.40,.80,fb(vec2(q.x*3.,q.y*3.4+t*.16*A)))*smoothstep(.30,.95,u.y)*.55;'+
 'vec3 o=mix(bg,col,mk*P*(1.-wsp*.55));o+=bg*wsp*.6;gl_FragColor=vec4(o,1.);}';
 function sh(ty,s){var x=gl.createShader(ty);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)){console.log('messenger shader',gl.getShaderInfoLog(x));return null}return x}
 var pr=gl.createProgram(),a=sh(gl.VERTEX_SHADER,V),b=sh(gl.FRAGMENT_SHADER,S);if(!a||!b){d.body.classList.add('nogl');return}
 gl.attachShader(pr,a);gl.attachShader(pr,b);gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'p');var lp=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
 var U={};['R','t','O','B','G','M','W','A','P','L','T'].forEach(function(k){U[k]=gl.getUniformLocation(pr,k)});
 var st={o:0,g:0,m:0,w:0,x:0,y:0,b:0,p:0},blink=2.5,t0=performance.now(),last=0,vis=true,raf=0,slow=0,scale=1;
 function size(){var r=cv.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,1.5)*scale,w=Math.max(2,Math.round(r.width*k)),h=Math.max(2,Math.round(r.height*k)),mx=900/Math.max(w,h);if(mx<1){w=Math.round(w*mx);h=Math.round(h*mx)}if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}}
 var MO={calm:[0,0],warm:[.75,.15],joy:[1,.45],sad:[-.8,.35],alarm:[-.25,1]};
 function frame(now){raf=0;if(!vis||d.hidden)return;var dt=now-last;if(dt<30&&last){raf=requestAnimationFrame(frame);return}if(dt>120&&last&&dt<1000){if(++slow>12&&scale>.5){scale*=.75;slow=0}}else slow=Math.max(0,slow-1);last=now;size();
  var t=(now-t0)/1000,s=Math.min(1,dt/1000*9),mo=MO[FACE.mood]||MO.calm,o=FACE.open;
  if(FACE.talk)o=Math.max(0,.42+.40*Math.sin(t*13.3)+.28*Math.sin(t*7.7+1.3)+.12*Math.sin(t*23.));
  st.o+=(Math.min(1,o)-st.o)*Math.min(1,s*1.9);st.g+=(FACE.glow-st.g)*Math.min(1,s*2.2);st.m+=(mo[0]-st.m)*s*.4;st.w+=(mo[1]-st.w)*s*.4;st.x+=(FACE.lx-st.x)*s*.5;st.y+=(FACE.ly-st.y)*s*.5;st.p+=((FACE.show===0?0:1)-st.p)*s*.25;
  if(t>blink){var q=(t-blink)/.26;st.b=q<1?Math.sin(q*Math.PI):0;if(q>=1)blink=t+2.4+Math.random()*4}
  gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1f(U.t,RM?3:t);gl.uniform1f(U.O,RM?0:st.o);gl.uniform1f(U.B,RM?0:st.b);gl.uniform1f(U.G,RM?0:st.g);gl.uniform1f(U.M,st.m);gl.uniform1f(U.W,st.w);gl.uniform1f(U.A,RM?0:1);gl.uniform1f(U.P,RM?1:st.p);gl.uniform2f(U.L,RM?0:st.x,RM?0:st.y);gl.drawArrays(gl.TRIANGLES,0,3);
  if(!RM||now-t0<4000||FACE.dirty>now)raf=requestAnimationFrame(frame)}
 function wake(){if(!raf&&vis&&!d.hidden)raf=requestAnimationFrame(frame)}FACE.wake=function(){FACE.dirty=performance.now()+2500;wake()};
 if(cv.closest('[hidden]'))return;var im=new Image();im.onload=function(){gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);FACE.ok=true;t0=performance.now();wake()};im.onerror=function(){d.body.classList.add('nogl')};im.src='/img/messenger-face-map.webp';
 cv.addEventListener('webglcontextlost',function(e){e.preventDefault();d.body.classList.add('nogl')});
 if('IntersectionObserver'in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;wake()}).observe(cv);d.addEventListener('visibilitychange',wake);addEventListener('resize',wake);
 addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect();FACE.lx=Math.max(-1,Math.min(1,(e.clientX-r.left-r.width/2)/(innerWidth/2)));FACE.ly=Math.max(-1,Math.min(1,(e.clientY-r.top-r.height/2)/(innerHeight/2)))},{passive:true});
})();
function setMood(m){FACE.mood=m;FACE.wake&&FACE.wake()}

/* ================= THE BOARD ================= */
var board=$('board'),U=200;           /* one Morse unit: 200 ms */
board.innerHTML=WAYS.map(function(w){return'<button class="st" data-k="'+w.k+'" aria-label="'+w.n+'. Open."><span class="nm">'+w.n+'</span><span class="pc"></span><span class="cp"></span></button>'}).join('');
var ST={};WAYS.forEach(function(w){var e=board.querySelector('[data-k="'+w.k+'"]');ST[w.k]={e:e,p:e.querySelector('.pc'),c:e.querySelector('.cp')}});
function show(ch,first){WAYS.forEach(function(w){var s=ST[w.k];s.p.innerHTML=ch===' '?'<span class="gap">space</span>':w.pic(ch,first)||'<span class="gap">&middot;</span>';s.c.textContent=ch===' '?'':w.cap(ch)})}
function clean(t){return t.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[\u2018\u2019]/g,"'").replace(/[^A-Z0-9 .,?!']/g,' ').replace(/\s+/g,' ').trim().slice(0,40)}
var run=0;                            /* every new sending cancels the one before */
function wait(ms,id){return new Promise(function(ok,no){setTimeout(function(){id===run?ok():no('stop')},ms)})}
/* one letter, with its sound and its light. els = elements that flash or move */
function beat(ch,snd,id,els,u){u=u||U;var code=MORSE[ch]||'',i=0;
 function lit(on){if(RM)return;els.forEach(function(e){e.classList.toggle('lit',on)});FACE.glow=on?1:0;FACE.open=on?.55:0;FACE.wake&&FACE.wake()}
 function mor(){if(i>=code.length)return Promise.resolve();var n=code[i++]==='.'?1:3;lit(true);if(snd==='morse'||snd==='light')tone(n*u,620,.16);if(snd==='telegraph')thump(1500,.35,.03);
  return wait(n*u,id).then(function(){lit(false);if(snd==='telegraph')thump(900,.22,.03);return wait(u,id)}).then(mor)}
 if(snd==='tap'){var t=tap(ch);if(t)return knocks(t[0],id).then(function(){return wait(340,id)}).then(function(){return knocks(t[1],id)}).then(function(){return wait(420,id)})}
 if(snd==='radio'&&RADIO[ch]){if(!quiet&&SS){try{var x=new SpeechSynthesisUtterance(RADIO[ch]);x.lang='en-US';x.rate=1;x.pitch=.6;SS.speak(x)}catch(e){}}FACE.talk=1;return wait(700,id).then(function(){FACE.talk=0;return wait(420,id)})}
 return mor().then(function(){return wait(code?u*2:400,id)})}
function knocks(n,id){if(!n)return Promise.resolve();thump(170,.6,.12);FACE.open=.4;return wait(90,id).then(function(){FACE.open=0;return wait(170,id)}).then(function(){return knocks(n-1,id)})}
function tape(m,i){$('tape').innerHTML=m.split('').map(function(c,j){return'<span class="'+(j===i?'on':j<i?'dn':'')+'">'+(c===' '?'&nbsp;':esc(c))+'</span>'}).join('')}
function buttons(on){d.body.classList.toggle('busy',on);$('stop').hidden=!on}
function whole(m){var w=m.split(' '),hit=0;$('pics').innerHTML=w.map(function(x){var b=x.replace(/[^A-Z0-9]/g,''),p=PIC[b];if(p)hit++;return'<span title="'+esc(x)+'">'+(p||'<b>'+esc(x)+'</b>')+'</span>'}).join(' ');
 $('picn').textContent=hit?'People drew before they wrote. Small words are hard to draw. That is why alphabets won.':'No picture here yet for these words. That is the trouble with pictures, and why alphabets won.';
 var k=m.replace(/[.,!?']/g,'').trim(),p=PRE[k];$('langs').innerHTML=p?LANG.map(function(l,i){l=l.split('|');return'<li><b>'+l[0]+'</b> <span lang="'+l[1]+'" dir="auto">'+esc(p.l[i])+'</span></li>'}).join(''):'';
 $('langn').innerHTML=p?'Words can change with who is speaking and who is listening.':'I carry six messages in eleven languages. For your own words, <a href="https://www.globalsovereignuniversity.org/language-bridge">cross The Language Bridge</a>.';
 $('hand').textContent=(p&&p.h)||HAND[mood(m)];$('handn').textContent='Gestures are not the same everywhere. Watch first, then follow.'}
function letters(m){return m.split('')}
function send(m,q){m=clean(m);if(!m){say('Give me some words first. Letters and numbers are what I know best.');$('msg').focus();return}
 $('msg').value=m;quiet=q;if(!q)ac();hush();var id=++run,snd=$('snd').value;tool();setMood(mood(m));whole(m);buttons(true);tape(m,-1);
 say('"'+m+'"');
 var L=letters(m),els=[ST.light.e.querySelector('.pc'),ST.telegraph.e.querySelector('.pc'),ST.morse.e.querySelector('.pc'),$('stage')];
 new Promise(function(ok){speak(m.toLowerCase(),true,ok)}).then(function(){return wait(250,id)}).then(function(){var i=0;say('Now watch. The same letter, nine ways at once.');
  return(function nx(){if(i>=L.length)return;var c=L[i],first=i===0||!/\d/.test(L[i-1]);tape(m,i);show(c,first);i++;return(c===' '?wait(600,id):beat(c,snd,id,els)).then(nx)})()})
 .then(function(){tape(m,m.length);buttons(false);say('It is sent. Tap any of the nine to learn it, or go down and read one back to me.')},function(){})}
function say(t){$('say').textContent=t}
function halt(){run++;hush();buttons(false);d.querySelectorAll('.lit').forEach(function(e){e.classList.remove('lit')});say('Stopped. Give me new words when you are ready.')}
$('go').onclick=function(){send($('msg').value,false)};$('gq').onclick=function(){send($('msg').value,true)};$('stop').onclick=halt;
$('msg').onkeydown=function(e){if(e.key==='Enter')send(this.value,false)};
$('pre').innerHTML=Object.keys(PRE).map(function(p){return'<button type="button">'+p.charAt(0)+p.slice(1).toLowerCase().replace(/\bi\b/g,'I')+'</button>'}).join('');
$('pre').onclick=function(e){var b=e.target.closest('button');if(b){$('msg').value=b.textContent;say('Good words. Press Send it.')}};

/* ================= ONE WAY, UP CLOSE ================= */
var open='';
function detail(k){var w=BY[k];open=k;tool();var A='ABCDEFGHIJKLMNOPQRSTUVWXYZ'+(w.num?'':'0123456789');
 $('dt').innerHTML='<div class="box"><button class="x" id="dx" aria-label="Close">Close</button><h2 tabindex="-1" id="dh">'+w.n+'</h2><p>'+esc(w.t)+'</p><div class="bar"><button class="gold" id="dp">Send my words this way</button><button id="ds">Make a secret link for a friend</button></div><div id="dv" class="solo" aria-live="off"></div><p id="dl" role="status"></p><h3>The whole alphabet</h3><p>Tap a letter to see it, and hear it if the sound is on.</p><div class="al al-'+k+'">'+A.split('').map(function(c){return'<button data-c="'+c+'" aria-label="'+c+'">'+chart(k,c)+'<b>'+c+'</b></button>'}).join('')+'</div></div>';
 $('dt').scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});$('dh').focus({preventScroll:true});
 $('dx').onclick=function(){run++;hush();buttons(false);$('dt').innerHTML='';ST[k].e.focus()};
 $('dp').onclick=function(){var m=clean($('msg').value)||'HELLO FRIEND';solo($('dv'),k,m,true)};
 $('ds').onclick=function(){link(k,$('dl'))};
 $('dt').querySelector('.al').onclick=function(e){var b=e.target.closest('[data-c]');if(b)solo($('dv'),k,b.dataset.c,true)}}
function chart(k,c){return k==='light'?'<span class="mc">'+dd(c)+'</span>':k==='telegraph'?'<span class="mc">'+dd(c)+'</span>':BY[k].pic(c,true)}
board.onclick=function(e){var b=e.target.closest('[data-k]');if(b)detail(b.dataset.k)};
/* play a message in one way inside an element. label = show the letter too */
function solo(el,k,m,label,slow){if(BY[k].num)m=spellNum(m);if(!quiet)ac();hush();var id=++run,w=BY[k],L=letters(m),i=0,snd={morse:'morse',light:'light',telegraph:'telegraph',tap:'tap',radio:label?'radio':'none'}[k]||'none';buttons(true);
 var timed=/morse|light|telegraph|tap/.test(k);
 return(function nx(){if(i>=L.length){buttons(false);return Promise.resolve()}var c=L[i],first=i===0||!/\d/.test(L[i-1]);i++;
  var hide=!label&&timed;
  el.innerHTML='<div class="big big-'+k+'"><span class="pc">'+(c===' '?'<span class="gap">space</span>':hide?(k==='tap'?'<span class="knock">knock</span>':k==='morse'?'<span class="ear"><b></b></span>':w.pic(c,first)):w.pic(c,first)||'')+'</span>'+(label&&c!==' '?'<b class="lt">'+esc(c)+'</b>':'')+'</div>'+(label?'':'<p class="ct">'+(m.length>1?'Letter '+i+' of '+L.length:'')+'</p>');
  var els=[el.querySelector('.pc')];if(c===' ')return wait(700,id).then(nx);
  return(timed||snd==='radio'?beat(c,snd,id,els,slow||U).then(function(){return wait(label?150:500,id)}):wait(label?950:1500,id)).then(nx)})().then(function(){return true},function(){return false})}

/* ================= SECRET LINKS ================= */
function link(k,out){var m=clean($('msg').value);if(!m){out.textContent='Type your words at the top first.';return}
 var u=location.origin+location.pathname+'#w='+k+'&m='+btoa(m).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 var t='A message is waiting for you. Can you read it?';if(navigator.share&&/Mobi|Android|iP/.test(navigator.userAgent)){navigator.share({title:'When You Cannot Be Heard',text:t,url:u}).catch(function(){});out.textContent='Pick who gets it.';return}
 function shown(){out.innerHTML='<label>Copy this link: <input readonly value="'+esc(u)+'" style="width:100%"></label>';out.querySelector('input').select()}
 if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){out.textContent='Copied. Paste it in a text or an email. Your friend must read the '+BY[k].n+' to know what you said.'},shown);else shown()}
var arrived=null;
(function(){var h=location.hash.match(/^#w=([a-z]+)&m=([\w-]+)$/);if(!h||!BY[h[1]])return;var m='';try{m=clean(atob(h[2].replace(/-/g,'+').replace(/_/g,'/')))}catch(e){}if(m)arrived={k:h[1],m:m}})();

/* ================= READ IT BACK: ENDLESS ================= */
var W3='SEA SUN MAP KEY FOG OAR NET BAY SKY RED TEN SIX YES WAR JOY ICE BOX FIX HUT JAM VAN WAX ZIP QUIZ DOCK ROPE SHIP LAMP STAR WIND MAIL HOME HELP FIRE BOAT SAIL WAVE MOON TIDE CREW PORT DECK HELM KNOT REEF RAIN SNOW BELL BOOK BREAD LIGHT RADIO RIVER OCEAN NORTH SOUTH EIGHT SEVEN HEART PEACE FRIEND HARBOR SIGNAL CAPTAIN'.split(' ');
var V1='SEND BRING FIND SAVE HOLD LIGHT WATCH FOLLOW CARRY HIDE FIX PACK DROP COUNT GUARD OPEN'.split(' '),V2='WATER BREAD ROPE HELP MAIL TOOLS FUEL FOOD MEN MAPS BOOKS LAMPS TENTS SEEDS SALT NAILS KEYS COAL'.split(' '),V3='NOW TODAY TONIGHT AT DAWN|AT NOON|TO TOWN|BY BOAT|BY TRAIN|TO SHORE|BY FIVE|TO CAMP|BEFORE RAIN'.replace('NOW TODAY TONIGHT ','NOW|TODAY|TONIGHT|').split('|');
var G={lv:'good',way:'any',a:'',k:'',n:0,best:0,done:true,key:false},lastA='';
try{G.best=+localStorage.getItem('gsu_msgr_best')||0}catch(e){}
function rnd(a){return a[Math.floor(Math.random()*a.length)]}
function same(x,y,k){x=spellNum(x);y=spellNum(y);x=x.replace(/[^A-Z0-9]/g,'');y=y.replace(/[^A-Z0-9]/g,'');if(k==='tap'){x=x.replace(/K/g,'C');y=y.replace(/K/g,'C')}return x===y}
$('gw').innerHTML='<option value="any">Surprise me</option>'+WAYS.map(function(w){return'<option value="'+w.k+'">'+w.n+'</option>'}).join('');
function ask(){var k=G.way==='any'?rnd(WAYS).k:G.way,a;if(quiet&&G.way==='any')while(/morse|tap|telegraph/.test(k))k=rnd(WAYS).k;
 do{a=G.lv==='good'?rnd('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')):G.lv==='better'?rnd(W3):rnd(V1)+' '+rnd(V2)+(Math.random()<.6?' '+rnd(V3):'')}while(a===lastA);lastA=a;put(k,a)}
function put(k,a,friend){G.a=a;G.k=k;G.done=false;G.friend=friend;tool();$('gr').textContent='';$('gh').textContent=friend?'A message has come for you by '+BY[k].n+'.':'By '+BY[k].n+': what did I send?';$('gx').hidden=true;$('gi').hidden=false;
 if(G.lv==='good'&&!friend){var o=[a];while(o.length<4){var c=rnd('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''));if(o.indexOf(c)<0&&!(k==='tap'&&/[CK]/.test(c)&&/[CK]/.test(o.join(''))))o.push(c)}o.sort(function(){return Math.random()-.5});$('ga').innerHTML='<div class="bar ch" role="group" aria-label="Pick the letter">'+o.map(function(c){return'<button data-v="'+c+'">'+c+'</button>'}).join('')+'</div>'}
 else $('ga').innerHTML='<form class="bar" id="gf"><label>I read: <input id="gt" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="60"></label><button class="gold">Check it</button></form>';
 keyDraw();play()}
function play(){$('gp').disabled=true;solo($('gv'),G.k,G.a,false,G.lv==='best'&&!G.friend?160+40:240).then(function(){$('gp').disabled=false;if(!G.done&&/semaphore|flags|braille|bits|radio/.test(G.k)&&G.a.length===1)$('gv').innerHTML='<div class="big big-'+G.k+'"><span class="pc">'+BY[G.k].pic(G.a,true)+'</span></div>'})}
function keyDraw(){$('gk').setAttribute('aria-pressed',G.key);$('gkey').innerHTML=G.key?'<div class="al al-'+G.k+'">'+'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(function(c){return'<span>'+chart(G.k,c)+'<b>'+c+'</b></span>'}).join('')+'</div>':''}
function judge(v){if(G.done)return;v=clean(v);if(!v){$('gr').textContent='Tell me what you read first.';return}var ok=same(v,G.a,G.k);if(ok||G.lv==='good'&&!G.friend)G.done=true;run++;hush();buttons(false);$('gp').disabled=false;
 if(ok){try{document.dispatchEvent(new Event(G.friend?'gsu:friend':'gsu:finish'))}catch(e){}if(!G.friend)G.n++;if(G.n>G.best){G.best=G.n;try{localStorage.setItem('gsu_msgr_best',G.best)}catch(e){}}setMood('joy');$('gr').textContent=(G.friend?'You read it! ':'Yes! ')+'It said '+G.a+'.';if(!quiet){ac();tone(110,660,.12);setTimeout(function(){tone(160,880,.12)},120)}}
 else{setMood('calm');if(G.done){$('gr').textContent='It was '+G.a+(BY[G.k].cap(G.a)&&!/light|semaphore|telegraph|radio/.test(G.k)?' ('+BY[G.k].cap(G.a)+')':'')+'. Now you know it better.';G.n=0}else{var x=G.a.replace(/ /g,''),y=v.replace(/ /g,''),c=0,j;for(j=0;j<x.length;j++)if(same(x[j]||'',y[j]||'-',G.k))c++;$('gr').textContent='Close. '+c+' of '+x.length+' letters are right. Watch it again, or open the key.'}}
 $('gs').textContent=G.n;$('gb').textContent=G.best;if(G.done){$('gx').hidden=false;$('gx').textContent=G.friend?'Send one back':'Next message'}else $('gu').hidden=false;if(G.done)$('gu').hidden=true}
$('ga').onclick=function(e){var b=e.target.closest('[data-v]');if(b)judge(b.dataset.v)};$('ga').addEventListener('submit',function(e){e.preventDefault();judge($('gt').value)});
$('gp').onclick=function(){if(G.a)play()};$('gk').onclick=function(){G.key=!G.key;keyDraw()};
$('gu').onclick=function(){G.done=true;run++;buttons(false);$('gr').textContent='It said '+G.a+'.';if(!G.friend){G.n=0;$('gs').textContent=0}$('gu').hidden=true;$('gx').hidden=false;$('gp').disabled=false};
$('gx').onclick=function(){if(G.friend){G.friend=false;history.replaceState(null,'',location.pathname);$('msg').scrollIntoView({behavior:RM?'auto':'smooth',block:'center'});$('msg').focus({preventScroll:true});say('Type your answer, then open one of the nine and make a secret link.');return}ask()};
$('lv').onclick=function(e){var b=e.target.closest('[data-l]');if(!b)return;G.lv=b.dataset.l;[].forEach.call(this.children,function(x){x.setAttribute('aria-pressed',x===b)});quiet=false;ask()};
$('lq').onclick=function(){quiet=!quiet;this.setAttribute('aria-pressed',quiet);this.textContent=quiet?'Sound is off':'Sound is on';if(quiet)hush()};
$('gw').onchange=function(){G.way=this.value;if(G.a)ask()};$('gb').textContent=G.best;

/* ================= THE CURTAIN ================= */
var stage=$('stage'),man=false;
function part(o){stage.classList.toggle('open',o)}
$('curt').onclick=function(){var b=this;b.disabled=true;run++;hush();buttons(false);part(false);setTimeout(function(){man=!man;stage.classList.toggle('man',man);b.textContent=man?'Bring back the Messenger':'Look behind the curtain';b.disabled=false;part(true);
  say(man?'You found me. I am only an old radioman with a key, a lamp and some flags. The power was never in the face. It is in knowing the code, and now you can know it too.':'I am the Messenger. Give me your words.')},RM?50:1300)};
$('gi').hidden=true;$('gu').hidden=true;
show('A',true);whole('HELLO FRIEND');say('Type a few words, or pick a message below.');
setTimeout(function(){part(true)},RM?0:700);
if(arrived){say('A message has come for you by '+BY[arrived.k].n+'. Go down and read it.');G.lv='better';G.friend=true;setTimeout(function(){$('read').scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});$('gi').hidden=false;$('gh').textContent='A message has come for you by '+BY[arrived.k].n+'.';$('ga').innerHTML='<button class="gold" id="opn">Open it</button>';$('opn').onclick=function(e){e.stopPropagation();put(arrived.k,arrived.m,true)}},RM?100:2200)}
window.GSU_MESSENGER={send:send,face:FACE,put:put,codes:{MORSE:MORSE,SEMA:SEMA,BR:BR,RADIO:RADIO,FLAG:FLAG},g:G};
})();
