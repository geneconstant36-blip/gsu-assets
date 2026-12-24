/* GSU HOW YOU SAY IT 1.0.0 (Dec 23 2026). A daytime talk show about how people send a message: voice, face, eyes, hands, distance, touch, silence,
   writing, pictures, music, other languages, deeds. The Chancellor: "deploy all or almost all of the methods humans use to communicate, including speech",
   and "working together like you see on any daytime news or talk show, not all powerful". Two invented co-hosts, Maya and Ben, talk to the Learner.
   No sound until a visitor presses. Nothing typed leaves the device. Media: /img/howsay (3 x 3 sheets: w, wo Maya; m, mo Ben; two; ges),
   /audio/howsay/<m or b>-<name>.mp3 with cue times in GSU_HYSI_CUES. */
(function(){'use strict';
var d=document,$=function(i){return d.getElementById(i)},RM=matchMedia('(prefers-reduced-motion:reduce)').matches,quiet=false;
var CUES=window.GSU_HYSI_CUES||{};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function mix(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}

/* ---------- WORDS, VOICES, FACES ---------- */
var MSG=[['fine',"I'm fine."],['sorry',"I'm sorry."],['love','I love you.'],['thanks','Thank you.'],['no','No, thank you.'],['did','You did it.']],TXT={};MSG.forEach(function(m){TXT[m[0]]=m[1]});
var TONES=['warm','cold','angry','sad','afraid','sarcastic','whisper','joyful'],FACES=['warm','cold','angry','sad','afraid','sarcastic','calm','looking away','joyful'];
var MFACE={warm:0,cold:1,angry:2,sad:3,alarmed:4,doubtful:5,calm:6,confused:5,happy:8},NAME={m:"Maya",b:"Ben"},OTHER={m:"b",b:"m"};
var MEAN={
 fine:["I really am all right. Thanks for asking.","Stop asking me.","I am not fine, and you should know why.","I am hurting, and I don't want to say it.","Something is wrong. I'm scared.","Of course I'm not fine. Isn't it obvious?","I'm all right, but don't make a fuss here.","I was worried, and now I'm not. What a relief!"],
 sorry:["I was wrong, and I care how you feel.","I'm only saying it to end this.","You're making me say it, and I don't mean it.","I feel terrible about what I did.","Please don't be angry with me.","I'm not sorry at all.","This is private, and I mean it.","Oops! Silly me. No harm done."],
 love:["You matter to me. You always will.","I'm saying the words out of habit.","I love you, and you're not listening!","I'm afraid I am losing you.","I've never said this before. Please say it back.","You are driving me crazy.","This is just for you.","Being with you makes me happy!"],
 thanks:["I'm grateful, and I noticed what you did.","I'm being polite. Nothing more.","It's about time!","That means more than you know.","I'm not sure this is safe, but thank you.","Thanks for nothing.","I don't want to interrupt, but thank you.","This is wonderful! I can't believe it!"],
 no:["Not for me, but it was kind of you to ask.","The answer is no. Don't ask again.","Back off!","I wish I could.","Please leave me alone.","You must be joking.","Not now. Someone will hear.","No thanks! I'm having fun just as I am."],
 did:["I'm proud of you.","I see it's done.","This is your fault.","Now it can't be undone.","What have you done?","Big deal.","I saw. I won't tell a soul.","You made it! I knew you could!"]};
var FSAY=['Eyes and mouth smile together. People read: glad to see you.','Nothing moves. People read: go away, or, I am hiding what I feel.','Brows down, jaw tight. People read: careful.','Inner brows up, eyes wet. People read: this hurts.','Eyes wide, lips tight. People read: something is wrong.','One brow up, half a smile. People read: I do not believe you.','At rest. People read almost anything into a face at rest, so this one is easy to get wrong.','Eyes down and to the side. People often read shame or a secret. It can also be shyness, respect or simple tiredness.','Cheeks lift, eyes crinkle. People read: real delight.'];
var GEST=['A wave: hello, or goodbye','A hand on the heart: I mean this','A flat palm: stop','A thumb up: yes, good','A shrug: I do not know','A pointed finger: you!','Crossed arms: I am closed, or only cold','A finger to the lips: quiet','Open arms: come here'];
var GBAD=['','','In Greece, an open palm pushed at someone is an old insult.','In parts of the Middle East and West Africa, a thumb up can be rude.','','In much of Asia, pointing at a person with one finger is rude. Use the whole hand.','Some people cross their arms because the room is cold.','',''];
var BODY={far:0,normal:1,close:2,handshake:3,hug:4,shoulder:5,crossed:6,back:7,bench:8};

/* what each message looks like in each way */
var W={
 fine:{g:3,t:'shoulder',b:'bench',txt:'im fine',txt2:'I\'m fine 🙂 Long day. Call you after dinner?',em:'👍 🙂',let:'Please don\'t worry about me. I am fine, truly. The soup you left was the best part of my week.',deed:'She gets up, gets dressed and goes back to work.',gift:'She returns the extra blanket you lent her, washed and folded.',late:'She answers the next day. You wonder all night.',sil:'You ask how she is. She does not answer. Now you know she is not fine.',tune:[60,64,67,72],draw:'sun',sign:'the sign FINE: an open hand, thumb touching the chest',lang:['Estoy bien.','Je vais bien.','Mir geht es gut.','Sto bene.','Estou bem.','Niko salama.','Ayos lang ako.','大丈夫です。','أنا بخير.','저는 괜찮아요.','我没事。']},
 sorry:{g:1,t:'shoulder',b:'shoulder',txt:'sorry',txt2:'I\'m sorry I missed your game. I said I would be there, and I wasn\'t.',em:'😔 🙏',let:'I am sorry. I spoke in anger, and you did not deserve it. I would like to make it right.',deed:'He fixes the fence he broke, before anyone asks.',gift:'She brings back a new cup to replace the one she cracked.',late:'He says it three weeks later. It still counts, but it cost more.',sil:'You wait for the words. They do not come. That hurts more than the first mistake.',tune:[64,63,60,57],draw:'mend',sign:'the sign SORRY: a closed hand circling over the heart',lang:['Lo siento.','Je suis désolé.','Es tut mir leid.','Mi dispiace.','Desculpe.','Samahani.','Pasensya na.','ごめんなさい。','أنا آسف.','미안해요.','对不起。']},
 love:{g:8,t:'hug',b:'hug',txt:'luv u',txt2:'Thinking of you. Home by six. ❤️',em:'❤️ 😘',let:'I still look for you in every room. I love you more now than on the day we met.',deed:'She scrapes the ice off his windshield before he wakes up.',gift:'He gives her the last piece of pie.',late:'He never said it out loud. She found it in his letters.',sil:'You say "I love you." The other person says nothing. You hear that silence for years.',tune:[60,64,69,67],draw:'heart',sign:'the I LOVE YOU hand: thumb, first finger and little finger up',lang:['Te quiero.',"Je t'aime.",'Ich liebe dich.','Ti voglio bene.','Eu te amo.','Nakupenda.','Mahal kita.','大好きです。','أحبك.','사랑해요.','我爱你。']},
 thanks:{g:1,t:'handshake',b:'handshake',txt:'thx',txt2:'Thank you for driving me today. I would have missed the test without you.',em:'🙏 😊',let:'You stayed late to help me read that form. I have not forgotten it. Thank you.',deed:'He mows the lawn of the neighbor who mowed his.',gift:'She leaves warm bread on your porch.',late:'A card arrives a year later. It is the one you keep.',sil:'You hold the door. They walk past without a word. You notice.',tune:[67,65,64,60],draw:'flower',sign:'the sign THANK YOU: flat fingers move from the chin toward the other person',lang:['Gracias.','Merci.','Danke.','Grazie.','Obrigado. / Obrigada.','Asante.','Salamat.','ありがとう。','شكرًا.','감사합니다.','谢谢。']},
 no:{g:2,t:'none',b:'crossed',txt:'no thx',txt2:'No, thank you. I hope you find someone for it!',em:'🙅 🙂',let:'Thank you for thinking of me. I have to say no this time, and I hope you will ask again.',deed:'She closes the door, politely, and locks it.',gift:'He slides the money back across the table.',late:'She does not call back. After a week, you have your answer.',sil:'You ask. Nobody speaks. Most people hear a no.',tune:[62,59,55],draw:'stop',sign:'the sign NO: two fingers snap down to the thumb',lang:['No, gracias.','Non, merci.','Nein, danke.','No, grazie.','Não, obrigado. / Não, obrigada.','Hapana, asante.','Hindi, salamat.','いいえ、結構です。','لا، شكرًا.','아니요, 괜찮아요.','不，谢谢。']},
 did:{g:3,t:'hug',b:'handshake',txt:'u did it',txt2:'YOU DID IT! 🎉 I am telling everyone!',em:'🎉 🏆 👏',let:'I watched you study at that table every night. Today you passed. I have never been so proud.',deed:'The whole crew stops work, stands up and claps.',gift:'She frames the certificate and hangs it where company will see it.',late:'Your old teacher tells you twenty years later. You still stand taller.',sil:'You finish the job. No one says a thing. You wonder if it mattered.',tune:[60,64,67,72,76],draw:'star',sign:'applause in sign language: both hands up, fingers shaking in the air',lang:['¡Lo lograste!','Tu as réussi !','Du hast es geschafft!','Ce l\'hai fatta!','Você conseguiu!','Umefanikiwa!','Nagawa mo!','やったね！','لقد نجحت!','해냈어요!','你做到了！']}};
var LN=['Spanish','French','German','Italian','Portuguese','Swahili','Tagalog','Japanese','Arabic','Korean','Chinese'],LC=['es-ES','fr-FR','de-DE','it-IT','pt-BR','sw-KE','fil-PH','ja-JP','ar-SA','ko-KR','zh-CN'];
var DRAW={sun:'<circle cx="150" cy="95" r="38"/><path d="M150 30v14M150 146v14M85 95h14M201 95h14M104 49l10 10M186 131l10 10M196 49l-10 10M114 131l-10 10M134 90h.1M166 90h.1M132 106q18 16 36 0"/>',
 heart:'<path d="M150 160C60 100 90 40 130 52c12 4 20 18 20 18s8-14 20-18c40-12 70 48-20 108z"/>',mend:'<path d="M95 60h110v60q0 38-55 38t-55-38zM205 76q32 4 26 30t-30 22M150 60l-10 26 18 18-14 24 8 30"/><path d="M128 88l26-8M136 112l30-6M130 134l28-4"/>',
 flower:'<circle cx="150" cy="62" r="13"/><path d="M150 49q-10-26 0-32 10 6 0 32M163 62q26-10 32 0-6 10-32 0M150 75q-10 26 0 32 10-6 0-32M137 62q-26-10-32 0 6 10 32 0M150 107v58M150 140q-30-4-36-24 28-2 36 24M150 150q30-4 36-24-28-2-36 24"/>',
 stop:'<path d="M122 28h56l40 40v56l-40 40h-56l-40-40V68z"/><path d="M104 96h92"/>',star:'<path d="M150 22l21 46 50 6-37 34 10 50-44-25-44 25 10-50-37-34 50-6z"/>'};

var st={m:'fine',own:'',way:'tone',t:0,who:'m',turns:true};
/* ---------- PICTURES FROM THE SHEETS ---------- */
function pos(n){return(n%3*50)+'% '+(Math.floor(n/3)*50)+'%'}
function cell(sheet,n,alt,cls){return'<div class="ph '+(cls||'')+'" role="img" aria-label="'+esc(alt)+'" style="background-image:url(/img/howsay/'+sheet+'.webp);background-position:'+pos(n)+'"></div>'}
/* a camera: one host's face in close-up, closed and open mouth on top of each other */
function Cam(el,who){var o={el:el,who:who,n:6};el.classList.add('cam');el.innerHTML='<i class="on"></i><i></i><i class="op"></i>';o.a=el.children[0];o.b=el.children[1];o.o=el.children[2];
 o.cast=function(w){o.who=w;var c=w==='m'?'w':'m';o.a.style.backgroundImage=o.b.style.backgroundImage='url(/img/howsay/'+c+'.webp)';o.o.style.backgroundImage='url(/img/howsay/'+c+'o.webp)';o.set(o.n)};
 o.set=function(n){if(typeof n==='string')n=FACES.indexOf(n);if(n<0)n=6;o.n=n;var on=o.a.classList.contains('on')?o.a:o.b,off=on===o.a?o.b:o.a;off.style.backgroundPosition=o.o.style.backgroundPosition=pos(n);off.classList.add('on');on.classList.remove('on');el.setAttribute('role','img');el.setAttribute('aria-label',NAME[o.who]+', face: '+FACES[n])};
 o.mouth=function(v){o.o.style.opacity=v?1:0};o.cast(who);return o}
var CM=Cam($('cm'),'m'),CB=Cam($('cb'),'b'),SC={m:CM,b:CB},LC1,live=CM;
/* shot: 'split' (two close-ups), 'm' or 'b' (the desk, that host talking to the Learner) */
function shot(k){$('stage').dataset.shot=k}
function mouth(v){live.mouth(v>.5)}
function face(n){shot('split');SC[st.who].set(n)}
function cap3(who,t){$('cap').innerHTML=t?'<b>'+NAME[who]+'</b> '+esc(t):''}

/* ---------- SOUND ---------- */
var AC=null,BUF={},cur=null,raf=0,SS=window.speechSynthesis;
function ac(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC}
function load(n){if(!BUF[n])BUF[n]=fetch('/audio/howsay/'+n+'.mp3').then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(b){return new Promise(function(ok,no){ac().decodeAudioData(b,ok,no)})}).catch(function(e){delete BUF[n];throw e});return BUF[n]}
var run=0;
function hush(){run++;[CM,CB,LC1].forEach(function(c){c&&c.mouth(0)});if(cur){try{cur.onended=null;cur.stop()}catch(e){}cur=null}try{SS&&SS.cancel()}catch(e){}cancelAnimationFrame(raf);mouth(0);$('stop').hidden=true}
function still(ms,id){return new Promise(function(ok){setTimeout(function(){ok(id===run)},ms)})}
function flap(ms,id){if(RM)return still(ms,id);var t0=performance.now();(function f(){if(id!==run)return;var t=performance.now()-t0;if(t>ms){mouth(0);return}mouth(Math.sin(t/62)>.1?1:0);raf=requestAnimationFrame(f)})();return still(ms,id)}
/* play part i of a recording; the mouth of that camera follows the loudness. keep = part of a longer exchange */
function say(n,i,who,cam,keep){if(!keep)hush();var id=run,f=who+'-'+n;if(!CUES[f])f='m-'+n;var q=CUES[f]&&CUES[f][i];$('stop').hidden=false;live=cam||SC[who];
 function end(ok){live.mouth(0);if(id===run&&!keep)$('stop').hidden=true;return ok}
 var ms=q?(q[1]-q[0])*1000:1300;
 if(quiet||!q||!ac())return flap(Math.max(900,ms),id).then(end);
 return load(f).then(function(b){if(id!==run)return false;return new Promise(function(ok){var s=AC.createBufferSource(),an=AC.createAnalyser(),D=new Uint8Array(256),hold=0,c=live;an.fftSize=256;s.buffer=b;s.connect(an);an.connect(AC.destination);cur=s;
  s.onended=function(){cancelAnimationFrame(raf);c.mouth(0);cur=null;ok(id===run)};s.start(0,q[0],q[1]-q[0]);
  if(!RM)(function g(){if(id!==run||!cur)return;an.getByteTimeDomainData(D);var m=0;for(var k=0;k<256;k++)m=Math.max(m,Math.abs(D[k]-128));var t=performance.now();if(t-hold>75){c.mouth(m>9);hold=t}raf=requestAnimationFrame(g)})()})}).catch(function(){return flap(ms,id)}).then(end)}
/* a conversation: each beat is [who, recording, part, words, that host's face, the other host's face, shot] */
function scene(B,done){hush();var id=run,k=0;$('stop').hidden=false;(function go(ok){if(ok===false||id!==run)return;if(k>=B.length){$('stop').hidden=true;done&&done();return}var b=B[k++];shot(b[6]||'split');if(b[4]!==undefined&&b[4]!==null)SC[b[0]].set(b[4]);if(b[5]!==undefined&&b[5]!==null)SC[OTHER[b[0]]].set(b[5]);cap3(b[0],b[3]);
 say(b[1],b[2],b[0],null,1).then(function(ok){if(ok)still(quiet?700:260,id).then(go)})})()}
var MT=["Good morning! I'm Maya.","Ben, how are you this morning?","Did you believe that?","Same words. Eight different mornings. Pick one, and listen.","See? That lands.","Wow. That was ice.","Whoa. Easy, Ben.","Oh, Ben. That one hurt.","Are you all right? You sound scared.","Mm hmm. Sure.","Why are we whispering?","You can hear that smile!","You tell us which one you believe.","The guest chair is yours.","Yes! He felt that!","Close. Now look at his face.","Let's try that one again. That's why we're here.","You've got a good eye.","Look again. Start with the eyebrows."],
 BT=["And I'm Ben. This is How You Say It.","I'm fine.","Now that one, I believe.","Brrr. Did somebody open a window?","Okay. What did I do?","Hey. Do you want to talk about it?","Something's wrong. What happened?","She did not mean one word of that.","That one was just for me. And now you.","Now I'm smiling too.","She'll say one thing with her voice, and another with her face.","I'll be the other guy. Say it any way you like.","You got me. Thank you.","Ouch.","Nailed it!","That one fools a lot of people."];
function M(i,f,o,s){return['m','talk',i,MT[i],f,o,s]}function B(i,f,o,s){return['b','talk',i,BT[i],f,o,s]}
var RF={m:[0,4,4,3,3,5,0,8],b:[0,5,4,3,4,5,0,8]}; /* how the listener's face answers each voice */
function react(who,t){return who==='m'?B(2+t,RF.b[t]):M(4+t,RF.m[t])}
var PR={warm:[.92,1.05],cold:[.9,.75],angry:[1.1,.8],sad:[.72,.8],afraid:[1.12,1.3],sarcastic:[.78,.95],whisper:[.85,.9],joyful:[1.12,1.35]};
function robot(t,tone,lang){hush();var id=run;$('stop').hidden=false;if(quiet||!SS)return flap(600+t.length*60,id).then(function(x){$('stop').hidden=true;return x});
 return new Promise(function(ok){var u=new SpeechSynthesisUtterance(t),p=PR[tone]||[.95,1],to=setTimeout(fin,3000+t.length*140),dn=0;u.rate=p[0];u.pitch=p[1];u.volume=tone==='whisper'?.45:1;u.lang=lang||'en-US';function fin(){if(dn)return;dn=1;clearTimeout(to);if(id===run){mouth(0);$('stop').hidden=true}ok(id===run)}u.onend=fin;u.onerror=fin;if(!RM)flap(600+t.length*70,id);else live=live;SS.speak(u)})}
function tune(N){if(quiet||!ac())return;var t=AC.currentTime+.05;N.forEach(function(m,i){var last=i===N.length-1,l=last?1.5:.42;[1,2].forEach(function(h){var o=AC.createOscillator(),g=AC.createGain();o.type=h>1?'sine':'triangle';o.frequency.value=440*Math.pow(2,(m-69)/12)*h;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(h>1?.05:.17,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+l);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+l)});t+=.4})}

