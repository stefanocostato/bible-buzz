# -*- coding: utf-8 -*-
"""Domande di "Trova l'errore" (sezione errore) e "Non dirla!" (sezione nonDirla), 29/12/2026.
Bible Buzz: le aggiunge a dati/domande.js (salta se ci sono già). I versetti sono quelli già verificati dell'archivio
(sezioni versetti e chiLhaDetto): qui si scrive solo quale parola cambiare. Lo So Io!: crea n7.json, che cultura.py unisce da solo.
Uso: python\\python.exe -I dati\\bozze\\nuove\\due_giochi.py   e poi   python\\python.exe -I dati\\bozze\\cultura.py"""
import io, json, os, re
QUI = os.path.dirname(os.path.abspath(__file__))
F = os.path.join(QUI, "..", "..", "domande.js")
LIV = {"f": "facile", "m": "media", "d": "difficile"}

# ---------- BIBLE BUZZ ----------
# livello, riferimento (nell'archivio), parola giusta, parola sbagliata, altre 3 parole del versetto
ERR_B = [
 ("f", "Matteo 6:10", "volontà", "giustizia", "Regno cielo terra"),
 ("f", "Salmo 37:29", "giusti", "forti", "terra abiteranno sempre"),
 ("f", "Salmo 119:105", "lampada", "torcia", "piede luce cammino"),
 ("f", "Matteo 11:28", "stanchi", "malati", "Venite oppressi ristorerò"),
 ("f", "Giovanni 8:32", "liberi", "felici", "conoscerete verità renderà"),
 ("f", "Giovanni 1:29", "peccato", "dolore", "Ecco Agnello mondo"),
 ("m", "Giovanni 13:35", "amore", "pace", "Grazie sapranno discepoli"),
 ("m", "Proverbi 3:5", "intelligenza", "esperienza", "Confida cuore affidamento"),
 ("m", "Filippesi 4:13", "forza", "coraggio", "cosa grazie potenza"),
 ("m", "Proverbi 17:17", "fratello", "compagno", "amico circostanza momenti"),
 ("m", "Ebrei 11:1", "certezza", "speranza", "fede dimostrazione realtà"),
 ("m", "1 Giovanni 2:17", "desideri", "regni", "mondo volontà sempre"),
 ("m", "Galati 6:7", "raccoglie", "riceve", "illudetevi gioco semina"),
 ("m", "Salmo 46:1", "rifugio", "scudo", "forza aiuto difficoltà"),
 ("m", "Proverbi 18:10", "torre", "roccia", "nome giusto protezione"),
 ("m", "Proverbi 15:1", "furore", "dolore", "risposta aspre ira"),
 ("m", "Giacomo 1:19", "ascoltare", "perdonare", "fratelli parlare adirarsi"),
 ("m", "1 Corinti 15:33", "abitudini", "amicizie", "ingannare compagnie corrompono"),
 ("m", "Proverbi 13:20", "stupidi", "empi", "cammina saggi male"),
 ("m", "Matteo 16:16", "vivente", "eterno", "Cristo Figlio Iddio"),
 ("m", "Giosuè 24:15", "casa", "famiglia", "Quanto serviremo Geova"),
 ("m", "1 Samuele 17:45", "giavellotto", "scudo", "spada lancia eserciti"),
 ("d", "Isaia 11:6", "bambino", "pastore", "lupo capretto leone"),
 ("d", "Isaia 55:11", "risultati", "risposta", "bocca desidero scopo"),
 ("d", "Salmo 90:10", "settanta", "sessanta", "ottanta affanni fretta"),
 ("d", "Ecclesiaste 12:13", "temi", "ama", "conclusione osserva comandamenti"),
 ("d", "Proverbi 27:11", "accusa", "odia", "saggio rallegra cuore"),
 ("d", "Giosuè 1:8", "sottovoce", "attentamente", "Legge bocca saggezza"),
 ("d", "Romani 6:23", "salario", "frutto", "morte dono eterna"),
 ("d", "2 Pietro 3:9", "paziente", "misericordioso", "lento promessa pentimento"),
 ("d", "Isaia 2:4", "vomeri", "aratri", "lance falcetti guerra"),
 ("d", "Michea 6:8", "modestia", "umiltà", "bene giustizia lealtà"),
 ("d", "Rivelazione 4:11", "potenza", "sapienza", "gloria onore volontà"),
 ("d", "1 Samuele 15:22", "grasso", "sangue", "olocausti ubbidienza montoni"),
]
# livello, domanda, risposta vera (quella da NON dire), 8 risposte salve, riferimento
NON_B = [
 ("f", "Quante pietre prese Davide dal torrente prima di affrontare Golia?", "5", "1|2|3|4|6|7|10|12", "1 Samuele 17:40"),
 ("f", "Quale donna nascose le spie a Gerico?", "Raab", "Debora|Rut|Dalila|Ester|Sara|Marta|Naomi|Iàel", "Giosuè 2:1, 4"),
 ("f", "Chi era il fratello dell’apostolo Andrea?", "Pietro", "Giovanni|Giacomo|Matteo|Filippo|Tommaso|Paolo|Bartolomeo|Barnaba", "Giovanni 1:40"),
 ("f", "In quale città Paolo parlò in mezzo all’Areopago?", "Atene", "Corinto|Efeso|Roma|Filippi|Tessalonica|Berea|Antiochia|Damasco", "Atti 17:22"),
 ("f", "Come si chiamava la madre di Giovanni Battista?", "Elisabetta", "Maria|Anna|Marta|Salome|Lidia|Priscilla|Rachele|Susanna", "Luca 1:13"),
 ("m", "Quanti cesti di avanzi si raccolsero dopo che Gesù sfamò circa 5.000 uomini?", "12", "3|5|7|10|20|40|50|100", "Matteo 14:20"),
 ("m", "Quanti anni aveva Abraamo quando nacque Isacco?", "100", "60|75|80|86|90|99|110|120", "Genesi 21:5"),
 ("m", "Come si chiamava la moglie di Mosè, la figlia di Ietro?", "Zippora", "Miriam|Rebecca|Lea|Debora|Ada|Naomi|Tamar|Rachele", "Esodo 2:21"),
 ("m", "Come si chiamava il suocero di Mosè?", "Ietro", "Làbano|Aronne|Core|Bàlaam|Càleb|Potifar|Tera|Eli", "Esodo 3:1"),
 ("m", "Quale profeta fu calato in una cisterna piena di fango?", "Geremia", "Isaia|Daniele|Elìa|Eliseo|Giona|Ezechiele|Samuele|Amos", "Geremia 38:6"),
 ("m", "Su quali monti si fermò l’arca di Noè?", "Araràt", "Sinai|Carmelo|Sion|Ebal|Gherizim|Tàbor|Ermon|Nebo", "Genesi 8:4"),
 ("m", "Come si chiamava il marito di Priscilla?", "Aquila", "Barnaba|Sila|Apollo|Filemone|Cornelio|Tito|Luca|Crispo", "Atti 18:2"),
 ("m", "Come si chiamava il cieco guarito da Gesù vicino a Gerico?", "Bartimeo", "Zaccheo|Lazzaro|Nicodemo|Malco|Stefano|Iàiro|Taddeo|Clèopa", "Marco 10:46"),
 ("m", "Quale sacerdote pensò che Anna, la madre di Samuele, fosse ubriaca?", "Eli", "Aronne|Eleàzaro|Zàdoc|Abiatàr|Fineas|Caiàfa|Esdra|Zaccaria", "1 Samuele 1:13, 14"),
 ("m", "Durante il banchetto di quale re apparve una scritta misteriosa sul muro?", "Baldassarre", "Nabucodonosor|Dario|Ciro|Assuero|Erode|Acab|Sennàcherib|Salomone", "Daniele 5:1, 5"),
 ("m", "A quale re Dio aggiunse 15 anni di vita?", "Ezechia", "Giosia|Davide|Salomone|Àcaz|Manasse|Saul|Asa|Giosafat", "2 Re 20:5, 6"),
 ("m", "Come si chiamava il padre degli apostoli Giacomo e Giovanni?", "Zebedeo", "Giuseppe|Zaccaria|Simeone|Nicodemo|Gamaliele|Lazzaro|Cornelio|Timoteo", "Matteo 4:21"),
 ("d", "Quanti anni visse Adamo in tutto?", "930", "120|175|365|600|777|912|950|969", "Genesi 5:5"),
 ("d", "In quale città i discepoli furono chiamati cristiani per la prima volta?", "Antiochia", "Gerusalemme|Roma|Corinto|Efeso|Damasco|Betlemme|Filippi|Atene", "Atti 11:26"),
 ("d", "Chi era il nonno di Davide?", "Obed", "Iesse|Boaz|Samuele|Saul|Gedeone|Eli|Gionatan|Càleb", "Rut 4:17"),
 ("d", "Chi era il padre di Matusalemme?", "Enoc", "Noè|Lamec|Set|Caino|Adamo|Sem|Iared|Abele", "Genesi 5:21"),
 ("d", "Come si chiamava la moglie del profeta Osea?", "Gòmer", "Ulda|Abigàil|Betsabea|Izebel|Rachele|Vasti|Peninna|Orpa", "Osea 1:3"),
 ("d", "Quale profeta era un allevatore di pecore di Tecoa?", "Amos", "Osea|Gioele|Michea|Naum|Abacuc|Sofonia|Aggeo|Malachia", "Amos 1:1"),
 ("d", "Quale re di Giuda fu colpito dalla lebbra per aver voluto bruciare incenso nel tempio?", "Uzzìa", "Salomone|Ezechia|Giosia|Manasse|Giosafat|Àcaz|Roboamo|Asa", "2 Cronache 26:19"),
 ("d", "Quale ragazzo cadde da una finestra mentre Paolo parlava?", "Eutico", "Timoteo|Tito|Onesimo|Marco|Sila|Epafrodito|Apollo|Filemone", "Atti 20:9"),
 ("d", "Come si chiamava la madre di Timoteo?", "Eunice", "Loide|Lidia|Febe|Tabìta|Evodia|Sintiche|Rode|Priscilla", "2 Timoteo 1:5"),
 ("d", "Chi fu il primo re delle dieci tribù d’Israele, dopo la divisione del regno?", "Geroboamo", "Roboamo|Saul|Davide|Acab|Ieu|Omri|Salomone|Giosafat", "1 Re 12:20"),
 ("d", "Quale giudice d’Israele aveva 30 figli che cavalcavano 30 asini?", "Iaìr", "Gedeone|Sansone|Iefte|Bàrac|Otniel|Èud|Samgar|Samuele", "Giudici 10:3, 4"),
 ("d", "In quale città Gesù risuscitò il figlio di una vedova durante un funerale?", "Nain", "Betania|Cana|Nàzaret|Capèrnaum|Gerico|Betlemme|Betsàida|Sicar", "Luca 7:11, 12"),
 ("d", "Quale uomo di Damasco Abramo pensava che sarebbe stato il suo erede?", "Elièzer", "Lot|Ismaele|Làbano|Nahor|Melchìsedec|Esaù|Efron|Potifar", "Genesi 15:2"),
]

