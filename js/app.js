/* MICABO · Academia de Tropa — motor de la app */
(function () {
"use strict";
window.WEBURL = "https://micabo.es"; /* dirección oficial (28-dic-2026); alimenta pie de temario imprimible y documento PFU */
window.APPV = "467" /* v127: ventana Bizum con importe + guía (número nunca visible) */; /* v106: acceso con Google (listo para activar), login/registro rediseñado, Lote 8 Bloque II */ /* versión visible en Ajustes y en la biblioteca */
const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---- almacenamiento seguro (memoria si no hay localStorage) ---- */
const mem = {};
const store = {
  get(k, d) { try { const v = localStorage.getItem("galon_" + k); return v == null ? d : JSON.parse(v); } catch (e) { return (k in mem) ? mem[k] : d; } },
  set(k, v) { try { localStorage.setItem("galon_" + k, JSON.stringify(v)); } catch (e) { mem[k] = v; } },
  del(k) { try { localStorage.removeItem("galon_" + k); } catch (e) {} delete mem[k]; }
};

/* ---- estado ---- */
let state = Object.assign({ course: "cabo", name: "Recluta", xp: 0, streak: 0, lastDay: null, fails: {}, history: [], seen: {}, blanks: {}, srs: {}, daily: {}, stars: {}, notes: {}, tramita: {}, donation: {}, mazos: [], seguimiento: {}, juegos: {}, ach: {}, cardsDone: 0, opts: { v78: 1 }, sound: true }, store.get("state", {}));
/* saneamiento: el estado puede venir de sync o de otro usuario del navegador;
   nunca confiar en tipos (XSS almacenado vía campos "numéricos") */
if (!["cabo", "cabo1", "perm"].includes(state.course)) state.course = "cabo";
state.xp = Math.max(0, Math.min(1000000, Math.floor(Number(state.xp) || 0)));
state.streak = Math.max(0, Math.min(3650, Math.floor(Number(state.streak) || 0)));
if (!Array.isArray(state.history)) state.history = [];
if (!Array.isArray(state.mazos)) state.mazos = [];
if (!state.seguimiento || typeof state.seguimiento !== "object" || Array.isArray(state.seguimiento)) state.seguimiento = {};
/* v373 seguimiento por alumno: estado por tema/clase, solo suyo, sincroniza con su cuenta */
function segDe(clave) { if (!state.seguimiento || typeof state.seguimiento !== "object" || Array.isArray(state.seguimiento)) state.seguimiento = {}; const s = state.seguimiento[clave]; return (s && typeof s === "object") ? s : {}; }
function segMarca(clave, campo, valor) {
  if (!state.seguimiento || typeof state.seguimiento !== "object") state.seguimiento = {};
  const s = Object.assign({}, segDe(clave));
  if (valor === null) delete s[campo]; else s[campo] = valor;
  s.fecha = new Date().toISOString().slice(0, 10);
  state.seguimiento[clave] = s; save(); return s;
}
function segIcono(clave) { const e = segDe(clave).estado; return e === "hecho" ? "✅" : e === "curso" ? "◐" : "○"; }
function segMini(clave) { const s = segDe(clave); return (s.pdf ? " 📄✓" : "") + (s.video ? " ▶✓" : "") + (s.clase ? " 🎓✓" : ""); }
function specDe(courseId) { return courseId === "cabo" ? window.TEMARIO_CABO26 : courseId === "cabo1" ? window.TEMARIO_CABO1 : window.TEMARIO_PERM26; }
function segResumen(courseId) {
  const spec = specDe(courseId); if (!spec) return { total: 0, hechos: 0, enCurso: 0, pct: 0, siguiente: null };
  let total = 0, hechos = 0, enCurso = 0, siguiente = null;
  spec.bloques.forEach(b => b.temas.forEach(t => {
    total++; const clave = courseId + ":" + (b.key || b.n) + ":" + t.n, e = segDe(clave).estado;
    if (e === "hecho") hechos++; else { if (e === "curso") enCurso++; if (!siguiente) siguiente = { clave, titulo: t.titulo, n: t.n, bloque: b.titulo }; }
  }));
  return { total, hechos, enCurso, pct: total ? Math.round(hechos / total * 100) : 0, siguiente };
}
function segCardHtml(clave, titulo) {
  if (!dentroVisible()) return '<div class="card" style="margin-top:14px;border-left:5px solid var(--gold)"><b>📌 Tu seguimiento, con cuenta</b><p class="small muted" style="margin:4px 0 10px">Gratis · Registro en 1 minuto: marca temas hechos y guarda tu progreso.</p><a class="btn btn-gold btn-sm" href="#/cuenta">Crear cuenta gratis</a></div>';
  const s = segDe(clave);
  const btn = (campo, valor, etiqueta) => '<button type="button" class="btn btn-sm ' + ((campo === "estado" ? s.estado === valor : !!s[campo]) ? "btn-green" : "btn-ghost") + '" data-seg="' + campo + ':' + valor + '">' + etiqueta + '</button>';
  return '<div class="card seg-card" style="margin-top:14px"><h3 style="margin-top:0">📌 Mi seguimiento</h3>' +
    '<p class="small muted" style="margin:0 0 10px">Marca lo que llevas dado de «' + esc(titulo) + '». Queda guardado en tu dispositivo y, con cuenta, sincronizado para ti.</p>' +
    '<div class="seg-btns">' + btn("estado", "curso", "◐ En curso") + btn("estado", "hecho", "✅ Tema hecho") +
    btn("pdf", "1", "📄 PDF descargado") + btn("video", "1", "▶ Vídeo visto") + btn("clase", "1", "🎓 Clase leída") + '</div>' +
    (s.fecha ? '<p class="small muted" style="margin:10px 0 0">Última marca: ' + esc(s.fecha) + '</p>' : '') + '</div>';
}
function segActiva(clave, titulo, rerender) {
  document.querySelectorAll("[data-seg]").forEach(b => b.onclick = () => {
    const [campo, valor] = b.getAttribute("data-seg").split(":");
    const actual = segDe(clave);
    if (campo === "estado") segMarca(clave, "estado", actual.estado === valor ? null : valor);
    else segMarca(clave, campo, actual[campo] ? null : 1);
    toast("📌 Seguimiento guardado"); rerender();
  });
}
function save() { state.updatedAt = Date.now(); store.set("state", state); paintChips(); }
/* v334 privacidad solicitud: fuera DNI/TIP, email y teléfono guardados por
   versiones anteriores; tramita.datos no debe viajar a servidor. */
(function () {
  let cambiado = false;
  Object.values(state.tramita || {}).forEach(tr => {
    if (!tr || !tr.datos) return;
    ["dni", "email", "telefono"].forEach(k => { if (k in tr.datos) { delete tr.datos[k]; cambiado = true; } });
  });
  if (cambiado) store.set("state", state);
})();
function level() { return nivelInfo().n; }
/* ---- NIVELES CON NOMBRE (v357): mérito de estudio, sin galones ---- */
const NIVELES = [
  [0, "Aspirante"], [300, "Constante"], [700, "Aplicado"], [1200, "Veterano de estudio"],
  [2000, "Guardia firme"], [3000, "Punto de apoyo"], [4500, "Referente"], [6500, "Maestro del temario"],
  [9000, "Leyenda de la unidad"], [12000, "Honor de MICABO"]
];
function nivelInfo() {
  let n = 1;
  NIVELES.forEach((nv, i) => { if (state.xp >= nv[0]) n = i + 1; });
  const actual = NIVELES[n - 1], siguiente = NIVELES[n] || null;
  return { n, nombre: actual[1], siguiente: siguiente ? siguiente[1] : null,
    faltan: siguiente ? siguiente[0] - state.xp : 0,
    pct: siguiente ? Math.round(100 * (state.xp - actual[0]) / (siguiente[0] - actual[0])) : 100 };
}
/* ---- MISIONES SEMANALES: 3 por semana, semilla semana+curso ---- */
function semanaId() {
  const d = new Date(); const dia = (d.getDay() + 6) % 7;
  const lunes = new Date(d.getFullYear(), d.getMonth(), d.getDate() - dia);
  return lunes.toDateString();
}
/* v417: misiones y reto diario POR CURSO. Antes los contadores eran
   compartidos: limpiar fallos de Cabo sumaba en la misión de Cabo 1º y
   el reto hecho en un curso bloqueaba el de los demás. Los datos de
   cada curso se conservan por separado; lo antiguo sin curso se asigna
   al curso seleccionado al migrar. */
function semanaCurso(course) {
  const j = juegosState();
  if (!j.semana || j.semana.id !== semanaId()) j.semana = { id: semanaId(), porCurso: {} };
  if (!j.semana.porCurso || typeof j.semana.porCurso !== "object") {
    j.semana.porCurso = {};
    if (j.semana.contadores || j.semana.cobradas)
      j.semana.porCurso[state.course] = { contadores: j.semana.contadores || {}, cobradas: j.semana.cobradas || {} };
    delete j.semana.contadores; delete j.semana.cobradas;
  }
  const c = ["cabo", "cabo1", "perm"].includes(course) ? course : state.course;
  if (!j.semana.porCurso[c]) j.semana.porCurso[c] = { contadores: {}, cobradas: {} };
  return j.semana.porCurso[c];
}
function sumaSemana(clave, n, course) {
  const sc = semanaCurso(course);
  sc.contadores[clave] = (sc.contadores[clave] || 0) + (n || 1);
}
function retoHecho(course) {
  const d = state.daily || {};
  if (d.date !== new Date().toDateString()) return false;
  if (d.done && typeof d.done === "object") return !!d.done[course || state.course];
  return !!d.done && (d.course ? d.course === (course || state.course) : true);
}
function marcaRetoHecho(course) {
  const hoy = new Date().toDateString();
  const prev = {};
  if (state.daily && state.daily.date === hoy) {
    if (state.daily.done && typeof state.daily.done === "object") Object.assign(prev, state.daily.done);
    else if (state.daily.done) prev[state.daily.course || state.course] = true; /* legado sin curso */
  }
  prev[course] = true;
  state.daily = { date: hoy, done: prev };
}
const MISIONES = [
  { id: "fallos15", ico: "🧠", t: "Limpia 15 fallos vivos", clave: "fallosLimpiados", meta: 15 },
  { id: "retos3", ico: "🎯", t: "Completa 3 retos diarios", clave: "retos", meta: 3 },
  { id: "duelo1", ico: "⚔️", t: "Gana 1 duelo real", clave: "duelosGanados", meta: 1 },
  { id: "relevo2", ico: "🛡️", t: "Releva la guardia 2 veces", clave: "relevos", meta: 2 },
  { id: "test80", ico: "🎖️", t: "80% o más en un test de 25+", clave: "tests80", meta: 1 },
  { id: "tarjetas40", ico: "🃏", t: "Repasa 40 tarjetas", clave: "tarjetas", meta: 40 },
  { id: "maraton15", ico: "🏃", t: "Maratón de 15 aciertos", clave: "maraton15", meta: 1 },
  { id: "trivial1", ico: "🎡", t: "Gana 1 partida de trivial", clave: "trivial", meta: 1 }
];
function misionesSemana() {
  const sc = semanaCurso(state.course);
  let h = 2166136261; const clave = semanaId() + "|" + state.course;
  for (let i = 0; i < clave.length; i++) h = Math.imul(h ^ clave.charCodeAt(i), 16777619);
  const orden = MISIONES.slice().sort((a, b) => ((h ^ a.id.length * 31) % 97) - ((h ^ b.id.length * 31) % 97));
  return orden.slice(0, 3).map(m => Object.assign({}, m, {
    prog: Math.min(m.meta, sc.contadores[m.clave] || 0),
    cobrada: !!sc.cobradas[m.id]
  }));
}
function revisaMisiones() {
  const sc = semanaCurso(state.course);
  misionesSemana().forEach(m => {
    if (m.prog >= m.meta && !m.cobrada) {
      sc.cobradas[m.id] = 1;
      const xp = awardXP(50);
      unlock("mision1");
      toast("🏅 ¡Misión semanal cumplida: " + m.t + "! +" + xp + " XP");
      save();
    }
  });
}
function irMision(id) {
  const ir = h => { if (location.hash === h) render(); else location.hash = h; };
  if (id === "fallos15") {
    const vivos = fallosVivos(state.course).length;
    if (vivos) startTest({ course: state.course, filter: "fallos", n: 999, mode: "study", label: "Repaso de fallos · Tu memoria" });
    else { toast("Aún sin fallos vivos: haz un test y los que falles entrarán en Tu memoria"); ir("#/entrenar/memoria"); }
  }
  else if (id === "retos3") ir("#/diario");
  else if (id === "duelo1") { D = null; ir("#/duelo"); }
  else if (id === "relevo2") { R = null; ir("#/relevo"); }
  else if (id === "test80") startTest({ course: state.course, filter: "all", n: 25, mode: "study", label: "Test de 25 · misión 80%" });
  else if (id === "tarjetas40") { FC = null; ir("#/cards"); }
  else if (id === "maraton15") { M = null; ir("#/maraton"); }
  else if (id === "trivial1") ir("#/trivial");
}
document.addEventListener("click", e => {
  const b = e.target.closest ? e.target.closest("[data-mision-ir]") : null;
  if (b) irMision(b.getAttribute("data-mision-ir"));
});
/* v418 (Juan 31-dic): el truco ya no va incrustado en temario/clase/test
   (salía desastroso ocupando la fila). Botón compacto que abre el modal
   propio MICABO (js/modal.js: cierra con botón, Escape o fuera, devuelve
   el foco). Delegación global: sirve en temario, ficha y corrección. */
function trucoBtnHtml(texto, contexto) {
  if (!texto) return "";
  return '<button type="button" class="truco-btn" data-truco="' + esc(texto) +
    '" data-truco-ctx="' + esc(contexto || "") + '" aria-haspopup="dialog" aria-label="Ver el truco para recordarlo' +
    (contexto ? " de " + esc(contexto) : "") + '">🧠 Truco para recordarlo</button>';
}
document.addEventListener("click", e => {
  const b = e.target.closest ? e.target.closest("[data-truco]") : null;
  if (!b) return;
  e.preventDefault(); e.stopPropagation();
  const ctx = b.getAttribute("data-truco-ctx");
  const msg = (ctx ? ctx + "\n\n" : "") + b.getAttribute("data-truco");
  if (window.micaboModal) window.micaboModal(msg, { titulo: "🧠 Truco para recordarlo", soloOk: true, ok: "Cerrar" });
});
function misionesHtml() {
  revisaMisiones();
  return '<div class="card" style="margin-bottom:12px"><b>🏅 Misiones de esta semana</b>' +
    misionesSemana().map(m => '<div class="mision"><div class="mision-fila"><span class="mision-t">' + m.ico + " " + esc(m.t) + (m.cobrada ? ' <span class="badge badge-green">✔ +50 XP</span>' : "") + '</span><b class="mision-prog">' + m.prog + "/" + m.meta + '</b>' +
      '<button type="button" class="btn btn-gold btn-sm mision-ir" data-mision-ir="' + m.id + '" aria-label="Ir a cumplir la misión: ' + esc(m.t) + '">' + (m.cobrada ? "Otra vez" : (m.prog ? "Seguir" : "Ir")) + ' ▶</button></div>' +
      '<div class="t-progress" style="margin-top:4px"><i style="width:' + Math.round(100 * m.prog / m.meta) + '%"></i></div></div>').join("") + "</div>";
}
/* ---- MAESTRÍA POR TEMA: estrellas según aciertos y fallos vivos ---- */
/* v412/v426: etiquetas residuales fusionadas en su tema mayor, para que
   la vista por temas no salga con temas de 1 pregunta. Cabo: Tiro/
   Armamento -> Armamento y tiro; NBQ/Escuadra/Orden Cerrado ->
   Instrucción del combatiente (en Cabo 1º son temas propios, sin fusionar).
   Permanencia (v426, batería 50/curso): DyD -> Derechos y deberes,
   RJSP -> PAC (pareja jurídico-social), Seguridad en las FAS ->
   Seguridad Nacional, Primeros auxilios -> Físicas, Transmisiones ->
   Doctrina (acción conjunta). */
const TEMA_MAYOR = {
  cabo: { "Armamento": "Armamento y tiro", "Tiro": "Armamento y tiro",
    "NBQ": "Instrucción del combatiente", "Escuadra y equipo": "Instrucción del combatiente",
    "Orden Cerrado": "Instrucción del combatiente" },
  perm: { "DyD": "Derechos y deberes", "RJSP": "PAC",
    "Seguridad en las FAS": "Seguridad Nacional",
    "Primeros auxilios": "Físicas", "Transmisiones": "Doctrina" }
};
function temaMayor(course, t) { const m = TEMA_MAYOR[course]; return m ? (m[t] || t) : t; }
function temasDe(course, t) {
  const m = TEMA_MAYOR[course]; if (!m) return [t];
  const alias = Object.keys(m).filter(k => m[k] === t);
  return [t].concat(alias);
}
function maestriaTema(t) {
  let ok = 0, n = 0;
  const alias = temasDe(state.course, t);
  state.history.forEach(h => { if (h.course === state.course && h.byTopic) alias.forEach(a => { if (h.byTopic[a]) { ok += h.byTopic[a].ok; n += h.byTopic[a].n; } }); });
  const fallos = bank(state.course).filter(q => alias.indexOf(q.t) >= 0 && (memVal(state.fails, q) || 0) > 0).length;
  const acc = n ? Math.round(100 * ok / n) : null;
  const estrellas = n >= 20 && acc >= 90 && !fallos ? 3 : n >= 20 && acc >= 80 ? 2 : n >= 5 ? 1 : 0;
  return { t, n, acc, fallos, estrellas };
}
function maestriaHtml() {
  const temas = [...new Set(bank(state.course).map(q => temaMayor(state.course, q.t)))].map(maestriaTema)
    .sort((a, b) => b.estrellas - a.estrellas || (b.acc || 0) - (a.acc || 0));
  return '<div class="card" style="margin:12px 0"><h3>⭐ Maestría por tema · ' + esc(COURSES[state.course].name) + "</h3>" +
    '<p class="small muted">★ en marcha · ★★ sólido (80% en 20+) · ★★★ dominado (90% y sin fallos vivos)</p>' +
    temas.map(m => '<div class="topic-row" style="padding:4px 0"><span>' + "★★★".slice(0, m.estrellas) + "☆☆☆".slice(0, 3 - m.estrellas) + " <b>" + esc(m.t) + '</b></span><span class="small muted">' +
      (m.n ? m.acc + "% en " + m.n + (m.fallos ? " · " + m.fallos + " fallos vivos" : "") : "sin tocar") + "</span></div>").join("") + "</div>";
}

/* ---- JUEGOS Y RECOMPENSAS (v355): una sola puerta de XP y de memoria ----
   Antes cada modo sumaba XP por su cuenta (el estudio contaba dos veces) y
   duelo/maratón/trivial/flashcards no registraban fallos: jugar no enseñaba
   al sistema qué repasar. Ahora todo pasa por registraRespuesta/awardXP. */
function hoyStr() { return new Date().toDateString(); }
function juegosState() {
  const j = state.juegos || (state.juegos = {});
  if (!j.caps || typeof j.caps !== "object") j.caps = {};
  if (!j.aciertosHoy || typeof j.aciertosHoy !== "object") j.aciertosHoy = {};
  if (!j.duelosCobrados || typeof j.duelosCobrados !== "object") j.duelosCobrados = {};
  if (j.dia !== hoyStr()) { j.dia = hoyStr(); j.xpDia = 0; j.caps = {}; j.aciertosHoy = {}; }
  j.xpDia = Math.max(0, Math.floor(Number(j.xpDia) || 0));
  j.maratonBest = Math.max(0, Math.floor(Number(j.maratonBest) || 0));
  j.protectores = Math.max(0, Math.min(2, Math.floor(Number(j.protectores) || 0)));
  return j;
}
/* XP con topes anti-farmeo: capKey/capMax = máximo diario por esa vía;
   a partir de 300 XP en el día, el XP vale la mitad. Devuelve lo sumado. */
function awardXP(n, capKey, capMax) {
  n = Math.max(0, Math.floor(Number(n) || 0));
  if (!n) return 0;
  const j = juegosState();
  if (capKey && capMax != null) {
    const usado = j.caps[capKey] || 0;
    n = Math.min(n, Math.max(0, capMax - usado));
    if (!n) return 0;
    j.caps[capKey] = usado + n;
  }
  if (j.xpDia >= 300) n = Math.ceil(n / 2);
  const nivelAntes = nivelInfo().n;
  state.xp += n; j.xpDia += n;
  const nivelAhora = nivelInfo();
  if (nivelAhora.n > nivelAntes) {
    setTimeout(() => { toast("🎉 ¡Nivel " + nivelAhora.n + " · " + nivelAhora.nombre + "!"); try { confetti(); fanfare(); } catch (e) {} }, 400);
  }
  return n;
}
/* Racha común a todos los modos + protector: 1 por cada 7 días (máx. 2);
   si se falla un día, se gasta solo y la racha sobrevive. */
function marcaDia() {
  const j = juegosState(), today = hoyStr();
  if (state.lastDay === today) return;
  const ayer = new Date(Date.now() - 864e5).toDateString();
  const anteayer = new Date(Date.now() - 2 * 864e5).toDateString();
  if (state.lastDay === ayer) state.streak += 1;
  else if (state.lastDay === anteayer && j.protectores > 0) { j.protectores -= 1; state.streak += 1; toast("🛡️ Protector de racha usado: tu racha de " + state.streak + " días sobrevive"); }
  else state.streak = 1;
  state.lastDay = today;
  if (state.streak % 7 === 0 && j.protectores < 2) { j.protectores += 1; toast("🛡️ ¡Protector de racha ganado! Tienes " + j.protectores); }
  save();
}
/* Registra una respuesta en TODOS los modos: memoria (fallos/SRS) + XP.
   Acierto: +8 si recupera un fallo vivo, +5 primera vez hoy, +1 repetido.
   Fallo: +1 por el esfuerzo y entra en repaso. opts: xpOk/xpKo/capKey/capMax. */
function registraRespuesta(q, ok, opts) {
  opts = opts || {};
  if (!q || !q.id) return 0;
  const j = juegosState();
  state.seen[memClave(q)] = 1;
  let xp;
  if (ok) {
    const recuperada = (memVal(state.fails, q) || 0) > 0;
    if (recuperada) { delete state.fails[memClave(q)]; delete state.fails[q.id]; sumaSemana("fallosLimpiados", 1, q.c); }
    if (opts.capKey === "tarjetas") sumaSemana("tarjetas", 1, q.c);
    xp = opts.xpOk != null ? opts.xpOk : recuperada ? 8 : j.aciertosHoy[q.id] ? 1 : 5;
    j.aciertosHoy[q.id] = 1;
  } else {
    state.fails[memClave(q)] = (memVal(state.fails, q) || 0) + 1;
    delete state.fails[q.id];
    if (!memVal(state.srs, q)) state.srs[memClave(q)] = { b: 0, due: Date.now() };
    xp = opts.xpKo != null ? opts.xpKo : 1;
  }
  const ganado = awardXP(xp, opts.capKey, opts.capMax);
  save();
  return ganado;
}

/* v419 · sesión: misma verdad en cabecera, Inicio, Más y perfil.
   dentroVisible = cuenta confirmada o pista de sesión confirmada
   mientras /api/me revalida. Invitado confirmado: sin nombre/XP/
   racha/misiones personales en ninguna superficie. */
function dentroVisible() { return !!(window.cloudDentroVisible && window.cloudDentroVisible()); }
function sesionComprobando() { return !!(window.cloudSesionEstado && window.cloudSesionEstado() === "comprobando" && !dentroVisible()); }
let pintandoChips = false;
function paintChips() {
  if (pintandoChips) return; /* v420: guarda anti-recursión */
  pintandoChips = true;
  try {
  const c = COURSES[state.course];
  $("#courseBadge").textContent = c.badge;
  const dentro = dentroVisible();
  const sc = $("#streakChip"), xc = $("#xpChip");
  if (sc) { sc.style.display = dentro ? "" : "none"; sc.textContent = "🔥 " + state.streak + " días"; }
  if (xc) { xc.style.display = dentro ? "" : "none"; xc.textContent = state.xp + " XP · Nv " + level(); }
  if (window.paintCloudChip) window.paintCloudChip();
  } finally { pintandoChips = false; }
}
window.paintChipsSesion = paintChips;
let toastT = null;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2600); }

if (store.get("dark", false)) document.documentElement.classList.add("dark");
try { const tv = (store.get("state", {}).juegos || {}).temaVisual; if (tv) document.documentElement.setAttribute("data-tema", tv); } catch (e) {}
/* migración v78: la elección recordada antigua se libera UNA vez (todos vuelven a que se les pregunte tras actualizar) */
(function () { const o = state.opts || (state.opts = {}); if (!o.v78) { delete o.recordarCurso; o.v78 = 1; save(); } })();

/* v422 QA: ?qa=prueba reinicia la prueba de invitado (10 preguntas)
   en este dispositivo, para reverificar el test fresco sin perfil nuevo.
   No se anuncia en la interfaz; el contador ya era solo local. */
(function () {
  try {
    const qa = new URLSearchParams(location.search).get("qa");
    if (qa === "prueba" || qa === "reinicia-prueba") { store.set("puertaUsadas", 0); ["cabo","cabo1","perm"].forEach(c => store.set("puertaUsadas_" + c, 0)); }
  } catch (e) {}
})();

/* v420/v422: ?curso= manda tras resolver la sesión (antes el enlace
   pisaba el curso antes de /api/me y luego rebotaba) y REPINTA la vista:
   «Abrir el curso» Cabo 1º mostraba el curso anterior hasta recargar
   porque cambiaCurso guardaba sin re-renderizar. Con cuenta, el clic
   explícito también cambia el curso y se sincroniza (cambiaCurso). */
(function () {
  try {
    const q = new URLSearchParams(location.search).get("curso");
    if (!q || !["cabo", "cabo1", "perm"].includes(q)) return;
    const aplica = () => {
      if (state.course === q) return;
      if (!window.render) { state.course = q; save(); return; } /* arranque aún sin montar: el primer render ya sale en q */
      if (cambiaCurso(q)) {
        try { paintChips(); } catch (e) {}
        if (window.render) window.render(); /* sin recargar: vista ya en el curso del enlace */
      }
    };
    if (window.cloudSesionPendiente && window.cloudSesionPendiente()) {
      if (window.cloudSesionLista) window.cloudSesionLista().then(aplica);
    } else aplica();
  } catch (e) {}
})();

/* ---- preguntas ---- */
const BANK_ALL = QUESTIONS.concat(window.QUESTIONS2 || [], window.QUESTIONS3 || [], window.QUESTIONS4 || [], window.QUESTIONS5 || [], window.QUESTIONS6 || [], window.QUESTIONS7 || [], window.QUESTIONS8 || [], window.QUESTIONS9 || [], window.QUESTIONS10 || [], window.QUESTIONS11 || [], window.QUESTIONS12 || [], window.QUESTIONS13 || [], window.QUESTIONS14 || [], window.QUESTIONS15 || [], window.QUESTIONS16 || [], window.QUESTIONS17 || [], window.QUESTIONS18 || [], window.QUESTIONS19 || [], window.QUESTIONS20 || [], window.QUESTIONS21 || [], window.QUESTIONS23 || [], window.QUESTIONS24 || [], window.QUESTIONS25 || [], window.QUESTIONS26 || [], window.QUESTIONS27 || [], window.QUESTIONS28 || [], window.QUESTIONS29 || [], window.QUESTIONS30 || [], window.QUESTIONS31 || [], window.QUESTIONS32 || [], window.QUESTIONS33 || [], window.QUESTIONS34 || [], window.QUESTIONS35 || [], window.QUESTIONS36 || [], window.QUESTIONS38 || [], window.QUESTIONS39 || [], window.QUESTIONS40 || [], window.QUESTIONS41 || [], window.QUESTIONS42 || [], window.QUESTIONS43 || [], window.QUESTIONS44 || [], window.QUESTIONS45 || [], window.QUESTIONS46 || [], window.QUESTIONS47 || [], window.QUESTIONS48 || [], window.QUESTIONS49 || [], window.QUESTIONS50 || [], window.QUESTIONS51 || [], window.QUESTIONS52 || [], window.QUESTIONS53 || [], window.QUESTIONS54 || [], window.QUESTIONS55 || [], window.QUESTIONS56 || [], window.QUESTIONS57 || [], window.QUESTIONS58 || [], window.QUESTIONS59 || [], window.QUESTIONS60 || [], window.QUESTIONS61 || [], window.QUESTIONS62 || [], window.QUESTIONS63 || [], window.QUESTIONS64 || [], window.QUESTIONS65 || [], window.QUESTIONS66 || [], window.QUESTIONS67 || [], window.QUESTIONS68 || [], window.QUESTIONS69 || [], window.QUESTIONS70 || [], window.QUESTIONS71 || [], window.QUESTIONS72 || [], window.QUESTIONS73 || [], window.QUESTIONS74 || [], window.QUESTIONS75 || [], window.QUESTIONS76 || [], window.QUESTIONS77 || [], window.QUESTIONS78 || [], window.QUESTIONS79 || [], window.QUESTIONS80 || [], window.QUESTIONS81 || [], window.QUESTIONS82 || [], window.QUESTIONS83 || [], window.QUESTIONS84 || [], window.QUESTIONS85 || [], window.QUESTIONS86 || [], window.QUESTIONS87 || [], window.QUESTIONS88 || [], window.QUESTIONS89 || [], window.QUESTIONS90 || [], window.QUESTIONS91 || [], window.QUESTIONS92 || [], window.QUESTIONS93 || [], window.QUESTIONS94 || [], window.QUESTIONS95 || [], window.QUESTIONS96 || [], window.QUESTIONS97 || [], window.QUESTIONS98 || [], window.QUESTIONS99 || [], window.QUESTIONS100 || [], window.QUESTIONS101 || [], window.QUESTIONS102 || [], window.QUESTIONS103 || [], window.QUESTIONS104 || [], window.QUESTIONS105 || [], window.QUESTIONS106 || [], window.QUESTIONS107 || [], window.QUESTIONS108 || [], window.QUESTIONS109 || [], window.QUESTIONS110 || [], window.QUESTIONS111 || [], window.QUESTIONS112 || [], window.QUESTIONS113 || [], window.QUESTIONS114 || [], window.QUESTIONS115 || [], window.QUESTIONS116 || [], window.QUESTIONS117 || [], window.QUESTIONS118 || [], window.QUESTIONS119 || [], window.QUESTIONS120 || [], window.QUESTIONS121 || [], window.QUESTIONS122 || [], window.QUESTIONS123 || [], window.QUESTIONS124 || [], window.QUESTIONS125 || [], window.QUESTIONS126 || [], window.QUESTIONS127 || [], window.QUESTIONS128 || [], window.QUESTIONS129 || [], window.QUESTIONS130 || [], window.QUESTIONS131 || [], window.QUESTIONS132 || [], window.QUESTIONS133 || [], window.QUESTIONS134 || [], window.QUESTIONS135 || [], window.QUESTIONS136 || [], window.QUESTIONS137 || [], window.QUESTIONS138 || [], window.QUESTIONS139 || [], window.QUESTIONS140 || [], window.QUESTIONS141 || [], window.QUESTIONS142 || [], window.QUESTIONS143 || [], window.QUESTIONS144 || [], window.QUESTIONS145 || [], window.QUESTIONS146 || [], window.QUESTIONS147 || [], window.QUESTIONS148 || [], window.QUESTIONS149 || [], window.QUESTIONS150 || [], window.QUESTIONS151 || [], window.QUESTIONS152 || [], window.QUESTIONS153 || [], window.QUESTIONS154 || [], window.QUESTIONS155 || [], window.QUESTIONS156 || [], window.QUESTIONS157 || [], window.QUESTIONS158 || [], window.QUESTIONS159 || [], window.QUESTIONS160 || [], window.QUESTIONS161 || [], window.QUESTIONS162 || [], window.QUESTIONS163 || [], window.QUESTIONS164 || [], window.QUESTIONS165 || [], window.QUESTIONS166 || [], window.QUESTIONS167 || [], window.QUESTIONS168 || [], window.QUESTIONS169 || [], window.QUESTIONS170 || [], window.QUESTIONS171 || [], window.QUESTIONS172 || [], window.QUESTIONS173 || [], window.QUESTIONS174 || [], window.QUESTIONS175 || [], window.QUESTIONS176 || [], window.QUESTIONS177 || [], window.QUESTIONS178 || [], window.QUESTIONS179 || [], window.QUESTIONS180 || [], window.QUESTIONS181 || [], window.QUESTIONS182 || [], window.QUESTIONS183 || [], window.QUESTIONS184 || [], window.QUESTIONS185 || [], window.QUESTIONS186 || [], window.QUESTIONS187 || [], window.QUESTIONS188 || [], window.QUESTIONS189 || [], window.QUESTIONS190 || [], window.QUESTIONS191 || [], window.QUESTIONS192 || [], window.QUESTIONS193 || [], window.QUESTIONS194 || [], window.QUESTIONS195 || [], window.QUESTIONS196 || [], window.QUESTIONS197 || [], window.QUESTIONS198 || [], window.QUESTIONS199 || [], window.QUESTIONS200 || [], window.QUESTIONS201 || [], window.QUESTIONS202 || [], window.QUESTIONS203 || [], window.QUESTIONS204 || [], window.QUESTIONS205 || [], window.QUESTIONS206 || [], window.QUESTIONS207 || [], window.QUESTIONS208 || [], window.QUESTIONS209 || [], window.QUESTIONS210 || [], window.QUESTIONS211 || [], window.QUESTIONS212 || [], window.QUESTIONS213 || [], window.QUESTIONS214 || [], window.QUESTIONS215 || [], window.QUESTIONS216 || [], window.QUESTIONS217 || [], window.QUESTIONS218 || [], window.QUESTIONS219 || [], window.QUESTIONS220 || [], window.QUESTIONS221 || [], window.QUESTIONS222 || [], window.QUESTIONS223 || [], window.QUESTIONS224 || [], window.QUESTIONS225 || [], window.QUESTIONS226 || [], window.QUESTIONS227 || [], window.QUESTIONS228 || [], window.QUESTIONS229 || [], window.QUESTIONS230 || [], window.QUESTIONS231 || [], window.QUESTIONS232 || [], window.QUESTIONS233 || [], window.QUESTIONS234 || [], window.QUESTIONS235 || [], window.QUESTIONS236 || [], window.QUESTIONS237 || [], window.QUESTIONS238 || [], window.QUESTIONS239 || [], window.QUESTIONS240 || [], window.QUESTIONS241 || [], window.QUESTIONS242 || [], window.QUESTIONS243 || [], window.QUESTIONS244 || [], window.QUESTIONS245 || [], window.QUESTIONS246 || [], window.QUESTIONS247 || [], window.QUESTIONS248 || [], window.QUESTIONS249 || [], window.QUESTIONS250 || [], window.QUESTIONS251 || [], window.QUESTIONS252 || [], window.QUESTIONS253 || [], window.QUESTIONS254 || [], window.QUESTIONS255 || [], window.QUESTIONS256 || [], window.QUESTIONS257 || [], window.QUESTIONS258 || [], window.QUESTIONS259 || [], window.QUESTIONS260 || [], window.QUESTIONS261 || [], window.QUESTIONS262 || [], window.QUESTIONS263 || [], window.QUESTIONS264 || [], window.QUESTIONS265 || [], window.QUESTIONS266 || [], window.QUESTIONS267 || [], window.QUESTIONS268 || [], window.QUESTIONS269 || [], window.QUESTIONS270 || [], window.QUESTIONS271 || [], window.QUESTIONS272 || [], window.QUESTIONS273 || [], window.QUESTIONS274 || [], window.QUESTIONS275 || [], window.QUESTIONS276 || [], window.QUESTIONS277 || [], window.QUESTIONS278 || [], window.QUESTIONS279 || [], window.QUESTIONS280 || [], window.QUESTIONS281 || [], window.QUESTIONS282 || [], window.QUESTIONS283 || [], window.QUESTIONS284 || [] , window.QUESTIONS285 || [] , window.QUESTIONS286 || [] , window.QUESTIONS287 || [] , window.QUESTIONS288 || [] , window.QUESTIONS289 || [] , window.QUESTIONS290 || [] , window.QUESTIONS291 || [], window.QUESTIONS292 || [], window.QUESTIONS293 || [], window.QUESTIONS294 || [], window.QUESTIONS295 || [], window.QUESTIONS296 || [], window.QUESTIONS297 || [], window.QUESTIONS298 || [], window.QUESTIONS299 || [], window.QUESTIONS300 || [], window.QUESTIONS301 || [], window.QUESTIONS302 || [], window.QUESTIONS303 || [], window.QUESTIONS304 || [], window.QUESTIONS305 || [], window.QUESTIONS306 || [], window.QUESTIONS307 || [], window.QUESTIONS308 || [], window.QUESTIONS309 || [], window.QUESTIONS310 || [], window.QUESTIONS311 || [], window.QUESTIONS312 || [], window.QUESTIONS313 || [], window.QUESTIONS314 || [], window.QUESTIONS315 || [], window.QUESTIONS316 || [], window.QUESTIONS317 || [], window.QUESTIONS318 || [], window.QUESTIONS319 || [], window.QUESTIONS320 || [], window.QUESTIONS321 || [], window.QUESTIONS322 || [], window.QUESTIONS323 || [], window.QUESTIONS324 || [], window.QUESTIONS325 || [], window.QUESTIONS326 || [], window.QUESTIONS327 || [], window.QUESTIONS328 || [], window.QUESTIONS329 || [], window.QUESTIONS330 || [], window.QUESTIONS331 || [], window.QUESTIONS332 || [], window.QUESTIONS333 || [], window.QUESTIONS334 || [], window.QUESTIONS335 || [], window.QUESTIONS336 || [], window.QUESTIONS337 || [], window.QUESTIONS338 || [], window.QUESTIONS339 || [], window.QUESTIONS340 || [], window.QUESTIONS341 || [], window.QUESTIONS342 || [], window.QUESTIONS343 || [], window.QUESTIONS344 || [], window.QUESTIONS345 || [], window.QUESTIONS346 || [], window.QUESTIONS347 || [], window.QUESTIONS348 || [], window.QUESTIONS349 || [], window.QUESTIONS350 || [], window.QUESTIONS351 || [], window.QUESTIONS352 || [], window.QUESTIONS353 || [], window.QUESTIONS354 || [], window.QUESTIONS355 || [], window.QUESTIONS356 || [] , window.QUESTIONS357 || [] , window.QUESTIONS358 || [] , window.QUESTIONS359 || [] , window.QUESTIONS360 || [] , window.QUESTIONS361 || [] , window.QUESTIONS362 || [] , window.QUESTIONS363 || [], window.QUESTIONS364 || [], window.QUESTIONS365 || [], window.QUESTIONS366 || [], window.QUESTIONS367 || [], window.QUESTIONS368 || [], window.QUESTIONS369 || [], window.QUESTIONS370 || [], window.QUESTIONS371 || [], window.QUESTIONS372 || [], window.QUESTIONS373 || [], window.QUESTIONS374 || [], window.QUESTIONS375 || [], window.QUESTIONS376 || [], window.QUESTIONS377 || [], window.QUESTIONS378 || [], window.QUESTIONS379 || [], window.QUESTIONS380 || [], window.QUESTIONS381 || [], window.QUESTIONS382 || [], window.QUESTIONS383 || [], window.QUESTIONS384 || [], window.QUESTIONS385 || [], window.QUESTIONS386 || [], window.QUESTIONS387 || [], window.QUESTIONS388 || [], window.QUESTIONS389 || [], window.QUESTIONS390 || [], window.QUESTIONS391 || [], window.QUESTIONS392 || [], window.QUESTIONS393 || [], window.QUESTIONS394 || [], window.QUESTIONS395 || [], window.QUESTIONS396 || [], window.QUESTIONS397 || [], window.QUESTIONS398 || [], window.QUESTIONS399 || [], window.QUESTIONS400 || [], window.QUESTIONS401 || [], window.QUESTIONS402 || [], window.QUESTIONS403 || [], window.QUESTIONS404 || [], window.QUESTIONS405 || [], window.QUESTIONS406 || [], window.QUESTIONS407 || [], window.QUESTIONS408 || [], window.QUESTIONS409 || [], window.QUESTIONS410 || [], window.QUESTIONS411 || [], window.QUESTIONS412 || [], window.QUESTIONS413 || [], window.QUESTIONS414 || [], window.QUESTIONS415 || [], window.QUESTIONS416 || [], window.QUESTIONS417 || [], window.QUESTIONS418 || [], window.QUESTIONS419 || [], window.QUESTIONS420 || [], window.QUESTIONS421 || [], window.QUESTIONS422 || [], window.QUESTIONS423 || [], window.QUESTIONS424 || [], window.QUESTIONS425 || [], window.QUESTIONS426 || [], window.QUESTIONS427 || [], window.QUESTIONS428 || [], window.QUESTIONS429 || [], window.QUESTIONS430 || [], window.QUESTIONS431 || [], window.QUESTIONS432 || [], window.QUESTIONS433 || [], window.QUESTIONS434 || [], window.QUESTIONS435 || [], window.QUESTIONS436 || [], window.QUESTIONS437 || [], window.QUESTIONS438 || [], window.QUESTIONS439 || [], window.QUESTIONS440 || [], window.QUESTIONS441 || [], window.QUESTIONS442 || [], window.QUESTIONS443 || [], window.QUESTIONS444 || [], window.QUESTIONS445 || [], window.QUESTIONS446 || [], window.QUESTIONS447 || [], window.QUESTIONS448 || [], window.QUESTIONS449 || [], window.QUESTIONS450 || [], window.QUESTIONS451 || [], window.QUESTIONS452 || [], window.QUESTIONS453 || [], window.QUESTIONS454 || [], window.QUESTIONS455 || [], window.QUESTIONS456 || [], window.QUESTIONS457 || [], window.QUESTIONS458 || [], window.QUESTIONS459 || [], window.QUESTIONS460 || [], window.QUESTIONS461 || [], window.QUESTIONS462 || [], window.QUESTIONS463 || [], window.QUESTIONS464 || [], window.QUESTIONS465 || [], window.QUESTIONS466 || [], window.QUESTIONS467 || [], window.QUESTIONS468 || [], window.QUESTIONS469 || [], window.QUESTIONS470 || [], window.QUESTIONS471 || [], window.QUESTIONS472 || [], window.QUESTIONS473 || [], window.QUESTIONS474 || [], window.QUESTIONS475 || [], window.QUESTIONS476 || [], window.QUESTIONS477 || [], window.QUESTIONS478 || [], window.QUESTIONS479 || [], window.QUESTIONS480 || [], window.QUESTIONS481 || [], window.QUESTIONS482 || [], window.QUESTIONS483 || [], window.QUESTIONS484 || [], window.QUESTIONS485 || [], window.QUESTIONS486 || [], window.QUESTIONS487 || [], window.QUESTIONS488 || [], window.QUESTIONS489 || [], window.QUESTIONS490 || [], window.QUESTIONS491 || [], window.QUESTIONS492 || [], window.QUESTIONS493 || [], window.QUESTIONS494 || [], window.QUESTIONS495 || [], window.QUESTIONS496 || [], window.QUESTIONS497 || [], window.QUESTIONS498 || [], window.QUESTIONS499 || [], window.QUESTIONS500 || [], window.QUESTIONS501 || [], window.QUESTIONS502 || [], window.QUESTIONS503 || [], window.QUESTIONS504 || [], window.QUESTIONS505 || [], window.QUESTIONS506 || [], window.QUESTIONS507 || [], window.QUESTIONS508 || [], window.QUESTIONS509 || [], window.QUESTIONS510 || [], window.QUESTIONS511 || [], window.QUESTIONS512 || [], window.QUESTIONS513 || [], window.QUESTIONS514 || [], window.QUESTIONS515 || [], window.QUESTIONS516 || [], window.QUESTIONS517 || [], window.QUESTIONS518 || [], window.QUESTIONS519 || [], window.QUESTIONS520 || [], window.QUESTIONS521 || [], window.QUESTIONS522 || [], window.QUESTIONS523 || [], window.QUESTIONS524 || [], window.QUESTIONS525 || [], window.QUESTIONS526 || [], window.QUESTIONS527 || [], window.QUESTIONS528 || [], window.QUESTIONS529 || [], window.QUESTIONS530 || [], window.QUESTIONS531 || [], window.QUESTIONS532 || [], window.QUESTIONS533 || [], window.QUESTIONS534 || [], window.QUESTIONS535 || [], window.QUESTIONS536 || [], window.QUESTIONS537 || [], window.QUESTIONS538 || [], window.QUESTIONS539 || [], window.QUESTIONS540 || [], window.QUESTIONS541 || [], window.QUESTIONS542 || [], window.QUESTIONS543 || [], window.QUESTIONS544 || [], window.QUESTIONS545 || [], window.QUESTIONS546 || [], window.QUESTIONS547 || [], window.QUESTIONS548 || [], window.QUESTIONS549 || [], window.QUESTIONS550 || [], window.QUESTIONS551 || [], window.QUESTIONS552 || [], window.QUESTIONS553 || [], window.QUESTIONS554 || [], window.QUESTIONS555 || [], window.QUESTIONS556 || [], window.QUESTIONS557 || [], window.QUESTIONS558 || [], window.QUESTIONS559 || [], window.QUESTIONS560 || [], window.QUESTIONS561 || [], window.QUESTIONS562 || [], window.QUESTIONS563 || [], window.QUESTIONS564 || [], window.QUESTIONS565 || [], window.QUESTIONS566 || [], window.QUESTIONS567 || [], window.QUESTIONS568 || [], window.QUESTIONS569 || [], window.QUESTIONS570 || [], window.QUESTIONS571 || [], window.QUESTIONS572 || [], window.QUESTIONS573 || [], window.QUESTIONS574 || [], window.QUESTIONS575 || [], window.QUESTIONS576 || [], window.QUESTIONS577 || [], window.QUESTIONS578 || [], window.QUESTIONS579 || [], window.QUESTIONS580 || [], window.QUESTIONS581 || [], window.QUESTIONS582 || [], window.QUESTIONS583 || [], window.QUESTIONS584 || [], window.QUESTIONS585 || [], window.QUESTIONS586 || [], window.QUESTIONS587 || [], window.QUESTIONS588 || [], window.QUESTIONS589 || [], window.QUESTIONS590 || [], window.QUESTIONS591 || []);
const _VERD = window.VERDICTS || {};
const BANK = (function(){ const _s = new Set(), _o = []; BANK_ALL.forEach(q => { const v = _VERD[q.id]; if ((v && v.v === "ko") || q.status === "borrador" || q.gen === true || _s.has(q.id)) return; _s.add(q.id); _o.push(q); }); return _o; })(); /* dedupe por id (un lote podía estar en dos bancos: pe001-016) · solo preguntas curadas: los borradores del generador esperan validación */
window.__bancoCurado = BANK.length; /* cifra REAL, la usan las pantallas de acceso y el marketing */
BANK.forEach(q => { if (q.x) q.x = String(q.x).replace(/^Respuesta:\s*[a-dA-D][.)]\s*/, "").replace(/^Literal:\s*/, ""); }); /* prefijos redundantes fuera */
const byId = {}; BANK.forEach(q => byId[q.id] = q);
/* v417 · TU MEMORIA POR CURSO: fallos/SRS/vistas/blancos/estrellas se
   guardan con clave "curso:id". Antes la clave era solo el id y los
   contadores compartidos mezclaban cursos al cambiar. Lo guardado por
   versiones anteriores (solo id) se migra al curso de esa pregunta;
   nada se borra: cada curso conserva su memoria por separado. */
function memClave(q) { return q.c + ":" + q.id; }
function memVal(map, q) {
  if (!map || !q) return undefined;
  const k = memClave(q);
  if (map[k] !== undefined) return map[k];
  return (byId[q.id] && byId[q.id].c === q.c) ? map[q.id] : undefined;
}
function migraMemoria(st) {
  if (!st || typeof st !== "object") return st;
  ["fails", "srs", "seen", "blanks", "stars"].forEach(campo => {
    const map = st[campo];
    if (!map || typeof map !== "object" || Array.isArray(map)) { st[campo] = {}; return; }
    Object.keys(map).forEach(k => {
      if (k.indexOf(":") >= 0) return; /* ya es curso:id */
      const q = byId[k];
      if (!q) return; /* id ya no está en el banco: se conserva, no cuenta en ningún curso */
      const nk = memClave(q);
      if (map[nk] === undefined) map[nk] = map[k];
      else if (campo === "fails") map[nk] = Math.max(map[nk] || 0, map[k] || 0);
      delete map[k];
    });
  });
  return st;
}
migraMemoria(state);
function fallosVivos(course) { return bank(course).filter(q => (memVal(state.fails, q) || 0) > 0); }
function srsDeCurso(course) { return bank(course).filter(q => memVal(state.srs, q)); }
/* Cambiar de curso cierra las sesiones en curso del anterior: si no,
   un test/SRS/juego empezado en Cabo seguía vivo en Cabo 1º y sus
   fallos e historial se apuntaban mezclados. */
/* v420: cerrar TODAS las sesiones en memoria (test/resultados/juegos con
   temporizadores) al salir, cambiar de dueño o de curso: nadie hereda
   el test ni el XP a medias de otro. */
function cierraSesionesJuego() {
  try { stopTimer(); } catch (e) {}
  try { if (S && S.autoT) clearTimeout(S.autoT); } catch (e) {}
  S = null; lastResult = null; SR = null; FC = null; MFS = null; D = null; M = null; R = null;
  if (window.__torreReset) window.__torreReset();
  if (window.__trivialReset) window.__trivialReset();
  try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
}
function cambiaCurso(c) {
  if (!["cabo", "cabo1", "perm"].includes(c) || c === state.course) return false;
  cierraSesionesJuego(); /* incluye stopTimer: nada de reloj doble */
  state.course = c;
  save();
  /* central: todo selector (seguimiento/esquemas/perfil/home) avisa a la cuenta */
  if (window.estaDentro && window.estaDentro() && window.setCursoCuenta) window.setCursoCuenta(c);
  return true;
}
function formatoExamen(curso) {
  const c = COURSES[curso || state.course];
  if (!c) return "";
  return c.exam.questions + (c.exam.reserve ? "+" + c.exam.reserve : "") + " preguntas · " + c.exam.minutes + " min";
}

/* Baraja las opciones de cada pregunta UNA vez por carga de la app: así la correcta
   no cae siempre en la misma posición (los bancos antiguos la ponían en "A" el 40%
   de las veces). Todas las vistas (test, simulacro, duelo, tarjetas, revisión) leen
   los mismos objetos, por lo que pregunta servida, corrección y revisión coinciden. */
(function () {
  for (const q of BANK) {
    if (!Array.isArray(q.o) || q.o.length !== 4 || typeof q.a !== "number") continue;
    const idx = shuffle([0, 1, 2, 3]);
    q.o = idx.map(i => q.o[i]);
    q.a = idx.indexOf(q.a);
  }
})();
function bank(course) { return BANK.filter(q => q.c === course); }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function diffLabel(d) { return d === "F" ? "Fácil" : d === "M" ? "Media" : "Difícil"; }

/* ---- sesión de test ---- */
let S = null; // {cfg, list, idx, ans:{}, flagged:{}, study, timerOn, remaining, timerId, locked:{}}
let lastResult = null;

/* v423: la prueba es POR CURSO (10 en Cabo no agota Cabo 1º/Permanencia:
   el contador global hacía que funcionara la primera vez y ya no en ningún
   curso). El contador global antiguo no se migra: cada curso parte fresco. */
function puertaHoy() { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0"); }
function puertaUsadas(curso) { const v = store.get("puertaUsadas_" + (curso || state.course), 0); if (typeof v === "number") return 0; /* v423: contador viejo sin día no bloquea */ return v && v.d === puertaHoy() ? (v.n || 0) : 0; } /* prueba por curso Y día: mañana, 10 frescas */
function puertaQuedan(curso) { return Math.max(0, (window.PUERTA_LIMITE || 10) - puertaUsadas(curso)); }
/* v430: clases de muestra del invitado = las 3 primeras de cada curso
   (las mismas que ya anunciaba la tarjeta de muestra en Temario). */
function muestraClaves(curso) {
  const claves = Object.keys(window.CLASES_TUTOR || {});
  if (curso) return claves.filter(k => k.split(":")[0] === curso).slice(0, 3);
  return ["cabo", "cabo1", "perm"].flatMap(c => muestraClaves(c));
}
function esClaseMuestra(clave) { return muestraClaves().indexOf(clave) >= 0; }
function esInvitadoPuerta() {
  if (!window.PUERTA_SUAVE || dentroVisible()) return false;
  const est = window.cloudSesionEstado ? window.cloudSesionEstado() : "invitado";
  return est === "invitado"; /* comprobando/sin-conexión: no castigar como invitado */
}
function startTest(cfg) {
  /* v423: con la sesión aún comprobándose (recarga/despliegue) se espera a
     /api/me antes de decidir: antes un registrado caía como invitado y el
     test se truncaba o iba a la puerta a la segunda vez. */
  if (window.PUERTA_SUAVE && window.cloudSesionPendiente && window.cloudSesionPendiente() && !dentroVisible() && window.cloudSesionLista) {
    window.cloudSesionLista().then(() => startTest(cfg)); return;
  }
  /* v430: el invitado solo hace la prueba de 10 vía «Empezar ya»
     (cfg.pruebaPuerta). Cualquier otro test (tema, simulacro, chat,
     misión, lección…) pide registro, no entra truncado como antes. */
  if (esInvitadoPuerta() && !cfg.pruebaPuerta) { irA("#/puerta"); return; }
  let list, capped = false, refuerzos = 0;
  if (cfg.fixed) list = cfg.fixed.slice();
  else {
    let pool = bank(cfg.course);
    if (cfg.filter === "tema") { const alias = temasDe(cfg.course, cfg.topic); pool = pool.filter(q => alias.indexOf(q.t) >= 0); }
    if (cfg.filter === "temas") pool = pool.filter(q => (cfg.topics || []).indexOf(q.t) >= 0);
    if (cfg.filter === "bloque") pool = pool.filter(q => q.b === cfg.block);
    if (cfg.filter === "ids") { const ids = cfg.ids || []; pool = pool.filter(q => ids.indexOf(q.id) >= 0); }
    if (cfg.filter === "fallos") pool = pool.filter(q => (memVal(state.fails, q) || 0) > 0);
    if (cfg.filter === "blancos") pool = pool.filter(q => memVal(state.blanks, q) === 1);
    if (cfg.filter === "nuevos") pool = pool.filter(q => !memVal(state.seen, q));
    if (cfg.diff) pool = pool.filter(q => q.d === cfg.diff);
    pool = shuffle(pool);
    let n = cfg.n || pool.length;
    if (n > pool.length) { n = pool.length; capped = true; }
    list = pool.slice(0, n);
    /* BUCLE DE MEMORIA: los fallos vivos vuelven a salir hasta que se dominan */
    if (cfg.mode === "study" && (cfg.filter === "all" || cfg.filter === "tema" || cfg.filter === "bloque") && n >= 6) {
      const k = Math.min(3, Math.ceil(n * 0.3));
      const enLista = id => list.some(q => q.id === id);
      const falladas = pool.filter(q => (memVal(state.fails, q) || 0) > 0 && !enLista(q.id))
        .sort((a, b) => (memVal(state.fails, b) || 0) - (memVal(state.fails, a) || 0)).slice(0, k);
      if (falladas.length) {
        list = shuffle(list.filter(q => falladas.indexOf(q) < 0).concat(falladas)).slice(0, n);
        refuerzos = list.filter(q => falladas.indexOf(q) >= 0).length;
      }
    }
  }
  if (!list.length) { toast("No hay preguntas disponibles para ese filtro"); return; }
  /* v421: la prueba se cuenta al RESPONDER, no al abrir (abandonar no quema
     las 10 y el botón no promete lo que ya no queda). Sin quedan: puerta. */
  if (esInvitadoPuerta()) { list = list.slice(0, puertaQuedan(cfg.course)); if (!list.length) { irA("#/puerta"); return; } }
  S = { cfg, list, puerta: esInvitadoPuerta(), idx: 0, ans: {}, flagged: {}, locked: {}, study: cfg.mode === "study", check: cfg.mode !== "study" && !cfg.simulacro && !cfg.perQ && state.opts.inmediata !== false, remaining: cfg.minutes ? cfg.minutes * 60 : null, timerId: null, capped };
  list.forEach(q => S.ans[q.id] = null);
  if (refuerzos) S.reinforced = refuerzos; /* v427: sin toast que tape la 1ª pregunta; aviso inline en vTest */
  irA("#/test"); /* v423: mismo hash también repinta (segunda vez no muerta) */
}
window.galonStart = cfg => startTest(cfg);
function stopTimer() { if (S && S.timerId) { clearInterval(S.timerId); S.timerId = null; } if (S && S.perQId) { clearInterval(S.perQId); S.perQId = null; } }
function fmtTime(s) { s = Math.max(0, s); const m = Math.floor(s / 60), r = s % 60; return (m < 10 ? "0" : "") + m + ":" + (r < 10 ? "0" : "") + r; }

/* ================= VISTAS ================= */
const view = () => $("#view");
function irA(h){ if(location.hash===h) render(); else location.hash=h; }
function noLista(nombre){ view().innerHTML='<div class="view-head"><a class="back" href="#/mas">←</a><h1>'+esc(nombre)+'</h1></div><div class="card"><h3>🚧 Aún no está lista</h3><p>Esta función todavía no está disponible. No es fallo tuyo: vuelve a Más y sigue con el resto, que sí funciona.</p><a class="btn btn-green" href="#/mas">Volver a Más</a></div>'; }

const CURSO_ICO = { cabo: "🪖", cabo1: "⭐", perm: "🎯" };
function courseCards() {
  const c = COURSES[state.course];
  return '<button class="course-pill" data-cursos="1">' + (CURSO_ICO[state.course] || "🎓") + " " + esc(c.name) + ' <span style="opacity:.55">▾</span></button>';
}
function bindCourses(alEntrar) {
  $$("[data-cursos]").forEach(b => b.onclick = () => abrirCursos(false));
  $$("[data-course]").forEach(b => b.onclick = () => {
    /* v334 QA: cambiar de curso como invitado no exige cuenta. */
    cambiaCurso(b.getAttribute("data-course")); /* central: avisa a la cuenta si hay sesión */
    const sh = $("#sheetBg"); if (sh) sh.remove();
    if (alEntrar) { location.hash = "#/entrenar"; toast("Curso: " + COURSES[state.course].name); }
    else { render(); toast("Curso: " + COURSES[state.course].name); }
  });
}
/* hoja inferior "¿Qué preparas hoy?": tiles en vertical (FIN de la ruleta deslizable) · con alEntrar, tocas tu curso y entras directo a Entrenar */
function abrirCursos(alEntrar) {
  if (alEntrar && state.opts && state.opts.recordarCurso) { location.hash = "#/entrenar"; toast("🎓 Curso recordado: " + (COURSES[state.course].name || COURSES[state.course].nombre) + " · para cambiarlo, toca tu usuario arriba"); return; }
  const old = $("#sheetBg"); if (old) old.remove();
  const ses = id => state.history.filter(h => h.course === id).length;
  const cards = Object.values(COURSES).map(c => {
    const n = bank(c.id).length;
    const yo = state.course === c.id;
    const go = alEntrar ? (yo ? "✔ ES TU CURSO · TOCA PARA ENTRAR →" : "ELEGIR Y ENTRAR →") : (yo ? "✔ ES TU CURSO" : "ELEGIR →");
    return '<button class="cslide' + (yo ? " on" : "") + '" data-course="' + c.id + '" style="flex:0 0 auto;max-width:none;width:auto;min-height:0;padding:14px 14px 12px">' +
      '<span class="big">' + (CURSO_ICO[c.id] || "🎓") + '</span><b>' + esc(c.name) + '</b>' +
      '<span class="sub">' + esc(c.tagline) + '</span>' +
      '<span class="meta">' + n + ' preguntas verificadas' + (dentroVisible() ? ' · ' + ses(c.id) + ' sesiones tuyas' : '') + '</span>' +
      '<span class="go">' + go + "</span></button>";
  }).join("");
  const bg = document.createElement("div");
  bg.id = "sheetBg"; bg.className = "sheet-bg";
  bg.innerHTML = '<div class="sheet"><h3>¿Qué preparas hoy?</h3>' +
    '<p class="small muted" style="padding:0 18px 8px;margin:0">' + (alEntrar ? "Toca tu curso y entras directo a Entrenar" : "Toca una tarjeta para cambiar de curso") + '</p>' +
    '<div style="display:flex;flex-direction:column;gap:10px;padding:4px 16px 8px;overflow-y:auto">' + cards + "</div>" +
    (alEntrar ? '<button id="tRec" class="btn btn-ghost btn-sm" style="margin:6px 16px 10px;width:calc(100% - 32px)">📌 Recordar mi elección · no volver a preguntar</button>' : "") +
    "</div>";
  document.body.appendChild(bg);
  bg.onclick = e => { if (e.target === bg) bg.remove(); };
  bindCourses(alEntrar);
  if (alEntrar) {
    const rec = $("#tRec");
    if (rec) {
      const pintar = () => { rec.textContent = (state.opts && state.opts.recordarCurso) ? "☑ Elección recordada · toca el cuadrito para desmarcarla" : "☐ Recordar mi elección · no volver a preguntar"; };
      pintar();
      rec.onclick = () => {
        state.opts = state.opts || {};
        if (state.opts.recordarCurso) { delete state.opts.recordarCurso; toast("Volverá a preguntarte al entrar"); }
        else { state.opts.recordarCurso = true; toast("Recordado: entras directo a " + COURSES[state.course].name); bg.remove(); location.hash = "#/entrenar"; }
        save(); pintar();
      };
    }
  }
}
/* efecto RUEDA: la carta del centro crece, las vecinas se atenúan; puntos sincronizados */
function bindCarrusel(el, dots) {
  if (!el) return;
  let raf = null;
  const paint = () => {
    raf = null;
    const centro = el.scrollLeft + el.clientWidth / 2;
    let mejor = 0, mejorD = 1e9;
    Array.from(el.children).forEach((c, j) => {
      const d = Math.abs(centro - (c.offsetLeft + c.offsetWidth / 2));
      if (d < mejorD) { mejorD = d; mejor = j; }
      const f = Math.min(1, d / (c.offsetWidth || 1));
      c.style.transform = "scale(" + (1 - f * 0.18).toFixed(3) + ")";
      c.style.opacity = (1 - f * 0.55).toFixed(3);
    });
    if (dots) Array.from(dots.children).forEach((d, j) => d.classList.toggle("on", j === mejor));
  };
  el.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(paint); }, { passive: true });
  setTimeout(paint, 60);
  setTimeout(paint, 400);
  window.addEventListener("resize", () => { if (!raf) raf = requestAnimationFrame(paint); });
}

/* ---- EMPEZAR YA (v421): sin curso guardado pregunta; con curso, directo ---- */
function cursoGuardado() {
  if (store.get("cursoElegidoLocal", 0)) return true;
  if (state.opts && state.opts.recordarCurso) return true;
  const u = window.cloudUser && window.cloudUser();
  if (u && u.cursoElegido) return true;
  return !!(state.history && state.history.length) || !!(state.seguimiento && Object.keys(state.seguimiento).length);
}
let empezarNoReabrir = false; /* v424: cerrar/elegir no reabre la hoja sola */
/* v425: primer «Empezar gratis» de la sesión saltaba las tarjetas.
   Causa: al abrir el modal la ruta se limpia a #/home y, si justo
   entonces el service worker nuevo toma el control, su recarga
   automática aterriza en #/home sin modal (al reintentar ya no hay
   actualización y salían). La intención de empezar queda pendiente
   en sessionStorage hasta cerrar/elegir: una recarga de actualización
   la reabre una vez; cerrar o elegir la borra y no reaparece sola. */
function empezarPendiente(marca) {
  try {
    if (marca === undefined) return sessionStorage.getItem("galon_empezar_pendiente") === "1";
    if (marca) sessionStorage.setItem("galon_empezar_pendiente", "1");
    else sessionStorage.removeItem("galon_empezar_pendiente");
  } catch (e) { return false; }
}
function empezarYa() {
  /* v424: «Empezar ya» SIEMPRE abre la ventana de tarjetas curso →
     test/convocatoria: invitado o registrado, con curso elegido o sin
     él, prueba agotada o no, tras recargar o cambiar de curso, y las
     dos vueltas seguidas. Antes, con curso guardado y prueba sin
     agotar, entraba directo a Entrenar y las tarjetas no aparecían. */
  /* v424: entrar por #/empezar (portada) abre el modal una vez y limpia
     la ruta: recargar o volver atrás no lo reabre pese a «no preguntar» */
  if (location.hash === "#/empezar") { empezarPendiente(true); try { history.replaceState(null, "", "#/home"); } catch (e) {} }
  const old = $("#empezarBg"); if (old) old.remove();
  const bg = document.createElement("div");
  bg.id = "empezarBg"; bg.className = "sheet-bg";
  const nombres = { cabo: "Ascenso a Cabo", cabo1: "Cabo 1º", perm: "Permanencia" };
  const paso1 = () => {
    bg.innerHTML = '<div class="sheet empezar-sheet" role="dialog" aria-modal="true" aria-labelledby="empezarTit"><h3 id="empezarTit">¿Qué vas a estudiar?</h3>' +
      '<p class="small muted" style="padding:0 18px 8px;margin:0">Elige tu curso y luego test o convocatoria. Queda guardado; podrás cambiarlo cuando quieras.</p>' +
      '<div class="empezar-lista">' + ["cabo", "cabo1", "perm"].map(id =>
        '<button type="button" class="empezar-curso" data-empezar-curso="' + id + '"><span aria-hidden="true">' + (CURSO_ICO[id] || "🎓") + '</span><span><b>' + nombres[id] + (cursoGuardado() && state.course === id ? " · tu curso" : "") + '</b><small>Simulacro: ' + formatoExamen(id) + (esInvitadoPuerta() ? (puertaQuedan(id) > 0 ? " · prueba: " + puertaQuedan(id) + " preguntas hoy" : " · prueba agotada hoy") : "") + '</small></span><span aria-hidden="true">›</span></button>').join("") +
      '</div><button type="button" class="btn btn-ghost empezar-cerrar" id="empezarCerrar">Ahora no</button></div>';
    $$("[data-empezar-curso]").forEach(b => b.onclick = () => paso2(b.getAttribute("data-empezar-curso")));
    $("#empezarCerrar").onclick = cierra;
    const f = bg.querySelector("[data-empezar-curso]"); if (f) f.focus();
  };
  const paso2 = curso => {
    cambiaCurso(curso); store.set("cursoElegidoLocal", 1); save();
    /* v424 QA: el pie «Curso:» y la vista de debajo quedaban desfasados
       (curso anterior) al elegir Cabo desde «Seguir probando» hasta
       navegar/recargar. Al instante: insignia, pie y vista al día. */
    try { paintChips(); } catch (e) {}
    toast("Curso: " + COURSES[curso].name);
    if (location.hash !== "#/test") { empezarNoReabrir = true; try { render(); } catch (e) {} empezarNoReabrir = false; } /* inicio al día (también Permanencia) sin reabrir la hoja */
    const quedan = puertaQuedan(curso);
    bg.innerHTML = '<div class="sheet empezar-sheet" role="dialog" aria-modal="true" aria-labelledby="empezarTit2"><h3 id="empezarTit2">' + nombres[curso] + ' · ¿por dónde empezamos?</h3>' +
      '<p class="small muted" style="padding:0 18px 8px;margin:0">Curso guardado. Simulacro tipo oficial: ' + formatoExamen(curso) + '.</p>' +
      '<div class="empezar-lista">' +
      '<button type="button" class="empezar-curso" id="empezarTest"><span aria-hidden="true">📝</span><span><b>Hacer un test</b><small>' + (esInvitadoPuerta() ? (quedan > 0 ? "Prueba gratuita de " + quedan + " preguntas" : "Prueba agotada: cuenta gratis para seguir") : "Test rápido de 10 preguntas") + '</small></span><span aria-hidden="true">›</span></button>' +
      '<button type="button" class="empezar-curso" id="empezarConv"><span aria-hidden="true">📢</span><span><b>Ver la convocatoria</b><small>Estado, fecha clave y siguiente paso</small></span><span aria-hidden="true">›</span></button>' +
      '</div><button type="button" class="btn btn-ghost empezar-cerrar" id="empezarCambiar">← Cambiar de curso</button></div>';
    $("#empezarTest").onclick = () => { empezarPendiente(false); bg.remove(); cambiaCurso(curso); if (esInvitadoPuerta()) startTest({ course: curso, filter: "all", n: Math.max(1, puertaQuedan(curso)), mode: "study", label: "Prueba gratuita", pruebaPuerta: true }); else startTest({ course: curso, filter: "all", n: 10, mode: "study", label: "Test rápido" }); };
    $("#empezarConv").onclick = () => { empezarPendiente(false); bg.remove(); cambiaCurso(curso); irA("#/convocatoria/" + curso); }; /* exacto el curso marcado, las dos veces */
    $("#empezarCambiar").onclick = paso1;
    const f = $("#empezarTest"); if (f) f.focus();
  };
  const cierra = () => {
    empezarPendiente(false);
    bg.remove();
    /* v424: la hoja no reaparece sola al recargar/volver (no preguntar):
       se sale de #/empezar a Inicio ya refrescado con el curso elegido */
    if (location.hash === "#/empezar") { empezarNoReabrir = true; location.hash = "#/home"; setTimeout(() => { empezarNoReabrir = false; }, 400); }
    else { try { render(); } catch (e) {} }
  };
  bg.onclick = e => { if (e.target === bg) cierra(); };
  bg.onkeydown = e => { if (e.key === "Escape") cierra(); };
  document.body.appendChild(bg);
  paso1();
}
window.empezarYa = empezarYa;

/* ---- INICIO ---- */
function vHome() {
  const c = COURSES[state.course];
  if (!dentroVisible()) { /* invitado: genérico, sin datos personales */
    const cvG = (window.GALON_CONVOS && window.GALON_CONVOS.cursos || []).find(x => x.id === state.course);
    const quedanG = puertaQuedan();
    view().innerHTML =
      '<div class="view-head"><h1>🪖 ¡A sus órdenes, Recluta!</h1></div>' +
      '<div class="card" style="margin-bottom:12px;border-left:5px solid var(--gold)"><b>Prueba MICABO gratis</b><p class="small muted" style="margin:4px 0 10px">Portada, convocatorias, clases de muestra y la prueba de 10 preguntas de «Empezar ya». Apoya siempre abierto. Gratis · Registro en 1 minuto para guardar tu progreso.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-gold" id="goEmpezarYa">▶ Empezar ya</button>' + (quedanG > 0 ? '<button class="btn btn-green" id="goPrueba10">Seguir probando (' + quedanG + ' preguntas)</button>' : '<span class="small muted">Prueba agotada: crea tu cuenta gratis para seguir.</span>') + '<a class="btn btn-ghost" href="#/temario">Clases de muestra</a><a class="btn btn-ghost" href="#/convocatoria">Convocatorias</a><a class="btn btn-ghost" href="#/apoya">☕ Apoya</a><a class="btn btn-gold" href="#/cuenta">Crear cuenta gratis</a></div></div>' +
      (cvG ? '<a class="card" href="#/convocatoria" style="display:block;margin:0 0 12px;text-decoration:none;color:inherit;border-left:5px solid var(--gold)"><b>📢 Convocatoria · ' + esc(cvG.nombre) + '</b><p class="small muted" style="margin:4px 0">' + esc(cvG.badge) + ' · ' + esc(cvG.resumen) + '</p><b>Ver mi convocatoria →</b></a>' : "") +
      courseCards() +
      '<div class="card" style="margin-bottom:12px"><span class="badge badge-gold">Examen ' + esc(c.badge) + '</span><h3>' + esc(c.tagline) + '</h3><p>Simulacro tipo oficial: <b>' + formatoExamen(state.course) + '</b> · ' + esc(c.exam.formula) + ' · Nota máxima ' + c.exam.max + ' · Corte: ' + esc(c.cutoff) + '</p><button class="btn btn-green btn-block" id="goStudy">Empezar a entrenar →</button></div>' +
      '<div class="card" style="margin-bottom:12px"><div class="topic-row"><span>📚 <b>' + BANK.length.toLocaleString("es-ES") + ' preguntas auditadas</b> · 3 cursos · exámenes tipo oficial · duelos 1vs1<span class="small muted"><br>el banco crece cada semana — y sigue sin costar un euro</span></span></div></div>';
    bindCourses();
    $$("#view a[href^='#/']").forEach(a=>a.onclick=e=>{e.preventDefault();irA(a.getAttribute("href"));});
    const gsG = $("#goStudy"); if (gsG) gsG.onclick = empezarYa; /* v430: invitado no entra a Entrenar; la prueba es Empezar ya */
    const ge = $("#goEmpezarYa"); if (ge) ge.onclick = empezarYa;
    const gp = $("#goPrueba10"); if (gp) gp.onclick = () => startTest({ course: state.course, filter: "all", n: quedanG, mode: "study", label: "Prueba gratuita · " + quedanG + " preguntas", pruebaPuerta: true });
    return;
  }
  const hist = state.history.filter(h => h.course === state.course).slice(-5);
  const acc = hist.length ? Math.round(hist.reduce((s, h) => s + h.acc, 0) / hist.length) : null;
  const fails = fallosVivos(state.course).length;
  const weak = weakTopics(state.course).slice(0, 3);
  view().innerHTML =
    '<div class="view-head"><h1>' + esc((juegosState().avatar || "🪖")) + " ¡A sus órdenes, " + esc(state.name) + '!</h1></div>' +
    (function () { const nv = nivelInfo(); const j = juegosState(); return '<div class="card" style="margin-bottom:12px"><div class="topic-row"><span>⭐ <b>Nivel ' + nv.n + " · " + esc(nv.nombre) + '</b></span><span class="badge">' + state.xp + ' XP</span></div>' +
      '<div class="t-progress" style="margin:8px 0 4px"><i style="width:' + nv.pct + '%"></i></div>' +
      '<p class="small muted" style="margin:0">' + (nv.siguiente ? "Te faltan " + nv.faltan + " XP para «" + esc(nv.siguiente) + "»" : "Nivel máximo: honor de MICABO") +
      (j.protectores ? " · 🛡️ Protectores de racha: " + j.protectores : "") + '</p></div>'; })() +
    misionesHtml() +
    '<div id="newsTick" class="news-tick" role="marquee"></div>' +
    (function () { const cv = (window.GALON_CONVOS && window.GALON_CONVOS.cursos || []).find(x => x.id === state.course); return cv ? '<a class="card" href="#/convocatoria" style="display:block;margin:0 0 12px;text-decoration:none;color:inherit;border-left:5px solid var(--gold)"><b>📢 Convocatoria · ' + esc(cv.nombre) + '</b><p class="small muted" style="margin:4px 0">' + esc(cv.badge) + ' · ' + esc(cv.resumen) + '</p><b>Ver mi convocatoria →</b></a>' : ""; })() +
    '<div id="onlineChip" class="small" style="margin:-4px 0 10px">🟢 conectando…</div>' +
    courseCards() +
    '<div class="kpi-row">' +
      '<div class="kpi"><b>' + state.streak + '🔥</b><span>Racha</span></div>' +
      '<div class="kpi"><b>' + state.xp + '</b><span>XP total</span></div>' +
      '<div class="kpi"><b>' + (acc == null ? "—" : acc + "%") + '</b><span>Precisión</span></div>' +
      '<div class="kpi"><b>' + fails + '</b><span>Fallos vivos</span></div>' +
    '</div>' +
    '<div class="card" style="margin-bottom:12px"><span class="badge badge-gold">Examen ' + esc(c.badge) + '</span>' +
      '<h3>' + esc(c.tagline) + '</h3><p>' + esc(c.exam.formula) + ' · Nota máxima ' + c.exam.max + ' · Corte: ' + esc(c.cutoff) + '</p>' +
      '<button class="btn btn-gold btn-block" id="goEmpezarYa" style="margin-bottom:8px">▶ Empezar ya</button><button class="btn btn-green btn-block" id="goStudy">Empezar a entrenar →</button></div>' +
    '<div class="card" style="margin-bottom:12px"><div class="topic-row"><span>📚 <b>' + BANK.length.toLocaleString("es-ES") + ' preguntas auditadas</b> · 3 cursos · exámenes tipo oficial · duelos 1vs1<span class="small muted"><br>el banco crece cada semana — y sigue sin costar un euro</span></span></div></div>' +
    '<div class="card" style="margin-bottom:12px"><div class="topic-row"><span>🎯 <b>Reto diario</b> · 10 preguntas · +50 XP<br><span class="small muted">' + (retoHecho(state.course) ? "Completado hoy ✔ · vuelve mañana para mantener la racha" : "Disponible ahora: se recalcula cada día") + '</span></span><a class="btn btn-gold btn-sm" href="#/diario">' + (retoHecho(state.course) ? "Hecho ✔" : "Jugar") + '</a></div></div>' +
    '<div class="card" style="margin-bottom:12px"><h3 style="margin:0 0 8px">🎮 Duelos y juegos</h3><div class="juegos-chips">' +
      [["#/trivial","🎡 Trivial"],["#/torre","🗼 Torre"],["#/duelo","⚔️ Duelo"],["#/maraton","🏃 Maratón"],["#/relevo","🛡️ Relevo"],["#/cards","🃏 Flashcards"]].map(j => '<a class="jchip" href="' + j[0] + '">' + j[1] + '</a>').join("") +
    '</div></div>' +
    '<div class="grid2">' +
      '<div class="card"><h3>🎯 Repaso inteligente</h3><p>' + (fails ? "Tienes <b>" + fails + "</b> preguntas falladas en este curso. Límpialas y sube nota." : "Sin fallos pendientes en este curso. ¡A por el simulacro!") + '</p><a class="btn btn-ghost btn-sm" href="#/fallos">Repasar fallos</a></div>' +
      '<div class="card"><h3>⚠️ Tus puntos débiles</h3><p>' + (weak.length ? weak.map(w => "· " + esc(w.t) + " (" + w.acc + "%)").join("<br>") : "Haz tu primer test y te diremos dónde fallas.") + '</p><a class="btn btn-ghost btn-sm" href="#/stats">Ver estadísticas</a></div>' +
    '</div>';
  bindCourses();
  $$("#view a[href^='#/']").forEach(a=>a.onclick=e=>{e.preventDefault();irA(a.getAttribute("href"));});
  const gs = $("#goStudy"); if (gs) gs.onclick = () => abrirCursos(true);
  const ge2 = $("#goEmpezarYa"); if (ge2) ge2.onclick = empezarYa; /* v424: tarjetas también registrado */
  /* Novedades rotativas: convocatorias + noticias de la app (pasan solas, se tocan y entran) */
  const cvN = (window.GALON_CONVOS && window.GALON_CONVOS.cursos || []).find(x => x.id === state.course);
  const TICKS = [];
  TICKS.push({ i: "🎡", h: "#/trivial", t: "<b>NUEVO · Trivial de la Tropa</b>: ruleta de 6 quesitos, solo o por código" });
  TICKS.push({ i: "📚", h: "#/biblio", t: "<b>Biblioteca</b>: 17 cuadernos PDF gratis, uno por tema" });
  TICKS.push({ i: "📖", h: "#/temario", t: "<b>Temario por bloques</b>: leer, dossier imprimible y test de cada bloque" });
  TICKS.push({ i: "⚔️", h: "#/duelo", t: "<b>Duelos 1vs1</b>: reta a un compañero con código de WhatsApp" });
  TICKS.push({ i: "📜", h: "#/exams", t: "<b>Exámenes tipo oficial</b> para practicar como el día real" });
  TICKS.push({ i: "☕", h: "#/apoya", t: "<b>Meta de la tropa</b>: el dominio del año, entre todos" });
  const nt = $("#newsTick");
  if (nt && TICKS.length) {
    let ti = 0;
    const ntPaint = () => {
      const it = TICKS[ti % TICKS.length];
      const on = window.GALON_ONLINE ? window.GALON_ONLINE.total : 0;
      nt.innerHTML = '<a href="' + esc(it.h) + '" data-h="' + esc(it.h) + '"><span class="nt-i">' + it.i + '</span><span class="nt-t">' + it.t + '</span></a>' + (on ? '<span class="nt-o">🟢 ' + on + " en línea</span>" : "");
      const na = nt.querySelector("a"); if (na) na.onclick = () => { if (location.hash === it.h) render(); else location.hash = it.h; };
      nt.classList.remove("in"); void nt.offsetWidth; nt.classList.add("in");
      ti++;
    };
    ntPaint();
    const ntT = setInterval(() => { if (!document.body.contains(nt)) { clearInterval(ntT); return; } ntPaint(); }, 4500);
  }
}
function weakTopics(course) {
  const per = {};
  state.history.forEach(h => { if (h.course !== course || !h.byTopic) return; Object.keys(h.byTopic).forEach(t => { per[t] = per[t] || { ok: 0, n: 0 }; per[t].ok += h.byTopic[t].ok; per[t].n += h.byTopic[t].n; }); });
  return Object.keys(per).map(t => ({ t, acc: Math.round(100 * per[t].ok / per[t].n) })).filter(x => x.acc < 80).sort((a, b) => a.acc - b.acc);
}

/* ---- ENTRENAR · dos niveles: APARTADOS → MODOS -------------------------
   v284: antes salían los 18 botones de golpe y agobiaba. Ahora la pantalla
   muestra solo los apartados (6 o 7 filas grandes) y, al pinchar uno, se abre
   lo que hay dentro. Cada modo conserva exactamente su comportamiento. */
function trainDefs() {
  const c = COURSES[state.course];
  const n = bank(state.course).length;
  const fails = dentroVisible() ? fallosVivos(state.course).length : 0; /* invitado: sin fallos/XP personales */
  const simN = Math.min(c.exam.questions, n);
  const invitado = esInvitadoPuerta();
  const ir = h => () => { location.hash = h; };

  const secciones = [
    {
      k: "examen", ico: "🎖️", t: "Simulacro y examen",
      sub: "Ponte a prueba como el día real",
      modos: [
        { ico: "🎖️", t: "Simulacro tipo oficial", sub: formatoExamen(state.course) + (invitado ? " · con cuenta gratis" : ""), hero: true, go: invitado ? "VER FORMATO ▶" : "EMPEZAR ▶",
          act: invitado ? ir("#/puerta") : () => startTest({ course: state.course, filter: "all", n: c.exam.questions, mode: "exam", minutes: c.exam.minutes, label: "Simulacro tipo oficial", simulacro: true }) },
        { ico: "⏱️", t: "Modo examen", sub: "25 preguntas a ciegas" + (invitado ? " · con cuenta gratis" : ""),
          act: invitado ? ir("#/puerta") : () => startTest({ course: state.course, filter: "all", n: 25, mode: "exam", minutes: 30, label: "Modo examen" }) },
        { ico: "📜", t: "Exámenes tipo oficial", sub: formatoExamen(state.course) + " · formato, tiempo y corrección", act: invitado ? ir("#/puerta") : ir("#/exams") }
      ]
    },
    state.course === "cabo1" ? {
      k: "distancia", ico: "🇬🇧", t: "Fase a distancia",
      sub: "Inglés y técnicas de mando",
      modos: [
        { ico: "🇬🇧", t: "Inglés (ME7-029)", sub: bank("cabo1").filter(q => q.t === "Inglés").length + " preguntas · solo esta escala", hero: true, go: "EMPEZAR ▶",
          act: () => startTest({ course: "cabo1", filter: "tema", topic: "Inglés", n: 999, mode: "study", label: "Inglés · ME7-029" }) },
        { ico: "🗣️", t: "Técnicas de mando", sub: "bloque B2",
          act: () => startTest({ course: "cabo1", filter: "tema", topic: "Técnicas de mando", n: 999, mode: "study", label: "Técnicas de mando" }) }
      ]
    } : null,
    {
      k: "rapido", ico: "⚡", t: "Ronda rápida",
      sub: "Un momento libre, diez preguntas",
      modos: [
        { ico: "⚡", t: "Test rápido", sub: "10 preguntas al instante",
          act: () => startTest({ course: state.course, filter: "all", n: 10, mode: "study", label: "Test rápido" }) },
        { ico: "🎯", t: "Reto diario", sub: "10 preguntas · +50 XP", act: ir("#/diario") },
        { ico: "🎛️", t: "A la carta", sub: "tú eliges qué entra", act: ir("#/custom") }
      ]
    },
    {
      k: "memoria", ico: "🧠", t: "Tu memoria · " + c.badge,
      sub: "Solo fallos de este curso: lo que fallas vuelve hasta que lo dominas",
      aviso: fails > 0 ? fails : 0,
      modos: [
        { ico: "🧠", t: "Fallos" + (fails ? " (" + fails + ")" : ""), sub: fails ? "los que se te resisten" : "aún no tienes fallos",
          act: () => { if (!fails) { toast("Sin fallos: haz un test primero"); return; } startTest({ course: state.course, filter: "fallos", n: 999, mode: "study", label: "Repaso de fallos" }); } },
        { ico: "🔮", t: "Adaptativo", sub: "solo lo que te cuesta",
          act: () => {
            if (!window.GalonTutor) { toast("El tutor aún no está disponible · recarga la página (F5)"); return; }
            const ids = window.GalonTutor.adaptativo(state.course, 20);
            if (ids.length < 5) { toast("Haz tu primer test y el tutor conocerá tus debilidades"); return; }
            startTest({ course: state.course, fixed: ids, mode: "study", label: "Test adaptativo" });
          } },
        { ico: "🧬", t: "Repaso espaciado", sub: "la app decide cuándo", act: () => { SR = null; location.hash = "#/srs"; } },
        { ico: "🃏", t: "Flashcards", sub: "repaso rápido de tarjetas", act: () => { FC = null; location.hash = "#/cards"; } }
      ]
    },
    {
      k: "juegos", ico: "🎯", t: "Duelos y juegos",
      sub: "Entrenar también puede ser divertido",
      modos: [
        { ico: "🎡", t: "Trivial", sub: "la ruleta de 6 quesitos",
          act: () => { if (location.hash === "#/trivial") render(); else location.hash = "#/trivial"; } },
        { ico: "⚔️", t: "Duelo", sub: "reta a otro opositor", act: () => { D = null; location.hash = "#/duelo"; } },
        { ico: "🏃", t: "Maratón", sub: "3 vidas, preguntas infinitas", act: () => { M = null; location.hash = "#/maraton"; } },
        { ico: "🛡️", t: "El relevo de la guardia", sub: "6 puestos · seguro o dudo", act: () => { R = null; location.hash = "#/relevo"; } },
        { ico: "🗼", t: "La torre de la guardia", sub: "sube pisos sin fin · ranking semanal", act: () => { location.hash = "#/torre"; } },
        { ico: "🃏", t: "Flashcards", sub: "repaso rápido de tarjetas", act: () => { FC = null; location.hash = "#/cards"; } }
      ]
    },
    {
      k: "temario", ico: "📚", t: "Estudiar por temario",
      sub: "Tema a tema, como el programa oficial",
      modos: [
        { ico: "📖", t: "Temario", sub: "los 33 temas, uno a uno", hero: true, go: "ABRIR ▶", act: ir("#/temario") },
        { ico: "📝", t: "Test por tema", sub: "elige el tema y a por él", act: ir("#/tema") },
        { ico: "📦", t: "Test por bloque", sub: "por capítulos completos", act: ir("#/bloque") }
      ]
    },
    {
      k: "docs", ico: "📄", t: "Documentos y fechas",
      sub: "Lo oficial, a mano",
      modos: [
        { ico: "📚", t: "Biblioteca", sub: "temarios y cuadernos PDF", act: ir("#/biblio") },
        { ico: "📅", t: "Convocatoria", sub: "plazos, plazas y cortes", act: ir("#/convocatoria") }
      ]
    }
  ];
  return { secciones: secciones.filter(Boolean), n, fails };
}

function vTrain() {
  const { secciones, n } = trainDefs();
  const filas = secciones.map(s =>
    '<button class="ap" data-ap="' + s.k + '">' +
      '<span class="ap-ico">' + s.ico + '</span>' +
      '<span class="ap-tx"><b>' + esc(s.t) + '</b><span>' + esc(s.sub) + "</span></span>" +
      (s.aviso ? '<span class="ap-aviso">' + s.aviso + "</span>" : "") +
      '<span class="ap-n">' + s.modos.length + " " + (s.modos.length === 1 ? "modo" : "modos") + "</span>" +
      '<span class="ap-go" aria-hidden="true">›</span>' +
    "</button>").join("");

  const quedanT = puertaQuedan();
  const bannerPrueba = esInvitadoPuerta() ? '<div class="card" style="margin:0 0 12px;border-left:5px solid var(--gold)"><b>Prueba gratuita</b><p class="small muted" style="margin:4px 0 10px">' + (quedanT > 0 ? "Te quedan " + quedanT + " preguntas de prueba. El simulacro tipo oficial (" + formatoExamen(state.course) + ") se abre con cuenta gratis." : "Prueba agotada. El simulacro tipo oficial (" + formatoExamen(state.course) + ") se abre con cuenta gratis, registro en 1 minuto.") + '</p><div style="display:flex;gap:8px;flex-wrap:wrap">' + (quedanT > 0 ? '<button class="btn btn-green" id="goPruebaEntrenar">Seguir probando (' + quedanT + ' preguntas)</button>' : "") + '<a class="btn btn-gold" href="#/cuenta">Crear cuenta gratis</a></div></div>' : "";
  view().innerHTML =
    '<div class="view-head"><h1>Entrenar</h1><p class="small muted" style="margin:2px 0 0">' + esc(COURSES[state.course].name) + " · examen " + formatoExamen(state.course) + " · elige un apartado</p></div>" + bannerPrueba + courseCards() +
    '<div class="ap-list">' + filas + "</div>" +
    '<p class="small muted center" style="margin-top:14px">Banco auditado: ' + n + " preguntas verificadas contra la normativa vigente de este curso.</p>";

  bindCourses();
  const gpe = $("#goPruebaEntrenar"); if (gpe) gpe.onclick = () => startTest({ course: state.course, filter: "all", n: quedanT, mode: "study", label: "Prueba gratuita · " + quedanT + " preguntas" });
  $$("[data-ap]").forEach(b => b.onclick = () => location.hash = "#/entrenar/" + b.getAttribute("data-ap"));
}

function vTrainSec(k) {
  const { secciones } = trainDefs();
  const s = secciones.filter(x => x.k === k)[0];
  if (!s) { location.hash = "#/entrenar"; return; }
  const tiles = s.modos.map((m, i) => {
    if (m.hero) {
      return '<button class="tile hero" data-m="' + i + '"><span class="t-ico">' + m.ico + '</span>' +
        '<span class="t-main"><b>' + esc(m.t) + '</b><span class="t-sub">' + esc(m.sub) + "</span></span>" +
        '<span class="t-go">' + esc(m.go || "EMPEZAR ▶") + "</span></button>";
    }
    return '<button class="tile" data-m="' + i + '"><span class="t-ico">' + m.ico + "</span><b>" + esc(m.t) + "</b>" +
      '<span class="t-sub">' + esc(m.sub) + "</span></button>";
  }).join("");

  const soloHero = s.modos.length === 1 && s.modos[0].hero;
  view().innerHTML =
    '<div class="view-head"><a class="back" href="#/entrenar" aria-label="Volver a Entrenar">←</a><h1>' + s.ico + " " + esc(s.t) + "</h1>" +
      '<p class="small muted" style="margin:2px 0 0">' + esc(s.sub) + "</p></div>" +
    '<div class="' + (soloHero ? "" : "ap-grid tiles") + '">' + tiles + "</div>" +
    '<p class="small muted center" style="margin:18px 0 6px"><a href="#/entrenar">← Volver a los apartados</a></p>';

  $$("[data-m]").forEach(b => b.onclick = () => {
    const m = s.modos[parseInt(b.getAttribute("data-m"), 10)];
    if (m && typeof m.act === "function") m.act();
  });
}

function vPick(kind) {
  const c = COURSES[state.course];
  let rows = "";
  c.syllabus.forEach(bl => {
    let chips;
    if (kind === "bloque") {
      const n = bank(state.course).filter(q => q.b === bl.code).length;
      chips = '<button class="chip" data-k="b:' + bl.code + '"><b>' + esc(bl.title) + '</b><span class="small muted">' + n + ' preguntas</span><span class="go">TEST →</span></button>';
    } else {
      chips = bl.topics.map(t => {
        const alias = temasDe(state.course, t); const n = bank(state.course).filter(q => alias.indexOf(q.t) >= 0).length;
        return '<button class="chip" data-k="t:' + esc(t) + '"><b>' + esc(t) + '</b><span class="small muted">' + n + ' preguntas</span><span class="go">TEST →</span></button>';
      }).join("");
    }
    rows += '<div style="margin-bottom:14px"><span class="badge">' + esc(bl.title) + '</span><div class="pick2">' + chips + "</div></div>";
  });
  view().innerHTML = '<div class="view-head"><a class="back" href="#/entrenar">←</a><h1>' + (kind === "bloque" ? "Test por bloque" : "Test por tema") + '</h1></div><p class="small muted" style="margin-top:-4px">' + esc(c.name) + ' · toca una tarjeta y arranca</p>' + rows;
  $$("[data-k]").forEach(b => b.onclick = () => {
    const k = b.getAttribute("data-k");
    if (k[0] === "b") startTest({ course: state.course, filter: "bloque", block: k.slice(2), n: 999, mode: "study", label: "Test por bloque" });
    else startTest({ course: state.course, filter: "tema", topic: k.slice(2), n: 999, mode: "study", label: "Test por tema" });
  });
}
function vFallos() {
  const list = fallosVivos(state.course);
  if (!list.length) { view().innerHTML = '<div class="view-head"><a class="back" href="#/home">←</a><h1>Repaso de fallos</h1></div><div class="card center"><h3>Sin fallos pendientes 🎉</h3><p>Haz un test y aquí aparecerán tus errores para repasarlos.</p><a class="btn btn-green" href="#/entrenar">Ir a entrenar</a></div>'; return; }
  startTest({ course: state.course, filter: "fallos", n: 999, mode: "study", label: "Repaso de fallos" });
}

/* ---- TEST ---- */
/* v424 QA: «Siguiente» saltó una pregunta una vez. Causa: doble toque o
   toque manual justo cuando el avance automático (acierto) ya había
   repintado: el segundo toque cae sobre el botón NUEVO, en el mismo
   sitio, y avanza otra vez. Guarda de 300 ms entre navegaciones del
   test (también la marca el avance automático) para que un toque
   pensado para la pregunta anterior no se coma la siguiente. */
function navTestOk() { const ahora = Date.now(); if (S.navT && ahora - S.navT < 300) return false; S.navT = ahora; return true; }
function vTest() {
  if (!S) { location.hash = "#/entrenar"; return; }
  if (S.autoT) { clearTimeout(S.autoT); S.autoT = null; }
  const total = S.list.length, q = S.list[S.idx];
  const answered = Object.keys(S.ans).filter(id => S.ans[id] !== null).length;
  const pct = Math.round(100 * answered / total);
  let timerHtml = "";
  if (S.remaining !== null) timerHtml = '<span class="timer" id="timer">' + fmtTime(S.remaining) + "</span>";
  if (S.cfg.perQ && !S.study) { S.qLeft = S.cfg.perQ; timerHtml += '<span class="timer" id="qTimer">' + S.qLeft + "s</span>"; }
  const navHtml = '<div class="qnav-head"><b id="qnavCount"></b><span class="qnav-leg">' + ((S.study || S.check) ? "🟩 acierto · 🟥 fallo · toca un nº para saltar" : "🟨 respondida · toca un nº para saltar") + '</span></div><div class="qnav" id="qnav">' +
    S.list.map((qq, i) => '<button data-i="' + i + '" class="qn" id="qn' + i + '">' + (i + 1) + "</button>").join("") + "</div>";
  view().innerHTML =
    '<div class="view-head"><a class="back" href="#/entrenar" id="quitTest">✕</a><h1 style="font-size:1.1rem">' + esc(S.cfg.label) + "</h1>" +
    '<span class="badge" style="margin-left:auto">' + (S.idx + 1) + "/" + total + "</span></div>" +
    (S.capped && S.cfg.simulacro ? '<p class="small muted">Simulacro completo: ' + total + ' preguntas (todas las disponibles en el banco actual).</p>' : "") +
    (S.reinforced ? '<p class="small muted" role="status">🔁 Este test incluye ' + S.reinforced + (S.reinforced === 1 ? " refuerzo" : " refuerzos") + ' de tus fallos</p>' : "") +
    '<div class="t-grid"><div class="t-side">' +
    '<div class="t-meta"><div style="flex:1"><div class="t-progress"><i style="width:' + pct + '%"></i></div></div>' + timerHtml + "</div>" +
    navHtml +
    "</div><div class=\"t-main\">" +
    '<div class="q-card"><div><span class="badge">' + esc(q.t) + '</span> <span class="pill-diff d' + q.d + '">' + diffLabel(q.d) + "</span></div>" +
    '<p class="q-text">' + esc(q.q) + "</p><div id=\"opts\">" +
    q.o.map((op, i) => '<button class="opt" data-o="' + i + '"><b>' + "ABCD"[i] + ".</b> " + esc(op) + "</button>").join("") +
    "</div><div id=\"explain\"></div></div>" +
    '<div class="t-nav"><button class="btn btn-ghost" id="bPrev">← Anterior</button>' +
    '<button class="btn btn-ghost" id="bFlag">🚩 Marcar</button><button class="btn btn-ghost" id="bStar">' + (memVal(state.stars, q) ? "★ Guardada" : "☆ Guardar") + '</button>' + (S.study ? '<button class="btn btn-ghost" id="bSpeak" title="Escuchar la pregunta">🔊</button>' : "") +
    (S.idx < total - 1 ? '<button class="btn btn-green" id="bNext">Siguiente →</button>' : '<button class="btn btn-gold" id="bFinish">Finalizar 🏁</button>') + "</div>" +
    "</div></div>";
  $("#quitTest").onclick = async e => { e.preventDefault(); if (!await micaboConfirm("¿Abandonar el test? No se guardará el resultado.",{titulo:"Abandonar test",ok:"Abandonar",peligro:true})) return; stopTimer(); if (S && S.autoT) clearTimeout(S.autoT); S = null; location.hash = "#/entrenar"; };
  if (S.cfg.perQ && !S.study) {
    S.perQId = setInterval(() => {
      S.qLeft--;
      const qt = $("#qTimer");
      if (qt) { qt.textContent = S.qLeft + "s"; if (S.qLeft <= 5) qt.classList.add("low"); }
      if (S.qLeft <= 0) { clearInterval(S.perQId); S.perQId = null; toast("¡Tiempo por pregunta agotado!"); if (S.idx < S.list.length - 1) { S.navT = Date.now(); S.idx++; vTest(); } else finishTest(); }
    }, 1000);
  }
  paintOpts();
  paintNav();
  $$("#opts .opt").forEach(b => b.onclick = () => answer(q, parseInt(b.getAttribute("data-o"), 10)));
  /* v427 QA: «Siguiente» saltaba de dos en dos en los 3 cursos (doble
     handler/carrera con el avance automático: el segundo disparo caía
     sobre el botón nuevo). Handler idempotente por pregunta renderizada:
     solo avanza si seguimos en esa pregunta, y el botón se desactiva al
     primer toque. Igual Anterior y números. */
  const idxRender = S.idx;
  $("#bPrev").onclick = e => { if (S.idx !== idxRender || S.idx <= 0 || !navTestOk()) return; e.currentTarget.disabled = true; S.idx--; vTest(); };
  const bn = $("#bNext"); if (bn) bn.onclick = e => { if (S.idx !== idxRender || !navTestOk()) return; e.currentTarget.disabled = true; if (S.autoT) { clearTimeout(S.autoT); S.autoT = null; } S.idx++; vTest(); };
  const bf = $("#bFinish"); if (bf) bf.onclick = finishTest;
  $("#bFlag").onclick = () => { S.flagged[q.id] = !S.flagged[q.id]; toast(S.flagged[q.id] ? "Pregunta marcada 🚩" : "Marca quitada"); vTest(); };
  $("#bStar").onclick = () => { if (memVal(state.stars, q)) { delete state.stars[memClave(q)]; delete state.stars[q.id]; } else state.stars[memClave(q)] = 1; save(); toast(memVal(state.stars, q) ? "⭐ Guardada en Mi rincón" : "Estrella quitada"); vTest(); };
  const bs = $("#bSpeak"); if (bs) bs.onclick = () => {
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance("Pregunta. " + q.q + ". " + q.o.map((o, i) => "Opción " + "ABCD"[i] + ": " + o).join(". "));
      u.lang = "es-ES"; u.rate = 1; speechSynthesis.speak(u);
    } catch (e) { toast("Audio no disponible en este dispositivo"); }
  };
  $$(".qnav .qn").forEach(b => b.onclick = () => { const i = parseInt(b.getAttribute("data-i"), 10); if (S.idx !== idxRender || i === S.idx || !navTestOk()) return; S.idx = i; vTest(); });
  if (S.remaining !== null && !S.timerId) {
    S.timerId = setInterval(() => {
      S.remaining--;
      const t = $("#timer");
      if (t) { t.textContent = fmtTime(S.remaining); if (S.remaining < 300) t.classList.add("low"); }
      if (S.remaining <= 0) { stopTimer(); toast("¡Tiempo agotado!"); finishTest(); }
    }, 1000);
  }
}
function panelCorreccion(q, ans, compacto) {
  const good = ans === q.a, sin = ans === null || ans === undefined;
  const truco = q.truco || q.mnemo || q.mnemotecnia || "";
  return '<div class="corr-panel ' + (good ? "ok" : "ko") + (compacto ? " compacto" : "") + '" role="status" aria-live="polite">' +
    '<div class="corr-tit"><span class="corr-ico" aria-hidden="true">' + (good ? "✓" : "✗") + '</span><span>' +
    (good ? "¡Correcta!" : sin ? "Sin responder" : "No es esa") + '</span></div>' +
    (compacto ? "" : '<p><b>Respuesta correcta: ' + "ABCD"[q.a] + ".</b> " + esc(q.o[q.a]) + "</p>") +
    (!compacto && q.x ? "<p>" + esc(q.x) + "</p>" : "") +
    (!compacto && truco ? '<p class="truco-linea">' + trucoBtnHtml(truco, q.t) + "</p>" : "") +
    '<span class="corr-ref">📖 ' + esc(q.r || "") + " · " + esc(q.t || "") + " · " + diffLabel(q.d) + "</span></div>";
}
function paintOpts() {
  const q = S.list[S.idx];
  const locked = (S.study || S.check) && S.locked[q.id];
  $$("#opts .opt").forEach(b => {
    const i = parseInt(b.getAttribute("data-o"), 10);
    b.classList.remove("sel", "ok", "ko");
    if (S.study || S.check) {
      if (locked) { b.disabled = true; if (i === q.a) b.classList.add("ok"); else if (i === S.ans[q.id]) b.classList.add("ko"); }
    } else if (S.ans[q.id] === i) b.classList.add("sel");
  });
  if (locked) {
    const good = S.ans[q.id] === q.a;
    let expl = panelCorreccion(q, S.ans[q.id], good && S.study);
    if (!good && window.GalonTutor) expl += window.GalonTutor.html(q, S.ans[q.id]);
    $("#explain").innerHTML = expl;
  } else $("#explain").innerHTML = "";
}
function paintNav() {
  const cur = S.list[S.idx];
  S.list.forEach((qq, i) => {
    const el = $("#qn" + i); if (!el) return;
    let cl = "qn";
    if (S.ans[qq.id] !== null && S.ans[qq.id] !== undefined) {
      if (S.study || S.check) cl += S.ans[qq.id] === qq.a ? " ok" : " ko";
      else cl += " done";
    }
    if (S.flagged[qq.id]) cl += " flag";
    if (qq.id === cur.id) cl += " cur";
    el.className = cl;
  });
  const n = S.list.length;
  const ok = (S.study || S.check) ? S.list.filter(qq => S.ans[qq.id] !== null && S.ans[qq.id] === qq.a).length : 0;
  const ko = (S.study || S.check) ? S.list.filter(qq => S.ans[qq.id] !== null && S.ans[qq.id] !== qq.a).length : 0;
  const cnt = $("#qnavCount");
  if (cnt) cnt.textContent = (S.study || S.check) ? "✅ " + ok + " · ❌ " + ko + " · ⬜ " + (n - ok - ko) : Object.keys(S.ans).filter(id => S.ans[id] !== null).length + "/" + n + " respondidas";
  const c = $(".qn.cur"); if (c && c.scrollIntoView) try { c.scrollIntoView({ inline: "center", block: "nearest" }); } catch (e) {}
}
function answer(q, i) {
  if ((S.study || S.check) && S.locked[q.id]) return;
  if (S.puerta && S.ans[q.id] === null) store.set("puertaUsadas_" + S.cfg.course, { d: puertaHoy(), n: Math.min(window.PUERTA_LIMITE || 10, puertaUsadas(S.cfg.course) + 1) });
  state.seen[memClave(q)] = 1;
  S.ans[q.id] = i;
  if (S.study || S.check) S.locked[q.id] = true;
  paintOpts();
  paintNav();
  if (S.check) { if (i === q.a) sfxGood(); else sfxBad(); }
  const total = S.list.length, answered = Object.keys(S.ans).filter(id => S.ans[id] !== null).length;
  const bar = $(".t-progress i"); if (bar) bar.style.width = Math.round(100 * answered / total) + "%";
  if (S.study || S.check) {
    S.registradas = S.registradas || {};
    if (!S.registradas[q.id]) { S.registradas[q.id] = 1; S.xpSesion = (S.xpSesion || 0) + registraRespuesta(q, i === q.a); }
    if (i === q.a) sfxGood(); else sfxBad();
    /* avance automático al acertar (ajustable en Ajustes; el fallo SIEMPRE pausa para leer la corrección) */
    if (i === q.a && state.opts && state.opts.auto !== false && S.idx < S.list.length - 1) {
      $("#explain").innerHTML = panelCorreccion(q, i, true);
      const qid = q.id;
      S.autoT = setTimeout(() => {
        if (S && S.list[S.idx] && S.list[S.idx].id === qid && S.ans[qid] !== null) { S.navT = Date.now(); S.idx++; vTest(); } /* v424: marca la guarda, un toque en vuelo no salta la nueva */
      }, q.x ? 2600 : 1300); /* si hay explicación, tiempo de leerla (Siguiente la salta) */
    }
  }
}

/* ---- RESULTADOS ---- */
function finishTest() {
  stopTimer();
  const c = COURSES[S.cfg.course];
  let RA = 0, RE = 0, BL = 0;
  const byTopic = {}, byBlock = {}, byDiff = {};
  S.list.forEach(q => {
    const a = S.ans[q.id];
    const ok = a === q.a;
    if (a === null) BL++; else if (ok) RA++; else RE++;
    [[byTopic, q.t], [byBlock, q.b], [byDiff, q.d]].forEach(([o, k]) => { o[k] = o[k] || { ok: 0, n: 0 }; o[k].n++; if (ok) o[k].ok++; });
    if (a === null) state.blanks[memClave(q)] = 1;
    S.registradas = S.registradas || {};
    if (a !== null && !S.registradas[q.id]) { S.registradas[q.id] = 1; S.xpSesion = (S.xpSesion || 0) + registraRespuesta(q, ok); }
  });
  let score = c.exam.good * RA - c.exam.bad * RE;
  score = Math.max(0, Math.min(c.exam.max, score));
  score = Math.round(score * 100) / 100;
  const acc = S.list.length ? Math.round(100 * RA / S.list.length) : 0;
  let xp = (S.xpSesion || 0) + awardXP(S.cfg.simulacro ? 25 : 10);
  marcaDia();
  state.history.push({ d: Date.now(), course: S.cfg.course, mode: S.cfg.label, n: S.list.length, acc, score, RA, RE, BL, byTopic, byDiff });
  if (state.history.length > 60) state.history = state.history.slice(-60);
  if (S.cfg.daily) { marcaRetoHecho(S.cfg.course); xp += awardXP(30, "retoDiario:" + S.cfg.course, 30); sumaSemana("retos", 1, S.cfg.course); }
  if (S.list.length >= 25 && acc >= 80) sumaSemana("tests80", 1, S.cfg.course);
  save();
  checkAch();
  if (window.cloudSync) { try { window.cloudSync(false); } catch (e) {} }
  lastResult = { puerta: !!S.puerta, course: S.cfg.course, label: S.cfg.label, list: S.list.slice(), ans: Object.assign({}, S.ans), RA, RE, BL, score, acc, xp, max: c.exam.max, formula: c.exam.formula, refuerzos: S.reinforced || 0 };
  S = null;
  location.hash = "#/results";
}
function vResults() {
  if (!lastResult) { location.hash = "#/home"; return; }
  const r = lastResult, c = COURSES[r.course];
  const verdict = r.acc >= 80 ? "¡A por la plaza! 🎖️" : r.acc >= 60 ? "Buen ritmo, sigue así 💪" : "Toca machacar temario 📚";
  if (r.acc >= 80) { setTimeout(confetti, 300); setTimeout(fanfare, 300); }
  view().innerHTML =
    '<div class="score-hero"><span class="badge" style="background:rgba(255,255,255,.15);color:#ffe9a8">' + esc(r.label) + " · " + esc(c.badge) + '</span>' +
    '<div class="num">' + r.score + '<small style="font-size:1.1rem">/' + r.max + "</small></div>" +
    "<div><b>" + verdict + "</b></div>" +
    '<div class="small" style="margin-top:8px;opacity:.85">✅ ' + r.RA + " · ❌ " + r.RE + " · ⚪ " + r.BL + " · Precisión " + r.acc + "%" + (dentroVisible() ? " · +" + r.xp + " XP" : "") + "</div>" +
    '<div class="small" style="opacity:.7">' + esc(r.formula) + "</div></div>" +
    (r.RE > 0 ? '<div class="card" style="margin:12px 0"><b>🔁 Bucle de memoria activado</b><p class="small muted">Las ' + r.RE + ' falladas han entrado en tu repaso: volverán a salir en tus próximos tests y en el repaso espaciado 🧬 hasta que las domines (acierta una para liberarla).' + (r.refuerzos ? ' Este test ya traía ' + r.refuerzos + (r.refuerzos === 1 ? ' refuerzo' : ' refuerzos') + ' de fallos anteriores.' : '') + '</p></div>' : '') +
    (esInvitadoPuerta()
      ? '<div class="t-nav" style="margin:0 0 14px"><button class="btn btn-green" id="resEmpezar">▶ Empezar ya</button><button class="btn btn-gold" id="shareResultBtn">Compartir 📣</button><a class="btn btn-ghost" href="#/cuenta">Crear cuenta gratis</a></div>'
      : '<div class="t-nav" style="margin:0 0 14px"><a class="btn btn-green" href="#/entrenar">Otro test</a><button class="btn btn-gold" id="shareResultBtn">Compartir 📣</button><a class="btn btn-ghost" href="#/stats">Estadísticas</a></div>') +
    "<h3>Revisión de respuestas</h3>" +
    r.list.map((q, i) => {
      const a = r.ans[q.id];
      const cls = a === null ? "blank" : a === q.a ? "ok" : "ko";
      const mark = a === null ? "⚪ Sin responder" : a === q.a ? "✅ Correcta" : "❌ Fallada (tuya: " + "ABCD"[a] + " · correcta: " + "ABCD"[q.a] + ")";
      return '<div class="rev ' + cls + '"><span class="badge">#' + (i + 1) + " · " + esc(q.t) + '</span> <span class="pill-diff d' + q.d + '">' + diffLabel(q.d) + "</span>" +
        "<p><b>" + esc(q.q) + "</b></p>" + panelCorreccion(q, a, false) + "</div>";
    }).join("");
  const sb = $("#shareResultBtn"); if (sb) sb.onclick = () => window.shareResult(); const re = $("#resEmpezar"); if (re) re.onclick = empezarYa; /* lote 4 CSP: sin onclick inline */
  /* v423 popup final invitado: enhorabuena + progreso al registrarse */
  if (r.puerta && esInvitadoPuerta() && !r.popupHecho) { r.popupHecho = 1; setTimeout(() => {
    if (location.hash !== "#/results" || $("#puertaFinBg")) return;
    const quedan = puertaQuedan(r.course);
    const bg = document.createElement("div"); bg.id = "puertaFinBg"; bg.className = "sheet-bg";
    bg.innerHTML = '<div class="sheet empezar-sheet" role="dialog" aria-modal="true" aria-labelledby="puertaFinTit"><h3 id="puertaFinTit">🎉 ¡Enhorabuena, Recluta!</h3>' +
      '<p class="small muted" style="padding:0 18px 8px;margin:0">Has terminado tu prueba de ' + esc(c.badge) + ': <b>' + r.RA + ' aciertos de ' + r.list.length + '</b> (' + r.acc + '%). Tu progreso se guarda al registrarte: <b>gratis, registro en 1 minuto</b>, y se abre todo MICABO.</p>' +
      '<div class="empezar-lista">' +
      '<a class="empezar-curso" href="#/cuenta" id="puertaFinCuenta" style="text-decoration:none;color:inherit"><span aria-hidden="true">🎖️</span><span><b>Crear cuenta gratis</b><small>Guarda tu progreso · 1 minuto · 0 €</small></span><span aria-hidden="true">›</span></a>' +
      '<button type="button" class="empezar-curso" id="puertaFinSeguir"><span aria-hidden="true">📝</span><span><b>Seguir probando</b><small>' + (quedan > 0 ? quedan + ' preguntas más hoy en ' + esc(c.badge) : 'Otro curso con 10 preguntas hoy, o mañana 10 frescas aquí') + '</small></span><span aria-hidden="true">›</span></button>' +
      '</div><button type="button" class="btn btn-ghost empezar-cerrar" id="puertaFinCerrar">Ver mi revisión</button></div>';
    document.body.appendChild(bg);
    const cierra = () => bg.remove();
    bg.onclick = e => { if (e.target === bg) cierra(); };
    bg.onkeydown = e => { if (e.key === "Escape") cierra(); };
    $("#puertaFinCerrar").onclick = cierra;
    $("#puertaFinCuenta").onclick = cierra;
    $("#puertaFinSeguir").onclick = () => { cierra(); if (puertaQuedan(r.course) > 0) startTest({ course: r.course, filter: "all", n: puertaQuedan(r.course), mode: "study", label: "Prueba gratuita", pruebaPuerta: true }); else empezarYa(); };
    const f = $("#puertaFinCuenta"); if (f) f.focus();
  }, 600); }
}

/* ---- STATS ---- */
function lineChart(vals) {
  const w = 320, h = 110, p = 12;
  if (vals.length < 2) return '<p class="muted small">Haz al menos 2 tests para ver tu evolución.</p>';
  const pts = vals.map((v, i) => [p + i * (w - 2 * p) / (vals.length - 1), h - p - (v / 100) * (h - 2 * p)]);
  const line = pts.map((pt, i) => (i ? "L" : "M") + pt[0].toFixed(1) + "," + pt[1].toFixed(1)).join(" ");
  const dots = pts.map(pt => '<circle cx="' + pt[0].toFixed(1) + '" cy="' + pt[1].toFixed(1) + '" r="3.5" fill="#c9971f"/>').join("");
  return '<svg viewBox="0 0 ' + w + " " + h + '" style="width:100%;height:auto">' +
    '<line x1="' + p + '" y1="' + (h - p) + '" x2="' + (w - p) + '" y2="' + (h - p) + '" stroke="#d9d2bd"/>' +
    '<path d="' + line + '" fill="none" stroke="#1f5c38" stroke-width="3" stroke-linecap="round"/>' + dots + "</svg>";
}
function vStats() {
  const c = COURSES[state.course];
  const hist = state.history.filter(h => h.course === state.course);
  const nTests = hist.length;
  const nQ = hist.reduce((s, h) => s + h.n, 0);
  const avg = nTests ? Math.round(hist.reduce((s, h) => s + h.acc, 0) / nTests) : null;
  const recent = hist.slice(-5);
  const rAvg = recent.length ? recent.reduce((s, h) => s + h.acc, 0) / recent.length : null;
  const est = rAvg == null ? null : Math.round(rAvg / 100 * c.exam.max * 100) / 100;
  const perB = {};
  hist.forEach(h => S0(h, perB));
  function S0(h, o) { (h.byTopic ? Object.keys(h.byTopic) : []).forEach(() => {}); }
  // por bloque: reconstruir desde byTopic no guarda bloque; usar último resultado por tema via QUESTIONS
  const byBlock = {};
  hist.forEach(h => { if (!h.byTopic) return; Object.keys(h.byTopic).forEach(t => { const q0 = QUESTIONS.find(q => q.c === state.course && q.t === t); const b = q0 ? q0.b : "?"; byBlock[b] = byBlock[b] || { ok: 0, n: 0 }; byBlock[b].ok += h.byTopic[t].ok; byBlock[b].n += h.byTopic[t].n; }); });
  const blockRows = c.syllabus.map(bl => {
    const d = byBlock[bl.code];
    const a = d ? Math.round(100 * d.ok / d.n) : null;
    return '<div class="bar-row"><span>' + esc(bl.title.split("·")[0].trim()) + '</span><div class="bar-track"><i style="width:' + (a == null ? 0 : a) + '%"></i></div><b>' + (a == null ? "—" : a + "%") + "</b></div>";
  }).join("");
  const byDiffAgg = {};
  hist.forEach(h => { if (!h.byDiff) return; Object.keys(h.byDiff).forEach(k => { byDiffAgg[k] = byDiffAgg[k] || { ok: 0, n: 0 }; byDiffAgg[k].ok += h.byDiff[k].ok; byDiffAgg[k].n += h.byDiff[k].n; }); });
  const diffRowsHtml = ["F", "M", "D"].map(k => {
    const d = byDiffAgg[k]; const a = d ? Math.round(100 * d.ok / d.n) : null;
    return '<div class="bar-row"><span>' + diffLabel(k) + '</span><div class="bar-track"><i style="width:' + (a == null ? 0 : a) + '%"></i></div><b>' + (d ? a + "% (" + d.n + ")" : "—") + "</b></div>";
  }).join("");
  view().innerHTML =
    '<div class="view-head"><h1>Estadísticas</h1></div>' + courseCards() +
    '<div class="kpi-row"><div class="kpi"><b>' + nTests + '</b><span>Tests</span></div>' +
    '<div class="kpi"><b>' + nQ + '</b><span>Preguntas</span></div>' +
    '<div class="kpi"><b>' + (avg == null ? "—" : avg + "%") + '</b><span>Precisión media</span></div>' +
    '<div class="kpi"><b>' + (est == null ? "—" : est) + '</b><span>Nota estimada</span></div></div>' +
    '<div class="card" style="margin-bottom:12px"><h3>📈 Evolución (precisión por test)</h3>' + lineChart(hist.slice(-10).map(h => h.acc)) + "</div>" +
    '<div class="card" style="margin-bottom:12px"><h3>📦 Rendimiento por bloque</h3>' + blockRows + '<h3 style="margin-top:12px">🎚️ Por dificultad</h3>' + diffRowsHtml +
    '<p class="small muted">Nota estimada orientativa según tus últimos 5 tests. En la versión final: predicción por IA y plan de repaso.</p></div>' +
    '<div class="card"><h3>🕘 Historial</h3>' + (hist.length ? '<ul class="list-clean">' + hist.slice(-8).reverse().map(h =>
      "<li><b>" + esc(h.mode) + "</b> · " + h.n + " preg. · " + (Number(h.acc) || 0) + "% · nota " + (Number(h.score) || 0) + ' <span class="muted">' + new Date(h.d).toLocaleDateString("es-ES") + "</span></li>").join("") + "</ul>" : '<p class="muted">Aún no hay tests en este curso.</p>') + "</div>";
  bindCourses();
}

/* =====================================================================
   TEMARIO OFICIAL CABO (I/26) — vista limpia, sin convocatoria
   ===================================================================== */
/* Renderizador único para los temarios oficiales por temas (Cabo I/26 y Cabo 1º).
   El spec trae: bloques[].temas[] con {n, titulo, normativa, contenidos, banco,
   nota, notaBanco, teoria}. Aquí solo se pinta. */
const ROMANOS = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

/* Índice del temario: SOLO el temario. Sin contadores, sin convocatoria,
   sin biblioteca, sin descargas sueltas. Cada tema abre su propia ficha. */
/* ---- v281: contador REAL por tema -------------------------------------
   El banco etiqueta por "tema de banco" (p. ej. «Reales Ordenanzas», 126 preguntas), pero el
   temario oficial parte ese tema en 5. Antes se contaban las 126 en cada uno de los 5. Ahora
   cada pregunta lleva su tema en TEMA_TAGS (tools/clasifica-temas.js) y aquí se cuenta solo
   lo suyo. Si un curso no tiene etiquetas, se cae al criterio antiguo (temas de banco).      */
const TAG = window.TEMA_TAGS || {};
const TAG_CURSO = window.TEMA_TAGS_CURSO || "";
/* las etiquetas son de UN curso: en los demás se usa el criterio antiguo */
function tagsDe(courseId) { return courseId === TAG_CURSO ? TAG : null; }
function pregDeTema(courseId, bloqueKey, temaN, bancoTemas) {
  const B = bank(courseId);
  const T = tagsDe(courseId);
  if (!T) return B.filter(q => (bancoTemas || []).indexOf(q.t) >= 0);
  const clave = bloqueKey + ":" + temaN;
  return B.filter(q => T[q.id] === clave);
}
function hayTags(courseId) { return !!tagsDe(courseId); }

function vTemarioOficial(courseId, spec) {
  const nTemas = spec.bloques.reduce((s, b) => s + b.temas.length, 0);
  const nombre = (COURSES[courseId] && (COURSES[courseId].name || COURSES[courseId].nombre)) || "tu curso";
  const IDX = window.TEORIA_IDX || {};

  const pintaBloque = (b) => {
    const normCorta = (b.normativa || "").split("·")[0].trim();
    const autor = normCorta ? "<small>" + esc(normCorta) + "</small>" : "";
    const temas = b.temas.map(t => {
      const listo = (IDX[b.teoriaKey] || []).indexOf(t.n) >= 0
        ? '<span class="lec-ok" title="Teoría disponible">📖</span>' : "";
      const nPreg = hayTags(courseId) ? pregDeTema(courseId, b.key || b.n, t.n, t.banco).length : 0;
      const clase = (window.CLASES_TUTOR || {})[courseId + ":" + (b.key || b.n) + ":" + t.n];
      const badges = clase
        ? (clase.video ? '<span class="lec-vid">▶ Vídeo</span>' : "") +
          (clase.minutos ? '<span class="lec-min">' + esc(clase.minutos) + " min</span>" : "")
        : "";
      /* v418: fila = botón principal a la ficha + botón truco aparte
         (nada de botones anidados ni tarjeta incrustada en la fila) */
      return '<div class="lec-row lec-row-tema">' +
        '<button type="button" class="lec-main" data-lec="' + courseId + ":" + (b.key || b.n) + ":" + t.n + '">' +
        '<span class="lec-n">' + t.n + "</span>" +
        '<span class="lec-t"><b>' + esc(t.titulo) + "</b>" + autor +
        (badges ? '<span class="lec-badges">' + badges + "</span>" : "") + "</span>" +
        (hayTags(courseId) ? '<span class="lec-preg">' + nPreg + " preg.</span>" : "") + listo +
        (dentroVisible() ? '<span class="seg-estado" title="Mi seguimiento">' + segIcono(courseId + ":" + (b.key || b.n) + ":" + t.n) + segMini(courseId + ":" + (b.key || b.n) + ":" + t.n) + '</span>' : '') +
        '<span class="lec-go" aria-hidden="true">›</span></button>' +
        (clase && clase.mnemotecnia ? trucoBtnHtml(clase.mnemotecnia, t.titulo) : "") +
        "</div>";
    }).join("");
    return '<div class="card lec-block"><div class="lec-cap"><span class="lec-rom">' +
      (ROMANOS[b.n] || b.n) + '</span><span class="lec-cap-t">' + esc(b.titulo) + "</span></div>" + temas + "</div>";
  };

  /* si el temario viene partido en capítulos, se ven las dos partes por separado */
  const caps = [];
  spec.bloques.forEach(b => { const c = b.cap || 0; if (caps.indexOf(c) < 0) caps.push(c); });
  let cuerpo;
  if (caps.length > 1) {
    cuerpo = caps.map(c => {
      const tituloCap = (spec.capitulos && spec.capitulos[c]) || (c === 1 ? "Formación general militar" : "Instrucción táctica y técnica");
      return '<h2 class="lec-capitulo">CAPÍTULO ' + c + " · " + esc(tituloCap) + "</h2>" +
        spec.bloques.filter(b => (b.cap || 0) === c).map(pintaBloque).join("");
    }).join("");
  } else {
    cuerpo = spec.bloques.map(pintaBloque).join("");
  }

  const clavesClases = Object.keys(window.CLASES_TUTOR || {}).filter(k => k.split(":")[0] === courseId);
  const nClases = clavesClases.length;
  const seg = segResumen(courseId);
  const muestraHtml = dentroVisible() ? "" : (function () {
    const filas = clavesClases.slice(0, 3).map(k => {
      const c = window.CLASES_TUTOR[k];
      return '<a class="lec-row" href="#/leccion/' + esc(k) + '" style="text-decoration:none;color:inherit"><span class="lec-n">🎓</span><span class="lec-t"><b>' + esc(c.titulo) + '</b><small>Clase de muestra · ' + esc(c.minutos) + ' min</small></span><span class="lec-go" aria-hidden="true">›</span></a>';
    }).join("");
    return '<div class="card" style="margin-bottom:12px;border-left:5px solid var(--gold)"><b>🎓 Clases de muestra</b><p class="small muted" style="margin:4px 0 8px">Sin cuenta puedes abrir estas clases de muestra. El temario entero se abre con cuenta gratis · Registro en 1 minuto.</p>' + filas + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><a class="btn btn-gold btn-sm" href="#/cuenta">Crear cuenta gratis</a><a class="btn btn-ghost btn-sm" href="#/apoya">☕ Apoya el proyecto</a></div></div>';
  })();
  /* v430: invitado confirmado solo ve las clases de muestra de su
     curso + ventana amable; el temario entero pide registro. */
  if (esInvitadoPuerta()) {
    view().innerHTML = '<div class="view-head"><h1>Clases de muestra</h1>' +
      '<p class="small muted" style="margin:2px 0 0">' + esc(nombre) + ' · prueba MICABO sin cuenta</p></div>' +
      courseCards() + muestraHtml +
      '<div class="card" style="border-left:5px solid var(--gold)"><b>🔒 El temario entero, con cuenta gratis</b>' +
      '<p class="small muted" style="margin:4px 0 10px">Gratis · Registro en 1 minuto · 0 €, sin premium. Sin cuenta también tienes convocatorias públicas, la prueba de 10 de «Empezar ya» y Apoya siempre abierto.</p>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn btn-gold" href="#/cuenta">Crear cuenta gratis</a>' +
      '<button class="btn btn-green" id="temEmpezar">▶ Empezar ya</button>' +
      '<a class="btn btn-ghost" href="#/convocatoria">Convocatorias</a><a class="btn btn-ghost" href="#/apoya">☕ Apoya</a></div></div>';
    bindCourses();
    const te = $("#temEmpezar"); if (te) te.onclick = empezarYa;
    return;
  }
  view().innerHTML = '<div class="view-head"><h1>Temario</h1>' +
    '<p class="small muted" style="margin:2px 0 0">' + esc(nombre) + " · " + spec.bloques.length +
    " bloques · " + nTemas + " temas</p></div>" +
    muestraHtml +
    '<a class="lec-acc" href="#/clases" style="margin-bottom:12px"><span class="lec-ico">🎓</span><b>Clases del tutor</b><small>' +
    (nClases ? nClases + (nClases === 1 ? " clase" : " clases") + " de este curso · buscar y filtrar" : "Buscar clases de los tres cursos") +
    '</small></a>' +
    (dentroVisible() ? '<div class="card seg-resumen"><div class="seg-barra" role="progressbar" aria-valuenow="' + seg.pct + '" aria-valuemin="0" aria-valuemax="100"><span style="width:' + seg.pct + '%"></span></div>' +
    '<p style="margin:8px 0 0"><b>' + seg.hechos + " de " + seg.total + " temas hechos (" + seg.pct + "%)</b>" +
    (seg.enCurso ? " · " + seg.enCurso + " en curso" : "") + '</p>' +
    (seg.siguiente ? '<p class="small muted" style="margin:4px 0 0">Siguiente paso: <a href="#/leccion/' + seg.siguiente.clave + '">Tema ' + seg.siguiente.n + " · " + esc(seg.siguiente.titulo) + '</a></p>' : '<p class="small muted" style="margin:4px 0 0">Temario completo. A repasar y a por el examen. 🎖️</p>') +
    '<p class="small muted" style="margin:4px 0 0"><a href="#/seguimiento">Ver mi seguimiento completo</a></p></div>' : '') + cuerpo;

  $$("[data-lec]").forEach(b => b.onclick = () => {
    location.hash = "#/leccion/" + b.getAttribute("data-lec");
  });
}


/* ---- v299 · Vídeo-clase con carga diferida + índice de clases ----
   El iframe de YouTube NO existe hasta que el alumno toca reproducir:
   la ficha no carga nada de YouTube (ni cookies ni peso) si no lo abre.
   Fuente del vídeo: clase.video (js/clases-tutor.js) o tema.video. */
function ytId(url) {
  const m = String(url || "").match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([A-Za-z0-9_-]{6,20})/);
  return m ? m[1] : null;
}
function videoCardHtml(url, titulo) {
  const id = ytId(url);
  if (!id) return "";
  return '<div class="card video-card" id="lecVideoCard">' +
    '<span class="badge badge-gold">Vídeo-clase</span>' +
    '<button type="button" class="video-facade" id="lecVideoPlay" data-yt="' + id + '" aria-label="Reproducir vídeo: ' + esc(titulo) + '">' +
      '<img class="video-thumb" src="https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg" srcset="https://i.ytimg.com/vi/' + id + '/hqdefault.jpg 480w, https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg 1280w" sizes="(max-width: 640px) 92vw, 640px" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">' +
      '<span class="video-play" aria-hidden="true">▶</span>' +
      '<span class="video-facade-t">' + esc(titulo) + '</span>' +
      '<span class="video-facade-s">Se carga solo al tocarlo · YouTube</span></button>' +
    '<p class="small muted" style="margin:8px 0 0"><a href="https://youtu.be/' + id + '" target="_blank" rel="noopener">Abrir en YouTube ↗</a></p></div>';
}
function activaVideoFacade(claveSeg) {
  const b = $("#lecVideoPlay");
  if (!b) return;
  /* Respaldo miniatura: si maxres no existe (404 o placeholder 120px de
     YouTube) se baja a hq; si tampoco carga, queda el degradado con título. */
  const thumb = b.querySelector(".video-thumb");
  if (thumb) {
    const aHq = () => {
      if (thumb.dataset.hq) { thumb.remove(); return; }
      thumb.dataset.hq = "1"; thumb.removeAttribute("srcset");
      thumb.src = "https://i.ytimg.com/vi/" + b.getAttribute("data-yt") + "/hqdefault.jpg";
    };
    thumb.addEventListener("error", aHq);
    thumb.addEventListener("load", () => { if (thumb.naturalWidth <= 120) aHq(); });
    if (thumb.complete && thumb.naturalWidth <= 120) aHq();
  }
  b.onclick = () => {
    const id = b.getAttribute("data-yt");
    const wrap = document.createElement("div");
    wrap.className = "video-frame";
    const f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
    f.title = "Vídeo-clase MICABO";
    f.loading = "lazy";
    f.allow = "accelerometer; autoplay; encrypted-media; picture-in-picture";
    f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin";
    wrap.appendChild(f);
    b.replaceWith(wrap);
    if (claveSeg) { segMarca(claveSeg, "video", 1); toast("▶ Vídeo marcado en tu seguimiento"); }
  };
  const chip = $("#lecVideoChip");
  if (chip) chip.onclick = () => {
    const card = $("#lecVideoCard");
    if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
  };
}

/* Índice de clases del tutor: buscador + filtro por curso.
   Lee window.CLASES_TUTOR tal cual crece; no duplica contenido. */
function vClases() {
  const TODAS = window.CLASES_TUTOR || {};
  /* v430: invitado solo clases de muestra (3 por curso), sin buscador
     ni índice entero; el resto pide registro. Apoya siempre abierto. */
  if (esInvitadoPuerta()) {
    const NOMBRES_M = { cabo: "Cabo", cabo1: "Cabo 1º", perm: "Permanencia" };
    view().innerHTML = '<div class="view-head"><h1>Clases de muestra</h1>' +
      '<p class="small muted" style="margin:2px 0 0">Tres clases por curso, sin cuenta. El resto se abre con registro gratis.</p></div>' +
      ["cabo", "cabo1", "perm"].map(curso => {
        const filas = muestraClaves(curso).map(k => {
          const c = TODAS[k]; if (!c) return "";
          return '<a class="lec-row" href="#/leccion/' + esc(k) + '" style="text-decoration:none;color:inherit"><span class="lec-n">🎓</span><span class="lec-t"><b>' + esc(c.titulo) + '</b><small>Clase de muestra · ' + esc(c.minutos) + ' min</small></span><span class="lec-go" aria-hidden="true">›</span></a>';
        }).join("");
        return '<div class="card lec-block"><div class="lec-cap"><span class="lec-cap-t">' + NOMBRES_M[curso] + '</span></div>' + filas + '</div>';
      }).join("") +
      '<div class="card" style="border-left:5px solid var(--gold)"><b>🔒 Todas las clases, con cuenta gratis</b>' +
      '<p class="small muted" style="margin:4px 0 10px">Gratis · Registro en 1 minuto · 0 €, sin premium.</p>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn btn-gold" href="#/cuenta">Crear cuenta gratis</a>' +
      '<button class="btn btn-green" id="claEmpezar">▶ Empezar ya</button><a class="btn btn-ghost" href="#/apoya">☕ Apoya</a></div></div>';
    const ce = $("#claEmpezar"); if (ce) ce.onclick = empezarYa;
    return;
  }
  const NOMBRES = { cabo: "Cabo", cabo1: "Cabo 1º", perm: "Permanencia" };
  const claves = Object.keys(TODAS);
  const nVideo = claves.filter(k => ytId(TODAS[k].video)).length;
  let filtroCurso = "todos", texto = "";
  const norm = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  view().innerHTML =
    '<div class="view-head"><h1>Clases del tutor</h1>' +
    '<p class="small muted" style="margin:2px 0 0">' + claves.length + ' clases con mnemotecnias' +
    (nVideo ? ' · ' + nVideo + (nVideo === 1 ? ' con vídeo' : ' con vídeo') : '') +
    ' · se crean en continuo</p></div>' +
    '<div class="clases-tools">' +
      '<input id="clasesBuscar" type="search" placeholder="Buscar clase, mnemotecnia, norma…" aria-label="Buscar clases">' +
      '<div class="clases-chips" role="group" aria-label="Filtrar por curso">' +
        ["todos", "cabo", "cabo1", "perm"].map(c =>
          '<button type="button" class="clases-chip' + (c === "todos" ? " on" : "") + '" data-curso="' + c + '" aria-pressed="' + (c === "todos") + '">' +
          (c === "todos" ? "Todos" : NOMBRES[c]) + '</button>').join("") +
      '</div></div>' +
    '<div id="clasesLista"></div>';

  const pinta = () => {
    const q = norm(texto).trim();
    const sel = claves.filter(k => {
      const curso = k.split(":")[0];
      if (filtroCurso !== "todos" && curso !== filtroCurso) return false;
      if (!q) return true;
      const c = TODAS[k];
      return norm(c.titulo + " " + c.gancho + " " + c.mnemotecnia + " " + c.fuente).indexOf(q) >= 0;
    });
    const lista = $("#clasesLista");
    if (!sel.length) {
      lista.innerHTML = '<div class="lec-vacio"><b>Sin clases aquí todavía.</b>' +
        '<p class="small muted" style="margin:6px 0 0">El Tutor las está creando en continuo para Cabo, Cabo 1º y Permanencia. Prueba otro curso o quita el filtro.</p></div>';
      return;
    }
    lista.innerHTML = ["cabo", "cabo1", "perm"].map(curso => {
      const del = sel.filter(k => k.split(":")[0] === curso);
      if (!del.length) return "";
      const filas = del.map(k => {
        const c = TODAS[k], p = k.split(":");
        return '<button class="lec-row" data-clase="' + esc(k) + '">' +
          '<span class="lec-n">' + esc(p[2]) + '</span>' +
          '<span class="lec-t"><b>' + esc(c.titulo) + '</b>' +
          '<small>' + (p[1] === "repaso" ? "Repaso intensivo " + esc(p[2]) : "Bloque " + esc(p[1]) + " · Tema " + esc(p[2])) + ' · ' + esc(c.minutos) + ' min</small></span>' +
          (ytId(c.video) ? '<span class="lec-vid">▶ Vídeo</span>' : '') +
          (dentroVisible() ? '<span class="seg-estado">' + segIcono(k) + segMini(k) + '</span>' : '') +
          '<span class="lec-go" aria-hidden="true">›</span></button>';
      }).join("");
      return '<div class="card lec-block"><div class="lec-cap"><span class="lec-cap-t">' +
        NOMBRES[curso] + ' · ' + del.length + (del.length === 1 ? ' clase' : ' clases') +
        '</span></div>' + filas + '</div>';
    }).join("");
    $$("[data-clase]").forEach(b => b.onclick = () => { location.hash = "#/leccion/" + b.getAttribute("data-clase"); });
  };
  pinta();
  const inp = $("#clasesBuscar");
  if (inp) inp.oninput = () => { texto = inp.value; pinta(); };
  $$(".clases-chip").forEach(ch => ch.onclick = () => {
    filtroCurso = ch.getAttribute("data-curso");
    $$(".clases-chip").forEach(x => {
      const on = x === ch;
      x.classList.toggle("on", on);
      x.setAttribute("aria-pressed", String(on));
    });
    pinta();
  });
}

/* Tarjeta de clase del tutor: todo el texto se escapa; la mnemotecnia
   es de MICABO y el literal cita su fuente. */
function claseTutorHtml(c, clave) {
  if (!c) return "";
    const li = arr => (arr || []).map(x => "<li>" + esc(x) + "</li>").join("");
    const preg = (c.preguntas || []).map((p, i) =>
      '<details class="acc" style="margin:8px 0"><summary>' + (i + 1) + ". " + esc(p[0]) +
      '</summary><div class="acc-body"><b>' + esc(p[1]) + "</b></div></details>").join("");
    return '<div class="card" id="lecClaseTutor" style="margin-top:14px;border:1px dashed var(--gold)">' +
      '<span class="badge badge-gold">Clase del tutor · ' + esc(c.minutos) + ' min</span>' +
      '<h3 style="margin:8px 0 4px">' + esc(c.titulo) + "</h3>" +
      '<p class="small muted" style="margin:0 0 8px">' + esc(c.peso) + "</p>" +
      "<p>" + esc(c.gancho) + "</p>" +
      '<h4 style="margin:12px 0 4px">Esquema</h4><ul class="tem-lista">' + li(c.esquema) + "</ul>" +
      (clave ? '<div style="margin:12px 0"><img src="img/esquemas/esquema-' + esc(clave.replace(/:/g, "-")) + '.svg" alt="Esquema organigrama de ' + esc(c.titulo) + '" loading="lazy" style="width:100%;height:auto;border:1px solid var(--gold);border-radius:12px;background:#f7f3e7">' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px"><a class="btn btn-gold btn-sm" style="min-height:44px;display:inline-flex;align-items:center" href="img/esquemas/esquema-' + esc(clave.replace(/:/g, "-")) + '.svg" download="micabo-esquema-' + esc(clave.replace(/:/g, "-")) + '.svg" aria-label="Descargar el esquema organigrama de ' + esc(c.titulo) + '">⬇️ Descargar esquema (organigrama)</a>' +
        '<a class="btn btn-ghost btn-sm" style="min-height:44px;display:inline-flex;align-items:center" href="img/esquemas/esquema-' + esc(clave.replace(/:/g, "-")) + '.svg" target="_blank" rel="noopener" aria-label="Ver en grande el esquema de ' + esc(c.titulo) + '">🔍 Ver en grande</a></div></div>' : "") +
      '<h4 style="margin:12px 0 4px">Literal que hay que fijar</h4><p>' + esc(c.literal) +
      '<br><span class="small muted">Fuente: ' + esc(c.fuente) + "</span></p>" +
      (c.mnemotecnia ? '<p class="truco-linea" style="margin:14px 0 4px">' + trucoBtnHtml(c.mnemotecnia, c.titulo) + "</p>" : "") +
      '<h4 style="margin:12px 0 4px">Trampa típica</h4><p>' + esc(c.trampa) + "</p>" +
      '<h4 style="margin:12px 0 4px">Recuperación activa</h4>' +
      '<p class="small muted">Responde en voz alta antes de abrir cada respuesta.</p>' + preg +
      '<p class="small muted" style="margin-top:10px"><b>Repaso espaciado:</b> ' + esc(c.repaso) + "</p></div>";
}

/* Ficha de un tema: leer · descargar · vídeo. Y, aparte, practicarlo. */
function vLeccion(clave) {
  const partes = (clave || "").split(":");
  const courseId = partes[0], nb = partes[1], nt = parseInt(partes[2], 10);
  const spec = courseId === "cabo" ? window.TEMARIO_CABO26
             : courseId === "cabo1" ? window.TEMARIO_CABO1
             : courseId === "perm" ? window.TEMARIO_PERM26 : null;
  if (!spec) { location.hash = "#/temario"; return; }
  /* Repaso intensivo: clase suelta, sin tema del temario detrás. */
  if (nb === "repaso") {
    const c = (window.CLASES_TUTOR || {})[clave] || null;
    if (!c) { location.hash = "#/clases"; return; }
    const nombres = { cabo: "Cabo", cabo1: "Cabo 1º", perm: "Permanencia" };
    view().innerHTML =
      '<div class="lec-top"><a class="back" href="#/clases" aria-label="Volver a clases">←</a>' +
        '<span class="small muted">' + nombres[courseId] + ' · Repaso intensivo ' + nt + '</span></div>' +
      '<h1 class="lec-h1">' + esc(c.titulo) + '</h1>' +
      claseTutorHtml(c, clave) + segCardHtml(clave, c.titulo) +
      '<p class="small muted center" style="margin:22px 0 6px"><a href="#/clases">← Volver a clases</a></p>';
    segActiva(clave, c.titulo, () => vLeccion(clave));
    return;
  }
  let bloque = null, tema = null;
  spec.bloques.forEach(b => {
    if (String(b.key || b.n) !== String(nb)) return;
    b.temas.forEach(t => { if (t.n === nt) { bloque = b; tema = t; } });
  });
  if (!tema) { location.hash = "#/temario"; return; }

  const B = bank(courseId);
  const pregTema = pregDeTema(courseId, bloque.key || bloque.n, tema.n, tema.banco);
  const nPreg = pregTema.length;
  const norm = tema.normativa ? '<p class="lec-norm"><b>Normativa</b> · ' + esc(tema.normativa) + '</p>' : "";
  const nota = tema.nota ? '<p class="lec-norm" style="font-style:italic">' + esc(tema.nota) + '</p>' : "";

  const teoBloque = (window.TEORIA || {})[bloque.teoriaKey] || {};
  /* la teoría pesa: se trae solo la del curso al abrir una ficha y se queda en caché */
  const teoFile = { cabo: "js/teoria-cabo.js", cabo1: "js/teoria-cabo1.js", perm: "js/teoria-perm.js" }[courseId];
  window.__teoCargados = window.__teoCargados || {};
  if (teoFile && !teoBloque[tema.n] && !window.__teoCargados[courseId] && !window.__teoCargando) {
    window.__teoCargando = courseId;
    const sc = document.createElement("script");
    sc.src = teoFile;
    sc.onload = () => { window.__teoCargados[courseId] = true; window.__teoCargando = false; if (location.hash.indexOf("#/leccion/") === 0) render(); };
    sc.onerror = () => { window.__teoCargando = false; };
    document.head.appendChild(sc);
  }
  const textoTeoria = tema.teoria || teoBloque[tema.n] || "";
  /* lista de contenidos: si el temario no la trae, se saca de los apartados de la teoría */
  const listaCont = (() => {
    if ((tema.contenidos || []).length) return tema.contenidos;
    const out = [], re = /<h[34][^>]*>(.*?)<\/h[34]>/g;
    let m;
    while ((m = re.exec(textoTeoria)) && out.length < 8) {
      const t = m[1].replace(/<[^>]+>/g, "").trim();
      if (t && !/^TEMA\s+\d+/i.test(t)) out.push(t);
    }
    return out;
  })();
  const contenidos = listaCont.map(c => '<li>' + esc(c) + '</li>').join("");
  const teoria = textoTeoria
    ? '<div class="tem-teoria">' + textoTeoria + '</div>'
    : (window.__teoCargando
        ? '<p class="small muted lec-pend">📖 Trayendo la teoría del tema…</p>'
        : '<p class="small muted lec-pend">📝 La teoría de este tema está en preparación. Mientras tanto tienes los contenidos y puedes descargarlos.</p>');

  /* Clase del tutor (js/clases-tutor.js): solo si este tema tiene clase creada.
     Todo el texto se escapa; la mnemotecnia es de MICABO y el literal cita su fuente. */
  const claseObj = (window.CLASES_TUTOR || {})[courseId + ":" + (bloque.key || bloque.n) + ":" + tema.n] || null;
  const claseTutor = claseTutorHtml(claseObj, courseId + ":" + (bloque.key || bloque.n) + ":" + tema.n);

  const videoUrl = (claseObj && claseObj.video) || tema.video || "";
  const videoCard = videoCardHtml(videoUrl, (claseObj && claseObj.titulo) || tema.titulo);
  const video = videoCard
    ? '<button type="button" class="lec-acc" id="lecVideoChip"><span class="lec-ico">▶️</span><b>Ver el vídeo</b><small>Sin cargar hasta tocarlo</small></button>'
    : '<span class="lec-acc off"><span class="lec-ico">▶️</span><b>Vídeo</b><small>Próximamente</small></span>';

  view().innerHTML =
    '<div class="lec-top"><a class="back" href="#/temario" aria-label="Volver al temario">←</a>' +
      '<span class="small muted">' + (bloque.cap ? "Cap. " + bloque.cap + " · " : "") + 'Bloque ' + (ROMANOS[bloque.n] || bloque.n) + ' · ' + esc(bloque.titulo) + '</span></div>' +
    '<h1 class="lec-h1">Tema ' + tema.n + ' · ' + esc(tema.titulo) + '</h1>' +
    '<div class="lec-sub">' + norm + nota + '</div>' +
    '<div class="lec-acciones">' +
      '<button class="lec-acc" id="lecLeer"><span class="lec-ico">📖</span><b>Leer</b><small>' +
        (textoTeoria ? 'La teoría, aquí mismo' : 'Los contenidos del tema') + '</small></button>' +
      '<button class="lec-acc" id="lecDesc"><span class="lec-ico">⬇️</span><b>Descargar</b><small>Para imprimir o leer sin conexión</small></button>' +
      video +
    '</div>' +
    videoCard +
    claseTutor +
    (textoTeoria ? '' : teoria) +
    (contenidos ? '<div class="card" id="lecContenidos" style="margin-top:14px"><h3 style="margin-top:0">Qué vas a ver</h3><ul class="tem-lista">' + contenidos + '</ul></div>' : '') +
    (textoTeoria ? '<div id="lecTeoria">' + teoria + '</div>' : '') +
    segCardHtml(courseId + ":" + (bloque.key || bloque.n) + ":" + tema.n, tema.titulo) +
    (nPreg ? '<div class="lec-practica"><span class="small muted">Cuando lo tengas leído:</span>' +
      '<button class="btn btn-green btn-sm" id="lecTest">🎯 Practicar este tema · ' + nPreg + ' preguntas</button></div>' : '') +
    '<p class="small muted center" style="margin:22px 0 6px"><a href="#/temario">← Volver al temario</a></p>';

  const desc = $("#lecDesc");
  if (desc) desc.onclick = async () => {
    const temaConTeoria = Object.assign({}, tema, { teoria: textoTeoria || null });
    const uno = { bloques: [{ n: bloque.n, titulo: bloque.titulo, temas: [temaConTeoria] }], fuente: spec.fuente };
    const [qr, logo] = await Promise.all([window.qrDataURI(), window.logoDataURI ? window.logoDataURI() : ""]);
    const html = window.temarioDoc(window.specADoc(uno), "Tema " + tema.n + " · " + tema.titulo,
      "Bloque " + (ROMANOS[bloque.n] || bloque.n) + " · " + bloque.titulo + " · " + spec.fuente + " ·", qr, logo);
    descargaArchivo("a-la-orden-" + courseId + "-tema-" + (bloque.key || bloque.n) + "-" + tema.n + ".html", html, "text/html");
    segMarca(courseId + ":" + (bloque.key || bloque.n) + ":" + tema.n, "pdf", 1);
    toast("📄 Tema descargado y marcado en tu seguimiento");
  };
  activaVideoFacade(courseId + ":" + (bloque.key || bloque.n) + ":" + tema.n);
  segActiva(courseId + ":" + (bloque.key || bloque.n) + ":" + tema.n, tema.titulo, () => vLeccion(courseId + ":" + (bloque.key || bloque.n) + ":" + tema.n));
  const leer = $("#lecLeer");
  if (leer) leer.onclick = () => {
    const el = $("#lecTeoria") || $(("#lecContenidos"));
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const test = $("#lecTest");
  if (test) test.onclick = () => window.galonStart(hayTags(courseId)
    ? { course: courseId, filter: "ids", ids: pregTema.map(q => q.id), n: 30, mode: "study", label: "Tema " + tema.n + " · " + tema.titulo }
    : { course: courseId, filter: "temas", topics: tema.banco, n: 30, mode: "study", label: "Tema " + tema.n + " · " + tema.titulo });
}

/* =====================================================================
   CONVOCATORIA — su propia sección, separada del temario
   ===================================================================== */
/* ---- v283 · ESTADO DE LA CONVOCATORIA, EN GRANDE -------------------------
   Un panel que dice en cada momento dónde estás: plazo abierto/cerrado,
   y una cuenta atrás en días hasta la fecha que de verdad importa.
   Si la fecha es una previsión (no publicada en el BOD) se marca como tal:
   nunca se hace pasar una estimación por un dato oficial. */
function diasHasta(iso) {
  if (!iso) return null;
  const p = String(iso).split("-").map(Number);
  if (p.length !== 3 || !p[0]) return null;
  const hoy = new Date();
  const a = Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  const b = Date.UTC(p[0], p[1] - 1, p[2]);
  return Math.round((b - a) / 86400000);
}
function fechaLarga(iso) {
  if (!iso) return "";
  const p = String(iso).split("-").map(Number);
  const M = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  return p[2] + " de " + M[p[1] - 1] + " de " + p[0];
}
/* v354 · semáforo de estado: color + icono + texto, orden abierto>próximo>cerrado */
function convEstadoMeta(curso){
  const k=(curso&&curso.estado&&curso.estado.clave)||"pendiente";
  const M={abierto:{rank:0,ico:"🟢",txt:"ABIERTO",cls:"conv-sem-abierto"},en_curso:{rank:0,ico:"🟢",txt:"EN CURSO",cls:"conv-sem-abierto"},pendiente:{rank:1,ico:"🟠",txt:"PRÓXIMO / PENDIENTE",cls:"conv-sem-pendiente"},cerrado:{rank:2,ico:"⚪",txt:"CERRADO",cls:"conv-sem-cerrado"}};
  return M[k]||M.pendiente;
}
function convFaseHito(h){
  const d=String(h.d||"");
  if(/pendiente/i.test(d)) return "proximo";
  const meses={ene:0,feb:1,mar:2,abr:3,may:4,jun:5,jul:6,ago:7,sep:8,oct:9,nov:10,dic:11};
  const m=d.match(/(\d{1,2})-(ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic)-(\d{4})/i);
  let futura=false;
  if(m){const hoy=new Date();const a=Date.UTC(hoy.getFullYear(),hoy.getMonth(),hoy.getDate());const b=Date.UTC(+m[3],meses[m[2].toLowerCase()],+m[1]);futura=b>a;}
  if(h.ahora) return futura?"proximo":"ahora";
  if(h.est||futura) return "proximo";
  return "hecho";
}
function convSiguiente(curso){
  const h=(curso.hitos||[]).find(x=>convFaseHito(x)!=="hecho")||null;
  return h?{k:h.k,d:h.d}:null;
}
function panelEstado(curso) {
  const e = curso.estado || {};
  const clases = { abierto: "conv-abierto", cerrado: "conv-cerrado", en_curso: "conv-curso", pendiente: "conv-pendiente" };
  const iconos = { abierto: "🟢", cerrado: "⚪", en_curso: "🟢", pendiente: "🟠" }; /* v355: mismo semáforo que selector/esencial */
  const cl = clases[e.clave] || "conv-pendiente";
  const ico = iconos[e.clave] || "🟠";

  /* --- cuenta atrás --- */
  let reloj = "";
  const cu = curso.cuenta;
  if (cu && cu.fecha) {
    const d = diasHasta(cu.fecha);
    const num = d == null ? "—" : (d > 0 ? d : (d === 0 ? "HOY" : 0));
    const unidad = d > 0 ? "días" : (d === 0 ? "" : "ya pasó");
    const etiquetaEst = cu.oficial
      ? '<span class="conv-ofi">FECHA OFICIAL</span>'
      : '<span class="conv-est">PREVISIÓN · no oficial</span>';
    reloj = '<div class="conv-reloj">' +
      '<div class="conv-reloj-lbl">' + esc(cu.etiqueta) + "</div>" +
      '<div class="conv-reloj-num">' + num + (unidad ? ' <small>' + unidad + "</small>" : "") + "</div>" +
      '<div class="conv-reloj-fecha">' + (d > 0 ? "para el " : "el ") + esc(fechaLarga(cu.fecha)) + "</div>" +
      etiquetaEst +
      (cu.nota ? '<div class="conv-reloj-nota">' + esc(cu.nota) + "</div>" : "") +
      "</div>";
  }

  const pasos = (curso.pasos || []).map((p, i) =>
    '<li class="conv-paso"><span class="conv-paso-n">' + (i + 1) + "</span>" +
    "<div><b>" + esc(p.k) + "</b><span>" + esc(p.d) + "</span></div></li>").join("");

  return '<div class="conv-hero ' + cl + '">' +
      '<div class="conv-hero-top"><span class="conv-estado">' + ico + " " + esc(e.titulo || "Estado") + "</span>" +
        '<span class="conv-cuando">' + esc(e.cuando || "") + "</span></div>" +
      '<div class="conv-hero-nom">' + esc(curso.nombre) + "</div>" +
      (function(){const m=convEstadoMeta(curso),sig=convSiguiente(curso);
        return '<div class="conv-esencial" aria-label="Lo esencial de la convocatoria">'+
        '<div><span>Estado</span><b>'+m.ico+' '+m.txt+'</b></div>'+
        '<div><span>Fecha clave</span><b>'+esc(e.cuando||"PENDIENTE")+'</b></div>'+
        '<div><span>Siguiente paso</span><b>'+esc(sig?sig.k+" · "+sig.d:"PENDIENTE de publicar")+'</b></div></div>';})() +
      (e.detalle ? '<p class="conv-hero-det">' + esc(e.detalle) + "</p>" : "") +
      '<div class="conv-acciones">' +
        '<button class="btn btn-gold btn-block" id="convDuda">💬 Preguntar una duda</button>' +
        '<button class="btn btn-ghost" id="convDocs">📄 Documentos</button>' +
        '<button class="btn btn-ghost" id="convPasos">✅ Qué tengo que hacer</button>' +
      "</div>" +
    "</div>" +
    (reloj ? reloj : "") +
    '<div class="card conv-pasos-card" id="convPasosCard"><h3>✅ Qué tienes que hacer</h3><ol class="conv-pasos">' + pasos + "</ol></div>";

  }

let convCursoVista = null;
function vConvocatoria() {
  const c = convCursoVista || state.course;
  const C = window.GALON_CONVOS || { cursos: [] };
  const curso = (C.cursos || []).filter(x => x.id === c)[0];

  let card = "";
  if (curso) {
    const hitos = curso.hitos.map(h => {
      const faseH = convFaseHito(h);
      const ico = faseH==="ahora" ? "⏳" : (faseH==="proximo" ? "📅" : "✅");
      const color = faseH==="ahora" ? "var(--gold)" : (faseH==="proximo" ? "var(--muted)" : "var(--ok)");
      const extra = h.extra ? '<div class="small" style="color:var(--muted);margin-top:2px">' + esc(h.extra) + "</div>" : "";
      const ref = h.ref ? '<div class="small" style="color:var(--muted);margin-top:2px">' + esc(h.ref) + "</div>" : "";
      const tilde = h.est && !/pendiente/i.test(String(h.d)) ? ' <span style="color:var(--muted)">~</span>' : "";
      const fase="conv-tl-"+faseH;
      const faseTxt=faseH==="ahora"?"AHORA":(faseH==="proximo"?(/pendiente/i.test(String(h.d))?"PRÓXIMO / PENDIENTE":"PRÓXIMO"):"HECHO");
      return '<li class="conv-tl-item '+fase+'">' +
        '<span class="conv-tl-dot" aria-hidden="true">' + ico + '</span><div><span class="conv-tl-fase">'+faseTxt+'</span><b>' + esc(h.k) + '</b>' +
        '<div style="color:' + color + ';font-weight:700;font-size:.92rem">' + esc(h.d) + tilde + "</div>" + ref + extra + "</div></li>";
    }).join("");
    /* v283: si hay panel de estado, esta tarjeta queda como línea de tiempo (sin repetir
       nombre y resumen, que ya van arriba) */
    card = (curso.estado
      ? '<div class="card" style="margin-top:12px"><h3>📅 Fechas clave</h3><p class="small muted" style="margin:4px 0 6px">' + esc(curso.resumen) + '</p><ul style="margin:0;padding:0">' + hitos + "</ul></div>"
      : '<div class="card" style="border-color:var(--gold)">' +
        '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap">' +
        '<h3 style="margin:0">' + esc(curso.nombre) + '</h3><span class="' + curso.badgeClass + '">' + esc(curso.badge) + '</span></div>' +
        '<p class="small" style="margin:8px 0 4px;color:var(--muted)">' + esc(curso.resumen) + "</p>" +
        '<ul class="conv-timeline">' + hitos + "</ul></div>");
  }

  const T = window.TEMARIO;
  let examen = "";
  if (c === "cabo" && T && T.examen) {
    const reparto = T.examen.reparto.map(r => '<div class="topic-row"><span>· ' + esc(r[0]) + '</span><b>' + r[1] + ' preg.</b></div>').join("");
    examen = '<div class="card" style="margin-top:12px"><h3>📋 La prueba, tal cual es</h3>' +
      '<p class="small">' + esc(T.examen.preguntas) + " · " + esc(T.examen.duracion) + "<br>" + esc(T.examen.formula) + "<br><b>Notas de corte:</b> " + esc(T.examen.cortes) + "</p>" +
      '<h3 style="margin-top:12px">Reparto real (examen feb-2026)</h3>' + reparto +
      '<p class="small muted" style="margin-top:8px">⚠️ La normativa militar pesa el 40 %: 20 de 50 preguntas.</p></div>';
  } else {
    const ex = (window.TEMARIO_EXAMEN_CURSO || {})[c];
    if (ex) examen = '<div class="card" style="margin-top:12px"><h3>' + esc(ex.titulo) + '</h3><p class="small">' + ex.lineas.map(l => "· " + esc(l)).join("<br>") + '</p><p class="small muted" style="margin-top:8px">' + esc(ex.fuente) + "</p></div>";
    /* Cabo 1º: el reparto oficial de la oposición, que es lo que más se pregunta */
    if (c === "cabo1") examen += '<div class="card" style="margin-top:12px"><h3>📋 Cómo se reparte el examen</h3>' +
      '<div class="topic-row"><span>· Formación militar</span><b>35 preg.</b></div>' +
      '<div class="topic-row"><span>· Formación sociocultural</span><b>15 preg.</b></div>' +
      '<div class="topic-row"><span>· Reserva (Formación militar)</span><b>5 preg.</b></div>' +
      '<p class="small muted" style="margin-top:8px">50 preguntas + 5 de reserva. Corrección: 0,20 por acierto y −0,05 por error.</p></div>';
  }

  /* documentos oficiales de convocatoria (separados de los del temario) */
  const BIB = (window.BIBLIO || []).filter(x => x.id === c)[0];
  const conv = BIB ? BIB.grupos.filter(g => /convocatoria/i.test(g.n)).reduce((a, g) => a.concat(g.docs), []) : [];
  const docs = conv.length ? '<div class="card" style="margin-top:12px"><h3>📄 Documentos oficiales</h3>' +
    '<p class="small muted" style="margin:4px 0 8px">Convocatoria, correcciones y anexos, tal como se publicaron.</p>' +
    conv.map(d => '<div class="bib-row"><span class="bib-t">' + esc(d.t) + ' <span class="muted">· ' + d.p + ' págs · ' + (d.s || "") + '</span></span>' +
      '<span class="bib-act"><a class="btn btn-sm btn-ghost" href="/pdf/temarios/' + encodeURIComponent(d.f) + '" target="_blank" rel="noopener" aria-label="Consultar">📖</a>' +
      '<a class="btn btn-sm btn-green" href="/pdf/temarios/' + encodeURIComponent(d.f) + '" download aria-label="Descargar">⬇️</a></span></div>').join("") + "</div>" : "";

  const orden=[...(C.cursos||[])].sort((a,b)=>convEstadoMeta(a).rank-convEstadoMeta(b).rank);
  const sel = '<p class="conv-sel-lbl">Tu curso primero · toca para ver otro procedimiento</p><div class="conv-sel" role="group" aria-label="Elegir curso">' +
    orden.map(x=>{const m=convEstadoMeta(x);const nom={cabo:"Cabo",cabo1:"Cabo 1º",perm:"Permanencia"}[x.id]||x.nombre;
      return '<button class="conv-sel-btn '+(c===x.id?"on":"")+'" data-convcurso="'+x.id+'" aria-pressed="'+(c===x.id)+'"><b>'+nom+(x.id===state.course?' · mi curso':'')+'</b><span class="conv-sem '+m.cls+'">'+m.ico+' '+m.txt+'</span></button>';}).join("") + "</div>";
  const dudas = store.get("convoDudasOff", "") === C.actualizado ? "" :
    '<div class="card" id="convoDudas" style="margin-top:12px;border-top:5px solid var(--gold)">' +
    '<div style="display:flex;justify-content:space-between;gap:10px"><b>🎖️ ¿Tienes dudas con tu convocatoria? Estoy aquí para ayudarte</b>' +
    '<button id="convoDudasX" aria-label="Cerrar" style="border:0;background:transparent;font-size:1.1rem;cursor:pointer;color:inherit">✕</button></div>' +
    '<p class="small muted" style="margin:6px 0">Soy el Sargento: busco en las fuentes cargadas de la academia (revisión ' + esc(C.actualizado || "—") + ') y te cito la fuente. Si algo no consta, te lo digo PENDIENTE, no me lo invento.</p>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
    ["¿Qué requisitos piden?","¿Hasta qué edad puedo presentarme?","¿Qué documentación necesito?","¿Cuáles son los plazos?","¿Cómo es el examen?","¿Cómo funciona el baremo?"].map(q =>
      '<button class="btn btn-ghost btn-sm" data-convduda="' + q + '">' + q + "</button>").join("") + "</div></div>";
  view().innerHTML = '<div class="view-head"><h1>Convocatoria</h1></div>' + sel +
    (curso ? panelEstado(curso) : "") +
    card + dudas + examen + docs +
    '<div class="card" style="margin-top:12px;border-left:5px solid var(--gold)"><div style="display:flex;gap:12px;align-items:flex-start">' +
      '<span style="font-size:1.6rem" aria-hidden="true">🧾</span>' +
      '<div><b>Asistente para rellenar la solicitud</b> <span class="badge badge-green">instancia + dossier</span>' +
      '<p class="small muted" style="margin:4px 0 8px">Preguntas paso a paso, checklist, instancia borrador rellena para revisar y firmar, y ruta de entrega con justificante, según la última convocatoria. Se queda solo en este dispositivo, no se envía a MICABO. MICABO prepara; la graba tu UCO en SIPERDEF/COT.</p>' +
      '<a class="btn btn-green btn-sm" href="#/asistente/' + c + '">Preparar mi solicitud →</a></div></div></div>' +
    '<div class="card" style="margin-top:12px"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center">' +
    '<div><b>¿Buscas lo que entra?</b><p class="small muted" style="margin:4px 0 0">Los ' + ({ cabo: 33, cabo1: 16, perm: 21 }[c] || "") + ' temas del programa están en el temario.</p></div>' +
    '<button class="btn btn-green btn-sm" id="irTemario">📖 Ir al temario</button></div></div>' +
    '<div class="card" style="margin-top:12px"><h3>🔔 Anti-obsoleto</h3><p class="small muted">Las fechas con <b>~</b> son previstas, según convocatorias anteriores. Las oficiales se publican en el BOD. Última revisión: <b>' + esc(C.actualizado || "—") + '</b>. Si sale convocatoria nueva, actualizamos esta ficha y avisamos en el canal del curso.</p></div>';

  const it = $("#irTemario"); if (it) it.onclick = () => location.hash = "#/temario";
  document.querySelectorAll("[data-convcurso]").forEach(b => b.onclick = () => { convCursoVista = b.dataset.convcurso; vConvocatoria(); }); /* v335: ver otra ficha no cambia tu curso ni el aviso */
  const dx = $("#convoDudasX"); if (dx) dx.onclick = () => { store.set("convoDudasOff", C.actualizado); const el = $("#convoDudas"); if (el) el.remove(); };
  document.querySelectorAll("[data-convduda]").forEach(b => b.onclick = () => {
    const txt = "Duda sobre la convocatoria de " + (curso ? curso.nombre : "mi curso") + ": " + b.dataset.convduda + " Responde solo con lo que conste en las fuentes cargadas citando fuente y fecha; si no consta, dilo PENDIENTE.";
    if (typeof window.abrirChat === "function") window.abrirChat(txt);
    else toast("Abre el chat del Sargento (abajo a la derecha) y pregúntamelo ahí 🎖️");
  });

  /* v283 · botones del panel de estado */
  const bd = $("#convDuda");
  if (bd) bd.onclick = () => {
    const nom = curso ? curso.nombre : "mi curso";
    const txt = "Tengo una duda sobre la convocatoria de " + nom +
      ": ¿qué requisitos piden, hasta qué edad puedo presentarme y qué documentación tengo que aportar?";
    if (typeof window.abrirChat === "function") window.abrirChat(txt);
    else toast("Abre el chat del Sargento (abajo a la derecha) y pregúntamelo ahí 🎖️");
  };
  const bp = $("#convPasos");
  if (bp) bp.onclick = () => { const el = $("#convPasosCard"); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const bdocs = $("#convDocs");
  if (bdocs) bdocs.onclick = () => {
    const el = [...document.querySelectorAll(".card h3")].find(h => /Documentos oficiales/i.test(h.textContent));
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    else toast("Los documentos oficiales de este curso aún no están cargados");
  };
}

/* ---- TEMARIO ---- */
function biblioOficial() {
  const BIB = window.BIBLIO || [];
  if (!BIB.length) return "";
  return (function () {
    const totalD = BIB.reduce((s, c) => s + c.grupos.reduce((s2, g) => s2 + g.docs.length, 0), 0);
    const totalP = BIB.reduce((s, c) => s + c.grupos.reduce((s2, g) => s2 + g.docs.reduce((s3, d) => s3 + (d.p || 0), 0), 0), 0);
    return '<details class="acc" id="biblio" open style="margin-bottom:12px"><summary>📖 <b>Biblioteca oficial · consultar y descargar</b> <span class="badge">' + totalD + " documentos · " + totalP.toLocaleString("es-ES") + " págs · v" + (window.APPV || "?") + '</span></summary><div class="acc-body">' +
      '<p class="small muted" style="margin:6px 0">Los temarios oficiales del Rincón de Tropa, ordenados tal cual la carpeta original: entra a tu curso y <b>descarga solo lo que necesites</b> (📖 leer aquí · ⬇️ descargar PDF).</p>' +
      BIB.map(c => {
        const np = c.grupos.reduce((s2, g) => s2 + g.docs.length, 0);
        return '<details class="acc"' + (state.course === c.id ? " open" : "") + ' style="margin-top:8px"><summary>🎓 <b>' + esc(c.n) + '</b> <span class="badge">' + np + ' docs</span></summary><div class="acc-body">' +
          c.grupos.map(g => '<p class="small muted" style="margin:8px 0 2px;font-weight:800;color:var(--gold)">' + esc(g.n) + "</p>" +
            g.docs.map(d => '<div class="bib-row"><span class="bib-t">' + esc(d.t) + ' <span class="muted">· ' + d.p + ' págs · ' + (d.s || "") + '</span></span>' +
              '<span class="bib-act"><a class="btn btn-sm btn-ghost" href="/pdf/temarios/' + encodeURIComponent(d.f) + '" target="_blank" rel="noopener" aria-label="Consultar">📖</a>' +
              '<a class="btn btn-sm btn-green" href="/pdf/temarios/' + encodeURIComponent(d.f) + '" download aria-label="Descargar">⬇️</a></span></div>').join("")).join("") +
          "</div></details>";
      }).join("") + "</div></details>";
  })();
}
function vTemario() {
  /* Temarios oficiales por temas: la convocatoria vive en su propia vista */
  if (state.course === "cabo" && window.TEMARIO_CABO26) { vTemarioOficial("cabo", window.TEMARIO_CABO26); return; }
  if (state.course === "cabo1" && window.TEMARIO_CABO1) { vTemarioOficial("cabo1", window.TEMARIO_CABO1); return; }
  if (state.course === "perm" && window.TEMARIO_PERM26) { vTemarioOficial("perm", window.TEMARIO_PERM26); return; }
  const T = window.TEMARIO;
  if (!T) { view().innerHTML = '<div class="view-head"><h1>Temario</h1></div><p class="small muted">Actualizando el temario… recarga en unos segundos.</p>'; return; }
  const esET = state.course === "cabo";
  const B = bank(state.course);

  /* ---- árbol de ramas: por grupos oficiales del curso, con contadores reales ---- */
  const grupos = (window.TEMARIO_GRUPOS && window.TEMARIO_GRUPOS[state.course]) || [];
  const orden = (window.TEMARIO_ORDEN && window.TEMARIO_ORDEN[state.course]) || {};
  const arbol = grupos.map((g, gi) => {
    const names = orden[g.k] || [];
    const presentes = names.filter(t => B.some(q => q.b === g.k && q.t === t));
    const extras = [...new Set(B.filter(q => q.b === g.k).map(q => q.t))].filter(t => presentes.indexOf(t) < 0).sort();
    const todos = presentes.concat(extras);
    if (!todos.length) return "";
    const total = todos.reduce((acc, t) => acc + B.filter(q => q.b === g.k && q.t === t).length, 0);
    const filas = todos.map(t => {
      const n = B.filter(q => q.b === g.k && q.t === t).length;
      return '<div class="topic-row"><span>· ' + esc(t) + ' <span class="muted">(' + n + ')</span></span><button class="btn btn-green btn-sm" data-tema="' + esc(t) + '" data-bk="' + g.k + '">🎯 Test</button></div>';
    }).join("");
    return '<details class="acc"><summary><b>' + esc(g.t) + '</b> <span class="badge">' + total + ' preg.</span></summary><div class="acc-body">' +
      (g.sub ? '<p class="small muted" style="margin:6px 0">' + esc(g.sub) + '</p>' : "") + filas +
      '<button class="btn btn-gold btn-sm" style="margin-top:8px" data-btest="' + g.k + '">🎯 Test del bloque (' + Math.min(total, 30) + ' preg.)</button>' +
      (state.course === "perm" && window.TEMARIO_PERM ? '<button class="btn btn-ghost btn-sm" style="margin-top:8px" data-tdoc="' + gi + '">📄 Dossier del bloque</button>' : "") +
      '</div></details>';
  }).join("");

  /* ---- tarjeta de examen propia de cada curso ---- */
  let examenCard = "";
  if (esET) {
    const reparto = T.examen.reparto.map(r => '<div class="topic-row"><span>· ' + esc(r[0]) + '</span><b>' + r[1] + ' preg.</b></div>').join("");
    examenCard = '<div class="card" style="border-color:var(--gold)"><h3>📋 El examen, tal cual es</h3>' +
      '<p class="small">' + esc(T.examen.preguntas) + " · " + esc(T.examen.duracion) + '<br>' + esc(T.examen.formula) + '<br><b>Notas de corte:</b> ' + esc(T.examen.cortes) + "</p>" +
      '<h3>Reparto real (examen feb-2026)</h3>' + reparto +
      '<p class="small muted" style="margin-top:8px">⚠️ <b>La normativa militar (Cap. 1) pesa el 40%</b>: 20 de 50 preguntas. Empieza por ahí.</p></div>';
  } else {
    const ex = (window.TEMARIO_EXAMEN_CURSO || {})[state.course];
    if (ex) examenCard = '<div class="card" style="border-color:var(--gold)"><h3>' + esc(ex.titulo) + '</h3><p class="small">' + ex.lineas.map(l => "· " + esc(l)).join("<br>") + '</p><p class="small muted" style="margin-top:8px">' + esc(ex.fuente) + '</p></div>';
  }

  /* ---- bloques oficiales con dossier (solo Cabo ET, agrupados por capítulo) ---- */
  let bloquesHtml = "";
  if (esET) {
    let lastCap = 0;
    bloquesHtml = T.bloques.map((b, i) => {
      let h = "";
      if (b.cap !== lastCap) { lastCap = b.cap; h = '<h3 style="margin:16px 0 6px">' + (b.cap === 1 ? "🟨 CAPÍTULO 1 · Formación general militar (~40% del examen)" : "🟩 CAPÍTULO 2 · Instrucción y combate") + '</h3>'; }
      const nIds = B.filter(q => b.temas.indexOf(q.t) >= 0).length;
      return h + '<details class="acc"' + (b.destacar ? " open" : "") + '><summary>' + (b.cap === 1 ? "🟨" : "🟩") + ' <b>' + esc(b.title) + '</b> <span class="badge">' + esc(b.peso) + "</span></summary><div class=\"acc-body\">" +
        '<p class="small muted" style="margin:6px 0">' + esc(b.intro) + "</p>" +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0">' +
        '<button class="btn btn-gold btn-sm" data-tdoc="' + i + '">⬇️ Dossier del bloque</button>' +
        (nIds ? '<button class="btn btn-green btn-sm" data-ttest="' + i + '">🎯 Test del bloque (' + nIds + ' preg.)</button>' : '<span class="badge badge-green">test en preparación</span>') +
        "</div>" +
        '<p class="small muted">Fuentes: ' + b.fuentes.map(f => '<a href="' + f.u + '" target="_blank" rel="noopener">' + esc(f.t) + "</a>").join(" · ") + "</p>" +
        "</div></details>";
    }).join("");
  }

  const comp = (esET ? '<details class="acc"><summary>🧰 <b>Cultura militar complementaria</b> <span class="badge">refuerzo</span></summary><div class="acc-body"><p class="small muted">No son bloques propios del temario de Cabo, pero consolidan base (y ayudan en Permanencia y Cabo 1º):</p>' +
    T.complementarias.map(t => { const n = B.filter(q => q.t === t).length; return n ? '<div class="topic-row"><span>· ' + esc(t) + ' <span class="muted">(' + n + ')</span></span><button class="btn btn-green btn-sm" data-ctema="' + esc(t) + '">🎯 Test</button></div>' : '<div class="topic-row"><span>· ' + esc(t) + '</span><span class="badge">pronto</span></div>'; }).join("") + "</div></details>" : "");

  const FUENTES = {
    perm: "Fuentes de tu temario: Anexo III de la O. DEF/1341/2017 · Res. 452/08724/26 (BOD nº 116, 17-jun-2026) · Material Jurídico-Social T1-T8 · Nota informativa 02-04-2025.",
    cabo1: "Fuentes de tu temario: Temario del curso (actualización abril-2026) · ME7-029 Inglés · ME7-030 Geografía e Historia · Formación común JUL-2022 · Manual COT.",
    cabo: "Estructura según el temario oficial de la oposición (MADOC, Rincón de Tropa) y el examen real de febrero de 2026 (convocatoria I/25)."
  }[state.course] || "";

  const cb1Card = (state.course === "cabo1" && window.TEMARIO_CB1) ?
    '<div class="card" style="margin-top:12px"><h3>📑 El curso, por fases</h3><p class="small muted" style="margin:4px 0 8px">Las 4 fases del curso de actualización, cada una con su dossier descargable.</p>' +
    window.TEMARIO_CB1.map((b, i) =>
      '<details class="acc"><summary><b>' + esc(b.title) + '</b> <span class="badge">' + esc(b.peso) + "</span></summary><div class=\"acc-body\">" +
      '<p class="small muted" style="margin:6px 0">' + esc(b.intro) + "</p>" +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0"><button class="btn btn-gold btn-sm" data-tdoc="' + i + '">⬇️ Dossier de la fase</button></div>' +
      "</div></details>").join("") + "</div>" : "";

  /* v270: el temario no lleva convocatoria ni biblioteca dentro.
     Las fechas, plazas, cortes y la fórmula están en #/convocatoria; los PDF, en #/biblio. */
  const biblioCard = '<div class="card" style="margin-top:12px;border-color:var(--gold)"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center">' +
    '<div><b>📅 Convocatoria y documentos</b><p class="small muted" style="margin:4px 0 0">Fechas, plazas, cortes y PDF oficiales: cada cosa en su sección.</p></div>' +
    '<span style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-green btn-sm" id="irConv2">Convocatoria</button><button class="btn btn-ghost btn-sm" id="irBib2">Biblioteca</button></span></div></div>';

  view().innerHTML = '<div class="view-head"><h1>Temario oficial · ' + esc(COURSES[state.course].name || COURSES[state.course].nombre) + "</h1></div>" + courseCards() + biblioCard +
    '<div class="card" style="margin-top:12px"><h3>🌳 Tu temario, por ramas</h3><p class="small muted" style="margin:4px 0 8px">Cada rama lleva su test: toca y entrena. Los contadores son reales (' + B.length.toLocaleString("es-ES") + ' preguntas auditadas en tu curso).</p>' + arbol + "</div>" +
    ((esET || state.course === "perm" || state.course === "cabo1") ? '<div class="card" style="margin-top:12px"><button class="btn btn-gold btn-block" id="btnTemTodo">⬇️ Descargar TEMARIO COMPLETO (imprimible)</button><p class="small muted" style="margin-top:6px">' + (esET ? "Se descarga un .html listo para abrir e imprimir como PDF: los 10 bloques, con lo que entra y lo esencial." : (state.course === "cabo1" ? "Se descarga un .html listo para abrir e imprimir como PDF: el curso completo por fases (oposición 35+15 · a distancia · presencial con sus módulos y UFs)." : "Se descarga un .html listo para abrir e imprimir como PDF: el programa oficial completo (3 bloques · 20 temas) con la normativa de cada tema.")) + '</p></div>' +
      '<div class="card" style="margin-top:12px"><h3>📑 Bloques oficiales, uno a uno</h3><p class="small muted" style="margin:4px 0 8px">Cada bloque del temario oficial con su dossier descargable y su test.</p>' + bloquesHtml + "</div>" + comp : "") +
    cb1Card + '<div class="card" style="margin-top:12px"><h3>🔔 Anti-obsoleto</h3><p class="small muted">' + esc(FUENTES) + ' Si cambia la norma o sale convocatoria nueva, actualizamos este dossier y avisamos en el canal de tu curso.</p></div>';
  bindCourses();
  const c2 = document.querySelector("#irConv2"); if (c2) c2.onclick = () => location.hash = "#/convocatoria";
  const b2 = document.querySelector("#irBib2"); if (b2) b2.onclick = () => location.hash = "#/biblio";
  const bt = document.querySelector("#btnTemTodo"); if (bt) bt.onclick = () => window.descargarTemarioCompleto();
  $$("[data-tdoc]").forEach(b => b.onclick = () => window.descargarBloque(parseInt(b.getAttribute("data-tdoc"), 10)));
  $$("[data-ttest]").forEach(b => b.onclick = () => {
    const bl = window.TEMARIO.bloques[parseInt(b.getAttribute("data-ttest"), 10)];
    window.galonStart({ course: state.course, filter: "temas", topics: bl.temas, n: 30, mode: "study", label: bl.title.replace(/^Bloque [IVX]+ · /, "") });
  });
  $$("[data-tema]").forEach(b => b.onclick = () => window.galonStart({ course: state.course, filter: "temas", topics: [b.getAttribute("data-tema")], n: 30, mode: "study" }));
  $$("[data-btest]").forEach(b => b.onclick = () => {
    const g = (window.TEMARIO_ORDEN[state.course] || {})[b.getAttribute("data-btest")] || [];
    window.galonStart({ course: state.course, filter: "temas", topics: g, n: 30, mode: "study", label: "Test de bloque" });
  });
  $$("[data-ctema]").forEach(b => b.onclick = () => window.galonStart({ course: state.course, filter: "tema", topic: b.getAttribute("data-ctema"), n: 30, mode: "study" }));
}

/* ---- RANKING ---- */
function vRanking() {
  const cu = window.cloudUser && window.cloudUser();
  const tu = cu ? cu.name : state.name + " (sin cuenta)";
  view().innerHTML = '<div class="view-head"><a class="back" href="#/mas">←</a><h1>Ranking global 🏆</h1></div>' +
    '<p class="small muted" id="rankNote">Datos 100% reales: XP sincronizado de las cuentas de MICABO. Cargando…</p><div id="rankGlobal"></div>' +
    (cu ? '<div class="card" style="margin-top:14px"><h3>📊 Tu XP</h3><div class="rank-row me"><span class="rank-pos">·</span><span><b>' + esc(tu) + '</b></span><span class="rank-xp">' + state.xp + ' XP</span></div><p class="small muted">Con cuenta: tu XP aparece en el ranking global al sincronizar.</p></div>' : '<div class="card" style="margin-top:14px"><p class="small muted">Estás viendo el ranking como invitado (solo alias, nunca nombres completos). <a href="#/cuenta">Gratis · Registro en 1 minuto</a> para entrar en el ranking global real.</p></div>');
  if (window.fetch) fetch("/api/ranking").then(r => r.ok ? r.json() : null).catch(() => null).then(api => {
    const box = $("#rankGlobal");
    if (!box) return;
    if (!api || !api.users || !api.users.length) {
      box.innerHTML = '<p class="small muted">Aún no hay nadie con cuenta en el ranking. <a href="#/cuenta">Sé el primero de la historia</a>.</p>';
      const n = $("#rankNote"); if (n) n.textContent = "Datos 100% reales: XP sincronizado de las cuentas de MICABO.";
      return;
    }
    const on = ((window.GALON_ONLINE || {}).users || []);
    const detalle = ((window.GALON_ONLINE || {}).detalle || []);
    const cursoDe = nombre => { const d = detalle.find(x => x.name === nombre); return d ? d.curso : null; };
    box.innerHTML = api.users.map((r, i) => {
      const enLinea = on.indexOf(r.name) >= 0;
      const mismoCurso = (r.curso || cursoDe(r.name)) === state.course;
      const soyYo = cu && r.name === cu.name;
      return '<div class="rank-row"><span class="rank-pos">' + (i + 1) + '</span><span><b>' + esc(r.name) + "</b>" +
        (enLinea ? ' <span class="badge badge-green">🟢 en línea</span>' : "") +
        (r.curso ? ' <span class="badge">' + esc((COURSES[r.curso] || {}).badge || r.curso) + "</span>" : "") + "</span>" +
        '<span class="rank-xp">' + r.xp + " XP</span>" +
        (enLinea && mismoCurso && !soyYo ? '<button class="btn btn-gold btn-sm" data-retar="' + esc(r.name) + '">⚔️ Retar</button>' : "") +
        "</div>";
    }).join("") +
      '<p class="small muted" style="margin-top:8px">⚔️ Solo se reta a jugadores <b>en línea y de tu mismo curso</b>: las 10 preguntas salen de tu temario. Para invitar a un amigo, código por WhatsApp en el duelo o el trivial.</p>';
    $$("[data-retar]").forEach(btn => btn.onclick = async () => {
      if (!cu) { toast("Crea tu cuenta gratis para retar ⚔️"); location.hash = "#/cuenta"; return; }
      btn.disabled = true; btn.textContent = "Retando…";
      try {
        const r = await fetch("/api/duelo/retar", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ para: btn.getAttribute("data-retar"), curso: state.course }) });
        const v = await r.json();
        if (v.error) { toast(v.error); btn.disabled = false; btn.textContent = "⚔️ Retar"; return; }
        try { const m = JSON.parse(localStorage.getItem("galon_duelo_toks") || "{}"); if (v.token) { m[v.id] = v.token; localStorage.setItem("galon_duelo_toks", JSON.stringify(m)); } } catch (e) {}
        toast("⚔️ ¡Reto enviado a " + v.para + "! Juega tus 10 mientras responde");
        location.hash = "#/duelo";
      } catch (e) { toast("Sin conexión con el servidor"); btn.disabled = false; btn.textContent = "⚔️ Retar"; }
    });
    const n = $("#rankNote");
    if (n) n.innerHTML = "⚡ <b>" + api.total + "</b> reclutas con cuenta · " + (on.length ? "<b>" + on.length + "</b> en línea ahora mismo" : "nadie en línea en este instante") + " · sin bots, sin números inventados.";
  });
}

/* ---- BAREMO ---- */
function vBaremo() {
  view().innerHTML = '<div class="view-head"><a class="back" href="#/mas">←</a><h1>Calculadora de baremo 🧮</h1></div>' +
    '<div class="card"><span class="badge badge-gold">Cabo ET · orientativo</span><p class="muted small">El 50% de tu nota es el expediente (NC). Mueve los grupos y tu nota de examen (NO) para ver tu NCO.</p>' +
    '<div class="calc-grid"><div><label class="f">Grupo 1 · IPEC (40%): <span id="vG1">7.0</span></label><input type="range" id="g1" min="0" max="10" step="0.5" value="7">' +
    '<label class="f">Grupo 2 · Trayectoria (45%): <span id="vG2">6.0</span></label><input type="range" id="g2" min="0" max="10" step="0.5" value="6">' +
    '<label class="f">Grupo 3 · Formación (15%): <span id="vG3">5.0</span></label><input type="range" id="g3" min="0" max="10" step="0.5" value="5"></div>' +
    '<div><label class="f">Nota de examen NO (0-10): <span id="vNO">5.0</span></label><input type="range" id="gNO" min="0" max="10" step="0.1" value="5">' +
    '<div class="score-hero" style="margin-top:14px;padding:18px"><div class="small">NC = <b id="rNC">—</b> · NCO = (NC+NO)/2</div><div class="num" id="rNCO">—</div><div id="rMsg" class="small"></div></div></div></div></div>' + (window.BAREMO ? window.BAREMO.tarjetaHTML(state.course) : '');
  const upd = () => {
    const g1 = parseFloat($("#g1").value), g2 = parseFloat($("#g2").value), g3 = parseFloat($("#g3").value), no = parseFloat($("#gNO").value);
    $("#vG1").textContent = g1.toFixed(1); $("#vG2").textContent = g2.toFixed(1); $("#vG3").textContent = g3.toFixed(1); $("#vNO").textContent = no.toFixed(1);
    const nc = 0.4 * g1 + 0.45 * g2 + 0.15 * g3, nco = (nc + no) / 2;
    $("#rNC").textContent = nc.toFixed(2); $("#rNCO").textContent = nco.toFixed(2);
    $("#rMsg").innerHTML = nco >= 4.335 ? "✅ Por encima del corte I/25 (4,335)" : "⚠️ Bajo el corte I/25 (4,335): sube NO o expediente";
  };
  ["g1", "g2", "g3", "gNO"].forEach(id => $("#" + id).oninput = upd); upd();
}

/* ---- FÍSICAS ---- */
/* ---- FLASHCARDS (tipo ascensoacabo / Soldado Español) ---- */
let FC = null;
function vCards() {
  if (MFS) return vMazoEstudio();
  if (FC && FC.tab === "mios") return vMazos();
  if (!FC || FC.course !== state.course) {
    const todo = bank(state.course);
    const prio = shuffle(todo.filter(q => (memVal(state.fails, q) || 0) > 0))
      .concat(shuffle(todo.filter(q => !(memVal(state.fails, q) > 0) && !memVal(state.seen, q))))
      .concat(shuffle(todo.filter(q => !(memVal(state.fails, q) > 0) && memVal(state.seen, q))));
    FC = { course: state.course, deck: prio.slice(0, 20), i: 0, good: 0, bad: 0, flip: false, tab: "banco" };
  }
  const deck = FC.deck, q = deck[FC.i];
  if (!q) {
    if (!FC.cerrada) { FC.cerrada = 1; marcaDia(); save(); }
    view().innerHTML = '<div class="view-head"><a class="back" href="#/mas">←</a><h1>Flashcards 🃏</h1></div><div class="card center"><h3>¡Sesión completada!</h3><p>Sabías <b>' + FC.good + '</b> de ' + deck.length + ' tarjetas.</p><button class="btn btn-green" id="fcAgain">Otras 20</button> <a class="btn btn-ghost" href="#/fallos">Repasar fallos</a></div>';
    $("#fcAgain").onclick = () => { FC = null; vCards(); };
    return;
  }
  view().innerHTML =
    '<div class="view-head"><a class="back" href="#/mas">←</a><h1>Flashcards 🃏</h1><span class="badge" style="margin-left:auto">' + (FC.i + 1) + "/" + deck.length + '</span><button class="btn btn-ghost btn-sm" id="fcMios" style="margin-left:8px">✍️ Mis mazos</button></div>' +
    '<div class="t-progress" style="margin-bottom:12px"><i style="width:' + Math.round(100 * FC.i / deck.length) + '%"></i></div>' +
    '<div class="q-card"><div><span class="badge">' + esc(q.t) + '</span> <span class="pill-diff d' + q.d + '">' + diffLabel(q.d) + "</span></div>" +
    '<p class="q-text">' + esc(q.q) + "</p>" +
    (FC.flip ? '<div class="explain"><b>' + esc(q.o[q.a]) + "</b><br>" + esc(q.x) + '<span class="ref">📖 ' + esc(q.r) + "</span></div>" : "") + "</div>" +
    '<div class="t-nav" style="justify-content:center">' +
    (FC.flip
      ? '<button class="btn btn-green" id="fcGood">✅ La sabía</button><button class="btn btn-ghost" id="fcBad">❌ No la sabía</button>'
      : '<button class="btn btn-gold" id="fcFlip">Ver respuesta</button>') + "</div>";
  $("#fcMios").onclick = () => { FC.tab = "mios"; vCards(); };
  if (FC.flip) {
    $("#fcGood").onclick = () => { FC.good++; FC.i++; FC.flip = false; registraRespuesta(q, true, { xpOk: 1, capKey: "tarjetas", capMax: 30 }); state.cardsDone = (state.cardsDone || 0) + 1; if ((state.cardsDone || 0) >= 50) unlock("cards50"); save(); vCards(); };
    $("#fcBad").onclick = () => { FC.bad++; FC.i++; FC.flip = false; registraRespuesta(q, false, { xpKo: 0 }); vCards(); };
  } else $("#fcFlip").onclick = () => { FC.flip = true; vCards(); };
}

/* ---- MIS MAZOS (v190): flashcards propias del alumno, inspiración studappy —
   crear a mano + importación instantánea pegando texto (1 tarjeta por línea, separadores
   | ; TAB o " - ") + Lo sé/No lo sé con repaso de falladas. Cero IA, cero deps, offline.
   Viven en state.mazos (dispositivo; el sync cloud es selectivo y no las sube). ---- */
let MFS = null; /* sesión de estudio de un mazo propio */
function parseMazo(txt) {
  const TAB = String.fromCharCode(9);
  const out = [], skipped = [];
  String(txt || "").split(/\r?\n/).forEach(function (ln, ix) {
    const L = ln.trim();
    if (!L) return;
    let best = -1, blen = 1;
    for (const sep of ["|", ";", TAB, " - "]) {
      const p = L.indexOf(sep);
      if (p > 0 && (best < 0 || p < best)) { best = p; blen = sep.length; }
    }
    if (best < 0) { skipped.push(ix + 1); return; }
    const f = L.slice(0, best).trim(), b = L.slice(best + blen).trim();
    if (f && b) out.push({ f: f.slice(0, 240), b: b.slice(0, 240), ok: 0, ko: 0 });
    else skipped.push(ix + 1);
  });
  return { cards: out, skipped: skipped };
}
function vMazos() {
  const ms = state.mazos || (state.mazos = []);
  const tabs = '<div class="t-nav" style="margin-bottom:12px;gap:8px"><button class="btn btn-ghost" id="tabBanco">🏦 Banco oficial</button><button class="btn btn-gold" id="tabMios">✍️ Mis mazos</button></div>';
  let body;
  if (ms.length) {
    body = '<button class="btn btn-gold btn-block" id="mzNew">➕ Nuevo mazo</button>' +
      ms.map(function (m) {
        const t = m.cards.reduce(function (a, c) { a.ok += c.ok || 0; a.ko += c.ko || 0; return a; }, { ok: 0, ko: 0 });
        const n = t.ok + t.ko;
        return '<div class="card" style="margin-top:10px"><h3>🗂️ ' + esc(m.name) + "</h3>" +
          '<p class="small muted">' + m.cards.length + " tarjetas · " + (n ? Math.round(100 * t.ok / n) + "% de acierto en " + n + " repasos" : "sin repasar aún") + "</p>" +
          '<div class="t-nav" style="justify-content:flex-start"><button class="btn btn-green" data-est="' + esc(m.id) + '">Estudiar</button>' +
          '<button class="btn btn-ghost" data-add="' + esc(m.id) + '">➕ Tarjetas</button>' +
          '<button class="btn btn-ghost" data-del="' + esc(m.id) + '">🗑️</button></div></div>';
      }).join("");
  } else {
    body = '<button class="btn btn-gold btn-block" id="mzNew">➕ Crear mi primer mazo</button>' +
      '<div class="card" style="margin-top:10px"><p><b>Tus tarjetas, tus reglas.</b> Artículos, cifras, vocabulario de inglés… lo que se te resista.</p>' +
      '<p class="small muted">Importación instantánea: pega una tarjeta por línea separando pregunta y respuesta con <b>|</b>, <b>;</b> o <b> - </b>. Ejemplos:<br>¿Art. 21 LO 9/2011? | Derecho al descanso…<br>Coronel manda en… - Regimiento</p>' +
      '<p class="small muted">Se quedan en tu dispositivo (por ahora): ni cuentas ni servidores. Tu cuaderno es tuyo.</p></div>';
  }
  view().innerHTML = '<div class="view-head"><a class="back" href="#/mas">←</a><h1>Flashcards 🃏</h1></div>' + tabs + body;
  $("#tabBanco").onclick = () => { FC = null; vCards(); };
  $("#mzNew").onclick = () => vMazoForm(null);
  $$("[data-est]").forEach(b => b.onclick = () => {
    const m = ms.find(x => x.id === b.getAttribute("data-est"));
    if (!m || !m.cards.length) { toast("Ese mazo no tiene tarjetas"); return; }
    MFS = { id: m.id, order: shuffle(m.cards.map((c, i) => i)), i: 0, good: 0, bad: 0, flip: false, miss: [] };
    vCards();
  });
  $$("[data-add]").forEach(b => b.onclick = () => vMazoForm(b.getAttribute("data-add")));
  $$("[data-del]").forEach(b => b.onclick = async () => {
    const m = ms.find(x => x.id === b.getAttribute("data-del"));
    if (m && await micaboConfirm("¿Borrar el mazo «" + m.name + "» con sus " + m.cards.length + " tarjetas? No hay vuelta atrás.",{titulo:"Borrar mazo",ok:"Borrar",peligro:true})) {
      state.mazos = ms.filter(x => x.id !== m.id); save(); toast("Mazo borrado"); vCards();
    }
  });
}
function vMazoForm(editId) {
  const m = editId ? (state.mazos || []).find(x => x.id === editId) : null;
  view().innerHTML = '<div class="view-head"><a class="back" href="#/cards"><span id="mzBack">←</span></a><h1>' + (m ? "➕ Tarjetas: " + esc(m.name) : "Nuevo mazo ✍️") + "</h1></div>" +
    '<div class="card">' +
    (m ? "" : '<p style="margin:0 0 8px"><input id="mzName" type="text" maxlength="40" placeholder="Nombre del mazo (p. ej. Inglés ME7-029)" style="width:100%"></p>') +
    '<textarea id="mzTxt" rows="9" placeholder="Una tarjeta por línea. Separadores: | ; TAB o \" - \".&#10;¿Art. 21 LO 9/2011? | Derecho al descanso&#10;Coronel manda en… - Regimiento&#10;¿Who commands a squadron? ; The squadron leader" style="width:100%"></textarea>' +
    '<p class="small muted" id="mzCount" style="margin:6px 0">Pega, y listo: el separador de cada línea hace la tarjeta.</p>' +
    '<button class="btn btn-gold btn-block" id="mzSave">' + (m ? "Añadir al mazo" : "Crear mazo") + "</button></div>";
  const ta = $("#mzTxt");
  ta.oninput = () => { const r = parseMazo(ta.value); $("#mzCount").textContent = r.cards.length + " tarjetas listas" + (r.skipped.length ? " · " + r.skipped.length + " línea(s) sin separador se descartarán" : ""); };
  $("#mzSave").onclick = () => {
    const r = parseMazo(ta.value);
    if (!r.cards.length) { toast("No he podido sacar ninguna tarjeta: revisa los separadores"); return; }
    let name = m ? m.name : ($("#mzName").value || "").trim();
    if (!name) { toast("Ponle nombre al mazo"); return; }
    if (!m) {
      state.mazos = state.mazos || [];
      if (state.mazos.length >= 20) { toast("Máximo 20 mazos: borra alguno para crear más"); return; }
      state.mazos.push({ id: "mz" + Date.now().toString(36), name: name.slice(0, 40), cards: [], created: Date.now() });
    }
    const mm = m || state.mazos[state.mazos.length - 1];
    let extra = r.cards;
    if (mm.cards.length + extra.length > 200) { extra = extra.slice(0, 200 - mm.cards.length); toast("Tope de 200 tarjetas por mazo: recorto lo que sobre"); }
    mm.cards = mm.cards.concat(extra);
    save();
    toast(extra.length + " tarjetas guardadas" + (r.skipped.length ? " (" + r.skipped.length + " líneas descartadas)" : ""));
    MFS = null; FC = null; vCards();
  };
}
function vMazoEstudio() {
  const m = (state.mazos || []).find(x => x.id === MFS.id);
  if (!m) { MFS = null; return vMazos(); }
  if (MFS.i >= MFS.order.length) {
    const falladas = MFS.miss.length;
    view().innerHTML = '<div class="view-head"><a class="back" href="#/cards">←</a><h1>Flashcards 🃏</h1></div><div class="card center"><h3>¡Mazo completado!</h3>' +
      "<p>Sabías <b>" + MFS.good + "</b> de " + MFS.order.length + " tarjetas." + (falladas ? " Las " + falladas + " falladas vuelven a la carga." : " Sin fallos: así se hace.") + "</p>" +
      (falladas ? '<button class="btn btn-gold" id="mzMiss">Repasar solo las falladas</button> ' : "") +
      '<button class="btn btn-green" id="mzAgain">Otra ronda completa</button> <button class="btn btn-ghost" id="mzBack2">Mis mazos</button></div>';
    $("#mzAgain").onclick = () => { MFS = { id: m.id, order: shuffle(m.cards.map((c, i) => i)), i: 0, good: 0, bad: 0, flip: false, miss: [] }; vCards(); };
    $("#mzBack2").onclick = () => { MFS = null; FC = { tab: "mios" }; vCards(); };
    if (falladas) $("#mzMiss").onclick = () => { MFS.order = MFS.miss.slice(); MFS.i = 0; MFS.good = 0; MFS.bad = 0; MFS.flip = false; MFS.miss = []; vCards(); };
    return;
  }
  const idx = MFS.order[MFS.i], c = m.cards[idx];
  if (!c) { MFS = null; return vMazos(); }
  view().innerHTML = '<div class="view-head"><a class="back" href="#/cards">←</a><h1>Flashcards 🃏</h1><span class="badge" style="margin-left:auto">' + (MFS.i + 1) + "/" + MFS.order.length + '</span></div>' +
    '<div class="t-progress" style="margin-bottom:12px"><i style="width:' + Math.round(100 * MFS.i / MFS.order.length) + '%"></i></div>' +
    '<div class="q-card"><span class="badge">🗂️ ' + esc(m.name) + "</span>" +
    '<p class="q-text">' + esc(MFS.flip ? c.b : c.f) + "</p>" +
    (MFS.flip ? '<p class="small muted" style="margin:6px 0 0">↑ vuelve a pulsar la tarjeta para rellenar huecos si los hay</p>' : "") + "</div>" +
    '<div class="t-nav" style="justify-content:center">' +
    (MFS.flip
      ? '<button class="btn btn-green" id="mzGood">✅ La sabía</button><button class="btn btn-ghost" id="mzBad">❌ No la sabía</button>'
      : '<button class="btn btn-gold" id="mzFlip">Ver respuesta</button>') + "</div>";
  if (MFS.flip) {
    $("#mzGood").onclick = () => { MFS.good++; c.ok = (c.ok || 0) + 1; MFS.i++; MFS.flip = false; awardXP(1, "tarjetas", 30); state.cardsDone = (state.cardsDone || 0) + 1; if ((state.cardsDone || 0) >= 50) unlock("cards50"); save(); vCards(); };
    $("#mzBad").onclick = () => { MFS.bad++; c.ko = (c.ko || 0) + 1; MFS.miss.push(idx); MFS.i++; MFS.flip = false; save(); vCards(); };
  } else $("#mzFlip").onclick = () => { MFS.flip = true; vCards(); };
}
/* ---- EXÁMENES OFICIALES (tipo ANARO/InnoTest: banco de históricos) ---- */
function vExams() {
  /* v360: Exámenes tipo oficial (orden Juan 28-dic) + históricos por curso. */
  const exs = (window.OFFICIAL_EXAMS || []).filter(e => e.course === state.course);
  const ids = (window.EXAMEN_TIPO_OFICIAL_1 || {})[state.course] || [];
  const qs = ids.map(id => byId[id]).filter(Boolean);
  const FMT = {
    cabo: "50 preguntas + 5 de reserva · 70 min · 4 opciones<br>NO = (0,2 × aciertos) − (0,05 × errores) · aprobado: el menor entre 5 y media − desviación",
    cabo1: "Módulo Común: 35 de Formación Militar + 15 de Formación Sociocultural + 5 de reserva (de Formación Militar) · 60 min<br>NO = (0,2 × aciertos) − (0,05 × errores)",
    perm: "100 preguntas · 120 min · 4 opciones<br>P = Aciertos − Errores / 3 (los blancos no penalizan)"
  };
  const MIN = { cabo: 70, cabo1: 60, perm: 120 };
  view().innerHTML = '<div class="view-head"><a class="back" href="#/entrenar">←</a><h1>Exámenes tipo oficial 📜</h1></div>' + courseCards() +
    '<div class="card" style="margin-bottom:12px;border-color:var(--gold)"><span class="badge badge-gold">' + esc(COURSES[state.course].name) + ' · ' + formatoExamen(state.course) + '</span>' +
    '<p class="small">Exámenes tipo oficial: preguntas originales de MICABO con el formato, tiempo y corrección de la convocatoria oficial. No son los exámenes reales de años anteriores ni tienen aval oficial; sirven para entrenar como el día del examen. Contenido según normativa vigente a 28-12-2026.</p>' +
    '<p class="small"><b>Examen tipo oficial 1</b> · ' + qs.length + ' preguntas equilibradas por temas y dificultad, sin repetir.<br>' + (FMT[state.course] || "") + '</p>' +
    (qs.length ? '<button class="btn btn-green btn-block" id="exTipo1">Empezar examen tipo oficial 1 (' + MIN[state.course] + ' min)</button>' : '<p class="small muted">Selección en preparación.</p>') + '</div>' +
    (exs.length
      ? '<h3 style="margin:16px 0 8px">Cuadernillos históricos</h3>' + exs.map(e => '<div class="card" style="margin-bottom:10px"><h3>📜 ' + esc(e.label) + '</h3><p class="small muted">' + esc(e.source) + '</p><button class="btn btn-ghost btn-block" data-ex="' + e.id + '">Hacer este examen (' + e.qs.length + ' preg.)</button></div>').join("")
      : '');
  const b1 = $("#exTipo1");
  if (b1) b1.onclick = () => startTest({ course: state.course, fixed: qs.slice(), mode: "exam", minutes: MIN[state.course], label: "Examen tipo oficial 1", simulacro: true });
  bindCourses();
  $$("[data-ex]").forEach(b => b.onclick = () => {
    const e = exs.find(x => x.id === b.getAttribute("data-ex"));
    startTest({ course: e.course, fixed: e.qs.map(q => Object.assign({}, q)), mode: "exam", minutes: Math.max(10, e.qs.length * 2), label: e.label, simulacro: true });
  });
}

/* ---- PLAN DE ESTUDIO (tipo FASPRO: programación guiada) ---- */
function vPlan() {
  const c = COURSES[state.course];
  const byBlock = {};
  state.history.forEach(h => { if (!h.byTopic) return; Object.keys(h.byTopic).forEach(t => { const q0 = BANK.find(q => q.c === state.course && q.t === t); const b = q0 ? q0.b : "?"; byBlock[b] = byBlock[b] || { ok: 0, n: 0 }; byBlock[b].ok += h.byTopic[t].ok; byBlock[b].n += h.byTopic[t].n; }); });
  const order = c.syllabus.slice().sort((a, b2) => (byBlock[a.code] ? byBlock[a.code].ok / byBlock[a.code].n : 0) - (byBlock[b2.code] ? byBlock[b2.code].ok / byBlock[b2.code].n : 0));
  const routine = ["Test del tema más flojo (15-20 preg.)", "Repaso de fallos 🧠", "Test del siguiente tema (15-20 preg.)", "Test del bloque completo", "Simulacro corto (25 preg.) + revisión"];
  const days = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
  let weeks = "";
  for (let w = 1; w <= 6; w++) {
    const focus = order[(w - 1) % order.length];
    weeks += '<details class="acc"' + (w === 1 ? " open" : "") + '><summary>Semana ' + w + " · " + esc(focus.title) + '</summary><div class="acc-body">' +
      days.map((d, i) => '<div class="topic-row"><span><b>' + d + "</b> · " + (i === 5 ? "Descanso o repaso ligero" : routine[i]) + '</span><span class="badge">30′</span></div>').join("") + "</div></details>";
  }
  view().innerHTML = '<div class="view-head"><a class="back" href="#/mas">←</a><h1>Plan de estudio 📅</h1></div>' +
    '<p class="small muted">Plan de 6 semanas para <b>' + esc(c.name) + "</b>: pone primero los bloques donde fallas más (según tus estadísticas).</p>" + weeks +
    '<div class="card" style="margin-top:12px"><p class="small muted">Método: sesiones de 30 min · 5 días/semana · un bloque completo los jueves y simulacro corto los viernes. En la versión final el plan se recalcula cada semana con IA según tus resultados.</p></div>';
}

/* ---- SONIDO (WebAudio, sin ficheros) ---- */
let AC = null;
function tone(f, d, type) {
  if (state.sound === false) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(), g = AC.createGain();
    o.connect(g); g.connect(AC.destination);
    o.type = type || "sine"; o.frequency.value = f;
    g.gain.setValueAtTime(0.12, AC.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + d);
    o.start(); o.stop(AC.currentTime + d);
  } catch (e) {}
}
function sfxGood() { tone(880, 0.15, "sine"); }
function sfxBad() { tone(170, 0.3, "sawtooth"); }
function fanfare() { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.18, "triangle"), i * 120)); }

/* ---- CONFETI ---- */
function confetti() {
  const colors = ["#c9971f", "#2e7d4f", "#e8d9a0", "#60a5fa", "#ef4444"];
  for (let i = 0; i < 42; i++) {
    const s = document.createElement("span");
    s.className = "cf";
    s.style.left = (Math.random() * 100) + "vw";
    s.style.background = colors[i % colors.length];
    s.style.animationDelay = (Math.random() * 0.6) + "s";
    s.style.animationDuration = (2 + Math.random() * 1.6) + "s";
    const sz = 6 + Math.random() * 7;
    s.style.width = sz + "px"; s.style.height = (sz * 0.6) + "px";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 4600);
  }
}

/* ---- COMPARTIR RESULTADO (viraje social) ---- */
window.shareResult = function () {
  if (!lastResult) return;
  const c = COURSES[lastResult.course];
  const txt = "🎖️ " + lastResult.score + "/" + lastResult.max + " en " + lastResult.label + " (" + c.badge + ") · Precisión " + lastResult.acc + "% · Entreno con MICABO, la academia de tropa";
  if (navigator.share) navigator.share({ title: "MICABO", text: txt }).catch(() => {});
  else if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => toast("Resultado copiado: pégalo donde quieras 📋")).catch(() => toast(txt));
  else toast(txt);
};

/* ---- LOGROS ---- */
const ACH = [
 { id: "first", icon: "🎖️", name: "Primer servicio", desc: "Completa tu primer test" },
 { id: "t10", icon: "🔁", name: "Recluta constante", desc: "Completa 10 tests" },
 { id: "clean", icon: "🧼", name: "Pase sin fallos", desc: "Un test de 10+ preguntas sin ningún error" },
 { id: "streak3", icon: "🔥", name: "Tres días seguidos", desc: "Racha de 3 días entrenando" },
 { id: "streak7", icon: "⚡", name: "Semana completa", desc: "Racha de 7 días entrenando" },
 { id: "xp500", icon: "💪", name: "Cabo de hierro", desc: "Acumula 500 XP" },
 { id: "xp2000", icon: "🪖", name: "Veterano", desc: "Acumula 2.000 XP" },
 { id: "nota8", icon: "🎯", name: "Nota de galón", desc: "80% o más en un simulacro" },
 { id: "duel1", icon: "⚔️", name: "Duelista", desc: "Gana tu primer duelo 1vs1" },
 { id: "cards50", icon: "🃏", name: "Baraja limpiada", desc: "Repasa 50 tarjetas sabidas" },
 { id: "ofi", icon: "📜", name: "Historiador", desc: "Completa un examen oficial histórico" },
 { id: "level5", icon: "🏅", name: "Nivel 5", desc: "Alcanza el nivel 5 de experiencia" },
 { id: "trivial1", icon: "🎡", name: "Quesito completo", desc: "Gana una partida de trivial" },
 { id: "maraton25", icon: "🏃", name: "Fondo de armario", desc: "25 aciertos en un maratón" },
 { id: "relevo1", icon: "🛡️", name: "Guardia relevada", desc: "Completa El relevo de la guardia" },
 { id: "cal90", icon: "🎯", name: "Instinto fino", desc: "Calibración del 90% en el relevo (20+ seguros)" },
 { id: "streak14", icon: "🔥", name: "Dos semanas", desc: "Racha de 14 días entrenando" },
 { id: "streak30", icon: "🌋", name: "Mes de guardia", desc: "Racha de 30 días entrenando" },
 { id: "mision1", icon: "🏅", name: "Misión cumplida", desc: "Completa una misión semanal" }
];
function unlock(id) {
  if (state.ach && state.ach[id]) return;
  state.ach = state.ach || {};
  state.ach[id] = Date.now();
  const a = ACH.find(x => x.id === id);
  if (a) toast(a.icon + " ¡Logro desbloqueado: " + a.name + "!");
  save();
}
function checkAch() {
  const hist = state.history;
  if (hist.length >= 1) unlock("first");
  if (hist.length >= 10) unlock("t10");
  if (state.streak >= 3) unlock("streak3");
  if (state.streak >= 7) unlock("streak7");
  if (state.xp >= 500) unlock("xp500");
  if (state.xp >= 2000) unlock("xp2000");
  if (level() >= 5) unlock("level5");
  if ((state.cardsDone || 0) >= 50) unlock("cards50");
  if (state.streak >= 14) unlock("streak14");
  if (state.streak >= 30) unlock("streak30");
  const jg = juegosState();
  if (jg.maratonBest >= 25) unlock("maraton25");
  if (jg.relevo && jg.relevo.partidas >= 1 && hist.some(h => h.mode === "Relevo de la guardia" && h.score >= 6)) unlock("relevo1");
  if (jg.relevo && jg.relevo.calN >= 20 && jg.relevo.calOk / jg.relevo.calN >= 0.9) unlock("cal90");
  const last = hist[hist.length - 1];
  if (last) {
    if (last.RA >= 10 && last.RE === 0) unlock("clean");
    if (last.acc >= 80 && /simulacro/i.test(last.mode || "")) unlock("nota8");
    if (/oficial/i.test(last.mode || "")) unlock("ofi");
  }
}

/* ---- VISTA LOGROS ---- */
function progresoLogro(id) {
  const hist = state.history, j = juegosState();
  const mapa = {
    first: [Math.min(1, hist.length), 1], t10: [Math.min(10, hist.length), 10],
    streak3: [Math.min(3, state.streak), 3], streak7: [Math.min(7, state.streak), 7],
    streak14: [Math.min(14, state.streak), 14], streak30: [Math.min(30, state.streak), 30],
    xp500: [Math.min(500, state.xp), 500], xp2000: [Math.min(2000, state.xp), 2000],
    cards50: [Math.min(50, state.cardsDone || 0), 50], level5: [Math.min(5, nivelInfo().n), 5],
    maraton25: [Math.min(25, j.maratonBest), 25],
    relevo1: [Math.min(1, (j.relevo || {}).partidas || 0), 1],
    cal90: [Math.min(20, (j.relevo || {}).calN || 0), 20]
  };
  return mapa[id] || null;
}
function parteSemanal() {
  const nv = nivelInfo(), j = juegosState();
  const temas = [...new Set(bank(state.course).map(q => temaMayor(state.course, q.t)))].map(maestriaTema);
  const dominados = temas.filter(m => m.estrellas === 3).length;
  const txt = "🛡️ Parte semanal MICABO · " + state.name + "\n" +
    "Nivel " + nv.n + " · " + nv.nombre + " · " + state.xp + " XP · racha " + state.streak + " días 🔥\n" +
    "Misiones: " + misionesSemana().map(m => (m.cobrada ? "✔" : m.prog + "/" + m.meta) + " " + m.t).join(" · ") + "\n" +
    "Temas dominados: " + dominados + "/" + temas.length + " · Entreno gratis en micabo.es";
  if (navigator.share) navigator.share({ title: "MICABO", text: txt }).catch(() => {});
  else if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => toast("Parte copiado: pégalo en tu grupo 📋")).catch(() => toast(txt));
  else toast(txt);
}
function diplomaMicabo() {
  const temas = [...new Set(bank(state.course).map(q => temaMayor(state.course, q.t)))].map(maestriaTema);
  if (!temas.every(m => m.estrellas === 3)) { toast("Diploma al dominar todos los temas (★★★): te faltan " + temas.filter(m => m.estrellas < 3).length); return; }
  const html = "<!doctype html><html lang='es'><head><meta charset='utf-8'><title>Diploma MICABO</title>" +
    "<style>body{font-family:Georgia,serif;background:#f3efe3;color:#1d2a21;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0}" +
    ".d{border:6px double #c9971f;background:#fffdf6;padding:48px 56px;text-align:center;max-width:640px}h1{color:#143d26}small{color:#5f6f63}</style></head><body><div class='d'>" +
    "<p>🛡️ MICABO · Academia de Tropa</p><h1>Diploma de dominio</h1>" +
    "<p>Se reconoce a <b>" + esc(state.name) + "</b> el dominio de todos los temas de <b>" + esc(COURSES[state.course].name) + "</b> en MICABO.</p>" +
    "<p>" + new Date().toLocaleDateString("es-ES") + " · " + state.xp + " XP · racha " + state.streak + " días</p>" +
    "<small>Reconocimiento interno de MICABO, academia gratuita sin ánimo de lucro. Sin valor oficial ni administrativo.</small>" +
    "</div></body></html>";
  descargaArchivo("diploma-micabo-" + state.course + ".html", html, "text/html");
  toast("🎓 Diploma descargado");
}
function vLogros() {
  revisaMisiones();
  const got = Object.keys(state.ach || {}).length;
  const nv = nivelInfo(), j = juegosState();
  const orden = ACH.slice().sort((a, b) => {
    const pa = progresoLogro(a.id), pb = progresoLogro(b.id);
    const ra = state.ach && state.ach[a.id] ? 2 : pa ? 1 - pa[0] / pa[1] : 1;
    const rb = state.ach && state.ach[b.id] ? 2 : pb ? 1 - pb[0] / pb[1] : 1;
    return ra - rb;
  });
  view().innerHTML = '<div class="view-head"><a class="back" href="#/mas">←</a><h1>Logros 🏅</h1><span class="badge" style="margin-left:auto">' + got + "/" + ACH.length + '</span></div>' +
    '<div class="card" style="margin-bottom:12px"><div class="topic-row"><span>⭐ <b>Nivel ' + nv.n + " · " + esc(nv.nombre) + '</b></span><span class="badge">' + state.xp + ' XP</span></div>' +
    '<div class="t-progress" style="margin:8px 0 4px"><i style="width:' + nv.pct + '%"></i></div>' +
    '<p class="small muted" style="margin:0">' + (nv.siguiente ? "Te faltan " + nv.faltan + " XP para «" + esc(nv.siguiente) + "»" : "Nivel máximo") +
    " · 🔥 Racha " + state.streak + " días" + (j.protectores ? " · 🛡️ " + j.protectores + " protector(es)" : "") + "</p>" +
    '<div class="t-nav" style="margin-top:10px"><button class="btn btn-gold btn-sm" id="parteBtn">📣 Parte semanal</button>' +
    '<button class="btn btn-ghost btn-sm" id="diplomaBtn">🎓 Diploma de dominio</button></div></div>' +
    misionesHtml() +
    '<div class="t-progress" style="margin-bottom:12px"><i style="width:' + Math.round(100 * got / ACH.length) + '%"></i></div>' +
    '<div class="grid2">' + orden.map(a => {
      const on = state.ach && state.ach[a.id];
      const p = progresoLogro(a.id);
      return '<div class="card" style="opacity:' + (on ? 1 : 0.75) + '"><h3>' + a.icon + " " + esc(a.name) + (on ? ' <span class="badge badge-green">✔</span>' : "") + '</h3><p class="small muted">' + esc(a.desc) + "</p>" +
        (on ? '<p class="small muted">' + new Date(on).toLocaleDateString("es-ES") + "</p>"
          : p ? '<div class="t-progress" style="margin:6px 0 2px"><i style="width:' + Math.round(100 * p[0] / p[1]) + '%"></i></div><p class="small muted">' + p[0] + "/" + p[1] + "</p>" : "") + "</div>";
    }).join("") + "</div>" +
    maestriaHtml() +
    '<p class="small muted center" style="margin-top:10px">Comparte tus medallas en redes y reta a tu unidad 📣</p>';
  $("#parteBtn").onclick = parteSemanal;
  $("#diplomaBtn").onclick = diplomaMicabo;
}

/* ---- DUELO 1vs1: duelos REALES asíncronos (mismo examen, servidor compara) + entrenamiento contra la máquina ---- */
let D = null;
function nName(s) { return String(s || "").trim().toLowerCase(); }
/* lote 4: token de partida de invitado (se guarda en este dispositivo) */
function guardaTokDuelo(id, tok) { if (!id || !tok) return; try { const m = JSON.parse(localStorage.getItem("galon_duelo_toks") || "{}"); m[id] = tok; localStorage.setItem("galon_duelo_toks", JSON.stringify(m)); } catch (e) {} }
function tokDuelo(id) { try { return JSON.parse(localStorage.getItem("galon_duelo_toks") || "{}")[id] || null; } catch (e) { return null; } }
async function refrescaDuelos() {
  const cont = $("#misDuelos"); if (!cont) return;
  try {
    const r = await fetch("/api/duelo/mis?u=" + encodeURIComponent(state.name || ""));
    const d = await r.json();
    /* cobrar duelos terminados mientras esperabas (antes el XP se perdía) */
    (d.duelos || []).forEach(x => {
      if (x.estado !== "terminado" || x.mi == null) return;
      const j = juegosState();
      if (j.duelosCobrados[x.id]) return;
      j.duelosCobrados[x.id] = 1;
      const gano = x.ganador && nName(x.ganador) === nName(state.name), empate = !x.ganador;
      if (gano || empate) {
        const xp = awardXP(gano ? 30 : 10);
        if (gano) { unlock("duel1"); sumaSemana("duelosGanados"); }
        toast((gano ? "🏆 ¡Ganaste tu duelo contra " : "🤝 Empate en tu duelo contra ") + (x.rol === "de" ? x.para : x.de) + "! +" + xp + " XP");
      }
      save();
    });
    if (!d.duelos || !d.duelos.length) { cont.innerHTML = '<span class="muted">Aún no tienes duelos reales. ¡Lanza el primero! 🚀</span>'; return; }
    cont.innerHTML = d.duelos.map(x => {
      if (x.estado === "terminado") {
        const gano = x.ganador && nName(x.ganador) === nName(state.name);
        return '<div class="topic-row" style="border-bottom:1px solid var(--line);padding:6px 0"><span>' + (gano ? "🏆" : "⚔️") + " <b>" + esc(x.de) + "</b> " + (x.mi == null ? "?" : x.mi) + "–" + (x.rival == null ? "?" : x.rival) + " <b>" + esc(x.para) + "</b> · " + (x.ganador ? "gana <b>" + esc(x.ganador) + "</b>" : "empate 🤝") + '</span></div>';
      }
      if (x.mi != null) return '<div class="topic-row" style="border-bottom:1px solid var(--line);padding:6px 0"><span>⏳ <b>' + esc(x.de) + '</b> vs <b>' + esc(x.para || "rival con código") + '</b> · esperando su resultado…</span></div>';
      const etiq = x.para ? '🔥 <b>' + esc(x.para) + '</b> ya está dentro' : (x.rol === "de" ? '⏳ esperando rival · tu código <b>' + esc(x.codigo || "…………") + '</b>' : '⚔️ <b>' + esc(x.de) + '</b> te reta · 10 preg');
      return '<div class="topic-row" style="border-bottom:1px solid var(--line);padding:6px 0"><span>' + etiq + '</span><button class="btn btn-gold btn-sm" data-jugar="' + x.id + '">Jugar ⚔️</button></div>';
    }).join("");
    $$("[data-jugar]").forEach(b => b.onclick = () => jugarDueloReal(b.getAttribute("data-jugar")));
  } catch (e) { cont.innerHTML = '<span class="muted">No se pudieron cargar tus duelos ahora mismo.</span>'; }
}
let duelosPrev = {};
let ultimoCreado = null;
async function crearCodigo() {
  const bot = $("#crearCodBtn"); if (bot) bot.disabled = true;
  try {
    const r = await fetch("/api/duelo/crear", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ de: state.name || "Anónimo", curso: state.course }) });
    const d = await r.json();
    if (!r.ok || !d.id) { toast(d.error || "No se pudo crear el duelo"); return; }
    guardaTokDuelo(d.id, d.token);
    ultimoCreado = d.id;
    pintarCodigo(d);
    refrescaDuelos();
  } catch (e) { toast("Servidor no disponible"); }
  finally { if (bot) bot.disabled = false; }
}
function pintarCodigo(d) {
  const cont = $("#zonaCodigo"); if (!cont) return;
  const url = location.origin + location.pathname + "#/duelo";
  const cName = (COURSES[state.course] || {}).name || state.course;
  const msg = "⚔️ ¡Me retas a un duelo de MICABO? 10 preguntas de " + cName + " para cada uno, mismo examen. Entra aquí: " + url + " — y usa mi código: " + d.codigo;
  cont.innerHTML = '<div class="card" style="margin-bottom:12px;border:1px solid #d4af37"><b>🎯 Reto creado · mismo examen para los dos</b>' +
    '<div style="font-size:2rem;font-weight:800;letter-spacing:.35em;text-align:center;font-family:ui-monospace,monospace;margin:10px 0">' + esc(d.codigo) + '</div>' +
    '<div class="t-nav" style="justify-content:center"><a class="btn btn-green" href="https://wa.me/?text=' + encodeURIComponent(msg) + '" target="_blank" rel="noopener">📲 Enviar por WhatsApp</a></div>' +
    '<p class="small muted center" style="margin:10px 0 0">' + (d.para ? '✅ <b>' + esc(d.para) + '</b> ya entró: a jugar desde tu lista ⬇️' : '⏳ Esperando a que tu rival entre el código (se actualiza solo)…') + '</p></div>';
}
async function buscarAzar() {
  const bot = $("#azarBtn"); if (bot) bot.disabled = true;
  try {
    const r = await fetch("/api/duelo/azar", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ jugador: state.name || "Anónimo", curso: state.course }) });
    const d = await r.json();
    if (!r.ok) { toast(d.error || "No se pudo buscar rival"); return; }
    guardaTokDuelo(d.duelo && d.duelo.id, d.duelo && d.duelo.token);
    if (d.matched) { toast("🎲 Rival encontrado: " + d.duelo.de); jugarDueloReal(d.duelo.id); return; }
    ultimoCreado = d.duelo.id; D = D || {}; D.azarId = d.duelo.id;
    const cont = $("#zonaAzar"); if (cont) cont.innerHTML = '<div class="card" style="margin-bottom:12px"><b>🎲 En cola…</b><p class="small muted" style="margin:6px 0">Te emparejamos en cuanto alguien busque partida (se actualiza solo; puedes cerrar la app).</p></div>';
    refrescaDuelos();
  } catch (e) { toast("Servidor no disponible"); }
  finally { if (bot) bot.disabled = false; }
}
async function unirPorCodigo() {
  const inp = $("#codInput"); if (!inp) return;
  const codigo = (inp.value || "").trim().toUpperCase();
  if (!codigo) { toast("Escribe el código que te han pasado"); return; }
  try {
    const r = await fetch("/api/duelo/unir", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ codigo, jugador: state.name || "Anónimo" }) });
    const d = await r.json();
    if (!r.ok) { toast(d.error || "Código no válido"); return; }
    guardaTokDuelo(d.id, d.token);
    toast("⚔️ Dentro: reta de " + d.de + " · 10 preg");
    jugarDueloReal(d.id);
  } catch (e) { toast("Servidor no disponible"); }
}
setInterval(async () => {
  if (!$("#misDuelos")) return;
  try {
    const r = await fetch("/api/duelo/mis?u=" + encodeURIComponent(state.name || ""));
    const d = await r.json();
    (d.duelos || []).forEach(x => {
      const p = duelosPrev[x.id];
      if (p && p.para == null && x.para != null) {
        if (D && D.azarId === x.id) { toast("🎲 Rival encontrado: " + x.para); jugarDueloReal(x.id); }
        else toast("⚔️ ¡" + x.para + " entró en tu duelo!");
      }
    });
    duelosPrev = {};
    (d.duelos || []).forEach(x => { duelosPrev[x.id] = x; });
    if (ultimoCreado && $("#zonaCodigo")) { const x = (d.duelos || []).find(y => y.id === ultimoCreado); if (x && x.rol === "de") pintarCodigo(x); }
    refrescaDuelos();
  } catch (e) {}
}, 5000);
async function jugarDueloReal(id) {
  try {
    const r = await fetch("/api/duelo/mis?u=" + encodeURIComponent(state.name || ""));
    const d = await r.json();
    const x = (d.duelos || []).find(y => y.id === id);
    if (!x) { toast("Ese duelo ya no existe"); return; }
    if (x.mi != null) { toast("Ya jugaste este duelo: espera al rival"); return; }
    let list = (x.ids || []).map(pid => byId[pid]).filter(Boolean);
    if (list.length < 10) list = list.concat(shuffle(bank(state.course)).slice(0, 10 - list.length));
    D = { online: x, rivalName: x.rol === "de" ? x.para : x.de, list, i: 0, me: 0, foe: 0, phase: "play" };
    vDuelo();
  } catch (e) { toast("No se pudo cargar el duelo"); }
}
async function finishOnline() {
  D.phase = "wait";
  try {
    const r = await fetch("/api/duelo/resultado", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: D.online.id, jugador: state.name, aciertos: D.me, token: tokDuelo(D.online.id) }) });
    const x = await r.json();
    if (!r.ok) { toast(x.error || "No se pudo registrar el resultado"); D = null; vDuelo(); return; }
    D.online = x;
    const win = x.estado === "terminado" && x.ganador && nName(x.ganador) === nName(state.name);
    const tie = x.estado === "terminado" && !x.ganador;
    let xpDuelo = 0;
    if (win || tie) { const j = juegosState(); if (!j.duelosCobrados[x.id]) { j.duelosCobrados[x.id] = 1; xpDuelo = awardXP(win ? 30 : 10); } }
    if (win) { unlock("duel1"); sumaSemana("duelosGanados"); setTimeout(confetti, 300); fanfare(); }
    marcaDia(); save();
    const rivalName = x.rol === "de" ? x.para : x.de;
    const msg = x.estado === "terminado" ? (win ? "¡Victoria! ⚔️ +" + xpDuelo + " XP" : tie ? "Empate 🤝 +" + xpDuelo + " XP" : "Derrota… revancha 💪") : "Puntuación registrada · esperando a " + rivalName + " ⏳";
    view().innerHTML = '<div class="view-head"><a class="back" href="#/entrenar">←</a><h1>Duelo 1vs1 ⚔️</h1></div>' +
      '<div class="score-hero"><span class="badge" style="background:rgba(255,255,255,.15);color:#ffe9a8">' + esc(x.de) + " vs " + esc(x.para) + '</span><div class="num">' + D.me + "/10</div><div><b>" + msg + "</b></div>" +
      (x.estado === "terminado" && x.rival != null ? '<div class="small" style="margin-top:6px;opacity:.85">Rival: ' + x.rival + "/10</div>" : "") + '</div>' +
      '<div class="t-nav" style="justify-content:center"><button class="btn btn-gold" id="dBack">Volver a duelos</button></div>';
    $("#dBack").onclick = () => { D = null; vDuelo(); };
  } catch (e) { toast("No se pudo registrar el resultado"); D = null; vDuelo(); }
}
function vDuelo() {
  const rivals = [
    { name: "Sdo. «Novato» Ruiz", acc: 0.6, emoji: "🌱", diff: "Fácil" },
    { name: "Cbo 1º «Zorro» Martín", acc: 0.78, emoji: "🦊", diff: "Medio" },
    { name: "Sge. «Lobo» Ortiz", acc: 0.9, emoji: "🐺", diff: "Difícil" },
    { name: "Stgo. «Cobra» Vargas", acc: 0.97, emoji: "💀", diff: "Extremo" },
    { name: "La Máquina «Oráculo»", acc: 0.995, emoji: "🤖", diff: "Imposible" }
  ];
  if (!D || D.phase === "pick") {
    view().innerHTML = '<div class="view-head"><a class="back" href="#/mas">←</a><h1>Duelo 1vs1 ⚔️</h1></div>' +
      introJuego({ kicker: "1 contra 1 · 5-10 preguntas", titulo: "El mismo examen que tu rival",
        texto: "Respondéis <b>las mismas preguntas</b>: gana quien más acierte. Contra la máquina son 5; contra un compañero, 10 y cada uno a su ritmo con un código.",
        pasos: [["⚔️ Elige rival", "En línea, código, azar o máquina."], ["❓ Responde", "Ves su acierto al momento."],
          ["🧠 Repaso", "Tus fallos van a tu memoria."], ["⭐ XP", "Según rival, una vez al día."]],
        recompensa: "Ganar un duelo real cuenta para tu misión semanal." }) +
      '<p class="small muted" style="margin:2px 0 8px">Juegas como <b>' + esc(state.name || "Anónimo") + '</b> · cámbialo en Más → Ajustes</p>' +
      '<div id="zonaCodigo"></div>' +
      '<div class="card" style="margin-bottom:12px"><b>🎯 Retar a un amigo</b>' +
      '<p class="small muted" style="margin:6px 0 10px">Generas un código, se lo mandas por WhatsApp y jugáis las mismas 10 preguntas. Cada uno responde cuando puede y el servidor compara.</p>' +
      '<button class="btn btn-gold" id="crearCodBtn" style="width:100%">Crear código ⚔️</button></div>' +
      '<div id="zonaAzar"></div>' +
      '<div class="card" style="margin-bottom:12px"><b>🎲 Contrincante al azar</b>' +
      '<p class="small muted" style="margin:6px 0 10px">Te emparejamos con el primer jugador que busque partida en este curso.</p>' +
      '<button class="btn btn-gold" id="azarBtn" style="width:100%">Buscar rival 🎲</button></div>' +
      '<div class="card" style="margin-bottom:12px"><b>🎫 ¿Tienes un código?</b>' +
      '<div style="display:flex;gap:8px;margin-top:8px"><input type="text" id="codInput" placeholder="ABC123" maxlength="6" autocapitalize="characters" style="flex:1;min-width:0;text-transform:uppercase;letter-spacing:.2em"><button class="btn btn-gold btn-sm" id="unirBtn">Unirme</button></div>' +
      '<div id="misDuelos" class="small" style="margin-top:10px"></div></div>' +
      '<div class="card" style="margin-bottom:12px"><b>🤖 Contra la máquina</b><p class="small muted" style="margin:6px 0 0">Si no hay jugadores, entrena contra la máquina: 5 preguntas de tu curso y 5 niveles, de <b>Fácil</b> a <b>Imposible</b>. XP según rival, una vez al día por rival.</p></div>' +
      rivals.map((r, i) => '<div class="card" style="margin-bottom:10px"><div class="topic-row"><span>' + r.emoji + " <b>" + esc(r.name) + '</b> <span class="badge">' + r.diff + " · " + Math.round(r.acc * 100) + '%</span></span><button class="btn btn-gold btn-sm" data-r="' + i + '">Reto</button></div></div>').join("");
    $("#crearCodBtn").onclick = crearCodigo;
    $("#azarBtn").onclick = buscarAzar;
    $("#unirBtn").onclick = unirPorCodigo;
    $("#codInput").addEventListener("keydown", e => { if (e.key === "Enter") unirPorCodigo(); });
    refrescaDuelos();
    $$("[data-r]").forEach(b => b.onclick = () => {
      const r = rivals[parseInt(b.getAttribute("data-r"), 10)];
      D = { rival: r, list: shuffle(bank(state.course)).slice(0, 5), i: 0, me: 0, foe: 0, phase: "play" };
      D.foeAns = D.list.map(() => Math.random() < r.acc);
      vDuelo();
    });
    return;
  }
  if (D.phase === "play") {
    const q = D.list[D.i];
    const rn = D.online ? D.rivalName : D.rival.emoji + " " + D.rival.name;
    const pct = D.online ? Math.round(D.i * 100 / D.list.length) : D.i * 20;
    view().innerHTML = '<div class="view-head"><a class="back" href="#/mas" id="duelQuit">✕</a><h1 style="font-size:1.05rem">vs ' + esc(rn) + '</h1><span class="badge" style="margin-left:auto">Tú ' + D.me + " – " + (D.online ? "⏳" : D.foe) + '</span></div>' +
      '<div class="t-progress" style="margin-bottom:12px"><i style="width:' + pct + '%"></i></div>' +
      '<div class="q-card"><div><span class="badge">' + esc(q.t) + '</span></div><p class="q-text">' + esc(q.q) + '</p><div id="dopts">' +
      q.o.map((op, i) => '<button class="opt" data-o="' + i + '"><b>' + "ABCD"[i] + ".</b> " + esc(op) + "</button>").join("") + '</div><div id="dres"></div></div>';
    $("#duelQuit").onclick = () => { D = null; };
    $$("#dopts .opt").forEach(btn => btn.onclick = () => {
      const i = parseInt(btn.getAttribute("data-o"), 10);
      const ok = i === q.a, foeOk = D.foeAns ? D.foeAns[D.i] : false;
      D.xpSesion = (D.xpSesion || 0) + registraRespuesta(q, ok);
      if (ok) { D.me++; sfxGood(); } else sfxBad();
      if (foeOk) D.foe++;
      $$("#dopts .opt").forEach((b2, j) => { b2.disabled = true; if (j === q.a) b2.classList.add("ok"); else if (j === i) b2.classList.add("ko"); });
      $("#dres").innerHTML = '<div class="explain">Tú: ' + (ok ? "✅" : "❌") + (D.online ? "" : " · Rival: " + (foeOk ? "✅" : "❌")) + '</div><div class="t-nav" style="margin-top:10px"><button class="btn btn-green" id="dNext">' + (D.i < D.list.length - 1 ? "Siguiente →" : "Ver resultado 🏁") + "</button></div>";
      $("#dNext").onclick = () => {
        if (D.i < D.list.length - 1) { D.i++; vDuelo(); }
        else if (D.online) finishOnline();
        else {
          D.phase = "end";
          const premio = [10, 20, 30, 40, 60][rivals.indexOf(D.rival)] || 10;
          D.xpDuelo = D.me > D.foe ? awardXP(premio, "dueloMaquina:" + D.rival.name, premio)
            : D.me === D.foe ? awardXP(5, "dueloMaquina:" + D.rival.name, premio) : 0;
          if (D.me > D.foe) unlock("duel1");
          marcaDia(); save();
          vDuelo();
        }
      };
    });
  } else {
    const win = D.me > D.foe, tie = D.me === D.foe;
    if (win) { setTimeout(confetti, 300); fanfare(); }
    view().innerHTML = '<div class="score-hero"><span class="badge" style="background:rgba(255,255,255,.15);color:#ffe9a8">Duelo · ' + D.rival.emoji + " " + esc(D.rival.name) + '</span><div class="num">' + D.me + " – " + D.foe + "</div><div><b>" + (win ? "¡Victoria! ⚔️ +" + (D.xpDuelo || 0) + " XP" : tie ? "Empate 🤝 +" + (D.xpDuelo || 0) + " XP" : "Derrota… revancha 💪") + "</b></div></div>" +
      '<div class="t-nav" style="justify-content:center"><button class="btn btn-gold" id="dAgain">Otro duelo</button><button class="btn btn-ghost" id="dShare">Compartir 📣</button></div>';
    $("#dAgain").onclick = () => { D = null; vDuelo(); };
    const ds = $("#dShare"); if (ds) ds.onclick = () => window.shareDuel(); /* lote 4 CSP: sin onclick inline */
  }
}
window.shareDuel = function () {
  if (!D) return;
  const txt = D.me > D.foe
    ? "⚔️ Acabo de ganar mi duelo " + D.me + "-" + D.foe + " en MICABO, la academia de tropa. ¿Alguien me reta?"
    : "⚔️ Duelo " + D.me + "-" + D.foe + " en MICABO. La revancha es cuestión de honor. ¿Te apuntas?";
  if (navigator.share) navigator.share({ title: "MICABO", text: txt }).catch(() => {});
  else if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => toast("Texto copiado 📋")).catch(() => toast(txt));
  else toast(txt);
};


/* ---- EL RELEVO DE LA GUARDIA (juego original MICABO, v357) ----
   6 puestos (temas) que relevar con 2 aciertos cada uno. Preguntas
   intercaladas de fallos vivos, SRS vencidos y temas flojos; antes de
   responder marcas confianza (Seguro/Dudo) y lo fallado reaparece 3-5
   preguntas después hasta dominarlo. Entrena recuperación, intercalado
   y calibración: lo que decide arriesgar o dejar en blanco en el examen. */
let R = null;
function relevoPregunta(tema, usadas) {
  const pool = bank(state.course).filter(q => q.t === tema && !usadas[q.id]);
  if (!pool.length) return null;
  const due = pool.filter(q => { const r = memVal(state.srs, q); return r && r.due <= Date.now(); });
  const fallos = pool.filter(q => (memVal(state.fails, q) || 0) > 0);
  const nuevas = pool.filter(q => !memVal(state.seen, q));
  const fuente = fallos.length ? fallos : due.length ? due : nuevas.length ? nuevas : pool;
  return fuente[Math.floor(Math.random() * fuente.length)];
}
function nuevoRelevo() {
  const temas = {};
  bank(state.course).forEach(q => { temas[q.t] = temas[q.t] || { t: q.t, n: 0, fallos: 0 }; temas[q.t].n++; if ((memVal(state.fails, q) || 0) > 0) temas[q.t].fallos++; });
  const debil = weakTopics(state.course);
  const orden = Object.values(temas).filter(x => x.n >= 4)
    .sort((a, b) => (b.fallos - a.fallos) || ((debil.find(w => w.t === a.t) || { acc: 100 }).acc - (debil.find(w => w.t === b.t) || { acc: 100 }).acc));
  const puestos = shuffle(orden.slice(0, Math.min(10, orden.length))).slice(0, 6)
    .map(x => ({ t: x.t, ok: 0, meta: 2 }));
  const usadas = {}, cola = [];
  for (let ronda = 0; ronda < 2; ronda++) puestos.forEach((p, pi) => {
    const q = relevoPregunta(p.t, usadas);
    if (q) { usadas[q.id] = 1; cola.push({ q, puesto: pi, orden: shuffle([0, 1, 2, 3]) }); }
  });
  R = { puestos, cola, i: 0, usadas, confianza: null, respondida: null, puntos: 0, calOk: 0, calN: 0, total: 0, xpSesion: 0, fin: false };
}
function vRelevo() {
  if (!R && !window.__relevoOk) {
    view().innerHTML = '<div class="view-head"><a class="back" href="#/entrenar">←</a><h1>El relevo de la guardia 🛡️</h1></div>' +
      introJuego({ kicker: "Juego original MICABO · 5 minutos", titulo: "Releva los 6 puestos de tu temario",
        texto: "Cada puesto es un tema y pide <b>2 aciertos</b>. Antes de responder marcas <b>🎯 Seguro</b> o <b>🤔 Dudo</b>: así mides tu calibración, lo que decide arriesgar o dejar en blanco en el examen real. Lo que fallas <b>reaparece</b> a las pocas preguntas hasta dominarlo.",
        pasos: [["🛡️ 6 puestos", "Temas flojos y fallos primero."], ["🎯 Seguro/Dudo", "Puntos de guardia si aciertas seguro."],
          ["🔁 Reencuentro", "El fallo vuelve en la misma sesión."], ["📋 Parte final", "Tu calibración, en una frase."]],
        recompensa: "Hasta +70 XP por guardia completa." }) +
      '<button class="btn btn-green btn-block" id="relevoGo">▶ Montar la guardia</button>';
    $("#relevoGo").onclick = () => { window.__relevoOk = 1; vRelevo(); };
    return;
  }
  window.__relevoOk = 0;
  if (!R) nuevoRelevo();
  const relevados = R.puestos.filter(p => p.ok >= p.meta).length;
  if (R.fin || relevados >= R.puestos.length || R.i >= R.cola.length || R.total >= 40) {
    const completo = relevados >= R.puestos.length;
    if (!R.cerrado) {
      R.cerrado = 1;
      const j = juegosState();
      j.relevo = j.relevo || { partidas: 0, calOk: 0, calN: 0 };
      j.relevo.partidas++; j.relevo.calOk += R.calOk; j.relevo.calN += R.calN; if (completo) sumaSemana("relevos");
      R.xpFin = awardXP((completo ? 20 : 5) + R.puntos * 2, "relevo", 40);
      marcaDia();
      state.history.push({ d: Date.now(), course: state.course, mode: "Relevo de la guardia", n: R.total, acc: R.total ? Math.round(100 * R.puestos.reduce((s, p) => s + p.ok, 0) / R.total) : 0, score: relevados, RA: R.puestos.reduce((s, p) => s + p.ok, 0), RE: Math.max(0, R.total - R.puestos.reduce((s, p) => s + p.ok, 0)), BL: 0, byTopic: {}, byDiff: {} });
      if (state.history.length > 60) state.history = state.history.slice(-60);
      save(); checkAch();
      if (completo) { setTimeout(confetti, 300); fanfare(); }
    }
    const cal = R.calN ? Math.round(100 * R.calOk / R.calN) : null;
    view().innerHTML = '<div class="view-head"><a class="back" href="#/entrenar">←</a><h1>El relevo de la guardia 🛡️</h1></div>' +
      '<div class="score-hero"><span class="badge" style="background:rgba(255,255,255,.15);color:#ffe9a8">Parte de relevo · ' + esc(COURSES[state.course].badge) + '</span>' +
      '<div class="num">' + relevados + "/" + R.puestos.length + '</div>' +
      '<div><b>' + (completo ? "¡Guardia relevada! 🛡️" : "Relevo incompleto: la guardia sigue") + " · +" + (R.xpSesion + (R.xpFin || 0)) + ' XP</b></div>' +
      '<div class="small" style="margin-top:8px;opacity:.85">Puntos de guardia: ' + R.puntos + (cal != null ? " · Cuando dices «seguro» aciertas el " + cal + "%" : "") + '</div>' +
      '<div class="small" style="opacity:.7">' + (cal == null ? "Marca tu confianza en la próxima guardia para medir tu calibración." : cal >= 90 ? "Calibración de veterano: fíate de tu instinto." : cal >= 70 ? "Buena calibración: en examen, arriesga solo lo seguro." : "Te fías de más: en examen, lo dudoso déjalo en blanco.") + "</div></div>" +
      '<div class="card" style="margin:12px 0">' + R.puestos.map(p => '<div class="topic-row"><span>' + (p.ok >= p.meta ? "✅" : "🟨") + " <b>" + esc(p.t) + '</b></span><span class="badge">' + p.ok + "/" + p.meta + "</span></div>").join("") + "</div>" +
      '<div class="t-nav" style="justify-content:center"><button class="btn btn-gold" id="rAgain">Otra guardia</button><a class="btn btn-ghost" href="#/entrenar">Salir</a></div>';
    $("#rAgain").onclick = () => { R = null; vRelevo(); };
    return;
  }
  const item = R.cola[R.i], q = item.q, puesto = R.puestos[item.puesto];
  view().innerHTML = '<div class="view-head"><a class="back" href="#/entrenar" id="rQuit">✕</a><h1 style="font-size:1.05rem">Relevo de la guardia 🛡️</h1><span class="badge" style="margin-left:auto">' + relevados + "/" + R.puestos.length + " puestos · ⭐ " + R.puntos + "</span></div>" +
    '<div class="t-progress" style="margin-bottom:10px"><i style="width:' + Math.round(100 * R.puestos.reduce((s, p) => s + Math.min(p.ok, p.meta), 0) / (R.puestos.length * 2)) + '%"></i></div>' +
    '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px">' + R.puestos.map((p, pi) => '<span class="badge' + (p.ok >= p.meta ? " badge-green" : pi === item.puesto ? " badge-gold" : "") + '">' + (p.ok >= p.meta ? "✅ " : "") + esc(p.t) + " " + p.ok + "/" + p.meta + "</span>").join("") + "</div>" +
    '<div class="q-card"><div><span class="badge">Puesto · ' + esc(puesto.t) + '</span> <span class="pill-diff d' + q.d + '">' + diffLabel(q.d) + '</span></div>' +
    '<p class="q-text">' + esc(q.q) + "</p>" +
    (R.respondida == null
      ? '<p class="small muted" style="margin:4px 0 8px">Antes de responder: ¿cómo lo llevas?</p><div class="t-nav" style="justify-content:center;margin-bottom:10px">' +
        '<button class="btn ' + (R.confianza === "seguro" ? "btn-gold" : "btn-ghost") + '" id="rSeguro">🎯 Seguro</button>' +
        '<button class="btn ' + (R.confianza === "dudo" ? "btn-gold" : "btn-ghost") + '" id="rDudo">🤔 Dudo</button></div>'
      : "") +
    '<div id="ropts">' + item.orden.map((oi, pos) => '<button class="opt" data-o="' + oi + '"' + (R.confianza || R.respondida != null ? "" : " disabled") + '><b>' + "ABCD"[pos] + ".</b> " + esc(q.o[oi]) + "</button>").join("") + "</div>" +
    '<div id="rres"></div></div>';
  $("#rQuit").onclick = () => { R = null; };
  const bs = $("#rSeguro"), bd = $("#rDudo");
  if (bs) bs.onclick = () => { R.confianza = "seguro"; vRelevo(); };
  if (bd) bd.onclick = () => { R.confianza = "dudo"; vRelevo(); };
  if (R.respondida != null) {
    $$("#ropts .opt").forEach(b2 => { const j = parseInt(b2.getAttribute("data-o"), 10); b2.disabled = true; if (j === q.a) b2.classList.add("ok"); else if (j === R.respondida) b2.classList.add("ko"); });
    const ok = R.respondida === q.a;
    $("#rres").innerHTML = panelCorreccion(q, R.respondida, ok) +
      '<div class="t-nav" style="margin-top:10px"><button class="btn btn-green" id="rNext">Siguiente puesto →</button></div>';
    $("#rNext").onclick = () => { R.i++; R.confianza = null; R.respondida = null; vRelevo(); };
    return;
  }
  $$("#ropts .opt").forEach(btn => btn.onclick = () => {
    if (!R.confianza) { toast("Marca primero: ¿seguro o dudo?"); return; }
    const i = parseInt(btn.getAttribute("data-o"), 10), ok = i === q.a;
    R.respondida = i; R.total++;
    R.xpSesion += registraRespuesta(q, ok, { capKey: "relevoPreguntas", capMax: 30 });
    if (R.confianza === "seguro") { R.calN++; if (ok) { R.calOk++; R.puntos++; } else R.puntos = Math.max(0, R.puntos - 1); }
    if (ok) { puesto.ok++; sfxGood(); }
    else {
      sfxBad();
      /* lo fallado vuelve 3-5 preguntas después, opciones rebarajadas */
      const pos = Math.min(R.cola.length, R.i + 3 + Math.floor(Math.random() * 3));
      R.cola.splice(pos, 0, { q, puesto: item.puesto, orden: shuffle([0, 1, 2, 3]) });
      /* y una pregunta nueva del mismo puesto al final para poder relevarlo */
      const extra = relevoPregunta(puesto.t, R.usadas);
      if (extra) { R.usadas[extra.id] = 1; R.cola.push({ q: extra, puesto: item.puesto, orden: shuffle([0, 1, 2, 3]) }); }
    }
    vRelevo();
  });
}

/* ---- RETO DIARIO ---- */

/* ---- CÓMO SE JUEGA: explicación breve antes de cada juego (v402) ---- */
function introJuego(o) {
  return '<div class="card" style="margin-bottom:12px;border-color:var(--gold)">' +
    '<span class="badge badge-gold">' + esc(o.kicker) + "</span>" +
    "<h3 style=\"margin:8px 0 4px\">" + esc(o.titulo) + "</h3>" +
    '<p class="small" style="line-height:1.55">' + o.texto + "</p>" +
    '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin:10px 0">' +
    o.pasos.map(p => '<div style="background:var(--card2);border:1px solid var(--line);border-radius:12px;padding:9px 11px;font-size:.86rem;line-height:1.45"><b style="display:block">' + esc(p[0]) + "</b>" + esc(p[1]) + "</div>").join("") +
    "</div>" +
    '<p class="small muted" style="margin:0">🏆 ' + esc(o.recompensa) + "</p></div>";
}
function vDiario() {
  const done = retoHecho(state.course);
  if (done) {
    view().innerHTML = '<div class="view-head"><a class="back" href="#/entrenar">←</a><h1>Reto diario 🎯</h1></div><div class="score-hero"><div class="num">✔</div><div><b>¡Reto de hoy completado!</b></div><div class="small" style="margin-top:8px;opacity:.85">Vuelve mañana para mantener tu racha. Racha actual: ' + state.streak + ' días 🔥</div></div><div class="t-nav" style="justify-content:center"><a class="btn btn-green" href="#/entrenar">Seguir entrenando</a></div>';
    return;
  }
  if (!window.__retoOk) {
    view().innerHTML = '<div class="view-head"><a class="back" href="#/entrenar">←</a><h1>Reto diario 🎯</h1></div>' +
      introJuego({ kicker: "El de hoy · 3 minutos", titulo: "10 preguntas, las mismas para toda la tropa",
        texto: "Cada día, un reto nuevo de tu curso con temas mezclados y <b>2 refuerzos de tus fallos</b>. Se corrige al momento, con explicación y fuente.",
        pasos: [["🎯 Responde", "10 preguntas, sin reloj."], ["🧠 Aprende", "Cada fallo entra en tu repaso."],
          ["🔥 Racha", "Completarlo mantiene tu racha."], ["⭐ XP", "+30 extra al terminar."]],
        recompensa: "Mantén la racha: a los 7 días ganas un protector." }) +
      '<button class="btn btn-green btn-block" id="retoGo">▶ Empezar el reto de hoy</button>';
    $("#retoGo").onclick = () => { window.__retoOk = 1; vDiario(); };
    return;
  }
  window.__retoOk = 0;
  /* mismas 10 para todos hoy en este curso (semilla fecha+curso), temas
     intercalados y hasta 2 refuerzos personales de tus fallos vivos */
  let h = 2166136261; const clave = new Date().toDateString() + "|" + state.course;
  for (let i = 0; i < clave.length; i++) h = Math.imul(h ^ clave.charCodeAt(i), 16777619);
  let sem = h >>> 0;
  const rng = () => { sem = (sem + 0x6D2B79F5) | 0; let t = Math.imul(sem ^ sem >>> 15, 1 | sem); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const pool = bank(state.course).slice();
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); const t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
  const lista = [];
  while (lista.length < 10 && pool.length) {
    let ix = pool.findIndex(q => !lista.length || q.t !== lista[lista.length - 1].t);
    if (ix < 0) ix = 0;
    lista.push(pool.splice(ix, 1)[0]);
  }
  const fallos = shuffle(fallosVivos(state.course).filter(q => !lista.some(x => x.id === q.id))).slice(0, 2);
  fallos.forEach((q, i) => { lista[lista.length - 1 - i] = q; });
  startTest({ course: state.course, fixed: lista, mode: "study", label: "Reto diario", daily: true });
}

/* ---- TEST A LA CARTA ---- */
function vCustom() {
  const c = COURSES[state.course];
  const topics = [];
  c.syllabus.forEach(b => b.topics.forEach(t => topics.push(t)));
  view().innerHTML = '<div class="view-head"><a class="back" href="#/entrenar">←</a><h1>Test a la carta 🎛️</h1></div>' +
    '<div class="card">' +
    '<label class="f">Número de preguntas</label><select id="cN"><option value="10">10 preguntas</option><option value="25" selected>25 preguntas</option><option value="50">50 preguntas</option><option value="999">Todas las disponibles</option></select>' +
    '<label class="f">Preguntas de…</label><select id="cFilter"><option value="all">Todo el curso (mezcla)</option><option value="tema">Solo un tema</option><option value="bloque">Solo un bloque</option><option value="fallos">Solo mis fallos</option><option value="blancos">Solo las dejé en blanco</option><option value="nuevos">Solo las que nunca vi</option></select>' +
    '<label class="f">Tema (si aplica)</label><select id="cTopic">' + topics.map(t => '<option>' + esc(t) + '</option>').join("") + '</select>' +
    '<label class="f">Bloque (si aplica)</label><select id="cBlock">' + c.syllabus.map(b => '<option value="' + b.code + '">' + esc(b.title) + '</option>').join("") + '</select>' +
    '<label class="f">Dificultad</label><select id="cDiff"><option value="">Todas</option><option value="F">Solo fáciles</option><option value="M">Solo medias</option><option value="D">Solo difíciles</option></select>' +
    '<label class="f">Modo</label><select id="cMode"><option value="study">Estudio (corrección al instante)</option><option value="exam">Examen (solución al final)</option></select>' +
    '<label class="f">Tiempo</label><select id="cTime"><option value="off">Sin tiempo</option><option value="global">30 minutos en total</option><option value="perq">15 segundos por pregunta</option></select>' +
    '<button class="btn btn-green btn-block" id="cGo" style="margin-top:14px">Crear el test 🎯</button></div>';
  $("#cGo").onclick = () => {
    const filter = $("#cFilter").value, time = $("#cTime").value;
    startTest({
      course: state.course, filter: filter, topic: $("#cTopic").value, block: $("#cBlock").value,
      n: parseInt($("#cN").value, 10), mode: $("#cMode").value, diff: $("#cDiff").value || null,
      minutes: time === "global" ? 30 : undefined, perQ: time === "perq" ? 15 : undefined, label: "A la carta"
    });
  };
}

/* ---- REPASO ESPACIADO (Leitner/Anki) ---- */
let SR = null;
function srsDue(course) {
  const now = Date.now();
  return bank(course).filter(q => { const r = memVal(state.srs, q); return r && r.due <= now; });
}
function vSRS() {
  const due = srsDue(state.course);
  const inBox = srsDeCurso(state.course).length;
  const failsN = fallosVivos(state.course);
  if (!SR) {
    view().innerHTML = '<div class="view-head"><a class="back" href="#/entrenar">←</a><h1>Repaso espaciado 🧬</h1></div>' +
      '<div class="card" style="margin-bottom:12px"><p>El método de los que aprueban (Anki/Leitner): cada pregunta que dominas vuelve más tarde; la que fallas vuelve hoy. Cajas de 1 → 2 → 4 → 8 → 16 días.</p>' +
      '<div class="kpi-row"><div class="kpi"><b>' + due.length + '</b><span>Por repasar hoy</span></div><div class="kpi"><b>' + inBox + '</b><span>En el sistema</span></div><div class="kpi"><b>' + failsN.length + '</b><span>Fallos vivos</span></div></div>' +
      (due.length ? '<button class="btn btn-green btn-block" id="srsGo">Repasar las ' + Math.min(due.length, 20) + ' de hoy</button>' : '<p class="small muted">Nada pendiente hoy. Las preguntas entran aquí cuando las fallas o las añades tú.</p>') +
      (failsN.length ? '<button class="btn btn-ghost btn-block" id="srsSeed" style="margin-top:10px">Volcar mis ' + failsN.length + ' fallos al repaso espaciado</button>' : "") + '</div>';
    const g = $("#srsGo");
    if (g) g.onclick = () => { SR = { ids: shuffle(due).slice(0, 20).map(q => q.id), course: state.course, i: 0, flip: false }; vSRS(); };
    const s = $("#srsSeed");
    if (s) s.onclick = () => { const now = Date.now(); failsN.forEach(q => { state.srs[memClave(q)] = { b: 0, due: now }; }); save(); toast("Fallos añadidos al repaso 🧬"); vSRS(); };
    return;
  }
  if (SR.i >= SR.ids.length) {
    marcaDia(); save();
    view().innerHTML = '<div class="view-head"><a class="back" href="#/entrenar">←</a><h1>Repaso espaciado 🧬</h1></div><div class="card center"><h3>Sesión completada 🎉</h3><p>Volverán por el camino programado: lo difícil mañana, lo fácil más tarde.</p><a class="btn btn-green" href="#/entrenar">Hecho</a></div>';
    SR = null; return;
  }
  const q = byId[SR.ids[SR.i]];
  view().innerHTML = '<div class="view-head"><a class="back" href="#/entrenar" id="srsQuit">✕</a><h1>Repaso 🧬</h1><span class="badge" style="margin-left:auto">' + (SR.i + 1) + "/" + SR.ids.length + '</span></div>' +
    '<div class="t-progress" style="margin-bottom:12px"><i style="width:' + Math.round(100 * SR.i / SR.ids.length) + '%"></i></div>' +
    '<div class="q-card"><div><span class="badge">' + esc(q.t) + '</span> <span class="pill-diff d' + q.d + '">' + diffLabel(q.d) + '</span></div><p class="q-text">' + esc(q.q) + "</p>" +
    (SR.flip ? '<div class="explain"><b>' + esc(q.o[q.a]) + "</b><br>" + esc(q.x) + '<span class="ref">📖 ' + esc(q.r) + "</span></div>" : "") + '</div>' +
    '<div class="t-nav" style="justify-content:center">' + (SR.flip
      ? '<button class="btn btn-green" id="srGood">✅ Lo sabía</button><button class="btn btn-ghost" id="srBad">❌ No lo sabía</button>'
      : '<button class="btn btn-gold" id="srFlip">Ver respuesta</button>') + "</div>";
  $("#srsQuit").onclick = () => { SR = null; };
  if (SR.flip) {
    $("#srGood").onclick = () => {
      const cur = memVal(state.srs, q) || { b: 0, due: 0 };
      cur.b = Math.min(4, cur.b + 1);
      cur.due = Date.now() + Math.pow(2, cur.b) * 864e5;
      state.srs[memClave(q)] = cur; registraRespuesta(q, true, { xpOk: 3, capKey: "tarjetas", capMax: 30 }); state.srs[memClave(q)] = cur; save(); SR.i++; SR.flip = false; vSRS();
    };
    $("#srBad").onclick = () => { registraRespuesta(q, false, { xpKo: 0 }); state.srs[memClave(q)] = { b: 0, due: Date.now() + 3600e3 }; save(); SR.i++; SR.flip = false; vSRS(); };
  } else $("#srFlip").onclick = () => { SR.flip = true; vSRS(); };
}

/* ---- MARATÓN (3 vidas, infinito) ---- */
let M = null;
function guardaMaraton() {
  if (!M || M.guardado || M.ok + M.re === 0) return;
  M.guardado = 1;
  const total = M.ok + M.re, acc = total ? Math.round(100 * M.ok / total) : 0;
  const j = juegosState();
  if (M.ok > j.maratonBest) { j.maratonBest = M.ok; M.record = 1; }
  if (M.ok >= 15) sumaSemana("maraton15");
  state.history.push({ d: Date.now(), course: state.course, mode: "Maratón", n: total, acc, score: M.ok, RA: M.ok, RE: M.re, BL: 0, byTopic: {}, byDiff: {} });
  if (state.history.length > 60) state.history = state.history.slice(-60);
  marcaDia(); save(); checkAch();
}
function vMaraton() {
  if (!M && !window.__maratonOk) {
    view().innerHTML = '<div class="view-head"><a class="back" href="#/entrenar">←</a><h1>Maratón 🏃</h1></div>' +
      introJuego({ kicker: "Resistencia · 3 vidas", titulo: "¿Cuántas aguantas seguidas?",
        texto: "Preguntas de todo tu curso, una tras otra. Tienes <b>3 vidas</b>: cada fallo quita una y va a tu repaso. La meta son <b>25 aciertos</b>.",
        pasos: [["❤️ 3 vidas", "Tres fallos y se acabó."], ["🏃 Ritmo", "Sin reloj: manda la precisión."],
          ["🥇 Récord", "Tu mejor marca queda guardada."], ["⭐ XP", "Por acierto, con tope diario."]],
        recompensa: "15 aciertos cuentan para tu misión semanal." }) +
      '<button class="btn btn-green btn-block" id="maratonGo">▶ A correr</button>';
    $("#maratonGo").onclick = () => { window.__maratonOk = 1; vMaraton(); };
    return;
  }
  window.__maratonOk = 0;
  if (!M) M = { list: shuffle(bank(state.course)), i: 0, lives: 3, ok: 0, re: 0, xpSesion: 0 };
  const end = M.lives <= 0 || M.i >= M.list.length;
  if (end) {
    const total = M.ok + M.re;
    const acc = total ? Math.round(100 * M.ok / total) : 0;
    guardaMaraton();
    const win = M.ok >= 15;
    if (win) { setTimeout(confetti, 200); fanfare(); }
    view().innerHTML = '<div class="score-hero"><span class="badge" style="background:rgba(255,255,255,.15);color:#ffe9a8">Maratón · ' + COURSES[state.course].badge + '</span><div class="num">' + M.ok + '<small style="font-size:1.1rem"> aciertos</small></div><div><b>' + (win ? "¡Corredor de fondo! 🏅" : "Buen ritmo 💪") + "</b></div>" +
      '<div class="small" style="margin-top:8px;opacity:.85">' + (M.lives <= 0 ? "Sin vidas: 3 fallos" : "Ronda agotada") + " · Precisión " + acc + "% · +" + (M.xpSesion || 0) + ' XP</div>' +
      '<div class="small" style="opacity:.7">' + (M.record ? "🥇 ¡Nuevo récord personal!" : "Tu récord: " + juegosState().maratonBest + " aciertos") + '</div></div>' +
      '<div class="t-nav" style="justify-content:center"><button class="btn btn-gold" id="mAgain">Otra ronda</button><a class="btn btn-ghost" href="#/entrenar">Salir</a></div>';
    $("#mAgain").onclick = () => { M = null; vMaraton(); };
    M = null;
    return;
  }
  const q = M.list[M.i];
  view().innerHTML = '<div class="view-head"><a class="back" href="#/entrenar" id="mtQuit">✕</a><h1 style="font-size:1.05rem">Maratón 🏃</h1><span class="badge" style="margin-left:auto">' + "❤️".repeat(M.lives) + " · " + M.ok + '</span></div>' +
    '<div class="t-progress" style="margin-bottom:12px"><i style="width:' + Math.min(100, Math.round(100 * M.ok / 25)) + '%"></i></div>' +
    '<div class="q-card"><div><span class="badge">' + esc(q.t) + '</span></div><p class="q-text">' + esc(q.q) + '</p><div id="mopts">' +
    q.o.map((op, i) => '<button class="opt" data-o="' + i + '"><b>' + "ABCD"[i] + ".</b> " + esc(op) + "</button>").join("") + '</div><div id="mres"></div></div>';
  $("#mtQuit").onclick = () => { guardaMaraton(); M = null; };
  $$("#mopts .opt").forEach(btn => btn.onclick = () => {
    const i = parseInt(btn.getAttribute("data-o"), 10), ok = i === q.a;
    if (ok) { M.ok++; sfxGood(); } else { M.lives--; M.re++; sfxBad(); }
    M.xpSesion = (M.xpSesion || 0) + registraRespuesta(q, ok, { capKey: "maraton", capMax: 60 });
    save();
    $$("#mopts .opt").forEach((b2, j) => { b2.disabled = true; if (j === q.a) b2.classList.add("ok"); else if (j === i) b2.classList.add("ko"); });
    if (ok && M.ok > 0 && M.ok % 10 === 0) toast("🏃 ¡" + M.ok + " aciertos! Sigue así");
    $("#mres").innerHTML = panelCorreccion(q, i, ok) +
      '<div class="t-nav" style="margin-top:10px"><button class="btn btn-green" id="mNext">' + (M.lives <= 0 ? "Ver resultado 🏁" : "Siguiente →") + "</button></div>";
    $("#mNext").onclick = () => { M.i++; vMaraton(); };
  });
}

/* ---- ESQUEMAS (resúmenes por bloque) ---- */
function vEsquemas() {
  const nombres = { cabo: "Cabo", cabo1: "Cabo 1º", perm: "Permanencia" };
  const curso = ["cabo", "cabo1", "perm"].includes(state.course) ? state.course : "cabo";
  const TODAS = window.CLASES_TUTOR || {};
  const claves = Object.keys(TODAS).filter(k => k.split(":")[0] === curso).sort((a, b) => {
    const pa = a.split(":"), pb = b.split(":");
    const ba = pa[1] === "repaso" ? 99 : parseFloat(pa[1]) || 0;
    const bb = pb[1] === "repaso" ? 99 : parseFloat(pb[1]) || 0;
    return ba - bb || (parseInt(pa[2], 10) || 0) - (parseInt(pb[2], 10) || 0);
  });
  const selector = '<div class="seg-selector" role="group" aria-label="Curso de los esquemas">' +
    ["cabo", "cabo1", "perm"].map(c => '<button type="button" class="seg-curso' + (c === curso ? " on" : "") + '" data-esq-curso="' + c + '" aria-pressed="' + (c === curso) + '">' + nombres[c] + '</button>').join("") + '</div>';
  /* Agrupados por bloque, en el orden del temario; repaso al final. */
  const grupos = [];
  claves.forEach(k => {
    const bl = k.split(":")[1];
    let g = grupos.find(x => x.bl === bl);
    if (!g) { g = { bl: bl, ks: [] }; grupos.push(g); }
    g.ks.push(k);
  });
  const organigramas = grupos.map(g => {
    const cab = g.bl === "repaso" ? "Repaso intensivo" : "Bloque " + g.bl;
    const tarjetas = g.ks.map(k => {
      const c = TODAS[k], p = k.split(":");
      const fichero = "esquema-" + k.replace(/:/g, "-") + ".svg";
      const donde = p[1] === "repaso" ? "Repaso intensivo " + p[2] : "Bloque " + p[1] + " · Tema " + p[2];
      return '<article class="esq-card">' +
        '<a class="esq-mini" href="img/esquemas/' + esc(fichero) + '" target="_blank" rel="noopener" aria-label="Ver en grande el esquema de ' + esc(c.titulo) + '">' +
        '<img src="img/esquemas/' + esc(fichero) + '" alt="Esquema organigrama de ' + esc(c.titulo) + '" loading="lazy"></a>' +
        '<div class="esq-cuerpo"><small class="esq-donde">' + esc(donde) + '</small>' +
        '<h3>' + esc(c.titulo) + '</h3>' +
        '<div class="esq-acciones">' +
        '<a class="btn btn-gold btn-sm esq-btn" href="img/esquemas/' + esc(fichero) + '" download="micabo-' + esc(fichero) + '" aria-label="Descargar el esquema organigrama de ' + esc(c.titulo) + '">⬇️ Descargar</a>' +
        '<a class="btn btn-ghost btn-sm esq-btn" href="img/esquemas/' + esc(fichero) + '" target="_blank" rel="noopener" aria-label="Ver en grande el esquema de ' + esc(c.titulo) + '">🔍 Ver en grande</a>' +
        '<a class="btn btn-ghost btn-sm esq-btn" href="#/leccion/' + esc(k) + '" aria-label="Ir a la clase de ' + esc(c.titulo) + '">🎓 Ir a la clase</a>' +
        '</div></div></article>';
    }).join("");
    return '<section class="card esq-bloque"><h2>' + esc(cab) + ' <span class="badge">' + g.ks.length + (g.ks.length === 1 ? " esquema" : " esquemas") + '</span></h2><div class="esq-grid">' + tarjetas + '</div></section>';
  }).join("");
  /* Extra: resumen por bloque en texto, con audio/txt/PDF individual. */
  const list = (window.ESQUEMAS || {})[curso] || [];
  const blocks = list.map((b, bi) => '<details class="acc"><summary>' + esc(b.t) + '</summary><div class="acc-body"><ul class="list-clean">' +
    b.lines.map(l => "<li>▸ " + esc(l) + "</li>").join("") + '</ul><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px"><button class="btn btn-ghost btn-sm" style="min-height:44px" data-spk="' + bi + '" aria-label="Escuchar el resumen ' + esc(b.t) + '">🔊 Escuchar</button><button class="btn btn-ghost btn-sm" style="min-height:44px" data-txt="' + bi + '" aria-label="Descargar en texto el resumen ' + esc(b.t) + '">⬇️ Descargar (.txt)</button><button class="btn btn-ghost btn-sm" style="min-height:44px" data-prn="' + bi + '" aria-label="Imprimir o guardar en PDF el resumen ' + esc(b.t) + '">🖨️ PDF</button></div></div></details>').join("");
  view().innerHTML = '<div class="view-head"><a class="back" href="#/mas">←</a><h1>Esquemas 🗂️</h1><span class="badge badge-gold" style="margin-left:auto">' + claves.length + ' organigramas</span></div>' +
    '<p class="small muted">Los esquemas organigrama de ' + nombres[curso] + ', tema a tema: toca la miniatura para verlo en grande o descárgalo para guardarlo. Solo sale tu curso; cámbialo aquí si quieres ver otro.</p>' +
    selector + (organigramas || '<div class="card"><p class="small muted">Todavía no hay esquemas para este curso.</p></div>') +
    (blocks ? '<h2 class="esq-extra-t">Extra · Resumen por bloque en texto y audio</h2>' +
      '<p class="small muted">Lo esencial de cada bloque, con la normativa vigente (sept-2026). Escucha cada resumen en guardias o marchas, o descárgalo por separado en texto o PDF.</p>' + blocks : "");
  document.querySelectorAll("[data-esq-curso]").forEach(b => b.onclick = () => {
    cambiaCurso(b.getAttribute("data-esq-curso"));
    vEsquemas();
  });
  $$("[data-txt]").forEach(btn => btn.onclick = () => {
    const b = list[parseInt(btn.getAttribute("data-txt"), 10)];
    const slug = b.t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "bloque";
    const txt = "ESQUEMA MICABO · " + COURSES[curso].name + " · vigente sept-2026\n\n== " + b.t + " ==\n" + b.lines.map(l => "- " + l).join("\n") + "\n";
    descargaArchivo("micabo-esquema-" + curso + "-" + slug + ".txt", txt, "text/plain");
    toast("⬇️ Esquema descargado");
  });
  $$("[data-prn]").forEach(btn => btn.onclick = async () => {
    const b = list[parseInt(btn.getAttribute("data-prn"), 10)];
    const w = window.open("", "_blank");
    if (!w) { toast("Permite las ventanas emergentes para imprimir"); return; }
    const logo = await logoParaDoc();
    w.document.write("<!doctype html><html lang='es'><head><meta charset='utf-8'><title>MICABO · " + esc(b.t) + "</title><style>body{font-family:system-ui,Arial;max-width:720px;margin:24px auto;color:#1d2a21}h1{color:#143d26;font-size:1.3rem}li{margin:6px 0}.logo{width:64px;height:64px;border-radius:50%;display:block;margin-bottom:8px}</style></head><body>" + (logo ? "<img class='logo' src='" + esc(logo) + "'>" : "") + "<h1>" + esc(b.t) + "</h1><ul>" + b.lines.map(l => "<li>" + esc(l) + "</li>").join("") + "</ul><p style='color:#5f6f63'>MICABO · esquema vigente sept-2026 · imprime o guarda como PDF</p><script>window.print()<\/script></body></html>");
    w.document.close();
  });
  $$("[data-spk]").forEach(btn => btn.onclick = () => {
    const b = list[parseInt(btn.getAttribute("data-spk"), 10)];
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(b.t + ". " + b.lines.join(". "));
      u.lang = "es-ES"; u.rate = 1;
      speechSynthesis.speak(u);
      toast("🔊 Reproduciendo el esquema… cambia de pantalla para parar");
    } catch (e) { toast("Audio no disponible en este dispositivo"); }
  });
}

/* ---- NORMATIVA VIGENTE ---- */
function vNormas() {
  const TAGS = { "NUEVO": "badge-gold", "VIGENTE": "badge-green", "EN TRÁMITE": "badge" };
  const rows = (window.NORMS || []).map(n => '<div class="card" style="margin-bottom:10px"><div class="topic-row"><span><b>' + esc(n.t) + '</b><br><span class="small muted">📅 ' + esc(n.d) + " · " + esc(n.ref) + " · " + (n.c === "general" ? "General" : COURSES[n.c] ? esc(COURSES[n.c].badge) : esc(n.c)) + '</span></span><span class="badge ' + (TAGS[n.tag] || "badge") + '">' + esc(n.tag) + "</span></div><p>" + esc(n.x) + "</p></div>").join("");
  view().innerHTML = '<div class="view-head"><a class="back" href="#/mas">←</a><h1>Normativa vigente ⚖️</h1></div>' +
    '<div class="card" style="margin-bottom:12px"><span class="badge badge-green">Contenido MICABO verificado: 19-sep-2026</span><p class="small muted">Revisamos el BOD/BOE y actualizamos banco, esquemas y changelog. Si algo cambia, aparece aquí primero.</p></div>' + rows;
}

/* ---- CONSULTA: resuelve dudas buscando SOLO en el banco verificado (sin inventar nada) ---- */
function cNorm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
const C_STOP = new Set("el la los las un una unos unas de del al a ante bajo con contra desde durante entre hacia hasta mediante para por segun sin sobre tras y o u e ni que se su sus mi mis tu tus le les lo me te nos os yo el ella ellos ellas nosotros vosotros es son sera ser fue ha han hay hubo era como cuando donde cual cuales quien cuanto porque mas menos muy pero si no tampoco ya aun tambien solo tan tanto este esta estos estas ese esa esos esas aquel aquella tiene tienen puede pueden hacer hace hay va voy debes debe".split(" "));
function consultaBuscar(txt) {
  const toks = cNorm(txt).split(/[^a-z0-9ñ°º]+/).filter(t => t.length > 2 && !C_STOP.has(t));
  if (!toks.length) return [];
  const res = [];
  for (const q of BANK) {
    const qn = cNorm(q.q), tn = cNorm(q.t), xn = cNorm(q.x || ""), rn = cNorm(q.r || "");
    const ons = (q.o || []).map(cNorm);
    let sc = 0, hits = 0;
    for (const t of toks) {
      let w = 0;
      if (qn.includes(t)) w += 3;
      if (tn.includes(t)) w += 2;
      if (rn.includes(t)) w += 2;
      if (xn.includes(t)) w += 1.5;
      for (const o of ons) if (o.includes(t)) { w += 1; break; }
      if (w) hits++;
      sc += w;
    }
    if (sc >= 3) { sc = sc * Math.pow(hits / toks.length, 1.5); if (sc >= 1.5) res.push({ q, sc }); }
  }
  return res.sort((a, b) => b.sc - a.sc).slice(0, 8);
}
function vConsulta() {
  view().innerHTML = '<div class="view-head"><a class="back" href="#/mas">←</a><h1>Consulta 💬</h1></div>' +
    '<div class="card" style="margin-bottom:12px"><b>Pregunta lo que te trabas</b>' +
    '<p class="small muted" style="margin:6px 0 8px">Busco en las <b>' + BANK.length + ' preguntas verificadas</b> del banco (con su respuesta, explicación y norma). Si no hay nada verificado sobre eso, te lo digo claro: <b>no te voy a inventar una respuesta</b> — te mando a la fuente oficial.</p>' +
    '<input type="search" id="cq" placeholder="Ej.: ¿puedo cumplir una orden delictiva? · alcance del PR4G · profundidad RCP" style="width:100%">' +
    '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">' +
    ["orden manifiestamente delictiva", "alcance del PR4G", "profundidad compresiones", "acimut inverso", "jornada de marcha", "curvas de nivel"].map(k => '<button class="btn btn-ghost btn-sm c-ej">' + k + '</button>').join("") + '</div></div>' +
    '<div id="cRes"></div>';
  let tId = null;
  const busca = () => {
    const txt = $("#cq").value.trim();
    const cont = $("#cRes"); if (!cont) return;
    if (txt.length < 3) { cont.innerHTML = '<p class="small muted center">Escribe al menos 3 letras…</p>'; return; }
    const r = consultaBuscar(txt);
    if (!r.length) {
      cont.innerHTML = '<div class="card"><b>🤷 Sin respuesta verificada en la base</b>' +
        '<p class="small muted">Sobre eso no tengo nada contrastado y <b>no invento</b>. Consulta la fuente oficial:</p>' +
        '<div class="t-nav" style="justify-content:center"><a class="btn btn-sm" href="https://www.boe.es/buscar/" target="_blank" rel="noopener">BOE ↗</a>' +
        '<a class="btn btn-sm" href="https://ejercito.defensa.gob.es/" target="_blank" rel="noopener">Ejército ↗</a></div>' +
        '<p class="small muted" style="margin:8px 0 0">Prueba con otras palabras (norma, cifra, nombre propio).</p></div>';
      return;
    }
    cont.innerHTML = '<p class="small muted" style="margin:2px 0 8px">' + r.length + ' respuesta' + (r.length > 1 ? "s" : "") + ' verificada' + (r.length > 1 ? "s" : "") + ':</p>' +
      r.map(x => '<div class="card" style="margin-bottom:10px"><span class="badge">' + esc(x.q.t) + " · " + diffLabel(x.q.d) + '</span><p class="q-text" style="margin:6px 0"><b>' + esc(x.q.q) + '</b></p>' +
        '<p style="margin:2px 0;color:var(--green,#0a6b3d)"><b>✔ ' + esc(x.q.o[x.q.a]) + '</b></p>' +
        '<p class="small muted" style="margin:4px 0 0">' + esc(x.q.x || "") + '<br><b>Ref:</b> ' + esc(x.q.r || "") + '</p></div>').join("") +
      '<div class="t-nav" style="justify-content:center"><button class="btn btn-gold" id="cPracticar">💪 Practicar estas (' + r.length + ')</button></div>';
    $("#cPracticar").onclick = () => startTest({ course: state.course, fixed: r.map(x => x.q.id), mode: "study", label: "Consulta · dudas" });
  };
  $("#cq").addEventListener("input", () => { clearTimeout(tId); tId = setTimeout(busca, 250); });
  $$(".c-ej").forEach(b => b.onclick = () => { $("#cq").value = b.textContent; busca(); });
  $("#cRes").innerHTML = '<p class="small muted center">Escribe tu duda arriba 👆</p>';
}

/* ---- BIZUM fiel honesto (v378, Juan/Contable 29-dic): botón distintivo + modal MICABO.
   El número JAMÁS se pinta (v115): solo se copia. Sin pedir el móvil del alumno:
   la solicitud automática es Bizum comercio (contrato) y aún no la tenemos;
   el alumno copia, pega en su banco y aprueba él el envío. */
function bzFmt(n){ return (Math.round(n*100)/100).toString().replace(".", ","); }
function abrirBizum(D0) {
  if (!D0.bizumRaw) { toast("Bizum no disponible ahora mismo · pídemelo por Telegram"); return; }
  const old = $("#bzBg"); if (old) old.remove();
  const prev = document.activeElement;
  const bg = document.createElement("div");
  bg.id = "bzBg"; bg.className = "bz-bg";
  let n = 3;
  bg.innerHTML = '<div class="bz-modal" id="bzSheet" role="dialog" aria-modal="true" aria-labelledby="bzTitle">' +
    '<div class="bz-head"><img src="img/bizum-logo.png" alt="Bizum"><h3 id="bzTitle">☕ Invítanos a un café</h3>' +
    '<button type="button" class="bz-x" id="bzX" aria-label="Cerrar">✕</button></div>' +
    '<p class="bz-sub">Elige importe. MICABO es gratis para siempre: esto es voluntario y sin ventajas.</p>' +
    '<div class="bz-chips" role="group" aria-label="Importe del café">' +
    [3, 5, 10].map(x => '<button type="button" class="bz-chip" data-n="' + x + '" aria-pressed="' + (x === 3) + '">' + x + ' €</button>').join("") +
    '<button type="button" class="bz-chip" data-n="otro" aria-pressed="false">Otra</button></div>' +
    '<div id="bzOtro" style="display:none"><input id="bzInp" class="bz-otro" type="number" min="1" max="500" step="0.5" inputmode="decimal" placeholder="Tu importe en €" aria-label="Tu importe en euros"></div>' +
    '<button type="button" id="bzGo" class="btn btn-gold bz-go">Continuar con 3 € →</button>' +
    '<p class="bz-honesto"><b>Sin solicitud automática, todavía:</b> que te llegue la petición a tu móvil y solo tengas que aprobarla es Bizum comercio, con contrato de pasarela, y aún no lo tenemos. <b>No te pedimos tu número:</b> en el siguiente paso copias el nuestro, lo pegas en la app de tu banco y apruebas tú el envío. Nadie de MICABO te pedirá tu móvil ni tus claves.</p></div>';
  document.body.appendChild(bg);
  const cerrar = () => { document.removeEventListener("keydown", key, true); bg.remove(); if (prev && prev.focus) prev.focus(); };
  const key = e => {
    if (e.key === "Escape") { e.preventDefault(); cerrar(); }
    if (e.key === "Tab") { const f = bg.querySelectorAll("button,input,a[href]"); if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
  };
  document.addEventListener("keydown", key, true);
  bg.onclick = e => { if (e.target === bg) cerrar(); };
  $("#bzX").onclick = cerrar;
  bg._bzCerrar = cerrar;
  const listo = () => { const g = $("#bzGo"); g.disabled = !(n > 0); g.textContent = n > 0 ? "Continuar con " + bzFmt(n) + " € →" : "Elige un importe"; };
  $$(".bz-chip").forEach(b => b.onclick = () => {
    $$(".bz-chip").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    if (b.getAttribute("data-n") === "otro") { $("#bzOtro").style.display = "block"; $("#bzInp").focus(); n = parseFloat($("#bzInp").value) || 0; }
    else { $("#bzOtro").style.display = "none"; n = parseFloat(b.getAttribute("data-n")); }
    listo();
  });
  const inp = $("#bzInp"); if (inp) inp.oninput = () => { n = Math.min(500, Math.max(0, parseFloat(inp.value) || 0)); listo(); };
  $("#bzGo").onclick = () => { if (!(n > 0)) return; paso2Bizum(n); };
  const sel = bg.querySelector('.bz-chip[aria-pressed="true"]'); if (sel) sel.focus();
}
function paso2Bizum(n) {
  const D0 = window.GALON_DONATE || {};
  const bg = $("#bzBg"), sheet = $("#bzSheet");
  const estado = t => { const e = $("#bzEstado"); if (e) e.textContent = t; };
  const copiar = async (t, ok) => {
    try { await navigator.clipboard.writeText(t); estado(ok); toast(ok); }
    catch (e) { estado("No se pudo copiar 🙈 · escríbenos a academiamicabo@hotmail.com y te lo pasamos."); }
  };
  sheet.innerHTML =
    '<div class="bz-head"><img src="img/bizum-logo.png" alt="Bizum"><h3 id="bzTitle">☕ Tu café de ' + bzFmt(n) + ' €</h3>' +
    '<button type="button" class="bz-x" id="bzX2" aria-label="Cerrar">✕</button></div>' +
    '<p class="bz-sub">Tres pasos en tu banco. El número de destino va oculto: se copia solo, sin enseñarlo en pantalla.</p>' +
    '<ol class="bz-pasos">' +
    '<li><span class="bz-num">1</span><div class="bz-cuerpo"><b>Copia el número de destino</b>' +
    '<button type="button" id="bzCop" class="bz-copy bz-copy-main">📋 Copiar el número</button></div></li>' +
    '<li><span class="bz-num">2</span><div class="bz-cuerpo"><b>Abre la app de tu banco</b>' +
    '<p>Bizum → <b>Enviar dinero</b> → pega el número copiado y escribe importe <b>' + bzFmt(n) + ' €</b> y concepto <b>Café MICABO</b></p></div></li>' +
    '<li><span class="bz-num">3</span><div class="bz-cuerpo"><b>Revisa y aprueba en tu banco</b>' +
    '<p>Comprueba destinatario e importe y confirma tú el envío. Sin tu aprobación en tu banco no se mueve ni un euro.</p></div></li></ol>' +
    '<p class="bz-estado" id="bzEstado" aria-live="polite"></p>' +
    '<p class="bz-sub center">☕ ¡Gracias, compañero! Con enviar el Bizum basta.</p>' +
    '<button type="button" class="btn btn-ghost bz-volver" id="bzVolver">← Cambiar importe</button>';
  $("#bzX2").onclick = () => bg._bzCerrar();
  $("#bzVolver").onclick = () => abrirBizum(D0);
  $("#bzCop").onclick = () => copiar(D0.bizumRaw || "", "✅ Número copiado. Ahora pégalo en tu banco: ¡gracias, compañero! ☕");
  $("#bzCop").focus();
}
/* ---- APOYA simple (v432, Juan): cabecera, frase, medidor y Bizum
   en modal; gastos en desplegable. Sin copiar importe ni concepto. ---- */
async function vApoya() {
  view().innerHTML = '<div class="view-head"><a class="back" href="#/mas">←</a><h1>Apoya MICABO ☕</h1></div>' +
    '<p class="apoya-intro">MICABO es <b>gratis para toda la tropa</b> y lo seguirá siendo. Si te ayuda a estudiar, invítanos a un café: <b>voluntario y sin ventajas</b>, solo nuestro agradecimiento.</p>' +
    '<div id="apoyaCuerpo"><p class="small muted center">Cargando…</p></div>';
  let A = { recaudado: 0, cafes: 0, fundadores: [], fundadores_limite: 100 };
  try { A = await (await fetch("/api/apoyos")).json(); } catch (e) {}
  const D0 = window.GALON_DONATE || {};
  const metaAnual = D0.annualGoal || 40;
  const pct = Math.min(100, Math.round(100 * (A.recaudado || 0) / metaAnual));
  const ya = (state.donation || {}).off;
  $("#apoyaCuerpo").innerHTML =
    '<div class="card apoya-card">' +
    '<div class="t-progress" role="img" aria-label="Medidor de mantenimiento"><i style="width:' + pct + '%"></i></div>' +
    '<p class="small center" style="margin:6px 0 14px"><b>' + (A.recaudado || 0) + " €</b> de ~" + metaAnual + " €/año · " + pct + '% · <b>' + (A.cafes || 0) + ' de 14 cafés</b> para cubrir el año</p>' +
    '<div class="apoya-opciones">' +
    '<button type="button" class="btn-bizum apoya-op" id="btnBizum" aria-label="Invitar a un café por Bizum"><img src="img/bizum-logo.png" alt=""><span>Bizum</span></button>' +
    '</div>' +
    '<p class="small muted center" style="margin:10px 0 0">Te guiamos en una ventana, sin salir de aquí.</p></div>' +
    '<details class="acc apoya-gastos"><summary>¿En qué se gasta tu apoyo?</summary><div class="acc-body">' +
    '<ul class="list-clean" style="font-size:.95rem">' +
    '<li>Dominio micabo.es · Strato <span style="float:right"><b>~6 €/año</b></span></li>' +
    '<li>Servidor, correo e IA · planes gratuitos <span style="float:right"><b>0 €</b></span></li>' +
    '<li>WhatsApp del proyecto · SIM <span style="float:right"><b>~30 €/año</b></span></li>' +
    '</ul>' +
    '<p class="small">Mantenimiento estimado: <b>~40 €/año</b>. Con los primeros euros: tarjeta/eSIM del proyecto, copias de seguridad, segundo dominio e impresión para OFAP. Si crece: hosting de pago (~72 €/año), base de datos, correo profesional y herramientas solo si ahorran horas reales. Después: equipo de producción, asociación y gestoría cuando toque; a futuro, personal, suministros y local.</p>' +
    '<p class="small">Cada gasto solo con fondos previos y justificante en el libro. Lo que sobre tras mantenimiento y reserva podrá donarse a niños hospitalizados sin recursos, publicando el justificante; no recaudamos dinero para ese fin.</p>' +
    '<p class="small muted">Sin cobro automático: el café mensual lo envías tú cuando quieras. Dudas: <a href="mailto:academiamicabo@hotmail.com">academiamicabo@hotmail.com</a></p>' +
    '</div></details>' +
    '<details class="acc apoya-gastos"><summary>Fundadores y muro de apoyos</summary><div class="acc-body">' +
    '<p class="small">Quien apoya recibe reconocimiento, nunca ventajas de estudio: fundadores de por vida y muro de apoyos.</p>' +
    '<p style="margin:4px 0">' + (A.fundadores || []).map(f => '<span class="badge badge-gold">🏅 ' + esc(f) + '</span>').join(" ") + '</p>' +
    '<p class="small">' + (A.cafes ? A.cafes + ' café' + (A.cafes > 1 ? "s" : "") + ' verificado' + (A.cafes > 1 ? "s" : "") + ' hasta hoy.' : 'Aún sin cafés: el primero será histórico.') + '</p>' +
    '</div></details>' +
    (!ya ? '<div class="t-nav" style="justify-content:center"><button class="btn btn-ghost btn-sm" id="apoyaYa">🫡 Ya colaboro (callar avisos)</button></div>' : '<p class="small muted center">🫡 Marcado como colaborador: los avisos quedan callados.</p>');
  const yb = $("#apoyaYa"); if (yb) yb.onclick = () => { state.donation = state.donation || {}; state.donation.off = Date.now(); save(); toast("🫡 ¡Gracias de corazón!"); vApoya(); };
  const bb = $("#btnBizum"); if (bb) bb.onclick = () => abrirBizum(D0);
}

/* ---- BIBLIOTECA: cuadernos MICABO propios (PDF) + fuentes oficiales gratuitas ---- */
function vBiblio() {
  const CUADERNOS = [
    ["galon-cabo-01-reales-ordenanzas.pdf", "Reales Ordenanzas", "RD 96/2009"],
    ["galon-cabo-02-regimen-disciplinario.pdf", "Régimen Disciplinario", "LO 8/2014"],
    ["galon-cabo-03-codigo-penal-militar.pdf", "Código Penal Militar", "LO 85/1998 · LO 14/2015"],
    ["galon-cabo-04-derechos-y-deberes.pdf", "Derechos y deberes", "Ley 39/2007"],
    ["galon-cabo-05-organizacion-defensa.pdf", "Organización de la Defensa", "Ley 5/2005"],
    ["galon-cabo-06-carrera-militar.pdf", "Carrera militar", "Ley 39/2007"],
    ["galon-cabo-07-organizacion-et.pdf", "Organización del ET", "RD 847/2015 · DEF/708/2020"],
    ["galon-cabo-08-ensenanza-militar.pdf", "Enseñanza militar", "RD 416/2014"],
    ["galon-cabo-09-transmisiones.pdf", "Transmisiones (PR4G)", "Fichas oficiales ET"],
    ["galon-cabo-10-topografia.pdf", "Topografía", "IGN · RD 1071/2007"],
    ["galon-cabo-11-primeros-auxilios.pdf", "Primeros auxilios", "ERC 2025 · Cruz Roja"],
    ["galon-cabo-12-constitucion.pdf", "Constitución", "CE 1978 + 4 reformas"],
    ["galon-cabo-13-instruccion-combatiente.pdf", "Instrucción del combatiente", "Doctrina + Defensa NBQ"],
    ["galon-cabo-14-otan-y-ue.pdf", "OTAN y UE", "Exteriores · La Moncloa · UE"],
    ["galon-cabo-15-armamento-y-tiro.pdf", "Armamento y tiro", "Ficha oficial ET · G36 · USP"],
    ["galon-cabo-16-logistica.pdf", "Logística", "BRILOG · AALOG · clases OTAN"],
    ["galon-cabo-17-instruccion-civica.pdf", "Instrucción cívica", "Himno · patronas · San Fernando"]
  ];
  const OFICIALES = [
    ["https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229", "Constitución Española (texto consolidado)", "BOE"],
    ["https://www.boe.es/buscar/act.php?id=BOE-A-2005-17040", "Ley 5/2005, de la Defensa Nacional", "BOE"],
    ["https://www.boe.es/buscar/act.php?id=BOE-A-2009-2074", "Reales Ordenanzas (RD 96/2009)", "BOE"],
    ["https://www.boe.es/buscar/act.php?id=BOE-A-2014-9719", "LO 8/2014, Régimen Disciplinario FAS", "BOE"],
    ["https://www.boe.es/buscar/act.php?id=BOE-A-2007-19880", "Ley 39/2007, de la Carrera Militar", "BOE"],
    ["https://www.boe.es/buscar/doc.php?id=BOE-A-2024-3099", "Reforma del art. 49 CE (discapacidad, 2024)", "BOE"],
    ["https://ejercito.defensa.gob.es/materiales/transmisiones/Radiotelefono.html", "Ficha oficial PR4G", "Ejército de Tierra"]
  ];
  view().innerHTML = '<div class="view-head"><a class="back" href="#/mas">←</a><h1>Biblioteca 📚</h1></div>' +
    biblioOficial() +
    '<div class="card" style="margin-bottom:12px"><b>Material 100% legal y gratis</b>' +
    '<p class="small muted" style="margin:6px 0 0">Cuadernos elaborados por MICABO (nuestras 700 preguntas del lote examinador, con respuesta y referencia) y textos OFICIALES del BOE y del Ejército, que son públicos. Los temarios de webs de terceros (InfoTroPa, academias…) son de sus autores: no se redistribuyen aquí.</p></div>' +
    '<h3 style="margin:4px 0 8px">🛠️ Cuadernos MICABO (PDF · 50 preguntas c/u)</h3>' +
    CUADERNOS.map(c => '<div class="card" style="margin-bottom:8px"><div class="topic-row"><span><b>' + esc(c[1]) + '</b><br><span class="small muted">' + esc(c[2]) + '</span></span><a class="btn btn-gold btn-sm" href="pdf/' + c[0] + '" download>Descargar PDF</a></div></div>').join("") +
    '<h3 style="margin:12px 0 8px">🏛️ Fuentes oficiales (gratis, siempre vigentes)</h3>' +
    OFICIALES.map(o => '<div class="card" style="margin-bottom:8px"><div class="topic-row"><span><b>' + esc(o[1]) + '</b><br><span class="small muted">' + esc(o[2]) + ' · enlazado, no copiado</span></span><a class="btn btn-sm" href="' + o[0] + '" target="_blank" rel="noopener">Abrir ↗</a></div></div>').join("");
}

/* ---- MÁS / AJUSTES ---- */

function vMas() {
  /* v286 · agrupado: 17 accesos → 5 apartados con su título */
  const G = [
    { t: "Duelos y juegos", sub: "Trivial, torre, duelo y más · gana XP jugando", ico: "🎮", modos: [
      ["#/trivial", "🎡", "Trivial", "La ruleta de 6 quesitos"],
      ["#/torre", "🗼", "La torre de la guardia", "Sube pisos sin fin"],
      ["#/duelo", "⚔️", "Duelo 1vs1", "Retar a un rival"],
      ["#/maraton", "🏃", "Maratón", "3 vidas, preguntas infinitas"],
      ["#/relevo", "🛡️", "El relevo de la guardia", "6 puestos · seguro o dudo"],
      ["#/cards", "🃏", "Flashcards", "Repasa con tarjetas"]
    ]},
    { t: "Tu progreso", sub: "Cómo vas y qué te falta", ico: "📈", modos: [
      ["#/seguimiento", "📌", "Mi seguimiento", "Temas, clases, vídeos y PDF dados"],
      ["#/ranking", "🏆", "Ranking", "Tu posición en la liga"],
      ["#/logros", "🏅", "Logros", "Tu vitrina de medallas"],
      ["#/rincon", "📌", "Mi rincón", "Cuaderno, preguntas ⭐ y descargas"],
      ["#/plan", "📅", "Plan de estudio", "6 semanas a tu ritmo"]
    ]},
    { t: "Estudiar", sub: "Repasar sin hacer un test entero", ico: "📚", modos: [
      ["#/exams", "📜", "Exámenes tipo oficial", "Tipo oficial + convocatorias"],
      ["#/esquemas", "🗂️", "Esquemas", "Organigramas por tema"],
      ["#/normas", "⚖️", "Normativa vigente", "Actualizada a sept-2026"]
    ]},
    { t: "Herramientas", sub: "Números y papeleo", ico: "🧰", modos: [
      ["#/baremo", "🧮", "Baremo", "Calcula tu NCO de Cabo"],
      ["#/fisicas", "🏅", "Físicas PFU", "Calcula tus puntos oficiales"],
      ["#/tramita", "🧾", "Mi presentación", "Checklist y dossier"]
    ]},
    { t: "Biblioteca y ayuda", sub: "Lo oficial y las dudas", ico: "📄", modos: [
      ["#/biblio", "📚", "Biblioteca", "Temarios oficiales, cuadernos y BOE"],
      ["#/consulta", "💬", "Consulta", "Pregunta tus dudas"],
      ["#/apoya", "☕", "Apoya", "Meta de la tropa"]
    ]},
    { t: "Tu cuenta", sub: "Tus datos y la app", ico: "👤", modos: [
      ["#/cuenta", "👤", "Mi cuenta", "Plan, facturas y sincronización"],
      ["#/ajustes", "⚙️", "Ajustes", "Perfil, modo oscuro, reset"]
    ]}
  ];
  const grupos = dentroVisible() ? G : G.filter(g => ["Duelos y juegos", "Estudiar", "Herramientas", "Biblioteca y ayuda"].includes(g.t))
    .concat([{ t: "Ranking", sub: "La liga real de MICABO, visible sin cuenta", ico: "🏆", modos: [["#/ranking", "🏆", "Ranking", "Alias y XP de las cuentas"]] }]);
  view().innerHTML = '<div class="view-head"><h1>Más</h1></div>' +
    (dentroVisible() ? "" : '<div class="card" style="margin-bottom:12px;border-left:5px solid var(--gold)"><b>👤 Cuenta gratis</b><p class="small muted" style="margin:4px 0 10px">Gratis · Registro en 1 minuto: progreso, misiones, ranking y seguimiento en todos tus dispositivos.</p><a class="btn btn-gold" href="#/cuenta">Entrar o crear cuenta</a></div>') +
    grupos.map(g =>
      '<section class="mas-group">' +
        '<div class="mas-h"><span class="mas-ico">' + g.ico + '</span>' +
          '<div><b>' + g.t + '</b><small>' + g.sub + '</small></div></div>' +
        '<div class="mas-grid">' +
          g.modos.map(m => '<a class="mode" data-ir="' + m[0] + '" href="' + m[0] + '"><span class="mi">' + m[1] + '</span><b>' + m[2] + '</b><span>' + m[3] + '</span></a>').join("") +
        '</div>' +
      '</section>').join("") +
    '<div class="card" style="margin-top:12px"><h3>📡 Alertas BOD</h3><div id="bodList" class="small"></div></div>' +
    '<div class="card center" style="margin-top:12px"><h3>☕ MICABO es gratis… y lo será</h3><p>Si la app te ayuda a conseguir el galón, invita a un café: paga el servidor y las mejoras. Sin ventajas por donar: solo fundadores de por vida.</p><a class="btn btn-gold" id="donateApp" href="#/apoya">☕ Invitar a un café · 3 € por Bizum</a><p class="small muted" style="margin-top:8px" id="donateInfo"></p></div>';
  const D0 = window.GALON_DONATE;
  if (D0) {
    const info = $("#donateInfo");
    if (info) info.textContent = "Recaudado neto: " + (D0.raisedNet || 0) + " € de ~" + (D0.annualGoal || 40) + " €/año · actualizado 25-12-2026 · Bizum";
    /* v430: Bizum ya funciona en Apoya; fuera el «Cafetera en
       instalación» que contradecía la ventana de café. */
    const da = $("#donateApp");
    if (da) { da.setAttribute("href", "#/apoya"); da.removeAttribute("target"); da.removeAttribute("rel"); da.textContent = "☕ Invitar a un café · 3 € por Bizum"; }
  }
  $$("[data-ir]").forEach(a=>a.onclick=e=>{e.preventDefault();irA(a.getAttribute("data-ir"));});
  renderBOD();
}
function renderBOD() {
  const el = $("#bodList");
  if (!el) return;
  const B = window.GALON_BOD;
  if (!B || !B.alerts || !B.alerts.length) {
    el.innerHTML = '<p class="muted">Cada novedad del BOD que afecte a tu ascenso (plazas, convocatorias, resoluciones) aparecerá aquí, filtrada y explicada.</p>';
    return;
  }
  const seen = +localStorage.getItem("galon_bod_seen") || 0;
  const fresh = B.alerts.filter(a => (a.ts || 0) > seen).length;
  const tg = (window.GALON_DONATE || {}).telegram;
  let h = '<p class="muted" style="margin:2px 0 6px">Lo que importa del Boletín Oficial de Defensa para ascenso a Cabo, Cabo 1º y permanencia. Actualizado: ' + B.updated +
    (fresh ? ' · <b style="color:#e0b13e">' + fresh + ' nueva(s)</b>' : '') +
    (tg ? ' · <a href="' + tg + '" target="_blank" rel="noopener">🔔 canal Telegram</a>' : '') + '</p>';
  h += B.alerts.slice(0, 30).map(a => {
    const chip = a.tag ? '<span style="background:rgba(224,177,62,.15);color:#e0b13e;border-radius:6px;padding:1px 6px;font-size:.72rem;white-space:nowrap">' + a.tag + '</span> ' : '';
    const link = a.url ? ' <a href="' + a.url + '" target="_blank" rel="noopener">fuente ↗</a>' : '';
    return '<div style="border-top:1px solid rgba(255,255,255,.08);padding:8px 0">' + chip + '<b>' + a.t + '</b><br><span class="muted small">' + a.d + ' · ' + a.x + link + '</span></div>';
  }).join("");
  el.innerHTML = h;
  try { localStorage.setItem("galon_bod_seen", String(Math.max.apply(null, [0].concat(B.alerts.map(a => +a.ts || 0))))); } catch (e) {}
}
function vAjustes() {
  view().innerHTML = '<div class="view-head"><a class="back" href="#/mas">←</a><h1>Ajustes</h1></div><div class="card">' +
    '<label class="f">Tu nombre o alias</label><input type="text" id="setName" value="' + esc(dentroVisible() ? state.name : "") + '" placeholder="Recluta" maxlength="24">' +
    '<div class="switch-row"><span><b>🌓 Apariencia</b><br><span class="small muted">Claro u oscuro, se guarda en este dispositivo</span></span><span role="group" aria-label="Apariencia claro u oscuro">' +
      [["claro", "☀️ Claro"], ["oscuro", "🌙 Oscuro"]].map(m => '<button type="button" class="btn btn-ghost btn-sm" data-apariencia="' + m[0] + '" aria-pressed="' + ((m[0] === "oscuro") === document.documentElement.classList.contains("dark")) + '">' + m[1] + "</button>").join(" ") + "</span></div>" +
    '<div class="switch-row"><span><b>🔊 Efectos de sonido</b></span><button class="btn btn-ghost btn-sm" id="setSound">' + (state.sound === false ? "Activar" : "Desactivar") + "</button></div>" +
    '<div class="switch-row"><span><b>✅ Corrección instantánea (estilo academia)</b><br><span class="small muted">En los tests: al contestar se corrige al momento (verde/rojo, explicación y tarjetas pintadas), como en la academia de tu amigo. Los SIMULACROS mantienen el modo examen real.</span></span><button class="btn btn-ghost btn-sm" id="setIns">' + (state.opts && state.opts.inmediata === false ? "Activar" : "Desactivar") + "</button></div>" +
    '<div class="switch-row"><span><b>⏩ Avanzar solo al acertar</b><br><span class="small muted">En estudio: acierto → siguiente en 1 s; fallo → pausa para leer. Los simulacros nunca avanzan solos.</span></span><button class="btn btn-ghost btn-sm" id="setAuto">' + (state.opts && state.opts.auto === false ? "Activar" : "Desactivar") + "</button></div>" +
    '<div class="switch-row"><span><b>🎨 Tema visual</b><br><span class="small muted">Se desbloquea subiendo de nivel: crema (1), bosque (2), oro (3), noche (5)</span></span><span>' +
      [["crema", 1], ["bosque", 2], ["oro", 3], ["noche", 5]].map(t => '<button class="btn btn-ghost btn-sm" data-tema="' + t[0] + '"' + (nivelInfo().n < t[1] ? " disabled" : "") + ">" + t[0] + (nivelInfo().n < t[1] ? " 🔒" + t[1] : "") + "</button>").join(" ") + "</span></div>" +
    '<div class="switch-row"><span><b>🪖 Tu avatar</b><br><span class="small muted">Se desbloquea con logros: 0, 3, 6 y 10 medallas</span></span><span>' +
      [["🪖", 0], ["🎖️", 3], ["🛡️", 6], ["👑", 10]].map(a => '<button class="btn btn-ghost btn-sm" data-avatar="' + a[0] + '"' + (Object.keys(state.ach || {}).length < a[1] ? " disabled" : "") + ">" + a[0] + (Object.keys(state.ach || {}).length < a[1] ? " 🔒" + a[1] : "") + "</button>").join(" ") + "</span></div>" +
    '<div class="switch-row"><span><b>🗑️ Borrar mi progreso</b><br><span class="small muted">XP, racha, fallos e historial</span></span><button class="btn btn-ghost btn-sm" id="setReset">Borrar</button></div>' +
    '<div class="switch-row"><span><b>🔄 Actualizar la app</b><br><span class="small muted">Si ves una versión antigua: fuerza la descarga de la última</span></span><button class="btn btn-green btn-sm" id="setUpd">Actualizar</button></div>' +
    '<p class="small muted">MICABO v' + (window.APPV || "99") + ' · Banco auditado con 0 incidencias (acta pública). Sin anuncios. Tu progreso queda en tu dispositivo y, si creas cuenta, se sincroniza cifrado · <a href="mailto:academiamicabo@hotmail.com">✉️ academiamicabo@hotmail.com</a></p></div>';
  $("#setName").onchange = e => { state.name = e.target.value.trim() || "Recluta"; save(); toast("¡A sus órdenes, " + state.name + "!"); };
  $$("[data-apariencia]").forEach(b => b.onclick = () => { const d = b.getAttribute("data-apariencia") === "oscuro"; document.documentElement.classList.toggle("dark", d); store.set("dark", d); vAjustes(); });
  const su = $("#setUpd");
  if (su) su.onclick = async () => {
    su.textContent = "Actualizando…";
    try {
      if (window.caches) { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); }
      if (navigator.serviceWorker) { const rs = await navigator.serviceWorker.getRegistrations(); await Promise.all(rs.map(r => r.unregister())); }
    } catch (e) {}
    location.reload();
  };
  $$("[data-tema]").forEach(b => b.onclick = () => { const t = b.getAttribute("data-tema"); juegosState().temaVisual = t; document.documentElement.setAttribute("data-tema", t); save(); toast("🎨 Tema " + t + " aplicado"); });
  $$("[data-avatar]").forEach(b => b.onclick = () => { juegosState().avatar = b.getAttribute("data-avatar"); save(); toast("Avatar actualizado " + juegosState().avatar); if (window.paintCloudChip) window.paintCloudChip(); });
  $("#setSound").onclick = () => { state.sound = (state.sound === false) ? true : false; save(); vAjustes(); };
  $("#setIns").onclick = () => { state.opts = state.opts || {}; state.opts.inmediata = (state.opts.inmediata === false) ? true : false; save(); vAjustes(); toast(state.opts.inmediata !== false ? "✅ Corrección instantánea activada" : "Modo examen: se corrige al final"); };
  $("#setAuto").onclick = () => { state.opts = state.opts || {}; state.opts.auto = (state.opts.auto === false) ? true : false; save(); vAjustes(); toast(state.opts.auto ? "⏩ Avance activado: al acertar, sola" : "Avance manual: tú das a Siguiente"); };
  $("#setReset").onclick = async () => { if (await micaboConfirm("¿Borrar todo tu progreso en este dispositivo?",{titulo:"Borrar progreso",ok:"Borrar",peligro:true})) { store.del("state"); location.reload(); } };
}

/* ---- router ---- */
const TABS = { home: "home", entrenar: "entrenar", test: "entrenar", results: "entrenar", tema: "entrenar", bloque: "entrenar", fallos: "entrenar", temario: "temario", leccion: "temario", clases: "temario", seguimiento: "mas", convocatoria: "ninguna", asistente: "ninguna", tramita: "mas", stats: "stats", mas: "mas", ranking: "mas", baremo: "mas", fisicas: "mas", ajustes: "mas", cards: "mas", exams: "mas", plan: "mas", duelo: "mas", logros: "mas", diario: "entrenar", custom: "entrenar", srs: "entrenar", maraton: "entrenar", esquemas: "mas", normas: "mas", biblio: "mas", consulta: "mas", apoya: "mas", cuenta: "mas", perfil: "mas", trivial: "entrenar", relevo: "entrenar", torre: "entrenar", rincon: "mas" };
/* ===== ☕ aviso de apoyo (suave, con permiso y en el momento justo) =====
   - Solo si hay URL de donación REAL y el usuario no ha apoyado (flag del servidor o su palabra).
   - Nunca antes de 3 sesiones (primero damos, luego pedimos).
   - Máx. 1 vez cada 7 días; "ya colaboro" lo calla 90; nunca interrumpe un test. */
function donaURL() { return "#/apoya"; } /* Bizum en Apoya */
function donaPuede() {
  if (!donaURL()) return false;
  if (window.soyCafetero) return false;
  const d = state.donation || {};
  const hoy = Date.now();
  if (d.off && hoy - d.off < 90 * 864e5) return false;
  if ((d.later && hoy - d.later < 7 * 864e5) || (d.last && hoy - d.last < 7 * 864e5)) return false;
  if (Object.keys(state.history || {}).length < 3) return false;
  return true;
}
function donaTarjeta() {
  if (!donaPuede()) return;
  const host = $("#view");
  if (!host || $("#donaCard")) return;
  const c = document.createElement("div");
  c.className = "card"; c.id = "donaCard";
  c.style.cssText = "margin-top:14px;border-left:4px solid var(--gold)";
  c.innerHTML = '<h3>☕ Que el que venga detrás lo tenga igual</h3>' +
    '<p class="small">MICABO es gratis y lo seguirá siendo: sin muros ni planes. Lo sostiene la propia tropa — los que ya llevan galón o van a por él — con un café voluntario. Tu café paga el dominio y el servidor; el estudio, gratis de por vida.</p>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">' +
    '<button class="btn btn-gold btn-sm" id="donaSi">☕ Invitar a un café</button>' +
    '<button class="btn btn-ghost btn-sm" id="donaYa">🫡 Ya colaboro</button>' +
    '<button class="btn btn-ghost btn-sm" id="donaNo">Ahora no</button></div>';
  host.appendChild(c);
  $("#donaSi").onclick = () => { state.donation.last = Date.now(); save(); location.hash = donaURL(); c.remove(); toast("☕ ¡Gracias de corazón!"); };
  $("#donaYa").onclick = () => { state.donation.off = Date.now(); save(); c.remove(); toast("🫡 De corazón. Aquí seguirá todo gratis."); };
  $("#donaNo").onclick = () => { state.donation.later = Date.now(); save(); c.remove(); };
}

/* el logo del documento se pide una vez y se queda en memoria */
async function logoParaDoc() { try { return await window.logoDataURI(); } catch (e) { return ""; } }

function descargaArchivo(nombre, contenido, tipo) {
  /* v271: el ancla debe estar en el documento para que Safari/iOS descargue,
     y la URL del blob se libera después (antes se quedaba en memoria). */
  const url = URL.createObjectURL(new Blob([contenido], { type: tipo }));
  const a = document.createElement("a");
  a.href = url; a.download = nombre; a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { try { document.body.removeChild(a); URL.revokeObjectURL(url); } catch (e) {} }, 2000);
}
/* ===== Mi presentación (tramitador de convocatoria) =====
   Honestidad: MICABO NO tramita oficialmente (la instancia se presenta en la sede
   electrónica de Defensa). Aquí preparamos: fechas reales, checklist personal,
   tus datos y un dossier imprimible. Oficial vs previsto (~) siempre distinguido. */
const TRAMITA = {
  cabo: {
    ico: "🪖", nombre: "Ascenso a Cabo (ET)",
    estado: "I/26 EN CURSO (oficial): solicitudes cerradas el 26-sep-2026 y curso preparatorio en tu UCO del 4-ene al 19-feb-2027. Fecha y sede del examen, pendientes en Rincón de Tropa.",
    prev: true,
    items: [
      { id: "dni", t: "DNI o TIP en vigor", s: "míralo HOY: si caduca antes del examen, pide cita ya" },
      { id: "instancia", t: "Instancia Apéndice I + plazas Apéndice III", s: "modelo de las bases I/26 (BOD nº 178); el de la próxima, PENDIENTE. Prepara tu borrador en el asistente y entrégalo a tu UCO" },
      { id: "hoja", t: "Hoja General de Servicios compulsada + DIC", s: "y méritos no anotados, informe del Jefe de la UCO y Apéndice II, según bases I/26" },
      { id: "drogas", t: "Certificado de no positivo en drogas (Modelo XVII)", s: "prueba dentro del periodo que exijan las bases; pídelo con tiempo a tu UCO" },
      { id: "pdf", t: "PDF único en color para tu UCO", s: "en I/26 se llamaba «DNI_apellido1_apellido2»; no lo subas a MICABO" },
      { id: "plan", t: "Plan de estudio en marcha", s: "examen tipo I/25: 50 preguntas + 5 reserva en 70 min sobre el temario oficial de Cabo (2 capítulos). Entrena con el Simulacro y los tests del Temario" }
    ]
  },
  cabo1: {
    ico: "⭐", nombre: "Ascenso a Cabo 1º (ET)",
    estado: "I/26 FINALIZADO (oficial): la fase presencial en Academias terminó el 9-oct-2026. La siguiente (I/27) se prevé ~1er trimestre 2027, aún sin publicar.",
    prev: false,
    items: [
      { id: "presencial", t: "Si hiciste el curso I/26", s: "la fase presencial terminó el 9-oct-2026; guarda tu certificado/orden de clasificación para el ascenso con ocasión de vacante" },
      { id: "dni", t: "DNI o TIP en vigor", s: "míralo HOY: si caduca antes del examen, pide cita ya" },
      { id: "instancia", t: "Instancia: modelo oficial de las bases I/27", s: "aún sin publicar (PENDIENTE) — aviso en cuanto salga en el BOD (canal @galon_cabo1); prepara ya tu borrador en el asistente" },
      { id: "hoja", t: "Hoja General de Servicios + DIC e informe del Jefe de la UCO", s: "y méritos dentro de plazo, según bases I/26 (BOD nº 62)" },
      { id: "drogas", t: "Certificado de no positivo en drogas (Modelo XVII)", s: "ventana exacta de la próxima: PENDIENTE de verificar en bases" },
      { id: "pdf", t: "PDF único en color para tu UCO", s: "en I/26 se llamaba «DNI_apellido1_apellido2»; no lo subas a MICABO" }
    ]
  },
  perm: {
    ico: "🎯", nombre: "Permanencia (Tropa y Marinería)",
    estado: "PROCESO 2026 EN TRAMO FINAL (oficial: solicitudes 18-jun → 7-jul; efectos de carrera 31-dic-2026). Citación/resultados del examen: pendientes de contraste público. Próxima convocatoria ~junio 2027.",
    prev: false,
    items: [
      { id: "citacion", t: "Vigila citación y resultados", s: "se publican en intranet/BOD — aviso en @galon_permanencia en cuanto conste oficialmente" },
      { id: "dni", t: "DNI o TIP en vigor", s: "míralo HOY: si caduca antes del examen, pide cita ya" },
      { id: "compromiso", t: "Compromiso de larga duración", s: "la condición de militar de carrera se adquiere el 31-dic-2026 (lo ya convocado, oficial)" },
      { id: "instancia27", t: "Solicitud Apéndice 1 (2027)", s: "convocatoria ~junio 2027 (previsión); modelo y plazo PENDIENTES hasta el BOD. Prepara ya tu borrador en el asistente" },
      { id: "titulacion", t: "Titulación: Técnico o equivalente", s: "y méritos legalizados o copia electrónica auténtica, según bases 2026 (BOD nº 116)" },
      { id: "plan", t: "Plan de estudio en marcha", s: "examen de 100 preguntas en 120 min — entrena con el Simulacro de Permanencia" }
    ]
  }
};

function tramitaDe(curso) {
  state.tramita[curso] = state.tramita[curso] || { checks: {}, datos: {} };
  state.tramita[curso].checks = state.tramita[curso].checks || {};
  state.tramita[curso].datos = state.tramita[curso].datos || {};
  return state.tramita[curso];
}

function convosDe(id) {
  const C = window.GALON_CONVOS || { cursos: [] };
  return C.cursos.filter(x => x.id === id)[0] || null;
}

function vTramita() {
  const cards = Object.keys(TRAMITA).map(id => {
    const T = TRAMITA[id], tr = tramitaDe(id), C = convosDe(id);
    const done = T.items.filter(it => tr.checks[it.id]).length;
    const hito1 = C && C.hitos && C.hitos[0] ? esc(C.hitos[0].k) + ": " + esc(C.hitos[0].d) + (C.hitos[0].est ? " ~" : "") : "";
    return '<a class="mode" href="#/tramita/' + id + '"><span class="mi">' + T.ico + '</span><b>' + esc(T.nombre) + '</b><span>' +
      (T.prev ? '⚠️ ' : '') + esc(hito1) + ' · checklist ' + done + '/' + T.items.length + '</span></a>';
  }).join("");
  view().innerHTML =
    '<div class="view-head"><a class="back" href="#/mas">←</a><h1>Mi presentación 🧾</h1></div>' +
    '<p class="small muted">Lo de presentarte a la convocatoria sin agobios: fechas reales, checklist documental y un dossier imprimible. Se queda solo en este dispositivo, no se envía a MICABO. MICABO prepara; la graba tu UCO en SIPERDEF/COT según las bases.</p>' +
    '<div class="card" style="margin-bottom:12px;border-left:5px solid var(--gold)"><b>🧾 Asistente para rellenar la solicitud</b><p class="small muted">Paso a paso por curso, sin DNI/TIP ni contraseñas, con checklist y dossier local.</p><a class="btn btn-green btn-sm" href="#/asistente/' + state.course + '">Preparar mi solicitud →</a></div>' +
    '<div class="grid2">' + cards + '</div>';
}

function vTramitaCurso(id) {
  const T = TRAMITA[id];
  if (!T) { location.hash = "#/tramita"; return; }
  const tr = tramitaDe(id), C = convosDe(id);
  const done = T.items.filter(it => tr.checks[it.id]).length;
  const fechas = C && C.hitos ? C.hitos.map(h2 => {
    const ico = h2.ahora ? "⏳" : (h2.est ? "📅" : "✅");
    return '<li style="list-style:none;display:flex;gap:8px;padding:6px 0;border-top:1px dashed var(--line)"><span>' + ico + '</span><div><b>' + esc(h2.k) + '</b><div style="color:var(--muted);font-weight:700;font-size:.92rem">' + esc(h2.d) + (h2.est ? " ~" : "") + '</div></div></li>';
  }).join("") : "";
  view().innerHTML =
    '<div class="view-head"><a class="back" href="#/tramita">←</a><h1>' + T.ico + ' ' + esc(T.nombre) + '</h1></div>' +
    '<div class="card" style="border-left:4px solid ' + (T.prev ? "var(--gold)" : "var(--ok)") + '"><b>' + esc(T.estado) + '</b></div>' +
    (fechas ? '<div class="card" style="margin-top:12px"><h3>🗓 Fechas (' + esc((C || {}).actualizado || "") + ')</h3><ul style="margin:0;padding:0">' + fechas + '</ul><p class="small muted" style="margin-top:8px">~ = prevista según el calendario de años anteriores. Las oficiales, en el BOD.</p></div>' : '') +
    '<div class="card" style="margin-top:12px"><h3>✅ Mi checklist documental (' + done + '/' + T.items.length + ')</h3>' +
    T.items.map(it => '<label style="display:flex;gap:10px;align-items:flex-start;padding:9px 0;border-top:1px dashed var(--line);cursor:pointer"><input type="checkbox" data-ck="' + it.id + '"' + (tr.checks[it.id] ? " checked" : "") + ' style="margin-top:3px;width:18px;height:18px;accent-color:var(--gold)"><span><b>' + esc(it.t) + '</b><br><span class="small muted">' + esc(it.s) + '</span></span></label>').join("") +
    '</div>' +
    '<div class="card" style="margin-top:12px;border-left:5px solid var(--gold)"><h3>🧾 Asistente para rellenar la solicitud</h3>' +
    '<p class="small muted">Se queda solo en este dispositivo, no se envía a MICABO. Sin DNI/TIP, email, teléfono, contraseñas ni certificados.</p>' +
    '<a class="btn btn-green btn-sm" href="#/asistente/' + id + '">Preparar mi solicitud →</a> ' +
    '<button class="btn btn-ghost btn-sm" id="btnBorrarSolicitud" type="button">Borrar mis datos de la solicitud</button></div>' +
    '<div class="card" style="margin-top:12px"><button class="btn btn-gold btn-sm" id="btnDossier">📄 Descargar mi dossier de presentación (.html)</button>' +
    '<p class="small muted" style="margin-top:6px">Un documento con tus fechas y tu checklist, sin datos personales: para imprimir o guardar como PDF.</p></div>' +
    '<p class="small muted" style="margin:14px 4px">⚠️ MICABO prepara y avisa, pero <b>no tramita ni presenta oficialmente</b>: la graba tu UCO en SIPERDEF/COT y se remite por MENSADEF según las bases; usa el modelo oficial y los canales de la sede electrónica de Defensa que indiquen las bases vigentes.</p>';

  $$("#view [data-ck]").forEach(cb => cb.onchange = () => {
    const tr2 = tramitaDe(id);
    if (cb.checked) tr2.checks[cb.dataset.ck] = 1; else delete tr2.checks[cb.dataset.ck];
    save();
    const n = T.items.filter(it => tr2.checks[it.id]).length;
    toast(n === T.items.length ? "🎉 Checklist completa — dossier listo" : "Checklist " + n + "/" + T.items.length);
  });
  const bb = $("#btnBorrarSolicitud"); if (bb) bb.onclick = async () => {
    if (!await micaboConfirm("¿Borrar tus datos de la solicitud guardados en este dispositivo?",{titulo:"Borrar datos",ok:"Borrar",peligro:true})) return;
    store.del("solicitud");
    Object.values(state.tramita || {}).forEach(tr2 => { if (tr2) tr2.datos = {}; });
    save(); toast("Datos de la solicitud borrados de este dispositivo");
  };
  $("#btnDossier").onclick = () => { descargaArchivo("dossier-presentacion.html", dossierHTML(id), "text/html"); toast("📄 Dossier descargado"); };
}

function dossierHTML(id) {
  const T = TRAMITA[id], tr = tramitaDe(id), C = convosDe(id);
  const hoy = new Date().toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
  const fechas = C && C.hitos ? C.hitos.map(h2 => "<li style='margin:5px 0'>" + (h2.ahora ? "⏳" : (h2.est ? "📅" : "✅")) + " <b>" + esc(h2.k) + ":</b> " + esc(h2.d) + (h2.est ? " (prevista ~)" : "") + "</li>").join("") : "";
  const checks = T.items.map(it => "<tr>" +
    "<td style='padding:9px 8px;border-bottom:1px solid #e8e2d2;font-size:19px;width:34px'>" + (tr.checks[it.id] ? "✅" : "☐") + "</td>" +
    "<td style='padding:9px 8px;border-bottom:1px solid #e8e2d2'><b>" + esc(it.t) + "</b><br><span style='color:#6f675a;font-size:.9em'>" + esc(it.s) + "</span></td></tr>").join("");
  return "<!doctype html><html lang='es'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>Dossier de presentación</title></head>" +
    "<body style='margin:0;background:#f4f1e8;color:#2b2b26;font-family:Georgia,serif'>" +
    "<div style='max-width:760px;margin:0 auto;padding:26px 18px'>" +
    "<div style='background:#2f3e2e;color:#fff;border-radius:14px;padding:22px 20px'>" +
    "<div style='font-size:.85rem;letter-spacing:.14em;color:#d9b64e'>MICABO · TU ACADEMIA DE TROPA</div>" +
    "<h1 style='margin:6px 0 4px;font-size:1.5rem'>" + T.ico + " Mi dossier de presentación</h1>" +
    "<div style='opacity:.9'>" + esc(T.nombre) + "</div></div>" +
    "<div style='background:#fff;border:1px solid #e8e2d2;border-radius:14px;padding:18px;margin-top:14px'><b>" + esc(T.estado) + "</b></div>" +
    (fechas ? "<h2 style='font-size:1.05rem;margin:20px 0 8px;color:#4c5b43'>🗓 Fechas clave</h2><ul style='padding-left:18px;margin:0'>" + fechas + "</ul>" : "") +
    "<h2 style='font-size:1.05rem;margin:20px 0 8px;color:#4c5b43'>✅ Checklist documental</h2>" +
    "<table style='width:100%;border-collapse:collapse;background:#fff;border:1px solid #e8e2d2;border-radius:12px'>" + checks + "</table>" +
    "<p style='color:#6f675a;font-size:.88em;margin-top:18px'>Documento de trabajo generado por MICABO el " + hoy + ". <b>No es una instancia oficial</b> ni sustituye a la presentación en la sede electrónica de Defensa: usa siempre el modelo de las bases publicadas en el Boletín Oficial de Defensa. Las fechas marcadas con ~ son previstas según el calendario de años anteriores.</p>" +
    "</div></body></html>";
}


/* ===== Asistente para rellenar la solicitud (v334, completo v363) =====
   Fuente única de requisitos/plazos/documentación:
   asistente-solicitud-datos-oficiales.md (Convocatorias) + GALON_CONVOS.
   Privacidad: respuestas en una clave local separada del estado sincronizado;
   no pide DNI/TIP, tarjeta militar, contraseñas ni certificados y no envía
   nada a servidor. MICABO prepara; no presenta ni tramita oficialmente. */
const ASISTENTE_SOLICITUD = {
  cabo: {
    nombre: "Ascenso a Cabo (ET)",
    fuente: "Res. 551/13174/26 · BOD nº 178 · 11-sep-2026",
    modelo: "Instancia Apéndice I con plazas del Apéndice III (mínimo 1, nunca vacío; más de 12, otro Apéndice I renumerado) y Apéndice II de documentación de la UCO",
    cve: "CVE BOD-2026-178-22992 (Apéndice I), verificable en sede.defensa.gob.es/acceda/bod",
    empleo: "soldado",
    empleoTexto: "soldado de tropa del Ejército de Tierra",
    anos: 4,
    anosTexto: "4 años de servicios efectivos ininterrumpidos en el mismo Ejército (en I/26, a 30-abr-2027; fecha de la próxima: PENDIENTE)",
    plazo: "I/26: 15 días naturales desde el día siguiente al BOD (12→26-sep-2026, cerrado). Próxima convocatoria: plazo PENDIENTE.",
    via: "Tu UCO graba en COT/SIPERDEF código 5C2026 001 antes del fin de plazo, con tu correo particular en observaciones (dáselo a tu UCO, no a MICABO), imprime 2 justificantes de carga que firmas (uno para ti) y remite por MENSADEF al Director del CEFOT nº 1 el PDF único legalizado (asunto 5C_ACRÓNIMO UCO_1) y, en mensaje aparte, los IPEC OM 85/2002 compulsados y cifrados con PETRADEC. Código de la próxima: PENDIENTE.",
    requisitos: [
      "4 años de permanencia en determinado tipo de destinos (OM 19/2009).",
      "Zona de escalafón I/26 entre 60032900 y 67514100; próxima: PENDIENTE.",
      "Servicio activo (salvo AC11/AC32/AC51 no destinable), servicios especiales o excedencia voluntaria art. 110.1 d)/e) de la Ley 39/2007.",
      "No haber agotado 4 convocatorias (art. 16.8 RD 168/2009), no ser alumno de Enseñanza de Formación y tener nacionalidad o acta de juramento.",
      "Certificado del Jefe de la UCO de no positivo en drogas, con prueba de al menos 2 años anteriores al fin del plazo (Modelo XVII).",
      "TGCF en SIPERDEF posterior a 1-ene-2025 en I/26; ventana de la próxima: PENDIENTE. Edad: no consta límite en las bases I/26.",
      "Incompatible con el XXIX Curso de Cambio de Especialidad en I/26; próxima: PENDIENTE."
    ],
    documentos: [
      ["instancia", "1 · Instancia Apéndice I con plazas Apéndice III", "Mínimo 1 plaza, apartado C nunca vacío; más de 12 plazas, otro Apéndice I renumerado. Sin plaza no hay examen."],
      ["cot", "2 · Justificante de carga COT", "2 ejemplares firmados por ti: uno para tu unidad y otro para ti. Correo particular en observaciones de COT."],
      ["apendice2", "3 · Apéndice II (documentación de la UCO)", "Relación de documentos con aspas, conformidad tuya y firma del Jefe del Negociado de Personal."],
      ["hoja", "4 · Hoja General de Servicios SIPERDEF + DIC", "Impresa desde SIPERDEF (no portal personal), compulsada y firmada de conformidad; DIC con originales/compulsados de méritos no anotados."],
      ["informe", "5 · Informe complementario del Jefe de la UCO", "Debe decir expresamente «favorable» o «desfavorable» motivado."],
      ["drogas", "6 · Certificado no positivo drogas (Modelo XVII)", "Del Jefe de la UCO, prueba dentro del periodo de las bases."],
      ["titulaciones", "7 · Titulaciones del Sistema Educativo General", "Solo cuentan las anotadas en dato ES o FT de SIPERDEF en vigor al fin de plazo, o en trámite validado por MADOC."],
      ["tgcf", "8 · Justificante TGCF si no consta en SIPERDEF", "TGCF posterior al 1-ene-2025 con «Apto», «No apto médico» o «Maternidad» anotado en SIPERDEF antes del fin de plazo; justificante de la Junta de Área solo si no consta. Si consta, «No me aplica»."],
      ["maternidad", "8 bis · Protección maternidad art. 26.6 RD 168/2009", "Instancia + informe Servicios Médicos de tu unidad si no puedes acreditar físicas por embarazo/parto/posparto. Si no es tu caso, «No me aplica»."],
      ["otros", "9 · Cualquier otro documento que quieras hacer constar", "Solo si aporta algo al expediente. Si no hay ninguno, «No me aplica»."],
      ["ipec", "10 · Colección IPEC OM 85/2002 (mensaje aparte)", "En poder de tu UCO, compulsados y cifrados con PETRADEC, nunca en el mismo mensaje que el expediente. Comprueba que tu UCO los remite."],
      ["pdf", "PDF único en color, en orden y legalizado", "«DNI_apellido1_apellido2», sin comprimir ni cifrar, mismo orden 1-9 y legalizado digitalmente como copia fiel. Para tu UCO, no para MICABO."]
    ]
  },
  cabo1: {
    nombre: "Ascenso a Cabo 1º (ET)",
    fuente: "Res. 551/04582/26 · BOD nº 62 · 31-mar-2026",
    modelo: "Instancia Anexo I con plazas del Anexo IV (mínimo 1, nunca vacío; más de 12, otro Anexo I renumerado) y Anexo II de documentación de la UCO",
    cve: "CVE BOD-2026-062-8044 (Anexo I) y BOD-2026-062-8045 (Anexo II), verificables en sede.defensa.gob.es/acceda/bod",
    empleo: "cabo",
    empleoTexto: "Cabo",
    anos: 6,
    anosTexto: "6 años de servicios efectivos en el empleo de Cabo al fin del plazo",
    plazo: "I/26: 15 días naturales (cerró el 15-abr-2026). Próxima I/27: plazo PENDIENTE (~1er trimestre 2027, previsión).",
    via: "Código de convocatoria I/26: 5T113 2026 001 (no confundir con el de grabación). Tu UCO graba en COT/SIPERDEF código 51 2026 001 antes del fin de plazo, con tu correo particular en observaciones (dáselo a tu UCO, no a MICABO), imprime 2 justificantes de carga que firmas (uno para ti) y remite por MENSADEF al Director del CEFOT nº 1 el PDF único legalizado (asunto 51_ACRÓNIMO UCO_1) y, en mensaje aparte, los IPEC OM 85/2002 compulsados y cifrados. Código de la próxima: PENDIENTE.",
    requisitos: [
      "3 años de permanencia en determinado tipo de destinos (OM 19/2009, mod. OM 12/2019).",
      "Zona de escalafón I/26 entre 30003900 y 32357200; próxima: PENDIENTE.",
      "Servicio activo, servicios especiales o excedencia voluntaria art. 110.1 d)/e); durante el curso, servicio activo.",
      "No haber agotado 4 convocatorias, no ser alumno de Enseñanza de Formación y revisar incompatibilidades con cursos de Cambio de Especialidad citados en bases.",
      "Certificado de no positivo en drogas (Modelo XVII); la modificación BOD nº 71 amplió la ventana a 2 años en I/26 y el literal de la próxima queda PENDIENTE de verificar.",
      "TGCF en SIPERDEF posterior a 1-ene-2025 en I/26; ventana de la próxima: PENDIENTE. Edad y titulación: no consta límite en las bases I/26."
    ],
    documentos: [
      ["instancia", "1 · Instancia Anexo I con plazas Anexo IV", "Mínimo 1 plaza de tu especialidad, apartado C nunca vacío; más de 12, otro Anexo I renumerado."],
      ["cot", "2 · Justificante de carga COT", "2 ejemplares firmados por ti: uno para tu unidad y otro para ti. Correo particular en observaciones de COT."],
      ["apendice2", "3 · Anexo II (documentación de la UCO)", "Relación digital/física con aspas, conformidad tuya y firma del Jefe del Negociado de Personal."],
      ["hoja", "4 · Hoja General de Servicios SIPERDEF + DIC", "Impresa desde SIPERDEF (no portal personal), compulsada y firmada de conformidad; DIC con originales/compulsados de méritos no anotados."],
      ["informe", "5 · Informe complementario del Jefe de la UCO", "Debe decir expresamente «favorable» o «desfavorable» motivado."],
      ["drogas", "6 · Certificado no positivo drogas (Modelo XVII)", "Del Jefe de la UCO, prueba dentro del periodo de las bases."],
      ["titulaciones", "7 · Titulaciones del Sistema Educativo General", "Solo cuentan las anotadas en dato ES o FT de SIPERDEF, o en trámite de acreditación validado por MADOC."],
      ["tgcf", "8 · Justificante TGCF si no consta en SIPERDEF", "TGCF posterior al 1-ene-2025 con «Apto», «No apto médico» o «Maternidad» anotado en SIPERDEF antes del fin de plazo; justificante de la Junta de Área solo si no consta. Si consta, «No me aplica»."],
      ["maternidad", "8 bis · Protección maternidad art. 26.6 RD 168/2009", "Instancia + informe del Servicio Médico de tu UCO si aplica. Si no es tu caso, «No me aplica»."],
      ["otros", "9 · Cualquier otro documento que quieras hacer constar", "Solo si aporta algo al expediente. Si no hay ninguno, «No me aplica»."],
      ["ipec", "10 · Colección IPEC OM 85/2002 (mensaje aparte)", "En poder de tu UCO, compulsados y cifrados, nunca en el mismo MENSADEF que el expediente. Comprueba que tu UCO los remite."],
      ["pdf", "PDF único en color, en orden y legalizado", "«DNI_apellido1_apellido2», sin comprimir ni cifrar, mismo orden 1-9 y legalizado digitalmente como copia fiel. Para tu UCO, no para MICABO."]
    ]
  },
  perm: {
    nombre: "Permanencia (Tropa y Marinería)",
    fuente: "Res. 452/08724/26 · BOD nº 116 · 17-jun-2026",
    modelo: "Solicitud Apéndice 1 (descargable en intranet Defensa: Órgano Central/Personal/Personal militar/Reclutamiento/Área de Procesos de Selección/2026) + modelo 790 de tasas (Apéndice 2, vía IPS)",
    cve: "BOD nº 116 de 17-jun-2026, verificable en sede.defensa.gob.es/acceda/bod; Apéndice 1 también en intranet según base común Cuarta",
    empleo: "tropa",
    empleoTexto: "personal de tropa y marinería con compromiso de larga duración",
    anos: 14,
    anosTexto: "14 años de servicios al fin del plazo, los últimos 5 en el ejército solicitado; régimen transitorio Ley 8/2006: 8 años",
    plazo: "2026: 20 días naturales desde el día siguiente al BOD (18-jun→7-jul-2026, cerrado); méritos acreditados antes del 15-jul-2026. Próxima 2027: plazo PENDIENTE (~junio 2027, previsión).",
    via: "Entregas la documentación a través del Jefe de tu UCO: carga obligatoria en COT/SIPERDEF (5P 2026 001 ET, 6P Armada, 7P EA) de forma inmediata y en plazo, con justificante para ti, y oficio MENSADEF al Director del CEFOT nº 1 (ET) con base Cuarta + Hoja General de Servicios actualizada, nota de reparos si hay y méritos, verificado/autenticado por Jefe UCO u Órgano de Personal y firmado de conformidad por ti. Solo si COT falla, en ET se remite sellada/registrada a pselectivos-cefot1@mde.es en plazo. Códigos de la próxima: PENDIENTE.",
    requisitos: [
      "Compromiso de larga duración en vigor en la fecha de efectos (31-dic del año de la convocatoria en 2026).",
      "Titulación mínima: Técnico del Sistema Educativo Español o equivalente, o estar en condiciones de obtenerla en plazo.",
      "Servicio activo o excedencia voluntaria art. 110.1 d)/e), evaluación favorable (art. 11 RD 168/2009) y tiempos mínimos en destinos.",
      "Máximo 3 convocatorias ordinarias + 2 extraordinarias, con la última extraordinaria en los 5 años anteriores al fin del compromiso.",
      "«Apto» en pruebas físicas periódicas OM 54/2014 y, en su caso, aptitud psicofísica DEF/15/2026 con certificado médico al inicio. Edad: no consta límite en las bases 2026."
    ],
    documentos: [
      ["solicitud", "1 · Solicitud Apéndice 1", "Con documentación adjunta marcada con X y declaraciones del apartado D. Descargable en intranet según base Cuarta."],
      ["tasa", "2 · Modelo 790 derechos de examen (Apéndice 2)", "Ejemplar para la Administración validado por entidad financiera o justificante de pago vía IPS, o acreditación de exención/reducción."],
      ["titulacion", "3 · Titulación exigida", "Original o copia legalizada/copia electrónica auténtica de Técnico o equivalente, o acreditación de estar en condiciones de obtenerla en plazo."],
      ["meritos", "4 · Otra documentación del concurso", "Legalizada o copia electrónica auténtica: recompensas, titulaciones académicas/idiomas y otros méritos que no figuren en SIPERDEF."],
      ["hoja", "5 · Hoja General de Servicios SIPERDEF actualizada", "Verificada/autenticada por Jefe UCO u Órgano de Personal, firmada de conformidad por ti, con documentos de méritos relacionados."],
      ["reparos", "6 · Nota de reparos SIPERDEF si hay errores", "Con Vº Bº del Jefe de tu UCO y tu conforme, nunca con fecha posterior al fin de plazo. Sin errores, «No me aplica»."],
      ["fisicas", "7 · Pruebas físicas en SIPERDEF (XG/ZF)", "Basta que el dato XG o ZF esté actualizado con las pruebas periódicas; compruébalo con tu UCO."],
      ["ipec", "8 · Informes de evaluación/IPEC de tu UCO", "La UCO/junta remite la documentación de evaluación; comprueba que consta y que no falta ningún informe."],
      ["medico", "9 · Certificado médico oficial Apéndice 5 + reconocimiento", "Para las pruebas físicas: certificado según Apéndice 5 expedido dentro de los 30 días naturales anteriores, entregado al inicio; sin él, 0 en aptitudes psicofísicas. Reconocimiento médico: apto/no apto."],
      ["baremo", "10 · Apéndice 4, cálculo del baremo", "Lo completa el Órgano de Selección, no tú: tu trabajo es aportar y acreditar los méritos. Marca «No me aplica» si ya aportaste los méritos."],
      ["pdf", "11 · PDF único en color para MENSADEF (instrucción CEFOT 2026)", "Resumen CEFOT 2026: único PDF en color por aspirante nombrado «DNI, APELLIDO1 APELLIDO2, NOMBRE». Forma de remisión de la próxima: PENDIENTE en intranet/Rincón de Tropa."]
    ]
  }
};

function asistenteDatos() {
  const d = store.get("solicitud", {}) || {};
  if (!d.respuestas || typeof d.respuestas !== "object") d.respuestas = {};
  if (!d.documentos || typeof d.documentos !== "object") d.documentos = {};
  if (!["cabo", "cabo1", "perm"].includes(d.respuestas.curso)) d.respuestas.curso = state.course;
  d.paso = Math.max(0, Math.min(7, Math.floor(Number(d.paso) || 0)));
  return d;
}
function asistenteGuardar(d) { store.set("solicitud", d); }
function asistenteCurso(d) { return ASISTENTE_SOLICITUD[d.respuestas.curso] || ASISTENTE_SOLICITUD.cabo; }
function asistenteOpcion(nombre, valor, texto, actual, ayuda) {
  return '<label class="asist-opcion"><input autocomplete="off" type="radio" name="' + nombre + '" value="' + valor + '"' +
    (actual === valor ? " checked" : "") + '><span><b>' + esc(texto) + '</b>' +
    (ayuda ? '<small>' + esc(ayuda) + '</small>' : '') + '</span></label>';
}
function asistenteSelect(nombre, etiqueta, opciones, actual, ayuda) {
  return '<div class="asist-campo"><label for="asist-' + nombre + '">' + esc(etiqueta) + '</label>' +
    '<select autocomplete="off" id="asist-' + nombre + '" name="' + nombre + '">' +
    opciones.map(o => '<option value="' + o[0] + '"' + (actual === o[0] ? " selected" : "") + '>' + esc(o[1]) + '</option>').join("") +
    '</select>' + (ayuda ? '<p class="small muted">' + esc(ayuda) + '</p>' : '') + '</div>';
}
function asistenteDocsOficiales(cursoId) {
  const BIB = (window.BIBLIO || []).filter(x => x.id === cursoId)[0];
  if (!BIB) return [];
  return BIB.grupos.filter(g => /convocatoria/i.test(g.n)).reduce((a, g) => a.concat(g.docs), []);
}
function asistenteEvaluar(d) {
  const r = d.respuestas, A = asistenteCurso(d), ok = [], revisar = [], falta = [];
  if (r.empleo === A.empleo) ok.push("Empleo indicado coincide con el de la última convocatoria: " + A.empleoTexto + ".");
  else if (r.empleo) revisar.push("Empleo indicado no coincide con «" + A.empleoTexto + "» de la última convocatoria; confírmalo en las bases vigentes.");
  else falta.push("Indica tu empleo actual orientativo.");
  const anos = Number(r.anos);
  if (!Number.isFinite(anos) || r.anos === "" || r.anos == null) falta.push("Indica tus años de servicios orientativos: " + A.anosTexto + ".");
  else if (r.curso === "perm" && anos >= 8 && anos < 14) revisar.push("Con " + anos + " años podrías entrar solo por el régimen transitorio de la Ley 8/2006 si te aplica; no es una promesa de admisión.");
  else if (anos >= A.anos) ok.push("Antigüedad orientativa alcanza el mínimo de la última convocatoria (" + A.anosTexto + ").");
  else revisar.push("Antigüedad orientativa por debajo del mínimo de la última convocatoria (" + A.anosTexto + ").");
  if (r.curso === "perm") {
    if (r.compromiso === "si") ok.push("Compromiso de larga duración indicado en vigor; debe seguirlo en la fecha de efectos.");
    else if (r.compromiso === "no") revisar.push("Sin compromiso de larga duración en vigor no consta el requisito de Permanencia 2026.");
    else falta.push("Confirma si tu compromiso de larga duración estará en vigor en la fecha de efectos.");
    if (r.ultimos5 === "si") ok.push("Últimos 5 años en el ejército solicitado, según tu respuesta.");
    else if (r.ultimos5 === "no") revisar.push("Revisa el requisito de los últimos 5 años en el ejército solicitado.");
    else falta.push("Confirma los últimos 5 años en el ejército solicitado.");
  } else {
    if (r.destinos === "si") ok.push("Permanencia en determinado tipo de destinos indicada como cumplida.");
    else if (r.destinos === "no") revisar.push("Revisa la permanencia en determinado tipo de destinos exigida en la última convocatoria.");
    else falta.push("Comprueba tu permanencia en determinado tipo de destinos.");
  }
  const situaciones = r.curso === "perm" ? ["activo", "excedencia"] : ["activo", "especiales", "excedencia"];
  if (situaciones.includes(r.situacion)) ok.push("Situación administrativa indicada entre las contempladas en la última convocatoria.");
  else if (r.situacion) revisar.push("Situación administrativa no contemplada expresamente en el resumen oficial cargado; revísala en las bases vigentes.");
  else falta.push("Indica tu situación administrativa orientativa.");
  if (r.edad) ok.push("Edad orientativa anotada solo en este navegador; no consta límite de edad en las bases de la última convocatoria.");
  else falta.push("Edad orientativa sin anotar; no consta límite de edad en las bases de la última convocatoria.");
  if (r.curso === "perm") {
    if (["tecnico", "fpmedio", "fpsuperior"].includes(r.titulacion)) ok.push("Titulación indicada: Técnico o superior de FP; acredita el título según bases.");
    else if (["bachiller", "grado", "master", "equivalencia", "otra"].includes(r.titulacion)) revisar.push("Equivalencia con Técnico: solo vale la que reconozcan las bases oficiales; contraste PENDIENTE, no la des por hecha.");
    else if (r.titulacion === "enplazo") revisar.push("Titulación en condiciones de obtenerla en plazo: acredita fechas y literal de las bases vigentes.");
    else if (r.titulacion && r.titulacion !== "nose") revisar.push("Titulación indicada por debajo de Técnico o equivalente, mínimo de Permanencia 2026.");
    else falta.push("Indica tu titulación; Permanencia 2026 exigía Técnico o equivalente.");
    if (r.titulacionAnotada === "si") ok.push("Titulación legalizada/copia auténtica indicada como preparada.");
    else if (r.titulacionAnotada === "no" || r.titulacionAnotada === "nose" || !r.titulacionAnotada) falta.push("Prepara la titulación legalizada o en copia electrónica auténtica (secretaría del centro, notaría, Intervención Militar u oficina de registro).");
  } else if (r.titulacion) {
    ok.push("Titulación anotada; no consta límite de titulación en las bases de la última convocatoria.");
    if (r.titulacionAnotada === "si") ok.push("Titulación consta en dato ES o FT de SIPERDEF, como exigen las bases para que cuente.");
    else if (r.titulacionAnotada === "tramite") revisar.push("Titulación en trámite: aporta el documento validado por MADOC que justifique el trámite.");
    else if (r.titulacionAnotada === "na") ok.push("Sin titulación que aportar: nada que anotar en ES/FT.");
    else falta.push("Comprueba en tu UCO que tu titulación está anotada en dato ES o FT de SIPERDEF: si no consta, no cuenta aunque tengas el título.");
  }
  else falta.push("Indica tu titulación orientativa para preparar el historial.");
  if (r.fisicas === "apto") ok.push("Físicas/TGCF indicados como apto o con calificación registrada; ventana de la próxima: PENDIENTE.");
  else if (r.fisicas === "noapto") revisar.push("Físicas/TGCF indicados como no apto o no válido; revisa bases y plazos de recuperación.");
  else falta.push("Comprueba tu calificación física/TGCF en SIPERDEF; ventana de la próxima: PENDIENTE.");
  if (r.curso === "perm") {
    if (r.certificado === "si") ok.push("Aptitud psicofísica/certificado médico indicado como preparado si las bases lo exigen.");
    else falta.push("Prepara, si aplica, la aptitud psicofísica DEF/15/2026 y certificado médico al inicio.");
  } else {
    if (r.certificado === "si") ok.push("Certificado de no positivo en drogas Modelo XVII indicado como preparado.");
    else falta.push("Pide/prepara el certificado de no positivo en drogas Modelo XVII dentro de la ventana de las bases.");
  }
  if (r.agotadas === "si") revisar.push("Has indicado convocatorias agotadas o límite alcanzado; confírmalo antes de preparar la solicitud.");
  else if (r.agotadas === "nose") falta.push("Comprueba cuántas convocatorias has consumido y si has agotado el límite.");
  else if (r.agotadas === "no") ok.push("No has indicado límite de convocatorias agotado.");
  if (r.alumno === "si") revisar.push("Alumno de Enseñanza de Formación: incompatibilidad a revisar en las bases vigentes.");
  else if (r.alumno === "nose") falta.push("Confirma si eres alumno de Enseñanza de Formación o tienes otra incompatibilidad.");
  if (!r.unidad || r.unidad === "nose") falta.push("Aclara con qué UCO coordinarás la grabación de la solicitud.");
  A.documentos.forEach(doc => { if (asistenteEstadoDoc(d, doc[0]) === "falta") falta.push("Documento por preparar: " + doc[1] + "."); });
  revisar.push("Próxima convocatoria PENDIENTE: fechas, plazo, escalafón, código COT, plazas, ventana TGCF y modelo vigente hasta que salgan en el BOD.");
  return { ok, revisar, falta };
}


const ASISTENTE_AYUDA_DOC = {
  instancia: "Dónde conseguirlo: el modelo sale con las bases en el BOD; tu borrador MICABO te sirve para no dejar huecos. Si no localizas el modelo, pide ayuda en el Órgano de Gestión de Personal de tu UCO o en la OFAP de tu acuartelamiento. Ejemplo: rellena primero el borrador y pasa los datos tal cual al Apéndice oficial.",
  solicitud: "Dónde conseguirlo: el Apéndice 1 sale con las bases en el BOD; tu borrador MICABO te sirve para no dejar huecos. Si no localizas el modelo, pide ayuda en tu UCO o en la OFAP. Ejemplo: pasa los datos del borrador al Apéndice 1 sin cambiar el orden de méritos.",
  cot: "Dónde conseguirlo: lo genera tu UCO al grabar tu solicitud en SIPERDEF/COT. Pídelo expresamente al entregar la documentación y guárdalo: es tu prueba de presentación. Ejemplo: «¿Me das el justificante de carga COT de mi solicitud?»",
  apendice2: "Dónde conseguirlo: viene con las bases en el BOD, junto a la instancia. Si te falta, tu UCO o la OFAP te orientan sobre el modelo vigente. No uses un modelo de otra convocatoria sin contrastarlo.",
  hoja: "Dónde conseguirla: pídela en el Órgano de Gestión de Personal de tu UCO (Hoja General de Servicios de SIPERDEF, compulsada, con DIC). Revisa que tus destinos, cursos y méritos constan; si falta algo, dilo antes de entregar. Ejemplo: pide la hoja con tiempo y compárala con tus certificados.",
  informe: "Dónde conseguirlo: lo emite el Jefe de tu UCO según las bases. Tú solo tienes que pedirlo con margen y comprobar que se adjunta a tu expediente. Ejemplo: avisa a tu mando/órgano de personal en cuanto salga la convocatoria.",
  drogas: "Dónde conseguirlo: certificado del Jefe de la UCO (Modelo XVII) sobre la prueba de no positivo dentro del periodo de las bases. Pregunta en tu UCO cuándo consta tu última prueba y si entra en ventana. No subas el certificado a MICABO.",
  titulaciones: "Ojo, campo a campo de bases: solo cuentan titulaciones del Sistema Educativo General anotadas en dato ES o FT de SIPERDEF en vigor al fin de plazo, o en trámite validado por MADOC. Si tu título no está anotado, pide en tu UCO la anotación con tiempo. Dónde conseguirlas: tus títulos civiles del historial; si te falta una copia, pídela al centro donde estudiaste o a la administración educativa que lo expidió. Ejemplo: adjunta solo titulaciones que consten y que las bases permitan valorar.",
  titulacion: "Dónde conseguirla: título de Técnico o equivalente; si perdiste la copia, pídela al centro donde estudiaste o a la administración educativa que lo expidió, y prepara copia legalizada o electrónica auténtica según bases. Ejemplo: no esperes al plazo, una copia auténtica puede tardar.",
  meritos: "Dónde conseguirlos: certificados de cursos/méritos que consten en tu historial o puedas acreditar en plazo, legalizados o en copia electrónica auténtica si las bases lo exigen. Revisa tu Hoja de Servicios y reclama en tu UCO lo que no conste.",
  tasa: "Dónde conseguirlo: solo si las bases vigentes exigen tasa; el justificante se obtiene por la vía que indiquen las bases. Si no consta tasa, marca «No me aplica». PENDIENTE de las bases de la próxima convocatoria.",
  reparos: "Dónde conseguirla: solo si tu Hoja de Servicios SIPERDEF tiene errores; se tramita con tu UCO. Si no hay errores, marca «No me aplica». Ejemplo: un destino mal anotado se corrige con nota de reparos, no a mano.",
  tgcf: "Requisito de bases: TGCF realizado en fecha posterior al 1-ene-2025, con «Apto», «No apto médico» o «Maternidad» anotado en SIPERDEF antes del fin de plazo (un «No apto» excluye). Dónde conseguirlo: si no está grabado en SIPERDEF, pide el justificante a la Junta de Área de Educación Física y Deporte a través de tu UCO. Si ya consta, marca «No me aplica» y comprueba la fecha/ventana de las bases.",
  maternidad: "Dónde conseguirlo: instancia de acogimiento al art. 26.6 RD 168/2009 e informe de los Servicios Médicos de tu unidad/UCO con tiempo y fechas de baja. Solo si es tu caso; si no, «No me aplica».",
  otros: "Ejemplo: un documento que la unidad o tú queráis hacer constar y que no encaje en los apartados anteriores. Si no hay ninguno, «No me aplica»: no metas papeles por rellenar.",
  ipec: "Dónde están: la colección de Informes Personales de Calificación OM 85/2002 obra en poder de tu UCO y se remite en mensaje oficial aparte, compulsada y cifrada. Tu tarea: preguntar en tu UCO que se ha remitido y pedir constancia.",
  fisicas: "Dónde comprobarlo: dato XG o ZF de SIPERDEF actualizado con tus pruebas físicas periódicas; pídele a tu UCO que lo verifique antes del fin de plazo.",
  medico: "Dónde conseguirlo: modelo Apéndice 5 de las bases (militar en intranet Defensa, Procesos de Selección 2026, o certificado médico oficial colegial), expedido dentro de los 30 días naturales anteriores a las pruebas físicas y con la literalidad de ejercicios de las bases; se entrega al Órgano de Selección al inicio. APL: facultativo de tu UCO. No subas certificados a MICABO.",
  baremo: "El Apéndice 4 lo completa el Órgano de Selección con tus méritos profesionales y académicos. Tú aportas los méritos acreditados en plazo; revisa que recompensas, cursos e idiomas constan en SIPERDEF o van legalizados.",
  pdf: "Cómo prepararlo: escanea todo en color, legible y en el orden de la checklist, en un único PDF con el nombre que digan las bases (en la última de Cabo/Cabo 1º, «DNI_apellido1_apellido2»). Ese PDF es para tu UCO: no lo subas a MICABO ni lo compartas por canales no oficiales."
};
const ASISTENTE_AYUDA_PASO = [
  ["Ejemplo: si eres soldado y quieres ascender a Cabo, elige Cabo; tu curso de estudio ya viene preseleccionado y no tienes que repreguntarlo.", "¿No sabes qué te toca? Pregunta en tu UCO o en la OFAP de tu acuartelamiento y contrasta la convocatoria en el BOD. Lo de la próxima convocatoria va PENDIENTE hasta que salga."],
  ["Ejemplo: servicio activo + soldado de tropa ET para Cabo; servicio activo + Cabo para Cabo 1º.", "¿No sabes tu situación exacta? Mírala con el Órgano de Gestión de Personal de tu UCO o en tu Hoja de Servicios. No escribas aquí DNI, TIP ni datos sensibles."],
  ["Ejemplo: 5,5 años si entraste hace cinco años y medio; cuenta servicios efectivos, no solo desde que juraste bandera si hubo interrupciones.", "¿No sabes tus años o tu permanencia en destinos? Pide tu Hoja General de Servicios SIPERDEF en tu UCO: ahí constan servicios y destinos. Para Permanencia, confirma también tu compromiso de larga duración."],
  ["Ejemplo: titulación «Técnico» si tienes un grado medio o equivalente; edad orientativa sin fecha de nacimiento.", "¿Te falta el título o una copia? Pídela al centro donde estudiaste o a la administración educativa que lo expidió. No consta límite de edad en las bases de la última convocatoria."],
  ["Ejemplo: «Apto» si tu TGCF consta en SIPERDEF dentro de la ventana de las bases.", "¿No consta tu calificación o tu certificado? Pregunta en tu UCO: el TGCF se consulta en SIPERDEF y el certificado Modelo XVII lo emite el Jefe de la UCO. No subas certificados a MICABO."],
  ["Ejemplo: «Mi UCO actual» si tu unidad grabará tu solicitud; «No lo sé» si estás pendiente de destino.", "¿No sabes cuántas convocatorias llevas o si tienes incompatibilidad? Revísalo con tu Órgano de Gestión de Personal y tu historial antes de entregar nada."],
  ["Ejemplo: marca «Lo tengo» solo si el documento está en tu carpeta; «Me falta» si aún lo estás pidiendo; «No me aplica» solo si las bases no te lo exigen.", "Cada documento lleva dónde conseguirlo por vía oficial (UCO, OFAP, BOD, centro de estudios). Que no se quede ninguno sin presentar: si dudas, déjalo en «Me falta» y pregúntalo en tu UCO."],
  ["Ejemplo: si te falta un documento, el semáforo no dirá «listo» y no podrás descargar la instancia hasta completarlo o confirmar la excepción a conciencia.", "Revisión final: comprueba datos, documentos y plazo; descarga tu recordatorio y guarda el justificante COT o el acuse de registro. Sin justificante, no des la presentación por hecha."]
];
function asistenteEstadoDoc(d, id) {
  const v = d.documentos[id];
  return v === 1 || v === "tengo" ? "tengo" : v === "na" ? "na" : "falta";
}
function asistenteCompletitud(d) {
  const A = asistenteCurso(d), ev = asistenteEvaluar(d);
  const estados = A.documentos.map(doc => ({ doc, estado: asistenteEstadoDoc(d, doc[0]) }));
  const tengo = estados.filter(x => x.estado === "tengo").length;
  const na = estados.filter(x => x.estado === "na").length;
  const faltan = estados.filter(x => x.estado === "falta");
  const listo = !faltan.length && !ev.falta.length;
  return { estados, tengo, na, faltan, ev, listo,
    porcentaje: A.documentos.length ? Math.round((tengo + na) / A.documentos.length * 100) : 100,
    puedeDescargar: listo || !!d.excepcion };
}
function asistenteGuiaClaveHTML() {
  return '<h3>🔐 Cl@ve y certificado, solo en la sede oficial</h3>' +
    '<p>Cl@ve no se instala en MICABO y aquí nunca te pediremos credenciales. Si las bases habilitan la sede electrónica de Defensa, te identificas y firmas tú en <b>sede.defensa.gob.es/acceda/procedimientos</b> con tu certificado electrónico, DNIe o Cl@ve, y guardas el justificante de registro.</p>' +
    '<ol class="asist-lista">' +
    '<li><b>Para firmar con Cl@ve necesitas registro de nivel avanzado</b>: presencial en una oficina de registro, por videoidentificación revisada por un empleado público, o con certificado electrónico/DNIe. El registro básico (carta de invitación o videoidentificación automática) no vale para Cl@ve Firma.</li>' +
    '<li>Activa tu Cl@ve Permanente y, si quieres, la app Cl@ve en tu móvil. Hazlo con margen: no el último día de plazo.</li>' +
    '<li>Empieza el alta en la web oficial <b>clave.gob.es</b> (apartado Registro) o pide orientación en una oficina de registro; en tu acuartelamiento, la OFAP puede orientarte sobre dónde acudir.</li>' +
    '<li>Si no tienes Cl@ve ni certificado, la vía de tu UCO (grabación COT/SIPERDEF según bases) sigue siendo tu presentación: entrega la documentación en plazo y pide el justificante de carga COT.</li>' +
    '<li>Desconfía de cualquier página que te pida tu Cl@ve fuera de una sede oficial .gob.es. MICABO jamás te la pedirá.</li></ol>';
}
function asistenteEtiqueta(v) {
  return ({ activo: "Servicio activo", especiales: "Servicios especiales", excedencia: "Excedencia voluntaria art. 110.1 d)/e)",
    otra: "Otra / por confirmar", soldado: "Soldado de tropa ET", cabo: "Cabo", tropa: "Tropa y marinería", otro: "Otro / por confirmar",
    si: "Sí", no: "No", nose: "No lo sé todavía", tecnico: "Técnico del Sistema Educativo Español o equivalente",
    enplazo: "En condiciones de obtener Técnico/equivalente en plazo", ninguna: "Sin titulación civil que aportar",
    sinestudios: "Sin estudios / sin titulación", eso: "Graduado en ESO", fpmedio: "FP de grado medio (Técnico)",
    bachiller: "Bachiller", fpsuperior: "FP de grado superior (Técnico Superior)", grado: "Grado universitario",
    master: "Máster universitario", equivalencia: "Otra titulación / equivalencia (PENDIENTE de contraste oficial)",
    tramite: "En trámite validado por MADOC", na: "No me aplica / sin titulación que aportar", apto: "Apto / calificación registrada", noapto: "No apto o no válido", uco: "Mi UCO actual", otraunidad: "Otra unidad/destino" })[v] || v || "—";
}
function asistenteFilas(d) {
  const r = d.respuestas, A = asistenteCurso(d);
  const blanco = "________________________ (rellénalo tú en el modelo oficial; MICABO no lo guarda)";
  const filas = [["Convocatoria que preparo", A.nombre], ["Modelo oficial (última convocatoria)", A.modelo],
    ["Fuente verificable", A.fuente + " · " + (A.cve || "")],
    ["A · DNI", blanco],
    ["A · Primer apellido / Segundo apellido / Nombre", r.nombreInstancia || blanco]];
  if (r.curso === "perm") {
    filas.push(["A · Sexo (H/M)", blanco]);
    filas.push(["A · Localidad y provincia de residencia, código postal", blanco]);
    filas.push(["A · Dirección domicilio particular y teléfono particular", blanco]);
    filas.push(["B · Ejército o Cuerpo/Escala de adscripción", blanco]);
    filas.push(["B · Empleo", asistenteEtiqueta(r.empleo)]);
    filas.push(["B · Especialidad fundamental", r.especialidad || blanco]);
    filas.push(["B · Antigüedad en el empleo (día/mes/año, resolución y nº BOD)", blanco]);
    filas.push(["B · Fecha nombramiento MILCOM/MTM (día/mes/año, resolución y nº BOD)", blanco]);
    filas.push(["B · Unidad de destino", r.unidad === "otra" ? "Otra unidad/destino (concrétala en el modelo)" : asistenteEtiqueta(r.unidad)]);
    filas.push(["B · Teléfono y fax de la unidad", blanco]);
    filas.push(["B · Situación administrativa", asistenteEtiqueta(r.situacion)]);
    filas.push(["B · Convocatorias anteriores (ordinarias / extraordinarias)", r.presentaciones || blanco]);
    filas.push(["Compromiso de larga duración en vigor", asistenteEtiqueta(r.compromiso)]);
    filas.push(["Últimos 5 años en el ejército solicitado", asistenteEtiqueta(r.ultimos5)]);
  } else {
    filas.push(["A · Teléfono particular", blanco]);
    filas.push(["A · Correo electrónico particular", blanco + " · también va en observaciones de COT: dáselo a tu UCO"]);
    filas.push(["B · Especialidad", r.especialidad || blanco]);
    filas.push(["B · Empleo", asistenteEtiqueta(r.empleo)]);
    if (r.curso === "cabo") filas.push(["B · Nombramiento de alumno / adquisición condición de soldado (día/mes/año, BOD/año)", blanco]);
    else filas.push(["B · Antigüedad en el empleo y adquisición condición de soldado (día/mes/año, BOD/año)", blanco]);
    filas.push(["B · Destino y código UCO de destino", (r.unidad === "otra" ? "Otra unidad/destino" : asistenteEtiqueta(r.unidad)) + " · código UCO: " + blanco]);
    filas.push(["B · Presentaciones a convocatorias anteriores (ninguna/una/dos/tres)", r.presentaciones || blanco]);
    filas.push(["B · Puesto indistinto " + (r.curso === "cabo" ? "Cabo/Soldado" : "Cabo 1º/Cabo") + " (SI/NO)", blanco]);
    if (r.curso === "cabo") filas.push(["B · Consideración de APL (SI/NO)", blanco]);
    else filas.push(["B · Militar de carrera (SI/NO)", blanco]);
    filas.push(["Permanencia en determinado tipo de destinos", asistenteEtiqueta(r.destinos)]);
  }
  filas.push(["Años de servicios orientativos", r.anos === "" || r.anos == null ? "—" : String(r.anos)]);
  filas.push(["Titulación orientativa", asistenteEtiqueta(r.titulacion)]);
  filas.push([r.curso === "perm" ? "Titulación legalizada/copia auténtica" : "Titulación anotada en ES/FT SIPERDEF", asistenteEtiqueta(r.titulacionAnotada)]);
  filas.push(["Físicas / TGCF en SIPERDEF", asistenteEtiqueta(r.fisicas)]);
  if (r.curso !== "perm") filas.push(["C · Plazas por orden de preferencia (códigos " + (r.curso === "cabo" ? "Apéndice III" : "Anexo IV") + ", mínimo 1, nunca vacío)", r.preferencias || blanco]);
  if (r.meritos) filas.push(["Méritos no anotados que aportarás (DIC/legalizados)", r.meritos]);
  return filas;
}
function asistentePasosEntrega(d) {
  const A = asistenteCurso(d);
  return [
    "Descarga tu instancia borrador y tu dossier, revísalos y corrige lo que falte. El borrador MICABO no es el modelo oficial.",
    "Cuando salga la convocatoria en el BOD, pasa tus datos al modelo oficial vigente (" + A.modelo + "). Modelo de la próxima convocatoria: PENDIENTE.",
    "Reúne la documentación de tu checklist en el formato que digan las bases" + (d.respuestas.curso === "perm" ? " (titulación y méritos legalizados o copia electrónica auténtica)." : " (en la última convocatoria, PDF único en color «DNI_apellido1_apellido2»).") + " No subas esos documentos a MICABO.",
    "Entrega la solicitud y la documentación a tu UCO dentro de plazo. " + A.via,
    "Si las bases vigentes habilitan además la sede electrónica de Defensa, entra tú con tu certificado/Cl@ve personal en sede.defensa.gob.es/acceda/procedimientos, firma tú y guarda el justificante de registro. MICABO nunca te pedirá tu certificado, Cl@ve ni contraseñas, y no puede firmar por ti.",
    "Pide y guarda el justificante de carga COT (o el acuse de registro si presentas en sede) y comprueba que tu solicitud consta grabada antes de que cierre el plazo. Sin justificante, no des la presentación por hecha.",
    "Plazo: " + A.plazo + " Pon tu recordatorio con margen: entregar el último día es jugársela a un fallo de grabación."
  ];
}
function asistenteInstanciaHTML(d) {
  const r = d.respuestas, A = asistenteCurso(d), hoy = new Date().toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
  const filas = asistenteFilas(d).map(f => "<tr><td style='padding:8px;border-bottom:1px solid #ddd;font-weight:700;width:42%'>" + esc(f[0]) + "</td><td style='padding:8px;border-bottom:1px solid #ddd'>" + esc(f[1]) + "</td></tr>").join("");
  const docs = A.documentos.map(doc => "<li>" + ({ tengo: "☑ Lo tengo", na: "☑ No me aplica", falta: "☐ ME FALTA" })[asistenteEstadoDoc(d, doc[0])] + " · <b>" + esc(doc[1]) + "</b> — " + esc(doc[2]) + "<br><small>" + esc(ASISTENTE_AYUDA_DOC[doc[0]] || "") + "</small></li>").join("");
  return "<!doctype html><html lang='es'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>" +
    "<title>Instancia borrador</title><style>body{font-family:system-ui,Arial,sans-serif;max-width:780px;margin:24px auto;padding:0 16px;color:#1d2a21;line-height:1.55}h1{color:#143d26;font-size:1.35rem}h2{border-bottom:2px solid #c9971f;padding-bottom:4px;margin-top:26px;font-size:1.05rem}li{margin:7px 0}.aviso{border:2px solid #c9971f;border-radius:12px;padding:14px;background:#f3efe3}.firma{margin-top:44px;display:flex;gap:32px;flex-wrap:wrap}.firma div{flex:1 1 220px;border-top:1px solid #555;padding-top:6px}@media print{body{margin:0}}</style></head><body>" +
    "<p style='letter-spacing:.12em;color:#8a6d1a;font-weight:700'>MICABO · BORRADOR PARA REVISAR Y FIRMAR</p>" +
    "<h1>Solicitud de participación · " + esc(A.nombre) + "</h1>" +
    "<p class='aviso'><b>Esto no es la instancia oficial ni se presenta en MICABO.</b> Es tu borrador relleno con tus respuestas para revisarlo, firmarlo como borrador de trabajo y pasar los datos al modelo oficial de las bases vigentes (" + esc(A.modelo) + "). La presentación la haces tú: la graba tu UCO en SIPERDEF/COT según las bases, o firmas tú en la sede electrónica de Defensa si las bases lo habilitan. MICABO no firma ni presenta por ti.</p>" +
    "<p>SOLICITO participar en el proceso de " + esc(A.nombre) + ", según la última convocatoria contrastada (" + esc(A.fuente) + "). La próxima convocatoria está PENDIENTE de publicación en el BOD: plazo, modelo, escalafón, código COT y plazas pueden cambiar.</p>" +
    "<h2>Datos que ya has dado (sin repreguntar)</h2><table style='width:100%;border-collapse:collapse'>" + filas + "</table>" +
    "<h2>Documentación que acompaño / preparo</h2><ul>" + docs + "</ul>" +
    "<h2>Cómo la presento</h2><ol>" + asistentePasosEntrega(d).map(p => "<li>" + esc(p) + "</li>").join("") + "</ol>" +
    (r.curso === "perm"
      ? "<h2>D · Declaraciones y autorizaciones (marca con X en el modelo oficial)</h2><ul><li>Aptitud física con limitaciones (APL): SÍ / NO</li><li>Declaro que los datos consignados en esta solicitud son ciertos y que reúno las condiciones generales exigidas en esta convocatoria, comprometiéndome a probarlo documentalmente: SÍ / NO</li><li>Doy mi consentimiento/autorización para que la Administración actuante consulte o recabe los documentos que ya se encuentren en su poder o hayan sido elaborados por cualquier otra Administración: SÍ / NO</li><li>Nº de expediente: lo completa el Órgano de Selección.</li></ul>"
      : "<h2>D · Antecedentes penales (declaración del modelo oficial)</h2><p>Declaro que actualmente carezco de antecedentes penales no cancelados, que no se me tramita procedimiento judicial ni disciplinario y que, a los efectos del artículo 67 de la Ley Orgánica 8/2014, autorizo mediante mi firma a que los órganos que correspondan del Mando de Personal del ET obtengan del Registro Central de Penados y Rebeldes del Ministerio de Justicia el certificado de antecedentes penales que pudiera obrar sobre mi persona, para unirlo al expediente. Firma solo si es cierto; si no lo es, habla antes con tu UCO.</p>") +
    "<p>Modelo oficial verificable: <b>sede.defensa.gob.es/acceda/bod</b> · " + esc(A.cve || A.fuente) + ". La descarga de MICABO es un dossier fiel campo a campo marcado borrador porque el modelo de la próxima convocatoria aún no está publicado: no fingimos oficialidad. Cuando salga en el BOD, pasa estos datos al modelo oficial vigente" + (r.curso === "perm" ? " (también en intranet según base Cuarta)" : "") + ".</p>" +
    "<p>Declaro, a efectos de este borrador, que revisaré los datos contra las bases vigentes antes de firmar el modelo oficial y de entregarlo a mi UCO dentro de plazo.</p>" +
    "<p>En ____________________, a ____ de ____________________ de ________.</p>" +
    "<div class='firma'><div>" + (r.curso === "perm" ? "Fdo. (el aspirante)" : "EL ASPIRANTE · Fdo.") + "</div><div>Nombre y apellidos<br>" + esc(r.nombreInstancia || "") + "</div>" +
    (r.curso === "perm" ? "" : "<div>Vº Bº · EL JEFE DE UNIDAD</div>") + "</div>" +
    "<p style='color:#5f6f63;font-size:.88em;margin-top:28px'>Generado en tu navegador el " + hoy + ". No contiene DNI/TIP, tarjeta militar, contraseñas ni certificados porque MICABO no los pide ni los guarda. El fichero descargado contiene tus respuestas: guárdalo en un sitio seguro o bórralo al terminar.</p>" +
    "</body></html>";
}
function asistenteICS(d) {
  const r = d.respuestas, A = asistenteCurso(d);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(r.recordatorio || "")) return "";
  const dia = r.recordatorio.replace(/-/g, "");
  const escICS = s => String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//MICABO//Solicitud//ES", "BEGIN:VEVENT",
    "UID:micabo-solicitud-" + dia + "@micabo.es", "DTSTAMP:" + dia + "T080000Z",
    "DTSTART:" + dia + "T090000", "DTEND:" + dia + "T093000",
    "SUMMARY:" + escICS("MICABO · Entregar mi solicitud de " + A.nombre + " a mi UCO"),
    "DESCRIPTION:" + escICS("Revisa tu instancia borrador y tu checklist en micabo.es (#/asistente/" + r.curso + "). Entrega el modelo oficial a tu UCO y guarda el justificante de carga COT. " + A.plazo),
    "BEGIN:VALARM", "TRIGGER:-P7D", "ACTION:DISPLAY", "DESCRIPTION:En una semana entregas tu solicitud: revisa que no te falta ningún documento", "END:VALARM",
    "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:Entrega tu solicitud mañana y pide justificante", "END:VALARM",
    "END:VEVENT", "END:VCALENDAR"].join("\r\n");
}
function asistenteResumenHTML(d, paraDossier) {
  const r = d.respuestas, A = asistenteCurso(d), C = convosDe(r.curso), ev = asistenteEvaluar(d);
  const lista = (titulo, items, ico) => '<h3>' + ico + ' ' + esc(titulo) + '</h3>' +
    (items.length ? '<ul class="asist-lista">' + items.map(x => '<li>' + esc(x) + '</li>').join("") + '</ul>' : '<p class="small muted">Nada en este apartado.</p>');
  const hitos = C && C.hitos ? C.hitos.map(h => '<li><b>' + esc(h.k) + ':</b> ' + esc(h.d) + (h.est ? ' ~' : '') + (h.ref ? '<br><small>' + esc(h.ref) + '</small>' : '') + '</li>').join("") : "";
  const docs = A.documentos.map(doc => { const e = asistenteEstadoDoc(d, doc[0]);
    return '<li>' + ({ tengo: '✅ Lo tengo', na: '➖ No me aplica', falta: '🔴 Me falta' })[e] + ' · <b>' + esc(doc[1]) + '</b><br><small>' + esc(doc[2]) + '</small><br><small>' + esc(ASISTENTE_AYUDA_DOC[doc[0]] || "") + '</small></li>'; }).join("");
  const oficiales = asistenteDocsOficiales(r.curso).map(doc =>
    '<li><a href="/pdf/temarios/' + encodeURIComponent(doc.f) + '" target="_blank" rel="noopener">' + esc(doc.t) + '</a> <small>(' + esc(doc.p) + ' págs · ' + esc(doc.s || "") + ')</small></li>').join("");
  const comp = asistenteCompletitud(d);
  const listo = comp.listo;
  return '<div class="asist-resultado" id="asistDossier">' +
    '<p class="badge badge-green">Preparación local · instancia + dossier</p>' +
    '<h2>Checklist personalizada · ' + esc(A.nombre) + '</h2>' +
    '<p><b>Fuente:</b> ' + esc(A.fuente) + ' · ' + esc(A.cve || "") + '. Modelo oficial en <a href="https://sede.defensa.gob.es/acceda/bod" target="_blank" rel="noopener">sede.defensa.gob.es/acceda/bod</a>; la descarga MICABO es dossier fiel campo a campo marcado borrador hasta que el modelo de la próxima convocatoria se publique. Datos de convocatorias revisados: ' + esc((window.GALON_CONVOS || {}).actualizado || "—") + '. Según la última convocatoria; la próxima está PENDIENTE y esto no promete admisión.</p>' +
    (C ? '<p><b>Estado:</b> ' + esc(C.resumen) + '</p>' : '') +
    '<p><b>Plazo:</b> ' + esc(A.plazo) + '</p><p><b>Vía oficial:</b> ' + esc(A.via) + '</p>' +
    '<div class="asist-semaforo ' + (listo ? "ok" : "falta") + '" id="asistRevision"><b>' + (listo ? "🟢 LISTO PARA PRESENTAR" : "🔴 AÚN NO ESTÁ LISTO PARA PRESENTAR") + '</b>' +
    '<span>Documentos: ' + comp.tengo + ' tengo · ' + comp.na + ' no me aplica · ' + comp.faltan.length + ' me falta (' + comp.porcentaje + '% cerrado)' +
    (ev.falta.length ? " · " + ev.falta.length + " comprobaciones pendientes" : "") + '.</span>' +
    (listo ? '<span>Revisa los datos una última vez y entrégalo a tu UCO en plazo, pidiendo justificante.</span>'
      : '<span>Que no se quede ningún documento sin presentar: completa lo que falta o confirma abajo la excepción a conciencia. Hasta entonces, la descarga de la instancia queda bloqueada.</span>') +
    (d.excepcion && !listo ? '<span><b>Excepción confirmada por ti:</b> sabes qué falta y asumes entregarlo así o completarlo antes del cierre.</span>' : '') +
    '<span>' + (r.recordatorio ? "Tu recordatorio de entrega: " + esc(r.recordatorio) + " (alarmas 7 días y 1 día antes)." : "Pon una fecha de recordatorio con margen antes del cierre y descarga el .ics.") + '</span></div>' +
    '<h3>✍️ Tu instancia borrador, ya rellena</h3><table class="asist-tabla" id="asistTabla">' +
    asistenteFilas(d).map(f => '<tr><td><b>' + esc(f[0]) + '</b></td><td>' + esc(f[1]) + '</td></tr>').join("") + '</table>' +
    '<h3>🚀 Cómo presentarla, paso a paso</h3><ol class="asist-lista">' +
    asistentePasosEntrega(d).map(p => '<li>' + esc(p) + '</li>').join("") + '</ol>' + asistenteGuiaClaveHTML() +
    (r.unidad ? '<p><b>Unidad/destino orientativo:</b> ' + esc(r.unidad === "uco" ? "mi UCO actual" : r.unidad === "otra" ? "otra unidad/destino" : "por aclarar") + '</p>' : '') +
    lista("Lo que ya encaja", ev.ok, "✅") + lista("A revisar antes de presentar", ev.revisar, "⚠️") + lista("Te falta o debes comprobar", ev.falta, "☐") +
    '<h3>📄 Documentación según última convocatoria</h3><ul class="asist-lista">' + docs + '</ul>' +
    '<h3>📌 Requisitos oficiales resumidos</h3><ul class="asist-lista">' + A.requisitos.map(x => '<li>' + esc(x) + '</li>').join("") + '</ul>' +
    (hitos ? '<h3>🗓 Estado y fechas cargadas</h3><ul class="asist-lista">' + hitos + '</ul>' : '') +
    (oficiales ? '<h3>📚 Documentos oficiales enlazados</h3><ul class="asist-lista">' + oficiales + '</ul>' : '<p class="small muted">Documentos oficiales de este curso: PENDIENTE de cargar/enlazar.</p>') +
    '<p class="asist-aviso"><b>MICABO prepara y avisa, pero no tramita ni presenta oficialmente.</b> La solicitud la graba tu UCO en SIPERDEF/COT según las bases y se remite por MENSADEF; usa siempre el modelo oficial y los canales de la sede electrónica de Defensa que indiquen las bases vigentes.</p>' +
    (paraDossier ? '<p><small>Dossier generado en tu navegador. No contiene DNI/TIP, tarjeta militar, contraseñas ni certificados. Revisa el BOD vigente antes de entregar nada a tu UCO.</small></p>' : '') +
    '</div>';
}
function asistenteDossierHTML(d) {
  const A = asistenteCurso(d);
  return "<!doctype html><html lang='es'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>" +
    "<title>Dossier de solicitud</title><style>body{font-family:system-ui,Arial,sans-serif;max-width:780px;margin:24px auto;padding:0 16px;color:#1d2a21;line-height:1.5}h2{color:#143d26}h3{border-bottom:2px solid #c9971f;padding-bottom:4px;margin-top:26px}li{margin:8px 0}.badge{display:inline-block;border:1px solid #a9d4b4;background:#d5ecda;border-radius:99px;padding:4px 10px;font-weight:700}.asist-aviso{border:2px solid #c9971f;border-radius:12px;padding:14px;background:#f3efe3}a{color:#1f5c38}@media print{body{margin:0}}</style></head><body>" +
    "<h1>MICABO · Asistente para rellenar la solicitud</h1>" + asistenteResumenHTML(d, true) + "</body></html>";
}
function vAsistenteSolicitud(cursoEntrada) {
  const d = asistenteDatos(), r = d.respuestas;
  if (["cabo", "cabo1", "perm"].includes(cursoEntrada) && r.curso !== cursoEntrada) {
    r.curso = cursoEntrada; d.documentos = {}; d.paso = 0; asistenteGuardar(d);
  }
  const A = asistenteCurso(d), paso = d.paso, total = 8;
  const titulos = ["Curso", "Situación y empleo", "Antigüedad", "Edad y titulación", "Físicas/TGCF y aptitud", "Unidad y convocatorias previas", "Documentos que ya tienes", "Tu checklist"];
  let cuerpo = "";
  if (paso === 0) {
    cuerpo = '<fieldset><legend>¿Para qué ascenso preparas la solicitud?</legend>' +
      asistenteOpcion("curso", "cabo", "Cabo", r.curso, "Última fuente: BOD nº 178") +
      asistenteOpcion("curso", "cabo1", "Cabo 1º", r.curso, "Última fuente: BOD nº 62") +
      asistenteOpcion("curso", "perm", "Permanencia", r.curso, "Última fuente: BOD nº 116") + '</fieldset>';
  } else if (paso === 1) {
    cuerpo = asistenteSelect("situacion", "Situación administrativa orientativa", [
      ["", "Elige una opción"], ["activo", "Servicio activo"], ["especiales", "Servicios especiales"],
      ["excedencia", "Excedencia voluntaria art. 110.1 d)/e)"], ["otra", "Otra / no lo sé"]
    ], r.situacion || "", "Sin datos personales: solo la situación general.") +
    asistenteSelect("empleo", "Empleo actual orientativo", [
      ["", "Elige una opción"], ["soldado", "Soldado de tropa ET"], ["cabo", "Cabo"], ["tropa", "Tropa y marinería (otro empleo)"], ["otro", "Otro / no lo sé"]
    ], r.empleo || "", "Requisito última convocatoria: " + A.empleoTexto + ".");
  } else if (paso === 2) {
    cuerpo = '<div class="asist-campo"><label for="asist-anos">Años de servicios orientativos</label>' +
      '<input autocomplete="off" id="asist-anos" name="anos" type="number" min="0" max="45" step="0.5" inputmode="decimal" value="' + esc(r.anos == null ? "" : r.anos) + '">' +
      '<p class="small muted">' + esc(A.anosTexto) + '.</p></div>' +
      (r.curso === "perm"
        ? asistenteSelect("compromiso", "¿Compromiso de larga duración en vigor en la fecha de efectos?", [["", "Elige una opción"], ["si", "Sí"], ["no", "No"], ["nose", "No lo sé"]], r.compromiso || "") +
          asistenteSelect("ultimos5", "¿Últimos 5 años en el ejército solicitado?", [["", "Elige una opción"], ["si", "Sí"], ["no", "No"], ["nose", "No lo sé"]], r.ultimos5 || "")
        : asistenteSelect("destinos", "¿Cumples la permanencia en determinado tipo de destinos?", [["", "Elige una opción"], ["si", "Sí"], ["no", "No"], ["nose", "No lo sé"]], r.destinos || "", "Cabo: 4 años. Cabo 1º: 3 años. Según última convocatoria."));
  } else if (paso === 3) {
    cuerpo = '<div class="asist-campo"><label for="asist-edad">Edad orientativa (opcional)</label>' +
      '<input autocomplete="off" id="asist-edad" name="edad" type="number" min="16" max="70" step="1" inputmode="numeric" value="' + esc(r.edad == null ? "" : r.edad) + '">' +
      '<p class="small muted">No consta límite de edad en las bases de la última convocatoria. No escribas fecha de nacimiento.</p></div>' +
      asistenteSelect("titulacion", "Titulación orientativa (la más alta que tengas)", [
        ["", "Elige una opción"], ["sinestudios", "Sin estudios / sin titulación"], ["eso", "Graduado en ESO"],
        ["fpmedio", "FP de grado medio (Técnico)"], ["bachiller", "Bachiller"],
        ["fpsuperior", "FP de grado superior (Técnico Superior)"], ["grado", "Grado universitario"],
        ["master", "Máster universitario"], ["equivalencia", "Otra titulación / equivalencia (PENDIENTE de contraste oficial)"],
        ["enplazo", "En condiciones de obtenerla en plazo"], ["nose", "No lo sé"]
      ], r.titulacion || "", (r.curso === "perm" ? "Permanencia 2026 exigía Técnico del Sistema Educativo Español o equivalente. " : "No consta límite de titulación en las bases de la última convocatoria. ") + "Las equivalencias solo valen si las reconocen las bases oficiales: PENDIENTE de contraste, no las des por hechas.") +
      asistenteSelect("titulacionAnotada", r.curso === "perm" ? "¿Tu titulación está legalizada o en copia electrónica auténtica?" : "¿Tu titulación consta anotada en dato ES o FT de SIPERDEF?", [["", "Elige una opción"], ["si", "Sí, consta / la tengo legalizada"], ["tramite", "En trámite de acreditación validado por MADOC"], ["no", "No consta todavía"], ["na", "No tengo titulación que aportar"], ["nose", "No lo sé"]], r.titulacionAnotada || "", "En Cabo/Cabo 1º solo cuentan las titulaciones anotadas en ES/FT o en trámite validado por MADOC. En Permanencia va legalizada o copia electrónica auténtica.");
  } else if (paso === 4) {
    cuerpo = asistenteSelect("fisicas", "Físicas / TGCF en SIPERDEF", [
      ["", "Elige una opción"], ["apto", "Apto / calificación registrada"], ["noapto", "No apto o no válido"], ["nose", "No consta / no lo sé"]
    ], r.fisicas || "", "Última convocatoria: TGCF posterior al 1-ene-2025 anotado en SIPERDEF antes del fin de plazo. Ventana de la próxima: PENDIENTE.") +
    asistenteSelect("certificado", r.curso === "perm" ? "Aptitud psicofísica / certificado médico, si aplica" : "Certificado de no positivo en drogas Modelo XVII", [
      ["", "Elige una opción"], ["si", "Preparado / sé cómo pedirlo"], ["no", "Aún no"], ["nose", "No lo sé"]
    ], r.certificado || "", "No subas certificados a MICABO.");
  } else if (paso === 5) {
    cuerpo = asistenteSelect("unidad", "Unidad/destino orientativo", [
      ["", "Elige una opción"], ["uco", "Mi UCO actual"], ["otra", "Otra unidad/destino"], ["nose", "No lo sé todavía"]
    ], r.unidad || "", "Sin unidad concreta ni datos personales: solo para coordinar la grabación con tu UCO.") +
      asistenteSelect("agotadas", "¿Has agotado el límite de convocatorias?", [["", "Elige una opción"], ["no", "No"], ["si", "Sí / creo que sí"], ["nose", "No lo sé"]], r.agotadas || "") +
      asistenteSelect("alumno", "¿Eres alumno de Enseñanza de Formación o tienes otra incompatibilidad?", [["", "Elige una opción"], ["no", "No"], ["si", "Sí"], ["nose", "No lo sé"]], r.alumno || "");
  } else if (paso === 6) {
    cuerpo = '<fieldset><legend>Estado de cada documento: que no se quede ninguno sin presentar</legend>' +
      A.documentos.map(doc => { const e = asistenteEstadoDoc(d, doc[0]);
        return '<div class="asist-doc"><b>' + esc(doc[1]) + '</b><small>' + esc(doc[2]) + '</small>' +
        '<small class="asist-ayuda-doc">' + esc(ASISTENTE_AYUDA_DOC[doc[0]] || "") + '</small>' +
        '<div class="asist-estados" role="radiogroup" aria-label="Estado de ' + esc(doc[1]) + '">' +
        [["tengo", "✅ Lo tengo"], ["falta", "🔴 Me falta"], ["na", "➖ No me aplica"]].map(o =>
          '<label><input autocomplete="off" type="radio" name="doc-' + doc[0] + '" value="' + o[0] + '"' + (e === o[0] ? " checked" : "") + '> ' + o[1] + '</label>').join("") +
        '</div></div>'; }).join("") +
      '</fieldset><p class="small muted">No subas documentos a MICABO. Esto solo marca tu checklist local. Si dudas si algo te aplica, déjalo en «Me falta» y pregúntalo en tu UCO o en la OFAP.</p>';
  } else {
    cuerpo = '<div class="asist-campo"><label for="asist-nombreInstancia">Nombre y apellidos para tu instancia borrador (opcional)</label>' +
      '<input autocomplete="off" id="asist-nombreInstancia" name="nombreInstancia" type="text" maxlength="80" value="' + esc(r.nombreInstancia || "") + '" placeholder="Déjalo en blanco si prefieres escribirlo a mano">' +
      '<p class="small muted">Solo se guarda en este dispositivo, fuera de la sincronización, para rellenar tu borrador. No escribas tu DNI/TIP: ese hueco va en blanco para el modelo oficial. Bórralo cuando quieras con «Borrar mis datos».</p></div>' +
      '<div class="asist-campo"><label for="asist-preferencias">Plazas/especialidades por orden de preferencia (opcional)</label>' +
      '<input autocomplete="off" id="asist-preferencias" name="preferencias" type="text" maxlength="200" value="' + esc(r.preferencias || "") + '" placeholder="Ej.: 1ª … · 2ª … (según el apéndice de plazas de las bases)"></div>' +
      '<div class="asist-campo"><label for="asist-especialidad">Especialidad (opcional, campo del modelo oficial)</label>' +
      '<input autocomplete="off" id="asist-especialidad" name="especialidad" type="text" maxlength="60" value="' + esc(r.especialidad || "") + '" placeholder="Ej.: tu especialidad fundamental"></div>' +
      '<div class="asist-campo"><label for="asist-presentaciones">Presentaciones a convocatorias anteriores (opcional)</label>' +
      '<input autocomplete="off" id="asist-presentaciones" name="presentaciones" type="text" maxlength="60" value="' + esc(r.presentaciones || "") + '" placeholder="Cabo/Cabo 1º: ninguna, una, dos o tres · Permanencia: ordinarias y extraordinarias"></div>' +
      '<div class="asist-campo"><label for="asist-meritos">Méritos no anotados en tu Hoja de Servicios (opcional)</label>' +
      '<input autocomplete="off" id="asist-meritos" name="meritos" type="text" maxlength="200" value="' + esc(r.meritos || "") + '" placeholder="Ej.: curso/recompensa/idioma que aportarás con DIC o legalizado">' +
      '<p class="small muted">Solo en este dispositivo, para que tu borrador salga campo a campo como el modelo oficial. DNI, teléfono, correo y domicilio no se piden ni se guardan: van en blanco para rellenarlos tú en el modelo oficial.</p></div>' +
      '<div class="asist-campo"><label for="asist-recordatorio">Fecha para recordarte entregarla a tu UCO</label>' +
      '<input autocomplete="off" id="asist-recordatorio" name="recordatorio" type="date" value="' + esc(r.recordatorio || "") + '">' +
      '<p class="small muted">Elige un día con margen antes del cierre de plazo y descarga el recordatorio para tu calendario. La fecha se queda en este dispositivo.</p></div>' +
      asistenteResumenHTML(d, false) +
      '<label class="asist-opcion"><input autocomplete="off" type="checkbox" name="excepcion" value="si"' + (d.excepcion ? " checked" : "") + '><span><b>Confirmo la excepción</b><small>Sé exactamente qué documento o comprobación me falta y asumo completarlo antes del cierre o entregarlo así. Sin esta confirmación, y sin estar todo completo, la instancia no se descarga: que no se quede ningún documento sin presentar por despiste.</small></span></label>' +
      '<div class="asist-acciones"><button class="btn btn-gold" id="asistInstancia" data-bloqueable="1" type="button">Descargar instancia borrador rellena (.html)</button>' +
      '<button class="btn btn-green" id="asistInstanciaImprimir" type="button">Imprimir instancia para firmar</button>' +
      '<button class="btn btn-gold" id="asistDescargar" type="button">Descargar dossier (.html)</button>' +
      '<button class="btn btn-green" id="asistImprimir" type="button">Imprimir / guardar PDF</button>' +
      '<button class="btn btn-ghost" id="asistRecordatorio" type="button">Descargar recordatorio (.ics)</button>' +
      '<button class="btn btn-ghost" id="asistCopiar" type="button">Copiar lista</button></div>';
  }
  view().innerHTML =
    '<div class="view-head"><a class="back" href="#/convocatoria" aria-label="Volver a convocatoria">←</a><h1>Asistente de solicitud</h1></div>' +
    '<div class="card asist-card"><p class="badge badge-green">' + esc(A.nombre) + '</p>' +
    '<p class="small muted">Fuente: ' + esc(A.fuente) + '. Se queda solo en este dispositivo, no se envía a MICABO. Clave local separada, sin sincronización. No pedimos DNI/TIP, tarjeta militar, contraseñas ni certificados.</p>' +
    '<p class="asist-aviso"><b>MICABO prepara y avisa, pero no tramita ni presenta oficialmente.</b> La graba tu UCO en SIPERDEF/COT según las bases; usa el modelo oficial y los canales de la sede electrónica de Defensa indicados en la convocatoria vigente.</p>' +
    '<div class="asist-progreso" aria-label="Paso ' + (paso + 1) + ' de ' + total + '"><span style="width:' + Math.round((paso + 1) / total * 100) + '%"></span></div>' +
    '<p class="small muted">Paso ' + (paso + 1) + ' de ' + total + '</p>' +
    '<h2 id="asistTitulo" tabindex="-1">' + esc(titulos[paso]) + '</h2>' +
    '<form id="asistForm" novalidate autocomplete="off">' + cuerpo +
    '<div class="asist-ayuda"><b>💡 Ayuda en este apartado</b><p>' + esc(ASISTENTE_AYUDA_PASO[paso][0]) + '</p><p>' + esc(ASISTENTE_AYUDA_PASO[paso][1]) + '</p></div>' +
    '<div class="asist-acciones">' +
    (paso > 0 ? '<button class="btn btn-ghost" id="asistAtras" type="button">Atrás</button>' : '') +
    (paso < total - 1 ? '<button class="btn btn-green" id="asistSiguiente" type="submit">Siguiente</button>' : '<button class="btn btn-ghost" id="asistRevisar" type="button">Revisar respuestas</button>') +
    '<button class="btn btn-ghost" id="asistBorrar" type="button">Borrar mis datos de la solicitud</button>' +
    '</div></form></div>';
  const cursoPrevio = r.curso;
  const recoger = () => {
    const form = $("#asistForm"); if (!form) return;
    const fd = new FormData(form);
    ["curso", "situacion", "empleo", "anos", "destinos", "compromiso", "ultimos5", "edad", "titulacion", "fisicas", "certificado", "unidad", "agotadas", "alumno", "nombreInstancia", "preferencias", "recordatorio", "titulacionAnotada", "especialidad", "presentaciones", "meritos"].forEach(k => {
      if (fd.has(k)) r[k] = String(fd.get(k) || "").trim();
    });
    if (paso === 6) {
      d.documentos = {};
      asistenteCurso(d).documentos.forEach(doc => {
        const v = fd.get("doc-" + doc[0]);
        d.documentos[doc[0]] = v === "tengo" ? 1 : v === "na" ? "na" : "falta";
      });
    }
    if (paso === 7) d.excepcion = fd.get("excepcion") === "si";
    if (paso === 0 && fd.has("curso") && fd.get("curso") !== cursoPrevio) d.documentos = {};
    asistenteGuardar(d);
  };
  $$("#asistForm input, #asistForm select").forEach(el => el.addEventListener("change", recoger));
  const form = $("#asistForm");
  if (form) form.onsubmit = e => { e.preventDefault(); recoger(); d.paso = Math.min(total - 1, paso + 1); asistenteGuardar(d); vAsistenteSolicitud(); const t = $("#asistTitulo"); if (t) t.focus(); };
    document.querySelectorAll("#asistInstancia,#asistImprimirInstancia,#asistDescargar,#asistImprimir").forEach(b => b.setAttribute("aria-disabled", asistenteCompletitud(d).puedeDescargar ? "false" : "true"));
    document.querySelectorAll(".asist-campo input").forEach(inp => inp.addEventListener("input", () => { recoger(); const t = $("#asistTabla"); if (t) t.innerHTML = asistenteFilas(d).map(f => '<tr><td><b>' + esc(f[0]) + '</b></td><td>' + esc(f[1]) + '</td></tr>').join(""); }));
  const atras = $("#asistAtras"); if (atras) atras.onclick = () => { recoger(); d.paso = Math.max(0, paso - 1); asistenteGuardar(d); vAsistenteSolicitud(); };
  const revisar = $("#asistRevisar"); if (revisar) revisar.onclick = () => { d.paso = 0; asistenteGuardar(d); vAsistenteSolicitud(); };
  const borrar = $("#asistBorrar"); if (borrar) borrar.onclick = async () => {
    if (!await micaboConfirm("¿Borrar las respuestas del asistente guardadas en este navegador?",{titulo:"Borrar respuestas",ok:"Borrar",peligro:true})) return;
    store.del("solicitud"); toast("Datos del asistente borrados de este navegador"); vAsistenteSolicitud(state.course);
  };
  const revisionFinal = () => {
    recoger();
    const comp = asistenteCompletitud(d);
    if (comp.puedeDescargar) return true;
    toast("🔴 Aún no está listo: te faltan " + comp.faltan.length + " documentos y " + comp.ev.falta.length + " comprobaciones. Complétalo o confirma la excepción.");
    const rev = $("#asistRevision"); if (rev) rev.scrollIntoView({ behavior: "smooth", block: "center" });
    return false;
  };
  const descargar = $("#asistDescargar"); if (descargar) descargar.onclick = async () => {
    if (!revisionFinal()) return;
    if (!await micaboConfirm("El fichero descargado contiene tus respuestas de la solicitud. Guárdalo en un sitio seguro o bórralo cuando termines. ¿Descargar?",{titulo:"Descargar dossier",ok:"Descargar"})) return;
    descargaArchivo("dossier-solicitud.html", asistenteDossierHTML(d), "text/html");
    toast("Dossier descargado: generado en tu navegador");
  };
  const copiar = $("#asistCopiar"); if (copiar) copiar.onclick = async () => {
    if (!await micaboConfirm("La lista copiada contendrá tus respuestas de la solicitud. ¿Copiarla?",{titulo:"Copiar lista",ok:"Copiar"})) return;
    const ev = asistenteEvaluar(d);
    const texto = "MICABO · Checklist " + A.nombre + "\nFuente: " + A.fuente + "\n\nLo que ya encaja:\n" +
      ev.ok.map(x => "✅ " + x).join("\n") + "\n\nA revisar:\n" + ev.revisar.map(x => "⚠️ " + x).join("\n") +
      "\n\nTe falta o debes comprobar:\n" + ev.falta.map(x => "☐ " + x).join("\n") +
      "\n\nCómo presentarla:\n" + asistentePasosEntrega(d).map((p, i) => (i + 1) + ". " + p).join("\n") +
      "\n\nMICABO prepara, no tramita ni presenta. La graba tu UCO en SIPERDEF/COT según las bases. Sin garantía de admisión.";
    try { await navigator.clipboard.writeText(texto); toast("Lista copiada"); }
    catch (e) { toast("No se pudo copiar; descarga el dossier"); }
  };
  const instancia = $("#asistInstancia"); if (instancia) instancia.onclick = async () => {
    if (!revisionFinal()) return;
    if (!await micaboConfirm("El fichero descargado contiene tu instancia borrador con tus respuestas. Guárdalo en un sitio seguro o bórralo cuando termines. ¿Descargar?",{titulo:"Descargar instancia",ok:"Descargar"})) return;
    descargaArchivo("instancia-borrador.html", asistenteInstanciaHTML(d), "text/html");
    toast("Instancia borrador descargada: revísala, fírmala y pásala al modelo oficial");
  };
  const instanciaImprimir = $("#asistInstanciaImprimir"); if (instanciaImprimir) instanciaImprimir.onclick = async () => {
    if (!revisionFinal()) return;
    if (!await micaboConfirm("La impresión/PDF contendrá tu instancia borrador con tus respuestas. Guárdala en un sitio seguro o bórrala cuando termines. ¿Continuar?",{titulo:"Imprimir instancia",ok:"Continuar"})) return;
    const url = URL.createObjectURL(new Blob([asistenteInstanciaHTML(d)], { type: "text/html" }));
    const w = window.open(url, "_blank");
    if (!w) { descargaArchivo("instancia-borrador.html", asistenteInstanciaHTML(d), "text/html"); toast("Sin ventana de impresión: te la he descargado"); }
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  };
  const recordatorio = $("#asistRecordatorio"); if (recordatorio) recordatorio.onclick = () => {
    recoger();
    const ics = asistenteICS(d);
    if (!ics) { toast("Elige primero la fecha de recordatorio"); const f = $("#asist-recordatorio"); if (f) f.focus(); return; }
    descargaArchivo("recordatorio-solicitud.ics", ics, "text/calendar");
    toast("Recordatorio descargado: ábrelo para añadirlo a tu calendario");
  };
  const imprimir = $("#asistImprimir"); if (imprimir) imprimir.onclick = async () => {
    if (!revisionFinal()) return;
    if (!await micaboConfirm("La impresión/PDF contendrá tus respuestas de la solicitud. Guárdala en un sitio seguro o bórrala cuando termines. ¿Continuar?",{titulo:"Imprimir",ok:"Continuar"})) return;
    window.print();
  };
}

function vRincon() {
  const c = COURSES[state.course];
  const lvl = level();
  const weak = weakTopics(state.course).slice(0, 3);
  const ids = bank(state.course).filter(q => memVal(state.stars, q)).map(q => q.id);
  const nota = (state.notes[state.course] || "");
  view().innerHTML =
    '<div class="view-head"><a class="back" href="#/mas">←</a><h1>Mi rincón 📌</h1></div>' +
    '<div class="score-hero" style="padding:18px"><span class="badge" style="background:rgba(255,255,255,.15);color:#ffe9a8">' + esc(c.badge) + ' · NIVEL ' + lvl + '</span>' +
    '<div class="num" style="font-size:1.5rem">' + state.xp + ' XP</div>' +
    '<div class="small" style="opacity:.85">🔥 ' + state.streak + ' días de racha · ' + Object.keys(state.history).length + ' sesiones registradas</div></div>' +
    '<div class="card" style="margin-top:12px"><h3>⭐ Mis preguntas guardadas (' + ids.length + ')</h3>' +
    (ids.length ? '<p class="small muted">Las que marcaste con ☆ durante los tests: tu lista personal de las que más se te resisten.</p><button class="btn btn-gold btn-sm" id="btnStars">Estudiar mis ⭐ (' + Math.min(ids.length, 30) + ')</button>' : '<p class="small muted">Durante un test, pulsa ☆ Guardar y la pregunta aparecerá aquí para repasarla cuando quieras.</p>') + '</div>' +
    '<div class="card" style="margin-top:12px"><h3>⚠️ Por donde voy flojo</h3>' +
    (weak.length ? weak.map(w => '<div class="topic-row"><span>· ' + esc(w.t) + ' (' + w.acc + '%)</span></div>').join("") : '<p class="small muted">Sin datos aún: haz un test y aquí verás tus temas flojos.</p>') + '</div>' +
    '<div class="card" style="margin-top:12px"><h3>📓 Mi cuaderno</h3>' +
    '<textarea id="notas" rows="7" placeholder="Apunta lo que te cueste: reglas mnemotécnicas, cifras, dudas para el sargento…" style="width:100%;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);border-radius:10px;color:inherit;padding:10px;box-sizing:border-box">' + esc(nota) + '</textarea>' +
    '<p class="small muted" id="notasOk" style="margin-top:6px">Se guarda solo · ' + (window.cloudUser && window.cloudUser() ? "y viaja contigo con la cuenta ☁️" : "en este dispositivo (con cuenta, viaja a la nube)") + '</p></div>' +
    '<div class="card" style="margin-top:12px"><h3>⬇️ Descargas de estudio</h3>' +
    '<button class="btn btn-green btn-sm" id="btnResumen">📄 Mi resumen de estudio (.html)</button>' +
    '<p class="small muted" style="margin-top:6px">Tu progreso, tus temas flojos, tu cuaderno y tus ⭐ con la respuesta correcta, en un documento que puedes abrir, imprimir o guardar como PDF. Los esquemas también se descargan desde <a href="#/esquemas">Esquemas</a>.</p></div>';
  if (ids.length) $("#btnStars").onclick = () => startTest({ course: state.course, fixed: ids.slice(0, 30), mode: "study", label: "Mis ⭐" });
  const ta = $("#notas");
  let tId = null;
  ta.oninput = () => { clearTimeout(tId); tId = setTimeout(() => { state.notes[state.course] = ta.value; save(); const ok = $("#notasOk"); if (ok) ok.innerHTML = "Guardado ✔ · " + (window.cloudUser && window.cloudUser() ? "se sincroniza con tu cuenta ☁️" : "guardado en este dispositivo"); }, 500); };
  $("#btnResumen").onclick = async () => {
    const logo = await logoParaDoc();
    const d = new Date().toLocaleDateString("es-ES");
    const estrella = ids.map(id => { const q = byId[id]; return "<li><b>" + esc(q.q) + "</b><br>✔ " + esc(q.o[q.a]) + "<br><i>" + esc(q.x || "") + "</i></li>"; }).join("");
    const html = "<!doctype html><html lang='es'><head><meta charset='utf-8'><title>MICABO · Mi resumen de estudio</title>" +
      "<style>body{font-family:system-ui,Arial;max-width:720px;margin:24px auto;padding:0 16px;color:#1d2a21}h1{color:#143d26}h2{border-bottom:2px solid #c9971f;padding-bottom:4px;margin-top:28px}li{margin:10px 0}i{color:#5f6f63}.muted{color:#5f6f63}</style></head><body>" +
      (logo ? "<img style='width:64px;height:64px;border-radius:50%' src='" + logo + "' alt='MICABO'>" : "") +
      "<h1>Mi resumen de estudio</h1><p class='muted'>" + esc(c.name) + " · " + d + " · Nivel " + lvl + " · " + state.xp + " XP · racha " + state.streak + " días</p>" +
      "<h2>Por donde voy flojo</h2>" + (weak.length ? "<ul>" + weak.map(w => "<li>" + esc(w.t) + " — " + w.acc + "% de acierto</li>").join("") + "</ul>" : "<p>Sin datos aún.</p>") +
      "<h2>Mi cuaderno</h2><pre style='white-space:pre-wrap;font-family:inherit'>" + esc(nota || "(vacío)") + "</pre>" +
      "<h2>Mis preguntas guardadas (" + ids.length + ")</h2>" + (estrella ? "<ul>" + estrella + "</ul>" : "<p>Ninguna todavía.</p>") +
      "<p class='muted'>Generado por MICABO · gratis siempre, con auditoría pública de calidad.</p></body></html>";
    descargaArchivo("galon-resumen-" + state.course + ".html", html, "text/html");
    toast("📄 Resumen descargado: ábrelo y, si quieres, imprímelo en PDF");
  };
}

function vPuerta() {
  /* v430 (orden Juan 31-dic): ventana amable cuando el invitado toca
     cualquier opción del menú que no sea lo libre. Sin cuenta solo:
     portada, convocatorias, clases de muestra, prueba de 10 vía
     «Empezar ya» y Apoya SIEMPRE abierto. */
  const quedan = puertaQuedan(), cP = COURSES[state.course];
  const oscuro = document.documentElement.classList.contains("dark");
  view().innerHTML = '<div class="card" role="dialog" aria-labelledby="puertaTit" style="margin-top:16px;border-left:5px solid var(--gold)"><h2 id="puertaTit">🔒 Esto se abre con tu cuenta gratuita</h2>' +
    '<p><b>Gratis · Registro en 1 minuto</b> · tu progreso en todos tus dispositivos. MICABO: <b>0 €</b>, sin premium.</p>' +
    '<p class="small muted">Sin cuenta puedes ver la portada, las convocatorias públicas y las clases de muestra, hacer la prueba de 10 preguntas de «Empezar ya» y apoyar el proyecto. El resto —temario entero, entrenar, progreso, recursos y juegos— se abre al registrarte.</p>' +
    '<p>🎖️ <b>Simulacro tipo oficial · ' + esc(cP.name) + ':</b> ' + formatoExamen(state.course) + ' · ' + esc(cP.exam.formula) + '. Se abre entero con tu cuenta gratuita; sin cuenta tienes la prueba corta.</p>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><a class="btn btn-green" href="#/cuenta">Continuar con Google o correo</a>' +
    '<button class="btn btn-gold" id="puertaEmpezar">▶ Empezar ya</button>' +
    (quedan > 0 ? '<button class="btn btn-ghost" id="puertaProbar">Seguir probando (' + quedan + ' preguntas)</button>' : "") +
    '<a class="btn btn-ghost" href="#/convocatoria">Convocatorias</a>' +
    '<a class="btn btn-ghost" href="#/temario">Clases de muestra</a>' +
    '<a class="btn btn-ghost" href="#/apoya">☕ Apoya el proyecto</a></div>' +
    '<p class="small muted" style="margin:14px 0 6px">Apariencia en este dispositivo:</p>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap" role="group" aria-label="Apariencia claro u oscuro">' +
    [["claro", "☀️ Claro"], ["oscuro", "🌙 Oscuro"]].map(m => '<button type="button" class="btn btn-ghost btn-sm" data-puerta-apariencia="' + m[0] + '" aria-pressed="' + ((m[0] === "oscuro") === oscuro) + '">' + m[1] + "</button>").join("") +
    "</div></div>";
  const bp = $("#puertaProbar");
  if (bp) bp.onclick = () => startTest({ course: state.course, filter: "all", n: quedan, mode: "study", label: "Prueba gratuita", pruebaPuerta: true });
  const be = $("#puertaEmpezar"); if (be) be.onclick = empezarYa;
  $$("[data-puerta-apariencia]").forEach(b => b.onclick = () => {
    const d = b.getAttribute("data-puerta-apariencia") === "oscuro";
    document.documentElement.classList.toggle("dark", d); store.set("dark", d); vPuerta();
  });
}
function puertaBloquea(h) {
  if (!window.PUERTA_SUAVE || !window.puertaDecision) return false;
  if ((h === "test" || h === "results") && (S || lastResult)) return false; /* la prueba de 10 no se corta al abrirla */
  const est = window.cloudSesionEstado ? window.cloudSesionEstado() : "";
  if (est === "comprobando" || est === "sin-conexion") return false; /* sin saber, no se castiga como invitado */
  const conCuenta = dentroVisible();
  /* v430: lección que no es de muestra pide registro aunque la ruta
     leccion sea libre para las de muestra. */
  if (!conCuenta && h.indexOf("leccion/") === 0 && !esClaseMuestra(h.split("leccion/")[1])) return true;
  return window.puertaDecision(h, conCuenta, puertaUsadas(state.course)) === "puerta";
}
function vSeguimiento() {
  const nombres = { cabo: "Cabo", cabo1: "Cabo 1º", perm: "Permanencia" };
  const curso = ["cabo", "cabo1", "perm"].includes(state.course) ? state.course : "cabo";
  const seg = segResumen(curso), spec = specDe(curso);
  const pendientes = Math.max(0, seg.total - seg.hechos - seg.enCurso);
  const selector = '<div class="seg-selector" role="group" aria-label="Curso de mi seguimiento">' +
    ["cabo", "cabo1", "perm"].map(c => '<button type="button" class="seg-curso' + (c === curso ? " on" : "") + '" data-seg-curso="' + c + '" aria-pressed="' + (c === curso) + '">' + nombres[c] + '</button>').join("") + '</div>';
  let bloques = "";
  if (spec) spec.bloques.forEach(b => {
    const filas = b.temas.map(t => {
      const clave = curso + ":" + (b.key || b.n) + ":" + t.n, m = segDe(clave);
      const estado = m.estado === "hecho" ? "hecho" : m.estado === "curso" ? "curso" : "pendiente";
      const etiqueta = estado === "hecho" ? "✅ Hecho" : estado === "curso" ? "◐ En curso" : "○ Pendiente";
      const esSiguiente = seg.siguiente && seg.siguiente.clave === clave;
      const marca = (ok, txt) => '<span class="seg-marca' + (ok ? " ok" : "") + '">' + txt + (ok ? " ✓" : "") + '</span>';
      return '<a class="seg-tema seg-' + estado + (esSiguiente ? " seg-siguiente" : "") + '" href="#/leccion/' + clave + '" aria-label="Tema ' + t.n + ', ' + esc(t.titulo) + ', ' + etiqueta.replace(/^[✅◐○] /, "") + '">' +
        '<span class="seg-num" aria-hidden="true">' + (estado === "hecho" ? "✓" : t.n) + '</span>' +
        '<span class="seg-tema-cuerpo"><b>Tema ' + t.n + ' · ' + esc(t.titulo) + '</b>' +
        '<span class="seg-marcas">' + marca(m.clase, "🎓 Clase") + marca(m.pdf, "📄 PDF") + marca(m.video, "▶ Vídeo") + (m.fecha ? '<span class="seg-fecha">' + esc(m.fecha) + '</span>' : "") + '</span></span>' +
        '<span class="seg-pill seg-pill-' + estado + '">' + etiqueta + (esSiguiente ? '<small>Siguiente paso</small>' : "") + '</span><span class="lec-go" aria-hidden="true">›</span></a>';
    }).join("");
    bloques += '<section class="card seg-bloque"><h3>' + esc(b.titulo) + '</h3><div class="seg-lista">' + filas + '</div></section>';
  });
  view().innerHTML = '<div class="view-head"><a class="back" href="#/mas">←</a><h1>Mi seguimiento 📌</h1>' +
    '<p class="small muted" style="margin:2px 0 0">Solo tu curso: lo que llevas dado y lo que te queda, tema a tema.</p></div>' + selector +
    '<div class="card seg-resumen"><div class="seg-resumen-cab"><h2>' + nombres[curso] + '</h2><b>' + seg.pct + '%</b></div>' +
    '<div class="seg-barra" role="progressbar" aria-label="Temas hechos de ' + nombres[curso] + '" aria-valuenow="' + seg.pct + '" aria-valuemin="0" aria-valuemax="100"><span style="width:' + seg.pct + '%"></span></div>' +
    '<div class="seg-conteos"><span><b>' + seg.hechos + '</b> hechos</span><span><b>' + seg.enCurso + '</b> en curso</span><span><b>' + pendientes + '</b> pendientes</span><span><b>' + seg.total + '</b> temas</span></div>' +
    (seg.siguiente ? '<a class="btn btn-gold btn-block seg-continuar" href="#/leccion/' + seg.siguiente.clave + '">▶ Siguiente paso · Tema ' + seg.siguiente.n + ' · ' + esc(seg.siguiente.titulo) + '</a>' : '<p class="seg-completo">🏁 Temario marcado completo. Buen trabajo, compañero.</p>') + '</div>' +
    '<p class="seg-leyenda"><span>✅ Hecho</span><span>◐ En curso</span><span>○ Pendiente</span><span>✓ en Clase/PDF/Vídeo = ya dado</span></p>' + bloques;
  document.querySelectorAll("[data-seg-curso]").forEach(b => b.onclick = () => {
    cambiaCurso(b.getAttribute("data-seg-curso"));
    vSeguimiento();
  });
}
function render() {
  const h = (location.hash || "#/home").replace("#/", "");
  stopTimer();
  try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
  document.body.dataset.ruta=h.split("/")[0]; $$("#tabbar a").forEach(a => a.classList.toggle("on", a.getAttribute("data-tab") === (TABS[h] || TABS[h.split("/")[0]] || "home")));
  window.scrollTo(0, 0);
  /* v419: mientras /api/me no responde y no hay pista confirmada,
     las superficies personales esperan neutras (ni Entrar con datos
     dentro, ni avatar de invitado). Lo libre de invitado no espera. */
  const PERSONALES = ["home", "mas", "perfil", "cuenta", "stats", "seguimiento", "logros", "rincon", "plan", "ranking", "temario", "clases", "leccion"]; /* v430: muestra vs entero según sesión, sin destello */
  if (sesionComprobando() && PERSONALES.includes(h.split("/")[0])) {
    view().innerHTML = '<div class="card" style="margin-top:16px"><p>Comprobando tu sesión…</p></div>';
    window.cloudSesionLista().then(() => render());
    return;
  }
  if (window.PUERTA_SUAVE && window.cloudSesionPendiente && window.cloudSesionPendiente() && !dentroVisible()
      && window.puertaDecision && window.puertaDecision(h, false, puertaUsadas(state.course)) !== "libre") {
    view().innerHTML = '<div class="card" style="margin-top:16px"><p>Comprobando tu sesión…</p></div>';
    window.cloudSesionLista().then(() => render());
    return;
  }
  if (puertaBloquea(h)) { vPuerta(); return; }
  if (h === "empezar") { empezarPendiente(true); vHome(); if (!empezarNoReabrir && !$("#empezarBg")) empezarYa(); } /* v425: apertura síncrona en la primera carga, sin ventana de 60 ms que una recarga/hash en vuelo se coma */
  else if (h === "home" && empezarPendiente() && !empezarNoReabrir && !$("#empezarBg")) { vHome(); empezarYa(); } /* v425: recarga del SW nuevo tras limpiar la ruta: el modal pendiente se reabre una vez */
  else if (h === "puerta") vPuerta();
  else if (h === "home") vHome();
  else if (h.indexOf("entrenar/") === 0) vTrainSec(h.split("entrenar/")[1]);
  else if (h === "entrenar") vTrain();
  else if (h === "tema") vPick("tema");
  else if (h === "bloque") vPick("bloque");
  else if (h === "fallos") vFallos();
  else if (h === "test") vTest();
  else if (h === "results") { vResults(); donaTarjeta(); }
  else if (h === "stats") vStats();
  else if (h === "temario") vTemario();
  else if (h === "seguimiento") vSeguimiento();
  else if (h === "clases") vClases();
  else if (h.indexOf("leccion/") === 0) vLeccion(h.split("leccion/")[1]);
  else if (h === "convocatoria" || h.indexOf("convocatoria/") === 0) { const cc = h.split("/")[1]; if (["cabo","cabo1","perm"].includes(cc)) convCursoVista = cc; vConvocatoria(); } /* v370: ver la ficha de otro curso sin cambiar «mi curso» */
  else if (h === "ranking") vRanking();
  else if (h === "baremo") vBaremo();
  else if (h === "rincon") vRincon();
  else if (h.indexOf("asistente") === 0) vAsistenteSolicitud(h.split("/")[1]);
  else if (h.indexOf("tramita") === 0) (h.indexOf("/") > 0 ? vTramitaCurso(h.split("/")[1]) : vTramita());
  else if (h === "fisicas") window.vFisicas();
  else if (h === "mas") vMas();
  else if (h === "ajustes") vAjustes();
  else if (h === "cards") vCards();
  else if (h === "exams") vExams();
  else if (h === "plan") vPlan();
  else if (h === "duelo") vDuelo();
  else if (h === "trivial") {
    if (window.vTrivial) { try { window.vTrivial(); } catch (e) { toast("Fallo en el trivial: " + (e && e.message ? e.message : "?")); } }
    else if (!window.__cargandoTrivial) { /* sin bucles: inyecta el módulo y reintenta UNA vez */
      window.__cargandoTrivial = true;
      toast("Cargando el trivial…");
      const sc = document.createElement("script");
      sc.src = "js/trivial.js?v=398";
      sc.onload = () => { window.__cargandoTrivial = false; render(); };
      sc.onerror = () => { window.__cargandoTrivial = false; toast("Cierra y abre la app para actualizar la caché"); };
      document.head.appendChild(sc);
    }
  }
  else if (h === "logros") vLogros();
  else if (h === "diario") vDiario();
  else if (h === "custom") vCustom();
  else if (h === "srs") vSRS();
  else if (h === "maraton") vMaraton();
  else if (h === "relevo") vRelevo();
  else if (h === "torre") { if (window.vTorre) { try { window.vTorre(); } catch (e) { toast("Fallo en la torre: " + (e && e.message ? e.message : "?")); } } }
  else if (h === "esquemas") vEsquemas();
  else if (h === "normas") vNormas();
  else if (h === "biblio") vBiblio();
  else if (h === "consulta") vConsulta();
  else if (h === "apoya") vApoya();
  else if (h === "cuenta") { if(window.vCuenta) window.vCuenta(); else noLista("Mi cuenta"); }
  else if (h === "perfil") { vHome(); setTimeout(() => { if (window.abrirPerfil) window.abrirPerfil(); }, 60); }
  else if (h) noLista("Apartado no encontrado");
  else vHome();
}
/* ---- RETOS ENTRANTES: aviso en la app cuando te retan (v403) ---- */
(function avisoRetos() {
  let avisados = {};
  try { avisados = JSON.parse(localStorage.getItem("galon_retos_avisados") || "{}"); } catch (e) {}
  async function mira() {
    try {
      if (!window.fetch || !dentroVisible() || document.querySelector(".reto-bg")) return; /* invitado no hereda retos de A */
      const r = await fetch("/api/duelo/mis?u=" + encodeURIComponent(state.name || ""));
      const d = await r.json();
      const reto = (d.duelos || []).find(x => x.reto && !x.retoAceptado && x.estado === "pendiente" &&
        String(x.para || "").trim().toLowerCase() === String(state.name || "").trim().toLowerCase() && !avisados[x.id]);
      if (!reto) return;
      avisados[reto.id] = 1;
      try { localStorage.setItem("galon_retos_avisados", JSON.stringify(avisados)); } catch (e) {}
      const bg = document.createElement("div");
      bg.className = "sheet-bg reto-bg";
      bg.innerHTML = '<div class="tmodal" role="dialog" aria-modal="true" style="text-align:center">' +
        '<div style="font-size:2.6rem">⚔️</div><h3>¡Te han retado!</h3>' +
        "<p><b>" + esc(reto.de) + "</b> te reta a un duelo de <b>" + esc((COURSES[reto.curso] || {}).name || reto.curso) + "</b>: las mismas 10 preguntas para los dos.</p>" +
        '<div class="t-nav" style="justify-content:center"><button class="btn btn-green" id="retoSi">⚔️ Aceptar y jugar</button>' +
        '<button class="btn btn-ghost" id="retoNo">Ahora no</button></div></div>';
      document.body.appendChild(bg);
      const responde = async acepta => {
        try {
          const rr = await fetch("/api/duelo/reto/responder", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: reto.id, acepta }) });
          const v = await rr.json();
          bg.remove();
          if (v.error) { toast(v.error); return; }
          if (acepta) {
            try { const m = JSON.parse(localStorage.getItem("galon_duelo_toks") || "{}"); if (v.token) { m[v.id] = v.token; localStorage.setItem("galon_duelo_toks", JSON.stringify(m)); } } catch (e) {}
            toast("⚔️ ¡Duelo aceptado contra " + reto.de + "!");
            location.hash = "#/duelo";
          } else toast("Reto rechazado. Sin rencores 🫡");
        } catch (e) { bg.remove(); toast("Sin conexión con el servidor"); }
      };
      document.querySelector("#retoSi").onclick = () => responde(true);
      document.querySelector("#retoNo").onclick = () => responde(false);
    } catch (e) {}
  }
  setTimeout(mira, 4000);
  setInterval(mira, 20000);
})();
window.AO = { bank, stateRef: () => state, toast, save, byId, COURSES, view, render, awardXP, registraRespuesta, marcaDia, sfxGood, sfxBad, unlock, sumaSemana, segResumen, confetti, fanfare, cambiaCurso, cierraSesionesJuego, formatoExamen, migraMemoria, memClave, memVal, fallosVivos };
window.render = render; /* v420: cloud.js re-renderiza tras /api/me; sin esto la vista quedaba en «Comprobando/Cargando» */
window.abrirCursos = abrirCursos; /* el selector de cursos lo usan módulos externos (perfil, login) */ /* puente para módulos externos (trivial) */
window.addEventListener("hashchange", render);
try { paintChips(); } catch (e) {}
if (window.GalonCloudInit) { try { window.GalonCloudInit(); } catch (e) {} }
render(); /* v420: #/home directo nunca se queda en «Cargando tu academia» */
})();

/* ===== AUTO-ACTUALIZACIÓN: adiós al "ábrela dos veces" =====
   Cuando llega una versión nueva, la app se recarga SOLA una vez.
   Si estás en medio de un test, espera a que salgas (no te deja a medias). */
(function () {
  if (!navigator.serviceWorker || !navigator.serviceWorker.addEventListener) return;
  let pendiente = false;
  const aplica = () => {
    if (pendiente) return; pendiente = true;
    const h = location.hash || "";
    if (h.indexOf("#/test") === 0 || h.indexOf("#/results") === 0 || h.indexOf("#/duelo") === 0 || h === "#/empezar" || document.querySelector("#empezarBg")) { /* v425: tampoco recargar con el modal Empezar abierto (primera carga) */
      try { toast("🔄 Versión nueva lista: se aplica al salir del test"); } catch (e) {}
      /* v423: no recargar al pasar test→resultados (lastResult vive en
         memoria y se perdía: la segunda vez parecía no funcionar) */
      const espera = () => { const hh = location.hash || ""; if (hh.indexOf("#/test") === 0 || hh.indexOf("#/results") === 0 || hh.indexOf("#/duelo") === 0 || hh === "#/empezar" || document.querySelector("#empezarBg")) { window.addEventListener("hashchange", espera, { once: true }); setTimeout(espera, 1500); return; } location.reload(); };
      window.addEventListener("hashchange", espera, { once: true });
    } else location.reload();
  };
  navigator.serviceWorker.addEventListener("controllerchange", aplica);
  /* por si la app queda mucho rato abierta: busca actualizaciones al volver a ella */
  document.addEventListener && document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      navigator.serviceWorker.getRegistration && navigator.serviceWorker.getRegistration().then(r => r && r.update && r.update()).catch(() => {});
    }
  });
})();
/* ---- Aviso de convocatorias al entrar (orden Juan 23-dic-2026) ----
   Contenido de Convocatorias (convocatorias-ventana-contenido.md,
   revisión 23-dic-2026): tarjeta inferior por curso, con caducidad,
   «Entendido» no repite el mismo aviso. Suscripción = Telegram;
   newsletter por correo en fase 2 (persistencia + doble opt-in). */
(function avisoConvocatorias() {
  try {
    const AVISOS = {
      cabo: { tit: "📅 Cabo I/26 · en curso", cad: "2027-02-19", tg: "https://t.me/galon_cabo", tgTxt: "🔔 Avisos de Cabo en Telegram",
        txt: "Curso preparatorio en tu UCO del 4-ene al 19-feb-2027 (Res. 551/13174/26 · BOD nº 178). Fecha, hora y sede del examen: PENDIENTE de publicar. Te avisamos en cuanto salga." },
      cabo1: { tit: "📅 Cabo 1º · I/26 finalizado", cad: "2027-03-31", tg: "https://t.me/galon_cabo1", tgTxt: "🔔 Avisos de Cabo 1º en Telegram",
        txt: "La fase presencial terminó el 9-oct-2026 (Res. 551/04582/26 · BOD nº 62). Ascensos: sin resolución pública localizada todavía. I/27: ~1er trimestre 2027, aún sin publicar." },
      perm: { tit: "📅 Permanencia 2026 · efectos 31-dic", cad: "2027-01-15", tg: "https://t.me/galon_permanencia", tgTxt: "🔔 Avisos de Permanencia en Telegram",
        txt: "La condición de militar de carrera tiene efectos del 31-dic-2026 (Res. 452/08724/26 · BOD nº 116). Seleccionados anunciados por ATME el 22-dic: PENDIENTE de contraste oficial." }
    };
    const qaAviso = new URLSearchParams(location.search).get("qa") === "aviso";
    /* v428 (captura Juan 31-dic): el aviso NUNCA encima de un test, un
       duelo o el modal Empezar, ni tras navegar: solo en Inicio, con
       ruta/modal/curso ACTUAL rechequeados al mostrar.
       v429 (reverificación QA): dos menores de v428. (1) Con el aviso
       ya visible, al abrir Empezar asomaba una franja tras la hoja
       (z90 bajo el fondo translúcido z1300): ahora un observador lo
       retira en el acto en cuanto se abre cualquier hoja/modal, sin
       marcar visto. (2) En Inicio recargado no salía: v428 lo
       cancelaba con CUALQUIER pointerdown/keydown y, si al disparar
       había modal o la sesión seguía comprobando, no reintentaba
       nunca en esa sesión. Ahora tocar/deslizar en Inicio no lo
       cancela, con modal abierto o sesión comprobando REINTENTA
       (espera de sesión con tope: pasado, manda el curso local
       visible), y al volver a Inicio se reprograma. Así en sesión
       nueva quedándose en Inicio sale una vez por curso no visto;
       si consta visto (Entendido/Ver), no sale, como debe. */
    const enInicio = () => { const h = location.hash || ""; return h === "" || h === "#/home"; };
    const modalAbierto = () => !!document.querySelector(".sheet-bg, .micabo-modal-bg, .bz-bg, [aria-modal='true']");
    let temporizador = null, mostrado = false, esperaSesionDesde = 0, observador = null;
    const programa = (ms) => { clearTimeout(temporizador); temporizador = setTimeout(intenta, ms == null ? 1200 : ms); };
    const intenta = () => {
      if (mostrado || !enInicio()) return;
      if (document.getElementById("convoAviso")) { mostrado = true; return; }
      /* modal/hoja abierta: no encima ni asomando tras ella; se
         reintenta al cerrarse, no se pierde en esta sesión */
      if (modalAbierto()) { programa(700); return; }
      /* si la sesión aún se comprueba, el curso puede cambiar al
         resolver /api/me: esperar y rechequear todo entonces, pero
         con tope para que una /api/me lenta no lo suprima */
      if (typeof sesionComprobando === "function" && sesionComprobando() && window.cloudSesionLista) {
        if (!esperaSesionDesde) esperaSesionDesde = Date.now();
        if (Date.now() - esperaSesionDesde < 4000) { window.cloudSesionLista().then(() => programa(300)); programa(600); return; }
      }
      const cursoActual = (window.AO && window.AO.stateRef && window.AO.stateRef().course) || "cabo";
      const a = AVISOS[cursoActual] || AVISOS.cabo;
      if (!qaAviso && Date.now() > Date.parse(a.cad + "T23:59:59")) return;
      const clave = a.tit + "|" + a.cad;
      /* v427: visto POR CURSO en un objeto (antes un solo valor: al cambiar
         de curso el aviso de novedades reaparecía y pisaba el anterior) */
      let vistos = {}; try { const v = JSON.parse(localStorage.getItem("galon_convoAviso") || '""'); vistos = (v && typeof v === "object") ? v : (v ? { _legado: v } : {}); } catch (e) {}
      if (!qaAviso && (vistos[cursoActual] === clave || vistos._legado === clave)) return;
      const d = document.createElement("div");
      d.id = "convoAviso"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Novedades de convocatorias");
      d.style.cssText = "position:fixed;left:12px;right:12px;bottom:76px;z-index:90;max-width:520px;margin:0 auto;background:var(--card);color:var(--ink);border:1px solid var(--line);border-top:5px solid var(--gold);border-radius:18px;box-shadow:0 18px 44px rgba(0,0,0,.3);padding:16px";
      d.innerHTML = '<b style="font-size:1.05rem">' + String(a.tit).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])) + '</b>' +
        '<p class="small" style="margin:8px 0">' + String(a.txt).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])) + '</p>' +
        '<p class="small muted" style="margin:0 0 12px">Suscríbete gratis y te avisamos solo con novedades oficiales. Sin spam.</p>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
        '<a class="btn btn-green btn-sm" href="#/convocatoria" id="convoVer">Ver mi convocatoria</a>' +
        '<a class="btn btn-ghost btn-sm" href="' + a.tg + '" target="_blank" rel="noopener">' + a.tgTxt + '</a>' +
        '<button class="btn btn-ghost btn-sm" id="convoOk">Entendido</button></div>';
      document.body.appendChild(d);
      mostrado = true;
      /* v429: si se abre una hoja/modal con el aviso visible (p. ej.
         Empezar ya), se retira en el acto para que ni asome tras el
         fondo translúcido; sin marcar visto y reprogramado: saldrá
         en Inicio al cerrarse la hoja si sigue ahí, o en otra
         sesión. Navegar fuera de Inicio lo retira igual (abajo). */
      if (window.MutationObserver) {
        observador = new MutationObserver(() => {
          if (!document.body.contains(d)) { observador.disconnect(); observador = null; return; }
          if (modalAbierto()) { observador.disconnect(); observador = null; d.remove(); mostrado = false; if (enInicio()) programa(900); }
        });
        observador.observe(document.body, { childList: true, subtree: true });
      }
      const cerrar = () => { if (observador) { observador.disconnect(); observador = null; } if (!qaAviso) { try { vistos[cursoActual] = clave; delete vistos._legado; localStorage.setItem("galon_convoAviso", JSON.stringify(vistos)); } catch (e) {} } d.remove(); };
      d.querySelector("#convoOk").onclick = cerrar;
      d.querySelector("#convoVer").onclick = cerrar;
    };
    /* v429: fuera de Inicio no hay aviso (temporizador cortado y
       visible retirado sin marcar visto); al volver a Inicio se
       reprograma, para que una navegación previa no lo suprima en
       sesiones donde debe salir una vez. */
    window.addEventListener("hashchange", () => {
      if (!enInicio()) {
        clearTimeout(temporizador);
        const d = document.getElementById("convoAviso");
        if (d) { if (observador) { observador.disconnect(); observador = null; } d.remove(); mostrado = false; }
      } else if (!mostrado) programa(900);
    });
    if (enInicio()) programa(1200);
  } catch (e) {}
})();
