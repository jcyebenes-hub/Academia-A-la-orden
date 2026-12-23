/* bank253 · CABO 1º · TOPOGRAFÍA (6) + GEOGRAFÍA/HISTORIA (6) · 12 preguntas (ctg025-ctg036)
   FUENTES: temario oficial Cabo CEFOT 1 nov-2025 (js/teoria-cabo.js, cabo:2.2 Cartografía/
   Orientación) y Libro de Geografía e Historia de España ME7-030 (cursos de Cabo 1º),
   en teoria-txt/. El temario JUL22 de Formación Común no contiene cartografía ni
   geografía física, como ya se anotó en bank179/bank217.
   NOTA ids: ctg013-ctg024 ya existían (bank217, Cabo 1º Topografía/Geografía) y
   ctg001-ctg012 en bank195 (Cabo): se continúa en ctg025, comprobado libre en
   galon + drafts + repo staging.
   b: Topografía B1 (como las existentes de Cabo 1º), Geografía/Historia B3 según
   temario-cabo1.js (bloque 3, Geografía e historia de España).
   Sin duplicar c1o043-c1o048, c1t011-c1t022, c1q001-c1q024, chd001-chd006 ni
   ctg013-ctg024.
   Auditoría: F4/M6/D2 · correctas A3/B3/C3/D3 · fuga ≤3/12 · sin duplicados. */
