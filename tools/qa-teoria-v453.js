/* QA teoría v453: 3 temas Permanencia ampliados con literal BOE y cobertura
   sin placeholders («en preparación» / teoria nula) en los tres cursos */
"use strict";
const fs = require("fs"), path = require("path");
const root = process.argv[2] || ".";
global.window = {};
const load = f => eval(fs.readFileSync(path.join(root, f), "utf8"));
load("js/temario-perm.js"); load("js/temario-cabo1.js"); load("js/temario.js");
load("js/teoria-idx.js"); load("js/teoria-perm.js"); load("js/teoria-cabo1.js"); load("js/teoria-cabo.js");
let fail = 0;
const chk = (ok, msg) => { console.log((ok ? "OK  " : "FALLO ") + msg); if (!ok) fail++; };
/* 3 temas ampliados: literal y fuente BOE presentes */
const tres = [["perm:1", "2", "BOE-A-2005-18933", "Finalidad"],
              ["perm:1", "3", "BOE-A-2015-10566", "potestad sancionadora"],
              ["perm:2", "6", "BOE-A-2007-6115", "iguales en dignidad humana"]];
for (const [b, t, boe, lit] of tres) {
  const html = ((window.TEORIA || {})[b] || {})[t] || "";
  chk(html.includes("Ampliación contrastada en BOE") && html.includes(boe) && html.includes(lit),
      b + " tema " + t + " ampliado con literal " + boe);
}
/* Cobertura Permanencia 21/21 y Cabo 1º 16/16 sin placeholders */
for (const [course, spec, total] of [["perm", window.TEMARIO_PERM26, 21], ["cabo1", window.TEMARIO_CABO1, 16]]) {
  let n = 0, conTeoria = 0;
  for (const b of spec.bloques) for (const t of b.temas) {
    n++;
    const html = ((window.TEORIA || {})[b.teoriaKey] || {})[t.n] || "";
    const idx = (window.TEORIA_IDX[b.teoriaKey] || []).indexOf(t.n) >= 0;
    if (html.length > 500 && idx && !/en preparación/i.test(html)) conTeoria++;
    else chk(false, course + " " + b.teoriaKey + " tema " + t.n + " sin teoría/índice o placeholder");
  }
  chk(n === total && conTeoria === total, course + " cobertura " + conTeoria + "/" + n + " sin placeholders");
}
/* Cabo: ningún bloque/tema con teoria nula ni «en preparación» en la teoría servida */
const caboTxt = fs.readFileSync(path.join(root, "js/teoria-cabo.js"), "utf8");
chk(!/en preparación/i.test(caboTxt), "cabo teoria-cabo.js sin «en preparación»");
const temarioTxt = ["js/temario.js", "js/temario-perm.js", "js/temario-cabo1.js"]
  .map(f => fs.readFileSync(path.join(root, f), "utf8")).join("\n");
chk(!/teoria\s*:\s*null/.test(temarioTxt), "temarios sin teoria:null");
chk(!/en preparación/i.test(temarioTxt), "temarios sin «en preparación»");
console.log(fail ? "QA TEORÍA v453: " + fail + " fallos" : "QA TEORÍA v453 VERDE");
process.exit(fail ? 1 : 0);
