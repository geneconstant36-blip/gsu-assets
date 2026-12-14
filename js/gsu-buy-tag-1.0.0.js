/* GSU Buy-link tag 1.0.0 (Dec 14 2026)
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
 function all(){var l=document.querySelectorAll('a[href*="gumroad.com/l/"]');for(var i=0;i<l.length;i++)one(l[i]);}
 document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href*="gumroad.com/l/"]');if(a)one(a);},true);
 function go(){all();try{var n=0,o=new MutationObserver(function(){if(++n>400){o.disconnect();return;}all();});
  o.observe(document.body,{childList:true,subtree:true});setTimeout(function(){o.disconnect();},20000);}catch(e){}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
 window.gsuBuyTag=tag;
})();
