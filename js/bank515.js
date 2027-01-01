/* bank515 · TRANSMISIONES — CABO · 12 preguntas (ctt049-ctt060) · d=F4/M6/D2
   FUENTE: teoria-txt/CABO_TEMARIO_NOV2025.txt, tema 4 «Transmisiones.
   Conocimientos básicos para transmitir» (apdos. 4.1-4.3.3).
   Sin duplicar bank200/248/272/418/503 ni PR4G galon.
   Auditoría: 4 opciones · correctas A3/B3/C3/D3 · fuga ≤3/12 · ids libres. */
"use strict";
window.QUESTIONS515 = [
 { c:"cabo", b:"C2", t:"Transmisiones", d:"F", id:"ctt049",
  q:"En transmisiones, la malla es el conjunto de estaciones que enlazan habitualmente entre sí y utilizan…",
  o:["una misma frecuencia.","frecuencias distintas asignadas a cada corresponsal según su número de orden en la llamada general.","únicamente la gestión de salto de frecuencia cuando la directora ordena el silencio radio en la red.","el cuadro de autenticación y las contraseñas de las autoridades a las que sirven las estaciones."],
  a:0, x:"Temario Cabo nov-2025, apdo. 4.1: «Malla: Conjunto de estaciones que enlazan habitualmente entre sí, y utilizan una misma frecuencia».",
  r:"Temario Cabo nov-2025 · apdo. 4.1 (malla)" },
 { c:"cabo", b:"C2", t:"Transmisiones", d:"F", id:"ctt050",
  q:"La red libre, en la que las estaciones pueden comunicarse sin permiso previo de la directora, es el sistema más empleado en…",
  o:["las redes de grandes unidades, donde cada estación pide permiso antes de comunicarse con otra.","las redes de pequeñas unidades.","las redes logísticas establecidas en operaciones bajo la denominación de Redes Radio de Combate.","las mallas cerradas por la directora mediante llamada general a todas las estaciones subordinadas."],
  a:1, x:"Temario Cabo nov-2025, apdo. 4.1: «Éste es el sistema más empleado en las redes de pequeñas unidades».",
  r:"Temario Cabo nov-2025 · apdo. 4.1 (red libre)" },
 { c:"cabo", b:"C2", t:"Transmisiones", d:"F", id:"ctt051",
  q:"El grupo fecha-hora está formado por un conjunto de…",
  o:["3 números, 6 letras y 2 números que corresponden al mes, la hora y el año de transmisión.","6 letras, 3 números y 2 letras que corresponden al indicativo completo de la estación emisora.","6 números, 3 letras y 2 números.","2 números, 3 letras y 6 números que corresponden al año, el mes y los minutos del mensaje."],
  a:2, x:"Temario Cabo nov-2025, apdo. 4.1: «Grupo fecha-hora: Está formado por un conjunto 6 números, 3 letras y 2 números».",
  r:"Temario Cabo nov-2025 · apdo. 4.1 (grupo fecha-hora)" },
 { c:"cabo", b:"C2", t:"Transmisiones", d:"F", id:"ctt052",
  q:"Los números se transmiten dígito a dígito, excepto…",
  o:["los que forman parte del grupo fecha-hora, que se dan siempre con la voz tipo CON NUMERO.","los indicativos abreviados, que se transmiten empleando solo los dos últimos dígitos del indicativo.","las frecuencias de trabajo y de reserva que figuran en los documentos de la IBCIS de la red.","los múltiplos enteros de mil, que se transmiten como tales."],
  a:3, x:"Temario Cabo nov-2025, apdo. 4.1: «Se transmiten dígito a dígito excepto los múltiplos enteros de mil que se transmiten como tales».",
  r:"Temario Cabo nov-2025 · apdo. 4.1 (transmisión de números)" },
 { c:"cabo", b:"C2", t:"Transmisiones", d:"M", id:"ctt053",
  q:"En la transmisión de números, la coma decimal se transmitirá diciendo…",
  o:["«Decimal».","«CON NUMERO», igual que para distinguir los números de palabras de pronunciación similar.","la voz tipo DELETREO antes de repetir entera la cifra transmitida a la estación receptora.","«CAMBIO», como cierre parcial cuando el mensaje se transmite en varios fragmentos sucesivos."],
  a:0, x:"Temario Cabo nov-2025, apdo. 4.1: «La coma decimal se transmitirá “Decimal”».",
  r:"Temario Cabo nov-2025 · apdo. 4.1 (transmisión de números)" },
 { c:"cabo", b:"C2", t:"Transmisiones", d:"M", id:"ctt054",
  q:"Entre los documentos que el operador de una estación debe tener para trabajar en una red figuran las contraseñas de…",
  o:["los operadores de las estaciones corresponsales, con su nombre, empleo y tratamiento militar.","las autoridades a las que las estaciones de su red sirven.","la unidad superior que redactó la IBCIS, para establecer los indicativos de las compañías.","la estación directora, para levantar el silencio radio sin emplear el procedimiento de autenticación."],
  a:1, x:"Temario Cabo nov-2025, apdo. 4.1: «Contraseñas de las autoridades a las que las estaciones de su red sirven».",
  r:"Temario Cabo nov-2025 · apdo. 4.1 (documentos IBCIS)" },
 { c:"cabo", b:"C2", t:"Transmisiones", d:"M", id:"ctt055",
  q:"Entre los datos que el agente de transmisiones debe conocer para cumplir su misión está pedir autorización al destinatario para regresar, porque…",
  o:["debe dar novedades de la misión al remitente antes de abandonar la posición del destinatario.","tiene que conocer el itinerario a seguir con indicación de los puntos más conflictivos del recorrido.","es posible que quiera enviar un mensaje al remitente.","debe esperar contestación o acuse de recibo dentro del plazo de ejecución que se le haya marcado."],
  a:2, x:"Temario Cabo nov-2025, apdo. 4.2.5: «Pedir autorización al destinatario para regresar. (Es posible que quiera enviar un mensaje al remitente.)».",
  r:"Temario Cabo nov-2025 · apdo. 4.2.5 (datos de la misión)" },
 { c:"cabo", b:"C2", t:"Transmisiones", d:"M", id:"ctt056",
  q:"Si el agente de transmisiones está a punto de caer prisionero, debe…",
  o:["combatir hasta agotar la munición para impedir que el enemigo se apodere del mensaje transportado.","poner el mensaje en conocimiento del jefe de la unidad más próxima por el procedimiento más rápido.","repetir el mensaje verbal al mando remitente preguntando todo lo que ofrezca alguna duda.","destruir el mensaje por cualquier medio."],
  a:3, x:"Temario Cabo nov-2025, apdo. 4.2.6: «Si está a punto de caer prisionero, debe destruir el mensaje por cualquier medio, ya sea quemándolo, ocultándolo en el terreno, rompiéndolo e incluso comiéndoselo».",
  r:"Temario Cabo nov-2025 · apdo. 4.2.6 (actuación ante el enemigo)" },
 { c:"cabo", b:"C2", t:"Transmisiones", d:"M", id:"ctt057",
  q:"Bajo ningún concepto comunicará el agente de transmisiones al enemigo el contenido del mensaje, limitándose a decir…",
  o:["su nombre, empleo, filiación y fecha de nacimiento.","el indicativo de su estación y el número de orden de corresponsal que le corresponde contestar.","el destinatario, el itinerario seguido y el plazo de ejecución que le marcó el mando remitente.","las frecuencias de trabajo y de reserva y el cuadro de autenticación de la red de su unidad."],
  a:0, x:"Temario Cabo nov-2025, apdo. 4.2.6: «Bajo ningún concepto comunicará al enemigo el contenido del mensaje, limitándose a decir su nombre, empleo, filiación y fecha de nacimiento».",
  r:"Temario Cabo nov-2025 · apdo. 4.2.6 (actuación ante el enemigo)" },
 { c:"cabo", b:"C2", t:"Transmisiones", d:"M", id:"ctt058",
  q:"Se puede efectuar una llamada preliminar antes de transmitir el mensaje cuando las comunicaciones son difíciles o cuando la estación que llama desea asegurarse de que…",
  o:["la malla está despejada de tráfico radio y no interrumpe a la directora con otro corresponsal.","la receptora está lista para recibir un mensaje.","la directora ha comprobado que todas las estaciones han recibido la orden de cerrar la malla.","la red está libre a la hora marcada para establecerla o restablecerla tras estar cortada."],
  a:1, x:"Temario Cabo nov-2025, apdo. 4.3.1.e: «Cuando las comunicaciones son difíciles, o cuando la estación que llama desea asegurarse de que la receptora está lista para recibir un mensaje, se puede efectuar una llamada preliminar antes de transmitir el mensaje».",
  r:"Temario Cabo nov-2025 · apdo. 4.3.1.e (llamada preliminar)" },
 { c:"cabo", b:"C2", t:"Transmisiones", d:"D", id:"ctt059",
  q:"El silencio radio impuesto por la directora se puede levantar o romper de la misma forma en que se impuso o mediante el empleo de…",
  o:["una llamada general a toda la malla contestando las subordinadas por turno en el orden establecido.","los indicativos abreviados, utilizando solo los dos últimos dígitos del indicativo de cada estación.","la autenticación.","las voces tipo FIN, CAMBIO o CORTO con que se cierra el mensaje transmitido en fragmentos."],
  a:2, x:"Temario Cabo nov-2025, apdo. 4.3.1: «El silencio se puede levantar o romper de la misma forma o mediante el empleo de la autenticación».",
  r:"Temario Cabo nov-2025 · apdo. 4.3.1 (silencio radio)" },
 { c:"cabo", b:"C2", t:"Transmisiones", d:"D", id:"ctt060",
  q:"Según las reglas básicas de seguridad en las transmisiones, hay que reducir al máximo…",
  o:["los tiempos de transmisión, teniendo perfectamente pensado lo que se va a transmitir por radio.","los mensajes confusos que necesiten aclaración o repetición por parte de la estación receptora.","el uso de la fraseología normalizada y del alfabeto fonético internacional al trabajar en red.","las llamadas de pruebas o sintonías."],
  a:3, x:"Temario Cabo nov-2025, apdo. 4.3.2: «Hay que reducir al máximo las llamadas de pruebas o sintonías».",
  r:"Temario Cabo nov-2025 · apdo. 4.3.2 (seguridad)" }
];
/* CONTRASTE id → literal (grep teoria-txt/CABO_TEMARIO_NOV2025.txt apdos. 4.1-4.3.2)
 ctt049 una misma frecuencia · ctt050 redes de pequeñas unidades
 ctt051 6 números, 3 letras y 2 números · ctt052 múltiplos enteros de mil
 ctt053 «Decimal» · ctt054 contraseñas de las autoridades
 ctt055 enviar un mensaje al remitente · ctt056 destruir el mensaje
 ctt057 nombre, empleo, filiación y fecha de nacimiento
 ctt058 receptora está lista · ctt059 empleo de la autenticación
 ctt060 llamadas de pruebas o sintonías
 Auditoría: F4/M6/D2 · A3/B3/C3/D3 · fuga 0/12 · ids ctt049-ctt060 únicos. */
