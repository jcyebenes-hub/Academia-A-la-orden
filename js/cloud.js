/* MICABO — Cliente de nube: cuentas, plan, sincronización de progreso (localStorage ⇄ servidor) */
(function () {
"use strict";
const $ = (s, el) => (el || document).querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const C = { user: null, lastSync: 0, sesionLista: false, estado: "comprobando", comprobando: false, ultimaComprobacion: 0, gen: 0, comprobandoPromesa: null };
let sesionResolve; const sesionPromesa = new Promise(r => { sesionResolve = r; });
function marcaSesionLista() { if (!C.sesionLista) { C.sesionLista = true; sesionResolve(C.user); } }
window.cloudSesionPendiente = function () { return !C.sesionLista; };
window.cloudSesionLista = function () { return sesionPromesa; };
/* v419 · UNA sola fuente de verdad de sesión. /api/me manda; la pista
   galon_cabecera solo existe tras una sesión confirmada y permite pintar
   avatar al instante al recargar/volver (nunca «Entrar» + datos dentro).
   Sin pista y sin respuesta: estado neutro «comprobando». */
window.cloudSesionEstado = function () { return C.estado; };
window.cloudDentroVisible = function () {
  if (C.user) return true;
  try { const p = JSON.parse(localStorage.getItem("galon_cabecera") || "null"); return !!(p && p.cuenta && C.estado !== "invitado"); } catch (e) { return false; }
};

/* --- transporte --- */
function api(method, path, body) {
  const opt = { method: method, headers: {} };
  if (body !== undefined) { opt.headers["Content-Type"] = "application/json"; opt.body = JSON.stringify(body); }
  return fetch(path, opt).then(async r => {
    const d = await r.json().catch(() => ({}));
    if (!r.ok) { const e = new Error(d.error || ("HTTP " + r.status)); e.code = d.code || null; e.status = r.status;
      /* v420: 401 en caliente = sesión fantasma: fuera datos de A ya (no en login/registro/me, que lo gestionan) */
      if (r.status === 401 && C.user && !/\/api\/(login|register|google|me|logout)/.test(path)) sesionCaducada();
      throw e; }
    return d;
  });
}


/* v385 · Google solo en micabo.es: en la dirección antigua no se monta
   el botón de Google (evita mensajes/pantallas con esa dirección);
   se ofrece el paso a micabo.es#/cuenta y allí el flujo es el oficial.
   Sin One Tap automático: solo botón, popup, sin auto-selección. */
async function montaGoogle(box, btn, alEntrar, alError) {
  try {
    if (!C.cfg) C.cfg = await api("GET", "/api/config").catch(() => null);
    const gcid = C.cfg && C.cfg.gcid;
    if (!gcid || !box || !btn) return;
    box.style.display = "block";
    if (/\.onrender\.com$/i.test(location.hostname)) {
      btn.innerHTML = '<a class="btn btn-gold btn-block" style="text-decoration:none" href="https://micabo.es/app.html#/cuenta">Continuar con Google en micabo.es</a>';
      return;
    }
    if (!window.google || !window.google.accounts) {
      if (!document.getElementById("gsiScript")) {
        const s = document.createElement("script"); s.id = "gsiScript"; s.src = "https://accounts.google.com/gsi/client"; s.async = true; s.defer = true;
        document.head.appendChild(s);
      }
      await new Promise(r => { const t0 = Date.now(); const ti = setInterval(() => { if ((window.google && window.google.accounts) || Date.now() - t0 > 4000) { clearInterval(ti); r(); } }, 150); });
    }
    if (window.google && window.google.accounts && document.body.contains(box) && !box.dataset.montado) {
      box.dataset.montado = "1";
      google.accounts.id.initialize({ client_id: gcid, ux_mode: "popup", auto_select: false, cancel_on_tap_outside: true, context: "signin", callback: async resp => {
        try { const d = await api("POST", "/api/google", { credential: resp.credential }); alEntrar(d); }
        catch (e) { if (alError) alError(e); }
      }});
      google.accounts.id.renderButton(btn, { theme: "outline", size: "large", shape: "pill", text: "continue_with", logo_alignment: "left", width: 300, locale: "es" });
    }
  } catch (e) {}
}

/* --- estado local (mismo store que app.js) --- */
const mem = {};
const store = {
  get(k, d) { try { const v = localStorage.getItem("galon_" + k); return v == null ? d : JSON.parse(v); } catch (e) { return (k in mem) ? mem[k] : d; } },
  set(k, v) { try { localStorage.setItem("galon_" + k, JSON.stringify(v)); } catch (e) { mem[k] = v; } },
  del(k) { try { localStorage.removeItem("galon_" + k); } catch (e) {} delete mem[k]; }
};

/* --- fusión de estados (local + servidor) --- */
window.mergeStates = function (local, remote) {
  local = (local && typeof local === "object" && !Array.isArray(local)) ? local : {};
  if (!remote || typeof remote !== "object" || Array.isArray(remote)) return JSON.parse(JSON.stringify(local));
  const clona = o => JSON.parse(JSON.stringify(o == null ? {} : o));
  const obj = o => (o && typeof o === "object" && !Array.isArray(o)) ? o : {};
  /* v420: base = remoto entero (ningún campo del servidor se pierde en el
     POST posterior) y encima se fusiona lo local campo a campo. */
  const out = clona(remote);
  Object.keys(local).forEach(k => { if (!(k in out)) out[k] = clona(local[k]); });
  out.xp = Math.max(local.xp || 0, remote.xp || 0);
  out.streak = Math.max(local.streak || 0, remote.streak || 0);
  out.cardsDone = Math.max(local.cardsDone || 0, remote.cardsDone || 0);
  out.lastDay = (local.lastDay || "") >= (remote.lastDay || "") ? local.lastDay : remote.lastDay;
  out.updatedAt = Math.max(local.updatedAt || 0, remote.updatedAt || 0);
  /* nombre: si uno es el genérico Recluta, manda el de verdad */
  const nomL = String(local.name || "").trim(), nomR = String(remote.name || "").trim();
  out.name = (nomL && nomL !== "Recluta") ? nomL : (nomR || nomL || "Recluta");
  if (["cabo", "cabo1", "perm"].includes(local.course) && (local.updatedAt || 0) >= (remote.updatedAt || 0)) out.course = local.course;
  else if (["cabo", "cabo1", "perm"].includes(remote.course)) out.course = remote.course;
  out.fails = Object.assign({}, obj(remote.fails));
  Object.keys(obj(local.fails)).forEach(id => { out.fails[id] = Math.max(out.fails[id] || 0, local.fails[id] || 0); });
  ["blanks", "srs", "seen", "stars", "ach"].forEach(k => { out[k] = Object.assign({}, obj(remote[k]), obj(local[k])); });
  const seenH = {}, all = (Array.isArray(remote.history) ? remote.history : []).concat(Array.isArray(local.history) ? local.history : []);
  out.history = all.filter(h => { if (!h || typeof h !== "object") return false; const k = h.d + "|" + h.mode + "|" + h.n + "|" + h.score + "|" + (h.course || ""); if (seenH[k]) return false; seenH[k] = 1; return true; })
    .sort((a, b) => a.d - b.d).slice(-60);
  /* seguimiento por tema: gana la marca con fecha más reciente; a igual
     fecha se unen los campos (hecho/clase/pdf/video no se pisan) */
  out.seguimiento = {};
  [obj(remote.seguimiento), obj(local.seguimiento)].forEach(src => Object.keys(src).forEach(k => {
    const v = obj(src[k]), prev = out.seguimiento[k];
    if (!prev) { out.seguimiento[k] = clona(v); return; }
    const fV = String(v.fecha || ""), fP = String(prev.fecha || "");
    out.seguimiento[k] = fV > fP ? clona(v) : fP > fV ? prev : Object.assign({}, prev, v);
  }));
  /* mazos propios por id: unión; a igual id, el de más tarjetas */
  const mazos = {};
  [].concat(Array.isArray(remote.mazos) ? remote.mazos : [], Array.isArray(local.mazos) ? local.mazos : []).forEach(m => {
    if (!m || typeof m !== "object") return;
    const id = String(m.id || m.name || JSON.stringify(m).slice(0, 60));
    const prev = mazos[id];
    if (!prev || (Array.isArray(m.cards) ? m.cards.length : 0) >= (Array.isArray(prev.cards) ? prev.cards.length : 0)) mazos[id] = clona(m);
  });
  out.mazos = Object.values(mazos);
  /* PFU: datos del más reciente con historial; historial unido sin duplicar */
  (function () {
    const a = obj(local.pfu), b = obj(remote.pfu);
    if (!Object.keys(a).length && !Object.keys(b).length) { delete out.pfu; return; }
    const hist = [], vistos = {};
    [].concat(Array.isArray(b.historial) ? b.historial : [], Array.isArray(a.historial) ? a.historial : []).forEach(h => {
      const k = JSON.stringify(h); if (!vistos[k]) { vistos[k] = 1; hist.push(clona(h)); }
    });
    const base = (Array.isArray(a.historial) ? a.historial.length : 0) >= (Array.isArray(b.historial) ? b.historial.length : 0) ? a : b;
    out.pfu = Object.assign({}, clona(b), clona(base), { marcas: Object.assign({}, obj(b.marcas), obj(a.marcas)), historial: hist });
    if (!out.pfu.edad) out.pfu.edad = a.edad || b.edad || null;
    if (!out.pfu.sexo) out.pfu.sexo = a.sexo || b.sexo || "";
  })();
  /* juegos: máximos y unión de subobjetos (caps/aciertos/duelos/semana) */
  (function () {
    const a = obj(local.juegos), b = obj(remote.juegos);
    const j = Object.assign({}, clona(b), clona(a));
    ["xpDia", "maratonBest", "protectores", "torreBest", "trivialBest"].forEach(k => { j[k] = Math.max(Number(a[k]) || 0, Number(b[k]) || 0); });
    ["caps", "aciertosHoy", "duelosCobrados"].forEach(k => {
      j[k] = Object.assign({}, obj(b[k]));
      Object.keys(obj(a[k])).forEach(x => { j[k][x] = Math.max(Number(j[k][x]) || 0, Number(a[k][x]) || 0); });
    });
    /* semana/misiones por curso: contadores al máximo, cobradas unidas */
    const semA = obj(a.semana), semB = obj(b.semana);
    if (semA.id || semB.id) {
      const id = semA.id === semB.id ? semA.id : ((local.updatedAt || 0) >= (remote.updatedAt || 0) ? (semA.id || semB.id) : (semB.id || semA.id));
      const porCurso = {};
      [semB, semA].forEach(sem => {
        if (sem.id !== id) return;
        Object.keys(obj(sem.porCurso)).forEach(curso => {
          const src = obj(sem.porCurso[curso]), dst = porCurso[curso] || (porCurso[curso] = { contadores: {}, cobradas: {} });
          Object.keys(obj(src.contadores)).forEach(k => { dst.contadores[k] = Math.max(dst.contadores[k] || 0, src.contadores[k] || 0); });
          Object.assign(dst.cobradas, obj(src.cobradas));
        });
        /* legado sin curso */
        if (sem.contadores || sem.cobradas) {
          const dst = porCurso[out.course || "cabo"] || (porCurso[out.course || "cabo"] = { contadores: {}, cobradas: {} });
          Object.keys(obj(sem.contadores)).forEach(k => { dst.contadores[k] = Math.max(dst.contadores[k] || 0, sem.contadores[k] || 0); });
          Object.assign(dst.cobradas, obj(sem.cobradas));
        }
      });
      j.semana = { id: id, porCurso: porCurso };
    }
    if (!j.avatar) j.avatar = a.avatar || b.avatar || undefined;
    if (!j.temaVisual) j.temaVisual = a.temaVisual || b.temaVisual || undefined;
    out.juegos = j;
  })();
  /* opts/donation/sound: preferencias unidas, lo local manda si existe */
  out.opts = Object.assign({}, obj(remote.opts), obj(local.opts));
  out.donation = Object.assign({}, obj(remote.donation), obj(local.donation));
  out.sound = ("sound" in local) ? local.sound : remote.sound;
  out.tramita = {};
  for (const k of new Set([].concat(Object.keys(obj(remote.tramita)), Object.keys(obj(local.tramita))))) {
    const a = obj(obj(local.tramita)[k]), b = obj(obj(remote.tramita)[k]);
    const datosLocales = Object.assign({}, obj(a.datos));
    delete datosLocales.dni; delete datosLocales.email; delete datosLocales.telefono;
    out.tramita[k] = { checks: Object.assign({}, obj(b.checks), obj(a.checks)), datos: datosLocales };
  }
  if (window.AO && window.AO.migraMemoria) window.AO.migraMemoria(out);
  (function () {
    const hoy = new Date().toDateString();
    const done = {};
    [remote.daily, local.daily].forEach(d => {
      if (!d || d.date !== hoy) return;
      if (d.done && typeof d.done === "object") Object.assign(done, d.done);
      else if (d.done) done[d.course || out.course || "cabo"] = true;
    });
    out.daily = { date: hoy, done };
  })();
  out.notes = Object.assign({}, obj(remote.notes));
  Object.keys(obj(local.notes)).forEach(k => {
    const a = String(local.notes[k] || ""), b = String(obj(remote.notes)[k] || "");
    out.notes[k] = a.length >= b.length ? a : b;
  });
  return out;
};

/* --- sincronización --- */
let syncing = false;
window.cloudSync = async function (manual) {
  if (!C.user || syncing) return;
  if (store.get("stateOwner", null) !== C.user.id) prepararEstadoParaCuenta(C.user, false); /* nunca fusionar estado de otra cuenta/invitado al reentrar */
  if (!manual && Date.now() - C.lastSync < 30000) return;
  const gen = C.gen, uid = C.user.id; /* v420: si hay logout/cambio en vuelo, este sync muere sin resucitar a A */
  const vigente = () => gen === C.gen && C.user && C.user.id === uid && store.get("stateOwner", null) === uid;
  syncing = true;
  try {
    const local = store.get("state", {});
    const r = await api("GET", "/api/progress");
    if (!vigente()) return;
    if (r.supporter) window.soyCafetero = true; // ha apoyado: el aviso del café no se le muestra
    const merged = window.mergeStates(local, r.state);
    const paraServidor = JSON.parse(JSON.stringify(merged));
    Object.values(paraServidor.tramita || {}).forEach(tr => { if (tr) delete tr.datos; });
    delete paraServidor.solicitud; delete paraServidor.asistenteSolicitud;
    await api("POST", "/api/progress", { state: paraServidor });
    if (!vigente()) return;
    aplicarEstadoLocal(merged); /* en memoria y en disco: al reentrar se ve lo de SU cuenta sin recargar */
    C.lastSync = Date.now();
    paintChip();
    if (window.render && manual) window.render();
    toast("☁️ Sincronizado · " + merged.xp + " XP en la nube");
  } catch (e) {
    if (manual && gen === C.gen) toast("No se pudo sincronizar: " + e.message);
  } finally { syncing = false; }
};
function limpiarDatosSolicitudLocal() {
  store.del("solicitud"); store.del("asistenteSolicitud");
  try {
    const st = store.get("state", {});
    Object.values(st.tramita || {}).forEach(tr => { if (tr) tr.datos = {}; });
    store.set("state", st);
    if (window.AO && window.AO.stateRef) Object.values(window.AO.stateRef().tramita || {}).forEach(tr => { if (tr) tr.datos = {}; });
  } catch (e) {}
}
/* --- dueño del estado local (v345, captura Juan 27-dic: «Tu memoria» tras salir) ---
   galon_state tiene dueño: id de cuenta o "guest". Al cerrar sesión se borra
   todo lo personal del dispositivo; el progreso de invitado solo se fusiona
   UNA vez, al registrarse, y no reaparece tras logout. */
function estadoVacio(curso) {
  return { course: ["cabo", "cabo1", "perm"].includes(curso) ? curso : "cabo", name: "Recluta", xp: 0, streak: 0, lastDay: null, fails: {}, history: [], seen: {}, blanks: {}, srs: {}, daily: {}, stars: {}, notes: {}, tramita: {}, donation: {}, mazos: [], opts: { v78: 1 }, seguimiento: {}, juegos: {}, ach: {}, cardsDone: 0, pfu: null, sound: true };
}
function aplicarEstadoLocal(nuevo) {
  const limpio = Object.assign(estadoVacio(nuevo && nuevo.course), nuevo || {});
  if (window.AO && window.AO.stateRef) {
    const sr = window.AO.stateRef();
    Object.keys(sr).forEach(k => { delete sr[k]; });
    Object.assign(sr, limpio);
    if (window.AO.save) { window.AO.save(); return; }
  }
  store.set("state", limpio);
}
function limpiarSesionLocal() {
  C.gen++; /* invalida syncs en vuelo de la cuenta anterior */
  if (window.AO && window.AO.cierraSesionesJuego) window.AO.cierraSesionesJuego();
  limpiarDatosSolicitudLocal();
  ["solicitud", "asistenteSolicitud", "duelo_toks", "trivial_toks", "retos_avisados"].forEach(k => store.del(k));
  aplicarEstadoLocal(estadoVacio("cabo")); /* XP, memoria/fallos, curso, notas, PFU, tramita… fuera */
  store.set("stateOwner", "guest");
  ["puertaUsadas","puertaUsadas_cabo","puertaUsadas_cabo1","puertaUsadas_perm"].forEach(k => store.del(k));
  try { localStorage.removeItem("trivialBest"); } catch (e) {}
  try { /* marcas por cuenta (cursoPreguntado_<id>) fuera: llevan id de cuenta */
    Object.keys(localStorage).filter(k => k.indexOf("galon_cursoPreguntado_") === 0).forEach(k => localStorage.removeItem(k));
  } catch (e) {}
  window.soyCafetero = false;
  store.del("cabecera"); /* v385: sin rastro de nombre en cabecera tras salir */
  /* se conservan solo preferencias del dispositivo: tema oscuro, avisos vistos */
}
function prepararEstadoParaCuenta(user, esRegistro, adoptarLegado) {
  if (!user) return;
  const owner = store.get("stateOwner", null);
  if (owner === user.id) return;
  C.gen++; /* cambio de dueño: syncs de A en vuelo no resucitan ni suben a B */
  if (window.AO && window.AO.cierraSesionesJuego) window.AO.cierraSesionesJuego();
  const cuentaNueva = user.createdAt && (Date.now() - new Date(user.createdAt).getTime() < 10 * 60 * 1000);
  if ((owner === "guest" || owner === null) && (esRegistro || cuentaNueva || adoptarLegado)) {
    store.set("stateOwner", user.id); /* invitado → registro: se fusiona esta única vez en cloudSync */
    return;
  }
  /* otra cuenta, o invitado entrando en cuenta existente: nada de lo anterior entra
     (incl. galon_solicitud y tokens duelo/trivial de A) */
  limpiarDatosSolicitudLocal();
  ["solicitud", "asistenteSolicitud", "duelo_toks", "trivial_toks", "retos_avisados", "puertaUsadas", "puertaUsadas_cabo", "puertaUsadas_cabo1", "puertaUsadas_perm"].forEach(k => store.del(k));
  try { localStorage.removeItem("trivialBest"); } catch (e) {}
  window.soyCafetero = false;
  aplicarEstadoLocal(estadoVacio(user.cursoElegido ? user.curso : (["cabo", "cabo1", "perm"].includes(user.curso) ? user.curso : "cabo")));
  store.set("stateOwner", user.id);
}
/* v420 sesión fantasma (401 en caliente / caducada): invitado limpio ya,
   sin pintar datos de A ni esperar a recargar. */
function sesionCaducada() {
  if (!C.user && C.estado === "invitado") return;
  C.user = null; C.estado = "invitado"; C.lastSync = 0;
  limpiarSesionLocal();
  marcaSesionLista(); paintChip();
  if (window.render) window.render();
}
window.cloudSesionCaducada = sesionCaducada;
async function cerrarSesion() {
  if (window.AO && window.AO.cierraSesionesJuego) window.AO.cierraSesionesJuego();
  try { await window.cloudSync(true); } catch (e) {} /* primero guardar en su cuenta, luego borrar del móvil */
  try { await api("POST", "/api/logout"); } catch (e) {}
  limpiarSesionLocal();
  C.user = null; C.estado = "invitado"; C.lastSync = 0; marcaSesionLista();
  paintChip();
  toast("Sesión cerrada. Tu progreso queda en tu cuenta.");
  if (location.hash !== "#/home") location.hash = "#/home"; else if (window.render) window.render();
}
function toast(msg) { const t = $("#toast"); if (t) { t.textContent = msg; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 2600); } }

/* --- presencia real: latido + quién está en línea --- */
const ANON = (() => { let a = store.get("anon", null); if (!a) { a = Math.random().toString(16).slice(2) + Math.random().toString(16).slice(2); store.set("anon", a); } return a; })();
window.GALON_ONLINE = { total: 0, users: [], anon: 0 };
window.cloudUser = function () { return C.user; };
window.pfuCard = pfuCard;   /* la tarjeta del perfil también la usa la vista de físicas */
function paintOnline() {
  const O = window.GALON_ONLINE;
  const chip = $("#onlineChip");
  if (chip) chip.innerHTML = "🟢 <b>" + (Number(O.total) || 0) + "</b> en línea" + (O.users && O.users.length ? " · " + O.users.slice(0, 4).map(n => esc(n)).join(", ") + (O.users.length > 4 ? "…" : "") : "");
  const list = $("#onlineList");
  if (list) list.innerHTML = (O.users && O.users.length)
    ? O.users.map(n => '<div class="rank-row"><span>🟢</span><span><b>' + esc(n) + "</b></span><span class=\"small muted\">conectado</span></div>").join("") +
      (O.anon ? '<p class="small muted">+ ' + O.anon + " conectado(s) sin cuenta (se cuentan, no se identifican)</p>" : "") +
      '<p class="small muted" style="margin-top:6px">Presencia real: latidos de los últimos 2 minutos. Sin números inventados.</p>'
    : '<p class="small muted">Nadie más conectado en este momento. Presencia real: latidos de los últimos 2 minutos.</p>';
}
async function beat() {
  try {
    const r = await fetch("/api/beat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ anon: C.user ? undefined : ANON, curso: (window.AO && window.AO.stateRef && window.AO.stateRef().course) || undefined }) });
    if (r.ok) { window.GALON_ONLINE = await r.json(); paintOnline(); }
  } catch (e) { /* sin conexión: no pasa nada */ }
}
setInterval(beat, 45000);
window.cloudBeat = beat;

/* --- chip de cuenta en la cabecera (v386) ---
   Con cuenta o con XP/progreso local: SOLO avatar (el elegido en
   Ajustes o, si no hay, la inicial), sin nombre ni «Continuar»
   recortados. Sin sesión: «Entrar» limpio. La pista local la
   lee también la portada, para que portada y app digan lo mismo en
   el mismo dominio aunque /api/me tarde o la sesión sea de otro. */
function progresoLocal() {
  const st = store.get("state", {}) || {};
  const xp = Math.max(0, Math.floor(Number(st.xp) || 0));
  const nombre = String(st.name || "").trim();
  const hay = xp > 0 || (Array.isArray(st.history) && st.history.length > 0) || (nombre && nombre !== "Recluta");
  return { hay: hay, xp: xp, nombre: nombre && nombre !== "Recluta" ? nombre : "" };
}
function guardaPistaCabecera(nombre, xp, cuenta, avatar) {
  store.set("cabecera", { name: String(nombre || "").trim().split(/\s+/)[0] || "", xp: xp || 0, cuenta: !!cuenta, avatar: avatar || "" });
}
function avatarCabecera(nombre, pista) {
  const st = store.get("state", {}) || {};
  const elegido = (st.juegos && st.juegos.avatar) || (pista && pista.avatar) || "";
  return ["🪖", "🎖️", "🛡️", "👑"].includes(elegido) ? elegido : String(nombre || "R").charAt(0).toUpperCase();
}
function paintChip() {
  let chip = $("#cloudChip");
  if (!chip) {
    chip = document.createElement("a");
    chip.id = "cloudChip"; chip.href = "#/perfil";
    const bar = document.querySelector(".app-top .wrap");
    if (bar) bar.appendChild(chip);
  }
  const local = progresoLocal();
  const pista = store.get("cabecera", null) || {};
  const dentro = !!C.user || (!!pista.cuenta && C.estado !== "invitado");
  if (dentro) {
    const visible = (C.user ? String(C.user.name || "").trim().split(/\s+/)[0] : String(pista.name || "").trim()) || "Recluta";
    const ava = avatarCabecera(visible, pista);
    chip.className = "xp-chip con-sesion solo-avatar";
    chip.innerHTML = '<span class="chip-ava" aria-hidden="true"></span>';
    chip.children[0].textContent = ava;
    chip.href = "#/perfil";
    chip.setAttribute("aria-label", "Tu perfil, " + visible + ". Abrir perfil y configuración");
    chip.title = visible;
    if (C.user) guardaPistaCabecera(visible, Math.max(local.xp, pista.xp || 0), true, ava);
    chip.onclick = e => { e.preventDefault(); if (location.hash !== "#/perfil") history.replaceState(null, "", "#/perfil"); abrirPerfil(); };
  } else if (C.estado === "comprobando" || C.estado === "sin-conexion") {
    /* neutro: ni Entrar ni avatar hasta saber; la pista NO se borra por un 5xx */
    chip.href = "#/cuenta"; chip.className = "auth-cta sesion-comprobando";
    chip.innerHTML = "<b aria-hidden=\"true\">…</b>";
    chip.removeAttribute("title");
    chip.setAttribute("aria-label", C.estado === "sin-conexion" ? "Sin conexión: no se pudo comprobar tu sesión" : "Comprobando tu sesión");
    chip.onclick = e => { e.preventDefault(); if (location.hash === "#/cuenta") { if (window.render) window.render(); } else location.hash = "#/cuenta"; };
  } else {
    store.del("cabecera");
    chip.href = "#/cuenta"; chip.className = "auth-cta";
    chip.innerHTML = "<b>Entrar</b>";
    chip.removeAttribute("title");
    chip.setAttribute("aria-label", "Entrar o registrarse en MICABO");
    chip.onclick = e => { e.preventDefault(); if (location.hash === "#/cuenta") render(); else location.hash = "#/cuenta"; };
  }
  /* v420: SIN llamar a paintChipsSesion (recursión paintChip↔paintChips que
     rompía el arranque). XP/racha se pintan aquí directos, misma regla. */
  const st = store.get("state", {}) || {};
  const sc = $("#streakChip"), xc = $("#xpChip");
  if (sc) { sc.style.display = dentro ? "" : "none"; sc.textContent = "🔥 " + (Number(st.streak) || 0) + " días"; }
  if (xc) { xc.style.display = dentro ? "" : "none"; xc.textContent = (Number(st.xp) || 0) + " XP"; }
}
window.paintCloudChip = paintChip;
/* ventana de perfil: tocar tu usuario arriba = perfil + ajustes */
window.estaDentro = function () { return !!C.user; }; /* portero: ¿hay sesión iniciada? */
function nombreCurso(id) { return { cabo: "Ascenso a Cabo", cabo1: "Cabo 1º", perm: "Tropa Permanente" }[id] || id; }
function aplicaCursoCuenta(user) {
  /* el curso de la CUENTA manda al entrar: así viaja entre dispositivos */
  if (user && user.cursoElegido && user.curso && window.AO && window.AO.stateRef) { /* sin elección explícita no se impone el provisional (Google nacía Cabo) */
    const sr = window.AO.stateRef();
    if (sr.course !== user.curso) {
      if (window.AO.cambiaCurso) window.AO.cambiaCurso(user.curso); else { sr.course = user.curso; if (window.AO.save) window.AO.save(); }
      /* v424: el curso de la cuenta (p. ej. Permanencia) refresca Inicio
         al instante; antes se aplicaba tras pintar y se veía el anterior */
      if (window.paintChipsSesion) { try { window.paintChipsSesion(); } catch (e) {} }
      if (window.render && location.hash !== "#/test" && location.hash !== "#/results") { try { window.render(); } catch (e) {} }
    }
  }
}
window.setCursoCuenta = function (curso) { /* al cambiar de curso con sesión, el servidor lo apunta en la cuenta */
  if (!C.user) return; /* invitado: el curso vive solo en el dispositivo */
  C.user.curso = curso; C.user.cursoElegido = true;
  api("POST", "/api/curso", { curso: curso }).then(d => { if (d.user && C.user && d.user.id === C.user.id) { C.user = d.user; C.estado = "dentro"; paintChip(); } }).catch(() => {});
};

/* --- onboarding de curso (v344): tras registro correo/Google y una vez
   a cuentas existentes sin elección explícita (cursoElegido) --- */
function onboardingCurso(user, preselect) {
  if (!user || user.cursoElegido) return false;
  const old = $("#sheetBg"); if (old) old.remove();
  const ops = [["cabo","🪖","Ascenso a Cabo","Ejército de Tierra · oposición"],["cabo1","⭐","Cabo 1º","oposición + fase a distancia"],["perm","🛡️","Permanente","FAS · 100 preguntas"]];
  const bg = document.createElement("div");
  bg.id = "sheetBg"; bg.className = "sheet-bg";
  bg.innerHTML = '<div class="sheet" role="dialog" aria-modal="true" aria-label="Elige tu curso">' +
    '<h3 style="padding:18px 18px 4px;margin:0">¿Qué curso quieres estudiar?</h3>' +
    '<p class="small muted" style="padding:0 18px 10px;margin:0">Queda guardado en tu cuenta y lo recordaremos al entrar. Podrás cambiarlo en tu perfil.</p>' +
    '<div style="display:flex;flex-direction:column;gap:10px;padding:4px 16px 8px">' +
    ops.map(o => '<button type="button" class="opt" data-onb-curso="' + o[0] + '" style="text-align:left;min-height:60px' + ((preselect || user.curso) === o[0] ? ";border:3px solid var(--gold);background:#fbf1d0;color:#1c241e" : "") + '"><b style="margin-right:8px">' + o[1] + '</b><span style="flex:1"><b>' + o[2] + '</b><br><span class="small muted">' + o[3] + '</span></span><span style="color:var(--gold);font-weight:800">›</span></button>').join("") +
    '</div><button type="button" id="onbLuego" class="btn btn-ghost btn-sm" style="margin:4px 16px 14px;width:calc(100% - 32px)">Ahora no</button></div>';
  document.body.appendChild(bg);
  bg.querySelectorAll("[data-onb-curso]").forEach(b => b.onclick = () => {
    const curso = b.getAttribute("data-onb-curso");
    if (window.AO && window.AO.cambiaCurso) window.AO.cambiaCurso(curso);
    else if (window.AO && window.AO.stateRef) { window.AO.stateRef().course = curso; if (window.AO.save) window.AO.save(); } /* aplica al instante */
    if (C.user) { C.user.curso = curso; C.user.cursoElegido = true; }
    store.set("cursoPreguntado_" + user.id, 1); /* v424: elegido = no volver a preguntar en este dispositivo aunque el POST tarde/falle */
    window.setCursoCuenta(curso); /* guarda en cuenta con marca explícita */
    bg.remove();
    toast("🎓 Curso: " + nombreCurso(curso) + " · ¡a estudiar!");
    if (location.hash !== "#/entrenar") location.hash = "#/entrenar"; else if (window.render) window.render();
  });
  const luego = $("#onbLuego");
  if (luego) luego.onclick = () => { store.set("cursoPreguntado_" + user.id, 1); bg.remove(); }; /* existentes: no nag en este dispositivo */
  return true;
}
window.onboardingCurso = onboardingCurso;
window.abrirPerfil = function () {
  const old = $("#sheetBg"); if (old) old.remove();
  const u = C.user;
  const local = progresoLocal();
  const pistaPerfil = store.get("cabecera", null) || {}; const dentroVisible = !!u || (!!pistaPerfil.cuenta && C.estado !== "invitado"); const nombreVisible = (u && u.name) || (dentroVisible ? (pistaPerfil.name || "Recluta") : "Invitado");
  const inicial = avatarCabecera(nombreVisible, store.get("cabecera", null) || {});
  const fila = (ico, txt, sub, id) => '<button class="opt" id="' + id + '" style="text-align:left"><b style="margin-right:8px">' + ico + '</b><span style="flex:1"><b>' + txt + '</b>' + (sub ? '<br><span class="small muted">' + sub + '</span>' : "") + "</span><span style='color:var(--gold);font-weight:800'>›</span></button>";
  const bg = document.createElement("div");
  bg.id = "sheetBg"; bg.className = "sheet-bg";
  bg.innerHTML = '<div class="sheet perfil-sheet" role="dialog" aria-modal="true" aria-label="Mi perfil y configuración">' +
    '<div style="display:flex;align-items:center;gap:12px;padding:14px 18px 6px">' +
      '<div style="width:52px;height:52px;border-radius:50%;background:var(--gold);color:#101830;font-weight:900;font-size:1.5rem;display:flex;align-items:center;justify-content:center">' + inicial + "</div>" +
      '<div style="flex:1;min-width:0"><b style="font-size:1.05rem">' + esc(nombreVisible) + "</b>" +
      '<div class="small muted">' + (u ? (u.plan === "free" ? "Plan Recluta · gratis" + (u.founder ? " · 🏅 fundador" : "") : esc(u.planLabel)) : dentroVisible ? "Comprobando tu sesión…" : "Toca entrar para sincronizar tu progreso") + "</div></div>" +
      '<div style="text-align:right"><b>' + (typeof state !== "undefined" ? state.xp : 0) + ' XP</b><div class="small muted">Nv ' + (typeof level === "function" ? level() : 1) + "</div></div>" +
    "</div>" +
    '<div style="display:flex;flex-direction:column;gap:8px;padding:8px 16px 18px">' +
      (dentroVisible ? fila("👤", "Mi perfil", "Datos de la cuenta, facturas y salir", "pfCuenta") : fila("🔑", "Entrar o crear cuenta", "Gratis: ranking real y sync", "pfCuenta")) +
      fila("⚙️", "Ajustes y avatar", "Avatar, modo oscuro, sonido…", "pfAjustes") +
      (typeof COURSES !== "undefined" ? fila("🎓", "Cambiar de curso", "Cabo · Cabo 1º · Permanente", "pfCurso") : "") +
      (u ? fila("🚪", "Cerrar sesión", "", "pfSalir") : "") +
    "</div></div>";
  document.body.appendChild(bg);
  const cerrar = document.createElement("button");
  cerrar.type = "button"; cerrar.className = "perfil-cerrar"; cerrar.textContent = "✕";
  cerrar.setAttribute("aria-label", "Cerrar mi perfil");
  cerrar.onclick = () => { bg.remove(); const c = $("#cloudChip"); if (c) c.focus(); };
  bg.querySelector(".sheet").appendChild(cerrar);
  bg.addEventListener("keydown", e => { if (e.key === "Escape") cerrar.onclick(); });
  const primero = bg.querySelector(".opt"); if (primero) primero.focus();
  bg.onclick = e => { if (e.target === bg) bg.remove(); };
  const ir = h => { bg.remove(); if (location.hash === h) render(); else location.hash = h; };
  const el = id => document.getElementById(id);
  if (el("pfCuenta")) el("pfCuenta").onclick = () => ir("#/cuenta");
  if (el("pfAjustes")) el("pfAjustes").onclick = () => ir("#/ajustes");
  if (el("pfCurso")) el("pfCurso").onclick = () => { bg.remove(); if (typeof window.abrirCursos === "function") window.abrirCursos(false); };
  if (el("pfSalir")) el("pfSalir").onclick = async () => {
    if (!await micaboConfirm("¿Cerrar sesión? Tu progreso queda guardado en tu cuenta y se borra de este dispositivo.",{titulo:"Cerrar sesión",ok:"Cerrar sesión"})) return;
    bg.remove();
    cerrarSesion();
  };
};

/* --- reautenticación (lote 4): exportar/borrar exige login de hace <10 min.
   Ante 403 reauth_required se pide confirmar identidad SIN cerrar sesión
   (contraseña o Google) y se reintenta la acción una vez. --- */
function pedirReauth(alConfirmar, alCancelar) {
  const old = $("#reauthBg"); if (old) old.remove();
  const bg = document.createElement("div");
  bg.id = "reauthBg"; bg.className = "sheet-bg";
  bg.innerHTML = '<div class="sheet" role="dialog" aria-modal="true" aria-label="Confirma que eres tú" style="padding:18px">' +
    '<h3 style="margin:0 0 8px">🔒 Confirma que eres tú</h3>' +
    '<p class="small muted" style="margin:0 0 12px">Por seguridad, esta acción necesita que vuelvas a iniciar sesión. No se cierra tu sesión ni pierdes tu progreso.</p>' +
    '<label class="f">Contraseña de ' + esc(C.user ? C.user.email : "") + '</label>' +
    '<div class="inrow" style="margin:6px 0 10px"><span class="in-ico">🔐</span><input type="password" id="reauthPass" autocomplete="current-password" placeholder="Tu contraseña"></div>' +
    '<button class="btn btn-gold btn-block" id="reauthBtn">Confirmar y continuar</button>' +
    '<div id="reauthGsiBox" style="display:none"><div class="auth-div"><span>o</span></div><div id="reauthGsiBtn" class="gsi-btn"></div></div>' +
    '<button class="btn btn-ghost btn-block" id="reauthCancel" style="margin-top:8px">Cancelar</button>' +
    '<p class="small center" id="reauthErr" style="color:#b3261e;display:none;margin-top:10px"></p></div>';
  document.body.appendChild(bg);
  const err = m => { const e = $("#reauthErr"); e.textContent = m; e.style.display = "block"; };
  const trasLogin = user => {
    if (!user) return err("No se pudo confirmar");
    if (C.user && user.id !== C.user.id) {
      /* v420: la cookie ya es de B. Cambio COMPLETO a B (fuera estado/sesiones
         de A) y la acción sensible de A NO se ejecuta sobre B. */
      bg.remove();
      prepararEstadoParaCuenta(user, false);
      C.user = user; C.estado = "dentro"; C.lastSync = 0; marcaSesionLista(); paintChip(); aplicaCursoCuenta(user);
      toast("Has entrado con otra cuenta: sesión cambiada por completo");
      try { window.cloudSync(true); } catch (e) {}
      if (window.render) window.render();
      alCancelar(new Error("cuenta cambiada: vuelve a pedir la acción con tu cuenta"));
      return;
    }
    bg.remove(); C.user = user; C.estado = "dentro"; paintChip(); alConfirmar();
  };
  $("#reauthCancel").onclick = () => { bg.remove(); alCancelar(new Error("confirmación cancelada")); };
  $("#reauthBtn").onclick = () => {
    if (!C.user) return err("Sin sesión");
    api("POST", "/api/login", { email: C.user.email, password: $("#reauthPass").value })
      .then(d => trasLogin(d.user)).catch(e => err(e.message));
  };
  montaGoogle($("#reauthGsiBox"), $("#reauthGsiBtn"), d => trasLogin(d.user), e => err(e.message));
}
function conReauth(accion) {
  return accion().catch(e => {
    if (!e || e.code !== "reauth_required") throw e;
    return new Promise((resolve, reject) => pedirReauth(() => { conReauth(accion).then(resolve, reject); }, reject));
  });
}

/* --- vista #/cuenta --- */
/* v384 botón principal antes de Pruebas físicas: estado real del alumno */
function continuarCursoCard() {
  let st = {}, seg = { total: 0, hechos: 0, enCurso: 0, pct: 0, siguiente: null };
  try { st = window.AO.stateRef() || {}; seg = window.AO.segResumen(st.course) || seg; } catch (e) {}
  const curso = (window.AO && window.AO.COURSES && window.AO.COURSES[st.course] && window.AO.COURSES[st.course].name) || "mi curso";
  const marcas = Object.keys(st.seguimiento || {}).filter(k => k.indexOf((st.course || "") + ":") === 0).length;
  const conProgreso = seg.hechos > 0 || seg.enCurso > 0 || marcas > 0 || (st.history || []).some(h => h.course === st.course);
  const sig = seg.siguiente;
  const href = sig ? "#/leccion/" + sig.clave : "#/seguimiento";
  const detalle = sig
    ? esc(curso) + " · Siguiente paso: Tema " + esc(sig.n) + " · " + esc(sig.titulo) + (seg.total ? " · " + seg.hechos + "/" + seg.total + " temas hechos" : "")
    : esc(curso) + " · Temario marcado completo: repasa tu seguimiento";
  /* v385: mismo estilo que las tarjetas inferiores (PFU/Sincronización) */
  return '<a class="card continuar-curso" href="' + href + '" style="margin-bottom:12px;border-color:var(--gold);text-decoration:none" aria-label="' + (conProgreso ? "Continuar donde lo dejé" : "Comenzar mi curso") + ': ' + detalle + '">' +
    '<span class="topic-row"><span>▶ <b>' + (conProgreso ? "Continuar donde lo dejé" : "Comenzar mi curso") + '</b><br><span class="small muted">' + detalle + '</span></span>' +
    '<span class="btn btn-gold btn-sm" aria-hidden="true" style="white-space:nowrap">' + (conProgreso ? "Continuar" : "Comenzar") + '</span></span></a>';
}
/* Tarjeta de pruebas físicas dentro del perfil: resumen y acceso directo */
function pfuCard() {
  let d = null;
  try { d = window.AO.stateRef().pfu || null; } catch (e) {}
  if (!d || !d.edad || !d.sexo) {
    return '<div class="card" style="margin-bottom:12px;border-color:var(--gold)"><div class="topic-row">' +
      '<span>🏅 <b>Pruebas físicas PFU</b><br><span class="small muted">Dinos tu edad y sexo una vez y la app calcula tus puntos con el baremo oficial</span></span>' +
      '<a class="btn btn-gold btn-sm" href="#/fisicas" style="text-decoration:none;white-space:nowrap">Calcular</a></div></div>';
  }
  const ult = (d.historial || [])[(d.historial || []).length - 1];
  return '<div class="card" style="margin-bottom:12px;border-color:var(--gold)"><div class="topic-row">' +
    '<span>🏅 <b>Pruebas físicas PFU</b><br><span class="small muted">' +
    (d.sexo === "F" ? "Mujer" : "Hombre") + " · " + (Number(d.edad) || 0) + " años · grupo " +
    (window.PFUcalc ? window.PFUcalc.grupoEdad(d.edad) : "") +
    (ult ? " · última marca guardada: <b>" + (Number(ult.media) || 0) + "/100</b>" : "") +
    '</span></span><a class="btn btn-green btn-sm" href="#/fisicas" style="text-decoration:none;white-space:nowrap">Ver</a></div></div>';
}
window.vCuenta = async function () {
  const view = $("#view");
  if (!C.user && C.estado === "sin-conexion") { /* v420: error ≠ invitado, sin bucle render+fetch */
    view.innerHTML = '<div class="card" style="margin-top:16px"><h2>Sin conexión</h2><p class="small muted">No se pudo comprobar tu sesión. No te pedimos registro ni borramos nada: reintenta cuando vuelva la red.</p><button class="btn btn-green" id="cuentaReintenta">Reintentar</button></div>';
    const b = $("#cuentaReintenta"); if (b) b.onclick = () => { comprobarSesion(true); };
    return;
  }
  if (!C.user && C.estado !== "invitado") { /* comprobando: esperar UNA vez, sin disparar fetch en bucle */
    view.innerHTML = '<div class="card" style="margin-top:16px" id="cuentaComprobando"><p>Comprobando tu sesión…</p></div>';
    sesionPromesa.then(() => {
      /* comprobarSesion ya re-renderiza al resolver; solo si esta tarjeta
         sigue en pantalla (nadie pintó encima) pintamos nosotros. */
      if (location.hash === "#/cuenta" && document.getElementById("cuentaComprobando")) window.vCuenta();
    });
    return;
  }
  if (!C.user) {
    const logo = '<div class="auth-logo"><svg viewBox="0 0 48 48" width="52" height="52" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M24 3 41 9v13c0 10-7 17.5-17 23C14 39.5 7 32 7 22V9Z"/><path d="M24 13l2.7 5.6 6.3.9-4.5 4.3 1 6.2-5.5-3-5.5 3 1-6.2-4.5-4.3 6.3-.9Z"/></svg><b>MICABO</b></div>' +
      '<p class="auth-sub">Gratis · Registro en 1 minuto · tu progreso en todos tus dispositivos</p>';
    const pin = (id, ico, ph, ac) => '<div class="inrow"><span class="in-ico">' + ico + '</span><input type="' + (ac.indexOf("password") >= 0 ? "password" : ac === "email" ? "email" : "text") + '" id="' + id + '" autocomplete="' + ac + '" placeholder="' + ph + '" required' + (ac === "new-password" ? ' minlength="8"' : "") + '>' + (ac.indexOf("password") >= 0 ? '<button type="button" class="eye" data-for="' + id + '" tabindex="-1">👁</button>' : "") + '</div>';
    const cursoInvitado = (window.AO && window.AO.stateRef && ["cabo", "cabo1", "perm"].includes(window.AO.stateRef().course)) ? window.AO.stateRef().course : "cabo";
    const tarjetaCurso = (id, ico, tit, sub) => '<label class="up-curso' + (cursoInvitado === id ? " sel" : "") + '"><input type="radio" name="upCurso" value="' + id + '"' + (cursoInvitado === id ? " checked" : "") + '><span class="uc-ico">' + ico + '</span><span class="uc-txt"><b>' + tit + '</b><span class="small muted">' + sub + '</span></span><span class="uc-check">✔</span></label>';
    view.innerHTML = '<div class="auth-hero"><div class="auth-card">' + logo +
      '<div class="t-nav auth-tabs" style="margin:16px 0 14px"><button class="btn btn-green" id="tabIn">🔑 Entrar</button><button class="btn btn-ghost" id="tabUp">✚ Crear cuenta</button></div>' +
      '<form id="formIn" class="auth-form">' +
      '<label class="f">Email</label>' + pin("inEmail", "✉️", "tucorreo@ejemplo.es", "email") +
      '<label class="f" style="margin-top:10px">Contraseña</label>' + pin("inPass", "🔐", "Tu contraseña", "current-password") +
      '<button class="btn btn-gold btn-block auth-cta">⚔️ Entrar</button></form>' +
      '<form id="formUp" class="auth-form" style="display:none">' +
      '<label class="f">Tu nombre o alias</label>' + pin("upName", "🪖", "Cómo te verán en el ranking", "name") +
      '<label class="f" style="margin-top:10px">Email</label>' + pin("upEmail", "✉️", "tucorreo@ejemplo.es", "email") +
      '<label class="f" style="margin-top:10px">Contraseña (mín. 8)</label>' + pin("upPass", "🔐", "Mínimo 8 caracteres", "new-password") +
      '<p class="small muted" style="margin:14px 0 6px"><b>¿Qué vas a estudiar?</b> <span class="muted">(puedes cambiarlo luego)</span></p>' +
      '<div class="curso-cards">' +
        tarjetaCurso("cabo", "🎖️", "Ascenso a Cabo", "Ejército de Tierra · oposición") +
        tarjetaCurso("cabo1", "⭐", "Cabo 1º", "oposición + fase a distancia") +
        tarjetaCurso("perm", "🛡️", "Permanente", "FAS · 100 preguntas") +
      '</div>' +
      '<button class="btn btn-gold btn-block auth-cta">🚀 Crear cuenta gratis</button></form>' +
      '<div id="gsiBox" style="display:none"><div class="auth-div"><span>o</span></div><div id="gsiBtn" class="gsi-btn"></div></div>' +
      '<p class="small muted center" id="cErr" style="color:#b3261e;display:none;margin-top:10px"></p>' +
      '<p class="small muted center" style="margin-top:12px"><b>Gratis · Registro en 1 minuto</b> · tu progreso en todos tus dispositivos.<br>MICABO: <b>0 €</b>, sin premium.</p></div></div>';
    const err = m => { const e = $("#cErr"); e.textContent = m; e.style.display = "block"; };
    const tabs = [$("#tabIn"), $("#tabUp")], forms = [$("#formIn"), $("#formUp")];
    const marca = i => { tabs.forEach((t, j) => { t.className = "btn " + (j === i ? "btn-green" : "btn-ghost"); forms[j].style.display = j === i ? "block" : "none"; }); };
    $("#tabIn").onclick = () => marca(0);
    $("#tabUp").onclick = () => marca(1);
    /* ojito mostrar/ocultar contraseña */
    document.querySelectorAll(".eye").forEach(b => b.onclick = () => { const i = document.getElementById(b.dataset.for); if (!i) return; const ver = i.type === "password"; i.type = ver ? "text" : "password"; b.textContent = ver ? "🙈" : "👁"; });
    /* tarjetas de curso: la marcada se ilumina */
    document.querySelectorAll(".up-curso input").forEach(r => r.addEventListener("change", () => document.querySelectorAll(".up-curso").forEach(l => l.classList.toggle("sel", l.querySelector("input").checked))));
    const entra = (user, esRegistro) => {
      prepararEstadoParaCuenta(user, esRegistro); /* antes de sincronizar: sin rastro de otra cuenta */
      C.user = user; C.estado = "dentro"; marcaSesionLista(); paintChip(); aplicaCursoCuenta(user);
      try { window.cloudSync(true); } catch (e) {}
      if (!user.cursoElegido) { onboardingCurso(user, (window.AO && window.AO.stateRef) ? window.AO.stateRef().course : user.curso); return; } /* registro nuevo correo/Google o existente sin elección */
      if (esRegistro) { if (location.hash !== "#/entrenar") location.hash = "#/entrenar"; }
      else { try { window.vCuenta(); } catch (e) {} } /* al reentrar recuerda: no se vuelve a preguntar */
    };
    $("#formIn").onsubmit = ev => { ev.preventDefault(); api("POST", "/api/login", { email: $("#inEmail").value, password: $("#inPass").value }).then(d => entra(d.user, false)).catch(e => err(e.message)); };
    $("#formUp").onsubmit = ev => { ev.preventDefault(); const curso = (document.querySelector("input[name=upCurso]:checked") || {}).value || "cabo"; api("POST", "/api/register", { name: $("#upName").value, email: $("#upEmail").value, password: $("#upPass").value, curso: curso }).then(d => entra(d.user, true)).catch(e => err(e.message)); };
    /* botón «Continuar con Google» (solo micabo.es; ver montaGoogle) */
    montaGoogle($("#gsiBox"), $("#gsiBtn"), d => { entra(d.user, false); if (d.reclamada) toast("🔒 Cuenta reclamada con tu Google: la contraseña anterior ya no vale"); }, e => err(e.message));
    return;
  }
  // con sesión
  let invoicesHtml = '<p class="small muted">Cargando facturas…</p>';
  view.innerHTML = '<div class="view-head"><a class="back" href="#/mas">←</a><h1>Mi cuenta</h1></div>' +
    '<div class="score-hero" style="padding:22px"><span class="badge" style="background:rgba(255,255,255,.15);color:#ffe9a8">' + (C.user.plan === "free" ? "PLAN RECLUTA · gratis" : esc(C.user.planLabel)) + '</span>' +
    '<div class="num" style="font-size:1.6rem">' + esc(C.user.name) + '</div>' +
    '<div class="small" style="opacity:.85">' + esc(C.user.email) + (C.user.founder ? " · 🏅 <b>FUNDADOR</b>" : "") + '</div>' +
    (C.user.plan !== "free" && C.user.planEnds ? '<div class="small" style="margin-top:6px;opacity:.85">Renueva: ' + new Date(C.user.planEnds).toLocaleDateString("es-ES") + "</div>" : '<div class="small" style="margin-top:6px"><a class="btn btn-gold btn-sm" href="/index.html#precios" style="text-decoration:none">☕ Apoyar el proyecto</a></div>') + "</div>" +
    continuarCursoCard() +
    pfuCard() +
    '<div class="card" style="margin-bottom:12px"><div class="topic-row"><span>☁️ <b>Sincronización</b><br><span class="small muted">Tu progreso viaja contigo: cuartel, casa y móvil</span></span><button class="btn btn-green btn-sm" id="btnSync">Sincronizar</button></div></div>' +
    '<div class="card" style="margin-bottom:12px"><h3>🟢 En línea ahora</h3><div id="onlineList"></div></div>' +
    '<div class="card" style="margin-bottom:12px"><h3>🧾 Facturas</h3><div id="invBox">' + invoicesHtml + "</div></div>" +
    '<div class="card" style="margin-bottom:12px"><div class="topic-row nombre-publico-row"><span class="nombre-publico-txt">🙈 <b>Alias público</b><br><span class="small muted">' + (C.user.ocultoPublico ? "Tu alias NO aparece en ranking, fundadores ni «en línea»" : "En ranking, fundadores y «en línea» se ve tu alias, nunca tu nombre completo") + '</span></span><button class="btn btn-green btn-sm btn-oculto" id="btnOculto">' + (C.user.ocultoPublico ? "Mostrarme" : "Ocultarme") + '</button></div>' +
    '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><input id="inpAlias" maxlength="24" value="' + esc(C.user.alias || "") + '" aria-label="Tu alias público" style="flex:1;min-width:140px;min-height:44px"><button class="btn btn-green btn-sm" id="btnAlias">Guardar alias</button></div></div>' +
    '<div class="card"><div class="topic-row"><span>🔒 <b>Tus derechos (RGPD)</b><br><span class="small muted">Portabilidad y supresión, al instante</span></span></div>' +
    '<button class="btn btn-ghost btn-block" id="btnExport">⬇️ Descargar mis datos</button>' +
    '<button class="btn btn-ghost btn-block" id="btnDelete" style="color:#b3261e;margin-top:8px">🗑️ Eliminar mi cuenta</button>' +
    '<button class="btn btn-ghost btn-block" id="btnOut" style="margin-top:8px">Cerrar sesión</button>' +
    '<p class="small muted center" style="margin-top:10px">RGPD: puedes pedir la eliminación de tu cuenta escribiendo a privacidad@galon.app</p></div>';
  $("#btnSync").onclick = () => window.cloudSync(true);
  $("#btnOculto").onclick = () => api("POST", "/api/privacidad-publica", { oculto: !C.user.ocultoPublico }).then(d => { C.user = d.user; C.estado = "dentro"; toast(d.user.ocultoPublico ? "🙈 Alias oculto en listas públicas" : "👀 Alias visible en listas públicas"); window.vCuenta(); }).catch(e => toast("No se pudo cambiar: " + e.message));
  $("#btnAlias").onclick = () => api("POST", "/api/privacidad-publica", { alias: $("#inpAlias").value }).then(d => { C.user = d.user; C.estado = "dentro"; toast("Alias guardado: " + d.user.alias); window.vCuenta(); }).catch(e => toast("No se pudo guardar: " + e.message));
  paintOnline();
  $("#btnOut").onclick = async () => { if (await micaboConfirm("¿Cerrar sesión? Tu progreso queda guardado en tu cuenta y se borra de este dispositivo.",{titulo:"Cerrar sesión",ok:"Cerrar sesión"})) cerrarSesion(); };
  $("#btnExport").onclick = () => conReauth(() => api("GET", "/api/privacy/export")).then(d => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(d, null, 2)], { type: "application/json" }));
    a.download = "galon-mis-datos.json"; a.click();
    toast("📦 Datos exportados (art. 20 RGPD)");
  }).catch(e => toast("No se pudo exportar: " + e.message));
  $("#btnDelete").onclick = async () => {
    if (!await micaboConfirm("Esto elimina tu cuenta, tu progreso en la nube y tus datos, sin posibilidad de recuperación. ¿Continuar?",{titulo:"Eliminar cuenta",ok:"Continuar",peligro:true})) return;
    if (!await micaboConfirm("Última confirmación: ¿eliminar definitivamente tu cuenta?",{titulo:"Eliminar cuenta",ok:"Eliminar definitivamente",peligro:true})) return;
    conReauth(() => api("POST", "/api/privacy/delete")).then(() => { limpiarSesionLocal(); C.user = null; C.estado = "invitado"; marcaSesionLista(); paintChip(); toast("Cuenta eliminada. Un saludo, y hasta pronto."); setTimeout(() => location.href = "/app.html", 1200); }).catch(e => toast("No se pudo eliminar: " + e.message));
  };
  api("GET", "/api/invoices").then(d => {
    const box = $("#invBox");
    if (!d.invoices.length) { box.innerHTML = '<p class="small muted">MICABO es gratuito: no hay planes de pago ni facturas.</p>'; return; }
    box.innerHTML = d.invoices.map(f => '<div class="topic-row"><span>' + new Date(f.date).toLocaleDateString("es-ES") + " · " + esc(f.plan) + " (" + esc(f.cycle) + ")</span><b>" + (Math.round(f.amount * 100) / 100).toFixed(2).replace(".", ",") + ' €</b></div>').join("") +
      '<p class="small muted">Tarjeta terminada en ' + esc(d.invoices[0].last4 || "••••") + "</p>";
  }).catch(() => {});
};

