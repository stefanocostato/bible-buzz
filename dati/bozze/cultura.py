# -*- coding: utf-8 -*-
"""Domande di LO SO IO! (edizione cultura generale) in forma compatta.
Per creare dati/domande-cultura.js:   python\\python.exe -I dati\\bozze\\cultura.py
Le domande aggiunte il 23/12/2026 stanno nei file nuove/n*.json e vengono unite da sole.
Livelli: f = facile, m = media, d = difficile.
Le fonti (campo "rif") stanno in cultura_fonti.json: { "sezione.numero": "fonte" } (numero da 0;
per le domande dentro una serie: "scala.0.3", per gli indizi una sola fonte per personaggio o luogo)."""
import io, json, os

QUI = os.path.dirname(os.path.abspath(__file__))
LIV = {"f": "facile", "m": "media", "d": "difficile"}

# livello, nome, 5 indizi dal più difficile al più facile
CHI = [
 ("f", "Leonardo da Vinci", ["Scrivevo i miei appunti da destra verso sinistra.", "Passai gli ultimi anni in Francia, ospite del re Francesco I.", "Studiai il volo degli uccelli e progettai macchine per volare.", "Dipinsi l’Ultima Cena a Milano.", "Dipinsi la Gioconda."]),
 ("f", "Cristoforo Colombo", ["Un altro navigatore, Amerigo, diede il nome alle terre che raggiunsi.", "Nacqui a Genova.", "Convinsi la regina Isabella a pagare il mio viaggio.", "Partii con tre navi… ma cercavo le Indie!", "Arrivai in America nel 1492."]),
 ("f", "Pinocchio", ["Il mio autore usava un nome che non era il suo: si chiamava Carlo Lorenzini.", "Vendo il mio abbecedario per andare a teatro.", "Il Gatto e la Volpe mi imbrogliano.", "Mi ritrovo nella pancia di un pesce enorme.", "Quando dico le bugie mi si allunga il naso."]),
 ("m", "Albert Einstein", ["Da giovane lavorai all’ufficio brevetti di Berna.", "Nacqui a Ulma, in Germania.", "Vinsi il Nobel per la fisica del 1921.", "In una foto famosissima mostro la lingua.", "La mia formula più famosa è E = mc²."]),
 ("m", "Marie Curie", ["Diedi a un elemento chimico il nome del mio paese d’origine.", "Nacqui a Varsavia, ma lavorai a Parigi.", "Vinsi due premi Nobel, in due scienze diverse.", "Studiai la radioattività con mio marito Pierre.", "Scoprii il radio e il polonio."]),
 ("m", "Giulio Cesare", ["Da giovane fui rapito dai pirati.", "Riformai il calendario.", "Conquistai la Gallia e ne scrissi un racconto.", "Attraversai il Rubicone.", "Fui ucciso alle Idi di marzo."]),
 ("m", "Galileo Galilei", ["Nacqui a Pisa nel 1564.", "Scrissi il “Dialogo sopra i due massimi sistemi del mondo”.", "Scoprii quattro lune di Giove.", "Puntai il cannocchiale verso il cielo.", "Fui processato perché dicevo che la Terra gira intorno al Sole."]),
 ("m", "Dante Alighieri", ["Morii a Ravenna.", "Fui esiliato da Firenze.", "Amai Beatrice e la misi nelle mie opere.", "Mi chiamano “il Sommo Poeta”.", "Scrissi la Divina Commedia."]),
 ("d", "Alessandro Volta", ["Nacqui a Como nel 1745.", "Discussi a lungo con Galvani sulle rane.", "Scoprii il metano sul Lago Maggiore.", "Il mio volto era sulla banconota da 10.000 lire.", "Inventai la pila."]),
 ("d", "Rita Levi-Montalcini", ["Nacqui a Torino nel 1909.", "Durante la guerra feci un laboratorio nella mia camera da letto.", "Lavorai molti anni a Saint Louis, negli Stati Uniti.", "Fui nominata senatrice a vita nel 2001.", "Vinsi il Nobel per la medicina nel 1986 per il fattore di crescita nervoso."]),
]

# livello, luogo, 5 indizi
DOVE = [
 ("f", "Venezia", ["Fu per secoli una repubblica guidata da un doge.", "Qui c’è il Ponte dei Sospiri.", "Il suo simbolo è un leone con le ali.", "Ogni anno ospita una famosa Mostra del cinema.", "Qui si gira in gondola."]),
 ("f", "Parigi", ["Un tempo si chiamava Lutezia.", "Qui c’è il museo del Louvre.", "È attraversata dalla Senna.", "Qui finisce di solito il Tour de France.", "Qui c’è la Torre Eiffel."]),
 ("f", "Egitto", ["Qui fu trovata la Stele di Rosetta.", "Un canale di questo paese unisce il Mar Rosso al Mediterraneo.", "La sua capitale è Il Cairo.", "È attraversato dal Nilo.", "Qui ci sono le piramidi di Giza."]),
 ("m", "Pompei", ["Qui si trova la Villa dei Misteri.", "È in Campania.", "Gli scavi iniziarono nel 1748.", "I calchi in gesso mostrano le persone nei loro ultimi momenti.", "Fu sepolta dal Vesuvio nel 79 d.C."]),
 ("m", "Londra", ["Nel 1666 fu distrutta in gran parte da un incendio.", "Qui ha sede il British Museum.", "Un osservatorio di questa città segna il meridiano zero.", "È attraversata dal Tamigi.", "Qui suona il Big Ben."]),
 ("m", "Australia", ["La sua capitale è Canberra.", "Al suo centro c’è un’enorme roccia rossa: Uluru.", "Al largo c’è la Grande barriera corallina.", "Una sua città ha un teatro famoso con il tetto a forma di vele.", "Qui vivono i canguri."]),
 ("d", "Matera", ["Nel 1993 è entrata nel Patrimonio dell’umanità dell’UNESCO.", "Fu Capitale europea della cultura nel 2019.", "Carlo Levi ne parlò in “Cristo si è fermato a Eboli”.", "Si trova in Basilicata.", "È la città dei Sassi."]),
 ("d", "Islanda", ["Il suo parlamento, l’Althing, fu fondato nel 930.", "Nel 2010 un suo vulcano bloccò gli aerei di mezza Europa.", "Sta a cavallo tra due placche: quella europea e quella americana.", "È un’isola famosa per i geyser.", "La sua capitale è Reykjavík."]),
]

