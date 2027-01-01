# Raddoppio delle domande, blocco 2 (gennaio 2027): istruzioni per gli aiutanti

Leggi prima `ISTRUZIONI.md` e `BLOCCO 1.md` in questa cartella: valgono le stesse regole (fatti nuovi, livelli 22/45/33, verifica, niente testo dei versetti copiato, un solo file ciascuno, niente git, niente `cultura.py`). I file della Bibbia iniziano con `b9`, quelli di cultura con `n9`. Qui ci sono solo i formati del blocco 2, che vincono su quelli di `ISTRUZIONI.md`. `rif` è sempre una stringa breve; nella Bibbia solo il riferimento ("Giudici 4:21; 5:26").

**Doppioni:** cerca nell'archivio (`dati/domande.js` o `dati/domande-cultura.js`) prima di scrivere. Una risposta già usata nello STESSO gioco non va ripetuta; un fatto già usato in altri giochi va evitato se possibile.

## Formati
- **chiSono**, **doveSiamo**: `{"livello","nome","indizi":[5],"rif"}`, dal più difficile al più facile. Il nome non deve comparire negli indizi. Aggiungi `"genere":"m"` o `"f"` in chiSono.
- **ruota**: `{"livello","tipo","domanda","risposta","rif","opz":[4]}`. Bibbia, `tipo`: "Chi l’ha fatto?", "Dove?", "Quanti?", "Quale libro?", "Che cosa?". Cultura: l'argomento.
- **lampo**: `{"livello","d","r","rif","opz":[4]}`; domanda massimo 15 parole, risposta 1-3 parole.
- **tuttoONiente**: `{"d","r","rif","opz":[4]}`, domande davvero difficili ma oneste.
  In questi tre `opz` = [risposta giusta breve, 3 sbagliate credibili e sicuramente sbagliate], stesso genere, numero, articolo e lunghezza simile; niente opzione che contenga un'altra.
- **scala**: `{"domande":[6 voci {"d","giusta","altre":[2],"rif"}]}`: gradini 1-2 facili, 3-4 medi, 5-6 difficili.
- **contrario**: `{"domande":[12 voci {"livello","d","giusta","sbagliata","rif"}]}`: domanda brevissima, due risposte possibili di 1-3 parole. 4 facili, 5 medie, 3 difficili per serie.
- **versetti**: `{"livello","testo","r","altre":[3],"rif"}`. Cultura: domanda con 4 risposte. Bibbia: "Dove si trova?": `testo` racconta con parole tue un episodio o un insegnamento ("Una regina africana fa un lungo viaggio per mettere alla prova un re con delle domande"), `r` è il riferimento "1 Re 10" (libro e capitolo), `altre` 3 riferimenti sbagliati esistenti; facili: libri molto diversi, difficili: stesso libro. Se il fatto è raccontato in più capitoli, gli altri non devono essere tra le opzioni.
- **nonDirla**: `{"livello","d","vera","salve":[8],"rif"}`: una risposta vera e unica, 8 credibili ma sicuramente false, tutte diverse, stesso genere.
- **finale** (Filo d'Oro): `{"parola":"MAIUSCOLA","coppie":[5 voci {"giusta","altra","spiegazione","rif"}]}`: `altra` non deve avere nessun legame con la parola. Parole non già usate nell'archivio.
- **dueParole**: `{"livello","f"}` + `"rif"` per la Bibbia: nomi, oggetti o espressioni di 1-4 parole, che si fanno indovinare dicendo una parola a testa.
- **mimi**: Bibbia `{"livello","chi","r","scena","rif"}`: `chi` = personaggio, `r` = titolo breve dell'episodio, `scena` = un solo momento, con il nome e gesti che si possono mimare, massimo 25 parole. Cultura `{"livello","r","scena","rif":""}`: scene famose (fiabe, film, libri, sport), proverbi e modi di dire, scene buffe di tutti i giorni.

## Alla fine
Controlla il tuo file con uno script: JSON valido, campi, numero di voci, opzioni tutte diverse, doppioni dentro il file e con l'archivio. `controlla.py` aiuta. Rapporto finale di poche righe: quantità e livelli, che cosa non hai potuto verificare, dubbi veri.
