# -*- coding: utf-8 -*-
"""Risposte da toccare per le domande che nel gioco a squadre si dicono a voce (Ruota, Lampo, Tutto o Niente): servono nel
Quiz per tutti. Crea dati/opzioni.js = { sezione: { domanda: [giusta, sbagliata, sbagliata, sbagliata] } }.
Ogni riga segue l'ORDINE delle domande nell'archivio: le domande aggiunte da gennaio 2027 hanno invece il campo "opz" e qui non servono.
Uso: python\\python.exe -I dati\\bozze\\nuove\\opzioni.py"""
import io, json, os, re
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")

B_RUOTA = """cieli, terra|mari, luce|monti, vita|giorni, notte
amore|gioia|forza|giustizia
dare, ricevere|ricevere, dare|parlare, ascoltare|vincere, perdere
Geova|Michele|Gabriele|Emanuele
Giosuè|Mosè|Càleb|Davide
Maria, la madre di Gesù|Elisabetta|Sara|Marta
Isaia|Geremia|Mosè|Samuele
Galati|Romani|Efesini|Colossesi
Matteo 6|Matteo 5|Matteo 10|Matteo 24
cuore|coraggio|impegno|tempo
avvicinerà|mostrerà|rivolgerà|unirà
Michea|Isaia|Daniele|Malachia
Samuele|Davide|Nàtan|Mosè
torre|roccia|luce|muraglia
Ezechiele|Geremia|Daniele|Osea
verità, verità|legge, legge|fede, fede|sapienza, sapienza
Rut|Ester|Rebecca|Rachele
lacrima|dolore|ombra|paura
Regno|Messia|Diluvio|Tempio
Pietro|Giovanni|Tommaso|Andrea
Gesù|Giovanni Battista|Paolo|Mosè
preoccupazioni|ricchezze|colpe|speranze
Proverbi|Salmi|Ecclesiaste|Giobbe
spirituale|materiale|quotidiano|umano
2 Timoteo|Tito|Romani|Filippesi
Nabucodonosor|Dario|Ciro|Baldassarre
certezza|promessa|gioia|speranza
Sofonia|Abacuc|Aggeo|Gioele
Il re Agrìppa|Ponzio Pilato|Festo|Felice
1 Corinti|Galati|Efesini|1 Tessalonicesi
Samuele|Davide|Isaia|Geremia
lampada|forza|scala|corona
Pilato|Caiàfa|Erode|Nicodemo
vomeri|scudi|martelli|chiavi
nulla|pane|coraggio|acqua
Caino|Adamo|Esaù|Lamec
unigenito|prezioso|fedele|giusto
Daniele|Ester|Esdra|Geremia
Giobbe|Abraamo|Davide|Giuseppe
furore|dolore|nemico|timore
Ecclesiaste|Proverbi|Salmi|Giobbe
Dario|Nabucodonosor|Ciro|Baldassarre
Giona|Paolo|Daniele|Mosè
fedeltà|forza|sapienza|pazienza
Ecclesiaste|Proverbi|Salmi|Isaia
Malachia|Aggeo|Zaccaria|Michea
difficili|felici|tranquilli|lontani
bene|silenzio|coraggio|tempo
difficoltà|battaglie|città|notti
Dio|Re|Pastore|Padre
giustizia|preghiera|pazienza|generosità
pacifici|sinceri|generosi|severi
Ester|Rut|Debora|Abigàil
Davide|Gionatan|Sansone|Giosuè
Giuseppe, alla moglie di Potifar|Giacobbe, a Rachele|Daniele, alla regina|Mosè, alla figlia del faraone
Efesini|Colossesi|Filippesi|Ebrei
Giacomo|Pietro|Giovanni|Paolo
Vero|Falso
Studenti Biblici|Amici della Bibbia|Discepoli del Regno|Lettori della Parola
Betel|Sion|Galaad|Ebenezer
Columbus|Cleveland|Cincinnati|Toledo
Isaia|Geremia|Daniele|Ezechiele
Zion’s Watch Tower|The Golden Age|Awake!|The Bible Reader
Galaad|Betel|Sion|Nebo
Le Scritture Greche Cristiane|I Salmi|I libri di Mosè|I libri dei profeti
1961|1950|1971|1984"""
B_LAMPO = """Eden|Canaan|Betania|Getsèmani
L’arcobaleno|Una stella|Una nuvola|Un fulmine
Miriam|Debora|Ulda|Anna
Pescatori|Pastori|Falegnami|Esattori di tasse
3 giorni e 3 notti|7 giorni e 7 notti|40 giorni e 40 notti|1 giorno e 1 notte
La cetra|Il corno|Il flauto|Il tamburo
Elisabetta|Maria|Anna|Marta
Ezechiele|Isaia|Daniele|Geremia
Antiochia|Gerusalemme|Roma|Efeso
Zebedeo|Gamaliele|Zaccaria|Nicodemo
100|75|86|120
Araràt|Sinai|Carmelo|Ermon
Con una mascella d’asino|Con una spada|Con un bastone da pastore|Con una fionda
Stefano|Filippo|Barnaba|Sila
Baldassarre|Dario|Ciro|Assuero
Ferro e argilla|Oro e argento|Rame e legno|Pietra e legno
Dalila|Izebel|Betsabea|Vasti
12|7|5|3
Tabìta|Lidia|Febe|Priscilla
Aronne|Mosè|Core|Giosuè
3|2|7|12
Bartimeo|Zaccheo|Lazzaro|Malco
Erode|Pilato|Acab|Agrìppa
Samuele|Nàtan|Elìa|Eliseo
Nain|Cana|Betania|Capèrnaum
930|969|777|365
Iaìr|Gedeone|Iefte|Samgar
Gòmer|Ulda|Abigàil|Peninna
Uzzìa|Ezechia|Àcaz|Manasse
Iniziò a riposarsi|Creò gli animali|Creò la luce|Piantò un giardino
Obed|Iesse|Boaz|Saul
Un asinello|Un cavallo|Un cammello|Un bue
Il quarto|Il primo|Il secondo|Il sesto
Zippora|Miriam|Rachele|Debora
Ietro|Làbano|Aronne|Bàlaam
Eliseo|Elìa|Samuele|Nàtan
12|8|15|30
Eli|Aronne|Zàdoc|Abiatàr
Gomorra|Gerico|Ninive|Babele
Eutico|Timoteo|Tito|Onesimo
I diritti di primogenito|Il suo gregge|La sua tenda|Il suo arco
Maria Maddalena|Marta|Salome|Susanna
Di rame|Di oro|Di argento|Di ferro
Aquila|Apollo|Sila|Filemone
Gerico|Betlemme|Nàzaret|Cana
10|5|7|12
Anna|Elisabetta|Ulda|Miriam
Enoc|Noè|Lamec|Set
Ezechia|Giosia|Davide|Salomone
I corni|Le cetre|I tamburi|I flauti
Raab|Rut|Debora|Iàel
Geroboamo|Roboamo|Acab|Saul
Giacomo, fratello di Giovanni|Andrea|Filippo|Tommaso
Eunice|Loide|Lidia|Febe
Elièzer|Lot|Ismaele|Làbano
Ulda|Debora|Miriam|Anna
Evìl-Meròdac|Nabucodonosor|Baldassarre|Ciro
Geremia|Isaia|Daniele|Ezechiele
Izebel|Atalìa|Vasti|Betsabea
Levi|Giuda|Beniamino|Dan
Pietro|Giacomo|Giovanni|Filippo
Atene|Corinto|Efeso|Roma
5|1|3|7
Nabucodonosor|Dario|Ciro|Assuero
Loide|Eunice|Lidia|Tabìta
Amos|Osea|Gioele|Naum
40|20|33|70
1931|1914|1950|1879
Galaad|Betel|Sion|Ebenezer
Sala del Regno|Betel|Sinagoga|Tabernacolo
Una volta|Due volte|Ogni mese|Ogni settimana
Betel|Galaad|Sion|Nebo
Joseph F. Rutherford|Charles T. Russell|Nathan H. Knorr|Frederick W. Franz
1943|1931|1950|1961
100|12|50|300
2014|1995|2005|2020
Warwick|Brooklyn|Patterson|Wallkill
Charles T. Russell|Joseph F. Rutherford|Nathan H. Knorr|Frederick W. Franz
1946|1919|1931|1961"""
B_TUTTO = """80|40|60|120
Gheazi|Baruc|Elièzer|Onesimo
Ciro|Dario|Artaserse|Assuero
600|500|120|950
Sergio Paolo|Porcio Festo|Gallione|Publio
Nun|Càleb|Iefunne|Chis
Eglon|Balac|Sihon|Og
Nel 4° anno|Nel 1° anno|Nel 7° anno|Nell’11° anno
930|969|912|777
969|930|950|777
100|75|86|90
17|12|20|30
Ietro|Làbano|Potifar|Elcana
Anna|Peninna|Elisabetta|Rut
Mefibòset|Is-Bòset|Adonìa|Àbsalom
40|20|33|52
8|12|16|25
Iàel|Debora|Raab|Dalila
Mattia|Barnaba|Stefano|Giuseppe detto Barsabba
Roda|Lidia|Damaris|Tabìta
1886|1879|1914|1931
82.075|10.500|45.200|250.000
237|72|144|1.500
26 luglio|14 aprile|1° gennaio|2 ottobre"""
C_RUOTA = """Il Po|Il Tevere|L’Adige|L’Arno
Marte|Venere|Giove|Mercurio
pesci|funghi|mosche|uva
L’avocado|Il cetriolo|I piselli|Le zucchine
11|9|10|12
Nemo|Dory|Flounder|Sebastian
I Romani|I Greci|Gli Etruschi|Gli Egizi
La Valle d’Aosta|Il Molise|La Liguria|L’Umbria
Alessandro Manzoni|Giacomo Leopardi|Giovanni Verga|Ugo Foscolo
4|5|6|8
Ogni 4 anni|Ogni 2 anni|Ogni 3 anni|Ogni 5 anni
Universal|United|Ultra|User
112|911|999|100
Paperopoli|Topolinia|Gotham City|Springfield
pagliaio|bosco|cuscino|armadio
Roma|Parigi|Bruxelles|Vienna
Il femore|L’omero|La tibia|Lo sterno
Sandro Botticelli|Raffaello|Caravaggio|Tiziano
Antonio Vivaldi|Mozart|Bach|Rossini
Ottawa|Toronto|Montréal|Vancouver
Stretto di Messina|Stretto di Gibilterra|Stretto di Bering|Bocche di Bonifacio
Faraoni|Imperatori|Sultani|Consoli
Il girino|Il bruco|L’avannotto|Il pulcino
Le uova|Gli uovi|Le uove|Gli uova
La tavolozza|La tela|Il cavalletto|La spatola
Olaf|Sven|Kristoff|Hans
5|4|6|7
Peppa Pig|Miss Piggy|Masha|Hello Kitty
Pluto|Fido|Rex|Pippo
Il dorso|La rana|La farfalla|Lo stile libero
La mozzarella|Il parmigiano|La ricotta|Il gorgonzola
La chiocciola|La formica|La coccinella|Il ragno
fava|rete|mela|pietra
Il casco|Un cappello|Una bandana|Gli occhiali da sole
Copenaghen|Stoccolma|Oslo|Amsterdam
Ferdinando Magellano|Vasco da Gama|Cristoforo Colombo|Bartolomeo Diaz
Urano|Saturno|Nettuno|Venere
Un palindromo|Un anagramma|Un sinonimo|Un acronimo
Claude Monet|Pierre-Auguste Renoir|Paul Cézanne|Edgar Degas
Remy|Stuart|Gus|Jerry
Salisburgo|Vienna|Innsbruck|Graz
88|76|64|100
Carosello|Canzonissima|Quark|Rischiatutto
Diabolik|Lupin III|Zorro|Dylan Dog
San Siro|Brera|Navigli|Lambrate
Il volano|Il frisbee|Il puck|Il boccino
La mandorla|La nocciola|La noce|Il pistacchio
Ctrl + V|Ctrl + C|Ctrl + Z|Ctrl + P
portoghese|spagnolo|francese|turco
Vicino al pavimento|In alto|A metà altezza|È uguale ovunque
Il Tigri|L’Eufrate|Il Nilo|Il Giordano
Mayflower|Santa Maria|Victoria|Titanic
Sublimazione|Fusione|Evaporazione|Condensazione
L’ossimoro|La metafora|La similitudine|L’allitterazione
Il Prado|Il Reina Sofía|Il Thyssen-Bornemisza|Il Museo Archeologico
Mike Bongiorno|Corrado|Pippo Baudo|Enzo Tortora
Quino|Hergé|Peyo|Albert Uderzo
In Uruguay|In Brasile|In Italia|In Argentina
7|6|9|11
Ada Lovelace|Marie Curie|Rosalind Franklin|Florence Nightingale
Ercolano|Paestum|Ostia|Capua
Il pancreas|Il fegato|I reni|Lo stomaco
In Perù|In Cile|In Bolivia|In Ecuador
Scar|Mufasa|Zazu|Rafiki
Dalla soia|Dai ceci|Dalle lenticchie|Dalle fave
Parità|Vantaggio|Set point|Tie-break
Rio de Janeiro|San Paolo|Brasilia|Salvador
Stretto di Bering|Stretto di Magellano|Stretto di Gibilterra|Stretto di Hudson
Gli Aztechi|I Maya|Gli Inca|Gli Olmechi
Nettuno|Urano|Saturno|Plutone
Luigi Pirandello|Italo Svevo|Giovanni Verga|Gabriele D’Annunzio
Auguste Rodin|Antonio Canova|Gian Lorenzo Bernini|Edgar Degas
Ennio Morricone|Nino Rota|Nicola Piovani|Ludovico Einaudi
Charles M. Schulz|Walt Disney|Bill Watterson|Matt Groening
Vigàta|Macondo|Cabot Cove|Aci Trezza
La RAM|La ROM|La chiavetta USB|Il disco fisso
toro|leone|gallo|serpente
Di Heimlich|Di Valsalva|Di Epley|Di Koch"""
C_LAMPO = """Parigi|Lione|Marsiglia|Nizza
366|364|365|367
L’elefante|Il rinoceronte|L’ippopotamo|La giraffa
Verde|Viola|Arancione|Marrone
Geppetto|Mastro Ciliegia|Mangiafuoco|Lucignolo
L’uva|La mela|La ciliegia|La pesca
20|18|21|25
Il Sole|Sirio|La Stella Polare|Vega
Minni|Paperina|Clarabella|Nonna Papera
3|4|5|6
Roma|Firenze|Napoli|Verona
Un leone|Una tigre|Un ghepardo|Un lupo
L’Everest|Il K2|Il Monte Bianco|Il Kilimangiaro
Lago di Garda|Lago Maggiore|Lago di Como|Lago Trasimeno
L’anidride carbonica|L’ossigeno|L’azoto|L’elio
Carlo Collodi|Edmondo De Amicis|Gianni Rodari|Emilio Salgari
Napoli|Roma|Palermo|Bari
Berlino|Monaco di Baviera|Amburgo|Francoforte
5|6|7|11
Idefix|Milù|Pluto|Snoopy
I polmoni|I reni|Il fegato|Lo stomaco
L’Italia|La Grecia|La Spagna|Il Portogallo
32|28|30|36
Poseidone|Zeus|Ade|Apollo
Il ferro|Il rame|Il piombo|Lo zinco
Il termometro|Il barometro|L’igrometro|Il tachimetro
Sherlock Holmes|Hercule Poirot|Maigret|Padre Brown
Rosa|Gialla|Verde|Bianca
La clorofilla|L’emoglobina|La melanina|La cellulosa
Il camaleonte|Il geco|L’iguana|La rana
Lisbona|Porto|Madrid|Coimbra
Giacomo Leopardi|Ugo Foscolo|Giovanni Pascoli|Giosuè Carducci
12|7|8|10
Isaac Newton|Albert Einstein|Galileo Galilei|Giovanni Keplero
Il Danubio|Il Reno|Il Volga|L’Elba
Cleopatra|Nefertiti|Hatshepsut|Didone
La vitamina D|La vitamina A|La vitamina C|La vitamina K
Pablo Picasso|Salvador Dalí|Joan Miró|Francisco Goya
Corto Maltese|Popeye|Capitan Uncino|Sandokan
Erba|Terra rossa|Cemento|Sabbia
Dumbo|Bambi|Tantor|Babar
La giraffa|L’elefante|Lo struzzo|Il cammello
La pallavolo|La pallanuoto|La pallamano|Il tennis
La batteria|Il pianoforte|La fisarmonica|L’arpa
Il nitrito|Il raglio|Il muggito|Il belato
Hockey|Curling|Bob|Pattinaggio
L’origami|L’ikebana|Il mosaico|Il bonsai
L’igloo|Il tepee|La iurta|La palafitta
La pecora|La mucca|Il maiale|Il cavallo
Il tiramisù|La panna cotta|Il cannolo|Il profiterole
Sonic|Crash|Pikachu|Kirby
Buenos Aires|Montevideo|Santiago|Lima
San Francisco|New York|Los Angeles|Chicago
Gli Appennini|Le Alpi|Le Dolomiti|I Pirenei
Stretto di Gibilterra|Stretto di Messina|Stretto di Bering|Stretto di Hormuz
La vitamina C|La vitamina D|La vitamina B12|La vitamina K
La pelle|Il fegato|Lo stomaco|I polmoni
Gargamella|Grande Puffo|Birba|Merlino
Link|Zelda|Ganon|Mario
Carlo Goldoni|Luigi Pirandello|Dario Fo|Vittorio Alfieri
Birba|Silvestro|Garfield|Figaro
Hayao Miyazaki|Makoto Shinkai|Akira Kurosawa|Satoshi Kon
Mick Jagger|Freddie Mercury|John Lennon|Bono
La Croazia|La Polonia|La Svezia|L’Ungheria
L’omero|Il femore|Il radio|L’ulna
California|Florida|Texas|Nevada
James Cameron|Steven Spielberg|George Lucas|Ridley Scott
18|9|12|24
Lo smalto dei denti|L’osso del femore|Le unghie|La cartilagine
Dublino|Belfast|Cork|Edimburgo
Stoccolma|Oslo|Göteborg|Copenaghen
Herman Melville|Robert Louis Stevenson|Ernest Hemingway|Jules Verne
Gustav Klimt|Egon Schiele|Oskar Kokoschka|Vasilij Kandinskij
La sciabola|La katana|Il pugnale|La lancia
L’insulina|L’adrenalina|La melatonina|Il cortisolo
7|12|24|50
Peyo|Hergé|Albert Uderzo|Quino
Phobos e Deimos|Io ed Europa|Titano e Rea|Oberon e Titania
Michael Collins|Neil Armstrong|Buzz Aldrin|Jurij Gagarin
Praga|Vienna|Milano|Salisburgo
Helsinki|Tallinn|Oslo|Riga
Roma|Milano|Torino|Venezia
Makoto Shinkai|Hayao Miyazaki|Mamoru Hosoda|Katsuhiro Otomo
Shigeru Miyamoto|Hideo Kojima|Satoshi Tajiri|Akira Toriyama
Edgar Allan Poe|Arthur Conan Doyle|Agatha Christie|Georges Simenon
Il neon|L’argon|L’elio|Il cripton
La mitrale|La tricuspide|L’aortica|La polmonare
1919|1903|1930|1950
Mondadori|Einaudi|Feltrinelli|Rizzoli
Achab|Nemo|Uncino|Flint"""
C_TUTTO = """206|180|250|300
Chamonix|Grenoble|Albertville|Lione
Il tungsteno|Il vanadio|Il titanio|Lo zinco
Ulan Bator|Astana|Tashkent|Bishkek
Giuseppe Pellizza da Volpedo|Giovanni Segantini|Giovanni Fattori|Umberto Boccioni
Martello, incudine e staffa|Radio, ulna e omero|Rotula, tibia e perone|Atlante, epistrofeo e coccige
Thimphu|Kathmandu|Dacca|Lhasa
Bajkal|Aral|Ladoga|Tanganica
Edward Jenner|Alexander Fleming|Joseph Lister|William Harvey
Dmitrij Mendeleev|Ivan Pavlov|Aleksandr Borodin|Michail Lomonosov
Gioachino Rossini|Gaetano Donizetti|Vincenzo Bellini|Giuseppe Verdi
Cosimo|Biagio|Medardo|Agilulfo
L’Unione Sovietica|La Jugoslavia|La Spagna|La Francia
Rustichello da Pisa|Brunetto Latini|Niccolò Polo|Guido Cavalcanti"""


