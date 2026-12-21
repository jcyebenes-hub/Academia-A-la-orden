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
  video: "https://youtu.be/HAyYQoPKzVo",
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
  video: "https://youtu.be/QKKSg0EDDck",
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
    "Art. 11 · Leves: reprensión · privación de salida 1-8 días · sanción económica 1-7 días · arresto 1-14 días.",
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
    "Perspectivas en orden: autoliderazgo → microliderazgo (nivel directo, tu escuadra) → macroliderazgo (liderar a líderes)…",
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
},

/* ===== Lote 3 · 21-dic-2026 · Cabo completo ===== */
"cabo:1.2:1": {
  titulo: "Seguridad en las FAS (RD 194/2010): plan, guardia y centinela",
  minutos: 12,
  peso: "Normativa: 20 de 50 preguntas en el reparto del examen I/25 registrado en MICABO",
  gancho: "Este tema es tu día a día de guardia convertido en artículos: qué es la seguridad, quién responde de ella, qué es el plan y qué hace exactamente un centinela. Si has montado guardia, ya conoces la mitad; falta ponerle número de artículo.",
  esquema: [
    "Art. 2 · Seguridad: conjunto de medidas para prevenir y neutralizar amenazas a la integridad y disponibilidad del personal y a la actividad y recursos de las unidades. «Unidad» y «jefe» se usan en sentido genérico.",
    "Art. 4 · La seguridad afecta a todos: atención permanente y responsabilidad a tu nivel sobre personal, instalaciones, armamento, material y documentación.",
    "Art. 7 · El jefe de la unidad es el responsable de su seguridad: elabora y actualiza el plan, aprobado por la autoridad superior, y designa un jefe de seguridad.",
    "Art. 9 · Plan de Seguridad: documento con los sistemas, las medidas para cada situación y cómo implantarlas. Materia clasificada como reservado (apartados pueden bajar a confidencial, difusión limitada o sin clasificación). Respuesta progresiva: necesidad y proporcionalidad.",
    "Art. 14 · Guardia de seguridad: cometido con presencia y duración limitada, servicio de armas que protege unidad, personal, armamento, material y documentación. Es medida disuasoria y fuerza de reacción; puede reforzarse con retén.",
    "Arts. 15 y 29 · Durante la guardia prestas servicio como policía militar, con identificación visual sobre el uniforme; la policía militar tiene carácter de agente de la autoridad en el ejercicio de sus funciones.",
    "Arts. 21-25 · Cabo de guardia: comprueba que su personal conoce órdenes y consignas, inspecciona puestos y pasa revista de armas antes y después de cada relevo. Centinela: guarda un puesto con consigna y arma a la vista; nunca deja el arma ni abandona el puesto hasta ser relevado."
  ],
  literal: "«La seguridad en las Fuerzas Armadas, a los efectos de estas normas, se define como el conjunto de medidas encaminadas a prevenir y neutralizar las amenazas a la integridad y disponibilidad del personal, así como a la actividad y recursos de las unidades.»",
  fuente: "RD 194/2010, art. 2 (teoría oficial cabo:1.2, tema 1)",
  mnemotecnia: "P-N: Prevenir y Neutralizar, las dos mitades de la definición. Y para el plan, «Reservado con respuesta progresiva»: R-R-P. Si te preguntan la clasificación del plan, tu cabeza dice R de Reservado antes de leer las opciones.",
  trampa: "«El plan de seguridad es secreto.» No: su clasificación es reservado, y algunos apartados pueden ser confidencial, difusión limitada o no tener clasificación. Otra clásica: el responsable de la seguridad es el jefe de la unidad (art. 7), no el jefe de seguridad, que es designado por aquel.",
  preguntas: [
    ["¿Quién es el responsable de la seguridad de la unidad y quién designa al jefe de seguridad?", "El jefe de la unidad; él designa al jefe de seguridad (art. 7)."],
    ["¿Qué clasificación tiene el plan de seguridad?", "Materia clasificada en la categoría de reservado, con apartados que pueden bajar de clasificación (art. 9)."],
    ["¿Qué dos cometidos del cabo de guardia cita el art. 21 con las armas y los puestos?", "Inspeccionar los puestos y pasar revista de armas antes y después de cualquier relevo."]
  ],
  repaso: "Mañana repite P-N y R-R-P sin mirar. A los 3 días mezcla con la clase de guardias de la OM 50/2011 y distingue qué dice cada norma. A los 7 días, test del bloque de seguridad."
},

"cabo:1.2:2": {
  titulo: "Guardias de seguridad en la OM 50/2011: composición y cometidos",
  minutos: 10,
  peso: "Normativa: 20 de 50 en el reparto I/25 registrado en MICABO",
  gancho: "El RD 194/2010 dice qué es la seguridad; la OM 50/2011 dice cómo se monta la guardia en tu instalación: cuánto dura, quién la compone y de quién depende cada uno. Es la clase del «¿y esto quién lo manda?».",
  esquema: [
    "Art. 80 · Las guardias de seguridad se rigen por el RD 194/2010 y el plan de seguridad. Escolta para personal y transportes; destacamento de seguridad si la guardia es en instalación ajena; guardias de honor para personalidades de alto rango.",
    "Art. 80 · Dedicación exclusiva: la guardia de seguridad es incompatible con otras guardias, cualquiera que sea su naturaleza.",
    "Art. 81 · Duración: la que fije el plan según alerta y personal disponible; como norma general, no superará las veinticuatro horas.",
    "Art. 82 · Composición más completa: jefe de la guardia, uno o varios auxiliares, uno o varios cabos de guardia y la tropa necesaria; apoyo de retén y medios técnicos. Servicio como policía militar con identificación visual.",
    "Art. 83 · Cometidos: vigilancia y protección, control de accesos e identificación de personal, vehículos y materiales, y control de la circulación interior. Detalles en la carpeta de órdenes.",
    "Art. 84 · Jefe de la guardia: depende directamente del jefe de la instalación y, fuera de las horas habituales de trabajo, del capitán de cuartel o quien le sustituya.",
    "Art. 86 · Cabo de guardia: se nombra entre los cabos destinados en la instalación; si falta turno, soldados por antigüedad y capacidad. Depende del jefe de la guardia o de su auxiliar."
  ],
  literal: "«Como norma general, la duración de estas guardias no superará las veinticuatro horas.»",
  fuente: "OM 50/2011, art. 81 (teoría oficial cabo:1.2, tema 2)",
  mnemotecnia: "La guardia se monta en escalera J-A-C-T: Jefe, Auxiliar, Cabo, Tropa. Tú eres la C: dependes del jefe o su auxiliar y mandas sobre la tropa. Y el número de la clase es 24: ni un minuto más como norma general.",
  trampa: "«La guardia de seguridad dura siempre 24 horas.» No: dura lo que fije el plan de seguridad según alerta y personal; las 24 horas son el tope como norma general, no la duración fija. Y fuera de horario el jefe de la guardia depende del capitán de cuartel, no del jefe de seguridad.",
  preguntas: [
    ["¿Con qué otras guardias es compatible la de seguridad?", "Con ninguna: dedicación exclusiva, incompatible con otras guardias de cualquier naturaleza (art. 80)."],
    ["¿Quién compone la guardia de seguridad en el caso más completo?", "Jefe, uno o varios auxiliares, uno o varios cabos de guardia y la tropa necesaria, con posible retén (art. 82)."],
    ["Si no hay cabos suficientes para el turno de cabo de guardia, ¿quién lo completa?", "Soldados que por antigüedad y capacidad se consideren más idóneos (art. 86)."]
  ],
  repaso: "Mañana recita la escalera J-A-C-T y el 24. A los 3 días contrasta con el RD 194/2010: qué regula cada norma. A los 7 días, test de seguridad y guardias mezclado."
},

