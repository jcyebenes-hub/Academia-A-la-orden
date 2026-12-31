/* QA v419: estados de sesión coherentes (lógica, sin navegador).
   Simula la regla visible: dentro = usuario o pista confirmada y
   estado != invitado; comprobando sin pista = neutro; invitado =
   Entrar + superficies genéricas. */
"use strict";
const assert = require("assert");
function visible(user, pista, estado) { return !!user || (!!(pista && pista.cuenta) && estado !== "invitado"); }
function cabecera(user, pista, estado) { return visible(user, pista, estado) ? "avatar" : estado === "comprobando" ? "neutro" : "Entrar"; }
function inicio(user, pista, estado) { return visible(user, pista, estado) ? "personal" : estado === "comprobando" ? "comprobando" : "generico"; }
const casos = [
  // [user, pista, estado, cabecera, inicio, nota]
  [{ name: "Jc" }, { cuenta: true, name: "Jc" }, "dentro", "avatar", "personal", "registrado"],
  [null, { cuenta: true, name: "Jc" }, "comprobando", "avatar", "personal", "recargar/volver: pista confirmada, /api/me en vuelo (captura Juan)"],
  [null, { cuenta: true, name: "Jc" }, "sin-conexion", "avatar", "personal", "sin red no se inventa logout"],
  [null, null, "comprobando", "neutro", "comprobando", "sin pista: ni Entrar ni avatar hasta saber"],
  [null, null, "invitado", "Entrar", "generico", "invitado confirmado: sin XP/misiones"],
  [null, { cuenta: true, name: "Jc" }, "invitado", "Entrar", "generico", "logout/caducada: pista ignorada y limpiada"],
  [{ name: "Jc" }, null, "dentro", "avatar", "personal", "sesión válida sin pista (otro dispositivo)"],
];
for (const [u, p, e, cab, ini, nota] of casos) {
  assert.strictEqual(cabecera(u, p, e), cab, nota + " cabecera");
  assert.strictEqual(inicio(u, p, e), ini, nota + " inicio");
  assert.ok(!(cabecera(u, p, e) === "Entrar" && inicio(u, p, e) === "personal"), nota + ": nunca Entrar+personal");
  assert.ok(!(cabecera(u, p, e) === "avatar" && inicio(u, p, e) === "generico"), nota + ": nunca avatar+genérico");
}
// La lógica real servida contiene las piezas de la regla:
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
const cloud = fs.readFileSync(path.join(root, "js/cloud.js"), "utf8");
const app = fs.readFileSync(path.join(root, "js/app.js"), "utf8");
const landing = fs.readFileSync(path.join(root, "js/landing.js"), "utf8");
for (const [src, txt] of [[cloud, "cloudDentroVisible"], [cloud, "sesion-comprobando"], [cloud, "pageshow"], [cloud, "visibilitychange"], [cloud, '"storage"'], [app, "dentroVisible()"], [app, "PERSONALES"], [landing, "pista.cuenta"]])
  assert.ok(src.includes(txt), "falta " + txt);
assert.ok(!cloud.includes('paintChip(); /* v385: pinta ya con la pista local'), "fuera pintado antiguo");
console.log("QA sesión v419: " + casos.length + " estados coherentes OK (registrado/recarga/sin red/neutro/invitado/logout/otro dispositivo)");
