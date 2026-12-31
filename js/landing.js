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
  /* v419: la pista solo existe tras sesión confirmada: avatar al
     instante al volver/recargar, nunca Entrar estando dentro. Sin
     pista, neutro hasta que /api/me responda; invitado confirmado,
     Entrar limpio. El XP local de invitado nunca pinta avatar. */
  var textoEntrar=a.innerHTML, hrefEntrar=a.getAttribute("href");
  if(pista.cuenta) pinta(pista.name,pista.avatar);
  else { a.innerHTML="<b aria-hidden=\"true\">…</b>"; a.setAttribute("aria-label","Comprobando tu sesión"); }
  function invitado(){
    try{ localStorage.removeItem("galon_cabecera"); }catch(e){}
    a.innerHTML=textoEntrar; a.href=hrefEntrar; a.classList.remove("con-sesion","solo-avatar");
    a.removeAttribute("title"); a.setAttribute("aria-label","Entrar o registrarse en MICABO");
    var promo=document.querySelector(".promo-bar"); if(promo) promo.hidden=false;
    var hero=document.getElementById("heroCta");
    if(hero&&hero.dataset.txt){ hero.textContent=hero.dataset.txt; hero.href=hero.dataset.href; }
  }
  var hero0=document.getElementById("heroCta");
  if(hero0&&!hero0.dataset.txt){ hero0.dataset.txt=hero0.textContent; hero0.dataset.href=hero0.getAttribute("href"); if(pista.cuenta){ hero0.textContent="🎖️ Continuar en la app"; hero0.href="app.html#/home"; } }
  if(!window.fetch){ if(!pista.cuenta) invitado(); return; }
  fetch("/api/me",{credentials:"same-origin",headers:{"Accept":"application/json"}})
    .then(function(r){
      if(r.status===401) return {user:null}; /* invitado confirmado */
      if(!r.ok) throw new Error("HTTP "+r.status); /* 5xx: error, NO invitado: no borrar pista */
      return r.json();
    })
    .then(function(d){
      var u=d&&d.user; if(!u||!u.name){ invitado(); return; }
      var ava=(st.juegos&&st.juegos.avatar)||pista.avatar||"";
      try{ localStorage.setItem("galon_cabecera",JSON.stringify({name:String(u.name).trim().split(/\s+/)[0],xp:xp,cuenta:true,avatar:ava})); }catch(e){}
      pinta(u.name,ava);
    }).catch(function(){ /* sin red/5xx: con pista se queda el avatar; sin pista, neutro … (no se inventa invitado ni se borra nada) */ });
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
