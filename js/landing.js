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


/* v381 · Entrar limpio en cabecera, solo texto; con sesión, avatar+nombre a la app;
   sin sesión, Entrar a #/cuenta y «Empezar gratis» para nuevos. */
(function(){
  var a=document.getElementById("lEntrar"); if(!a||!window.fetch) return;
  fetch("/api/me",{credentials:"same-origin",headers:{"Accept":"application/json"}})
    .then(function(r){return r.ok?r.json():null;})
    .then(function(d){
      var u=d&&d.user; if(!u||!u.name) return;
      var nombre=String(u.name).trim().split(/\s+/)[0]||"Mi cuenta";
      var inicial=nombre.charAt(0).toUpperCase();
      a.href="app.html#/home"; a.classList.add("con-sesion");
      a.setAttribute("aria-label","Ir a la app como "+nombre);
      a.innerHTML='<span class="l-entrar-ava" aria-hidden="true"></span><span class="l-entrar-txt"></span>';
      a.children[0].textContent=inicial; a.children[1].textContent=nombre;
      var hero=document.getElementById("heroCta");
      if(hero){hero.textContent="🎖️ Continuar en la app";}
    }).catch(function(){});
})();