"cabo:1.3:1": {
  titulo: "Régimen Interior: disposiciones generales, unidades e instalaciones",
  minutos: 10,
  peso: "Normativa: 20 de 50 en el reparto I/25 registrado en MICABO",
  gancho: "Antes de hablar de guardias y servicios, la OM 50/2011 pone el mapa: de qué está hecho el Ejército de Tierra, qué es una unidad, un centro y un organismo, y dónde vive cada uno. Definiciones puras, de las que el examen cobra tal cual.",
  esquema: [
    "Art. 4 · El Ejército de Tierra está constituido por el Cuartel General, la Fuerza y el Apoyo a la Fuerza.",
    "Art. 5 · Se articulan en Unidades, Centros y Organismos, llamados genéricamente «unidades». Plantilla: relación cuantitativa y cualitativa de puestos y materiales.",
    "Art. 5 · Unidad: genera organizaciones operativas y se prepara para operaciones o apoyo logístico. Centro: función técnico-facultativa, docente, cultural, de asistencia o logística no de combate. Organismo: información, asesoramiento, planeamiento, coordinación, control, inspección y ejecución.",
    "Art. 6 · Libro de Organización: desde brigada hasta batallón o grupo inclusive; refleja estructura, responsabilidades y relaciones de mando, e incluye normas de vida y funcionamiento interno. Lo redacta el jefe de la unidad y lo aprueba la autoridad de la que depende.",
    "Art. 7 · Las unidades se alojan en Bases, Acuartelamientos y Establecimientos: genéricamente, instalaciones.",
    "Art. 7 · Base: propiedad o conjunto de propiedades, no necesariamente con continuidad física, con unidad de servicios. Acuartelamiento: recinto donde se alojan una o varias unidades, en general permanente. Establecimiento: infraestructuras al servicio de Centros u Organismos.",
    "Art. 7 · Zonas de bases y acuartelamientos: Mando, Vida, Instrucción y Adiestramiento, Logística, Mantenimiento, Seguridad y Control, y Comunicaciones. Bandera Nacional en lugar preeminente y lema «Todo por la Patria» en la entrada principal."
  ],
  literal: "«Está constituido por el Cuartel General, la Fuerza y el Apoyo a la Fuerza, en concordancia con lo establecido en las disposiciones que regulan la organización básica de los Ejércitos.»",
  fuente: "OM 50/2011, art. 4 (teoría oficial cabo:1.3, tema 1)",
  mnemotecnia: "C-F-A: Cuartel General piensa, Fuerza combate, Apoyo sostiene. Y para las instalaciones, B-A-E por tamaño de idea: Base (propiedades, puede estar partida), Acuartelamiento (recinto con unidades), Establecimiento (para Centros y Organismos: E de Escuela y de Escritorio).",
  trampa: "«Una base es un recinto cerrado y continuo.» No: puede ser un conjunto de propiedades sin continuidad física. Y ojo con los genéricos: «unidades» incluye también centros y organismos, e «instalaciones» incluye bases, acuartelamientos y establecimientos.",
  preguntas: [
    ["¿Por qué tres componentes está constituido el Ejército de Tierra?", "Cuartel General, Fuerza y Apoyo a la Fuerza (art. 4)."],
    ["¿Qué diferencia a un Centro de un Organismo?", "El Centro desarrolla función técnico-facultativa, docente, cultural, de asistencia o logística no de combate; el Organismo, información, asesoramiento, planeamiento, coordinación, control, inspección y ejecución (art. 5)."],
    ["¿Desde qué nivel hasta cuál es obligatorio el Libro de Organización en las unidades?", "Desde brigada hasta batallón o grupo inclusive (art. 6)."]
  ],
  repaso: "Mañana C-F-A y B-A-E de memoria. A los 3 días enlaza con organización del ET y distingue Libro de Organización de Libro de Normas de Régimen Interior. A los 7 días, test del bloque 1.3."
},

"cabo:1.3:2": {
  titulo: "Acción del mando: titular, interino, accidental y sucesión",
  minutos: 10,
  peso: "Normativa: 20 de 50 en el reparto I/25 registrado en MICABO",
  gancho: "Cuando falta el jefe, ¿quién manda y con qué límites? Esta clase es el plan B del mando: tres caracteres, una sucesión con desempates y una regla de oro para el accidental que el examen adora.",
  esquema: [
    "Art. 8 · El ET es una organización jerarquizada, disciplinada y cohesionada. La autoridad se ejerce mediante la acción de mando, asumiendo plenamente la responsabilidad.",
    "Art. 10 · El mando se ejerce con carácter titular, interino o accidental.",
    "Art. 10 · Interino: se asume por cese o fallecimiento del titular; mismas atribuciones y responsabilidades que el titular.",
    "Art. 10 · Accidental: se asume por ausencia del titular o interino que impida ejercer el mando de manera efectiva, a criterio de éstos y con conocimiento del superior. Mismas atribuciones, pero no puede modificar instrucciones y normas salvo autorización expresa o emergencia.",
    "Art. 12 · Sucesión: si hay segundo jefe, comandante o subdirector designado, manda él. Si no, el subordinado directo con capacidad profesional específica y mayor empleo.",
    "Art. 12 · Desempates: mismo empleo, orden en el escalafón si es el mismo cuerpo y escala; si no, antigüedad en el empleo; en último extremo, mayor edad.",
    "Art. 14 · Continuidad: si el jefe no está en su destino, asegura el mando el más caracterizado presente, que decide lo urgente e informa. Fuera del horario habitual, la continuidad se asegura con las guardias."
  ],
  literal: "«Se ejerce la autoridad mediante la acción de mando, asumiendo plenamente la consiguiente responsabilidad.»",
  fuente: "OM 50/2011, art. 8 (teoría oficial cabo:1.3, tema 2)",
  mnemotecnia: "T-I-A: Titular designado, Interino por cese o fallecimiento, Accidental por ausencia. El accidental es un «sustituto con freno»: manda igual, pero no cambia las normas. Y la sucesión desempata E-A-E: Escalafón, Antigüedad, Edad.",
  trampa: "Intercambiar interino y accidental: el interino entra por cese o fallecimiento; el accidental, por ausencia temporal. Y el accidental sí tiene las mismas atribuciones: su único límite es no modificar instrucciones y normas sin autorización o emergencia.",
  preguntas: [
    ["¿Cuándo se ejerce el mando con carácter interino y cuándo accidental?", "Interino por cese o fallecimiento del titular; accidental por ausencia que impida ejercer el mando efectivamente (art. 10)."],
    ["¿Qué no puede hacer quien ejerce el mando accidental?", "Modificar las instrucciones y normas establecidas, salvo autorización expresa o caso de emergencia (art. 10)."],
    ["En la sucesión, a igual empleo, ¿qué orden de desempate se sigue?", "Escalafón si es el mismo cuerpo y escala; si no, antigüedad en el empleo; en último extremo, mayor edad (art. 12)."]
  ],
  repaso: "Mañana T-I-A y E-A-E sin mirar. A los 3 días mezcla con la clase de guardias: quién asegura la continuidad fuera de horario. A los 7 días, test de régimen interior."
},

"cabo:1.3:3": {
  titulo: "Del Régimen Interior: el Libro de Normas y los actos",
  minutos: 9,
  peso: "Normativa: 20 de 50 en el reparto I/25 registrado en MICABO",
  gancho: "Cada instalación tiene su «constitución» doméstica: el Libro de Normas de Régimen Interior. Esta clase fija quién lo escribe, quién lo aprueba, qué contiene y con qué principios se rigen los actos de cada día.",
  esquema: [
    "Art. 31 · El régimen interior de las unidades alojadas en una misma instalación se regula de forma unitaria para todas, según estas normas y el Libro de la instalación.",
    "Art. 32 · Cada instalación dispone de un Libro de Normas de Régimen Interior; lo de un núcleo diferenciado va como anexo adaptado al Libro.",
    "Art. 32 · El Libro establece las normas de vida y funcionamiento interno y fija responsabilidades, cometidos y relaciones del jefe de la instalación, otros cargos y jefes de unidades alojadas.",
    "Art. 32 · Incluye normas de servicios y guardias, actos de régimen interior y régimen de vida, administración y funcionamiento; como complemento, una Carpeta de Órdenes para cada guardia.",
    "Art. 32 · Redacción y actualización: jefe de la instalación. Aprobación: la autoridad de la que dependa. Las inspecciones comprueban concordancia y actualización.",
    "Art. 34 · La actividad más importante de una unidad es adiestrarse para sus misiones: a eso están subordinados los actos de régimen interior. En centros y organismos manda su función específica.",
    "Art. 34 · Principios de los actos: seguridad, sencillez y eficacia, creando hábitos de orden y disciplina. Ordinarios según el Libro; extraordinarios, ocasionales, por órdenes particulares. Inicio y fin pueden anunciarse con toques, voces o señales acústicas."
  ],
  literal: "«El régimen interior de las unidades que se alojen en una misma instalación se regulará de forma unitaria para todas ellas, de acuerdo con lo dispuesto en estas normas y en el Libro de Normas de Régimen Interior de la instalación.»",
  fuente: "OM 50/2011, art. 31 (teoría oficial cabo:1.3, tema 3)",
  mnemotecnia: "S-S-E: Seguridad, Sencillez, Eficacia, los tres principios de los actos. Y el Libro tiene dueño y juez: lo escribe el jefe de la instalación, lo aprueba la autoridad superior. Escribir abajo, aprobar arriba.",
  trampa: "«Cada unidad alojada tiene su propio régimen interior.» No: en una misma instalación se regula de forma unitaria para todas (art. 31). Y no confundas libros: el de Organización es de la unidad; el de Normas de Régimen Interior, de la instalación.",
  preguntas: [
    ["¿Quién redacta el Libro de Normas de Régimen Interior y quién lo aprueba?", "Lo redacta y actualiza el jefe de la instalación; lo aprueba la autoridad de la que dependa (art. 32)."],
    ["¿A qué están subordinados los actos de régimen interior?", "Al adiestramiento de la unidad para cumplir sus misiones, su actividad más importante (art. 34)."],
    ["¿Qué tres principios presiden los actos de régimen interior?", "Seguridad, sencillez y eficacia (art. 34)."]
  ],
  repaso: "Mañana S-S-E y «escribir abajo, aprobar arriba». A los 3 días distingue los dos libros con un ejemplo de cada uno. A los 7 días, test del bloque 1.3 completo."
},