/* ---------- THE WAYS ---------- */

function text(){return st.own||TXT[st.m]}
function speak(t){live=SC[st.who];cap3(st.who,text());return st.own?robot(st.own,TONES[t]):say(st.m,t,st.who)}
/* the line, then the other host's honest reaction */
function line(t){if(st.own){SC[st.who].set(FOF[t]);SC[OTHER[st.who]].set(RF[OTHER[st.who]][t]);shot('split');return speak(t)}scene([[st.who,st.m,t,TXT[st.m],FOF[t],6],react(st.who,t)])}
var FOF=[0,1,2,3,4,5,6,8]; /* the face that goes with each voice */
function chips(L,on,k){return'<div class="chips" role="group">'+L.map(function(x,i){return'<button data-'+k+'="'+i+'" aria-pressed="'+(i===on)+'">'+esc(cap(x))+'</button>'}).join('')+'</div>'}
var X=function(){return W[st.m]};
var WAYS=[
 ['The voice',[
  ['tone','Tone of voice',function(){return chips(TONES,st.t,'tone')+'<p class="q">'+(st.own?'You typed your own words, so your device reads them. Its voice can only bend a little. Pick one of the six ready sentences to hear real feeling.':NAME[st.who]+' means: <b>'+esc(MEAN[st.m][st.t])+'</b>')+'</p><p class="sm">Same words every time. Only the voice and face change.</p>'},function(){line(st.t)}],
  ['stress','The word you lean on',function(){return'<p class="q" id="mny">I never said she took the money.</p>'+chips(['I','never','said','she','took','money'],-1,'st')+'<p id="stm" class="q"></p><p class="sm">Seven plain words. Lean on a different one and the meaning moves.</p>'}],
  ['loud','Loud and soft',function(){return chips(['Whispered','Said','Shouted'],-1,'ld')+'<p>A whisper says: this is only for you. A shout says: this cannot wait. The words did not change.</p>'}],
  ['sound','Sounds with no words',function(){return chips(['a laugh','a sigh','a gasp','crying','hmmm','tsk, tsk','shhh','ahem'],-1,'sd')+'<p id="sdm" class="q"></p><p class="sm">No dictionary needed. Babies send and read many of these long before they have words.</p>'}],
  ['silence','Silence',function(){return'<p class="q">'+esc(st.own?'You wait for an answer. None comes. Now you are writing the answer in your own head.':X().sil)+'</p><p>Saying nothing still says something. But a listener has to guess, and people often guess the worst.</p>'},function(){hush();cap3(0,'');face('looking away');SC[OTHER[st.who]].set('sad')}]]],
 ['The face and body',[
  ['face','The face',function(){return chips(FACES,SC[st.who].n,'fc')+'<p class="q" id="fcm">'+FSAY[SC[st.who].n]+'</p><p class="sm">A face is a clue, not proof. One person\'s angry look is another person\'s thinking look. When it matters, ask.</p>'}],
  ['eyes','The eyes',function(){return chips(['Looking at you','Looking away'],-1,'ey')+'<p class="q" id="eym"></p><p>In some families and countries, looking straight at an elder is honest. In others, it is rude. Looking away does not prove a lie.</p>'}],
  ['hands','The hands',function(){return'<div class="show">'+cell('ges',X().g,GEST[X().g],'gs')+'</div>'+chips(['wave','heart','stop','thumb up','shrug','point','crossed arms','quiet','open arms'],X().g,'gs')+'<p class="q" id="gsm">'+GEST[X().g]+'</p><p class="sm" id="gsb">'+GBAD[X().g]+'</p>'}],
  ['space','Distance',function(){return'<div class="show">'+cell('two',1,'Two people a comfortable distance apart','tw')+'</div>'+chips(['Far apart','A friendly distance','Too close','Turned away'],1,'sp')+'<p class="q" id="spm">Close enough to talk, far enough to breathe.</p>'}],
  ['touch','Touch',function(){var k=X().t==='none'?'handshake':X().t;return'<div class="show">'+cell('two',BODY[k],k,'tw')+'</div>'+chips(['Handshake','Hug','Hand on the shoulder'],['handshake','hug','shoulder'].indexOf(k),'tc')+'<p class="q" id="tcm"></p><p class="sm">Touch is the first language we learn and the easiest to misuse. If you are not sure it is welcome, ask, or leave it out.</p>'}],
  ['posture','How you sit and stand',function(){return'<div class="show">'+cell('two',BODY[X().b],X().b,'tw')+'</div><p class="q">'+{bench:'Side by side. It is easier to talk about a hard thing when nobody has to stare.',shoulder:'Leaning in, head low: I am with you.',hug:'Nothing held back.',handshake:'Straight, open, facing you: I respect you.',crossed:'Arms closed, body turned: this door is shut.'}[X().b]+'</p>'}]]],
 ['Written and drawn',[
  ['letter','A letter',function(){return'<div class="paper"><p>'+esc(st.own||X().let)+'</p></div><p>A letter can be read again in forty years. Take your time with it.</p>'}],
  ['textmsg','A text message',function(){return'<div class="ph1"><span class="bub">'+esc(st.own||X().txt)+'</span>'+(st.own?'':'<span class="bub b2">'+esc(X().txt2)+'</span>')+'</div><p>'+(st.own?'No voice, no face. The reader has to supply the tone.':'The first one leaves the reader guessing. The second one takes ten more seconds and leaves no doubt.')+'</p>'}],
  ['emoji','Little pictures',function(){return'<p class="emo">'+(st.own?'🙂 ❓':X().em)+'</p><p>People put the face back into the message. The same little picture can look different on another phone, and mean something different to a grandchild.</p>'}],
  ['drawing','A drawing',function(){return'<svg class="drw" viewBox="0 0 300 180" role="img" aria-label="A simple line drawing">'+DRAW[X().draw]+'</svg><p>People were drawing on cave walls tens of thousands of years before anyone wrote a word.</p>'}],
  ['sign','A sign on the wall',function(){return'<div class="signs"><b style="background:#b3131b;color:#fff;border-radius:10px">STOP</b><b style="background:#F2C14E;color:#000">⚠ WET FLOOR</b><b style="background:#0b6b34;color:#fff">EXIT ➜</b></div><p>Color and shape speak before the letters do. Someone who cannot read yet still knows red means stop.</p>'}]]],
 ['Across a distance',[
  ['tongue','Another language',function(){return st.own?'<p class="q">Pick one of the six ready sentences to see it in eleven languages.</p><p><a href="https://www.globalsovereignuniversity.org/language-bridge">The Language Bridge</a> can translate your own words, with two people talking.</p>':'<div class="lg">'+X().lang.map(function(l,i){return'<button data-lg="'+i+'"><span>'+LN[i]+'</span><b lang="'+LC[i].slice(0,2)+'">'+esc(l)+'</b></button>'}).join('')+'</div><p class="sm">Tap one to hear it, if your device has that voice. Forms change with who is speaking and how well you know them.</p>'}],
  ['signl','Sign language',function(){return'<p class="q">'+(st.own?'Sign languages are full languages, with their own grammar.':'In American Sign Language: '+esc(X().sign)+'.')+'</p><p>Face and body are part of the grammar, so a written line cannot teach it. Learn from people who live in it: <a href="/signed-conversations.html">Signed Conversations</a>.</p>'}],
  ['music','Music',function(){return'<button class="gold" data-tn="1">Play it as a tune</button><p>Rising notes tend to sound hopeful to many listeners, and falling ones sad. What a tune means also depends on the songs you grew up with.</p>'}],
  ['noVoice','When you cannot be heard',function(){return'<p class="q">Hands, flags, lights, taps and dots.</p><p>Braille, Morse code, ship\'s flags and more, for the times and people a voice cannot reach.</p><a class="gold" href="/when-you-cannot-be-heard.html">See them all</a>'}]]],
 ['Without saying it',[
  ['deed','Something you do',function(){return'<p class="q">'+esc(st.own?'You do it instead of saying it.':X().deed)+'</p><p>Some people never say the words. Look at what they do.</p>'}],
  ['gift','Something you give',function(){return'<p class="q">'+esc(st.own?'You leave it on the porch, with no card.':X().gift)+'</p><p>The price is the smallest part of the message.</p>'}],
  ['time','When you answer',function(){return'<p class="q">'+esc(st.own?'You answer in one minute, or in one week. That is a message too.':X().late)+'</p><p>Waiting has a meaning, even when none was intended.</p>'}]]]];
