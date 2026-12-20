# Bible Buzz: istruzioni per Claude

Gioco a squadre per serate tra giovani (14–30 anni, 2 squadre da 4–10 persone, 60–75 min) su personaggi e versetti biblici. L'utente scrive in italiano: rispondi in italiano, in modo semplice (non è un programmatore).

## Tenere aggiornato questo file (compito di Claude)
- Quando si prende una decisione importante (nuova manche, cambio di regole, scelta tecnica, nuovo strumento, nuovo passo completato), **aggiorna tu questo file** senza aspettare che l'utente lo chieda. Alla fine dillo in una riga: "Ho aggiornato CLAUDE.md".
- Tieni sempre aggiornata la sezione "Dove siamo", con data, cosa è fatto, cosa è provato e cosa no, e qual è il prossimo passo.
- Quando la chat diventa lunga, oppure quando si chiude un blocco di lavoro, **ricorda all'utente** di aprire una chat nuova sulla cartella `GIOCHI BIBLICI`, dopo aver aggiornato questo file. Suggerisci anche la frase da incollare per ripartire.

## Consigliare il modello (compito di Claude)
- All'inizio di ogni attività (o quando l'attività cambia tipo) **consiglia all'utente quale modello usare** con `/model`, in una riga, spiegando perché. Se il modello in uso va già bene, non dire nulla. L'utente cambia modello da solo: Claude non può farlo.
- **Sonnet 5.5** (`claude-sonnet-5-5`): lavori semplici e ripetitivi: preparare cartelle e GitHub, guide passo passo, modifiche piccole a testi, regole o stili, aggiornare CLAUDE.md, scrivere nuove domande da verificare con subagent.
- **Opus 5.5** (`claude-opus-5-5`): lavori delicati: programmare cose nuove o complesse (versione online con Firebase, arbitro del primo che preme, rete e tempo reale), cercare la causa di un errore difficile, progettare nuove manche, rivedere il codice prima di una serata vera.
- In dubbio, consiglia Opus per il codice del gioco e Sonnet per tutto il resto.

## Regole sui contenuti (vincolanti)
- **Uniche fonti: jw.org e wol.jw.org**, Bibbia *Traduzione del Nuovo Mondo* revisione 2017 (italiano). Nomi propri con la grafia TNM.
- Ogni domanda nuova va **verificata aprendo il capitolo su wol.jw.org** (URL: `https://wol.jw.org/it/wol/b/r6/lp-i/nwtsty/{libro}/{capitolo}`). Di solito lo si fa con subagent in background mentre si programma.
- Le card stampate non servono più: tutto avviene a schermo. `card-stampabili.html` resta solo come riserva; non investirci tempo.

## Come si gioca (architettura)
- `server.py` (solo stdlib Python): server per la rete Wi-Fi locale. Fa da arbitro di chi preme per primo e inoltra gli eventi con SSE (`/api/eventi?ruolo=cond|tv|cap`). Endpoint POST: `/api/stato`, `/api/buzz`, `/api/premi`, `/api/cmd`. Scorciatoie: `/b` per il pulsante, `/tv`, `/r` per il suggeritore.
- `index.html`: app del conduttore. Con `?tv=1` diventa la vista TV, senza risposte; con `?sugg=1` diventa il suggeritore, cioè le risposte sul telefono del conduttore.
  - Lo stato `S` è salvato in localStorage (`bibleBuzz.v2`). Il disegno è una `render()` pura; le azioni sono in `AZ` (`data-a`/`data-x`); i comandi dai telefoni sono in `CMD`.
  - Orologio condiviso: `RETE.ora()`, allineato al server.
