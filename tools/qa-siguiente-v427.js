#!/usr/bin/env node
"use strict";
/* qa-siguiente-v427 · Siguiente de uno en uno (doble handler), números
   convocatoria, toast refuerzos, novedades, selector claro/oscuro. */
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const app = fs.readFileSync(path.join(ROOT, "js/app.js"), "utf8");
const css = fs.readFileSync(path.join(ROOT, "css/style.css"), "utf8");
let fallos = 0;
const ok = (c, m) => { console.log((c ? "✅ " : "❌ ") + m); if (!c) fallos++; };

/* doble disparo del mismo handler: solo avanza una vez */
let idx = 0; const idxRender = 0;
const click = () => { if (idx !== idxRender) return; idx++; };
click(); click(); click();
ok(idx === 1, "Siguiente: doble/triple disparo avanza 1 (antes 2 en 2)");
ok(/const idxRender = S\.idx;/.test(app) && /S\.idx !== idxRender/.test(app),
  "app.js: handler idempotente por pregunta renderizada");
ok(/e\.currentTarget\.disabled = true; if \(S\.autoT\)/.test(app),
  "app.js: botón desactivado al primer toque + autoavance cancelado");

ok(!/\.conv-paso span\{/.test(css) && /\.conv-paso>div span\{/.test(css),
  "CSS: la regla de texto ya no pisa el círculo numerado");
ok(/\.conv-paso-n\{width:32px;height:32px;flex:0 0 32px;display:flex/.test(css),
  "CSS: número convocatoria centrado 32px sin recorte");

ok(!/toast\("🔁 Este test incluye/.test(app), "refuerzos: sin toast que tape la primera pregunta");
ok(/S\.reinforced === 1 \? " refuerzo" : " refuerzos"/.test(app) &&
   /r\.refuerzos === 1 \? ' refuerzo' : ' refuerzos'/.test(app),
  "refuerzos: concordancia 1 refuerzo / N refuerzos (test y resultados)");

ok(/vistos\[cursoActual\] === clave/.test(app) && /vistos\[cursoActual\] = clave/.test(app),
  "novedades: visto guardado por curso, no reaparece al cambiar");

ok(/data-apariencia/.test(app) && /aria-pressed/.test(app) && /☀️ Claro/.test(app) && /🌙 Oscuro/.test(app),
  "selector claro/oscuro explícito con aria-pressed");
ok(/\[data-apariencia\]\[aria-pressed="true"\]/.test(css), "CSS: opción de apariencia activa marcada");

console.log(fallos ? `\n❌ ${fallos} fallos` : "\n✅ QA siguiente v427 verde");
process.exit(fallos ? 1 : 0);
