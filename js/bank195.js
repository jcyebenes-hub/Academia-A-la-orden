/* bank195 · CABO 2.2 ORIENTACIÓN/NAVEGACIÓN + 2.3 G-36 — 12 preguntas (ctg001-ctg012)
   FUENTE: temario oficial Cabo ET nov-2025 (js/teoria-cabo.js, cabo:2.2 temas 2 y 3;
   cabo:2.3 tema 2 «Fusil de asalto HK G-36»).
   Huecos: Orientación 18, Navegación 21, G-36 19. Sin duplicar cto/ctr/car ni ar01-ar09.
   Auditoría: F4/M6/D2 · correctas A3/B3/C3/D3 · fuga ≤3/12 · ids ctg libres. */
"use strict";
window.QUESTIONS195 = [
 {
  c: "cabo", b: "C2", t: "Topografía", d: "F", id: "ctg001",
  q: "En la brújula, para reconocer el extremo de la aguja que señala el Norte magnético, esa mitad suele ir…",
  o: [
   "pintada de color, normalmente en rojo.",
   "sin pintar, igual que la mitad que señala el Sur.",
   "marcada con una flecha grabada en la caja exterior.",
   "cubierta por el limbo graduado de la brújula."
  ],
  a: 0,
  x: "Temario Cabo, 2.2 tema 2: «Para conocer el extremo de la aguja que marca el Norte Magnético, la mitad de la aguja que lo señala suele estar pintada de color, normalmente en rojo». La mayoría de modelos llevan además marcas luminiscentes para uso nocturno.",
  r: "Temario Cabo · 2.2 Tema 2 (brújula y Norte magnético)"
 },
 {
  c: "cabo", b: "C2", t: "Topografía", d: "M", id: "ctg002",
  q: "Para usar correctamente la brújula al orientarse y medir un rumbo hacia el Norte, hay que hacerlo…",
  o: [
   "apoyada sobre el vehículo, para que quede bien nivelada.",
   "lejos de vehículos, masas metálicas o líneas eléctricas de alta tensión, en posición horizontal.",
   "en vertical, para que la aguja gire con total libertad sobre su soporte.",
   "junto a una masa metálica o un vehículo, que refuerzan la atracción de la aguja imantada y hacen la medición más precisa."
  ],
  a: 1,
  x: "Temario Cabo, 2.2 tema 2: «la utilización correcta de la brújula requiere hacerlo lejos de vehículos, masas metálicas o líneas eléctricas de alta tensión, colocándola en posición horizontal a fin de que pueda girar con total libertad la aguja sobre su soporte».",
  r: "Temario Cabo · 2.2 Tema 2 (orientación con brújula)"
 },
 {
  c: "cabo", b: "C2", t: "Topografía", d: "F", id: "ctg003",
  q: "Orientación nocturna por la Luna: cuando está llena, a las 24 horas señala la dirección…",
  o: [
   "Este, igual que a las 18 horas en fase creciente.",
   "Oeste, igual que a las 6 horas en cuarto menguante.",
   "Sur, entre el Este de las 18 y el Oeste de las 6.",
   "Norte, igual que a las 6 horas en fase creciente."
  ],
  a: 2,
  x: "Temario Cabo, 2.2 tema 2: «Cuando la Luna está llena, a las 18, las 24 y las 6 horas señalará, respectivamente, el Este, el Sur y el Oeste». Es un procedimiento de muy poca aproximación.",
  r: "Temario Cabo · 2.2 Tema 2 (orientación por la Luna)"
 },
 {
  c: "cabo", b: "C2", t: "Topografía", d: "D", id: "ctg004",
  q: "El rumbo de una dirección AB es de 70º. Su rumbo inverso, el de la dirección opuesta BA medido desde el Norte magnético, será de…",
  o: [
   "70º, porque el rumbo no cambia al invertir el sentido.",
   "160º, sumando un ángulo recto al rumbo directo.",
   "290º, restando un ángulo recto al rumbo directo.",
   "250º, porque ambos rumbos difieren en un ángulo llano."
  ],
  a: 3,
  x: "Temario Cabo, 2.2 tema 2: «el rumbo de una dirección y el rumbo inverso de la misma, difieren en un ángulo llano (180°, 200g o 3200ºº)». 70º + 180º = 250º.",
  r: "Temario Cabo · 2.2 Tema 2 (rumbo inverso y Norte magnético)"
 },
 {
  c: "cabo", b: "C2", t: "Topografía", d: "F", id: "ctg005",
  q: "Navegación con mapa y brújula: si el punto final es visible desde el inicial, basta con…",
  o: [
   "dividir el recorrido en tramos numerados en orden creciente, midiendo la orientación y la longitud de cada uno de ellos.",
   "introducir en la brújula el rumbo correspondiente e identificar el punto final.",
   "recorrer la distancia medida sin mirar el punto final.",
   "estudiar el mapa hasta elegir referencias intermedias."
  ],
  a: 1,
  x: "Temario Cabo, 2.2 tema 3: «Si el punto final es visible desde el inicial, bastará con introducir en la brújula el rumbo correspondiente a la orientación determinada y materializarlo sobre el terreno, identificando el punto final». Los tramos son para cuando no es visible.",
  r: "Temario Cabo · 2.2 Tema 3 (navegación, punto final visible)"
 },
 {
  c: "cabo", b: "C2", t: "Topografía", d: "M", id: "ctg006",
  q: "En la navegación por tramos, para medir sobre el terreno la distancia de un tramo pueden emplearse…",
  o: [
   "solo el podómetro, por ser el único método reglamentario.",
   "la declinación y la convergencia de la hoja empleada.",
   "el podómetro, el paso talonado o la velocidad de marcha.",
   "únicamente la velocidad de marcha, sin otros procedimientos."
  ],
  a: 2,
  x: "Temario Cabo, 2.2 tema 3: «Para medir esta distancia podemos emplear distintos métodos: podómetro, paso talonado, velocidad de marcha o cualquier otro procedimiento de medición de distancias».",
  r: "Temario Cabo · 2.2 Tema 3 (navegación por tramos)"
 },
 {
  c: "cabo", b: "C2", t: "Topografía", d: "M", id: "ctg007",
  q: "El itinerario elegido para navegar con mapa debe estar basado en…",
  o: [
   "la línea recta entre el punto inicial y el final, sin necesidad de referencias identificables en el terreno durante el recorrido.",
   "los caminos más anchos, aunque no se identifiquen en el terreno.",
   "una serie de puntos cualesquiera, enlazados en cualquier orden.",
   "una serie de puntos que coincidan con referencias claramente identificables en el terreno."
  ],
  a: 3,
  x: "Temario Cabo, 2.2 tema 3: «El itinerario elegido debe estar basado en una serie de puntos que coincidirán con referencias claramente identificables en el terreno y que, enlazándolos entre sí, nos llevarán desde el punto inicial al final».",
  r: "Temario Cabo · 2.2 Tema 3 (navegación e itinerario)"
 },
 {
  c: "cabo", b: "C2", t: "Topografía", d: "M", id: "ctg008",
  q: "La navegación consiste en orientarse para desplazarse de un punto a otro; los medios que facilitan la información son…",
  o: [
   "el mapa, la brújula o una combinación de ellos, y también métodos expeditos de orientación.",
   "únicamente el mapa, sin ningún otro medio de orientación ni método expedito que facilite información sobre el terreno.",
   "solo los métodos expeditos, porque el mapa no da información.",
   "la brújula en exclusiva, prescindiendo siempre del mapa."
  ],
  a: 0,
  x: "Temario Cabo, 2.2 tema 3: «La navegación consiste en orientarse para poder desplazarse de un punto a otro del terreno… podemos disponer de unos medios que nos van a facilitar información, como el mapa, la brújula o una combinación de ellos, y también podemos utilizar métodos expeditos de orientación».",
  r: "Temario Cabo · 2.2 Tema 3 (navegación, generalidades)"
 },
 {
  c: "cabo", b: "C2", t: "Armamento y tiro", d: "F", id: "ctg009",
  q: "En el fusil G-36, las tres posiciones de la aleta del seguro son…",
  o: [
   "«S» tiro a tiro, «T» seguro y «R» ráfagas.",
   "«S» seguro, «T» ráfagas y «R» tiro a tiro.",
   "«S» seguro, «T» tiro a tiro y «R» ráfagas.",
   "«S» ráfagas, «T» tiro a tiro y «R» seguro."
  ],
  a: 2,
  x: "Temario Cabo, 2.3 tema 2: la aleta del seguro del G-36 «puede moverse a tres posiciones: “S” = Seguro… “T” = Tiro a tiro… “R” = Ráfagas». Está colocada a los dos lados de la empuñadura.",
  r: "Temario Cabo · 2.3 Tema 2 (fusil G-36, aleta del seguro)"
 },
 {
  c: "cabo", b: "C2", t: "Armamento y tiro", d: "M", id: "ctg010",
  q: "Con el culatín del fusil G-36 plegado y encajado en el desviador de vainas…",
  o: [
   "la longitud queda reducida en 120 mm y no puede dispararse.",
   "la longitud no varía, porque el culatín solo se abate.",
   "la ventana de expulsión de vainas queda tapada por el culatín plegado y el arma no puede ser disparada en esa posición.",
   "la longitud queda reducida en 240 mm y el arma puede ser disparada."
  ],
  a: 3,
  x: "Temario Cabo, 2.3 tema 2: con el culatín plegado del G-36, «la longitud del fusil queda reducida en 240 mm, y el arma puede ser disparada porque la ventana de expulsión de vainas queda libre».",
  r: "Temario Cabo · 2.3 Tema 2 (fusil G-36, culatín plegable)"
 },
 {
  c: "cabo", b: "C2", t: "Armamento y tiro", d: "M", id: "ctg011",
  q: "El visor óptico integrado en el asa de transporte del fusil G-36 tiene unos aumentos de…",
  o: [
   "1,5x en la versión del Ejército de Tierra y 3x en la de la Armada.",
   "3x en la versión del Ejército de Tierra y 1,5x en la de la Armada.",
   "4x en ambas versiones, Ejército de Tierra y Armada.",
   "1x, sin aumento, en ambas versiones del fusil."
  ],
  a: 0,
  x: "Temario Cabo, 2.3 tema 2, datos técnicos del G-36: «Visor óptico. Aumentos: ET = 1,5 x. FN = 3 x». El visor va integrado en el asa de transporte, junto al alza mecánica de emergencia.",
  r: "Temario Cabo · 2.3 Tema 2 (fusil G-36, visor óptico)"
 },
 {
  c: "cabo", b: "C2", t: "Armamento y tiro", d: "D", id: "ctg012",
  q: "La palanca de montar del fusil G-36 puede girarse hacia el lateral izquierdo o derecho del arma para…",
  o: [
   "bloquear el cierre en posición abierta tras el último disparo.",
   "que el arma pueda ser utilizada por diestros y zurdos.",
   "extraer el percutor sin necesidad de herramientas.",
   "plegar el culatín encajándolo en el desviador de vainas."
  ],
  a: 1,
  x: "Temario Cabo, 2.3 tema 2: «A la parte superior del cierre se une la palanca de montar, que puede girarse hacia el lateral izquierdo o derecho del arma para que esta pueda ser utilizada por diestros y zurdos».",
  r: "Temario Cabo · 2.3 Tema 2 (fusil G-36, palanca de montar)"
 }
];

