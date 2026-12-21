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
},

/* ===== Lote 2 · 21-dic-2026 ===== */
"cabo:1.1:2": {
  titulo: "Del Militar: espíritu, virtudes y disponibilidad",
  minutos: 9, peso: "Normativa: 20 de 50 preguntas en el reparto del examen I/25 registrado en MICABO",
  gancho: "Este tema es el retrato robot del militar según las Ordenanzas: si te preguntan por una virtud o una actitud, casi seguro sale de aquí.",
  esquema: [
    "Art. 14 · Espíritu militar: llegar tarde, excusarse con males imaginarios o hacer solo lo preciso son pruebas de gran desidia e ineptitud.",
    "Art. 16 · Cumplimiento del deber: con exactitud, impulsado por el sentimiento del honor.",
    "Art. 17 · Virtudes fundamentales: disciplina, valor, prontitud en la obediencia y exactitud en el servicio.",
    "Art. 18 · Justicia: que nadie tenga nada que esperar del favor ni temer de la arbitrariedad.",
    "Art. 19 · Dedicación: subordinar la honrada ambición profesional a la íntima satisfacción del deber cumplido.",
    "Art. 20 · Disponibilidad permanente para el servicio, con máxima diligencia y puntualidad.",
    "Arts. 21-23 · Heredero de la tradición, velar por el prestigio de las FAS y conservar el historial de la unidad."
  ],
  literal: "«Tendrá presente que la disciplina, valor, prontitud en la obediencia y exactitud en el servicio son virtudes a las que nunca ha de faltar.»",
  fuente: "RD 96/2009 · Reales Ordenanzas, art. 17 (teoría oficial cabo:1.1, tema 2)",
  mnemotecnia: "Las 4 virtudes del art. 17 con D-V-P-E: Disciplina, Valor, Prontitud, Exactitud. Imagina tu mochila de combate con cuatro bolsillos rotulados D, V, P y E: si falta uno, la mochila no cierra. Y el art. 14 es el espejo contrario: tarde, excusas y «lo preciso» = desidia.",
  trampa: "Meter «honor» o «lealtad» entre las virtudes fundamentales del art. 17. Son cuatro y cerradas: disciplina, valor, prontitud en la obediencia y exactitud en el servicio. El honor aparece en el art. 16 como impulso, no en la lista del 17.",
  preguntas: [
    ["¿Cuáles son las virtudes fundamentales del art. 17?", "Disciplina, valor, prontitud en la obediencia y exactitud en el servicio (D-V-P-E)."],
    ["Según el art. 14, ¿qué tres conductas son pruebas de gran desidia e ineptitud?", "Llegar tarde a su obligación aunque sea de minutos, excusarse con males imaginarios o supuestos y contentarse con hacer lo preciso de su deber."],
    ["¿Qué debe subordinar el militar según el art. 19?", "La honrada ambición profesional a la íntima satisfacción del deber cumplido."]
  ],
  repaso: "Mañana recita D-V-P-E sin mirar. A los 3 días mezcla con la clase de Disciplina (art. 44). A los 7 días, test del bloque de Ordenanzas."
},

"cabo:1.1:4": {
  titulo: "Acción del Mando: cómo manda un cabo",
  minutos: 10, peso: "Normativa: 20 de 50 en el reparto I/25 registrado en MICABO; es tu empleo en acción",
  gancho: "Esto no es teoría para otros: es la descripción oficial de tu trabajo como cabo. Cada artículo es una conducta que el examen convierte en pregunta.",
  esquema: [
    "Art. 53 · Estilo de mando: hacerse querer y respetar; firme en el mando, graciable en lo que pueda y comedido aun al amonestar o sancionar.",
    "Art. 54 · Liderazgo: apoyo y cooperación por el prestigio del ejemplo, la preparación y la capacidad de decisión.",
    "Art. 55 · Responsabilidad: no es renunciable ni puede ser compartida; no se pueden ordenar actos contrarios a las leyes o que constituyan delito.",
    "Art. 57 · Vida de los subordinados: valor inestimable; no exponerlos a mayores peligros que los exigidos por la misión.",
    "Art. 60 · Condición esencial del mando: capacidad para decidir, con iniciativa y creatividad.",
    "Art. 61 · Autoridad con firmeza, justicia y equidad, evitando toda arbitrariedad.",
    "Art. 62 · Decisiones prudentes expresadas en órdenes concretas; la falta de información no disculpa la inactividad."
  ],
  literal: "«La responsabilidad en el ejercicio del mando militar no es renunciable ni puede ser compartida.»",
  fuente: "RD 96/2009 · Reales Ordenanzas, art. 55 (teoría oficial cabo:1.1, tema 4)",
  mnemotecnia: "El mando en tres verbos: Querer-Respetar (art. 53), Decidir (art. 60) y Responder (art. 55). Y la frase blindada del 55: «ni se renuncia ni se comparte». Si un distractor dice que la responsabilidad se delega con la orden, es falso: delegas la tarea, nunca la responsabilidad.",
  trampa: "«Firme en el mando» no significa inflexible: el art. 61 manda mantener las órdenes con determinación, pero no empeñarse en ellas si la evolución de los acontecimientos aconseja variarlas. Firmeza sí, cabezonería no.",
  preguntas: [
    ["¿Cómo debe ser el militar que ejerce mando según el art. 53?", "Firme en el mando, graciable en lo que pueda y comedido en su actitud y palabras aun cuando amoneste o sancione."],
    ["¿Cuál es la condición esencial del que ejerce mando (art. 60)?", "Su capacidad para decidir."],
    ["¿Puede compartirse la responsabilidad en el ejercicio del mando?", "No: no es renunciable ni puede ser compartida (art. 55)."]
  ],
  repaso: "Mañana: arts. 53, 55 y 60 de memoria. A los 3 días enlaza con liderazgo K-2 y MoM. A los 7 días, test del tema."
},

