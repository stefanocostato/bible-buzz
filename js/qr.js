/* Generatore di codici QR, senza librerie esterne e senza internet.
   Uso: QR.svg("https://...")  ->  testo <svg> da mettere nella pagina.
   Codifica "byte" (UTF-8), correzione d'errore M, versioni 1-20 (fino a ~330 caratteri).
   Segue lo standard ISO 18004 (stesso schema del noto generatore di Nayuki). */
(function () {
  var ECC_M = [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26];
  var BLOCCHI_M = [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16];

  function moduliDati(v) {
    var r = (16 * v + 128) * v + 64;
    if (v >= 2) { var na = Math.floor(v / 7) + 2; r -= (25 * na - 10) * na - 55; if (v >= 7) r -= 36; }
    return r;
  }
  function codewordDati(v) { return Math.floor(moduliDati(v) / 8) - ECC_M[v] * BLOCCHI_M[v]; }

  function mul(x, y) {
    var z = 0;
    for (var i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; }
    return z & 0xFF;
  }
  function divisore(grado) {
    var r = []; for (var i = 0; i < grado - 1; i++) r.push(0); r.push(1);
    var radice = 1;
    for (i = 0; i < grado; i++) {
      for (var j = 0; j < r.length; j++) { r[j] = mul(r[j], radice); if (j + 1 < r.length) r[j] ^= r[j + 1]; }
      radice = mul(radice, 2);
    }
    return r;
  }
  function resto(dati, div) {
    var r = div.map(function () { return 0; });
    dati.forEach(function (b) {
      var f = b ^ r.shift(); r.push(0);
      div.forEach(function (c, i) { r[i] ^= mul(c, f); });
    });
    return r;
  }
  function bit(x, i) { return ((x >>> i) & 1) !== 0; }

  function crea(testo) {
    var byte = [], s = unescape(encodeURIComponent(testo));
    for (var i = 0; i < s.length; i++) byte.push(s.charCodeAt(i));
    var v;
    for (v = 1; v <= 20; v++) {
      var cc = v < 10 ? 8 : 16;
      if (4 + cc + byte.length * 8 <= codewordDati(v) * 8) break;
    }
    if (v > 20) throw new Error("Testo troppo lungo per il QR");
    var cap = codewordDati(v) * 8, bb = [];
    function metti(val, n) { for (var k = n - 1; k >= 0; k--) bb.push((val >>> k) & 1); }
    metti(4, 4); metti(byte.length, v < 10 ? 8 : 16);
    byte.forEach(function (b) { metti(b, 8); });
    metti(0, Math.min(4, cap - bb.length));
    metti(0, (8 - bb.length % 8) % 8);
    for (var pad = 0xEC; bb.length < cap; pad ^= 0xEC ^ 0x11) metti(pad, 8);
    var dati = [];
    for (i = 0; i < bb.length; i += 8) { var x = 0; for (var k = 0; k < 8; k++) x = (x << 1) | bb[i + k]; dati.push(x); }

    /* correzione d'errore e intreccio dei blocchi */
    var nb = BLOCCHI_M[v], el = ECC_M[v], raw = Math.floor(moduliDati(v) / 8);
    var corti = nb - raw % nb, lc = Math.floor(raw / nb), div = divisore(el), blocchi = [];
    for (i = 0, k = 0; i < nb; i++) {
      var d = dati.slice(k, k + lc - el + (i < corti ? 0 : 1)); k += d.length;
      var e = resto(d, div);
      if (i < corti) d.push(0);
      blocchi.push(d.concat(e));
    }
    var tutto = [];
    for (i = 0; i < blocchi[0].length; i++) blocchi.forEach(function (b, j) { if (i !== lc - el || j >= corti) tutto.push(b[i]); });

    /* matrice */
    var n = v * 4 + 17, M = [], F = [];
    for (i = 0; i < n; i++) { M.push(new Array(n).fill(false)); F.push(new Array(n).fill(false)); }
    function fisso(x, y, scuro) { M[y][x] = scuro; F[y][x] = true; }
    for (i = 0; i < n; i++) { fisso(6, i, i % 2 === 0); fisso(i, 6, i % 2 === 0); }
    function mirino(cx, cy) {
      for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
        var dist = Math.max(Math.abs(dx), Math.abs(dy)), xx = cx + dx, yy = cy + dy;
        if (xx >= 0 && xx < n && yy >= 0 && yy < n) fisso(xx, yy, dist !== 2 && dist !== 4);
      }
    }
    mirino(3, 3); mirino(n - 4, 3); mirino(3, n - 4);
    var pos = [];
    if (v > 1) {
      var na = Math.floor(v / 7) + 2, passo = Math.floor((v * 8 + na * 3 + 5) / (na * 4 - 4)) * 2;
      pos = [6];
      for (var p = n - 7; pos.length < na; p -= passo) pos.splice(1, 0, p);
    }
    pos.forEach(function (a, ia) {
      pos.forEach(function (b, ib) {
        if ((ia === 0 && ib === 0) || (ia === 0 && ib === pos.length - 1) || (ia === pos.length - 1 && ib === 0)) return;
        for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) fisso(a + dx, b + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
      });
    });
    function formato(maschera) {
      var dd = (0 << 3) | maschera, r = dd; /* livello M = 00 */
      for (var t = 0; t < 10; t++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      var bits = ((dd << 10) | r) ^ 0x5412;
      for (t = 0; t <= 5; t++) fisso(8, t, bit(bits, t));
      fisso(8, 7, bit(bits, 6)); fisso(8, 8, bit(bits, 7)); fisso(7, 8, bit(bits, 8));
      for (t = 9; t < 15; t++) fisso(14 - t, 8, bit(bits, t));
      for (t = 0; t < 8; t++) fisso(n - 1 - t, 8, bit(bits, t));
      for (t = 8; t < 15; t++) fisso(8, n - 15 + t, bit(bits, t));
      fisso(8, n - 8, true);
    }
    formato(0);
    if (v >= 7) {
      var r = v;
      for (i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25);
      var vb = (v << 12) | r;
      for (i = 0; i < 18; i++) { var a = n - 11 + i % 3, b = Math.floor(i / 3); fisso(a, b, bit(vb, i)); fisso(b, a, bit(vb, i)); }
    }
    /* dati a zig-zag */
    i = 0;
    for (var destra = n - 1; destra >= 1; destra -= 2) {
      if (destra === 6) destra = 5;
      for (var vert = 0; vert < n; vert++) for (var j = 0; j < 2; j++) {
        var xx = destra - j, su = ((destra + 1) & 2) === 0, yy = su ? n - 1 - vert : vert;
        if (!F[yy][xx] && i < tutto.length * 8) { M[yy][xx] = bit(tutto[i >>> 3], 7 - (i & 7)); i++; }
      }
    }
    function maschera(m) {
      for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
        if (F[y][x]) continue;
        var inv;
        switch (m) {
          case 0: inv = (x + y) % 2 === 0; break;
          case 1: inv = y % 2 === 0; break;
          case 2: inv = x % 3 === 0; break;
          case 3: inv = (x + y) % 3 === 0; break;
          case 4: inv = (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; break;
          case 5: inv = x * y % 2 + x * y % 3 === 0; break;
          case 6: inv = (x * y % 2 + x * y % 3) % 2 === 0; break;
          default: inv = ((x + y) % 2 + x * y % 3) % 2 === 0;
        }
        if (inv) M[y][x] = !M[y][x];
      }
    }
    /* penalità semplificata: file lunghe dello stesso colore, quadrati 2x2, equilibrio bianco/nero */
    function penalita() {
      var pt = 0, neri = 0;
      for (var y = 0; y < n; y++) {
        for (var o = 0; o < 2; o++) {
          var run = 1;
          for (var x = 1; x <= n; x++) {
            var ug = x < n && (o ? M[x][y] === M[x - 1][y] : M[y][x] === M[y][x - 1]);
            if (ug) run++; else { if (run >= 5) pt += run - 2; run = 1; }
          }
        }
        for (x = 0; x < n; x++) {
          if (M[y][x]) neri++;
          if (x < n - 1 && y < n - 1 && M[y][x] === M[y][x + 1] && M[y][x] === M[y + 1][x] && M[y][x] === M[y + 1][x + 1]) pt += 3;
        }
      }
      pt += Math.floor(Math.abs(neri * 20 - n * n * 10) / (n * n)) * 10;
      return pt;
    }
    var meglio = 0, minimo = Infinity;
    for (var m = 0; m < 8; m++) {
      maschera(m); formato(m);
      var pp = penalita();
      if (pp < minimo) { minimo = pp; meglio = m; }
      maschera(m);
    }
    maschera(meglio); formato(meglio);
    return M;
  }

  function svg(testo, px) {
    var M = crea(testo), n = M.length, q = 4, t = n + 2 * q, d = "";
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (M[y][x]) d += "M" + (x + q) + "," + (y + q) + "h1v1h-1z";
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + t + " " + t + '"' + (px ? ' width="' + px + '" height="' + px + '"' : "") +
      ' shape-rendering="crispEdges" style="background:#fff;border-radius:8px"><rect width="100%" height="100%" fill="#fff"/><path d="' + d + '" fill="#000"/></svg>';
  }

  window.QR = { crea: crea, svg: svg };
})();
