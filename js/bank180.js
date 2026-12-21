/* bank180 · PERMANENCIA · FÍSICAS + DEFENSA NACIONAL · 12 preguntas (pfd001-pfd012) · d=F4/M6/D2
   FUENTES: Físicas — convocatoria de acceso a la condición de permanente 2026
   (Res. 452/08724/26, BOD nº 116, 17-jun-2026, teoria-txt/Tropa Permanente__CONVOCATORIA.txt),
   base común Quinta (pruebas físicas periódicas OM 54/2014) y Novena 1.3 (aptitudes físicas,
   Orden DEF/15/2026). Defensa Nacional — PDC-01(B) Doctrina para el empleo de las FAS,
   cap. 1 apdos. 50, 51, 54, 55, 60 y 64 (teoria-txt, Seguridad Nacional/Acción Conjunta),
   en desarrollo de la LO 5/2005 (tema 2 del bloque B1 de temario-perm.js).
   Huecos: Físicas 24 y Defensa Nacional 25 preguntas. Ángulos no preguntados: en Físicas,
   historial/fecha límite, repetición de periódicas, personal APL, no presentación,
   puntuación máxima y ejercicio no terminado; en Defensa, fin y objetivo de la política
   de defensa, contribuciones de las FAS, diplomacia de defensa y defensa asumida por
   todos los españoles. No se repiten pfi001-016 (OM 54/2014), pv130 (validez posterior
   al 1-1-2025), pc011/012 (certificado 30 días) ni pc042/043 (ejercicios y DEF/15/2026).
   Auditoría: 4 opciones · correctas A3/B3/C3/D3 · fuga ≤3/12 · sin duplicados. */