"cabo:1.1:5": {
  titulo: "De las Operaciones: combate, paz y apoyo a la seguridad",
  minutos: 9, peso: "Normativa: 20 de 50 en el reparto I/25 registrado en MICABO",
  gancho: "Tres escenarios, tres actitudes: en combate, voluntad de vencer; en paz, instrumento de la Nación; y en todo caso, fuerza gradual y proporcionada.",
  esquema: [
    "Art. 83 · Preparación para el combate: valor, abnegación y espíritu de servicio en todo tipo de operaciones.",
    "Art. 84 · Uso legítimo de la fuerza: gradual y proporcionado, según las reglas de enfrentamiento.",
    "Art. 88 · Cumplimiento de la misión: inquebrantable voluntad de vencer y plena entrega al objetivo asignado.",
    "Art. 89 · Cualidades del combatiente: moral de victoria, valor, acometividad, serenidad y espíritu de lucha.",
    "Art. 90 · Conservación del puesto: el que tuviere orden de conservarlo a toda costa, lo hará.",
    "Art. 93 · Misiones de paz: instrumento de la Nación española, con aliados y en el marco de organizaciones internacionales.",
    "Art. 96 · Cultura de la zona de despliegue: conocerla y respetarla salvo que comprometa la misión."
  ],
  literal: "«En el empleo legítimo de la fuerza, el militar hará un uso gradual y proporcionado de la misma, de acuerdo con las reglas de enfrentamiento establecidas para las operaciones en las que participe.»",
  fuente: "RD 96/2009 · Reales Ordenanzas, art. 84 (teoría oficial cabo:1.1, tema 5)",
  mnemotecnia: "Las 5 cualidades del combatiente (art. 89) como los 5 dedos de la mano que empuña: Moral de victoria, Valor, Acometividad, Serenidad y Espíritu de lucha (M-V-A-S-E). Y el uso de la fuerza en dos palabras: Gradual y Proporcionado, como subir el volumen peldaño a peldaño, nunca de golpe.",
  trampa: "Confundir «voluntad de vencer» (art. 88, conflicto armado) con la actitud en misiones de paz (art. 93: instrumento de la Nación al servicio de la paz, la estabilidad y la ayuda humanitaria). El escenario manda: lee primero si la pregunta habla de combate o de paz.",
  preguntas: [
    ["¿Cómo debe ser el uso legítimo de la fuerza según el art. 84?", "Gradual y proporcionado, de acuerdo con las reglas de enfrentamiento establecidas."],
    ["¿Cuáles son las cualidades del combatiente del art. 89?", "Moral de victoria, valor, acometividad, serenidad y espíritu de lucha."],
    ["En misiones de paz, ¿cómo actúa el militar según el art. 93?", "Como instrumento de la Nación española, en estrecha colaboración con ejércitos de países aliados y en el marco de las organizaciones internacionales de las que España forme parte."]
  ],
  repaso: "Mañana recita M-V-A-S-E y «gradual y proporcionado». A los 3 días mezcla combate (88-92) con paz (93-101). A los 7 días, test del tema."
},

