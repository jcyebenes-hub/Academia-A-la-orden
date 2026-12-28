/* MICABO v362 · Baremo/corte día de examen — APAGADO hasta ventana de examen.
   Activar: BAREMO_ACTIVO=true + plantilla/clave y campos contrastados por
   Convocatorias + revisión Ciberseguridad. Sin DNI ni datos sensibles. */
(function (g) {
  "use strict";
  var BAREMO_ACTIVO = false;
  /* Titulación orientativa ordenada (misma lista que el asistente de solicitud);
     equivalencias solo si las reconocen las bases oficiales: PENDIENTE. */
  var TITULACIONES = ["Sin estudios / sin titulación", "Graduado en ESO", "FP de grado medio (Técnico)",
    "Bachiller", "FP de grado superior (Técnico Superior)", "Grado universitario", "Máster universitario",
    "Otra titulación / equivalencia (PENDIENTE de contraste oficial)"]; /* <-- INTERRUPTOR ÚNICO, OFF en producción */
  /* Campos por curso: solo lo ya contrastado en bases/asistente; resto PENDIENTE.
     No inventar pesos: Convocatorias debe confirmar cada campo antes de activar. */
  var CAMPOS = {
    cabo: [
      { id: "especialidad", t: "Especialidad/arma", tipo: "texto", fuente: "bases I/26" },
      { id: "titulacion", t: "Titulación orientativa: " + TITULACIONES.join(" · "), tipo: "lista", fuente: "bases oficiales; equivalencias PENDIENTE" },
      { id: "ipec", t: "Grupo 1 · IPEC (40% NC)", tipo: "nota", fuente: "calculadora baremo vigente" },
      { id: "trayectoria", t: "Grupo 2 · Trayectoria (45% NC)", tipo: "nota", fuente: "calculadora baremo vigente" },
      { id: "formacion", t: "Grupo 3 · Formación (15% NC)", tipo: "nota", fuente: "calculadora baremo vigente" }
    ],
    cabo1: [
      { id: "especialidad", t: "Especialidad/arma", tipo: "texto", fuente: "bases I/26" },
      { id: "titulacion", t: "Titulación orientativa: " + TITULACIONES.join(" · "), tipo: "lista", fuente: "bases oficiales; equivalencias PENDIENTE" },
      { id: "baremo", t: "Méritos de baremo según bases", tipo: "pendiente", fuente: "PENDIENTE contraste Convocatorias" }
    ],
    perm: [
      { id: "especialidad", t: "Especialidad/arma", tipo: "texto", fuente: "bases 2026" },
      { id: "titulacion", t: "Titulación orientativa: " + TITULACIONES.join(" · "), tipo: "lista", fuente: "bases 2026: Técnico o equivalente; equivalencias PENDIENTE" },
      { id: "baremo", t: "Méritos de baremo según bases", tipo: "pendiente", fuente: "PENDIENTE contraste Convocatorias" }
    ]
  };
  function nota(curso, aciertos, errores) {
    aciertos = Math.max(0, +aciertos || 0); errores = Math.max(0, +errores || 0);
    if (curso === "perm") return +(aciertos - errores / 3).toFixed(3);
    return +(0.2 * aciertos - 0.05 * errores).toFixed(3); /* Cabo/Cabo 1º oficial */
  }
  /* Corrección contra clave: provisional u oficial, nunca mezclar etiquetas. */
  function corregir(curso, respuestas, clave, oficial, fuenteClave) {
    var a = 0, e = 0, b = 0;
    (clave || []).forEach(function (k, i) {
      var r = (respuestas || [])[i];
      if (r == null || r === "") b++; else if (String(r) === String(k)) a++; else e++;
    });
    return { curso: curso, aciertos: a, errores: e, blancos: b, nota: nota(curso, a, e),
      provisional: !oficial, fuenteClave: fuenteClave || (oficial ? "plantilla oficial" : "PENDIENTE"),
      aviso: oficial ? "Nota según plantilla oficial." :
        "NOTA PROVISIONAL: hasta la plantilla oficial no es oficial. Se recalculará automáticamente y se te avisará." };
  }
  function stats(notas) {
    var xs = (notas || []).map(Number).filter(isFinite).sort(function (x, y) { return x - y; });
    if (!xs.length) return { n: 0 };
    var media = xs.reduce(function (s, x) { return s + x; }, 0) / xs.length;
    var sd = Math.sqrt(xs.reduce(function (s, x) { return s + (x - media) * (x - media); }, 0) / xs.length);
    function pct(p) { return xs[Math.min(xs.length - 1, Math.floor(p * xs.length))]; }
    return { n: xs.length, media: +media.toFixed(3), sd: +sd.toFixed(3),
      mediana: pct(0.5), p25: pct(0.25), p75: pct(0.75), p90: pct(0.9) };
  }
  /* Campana Gauss SVG (agregado anónimo); n siempre visible, corte = estimación. */
  function campanaSVG(notas, provisional) {
    var s = stats(notas); if (!s.n || !s.sd) return "<p class='small muted'>Muestra insuficiente (n=" + s.n + ").</p>";
    var pts = [];
    for (var i = 0; i <= 40; i++) {
      var x = s.media - 3 * s.sd + (6 * s.sd * i) / 40;
      var y = Math.exp(-Math.pow(x - s.media, 2) / (2 * s.sd * s.sd));
      pts.push((i * 7.5).toFixed(1) + "," + (110 - y * 95).toFixed(1));
    }
    return "<svg viewBox='0 0 300 120' role='img' aria-label='Campana de notas, n=" + s.n + "' style='width:100%'>" +
      "<polyline fill='none' stroke='var(--gold,#c9971f)' stroke-width='3' points='" + pts.join(" ") + "'/></svg>" +
      "<p class='small'>n=" + s.n + " · mediana " + s.mediana + " · P75 " + s.p75 + " · P90 " + s.p90 +
      (provisional ? " · <b>PROVISIONAL</b>" : "") + "<br>Corte estimado: estimación no oficial.</p>";
  }
  /* Reutiliza asistente SOLO en local (galon_solicitud); a cuenta solo con
     consentimiento expreso del alumno y sin DNI/datos sensibles. */
  function datosLocales() {
    try { return JSON.parse(localStorage.getItem("galon_solicitud") || "{}"); } catch (e) { return {}; }
  }
  function tarjetaHTML(curso) {
    var campos = (CAMPOS[curso] || []).map(function (c) {
      return "<li>" + c.t + " <span class='small muted'>(" + c.fuente + ")</span></li>";
    }).join("");
    if (!BAREMO_ACTIVO) return "<div class='card' style='margin-top:12px'><h3>📊 Nota, baremo y corte el día del examen</h3>" +
      "<p class='small muted'>Preparado y <b>apagado</b> hasta la ventana de examen. Cuando se active: «¿Te has examinado ya? Sube tu examen, te lo corregimos y te damos la nota», con corrección provisional avisada hasta la plantilla oficial, recálculo automático, y campana anónima por curso/especialidad con la muestra visible.</p>" +
      "<p class='small'><b>Datos que pediremos (solo los que falten):</b></p><ul class='small'>" + campos + "</ul>" +
      "<p class='small muted'>Reutilizaremos en tu dispositivo lo del asistente de solicitud si ya lo tienes; guardarlo en tu cuenta solo con tu consentimiento expreso. Sin DNI ni datos sensibles, aportación voluntaria y anónima al agregado, con borrado.</p></div>";
    return "<div class='card'><h3>📊 ¿Te has examinado ya?</h3><p class='small'>Sube tu examen, te lo corregimos y te damos la nota.</p></div>";
  }
  g.BAREMO = { ACTIVO: BAREMO_ACTIVO, CAMPOS: CAMPOS, TITULACIONES: TITULACIONES, nota: nota, corregir: corregir,
    stats: stats, campanaSVG: campanaSVG, datosLocales: datosLocales, tarjetaHTML: tarjetaHTML };
  if (typeof module !== "undefined" && module.exports) module.exports = g.BAREMO;
})(typeof window !== "undefined" ? window : globalThis);
