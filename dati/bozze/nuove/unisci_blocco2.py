# -*- coding: utf-8 -*-
"""Blocco 2 del raddoppio (gennaio 2027): correzioni di Claude ai file b9*/n9* e unione.
Bibbia: aggiunge b9a-b9e in coda alle sezioni di dati/domande.js (si ferma se ci sono già).
Cultura: sistema i file n9*, che poi cultura.py unisce da solo. Uso: python\\python.exe -I dati\\bozze\\nuove\\unisci_blocco2.py"""
import io, json, os, re
QUI = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(QUI, "..", "..", "domande.js")
leggi = lambda n: json.load(io.open(os.path.join(QUI, n), encoding="utf-8"))
j = lambda o: json.dumps(o, ensure_ascii=False)


def scrivi(n, G):
    io.open(os.path.join(QUI, n), "w", encoding="utf-8", newline="\n").write(json.dumps(G, ensure_ascii=False, indent=1) + "\n")


def via(lista, campo, *testi):
    return [x for x in lista if x[campo] not in testi]


def cambia(lista, campo, testo, **k):
    """Corregge la voce con quel testo; se è già corretta non fa niente."""
    for x in lista:
        if x[campo] == testo:
            x.update(k); return
    assert any(all(x.get(a) == b for a, b in k.items()) for x in lista), testo


# ---------- cultura ----------
a, b, e = leggi("n9a.json"), leggi("n9b.json"), leggi("n9e.json")
for x in a["chiSono"]:
    if x["nome"].startswith("Paperon"):
        x["indizi"][0] = "Il mio debutto fu nel 1947, in una storia disegnata da Carl Barks."
b["lampo"] = [x for x in b["lampo"] if x["r"] != "Balto"]
cambia(b["lampo"], "r", "Il Mar Morto", d="Quale “mare” salatissimo e senza sbocchi si trova tra Israele e la Giordania?")
e["dueParole"] = via(e["dueParole"], "f", "Terno al lotto")
e["mimi"] = via(e["mimi"], "r", "Aladino e la lampada", "Mary Poppins arriva con l’ombrello", "Il gioco vale la candela")
cambia(e["mimi"], "r", "Michelangelo e la Cappella Sistina", scena="Michelangelo, in piedi sull’impalcatura con la testa all’indietro, dipinge il soffitto, si asciuga la vernice dalla faccia e si massaggia il collo.")
c = leggi("n9c.json")
cambia(c["scala"][8]["domande"], "giusta", "Caravaggio", d="Chi dipinse la “Vocazione di san Matteo”, famosa per il raggio di luce?")
cambia(c["contrario"][0]["domande"], "giusta", "Mary Poppins", d="In quale film Pixar un topo diventa cuoco a Parigi?", giusta="Ratatouille", sbagliata="Coco", rif="Wikipedia: Ratatouille (film)")
cambia(c["contrario"][10]["domande"], "giusta", "Tennistavolo", d="In quale sport la rete divide in due un tavolo?")
for n, G in (("n9a.json", a), ("n9b.json", b), ("n9c.json", c), ("n9e.json", e)):
    scrivi(n, G)

# ---------- Bibbia: correzioni ----------
A, B, C, D, E = (leggi("b9%s.json" % x) for x in "abcde")


def qu(o):
    """Nel file b9c le "Qu" iniziali erano diventate "uu"."""
    if isinstance(o, str):
        return re.sub(r"(^|[.?!…] )uu", r"\1Qu", re.sub(r"(?<=[a-zà-ù,’] )uu|(?<=’)uu", "qu", o))
    if isinstance(o, list):
        return [qu(x) for x in o]
    return {k: qu(v) for k, v in o.items()} if isinstance(o, dict) else o


C = qu(C); assert not re.search(r"\buu", j(C))


def dom(sez, g, n, prima, **k):
    x = C[sez][g]["domande"][n]
    assert prima in x["d"] + x["giusta"] or all(x[a] == b for a, b in k.items()), x
    x.update(k)


