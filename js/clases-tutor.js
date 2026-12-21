/* ============================================================
   MICABO · CLASES DEL TUTOR (lote 1 · Cabo · 21-dic-2026)
   ------------------------------------------------------------
   Clases cortas para móvil: gancho, esquema, literal oficial,
   mnemotecnia, trampa típica y recuperación activa.
   Regla de oro: la mnemotecnia es nuestra; el dato que memoriza
   es literal y verificable en la fuente citada de cada clase
   (teoría oficial extraída en js/teoria-cabo.js, temario CEFOT 1
   actualización nov-2025). Si un dato no consta, no se escribe.
   Clave: "<curso>:<bloque>:<tema>" igual que la ruta #/leccion/.
   Campo opcional `video`: URL de YouTube de la clase (la pone el agente
   YouTube al publicar). La ficha lo incrusta con carga diferida: no pesa
   nada hasta que el alumno toca reproducir.
   ============================================================ */
"use strict";
window.CLASES_TUTOR = {

"cabo:1.1:1": {
  titulo: "Reales Ordenanzas: qué son y para qué sirven",
  video: "https://youtu.be/UOJmoJv4P1A",
  minutos: 8, peso: "Normativa: 20 de 50 preguntas en el reparto del examen I/25 registrado en MICABO",
  gancho: "Si solo pudieras estudiar un bloque de normativa, sería este: las Reales Ordenanzas son el código de conducta del que cuelgan disciplina, mando y operaciones.",
  esquema: [
    "Art. 1 · Objeto: código de conducta; principios éticos y reglas de comportamiento.",
    "Art. 2 · Ámbito: todos los militares profesionales (salvo condición suspendida) y alumnos de formación.",
    "Art. 3 · Primer deber: disposición permanente para defender a España, incluso con la entrega de la vida.",
    "Art. 4 · Guardar y hacer guardar la Constitución como norma fundamental del Estado.",
    "Art. 6 · Juramento o promesa ante la Bandera; máximo respeto a Bandera, Escudo e Himno."
  ],
  literal: "«Deben servir de guía a todos los militares para fomentar y exigir el exacto cumplimiento del deber, inspirado en el amor a España, y en el honor, disciplina y valor.»",
  fuente: "RD 96/2009 · Reales Ordenanzas, art. 1 (teoría oficial cabo:1.1, tema 1)",
  mnemotecnia: "H-D-V: Honor, Disciplina, Valor. Imagina las tres letras grabadas en la hoja de tu sable: cada vez que lo desenvainas en formación, lees H-D-V en ese orden. El examen permuta el orden en los distractores; tu sable, no.",
  trampa: "Confundir el objeto (art. 1, código de conducta) con el primer deber (art. 3, defender a España). Si la pregunta dice «primer y más fundamental deber», la respuesta nunca es «código de conducta».",
  preguntas: [
    ["¿Qué constituyen las Reales Ordenanzas según el art. 1?", "El código de conducta de los militares."],
    ["¿Cuáles son las tres inspiraciones del art. 1, en orden?", "Amor a España, y honor, disciplina y valor (H-D-V)."],
    ["¿A quiénes se aplican según el art. 2?", "A todos los militares profesionales, salvo condición militar suspendida, y a los alumnos de la enseñanza militar de formación."]
  ],
  repaso: "Repasa mañana sin mirar (H-D-V + arts. 1-3-6), a los 3 días mezclado con Disciplina, y a los 7 días haciendo el test del tema."
},

"cabo:1.1:3": {
  titulo: "La disciplina y el cumplimiento de órdenes",
  minutos: 8, peso: "Normativa: 20 de 50 en el reparto I/25 registrado en MICABO",
  gancho: "La disciplina no es «obedecer y callar»: la Ordenanza la define como adhesión racional. Ese adjetivo, racional, es pregunta de examen disfrazada.",
  esquema: [
    "Art. 44 · Disciplina: conjunto de reglas para mantener orden y subordinación; virtud fundamental que obliga a todos por igual.",
    "Art. 44 · Deber triple: practicar, exigir y fortalecer la disciplina.",
    "Art. 45 · Orden: mandato relativo al servicio, en forma adecuada y dentro de las atribuciones de quien la da.",
    "Art. 47 · Obediencia con iniciativa: fiel a los propósitos del mando; ante lo imprevisto, decisión coherente con esos propósitos.",
    "Art. 49 · Objeción: se formula a quien dio la orden; si incumplir perjudica la misión, primero se cumple y luego se objeta.",
    "Art. 50 · Personal de servicio: se atienden sus indicaciones aunque sea de empleo inferior."
  ],
  literal: "«La adhesión racional del militar a sus reglas garantiza la rectitud de conducta individual y colectiva y asegura el cumplimiento riguroso del deber.»",
  fuente: "RD 96/2009 · Reales Ordenanzas, art. 44 (teoría oficial cabo:1.1, tema 3)",
  mnemotecnia: "P-E-F: Practicar, Exigir, Fortalecer. Primero la practicas tú, luego la exiges a tu escuadra, y así la fortaleces en la unidad. Escalera de tres peldaños: no puedes exigir el peldaño 2 si no estás en el 1.",
  trampa: "«Ante una orden con la que no estoy de acuerdo, no la cumplo y objeto.» Falso según el art. 49: si el incumplimiento perjudica la misión, te reservas la objeción hasta haberla cumplido.",
  preguntas: [
    ["¿Cómo califica el art. 44 la adhesión a las reglas de la disciplina?", "Racional."],
    ["¿Cuál es el deber triple del art. 44?", "Practicar, exigir y fortalecer la disciplina (P-E-F)."],
    ["Un centinela de empleo inferior te da una indicación de servicio. ¿La atiendes?", "Sí: art. 50, cualquiera que sea tu empleo."]
  ],
  repaso: "Mañana: P-E-F y art. 49 de memoria. A los 3 días: mezcla con Régimen Disciplinario y distingue disciplina-virtud (Ordenanzas) de falta-sanción (LO 8/2014)."
},

"cabo:1.4:1": {
  titulo: "Régimen Disciplinario (LO 8/2014): faltas y sanciones",
  minutos: 12, peso: "Normativa: 20 de 50 en el reparto I/25 registrado en MICABO; este tema concentra cifras",
  gancho: "Aquí el examen no pregunta filosofía: pregunta números. Tres tipos de falta y tres escaleras de sanción con días exactos. Se aprende con una tabla, no leyendo la ley entera.",
  esquema: [
    "Art. 5 · Faltas disciplinarias: acciones y omisiones dolosas o imprudentes previstas en la ley. Pueden ser leves, graves y muy graves.",
    "Art. 11 · Leves: reprensión · privación de salida 1-8 días (solo alumnos, art. 13) · sanción económica 1-7 días · arresto 1-14 días.",
    "Art. 11 · Graves: sanción económica 8-15 días · arresto 15-30 días · pérdida de destino · baja en el centro docente.",
    "Art. 11 · Muy graves: arresto 31-60 días · suspensión de empleo · separación del servicio · resolución de compromiso.",
    "Art. 12 · Reprensión: por escrito, para anotación en hoja de servicios. La advertencia verbal NO es sanción.",
    "Art. 15-16 · Arresto leve (1-14): permanencia en domicilio o lugar señalado, nunca celda. Arresto grave/muy grave (15-60): privación de libertad en establecimiento disciplinario."
  ],
  literal: "«Las faltas disciplinarias pueden ser leves, graves y muy graves. La comisión de faltas disciplinarias dará lugar a la imposición de las sanciones establecidas en esta ley.»",
  fuente: "LO 8/2014, arts. 5 y 11 (teoría oficial cabo:1.4, tema 1)",
  mnemotecnia: "La escalera del arresto: 14 → 30 → 60. Leve hasta 14 (dos semanas), grave 15-30 (hasta un mes), muy grave 31-60 (hasta dos meses). Y la económica: 1-7 leve (una semana), 8-15 grave (la segunda semana). Si un distractor dice «arresto de fin de semana», no es de esta ley: descártalo.",
  trampa: "La privación de salida solo aparece en faltas leves y el art. 13 la limita a alumnos de centros docentes militares de formación. Si la pregunta habla de un cabo en su unidad, esa sanción no encaja.",
  preguntas: [
    ["Arresto por falta grave: ¿qué horquilla de días?", "De 15 a 30 días (art. 11)."],
    ["¿La advertencia verbal es una sanción disciplinaria?", "No: art. 12, la reprensión es por escrito; la advertencia verbal no constituye sanción."],
    ["Sanción económica por falta leve, ¿máximo?", "7 días (1-7); la grave es 8-15."]
  ],
  repaso: "Dibuja la escalera 14-30-60 hoy, mañana y a los 3 días. Es el dato con más probabilidad de caer tal cual."
},

"cabo:1.4:2": {
  titulo: "Código Penal Militar (LO 14/2015): dónde empieza el delito",
  minutos: 8, peso: "Normativa: 20 de 50 en el reparto I/25 registrado en MICABO",
  gancho: "La frontera entre falta y delito es una de las preguntas sutiles favoritas: mismo hecho, dos leyes. Esta clase fija qué regula cada una.",
  esquema: [
    "Art. 1 · El CPM se aplica a las infracciones que constituyan delitos militares.",
    "Art. 1 · Las infracciones disciplinarias se rigen por su legislación específica (LO 8/2014), no por el CPM.",
    "Art. 1 · El Código Penal común es supletorio en lo no previsto por el CPM; su Título Preliminar se aplica siempre.",
    "Art. 1 · Si al delito militar le corresponde en el Código Penal una pena más grave, se aplica este por la jurisdicción militar.",
    "Art. 2 · Son militares a efectos del CPM quienes posean esa condición al cometer el delito."
  ],
  literal: "«El Código Penal Militar será de aplicación a las infracciones que constituyan delitos militares. Las infracciones disciplinarias cometidas por los miembros de las Fuerzas Armadas y de la Guardia Civil se regirán por su legislación específica.»",
  fuente: "LO 14/2015, art. 1 (teoría oficial cabo:1.4, tema 2)",
  mnemotecnia: "8 disciplina, 14 delito: «a los 8 te arrestan, a los 14 te juzgan». LO 8/2014 = faltas y sanciones; LO 14/2015 = delitos y penas. El número mayor, la consecuencia mayor.",
  trampa: "«El CPM sanciona las faltas disciplinarias graves.» No: por muy grave que sea la falta, si es infracción disciplinaria va por la LO 8/2014. El CPM solo entra si hay delito militar.",
  preguntas: [
    ["¿Qué ley regula las infracciones disciplinarias?", "Su legislación específica: la LO 8/2014."],
    ["¿Qué papel tiene el Código Penal común frente al CPM?", "Supletorio en lo no previsto; su Título Preliminar se aplica siempre."],
    ["Si el Código Penal prevé pena más grave para el hecho, ¿qué se aplica?", "El Código Penal, por la jurisdicción militar (art. 1)."]
  ],
  repaso: "Intercala esta clase con la de LO 8/2014: una pregunta de cada ley, alternando. Así se entrena justo la confusión que busca el examen."
},

"cabo:1.6:5": {
  titulo: "Iniciativas y quejas (RD 176/2014): no las confundas",
  minutos: 8, peso: "Normativa: 20 de 50 en el reparto I/25 registrado en MICABO",
  gancho: "Iniciativa y queja suenan a lo mismo y el examen lo sabe. La diferencia está en tres cosas: qué persiguen, a quién afectan y por qué vía van.",
  esquema: [
    "Iniciativa (art. 6) · Propuesta que afecta con carácter general a los miembros de tu categoría.",
    "Iniciativa · Se presenta en tu unidad ante el oficial, suboficial mayor o cabo mayor designado por el jefe de unidad.",
    "Queja (art. 11) · Se presenta siguiendo el conducto regular jerárquico, de buen modo, verbalmente o por escrito.",
    "Queja · Si es verbal y no se atiende en el momento, el superior la pone por escrito y la eleva al jefe de unidad.",
    "Queja · El jefe de unidad acusa recibo, estudia y, si es competente, responde con acuerdo motivado por escrito; si no, la traslada dando conocimiento al interesado.",
    "Ambas por escrito llevan: nombre, tarjeta de identidad militar, empleo, destino, fecha y firma (más la propuesta o el motivo)."
  ],
  literal: "«El militar podrá presentar iniciativas y propuestas, que afecten con carácter general a los miembros de su categoría, en su unidad y ante el oficial, suboficial mayor o cabo mayor designado a tal efecto por el jefe de unidad.»",
  fuente: "RD 176/2014, arts. 6 y 11; LO 9/2011, art. 28.2 (teoría oficial cabo:1.6, tema 5)",
  mnemotecnia: "Iniciativa = Idea para todos (I de Idea, I de Iniciativa: afecta a tu categoría entera). Queja = Quiero que me escuchen a mí (va por conducto regular, es tu caso). Si afecta a todos, iniciativa; si es tu agravio, queja.",
  trampa: "«La queja se presenta ante el cabo mayor designado.» No: ese es el cauce de la iniciativa. La queja sigue el conducto regular jerárquico.",
  preguntas: [
    ["Una propuesta que afecta a toda tu categoría, ¿iniciativa o queja?", "Iniciativa (art. 6)."],
    ["¿Por qué vía va la queja?", "Por el conducto regular en la estructura jerárquica, de buen modo, verbal o escrita (art. 11)."],
    ["¿Ante quién se presenta la iniciativa en la unidad?", "Ante el oficial, suboficial mayor o cabo mayor designado por el jefe de unidad."]
  ],
  repaso: "Mañana repite la frase: «Idea para todos, queja para mí». A los 3 días, test del bloque LO 9/2011."
},

"cabo:1.7:1": {
  titulo: "Modelo de liderazgo K-2: los números 4-8-3",
  minutos: 8, peso: "Liderazgo: 3 de 50 en el reparto I/25 registrado en MICABO",
  gancho: "El K-2 se pregunta por sus cifras y sus etapas. Si fijas el 4-8-3 y la escalera de campamentos, tienes la clase entera.",
  esquema: [
    "El modelo tiene 4 perspectivas (según grado de responsabilidad), 8 etapas y 3 dimensiones.",
    "3 dimensiones: aptitud (habilidades técnicas, humanas y conceptuales), actitud (competencias personales, técnicas y directivas) y ética (responsabilidad, límites, sostenibilidad y valores).",
    "Perspectivas en orden: autoliderazgo → microliderazgo (nivel directo, tu escuadra) → macroliderazgo (liderar a líderes) → metaliderazgo (nivel estratégico).",
    "El microliderazgo es el tuyo: se forma en los cursos de capacitación para cabos y cabos primeros en la escala de tropa.",
    "5 retos: revertir el individualismo, pensamiento global, inspirar y ceder poder, jugar en equipo, anticiparse.",
    "Horizonte 2035: liderar en la incertidumbre, basado en el equipo, en cualquier nivel de la jerarquía."
  ],
  literal: "«Tiene 4 perspectivas, dependiendo del grado de responsabilidad, 8 etapas para completar dicho modelo y 3 dimensiones que hay que dominar para ser un buen líder.»",
  fuente: "Modelo de liderazgo K-2, temario oficial (teoría cabo:1.7, tema 1)",
  mnemotecnia: "4-8-3 como un parte de novedades: 4 perspectivas, 8 etapas, 3 dimensiones. Y las dimensiones con A-A-E: Aptitud (saber), Actitud (querer), Ética (deber). Primero sabes, luego quieres, siempre debes.",
  trampa: "Cambiar el orden de las dimensiones o meter «disciplina» como cuarta dimensión. Son tres: aptitud, actitud y ética. La disciplina es virtud de las Ordenanzas, no dimensión del K-2.",
  preguntas: [
    ["¿Cuántas perspectivas, etapas y dimensiones tiene el K-2?", "4 perspectivas, 8 etapas, 3 dimensiones."],
    ["¿Cuáles son las 3 dimensiones?", "Aptitud, actitud y ética (A-A-E)."],
    ["¿Qué perspectiva corresponde al cabo con su escuadra?", "El microliderazgo, nivel directo de mando."]
  ],
  repaso: "Escribe 4-8-3 y A-A-E en un papel hoy y mañana. A los 7 días, enlaza con la clase de MoM."
},

"cabo:2.1:2": {
  titulo: "La escuadra: tu unidad, tu examen",
  minutos: 10, peso: "Instrucción táctica: 13 de 50 en el reparto I/25 registrado en MICABO, el bloque técnico mayor",
  gancho: "Vas a mandar una escuadra: el examen quiere saber si conoces su composición, sus misiones y las tuyas como jefe. Todo sale de dos páginas de teoría.",
  esquema: [
    "La escuadra es la unidad elemental de la Infantería y un elemento del pelotón de fusiles.",
    "Composición: un cabo y tres soldados.",
    "Mando: por la voz, señales, gestos y la actitud de su jefe.",
    "Misiones: asaltar, conquistar o defender un objetivo de pequeña entidad; puestos de observación y escucha; reconocer pequeños puntos; escoltas; conducción de prisioneros; patrullas.",
    "Características: se adapta al terreno, se mueve con rapidez, orden y cohesión, es homogénea y pasa de inmediato del fuego al movimiento.",
    "Jefe de escuadra: responsable de moral, disciplina e instrucción de su unidad y del estado del material; enlace constante con el jefe de pelotón; férrea disciplina de fuego en combate.",
    "Formaciones: hilera (uno detrás de otro, el cabo levanta un brazo; itinerarios estrechos, infiltración, escasa visibilidad) y fila o guerrilla (uno al costado de otro; máxima potencia de fuego al frente, avance por saltos)."
  ],
  literal: "«La escuadra es la unidad elemental de la Infantería. Uno de los elementos del pelotón de Fusiles. […] Está compuesta por un cabo y tres soldados.»",
  fuente: "Temario oficial, instrucción táctica escuadra/equipo (teoría cabo:2.1, tema 2)",
  mnemotecnia: "1+3: un cabo, tres soldados. Y para las formaciones: Hilera = Hilo (uno tras otro, como cuentas en un hilo, para pasar por lo estrecho). Fila = Frente (todos al frente, máxima potencia de fuego). Hilo estrecho, Frente fuego.",
  trampa: "«La escuadra está compuesta por un cabo y cuatro soldados.» No según esta teoría: un cabo y tres soldados. Y la señal de hilera es levantar un brazo, no los dos.",
  preguntas: [
    ["¿Composición de la escuadra según el temario?", "Un cabo y tres soldados."],
    ["¿De qué es responsable el jefe de escuadra?", "De la moral, disciplina e instrucción de su unidad y del estado del material."],
    ["Itinerario estrecho y escasa visibilidad: ¿qué formación?", "Hilera."]
  ],
  repaso: "Dibuja hilera y fila en un papel mañana sin mirar. A los 3 días, test de Instrucción del combatiente intercalado con armamento."
},

"cabo:2.2:1": {
  titulo: "Cartografía: escala y curvas de nivel sin miedo",
  minutos: 10, peso: "Topografía: 3 de 50 en el reparto I/25 registrado en MICABO",
  gancho: "Topografía asusta y solo son tres ideas: la escala convierte centímetros en metros, la cuadrícula es de 1 km y las curvas cuentan la altura. Con eso se responden casi todas.",
  esquema: [
    "El mapa militar empleado en operaciones es el de escala 1:50.000.",
    "En 1:50.000, 1 cm del mapa son 500 m del terreno (50.000 cm).",
    "Cuadrícula kilométrica: cuadrados de 1 km de lado; en escalas 1:10.000, 1:25.000 y 1:50.000 la numeración representa kilómetros.",
    "Curvas de nivel: todos los puntos de una misma curva tienen la misma altitud sobre el nivel del mar.",
    "Curvas directoras o maestras: trazo más grueso, rotuladas de 100 en 100 m.",
    "Entre dos directoras hay cuatro curvas finas: equidistancia de 20 m en el 1:50.000.",
    "Las curvas de nivel no se cruzan entre sí; la equidistancia figura en la leyenda de la hoja."
  ],
  literal: "«El mapa militar empleado en operaciones es el de escala 1:50.000» y «si es un mapa escala 1:50.000, vemos que la equidistancia es de 20 metros».",
  fuente: "Temario oficial, cartografía (teoría cabo:2.2, tema 1)",
  mnemotecnia: "«Cincuenta mil, quinientos, veinte»: escala 1:50.000 → 1 cm = 500 m → equidistancia 20 m. Tres números en escalera descendente; si recuerdas el primero, los otros dos salen solos: 50.000 cm = 500 m, y 100 m entre directoras con 4 curvas en medio = 20 m por curva.",
  trampa: "«En 1:50.000, 1 cm equivale a 50 m.» No: 50.000 cm son 500 m. El error típico es comerse un cero; la escalera 50.000-500 te protege.",
  preguntas: [
    ["Escala del mapa militar en operaciones?", "1:50.000."],
    ["¿Cuánto vale 1 cm en ese mapa?", "500 metros."],
    ["Equidistancia entre curvas en el 1:50.000?", "20 metros; las directoras van rotuladas de 100 en 100."]
  ],
  repaso: "Haz tres conversiones mañana (2 cm, 3,5 cm, 0,4 cm) sin calculadora. A los 7 días, mezcla con orientación."
},

"cabo:2.3:2": {
  titulo: "Fusil HK G-36: la ficha que cae en el examen",
  minutos: 10, peso: "Armamento y tiro: 6 de 50 en el reparto I/25 registrado en MICABO",
  gancho: "Del G-36 cae la ficha técnica: calibre, cargador, cadencia, velocidad inicial y pesos. Es una lista cerrada: se memoriza como una tabla de multiplicar.",
  esquema: [
    "Funcionamiento: automático, por toma de gases con cierre de cabeza giratoria.",
    "Calibre: 5,56 x 45 mm.",
    "Alimentación: cargadores de petaca de 30 cartuchos, acoplables entre sí.",
    "Longitud: 999 mm con culatín desplegado, 759 mm plegado; cañón de 480 mm.",
    "Peso: 3,4 kg sin cargador; cargador con 30 cartuchos, 0,49 kg.",
    "Cadencia de fuego: aprox. 750 disparos por minuto.",
    "Velocidad inicial del proyectil: aprox. 920 m/s; energía en boca aprox. 1.700 julios.",
    "Visor óptico integrado en el asa de transporte; aumentos ET = 1,5x.",
    "Se desmonta en sus componentes principales sin herramientas."
  ],
  literal: "«El fusil G36 E es un arma de funcionamiento automático, por toma de gases con cierre de cabeza giratoria. […] El arma se alimenta mediante cargadores de petaca de 30 cartuchos, que pueden acoplarse unos a otros.»",
  fuente: "Temario oficial, fusil HK G-36, datos técnicos (teoría cabo:2.3, tema 2)",
  mnemotecnia: "La rima del 30-750-920: «treinta en el cargador, setecientos cincuenta al minuto, novecientos veinte al salir». Y el peso con truco: 3,4 kg sin cargador — como un pack de 6 botellas de agua y un poco más; si un distractor dice 4,3 kg, ha invertido tus cifras.",
  trampa: "Confundir velocidad inicial (920 m/s) con cadencia (750 d.p.m.) porque ambas son «números grandes del G-36». Cadencia es ritmo (por minuto), velocidad es salida (por segundo).",
  preguntas: [
    ["Calibre y capacidad del cargador del G36 E?", "5,56 x 45 mm; 30 cartuchos."],
    ["Cadencia y velocidad inicial aproximadas?", "750 disparos/minuto; 920 m/s."],
    ["Peso sin cargador?", "3,4 kg."]
  ],
  repaso: "Recita 30-750-920 mañana en voz alta. A los 3 días, compáralo con la ficha de la USP sin mezclar calibres."
},

"cabo:2.3:5": {
  titulo: "Teoría del tiro: balística y las cuatro líneas",
  minutos: 10, peso: "Armamento y tiro: 6 de 50 en el reparto I/25 registrado en MICABO",
  gancho: "Las líneas de tiro se confunden porque se parecen los nombres. Si las colocas en un dibujo mental una sola vez, no se vuelven a mezclar.",
  esquema: [
    "Balística: estudio del movimiento del proyectil. Interior (en el tubo), exterior (en la atmósfera) y de efectos (en el blanco).",
    "Trayectoria: línea descrita por el centro de gravedad del proyectil desde el origen (boca del arma) hasta el punto de impacto, pasando por el vértice o flecha.",
    "Línea de tiro (LT): prolongación del eje del tubo del arma dispuesta para el disparo.",
    "Línea de mira (LM): línea definida por los elementos de puntería que se dirige al punto visado.",
    "Línea horizontal (LH): intersección de los planos de tiro y horizontal.",
    "Línea de situación (LS): une el origen de tiro con el objetivo que se desea batir.",
    "Alcance: distancia del origen al punto de caída."
  ],
  literal: "«Denominamos balística al estudio del movimiento del proyectil en el interior del tubo (balística interior), en la atmósfera (balística exterior) y en el blanco (balística de efectos).»",
  fuente: "Temario oficial, teoría del tiro (teoría cabo:2.3, tema 5)",
  mnemotecnia: "Balística I-E-E: Interior, Exterior, Efectos — el viaje del proyectil en orden: nace en el tubo, vuela por el aire, llega al blanco. Y las líneas por su dueño: Tiro = Tubo, Mira = Miras (alza y punto), Situación = une tirador y objetivo. Cada línea lleva el nombre de su dueño.",
  trampa: "«La línea de mira es la prolongación del eje del tubo.» No: esa es la línea de tiro. La de mira la definen los elementos de puntería y va al punto visado.",
  preguntas: [
    ["¿Qué tres balísticas hay y dónde actúa cada una?", "Interior (tubo), exterior (atmósfera) y de efectos (blanco)."],
    ["¿Qué es la línea de tiro?", "La prolongación del eje del tubo del arma."],
    ["¿Qué une la línea de situación?", "El origen de tiro con el objetivo."]
  ],
  repaso: "Dibuja las cuatro líneas mañana de memoria y etiquétalas. Si el dibujo sale, la clase está aprendida."
}

};
