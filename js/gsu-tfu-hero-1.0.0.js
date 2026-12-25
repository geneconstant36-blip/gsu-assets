/* GSU Tuition Free Online University page: wide and mobile hero above the H1 (v1.0.0) */
(function(){
  function go(){
    var sec=document.querySelector('section.tfu'); if(!sec||document.getElementById('tfu-hero'))return;
    var w=sec.querySelector('.w')||sec, h1=w.querySelector('h1'); if(!h1)return;
    var B='https://read.globalsovereignuniversity.org/img/';
    var p=document.createElement('picture'); p.id='tfu-hero';
    p.innerHTML='<source media="(max-width:700px)" srcset="'+B+'tuition-free-university-hero-mobile-900x1600.webp" width="900" height="1600">'+
      '<img src="'+B+'tuition-free-university-hero-1600x400.webp" width="1600" height="400" alt="Global Sovereign University, tuition-free online university: a golden globe beside classic columns" style="display:block;width:100%;height:auto;border-radius:10px;margin:0 0 22px">';
    var c=w.querySelector('.crumb'); w.insertBefore(p, c?c.nextSibling:h1);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
