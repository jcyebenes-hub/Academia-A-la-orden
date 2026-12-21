/* bank200 · TRANSMISIONES + CARRERA MILITAR — CABO · 12 preguntas (ctc001-ctc012) · d=F4/M6/D2
   FUENTE: temario oficial Cabo ET nov-2025 (js/teoria-cabo.js): cabo:2.1 tema 1, apdo. 4
   «Transmisiones. Conocimientos básicos para transmitir», y cabo:1.5 tema 2 «Situaciones
   administrativas del personal de las FAS» (Ley 39/2007, arts. 108, 109, 110, 112, 118 y 120).
   Sin duplicar enunciados de Cabo de esos temas (tx01-tx50/of9 en Transmisiones y
   cm01-cm50 en Carrera militar): se preguntan definiciones y procedimientos de la teoría
   2.1 y efectos concretos de las situaciones administrativas no preguntados en cm46-cm48.
   Auditoría: 4 opciones · correctas A3/B3/C3/D3 · fuga de longitud 1/12 · sin duplicados. */
"use strict";
window.QUESTIONS200 = [
 {
  c: "cabo", b: "C2", t: "Transmisiones", d: "F", id: "ctc001",
  q: "En transmisiones, una malla es…",
  o: [
   "el conjunto de estaciones que enlazan habitualmente entre sí con una misma frecuencia.",
   "el conjunto de indicativos asignados a las autoridades a las que sirven las estaciones de una red.",
   "el documento que asigna frecuencias, canales, indicativos y contraseñas a las unidades subordinadas.",
   "la estación especialmente designada para vigilar la disciplina y los procedimientos de la red."
  ],
  a: 0,
  x: "Teoría Cabo 2.1, tema 1: «Malla: Conjunto de estaciones que enlazan habitualmente entre sí, y utilizan una misma frecuencia». La estación que vigila la disciplina es la directora, no la malla.",
  r: "Transmisiones · cabo:2.1 tema 1, apdo. 4.1 (definiciones)"
 },
 {
  c: "cabo", b: "C2", t: "Transmisiones", d: "M", id: "ctc002",
  q: "En una red libre, las estaciones…",
  o: [
   "deben obtener permiso previo de la estación directora antes de poder comunicarse entre sí en cualquier caso y circunstancia.",
   "pueden comunicarse entre sí sin permiso previo de la directora, manteniendo la disciplina en las transmisiones.",
   "solo pueden transmitir cuando la estación directora efectúa una llamada general a toda la malla de radio de combate.",
   "deben emplear cada una una frecuencia distinta para evitar interferencias con las demás estaciones de la red."
  ],
  a: 1,
  x: "Teoría Cabo 2.1, tema 1: «Red Libre: En este tipo de red, las estaciones pueden comunicarse entre sí sin obtener permiso previo de la Estación de Control de la Red (NCS) o “directora”. Esto no quiere decir que las distintas estaciones no deban mantener la disciplina en las transmisiones». Pedir permiso previo es propio de la red dirigida.",
  r: "Transmisiones · cabo:2.1 tema 1, apdo. 4.1 (red libre)"
 },
 {
  c: "cabo", b: "C2", t: "Transmisiones", d: "F", id: "ctc003",
  q: "El grupo fecha-hora 061330NOV00 equivale a…",
  o: [
   "las 06:13 horas del día 30 de noviembre de 2000.",
   "las 13:06 horas del día 30 de noviembre de 2000.",
   "las 13:30 horas del día 6 de noviembre de 2000.",
   "las 06:30 horas del día 13 de noviembre de 2000."
  ],
  a: 2,
  x: "Teoría Cabo 2.1, tema 1: el grupo fecha-hora está formado por «un conjunto 6 números, 3 letras y 2 números» (día, hora, minutos, mes y año) y pone el ejemplo literal: «061330NOV00 equivale a las 13.30 horas del día 6 de noviembre de 2000».",
  r: "Transmisiones · cabo:2.1 tema 1, apdo. 4.1 (grupo fecha-hora)"
 },
 {
  c: "cabo", b: "C2", t: "Transmisiones", d: "M", id: "ctc004",
  q: "Para transmitir números por radio…",
  o: [
   "se pronuncian como una sola cantidad completa, incluidos los decimales, para reducir el tiempo de transmisión.",
   "se deletrean con el alfabeto fonético internacional después de decir la voz tipo «DELETREO» y repetirlos.",
   "se agrupan de tres en tres cifras y la coma decimal se transmite siempre con la voz tipo «COMA».",
   "se usa la voz tipo «CON NUMERO», dígito a dígito salvo los múltiplos enteros de mil; la coma se dice «Decimal»."
  ],
  a: 3,
  x: "Teoría Cabo 2.1, tema 1: «Para distinguir los números de palabras de pronunciación similar, se emplea la voz tipo “CON NUMERO”. Se transmiten dígito a dígito excepto los múltiplos enteros de mil que se transmiten como tales. La coma decimal se transmitirá “Decimal”».",
  r: "Transmisiones · cabo:2.1 tema 1, apdo. 4.1 (transmisión de números)"
 },
 {
  c: "cabo", b: "C2", t: "Transmisiones", d: "D", id: "ctc005",
  q: "Según la IBCIS, ¿cuál de estos documentos NO figura entre los que debe tener el operador de una estación para trabajar en una red?",
  o: [
   "El historial militar de los jefes de las unidades enlazadas.",
   "Las frecuencias de trabajo y de reserva asignadas a su red de radio.",
   "Los indicativos de todas las estaciones que forman parte de su red.",
   "El cuadro de autenticación y el lenguaje convenido para su red."
  ],
  a: 0,
  x: "Teoría Cabo 2.1, tema 1: el operador debe tener «Frecuencias de trabajo y de reserva de su red», «Indicativos de todas las estaciones de su red», «Contraseñas de las autoridades a las que las estaciones de su red sirven», «Cuadro de autenticación» y «Lenguaje convenido». El historial militar no figura en esa relación.",
  r: "Transmisiones · cabo:2.1 tema 1, apdo. 4.1 (IBCIS)"
 },
 {
  c: "cabo", b: "C2", t: "Transmisiones", d: "M", id: "ctc006",
  q: "Si un agente de transmisiones está a punto de caer prisionero, deberá…",
  o: [
   "entregar el mensaje al jefe de la unidad más próxima para que lo haga llegar por el procedimiento más rápido y seguro.",
   "destruir el mensaje por cualquier medio y limitarse a decir su nombre, empleo, filiación y fecha de nacimiento.",
   "ocultar el mensaje en el terreno y comunicar al enemigo solo el destinatario, el itinerario y el plazo de ejecución previsto.",
   "combatir hasta agotar la munición para proteger el mensaje, aunque no haya sido sorprendido por el enemigo."
  ],
  a: 1,
  x: "Teoría Cabo 2.1, tema 1: «Si está a punto de caer prisionero, debe destruir el mensaje por cualquier medio, ya sea quemándolo, ocultándolo en el terreno, rompiéndolo e incluso comiéndoselo. Bajo ningún concepto comunicará al enemigo el contenido del mensaje, limitándose a decir su nombre, empleo, filiación y fecha de nacimiento». Entregarlo a la unidad más próxima es lo previsto si resulta herido.",
  r: "Transmisiones · cabo:2.1 tema 1, apdo. 4.2.6 (actuación ante el enemigo)"
 },
 {
  c: "cabo", b: "C1", t: "Carrera militar", d: "F", id: "ctc007",
  q: "Según el art. 108 de la Ley 39/2007, también está en situación de servicio activo el militar profesional que…",
  o: [
   "ha sido autorizado por el Ministro de Defensa para una misión superior a seis meses en un organismo internacional.",
   "pasa a prestar servicios en el sector público en una Administración distinta de la militar.",
   "está pendiente de asignación de destino tras cesar en el suyo, o es alumno de la enseñanza en las FAS.",
   "ha sido elegido por las Cortes Generales para formar parte de un órgano constitucional o estatutario del Estado."
  ],
  a: 2,
  x: "Ley 39/2007, art. 108: «También se hallarán en esta situación cuando estén pendientes de asignación de destino por haber cesado en el que tuvieran o por proceder de situación administrativa distinta, si no les correspondiera el pase a otra, y cuando permanezcan como alumnos de la enseñanza en las Fuerzas Armadas».",
  r: "Carrera militar · cabo:1.5 tema 2, Ley 39/2007 art. 108"
 },
 {
  c: "cabo", b: "C1", t: "Carrera militar", d: "M", id: "ctc008",
  q: "En situación de servicios especiales, el militar profesional percibe…",
  o: [
   "las retribuciones que le corresponden como militar profesional, además de las del puesto o cargo desempeñado.",
   "únicamente los trienios que tuviera reconocidos, sin retribución alguna del puesto o cargo que desempeña.",
   "las retribuciones del puesto o cargo desempeñado y también el complemento de destino y la especificidad de su último destino militar.",
   "las retribuciones del puesto o cargo que desempeñe, no las de militar profesional, sin perjuicio de los trienios reconocidos."
  ],
  a: 3,
  x: "Ley 39/2007, art. 109: «Percibirán las retribuciones del puesto o cargo que desempeñen y no las que les correspondan como militares profesionales, sin perjuicio del derecho a percibir los trienios que tuviesen reconocidos».",
  r: "Carrera militar · cabo:1.5 tema 2, Ley 39/2007 art. 109"
 },
 {
  c: "cabo", b: "C1", t: "Carrera militar", d: "F", id: "ctc009",
  q: "¿Cuál de estas NO es una modalidad de excedencia del art. 110 de la Ley 39/2007?",
  o: [
   "Excedencia por destino en el extranjero.",
   "Excedencia voluntaria por agrupación familiar.",
   "Excedencia por cuidado de familiares.",
   "Excedencia por razón de violencia de género."
  ],
  a: 0,
  x: "Ley 39/2007, art. 110: las modalidades son «a) Excedencia por prestación de servicios en el sector público. b) Excedencia voluntaria por interés particular. c) Excedencia voluntaria por agrupación familiar. d) Excedencia por cuidado de familiares. e) Excedencia por razón de violencia de género». No existe una excedencia por destino en el extranjero.",
  r: "Carrera militar · cabo:1.5 tema 2, Ley 39/2007 art. 110"
 },
 {
  c: "cabo", b: "C1", t: "Carrera militar", d: "M", id: "ctc010",
  q: "Si la suspensión de empleo procede de una sanción disciplinaria por falta muy grave, el afectado cesa en su destino…",
  o: [
   "en todo caso, desde el momento en que la sanción disciplinaria le es notificada formalmente.",
   "solo cuando la sanción impuesta fuese por un periodo superior a seis meses.",
   "únicamente si el Ministro de Defensa lo acuerda expresamente en la resolución sancionadora.",
   "solo cuando la sanción impuesta fuese por un periodo inferior a seis meses de duración."
  ],
  a: 1,
  x: "Ley 39/2007, art. 112: «La suspensión de empleo por el supuesto definido en el apartado 1.b) surtirá los mismos efectos anteriores, cesando el afectado en el destino sólo cuando la sanción impuesta fuese por un periodo superior a seis meses». El apartado 1.b) es la «imposición de sanción disciplinaria de suspensión de empleo por falta muy grave».",
  r: "Carrera militar · cabo:1.5 tema 2, Ley 39/2007 art. 112"
 },
 {
  c: "cabo", b: "C1", t: "Carrera militar", d: "M", id: "ctc011",
  q: "Según el art. 118 de la Ley 39/2007, el militar de tropa y marinería con relación temporal se encuentra en situación legal de desempleo, a efectos de la protección correspondiente, cuando…",
  o: [
   "solicita expresamente la resolución de su compromiso por circunstancias extraordinarias durante los tres primeros años.",
   "ingresa en un centro de formación de la Guardia Civil o del Cuerpo Nacional de Policía durante su compromiso.",
   "finaliza el compromiso que tenga suscrito o se resuelve por causas independientes de su voluntad.",
   "adquiere la condición de militar de carrera o de militar de complemento antes de vencer su compromiso."
  ],
  a: 2,
  x: "Ley 39/2007, art. 118: «Los militares de complemento y los militares de tropa y marinería que mantienen una relación de servicios de carácter temporal se encontrarán en la situación legal de desempleo a efectos de la protección correspondiente, cuando finalice el compromiso que tengan suscrito o se resuelva por causas independientes de su voluntad».",
  r: "Carrera militar · cabo:1.5 tema 2, Ley 39/2007 art. 118"
 },
 {
  c: "cabo", b: "C1", t: "Carrera militar", d: "D", id: "ctc012",
  q: "En el expediente por insuficiencia de condiciones psicofísicas del art. 120 de la Ley 39/2007…",
  o: [
   "el dictamen lo emite el órgano de evaluación de cada Ejército y la resolución corresponde al jefe de la unidad del interesado.",
   "el expediente lo valora directamente el Ministro de Defensa, sin dictamen previo de ningún órgano médico pericial competente.",
   "consta el dictamen del órgano de evaluación de cada Ejército, que es valorado por el órgano médico pericial y elevado al Subsecretario de Defensa.",
   "consta el dictamen del órgano médico pericial, lo valora un órgano de evaluación de cada Ejército y se eleva al Ministro de Defensa."
  ],
  a: 3,
  x: "Ley 39/2007, art. 120: «El expediente, en el que constará el dictamen del órgano médico pericial competente, será valorado por un órgano de evaluación en cada Ejército y elevado al Ministro de Defensa, para la resolución que proceda».",
  r: "Carrera militar · cabo:1.5 tema 2, Ley 39/2007 art. 120"
 }
];

