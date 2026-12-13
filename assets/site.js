(function(){
  var v=document.getElementById('dogrun'); if(!v) return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  v.addEventListener('playing',function(){ v.classList.add('playing'); });
  v.addEventListener('error',function(){ v.classList.remove('playing'); },true);
  v.src='/assets/dogrun.mp4';
  var p=v.play(); if(p&&p.catch) p.catch(function(){ v.classList.remove('playing'); });
})();