"cabo:1.3:4": {
  titulo: "Servicios de las instalaciones: la unidad de servicios y sus clases",
  minutos: 9,
  peso: "Normativa: 20 de 50 en el reparto I/25 registrado en MICABO",
  gancho: "Comedor, alojamiento, transporte, sanidad… Alguien sostiene la instalación para que tu unidad se dedique a adiestrarse. Esta clase pone nombre a ese alguien y ordena los servicios en tres cajones que caen tal cual en el examen.",
  esquema: [
    "Art. 51 · Cada instalación cuenta normalmente con una unidad de servicios, de entidad y organización adecuadas a sus cometidos, infraestructuras y unidades alojadas.",
    "Art. 51 · La unidad de servicios proporciona los servicios de la instalación y gestiona y mantiene locales, infraestructuras y medios. Personal propio, civil funcionario o laboral, o contratos de servicios.",
    "Art. 52 · Finalidad: descargar a las unidades alojadas de cometidos que les distraigan de su función específica, atendiendo infraestructuras y manteniendo seguridad y vida.",
    "Art. 52 · Al frente de cada servicio, como norma general, un oficial o suboficial cualificado, responsable ante el jefe de servicios de la instalación.",
    "Art. 53 a) · Servicios para apoyar a las unidades: seguridad, telecomunicaciones e información, apoyo a la preparación, transporte, material de acuartelamiento.",
    "Art. 53 b) · Servicios para apoyar a las personas: alimentación, alojamiento, sanidad, asistencia religiosa, apoyo al personal, prevención de riesgos laborales, vestuario, estafeta.",
    "Art. 53 c) · Servicios para apoyar a las infraestructuras: explotación y mantenimiento, protección contra incendios, saneamiento, gestión medioambiental."
  ],
  literal: "«Su finalidad es descargar a las unidades alojadas de aquellos cometidos que puedan distraerles de su función específica, atendiendo a las infraestructuras y dependencias, y manteniendo aquellos elementos de seguridad y vida necesarios para su funcionamiento.»",
  fuente: "OM 50/2011, art. 52 (teoría oficial cabo:1.3, tema 4)",
  mnemotecnia: "U-P-I: Unidades, Personas, Infraestructuras, los tres cajones del art. 53 en orden a, b, c. Si el servicio come, duerme o se cura, es de Personas; si se mueve o se comunica, de Unidades; si se quema, se limpia o se rompe, de Infraestructuras.",
  trampa: "Meter la seguridad en el cajón de personas o la sanidad en el de unidades: seguridad apoya a las unidades (a) y sanidad a las personas (b). Y el jefe de cada servicio responde ante el jefe de servicios de la instalación, no ante el jefe de tu unidad.",
  preguntas: [
    ["¿Cuál es la finalidad de los servicios de la instalación?", "Descargar a las unidades alojadas de cometidos que les distraigan de su función específica (art. 52)."],
    ["¿En qué tres grupos clasifica el art. 53 los servicios?", "Apoyo a las unidades, apoyo a las personas y apoyo a las infraestructuras."],
    ["¿Quién está al frente de cada servicio y ante quién responde?", "Un oficial o suboficial cualificado, responsable ante el jefe de servicios de la instalación (art. 52)."]
  ],
  repaso: "Mañana clasifica cinco servicios al azar en U-P-I. A los 3 días repasa el bloque 1.3 entero en orden: mapa, mando, libro y servicios. A los 7 días, test de régimen interior."
},

"cabo:1.6:3": {
  titulo: "Asociaciones profesionales (LO 9/2011): defender sin politizar",
  minutos: 8, peso: "Normativa: 20 de 50 en el reparto I/25 registrado en MICABO",
  gancho: "Pueden defender tus intereses profesionales, económicos y sociales, pero con tres candados: neutralidad, ámbito nacional y nada de lucro. Esos candados son el examen.",
  esquema: [
    "Art. 33 · Finalidad: promoción y defensa de los intereses profesionales, económicos y sociales de sus asociados.",
    "Art. 33 · También pueden hacer actividades sociales que favorezcan la profesión, la deontología militar y la difusión de la cultura de seguridad y defensa.",
    "Art. 33 · Prohibido interferir en política de seguridad y defensa, en el planeamiento y desarrollo de las operaciones y en el empleo de la fuerza.",
    "Art. 33 · Neutralidad política y sindical: sin referencias políticas o ideológicas en denominación ni estatutos, y sin vinculación con organizaciones políticas o sindicales.",
    "Art. 33 · Ámbito nacional, constituidas por tiempo indefinido y domicilio social fuera de las unidades y dependencias del Ministerio de Defensa.",
    "Art. 33 · En ningún caso tendrán carácter lucrativo.",
    "Art. 41 · El ejercicio del derecho debe garantizar las misiones de las FAS, el desarrollo de las operaciones, el código de conducta y los preceptos de la ley."
  ],
  literal: "«El ejercicio del derecho de asociación profesional se realizará de tal modo que quede garantizado el cumplimiento de las misiones de las Fuerzas Armadas, el desarrollo de las operaciones, el código de conducta de sus miembros y los preceptos de esta ley.»",
  fuente: "LO 9/2011, arts. 33 y 41 (teoría oficial cabo:1.6, tema 3)",
  mnemotecnia: "N-N-N: Nacional, Neutral, No lucrativa. Tres enes como tres candados en la puerta de la asociación: si un distractor abre uno (ámbito local, vínculo sindical, ánimo de lucro), la respuesta es falsa.",
  trampa: "«La asociación puede pronunciarse junto a un sindicato sobre una operación militar.» Doble falso: ni vinculación ni pronunciamientos conjuntos con organizaciones políticas o sindicales, ni interferencia en operaciones o empleo de la fuerza (art. 33).",
  preguntas: [
    ["¿Qué ámbito y duración deben tener las asociaciones profesionales?", "Ámbito nacional y tiempo indefinido (art. 33)."],
    ["¿Pueden tener carácter lucrativo o domicilio en la unidad?", "No: ni lucrativo, ni domicilio social en unidades o dependencias del Ministerio de Defensa."],
    ["¿Qué principio deben respetar frente a partidos y sindicatos?", "Neutralidad política y sindical, sin vinculación con organizaciones políticas o sindicales."]
  ],
  repaso: "Mañana repite N-N-N sin mirar. A los 3 días, mezcla con Iniciativas y quejas y Observatorio: tres vías distintas de la misma ley. A los 7 días, test del bloque 1.6."
},

