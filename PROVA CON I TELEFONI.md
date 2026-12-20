# Prova con i telefoni veri: lista di controllo

Serve per provare Bible Buzz con i telefoni veri **prima** di una serata vera.
Bastano 2 o 3 persone (anche familiari): una fa il presentatore, le altre i capisquadra.
Tempo: circa 30–40 minuti.

Spunta ogni casella. Se qualcosa non va, scrivilo in fondo, alla voce **Problemi trovati**
(cosa hai fatto, cosa ti aspettavi, cosa è successo, su quale telefono).

---

## Cosa serve
- [ ] Surface carico (o attaccato alla corrente)
- [ ] Il telefono del presentatore
- [ ] Almeno 2 telefoni per i capisquadra (uno per squadra). Meglio se uno è Android e uno iPhone
- [ ] (Facoltativo) un terzo dispositivo, o la TV, per la vista TV

## 0. Prima prova, da fare a casa: l'hotspot funziona SENZA internet?
Nella sala potrebbe non esserci internet. Windows a volte non accende l'hotspot se il Surface non è collegato a internet.
- [ ] Sul Surface stacca internet (scollega il Wi-Fi di casa, oppure attiva la modalità aereo e poi riaccendi solo il Wi-Fi)
- [ ] Prova ad accendere **Hotspot mobile** (vedi punto 1)
- [ ] Si accende? Allora tutto ok: fai la prova completa così, **senza internet**, come in sala
- [ ] Non si accende (pulsante grigio o messaggio di errore)? Usa una soluzione di riserva:
  - **Hotspot di un telefono Android** (anche con i dati spenti): collega a quella rete il Surface e tutti gli altri telefoni. L'indirizzo da usare è quello scritto nella finestra nera
  - Oppure un **piccolo router da viaggio** (20–30 €), che crea un Wi-Fi anche senza internet
- [ ] Scrivi in fondo quale soluzione ha funzionato

## 1. Accendere la rete (hotspot del Surface)
- [ ] Sul Surface: **Impostazioni → Rete e Internet → Hotspot mobile → Attivato**
- [ ] Annota il nome della rete e la password (sono nella stessa pagina)
- [ ] Collega **tutti i telefoni** a questa rete Wi-Fi
- [ ] Sui telefoni, se compare "Questa rete non ha internet, vuoi restare connesso?", rispondi **Sì / Resta connesso**

## 2. Avviare il gioco
- [ ] Doppio clic su **AVVIA BIBLE BUZZ.bat**
- [ ] Si apre una finestra nera con la scritta "BIBLE BUZZ è acceso" (**non chiuderla**)
- [ ] Si apre Chrome con il gioco
- [ ] Se Windows chiede il permesso del firewall: spunta **Reti private** e premi **Consenti**
- [ ] Nella finestra nera, sotto "Da tablet e telefoni", c'è un indirizzo tipo `http://192.168.137.1:8000/…` (annotalo)

## 3. Collegare i telefoni
Nel gioco, nel riquadro **Telefoni e TV**, ci sono i link da copiare. Sui telefoni scrivi l'indirizzo nel browser.
- [ ] Presentatore: apre `http://<indirizzo>:8000/r` → vede punteggi e pulsanti
- [ ] Caposquadra 1: apre `http://<indirizzo>:8000/b` → sceglie la **prima squadra**
- [ ] Caposquadra 2: apre `http://<indirizzo>:8000/b` → sceglie la **seconda squadra**
- [ ] TV (se c'è): apre `http://<indirizzo>:8000/tv` → **non** deve mostrare le risposte
- [ ] Sul Surface si vede che i telefoni sono collegati
- [ ] I nomi delle squadre sui telefoni sono quelli scelti sul Surface

## 4. Telecomando del presentatore (`/r`)
Da qui in poi il presentatore **non tocca il Surface**: usa solo il telefono.
- [ ] Dalla schermata iniziale si avvia il gioco dal telefono
- [ ] La spiegazione della manche compare sul Surface; il **Via!** funziona dal telefono
- [ ] Il telefono mostra domanda **e risposta**; il Surface e la TV **non** mostrano la risposta prima del tempo
- [ ] Compare l'avviso "i partecipanti non vedono ancora la domanda"; con **▶ Mostra la domanda** la domanda appare sul Surface
- [ ] I pulsanti **+10 / −10** cambiano i punteggi sul Surface
- [ ] **Annulla ultimo punteggio** funziona
- [ ] Un doppio tocco veloce su un pulsante **non** conta due volte

## 5. Le manche, una per una
Gioca almeno 2 domande per manche.

**Chi sono? (a pulsante)**
- [ ] I pulsanti dei capisquadra si attivano solo dopo "Mostra la domanda"
- [ ] Premendo quasi insieme, vince chi ha premuto davvero per primo (provate più volte)
- [ ] Sul telefono del presentatore compare "Ha premuto…" con la squadra giusta
- [ ] Il telefono vibra (se il telefono lo permette) e il pulsante dell'altra squadra si blocca

**Ruota**
- [ ] Sul telefono della squadra di turno compare **GIRA!**; sull'altro no
- [ ] Toccando GIRA la ruota gira sul Surface

**Scala (a turni)**
- [ ] Il presentatore assegna giusto/sbagliato dal telefono (pulsanti A/B/C)
- [ ] Il turno passa all'altra squadra

**Al Contrario (45 secondi)**
- [ ] Il tempo parte con il Via! e si vede sul Surface e sul telefono del presentatore
- [ ] **Stop** ferma il tempo

**Lampo**
- [ ] Funziona il pulsante per rispondere e il +20 va alla squadra giusta

**Finale**
- [ ] La squadra in svantaggio sceglie la finale **dal suo telefono**; l'altra vede "sta scegliendo…"
- [ ] Tutto o Niente: le puntate arrivano dai telefoni dei capisquadra
- [ ] Filo d'Oro: le coppie e la parola misteriosa si mostrano dal telefono del presentatore

## 6. Prove "cattive" (le cose che capitano davvero)
- [ ] Un caposquadra **blocca lo schermo** per 1 minuto e lo riaccende: il pulsante torna a funzionare (anche ricaricando la pagina)
- [ ] Un telefono **esce dal Wi-Fi** e rientra: si ricollega
- [ ] Il presentatore **ricarica la pagina** `/r`: ritrova la partita al punto giusto
- [ ] Si ricarica la pagina sul **Surface**: punteggi e partita restano
- [ ] Il telefono del presentatore va in tasca per 2 minuti: alla riapertura funziona ancora
- [ ] Distanza: i telefoni funzionano anche dall'altra parte della stanza

## 7. Facilità d'uso (domande per chi ha provato)
- [ ] I capisquadra hanno capito subito cosa fare, senza spiegazioni?
- [ ] Le scritte si leggono bene sul telefono e da lontano sul Surface/TV?
- [ ] Il presentatore è riuscito a condurre senza guardare il Surface?
- [ ] C'è stato qualche momento di "e adesso cosa premo?"

## 8. Alla fine
- [ ] Chiudi la finestra nera (spegne il gioco)
- [ ] Spegni l'hotspot del Surface
- [ ] Scrivi qui sotto i problemi e porta questo file a Claude: "Ho fatto la prova con i telefoni, ecco cosa è andato storto"

---

## Problemi trovati
| # | Cosa ho fatto | Cosa è successo | Telefono (Android/iPhone) |
|---|---------------|-----------------|---------------------------|
| 1 |               |                 |                           |
| 2 |               |                 |                           |
| 3 |               |                 |                           |

## Idee e commenti dei ragazzi

