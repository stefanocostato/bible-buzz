/* Collegamento al server Wi-Fi (server.py). Non serve modificarlo.
   Se la pagina è aperta senza server (doppio clic sul file) il gioco
   funziona lo stesso, solo senza i pulsanti sui telefoni. */
(function () {
  var R = { online: false, conn: false, off: 0, on: {}, es: null };

  R.ora = function () { return Date.now() + R.off; };

  function getJSON(url) {
    return fetch(url, { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    });
  }

  /* allinea l'orologio a quello del server (tablet, TV e telefoni
     possono avere l'ora diversa di qualche secondo) */
  function sincronizza() {
    var t0 = Date.now();
    return getJSON("/api/ora").then(function (d) {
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

  R.avvia = function (r, ex, fatto) {
    ruolo = r; extra = ex || "";
    if (!/^https?:$/.test(location.protocol) || !window.fetch || !window.EventSource) { if (fatto) fatto(false); return; }
    sincronizza().then(function () {
      R.online = true;
      apri();
      setInterval(function () { sincronizza().catch(function () {}); }, 30000);
      /* il server manda un "ping" ogni 15 s: se tace da più di 35 s il collegamento è morto
         (telefono in standby, server riavviato…) e lo riapriamo */
      setInterval(function () { if (R.online && Date.now() - R.ultimo > 35000) apri(); }, 5000);
      document.addEventListener("visibilitychange", function () {
        if (!document.hidden && R.online && Date.now() - R.ultimo > 20000) apri();
      });
      if (fatto) fatto(true);
    }).catch(function () { if (fatto) fatto(false); });
  };

  R.riapri = function (ex) { extra = ex || ""; if (R.online) apri(); };

  R.post = function (path, d) {
    if (!R.online) return Promise.resolve(null);
    return fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) })
      .then(function (r) { return r.json(); }).catch(function () { return null; });
  };

  R.info = function () { return R.online ? getJSON("/api/info").catch(function () { return null; }) : Promise.resolve(null); };

  window.RETE = R;
})();
