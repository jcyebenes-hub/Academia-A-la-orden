/* landing tras convocatorias.js (antes inline; lote 5 CSP) */

/* v378 · Bizum fiel honesto en portada: mismo modal MICABO que Apoya.
   El numero jamas se pinta: solo se copia. Sin pedir el movil del alumno;
   la solicitud automatica (Bizum comercio) aun no la tenemos. */
(function(){
  var D = window.GALON_DONATE || {};
  function fmt(n){ return (Math.round(n*100)/100).toString().replace(".", ","); }
  function abrirBizum(){
    if (!D.bizumRaw) { window.location.href = "app.html#/apoya"; return; }
    var old = document.getElementById("bzBg"); if (old) old.remove();
    var prev = document.activeElement, n = 3;
    var bg = document.createElement("div"); bg.id = "bzBg"; bg.className = "bz-bg";
    bg.innerHTML = '<div class="bz-modal" id="bzSheet" role="dialog" aria-modal="true" aria-labelledby="bzTitle">' +
      '<div class="bz-head"><img src="img/bizum-logo.png" alt="Bizum"><h3 id="bzTitle">☕ Invítanos a un café</h3>' +
      '<button type="button" class="bz-x" id="bzX" aria-label="Cerrar">✕</button></div>' +
      '<p class="bz-sub">Elige importe. MICABO es gratis para siempre: esto es voluntario y sin ventajas.</p>' +
      '<div class="bz-chips" role="group" aria-label="Importe del café">' +
      [3,5,10].map(function(x){ return '<button type="button" class="bz-chip" data-n="'+x+'" aria-pressed="'+(x===3)+'">'+x+' €</button>'; }).join("") +
      '<button type="button" class="bz-chip" data-n="otro" aria-pressed="false">Otra</button></div>' +
      '<div id="bzOtro" style="display:none"><input id="bzInp" class="bz-otro" type="number" min="1" max="500" step="0.5" inputmode="decimal" placeholder="Tu importe en €" aria-label="Tu importe en euros"></div>' +
      '<button type="button" id="bzGo" class="btn btn-gold bz-go">Continuar con 3 € →</button>' +
      '<p class="bz-honesto"><b>Sin solicitud automática, todavía:</b> que te llegue la petición a tu móvil y solo tengas que aprobarla es Bizum comercio, con contrato de pasarela, y aún no lo tenemos. <b>No te pedimos tu número:</b> en el siguiente paso copias el nuestro, lo pegas en la app de tu banco y apruebas tú el envío. Nadie de MICABO te pedirá tu móvil ni tus claves.</p></div>';
    document.body.appendChild(bg);
    function cerrar(){ document.removeEventListener("keydown", key, true); bg.remove(); if (prev && prev.focus) prev.focus(); }
    function key(e){
      if (e.key === "Escape") { e.preventDefault(); cerrar(); }
      if (e.key === "Tab") { var f = bg.querySelectorAll("button,input,a[href]"); if (!f.length) return;
        var first = f[0], last = f[f.length-1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
    }
    document.addEventListener("keydown", key, true);
    bg.addEventListener("click", function(e){ if (e.target === bg) cerrar(); });
    document.getElementById("bzX").onclick = cerrar;
    function listo(){ var g = document.getElementById("bzGo"); g.disabled = !(n > 0); g.textContent = n > 0 ? "Continuar con " + fmt(n) + " € →" : "Elige un importe"; }
    Array.prototype.forEach.call(bg.querySelectorAll(".bz-chip"), function(b){
      b.onclick = function(){
        Array.prototype.forEach.call(bg.querySelectorAll(".bz-chip"), function(x){ x.setAttribute("aria-pressed", String(x === b)); });
        if (b.getAttribute("data-n") === "otro") { document.getElementById("bzOtro").style.display = "block"; document.getElementById("bzInp").focus(); n = parseFloat(document.getElementById("bzInp").value) || 0; }
        else { document.getElementById("bzOtro").style.display = "none"; n = parseFloat(b.getAttribute("data-n")); }
        listo();
      };
    });
    var inp = document.getElementById("bzInp");
    inp.oninput = function(){ n = Math.min(500, Math.max(0, parseFloat(inp.value) || 0)); listo(); };
    document.getElementById("bzGo").onclick = function(){ if (n > 0) paso2(n, bg, cerrar); };
    var sel = bg.querySelector('.bz-chip[aria-pressed="true"]'); if (sel) sel.focus();
  }
  function paso2(n, bg, cerrar){
    var sheet = document.getElementById("bzSheet");
    function estado(t){ var e = document.getElementById("bzEstado"); if (e) e.textContent = t; }
    function copiar(t, ok){
      function fallo(){ estado("No se pudo copiar 🙈 · escríbenos a academiamicabo@hotmail.com y te lo pasamos."); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function(){ estado(ok); }, fallo);
      else fallo();
    }
    var tg = D.telegram || "https://t.me/galon_alertas";
    sheet.innerHTML =
      '<div class="bz-head"><img src="img/bizum-logo.png" alt="Bizum"><h3 id="bzTitle">☕ Tu café de ' + fmt(n) + ' €</h3>' +
      '<button type="button" class="bz-x" id="bzX2" aria-label="Cerrar">✕</button></div>' +
      '<p class="bz-sub">Tres pasos en tu banco. El número de destino va oculto: se copia solo, sin enseñarlo en pantalla.</p>' +
      '<ol class="bz-pasos">' +
      '<li><span class="bz-num">1</span><div class="bz-cuerpo"><b>Copia el número de destino</b>' +
      '<button type="button" id="bzCop" class="bz-copy bz-copy-main">📋 Copiar el número</button></div></li>' +
      '<li><span class="bz-num">2</span><div class="bz-cuerpo"><b>Abre la app de tu banco</b>' +
      '<p>Bizum → <b>Enviar dinero</b> → pega el número copiado.<br>Importe: <b>' + fmt(n) + ' €</b> · Concepto: <b>Café MICABO</b></p>' +
      '<button type="button" id="bzImpC" class="bz-copy">📋 Copiar importe</button> ' +
      '<button type="button" id="bzConC" class="bz-copy">📋 Copiar concepto</button></div></li>' +
      '<li><span class="bz-num">3</span><div class="bz-cuerpo"><b>Revisa y aprueba en tu banco</b>' +
      '<p>Comprueba destinatario e importe y confirma tú el envío. Sin tu aprobación en tu banco no se mueve ni un euro.</p></div></li></ol>' +
      '<p class="bz-estado" id="bzEstado" aria-live="polite"></p>' +
      '<a class="btn btn-ghost bz-volver" href="' + tg + '" target="_blank" rel="noopener">📨 Enviar justificante por Telegram (opcional)</a>' +
      '<button type="button" class="btn btn-ghost bz-volver" id="bzVolver">← Cambiar importe</button>';
    document.getElementById("bzX2").onclick = cerrar;
    document.getElementById("bzVolver").onclick = abrirBizum;
    document.getElementById("bzCop").onclick = function(){ copiar(D.bizumRaw || "", "✅ Número copiado. Ahora pégalo en tu banco: ¡gracias, compañero! ☕"); };
    document.getElementById("bzImpC").onclick = function(){ copiar(String(n).replace(".", ","), "✅ Importe " + fmt(n) + " € copiado"); };
    document.getElementById("bzConC").onclick = function(){ copiar("Café MICABO", "✅ Concepto «Café MICABO» copiado"); };
    document.getElementById("bzCop").focus();
  }
  ["donateBtn1","donateBtn2"].forEach(function(id){
    var a = document.getElementById(id);
    if (a) a.addEventListener("click", abrirBizum);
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

