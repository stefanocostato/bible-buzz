# -*- coding: utf-8 -*-
"""Controlla il formato di un file di domande nuove (vedi ISTRUZIONI.md).
Uso: python\\python.exe -I dati\\bozze\\nuove\\controlla.py file.json [altri.json]"""
import io, json, os, re, sys

QUI = os.path.dirname(os.path.abspath(__file__))
sys.stdout.reconfigure(encoding="utf-8")
LIV = ("facile", "media", "difficile")
VIETATE = re.compile(r"natale|halloween|pasqua|befana|compleann|carneval|oroscop|zodiac|fantasm|streg|magi[ac]|evoluzion|superstizi", re.I)
CAMPI = {
    "chiSono": ["livello", "nome", "indizi", "rif"], "doveSiamo": ["livello", "nome", "indizi", "rif"],
    "ruota": ["livello", "tipo", "domanda", "risposta", "rif"], "scala": ["domande"], "contrario": ["domande"],
    "versetti": ["livello", "testo", "r", "altre", "rif"], "chiLhaDetto": ["livello", "frase", "chi", "altri", "rif"],
    "veroFalso": ["livello", "a", "v", "perche", "rif"], "ordine": ["livello", "tema", "e", "date", "rif"],
    "lampo": ["livello", "d", "r", "rif"], "tuttoONiente": ["d", "r", "rif"], "finale": ["parola", "coppie"],
    "intruso": ["livello", "testo", "intruso", "altre", "perche", "rif"], "legame": ["livello", "nome", "indizi", "perche", "rif"],
    "errore": ["livello", "testo", "sbagliata", "giusta", "altre", "rif"], "nonDirla": ["livello", "d", "vera", "salve", "rif"],
}
SOTTO = {"scala": ["d", "giusta", "altre", "rif"], "contrario": ["livello", "d", "giusta", "sbagliata", "rif"], "finale": ["giusta", "altra", "spiegazione", "rif"]}
QUANTE = {"chiSono": ("indizi", 5), "doveSiamo": ("indizi", 5), "legame": ("indizi", 4), "scala": ("domande", 6), "contrario": ("domande", 12),
          "finale": ("coppie", 5), "versetti": ("altre", 3), "chiLhaDetto": ("altri", 3), "intruso": ("altre", 3), "ordine": ("e", 4)}


def norm(s):
    return re.sub(r"[^a-zàèéìòù0-9]+", " ", str(s).lower()).strip()


def controlla(f, visti):
    err = []
    G = json.load(io.open(f, encoding="utf-8"))
    for sez, lista in G.items():
        if sez not in CAMPI:
            err.append("sezione sconosciuta: " + sez); continue
        liv = {}
        for i, x in enumerate(lista):
            k = "%s.%d" % (sez, i)

            def campi(v, nomi, dove):
                for n in nomi:
                    if n not in v or v[n] is None or v[n] == "" or v[n] == []:
                        err.append("%s: manca %s" % (dove, n))
                if "livello" in nomi and v.get("livello") not in LIV:
                    err.append("%s: livello sbagliato" % dove)
            campi(x, CAMPI[sez], k)
            liv[x.get("livello")] = liv.get(x.get("livello"), 0) + 1
            if sez in QUANTE and len(x.get(QUANTE[sez][0], [])) != QUANTE[sez][1]:
                err.append("%s: %s devono essere %d" % (k, QUANTE[sez][0], QUANTE[sez][1]))
            sub = x.get("domande") or x.get("coppie") or []
            for j, y in enumerate(sub):
                if sez in SOTTO:
                    campi(y, SOTTO[sez], "%s.%d" % (k, j))
            # opzioni tutte diverse
            for y in [x] + sub:
                g = y.get("r") if sez == "versetti" else y.get("chi") if sez == "chiLhaDetto" else y.get("intruso") if sez == "intruso" else y.get("giusta")
                al = list(y.get("altre") or y.get("altri") or []) + [y[n] for n in ("altra", "sbagliata") if n in y]
                if g is not None and al and len({norm(z) for z in al + [g]}) != len(al) + 1:
                    err.append("%s: due opzioni uguali" % k)
            # la risposta non deve stare negli indizi
            if "indizi" in x:
                n = norm(x.get("nome"))
                for t in x["indizi"]:
                    if n and re.search(r"\b" + re.escape(n) + r"\b", norm(t)):
                        err.append("%s: l'indizio contiene la risposta (%s)" % (k, x["nome"]))
            # doppioni
            chiavi = [y.get("d") for y in sub] if sez in ("scala", "contrario") else [x.get("nome") or x.get("domanda") or x.get("testo") if sez != "intruso" else x.get("intruso", "") + " " + " ".join(sorted(x.get("altre", [])))] if sez not in ("lampo", "tuttoONiente", "chiLhaDetto", "veroFalso", "ordine", "finale") else [x.get("d") or x.get("frase") or x.get("a") or x.get("tema") or x.get("parola")]
            for c in chiavi:
                n = norm(c)
                if n in visti:
                    err.append("%s: doppione di %s: %s" % (k, visti[n], c))
                visti[n] = os.path.basename(f) + ":" + k
            m = VIETATE.search(json.dumps(x, ensure_ascii=False))
            if m:
                err.append("%s: argomento da evitare? «%s»" % (k, m.group(0)))
        print(os.path.basename(f), sez, len(lista), liv if None not in liv else "")
    return err


if __name__ == "__main__":
    visti = {}
    vecchio = io.open(os.path.join(QUI, "..", "..", "domande-cultura.js"), encoding="utf-8").read()
    for m in re.finditer(r'"(?:domanda|d|testo|frase|a|tema|parola|nome)": "((?:[^"\\]|\\.)*)"', vecchio):
        visti[norm(m.group(1))] = "archivio"
    tot = []
    for a in sys.argv[1:]:
        p = a if os.path.exists(a) else os.path.join(QUI, a)
        tot += controlla(p, visti)
    print("\n".join(tot) if tot else "TUTTO A POSTO")
