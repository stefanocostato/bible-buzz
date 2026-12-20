/* =====================================================================
   ARCHIVIO DOMANDE — "BIBLE BUZZ"
   ---------------------------------------------------------------------
   Questo è l'unico file da modificare per aggiungere o cambiare domande.
   Fonte unica: la Bibbia (Traduzione del Nuovo Mondo, rev. 2017) su
   jw.org / wol.jw.org. Ogni domanda ha il suo riferimento ("rif"):
   l'app lo trasforma automaticamente in un link a wol.jw.org.

   serata: 1, 2, 3...  oppure "R" = riserva (usata se servono domande extra)
   livello: "facile", "media" o "difficile" (se manca vale "media").
     Nella schermata iniziale il conduttore sceglie il profilo della serata
     (Facile / Misto / Difficile) e l'app pesca le domande di conseguenza.
     Chi sono: livello del personaggio. Al Contrario: livello di ogni domanda.
     Scala: non serve, la difficoltà sale già di gradino in gradino.
     Tutto o Niente: sempre "difficile".
   Regole di scrittura:
     - testi tra virgolette doppie "..."; se ti serve un apostrofo usa ’
     - ogni elemento termina con una virgola, tranne l'ultimo di una lista
   ===================================================================== */

window.GIOCO = {

  /* -------------------------------------------------------------------
     MANCHE 1 — CHI SONO?
     5 indizi, dal più difficile al più facile. Valore: 50-40-30-20-10.
     ------------------------------------------------------------------- */
  chiSono: [
    { serata: 1, livello: "facile", nome: "Giuseppe (figlio di Giacobbe)", indizi: [
      { t: "Fui venduto per 20 pezzi d’argento.", rif: "Genesi 37:28" },
      { t: "Finii in prigione ingiustamente, accusato dalla moglie del mio padrone.", rif: "Genesi 39:19, 20" },
      { t: "In prigione interpretai i sogni del coppiere e del panettiere.", rif: "Genesi 40:8, 12, 13" },
      { t: "Il faraone mi mise a capo di tutto il paese d’Egitto.", rif: "Genesi 41:41" },
      { t: "Mio padre mi regalò una veste speciale e i miei fratelli mi odiarono.", rif: "Genesi 37:3, 4" }
    ]},
    { serata: 1, livello: "media", nome: "Ester", indizi: [
      { t: "Avevo anche un altro nome: Adàssa.", rif: "Ester 2:7" },
      { t: "Rimasta orfana, fui cresciuta da mio cugino Mardocheo.", rif: "Ester 2:7" },
      { t: "Organizzai dei banchetti per smascherare il malvagio Àman.", rif: "Ester 5:4, 8; 7:6" },
      { t: "Andai dal re senza essere chiamata, rischiando la vita: “Se dovrò morire, morirò”.", rif: "Ester 4:16" },
      { t: "Diventai regina di Persia al posto di Vasti.", rif: "Ester 2:17" }
    ]},
    { serata: 1, livello: "media", nome: "Elia", indizi: [
      { t: "Nella Valle del Cherìt i corvi mi portavano pane e carne.", rif: "1 Re 17:5, 6" },
      { t: "Una vedova di Sarèpta mi ospitò e la sua farina non finì.", rif: "1 Re 17:9, 16" },
      { t: "Sul monte Carmelo sfidai 450 profeti di Baal.", rif: "1 Re 18:19, 22" },
      { t: "Il mio successore fu Eliseo, sul quale gettai la mia veste ufficiale.", rif: "1 Re 19:16, 19" },
      { t: "Fui portato via in un turbine, mentre apparivano un carro di fuoco e cavalli di fuoco.", rif: "2 Re 2:11" }
    ]},
    { serata: 1, livello: "facile", nome: "Pietro", indizi: [
      { t: "Gesù guarì mia suocera dalla febbre.", rif: "Matteo 8:14, 15" },
      { t: "Mio fratello si chiamava Andrea e insieme facevamo i pescatori.", rif: "Matteo 4:18" },
      { t: "Camminai sull’acqua, ma poi ebbi paura e cominciai ad affondare.", rif: "Matteo 14:29, 30" },
      { t: "Rinnegai Gesù tre volte, prima che il gallo cantasse.", rif: "Matteo 26:74, 75" },
      { t: "Il mio primo nome era Simone ed ero un apostolo di Gesù.", rif: "Matteo 10:2" }
    ]},
    { serata: 1, livello: "media", nome: "Rut", indizi: [
      { t: "Sono una delle antenate di Gesù.", rif: "Matteo 1:5" },
      { t: "Andai a spigolare nel campo di un uomo di nome Bòaz.", rif: "Rut 2:3" },
      { t: "Ero moabita e rimasi vedova.", rif: "Rut 1:4, 5" },
      { t: "Dissi a mia suocera: “Il tuo popolo sarà il mio popolo, e il tuo Dio il mio Dio”.", rif: "Rut 1:16" },
      { t: "Un libro della Bibbia porta il mio nome e mia suocera si chiamava Naomi.", rif: "Rut 1:22" }
    ]},
    { serata: 1, livello: "facile", nome: "Daniele", indizi: [
      { t: "A Babilonia mi diedero il nome di Baltassàr.", rif: "Daniele 1:7" },
      { t: "Chiesi di non mangiare i cibi del re e di ricevere solo cibi vegetali e acqua.", rif: "Daniele 1:8, 12" },
      { t: "Lessi e spiegai la misteriosa scritta apparsa sul muro durante un banchetto.", rif: "Daniele 5:25-28" },
      { t: "Pregavo tre volte al giorno davanti alle finestre aperte verso Gerusalemme.", rif: "Daniele 6:10" },
      { t: "Fui gettato nella fossa dei leoni, ma un angelo chiuse loro la bocca.", rif: "Daniele 6:16, 22" }
    ]},

    { serata: 1, livello: "difficile", nome: "Neemia", indizi: [
      { t: "Le mura furono completate in 52 giorni.", rif: "Neemia 6:15" },
      { t: "Sanballàt e Tobìa si opposero al mio lavoro e ci derisero.", rif: "Neemia 4:1-3" },
      { t: "Ero coppiere del re Artasèrse.", rif: "Neemia 1:11; 2:1" },
      { t: "Quando il re mi chiese cosa volevo, subito pregai l’Iddio dei cieli.", rif: "Neemia 2:4" },
      { t: "Guidai la ricostruzione delle mura di Gerusalemme.", rif: "Neemia 2:17" }
    ]},
    { serata: 1, livello: "media", nome: "Càleb", indizi: [
      { t: "Promisi mia figlia Acsa in moglie a chi avesse conquistato Chiriàt-Sèfer.", rif: "Giosuè 15:16" },
      { t: "Ero figlio di Iefùnne, della tribù di Giuda.", rif: "Numeri 13:6" },
      { t: "A 85 anni chiesi a Giosuè la regione montuosa, e lui mi diede Èbron.", rif: "Giosuè 14:10-13" },
      { t: "Fui uno dei 12 uomini mandati a esplorare Cànaan.", rif: "Numeri 13:2, 6" },
      { t: "Io e Giosuè fummo gli unici esploratori a incoraggiare il popolo a entrare nel paese.", rif: "Numeri 14:6-9" }
    ]},

    { serata: 2, livello: "facile", nome: "Mosè", indizi: [
      { t: "Fuggii nel paese di Madian e lì feci il pastore.", rif: "Esodo 2:15; 3:1" },
      { t: "Mio fratello Aronne parlava al popolo al posto mio.", rif: "Esodo 4:14-16" },
      { t: "Vidi un roveto che bruciava ma non si consumava.", rif: "Esodo 3:2" },
      { t: "Da neonato fui nascosto in una cesta di papiro tra le canne del Nilo.", rif: "Esodo 2:3" },
      { t: "Guidai Israele fuori dall’Egitto e attraverso il Mar Rosso.", rif: "Esodo 14:21, 22" }
    ]},
    { serata: 2, livello: "facile", nome: "Davide", indizi: [
      { t: "Ero il più giovane dei figli di Iesse.", rif: "1 Samuele 16:11" },
      { t: "Suonavo la cetra per dare sollievo al re Sàul.", rif: "1 Samuele 16:23" },
      { t: "Il mio amico più caro era Gionatan, il figlio del re.", rif: "1 Samuele 18:1" },
      { t: "Da pastore uccisi un leone e un orso per difendere il gregge.", rif: "1 Samuele 17:34-36" },
      { t: "Sconfissi il gigante Golia con una fionda e una pietra.", rif: "1 Samuele 17:49, 50" }
    ]},
    { serata: 2, livello: "difficile", nome: "Abigàil", indizi: [
      { t: "La Bibbia mi descrive come una donna saggia e bella.", rif: "1 Samuele 25:3" },
      { t: "Mio marito Nàbal era rude e malvagio.", rif: "1 Samuele 25:3" },
      { t: "Caricai sugli asini pagnotte, vino, uva passa e fichi secchi.", rif: "1 Samuele 25:18" },
      { t: "Con le mie parole impedii a Davide di vendicarsi da solo.", rif: "1 Samuele 25:32, 33" },
      { t: "Dopo la morte di Nàbal diventai moglie di Davide.", rif: "1 Samuele 25:42" }
    ]},
    { serata: 2, livello: "media", nome: "Paolo", indizi: [
      { t: "Ero della tribù di Beniamino ed ero fariseo.", rif: "Filippesi 3:5" },
      { t: "Per mantenermi fabbricavo tende, come Aquila e Priscilla.", rif: "Atti 18:2, 3" },
      { t: "Assistetti all’uccisione di Stefano e custodii i mantelli di chi lo lapidava.", rif: "Atti 7:58; 22:20" },
      { t: "Sulla strada per Damasco fui accecato da una luce dal cielo.", rif: "Atti 9:3, 8" },
      { t: "Prima mi chiamavo Sàulo e perseguitavo i discepoli di Gesù.", rif: "Atti 13:9" }
    ]},
    { serata: 2, livello: "facile", nome: "Giona", indizi: [
      { t: "Ero figlio di Amittài.", rif: "Giona 1:1" },
      { t: "Dio fece crescere una zucca a fiasco per farmi ombra, poi mandò un verme a farla seccare.", rif: "Giona 4:6, 7" },
      { t: "Dio mi mandò a Nìnive, ma io scappai su una nave diretta a Tàrsis.", rif: "Giona 1:2, 3" },
      { t: "Durante una tempesta i marinai mi gettarono in mare.", rif: "Giona 1:15" },
      { t: "Rimasi tre giorni e tre notti nel ventre di un grosso pesce.", rif: "Giona 1:17" }
    ]},
    { serata: 2, livello: "facile", nome: "Noè", indizi: [
      { t: "La Bibbia mi chiama “predicatore di giustizia”.", rif: "2 Pietro 2:5" },
      { t: "Mio padre si chiamava Làmec.", rif: "Genesi 5:28, 29" },
      { t: "Mandai fuori un corvo e poi una colomba.", rif: "Genesi 8:7, 8" },
      { t: "I miei figli si chiamavano Sem, Cam e Iàfet.", rif: "Genesi 6:10" },
      { t: "Costruii un’arca per salvare la mia famiglia e gli animali dal Diluvio.", rif: "Genesi 6:14; 7:7" }
    ]},

    { serata: 2, livello: "media", nome: "Bàrnaba", indizi: [
      { t: "Ero un levita di Cipro e il mio nome era Giuseppe.", rif: "Atti 4:36" },
      { t: "Vendetti un pezzo di terra e portai il denaro agli apostoli.", rif: "Atti 4:37" },
      { t: "Portai Sàulo dagli apostoli quando tutti avevano paura di lui.", rif: "Atti 9:26, 27" },
      { t: "Lo spirito santo mandò me e Sàulo (Paolo) nel primo viaggio missionario.", rif: "Atti 13:2-4" },
      { t: "Gli apostoli mi diedero un soprannome che significa “figlio di conforto”.", rif: "Atti 4:36" }
    ]},

    { serata: "R", livello: "media", nome: "Abraamo", indizi: [
      { t: "Partii dalla città di Ur dei caldei.", rif: "Genesi 11:31" },
      { t: "Mio nipote si chiamava Lot.", rif: "Genesi 12:5" },
      { t: "Sono chiamato “amico di Geova”.", rif: "Giacomo 2:23" },
      { t: "Mia moglie Sara mi diede un figlio, Isacco, quando avevo 100 anni.", rif: "Genesi 21:2, 5" },
      { t: "Prima il mio nome era Abramo.", rif: "Genesi 17:5" }
    ]},
    { serata: "R", livello: "difficile", nome: "Gedeone", indizi: [
      { t: "Battevo il grano nel torchio per il vino per nasconderlo ai madianiti.", rif: "Giudici 6:11" },
      { t: "Chiesi a Dio un segno usando un vello di lana.", rif: "Giudici 6:37" },
      { t: "Il mio esercito fu ridotto da 32.000 a soli 300 uomini.", rif: "Giudici 7:3, 7" },
      { t: "I miei uomini avevano corni e grosse giare con dentro delle torce.", rif: "Giudici 7:16" },
      { t: "Sconfissi i madianiti e il paese fu in pace per 40 anni.", rif: "Giudici 8:28" }
    ]},
{ serata: "R", livello: "facile", nome: "Sansone", indizi: [
      { t: "Mia madre era sterile, finché un angelo di Geova le annunciò che avrebbe avuto un figlio.", rif: "Giudici 13:3" },
      { t: "Sulla mia testa non doveva mai passare il rasoio: ero nazireo di Dio fin dalla nascita.", rif: "Giudici 13:5; 16:17" },
      { t: "Una donna di nome Dàlila cercò di scoprire da dove veniva la mia grande forza.", rif: "Giudici 16:5" },
      { t: "I filistei mi catturarono e mi cavarono gli occhi.", rif: "Giudici 16:21" },
      { t: "Morii facendo crollare la casa dei filistei dopo aver spinto le due colonne centrali.", rif: "Giudici 16:29, 30" }
    ]},
    { serata: "R", livello: "facile", nome: "Adamo", indizi: [
      { t: "Fui formato dalla polvere del suolo.", rif: "Genesi 2:7" },
      { t: "Fui messo nel giardino di Èden perché lo coltivassi e ne avessi cura.", rif: "Genesi 2:15" },
      { t: "Diedi un nome a tutte le creature viventi.", rif: "Genesi 2:19" },
      { t: "Dio mi fece cadere in un profondo sonno e dalla mia costola formò la donna.", rif: "Genesi 2:21, 22" },
      { t: "Mia moglie si chiamava Eva.", rif: "Genesi 3:20" }
    ]},
    { serata: "R", livello: "media", nome: "Giobbe", indizi: [
      { t: "Vivevo nel paese di Uz.", rif: "Giobbe 1:1" },
      { t: "Avevo sette figli e tre figlie.", rif: "Giobbe 1:2" },
      { t: "Tre amici, Èlifaz, Bìldad e Zòfar, vennero a consolarmi.", rif: "Giobbe 2:11" },
      { t: "Mia moglie mi disse: “Maledici Dio e muori!”", rif: "Giobbe 2:9" },
      { t: "Dopo la mia prova Geova mi ristabilì e mi diede il doppio di ciò che avevo prima.", rif: "Giobbe 42:10" }
    ]},
    { serata: "R", livello: "media", nome: "Samuele", indizi: [
      { t: "Mia madre mi diede questo nome dicendo: “L’ho chiesto a Geova”.", rif: "1 Samuele 1:20" },
      { t: "Da ragazzo servivo Geova presso Eli.", rif: "1 Samuele 3:1" },
      { t: "Una notte Geova mi chiamò e io corsi da Eli pensando che fosse stato lui.", rif: "1 Samuele 3:4, 5" },
      { t: "Tutto Israele seppe che ero un profeta di Geova.", rif: "1 Samuele 3:20" },
      { t: "Unsi Davide davanti ai suoi fratelli.", rif: "1 Samuele 16:13" }
    ]},
    { serata: "R", livello: "media", nome: "Zaccheo", indizi: [
      { t: "Abitavo a Gerico ed ero il capo degli esattori di tasse.", rif: "Luca 19:1, 2" },
      { t: "Ero basso di statura e la folla mi impediva di vedere.", rif: "Luca 19:3" },
      { t: "Salii su un sicomoro per vedere Gesù passare.", rif: "Luca 19:4" },
      { t: "Gesù disse che si sarebbe fermato a casa mia.", rif: "Luca 19:5" },
      { t: "Promisi di dare metà dei miei beni ai poveri e di restituire il quadruplo a chi avevo defraudato.", rif: "Luca 19:8" }
    ]},
    { serata: "R", livello: "difficile", nome: "Giosìa", indizi: [
      { t: "Diventai re a 8 anni e regnai 31 anni a Gerusalemme.", rif: "2 Re 22:1" },
      { t: "Il sommo sacerdote Ilchìa trovò nella casa di Geova il libro della Legge.", rif: "2 Re 22:8" },
      { t: "Quando sentii le parole del libro della Legge mi strappai le vesti.", rif: "2 Re 22:11" },
      { t: "Mandai a consultare la profetessa Ulda.", rif: "2 Re 22:14" },
      { t: "Feci togliere dal tempio gli oggetti per Baal e feci celebrare la Pasqua per Geova.", rif: "2 Re 23:4, 21" }
    ]},
    { serata: "R", livello: "difficile", nome: "Tabìta", indizi: [
      { t: "Ero una discepola e vivevo a Ioppe.", rif: "Atti 9:36" },
      { t: "Il mio nome significa “Gazzella”.", rif: "Atti 9:36" },
      { t: "Facevo molte opere buone e atti di misericordia.", rif: "Atti 9:36" },
      { t: "Le vedove mostrarono a Pietro le tuniche e i mantelli che avevo fatto.", rif: "Atti 9:39" },
      { t: "Morii, ma Pietro mi disse: “Tabìta, alzati!” e io aprii gli occhi.", rif: "Atti 9:40" }
    ]},
    { serata: "R", livello: "difficile", nome: "Debora", indizi: [
      { t: "Ero moglie di Lappidòt.", rif: "Giudici 4:4" },
      { t: "Giudicavo gli israeliti sotto una palma, tra Rama e Betel.", rif: "Giudici 4:4, 5" },
      { t: "Ero una profetessa e feci chiamare Bàrac.", rif: "Giudici 4:4, 6" },
      { t: "Dissi a Bàrac che Geova avrebbe consegnato Sìsera nelle mani di una donna.", rif: "Giudici 4:9" },
      { t: "Cantai con Bàrac un canto di vittoria.", rif: "Giudici 5:1" }
    ]},
    { serata: "R", livello: "difficile", nome: "Naàman", indizi: [
      { t: "Mi arrabbiai quando mi fu detto di lavarmi nel fiume, perché pensavo che i fiumi del mio paese fossero migliori.", rif: "2 Re 5:11, 12" },
      { t: "Una ragazzina israelita, catturata in guerra, servì mia moglie e parlò di un profeta a Samarìa.", rif: "2 Re 5:2, 3" },
      { t: "Portai al re d’Israele una lettera del mio re, insieme a dei doni.", rif: "2 Re 5:5, 6" },
      { t: "Dopo essermi immerso sette volte nel Giordano la mia carne tornò come quella di un ragazzino.", rif: "2 Re 5:14" },
      { t: "Ero il comandante dell’esercito di Siria e avevo la lebbra.", rif: "2 Re 5:1" }
    ]},
    { serata: "R", livello: "difficile", nome: "Èud", indizi: [
      { t: "Appartenevo alla tribù di Beniamino e portai un tributo a un re di Mòab.", rif: "Giudici 3:15" },
      { t: "Mi feci una spada a due tagli e la legai sulla coscia destra, sotto i vestiti.", rif: "Giudici 3:16" },
      { t: "Dissi al re di avere un messaggio segreto da parte di Dio, e lui fece uscire tutti.", rif: "Giudici 3:19, 20" },
      { t: "Il re Èglon, molto grasso, morì nella sua stanza al piano di sopra.", rif: "Giudici 3:17, 21, 22" },
      { t: "Ero mancino, e Geova mi suscitò come salvatore per Israele.", rif: "Giudici 3:15" }
    ]},
    { serata: "R", livello: "difficile", nome: "Iàel", indizi: [
      { t: "Mio marito si chiamava Hèber, ed era chenita.", rif: "Giudici 4:17" },
      { t: "C’era pace tra la famiglia di mio marito e Iàbin, re di Cànaan.", rif: "Giudici 4:17" },
      { t: "Accolsi nella mia tenda un capo militare in fuga e gli diedi da bere.", rif: "Giudici 4:17-19" },
      { t: "Dèbora aveva detto a Bàrac che la gloria della vittoria sarebbe andata a una donna.", rif: "Giudici 4:9" },
      { t: "Presi un piolo della tenda e lo conficcai nella tempia di Sìsera mentre dormiva.", rif: "Giudici 4:21" }
    ]},
    { serata: "R", livello: "difficile", nome: "Ioiachìn", indizi: [
      { t: "Mia madre si chiamava Neùsta.", rif: "2 Re 24:8" },
      { t: "Diventai re di Giuda a 18 anni e regnai solo tre mesi a Gerusalemme.", rif: "2 Re 24:8" },
      { t: "Mi arresi a Nabucodònosor e fui portato in esilio a Babilonia insieme a mia madre e ai miei funzionari.", rif: "2 Re 24:12, 15" },
      { t: "Al mio posto fu fatto re mio zio Mattanìa, che prese il nome di Sedechìa.", rif: "2 Re 24:17" },
      { t: "Dopo 37 anni di esilio il re Evìl-Meròdac mi fece uscire di prigione e mangiai alla sua tavola.", rif: "2 Re 25:27-29" }
    ]},
    { serata: "R", livello: "media", nome: "Ezechìa", indizi: [
      { t: "Mia madre si chiamava Abi, figlia di Zaccarìa.", rif: "2 Re 18:2" },
      { t: "Per pagare il tributo al re d’Assiria tolsi l’argento del tempio e del palazzo, e perfino l’oro dalle porte del tempio.", rif: "2 Re 18:14-16" },
      { t: "Distrussi il serpente di rame fatto da Mosè, perché il popolo gli bruciava sacrifici.", rif: "2 Re 18:4" },
      { t: "Pregai e piansi, e Geova mi concesse altri 15 anni di vita.", rif: "2 Re 20:5, 6" },
      { t: "Come segno della guarigione, l’ombra tornò indietro di dieci gradini sulla scala di Àcaz, mio padre.", rif: "2 Re 20:8-11" }
    ]},
    { serata: "R", livello: "media", nome: "Lidia", indizi: [
      { t: "Venivo da una città chiamata Tiàtira.", rif: "Atti 16:14" },
      { t: "Vivevo a Filippi, in Macedonia, e ascoltavo la predicazione presso un fiume.", rif: "Atti 16:12, 13" },
      { t: "Vendevo stoffe color porpora.", rif: "Atti 16:14" },
      { t: "Geova mi aprì il cuore perché capissi ciò che diceva Paolo.", rif: "Atti 16:14" },
      { t: "Mi battezzai con la mia famiglia e insistetti perché Paolo e i suoi compagni restassero a casa mia.", rif: "Atti 16:15" }
    ]},
    { serata: "R", livello: "media", nome: "Stefano", indizi: [
      { t: "Fui scelto con altri sei uomini per distribuire il cibo alle vedove.", rif: "Atti 6:3, 5" },
      { t: "Ero pieno di fede e di spirito santo e compivo prodigi e segni tra il popolo.", rif: "Atti 6:5, 8" },
      { t: "Davanti al Sinedrio il mio volto sembrava quello di un angelo.", rif: "Atti 6:15" },
      { t: "Prima di morire vidi i cieli aperti e Gesù in piedi alla destra di Dio.", rif: "Atti 7:55, 56" },
      { t: "Fui lapidato fuori dalla città, mentre un giovane di nome Sàulo custodiva i mantelli dei testimoni.", rif: "Atti 7:58-60" }
    ]},
    { serata: "R", livello: "facile", nome: "Marta", indizi: [
      { t: "Abitavo a Betània con mia sorella Maria e nostro fratello.", rif: "Giovanni 11:1" },
      { t: "Dissi a Gesù che, se fosse stato lì, mio fratello non sarebbe morto.", rif: "Giovanni 11:21" },
      { t: "Ero ansiosa e agitata per molte faccende, mentre mia sorella ascoltava Gesù.", rif: "Luca 10:39-41" },
      { t: "Mi lamentai con Gesù perché mia sorella mi lasciava a servire da sola.", rif: "Luca 10:40" },
      { t: "Mio fratello Lazzaro fu risuscitato da Gesù.", rif: "Giovanni 11:43, 44" }
    ]},
{ serata: "R", livello: "difficile", nome: "Charles Taze Russell", indizi: [
      { t: "Morii il 31 ottobre 1916, a 64 anni, su un treno che viaggiava attraverso il Texas.", rif: "wol.jw.org: Noteworthy Events in the Modern-day History of Jehovah’s Witnesses" },
      { t: "Nell’aprile 1909 la sede della Società fu trasferita a Brooklyn, New York, quando ero io a guidarla.", rif: "wol.jw.org: Noteworthy Events in the Modern-day History of Jehovah’s Witnesses" },
      { t: "Nel 1884 la Società che avevo fondato fu registrata legalmente in Pennsylvania.", rif: "wol.jw.org: Noteworthy Events in the Modern-day History of Jehovah’s Witnesses" },
      { t: "Nel luglio 1879 uscì il primo numero della rivista Zion’s Watch Tower, oggi La Torre di Guardia, da me pubblicata.", rif: "wol.jw.org: Noteworthy Events in the Modern-day History of Jehovah’s Witnesses" },
      { t: "Nel 1870 con un gruppo di Pittsburgh e Allegheny, in Pennsylvania, iniziai uno studio sistematico della Bibbia.", rif: "wol.jw.org: Noteworthy Events in the Modern-day History of Jehovah’s Witnesses" }
    ]},
    { serata: "R", livello: "difficile", nome: "Joseph F. Rutherford", indizi: [
      { t: "Morii l’8 gennaio 1942 a San Diego, in California; cinque giorni dopo N. H. Knorr mi succedette come presidente.", rif: "wol.jw.org: Noteworthy Events in the Modern-day History of Jehovah’s Witnesses" },
      { t: "Il 26 febbraio 1922 usai per la prima volta la radio, trasmettendo in California un discorso biblico.", rif: "wol.jw.org: Noteworthy Events in the Modern-day History of Jehovah’s Witnesses" },
      { t: "Il 26 luglio 1931, a un’assemblea a Columbus, Ohio, fu adottata la risoluzione con il nome Testimoni di Geova.", rif: "wol.jw.org: Noteworthy Events in the Modern-day History of Jehovah’s Witnesses" },
      { t: "Il 4 maggio 1919, a Los Angeles, tenni il discorso pubblico “La speranza per l’umanità afflitta” in un auditorium così affollato che fu ripetuto.", rif: "wol.jw.org: Noteworthy Events in the Modern-day History of Jehovah’s Witnesses" },
      { t: "Il 6 gennaio 1917 divenni presidente della Società Watch Tower, dopo la morte di Charles Taze Russell.", rif: "wol.jw.org: Noteworthy Events in the Modern-day History of Jehovah’s Witnesses" }
    ]}
  ],

  /* -------------------------------------------------------------------
     MANCHE 2 — LA RUOTA DELLA PAROLA
     Si gira la ruota, poi si risponde. livello: facile / media / difficile
     ------------------------------------------------------------------- */
  ruota: [
    { serata: 1, tipo: "Completa il versetto", livello: "facile", domanda: "“In principio Dio creò i ____ e la ____.”", risposta: "cieli, terra", rif: "Genesi 1:1" },
    { serata: 1, tipo: "Completa il versetto", livello: "facile", domanda: "“Dio è ____.”", risposta: "amore", rif: "1 Giovanni 4:8" },
    { serata: 1, tipo: "Completa il versetto", livello: "facile", domanda: "“C’è più felicità nel ____ che nel ____.”", risposta: "dare, ricevere", rif: "Atti 20:35" },
    { serata: 1, tipo: "Completa il versetto", livello: "facile", domanda: "“Tutti sappiano che tu, il cui nome è ____, tu solo sei l’Altissimo su tutta la terra!”", risposta: "Geova", rif: "Salmo 83:18" },
    { serata: 1, tipo: "Chi l’ha detto?", livello: "media", domanda: "“Quanto a me e alla mia casa, serviremo Geova.”", risposta: "Giosuè", rif: "Giosuè 24:15" },
    { serata: 1, tipo: "Chi l’ha detto?", livello: "media", domanda: "“Ecco la schiava di Geova!”", risposta: "Maria, la madre di Gesù", rif: "Luca 1:38" },
    { serata: 1, tipo: "Chi l’ha detto?", livello: "media", domanda: "“Eccomi! Manda me!”", risposta: "Isaia", rif: "Isaia 6:8" },
    { serata: 1, tipo: "Dove si trova?", livello: "media", domanda: "In quale libro biblico si parla del “frutto dello spirito”: amore, gioia, pace...?", risposta: "Galati", rif: "Galati 5:22, 23" },
    { serata: 1, tipo: "Dove si trova?", livello: "media", domanda: "La preghiera modello che inizia con “Padre nostro che sei nei cieli” si trova in Matteo. In quale capitolo?", risposta: "Matteo 6", rif: "Matteo 6:9" },
    { serata: 1, tipo: "Completa il versetto", livello: "media", domanda: "“Confida in Geova con tutto il tuo ____.”", risposta: "cuore", rif: "Proverbi 3:5" },
    { serata: 1, tipo: "Completa il versetto", livello: "media", domanda: "“Avvicinatevi a Dio, ed egli si ____ a voi.”", risposta: "avvicinerà", rif: "Giacomo 4:8" },
    { serata: 1, tipo: "Chi l’ha scritto?", livello: "difficile", domanda: "Quale profeta scrisse che il Messia sarebbe venuto da Betlemme?", risposta: "Michea", rif: "Michea 5:2" },
    { serata: 1, tipo: "Chi l’ha detto?", livello: "difficile", domanda: "“Ubbidire a Geova è meglio del sacrificio.”", risposta: "Samuele", rif: "1 Samuele 15:22" },
    { serata: 1, tipo: "Completa il versetto", livello: "difficile", domanda: "“Il nome di Geova è una forte ____.”", risposta: "torre", rif: "Proverbi 18:10" },
    { serata: 1, tipo: "Chi l’ha scritto?", livello: "difficile", domanda: "Quale profeta scrisse che Geova non prova piacere nella morte del malvagio?", risposta: "Ezechiele", rif: "Ezechiele 33:11" },

    { serata: 2, tipo: "Completa il versetto", livello: "facile", domanda: "“Conoscerete la ____, e la ____ vi renderà liberi.”", risposta: "verità, verità", rif: "Giovanni 8:32" },
    { serata: 2, tipo: "Chi l’ha detto?", livello: "facile", domanda: "“Dove andrai tu andrò anch’io.”", risposta: "Rut", rif: "Rut 1:16" },
    { serata: 2, tipo: "Completa il versetto", livello: "facile", domanda: "Dio “asciugherà ogni ____ dai loro occhi, e la morte non ci sarà più”.", risposta: "lacrima", rif: "Rivelazione 21:4" },
    { serata: 2, tipo: "Completa il versetto", livello: "facile", domanda: "“Questa buona notizia del ____ sarà predicata in tutta la terra abitata.”", risposta: "Regno", rif: "Matteo 24:14" },
    { serata: 2, tipo: "Chi l’ha detto?", livello: "media", domanda: "“Signore, da chi ce ne andremo? Tu hai parole di vita eterna.”", risposta: "Pietro", rif: "Giovanni 6:68" },
    { serata: 2, tipo: "Chi l’ha detto?", livello: "media", domanda: "“Il mio cibo è fare la volontà di colui che mi ha mandato.”", risposta: "Gesù", rif: "Giovanni 4:34" },
    { serata: 2, tipo: "Completa il versetto", livello: "media", domanda: "“Gettate su di lui tutte le vostre ____, perché egli ha cura di voi.”", risposta: "preoccupazioni", rif: "1 Pietro 5:7" },
    { serata: 2, tipo: "Dove si trova?", livello: "media", domanda: "In quale libro si legge: “Chi cammina con i saggi diventerà saggio”?", risposta: "Proverbi", rif: "Proverbi 13:20" },
    { serata: 2, tipo: "Completa il versetto", livello: "media", domanda: "“Felici quelli che sono consapevoli del loro bisogno ____.”", risposta: "spirituale", rif: "Matteo 5:3" },
    { serata: 2, tipo: "Dove si trova?", livello: "difficile", domanda: "Quale lettera di Paolo dice: “Tutta la Scrittura è ispirata da Dio”?", risposta: "2 Timoteo", rif: "2 Timoteo 3:16" },
    { serata: 2, tipo: "Chi l’ha detto?", livello: "difficile", domanda: "Quale re disse a Daniele: “Il vostro Dio è veramente un Dio di dèi”?", risposta: "Nabucodonosor", rif: "Daniele 2:47" },
    { serata: 2, tipo: "Completa il versetto", livello: "difficile", domanda: "“La fede è la ____ che quello che si spera si realizzerà.”", risposta: "certezza", rif: "Ebrei 11:1" },
    { serata: 2, tipo: "Chi l’ha scritto?", livello: "difficile", domanda: "Quale profeta scrisse: “Cercate Geova, voi tutti umili della terra”?", risposta: "Sofonia", rif: "Sofonia 2:3" },
    { serata: 2, tipo: "Chi l’ha detto?", livello: "difficile", domanda: "“In poco tempo mi persuaderesti a diventare cristiano.”", risposta: "Il re Agrìppa", rif: "Atti 26:28" },
    { serata: 2, tipo: "Dove si trova?", livello: "difficile", domanda: "In quale lettera Paolo scrisse: “Le cattive compagnie corrompono le buone abitudini”?", risposta: "1 Corinti", rif: "1 Corinti 15:33" },

    { serata: "R", tipo: "Chi l’ha detto?", livello: "media", domanda: "“Parla, il tuo servitore ascolta.”", risposta: "Samuele", rif: "1 Samuele 3:10" },
    { serata: "R", tipo: "Completa il versetto", livello: "media", domanda: "“La tua parola è una ____ per il mio piede.”", risposta: "lampada", rif: "Salmo 119:105" },
    { serata: "R", tipo: "Chi l’ha detto?", livello: "media", domanda: "“Che cos’è la verità?”", risposta: "Pilato", rif: "Giovanni 18:38" },
    { serata: "R", tipo: "Completa il versetto", livello: "difficile", domanda: "“Trasformeranno le loro spade in ____.”", risposta: "vomeri", rif: "Isaia 2:4" },
{ serata: "R", tipo: "Completa il versetto", livello: "facile", domanda: "“Geova è il mio Pastore. Non mi mancherà ____.”", risposta: "nulla", rif: "Salmo 23:1" },
    { serata: "R", tipo: "Chi l’ha detto?", livello: "facile", domanda: "“Non lo so. Sono forse il custode di mio fratello?”", risposta: "Caino", rif: "Genesi 4:9" },
    { serata: "R", tipo: "Completa il versetto", livello: "facile", domanda: "“Dio ha tanto amato il mondo che ha dato il suo Figlio ____.”", risposta: "unigenito", rif: "Giovanni 3:16" },
    { serata: "R", tipo: "Dove si trova?", livello: "facile", domanda: "In quale libro biblico si racconta di un uomo fedele gettato nella fossa dei leoni?", risposta: "Daniele", rif: "Daniele 6:16" },
    { serata: "R", tipo: "Chi l’ha detto?", livello: "media", domanda: "“Geova ha dato e Geova ha tolto. Si continui a lodare il nome di Geova.”", risposta: "Giobbe", rif: "Giobbe 1:21" },
    { serata: "R", tipo: "Completa il versetto", livello: "media", domanda: "“La risposta mite allontana il ____, ma le parole aspre suscitano ira.”", risposta: "furore", rif: "Proverbi 15:1" },
    { serata: "R", tipo: "Dove si trova?", livello: "media", domanda: "In quale libro si legge: “Per ogni cosa c’è un tempo stabilito, un tempo per ogni attività sotto il cielo”?", risposta: "Ecclesiaste", rif: "Ecclesiaste 3:1" },
    { serata: "R", tipo: "Chi l’ha detto?", livello: "media", domanda: "“Il tuo Dio, che servi con costanza, ti libererà.” Quale re lo disse a Daniele?", risposta: "Dario", rif: "Daniele 6:6, 16" },
    { serata: "R", tipo: "Chi l’ha detto?", livello: "difficile", domanda: "“Sono ebreo e adoro Geova, l’Iddio dei cieli, colui che ha fatto il mare e la terraferma.”", risposta: "Giona", rif: "Giona 1:9" },
    { serata: "R", tipo: "Completa il versetto", livello: "difficile", domanda: "“Il giusto vivrà grazie alla sua ____.”", risposta: "fedeltà", rif: "Abacuc 2:4" },
    { serata: "R", tipo: "Dove si trova?", livello: "difficile", domanda: "In quale libro si legge: “Ricorda, quindi, il tuo grande Creatore nei giorni della tua giovinezza”?", risposta: "Ecclesiaste", rif: "Ecclesiaste 12:1" },
    { serata: "R", tipo: "Chi l’ha scritto?", livello: "difficile", domanda: "Quale profeta scrisse: “Portate l’intera decima nel deposito, affinché ci sia cibo nella mia casa”?", risposta: "Malachia", rif: "Malachia 3:10" },
    { serata: "R", tipo: "Completa il versetto", livello: "media", domanda: "“Il vero amico ama in ogni circostanza e si dimostra un fratello nei momenti ____.”", risposta: "difficili", rif: "Proverbi 17:17" },
    { serata: "R", tipo: "Completa il versetto", livello: "facile", domanda: "“Non farti vincere dal male, ma continua a vincere il male con il ____.”", risposta: "bene", rif: "Romani 12:21" },
    { serata: "R", tipo: "Completa il versetto", livello: "difficile", domanda: "“Dio è il nostro rifugio e la nostra forza, un aiuto che si trova prontamente nelle ____.”", risposta: "difficoltà", rif: "Salmo 46:1" },
    { serata: "R", tipo: "Completa il versetto", livello: "facile", domanda: "“Non aver paura, perché io sono con te. Non essere ansioso, perché io sono il tuo ____.”", risposta: "Dio", rif: "Isaia 41:10" },
    { serata: "R", tipo: "Completa il versetto", livello: "difficile", domanda: "“E che cosa richiede da te Geova, se non di praticare la ____, di amare la lealtà e di camminare con modestia insieme al tuo Dio?”", risposta: "giustizia", rif: "Michea 6:8" },
    { serata: "R", tipo: "Completa il versetto", livello: "media", domanda: "“Se possibile, per quanto dipende da voi, siate ____ con tutti.”", risposta: "pacifici", rif: "Romani 12:18" },
    { serata: "R", tipo: "Chi l’ha detto?", livello: "media", domanda: "“Va’, raduna tutti i giudei che si trovano a Susa e digiunate per me.”", risposta: "Ester", rif: "Ester 4:16" },
    { serata: "R", tipo: "Chi l’ha detto?", livello: "facile", domanda: "“Tu mi affronti armato di spada, lancia e giavellotto, ma io ti affronto nel nome di Geova degli eserciti.”", risposta: "Davide", rif: "1 Samuele 17:45" },
    { serata: "R", tipo: "Chi l’ha detto?", livello: "difficile", domanda: "“In questa casa non c’è nessuno con più autorità di me, e lui non mi ha proibito nulla se non te, perché sei sua moglie.” Chi parlava, e a chi?", risposta: "Giuseppe, alla moglie di Potifar", rif: "Genesi 39:9" },
    { serata: "R", tipo: "Dove si trova?", livello: "media", domanda: "In quale lettera si legge: “Indossate la completa armatura di Dio per poter rimanere saldi contro le insidie del Diavolo”?", risposta: "Efesini", rif: "Efesini 6:11" },
    { serata: "R", tipo: "Chi l’ha scritto?", livello: "media", domanda: "Quale scrittore biblico, “schiavo di Dio e del Signore Gesù Cristo”, scrisse: “Così anche la fede senza opere è morta”?", risposta: "Giacomo", rif: "Giacomo 1:1; 2:26" },
    { serata: "R", tipo: "Vero o falso?", livello: "facile", domanda: "Davide sconfisse Golia con una fionda e una pietra, anche se non aveva una spada in mano.", risposta: "Vero", rif: "1 Samuele 17:50" },
    { serata: "R", tipo: "Storia e organizzazione", livello: "facile", domanda: "Come si chiamavano i Testimoni di Geova prima di adottare questo nome nel 1931?", risposta: "Studenti Biblici", rif: "jw.org: «Ninety Years Embracing the Name Jehovah’s Witnesses»" },
    { serata: "R", tipo: "Storia e organizzazione", livello: "facile", domanda: "Quale parola significa “casa di Dio” e indica le sedi delle filiali dei Testimoni di Geova?", risposta: "Betel", rif: "Genesi 28:19; jw.org: «Cos’è la Betel?»" },
    { serata: "R", tipo: "Storia e organizzazione", livello: "media", domanda: "In quale città americana, nell’Ohio, nel 1931 fu adottato il nome “Testimoni di Geova”?", risposta: "Columbus", rif: "jw.org: «Ninety Years Embracing the Name Jehovah’s Witnesses»" },
    { serata: "R", tipo: "Storia e organizzazione", livello: "media", domanda: "Quale profeta scrisse le parole “Voi siete i miei testimoni”, su cui si basa il nome adottato nel 1931?", risposta: "Isaia", rif: "Isaia 43:10-12; jw.org: «Ninety Years Embracing the Name Jehovah’s Witnesses»" },
    { serata: "R", tipo: "Storia e organizzazione", livello: "media", domanda: "Come si chiama la rivista che Charles Taze Russell iniziò a pubblicare nel 1879 e che oggi è La Torre di Guardia?", risposta: "La Torre di Guardia (all’inizio “Zion’s Watch Tower”)", rif: "jw.org: «Proclaiming the Lord’s Return (1870-1914)»" },
    { serata: "R", tipo: "Storia e organizzazione", livello: "media", domanda: "Quale scuola, aperta nel 1943, prepara missionari dei Testimoni di Geova?", risposta: "Galaad", rif: "jw.org: «La Scuola di Galaad…»" },
    { serata: "R", tipo: "Storia e organizzazione", livello: "media", domanda: "Nel 1950 fu presentata la prima parte della Traduzione del Nuovo Mondo. Quali Scritture conteneva?", risposta: "Le Scritture Greche Cristiane", rif: "jw.org: «New World Translation of the Christian Greek Scriptures First Released 75 Years Ago»" },
    { serata: "R", tipo: "Storia e organizzazione", livello: "difficile", domanda: "In quale anno uscì la Traduzione del Nuovo Mondo completa, con tutta la Bibbia?", risposta: "1961", rif: "jw.org: «New World Translation of the Christian Greek Scriptures First Released 75 Years Ago»" }
  ],

  /* -------------------------------------------------------------------
     MANCHE 3 — LA SCALA
     6 gradini di difficoltà crescente, 3 opzioni. "giusta" = 0, 1 o 2
     (0 = prima opzione). L'app mescola le opzioni da sola.
     ------------------------------------------------------------------- */
  scala: [
    { serata: 1, squadra: "A", domande: [
      { d: "Chi fu il primo uomo?", opzioni: ["Adamo", "Abele", "Set"], giusta: 0, rif: "1 Corinti 15:45" },
      { d: "Per quanti giorni e quante notti piovve durante il Diluvio?", opzioni: ["7", "40", "100"], giusta: 1, rif: "Genesi 7:12" },
      { d: "Quale apostolo era un esattore di tasse?", opzioni: ["Matteo", "Tommaso", "Filippo"], giusta: 0, rif: "Matteo 9:9" },
      { d: "In quale città nacque Gesù?", opzioni: ["Nazaret", "Betlemme", "Gerusalemme"], giusta: 1, rif: "Luca 2:4-7" },
      { d: "Quanti anni visse Matusalemme?", opzioni: ["912", "950", "969"], giusta: 2, rif: "Genesi 5:27" },
      { d: "Come si chiamava il padre di Giovanni Battista?", opzioni: ["Zaccaria", "Zaccheo", "Simeone"], giusta: 0, rif: "Luca 1:13" }
    ]},
    { serata: 1, squadra: "B", domande: [
      { d: "Chi rimase nel ventre di un grosso pesce?", opzioni: ["Elia", "Giona", "Amos"], giusta: 1, rif: "Giona 1:17" },
      { d: "Quanti apostoli scelse Gesù?", opzioni: ["7", "12", "70"], giusta: 1, rif: "Luca 6:13" },
      { d: "Chi costruì il tempio di Gerusalemme?", opzioni: ["Davide", "Saul", "Salomone"], giusta: 2, rif: "1 Re 6:1, 14" },
      { d: "Quale fu la prima piaga d’Egitto?", opzioni: ["Le rane", "L’acqua cambiata in sangue", "Le locuste"], giusta: 1, rif: "Esodo 7:20" },
      { d: "Come si chiamava la moglie di Isacco?", opzioni: ["Rachele", "Rebecca", "Lea"], giusta: 1, rif: "Genesi 24:67" },
      { d: "Su quale isola si trovava Giovanni quando ricevette la Rivelazione?", opzioni: ["Creta", "Patmo", "Cipro"], giusta: 1, rif: "Rivelazione 1:9" }
    ]},
    { serata: 2, squadra: "A", domande: [
      { d: "Quale animale parlò a Eva nel giardino di Eden?", opzioni: ["Il serpente", "Il leone", "L’asino"], giusta: 0, rif: "Genesi 3:1" },
      { d: "Chi tradì Gesù?", opzioni: ["Pietro", "Giuda Iscariota", "Tommaso"], giusta: 1, rif: "Matteo 26:14-16" },
      { d: "Quante persone si salvarono nell’arca?", opzioni: ["6", "8", "12"], giusta: 1, rif: "1 Pietro 3:20" },
      { d: "Per quanti anni Israele vagò nel deserto?", opzioni: ["40", "70", "400"], giusta: 0, rif: "Numeri 14:33" },
      { d: "Chi era il fratello gemello di Giacobbe?", opzioni: ["Ismaele", "Esaù", "Ruben"], giusta: 1, rif: "Genesi 25:24-26" },
      { d: "Quale re di Salem e sacerdote benedisse Abramo?", opzioni: ["Abimelec", "Ietro", "Melchisedec"], giusta: 2, rif: "Genesi 14:18, 19" }
    ]},
    { serata: 2, squadra: "B", domande: [
      { d: "Chi uccise Abele?", opzioni: ["Caino", "Set", "Lamec"], giusta: 0, rif: "Genesi 4:8" },
      { d: "Quale mare attraversò Israele uscendo dall’Egitto?", opzioni: ["Il Mar Morto", "Il Mar Rosso", "Il Mar di Galilea"], giusta: 1, rif: "Esodo 15:4" },
      { d: "Qual è il primo miracolo di Gesù narrato nei Vangeli?", opzioni: ["Camminare sull’acqua", "Moltiplicare i pani", "Cambiare l’acqua in vino a Cana"], giusta: 2, rif: "Giovanni 2:11" },
      { d: "Chi fu il primo re d’Israele?", opzioni: ["Davide", "Saul", "Samuele"], giusta: 1, rif: "1 Samuele 10:1, 24" },
      { d: "Quanti figli maschi ebbe Giacobbe?", opzioni: ["10", "12", "13"], giusta: 1, rif: "Genesi 35:22" },
      { d: "Come si chiamava lo schiavo a cui Pietro tagliò l’orecchio?", opzioni: ["Malco", "Barabba", "Cornelio"], giusta: 0, rif: "Giovanni 18:10" }
    ]},
    { serata: "R", squadra: "A", domande: [
      { d: "Chi ricevette da Dio le tavole con i Dieci Comandamenti?", opzioni: ["Aronne", "Mosè", "Giosuè"], giusta: 1, rif: "Esodo 34:28, 29" },
      { d: "Le mura di quale città crollarono dopo che Israele vi marciò intorno?", opzioni: ["Gerico", "Ai", "Babilonia"], giusta: 0, rif: "Giosuè 6:20" },
      { d: "Chi fu gettato nella fornace insieme a Sadrac e Abednego?", opzioni: ["Daniele", "Mesac", "Ezechiele"], giusta: 1, rif: "Daniele 3:20" },
      { d: "Quale profetessa giudicava Israele ai giorni di Barac?", opzioni: ["Miriam", "Debora", "Anna"], giusta: 1, rif: "Giudici 4:4" },
      { d: "Chi prese il posto di Giuda Iscariota tra i 12 apostoli?", opzioni: ["Barnaba", "Sila", "Mattia"], giusta: 2, rif: "Atti 1:26" },
      { d: "Quale re di Giuda iniziò a regnare a 8 anni?", opzioni: ["Giosia", "Ezechia", "Ioas"], giusta: 0, rif: "2 Re 22:1" }
    ]},
{ serata: "R", squadra: "A", domande: [
      { d: "Per quanti giorni e quante notti digiunò Gesù nel deserto?", opzioni: ["20", "40", "70"], giusta: 1, rif: "Matteo 4:2" },
      { d: "Chi interpretò i sogni del faraone d’Egitto?", opzioni: ["Daniele", "Mosè", "Giuseppe"], giusta: 2, rif: "Genesi 41:14-16" },
      { d: "Quale discepolo camminò sulle acque verso Gesù?", opzioni: ["Pietro", "Giovanni", "Andrea"], giusta: 0, rif: "Matteo 14:28, 29" },
      { d: "Come si chiamava la madre di Giovanni Battista?", opzioni: ["Maria", "Anna", "Elisabetta"], giusta: 2, rif: "Luca 1:13" },
      { d: "In quale città Paolo e Sila furono messi in prigione e un terremoto aprì le porte?", opzioni: ["Efeso", "Filippi", "Corinto"], giusta: 1, rif: "Atti 16:12, 25, 26" },
      { d: "Quale re vide una scritta misteriosa sul muro durante un grande banchetto?", opzioni: ["Baldassarre", "Nabucodonosor", "Dario"], giusta: 0, rif: "Daniele 5:1, 5" }
    ]},
    { serata: "R", squadra: "B", domande: [
      { d: "Chi vendette la primogenitura in cambio di pane e di minestra di lenticchie?", opzioni: ["Ismaele", "Esaù", "Ruben"], giusta: 1, rif: "Genesi 25:33, 34" },
      { d: "Come si chiamava la madre di Salomone?", opzioni: ["Betsabèa", "Abigàil", "Mical"], giusta: 0, rif: "2 Samuele 12:24" },
      { d: "Quale profeta sfidò i profeti di Baal sul monte Carmelo?", opzioni: ["Eliseo", "Natan", "Elia"], giusta: 2, rif: "1 Re 18:19-24" },
      { d: "Quale giovane, che serviva Geova presso Eli, fu chiamato da Dio di notte?", opzioni: ["Davide", "Samuele", "Giosuè"], giusta: 1, rif: "1 Samuele 3:1, 4" },
      { d: "Chi fu guarito dalla lebbra dopo essersi immerso sette volte nel Giordano?", opzioni: ["Naàman", "Eliseo", "Giobbe"], giusta: 0, rif: "2 Re 5:10, 14" },
      { d: "Quanti anni aveva Mosè quando parlò al faraone insieme ad Aronne?", opzioni: ["40", "80", "120"], giusta: 1, rif: "Esodo 7:7" }
    ]},
    { serata: "R", squadra: "A", domande: [
      { d: "Chi fu lapidato mentre pregava: “Geova, non imputare loro questo peccato”?", opzioni: ["Stefano", "Giacomo", "Filippo"], giusta: 0, rif: "Atti 7:59, 60" },
      { d: "Quale moabita sposò Bòaz?", opzioni: ["Naomi", "Orpa", "Rut"], giusta: 2, rif: "Rut 4:13" },
      { d: "Quante pietre lisce scelse Davide dal torrente prima di affrontare Golia?", opzioni: ["3", "5", "7"], giusta: 1, rif: "1 Samuele 17:40" },
      { d: "Come si chiamava il padre degli apostoli Giacomo e Giovanni?", opzioni: ["Zebedèo", "Alfeo", "Giona"], giusta: 0, rif: "Matteo 4:21" },
      { d: "Quale re di Giuda fu colpito dalla lebbra perché volle bruciare incenso nel tempio?", opzioni: ["Giosia", "Uzzìa", "Ezechia"], giusta: 1, rif: "2 Cronache 26:16-19" },
      { d: "Quale profeta ricevette da Dio l’ordine di sposare Gòmer?", opzioni: ["Amos", "Gioele", "Osèa"], giusta: 2, rif: "Osea 1:2, 3" }
    ]},
    { serata: "R", squadra: "B", domande: [
      { d: "Chi fu nutrito dai corvi presso il torrente di Cherìt?", opzioni: ["Giona", "Elia", "Eliseo"], giusta: 1, rif: "1 Re 17:2-6" },
      { d: "Come si chiamava la sorella di Aronne, chiamata “la profetessa”?", opzioni: ["Debora", "Anna", "Miriam"], giusta: 2, rif: "Esodo 15:20" },
      { d: "Quale apostolo disse che non avrebbe creduto alla risurrezione se non avesse visto il segno dei chiodi nelle mani di Gesù?", opzioni: ["Tommaso", "Filippo", "Bartolomeo"], giusta: 0, rif: "Giovanni 20:24, 25" },
      { d: "Quale donna di Gerico nascose le due spie israelite sul tetto di casa sua?", opzioni: ["Debora", "Ràab", "Rut"], giusta: 1, rif: "Giosuè 2:1, 4-6" },
      { d: "Di che cosa era commerciante Lidia, la donna di Filippi?", opzioni: ["Porpora", "Spezie", "Lino"], giusta: 0, rif: "Atti 16:12, 14" },
      { d: "Quale figlio di Davide rimase con la testa impigliata ai rami di un grande albero mentre fuggiva sul mulo?", opzioni: ["Amnon", "Absalom", "Salomone"], giusta: 1, rif: "2 Samuele 18:9" }
    ]},
    { serata: "R", squadra: "A", domande: [
      { d: "Chi costruì l’arca per ordine di Dio?", opzioni: ["Noè", "Mosè", "Abramo"], giusta: 0, rif: "Genesi 6:14, 22" },
      { d: "Chi fu venduto dai suoi fratelli a dei mercanti ismaeliti per 20 pezzi d’argento?", opzioni: ["Beniamino", "Giuseppe", "Ruben"], giusta: 1, rif: "Genesi 37:28" },
      { d: "Quale compagno di Paolo è chiamato “l’amato medico”?", opzioni: ["Timoteo", "Tito", "Luca"], giusta: 2, rif: "Colossesi 4:14" },
      { d: "Quanti figli maschi aveva Giobbe?", opzioni: ["3", "7", "10"], giusta: 1, rif: "Giobbe 1:2" },
      { d: "Quale re di Babilonia fece costruire una statua d’oro alta 60 cubiti?", opzioni: ["Dario", "Ciro", "Nabucodònosor"], giusta: 2, rif: "Daniele 3:1" },
      { d: "Quanti anni aveva Giuseppe quando si presentò davanti al faraone?", opzioni: ["17", "30", "40"], giusta: 1, rif: "Genesi 41:46" }
    ]},
    { serata: "R", squadra: "B", domande: [
      { d: "Come si chiamava il fratello di Mosè, che fu suo portavoce?", opzioni: ["Aronne", "Core", "Càleb"], giusta: 0, rif: "Esodo 4:14" },
      { d: "Che cosa aveva il ragazzino con cui Gesù sfamò una grande folla?", opzioni: ["Sette pani e pochi pesci", "Cinque pani d’orzo e due pesciolini", "Dodici pani e un pesce"], giusta: 1, rif: "Giovanni 6:9" },
      { d: "Quale capo degli esattori di tasse salì su un sicomoro per vedere Gesù?", opzioni: ["Matteo", "Zacchèo", "Nicodemo"], giusta: 1, rif: "Luca 19:2-4" },
      { d: "Quale profeta vide una pianura piena di ossa molto secche?", opzioni: ["Ezechiele", "Geremia", "Daniele"], giusta: 0, rif: "Ezechiele 37:1, 2" },
      { d: "Come si chiamava il suocero di Mosè, sacerdote di Madian?", opzioni: ["Ietro", "Labano", "Bàlac"], giusta: 0, rif: "Esodo 3:1" },
      { d: "Quanto era alto Golia?", opzioni: ["3 cubiti e una spanna", "6 cubiti e una spanna", "10 cubiti"], giusta: 1, rif: "1 Samuele 17:4" }
    ]},
    { serata: "R", squadra: "A", domande: [
      { d: "Come si chiamava la prima donna, “la madre di tutti i viventi”?", opzioni: ["Sara", "Eva", "Rebecca"], giusta: 1, rif: "Genesi 3:20" },
      { d: "In quale fiume Gesù fu battezzato da Giovanni?", opzioni: ["Nel Giordano", "Nel Nilo", "Nell’Eufrate"], giusta: 0, rif: "Matteo 3:13" },
      { d: "Come si chiamava la sorella di Marta, che ascoltava Gesù seduta ai suoi piedi?", opzioni: ["Maria", "Dorca", "Lidia"], giusta: 0, rif: "Luca 10:38, 39" },
      { d: "Come si chiamava il padre di Davide, betlemita?", opzioni: ["Isacco", "Iesse", "Natan"], giusta: 1, rif: "1 Samuele 16:1" },
      { d: "Con quanti uomini Geova disse a Gedeone che avrebbe salvato Israele?", opzioni: ["300", "1.000", "10.000"], giusta: 0, rif: "Giudici 7:7" },
      { d: "Quale discepolo di Damasco fu mandato da Gesù a imporre le mani a Saulo perché riacquistasse la vista?", opzioni: ["Barnaba", "Ananìa", "Sila"], giusta: 1, rif: "Atti 9:10, 17" }
    ]},
    { serata: "R", squadra: "B", domande: [
      { d: "Come si chiamava il fratello di Marta e Maria che Gesù risuscitò?", opzioni: ["Lazzaro", "Simone", "Nicodemo"], giusta: 0, rif: "Giovanni 11:1" },
      { d: "In quale villaggio vivevano Lazzaro, Marta e Maria?", opzioni: ["Cana", "Betània", "Nain"], giusta: 1, rif: "Giovanni 11:1" },
      { d: "In quale città i discepoli di Gesù furono chiamati cristiani per la prima volta?", opzioni: ["Antiochia di Siria", "Gerusalemme", "Roma"], giusta: 0, rif: "Atti 11:26" },
      { d: "Quale re d’Israele sposò Ìzebel, figlia del re dei sidonii?", opzioni: ["Acab", "Ieu", "Geroboamo"], giusta: 0, rif: "1 Re 16:30, 31" },
      { d: "A quale uomo, chiamato da Bàlac per maledire Israele, parlò un’asina?", opzioni: ["Bàlac", "Bàlaam", "Beor"], giusta: 1, rif: "Numeri 22:28" },
      { d: "Come si chiamava la madre di Timoteo?", opzioni: ["Loide", "Eunice", "Lidia"], giusta: 1, rif: "2 Timoteo 1:5" }
    ]},
    { serata: "R", squadra: "A", domande: [
      { d: "Quale nome adottarono nel 1931 gli Studenti Biblici?", opzioni: ["Cristiani Uniti", "Testimoni di Geova", "Russelliti"], giusta: 1, rif: "jw.org: «Ninety Years Embracing the Name Jehovah’s Witnesses»" },
      { d: "Come si chiama il luogo di adunanza di ogni congregazione?", opzioni: ["Sala del Regno", "Tempio", "Basilica"], giusta: 0, rif: "wol.jw.org" },
      { d: "Che cosa significa “Betel”?", opzioni: ["Città di pace", "Casa di Dio", "Torre di Geova"], giusta: 1, rif: "Genesi 28:19; wol.jw.org" },
      { d: "Quale scuola per missionari aprì nel 1943?", opzioni: ["Sion", "Betania", "Galaad"], giusta: 2, rif: "wol.jw.org" },
      { d: "Quale presidente della Società Torre di Guardia presentò nel 1950 la Traduzione del Nuovo Mondo delle Scritture Greche Cristiane?", opzioni: ["Charles Taze Russell", "Joseph F. Rutherford", "Nathan H. Knorr"], giusta: 2, rif: "jw.org: «New World Translation of the Christian Greek Scriptures First Released 75 Years Ago»" },
      { d: "Quante copie aveva il primo numero di Zion’s Watch Tower, nel 1879?", opzioni: ["600", "6.000", "60.000"], giusta: 1, rif: "jw.org: «Proclaiming the Lord’s Return (1870-1914)»" }
    ]}
  ],

  /* -------------------------------------------------------------------
     MANCHE 4 — AL CONTRARIO
     Si deve dire la risposta SBAGLIATA. 60 secondi per squadra.
     ------------------------------------------------------------------- */
  contrario: [
    { serata: 1, squadra: "A", domande: [
      { d: "Chi costruì l’arca?", giusta: "Noè", sbagliata: "Mosè", rif: "Genesi 6:13, 14", livello: "facile" },
      { d: "Chi costruì un altare a Geova appena uscito dall’arca?", giusta: "Noè", sbagliata: "Abraamo", rif: "Genesi 8:20", livello: "media" },
      { d: "Chi era il gigante sconfitto da Davide?", giusta: "Golia", sbagliata: "Sansone", rif: "1 Samuele 17:4, 50", livello: "facile" },
      { d: "Qual è il primo libro della Bibbia?", giusta: "Genesi", sbagliata: "Esodo", rif: "Genesi 1:1", livello: "facile" },
      { d: "Chi fu gettato nella fossa dei leoni?", giusta: "Daniele", sbagliata: "Davide", rif: "Daniele 6:16", livello: "facile" },
      { d: "Come si chiamava la moglie di Abraamo?", giusta: "Sara", sbagliata: "Rachele", rif: "Genesi 17:15", livello: "facile" },
      { d: "In quale città crebbe Gesù?", giusta: "Nazaret", sbagliata: "Betlemme", rif: "Luca 2:39, 40", livello: "media" },
      { d: "Chi rinnegò Gesù tre volte?", giusta: "Pietro", sbagliata: "Giovanni", rif: "Matteo 26:75", livello: "facile" },
      { d: "Le mura di quale città crollarono?", giusta: "Gerico", sbagliata: "Babilonia", rif: "Giosuè 6:20", livello: "facile" },
      { d: "Chi era il fratello di Mosè?", giusta: "Aronne", sbagliata: "Giosuè", rif: "Esodo 4:14", livello: "facile" },
      { d: "Chi fu venduto dai suoi fratelli?", giusta: "Giuseppe", sbagliata: "Beniamino", rif: "Genesi 37:28", livello: "facile" },
      { d: "Qual è l’ultimo libro della Bibbia?", giusta: "Rivelazione", sbagliata: "Giuda", rif: "Rivelazione 1:1", livello: "facile" },
      { d: "Come si chiamava la madre di Samuele?", giusta: "Anna", sbagliata: "Peninna", rif: "1 Samuele 1:20", livello: "media" },
      { d: "Quale uccello tornò da Noè con una foglia d’olivo?", giusta: "La colomba", sbagliata: "Il corvo", rif: "Genesi 8:11", livello: "facile" },
      { d: "Chi scrisse la lettera ai Romani?", giusta: "Paolo", sbagliata: "Pietro", rif: "Romani 1:1", livello: "media" },
      { d: "Chi fu il primo sommo sacerdote d’Israele?", giusta: "Aronne", sbagliata: "Eleàzaro", rif: "Esodo 28:1", livello: "difficile" },
      { d: "Quale re d’Israele fu ucciso da una freccia di Ieu?", giusta: "Ieoràm", sbagliata: "Acab", rif: "2 Re 9:24", livello: "difficile" },
      { d: "Di quale tribù era l’apostolo Paolo?", giusta: "Beniamino", sbagliata: "Giuda", rif: "Romani 11:1", livello: "media" }
    ]},
    { serata: 1, squadra: "B", domande: [
      { d: "Chi fu il primo figlio di Adamo ed Eva?", giusta: "Caino", sbagliata: "Set", rif: "Genesi 4:1", livello: "facile" },
      { d: "La forza di quale giudice era legata ai suoi capelli?", giusta: "Sansone", sbagliata: "Saul", rif: "Giudici 16:17", livello: "facile" },
      { d: "Quale re era famoso per la sua sapienza?", giusta: "Salomone", sbagliata: "Acab", rif: "1 Re 4:29, 30", livello: "facile" },
      { d: "Chi era il padre di Davide?", giusta: "Iesse", sbagliata: "Isacco", rif: "1 Samuele 17:12", livello: "media" },
      { d: "In quale città Gesù cambiò l’acqua in vino?", giusta: "Cana", sbagliata: "Cafarnao", rif: "Giovanni 2:1, 9", livello: "media" },
      { d: "Come si chiamava il figlio di Abraamo e Sara?", giusta: "Isacco", sbagliata: "Ismaele", rif: "Genesi 21:3", livello: "facile" },
      { d: "Chi battezzò Gesù?", giusta: "Giovanni Battista", sbagliata: "Pietro", rif: "Matteo 3:13-16", livello: "facile" },
      { d: "Chi perse figli e beni ma rimase fedele a Dio?", giusta: "Giobbe", sbagliata: "Lot", rif: "Giobbe 1:22", livello: "facile" },
      { d: "Quale profeta fu portato via in un turbine?", giusta: "Elia", sbagliata: "Eliseo", rif: "2 Re 2:11", livello: "media" },
      { d: "In che cosa si trasformò la moglie di Lot?", giusta: "Una colonna di sale", sbagliata: "Una statua d’oro", rif: "Genesi 19:26", livello: "facile" },
      { d: "Chi salì su un albero per vedere Gesù?", giusta: "Zaccheo", sbagliata: "Nicodemo", rif: "Luca 19:2-4", livello: "facile" },
      { d: "Su quale monte Mosè ricevette la Legge?", giusta: "Sinai", sbagliata: "Carmelo", rif: "Esodo 19:20", livello: "media" },
      { d: "Quante piaghe colpirono l’Egitto?", giusta: "10", sbagliata: "7", rif: "Esodo 7:20–12:29", livello: "facile" },
      { d: "Chi era il padre di Salomone?", giusta: "Davide", sbagliata: "Saul", rif: "2 Samuele 12:24", livello: "facile" },
      { d: "Come si chiamava la prima donna?", giusta: "Eva", sbagliata: "Sara", rif: "Genesi 3:20", livello: "facile" },
      { d: "Quale giudice d’Israele era mancino?", giusta: "Èud", sbagliata: "Gedeone", rif: "Giudici 3:15", livello: "difficile" },
      { d: "Chi era la madre di Salomone?", giusta: "Betsabèa", sbagliata: "Abigàil", rif: "2 Samuele 12:24", livello: "media" },
      { d: "In quale città Paolo fu preso a sassate e lasciato come morto?", giusta: "Listra", sbagliata: "Corinto", rif: "Atti 14:8, 19", livello: "difficile" }
    ]},
    { serata: 2, squadra: "A", domande: [
      { d: "Da che cosa Dio formò la donna?", giusta: "Da una costola dell’uomo", sbagliata: "Dalla polvere del suolo", rif: "Genesi 2:22", livello: "facile" },
      { d: "Quale figlio ebbero Adamo ed Eva dopo la morte di Abele?", giusta: "Set", sbagliata: "Enoc", rif: "Genesi 4:25", livello: "media" },
      { d: "Quale torre fu costruita per “arrivare fino ai cieli”?", giusta: "Babele", sbagliata: "Gerico", rif: "Genesi 11:4, 9", livello: "facile" },
      { d: "Chi stese la mano sul Mar Rosso prima che le acque si dividessero?", giusta: "Mosè", sbagliata: "Aronne", rif: "Esodo 14:21", livello: "facile" },
      { d: "Quale apostolo dubitò della risurrezione di Gesù?", giusta: "Tommaso", sbagliata: "Andrea", rif: "Giovanni 20:24, 25", livello: "facile" },
      { d: "Chi uccise un leone e un orso per difendere il gregge?", giusta: "Davide", sbagliata: "Gionatan", rif: "1 Samuele 17:34-36", livello: "media" },
      { d: "Che cosa mangiarono gli israeliti nel deserto?", giusta: "La manna", sbagliata: "I datteri", rif: "Esodo 16:35", livello: "facile" },
      { d: "Quale regina andò a far visita a Salomone?", giusta: "La regina di Saba", sbagliata: "La regina Vasti", rif: "1 Re 10:1", livello: "media" },
      { d: "Quanti uomini sfamò Gesù con 5 pani e 2 pesci?", giusta: "Circa 5.000", sbagliata: "Circa 500", rif: "Matteo 14:21", livello: "facile" },
      { d: "In quale fiume fu battezzato Gesù?", giusta: "Il Giordano", sbagliata: "Il Nilo", rif: "Marco 1:9", livello: "facile" },
      { d: "Chi è chiamato “il medico amato”?", giusta: "Luca", sbagliata: "Marco", rif: "Colossesi 4:14", livello: "difficile" },
      { d: "Quale figlio di Davide si ribellò contro di lui?", giusta: "Absalom", sbagliata: "Salomone", rif: "2 Samuele 15:10", livello: "media" },
      { d: "Qual è il nome di Dio?", giusta: "Geova", sbagliata: "Baal", rif: "Salmo 83:18", livello: "facile" },
      { d: "In quale città predicò Giona?", giusta: "Ninive", sbagliata: "Tiro", rif: "Giona 3:3, 4", livello: "facile" },
      { d: "Chi era il padre di Isacco?", giusta: "Abraamo", sbagliata: "Giacobbe", rif: "Genesi 21:3", livello: "facile" },
      { d: "Quale profeta vide Geova seduto su un trono alto ed elevato?", giusta: "Isaia", sbagliata: "Geremia", rif: "Isaia 6:1", livello: "media" },
      { d: "Come si chiamava il padre di Abramo?", giusta: "Tera", sbagliata: "Nàhor", rif: "Genesi 11:26", livello: "difficile" },
      { d: "Su quale isola naufragò Paolo?", giusta: "Malta", sbagliata: "Creta", rif: "Atti 28:1", livello: "media" }
    ]},
    { serata: 2, squadra: "B", domande: [
      { d: "Quale nuovo nome Dio diede a Giacobbe?", giusta: "Israele", sbagliata: "Giuda", rif: "Genesi 32:28", livello: "media" },
      { d: "Chi guidò Israele dopo la morte di Mosè?", giusta: "Giosuè", sbagliata: "Caleb", rif: "Giosuè 1:1, 2", livello: "facile" },
      { d: "Quale animale parlò a Balaam?", giusta: "L’asina", sbagliata: "Il cammello", rif: "Numeri 22:28", livello: "media" },
      { d: "Chi lavò i piedi agli apostoli?", giusta: "Gesù", sbagliata: "Pietro", rif: "Giovanni 13:5", livello: "facile" },
      { d: "Dove fu messo Mosè da neonato?", giusta: "In una cesta sul Nilo", sbagliata: "In un pozzo", rif: "Esodo 2:3", livello: "facile" },
      { d: "Chi fu risuscitato da Gesù dopo quattro giorni nella tomba?", giusta: "Lazzaro", sbagliata: "Giairo", rif: "Giovanni 11:39, 44", livello: "facile" },
      { d: "Come si chiamavano le sorelle di Lazzaro?", giusta: "Marta e Maria", sbagliata: "Rut e Orpa", rif: "Giovanni 11:1", livello: "facile" },
      { d: "Quale re fece gettare tre giovani ebrei nella fornace?", giusta: "Nabucodonosor", sbagliata: "Ciro", rif: "Daniele 3:19, 20", livello: "media" },
      { d: "Che cosa vide Giacobbe in sogno?", giusta: "Una scala", sbagliata: "Un carro", rif: "Genesi 28:12", livello: "media" },
      { d: "Con che cosa Davide colpì Golia?", giusta: "Una pietra", sbagliata: "Una lancia", rif: "1 Samuele 17:49", livello: "facile" },
      { d: "Quanti giorni digiunò Gesù nel deserto?", giusta: "40", sbagliata: "3", rif: "Matteo 4:2", livello: "facile" },
      { d: "Chi spiegò i sogni del faraone?", giusta: "Giuseppe", sbagliata: "Mosè", rif: "Genesi 41:25", livello: "facile" },
      { d: "Su quale strada Saulo vide una luce dal cielo?", giusta: "Per Damasco", sbagliata: "Per Gerico", rif: "Atti 9:3", livello: "facile" },
      { d: "Chi era la nuora fedele di Naomi?", giusta: "Rut", sbagliata: "Ester", rif: "Rut 1:16", livello: "facile" },
      { d: "Quale profeta sfidò i profeti di Baal sul monte Carmelo?", giusta: "Elia", sbagliata: "Geremia", rif: "1 Re 18:19-21", livello: "media" },
      { d: "Quale re di Persia fece di Ester la sua regina?", giusta: "Assuèro", sbagliata: "Ciro", rif: "Ester 2:16, 17", livello: "media" },
      { d: "Quale apostolo era chiamato “il Gemello”?", giusta: "Tommaso", sbagliata: "Bartolomeo", rif: "Giovanni 11:16", livello: "media" },
      { d: "Chi uccise Sìsera con un piolo da tenda?", giusta: "Iàel", sbagliata: "Debora", rif: "Giudici 4:21", livello: "difficile" }
    ]},
    { serata: "R", squadra: "A", domande: [
      { d: "Quale arcangelo ebbe una controversia con il Diavolo per il corpo di Mosè?", giusta: "Michele", sbagliata: "Gabriele", rif: "Giuda 9", livello: "difficile" },
      { d: "Quando Nicodemo andò da Gesù?", giusta: "Di notte", sbagliata: "All’alba", rif: "Giovanni 3:1, 2", livello: "media" },
      { d: "A chi è paragonato Geova nel Salmo 23?", giusta: "A un pastore", sbagliata: "A un re guerriero", rif: "Salmo 23:1", livello: "facile" },
      { d: "A quanti anni Giosìa diventò re?", giusta: "8", sbagliata: "20", rif: "2 Re 22:1", livello: "difficile" },
      { d: "Chi fu fatto re su tutto Israele dopo la divisione del regno?", giusta: "Geroboàmo", sbagliata: "Roboamo", rif: "1 Re 12:20", livello: "difficile" },
      { d: "Di quale regina era funzionario l’etiope incontrato da Filippo?", giusta: "Candàce", sbagliata: "Ester", rif: "Atti 8:27", livello: "media" },
      { d: "Quale parte del corpo di Mosè fu colpita dalla lebbra come segno?", giusta: "La mano", sbagliata: "Il piede", rif: "Esodo 4:6", livello: "media" },
      { d: "Da quale animaletto Proverbi dice al pigro di andare a imparare?", giusta: "Dalla formica", sbagliata: "Dall’ape", rif: "Proverbi 6:6", livello: "facile" },
      { d: "Come si chiama la scuola per missionari aperta nel 1943?", giusta: "Galaad", sbagliata: "Silo", rif: "wol.jw.org", livello: "facile" },
      { d: "Che cosa vide Mosè bruciare senza consumarsi?", giusta: "Un roveto", sbagliata: "Un albero di fico", rif: "Esodo 3:2", livello: "facile" },
      { d: "Quanti giorni e notti Giona rimase nel ventre del pesce?", giusta: "3", sbagliata: "7", rif: "Giona 1:17", livello: "facile" },
      { d: "Quale profetessa giudicava Israele al tempo di Barac?", giusta: "Debora", sbagliata: "Miriam", rif: "Giudici 4:4", livello: "media" },
      { d: "Che sapore ebbe in bocca il rotolo mangiato da Ezechiele?", giusta: "Dolce come il miele", sbagliata: "Amaro come l’assenzio", rif: "Ezechiele 3:3", livello: "media" },
      { d: "Chi vide Geremia lavorare al tornio?", giusta: "Un vasaio", sbagliata: "Un fabbro", rif: "Geremia 18:3", livello: "facile" },
      { d: "Contro quale nazione è la visione di Abdia?", giusta: "Èdom", sbagliata: "Moab", rif: "Abdia 1", livello: "media" },
      { d: "Chi scelse Paolo come compagno di viaggio dopo la separazione da Bàrnaba?", giusta: "Sila", sbagliata: "Marco", rif: "Atti 15:39, 40", livello: "media" },
      { d: "Chi presentò la Traduzione del Nuovo Mondo delle Scritture Greche Cristiane nel 1950?", giusta: "Nathan H. Knorr", sbagliata: "Joseph F. Rutherford", rif: "jw.org: «New World Translation of the Christian Greek Scriptures First Released 75 Years Ago»", livello: "media" },
      { d: "Che cosa vide Ezechiele nella pianura della visione che tornò in vita?", giusta: "Ossa secche", sbagliata: "Alberi secchi", rif: "Ezechiele 37:1-10", livello: "facile" }
    ]},
    { serata: "R", squadra: "B", domande: [
      { d: "Chi era il governatore romano che condannò Gesù?", giusta: "Pilato", sbagliata: "Caiafa", rif: "Matteo 27:2", livello: "facile" },
      { d: "Quale discepola di Ioppe fu risuscitata da Pietro?", giusta: "Tabìta", sbagliata: "Lidia", rif: "Atti 9:36-41", livello: "media" },
      { d: "Come si chiamava il padre di Giacomo e Giovanni?", giusta: "Zebedeo", sbagliata: "Alfeo", rif: "Matteo 4:21", livello: "media" },
      { d: "Chi era Mardochèo per Ester?", giusta: "Suo cugino e tutore", sbagliata: "Suo fratello", rif: "Ester 2:7", livello: "media" },
      { d: "In quale isola si trovava Giovanni quando ricevette la Rivelazione?", giusta: "Pàtmos", sbagliata: "Creta", rif: "Rivelazione 1:9", livello: "facile" },
      { d: "Come si chiama il luogo dove Gesù fu messo a morte?", giusta: "Golgota", sbagliata: "Betania", rif: "Giovanni 19:17", livello: "media" },
      { d: "Chi fu scelto a sorte per sostituire Giuda Iscariota tra gli apostoli?", giusta: "Mattia", sbagliata: "Barsabba", rif: "Atti 1:26", livello: "facile" },
      { d: "Come si chiamava la moglie di Isacco?", giusta: "Rebecca", sbagliata: "Lea", rif: "Genesi 24:67", livello: "facile" },
      { d: "Chi accusò Giobbe davanti a Geova di servire Dio solo per interesse?", giusta: "Satana", sbagliata: "Elifaz", rif: "Giobbe 1:9-11", livello: "media" },
      { d: "Come si chiamava il servo del sommo sacerdote a cui Pietro tagliò l’orecchio?", giusta: "Malco", sbagliata: "Barabba", rif: "Giovanni 18:10", livello: "difficile" },
      { d: "Quanti anni Geova aggiunse alla vita di Ezechìa?", giusta: "15", sbagliata: "20", rif: "Isaia 38:5", livello: "difficile" },
      { d: "Chi camminò sull’acqua verso Gesù?", giusta: "Pietro", sbagliata: "Giovanni", rif: "Matteo 14:29", livello: "facile" },
      { d: "Che cosa asciugherà Dio dagli occhi degli uomini?", giusta: "Ogni lacrima", sbagliata: "Il sudore", rif: "Rivelazione 21:4", livello: "facile" },
      { d: "Presso quale fiume si trovava Ezechiele tra gli esiliati?", giusta: "Il Chebàr", sbagliata: "Il Giordano", rif: "Ezechiele 1:1", livello: "difficile" },
      { d: "In che cosa trasformeranno le spade, secondo Isaia?", giusta: "Vomeri", sbagliata: "Scudi", rif: "Isaia 2:4", livello: "media" },
      { d: "Chi visse 969 anni, la vita più lunga della Bibbia?", giusta: "Matusalemme", sbagliata: "Noè", rif: "Genesi 5:27", livello: "media" },
      { d: "Da quale città partì Tera con Abramo e Lot?", giusta: "Ur dei caldei", sbagliata: "Babilonia", rif: "Genesi 11:31", livello: "media" },
      { d: "Che lavoro facevano Pietro e Andrea quando Gesù li chiamò?", giusta: "I pescatori", sbagliata: "I pastori", rif: "Matteo 4:18-20", livello: "facile" }
    ]},
    { serata: "R", squadra: "A", domande: [
      { d: "A quante congregazioni scrisse Giovanni nella Rivelazione?", giusta: "7", sbagliata: "12", rif: "Rivelazione 1:11", livello: "facile" },
      { d: "Quanti uomini furono scelti per distribuire il cibo alle vedove?", giusta: "7", sbagliata: "12", rif: "Atti 6:3-5", livello: "media" },
      { d: "Quale giudice fece un voto e poi offrì la figlia?", giusta: "Iefte", sbagliata: "Gedeone", rif: "Giudici 11:30, 31, 39", livello: "media" },
      { d: "Che cosa è “la spada dello spirito”?", giusta: "La parola di Dio", sbagliata: "La fede", rif: "Efesini 6:17", livello: "media" },
      { d: "Di chi è il Cantico dei Cantici?", giusta: "Di Salomone", sbagliata: "Di Davide", rif: "Cantico dei Cantici 1:1", livello: "facile" },
      { d: "Chi era il gemello di Giacobbe, nato per primo?", giusta: "Esaù", sbagliata: "Giuseppe", rif: "Genesi 25:25, 26", livello: "facile" },
      { d: "Che animale Abraamo offrì al posto di Isacco?", giusta: "Un montone", sbagliata: "Un agnello", rif: "Genesi 22:13", livello: "media" },
      { d: "Dove si tenne nel 1931 l’assemblea in cui fu adottato il nome Testimoni di Geova?", giusta: "Columbus", sbagliata: "Cleveland", rif: "jw.org: «Ninety Years Embracing the Name Jehovah’s Witnesses» (Cleveland ospitò invece l’assemblea del 1946, dove uscì Svegliatevi!)", livello: "difficile" },
      { d: "Come si chiamava la commerciante di porpora di Tiàtira che ascoltò Paolo a Filippi?", giusta: "Lidia", sbagliata: "Priscilla", rif: "Atti 16:14", livello: "media" },
      { d: "Chi fu lapidato e morì dicendo “Signore Gesù, ricevi il mio spirito”?", giusta: "Stefano", sbagliata: "Filippo", rif: "Atti 7:58-60", livello: "facile" },
      { d: "Qual è il primo nome della genealogia di 1 Cronache?", giusta: "Adamo", sbagliata: "Noè", rif: "1 Cronache 1:1", livello: "facile" },
      { d: "In quale stadio fu presentata la prima parte della Traduzione del Nuovo Mondo?", giusta: "Yankee Stadium", sbagliata: "Stadio Olimpico", rif: "jw.org: «New World Translation of the Christian Greek Scriptures First Released 75 Years Ago»", livello: "media" },
      { d: "Per quante monete d’argento Giuda tradì Gesù?", giusta: "30", sbagliata: "50", rif: "Matteo 26:15", livello: "facile" },
      { d: "Di che metallo era la testa della statua del sogno di Nabucodonosor?", giusta: "Oro", sbagliata: "Argento", rif: "Daniele 2:32", livello: "media" },
      { d: "In quanti giorni furono completate le mura di Gerusalemme ai tempi di Neemia?", giusta: "52", sbagliata: "40", rif: "Neemia 6:15", livello: "difficile" },
      { d: "Per quanti pezzi d’argento fu venduto Giuseppe?", giusta: "20", sbagliata: "100", rif: "Genesi 37:28", livello: "difficile" },
      { d: "Chi piantò le tende vicino a Sodoma?", giusta: "Lot", sbagliata: "Isacco", rif: "Genesi 13:12", livello: "facile" },
      { d: "Chi Elia trovò mentre arava e gli mise addosso la sua veste ufficiale?", giusta: "Eliseo", sbagliata: "Gheazi", rif: "1 Re 19:19", livello: "media" }
    ]},
    { serata: "R", squadra: "B", domande: [
      { d: "Quanti uomini tenne con sé Gedeone contro i madianiti?", giusta: "300", sbagliata: "3.000", rif: "Giudici 7:8", livello: "media" },
      { d: "Chi interpretò la scritta apparsa sul muro durante il banchetto?", giusta: "Daniele", sbagliata: "Geremia", rif: "Daniele 5:17", livello: "facile" },
      { d: "Chi diventò l’amico più caro di Davide, figlio di Sàul?", giusta: "Gionatan", sbagliata: "Absalom", rif: "1 Samuele 18:1", livello: "facile" },
      { d: "Quante ali aveva ciascun serafino visto da Isaia?", giusta: "Sei", sbagliata: "Quattro", rif: "Isaia 6:2", livello: "media" },
      { d: "Quale nome ebraico aveva Ester?", giusta: "Adàssa", sbagliata: "Rut", rif: "Ester 2:7", livello: "difficile" },
      { d: "Di che cereale erano i pani del ragazzo con cui Gesù sfamò la folla?", giusta: "Orzo", sbagliata: "Grano", rif: "Giovanni 6:9", livello: "difficile" },
      { d: "Come si chiama il luogo di adunanza di ogni congregazione?", giusta: "Sala del Regno", sbagliata: "Tempio del Regno", rif: "wol.jw.org", livello: "facile" },
      { d: "Chi fu appeso al palo che aveva preparato per Mardochèo?", giusta: "Àman", sbagliata: "Assuero", rif: "Ester 7:10", livello: "facile" },
      { d: "Quale profeta fu decapitato in prigione per la richiesta della figlia di Erodiade?", giusta: "Giovanni Battista", sbagliata: "Elia", rif: "Matteo 14:6-10", livello: "media" },
      { d: "Che segnale diede Giuda a chi veniva ad arrestare Gesù?", giusta: "Un bacio", sbagliata: "Un abbraccio", rif: "Matteo 26:48, 49", livello: "facile" },
      { d: "Quale città è indicata da Michea come luogo da cui uscirà il futuro governante?", giusta: "Betlemme", sbagliata: "Nazaret", rif: "Michea 5:2", livello: "media" },
      { d: "Che cosa tirarono a sorte i soldati ai piedi di Gesù?", giusta: "La sua tunica", sbagliata: "I suoi sandali", rif: "Giovanni 19:23, 24", livello: "media" },
      { d: "Quale giovane si addormentò mentre Paolo parlava e cadde dalla finestra?", giusta: "Èutico", sbagliata: "Timoteo", rif: "Atti 20:9", livello: "media" },
      { d: "Chi morì per aver steso la mano verso l’Arca del vero Dio?", giusta: "Uzza", sbagliata: "Aronne", rif: "2 Samuele 6:6, 7", livello: "media" },
      { d: "Come si chiamano le sedi delle filiali dei Testimoni di Geova?", giusta: "Betel", sbagliata: "Betania", rif: "wol.jw.org", livello: "facile" },
      { d: "Quanti figli maschi aveva Giobbe all’inizio?", giusta: "Sette", sbagliata: "Dodici", rif: "Giobbe 1:2", livello: "difficile" },
      { d: "Quale regina rifiutò di presentarsi davanti al re Assuero?", giusta: "Vasti", sbagliata: "Ester", rif: "Ester 1:12", livello: "facile" },
      { d: "Quanti anni di grande abbondanza sognò il faraone?", giusta: "7", sbagliata: "3", rif: "Genesi 41:26, 27", livello: "media" }
    ]},
    { serata: "R", squadra: "A", domande: [
      { d: "Chi chiese a Pilato il corpo di Gesù?", giusta: "Giuseppe di Arimatea", sbagliata: "Nicodemo", rif: "Giovanni 19:38", livello: "media" },
      { d: "Che cosa accadde a Zaccaria perché non credette all’angelo?", giusta: "Rimase muto", sbagliata: "Divenne cieco", rif: "Luca 1:20", livello: "media" },
      { d: "Chi pubblicò la rivista Zion’s Watch Tower nel 1879?", giusta: "Charles Taze Russell", sbagliata: "Joseph F. Rutherford", rif: "jw.org: «Proclaiming the Lord’s Return (1870-1914)»", livello: "media" },
      { d: "In quale fiume si immerse sette volte Naaman per guarire dalla lebbra?", giusta: "Il Giordano", sbagliata: "Il Nilo", rif: "2 Re 5:14", livello: "facile" },
      { d: "Quale nome babilonese fu dato a Daniele?", giusta: "Baltassàr", sbagliata: "Mèsac", rif: "Daniele 1:7", livello: "difficile" },
      { d: "Quale re disse a Paolo: “In poco tempo mi persuaderesti a diventare cristiano”?", giusta: "Agrìppa", sbagliata: "Erode", rif: "Atti 26:1, 28", livello: "media" },
      { d: "In quale città i discepoli furono chiamati cristiani per la prima volta?", giusta: "Antiòchia", sbagliata: "Gerusalemme", rif: "Atti 11:26", livello: "media" },
      { d: "Verso quale luogo Giona cercò di fuggire?", giusta: "Tàrsis", sbagliata: "Babilonia", rif: "Giona 1:3", livello: "media" },
      { d: "Quali uccelli portavano pane e carne a Elia?", giusta: "I corvi", sbagliata: "Le colombe", rif: "1 Re 17:6", livello: "facile" },
      { d: "Qual è la più grande tra fede, speranza e amore?", giusta: "L’amore", sbagliata: "La fede", rif: "1 Corinti 13:13", livello: "facile" },
      { d: "In quali animali entrarono i demòni cacciati da Gesù nel territorio dei geraseni?", giusta: "Nei porci", sbagliata: "Nelle capre", rif: "Marco 5:12, 13", livello: "media" },
      { d: "Quale seme Gesù definì “il più piccolo di tutti i semi”?", giusta: "Il granello di senape", sbagliata: "Un chicco di grano", rif: "Matteo 13:31, 32", livello: "facile" },
      { d: "Chi scrisse nel rotolo le parole dettate da Geremia?", giusta: "Bàruc", sbagliata: "Neemia", rif: "Geremia 36:4", livello: "media" },
      { d: "Come si chiamavano la nonna e la madre di Timoteo?", giusta: "Lòide ed Eunìce", sbagliata: "Lidia e Priscilla", rif: "2 Timoteo 1:5", livello: "difficile" },
      { d: "Che lavoro faceva Matteo quando Gesù lo chiamò?", giusta: "L’esattore delle tasse", sbagliata: "Il pescatore", rif: "Matteo 9:9", livello: "facile" },
      { d: "Quante volte all’anno si celebra la Commemorazione della morte di Gesù?", giusta: "Una volta", sbagliata: "Ogni mese", rif: "Luca 22:19; wol.jw.org", livello: "facile" },
      { d: "Per quanto tempo non piovve ai giorni di Elia?", giusta: "Tre anni e sei mesi", sbagliata: "Sette anni", rif: "Giacomo 5:17", livello: "difficile" },
      { d: "Chi costruì la casa (il tempio) di Geova a Gerusalemme?", giusta: "Salomone", sbagliata: "Davide", rif: "1 Re 6:1, 2", livello: "facile" }
    ]},
    { serata: "R", squadra: "B", domande: [
      { d: "Chi uccise Abele?", giusta: "Caino", sbagliata: "Set", rif: "Genesi 4:8", livello: "facile" },
      { d: "Quale coppia morì per aver mentito sul prezzo di un campo venduto?", giusta: "Ananìa e Saffìra", sbagliata: "Aquila e Priscilla", rif: "Atti 5:1-10", livello: "facile" },
      { d: "Come si chiamava la madre di Giovanni Battista?", giusta: "Elisabetta", sbagliata: "Anna", rif: "Luca 1:5, 13", livello: "facile" },
      { d: "Chi fu liberato al posto di Gesù?", giusta: "Barabba", sbagliata: "Malco", rif: "Giovanni 18:40", livello: "media" },
      { d: "Quanti anni aveva Gesù quando fu trovato nel tempio in mezzo ai maestri?", giusta: "12", sbagliata: "20", rif: "Luca 2:42, 46", livello: "facile" },
      { d: "Che mestiere avevano Aquila, Priscilla e Paolo?", giusta: "Fabbricanti di tende", sbagliata: "Pescatori", rif: "Atti 18:3", livello: "media" },
      { d: "A che cosa è paragonata la parola di Dio nel Salmo 119:105?", giusta: "A una lampada", sbagliata: "A un fiume", rif: "Salmo 119:105", livello: "media" },
      { d: "Quale di questi doni portarono gli astrologi a Gesù?", giusta: "Mirra", sbagliata: "Argento", rif: "Matteo 2:11", livello: "media" },
      { d: "Quando si rinnovano le misericordie di Geova, secondo Lamentazioni?", giusta: "Ogni mattina", sbagliata: "Ogni sera", rif: "Lamentazioni 3:22, 23", livello: "media" },
      { d: "Quante figlie aveva Giobbe?", giusta: "Tre", sbagliata: "Cinque", rif: "Giobbe 1:2", livello: "facile" },
      { d: "Da quale città proveniva Amos?", giusta: "Tecòa", sbagliata: "Betlemme", rif: "Amos 1:1", livello: "difficile" },
      { d: "Come si chiamava il centurione di Cesarea che ascoltò Pietro?", giusta: "Cornelio", sbagliata: "Nicodemo", rif: "Atti 10:1", livello: "facile" },
      { d: "Che cosa è il salario del peccato?", giusta: "La morte", sbagliata: "La vita eterna", rif: "Romani 6:23", livello: "facile" },
      { d: "Quanti anni aveva la figlia di Iairo che Gesù risuscitò?", giusta: "12", sbagliata: "7", rif: "Marco 5:22, 42", livello: "media" },
      { d: "Che mestiere aveva Esdra, esperto nella Legge di Mosè?", giusta: "Copista", sbagliata: "Medico", rif: "Esdra 7:6", livello: "media" },
      { d: "Quanti anni Geova aggiunse alla vita del re Ezechia?", giusta: "15", sbagliata: "5", rif: "2 Re 20:6", livello: "media" },
      { d: "Quanti pesci grossi furono presi nella rete dopo la risurrezione di Gesù?", giusta: "153", sbagliata: "100", rif: "Giovanni 21:11", livello: "difficile" },
      { d: "Per quanti giorni Daniele chiese di fare la prova mangiando cibi vegetali?", giusta: "10", sbagliata: "40", rif: "Daniele 1:12-14", livello: "media" }
    ]},
    { serata: "R", squadra: "A", domande: [
      { d: "Quale profeta scrisse “Voi siete i miei testimoni”, versetto alla base del nome del 1931?", giusta: "Isaia", sbagliata: "Geremia", rif: "Isaia 43:10", livello: "media" },
      { d: "Che incarico aveva Neemia presso il re di Persia?", giusta: "Coppiere", sbagliata: "Soldato", rif: "Neemia 1:11", livello: "media" },
      { d: "Come si chiamava lo schiavo per cui Paolo intercedette presso Filemone?", giusta: "Onèsimo", sbagliata: "Tìchico", rif: "Filemone 10", livello: "difficile" },
      { d: "Verso quale villaggio andavano due discepoli quando Gesù risorto li raggiunse?", giusta: "Èmmaus", sbagliata: "Betania", rif: "Luca 24:13", livello: "media" },
      { d: "Quali animali accudiva il figlio prodigo quando era in miseria?", giusta: "I porci", sbagliata: "Le capre", rif: "Luca 15:15", livello: "facile" },
      { d: "Chi tirò fuori Geremia dalla cisterna fangosa?", giusta: "Èbed-Mèlec", sbagliata: "Bàruc", rif: "Geremia 38:7-13", livello: "difficile" },
      { d: "Che cosa stese Gedeone nell’aia per chiedere un segno a Dio?", giusta: "Un vello di lana", sbagliata: "Una rete da pesca", rif: "Giudici 6:37", livello: "media" },
      { d: "Quale donna fu data a Giacobbe la prima notte al posto di Rachele?", giusta: "Lea", sbagliata: "Rut", rif: "Genesi 29:23-25", livello: "media" },
      { d: "Chi trovò la cesta di Mosè nel Nilo?", giusta: "La figlia del faraone", sbagliata: "Sara", rif: "Esodo 2:5, 6", livello: "media" },
      { d: "Quale animale parlò a Eva nel giardino?", giusta: "Il serpente", sbagliata: "L’asina", rif: "Genesi 3:1", livello: "facile" },
      { d: "Che cosa mangiò Nabucodonosor quando perse la ragione?", giusta: "Erba", sbagliata: "Datteri", rif: "Daniele 4:33", livello: "media" },
      { d: "Dove fu deposto Gesù appena nato?", giusta: "In una mangiatoia", sbagliata: "In una culla d’oro", rif: "Luca 2:7", livello: "facile" },
      { d: "Per quanti giorni e notti piovve durante il Diluvio?", giusta: "40", sbagliata: "7", rif: "Genesi 7:12", livello: "facile" },
      { d: "Come si chiamava l’angelo mandato a Maria?", giusta: "Gabriele", sbagliata: "Michele", rif: "Luca 1:26-28", livello: "media" },
      { d: "A che cosa rimase impigliata la testa di Absalom?", giusta: "A un grosso albero", sbagliata: "A un muro", rif: "2 Samuele 18:9", livello: "media" },
      { d: "Su quale animale arriva il re annunciato da Zaccaria?", giusta: "Un asino", sbagliata: "Un cavallo", rif: "Zaccaria 9:9", livello: "facile" },
      { d: "In che cosa si trasformò l’acqua del Nilo?", giusta: "In sangue", sbagliata: "In latte", rif: "Esodo 7:20", livello: "facile" },
      { d: "A quale animale è paragonato il Diavolo in 1 Pietro?", giusta: "Un leone ruggente", sbagliata: "Un lupo", rif: "1 Pietro 5:8", livello: "facile" }
    ]},
    { serata: "R", squadra: "B", domande: [
      { d: "Quanti uomini mandò Mosè a esplorare il paese di Cànaan?", giusta: "12", sbagliata: "7", rif: "Numeri 13:2-16", livello: "media" },
      { d: "Che cosa allontana la risposta mite, secondo Proverbi?", giusta: "Il furore", sbagliata: "L’amicizia", rif: "Proverbi 15:1", livello: "media" },
      { d: "In quale paese fuggirono Giuseppe e Maria con il piccolo Gesù?", giusta: "Egitto", sbagliata: "Babilonia", rif: "Matteo 2:13, 14", livello: "facile" },
      { d: "Chi fu il primo re d’Israele?", giusta: "Sàul", sbagliata: "Davide", rif: "1 Samuele 10:1, 24", livello: "facile" },
      { d: "Chi sposò Rut?", giusta: "Bòaz", sbagliata: "Elimèlec", rif: "Rut 4:13", livello: "media" },
      { d: "Secondo Ecclesiaste, di chi dobbiamo ricordarci nei giorni della giovinezza?", giusta: "Del grande Creatore", sbagliata: "Dei nostri antenati", rif: "Ecclesiaste 12:1", livello: "facile" },
      { d: "Chi aiutò l’uomo aggredito dai ladri sulla strada per Gerico?", giusta: "Un samaritano", sbagliata: "Un sacerdote", rif: "Luca 10:30-33", livello: "facile" },
      { d: "Quale fratello di Giuseppe si offrì come garante per Beniamino?", giusta: "Giuda", sbagliata: "Ruben", rif: "Genesi 43:9", livello: "difficile" },
      { d: "Come si chiama in ebraico il luogo dove saranno radunati i re della terra?", giusta: "Armaghedòn", sbagliata: "Gerico", rif: "Rivelazione 16:16", livello: "media" },
      { d: "Quante volte al giorno pregava Daniele?", giusta: "Tre", sbagliata: "Sette", rif: "Daniele 6:10", livello: "media" },
      { d: "Con quale animale starà il lupo, secondo la profezia di Isaia sul paradiso?", giusta: "L’agnello", sbagliata: "Il serpente", rif: "Isaia 11:6", livello: "facile" },
      { d: "In quale cittadina è oggi la sede mondiale dei Testimoni di Geova?", giusta: "Warwick", sbagliata: "Brooklyn", rif: "wol.jw.org", livello: "media" },
      { d: "In che anno fu adottato il nome “Testimoni di Geova”?", giusta: "1931", sbagliata: "1941", rif: "jw.org: «Ninety Years Embracing the Name Jehovah’s Witnesses»", livello: "facile" },
      { d: "Come si chiamava la moglie del re Acab?", giusta: "Ìzebel", sbagliata: "Atalia", rif: "1 Re 16:31", livello: "media" },
      { d: "Quale re di Persia fu spinto da Geova a proclamare che gli ebrei potevano tornare a Gerusalemme?", giusta: "Ciro", sbagliata: "Nabucodonosor", rif: "Esdra 1:1", livello: "media" },
      { d: "Quale re voleva uccidere il bambino Gesù?", giusta: "Erode", sbagliata: "Pilato", rif: "Matteo 2:13", livello: "facile" },
      { d: "Su quale monte salì Mosè per vedere il paese promesso?", giusta: "Nebo", sbagliata: "Sinai", rif: "Deuteronomio 34:1", livello: "difficile" },
      { d: "In che anno è partita la trasmissione JW Broadcasting?", giusta: "2014", sbagliata: "1994", rif: "jw.org: «JW Broadcasting»", livello: "media" }
    ]}
  ],

  /* -------------------------------------------------------------------
     LAMPO — domande secche a prenotazione (pulsante sul telefono).
     Servono per gli intermezzi Lampo e per la finale "Lampo Finale".
     L'app le sceglie secondo il profilo di livello e non ripete quelle già uscite nella serata.
     ------------------------------------------------------------------- */
  lampo: [
    { serata: 1, livello: "facile", d: "Come si chiamava il giardino dove vivevano Adamo ed Eva?", r: "Eden", rif: "Genesi 2:8" },
    { serata: 1, livello: "facile", d: "Quale segno mise Dio nel cielo dopo il Diluvio?", r: "L’arcobaleno", rif: "Genesi 9:13" },
    { serata: 1, livello: "media", d: "La Bibbia la chiama “profetessa, sorella di Aronne”: chi era?", r: "Miriam", rif: "Esodo 15:20" },
    { serata: 1, livello: "facile", d: "Che lavoro facevano Pietro e Andrea prima di seguire Gesù?", r: "I pescatori", rif: "Matteo 4:18" },
    { serata: 1, livello: "facile", d: "Per quanti giorni e quante notti Giona rimase nel ventre del pesce?", r: "3 giorni e 3 notti", rif: "Giona 1:17" },
    { serata: 1, livello: "facile", d: "Quale strumento suonava Davide per calmare Saul?", r: "La cetra", rif: "1 Samuele 16:23" },
    { serata: 1, livello: "media", d: "Come si chiamava la madre di Giovanni Battista?", r: "Elisabetta", rif: "Luca 1:13" },
    { serata: 1, livello: "media", d: "Quale profeta vide in visione delle ossa secche tornare in vita?", r: "Ezechiele", rif: "Ezechiele 37:1-10" },
    { serata: 1, livello: "difficile", d: "In quale città i discepoli furono chiamati cristiani per la prima volta?", r: "Antiochia", rif: "Atti 11:26" },
    { serata: 1, livello: "media", d: "Come si chiamava il padre degli apostoli Giacomo e Giovanni?", r: "Zebedeo", rif: "Matteo 4:21" },
    { serata: 1, livello: "media", d: "Quanti anni aveva Abraamo quando nacque Isacco?", r: "100", rif: "Genesi 21:5" },
    { serata: 1, livello: "media", d: "Su quali monti si fermò l’arca?", r: "Sui monti di Araràt", rif: "Genesi 8:4" },
    { serata: 1, livello: "media", d: "Con che cosa Sansone abbatté mille uomini?", r: "Con una mascella d’asino", rif: "Giudici 15:15" },
    { serata: 1, livello: "media", d: "Quale discepolo fu ucciso a sassate dopo aver parlato davanti al Sinedrio?", r: "Stefano", rif: "Atti 7:59, 60" },
    { serata: 1, livello: "difficile", d: "Durante il banchetto di quale re apparve una scritta misteriosa sul muro?", r: "Baldassarre", rif: "Daniele 5:1, 5" },
    { serata: 1, livello: "media", d: "Di che cosa erano fatti i piedi della statua sognata da Nabucodonosor?", r: "In parte di ferro e in parte di argilla", rif: "Daniele 2:33" },
    { serata: 1, livello: "facile", d: "Quale donna consegnò Sansone ai filistei?", r: "Dalila", rif: "Giudici 16:18, 19" },
    { serata: 1, livello: "media", d: "Quanti cesti di avanzi si raccolsero dopo che Gesù sfamò circa 5.000 uomini?", r: "12", rif: "Matteo 14:20" },
    { serata: 1, livello: "difficile", d: "Quale discepola di Ioppe fu risuscitata da Pietro?", r: "Tabìta", rif: "Atti 9:36, 40" },
    { serata: 1, livello: "facile", d: "Chi fece il vitello d’oro nel deserto?", r: "Aronne", rif: "Esodo 32:4" },
    { serata: 1, livello: "facile", d: "Quanti figli maschi aveva Noè?", r: "3", rif: "Genesi 6:10" },
    { serata: 1, livello: "media", d: "Come si chiamava il cieco guarito da Gesù vicino a Gerico?", r: "Bartimeo", rif: "Marco 10:46" },
    { serata: 1, livello: "facile", d: "Quale re regnava in Giudea quando nacque Gesù?", r: "Erode", rif: "Matteo 2:1" },
    { serata: 1, livello: "facile", d: "Quale profeta unse Davide come re?", r: "Samuele", rif: "1 Samuele 16:13" },
    { serata: 1, livello: "difficile", d: "In quale città Gesù risuscitò il figlio di una vedova durante un funerale?", r: "Nain", rif: "Luca 7:11, 12" },
    { serata: 1, livello: "difficile", d: "Quanti anni visse Adamo in tutto?", r: "930", rif: "Genesi 5:5" },
    { serata: 1, livello: "difficile", d: "Quale giudice d’Israele aveva 30 figli che cavalcavano 30 asini?", r: "Iaìr", rif: "Giudici 10:3, 4" },
    { serata: 1, livello: "difficile", d: "Come si chiamava la moglie del profeta Osea?", r: "Gòmer", rif: "Osea 1:3" },
    { serata: 1, livello: "difficile", d: "Quale re di Giuda fu colpito dalla lebbra per aver voluto bruciare incenso nel tempio?", r: "Uzzìa", rif: "2 Cronache 26:19" },

    { serata: 2, livello: "facile", d: "Che cosa fece Dio il settimo giorno?", r: "Iniziò a riposarsi", rif: "Genesi 2:2" },
    { serata: 2, livello: "difficile", d: "Chi era il nonno di Davide?", r: "Obed", rif: "Rut 4:17" },
    { serata: 2, livello: "facile", d: "Su quale animale Gesù entrò a Gerusalemme?", r: "Un asinello", rif: "Giovanni 12:14" },
    { serata: 2, livello: "media", d: "In quale giorno della creazione furono fatti il sole e la luna?", r: "Il quarto", rif: "Genesi 1:16, 19" },
    { serata: 2, livello: "media", d: "Come si chiamava la moglie di Mosè?", r: "Zippora", rif: "Esodo 2:21" },
    { serata: 2, livello: "media", d: "Come si chiamava il suocero di Mosè?", r: "Ietro (chiamato anche Reuèl)", rif: "Esodo 3:1" },
    { serata: 2, livello: "difficile", d: "Quale profeta fece venire a galla il ferro di una scure?", r: "Eliseo", rif: "2 Re 6:5, 6" },
    { serata: 2, livello: "facile", d: "Quanti anni aveva Gesù quando fu trovato nel tempio tra i maestri?", r: "12", rif: "Luca 2:42, 46" },
    { serata: 2, livello: "media", d: "Quale sacerdote pensò che Anna, la madre di Samuele, fosse ubriaca?", r: "Eli", rif: "1 Samuele 1:13, 14" },
    { serata: 2, livello: "facile", d: "Quale città fu distrutta dal fuoco insieme a Sodoma?", r: "Gomorra", rif: "Genesi 19:24" },
    { serata: 2, livello: "difficile", d: "Quale ragazzo cadde da una finestra mentre Paolo parlava?", r: "Eutico", rif: "Atti 20:9" },
    { serata: 2, livello: "facile", d: "Che cosa vendette Esaù a Giacobbe per una minestra?", r: "I suoi diritti di primogenito", rif: "Genesi 25:33, 34" },
    { serata: 2, livello: "media", d: "Quale donna vide Gesù risuscitato e pensò che fosse il custode del giardino?", r: "Maria Maddalena", rif: "Giovanni 20:1, 15, 16, 18" },
    { serata: 2, livello: "media", d: "Di quale metallo era il serpente che Mosè mise su un palo?", r: "Di rame", rif: "Numeri 21:9" },
    { serata: 2, livello: "media", d: "Come si chiamava il marito di Priscilla?", r: "Aquila", rif: "Atti 18:2" },
    { serata: 2, livello: "media", d: "In quale città Gesù incontrò Zaccheo?", r: "Gerico", rif: "Luca 19:1, 2" },
    { serata: 2, livello: "media", d: "Quanti lebbrosi guarì Gesù, quando uno solo tornò a ringraziarlo?", r: "10", rif: "Luca 17:12, 17" },
    { serata: 2, livello: "media", d: "Quale profetessa anziana parlò di Gesù bambino nel tempio?", r: "Anna", rif: "Luca 2:36-38" },
    { serata: 2, livello: "difficile", d: "Chi era il padre di Matusalemme?", r: "Enoc", rif: "Genesi 5:21" },
    { serata: 2, livello: "media", d: "A quale re Dio aggiunse 15 anni di vita?", r: "Ezechia", rif: "2 Re 20:5, 6" },
    { serata: 2, livello: "facile", d: "Che cosa suonavano i sacerdoti girando intorno a Gerico?", r: "I corni", rif: "Giosuè 6:4" },
    { serata: 2, livello: "facile", d: "Come si chiamava la donna che nascose le spie a Gerico?", r: "Raab", rif: "Giosuè 2:1, 4" },
    { serata: 2, livello: "difficile", d: "Chi fu il primo re delle dieci tribù d’Israele?", r: "Geroboamo", rif: "1 Re 12:20" },
    { serata: 2, livello: "difficile", d: "Quale apostolo fu ucciso con la spada per ordine del re Erode?", r: "Giacomo, fratello di Giovanni", rif: "Atti 12:1, 2" },
    { serata: 2, livello: "difficile", d: "Come si chiamava la madre di Timoteo?", r: "Eunice", rif: "2 Timoteo 1:5" },
    { serata: 2, livello: "difficile", d: "Come si chiamava l’uomo di Damasco che Abramo pensava sarebbe stato il suo erede?", r: "Elièzer", rif: "Genesi 15:2" },
    { serata: 2, livello: "difficile", d: "Quale profetessa consultarono gli inviati del re Giosia dopo che fu trovato il libro della Legge?", r: "Ulda", rif: "2 Re 22:14" },
    { serata: 2, livello: "difficile", d: "Quale re di Babilonia liberò dalla prigione Ioiachìn, re di Giuda?", r: "Evìl-Meròdac", rif: "2 Re 25:27" },

    { serata: "R", livello: "media", d: "Quale profeta fu calato in una cisterna piena di fango?", r: "Geremia", rif: "Geremia 38:6" },
    { serata: "R", livello: "media", d: "Come si chiamava la moglie del re Acab?", r: "Izebel", rif: "1 Re 16:31" },
    { serata: "R", livello: "media", d: "Quale tribù si prendeva cura del tabernacolo?", r: "La tribù di Levi (i leviti)", rif: "Numeri 1:50" },
    { serata: "R", livello: "facile", d: "Come si chiamava il fratello di Andrea?", r: "Simon Pietro", rif: "Giovanni 1:40" },
    { serata: "R", livello: "media", d: "In quale città Paolo parlò in mezzo all’Areopago?", r: "Atene", rif: "Atti 17:22" },
    { serata: "R", livello: "facile", d: "Quante pietre lisce prese Davide dal torrente?", r: "5", rif: "1 Samuele 17:40" },
    { serata: "R", livello: "media", d: "Quale re fece una statua d’oro nella pianura di Dura?", r: "Nabucodonosor", rif: "Daniele 3:1" },
    { serata: "R", livello: "difficile", d: "Come si chiamava la nonna di Timoteo?", r: "Loide", rif: "2 Timoteo 1:5" },
    { serata: "R", livello: "difficile", d: "Quale profeta era un allevatore di pecore di Tecoa?", r: "Amos", rif: "Amos 1:1" },
    { serata: "R", livello: "media", d: "Per quanti anni regnò Davide in tutto?", r: "40", rif: "1 Re 2:11" },
    { serata: "R", livello: "facile", d: "In che anno fu adottato il nome “Testimoni di Geova”?", r: "1931", rif: "jw.org: «Ninety Years Embracing the Name Jehovah’s Witnesses»" },
    { serata: "R", livello: "facile", d: "Come si chiama la scuola per missionari dei Testimoni di Geova?", r: "Galaad", rif: "wol.jw.org" },
    { serata: "R", livello: "facile", d: "Come si chiama il luogo dove si riunisce ogni congregazione?", r: "Sala del Regno", rif: "jw.org: «Un’attività di costruzione che onora Geova»" },
    { serata: "R", livello: "facile", d: "Quante volte all’anno si celebra la Commemorazione della morte di Gesù?", r: "Una volta", rif: "Luca 22:19; jw.org: «Il Pasto Serale del Signore: con che frequenza va celebrato?»" },
    { serata: "R", livello: "facile", d: "Come si chiamano le sedi delle filiali dei Testimoni di Geova?", r: "Betel", rif: "jw.org: «Cos’è la Betel?»" },
    { serata: "R", livello: "media", d: "Chi era il presidente della Società Torre di Guardia quando nel 1931 fu adottato il nome Testimoni di Geova?", r: "Joseph F. Rutherford", rif: "jw.org: «Ninety Years Embracing the Name Jehovah’s Witnesses»" },
    { serata: "R", livello: "media", d: "In che anno aprì la scuola di Galaad?", r: "1943", rif: "wol.jw.org" },
    { serata: "R", livello: "media", d: "Quanti studenti c’erano nella prima classe di Galaad?", r: "100", rif: "jw.org: «Declaring the Good News Without Letup (1942-1975)»" },
    { serata: "R", livello: "media", d: "In che anno è partita la trasmissione JW Broadcasting?", r: "2014", rif: "jw.org: «JW Broadcasting»" },
    { serata: "R", livello: "media", d: "In quale cittadina dello stato di New York c’è oggi la sede mondiale dei Testimoni di Geova?", r: "Warwick", rif: "wol.jw.org" },
    { serata: "R", livello: "media", d: "Chi era l’editore della rivista Zion’s Watch Tower, uscita nel 1879?", r: "Charles Taze Russell", rif: "jw.org: «Proclaiming the Lord’s Return (1870-1914)»" },
    { serata: "R", livello: "difficile", d: "In che anno uscì il primo numero di Svegliatevi!, all’assemblea di Cleveland?", r: "1946", rif: "jw.org: «Declaring the Good News Without Letup (1942-1975)»" }
  ],

  /* -------------------------------------------------------------------
     FINALE — TUTTO O NIENTE
     Una domanda difficile: ogni squadra punta in segreto una parte dei
     suoi punti. Se ci sono più domande, le altre servono per lo spareggio.
     ------------------------------------------------------------------- */
  tuttoONiente: [
    { serata: 1, livello: "difficile", d: "Quanti anni aveva Mosè quando andò a parlare al faraone?", r: "80", rif: "Esodo 7:7" },
    { serata: 1, livello: "difficile", d: "Come si chiamava il servitore di Eliseo che fu colpito dalla lebbra?", r: "Gheazi", rif: "2 Re 5:25-27" },
    { serata: 1, livello: "difficile", d: "Quale re di Persia permise agli ebrei di tornare a ricostruire il tempio di Gerusalemme?", r: "Ciro", rif: "Esdra 1:1-3" },
    { serata: 2, livello: "difficile", d: "Quanti anni aveva Noè quando cominciò il Diluvio?", r: "600", rif: "Genesi 7:6" },
    { serata: 2, livello: "difficile", d: "Come si chiamava il proconsole di Cipro che diventò credente ascoltando Paolo?", r: "Sergio Paolo", rif: "Atti 13:7, 12" },
    { serata: 2, livello: "difficile", d: "Come si chiamava il padre di Giosuè?", r: "Nun", rif: "Giosuè 1:1" },
    { serata: "R", livello: "difficile", d: "Come si chiamava il re di Moab ucciso dal giudice Eud?", r: "Eglon", rif: "Giudici 3:15, 21" },
    { serata: "R", livello: "difficile", d: "In quale anno del suo regno Salomone iniziò a costruire il tempio?", r: "Nel 4° anno", rif: "1 Re 6:1" },
{ serata: "R", livello: "difficile", d: "Quanti anni visse in tutto Adamo?", r: "930", rif: "Genesi 5:5" },
    { serata: "R", livello: "difficile", d: "Quanti anni visse in tutto Matusalemme, l’uomo più longevo della Bibbia?", r: "969", rif: "Genesi 5:27" },
    { serata: "R", livello: "difficile", d: "Quanti anni aveva Abraamo quando nacque Isacco?", r: "100", rif: "Genesi 21:5" },
    { serata: "R", livello: "difficile", d: "Quanti anni aveva Giuseppe, figlio di Giacobbe, quando fu venduto dai fratelli?", r: "17", rif: "Genesi 37:2" },
    { serata: "R", livello: "difficile", d: "Come si chiamava il suocero di Mosè, sacerdote di Màdian?", r: "Ietro", rif: "Esodo 3:1" },
    { serata: "R", livello: "difficile", d: "Come si chiamava la madre del profeta Samuele?", r: "Anna", rif: "1 Samuele 1:20" },
    { serata: "R", livello: "difficile", d: "Come si chiamava il figlio di Gionatan che rimase menomato ai piedi quando era bambino?", r: "Mefibòset", rif: "2 Samuele 4:4" },
    { serata: "R", livello: "difficile", d: "Per quanti anni Salomone regnò su tutto Israele a Gerusalemme?", r: "40", rif: "1 Re 11:42" },
    { serata: "R", livello: "difficile", d: "Quanti anni aveva Giosìa quando diventò re?", r: "8", rif: "2 Re 22:1" },
    { serata: "R", livello: "difficile", d: "Come si chiamava la moglie di Hèber il chenita che uccise Sìsera con un piolo da tenda?", r: "Iàel", rif: "Giudici 4:17, 21" },
    { serata: "R", livello: "difficile", d: "Chi fu scelto a sorte per prendere il posto di Giuda Iscariota tra i 12 apostoli?", r: "Mattia", rif: "Atti 1:26" },
    { serata: "R", livello: "difficile", d: "Come si chiamava la serva che si avvicinò alla porta quando Pietro bussò, dopo essere stato liberato dal carcere?", r: "Roda", rif: "Atti 12:13" },
    { serata: "R", livello: "difficile", d: "In che anno uscì “Il Divino Piano delle Età”, il primo volume della serie di Russell?", r: "1886", rif: "jw.org: «Proclaiming the Lord’s Return (1870-1914)»" },
    { serata: "R", livello: "difficile", d: "Quante persone erano presenti allo Yankee Stadium nel 1950 quando fu presentata la prima parte della Traduzione del Nuovo Mondo?", r: "82.075", rif: "jw.org: «New World Translation of the Christian Greek Scriptures First Released 75 Years Ago»" },
    { serata: "R", livello: "difficile", d: "In quante occasioni la Traduzione del Nuovo Mondo del 1950 (Scritture Greche Cristiane) ripristinò il nome Geova?", r: "237", rif: "jw.org: «New World Translation of the Christian Greek Scriptures First Released 75 Years Ago»" },
    { serata: "R", livello: "difficile", d: "In quale giorno e mese del 1931, a Columbus, Rutherford presentò la risoluzione “Un nuovo nome”?", r: "26 luglio", rif: "jw.org: «Ninety Years Embracing the Name Jehovah’s Witnesses»" }
  ],

  /* -------------------------------------------------------------------
     FINALE — IL FILO D'ORO
     5 coppie di parole: in ogni coppia una sola è collegata alla
     parola misteriosa. Alla fine si indovina la parola misteriosa.
     ------------------------------------------------------------------- */
  finale: [
    { serata: 1, parola: "PANE", coppie: [
      { giusta: "Vita", altra: "Ruggine", spiegazione: "Gesù disse: “Io sono il pane della vita”.", rif: "Giovanni 6:35" },
      { giusta: "Lievito", altra: "Sale", spiegazione: "A Pasqua si mangiava pane senza lievito.", rif: "Esodo 12:8" },
      { giusta: "Cielo", altra: "Mare", spiegazione: "Gesù parlò del “pane dal cielo”.", rif: "Giovanni 6:32" },
      { giusta: "Spezzare", altra: "Cucire", spiegazione: "Durante la Cena del Signore Gesù prese un pane e lo spezzò.", rif: "Luca 22:19" },
      { giusta: "Pietre", altra: "Spine", spiegazione: "Il Tentatore disse a Gesù: “Comanda a queste pietre di diventare pani”.", rif: "Matteo 4:3" }
    ]},
    { serata: 2, parola: "ACQUA", coppie: [
      { giusta: "Vino", altra: "Olio", spiegazione: "A Cana Gesù cambiò l’acqua in vino.", rif: "Giovanni 2:9" },
      { giusta: "Roccia", altra: "Sabbia", spiegazione: "Dalla roccia uscì acqua per il popolo nel deserto.", rif: "Esodo 17:6" },
      { giusta: "Samaritana", altra: "Filistea", spiegazione: "Gesù parlò di “acqua viva” alla donna samaritana al pozzo.", rif: "Giovanni 4:7, 10" },
      { giusta: "Camminare", altra: "Correre", spiegazione: "Pietro scese dalla barca e camminò sulle acque verso Gesù.", rif: "Matteo 14:29" },
      { giusta: "Sangue", altra: "Avorio", spiegazione: "Nella prima piaga l’acqua del Nilo diventò sangue.", rif: "Esodo 7:20" }
    ]},
    { serata: "R", parola: "LUCE", coppie: [
      { giusta: "Mondo", altra: "Tempio", spiegazione: "“Voi siete la luce del mondo.”", rif: "Matteo 5:14" },
      { giusta: "Lampada", altra: "Spada", spiegazione: "“La tua parola è una lampada per il mio piede e una luce sul mio cammino.”", rif: "Salmo 119:105" },
      { giusta: "Damasco", altra: "Gerico", spiegazione: "Sulla strada per Damasco Saulo fu avvolto da una luce dal cielo.", rif: "Atti 9:3" },
      { giusta: "Tenebre", altra: "Silenzio", spiegazione: "“La luce risplende nelle tenebre.”", rif: "Giovanni 1:5" },
      { giusta: "Figli", altra: "Servi", spiegazione: "“Continuate a comportarvi come figli della luce.”", rif: "Efesini 5:8" }
    ]},
{ serata: "R", parola: "PASTORE", coppie: [
      { giusta: "Salmo", altra: "Proverbio", spiegazione: "“Geova è il mio Pastore. Non mi mancherà nulla.”", rif: "Salmo 23:1" },
      { giusta: "Eccellente", altra: "Severo", spiegazione: "Gesù disse: “Io sono il pastore eccellente”.", rif: "Giovanni 10:11" },
      { giusta: "Betlemme", altra: "Gerico", spiegazione: "Ai pastori che vegliavano di notte nei campi l’angelo annunciò la nascita di Gesù, nella città di Davide.", rif: "Luca 2:8-11" },
      { giusta: "Smarrita", altra: "Venduta", spiegazione: "Il pastore lascia le 99 pecore per cercare quella smarrita.", rif: "Luca 15:4-6" },
      { giusta: "Ietro", altra: "Faraone", spiegazione: "Mosè faceva il pastore del gregge di Ietro, suo suocero.", rif: "Esodo 3:1" }
    ]},
    { serata: "R", parola: "FUOCO", coppie: [
      { giusta: "Roveto", altra: "Palma", spiegazione: "Mosè vide un roveto che bruciava nel fuoco ma non si consumava.", rif: "Esodo 3:2" },
      { giusta: "Carmelo", altra: "Ermon", spiegazione: "Sul monte Carmelo il fuoco di Geova cadde dal cielo e consumò l’olocausto.", rif: "1 Re 18:38" },
      { giusta: "Fornace", altra: "Cisterna", spiegazione: "Sadrac, Mesac e Abed-Nego furono gettati in una fornace ardente.", rif: "Daniele 3:20, 21" },
      { giusta: "Lingue", altra: "Ali", spiegazione: "A Pentecoste apparvero lingue come di fuoco sopra i discepoli.", rif: "Atti 2:3" },
      { giusta: "Zolfo", altra: "Grandine", spiegazione: "Geova fece piovere zolfo e fuoco su Sodoma e Gomorra.", rif: "Genesi 19:24" }
    ]},
    { serata: "R", parola: "MONTE", coppie: [
      { giusta: "Arca", altra: "Torre", spiegazione: "L’arca si fermò sui monti di Araràt.", rif: "Genesi 8:4" },
      { giusta: "Isacco", altra: "Giuseppe", spiegazione: "Abraamo ricevette l’ordine di offrire il figlio Isacco su un monte nel paese di Morìa.", rif: "Genesi 22:2" },
      { giusta: "Nebo", altra: "Gerico", spiegazione: "Dal monte Nebo Mosè vide la terra promessa, ma non vi entrò.", rif: "Deuteronomio 34:1-4" },
      { giusta: "Ulivi", altra: "Palme", spiegazione: "Gesù era seduto sul monte degli Ulivi quando i discepoli gli chiesero del segno della sua presenza.", rif: "Matteo 24:3" },
      { giusta: "Insegnare", altra: "Pescare", spiegazione: "Nel Discorso della Montagna Gesù insegnò alle folle da un monte.", rif: "Matteo 5:1, 2" }
    ]},
    { serata: "R", parola: "VIGNA", coppie: [
      { giusta: "Nabot", altra: "Nabal", spiegazione: "Il re Àcab voleva la vigna di Nabot l’izreelita, vicino al suo palazzo a Izreèl.", rif: "1 Re 21:1, 2" },
      { giusta: "Noè", altra: "Lot", spiegazione: "Dopo il Diluvio Noè piantò una vigna.", rif: "Genesi 9:20" },
      { giusta: "Denaro", altra: "Pesce", spiegazione: "Nella parabola il padrone pattuì con gli operai un denaro al giorno per lavorare nella sua vigna.", rif: "Matteo 20:1, 2" },
      { giusta: "Tralci", altra: "Spine", spiegazione: "Gesù disse: “Io sono la vite e voi siete i tralci”.", rif: "Giovanni 15:5" },
      { giusta: "Uva", altra: "Olive", spiegazione: "La vigna del canto di Isaia produsse solo uva immangiabile.", rif: "Isaia 5:1, 2" }
    ]},
    { serata: "R", parola: "PORTA", coppie: [
      { giusta: "Stipiti", altra: "Colonne", spiegazione: "Il sangue dell’agnello pasquale andava spruzzato sui due stipiti e sull’architrave della porta delle case.", rif: "Esodo 12:7" },
      { giusta: "Pecore", altra: "Capre", spiegazione: "Gesù disse: “Io sono la porta delle pecore”.", rif: "Giovanni 10:7" },
      { giusta: "Bussare", altra: "Gridare", spiegazione: "“Ecco, sto alla porta e busso. Se uno sente la mia voce e apre la porta, entrerò in casa sua.”", rif: "Rivelazione 3:20" },
      { giusta: "Roda", altra: "Dorca", spiegazione: "Quando Pietro bussò alla porta d’ingresso, una serva di nome Roda si avvicinò per sentire chi era.", rif: "Atti 12:13" },
      { giusta: "Stretta", altra: "Dorata", spiegazione: "“Entrate per la porta stretta”: stretta è la porta che conduce alla vita.", rif: "Matteo 7:13, 14" }
    ]},
    { serata: "R", parola: "CORONA", coppie: [
      { giusta: "Spine", altra: "Rose", spiegazione: "I soldati intrecciarono una corona di spine e la posero sulla testa di Gesù.", rif: "Matteo 27:29" },
      { giusta: "Giustizia", altra: "Vittoria", spiegazione: "Paolo scrisse: “Mi è riservata la corona della giustizia”.", rif: "2 Timoteo 4:8" },
      { giusta: "Smirne", altra: "Efeso", spiegazione: "Alla congregazione di Smirne: “Sii fedele fino alla morte e ti darò la corona della vita”.", rif: "Rivelazione 2:10" },
      { giusta: "Rabba", altra: "Tiro", spiegazione: "A Rabba, città degli ammoniti, Davide prese la corona dalla testa di Malcàm: pesava un talento d’oro.", rif: "2 Samuele 12:29, 30" },
      { giusta: "Gara", altra: "Banchetto", spiegazione: "Chi partecipa a una gara si padroneggia in ogni cosa per ottenere una corona che si deteriora, “ma noi per una che non si deteriora”.", rif: "1 Corinti 9:25" }
    ]},
    { serata: "R", parola: "SERPENTE", coppie: [
      { giusta: "Cauto", altra: "Goffo", spiegazione: "Il serpente era il più cauto di tutti gli animali selvatici che Geova Dio aveva fatto.", rif: "Genesi 3:1" },
      { giusta: "Rame", altra: "Argento", spiegazione: "Mosè fece un serpente di rame e lo mise su un’asta: chi lo guardava rimaneva in vita.", rif: "Numeri 21:9" },
      { giusta: "Bastone", altra: "Mantello", spiegazione: "Il bastone di Aronne diventò un serpente e inghiottì i bastoni dei maghi d’Egitto.", rif: "Esodo 7:10-12" },
      { giusta: "Malta", altra: "Cipro", spiegazione: "A Malta una vipera uscì dal fuoco e si attaccò alla mano di Paolo, che la scosse via senza subire danno.", rif: "Atti 28:1-5" },
      { giusta: "Deserto", altra: "Oceano", spiegazione: "“Come Mosè innalzò il serpente nel deserto, così il Figlio dell’uomo dev’essere innalzato.”", rif: "Giovanni 3:14" }
    ]}
  ],

  /* -------------------------------------------------------------------
     INDOVINA IL VERSETTO
     Si mostra il testo di un versetto (TNM 2017, parola per parola da
     wol.jw.org) e 4 riferimenti: le squadre scelgono sul telefono quale è.
     rif = quello giusto; altre = 3 versetti veri e plausibili (sbagliati).
     ------------------------------------------------------------------- */
  versetti: [
    { serata: "R", livello: "facile", rif: "Giovanni 3:16", altre: ["Romani 5:8", "1 Giovanni 4:8", "Giovanni 17:3"],
      testo: "“Infatti Dio ha tanto amato il mondo che ha dato il suo Figlio unigenito, affinché chiunque esercita fede in lui non sia distrutto ma abbia vita eterna”." },
    { serata: "R", livello: "facile", rif: "Salmo 83:18", altre: ["Isaia 42:8", "Esodo 3:15", "Salmo 23:1"],
      testo: "… tutti sappiano che tu, il cui nome è Geova, tu solo sei l’Altissimo su tutta la terra!" },
    { serata: "R", livello: "facile", rif: "Genesi 1:1", altre: ["Giovanni 1:1", "Salmo 104:5", "Isaia 40:26"],
      testo: "In principio Dio creò i cieli e la terra." },
    { serata: "R", livello: "facile", rif: "Matteo 6:10", altre: ["Matteo 24:14", "Daniele 2:44", "Rivelazione 21:4"],
      testo: "Venga il tuo Regno. Si compia la tua volontà, come in cielo, così sulla terra." },
    { serata: "R", livello: "facile", rif: "Giovanni 17:3", altre: ["Giovanni 3:16", "1 Timoteo 2:4", "Romani 10:13"],
      testo: "Questo significa vita eterna: che conoscano te, il solo vero Dio, e colui che tu hai mandato, Gesù Cristo." },
    { serata: "R", livello: "facile", rif: "Rivelazione 21:4", altre: ["Isaia 25:8", "Salmo 37:29", "2 Pietro 3:13"],
      testo: "Ed egli asciugherà ogni lacrima dai loro occhi, e la morte non ci sarà più, né ci sarà più lutto né lamento né dolore. Le cose di prima sono passate." },
    { serata: "R", livello: "facile", rif: "Salmo 37:29", altre: ["Matteo 5:5", "Proverbi 2:21", "Isaia 65:21"],
      testo: "I giusti erediteranno la terra e vi abiteranno per sempre." },
    { serata: "R", livello: "facile", rif: "Matteo 24:14", altre: ["Matteo 28:19", "Atti 1:8", "Romani 10:14"],
      testo: "E questa buona notizia del Regno sarà predicata in tutta la terra abitata, perché sia resa testimonianza a tutte le nazioni, e allora verrà la fine." },
    { serata: "R", livello: "facile", rif: "2 Timoteo 3:16", altre: ["Ebrei 4:12", "Salmo 119:105", "1 Tessalonicesi 2:13"],
      testo: "Tutta la Scrittura è ispirata da Dio ed è utile per insegnare, per riprendere, per correggere e per disciplinare nella giustizia…" },
    { serata: "R", livello: "facile", rif: "Salmo 119:105", altre: ["Proverbi 3:5", "Salmo 23:1", "Giovanni 8:12"],
      testo: "La tua parola è una lampada per il mio piede e una luce sul mio cammino." },
    { serata: "R", livello: "facile", rif: "Proverbi 3:5", altre: ["Isaia 41:10", "Salmo 37:5", "Geremia 17:7"],
      testo: "Confida in Geova con tutto il tuo cuore e non fare affidamento sulla tua intelligenza." },
    { serata: "R", livello: "facile", rif: "Atti 20:35", altre: ["Luca 6:38", "2 Corinti 9:7", "Matteo 7:12"],
      testo: "In ogni cosa vi ho mostrato che, faticando così, dovete assistere quelli che sono deboli e dovete ricordarvi delle parole del Signore Gesù, che disse: ‘C’è più felicità nel dare che nel ricevere’." },
    { serata: "R", livello: "facile", rif: "Matteo 7:12", altre: ["Romani 13:10", "Galati 6:7", "Matteo 22:39"],
      testo: "“Pertanto, tutte le cose che volete che gli uomini facciano a voi, anche voi dovete farle a loro. Questa è infatti l’essenza della Legge e dei Profeti”." },
    { serata: "R", livello: "facile", rif: "1 Giovanni 4:8", altre: ["1 Corinti 13:4", "Giovanni 13:35", "Romani 8:39"],
      testo: "Chi non ama non ha conosciuto Dio, perché Dio è amore." },
    { serata: "R", livello: "facile", rif: "Giovanni 13:35", altre: ["Giovanni 15:13", "Colossesi 3:14", "1 Pietro 4:8"],
      testo: "Grazie a questo tutti sapranno che siete miei discepoli: se avrete amore fra voi." },
    { serata: "R", livello: "facile", rif: "Ecclesiaste 9:5", altre: ["Ezechiele 18:4", "Salmo 146:4", "Giovanni 11:11"],
      testo: "Infatti i vivi sanno che moriranno, ma i morti non sanno nulla, né hanno più alcuna ricompensa, perché di loro non rimane alcun ricordo." },
    { serata: "R", livello: "facile", rif: "Giacomo 4:8", altre: ["Salmo 145:18", "Atti 17:27", "Isaia 55:6"],
      testo: "Avvicinatevi a Dio, ed egli si avvicinerà a voi. Pulite le vostre mani, o peccatori, e purificate i vostri cuori, o indecisi." },
    { serata: "R", livello: "facile", rif: "Filippesi 4:6", altre: ["1 Pietro 5:7", "Matteo 6:34", "Salmo 55:22"],
      testo: "Non siate in ansia per nessuna cosa, ma in ogni cosa le vostre richieste siano rese note a Dio con preghiere e suppliche accompagnate da ringraziamenti…" },
    { serata: "R", livello: "facile", rif: "1 Pietro 5:7", altre: ["Filippesi 4:7", "Salmo 55:22", "Matteo 11:28"],
      testo: "… mentre gettate su di lui tutte le vostre preoccupazioni, perché egli ha cura di voi." },
    { serata: "R", livello: "facile", rif: "Matteo 11:28", altre: ["Isaia 40:31", "Giovanni 14:27", "Salmo 23:2"],
      testo: "Venite da me, voi tutti che siete stanchi e oppressi, e io vi ristorerò." },
    { serata: "R", livello: "media", rif: "Isaia 40:31", altre: ["Isaia 41:10", "Salmo 46:1", "Filippesi 4:13"],
      testo: "… ma quelli che sperano in Geova riacquisteranno le forze. Voleranno in alto come con le ali dell’aquila; correranno e non si affaticheranno; cammineranno e non si stancheranno." },
    { serata: "R", livello: "media", rif: "Filippesi 4:13", altre: ["2 Corinti 12:9", "Isaia 40:29", "Efesini 6:10"],
      testo: "Per ogni cosa ho forza grazie a colui che mi dà potenza." },
    { serata: "R", livello: "media", rif: "Proverbi 17:17", altre: ["Proverbi 18:24", "Ecclesiaste 4:9", "Giovanni 15:13"],
      testo: "Il vero amico ama in ogni circostanza e si dimostra un fratello nei momenti difficili." },
    { serata: "R", livello: "media", rif: "Ebrei 11:1", altre: ["Ebrei 11:6", "Romani 10:17", "2 Corinti 5:7"],
      testo: "La fede è la certezza che quello che si spera si realizzerà, la chiara dimostrazione di realtà che non si vedono." },
    { serata: "R", livello: "media", rif: "Ebrei 11:6", altre: ["Ebrei 11:1", "Giacomo 2:26", "Romani 10:17"],
      testo: "Senza fede è impossibile piacere a Dio, perché chi si avvicina a Dio deve credere che egli esiste e che ricompensa quelli che lo cercano assiduamente." },
    { serata: "R", livello: "media", rif: "Romani 12:2", altre: ["1 Giovanni 2:15", "Giacomo 4:4", "Efesini 4:23"],
      testo: "E smettete di farvi modellare da questo sistema di cose, ma siate trasformati rinnovando la vostra mente, così da accertarvi della volontà di Dio, di ciò che è buono, perfetto e gradito a lui." },
    { serata: "R", livello: "media", rif: "1 Giovanni 2:17", altre: ["1 Giovanni 2:15", "Matteo 6:19", "1 Corinti 7:31"],
      testo: "Inoltre il mondo passa, come pure i suoi desideri, ma chi fa la volontà di Dio rimane per sempre." },
    { serata: "R", livello: "media", rif: "Galati 6:7", altre: ["Proverbi 22:8", "Osea 8:7", "2 Corinti 9:6"],
      testo: "Non illudetevi, non ci si può prendere gioco di Dio. Infatti l’uomo raccoglie ciò che semina…" },
    { serata: "R", livello: "media", rif: "Salmo 46:1", altre: ["Salmo 18:2", "Naum 1:7", "Proverbi 18:10"],
      testo: "Dio è il nostro rifugio e la nostra forza, un aiuto che si trova prontamente nelle difficoltà." },
    { serata: "R", livello: "media", rif: "Proverbi 18:10", altre: ["Salmo 91:2", "Salmo 61:3", "Proverbi 29:25"],
      testo: "Il nome di Geova è una forte torre: il giusto vi corre e riceve protezione." },
    { serata: "R", livello: "media", rif: "Giovanni 14:6", altre: ["Giovanni 10:11", "Atti 4:12", "Giovanni 8:12"],
      testo: "Gesù rispose: “Io sono la via e la verità e la vita. Nessuno arriva al Padre se non tramite me”." },
    { serata: "R", livello: "media", rif: "Atti 4:12", altre: ["Giovanni 14:6", "Romani 10:13", "1 Timoteo 2:5"],
      testo: "E non c’è salvezza in nessun altro, perché non c’è sotto il cielo nessun altro nome che sia stato dato agli uomini mediante cui dobbiamo essere salvati." },
    { serata: "R", livello: "media", rif: "Romani 15:4", altre: ["2 Timoteo 3:16", "1 Corinti 10:11", "Salmo 119:105"],
      testo: "Tutto ciò che è stato scritto in passato è stato scritto per istruirci, affinché mediante la nostra perseveranza e il conforto delle Scritture avessimo speranza." },
    { serata: "R", livello: "media", rif: "Colossesi 3:13", altre: ["Efesini 4:32", "Matteo 6:14", "Proverbi 19:11"],
      testo: "Continuate a sopportarvi gli uni gli altri e a perdonarvi senza riserve, anche se qualcuno ha motivo di lamentarsi di un altro. Proprio come Geova vi ha perdonato senza riserve, così dovete fare anche voi." },
    { serata: "R", livello: "media", rif: "Proverbi 15:1", altre: ["Proverbi 16:32", "Giacomo 1:19", "Colossesi 4:6"],
      testo: "La risposta mite allontana il furore, ma le parole aspre suscitano ira." },
    { serata: "R", livello: "media", rif: "Giacomo 1:19", altre: ["Proverbi 15:1", "Proverbi 17:27", "Ecclesiaste 7:9"],
      testo: "Sappiate questo, miei cari fratelli: ognuno dev’essere pronto ad ascoltare, lento a parlare, lento ad adirarsi…" },
    { serata: "R", livello: "media", rif: "1 Corinti 15:33", altre: ["Proverbi 13:20", "Salmo 1:1", "2 Corinti 6:14"],
      testo: "Non fatevi ingannare: le cattive compagnie corrompono le buone abitudini." },
    { serata: "R", livello: "media", rif: "Proverbi 13:20", altre: ["1 Corinti 15:33", "Proverbi 22:24", "Salmo 26:4"],
      testo: "Chi cammina con i saggi diventerà saggio, ma chi va con gli stupidi se la passerà male." },
    { serata: "R", livello: "media", rif: "Isaia 2:4", altre: ["Salmo 46:9", "Isaia 11:6", "Osea 2:18"],
      testo: "Egli sarà giudice fra le nazioni e metterà le cose a posto per molti popoli. Trasformeranno le loro spade in vomeri e le loro lance in falcetti per potare. Le nazioni non alzeranno la spada l’una contro l’altra, né impareranno più la guerra." },
    { serata: "R", livello: "difficile", rif: "Isaia 11:6", altre: ["Isaia 11:9", "Isaia 65:25", "Isaia 35:5"],
      testo: "Il lupo starà con l’agnello, il leopardo si sdraierà accanto al capretto, e il vitello, il leone e l’animale ingrassato staranno tutti insieme; e li guiderà un bambino." },
    { serata: "R", livello: "difficile", rif: "Michea 6:8", altre: ["Michea 4:3", "Amos 5:24", "Osea 6:6"],
      testo: "Egli ti ha spiegato, o uomo, ciò che è bene. E che cosa richiede da te Geova, se non di praticare la giustizia, di amare la lealtà e di camminare con modestia insieme al tuo Dio?" },
    { serata: "R", livello: "difficile", rif: "Isaia 55:11", altre: ["Isaia 40:8", "Isaia 46:10", "Isaia 55:9"],
      testo: "… così sarà la parola che esce dalla mia bocca: non tornerà da me senza risultati, ma certamente realizzerà ciò che desidero, e di sicuro raggiungerà lo scopo per cui l’ho mandata." },
    { serata: "R", livello: "difficile", rif: "Daniele 2:44", altre: ["Daniele 7:14", "Daniele 2:21", "Daniele 4:17"],
      testo: "“Ai giorni di quei re l’Iddio del cielo istituirà un regno che non sarà mai distrutto. Questo regno non passerà nelle mani di nessun altro popolo; frantumerà tutti questi regni e metterà loro fine, e sarà l’unico a durare per sempre”." },
    { serata: "R", livello: "difficile", rif: "Salmo 90:10", altre: ["Salmo 90:4", "Salmo 39:4", "Salmo 103:15"],
      testo: "Gli anni della nostra vita sono settanta, ottanta per chi è più forte, ma sono pieni di affanni e dolore; passano in fretta, e ce ne voliamo via." },
    { serata: "R", livello: "difficile", rif: "Ecclesiaste 12:13", altre: ["Ecclesiaste 12:1", "Ecclesiaste 3:1", "Deuteronomio 10:12"],
      testo: "La conclusione dell’argomento, dopo aver ascoltato ogni cosa, è: temi il vero Dio e osserva i suoi comandamenti, perché questo è tutto ciò che l’uomo è tenuto a fare." },
    { serata: "R", livello: "difficile", rif: "Proverbi 27:11", altre: ["Proverbi 23:15", "Proverbi 10:1", "Salmo 34:8"],
      testo: "Sii saggio, figlio mio, e rallegra il mio cuore, perché io possa rispondere a chi mi accusa." },
    { serata: "R", livello: "difficile", rif: "Giosuè 1:8", altre: ["Salmo 1:2", "Giosuè 1:9", "Deuteronomio 17:19"],
      testo: "Questo libro della Legge non si deve allontanare dalla tua bocca, e lo devi leggere sottovoce giorno e notte, per osservare scrupolosamente tutto ciò che c’è scritto; allora riuscirai nella vita e agirai con saggezza." },
    { serata: "R", livello: "difficile", rif: "Giovanni 8:32", altre: ["Giovanni 8:31", "Giovanni 17:17", "Giovanni 4:24"],
      testo: "… conoscerete la verità, e la verità vi renderà liberi." },
    { serata: "R", livello: "difficile", rif: "Matteo 5:3", altre: ["Matteo 5:5", "Matteo 5:8", "Matteo 5:9"],
      testo: "“Felici quelli che sono consapevoli del loro bisogno spirituale, perché a loro appartiene il Regno dei cieli”." },
    { serata: "R", livello: "difficile", rif: "Romani 6:23", altre: ["Romani 5:12", "Romani 3:23", "Romani 8:2"],
      testo: "Infatti il salario del peccato è la morte, ma il dono di Dio è la vita eterna mediante Cristo Gesù nostro Signore." },
    { serata: "R", livello: "difficile", rif: "Rivelazione 4:11", altre: ["Rivelazione 5:13", "Rivelazione 15:3", "Salmo 145:3"],
      testo: "“Tu sei degno, Geova, nostro Dio, di ricevere la gloria, l’onore e la potenza, perché tu hai creato tutte le cose, e per tua volontà esse esistono e sono state create!”" },
    { serata: "R", livello: "difficile", rif: "Malachia 3:10", altre: ["Malachia 3:6", "Proverbi 3:9", "Malachia 3:16"],
      testo: "“Portate l’intera decima nel deposito, affinché ci sia cibo nella mia casa; e mettetemi alla prova, per favore, a questo riguardo”, dice Geova degli eserciti, “e vedete se non vi aprirò le cateratte dei cieli e non riverserò su di voi una benedizione fino a quando non avrete più bisogno di nulla”." },
    { serata: "R", livello: "difficile", rif: "2 Pietro 3:9", altre: ["2 Pietro 3:13", "2 Pietro 3:10", "1 Timoteo 2:4"],
      testo: "Geova non è lento ad adempiere la sua promessa, come pensano alcuni, ma è paziente con voi perché desidera che non sia distrutto nessuno ma che tutti giungano al pentimento." }
  ]
};
