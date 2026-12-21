/* bank163 · TOPOGRAFÍA: ORIENTACIÓN Y NAVEGACIÓN — CABO (bloque 2.2, temas 2 y 3) · 12 preguntas (cto001-cto012) · d=F4/M6/D2
   FUENTE: temario oficial Cabo ET nov-2025 (js/teoria-cabo.js, cabo:2.2, «TEMA 2: Orientación»
   y «TEMA 3: Navegación»).
   Hueco cubierto: T1 Cartografía tenía 50 preguntas etiquetadas, T2 Orientación solo 7 y
   T3 Navegación solo 12. Se añaden 7 de Orientación (cto001-cto007) y 5 de Navegación
   (cto008-cto012), sin duplicar enunciados existentes (to37, to40, to41, to43, top001,
   top003, nv001-nv008). Vocabulario cuidado para el clasificador 2.2: las de Orientación
   usan brújula/norte/rumbo/declinación sin términos de cartografía ni de navegación; las de
   Navegación llevan itinerario/tramo/rumbo materializado/velocidad de marcha.
   Auditoría: 4 opciones · correctas A3/B3/C3/D3 · sin fugas de longitud · prefijo cto libre. */
"use strict";
window.QUESTIONS163 = [
 {
  c: "cabo", b: "C2", t: "Topografía", d: "F", id: "cto001",
  q: "El rumbo de una dirección, medido en el terreno con la brújula, es el ángulo que forma…",
  o: [
   "el norte magnético con esa dirección, medido desde el norte magnético en el sentido de las agujas del reloj.",
   "el norte geográfico con esa dirección, medido desde el norte geográfico en sentido contrario a las agujas del reloj.",
   "la aguja de la brújula con la flecha de dirección, medido desde la aguja en el sentido de las agujas del reloj.",
   "el norte magnético con la dirección opuesta, medido desde el norte magnético en el sentido de las agujas del reloj."
  ],
  a: 0,
  x: "Temario Cabo 2.2 Tema 2: «El rumbo de una dirección AB es el ángulo que forma el Norte Magnético con esa dirección medida desde el Norte Magnético a la dirección, en el sentido de las agujas del reloj. Este ángulo lo obtendremos midiendo en el terreno con una brújula». Rumbo = norte magnético + sentido horario.",
  r: "Temario Cabo · 2.2 Tema 2 (Orientación)"
 },
 {
  c: "cabo", b: "C2", t: "Topografía", d: "M", id: "cto002",
  q: "En España, según el temario, el norte magnético se encuentra actualmente a la izquierda del norte geográfico. Por tanto, la declinación magnética es…",
  o: [
   "positiva, porque el norte magnético está a la izquierda del norte verdadero o geográfico.",
   "negativa, porque el norte magnético está a la izquierda del norte verdadero o geográfico.",
   "nula, porque el norte magnético y el norte geográfico coinciden en la actualidad en España.",
   "positiva, porque el norte magnético se desplaza cada año hacia la derecha del norte geográfico."
  ],
  a: 1,
  x: "Temario Cabo 2.2 Tema 2: «Para España, en la actualidad el Norte Magnético (NM) se encuentra a la izquierda del Norte Geográfico (NG)» y «Si el norte magnético (Nm) está a la derecha del norte verdadero, la declinación magnética es positiva y si está el norte magnético a la izquierda, la declinación magnética es negativa». Izquierda = negativa.",
  r: "Temario Cabo · 2.2 Tema 2 (Orientación)"
 },
 {
  c: "cabo", b: "C2", t: "Topografía", d: "M", id: "cto003",
  q: "Orientación por el reloj: con la aguja horaria apuntando hacia el Sol, la dirección Sur la marca…",
  o: [
   "la propia aguja horaria del reloj, prolongada en la dirección en la que apunta hacia el Sol.",
   "la dirección de las doce del reloj, una vez colocada la aguja horaria apuntando hacia el Sol.",
   "la bisectriz del ángulo que forma la aguja horaria con la dirección de las doce del reloj.",
   "la manecilla del minutero del reloj, prescindiendo de la posición de la aguja horaria."
  ],
  a: 2,
  x: "Temario Cabo 2.2 Tema 2: «será la bisectriz del ángulo formado por la aguja horaria y la dirección de las 12 en el reloj la que determina la dirección Sur» y «se coloca el reloj de forma que la manecilla horaria quede apuntando hacia el Sol». Ejemplo del temario: a las tres de la tarde, la bisectriz queda 45º a la izquierda de la manecilla.",
  r: "Temario Cabo · 2.2 Tema 2 (Orientación)"
 },
 {
  c: "cabo", b: "C2", t: "Topografía", d: "F", id: "cto004",
  q: "En la orientación por el Sol, su recorrido aparente es de 180º en doce horas, luego en una hora recorre…",
  o: [
   "30º, y a las doce horas se encuentra en la dirección del norte geográfico.",
   "10º, y a las doce horas se encuentra en la dirección del sur geográfico.",
   "45º, y a las doce horas se encuentra en la dirección del sur geográfico.",
   "15º, y a las doce horas se encuentra en la dirección del sur geográfico."
  ],
  a: 3,
  x: "Temario Cabo 2.2 Tema 2: «como el recorrido orto-ocaso es de 180º, y lo efectúa en doce horas, en una hora recorrerá: 180º/12 = 15º» y «encontrándose el Sol a las doce horas en la dirección del Sur». Antes de las doce, el Sur está a la derecha del Sol; después, a su izquierda.",
  r: "Temario Cabo · 2.2 Tema 2 (Orientación)"
 },
 {
  c: "cabo", b: "C2", t: "Topografía", d: "F", id: "cto005",
  q: "Orientación por la sombra de una varilla vertical: a las doce, cuando el Sol está en el Sur, la sombra indica…",
  o: [
   "la dirección Sur, porque la sombra se proyecta hacia el mismo lado que el Sol.",
   "la dirección Norte, porque la sombra marca la dirección opuesta a la del Sol.",
   "la dirección Este, porque la sombra gira en el sentido contrario al del Sol.",
   "la dirección Oeste, porque la sombra se desplaza en el sentido del Sol."
  ],
  a: 1,
  x: "Temario Cabo 2.2 Tema 2: «la sombra marcará la dirección opuesta; así, a las doce, cuando el Sol se encuentra en el Sur, la sombra indicará el Norte». Es el fundamento del antiguo reloj de sol o gnomon.",
  r: "Temario Cabo · 2.2 Tema 2 (Orientación)"
 },
 {
  c: "cabo", b: "C2", t: "Topografía", d: "D", id: "cto006",
  q: "De noche, para localizar la estrella Polar y con ella la dirección Norte, se prolonga la línea que une las dos estrellas posteriores de la Osa Mayor…",
  o: [
   "tres veces la distancia que separa dichas estrellas, hasta dar con la estrella Polar.",
   "cuatro veces la distancia que separa dichas estrellas, hasta dar con la estrella Polar.",
   "cinco veces la distancia que separa dichas estrellas, hasta dar con la estrella Polar.",
   "siete veces la distancia que separa dichas estrellas, hasta dar con la estrella Polar."
  ],
  a: 2,
  x: "Temario Cabo 2.2 Tema 2: «prolongar la línea que une las dos estrellas posteriores 5 veces la distancia que separa dichas estrellas hasta encontrar una estrella de brillo muy vivo que es la estrella Polar, situada en la constelación de la Osa Menor». Bajando una vertical desde la Polar al terreno se obtiene la dirección Norte.",
  r: "Temario Cabo · 2.2 Tema 2 (Orientación)"
 },
 {
  c: "cabo", b: "C2", t: "Topografía", d: "F", id: "cto007",
  q: "En la brújula, la aguja magnética va inmersa en aceite dentro del cilindro para…",
  o: [
   "que la aguja se mantenga siempre señalando la dirección del norte geográfico.",
   "que el limbo graduado de la brújula pueda girar con total libertad sobre su soporte.",
   "que la mitad de la aguja que marca el norte magnético se distinga por su color rojo.",
   "que el movimiento de inercia de la aguja sea frenado lo más rápidamente posible."
  ],
  a: 3,
  x: "Temario Cabo 2.2 Tema 2: «Dentro del cilindro está la aguja magnética, inmersa en aceite para que el movimiento de inercia sea frenado lo más rápidamente, pero sin detener el avance de la aguja». La aguja siempre indica el norte magnético; su mitad norte suele ir pintada de rojo.",
  r: "Temario Cabo · 2.2 Tema 2 (Orientación)"
 },
 {
  c: "cabo", b: "C2", t: "Topografía", d: "M", id: "cto008",
  q: "En la navegación con mapa y brújula hacia un punto final no visible, los tramos del itinerario se numeran…",
  o: [
   "en orden creciente, desde el punto inicial hasta el punto final del itinerario.",
   "en orden decreciente, desde el punto final hasta el punto inicial del itinerario.",
   "empezando por el tramo más largo, para recorrerlo con las fuerzas más frescas.",
   "empezando por el tramo más corto, para asegurar pronto la primera referencia."
  ],
  a: 0,
  x: "Temario Cabo 2.2 Tema 3: «uniéndolos entre sí y numerando los tramos en orden creciente, desde el inicial. De cada tramo y tomando como origen el punto inicial del mismo, mediremos su orientación y su longitud». Numeración creciente desde la salida.",
  r: "Temario Cabo · 2.2 Tema 3 (Navegación)"
 },
 {
  c: "cabo", b: "C2", t: "Topografía", d: "M", id: "cto009",
  q: "Navegación con mapa y brújula: situado en el punto inicial del itinerario, el primer paso sobre el terreno es…",
  o: [
   "introducir en la brújula el rumbo del último tramo y materializarlo sobre el terreno.",
   "introducir en la brújula el rumbo del primer tramo, materializarlo e identificar la primera referencia.",
   "recorrer el primer tramo contando pasos, sin introducir ningún rumbo en la brújula.",
   "identificar el punto final del itinerario y avanzar hacia él en línea recta sin tramos."
  ],
  a: 1,
  x: "Temario Cabo 2.2 Tema 3: «Situados en el punto inicial introducimos en la brújula el rumbo, correspondiente a la orientación del primer tramo, materializándolo sobre el terreno e identificando la primera referencia». Tramo a tramo, nunca el rumbo final de golpe.",
  r: "Temario Cabo · 2.2 Tema 3 (Navegación)"
 },
 {
  c: "cabo", b: "C2", t: "Topografía", d: "D", id: "cto010",
  q: "Navegación por tramos: un itinerario tiene cuatro tramos y acabas de llegar a la referencia que cierra el segundo tramo. Para seguir navegando debes…",
  o: [
   "mantener el rumbo del segundo tramo hasta completar todo el itinerario de navegación.",
   "introducir el rumbo del cuarto tramo, medido desde el punto inicial de todo el itinerario.",
   "volver al punto inicial y repetir la navegación completa para comprobar los tramos.",
   "introducir el rumbo del tercer tramo, medido tomando como origen el punto donde estás."
  ],
  a: 3,
  x: "Temario Cabo 2.2 Tema 3: los puntos intermedios se enlazan sucesivamente hasta el final y «de cada tramo y tomando como origen el punto inicial del mismo, mediremos su orientación y su longitud». Al cerrar un tramo se introduce el rumbo del siguiente, medido desde su propio origen.",
  r: "Temario Cabo · 2.2 Tema 3 (Navegación)"
 },
 {
  c: "cabo", b: "C2", t: "Topografía", d: "M", id: "cto011",
  q: "En navegación, mides la distancia de un tramo por velocidad de marcha: si tu velocidad de marcha es de 4 km/h y llevas 30 minutos de tramo, has recorrido unos…",
  o: [
   "2 kilómetros del tramo, la mitad de la distancia que recorrerías en una hora.",
   "4 kilómetros del tramo, la distancia completa que recorrerías en una hora.",
   "1 kilómetro del tramo, la cuarta parte de la distancia de una hora de marcha.",
   "8 kilómetros del tramo, el doble de la distancia que recorrerías en una hora."
  ],
  a: 0,
  x: "Temario Cabo 2.2 Tema 3: para medir la distancia de un tramo «podemos emplear distintos métodos: podómetro, paso talonado, velocidad de marcha o cualquier otro procedimiento de medición de distancias». A 4 km/h, en media hora se recorren 2 km.",
  r: "Temario Cabo · 2.2 Tema 3 (Navegación)"
 },
 {
  c: "cabo", b: "C2", t: "Topografía", d: "M", id: "cto012",
  q: "Para navegar de un punto a otro del terreno, el temario contempla como medios que facilitan la información…",
  o: [
   "únicamente el mapa, sin brújula ni ningún otro método de orientación en el terreno.",
   "únicamente la brújula, sin mapa ni ningún otro método de orientación en el terreno.",
   "el mapa, la brújula o una combinación de ellos, y también métodos expeditos de orientación.",
   "únicamente los métodos expeditos de orientación, sin mapa ni brújula de ningún tipo."
  ],
  a: 2,
  x: "Temario Cabo 2.2 Tema 3: «podemos disponer de unos medios que nos van a facilitar información, como el mapa, la brújula o una combinación de ellos, y también podemos utilizar métodos expeditos de orientación». Y antes hay que saber en qué punto nos encontramos y a dónde queremos dirigirnos.",
  r: "Temario Cabo · 2.2 Tema 3 (Navegación)"
 }
];

