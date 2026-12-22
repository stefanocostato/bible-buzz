/* LE EDIZIONI DEL GIOCO: stesso programma, domande, logo e colori diversi.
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
        legame: { es: "«Lievito» … «Mozzarella» … «Forno a legna» … Blu preme: «La pizza!» → +30." },
        lampo: { es: "«Quante zampe ha un ragno?» Blu preme: «Otto!» → +20." }
      },
      quiz: { versetto: { dom: "🔠 Qual è la risposta giusta?", tit: "🔠 A, B, C o D?", voce: "Domanda", plur: "domande", pross: "Prossima domanda →" } },
      qt: { versetto: "Leggete la domanda sullo schermo e scegliete la risposta giusta tra 4.", chidetto: "Leggete la frase sullo schermo e scegliete chi l’ha detta o scritta." },
      arc: { versetto: "A, B, C o D?" }
    }
  };
  E.di = function (ed) { return ed === "cultura" ? E.cultura : E.bibbia; };
  /* titolo della scheda, icona e colori */
  E.vesti = function (ed, coda) {
    var e = E.di(ed), ic = document.querySelector('link[rel="icon"]'), t = e.nome + (coda || "");
    if (document.title !== t) document.title = t;
    if (ic && ic.getAttribute("href") !== e.icona) ic.setAttribute("href", e.icona);
    document.body.classList.toggle("cultura", ed === "cultura");
    /* ogni edizione ha il suo foglio di stile: l'altro si spegne con media="not all" */
    ["bibbia", "cultura"].forEach(function (k) {
      var l = document.getElementById("st-" + k), m = (ed === "cultura") === (k === "cultura") ? "all" : "not all";
      if (l && l.media !== m) l.media = m;
    });
    return e;
  };
  window.EDIZIONI = E;
})();
