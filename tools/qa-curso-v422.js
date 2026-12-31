/* QA v422: ?qa=prueba reinicia prueba, ?curso= repinta sin recargar,
   FAB Dudas sin tocar tarjeta de Crear cuenta hasta 900px */
const assert = require("assert");
const fs = require("fs");
const app = fs.readFileSync("js/app.js", "utf8");
assert.ok(app.includes('qa === "prueba"') && app.includes('store.set("puertaUsadas", 0)'), "?qa=prueba reinicia la prueba invitado");
assert.ok(app.includes("if (cambiaCurso(q))") && app.includes("window.render(); /* sin recargar"), "?curso= aplica y repinta sin recargar");
assert.ok(!app.includes("if (!conCuenta && state.course !== q) cambiaCurso(q)"), "clic explícito Abrir el curso manda también con cuenta");
const css = fs.readFileSync("css/style.css", "utf8");
assert.ok(css.includes("@media(max-width:900px)") && css.includes('body[data-ruta="cuenta"] .curso-cards{margin-right:72px}'), "hueco FAB en Crear cuenta hasta 900px");
assert.ok(css.includes('body[data-ruta="cuenta"] .chat-fab-txt{display:none}'), "FAB compacto en cuenta");
console.log("qa-curso-v422 OK");