"cabo:1.6:1": {
  titulo: "LO 9/2011: objeto, ámbito y reglas de comportamiento",
  minutos: 11, peso: "Normativa: 20 de 50 en el reparto I/25 registrado en MICABO; las 16 reglas son cantera de preguntas",
  gancho: "La LO 9/2011 es la ley de tus derechos como militar. Su art. 6 trae 16 reglas de comportamiento: quien las ordena en la cabeza, acierta media docena de preguntas.",
  esquema: [
    "Art. 1 · Objeto: regula el ejercicio de los derechos fundamentales y libertades públicas con las peculiaridades del estatuto militar; incluye derechos profesionales y de protección social, y crea el Observatorio de la vida militar.",
    "Art. 2 · Ámbito: miembros profesionales de las FAS salvo condición militar suspendida, alumnos de formación y reservistas incorporados.",
    "Art. 4 · Igualdad: sin discriminación alguna; igualdad real y efectiva entre hombre y mujer.",
    "Art. 6 · 16 reglas de comportamiento: la primera, disposición permanente para defender a España incluso con la entrega de la vida.",
    "Art. 6 · Regla duodécima: si la orden entraña actos constitutivos de delito, no hay obligación de obedecerla y se comunica al mando superior inmediato por el conducto más rápido y eficaz.",
    "Art. 7 · Neutralidad política y sindical: no fundar ni afiliarse a partidos ni sindicatos; sin huelga ni negociación colectiva."
  ],
  literal: "«La disposición permanente para defender a España, incluso con la entrega de la vida cuando fuera necesario, constituye su primer y más fundamental deber»",
  fuente: "LO 9/2011, art. 6, regla primera (teoría oficial cabo:1.6, tema 1)",
  mnemotecnia: "Las 16 reglas en 4 bloques de 4: Defender (1-4: España, paz, ciudadanos, combate), Respetar (5-8: dignidad, fuerza gradual, disciplina-jerarquía-unidad, disciplina cohesión), Obedecer (9-12: jerarquía, responsabilidad, órdenes, delito no se obedece) y Mejorar (13-16: liderazgo, lealtad, competencia, honor). Cuatro palabras: Defender, Respetar, Obedecer, Mejorar.",
  trampa: "«El militar puede afiliarse a un partido si no hace actividad pública.» Falso: el art. 7 prohíbe fundar y afiliarse a partidos políticos y a sindicatos, y también recurrir a la huelga o a acciones sustitutivas. Lo que sí puede: asociaciones profesionales, que es otro tema de esta ley.",
  preguntas: [
    ["¿Qué crea la LO 9/2011 según su art. 1?", "El Observatorio de la vida militar."],
    ["¿Cuántas reglas de comportamiento define el art. 6 y cuál es la primera?", "16 reglas; la primera es la disposición permanente para defender a España, incluso con la entrega de la vida."],
    ["Si una orden entraña actos constitutivos de delito, ¿qué hace el militar?", "No está obligado a obedecerla y debe comunicarlo al mando superior inmediato de quien dio la orden por el conducto más rápido y eficaz (regla duodécima)."]
  ],
  repaso: "Mañana repite los 4 bloques D-R-O-M. A los 3 días, reglas 1, 6, 10 y 12 literales. A los 7 días, test del bloque LO 9/2011."
},

"cabo:1.6:2": {
  titulo: "Derechos y deberes profesionales (arts. 18-29)",
  minutos: 11, peso: "Normativa: 20 de 50 en el reparto I/25 registrado en MICABO; bloque de datos concretos",
  gancho: "Carrera, permisos, residencia, uniforme, incompatibilidades: es el tema de tu vida diaria en la unidad, y el examen lo sabe.",
  esquema: [
    "Art. 18 · Carrera militar: ascensos y destinos bajo igualdad, mérito y capacidad.",
    "Art. 21 · Deber de reserva: discreción sobre hechos o datos no clasificados del servicio; prohibido usarlos en beneficio propio o de terceros.",
    "Art. 22 · Disponibilidad permanente; jornada general de la Administración General del Estado; las necesidades del servicio prevalecen sobre permisos y vacaciones, con limitaciones motivadas.",
    "Art. 23 · Residencia: el municipio del destino, u otro si se asegura el cumplimiento de las obligaciones; obligación de comunicar el domicilio.",
    "Art. 24 · Uniformidad: derecho al uso del uniforme reglamentario y deber de utilizarlo durante el servicio.",
    "Art. 26 · Incompatibilidades: régimen general de la Ley 53/1984.",
    "Art. 29 · Asistencia jurídica: representación y defensa por el Abogado del Estado por el legítimo desempeño de funciones o cargos."
  ],
  literal: "«Los militares están sometidos al régimen general sobre incompatibilidades, establecido en la Ley 53/1984, de 26 de diciembre, de Incompatibilidades del personal al servicio de las Administraciones Públicas.»",
  fuente: "LO 9/2011, art. 26 (teoría oficial cabo:1.6, tema 2)",
  mnemotecnia: "Recorre tu día con los artículos en orden: Carrera (18), Formación (19), Información (20), Reserva (21), Disponibilidad (22), Residencia (23), Uniforme (24), Retribuciones (25), Incompatibilidades (26), Riesgos (27), Iniciativas (28), Asistencia jurídica (29). Del 18 al 29 sin saltos: si recuerdas el primero y el último, la escalera se reconstruye sola.",
  trampa: "«Las necesidades del servicio pueden recortar un permiso sin más.» No: el art. 22 exige que las limitaciones sean motivadas, y la aplicación del criterio ha de ser justificada, motivada e individualizada, comunicándose al afectado.",
  preguntas: [
    ["¿Bajo qué principios se desarrolla la carrera militar (art. 18)?", "Igualdad, mérito y capacidad."],
    ["¿Qué ley regula las incompatibilidades del militar (art. 26)?", "La Ley 53/1984, de Incompatibilidades del personal al servicio de las Administraciones Públicas."],
    ["¿Quién representa y defiende al militar en la asistencia jurídica del art. 29?", "El Abogado del Estado, por el legítimo desempeño de sus funciones o cargos."]
  ],
  repaso: "Mañana recita la escalera 18-29. A los 3 días, arts. 21, 22 y 26 a fondo. A los 7 días, test del tema mezclado con iniciativas y quejas."
},

