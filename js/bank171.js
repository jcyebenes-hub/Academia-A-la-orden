/* bank171 · CABO 2.2 ORIENTACIÓN/NAVEGACIÓN + 1.1 RROO TEMA 2 — 12 preguntas (ctr001-ctr012)
   FUENTE: temario oficial Cabo ET nov-2025 (js/teoria-cabo.js): cabo:2.2 tema 2 «Orientación»
   (Luna, indicios, transportador, limbo de la brújula), cabo:2.2 tema 3 «Navegación» y
   cabo:1.1 tema 2 «Del Militar» (RROO RD 96/2009 arts. 20, 22, 32 y 38).
   Huecos: Orientación 14, Navegación 17, RROO tema 2 17 preguntas etiquetadas.
   Sin duplicar cto001-cto012 (bank163), nv001-nv008 ni rt017-rt032: ángulos nuevos.
   Auditoría: F4/M6/D2 · correctas A3/B3/C3/D3 · fuga ≤3/12 · ids ctr libres. */
"use strict";
window.QUESTIONS171 = [
 {
  c: "cabo", b: "C2", t: "Topografía", d: "F", id: "ctr001",
  q: "Orientación nocturna por la Luna: si está en fase creciente, a las 18 horas señala la dirección…",
  o: [
   "Norte, igual que la estrella Polar a esa hora.",
   "Sur, y a las 24 horas señalará el Oeste.",
   "Este, porque la Luna sale por ese punto cardinal.",
   "Oeste, porque a esa hora ya ha recorrido medio cielo."
  ],
  a: 1,
  x: "Temario Cabo 2.2, orientación por la Luna: «Cuando la Luna está en su fase creciente, a las 18 horas señala la dirección Sur; a las 24 horas, el Oeste, y a las 6 horas, el Norte». La creciente tiene forma de D, con los cuernos a la izquierda.",
  r: "Temario Cabo · 2.2 Tema 2 (orientación por la Luna)"
 },
 {
  c: "cabo", b: "C2", t: "Topografía", d: "M", id: "ctr002",
  q: "Orientación por indicios en el campo: ¿qué señal te aproxima a la dirección Norte?",
  o: [
   "El altar mayor de una iglesia antigua, que en España marca el Norte.",
   "La cara del tocón donde los anillos están más separados entre sí.",
   "El musgo de las rocas, que se desarrolla en la dirección Norte.",
   "La veleta, cuyo brazo con la letra E señala siempre el Norte."
  ],
  a: 2,
  x: "Temario Cabo 2.2, orientación por indicios: «Musgo. En las rocas el musgo se desarrolla más en la dirección Norte e incluso es la parte que está más húmeda». Además, los anillos del tocón están más juntos hacia el Norte y el altar mayor marca el Este (dirección de Roma).",
  r: "Temario Cabo · 2.2 Tema 2 (orientación por indicios)"
 },
 {
  c: "cabo", b: "C2", t: "Topografía", d: "D", id: "ctr003",
  q: "Mides una orientación con transportador semicircular y el destino queda en el 3.er o 4.º cuadrante. Para obtener la orientación debes…",
  o: [
   "sumar 180º al ángulo leído en el transportador.",
   "tomar directamente el ángulo leído, sin corrección alguna.",
   "sumar al ángulo leído la declinación de la brújula.",
   "restar de 360º el valor del ángulo obtenido."
  ],
  a: 3,
  x: "Temario Cabo 2.2: el transportador «sólo viene graduado de 0º a 180º», por lo que «cuando el punto de destino se encuentre en el 3.er o 4.º cuadrante, para obtener la orientación habrá que restar, de 360º, el valor del ángulo obtenido». Ese ángulo, medido desde el norte en sentido horario, es la orientación; el medido con la brújula en el terreno sería el rumbo.",
  r: "Temario Cabo · 2.2 Tema 2 (orientación con transportador)"
 },
 {
  c: "cabo", b: "C2", t: "Topografía", d: "M", id: "ctr004",
  q: "En una brújula estándar, el limbo graduado que se usa para medir rumbos tiene una división mínima de…",
  o: [
   "dos grados, suficiente para viajes de mediana longitud.",
   "cinco grados, porque la aguja oscila bastante al caminar por el terreno.",
   "diez grados, como las marcas gruesas de una veleta de tejado común.",
   "un grado, igual que la graduación fina del transportador de ángulos."
  ],
  a: 0,
  x: "Temario Cabo 2.2, partes de la brújula: «Las brújulas estándar tienen una división mínima de dos grados, suficiente para viajes de mediana longitud sin muchas correcciones». El limbo completa un círculo de 360 grados y la aguja señala el norte magnético.",
  r: "Temario Cabo · 2.2 Tema 2 (limbo de la brújula)"
 },
 {
  c: "cabo", b: "C2", t: "Topografía", d: "F", id: "ctr005",
  q: "Para navegar de un punto a otro del terreno, antes de moverte debes saber…",
  o: [
   "solo la distancia total, porque la dirección la da la brújula.",
   "solo dónde está el punto final, porque tu posición no importa.",
   "en qué punto te encuentras y a dónde quieres dirigirte.",
   "la hora exacta de llegada, para ajustar la velocidad de marcha."
  ],
  a: 2,
  x: "Temario Cabo 2.2, navegación: «Para navegar de un punto a otro debemos saber en qué punto nos encontramos y a dónde queremos dirigirnos para llegar al punto final». Sin esas dos referencias no hay navegación posible.",
  r: "Temario Cabo · 2.2 Tema 3 (navegación, generalidades)"
 },
 {
  c: "cabo", b: "C2", t: "Topografía", d: "M", id: "ctr006",
  q: "Navegación por tramos: un tramo mide 1,5 km y tu velocidad de marcha es de 3 km/h. ¿Cuánto tardarás en recorrerlo?",
  o: [
   "Unos 20 minutos, si mantienes el paso sin detenerte.",
   "Unos 30 minutos, la mitad de una hora de marcha.",
   "Unos 45 minutos, contando las paradas de comprobación.",
   "Una hora entera, porque el tramo supera el kilómetro."
  ],
  a: 1,
  x: "Temario Cabo 2.2, navegación: la distancia de un tramo puede medirse por «velocidad de marcha». A 3 km/h se recorren 3 km en una hora, luego 1,5 km de tramo llevan unos 30 minutos.",
  r: "Temario Cabo · 2.2 Tema 3 (navegación, velocidad de marcha)"
 },
 {
  c: "cabo", b: "C2", t: "Topografía", d: "D", id: "ctr007",
  q: "Navegas un tramo y, sobre la dirección materializada, no logras identificar la referencia que lo cierra. Según el temario, debes…",
  o: [
   "recorrer sobre esa dirección una distancia equivalente a la longitud del tramo medida en el mapa.",
   "volver al inicio del tramo y repetirlo entero con un rumbo distinto hasta conseguir ver la referencia prevista.",
   "desviarte en perpendicular a la dirección buscando un camino o senda, aunque pierdas el rumbo del tramo.",
   "dar el tramo por completado sin más y empezar el siguiente desde el punto donde te encuentres ahora mismo."
  ],
  a: 0,
  x: "Temario Cabo 2.2, navegación con mapa y brújula: «en el caso de no ser posible esta identificación, recorreremos sobre la dirección materializada una distancia equivalente a la longitud medida en el mapa». La distancia se controla con podómetro, paso talonado o velocidad de marcha.",
  r: "Temario Cabo · 2.2 Tema 3 (navegación por tramos)"
 },
 {
  c: "cabo", b: "C2", t: "Topografía", d: "M", id: "ctr008",
  q: "En la navegación solo con mapa, el estudio minucioso del mapa sirve para…",
  o: [
   "memorizar todos los nombres de los accidentes y pueblos que aparecen en el recorrido previsto.",
   "comprobar sobre el terreno que el punto final resulta visible desde el punto inicial elegido.",
   "sustituir por completo a la brújula en la medición de cada rumbo parcial del recorrido.",
   "obtener la información necesaria para elegir el itinerario más adecuado."
  ],
  a: 3,
  x: "Temario Cabo 2.2, navegación con mapa: «habrá que realizar un estudio minucioso del mapa; así obtendremos la información necesaria para elegir el itinerario más adecuado al desplazamiento que vamos a realizar», apoyado en referencias claramente identificables.",
  r: "Temario Cabo · 2.2 Tema 3 (navegación con mapa)"
 },
 {
  c: "cabo", b: "C1", t: "Reales Ordenanzas", d: "F", id: "ctr009",
  q: "Según el art. 20 de las RROO, la disponibilidad permanente para el servicio se materializará…",
  o: [
   "exactamente igual para todos los militares, con total independencia del destino que se ocupe en cada momento.",
   "de forma adecuada al destino que se ocupe y a las circunstancias de la situación.",
   "solo durante las operaciones, quedando fuera de ella el funcionamiento diario y ordinario de las unidades.",
   "únicamente cuando lo ordene de forma expresa el jefe de la unidad en cada caso concreto que se presente."
  ],
  a: 1,
  x: "RROO, art. 20: «Estará en disponibilidad permanente para el servicio, que se materializará de forma adecuada al destino que se ocupe y a las circunstancias de la situación». Y realizará cualquier tarea con la máxima diligencia y puntualidad.",
  r: "RROO · art. 20 (disponibilidad para el servicio)"
 },
 {
  c: "cabo", b: "C1", t: "Reales Ordenanzas", d: "M", id: "ctr010",
  q: "Según el art. 22 de las RROO, el militar se esforzará en que su unidad mantenga los mayores niveles de preparación para que…",
  o: [
   "sea siempre la primera de su guarnición en recibir el material más moderno que esté disponible.",
   "pueda reducir en lo posible sus periodos ordinarios de instrucción, adiestramiento y evaluación.",
   "merezca ser designada para las más importantes y arriesgadas misiones.",
   "quede exenta en adelante de participar en las misiones de mayor riesgo, fatiga y exigencia."
  ],
  a: 2,
  x: "RROO, art. 22: se esforzará en que su unidad «mantenga los mayores niveles de preparación, eficacia, eficiencia y cohesión, con objeto de que merezca ser designada para las más importantes y arriesgadas misiones». Es el artículo del prestigio de las Fuerzas Armadas.",
  r: "RROO · art. 22 (prestigio de las Fuerzas Armadas)"
 },
 {
  c: "cabo", b: "C1", t: "Reales Ordenanzas", d: "F", id: "ctr011",
  q: "En las relaciones con la población civil (art. 32 de las RROO), el militar evitará…",
  o: [
   "todo contacto con la población afectada por sus actividades.",
   "dar información alguna sobre las actividades de su unidad.",
   "ser cortés con quien pueda verse afectado por sus actividades.",
   "toda molestia innecesaria a la población civil."
  ],
  a: 3,
  x: "RROO, art. 32: «será cortés y deferente en su trato con ella, en particular con la que más directamente pueda verse afectada por sus actividades, evitando toda molestia innecesaria». Fomentará además la relación con la población civil.",
  r: "RROO · art. 32 (relaciones con la población civil)"
 },
 {
  c: "cabo", b: "C1", t: "Reales Ordenanzas", d: "M", id: "ctr012",
  q: "Si un militar presenta una queja por el conducto reglamentario (art. 38 de las RROO), ello es…",
  o: [
   "sin perjuicio de ejercitar los derechos o acciones que legalmente le correspondan.",
   "renunciando con ello a ejercitar cualquier otra acción legal posterior sobre el mismo asunto reclamado.",
   "solo posible si con anterioridad ha renunciado expresamente a acudir a la vía judicial ordinaria.",
   "válido únicamente en los casos en que la queja presentada no afecte en nada a sus intereses personales."
  ],
  a: 0,
  x: "RROO, art. 38: pondrá la queja «en conocimiento de sus superiores, haciéndolo de buen modo y por el conducto reglamentario. Todo ello sin perjuicio de ejercitar los derechos o acciones que legalmente le correspondan».",
  r: "RROO · art. 38 (quejas y reclamaciones)"
 }
];
/* CONTRASTE (id → tema/artículo → literal en teoria-cabo.js):
   ctr001 → 2.2 T2 Luna → «en su fase creciente, a las 18 horas señala la dirección Sur»
   ctr002 → 2.2 T2 indicios → «el musgo se desarrolla más en la dirección Norte»
   ctr003 → 2.2 T2 transportador → «habrá que restar, de 360º, el valor del ángulo obtenido»
   ctr004 → 2.2 T2 brújula → «división mínima de dos grados»
   ctr005 → 2.2 T3 navegación → «saber en qué punto nos encontramos y a dónde queremos dirigirnos»
   ctr006 → 2.2 T3 navegación → distancia por «velocidad de marcha» (cálculo 1,5 km a 3 km/h = 30 min)
   ctr007 → 2.2 T3 navegación → «recorreremos sobre la dirección materializada una distancia equivalente»
   ctr008 → 2.2 T3 navegación → «estudio minucioso del mapa… elegir el itinerario más adecuado»
   ctr009 → 1.1 T2 art. 20 → «se materializará de forma adecuada al destino que se ocupe»
   ctr010 → 1.1 T2 art. 22 → «merezca ser designada para las más importantes y arriesgadas misiones»
   ctr011 → 1.1 T2 art. 32 → «evitando toda molestia innecesaria»
   ctr012 → 1.1 T2 art. 38 → «sin perjuicio de ejercitar los derechos o acciones que legalmente le correspondan»
   Clasificador: ctr001-004 sin vocabulario de navegación y con norte/orientación/brújula → 2.2:2;
   ctr005-008 con navegación/tramo/velocidad de marcha/itinerario → 2.2:3;
   ctr009-012 citan primero arts. 20/22/32/38 (rango 14-43) → 1.1:2. */