- `buzzer.html`: pulsante dei capisquadra. Mostra anche GIRA, la scelta segreta, la puntata e la scelta della finale.
- `js/rete.js`: il trasporto, che oggi è il server locale. Senza server il gioco funziona lo stesso, con la prenotazione manuale.
- `js/comune.js`: link a wol.jw.org, `perSerata`, `mescolaFisso`.
- `dati/domande.js`: archivio domande `window.GIOCO`, con le sezioni chiSono, ruota, scala, contrario, lampo, tuttoONiente, finale (Filo d'Oro). `serata`: 1, 2 oppure "R" (riserva).
- `python/`: Python 3.15.3 embeddable ufficiale, per il Surface senza installazioni. `AVVIA BIBLE BUZZ.bat` lo usa se presente.
- Manche: Chi sono? (a pulsante), Ruota (GIRA dal telefono), Scala (a turni alterni), Al Contrario (45 s), Lampo (intermezzo, +20). Finali: Filo d'Oro, Tutto o Niente, Lampo Finale; la sceglie la squadra in svantaggio. Scaletta modificabile con 🎲 sorteggio; schermata di spiegazione prima di ogni manche; 🎭 modalità palco quando lo schermo del conduttore è quello che vedono tutti.

## Test
- `.claude/launch.json` → `python server.py 8765`, poi http://localhost:8765.
- I telefoni si simulano dalla console con `fetch('/api/premi',{method:'POST',body:JSON.stringify({sq:'A',id:<S.buzz.id>})})` e `/api/cmd`.
- Dopo i test cancella `localStorage['bibleBuzz.v2']`.

## GitHub (sincronizzazione tra PC in VPN e Surface)
- La cartella è un repository git (ramo `main`), gestito dall'utente con **GitHub Desktop**. Su git di questo PC non c'è nome/email: i salvataggi (commit) li fa GitHub Desktop, non Claude, salvo richiesta esplicita.
- **Sincronizzazione automatica fatta da Claude** (l'utente l'ha chiesta il 20/12/2026): all'inizio di ogni chat, come primo passo, esegui `git pull` (se ci sono modifiche locali non salvate, dillo all'utente prima di fare altro). Quando un blocco di lavoro è finito, o l'utente dice che chiude, fai `git add -A`, commit con un titolo chiaro in italiano e `git push`, poi dillo in una riga. Se `git` sul computer non ha nome/email o non riesce a fare push (credenziali), non insistere: spiega all'utente cosa manca e guidalo, oppure digli di usare GitHub Desktop. Non fare mai `push --force`.
- Regola d'uso da ricordare all'utente (se non è Claude a farlo): **prima di lavorare "Pull/Fetch origin", dopo aver lavorato "Commit" + "Push origin"**, su qualunque dei due computer.
- `.gitignore` esclude `.claude/settings.local.json`, `__pycache__`, file di sistema. La cartella `python/` (~26 MB) è inclusa apposta, così il Surface funziona subito dopo il clone.

