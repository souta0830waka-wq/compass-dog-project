(function(){
  var v=document.getElementById('dogrun'); if(!v) return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  v.addEventListener('playing',function(){ v.classList.add('playing'); });
  v.addEventListener('error',function(){ v.classList.remove('playing'); });
  var s=document.createElement('script'); s.src='/assets/dogrun.js';
  s.onload=function(){
    if(!window.__DOGRUN) return;
    v.src=window.__DOGRUN;
    var p=v.play(); if(p&&p.catch) p.catch(function(){ v.classList.remove('playing'); });
  };
  s.onerror=function(){ v.classList.remove('playing'); };
  document.head.appendChild(s);
})();
