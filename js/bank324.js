/* bank324 · TIRO — CABO 1º · 12 preguntas (cti001-cti012)
   FUENTE: temario oficial Cabo ET nov-2025, cabo:2.3 tema 5 Teoría del tiro
   (galon/js/teoria-cabo.js). Solo literal; ángulos no preguntados en el
   banco ni en drafts (comprobado por grep).
   Auditoría: F4/M6/D2 · correctas A3/B3/C3/D3 · fuga ≤3/12 · sin duplicados. */
"use strict";
window.QUESTIONS324 = [
 {
  c: "cabo1", b: "B1", t: "Tiro", d: "F", id: "cti001",
  q: "En el cartucho de arma ligera, la cápsula fulminante se aloja…",
  o: [
   "en el culote, en la parte inferior de la vaina.",
   "en la punta de la bala, tras la envuelta metálica del proyectil macizo.",
   "en el interior de la carga de proyección, mezclada con la pólvora de la vaina.",
   "en el engarce entre la bala y la vaina, visible desde el exterior del cartucho."
  ],
  a: 0,
  x: "«En la parte inferior de la vaina se encuentra el culote, donde se aloja la cápsula fulminante, artificio de dar fuego, para iniciar la carga de proyección».",
  r: "Teoría del tiro · balística interior, cartucho"
 },
 {
  c: "cabo1", b: "B1", t: "Tiro", d: "F", id: "cti002",
  q: "Los proyectiles huecos rompedores actúan…",
  o: [
   "por la fuerza de choque exclusiva de su masa maciza sobre el blanco alcanzado.",
   "por los fragmentos que se producen al detonar su carga explosiva interna.",
   "atravesando blindajes gracias a su núcleo perforante de gran dureza metálica.",
   "dispersando una carga interior de balines esféricos sobre la zona del objetivo."
  ],
  a: 1,
  x: "Proyectiles huecos: «Rompedores, actúan por los fragmentos que se producen». Perforantes atraviesan blindajes y los de metralla llevan balines esféricos.",
  r: "Teoría del tiro · balística interior, proyectiles"
 },
 {
  c: "cabo1", b: "B1", t: "Tiro", d: "F", id: "cti003",
  q: "El punto de caída (S) de la trayectoria es aquel en que…",
  o: [
   "la trayectoria encuentra el blanco o cualquier otro punto del terreno batido.",
   "la línea de mira se dirige al punto visado por los elementos de puntería del arma.",
   "la rama descendente de la trayectoria encuentra el plano horizontal de referencia.",
   "el proyectil abandona el ánima y el arma toma una posición distinta a la inicial."
  ],
  a: 2,
  x: "«Punto de caída (S) es aquel en que la rama descendente de la trayectoria encuentra al plano horizontal».",
  r: "Teoría del tiro · balística exterior"
 },
 {
  c: "cabo1", b: "B1", t: "Tiro", d: "F", id: "cti004",
  q: "La velocidad remanente del proyectil es la que lleva…",
  o: [
   "en el punto de origen, justo al abandonar la boca del arma que lo ha disparado.",
   "en el punto de caída, cuando la rama descendente encuentra el plano horizontal.",
   "en el punto de llegada, al encontrar el blanco o un punto del terreno batido.",
   "en otros puntos de la trayectoria distintos de los anteriores puntos señalados."
  ],
  a: 3,
  x: "«velocidad remanente (en otros puntos de la trayectoria distintos a los anteriores)»: inicial en el origen, de caída y de llegada en sus puntos.",
  r: "Teoría del tiro · balística exterior, velocidades"
 },
 {
  c: "cabo1", b: "B1", t: "Tiro", d: "M", id: "cti005",
  q: "El ángulo de situación es positivo cuando…",
  o: [
   "la línea de situación está por encima de la horizontal de referencia del tiro.",
   "la línea de proyección está por encima de la línea de tiro del arma empleada.",
   "el plano de tiro incide perpendicularmente sobre el plano anterior del objetivo.",
   "la tangente a la trayectoria forma ángulo con la línea de situación del objetivo."
  ],
  a: 0,
  x: "«Ángulo de situación (EPSILON) es el formado por las líneas de situación y horizontal de referencia. Es positivo si la línea de situación está por encima de la horizontal, y negativo en caso contrario».",
  r: "Teoría del tiro · líneas y ángulos"
 },
 {
  c: "cabo1", b: "B1", t: "Tiro", d: "M", id: "cti006",
  q: "Hay tiro de flanco cuando el plano de tiro incide perpendicularmente sobre…",
  o: [
   "el eje mayor del objetivo, conteniéndolo dentro del propio plano de tiro empleado.",
   "el plano posterior del objetivo que se pretende batir con el fuego del arma.",
   "el plano anterior del objetivo, de forma directa y perpendicular a su frente.",
   "una referencia de puntería, al no verse el blanco desde el asentamiento del arma."
  ],
  a: 1,
  x: "«Tiro de flanco, cuando el plano de tiro incide perpendicularmente sobre el plano posterior del objetivo». De frente incide sobre el plano anterior.",
  r: "Teoría del tiro · clasificación según el objetivo"
 },
 {
  c: "cabo1", b: "B1", t: "Tiro", d: "M", id: "cti007",
  q: "El tiro fijante se caracteriza porque…",
  o: [
   "la separación de la trayectoria respecto a la superficie del terreno es escasa.",
   "se realiza sobre un mismo punto, sin variar en absoluto los datos de tiro dados.",
   "los efectos de rasancia en la zona del objetivo son muy escasos en su conjunto.",
   "los disparos se producen sin solución de continuidad sobre el disparador del arma."
  ],
  a: 2,
  x: "«Tiro fijante, cuando los efectos de rasancia en la zona del objetivo son muy escasos». El rasante es el de escasa separación trayectoria-terreno.",
  r: "Teoría del tiro · clasificación según el terreno"
 },
 {
  c: "cabo1", b: "B1", t: "Tiro", d: "M", id: "cti008",
  q: "El tiro repartido es el que se realiza cuando…",
  o: [
   "varias armas disparan simultáneamente sobre el mismo objetivo asignado al fuego.",
   "dos armas automáticas se alternan para lograr la continuidad del tiro sobre el blanco.",
   "se suceden varias concentraciones variando tan solo la dirección del arma empleada.",
   "una unidad reparte el objetivo entre sus armas para batirlo con todas ellas."
  ],
  a: 3,
  x: "«Tiro repartido: el que se realiza cuando una unidad reparte el objetivo entre sus armas».",
  r: "Teoría del tiro · clasificación según el mecanismo"
 },
 {
  c: "cabo1", b: "B1", t: "Tiro", d: "M", id: "cti009",
  q: "El tiro simultáneo se realiza…",
  o: [
   "por varias armas, simultáneamente sobre el mismo objetivo que se debe batir.",
   "por dos armas automáticas que se alternan para mantener la continuidad del fuego.",
   "sobre un mismo punto, sin variar los datos de tiro durante toda la serie de disparos.",
   "variando solo la dirección del arma en un sentido o en otro durante las ráfagas."
  ],
  a: 0,
  x: "«Tiro simultáneo: es el que se realiza por varias armas, simultáneamente sobre el mismo objetivo».",
  r: "Teoría del tiro · clasificación según el mecanismo"
 },
 {
  c: "cabo1", b: "B1", t: "Tiro", d: "M", id: "cti010",
  q: "Los fuegos de alarma tratan de…",
  o: [
   "impedir el paso o la permanencia del enemigo en determinadas zonas del terreno.",
   "obligar al enemigo a emplear en falso las medidas previstas para su defensa.",
   "inutilizar al personal, los medios y las obras de fortificación del enemigo batido.",
   "hacer peligrosa la permanencia en ciertas zonas, dificultando actividad y descanso."
  ],
  a: 1,
  x: "«Alarma: son fuegos rápidos y por sorpresa que tratan de obligar al enemigo a emplear en falso las medidas que para su defensa tenga previstas».",
  r: "Teoría del tiro · balística de efectos, fuegos"
 },
 {
  c: "cabo1", b: "B1", t: "Tiro", d: "D", id: "cti011",
  q: "El ángulo de partida (NU) está formado por las líneas…",
  o: [
   "de tiro y de mira, definidas por los elementos de puntería del arma empleada.",
   "de proyección y de tiro, con signo según cuál quede por encima de la otra línea.",
   "de situación y de proyección, en el origen de la trayectoria del proyectil lanzado.",
   "de situación y horizontal de referencia, positivo si la primera va por encima."
  ],
  a: 2,
  x: "«Ángulo de partida (NU) es el formado por las líneas de situación y de proyección». El de mira es tiro-mira y el de vibración, proyección-tiro.",
  r: "Teoría del tiro · líneas y ángulos"
 },
 {
  c: "cabo1", b: "B1", t: "Tiro", d: "D", id: "cti012",
  q: "La pendiente balística (Pb) es el ángulo formado por el terreno con…",
  o: [
   "la horizontal de referencia, medido en el plano vertical que contiene la trayectoria.",
   "la tangente a la trayectoria en el punto de arribada o llegada sobre el objetivo.",
   "la línea de tiro, prolongación del eje del tubo dispuesta para efectuar el disparo.",
   "la línea de situación, que une el origen de tiro con el objetivo que se desea batir."
  ],
  a: 3,
  x: "«Pendiente balística (Pb) es el ángulo formado por el terreno con la línea de situación». La topográfica (Pt) lo es con la horizontal.",
  r: "Teoría del tiro · líneas y ángulos"
 }
];
/* Contraste id → fuente → literal (cabo:2.3 tema 5, teoria-cabo.js):
   cti001 balística interior «En la parte inferior de la vaina se encuentra el culote, donde se aloja la cápsula fulminante»
   cti002 balística interior «Rompedores, actúan por los fragmentos que se producen»
   cti003 balística exterior «Punto de caída (S) es aquel en que la rama descendente de la trayectoria encuentra al plano horizontal»
   cti004 balística exterior «velocidad remanente (en otros puntos de la trayectoria distintos a los anteriores)»
   cti005 ángulos «Es positivo si la línea de situación está por encima de la horizontal»
   cti006 clasificación «Tiro de flanco, cuando el plano de tiro incide perpendicularmente sobre el plano posterior del objetivo»
   cti007 clasificación «Tiro fijante, cuando los efectos de rasancia en la zona del objetivo son muy escasos»
   cti008 clasificación «Tiro repartido: el que se realiza cuando una unidad reparte el objetivo entre sus armas»
   cti009 clasificación «Tiro simultáneo: es el que se realiza por varias armas, simultáneamente sobre el mismo objetivo»
   cti010 fuegos «Alarma: son fuegos rápidos y por sorpresa que tratan de obligar al enemigo a emplear en falso las medidas»
   cti011 ángulos «Ángulo de partida (NU) es el formado por las líneas de situación y de proyección»
   cti012 ángulos «Pendiente balística (Pb) es el ángulo formado por el terreno con la línea de situación»
   Descartados por ya preguntados: línea de tiro/rasada, tiro tenso/curvo/siega/alternativo,
   hostigamiento/prohibición, distancia normal, error probable, rendimiento/potencia,
   ángulo de vibración, línea de proyección, tiro preciso/correcto/exacto. */
