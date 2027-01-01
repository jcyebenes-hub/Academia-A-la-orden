/* QA teoría Permanencia/Cabo 1º: cobertura 21/21 y 16/16, índice y loader por curso */
"use strict";
const fs = require("fs"), path = require("path");
const root = process.argv[2] || ".";
global.window = {};
const load = f => eval(fs.readFileSync(path.join(root, f), "utf8"));
load("js/temario-perm.js"); load("js/temario-cabo1.js");
load("js/teoria-idx.js"); load("js/teoria-perm.js"); load("js/teoria-cabo1.js");
let fail = 0;
const chk = (ok, msg) => { console.log((ok ? "OK  " : "FALLO ") + msg); if (!ok) fail++; };
for (const [course, spec, total] of [["perm", window.TEMARIO_PERM26, 21], ["cabo1", window.TEMARIO_CABO1, 16]]) {
  let n = 0, conTeoria = 0;
  for (const b of spec.bloques) {
    chk(b.teoriaKey === course + ":" + b.n, course + " bloque " + b.n + " teoriaKey=" + b.teoriaKey);
    for (const t of b.temas) {
      n++;
      const html = ((window.TEORIA || {})[b.teoriaKey] || {})[t.n] || "";
      const idx = (window.TEORIA_IDX[b.teoriaKey] || []).indexOf(t.n) >= 0;
      if (html.length > 500 && idx) conTeoria++;
      else chk(false, course + " " + b.teoriaKey + " tema " + t.n + " sin teoría/índice");
    }
  }
  chk(n === total && conTeoria === total, course + " cobertura " + conTeoria + "/" + n + " temas con teoría");
}
const app = fs.readFileSync(path.join(root, "js/app.js"), "utf8");
chk(app.includes('"js/teoria-perm.js"') && app.includes('"js/teoria-cabo1.js"') && app.includes('"js/teoria-cabo.js"'), "loader por curso en app.js");
chk(app.includes("__teoCargados"), "loader no recarga ni se queda en «trayendo»");
console.log(fail ? "QA TEORÍA: " + fail + " fallos" : "QA TEORÍA VERDE");
process.exit(fail ? 1 : 0);