"use strict";
window.QUESTIONS180 = [
 {
  c: "perm", b: "B3", t: "Físicas", d: "M", id: "pfd001",
  q: "En el proceso de acceso a la permanente 2026, las pruebas físicas periódicas…",
  o: [
   "deben estar incluidas en el historial militar y las tienen en cuenta las Juntas de Evaluación para declarar la aptitud.",
   "se realizan de nuevo ante la Junta de Educación Física el primer día de la fase de selección, con independencia de las ya acreditadas en el historial.",
   "solo se valoran si el aspirante las aporta voluntariamente junto a la instancia de participación, sin que consten en su historial militar.",
   "sustituyen al reconocimiento médico de la fase de selección cuando el aspirante obtiene la calificación de «apto» en todas ellas."
  ],
  a: 0,
  x: "Convocatoria 2026, base común Quinta: «Las pruebas físicas periódicas deberán estar incluidas en el historial militar de las personas aspirantes y serán tenidas en cuenta por las Juntas de Evaluación para la declaración de aptitud de las mismas», con fecha límite para certificar su acreditación la de finalización del plazo de presentación de solicitudes.",
  r: "Convocatoria permanente 2026 · base común Quinta (periódicas e historial)"
 },
 {
  c: "perm", b: "B3", t: "Físicas", d: "F", id: "pfd002",
  q: "Si un aspirante a la permanente ha realizado dos o más veces las pruebas físicas periódicas en el periodo válido…",
  o: [
   "se tendrá en consideración la realizada en fecha más antigua de todas las acreditadas.",
   "se tendrán en consideración las realizadas en fecha posterior.",
   "se hará la media de las calificaciones obtenidas en cada una de las realizaciones.",
   "se anularán ambas acreditaciones y deberá repetirlas ante la Junta de Educación Física."
  ],
  a: 1,
  x: "Convocatoria 2026, base común Quinta: «En el caso de que una persona aspirante haya realizado, en dicho periodo, dos o más veces las citadas pruebas, se tendrán en consideración las realizadas en fecha posterior».",
  r: "Convocatoria permanente 2026 · base común Quinta (repetición de periódicas)"
 },
 {
  c: "perm", b: "B3", t: "Físicas", d: "M", id: "pfd003",
  q: "En el caso del personal apto con limitaciones (APL), en las pruebas físicas del proceso…",
  o: [
   "puede realizar todos los ejercicios que componen la prueba, aunque el dictamen médico lo declare «no apto» para alguno de ellos en concreto.",
   "queda exento de entregar el Certificado Médico Oficial al Órgano de Selección en el momento del inicio de las pruebas físicas.",
   "el facultativo de la UCO señala en el certificado qué pruebas puede realizar y cuáles no, y no se le permite realizar aquellas para las que sea «no apto».",
   "su puntuación final se calcula dividiendo la suma obtenida entre el número total de ejercicios que componen la prueba completa."
  ],
  a: 2,
  x: "Convocatoria 2026, base común Novena 1.3: «En el caso del personal apto con limitaciones (APL), el facultativo de la UCO deberá señalar en el «Certificado Médico Oficial», qué pruebas puede realizar y cuáles no. El Órgano de Selección no permitirá al personal APL realizar pruebas físicas para las que dicho personal sea «no apto» según dictamen médico».",
  r: "Convocatoria permanente 2026 · base común Novena 1.3 (personal APL)"
 },
 {
  c: "perm", b: "B3", t: "Físicas", d: "F", id: "pfd004",
  q: "La no presentación el día y la hora señalados para las pruebas físicas del proceso de permanente…",
  o: [
   "solo supone perder la puntuación correspondiente a las aptitudes psicofísicas, sin salir por ello del procedimiento de selección.",
   "permite realizarlas automáticamente en la tanda de incidencias que se programe, sin necesidad de justificación alguna por parte del aspirante.",
   "se sanciona con un cero en el ejercicio de resistencia, pero el aspirante puede realizar el resto de ejercicios previstos en la prueba.",
   "supondrá la eliminación del procedimiento de selección, salvo los casos contemplados en el artículo 18 del Reglamento."
  ],
  a: 3,
  x: "Convocatoria 2026, base común Novena 1.3: «La no presentación el día y la hora señalados para las pruebas físicas, supondrá la eliminación del procedimiento de selección, salvo en los casos contemplados en el artículo 18 del Reglamento».",
  r: "Convocatoria permanente 2026 · base común Novena 1.3 (no presentación)"
 },
 {
  c: "perm", b: "B3", t: "Físicas", d: "M", id: "pfd005",
  q: "La puntuación de las aptitudes físicas en el concurso de la permanente 2026…",
  o: [
   "es la suma de las puntuaciones de cada ejercicio, con un máximo de 15 puntos.",
   "es la media aritmética de los ejercicios, con un máximo de 10 puntos en total.",
   "se expresa solo como «apto» o «no apto», sin puntuación numérica en el concurso.",
   "vale el 50 por ciento de la fase de selección, igual que la prueba de conocimientos."
  ],
  a: 0,
  x: "Convocatoria 2026, base común Novena 1.3: «La puntuación final será la suma de las puntuaciones obtenidas en cada uno de los ejercicios que componen la prueba, siendo 15 puntos la máxima que se puede obtener». En el personal APL se suman solo los ejercicios que puede realizar.",
  r: "Convocatoria permanente 2026 · base común Novena 1.3 (puntuación, máx. 15)"
 },
 {
  c: "perm", b: "B3", t: "Físicas", d: "D", id: "pfd006",
  q: "Si durante las pruebas físicas un aspirante no realiza o no termina alguno de los ejercicios…",
  o: [
   "queda eliminado del procedimiento de selección en ese mismo momento, sin más trámite.",
   "será calificado con un cero en dicho ejercicio.",
   "podrá repetir ese ejercicio al final de la tanda hasta conseguir una marca válida.",
   "se le asigna la puntuación media obtenida por el resto de aspirantes de su tanda."
  ],
  a: 1,
  x: "Convocatoria 2026, base común Novena 1.3: «Si durante la realización de las pruebas físicas cualquier aspirante no realizara o no terminara alguno de los ejercicios que las componen, será calificado con un cero (0) en dicho ejercicio». No es eliminación: el cero es solo de ese ejercicio.",
  r: "Convocatoria permanente 2026 · base común Novena 1.3 (ejercicio no terminado)"
 },
 {
  c: "perm", b: "B1", t: "Defensa Nacional", d: "F", id: "pfd007",
  q: "Según la doctrina para el empleo de las FAS (PDC-01), la política de defensa tiene por fin…",
  o: [
   "la proyección exterior de España mediante la participación permanente y activa en las alianzas militares internacionales de las que forma parte.",
   "la disuasión frente a cualquier amenaza, presente o futura, procedente de Estados no aliados de nuestro entorno geográfico inmediato.",
   "la protección del conjunto de la sociedad española, de su Constitución y de la garantía, independencia e integridad territorial de España.",
   "el mantenimiento de las capacidades militares necesarias para actuar en solitario en cualquier escenario de crisis que pueda presentarse."
  ],
  a: 2,
  x: "PDC-01(B), apdo. 50: «La política de defensa tiene por fin la protección del conjunto de la sociedad española, de su Constitución, de los valores superiores, principios e instituciones que en esta se consagran, del estado social y democrático de derecho, del pleno ejercicio de los derechos y libertades, y de la garantía, independencia e integridad territorial de España».",
  r: "PDC-01(B) · apdo. 50 (fin de la política de defensa)"
 },
 {
  c: "perm", b: "B1", t: "Defensa Nacional", d: "M", id: "pfd008",
  q: "Además de su fin principal, la política de defensa tiene por objetivo…",
  o: [
   "garantizar la presencia militar española, con carácter permanente, en todos los foros internacionales de seguridad y defensa existentes.",
   "asegurar el control efectivo de las rutas marítimas y aéreas consideradas de interés estratégico para la economía y el comercio nacional.",
   "preparar a la sociedad española para afrontar en solitario, sin apoyo exterior, cualquier crisis que afecte al territorio nacional.",
   "contribuir a la preservación de la paz y seguridad internacionales, en el marco de los compromisos contraídos por el Reino de España."
  ],
  a: 3,
  x: "PDC-01(B), apdo. 51: «Asimismo, tiene por objetivo contribuir a la preservación de la paz y seguridad internacionales, en el marco de los compromisos contraídos por el Reino de España».",
  r: "PDC-01(B) · apdo. 51 (objetivo de la política de defensa)"
 },
 {
  c: "perm", b: "B1", t: "Defensa Nacional", d: "M", id: "pfd009",
  q: "La actuación de las Fuerzas Armadas, según la PDC-01…",
  o: [
   "no se reduce solamente al ámbito de la defensa: también contribuyen al esfuerzo común del Estado, fundamentalmente en seguridad pública y acción exterior.",
   "se limita estrictamente a la defensa del territorio nacional frente a agresiones armadas procedentes del exterior de nuestras fronteras.",
   "se centra en la acción exterior del Estado, dejando la seguridad pública en manos exclusivas de las Fuerzas y Cuerpos de Seguridad del Estado.",
   "comprende únicamente las misiones que les asignen las organizaciones internacionales de seguridad y defensa de las que España forma parte."
  ],
  a: 0,
  x: "PDC-01(B), apdo. 54: «La actuación de las FAS no se reduce solamente al ámbito de la defensa, sino que también contribuyen al esfuerzo común del Estado en otras áreas, fundamentalmente en materia de seguridad pública y de acción exterior».",
  r: "PDC-01(B) · apdo. 54 (contribuciones de las FAS)"
 },
 {
  c: "perm", b: "B1", t: "Defensa Nacional", d: "F", id: "pfd010",
  q: "Las FAS no solo resultan útiles por la singularidad de sus medios, sino especialmente por…",
  o: [
   "su capacidad de actuar al margen de las estructuras civiles del Estado en las situaciones de crisis más complejas y prolongadas.",
   "su disponibilidad, su capacidad de mando y control y de adaptación para actuar en entornos degradados.",
   "el número de efectivos disponibles en todo momento para ser desplegados, según las necesidades, dentro y fuera del territorio de España.",
   "su experiencia acumulada durante décadas en operaciones internacionales bajo mandato de Naciones Unidas, la OTAN y la Unión Europea."
  ],
  a: 1,
  x: "PDC-01(B), apdo. 55: «Las FAS no solo resultan útiles por la singularidad de sus medios, sino especialmente, por su disponibilidad, por su capacidad de mando y control y de adaptación para actuar en entornos degradados».",
  r: "PDC-01(B) · apdo. 55 (utilidad de las FAS)"
 },
 {
  c: "perm", b: "B1", t: "Defensa Nacional", d: "M", id: "pfd011",
  q: "La diplomacia de defensa, según la PDC-01, tiene por objeto…",
  o: [
   "la negociación y firma de los acuerdos de cooperación industrial, tecnológica y de armamento con los países aliados y socios de España.",
   "la representación protocolaria e institucional del Ministerio de Defensa ante las embajadas acreditadas y los organismos internacionales.",
   "el impulso y refuerzo de la confianza mutua especialmente con los países de nuestro entorno, respetando el principio de igualdad soberana de los Estados.",
   "la difusión de la cultura de defensa y de seguridad nacional entre la sociedad española y los países de nuestro entorno geográfico."
  ],
  a: 2,
  x: "PDC-01(B), apdo. 60: «la diplomacia de defensa, que tiene por objeto el impulso y refuerzo de la confianza mutua especialmente con los países de nuestro entorno, respetando el principio de igualdad soberana de los Estados».",
  r: "PDC-01(B) · apdo. 60 (diplomacia de defensa)"
 },
 {
  c: "perm", b: "B1", t: "Defensa Nacional", d: "D", id: "pfd012",
  q: "Según la PDC-01, la defensa de España debe ser asumida…",
  o: [
   "por las Fuerzas Armadas como institución del Estado, con el apoyo presupuestario que cada año aprueben las Cortes Generales.",
   "por el Gobierno de la Nación, que determina la política de defensa y dirige su desarrollo y ejecución a través del ministro de Defensa, como responsable de la misma.",
   "por los militares profesionales y por la reserva, como personal específicamente seleccionado y preparado para cumplir esa misión.",
   "por todos los españoles como un asunto de indudable transcendencia, del que depende la independencia, la soberanía y la integridad territorial."
  ],
  a: 3,
  x: "PDC-01(B), apdo. 64: «La defensa de España debe ser asumida por todos los españoles como un asunto de indudable transcendencia, de la que depende, junto a la independencia, la soberanía y la integridad territorial, la paz, la libertad, el respeto a nuestros intereses y la propia prosperidad de la nación».",
  r: "PDC-01(B) · apdo. 64 (defensa asumida por todos los españoles)"
 }
];

