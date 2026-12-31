#!/usr/bin/env node
"use strict";
/* qa-aviso-v428 · aviso de novedades nunca sobre test/duelo/modal ni
   tras navegar (captura Juan 31-dic: Permanencia sobre Prueba Cabo). */
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const app = fs.readFileSync(path.join(ROOT, "js/app.js"), "utf8");
let fallos = 0;
const ok = (c, m) => { console.log((c ? "✅ " : "❌ ") + m); if (!c) fallos++; };

/* simulación de la regla: solo Inicio, sin navegar/interactuar, sin modal */
const decide = ({ hash, cancelado, modal }) =>
  !cancelado && (hash === "" || hash === "#/home") && !modal;
ok(decide({ hash: "#/home", cancelado: false, modal: false }), "Inicio quieto: el aviso puede salir una vez");
ok(!decide({ hash: "#/test", cancelado: true, modal: false }), "Empezar→Cabo→test rápido: no sale sobre el test");
ok(!decide({ hash: "#/duelo", cancelado: true, modal: false }), "duelo: no sale");
ok(!decide({ hash: "#/home", cancelado: false, modal: true }), "modal Empezar abierto en Inicio: no sale encima");
ok(!decide({ hash: "#/home", cancelado: true, modal: false }), "navegó/interactuó antes: cancelado en esta sesión");
ok(!decide({ hash: "#/convocatoria", cancelado: false, modal: false }), "otra ruta al cargar: ni se programa");

const bloque = app.slice(app.indexOf("function avisoConvocatorias"));
ok(/const enInicio = \(\) => \{ const h = location\.hash \|\| ""; return h === "" \|\| h === "#\/home"; \};/.test(bloque),
  "app.js: solo Inicio (hash vacío o #/home)");
ok(/if \(!enInicio\(\)\) return;/.test(bloque), "app.js: fuera de Inicio ni se programa");
ok(/addEventListener\("hashchange", cancela/.test(bloque) &&
   /addEventListener\("pointerdown", cancela/.test(bloque) &&
   /addEventListener\("keydown", cancela/.test(bloque),
  "app.js: navegar o interactuar antes de disparar lo cancela");
ok(/if \(cancelado \|\| !enInicio\(\)\) return;/.test(bloque),
  "app.js: rechequeo de ruta al disparar, no solo al cargar");
ok(/querySelector\("\.sheet-bg, \[role='dialog'\], \[role='alertdialog'\]"\)/.test(bloque),
  "app.js: con modal/hoja abierta no sale encima");
ok(bloque.indexOf("const cursoActual") > bloque.indexOf("const intenta"),
  "app.js: curso leído al mostrar, no al cargar (no más Permanencia sobre Cabo)");
ok(/sesionComprobando\(\)/.test(bloque) && /cloudSesionLista\(\)\.then/.test(bloque),
  "app.js: espera a /api/me antes de decidir curso");
ok(/const retira = \(\) => \{ window\.removeEventListener\("hashchange", retira\); d\.remove\(\); \};/.test(bloque) &&
   /addEventListener\("hashchange", retira\)/.test(bloque),
  "app.js: visible y navega → se retira, no sigue al test");
ok(/vistos\[cursoActual\] = clave/.test(bloque), "app.js: Entendido sigue marcando visto por curso");

console.log(fallos ? `\n❌ ${fallos} fallos` : "\n✅ QA aviso v428 verde");
process.exit(fallos ? 1 : 0);
