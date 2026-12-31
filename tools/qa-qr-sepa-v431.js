/* QA v431 QR SEPA: payload EPC exacto + matriz/SVG + cableado en Apoya.
   La decodificación independiente (jsQR) se hizo al construir el lote:
   3/5/10/7,50/500 € decodifican al payload exacto. */
const fs = require("fs"), assert = require("assert");
global.window = {};
require("../js/qr-sepa.js");
const Q = window.MICABO_QR_SEPA;
assert(Q, "MICABO_QR_SEPA");
for (const [n, imp] of [[3, "3.00"], [5, "5.00"], [10, "10.00"], [7.5, "7.50"], [500, "500.00"]]) {
  const esperado = ["BCD", "002", "1", "SCT", "", "Juan Carlos Yebenes Avila",
    "ES5520803826333040083857", "EUR" + imp, "", "", "Café MICABO"].join("\n");
  assert.strictEqual(Q.payload(n), esperado, "payload " + n);
  const m = Q.matrix(esperado);
  assert.strictEqual(m.length, 41, "matriz V6");
  assert(m.every(r => r.length === 41 && r.every(v => v === 0 || v === 1)), "matriz binaria");
  assert(Q.svg(n, 232).includes("<svg"), "svg " + n);
}
assert.strictEqual(Q.payload(0), null);
assert.strictEqual(Q.payload(501), null);
/* IBAN mod-97 */
const iban = Q.iban, reord = iban.slice(4) + iban.slice(0, 4);
let resto = 0;
for (const ch of reord) resto = (resto * (ch >= "A" ? 100 : 10) + (ch >= "A" ? ch.charCodeAt(0) - 55 : +ch)) % 97;
assert.strictEqual(resto, 1, "IBAN mod-97");
const app = fs.readFileSync(__dirname + "/../js/app.js", "utf8");
for (const s of ["sepaQr", "sepaCopIban", "Copiar IBAN", "btnSepa", "abrirSepa",
  "Apoya MICABO", "apoya-opciones", "¿En qué se gasta tu apoyo?",
  "transferencia SEPA", "sin ventajas", 'window.APPV = "431"'])
  assert(app.includes(s), "app.js: " + s);
assert(app.indexOf("btnBizum") < app.indexOf("btnSepa"), "Bizum y SEPA como opciones");
assert(!app.includes("Copiar importe") && !app.includes("Copiar concepto"), "modales sin copiar importe/concepto");
const landing = fs.readFileSync(__dirname + "/../js/landing-2.js", "utf8");
assert(!landing.includes("Copiar importe") && !landing.includes("Copiar concepto"), "landing sin copiar importe/concepto");
const html = fs.readFileSync(__dirname + "/../app.html", "utf8");
assert(html.includes("js/qr-sepa.js?v=431"), "app.html carga qr-sepa");
assert(html.indexOf("qr-sepa.js") < html.indexOf("js/app.js"), "qr-sepa antes que app.js");
const sw = fs.readFileSync(__dirname + "/../sw.js", "utf8");
assert(sw.includes("alaorden-v431") && sw.includes("js/qr-sepa.js"), "sw v431 + qr-sepa");
console.log("qa-qr-sepa-v431 OK");
