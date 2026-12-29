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


/* v385 · cabecera portada sincronizada con la app: con cuenta o con
   XP/progreso local (galon_state/galon_cabecera, mismo dominio),
   avatar + nombre y «Continuar en la app», nunca «Entrar». Se pinta
   al instante desde local y /api/me solo confirma/actualiza; si la
   sesión vive en el otro dominio, no se vuelve a «Entrar». */
(function(){
  var a=document.getElementById("lEntrar"); if(!a) return;
  function lee(k){ try{ return JSON.parse(localStorage.getItem(k)||"null"); }catch(e){ return null; } }
  function pinta(nombre){
    var visible=String(nombre||"").trim().split(/\s+/)[0]||"Recluta";
    a.href="app.html#/home"; a.classList.add("con-sesion");
    a.setAttribute("aria-label","Continuar en la app como "+visible);
    a.innerHTML='<span class="l-entrar-ava" aria-hidden="true"></span><span class="l-entrar-txt"></span><span class="l-entrar-cont">Continuar</span>';
    a.children[0].textContent=visible.charAt(0).toUpperCase();
    a.children[1].textContent=visible;
    var hero=document.getElementById("heroCta");
    if(hero){hero.textContent="🎖️ Continuar en la app"; hero.href="app.html#/home";}
  }
  var st=lee("galon_state")||{}, pista=lee("galon_cabecera")||{};
  var xp=Math.max(0,Math.floor(Number(st.xp)||0));
  var nombreLocal=String(st.name||"").trim();
  var hayLocal=xp>0||(Array.isArray(st.history)&&st.history.length>0)||(nombreLocal&&nombreLocal!=="Recluta")||pista.cuenta||pista.xp>0;
  if(hayLocal) pinta(nombreLocal&&nombreLocal!=="Recluta"?nombreLocal:pista.name);
  if(!window.fetch) return;
  fetch("/api/me",{credentials:"same-origin",headers:{"Accept":"application/json"}})
    .then(function(r){return r.ok?r.json():null;})
    .then(function(d){
      var u=d&&d.user; if(!u||!u.name) return; /* sin sesión aquí: se queda lo local */
      try{ localStorage.setItem("galon_cabecera",JSON.stringify({name:String(u.name).trim().split(/\s+/)[0],xp:xp,cuenta:true})); }catch(e){}
      pinta(u.name);
    }).catch(function(){});
})();