"cabo:1.6:4": {
  titulo: "Observatorio de la Vida Militar: el órgano que vigila por ti",
  minutos: 8, peso: "Normativa: 20 de 50 en el reparto I/25 registrado en MICABO; tema corto y muy preguntable",
  gancho: "Es el único órgano de la LO 9/2011 adscrito a las Cortes Generales, no a Defensa. Ese dato solo ya vale una pregunta.",
  esquema: [
    "Art. 53 · Naturaleza: órgano colegiado, asesor y consultivo, adscrito a las Cortes Generales.",
    "Art. 53 · Objeto: análisis permanente de la condición de militar y de cómo el Estado vela por los intereses de los miembros de las FAS.",
    "Art. 53 · El Ministerio de Defensa proporciona la sede y el apoyo administrativo; cuenta con un órgano de trabajo permanente.",
    "Art. 54 · Funciones: análisis y propuestas sobre derechos fundamentales, informes sobre régimen de personal y condiciones de vida, y medidas de conciliación.",
    "Art. 54 · Recibe los informes y actas del Consejo de Personal y la información anual de iniciativas y propuestas del art. 28.",
    "Art. 54 · Memoria anual presentada ante las Comisiones de Defensa del Congreso de los Diputados y del Senado."
  ],
  literal: "«Se crea el Observatorio de la vida militar como órgano colegiado, de carácter asesor y consultivo, adscrito a las Cortes Generales, para el análisis permanente de la condición de militar»",
  fuente: "LO 9/2011, art. 53 (teoría oficial cabo:1.6, tema 4)",
  mnemotecnia: "Observatorio = telescopio en las Cortes: mira (análisis permanente), asesora (carácter asesor y consultivo) y cada año entrega su foto (memoria anual al Congreso y al Senado). Defensa solo pone la casa: sede y apoyo administrativo. Quien lo acoge no es quien lo manda.",
  trampa: "«El Observatorio depende del Ministerio de Defensa.» Falso: está adscrito a las Cortes Generales; Defensa solo proporciona sede y apoyo administrativo. Y no decide: es asesor y consultivo, propone e informa.",
  preguntas: [
    ["¿A qué órgano está adscrito el Observatorio de la vida militar?", "A las Cortes Generales (art. 53)."],
    ["¿Qué carácter tiene el Observatorio?", "Órgano colegiado, de carácter asesor y consultivo."],
    ["¿Ante quién presenta su memoria anual?", "Ante las Comisiones de Defensa del Congreso de los Diputados y del Senado (art. 54)."]
  ],
  repaso: "Mañana: «Cortes, asesor, memoria anual» en una frase. A los 3 días, funciones a)-g) del art. 54. A los 7 días, test del bloque LO 9/2011."
},

