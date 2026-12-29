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
  video: "https://youtu.be/mHIfIQV3jGU",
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
  video: "https://youtu.be/8JPhmaDTzHI",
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
  video: "https://youtu.be/sMkrib72EB0",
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
  video: "https://youtu.be/jaAb3iFfPEc",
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
  video: "https://youtu.be/WfbYle-6E4A",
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
  video: "https://youtu.be/QvXeHnI7ocI",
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
  video: "https://youtu.be/q4AlpZaKVvI",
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
  video: "https://youtu.be/PhtuDozXU_A",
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
  video: "https://youtu.be/oMQMhkIUvOM",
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
  video: "https://youtu.be/q_a3dYJwYy8",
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
  video: "https://youtu.be/fi7kENyEzLQ",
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
  video: "https://youtu.be/yjAa3VGBzhg",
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
  video: "https://youtu.be/H6wEkPKQo5k",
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
},
/* MICABO · Tutor lote 5 mitad A · preparación local 21-dic-2026
   Fragmento para insertar en window.CLASES_TUTOR (antes del cierre };).
   Literales contrastados en el texto consolidado BOE citado en cada fuente
   y en el comentario final. Sin publicar. */

"cabo1:2:8": {
  titulo: "Constitución Española: el mapa en una clase",
  minutos: 10, peso: "Bloque de formación sociocultural del temario de Cabo 1º",
  gancho: "La Constitución no se estudia artículo a artículo: se estudia como un mapa. Si sabes qué institución vive en cada título, la pregunta se responde sola.",
  esquema: [
    "Art. 1 · España: Estado social y democrático de Derecho; valores superiores: libertad, justicia, igualdad y pluralismo político.",
    "Art. 1.2-1.3 · Soberanía nacional en el pueblo español; forma política: Monarquía parlamentaria.",
    "Art. 2 · Unidad indisoluble de la Nación española + autonomía de nacionalidades y regiones + solidaridad entre todas ellas.",
    "Art. 14 · Igualdad ante la ley: sin discriminación por nacimiento, raza, sexo, religión, opinión u otra condición personal o social.",
    "Título II, art. 56 · El Rey es Jefe del Estado, símbolo de su unidad y permanencia; arbitra y modera las instituciones.",
    "Art. 66 · Cortes Generales = Congreso + Senado: potestad legislativa, aprueban Presupuestos y controlan al Gobierno.",
    "Art. 97 · El Gobierno dirige política interior y exterior, Administración civil y militar y defensa del Estado.",
    "Art. 117 · Poder Judicial: justicia que emana del pueblo, Jueces y Magistrados independientes e inamovibles."
  ],
  literal: "«La soberanía nacional reside en el pueblo español, del que emanan los poderes del Estado.»",
  fuente: "Constitución Española, art. 1.2 (texto consolidado BOE-A-1978-31229)",
  mnemotecnia: "L-J-I-P: Libertad, Justicia, Igualdad, Pluralismo, en ese orden, como las cuatro patas de una mesa: si el distractor cambia una pata (p. ej. «seguridad» por «justicia»), la mesa cojea y se descarta.",
  trampa: "Confundir quién manda en qué: el Rey es Jefe del Estado (art. 56) y tiene el mando supremo de las Fuerzas Armadas (art. 62.h), pero quien dirige la defensa del Estado es el Gobierno (art. 97).",
  preguntas: [
    ["¿Cuáles son los valores superiores del art. 1.1, en orden?", "Libertad, justicia, igualdad y pluralismo político (L-J-I-P)."],
    ["¿Dónde reside la soberanía nacional según el art. 1.2?", "En el pueblo español, del que emanan los poderes del Estado."],
    ["¿Qué tres funciones nombra el art. 66.2 para las Cortes Generales?", "Ejercer la potestad legislativa, aprobar los Presupuestos y controlar la acción del Gobierno."]
  ],
  repaso: "Mañana: L-J-I-P y arts. 1-2-14 sin mirar. A los 3 días: repite el mapa Rey-Cortes-Gobierno-Jueces. A los 7 días: test del tema."
},

"cabo1:2:9": {
  titulo: "Organización del Estado: tres pisos y quién vive en cada uno",
  minutos: 10, peso: "Bloque de formación sociocultural del temario de Cabo 1º",
  gancho: "Municipio, provincia, comunidad autónoma: tres pisos con autonomía. La trampa clásica es mezclar qué órgano gobierna cada piso.",
  esquema: [
    "Art. 137 · Organización territorial: municipios, provincias y Comunidades Autónomas; todas con autonomía para gestionar sus intereses.",
    "Art. 140 · Municipio: gobierno y administración por su Ayuntamiento (Alcalde y Concejales); concejales elegidos por sufragio universal, igual, libre, directo y secreto.",
    "Art. 141 · Provincia: entidad local con personalidad jurídica propia, agrupación de municipios; gobierno autónomo en Diputaciones u otras corporaciones representativas.",
    "Art. 141.4 · En los archipiélagos, las islas tienen administración propia: Cabildos o Consejos.",
    "Art. 147 · El Estatuto es la norma institucional básica de cada Comunidad Autónoma, parte del ordenamiento jurídico.",
    "Art. 103 · La Administración Pública sirve con objetividad los intereses generales: eficacia, jerarquía, descentralización, desconcentración y coordinación, con sometimiento pleno a la ley y al Derecho.",
    "Art. 138.2 · Las diferencias entre Estatutos no pueden implicar privilegios económicos o sociales."
  ],
  literal: "«El Estado se organiza territorialmente en municipios, en provincias y en las Comunidades Autónomas que se constituyan.»",
  fuente: "Constitución Española, art. 137 (texto consolidado BOE-A-1978-31229)",
  mnemotecnia: "M-P-C, de menor a mayor, como subir de escuadra a compañía: Municipio (Ayuntamiento), Provincia (Diputación), Comunidad (Estatuto). Y los cinco principios del 103: E-J-D-D-C, «El Jefe Decide, Desconcentra y Coordina».",
  trampa: "Decir que la provincia la gobierna el Ayuntamiento o que el municipio lo gobierna la Diputación: Ayuntamiento = municipio (art. 140); Diputación = provincia (art. 141.2).",
  preguntas: [
    ["¿En qué tres entidades se organiza territorialmente el Estado (art. 137)?", "Municipios, provincias y Comunidades Autónomas."],
    ["¿Quién gobierna el municipio y quién la provincia?", "El Ayuntamiento (Alcalde y Concejales, art. 140); la Diputación u otra corporación representativa (art. 141.2)."],
    ["¿Qué es el Estatuto de autonomía según el art. 147.1?", "La norma institucional básica de cada Comunidad Autónoma."]
  ],
  repaso: "Mañana: M-P-C con su órgano. A los 3 días: los cinco principios del art. 103. A los 7 días: mezcla con la clase de Constitución y haz el test."
},

"perm:1:1": {
  titulo: "Organización política y territorial: títulos III, IV, V, VI y VIII",
  minutos: 12, peso: "Bloque de organización del temario de Permanencia 2026",
  gancho: "Cinco títulos, cinco preguntas tipo: Cortes, Gobierno, relaciones entre ambos, Jueces y territorio. Esta clase fija el titular de cada título y su artículo ancla.",
  esquema: [
    "Título III, art. 66 · Cortes Generales: representan al pueblo español; Congreso + Senado; legislan, aprueban Presupuestos y controlan al Gobierno.",
    "Art. 68 · Congreso: mínimo 300 y máximo 400 Diputados, elegidos por cuatro años; circunscripción electoral: la provincia.",
    "Art. 69 · Senado: Cámara de representación territorial; cuatro Senadores por provincia; elegido por cuatro años.",
    "Título IV, arts. 97-98 · Gobierno: Presidente, Vicepresidentes en su caso, Ministros y demás miembros que establezca la ley; dirige la defensa del Estado.",
    "Art. 99 · Investidura: el Rey propone candidato tras consultar a los grupos; mayoría absoluta en primera votación, simple 48 horas después.",
    "Título V, arts. 108 y 113 · El Gobierno responde solidariamente ante el Congreso; moción de censura por mayoría absoluta, propuesta por al menos la décima parte de los Diputados e incluyendo candidato.",
    "Título VI, art. 117 · Poder Judicial independiente; la unidad jurisdiccional es la base de la organización de los Tribunales.",
    "Título VIII, art. 137 · Territorio: municipios, provincias y Comunidades Autónomas, con autonomía para sus intereses."
  ],
  literal: "«Las Cortes Generales ejercen la potestad legislativa del Estado, aprueban sus Presupuestos, controlan la acción del Gobierno y tienen las demás competencias que les atribuya la Constitución.»",
  fuente: "Constitución Española, art. 66.2 (texto consolidado BOE-A-1978-31229)",
  mnemotecnia: "3-4-5-6-8: «Cortes Gobiernan, se Controlan, Juzgan y se Reparten el territorio». Y el 300-400 del Congreso como una horquilla de tiro: ni un Diputado por debajo de 300 ni por encima de 400.",
  trampa: "La moción de censura no la aprueba el Senado ni basta mayoría simple: la adopta el Congreso por mayoría absoluta e incluye candidato a Presidente (art. 113). La cuestión de confianza, en cambio, se entiende otorgada con mayoría simple (art. 112).",
  preguntas: [
    ["¿Cuántos Diputados tiene el Congreso según el art. 68.1?", "Un mínimo de 300 y un máximo de 400."],
    ["¿Qué Cámara es la de representación territorial y cuántos Senadores se eligen por provincia?", "El Senado (art. 69.1); cuatro por provincia (art. 69.2)."],
    ["Moción de censura: ¿quién la adopta, con qué mayoría y qué debe incluir?", "El Congreso, por mayoría absoluta, e incluyendo un candidato a la Presidencia del Gobierno (art. 113)."]
  ],
  repaso: "Mañana: títulos 3-4-5-6-8 con su ancla. A los 3 días: investidura 99 frente a censura 113 y confianza 112. A los 7 días: test del bloque."
},

"perm:1:2": {
  titulo: "Defensa Nacional (LO 5/2005): quién decide, quién ejecuta, qué misiones",
  minutos: 12, peso: "Bloque de organización del temario de Permanencia 2026",
  gancho: "Esta ley es una cadena de mando escrita: Rey, Cortes, Gobierno, Presidente, Ministro. Si colocas cada eslabón en su artículo, las misiones del art. 15 salen solas.",
  esquema: [
    "Art. 1 · Objeto: regula la defensa nacional y establece las bases de la organización militar conforme a la Constitución.",
    "Art. 3 · Al Rey corresponde el mando supremo de las Fuerzas Armadas.",
    "Art. 4 · Cortes Generales: aprueban leyes de defensa y créditos, debaten la política de defensa y controlan al Gobierno; el Congreso autoriza previamente las misiones fuera del territorio nacional.",
    "Art. 5 · Gobierno: determina la política de defensa, asegura su ejecución, dirige la Administración militar y acuerda la participación en misiones fuera del territorio nacional.",
    "Art. 6 · Presidente del Gobierno: dirige la política de defensa, gestiona crisis, dirección estratégica en caso de uso de la fuerza y ordena las misiones.",
    "Art. 7 · Ministro de Defensa: desarrollo y ejecución de la política de defensa; dirige la actuación de las Fuerzas Armadas bajo la autoridad del Presidente.",
    "Art. 10 · Las Fuerzas Armadas son el elemento esencial de la defensa: Ejército de Tierra, Armada y Ejército del Aire como entidad única.",
    "Art. 15 · Misiones: garantizar soberanía e independencia, defender integridad territorial y ordenamiento constitucional; contribuir a seguridad y defensa de aliados, paz, estabilidad y ayuda humanitaria; preservar seguridad y bienestar en grave riesgo o catástrofe; evacuación de residentes españoles en el extranjero."
  ],
  literal: "«Esta Ley Orgánica regula la defensa nacional y establece las bases de la organización militar conforme a los principios establecidos en la Constitución.»",
  fuente: "Ley Orgánica 5/2005, de la Defensa Nacional, art. 1 (BOE-A-2005-18933)",
  mnemotecnia: "La cadena 3-4-5-6-7: Rey manda supremo, Cortes autorizan, Gobierno determina, Presidente dirige y ordena, Ministro ejecuta. Como una orden de operaciones: cada escalón hace una sola cosa y la hace en ese orden.",
  trampa: "El Congreso autoriza previamente las misiones fuera del territorio nacional (art. 4.2) y el Gobierno las acuerda (art. 5): si el distractor pone «el Gobierno autoriza y el Congreso acuerda», está invertido.",
  preguntas: [
    ["¿Qué regula la LO 5/2005 según su art. 1?", "La defensa nacional y las bases de la organización militar conforme a la Constitución."],
    ["¿Quién ordena las misiones de las Fuerzas Armadas y quién las acuerda si son fuera del territorio nacional?", "Las ordena el Presidente del Gobierno (art. 6.3.d); la participación fuera la acuerda el Gobierno (art. 5), con autorización previa del Congreso (art. 4.2)."],
    ["¿Cuál es la misión del art. 15.1?", "Garantizar la soberanía e independencia de España, defender su integridad territorial y el ordenamiento constitucional."]
  ],
  repaso: "Mañana: cadena 3-4-5-6-7 de memoria. A los 3 días: las cuatro misiones del art. 15. A los 7 días: test mezclado con organización política."
},

"perm:2:6": {
  titulo: "Igualdad (LO 3/2007): directa, indirecta y empleo público",
  minutos: 10, peso: "Bloque jurídico-social del temario de Permanencia 2026",
  gancho: "Dos definiciones gemelas que el examen permuta: discriminación directa e indirecta. Aprende la palabra que las separa y el resto del tema cuelga de ahí.",
  esquema: [
    "Art. 1 · Objeto: hacer efectivo el derecho de igualdad de trato y de oportunidades entre mujeres y hombres, eliminando la discriminación de la mujer en todos los ámbitos de la vida.",
    "Art. 3 · Principio de igualdad de trato: ausencia de toda discriminación, directa o indirecta, por razón de sexo; especialmente las derivadas de maternidad, obligaciones familiares y estado civil.",
    "Art. 6.1 · Discriminación directa: persona tratada, en atención a su sexo, de manera menos favorable que otra en situación comparable.",
    "Art. 6.2 · Discriminación indirecta: disposición, criterio o práctica aparentemente neutros que pone a personas de un sexo en desventaja particular, salvo justificación objetiva con finalidad legítima y medios necesarios y adecuados.",
    "Art. 6.3 · Toda orden de discriminar, directa o indirectamente, por razón de sexo es discriminatoria.",
    "Art. 8 · Todo trato desfavorable a las mujeres relacionado con embarazo o maternidad es discriminación directa.",
    "Art. 51 · Empleo público: remover obstáculos, facilitar conciliación, fomentar formación en igualdad, presencia equilibrada en órganos de selección y protección frente al acoso.",
    "Art. 65 · En las Fuerzas Armadas, las normas de personal procurarán la efectividad del principio de igualdad: acceso, formación, ascensos, destinos y situaciones administrativas."
  ],
  literal: "«El principio de igualdad de trato entre mujeres y hombres supone la ausencia de toda discriminación, directa o indirecta, por razón de sexo, y, especialmente, las derivadas de la maternidad, la asunción de obligaciones familiares y el estado civil.»",
  fuente: "Ley Orgánica 3/2007, para la igualdad efectiva de mujeres y hombres, art. 3 (texto consolidado BOE-A-2007-6115)",
  mnemotecnia: "Directa = «a ti, por tu sexo, peor que a otro igual»: trato menos favorable en situación comparable. Indirecta = «regla neutra, resultado torcido»: aparentemente neutra, desventaja particular. Si la norma parece neutra, es indirecta.",
  trampa: "La discriminación indirecta admite justificación objetiva (finalidad legítima y medios necesarios y adecuados, art. 6.2); la directa del art. 6.1 no lleva esa cláusula. Y el trato desfavorable por embarazo o maternidad es siempre directa (art. 8), nunca indirecta.",
  preguntas: [
    ["¿Qué tres derivaciones destaca el art. 3?", "Maternidad, asunción de obligaciones familiares y estado civil."],
    ["Una práctica aparentemente neutra pone a un sexo en desventaja particular. ¿Directa o indirecta?", "Indirecta (art. 6.2), salvo justificación objetiva con finalidad legítima y medios necesarios y adecuados."],
    ["¿En qué ámbitos cita el art. 65 la igualdad en las Fuerzas Armadas?", "Acceso, formación, ascensos, destinos y situaciones administrativas."]
  ],
  repaso: "Mañana: directa frente a indirecta con un ejemplo propio de cada una. A los 3 días: arts. 3, 6 y 8. A los 7 días: test del tema."
},

