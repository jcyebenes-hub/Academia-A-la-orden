/* MICABO · Próximas convocatorias oficiales — datos curados (última revisión: 1-ene-2027)
   Regla de honestidad: est:true = FECHA PREVISTA según el calendario de años anteriores
   (se muestra con "~"); est:false = dato oficial publicado. Cuando salga una convocatoria
   oficial, actualizar aquí y en tools/bod-seed.js. El panel la pinta en #convos si existe.
   Revisión 21-dic-2026 (agente Convocatorias): contrastado contra las bases oficiales
   en el workspace (teoria-txt), DIAPER/Ejército de Tierra y Defensa; el extracto BOD de
   ATME pasó a «solo socios» y ya no sirve de contraste público. Lo que solo consta en
   intranet/BOD restringido se marca PENDIENTE, no se rellena de memoria. */
window.GALON_CONVOS = {
  actualizado: "1-ene-2027",
  cursos: [
    {
      id: "cabo",
      nombre: "Ascenso a Cabo (ET)",
      badge: "EN CURSO · I/26",
      badgeClass: "badge badge-green",
      resumen: "I/26 en marcha: solicitudes cerradas el 26-sep-2026 (Res. 551/13174/26 · BOD nº 178). Siguiente hito oficial: curso preparatorio en las UCO del 4-ene al 19-feb-2027. Fecha, hora y sede del examen: PENDIENTE de publicar en Rincón de Tropa.",
      estado: {
        clave: "en_curso",
        titulo: "Convocatoria I/26 en curso",
        cuando: "curso preparatorio desde el 4-ene-2027",
        detalle: "Si presentaste tu solicitud, ya estás dentro: el curso preparatorio en tu UCO es del 4 de enero al 19 de febrero de 2027 (2 h diarias, bases I/26). La fecha, hora y sede del examen se publicarán en Rincón de Tropa tras la fase de evaluación/concurso; a 1-ene-2027 no consta fecha oficial pública. Si no llegaste al plazo, tu siguiente oportunidad es la I/27 (previsión: septiembre de 2027)."
      },
      cuenta: {
        etiqueta: "Inicio del curso preparatorio",
        fecha: "2027-01-04",
        oficial: true,
        nota: "Fecha oficial de las bases I/26 (Res. 551/13174/26, apartado 3): curso en las UCO del 4-ene al 19-feb-2027. No es la fecha del examen."
      },
      pasos: [
        { k: "La solicitud la grabó tu Unidad", d: "En el módulo COT de SIPERDEF, dentro del plazo cerrado el 26-sep-2026; remitida por MENSADEF al CFT nº 1." },
        { k: "Curso preparatorio en tu UCO", d: "Del 4-ene al 19-feb-2027, 2 horas diarias con tutor designado por tu Unidad (bases I/26, apartado 3)." },
        { k: "Fecha y sede del examen", d: "PENDIENTE: se publican en Rincón de Tropa (intranet ET) tras publicarse en el BOD las relaciones de aptos de la fase de evaluación/concurso." },
        { k: "El día del examen", d: "50 preguntas + 5 de reserva en 70 minutos. DNI y bolígrafo negro o azul (no gel), presentarse 1,5 h antes; sin dispositivos electrónicos." }
      ],
      hitos: [
        { k: "Publicación de bases (BOD nº 178)", d: "11-sep-2026", est: false, ref: "Res. 551/13174/26 · código 5C 2026 001 · 3.200 plazas ofertadas para un máximo de 3.022 a asignar" },
        { k: "Corrección de plazas (BOD nº 185)", d: "22-sep-2026", est: false, ref: "Res. 551/13649/26 · correcciones al Apéndice III (grupos III y IV)" },
        { k: "Plazo de solicitudes (15 días naturales)", d: "12-sep → 26-sep-2026 · cerrado", est: false, extra: "Las grabó tu Unidad en el módulo COT de SIPERDEF y se remitieron por MENSADEF al CFT nº 1." },
        { k: "Curso preparatorio en las UCO", d: "4-ene → 19-feb-2027", est: false, ahora: true, extra: "2 horas diarias en tu Unidad, con tutor. Es preparación, no el examen." },
        { k: "Examen · 50 + 5 preguntas en 70 min", d: "fecha, hora y sede PENDIENTES de publicar", est: false, extra: "Se anunciará en Rincón de Tropa (intranet ET). Lo avisamos en cuanto conste oficialmente." },
        { k: "Resolución y nota de corte", d: "~ verano 2027", est: true, extra: "La I/25 se resolvió el 6-jul-2026 (corte 4,335)." }
      ]
    },
    {
      id: "cabo1",
      nombre: "Ascenso a Cabo 1º (ET)",
      badge: "I/26 FINALIZADO · I/27 ~2027",
      badgeClass: "badge badge-green",
      resumen: "El curso I/26 terminó: la fase presencial en las Academias fue del 14-sep al 9-oct-2026 (Res. 551/04582/26 · BOD nº 62). Siguiente convocatoria I/27: PENDIENTE de publicar, prevista ~1er trimestre 2027.",
      estado: {
        clave: "cerrado",
        titulo: "Curso I/26 finalizado",
        cuando: "fase presencial terminó el 9-oct-2026",
        detalle: "La fase presencial del I/26 en las Academias terminó el 9 de octubre de 2026. Los ascensos de quienes superaron el curso se producen con ocasión de vacante según el orden del curso; a 1-ene-2027 no consta en fuente pública una resolución única de nombramientos que podamos citar (PENDIENTE de contraste en BOD). La siguiente oportunidad es la I/27, prevista para el primer trimestre de 2027 y aún sin publicar."
      },
      cuenta: {
        etiqueta: "Próxima convocatoria (I/27)",
        fecha: "2027-02-01",
        oficial: false,
        nota: "Previsión según el calendario de años anteriores (la I/26 se publicó el 31-mar-2026). La oficial la publica el BOD."
      },
      pasos: [
        { k: "Requisitos y solicitud", d: "Los fija la resolución de convocatoria de cada año (I/26: Res. 551/04582/26, BOD nº 62 de 31-mar-2026)." },
        { k: "Fase a distancia (CVCDEF)", d: "En la I/26 fue del 31-ago al 11-sep-2026, con semana previa del 24 al 28-ago." },
        { k: "Examen del Módulo de Formación Común", d: "50 + 5 preguntas, 60 minutos. En la I/26, el 14-sep-2026 a las 09:30." },
        { k: "Fase presencial en Academias", d: "En la I/26, del 14-sep al 9-oct-2026. Ya finalizada." }
      ],
      hitos: [
        { k: "Convocatoria I/26 (BOD nº 62)", d: "31-mar-2026", est: false, ref: "Res. 551/04582/26 · curso de actualización 5T113 2026 001" },
        { k: "Nombrados alumnos del curso I/26", d: "3-ago-2026", est: false, ref: "Res. 562/11482/26" },
        { k: "Fase a distancia (CVCDEF)", d: "31-ago → 11-sep-2026", est: false },
        { k: "Examen del Módulo de Formación Común", d: "14-sep-2026 · 09:30 · 60 min · 50+5 preg.", est: false },
        { k: "Fase presencial en Academias", d: "14-sep → 9-oct-2026 · finalizada", est: false },
        { k: "Siguiente convocatoria (I/27)", d: "~ 1er trimestre 2027 · PENDIENTE de publicar", est: true }
      ]
    },
    {
      id: "perm",
      nombre: "Permanencia (Tropa y Marinería)",
      badge: "2026 CERRADO · 2027 ~JUNIO",
      badgeClass: "badge badge-green",
      resumen: "1.000 plazas convocadas (ET 540 · AR 211 · EA 249, Res. 452/08724/26 · BOD nº 116). La condición de militar de carrera tuvo efectos del 31-dic-2026 (fecha ya cumplida). Citación y resultados del examen: PENDIENTE de contraste en fuente pública. ATME anunció seleccionados del Ejército del Aire en el BOD del 22-dic y de la Armada en el BOD del 24-dic: PENDIENTE de contraste oficial, sin resolución ni listas confirmadas; Ejército de Tierra, PENDIENTE de contraste.",
      estado: {
        clave: "cerrado",
        titulo: "Proceso 2026 cerrado",
        cuando: "efectos de carrera desde el 31-dic-2026",
        detalle: "Las solicitudes cerraron el 7-jul-2026 y la adquisición de la condición de militar de carrera tuvo efectos del 31 de diciembre de 2026 (base común Undécima), fecha ya cumplida a 1-ene-2027. La citación del examen y los listados se publican en la intranet de cada Ejército/Armada y en el BOD; a 1-ene-2027 no hemos podido verificar en fuente pública abierta la fecha del examen ni los seleccionados, así que queda PENDIENTE y no lo damos por hecho en ningún sentido. ATME anunció seleccionados del Ejército del Aire en el BOD del 22-dic y de la Armada en el BOD del 24-dic: PENDIENTE de contraste oficial, sin resolución ni listas confirmadas; Ejército de Tierra, PENDIENTE de contraste."
      },
      cuenta: {
        etiqueta: "Próxima convocatoria (2027)",
        fecha: "2027-06-01",
        oficial: false,
        nota: "Previsión según el calendario de años anteriores (la de 2026 se publicó el 17-jun-2026, BOD nº 116). La oficial la publica el BOD."
      },
      pasos: [
        { k: "Solicitud y plazas", d: "1.000 plazas (ET 540 · AR 211 · EA 249). Plazo del 18-jun al 7-jul-2026 (20 días naturales, Res. 452/08724/26 · BOD nº 116 de 17-jun-2026)." },
        { k: "Examen de conocimientos", d: "100 preguntas en 120 minutos. Citación y resultados: PENDIENTE de contraste en fuente pública (se publican en intranet/BOD)." },
        { k: "Documentación", d: "La de la base de la convocatoria. Cualquier duda concreta, pregúntasela al Sargento." },
        { k: "Resultado", d: "La condición de militar de carrera tuvo efectos de 31-dic-2026, mediante resoluciones en el BOD." }
      ],
      hitos: [
        { k: "Convocatoria y solicitudes", d: "18-jun → 7-jul-2026 · cerrado", est: false, ref: "Res. 452/08724/26 · BOD nº 116 de 17-jun-2026" },
        { k: "Examen de conocimientos · 100 preg. / 120 min", d: "citación y resultados PENDIENTES de contraste público", est: false, extra: "Se publican en la intranet de cada Ejército/Armada y en el BOD. Lo actualizamos en cuanto conste oficialmente." },
        { k: "Seleccionados EA y Armada anunciados por ATME", d: "EA BOD 22-dic · Armada BOD 24-dic-2026", est: false, extra: "PENDIENTE de contraste oficial: sin nº de resolución ni listas confirmadas en fuente pública. Ejército de Tierra: PENDIENTE de contraste." },
        { k: "Condición de militar de carrera", d: "31-dic-2026 · efectos cumplidos", est: false },
        { k: "Próxima convocatoria 2027", d: "~ junio 2027 · PENDIENTE de publicar", est: true }
      ]
    }
  ]
};

