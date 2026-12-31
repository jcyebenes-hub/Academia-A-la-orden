/* MICABO · Puerta suave de registro (preparada 23-dic-2026, APAGADA).
   ACTIVAR solo cuando Acceso y cuentas verifique que las cuentas
   sobreviven a un despliegue (persistencia privada en Render):
   cambiar PUERTA_SUAVE a true y publicar un lote normal.
   Sin registro: portada, convocatorias, asistente de solicitud,
   clases de muestra y test corto de prueba (10 preguntas).
   Con registro gratuito: banco completo, exámenes, progreso/racha,
   repaso de fallos, ranking y avisos. El progreso de invitado vive
   en este dispositivo y se fusiona con la cuenta al registrarse
   (mergeStates en cloud.js). */
(function (g) {
  "use strict";
  var PUERTA_SUAVE = true; /* <-- INTERRUPTOR ÚNICO */
  var LIMITE_PRUEBA = 10;
  var LIBRES = ["home", "convocatoria", "asistente", "tramita", "temario", "clases", "leccion", "ranking", "cuenta", "apoya", "consulta", "mas", "ajustes", "results", "puerta", "entrenar", "empezar"]; /* v421: Entrenar se ve como invitado (banner prueba + formato simulacro); los modos se cortan al arrancar */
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
  if (typeof module !== "undefined" && module.exports) module.exports = { PUERTA_SUAVE: PUERTA_SUAVE, decision: decision, LIMITE_PRUEBA: LIMITE_PRUEBA };
})(typeof window !== "undefined" ? window : globalThis);