"perm:2:8": {
  titulo: "Procedimiento Administrativo Común (Ley 39/2015): plazos y recursos",
  minutos: 12, peso: "Bloque jurídico-social del temario de Permanencia 2026",
  gancho: "Aquí mandan los números: días hábiles, tres meses, un mes de alzada. Es el tema más «de calculadora» del bloque y el más rentable de memorizar.",
  esquema: [
    "Art. 1 · Objeto: requisitos de validez y eficacia de los actos administrativos y procedimiento común a todas las Administraciones, incluido el sancionador y el de responsabilidad patrimonial.",
    "Art. 4 · Interesados: quienes promueven el procedimiento, quienes tienen derechos afectados y quienes pueden resultar afectados y se personan antes de la resolución definitiva.",
    "Art. 21 · Obligación de resolver y notificar; plazo máximo el de la norma del procedimiento, sin exceder de seis meses salvo ley o Derecho de la UE; si la norma no fija plazo, tres meses.",
    "Art. 30.2 · Plazos por días: se entienden hábiles, excluyéndose sábados, domingos y festivos, salvo que la ley o el Derecho de la UE digan otro cómputo.",
    "Art. 30.3-30.5 · Se cuenta desde el día siguiente a la notificación o publicación; meses y años concluyen el mismo día del mes o año de vencimiento; si el último día es inhábil, se prorroga al primer día hábil siguiente.",
    "Art. 47 · Nulidad de pleno derecho: lesionar derechos susceptibles de amparo, órgano manifiestamente incompetente por materia o territorio, contenido imposible, infracción penal, prescindir total y absolutamente del procedimiento.",
    "Art. 48 · Anulabilidad: cualquier otra infracción del ordenamiento, incluida la desviación de poder; el defecto de forma solo anula si falta un requisito indispensable o hay indefensión.",
    "Arts. 121-124 · Alzada: ante el superior jerárquico, un mes para interponer y tres meses para resolver. Reposición potestativa: ante el mismo órgano, un mes y un mes."
  ],
  literal: "«cuando los plazos se señalen por días, se entiende que éstos son hábiles, excluyéndose del cómputo los sábados, los domingos y los declarados festivos.»",
  fuente: "Ley 39/2015, del Procedimiento Administrativo Común, art. 30.2 (texto consolidado BOE-A-2015-10565)",
  mnemotecnia: "«Sábado y domingo no cuentan, y el reloj arranca mañana»: días hábiles sin fin de semana y cómputo desde el día siguiente. Recursos: «Alzada sube y tarda tres; reposición se queda y tarda uno» (alzada al superior, resolución en 3 meses; reposición al mismo órgano, en 1 mes).",
  trampa: "El plazo por defecto para resolver no es seis meses: seis es el techo general y tres meses el plazo cuando la norma no fija ninguno (art. 21.2-21.3). Y la reposición es potestativa: puedes ir directo al contencioso-administrativo (art. 123.1).",
  preguntas: [
    ["Plazo señalado por días sin más: ¿hábiles o naturales y desde cuándo se cuenta?", "Hábiles, excluidos sábados, domingos y festivos (art. 30.2), desde el día siguiente a la notificación o publicación (art. 30.3)."],
    ["Si la norma del procedimiento no fija plazo máximo para resolver, ¿cuál es?", "Tres meses (art. 21.3); el techo general es seis meses salvo ley o Derecho de la UE (art. 21.2)."],
    ["Alzada frente a reposición: órgano y plazo de resolución.", "Alzada: superior jerárquico, tres meses (arts. 121-122). Reposición potestativa: mismo órgano, un mes (arts. 123-124)."]
  ],
  repaso: "Mañana: art. 30 y la frase del reloj. A los 3 días: nulidad 47 frente a anulabilidad 48. A los 7 días: alzada/reposición y test del tema."
},

/* Fuentes BOE consultadas el 21-dic-2026 (texto consolidado):
   - Constitución Española (BOE-A-1978-31229):
     https://www.boe.es/eli/es/c/1978/12/27/(1)
   - Ley Orgánica 5/2005, de la Defensa Nacional (BOE-A-2005-18933):
     https://www.boe.es/buscar/doc.php?id=BOE-A-2005-18933
   - Ley Orgánica 3/2007, de igualdad (BOE-A-2007-6115):
     https://www.boe.es/eli/es/lo/2007/03/22/3/con
   - Ley 39/2015, PAC (BOE-A-2015-10565):
     https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565&tn=1&p=20220330
   PENDIENTE: ninguno en estas 6 clases; no se han usado datos fuera de
   los artículos citados. La Ley 39/2015 consolidada consultada es la
   versión con modificación publicada el 30/03/2022; los artículos usados
   (1, 4, 21, 30, 47, 48, 121-124) no constan modificados en el análisis
   de referencias posteriores revisado. */
/* ============================================================
   MICABO · CLASES DEL TUTOR · Lote 5 mitad B (preparación local)
   Permanencia: bloque 1 temas 3-6, bloque 2 tema 7, bloque 3 tema 1.
   Fragmento listo para insertar en window.CLASES_TUTOR (claves
   "perm:<bloque>:<tema>"). SIN publicar: pendiente de lote y check.
   Regla de oro: la mnemotecnia es nuestra; cada dato es literal y
   verificable en la norma oficial consolidada del BOE citada en
   `fuente`. Donde la norma del temario está derogada, la clase lo
   dice, enseña la vigente y marca PENDIENTE confirmar qué texto
   exige la convocatoria 2026. Contraste: 21-dic-2026.
   ============================================================ */

"perm:1:3": {
  titulo: "Régimen Jurídico del Sector Público (Ley 40/2015): principios, competencia y ministerios",
  minutos: 11,
  peso: "Bloque de Organización del temario de Permanencia 2026",
  gancho: "Es la ley que ordena la casa por dentro: cómo se organiza la Administración, quién puede decidir qué y cómo se relacionan unas administraciones con otras. Si entiendes competencia, delegación y avocación, el tema se desinfla.",
  esquema: [
    "Art. 1 · Objeto: bases del régimen jurídico de las Administraciones, responsabilidad, potestad sancionadora y organización de la AGE y su sector público institucional.",
    "Art. 3.1 · Principios constitucionales: eficacia, jerarquía, descentralización, desconcentración y coordinación, con sometimiento pleno a la Constitución, la Ley y el Derecho.",
    "Art. 8.1 · La competencia es irrenunciable: la ejerce el órgano que la tiene atribuida como propia, salvo delegación o avocación.",
    "Art. 9 · Delegación: se delega el ejercicio, no la titularidad; en la AGE requiere aprobación previa del órgano ministerial del que dependa el delegante.",
    "Art. 55 · AGE: organización central (Ministerios y servicios comunes), territorial y en el exterior. Órganos superiores: Ministros y Secretarios de Estado; directivos: Subsecretarios/Secretarios generales, Secretarios generales técnicos/Directores generales y Subdirectores generales.",
    "Art. 58 · Todo Ministerio cuenta con una Subsecretaría y, dependiendo de ella, una Secretaría General Técnica; las Direcciones Generales gestionan áreas homogéneas y se organizan en Subdirecciones Generales.",
    "Art. 140 · Relaciones interadministrativas: lealtad institucional, adecuación al reparto competencial, colaboración, cooperación, coordinación, eficiencia y responsabilidad."
  ],
  literal: "«La competencia es irrenunciable y se ejercerá por los órganos administrativos que la tengan atribuida como propia, salvo los casos de delegación o avocación, cuando se efectúen en los términos previstos en ésta u otras leyes.»",
  fuente: "Ley 40/2015, de 1 de octubre, de Régimen Jurídico del Sector Público, arts. 1, 3, 8, 9, 55, 58 y 140 (BOE-A-2015-10566, texto consolidado)",
  mnemotecnia: "E-J-D-D-C para los cinco principios del art. 3: Eficacia, Jerarquía, Descentralización, Desconcentración, Coordinación. Y para la competencia: «la competencia no se renuncia, solo se presta» — delegar presta el ejercicio; la titularidad se queda en casa.",
  trampa: "Confundir descentralización (competencias a otra Administración) con desconcentración (a un órgano inferior de la misma Administración). Y creer que delegar transfiere la titularidad: solo se delega el ejercicio, y la avocación es el superior que recupera un asunto concreto.",
  preguntas: [
    ["¿Cuáles son los cinco principios del art. 3.1, en orden?", "Eficacia, jerarquía, descentralización, desconcentración y coordinación (E-J-D-D-C)."],
    ["¿Qué se delega según los arts. 8 y 9: la titularidad o el ejercicio?", "Solo el ejercicio; la titularidad de la competencia no cambia."],
    ["¿Qué órganos superiores y directivos hay en la organización central (art. 55)?", "Superiores: Ministros y Secretarios de Estado. Directivos: Subsecretarios y Secretarios generales; Secretarios generales técnicos y Directores generales; Subdirectores generales."]
  ],
  repaso: "Mañana recita E-J-D-D-C y «la competencia no se renuncia, solo se presta». A los 3 días distingue descentralizar/desconcentrar y delegación/avocación. A los 7 días, test del bloque de Organización."
},

"perm:1:4": {
  titulo: "Ministerio de Defensa: estructura vigente (el RD 998/2017 del temario está derogado)",
  minutos: 10,
  peso: "Bloque de Organización del temario de Permanencia 2026",
  gancho: "Ojo con este tema: el temario cita el RD 998/2017, pero esa norma ya no existe. Aquí aprendes la cadena de derogaciones y la estructura vigente, para que ningún distractor te pille con una norma muerta.",
  esquema: [
    "Vigencia · RD 998/2017 derogado con efectos de 25-nov-2018 por el RD 1399/2018; este, derogado por el RD 372/2020; y este, por el RD 205/2024, de 27 de febrero, hoy vigente (con modificaciones posteriores).",
    "Art. 1.1 RD 205/2024 · Al Ministerio de Defensa le corresponde la preparación, desarrollo y ejecución de la política de defensa del Gobierno y la gestión de la administración militar.",
    "Art. 1.3 · Se estructura en cuatro: Fuerzas Armadas, Secretaría de Estado de Defensa, Subsecretaría de Defensa y Secretaría General de Política de Defensa.",
    "Art. 1.4 · El Centro Nacional de Inteligencia está adscrito al Ministerio, con dependencia directa de su titular.",
    "Art. 2 · JEMAD con rango de secretario de estado; Jefes de Estado Mayor de Tierra, Armada y Aire y del Espacio con rango de subsecretario; la UME depende orgánicamente del titular del Ministerio.",
    "PENDIENTE: confirmar en la convocatoria 2026 si el tema se examina por la estructura vigente (RD 205/2024) o por el texto citado en el temario; hasta confirmarlo, estudia la vigente y reconoce la derogada."
  ],
  literal: "«El Ministerio de Defensa, bajo la dirección de la persona titular del Departamento, se estructura en: a) Las Fuerzas Armadas. b) La Secretaría de Estado de Defensa. c) La Subsecretaría de Defensa. d) La Secretaría General de Política de Defensa.»",
  fuente: "RD 205/2024, de 27 de febrero, art. 1 (BOE-A-2024-3791); derogación del RD 998/2017: BOE-A-2017-13645, nota de derogación por RD 1399/2018 (BOE-A-2018-16040)",
  mnemotecnia: "F-E-S-P, las cuatro patas de la mesa de Defensa: Fuerzas Armadas, Estado (Secretaría de Estado), Subsecretaría y Política de Defensa. Y la cadena de normas como relevos: 998 → 1399 → 372 → 205; cada relevo deroga al anterior.",
  trampa: "Responder con el RD 998/2017 como si siguiera vigente, o colocar el CNI dentro de una Secretaría: está adscrito al Ministerio con dependencia directa de su titular. Tampoco la UME depende del JEMAD orgánicamente: depende del titular del Ministerio.",
  preguntas: [
    ["¿Sigue vigente el RD 998/2017 que cita el temario?", "No: derogado en 2018 por el RD 1399/2018; la estructura vigente es la del RD 205/2024."],
    ["¿En qué cuatro órganos se estructura el Ministerio (art. 1.3 RD 205/2024)?", "Fuerzas Armadas, Secretaría de Estado de Defensa, Subsecretaría de Defensa y Secretaría General de Política de Defensa (F-E-S-P)."],
    ["¿De quién depende orgánicamente la UME?", "De la persona titular del Ministerio de Defensa (art. 2.6 RD 205/2024)."]
  ],
  repaso: "Mañana recita F-E-S-P y la cadena 998 → 1399 → 372 → 205. A los 3 días, rangos: JEMAD secretario de estado, JEME/AJEMA/JEMA subsecretario. A los 7 días, test del bloque."
},

"perm:1:5": {
  titulo: "Organización básica de las FAS: del RD 872/2014 derogado al RD 521/2020 vigente",
  minutos: 11,
  peso: "Bloque de Organización del temario de Permanencia 2026",
  gancho: "Mismo aviso que en el tema anterior: el RD 872/2014 y la Orden DEF/166/2015 del temario están derogados. La idea que sí perdura y cae en examen es la doble estructura: orgánica para preparar la Fuerza, operativa para emplearla.",
  esquema: [
    "Vigencia · RD 872/2014 derogado con efectos de 22-may-2020 por el RD 521/2020, de 19 de mayo, hoy vigente; Orden DEF/166/2015 derogada con efectos de 29-jul-2020 por la Orden DEF/710/2020.",
    "Estructura orgánica: bajo los Jefes de Estado Mayor de los Ejércitos y la Armada; su cometido es la preparación de la Fuerza (preámbulo RD 521/2020, conforme a la LO 5/2005).",
    "Estructura operativa: mando del JEMAD; encargada del empleo de la Fuerza y de la acción conjunta y combinada.",
    "Art. 6 RD 521/2020 · La estructura operativa se organiza en tres niveles: estratégico (JEMAD), operacional (Comandante del Mando de Operaciones y comandantes que determine el JEMAD) y táctico (comandantes de las organizaciones operativas que se generen).",
    "Art. 17 · Ejército de Tierra, Armada y Ejército del Aire componen la estructura orgánica y aportan las capacidades básicas a la operativa; sus órganos principales: Cuartel General, Fuerza y Apoyo a la Fuerza (arts. 18-20).",
    "PENDIENTE: confirmar en la convocatoria 2026 si se examina por el RD 521/2020 vigente o por las normas derogadas citadas en el temario."
  ],
  literal: "«La estructura operativa de las Fuerzas Armadas se organiza en una cadena de autoridades militares situadas en tres niveles: a) Nivel estratégico: el Jefe de Estado Mayor de la Defensa. b) Nivel operacional: el Comandante del Mando de Operaciones y los comandantes de aquellas organizaciones operativas que determine el Jefe de Estado Mayor de la Defensa para la ejecución de los planes de contingencia. c) Nivel táctico: los comandantes de las organizaciones operativas que se generen.»",
  fuente: "RD 521/2020, de 19 de mayo, arts. 6 y 17-20 y preámbulo (BOE-A-2020-5190); derogaciones: RD 872/2014 (BOE-A-2014-10520) y Orden DEF/166/2015 (BOE-A-2015-1232)",
  mnemotecnia: "«Orgánica prepara, operativa emplea»: los Ejércitos preparan la Fuerza en casa; el JEMAD la emplea fuera. Y los tres niveles como un embudo: Estratégico decide, Operacional coordina, Táctico ejecuta (E-O-T).",
  trampa: "Atribuir el empleo de la Fuerza a los Jefes de Estado Mayor de los Ejércitos: preparan, no emplean en operaciones conjuntas. Y citar el RD 872/2014 o la DEF/166/2015 como vigentes: murieron en 2020.",
  preguntas: [
    ["¿Qué normas sustituyeron al RD 872/2014 y a la Orden DEF/166/2015?", "El RD 521/2020 (organización básica de las FAS) y, para el EMAD, la Orden DEF/710/2020."],
    ["¿Quién manda la estructura operativa y quién prepara la Fuerza?", "El JEMAD manda la operativa (empleo); los Jefes de Estado Mayor de los Ejércitos y la Armada, la orgánica (preparación)."],
    ["¿Cuáles son los tres niveles de la estructura operativa (art. 6)?", "Estratégico (JEMAD), operacional (Mando de Operaciones y comandantes designados) y táctico (comandantes de las organizaciones operativas generadas)."]
  ],
  repaso: "Mañana: «orgánica prepara, operativa emplea» + E-O-T. A los 3 días repite las derogaciones de 2020 sin mirar. A los 7 días, test del bloque mezclado con el tema 4."
},

