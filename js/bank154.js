/* bank154 · ARMAMENTO — CABO (bloque 2.3) · 10 preguntas (ar151-ar160) · d=F/M/D
   FUENTE: temario oficial Cabo ET nov-2025 (js/teoria-cabo.js, cabo:2.3): pistola HK USP (tema 3)
   y ametralladora MG-42/MG 1A3 (tema 4). Complementa las que ya había, que dejaban ambos temas
   en 5 y 7 preguntas frente a las 19 del fusil G-36.
   Auditoría: 4 opciones · sin fugas · sin duplicados. */
"use strict";
window.QUESTIONS154 = [
 {
  c: "cabo", b: "C1", t: "Armamento y tiro", d: "F", id: "ar151",
  q: "¿Qué calibre emplea la pistola HK USP reglamentaria?",
  o: [
   "9 × 19 mm Parabellum.",
   "5,56 × 45 mm.",
   "7,62 × 51 mm.",
   "12,70 mm."
  ],
  a: 0,
  x: "La USP del temario es de calibre 9 × 19 mm Parabellum, con velocidad inicial del proyectil de 360 m/s y alcance eficaz de 50 metros. El 5,56 es del fusil G-36 y el 7,62 de la ametralladora.",
  r: "Temario Cabo · Bloque 9 T3 (USP · características)"
 },
 {
  c: "cabo", b: "C1", t: "Armamento y tiro", d: "M", id: "ar152",
  q: "¿Cuál es la autonomía de fuego de la pistola USP?",
  o: [
   "8 disparos.",
   "15 disparos.",
   "20 disparos.",
   "30 disparos."
  ],
  a: 1,
  x: "La USP tiene una capacidad de cargador de 15 cartuchos, es decir, una autonomía de fuego de 15 disparos. Los cargadores de 20 o 30 son de armas largas, no de la pistola reglamentaria.",
  r: "Temario Cabo · Bloque 9 T3 (USP · capacidad)"
 },
 {
  c: "cabo", b: "C1", t: "Armamento y tiro", d: "M", id: "ar153",
  q: "El desbloqueo de la pistola USP se produce por…",
  o: [
   "un sistema de gases que empuja la corredera.",
   "un corto retroceso basculante del cañón, de unos 3 mm, con sistema de amortiguación.",
   "un cierre por cerrojo manual que acciona el tirador.",
   "un muelle de aguja percutora que libera el cañón."
  ],
  a: 1,
  x: "El temario describe el acerrojamiento de la USP como «semirrígido por interposición del bloque de la recámara», con «desbloqueo por corto retroceso basculante del cañón (unos 3 mm) con sistema de amortiguación». No hay fuerza exterior que efectúe el desbloqueo: por eso el acerrojamiento es semirrígido.",
  r: "Temario Cabo · Bloque 9 T3 (USP · funcionamiento)"
 },
 {
  c: "cabo", b: "C1", t: "Armamento y tiro", d: "D", id: "ar154",
  q: "¿Qué significa que la USP es de simple y doble acción?",
  o: [
   "Que puede disparar en semiautomático y en automático.",
   "Que en doble acción el disparador arma y libera el martillo, y en simple acción solo lo libera.",
   "Que tiene dos cargadores de distinta capacidad.",
   "Que puede usarse con una mano o con las dos."
  ],
  a: 1,
  x: "«Se dice doble acción cuando accionando el disparador se arma y se libera el martillo». En simple acción el martillo ya está armado y el disparador solo lo libera. La USP combina ambos modos, y de ahí que tenga martillo a la vista y sistema de desamartillado.",
  r: "Temario Cabo · Bloque 9 T3 (USP · doble acción)"
 },
 {
  c: "cabo", b: "C1", t: "Armamento y tiro", d: "M", id: "ar155",
  q: "¿Para qué sirve el sistema de desamartillado de la USP?",
  o: [
   "Para bloquear la corredera en posición retrasada.",
   "Para liberar el martillo sin que golpee la aguja percutora.",
   "Para expulsar el cargador de forma rápida.",
   "Para regular la fuerza del disparador."
  ],
  a: 1,
  x: "«Se entiende por desamartillado la acción de liberar el martillo sin que éste golpee la aguja percutora». Es una operación de seguridad: deja el arma con el martillo abatido y el primer disparo en doble acción.",
  r: "Temario Cabo · Bloque 9 T3 (USP · desamartillado)"
 },
 {
  c: "cabo", b: "C1", t: "Armamento y tiro", d: "M", id: "ar156",
  q: "El armazón de la pistola USP está fabricado en…",
  o: [
   "acero forjado de una sola pieza.",
   "polímero integral con refuerzos de acero inoxidable.",
   "aluminio anodizado con insertos de titanio.",
   "fibra de carbono sobre chasis de acero."
  ],
  a: 1,
  x: "«El armazón está fabricado en polímero integral, mediante inyección en un molde, de una mezcla de plástico poliamídico y fibra de vidrio. Lleva refuerzos de acero inoxidable para darle fortaleza adicional y equilibrar el peso del arma».",
  r: "Temario Cabo · Bloque 9 T3 (USP · armazón)"
 },
 {
  c: "cabo", b: "C1", t: "Armamento y tiro", d: "M", id: "ar157",
  q: "La ametralladora MG-42 (MG 1A3) emplea munición de…",
  o: [
   "5,56 × 45 mm.",
   "9 × 19 mm.",
   "7,62 × 51 mm.",
   "12,70 × 99 mm."
  ],
  a: 2,
  x: "La MG-42/MG 1A3 dispara 7,62 × 51 mm, la munición de ametralladora ligera y media del ET. El 5,56 corresponde a las armas individuales y a la ametralladora ligera de pelotón.",
  r: "Temario Cabo · Bloque 9 T4 (MG-42 · munición)"
 },
 {
  c: "cabo", b: "C1", t: "Armamento y tiro", d: "D", id: "ar158",
  q: "La MG-42 (MG 1A3) no dispone de regulador de cadencia. ¿De qué depende entonces la cadencia de tiro?",
  o: [
   "Del peso del proyectil utilizado.",
   "Del reglaje del muelle recuperador, que hace el armero.",
   "De la posición del arma sobre el bípode.",
   "Del número de disparos que el tirador acciona por ráfaga."
  ],
  a: 3,
  x: "El temario recoge que la MG-42 (MG 1A3) no tiene regulador de cadencia: esta se determina por el número de disparos que el tirador acciona en cada ráfaga. Es una ametralladora de cadencia muy alta y ese es el modo de administrarla.",
  r: "Temario Cabo · Bloque 9 T4 (MG-42 · cadencia)"
 },
 {
  c: "cabo", b: "C1", t: "Armamento y tiro", d: "F", id: "ar159",
  q: "¿Cuál es la ametralladora ligera del pelotón en calibre 5,56 × 45 mm?",
  o: [
   "La MG4.",
   "La MG-42 (MG 1A3).",
   "La Browning M2.",
   "La HK USP."
  ],
  a: 0,
  x: "La ametralladora ligera de pelotón en 5,56 × 45 mm es la MG4. La MG-42 (MG 1A3) es de 7,62 y la Browning M2 es una ametralladora pesada de 12,70.",
  r: "Temario Cabo · Bloque 9 T4 (ametralladoras del ET)"
 },
 {
  c: "cabo", b: "C1", t: "Armamento y tiro", d: "D", id: "ar160",
  q: "¿Qué es la «puesta a cero» de un arma?",
  o: [
   "El reglaje de los órganos de puntería para que la línea de mira coincida con el punto de impacto.",
   "La limpieza completa del ánima antes de disparar.",
   "El vaciado del cargador al terminar el ejercicio de tiro.",
   "La comprobación del número de serie del arma."
  ],
  a: 0,
  x: "Poner a cero un arma consiste en reglar sus órganos de puntería en el polígono para que el punto de mira y el punto de impacto coincidan a la distancia de referencia. Sin puesta a cero, el arma agrupa, pero no donde se apunta.",
  r: "Temario Cabo · Bloque 9 (puesta a cero)"
 }
];