# livello, categoria, domanda, risposta
RUOTA = [
 ("f", "Geografia", "Qual è il fiume più lungo d’Italia?", "Il Po"),
 ("f", "Scienze e natura", "Quale pianeta è chiamato “pianeta rosso”?", "Marte"),
 ("f", "Modi di dire", "Completa il proverbio: “Chi dorme non piglia ____”.", "pesci"),
 ("f", "Cibo e cucina", "Qual è l’ingrediente principale del guacamole?", "L’avocado"),
 ("f", "Calcio", "Quanti giocatori ha in campo ogni squadra di calcio, portiere compreso?", "11"),
 ("f", "Film e cartoni", "Come si chiama il pesciolino che il papà Marlin cerca per tutto l’oceano?", "Nemo"),
 ("f", "Storia", "Quale popolo antico costruì il Colosseo?", "I Romani"),
 ("m", "Geografia", "Qual è la regione più piccola d’Italia?", "La Valle d’Aosta"),
 ("m", "Italiano", "Chi scrisse “I promessi sposi”?", "Alessandro Manzoni"),
 ("m", "Musica", "Quante corde ha un violino?", "4"),
 ("m", "Altri sport", "Ogni quanti anni si tengono le Olimpiadi estive?", "Ogni 4 anni"),
 ("m", "Tecnologia", "Che cosa significa la sigla USB? Basta la prima parola.", "Universal (Universal Serial Bus)"),
 ("m", "Salute e sicurezza", "Qual è il numero unico europeo per le emergenze?", "112"),
 ("m", "Fumetti", "In quale città vive Paperino?", "Paperopoli"),
 ("m", "Modi di dire", "Completa il modo di dire: “Cercare un ago in un ____”.", "pagliaio"),
 ("d", "Storia", "In quale città fu firmato nel 1957 il trattato che fece nascere la Comunità economica europea?", "Roma"),
 ("d", "Scienze e natura", "Come si chiama l’osso più lungo del corpo umano?", "Il femore"),
 ("d", "Arte", "Chi dipinse “La nascita di Venere”?", "Sandro Botticelli"),
 ("d", "Musica", "Chi compose “Le quattro stagioni”?", "Antonio Vivaldi"),
 ("d", "Geografia", "Qual è la capitale del Canada?", "Ottawa"),
]

# 4 scale da 6 gradini: domanda, 3 opzioni (la prima è quella giusta: poi lo script le mescola)
SCALA = [
 [("Quante zampe ha un ragno?", "8", "6", "10"),
  ("Quale di queste città è in Sicilia?", "Palermo", "Cagliari", "Bari"),
  ("Chi dipinse il soffitto della Cappella Sistina?", "Michelangelo", "Raffaello", "Caravaggio"),
  ("Qual è il gas più abbondante nell’aria che respiriamo?", "Azoto", "Ossigeno", "Anidride carbonica"),
  ("In quale anno cadde il Muro di Berlino?", "1989", "1979", "1991"),
  ("Qual è la capitale della Nuova Zelanda?", "Wellington", "Auckland", "Christchurch")],
 [("Di che colore è lo smeraldo?", "Verde", "Rosso", "Blu"),
  ("Quale strumento ha tasti bianchi e neri?", "Il pianoforte", "La tromba", "Il violino"),
  ("Qual è l’oceano più grande?", "Pacifico", "Atlantico", "Indiano"),
  ("Chi ottenne nel 1876 il brevetto del telefono?", "Alexander Graham Bell", "Thomas Edison", "Guglielmo Marconi"),
  ("Chi scrisse “Il nome della rosa”?", "Umberto Eco", "Italo Calvino", "Primo Levi"),
  ("Quale metallo è liquido a temperatura ambiente?", "Mercurio", "Piombo", "Stagno")],
 [("Quanti minuti ci sono in due ore?", "120", "100", "90"),
  ("Con quale cereale si fa la polenta gialla?", "Mais", "Riso", "Orzo"),
  ("Quanto dura una partita di calcio, senza recuperi e supplementari?", "90 minuti", "80 minuti", "100 minuti"),
  ("Quale imperatore fu esiliato a Sant’Elena?", "Napoleone", "Nerone", "Carlo Magno"),
  ("Qual è il pianeta più vicino al Sole?", "Mercurio", "Venere", "Marte"),
  ("Quale città ospitò le prime Olimpiadi moderne, nel 1896?", "Atene", "Parigi", "Londra")],
 [("Quale animale è il più veloce sulla terraferma?", "Il ghepardo", "Il leone", "Il cavallo"),
  ("Quanti colori ha la bandiera italiana?", "3", "2", "4"),
  ("In quale regione si trova Firenze?", "Toscana", "Umbria", "Emilia-Romagna"),
  ("Quale organo pompa il sangue nel corpo?", "Il cuore", "Il fegato", "I polmoni"),
  ("Chi fu il primo uomo ad andare nello spazio?", "Jurij Gagarin", "Neil Armstrong", "Buzz Aldrin"),
  ("Quante sono le regioni italiane a statuto speciale?", "5", "4", "6")],
]

