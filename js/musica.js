/* MUSICHE E SUONI in stile quiz televisivo, creati dal browser (Web Audio): composizioni originali,
   nessun file, nessun diritto, funzionano senza internet. Strumenti: ottoni, archi, timpani,
   batteria, campane, con un riverbero da studio.
   MUSICA.suono(tipo)      effetto breve: ok, ko, buzz, tic, conto, fine; buffi: trombone, grilli, rullo;
                           versi dei pulsanti: papera, mucca, gallo, rana, pecora, clacson,
                           fischio, campanello
   MUSICA.campione(f, hz)  una registrazione (js/registra.js)
   MUSICA.brano(nome, id)  "sigla" suona una volta; "attesa", "suspense" e "vittoria" girano
                           finché non si chiede altro; brano(null) = silenzio.
                           Con lo stesso nome e id il brano non riparte. */
(function () {
var ctx = null, mix = null, eco = null, rumore = null, uscitaFx = null;
var uscita = null, attuale = "", timer = null;

function ac() {
  if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); prepara(); }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}
/* catena finale: compressore (suono pieno senza distorsioni) e riverbero */
function prepara() {
  var comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -16; comp.ratio.value = 4; comp.attack.value = .004; comp.release.value = .2;
  var volume = ctx.createGain(); volume.gain.value = .68; /* evita che i colpi più forti gracchino */
  comp.connect(volume); volume.connect(ctx.destination);
  mix = comp;
  var sr = ctx.sampleRate, lung = Math.floor(sr * 2.2), ir = ctx.createBuffer(2, lung, sr), c, i, d;
  for (c = 0; c < 2; c++) { d = ir.getChannelData(c); for (i = 0; i < lung; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / lung, 2.8); }
  var conv = ctx.createConvolver(); conv.buffer = ir;
  var ritorno = ctx.createGain(); ritorno.gain.value = .28;
  eco = ctx.createGain(); eco.connect(conv); conv.connect(ritorno); ritorno.connect(comp);
  rumore = ctx.createBuffer(1, sr * 2, sr); d = rumore.getChannelData(0);
  for (i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
}
/* i browser accendono l'audio solo dopo un tocco sulla pagina */
["pointerdown", "keydown"].forEach(function (e) { document.addEventListener(e, function () { try { ac(); } catch (x) {} }, true); });

function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }

/* volume di una nota: sale in "a" secondi, tiene, poi sfuma in "r" */
function busta(dove, t, a, tenuta, r, vol, riverbero) {
  var g = ctx.createGain();
  g.gain.setValueAtTime(.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + a);
  g.gain.setValueAtTime(vol, t + a + tenuta);
  g.gain.exponentialRampToValueAtTime(.0001, t + a + tenuta + r);
  g.connect(dove);
  if (riverbero) { var s = ctx.createGain(); s.gain.value = riverbero; g.connect(s); s.connect(dove.eco || eco); }
  return g;
}
function osc(onda, freq, stona, t, fine, dove) {
  var o = ctx.createOscillator(); o.type = onda; o.frequency.setValueAtTime(freq, t); o.detune.value = stona;
  o.connect(dove); o.start(t); o.stop(fine); return o;
}
function filtro(tipo, freq, q, dove) {
  var f = ctx.createBiquadFilter(); f.type = tipo; f.frequency.value = freq; f.Q.value = q || .7; f.connect(dove); return f;
}

