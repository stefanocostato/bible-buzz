# Aggiunge L'intruso e Il legame di Bible Buzz a dati/domande.js (salta se ci sono già).
import io, json, os
QUI = os.path.dirname(os.path.abspath(__file__))
F = os.path.join(QUI, "..", "..", "domande.js")
G = json.load(io.open(os.path.join(QUI, "bibbia.json"), encoding="utf-8"))
t = io.open(F, encoding="utf-8", newline="").read()
nl = "\r\n" if "\r\n" in t else "\n"
t = t.replace("\r\n", "\n")
j = lambda o: json.dumps(o, ensure_ascii=False)
if "\n  intruso: [" in t:
    raise SystemExit("già unite: non faccio nulla")
righe = [",", "", "  /* ---------- L'INTRUSO (3 cose hanno un legame, una no) ---------- */", "  intruso: ["]
righe.append(",\n".join('    { serata: "R", livello: %s, intruso: %s, altre: %s,\n      perche: %s, rif: %s }' % (
    j(x["livello"]), j(x["intruso"]), j(x["altre"]), j(x["perche"]), j(x["rif"])) for x in G["intruso"]))
righe += ["  ],", "", "  /* ---------- IL LEGAME (4 indizi, che cosa li lega?) ---------- */", "  legame: ["]
righe.append(",\n".join('    { serata: "R", livello: %s, nome: %s, perche: %s,\n      indizi: [%s] }' % (
    j(x["livello"]), j(x["nome"]), j(x["perche"]),
    ", ".join("{ t: %s, rif: %s }" % (j(i), j(x["rif"])) for i in x["indizi"])) for x in G["legame"]))
righe += ["  ]", "};", ""]
corpo = t.rstrip()
assert corpo.endswith("\n};")
t = corpo[:-3] + "\n".join(righe)
io.open(F, "w", encoding="utf-8", newline="").write(t.replace("\n", nl))
print("unite", len(G["intruso"]), len(G["legame"]))