"cabo:2.1:1": {
  titulo: "Instrucción técnica de combate: el terreno trabaja para ti",
  minutos: 10, peso: "Táctica: 13 de 50 en el reparto I/25 registrado en MICABO",
  gancho: "El terreno no es el decorado: es una herramienta. Sirve para ocultarte, protegerte, avanzar, observar y hacer fuego, y siempre se puede modificar en tu beneficio.",
  esquema: [
    "El terreno se utiliza para ocultarse, proteger, avanzar, observar y hacer fuego; es siempre modificable en nuestro beneficio.",
    "Organización del terreno: rápida, con el útil de mango corto individual; completa, siempre que se disponga de tiempo y medios.",
    "La preparación del terreno busca favorecer la acción propia, aumentar la protección y facilitar la permanencia.",
    "Todo trabajo debe ser disimulado y enmascarado: antes de empezar, durante la ejecución y después de terminarlo.",
    "Pozo de tirador: obra para periodos largos que da seguridad, comodidad y empleo eficaz del arma; máxima aplicación en situaciones claramente defensivas.",
    "Partes del pozo: escalón de disparo (al menos 60 cm de margen superior ante el paso de un carro), sumidero de aguas, sumidero de granadas bajo el escalón, parapeto y enmascaramiento.",
    "Observación eficaz: disimulada, completa, constante y limitada a una zona no muy extensa; el observatorio exige amplio campo de visión, alejamiento de referencias, buen enlace, accesos fáciles y desenfilados, protección y enmascaramiento."
  ],
  literal: "«El terreno es siempre modificable en nuestro beneficio.»",
  fuente: "Instrucción técnica de combate, temario oficial (teoría cabo:2.1, tema 1)",
  mnemotecnia: "O-P-A-O-F: Ocultar, Proteger, Avanzar, Observar, Fuego — las cinco manos del terreno. Y la observación es D-C-C-L: Disimulada, Completa, Constante, Limitada. Si observas mucho pero te descubren, no es observación: es exposición.",
  trampa: "«Conviene levantar parapetos altos con la tierra movida.» Al contrario: conviene mucho más profundizar que hacer parapetos con tierra movida, y todo trabajo va enmascarado antes, durante y después.",
  preguntas: [
    ["¿Para qué cinco cosas se utiliza el terreno?", "Ocultarse, protegerse, avanzar, observar y hacer fuego."],
    ["¿Cómo debe ser la observación para ser eficaz?", "Disimulada, completa, constante y limitada a una zona no muy extensa."],
    ["¿Qué margen superior deja el escalón de disparo del pozo de tirador?", "Al menos 60 centímetros, para protegerse del paso de un carro de combate."]
  ],
  repaso: "Mañana dibuja el pozo y rotula sus partes. A los 3 días, enlaza con la clase de la escuadra. A los 7 días, test del bloque 2.1."
},

"cabo:2.2:3": {
  titulo: "Navegación: de punto a punto sin perderte",
  minutos: 8, peso: "Topografía: 3 de 50 en el reparto I/25 registrado en MICABO",
  gancho: "Navegar no es caminar con brújula: es saber dónde estás, a dónde vas y enlazar puntos identificables hasta llegar. El método cambia según veas o no el destino.",
  esquema: [
    "Navegar es orientarse para desplazarse de un punto a otro; hay que saber en qué punto nos encontramos y a dónde queremos dirigirnos.",
    "Medios: mapa, brújula, combinación de ambos y métodos expeditos de orientación.",
    "Con mapa: identificados partida y destino, estudio minucioso para elegir el itinerario más adecuado, basado en puntos identificables en el terreno enlazados entre sí.",
    "Con mapa y brújula, si el punto final es visible desde el inicial: introducir en la brújula el rumbo de la orientación medida y materializarlo sobre el terreno.",
    "Si el final no es visible: serie de puntos intermedios identificables, marcados en el mapa, unidos y numerados en orden creciente desde el inicial.",
    "De cada tramo se miden su orientación y su longitud, tomando como origen el punto inicial del tramo.",
    "Para medir la distancia recorrida: podómetro, paso talonado, velocidad de marcha u otro procedimiento de medición de distancias."
  ],
  literal: "«La navegación consiste en orientarse para poder desplazarse de un punto a otro del terreno.»",
  fuente: "Topografía · Navegación, temario oficial (teoría cabo:2.2, tema 3)",
  mnemotecnia: "Visible = directo; invisible = escalera. Si ves el destino, un solo rumbo; si no, subes peldaño a peldaño por puntos numerados, midiendo en cada tramo orientación y longitud: O-L, como «¡olé!» en cada peldaño.",
  trampa: "Confundir orientación con rumbo: en el mapa mides la orientación del tramo y en la brújula introduces el rumbo correspondiente para materializarlo en el terreno. Son dos pasos, no el mismo número copiado sin más.",
  preguntas: [
    ["¿Qué dos cosas debes saber para navegar de un punto a otro?", "En qué punto te encuentras y a dónde quieres dirigirte."],
    ["Si el punto final no es visible, ¿cómo se procede?", "Con puntos intermedios identificables, numerados en orden creciente, midiendo orientación y longitud de cada tramo."],
    ["¿Qué métodos sirven para medir la distancia recorrida?", "Podómetro, paso talonado, velocidad de marcha u otro procedimiento de medición."]
  ],
  repaso: "Mañana repite «visible directo, invisible escalera». A los 3 días, mezcla con Cartografía y Orientación. A los 7 días, test del bloque 2.2."
},

"cabo:2.3:1": {
  titulo: "Normas generales de manejo de armas: la regla que salva vidas",
  minutos: 8, peso: "Armamento y tiro: 6 de 50 en el reparto I/25 registrado en MICABO",
  gancho: "Antes que el G-36, la USP o la MG-42 va esto: las normas que se aplican a cualquier arma. La primera se resume en una frase que no admite excepciones.",
  esquema: [
    "Manejar el arma en perfectas condiciones físicas y psicológicas: nada de alcohol, medicamentos o drogas.",
    "Antes del empleo, en fallos y averías y antes de la limpieza, comprobar: arma descargada, sistema de alimentación retirado, recámara libre y cañón sin cuerpo extraño.",
    "En entrega o recepción hay que conocer el estado de carga; el arma, con el seguro puesto y la boca del cañón hacia una dirección segura.",
    "Si no se conoce el estado de carga, el arma se trata como si estuviera cargada y lista para el disparo.",
    "Nunca apuntar a personas en manipulación o ejercicios, y no tocar el disparador hasta el momento de hacer fuego.",
    "Sin violencia en manipulación, despiece, limpieza y ensamblaje; solo cartuchos en perfecto estado, suministrados oficialmente y del calibre correspondiente.",
    "El arma solo se emplea con todos sus componentes perfectamente ensamblados y con la zona de seguridad libre delante de la boca del cañón; tras golpes fuertes o caídas, inspección por el fabricante o personal técnico experto."
  ],
  literal: "«Siempre que no se conozca el estado de carga del arma, ésta debe ser tratada como si estuviera cargada y lista para el disparo.»",
  fuente: "Normas generales en el uso y manejo de las armas, temario oficial (teoría cabo:2.3, tema 1)",
  mnemotecnia: "D-A-R-C: Descargada, Alimentación retirada, Recámara libre, Cañón libre. Cuatro comprobaciones antes de emplear, desatascar o limpiar. Y la frase madre: «si no lo sé, está cargada».",
  trampa: "«Como me la han entregado descargada, puedo apuntar a un compañero en broma.» Nunca: no se apunta a personas en manipulación ni ejercicios, y si desconoces el estado de carga se trata como cargada.",
  preguntas: [
    ["¿Qué cuatro comprobaciones se hacen antes del empleo, ante fallos y antes de limpiar?", "Arma descargada, alimentación retirada, recámara libre y cañón sin cuerpo extraño (D-A-R-C)."],
    ["¿Cómo se trata un arma cuyo estado de carga se desconoce?", "Como si estuviera cargada y lista para el disparo."],
    ["¿Qué se hace tras un golpe fuerte o una caída del arma?", "Inspección por el fabricante o por personal técnico experto en armas de fuego."]
  ],
  repaso: "Mañana repite D-A-R-C y la frase madre. A los 3 días, enlaza con G-36, USP y MG-42. A los 7 días, test del bloque 2.3."
},

"cabo:2.3:4": {
  titulo: "Ametralladora MG-42: la cadencia que manda",
  minutos: 10, peso: "Armamento y tiro: 6 de 50 en el reparto I/25 registrado en MICABO",
  gancho: "Es el arma colectiva de la escuadra: alta cadencia, agrupamiento estrecho y máxima eficacia en tiros de enfilada. Sus cifras son de las que caen tal cual.",
  esquema: [
    "MG 1A 3 (42/58): arma colectiva automática de 7,62 mm; se convierte en media al acoplarse sobre el trípode, que le da estabilidad y precisión.",
    "Mecanismo de cañón y cierre móviles, con cierre por acerrojamiento de rodillos de bloqueo.",
    "Alimentación horizontal, de izquierda a derecha, con cinta o tambor; cartuchos eslabonados y caja de munición de 250 cartuchos.",
    "Sin regulador de cadencia: ésta se determina cambiando el cierre; dispone de dos cierres de distinto peso.",
    "Datos técnicos: calibre 7,62x51 mm NATO, alcance máximo 4.000 m, cadencia teórica 1.300 dpm, velocidad inicial 820 m/s.",
    "Pesos y medidas: arma 11,5 kg, trípode 14 kg, longitud 1.250 mm; rayado de 4 estrías a dextrorsum.",
    "Puntería de alza y punto de mira: alza de corredera graduable en hectómetros hasta 1.200 m y punto de mira abatible."
  ],
  literal: "«La ametralladora MG 1A 3 (42/58) es un arma colectiva, automática de 7,62 milímetros de calibre.»",
  fuente: "Ametralladora MG-42, temario oficial (teoría cabo:2.3, tema 4)",
  mnemotecnia: "13-4-82: 1.300 disparos por minuto, 4.000 m de alcance máximo, 820 m/s de velocidad inicial. Y los pesos suben como la escalera: 11,5 el arma, 14 el trípode — el trípode pesa más que la ametralladora.",
  trampa: "«La cadencia se regula con un regulador.» No lo tiene: se determina mediante el cambio de cierre, con dos cierres de distinto peso. Y ojo: alcance máximo 4.000 m no es lo mismo que el alza graduable hasta 1.200 m.",
  preguntas: [
    ["¿Calibre, cadencia teórica y alcance máximo de la MG-42?", "7,62x51 mm NATO, 1.300 dpm y 4.000 m."],
    ["¿Cómo se varía la cadencia si no hay regulador?", "Cambiando el cierre: dispone de dos, de distinto peso."],
    ["¿Cuánto pesan el arma y el trípode?", "11,5 kg el arma y 14 kg el trípode."]
  ],
  repaso: "Mañana repite 13-4-82 y los pesos. A los 3 días, compárala con el G-36 y la USP en una tabla. A los 7 días, test del bloque 2.3."
},

