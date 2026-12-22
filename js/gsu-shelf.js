/* GSU vertical bookshelf v1.0.0 (Dec 21 2026). Gene: "include linked books that relate to the likely learner. Sales are very important."
   A vertical carousel that moves ONLY when the learner presses Up or Down (never on its own, so it never pulls a typist's eyes off the work).
   Usage: <aside class="gsu-shelf" data-title="Books for you" data-books='[{"s":"slug","t":"Title","d":"one line","i":"cover url"}]'></aside>
   Each card opens https://www.globalsovereignuniversity.org/books/<slug> (the book page with its buy buttons). */
(function(){
var css='.gsu-shelf{border:2px solid #D4AF37;border-radius:14px;padding:10px;margin:14px 0;background:#000;color:#F3EEE3;font-family:Arial,sans-serif}'+
'.gsu-shelf h3{margin:2px 0 8px;font:800 18px Arial,sans-serif;color:#FFE7A8;text-align:center}'+
'.gsu-shelf .sv{height:var(--shelf-h,470px);overflow-y:auto;scroll-snap-type:y mandatory;scroll-behavior:smooth;scrollbar-width:thin;overscroll-behavior:contain}'+
'.gsu-shelf .bc{scroll-snap-align:start;display:flex;gap:10px;align-items:flex-start;border:1px solid #4a3f22;border-radius:10px;padding:8px;margin:0 0 8px;min-height:148px;text-decoration:none;color:#F3EEE3}'+
'.gsu-shelf .bc:hover,.gsu-shelf .bc:focus{border-color:#D4AF37}'+
'.gsu-shelf .bc img{width:84px;height:126px;object-fit:cover;border-radius:4px;flex:0 0 84px;background:#111}'+
'.gsu-shelf .bc b{display:block;font:800 15px/1.25 Arial,sans-serif;color:#FFE7A8;margin-bottom:3px}'+
'.gsu-shelf .bc span{display:block;font:500 13px/1.35 Arial,sans-serif;color:#CFC6B4}'+
'.gsu-shelf .bc em{display:inline-block;margin-top:6px;font:800 13px Arial,sans-serif;font-style:normal;background:#D4AF37;color:#000;border-radius:6px;padding:4px 8px}'+
'.gsu-shelf .ar{display:flex;gap:8px;margin:6px 0 2px}'+
'.gsu-shelf .ar button{flex:1;font:800 16px Arial,sans-serif;border:2px solid #D4AF37;background:#000;color:#FFE7A8;border-radius:8px;padding:7px;cursor:pointer}'+
'.gsu-shelf .ar button:disabled{opacity:.35;cursor:default}'+
'.gsu-shelf .ct{text-align:center;font:600 13px Arial,sans-serif;color:#CFC6B4}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
[].forEach.call(document.querySelectorAll('.gsu-shelf'),function(box){
 var books;try{books=JSON.parse(box.getAttribute('data-books'))}catch(e){return}
 var h='<h3>'+esc(box.getAttribute('data-title')||'Books for you')+'</h3><div class="ar"><button type="button" class="up" aria-label="Show earlier books">&#9650; Up</button></div><div class="sv" tabindex="0" aria-label="Books, scroll up or down">';
 books.forEach(function(b){h+='<a class="bc" href="https://www.globalsovereignuniversity.org/books/'+esc(b.s)+'"><img src="'+esc(b.i)+'" alt="Cover of '+esc(b.t)+'" loading="lazy" width="84" height="126"><div><b>'+esc(b.t)+'</b><span>'+esc(b.d)+'</span><em>Get the book</em></div></a>'});
 h+='</div><div class="ar"><button type="button" class="dn" aria-label="Show more books">&#9660; Down</button></div><div class="ct"></div>';
 box.innerHTML=h;
 var sv=box.querySelector('.sv'),up=box.querySelector('.up'),dn=box.querySelector('.dn'),ct=box.querySelector('.ct'),cards=sv.querySelectorAll('.bc');
 function step(){return cards.length>1?cards[1].offsetTop-cards[0].offsetTop:160}
 function upd(){var s=step(),first=Math.round(sv.scrollTop/s)+1,vis=Math.max(1,Math.round(sv.clientHeight/s)),last=Math.min(cards.length,first+vis-1);
  ct.textContent='Books '+first+(last>first?'-'+last:'')+' of '+cards.length;up.disabled=sv.scrollTop<4;dn.disabled=sv.scrollTop+sv.clientHeight>=sv.scrollHeight-4}
 up.onclick=function(){sv.scrollBy({top:-step(),behavior:'smooth'})};dn.onclick=function(){sv.scrollBy({top:step(),behavior:'smooth'})};
 sv.addEventListener('scroll',function(){clearTimeout(sv._t);sv._t=setTimeout(upd,80)});window.addEventListener('resize',upd);setTimeout(upd,50);
});
})();
