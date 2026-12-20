# Bible Buzz online (con internet)

Con la versione online non serve il server Wi-Fi: ognuno usa la **sua connessione internet** (dati del telefono o qualsiasi Wi-Fi). Lo schermo del gioco crea una **stanza** con un codice di 4 lettere; i telefoni entrano inquadrando il **codice QR**.

Il server Wi-Fi (`AVVIA BIBLE BUZZ.bat`) resta la riserva per i posti senza internet. Se è acceso, il gioco usa sempre quello.

## Da fare una volta sola

### 1. Creare il database Firebase (gratis, circa 5 minuti)
1. Vai su https://console.firebase.google.com ed entra con un account Google.
2. **Crea un progetto** → nome `bible-buzz` → Google Analytics: **disattivato** → Crea.
3. Nel menu a sinistra: **Build → Realtime Database** → **Crea database**.
   - Posizione: **Belgio (europe-west1)**.
   - Regole di sicurezza: **Avvia in modalità bloccata** → Abilita.
4. Apri la scheda **Regole**, cancella tutto e incolla il contenuto del file `firebase-regole.json` (è in questa cartella). Premi **Pubblica**.
5. Torna alla scheda **Dati**: in alto c'è l'indirizzo del database, per esempio
   `https://bible-buzz-1234-default-rtdb.europe-west1.firebasedatabase.app`.
   **Copialo e mandalo a Claude** (oppure scrivilo tu tra le virgolette in `js/firebase-config.js`).

### 2. Pubblicare le pagine su GitHub Pages
1. Vai su https://github.com/quiz-in-compagnia/bible-buzz → **Settings** → **Pages**.
2. Source: **Deploy from a branch** → Branch: **main**, cartella **/ (root)** → **Save**.
3. Dopo 1-2 minuti il gioco è su **https://quiz-in-compagnia.github.io/bible-buzz/**

Ogni volta che si fa *Push* su GitHub, anche il sito si aggiorna da solo (in 1-2 minuti).

## In serata
1. Sul Surface (o qualsiasi PC/tablet con internet) apri **https://quiz-in-compagnia.github.io/bible-buzz/**
2. In alto compare **🌐 Online ABCD** (il codice della stanza). Nel riquadro **Telefoni e TV** ci sono 3 codici QR:
   - 📱 **Capisquadra** → il pulsante;
   - 🎮 **Telecomando** → solo per il presentatore (vede le risposte!);
   - 📺 **TV** → per un secondo schermo.
3. I capisquadra inquadrano il QR con la fotocamera. Chi apre il link senza codice può scrivere a mano le 4 lettere della stanza.
4. **🔄 Nuova stanza**: crea un codice nuovo (per esempio con un gruppo diverso). Di solito non serve.

## Cose da sapere
- I dati della partita (punteggi, domande) passano da Firebase. Non ci sono dati personali.
- Il piano gratuito di Firebase basta largamente (fino a 100 dispositivi collegati insieme).
- Se la connessione cade, il gioco continua sullo schermo; i telefoni si ricollegano da soli quando torna.
- Prova senza account sul PC: `python\python.exe prove\finto_firebase.py 8768` e apri http://localhost:8768 (finto Firebase, solo per prove).
