const fs=require("fs"),assert=require("assert");
const app=fs.readFileSync(__dirname+"/../js/app.js","utf8");
assert(app.includes("btnBizum")&&app.includes("Apoya MICABO"),"Bizum presente");
for(const s of ["btnSepa","abrirSepa","Transferencia SEPA","Copiar IBAN"]) assert(!app.includes(s),"sin "+s);
assert(!fs.existsSync(__dirname+"/../js/qr-sepa.js"),"sin generador QR");
const html=fs.readFileSync(__dirname+"/../app.html","utf8");
assert(!html.includes("qr-sepa"),"app.html sin qr-sepa");
console.log("qa-apoya-v432 OK");
