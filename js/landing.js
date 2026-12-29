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


/* v386 · cabecera portada sincronizada con la app: con cuenta o con
   XP/progreso local, SOLO avatar (elegido o inicial) y sin banner
   «Empieza hoy»; sin sesión, «Entrar» limpio. Se pinta
   al instante desde local y /api/me solo confirma/actualiza; si la
   sesión vive en el otro dominio, no se vuelve a «Entrar». */
(function(){
  var a=document.getElementById("lEntrar"); if(!a) return;
  function lee(k){ try{ return JSON.parse(localStorage.getItem(k)||"null"); }catch(e){ return null; } }
  function pinta(nombre,avatar){
    var visible=String(nombre||"").trim().split(/\s+/)[0]||"Recluta";
    a.href="app.html#/perfil"; a.classList.add("con-sesion","solo-avatar");
    a.setAttribute("aria-label","Tu perfil, "+visible+". Abrir perfil y configuración");
    a.title=visible;
    a.innerHTML='<span class="l-entrar-ava" aria-hidden="true"></span>';
    a.children[0].textContent=["🪖","🎖️","🛡️","👑"].indexOf(avatar)>=0?avatar:visible.charAt(0).toUpperCase();
    var promo=document.querySelector(".promo-bar"); if(promo) promo.hidden=true;
    var hero=document.getElementById("heroCta");
    if(hero){hero.textContent="🎖️ Continuar en la app"; hero.href="app.html#/home";}
  }
  var st=lee("galon_state")||{}, pista=lee("galon_cabecera")||{};
  var xp=Math.max(0,Math.floor(Number(st.xp)||0));
  var nombreLocal=String(st.name||"").trim();
  var hayLocal=xp>0||(Array.isArray(st.history)&&st.history.length>0)||(nombreLocal&&nombreLocal!=="Recluta")||pista.cuenta||pista.xp>0;
  if(hayLocal) pinta(nombreLocal&&nombreLocal!=="Recluta"?nombreLocal:pista.name,(st.juegos&&st.juegos.avatar)||pista.avatar);
  if(!window.fetch) return;
  fetch("/api/me",{credentials:"same-origin",headers:{"Accept":"application/json"}})
    .then(function(r){return r.ok?r.json():null;})
    .then(function(d){
      var u=d&&d.user; if(!u||!u.name) return; /* sin sesión aquí: se queda lo local */
      var ava=(st.juegos&&st.juegos.avatar)||pista.avatar||"";
      try{ localStorage.setItem("galon_cabecera",JSON.stringify({name:String(u.name).trim().split(/\s+/)[0],xp:xp,cuenta:true,avatar:ava})); }catch(e){}
      pinta(u.name,ava);
    }).catch(function(){});
})();

/* v388 · miniaturas YouTube portada: maxres -> hq -> degradado */
(function(){
  document.querySelectorAll(".vid-thumb img").forEach(function(img){
    function aHq(){
      if(img.dataset.hq){ img.remove(); return; }
      img.dataset.hq="1"; img.removeAttribute("srcset");
      img.src=img.src.replace("maxresdefault.jpg","hqdefault.jpg");
    }
    img.addEventListener("error",aHq);
    img.addEventListener("load",function(){ if(img.naturalWidth<=120) aHq(); });
    if(img.complete && img.naturalWidth<=120) aHq();
  });
})();
