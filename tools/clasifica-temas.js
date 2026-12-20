/* ============================================================
   MICABO · CLASIFICADOR DE PREGUNTAS POR TEMA  (uso interno)
   ------------------------------------------------------------
   Problema que resuelve: el banco etiqueta las preguntas por
   "tema de banco" (p. ej. «Reales Ordenanzas», 126 preguntas),
   pero el temario oficial parte ese tema en 5 temas. La app
   contaba las 126 en cada uno de los 5 → cifra inflada y el
   mismo test servido cinco veces.

   Este script asigna cada pregunta a UN tema del temario oficial
   usando dos criterios, por este orden:
     1) artículo citado en la referencia/explicación, mapeado a
        los rangos de artículo del temario (fuente: la teoría que
        ya está en la app, js/teoria-cabo.js);
     2) palabras clave del enunciado cuando no hay artículo.

   Salida: js/tema-tags.js  →  window.TEMA_TAGS = { "<id>": "<bloque>:<tema>" }
   Reejecutar cada vez que se añadan preguntas:  node tools/clasifica-temas.js
   Las preguntas que no se puedan asignar se quedan SIN etiqueta:
   cuentan en el bloque, no en un tema (nunca se inventa).
   ============================================================ */
"use strict";
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");

/* ---------- cargar banco ---------- */
const w = {};
const base = new Function("window", fs.readFileSync(path.join(ROOT, "js/data.js"), "utf8") +
  "; return typeof QUESTIONS !== 'undefined' ? QUESTIONS : [];")(w);
for (const f of fs.readdirSync(path.join(ROOT, "js")).filter(f => /^bank\d+\.js$/.test(f))) {
  try { new Function("window", fs.readFileSync(path.join(ROOT, "js", f), "utf8"))(w); } catch (e) { }
}
let ALL = base.slice();
for (const k of Object.keys(w)) if (/^QUESTIONS/.test(k) && Array.isArray(w[k])) ALL = ALL.concat(w[k]);
const seen = new Set(); const BANK = [];
for (const q of ALL) { if (!q || seen.has(q.id)) continue; seen.add(q.id); BANK.push(q); }
const V = (function () { try { return new Function("window", fs.readFileSync(path.join(ROOT, "js/verdicts.js"), "utf8") + "; return window.VERDICTS||{};")({}); } catch (e) { return {}; } })();
const CABO = BANK.filter(q => q.c === "cabo" && !(V[q.id] && V[q.id].v === "ko"));

/* ---------- utilidades ---------- */
const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const texto = q => norm(q.q + " " + (q.x || "") + " " + (q.r || ""));
function artDe(q) {
  /* «art. 12», «arts. 12.3», «Artículo 44» → 12 / 44.
     Si la referencia cita VARIOS artículos («arts. 8, 22») no se usa para clasificar:
     sería una lotería. Devuelve null y deciden las palabras clave. */
  const s = (q.r || "") + " · " + (q.x || "");
  const m = s.match(/(?:art[íi]?culos?|arts?)\.?\s*(\d{1,3})(\.\d+)?/i);
  if (!m) return null;
  const resto = s.slice(m.index + m[0].length, m.index + m[0].length + 6);
  if (/^\s*[,y]\s*\d/.test(resto)) return null;   // «artículos 8, 22» / «arts. 3 y 4»
  return parseInt(m[1], 10);
}
const puntos = (t, lista) => { let n = 0; for (const re of lista) if (re.test(t)) n++; return n; };

