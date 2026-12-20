# Bible Buzz: come si usa

Gioco a squadre per serate tra giovani su personaggi e versetti biblici. Le domande vengono solo dalla Bibbia (Traduzione del Nuovo Mondo 2017, su jw.org e wol.jw.org).

Le domande compaiono sulla TV. Tu conduci da tablet o telefono, dove vedi anche le risposte. I due capisquadra hanno sul telefono il pulsante per prenotarsi.

## Avvio della serata

1. Sul PC fai doppio clic su **AVVIA BIBLE BUZZ.bat**. Si apre una finestra nera: lasciala aperta per tutta la serata.
   - La prima volta Windows può chiedere il permesso del firewall: consenti l'accesso alle **reti private**.
   - Non serve installare Python: è già nella cartella `python`.
2. La finestra nera mostra gli indirizzi da aprire:

   | Chi | Cosa apre |
   |---|---|
   | **Conduttore** (tablet o telefono) | `http://<indirizzo-del-PC>:8000/` |
   | **TV** (il PC collegato alla TV, o una smart TV) | `http://localhost:8000/tv` |
   | **Capisquadra** (telefono) | `http://<indirizzo-del-PC>:8000/b`, poi scelgono la loro squadra |

   Tutti i dispositivi devono essere sulla **stessa rete Wi-Fi** del PC. Nel menu del conduttore, alla voce "Telefoni e TV", vedi se i telefoni sono collegati.
3. Prepara la **scaletta**:
   - la classica;
   - oppure **🎲 Sorteggia la serata**;
   - oppure aggiungi, sposta e togli le manche come vuoi.
4. Premi **▶ Inizia**. Prima di ogni manche la TV mostra la spiegazione con un esempio; quando tutti hanno capito, premi **Via!**.

Il conduttore deve essere uno solo: apri la pagina del conduttore su un solo dispositivo.

**Senza Wi-Fi o senza Python** puoi aprire `index.html` con un doppio clic: il gioco funziona, ma senza i pulsanti sui telefoni. Le squadre si prenotano alzando la mano e tu premi "Ha premuto…".

## In giro, senza internet (Surface o qualsiasi portatile Windows)

La cartella contiene già Python "portatile" (cartella `python`), quindi non devi installare niente.

1. Copia **tutta la cartella** del gioco sul Surface, anche su una chiavetta va bene.
2. Accendi l'**hotspot di un telefono**: va bene anche senza credito e con i dati spenti, serve solo a creare la rete Wi-Fi. Collega a quell'hotspot il Surface e i telefoni dei capisquadra. Quando Windows lo chiede, indica che la rete è **privata**.
3. Sul Surface fai doppio clic su **AVVIA BIBLE BUZZ.bat**.

**Con la TV:** collega il Surface alla TV con un cavo HDMI (oppure Win+K, "Proietta") e apri la vista TV. Tu conduci dal Surface o da un telefono.

**Senza TV:** il Surface è lo schermo che vedono tutti.
- Premi **🎭 (modalità palco)**: i caratteri diventano grandi e le risposte non compaiono mai, mentre tu continui a usare i pulsanti sul Surface.
- Le risposte le leggi sul **tuo telefono**, aprendo `http://<indirizzo>:8000/r` (il 🤫 suggeritore). Si aggiorna da solo a ogni domanda.

**Prima della serata, controlla:**
- che il Surface **non sia in "modalità S"** (Impostazioni → Sistema → Attivazione), altrimenti il file di avvio non parte;
- con una prova veloce, che i telefoni collegati all'hotspot vedano il gioco. Qualche telefono blocca il collegamento tra i dispositivi collegati al suo hotspot: in quel caso usa l'hotspot di un altro telefono.

## Le manche

| Manche | Come si gioca |
|---|---|
| 🕵️ Chi sono? | A pulsante: indizi su un personaggio, da 50 a 10 punti. 4 personaggi. |
| 🎡 La Ruota della Parola | A turno: il caposquadra preme GIRA sul telefono. 8 domande. |
| 🪜 La Scala | A turni alterni: 6 gradini, ci si può fermare e incassare. |
| 🔄 Al Contrario | 45 secondi per squadra: bisogna dire la risposta sbagliata. |
| ⚡ Lampo | Intermezzo di 60 secondi a pulsante, 20 punti a risposta. Puoi inserirlo anche a sorpresa. |
| 🏆 Finale | La sceglie la squadra in svantaggio: 🧵 Il Filo d'Oro, 🎯 Tutto o Niente, ⚡ Lampo Finale. |

Le regole complete sono in `regolamento.html`.

**Domande già usate:** nella stessa serata l'app non ripete le domande già uscite. Quando finiscono quelle della serata, usa da sola quelle di riserva. Per ripartire da zero c'è **Ricomincia la serata**.

**Durante il gioco:**
- 🙈/👁 mostra o nasconde le risposte sul tuo schermo; la TV non le mostra mai.
- 🎭 modalità palco: il tuo schermo lo vedono tutti, le risposte le leggi sul telefono (`/r`).
- ↶ annulla l'ultimo punteggio.
- ☰ torna alla scaletta; poi **▶ Riprendi** ti riporta al punto in cui eri.

## I file

| File | A cosa serve |
|---|---|
| `AVVIA BIBLE BUZZ.bat` | Accende il gioco con i telefoni |
| `server.py` | Il server Wi-Fi (non va modificato) |
| `python/` | Python portatile, versione ufficiale di python.org (non va modificato) |
| `index.html` | Conduttore; con `?tv=1` diventa la vista per la TV |
| `buzzer.html` | Il pulsante dei capisquadra |
| `regolamento.html` | Il regolamento da leggere o stampare |
| `card-stampabili.html` | Card di riserva, se manca la corrente |
| `dati/domande.js` | **L'archivio delle domande**: l'unico file da modificare |
| `js/` | Funzioni comuni (non vanno modificate) |

## Aggiungere o cambiare le domande

Apri `dati/domande.js` con un editor di testo (anche Blocco note) e copia un blocco esistente per crearne uno nuovo. Le sezioni sono:

- `chiSono`
- `ruota`
- `scala`
- `contrario`
- `lampo`
- `tuttoONiente`
- `finale` (Il Filo d'Oro)

Come compilarle:

- `serata: 3` crea una nuova serata, che compare subito nel menu. `serata: "R"` indica le domande di riserva.
- Scrivi i riferimenti come `"Genesi 37:28"`: l'app crea da sola il link al versetto su wol.jw.org.
- Nella Scala, `giusta: 0` indica la prima opzione, `1` la seconda e `2` la terza. L'app mescola le opzioni da sola.
- Se l'app mostra "Errore nel file delle domande", controlla le virgole e le virgolette alla riga indicata.
- Prima di usare una nuova domanda, controlla sempre il versetto su wol.jw.org.
