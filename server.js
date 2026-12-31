/* MICABO — Servidor de PRODUCCIÓN (Node >= 18, sin dependencias obligatorias)
   ═══════════════════════════════════════════════════════════════════════════
   · Sin planes de pago: gratis para siempre, donaciones voluntarias
     (Ko-fi/Bizum). El checkout y los webhooks de pasarela se retiraron
     en el lote 4 de seguridad; /api/checkout* responde 410.
   · Seguridad: cabeceras, rate-limit por IP, bloqueo por fuerza bruta,
     comprobación de origen en POST, cookies Secure bajo HTTPS, scrypt.
   · Cuentas: verificación de email y restablecimiento (Resend con API key;
     sin clave, el token se registra en el log del servidor).
   · RGPD operativo: exportación y eliminación de cuenta por el interesado.
   · Contenido: endpoint /health, registro de auditoría, panel interno
     (revisar.html) protegido por ADMIN_TOKEN cuando se define.
   ═══════════════════════════════════════════════════════════════════════════ */
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const zlib = require("zlib");
const SEG = require("./server-seguridad"); /* lote 4: lógica pura de seguridad */

/* ---------- configuración (.env opcional) ---------- */
const ROOT = __dirname;
(function loadEnv() {
  try {
    const txt = fs.readFileSync(path.join(ROOT, ".env"), "utf8");
    txt.split("\n").forEach(l => {
      const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(l);
      if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    });
  } catch (e) {}
})();
const ENV = {
  PORT: parseInt(process.env.PORT || "8000", 10),
  ADMIN_TOKEN: process.env.ADMIN_TOKEN || "",          // si se define, protege revisar.html y /api/admin
  RESEND_API_KEY: process.env.RESEND_API_KEY || "",
  MAIL_FROM: process.env.MAIL_FROM || "MICABO <hola@alaorden.es>",
  PUBLIC_URL: (process.env.PUBLIC_URL || "").replace(/\/$/, ""),
  FORCE_SECURE_COOKIES: process.env.FORCE_SECURE_COOKIES === "1",
  ALLOW_DEV_ORIGINS: process.env.ALLOW_DEV_ORIGINS === "1", // solo desarrollo: orígenes túnel/localhost en POST
  CONTENT_STRICT: process.env.CONTENT_STRICT === "1"        // servir solo contenido aprobado por experto
};
/* producción: Render define RENDER=true; también NODE_ENV=production o PUBLIC_URL https */
const IS_PROD = !!(process.env.RENDER || process.env.NODE_ENV === "production" || /^https:/.test(ENV.PUBLIC_URL));
const DATA = path.join(ROOT, "data");
for (const d of [DATA, path.join(DATA, "progress")]) fs.mkdirSync(d, { recursive: true });

/* ---------- utilidades ---------- */
const uid = () => crypto.randomBytes(9).toString("hex");
const now = () => Date.now();
const log = (...a) => console.log(new Date().toISOString(), ...a);
function jread(f, d) { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { return d; } }
function jsave(f, o) { const t = f + ".tmp"; fs.writeFileSync(t, JSON.stringify(o)); fs.renameSync(t, f); }
function audit(action, ip, uidv, extra) {
  fs.appendFileSync(path.join(DATA, "audit.log"), JSON.stringify({ t: now(), action, ip, uid: uidv || null, extra: extra || null }) + "\n");
}
const users = jread(path.join(DATA, "users.json"), {});
const tokens = jread(path.join(DATA, "tokens.json"), {});
let payments = jread(path.join(DATA, "payments.json"), []);
/* ---------- DUELOS 1vs1 asíncronos (mismo examen para ambos; el servidor compara) ---------- */
const duelos = jread(path.join(DATA, "duelos.json"), {});
function saveDuelos() {
  try {
    const corte = now() - 7 * 24 * 3600 * 1000; // TTL 7 días
    for (const k of Object.keys(duelos)) if (duelos[k].creado < corte) delete duelos[k];
    fs.writeFileSync(path.join(DATA, "duelos.json"), JSON.stringify(duelos));
  } catch (e) {}
}
function normName(s) { return String(s || "").trim().toLowerCase(); }
function dueloVista(d, quien, token) {
  const rol = normName(quien) === normName(d.de) ? "de" : "para";
  const rival = rol === "de" ? "para" : "de";
  const v = { id: d.id, de: d.de, para: d.para, codigo: d.codigo, azar: !!d.azar, reto: !!d.reto, retoAceptado: !!d.retoAceptado, curso: d.curso, estado: d.estado, ganador: d.ganador, creado: d.creado, ids: d.ids, rol, mi: d.res[rol] != null ? d.res[rol] : null, rival: d.res[rival] != null ? d.res[rival] : null };
  if (token) v.token = token; /* lote 4: solo al crear/unir, una única vez */
  return v;
}
function nuevoCodigo() {
  const ABC = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // sin I,L,O,0,1 (no confundibles)
  let c = "";
  do {
    c = "";
    for (let i = 0; i < 6; i++) c += ABC[crypto.randomInt(ABC.length)]; // crypto, no Math.random (M3)
  } while (Object.values(duelos).some(d => d.codigo === c && d.estado === "pendiente")
        || (typeof triviales !== "undefined" && Object.values(triviales).some(t => t.codigo === c && t.estado === "pendiente")));
  return c;
}
/* identidad de partida: con sesión manda el nombre de la cuenta, no el que
   declare el cliente (M3); sin sesión sigue valiendo el nombre de invitado */
/* alias público (Juan 30-dic): en ranking, fundadores, en línea y
   partidas se ve el alias, NUNCA el nombre completo (Google lo trae
   entero). Alias elegido por el alumno o, si no, su primer nombre. */
function aliasPublico(u) {
  const a = String((u && u.alias) || "").replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 24);
  if (a) return a;
  const n = String((u && u.name) || "").trim();
  return (n.split(/\s+/)[0] || "Recluta").slice(0, 24);
}
function aliasDeNombre(nombre) { return (String(nombre || "").trim().split(/\s+/)[0] || "Recluta").slice(0, 24); }
function jugadorNombre(u, raw) {
  if (u && u.name) return aliasPublico(u);
  return String(raw || "").trim().slice(0, 24) || "Anónimo";
}
function cursoValido(raw) { return ["cabo", "cabo1", "perm"].includes(raw) ? raw : "cabo"; }
function semanaISO() { const d = new Date(); const dia = (d.getUTCDay() + 6) % 7; d.setUTCDate(d.getUTCDate() - dia + 3); const ini = new Date(Date.UTC(d.getUTCFullYear(), 0, 4)); const sem = 1 + Math.round(((d - ini) / 86400000 - 3 + ((ini.getUTCDay() + 6) % 7)) / 7); return d.getUTCFullYear() + "-S" + String(sem).padStart(2, "0"); }
/* lote 4: token de partida para invitados. Se emite al crear/unir (una sola
   vez; reentrar con el mismo nombre NO lo reemite, o quien sepa código y
   nombre podría robar el sitio), en disco solo va su hash, y escribir el
   resultado/estado exige token o la sesión (uid) que creó/ocupó el sitio.
   Partidas anteriores al lote 4 no tienen hash: siguen por nombre hasta
   que caducan (TTL 7 días). */