/* ---------- reglas por bloque ---------- */
/* cada regla devuelve el número de tema (1..N) o null */
const REGLAS = {

  /* BLOQUE 1 · Reales Ordenanzas (RD 96/2009) — 5 temas */
  "1.1": q => {
    const a = artDe(q);
    if (a != null) {
      if (a <= 13) return 1;          // Disposiciones generales
      if (a <= 43) return 2;          // Del Militar
      if (a <= 52) return 3;          // De la Disciplina
      if (a <= 82) return 4;          // De la acción del Mando
      return 5;                       // De las Operaciones
    }
    const t = texto(q);
    /* cada regla lleva SU tema (no el orden del array): [regex, peso, tema] */
    const P = [
      [/reales ordenanzas|rroo/, 4, 1],
      [/primer deber|bandera|simbolo|himno|patria|dignidad|derechos fundamentales|igualdad|orden jerarquico|autoridad|lealtad y companerismo|comportamiento del militar|ambito de aplicacion|guardia civil|a quien no se aplican|disciplina como norma/, 8, 1],
      [/espiritu militar|virtudes|honor|justicia|ambicion profesional|amor al servicio|disponibilidad|tradicion|heroes|poblacion civil|queja|prestigio|dedicacion|gran desidia|ineptitud|companerismo/, 8, 2],
      [/disciplina|obedien|objeci|corregir|saludo|cortesia|consigna|subordinacion|adhesion racional|imprevisto|instrucciones|orden recibida/, 8, 3],
      [/mando|jefe|ejemplo|liderazgo|recompensa|sancion|estilo/, 6, 4],
      [/operacion|combate|enemigo|mision|prisionero|conflicto|rendicion|tregua|fuego/, 6, 5]
    ];
    let best = 0, bi = null;
    P.forEach(([re, peso, tema]) => { const n = (re.test(t) ? 1 : 0) * peso; if (n > best) { best = n; bi = tema; } });
    return best >= 4 ? bi : 1;   /* sin pistas: disposiciones generales */
  },

  /* BLOQUE 2 · Seguridad en las FAS (RD 194/2010 + OM 50/2011) — 2 temas */
  "1.2": q => {
    const s = norm((q.r || "") + " " + (q.x || ""));
    if (/50\s*\/\s*2011/.test(s)) return 2;
    const a = artDe(q);
    if (a != null) return a >= 80 ? 2 : 1;
    const t = texto(q);
    if (/guardia|cuartel|composicion de una guardia|jefe de la guardia|cabo de guardia|auxiliar del jefe|escolta|dedicacion exclusiva/.test(t)) return 2;
    return 1;
  },

  /* BLOQUE 3 · Mando y Régimen Interior (OM 50/2011) — 5 temas */
  "1.3": q => {
    const a = artDe(q);
    if (a != null) {
      if (a <= 7) return 1;           // Disposiciones generales (arts. 4-7)
      if (a <= 30) return 2;          // De la acción del mando (8-14)
      if (a <= 50) return 3;          // Del régimen interior (31-34)
      if (a <= 77) return 4;          // Servicios de la instalación (51-53)
      return 5;                       // Las guardias (78-107)
    }
    const t = texto(q);
    const P = [
      [/ejercito de tierra|cuartel general|apoyo a la fuerza|centro|organismo|libro de organizacion|base\b|acuartelamiento|establecimiento/, 8],
      [/mando interino|mando accidental|sucesion|caracter del mando|continuidad|capacidad profesional especifica/, 8],
      [/libro de normas|actos de regimen interior|regimen interior/, 7],
      [/servicio de la instalacion|unidad de servicios|alimentacion|vestuario|estafeta|apoyo a las personas|infraestructuras/, 7],
      [/guardia|cuartel|imaginaria|turno|relevo|tropa de cuartel/, 6]
    ];
    let best = 0, bi = null;
    P.forEach(([re], i) => { if (re.test(t)) best = Math.max(best, 6), bi = best === 6 && bi === null ? i + 1 : bi; });
    let b2 = 0, i2 = null;
    P.forEach(([re, peso], i) => { const n = (re.test(t) ? 1 : 0) * peso; if (n > b2) { b2 = n; i2 = i + 1; } });
    return b2 >= 6 ? i2 : null;
  },

  /* BLOQUE 4 · Régimen Disciplinario y CPM — 1 tema por norma */
  "1.4": q => (q.t === "Código Penal Militar" ? 2 : q.t === "Régimen Disciplinario" ? 1 : null),

  /* BLOQUE 5 · Organización del ET y situaciones administrativas */
  "1.5": q => (q.t === "Carrera militar" ? 2 : q.t === "Organización del ET" ? 1 : null),

  /* BLOQUE 6 · LO 9/2011 Derechos y deberes — 5 temas */
  "1.6": q => {
    const s = norm((q.r || "") + " " + (q.x || ""));
    if (/176\s*\/\s*2014/.test(s)) return 5;
    const t = texto(q);
    /* primero lo que no admite duda: observatorio, asociaciones y el procedimiento de quejas */
    if (/observatorio de la vida militar/.test(t)) return 4;
    if (/176\/2014|iniciativa y queja|procedimiento para la tramitacion/.test(t)) return 5;
    if (/asociacion/.test(t) && !/sindic/.test(t)) return 3;
    if (/que norma regula|9\/2011.*regula|ley organica 9\/2011.*regula/.test(t)) return 1;
    if (/secreto|reservado|incapacidad|derecho a|deber de/.test(t)) return 2;
    const a = artDe(q);
    if (a != null && !/176/.test(s)) {
      if (a <= 17) return 1;
      if (a <= 32) return 2;
      if (a <= 52) return 3;
      return 4;
    }
    const P = [
      [/disposiciones generales|objeto|ambito de aplicacion|principios|dignidad/, 6],
      [/sindic|huelga|reunion|manifestacion|sufragio|voto|informacion|uniforme|reserva|derechos profesionales|deberes profesionales|libertad de expresion/, 7],
      [/asociacion|asociaciones profesionales|consejo de personal/, 8],
      [/observatorio de la vida militar|observatorio/, 8],
      [/iniciativa|queja|escrito|tramitacion/, 6]
    ];
    let best = 0, bi = null;
    P.forEach(([re, peso], i) => { const n = (re.test(t) ? 1 : 0) * peso; if (n > best) { best = n; bi = i + 1; } });
    return best >= 6 ? bi : null;
  },

  /* BLOQUE 7 · Liderazgo — 2 temas */
  "1.7": q => {
    const t = texto(q);
    if (/mission command|mando orientado a la mision|mando tipo mision|\bmom\b|remo|velas|rafting|iniciativa disciplinada|intencion del mando|entendimiento mutuo|descentraliz|proactividad|solo el jefe sabe/.test(t)) return 2;
    if (/k-?2|equipazgo|potestas|auctoritas|perspectiva|dimension|campamento|microliderazgo|macroliderazgo|metaliderazgo|autoliderazgo|jeme|2035|concepto derivado|retos|vuca|siglo xxi/.test(t) || /siglo xix|remo/.test(t)) return 1;
    if (/liderazgo|mando|jefe|lider/.test(t)) return 1;   /* lo genérico se estudia en el K-2 */
    return null;
  },

  /* BLOQUE 8 · Instrucción técnica y táctica — 2 temas */
  "2.1": q => {
    const t = texto(q);
    if (/nbq|mascara|epi\b|uniforme de proteccion|filter|filtro/.test(t)) return 1;
    if (/transmision|radio|frecuencia|antenna|antena|portadora|fonico|alfabeto/.test(t)) return 1;
    if (/primero auxilio|herido|botiquin|torniquete|hemorragia|rcp|reanimacion|fractura|quemadura|shock/.test(t)) return 1;
    if (/escuadra|peloton|binomio|formacion|desplazamiento|reconocimiento|orden cerrado|fila|hilera|columna|relevo|asalto|posicion/.test(t)) return 2;
    if (/voz de mando|voces de mando|formacion|orden cerrado/.test(t)) return 2;
    if (/terreno|abrigo|marcha|jornada|orientacion nocturna|misiones individuales|vivac|parapeto|foso|trinchera|mina|trampa|alambrada|seguridad de combate|alistar|reglas.*seguridad|alto el fuego|explosivo/.test(t)) return 1;
    if (/escuadra|peloton|binomio|patrulla|asalto/.test(t)) return 2;
    return 1;   /* resto del bloque: instrucción técnica */
  },

  /* BLOQUE 9 · Topografía — 3 temas */
  "2.2": q => {
    const t = texto(q);
    /* navegación: vocabulario propio e inequívoco (va primero para que no lo absorba «orientación») */
    if (/navegacion|navegar|itinerario|podometro|paso talonado|velocidad de marcha|\bgps\b|derrota|milla|nudo|punto final|punto de partida|tramo|rumbo materializado|materializ/.test(t)) return 3;
    const cart = puntos(t, [/carta|mapa|escala|curva de nivel|equidistancia|simbolo|leyenda|proyeccion|utm|cuadricula|coordenada|paralelo|meridiano|elipsoide|plano|fotografia aerea|altitud|cota|desnivel|pendiente|perfil|collado|cordal|vaguada|geodesico|etrs|geografica|toponimia|relieve/]);
    const ori = puntos(t, [/brujula|norte|acimut|azimut|rumbo|declinacion|orientacion|orientar|\bsol\b|sombra|reloj|estrella|polo|meridiana/]);
    const nav = puntos(t, [/gps|navegacion|navegador|derrota|milla|nudo|itinerario|waypoint|punto de ruta|posicionamiento|satelite/]);
    if (!cart && !ori && !nav) return 1;   /* el grueso del banco es cartografía */
    if (cart >= ori && cart >= nav) return 1;
    if (ori >= nav) return 2;
    return 3;
  },

  /* BLOQUE 10 · Armamento y tiro — 5 temas */
  "2.3": q => {
    const t = texto(q);
    if (/mg-?42|ametralladora/.test(t)) return 4;
    if (/g-?36|g36|5,56|5\.56/.test(t)) return 2;
    if (/\busp\b|pistola|9 ?x ?19|9 mm/.test(t)) return 3;
    if (/balistica|trayectoria|dispersion|teoria del tiro|clasificacion de los tiros|punto de mira|correccion del tiro|municion|cartucho|polvora|proyectil/.test(t)) return 5;
    if (/norma|seguridad|manejo|uso de las armas|descargada|gatillo|dedo|reglas/.test(t)) return 1;
    if (/c-?90|alcotan|lag-?40|spike|mortero|granada|lanzagranadas|ametralladora pesada|arma contracarro|misil/.test(t)) return 5;
    if (/puesta a cero|sector de tiro|tiro/.test(t)) return 5;
    return 5;   /* resto: tipos de armas y municiones (teoría del tiro) */
  }
};

