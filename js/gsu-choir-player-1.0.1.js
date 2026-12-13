/* GSU Choir 2026 album player v1.0.0, Dec 13 2026. Renders the album playlist (10 songs) and the four Porch Chats with Gene
   into any element with id="gsu-choir-player" (or data-gsu-choir). One player, plays the list in order, Next and Back buttons,
   large touch targets. No cookies, no account. Fires gsu:tool-used once when someone presses play. */
(function(){
var D={"songs": [{"t": "Free to Learn, Free to Stand", "src": "https://read.globalsovereignuniversity.org/audio/choir/gsu-choir-2026-01-free-to-learn-free-to-stand.mp3", "d": 180}, {"t": "There Can Be a Better Life", "src": "https://read.globalsovereignuniversity.org/audio/choir/gsu-choir-2026-02-there-can-be-a-better-life.mp3", "d": 150}, {"t": "Listen, Copy, Pass It On", "src": "https://read.globalsovereignuniversity.org/audio/choir/gsu-choir-2026-03-listen-copy-pass-it-on.mp3", "d": 150}, {"t": "The Library Burns", "src": "https://read.globalsovereignuniversity.org/audio/choir/gsu-choir-2026-04-the-library-burns.mp3", "d": 150}, {"t": "Whatever Gets Measured Gets Done", "src": "https://read.globalsovereignuniversity.org/audio/choir/gsu-choir-2026-05-whatever-gets-measured-gets-done.mp3", "d": 150}, {"t": "Impossible in Disguise", "src": "https://read.globalsovereignuniversity.org/audio/choir/gsu-choir-2026-06-impossible-in-disguise.mp3", "d": 140}, {"t": "No Chains on a Mind That Reads", "src": "https://read.globalsovereignuniversity.org/audio/choir/gsu-choir-2026-07-no-chains-on-a-mind-that-reads.mp3", "d": 150}, {"t": "Hand to Hand", "src": "https://read.globalsovereignuniversity.org/audio/choir/gsu-choir-2026-08-hand-to-hand.mp3", "d": 150}, {"t": "The Porch Light Is Always On", "src": "https://read.globalsovereignuniversity.org/audio/choir/gsu-choir-2026-09-the-porch-light-is-always-on.mp3", "d": 150}, {"t": "Free to Learn, Free to Stand (Five Languages)", "src": "https://read.globalsovereignuniversity.org/audio/choir/gsu-choir-2026-10-free-to-learn-five-languages.mp3", "d": 180}], "chats": [{"t": "The Call That Isn't Your Bank", "room": "Keep my money safe", "src": "https://read.globalsovereignuniversity.org/audio/porch/porch-chat-1-the-call-that-isnt-your-bank.mp3", "d": 166}, {"t": "Stay Curious", "room": "Keep my mind sharp", "src": "https://read.globalsovereignuniversity.org/audio/porch/porch-chat-2-stay-curious.mp3", "d": 164}, {"t": "The Sunday Call", "room": "Stay close to my people", "src": "https://read.globalsovereignuniversity.org/audio/porch/porch-chat-3-the-sunday-call.mp3", "d": 156}, {"t": "You Are the Library", "room": "Be a living library", "src": "https://read.globalsovereignuniversity.org/audio/porch/porch-chat-4-you-are-the-library.mp3", "d": 169}]};
var CSS='.gcp{border:2px solid #D4AF37;border-radius:16px;padding:18px;margin:22px 0;background:#000;color:#F5F1E8;font-family:Arial,Helvetica,sans-serif}'+
'.gcp h2{font-family:Georgia,serif;color:#D4AF37;margin:0 0 4px;font-size:1.6rem}.gcp .gsub{color:rgba(245,241,232,.8);margin:0 0 12px}'+
'.gcp h3{font-family:Georgia,serif;color:#D4AF37;margin:16px 0 6px;font-size:1.2rem}'+
'.gcp ol{list-style:none;margin:0;padding:0}.gcp li{margin:0}'+
'.gcp li button{width:100%;display:flex;gap:12px;align-items:center;text-align:left;background:#0b0b0b;color:#F5F1E8;border:1px solid rgba(212,175,55,.35);border-radius:10px;padding:10px 12px;margin:4px 0;font:inherit;font-size:1.05rem;cursor:pointer;min-height:50px}'+
'.gcp li button:hover,.gcp li button:focus{outline:3px solid #C8102E;outline-offset:1px}'+
'.gcp li button.on{background:#2a2310;border-color:#D4AF37}.gcp .no{color:#D4AF37;font-weight:700;min-width:2em}.gcp .tm{margin-left:auto;color:rgba(245,241,232,.7);font-size:.9rem}'+
'.gcp .now{font-weight:700;color:#D4AF37;margin:8px 0}.gcp audio{width:100%;margin:6px 0}.gcp .ctl{display:flex;gap:10px;flex-wrap:wrap}'+
'.gcp .ctl button{font:inherit;font-weight:700;border-radius:12px;border:2px solid #D4AF37;background:#111;color:#F5F1E8;padding:10px 16px;cursor:pointer;min-height:48px}'+
'.gcp .ctl button.gold{background:#D4AF37;color:#000}.gcp a{color:#D4AF37}';
function fmt(s){return Math.floor(s/60)+':'+('0'+(s%60)).slice(-2)}
function build(host){
 if(host.getAttribute('data-gcp-done'))return;host.setAttribute('data-gcp-done','1');
 if(!document.getElementById('gcp-css')){var st=document.createElement('style');st.id='gcp-css';st.textContent=CSS;document.head.appendChild(st)}
 var L=D.songs.map(function(x,i){return {t:x.t,src:x.src,d:x.d,no:i+1,kind:'song'}}).concat(D.chats.map(function(x,i){return {t:x.t,src:x.src,d:x.d,no:'C'+(i+1),kind:'chat',room:x.room}}));
 var h='<div class="gcp"><h2>GSU Choir 2026</h2><p class="gsub">Ten songs, each introduced by Dr. Gene A Constant in his own voice, plus four Porch Chats with him. Press any title to play. The list plays straight through.</p>'+
  '<p class="now" aria-live="polite">Choose a song to begin.</p><audio controls preload="none"></audio>'+
  '<div class="ctl"><button class="gold" data-a="play">Play the album</button><button data-a="back">Back</button><button data-a="next">Next</button></div>'+
  '<h3>The album</h3><ol>';
 L.forEach(function(x,i){if(i==D.songs.length)h+='</ol><h3>Porch Chats with Gene, about 3 minutes each</h3><ol>';
  h+='<li><button data-i="'+i+'"><span class="no">'+x.no+'</span><span>'+x.t+(x.room?' <span style="color:rgba(245,241,232,.7)">('+x.room+')</span>':'')+'</span><span class="tm">'+fmt(x.d)+'</span></button></li>'});
 h+='</ol><p class="gsub" style="margin-top:12px">Lyrics for every song: <a href="https://read.globalsovereignuniversity.org/gsu-choir.html">The GSU Choir page</a>. Music made with the help of AI and written for Global Sovereign University.</p></div>';
 host.innerHTML=h;
 var au=host.querySelector('audio'),now=host.querySelector('.now'),btns=host.querySelectorAll('li button'),cur=-1,used=false;
 var IB='https://read.globalsovereignuniversity.org/audio/choir/intro/gsu-choir-2026-intro-',ph='';
 function go(i,skip){if(i<0||i>=L.length)return;cur=i;var s=L[i].kind=='song';if(s&&!skip){ph='intro';au.src=IB+('0'+L[i].no).slice(-2)+'.mp3'}else{ph='main';au.src=L[i].src}au.play().catch(function(){});
  now.textContent=(ph=='intro'?'Gene introduces: ':'Now playing: ')+(s?'Track '+L[i].no+'. ':'Porch Chat: ')+L[i].t;
  for(var k=0;k<btns.length;k++)btns[k].classList.toggle('on',k==i);
  if(!used){used=true;try{document.dispatchEvent(new CustomEvent('gsu:tool-used',{detail:{tool:'gsu-choir-player'}}))}catch(e){}}}
 for(var k=0;k<btns.length;k++)btns[k].addEventListener('click',function(){go(+this.getAttribute('data-i'))});
 au.addEventListener('ended',function(){if(ph=='intro'){go(cur,true);return}if(cur+1<L.length)go(cur+1)});
 host.querySelector('[data-a=play]').addEventListener('click',function(){go(cur<0?0:cur)});
 host.querySelector('[data-a=next]').addEventListener('click',function(){go(cur+1)});
 host.querySelector('[data-a=back]').addEventListener('click',function(){go(Math.max(0,cur-1))});
}
function run(){var hs=document.querySelectorAll('#gsu-choir-player,[data-gsu-choir]');for(var i=0;i<hs.length;i++)build(hs[i])}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
