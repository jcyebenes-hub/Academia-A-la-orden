/* QA v425: primer «Empezar gratis» de la sesión saltaba las tarjetas
   (caché/primera carga): apertura síncrona, intención pendiente en
   sessionStorage que sobrevive a la recarga del SW nuevo y se borra
   al cerrar/elegir, y recarga de actualización diferida con modal. */
const assert = require("assert");
const fs = require("fs");
const app = fs.readFileSync("js/app.js", "utf8");
assert.ok(app.includes('window.APPV = "425"'), "APPV 425");
assert.ok(app.includes("function empezarPendiente(marca)"), "pendiente sessionStorage");
assert.ok(app.includes('sessionStorage.setItem("galon_empezar_pendiente", "1")'), "marca pendiente");
assert.ok(app.includes('if (h === "empezar") { empezarPendiente(true); vHome(); if (!empezarNoReabrir && !$("#empezarBg")) empezarYa(); }'), "apertura síncrona primera carga");
assert.ok(!app.includes('setTimeout(() => { if (location.hash === "#/empezar") empezarYa(); }, 60)'), "sin ventana 60 ms");
assert.ok(app.includes('else if (h === "home" && empezarPendiente()'), "reabre tras recarga SW");
assert.ok((app.match(/empezarPendiente\(false\)/g) || []).length >= 3, "cerrar/test/convocatoria borran pendiente");
assert.ok(app.includes('document.querySelector("#empezarBg")'), "controllerchange difiere con modal abierto");
/* simulación: primera carga -> recarga SW -> reabre; cerrar -> no reaparece */
let pend = false;
const entra = () => { pend = true; return "modal"; };
const recargaSW = hash => (hash === "home" && pend) ? "modal" : "home";
const cierra = () => { pend = false; };
assert.strictEqual(entra(), "modal", "primera vez modal");
assert.strictEqual(recargaSW("home"), "modal", "recarga actualización no se lo come");
cierra();
assert.strictEqual(recargaSW("home"), "home", "tras cerrar no reaparece sola");
assert.strictEqual(entra(), "modal", "segunda vuelta modal");
console.log("qa-empezar-v425 OK");