/* ---------- aplicar ---------- */
const TAGS = {};
const informe = {};
/* bloques y temas del temario oficial */
const specW = {};
new Function("window", fs.readFileSync(path.join(ROOT, "js/temario-cabo26.js"), "utf8"))(specW);
const SPEC = specW.TEMARIO_CABO26;

const porTema = {};
SPEC.bloques.forEach(b => {
  const fn = REGLAS[b.key];
  if (!fn) return;
  const temas = b.temas.map(t => t.banco || []).flat();
  const qs = CABO.filter(q => (b.temas.some(t => (t.banco || []).indexOf(q.t) >= 0)));
  qs.forEach(q => {
    /* PRIORIDAD 1 · si el tema de banco solo alimenta a UN tema del temario, no hay duda */
    const duenos = b.temas.filter(t => (t.banco || []).indexOf(q.t) >= 0);
    const n = duenos.length === 1 ? duenos[0].n : fn(q);
    if (n == null) return;
    TAGS[q.id] = b.key + ":" + n;
    const k = b.key + ":" + n;
    porTema[k] = (porTema[k] || 0) + 1;
  });
  informe[b.key] = { titulo: b.titulo, temas: b.temas.length, enBloque: qs.length, asignadas: qs.filter(q => TAGS[q.id]).length };
});

