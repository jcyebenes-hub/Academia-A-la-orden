/* MICABO — Lote 4 de seguridad: lógica pura y testeable sin red.
   No se sirve por HTTP (no está en la lista blanca de estáticos de server.js).
   Contiene: validación de esquema del volcado (bundle) al restaurar,
   decisión de reclamación de cuenta al entrar con Google, elegibilidad de
   fundador, frescura de sesión para reautenticación, tope global diario de
   IA del chat y hash/comprobación del token de partida (duelo/trivial). */
"use strict";
const crypto = require("crypto");

const CLAVES_PELIGROSAS = new Set(["__proto__", "constructor", "prototype"]);
const ID_RE = /^[A-Za-z0-9_-]{6,64}$/;
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const CURSOS = ["cabo", "cabo1", "perm"];

function esObjeto(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
function texto(v, max) {
  if (typeof v !== "string") return null;
  const s = v.replace(/[\u0000-\u001f\u007f]/g, "").trim();
  return s && s.length <= max ? s : null;
}
function numero(v, min, max) {
  return (typeof v === "number" && Number.isFinite(v) && v >= min && v <= max) ? v : null;
}

/* Copia profunda saneada de un valor JSON: fuera claves peligrosas en
   cualquier nivel, con topes de profundidad y de nodos. Nunca lanza. */
function sanearProfundo(v, profundidad, presupuesto) {
  if (v === null || typeof v === "boolean") return v;
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  if (typeof v === "string") return v.length > 20000 ? v.slice(0, 20000) : v;
  if (profundidad > 12 || presupuesto.n <= 0) return null;
  if (Array.isArray(v)) {
    const out = [];
    for (const item of v.slice(0, 10000)) {
      if (--presupuesto.n <= 0) break;
      out.push(sanearProfundo(item, profundidad + 1, presupuesto));
    }
    return out;
  }
  if (esObjeto(v)) {
    const out = {};
    for (const k of Object.keys(v)) {
      if (CLAVES_PELIGROSAS.has(k)) continue;
      if (--presupuesto.n <= 0) break;
      out[String(k).slice(0, 128)] = sanearProfundo(v[k], profundidad + 1, presupuesto);
    }
    return out;
  }
  return null; /* funciones, undefined, símbolos: fuera */
}

function validarSuscripciones(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (const s of raw.slice(0, 20)) {
    if (!esObjeto(s)) continue;
    const plan = texto(s.plan, 32);
    const starts = numero(s.starts, 0, 4102444800000);
    const ends = numero(s.ends, 0, 4102444800000);
    if (!plan || starts === null || ends === null) continue;
    out.push({
      plan,
      cycle: s.cycle === "single" ? "single" : "monthly",
      starts, ends,
      amount: numero(s.amount, 0, 100000) || 0,
      last4: texto(s.last4, 32) || ""
    });
  }
  return out;
}

/* Usuario del bundle → usuario válido (lista blanca) o null si la entrada
   no es de fiar. Los tokens de verificación/reseteo nunca se restauran. */
function validarUsuarioBundle(id, raw) {
  if (!ID_RE.test(String(id || "")) || !esObjeto(raw)) return null;
  if (raw.id !== id) return null;
  const name = texto(raw.name, 64);
  const email = typeof raw.email === "string" ? raw.email.trim().toLowerCase() : "";
  if (!name || email.length > 254 || !EMAIL_RE.test(email)) return null;
  if (typeof raw.salt !== "string" || !/^[a-f0-9]{16,64}$/.test(raw.salt)) return null;
  if (typeof raw.passHash !== "string" || !/^[a-f0-9]{64,256}$/.test(raw.passHash)) return null;
  const createdAt = numero(raw.createdAt, 1, 4102444800000);
  if (createdAt === null) return null;
  const u = {
    id,
    name,
    email,
    curso: CURSOS.includes(raw.curso) ? raw.curso : "cabo",
    cursoElegido: raw.cursoElegido === true,
    salt: raw.salt,
    passHash: raw.passHash,
    founder: raw.founder === true,
    createdAt,
    subscriptions: validarSuscripciones(raw.subscriptions),
    emailVerified: raw.emailVerified === true
  };
  if (raw.google === true) u.google = true;
  /* verificación real (enlace o Google) frente a «nacida verificada» sin
     Resend: solo se conserva si viene declarada como booleano */
  if (typeof raw.emailVerifiedReal === "boolean") u.emailVerifiedReal = raw.emailVerifiedReal;
  if (typeof raw.ocultoPublico === "boolean") u.ocultoPublico = raw.ocultoPublico; /* lote 5 opt-out */
  if (typeof raw.googleSub === "string" && /^[A-Za-z0-9_-]{1,255}$/.test(raw.googleSub)) u.googleSub = raw.googleSub;
  return u;
}

function validarPagoBundle(raw) {
  if (!esObjeto(raw)) return null;
  const id = texto(raw.id, 64);
  const uidv = typeof raw.uid === "string" && ID_RE.test(raw.uid) ? raw.uid : null;
  const email = typeof raw.email === "string" ? raw.email.trim().toLowerCase() : "";
  const plan = texto(raw.plan, 32);
  const amount = numero(raw.amount, 0, 100000);
  const created = numero(raw.created, 1, 4102444800000);
  if (!id || !uidv || !plan || amount === null || created === null) return null;
  if (email && (email.length > 254 || !EMAIL_RE.test(email))) return null;
  return {
    id, uid: uidv, email, plan,
    cycle: raw.cycle === "single" ? "single" : "monthly",
    amount,
    coupon: texto(raw.coupon, 32),
    last4: texto(raw.last4, 32) || "",
    status: texto(raw.status, 32) || "paid",
    provider: texto(raw.provider, 32) || "",
    created
  };
}

function validarSupportersBundle(raw) {
  const out = {};
  let descartados = 0;
  if (!esObjeto(raw)) return { supporters: out, descartados: raw == null ? 0 : 1 };
  for (const k of Object.keys(raw).slice(0, 10000)) {
    const email = String(k).trim().toLowerCase();
    const v = raw[k];
    if (email.length > 254 || !EMAIL_RE.test(email) || !esObjeto(v)) { descartados++; continue; }
    const d = numero(v.d, 0, 4102444800000);
    const n = v.n == null ? null : numero(v.n, 0, 100000);
    if (d === null || (v.n != null && n === null)) { descartados++; continue; }
    out[email] = { d, n };
  }
  return { supporters: out, descartados };
}

function validarProgresoBundle(id, raw) {
  if (!ID_RE.test(String(id || "")) || !esObjeto(raw)) return null;
  let json;
  try { json = JSON.stringify(raw); } catch (e) { return null; }
  if (!json || json.length > 512 * 1024) return null;
  const st = sanearProfundo(raw, 0, { n: 20000 });
  if (!esObjeto(st)) return null;
  /* misma privacidad que en POST /api/progress: la solicitud nunca viaja */
  if (esObjeto(st.tramita)) for (const k of Object.keys(st.tramita)) {
    if (esObjeto(st.tramita[k])) delete st.tramita[k].datos;
  }
  delete st.solicitud;
  delete st.asistenteSolicitud;
  st.xp = Math.max(0, Math.min(1000000, Math.floor(Number(st.xp) || 0)));
  if (st.streak != null) st.streak = Math.max(0, Math.min(3650, Math.floor(Number(st.streak) || 0)));
  return st;
}

/* Valida el bundle entero. Nunca lanza: lo inválido se salta y se cuenta.
   Devuelve solo datos ya saneados, listos para restaurar. */
function validarBundle(b) {
  const descartados = { users: 0, payments: 0, supporters: 0, progress: 0, total: 0 };
  const out = { users: {}, payments: [], supporters: {}, progress: {}, descartados };
  if (!esObjeto(b)) { descartados.total = 1; return out; }
  if (esObjeto(b.users)) {
    const emails = new Set();
    for (const id of Object.keys(b.users).slice(0, 50000)) {
      const u = validarUsuarioBundle(id, b.users[id]);
      if (!u || emails.has(u.email)) { descartados.users++; continue; }
      emails.add(u.email);
      out.users[id] = u;
    }
  } else if (b.users != null) descartados.users++;
  if (Array.isArray(b.payments)) {
    for (const p of b.payments.slice(0, 10000)) {
      const v = validarPagoBundle(p);
      if (!v) { descartados.payments++; continue; }
      out.payments.push(v);
    }
  } else if (b.payments != null) descartados.payments++;
  const sup = validarSupportersBundle(b.supporters);
  out.supporters = sup.supporters;
  descartados.supporters = sup.descartados;
  if (esObjeto(b.progress)) {
    for (const id of Object.keys(b.progress).slice(0, 20000)) {
      const st = validarProgresoBundle(id, b.progress[id]);
      if (!st) { descartados.progress++; continue; }
      out.progress[id] = st;
    }
  } else if (b.progress != null) descartados.progress++;
  descartados.total = descartados.users + descartados.payments + descartados.supporters + descartados.progress;
  return out;
}

/* ---------- Google: anti pre-hijack ----------
   claims ya verificados por server.js (firma, aud, iss, exp, email_verified).
   Decide qué hacer con la cuenta que comparte email:
   - "nueva": no existe; crearla verificada con googleSub.
   - "reclamar": existe pero su email nunca se verificó de verdad (cuenta
     correo sin verificar, o nacida «verificada» sin Resend tras el lote 4):
     puede ser un registro previo con el email de otra persona. El dueño
     que entra con Google la reclama: server.js marca verificada, invalida
     sesiones y rota la contraseña a una aleatoria desconocida.
   - "login": cuenta verificada de verdad (o heredada anterior al lote 4,
     sin marca de verificación real: no se le rompe la contraseña).
   - "rechazar": la cuenta ya está vinculada a otra cuenta de Google. */
function planGoogle(existente, claims) {
  const sub = claims && typeof claims.sub === "string" && /^[A-Za-z0-9_-]{1,255}$/.test(claims.sub) ? claims.sub : null;
  if (!existente) return { accion: "nueva", sub };
  if (existente.googleSub && sub && existente.googleSub !== sub) return { accion: "rechazar", sub };
  const sinVerificar = existente.emailVerified !== true || existente.emailVerifiedReal === false;
  if (sinVerificar && !existente.googleSub) return { accion: "reclamar", sub };
  return { accion: "login", sub };
}

/* Fundador solo para cuentas verificadas cuando hay verificación real
   pendiente (Resend activo). Sin Resend la cuenta nace verificada y se
   mantiene el comportamiento actual; el matiz queda documentado. */
function fundadorElegible(opts) {
  const o = opts || {};
  if (o.esQA) return false;
  if (!(o.founders < o.limite)) return false;
  if (o.verificacionPendiente && !o.emailVerified) return false;
  return true;
}

/* ---------- reautenticación (exportar / borrar cuenta) ---------- */
const REAUTH_MAX_MS = 10 * 60e3;
function sesionReciente(sesion, ahora, maxMs) {
  if (!sesion) return false;
  const authAt = typeof sesion.authAt === "number" ? sesion.authAt
    : (typeof sesion.created === "number" ? sesion.created : null);
  if (authAt === null) return false;
  const edad = (typeof ahora === "number" ? ahora : Date.now()) - authAt;
  return edad >= 0 && edad <= (typeof maxMs === "number" ? maxMs : REAUTH_MAX_MS);
}

/* ---------- tope global diario de IA (chat) ---------- */
function topeIaDesdeEnv(valor, defecto) {
  const n = parseInt(valor, 10);
  if (!Number.isFinite(n) || n < 0) return typeof defecto === "number" ? defecto : 200;
  return Math.min(n, 100000);
}
/* estado: {dia, n}. Reserva una llamada si queda cupo hoy. */
function reservaIa(estado, dia, maximo) {
  if (estado.dia !== dia) { estado.dia = dia; estado.n = 0; }
  if (estado.n >= maximo) return false;
  estado.n++;
  return true;
}

/* ---------- token de partida (invitados duelo/trivial) ----------
   Se emite una sola vez al crear/unir; en disco solo va su hash SHA-256. */
function nuevoTokenPartida() {
  const token = crypto.randomBytes(24).toString("hex");
  return { token, hash: hashTokenPartida(token) };
}
function hashTokenPartida(token) {
  return crypto.createHash("sha256").update(String(token || "")).digest("hex");
}
function tokenPartidaValido(token, hashGuardado) {
  if (!token || !hashGuardado) return false;
  const a = Buffer.from(hashTokenPartida(token));
  const b = Buffer.from(String(hashGuardado));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

module.exports = {
  validarBundle,
  validarUsuarioBundle,
  validarPagoBundle,
  validarSupportersBundle,
  validarProgresoBundle,
  sanearProfundo,
  planGoogle,
  fundadorElegible,
  sesionReciente,
  REAUTH_MAX_MS,
  topeIaDesdeEnv,
  reservaIa,
  nuevoTokenPartida,
  hashTokenPartida,
  tokenPartidaValido
};