# 4 serie per Al Contrario: livello, domanda, giusta, sbagliata
CONTRARIO = [
 [("f", "Chi dipinse la Gioconda?", "Leonardo", "Raffaello"), ("f", "Qual è la capitale della Spagna?", "Madrid", "Barcellona"),
  ("f", "Quale animale fa il miele?", "L’ape", "La vespa"), ("f", "Di che colore è il semaforo quando ci si ferma?", "Rosso", "Verde"),
  ("m", "È più grande il Sole o la Terra?", "Il Sole", "La Terra"), ("m", "Dove si trova la Torre pendente più famosa?", "Pisa", "Siena"),
  ("m", "Chi scrisse “Romeo e Giulietta”?", "Shakespeare", "Dickens"), ("m", "Il pomodoro arrivò in Europa da dove?", "America", "Asia"),
  ("m", "In quale sport si usa la racchetta?", "Tennis", "Rugby"), ("m", "Quale metallo arrugginisce?", "Il ferro", "L’oro"),
  ("d", "Qual è la capitale della Turchia?", "Ankara", "Istanbul"), ("d", "Chi arrivò per primo al Polo Sud?", "Amundsen", "Scott")],
 [("f", "Quale animale è il re della savana?", "Il leone", "La zebra"), ("f", "Di chi è amico Obelix?", "Asterix", "Tintin"),
  ("f", "Il pesto alla genovese è verde o rosso?", "Verde", "Rosso"), ("f", "Quale mare bagna Rimini?", "Adriatico", "Tirreno"),
  ("m", "La balena è un pesce o un mammifero?", "Mammifero", "Pesce"), ("m", "Chi mise per primo piede sulla Luna?", "Armstrong", "Aldrin"),
  ("m", "Qual è la capitale dell’Australia?", "Canberra", "Sydney"), ("m", "Per quale strumento è famoso Paganini?", "Violino", "Pianoforte"),
  ("m", "Quale vulcano è più alto?", "L’Etna", "Il Vesuvio"), ("d", "Il sangue ricco di ossigeno scorre soprattutto nelle…", "Arterie", "Vene"),
  ("d", "Chi fu il primo re di Roma?", "Romolo", "Numa Pompilio"), ("d", "Quale lingua si parla in Brasile?", "Portoghese", "Spagnolo")],
 [("f", "Quale animale abbaia?", "Il cane", "Il gatto"), ("f", "Qual è la capitale d’Italia?", "Roma", "Milano"),
  ("f", "Il limone è dolce o aspro?", "Aspro", "Dolce"), ("f", "Chi perde la scarpetta al ballo?", "Cenerentola", "Biancaneve"),
  ("m", "Quale pianeta ha gli anelli più famosi?", "Saturno", "Marte"), ("m", "Chi inventò la radio: Marconi o Meucci?", "Marconi", "Meucci"),
  ("m", "Quale isola è più grande?", "Sicilia", "Sardegna"), ("m", "Con cosa si fa la vera carbonara?", "Guanciale", "Prosciutto cotto"),
  ("m", "In quale sport si fa canestro?", "Basket", "Pallavolo"), ("d", "Qual è la capitale della Svizzera?", "Berna", "Zurigo"),
  ("d", "Il pipistrello è un uccello o un mammifero?", "Mammifero", "Uccello"), ("d", "Chi compose il “Nabucco”?", "Verdi", "Puccini")],
 [("f", "Dove vive il pinguino imperatore?", "Antartide", "Polo Nord"), ("f", "Quante ruote ha una bicicletta?", "Due", "Tre"),
  ("f", "Quale stagione viene dopo l’inverno?", "Primavera", "Autunno"), ("f", "Chi è il fratello di Mario nei cartoni e nei videogiochi?", "Luigi", "Toad"),
  ("m", "Il sushi è un piatto di quale paese?", "Giappone", "Thailandia"), ("m", "Chi scrisse l’Odissea, secondo la tradizione?", "Omero", "Virgilio"),
  ("m", "Quale fiume passa da Roma?", "Tevere", "Arno"), ("m", "Per una scottatura leggera: acqua fresca o olio?", "Acqua fresca", "Olio"),
  ("m", "Il numero dei pompieri in Italia è…", "115", "118"), ("d", "Qual è il deserto caldo più grande del mondo?", "Sahara", "Gobi"),
  ("d", "Chi scolpì il David che è a Firenze, alla Galleria dell’Accademia?", "Michelangelo", "Donatello"), ("d", "Quale squadra vinse i Mondiali di calcio del 2006?", "Italia", "Francia")],
]

# A, B, C o D?: livello, domanda, giusta, 3 sbagliate
ABCD = [
 ("f", "Quale pianeta del sistema solare è il più grande?", "Giove", ["Saturno", "Terra", "Nettuno"]),
 ("f", "Quale animale è il simbolo della città di Roma?", "La lupa", ["Il leone", "L’orso", "Il toro"]),
 ("f", "In quale film un giocattolo di nome Woody è un cowboy?", "Toy Story", ["Cars", "Shrek", "Madagascar"]),
 ("f", "Qual è l’ingrediente principale dell’hummus?", "Ceci", ["Lenticchie", "Fagioli", "Piselli"]),
 ("f", "Che cosa vuol dire “essere al verde”?", "Non avere soldi", ["Essere in campagna", "Essere invidiosi", "Stare molto bene"]),
 ("m", "Quale città italiana ha come simbolo la Mole Antonelliana?", "Torino", ["Milano", "Genova", "Bologna"]),
 ("m", "Chi ha creato Asterix insieme al disegnatore Uderzo?", "René Goscinny", ["Hergé", "Hugo Pratt", "Walt Disney"]),
 ("m", "Quale paese ha vinto i Mondiali di calcio maschili del 2022?", "Argentina", ["Francia", "Brasile", "Croazia"]),
 ("m", "Che cosa indica un segnale stradale triangolare con il bordo rosso e la punta in alto?", "Pericolo", ["Divieto", "Obbligo", "Parcheggio"]),
 ("m", "Chi ha inventato il World Wide Web?", "Tim Berners-Lee", ["Bill Gates", "Steve Jobs", "Mark Zuckerberg"]),
 ("m", "Quale di questi è uno strumento a fiato?", "L’oboe", ["Il violoncello", "Il timpano", "L’arpa"]),
 ("d", "Quale regione italiana confina con una sola altra regione, oltre alla Francia e alla Svizzera?", "Valle d’Aosta", ["Liguria", "Piemonte", "Lombardia"]),
 ("d", "Quale animale ha tre cuori?", "Il polpo", ["La medusa", "Lo squalo", "Il delfino"]),
 ("d", "Quale spezia si ricava dai pistilli di un fiore di croco?", "Zafferano", ["Curcuma", "Cannella", "Paprica"]),
 ("d", "Quanto è lunga una maratona?", "42,195 km", ["40 km", "45,5 km", "38,750 km"]),
 ("d", "Quale regista ha diretto “La vita è bella”?", "Roberto Benigni", ["Federico Fellini", "Giuseppe Tornatore", "Nanni Moretti"]),
]

