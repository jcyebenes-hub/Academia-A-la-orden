/* MICABO vigilancia de errores cliente (v399): solo tipo de lista cerrada +
   ruta sin query/hash. Nunca mensaje, pila, UA, sesión ni usuario. Máx. 5
   avisos por carga; el servidor aplica rate-limit y no guarda la IP. */
(function () {
  "use strict";
  var enviados = 0;
  function avisa(tipo) {
    if (enviados >= 5) return;
    enviados++;
    try {
      var datos = JSON.stringify({ tipo: tipo, ruta: location.pathname || "/" });
      if (navigator.sendBeacon) navigator.sendBeacon("/api/errores", new Blob([datos], { type: "application/json" }));
      else fetch("/api/errores", { method: "POST", headers: { "Content-Type": "application/json" }, body: datos, keepalive: true }).catch(function () {});
    } catch (e) {}
  }
  window.addEventListener("error", function (e) {
    avisa(e && e.target && e.target !== window && (e.target.tagName || e.target.src || e.target.href) ? "cliente_recurso" : "cliente_js");
  }, true);
  window.addEventListener("unhandledrejection", function () { avisa("cliente_promesa"); });
})();