/* ---- render en #convos (portada) y #convosApp (si se usa en la app) ---- */
(function () {
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function renderCard(c) {
    var hitos = c.hitos.map(function (h) {
      var ico = h.ahora ? "⏳" : (h.est ? "📅" : "✅");
      var color = h.ahora ? "var(--gold)" : (h.est ? "var(--muted)" : "var(--ok)");
      var peso = h.ahora ? "800" : (h.est ? "500" : "600");
      var extra = h.extra ? '<div class="small" style="color:var(--muted);margin-top:2px">' + esc(h.extra) + "</div>" : "";
      var ref = h.ref ? '<div class="small" style="color:var(--muted);margin-top:2px">' + esc(h.ref) + "</div>" : "";
      var tilde = h.est && !/pendiente/i.test(h.d) ? ' <span style="color:var(--muted)">~</span>' : "";
      return '<li style="list-style:none;display:flex;gap:8px;padding:7px 0;border-top:1px dashed var(--line)">' +
        '<span aria-hidden="true">' + ico + '</span><div><b style="font-weight:' + peso + '">' + esc(h.k) + '</b>' +
        '<div style="color:' + color + ';font-weight:700;font-size:.92rem">' + esc(h.d) + tilde + "</div>" + ref + extra + "</div></li>";
    }).join("");
    return '<div style="background:var(--card);border:1px solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:20px;display:flex;flex-direction:column;gap:10px">' +
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap">' +
      '<b style="font-size:1.05rem">' + esc(c.nombre) + "</b>" +
      '<span class="' + c.badgeClass + '">' + esc(c.badge) + "</span></div>" +
      (function(){var k=(c.estado||{}).clave;var m=k==="abierto"||k==="en_curso"?["🟢","EN CURSO","#e6f4ea","#14532d"]:k==="cerrado"?["⚪","CERRADO","#eee","#555"]:["🟠","PRÓXIMO / PENDIENTE","#fdf0d5","#7a570f"];
        var sig=c.hitos.filter(function(h){return h.ahora;})[0]||c.hitos.filter(function(h){return h.est;})[0];
        return '<div style="display:flex;flex-direction:column;gap:6px"><span style="align-self:flex-start;background:'+m[2]+';color:'+m[3]+';border-radius:99px;padding:4px 10px;font-weight:800;font-size:.78rem">'+m[0]+" "+m[1]+"</span>"+
        '<div class="small"><b>Fecha clave:</b> '+esc((c.estado||{}).cuando||"PENDIENTE")+"</div>"+
        (sig?'<div class="small"><b>Siguiente paso:</b> '+esc(sig.k+" · "+sig.d)+"</div>":"")+"</div>";})() +
      '<p class="small" style="margin:0;color:var(--muted)">' + esc(c.resumen) + "</p>" +
      '<ul style="margin:0;padding:0">' + hitos + "</ul>" +
      '<a class="btn btn-green" style="margin-top:auto" href="app.html?curso=' + c.id + '#/convocatoria">Ver mi convocatoria →</a></div>';
  }
  window.renderConvocatorias = function () {
    ["convos", "convosApp"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var C = window.GALON_CONVOS;
      var rank=function(c){var k=(c.estado||{}).clave;return k==="abierto"||k==="en_curso"?0:k==="cerrado"?2:1;}; var grid = C.cursos.slice().sort(function(a,b){return rank(a)-rank(b);}).map(renderCard).join("");
      var tg = (window.GALON_DONATE || {}).telegram;
      var cta = tg ? '<a class="btn btn-ghost btn-sm" href="' + esc(tg) + '" target="_blank" rel="noopener">🔔 Canal de Alertas BOD</a>'
                   : '<a class="btn btn-ghost btn-sm" href="app.html">🔔 Alertas BOD en la app</a>';
      el.innerHTML = '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:16px;align-items:stretch;text-align:left">' + grid + "</div>" +
        '<p class="small" style="margin-top:14px;color:var(--muted)">Las fechas marcadas con <b>~</b> son <b>previstas</b>, según el calendario de convocatorias anteriores. Las oficiales se publican en el Boletín Oficial de Defensa. Última revisión: <b>' + esc(C.actualizado) + "</b> · " + cta + "</p>";
    });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", window.renderConvocatorias);
  else window.renderConvocatorias();
})();