# Chi l'ha detto?: livello, frase, chi, 3 altri
FRASI = [
 ("f", "“Elementare, Watson!” (frase attribuita)", "Sherlock Holmes", ["Hercule Poirot", "Il commissario Maigret", "Il commissario Montalbano"]),
 ("f", "“Che occhi grandi che hai!”", "Cappuccetto Rosso", ["Biancaneve", "Gretel", "Alice"]),
 ("f", "“Verso l’infinito e oltre!”", "Buzz Lightyear", ["Superman", "Woody", "Iron Man"]),
 ("f", "“Essere o non essere, questo è il problema.”", "Amleto", ["Romeo", "Macbeth", "Otello"]),
 ("m", "“Questo è un piccolo passo per un uomo, un grande balzo per l’umanità.”", "Neil Armstrong", ["Jurij Gagarin", "Buzz Aldrin", "John F. Kennedy"]),
 ("m", "“I have a dream” (“Io ho un sogno”).", "Martin Luther King", ["Nelson Mandela", "Barack Obama", "Abraham Lincoln"]),
 ("m", "“Veni, vidi, vici” (“Venni, vidi, vinsi”).", "Giulio Cesare", ["Augusto", "Nerone", "Annibale"]),
 ("m", "“Penso, dunque sono.”", "Cartesio", ["Socrate", "Galileo", "Platone"]),
 ("m", "“Nel mezzo del cammin di nostra vita…”", "Dante Alighieri", ["Francesco Petrarca", "Giacomo Leopardi", "Giovanni Boccaccio"]),
 ("d", "“M’illumino d’immenso.”", "Giuseppe Ungaretti", ["Eugenio Montale", "Salvatore Quasimodo", "Giovanni Pascoli"]),
 ("d", "“Obbedisco.” (in un telegramma del 1866)", "Giuseppe Garibaldi", ["Camillo Cavour", "Giuseppe Mazzini", "Vittorio Emanuele II"]),
 ("d", "“Datemi un punto d’appoggio e solleverò il mondo.”", "Archimede", ["Pitagora", "Isaac Newton", "Euclide"]),
]

# Due parole: livello, frase (niente fonte)
DUE = [("f", x) for x in ["Torre di Pisa", "Cappuccetto Rosso", "Pizza margherita", "Gelato al cioccolato", "Calcio di rigore", "Ombrello aperto", "Gatto randagio", "Spazzolino da denti", "Uovo sodo", "Telefono cellulare", "Palla di neve", "Topolino e Minni", "Semaforo rosso", "Torta di mele"]] + \
 [("m", x) for x in ["Muraglia cinese", "Statua della Libertà", "Giro d’Italia", "Occhiali da sole", "Macchina fotografica", "Buco nero", "Cintura di sicurezza", "Orso polare", "Uomo Ragno", "Pesce rosso", "Bocca di leone", "Parmigiano grattugiato", "Fuochi d’artificio", "Cavallo a dondolo", "Medaglia d’oro", "Pronto soccorso"]] + \
 [("d", x) for x in ["Acqua in bocca", "Tallone d’Achille", "Cavallo di Troia", "Calcolo mentale", "Aurora boreale", "Lacrime di coccodrillo", "Effetto serra", "Pesce d’aprile", "Quarto d’ora", "Sesto senso"]] + \
 [("f", x) for x in ["Palla da basket", "Bicicletta senza mani", "Spaghetti al pomodoro", "Zaino di scuola", "Cane da guardia", "Orologio da polso", "Patatine fritte", "Pupazzo di neve", "Cuscino morbido", "Treno in ritardo", "Doccia fredda", "Panino al prosciutto", "Biancaneve e i sette nani", "Sciarpa di lana", "Maglietta sporca", "Compiti per casa", "Ape regina", "Costume da bagno", "Scarpe da ginnastica", "Torre Eiffel", "Portiere di calcio", "Castello di sabbia"]] + \
 [("m", x) for x in ["Sistema solare", "Carta geografica", "Cintura nera", "Batteria scarica", "Tappeto volante", "Vigile del fuoco", "Ascensore bloccato", "Corsa a ostacoli", "Foglia d’autunno", "Gondola a Venezia", "Messaggio vocale", "Ponte levatoio", "Lente d’ingrandimento", "Occhio di falco", "Scala mobile", "Sacco a pelo", "Colpo di testa", "Giornale radio", "Nave dei pirati", "Uovo di struzzo", "Isola deserta", "Sala d’attesa", "Vasca da bagno", "Password dimenticata", "Panna montata", "Cruciverba difficile"]] + \
 [("d", x) for x in ["Punto interrogativo", "Braccio di ferro", "Specchietto retrovisore", "Memoria corta", "Vicolo cieco", "Eclissi di Sole", "Equilibrio instabile", "Buccia di banana", "Mosca cieca", "Collo di bottiglia", "Forza di gravità", "Macchina del tempo", "Goccia che trabocca", "Catena alimentare", "Fuso orario", "Colonna sonora", "Asso nella manica", "Lingua madre", "Velocità della luce", "Scala di grigi"]]