/* ===== Lote 4 · 21-dic-2026 · Cabo 1º y Permanencia ===== */
"cabo1:1:1": {
  titulo: "Reales Ordenanzas para Cabo 1º: código de conducta y acción del mando",
  minutos: 11,
  peso: "Bloque de formación militar del temario de Cabo 1º",
  gancho: "Como cabo primero ya no solo cumples el código de conducta: lo haces cumplir en tu pelotón. Las Ordenanzas te dan el qué (arts. 1-6), el cómo ser (arts. 14-23) y el cómo mandar (arts. 53-62).",
  esquema: [
    "Art. 1 · Objeto: código de conducta de los militares; principios éticos y reglas de comportamiento según la Constitución.",
    "Art. 3 · Primer deber: disposición permanente para defender a España, incluso con la entrega de la vida.",
    "Art. 17 · Virtudes fundamentales: disciplina, valor, prontitud en la obediencia y exactitud en el servicio.",
    "Art. 20 · Disponibilidad permanente para el servicio, con máxima diligencia y puntualidad.",
    "Art. 44 · Disciplina: practicar, exigir y fortalecer; adhesión racional a sus reglas.",
    "Art. 53 · Estilo de mando: hacerse querer y respetar; firme, graciable en lo que pueda y comedido aun al amonestar.",
    "Art. 55 · La responsabilidad del mando no es renunciable ni compartida; nunca ordenar actos contrarios a las leyes o delito."
  ],
  literal: "«La responsabilidad en el ejercicio del mando militar no es renunciable ni puede ser compartida.»",
  fuente: "RD 96/2009 · Reales Ordenanzas, arts. 1, 3, 17, 20, 44, 53 y 55 (teoría oficial cabo:1.1, temas 1-4)",
  mnemotecnia: "H-D-V en el sable y P-E-F en la escalera: Honor-Disciplina-Valor te inspiran; Practicar-Exigir-Fortalecer es tu trabajo diario con los cabos y soldados. Y la frase del art. 55 como sello: «mi responsabilidad no se delega».",
  trampa: "Confundir objeto (art. 1, código de conducta) con primer deber (art. 3, defender a España) y creer que la responsabilidad del mando se comparte con el subordinado que ejecutó: el art. 55 dice que no.",
  preguntas: [
    ["¿Cuáles son las cuatro virtudes fundamentales del art. 17?", "Disciplina, valor, prontitud en la obediencia y exactitud en el servicio."],
    ["Tu cabo comete una falta ejecutando tu orden. ¿Compartes la responsabilidad del mando?", "No: art. 55, no es renunciable ni puede ser compartida."],
    ["¿Qué tres verbos definen tu deber con la disciplina según el art. 44?", "Practicar, exigir y fortalecer."]
  ],
  repaso: "Mañana: H-D-V, P-E-F y art. 55 sin mirar. A los 3 días mezcla con Régimen Disciplinario. A los 7, test del bloque de Ordenanzas."
},

"cabo1:1:2": {
  titulo: "Derechos y deberes del cabo primero (LO 9/2011)",
  minutos: 11,
  peso: "Bloque de formación militar del temario de Cabo 1º",
  gancho: "La LO 9/2011 es tu estatuto: derechos que puedes ejercer y deberes que te limitan. El cabo primero que la domina sabe dónde acaba su derecho y empieza su obligación, y puede orientar a su tropa sin meterla en un lío.",
  esquema: [
    "Art. 1 · Objeto: derechos fundamentales y libertades públicas con las peculiaridades del estatuto militar; crea el Observatorio de la vida militar.",
    "Art. 6 · 16 reglas de comportamiento; la primera: disposición permanente para defender a España incluso con la entrega de la vida.",
    "Art. 6, regla duodécima · Si la orden entraña delito, no hay obligación de obedecerla y se comunica al mando superior inmediato por el conducto más rápido y eficaz.",
    "Art. 7 · Neutralidad política y sindical: sin partidos ni sindicatos, sin huelga ni negociación colectiva.",
    "Art. 21 · Deber de reserva: discreción sobre datos no clasificados del servicio; nunca en beneficio propio o de terceros.",
    "Art. 22 · Disponibilidad permanente; las necesidades del servicio prevalecen sobre permisos y vacaciones, con limitaciones motivadas.",
    "Iniciativas y quejas (RD 176/2014): iniciativa = propuesta general para tu categoría ante el designado por el jefe de unidad; queja = tu caso, por conducto regular."
  ],
  literal: "«La disposición permanente para defender a España, incluso con la entrega de la vida cuando fuera necesario, constituye su primer y más fundamental deber»",
  fuente: "LO 9/2011, arts. 1, 6, 7, 21 y 22; RD 176/2014, arts. 6 y 11 (teoría oficial cabo:1.6, temas 1, 2 y 5)",
  mnemotecnia: "16 reglas, 1ª la vida por España, 12ª el freno al delito: «1 y 12, principio y límite». Y para tu tropa: «Idea para todos, queja para mí».",
  trampa: "Creer que ante una orden delictiva se obedece y luego se objeta: la regla duodécima dice que no hay obligación de obedecerla y se comunica al superior inmediato. No confundir con la objeción del art. 49 de las Ordenanzas.",
  preguntas: [
    ["¿Cuántas reglas de comportamiento recoge el art. 6 y cuál es la primera?", "16; la disposición permanente para defender a España incluso con la entrega de la vida."],
    ["Un soldado quiere proponer una mejora para toda la categoría de tropa. ¿Iniciativa o queja y ante quién?", "Iniciativa, ante el oficial, suboficial mayor o cabo mayor designado por el jefe de unidad."],
    ["¿Puedes afiliarte a un sindicato o ejercer la huelga?", "No: art. 7, neutralidad política y sindical, sin huelga ni negociación colectiva."]
  ],
  repaso: "Mañana: reglas 1 y 12 y la frase iniciativa/queja. A los 3 días, arts. 21-22. A los 7, test de LO 9/2011."
},

"cabo1:1:3": {
  titulo: "Régimen disciplinario para Cabo 1º (LO 8/2014): corregir y dar parte",
  minutos: 12,
  peso: "Bloque de formación militar del temario de Cabo 1º; tema de cifras",
  gancho: "El cabo primero corrige en el acto y da parte, pero no sanciona: la potestad sancionadora es de otros. Tu examen va de escaleras de días y de saber exactamente qué puedes y qué no puedes hacer ante una falta.",
  esquema: [
    "Art. 5 · Faltas: acciones y omisiones dolosas o imprudentes previstas en la ley; leves, graves y muy graves.",
    "Art. 11 · Leves: reprensión, privación de salida 1-8 días, sanción económica 1-7 días, arresto 1-14 días.",
    "Art. 11 · Graves: sanción económica 8-15 días, arresto 15-30 días, pérdida de destino, baja en el centro docente.",
    "Art. 11 · Muy graves: arresto 31-60 días, suspensión de empleo, separación del servicio, resolución de compromiso.",
    "Art. 12 · Reprensión por escrito para anotación en hoja de servicios; la advertencia verbal NO es sanción.",
    "Arts. 15-16 · Arresto leve en domicilio o lugar señalado, nunca celda; grave/muy grave, privación de libertad en establecimiento disciplinario."
  ],
  literal: "«Las faltas disciplinarias pueden ser leves, graves y muy graves. La comisión de faltas disciplinarias dará lugar a la imposición de las sanciones establecidas en esta ley.»",
  fuente: "LO 8/2014, arts. 5, 11, 12 y 15-16 (teoría oficial cabo:1.4, tema 1)",
  mnemotecnia: "Escalera del arresto 14-30-60 y económica 7-15: dos semanas, un mes, dos meses. Como cabo primero tu peldaño es otro: «corrijo en el acto, parte por escrito, sanción no es mía».",
  trampa: "«Arresto de fin de semana» no existe en esta ley: si aparece como opción, descártala. Y la privación de salida es solo para alumnos de centros docentes, no para tu tropa en la unidad.",
  preguntas: [
    ["Arresto por falta grave y por muy grave: ¿horquillas?", "Grave 15-30 días; muy grave 31-60 días (art. 11)."],
    ["¿La advertencia verbal que das a un soldado es una sanción?", "No: la reprensión del art. 12 es por escrito; la advertencia verbal no constituye sanción."],
    ["Sanción económica leve y grave: ¿máximos?", "Leve hasta 7 días (1-7); grave 8-15 días."]
  ],
  repaso: "Dibuja la escalera 14-30-60 hoy, mañana y a los 3 días. A los 7, intercala con Código Penal Militar."
},

