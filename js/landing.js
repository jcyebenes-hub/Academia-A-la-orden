/* landing (antes inline en index.html; lote 5 CSP sin unsafe-inline) */

// contadores + año (sin dependencias)
document.getElementById("year").textContent = new Date().getFullYear();
(function(){
  var els = document.querySelectorAll("[data-count]");
  var run = function(el){
    var target = parseInt(el.getAttribute("data-count"),10), t0 = null;
    function step(t){ if(!t0) t0=t; var p=Math.min(1,(t-t0)/900);
      el.textContent = Math.round(target*(1-Math.pow(1-p,3))); if(p<1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  };
  if("IntersectionObserver" in window){
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ run(e.target); io.unobserve(e.target); }}); },{threshold:.4});
    els.forEach(function(el){ io.observe(el); });
  } else els.forEach(run);
})();