/* CONTRASTE id → tema/artículo → literal (grep en js/teoria-cabo.js):
   ctc001 → cabo:2.1 T1 apdo.4.1 → «Malla: Conjunto de estaciones que enlazan habitualmente entre sí, y utilizan una misma frecuencia»
   ctc002 → cabo:2.1 T1 apdo.4.1 → «las estaciones pueden comunicarse entre sí sin obtener permiso previo de la Estación de Control de la Red (NCS)»
   ctc003 → cabo:2.1 T1 apdo.4.1 → «061330NOV00 equivale a las 13.30 horas del día 6 de noviembre de 2000»
   ctc004 → cabo:2.1 T1 apdo.4.1 → «se emplea la voz tipo “CON NUMERO”. Se transmiten dígito a dígito excepto los múltiplos enteros de mil»
   ctc005 → cabo:2.1 T1 apdo.4.1 → «Frecuencias de trabajo y de reserva de su red» / «Cuadro de autenticación» / «Lenguaje convenido»
   ctc006 → cabo:2.1 T1 apdo.4.2.6 → «debe destruir el mensaje por cualquier medio» / «limitándose a decir su nombre, empleo, filiación y fecha de nacimiento»
   ctc007 → cabo:1.5 T2, Ley 39/2007 art. 108 → «pendientes de asignación de destino por haber cesado en el que tuvieran» / «permanezcan como alumnos»
   ctc008 → cabo:1.5 T2, Ley 39/2007 art. 109 → «Percibirán las retribuciones del puesto o cargo que desempeñen y no las que les correspondan como militares profesionales»
   ctc009 → cabo:1.5 T2, Ley 39/2007 art. 110 → «Excedencia voluntaria por agrupación familiar» / «por cuidado de familiares» / «por razón de violencia de género»
   ctc010 → cabo:1.5 T2, Ley 39/2007 art. 112 → «cesando el afectado en el destino sólo cuando la sanción impuesta fuese por un periodo superior a seis meses»
   ctc011 → cabo:1.5 T2, Ley 39/2007 art. 118 → «se encontrarán en la situación legal de desempleo» / «cuando finalice el compromiso que tengan suscrito o se resuelva por causas independientes de su voluntad»
   ctc012 → cabo:1.5 T2, Ley 39/2007 art. 120 → «constará el dictamen del órgano médico pericial competente, será valorado por un órgano de evaluación en cada Ejército y elevado al Ministro de Defensa»
*/
