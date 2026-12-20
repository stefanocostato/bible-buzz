import re, sys, io
S = r"C:\Users\Stefano Costato\AppData\Local\Temp\claude\s\172491862036\scratchpad" + "\\"
P = r"C:\Users\Stefano Costato\Documents\GitHub\bible-buzz\dati\domande.js"

def leggi(nome):
    return io.open(S + nome, encoding="utf-8").read()

def blocchi(testo):
    """divide un file in blocchi /* NOME ... */ -> {NOME: testo}"""
    out = {}
    parti = re.split(r"/\*\s*([A-Z]+)[^*]*\*/", testo)
    for i in range(1, len(parti), 2):
        out[parti[i]] = parti[i + 1]
    return out

def pulisci(b):
    b = b.strip().rstrip(",").strip()
    return b

nuovi = {}
nuovi["chiSono"] = pulisci(leggi("nuovi_chi.js"))
tr = blocchi(leggi("nuovi_tutto_ruota.js"))
nuovi["tuttoONiente"] = pulisci(tr["TUTTO"])
nuovi["ruota"] = pulisci(tr["RUOTA"])
sf = blocchi(leggi("nuovi_scala_filo.js"))
nuovi["scala"] = pulisci(sf["SCALA"])
nuovi["finale"] = pulisci(sf["FILO"])
# extra opzionali (file creati dopo)
import os
for nome, chiavi in [("nuovi_scala2_ruota2.js", {"SCALA": "scala", "RUOTA": "ruota"}),
                     ("nuovi_storia.js", {"RUOTA": "ruota", "LAMPO": "lampo", "TUTTO": "tuttoONiente",
                                          "CONTRARIO": "contrario", "SCALA": "scala", "FILO": "finale", "CHI": "chiSono"}),
                     ("nuovi_contrario2.js", {})]:
    if os.path.exists(S + nome) and chiavi and "--extra" in sys.argv:
        bl = blocchi(leggi(nome))
        for k, v in chiavi.items():
            if k in bl and bl[k].strip():
                nuovi[v] = nuovi.get(v, "") + ",\n" + pulisci(bl[k]) if v in nuovi else pulisci(bl[k])

t = io.open(P, encoding="utf-8", newline="").read()
crlf = "\r\n" in t
t = t.replace("\r\n", "\n")
# correzione: Dario non è nel versetto, il riferimento include dove è nominato
nuovi["ruota"] = nuovi["ruota"].replace('risposta: "Dario", rif: "Daniele 6:16"', 'risposta: "Dario", rif: "Daniele 6:6, 16"')
for sez, blocco in nuovi.items():
    m = re.search(r"\n  " + sez + r": \[", t)
    assert m, sez
    fine = t.index("\n  ]", m.end())
    prima = t[:fine].rstrip()
    t = prima + ",\n" + blocco + t[fine:]
    print(sez, "aggiunte", blocco.count("serata:"))
if crlf:
    t = t.replace("\n", "\r\n")
io.open(P, "w", encoding="utf-8", newline="").write(t)