var BY={},COUNT=0;WAYS.forEach(function(g){g[1].forEach(function(w){BY[w[0]]=w;COUNT++})});
$('wn').textContent=COUNT;
$('ways').innerHTML=WAYS.map(function(g){return'<div class="grp"><h3>'+g[0]+'</h3>'+g[1].map(function(w){return'<button data-w="'+w[0]+'">'+w[1]+'</button>'}).join('')+'</div>'}).join('');
function way(k,go){var w=BY[k];st.way=k;[].forEach.call($('ways').querySelectorAll('button'),function(b){b.setAttribute('aria-pressed',b.dataset.w===k)});$('wt').textContent=w[1];$('wb').innerHTML=w[2]();$('wm').textContent='"'+text()+'"';if(go&&w[3])w[3]();else if(go)hush();seen(k)}
var SEEN={};function seen(k){SEEN[k]=1;$('wc').textContent=Object.keys(SEEN).length}
var used=0;function tool(){if(used)return;used=1;try{d.dispatchEvent(new CustomEvent('gsu:tool-used',{detail:{tool:'how-you-say-it'}}))}catch(e){}}
function press(box,b){[].forEach.call(b.parentNode.children,function(x){x.setAttribute('aria-pressed',x===b)})}
$('msgs').innerHTML=MSG.map(function(m){return'<button data-m="'+m[0]+'">'+esc(m[1])+'</button>'}).join('');
function msg(k){st.m=k;st.own='';$('own').value='';mk();way(st.way,true)}
function mk(){[].forEach.call($('msgs').children,function(b){b.setAttribute('aria-pressed',!st.own&&b.dataset.m===st.m)})}
$('msgs').onclick=function(e){var b=e.target.closest('button');if(b){tool();ac();msg(b.dataset.m)}};
$('of').onsubmit=function(e){e.preventDefault();var v=$('own').value.replace(/\s+/g,' ').trim();if(!v)return;tool();ac();st.own=v;mk();way(st.way,true)};
$('ways').onclick=function(e){var b=e.target.closest('button');if(!b)return;tool();ac();way(b.dataset.w,true);var r=$('wp').getBoundingClientRect(),top=innerWidth<=900?innerWidth*.56+66:60;if(r.top<top-4||r.top>innerHeight*.6)scrollTo({top:Math.max(0,scrollY+(innerWidth<=900?r.top-top:$('top').getBoundingClientRect().top-56)),behavior:RM?'auto':'smooth'})};
function turn(){if(st.turns){st.who=OTHER[st.who]}}
[].forEach.call($('who').children,function(b){b.onclick=function(){tool();var k=b.dataset.who;st.turns=k==='t';if(k!=='t')st.who=k;press(0,b);labcast();way(st.way,true)}});
var STM=['Someone else said it.','I would not say such a thing. Not once.','I may have hinted it. I did not say it.','I think somebody else took it.','Maybe she borrowed it.','She took something. It was not the money.'];
var SDM=['Joy, or nerves. The face tells you which.','Tired, or giving up, or glad it is over.','Surprise. Look where the eyes went.','Pain, or joy too big for words.','I am thinking. Give me a moment.','You should know better.','Quiet now.','I am here. Please notice me.'];
$('wb').onclick=function(e){var b=e.target.closest('button');if(!b)return;var D=b.dataset,i;tool();ac();
 if(D.tone){st.t=+D.tone;turn();way('tone',true)}
 else if(D.st){i=+D.st;press(0,b);$('stm').textContent=STM[i];$('mny').innerHTML=['I','never','said','she','took','the','money.'].map(function(w,j){return j===(i===5?6:i)?'<b class="hot">'+w.toUpperCase()+'</b>':w}).join(' ');shot('split');CM.set([6,1,5,5,6,5][i]);CB.set([4,6,5,4,6,5][i]);cap3('m','I never said she took the money.');say('money',i+1,'m')}
 else if(D.ld){i=+D.ld;press(0,b);line([6,0,2][i])}
 else if(D.sd){i=+D.sd;press(0,b);$('sdm').textContent=SDM[i];shot('split');CM.set([8,3,4,3,6,1,6,6][i]);CB.set([8,3,4,3,6,4,6,6][i]);cap3('m','('+['a laugh','a sigh','a gasp','crying','hmmm','tsk, tsk','shhh','ahem'][i]+')');say('sound',i,'m')}
 else if(D.fc){hush();face(+D.fc);SC[OTHER[st.who]].set([0,4,4,3,4,5,6,5,8][+D.fc]);press(0,b);$('fcm').textContent=FSAY[SC[st.who].n]}
 else if(D.ey){i=+D.ey;press(0,b);face([0,7][i]);$('eym').textContent=['I am here, and I am listening.','She may be ashamed, shy, tired, thinking or being respectful.'][i];speak(i?3:0)}
 else if(D.gs){i=+D.gs;press(0,b);$('wb').querySelector('.gs').style.backgroundPosition=pos(i);$('gsm').textContent=GEST[i];$('gsb').textContent=GBAD[i];$('wb').querySelector('.gs').setAttribute('aria-label',GEST[i])}
 else if(D.sp){i=+D.sp;press(0,b);var c=[0,1,2,7][i];$('wb').querySelector('.tw').style.backgroundPosition=pos(c);$('spm').textContent=['Polite, or cold. Or strangers.','Close enough to talk, far enough to breathe.','He is leaning back. His body already answered.','Whatever she says now, her back said it first.'][i]}
 else if(D.tc){i=+D.tc;press(0,b);$('wb').querySelector('.tw').style.backgroundPosition=pos([3,4,5][i]);$('tcm').textContent=['We have an agreement, or a beginning.','You are not alone.','I am sorry this happened to you.'][i]}
 else if(D.lg){i=+D.lg;press(0,b);live=SC[st.who];cap3(st.who,X().lang[i]);robot(X().lang[i].split(' / ')[0],'',LC[i])}
 else if(D.tn){hush();tune(X().tune)}};