def norm(s):
    s = s.lower()
    for a, b in zip("àèéìíòóùú", "aeeiioouu"):
        s = s.replace(a, b)
    return re.sub(r"[^a-z0-9]+", " ", s).split()


def domande(f, sez, campo, ris):
    t = io.open(os.path.join(D, f), encoding="utf-8").read().replace("\r\n", "\n")
    i = re.search(r"\n  %s: \[" % sez, t).end(); b = t[i:t.index("\n  ]", i)]
    q = lambda k: [json.loads(x) for x in re.findall(r'(?<![\w])"?%s"?: ("(?:[^"\\]|\\.)*")' % k, b)]
    d, r = q(campo), q(ris); assert len(d) == len(r), (f, sez)
    return list(zip(d, r))


if __name__ == "__main__":
    O, dubbi = {}, []
    for f, sez, campo, ris, righe in (("domande.js", "ruota", "domanda", "risposta", B_RUOTA), ("domande.js", "lampo", "d", "r", B_LAMPO), ("domande.js", "tuttoONiente", "d", "r", B_TUTTO),
                                      ("domande-cultura.js", "ruota", "domanda", "risposta", C_RUOTA), ("domande-cultura.js", "lampo", "d", "r", C_LAMPO), ("domande-cultura.js", "tuttoONiente", "d", "r", C_TUTTO)):
        L, R = domande(f, sez, campo, ris), righe.split("\n")
        print(f, sez, len(L), len(R)); L = L[:len(R)]  # quelle aggiunte dopo hanno le opzioni nel campo "opz"
        for (d, r), x in zip(L, R):
            o = x.split("|"); assert len(set(o)) == len(o) and len(o) in (2, 4), (d, o)
            if not set(norm(o[0])) & set(norm(r)): dubbi.append((d, r, o[0]))
            for a in o[1:]:
                assert norm(a) != norm(r), (d, a)
            O.setdefault(sez, {})[d] = o
    print("da guardare:", dubbi)
    io.open(os.path.join(D, "opzioni.js"), "w", encoding="utf-8", newline="\n").write(
        "/* Risposte da toccare per Ruota, Lampo e Tutto o Niente nel Quiz per tutti: la prima è quella giusta.\n   File creato da dati/bozze/nuove/opzioni.py: le modifiche si fanno lì. */\nwindow.OPZIONI = {\n" +
        ",\n".join("  %s: {\n%s\n  }" % (k, ",\n".join("    %s: %s" % (json.dumps(d, ensure_ascii=False), json.dumps(o, ensure_ascii=False)) for d, o in v.items())) for k, v in O.items()) + "\n};\n")
