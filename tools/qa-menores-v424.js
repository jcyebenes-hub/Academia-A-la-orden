/* QA v424 menores reverificación v423:
   1) «Siguiente» saltó Q4 una vez (doble toque / toque en vuelo contra
      el avance automático): guarda de 300 ms entre navegaciones.
   2) Pie «Curso:» desfasado al elegir Cabo desde «Seguir probando»:
      insignia, pie y vista se sincronizan al instante en paso2. */
const assert = require("assert");
const fs = require("fs");
const app = fs.readFileSync("js/app.js", "utf8");

/* guarda anti-salto presente y aplicada en Siguiente/Anterior/números */
assert.ok(app.includes("function navTestOk()"), "guarda navTestOk");
assert.ok(app.includes("ahora - S.navT < 300"), "ventana 300 ms");
assert.ok(app.includes('const bn = $("#bNext"); if (bn) bn.onclick = () => { if (!navTestOk()) return;'), "Siguiente con guarda");
assert.ok(app.includes('$("#bPrev").onclick = () => { if (S.idx > 0 && navTestOk())'), "Anterior con guarda");
assert.ok(app.includes("if (i === S.idx || !navTestOk()) return;"), "números con guarda");
/* el avance automático y el tiempo por pregunta marcan la guarda:
   un toque pensado para la pregunta anterior no se come la nueva */
assert.ok(app.includes("S.navT = Date.now(); S.idx++; vTest(); } /* v424: marca la guarda"), "avance automático marca guarda");
assert.ok((app.match(/S\.navT = Date\.now\(\); S\.idx\+\+/g) || []).length >= 2, "auto + perQ marcan guarda");

/* simulación de la guarda: doble toque y toque tras avance automático */
let navT = 0;
const ok = ahora => { if (navT && ahora - navT < 300) return false; navT = ahora; return true; };
assert.strictEqual(ok(1000), true, "primer Siguiente avanza");
assert.strictEqual(ok(1100), false, "doble toque 100 ms después NO salta otra");
assert.strictEqual(ok(1400), true, "toque deliberado posterior sí avanza");
navT = 5000; /* avance automático repinta Q4 */
assert.strictEqual(ok(5050), false, "toque en vuelo no se come Q4");
assert.strictEqual(ok(5400), true, "tras la ventana, Siguiente normal");

/* pie/vista sincronizados al elegir curso en Empezar ya / Seguir probando */
assert.ok(app.includes('toast("Curso: " + COURSES[curso].name);'), "pie Curso al instante en paso2");
const paso2 = app.slice(app.indexOf("const paso2 = curso =>"), app.indexOf("const paso2 = curso =>") + 900);
assert.ok(paso2.includes("paintChips()"), "insignia de curso repintada en paso2");
assert.ok(paso2.includes("empezarNoReabrir = true"), "vista de debajo repintada sin reabrir ventana");
assert.ok(app.includes('window.APPV = "424"'), "APPV 424");
/* Empezar ya: tarjetas siempre (invitado/registrado, curso elegido o
   no, prueba agotada o no, recarga/cambio, dos vueltas) */
assert.ok(!app.includes('if (cursoGuardado() && !(esInvitadoPuerta() && puertaQuedan(state.course) === 0)) { irA("#/entrenar"); return; }'),
  "empezarYa ya no salta la ventana con curso guardado");
assert.ok(app.includes('if (h === "empezar") { vHome(); if (!empezarNoReabrir)'),
  "ruta #/empezar abre tarjetas al entrar explícito");
assert.ok(app.includes("¿Qué vas a estudiar?") && app.includes("data-empezar-curso"), "paso1 tarjetas de curso");
assert.ok(app.includes('id="empezarTest"') && app.includes('id="empezarConv"'), "paso2 test/convocatoria");
assert.ok(app.includes("· tu curso"), "curso guardado marcado en su tarjeta");
assert.ok(app.includes("prueba: ") && app.includes("prueba agotada hoy"), "estado prueba por curso en tarjeta invitado");
assert.ok((app.match(/id="goEmpezarYa"/g) || []).length >= 2, "botón Empezar ya invitado y registrado");
assert.ok(app.includes("const ge2 = $\"#goEmpezarYa\"); if (ge2) ge2.onclick = empezarYa;") ||
          app.includes('ge2.onclick = empezarYa'), "registrado abre la ventana");
/* dos vueltas: la ventana se recrea limpia cada vez (old.remove + paso1) */
assert.ok(app.includes('const old = $("#empezarBg"); if (old) old.remove();'), "segunda vuelta sin ventana duplicada");
/* modal dos pasos: ventana 3 cursos -> ventana test/convocatoria,
   lanza exacto lo elegido en todos los estados */
assert.ok(app.includes('["cabo", "cabo1", "perm"].map(id =>'), "ventana con los tres cursos");
assert.ok(app.includes('$$("[data-empezar-curso]").forEach(b => b.onclick = () => paso2(b.getAttribute("data-empezar-curso")));'),
  "paso1 -> paso2 con el curso marcado");
assert.ok(app.includes('startTest({ course: curso, filter: "all", n: Math.max(1, puertaQuedan(curso))'),
  "test invitado del curso elegido");
assert.ok(app.includes('startTest({ course: curso, filter: "all", n: 10, mode: "study", label: "Test rápido" })'),
  "test registrado del curso elegido");
assert.ok(app.includes('irA("#/convocatoria/" + curso)'), "convocatoria exacta del curso elegido");
assert.ok(app.includes('$("#empezarCambiar").onclick = paso1;'), "cambiar vuelve a la ventana de cursos");
/* portada/Permanencia/no reaparece */
const index = fs.readFileSync("index.html", "utf8");
assert.ok(index.includes('href="app.html#/empezar">Empieza hoy'), "promo portada al modal, no a Entrenar");
assert.ok(index.includes('id="heroCta" href="app.html#/empezar"'), "Empezar gratis portada al modal");
assert.ok(app.includes('history.replaceState(null, "", "#/home")'), "ruta limpia: recargar/volver no reabre la hoja");
assert.ok(app.includes("empezarNoReabrir"), "guarda anti-reapertura");
assert.ok(app.includes('if (location.hash === "#/empezar") empezarYa();'), "modal solo si sigues en la ruta explícita");
const cloud = fs.readFileSync("js/cloud.js", "utf8");
assert.ok(cloud.includes("refresca Inicio"), "curso cuenta Permanencia refresca inicio");
assert.ok(cloud.includes('store.set("cursoPreguntado_" + user.id, 1); /* v424'), "onboarding elegido no reaparece");
console.log("qa-menores-v424 OK");
