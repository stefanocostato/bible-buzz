/* LE EDIZIONI DEL GIOCO: stesso programma, domande, logo e colori diversi.
   - "mix"     = Mix         (i due archivi insieme, metà e metà: vedi archivioMix più sotto)
   - "bibbia"  = Bible Buzz  (dati/domande.js, window.GIOCO)
   - "cultura" = Lo So Io!   (dati/domande-cultura.js, window.GIOCO_CULTURA)
   Lo schermo del gioco sceglie l'edizione (localStorage bibleBuzz.edizione); TV, telecomando e telefoni
   la ricevono con lo stato (S.ed e pub.ed). Stile: css/fumetto.css (Bible Buzz) e css/studio.css (Lo So Io!).
   Ogni edizione ha salvataggio, storico delle domande e delle manche separati (prefisso "pre"). */
(function () {
  var E = {
    bibbia: { nome: "Bible Buzz", sotto: "Personaggi e versetti della Bibbia", logo: "img/logo.svg", icona: "img/icona.svg", pre: "bibleBuzz." },
    cultura: { nome: "Lo So Io!", sotto: "Cultura generale", logo: "img/logo-cultura.svg", icona: "img/icona-cultura.svg", pre: "loSoIo.",
      /* testi che cambiano rispetto a Bible Buzz; "righe" = solo le righe della spiegazione da sostituire (numero: testo) */
      cat: {
        chi: { righe: { 0: "Compare un indizio alla volta su un personaggio famoso, vero o inventato: dal più difficile al più facile." },
          es: "Indizio 1: «Ho dipinto l’Ultima Cena». Arancio preme per prima: «Leonardo da Vinci!» → +50." },
        ruota: { n: "La Ruota", es: "Esce 60: «Qual è la capitale della Francia?» → «Parigi!» → +60. Se sbagliate, gli avversari possono rubare 30." },
        contrario: { es: "«Chi dipinse la Gioconda? Leonardo o Raffaello?» → bisogna dire «Raffaello!» → +10." },
        versetto: { n: "A, B, C o D?", ico: "🔠", righe: { 0: "Sullo schermo compare una domanda con 4 risposte: solo una è quella giusta." },
          es: "«Quale pianeta è il più grande?» → A) Terra · B) Giove · C) Marte · D) Venere → è la B!" },
        chidetto: { righe: { 0: "Sullo schermo compare una frase famosa e 4 nomi: chi l’ha detta o scritta?" },
          es: "«Essere o non essere» → A) Romeo · B) Amleto · C) Otello · D) Macbeth → è Amleto!" },
        dueparole: { es: "Frase: «Torre di Pisa». «Pendente!» … «Toscana!» → «Torre di Pisa!» con 2 parole → +30." },
        mimo: { righe: { 1: "Il primo legge una scena famosa e la mima al secondo, che la mima al terzo… senza parole e senza suoni!",
            2: "L’ultimo della fila dice che scena è. Il pubblico vede la scena sullo schermo… e si diverte!" },
          es: "Scena: Cappuccetto Rosso incontra il lupo. Dopo 4 mimi l’ultimo dice: «Cappuccetto Rosso!» → +50." },
        verofalso: { righe: { 0: "Sullo schermo compare un’affermazione: è vera o falsa?" },
          es: "«Il ragno è un insetto» → FALSO: è un aracnide, ha 8 zampe!" },
        ordine: { righe: { 0: "Sullo schermo compaiono 4 avvenimenti, mescolati e con le lettere A, B, C, D." },
          es: "A) Primo uomo sulla Luna · B) Scoperta dell’America · C) Nasce Internet · D) Impero romano → D B A C" },
        dove: { righe: { 0: "Compare un indizio alla volta su un luogo del mondo: dal più difficile al più facile." },
          es: "Indizio 1: «Qui ci si sposta in vaporetto». Blu preme: «Venezia!» → +50." },
        intruso: { es: "Violino · Tromba · Chitarra · Arpa → l’intruso è la tromba: gli altri hanno le corde!" },
        errore: { righe: { 0: "Compare una frase famosa o un fatto noto, ma una parola è stata cambiata! Qual è la parola sbagliata?" },
          es: "«Chi va piano va sano e va lentano» → la parola sbagliata è «lentano»: si va lontano!" },
        nondirla: { es: "«Qual è la capitale della Francia?» Blu: «Lione» +10. Arancio: «Nizza» +10. Blu: «Parigi»… ZAP! −30." },
        legame: { es: "«Lievito» … «Mozzarella» … «Forno a legna» … Blu preme: «La pizza!» → +30." },
        lampo: { es: "«Quante zampe ha un ragno?» Blu preme: «Otto!» → +20." }
      },
      quiz: { versetto: { dom: "🔠 Qual è la risposta giusta?", tit: "🔠 A, B, C o D?", voce: "Domanda", plur: "domande", pross: "Prossima domanda →" } },
      qt: { versetto: "Leggete la domanda sullo schermo e scegliete la risposta giusta tra 4.", chidetto: "Leggete la frase sullo schermo e scegliete chi l’ha detta o scritta." },
      arc: { versetto: "A, B, C o D?" }
    },
    mix: { nome: "Mix", sotto: "Metà Bibbia, metà cultura generale", logo: "img/logo-mix.svg", icona: "img/icona-giochi.svg", pre: "mix.",
      cat: {
        chi: { righe: { 0: "Compare un indizio alla volta su un personaggio, della Bibbia o famoso: dal più difficile al più facile." } },
        ruota: { n: "La Ruota" },
        versetto: { n: "A, B, C o D?", ico: "🔠", righe: { 0: "Compare una domanda, oppure un versetto di cui trovare il riferimento: 4 risposte, solo una è quella giusta." },
          es: "«Dio è amore» → A) Giovanni 3:16 · B) 1 Giovanni 4:8 · C) Romani 5:8 · D) Giovanni 15:13 → è la B!" },
        chidetto: { righe: { 0: "Compare una frase, della Bibbia o famosa, e 4 nomi: chi l’ha detta o scritta?" } },
        mimo: { righe: { 1: "Il primo legge una scena, della Bibbia o famosa, e la mima al secondo, che la mima al terzo… senza parole e senza suoni!",
          2: "L’ultimo della fila dice che scena è. Il pubblico vede la scena sullo schermo… e si diverte!" } },
        verofalso: { righe: { 0: "Sullo schermo compare un’affermazione, sulla Bibbia o di cultura generale: è vera o falsa?" } },
        errore: { righe: { 0: "Compare un versetto, una frase famosa o un fatto noto, ma una parola è stata cambiata! Qual è la parola sbagliata?" } },
        ordine: { righe: { 0: "Sullo schermo compaiono 4 avvenimenti, della Bibbia o della storia, mescolati e con le lettere A, B, C, D." } },
        dove: { righe: { 0: "Compare un indizio alla volta su un luogo, della Bibbia o del mondo: dal più difficile al più facile." } }
      },
      quiz: { versetto: { tit: "🔠 A, B, C o D?", voce: "Domanda", plur: "domande", pross: "Prossima domanda →" } },
      qt: { versetto: "Leggete la domanda o il versetto sullo schermo e scegliete la risposta giusta tra 4.", chidetto: "Leggete la frase sullo schermo e scegliete chi l’ha detta o scritta." },
      arc: { versetto: "A, B, C o D?" }
    }
  };
  E.TUTTE = ["bibbia", "cultura", "mix"];
  /* nome valido di un'edizione (se è sconosciuta o mancano le domande: Bible Buzz) */
  E.valida = function (ed) { return (ed === "cultura" || ed === "mix") && window.GIOCO_CULTURA ? ed : "bibbia"; };
  /* le domande dell'edizione */
  E.archivio = function (ed) { return ed === "mix" ? archivioMix() : ed === "cultura" ? window.GIOCO_CULTURA : window.GIOCO; };

  /* MIX: ogni sezione contiene le domande bibliche e poi quelle di cultura. Ogni voce ha _o = "bibbia" | "cultura"
     (proprietà nascosta: non compare in JSON.stringify, da cui dipende la chiave dello storico).
     Scale e serie di Al Contrario si fondono a due a due, così ogni squadra ha metà e metà: da una biblica e una di
     cultura ne nascono due nuove senza domande in comune; _parti = le due originali (per lo storico). */
  function nascosta(x, k, v) { if (x[k] === undefined) Object.defineProperty(x, k, { value: v }); }
  var MIX = null;
  function archivioMix() {
    if (MIX) return MIX;
    var B = window.GIOCO, C = window.GIOCO_CULTURA, k; MIX = {};
    function segna(l, o) { l.forEach(function (x) { nascosta(x, "_o", o); (x.domande || []).forEach(function (d) { nascosta(d, "_o", o); }); }); }
    for (k in B) if (Array.isArray(B[k])) {
      var b = B[k], c = C[k] || []; segna(b, "bibbia"); segna(c, "cultura");
      if (k !== "scala" && k !== "contrario") { MIX[k] = b.concat(c); continue; }
      MIX[k] = [];
      for (var i = 0; i < Math.min(b.length, c.length); i++) [0, 1].forEach(function (r) {
        var x = { serata: "R", domande: [] }, db = b[i].domande, dc = c[i].domande;
        for (var j = 0; j < Math.max(db.length, dc.length); j++) { var d = (j + r) % 2 ? dc[j] : db[j]; if (d) x.domande.push(d); }
        nascosta(x, "_parti", [b[i], c[i]]); MIX[k].push(x);
      });
    }
    return MIX;
  }
  E.di = function (ed) { return E.TUTTE.indexOf(ed) >= 0 ? E[ed] : E.bibbia; };
  /* titolo della scheda, icona e colori */
  E.vesti = function (ed, coda) {
    var e = E.di(ed), ic = document.querySelector('link[rel="icon"]'), t = e.nome + (coda || "");
    if (document.title !== t) document.title = t;
    if (ic && ic.getAttribute("href") !== e.icona) ic.setAttribute("href", e.icona);
    document.body.classList.toggle("cultura", ed === "cultura");
    document.body.classList.toggle("mix", ed === "mix");
    /* due fogli di stile: quello che non serve si spegne con media="not all". Il Mix usa studio.css, con il viola di body.mix */
    ["bibbia", "cultura"].forEach(function (k) {
      var l = document.getElementById("st-" + k), m = (ed === "cultura" || ed === "mix") === (k === "cultura") ? "all" : "not all";
      if (l && l.media !== m) l.media = m;
    });
    return e;
  };
  window.EDIZIONI = E;
})();