"perm:1:6": {
  titulo: "Desarrollo de la organización básica: EMAD y los tres Ejércitos (órdenes vigentes)",
  minutos: 11,
  peso: "Bloque de Organización del temario de Permanencia 2026",
  gancho: "El temario cita la Orden DEF/1887/2015 y una Instrucción del JEME: la primera está derogada y el desarrollo vigente cuelga del RD 521/2020. Aprende el mapa de órdenes que hoy desarrolla cada componente; es la pregunta natural de este tema.",
  esquema: [
    "Vigencia · Orden DEF/1887/2015 (EMAD) derogada con efectos de 29-jul-2020 por la Orden DEF/710/2020, que hoy desarrolla la organización básica del Estado Mayor de la Defensa.",
    "Art. 1 Orden DEF/710/2020 · El EMAD se estructura en: Cuartel General del EMAD, Mando de Operaciones, Centro de Inteligencia de las FAS (CIFAS), Mando Conjunto del Ciberespacio y Centro Superior de Estudios de la Defensa Nacional (CESEDEN).",
    "Desarrollo por componente (disposición final segunda RD 521/2020): Ejército de Tierra, Orden DEF/708/2020; Armada, Orden DEF/707/2020; Ejército del Aire, Orden DEF/709/2020, sustituida después por la DEF/264/2023 para el Ejército del Aire y del Espacio.",
    "Patrón común de cada Ejército (RD 521/2020, arts. 18-20): Cuartel General, Fuerza y Apoyo a la Fuerza.",
    "PENDIENTE: la Instrucción 7/2016 del JEME citada en el temario no se ha contrastado en BOE/BOD para esta clase; no afirmes su vigencia ni su contenido hasta verificarla, y confirma qué desarrollo exige la convocatoria 2026."
  ],
  literal: "«El Estado Mayor de la Defensa (EMAD) se estructura de la siguiente forma: a) El Cuartel General del Estado Mayor de la Defensa. b) El Mando de Operaciones. c) El Centro de Inteligencia de las Fuerzas Armadas. d) El Mando Conjunto del Ciberespacio. e) El Centro Superior de Estudios de la Defensa Nacional.»",
  fuente: "Orden DEF/710/2020, de 27 de julio, art. 1 de su anexo (BOE-A-2020-8638); desarrollo por Ejércitos: Órdenes DEF/707, 708 y 709/2020 y DEF/264/2023, según referencias del RD 521/2020 (BOE-A-2020-5190)",
  mnemotecnia: "EMAD en cinco dedos: Cuartel, Operaciones, Inteligencia, Ciberespacio, Estudios (C-O-I-C-E). Y las órdenes de 2020 en escalera: 707 Armada, 708 Tierra, 709 Aire, 710 EMAD; el número sube de la mar a la tierra, al aire y al mando conjunto.",
  trampa: "Citar la DEF/1887/2015 como vigente o meter el CESEDEN fuera del EMAD: forma parte de su estructura. Y confundir el Mando Conjunto del Ciberespacio (EMAD) con mandos de cada Ejército.",
  preguntas: [
    ["¿Qué orden desarrolla hoy la organización básica del EMAD?", "La Orden DEF/710/2020, que derogó la DEF/1887/2015 del temario."],
    ["¿Qué cinco órganos componen el EMAD (art. 1 DEF/710/2020)?", "Cuartel General, Mando de Operaciones, CIFAS, Mando Conjunto del Ciberespacio y CESEDEN (C-O-I-C-E)."],
    ["¿Qué orden desarrolla la organización básica del Ejército de Tierra?", "La Orden DEF/708/2020 (Armada: DEF/707/2020; Aire y del Espacio: DEF/264/2023)."]
  ],
  repaso: "Mañana recita C-O-I-C-E y la escalera 707-708-709-710. A los 3 días une este tema con el 5 (orgánica/operativa). A los 7 días, test del bloque de Organización completo."
},

"perm:2:7": {
  titulo: "Observatorio Militar para la Igualdad y prevención del acoso: órgano, protocolo y UPA",
  minutos: 11,
  peso: "Bloque jurídico-social del temario de Permanencia 2026",
  gancho: "Tres piezas que el examen mezcla a propósito: el Observatorio (promueve igualdad), el Protocolo de 2015 (tolerancia cero) y las UPA (protegen a la víctima fuera de la cadena de mando). Si sabes quién hace qué, el tema es tuyo.",
  esquema: [
    "Vigencia · La Orden Ministerial 51/2011 del temario fue derogada por la Orden DEF/111/2019, que hoy regula estructura y funcionamiento del Observatorio.",
    "Art. 1 DEF/111/2019 · El Observatorio es un órgano colegiado (art. 22.3 Ley 40/2015), integrado orgánicamente en la Subsecretaría de Defensa; su fin fundamental es promover la igualdad real y efectiva entre los miembros de las FAS.",
    "Art. 2 · Funciones: analizar y proponer mejoras sobre carrera militar, igualdad y conciliación; seguir datos y difundir información que favorezca la igualdad.",
    "Protocolo (Acuerdo de Consejo de Ministros de 20-nov-2015, Resolución 400/38199/2015): cultura de «tolerancia cero» frente al acoso sexual y por razón de sexo; el Observatorio coordina la información de atención y asesora, canalizándolo a través de la UPA.",
    "Art. 2 Orden DEF/482/2016 · La UPA es una unidad externa a la cadena orgánica de mando; su finalidad es prevenir y proteger ante conductas susceptibles de acoso sexual o por razón de sexo.",
    "Art. 5 DEF/482/2016 · Función principal de la UPA: asesoramiento y apoyo integral a la víctima, con labores de prevención, protección, control y seguimiento; es cauce voluntario de las denuncias."
  ],
  literal: "«La Unidad de Protección frente al Acoso es una unidad externa a la cadena orgánica de mando que tiene por finalidad prevenir y proteger ante cualquier conducta susceptible de ser acoso sexual o por razón de sexo en las Fuerzas Armadas y profesional cuando derive de los anteriores.»",
  fuente: "Orden DEF/482/2016, de 30 de marzo, arts. 2 y 5 (BOE-A-2016-3332); Orden DEF/111/2019, arts. 1-2 (BOE-A-2019-1785); Protocolo, Resolución 400/38199/2015 (BOE-A-2015-14265)",
  mnemotecnia: "«El Observatorio observa y propone; la UPA protege y acompaña». Y la UPA con tres escudos: Prevención, Protección, Seguimiento (P-P-S), siempre fuera de la cadena de mando.",
  trampa: "Decir que la UPA depende de la cadena orgánica de mando de la unidad: es externa a ella, precisamente para garantizar confidencialidad. Y citar la OM 51/2011 como vigente: la sustituyó la DEF/111/2019.",
  preguntas: [
    ["¿Dónde se integra orgánicamente el Observatorio y cuál es su fin?", "En la Subsecretaría de Defensa; promover la igualdad real y efectiva entre los miembros de las FAS (art. 1 DEF/111/2019)."],
    ["¿Qué es la UPA y de quién depende?", "Unidad externa a la cadena orgánica de mando que previene y protege frente al acoso sexual o por razón de sexo (art. 2 DEF/482/2016)."],
    ["¿Cuál es la función principal de la UPA?", "Asesoramiento y apoyo integral a la víctima: prevención, protección, control y seguimiento (art. 5 DEF/482/2016)."]
  ],
  repaso: "Mañana: «Observatorio propone, UPA protege» + P-P-S. A los 3 días repite vigencia (51/2011 → DEF/111/2019) y tolerancia cero. A los 7 días, test de Igualdad (temas 6 y 7 comparten banco)."
},

"perm:3:1": {
  titulo: "Seguridad Nacional (Ley 36/2015): concepto, principios, Sistema y Estrategia",
  minutos: 11,
  peso: "Bloque de Seguridad nacional, acción conjunta y organizaciones internacionales del temario de Permanencia 2026",
  gancho: "La definición del art. 3 es de las que se preguntan palabra por palabra. Alrededor de ella, tres anclas: los principios de la política, el Consejo como Comisión Delegada y la Estrategia que se revisa cada cinco años.",
  esquema: [
    "Art. 3 · Seguridad Nacional: acción del Estado para proteger libertad, derechos y bienestar de los ciudadanos, garantizar la defensa de España y sus principios y valores constitucionales y contribuir con socios y aliados a la seguridad internacional.",
    "Art. 4 · Política de Seguridad Nacional: liderazgo del Presidente del Gobierno; principios básicos de unidad de acción, anticipación, prevención, eficiencia, sostenibilidad en el uso de los recursos, capacidad de resistencia y recuperación, y coordinación y colaboración.",
    "Art. 4.3 · La Estrategia de Seguridad Nacional es el marco político estratégico de referencia: analiza el entorno, concreta riesgos y amenazas y define líneas de acción; se elabora a iniciativa del Presidente, la aprueba el Consejo de Ministros y se revisa cada cinco años o cuando lo aconsejen las circunstancias.",
    "Art. 5 · Cultura de Seguridad Nacional: el Gobierno promueve la implicación activa de la sociedad en su preservación y garantía.",
    "Art. 17 · El Consejo de Seguridad Nacional, como Comisión Delegada del Gobierno, asiste al Presidente en la dirección de la política y del Sistema de Seguridad Nacional.",
    "Art. 18 · El Sistema de Seguridad Nacional es el conjunto de órganos, organismos, recursos y procedimientos que permite a los órganos competentes ejercer sus funciones."
  ],
  literal: "«A los efectos de esta ley se entenderá por Seguridad Nacional la acción del Estado dirigida a proteger la libertad, los derechos y bienestar de los ciudadanos, a garantizar la defensa de España y sus principios y valores constitucionales, así como a contribuir junto a nuestros socios y aliados a la seguridad internacional en el cumplimiento de los compromisos asumidos.»",
  fuente: "Ley 36/2015, de 28 de septiembre, de Seguridad Nacional, arts. 3, 4, 5, 17 y 18 (BOE-A-2015-10389, texto consolidado)",
  mnemotecnia: "La definición en tres verbos: Proteger (ciudadanos), Garantizar (defensa y valores), Contribuir (con socios y aliados) — P-G-C, de dentro a fuera. Y la Estrategia con su reloj: iniciativa del Presidente, aprobación del Consejo de Ministros, revisión cada 5 años.",
  trampa: "Confundir Seguridad Nacional (acción del Estado, art. 3) con Defensa Nacional (LO 5/2005, tema 2 del bloque 1): la primera es más amplia e incluye bienestar, derechos y seguridad internacional. Y atribuir la aprobación de la Estrategia al Consejo de Seguridad Nacional: la aprueba el Consejo de Ministros.",
  preguntas: [
    ["Define Seguridad Nacional según el art. 3 (tres verbos).", "Acción del Estado dirigida a proteger la libertad, derechos y bienestar de los ciudadanos, garantizar la defensa de España y sus principios y valores constitucionales, y contribuir con socios y aliados a la seguridad internacional."],
    ["¿Cada cuánto se revisa la Estrategia de Seguridad Nacional y quién la aprueba?", "Cada cinco años o cuando lo aconsejen las circunstancias; la aprueba el Consejo de Ministros, a iniciativa del Presidente del Gobierno (art. 4.3)."],
    ["¿Qué es el Consejo de Seguridad Nacional (art. 17)?", "La Comisión Delegada del Gobierno para la Seguridad Nacional, que asiste al Presidente en la dirección de la política y del Sistema de Seguridad Nacional."]
  ],
  repaso: "Mañana recita P-G-C y la definición completa sin mirar. A los 3 días, principios del art. 4 y reloj de la Estrategia. A los 7 días, test del bloque 3 mezclado con Defensa Nacional."
},

/* ============================================================
   FUENTES (contraste 21-dic-2026, textos consolidados BOE)
   - Ley 40/2015: https://www.boe.es/eli/es/l/2015/10/01/40
   - RD 998/2017 (derogado): https://www.boe.es/eli/es/rd/2017/11/24/998/con
   - RD 205/2024 vigente: https://www.boe.es/eli/es/rd/2024/02/27/205
   - RD 872/2014 (derogado): https://www.boe.es/buscar/act.php?id=BOE-A-2014-10520
   - RD 521/2020 vigente: https://www.boe.es/eli/es/rd/2020/05/19/521/con
   - Orden DEF/166/2015 (derogada): https://www.boe.es/eli/es/o/2015/01/21/def166/con
   - Orden DEF/1887/2015 (derogada): https://www.boe.es/eli/es/o/2015/09/16/def1887/con
   - Orden DEF/710/2020 (EMAD): https://www.boe.es/eli/es/o/2020/07/27/def710/con
   - Orden DEF/708/2020 (ET): https://www.boe.es/eli/es/o/2020/07/27/def708
   - Orden DEF/111/2019 (Observatorio): https://www.boe.es/buscar/act.php?id=BOE-A-2019-1785&tn=6&p=20190209
   - Orden DEF/482/2016 (UPA): https://www.boe.es/eli/es/o/2016/03/30/def482
   - Protocolo acoso Res. 400/38199/2015: https://www.boe.es/eli/es/res/2015/12/21/40038199
   - Ley 36/2015: https://www.boe.es/eli/es/l/2015/09/28/36/con
   HUECOS PENDIENTES: qué texto exige la convocatoria 2026 en temas
   1:4, 1:5 y 1:6 (normas del temario derogadas); vigencia y
   contenido de la Instrucción 7/2016 del JEME sin contrastar.
   ============================================================ */
/* Tutor lote 6 mitad A · Cabo 1º geografía/historia/cultura · fragmento para CLASES_TUTOR
   Literales y datos verificados en fuente oficial (URLs al final). Sin publicar. */

"cabo1:3:11": {
  titulo: "Geografía física de España: relieve, ríos y vertientes",
  minutos: 12, peso: "Bloque de geografía e historia del temario de Cabo 1º",
  gancho: "El mapa físico se aprende como un parte de situación: una meseta en el centro, cordilleras alrededor y tres vertientes que deciden a qué mar va cada río.",
  esquema: [
    "Meseta Central: gran altiplanicie interior, dividida por el Sistema Central en submeseta norte y sur; dentro, Montes de Toledo.",
    "Rebordes de la Meseta: Macizo Galaico-Leonés, Cordillera Cantábrica, Sistema Ibérico y Sierra Morena.",
    "Sistemas exteriores: Pirineos (Aneto, 3.404 m), cordilleras Costero-Catalanas y Sistemas Béticos (Mulhacén, 3.479 m, techo peninsular).",
    "Techo de España: Teide, 3.715 m, en Canarias, relieve volcánico; en Baleares destaca la serra de Tramuntana (Puig Major, 1.436 m).",
    "Vertiente atlántica: Miño, Duero, Tajo, Guadiana y Guadalquivir. El Tajo, 847 km en la tabla del Atlas Nacional (tramo español).",
    "Vertiente mediterránea: Ebro (938 km, el más largo de la tabla), Júcar y Segura.",
    "Vertiente cantábrica: ríos cortos y caudalosos que bajan de la Cordillera Cantábrica al Cantábrico (p. ej. Nalón, Bidasoa).",
    "Climas en esquema: oceánico en el norte atlántico-cantábrico, mediterráneo en gran parte de la Península y Baleares, continentalizado en el interior meseteño y subtropical en Canarias."
  ],
  literal: "«el pico más alto de España es el Teide (3715 m), situado en Canarias»",
  fuente: "IGN · Atlas Nacional de España, Cartografía general y Aguas continentales (tabla de ríos principales, CEDEX 2016); AEMET para el esquema climático",
  mnemotecnia: "Techos 37-34-34: Teide 3.715, Mulhacén 3.479, Aneto 3.404. Y ríos atlánticos de norte a sur «Mi Duero Tiene Guantes Guapos»: Miño, Duero, Tajo, Guadiana, Guadalquivir. El Ebro es el rebelde: el más largo y va al Mediterráneo.",
  trampa: "Decir que el Mulhacén es el pico más alto de España: es el de la Península; el de España es el Teide. Y ojo con longitudes del Tajo: según se mida el curso total o el tramo español, la cifra cambia; en el Atlas Nacional figura 847 km.",
  preguntas: [
    ["¿Cuál es el pico más alto de España y cuánto mide?", "El Teide, 3.715 m, en Canarias (IGN)."],
    ["¿Qué sistema divide la Meseta en dos submesetas?", "El Sistema Central."],
    ["¿A qué vertiente va el Ebro y qué longitud le da el Atlas Nacional?", "Mediterránea; 938 km, el mayor de la tabla de ríos principales."]
  ],
  repaso: "Mañana: techos 37-34-34 y ríos atlánticos de memoria. A los 3 días: dibuja el mapa mudo con Meseta, rebordes y tres vertientes. A los 7: test de geografía."
},

"cabo1:3:12": {
  titulo: "Geografía política: comunidades, provincias y capitales",
  minutos: 12, peso: "Bloque de geografía e historia del temario de Cabo 1º",
  gancho: "17 comunidades, 2 ciudades autónomas y 50 provincias: tres cifras y un mapa. Las capitales que no coinciden con el nombre de la comunidad son las que caen.",
  esquema: [
    "España: 17 comunidades autónomas y 2 ciudades autónomas, Ceuta y Melilla (estatutos propios de 1995; no son provincias ni comunidades).",
    "50 provincias (relación oficial del INE, que además codifica Ceuta 51 y Melilla 52 a efectos estadísticos).",
    "Capitales «con truco»: Galicia–Santiago de Compostela, Extremadura–Mérida, La Rioja–Logroño, Asturias–Oviedo, Cantabria–Santander, Baleares–Palma, Navarra–Pamplona.",
    "Canarias: capitalidad compartida entre Las Palmas de Gran Canaria y Santa Cruz de Tenerife.",
    "Castilla y León y País Vasco: sin capital fijada como tal; sede de las instituciones en Valladolid y Vitoria-Gasteiz, respectivamente.",
    "Las demás, capital homónima o sede conocida: Andalucía–Sevilla, Aragón–Zaragoza, Castilla-La Mancha–Toledo, Cataluña–Barcelona, Comunitat Valenciana–València, Madrid–Madrid, Murcia–Murcia.",
    "Provincias por comunidad: Andalucía 8, Castilla y León 9, Castilla-La Mancha 5, Cataluña 4, Galicia 4, Aragón 3, Comunitat Valenciana 3, País Vasco 3, Canarias 2, Extremadura 2 y el resto uniprovinciales.",
    "Límites: Francia y Andorra al norte (Pirineos), Portugal al oeste, mar Cantábrico al norte, Atlántico al oeste y suroeste, Mediterráneo al este y sur; Ceuta y Melilla, en el norte de África."
  ],
  literal: "«El Estado se organiza territorialmente en municipios, en provincias y en las Comunidades Autónomas que se constituyan.»",
  fuente: "Constitución Española, art. 137 (BOE); INE, relación de comunidades, ciudades autónomas y provincias con sus códigos",
  mnemotecnia: "17-2-50: diecisiete comunidades, dos ciudades, cincuenta provincias. Capitales con truco en una frase: «Santiago reza, Mérida manda, Logroño brinda, Oviedo escucha, Santander navega y Palma flota». Canarias, dos capitales porque son dos provincias insulares: Las Palmas y Santa Cruz.",
  trampa: "Contar 52 provincias: son 50; Ceuta y Melilla llevan código 51 y 52 en el INE pero son ciudades autónomas. Y decir que la capital de Galicia es A Coruña (es Santiago) o la de Extremadura Badajoz (es Mérida).",
  preguntas: [
    ["¿Cuántas comunidades autónomas, ciudades autónomas y provincias hay?", "17 comunidades, 2 ciudades autónomas (Ceuta y Melilla) y 50 provincias."],
    ["¿Capitales de Galicia y Extremadura?", "Santiago de Compostela y Mérida."],
    ["¿Qué comunidad tiene capitalidad compartida y entre qué ciudades?", "Canarias: Las Palmas de Gran Canaria y Santa Cruz de Tenerife."]
  ],
  repaso: "Mañana: 17-2-50 y capitales con truco sin mirar. A los 3 días: mapa mudo de comunidades y provincias. A los 7: test de geografía mezclado con el tema 11."
},