/* ---------- WHICH ONE DO YOU BELIEVE? ---------- */
var GOOD=[0,6,7],GV=[0,6,7]; /* kind voices: warm, whisper, joyful */
var lab={v:0,f:5};
$('lv1').innerHTML=TONES.map(function(t,i){return'<button data-v="'+i+'">'+cap(t)+'</button>'}).join('');$('lf1').innerHTML=FACES.map(function(t,i){return'<button data-f="'+i+'">'+cap(t)+'</button>'}).join('');
function agree(v,f){return FOF[v]===f||(v===6&&(f===0||f===6||f===7))||(v===0&&(f===8||f===6))||(v===7&&f===0)||(v===1&&f===6)||(v===3&&f===7)||(v===4&&f===7)}
function reads(v,f){var m=st.own?null:MEAN[st.m];if(agree(v,f))return'<b>The voice and the face agree.</b> '+(m?'Most people will hear: "'+esc(m[v])+'"':'People will believe it.');
 var kindV=GV.indexOf(v)>=0,kindF=[0,6,8].indexOf(f)>=0;return'<b>They do not agree.</b> The voice sounds '+TONES[v].replace('whisper','secret')+'. The face looks '+FACES[f].replace('looking away','away')+'. '+(kindV&&!kindF?'People will wonder what is not being said.':!kindV&&kindF?'People may think it is teasing, or a hurt hiding behind the look.':'People will feel the trouble, but not know its name.')+' The kind thing is to ask.'}
