/* MICABO — Veredictos del panel de revisión experta (revisar.html)
   Formato: { "id_de_pregunta": { v: "ok" | "ko" | "fix", c: "comentario", t: 1690000000000 } }
   Las preguntas con v:"ko" NO se sirven en la app. Exporta desde revisar.html y sustituye este fichero. */
window.VERDICTS = {
  /* revisión interna: dup de texto con n348 (respuesta más completa) */
  q71: { v: "ko", nota: "duplicada con n348" },
  /* LOTE 4 (2026-12-22): normas derogadas sin literal vigente general; no se sirven. */
  pfq005: { v: "ko", nota: "lote4: «no forma parte de la cadena de mando…» sin norma vigente general (RD 521/2020 art. 18.2 / DEF/708/2020 art. 2.1 no lo reproducen)" },
  pif009: { v: "ko", nota: "lote4: categoría DEF/166/2015 «órganos de apoyo a la acción orgánica» no reproducida en normativa vigente general" },
  pif012: { v: "ko", nota: "lote4: dependencia funcional conjunta EMAD/SEDEF no verificada en norma vigente (cf. DEF/708/2020 art. 4.1)" },
  pin010: { v: "ko", nota: "lote4: mismo literal que pif012, dependencia funcional EMAD/SEDEF no verificada en norma vigente" }
};