# ---------- LO SO IO! ----------
# livello, testo GIUSTO, parola giusta, parola sbagliata, altre 3 parole, fonte
ERR_C = [
 ("f", "Chi dorme non piglia pesci.", "pesci", "funghi", "Chi dorme piglia", "Proverbio"),
 ("f", "Tra il dire e il fare c’è di mezzo il mare.", "mare", "fiume", "dire fare mezzo", "Proverbio"),
 ("f", "Non è tutto oro quello che luccica.", "oro", "argento", "tutto quello luccica", "Proverbio"),
 ("f", "Rosso di sera, bel tempo si spera.", "sera", "mattina", "Rosso tempo spera", "Proverbio"),
 ("f", "Il lupo perde il pelo ma non il vizio.", "pelo", "dente", "lupo perde vizio", "Proverbio"),
 ("f", "Tanto va la gatta al lardo che ci lascia lo zampino.", "lardo", "latte", "gatta lascia zampino", "Proverbio"),
 ("f", "Al livello del mare l’acqua pura bolle a 100 gradi.", "100", "90", "mare pura gradi", "Fisica"),
 ("f", "Sulla pizza Margherita ci sono pomodoro, mozzarella e basilico, i colori della bandiera italiana.", "basilico", "origano", "pomodoro mozzarella bandiera", "Cucina italiana"),
 ("f", "Topolino ha un cane di nome Pluto, una fidanzata di nome Minni e un amico di nome Pippo.", "Pluto", "Fido", "Topolino Minni Pippo", "Fumetti Disney"),
 ("m", "A caval donato non si guarda in bocca.", "bocca", "faccia", "caval donato guarda", "Proverbio"),
 ("m", "Chi semina vento raccoglie tempesta.", "tempesta", "pioggia", "semina vento raccoglie", "Proverbio"),
 ("m", "La gatta frettolosa ha fatto i gattini ciechi.", "ciechi", "zoppi", "gatta frettolosa gattini", "Proverbio"),
 ("m", "L’Italia è una Repubblica democratica, fondata sul lavoro.", "lavoro", "popolo", "Italia Repubblica democratica", "Costituzione italiana, art. 1"),
 ("m", "Nel mezzo del cammin di nostra vita mi ritrovai per una selva oscura, ché la diritta via era smarrita.", "diritta", "vecchia", "mezzo selva smarrita", "Dante, Inferno, canto I"),
 ("m", "In un triangolo rettangolo, il quadrato costruito sull’ipotenusa è uguale alla somma dei quadrati costruiti sui cateti.", "somma", "differenza", "rettangolo ipotenusa cateti", "Teorema di Pitagora"),
 ("m", "A ogni azione corrisponde una reazione uguale e contraria.", "contraria", "parallela", "azione corrisponde uguale", "Terza legge di Newton"),
 ("m", "Il cuore umano ha quattro cavità: due atri e due ventricoli.", "ventricoli", "bronchi", "cuore quattro atri", "Corpo umano"),
 ("m", "Nel 1861 fu proclamato il Regno d’Italia, con capitale Torino e re Vittorio Emanuele II.", "Torino", "Firenze", "1861 Regno Vittorio", "Storia d’Italia"),
 ("m", "Il fiume più lungo d’Italia è il Po: nasce dal Monviso e sfocia nel mare Adriatico.", "Adriatico", "Tirreno", "lungo Po Monviso", "Geografia d’Italia"),
 ("m", "Nel pesto alla genovese ci sono basilico, pinoli, aglio, formaggio e olio.", "pinoli", "pistacchi", "basilico aglio formaggio", "Cucina italiana"),
 ("m", "Nella pallavolo ogni squadra ha in campo sei persone, e di solito si vince un set a venticinque punti.", "sei", "sette", "squadra set venticinque", "Regole della pallavolo"),
 ("m", "Una partita di calcio dura novanta minuti, divisi in due tempi, e il rigore si tira da undici metri.", "undici", "nove", "novanta minuti due", "Regole del calcio"),
 ("m", "Romeo Montecchi e Giulietta Capuleti si amano a Verona, nella tragedia di Shakespeare.", "Verona", "Venezia", "Romeo Giulietta Shakespeare", "Shakespeare, Romeo e Giulietta"),
 ("m", "Sherlock Holmes abita a Londra, al 221B di Baker Street, e il suo amico è il dottor Watson.", "Baker", "Oxford", "Londra dottor Watson", "Arthur Conan Doyle"),
 ("m", "Il ragno ha otto zampe, la formica ne ha sei e l’ape ha due paia di ali.", "sei", "quattro", "otto due ali", "Scienze naturali"),
 ("m", "Le piante assorbono anidride carbonica, usano la luce del sole e liberano ossigeno.", "ossigeno", "azoto", "assorbono carbonica luce", "Fotosintesi"),
 ("m", "La molecola dell’acqua è formata da due atomi di idrogeno e uno di ossigeno.", "idrogeno", "carbonio", "molecola due ossigeno", "Chimica"),
 ("m", "Il numero unico europeo per le emergenze è il 112.", "112", "118", "numero unico europeo", "Numero unico di emergenza 112"),
 ("d", "Quel ramo del lago di Como, che volge a mezzogiorno, tra due catene non interrotte di monti…", "mezzogiorno", "settentrione", "ramo lago catene", "Manzoni, I promessi sposi, cap. I"),
 ("d", "Ei fu. Siccome immobile, dato il mortal sospiro, stette la spoglia immemore orba di tanto spiro…", "sospiro", "respiro", "immobile spoglia immemore", "Manzoni, Il cinque maggio"),
 ("d", "Sempre caro mi fu quest’ermo colle, e questa siepe, che da tanta parte dell’ultimo orizzonte il guardo esclude.", "siepe", "valle", "colle orizzonte guardo", "Leopardi, L’infinito"),
 ("d", "Un corpo immerso in un fluido riceve una spinta dal basso verso l’alto pari al peso del fluido spostato.", "peso", "volume", "corpo spinta alto", "Principio di Archimede"),
 ("d", "La Luna gira intorno alla Terra in circa ventisette giorni e riflette la luce del Sole.", "ventisette", "dodici", "Luna riflette Sole", "Astronomia"),
 ("d", "Cristoforo Colombo partì da Palos nel 1492 con tre navi: la Niña, la Pinta e la Santa Maria.", "Palos", "Lisbona", "1492 tre Pinta", "Storia: la scoperta dell’America"),
 ("d", "Leonardo da Vinci dipinse l’Ultima Cena a Milano e la Gioconda, che oggi si trova al Louvre di Parigi.", "Milano", "Firenze", "Leonardo Gioconda Louvre", "Storia dell’arte"),
 ("d", "I tre moschettieri si chiamano Athos, Porthos e Aramis, e il loro amico è d’Artagnan.", "Aramis", "Richelieu", "tre Athos Porthos", "Dumas, I tre moschettieri"),
 ("d", "Un byte è formato da otto bit e serve a misurare la memoria di computer e telefoni.", "otto", "dieci", "byte memoria telefoni", "Informatica"),
 ("d", "Il Colosseo fu costruito dagli imperatori della dinastia Flavia e poteva ospitare decine di migliaia di spettatori.", "Flavia", "Giulia", "Colosseo imperatori spettatori", "Storia romana"),
 ("d", "Il monte Everest si trova al confine tra Nepal e Cina ed è la montagna più alta del mondo sul livello del mare.", "Nepal", "India", "Everest Cina alta", "Geografia"),
 ("d", "Mozart nacque a Salisburgo, Beethoven a Bonn e Verdi vicino a Busseto.", "Salisburgo", "Vienna", "Beethoven Bonn Busseto", "Storia della musica"),
 ("d", "I cinque anelli olimpici sono blu, giallo, nero, verde e rosso su fondo bianco.", "giallo", "arancione", "cinque nero verde", "Simboli olimpici"),
 ("d", "Con il suo cannocchiale, nel 1610, Galileo scoprì quattro satelliti di Giove.", "Giove", "Saturno", "cannocchiale quattro satelliti", "Astronomia: i satelliti medicei"),
]
NON_C = [
 ("f", "Qual è il pianeta più vicino al Sole?", "Mercurio", "Venere|Terra|Marte|Giove|Saturno|Urano|Nettuno|Plutone", "Sistema solare"),
 ("f", "Quanti giocatori ha in campo una squadra di pallacanestro?", "5", "2|4|6|7|8|9|10|11", "Regole della pallacanestro"),
 ("f", "Quante sono le regioni d’Italia?", "20", "15|16|18|19|21|22|24|25", "Costituzione italiana, art. 131"),
 ("f", "In quale città si trova la Sagrada Família?", "Barcellona", "Madrid|Siviglia|Valencia|Lisbona|Granada|Bilbao|Toledo|Porto", "Arte: Antoni Gaudí"),
 ("f", "Qual è l’animale più veloce a correre?", "Ghepardo", "Leone|Cavallo|Struzzo|Levriero|Tigre|Lepre|Canguro|Lupo", "Scienze naturali"),
 ("f", "Qual è la capitale del Brasile?", "Brasilia", "Rio de Janeiro|San Paolo|Salvador|Recife|Fortaleza|Manaus|Porto Alegre|Curitiba", "Geografia"),
 ("m", "Qual è la capitale dell’Australia?", "Canberra", "Sydney|Melbourne|Perth|Brisbane|Adelaide|Auckland|Wellington|Darwin", "Geografia"),
 ("m", "Quanti denti ha un adulto, contando anche quelli del giudizio?", "32", "20|24|26|28|30|34|36|40", "Corpo umano"),
 ("m", "Qual è il simbolo chimico dell’oro?", "Au", "Or|Ag|Fe|Go|O|Pb|Cu|Al", "Tavola periodica"),
 ("m", "In che anno cadde il Muro di Berlino?", "1989", "1961|1968|1975|1980|1985|1991|1994|2001", "Storia contemporanea"),
 ("m", "In che anno un uomo camminò per la prima volta sulla Luna?", "1969", "1957|1961|1965|1967|1971|1975|1981|1989", "NASA: Apollo 11"),
 ("m", "Chi dipinse “Notte stellata”, con il cielo a vortici?", "Van Gogh", "Monet|Picasso|Cézanne|Gauguin|Dalí|Klimt|Renoir|Degas", "Storia dell’arte"),
 ("m", "Chi dipinse la “Nascita di Venere”, conservata agli Uffizi?", "Botticelli", "Leonardo|Raffaello|Michelangelo|Tiziano|Caravaggio|Giotto|Mantegna|Tintoretto", "Galleria degli Uffizi"),
 ("m", "Chi scrisse “Il fu Mattia Pascal”?", "Pirandello", "Svevo|Verga|D’Annunzio|Calvino|Manzoni|Pascoli|Moravia|Deledda", "Letteratura italiana"),
 ("m", "Chi compose i concerti “Le quattro stagioni”?", "Vivaldi", "Bach|Mozart|Beethoven|Händel|Rossini|Puccini|Chopin|Haydn", "Storia della musica"),
 ("m", "Quanti chilometri è lunga, circa, una maratona?", "42", "10|21|30|35|38|45|50|100", "Atletica leggera"),
 ("m", "Qual è la regione più grande d’Italia?", "Sicilia", "Piemonte|Sardegna|Lombardia|Toscana|Puglia|Lazio|Veneto|Calabria", "Geografia d’Italia"),
 ("m", "Qual è il lago più grande d’Italia?", "Garda", "Maggiore|Como|Trasimeno|Bolsena|Iseo|Bracciano|Lugano|Orta", "Geografia d’Italia"),
 ("m", "Di quale paese è la moneta chiamata yen?", "Giappone", "Cina|Corea del Sud|Thailandia|India|Vietnam|Indonesia|Filippine|Malesia", "Geografia"),
 ("m", "Chi fu il primo imperatore romano?", "Augusto", "Giulio Cesare|Nerone|Traiano|Tiberio|Costantino|Adriano|Caligola|Marco Aurelio", "Storia romana"),
 ("m", "Chi inventò la pila elettrica?", "Volta", "Galvani|Marconi|Edison|Tesla|Meucci|Galileo|Torricelli|Fermi", "Storia della scienza"),
 ("m", "Qual è l’ingrediente principale dell’hummus?", "Ceci", "Lenticchie|Fagioli|Fave|Piselli|Soia|Mais|Patate|Melanzane", "Cucina"),
 ("m", "Quale metallo è liquido a temperatura ambiente?", "Mercurio", "Ferro|Piombo|Stagno|Alluminio|Zinco|Rame|Argento|Nichel", "Chimica"),
 ("d", "Qual è la capitale del Canada?", "Ottawa", "Toronto|Montréal|Vancouver|Québec|Calgary|Winnipeg|Edmonton|Halifax", "Geografia"),
 ("d", "Qual è la capitale della Turchia?", "Ankara", "Istanbul|Smirne|Antalya|Bursa|Adana|Konya|Bodrum|Trebisonda", "Geografia"),
 ("d", "Quante ossa ha, di solito, lo scheletro di un adulto?", "206", "96|124|150|180|226|250|300|412", "Corpo umano"),
 ("d", "Qual è il simbolo chimico del potassio?", "K", "P|Po|Pt|Ca|Na|S|Mg|Kr", "Tavola periodica"),
 ("d", "Chi scrisse “La coscienza di Zeno”?", "Svevo", "Pirandello|Verga|Calvino|Pavese|Primo Levi|Moravia|Ungaretti|Saba", "Letteratura italiana"),
 ("d", "Chi compose l’opera “Il barbiere di Siviglia” del 1816?", "Rossini", "Verdi|Puccini|Mozart|Bellini|Donizetti|Vivaldi|Mascagni|Bizet", "Storia della musica"),
 ("d", "Quanti cuori ha un polpo?", "3", "1|2|4|5|6|7|8|9", "Scienze naturali"),
 ("d", "Quale gas è il più abbondante nell’aria che respiriamo?", "Azoto", "Ossigeno|Anidride carbonica|Idrogeno|Elio|Argon|Ozono|Neon|Metano", "Scienze: l’atmosfera"),
 ("d", "In che anno affondò il Titanic?", "1912", "1898|1905|1908|1914|1918|1923|1929|1939", "Storia contemporanea"),
 ("d", "In quale paese si trova il Kilimangiaro?", "Tanzania", "Kenya|Etiopia|Uganda|Sudafrica|Nigeria|Marocco|Ruanda|Egitto", "Geografia"),
]