function labgo(play){[].forEach.call($('lv1').children,function(b,i){b.setAttribute('aria-pressed',i===lab.v)});[].forEach.call($('lf1').children,function(b,i){b.setAttribute('aria-pressed',i===lab.f)});$('lr').innerHTML=reads(lab.v,lab.f);LC1.set(lab.f);if(play){if(st.own){live=LC1;robot(st.own,TONES[lab.v])}else say(st.m,lab.v,LC1.who,LC1)}}
function labcast(){LC1.cast(st.turns?'m':st.who)}LC1=Cam($('lp'),'m');
$('lv1').onclick=function(e){var b=e.target.closest('button');if(b){tool();lab.v=+b.dataset.v;labgo(1)}};$('lf1').onclick=function(e){var b=e.target.closest('button');if(b){tool();lab.f=+b.dataset.f;labgo(1)}};
$('lh').onclick=function(){tool();$('stage').scrollIntoView({behavior:RM?'auto':'smooth',block:'center'});scene([B(10,6,6,'split'),M(12,0,6,'split')])};
$('lx').onclick=function(){tool();do{lab.v=Math.floor(Math.random()*8);lab.f=Math.floor(Math.random()*9)}while(agree(lab.v,lab.f));labgo(1)};$('ls').onclick=function(){tool();labgo(1)};