"cabo1:3:13": {
  titulo: "Historia de España en una línea: de Hispania a 1978",
  minutos: 12, peso: "Bloque de geografía e historia del temario de Cabo 1º",
  gancho: "La historia de España cabe en siete anclas: 711, 1492, 1516, 1700, 1808, 1812 y 1978. Coloca cada hecho en su ancla y el test se ordena solo.",
  esquema: [
    "Hispania romana y reino hispanovisigodo (507-711), con capital en Toledo; en 589 Recaredo se convierte al catolicismo.",
    "711: los musulmanes derrotan a la monarquía hispano-visigoda y conquistan la Península; comienza al-Ándalus y, en el norte, los reinos cristianos.",
    "1492: fin del reino nazarí de Granada, expulsión de los judíos y llegada de Colón a América (12 de octubre) bajo los Reyes Católicos.",
    "1516-1700: Austrias, de Carlos I a Carlos II; monarquía hispánica de alcance europeo y americano.",
    "1700: llegada de los Borbones tras la Guerra de Sucesión; siglo XVIII de reformas y centralización.",
    "1808-1814: Guerra de la Independencia contra Napoleón; 2 de mayo de 1808, levantamiento de Madrid.",
    "19 de marzo de 1812: Constitución de Cádiz, «la Pepa», primera Constitución propiamente española; soberanía nacional y separación de poderes.",
    "Siglos XIX y XX: constituciones, Restauración, Segunda República, Guerra Civil (1936-1939), dictadura franquista y Transición; 6 de diciembre de 1978, referéndum de la Constitución vigente."
  ],
  literal: "«es la primera Constitución propiamente española»",
  fuente: "Congreso de los Diputados, Constitución de 1812; Ministerio de Cultura, Tesauros (Reino Hispanovisigodo 507-711); Real Academia de la Historia para 1492",
  mnemotecnia: "Anclas 7-14-15-17-18-19: 711 cae Toledo, 1492 triple (Granada, judíos, América), 1516 Austrias, 1700 Borbones, 1808 guerra y 1812 Pepa, 1978 Constitución. Frase: «Siete siglos de al-Ándalus, un año de tres golpes y dos constituciones que abren y cierran la democracia».",
  trampa: "Fechar la Constitución de Cádiz en 1810 (ese año se reúnen las Cortes; la Constitución es del 19 de marzo de 1812) y decir que 1492 es solo el Descubrimiento: en el examen suele venir el triple hecho.",
  preguntas: [
    ["¿Qué tres hechos coinciden en 1492?", "Fin del reino nazarí de Granada, expulsión de los judíos y llegada de Colón a América."],
    ["¿Cuándo se aprobó la Constitución de Cádiz y cómo se la conoce?", "El 19 de marzo de 1812; «la Pepa»."],
    ["¿Qué dinastías se suceden en 1516 y 1700?", "En 1516 comienzan los Austrias con Carlos I; en 1700 llegan los Borbones."]
  ],
  repaso: "Mañana: recita las anclas 711-1492-1516-1700-1808-1812-1978 con su hecho. A los 3 días: ordena diez hechos mezclados. A los 7: test de historia."
},

"cabo1:2:10": {
  titulo: "Cultura general: instituciones y conceptos básicos",
  minutos: 10, peso: "Bloque sociocultural del temario de Cabo 1º · PENDIENTE: alcance exacto del programa de cultura general, no consta en el temario; esta clase cubre instituciones y conceptos constitucionales básicos",
  gancho: "Cultura general en un examen de tropa suele ser España en preguntas cortas: qué es el Estado, quién hace qué y cuatro conceptos que no se pueden confundir.",
  esquema: [
    "Art. 1 CE: España es un Estado social y democrático de Derecho; valores superiores: libertad, justicia, igualdad y pluralismo político.",
    "Art. 1.2: la soberanía nacional reside en el pueblo español, del que emanan los poderes del Estado.",
    "Art. 1.3: la forma política del Estado español es la Monarquía parlamentaria; el Rey es Jefe del Estado (art. 56).",
    "Art. 2: indisoluble unidad de la Nación española, con derecho a la autonomía de nacionalidades y regiones y solidaridad entre ellas.",
    "Art. 3: el castellano es la lengua española oficial del Estado; las demás lenguas españolas son oficiales en sus comunidades según sus Estatutos.",
    "Art. 5: la capital del Estado es la villa de Madrid. Art. 12: los españoles son mayores de edad a los 18 años.",
    "Separación de poderes en esquema: Cortes Generales (legislativo), Gobierno (ejecutivo) y jueces y tribunales (judicial).",
    "Art. 8: las Fuerzas Armadas (Ejército de Tierra, Armada y Ejército del Aire) garantizan la soberanía e independencia de España y defienden su integridad territorial y el ordenamiento constitucional."
  ],
  literal: "«La forma política del Estado español es la Monarquía parlamentaria.»",
  fuente: "Constitución Española, arts. 1, 2, 3, 5, 8 y 12 (BOE)",
  mnemotecnia: "Art. 1 en tres pasos «qué-de quién-qué forma»: qué Estado (social y democrático de Derecho), de quién el poder (del pueblo), qué forma (Monarquía parlamentaria). Valores L-J-I-P: Libertad, Justicia, Igualdad, Pluralismo.",
  trampa: "Decir «forma de gobierno» o «república parlamentaria»: el art. 1.3 dice forma política y es Monarquía parlamentaria. Y confundir soberanía nacional (del pueblo, art. 1.2) con autonomía (de nacionalidades y regiones, art. 2).",
  preguntas: [
    ["¿Cuáles son los valores superiores del art. 1.1?", "Libertad, justicia, igualdad y pluralismo político (L-J-I-P)."],
    ["¿Dónde reside la soberanía nacional según el art. 1.2?", "En el pueblo español, del que emanan los poderes del Estado."],
    ["¿Cuál es la capital del Estado según el art. 5?", "La villa de Madrid."]
  ],
  repaso: "Mañana: art. 1 en tres pasos y L-J-I-P. A los 3 días: mezcla con Constitución y organización del Estado. A los 7: test sociocultural."
},

/* Fuentes abiertas y verificadas (2026-12-22):
   - IGN Atlas Nacional, Aguas continentales y marinas (tabla ríos CEDEX 2016):
     https://atlasnacional.ign.es/wane/Aguas_continentales_y_marinas
   - IGN Atlas Nacional, Cartografía general de España (Teide 3715, Mulhacén 3479, Aneto 3404):
     https://atlasnacional.ign.es/wane/Cartograf%C3%ADa_general_de_Espa%C3%B1a
   - INE, comunidades/ciudades autónomas y provincias con códigos:
     https://www.ine.es/daco/daco42/codmun/cod_ccaa_provincia.htm
   - Constitución Española (BOE): https://www.boe.es/eli/es/c/1978/12/27/(1)
   - Congreso, Constitución de 1812: https://constitucion.congreso.es/w/constituci%C3%B3n-de-1812
   - Ministerio de Cultura, Tesauros, Reino Hispanovisigodo (507-711):
     https://tesauros.cultura.gob.es/tesauros/contextosculturales/1039796.html
   - RAH Historia Hispánica (Colón, 12-oct-1492): https://historia-hispanica.rah.es/biografias/14821
   Huecos PENDIENTE: alcance exacto de cultura general (2:10) no consta en el temario;
   capitales autonómicas contrastadas en tablas públicas concordantes, sin una única
   página oficial que las liste todas (sedes señaladas donde no hay capital fijada);
   longitudes fluviales según tabla Atlas/CEDEX (el Tajo varía según tramo medido).
*/
/* Tutor lote 6 mitad B · Inglés Cabo 1º (temas 14-16) · 22-dic-2026
   Fragmento listo para insertar antes del }; final de window.CLASES_TUTOR.
   Nivel elemental tipo A1-A2 de trabajo; nivel oficial del examen: PENDIENTE
   (no consta en el temario). Ejemplos originales; reglas según British
   Council LearnEnglish y Cambridge Grammar (URLs al final). */

"cabo1:4:14": {
  titulo: "Gramática inglesa: los tiempos que caen y sus trampas",
  minutos: 10, peso: "Bloque de inglés del temario de Cabo 1º (temas 14-16, banco compartido)",
  gancho: "El inglés de examen no pide literatura: pide reconocer la foto del verbo. Rutina, ahora, ayer o mañana: si sabes en qué foto estás, la opción correcta se delata sola.",
  esquema: [
    "To be: I am, he/she/it is, we/you/they are. To have: I/you/we/they have, he/she/it has.",
    "Present simple (rutina/hecho): verbo base; con he/she/it se añade -s/-es. Negativa y pregunta con do/does + verbo base: «She doesn't work on Sundays», «Does he speak English?».",
    "Present continuous (ahora): am/is/are + verbo-ing. «I am studying now». Ojo: verbos de estado (know, want, like) no van en -ing.",
    "Past simple (ayer, cerrado): regular -ed (worked); irregulares de memoria (go→went, see→saw, have→had). Negativa/pregunta con did + verbo base: «Did you go?», nunca «did you went».",
    "Futuro: will + verbo para decisión del momento y promesa («I will help you»); be going to + verbo para plan ya decidido («We are going to travel in June»).",
    "Comparativos: corto + -er than (taller than), largo more + adjetivo than (more interesting than); irregulares good→better, bad→worse.",
    "Modales can (poder/saber) y must (deber/obligación): van seguidos de verbo base sin to y sin -s: «She can swim», «You must wear the uniform».",
    "Preposiciones: tiempo at + hora (at 7), on + día/fecha (on Monday), in + mes/año/parte del día (in June, in the morning); lugar in (dentro), on (sobre), at (punto: at the barracks), next to, behind, between."
  ],
  literal: "«Remember that we add s or es for he, she and it.»",
  fuente: "British Council LearnEnglish, «Present simple» (regla literal citada); comparativos y demás reglas según British Council LearnEnglish y Cambridge Grammar, páginas citadas al final del fragmento",
  mnemotecnia: "La foto del verbo: RUTINA = simple (con su -s de tercera persona, «él lleva la s de soldado»); AHORA = -ing con am/is/are; AYER = -ed o irregular, y did se queda el pasado para que el verbo vuelva a base; MAÑANA = will si decides al momento, going to si el plan ya estaba en la orden del día. Y el triángulo de preposiciones: at = punto (hora, sitio concreto), on = superficie/día, in = caja (mes, ciudad, mañana).",
  trampa: "Tres clásicas del español: 1) olvidar la -s («She work» ✗ → «She works»); 2) doble pasado («Did you went?» ✗ → «Did you go?»); 3) «I am agree» y «I have 25 years» calcados del español: se dice «I agree» y «I am 25 years old». Y «people is» ✗: people es plural, «people are».",
  preguntas: [
    ["Completa: «She ___ (work) every day, but today she ___ (rest).»", "works (rutina, present simple con -s) / is resting (ahora, present continuous)."],
    ["¿Cuál es correcta: «Did you went yesterday?» o «Did you go yesterday?»? ¿Por qué?", "«Did you go yesterday?»: did ya lleva el pasado y el verbo va en forma base."],
    ["Traduce: «Puedo nadar, pero debo llevar el uniforme» y «Él es más alto que yo».", "«I can swim, but I must wear the uniform» / «He is taller than me». Modales + verbo base sin to; comparativo corto -er + than."]
  ],
  repaso: "Mañana: di en voz alta tu rutina (simple), lo que haces ahora (continuous) y lo de ayer (past). A los 3 días: mezcla con vocabulario del tema 15. A los 7 días: test de inglés del bloque."
},

"cabo1:4:15": {
  titulo: "Vocabulario: números, horas, familia y vida en la unidad",
  minutos: 9, peso: "Bloque de inglés del temario de Cabo 1º (temas 14-16, banco compartido)",
  gancho: "El vocabulario elemental es el que más rinde por minuto: números, horas y rutinas aparecen en casi cualquier texto corto. Y el militar elemental es tu ventaja: ya vives esas palabras en español.",
  esquema: [
    "Números: 1-12 de memoria; 13-19 acaban en -teen (thirteen, fifteen); decenas en -ty (twenty, thirty). Ojo oído: fifteen (15) frente a fifty (50), el acento manda.",
    "Ordinales para fechas: first (1st), second (2nd), third (3rd), fourth (4th)… Fecha: «on 5 May» / «May the fifth».",
    "Horas: «It's seven o'clock», «half past seven» (7:30), «quarter past/to» (y cuarto / menos cuarto). En la unidad, formato 24 h: «at nineteen hundred hours» para las 19:00 en contexto militar.",
    "Familia: parents (padres), mother/father, brother/sister, son/daughter, husband/wife, children (hijos, plural irregular).",
    "Profesiones con a/an: «She is a teacher», «He is an officer». Nunca sin artículo: «I am soldier» ✗ → «I am a soldier».",
    "Lugares: barracks (acuartelamiento), office, hospital, school, station, airport, city/town/village, street, bridge, river, mountain.",
    "Rutinas: get up, have breakfast, go to work, start/finish, have lunch, come home, go to bed; always/usually/often/sometimes/never antes del verbo.",
    "Militar elemental: soldier, corporal (cabo), sergeant (sargento), officer, unit, platoon (sección), squad (escuadra), uniform, weapon, guard duty (servicio de guardia), training (instrucción), order (orden), mission."
  ],
  literal: "«I am a soldier.»",
  fuente: "Frase modelo original con la regla de a/an + profesión (British Council LearnEnglish, nivel elemental); equivalencias de vocabulario de uso general A1-A2, nivel oficial del examen PENDIENTE",
  mnemotecnia: "Pares que se confunden, con imagen: fifteen = quinceañero (teen = adolescente, el 15 lleva -teen); fifty = cincuenta, redondo y acabado en -ty como las decenas. Y para la hora: past = «pasada» la hora (half past seven, siete y media ya pasadas), to = «hacia» la siguiente (quarter to eight, cuarto para las ocho).",
  trampa: "Falsos amigos de vocabulario básico: actually = en realidad (no actualmente: currently); sensible = sensato (sensible = sensitive); library = biblioteca (librería = bookshop); assist = ayudar (asistir a un acto = attend). Y «constipated» no es constipado: es estreñido; constipado se dice «I have a cold».",
  preguntas: [
    ["Di la hora: 7:30 y 7:45, de las dos maneras si puedes.", "«Half past seven» (7:30); «quarter to eight» (7:45)."],
    ["¿Cómo se dice «Soy cabo y trabajo en una unidad»?", "«I am a corporal and I work in a unit» (con a antes de la profesión)."],
    ["Escuchas «fifty» y «fifteen»: ¿cuál es 50 y cuál 15? ¿Y qué significa actually?", "fifty = 50 (decena en -ty); fifteen = 15 (-teen). Actually = en realidad, no actualmente."]
  ],
  repaso: "Mañana: números y horas en voz alta (15/fifty, half past, quarter to). A los 3 días: describe tu rutina y tu unidad en 6 frases. A los 7 días: test de inglés mezclado con gramática."
},

