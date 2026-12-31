/* MICABO · Puerta suave de registro (ACTIVA).
   Orden Juan 31-dic-2026: en el menú, sin registro no se entra como
   registrado. Invitado solo: portada/inicio, convocatorias públicas,
   clases de muestra (temario/clases/lección limitados en app.js a
   3 clases por curso), test de prueba de 10 por curso/día vía
   «Empezar ya» y Apoya SIEMPRE abierto. Todo lo demás (entrenar,
   más, stats, ranking, asistente, juegos, ajustes…) pide registro
   con ventana amable. Con registro gratuito: todo abierto.
   El progreso de invitado se fusiona al registrarse (cloud.js). */
(function (g) {
  "use strict";
  var PUERTA_SUAVE = true; /* <-- INTERRUPTOR ÚNICO */
  var LIMITE_PRUEBA = 10;
  /* temario/clases/leccion van libres SOLO porque app.js los limita
     a las clases de muestra para el invitado confirmado. */
  var LIBRES = ["home", "convocatoria", "temario", "clases", "leccion", "cuenta", "apoya", "puerta", "empezar"];
  function decision(ruta, conCuenta, preguntasUsadas, activa) {
    if (activa === undefined) activa = PUERTA_SUAVE;
    if (!activa || conCuenta) return "libre";
    var base = String(ruta || "home").split("/")[0];
    if (LIBRES.indexOf(base) >= 0) return "libre";
    if (base === "test") return (preguntasUsadas || 0) < LIMITE_PRUEBA ? "prueba" : "puerta";
    return "puerta";
  }
  g.PUERTA_SUAVE = PUERTA_SUAVE;
  g.puertaDecision = decision;
  g.PUERTA_LIMITE = LIMITE_PRUEBA;
  g.PUERTA_LIBRES = LIBRES.slice();
  if (typeof module !== "undefined" && module.exports) module.exports = { PUERTA_SUAVE: PUERTA_SUAVE, decision: decision, LIMITE_PRUEBA: LIMITE_PRUEBA, LIBRES: LIBRES };
})(typeof window !== "undefined" ? window : globalThis);
