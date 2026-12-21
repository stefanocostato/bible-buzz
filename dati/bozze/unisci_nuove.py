# Unisce le bozze delle 3 manche nuove (Vero o Falso, Metti in ordine, Dove siamo?) in dati/domande.js.
# Uso (dalla cartella del progetto):  python\python.exe -I dati\bozze\unisci_nuove.py
# Si può lanciare una volta sola: se la sezione esiste già nell'archivio, la salta.
import os, re, sys
QUI = os.path.dirname(os.path.abspath(__file__))
ARCH = os.path.join(QUI, "..", "domande.js")
BOZZE = [("verofalso.js", "BOZZA_VF", "veroFalso"), ("ordine.js", "BOZZA_ORDINE", "ordine"), ("dove.js", "BOZZA_DOVE", "doveSiamo")]

t = open(ARCH, encoding="utf-8").read()
fine = t.rstrip().rfind("};")
if fine < 0: sys.exit("Non trovo la fine dell'archivio")
aggiunte = ""
for file, var, sez in BOZZE:
    p = os.path.join(QUI, file)
    if re.search(r"^\s*" + sez + r"\s*:\s*\[", t, re.M):
        print("già presente:", sez); continue
    if not os.path.exists(p):
        print("manca la bozza:", file); continue
    b = open(p, encoding="utf-8").read()
    m = re.search(r"window\." + var + r"\s*=\s*\[(.*)\]\s*;?\s*$", b, re.S)
    if not m: print("formato non riconosciuto:", file); continue
    corpo = m.group(1).rstrip().rstrip(",")
    aggiunte += ",\n  " + sez + ": [" + corpo + "\n  ]"
    print("aggiunta:", sez)
if aggiunte:
    testa = t[:fine].rstrip()
    t = testa + aggiunte + "\n" + t[fine:]
    open(ARCH, "w", encoding="utf-8", newline="").write(t)