"cabo1:4:16": {
  titulo: "Comprensión escrita: leer como un reconocimiento",
  minutos: 8, peso: "Bloque de inglés del temario de Cabo 1º (temas 14-16, banco compartido)",
  gancho: "No necesitas entender cada palabra: necesitas encontrar la respuesta antes de que se acabe el tiempo. Leer un texto de examen es un reconocimiento: primero el terreno, luego el objetivo.",
  esquema: [
    "Skimming (vista general): título, primera y última frase de cada párrafo. En 30 segundos sabes de qué va y en qué tiempo está escrito.",
    "Scanning (búsqueda): lee primero las preguntas, subraya la palabra clave (nombre, fecha, número) y busca solo eso en el texto, sin leerlo entero.",
    "Preguntas wh-: who (quién), what (qué), where (dónde), when (cuándo), why (por qué), how many/much (cuántos/cuánto), what time (a qué hora). Cada una pide un dato distinto: no respondas el dónde con un cuándo.",
    "Identifica el tiempo verbal por las marcas: every day/always = present simple; now/at the moment = continuous; yesterday/last week/ago = past simple; tomorrow/next week = futuro will/going to.",
    "Vocabulario en contexto: palabra desconocida no es muro; deduce por la frase y sigue. Solo detente si la pregunta depende de ella.",
    "Falsos amigos en el texto: actually (en realidad), eventually (finalmente), sensible (sensato), library (biblioteca), assist (ayudar). Si una opción se apoya en el falso amigo, es el distractor.",
    "Negaciones y absolutos: not, never, always, only cambian el sentido entero. La opción que copia palabras del texto pero invierte el not es la trampa clásica."
  ],
  literal: "«What time does he have lunch?»",
  fuente: "British Council LearnEnglish, «Present simple» (pregunta modelo con wh- citada); estrategia skimming/scanning y falsos amigos de uso docente general, nivel oficial del examen PENDIENTE",
  mnemotecnia: "Reconocimiento en tres pasadas: 1) MAPA (skimming: título y bordes del texto), 2) OBJETIVO (preguntas primero, palabra clave subrayada), 3) DISPARO (scanning hasta el dato y verificación del tiempo verbal y del not). Y las wh- con su dato: who=persona, where=lugar, when=tiempo, why=motivo: «quién-dónde-cuándo-por qué» en ese orden, como un parte de novedades.",
  trampa: "La opción que repite las palabras exactas del texto suele ser la trampa: cambia un dato (fecha, nombre, negación) y parece correcta. La buena suele decir lo mismo con otras palabras. Y ojo con eventually: si el texto dice «eventually he arrived», llegó finalmente, no «eventualmente».",
  preguntas: [
    ["Texto: «Last Monday, Ana went to the library. She usually studies at home.» ¿Qué tiempo es went y qué significa library?", "Past simple (last Monday); library = biblioteca, no librería."],
    ["Pregunta: «How many soldiers are in the squad?» ¿Qué buscas en el texto: un lugar, un número o un motivo?", "Un número: how many pide cantidad; scanning directo a la cifra."],
    ["El texto dice «He doesn't work on Sundays» y una opción afirma «He works every day». ¿Vale?", "No: el not/doesn't invierte el sentido; la opción copia palabras pero contradice el texto."]
  ],
  repaso: "Mañana: coge un texto corto en inglés y haz mapa-objetivo-disparo cronometrado. A los 3 días: repite marcando tiempos verbales y falsos amigos. A los 7 días: test de inglés del bloque completo."
},

/* Fuentes consultadas (22-dic-2026):
   - British Council LearnEnglish, Present simple:
     https://learnenglish.britishcouncil.org/comment/184685
   - British Council LearnEnglish, Comparative adjectives:
     https://learnenglish.britishcouncil.org/comment/224009
   - Cambridge Grammar, Present:
     https://dictionary.cambridge.org/us/grammar/british-grammar/present
   - Cambridge Grammar, Past simple or present perfect:
     https://dictionary.cambridge.org/grammar/british-grammar/past-perfect
     (URL devuelta por el buscador para esa página)
   - Falsos amigos EN-ES (contraste actually/sensible/eventually/library/assist):
     https://www.aprendeasy.com/blog/en/false-friends-english-spanish-classic-mistakes/
   PENDIENTE: nivel oficial de inglés exigido en la convocatoria (no consta
   en temario-cabo1.js); clases redactadas en elemental tipo A1-A2. */
/* Tutor lote 6 mitad C · Permanencia bloque 3 temas 2-7 · 22-dic-2026
   Fragmento para insertar antes del }; final de window.CLASES_TUTOR.
   Literales de fuente oficial abierta citada en cada clase.
   PDC-01: texto doctrinal de uso oficial no público; clase de marco
   con lo publicado por EMAD/CESEDEN y PENDIENTE explícito. */

"perm:3:2": {
  titulo: "Doctrina para la acción conjunta (PDC-01)",
  minutos: 8, peso: "Bloque de seguridad nacional, acción conjunta y organizaciones internacionales del temario de Permanencia",
  gancho: "La PDC-01 es el manual de más alto nivel de cómo se emplean juntas las Fuerzas Armadas. Ojo: el temario la cita sin letra, pero la edición vigente es la (B); si estudias la antigua, estudias doctrina derogada.",
  esquema: [
    "Edición vigente: PDC-01 (B) «Doctrina para el empleo de las FAS», sancionada por el JEMAD (boletín CCDC del EMAD, agosto de 2024).",
    "Nivel: es la publicación doctrinal militar de más alto nivel; describe la forma de empleo de las FAS y las normas fundamentales bajo las que actúan.",
    "Revisión: actualiza la edición anterior alineándose con los cambios de la doctrina aliada, manteniendo las especificidades de nuestras FAS.",
    "Dominios de las operaciones (citados en publicaciones oficiales): terrestre, marítimo, aéreo, espacial, ciberespacial y cognitivo; no actúan aislados, las acciones en uno generan efectos en los demás.",
    "Unidad de esfuerzo: concurrencia a un mismo fin de cuantos elementos y escalones de mando intervienen; se logra mediante la acción conjunta e integrada.",
    "PENDIENTE: el texto completo de la PDC-01 (B) es de uso oficial y no consta público; el detalle por capítulos debe estudiarse del documento que facilite la convocatoria, no de resúmenes de terceros."
  ],
  literal: "«La PDC-01 (B) es la publicación doctrinal militar de más alto nivel, que describe la forma de empleo de las FAS y las normas fundamentales bajo las que estas actúan.»",
  fuente: "EMAD · Boletín Informativo CCDC n.º 27, agosto 2024 (emad.defensa.gob.es)",
  mnemotecnia: "PDC = «Primero Doctrina Conjunta»: antes que la doctrina de cada Ejército va la conjunta. Y la letra manda: (B) de «Buena, la vigente»; la (A) es «Antigua». Dominios en orden de la tierra al cerebro: Tierra-Mar-Aire-Espacio-Ciber-Cognitivo.",
  trampa: "Citar la PDC-01 a secas o la edición (A): la nota de actualización del temario de Permanencia de 2025 sustituyó la (A) por la (B). Si un distractor habla de «doctrina para la acción conjunta» como título vigente, es el título antiguo; el de la (B) es «Doctrina para el empleo de las FAS».",
  preguntas: [
    ["¿Cuál es la edición vigente de la PDC-01 y quién la sanciona?", "La PDC-01 (B), sancionada por el JEMAD."],
    ["¿Qué describe la PDC-01 (B) según el EMAD?", "La forma de empleo de las FAS y las normas fundamentales bajo las que actúan; es la publicación doctrinal militar de más alto nivel."],
    ["¿Cómo se logra la unidad de esfuerzo?", "Mediante la acción conjunta e integrada de todos los elementos y escalones de mando que intervienen en la operación."]
  ],
  repaso: "Mañana: (B) vigente + título exacto. A los 3 días: dominios en orden. A los 7 días: mezcla con Organización básica de las FAS y distingue doctrina (cómo se emplea) de organización (quién prepara y quién emplea)."
},

"perm:3:3": {
  titulo: "Organización de las Naciones Unidas (ONU)",
  minutos: 9, peso: "Bloque de seguridad nacional, acción conjunta y organizaciones internacionales del temario de Permanencia",
  gancho: "193 Estados, una Carta y un Consejo de 15 que puede autorizar la fuerza. España entró en 1955 y ha estado cinco veces en ese Consejo: son las tres cifras que el examen puede pedir.",
  esquema: [
    "Fundación: Carta de San Francisco, 1945; la ONU inicia sus labores en 1945 para mantener la paz y la seguridad internacionales.",
    "Miembros: 193 Estados (de los 51 reunidos en San Francisco a los 193 actuales).",
    "Art. 1 de la Carta, cuatro propósitos: paz y seguridad; relaciones de amistad e igualdad de derechos; cooperación internacional y derechos humanos; centro que armonice los esfuerzos.",
    "Asamblea General: máximo foro de deliberación mundial, reúne a todos los Estados Miembros.",
    "Consejo de Seguridad: 15 miembros (art. 23 de la Carta), responsable de la paz y la seguridad; puede autorizar el uso de la fuerza.",
    "España: ingresó el 14 de diciembre de 1955; miembro no permanente del Consejo en cinco bienios (1969-70, 1981-82, 1993-94, 2003-04 y 2015-16)."
  ],
  literal: "«Mantener la paz y la seguridad internacionales» es el primer propósito de la Carta, y el cuarto es «Servir de centro que armonice los esfuerzos de las naciones por alcanzar estos propósitos comunes.»",
  fuente: "Carta de las Naciones Unidas, art. 1 (un.org) · Exteriores, ingreso de España 14-dic-1955",
  mnemotecnia: "Escalera ONU: 45-55-93-15. 1945 nace, 1955 entra España, 193 miembros, 15 en el Consejo. Y los propósitos en P-A-C-C: Paz, Amistad, Cooperación, Centro armonizador.",
  trampa: "España no es miembro permanente del Consejo de Seguridad: ha sido miembro no permanente cinco veces, por bienios. Permanente solo hay cinco Estados según el art. 23 de la Carta, y España no está entre ellos.",
  preguntas: [
    ["¿Cuándo ingresó España en la ONU?", "El 14 de diciembre de 1955."],
    ["¿Cuántos miembros tiene el Consejo de Seguridad?", "Quince (art. 23 de la Carta)."],
    ["¿Cuántas veces ha sido España miembro no permanente del Consejo?", "Cinco bienios, el último 2015-2016."]
  ],
  repaso: "Mañana: escalera 45-55-93-15 sin mirar. A los 3 días: propósitos P-A-C-C. A los 7 días: contrasta ONU (universal, 193) con OTAN (alianza, 32) y OSCE (57 participantes)."
},

"perm:3:4": {
  titulo: "Organización del Tratado del Atlántico Norte (OTAN)",
  minutos: 9, peso: "Bloque de seguridad nacional, acción conjunta y organizaciones internacionales del temario de Permanencia",
  gancho: "Todo lo que la OTAN es cabe en un artículo: el 5. Un ataque contra uno es un ataque contra todos. España entró en 1982 y hoy son 32 aliados.",
  esquema: [
    "Finalidad: garantizar la libertad y la seguridad de sus países miembros por medios políticos y militares.",
    "Tratado fundacional: Tratado del Atlántico Norte, 1949 (12 aliados al inicio).",
    "Art. 5: defensa colectiva; un ataque armado contra una o más Partes en Europa o América del Norte se considera ataque contra todas.",
    "Art. 4 y consultas: estructura permanente para consultarse y cooperar en defensa y seguridad; decisiones por consenso de los aliados.",
    "Miembros hoy: 32 aliados; las incorporaciones más recientes, Finlandia (2023) y Suecia (2024).",
    "España: se incorporó en 1982; en 1996 las Cortes decidieron participar plenamente en la nueva estructura de mandos."
  ],
  literal: "«Las Partes acuerdan que un ataque armado contra una o más de ellas, que tenga lugar en Europa o en América del Norte, será considerado como un ataque dirigido contra todas ellas.»",
  fuente: "Tratado del Atlántico Norte, art. 5 (nato.int, texto oficial) · OTAN, «¿Qué es la OTAN?»",
  mnemotecnia: "OTAN en tres números: 49-82-32. 1949 nace, 1982 entra España, 32 aliados hoy. Y el artículo que la define es el 5, como los cinco dedos de una mano: si te tocan un dedo, responde la mano entera.",
  trampa: "El art. 5 no obliga a una respuesta militar automática e idéntica: cada Parte adopta «las medidas que juzgue necesarias, incluso el empleo de la fuerza armada». El distractor «respuesta automática» es falso; lo automático es considerarlo ataque contra todas.",
  preguntas: [
    ["¿En qué año se incorporó España a la OTAN?", "En 1982."],
    ["¿Cuántos aliados tiene hoy la OTAN?", "32 (Finlandia 2023 y Suecia 2024, los últimos)."],
    ["¿Qué establece el artículo 5?", "La defensa colectiva: un ataque armado contra una Parte en Europa o América del Norte se considera ataque contra todas."]
  ],
  repaso: "Mañana: 49-82-32 y art. 5 literal. A los 3 días: diferencia art. 4 (consultas) y art. 5 (defensa colectiva). A los 7 días: mezcla con UE y OSCE por número de miembros."
},

"perm:3:5": {
  titulo: "Organización para la Seguridad y la Cooperación en Europa (OSCE)",
  minutos: 8, peso: "Bloque de seguridad nacional, acción conjunta y organizaciones internacionales del temario de Permanencia",
  gancho: "La OSCE no tiene ejército ni artículo 5: su arma es sentar a 57 Estados en la misma mesa, de Vancouver a Vladivostok, y hablar de seguridad en tres dimensiones.",
  esquema: [
    "Origen: Conferencia sobre la Seguridad y la Cooperación en Europa (CSCE) en la distensión de los años setenta; base en el Acta Final de Helsinki de 1975.",
    "Miembros: 57 Estados participantes de América del Norte, Europa y Asia; es la mayor organización regional de seguridad del mundo. España está entre ellos.",
    "Socios: relación privilegiada con 11 Estados Socios para la Cooperación.",
    "Tres dimensiones de la seguridad: político-militar, económica y medioambiental, y humana (las tres «cestas» de Helsinki).",
    "Órgano de decisión: Consejo Permanente, con delegados de los 57 Estados participantes, que se reúne semanalmente en Viena.",
    "Presidencia rotatoria anual entre los Estados participantes; España la ejerció en 2007."
  ],
  literal: "«Con 57 Estados participantes en América del Norte, Europa y Asia, la OSCE es la mayor organización regional de seguridad del mundo.»",
  fuente: "OSCE, «Quiénes somos» y «Las dimensiones de la OSCE» (osce.org)",
  mnemotecnia: "OSCE = 57 y 3 cestas. Imagina tres cestas de la compra de Helsinki: 1) político-militar (armas y confianza), 2) económica y medioambiental, 3) humana (derechos). 57 Estados llenando las tres.",
  trampa: "En la OSCE no se habla de «Estados miembros» sino de «Estados participantes», y no es una alianza militar: no hay defensa colectiva tipo art. 5. Si el distractor la describe como alianza defensiva, descártalo.",
  preguntas: [
    ["¿Cuántos Estados participantes tiene la OSCE?", "57, de América del Norte, Europa y Asia."],
    ["¿Cuáles son las tres dimensiones de la seguridad de la OSCE?", "Político-militar, económica y medioambiental, y humana."],
    ["¿En qué documento de 1975 se basa la OSCE?", "En el Acta Final de Helsinki."]
  ],
  repaso: "Mañana: 57 + tres cestas. A los 3 días: participantes, no miembros. A los 7 días: tabla comparativa ONU 193 / OSCE 57 / OTAN 32 / UE 27."
},

"perm:3:6": {
  titulo: "Unión Europea (UE)",
  minutos: 9, peso: "Bloque de seguridad nacional, acción conjunta y organizaciones internacionales del temario de Permanencia",
  gancho: "La UE no es una alianza militar ni un Estado: son 27 países que legislan juntos y, en defensa, actúan con las fuerzas que aporta cada uno. España entró en 1986.",
  esquema: [
    "Miembros: 27 países. España es Estado miembro desde 1986 (entró con Portugal en las Comunidades Europeas el 1 de enero de 1986).",
    "Parlamento Europeo: elegido por los ciudadanos europeos; legisla junto al Consejo.",
    "Consejo de la UE: reúne a los ministros nacionales para adoptar legislación y coordinar políticas; su presidencia rota cada seis meses entre países.",
    "Comisión Europea: propone las leyes y vela por su aplicación.",
    "Consejo Europeo: jefes de Estado y de Gobierno; en política exterior es el máximo órgano decisorio y la mayoría de decisiones requieren consenso.",
    "Defensa (PCSD): la UE no tiene ejército permanente; recurre a las fuerzas que aportan los países y envía misiones de gestión de crisis, mantenimiento de la paz y ayuda humanitaria."
  ],
  literal: "«La UE no tiene un ejército permanente, por lo que recurre a las fuerzas que aportan los países de la UE.»",
  fuente: "Unión Europea, «España. País de la UE» y «Política exterior y seguridad» (european-union.europa.eu)",
  mnemotecnia: "UE en cadena: 86-27-6. España entra en el 86, hoy son 27, y la presidencia del Consejo rota cada 6 meses. Instituciones en orden de ley: Comisión propone, Parlamento y Consejo deciden, Consejo Europeo marca el rumbo.",
  trampa: "Confundir Consejo Europeo (jefes de Estado y de Gobierno) con Consejo de la UE (ministros). Son dos órganos distintos con nombres casi iguales: es la trampa clásica de este tema.",
  preguntas: [
    ["¿Desde cuándo es España miembro de la UE?", "Desde 1986 (1 de enero, junto a Portugal)."],
    ["¿Tiene la UE un ejército permanente?", "No: recurre a las fuerzas que aportan los países miembros."],
    ["¿Qué diferencia hay entre Consejo Europeo y Consejo de la UE?", "El Europeo reúne a jefes de Estado y de Gobierno; el de la UE, a los ministros nacionales."]
  ],
  repaso: "Mañana: 86-27-6 y los dos Consejos. A los 3 días: quién propone y quién decide las leyes. A los 7 días: PCSD frente a art. 5 OTAN: misiones de crisis sin ejército propio frente a defensa colectiva."
},

