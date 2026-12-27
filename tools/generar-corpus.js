#!/usr/bin/env node
"use strict";
/* generar-corpus.js · genera corpus-chat.json desde los bancos SIN
   ejecutarlos (parser de literales, tools/corpus-seguro.js).
   Uso: node tools/generar-corpus.js   (tras tocar cualquier banco)
   El servidor lee SOLO corpus-chat.json; npm run check verifica que el
   JSON coincide con los bancos (conteo + hash) y falla si está caducado. */
const fs = require("fs");
const path = require("path");
const { construirCorpus, hashCorpus } = require("./corpus-seguro");
const ROOT = path.resolve(__dirname, "..");
const { corpus, errores } = construirCorpus(ROOT);
if (errores.length) {
  console.error("❌ Bancos no extraíbles sin ejecutar código:");
  errores.forEach(e => console.error("   · " + e));
  process.exit(1);
}
const salida = { generado: new Date().toISOString(), total: corpus.length, hash: hashCorpus(corpus), preguntas: corpus };
fs.writeFileSync(path.join(ROOT, "corpus-chat.json"), JSON.stringify(salida));
console.log("✅ corpus-chat.json · " + corpus.length + " preguntas · sha256 " + salida.hash.slice(0, 16) + "…");
