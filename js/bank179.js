/* bank179 · CABO 1º · TOPOGRAFÍA (6) + GEOGRAFÍA (3) + HISTORIA (3) · 12 preguntas (c1t011-c1t022)
   FUENTES: temario oficial Cabo CEFOT 1 nov-2025 (js/teoria-cabo.js, cabo:2.2 Cartografía/
   Orientación) y Libro de Geografía e Historia de España ME7-030 (ed. 2006, cursos de Cabo 1º),
   en teoria-txt/. Huecos: Topografía 29, Geografía 32, Historia 32 en Cabo 1º.
   ids c1t001-c1t010 ya existían: se continúa en c1t011. b: Topografía B1 (como las existentes),
   Geografía/Historia B3 según temario-cabo1.js (bloque 3, Geografía e historia de España).
   Auditoría: F4/M6/D2 · correctas A3/B3/C3/D3 · sin duplicados. */
"use strict";
window.QUESTIONS179 = [
 {
  c: "cabo1", b: "B1", t: "Topografía", d: "F", id: "c1t011",
  q: "La pendiente entre dos puntos A y B del terreno indica…",
  o: [
   "los metros que se sube o se baja por cada 100 metros de distancia reducida u horizontal.",
   "los metros que se sube o se baja por cada kilómetro de distancia geométrica recorrida sobre el terreno.",
   "el ángulo que forma la visual con el Norte Magnético, medido en el sentido horario.",
   "la diferencia de cota entre ambos puntos dividida por la equidistancia de las curvas."
  ],
  a: 0,
  x: "Temario Cabo, cabo:2.2: «La pendiente entre A y B nos indica los metros que se sube (valor positivo) o los que se baja (valor negativo) por cada 100 metros de distancia reducida u horizontal». Por eso se expresa en tantos por ciento.",
  r: "Temario Cabo · 2.2 Cartografía (pendiente)"
 },
 {
  c: "cabo1", b: "B1", t: "Topografía", d: "D", id: "c1t012",
  q: "En un mapa 1:50.000 mides 1,2 cm entre A (850 m) y B (725 m). La pendiente media de A a B es…",
  o: [
   "+20,833 %, porque el recorrido entre ambos puntos es de subida continuada.",
   "-20,833 %, porque se bajan 125 m en 600 m de distancia reducida.",
   "-12,5 %, porque se bajan 125 m en 1.000 m de distancia reducida.",
   "+12,5 %, porque la diferencia de nivel se toma siempre en valor absoluto."
  ],
  a: 1,
  x: "Ejemplo literal del temario (cabo:2.2): diferencia de nivel 725-850=-125 m; distancia reducida 1,2 cm x 50.000 = 600 m; «Pendiente =-125x100/600 = -20,833%». Negativa porque el recorrido es de bajada.",
  r: "Temario Cabo · 2.2 Cartografía (cálculo de pendiente)"
 },
 {
  c: "cabo1", b: "B1", t: "Topografía", d: "M", id: "c1t013",
  q: "Un punto del mapa está entre dos curvas de nivel, a menos de 1/4 de distancia de una de ellas. Su altitud se considera…",
  o: [
   "la media aritmética de las cotas de las dos curvas de nivel que lo rodean.",
   "la cota de la curva directora más próxima, redondeada a la decena superior.",
   "la misma que la de dicha curva de nivel de la que está más cerca.",
   "indeterminada, hasta que se comprueba sobre el terreno con un altímetro."
  ],
  a: 2,
  x: "Temario Cabo, cabo:2.2: «Si se encuentra a menos de 1/4 de distancia de una de las curvas de nivel, se considerará que su altitud es la misma de dicha curva de nivel». Entre 1/4 y 3/4 se toma el punto medio.",
  r: "Temario Cabo · 2.2 Cartografía (altitud de un punto)"
 },
 {
  c: "cabo1", b: "B1", t: "Topografía", d: "M", id: "c1t014",
  q: "La distancia geométrica (real recorrida) entre dos puntos se calcula…",
  o: [
   "multiplicando la distancia reducida por el denominador de la escala del mapa.",
   "sumando la distancia reducida y la diferencia de nivel entre ambos puntos.",
   "dividiendo la diferencia de nivel entre la distancia reducida y por cien.",
   "por el teorema de Pitágoras, con la distancia reducida y la diferencia de nivel."
  ],
  a: 3,
  x: "Temario Cabo, cabo:2.2: «La distancia real recorrida, distancia geométrica, la podemos calcular mediante el teorema de Pitágoras»; DG² = diferencia de nivel² + distancia reducida² (en el ejemplo, 612,88 m).",
  r: "Temario Cabo · 2.2 Cartografía (distancia geométrica)"
 },
 {
  c: "cabo1", b: "B1", t: "Topografía", d: "F", id: "c1t015",
  q: "El rumbo de una dirección AB es el ángulo que forma…",
  o: [
   "el Norte Magnético con esa dirección, medido desde el Norte Magnético en el sentido de las agujas del reloj.",
   "el Norte Geográfico con esa dirección, medido desde el Norte Geográfico en sentido contrario a las agujas del reloj.",
   "el norte de cuadrícula con esa dirección, medido sobre el plano con el transportador T-12.",
   "la dirección AB con la línea de máxima pendiente del terreno en el punto de estación."
  ],
  a: 0,
  x: "Temario Cabo, cabo:2.2: «El rumbo de una dirección AB es el ángulo que forma el Norte Magnético con esa dirección medida desde el Norte Magnético a la dirección, en el sentido de las agujas del reloj». Se obtiene midiendo en el terreno con la brújula.",
  r: "Temario Cabo · 2.2 Orientación (rumbo)"
 },
 {
  c: "cabo1", b: "B1", t: "Topografía", d: "M", id: "c1t016",
  q: "En milésimas artilleras, una circunferencia completa equivale a…",
  o: [
   "360 milésimas, una por cada grado sexagesimal de la circunferencia completa.",
   "6.400 milésimas artilleras, que equivalen a los 360º sexagesimales.",
   "4.000 milésimas artilleras, que equivalen a los 400 grados centesimales.",
   "1.000 milésimas artilleras, una por cada metro de la cuadrícula kilométrica."
  ],
  a: 1,
  x: "Temario Cabo, cabo:2.2: la graduación puede ir «en grados sexagesimales (º) o en milésimas artilleras (ºº), teniendo presente que una circunferencia son 360º, que equivalen a 6.400ºº».",
  r: "Temario Cabo · 2.2 Orientación (milésimas artilleras)"
 },
 {
  c: "cabo1", b: "B3", t: "Geografía", d: "F", id: "c1t017",
  q: "La región oceánica española («España húmeda o verde») se caracteriza por…",
  o: [
   "precipitaciones escasas e irregulares durante todo el año, con sequía estival y lluvias torrenciales frecuentes.",
   "veranos muy calurosos e inviernos fríos, con amplitud térmica en torno a 20ºC.",
   "lluvias muy abundantes, superiores a 800 mm y regulares todo el año, sin sequía estival.",
   "lluvias superiores a 1.000 mm anuales y temperatura media anual inferior a 10ºC."
  ],
  a: 2,
  x: "ME7-030: «Las lluvias son muy abundantes (superiores a 800 mm) y regulares durante todos los meses del año, sin que podamos decir que existe una sequía estival… distinguiéndose esta región como la España húmeda o verde». La opción de 1.000 mm es la región de montaña.",
  r: "ME7-030 · Geografía (región oceánica)"
 },
 {
  c: "cabo1", b: "B3", t: "Geografía", d: "M", id: "c1t018",
  q: "En la costa mediterránea, el máximo de lluvias se da en otoño debido a…",
  o: [
   "las borrascas que entran por el golfo de Cádiz en otoño e invierno.",
   "el desplazamiento del anticiclón de las Azores hacia el norte en verano.",
   "las lluvias orográficas, al descargar los frentes en las cordilleras costeras.",
   "la gota fría, tras perder las borrascas atlánticas su humedad al cruzar la Península."
  ],
  a: 3,
  x: "ME7-030, clima mediterráneo marítimo: «Costa mediterránea: Las precipitaciones son menores porque las borrascas atlánticas la mayoría de las veces han perdido su humedad al atravesar la península… El máximo de lluvias se da en otoño debido a la gota fría».",
  r: "ME7-030 · Geografía (clima mediterráneo litoral)"
 },
 {
  c: "cabo1", b: "B3", t: "Geografía", d: "D", id: "c1t019",
  q: "En la región de montaña (más de 1.000 m de altitud), la temperatura disminuye…",
  o: [
   "0,6ºC por cada 100 metros que se asciende, y aumentan las precipitaciones.",
   "1ºC por cada 100 metros que se asciende, y disminuyen las precipitaciones.",
   "0,6ºC por cada 1.000 metros que se asciende, sin variar las precipitaciones.",
   "6ºC por cada 100 metros que se asciende, con lluvias escasas todo el año."
  ],
  a: 0,
  x: "ME7-030: «Se da en las zonas situadas a más de 1000 metros de altitud. A estas altitudes las temperaturas disminuyen (la temperatura baja 0.6ºC por cada 100 metros) y aumentan las precipitaciones (lluvias orográficas)», superando los 1.000 mm anuales.",
  r: "ME7-030 · Geografía (región de montaña)"
 },
 {
  c: "cabo1", b: "B3", t: "Historia", d: "F", id: "c1t020",
  q: "Las Cortes de Cádiz promulgaron la primera Constitución española en…",
  o: [
   "1808, al comenzar la Guerra de la Independencia contra Napoleón.",
   "1812, tras celebrarse las Cortes entre 1810 y 1812.",
   "1814, con la restauración del absolutismo de Fernando VII.",
   "1837, como constitución progresista del reinado de Isabel II."
  ],
  a: 1,
  x: "ME7-030, cronología del siglo XIX: «1810-1812: CELEBRACIÓN DE LAS CORTES DE CÁDIZ Y PROMULGACIÓN DE LA PRIMERA CONSTITUCIÓN ESPAÑOLA». En 1814 Fernando VII restauró el absolutismo.",
  r: "ME7-030 · Historia (Cortes de Cádiz, 1812)"
 },
 {
  c: "cabo1", b: "B3", t: "Historia", d: "M", id: "c1t021",
  q: "La victoria musulmana de Guadalete, que supuso el fin del reino visigodo, fue en el año…",
  o: [
   "507, con el fin del reino visigodo de Tolosa en la Galia.",
   "722, con la batalla de Covadonga y el inicio de la Reconquista cristiana en el norte peninsular.",
   "711, tras la invasión musulmana de la Península Ibérica.",
   "756, con la proclamación del emirato independiente de Córdoba."
  ],
  a: 2,
  x: "ME7-030: «La victoria árabe en Guadalete (711) supuso el fin del reino visigodo» y la Historia Antigua en España abarca «hasta la conquista musulmana (año 711)».",
  r: "ME7-030 · Historia (Guadalete, 711)"
 },
 {
  c: "cabo1", b: "B3", t: "Historia", d: "M", id: "c1t022",
  q: "La desamortización de Mendizábal, en el reinado de Isabel II, tuvo lugar en…",
  o: [
   "1820, al comienzo del Trienio Liberal tras el pronunciamiento de Rafael del Riego en Las Cabezas de San Juan.",
   "1845, con la promulgación de la Constitución moderada.",
   "1868, con la Revolución de «La Gloriosa» y el destronamiento de Isabel II.",
   "1836, durante la primera guerra carlista (1833-1839)."
  ],
  a: 3,
  x: "ME7-030, cronología: «1833: 1ª GUERRA CARLISTA · 1836: DESAMORTIZACIÓN DE MENDIZÁBAL · 1837: CONSTITUCIÓN PROGRESISTA · 1839: CONVENIO DE VERGARA, FIN DE LA 1ª GUERRA CARLISTA».",
  r: "ME7-030 · Historia (desamortización de Mendizábal)"
 }
];