"perm:3:7": {
  titulo: "España y las misiones internacionales",
  minutos: 9, peso: "Bloque de seguridad nacional, acción conjunta y organizaciones internacionales del temario de Permanencia",
  gancho: "España despliega bajo tres banderas: ONU, OTAN y UE. La foto oficial de diciembre de 2025: 15 países y cerca de 4.000 militares, prorrogadas las misiones hasta fin de 2026.",
  esquema: [
    "Marco: las operaciones en el exterior se prorrogan por acuerdo del Consejo de Ministros; la prórroga de 23-dic-2025 cubre hasta el 31 de diciembre de 2026.",
    "Foto oficial (dic-2025): España presente en 15 países con cerca de 4.000 militares desplegados.",
    "ONU: la misión más numerosa bajo bandera de Naciones Unidas es Líbano, con cerca de 700 militares (dic-2025).",
    "OTAN: refuerzo del flanco este con efectivos terrestres en Letonia, Eslovaquia y Rumanía, operación Persistent Effort de policía aérea y Agrupaciones Navales Permanentes.",
    "UE: operación Atalanta contra la piratería en el Índico, donde España es clave y mantiene presencia desde 2008.",
    "Objetivos estratégicos (Defensa): estabilidad y seguridad en regiones conflictivas, lucha contra el terrorismo y otras amenazas, y disuasión y defensa del territorio aliado en el marco OTAN y UE.",
    "Trayectoria: desde 1989, más de 137.000 militares y fuerzas de seguridad españoles en más de cincuenta operaciones de paz (Exteriores, 2024)."
  ],
  literal: "«A día de hoy, España está presente en 15 países con cerca de 4.000 militares desplegados» y «bajo bandera de la ONU, la misión más numerosa sigue siendo la de Líbano, con cerca de 700 militares».",
  fuente: "Ministerio de Defensa, nota de 23-dic-2025 sobre prórroga de misiones hasta el 31-dic-2026 (defensa.gob.es)",
  mnemotecnia: "Tres banderas, tres misiones-foto: ONU = Líbano (700), OTAN = flanco este (Letonia-Eslovaquia-Rumanía), UE = Atalanta en el Índico. Y la cifra marco: 15 países, 4.000 militares.",
  trampa: "Las cifras de despliegue caducan: son foto de diciembre de 2025 con prórroga hasta fin de 2026. Si el examen pregunta «en curso», responde con la foto fechada, no con un número de memoria sin fecha.",
  preguntas: [
    ["¿Bajo qué tres marcos despliega España en misiones internacionales?", "ONU, OTAN y Unión Europea."],
    ["¿Cuál es la misión más numerosa bajo bandera ONU según Defensa (dic-2025)?", "Líbano, con cerca de 700 militares."],
    ["¿Qué operación de la UE combate la piratería en el Índico con participación española desde 2008?", "La operación Atalanta."]
  ],
  repaso: "Mañana: tres banderas con su misión-foto. A los 3 días: 15 países / 4.000 / prórroga 2026 con fecha. A los 7 días: mezcla con ONU, OTAN y UE y asigna cada misión a su organización sin mirar."
},

/* Fuentes abiertas consultadas (22-dic-2026):
   - EMAD, Boletín CCDC n.º 27 (ago-2024), PDC-01 (B):
     https://emad.defensa.gob.es/Galerias/CCDC/files/BOLETIN_27_AGOSTO_2024.pdf
   - Carta ONU art. 1: https://www.un.org/es/about-us/un-charter/chapter-1
   - Exteriores, ingreso España ONU 14-dic-1955:
     https://exteriores.gob.es/RepresentacionesPermanentes/onu/es/Representacion/Paginas/Historia-.aspx
   - Tratado Atlántico Norte art. 5:
     https://www.nato.int/en/about-us/official-texts-and-resources/official-texts/1949/04/04/the-north-atlantic-treaty?selectedLocale=es
   - OTAN qué es / 32 aliados: https://www.nato.int/es/what-is-nato.html
     https://www.nato.int/en/news-and-events/articles/news/2024/04/04/nato-marks-75th-anniversary-as-foreign-ministers-meet-in-brussels
   - OSCE quiénes somos / dimensiones: https://www.osce.org/es/sobre-nosotros
     https://www.osce.org/es/ambitos-de-trabajo
   - UE España / política exterior:
     https://european-union.europa.eu/principles-countries-history/eu-countries/spain_es
     https://european-union.europa.eu/priorities-and-actions/actions-topic/foreign-and-security-policy_es
   - Defensa, prórroga misiones 23-dic-2025:
     https://www.defensa.gob.es/gabinete/notasPrensa/2025/12/DGC-251223-prorroga-misiones-exterior.html
   PENDIENTE: texto íntegro PDC-01 (B) (uso oficial, no público);
   detalle de estructura militar OTAN y órganos UE más allá de lo
   citado; cifras de misiones actualizadas tras la prórroga 2026. */
/* Tutor lote 7-A · Repaso intensivo Cabo para YouTube · fragmento para CLASES_TUTOR
   Solo datos ya verificados en las 33 clases Cabo publicadas (lotes 1-3) y en
   galon/js/teoria-cabo.js. Reparto citado: examen I/25 registrado en MICABO
   (normativa 20, táctica 13, armamento/tiro 6, topografía 3, liderazgo 3,
   organización ET 2, sobre 50). Sin publicar; claves de repaso, no de tema. */

"cabo:repaso:1": {
  titulo: "Repaso intensivo 1 · Normativa que más cae: Ordenanzas, disciplina, CPM y derechos",
  minutos: 14,
  peso: "Normativa: 20 de 50 en el reparto I/25 registrado en MICABO; el bloque que decide el examen",
  gancho: "Cuarenta por ciento del examen es normativa. No la repases ley a ley: repasa las cifras y las fronteras entre normas, que es donde el examen pone las trampas.",
  esquema: [
    "Reales Ordenanzas (RD 96/2009): art. 1 código de conducta; art. 3 primer deber, defender a España incluso con la entrega de la vida; art. 44 disciplina que se practica, se exige y se fortalece; art. 49, si incumplir perjudica la misión, primero se cumple y luego se objeta.",
    "LO 9/2011: 16 reglas de comportamiento (art. 6); la duodécima dice que la orden que entraña delito no se obedece y se comunica al mando superior. Art. 7: prohibido fundar o afiliarse a partidos y sindicatos; sin huelga.",
    "LO 9/2011, derechos profesionales arts. 18-29: carrera 18, reserva 21, disponibilidad 22 (limitaciones motivadas), residencia 23, uniforme 24, incompatibilidades Ley 53/1984 en el 26, asistencia jurídica 29.",
    "LO 8/2014, faltas leves/graves/muy graves: arresto 1-14 / 15-30 / 31-60 días; sanción económica 1-7 leve y 8-15 grave; reprensión por escrito, la advertencia verbal no es sanción.",
    "LO 14/2015, Código Penal Militar: solo delitos militares. Las infracciones disciplinarias, aunque sean muy graves, van por la LO 8/2014; el Código Penal común es supletorio.",
    "Iniciativa frente a queja (RD 176/2014): iniciativa = propuesta general para tu categoría, ante el designado por el jefe de unidad; queja = tu caso, por conducto regular jerárquico."
  ],
  literal: "«Las faltas disciplinarias pueden ser leves, graves y muy graves. La comisión de faltas disciplinarias dará lugar a la imposición de las sanciones establecidas en esta ley.»",
  fuente: "LO 8/2014, arts. 5 y 11 (teoría oficial cabo:1.4, tema 1); repaso de las clases cabo:1.1:1, 1.1:3, 1.4:1, 1.4:2, 1.6:1, 1.6:2 y 1.6:5 ya publicadas",
  mnemotecnia: "Nueva, de repaso: «8 arresta, 14 juzga, 9 protege, 96 guía». LO 8/2014 disciplina, LO 14/2015 delito, LO 9/2011 derechos, RD 96/2009 Ordenanzas. Y la escalera que no puede fallar: arresto 14-30-60, económica 7-15. Si la opción mezcla leyes, la frontera manda: falta no es delito.",
  trampa: "Tres clásicas: «arresto de fin de semana» no existe en la LO 8/2014; la privación de salida es solo para alumnos de centros docentes; y la queja no va al cabo mayor designado (ese es el cauce de la iniciativa), va por conducto regular.",
  preguntas: [
    ["Arresto por falta muy grave, ¿horquilla?", "De 31 a 60 días (LO 8/2014, art. 11)."],
    ["Una falta disciplinaria muy grave, ¿la sanciona el Código Penal Militar?", "No: el CPM (LO 14/2015) es solo para delitos militares; la falta va por la LO 8/2014."],
    ["Orden que entraña un delito: ¿qué haces?", "No hay obligación de obedecerla y se comunica al mando superior inmediato por el conducto más rápido y eficaz (LO 9/2011, art. 6, regla duodécima)."]
  ],
  repaso: "Mañana: di en voz alta «8-14-9-96» y la escalera 14-30-60 sin mirar. A los 3 días: repite las tres preguntas. A los 7 días: haz un test solo de normativa en la web."
},
"cabo:repaso:2": {
  titulo: "Repaso intensivo 2 · Táctica y escuadra: tu unidad en el examen",
  minutos: 12,
  peso: "Táctica: 13 de 50 en el reparto I/25 registrado en MICABO; el bloque técnico mayor",
  gancho: "Trece preguntas de táctica y casi todas giran sobre lo mismo: la escuadra, el terreno y cómo te mueves con ella. Esto es el resumen de combate.",
  esquema: [
    "Escuadra: unidad elemental de la Infantería, elemento del pelotón de fusiles; un cabo y tres soldados. Mando por la voz, señales, gestos y la actitud del jefe.",
    "Misiones de la escuadra: asaltar, conquistar o defender un objetivo de pequeña entidad; puestos de observación y escucha; reconocer pequeños puntos; escoltas; conducción de prisioneros; patrullas.",
    "Jefe de escuadra: responsable de moral, disciplina e instrucción de su unidad y del estado del material; enlace constante con el jefe de pelotón; férrea disciplina de fuego en combate.",
    "Formaciones: hilera, uno detrás de otro y el cabo levanta un brazo (itinerarios estrechos, infiltración, escasa visibilidad); fila o guerrilla, uno al costado de otro (máxima potencia de fuego al frente, avance por saltos).",
    "Terreno: se usa para ocultarse, proteger, avanzar, observar y hacer fuego, y es siempre modificable en nuestro beneficio. Organización rápida con el útil de mango corto; completa si hay tiempo y medios.",
    "Todo trabajo en el terreno va disimulado y enmascarado antes, durante y después; conviene profundizar más que levantar parapetos. Observación: disimulada, completa, constante y limitada a una zona no muy extensa."
  ],
  literal: "«La escuadra es la unidad elemental de la Infantería. Uno de los elementos del pelotón de Fusiles. […] Está compuesta por un cabo y tres soldados.»",
  fuente: "Temario oficial, instrucción táctica escuadra/equipo (teoría cabo:2.1, tema 2); repaso de las clases cabo:2.1:1 y 2.1:2 ya publicadas",
  mnemotecnia: "Nueva, de repaso: «1+3 manda, Hilo pasa, Frente pega». Un cabo y tres soldados; Hilera-hilo para pasar por lo estrecho; Fila-frente para pegar con todo el fuego. Y el terreno con cinco manos O-P-A-O-F: Ocultar, Proteger, Avanzar, Observar, Fuego.",
  trampa: "«Un cabo y cuatro soldados» es el distractor eterno: son tres. Y la señal de hilera es levantar un brazo, no los dos. En terreno, la trampa es el parapeto alto con tierra movida: se profundiza y se enmascara, no se levanta un cartel.",
  preguntas: [
    ["¿Composición de la escuadra?", "Un cabo y tres soldados; es la unidad elemental de la Infantería."],
    ["Itinerario estrecho y escasa visibilidad: ¿formación y señal?", "Hilera; el cabo levanta un brazo."],
    ["¿Cómo debe ser la observación?", "Disimulada, completa, constante y limitada a una zona no muy extensa."]
  ],
  repaso: "Mañana: dibuja hilera y fila de memoria con su empleo. A los 3 días: recita O-P-A-O-F y las misiones de la escuadra. A los 7 días: test de táctica en la web."
},
"cabo:repaso:3": {
  titulo: "Repaso intensivo 3 · Armamento, tiro y topografía: las fichas y el mapa",
  minutos: 14,
  peso: "Armamento y tiro 6 de 50 y topografía 3 de 50 en el reparto I/25 registrado en MICABO",
  gancho: "Nueve preguntas de números cerrados: tres fichas de armas, la teoría del tiro y el mapa 1:50.000. Si las cifras están en su sitio, son nueve puntos casi regalados.",
  esquema: [
    "Seguridad primero: si no conoces el estado de carga, el arma está cargada. Comprobación D-A-R-C: descargada, alimentación retirada, recámara libre, cañón libre; nunca apuntar a personas en manipulación.",
    "HK G-36: 5,56x45, cargador de 30, cadencia aprox. 750 d.p.m., velocidad inicial aprox. 920 m/s, 3,4 kg sin cargador, visor 1,5x en el ET, se desmonta sin herramientas.",
    "HK USP: 9x19 Parabellum, cargador de 15, velocidad inicial 360 m/s, alcance eficaz 50 m, simple/doble acción con recorrido 6/12 mm; casi ambidiestra, la retenida no se intercambia.",
    "MG-42 (MG 1A 3): 7,62x51, arma colectiva que se hace media sobre trípode; cadencia teórica 1.300 dpm sin regulador (se cambia el cierre), alcance máximo 4.000 m, alza hasta 1.200 m, 11,5 kg el arma y 14 kg el trípode.",
    "Teoría del tiro: balística interior, exterior y de efectos. Línea de tiro = prolongación del eje del tubo; línea de mira = la de los elementos de puntería al punto visado; línea de situación une origen y objetivo.",
    "Topografía: mapa de operaciones 1:50.000, 1 cm = 500 m, equidistancia 20 m con directoras de 100 en 100. Rumbo se mide en el terreno con brújula (norte magnético); orientación en el plano (norte de la cuadrícula). Navegar: destino visible, rumbo directo; invisible, puntos intermedios numerados."
  ],
  literal: "«Siempre que no se conozca el estado de carga del arma, ésta debe ser tratada como si estuviera cargada y lista para el disparo.»",
  fuente: "Normas generales en el uso y manejo de las armas, temario oficial (teoría cabo:2.3, tema 1); repaso de las clases cabo:2.2:1-3 y 2.3:1-5 ya publicadas",
  mnemotecnia: "Nueva, de repaso: la tabla «30-15-cinta» para la alimentación (G-36 30, USP 15, MG cinta) y «920-360-820» para las velocidades en el mismo orden. Cadencias solo dos: 750 el fusil, 1.300 la ametralladora. Y el mapa en escalera: 50.000 → 500 → 20.",
  trampa: "Mezclar fichas: 920 m/s y 30 cartuchos son del G-36, no de la USP (360 y 15). La MG no tiene regulador de cadencia. En el mapa, 1 cm son 500 m, no 50; y la línea de mira no es la prolongación del tubo, esa es la de tiro.",
  preguntas: [
    ["G-36: cargador, cadencia y velocidad inicial.", "30 cartuchos, aprox. 750 d.p.m. y aprox. 920 m/s."],
    ["¿Cómo se determina la cadencia de la MG-42?", "Cambiando el cierre (dos cierres de distinto peso); no tiene regulador. Cadencia teórica 1.300 dpm."],
    ["En un 1:50.000, ¿cuánto es 1 cm y cuál es la equidistancia?", "500 m del terreno; equidistancia de 20 m, con curvas directoras de 100 en 100 m."]
  ],
  repaso: "Mañana: escribe las tres fichas de memoria en una hoja. A los 3 días: solo las cifras que fallaste. A los 7 días: test de armamento y topografía en la web."
},
"cabo:repaso:4": {
  titulo: "Repaso intensivo 4 · Liderazgo, organización y guardias: mandar como cabo",
  minutos: 12,
  peso: "Liderazgo 3 de 50 y organización ET 2 de 50 en el reparto I/25 registrado en MICABO, más guardias dentro de normativa",
  gancho: "Pocas preguntas, pero muy cerradas: dos modelos de liderazgo con números, la estructura del Ejército en tres piezas y las guardias que tú mismo vas a montar.",
  esquema: [
    "Acción del Mando (Ordenanzas): hacerse querer y respetar (art. 53); la responsabilidad no es renunciable ni puede ser compartida (art. 55); capacidad para decidir, condición esencial del mando (art. 60); firmeza sin cabezonería (art. 61).",
    "Liderazgo K-2: 4 perspectivas, 8 etapas, 3 dimensiones (aptitud, actitud y ética). El microliderazgo es el nivel directo: tu escuadra, formado en los cursos de capacitación para cabos y cabos primeros.",
    "Mando orientado a la misión (MoM): filosofía descentralizada sobre confianza y entendimiento mutuo; el jefe da la intención y el subordinado elige método y medios, con iniciativa disciplinada. Remos, velas, rafting.",
    "Organización del ET bajo el JEME: Cuartel General (con el EME: Planes, Operaciones, Logística), Fuerza (Alta Disponibilidad, Fuerza Terrestre, Mando de Canarias) y Apoyo a la Fuerza (Personal, Adiestramiento y Doctrina, Apoyo Logístico, Inspección General, Asuntos Económicos).",
    "Guardias por naturaleza: de seguridad, de orden, de los servicios y aeronáuticas; ordinarias o extraordinarias. Finalidad: seguridad, continuidad de la acción de mando o permanencia de servicios.",
    "Guardia de orden: Capitán de Cuartel por Base, Oficial por regimiento, Suboficial por batallón y Tropa de Cuartel de 24 a 96 horas (cabo de Cuartel, cuarteleros e imaginarias). Guardia de seguridad: dedicación exclusiva, como norma general no más de 24 horas, escalera jefe-auxiliar-cabo-tropa."
  ],
  literal: "«La responsabilidad en el ejercicio del mando militar no es renunciable ni puede ser compartida.»",
  fuente: "RD 96/2009 · Reales Ordenanzas, art. 55 (teoría oficial cabo:1.1, tema 4); repaso de las clases cabo:1.1:4, 1.2:2, 1.3:5, 1.5:1, 1.7:1 y 1.7:2 ya publicadas",
  mnemotecnia: "Nueva, de repaso: «4-8-3 manda, C-F-A sostiene, S-O-S-A guarda». K-2 son 4 perspectivas, 8 etapas, 3 dimensiones; el ET es Cabeza-Fuerza-Apoyo; las guardias son Seguridad, Orden, Servicios, Aeronáuticas. Tres siglas y el bloque entero queda atado.",
  trampa: "«Disciplina» no es cuarta dimensión del K-2: son aptitud, actitud y ética. El Mando de Apoyo Logístico no es Fuerza, es Apoyo a la Fuerza. Y la guardia de seguridad no dura siempre 24 horas: es el tope como norma general, la duración la fija el plan de seguridad.",
  preguntas: [
    ["K-2: ¿qué significan 4, 8 y 3?", "4 perspectivas, 8 etapas y 3 dimensiones: aptitud, actitud y ética."],
    ["¿En qué tres piezas se encuadra el ET bajo el JEME?", "Cuartel General, Fuerza y Apoyo a la Fuerza."],
    ["Tropa de Cuartel: ¿duración y quién la compone?", "Entre 24 y 96 horas; cabo primero/cabo de Cuartel y soldados cuarteleros o imaginarias."]
  ],
  repaso: "Mañana: recita 4-8-3, C-F-A y S-O-S-A sin mirar. A los 3 días: las tres preguntas. A los 7 días: cierra el ciclo con un simulacro completo en la web."
},
/* ============================================================
   MICABO · CLASES DEL TUTOR · LOTE 7-B · REPASO INTENSIVO CABO 1º
   (24-dic-2026) · Fragmento para insertar en CLASES_TUTOR.
   Solo datos ya verificados en las 16 clases cabo1 publicadas
   (lotes 4-6); literales citados de esas clases. Sin publicar.
   ============================================================ */
