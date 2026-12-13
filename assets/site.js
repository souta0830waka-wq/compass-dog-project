(function(){
  var v=document.getElementById('dogrun'); if(!v) return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; /* poster only */
  var s=document.createElement('script'); s.src='/assets/dogrun.js';
  s.onload=function(){ if(window.__DOGRUN){ v.src=window.__DOGRUN; var p=v.play(); if(p&&p.catch) p.catch(function(){}); } };
  document.head.appendChild(s);
})();
