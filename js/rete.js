/* Collegamento tra lo schermo del gioco e i telefoni. Due modi:
   - "locale": il server Wi-Fi (server.py, AVVIA BIBLE BUZZ.bat). Si usa sempre se c'è.
   - "online": Firebase Realtime Database via internet (pagine su GitHub Pages).
     Serve l'indirizzo del database in js/firebase-config.js. Ogni serata ha una
     "stanza" (codice di 4 lettere) e una chiave segreta per TV e telecomando.
   Se non c'è né l'uno né l'altro il gioco funziona lo stesso, senza telefoni. */
(function () {
  var R = { online: false, conn: false, off: 0, on: {}, es: null, modo: "", stanza: "", chiave: "" };
  var SQUADRE = ["A", "B", "C", "D"];

  R.ora = function () { return Date.now() + R.off; };

  function getJSON(url, ms) {
    var ctl = window.AbortController ? new AbortController() : null;
    var tm = ctl && ms ? setTimeout(function () { ctl.abort(); }, ms) : null;
    return fetch(url, { cache: "no-store", signal: ctl ? ctl.signal : undefined }).then(function (r) {
      clearTimeout(tm);
      if (!r.ok) throw new Error(r.status);
      return r.json();
    });
  }
  function conn(on) { if (on !== R.conn) { R.conn = on; if (R.on.conn) R.on.conn(on); } }

  /* ================= MODO LOCALE (server.py) ================= */

  /* allinea l'orologio a quello del server (tablet, TV e telefoni
     possono avere l'ora diversa di qualche secondo) */
  function sincronizza() {
    var t0 = Date.now();
    return getJSON("/api/ora", 2500).then(function (d) {
      var t1 = Date.now();
      if (typeof d.t !== "number") throw new Error("no");
      R.off = d.t - (t0 + t1) / 2;
      return true;
    });
  }

  var ruolo = "cap", extra = "";
  function apri() {
    if (R.es) { try { R.es.close(); } catch (e) {} }
    var es = new EventSource("/api/eventi?ruolo=" + ruolo + extra);
    R.es = es;
    R.ultimo = Date.now();
    es.onopen = function () { R.ultimo = Date.now(); R.conn = true; if (R.on.conn) R.on.conn(true); };
    es.onerror = function () {
      R.conn = false; if (R.on.conn) R.on.conn(false);
      /* se il browser rinuncia a ricollegarsi (succede sui telefoni), riprova noi */
      if (es.readyState === 2 && R.es === es && R.online) setTimeout(function () { if (R.es === es && R.online) apri(); }, 2000);
    };
    es.addEventListener("ping", function () { R.ultimo = Date.now(); });
    /* un altro schermo del gioco si è collegato dopo di noi: questa pagina smette di comandare */
    es.addEventListener("sostituito", function () {
      try { es.close(); } catch (x) {}
      R.online = false; R.conn = false;
      if (R.on.sostituito) R.on.sostituito();
    });
    ["stato", "pub", "buzz", "cmd"].forEach(function (t) {
      es.addEventListener(t, function (e) {
        R.ultimo = Date.now();
        var d; try { d = JSON.parse(e.data); } catch (x) { return; }
        if (R.on[t]) R.on[t](d);
      });
    });
  }

  function avviaLocale(fatto) {
    R.online = true; R.modo = "locale";
    apri();
    setInterval(function () { sincronizza().catch(function () {}); }, 30000);
    /* il server manda un "ping" ogni 15 s: se tace da più di 35 s il collegamento è morto
       (telefono in standby, server riavviato…) e lo riapriamo */
    setInterval(function () { if (R.online && Date.now() - R.ultimo > 35000) apri(); }, 5000);
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && R.online && Date.now() - R.ultimo > 20000) apri();
    });
    if (fatto) fatto(true);
  }

  /* ================= MODO ONLINE (Firebase) ================= */

  var FB = String(window.BB_FIREBASE || "").trim().replace(/\/+$/, "");
  var cid = Math.random().toString(36).slice(2, 10); /* questo dispositivo */
  var override = true; /* PUT/DELETE come POST: niente richieste "preflight", più veloce */
  var flussi = [], riapriT = null;
  var mem = { buzz: { id: 0, aperto: false, escluse: [], primo: null, t: 0 } };
  var visti = {};

  function urlFB(p) { return FB + "/stanze/" + R.stanza + "/" + p + ".json"; }
  function fb(metodo, p, corpo) {
    var u = urlFB(p), o = { method: metodo, cache: "no-store" };
    if (corpo !== undefined) o.body = JSON.stringify(corpo);
    if (override && metodo !== "GET" && metodo !== "POST") { u += "?x-http-method-override=" + metodo; o.method = "POST"; }
    return fetch(u, o).then(function (r) {
      if (!r.ok) {
        if (o.method !== metodo && (r.status === 400 || r.status === 405)) { override = false; return fb(metodo, p, corpo); }
        throw new Error(r.status);
      }
      return r.json();
    });
  }
  function niente() {}

  /* scritture in fila per ogni percorso: parte solo l'ultima versione, mai due insieme
     (così uno stato vecchio non può arrivare dopo uno nuovo) */
  var scr = {};
  function scrivi(p, val) {
    var w = scr[p] || (scr[p] = { volo: false, dopo: undefined });
    w.dopo = val;
    if (!w.volo) vai(p);
  }
  function vai(p) {
    var w = scr[p]; if (w.dopo === undefined) return;
    var v = w.dopo; w.dopo = undefined; w.volo = true;
    fb("PUT", p, v).catch(function () {
      if (w.dopo === undefined) w.dopo = v; /* non è arrivata: si riprova tra poco */
      return new Promise(function (ok) { setTimeout(ok, 1500); });
    }).then(function () { w.volo = false; vai(p); });
  }
  function aggiungi(p, d) { return fb("POST", p, { d: JSON.stringify(d), t: { ".sv": "timestamp" } }).catch(function () { return null; }); }

  function sincronizzaOnline() {
    var t0 = Date.now();
    return fb("PUT", "ora/" + cid, { ".sv": "timestamp" }).then(function (t) {
      return typeof t === "number" ? t : fb("GET", "ora/" + cid);
    }).then(function (t) {
      var t1 = Date.now();
      if (typeof t !== "number") throw new Error("no");
      R.off = t - (t0 + t1) / 2;
      return true;
    });
  }

  /* legge un nodo e lo segue in tempo reale (EventSource sul REST di Firebase) */
  function ascolta(p, f) {
    var es = new EventSource(urlFB(p));
    function arriva(e, patch) {
      R.ultimo = Date.now();
      var d; try { d = JSON.parse(e.data); } catch (x) { return; }
      if (d && typeof d.path === "string") f(d.path, d.data, patch);
    }
    es.addEventListener("put", function (e) { arriva(e, false); });
    es.addEventListener("patch", function (e) { arriva(e, true); });
    es.addEventListener("keep-alive", function () { R.ultimo = Date.now(); });
    es.addEventListener("cancel", function () { avviso("Il database ha rifiutato il collegamento: controlla le regole di Firebase (vedi VERSIONE ONLINE.md)."); });
    es.onopen = function () { R.ultimo = Date.now(); statoFlussi(); };
    es.onerror = function () {
      statoFlussi();
      if (es.readyState === 2 && R.online && flussi.indexOf(es) >= 0) { clearTimeout(riapriT); riapriT = setTimeout(apriOnline, 2000); }
    };
    flussi.push(es);
  }
  function statoFlussi() { conn(flussi.length > 0 && flussi.every(function (es) { return es.readyState === 1; })); }

  /* Struttura della stanza (un solo collegamento in ascolto per pagina: i browser ne
     permettono pochi verso lo stesso sito):
       giu/pub, giu/buzz   -> dallo schermo del gioco ai capisquadra (testo JSON)
       priv_<chiave>/stato -> stato completo per TV e telecomando
       su/premi, su/cmd    -> dai telefoni allo schermo del gioco (si cancellano dopo l'uso)
       su/cond             -> quale schermo del gioco comanda la stanza
     I nodi sono salvati come testo JSON: Firebase cancellerebbe liste vuote e valori null. */
  function consegna(nome, data) {
    if (typeof data !== "string") return;
    var d; try { d = JSON.parse(data); } catch (x) { return; }
    if (nome === "buzz" && ruolo !== "cond") mem.buzz = d;
    if (R.on[nome]) R.on[nome](d);
  }
  function parti(path) { return path.split("/").filter(Boolean); }
  /* messaggi dai telefoni (pulsanti premuti, comandi): ognuno si usa una volta e si cancella */
  function messaggi(nodo, voci, vecchie) {
    if (!voci || typeof voci !== "object") return;
    Object.keys(voci).sort().forEach(function (k) {
      var v = voci[k];
      if (!v || visti[nodo + k]) return;
      visti[nodo + k] = 1;
      fb("DELETE", "su/" + nodo + "/" + k).catch(niente);
      /* al primo collegamento possono esserci messaggi vecchi: valgono solo quelli recenti */
      if (vecchie && !(typeof v.t === "number" && v.t > R.ora() - 10000)) return;
      var d; try { d = JSON.parse(v.d); } catch (x) { return; }
      if (d && typeof d === "object") { d.t = v.t; (nodo === "premi" ? premuto : comando)(d); }
    });
  }
  function condCambia(id) {
    if (typeof id !== "string" || id === cid || !R.online) return;
    R.online = false; flussi.forEach(function (es) { try { es.close(); } catch (x) {} }); flussi = []; conn(false);
    if (R.on.sostituito) R.on.sostituito();
  }
  function arrivaSu(path, data) {
    var p = parti(path);
    if (!p.length) {
      data = data || {};
      condCambia(data.cond);
      messaggi("premi", data.premi, true); messaggi("cmd", data.cmd, true);
      return;
    }
    if (p[0] === "cond") condCambia(data);
    else if (p[0] === "premi" || p[0] === "cmd") {
      var voci = {};
      if (p.length === 1) voci = data; else voci[p[1]] = data;
      messaggi(p[0], voci, false);
    }
  }
  function arrivaGiu(path, data) {
    var p = parti(path);
    if (!p.length) { if (data) { consegna("pub", data.pub); consegna("buzz", data.buzz); } return; }
    if (p.length === 1 && (p[0] === "pub" || p[0] === "buzz")) consegna(p[0], data);
  }
  /* il primo che preme: arbitra lo schermo del gioco, nell'ordine in cui Firebase li ha ricevuti */
  function premuto(d) {
    var b = mem.buzz;
    if (b.aperto && SQUADRE.indexOf(d.sq) >= 0 && b.escluse.indexOf(d.sq) < 0 && d.id === b.id) {
      b.aperto = false; b.primo = d.sq; b.t = R.ora();
      scrivi("giu/buzz", JSON.stringify(b));
      if (R.on.buzz) R.on.buzz(JSON.parse(JSON.stringify(b)));
    }
  }
  function comando(d) {
    if (SQUADRE.indexOf(d.sq) >= 0 || (d.tipo === "az" && typeof d.a === "string") ||
        ((d.tipo === "qtEntra" || d.tipo === "qtRisp") && typeof d.pid === "string")) { if (R.on.cmd) R.on.cmd(d); }
  }

  function apriOnline() {
    flussi.forEach(function (es) { try { es.close(); } catch (x) {} });
    flussi = []; R.ultimo = Date.now();
    if (!R.online) return;
    if (ruolo === "cond") ascolta("su", arrivaSu); /* un solo schermo del gioco per stanza: l'ultimo aperto vince (su/cond) */
    else if (ruolo === "cap") ascolta("giu", arrivaGiu);
    else ascolta("priv_" + R.chiave + "/stato", function (path, data) { if (path === "/") consegna("stato", data); });
  }

  function squadraDa(ex) { var m = /sq=([A-D])/.exec(ex || ""); return m ? m[1] : ""; }
  var presSq = "";
  function presenza() {
    if (!R.online || R.modo !== "online" || ruolo !== "cap") return;
    var q = squadraDa(extra);
    if (presSq && presSq !== q) fb("DELETE", "presenze/" + presSq + "/" + cid).catch(niente);
    presSq = q;
    if (q) fb("PUT", "presenze/" + q + "/" + cid, { ".sv": "timestamp" }).catch(niente);
  }

  function nuovoCodice() {
    var L = "ABCDEFGHJKLMNPQRSTUVWXYZ", s = "";
    for (var i = 0; i < 4; i++) s += L[Math.floor(Math.random() * L.length)];
    return s;
  }
  function leggi(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }
  function metti(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* la stanza: lo schermo del gioco la crea (e la ricorda); i telefoni la prendono dal link */
  function trovaStanza() {
    if (ruolo === "cond") {
      var st = leggi("bibleBuzz.stanza");
      if (!st || !st.s || !st.k) { st = { s: nuovoCodice(), k: Math.random().toString(36).slice(2, 14) }; metti("bibleBuzz.stanza", st); }
      R.stanza = st.s; R.chiave = st.k; return true;
    }
    var q = new URLSearchParams(location.search);
    var s = (q.get("s") || "").toUpperCase().replace(/[^A-Z]/g, ""), k = (q.get("k") || "").replace(/[^a-z0-9]/g, "");
    var mio = leggi("bibleBuzz.stanzaTel") || {};
    if (s) { if (!k && mio.s === s) k = mio.k || ""; mio = { s: s, k: k }; metti("bibleBuzz.stanzaTel", mio); }
    R.stanza = mio.s || ""; R.chiave = mio.k || "";
    if (!R.stanza) return false;
    if (ruolo !== "cap" && !R.chiave) return false;
    return true;
  }
  /* nuova stanza (nuova serata): i telefoni della volta prima non si collegano più */
  R.nuovaStanza = function () { try { localStorage.removeItem("bibleBuzz.stanza"); } catch (e) {} location.reload(); };

  function avviso(msg) {
    var d = document.getElementById("bb-avviso") || document.createElement("div");
    d.id = "bb-avviso";
    d.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:9998;background:#c0392b;color:#fff;padding:.7em;text-align:center;font:600 15px system-ui,sans-serif";
    d.textContent = msg;
    document.body.appendChild(d);
  }

  /* telefono senza codice della stanza: lo chiede */
  function chiediStanza() {
    var d = document.createElement("div");
    d.style.cssText = "position:fixed;inset:0;z-index:9999;background:#0a1230;color:#f5f1e6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1em;padding:1.5em;text-align:center;font:18px system-ui,sans-serif";
    if (ruolo === "cap") {
      d.innerHTML = "<h2 style='margin:0'>🌐 Codice della stanza</h2><p style='margin:0;color:#a9b3d6'>Lo vedi sullo schermo del gioco (4 lettere).</p>" +
        "<input id='bb-cod' maxlength='4' autocomplete='off' autocapitalize='characters' style='font:900 2.4em system-ui;width:5em;text-align:center;text-transform:uppercase;border-radius:14px;border:2px solid #f5c84c;background:#131f4a;color:#fff;padding:.2em'>" +
        "<button id='bb-ok' style='font:800 1.3em system-ui;border:0;border-radius:14px;padding:.7em 2em;background:#f5c84c;color:#222'>Entra</button>";
      document.body.appendChild(d);
      var inp = document.getElementById("bb-cod");
      function entra() {
        var s = inp.value.toUpperCase().replace(/[^A-Z]/g, "");
        if (s.length !== 4) { inp.focus(); return; }
        var q = new URLSearchParams(location.search); q.set("s", s);
        location.search = "?" + q.toString();
      }
      document.getElementById("bb-ok").onclick = entra;
      inp.onkeydown = function (e) { if (e.key === "Enter") entra(); };
    } else {
      d.innerHTML = "<h2 style='margin:0'>🌐 Manca il link della stanza</h2><p style='color:#a9b3d6'>Apri questa pagina dal <b>codice QR</b> o dal link che compare sullo schermo del gioco (sezione “Telefoni e TV”).</p>";
      document.body.appendChild(d);
    }
  }

  function avviaOnline(fatto) {
    if (!trovaStanza()) { chiediStanza(); if (fatto) fatto(false); return; }
    R.modo = "online";
    sincronizzaOnline().then(function () {
      return ruolo === "cond" ? fb("PUT", "su/cond", cid) : null;
    }).then(function () {
      R.online = true;
      apriOnline();
      setInterval(function () { sincronizzaOnline().catch(niente); }, 60000);
      /* Firebase manda un "keep-alive" ogni 30 s circa: se tutto tace il collegamento è morto */
      setInterval(function () { if (R.online && Date.now() - R.ultimo > 75000) apriOnline(); }, 5000);
      document.addEventListener("visibilitychange", function () {
        if (!document.hidden && R.online) { if (Date.now() - R.ultimo > 20000) apriOnline(); presenza(); }
      });
      if (ruolo === "cap") { presenza(); setInterval(presenza, 20000); }
      if (fatto) fatto(true);
    }).catch(function () {
      R.modo = "";
      avviso("Non riesco a collegarmi a internet (Firebase). Controlla la connessione e ricarica la pagina.");
      if (fatto) fatto(false);
    });
  }

  /* ================= COMUNE ================= */

  R.avvia = function (r, ex, fatto) {
    ruolo = r; extra = ex || "";
    if (!/^https?:$/.test(location.protocol) || !window.fetch || !window.EventSource) { if (fatto) fatto(false); return; }
    /* prima si cerca il server Wi-Fi; se non c'è, internet (se configurato) */
    sincronizza().then(function () { avviaLocale(fatto); }).catch(function () {
      if (FB) avviaOnline(fatto); else if (fatto) fatto(false);
    });
  };

  R.riapri = function (ex) {
    extra = ex || "";
    if (!R.online) return;
    if (R.modo === "online") presenza(); else apri();
  };

  /* gli stessi indirizzi del server Wi-Fi, tradotti per Firebase quando si è online */
  R.post = function (path, d) {
    if (!R.online) return Promise.resolve(null);
    if (R.modo === "online") {
      if (path === "/api/stato") {
        if (d.stato) scrivi("priv_" + R.chiave + "/stato", JSON.stringify(d.stato));
        if (d.pub) scrivi("giu/pub", JSON.stringify(d.pub));
        return Promise.resolve({ ok: true });
      }
      if (path === "/api/buzz") {
        var b = mem.buzz;
        if (d.id != null) b.id = d.id;
        b.aperto = !!d.aperto; b.escluse = (d.escluse || []).slice(); b.primo = d.primo == null ? null : d.primo; b.t = R.ora();
        scrivi("giu/buzz", JSON.stringify(b));
        return Promise.resolve(JSON.parse(JSON.stringify(b)));
      }
      if (path === "/api/premi") return aggiungi("su/premi", d).then(function () { return null; });
      if (path === "/api/cmd") return aggiungi("su/cmd", d).then(function () { return { ok: true }; });
      return Promise.resolve(null);
    }
    return fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) })
      .then(function (r) { return r.json(); }).catch(function () { return null; });
  };

  R.info = function () {
    if (!R.online) return Promise.resolve(null);
    if (R.modo === "online") {
      return fb("GET", "presenze").then(function (p) {
        var cap = { A: 0, B: 0, C: 0, D: 0 }, lim = R.ora() - 50000;
        Object.keys(p || {}).forEach(function (q) {
          if (cap[q] == null) return;
          Object.keys(p[q] || {}).forEach(function (c) { if (p[q][c] > lim) cap[q]++; });
        });
        return { online: true, stanza: R.stanza, cap: cap };
      }).catch(function () { return null; });
    }
    return getJSON("/api/info").catch(function () { return null; });
  };

  /* link completo per i telefoni: b = capisquadra, r = telecomando del presentatore, tv = TV,
     p = giocatori del Quiz per tutti. info = risposta di R.info() (nel modo locale serve l'indirizzo del PC) */
  R.link = function (x, info) {
    if (R.modo === "online") {
      var base = location.origin + location.pathname.replace(/[^\/]*$/, "");
      return base + x + "/?s=" + R.stanza + (x === "b" || x === "p" ? "" : "&k=" + R.chiave);
    }
    var ip = info && info.ip && info.ip[0];
    return ip ? "http://" + ip + ":" + info.porta + "/" + x : "";
  };

  window.RETE = R;
})();