"cabo:1.3:5": {
  titulo: "Las guardias: clases, composición y tu papel de Cabo de Cuartel",
  minutos: 10,
  peso: "Normativa: 20 de 50 en el reparto I/25 registrado en MICABO; régimen interior es terreno de cabo",
  gancho: "La guardia es tu vida diaria en la unidad y también pregunta de examen: finalidad, cuatro clases por naturaleza y quién manda en cada escalón. Si sabes tu sitio en la cadena, sabes el tema.",
  esquema: [
    "Art. 78 · Finalidad: garantizar la seguridad, mantener la continuidad de la acción de mando o dar permanencia a ciertos servicios.",
    "Art. 79 · Por naturaleza: de seguridad, de orden, de los servicios y aeronáuticas. Por periodicidad: ordinarias o extraordinarias.",
    "Guardias de seguridad: servicio de armas para proteger instalaciones, personal, armamento, material y documentación; también retenes, escoltas, destacamentos de seguridad y guardias de honor.",
    "Guardias de orden: garantizan la continuidad de la acción de mando fuera del horario habitual de trabajo.",
    "Art. 91 · Composición completa de orden: Capitán de Cuartel (por Base o Acuartelamiento), Oficial de Cuartel (por regimiento/agrupación o batallón/grupo no encuadrado), Suboficial(es) de Cuartel (por batallón/grupo) y Tropa de Cuartel.",
    "Art. 95 · Tropa de Cuartel: duración entre 24 y 96 horas, por turno independiente para cada empleo; cabo primero/cabo «de Cuartel», soldados Cuarteleros o Imaginarias.",
    "Art. 78 · Descanso: tras guardia con presencia ininterrumpida de 24 horas, periodo no superior a una jornada laboral, si el servicio lo permite."
  ],
  literal: "«Las guardias tienen por finalidad garantizar la seguridad, mantener la continuidad de la acción de mando, o dar permanencia a ciertos servicios.»",
  fuente: "OM 50/2011, arts. 78, 79, 91, 95 y 97 (teoría oficial cabo:1.3, tema 5)",
  mnemotecnia: "S-O-S-A para las cuatro clases: Seguridad, Orden, Servicios, Aeronáuticas — como un SOS con A de aeronáutica al final. Y la cadena de orden baja por empleos: Capitán (Base) → Oficial (regimiento) → Suboficial (batallón) → Cabo de Cuartel → Cuartelero/Imaginaria. Cada escalón, una unidad menor.",
  trampa: "«Las comisiones por rotación son guardias.» No: el art. 78 dice que comisiones y servicios similares no tienen condición de guardia, aunque se nombren por analogía. Y el descanso tras 24 horas no es automático: no superior a una jornada y solo si es compatible con las necesidades del servicio.",
  preguntas: [
    ["¿Cuáles son las cuatro clases de guardias por su naturaleza?", "De seguridad, de orden, de los servicios y aeronáuticas (art. 79)."],
    ["¿Qué garantiza la guardia de orden y cuándo actúa?", "La continuidad de la acción de mando fuera del horario habitual de trabajo."],
    ["Duración de la guardia de Tropa de Cuartel y denominación del soldado?", "Entre 24 y 96 horas; Cuartelero o Imaginaria (art. 95)."]
  ],
  repaso: "Mañana recita S-O-S-A y la cadena Capitán→Imaginaria sin mirar. A los 3 días mezcla con Seguridad en las FAS; a los 7, test del bloque 1.3."
},

"cabo:1.5:1": {
  titulo: "Organización del ET: Cuartel General, Fuerza y Apoyo a la Fuerza",
  minutos: 10,
  peso: "Organización ET: 2 de 50 en el reparto I/25 registrado en MICABO; pocas preguntas, muy cerradas",
  gancho: "Todo el Ejército de Tierra cuelga de tres cajones bajo el JEME. Si colocas cada órgano en su cajón, las preguntas de organización se responden solas.",
  esquema: [
    "Instrucción 14/2021, de 8 de marzo, del JEME, desarrolla la Orden DEF/708/2020, de 27 de julio, de organización básica del ET.",
    "Bajo la autoridad del JEME, las unidades se encuadran en: Cuartel General, Fuerza y Apoyo a la Fuerza.",
    "Cuartel General: asiste al JEME en el mando. Lo componen EME, Gabinete del JEME, Jefatura del Ciberespacio y Servicios de Asistencia Técnica, Instituto de Historia y Cultura Militar, Asesoría Jurídica y unidades de servicios generales.",
    "EME: principal órgano de apoyo del JEME; se articula en Jefatura, Secretaría General y Divisiones de Planes, Operaciones y Logística. Su jefe es el Segundo Jefe del Estado Mayor.",
    "Fuerza: prepararse para operaciones militares. La forman, dependientes del JEME: Cuartel General Terrestre de Alta Disponibilidad, Fuerza Terrestre y Mando de Canarias.",
    "Apoyo a la Fuerza: dirección, gestión y control de recursos humanos, materiales y financieros. Lo forman Mando de Personal, Mando de Adiestramiento y Doctrina, Mando de Apoyo Logístico, Inspección General y Dirección de Asuntos Económicos."
  ],
  literal: "«Bajo la autoridad del Jefe de Estado Mayor del Ejército de Tierra (JEME) y en función de su misión principal, las unidades del ET se encuadran en el Cuartel General, la Fuerza y el Apoyo a la Fuerza.»",
  fuente: "Instrucción 14/2021 del JEME (teoría oficial cabo:1.5, tema 1)",
  mnemotecnia: "C-F-A: Cabeza, Fuerza, Apoyo. La Cabeza (Cuartel General) piensa con el EME —Planes, Operaciones, Logística: P-O-L—, la Fuerza pelea (Alta Disponibilidad, Fuerza Terrestre, Canarias) y el Apoyo sostiene: Personal, Adiestramiento, Logístico, Inspección, Económicos = «P-A-L-I-E».",
  trampa: "Meter el Mando de Apoyo Logístico en la Fuerza por la palabra «apoyo»: es Apoyo a la Fuerza, no Fuerza. Y el EME no es un mando de la Fuerza: es el principal órgano de apoyo del JEME dentro del Cuartel General.",
  preguntas: [
    ["¿En qué tres grandes conjuntos se encuadran las unidades del ET bajo el JEME?", "Cuartel General, Fuerza y Apoyo a la Fuerza."],
    ["¿Qué tres órganos forman la Fuerza?", "Cuartel General Terrestre de Alta Disponibilidad, Fuerza Terrestre y Mando de Canarias."],
    ["¿Qué divisiones tiene el EME y quién lo jefatura?", "Planes, Operaciones y Logística; el Segundo Jefe del Estado Mayor del ET."]
  ],
  repaso: "Mañana dibuja los tres cajones C-F-A de memoria. A los 3 días añade P-O-L y P-A-L-I-E; a los 7, test del bloque 1.5."
},