"cabo1:1:4": {
  titulo: "Código Penal Militar para Cabo 1º (LO 14/2015): la frontera del delito",
  minutos: 9,
  peso: "Bloque de formación militar del temario de Cabo 1º",
  gancho: "Mismo hecho, dos leyes: si es falta, LO 8/2014; si es delito militar, LO 14/2015. El cabo primero que distingue la frontera sabe cuándo un parte disciplinario se queda corto.",
  esquema: [
    "Art. 1 · El CPM se aplica a las infracciones que constituyan delitos militares.",
    "Art. 1 · Las infracciones disciplinarias se rigen por su legislación específica (LO 8/2014), no por el CPM.",
    "Art. 1 · El Código Penal común es supletorio en lo no previsto; su Título Preliminar se aplica siempre.",
    "Art. 1 · Si el Código Penal prevé pena más grave para el hecho, se aplica este por la jurisdicción militar.",
    "Art. 2 · Son militares a efectos del CPM quienes posean esa condición al cometer el delito."
  ],
  literal: "«El Código Penal Militar será de aplicación a las infracciones que constituyan delitos militares. Las infracciones disciplinarias cometidas por los miembros de las Fuerzas Armadas y de la Guardia Civil se regirán por su legislación específica.»",
  fuente: "LO 14/2015, arts. 1 y 2 (teoría oficial cabo:1.4, tema 2)",
  mnemotecnia: "«A los 8 te arrestan, a los 14 te juzgan»: LO 8/2014 disciplina, LO 14/2015 delito. Número mayor, consecuencia mayor.",
  trampa: "«El CPM sanciona las faltas muy graves.» No: por grave que sea, si es infracción disciplinaria va por la LO 8/2014; el CPM solo entra con delito militar.",
  preguntas: [
    ["¿Qué ley regula las infracciones disciplinarias?", "Su legislación específica: la LO 8/2014."],
    ["¿Qué papel tiene el Código Penal común frente al CPM?", "Supletorio en lo no previsto; su Título Preliminar se aplica siempre."],
    ["Si el Código Penal prevé pena más grave, ¿qué se aplica y por quién?", "El Código Penal, por la jurisdicción militar (art. 1)."]
  ],
  repaso: "Mañana repite 8/14 con un ejemplo de cada ley. A los 3 días mezcla con la clase disciplinaria. A los 7, test conjunto."
},

"cabo1:1:5": {
  titulo: "Organización militar y situaciones administrativas para Cabo 1º",
  minutos: 11,
  peso: "Bloque de formación militar del temario de Cabo 1º",
  gancho: "Dos mapas en una clase: dónde encaja tu unidad en el Ejército de Tierra y en qué situación administrativa puede estar cada militar de tu pelotón. Ambos caen como enumeraciones cerradas.",
  esquema: [
    "Instrucción 14/2021 del JEME desarrolla la Orden DEF/708/2020 de organización básica del ET.",
    "Bajo el JEME, las unidades se encuadran en Cuartel General, Fuerza y Apoyo a la Fuerza (C-F-A).",
    "Fuerza: prepararse para operaciones; Cuartel General Terrestre de Alta Disponibilidad, Fuerza Terrestre y Mando de Canarias.",
    "Apoyo a la Fuerza: recursos humanos, materiales y financieros; Personal, Adiestramiento y Doctrina, Apoyo Logístico, Inspección General y Asuntos Económicos.",
    "Art. 107 Ley 39/2007 · Siete situaciones: servicio activo, servicios especiales, excedencia, suspensión de funciones, suspensión de empleo, reserva y servicio en la Administración civil.",
    "Reserva y servicio en la Administración civil: solo militares de carrera.",
    "Art. 110 · Excedencia con 5 modalidades: sector público, voluntaria por interés particular, por agrupación familiar, por cuidado de familiares y por violencia de género."
  ],
  literal: "«Bajo la autoridad del Jefe de Estado Mayor del Ejército de Tierra (JEME) y en función de su misión principal, las unidades del ET se encuadran en el Cuartel General, la Fuerza y el Apoyo a la Fuerza.»",
  fuente: "Instrucción 14/2021 del JEME; Ley 39/2007, arts. 107 y 110 (teoría oficial cabo:1.5, temas 1 y 2)",
  mnemotecnia: "C-F-A: Cabeza que manda, Fuerza que combate, Apoyo que sostiene. Situaciones A-E-E-F-E-R-C en orden del art. 107, y las dos últimas con candado: solo carrera.",
  trampa: "Meter la reserva como situación disponible para tropa: el art. 107 la reserva, junto al servicio en la Administración civil, a los militares de carrera.",
  preguntas: [
    ["¿En qué tres grandes bloques se encuadran las unidades del ET bajo el JEME?", "Cuartel General, Fuerza y Apoyo a la Fuerza."],
    ["Enumera las siete situaciones administrativas del art. 107.", "Servicio activo, servicios especiales, excedencia, suspensión de funciones, suspensión de empleo, reserva y servicio en la Administración civil."],
    ["¿Qué dos situaciones son solo para militares de carrera?", "Reserva y servicio en la Administración civil."]
  ],
  repaso: "Mañana: C-F-A y las siete situaciones en orden. A los 3 días, las 5 excedencias. A los 7, test de organización."
},

"cabo1:1:6": {
  titulo: "Seguridad y régimen interior para Cabo 1º: guardias y orden",
  minutos: 11,
  peso: "Bloque de formación militar del temario de Cabo 1º",
  gancho: "El cabo primero de cuartel es la continuidad del mando cuando la unidad duerme. Esta clase fija clases de guardia, composición de la de orden y tu sitio exacto en la cadena.",
  esquema: [
    "Art. 78 OM 50/2011 · Finalidad de las guardias: garantizar la seguridad, mantener la continuidad de la acción de mando o dar permanencia a ciertos servicios.",
    "Art. 79 · Por naturaleza: de seguridad, de orden, de los servicios y aeronáuticas. Por periodicidad: ordinarias o extraordinarias.",
    "Guardias de seguridad: servicio de armas para proteger instalaciones, personal, armamento, material y documentación.",
    "Guardias de orden: garantizan la continuidad de la acción de mando fuera del horario habitual de trabajo.",
    "Art. 91 · Composición de orden: Capitán de Cuartel, Oficial de Cuartel, Suboficial(es) de Cuartel y Tropa de Cuartel.",
    "Art. 95 · Tropa de Cuartel: 24 a 96 horas, turno independiente por empleo; cabo primero/cabo de Cuartel, soldados Cuarteleros o Imaginarias.",
    "Descanso tras guardia de presencia ininterrumpida de 24 horas: periodo no superior a una jornada laboral, si el servicio lo permite."
  ],
  literal: "«Las guardias tienen por finalidad garantizar la seguridad, mantener la continuidad de la acción de mando, o dar permanencia a ciertos servicios.»",
  fuente: "OM 50/2011, arts. 78, 79, 91 y 95 (teoría oficial cabo:1.3, tema 5; seguridad cabo:1.2)",
  mnemotecnia: "S-O-S-A para las clases (Seguridad, Orden, Servicios, Aeronáuticas) y cadena C-O-S-T de la guardia de orden: Capitán, Oficial, Suboficial, Tropa. Tú eres la T que manda sobre cabos y soldados.",
  trampa: "Confundir guardia de seguridad (armas y protección) con guardia de orden (continuidad del mando). Y ojo: la tropa de cuartel dura de 24 a 96 horas, no «un día» a secas.",
  preguntas: [
    ["¿Qué tres finalidades tienen las guardias según el art. 78?", "Garantizar la seguridad, mantener la continuidad de la acción de mando y dar permanencia a ciertos servicios."],
    ["¿Quiénes componen la guardia de orden completa?", "Capitán, Oficial y Suboficial(es) de Cuartel, y Tropa de Cuartel (art. 91)."],
    ["¿Cuánto dura el servicio de la Tropa de Cuartel?", "Entre 24 y 96 horas, por turno independiente para cada empleo (art. 95)."]
  ],
  repaso: "Mañana: S-O-S-A y C-O-S-T. A los 3 días, finalidad y descanso. A los 7, test de régimen interior."
},