/* CONTRASTE (literal localizado por grep en las fuentes de teoria-txt/):
   pfd001 → Convocatoria 2026 base Quinta → «deberán estar incluidas en el historial militar de las personas aspirantes y serán tenidas en cuenta por las Juntas de Evaluación»
   pfd002 → Convocatoria 2026 base Quinta → «se tendrán en consideración las realizadas en fecha posterior»
   pfd003 → Convocatoria 2026 base Novena 1.3 → «el facultativo de la UCO deberá señalar en el «Certificado Médico Oficial», qué pruebas puede realizar y cuáles no»
   pfd004 → Convocatoria 2026 base Novena 1.3 → «supondrá la eliminación del procedimiento de selección, salvo en los casos contemplados en el artículo 18 del Reglamento»
   pfd005 → Convocatoria 2026 base Novena 1.3 → «siendo 15 puntos la máxima que se puede obtener»
   pfd006 → Convocatoria 2026 base Novena 1.3 → «será calificado con un cero (0) en dicho ejercicio»
   pfd007 → PDC-01(B) apdo. 50 → «tiene por fin la protección del conjunto de la sociedad española, de su Constitución»
   pfd008 → PDC-01(B) apdo. 51 → «contribuir a la preservación de la paz y seguridad internacionales, en el marco de los compromisos contraídos por el Reino de España»
   pfd009 → PDC-01(B) apdo. 54 → «no se reduce solamente al ámbito de la defensa, sino que también contribuyen al esfuerzo común del Estado»
   pfd010 → PDC-01(B) apdo. 55 → «por su disponibilidad, por su capacidad de mando y control y de adaptación para actuar en entornos degradados»
   pfd011 → PDC-01(B) apdo. 60 → «el impulso y refuerzo de la confianza mutua especialmente con los países de nuestro entorno, respetando el principio de igualdad soberana de los Estados»
   pfd012 → PDC-01(B) apdo. 64 → «debe ser asumida por todos los españoles como un asunto de indudable transcendencia»
   Descartes: certificado médico 30 días y lista de ejercicios (ya pc011/012 y pc042/043);
   validez posterior al 1-1-2025 (pv130); SEGENPOL/cultura de defensa (pim009, bank174);
   dirección de la política de defensa (pf014/n308/pv022 ya preguntada). */