"cabo:1.5:2": {
  titulo: "Situaciones administrativas (Ley 39/2007): las siete y sus trampas",
  minutos: 12,
  peso: "Normativa: 20 de 50 en el reparto I/25 registrado en MICABO; enumeración cerrada, muy preguntable",
  gancho: "Siete situaciones, dos suspensiones que se confunden y una excedencia con cinco modalidades. Es una lista: se aprende entera o se falla entera.",
  esquema: [
    "Art. 107 · Siete situaciones: servicio activo, servicios especiales, excedencia, suspensión de funciones, suspensión de empleo, reserva y servicio en la Administración civil.",
    "Reserva y servicio en la Administración civil: solo militares de carrera.",
    "Art. 109 · Servicios especiales: condición militar en suspenso; cobra del puesto que desempeña (más trienios), el tiempo computa y puede ascender si cumple condiciones.",
    "Art. 110 · Excedencia, 5 modalidades: sector público, voluntaria por interés particular, voluntaria por agrupación familiar, por cuidado de familiares y por razón de violencia de género.",
    "Art. 111 · Suspensión de funciones: por procesamiento/inculpación/medida cautelar penal o procedimiento disciplinario por falta muy grave; máximo 6 meses o la prisión preventiva si es mayor; el tiempo no computa.",
    "Art. 112 · Suspensión de empleo: condena firme a prisión o a suspensión militar de empleo, o sanción disciplinaria de suspensión de empleo por falta muy grave; cesa en destino (en sanción, solo si supera 6 meses)."
  ],
  literal: "«Los militares profesionales se hallarán en alguna de las siguientes situaciones administrativas: a) Servicio activo. b) Servicios especiales. c) Excedencia. d) Suspensión de funciones. e) Suspensión de empleo. f) Reserva. g) Servicio en la Administración civil.»",
  fuente: "Ley 39/2007 de la carrera militar, arts. 107-112 (teoría oficial cabo:1.5, tema 2)",
  mnemotecnia: "«Activo y Especial sirven; Excedente espera; Funciones y Empleo suspenden; Reserva y Civil cierran»: A-E-E-F-E-R-C. Y las dos suspensiones por su causa: Funciones = mientras se investiga (cautelar, máx. 6 meses); Empleo = ya hay condena o sanción firme.",
  trampa: "Confundir suspensión de funciones con suspensión de empleo: la primera es cautelar (procesamiento o expediente por falta muy grave, sin condena) y la segunda exige sentencia firme o sanción. Otra: creer que la tropa puede pasar a reserva; solo militares de carrera.",
  preguntas: [
    ["¿Qué dos situaciones son solo para militares de carrera?", "Reserva y servicio en la Administración civil (art. 107)."],
    ["Periodo máximo de la suspensión de funciones?", "6 meses, o la duración de la prisión preventiva si es superior (art. 111)."],
    ["En servicios especiales, ¿qué pasa con la condición militar y las retribuciones?", "Condición militar en suspenso; cobra del puesto desempeñado, sin perjuicio de los trienios (art. 109)."]
  ],
  repaso: "Mañana escribe las siete en orden sin mirar. A los 3 días repite las 5 excedencias y la diferencia Funciones/Empleo; a los 7, test del bloque."
},