"use strict";
window.QUESTIONS253 = [
 {
  c: "cabo1", b: "B1", t: "Topografía", d: "F", id: "ctg025",
  q: "Los sistemas para situar un punto en un mapa son las coordenadas geográficas, las polares y las rectangulares. De ellos, el temario trata…",
  o: [
   "las polares (dirección y distancia) y las rectangulares (X e Y).",
   "solo las geográficas, por ser las de latitud y longitud del punto.",
   "las geográficas y las polares, descartando las rectangulares UTM.",
   "los tres por igual, sin dar prioridad a ningún sistema cartográfico."
  ],
  a: 0,
  x: "Temario Cabo, cabo:2.2: «Existen distintos sistemas para situar un punto en un mapa como son: — Las coordenadas geográficas (latitud y longitud). — Las coordenadas polares (dirección y distancia). — Las coordenadas rectangulares (X e Y)» y «se van a tratar dos de los tres sistemas anteriormente mencionado; situar un punto sobre el mapa mediante coordenadas polares y coordenadas rectangulares».",
  r: "Temario Cabo · 2.2 Cartografía (sistemas de coordenadas)"
 },
 {
  c: "cabo1", b: "B1", t: "Topografía", d: "F", id: "ctg026",
  q: "En las coordenadas rectangulares o cartesianas, el eje X (abscisas) y el eje Y (ordenadas) se numeran, respectivamente…",
  o: [
   "de derecha a izquierda el X, y de arriba abajo el eje Y del mapa.",
   "de izquierda a derecha el X, y de abajo arriba el eje Y del mapa.",
   "ambos desde el centro de la hoja hacia los bordes exteriores de ella.",
   "de abajo arriba el X, y de izquierda a derecha el eje Y del mapa."
  ],
  a: 1,
  x: "Temario Cabo, cabo:2.2: «El eje horizontal se denomina eje de abscisas o eje X; viene numerado de izquierda a derecha. El eje vertical se denomina eje de ordenadas o eje Y; viene numerado de abajo arriba».",
  r: "Temario Cabo · 2.2 Cartografía (ejes de coordenadas)"
 },
 {
  c: "cabo1", b: "B1", t: "Topografía", d: "M", id: "ctg027",
  q: "El método Pothenot o del papel transparente, alternativo a la intersección, exige identificar en el terreno y en el mapa…",
  o: [
   "una sola referencia conocida y medir su distancia a estima desde el punto.",
   "dos referencias claras y trazar sus rumbos inversos sobre la hoja del mapa.",
   "por lo menos tres puntos, medir los ángulos entre visuales y desplazar el papel hasta encajarlas.",
   "cuatro referencias alineadas dos a dos, para que las visuales se crucen siempre en ángulo recto sobre el mapa."
  ],
  a: 2,
  x: "Temario Cabo, cabo:2.2: «emplearemos el método Pothenot o del papel transparente» y «Se identifican, por lo menos, tres puntos del terreno en el mapa. Con ayuda de la brújula medimos los ángulos que forman en el terreno las visuales desde el punto de estación a cada uno de los puntos identificados» y «por sucesivos desplazamientos, se hace que las tres visuales pasen, cada una de ellas, por el punto que en el mapa le corresponda».",
  r: "Temario Cabo · 2.2 Cartografía (método Pothenot)"
 },
 {
  c: "cabo1", b: "B1", t: "Topografía", d: "M", id: "ctg028",
  q: "Por el método de una referencia conocida, para situarse en el mapa se traza desde la referencia…",
  o: [
   "la dirección del rumbo directo medido, marcando sobre ella la altitud del punto.",
   "una perpendicular a la cuadrícula, hasta cortar la curva directora más próxima.",
   "el rumbo inverso de las tres referencias, formando un pequeño triángulo central.",
   "la dirección del rumbo inverso y, sobre ella, la distancia medida a escala."
  ],
  a: 3,
  x: "Temario Cabo, cabo:2.2: «Tomando como origen la referencia, trazar sobre el mapa la dirección correspondiente al rumbo inverso (es conveniente emplear la orientación) y, sobre ella, marcar la distancia a escala. La marca así obtenida representa el punto en el cual nos encontramos».",
  r: "Temario Cabo · 2.2 Cartografía (una referencia conocida)"
 },
 {
  c: "cabo1", b: "B1", t: "Topografía", d: "D", id: "ctg029",
  q: "Un punto está entre dos curvas de nivel, a una distancia entre 1/4 y 3/4 de la separación entre ambas. Su altitud se considera…",
  o: [
   "la del punto medio de la distancia entre dichas curvas de nivel.",
   "la misma que la de la curva de nivel más baja de las dos próximas.",
   "la misma que la de la curva directora rotulada más cercana al punto.",
   "indeterminable, por lo que debe tomarse la cota del vértice geodésico."
  ],
  a: 0,
  x: "Temario Cabo, cabo:2.2: «Si se encuentra a una distancia entre 1/4 y 3/4 de la distancia existente entre las dos curvas de nivel en que se encuentra el punto, se considerará que su altitud es la que corresponde al punto medio de la distancia entre dichas curvas (punto C a 210 m)».",
  r: "Temario Cabo · 2.2 Cartografía (altitud entre curvas)"
 },
 {
  c: "cabo1", b: "B1", t: "Topografía", d: "M", id: "ctg030",
  q: "Para utilizar correctamente la brújula hay que hacerlo…",
  o: [
   "junto al vehículo, para apoyarla en una superficie metálica bien nivelada y firme del propio vehículo.",
   "lejos de vehículos, masas metálicas o líneas de alta tensión, y en posición horizontal.",
   "en vertical, alineando la línea de mira con el norte magnético de la aguja.",
   "sobre el mapa doblado, para que la aguja no oscile con el viento del terreno."
  ],
  a: 1,
  x: "Temario Cabo, cabo:2.2: «la utilización correcta de la brújula requiere hacerlo lejos de vehículos, masas metálicas o líneas eléctricas de alta tensión, colocándola en posición horizontal a fin de que pueda girar con total libertad la aguja sobre su soporte».",
  r: "Temario Cabo · 2.2 Orientación (uso de la brújula)"
 },
 {
  c: "cabo1", b: "B3", t: "Geografía", d: "F", id: "ctg031",
  q: "El Sistema Central, que divide la Meseta en dos, está formado principalmente por las sierras de…",
  o: [
   "Demanda, Neila, Urbión y Cebollera, en su tramo noroccidental más elevado.",
   "Alcudia, Despeñaperros y Los Pedroches, de escasas alturas sobre la llanura.",
   "Gata, Gredos, Guadarrama y Somosierra, a lo largo de unos 400 kilómetros.",
   "Gúdar, Javalambre y Peñagolosa, en el tramo levantino del sistema montañoso."
  ],
  a: 2,
  x: "ME7-030, Geografía: «Sistema Central: Divide a la meseta en dos. Presenta una longitud de 400 kms y una anchura de 35-70 kms» y «Las principales sierras que lo forman son, Sierra de Gata, Gredos, Guadarrama y Somosierra».",
  r: "ME7-030 · Geografía (Sistema Central)"
 },
 {
  c: "cabo1", b: "B3", t: "Geografía", d: "M", id: "ctg032",
  q: "En el Bajo Guadalquivir, de Sevilla a Sanlúcar, el proceso de colmatación forma…",
  o: [
   "los somontanos pirenaicos y las terrazas fluviales de los afluentes del Ebro.",
   "las cárcavas y badlands propios de las lluvias torrenciales del sureste árido.",
   "las rías anchas y profundas, altas y bajas, características del litoral gallego.",
   "las marismas y dunas, por la acción de los vientos de procedencia atlántica."
  ],
  a: 3,
  x: "ME7-030, Geografía: «Bajo Guadalquivir, desde Sevilla a Sanlúcar, forma un triángulo llano de no mas de 20 m de altura» y «Este sector sufre hoy en día un proceso de colmatación formándose las características marismas y dunas, debido a la acción de los vientos de procedencia atlántica».",
  r: "ME7-030 · Geografía (Bajo Guadalquivir)"
 },
 {
  c: "cabo1", b: "B3", t: "Geografía", d: "M", id: "ctg033",
  q: "La red hidrográfica de Baleares y Canarias es muy reducida porque…",
  o: [
   "la escasa pluviosidad y las cuencas pequeñas solo permiten torrentes cuando llueve en las islas.",
   "sus ríos vierten todos a la vertiente mediterránea peninsular, de cuencas cortas y de gran pendiente.",
   "la inclinación de la Península hacia el oeste desvía sus aguas hacia el océano Atlántico.",
   "el clima oceánico regulariza sus cauces durante todo el año, sin estiajes pronunciados."
  ],
  a: 0,
  x: "ME7-030, Geografía: «La red hidrográfica de Baleares y Canarias es muy reducida. La escasa pluviosidad, la naturaleza de los suelos, y la escasa superficie de las cuencas no permiten, salvo casos aislados, la presencia continua de aguas superficiales. Son torrentes por las que circula el agua cuando llueve».",
  r: "ME7-030 · Geografía (red hidrográfica insular)"
 },
 {
  c: "cabo1", b: "B3", t: "Historia", d: "F", id: "ctg034",
  q: "En el reinado de Felipe II, la batalla de Lepanto y la incorporación de Portugal fueron, respectivamente, en…",
  o: [
   "1568 y 1588, años de la sublevación de las Alpujarras y de la Armada Invencible.",
   "1571 y 1580, cuando heredó el reino portugués y su imperio ultramarino.",
   "1556 y 1598, años de su acceso al trono y de su muerte, según el temario.",
   "1563 y 1591, años del fin del Concilio de Trento y de las alteraciones de Aragón."
  ],
  a: 1,
  x: "ME7-030, Edad Moderna: «1571: Batalla de Lepanto. 1580: Felipe II, Rey de Portugal» y «En 1580 Felipe II heredó el reino de Portugal, convirtiéndose así en el titular del Imperio más extenso que jamás había existido».",
  r: "ME7-030 · Edad Moderna (Felipe II: Lepanto y Portugal)"
 },
 {
  c: "cabo1", b: "B3", t: "Historia", d: "M", id: "ctg035",
  q: "En el reinado de Felipe III (1598-1621) destaca, según el temario, la expulsión definitiva de los moriscos en 1609, que…",
  o: [
   "puso fin a la Guerra de los Treinta Años y a la hegemonía española en Europa.",
   "provocó la separación definitiva de Portugal, consumada a comienzos del reinado siguiente.",
   "afectó a unos trescientos mil y mermó considerablemente la población y el comercio.",
   "cerró el conflicto de Cataluña con la capitulación de Barcelona en el año 1652."
  ],
  a: 2,
  x: "ME7-030, Edad Moderna: «En el reinado de Felipe III (1598-1621), destaca sobre todo la expulsión definitiva de los moriscos en 1609, unos trescientos mil, lo que mermó considerablemente la población y el comercio, teniendo consecuencias económicas desastrosas».",
  r: "ME7-030 · Edad Moderna (expulsión de los moriscos, 1609)"
 },
 {
  c: "cabo1", b: "B3", t: "Historia", d: "D", id: "ctg036",
  q: "Con la Paz de Westfalia (1648), que cerró la Guerra de los Treinta Años, España…",
  o: [
   "recuperó el Rosellón y aseguró su posición hegemónica frente a Francia en Europa.",
   "consiguió la capitulación de Barcelona y el fin de la sublevación de Cataluña.",
   "incorporó Portugal y se convirtió en titular del imperio más extenso de la época.",
   "perdió su situación hegemónica en Europa, perdiéndose los Países Bajos."
  ],
  a: 3,
  x: "ME7-030, Edad Moderna: «destaca de ambos reinados la Guerra de los Treinta Años(1618-1648), dónde después de la Paz de Westfalia (1648) se perdió la situación hegemónica de España y de los Austrias en Europa; perdiéndose las Países Bajos». El Rosellón se perdió en la Paz de los Pirineos (1659).",
  r: "ME7-030 · Edad Moderna (Paz de Westfalia, 1648)"
 }
];
/* CONTRASTE id → fuente → literal (grep normalizado):
   ctg025 cabo:2.2 «Existen distintos sistemas para situar un punto en un mapa» /
          «mediante coordenadas polares y coordenadas rectangulares»
   ctg026 cabo:2.2 «eje de abscisas o eje X; viene numerado de izquierda a derecha» /
          «eje de ordenadas o eje Y; viene numerado de abajo arriba»
   ctg027 cabo:2.2 «método Pothenot o del papel transparente» /
          «Se identifican, por lo menos, tres puntos del terreno en el mapa»
   ctg028 cabo:2.2 «trazar sobre el mapa la dirección correspondiente al rumbo inverso» /
          «sobre ella, marcar la distancia a escala»
   ctg029 cabo:2.2 «distancia entre 1/4 y 3/4» /
          «altitud es la que corresponde al punto medio de la distancia entre dichas curvas»
   ctg030 cabo:2.2 «lejos de vehículos, masas metálicas o líneas eléctricas de alta tensión» /
          «colocándola en posición horizontal»
   ctg031 ME7-030 «Sistema Central: Divide a la meseta en dos» /
          «Sierra de Gata, Gredos, Guadarrama y Somosierra»
   ctg032 ME7-030 «Bajo Guadalquivir, desde Sevilla a Sanlúcar» /
          «proceso de colmatación formándose las características marismas y dunas»
   ctg033 ME7-030 «La red hidrográfica de Baleares y Canarias es muy reducida» /
          «Son torrentes por las que circula el agua cuando llueve»
   ctg034 ME7-030 «1571: Batalla de Lepanto» / «1580: Felipe II, Rey de Portugal»
   ctg035 ME7-030 «expulsión definitiva de los moriscos en 1609, unos trescientos mil»
   ctg036 ME7-030 «Paz de Westfalia (1648) se perdió la situación hegemónica de España»
   Descartados por ya preguntados en Cabo 1º: escala/husos/equidistancia/tres
   nortes/rumbo inverso/factor de paso (c1o043-c1o048), pendiente y distancia
   geométrica (c1t011-c1t014), rumbo y milésimas (c1t015-c1t016), cuadrícula,
   precisión, coordinatógrafo, polares, intersección y T-12 (ctg013-ctg018),
   Meseta, área caliza, depresión del Ebro, costa gallega, supracanario y
   vertiente cantábrica (ctg019-ctg024), vertientes/ríos/fronteras (c1q001-c1q012),
   Tercios, 1808, 98, carlistas, División Azul y mili (c1q013-c1q024),
   Sagunto, Viriato, Recaredo, Asturias, Navas y parias (chd001-chd006).
   Nota: el literal de Westfalia dice «perdiéndose las Países Bajos» (sic en la
   fuente); en la opción se ha normalizado el artículo sin cambiar el hecho. */