/* CONTRASTE pregunta a pregunta contra galon/js/teoria-cabo.js cabo:2.2 (grep 2026-12-21):
   cto001 → Tema 2 → «El rumbo de una dirección AB es el ángulo que forma el Norte Magnético
            con esa dirección medida desde el Norte Magnético a la dirección, en el sentido
            de las agujas del reloj»
   cto002 → Tema 2 → «el Norte Magnético (NM) se encuentra a la izquierda del Norte
            Geográfico (NG)» + «si está el norte magnético a la izquierda, la declinación
            magnética es negativa»
   cto003 → Tema 2 → «será la bisectriz del ángulo formado por la aguja horaria y la
            dirección de las 12 en el reloj la que determina la dirección Sur»
   cto004 → Tema 2 → «en una hora recorrerá: 180º/12 = 15º» + «el Sol a las doce horas en
            la dirección del Sur»
   cto005 → Tema 2 → «a las doce, cuando el Sol se encuentra en el Sur, la sombra indicará
            el Norte»
   cto006 → Tema 2 → «prolongar la línea que une las dos estrellas posteriores 5 veces la
            distancia que separa dichas estrellas»
   cto007 → Tema 2 → «la aguja magnética, inmersa en aceite para que el movimiento de
            inercia sea frenado lo más rápidamente»
   cto008 → Tema 3 → «numerando los tramos en orden creciente, desde el inicial»
   cto009 → Tema 3 → «introducimos en la brújula el rumbo, correspondiente a la orientación
            del primer tramo, materializándolo sobre el terreno»
   cto010 → Tema 3 → «de cada tramo y tomando como origen el punto inicial del mismo,
            mediremos su orientación y su longitud» (aplicación por tramos)
   cto011 → Tema 3 → «podómetro, paso talonado, velocidad de marcha o cualquier otro
            procedimiento de medición de distancias» (cálculo con el supuesto del enunciado)
   cto012 → Tema 3 → «como el mapa, la brújula o una combinación de ellos, y también
            podemos utilizar métodos expeditos de orientación»
   Descartado: GPS (no consta en cabo:2.2 Tema 3; solo en preguntas previas to33/to44) y
   equivalencias de paso talonado en metros (la teoría no da cifra). */