# Mimo: livello, risposta, scena (niente fonte)
MIMI = [
 ("f", "Cappuccetto Rosso e il lupo", "Cappuccetto Rosso cammina nel bosco con il cestino e trova il lupo nel letto, vestito da nonna."),
 ("f", "Calcio di rigore", "Un calciatore sistema la palla sul dischetto, prende la rincorsa, tira e il portiere si tuffa dalla parte sbagliata."),
 ("f", "Pinocchio dice una bugia", "Pinocchio racconta una bugia e il naso gli si allunga sempre di più, fino a fargli perdere l’equilibrio."),
 ("f", "Il pizzaiolo", "Un pizzaiolo impasta, fa volare la pasta in aria, la condisce e la inforna… poi si scotta le dita."),
 ("m", "Il primo uomo sulla Luna", "Un astronauta scende piano dalla scaletta, fa un passo leggero sulla Luna e pianta una bandiera."),
 ("m", "La spada nella roccia", "Tutti provano a tirare fuori la spada e non ci riescono; arriva un ragazzino e la estrae senza fatica."),
 ("m", "Tarzan nella giungla", "Tarzan si batte i pugni sul petto, si lancia da una liana all’altra e incontra una scimmia."),
 ("m", "L’esame della patente", "Un ragazzo nervoso allaccia la cintura, sistema lo specchietto, parte a scatti e frena all’improvviso."),
 ("m", "Il Titanic", "Una coppia sta a braccia aperte sulla prua della nave, poi la nave urta un iceberg e tutti scappano."),
 ("d", "Archimede nella vasca", "Archimede entra nella vasca, vede l’acqua salire, capisce tutto e corre fuori gridando in silenzio “Eureka!”."),
 ("d", "Newton e la mela", "Newton riposa sotto un albero, una mela cade, lui la raccoglie, la guarda e ha un’idea geniale."),
 ("d", "Il cavallo di Troia", "I soldati si nascondono dentro un cavallo di legno; i nemici lo trascinano in città; di notte i soldati escono."),
 ("f", "La partita a tennis", "Due tennisti si scambiano la palla sempre più in fretta, uno scivola, l’altro esulta e si asciuga il sudore."),
 ("f", "Dal dentista", "Un paziente impaurito apre la bocca, il dentista prende il trapano, lui stringe i braccioli e poi sorride con i denti nuovi."),
 ("f", "Biancaneve e la mela", "La regina offre la mela, Biancaneve la morde, si addormenta e i nani si tolgono il cappello."),
 ("f", "Lavare il cane", "Una persona riempie la vasca, rincorre il cane, lo insapona e il cane si scrolla bagnando tutto."),
 ("f", "La pesca", "Un pescatore lancia l’amo, aspetta annoiato, sente tirare forte e tira su… una scarpa."),
 ("f", "Il cameriere", "Un cameriere porta tanti piatti in equilibrio, inciampa, ne salva qualcuno e chiede scusa al cliente."),
 ("f", "In moto senza benzina", "Un motociclista mette il casco, parte, la moto si ferma e la spinge a mano fino al distributore."),
 ("f", "I tre porcellini", "Il lupo soffia sulla casa di paglia e la butta giù, soffia su quella di legno, poi resta senza fiato davanti ai mattoni."),
 ("f", "Montare la tenda", "Due campeggiatori piantano i picchetti, si martellano un dito, alzano la tenda e il vento la porta via."),
 ("f", "La foto di gruppo", "Il fotografo sistema tutti, imposta l’autoscatto, corre a mettersi in posa e arriva troppo tardi."),
 ("f", "Cenerentola perde la scarpetta", "Cenerentola balla, guarda l’orologio, scappa dalle scale, perde una scarpa e il principe la raccoglie."),
 ("m", "Il direttore d’orchestra", "Il direttore sale sul palco, picchia la bacchetta, dirige sempre più forte, i capelli volano e poi si inchina."),
 ("m", "Il barbiere pasticcione", "Il barbiere mette il mantello al cliente, taglia, sbaglia, cerca di rimediare e gli mostra lo specchio con imbarazzo."),
 ("m", "Leonardo dipinge la Gioconda", "Leonardo fa sedere la modella, le chiede un mezzo sorriso, dipinge, si allontana per guardare e corregge."),
 ("m", "King Kong sul grattacielo", "Un gorilla gigante si arrampica su un palazzo, tiene in mano una ragazza e scaccia gli aerei come mosche."),
 ("m", "Il salvataggio del bagnino", "Il bagnino guarda con il binocolo, si tuffa, nuota, porta a riva la persona e tutti applaudono."),
 ("m", "La bilancia della verità", "Una persona sale sulla bilancia, si spaventa, toglie le scarpe, l’orologio, la giacca e riprova."),
 ("m", "Alla dogana dell’aeroporto", "Un viaggiatore mette tutto nel cestino, passa sotto il metal detector, suona, toglie la cintura e gli cadono i pantaloni."),
 ("m", "Il mobile da montare", "Una persona apre la scatola, gira le istruzioni al contrario, avvita, alla fine avanza un pezzo e il mobile crolla."),
 ("m", "Gulliver e i Lillipuziani", "Gulliver si sveglia sulla spiaggia legato da tanti omini piccolissimi, cerca di alzarsi e loro scappano."),
 ("m", "Lo scalatore in cima", "Uno scalatore pianta la piccozza, scivola, si aggrappa alla corda, arriva in vetta e pianta una bandiera."),
 ("m", "Il gelato che si scioglie", "Una persona compra un gelato enorme, lo lecca da tutte le parti perché cola, e alla fine le cade per terra."),
 ("m", "Pelé e la rovesciata", "Un calciatore stoppa la palla, salta all’indietro, calcia in rovesciata e il portiere guarda il pallone in rete."),
 ("d", "Galileo guarda il cielo", "Galileo monta il cannocchiale, guarda le stelle, prende appunti meravigliato e prova a spiegarlo a chi non gli crede."),
 ("d", "Ulisse e le sirene", "I marinai si tappano le orecchie con la cera, legano Ulisse all’albero della nave e lui si dimena per liberarsi."),
 ("d", "Teseo nel labirinto", "Teseo srotola un filo, gira tra i corridoi, affronta il Minotauro e segue il filo per uscire."),
 ("d", "Charlie Chaplin in fabbrica", "Un operaio stringe bulloni sempre più in fretta sulla catena di montaggio e poi non riesce più a smettere."),
 ("d", "Don Chisciotte e i mulini", "Don Chisciotte vede i mulini, li crede giganti, parte al galoppo con la lancia e una pala lo fa volare via."),
 ("d", "Il primo volo dei fratelli Wright", "Due fratelli spingono un aereo di legno, uno si sdraia ai comandi, si alza da terra per pochi secondi e atterra traballando."),
 ("d", "La scoperta della tomba di Tutankhamon", "Un archeologo scava, trova un gradino, fa un buco nella porta, guarda con una candela e resta a bocca aperta."),
 # proverbi e modi di dire
 ("f", "Chi dorme non piglia pesci", "Proverbio: un pescatore si addormenta con la canna in mano, il pesce abbocca e scappa; chi è sveglio ne pesca tanti."),
 ("f", "Tra il dire e il fare c’è di mezzo il mare", "Proverbio: uno parla e parla di quello che farà, poi si trova davanti il mare da attraversare a nuoto."),
 ("f", "Avere la testa tra le nuvole", "Modo di dire: uno cammina guardando in alto, sognante, e sbatte contro tutto quello che incontra."),
 ("m", "Can che abbaia non morde", "Proverbio: un cane abbaia furioso, tutti scappano, uno si avvicina e il cane gli lecca la mano."),
 ("m", "Chi troppo vuole nulla stringe", "Proverbio: uno prende sempre più cose tra le braccia, vuole anche l’ultima e gli cade tutto."),
 ("m", "Quando il gatto non c’è i topi ballano", "Proverbio: il gatto esce, i topi fanno festa e ballano; il gatto torna e tutti si nascondono."),
 ("m", "Prendere due piccioni con una fava", "Modo di dire: uno lancia un solo seme e riesce a prendere due uccelli insieme, tutto contento."),
 ("m", "Piangere sul latte versato", "Modo di dire: uno rovescia il latte per terra e piange disperato, ma ormai è inutile."),
 ("m", "Cercare un ago in un pagliaio", "Modo di dire: uno perde un ago nel fieno, cerca filo per filo e alla fine si punge."),
 ("d", "Chi va piano va sano e va lontano", "Proverbio: uno corre, inciampa e si ferma; un altro cammina tranquillo, lo supera e arriva lontanissimo."),
 ("d", "Tanto va la gatta al lardo che ci lascia lo zampino", "Proverbio: una gatta ruba il lardo una, due, tre volte… e all’ultima resta con la zampa incastrata."),
 ("d", "Non mettere il carro davanti ai buoi", "Proverbio: un contadino sistema il carro davanti e i buoi dietro, li fa partire e non si muove niente."),
]