"cabo1:1:7": {
  titulo: "Liderazgo del cabo primero: K-2 y mando orientado a la misión",
  minutos: 11,
  peso: "Bloque de formación militar del temario de Cabo 1º",
  gancho: "Tu empleo es el puente: mandas cabos y soldados y respondes ante suboficiales. El K-2 te da el mapa (4-8-3) y el MoM el estilo: confianza e iniciativa, no control al detalle.",
  esquema: [
    "K-2: 4 perspectivas según responsabilidad, 8 etapas y 3 dimensiones.",
    "3 dimensiones: aptitud (saber), actitud (querer) y ética (deber).",
    "Microliderazgo: nivel directo de mando, el tuyo con tu pelotón; se forma en los cursos de capacitación para cabos y cabos primeros.",
    "Horizonte 2035 y entorno VUCA: volátil, incierto, complejo y ambiguo; iniciativa con pérdidas de enlace intermitentes.",
    "MoM: filosofía de mando descentralizado sobre dos pilares, confianza y entendimiento mutuo.",
    "El líder diseña la misión; método y medios quedan al criterio subordinado: libertad de ejecución y rapidez de decisión.",
    "Evolución: remos (obediencia ciega), velas (gestión) y rafting (compromiso e iniciativa de todos)."
  ],
  literal: "«Tiene 4 perspectivas, dependiendo del grado de responsabilidad, 8 etapas para completar dicho modelo y 3 dimensiones que hay que dominar para ser un buen líder.»",
  fuente: "Modelo de liderazgo K-2 y MoM, temario oficial (teoría cabo:1.7, temas 1 y 2)",
  mnemotecnia: "4-8-3 como parte de novedades y A-A-E: Aptitud, Actitud, Ética. MoM en dos palabras: Confianza + Entendimiento; si controlas cada remo, no es rafting, es siglo XIX.",
  trampa: "Añadir «disciplina» como cuarta dimensión del K-2: son tres. Y confundir MoM con dejar hacer: hay propósito del jefe y límites; la libertad es de ejecución, no de misión.",
  preguntas: [
    ["¿Perspectivas, etapas y dimensiones del K-2?", "4 perspectivas, 8 etapas, 3 dimensiones: aptitud, actitud y ética."],
    ["¿Qué perspectiva corresponde al cabo primero con su pelotón?", "El microliderazgo, nivel directo de mando."],
    ["¿Cuáles son los dos pilares del MoM?", "Confianza y entendimiento mutuo."]
  ],
  repaso: "Mañana: 4-8-3, A-A-E y los dos pilares. A los 3 días, remos-velas-rafting con un ejemplo de tu unidad. A los 7, test de liderazgo."
},

"perm:2:1": {
  titulo: "Régimen del personal militar profesional (Ley 39/2007): las 7 situaciones",
  minutos: 11,
  peso: "Bloque jurídico-social del temario de Permanencia 2026",
  gancho: "Para un militar permanente, esta clase es su mapa administrativo: en qué situación estás en cada momento de tu carrera y qué dos situaciones están reservadas a los militares de carrera.",
  esquema: [
    "Art. 107 · 7 situaciones: servicio activo, servicios especiales, excedencia, suspensión de funciones, suspensión de empleo, reserva y servicio en la Administración civil.",
    "Art. 107 · Reserva y servicio en la Administración civil: solo militares de carrera.",
    "Art. 107 · En cualquier situación (salvo especificación) sigues sujeto a derechos/deberes y a las leyes penales y disciplinarias militares.",
    "Art. 108 · Servicio activo: ocupas cargo/destino, estás pendiente de asignación o eres alumno de la enseñanza en las FAS.",
    "Art. 110 · Excedencia, 5 modalidades: sector público, voluntaria por interés particular, por agrupación familiar, por cuidado de familiares y por violencia de género.",
    "Art. 111 · Suspensión de funciones: cautelar (procesamiento/medida cautelar penal o procedimiento por falta muy grave); máximo 6 meses o duración de la prisión preventiva.",
    "Art. 112 · Suspensión de empleo: por condena firme o sanción disciplinaria por falta muy grave; produce cese en el destino."
  ],
  literal: "«Los militares profesionales se hallarán en alguna de las siguientes situaciones administrativas: a) Servicio activo. b) Servicios especiales. c) Excedencia. d) Suspensión de funciones. e) Suspensión de empleo. f) Reserva. g) Servicio en la Administración civil.»",
  fuente: "Ley 39/2007, art. 107 (teoría oficial cabo:1.5, tema 2)",
  mnemotecnia: "A-E-E-F-E-R-C en orden de lista: Activo, Especiales, Excedencia, Funciones, Empleo, Reserva, Civil. Y el candado de carrera: las dos últimas, R y C, solo se abren con la llave de militar de carrera.",
  trampa: "Confundir suspensión de funciones (cautelar, art. 111, máximo 6 meses) con suspensión de empleo (art. 112, por condena firme o sanción muy grave, con cese en destino). Funciones = cautela; Empleo = firme.",
  preguntas: [
    ["¿Qué dos situaciones son solo para militares de carrera?", "Reserva y servicio en la Administración civil (art. 107)."],
    ["¿Cuántas modalidades de excedencia hay y cuáles?", "Cinco: sector público, voluntaria por interés particular, por agrupación familiar, por cuidado de familiares y por violencia de género (art. 110)."],
    ["Suspensión de funciones: ¿plazo máximo?", "Seis meses o la duración de la prisión preventiva (art. 111)."]
  ],
  repaso: "Mañana recita A-E-E-F-E-R-C y el candado R-C. A los 3 días distingue Funciones/Empleo sin mirar. A los 7 días, test del bloque jurídico-social."
},

"perm:2:2": {
  titulo: "Reales Ordenanzas (RD 96/2009): el código de conducta completo",
  minutos: 11,
  peso: "Bloque jurídico-social del temario de Permanencia 2026",
  gancho: "En Permanencia las Ordenanzas no son un tema más: son el código de conducta que define al militar profesional. Esta clase recorre sus cinco grandes bloques en una sola pasada.",
  esquema: [
    "Art. 1 · Objeto: código de conducta; principios éticos y reglas de comportamiento, inspirado en amor a España, honor, disciplina y valor.",
    "Art. 3 · Primer deber: disposición permanente para defender a España, incluso con la entrega de la vida.",
    "Del Militar (arts. 14-23) · Espíritu militar, virtudes (disciplina, valor, prontitud, exactitud), disponibilidad permanente y prestigio de las FAS.",
    "Disciplina (arts. 44-52) · Adhesión racional; practicar, exigir y fortalecer; objeción del art. 49 y personal de servicio del art. 50.",
    "Acción del Mando (arts. 53-62) · Liderazgo por ejemplo; responsabilidad no renunciable ni compartible; nunca ordenar actos contrarios a las leyes o delito.",
    "Operaciones (arts. 83-103) · Uso gradual y proporcionado de la fuerza; voluntad de vencer en combate; paz/ayuda humanitaria y apoyo a Fuerzas y Cuerpos de Seguridad."
  ],
  literal: "«Las Reales Ordenanzas para las Fuerzas Armadas, que constituyen el código de conducta de los militares, definen los principios éticos y las reglas de comportamiento de acuerdo con la Constitución y el resto del ordenamiento jurídico.»",
  fuente: "RD 96/2009, art. 1 (teoría oficial cabo:1.1, temas 1-5)",
  mnemotecnia: "Cinco bloques, cinco dedos de la mano que saluda: General, Militar, Disciplina, Mando, Operaciones (G-M-D-M-O). Y en la palma, H-D-V: Honor, Disciplina, Valor.",
  trampa: "«La responsabilidad del mando puede compartirse con el subordinado que ejecutó.» No: el art. 55 dice que no es renunciable ni puede ser compartida.",
  preguntas: [
    ["¿Qué constituyen las Reales Ordenanzas según el art. 1?", "El código de conducta de los militares."],
    ["¿Cuáles son las virtudes del art. 17?", "Disciplina, valor, prontitud en la obediencia y exactitud en el servicio."],
    ["¿Cómo debe ser el uso legítimo de la fuerza (art. 84)?", "Gradual y proporcionado, según las reglas de enfrentamiento de la operación."]
  ],
  repaso: "Mañana: G-M-D-M-O con un artículo de cada bloque. A los 3 días mezcla Disciplina y Mando. A los 7 días, test de Ordenanzas."
},