function emiteTokenPartida(partida, rol) {
  const t = SEG.nuevoTokenPartida();
  partida.tokHash = partida.tokHash || {};
  partida.tokHash[rol] = t.hash;
  return t.token;
}
function partidaAutorizada(partida, rol, u, token) {
  const hash = partida.tokHash && partida.tokHash[rol];
  if (!hash) return true; /* partida heredada sin token */
  if (u && partida[rol + "Uid"] && partida[rol + "Uid"] === u.id) return true;
  return SEG.tokenPartidaValido(token, hash);
}
function idPartida(prefijo) { return prefijo + Date.now().toString(36) + crypto.randomBytes(4).toString("hex"); }
function barajarCrypto(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = crypto.randomInt(i + 1); const t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
const BANK_IDS_CACHE = {};
/* ---------- TRIVIAL DE LA TROPA (solitario o por código: misma semilla para ambos) ---------- */
const triviales = jread(path.join(DATA, "triviales.json"), {});
function saveTriviales() {
  try {
    const corte = now() - 7 * 24 * 3600 * 1000; // TTL 7 días
    for (const k of Object.keys(triviales)) if (triviales[k].creado < corte) delete triviales[k];
    fs.writeFileSync(path.join(DATA, "triviales.json"), JSON.stringify(triviales));
  } catch (e) {}
}
function trivialVista(t, quien, token) {
  const rol = normName(quien) === normName(t.de) ? "de" : "para";
  const v = { id: t.id, de: t.de, para: t.para, codigo: t.codigo, curso: t.curso, seed: t.seed, estado: t.estado, ganador: t.ganador, creado: t.creado, rol,
    de_res: t.res.de || null, para_res: t.res.para || null };
  if (token) v.token = token;
  return v;
}
function bankIdsCurso(curso) {
  if (BANK_IDS_CACHE[curso]) return BANK_IDS_CACHE[curso];
  const out = [];
  const BFILES = ["data.js", "study.js"].concat(fs.readdirSync(path.join(ROOT, "js")).filter(f => /^bank\d+\.js$/.test(f)).sort((a, b) => parseInt(a.slice(4)) - parseInt(b.slice(4))));
  for (const f of BFILES) {
    try {
      const txt = fs.readFileSync(path.join(ROOT, "js", f), "utf8");
      for (const m of txt.matchAll(/\{[^{}]*\}/g)) {
        const o = m[0];
        const c = (o.match(/[{,]\s*c\s*:\s*"([^"]+)"/) || o.match(/"c"\s*:\s*"([^"]+)"/) || [])[1];
        const id = (o.match(/[{,]\s*id\s*:\s*"([a-z0-9]+)"/) || o.match(/"id"\s*:\s*"([a-z0-9]+)"/) || [])[1];
        if (c === curso && id) out.push(id);
      }
    } catch (e) {}
  }
  BANK_IDS_CACHE[curso] = [...new Set(out)];
  return BANK_IDS_CACHE[curso];
}
const saveUsers = () => jsave(path.join(DATA, "users.json"), users);
const saveTokens = () => jsave(path.join(DATA, "tokens.json"), tokens);
const savePayments = () => jsave(path.join(DATA, "payments.json"), payments);

/* Sin planes de pago (orden del dueño, 21-dic-2026): MICABO es gratis para
   siempre y se sostiene con donaciones voluntarias. Lote 4: retirado el
   checkout muerto (página, webhooks de pasarela y funciones sin llamador);
   /api/checkout* queda respondiendo 410 para clientes antiguos y activeSub
   solo lee suscripciones históricas si las hubiera. */
const FOUNDER_LIMIT = 100;

/* ---------- contraseñas, sesiones, seguridad ---------- */
function hashPass(p, salt) { return crypto.scryptSync(p, salt, 64).toString("hex"); }
function safeEq(a, b) { const A = Buffer.from(String(a)), B = Buffer.from(String(b)); return A.length === B.length && crypto.timingSafeEqual(A, B); }
/* apoyos (Ko-fi): emails que han invitado a un café — solo para no molestar
     con el aviso y dar las gracias; NUNCA da ventajas (modelo sin contraprestación) */
let SUPPORTERS = new Set(Object.keys(jread(path.join(DATA, "supporters.json"), {})));
function isSupporter(email) { return !!(email && SUPPORTERS.has(String(email).trim().toLowerCase())); }
function makeToken() { return crypto.randomBytes(24).toString("hex"); }
/* lote 5 sesiones: en disco solo el HASH del token (robar tokens.json ya no
   da sesiones); rotación del token cada 24 h de uso, caducidad absoluta
   30 días e inactividad 14 días. authAt NO se refresca al rotar: la
   reautenticación de exportar/borrar sigue exigiendo login reciente. */
const SESION_ABS_MS = 30 * 864e5, SESION_IDLE_MS = 14 * 864e5, SESION_ROTAR_MS = 24 * 3600e3;
const hashSesion = tok => crypto.createHash("sha256").update("micabo-sesion-v1." + tok).digest("hex");
function mataFamiliaSesion(s) {
  /* v420: la rotación crea familia (fam heredada); logout/login mata TODA
     la familia, no solo el token presentado (gracia de 60 s incluida). */
  if (!s) return;
  const fam = s.sesion && s.sesion.fam;
  Object.keys(tokens).forEach(k => {
    if (k === s.clave || (fam && tokens[k].fam === fam)) delete tokens[k];
  });
}
function nuevaSesion(uidv, req) {
  /* anti-fijación: si el navegador traía una sesión, muere su familia al autenticarse */
  if (req) { const prev = sesionFromReq(req); if (prev) mataFamiliaSesion(prev); }
  const tok = makeToken();
  tokens[hashSesion(tok)] = { uid: uidv, fam: makeToken(), created: now(), authAt: now(), issuedAt: now(), lastSeen: now() };
  const mias = Object.keys(tokens).filter(k => tokens[k].uid === uidv).sort((a, b) => tokens[a].created - tokens[b].created);
  while (mias.length > 10) delete tokens[mias.shift()];
  saveTokens();
  return tok;
}
function sesionFromReq(req) {
  const m = /(?:^|;\s*)galon_token=([a-f0-9]+)/.exec(req.headers.cookie || "");
  if (!m) return null;
  let clave = hashSesion(m[1]), t = tokens[clave];
  if (!t && tokens[m[1]]) { clave = m[1]; t = tokens[clave]; } /* legado pre-lote5: clave en claro, se rota al primer uso */
  if (!t) return null;
  const tNow = now();
  if (t.graceUntil && tNow > t.graceUntil) { delete tokens[clave]; saveTokens(); return null; }
  if (tNow - t.created > SESION_ABS_MS || tNow - (t.lastSeen || t.created) > SESION_IDLE_MS) {
    delete tokens[clave]; saveTokens(); return null;
  }
  const u = users[t.uid];
  if (!u) return null;
  if (tNow - (t.lastSeen || 0) > 3600e3) { t.lastSeen = tNow; saveTokens(); }
  return { user: u, sesion: t, tok: m[1], clave, rotar: !t.graceUntil && (clave === m[1] || tNow - (t.issuedAt || t.created) > SESION_ROTAR_MS) };
}
function rotarSesionSiToca(req, res) {
  const s = sesionFromReq(req);
  if (!s || !s.rotar) return;
  const tok = makeToken();
  const fam = s.sesion.fam || makeToken(); /* legado sin fam: nace familia al rotar */
  tokens[hashSesion(tok)] = Object.assign({}, s.sesion, { fam, issuedAt: now(), lastSeen: now() });
  delete tokens[hashSesion(tok)].graceUntil;
  /* gracia de 60 s para peticiones paralelas ya en vuelo con la cookie
     anterior (móvil: sync+latido+me a la vez); después muere */
  if (s.clave !== hashSesion(s.tok)) delete tokens[s.clave]; /* legado en claro: fuera ya */
  tokens[hashSesion(s.tok)] = Object.assign({}, s.sesion, { fam, graceUntil: now() + 60e3 });
  saveTokens();
  setCookie(req, res, tok);
}
function userFromReq(req) {
  const s = sesionFromReq(req);
  return s ? s.user : null;
}
/* exportar/borrar cuenta exige autenticación de hace <10 min (lote 4) */
function exigeReauth(req, res) {
  const s = sesionFromReq(req);
  if (s && SEG.sesionReciente(s.sesion, now())) return true;
  send(res, 403, { error: "Por seguridad, vuelve a iniciar sesión para continuar", code: "reauth_required" });
  return false;
}
/* cuentas de prueba/QA (Alumnos de prueba, PruebaPersistencia…): fuera de
   fundadores, ranking, presencia y toda lista pública (regla de Juan:
   nada de pruebas a la vista). Se detectan por correo O por nombre. */
function esQA(email, name) {
  const e = String(email || "").toLowerCase();
  if (/^academiamicabo\+prueba-[a-z0-9-]+@hotmail\.com$/.test(e)) return true;
  const local = e.split("@")[0].replace(/[^a-z0-9]/g, "");
  if (/(prueba|persistencia)/.test(local) || /^(test|qa)\d*$/.test(local)) return true;
  const n = String(name || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const nSin = n.replace(/[^a-z0-9]/g, "");
  return /(prueba|persistencia)/.test(nSin) || /(^|[^a-z])(test|qa)([^a-z]|$)/.test(n);
}
function publicUser(u) {
  return { id: u.id, name: u.name, email: u.email, curso: ["cabo", "cabo1", "perm"].includes(u.curso) ? u.curso : "cabo", cursoElegido: !!u.cursoElegido, plan: "free", planLabel: "RECLUTA · gratis", planEnds: null, founder: !!u.founder && !esQA(u.email, u.name), ocultoPublico: !!u.ocultoPublico, alias: aliasPublico(u), supporter: isSupporter(u.email), emailVerified: !!u.emailVerified, createdAt: u.createdAt };
}
function activeSub(u) {
  if (!u.subscriptions || !u.subscriptions.length) return null;
  const s = u.subscriptions[u.subscriptions.length - 1];
  return s && s.ends > now() ? s : null;
}
function isHttps(req) { return ENV.FORCE_SECURE_COOKIES || IS_PROD || (IS_PROD && (req.headers["x-forwarded-proto"] || "").includes("https")); }
/* IP del cliente: en producción (Render) el proxy añade la IP real al FINAL de
   x-forwarded-for; el primer valor lo puede falsificar el cliente. Fuera de
   producción se ignora la cabecera y se usa la conexión directa. */
function clientIp(req) {
  if (IS_PROD) {
    const xff = String(req.headers["x-forwarded-for"] || "").split(",").map(x => x.trim()).filter(Boolean);
    if (xff.length) return xff[xff.length - 1];
  }
  return req.socket.remoteAddress || "?";
}

/* rate-limit en memoria: { ip: { n, reset } } */
const RL = new Map();
function rateLimit(req, bucket, max, windowMs) {
  const ip = clientIp(req);
  const key = bucket + "|" + ip;
  const e = RL.get(key);
  const t = now();
  if (!e || e.reset < t) { RL.set(key, { n: 1, reset: t + windowMs }); return true; }
  e.n++;
  return e.n <= max;
}

/* ---------- vigilancia de errores fase 2 (v399, Ciberseguridad) ----------
   Contador agregado SOLO en memoria del servidor: tipo de lista cerrada +
   ruta normalizada (sin query ni ids) + hora. Sin IP (la IP solo vive en el
   rate-limit en memoria, nunca se guarda aquí), sin UA, sin sesión/usuario,
   sin mensajes crudos. Retención máx. 7 días; lectura solo tras admin
   (GET /api/admin/errores). Aviso en log al superar 20/h del mismo tipo. */
const ERRORES_TIPOS = new Set(["servidor_500", "cliente_js", "cliente_promesa", "cliente_recurso"]);
const ERRORES = new Map(); /* "tipo|ruta|horaEpoch" -> n */
const ERRORES_PRIMERA = {}; /* tipo -> ts primera vez desde arranque */
function rutaNormalizada(r) {
  let x = String(r || "/").split("?")[0].split("#")[0].toLowerCase();
  if (!x.startsWith("/")) x = "/" + x;
  x = x.split("/").map(seg => (/^[0-9]+$/.test(seg) || /^[a-f0-9]{8,}$/.test(seg) || seg.length > 40) ? ":id" : seg.replace(/[^a-z0-9._-]/g, "")).join("/");
  x = x.replace(/\/{2,}/g, "/").slice(0, 80) || "/";
  return x;
}
function cuentaError(tipo, ruta) {
  if (!ERRORES_TIPOS.has(tipo)) return false;
  const t = now(), hora = Math.floor(t / 3600e3);
  const corte = hora - 7 * 24;
  for (const k of ERRORES.keys()) if (Number(k.split("|")[2]) < corte) ERRORES.delete(k);
  const key = tipo + "|" + rutaNormalizada(ruta) + "|" + hora;
  const n = (ERRORES.get(key) || 0) + 1;
  ERRORES.set(key, n);
  if (!ERRORES_PRIMERA[tipo]) { ERRORES_PRIMERA[tipo] = t; log("vigilancia_error_tipo_nuevo", tipo, rutaNormalizada(ruta)); }
  if (n === 21) log("⚠️ vigilancia_error_umbral", tipo, rutaNormalizada(ruta), ">20/h");
  return true;
}
function erroresResumen() {
  const t = now(), hora = Math.floor(t / 3600e3), corte = hora - 7 * 24;
  const filas = [], porTipoHora = {};
  for (const [k, n] of ERRORES) {
    const [tipo, ruta, h] = k.split("|");
    if (Number(h) < corte) continue;
    filas.push({ tipo, ruta, hora: new Date(Number(h) * 3600e3).toISOString(), n });
    const kh = tipo + "|" + h; porTipoHora[kh] = (porTipoHora[kh] || 0) + n;
  }
  filas.sort((a, b) => b.hora.localeCompare(a.hora) || b.n - a.n);
  const alertas = Object.entries(porTipoHora).filter(([, n]) => n > 20).map(([k, n]) => ({ tipo: k.split("|")[0], hora: new Date(Number(k.split("|")[1]) * 3600e3).toISOString(), n, umbral: ">20/h" }));
  return { retencionDias: 7, desdeArranque: true, primeraVez: ERRORES_PRIMERA, alertas, filas: filas.slice(0, 200) };
}
/* ---------- persistencia duradera para Render (disco efímero) ----------
   En el plan gratis de Render los ficheros se reinician en cada despliegue.
   Si defines GITHUB_TOKEN y GITHUB_REPO (repo PRIVADO), el servidor mantiene
   un volcado de data/ en el repo (data/bundle.json):
     · al arrancar restaura lo que falte (nunca pisa datos locales vivos)
     · cada 10 min sube el volcado, y también al recibir SIGTERM
   Sin esas variables, todo funciona igual con ficheros locales. */
const GH = { tok: process.env.GITHUB_TOKEN || "", repo: process.env.GITHUB_REPO || "", br: process.env.GITHUB_BRANCH || "main" };
/* v297: el volcado contiene datos personales; jamás al repo público de la web */
const GH_REPO_PUBLICO = "jcyebenes-hub/academia-a-la-orden";
function ghRepoEsPublico() {
  return String(GH.repo).trim().toLowerCase().replace(/\.git$/, "").replace(/^https?:\/\/github\.com\//, "") === GH_REPO_PUBLICO;
}
const GH_OK = !!(GH.tok && GH.repo) && !ghRepoEsPublico();
let GH_ULTIMO = null; // {ok, ts, detalle} del último volcado, para el panel admin
function persistenciaEstado() {
  if (GH.tok && GH.repo && ghRepoEsPublico()) return "desactivada-repo-publico";
  if (GH_OK) return "activa";
  return "sin-configurar";
}
const GH_PATH = "data/bundle.json";
function ghHeaders() { return { Authorization: "Bearer " + GH.tok, Accept: "application/vnd.github+json", "User-Agent": "galon-server" }; }
/* lote 5: cifrado del bundle en reposo (opcional, clave de Juan en Render).
   Sin BUNDLE_KEY se sube en claro como hasta ahora y se avisa en log.
   Con BUNDLE_KEY (32 bytes en base64 o hex): sobre AES-256-GCM; la
   restauración acepta claro legado y cifrado. Si el bundle remoto está
   cifrado y la clave falta o no descifra, NO se sube nada encima (no se
   destruye la única copia) y el panel/log lo señala. Perder la clave =
   perder el backup: copia fuera de Render obligatoria. */
let GH_BUNDLE_BLOQUEADO = false;
function bundleClave() {
  const raw = String(process.env.BUNDLE_KEY || "").trim();
  if (!raw) return null;
  const buf = /^[0-9a-fA-F]{64}$/.test(raw) ? Buffer.from(raw, "hex") : Buffer.from(raw, "base64");
  return buf.length === 32 ? buf : "invalida";
}
function bundleCifrar(texto) {
  const clave = bundleClave();
  if (!clave) return texto;
  if (clave === "invalida") throw new Error("BUNDLE_KEY no son 32 bytes (base64 o hex)");
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv("aes-256-gcm", clave, iv);
  const datos = Buffer.concat([c.update(texto, "utf8"), c.final()]);
  return JSON.stringify({ micaboBundle: 1, alg: "aes-256-gcm", iv: iv.toString("base64"), tag: c.getAuthTag().toString("base64"), datos: datos.toString("base64") });
}
function bundleDescifrar(obj) {
  if (!obj || obj.micaboBundle !== 1) return obj; /* claro legado */
  const clave = bundleClave();
  if (!clave || clave === "invalida") throw new Error("bundle cifrado sin BUNDLE_KEY válida");
  const d = crypto.createDecipheriv("aes-256-gcm", clave, Buffer.from(obj.iv, "base64"));
  d.setAuthTag(Buffer.from(obj.tag, "base64"));
  return JSON.parse(Buffer.concat([d.update(Buffer.from(obj.datos, "base64")), d.final()]).toString("utf8"));
}
function ghBundle() {
  const progress = {};
  try { for (const f of fs.readdirSync(path.join(DATA, "progress"))) if (f.endsWith(".json")) progress[f.replace(/\.json$/, "")] = jread(path.join(DATA, "progress", f), null); } catch (e) {}
  /* sin tokens de sesión ni de verificación/reseteo en el volcado: tras una
     restauración todo el mundo vuelve a iniciar sesión (sesiones vacías) */
  const usersSeguros = {};
  for (const k of Object.keys(users)) { const c = Object.assign({}, users[k]); delete c.verifyToken; delete c.verifyUntil; delete c.resetToken; delete c.resetUntil; usersSeguros[k] = c; }
  return JSON.stringify({ savedAt: now(), users: usersSeguros, payments, supporters: jread(path.join(DATA, "supporters.json"), {}), progress });
}
async function ghGetBundle() {
  try {
    const r = await fetch("https://api.github.com/repos/" + GH.repo + "/contents/" + GH_PATH + "?ref=" + GH.br, { headers: ghHeaders(), signal: AbortSignal.timeout(15000) });
    if (!r.ok) return null;
    const j = await r.json();
    return bundleDescifrar(JSON.parse(Buffer.from(j.content, "base64").toString("utf8")));
  } catch (e) {
    if (/bundle cifrado|BUNDLE_KEY|Unsupported state|unable to authenticate/i.test(e.message)) {
      GH_BUNDLE_BLOQUEADO = true;
      log("⚠️ bundle remoto cifrado y no descifrable con la clave actual: NO se subirá nada encima. Revisa BUNDLE_KEY en Render.");
    }
    return null;
  }
}
function ghRestore(b) {
  if (!b || typeof b !== "object") return 0;
  let n = 0;
  try {
    /* lote 4: esquema validado con lista blanca antes de tocar disco;
       la entrada inválida se salta y se cuenta, nunca tumba el arranque */
    const v = SEG.validarBundle(b);
    if (v.descartados.total) log("♻️ volcado: entradas descartadas por esquema:", JSON.stringify(v.descartados));
    if (Object.keys(v.users).length && !Object.keys(users).length) { Object.assign(users, v.users); saveUsers(); n += Object.keys(v.users).length; }
    /* b.tokens y b.checkouts se ignoran a propósito (volcados antiguos):
       las sesiones no se restauran y el checkout ya no existe */
    if (v.payments.length && !payments.length) { payments.push(...v.payments); savePayments(); }
    if (Object.keys(v.supporters).length) { jsave(path.join(DATA, "supporters.json"), v.supporters); SUPPORTERS = new Set(Object.keys(v.supporters)); }
    for (const k of Object.keys(v.progress)) {
      const f = path.join(DATA, "progress", k + ".json"); /* k ya validado: nada de rutas */
      if (!fs.existsSync(f)) { jsave(f, v.progress[k]); n++; }
    }
    if (n) log("♻️ datos restaurados del volcado:", n, "piezas");
  } catch (e) { log("restauración de datos:", e.message); }
  return n;
}
let GH_PUSHING = false, GH_HASH = "";
async function ghPush() {
  if (!GH_OK || GH_PUSHING || GH_BUNDLE_BLOQUEADO) return;
  let bundle;
  try { bundle = bundleCifrar(ghBundle()); }
  catch (e) { log("⚠️ no se sube el bundle:", e.message); return; }
  const hash = crypto.createHash("sha256").update(bundle).digest("hex");
  if (hash === GH_HASH) return; /* sin cambios: no gastar llamadas ni commits */
  GH_PUSHING = true;
  try {
    const cur = await fetch("https://api.github.com/repos/" + GH.repo + "/contents/" + GH_PATH + "?ref=" + GH.br, { headers: ghHeaders(), signal: AbortSignal.timeout(15000) });
    const sha = cur.ok ? (await cur.json()).sha : undefined;
    const r = await fetch("https://api.github.com/repos/" + GH.repo + "/contents/" + GH_PATH, {
      method: "PUT", signal: AbortSignal.timeout(20000), headers: Object.assign(ghHeaders(), { "Content-Type": "application/json" }),
      body: JSON.stringify({ message: "volcado automático de datos MICABO", content: Buffer.from(bundle).toString("base64"), branch: GH.br, sha: sha })
    });
    GH_ULTIMO = { ok: r.ok, ts: now(), detalle: r.ok ? "subido" : "HTTP " + r.status };
    if (r.ok) log("☁️ volcado de datos subido al repo"); else log("volcado de datos KO:", r.status);
  } catch (e) { GH_ULTIMO = { ok: false, ts: now(), detalle: e.message }; log("volcado de datos:", e.message); }
  finally { GH_PUSHING = false; if (GH_ULTIMO && GH_ULTIMO.ok) GH_HASH = hash; }
}
(async () => {
  if (GH.tok && GH.repo && ghRepoEsPublico()) return log("⚠️ persistencia DESACTIVADA: GITHUB_REPO apunta al repo público; el volcado de datos exige un repo privado");
  if (!GH_OK) return log("persistencia: ficheros locales (en Render: GITHUB_TOKEN + GITHUB_REPO privado)");
  if (!bundleClave()) log("⚠️ bundle de persistencia EN CLARO en el repo privado (define BUNDLE_KEY en Render para cifrarlo; ver LOTE5)");
  ghRestore(await ghGetBundle());
  setTimeout(ghPush, 5000);
  setInterval(ghPush, 2 * 60e3); /* cada 2 min: en Render free el disco es efímero */
  process.on("SIGTERM", () => { ghPush().finally(() => process.exit(0)); setTimeout(() => process.exit(0), 4000); });
  log("persistencia GitHub activa →", GH.repo);
})();

/* bloqueo de fuerza bruta por email */
const LOCK = new Map();
setInterval(() => { const t = now(); for (const [k, v] of RL) if (v.reset < t) RL.delete(k); for (const [k, v] of LOCK) if (!v.until || v.until < t) LOCK.delete(k); if (typeof chatLimit !== "undefined") { const dia = Math.floor(t / 86400e3); for (const [k, v] of chatLimit) if (v.d !== dia) chatLimit.delete(k); } }, 10 * 60e3).unref();
function locked(email) { const e = LOCK.get(email); return e && e.until > now() ? e : null; }
function registerFail(email) {
  const e = LOCK.get(email) || { n: 0, until: 0 };
  e.n++;
  if (e.n >= 5) { e.until = now() + 15 * 60e3; e.n = 0; }
  LOCK.set(email, e);
}

/* ---------- email real (Resend) o log ---------- */
async function sendMail(to, subject, text) {
  if (ENV.RESEND_API_KEY) {
    try {
      const r = await fetch("https://api.resend.com/emails", { signal: AbortSignal.timeout(10000),
        method: "POST",
        headers: { Authorization: "Bearer " + ENV.RESEND_API_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ from: ENV.MAIL_FROM, to, subject, text })
      });
      if (!r.ok) throw new Error("Resend " + r.status);
      return true;
    } catch (e) { log("MAIL ERROR", e.message); }
  }
  /* nunca registrar destinatario ni texto: pueden llevar enlaces con token */
  log("[MAIL:sin-clave] correo NO enviado (falta RESEND_API_KEY) · asunto:", subject);
  return false;
}

/* ---------- respuestas ---------- */
function send(res, code, obj, headers) {
  const base = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
  if (IS_PROD) base["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains";
  res.writeHead(code, Object.assign(base, headers || {}));
  res.end(typeof obj === "string" ? obj : JSON.stringify(obj));
}
const bad = (res, msg) => send(res, 400, { error: msg });
/* ---------- presencia real: latidos de los últimos 2 minutos ---------- */
const PRESENCE = new Map(); // clave → { name, ts }
setInterval(() => { const t = Date.now(); for (const [k, v] of PRESENCE) if (t - v.ts > 120000) PRESENCE.delete(k); }, 60000).unref();
function presenceSnapshot() {
  const t = now(), users = [], detalle = []; let anon = 0;
  for (const v of PRESENCE.values()) {
    if (t - v.ts > 120000) continue;
    if (v.name && !esQA("", v.name)) { users.push(v.name); detalle.push({ name: v.name, curso: v.curso || null }); }
    else if (!v.name) anon++; /* QA invisible en público (ni cuenta como anónimo con nombre) */
  }
  return { total: users.length + anon, users: users.slice(0, 20), detalle: detalle.slice(0, 20), anon };
}
function setCookie(req, res, tok) {
  const parts = ["galon_token=" + tok, "Path=/", "HttpOnly", "SameSite=Lax", "Max-Age=" + 30 * 86400];
  if (isHttps(req)) parts.push("Secure");
  res.setHeader("Set-Cookie", parts.join("; "));
}
/* CSRF práctico: POST /api exige mismo origen si el navegador envía Origin */
function sameOrigin(req) {
  const o = req.headers.origin;
  if (!o) return true; // clientes no-navegador (curl/app móvil)
  try {
    const host = new URL(o).host;
    const h = req.headers.host;
    const xf = IS_PROD ? String(req.headers["x-forwarded-host"] || "").split(",").map(x => x.trim()).filter(Boolean).pop() : "";
    if (host === h || (xf && host === xf)) return true;
    /* orígenes de desarrollo solo fuera de producción o con ALLOW_DEV_ORIGINS=1 */
    if (!IS_PROD || ENV.ALLOW_DEV_ORIGINS) {
      const hn = new URL(o).hostname;
      return hn === "localhost" || hn === "127.0.0.1" || /\.e2b\.app$/.test(hn) || /\.trycloudflare\.com$/.test(hn);
    }
    return false;
  } catch (e) { return false; }
}
/* ---------- panel interno: sesión admin por cookie/cabecera (sin token en URL) ---------- */
function adminCookieValue() {
  const exp = String(now() + 12 * 3600e3);
  return exp + "." + crypto.createHmac("sha256", ENV.ADMIN_TOKEN).update("micabo-admin-v1." + exp).digest("hex");
}
function adminOk(req) {
  if (!ENV.ADMIN_TOKEN) return false;
  const h = req.headers["x-admin-token"];
  if (h && safeEq(h, ENV.ADMIN_TOKEN)) return true;
  const m = /(?:^|;\s*)galon_admin=([0-9]+)\.([a-f0-9]+)/.exec(req.headers.cookie || "");
  if (!m || Number(m[1]) < now()) return false;
  return safeEq(m[2], crypto.createHmac("sha256", ENV.ADMIN_TOKEN).update("micabo-admin-v1." + m[1]).digest("hex"));
}
function setAdminCookie(req, res) {
  const parts = ["galon_admin=" + adminCookieValue(), "Path=/", "HttpOnly", "SameSite=Strict", "Max-Age=" + 12 * 3600];
  if (isHttps(req)) parts.push("Secure");
  res.setHeader("Set-Cookie", parts.join("; "));
}

/* ---------- Sargento MICABO (chat de ayuda con IA) ----------
   Corpus: TODAS las preguntas del banco con su justificación (búsqueda local).
   Si hay GEMINI_API_KEY, las respuestas las redacta la IA SOLO con ese material (RAG).
   Sin clave, el chat sigue funcionando en modo local (FAQ + búsqueda en el banco). */
/* lote 5: corpus desde corpus-chat.json generado en build por
   tools/generar-corpus.js con parser de literales. El servidor ya NO
   ejecuta bank*.js (new Function retirado): un banco malicioso en un PR
   es solo texto que el check rechaza, nunca código en Render. Si el JSON
   falta o está corrupto, el chat degrada a FAQ sin tumbar el arranque. */
const CHAT_CORPUS = (function () {
  try {
    const d = JSON.parse(fs.readFileSync(path.join(ROOT, "corpus-chat.json"), "utf8"));
    const arr = Array.isArray(d) ? d : d.preguntas;
    const out = (Array.isArray(arr) ? arr : []).filter(q => q && q.id && q.q)
      .map(q => ({ id: q.id, t: q.t || "", q: String(q.q), a: String(q.a || ""), x: String(q.x || "") }));
    log("chat_corpus", out.length, "preguntas (JSON, sin ejecutar bancos)");
    return out;
  } catch (e) { log("chat_corpus_err", e.message, "· ejecuta node tools/generar-corpus.js"); return []; }
})();
const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9ñ ]/g, " ");
/* lote 4: corpus pre-normalizado una sola vez al arrancar (antes se
   re-normalizaba cada pregunta en cada petición del chat) */
for (const q of CHAT_CORPUS) { q.hq = norm(q.q); q.hx = norm(q.x + " " + q.t + " " + q.a); }
const STOPW = new Set("como cual cuales cuando donde cuanto cuantos que quien para pero desde sobre entre segun mas menos tambien entonces porque con por del las los una unos unas este esta eso eso sontiene tiene pueden puede deben decirme explicar explicame dime saber sabes hola buenos dias tardes noche gracias graciaspor todo todos todas".split(" "));
function chatBusca(msg, n) {
  /* 1) por id: «explícame la rt070», «pregunta rt 82»… */
  const mid = /\brt\s?0?(\d{1,3})\b/.exec(norm(msg));
  if (mid) {
    const id = "rt" + String(parseInt(mid[1], 10)).padStart(3, "0");
    const hit = CHAT_CORPUS.find(q => q.id === id);
    if (hit) return [{ id: hit.id, t: hit.t, q: hit.q, a: hit.a, x: hit.x }];
  }
  /* 2) por palabras completas (evita «gano» ⊂ «órgano») */
  const toks = [...new Set(norm(msg).split(/\s+/).filter(t => t.length > 3 && !STOPW.has(t)))];
  if (!toks.length) return [];
  const scored = CHAT_CORPUS.map(q => {
    const hq = q.hq || norm(q.q), hx = q.hx || norm(q.x + " " + q.t + " " + q.a);
    let sc = 0, hits = 0;
    for (const t of toks) {
      const re = new RegExp("\\b" + t + "\\b");
      if (re.test(hq)) { sc += 3; hits++; } else if (re.test(hx)) { sc += 1; hits++; }
    }
    return { q, sc, hits };
  }).filter(r => (r.hits >= 2 && r.sc >= 4) || (r.hits === 1 && r.sc >= 3)).sort((a, b) => b.sc - a.sc || b.hits - a.hits).slice(0, n || 3);
  return scored.map(r => ({ id: r.q.id, t: r.q.t, q: r.q.q, a: r.q.a, x: r.q.x }));
}
const chatLimit = new Map(); /* ip → {día, nº} · 25/día */
/* lote 4: tope GLOBAL diario de llamadas a Gemini (todas las IP), por
   variable de entorno; al agotarse el chat degrada a modo local sin error.
   CHAT_IA_MAX_DIA=0 desactiva la IA. Defecto prudente: 200/día. */
const CHAT_IA_MAX_DIA = SEG.topeIaDesdeEnv(process.env.CHAT_IA_MAX_DIA, 200);
const chatIaGlobal = { dia: -1, n: 0 };
/* v370: el botón de convocatoria lleva al curso DE LA RESPUESTA, no al
   seleccionado en la app (la ruta acepta curso sin cambiar «mi curso») */
const convAccion = (curso) => {
  const c = ["cabo","cabo1","perm"].includes(curso) ? curso : "cabo";
  const nom = c === "cabo1" ? "Cabo 1º" : c === "perm" ? "Permanencia" : "Cabo";
  return { l: "📅 Ver convocatoria " + nom, c: { type: "nav", to: "#/convocatoria/" + c } };
};
const chatFAQ = {
  contacto: () => {
    const wa = (process.env.WHATSAPP_NUMBER || "").replace(/[^0-9]/g, "");
    if (wa) return { text: "Claro, aquí el equipo de verdad 🎖️ Escríbenos por WhatsApp y te contestamos personalmente: https://wa.me/" + wa + " (dinos qué curso estudias y tu duda concreta, así llegamos antes al grano).", fuentes: [] };
    return { text: "El WhatsApp del proyecto se está rematando (muy pronto 📶). De momento: pregúntame lo que quieras del temario o del examen, que para eso tengo las 1.900+ preguntas auditadas delante, o escribe al equipo humano: ✉️ academiamicabo@hotmail.com.", fuentes: [] };
  },
  dinero: () => ({ text: "MICABO es gratis para siempre: tests, temarios, simulacros y este chat, sin ventajas por apoyar. Si quieres echar una mano, en «Apoya» tienes el Bizum del proyecto y el medidor honesto de costes (~40 €/año). Cuando el proyecto cubra su mantenimiento y tenga excedente, una parte se donará a apoyar a niños hospitalizados sin recursos, publicando el justificante; no recaudamos dinero para ese fin. Para estudiar y aprobar no hace falta pagar NADA.", fuentes: [], acciones: [{ l: "☕ Apoya al proyecto", c: { type: "nav", to: "#/apoya" } }] }),
  temario: (curso) => {
    const como = "\n\n📥 CÓMO ENTRAR: en la app, menú → 📖 Temario (por bloques: leer, dossier imprimible y test de cada bloque) o → 📚 Biblioteca (los temarios oficiales en PDF para leer y descargar).";
    if (curso === "cabo") return { text: "El temario oficial de ascenso a Cabo (nov-2025) son 2 capítulos:\n\n• CAP. 1 · Formación General Militar (~40% del examen)\nReales Ordenanzas · Régimen Disciplinario (LO 8/2014) · Código Penal Militar (LO 14/2015) · Derechos y deberes (LO 9/2011) · Carrera militar (L 39/2007) · Organización del ET · Liderazgo · Régimen Interior · Seguridad en las FAS (RD 194/2010) · Formación Cívica y Humana.\n\n• CAP. 2 · Instrucción Táctica y Técnica (~60%)\nInstrucción del combatiente (pelotón y escuadra) · Topografía · Transmisiones · Armamento · Tiro · NBQ · Primeros auxilios · Orden Cerrado · Escuadra y equipo.\n\n📥 CÓMO ENTRAR: menú → 📖 Temario (por bloques: leer, dossier imprimible y test de cada bloque) o → 📚 Biblioteca (temarios oficiales en PDF). Y truco: pídeme aquí mismo «lanza un test de topografía» y te lo arranco.", fuentes: [], acciones: [{ l: "📖 Abrir el temario", c: { type: "nav", to: "#/temario" } }, { l: "📚 Biblioteca", c: { type: "nav", to: "#/biblio" } }, { l: "⚡ Test rápido", c: { type: "test", topic: null } }] };
    if (curso === "cabo1") return { text: "El curso de actualización para ascenso a Cabo 1º (convocatoria I/26 · BOD nº 62) tiene 4 fases:\n\n1 · FASE DE OPOSICIÓN — examen de 50 preguntas: 35 de Formación Militar (Reales Ordenanzas RD 96/2009 · LO 9/2011 · LO 8/2014 · LO 14/2015 · organización del ET · seguridad RD 194/2010 y RI OM 50/2011 · liderazgo) + 15 de Formación Sociocultural (Constitución, organización del Estado, cultura general). Corrección NO = (0,2 × aciertos) − (0,05 × errores).\n\n2 · FASE A DISTANCIA (en la I/26: 31-ago → 11-sep, examen el 14-sep): Inglés ME7-029 · Geografía e Historia ME7-030 · Formación Común.\n\n3 · FASE PRESENCIAL EN ACADEMIA (en la I/26: 14-sep → 9-oct): Módulo 1 Formación Común (UF1 seguridad · UF2 técnico-administrativo · UF3 técnicas de mando · UF4 igualdad y acoso) · Módulo 2 Formación específica (orgánica de unidades, croquis, armas de tiro, contracarro, reconocimiento, vehículos, logística) · Módulo 3 Instrucción y adiestramiento (Orden Cerrado y Educación física a APTO/NO APTO · Instrucción Táctica de 0 a 10, necesita ≥ 5).\n\n4 · TÉCNICAS DE APOYO: informática.\n\nEl temario oficial de la fase de oposición está en Rincón de Tropa; el ME7-029 lo tienes en la Biblioteca de la app." + como, fuentes: [], acciones: [{ l: "📖 Temario Cabo 1º", c: { type: "nav", to: "#/temario" } }, { l: "📚 Biblioteca (ME7-029)", c: { type: "nav", to: "#/biblio" } }] };
    if (curso === "perm") return { text: "El temario de acceso a permanente es el Anexo III de la Orden DEF/1341/2017 (la convocatoria 2026 lo confirma literalmente): 3 bloques, 21 temas.\n\n• BLOQUE I · ORGANIZACIÓN (6 temas): Constitución · Defensa Nacional (LO 5/2005) · Régimen Jurídico del Sector Público (L 40/2015) · Ministerio de Defensa (RD 998/2017) · Organización básica de las FAS (RD 872/2014 + ORDEN DEF/166/2015) · Organización de los ejércitos (EMAD, ET, Armada, EAyE).\n\n• BLOQUE II · JURÍDICO-SOCIAL (8 temas): Personal militar (L 39/2007 + L 8/2006) · Reales Ordenanzas (RD 96/2009) · Derechos y deberes (LO 9/2011) · Régimen disciplinario (LO 8/2014) · Iniciativas y quejas (RD 176/2014) · Igualdad (LO 3/2007) · Observatorio Militar para la Igualdad y prevención del acoso · Procedimiento Administrativo Común (L 39/2015).\n\n• BLOQUE III · SEGURIDAD NACIONAL, ACCIÓN CONJUNTA Y OII (7 temas): Seguridad Nacional (L 36/2015 y ESN vigente) · Doctrina de acción conjunta (PDC-01) · ONU · OTAN · OSCE · UE (con la Política Común de Seguridad y Defensa) · España y las misiones internacionales.\n\nEn la app tienes 460+ preguntas de Permanencia repartidas por bloque, y la prueba son 100 preguntas en 120 min (P = A − E/3)." + como, fuentes: [], acciones: [{ l: "📖 Temario Permanencia", c: { type: "nav", to: "#/temario" } }] };
    return { text: "Tenemos el temario de los 3 cursos. Dime cuál estudias (Cabo, Cabo 1º o Permanente) y te lo desgloso. Mientras tanto: en la app, menú → 📖 Temario (por bloques, con dossier y test) o → 📚 Biblioteca (temarios oficiales en PDF).", fuentes: [] };
  },
convocatoria: (curso) => {
    const c = String(curso || "");
    if (c === "cabo1") return { text: "📅 Convocatoria I/26 de Ascenso a Cabo 1º (ET) — Res. 551/04582/26 (BOD nº 62, 31-mar-2026):\n• El plazo de solicitudes (15 días naturales) cerró el 15-abr-2026.\n• La fase presencial en las Academias (14-sep → 9-oct-2026) ya FINALIZÓ.\n• Alegaciones o revisión de nota: instancia firmada al Presidente del Tribunal Eventual, vía MENSADEF al Director del CFT nº 1, en 3 días hábiles.\n• Próxima convocatoria (I/27): se estima 1er trimestre 2027 — no dispongo de fecha oficial todavía; en cuanto salga en el BOD, la publico.", acciones: [convAccion("cabo1")] };
    if (c === "perm") return { text: "📅 Permanencia 2026 (Tropa y Marinería):\n• 1.000 plazas convocadas (ET 540 · AR 211 · EA 249) — Res. 452/08724/26 (BOD nº 116).\n• El plazo de solicitudes cerró el 7-jul-2026.\n• Examen (100 preguntas, 120 min): citación y resultados se publican en intranet/BOD; a 21-dic-2026 no dispongo de fecha verificada en fuente pública (PENDIENTE de contraste).\n• Condición de militar de carrera: efectos 31-dic-2026.", acciones: [convAccion("perm")] };
    return { text: "📅 Convocatoria I/26 de Ascenso a Cabo (ET) — Res. 551/13174/26, BOD nº 178 de 11-sep-2026:\n⏰ Plazo de solicitudes: 15 días naturales desde el día siguiente a la publicación → CERRÓ el 26-sep-2026.\n📋 Cómo se pide: la solicitud NO se presenta a mano — la graba tu Unidad (Órgano de Gestión de Personal de la UCO) en el módulo COT de SIPERDEF, código 5C2026 001, y la remite por MENSADEF al Director del CFT nº 1 (PDF escaneado a color «DNI_apellido1_apellido2»).\n📝 Documentación: instancia de solicitud + méritos acreditables (cursos, condecoraciones…) DENTRO del plazo — lo llegado después no se valora. Para el examen: DNI y bolígrafo negro o azul (no gel), presentarse 1,5 h antes.\n🎓 Curso preparatorio en tu UCO: 4-ene → 19-feb-2027 (2 h diarias, bases I/26).\n📝 Examen: 50 preguntas + 5 de reserva, 70 min; nota NO = (0,2 × aciertos) − (0,05 × errores); fecha, hora y sede PENDIENTES de publicar en Rincón de Tropa.\n❗ ¿Te la perdiste? La siguiente convocatoria no tiene fecha publicada: no dispongo de esa información todavía — en cuanto salga en el BOD, la cuelgo al instante. Último corte conocido: 4.335 (I/25).", acciones: [convAccion(c)] };
  },
  preparar: (curso, directo) => {
    const c = ["cabo","cabo1","perm"].includes(curso) ? curso : "cabo";
    const nom = c === "cabo1" ? "Cabo 1º" : c === "perm" ? "Permanencia" : "Cabo";
    const plazo = c === "cabo1" ? "El plazo I/26 cerró el 15-abr-2026 y la próxima (I/27) aún no tiene fecha oficial publicada (PENDIENTE)." : c === "perm" ? "El plazo 2026 cerró el 7-jul-2026 y la próxima convocatoria aún no tiene modelo ni plazo oficiales publicados (PENDIENTE)." : "El plazo I/26 cerró el 26-sep-2026 y la siguiente convocatoria aún no tiene fecha oficial publicada (PENDIENTE).";
    if (directo) return { text: "A sus órdenes: te llevo ahora a «Preparar mi solicitud» de " + nom + ", sin repetirte el bloque. Ahí dejas borrador y checklist en este dispositivo, reutilizando tu curso y lo ya respondido. Recuerda: MICABO prepara, no tramita ni presenta por ti; la presentación vale solo en plazo oficial por tu UCO.", fuentes: [], command: { type: "nav", to: "#/asistente/" + c }, acciones: [{ l: "🧾 Preparar mi solicitud " + nom, c: { type: "nav", to: "#/asistente/" + c } }, convAccion(c)] };
    return { text: "Sí. Puedes dejarla preparada ya para " + nom + ", sin esperar a que abra el plazo.\n\nOjo a la diferencia: " + plazo + " Prepararla ahora no es presentarla: la presentación solo vale dentro del plazo oficial y por la vía que digan las bases (tu UCO graba la solicitud).\n\nMICABO prepara, no tramita ni presenta por ti. Con «Preparar mi solicitud» dejas hechos el borrador, la checklist de documentos y el dossier en este dispositivo, reutilizando tu curso y lo que ya hayas respondido, sin DNI ni contraseñas. Cuando salga la convocatoria, revisas lo que cambie en las bases y lo entregas en plazo.", fuentes: [], acciones: [{ l: "🧾 Preparar mi solicitud", c: { type: "nav", to: "#/asistente/" + c } }, convAccion(c)] };
  }  ,
  documentos: (curso) => {
    const c = ["cabo","cabo1","perm"].includes(curso) ? curso : "cabo";
    const nom = c === "cabo1" ? "Cabo 1º" : c === "perm" ? "Permanencia" : "Cabo";
    const lista = c === "perm"
      ? "• Solicitud (Apéndice 1 de las bases).\n• Titulación exigida (Técnico o equivalente) y méritos, legalizados o en copia electrónica auténtica.\n• Justificante de tasa solo si las bases lo piden.\n• Nota de reparos de SIPERDEF si tu historial tiene errores."
      : "• Instancia de solicitud con las plazas/especialidades que pides.\n• Hoja General de Servicios de SIPERDEF compulsada + DIC.\n• Méritos no anotados en tu historial (cursos, condecoraciones…), dentro de plazo: lo llegado después no se valora.\n• Informe complementario del Jefe de tu UCO.\n• Certificado de no positivo en drogas (Modelo XVII) del Jefe de la UCO.\n• Titulaciones civiles que consten en tu historial.";
    return { text: "📋 Documentación para " + nom + " (según las últimas bases; la próxima convocatoria puede cambiarla: PENDIENTE hasta el BOD):\n" + lista + "\n\nTodo va en un PDF único a color y la solicitud la graba tu UCO en SIPERDEF/COT, no la presentas tú a mano. Puedes dejarla preparada ya con «Preparar mi solicitud»: MICABO prepara, no tramita.", fuentes: [], acciones: [{ l: "🧾 Preparar mi solicitud", c: { type: "nav", to: "#/asistente/" + c } }, convAccion(c)] };
  },
  armada: (curso) => {
    if (curso === "perm") return { text: "Sí. Permanencia es de Tropa y Marinería de los tres ejércitos: en 2026 hubo 1.000 plazas (ET 540 · Armada 211 · EA 249, Res. 452/08724/26, BOD nº 116). Si eres de la Armada optas a las de la Armada. Requisitos clave: compromiso de larga duración en vigor a efectos 31-dic, 14 años de servicios (últimos 5 en el ejército solicitado; transitorio 8 años) y titulación de Técnico o equivalente. Próxima convocatoria: plazas y plazo PENDIENTES de publicar.", fuentes: [], acciones: [convAccion("perm"), { l: "🧾 Preparar mi solicitud", c: { type: "nav", to: "#/asistente/perm" } }] };
    const nom = curso === "cabo1" ? "Cabo 1º" : "Cabo";
    return { text: "No para " + nom + " en MICABO: es ascenso dentro del Ejército de Tierra, para tropa del ET con la antigüedad que piden las bases. Si eres de la Armada, tu vía equivalente es la de tu ejército; en cambio Permanencia sí es común a ET, Armada y EA (211 plazas de Armada en 2026).", fuentes: [], acciones: [convAccion(curso === "cabo1" ? "cabo1" : "cabo"), convAccion("perm")] };
  },
  titulacion: (curso) => {
    if (curso === "perm") return { text: "Para Permanencia la titulación mínima es Técnico del Sistema Educativo Español o equivalente, o estar en condiciones de obtenerla dentro del plazo (bases 2026). Si no la tienes ni la equivalencia acreditada, no cumples ese requisito: consúltalo en tu UCO antes de solicitar, porque la equivalencia concreta no la puedo dar por hecha (PENDIENTE de contraste en tu caso).", fuentes: [], acciones: [{ l: "🧾 Preparar mi solicitud", c: { type: "nav", to: "#/asistente/perm" } }] };
    const nom = curso === "cabo1" ? "Cabo 1º" : "Cabo";
    return { text: "Tranquilo: en las últimas bases de " + nom + " no consta límite de edad ni titulación civil mínima exigida; lo que manda es empleo, antigüedad y demás requisitos militares. Las titulaciones que tengas se aportan como mérito si constan en tu historial. La próxima convocatoria: PENDIENTE hasta el BOD.", fuentes: [], acciones: [{ l: "🧾 Preparar mi solicitud", c: { type: "nav", to: "#/asistente/" + (curso === "cabo1" ? "cabo1" : "cabo") } }] };
  },
  fisicas: (curso) => {
    const c = ["cabo","cabo1","perm"].includes(curso) ? curso : "cabo";
    const nom = c === "cabo1" ? "Cabo 1º" : c === "perm" ? "Permanencia" : "Cabo";
    const txt = c === "perm"
      ? "En Permanencia no hay marcas de examen que memorizar aquí: piden «apto» en las pruebas físicas periódicas (OM 54/2014) y, en su caso, aptitud psicofísica con certificado médico al inicio. Comprueba tu apto vigente en SIPERDEF/UCO."
      : "En " + nom + " no te examinas de marcas físicas en la oposición: piden la calificación del TGCF registrada en SIPERDEF (en la I/26, posterior a 1-ene-2025; ventana de la próxima: PENDIENTE)." + (c === "cabo1" ? " Ya en el curso presencial, Educación física es APTO/NO APTO." : "") + " Comprueba que tu TGCF consta en SIPERDEF.";
    return { text: "🏅 Físicas en " + nom + ": " + txt + " En la app tienes la calculadora de físicas PFU para tus puntos.", fuentes: [], acciones: [{ l: "🏅 Físicas PFU", c: { type: "nav", to: "#/fisicas" } }, convAccion(c)] };
  },
  plazasBaremo: (curso) => {
    const c = ["cabo","cabo1","perm"].includes(curso) ? curso : "cabo";
    if (c === "cabo") return { text: "Cabo I/26: 3.200 plazas ofertadas para un máximo de 3.022 a asignar (Res. 551/13174/26, BOD nº 178; corrección BOD nº 185). El baremo/concurso de méritos de la calculadora MICABO reparte: IPEC 40% · Trayectoria 45% · Formación 15% de la nota de concurso. Último corte conocido: 4,335 (I/25). Próxima convocatoria: plazas PENDIENTES.", fuentes: [], acciones: [{ l: "🧮 Calculadora de baremo", c: { type: "nav", to: "#/baremo" } }, convAccion(c)] };
    if (c === "perm") return { text: "Permanencia 2026: 1.000 plazas (ET 540 · Armada 211 · EA 249, Res. 452/08724/26, BOD nº 116). El detalle de méritos/baremo que cuenta es el de las bases de cada año; no te invento pesos: en MICABO queda PENDIENTE de contraste fino por Convocatorias. Próxima convocatoria: plazas PENDIENTES.", fuentes: [], acciones: [convAccion("perm")] };
    return { text: "Cabo 1º I/26 ya finalizó (fase presencial 14-sep → 9-oct-2026). El nº de plazas y el baremo de la próxima I/27 están PENDIENTES de publicar en el BOD: no dispongo de esa cifra oficial todavía y no te la invento. En cuanto salga, la publicamos. Mientras, puedes preparar solicitud y temario.", fuentes: [], acciones: [convAccion(c), { l: "🧾 Preparar mi solicitud", c: { type: "nav", to: "#/asistente/cabo1" } }] };
  },
  claseTema: (curso) => {
    return { text: "📖 Reales Ordenanzas en 5 minutos (RD 96/2009):\n\n• Art. 1 · Qué son: el código de conducta de los militares; principios éticos y reglas de comportamiento que guían el exacto cumplimiento del deber, inspirado en el amor a España y en el honor, disciplina y valor (H-D-V, en ese orden).\n• Art. 2 · A quién obligan: a todos los militares profesionales, salvo condición militar suspendida, y a los alumnos de la enseñanza militar de formación.\n• Art. 3 · Primer deber: disposición permanente para defender a España, incluso con la entrega de la vida.\n• Art. 4 · Guardar y hacer guardar la Constitución como norma fundamental del Estado.\n• Art. 6 · Juramento o promesa ante la Bandera, con máximo respeto a Bandera, Escudo e Himno.\n\n⚠️ Trampa típica: confundir el objeto (art. 1, código de conducta) con el primer deber (art. 3, defender a España). Si la pregunta dice «primer y más fundamental deber», la respuesta nunca es «código de conducta».\n\nEsto es el resumen; la clase completa «Reales Ordenanzas: qué son y para qué sirven» lo desarrolla con esquema y recuperación activa en unos 8 minutos.", fuentes: [], acciones: [{ l: "📖 Clase Reales Ordenanzas", c: { type: "nav", to: "#/leccion/cabo:1.1:1" } }, { l: "⚡ Test de Ordenanzas", c: { type: "test", topic: "Reales Ordenanzas" } }] };
  }
};

/* ---------- Google Sign-In (JWKS de Google en caché 6 h) ---------- */
let GOOGLE_JWKS = null;

/* ---------- API ---------- */
const api = {
  "GET /api/health": (req, res) => send(res, 200, { ok: true, uptime: process.uptime(), users: Object.keys(users).length }),
  "GET /api/config": (req, res) => {
    send(res, 200, {
      contentStrict: ENV.CONTENT_STRICT,
      gcid: process.env.GOOGLE_CLIENT_ID || "", /* Sign in with Google: aparece al definir GOOGLE_CLIENT_ID */
      wa: (process.env.WHATSAPP_NUMBER || "").replace(/[^0-9]/g, "") /* WhatsApp del proyecto para el chat */
    });
  },
  "POST /api/register": async (req, res, b, u, q, ip) => {
    if (!rateLimit(req, "register", 10, 3600e3)) return send(res, 429, { error: "Demasiados registros desde esta conexión; inténtalo más tarde" });
    const name = String(b.name || "").replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 24);
    const email = String(b.email || "").trim().toLowerCase().slice(0, 254);
    const pass = String(b.password || "");
    if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return bad(res, "Nombre o email no válidos");
    if (pass.length < 8 || pass.length > 128) return bad(res, "La contraseña necesita entre 8 y 128 caracteres");
    if (Object.keys(users).some(k => users[k].email === email)) return send(res, 409, { error: "Ese email ya tiene cuenta" });
    const founders = Object.keys(users).filter(k => users[k].founder && !esQA(users[k].email, users[k].name)).length;
    const salt = crypto.randomBytes(16).toString("hex");
    const id = uid();
    const vtok = makeToken();
    /* sin API de email (modo pruebas) la cuenta nace verificada; con Resend, verificación real por enlace */
    const curso = ["cabo", "cabo1", "perm"].includes(b.curso) ? b.curso : "cabo"; /* el curso elegido en el registro VIAJA con la cuenta */
    /* lote 4: con Resend hay verificación real pendiente y el fundador se
       concede al verificar (enlace o Google), no al registrarse con un
       email ajeno. Sin Resend la cuenta nace verificada como hasta ahora
       (emailVerifiedReal:false lo marca: si luego entra con Google, esa
       entrada reclama la cuenta y rota la contraseña). */
    const verificado = !ENV.RESEND_API_KEY;
    users[id] = { id, name, email, curso, cursoElegido: ["cabo", "cabo1", "perm"].includes(b.curso), salt, passHash: hashPass(pass, salt), founder: SEG.fundadorElegible({ esQA: esQA(email, name), founders, limite: FOUNDER_LIMIT, verificacionPendiente: !!ENV.RESEND_API_KEY, emailVerified: verificado }), createdAt: now(), subscriptions: [], emailVerified: verificado, emailVerifiedReal: false, verifyToken: vtok, verifyUntil: now() + 48 * 3600e3 };
    saveUsers();
    const tok = nuevaSesion(id, req);
    setCookie(req, res, tok);
    sendMail(email, "Confirma tu cuenta de MICABO", "¡A sus órdenes, " + name + "! Confirma tu email: " + (ENV.PUBLIC_URL || "") + "/api/verify?t=" + vtok).catch(() => {});
    audit("register", ip, id);
    send(res, 200, { ok: true, user: publicUser(users[id]) });
  },
  "GET /api/verify": (req, res, b, u, q) => {
    const t = q.get("t");
    const id = t && Object.keys(users).find(k => users[k].verifyToken === t);
    if (!id) return send(res, 404, { error: "Enlace no válido o ya usado" });
    /* caducidad 48 h; tokens emitidos antes de la v297 no llevan verifyUntil y se aceptan una vez */
    if (users[id].verifyUntil && users[id].verifyUntil < now()) return send(res, 410, { error: "Enlace caducado: registra la cuenta de nuevo o pide ayuda al equipo" });
    users[id].emailVerified = true; users[id].emailVerifiedReal = true;
    delete users[id].verifyToken; delete users[id].verifyUntil;
    if (!users[id].founder) { /* fundador al verificar, si quedan plazas */
      const founders = Object.keys(users).filter(k => users[k].founder && !esQA(users[k].email, users[k].name)).length;
      users[id].founder = SEG.fundadorElegible({ esQA: esQA(users[id].email, users[id].name), founders, limite: FOUNDER_LIMIT, verificacionPendiente: false, emailVerified: true });
    }
    saveUsers();
    res.writeHead(302, { Location: "/app.html#/cuenta" }); res.end();
  },
  "POST /api/login": (req, res, b, u, q, ip) => {
    const email = String(b.email || "").trim().toLowerCase().slice(0, 254);
    const pass = String(b.password || "").slice(0, 128);
    const lk = locked(email);
    if (lk) return send(res, 429, { error: "Demasiados intentos. Espera " + Math.ceil((lk.until - now()) / 60000) + " min" });
    const id = Object.keys(users).find(k => users[k].email === email);
    /* scrypt también si el email no existe: que el tiempo no revele cuentas */
    const hash = hashPass(pass, id ? users[id].salt : "00000000000000000000000000000000");
    if (!id || !safeEq(users[id].passHash, hash)) { registerFail(email); audit("login_fail", ip, null, crypto.createHash("sha256").update(email).digest("hex").slice(0, 12)); return send(res, 401, { error: "Email o contraseña incorrectos" }); }
    const tok = nuevaSesion(id, req);
    setCookie(req, res, tok); audit("login", ip, id);
    send(res, 200, { ok: true, user: publicUser(users[id]) });
  },
  "POST /api/google": async (req, res, b, u, q, ip) => {
    /* "Registrarse con Google": el cliente manda el credential (ID token JWT) de Google Identity Services.
       Aquí se verifica la firma RS256 contra las claves públicas de Google + aud/iss/exp/email_verified. */
    const GID = process.env.GOOGLE_CLIENT_ID || "";
    if (!GID) return send(res, 501, { error: "El acceso con Google aún no está activado" });
    const parts = String(b.credential || "").split(".");
    if (parts.length !== 3) return bad(res, "Credencial de Google no válida");
    try {
      const b64u = s => { s = String(s).replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; return Buffer.from(s, "base64"); };
      const header = JSON.parse(b64u(parts[0]).toString("utf8"));
      const claims = JSON.parse(b64u(parts[1]).toString("utf8"));
      if (!GOOGLE_JWKS || GOOGLE_JWKS.at < now() - 6 * 3600e3) {
        const r = await fetch("https://www.googleapis.com/oauth2/v3/certs", { signal: AbortSignal.timeout(10000) });
        if (!r.ok) throw new Error("JWKS no disponible");
        GOOGLE_JWKS = { at: now(), keys: (await r.json()).keys };
      }
      const jwk = GOOGLE_JWKS.keys.find(k => k.kid === header.kid);
      if (!jwk) throw new Error("kid desconocido");
      const key = crypto.createPublicKey({ key: jwk, format: "jwk" });
      if (!crypto.verify("RSA-SHA256", Buffer.from(parts[0] + "." + parts[1]), key, b64u(parts[2]))) return bad(res, "Firma de Google no válida");
      if (claims.aud !== GID) return bad(res, "Credencial emitida para otra aplicación");
      if (claims.exp * 1000 < now()) return bad(res, "Credencial caducada");
      if (!["accounts.google.com", "https://accounts.google.com"].includes(claims.iss)) return bad(res, "Emisor no válido");
      const email = String(claims.email || "").toLowerCase();
      if (!claims.email_verified || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return bad(res, "Google no devolvió un email verificado");
      let id = Object.keys(users).find(k => users[k].email === email);
      const plan = SEG.planGoogle(id ? users[id] : null, claims);
      if (plan.accion === "rechazar") return bad(res, "Esta cuenta ya está vinculada a otra cuenta de Google");
      let reclamada = false;
      if (!id) {
        /* cuenta nueva Google: curso provisional Cabo SIN elegir (cursoElegido:false); el onboarding pregunta al entrar */
        const founders = Object.keys(users).filter(k => users[k].founder && !esQA(users[k].email, users[k].name)).length;
        const salt = crypto.randomBytes(16).toString("hex");
        id = uid();
        const nombre = String(claims.name || "").trim().slice(0, 24) || email.split("@")[0].slice(0, 24);
        users[id] = { id, name: nombre, email, curso: "cabo", cursoElegido: false, salt, passHash: hashPass(makeToken(), salt), google: true, founder: SEG.fundadorElegible({ esQA: esQA(email, nombre), founders, limite: FOUNDER_LIMIT, verificacionPendiente: false, emailVerified: true }), createdAt: now(), subscriptions: [], emailVerified: true, emailVerifiedReal: true };
        if (plan.sub) users[id].googleSub = plan.sub;
        saveUsers();
        audit("register_google", ip, id);
      } else if (plan.accion === "reclamar") {
        /* lote 4 anti pre-hijack: la cuenta existía con ese email sin
           verificar de verdad (pudo registrarla otra persona). Quien entra
           con Google ha probado ser el dueño del email: la cuenta pasa a
           ser suya, las sesiones previas mueren y la contraseña anterior
           deja de valer (se rota a una aleatoria desconocida). */
        const u = users[id];
        const eraFundadorSinVerificar = !!u.founder;
        u.emailVerified = true; u.emailVerifiedReal = true; u.google = true;
        if (plan.sub) u.googleSub = plan.sub;
        u.salt = crypto.randomBytes(16).toString("hex");
        u.passHash = hashPass(makeToken(), u.salt);
        delete u.verifyToken; delete u.verifyUntil; delete u.resetToken; delete u.resetUntil;
        for (const k of Object.keys(tokens)) if (tokens[k].uid === id) delete tokens[k];
        saveTokens();
        if (eraFundadorSinVerificar) { /* la plaza se reevalúa ya verificado */
          u.founder = false;
          const founders = Object.keys(users).filter(k => users[k].founder && !esQA(users[k].email, users[k].name)).length;
          u.founder = SEG.fundadorElegible({ esQA: esQA(email, u.name), founders, limite: FOUNDER_LIMIT, verificacionPendiente: false, emailVerified: true });
        } else if (!u.founder) {
          const founders = Object.keys(users).filter(k => users[k].founder && !esQA(users[k].email, users[k].name)).length;
          u.founder = SEG.fundadorElegible({ esQA: esQA(email, u.name), founders, limite: FOUNDER_LIMIT, verificacionPendiente: false, emailVerified: true });
        }
        saveUsers();
        reclamada = true;
        audit("google_claim", ip, id);
      } else {
        /* cuenta verificada: login normal; se guarda el sub si faltaba */
        if (plan.sub && !users[id].googleSub) { users[id].googleSub = plan.sub; users[id].google = true; saveUsers(); }
        audit("login_google", ip, id);
      }
      const tok = nuevaSesion(id, req);
      setCookie(req, res, tok);
      send(res, 200, { ok: true, user: publicUser(users[id]), reclamada: reclamada || undefined });
    } catch (e) { log("google_err", e.message); return bad(res, "No se pudo validar el acceso con Google"); }
  },
  "POST /api/chat": async (req, res, b, u, q, ip) => {
    /* Sargento MICABO: búsqueda local en el banco + FAQ; con GEMINI_API_KEY redacta la IA con ese material. */
    const msg = String(b.msg || "").trim().slice(0, 400);
    if (!msg) return bad(res, "Escribe una pregunta");
    /* límite sencillo anti-abuso: 25 conversaciones/día por IP */
    const dia = Math.floor(now() / 86400e3);
    const c = chatLimit.get(ip) || { d: dia, n: 0 };
    if (c.d === dia && c.n >= 25) return send(res, 429, { error: "Has agotado las consultas de hoy (25/día). Mañana sigo a tu entera disposición 🎖️" });
    if (c.d === dia) { c.n++; chatLimit.set(ip, c); } else chatLimit.set(ip, { d: dia, n: 1 });
    const m = norm(msg);
    /* v191: nombre del alumno con sesión para un trato cercano (tope 20; el cliente escapa) */
    const uname = (u && users[u.id] && String(users[u.id].name || "").trim().slice(0, 20)) || "";
    let out = null;
    /* ---- ACCIONES (v189, ampliado v397): el Sargento EJECUTA.
       Juan cazó «quiero jugar al trivial» / «trivial digo» sin respuesta útil:
       se entiende querer/apetecer/jugar/vamos/dame/ponme, la corrección corta
       («trivial digo», «no, el duelo») y el nombre del juego a secas, y se lleva
       directo cerrando el chat. Las preguntas informativas («¿qué es el
       trivial?», «¿cómo funciona el duelo?») NO navegan: siguen su cadena. ---- */
    let cmd = null;
    const mm = " " + m.replace(/\s+/g, " ").trim() + " ";
    const NAV = [
      [/\b(misiones|mision semanal|misiones semanales)\b/, "#/logros", "tus misiones de la semana 🏅"],
      [/\b(tu memoria|mis fallos|fallos vivos|repasar fallos|repaso de fallos|fallos)\b/, "#/fallos", "Tu memoria, a limpiar fallos 🧠"],
      [/\b(reto diario|reto de hoy|reto)\b/, "#/diario", "el reto diario 🎯"],
      [/\b(relevo de la guardia|relevo)\b/, "#/relevo", "El relevo de la guardia 🛡️"],
      [/\b(flashcards?|tarjetas|fichas)\b/, "#/cards", "las flashcards 🃏"],
      [/\btrivial\b/, "#/trivial", "el Trivial de la Tropa 🎡"],
      [/\b(duelos?|1vs1|uno contra uno)\b/, "#/duelo", "el duelo 1vs1 ⚔️"],
      [/\bmaraton\b/, "#/maraton", "la maratón 🏃"],
      [/\b(examenes tipo oficial|examen tipo oficial|tipo oficial)\b/, "#/exams", "los exámenes tipo oficial 📝"],
      [/\btemario\b/, "#/temario", "el temario 📚"],
      [/\bbibliot/, "#/biblio", "la biblioteca 📖"],
      [/\b(repaso espaciado|srs)\b/, "#/srs", "el repaso espaciado 🔁"],
      [/\ba la carta\b/, "#/custom", "el test a la carta 🎛️"],
      [/\b(logros?|insignias?|medallas?)\b/, "#/logros", "tus logros 🏅"],
      [/\b(estadisticas?|progreso|resultados?)\b/, "#/results", "tu progreso 📊"],
      [/\b(apoyar|apoya|cafe|bizum|donar)\b/, "#/apoya", "Apoya ☕"],
      [/\bajustes?\b/, "#/ajustes", "los ajustes ⚙️"],
      [/\b(perfil|cuenta)\b/, "#/cuenta", "tu cuenta 👤"],
      [/\besquemas?\b/, "#/esquemas", "los esquemas 🗺️"],
      [/\b(juegos?|jugar)\b/, "#/entrenar/juegos", "los juegos 🎮"],
      [/\bentrenar\b/, "#/entrenar", "Entrenar 💪"]
    ];
    const buscaNav = txt => { for (const [re, h, d] of NAV) if (re.test(txt)) return { type: "nav", to: h, destino: d }; return null; };
    const negado = /\b(no quiero|no me apetece|no vamos|no jugamos|no deseo)\b/.test(mm);
    const esInfo = /\b(que es|como funciona|como se juega|como es|explicame|explica|cuantos?|cuantas?|cuando|por que|para que|que significa|en que consiste|diferencia)\b/.test(mm);
    const verboAccion = /\b(quiero|querria|me apetece|apetece|vamos|jugamos|jugar|juega|echamos|echar|dame|ponme|pon|abre|abreme|abrir|llévame|llevame|llevateme|ve|ir|lanza|lanzar|arranca|arrancar|empieza|empezar|hazme|haz|hacer|preparame|prepara|toca|entra|entrar|meteme|pasame|pasa|ensename|muestrame|dale|a por)\b/.test(mm);
    const correccion = /\b(digo|mejor|no|ese|esa|este|esta)\b/.test(mm) && mm.trim().split(" ").length <= 6;
    const nombreSeco = mm.trim().split(" ").length <= 4 && (!!buscaNav(mm) || /\b(modo examen|simulacro|test)\b/.test(mm));
    if (!esInfo && !negado && (verboAccion || correccion || nombreSeco)) {
      const TOPICOS = [["orden cerrado","Orden Cerrado"],["escuadra","Escuadra y equipo"],["topografia|topo\\b","Topografía"],["armamento|armas","Armamento"],["transmision","Transmisiones"],["nbq","NBQ"],["primeros auxilios|socorrismo","Primeros auxilios"],["tiro","Tiro"],["combatiente","Instrucción del combatiente"],["ordenanza","Reales Ordenanzas"],["disciplina","Régimen Disciplinario"],["penal","Código Penal Militar"],["derechos","Derechos y deberes"],["liderazgo","Liderazgo"],["ingles","Inglés"],["carrera militar","Carrera militar"],["regimen interior","Régimen Interior"],["seguridad","Seguridad en las FAS"],["civica","Formación Cívica y Humana"]];
      if (/\bmodo examen\b/.test(mm)) cmd = { type: "examen25" };
      else if (/\b(simulacro|examen)\b/.test(mm) && !/\btipo oficial\b/.test(mm)) cmd = { type: "simulacro" };
      else if (/\btest\b/.test(mm)) {
        let topico = null;
        for (const [k, v] of TOPICOS) { if (new RegExp(k).test(mm)) { topico = v; break; } }
        cmd = { type: "test", topic: topico };
      } else cmd = buscaNav(mm);
      if (cmd) {
        let t = uname ? "🕴️ ¡A sus órdenes, " + uname + "! " : "🕴️ A sus órdenes. ";
        if (cmd.type === "nav") t += "Marchando: " + (cmd.destino || "la sección pedida") + ".";
        else if (cmd.type === "simulacro") t += "Cargo el SIMULACRO de tu curso, con su formato y penalización. Cronómetro en marcha, sin piedad.";
        else if (cmd.type === "examen25") t += "Modo examen: 25 preguntas en 30 minutos. Que no te tiemble el pulso.";
        else if (cmd.topic) t += "Lanzo test de " + cmd.topic + ". A por ello, que estos puntos se pagan caros en el corte.";
        else t += "Lanzo un test rápido de 10 preguntas al bote.";
        out = { text: t, command: cmd, fuentes: [] };
      }
    }
    /* v397 contexto: «vale / sí / dale / ese» tras hablar de un juego lleva a ese juego */
    if (!cmd && /^\s*(vale|ok|si|venga|dale|ese|esa|vamos|perfecto|claro)[.! ]*$/.test(m.trim())) {
      const histTxt = norm((Array.isArray(b.historial) ? b.historial : []).map(x => (x && x.texto) || "").join(" "));
      let c2 = null, mejorPos = -1;
      for (const [re, h, d] of NAV) { const mm2 = re.exec(" " + histTxt + " "); if (mm2 && mm2.index >= mejorPos) { mejorPos = mm2.index; c2 = { type: "nav", to: h, destino: d }; } }
      if (c2 && !/documentacion|solicitud|instancia|papeles/.test(histTxt)) {
        cmd = c2;
        out = { text: (uname ? "🕴️ ¡A sus órdenes, " + uname + "! " : "🕴️ A sus órdenes. ") + "Marchando: " + cmd.destino + ".", command: cmd, fuentes: [] };
      }
    }
    if (!cmd && esInfo && /\b(trivial|duelo|maraton|flashcards?|relevo|reto diario|misiones)\b/.test(mm)) {
      const INFO_JUEGOS = [
        [/\btrivial\b/, "🎡 El **Trivial de la Tropa**: ruleta de 6 quesitos con preguntas de tu curso, solo o por código contra un compañero. Di «quiero jugar al trivial» y te llevo directo."],
        [/\bduelo\b/, "⚔️ El **duelo 1vs1**: retas a otro opositor con un código, 10 preguntas para cada uno y gana quien más acierte. Di «quiero un duelo» y te llevo directo."],
        [/\bmaraton\b/, "🏃 La **maratón**: preguntas sin fin con 3 vidas; a ver cuántas encadenas. Di «vamos a la maratón» y te llevo directo."],
        [/\b(flashcards?|tarjetas)\b/, "🃏 Las **flashcards**: tarjetas de repaso rápido, pregunta por un lado y respuesta por el otro. Di «quiero tarjetas» y te llevo directo."],
        [/\brelevo\b/, "🛡️ **El relevo de la guardia**: 6 puestos, en cada uno decides si estás seguro o dudas. Di «jugamos al relevo» y te llevo directo."],
        [/\breto diario\b/, "🎯 El **reto diario**: 10 preguntas cada día para mantener la racha y sumar XP. Di «quiero el reto diario» y te llevo directo."],
        [/\bmisiones\b/, "🏅 Las **misiones de la semana**: 3 retos semanales con botón Ir para cumplirlos y +50 XP cada una. Di «dame mis misiones» y te llevo directo."]
      ];
      for (const [re, txt] of INFO_JUEGOS) if (re.test(mm)) { out = { text: txt, fuentes: [] }; break; }
    }
    /* v335: si la pregunta nombra un curso, responder de ese, no del seleccionado */
    const menciones = [];
    for (const x of m.matchAll(/cabo\s*(1|primero)\b/g)) menciones.push([x.index, "cabo1"]);
    for (const x of m.matchAll(/\bcabo\b(?!\s*(1|primero)\b)/g)) menciones.push([x.index, "cabo"]);
    for (const x of m.matchAll(/permanencia|militar de carrera/g)) menciones.push([x.index, "perm"]);
    menciones.sort((a, b) => a[0] - b[0]);
    const cursoNombrado = menciones.length ? menciones[menciones.length - 1][1] : null;
    const cursoChat = cursoNombrado || (["cabo", "cabo1", "perm"].includes(b.curso) ? b.curso : (u && users[u.id] ? users[u.id].curso : null));
    const historial = Array.isArray(b.historial) ? b.historial.slice(-6).map(x => ({ rol: x && x.rol === "yo" ? "yo" : "bot", texto: String((x && x.texto) || "").slice(0, 300) })) : [];
    const ctxChat = norm(historial.map(x => x.texto).join(" "));
    const quierePreparar = /((rellenar|preparar|dejar|tener|hacer|adelantar).{0,40}(documentacion|solicitud|instancia|papeles|documentos)|(documentacion|solicitud|instancia|papeles).{0,40}(ya|antes|anticipad|preparad|rellen))/.test(m) || (/^(podemos|puedo|se puede|y eso|entonces|vale|ok|si)\b/.test(m) && /(documentacion|solicitud|instancia|papeles)/.test(ctxChat) && /(rellenar|preparar|tenerla ya|ya)/.test(m + " " + ctxChat));
    const temarioOK = /(temario|asignatura|que estudiar|que tengo que estudiar|que entra|como entro|como veo el temario)/.test(m) && !/(art\.?\s?\d|articulo \d)/.test(m);
    const hazlo = /(hazlo( por mi)?|rellenalo|preparalo|donde (relleno|se rellena|preparo)|vale,? hazlo)/.test(m) || (/^(vale|ok|si|venga|perfecto)[.! ]*$/.test(m.trim()) && /(documentacion|solicitud|instancia|preparar|rellenar)/.test(ctxChat));
    if (cmd) {} else if (/(whats?app|hablar con (vosotros|una persona|alguien|un humano)|persona real|atencion al cliente|contacto)/.test(m)) out = chatFAQ.contacto();
    else if (/(apoyo al proyecto|como apoyo|apoyar al proyecto|donar|donacion|bizum|kofi|ko-fi|cafe|premium|cuanto cuesta|es gratis|gratis)/.test(m)) out = chatFAQ.dinero();
    else if (hazlo) out = chatFAQ.preparar(cursoChat, true);
    else if (quierePreparar) out = chatFAQ.preparar(cursoChat);
    else if (/(documentacion|documentos|que papeles|papeles necesito)/.test(m)) out = chatFAQ.documentos(cursoChat);
    else if (/armada|marineria|marinero/.test(m)) out = chatFAQ.armada(cursoChat);
    else if (/(titulo|titulacion|equivalencia|estudios)/.test(m) && /(no tengo|piden|exigen|requisito|necesito|vale|sin)/.test(m)) out = chatFAQ.titulacion(cursoChat);
    else if (/(fisicas|pruebas fisicas|marcas|tgcf|pfu)/.test(m)) out = chatFAQ.fisicas(cursoChat);
    else if (/(plazas|baremo|nota de corte|corte)/.test(m)) out = chatFAQ.plazasBaremo(cursoChat);
    else if (/(explicame|explica|resume|resumen|en 5 minutos|en cinco minutos)/.test(m) && /ordenanza/.test(m)) out = chatFAQ.claseTema(cursoChat);
    else if (temarioOK || /(que temas|temas entran|que entra en el examen)/.test(m)) out = chatFAQ.temario(cursoChat);
    else if (/(dinero|aportar|apoyar|pagar|pago|fundador|suscripcion)/.test(m)) out = chatFAQ.dinero();
    else if (/(convocatoria|requisitos?|cuantas preguntas|el examen|simulacro|70 minutos|cuando es|instancia|solicitud|plazo|apuntarme|presentarme|inscribirme)/.test(m)) out = chatFAQ.convocatoria(cursoChat);
    const fuentes = out ? (out.fuentes || []) : chatBusca(msg, 4);
    if (!out && fuentes.length) {
      const txt = fuentes.map(f => "📌 " + f.q + "\n✅ " + (f.a || "") + (f.x ? "\n📖 " + f.x : "")).join("\n\n");
      out = { text: (uname ? "Esto es lo que tengo al respecto, " + uname + " (material oficial de la app):\n\n" : "Esto es lo que tengo al respecto (material oficial de la app):\n\n") + txt, fuentes };
    }
    if (!out) {
      const wa = (process.env.WHATSAPP_NUMBER || "").replace(/[^0-9]/g, "");
      const noSe = uname ? "Eso no lo tengo claro, " + uname + ": no dispongo de esa información todavía, y prefiero callar antes que inventarme una norma 😅. " : "Eso no lo tengo claro: no dispongo de esa información todavía, y prefiero callar antes que inventarme una norma 😅. ";
      if (wa) out = { text: noSe + "Mándanos la duda por WhatsApp y te la contestamos personalmente:\n👉 https://wa.me/" + wa + "?text=" + encodeURIComponent("Hola MICABO, mi duda es: " + msg), fuentes: [] };
      else out = { text: noSe + "Prueba con el temario (p. ej. «¿qué es un centinela?»), el examen o el proyecto. Y si necesitas al equipo humano: ✉️ academiamicabo@hotmail.com" + (uname ? ", " + uname : "") + " (o escribe «hablar con vosotros»).", fuentes: [] };
    }
    /* Con GEMINI_API_KEY: la IA redacta SOLO con el material recuperado (RAG). Si falla, vale la respuesta local. */
    const GKEY = process.env.GEMINI_API_KEY || "";
    if (GKEY && !cmd && fuentes.length && !SEG.reservaIa(chatIaGlobal, dia, CHAT_IA_MAX_DIA)) {
      log("chat_ia_tope_global", CHAT_IA_MAX_DIA, "· degrada a modo local");
    } else if (GKEY && !cmd && fuentes.length) {
      try {
        const ctx = fuentes.map(f => "- [" + f.id + "] " + f.t + ". Pregunta: " + f.q + " Respuesta correcta: " + f.a + ". Justificación: " + f.x).join("\n") || "(sin coincidencias del banco)";
        const sys = "Eres el Sargento MICABO, instructor de una academia gratis para el ascenso a Cabo del Ejército de Tierra español. Responde SOLO con el MATERIAL aportado; nunca inventes normas, artículos ni datos. Español de España, trato de tú, claro y cercano, máximo 130 palabras. Si la respuesta no está en el material, dilo con honestidad y sugiere escribir «hablar con vosotros» para contactar al equipo. Cuando el material cite norma y artículo, menciónalos. Resalta en negrita con **doble asterisco** solo lo clave: fechas y plazos, plazas, temas/preguntas/minutos, norma/artículo, PENDIENTE y la acción siguiente. Máximo 4 negritas por respuesta, sin negrita en frases enteras." + (uname ? " El alumno se llama " + uname + "; trátalo por su nombre con naturalidad." : "");
        const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + (process.env.GEMINI_MODEL || "gemini-2.5-flash") + ":generateContent", { signal: AbortSignal.timeout(15000),
          method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": GKEY },
          body: JSON.stringify({ systemInstruction: { parts: [{ text: sys }] }, contents: [{ role: "user", parts: [{ text: "MATERIAL:\n" + ctx + "\n\nPREGUNTA DEL ALUMNO: " + msg }] }], generationConfig: { temperature: 0.3, maxOutputTokens: 400 } })
        });
        if (r.ok) {
          const d = await r.json();
          const t = d && d.candidates && d.candidates[0] && d.candidates[0].content && d.candidates[0].content.parts && d.candidates[0].content.parts[0] && d.candidates[0].content.parts[0].text;
          if (t) out = { text: String(t).trim(), fuentes, modo: "ia" };
        } else log("gemini_err", r.status);
      } catch (e) { log("gemini_exc", e.message); }
    }
    out.text = String(out.text || "").replace(/(?<!\*)\b(PENDIENTE|Preparar mi solicitud|micabo\.es|BOD n[ºo] \d+|\d[\d.]* (?:plazas|temas|preguntas|minutos|días naturales)|\d{1,2}-(?:ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic)(?:-\d{4})?)\b(?!\*)/g, "**$1**");
    send(res, 200, { ok: true, text: out.text, fuentes: fuentes.slice(0, 3), modo: out.modo || "local", command: out.command || undefined, acciones: out.acciones || undefined, para: uname || undefined });
  },
  "POST /api/privacidad-publica": (req, res, b, u) => {
    if (!u) return send(res, 401, { error: "Sin sesión" });
    if (b && typeof b.alias === "string") users[u.id].alias = b.alias.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 24);
    if (b && "oculto" in b) users[u.id].ocultoPublico = !!b.oculto;
    saveUsers();
    send(res, 200, { ok: true, user: publicUser(users[u.id]) });
  },
  "POST /api/curso": (req, res, b, u) => {
    if (!u) return send(res, 401, { error: "Sin sesión" });
    const curso = String(b.curso || "");
    if (!["cabo", "cabo1", "perm"].includes(curso)) return bad(res, "Curso no válido");
    users[u.id].curso = curso; users[u.id].cursoElegido = true; saveUsers(); /* elección explícita: no volver a preguntar */ /* u YA es el user (como en /api/me): su clave es .id */
    send(res, 200, { ok: true, user: publicUser(users[u.id]) });
  },
  "POST /api/logout": (req, res) => {
    const s = sesionFromReq(req);
    if (s) { mataFamiliaSesion(s); saveTokens(); }
    res.setHeader("Set-Cookie", "galon_token=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0" + (isHttps(req) ? "; Secure" : ""));
    send(res, 200, { ok: true });
  },
  "POST /api/reset-request": (req, res, b) => {
    const email = String(b.email || "").trim().toLowerCase().slice(0, 254);
    const id = Object.keys(users).find(k => users[k].email === email);
    /* enfriamiento: si ya hay un enlace vigente de hace <10 min, no se
       sobrescribe ni se reenvia (anti-bombardeo de buzon y de cuota) */
    if (id && !(users[id].resetToken && users[id].resetUntil > now() + 50 * 60e3)) {
      const t = makeToken();
      users[id].resetToken = t; users[id].resetUntil = now() + 3600e3; saveUsers();
      sendMail(email, "Recupera tu contraseña de MICABO", "Enlace (1h): " + (ENV.PUBLIC_URL || "") + "/reset.html?t=" + t).catch(() => {});
    }
    send(res, 200, { ok: true }); // no revela si existe
  },
  "POST /api/reset-confirm": (req, res, b) => {
    const t = String(b.token || "").slice(0, 128), pass = String(b.password || "");
    if (pass.length < 8 || pass.length > 128) return bad(res, "La contraseña necesita entre 8 y 128 caracteres");
    const id = Object.keys(users).find(k => users[k].resetToken === t);
    if (!id || users[id].resetUntil < now()) return send(res, 400, { error: "Enlace caducado" });
    users[id].salt = crypto.randomBytes(16).toString("hex");
    users[id].passHash = hashPass(pass, users[id].salt);
    delete users[id].resetToken; delete users[id].resetUntil; saveUsers();
    /* al cambiar la contraseña se cierran todas las sesiones abiertas */
    for (const k of Object.keys(tokens)) if (tokens[k].uid === id) delete tokens[k];
    saveTokens();
    send(res, 200, { ok: true });
  },
  "GET /api/me": (req, res, b, u) => send(res, 200, { user: publicUser(u) }),

  /* Sin planes de pago: estas rutas quedan solo para responder claro a
     clientes antiguos. Apoyar el proyecto = donación voluntaria (Ko-fi/Bizum). */
  "POST /api/checkout": (req, res) => send(res, 410, { error: "MICABO es gratuito: no hay planes de pago ni nada que pagar. Si quieres apoyar, las donaciones son voluntarias." }),
  "GET /api/checkout/sid": (req, res) => send(res, 410, { error: "MICABO es gratuito: no hay planes de pago ni nada que pagar." }),
  "POST /api/checkout/confirm": (req, res) => send(res, 410, { error: "MICABO es gratuito: no hay planes de pago ni nada que pagar." }),
  "GET /api/invoices": (req, res, b, u) => send(res, 200, { invoices: payments.filter(p => p.uid === u.id).map(p => ({ id: p.id, plan: p.plan, cycle: p.cycle, amount: p.amount, last4: p.last4, date: p.created })) }),

  /* v334 privacidad solicitud: tramita.datos y respuestas del asistente
     nunca se guardan ni se devuelven desde servidor. */
  "GET /api/progress": (req, res, b, u) => {
    const st = jread(path.join(DATA, "progress", u.id + ".json"), null);
    if (st && typeof st === "object") {
      Object.values(st.tramita || {}).forEach(tr => { if (tr && typeof tr === "object") delete tr.datos; });
      delete st.solicitud; delete st.asistenteSolicitud;
    }
    send(res, 200, { state: st, supporter: isSupporter(u.email) });
  },

  /* Ko-fi: avisa aquí cuando llega un café → el email queda como "apoyado"
     (en .env: KOFI_VERIFICATION_TOKEN; se configura en ko-fi.com → API/Webhooks) */
  "POST /api/webhooks/kofi": (req, res, b, u, q, ip, raw) => {
    try {
      const p = new URLSearchParams(raw || "");
      const d = JSON.parse(p.get("data") || "{}");
      if (!process.env.KOFI_VERIFICATION_TOKEN || !safeEq(d.verification_token || "", process.env.KOFI_VERIFICATION_TOKEN)) return send(res, 200, { ok: true, ignored: "token" });
      if ((d.type === "Donation" || d.type === "Subscription") && d.email) {
        const SUP = jread(path.join(DATA, "supporters.json"), {});
        SUP[String(d.email).trim().toLowerCase()] = { d: now(), n: d.amount || null };
        fs.writeFileSync(path.join(DATA, "supporters.json"), JSON.stringify(SUP, null, 1));
        SUPPORTERS = new Set(Object.keys(SUP));
        console.log("☕ Café recibido de", d.email, "(", d.amount || "?", "€ )");
      }
      send(res, 200, { ok: true });
    } catch (e) { send(res, 200, { ok: true }); }
  },
  "POST /api/progress": (req, res, b, u) => {
    const st = b.state;
    if (!st || typeof st !== "object" || Array.isArray(st)) return bad(res, "Estado no válido");
    /* M3: el cliente declara su progreso; se acota lo que alimenta el ranking
       y el disco. XP legítimo: ~5 por acierto; 1.000.000 es techo holgado. */
    if (JSON.stringify(st).length > 512 * 1024) return bad(res, "Estado demasiado grande");
    for (const k of ["__proto__", "constructor", "prototype"]) delete st[k];
    Object.values(st.tramita || {}).forEach(tr => { if (tr && typeof tr === "object") delete tr.datos; });
    delete st.solicitud; delete st.asistenteSolicitud;
    st.xp = Math.max(0, Math.min(1000000, Math.floor(Number(st.xp) || 0)));
    if (st.streak != null) st.streak = Math.max(0, Math.min(3650, Math.floor(Number(st.streak) || 0)));
    st.updatedAt = now();
    jsave(path.join(DATA, "progress", u.id + ".json"), st);
    send(res, 200, { ok: true, updatedAt: st.updatedAt });
  },

  /* RGPD: portabilidad y supresión */
  "GET /api/privacy/export": (req, res, b, u) => {
    if (!exigeReauth(req, res)) return;
    audit("rgpd_export", req.socket.remoteAddress, u.id);
    const progreso = jread(path.join(DATA, "progress", u.id + ".json"), null);
    if (progreso && typeof progreso === "object") {
      Object.values(progreso.tramita || {}).forEach(tr => { if (tr && typeof tr === "object") delete tr.datos; });
      delete progreso.solicitud; delete progreso.asistenteSolicitud;
    }
    send(res, 200, { usuario: publicUser(u), suscripciones: u.subscriptions, progreso, pagos: payments.filter(p => p.uid === u.id).map(p => ({ id: p.id, plan: p.plan, cycle: p.cycle, amount: p.amount, last4: p.last4, status: p.status, provider: p.provider, created: p.created })) });
  },
  "POST /api/privacy/delete": (req, res, b, u, q, ip) => {
    if (!exigeReauth(req, res)) return;
    const id = u.id, email = String(u.email || "").toLowerCase(), nombre = normName(u.name);
    delete users[id]; saveUsers();
    for (const k of Object.keys(tokens)) if (tokens[k].uid === id) delete tokens[k];
    saveTokens();
    payments = payments.filter(p => p.uid !== id); savePayments();
    try {
      const SUP = jread(path.join(DATA, "supporters.json"), {});
      if (SUP[email]) { delete SUP[email]; jsave(path.join(DATA, "supporters.json"), SUP); SUPPORTERS = new Set(Object.keys(SUP)); }
    } catch (e) {}
    /* duelos/triviales se identifican por nombre: se anonimiza para no borrar
       partidas de otra persona con el mismo nombre ni romper la del rival */
    for (const d of Object.values(duelos)) {
      if (normName(d.de) === nombre) d.de = "Usuario eliminado";
      if (normName(d.para) === nombre) d.para = "Usuario eliminado";
      if (normName(d.ganador) === nombre) d.ganador = "Usuario eliminado";
    }
    saveDuelos();
    for (const t of Object.values(triviales)) {
      if (normName(t.de) === nombre) t.de = "Usuario eliminado";
      if (normName(t.para) === nombre) t.para = "Usuario eliminado";
      if (t.res && t.res.de && normName(t.res.de.nombre) === nombre) t.res.de.nombre = "Usuario eliminado";
      if (t.res && t.res.para && normName(t.res.para.nombre) === nombre) t.res.para.nombre = "Usuario eliminado";
    }
    saveTriviales();
    try { fs.unlinkSync(path.join(DATA, "progress", id + ".json")); } catch (e) {}
    try { fs.unlinkSync(path.join(DATA, "progress", id + ".anon.json")); } catch (e) {}
    audit("rgpd_delete", ip, null);
    res.setHeader("Set-Cookie", "galon_token=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0" + (isHttps(req) ? "; Secure" : ""));
    send(res, 200, { ok: true });
  },

  "GET /api/ranking": (req, res) => {
    const rows = [];
    Object.keys(users).forEach(k => {
      if (esQA(users[k].email, users[k].name)) return;
      const st = jread(path.join(DATA, "progress", k + ".json"), null);
      const xp = Math.max(0, Math.min(1000000, Math.floor(Number(st && st.xp) || 0)));
      if (xp > 0 && !users[k].ocultoPublico) rows.push({ name: aliasPublico(users[k]), xp, curso: users[k].curso || null });
    });
    rows.sort((a, b) => b.xp - a.xp);
    send(res, 200, { total: rows.length, users: rows.slice(0, 50) });
  },
  "POST /api/beat": (req, res, b, u, q, ip) => {
    if (!rateLimit(req, "beat", 12, 60000)) return send(res, 429, { error: "Demasiados latidos" });
    const anon = String((b || {}).anon || "").replace(/[^a-f0-9]/gi, "").slice(0, 32);
    const key = u ? "u:" + u.id : "a:" + anon;
    if (key.length < 4) return send(res, 400, { error: "falta identificador" });
    PRESENCE.set(key, { name: u && !u.ocultoPublico && !esQA(u.email, u.name) ? aliasPublico(u) : null, curso: cursoValido((b || {}).curso), ts: now() });
    send(res, 200, presenceSnapshot());
  },
  "GET /api/online": (req, res) => send(res, 200, presenceSnapshot()),
  "GET /api/apoyos": (req, res) => {
    /* datos REALES: nada de cifras infladas — lo recaudado viene del webhook Ko-fi (supporters.json) */
    const SUP = jread(path.join(DATA, "supporters.json"), {});
    let recaudado = 0, cafes = 0;
    for (const k of Object.keys(SUP)) { cafes++; recaudado += Number(SUP[k].n) || 0; }
    const fundadores = Object.values(users).filter(x => x.founder && !esQA(x.email, x.name) && !x.ocultoPublico).map(x => aliasPublico(x));
    send(res, 200, { recaudado, cafes, fundadores, fundadores_limite: FOUNDER_LIMIT });
  },
  "POST /api/duelo/crear": (req, res, b, u) => {
    const de = jugadorNombre(u, (b || {}).de);
    const curso = cursoValido((b || {}).curso);
    const pool = bankIdsCurso(curso);
    if (pool.length < 10) return send(res, 500, { error: "Banco insuficiente para ese curso" });
    /* cap 60 duelos pendientes por retador */
    const propios = Object.values(duelos).filter(d => d.estado === "pendiente" && normName(d.de) === normName(de)).length;
    if (propios >= 60) return send(res, 429, { error: "Tienes demasiados duelos pendientes lanzados" });
    const ids = barajarCrypto(pool).slice(0, 10);
    const id = idPartida("D");
    duelos[id] = { id, de, para: null, codigo: nuevoCodigo(), curso, ids, res: {}, estado: "pendiente", terminado: 0, ganador: "", creado: now() };
    if (u) duelos[id].deUid = u.id;
    const token = emiteTokenPartida(duelos[id], "de");
    saveDuelos();
    send(res, 200, dueloVista(duelos[id], de, token));
  },
  "POST /api/duelo/unir": (req, res, b, u) => {
    const jugador = jugadorNombre(u, (b || {}).jugador);
    const codigo = String((b || {}).codigo || "").trim().toUpperCase();
    const d = Object.values(duelos).find(x => x.codigo === codigo);
    if (!d) return send(res, 404, { error: "Código no encontrado, revisa las letras" });
    if (normName(d.de) === normName(jugador)) return send(res, 400, { error: "Ese duelo es tuyo: está en tu lista de abajo" });
    if (d.para != null && normName(d.para) !== normName(jugador)) return send(res, 409, { error: "Ese código ya lo usó " + d.para });
    let token;
    if (d.para == null) { d.para = jugador; if (u) d.paraUid = u.id; token = emiteTokenPartida(d, "para"); saveDuelos(); }
    send(res, 200, dueloVista(d, jugador, token));
  },
  "POST /api/duelo/azar": (req, res, b, u) => {
    const jugador = jugadorNombre(u, (b || {}).jugador);
    const curso = cursoValido((b || {}).curso);
    /* empareja con la primera partida al azar abierta de otro jugador en el mismo curso */
    const abierta = Object.values(duelos).find(d => d.azar && d.estado === "pendiente" && d.para == null && d.curso === curso && normName(d.de) !== normName(jugador));
    if (abierta) { abierta.para = jugador; if (u) abierta.paraUid = u.id; const token = emiteTokenPartida(abierta, "para"); saveDuelos(); return send(res, 200, { matched: true, duelo: dueloVista(abierta, jugador, token) }); }
    const pool = bankIdsCurso(curso);
    if (pool.length < 10) return send(res, 500, { error: "Banco insuficiente para ese curso" });
    const propios = Object.values(duelos).filter(d => d.estado === "pendiente" && normName(d.de) === normName(jugador)).length;
    if (propios >= 60) return send(res, 429, { error: "Tienes demasiados duelos pendientes lanzados" });
    const ids = barajarCrypto(pool).slice(0, 10);
    const id = idPartida("D");
    duelos[id] = { id, de: jugador, para: null, codigo: nuevoCodigo(), curso, ids, res: {}, estado: "pendiente", terminado: 0, ganador: "", creado: now(), azar: true };
    if (u) duelos[id].deUid = u.id;
    const token = emiteTokenPartida(duelos[id], "de");
    saveDuelos();
    send(res, 200, { matched: false, duelo: dueloVista(duelos[id], jugador, token) });
  },
  /* reto directo a un jugador EN LÍNEA de tu mismo curso (Juan 30-dic):
     exige cuenta en ambos lados, objetivo presente y mismo curso; las
     preguntas salen solo del banco de ese curso. Anti-spam: máx. 5 retos
     pendientes por retador y sin duplicar reto pendiente al mismo rival. */
  "POST /api/duelo/retar": (req, res, b, u) => {
    if (!u) return send(res, 401, { error: "Crea tu cuenta gratis para retar a jugadores en línea" });
    const de = jugadorNombre(u);
    const para = String((b || {}).para || "").trim().slice(0, 24);
    const curso = cursoValido((b || {}).curso);
    if (!para || normName(para) === normName(de)) return send(res, 400, { error: "Elige a otro jugador" });
    const t = now();
    const presente = [...PRESENCE.values()].find(v => v.name && normName(v.name) === normName(para) && t - v.ts <= 120000);
    if (!presente) return send(res, 409, { error: para + " ya no está en línea" });
    if ((presente.curso || curso) !== curso) return send(res, 409, { error: "Solo se reta a jugadores de tu mismo curso" });
    const pendientes = Object.values(duelos).filter(d => d.reto && d.estado === "pendiente" && normName(d.de) === normName(de));
    if (pendientes.length >= 5) return send(res, 429, { error: "Tienes 5 retos pendientes: espera respuesta" });
    if (pendientes.some(d => normName(d.para) === normName(para))) return send(res, 409, { error: "Ya tienes un reto pendiente con " + para });
    const pool = bankIdsCurso(curso);
    if (pool.length < 10) return send(res, 500, { error: "Banco insuficiente para ese curso" });
    const ids = barajarCrypto(pool).slice(0, 10);
    const id = idPartida("D");
    duelos[id] = { id, de, para, codigo: nuevoCodigo(), curso, ids, res: {}, estado: "pendiente", terminado: 0, ganador: "", creado: now(), reto: true, retoAceptado: false, deUid: u.id };
    const token = emiteTokenPartida(duelos[id], "de");
    saveDuelos();
    send(res, 200, dueloVista(duelos[id], de, token));
  },
  "POST /api/duelo/reto/responder": (req, res, b, u) => {
    if (!u) return send(res, 401, { error: "Inicia sesión para responder al reto" });
    const d = duelos[String((b || {}).id || "")];
    if (!d || !d.reto) return send(res, 404, { error: "Reto no encontrado" });
    const jugador = jugadorNombre(u);
    if (normName(jugador) !== normName(d.para)) return send(res, 403, { error: "Este reto no es para ti" });
    if (d.estado !== "pendiente" || d.retoAceptado) return send(res, 409, { error: "Este reto ya se respondió" });
    if ((b || {}).acepta) {
      d.retoAceptado = true; d.paraUid = u.id;
      const token = emiteTokenPartida(d, "para");
      saveDuelos();
      return send(res, 200, dueloVista(d, jugador, token));
    }
    d.estado = "rechazado";
    saveDuelos();
    send(res, 200, dueloVista(d, jugador));
  },
  /* La torre de la guardia: ranking semanal por curso (piso más alto).
     Marca solo con cuenta; semana ISO, se reinicia sola. */
  "POST /api/torre/marca": (req, res, b, u) => {
    if (!u) return send(res, 401, { error: "Crea tu cuenta gratis para entrar en el ranking" });
    const curso = cursoValido((b || {}).curso);
    const piso = Math.max(1, Math.min(500, parseInt((b || {}).piso, 10) || 1));
    const sem = semanaISO();
    const datos = jread(path.join(DATA, "torre.json"), {});
    if (datos.semana !== sem) { datos.semana = sem; datos.rows = {}; }
    const prev = datos.rows[u.id];
    if (!prev || piso > prev.piso || prev.curso !== curso) datos.rows[u.id] = { name: aliasPublico(u), curso, piso: prev && prev.curso === curso ? Math.max(prev.piso, piso) : piso };
    try { fs.writeFileSync(path.join(DATA, "torre.json"), JSON.stringify(datos)); } catch (e) {}
    send(res, 200, { ok: true, semana: sem });
  },
  "GET /api/torre/ranking": (req, res, b, u, q) => {
    const curso = cursoValido(q.get("curso"));
    const datos = jread(path.join(DATA, "torre.json"), {});
    const rows = datos.semana === semanaISO()
      ? Object.values(datos.rows || {}).filter(r => r.curso === curso).map(r => ({ name: aliasDeNombre(r.name), curso: r.curso, piso: r.piso })).sort((a, b2) => b2.piso - a.piso).slice(0, 20)
      : [];
    send(res, 200, { semana: semanaISO(), curso, rows });
  },
  "GET /api/duelo/mis": (req, res, b, u, q) => {
    const quien = u ? jugadorNombre(u) : String(q.get("u") || "").trim().slice(0, 24);
    if (!quien) return send(res, 200, { duelos: [] });
    const lista = Object.values(duelos)
      .filter(d => normName(d.de) === normName(quien) || normName(d.para) === normName(quien))
      .sort((a, b) => b.creado - a.creado).slice(0, 30)
      .map(d => dueloVista(d, quien));
    send(res, 200, { duelos: lista });
  },
  "POST /api/duelo/resultado": (req, res, b, u) => {
    const d = duelos[String((b || {}).id || "")];
    if (!d) return send(res, 404, { error: "Duelo no encontrado" });
    const jugador = jugadorNombre(u, (b || {}).jugador);
    const rol = normName(jugador) === normName(d.de) ? "de" : normName(jugador) === normName(d.para) ? "para" : null;
    if (!rol) return send(res, 403, { error: "No participas en este duelo" });
    if (!partidaAutorizada(d, rol, u, (b || {}).token)) return send(res, 403, { error: "Este duelo se juega desde el dispositivo que lo creó o se unió a él" });
    if (d.res[rol] != null) return send(res, 200, dueloVista(d, jugador));
    d.res[rol] = Math.max(0, Math.min(10, parseInt((b || {}).aciertos, 10) || 0));
    if (d.res.de != null && d.res.para != null) {
      d.estado = "terminado";
      d.ganador = d.res.de === d.res.para ? "" : (d.res.de > d.res.para ? d.de : d.para);
      d.terminado = now();
    }
    saveDuelos();
    send(res, 200, dueloVista(d, jugador));
  },
  "GET /api/duelo/recientes": (req, res, b, u, q) => {
    const desde = parseInt(q.get("desde"), 10) || 0;
    const lista = Object.values(duelos).filter(d => d.estado === "terminado" && d.terminado > desde)
      .sort((a, b) => b.terminado - a.terminado).slice(0, 10)
      .map(d => ({ id: d.id, de: d.de, para: d.para, resDe: d.res.de, resPara: d.res.para, ganador: d.ganador, terminado: d.terminado }));
    send(res, 200, { duelos: lista });
  },
  "POST /api/trivial/crear": (req, res, b, u) => {
    const de = jugadorNombre(u, (b || {}).de);
    const curso = cursoValido((b || {}).curso);
    const propios = Object.values(triviales).filter(t => t.estado === "pendiente" && normName(t.de) === normName(de)).length;
    if (propios >= 30) return send(res, 429, { error: "Tienes demasiadas partidas de trivial abiertas" });
    const codigo = nuevoCodigo();
    const id = idPartida("T");
    triviales[id] = { id, de, para: null, codigo, curso, seed: crypto.randomInt(2147483647), res: {}, estado: "pendiente", ganador: "", creado: now() };
    if (u) triviales[id].deUid = u.id;
    const token = emiteTokenPartida(triviales[id], "de");
    saveTriviales();
    send(res, 200, trivialVista(triviales[id], de, token));
  },
  "POST /api/trivial/unir": (req, res, b, u) => {
    const jugador = jugadorNombre(u, (b || {}).jugador);
    const codigo = String((b || {}).codigo || "").trim().toUpperCase();
    const t = Object.values(triviales).find(x => x.codigo === codigo);
    if (!t) return send(res, 404, { error: "Código no encontrado, revisa las letras" });
    if (normName(t.de) === normName(jugador)) return send(res, 400, { error: "Esa partida es tuya: crea otra o comparte el código" });
    if (t.para != null && normName(t.para) !== normName(jugador)) return send(res, 409, { error: "Ese código ya lo usó " + t.para });
    let token;
    if (t.para == null) { t.para = jugador; if (u) t.paraUid = u.id; token = emiteTokenPartida(t, "para"); saveTriviales(); }
    send(res, 200, trivialVista(t, jugador, token));
  },
  "POST /api/trivial/estado": (req, res, b, u) => {
    const t = triviales[String((b || {}).id || "")] || Object.values(triviales).find(x => x.codigo === String((b || {}).codigo || "").trim().toUpperCase());
    if (!t) return send(res, 404, { error: "Partida no encontrada" });
    const jugador = jugadorNombre(u, (b || {}).jugador);
    const rol = normName(jugador) === normName(t.de) ? "de" : (t.para != null && normName(jugador) === normName(t.para)) ? "para" : null;
    if (!rol) return send(res, 403, { error: "No participas en esta partida" });
    if (!partidaAutorizada(t, rol, u, (b || {}).token)) return send(res, 403, { error: "Esta partida se juega desde el dispositivo que la creó o se unió a ella" });
    if (t.estado === "terminado") return send(res, 200, trivialVista(t, jugador));
    t.res[rol] = { nombre: jugador, wedges: Math.max(0, Math.min(6, parseInt((b || {}).wedges, 10) || 0)), tiradas: Math.max(0, Math.min(200, parseInt((b || {}).tiradas, 10) || 0)), aciertos: Math.max(0, Math.min(200, parseInt((b || {}).aciertos, 10) || 0)), fin: !!(b || {}).fin && (parseInt((b || {}).tiradas, 10) || 0) > 0, ts: now() };
    if (t.res.de && t.res.de.fin && t.res.para && t.res.para.fin && t.estado !== "terminado") {
      t.estado = "terminado";
      if (t.res.de.tiradas === t.res.para.tiradas) t.ganador = t.res.de.aciertos === t.res.para.aciertos ? "" : (t.res.de.aciertos > t.res.para.aciertos ? t.de : t.para);
      else t.ganador = t.res.de.tiradas < t.res.para.tiradas ? t.de : t.para;
    }
    saveTriviales();
    send(res, 200, trivialVista(t, jugador));
  },
  "GET /api/trivial/ver": (req, res, b, u, q) => {
    const codigo = String(q.get("codigo") || "").trim().toUpperCase();
    const quien = u ? jugadorNombre(u) : String(q.get("u") || "").trim().slice(0, 24);
    const t = Object.values(triviales).find(x => x.codigo === codigo);
    if (!t) return send(res, 404, { error: "Partida no encontrada" });
    send(res, 200, trivialVista(t, quien));
  },
  "POST /api/errores": (req, res, b) => {
    if (!rateLimit(req, "errores-beacon", 20, 10 * 60e3)) return send(res, 429, { error: "Demasiados avisos" });
    const tipo = String(b.tipo || "");
    if (!ERRORES_TIPOS.has(tipo) || tipo === "servidor_500") return bad(res, "Tipo no válido");
    cuentaError(tipo, b.ruta);
    send(res, 200, { ok: true });
  },
  "GET /api/admin/errores": (req, res) => {
    if (!adminOk(req)) return send(res, 403, { error: "No autorizado" });
    send(res, 200, erroresResumen());
  },
  "POST /api/admin/login": (req, res, b, u, q, ip) => {
    if (!rateLimit(req, "admin-login", 10, 10 * 60e3)) return send(res, 429, { error: "Demasiados intentos" });
    if (!ENV.ADMIN_TOKEN || !safeEq(String(b.token || ""), ENV.ADMIN_TOKEN)) { audit("admin_login_fail", ip, null); return send(res, 403, { error: "No autorizado" }); }
    setAdminCookie(req, res); audit("admin_login", ip, null);
    send(res, 200, { ok: true });
  },
  "GET /api/admin/stats": (req, res, b, u, q) => {
    if (!adminOk(req)) return send(res, 403, { error: "No autorizado" });
    const us = Object.values(users);
    const act = us.filter(x => activeSub(x)).length;
    const revenue = payments.reduce((s, p) => s + (p.amount || 0), 0);
    const mrr = 0; /* sin planes de pago desde v303 */
    send(res, 200, { users: us.length, founders: us.filter(x => x.founder && !esQA(x.email, x.name)).length, activeSubs: act, mrr, revenue, persistencia: persistenciaEstado(), ultimoVolcado: GH_ULTIMO, payments: payments.slice(-20).reverse() });
  }
};


/* ---------- estáticos: gzip, ETag, caché, protección ---------- */
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon", ".md": "text/plain; charset=utf-8", ".webmanifest": "application/manifest+json", ".sql": "text/plain; charset=utf-8", ".pdf": "application/pdf", ".txt": "text/plain; charset=utf-8" };
/* Lista blanca de estáticos públicos (v297): todo lo demás responde 404,
   incluidos data/, .env*, tools/, sql/, marketing/ y cualquier .md interno. */
const PUBLIC_ROOT = new Set(["/index.html", "/app.html", "/reset.html", "/revisar.html", "/temario-cabo-completo.html", "/cabo.html", "/cabo1.html", "/permanencia.html", "/89b97b48c39e5109136170f551219e89.txt", "/manifest.json", "/sw.js", "/icon.png", "/icon.svg", "/favicon.ico", "/robots.txt", "/sitemap.txt", "/sitemap.xml", "/version.json"]);
const PUBLIC_DIRS = [
  [/^\/css\//, new Set([".css"])],
  [/^\/js\//, new Set([".js"])],
  [/^\/img\//, new Set([".png", ".jpg", ".jpeg", ".webp", ".svg", ".ico", ".gif"])],
  [/^\/legal\//, new Set([".html"])],
  [/^\/pdf\//, new Set([".pdf", ".txt"])]
];
function esPublico(p) {
  if (PUBLIC_ROOT.has(p)) return true;
  const ext = path.posix.extname(p).toLowerCase();
  return PUBLIC_DIRS.some(([re, exts]) => re.test(p) && exts.has(ext));
}
const ADMIN_LOGIN_HTML = "<!DOCTYPE html><html lang=\"es\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>MICABO · Panel interno</title><style>body{font-family:system-ui;background:#0f2c1b;color:#e9e6d8;display:grid;place-items:center;min-height:100vh;margin:0}form{background:#143d26;border:1px solid #2e7d4f;border-radius:14px;padding:22px;width:min(92vw,360px)}h1{font-size:18px;margin:0 0 12px}input{width:100%;box-sizing:border-box;padding:11px;border-radius:9px;border:1px solid #2e7d4f;background:#0f2c1b;color:#e9e6d8;margin-bottom:12px}button{width:100%;padding:11px;border:0;border-radius:9px;background:#c9971f;color:#143d26;font-weight:800;cursor:pointer}p{color:#f0b4ae;min-height:1.2em;font-size:14px}</style></head><body><form id=f><h1>🛡️ Panel interno MICABO</h1><input id=t type=password autocomplete=current-password placeholder=\"Token de administración\" required><button>Entrar</button><p id=e></p></form><script src=\"/js/admin-login.js\"></script></body></html>";
function serveStatic(req, res, pathname, search) {
  let p;
  try { p = decodeURIComponent(pathname); } catch (e) { res.writeHead(400); return res.end("400"); }
  if (/[\u0000-\u001f\u007f]/.test(p)) { res.writeHead(400); return res.end("400"); }
  if (p === "/" || p === "") p = "/index.html";
  p = path.posix.normalize(p);
  if (!p.startsWith("/")) p = "/" + p;
  const noEncontrado = () => { res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }); res.end("404 — no encontrado"); };
  /* panel interno: sin ADMIN_TOKEN no existe; con token, cookie de sesión admin.
     Compatibilidad: el antiguo enlace ?t= correcto entra una vez, deja la
     cookie y redirige a la URL limpia (el token deja de viajar en la URL). */
  if (p === "/revisar.html") {
    if (!ENV.ADMIN_TOKEN) return noEncontrado();
    if (!adminOk(req)) {
      if (search.get("t") && safeEq(search.get("t"), ENV.ADMIN_TOKEN)) {
        setAdminCookie(req, res);
        res.writeHead(302, { Location: "/revisar.html", "Cache-Control": "no-store" });
        return res.end();
      }
      res.writeHead(401, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
      return res.end(ADMIN_LOGIN_HTML);
    }
  } else if (!esPublico(p)) {
    return noEncontrado();
  }
  const file = path.normalize(path.join(ROOT, p));
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) return noEncontrado();
  fs.readFile(file, (err, buf) => {
    if (err) return noEncontrado();
    const etag = '"' + crypto.createHash("sha1").update(buf).digest("hex").slice(0, 20) + '"';
    if (req.headers["if-none-match"] === etag) { res.writeHead(304); return res.end(); }
    const base = path.basename(file);
    const sinCache = path.extname(file) === ".html" || base === "sw.js" || base === "manifest.json"; /* sw.js SIEMPRE revalidado: sin él, los navegadores tardan 1h en ver versiones nuevas */
    const headers = { "Content-Type": MIME[path.extname(file).toLowerCase()] || "application/octet-stream", "Cache-Control": p === "/revisar.html" ? "no-store" : sinCache ? "no-cache" : "public, max-age=3600", ETag: etag, "X-Content-Type-Options": "nosniff" };
    if ((req.headers["accept-encoding"] || "").includes("gzip") && buf.length > 1200 && /text|json|javascript/.test(headers["Content-Type"])) {
      buf = zlib.gzipSync(buf);
      headers["Content-Encoding"] = "gzip";
    }
    headers["Content-Length"] = buf.length;
    res.writeHead(200, headers);
    res.end(buf);
  });
}

/* ---------- servidor ---------- */
const CSP = "default-src 'self'; script-src 'self' https://accounts.google.com; style-src 'self' 'unsafe-inline' https://accounts.google.com; img-src 'self' data: blob: https://www.gstatic.com https://*.googleusercontent.com https://i.ytimg.com; font-src 'self' data:; connect-src 'self' https://accounts.google.com; frame-src https://accounts.google.com https://www.youtube-nocookie.com; frame-ancestors 'self'; worker-src 'self'; manifest-src 'self'; media-src 'self' data: blob:; object-src 'none'; base-uri 'self'; form-action 'self'";
/* lote 5 CSP paso B: scripts inline de landing/reset/revisar/login admin
   movidos a ficheros js/; script-src ya sin 'unsafe-inline'. style-src lo
   conserva (atributos style= y <style> en landing/app): paso C futuro.
   Report-Only ahora mide style-src sin 'unsafe-inline'. */
const CSP_REPORT_ONLY = CSP.replace("style-src 'self' 'unsafe-inline'", "style-src 'self'");
const SEC = { "X-Content-Type-Options": "nosniff", "X-Frame-Options": "SAMEORIGIN", "Referrer-Policy": "strict-origin-when-cross-origin", "Permissions-Policy": "geolocation=(), microphone=(), camera=()", "Content-Security-Policy": CSP, "Content-Security-Policy-Report-Only": CSP_REPORT_ONLY };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://" + (req.headers.host || "localhost"));
  const pathname = url.pathname;
  if (!pathname.startsWith("/api/")) {
    Object.entries(SEC).forEach(([k, v]) => res.setHeader(k, v));
    if (isHttps(req)) res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
    return serveStatic(req, res, pathname, url.searchParams);
  }
  let raw = "", over = false;
  req.on("data", c => { raw += c; if (raw.length > 1e6) { over = true; req.destroy(); } });
  req.on("end", async () => {
    if (over) return;
    const ip = clientIp(req);
    if (!rateLimit(req, "api", 300, 60e3)) return send(res, 429, { error: "Demasiadas peticiones" });
    if (!rateLimit(req, pathname, 30, 60e3)) return send(res, 429, { error: "Demasiadas peticiones a este endpoint" });
    let body = {};
    if (raw && !/webhooks/.test(pathname)) { try { body = JSON.parse(raw); if (!body || typeof body !== "object" || Array.isArray(body)) body = {}; } catch (e) { return bad(res, "JSON no válido"); } }
    /* el webhook de Ko-fi llega urlencoded y parsea su raw dentro */
    const handler = api[req.method + " " + pathname];
    if (!handler) return send(res, 404, { error: "Endpoint no encontrado: " + req.method + " " + pathname });
    if (req.method === "POST" && !/webhooks|verify/.test(pathname) && !sameOrigin(req)) return send(res, 403, { error: "Origen no permitido" });
    const WEBHOOKS = ["POST /api/webhooks/kofi"];
    const PUBLIC = ["GET /api/health", "GET /api/config", "POST /api/register", "POST /api/login", "POST /api/logout", "POST /api/reset-request", "POST /api/reset-confirm", "GET /api/verify", "GET /api/ranking", "GET /api/torre/ranking", "POST /api/beat", "POST /api/google", "POST /api/chat", "GET /api/online", "GET /api/apoyos", "POST /api/checkout", "GET /api/checkout/sid", "POST /api/checkout/confirm", "GET /api/admin/stats", "GET /api/admin/errores", "POST /api/errores", "POST /api/admin/login", "POST /api/duelo/crear", "GET /api/duelo/mis", "POST /api/duelo/resultado", "GET /api/duelo/recientes", "POST /api/duelo/unir", "POST /api/duelo/azar", "POST /api/trivial/crear", "POST /api/trivial/unir", "POST /api/trivial/estado", "GET /api/trivial/ver"].concat(WEBHOOKS);
    const u = userFromReq(req);
    if (!PUBLIC.includes(req.method + " " + pathname) && !u) return send(res, 401, { error: "Sesión no iniciada" });
    if (u && !/login|register|google|logout/.test(pathname)) rotarSesionSiToca(req, res);
    try { await handler(req, res, body, u, url.searchParams, ip, raw); }
    catch (e) { cuentaError("servidor_500", pathname); console.error(e); send(res, 500, { error: "Error interno" }); }
  });
});
server.listen(ENV.PORT, "0.0.0.0", () => {
  log("MICABO producción en :" + ENV.PORT, "· gratis (donaciones voluntarias) · email:", ENV.RESEND_API_KEY ? "RESEND REAL" : "log", "· admin:", ENV.ADMIN_TOKEN ? "token definido" : "SIN token (defínelo en .env)");
});
