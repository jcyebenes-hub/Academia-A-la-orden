/* bank217 · CABO 1º · TOPOGRAFÍA (6) + GEOGRAFÍA (6) · 12 preguntas (ctg013-ctg024)
   FUENTES: temario oficial Cabo CEFOT 1 nov-2025 (js/teoria-cabo.js, cabo:2.2 Cartografía/
   Orientación) y Libro de Geografía e Historia de España ME7-030 (ed. 2006, cursos de
   Cabo 1º), en teoria-txt/. El temario JUL22 de Formación Común no contiene cartografía
   ni geografía física, como ya se anotó en bank179.
   ids ctg001-ctg012 ya existían (bank195, Cabo): se continúa en ctg013, comprobado libre.
   b: Topografía B1 (como las existentes de Cabo 1º), Geografía B3 según temario-cabo1.js
   (bloque 3, Geografía e historia de España, temas 11-12).
   Sin duplicar c1o043-c1o048, c1t011-c1t019 ni c1q001-c1q012.
   Auditoría: F4/M6/D2 · correctas A3/B3/C3/D3 · fuga ≤3/12 · sin duplicados. */
"use strict";
window.QUESTIONS217 = [
 {
  c: "cabo1", b: "B1", t: "Topografía", d: "F", id: "ctg013",
  q: "En el mapa militar, la cuadrícula kilométrica «3505» se numera por las líneas que se cruzan en su esquina…",
  o: [
   "inferior izquierda (suroeste): la vertical «35» y la horizontal «05».",
   "superior derecha (noreste): la vertical «05» y la horizontal «35» de la hoja.",
   "inferior derecha (sureste), tomando primero la línea horizontal y luego la vertical.",
   "superior izquierda (noroeste), que es la esquina de referencia de cada cuadrícula."
  ],
  a: 0,
  x: "Temario Cabo, cabo:2.2: «La numeración correspondiente a cada cuadrícula kilométrica viene determinada por las de la línea vertical y la horizontal que se cruzan en la esquina inferior izquierda (suroeste) de la cuadrícula. Así, la cuadrícula “3505” corresponde al lugar donde se cruzan la línea vertical “35” y la línea horizontal “05”».",
  r: "Temario Cabo · 2.2 Cartografía (cuadrícula kilométrica)"
 },
 {
  c: "cabo1", b: "B1", t: "Topografía", d: "F", id: "ctg014",
  q: "Si das las coordenadas de un punto como «355053» en vez de «3505», la precisión de la localización es…",
  o: [
   "la misma, porque ambas referencias señalan exactamente la misma cuadrícula kilométrica.",
   "mayor: el error es inferior a 100 metros, frente a hasta 1.000 metros con «3505».",
   "menor, porque al añadir dígitos se multiplica la posibilidad de error al leer el mapa.",
   "exacta al metro, porque seis dígitos siempre sitúan el punto sin margen de error."
  ],
  a: 1,
  x: "Temario Cabo, cabo:2.2: «si damos “3505” como coordenadas del punto, nos estamos refiriendo a un punto situado en la cuadrícula de 1 km, siendo por lo tanto muy escasa la precisión (posibilidad de error de hasta 1.000 metros); si damos como coordenadas “355053”, la precisión de las coordenadas es mayor, pues estamos dando la situación del punto con un error inferior a 100 metros».",
  r: "Temario Cabo · 2.2 Cartografía (precisión de coordenadas)"
 },
 {
  c: "cabo1", b: "B1", t: "Topografía", d: "M", id: "ctg015",
  q: "El coordinatógrafo, tira en forma de ángulo recto abierto hacia la izquierda, permite hallar de las coordenadas…",
  o: [
   "los dos primeros números y el cuarto y el quinto, que son los de la cuadrícula.",
   "únicamente la altitud del punto, comparándolo con las curvas directoras próximas.",
   "el tercer y el sexto números, con sus marcas de 100 metros horizontal y vertical.",
   "el rumbo inverso de la dirección, sin necesidad de emplear la brújula en el terreno."
  ],
  a: 2,
  x: "Temario Cabo, cabo:2.2: «El coordinatógrafo consiste en una tira de cartulina o plástico en forma de ángulo recto abierto hacia la izquierda y que contiene una escala vertical y otra horizontal» y «El coordinatógrafo nos permitirá hallar el 3º y 6º números de las coordenadas».",
  r: "Temario Cabo · 2.2 Cartografía (coordinatógrafo)"
 },
 {
  c: "cabo1", b: "B1", t: "Topografía", d: "M", id: "ctg016",
  q: "Para situar un punto por coordenadas polares se necesita, además de una referencia de coordenadas conocidas…",
  o: [
   "un GPS y una ortofotografía reciente de la zona, para contrastar la posición obtenida.",
   "tres referencias claras del terreno y un papel transparente para dibujar los ángulos.",
   "conocer la equidistancia de las curvas de nivel y la declinación magnética de la hoja.",
   "una brújula o declinatoria, un medio para medir distancias y otro para medir ángulos."
  ],
  a: 3,
  x: "Temario Cabo, cabo:2.2: «Para situar un punto por coordenadas polares necesitaremos: Una referencia o punto de estación de coordenadas conocidas. Una brújula o cualquier otro aparato provisto de una declinatoria. Un medio para medir distancias (normalmente a la estima). Un medio para medir ángulos (T-12 o transportador de ángulos)».",
  r: "Temario Cabo · 2.2 Cartografía (coordenadas polares)"
 },
 {
  c: "cabo1", b: "B1", t: "Topografía", d: "D", id: "ctg017",
  q: "En el método de la intersección para situarse en el mapa, si se usan tres referencias, las tres rectas trazadas…",
  o: [
   "formarán generalmente un pequeño triángulo, en cuyo centro nos encontramos.",
   "se cruzarán todas en un único punto exacto, que será el punto de estación buscado.",
   "deben cortarse dos a dos formando un cuadrado cuyo vértice suroeste es la posición.",
   "solo sirven si las tres referencias están alineadas con el punto de estación desconocido."
  ],
  a: 0,
  x: "Temario Cabo, cabo:2.2: «necesitaremos un mínimo de dos, pero es preferible tener tres localizadas sobre el mapa» y «si, por el contrario, hemos utilizado tres referencias (mayor precisión), las tres rectas marcadas se cruzarán formando (generalmente) un pequeño triángulo, en cuyo centro nos encontramos».",
  r: "Temario Cabo · 2.2 Cartografía (método de la intersección)"
 },
 {
  c: "cabo1", b: "B1", t: "Topografía", d: "M", id: "ctg018",
  q: "Al emplear el transportador T-12, la dirección marcada por la graduación «64» (6.400) coincide con…",
  o: [
   "el norte magnético que señala la aguja imantada de la brújula en ese momento.",
   "la dirección del norte de la cuadrícula del mapa sobre el que se está trabajando.",
   "la dirección del punto de destino, una vez unido con el hilo al punto de origen.",
   "el sur geográfico, porque el T-12 se gradúa en milésimas artilleras desde el sur."
  ],
  a: 1,
  x: "Temario Cabo, cabo:2.2: «Hacer coincidir el centro del T-12 con el punto origen, teniendo en cuenta que la dirección marcada por la graduación “64” (6.400) coincide con la dirección del norte de la cuadrícula». Todo su contorno está graduado en milésimas artilleras.",
  r: "Temario Cabo · 2.2 Orientación (transportador T-12)"
 },
 {
  c: "cabo1", b: "B3", t: "Geografía", d: "F", id: "ctg019",
  q: "La Meseta, que ocupa el espacio central de la Península Ibérica, representa de su superficie total…",
  o: [
   "el 25 %, y presenta una inclinación general hacia el este, hacia el Mediterráneo.",
   "el 65 %, drenada en su totalidad por los ríos de la vertiente atlántica peninsular.",
   "el 45 %, y presenta una inclinación hacia el oeste, hacia el océano Atlántico.",
   "el 9 %, porcentaje que corresponde en realidad a la superficie de alta montaña."
  ],
  a: 2,
  x: "ME7-030, Geografía: «La Meseta: Ocupa el espacio central de la Península Ibérica y el 45% de la superficie total. Presenta una inclinación hacia el Oeste (Atlántico)». El 9 % es el territorio de alta montaña.",
  r: "ME7-030 · Geografía (la Meseta)"
 },
 {
  c: "cabo1", b: "B3", t: "Geografía", d: "F", id: "ctg020",
  q: "En el área caliza del roquedo peninsular, la caliza se disuelve con el agua y da lugar a un relieve con…",
  o: [
   "cárcavas formadas por la erosión de las lluvias torrenciales sobre arcillas y yesos.",
   "materiales muy antiguos como granitos, pizarra, cuarcita y mármol, malos para cultivar.",
   "páramos, relieves en cuesta y campiñas, muy aptos para el cultivo de secano extensivo.",
   "cuevas de estalactitas y estalagmitas, simas y dolinas, como en Pirineos o el Bético."
  ],
  a: 3,
  x: "ME7-030, Geografía: «Área caliza, la roca predominante es la caliza, que se disuelve facilmente con el agua de lluvia, de un río o de un acuífero. Se crea así un relieve complejo en el que destacan las cuevas de estalactitas y estalagmitas, las simas y las dolinas. Se dan en los Montes Vascos, Pirineos, Sistema Ibérico y Sistema Bético».",
  r: "ME7-030 · Geografía (área caliza)"
 },
 {
  c: "cabo1", b: "B3", t: "Geografía", d: "M", id: "ctg021",
  q: "La depresión del Ebro es una llanura de forma triangular delimitada por…",
  o: [
   "los Pirineos, el Sistema Ibérico y la Cordillera Costero Catalana, hasta su delta.",
   "Sierra Morena y las Cordilleras Béticas, en paralelo a ambas alineaciones montañosas.",
   "la Cordillera Cantábrica, el Macizo Galaico y el Sistema Central, al norte de la Meseta.",
   "el Sistema Central y los Montes de Toledo, que la separan de la submeseta meridional."
  ],
  a: 0,
  x: "ME7-030, Geografía: «Depresión del Ebro: Llanura de forma triangular delimitada por tres conjuntos montañosos, Pirineos, Sistema Ibérico y Cordillera Costero Catalana, hasta su desembocadura en forma de delta. Presenta unas altitudes medias entre los 200 y 300 metros».",
  r: "ME7-030 · Geografía (depresión del Ebro)"
 },
 {
  c: "cabo1", b: "B3", t: "Geografía", d: "M", id: "ctg022",
  q: "La costa gallega se distingue del resto del litoral peninsular porque es…",
  o: [
   "rectilínea, alta y rocosa, con acantilados y pequeñas rías cortas sin ramificaciones.",
   "la más articulada, con anchas y profundas rías, altas y bajas, como Arosa o Vigo.",
   "baja y arenosa, de playa continua en torno a un golfo bañado por el Atlántico.",
   "una planicie litoral de costas bajas y largas playas, como el golfo de Valencia."
  ],
  a: 1,
  x: "ME7-030, Geografía: «costa gallega es la más articulada del litoral español, con sus anchas y profundas rías. Entre ellas podemos distinguir las Rías altas (Ferrol, Ares, Betanzos y La Coruña), más abiertas que las Rías Bajas (Muros-Noya, Arosa, Pontevedra y Vigo)».",
  r: "ME7-030 · Geografía (costa gallega)"
 },
 {
  c: "cabo1", b: "B3", t: "Geografía", d: "D", id: "ctg023",
  q: "En Canarias, el piso supracanario, presente solo en Tenerife y La Palma por encima de los 2.200 m, se caracteriza por…",
  o: [
   "el bosque de laurisilva muy denso y el fayal-brezal, entre los 800 y los 1.200 metros.",
   "los matorrales ralos, el cardón y la tabaiba, desde el nivel del mar hasta 200 metros.",
   "una acusada desnudez, pero gran diversidad florística, con la violeta del Teide.",
   "el bosque de coníferas de pino canario, adaptado a las condiciones de frío y aridez."
  ],
  a: 2,
  x: "ME7-030, Geografía: «El piso supracanario, por encima de los 2200, presente solo en Tenerife y La Palma, caracterizado por una acusada desnudez, pero de gran diversidad florística, apareciendo el endemismo característico, la violeta del Teide».",
  r: "ME7-030 · Geografía (pisos de vegetación canarios)"
 },
 {
  c: "cabo1", b: "B3", t: "Geografía", d: "M", id: "ctg024",
  q: "La vertiente cantábrica ocupa solamente el 4 % de la superficie peninsular, pero tiene gran importancia hidrológica porque…",
  o: [
   "drena el 65 % de la superficie peninsular con ríos largos de escasa pendiente y caudal elevado.",
   "constituye el 31 % de la superficie peninsular y contiene al Ebro, su único gran río.",
   "sus ríos son navegables en su curso bajo, peculiaridad que no se da en las demás vertientes.",
   "es la zona de mayores entradas de agua de toda la Península, con ríos cortos y pendientes."
  ],
  a: 3,
  x: "ME7-030, Geografía: «Ocupa solamente un 4% de la superficie peninsular, tiene una gran importancia hidrológica, puesto que constituye la zona de mayores entradas de agua de toda la Península» y «Los ríos son cortos y muy pendientes».",
  r: "ME7-030 · Geografía (vertiente cantábrica)"
 }
];
/* CONTRASTE id → fuente → literal (grep normalizado):
   ctg013 cabo:2.2 «esquina inferior izquierda (suroeste) de la cuadrícula» / «3505»
   ctg014 cabo:2.2 «error de hasta 1.000 metros» / «error inferior a 100 metros»
   ctg015 cabo:2.2 «ángulo recto abierto hacia la izquierda» / «hallar el 3º y 6º números»
   ctg016 cabo:2.2 «Para situar un punto por coordenadas polares necesitaremos»
   ctg017 cabo:2.2 «mínimo de dos, pero es preferible tener tres» / «pequeño triángulo, en cuyo centro nos encontramos»
   ctg018 cabo:2.2 «graduación “64” (6.400) coincide con la dirección del norte de la cuadrícula»
   ctg019 ME7-030 «Ocupa el espacio central de la Península Ibérica y el 45% de la superficie total»
   ctg020 ME7-030 «cuevas de estalactitas y estalagmitas, las simas y las dolinas»
   ctg021 ME7-030 «Llanura de forma triangular delimitada por tres conjuntos montañosos, Pirineos, Sistema Ibérico y Cordillera Costero Catalana»
   ctg022 ME7-030 «costa gallega es la más articulada del litoral español, con sus anchas y profundas rías» (en la fuente: «Las costa gallega»)
   ctg023 ME7-030 «piso supracanario, por encima de los 2200, presente solo en Tenerife y La Palma»
   ctg024 ME7-030 «Ocupa solamente un 4% de la superficie peninsular» / «zona de mayores entradas de agua»
   Descartados por ya preguntados en Cabo 1º: escala del mapa militar y husos UTM
   (c1o043/c1o044), equidistancia (c1o045), tres nortes (c1o046), rumbo inverso
   (c1o047), pendiente y su cálculo (c1t011/c1t012), altitud entre curvas (c1t013),
   vertientes y río más caudaloso (c1q001/c1q002), Pirineos frontera y techo
   peninsular (c1q003/c1q004), España húmeda y gota fría (c1t017/c1t018). */
