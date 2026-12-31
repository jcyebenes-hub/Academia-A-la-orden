#!/usr/bin/env node
"use strict";
/* qa-aviso-v429 · menores v428: (1) el aviso ni asoma tras la hoja
   Empezar, (2) en Inicio recargado/sesión nueva sale una vez por
   curso no visto (sin cancelación por cualquier toque ni pérdida
   por modal/sesión comprobando al disparar). */
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const app = fs.readFileSync(path.join(ROOT, "js/app.js"), "utf8");
let fallos = 0;
const ok = (c, m) => { console.log((c ? "✅ " : "❌ ") + m); if (!c) fallos++; };

/* simulación de la máquina de estados v429 */
function simula(pasos) {
  let hash = "#/home", modal = false, visto = false, visible = false, mostrado = false, pendiente = true;
  for (const p of pasos) {
    if (p === "toque-inicio") { /* pointerdown/keydown en Inicio: ya no cancela */ }
    else if (p === "dispara") { if (pendiente && hash === "#/home" && !modal && !visto && !mostrado) { visible = true; mostrado = true; pendiente = false; } }
    else if (p === "abre-modal") { modal = true; if (visible) { visible = false; mostrado = false; pendiente = true; } }
    else if (p === "cierra-modal") { modal = false; }
    else if (p === "a-test") { hash = "#/test"; pendiente = false; if (visible) { visible = false; mostrado = false; } }
    else if (p === "a-inicio") { hash = "#/home"; if (!mostrado) pendiente = true; }
    else if (p === "entendido") { if (visible) { visible = false; visto = true; } }
    else if (p === "nueva-sesion") { hash = "#/home"; modal = false; visible = false; mostrado = false; pendiente = true; }
  }
  return { visible, visto };
}
ok(simula(["dispara"]).visible, "sesión nueva en Inicio quieto: sale una vez");
ok(simula(["toque-inicio", "toque-inicio", "dispara"]).visible, "tocar/deslizar en Inicio ya no lo cancela (recarga v428)");
ok(!simula(["abre-modal", "dispara"]).visible, "con modal abierto no sale ni asoma");
ok(simula(["abre-modal", "dispara", "cierra-modal", "dispara"]).visible, "modal al disparar: reintenta y sale al cerrarse en Inicio");
const trasHoja = simula(["dispara", "abre-modal"]);
ok(!trasHoja.visible && !trasHoja.visto, "visible + abre Empezar: retirado en el acto, sin marcar visto (ni franja tras la hoja)");
ok(!simula(["dispara", "abre-modal", "a-test", "dispara"]).visible, "Empezar→test: no le sigue encima");
ok(simula(["dispara", "abre-modal", "cierra-modal", "dispara"]).visible, "cierra Empezar y sigue en Inicio: vuelve a salir (no visto)");
ok(!simula(["a-test", "dispara"]).visible, "navega a test antes de disparar: no sale");
ok(simula(["a-test", "a-inicio", "dispara"]).visible, "vuelve a Inicio: se reprograma y sale una vez");
ok(!simula(["dispara", "entendido", "nueva-sesion", "dispara"]).visible, "visto por curso (Entendido): no repite en sesión nueva");
ok(simula(["dispara", "a-test", "nueva-sesion", "dispara"]).visible, "retirado sin visto: en sesión nueva en Inicio sale");

const bloque = app.slice(app.indexOf("function avisoConvocatorias"));
ok(!/addEventListener\("pointerdown", cancela/.test(bloque) && !/addEventListener\("keydown", cancela/.test(bloque),
  "app.js: fuera la cancelación por cualquier toque/tecla");
ok(/const modalAbierto = \(\) => !!document\.querySelector\("\.sheet-bg, \.micabo-modal-bg, \.bz-bg, \[aria-modal='true'\]"\)/.test(bloque),
  "app.js: modal/hoja detectada por sheet-bg/modal/bz/aria-modal (el aviso no es aria-modal)");
ok(/if \(modalAbierto\(\)\) \{ programa\(700\); return; \}/.test(bloque),
  "app.js: con modal reintenta, no se pierde en la sesión");
ok(/esperaSesionDesde/.test(bloque) && /< 4000/.test(bloque) && /cloudSesionLista\(\)\.then/.test(bloque),
  "app.js: espera a /api/me con tope, una sesión lenta no lo suprime");
ok(/new MutationObserver/.test(bloque) && /if \(modalAbierto\(\)\) \{ observador\.disconnect\(\); observador = null; d\.remove\(\); mostrado = false;/.test(bloque),
  "app.js: observador retira el aviso al abrirse una hoja (ni asoma tras el fondo)");
ok(/window\.addEventListener\("hashchange"/.test(bloque) && /else if \(!mostrado\) programa\(900\)/.test(bloque),
  "app.js: al volver a Inicio se reprograma; fuera, temporizador cortado y retirado");
ok(/if \(enInicio\(\)\) programa\(1200\);/.test(bloque), "app.js: entrando en Inicio se programa (sesión nueva/recarga)");
ok(/vistos\[cursoActual\] = clave/.test(bloque), "app.js: Entendido/Ver sigue marcando visto por curso");
ok(/const cursoActual/.test(bloque) && bloque.indexOf("const cursoActual") > bloque.indexOf("const intenta"),
  "app.js: curso leído al mostrar, no al cargar");

console.log(fallos ? `\n❌ ${fallos} fallos` : "\n✅ QA aviso v429 verde");
process.exit(fallos ? 1 : 0);