/* ---------- THE ENDLESS PART: GOOD, BETTER, BEST ---------- */
var G={said:0,l:'good',n:0,best:0,q:null,done:false};try{G.best=+localStorage.getItem('gsu_hysi_best')||0}catch(e){}
var FW=['warm','cold','angry','sad','afraid','doubtful','calm','avoiding you','joyful'],MW=['warm','cold','angry','sad','alarmed','doubtful','calm','confused','delighted'];
/* pairs too alike to be fair as wrong answers */
var NEAR={0:[8],8:[0],1:[6,2],6:[1],2:[1,7],3:[4,7],4:[3],5:[7],7:[3,5]};
function opts(ans,words,near){var o=[];words.forEach(function(w,i){if(i!==ans&&(near[ans]||[]).indexOf(i)<0)o.push(i)});return mix([ans].concat(mix(o).slice(0,3)))}
function score(ok){if(ok){G.n++;if(G.n>G.best){G.best=G.n;try{localStorage.setItem('gsu_hysi_best',G.best)}catch(e){}}try{d.dispatchEvent(new Event('gsu:finish'))}catch(e){}}else G.n=0;$('gs').textContent=G.n;$('gb').textContent=G.best}
function next(){hush();G.done=false;$('gr').innerHTML='';$('gx').textContent='Another one';[].forEach.call($('lv').children,function(b){b.setAttribute('aria-pressed',b.dataset.l===G.l)});if(G.l==='good')good();else if(G.l==='better')better();else best()}
function good(){var man=Math.random()<.5,n;do n=Math.floor(Math.random()*9);while(n===6||n===G.last);G.last=n;var W2=man?MW:FW;G.q={a:n,w:W2};$('gq').innerHTML='<p class="q">Look at '+(man?'his':'her')+' face. What do you see?</p><div class="show">'+cell(man?'m':'w',n,'A face to read')+'</div><div class="chips">'+opts(n,W2,NEAR).map(function(i){return'<button data-a="'+i+'">'+cap(W2[i])+'</button>'}).join('')+'</div>'}
function better(){var m=pick(MSG)[0],v,f,n=0,w=pick(['m','b']),P=w==='m'?['She','her','she']:['He','his','he'];do{v=Math.floor(Math.random()*8);f=Math.floor(Math.random()*9)}while((v===6||f===6||(Math.random()<.5&&agree(v,f)))&&n++<50);G.q={a:agree(v,f)?1:0,v:v,f:f,m:m,w:w,P:P};
 $('gq').innerHTML='<p class="q">'+NAME[w]+' says "'+TXT[m]+'"</p><div class="show"><div id="qc" class="ph"></div></div>'+(quiet?'<p>Sound is off. The voice is <b>'+TONES[v]+'</b>.</p>':'<div class="chips"><button class="gold" data-pl="1">Hear '+P[1].replace('his','him')+'</button></div>')+'<p>Do the voice and the face agree?</p><div class="chips"><button data-a="1">They agree</button><button data-a="0">They do not</button></div>';G.q.cam=Cam($('qc'),w);G.q.cam.set(f)}