/* CONTRASTE (literal localizado por grep en js/teoria-cabo.js, cabo:2.2 temas 2-3 y cabo:2.3 tema 2):
   ctg001 → 2.2 T2 → «la mitad de la aguja que lo señala suele estar pintada de color, normalmente en rojo»
   ctg002 → 2.2 T2 → «lejos de vehículos, masas metálicas o líneas eléctricas de alta tensión, colocándola en posición horizontal»
   ctg003 → 2.2 T2 → «Cuando la Luna está llena, a las 18, las 24 y las 6 horas señalará, respectivamente, el Este, el Sur y el Oeste»
   ctg004 → 2.2 T2 → «el rumbo de una dirección y el rumbo inverso de la misma, difieren en un ángulo llano (180°…)»
   ctg005 → 2.2 T3 → «Si el punto final es visible desde el inicial, bastará con introducir en la brújula el rumbo correspondiente»
   ctg006 → 2.2 T3 → «podómetro, paso talonado, velocidad de marcha o cualquier otro procedimiento de medición de distancias»
   ctg007 → 2.2 T3 → «una serie de puntos que coincidirán con referencias claramente identificables en el terreno»
   ctg008 → 2.2 T3 → «como el mapa, la brújula o una combinación de ellos, y también podemos utilizar métodos expeditos de orientación»
   ctg009 → 2.3 T2 → «“S” = Seguro… “T” = Tiro a tiro… “R” = Ráfagas»
   ctg010 → 2.3 T2 → «la longitud del fusil queda reducida en 240 mm, y el arma puede ser disparada»
   ctg011 → 2.3 T2 → «Visor óptico. Aumentos: ET = 1,5 x. FN = 3 x»
   ctg012 → 2.3 T2 → «puede girarse hacia el lateral izquierdo o derecho del arma para que esta pueda ser utilizada por diestros y zurdos»
   Descartados por ya preguntados: calibre/cargador/cadencia/peso/toma de gases del G-36 (ar01-ar09). */
