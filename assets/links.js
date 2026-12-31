(function(){
  function root(h){return h.split('.').slice(-2).join('.')}var host=root(location.hostname);
  document.querySelectorAll('a[href^="http"]').forEach(function(a){
    var h=root(a.hostname);
    if(h&&h!==host){a.target='_blank';a.rel='noopener';}
  });
  var t;
  function note(msg){
    if(!t){t=document.createElement('div');t.setAttribute('role','status');
      t.style.cssText='position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;max-width:calc(100vw - 32px);padding:12px 18px;border-radius:12px;background:#1d1a1c;color:#fff;font:500 14px/1.4 system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.18);opacity:0;transition:opacity .2s';
      document.body.appendChild(t);}
    t.textContent=msg;t.style.opacity='1';clearTimeout(t._h);t._h=setTimeout(function(){t.style.opacity='0'},4200);
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href^="mailto:"]');if(!a)return;
    var addr=decodeURIComponent(a.getAttribute('href').slice(7).split('?')[0]);
    if(navigator.clipboard){navigator.clipboard.writeText(addr).then(function(){note('Copied '+addr+'. If your email app didn\u2019t open, just paste it.')},function(){note('Email me at '+addr)});}
    else note('Email me at '+addr);
  });
})();