"cabo:1.7:2": {
  titulo: "Mando orientado a la misión (MoM): confianza, no control",
  minutos: 8,
  peso: "Liderazgo: 3 de 50 en el reparto I/25 registrado en MICABO; enlaza con la clase K-2",
  gancho: "El MoM es la filosofía que explica por qué tu jefe te da el qué y el para qué, y te deja el cómo. Dos pilares y seis elementos: eso es todo el tema.",
  esquema: [
    "MoM / Mission Command: filosofía de mando descentralizado basada en dos pilares: confianza y entendimiento mutuo.",
    "El líder diseña la misión; el método y los medios quedan al criterio de los escalones subordinados: libertad de ejecución y rapidez de decisión.",
    "Cultura de confianza, no de control; busca el compromiso de todos con el propósito del jefe.",
    "Entorno VUCA: volátil, incierto, complejo y ambiguo; exige agilidad, comprensión de la situación y rapidez en la ejecución.",
    "Evolución: siglo XIX remos (obediencia ciega, control total), siglo XX velas (especialización, órdenes del capitán), siglo XXI rafting (todos conocen la meta, iniciativa individual).",
    "Seis elementos básicos: equipos cohesionados por la confianza, comprensión compartida, clara intención del mando, iniciativa disciplinada, órdenes tipo misión y riesgos prudentes."
  ],
  literal: "«El concepto de “Mando orientado a la Misión – Mission Command”, es una filosofía de estilo de mando descentralizado que se basa en dos pilares fundamentales, la confianza y el entendimiento mutuo.»",
  fuente: "Temario oficial, liderazgo (teoría oficial cabo:1.7, tema 2)",
  mnemotecnia: "Remos → Velas → Rafting: cada siglo sueltas más el remo. Y los seis elementos con la frase «Equipos Comprenden Intención, Inician Órdenes Arriesgando»: Equipos cohesionados, Comprensión compartida, Intención clara, Iniciativa disciplinada, Órdenes tipo misión, riesgos prudentes (Aceptar).",
  trampa: "Decir que el MoM es «cada uno hace lo que quiere»: la iniciativa es disciplinada y dentro de la intención del mando. Si un distractor habla de control detallado de los medios por el jefe, es lo contrario del MoM.",
  preguntas: [
    ["¿Cuáles son los dos pilares del MoM?", "Confianza y entendimiento mutuo."],
    ["¿Qué decide el subordinado en el MoM?", "El método y los medios para alcanzar la misión diseñada por el líder."],
    ["¿Qué significa VUCA?", "Volátil, incierto, complejo y ambiguo."]
  ],
  repaso: "Mañana recita remos-velas-rafting y los dos pilares. A los 3 días los seis elementos; a los 7 enlaza con K-2 y haz el test de liderazgo."
},