"cabo1:repaso:1": {
  titulo: "Repaso intensivo 1 · Normativa militar: Ordenanzas, derechos, disciplina y CPM",
  minutos: 12,
  peso: "Repaso del bloque de formación militar del temario de Cabo 1º (temas 1-4)",
  gancho: "Cuatro normas, cuatro preguntas que se repiten en examen: qué eres (Ordenanzas), qué puedes y debes (LO 9/2011), qué pasa si faltas (LO 8/2014) y cuándo hay delito (LO 14/2015). Si las colocas en ese orden, el bloque entero se ordena solo.",
  esquema: [
    "Ordenanzas (RD 96/2009): art. 1 objeto = código de conducta; art. 3 primer deber = defender a España incluso con la entrega de la vida.",
    "Art. 17: cuatro virtudes fundamentales — disciplina, valor, prontitud en la obediencia y exactitud en el servicio. Art. 44: practicar, exigir y fortalecer la disciplina.",
    "Art. 55: la responsabilidad del mando no es renunciable ni compartida; nunca ordenar actos contrarios a las leyes o delito.",
    "LO 9/2011: art. 6, 16 reglas de comportamiento; la 1ª, defender a España; la 12ª, si la orden entraña delito no hay obligación de obedecerla y se comunica al mando superior inmediato.",
    "LO 9/2011: art. 7 neutralidad política y sindical (sin partidos, sindicatos, huelga ni negociación colectiva); art. 21 deber de reserva; art. 22 disponibilidad permanente.",
    "LO 8/2014: faltas leves, graves y muy graves. Arresto: leve 1-14 días, grave 15-30, muy grave 31-60. Económica: leve 1-7, grave 8-15. La advertencia verbal no es sanción; la reprensión es por escrito (art. 12).",
    "LO 14/2015 (CPM): solo delitos militares; las infracciones disciplinarias van por su legislación específica (LO 8/2014). Código Penal común supletorio; si prevé pena más grave, se aplica él por la jurisdicción militar."
  ],
  literal: "«La responsabilidad en el ejercicio del mando militar no es renunciable ni puede ser compartida.»",
  fuente: "RD 96/2009, art. 55; LO 9/2011, arts. 6, 7, 21 y 22; LO 8/2014, arts. 5, 11 y 12; LO 14/2015, arts. 1 y 2 (clases cabo1:1:1 a 1:4 publicadas)",
  mnemotecnia: "La cadena 96-9-8-14: Ordenanzas te forman, la 9 te da derechos y deberes, la 8 te sanciona y la 14 te juzga — «a los 8 te arrestan, a los 14 te juzgan». Escalera del arresto 14-30-60 y económica 7-15. Y el par 1-12 de la LO 9/2011: la regla 1 es el principio (la vida por España) y la 12 es el límite (orden delictiva no se obedece).",
  trampa: "Tres clásicas: el «arresto de fin de semana» no existe en la LO 8/2014; la privación de salida es solo para alumnos de centros docentes; y una falta muy grave sigue siendo disciplinaria (LO 8/2014), no delito del CPM. Ante orden delictiva no se obedece y luego se objeta: la regla 12ª dice que no hay obligación de obedecerla.",
  preguntas: [
    ["Ordena las cuatro normas por su función: Ordenanzas, LO 9/2011, LO 8/2014 y LO 14/2015.", "Conducta (RD 96/2009), derechos y deberes (LO 9/2011), disciplina (LO 8/2014) y delito militar (LO 14/2015)."],
    ["Arresto y sanción económica: horquillas leve/grave/muy grave.", "Arresto 1-14 / 15-30 / 31-60 días; económica 1-7 leve y 8-15 grave (art. 11 LO 8/2014)."],
    ["Te ordenan algo que entraña delito. ¿Qué dice la regla duodécima del art. 6 LO 9/2011?", "No hay obligación de obedecerla y se comunica al mando superior inmediato por el conducto más rápido y eficaz."]
  ],
  repaso: "Mañana: cadena 96-9-8-14 y escalera 14-30-60 sin mirar. A los 3 días: test de normativa mezclando las cuatro normas. A los 7: repaso 2."
},
"cabo1:repaso:2": {
  titulo: "Repaso intensivo 2 · Organización, seguridad y liderazgo del cabo primero",
  minutos: 12,
  peso: "Repaso del bloque de formación militar del temario de Cabo 1º (temas 5-7)",
  gancho: "Dónde encajas (organización), qué guardas (seguridad y régimen interior) y cómo mandas (liderazgo). Es el repaso de tu día a día como cabo primero: unidad, guardia y pelotón.",
  esquema: [
    "Organización ET: bajo el JEME, Cuartel General, Fuerza y Apoyo a la Fuerza (Instrucción 14/2021 del JEME, desarrolla la Orden DEF/708/2020).",
    "Fuerza: prepararse para operaciones (Cuartel General Terrestre de Alta Disponibilidad, Fuerza Terrestre y Mando de Canarias). Apoyo a la Fuerza: personal, materiales y finanzas.",
    "Situaciones administrativas (art. 107 Ley 39/2007): siete — servicio activo, servicios especiales, excedencia, suspensión de funciones, suspensión de empleo, reserva y servicio en la Administración civil; las dos últimas, solo militares de carrera.",
    "Excedencia (art. 110): 5 modalidades — sector público, voluntaria por interés particular, agrupación familiar, cuidado de familiares y violencia de género.",
    "Guardias (OM 50/2011, art. 78): garantizar la seguridad, mantener la continuidad de la acción de mando o dar permanencia a ciertos servicios. Clases (art. 79): de seguridad, de orden, de los servicios y aeronáuticas; ordinarias o extraordinarias.",
    "Guardia de orden (art. 91): Capitán, Oficial y Suboficial(es) de Cuartel y Tropa de Cuartel; esta dura de 24 a 96 horas por turno independiente para cada empleo (art. 95).",
    "Liderazgo K-2: 4 perspectivas, 8 etapas y 3 dimensiones (aptitud, actitud y ética); tu nivel es el microliderazgo. MoM: mando descentralizado sobre confianza y entendimiento mutuo; libertad de ejecución, no de misión."
  ],
  literal: "«Las guardias tienen por finalidad garantizar la seguridad, mantener la continuidad de la acción de mando, o dar permanencia a ciertos servicios.»",
  fuente: "OM 50/2011, art. 78; Instrucción 14/2021 del JEME; Ley 39/2007, arts. 107 y 110; modelo K-2 y MoM (clases cabo1:1:5 a 1:7 publicadas)",
  mnemotecnia: "C-F-A: Cabeza que manda, Fuerza que combate, Apoyo que sostiene. Guardias S-O-S-A (Seguridad, Orden, Servicios, Aeronáuticas) y cadena C-O-S-T de la guardia de orden. K-2 en 4-8-3 y A-A-E (Aptitud, Actitud, Ética); MoM en dos palabras: Confianza + Entendimiento.",
  trampa: "Confundir guardia de seguridad (servicio de armas, protección) con guardia de orden (continuidad del mando); meter la reserva como situación de tropa (es solo de carrera); añadir «disciplina» como cuarta dimensión del K-2 (son tres); y creer que MoM es dejar hacer: hay propósito del jefe y límites.",
  preguntas: [
    ["¿En qué tres bloques se encuadran las unidades del ET bajo el JEME?", "Cuartel General, Fuerza y Apoyo a la Fuerza."],
    ["Finalidades de las guardias (art. 78) y composición de la guardia de orden (art. 91).", "Seguridad, continuidad de la acción de mando y permanencia de servicios; Capitán, Oficial y Suboficial(es) de Cuartel y Tropa de Cuartel."],
    ["Perspectivas, etapas y dimensiones del K-2, y pilares del MoM.", "4, 8 y 3 (aptitud, actitud, ética); confianza y entendimiento mutuo."]
  ],
  repaso: "Mañana: C-F-A, S-O-S-A y 4-8-3 sin mirar. A los 3 días: test de organización y guardias. A los 7: repaso 3."
},
"cabo1:repaso:3": {
  titulo: "Repaso intensivo 3 · Constitución, Estado, geografía e historia",
  minutos: 12,
  peso: "Repaso de los bloques de cultura general y geografía e historia del temario de Cabo 1º (temas 8-13); alcance exacto de Cultura general PENDIENTE",
  gancho: "El bloque «civil» en una pasada: qué es España según la Constitución, cómo se organiza, cómo es su territorio y qué fechas no puedes fallar. Casi todo cae en cifras y nombres: 17-2-50, 37-34-34 y las anclas de historia.",
  esquema: [
    "Art. 1 CE: Estado social y democrático de Derecho; valores superiores libertad, justicia, igualdad y pluralismo político (L-J-I-P); soberanía nacional en el pueblo español; forma política, Monarquía parlamentaria.",
    "Art. 2: unidad indisoluble de la Nación española + autonomía de nacionalidades y regiones + solidaridad. Art. 5: capital, la villa de Madrid. Art. 14: igualdad ante la ley.",
    "Poderes: Cortes Generales (Congreso + Senado, art. 66) legislan, aprueban Presupuestos y controlan al Gobierno; el Gobierno (art. 97) dirige la defensa del Estado; el Rey (art. 56) es Jefe del Estado y tiene el mando supremo de las FAS (art. 62.h).",
    "Organización territorial (art. 137): municipios (Ayuntamiento, art. 140), provincias (Diputación, art. 141) y Comunidades Autónomas (Estatuto, norma institucional básica, art. 147). Principios de la Administración (art. 103): eficacia, jerarquía, descentralización, desconcentración y coordinación.",
    "Geografía política: 17 comunidades, 2 ciudades autónomas (Ceuta y Melilla) y 50 provincias. Capitales con truco: Santiago de Compostela, Mérida, Logroño, Oviedo, Santander, Palma, Pamplona; Canarias, capitalidad compartida Las Palmas–Santa Cruz.",
    "Geografía física: Meseta dividida por el Sistema Central; techos Teide 3.715 m (España), Mulhacén 3.479 (Península), Aneto 3.404. Ríos atlánticos Miño, Duero, Tajo, Guadiana, Guadalquivir; el Ebro (938 km), el más largo, va al Mediterráneo.",
    "Historia en anclas: 711 cae el reino hispanovisigodo; 1492 triple (Granada, expulsión de los judíos, Colón); 1516 Austrias; 1700 Borbones; 1808 Guerra de la Independencia; 19-03-1812 Constitución de Cádiz, «la Pepa»; 06-12-1978 referéndum de la Constitución vigente."
  ],
  literal: "«La soberanía nacional reside en el pueblo español, del que emanan los poderes del Estado.»",
  fuente: "Constitución Española, arts. 1, 2, 5, 56, 66, 97, 103, 137, 140, 141 y 147 (BOE); IGN Atlas Nacional; INE; Congreso de los Diputados (clases cabo1:2:8 a 3:13 publicadas)",
  mnemotecnia: "Tres cadenas de cifras: 17-2-50 (comunidades, ciudades, provincias), 37-34-34 (Teide, Mulhacén, Aneto) y M-P-C de menor a mayor (Municipio, Provincia, Comunidad). Valores L-J-I-P como cuatro patas de mesa. Ríos atlánticos: «Mi Duero Tiene Guantes Guapos». Historia: 711-1492-1516-1700-1808-1812-1978.",
  trampa: "Contar 52 provincias (Ceuta y Melilla son ciudades autónomas, códigos INE 51/52); decir que el Mulhacén es el techo de España (es el peninsular); fechar Cádiz en 1810 (Cortes) en vez de 1812 (Constitución); y confundir mando supremo del Rey con dirección de la defensa, que es del Gobierno (art. 97).",
  preguntas: [
    ["Valores superiores del art. 1.1 y dónde reside la soberanía (art. 1.2).", "Libertad, justicia, igualdad y pluralismo político; en el pueblo español."],
    ["17-2-50 y capitales de Galicia, Extremadura y Canarias.", "17 comunidades, 2 ciudades autónomas, 50 provincias; Santiago de Compostela, Mérida y capitalidad compartida Las Palmas de Gran Canaria–Santa Cruz de Tenerife."],
    ["¿Qué tres hechos coinciden en 1492 y cuándo es «la Pepa»?", "Fin del reino nazarí de Granada, expulsión de los judíos y llegada de Colón a América; 19 de marzo de 1812."]
  ],
  repaso: "Mañana: L-J-I-P, 17-2-50 y anclas de historia sin mirar. A los 3 días: test de geografía e historia. A los 7: repaso 4."
},
"cabo1:repaso:4": {
  titulo: "Repaso intensivo 4 · Inglés de examen: gramática, vocabulario y comprensión",
  minutos: 12,
  peso: "Repaso del bloque de inglés del temario de Cabo 1º (temas 14-16); nivel oficial del examen PENDIENTE, material elemental tipo A1-A2",
  gancho: "El inglés de examen se gana con cuatro tiempos bien colocados, el vocabulario de la unidad y una estrategia de lectura. Este repaso junta las tres clases en el orden en que te van a preguntar.",
  esquema: [
    "Present simple (rutina): verbo base y -s/-es con he/she/it; negativa y pregunta con do/does + base. Present continuous (ahora): am/is/are + -ing; verbos de estado (know, want, like) sin -ing.",
    "Past simple (ayer, cerrado): -ed o irregular (go→went, see→saw, have→had); did + verbo base, nunca doble pasado. Futuro: will (decisión del momento) frente a be going to (plan ya decidido).",
    "Comparativos: corto -er than, largo more + adjetivo than; good→better, bad→worse. Modales can/must + verbo base sin to y sin -s.",
    "Preposiciones: at + hora/punto, on + día/fecha/superficie, in + mes/año/parte del día/ciudad. Profesiones con a/an: «I am a corporal».",
    "Vocabulario clave: -teen (13-19) frente a -ty (decenas) — fifteen 15, fifty 50 —; half past / quarter to; familia, lugares y rutinas con always/usually/often/sometimes/never.",
    "Militar elemental: soldier, corporal (cabo), sergeant (sargento), officer, unit, platoon (sección), squad (escuadra), barracks (acuartelamiento), guard duty, training, order, mission.",
    "Comprensión: skimming (mapa), preguntas primero y scanning al dato; wh- por tipo de dato (who persona, where lugar, when tiempo, why motivo, how many cantidad); vigila not/never/always/only."
  ],
  literal: "«Remember that we add s or es for he, she and it.»",
  fuente: "British Council LearnEnglish, «Present simple» y nivel elemental; Cambridge Grammar (clases cabo1:4:14 a 4:16 publicadas)",
  mnemotecnia: "La foto del verbo: rutina = simple con su -s de soldado, ahora = -ing, ayer = -ed/irregular con did quedándose el pasado, mañana = will si decides al momento y going to si ya estaba en la orden del día. Lectura en tres pasadas: mapa, objetivo, disparo. Fifteen es quinceañero (-teen), fifty es decena redonda (-ty).",
  trampa: "Falsos amigos que son el distractor: actually = en realidad, eventually = finalmente, sensible = sensato, library = biblioteca, assist = ayudar, constipated = estreñido. Calcos del español: «I am agree», «I have 25 years», «people is» y «Did you went?» son incorrectos. La opción que copia palabras del texto cambiando un dato o el not suele ser la trampa.",
  preguntas: [
    ["Completa: «She ___ (work) every day, but yesterday she ___ (rest).»", "works (rutina, present simple con -s) / rested (ayer, past simple)."],
    ["Traduce: «Soy cabo, puedo nadar y debo llevar el uniforme».", "«I am a corporal, I can swim and I must wear the uniform»."],
    ["Texto: «Eventually, the squad arrived at the barracks.» ¿Qué significa eventually y barracks?", "Finalmente (no eventualmente); acuartelamiento."]
  ],
  repaso: "Mañana: foto del verbo y falsos amigos sin mirar. A los 3 días: un texto corto cronometrado con mapa-objetivo-disparo. A los 7: simulacro mezclando los cuatro repasos."
},
"perm:repaso:1": {
  titulo: "Repaso intensivo 1 · Organización del Estado y Defensa: el mapa completo en una pasada",
  minutos: 14,
  peso: "Repaso de los temas 1-6 del bloque 1 de Permanencia",
  gancho: "Seis temas, un solo mapa: la Constitución reparte el poder, la LO 5/2005 reparte la defensa, la Ley 40/2015 ordena la Administración y el RD 521/2020 organiza las FAS. Si colocas cada norma en su casilla, el bloque entero se responde solo.",
  esquema: [
    "Constitución, títulos 3-4-5-6-8: Cortes (66), Gobierno (97), relaciones Cortes-Gobierno (108-116), Poder Judicial (117) y territorio (137). Congreso 300-400 Diputados; Senado, representación territorial, 4 por provincia.",
    "LO 5/2005, cadena 3-4-5-6-7: Rey mando supremo, Cortes autorizan, Gobierno determina la política de defensa, Presidente dirige, Ministro ejecuta. El Congreso autoriza antes las misiones en el exterior (art. 4.2); el Gobierno las acuerda (art. 5).",
    "Ley 40/2015 (RJSP): principios E-J-D-D-C (Eficacia, Jerarquía, Descentralización, Desconcentración, Coordinación) y competencia irrenunciable (art. 8): delegar presta el ejercicio, la titularidad no se mueve; la avocación recupera un asunto concreto.",
    "Ministerio de Defensa, RD 205/2024 art. 1, cuatro patas F-E-S-P: Fuerzas Armadas, Secretaría de Estado, Subsecretaría y Secretaría General de Política de Defensa. CNI adscrito con dependencia directa del titular; UME depende del titular, no del JEMAD orgánicamente.",
    "FAS, RD 521/2020: «orgánica prepara, operativa emplea». Estructura operativa en tres niveles E-O-T: estratégico JEMAD, operacional Mando de Operaciones, táctico comandantes de organizaciones operativas.",
    "EMAD, Orden DEF/710/2020, cinco dedos C-O-I-C-E: Cuartel General, Mando de Operaciones, CIFAS, Mando Conjunto del Ciberespacio y CESEDEN. Órdenes 2020 en escalera: 707 Armada, 708 Tierra, 709 Aire, 710 EMAD.",
    "Normas muertas que no se citan como vigentes: RD 998/2017 (Ministerio), RD 872/2014 y DEF/166/2015 (organización básica), DEF/1887/2015 (desarrollo)."
  ],
  literal: "«La estructura operativa de las Fuerzas Armadas se organiza en una cadena de autoridades militares situadas en tres niveles: a) Nivel estratégico: el Jefe de Estado Mayor de la Defensa. b) Nivel operacional: el Comandante del Mando de Operaciones y los comandantes de aquellas organizaciones operativas que determine el Jefe de Estado Mayor de la Defensa para la ejecución de los planes de contingencia. c) Nivel táctico: los comandantes de las organizaciones operativas que se generen.»",
  fuente: "RD 521/2020, art. 6 (BOE-A-2020-5190); síntesis de las clases perm:1:1 a 1:6 ya publicadas",
  mnemotecnia: "El mapa en cuatro números: 3-4-5-6-8 (títulos CE), 3-4-5-6-7 (cadena de defensa), F-E-S-P (Ministerio) y E-O-T (niveles operativos). Y la frase que lo ata todo: «orgánica prepara, operativa emplea».",
  trampa: "Tres inversiones clásicas: Gobierno autoriza/Congreso acuerda (es al revés); descentralización por desconcentración; y empleo de la Fuerza atribuido a los JEME de cada Ejército (preparan, no emplean en operaciones conjuntas).",
  preguntas: [
    ["¿Quién autoriza previamente una misión fuera del territorio nacional y quién la acuerda?", "Autoriza el Congreso (LO 5/2005 art. 4.2); acuerda el Gobierno (art. 5)."],
    ["Las cuatro patas del Ministerio según el RD 205/2024", "Fuerzas Armadas, Secretaría de Estado de Defensa, Subsecretaría de Defensa y Secretaría General de Política de Defensa (F-E-S-P)."],
    ["¿Qué normas del temario están derogadas en este bloque?", "RD 998/2017, RD 872/2014, Orden DEF/166/2015 y Orden DEF/1887/2015; vigentes RD 205/2024, RD 521/2020 y DEF/710/2020."]
  ],
  repaso: "Mañana: las cuatro cadenas de números sin mirar. A los 3 días: normas vigentes frente a derogadas. A los 7 días: test del bloque 1."
},
"perm:repaso:2": {
  titulo: "Repaso intensivo 2 · Personal militar: situaciones, conducta, derechos, disciplina y quejas",
  minutos: 14,
  peso: "Repaso de los temas 1-5 del bloque 2 de Permanencia",
  gancho: "Tu estatuto en cinco normas: Ley 39/2007 dice dónde estás, las Ordenanzas cómo te comportas, la LO 9/2011 qué derechos tienes, la LO 8/2014 qué pasa si fallas y el RD 176/2014 por dónde protestas.",
  esquema: [
    "Ley 39/2007 art. 107, 7 situaciones A-E-E-F-E-R-C: Servicio activo, Servicios especiales, Excedencia, Suspensión de funciones, Suspensión de empleo, Reserva y Servicio en la Administración civil. Reserva y Administración civil, solo militar de carrera.",
    "Suspensiones: funciones = cautelar (art. 111, máximo 6 meses); empleo = firme (art. 112, condena firme o sanción muy grave, con cese en destino).",
    "Reales Ordenanzas RD 96/2009: código de conducta, cinco bloques G-M-D-M-O (General, Militar, Disciplina, Mando, Operaciones) y H-D-V (Honor, Disciplina, Valor). La responsabilidad del mando no es renunciable ni compartible (art. 55).",
    "LO 9/2011: derechos fundamentales con las peculiaridades del estatuto militar. Escalera 18-21-26-29: Carrera, Reserva, Incompatibilidades, Asistencia. Observatorio de la vida militar adscrito a las Cortes Generales (art. 53); Defensa pone sede y apoyo.",
    "LO 8/2014: faltas leves, graves y muy graves. Escalera del arresto 14-30-60 días y económica 7-15. Privación de salida, solo alumnos de centros docentes militares (art. 13). No existe «arresto de fin de semana» en esta ley.",
    "RD 176/2014: iniciativa = idea para tu categoría, va al designado; queja = tu caso, sube por el conducto regular jerárquico, de buen modo, verbal o escrita (art. 11)."
  ],
  literal: "«Los militares profesionales se hallarán en alguna de las siguientes situaciones administrativas: a) Servicio activo. b) Servicios especiales. c) Excedencia. d) Suspensión de funciones. e) Suspensión de empleo. f) Reserva. g) Servicio en la Administración civil.»",
  fuente: "Ley 39/2007, art. 107 (teoría oficial cabo:1.5); síntesis de las clases perm:2:1 a 2:5 ya publicadas",
  mnemotecnia: "Cinco normas, cinco dedos: 39 dónde, 96 cómo, 9/2011 derechos, 8/2014 castigo, 176 protesta. Y dentro: A-E-E-F-E-R-C, G-M-D-M-O, 14-30-60.",
  trampa: "Iniciativa y queja cruzadas: la queja no va al designado, va por conducto regular. Y el Observatorio no depende de Defensa: está adscrito a las Cortes Generales.",
  preguntas: [
    ["¿Qué dos situaciones son solo para militar de carrera?", "Reserva y Servicio en la Administración civil (Ley 39/2007 art. 107)."],
    ["Arresto máximo por falta leve, grave y muy grave", "14, 30 y 60 días respectivamente (LO 8/2014)."],
    ["Tu problema personal en la unidad: ¿iniciativa o queja, y por dónde?", "Queja, por el conducto regular jerárquico, de buen modo, verbal o escrita (RD 176/2014 art. 11)."]
  ],
  repaso: "Mañana: las 7 situaciones y la escalera 14-30-60. A los 3 días: iniciativa frente a queja. A los 7 días: test del bloque 2."
},
"perm:repaso:3": {
  titulo: "Repaso intensivo 3 · Igualdad, Observatorio militar y procedimiento administrativo",
  minutos: 13,
  peso: "Repaso de los temas 6-8 del bloque 2 de Permanencia",
  gancho: "Tres temas que se confunden entre sí: la LO 3/2007 define la discriminación, la DEF/111/2019 y la UPA protegen dentro de las FAS, y la Ley 39/2015 marca los plazos de todo lo que pidas por escrito.",
  esquema: [
    "LO 3/2007 art. 3: igualdad de trato = ausencia de discriminación directa o indirecta por razón de sexo, incluidas maternidad, obligaciones familiares y estado civil.",
    "Directa: trato menos favorable en situación comparable, sin cláusula de justificación; el trato desfavorable por embarazo o maternidad es siempre directa (art. 8). Indirecta: regla aparentemente neutra con desventaja particular, justificable si hay finalidad legítima y medios necesarios y adecuados (art. 6.2).",
    "Observatorio Militar para la Igualdad: Orden DEF/111/2019 (sustituyó a la OM 51/2011). Observa y propone.",
    "UPA, Orden DEF/482/2016: unidad externa a la cadena orgánica de mando; previene y protege ante acoso sexual, por razón de sexo y profesional derivado de los anteriores. Tres escudos P-P-S: Prevención, Protección, Seguimiento. Protocolo: Resolución 400/38199/2015.",
    "Ley 39/2015 art. 30.2: plazos por días = hábiles, sin sábados, domingos ni festivos, y el cómputo arranca el día siguiente.",
    "Recursos: alzada sube al superior y se resuelve en 3 meses; reposición se queda en el mismo órgano, 1 mes, y es potestativa (puedes ir directo al contencioso, art. 123.1). Plazo de resolver por defecto: 3 meses; 6 es el techo general (art. 21)."
  ],
  literal: "«La Unidad de Protección frente al Acoso es una unidad externa a la cadena orgánica de mando que tiene por finalidad prevenir y proteger ante cualquier conducta susceptible de ser acoso sexual o por razón de sexo en las Fuerzas Armadas y profesional cuando derive de los anteriores.»",
  fuente: "Orden DEF/482/2016, art. 2 (BOE-A-2016-3332); síntesis de las clases perm:2:6 a 2:8 ya publicadas",
  mnemotecnia: "«Directa te apunta, indirecta te rodea»: si la regla parece neutra, es indirecta. «El Observatorio observa; la UPA protege». Y plazos: «sábado y domingo no cuentan, el reloj arranca mañana; alzada sube y tarda tres, reposición se queda y tarda uno».",
  trampa: "La UPA no depende de la cadena de mando de tu unidad: es externa, por confidencialidad. Y citar la OM 51/2011 como vigente: murió en 2019.",
  preguntas: [
    ["Regla neutra que perjudica en la práctica a un sexo: ¿directa o indirecta?", "Indirecta (LO 3/2007 art. 6.2), justificable solo con finalidad legítima y medios necesarios y adecuados."],
    ["¿De quién depende la UPA?", "De nadie de tu cadena: es externa a la cadena orgánica de mando (DEF/482/2016)."],
    ["Plazo de 10 días notificado un viernes: ¿cuándo empieza y qué días cuentan?", "Empieza el día siguiente y cuentan solo días hábiles: fuera sábados, domingos y festivos (Ley 39/2015 art. 30)."]
  ],
  repaso: "Mañana: directa frente a indirecta con un ejemplo propio. A los 3 días: alzada frente a reposición. A los 7 días: test de los temas 6-8."
},
"perm:repaso:4": {
  titulo: "Repaso intensivo 4 · Seguridad Nacional y organizaciones internacionales: cifras que no se cruzan",
  minutos: 14,
  peso: "Repaso de los temas 1-7 del bloque 3 de Permanencia",
  gancho: "Cada organización tiene su número-firma: ONU 45-55-93-15, OTAN 49-82-32, OSCE 57 y 3 cestas, UE 86-27-6. Y por encima, la Seguridad Nacional de la Ley 36/2015 y la doctrina PDC-01 (B).",
  esquema: [
    "Ley 36/2015 art. 3: Seguridad Nacional = acción del Estado para Proteger a los ciudadanos, Garantizar defensa y valores y Contribuir con socios y aliados (P-G-C). Estrategia: iniciativa del Presidente, aprueba el Consejo de Ministros, revisión cada 5 años. Consejo de Seguridad Nacional art. 17; Sistema art. 18.",
    "PDC-01 (B) «Doctrina para el empleo de las FAS»: publicación doctrinal de más alto nivel, sancionada por el JEMAD. Dominios Tierra-Mar-Aire-Espacio-Ciber-Cognitivo. La (A) es la antigua.",
    "ONU: Carta 1945, 193 miembros, Consejo de Seguridad de 15 con 5 permanentes; España ingresó el 14-dic-1955 y ha sido miembro no permanente en cinco bienios. Propósitos P-A-C-C.",
    "OTAN: Tratado 1949, art. 5 defensa colectiva, 32 aliados, España desde 1982. El art. 5 no impone respuesta automática idéntica: cada Parte adopta las medidas que juzgue necesarias.",
    "OSCE: 57 Estados participantes (no «miembros»), mayor organización regional de seguridad, Acta de Helsinki 1975, tres dimensiones: político-militar, económica-medioambiental y humana. España presidió en 2007. No es alianza militar.",
    "UE: 27 países, España desde 1986, presidencia del Consejo rotando cada 6 meses. Comisión propone; Parlamento y Consejo de la UE deciden; Consejo Europeo marca el rumbo. Sin ejército permanente: fuerzas aportadas por los países (PCSD).",
    "Misiones de España (foto oficial dic-2025, prórroga hasta 31-dic-2026): 15 países, cerca de 4.000 militares; ONU-Líbano cerca de 700; OTAN flanco este (Letonia, Eslovaquia, Rumanía); UE-Atalanta desde 2008."
  ],
  literal: "«Las Partes acuerdan que un ataque armado contra una o más de ellas, que tenga lugar en Europa o en América del Norte, será considerado como un ataque dirigido contra todas ellas.»",
  fuente: "Tratado del Atlántico Norte, art. 5 (nato.int); síntesis de las clases perm:3:1 a 3:7 ya publicadas",
  mnemotecnia: "Cuatro firmas en fila: ONU 45-55-93-15, OTAN 49-82-32, OSCE 57-3, UE 86-27-6. España entra en orden: ONU 55, OTAN 82, UE 86 — primero el mundo, luego la alianza, luego Europa.",
  trampa: "Consejo Europeo (jefes de Estado y de Gobierno) no es Consejo de la UE (ministros). España no es permanente en el Consejo de Seguridad. Y las cifras de misiones van fechadas: foto de diciembre de 2025.",
  preguntas: [
    ["¿En qué años entró España en ONU, OTAN y UE?", "1955, 1982 y 1986."],
    ["¿Quién aprueba la Estrategia de Seguridad Nacional y cada cuánto se revisa?", "El Consejo de Ministros, a iniciativa del Presidente; revisión cada 5 años (Ley 36/2015)."],
    ["OSCE: ¿miembros o participantes, cuántos y es alianza militar?", "57 Estados participantes; no es alianza militar, no hay defensa colectiva."]
  ],
  repaso: "Mañana: las cuatro firmas de números. A los 3 días: Consejo Europeo frente a Consejo de la UE. A los 7 días: test del bloque 3."
},
};