/* ---------- strumenti ---------- */
function ottoni(d, note, t, dur, vol) {
  note.forEach(function (m) {
    var fine = t + dur + .4;
    var f = filtro("lowpass", 700, .9, busta(d, t, .03, dur, .25, vol, .7));
    f.frequency.setValueAtTime(600, t); f.frequency.linearRampToValueAtTime(3800, t + .07); f.frequency.exponentialRampToValueAtTime(1600, t + dur + .2);
    [-9, 0, 9].forEach(function (s) { osc("sawtooth", hz(m), s, t, fine, f); });
  });
}
function archi(d, note, t, dur, vol) {
  note.forEach(function (m) {
    var fine = t + dur + 1.3;
    var f = filtro("lowpass", 1500, .5, busta(d, t, Math.min(.5, dur / 3), dur * .7, .9, vol, 1));
    [-13, -4, 5, 12].forEach(function (s) { osc("sawtooth", hz(m), s, t, fine, f); });
  });
}
function piano(d, note, t, dur, vol) {
  note.forEach(function (m) {
    var g = busta(d, t, .008, 0, dur, vol, .4);
    osc("triangle", hz(m), 0, t, t + dur + .1, g);
    osc("sine", hz(m) * 2, 3, t, t + dur + .1, g);
  });
}
function basso(d, m, t, dur, vol) {
  var f = filtro("lowpass", 500, 1.2, busta(d, t, .01, dur * .5, dur * .5, vol, 0));
  osc("sawtooth", hz(m), 0, t, t + dur + .2, f);
  osc("sine", hz(m), 0, t, t + dur + .2, f);
}
function campana(d, m, t, dur, vol) {
  [[1, 1], [2.76, .45], [5.4, .2], [2, .3]].forEach(function (p) {
    osc("sine", hz(m) * p[0], 0, t, t + dur + .1, busta(d, t, .004, 0, dur / (p[0] > 2 ? 2 : 1), vol * p[1], .9));
  });
}
function colpo(d, t, da, a, dur, vol, riv) { /* grancassa e timpani */
  var o = osc("sine", da, 0, t, t + dur + .1, busta(d, t, .004, 0, dur, vol, riv || 0));
  o.frequency.exponentialRampToValueAtTime(a, t + dur * .6);
}
function fruscio(d, t, tipo, freq, a, dur, vol, riv) { /* rullante, piatti */
  var s = ctx.createBufferSource(); s.buffer = rumore; s.loop = true;
  s.connect(filtro(tipo, freq, .8, busta(d, t, a, 0, dur, vol, riv || 0)));
  s.start(t, Math.random()); s.stop(t + a + dur + .1);
}
function cassa(d, t, v) { colpo(d, t, 160, 45, .28, .7 * (v || 1)); }
function rullante(d, t, v) { fruscio(d, t, "bandpass", 2200, .002, .16, .35 * (v || 1), .4); colpo(d, t, 220, 130, .09, .18 * (v || 1)); }
function charleston(d, t, v) { fruscio(d, t, "highpass", 7500, .002, .05, .1 * (v || 1)); }
function piatto(d, t, v) { fruscio(d, t, "highpass", 4500, .004, 1.8, .22 * (v || 1), .8); }
function crescendo(d, t, dur, v) { fruscio(d, t, "highpass", 3000, dur, .12, .2 * (v || 1), .5); }
function timpano(d, m, t, v) { colpo(d, t, hz(m) * 1.3, hz(m), .7, .55 * (v || 1), .6); }

/* gong: tante frequenze "stonate" tra loro, a coppie che vibrano, con il colpo di mazza
   e il fruscio metallico che cresce subito dopo */
function gong(d, t) {
  [[1, .34, 4.5], [1.49, .2, 3.8], [2.04, .17, 3.2], [2.61, .12, 2.6], [3.17, .09, 2.1], [4.23, .06, 1.5], [5.41, .04, 1]].forEach(function (p) {
    [-7, 8].forEach(function (s) {
      osc("sine", 98 * p[0], s, t, t + p[2] + .2, busta(d, t, p[0] > 2 ? .09 : .012, 0, p[2], p[1] * .6, .6));
    });
  });
  colpo(d, t, 130, 60, .5, .6, .4);
  fruscio(d, t, "bandpass", 900, .25, 2.2, .12, .8);
}

/* ---------- versi buffi ----------
   voce(): un suono ricco (sega) dentro due "bocche" (filtri): così sembra un verso e non un fischio.
   p = [[secondi, frequenza]…] la melodia; b1 e b2 = risonanze [inizio, fine]; trema = [volte al secondo, quanto] */