/* BEST: a real moment. Four choices, and the other person answers with his face. */
var WHO=[['your brother',1],['your neighbor',0],['your boss',-1],['your best friend',1],['a customer',-1],['your teenage son',1],['a man at church',0],['your husband',1],['a new coworker',-1],['your uncle',1]];
var EV=[
 {t:'You broke his good drill and he just found it.',m:{sorry:3},v:{warm:3,sad:3,whisper:1,afraid:1,cold:-2,angry:-3,sarcastic:-3,joyful:-2},f:{warm:1,sad:3,calm:1,'looking away':0,afraid:1,joyful:-3,sarcastic:-3,angry:-3,cold:-2},b:{normal:3,shoulder:1,bench:1,handshake:2,hug:0,close:-2,crossed:-2,back:-3,far:-1}},
 {t:'His old dog died this morning.',m:{sorry:3,love:1},v:{warm:3,sad:3,whisper:3,afraid:0,cold:-3,angry:-3,sarcastic:-3,joyful:-3},f:{warm:2,sad:3,calm:1,'looking away':0,afraid:0,joyful:-3,sarcastic:-3,angry:-3,cold:-2},b:{normal:1,shoulder:3,bench:3,hug:2,handshake:1,close:-2,crossed:-3,back:-3,far:-1}},
 {t:'He passed the test he failed twice before.',m:{did:3,love:1},v:{warm:2,joyful:3,whisper:0,sad:-2,afraid:-2,cold:-3,angry:-3,sarcastic:-3},f:{warm:2,joyful:3,calm:0,sad:-2,afraid:-2,'looking away':-2,cold:-3,angry:-3,sarcastic:-3},b:{handshake:3,hug:3,normal:1,shoulder:2,bench:0,close:-2,crossed:-3,back:-3,far:-1}},
 {t:'He gave up his Saturday to help you move.',m:{thanks:3,love:0},v:{warm:3,joyful:3,whisper:0,sad:0,afraid:-2,cold:-2,angry:-3,sarcastic:-3},f:{warm:3,joyful:3,calm:0,sad:0,afraid:-2,'looking away':-1,cold:-2,angry:-3,sarcastic:-3},b:{handshake:3,hug:2,normal:2,shoulder:2,bench:1,close:-2,crossed:-2,back:-3,far:-1}},
 {t:'He offers you a second piece of cake. You are full.',m:{no:3,thanks:0,fine:2},v:{warm:3,joyful:2,whisper:0,sad:0,afraid:-2,cold:-2,angry:-3,sarcastic:-3},f:{warm:3,joyful:2,calm:1,sad:-1,afraid:-2,'looking away':-1,cold:-2,angry:-3,sarcastic:-3},b:{normal:3,handshake:0,hug:0,shoulder:1,bench:2,close:-2,crossed:-2,back:-3,far:0}},
 {t:'You tripped on the step. You are not hurt, and he looks worried.',m:{fine:3,thanks:2},v:{warm:3,joyful:3,whisper:0,sad:-2,afraid:-2,cold:-1,angry:-2,sarcastic:-2},f:{warm:3,joyful:3,calm:2,sad:-2,afraid:-3,'looking away':-2,cold:-1,angry:-2,sarcastic:-2},b:{normal:3,handshake:1,hug:1,shoulder:2,bench:1,close:-2,crossed:-1,back:-2,far:0}},
 {t:'He leaves tonight for six months of work far away.',m:{love:3,thanks:1,fine:-1},pm:{thanks:3,love:-2},v:{warm:3,sad:2,whisper:2,joyful:0,afraid:0,cold:-3,angry:-3,sarcastic:-3},f:{warm:3,sad:2,calm:0,joyful:1,afraid:0,'looking away':-1,cold:-3,angry:-3,sarcastic:-3},b:{hug:3,handshake:2,shoulder:2,normal:1,bench:1,close:-1,crossed:-3,back:-3,far:-2}},
 {t:'You forgot you promised to pick him up. He waited an hour.',m:{sorry:3},v:{warm:3,sad:3,whisper:0,afraid:1,cold:-2,angry:-3,sarcastic:-3,joyful:-3},f:{warm:1,sad:3,calm:1,afraid:1,'looking away':-1,joyful:-3,sarcastic:-3,angry:-3,cold:-2},b:{normal:3,shoulder:1,bench:1,handshake:1,hug:0,close:-2,crossed:-3,back:-3,far:-2}}];
var TW=[['',{}],['',{}],['A saw is running, so it is very loud in here.',{whisper:-3}],['Other people are standing close by, listening.',{quiet:1}],['You are talking by telephone, so he cannot see you.',{phone:1}],['He does not hear well.',{whisper:-3,'looking away':-2}],['He has only one minute.',{bench:-2}]];
var BN=['far','normal','close','handshake','hug','shoulder','crossed','back','bench'],BL=['far away','face to face','very close','with a handshake','with a hug','a hand on his shoulder','arms crossed','back turned','side by side'];
function best(){var e,w,x;do{e=pick(EV);w=pick(WHO);x=pick(TW)}while(e.t===G.lt||(e.pm&&w[1]<0&&x[1].phone));G.lt=e.t;G.q={e:e,w:w,x:x,c:{}};
 $('gq').innerHTML='<p class="q"><b>'+cap(w[0])+'.</b> '+e.t+(x[0]?' '+x[0]:'')+'</p><p>Maya plays you, and Ben plays '+w[0]+'. Tell her what to do. Pick one from each row.</p>'+row('m','Your words',MSG.map(function(m){return[m[0],m[1]]}))+row('v','Your voice',TONES.map(function(t){return[t,cap(t)]}))+(x[1].phone?'':row('f','Your face',FACES.map(function(t){return[t,cap(t)]}))+row('b','Your body',BN.map(function(t,i){return[t,cap(BL[i])]})))+'<div class="chips"><button class="gold" id="gsay" disabled>Say it</button></div>'}
