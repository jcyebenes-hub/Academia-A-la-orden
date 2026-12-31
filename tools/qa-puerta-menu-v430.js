/* QA v430 puerta en todo el menú (orden Juan 31-dic):
   invitado solo portada/inicio, convocatorias, clases de muestra,
   prueba 10 vía Empezar ya y Apoya siempre. Resto -> puerta.
   Dos vueltas seguidas, invitado y registrado. */
const assert = require("assert");
const fs = require("fs");
const { decision, LIBRES } = require("../js/puerta.js");

const LIBRES_ESPERADAS = ["home", "convocatoria", "temario", "clases", "leccion", "cuenta", "apoya", "puerta", "empezar"];
assert.deepStrictEqual(LIBRES, LIBRES_ESPERADAS, "libres exactas v430");

/* todas las rutas del router + menú portada/app */
const TODAS = ["home", "empezar", "entrenar", "entrenar/examen", "entrenar/temario", "tema", "bloque",
  "fallos", "test", "results", "stats", "temario", "seguimiento", "clases", "leccion/cabo:1:1",
  "convocatoria", "convocatoria/cabo", "ranking", "baremo", "rincon", "asistente/cabo", "tramita",
  "fisicas", "mas", "ajustes", "cards", "exams", "plan", "duelo", "trivial", "logros", "diario",
  "custom", "srs", "maraton", "relevo", "torre", "esquemas", "normas", "biblio", "consulta",
  "apoya", "cuenta", "perfil", "puerta"];
for (let vez = 0; vez < 2; vez++) {
  for (const r of TODAS) {
    const base = r.split("/")[0];
    const esperado = LIBRES_ESPERADAS.includes(base) ? "libre" : (base === "test" ? "prueba" : "puerta");
    assert.strictEqual(decision(r, false, 0), esperado, `invitado vez${vez} ${r}`);
    assert.strictEqual(decision(r, true, 10), "libre", `registrado vez${vez} ${r} nunca puerta`);
  }
  /* prueba agotada: test también puerta; apoya/convocatoria/muestra siguen libres */
  assert.strictEqual(decision("test", false, 10), "puerta");
  for (const r of ["apoya", "convocatoria", "temario", "clases", "empezar", "cuenta"])
    assert.strictEqual(decision(r, false, 10), "libre", r + " libre aun agotada");
}

const app = fs.readFileSync("js/app.js", "utf8");
/* muestra limitada: 3 por curso, lección no muestra bloqueada */
assert.ok(app.includes("function muestraClaves(curso)"), "muestraClaves");
assert.ok(app.includes('.slice(0, 3)'), "3 clases de muestra por curso");
assert.ok(app.includes('!esClaseMuestra(h.split("leccion/")[1])'), "lección no muestra -> puerta");
assert.ok(app.includes("Clases de muestra") && app.includes("El temario entero, con cuenta gratis"), "temario invitado solo muestra");
assert.ok(app.includes("Tres clases por curso, sin cuenta"), "clases invitado solo muestra");
assert.ok(!app.includes("Ver todas las clases"), "sin ver todas como invitado");
/* test invitado solo vía Empezar/prueba */
assert.ok(app.includes("!cfg.pruebaPuerta"), "startTest invitado exige pruebaPuerta");
assert.ok((app.match(/pruebaPuerta: true/g) || []).length >= 4, "prueba marcada en Empezar/inicio/puerta/final");
/* ventana amable con apoya siempre + apariencia */
assert.ok(app.includes("Esto se abre con tu cuenta gratuita"), "ventana amable");
assert.ok(app.includes('href="#/apoya">☕ Apoya el proyecto</a>'), "apoya siempre en puerta");
assert.ok(app.includes("data-puerta-apariencia"), "claro/oscuro accesible sin cuenta");
assert.ok(!app.includes('href="#/ranking">Ranking</a>'), "sin ranking libre en inicio/puerta invitado");
/* sesión comprobando no destella muestra/entero */
assert.ok(app.includes('"temario", "clases", "leccion"'), "espera sesión en rutas muestra");
const index = fs.readFileSync("index.html", "utf8");
assert.ok(index.includes('href="app.html#/apoya"'), "apoya en menú portada");
assert.ok(index.includes('href="app.html#/convocatoria"'), "convocatorias en menú portada");
/* seguimiento: temario completo/tramita/consulta/ranking/alertas */
for (const r of ["tramita", "tramita/cabo", "asistente/perm", "consulta", "ranking", "mas", "stats"])
  assert.strictEqual(decision(r, false, 0), "puerta", r + " bloqueada invitado (Alertas BOD vive en Más)");
const chat = fs.readFileSync("js/chat.js", "utf8");
assert.ok(chat.includes("chatInvitado()") && chat.includes('location.hash = "#/puerta"'), "Dudas/Consulta FAB tras registro");
assert.ok(!app.includes("Cafetera en instalación"), "sin cafetera inconsistente con Bizum");
assert.ok(app.includes("Invitar a un café · 3 € por Bizum"), "café Bizum coherente en Más/Apoya");
console.log("qa-puerta-menu-v430 OK (2 vueltas, " + TODAS.length + " rutas)");
