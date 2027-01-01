# -*- coding: utf-8 -*-
"""Blocco 1 del raddoppio (gennaio 2027): correzioni di Claude ai file b8*/n8* e unione.
Bibbia: aggiunge b8a, b8b e b8c in coda alle sezioni di dati/domande.js (si ferma se ci sono già).
Cultura: sistema n8a/n8b/n8c, che poi cultura.py unisce da solo. Uso: python\\python.exe -I dati\\bozze\\nuove\\unisci_blocco1.py"""
import io, json, os, re, sys
QUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, QUI)
from due_giochi import errore
F = os.path.join(QUI, "..", "..", "domande.js")
COD = {"facile": "f", "media": "m", "difficile": "d"}
leggi = lambda n: json.load(io.open(os.path.join(QUI, n), encoding="utf-8"))
j = lambda o: json.dumps(o, ensure_ascii=False)


def err(x):
    return x if x["giusta"] not in re.findall(r"[0-9A-Za-zÀ-ÿ]+", x["testo"]) else errore(COD[x["livello"]], x["testo"], x["giusta"], x["sbagliata"], " ".join(x["altre"]), x["rif"])


def cambia(x, **k):
    x.update(k)


# ---------- cultura ----------
a, b = leggi("n8a.json"), leggi("n8b.json")
a["errore"] = [err(x) for x in a["errore"]]
b["veroFalso"] = [x for x in b["veroFalso"] if "La vita è bella" not in x["a"]]
for x in b["veroFalso"]:
    if x["a"].startswith("Le prime carote"):
        cambia(x, a="Le prime carote coltivate erano viola o gialle, non arancioni.")
for n, G in (("n8a.json", a), ("n8b.json", b)):
    io.open(os.path.join(QUI, n), "w", encoding="utf-8", newline="\n").write(json.dumps(G, ensure_ascii=False, indent=1) + "\n")
print("cultura", {k: len(v) for G in (a, b, leggi("n8c.json")) for k, v in G.items()})

# ---------- Bibbia ----------
A, B, C = leggi("b8a.json"), leggi("b8b.json"), leggi("b8c.json")
for x in A["errore"]:
    if x["giusta"] == "pungolo":
        cambia(x, sbagliata="giogo")
A["errore"] = [err(x) for x in A["errore"]]
VIA = ["si era nascosto in mezzo ai bagagli", "statua di Dàgon", "si finse pazzo", "la spada e lo scudo", "nascosto per tre anni", "comprò un campo a Betlemme"]
B["veroFalso"] = [x for x in B["veroFalso"] if not any(v in x["a"] for v in VIA)]
assert len(B["veroFalso"]) == 54
TEMI = {"Gedeone si prepara alla battaglia": "La storia di Gedeone", "Il giovane Abraamo in Cànaan": "Abraamo in Cànaan"}
for x in B["ordine"]:
    x["tema"] = TEMI.get(x["tema"], x["tema"])
AIUTI = {"Il fariseo": "Nella parabola dell’uomo ferito lungo la strada: chi non c’entra?", "Datteri": "Frutti portati dalle spie da Cànaan: quale non c’entra?", "Non mangiare carne": "Regole dei nazirei: quale non c’entra?",
         "Le api": "Creature piccole ma sagge di Proverbi 30: quale non c’entra?", "La Porta dei Leoni": "Porte di Gerusalemme riparate con Neemia: quale non c’entra?", "Le olive": "Cibi d’Egitto rimpianti nel deserto: quale non c’entra?",
         "Lo scudo": "Regali di Gionatan a Davide: quale non c’entra?", "Una corona": "Doni del faraone a Giuseppe: quale non c’entra?", "I cembali": "Strumenti suonati davanti alla statua d’oro di Nabucodònosor: quale non c’entra?",
         "Il toro": "Bestie viste in visione da Daniele: quale non c’entra?"}
fatti = 0
for x in C["intruso"]:
    if x["intruso"] in AIUTI:
        x["testo"] = AIUTI[x["intruso"]]; fatti += 1
    x["altre"] = ["Amos" if z == "Àmos" else z for z in x["altre"]]
assert fatti == len(AIUTI), fatti

righe = {
    "chiLhaDetto": ['{ serata: "R", livello: %s, chi: %s, altri: %s, frase: %s, rif: %s }' % tuple(j(x[k]) for k in ("livello", "chi", "altri", "frase", "rif")) for x in A["chiLhaDetto"]],
    "errore": ['{ serata: "R", livello: %s, testo: %s,\n      sbagliata: %s, giusta: %s, altre: %s, rif: %s }' % tuple(j(x[k]) for k in ("livello", "testo", "sbagliata", "giusta", "altre", "rif")) for x in A["errore"]],
    "veroFalso": ['{ serata: "R", livello: %s, a: %s, v: %s,\n      perche: %s, rif: %s }' % tuple(j(x[k]) for k in ("livello", "a", "v", "perche", "rif")) for x in B["veroFalso"]],
    "ordine": ['{ serata: "R", livello: %s, tema: %s,\n      e: [%s] }' % (j(x["livello"]), j(x["tema"]), ", ".join("{ t: %s, rif: %s }" % (j(t), j(r)) for t, r in zip(x["e"], x["rif"]))) for x in B["ordine"]],
    "intruso": ['{ serata: "R", livello: %s, testo: %s, intruso: %s, altre: %s,\n      perche: %s, rif: %s }' % tuple(j(x[k]) for k in ("livello", "testo", "intruso", "altre", "perche", "rif")) for x in C["intruso"]],
    "legame": ['{ serata: "R", livello: %s, nome: %s, perche: %s,\n      indizi: [%s] }' % (j(x["livello"]), j(x["nome"]), j(x["perche"]), ", ".join("{ t: %s, rif: %s }" % (j(i), j(x["rif"])) for i in x["indizi"])) for x in C["legame"]],
}
assert all(len(x["rif"]) == 4 == len(x["e"]) for x in B["ordine"])
t = io.open(F, encoding="utf-8", newline="").read(); nl = "\r\n" if "\r\n" in t else "\n"; t = t.replace("\r\n", "\n")
if A["chiLhaDetto"][0]["frase"] in t:
    raise SystemExit("Bibbia: già unite, domande.js non cambia")
for k, r in righe.items():
    i = re.search(r"\n  %s: \[" % k, t).end(); fine = t.index("\n  ]", i)
    corpo = t[:fine].rstrip(); corpo = corpo[:-1] if corpo.endswith(",") else corpo
    t = corpo + ",\n    " + ",\n    ".join(r) + t[fine:]
io.open(F, "w", encoding="utf-8", newline="").write(t.replace("\n", nl))
print("Bibbia", {k: len(v) for k, v in righe.items()})
