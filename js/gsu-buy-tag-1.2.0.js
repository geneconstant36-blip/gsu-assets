/* GSU Buy-link tag 1.2.0 (Dec 14 2026)
   1.2.0: adds The Builder's Shelf (4 trades books, 25% off).
   1.1.0:
   1.1.0: beside the first Buy button for a book that belongs to a trades bundle, offers the bundle
   (Gumroad's flat fee is paid once per order, so a bundle keeps more of each sale for GSU).
   1.0.0:
   Adds utm_source=gsu-website, utm_medium=buy-button and utm_campaign=<the page's path>
   to every GSU Bookstore (Gumroad) link on the page, so each Gumroad sale names the page
   that produced it. Links that already carry utm_source are left alone. Tags on load,
   on later-drawn buttons (MutationObserver) and again at click time. */
(function(){
 if(window.__gsuBuyTag)return;window.__gsuBuyTag=1;
 var C=((location.hostname.indexOf('read.')===0?'read-':'')+location.pathname.replace(/\.html?$/,'')
   .replace(/[^a-z0-9]+/gi,'-').replace(/^-+|-+$/g,'')).toLowerCase()||'home';
 function tag(h){
  if(!h||!/gumroad\.com\/l\//i.test(h)||/[?&]utm_source=/i.test(h))return h;
  var i=h.indexOf('#'),hash=i<0?'':h.slice(i);if(i>=0)h=h.slice(0,i);
  return h+(h.indexOf('?')<0?'?':'&')+'utm_source=gsu-website&utm_medium=buy-button&utm_campaign='+encodeURIComponent(C)+hash;}
 function one(a){try{var h=a.getAttribute('href'),t=tag(h);if(t!==h){
  if(a.__gsuAmz===h)a.__gsuAmz=t;a.setAttribute('href',t);}}catch(e){}}

 var B={h:{u:'https://constantgene.gumroad.com/l/home-repair-building-trades',t:'Get all 6 Home Repair and Building Trades ebooks for $16.99 (save $6.95)',
   s:['basics-of-home-wiring','basic-appliance-repair','residential-framing','carpentry-without-the-crew','the-stonemasons-discipline','understanding-blueprints']},
  t:{u:'https://constantgene.gumroad.com/l/gsu-trades-library',t:'Get all 5 GSU Trades Library ebooks for $14.99 (save $4.96)',
   s:['principles-of-professional-plumbing','hvac-apprentices-field-guide','applied-trades-geometry','job-site-math','trades-algebra']},
  b:{u:'https://constantgene.gumroad.com/l/builders-shelf',t:"Get all 4 Builder's Shelf ebooks for $11.97 (save 25%)",
   s:['trades-geometry','concrete-and-masonry','interior-painting','business-of-the-trade']}};
 function bundle(){
  if(document.querySelector('a[data-gsu-bundle]'))return;
  var l=document.querySelectorAll('a[href*="gumroad.com/l/"]');
  for(var i=0;i<l.length;i++){var a=l[i];if(!a.offsetParent)continue;
   var m=(a.getAttribute('href')||'').match(/gumroad\.com\/l\/([a-z0-9-]+)/i);if(!m)continue;
   for(var k in B){if(B[k].s.indexOf(m[1].toLowerCase())<0)continue;
    var b=document.createElement('a');b.setAttribute('data-gsu-bundle',k);b.href=tag(B[k].u);b.target='_blank';b.rel='noopener';
    b.textContent=B[k].t;
    b.setAttribute('style','display:inline-block;margin:10px 0 0;padding:10px 18px;border:2px solid #C9A84C;border-radius:6px;background:#111;color:#F2C14E;font-weight:700;font-size:.95rem;line-height:1.25;text-decoration:none;max-width:100%');
    var w=document.createElement('div');w.setAttribute('style','display:block;margin:6px 0');w.appendChild(b);
    var at=a.closest('.gsu-store-wrap')||a;
    if(at===a&&a.nextElementSibling&&a.nextElementSibling.className=='gsu-store-note')at=a.nextElementSibling;
    at.parentNode.insertBefore(w,at.nextSibling);
    try{b.addEventListener('click',function(){var g=window.gtag;if(typeof g=='function')g('event','gsu_bundle_click',{bundle:k,page:C,transport_type:'beacon'});});}catch(e){}
    return;}}}
 function all(){var l=document.querySelectorAll('a[href*="gumroad.com/l/"]');for(var i=0;i<l.length;i++)one(l[i]);try{bundle();}catch(e){}}
 document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href*="gumroad.com/l/"]');if(a)one(a);},true);
 function go(){all();try{var n=0,o=new MutationObserver(function(){if(++n>400){o.disconnect();return;}all();});
  o.observe(document.body,{childList:true,subtree:true});setTimeout(function(){o.disconnect();},20000);}catch(e){}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
 window.gsuBuyTag=tag;
})();