function voce(d, t, p, dur, b1, b2, vol, trema) {
  var g = busta(d, t, .02, Math.max(.01, dur - .08), .09, vol, .12), ing = ctx.createGain();
  if (trema) {
    var l = ctx.createOscillator(), q = ctx.createGain(); l.frequency.value = trema[0]; q.gain.value = trema[1];
    ing.gain.value = 1 - trema[1]; l.connect(q); q.connect(ing.gain); l.start(t); l.stop(t + dur + .1);
  }
  [[b1, 1, 5], [b2, .55, 7]].forEach(function (x) {
    var v = ctx.createGain(); v.gain.value = x[1] * 2.2; v.connect(g);
    var fl = filtro("bandpass", x[0][0], x[2], v); fl.frequency.setValueAtTime(x[0][0], t); fl.frequency.linearRampToValueAtTime(x[0][1], t + dur);
    ing.connect(fl);
  });
  [0, 11].forEach(function (s) {
    var o = osc("sawtooth", p[0][1], s, t, t + dur + .1, ing);
    p.slice(1).forEach(function (x) { o.frequency.linearRampToValueAtTime(x[1], t + x[0]); });
  });
}

/* ---------- effetti ---------- */
var EFFETTI = {
  /* un verso per il pulsante di ogni squadra: iniziano subito, durano circa un secondo */
  papera: function (d, t) { [0, .19, .38].forEach(function (x, i) { voce(d, t + x, [[0, 300], [.04, 330], [.15, 215]], .15, [1100, 850], [2300, 1900], .95 - i * .1, [70, .3]); }); },
  mucca: function (d, t) { voce(d, t, [[0, 135], [.25, 175], [.8, 165], [1.15, 115]], 1.15, [260, 520], [650, 1000], .42, [6, .06]); },
  gallo: function (d, t) {
    voce(d, t, [[0, 520], [.1, 640]], .12, [1100, 1300], [2500, 2700], .42);
    voce(d, t + .15, [[0, 640], [.1, 700]], .12, [1100, 1300], [2500, 2700], .42);
    voce(d, t + .3, [[0, 700], [.08, 900], [.22, 880]], .22, [1200, 1700], [2700, 3000], .48);
    voce(d, t + .55, [[0, 800], [.12, 1000], [.4, 900], [.65, 480]], .65, [1500, 1000], [3000, 2400], .5, [22, .12]);
  },
  rana: function (d, t) { [0, .36].forEach(function (x) { voce(d, t + x, [[0, 95], [.12, 130], [.28, 105]], .28, [480, 900], [1500, 1900], .75, [38, .48]); }); },
  pecora: function (d, t) { voce(d, t, [[0, 330], [.15, 390], [.7, 350], [.95, 300]], .95, [750, 650], [1700, 1500], .55, [9, .38]); },
  clacson: function (d, t) {
    [[0, .11], [.17, .45]].forEach(function (x) {
      [65, 69].forEach(function (m) { osc("square", hz(m), 0, t + x[0], t + x[0] + x[1] + .1, filtro("lowpass", 2400, 1, busta(d, t + x[0], .008, x[1], .05, .13, .15))); });
    });
  },
  /* scene di vita: il fischio per strada e il campanello di casa */
  fischio: function (d, t) {
    [[0, .2, [[0, 1250], [.16, 2500], [.2, 2450]]], [.3, .55, [[0, 1300], [.17, 2350], [.32, 2100], [.55, 950]]]].forEach(function (x) {
      var g = busta(d, t + x[0], .02, x[1] - .08, .08, .3, .5), o = osc("sine", x[2][0][1], 0, t + x[0], t + x[0] + x[1] + .1, g);
      x[2].slice(1).forEach(function (p) { o.frequency.linearRampToValueAtTime(p[1], t + x[0] + p[0]); });
      fruscio(d, t + x[0], "bandpass", 2200, .02, x[1], .05, .3); /* il soffio */
    });
  },
  campanello: function (d, t) { campana(d, 76, t, 1, .34); campana(d, 72, t + .38, 1.5, .34); },
  /* la scossa di "Non dirla!": scariche secche e un ronzio che scende */
  scossa: function (d, t) {
    for (var i = 0; i < 9; i++) fruscio(d, t + i * .06, "bandpass", i % 2 ? 4200 : 2600, .002, .05, .9, .1);
    osc("sawtooth", 110, 0, t, t + .7, filtro("lowpass", 1800, 1, busta(d, t, .005, .5, .15, .3, .15))).frequency.linearRampToValueAtTime(55, t + .65);
    cassa(d, t, 1);
  },
  /* trombone triste: quattro note che scendono, l'ultima trema */
  trombone: function (d, t) {
    [[58, 0, .3], [57, .36, .3], [56, .72, .3], [55, 1.08, 1.1]].forEach(function (n, i) {
      var f0 = hz(n[0]), p = i < 3 ? [[0, f0], [n[2], f0 * .985]] : [[0, f0], [.25, f0 * .98], [.4, f0], [.55, f0 * .97], [.7, f0 * .985], [.85, f0 * .95], [1.1, f0 * .84]];
      voce(d, t + n[1], p, n[2], [450, 950], [1100, 1500], .55, i < 3 ? null : [6, .15]);
    });
  },
  grilli: function (d, t) {
    [0, .62, 1.24, 1.86].forEach(function (x, i) {
      for (var k = 0; k < 4; k++) osc("sine", 4300 + (i % 2) * 260, 0, t + x + k * .055, t + x + k * .055 + .06, busta(d, t + x + k * .055, .008, .018, .02, .24, .5));
    });
  },
  rullo: function (d, t) {
    for (var i = 0; i < 26; i++) fruscio(d, t + i * .055, "bandpass", 1900, .003, .07, .1 + i * .008, .2);
    crescendo(d, t, 1.4, .8); cassa(d, t + 1.46, 1.1); piatto(d, t + 1.46, 1);
  },
  buzz: function (d, t) { campana(d, 76, t, 1.1, .3); campana(d, 83, t + .11, 1.3, .3); cassa(d, t, .9); ottoni(d, [64, 71], t, .12, .07); },
  ok: function (d, t) {
    [72, 76, 79, 84].forEach(function (m, i) { campana(d, m, t + i * .075, 1.2, .2); });
    ottoni(d, [60, 67, 72, 76], t + .3, .55, .07); piatto(d, t + .3, .7); timpano(d, 36, t + .3);
  },
  ko: function (d, t) {
    ottoni(d, [46, 52], t, .22, .13); ottoni(d, [43, 49], t + .32, .65, .14);
    timpano(d, 31, t + .32, 1.1);
  },
  /* l'orologio dei 5 secondi per rispondere (Lampo) */
  tick: function (d, t) { colpo(d, t, 2300, 1700, .05, 1.2); fruscio(d, t, "bandpass", 3200, .002, .03, .3, .1); },
  tock: function (d, t) { colpo(d, t, 1500, 1100, .06, 1.2); fruscio(d, t, "bandpass", 2000, .002, .03, .3, .1); },
  tic: function (d, t) { piano(d, [88], t, .12, .18); },
  conto: function (d, t) { colpo(d, t, 130, 50, .2, .7); colpo(d, t + .22, 110, 45, .2, .45); campana(d, 86, t, .25, .1); },
  fine: function (d, t) { gong(d, t); }
};