# Vero o Falso: livello, affermazione, vero?, perché
VF = [
 ("f", "Il ragno è un insetto.", False, "È un aracnide: ha 8 zampe, gli insetti ne hanno 6."),
 ("f", "L’acqua pura, al livello del mare, bolle a 100 gradi.", True, "A pressione normale l’acqua bolle a 100 °C."),
 ("f", "La Sardegna è un’isola.", True, "È la seconda isola più grande del Mediterraneo, dopo la Sicilia."),
 ("f", "Biancaneve incontra otto nani.", False, "I nani sono sette."),
 ("f", "In una squadra di pallavolo giocano in campo 6 persone.", True, "Sono 6 per squadra."),
 ("f", "Il pomodoro è originario dell’Italia.", False, "Viene dall’America e arrivò in Europa nel Cinquecento."),
 ("f", "La Luna gira intorno alla Terra.", True, "Fa un giro completo in circa 27 giorni."),
 ("m", "La Grande Muraglia si trova in Giappone.", False, "Si trova in Cina."),
 ("m", "Venere è il pianeta più caldo del sistema solare.", True, "È più caldo di Mercurio, a causa della sua atmosfera molto densa."),
 ("m", "Il delfino è un pesce.", False, "È un mammifero: respira aria e allatta i piccoli."),
 ("m", "La Repubblica Italiana è nata con un referendum nel 1946.", True, "Il referendum si tenne il 2 e 3 giugno 1946."),
 ("m", "Il K2 è la montagna più alta del mondo.", False, "È la seconda: la più alta è l’Everest."),
 ("m", "La Città del Vaticano è lo Stato più piccolo del mondo.", True, "Misura circa 0,44 km²."),
 ("m", "Giuseppe Verdi compose l’“Aida”.", True, "La prima fu al Cairo nel 1871."),
 ("m", "Una partita di basket inizia con un calcio d’inizio.", False, "Inizia con la palla a due."),
 ("m", "Se si versa olio che brucia in padella, bisogna spegnerlo con l’acqua.", False, "Mai acqua: si toglie il calore e si copre la padella con un coperchio."),
 ("m", "La bussola indica il nord.", True, "L’ago magnetico si orienta verso il nord magnetico."),
 ("d", "Lo struzzo nasconde la testa sotto la sabbia quando ha paura.", False, "È una leggenda: in realtà scappa o si abbassa a terra."),
 ("d", "Napoleone nacque in Corsica.", True, "Nacque ad Ajaccio nel 1769."),
 ("d", "Istanbul si trova su due continenti.", True, "Il Bosforo la divide tra Europa e Asia."),
 ("d", "Il diamante è fatto di carbonio.", True, "Come la grafite delle matite, ma con gli atomi disposti in modo diverso."),
 ("d", "Vincent van Gogh era francese.", False, "Era olandese, anche se lavorò molto in Francia."),
]