/* CONTRASTE (literal localizado por grep en teoria-cabo.js cabo:2.2 y en ME7-030):
   c1t011 → pendiente → «metros que se sube (valor positivo) o los que se baja (valor negativo)
            por cada 100 metros de distancia reducida u horizontal»
   c1t012 → cálculo → «Pendiente =-125x100/600 = -20,833%» (850→725 m, 1,2 cm a 1/50.000)
   c1t013 → altitud → «a menos de 1/4 de distancia de una de las curvas de nivel, se considerará
            que su altitud es la misma de dicha curva de nivel»
   c1t014 → distancia geométrica → «la podemos calcular mediante el teorema de Pitágoras»
   c1t015 → rumbo → «ángulo que forma el Norte Magnético con esa dirección… en el sentido de
            las agujas del reloj»
   c1t016 → milésimas → «una circunferencia son 360º, que equivalen a 6.400ºº»
   c1t017 → región oceánica → «lluvias muy abundantes (superiores a 800 mm) y regulares…
            España húmeda o verde»
   c1t018 → costa mediterránea → «El máximo de lluvias se da en otoño debido a la gota fría»
   c1t019 → región de montaña → «la temperatura baja 0.6ºC por cada 100 metros»
   c1t020 → Cádiz → «1810-1812: CELEBRACIÓN DE LAS CORTES DE CÁDIZ Y PROMULGACIÓN DE LA
            PRIMERA CONSTITUCIÓN ESPAÑOLA»
   c1t021 → Guadalete → «La victoria árabe en Guadalete (711) supuso el fin del reino visigodo»
   c1t022 → Mendizábal → «1836: DESAMORTIZACIÓN DE MENDIZÁBAL»
   Sin duplicar enunciados cabo1 existentes de Topografía/Geografía/Historia (29/32/32). */
