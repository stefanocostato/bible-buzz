/* REGISTRA IL TUO PULSANTE: ogni squadra registra con il microfono il suono del suo BUZZ (urlo, starnuto, coro…).
   Si usa dal telefono del caposquadra (buzzer.html), da quello di ogni giocatore del Quiz per tutti (giocatore.html)
   e dallo schermo del gioco (index.html). Sui telefoni (pronti: true) si può anche scegliere un suono pronto (REG.VERSI).
   REG.puo()            il microfono si può usare? I browser lo permettono solo sulle pagine https (versione online)
                        e su localhost (il PC del gioco): non dai telefoni collegati al server Wi-Fi (http).
   REG.apri({ titolo, intro, pronti, manda(valore, id) })   apre il riquadro; manda = "Usa questo" (registrazione o nome del suono pronto)
   REG.arrivato(id)     lo schermo del gioco ha ricevuto la registrazione
   REG.chiudi()         chiude (es. quando parte una domanda) e spegne il microfono
   REG.valido(testo) / REG.campioni(testo)  la registrazione è un testo: 2,5 s al massimo, mono, 16000 Hz, 8 bit (mu-law),
                        in base64 (al massimo circa 53 KB): così si sente su ogni telefono e computer, qualunque formato registri. */
(function () {
var HZ = 16000, SEC = 2.5, MAX = 60000;
var VERSI = { papera: "🦆 Papera", mucca: "🐮 Mucca", gallo: "🐓 Gallo", rana: "🐸 Rana", pecora: "🐑 Pecora", clacson: "🚗 Clacson", fischio: "😗 Fischio", campanello: "🚪 Campanello",
  sorpresa: "🎲 A sorpresa, ogni volta diverso", buzz: "🔔 Suono normale" };
var box = null, op = null, flusso = null, reg = null, pronto = null, ac = null, inviato = null, attesaT = null, giro = 0;

function puo() { return !!(window.isSecureContext && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder); }

/* ---------- da suono a testo e ritorno ---------- */
function mu(x) { var s = x < 0 ? 0 : 128, a = Math.min(1, Math.abs(x)); return s | Math.round(Math.log(1 + 255 * a) / Math.log(256) * 127); }
function mu1(b) { var a = (Math.pow(256, (b & 127) / 127) - 1) / 255; return b & 128 ? a : -a; }
function testo(f) { var s = ""; for (var i = 0; i < f.length; i++) s += String.fromCharCode(mu(f[i])); return btoa(s); }
function campioni(t) { var s = atob(t), f = new Float32Array(s.length); for (var i = 0; i < s.length; i++) f[i] = mu1(s.charCodeAt(i)); return f; }
function valido(t) { return typeof t === "string" && t.length > 400 && t.length <= MAX && t.length % 4 === 0 && /^[A-Za-z0-9+\/]+={0,2}$/.test(t); }

/* mono a 16000 Hz, senza il silenzio all'inizio e alla fine (il pulsante deve suonare subito), al volume giusto */
function prepara(b) {
  var n = Math.floor(b.duration * HZ), passo = b.sampleRate / HZ, f = new Float32Array(n), i, j, c, picco = 0;
  for (c = 0; c < b.numberOfChannels; c++) {
    var d = b.getChannelData(c);
    for (i = 0; i < n; i++) { var da = Math.floor(i * passo), a = Math.max(da + 1, Math.floor((i + 1) * passo)), s = 0; for (j = da; j < a && j < d.length; j++) s += d[j]; f[i] += s / (a - da) / b.numberOfChannels; }
  }
  for (i = 0; i < n; i++) picco = Math.max(picco, Math.abs(f[i]));
  if (picco < .01) return null;
  var soglia = picco * .08, x = 0, y = n - 1;
  while (x < n && Math.abs(f[x]) < soglia) x++;
  while (y > x && Math.abs(f[y]) < soglia) y--;
  x = Math.max(0, x - HZ * .03); y = Math.min(n, y + HZ * .12);
  var r = f.slice(x, Math.min(y, x + HZ * SEC)), sf = Math.min(HZ * .01, r.length / 4);
  if (r.length < HZ * .06) return null;
  for (i = 0; i < r.length; i++) r[i] *= .9 / picco * Math.min(1, i / sf, (r.length - 1 - i) / sf);
  return r;
}
function ctx() { if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume(); return ac; }
function ascolta() {
  if (VERSI[pronto]) { if (window.MUSICA && pronto !== "sorpresa") MUSICA.suono(pronto); return; }
  var f = campioni(pronto), b = ctx().createBuffer(1, f.length, HZ), s = ac.createBufferSource();
  b.getChannelData(0).set(f); s.buffer = b; s.connect(ac.destination); s.start();
}

/* ---------- riquadro ---------- */
var STILE = "#reg{position:fixed;inset:0;z-index:200;background:rgba(8,6,30,.94);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:.9rem;padding:1.2rem;text-align:center;overflow:auto;font-size:1.1rem}" +
  "#reg h2{margin:0;font-size:1.6rem}#reg p{margin:0;max-width:26rem;line-height:1.4}#reg button{font:inherit;font-weight:800;font-size:1.2rem;border:0;border-radius:16px;padding:.8em 1.3em;color:#fff;background:#3a2f8f;cursor:pointer}" +
  "#reg .ros{background:#e0293e;font-size:1.5rem}#reg .ver{background:#2ecc71;color:#06210f}#reg .no{background:none;font-weight:400;text-decoration:underline;font-size:1rem}" +
  "#reg .pr{display:grid;grid-template-columns:1fr 1fr;gap:.6rem;width:100%;max-width:26rem}#reg .pr button{font-size:1rem;padding:.7em .4em}" +
  "#reg .on{width:7rem;height:7rem;border-radius:50%;background:#e0293e;animation:regp .5s infinite alternate}@keyframes regp{to{transform:scale(1.15)}}";
function vista(html) { if (box) box.innerHTML = "<h2>" + op.titolo + "</h2>" + html + "<button class='no' data-r='chiudi'>" + (op.pronti ? "Lascia così" : "Chiudi") + "</button>"; }
function inizio(avviso) {
  if (op.pronti) return vista((avviso ? "<p><b>" + avviso + "</b></p>" : "") + "<p>" + op.intro + "</p>" +
    (puo() ? "<button class='ros' data-r='via'>🎤 Registra il tuo</button><p>oppure scegline uno pronto:</p>" : "") +
    "<div class='pr'>" + Object.keys(VERSI).map(function (k) { return "<button data-r='pronto' data-k='" + k + "'>" + VERSI[k].split(",")[0] + "</button>"; }).join("") + "</div>" +
    (puo() ? "" : "<p><small>Con il gioco in Wi-Fi il telefono non può registrare: si può solo giocando online.</small></p>"));
  if (!puo()) return vista("<p>Con il gioco in <b>Wi-Fi</b> il telefono non può usare il microfono in questa pagina.</p><p>Registrate dal <b>PC del gioco</b>: nella schermata iniziale c’è il pulsante 🎤 della vostra squadra.</p>");
  vista((avviso ? "<p><b>" + avviso + "</b></p>" : "") + "<p>Quando premerete BUZZ si sentirà la vostra voce!</p><p>Idee: un urlo in dialetto, uno starnuto, una risata, il nome della squadra in coro…</p><button class='ros' data-r='via'>🎤 Registra</button>");
}
function fermaMic() { if (flusso) flusso.getTracks().forEach(function (t) { t.stop(); }); flusso = null; }
function via() {
  var g = ++giro; ctx();
  vista("<p>Permetti l’uso del microfono…</p>");
  navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: true } }).then(function (s) {
    if (g !== giro || !box) { s.getTracks().forEach(function (t) { t.stop(); }); return; }
    flusso = s; var pezzi = [];
    reg = new MediaRecorder(s);
    reg.ondataavailable = function (e) { if (e.data && e.data.size) pezzi.push(e.data); };
    reg.onstop = function () {
      fermaMic(); if (g !== giro || !box) return;
      new Blob(pezzi, { type: reg.mimeType }).arrayBuffer().then(function (a) { return new Promise(function (ok, ko) { ctx().decodeAudioData(a, ok, ko); }); }).then(function (b) {
        if (g !== giro || !box) return;
        var f = prepara(b); if (!f) return inizio("Non ho sentito niente: riprova più vicino al microfono.");
        pronto = testo(f); fatto(); ascolta();
      }).catch(function () { if (g === giro && box) inizio("Non ci sono riuscito: riprova."); });
    };
    reg.start();
    vista("<div class='on'></div><p><b>ORA! Fate il vostro suono</b></p>");
    var r = reg; setTimeout(function () { if (r.state !== "inactive") r.stop(); }, SEC * 1000);
  }).catch(function () { if (g === giro && box) inizio("Il microfono non è permesso: consentilo nelle impostazioni del browser e riprova."); });
}
function fatto(avviso) {
  vista((avviso ? "<p><b>" + avviso + "</b></p>" : "<p>" + (VERSI[pronto] || "Ecco come suona:") + "</p>") + "<button data-r='ascolta'>▶ Riascolta</button><button class='ver' data-r='usa'>✔ Usa questo</button>" + (VERSI[pronto] ? "" : "<button data-r='via'>↺ Rifai</button>") + (op.pronti ? "<button data-r='altri'>← Scegli un altro</button>" : ""));
}
function tocco(e) {
  var b = e.target.closest("[data-r]"); if (!b) return;
  var r = b.getAttribute("data-r");
  if (r === "chiudi") chiudi();
  else if (r === "via") via();
  else if (r === "pronto") { pronto = b.getAttribute("data-k"); fatto(); ascolta(); }
  else if (r === "altri") inizio();
  else if (r === "ascolta") ascolta();
  else if (r === "usa" && pronto) {
    inviato = Math.random().toString(36).slice(2, 10); vista("<p>Invio…</p>");
    clearTimeout(attesaT); attesaT = setTimeout(function () { if (inviato && box) { inviato = null; fatto("Non è arrivato allo schermo del gioco: riprova."); } }, 10000);
    op.manda(pronto, inviato);
  }
}
function apri(o) {
  chiudi(); op = o; pronto = null; inviato = null;
  if (!document.getElementById("reg-st")) { var st = document.createElement("style"); st.id = "reg-st"; st.textContent = STILE; document.head.appendChild(st); }
  box = document.createElement("div"); box.id = "reg"; box.addEventListener("click", tocco); document.body.appendChild(box); inizio();
}
function arrivato(id) {
  if (!box || !inviato || id !== inviato) return;
  inviato = null; clearTimeout(attesaT); vista("<h2>✔</h2><p><b>Fatto! Questo è il " + (op.mio || "suono del vostro pulsante") + ".</b></p>");
  attesaT = setTimeout(chiudi, 2000);
}
function chiudi() {
  giro++; clearTimeout(attesaT); inviato = null;
  if (reg && reg.state !== "inactive") try { reg.stop(); } catch (e) {}
  fermaMic(); if (box) box.remove(); box = null;
}
window.REG = { HZ: HZ, VERSI: VERSI, aperto: function () { return !!box; }, puo: puo, apri: apri, arrivato: arrivato, chiudi: chiudi, valido: valido, campioni: campioni };
})();