# Metti in ordine: livello, tema, 4 avvenimenti dal primo all'ultimo, (anni, per la verifica)
ORDINE = [
 ("f", "Dall’antichità alla Luna", ["Si costruiscono le piramidi di Giza", "Colombo arriva in America", "Scoppia la Prima guerra mondiale", "L’uomo cammina sulla Luna"]),
 ("f", "Invenzioni", ["La stampa a caratteri mobili di Gutenberg", "La lampadina di Edison", "Il primo volo dei fratelli Wright", "Il primo iPhone"]),
 ("f", "Le avventure di Pinocchio", ["Geppetto costruisce il burattino", "Pinocchio incontra il Gatto e la Volpe", "Pinocchio va nel Paese dei Balocchi", "Pinocchio ritrova Geppetto nella pancia del pesce"]),
 ("m", "Storia d’Italia", ["La spedizione dei Mille", "Roma diventa capitale d’Italia", "Nasce la Repubblica Italiana", "Arriva l’euro nelle tasche degli italiani"]),
 ("m", "Nello spazio", ["Lo Sputnik, primo satellite artificiale", "Il volo di Gagarin", "Lo sbarco sulla Luna", "I primi astronauti abitano la Stazione spaziale internazionale"]),
 ("m", "Cartoni al cinema", ["Biancaneve e i sette nani", "Il re leone", "Alla ricerca di Nemo", "Frozen"]),
 ("m", "Roma antica", ["La fondazione di Roma", "Annibale attraversa le Alpi", "Cesare viene ucciso", "Il Vesuvio seppellisce Pompei"]),
 ("d", "Grandi artisti: chi nacque prima?", ["Giotto", "Leonardo da Vinci", "Caravaggio", "Vincent van Gogh"]),
 ("d", "Novecento", ["Affonda il Titanic", "Fleming scopre la penicillina", "Finisce la Seconda guerra mondiale", "Cade il Muro di Berlino"]),
 ("d", "Comunicare", ["Il telegrafo di Morse", "Il telefono di Bell", "Il primo segnale radio attraverso l’Atlantico", "Nasce il World Wide Web"]),
]

# Lampo: livello, domanda, risposta
LAMPO = [
 ("f", "Qual è la capitale della Francia?", "Parigi"), ("f", "Quanti sono i giorni di un anno bisestile?", "366"),
 ("f", "Quale animale ha la proboscide?", "L’elefante"), ("f", "Quale colore si ottiene mescolando blu e giallo?", "Verde"),
 ("f", "Come si chiama il papà di Pinocchio?", "Geppetto"), ("f", "Quale frutto si usa per fare il vino?", "L’uva"),
 ("f", "Quante sono le regioni d’Italia?", "20"), ("f", "Quale stella ci dà luce e calore?", "Il Sole"),
 ("f", "Come si chiama la fidanzata di Topolino?", "Minni"), ("f", "Quanti lati ha un triangolo?", "3"),
 ("f", "In quale città c’è il Colosseo?", "Roma"), ("f", "Quale animale è Simba?", "Un leone"),
 ("m", "Qual è la montagna più alta del mondo?", "L’Everest"), ("m", "Qual è il lago più grande d’Italia?", "Il lago di Garda"),
 ("m", "Quale gas assorbono le piante per la fotosintesi?", "L’anidride carbonica"), ("m", "Chi scrisse “Pinocchio”?", "Carlo Collodi"),
 ("m", "Di quale città è la pizza margherita, secondo la tradizione?", "Napoli"), ("m", "Qual è la capitale della Germania?", "Berlino"),
 ("m", "Quanti giocatori ha in campo una squadra di basket?", "5"), ("m", "Come si chiama il cane di Obelix?", "Idefix"),
 ("m", "Con quali organi respiriamo?", "I polmoni"), ("m", "Quale paese ha la forma di uno stivale?", "L’Italia"),
 ("m", "Quanti denti ha di solito un adulto, compresi quelli del giudizio?", "32"), ("m", "Chi era il dio greco del mare?", "Poseidone"),
 ("m", "Quale metallo ha il simbolo chimico Fe?", "Il ferro"), ("m", "Quale strumento misura la temperatura?", "Il termometro"),
 ("m", "Come si chiama il detective creato da Arthur Conan Doyle?", "Sherlock Holmes"), ("m", "Di quale colore è la maglia del primo in classifica al Giro d’Italia?", "Rosa"),
 ("m", "Quale sostanza rende verdi le foglie?", "La clorofilla"), ("m", "Quale animale cambia colore per mimetizzarsi e muove gli occhi separatamente?", "Il camaleonte"),
 ("d", "Qual è la capitale del Portogallo?", "Lisbona"), ("d", "Quale poeta scrisse “L’infinito”?", "Giacomo Leopardi"),
 ("d", "Quanti semitoni ci sono in un’ottava?", "12"), ("d", "Chi formulò la legge di gravitazione universale?", "Isaac Newton"),
 ("d", "Quale fiume attraversa Budapest e Vienna?", "Il Danubio"), ("d", "Quale regina egizia amò Cesare e Marco Antonio?", "Cleopatra"),
 ("d", "Quale vitamina produce la pelle grazie al sole?", "La vitamina D"), ("d", "Quale pittore spagnolo dipinse “Guernica”?", "Pablo Picasso"),
 ("d", "Quale marinaio dei fumetti fu creato da Hugo Pratt?", "Corto Maltese"), ("d", "Su quale superficie si gioca il torneo di tennis di Wimbledon?", "Erba"),
]

# Tutto o Niente: domanda, risposta (sempre difficili)
TUTTO = [
 ("Quante ossa ha di solito lo scheletro di un adulto?", "206 (vale anche 208)"),
 ("Quale città francese ospitò nel 1924 le prime Olimpiadi invernali?", "Chamonix"),
 ("Quale elemento chimico ha come simbolo la lettera W?", "Il tungsteno (o wolframio)"),
 ("Qual è la capitale della Mongolia?", "Ulan Bator"),
]

# Filo d'Oro: parola, 5 coppie (giusta, altra, spiegazione)
FILO = [
 ("LUNA", [("Marea", "Vulcano", "Le maree dipendono soprattutto dall’attrazione della Luna."), ("Miele", "Zucchero", "Dopo le nozze c’è la luna di miele."), ("Eclissi", "Arcobaleno", "Quando la Luna copre il Sole c’è un’eclissi."), ("Storta", "Dritta", "Chi è di cattivo umore ha la luna storta."), ("Apollo 11", "Titanic", "La missione Apollo 11 portò i primi uomini sulla Luna.")]),
 ("CAVALLO", [("Battaglia", "Pace", "Il cavallo di battaglia è la cosa che ci riesce meglio."), ("Ferro", "Rame", "Il ferro di cavallo si inchioda allo zoccolo."), ("Vapore", "Ghiaccio", "Il cavallo vapore misura la potenza dei motori."), ("Scacchi", "Dama", "Negli scacchi il cavallo si muove a L."), ("Troia", "Sparta", "I Greci entrarono a Troia con un cavallo di legno.")]),
 ("ORO", [("Silenzio", "Rumore", "“La parola è d’argento, il silenzio è d’oro.”"), ("Luccica", "Profuma", "“Non è tutto oro quel che luccica.”"), ("Carati", "Litri", "La purezza dell’oro si misura in carati."), ("Mida", "Ulisse", "Il re Mida trasformava in oro tutto ciò che toccava."), ("Podio", "Spogliatoio", "Chi sale sul gradino più alto del podio vince l’oro.")]),
]


