/* registro SW (antes inline en app.html; lote 5 CSP) */

if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
  /* v276: cuando entra una versión nueva, recargamos UNA vez para no quedarnos
     con el HTML viejo en memoria (pasó de la v268 a la v275). */
  /* v420: sin listener de recarga aquí (duplicaba el de app.js y recargaba
     en medio de un test); app.js aplica la versión nueva con guarda. */
  navigator.serviceWorker.register("sw.js").then(function (reg) {
    reg.update();
    setInterval(function () { reg.update(); }, 60 * 60 * 1000); /* cada hora */
  }).catch(function(){});
}