## Dove siamo (20/12/2026)
- Il passo 1 è fatto e provato nel browser. Non è ancora provato con telefoni veri, né sul Surface con l'hotspot.
- **GitHub fatto il 20/12/2026:** repository pubblico https://github.com/quiz-in-compagnia/bible-buzz (account `quiz-in-compagnia`), primo commit caricato su `main` da Claude (git locale con nome `quiz-in-compagnia` e email noreply di GitHub, solo in questo repository). **Resta da fare dall'utente:** installare GitHub Desktop sul PC (se vuole) e sul Surface e fare Clone di `bible-buzz`. Pages non è ancora attivato.
- **Versione PDF (riserva senza tablet), decisa il 20/12/2026:** `pdf/stampa.html?g=<sezione>&s=<serata>[&n=1]` legge `dati/domande.js` e mostra le domande con risposte per il conduttore; Edge headless la trasforma in PDF. Cartella di uscita `PDF GIOCO/` con una cartella per gioco e un PDF per serata (Serata 1, Serata 2, Riserva). L'utente ha approvato la prova: **generati 21 PDF** in `PDF GIOCO/` (regolamento + 1 Chi sono, 2 Ruota, 3 Scala, 4 Al contrario, 5 Lampo, 6 Finali). Per rigenerarli dopo aver cambiato `dati/domande.js`: doppio clic su `GENERA PDF.bat` (usa `GENERA PDF.ps1`, Edge headless, salta le serate senza domande: Al Contrario non ha la Riserva). Non ancora stampati né provati in una serata vera. I PDF non vanno letti con Read (permesso negato in auto mode). `.claude/launch.json` ha anche `bible-buzz-prova` (porta 8767) perché la 8765 può essere occupata da un'altra chat.
- **Livelli di difficoltà, fatti il 20/12/2026 (provati nel browser):** ogni voce di `dati/domande.js` ha `livello: "facile" | "media" | "difficile"` (se manca vale media). Personaggi di Chi sono, domande di Ruota, Al Contrario (per domanda), Lampo; Tutto o Niente sempre difficile; Scala senza campo, il livello si ricava dal gradino (1-2 facile, 3-4 media, 5-6 difficile); Filo d'Oro senza livello. Nella schermata iniziale c'è il selettore **Livello delle domande: Facile / Misto / Difficile** (`S.profilo`, default misto, cambiabile a metà serata: vale per le domande successive). `ordinaPerLivello()` in `index.html` sceglie: facile → prima le facili; difficile → prima le difficili; misto → a giro facile, media, difficile, media. Le riserve hanno +1,5 di "costo", quindi si usano solo se nella serata manca un livello adatto. Le domande usate sono in `S.usate` (al posto del vecchio `S.ptr`, i salvataggi vecchi vengono convertiti). In Al Contrario il profilo decide l'ordine delle 15 domande della serie. Il livello compare come etichetta colorata sullo schermo e nei PDF. **Nuove domande difficili, aggiunte il 20/12/2026 e verificate su wol.jw.org da subagent** (con accenti TNM corretti): 3 personaggi Chi sono (Neemia e Càleb in serata 1, Bàrnaba in serata 2), 6 Ruota, 7 Lampo, 12 Al Contrario (3 in coda a ciascuna delle 4 serie, che ora hanno 18 domande). Dopo queste, la Ruota serata 1 ha 4 difficili, la serata 2 ne ha 6. **Limite ancora aperto:** Chi sono ha solo 1 personaggio difficile per serata (Giuseppe e Abigàil, più Neemia), e ogni serie di Al Contrario ne ha 2-3; per un profilo Difficile davvero impegnativo servono altri personaggi e altre domande Al Contrario difficili.
- `.claude/launch.json`: `bible-buzz-prova` usa `python/python.exe` (su questo PC Python non è nel PATH). Anche `git` non è nel PATH: Claude usa quello di GitHub Desktop (`%LOCALAPPDATA%\GitHubDesktop\app-*\resources\app\git\cmd\git.exe`). `GENERA PDF.ps1` a volte non riconosce la serata vuota e crea `4 Al contrario/Riserva.pdf` vuoto: va cancellato.
- **Prossimo:** (facoltativo) altri personaggi e domande Al Contrario difficili; poi la versione online, da usare quando c'è internet. Pagine su GitHub Pages; tempo reale con Firebase Realtime Database via REST + EventSource, senza SDK. L'arbitro del primo che preme usa ETag/if-match; ogni serata ha un codice stanza. Si aggiunge in `js/rete.js` come secondo trasporto; il server locale resta come riserva senza internet. L'utente deve creare gli account GitHub e Firebase.
- **Scaletta del lavoro (decisa il 20/12/2026, l'utente programma direttamente dal Surface e userà il gioco più volte):**
  1. **Prova con i telefoni veri** (Surface con hotspot): telefono del presentatore (`/r`, suggeritore) + telefoni dei capisquadra (`/b`) + TV (`/tv`). Checklist semplice, poi correggere i problemi trovati. [Sonnet]
  2. **Modalità "solo un gioco"**: dalla schermata iniziale un pulsante per giocare una sola manche (scelta del gioco, poi classifica). La scaletta si può già modificare con "Togli", ma serve una scorciatoia chiara. [Opus]
  3. **Archivio grande + pesca a caso** (deciso dall'utente): un archivio con molte più domande del necessario; ogni serata ne pesca a caso solo una parte (non le usa tutte), così il gioco si può replicare più volte con serate diverse. Va ripensato il concetto di "serata" (oggi 1, 2, R): domande non legate a una serata fissa, ma pescate da tutto l'archivio con il livello scelto. Ogni domanda nuova verificata su wol.jw.org con subagent. [Opus per il codice, Sonnet + subagent per le domande]
  4. **Nuova manche "Indovina il versetto" (stile L'Eredità)**: si mostra il testo completo di un versetto e ci sono 4 opzioni per dire quale versetto è (libro, capitolo, versetto). Le opzioni sbagliate devono essere versetti veri e plausibili. [Opus]
  5. **Nuova manche "Due parole"**: due compagni dicono una parola a testa per far indovinare una frase al terzo. **La frase segreta arriva sul telefono del caposquadra, che la mostra ai due giocatori** (nessun nuovo ruolo sui telefoni). Punti decrescenti col numero di parole usate. [Opus]
  6. Altre manche, dopo la prova con i ragazzi: "Metti in ordine", "Mimo biblico", "Dove siamo?", "Vero o Falso lampo".
  7. **Versione online** (GitHub Pages + Firebase), per quando c'è internet.
- **Dal 20/12/2026 l'utente lavora e usa il gioco solo sul Surface** (non più sul PC remoto via VPN). Quindi il Pull non serve, a meno che torni a usare un altro computer; il Push su GitHub resta utile come copia di sicurezza.