/* --- arranque y revalidación (v419) --- */
function comprobarSesion(forzar, intento) {
  intento = intento || 0;
  if (C.comprobando && C.comprobandoPromesa) return C.comprobandoPromesa; /* una sola en vuelo: nada de bucles */
  if (!forzar && C.sesionLista && Date.now() - C.ultimaComprobacion < 60000) return Promise.resolve(C.user);
  C.comprobando = true;
  const promesa = api("GET", "/api/me").then(d => {
    C.comprobando = false; C.comprobandoPromesa = null; C.ultimaComprobacion = Date.now();
    if (d.user) {
      prepararEstadoParaCuenta(d.user, false, true);
      C.user = d.user; C.estado = "dentro";
    } else {
      const owner = store.get("stateOwner", null), pista = store.get("cabecera", null) || {};
      if ((owner && owner !== "guest") || pista.cuenta) limpiarSesionLocal();
      C.user = null; C.estado = "invitado";
    }
    marcaSesionLista(); paintChip();
    if (location.hash === "#/perfil" && C.user) abrirPerfil();
    aplicaCursoCuenta(C.user);
    if (C.user) { window.cloudSync(false); if (!C.user.cursoElegido && !store.get("cursoPreguntado_" + C.user.id, 0)) setTimeout(() => onboardingCurso(C.user, (window.AO && window.AO.stateRef) ? window.AO.stateRef().course : C.user.curso), 700); }
    beat();
    if (window.render) window.render();
    return C.user;
  }).catch(e => {
    C.comprobando = false; C.comprobandoPromesa = null;
    if (e && e.status === 401) {
      /* invitado CONFIRMADO (o sesión caducada): limpieza completa, sin reintentos */
      C.ultimaComprobacion = Date.now();
      const owner = store.get("stateOwner", null), pista = store.get("cabecera", null) || {};
      if (C.user || (owner && owner !== "guest") || pista.cuenta) limpiarSesionLocal();
      C.user = null; C.estado = "invitado";
      marcaSesionLista(); paintChip(); beat();
      if (window.render) window.render();
      return null;
    }
    /* 5xx / sin red: NO es un logout. Pista y datos se quedan; estado sin-conexion. */
    if (intento < 2) { C.comprobando = true; const espera = new Promise(r => setTimeout(() => { C.comprobando = false; C.comprobandoPromesa = null; r(comprobarSesion(true, intento + 1)); }, intento ? 2500 : 900)); C.comprobandoPromesa = espera; return espera; }
    C.ultimaComprobacion = Date.now();
    C.estado = "sin-conexion";
    marcaSesionLista(); paintChip(); beat();
    if (window.render) window.render();
    return C.user;
  });
  C.comprobandoPromesa = promesa;
  return promesa;
}
window.cloudComprobarSesion = comprobarSesion;
window.GalonCloudInit = function () { comprobarSesion(true); };
window.addEventListener("pageshow", () => comprobarSesion(false));
window.addEventListener("online", () => comprobarSesion(true));
document.addEventListener("visibilitychange", () => { if (!document.hidden) comprobarSesion(false); });
window.addEventListener("storage", e => {
  if (e.key === "galon_cabecera" || e.key === "galon_stateOwner") { paintChip(); comprobarSesion(true); }
});
paintChip(); /* avatar al instante si la pista confirma sesión; neutro si no se sabe; Entrar solo invitado */
})();
