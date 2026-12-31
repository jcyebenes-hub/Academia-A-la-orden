/* MICABO — QR SEPA/EPC generado en el navegador, sin dependencias.
   Payload EPC069-12 (BCD/002/SCT) para transferencia voluntaria.
   QR byte-mode, versión 6, corrección M: sobra para beneficiario+IBAN+
   importe (máx. 500 €)+concepto fijos de Apoya. Código propio MICABO. */
(function () {
  "use strict";
  var BENEFICIARIO = "Juan Carlos Yebenes Avila";
  var IBAN = "ES5520803826333040083857";
  var CONCEPTO = "Café MICABO";

  function importeTxt(n) {
    var v = Math.round(Number(n) * 100) / 100;
    if (!(v > 0) || v > 500) return null;
    return v.toFixed(2);
  }
  function payload(n) {
    var imp = importeTxt(n);
    if (!imp) return null;
    /* BCD / versión 002 / UTF-8 / SCT / BIC (vacío, SEPA) / beneficiario /
       IBAN / EURimporte / propósito (vacío) / ref. estructurada (vacía) /
       concepto libre */
    return ["BCD", "002", "1", "SCT", "", BENEFICIARIO, IBAN,
      "EUR" + imp, "", "", CONCEPTO].join("\n");
  }

  /* --- Galois GF(256), polinomio primitivo 0x11d --- */
  var EXP = new Array(512), LOG = new Array(256);
  (function () {
    var x = 1;
    for (var i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11d; }
    for (var j = 255; j < 512; j++) EXP[j] = EXP[j - 255];
  })();
  function gmul(a, b) { return (!a || !b) ? 0 : EXP[LOG[a] + LOG[b]]; }
  function rsGen(deg) {
    var poly = [1];
    for (var i = 0; i < deg; i++) {
      var next = new Array(poly.length + 1).fill(0);
      for (var j = 0; j < poly.length; j++) {
        next[j] ^= gmul(poly[j], EXP[i]);
        next[j + 1] ^= poly[j];
      }
      poly = next;
    }
    return poly; /* coeficientes de menor a mayor grado, sin el líder */
  }
  function rsEc(data, deg) {
    var gen = rsGen(deg), res = new Array(deg).fill(0);
    data.forEach(function (b) {
      var factor = b ^ res.shift(); res.push(0);
      if (factor) for (var i = 0; i < deg; i++) res[i] ^= gmul(gen[deg - 1 - i], factor);
    });
    return res;
  }

  /* V6-M: 108 codewords de datos en 4 bloques de 27, 16 de EC por bloque,
     7 bits de resto. */
  var DATA_CW = 108, EC_CW = 16, BLOCKS = 4, BLOCK_LEN = 27, SIZE = 41;
  function codewords(texto) {
    var bytes = Array.from(new TextEncoder().encode(texto));
    if (bytes.length > DATA_CW - 2) return null;
    var bits = [];
    function push(val, len) { for (var i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); }
    push(0x4, 4); push(bytes.length, 8);
    bytes.forEach(function (b) { push(b, 8); });
    var cap = DATA_CW * 8;
    for (var t = Math.min(4, cap - bits.length); t > 0; t--) bits.push(0);
    while (bits.length % 8) bits.push(0);
    var data = [];
    for (var i = 0; i < bits.length; i += 8) {
      var b = 0; for (var j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      data.push(b);
    }
    var pads = [0xec, 0x11], p = 0;
    while (data.length < DATA_CW) data.push(pads[p++ % 2]);
    var blocks = [], ecs = [];
    for (var k = 0; k < BLOCKS; k++) {
      var blk = data.slice(k * BLOCK_LEN, (k + 1) * BLOCK_LEN);
      blocks.push(blk); ecs.push(rsEc(blk, EC_CW));
    }
    var out = [];
    for (var a = 0; a < BLOCK_LEN; a++) blocks.forEach(function (bl) { out.push(bl[a]); });
    for (var c = 0; c < EC_CW; c++) ecs.forEach(function (e) { out.push(e[c]); });
    var finalBits = [];
    out.forEach(function (b2) { for (var q = 7; q >= 0; q--) finalBits.push((b2 >> q) & 1); });
    for (var r = 0; r < 7; r++) finalBits.push(0); /* bits de resto V6 */
    return finalBits;
  }

  function matrix(texto) {
    var bits = codewords(texto);
    if (!bits) return null;
    var m = [], fn = [];
    for (var y = 0; y < SIZE; y++) { m.push(new Array(SIZE).fill(0)); fn.push(new Array(SIZE).fill(false)); }
    function set(x, y, v) { if (x >= 0 && x < SIZE && y >= 0 && y < SIZE) { m[y][x] = v; fn[y][x] = true; } }
    function finder(cx, cy) {
      for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
        var d = Math.max(Math.abs(dx), Math.abs(dy));
        set(cx + dx, cy + dy, (d !== 2 && d !== 4) ? 1 : 0);
      }
    }
    finder(3, 3); finder(SIZE - 4, 3); finder(3, SIZE - 4);
    for (var i = 8; i < SIZE - 8; i++) { set(i, 6, i % 2 === 0 ? 1 : 0); set(6, i, i % 2 === 0 ? 1 : 0); }
    /* alineación V6: centros 6 y 34 (fuera de los buscadores queda 34,34) */
    [6, 34].forEach(function (cy) { [6, 34].forEach(function (cx) {
      if (fn[cy][cx]) return;
      for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++)
        set(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1 ? 1 : 0);
    }); });
    set(8, SIZE - 8, 1); /* módulo oscuro */
    /* reserva de formato */
    for (var f = 0; f < 9; f++) { if (!fn[f][8]) set(8, f, 0); if (!fn[8][f]) set(f, 8, 0); }
    for (var g = 0; g < 8; g++) { set(SIZE - 1 - g, 8, 0); set(8, SIZE - 1 - g, 0); }
    set(8, SIZE - 8, 1);
    /* datos en zigzag, máscara 0: (fila+columna) par */
    var idx = 0, upward = true;
    for (var col = SIZE - 1; col > 0; col -= 2) {
      if (col === 6) col = 5;
      for (var s = 0; s < SIZE; s++) {
        var row = upward ? SIZE - 1 - s : s;
        for (var dc = 0; dc < 2; dc++) {
          var x = col - dc;
          if (!fn[row][x]) {
            var bit = idx < bits.length ? bits[idx++] : 0;
            if ((row + x) % 2 === 0) bit ^= 1;
            m[row][x] = bit;
          }
        }
      }
      upward = !upward;
    }
    /* formato: EC M (00) + máscara 000, BCH(15,5), máscara 101010000010010 */
    var data5 = 0, rem = data5;
    for (var bch = 0; bch < 10; bch++) rem = (rem << 1) ^ (((rem >> 9) & 1) ? 0x537 : 0);
    var fmt = ((data5 << 10) | (rem & 0x3ff)) ^ 0x5412;
    function fbit(i) { return (fmt >> i) & 1; }
    var posA = [[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]];
    posA.forEach(function (p, i) { m[p[1]][p[0]] = fbit(14 - i); });
    for (var k2 = 0; k2 < 8; k2++) m[8][SIZE - 1 - k2] = fbit(k2);
    for (var k3 = 0; k3 < 7; k3++) m[SIZE - 7 + k3][8] = fbit(8 + k3);
    m[SIZE - 8][8] = 1;
    return m;
  }

  function svg(n, px) {
    var texto = payload(n);
    if (!texto) return "";
    var m = matrix(texto);
    if (!m) return "";
    var quiet = 4, total = SIZE + quiet * 2, d = "";
    m.forEach(function (row, y) { row.forEach(function (v, x) {
      if (v) d += "M" + (x + quiet) + " " + (y + quiet) + "h1v1h-1z";
    }); });
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + total + " " + total +
      '" width="' + (px || 232) + '" height="' + (px || 232) + '" role="img" aria-label="Código QR SEPA de ' +
      importeTxt(n).replace(".", ",") + ' euros para MICABO">' +
      '<rect width="' + total + '" height="' + total + '" fill="#ffffff"/>' +
      '<path d="' + d + '" fill="#000000"/></svg>';
  }

  window.MICABO_QR_SEPA = {
    beneficiario: BENEFICIARIO, iban: IBAN, concepto: CONCEPTO,
    payload: payload, matrix: matrix, svg: svg
  };
})();
