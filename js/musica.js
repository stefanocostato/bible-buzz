/* MUSICHE E SUONI creati dal browser (Web Audio): nessun file, nessun diritto, funzionano senza internet.
   MUSICA.suono(tipo)      effetto breve: ok, ko, buzz, tic, conto, fine
   MUSICA.brano(nome, id)  "sigla" e "vittoria" suonano una volta; "attesa" e "suspense" girano
                           finché non si chiede altro; brano(null) = silenzio.
                           Con lo stesso nome e id il brano non riparte. */
(function () {
var ctx = null, uscita = null, attuale = "", timer = null;

function ac() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}
/* i browser accendono l'audio solo dopo un tocco sulla pagina */
["pointerdown", "keydown"].forEach(function (e) { document.addEventListener(e, function () { try { ac(); } catch (x) {} }, true); });

function hz(midi) { return 440 * Math.pow(2, (midi - 69) / 12); }

function nota(dove, onda, midi, t, durata, vol) {
  var o = ctx.createOscillator(), g = ctx.createGain();
  o.type = onda; o.frequency.value = hz(midi);
  g.gain.setValueAtTime(.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + .015);
  g.gain.exponentialRampToValueAtTime(.0001, t + durata);
  o.connect(g); g.connect(dove); o.start(t); o.stop(t + durata + .05);
}

/* effetti: [nota MIDI, ritardo, durata, onda, volume] */
var EFFETTI = {
  ok: [[76, 0, .14, "triangle", .25], [81, .1, .14, "triangle", .25], [88, .2, .4, "triangle", .25]],
  ko: [[52, 0, .22, "sawtooth", .2], [46, .2, .5, "sawtooth", .2]],
  buzz: [[81, 0, .1, "square", .18], [88, .09, .28, "square", .18]],
  tic: [[84, 0, .06, "triangle", .2]],
  conto: [[88, 0, .1, "square", .12]],
  fine: [[72, 0, .2, "square", .14], [67, .2, .2, "square", .14], [60, .4, .7, "square", .14], [48, .4, .7, "triangle", .25]]
};

function suono(tipo) {
  try {
    ac();
    var t = ctx.currentTime;
    (EFFETTI[tipo] || []).forEach(function (n) { nota(ctx.destination, n[3], n[0], t + n[1], n[2], n[4]); });
  } catch (e) {}
}

/* brani: un passo è una croma; ogni funzione suona le note del passo i */
var BRANI = {
  sigla: { passo: .16, lungo: 18, giro: false, suona: function (d, i, t) {
    var m = { 0: 67, 1: 72, 2: 76, 3: 79, 5: 76, 6: 79, 8: 84 }[i];
    if (m) { var l = i === 8 ? 1.2 : .22; nota(d, "square", m, t, l, .11); nota(d, "triangle", m - 12, t, l, .16); }
    var b = { 0: 48, 3: 55, 6: 55, 8: 48 }[i];
    if (b) nota(d, "triangle", b, t, i === 8 ? 1.3 : .35, .3);
    if (i === 8) { nota(d, "square", 76, t, 1.2, .07); nota(d, "square", 79, t, 1.2, .07); }
  } },
  vittoria: { passo: .15, lungo: 34, giro: false, suona: function (d, i, t) {
    var m = { 0: 72, 1: 72, 2: 72, 3: 72, 6: 68, 9: 70, 12: 72, 14: 70, 15: 72, 20: 76, 22: 79, 24: 84 }[i];
    if (m) { var l = i === 24 ? 1.8 : (i < 3 ? .12 : .4); nota(d, "square", m, t, l, .12); nota(d, "triangle", m - 12, t, l, .18); }
    var b = { 3: 48, 6: 44, 9: 46, 12: 48, 20: 43, 24: 48 }[i];
    if (b) nota(d, "triangle", b, t, i === 24 ? 1.9 : .5, .3);
    if (i >= 24 && i < 32) nota(d, "triangle", [84, 88, 91, 96][i % 4], t, .2, .09);
  } },
  attesa: { passo: .24, lungo: 32, giro: true, suona: function (d, i, t) {
    var accordo = [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]][Math.floor(i / 8)];
    nota(d, "triangle", accordo[[0, 1, 2, 1, 0, 2, 1, 2][i % 8]] + 12, t, .22, .14);
    if (i % 4 === 0) nota(d, "triangle", accordo[0] - 12, t, .6, .22);
    if (i % 4 === 2) nota(d, "square", accordo[2] + 12, t, .1, .03);
  } },
  suspense: { passo: .3, lungo: 32, giro: true, suona: function (d, i, t) {
    var basso = i < 16 ? 45 : (i < 24 ? 41 : 44);
    nota(d, "triangle", basso + (i % 2 ? 12 : 0), t, .24, i % 2 ? .1 : .26);
    if (i % 8 === 0) { nota(d, "sine", basso + 24, t, 2.2, .09); nota(d, "sine", basso + 31, t, 2.2, .06); }
    if (i % 4 === 2) nota(d, "sine", [81, 84, 83, 80][Math.floor(i / 8)], t, .35, .07);
  } }
};

function ferma() {
  clearInterval(timer); timer = null;
  if (uscita) {
    var u = uscita; uscita = null;
    u.gain.setTargetAtTime(0, ctx.currentTime, .05); /* sfuma */
    setTimeout(function () { u.disconnect(); }, 400);
  }
}

function brano(nome, id) {
  var chiave = nome ? nome + "|" + (id || "") : "";
  if (chiave === attuale) return;
  try {
    ferma(); attuale = chiave;
    var b = BRANI[nome]; if (!b) return;
    ac();
    uscita = ctx.createGain(); uscita.gain.value = .55; uscita.connect(ctx.destination);
    var i = 0, t = ctx.currentTime + .08;
    var avanti = function () {
      /* se la pagina era in pausa non recuperiamo tutte le note saltate */
      if (t < ctx.currentTime - .5) t = ctx.currentTime + .05;
      while (uscita && t < ctx.currentTime + .4) {
        if (i >= b.lungo) { if (!b.giro) { clearInterval(timer); timer = null; return; } i = 0; }
        b.suona(uscita, i, t); i++; t += b.passo;
      }
    };
    timer = setInterval(avanti, 100); avanti();
  } catch (e) {}
}

window.MUSICA = { suono: suono, brano: brano, attuale: function () { return attuale; } };
})();
