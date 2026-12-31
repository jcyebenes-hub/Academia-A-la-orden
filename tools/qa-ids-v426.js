#!/usr/bin/env node
"use strict";
/* qa-ids-v426 · batería 50/curso (Alumnos de prueba): ids únicos en TODOS
   los bancos (incl. formato JSON "id":), pv138 sin opciones repetidas y
   una sola correcta, etiquetas residuales fusionadas por curso. */
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
global.window = {};
for (const f of fs.readdirSync(path.join(ROOT, "js")).filter(f => /^bank\d+\.js$/.test(f)))
  eval(fs.readFileSync(path.join(ROOT, "js", f), "utf8"));
const qs = [];
for (const k in window) if (Array.isArray(window[k])) qs.push(...window[k]);
let fallos = 0;
const ok = (cond, msg) => { console.log((cond ? "✅ " : "❌ ") + msg); if (!cond) fallos++; };

const ids = {};
qs.forEach(q => { ids[q.id] = (ids[q.id] || 0) + 1; });
const dup = Object.keys(ids).filter(id => ids[id] > 1);
ok(!dup.length, `ids únicos: ${qs.length} preguntas de bancos, duplicados: ${dup.join(",") || "ninguno"}`);
ok(qs.filter(q => /^c1e30[1-9]$|^c1e31[0-2]$/.test(q.id)).length === 12, "bank325 renombrado a c1e301-c1e312 (12)");
ok(qs.filter(q => /^c1e00[1-9]$|^c1e01[0-2]$/.test(q.id)).length === 12, "bank26 conserva c1e001-c1e012 (12)");

const pv = qs.find(q => q.id === "pv138");
ok(!!pv && new Set(pv.o).size === 4, "pv138: 4 opciones distintas");
ok(!!pv && pv.o[pv.a] === "Ley 40/2015, de 1 de octubre — régimen jurídico del sector público",
  "pv138: correcta única Ley 40/2015 RJSP (a=" + (pv && pv.a) + ")");

const malformadas = qs.filter(q => !q.qs && (!q.o || q.o.length !== 4 || new Set(q.o).size !== 4 ||
  !(q.a >= 0 && q.a < 4) || !q.x)); /* ofi24 es contenedor qs, no pregunta */
ok(!malformadas.length, `malformadas (opciones repetidas/sin explicación): ${malformadas.map(q => q.id).join(",") || "ninguna"}`);

/* fusión de etiquetas residuales: misma lógica que js/app.js */
const app = fs.readFileSync(path.join(ROOT, "js/app.js"), "utf8");
ok(/perm: \{ "DyD": "Derechos y deberes", "RJSP": "PAC"/.test(app), "app.js fusiona residuales de Permanencia");
ok(/"Seguridad en las FAS": "Seguridad Nacional"/.test(app) &&
   /"Primeros auxilios": "Físicas", "Transmisiones": "Doctrina"/.test(app),
  "app.js: Seguridad/Primeros auxilios/Transmisiones a su tema mayor");
ok(/cabo: \{ "Armamento": "Armamento y tiro", "Tiro": "Armamento y tiro"/.test(app),
  "app.js mantiene fusión de Cabo (Tiro/NBQ ya fusionados en vista)");

console.log(fallos ? `\n❌ ${fallos} fallos` : "\n✅ QA ids v426 verde");
process.exit(fallos ? 1 : 0);
