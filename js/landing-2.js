/* landing tras convocatorias.js (antes inline; lote 5 CSP) */

// Donaciones: enlaces desde js/donation.js + medidor de transparencia
(function(){
  var D = window.GALON_DONATE || {};
  var url = "#"; /* solo Bizum: botones a la vista Apoya */
  ["donateBtn1","donateBtn2"].forEach(function(id){
    var a = document.getElementById(id);
    if (a && url !== "#") a.href = url;
    else if (a) { a.removeAttribute("target"); a.href = "app.html#/apoya"; }
  });
  var cost = D.annualGoal || 40, raised = D.raisedNet || 0;
  var r = document.getElementById("raisedTxt"), c = document.getElementById("costTxt"), b = document.getElementById("donBar");
  if (r) r.textContent = raised + " €";
  if (c) c.textContent = cost;
  if (b) b.style.width = Math.min(100, Math.round(100 * raised / cost)) + "%";
})();


/* v285 · menú desplegable con tarjetas (clic en móvil, hover en escritorio) */
(function(){
  var nav = document.getElementById("lNav"), links = document.getElementById("lLinks"), burger = document.getElementById("lBurger");
  if (!nav || !links) return;
  var items = Array.prototype.slice.call(nav.querySelectorAll(".lnav"));
  var desktop = window.matchMedia("(min-width: 901px) and (pointer: fine)");
  function cerrar(excepto){
    items.forEach(function(it){
      if (it !== excepto){
        it.classList.remove("open");
        var b = it.querySelector(".lnav-btn"); if (b) b.setAttribute("aria-expanded","false");
      }
    });
  }
  function alternar(it, force){
    var abrir = typeof force === "boolean" ? force : !it.classList.contains("open");
    it.classList.toggle("open", abrir);
    var b = it.querySelector(".lnav-btn"); if (b) b.setAttribute("aria-expanded", abrir ? "true" : "false");
    if (abrir) cerrar(it);
  }
  items.forEach(function(it){
    var btn = it.querySelector(".lnav-btn");
    btn.addEventListener("click", function(e){ e.stopPropagation(); alternar(it, desktop.matches ? true : undefined); });
    var t;
    it.addEventListener("mouseenter", function(){ if (desktop.matches){ clearTimeout(t); alternar(it, true); } });
    it.addEventListener("mouseleave", function(){ if (desktop.matches){ t = setTimeout(function(){ alternar(it, false); }, 140); } });
  });
  document.addEventListener("click", function(e){ if (!nav.contains(e.target)) { cerrar(null); nav.classList.remove("open"); burger.setAttribute("aria-expanded","false"); } });
  document.addEventListener("keydown", function(e){
    if (e.key === "Escape"){ cerrar(null); nav.classList.remove("open"); burger.setAttribute("aria-expanded","false"); }
  });
  if (burger) burger.addEventListener("click", function(){
    var o = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", o ? "true" : "false");
    burger.setAttribute("aria-label", o ? "Cerrar el menú" : "Abrir el menú");
    if (!o) cerrar(null);
  });
  links.addEventListener("click", function(e){
    if (e.target.closest("a")){ cerrar(null); nav.classList.remove("open"); if (burger) burger.setAttribute("aria-expanded","false"); }
  });
})();


/* v286 · barra de acción al hacer scroll (solo móvil) */
(function(){
  var el = document.getElementById("mobCta"); if (!el) return;
  var on = false;
  function upd(){
    var y = window.scrollY || document.documentElement.scrollTop;
    var show = y > 520;
    if (show !== on){ on = show; el.classList.toggle("on", show); el.setAttribute("aria-hidden", show ? "false" : "true"); }
  }
  window.addEventListener("scroll", upd, { passive:true }); upd();
})();