"cabo:2.2:2": {
  titulo: "Orientación: tres nortes, rumbo contra orientación y orientarse sin brújula",
  minutos: 10,
  peso: "Topografía: 3 de 50 en el reparto I/25 registrado en MICABO; la confusión rumbo/orientación es clásica",
  gancho: "En el plano mides una cosa y con la brújula otra, y el examen vive de esa diferencia. Tres nortes y dos ángulos: domínalos y el tema es tuyo.",
  esquema: [
    "Tres nortes: Geográfico (corte del eje de giro terrestre, por él pasan los meridianos), Magnético (el que señala la aguja imantada) y de la cuadrícula (líneas verticales del mapa UTM).",
    "Rumbo: ángulo entre el Norte Magnético y la dirección, en sentido horario; se mide en el terreno con la brújula.",
    "Orientación: ángulo entre el Norte de la cuadrícula y la dirección, en sentido horario; se mide en el plano.",
    "Declinación magnética: ángulo entre el norte magnético local y el norte verdadero; varía con el lugar y con los años. En España el NM está hoy a la izquierda del NG.",
    "Rumbo inverso: difiere del rumbo en 180º (200º centesimales o 3.200 milésimas). Circunferencia: 360º = 6.400 milésimas artilleras.",
    "Orientar el mapa: hacer coincidir el Norte de la cuadrícula con el geográfico; con brújula se hace coincidir con el magnético, suficiente a efectos prácticos.",
    "Sin brújula: Sol (a las 12, al Sur; 15º por hora), reloj (bisectriz entre aguja horaria y las 12 marca el Sur), estrella Polar (prolongar 5 veces la línea de las dos estrellas posteriores de la Osa Mayor) y Luna según fase."
  ],
  literal: "«Rumbo: El rumbo de una dirección AB es el ángulo que forma el Norte Magnético con esa dirección medida desde el Norte Magnético a la dirección, en el sentido de las agujas del reloj. Este ángulo lo obtendremos midiendo en el terreno con una brújula.»",
  fuente: "Temario oficial, topografía (teoría oficial cabo:2.2, tema 2)",
  mnemotecnia: "«Rumbo con brújula en el terreno, Orientación con transportador en el plano»: R-T, O-P. Y la Polar con la mano: dos estrellas de la Osa Mayor, cinco saltos iguales y llegas a la Polar; vertical al suelo y eso es el Norte.",
  trampa: "Usar el ángulo medido en el plano (orientación) como si fuera el rumbo de brújula sin corregir declinación y convergencia. El temario admite despreciar el error por pequeño, pero el examen pregunta justo la diferencia de concepto.",
  preguntas: [
    ["¿Desde qué norte se mide el rumbo y con qué instrumento?", "Desde el Norte Magnético, con la brújula en el terreno."],
    ["¿Cuánto difiere el rumbo inverso del rumbo?", "180º (3.200 milésimas artilleras)."],
    ["¿Cómo se localiza la estrella Polar desde la Osa Mayor?", "Prolongando 5 veces la distancia entre sus dos estrellas posteriores; la vertical desde la Polar señala el Norte."]
  ],
  repaso: "Mañana repite R-T/O-P y los tres nortes. A los 3 días practica el método del reloj; a los 7, test de topografía mezclado con cartografía."
},

"cabo:2.3:3": {
  titulo: "Pistola HK USP Compact: ficha técnica y seguros",
  minutos: 10,
  peso: "Armamento y tiro: 6 de 50 en el reparto I/25 registrado en MICABO; ficha cerrada como la del G-36",
  gancho: "De la USP cae la ficha: calibre, cargador, velocidad, alcance y seguros. Números redondos que se fijan con una rima y no se mezclan con los del fusil.",
  esquema: [
    "Pistola semiautomática, calibre 9 x 19 mm Parabellum; velocidad inicial 360 m/s; alcance eficaz 50 metros.",
    "Cargador de 15 cartuchos (autonomía de fuego 15 disparos), alojados al tresbolillo salvo en los labios, en línea única.",
    "Datos técnicos: longitud 194 mm, altura 136 mm, cañón 108 mm, línea de mira 158 mm.",
    "Peso con cargador aprox. 770 g; cargador vacío aprox. 100 g.",
    "Mecanismo de disparo de simple/doble acción, martillo a la vista y sistema de desamartillado; recorrido del disparador aprox. 6 mm en simple y 12 mm en doble.",
    "Acerrojamiento semirrígido por interposición del bloque de la recámara; desbloqueo por corto retroceso basculante del cañón (unos 3 mm) con amortiguación.",
    "Seguros activos: aleta y desamartillado. Pasivos: seguro automático de aguja, seguro de caída y seguro de bloqueo. Casi ambidiestra: le falta el accionamiento ambidiestro de la palanca de retenida."
  ],
  literal: "«Se denomina semiautomática porque, una vez cargada el arma, es necesario accionar el disparador para efectuar cada uno de los disparos con los que está alimentada, produciéndose automáticamente todos los movimientos necesarios a este fin.»",
  fuente: "Temario oficial, pistola HK USP 9 x 19 (teoría oficial cabo:2.3, tema 3)",
  mnemotecnia: "«Quince, trescientos sesenta, cincuenta»: 15 cartuchos, 360 m/s, 50 m de alcance eficaz. Y el disparador dobla: 6 mm en simple, 12 en doble — doble acción, doble recorrido.",
  trampa: "Mezclar fichas: 920 m/s y 30 cartuchos son del G-36; la USP es 360 m/s y 15. Y «ambidiestra» a secas es falso: es casi ambidiestra, la palanca de retenida es para diestros y no se intercambia de lado.",
  preguntas: [
    ["Calibre, capacidad del cargador y velocidad inicial de la USP?", "9 x 19 mm Parabellum; 15 cartuchos; 360 m/s."],
    ["¿Alcance eficaz y peso con cargador?", "50 metros; aprox. 770 g."],
    ["¿Qué seguros pasivos incorpora?", "Seguro automático de aguja, seguro de caída y seguro de bloqueo."]
  ],
  repaso: "Mañana recita 15-360-50 y compáralo con el 30-750-920 del G-36. A los 3 días repite seguros activos/pasivos; a los 7, test de armamento."
}

};