/* ---------- escribir ---------- */
const cab = "/* MICABO · ETIQUETA DE TEMA de cada pregunta (generado por tools/clasifica-temas.js — NO EDITAR A MANO)\n" +
  "   Clave: id de pregunta · Valor: \"bloque:tema\" del temario oficial.\n" +
  "   Permite que el contador de cada tema sea el real y que «practicar este tema» sirva solo sus preguntas.\n" +
  "   Regenerar con: node tools/clasifica-temas.js */\n";
fs.writeFileSync(path.join(ROOT, "js/tema-tags.js"),
  cab + "window.TEMA_TAGS_CURSO = \"cabo\";\nwindow.TEMA_TAGS = " + JSON.stringify(TAGS) + ";\n");

/* ---------- informe ---------- */
console.log("== CLASIFICACIÓN DE PREGUNTAS POR TEMA ==");
for (const [blk, inf] of Object.entries(informe)) {
  const det = Object.keys(porTema).filter(k => k.startsWith(blk + ":")).sort()
    .map(k => k.split(":")[1] + "→" + porTema[k]).join("  ");
  console.log("Bloque " + blk.padEnd(4) + " " + String(inf.enBloque).padStart(3) + " preg · asignadas " +
    String(inf.asignadas).padStart(3) + " · " + det);
}
console.log("\nEtiquetadas:", Object.keys(TAGS).length, "de", CABO.length, "de Cabo");