def unisci(G):
    """Aggiunge le domande dei file nuove/n*.json (formato in nuove/ISTRUZIONI.md; la fonte è dentro ogni voce)."""
    import glob
    for f in sorted(glob.glob(os.path.join(QUI, "nuove", "n*.json"))):
        for sez, lista in json.load(io.open(f, encoding="utf-8")).items():
            G.setdefault(sez, [])
            for x in lista:
                o = {"serata": "R"}
                o.update({k: v for k, v in x.items() if k != "date"})
                if "indizi" in o:
                    o["indizi"] = [{"t": t, "rif": x["rif"]} for t in x["indizi"]]; del o["rif"]
                if sez == "scala":
                    o["domande"] = [{"d": q["d"], "opzioni": [q["giusta"]] + q["altre"], "giusta": 0, "rif": q["rif"]} for q in x["domande"]]
                if sez == "ordine":
                    o["e"] = [{"t": t, "rif": x["rif"]} for t in x["e"]]; del o["rif"]
                if sez == "tuttoONiente":
                    o["livello"] = "difficile"
                G[sez].append(o)


def crea():
    try:
        F = json.load(io.open(os.path.join(QUI, "cultura_fonti.json"), encoding="utf-8"))
    except IOError:
        F = {}
    chiavi = []

    def rif(k):
        chiavi.append(k)
        return F.get(k, "")

    G = {}
    for sez, dati in (("chiSono", CHI), ("doveSiamo", DOVE)):
        G[sez] = []
        for i, (l, n, ind) in enumerate(dati):
            assert len(ind) == 5, n
            r = rif("%s.%d" % (sez, i))
            G[sez].append({"serata": "R", "livello": LIV[l], "nome": n, "indizi": [{"t": t, "rif": r} for t in ind]})
    G["ruota"] = [{"serata": "R", "tipo": t, "livello": LIV[l], "domanda": d, "risposta": r, "rif": rif("ruota.%d" % i)} for i, (l, t, d, r) in enumerate(RUOTA)]
    G["scala"] = []
    for i, s in enumerate(SCALA):
        assert len(s) == 6
        G["scala"].append({"serata": "R", "domande": [{"d": q[0], "opzioni": list(q[1:]), "giusta": 0, "rif": rif("scala.%d.%d" % (i, j))} for j, q in enumerate(s)]})
    G["contrario"] = [{"serata": "R", "domande": [{"d": q[1], "giusta": q[2], "sbagliata": q[3], "livello": LIV[q[0]], "rif": rif("contrario.%d.%d" % (i, j))} for j, q in enumerate(s)]} for i, s in enumerate(CONTRARIO)]
    G["versetti"] = [{"serata": "R", "livello": LIV[l], "testo": d, "r": r, "altre": a, "rif": rif("versetti.%d" % i)} for i, (l, d, r, a) in enumerate(ABCD)]
    G["chiLhaDetto"] = [{"serata": "R", "livello": LIV[l], "frase": f, "chi": c, "altri": a, "rif": rif("chiLhaDetto.%d" % i)} for i, (l, f, c, a) in enumerate(FRASI)]
    G["dueParole"] = [{"serata": "R", "livello": LIV[l], "f": f, "rif": ""} for l, f in DUE]
    G["mimi"] = [{"serata": "R", "livello": LIV[l], "r": r, "scena": s, "rif": ""} for l, r, s in MIMI]
    G["veroFalso"] = [{"serata": "R", "livello": LIV[l], "a": a, "v": v, "perche": p, "rif": rif("veroFalso.%d" % i)} for i, (l, a, v, p) in enumerate(VF)]
    G["ordine"] = []
    for i, (l, t, e) in enumerate(ORDINE):
        assert len(e) == 4
        r = rif("ordine.%d" % i)
        G["ordine"].append({"serata": "R", "livello": LIV[l], "tema": t, "e": [{"t": x, "rif": r} for x in e]})
    G["lampo"] = [{"serata": "R", "livello": LIV[l], "d": d, "r": r, "rif": rif("lampo.%d" % i)} for i, (l, d, r) in enumerate(LAMPO)]
    G["tuttoONiente"] = [{"serata": "R", "livello": "difficile", "d": d, "r": r, "rif": rif("tuttoONiente.%d" % i)} for i, (d, r) in enumerate(TUTTO)]
    G["finale"] = [{"serata": "R", "parola": p, "coppie": [{"giusta": a, "altra": b, "spiegazione": s, "rif": rif("finale.%d.%d" % (i, j))} for j, (a, b, s) in enumerate(c)]} for i, (p, c) in enumerate(FILO)]

    unisci(G)
    righe = ["/* LO SO IO! — domande di cultura generale. File creato da dati/bozze/cultura.py: le modifiche si fanno lì. */", "window.GIOCO_CULTURA = {"]
    for n, (k, v) in enumerate(G.items()):
        righe.append("  %s: [" % k)
        righe += ["    " + json.dumps(x, ensure_ascii=False) + ("," if j < len(v) - 1 else "") for j, x in enumerate(v)]
        righe.append("  ]" + ("," if n < len(G) - 1 else ""))
    righe.append("};")
    io.open(os.path.join(QUI, "..", "domande-cultura.js"), "w", encoding="utf-8", newline="\n").write("\n".join(righe) + "\n")
    senza = [k for k in chiavi if not F.get(k)]
    print({k: len(v) for k, v in G.items()})
    print("fonti: %d su %d; senza fonte: %s" % (len(chiavi) - len(senza), len(chiavi), " ".join(senza[:40])))


if __name__ == "__main__":
    crea()
