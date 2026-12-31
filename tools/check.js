#!/usr/bin/env node
/* check.js · comprobador previo a cualquier PR.
   Uso:  npm run check
   Salida: VERDE (todo bien) o lista de problemas con fichero y línea.
   No modifica nada: solo lee. */
"use strict";
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const problemas = [];
const avisos = [];
let comprobados = 0;

const rel = p => path.relative(ROOT, p);

/* ---------- 1 · sintaxis de todos los .js ---------- */
function jsFiles(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name === ".git" || e.name === "pdf") continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) jsFiles(p, acc);
    else if (e.name.endsWith(".js")) acc.push(p);
  }
  return acc;
}

for (const f of jsFiles(ROOT)) {
  try {
    execFileSync(process.execPath, ["--check", f], { stdio: "pipe" });
    comprobados++;
  } catch (err) {
    problemas.push(`SINTAXIS · ${rel(f)} → ${String(err.stderr || err).split("\n")[0]}`);
  }
}

/* ---------- 2 · rutas del router ---------- */
const app = fs.readFileSync(path.join(ROOT, "js/app.js"), "utf8");
const conocidas = new Set();
for (const m of app.matchAll(/h\s*===\s*"([a-z0-9\-]+)"/g)) conocidas.add(m[1]);
for (const m of app.matchAll(/h\.indexOf\("([a-z0-9\-]+)\/?"\)/g)) conocidas.add(m[1]);

const fuentesUI = ["js/app.js", "index.html", "app.html", "js/chat.js", "js/tutor.js"]
  .filter(f => fs.existsSync(path.join(ROOT, f)));