dom("scala", 12, 1, "Capanne", d="Che cosa costruì il popolo con i rami, ai giorni di Neemia?")
dom("contrario", 1, 8, "En-Dor", d="Con chi Gionatan attaccò l’avamposto filisteo?", giusta="Con lo scudiero", sbagliata="Con Davide", rif="1 Samuele 14:6, 13")
dom("contrario", 4, 8, "ultimo re", d="Chi fu l’ultimo re di Giuda, portato a Babilonia in catene?")
dom("contrario", 7, 4, "albero", d="Che cosa fu ordinato per l’albero sognato da Nabucodonosor?")
dom("contrario", 7, 7, "Azaria", d="Che nome babilonese ebbe Azaria?")
dom("contrario", 8, 4, "ramo", d="Quale ramo vide Geremia in visione?")
dom("contrario", 8, 8, "patto nuovo", d="Dove sarà scritta la legge del nuovo patto?")
dom("contrario", 10, 0, "Pietro", sbagliata="Da solo in una cella")
D = json.loads(j(D).replace("Booz", "Bòaz"))
E["dueParole"] = via(E["dueParole"], "f", "Stella di Betlemme")
cambia(E["dueParole"], "f", "Frecce di Giònata", f="Frecce di Gionatan")
cambia(E["mimi"], "r", "Tommaso tocca le ferite", r="Tommaso vede le ferite di Gesù", scena="Gesù invita Tommaso a toccargli le mani e il fianco: Tommaso, che non credeva, resta a bocca aperta.")
cambia(E["mimi"], "r", "L’acqua dalla roccia", scena="Mosè, con il popolo assetato intorno, colpisce la roccia con il bastone: l’acqua sgorga e tutti bevono.")
cambia(E["mimi"], "r", "Lo storpio guarito", r="L’uomo zoppo guarito")
cambia(E["mimi"], "r", "Esdra legge la Legge", scena="Esdra sale su un podio di legno, apre il rotolo e benedice Geova; tutto il popolo alza le mani.")
for n, G in (("b9c.json", C), ("b9d.json", D), ("b9e.json", E)):
    scrivi(n, G)


# ---------- Bibbia: unione ----------
def voce(x, *campi):
    return ", ".join("%s: %s" % (k, j(x[k])) for k in campi if k in x)


def indizi(x):
    assert len(x["indizi"]) == 5, x["nome"]
    return "{ serata: \"R\", %s, indizi: [\n      %s\n    ]}" % (voce(x, "livello", "nome", "genere"), ",\n      ".join("{ t: %s, rif: %s }" % (j(t), j(x["rif"])) for t in x["indizi"]))


def serie(righe, testa=""):
    return "{ serata: \"R\", %s: [\n      %s\n    ]}" % (testa, ",\n      ".join(righe))


R = '{ serata: "R", %s }'
for s in C["scala"]:
    assert len(s["domande"]) == 6
for x in B["ruota"] + B["lampo"] + B["tuttoONiente"]:
    assert len(set(x["opz"])) == 4, x
righe = {
    "chiSono": [indizi(x) for x in A["chiSono"]],
    "doveSiamo": [indizi(x) for x in A["doveSiamo"]],
    "ruota": [R % voce(x, "tipo", "livello", "domanda", "risposta", "opz", "rif") for x in B["ruota"]],
    "lampo": [R % voce(x, "livello", "d", "r", "opz", "rif") for x in B["lampo"]],
    "tuttoONiente": [R % voce(dict(x, livello="difficile"), "livello", "d", "r", "opz", "rif") for x in B["tuttoONiente"]],
    "scala": [serie(["{ d: %s, opzioni: %s, giusta: 0, rif: %s }" % (j(q["d"]), j([q["giusta"]] + q["altre"]), j(q["rif"])) for q in s["domande"]], "domande") for s in C["scala"]],
    "contrario": [serie(["{ %s }" % voce(q, "d", "giusta", "sbagliata", "rif", "livello") for q in s["domande"]], "domande") for s in C["contrario"]],
    "versetti": [R % voce(x, "livello", "testo", "r", "altre", "rif") for x in D["versetti"]],
    "nonDirla": [R % voce(x, "livello", "d", "vera", "salve", "rif") for x in D["nonDirla"]],
    "finale": [serie(["{ %s }" % voce(q, "giusta", "altra", "spiegazione", "rif") for q in x["coppie"]], "parola: %s, coppie" % j(x["parola"])) for x in D["finale"]],
    "dueParole": [R % voce(x, "livello", "f", "rif") for x in E["dueParole"]],
    "mimi": [R % voce(x, "livello", "r", "chi", "scena", "rif") for x in E["mimi"]],
}
t = io.open(F, encoding="utf-8", newline="").read(); nl = "\r\n" if "\r\n" in t else "\n"; t = t.replace("\r\n", "\n")
if j(D["versetti"][0]["testo"]) in t:
    raise SystemExit("Bibbia: già unite, domande.js non cambia")
for k, r in righe.items():
    i = re.search(r"\n  %s: \[" % k, t).end(); fine = t.index("\n  ]", i)
    corpo = t[:fine].rstrip(); corpo = corpo[:-1] if corpo.endswith(",") else corpo
    t = corpo + ",\n    " + ",\n    ".join(r) + t[fine:]
io.open(F, "w", encoding="utf-8", newline="").write(t.replace("\n", nl))
print("Bibbia", {k: len(v) for k, v in righe.items()})