function row(k,l,o){return'<div class="rowx"><h3>'+l+'</h3><div class="chips" data-k="'+k+'">'+o.map(function(x){return'<button data-c="'+x[0]+'" aria-pressed="false">'+esc(x[1])+'</button>'}).join('')+'</div></div>'}
function judge(){var q=G.q,e=q.e,c=q.c,x=q.x[1],near=q.w[1],P=[],tot=0,max=0;
 var M=near<=0&&e.pm?e.pm:e.m,ms=M[c.m]===undefined?-3:M[c.m];if(c.m==='love'&&near<=0)ms=-3;add(ms,'"'+TXT[c.m]+'"',ms>1?'The right words for this moment.':ms>=0?'Close, but not what he needed to hear.':'Those words do not fit what happened.');
 var vs=e.v[c.v];if(x[c.v])vs=x[c.v];if(x.quiet&&c.v==='whisper'&&vs>=0)vs=3;add(vs,cap(c.v)+' voice',x[c.v]<0?'He could not hear you.':vs>1?'Your voice carried it.':vs>=0?'It did no harm, but it did not help much.':'Your voice said something else.');
 if(!x.phone){var fs=e.f[c.f];if(x[c.f])fs=x[c.f];add(fs,cap(c.f)+' face',fs>1?'Your face said the same thing.':fs>=0?'It did no harm, but he was looking for more.':x[c.f]<0?'He reads lips a little. You looked away.':'He believed your face before your words.');
  var bs=e.b[c.b];if(c.b==='hug')bs=near>0?bs:near===0?Math.min(bs,-1):-3;if(c.b==='shoulder'&&near<0)bs=Math.min(bs,0);if(x[c.b])bs=x[c.b];if(c.b==='far'&&/hear well/.test(q.x[0]))bs=-2;add(bs,cap(BL[BN.indexOf(c.b)]),c.b==='hug'&&near<=0?'You do not know him well enough for a hug.':bs>1?'Your body backed you up.':bs>=0?'All right, but there was a better place to stand.':'Your body pushed him away.');
  var vi=TONES.indexOf(c.v),fi=FACES.indexOf(c.f);if(!agree(vi,fi)&&!(vs>0&&fs>0)){tot-=1.5;P.push([-1,'Mixed message','Your voice and your face told two stories.'])}}
 function add(s,l,t){tot+=s;max+=3;P.push([s,l,t])}
 var pc=Math.max(0,Math.min(100,Math.round((tot+max)/(2*max)*100)));if(ms<0)pc=Math.min(pc,45);P.pc=pc;P.ok=pc>=85;P.r=pc>=95?'happy':pc>=85?'warm':ms<0?'confused':c.v==='angry'||c.f==='angry'?'angry':c.v==='sarcastic'||c.f==='sarcastic'?'doubtful':pc>=65?'calm':pc>=45?'confused':'sad';if(/dog/.test(e.t)&&P.ok)P.r='warm';return P}
var RT={happy:'He heard you. All of you.',warm:'He heard you.',calm:'He nods. It was not quite enough.',confused:'He is not sure what you meant.',doubtful:'He does not believe you.',angry:'Now he is angry too.',sad:'That hurt.'};
$('gq').onclick=function(e){var b=e.target.closest('button');if(!b||G.done)return;tool();ac();var q=G.q;
 if(b.dataset.pl){say(q.m,q.v,q.w,q.cam);return}
 if(b.dataset.a!==undefined){G.done=true;var a=+b.dataset.a,ok=a===q.a;b.classList.add(ok?'ok':'bad');[].forEach.call($('gq').querySelectorAll('[data-a]'),function(x){if(+x.dataset.a===q.a)x.classList.add('ok')});score(ok);
  $('gr').innerHTML=(ok?'<b>Yes.</b> ':'<b>Look again.</b> ')+(G.l==='good'?'Most people read this face as '+q.w[q.a]+'.':'The voice is '+TONES[q.v].replace('whisper','a whisper')+'. The face is '+FACES[q.f]+'. '+(q.a?'They tell one story.':'They tell two stories, so ask what is wrong.'));if(G.said++%4===0){var hm=Math.random()<.5;say('talk',ok?(hm?17:14):(hm?18:15),hm?'m':'b');$('gr').insertAdjacentHTML('beforeend','<p class="sm">'+(hm?'Maya: '+MT[ok?17:18]:'Ben: '+BT[ok?14:15])+'</p>')}return}
 if(b.dataset.c){var k=b.parentNode.dataset.k;press(0,b);q.c[k]=b.dataset.c;if(k==='v'&&q.c.m)say(q.c.m,TONES.indexOf(q.c.v),'m');$('gsay').disabled=!(q.c.m&&q.c.v&&(q.x[1].phone||(q.c.f&&q.c.b)));return}
 if(b.id==='gsay'){G.done=true;b.disabled=true;var P=judge();score(P.ok);say(q.c.m,TONES.indexOf(q.c.v),'m').then(function(ok){if(!ok)return;var A=P.ok?['b',12]:P.pc>=60?['m',15]:['b',13];say('talk',A[1],A[0],A[0]==='b'?q.cam:null).then(function(ok){if(ok&&A[0]==='b')say('talk',P.ok?14:16,'m')})});
  $('gr').innerHTML='<div class="res">'+(q.x[1].phone?'':cell('two',BODY[q.c.b],'How you stood'))+'<div id="rc" class="ph"></div></div><p class="q"><b>'+RT[P.r]+'</b> '+P.pc+' of 100.</p><ul>'+P.map(function(p){return'<li class="'+(p[0]>1?'g':p[0]>=0?'o':'n')+'"><b>'+esc(p[1])+':</b> '+p[2]+'</li>'}).join('')+'</ul>'+(P.ok?'':'<p><button id="gag">Try this moment again</button></p>');q.cam=Cam($('rc'),'b');q.cam.set(MFACE[P.r]);$('gr').insertAdjacentHTML('beforeend','<p class="sm">'+(P.ok?'Ben: '+BT[12]+' Maya: '+MT[14]:P.pc>=60?'Maya: '+MT[15]:'Ben: '+BT[13]+' Maya: '+MT[16])+'</p>');$('gr').scrollIntoView({behavior:RM?'auto':'smooth',block:'nearest'})}};
$('gr').onclick=function(e){if(e.target.id!=='gag')return;var q=G.q;G.done=false;$('gr').innerHTML='';q.c={};[].forEach.call($('gq').querySelectorAll('[data-c]'),function(x){x.setAttribute('aria-pressed','false')});$('gsay').disabled=true;$('gq').scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})};
$('lv').onclick=function(e){var b=e.target.closest('button');if(b){tool();G.l=b.dataset.l;next()}};$('gx').onclick=function(){tool();next()};

/* ---------- THE STAGE ---------- */
$('meet').onclick=function(){tool();ac();$('meet').textContent='Play the opening again';scene([M(0,0,8,'m'),B(0,0,0,'b'),M(1,0,6,'split'),B(1,1,0,'split'),M(2,5,7,'split'),M(3,0,0,'split')],function(){shot('split');CM.set(0);CB.set(0);cap3(0,'')})};
$('gh').onclick=function(){tool();$('stage').scrollIntoView({behavior:RM?'auto':'smooth',block:'center'});scene([M(13,0,0,'split'),B(11,0,0,'split')])};
$('stop').onclick=hush;$('snd').onclick=function(){quiet=!quiet;hush();$('snd').textContent=quiet?'Sound is off':'Sound is on';$('snd').setAttribute('aria-pressed',quiet);if(G.l==='better')next()};
shot('m');CM.set(0);CB.set(0);
mk();way('tone',false);shot('m');labgo(0);$('gb').textContent=G.best;next();
window.GSU_HOWSAY={version:'1.0.0',G:G,judge:judge,EV:EV,agree:agree,scene:scene,shot:shot,WAYS:WAYS,CUES:CUES};
})();