PAR = r"(?<![\wàèéìíòóùúÀÈÉÌÒÙñÑ])%s(?![\wàèéìíòóùúÀÈÉÌÒÙñÑ])"


def errore(l, testo, giusta, sbagliata, altre, rif):
    """dal testo giusto a quello con l'errore; controlla che le parole ci siano davvero"""
    altre = altre.split()
    assert len(re.findall(PAR % re.escape(giusta), testo)) == 1, (rif, giusta, "non c'è una volta sola")
    assert not re.search(PAR % re.escape(sbagliata), testo), (rif, sbagliata, "c'è già")
    nuovo = re.sub(PAR % re.escape(giusta), lambda m: sbagliata, testo)
    for a in altre:
        assert re.search(PAR % re.escape(a), nuovo), (rif, a, "manca")
    assert len(set(altre + [sbagliata, giusta])) == 5, rif
    return {"livello": LIV[l], "testo": nuovo, "sbagliata": sbagliata, "giusta": giusta, "altre": altre, "rif": rif}


def non_dirla(l, d, vera, salve, rif):
    s = salve.split("|")
    assert len(set(s + [vera])) == 9, d
    return {"livello": LIV[l], "d": d, "vera": vera, "salve": s, "rif": rif}


def bibbia():
    t = io.open(F, encoding="utf-8", newline="").read()
    nl = "\r\n" if "\r\n" in t else "\n"
    t = t.replace("\r\n", "\n")
    arch = {}
    for nome, campo in (("chiLhaDetto", "frase"), ("versetti", "testo")):
        i = t.index("\n  %s: [" % nome); b = t[i:t.index("\n  ]", i)]
        for x in b.split("\n    { ")[1:]:
            r = re.search(r'\brif: "([^"]*)"', x).group(1)
            arch[r] = json.loads(re.search(r'\b%s: ("(?:[^"\\]|\\.)*")' % campo, x).group(1))
    E = [errore(l, arch[r], g, s, a, r) for l, r, g, s, a in ERR_B]
    N = [non_dirla(*x) for x in NON_B]
    print("Bible Buzz: errore %d, nonDirla %d" % (len(E), len(N)))
    if "\n  errore: [" in t:
        print("già unite: domande.js non cambia"); return
    j = lambda o: json.dumps(o, ensure_ascii=False)
    r = [",", "", "  /* ---------- TROVA L'ERRORE (una parola del versetto è cambiata) ---------- */", "  errore: ["]
    r.append(",\n".join('    { serata: "R", livello: %s, testo: %s,\n      sbagliata: %s, giusta: %s, altre: %s, rif: %s }' % tuple(j(x[k]) for k in ("livello", "testo", "sbagliata", "giusta", "altre", "rif")) for x in E))
    r += ["  ],", "", "  /* ---------- NON DIRLA! (vera = la risposta da evitare, salve = le altre 8) ---------- */", "  nonDirla: ["]
    r.append(",\n".join('    { serata: "R", livello: %s, d: %s, vera: %s,\n      salve: %s, rif: %s }' % tuple(j(x[k]) for k in ("livello", "d", "vera", "salve", "rif")) for x in N))
    r += ["  ]", "};", ""]
    corpo = t.rstrip(); assert corpo.endswith("\n};")
    io.open(F, "w", encoding="utf-8", newline="").write((corpo[:-3] + "\n".join(r)).replace("\n", nl))
    print("unite a domande.js")


def cultura():
    G = {"errore": [errore(*x) for x in ERR_C], "nonDirla": [non_dirla(*x) for x in NON_C]}
    io.open(os.path.join(QUI, "n7.json"), "w", encoding="utf-8", newline="\n").write(json.dumps(G, ensure_ascii=False, indent=1) + "\n")
    print("Lo So Io: errore %d, nonDirla %d" % (len(ERR_C), len(NON_C)))


if __name__ == "__main__":
    bibbia(); cultura()