"perm:2:3": {
  titulo: "Derechos y deberes (LO 9/2011): tu estatuto profesional",
  minutos: 11,
  peso: "Bloque jurídico-social del temario de Permanencia 2026",
  gancho: "La LO 9/2011 es la ley de tu vida profesional permanente: derechos fundamentales con peculiaridades militares, derechos profesionales y el Observatorio que vela por ellos.",
  esquema: [
    "Art. 1 · Objeto: derechos fundamentales y libertades públicas con las peculiaridades del estatuto militar; incluye derechos/deberes profesionales y protección social; crea el Observatorio.",
    "Art. 4 · Igualdad: sin discriminación; igualdad real y efectiva entre hombre y mujer en acceso, servicio, formación y carrera.",
    "Art. 18 · Carrera militar: derecho a su desarrollo bajo igualdad, mérito y capacidad.",
    "Art. 21 · Deber de reserva: discreción sobre hechos/datos del servicio; prohibido difundirlos o usarlos en beneficio propio o de terceros.",
    "Art. 26 · Incompatibilidades: régimen general de la Ley 53/1984.",
    "Art. 29 · Asistencia jurídica: representación y defensa por el Abogado del Estado por el legítimo desempeño de funciones.",
    "Arts. 53-54 · Observatorio de la vida militar: órgano colegiado asesor y consultivo adscrito a las Cortes Generales; memoria anual ante las Comisiones de Defensa."
  ],
  literal: "«Esta ley orgánica regula el ejercicio por los miembros de las Fuerzas Armadas de los derechos fundamentales y libertades públicas establecidos en la Constitución, con las peculiaridades derivadas de su estatuto y condición de militar y de las exigencias de la seguridad y defensa nacional.»",
  fuente: "LO 9/2011, art. 1 (teoría oficial cabo:1.6, temas 1, 2 y 4)",
  mnemotecnia: "Escalera 18-21-26-29: Carrera, Reserva, Incompatibilidades, Asistencia. Y el telescopio del Observatorio apunta a las Cortes Generales, no al Ministerio: Defensa solo pone sede y apoyo.",
  trampa: "«El Observatorio depende del Ministerio de Defensa.» No: está adscrito a las Cortes Generales (art. 53); el Ministerio proporciona sede y apoyo administrativo.",
  preguntas: [
    ["¿Bajo qué principios se desarrolla la carrera militar (art. 18)?", "Igualdad, mérito y capacidad."],
    ["¿Qué ley regula tus incompatibilidades (art. 26)?", "La Ley 53/1984, régimen general del personal al servicio de las Administraciones Públicas."],
    ["¿A quién está adscrito el Observatorio de la vida militar?", "A las Cortes Generales (art. 53)."]
  ],
  repaso: "Mañana: escalera 18-21-26-29. A los 3 días, Observatorio completo (53-54). A los 7 días, test LO 9/2011 mezclado con Ordenanzas."
},

"perm:2:4": {
  titulo: "Régimen disciplinario (LO 8/2014): faltas y sanciones sin fallar un día",
  minutos: 12,
  peso: "Bloque jurídico-social del temario de Permanencia 2026",
  gancho: "Como permanente, el régimen disciplinario te acompaña toda la carrera. El examen pregunta la escalera de sanciones con días exactos: esta clase la fija de una vez.",
  esquema: [
    "Art. 1 · Objeto: garantizar las reglas de comportamiento, en particular disciplina, jerarquía y unidad.",
    "Art. 5 · Faltas: acciones u omisiones dolosas o imprudentes previstas en la ley; leves, graves y muy graves.",
    "Art. 11 · Leves: reprensión, privación de salida 1-8 días, sanción económica 1-7 días, arresto 1-14 días.",
    "Art. 11 · Graves: sanción económica 8-15 días, arresto 15-30 días, pérdida de destino, baja en el centro docente.",
    "Art. 11 · Muy graves: arresto 31-60 días, suspensión de empleo, separación del servicio, resolución de compromiso.",
    "Art. 12 · Reprensión por escrito con anotación en hoja de servicios; la advertencia verbal no es sanción.",
    "Arts. 15-16 · Arresto leve en domicilio o lugar señalado, nunca celda; grave/muy grave (15-60) en establecimiento disciplinario."
  ],
  literal: "«Son faltas disciplinarias las acciones y omisiones, dolosas o imprudentes, previstas en esta ley. Las faltas disciplinarias pueden ser leves, graves y muy graves.»",
  fuente: "LO 8/2014, art. 5 (teoría oficial cabo:1.4, tema 1)",
  mnemotecnia: "Escalera del arresto 14-30-60 y de la económica 7-15: leve hasta dos semanas, grave hasta un mes, muy grave hasta dos meses. Si un distractor dice «arresto de fin de semana», no es de esta ley.",
  trampa: "La privación de salida solo es para alumnos de centros docentes militares de formación (art. 13). Para un permanente en su unidad, esa sanción no encaja.",
  preguntas: [
    ["Arresto por falta muy grave: ¿horquilla?", "De 31 a 60 días (art. 11)."],
    ["¿La advertencia verbal es sanción disciplinaria?", "No: la reprensión es por escrito; la advertencia verbal no constituye sanción (art. 12)."],
    ["Sanción económica por falta grave: ¿días?", "De 8 a 15 días (art. 11)."]
  ],
  repaso: "Dibuja 14-30-60 y 7-15 hoy, mañana y a los 3 días. A los 7 días, test disciplinario mezclado con situaciones administrativas."
},

"perm:2:5": {
  titulo: "Iniciativas y quejas (RD 176/2014): la vía correcta para cada una",
  minutos: 9,
  peso: "Bloque jurídico-social del temario de Permanencia 2026",
  gancho: "Con años de servicio por delante, saber plantear una iniciativa o una queja por el cauce correcto es parte del oficio. La diferencia está en a quién afecta y por qué vía va.",
  esquema: [
    "Iniciativa (art. 6) · Propuesta que afecta con carácter general a los miembros de tu categoría (art. 28.2 LO 9/2011).",
    "Iniciativa · En tu unidad, ante el oficial, suboficial mayor o cabo mayor designado por el jefe de unidad.",
    "Queja (art. 11) · Por el conducto regular jerárquico, de buen modo, verbalmente o por escrito.",
    "Queja verbal no atendida en el momento: el superior la pone por escrito y la eleva al jefe de unidad, que acusa recibo y estudia.",
    "Resolución: si el jefe de unidad es competente, acuerdo motivado por escrito; si no, traslado dando conocimiento al interesado.",
    "Ambas por escrito: nombre, tarjeta de identidad militar, empleo, destino, propuesta o motivo, fecha y firma."
  ],
  literal: "«Los miembros de las Fuerzas Armadas podrán presentar sus quejas siguiendo el conducto regular en la estructura jerárquica de las Fuerzas Armadas y haciéndolo de buen modo, verbalmente o por escrito.»",
  fuente: "RD 176/2014, art. 11 (teoría oficial cabo:1.6, tema 5)",
  mnemotecnia: "Idea para todos, queja para mí: la Iniciativa afecta a tu categoría entera y va al designado; la Queja es tu caso y sube por el conducto regular.",
  trampa: "«La queja se presenta ante el cabo mayor designado.» No: ese es el cauce de la iniciativa. La queja sigue el conducto regular jerárquico.",
  preguntas: [
    ["Una propuesta que afecta a toda tu categoría, ¿iniciativa o queja?", "Iniciativa (art. 6)."],
    ["¿Ante quién se presenta la iniciativa en la unidad?", "Ante el oficial, suboficial mayor o cabo mayor designado por el jefe de unidad."],
    ["Si el jefe de unidad no es competente para resolver tu queja, ¿qué hace?", "La traslada por escrito a quien corresponda, dándote conocimiento del traslado (art. 11)."]
  ],
  repaso: "Mañana repite «Idea para todos, queja para mí» con los arts. 6 y 11. A los 3 días mezcla con derechos LO 9/2011. A los 7 días, test del bloque."
}

};