function suono(tipo) {
  try { ac(); if (EFFETTI[tipo]) EFFETTI[tipo](mix, ctx.currentTime + .02); } catch (e) {}
}

/* ---------- brani: ogni funzione suona il passo i ---------- */
var BRANI = {
  /* sigla d'ingresso: rullata, stacchi di ottoni e colpo finale */
  sigla: { passo: .117, lungo: 34, giro: false, suona: function (d, i, t) {
    if (i === 0) crescendo(d, t, .9, 1);
    if (i < 8) rullante(d, t, .3 + i * .1);
    var stacco = { 8: [62, 65, 69, 74], 11: [62, 65, 69, 74], 14: [64, 67, 72, 76], 18: [65, 69, 72, 77], 21: [65, 69, 72, 77], 24: [67, 71, 74, 79] }[i];
    if (stacco) { ottoni(d, stacco, t, .17, .075); cassa(d, t); piatto(d, t, .35); }
    if (i >= 8 && i < 28) {
      if (i % 4 === 0) cassa(d, t); if (i % 8 === 4) rullante(d, t); if (i % 2 === 0) charleston(d, t);
      basso(d, [38, 50, 38, 45, 41, 53, 43, 55][Math.floor((i - 8) / 2) % 8], t, .11, .2);
    }
    if (i === 26) { crescendo(d, t, .24, 1); timpano(d, 43, t); timpano(d, 43, t + .117, .8); }
    if (i === 28) {
      ottoni(d, [60, 67, 72, 76, 79], t, 1.3, .075); archi(d, [72, 79, 84], t, 1.3, .035);
      basso(d, 36, t, 1.4, .3); timpano(d, 36, t, 1.3); piatto(d, t, 1.2);
    }
    if (i >= 28 && i < 33) campana(d, [84, 88, 91, 96, 100][i - 28], t, .9, .08);
  } },
  /* vittoria: rullo di timpani, fanfara e campane, poi (dal passo 56) una marcia di festa che gira finché resta la classifica */
  vittoria: { passo: .14, lungo: 184, da: 56, giro: true, suona: function (d, i, t) {
    if (i < 8) { timpano(d, 43, t, .25 + i * .09); timpano(d, 43, t + .07, .2 + i * .08); }
    if (i === 0) crescendo(d, t, 1.1, 1.2);
    var f = { 8: [[60, 67, 72], .1], 10: [[60, 67, 72], .1], 12: [[60, 67, 72], .1], 14: [[64, 72, 76], .7], 20: [[65, 72, 77], .7], 26: [[67, 74, 79], .35],
      29: [[65, 72, 77], .12], 30: [[67, 74, 79], .3], 34: [[67, 72, 76, 79, 84], 2.4] }[i];
    if (f) { ottoni(d, f[0], t, f[1], .075); cassa(d, t); basso(d, f[0][0] - 24, t, Math.max(.2, f[1]), .25); }
    if (i === 14 || i === 20 || i === 34) piatto(d, t, 1);
    if (i === 34) { archi(d, [60, 64, 67, 72, 76], t, 3, .03); timpano(d, 36, t, 1.3); }
    if (i >= 14 && i < 34 && i % 2 === 0) { rullante(d, t, .6); charleston(d, t); }
    if (i >= 34 && i < 52) campana(d, [84, 91, 88, 96, 93, 100][i % 6], t, .8, .09 * (1 - (i - 34) / 22));
    if (i < 56) return;
    var n = i - 56, b = Math.floor(n / 16), s = n % 16;
    var acc = [[60, 64, 67], [59, 62, 67], [57, 60, 64], [57, 60, 65], [60, 64, 67], [57, 60, 65], [59, 62, 67], [60, 64, 67]][b];
    var bas = [36, 31, 33, 29, 36, 29, 31, 36][b];
    var mel = [[76, 79, 84, 83, 79], [74, 79, 83, 81, 79], [72, 76, 81, 79, 76], [77, 81, 84, 81, 77],
      [76, 79, 84, 86, 88], [84, 81, 77, 81, 84], [83, 79, 74, 79, 83], [84, 84, 88, 84, 72]][b];
    if (n === 0) piatto(d, t, .8);
    if (s % 8 === 0 || s === 10) cassa(d, t, .8);
    if (s === 4 || s === 12) { rullante(d, t, .7); fruscio(d, t, "bandpass", 1300, .004, .13, .16, .6); } /* rullante e battimani */
    if (s % 2 === 0) charleston(d, t, s % 4 === 2 ? 1 : .6);
    if (s % 4 === 0) basso(d, bas + (s === 8 ? 7 : (s === 12 ? 12 : 0)), t, .32, .24);
    if (s === 2 || s === 6 || s === 10 || s === 14) piano(d, acc, t, .25, .05);
    var m = { 0: 0, 3: 1, 6: 2, 8: 3, 12: 4 }[s];
    if (m != null) { ottoni(d, [mel[m], mel[m] - 12], t, m === 3 || m === 4 ? .38 : .22, .042); if (b > 3) campana(d, mel[m] + 12, t, .6, .05); }
    if (b === 7 && s === 8) crescendo(d, t, 1, .8);
  } },
  /* attesa: ritmo allegro e leggero mentre i giocatori entrano */
  attesa: { passo: .135, lungo: 64, giro: true, suona: function (d, i, t) {
    var b = Math.floor(i / 16), s = i % 16;
    var fond = [36, 33, 29, 31][b], acc = [[60, 64, 67, 71], [60, 64, 67, 69], [60, 64, 65, 69], [59, 62, 65, 67]][b];
    if (s === 0 || s === 7 || s === 10) cassa(d, t, .55);
    if (s === 4 || s === 12) rullante(d, t, .55);
    if (s % 2 === 0) charleston(d, t, s % 4 === 2 ? 1 : .6);
    var l = { 0: 0, 3: 12, 6: 0, 8: 7, 11: 10, 14: 12 }[s];
    if (l != null) basso(d, fond + l, t, .18, .24);
    if (s === 2 || s === 6 || s === 11) piano(d, acc, t, .35, .06);
    if (b % 2 === 1 && (s === 0 || s === 3 || s === 8)) campana(d, acc[s === 0 ? 2 : (s === 3 ? 3 : 1)] + 12, t, .5, .06);
  } },
  /* suspense: battito del cuore, archi bassi che salgono, rintocchi lontani */
  suspense: { passo: .25, lungo: 64, giro: true, suona: function (d, i, t) {
    var b = Math.floor(i / 16), s = i % 16, sale = [0, 1, 3, 4][b];
    if (s % 4 === 0) { colpo(d, t, 120, 42, .3, .6); colpo(d, t + .19, 100, 40, .25, .35); }
    if (s === 0) { archi(d, [38 + sale, 45 + sale, 50 + sale, 53 + sale], t, 4, .032); basso(d, 26 + sale, t, 3.6, .14); }
    piano(d, [[62, 69, 74, 69][i % 4] + sale], t, .2, s % 4 === 0 ? .09 : .045);
    if (s === 6 || s === 14) charleston(d, t, .7);
    if (s === 8) campana(d, 81 + sale, t, 1.6, .06);
    if (b === 3 && s === 8) crescendo(d, t, 1.9, .7);
  } }
};