const usadas = new Set();
for (const f of fuentesUI) {
  const txt = fs.readFileSync(path.join(ROOT, f), "utf8");
  for (const m of txt.matchAll(/#\/([a-z0-9\-]+)/g)) usadas.add(m[1]);
}

const dinamicas = new Set(["test", "results", "leccion"]); // dependen de estado, no de ruta fija
const rotas = [...usadas].filter(r => !conocidas.has(r) && !dinamicas.has(r));
/* las rutas declaradas dentro de trainDefs() (apartados de Entrenar) también valen */
const defs = (app.match(/k:\s*"([a-z0-9\-]+)"/g) || []).map(x => x.replace(/k:\s*"|"/g, ""));
defs.forEach(k => conocidas.add("entrenar/" + k));
if (rotas.length) problemas.push(`RUTAS · enlaces que no existen en el router: ${rotas.join(", ")}`);

/* ---------- 3 · bancos de preguntas ---------- */
const ids = new Map();
let nPreguntas = 0;
for (const f of fs.readdirSync(path.join(ROOT, "js")).filter(f => /^bank\d+\.js$/.test(f))) {
  const txt = fs.readFileSync(path.join(ROOT, "js", f), "utf8");
  for (const m of txt.matchAll(/\bid"?\s*:\s*["']([^"']+)["']/g)) { /* v426: también "id": JSON, antes invisible (3499 de 4848) */
    nPreguntas++;
    if (ids.has(m[1])) problemas.push(`DUPLICADO · id "${m[1]}" en js/${f} y js/${ids.get(m[1])}`);
    else ids.set(m[1], f);
  }
  // cada pregunta debe tener 4 opciones declaradas
  const bloques = txt.split(/\bid"?\s*:\s*["']/).slice(1);
  bloques.forEach((b, i) => {
    /* contenedor de examen oficial (p. ej. id:"ofi24" con qs:[...] en bank3.js):
       no es una pregunta y no lleva opciones propias; sus preguntas se revisan
       como bloques siguientes. Sin esto, el aviso era un falso positivo. */
    if (/\bqs"?\s*:\s*\[/.test(b)) return;
    const nOps = (b.match(/\b(?:o|opciones)"?\s*:\s*\[/g) || []).length;
    if (nOps !== 1) avisos.push(`BANCO · js/${f}: pregunta #${i + 1} sin array de opciones reconocible`);
  });
}

/* ---------- 3b · corpus del chat (lote 5: sin ejecutar bancos) ---------- */
try {
  const { construirCorpus, hashCorpus } = require("./corpus-seguro");
  const { corpus, errores } = construirCorpus(ROOT);
  errores.forEach(e => problemas.push(`CORPUS · banco no extraíble sin ejecutar código: ${e}`));
  const cj = path.join(ROOT, "corpus-chat.json");
  if (!fs.existsSync(cj)) problemas.push("CORPUS · falta corpus-chat.json: ejecuta node tools/generar-corpus.js");
  else {
    const d = JSON.parse(fs.readFileSync(cj, "utf8"));
    if (d.total !== corpus.length || d.hash !== hashCorpus(corpus))
      problemas.push(`CORPUS · corpus-chat.json caducado (${d.total} vs ${corpus.length} preguntas): ejecuta node tools/generar-corpus.js`);
  }
} catch (e) { problemas.push("CORPUS · " + e.message); }
if (/new Function|eval\s*\(/.test(fs.readFileSync(path.join(ROOT, "server.js"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "")))
  problemas.push("SEGURIDAD · server.js ejecuta código dinámico (new Function/eval): prohibido desde el lote 5");
for (const f of ["index.html", "app.html", "reset.html", "revisar.html"]) {
  const t = fs.readFileSync(path.join(ROOT, f), "utf8");
  if (/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>/.test(t))
    problemas.push(`CSP · script inline ejecutable en ${f}: muévelo a js/ (script-src sin unsafe-inline, lote 5)`);
}

/* ---------- 4 · secretos ---------- */
const patrones = [
  /rnd_[A-Za-z0-9]{20,}/, /ghp_[A-Za-z0-9]{30,}/,
  /github_pat_[A-Za-z0-9_]{30,}/, /AIza[0-9A-Za-z_-]{30,}/, /sk-[A-Za-z0-9]{20,}/,
  /* v288: pasarelas, bots, nube y claves privadas */
  /(?:sk|rk)_live_[A-Za-z0-9]{16,}/, /whsec_[A-Za-z0-9]{16,}/,
  /\b\d{8,10}:[A-Za-z0-9_-]{35}\b/, /AKIA[0-9A-Z]{16}/,
  /xox[baprs]-[A-Za-z0-9-]{10,}/, /glpat-[A-Za-z0-9_-]{16,}/,
  /eyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/,
  /BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY/
];
/* v288: escanear todo el texto del repo (no solo JS/HTML), salvo datos y binarios */
function textFiles(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".git", "pdf", "img", "data"].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) textFiles(p, acc);
    else if (/\.(js|html|css|md|json|ya?ml|txt|sql|example)$/i.test(e.name) ||
             [".gitignore", ".env.example"].includes(e.name)) acc.push(p);
  }
  return acc;
}
for (const f of textFiles(ROOT)) {
  if (f === __filename) continue; /* este fichero contiene los patrones */
  if (!fs.existsSync(f)) continue;
  const txt = fs.readFileSync(f, "utf8");
  for (const re of patrones) {
    const m = txt.match(re);
    if (m) problemas.push(`SECRETO · posible clave en ${rel(f)}: ${m[0].slice(0, 6)}… (revócala ya)`);
  }
}

/* v288: la red de seguridad es .gitignore; si deja de cubrir lo sensible, problema */
const giPath = path.join(ROOT, ".gitignore");
const gi = fs.existsSync(giPath) ? fs.readFileSync(giPath, "utf8") : "";
for (const linea of [".env", "data/"]) {
  if (!gi.split(/\r?\n/).some(l => l.trim() === linea)) {
    problemas.push(`GITIGNORE · falta la línea "${linea}" (riesgo de subir secretos/datos)`);
  }
}

/* ---------- 5 · coherencia de versión ---------- */
const appv = (app.match(/window\.APPV\s*=\s*"(\d+)"/) || [])[1];
const sw = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
const cache = (sw.match(/alaorden-v(\d+)/) || [])[1];
if (appv && cache && appv !== cache) {
  problemas.push(`VERSIÓN · APPV=${appv} pero sw.js cachea alaorden-v${cache}`);
}
for (const f of ["index.html", "app.html"]) {
  const t = fs.readFileSync(path.join(ROOT, f), "utf8");
  if (!/style\.css\?v=\d+/.test(t)) avisos.push(`CACHÉ · ${f} sin ?v= en style.css`);
}
/* v359: css/style.css llegó a publicarse sobrescrito con una página de error
   503 (1.307 bytes) y la app quedó sin estilos. Guarda de cordura: */
{
  const css = fs.readFileSync(path.join(ROOT, "css", "style.css"), "utf8");
  if (css.length < 20000 || /<html|Backend\.max_conn|Error 503/i.test(css) ||
      !/\.tabbar\{[^}]*position:fixed/.test(css) || !/html\.dark/.test(css)) {
    problemas.push(`CSS · css/style.css no parece el diseño completo (${css.length} bytes): no publicar`);
  }
}

/* ---------- 6 · ficheros que no deberían estar ---------- */
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".git"].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else {
      const st = fs.statSync(p);
      const enPdf = rel(p).startsWith("pdf" + path.sep);
      if (/\.pdf$/i.test(p) && !enPdf) {
        problemas.push(`BINARIO · PDF fuera de pdf/: ${rel(p)}`);
      }
      if (st.size > 8 * 1024 * 1024 && !/\.(png|jpg|webp)$/i.test(p)) {
        avisos.push(`TAMAÑO · ${rel(p)} pesa ${(st.size / 1048576).toFixed(1)} MB`);
      }
    }
  }
};
walk(ROOT);

/* ---------- salida ---------- */
console.log("");
console.log("── MICABO · comprobación previa ─────────────────────────");
console.log(`   ficheros JS revisados : ${comprobados}`);
console.log(`   preguntas detectadas  : ${nPreguntas}`);
console.log(`   rutas conocidas       : ${conocidas.size}`);
console.log(`   versión               : ${appv || "?"} (cache ${cache || "?"})`);
console.log("──────────────────────────────────────────────────────────");

if (problemas.length) {
  console.log("\n❌ PROBLEMAS (hay que arreglarlos antes del PR):");
  problemas.forEach(p => console.log("   • " + p));
}
if (avisos.length) {
  console.log("\n⚠️  Avisos (no bloquean, revísalos):");
  avisos.slice(0, 20).forEach(a => console.log("   · " + a));
  if (avisos.length > 20) console.log(`   … y ${avisos.length - 20} más`);
}
if (!problemas.length) {
  console.log("\n✅ VERDE. Puedes abrir el Pull Request.\n");
  process.exit(0);
} else {
  console.log(`\n❌ ${problemas.length} problema(s). El PR no debe abrirse hasta resolverlos.\n`);
  process.exit(1);
}
