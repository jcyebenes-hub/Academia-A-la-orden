/* QA v423 puerta segunda vez: flujo repetido dos veces.
   Invitado agota Cabo -> Cabo 1º/Permanencia siguen con 10; registrado
   comprobando no se trunc; mismo hash repinta; SW no recarga en resultados. */
const assert = require("assert");
const fs = require("fs");
const { decision } = require("../js/puerta.js");
/* contador por curso simulado como en app.js */
const store = {};
const usadas = c => store["puertaUsadas_" + c] || 0;
const quedan = c => Math.max(0, 10 - usadas(c));
for (let vez = 0; vez < 2; vez++) { /* flujo dos veces seguidas */
  for (let i = 0; i < 10; i++) store["puertaUsadas_cabo"] = Math.min(10, usadas("cabo") + 1);
  assert.strictEqual(quedan("cabo"), 0, "Cabo agotado vez " + vez);
  assert.strictEqual(quedan("cabo1"), 10, "Cabo 1º fresco vez " + vez);
  assert.strictEqual(quedan("perm"), 10, "Permanencia fresca vez " + vez);
  assert.strictEqual(decision("test", false, usadas("cabo")), "puerta");
  assert.strictEqual(decision("test", false, usadas("cabo1")), "prueba", "segundo curso abre test");
  assert.strictEqual(decision("test", true, 10), "libre", "registrado nunca puerta");
  store["puertaUsadas_cabo"] = 0; /* ?qa=prueba / nuevo día de QA */
}
const app = fs.readFileSync("js/app.js", "utf8");
assert.ok(app.includes('store.get("puertaUsadas_" + (curso || state.course)'), "contador por curso");
assert.ok(app.includes('store.set("puertaUsadas_" + S.cfg.course'), "cuenta al responder en su curso");
assert.ok(!app.includes('store.set("puertaUsadas", Math.min'), "sin contador global");
assert.ok(app.includes('return est === "invitado"'), "solo invitado confirmado es puerta");
assert.ok(app.includes("cloudSesionLista().then(() => startTest(cfg))"), "startTest espera sesión");
assert.ok(app.includes('irA("#/test")'), "mismo hash repinta test");
assert.ok(app.includes("SIEMPRE abre la ventana de tarjetas"), "v424: empezar abre ventana siempre, agotado o no");
assert.ok(app.includes("const espera = () =>"), "SW espera fuera de resultados");
const cloud = fs.readFileSync("js/cloud.js", "utf8");
assert.ok(cloud.includes("puertaUsadas_perm"), "logout limpia contadores por curso");
assert.ok(app.includes("puertaHoy()") && app.includes("v.d === puertaHoy()"), "prueba por día");
assert.ok(app.includes('irA("#/convocatoria/" + curso)'), "convocatoria exacta del curso marcado");
assert.ok(app.includes("puertaFinSeguir") && app.includes("¡Enhorabuena, Recluta!"), "popup final enhorabuena/seguir");
assert.ok(app.includes("registro en 1 minuto"), "popup registro gratis 1 minuto");
console.log("qa-puerta-v423 OK");
