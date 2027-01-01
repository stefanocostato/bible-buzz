# Raddoppio delle domande, blocco 1 (gennaio 2027): istruzioni per gli aiutanti

Leggi prima `ISTRUZIONI.md` in questa cartella (formati, livelli, contenuti vietati). Qui ci sono le aggiunte e le differenze.

- Scrivi SOLO il tuo file, in questa cartella, in UTF-8: `{ "sezione": [voci…] }`. Non toccare altri file, non usare git, non lanciare `cultura.py` né `due_giochi.py`.
- Livelli: circa 22% facile, 45% media, 33% difficile.
- **Fatti NUOVI.** Il motivo del lavoro è che i giocatori hanno visto domande ripetute. Prima di scrivere cerca (Grep) nell'archivio: `dati/domande.js` per la Bibbia, `dati/domande-cultura.js` per la cultura. Se un fatto, una risposta o un versetto c'è già in QUALUNQUE gioco, scegline un altro. Dentro il tuo file non usare due volte lo stesso fatto e non più di 2 volte la stessa risposta.
- Una sola risposta giusta, le sbagliate sicuramente sbagliate. Attenzione agli indizi involontari: articolo, genere, numero, lunghezza.

## Formati che cambiano
- **errore**: `{"livello","testo","giusta","sbagliata","altre":[3 parole],"rif"}`. `testo` è la frase GIUSTA. `giusta` è UNA parola che compare nel testo una volta sola; il gioco la cambia con `sbagliata`, che non deve già esserci, deve andare bene con articolo, genere e numero e rendere la frase falsa senza dubbi. `altre` = 3 altre parole prese esattamente dal testo (singole parole, senza apostrofo né punteggiatura). Frase di 8-25 parole.
- **chiLhaDetto**: `{"livello","frase","chi","altri":[3],"rif"}`.
- **veroFalso**, **ordine**, **intruso**, **legame**: come in `ISTRUZIONI.md`. Per la Bibbia in `ordine` metti `"rif"` come lista di 4 versetti, uno per avvenimento. In `ordine` i 4 avvenimenti devono avere un ordine sicuro e non contenere date.

## Edizione BIBBIA (file che iniziano con `b8`)
- Unica fonte: wol.jw.org, Traduzione del Nuovo Mondo 2017. `https://wol.jw.org/it/wol/b/r6/lp-i/nwtsty/{libro 1-66}/{capitolo}`. Nomi propri scritti come lì (accenti compresi). `rif` = solo il riferimento, es. "Giudici 4:21".
- **Apri davvero il capitolo di ogni domanda** e controlla. Puoi farlo con uno script (Python del progetto: `python\python.exe -I`, `urllib`; span `id="v{libro}-{cap}-{vers}-N"`), una pausa di mezzo secondo tra le pagine.
- **Non copiare il testo dei versetti**: racconta i fatti con parole tue. In `errore` la frase è un fatto raccontato da te ("Gedeone scelse 300 uomini per combattere contro i madianiti"). In `chiLhaDetto` la frase è un discorso indiretto, senza virgolette, senza il nome e senza rivelare il genere di chi parla se le opzioni non sono dello stesso genere ("Promise di dare ai poveri metà dei suoi beni"). Le 4 opzioni: stesso genere e personaggi credibili.
- Preferisci passi e libri poco usati: Giudici, Samuele, Re, Cronache, Esdra, Neemia, Geremia, Daniele, profeti minori, Atti, lettere. Niente violenza cruda né temi sessuali.

## Edizione CULTURA (file che iniziano con `n8`)
- Argomenti mescolati come in `ISTRUZIONI.md`, stesse cose vietate. Verifica sul web ogni fatto che non sia da libro di scuola elementare; scarta quelli che non confermi. `rif` = fonte vista davvero.
- In `errore`: proverbi, modi di dire e fatti noti, raccontati con parole tue; niente testi di canzoni né brani di opere moderne. In `chiLhaDetto`: frasi celebri brevissime (massimo 12 parole) di personaggi storici, libri classici, film, cartoni, fumetti.

## Alla fine
Ricontrolla il file con un piccolo script (JSON valido, campi, parole di `errore` presenti nel testo, opzioni tutte diverse, doppioni con l'archivio). Rapporto finale breve: quante voci per sezione e livello, che cosa non hai potuto verificare.
