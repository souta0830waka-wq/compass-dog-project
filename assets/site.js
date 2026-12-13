
(function(){
  var el=document.querySelector('.immersive'); if(!el) return;
  var arrive=el.querySelector('.arrive');
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){ if(arrive) arrive.classList.add('on'); return; }
  var ticking=false;
  function update(){
    ticking=false;
    var r=el.getBoundingClientRect();
    var total=el.offsetHeight-window.innerHeight;
    var p=total>0?Math.min(1,Math.max(0,-r.top/total)):0;
    el.style.setProperty('--p',p.toFixed(4));
    if(arrive) arrive.classList.toggle('on',p>.7);
  }
  function onScroll(){ if(!ticking){ticking=true;requestAnimationFrame(update);} }
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll);
  update();
})();
