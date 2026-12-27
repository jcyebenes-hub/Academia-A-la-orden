"use strict";
/* corpus-seguro.js · extracción de bancos SIN ejecutar código (lote 5).
   Antes el servidor ejecutaba data.js+bank*.js con new Function al arrancar:
   un PR de contenido mezclado era código en Render con los secretos.
   Aquí se parsea solo el literal asignado a QUESTIONS* con un parser de
   literales JS (objetos/arrays/cadenas/números/bool/null, comentarios y
   comas finales). Cualquier expresión, identificador, función, spread,
   clave computada o template con ${} se RECHAZA: el banco no entra y el
   check lo señala. Nunca se evalúa nada. */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

function parseLiteral(txt, inicio) {
  let i = inicio;
  const err = m => { throw new Error(m + " (pos " + i + ")"); };
  function saltar() {
    for (;;) {
      while (i < txt.length && /\s/.test(txt[i])) i++;
      if (txt.startsWith("//", i)) { while (i < txt.length && txt[i] !== "\n") i++; continue; }
      if (txt.startsWith("/*", i)) { const f = txt.indexOf("*/", i + 2); if (f < 0) err("comentario sin cerrar"); i = f + 2; continue; }
      return;
    }
  }
  function cadena() {
    const q = txt[i]; i++;
    let out = "";
    while (i < txt.length) {
      const ch = txt[i++];
      if (ch === q) return out;
      if (q === "`" && ch === "$" && txt[i] === "{") err("template con interpolación no permitido");
      if (ch === "\\") {
        const e = txt[i++];
        if (e === "n") out += "\n"; else if (e === "t") out += "\t";
        else if (e === "r") out += "\r"; else if (e === "b") out += "\b";
        else if (e === "f") out += "\f"; else if (e === "v") out += "\v";
        else if (e === "0") out += "\0";
        else if (e === "x") { out += String.fromCharCode(parseInt(txt.substr(i, 2), 16)); i += 2; }
        else if (e === "u") {
          if (txt[i] === "{") { const f = txt.indexOf("}", i); out += String.fromCodePoint(parseInt(txt.slice(i + 1, f), 16)); i = f + 1; }
          else { out += String.fromCharCode(parseInt(txt.substr(i, 4), 16)); i += 4; }
        }
        else if (e === "\n") { /* continuación de línea */ }
        else out += e;
      } else out += ch;
    }
    err("cadena sin cerrar");
  }
  function valor() {
    saltar();
    const ch = txt[i];
    if (ch === "[") {
      i++; const arr = [];
      for (;;) {
        saltar();
        if (txt[i] === "]") { i++; return arr; }
        if (txt[i] === ",") { arr.push(null); i++; continue; } /* hueco */
        arr.push(valor());
        saltar();
        if (txt[i] === ",") { i++; continue; }
        if (txt[i] === "]") { i++; return arr; }
        err("se esperaba , o ] en array");
      }
    }
    if (ch === "{") {
      i++; const obj = {};
      for (;;) {
        saltar();
        if (txt[i] === "}") { i++; return obj; }
        let clave;
        if (txt[i] === '"' || txt[i] === "'" || txt[i] === "`") clave = cadena();
        else {
          const m = /^[A-Za-z_$][A-Za-z0-9_$]*/.exec(txt.slice(i));
          if (!m) err("clave de objeto no literal");
          clave = m[0]; i += m[0].length;
        }
        if (clave === "__proto__" || clave === "constructor" || clave === "prototype") err("clave prohibida " + clave);
        saltar();
        if (txt[i] !== ":") err("se esperaba : tras clave " + clave);
        i++;
        obj[clave] = valor();
        saltar();
        if (txt[i] === ",") { i++; continue; }
        if (txt[i] === "}") { i++; return obj; }
        err("se esperaba , o } en objeto");
      }
    }
    if (ch === '"' || ch === "'" || ch === "`") return cadena();
    const num = /^-?(?:0[xX][0-9a-fA-F]+|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)/.exec(txt.slice(i));
    if (num && !/[A-Za-z_$]/.test(txt[i + num[0].length] || "")) { i += num[0].length; return Number(num[0]); }
    for (const [palabra, v] of [["true", true], ["false", false], ["null", null], ["undefined", null]]) {
      if (txt.startsWith(palabra, i) && !/[A-Za-z0-9_$]/.test(txt[i + palabra.length] || "")) { i += palabra.length; return v; }
    }
    err("valor no literal: " + txt.slice(i, i + 24));
  }
  const v = valor();
  return { valor: v, fin: i };
}

/* Extrae todas las asignaciones QUESTIONS* de un fichero de banco.
   Devuelve { preguntas: [...], errores: [...] } sin ejecutar nada. */
function extraerBanco(txt) {
  const preguntas = [], errores = [];
  const re = /(?:window\s*\.\s*)?(QUESTIONS[A-Za-z0-9_]*)\s*=\s*\[/g;
  let m;
  while ((m = re.exec(txt))) {
    try {
      const { valor } = parseLiteral(txt, m.index + m[0].length - 1);
      if (!Array.isArray(valor)) { errores.push(m[1] + ": no es array"); continue; }
      /* data.js: const QUESTIONS sin id; el propio fichero asigna q1..qN
         (QUESTIONS.forEach((q,i)=>q.id="q"+(i+1))). Se replica aquí. */
      if (m[1] === "QUESTIONS") valor.forEach((q, i) => { if (q && !q.id) q.id = "q" + (i + 1); });
      for (const q of valor) preguntas.push(q);
    } catch (e) { errores.push(m[1] + ": " + e.message); }
  }
  return { preguntas, errores };
}

/* Corpus del chat: misma transformación que hacía el servidor (id,t,q,a,x),
   mismo orden de ficheros (sort léxico de data.js+bank*.js). */
function construirCorpus(root) {
  const dir = path.join(root, "js");
  const ficheros = fs.readdirSync(dir).filter(f => /^(data|bank\d+)\.js$/.test(f)).sort();
  const corpus = [], errores = [];
  for (const f of ficheros) {
    const { preguntas, errores: e } = extraerBanco(fs.readFileSync(path.join(dir, f), "utf8"));
    e.forEach(x => errores.push(f + " · " + x));
    for (const q of preguntas) {
      if (q && q.id && q.q) corpus.push({ id: q.id, t: q.t || "", q: String(q.q), a: Array.isArray(q.o) && typeof q.a === "number" ? q.o[q.a] : "", x: String(q.x || "") });
    }
  }
  return { corpus, errores, ficheros };
}
function hashCorpus(corpus) {
  return crypto.createHash("sha256").update(JSON.stringify(corpus)).digest("hex");
}
module.exports = { parseLiteral, extraerBanco, construirCorpus, hashCorpus };
