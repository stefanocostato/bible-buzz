/* Funzioni comuni all'app e alle card stampabili. Non serve modificarlo. */
(function () {
  var LIBRI = ["Genesi","Esodo","Levitico","Numeri","Deuteronomio","Giosuè","Giudici","Rut",
    "1 Samuele","2 Samuele","1 Re","2 Re","1 Cronache","2 Cronache","Esdra","Neemia","Ester",
    "Giobbe","Salmi","Proverbi","Ecclesiaste","Cantico dei Cantici","Isaia","Geremia",
    "Lamentazioni","Ezechiele","Daniele","Osea","Gioele","Amos","Abdia","Giona","Michea","Naum",
    "Abacuc","Sofonia","Aggeo","Zaccaria","Malachia","Matteo","Marco","Luca","Giovanni","Atti",
    "Romani","1 Corinti","2 Corinti","Galati","Efesini","Filippesi","Colossesi",
    "1 Tessalonicesi","2 Tessalonicesi","1 Timoteo","2 Timoteo","Tito","Filemone","Ebrei",
    "Giacomo","1 Pietro","2 Pietro","1 Giovanni","2 Giovanni","3 Giovanni","Giuda","Rivelazione"];
  var NUM = {};
  LIBRI.forEach(function (n, i) { NUM[n.toLowerCase()] = i + 1; });
  NUM["salmo"] = 19; NUM["cantico"] = 22; NUM["apocalisse"] = 66;

  /* "1 Samuele 17:34-36; 18:1" -> link al capitolo su wol.jw.org (TNM, italiano) */
  function linkWol(rif) {
    var m = /^(.+?)\s+(\d+):(\d+)/.exec(String(rif || "").split(";")[0].trim());
    if (!m) return null;
    var b = NUM[m[1].toLowerCase()];
    if (!b) return null;
    return "https://wol.jw.org/it/wol/b/r6/lp-i/nwtsty/" + b + "/" + m[2] +
      "#study=discover&v=" + b + ":" + m[2] + ":" + m[3];
  }

  /* domande di una certa serata (+ riserve se richiesto) */
  function perSerata(lista, serata, conRiserve) {
    return (lista || []).filter(function (x) {
      return String(x.serata) === String(serata) || (conRiserve && String(x.serata) === "R");
    });
  }

  /* elenco delle serate disponibili nell'archivio */
  function serate(G) {
    var s = {};
    ["chiSono","ruota","scala","contrario","finale","lampo","tuttoONiente"].forEach(function (k) {
      (G[k] || []).forEach(function (x) { if (String(x.serata) !== "R") s[x.serata] = 1; });
    });
    return Object.keys(s).sort(function (a, b) { return a - b; });
  }

  /* mescola in modo sempre uguale (stessa domanda -> stesso ordine) */
  function mescolaFisso(arr, seme) {
    var a = arr.slice(), h = 0, s = String(seme);
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    for (var j = a.length - 1; j > 0; j--) {
      h = (h * 1103515245 + 12345) >>> 0;
      h = (h ^ (h >>> 15)) >>> 0; /* usa i bit alti: quelli bassi del generatore si alternano sempre */
      var k = Math.floor(h / 4294967296 * (j + 1)), t = a[j]; a[j] = a[k]; a[k] = t;
    }
    return a;
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  window.SB = { linkWol: linkWol, perSerata: perSerata, serate: serate, mescolaFisso: mescolaFisso, esc: esc };
})();
