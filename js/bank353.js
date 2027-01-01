/* bank353 · CABO 1º · TOPOGRAFÍA · 12 preguntas (ctg049-ctg060)
   FUENTE: temario oficial Cabo CEFOT 1 nov-2025 (galon/js/teoria-cabo.js,
   cabo:2.2 Cartografía/Orientación), literales localizados por grep.
   ids ctg049-ctg060 comprobados libres en galon + drafts.
   Sin duplicar enunciados de Topografía ya existentes en banco + drafts.
   Auditoría: F4/M6/D2 · correctas A3/B3/C3/D3 · fuga ≤3/12. */
"use strict";
window.QUESTIONS353 = [
 {
  c: "cabo1", b: "B2", t: "Topografía", d: "F", id: "ctg049",
  q: "En el mapa 1:50.000, las curvas directoras o maestras se reconocen porque…",
  o: [
   "son de color marrón, de trazo más grueso y van rotuladas de 100 en 100 metros.",
   "son de color azul, de trazo discontinuo y van rotuladas de 20 en 20 metros de altitud.",
   "son de color negro, de trazo más fino y nunca llevan cifra de altitud alguna impresa.",
   "son de color verde, de trazo doble y van rotuladas de 50 en 50 metros de altitud."
  ],
  a: 0,
  x: "Temario Cabo, cabo:2.2: «hay unas curvas de color marrón con un trazo más grueso (curvas directoras o maestras)» y «Las curvas directoras están rotuladas con la cifra correspondiente a su altitud de 100 en 100 metros».",
  r: "Temario Cabo · 2.2 Cartografía (curvas directoras)"
 },
 {
  c: "cabo1", b: "B2", t: "Topografía", d: "F", id: "ctg050",
  q: "Al leer el relieve en un mapa militar, las curvas de nivel…",
  o: [
   "se cruzan entre sí en las zonas de mayor pendiente del terreno representado.",
   "no se cruzan entre sí en ningún punto de la hoja del mapa militar.",
   "se cruzan solo cuando representan vaguadas profundas o cauces de ríos.",
   "se cruzan únicamente en las cumbres, donde la altitud es la máxima."
  ],
  a: 1,
  x: "Temario Cabo, cabo:2.2: «Las curvas de nivel no se cruzan entre sí».",
  r: "Temario Cabo · 2.2 Cartografía (curvas de nivel)"
 },
 {
  c: "cabo1", b: "B2", t: "Topografía", d: "F", id: "ctg051",
  q: "La equidistancia entre dos curvas de nivel contiguas de una hoja se consulta…",
  o: [
   "en el recuadro de datos para el centro de la hoja, impreso al dorso del mapa.",
   "en la esquina superior derecha de la hoja, junto al nombre de la zona.",
   "en la leyenda inferior de la hoja, debajo de las escalas gráficas del mapa.",
   "en el margen lateral de la hoja, junto a los valores de declinación."
  ],
  a: 2,
  x: "Temario Cabo, cabo:2.2: «en la leyenda situada en la parte inferior de la hoja del mapa, debajo de las escalas gráficas, figura la equidistancia entre dos curvas de nivel contiguas».",
  r: "Temario Cabo · 2.2 Cartografía (equidistancia)"
 },
 {
  c: "cabo1", b: "B2", t: "Topografía", d: "F", id: "ctg052",
  q: "En las escalas más usuales (1:10.000, 1:25.000 y 1:50.000), cada cuadrícula del mapa representa…",
  o: [
   "un cuadrado de 100 metros de lado en el terreno representado en la hoja del mapa.",
   "un cuadrado de 500 metros de lado en el terreno representado en la hoja del mapa.",
   "un rectángulo de dos kilómetros por uno en el terreno representado en la hoja del mapa.",
   "un cuadrado de un kilómetro de lado en el terreno representado en la hoja."
  ],
  a: 3,
  x: "Temario Cabo, cabo:2.2: «para las escalas 1:10.000, 1:25.000 y 1:50.000, que son las más usuales, la numeración representa kilómetros en el terreno. Es decir, las cuadrículas del mapa representan un cuadrado de un kilómetro de lado (cuadrícula kilométrica)».",
  r: "Temario Cabo · 2.2 Cartografía (cuadrícula kilométrica)"
 },
 {
  c: "cabo1", b: "B2", t: "Topografía", d: "M", id: "ctg053",
  q: "Si el punto cuya altitud quieres determinar está situado sobre una curva de nivel, su altitud…",
  o: [
   "será la de dicha curva de nivel, sin necesidad de ninguna otra operación.",
   "será la media entre esa curva de nivel y la directora más próxima al punto buscado.",
   "se obtendrá sumando la equidistancia de la hoja a la cota de esa curva de nivel.",
   "no podrá determinarse hasta localizar también una referencia clara del terreno próximo."
  ],
  a: 0,
  x: "Temario Cabo, cabo:2.2: «Si el punto está situado sobre una curva de nivel, su altitud será la de dicha curva de nivel».",
  r: "Temario Cabo · 2.2 Cartografía (altitud de un punto)"
 },
 {
  c: "cabo1", b: "B2", t: "Topografía", d: "M", id: "ctg054",
  q: "En un mapa 1:50.000, un punto está sobre la segunda curva fina por debajo de una directora rotulada 300. Su altitud es…",
  o: [
   "280 metros, porque cada curva fina de la hoja equivale a 10 metros de desnivel.",
   "260 metros, porque cada curva contigua difiere en 20 metros de la anterior.",
   "240 metros, porque entre dos directoras hay cuatro curvas finas de 15 metros cada una.",
   "290 metros, porque la equidistancia entre curvas en esta escala es de 5 metros."
  ],
  a: 1,
  x: "Temario Cabo, cabo:2.2: «Entre cada dos curvas directoras hay cuatro curvas de nivel con un trazo más fino» y «la diferencia de nivel (intervalo) entre dos curvas contiguas es de 20 metros»; 300 − 2×20 = 260 m.",
  r: "Temario Cabo · 2.2 Cartografía (cálculo de altitud)"
 },
 {
  c: "cabo1", b: "B2", t: "Topografía", d: "M", id: "ctg055",
  q: "Al orientar un mapa con brújula se hace coincidir inicialmente el Norte de la cuadrícula con el magnético. Para hacerlo correctamente habría que…",
  o: [
   "restar siempre la altitud media de la hoja del mapa, que figura en su leyenda inferior.",
   "girar el mapa hasta que la aguja de la brújula marque el rumbo inverso de la marcha.",
   "sumar o restar la declinación y la convergencia de la hoja, que figuran en su margen.",
   "colocar la brújula sobre una curva directora del mapa y alinearla con su rotulación."
  ],
  a: 2,
  x: "Temario Cabo, cabo:2.2: «estamos haciendo coincidir inicialmente el Norte de la cuadrícula del mapa con el Norte Magnético, que se considera suficiente» y «para hacerlo correctamente habría que sumar o restar la declinación y la convergencia de la hoja (estos valores figuran en el margen de la hoja del mapa)».",
  r: "Temario Cabo · 2.2 Orientación (mapa con brújula)"
 },
 {
  c: "cabo1", b: "B2", t: "Topografía", d: "M", id: "ctg056",
  q: "En el método de la intersección para situarse, las referencias identificadas en terreno y mapa deben ser…",
  o: [
   "una como mínimo, aunque es preferible disponer de dos referencias claras.",
   "cuatro como mínimo, para que las rectas formen un cuadrado de error.",
   "exactamente dos, porque una tercera referencia falsearía la posición.",
   "dos como mínimo, aunque es preferible tener tres localizadas en el mapa."
  ],
  a: 3,
  x: "Temario Cabo, cabo:2.2: «necesitaremos un mínimo de dos, pero es preferible tener tres localizadas sobre el mapa» y con tres «las tres rectas marcadas se cruzarán formando (generalmente) un pequeño triángulo, en cuyo centro nos encontramos».",
  r: "Temario Cabo · 2.2 Cartografía (intersección)"
 },
 {
  c: "cabo1", b: "B2", t: "Topografía", d: "M", id: "ctg057",
  q: "El rumbo de una dirección AB medido con la brújula es de 250º. Su rumbo inverso BA es de…",
  o: [
   "70º, porque el rumbo inverso difiere del rumbo en 180º para la misma dirección.",
   "430º, porque al rumbo directo medido se le suman siempre 180º sin reducir el ángulo.",
   "110º, porque el rumbo inverso es el ángulo complementario del rumbo directo medido.",
   "250º, porque ambas direcciones forman el mismo ángulo con el Norte magnético de la zona."
  ],
  a: 0,
  x: "Temario Cabo, cabo:2.2: «el rumbo inverso (R BA) difiere del rumbo (R AB) en 180°, para una misma dirección»; 250º − 180º = 70º.",
  r: "Temario Cabo · 2.2 Cartografía (rumbo inverso)"
 },
 {
  c: "cabo1", b: "B2", t: "Topografía", d: "M", id: "ctg058",
  q: "Además de medir orientaciones, el transportador T-12 facilita otras tareas porque lleva representados…",
  o: [
   "el mapa de declinaciones magnéticas de la Península y la tabla de mareas de todo el litoral.",
   "escalas gráficas y coordinatógrafos 1:50.000 y 1:25.000, diapasón de pendientes y tabla de equivalencias angulares.",
   "los signos convencionales del mapa militar en operaciones y la leyenda completa de la hoja.",
   "el calendario anual de fases lunares y las horas de salida y puesta del Sol en la zona."
  ],
  a: 1,
  x: "Temario Cabo, cabo:2.2: «en él están representadas escalas gráficas (1:50.000 y 1:25.000), coordinatógrafos (1:50.000 y 1:25.000), diapasón de pendientes y una tabla con las equivalencias entre los distintos sistemas de medidas angulares».",
  r: "Temario Cabo · 2.2 Cartografía (transportador T-12)"
 },
 {
  c: "cabo1", b: "B2", t: "Topografía", d: "D", id: "ctg059",
  q: "En un mapa 1:50.000 mides 2 cm entre A (900 m) y B (780 m). La pendiente media de A a B es…",
  o: [
   "+12 %, porque se suben 120 metros por cada 1.000 de distancia reducida.",
   "−6 %, porque el desnivel de 120 metros se reparte en 2.000 metros.",
   "−12 %, porque se bajan 120 metros por cada 1.000 de distancia reducida.",
   "−24 %, porque la distancia reducida entre ambos puntos es de 500 metros."
  ],
  a: 2,
  x: "Temario Cabo, cabo:2.2: «La pendiente entre A y B nos indica los metros que se sube (valor positivo) o los que se baja (valor negativo) por cada 100 metros de distancia reducida u horizontal». 2 cm a 1:50.000 = 1.000 m; desnivel −120 m → −12 %.",
  r: "Temario Cabo · 2.2 Cartografía (cálculo de pendiente)"
 },
 {
  c: "cabo1", b: "B2", t: "Topografía", d: "D", id: "ctg060",
  q: "Entre dos puntos la distancia reducida es de 800 m y el desnivel de 600 m. La distancia geométrica o real recorrida es…",
  o: [
   "1.400 metros, suma directa de la distancia reducida y del desnivel entre ambos puntos.",
   "200 metros, diferencia entre la distancia reducida medida y el desnivel dado en el enunciado.",
   "700 metros, media aritmética de la distancia reducida y el desnivel entre los dos puntos.",
   "1.000 metros, hipotenusa del triángulo rectángulo de catetos 800 y 600."
  ],
  a: 3,
  x: "Temario Cabo, cabo:2.2: «La distancia real recorrida, distancia geométrica, la podemos calcular mediante el teorema de Pitágoras (en un triángulo rectángulo, la hipotenusa es igual a la raíz cuadrada de la suma de los cuadrados de sus catetos)»; √(800²+600²) = 1.000 m.",
  r: "Temario Cabo · 2.2 Cartografía (distancia geométrica)"
 }
];
/* Contraste id → fuente → literal (grep en galon/js/teoria-cabo.js, cabo:2.2):
   ctg049 curvas directoras marrón grueso rotuladas 100 en 100 · ctg050 «no se
   cruzan entre sí» · ctg051 equidistancia en leyenda inferior bajo escalas
   gráficas · ctg052 cuadrícula cuadrado de un kilómetro de lado · ctg053
   altitud sobre curva = la de dicha curva · ctg054 cuatro finas entre
   directoras, intervalo 20 m (300−40=260) · ctg055 declinación y convergencia
   en el margen · ctg056 mínimo dos referencias, preferible tres, triángulo ·
   ctg057 rumbo inverso difiere 180º (250−180=70) · ctg058 T-12 escalas,
   coordinatógrafos, diapasón y tabla de equivalencias · ctg059 pendiente
   metros subidos/bajados por 100 m reducidos (−120/1.000=−12 %) · ctg060
   Pitágoras distancia geométrica (√(800²+600²)=1.000).
   Descartes por ya preguntados: sistemas de coordenadas, ejes X/Y, Pothenot,
   referencia conocida, altitud entre curvas 1/4 y 1/4-3/4, uso de brújula,
   cuadrícula 3505/355053, coordinatógrafo, polares, intersección rectas,
   T-12 graduación 64, pendiente 6 %, milésima, Nortes, navegación por tramos. */
