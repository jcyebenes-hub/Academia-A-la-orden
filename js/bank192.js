/* bank192 · ESCUADRA Y EQUIPO + ARMAMENTO — CABO (bloque C2) · 12 preguntas (cea001-cea012) · d=F4/M6/D2
   FUENTE: temario oficial Cabo ET nov-2025 (js/teoria-cabo.js): cabo:2.1 tema 2
   «Instrucción táctica. Escuadra/Equipo» (cea001-cea006) y cabo:2.3 temas 1, 2 y 5
   «Normas generales», «Fusil de asalto HK G-36» y «Teoría del tiro» (cea007-cea012).
   Huecos cubiertos: Escuadra y equipo 21 y Armamento 17 preguntas. Ángulos nuevos frente a
   ee001-ee021 y q19-q22/n131-n135/arm001-arm008, sin repetir formaciones, calibres ni cadencias.
   Auditoría: 4 opciones · correctas A3/B3/C3/D3 · fuga ≤3/12 · sin duplicados. */
"use strict";
window.QUESTIONS192 = [
 {
  c: "cabo", b: "C2", t: "Escuadra y equipo", d: "F", id: "cea001",
  q: "Según el temario, la escuadra está compuesta por…",
  o: [
   "un cabo y tres soldados.",
   "un cabo y cinco soldados, además del conductor del vehículo asignado.",
   "un sargento y dos cabos, con los soldados que asigne el jefe de pelotón.",
   "dos cabos y cuatro soldados, uno de ellos como tirador de ametralladora."
  ],
  a: 0,
  x: "Temario Cabo, 2.1 tema 2: entre las características de la escuadra, «Está compuesta por un cabo y tres soldados». Es la unidad elemental de la Infantería y uno de los elementos del pelotón de fusiles.",
  r: "Temario Cabo · 2.1 Tema 2 (composición de la escuadra)"
 },
 {
  c: "cabo", b: "C2", t: "Escuadra y equipo", d: "M", id: "cea002",
  q: "En la escuadra, la acción de mando se ejerce mediante…",
  o: [
   "órdenes escritas del jefe de pelotón, transmitidas por el enlace de la compañía.",
   "la voz, señales, gestos y la actitud de su jefe.",
   "la radio de la escuadra y los partes de situación al escalón superior.",
   "el ejemplo personal únicamente, sin necesidad de dar órdenes en combate."
  ],
  a: 1,
  x: "Temario Cabo, 2.1 tema 2: «La acción de Mando se ejerce mediante la voz, señales, gestos y la actitud de su jefe». Actúa en el marco del pelotón de fusiles, de cuyo jefe recibe misiones.",
  r: "Temario Cabo · 2.1 Tema 2 (acción de mando)"
 },
 {
  c: "cabo", b: "C2", t: "Escuadra y equipo", d: "F", id: "cea003",
  q: "El jefe de escuadra es el responsable de…",
  o: [
   "la instrucción de todo el pelotón y del mantenimiento de sus vehículos.",
   "el enlace con la compañía y la redacción de los partes de novedades.",
   "la moral, disciplina e instrucción de su unidad, así como del estado del material.",
   "la administración de la unidad, la custodia de la documentación reservada y el archivo de la misma."
  ],
  a: 2,
  x: "Temario Cabo, 2.1 tema 2: «Es el responsable de la moral, disciplina e instrucción de su unidad, así como del estado del material». Además velará por un constante enlace con el jefe de pelotón.",
  r: "Temario Cabo · 2.1 Tema 2 (misiones del jefe de escuadra)"
 },
 {
  c: "cabo", b: "C2", t: "Escuadra y equipo", d: "D", id: "cea004",
  q: "En movimiento nocturno, además de vigilar su sector asignado, el penúltimo de la escuadra debe…",
  o: [
   "marchar con los primeros elementos y guiar a la unidad por el itinerario.",
   "distribuir los medios de visión nocturna entre todos los componentes.",
   "ocupar posiciones sucesivas para proteger al elemento de reconocimiento.",
   "comprobar constantemente su enlace con el último."
  ],
  a: 3,
  x: "Temario Cabo, 2.1 tema 2: «Es importante que el penúltimo, además de vigilar su sector asignado, compruebe constantemente su enlace con el último. Este vigilará constantemente la retaguardia de la unidad».",
  r: "Temario Cabo · 2.1 Tema 2 (movimiento nocturno)"
 },
 {
  c: "cabo", b: "C2", t: "Escuadra y equipo", d: "M", id: "cea005",
  q: "La formación en hilera de la escuadra es idónea, entre otros casos, para…",
  o: [
   "la infiltración y la utilización de itinerarios estrechos.",
   "ejecutar el asalto y franquear crestas y divisorias del terreno.",
   "cruzar zonas muy despejadas o batidas por el fuego enemigo.",
   "obtener la máxima potencia de fuego al frente en el avance por saltos."
  ],
  a: 0,
  x: "Temario Cabo, 2.1 tema 2: la hilera es apta para «Utilización de itinerarios estrechos», «Franqueamiento de puntos de paso obligado» y «Es idóneo para la infiltración», además de facilitar la acción del mando.",
  r: "Temario Cabo · 2.1 Tema 2 (formación en hilera)"
 },
 {
  c: "cabo", b: "C2", t: "Escuadra y equipo", d: "D", id: "cea006",
  q: "Toda patrulla con misión de reconocimiento se puede organizar formando los elementos de…",
  o: [
   "vanguardia, grueso y retaguardia, con un enlace permanente con la compañía.",
   "mando y enlace, reconocimiento y observación, y seguridad y apoyo.",
   "asalto, apoyo de fuegos y reserva, según la entidad de la patrulla.",
   "observación, escucha y transmisiones, reforzados por una escuadra de fusiles."
  ],
  a: 1,
  x: "Temario Cabo, 2.1 tema 2: «Mando y enlace, para la dirección de la acción. Reconocimiento y observación, para la ejecución de la misión. Seguridad y apoyo, para ofrecer protección a los componentes de la patrulla».",
  r: "Temario Cabo · 2.1 Tema 2 (elementos de la patrulla)"
 },
 {
  c: "cabo", b: "C2", t: "Armamento", d: "M", id: "cea007",
  q: "En el fusil G36 E están fabricados de material sintético altamente resistente…",
  o: [
   "el cañón, el cierre de cabeza giratoria y el sistema de toma de gases.",
   "el visor óptico, el asa de transporte y las guías en cola de milano.",
   "el cajón de los mecanismos, la empuñadura, el culatín plegable y el guardamanos.",
   "la bayoneta, el apagallamas, el soporte del lanzagranadas acoplado y la guía de la bayoneta."
  ],
  a: 2,
  x: "Temario Cabo, 2.3 tema 2: «El cajón de los mecanismos, la empuñadura, el culatín plegable y el guardamanos están fabricados de material sintético altamente resistente, resultando un arma muy ligera».",
  r: "Temario Cabo · 2.3 Tema 2 (fusil HK G-36)"
 },
 {
  c: "cabo", b: "C2", t: "Armamento", d: "F", id: "cea008",
  q: "Los cargadores de petaca del fusil G36 E…",
  o: [
   "solo pueden emplearse de uno en uno, sin acoplarlos entre sí.",
   "se alimentan por cinta, como los de la ametralladora de la escuadra.",
   "deben sustituirse por cargadores curvos en el tiro de ráfagas.",
   "pueden acoplarse unos a otros."
  ],
  a: 3,
  x: "Temario Cabo, 2.3 tema 2: «El arma se alimenta mediante cargadores de petaca de 30 cartuchos, que pueden acoplarse unos a otros».",
  r: "Temario Cabo · 2.3 Tema 2 (alimentación del G-36)"
 },
 {
  c: "cabo", b: "C2", t: "Armamento", d: "F", id: "cea009",
  q: "Antes del empleo del arma, en caso de fallos y averías y antes de la limpieza se deberá comprobar que…",
  o: [
   "el arma está descargada, se ha retirado el sistema de alimentación, está libre la recámara y en el cañón no hay ningún cuerpo extraño.",
   "el arma tiene el cargador puesto y un cartucho en la recámara, lista para el disparo inmediato.",
   "el seguro está en posición de ráfagas y el visor óptico correctamente reglado para el tiro.",
   "la munición es del calibre correspondiente, el arma conserva todos sus componentes perfectamente ensamblados y el seguro está puesto."
  ],
  a: 0,
  x: "Temario Cabo, 2.3 tema 1: «se deberá comprobar, que: El arma está descargada, Se ha retirado el sistema de alimentación, Está libre la recámara, En el cañón no se encuentra ningún cuerpo extraño».",
  r: "Temario Cabo · 2.3 Tema 1 (comprobaciones de seguridad)"
 },
 {
  c: "cabo", b: "C2", t: "Armamento", d: "M", id: "cea010",
  q: "En teoría del tiro, la dispersión es el fenómeno que se manifiesta por…",
  o: [
   "la desviación de los puntos de caída de los proyectiles respecto al plano de tiro, producida por el movimiento de rotación de las estrías del ánima.",
   "la distribución sobre una zona, al efectuar con la misma arma una serie de disparos en idénticas condiciones y sobre el mismo objetivo.",
   "la relación entre el número de impactos obtenidos sobre el blanco y el de disparos efectuados.",
   "la probabilidad de conseguir impactos sobre un blanco, medida en porcentaje de proyectiles."
  ],
  a: 1,
  x: "Temario Cabo, 2.3 tema 5: «Dispersión es el fenómeno que se manifiesta por la distribución sobre una zona, al efectuar, con la misma arma, una serie de disparos, en idénticas condiciones y sobre el mismo objetivo».",
  r: "Temario Cabo · 2.3 Tema 5 (dispersión)"
 },
 {
  c: "cabo", b: "C2", t: "Armamento", d: "M", id: "cea011",
  q: "Un tiro es exacto cuando es…",
  o: [
   "preciso, aunque el centro de impactos no coincida con el centro del blanco.",
   "correcto, aunque el agrupamiento sea de gran magnitud sobre el terreno.",
   "correcto y preciso.",
   "de ráfagas, con el agrupamiento distribuido sobre un rectángulo de dispersión."
  ],
  a: 2,
  x: "Temario Cabo, 2.3 tema 5: «Tiro preciso es aquel que corresponde a un agrupamiento de pequeña magnitud. Tiro correcto o corregido es aquel que corresponde a un agrupamiento cuyo centro de impactos coincide con el centro del blanco. Tiro exacto es aquel que es correcto y preciso».",
  r: "Temario Cabo · 2.3 Tema 5 (tiro preciso, correcto y exacto)"
 },
 {
  c: "cabo", b: "C2", t: "Armamento", d: "M", id: "cea012",
  q: "Según el Reglamento de Armas citado en el temario, es arma de fuego corta la que…",
  o: [
   "se recarga automáticamente después de cada disparo y solo efectúa un disparo por accionamiento.",
   "tiene un calibre inferior a 20 milímetros y está considerada de guerra por Defensa.",
   "carece de depósito de municiones y se carga manualmente antes de cada disparo.",
   "su cañón no exceda de 30 centímetros o su longitud total no exceda de 60 centímetros."
  ],
  a: 3,
  x: "Temario Cabo, 2.3 tema 5: «Arma de fuego corta: el arma de fuego cuyo cañón no exceda de 30 centímetros o cuya longitud total no exceda de 60 centímetros». Arma de fuego larga es cualquier arma de fuego que no sea corta.",
  r: "Temario Cabo · 2.3 Tema 5 (tipos de armas de fuego)"
 }
];

