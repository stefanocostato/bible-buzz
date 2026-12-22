# Come scrivere le domande nuove (per gli aiutanti)

Gioco a squadre per serate tra giovani italiani di 14-30 anni. Le domande si leggono ad alta voce o su uno schermo.
Ogni aiutante scrive UN file JSON in questa cartella (UTF-8), con le sole sezioni che gli sono state assegnate:
`{ "sezione": [ voci… ], … }`. Non toccare nessun altro file del progetto. Non usare git.

## Formati (tutti i campi sono obbligatori)
`livello` è "facile", "media" o "difficile". `rif` è la fonte che hai davvero visto, breve (max 60 caratteri), es. "Treccani: Galileo Galilei", "NASA: Giove", "Giona 1:17".

- chiSono / doveSiamo: `{"livello","nome","indizi":[5 testi, dal più difficile al più facile],"rif"}`. chiSono in prima persona; doveSiamo: un luogo (città, paese, monumento), senza mai scriverne il nome. Il 1° indizio dev'essere vero e verificato, difficile ma non impossibile; il 5° quasi svela la risposta. Nessun indizio deve andare bene anche per un altro personaggio/luogo in modo ambiguo quando si arriva al 3°.
- ruota: `{"livello","tipo":"Geografia" ecc.,"domanda","risposta","rif"}` (risposta breve, senza opzioni)
- scala: `{"domande":[6 voci {"d","giusta","altre":[2 sbagliate],"rif"}]}`: gradini 1-2 facili, 3-4 medi, 5-6 difficili, argomenti diversi nella stessa scala.
- contrario: `{"domande":[12 voci {"livello","d","giusta","sbagliata","rif"}]}`: domanda brevissima con due risposte possibili di 1-2 parole; la squadra deve dire in fretta quella SBAGLIATA. Per serie: 4 facili, 5 medie, 3 difficili.
- versetti ("A, B, C o D?"): `{"livello","testo":domanda,"r":giusta,"altre":[3 sbagliate],"rif"}`
- chiLhaDetto: `{"livello","frase","chi","altri":[3],"rif"}`: frasi celebri di personaggi storici, libri, film, cartoni, fumetti. Se è solo attribuita, scrivilo nella frase "(frase attribuita)". Niente testi di canzoni.
- veroFalso: `{"livello","a":affermazione,"v":true|false,"perche":spiegazione di una riga,"rif"}` (metà vere e metà false)
- ordine: `{"livello","tema","e":[4 testi dal primo all'ultimo],"date":"anni in breve, per controllo","rif"}`: ordine nel tempo, senza dubbi. Il testo non deve contenere l'anno.
- lampo: `{"livello","d","r","rif"}` (secche, risposta di 1-3 parole)
- tuttoONiente: `{"d","r","rif"}` (una domanda davvero difficile ma onesta)
- finale (Filo d'Oro): `{"parola":"MAIUSCOLA","coppie":[5 voci {"giusta","altra","spiegazione","rif"}]}`: in ogni coppia solo `giusta` è legata alla parola misteriosa; controlla che `altra` non abbia proprio nessun legame.
- intruso: `{"livello","testo":"Quale non c'entra?" oppure un titolo più preciso ma che non sveli il criterio,"intruso","altre":[3 che hanno qualcosa in comune],"perche":"una riga: che cosa hanno in comune le altre 3 e perché l'intruso no","rif"}`. Controlla che non ci sia un secondo intruso possibile con un altro criterio (es. l'unico straniero, l'unica donna).
- legame: `{"livello","nome":risposta,"indizi":[4 parole o frasi cortissime, dalla più difficile alla più facile],"perche":"una riga che spiega i 4 collegamenti","rif"}`: i 4 indizi sono tutti collegati a UNA cosa sola (es. PONTE? no se è ambiguo). Chi gioca vede un indizio alla volta e deve dire la risposta. La risposta non deve comparire negli indizi.

## Livelli
Le medie e le difficili devono essere più delle facili (deciso dall’utente): circa 22% facile, 45% media, 33% difficile. Facile = la sa quasi ogni quattordicenne italiano. Media = la sa più o meno metà di loro. Difficile = ci si deve pensare, ma chi ha studiato o è appassionato ci arriva.

## Contenuti
- Edizione CULTURA. Argomenti da mescolare in modo equilibrato: Scuola (geografia, storia, scienze e natura, italiano e arte), Spettacolo (film e cartoni, musica con soli titoli e autori, TV e serie, fumetti), Sport (calcio, altri sport), Vita pratica (cibo e cucina, tecnologia, modi di dire, salute e sicurezza).
- NON usare: feste e ricorrenze (Natale, Halloween, Pasqua, Carnevale…), compleanni, magia, superstizione, oroscopo, fantasmi e horror, evoluzione, religioni, politica attuale, guerre raccontate come gloria, violenza, sesso, alcol come cosa divertente, testi di canzoni.
- NON usare dati che cambiano (record in corso, "il giocatore attuale di", popolazioni, "l'ultimo a vincere").
- Niente opinioni ("il più bello"). Una sola risposta giusta. Risposte sbagliate credibili ma sicuramente sbagliate.
- Italiano semplice e corretto, con accenti giusti (perché, è, città) e apostrofo ’. Virgolette “ ”.
- NON ripetere le domande già presenti in `dati/bozze/cultura.py`: leggilo prima. Evita anche la stessa risposta con parole diverse.

## Verifica (la parte più importante)
Ogni fatto va controllato sul web, non a memoria: prima Treccani (treccani.it) e siti ufficiali (NASA, ESA, UNESCO, musei, CONI, FIFA, UEFA, Olympics, Ministero della Salute, Vigili del Fuoco, case editrici e produttori), Wikipedia solo se non trovi altro. Una ricerca può confermare più fatti insieme. Se non riesci a confermare, SCARTA la domanda e scrivine un'altra. In `rif` metti solo la fonte che hai visto davvero.

## Prima di finire
Esegui `python\python.exe -I dati\bozze\nuove\controlla.py <tuofile>.json` dalla cartella del progetto e correggi tutto quello che segnala. Salva il file man mano (ogni 10-15 voci), così il lavoro non si perde.
Rapporto finale breve: quante voci per sezione, quali fatti sono confermati solo da Wikipedia o da un estratto di ricerca, eventuali dubbi.