function ferma() {
  clearInterval(timer); timer = null;
  if (uscita) {
    var u = uscita; uscita = null;
    [u, u.eco].forEach(function (g) { g.gain.setTargetAtTime(0, ctx.currentTime, .07); }); /* sfuma */
    setTimeout(function () { u.disconnect(); u.eco.disconnect(); }, 600);
  }
}

function brano(nome, id) {
  var chiave = nome ? nome + "|" + (id || "") : "";
  if (chiave === attuale) return;
  try {
    ferma(); attuale = chiave;
    var b = BRANI[nome]; if (!b) return;
    ac();
    /* ogni brano ha il suo volume e il suo invio al riverbero, così si può spegnere da solo */
    uscita = ctx.createGain(); uscita.gain.value = .65; uscita.connect(mix);
    uscita.eco = ctx.createGain(); uscita.eco.gain.value = .65; uscita.eco.connect(eco);
    var i = 0, t = ctx.currentTime + .08;
    var avanti = function () {
      /* se la pagina era in pausa non recuperiamo tutte le note saltate */
      if (t < ctx.currentTime - .5) t = ctx.currentTime + .05;
      while (uscita && t < ctx.currentTime + .5) {
        if (i >= b.lungo) { if (!b.giro) { clearInterval(timer); timer = null; return; } i = b.da || 0; }
        b.suona(uscita, i, t); i++; t += b.passo;
      }
    };
    timer = setInterval(avanti, 100); avanti();
  } catch (e) {}
}

function campione(f, hz) {
  try {
    ac(); var b = ctx.createBuffer(1, f.length, hz), s = ctx.createBufferSource(), g = ctx.createGain();
    b.getChannelData(0).set(f); s.buffer = b; g.gain.value = .9; s.connect(g); g.connect(mix); s.start();
  } catch (e) {}
}
window.MUSICA = { suono: suono, campione: campione, brano: brano, attuale: function () { return attuale; } };
})();