/* CONTRASTE (literal localizado por grep en js/teoria-cabo.js, cabo:2.1 tema 2 y cabo:2.3 temas 1, 2 y 5):
   cea001 → 2.1 T2 → «Está compuesta por un cabo y tres soldados»
   cea002 → 2.1 T2 → «La acción de Mando se ejerce mediante la voz, señales, gestos y la actitud de su jefe»
   cea003 → 2.1 T2 → «Es el responsable de la moral, disciplina e instrucción de su unidad, así como del estado del material»
   cea004 → 2.1 T2 → «el penúltimo, además de vigilar su sector asignado, compruebe constantemente su enlace con el último»
   cea005 → 2.1 T2 → «Utilización de itinerarios estrechos» / «Es idóneo para la infiltración»
   cea006 → 2.1 T2 → «Mando y enlace» / «Reconocimiento y observación» / «Seguridad y apoyo»
   cea007 → 2.3 T2 → «El cajón de los mecanismos, la empuñadura, el culatín plegable y el guardamanos están fabricados de material sintético»
   cea008 → 2.3 T2 → «cargadores de petaca de 30 cartuchos, que pueden acoplarse unos a otros»
   cea009 → 2.3 T1 → «El arma está descargada» / «Se ha retirado el sistema de alimentación» / «Está libre la recámara»
   cea010 → 2.3 T5 → «Dispersión es el fenómeno que se manifiesta por la distribución sobre una zona»
   cea011 → 2.3 T5 → «Tiro exacto es aquel que es correcto y preciso»
   cea012 → 2.3 T5 → «cuyo cañón no exceda de 30 centímetros o cuya longitud total no exceda de 60 centímetros»
   Descartados por ya preguntados: formaciones y señales de la escuadra, órdenes de marcha/aproximación/
   combate, tipos de reconocimiento (ee001-ee021); calibres, cadencias, visor y seguro del G36/USP/MG-42
   (q19-q22, arm001-arm008, car/cas); estado de carga desconocido (fm112/nu003). */
