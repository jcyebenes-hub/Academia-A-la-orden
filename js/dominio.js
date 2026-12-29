/* v385 · dirección antigua (onrender): aviso con paso a micabo.es.
   Sin redirección automática: la sesión y el progreso local de este
   origen no se rompen; el alumno pulsa y sigue en la oficial con la
   misma ruta (su cuenta es la misma, entra con correo/Google). */
(function(){
  "use strict";
  if(!/\.onrender\.com$/i.test(location.hostname)) return;
  function pinta(){
    if(document.getElementById("avisoDominio")) return;
    var destino="https://micabo.es"+location.pathname+location.search+location.hash;
    var d=document.createElement("div");
    d.id="avisoDominio"; d.className="aviso-dominio"; d.setAttribute("role","note");
    d.innerHTML='<span>📍 Estás en la dirección antigua. La oficial es <b>micabo.es</b> (tu cuenta y tu progreso son los mismos).</span><a href="">Ir a micabo.es →</a><button type="button" aria-label="Cerrar aviso">✕</button>';
    d.querySelector("a").href=destino;
    d.querySelector("button").onclick=function(){d.remove();};
    document.body.insertBefore(d,document.body.firstChild);
  }
  if(document.body) pinta(); else document.addEventListener("DOMContentLoaded",pinta);
})();
