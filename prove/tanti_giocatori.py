"""PROVA DI CARICO del Quiz per tutti: tanti giocatori finti sul server Wi-Fi di QUESTO computer.

Uso:  python\\python.exe -I prove\\tanti_giocatori.py NUMERO [PORTA] [SECONDI]
  - lo schermo del gioco deve essere aperto sul "Quiz per tutti" (sala d'attesa); i giocatori entrano da soli
  - SECONDI: ognuno risponde a caso entro questo tempo (0.2 = tutti insieme, il caso peggiore)
Finisce alla classifica finale e stampa i tempi. Non dice nulla sul router né su Firebase.
"""
import http.client
import json
import random
import sys
import threading
import time

N = int(sys.argv[1]) if len(sys.argv) > 1 else 30
PORTA = int(sys.argv[2]) if len(sys.argv) > 2 else 8767
MAX = float(sys.argv[3]) if len(sys.argv) > 3 else 3.0
SCADENZA = time.time() + 240
giro = "".join(random.choice("abcdefghij") for _ in range(6))
blocco = threading.Lock()
arrivi, conferme, errori, posti = {}, [], [], []
lente, perse, finiti, entrati, peso, finali = [], {}, [], [], [0], {}


def post(d):
    t = time.time()
    try:
        c = http.client.HTTPConnection("127.0.0.1", PORTA, timeout=10)
        c.request("POST", "/api/cmd", json.dumps(d).encode(), {"Content-Type": "application/json"})
        c.getresponse().read()
        c.close()
        with blocco:
            posti.append(time.time() - t)
    except OSError as e:
        with blocco:
            errori.append("invio: %r" % e)


class Giocatore(threading.Thread):
    def __init__(self, i):
        super().__init__(daemon=True)
        self.pid, self.nome, self.id, self.inviata, self.conf = "f%s%d" % (giro, i), "Finto %d" % i, None, 0, True
        self.nato, self.dentro = 0, False

    def rispondi(self, id_, v):
        self.inviata = time.time()
        post({"tipo": "qtRisp", "pid": self.pid, "id": id_, "valore": v})

    def run(self):
        while time.time() < SCADENZA:
            try:
                self.ascolta()
                return
            except (OSError, http.client.HTTPException) as e:
                with blocco:
                    errori.append("ascolto: %r" % e)
                time.sleep(1.5)

    def ascolta(self):
        c = http.client.HTTPConnection("127.0.0.1", PORTA, timeout=40)
        c.request("GET", "/api/eventi?ruolo=cap")
        r = c.getresponse()
        if not self.nato:
            self.nato = time.time()
            post({"tipo": "qtEntra", "pid": self.pid, "nome": self.nome})
        evento = ""
        while time.time() < SCADENZA:
            riga = r.readline()
            if not riga:
                raise OSError("collegamento chiuso")
            if riga.startswith(b"event:"):
                evento = riga[6:].strip().decode()
            elif riga.startswith(b"data:") and evento == "pub":
                peso[0] = max(peso[0], len(riga))
                if self.pub(json.loads(riga[5:]).get("qt"), time.time()):
                    return

    def pub(self, q, ora):
        me = q and q["g"].get(self.pid)
        if not me:
            return False
        if not self.dentro:
            self.dentro = True
            with blocco:
                entrati.append(ora - self.nato)
        if q["fase"] == "domanda" and q["id"] != self.id:
            self.id, self.conf, self.inviata = q["id"], False, 0
            with blocco:
                arrivi.setdefault(self.id, []).append(ora)
            v = random.choice(q["opzioni"])
            if q["tipo"] == "ordine":
                v = " ".join(random.sample("ABCD", 4))
            threading.Timer(random.random() * MAX, self.rispondi, (self.id, v)).start()
        if q.get("id") == self.id and me[2] and not self.conf:
            self.conf = True
            with blocco:
                conferme.append(ora - self.inviata)
                if ora - self.inviata > .8:
                    lente.append((self.pid, self.id, round(self.inviata * 1000), round(ora * 1000), q["fase"]))
        if q["fase"] == "rivelata" and not self.conf:
            self.conf = True
            with blocco:
                perse[q["id"]] = perse.get(q["id"], 0) + 1
        if q["fase"] == "fine":
            with blocco:
                finiti.append(1)
                finali[self.pid] = me[0]
            return True
        return False


def riga(nome, v):
    v = sorted(v)
    if v:
        print("%-46s mediana %6.0f ms   95%% %6.0f ms   massimo %6.0f ms" % (nome, v[len(v) // 2] * 1000, v[int(len(v) * .95)] * 1000, v[-1] * 1000))


tutti = [Giocatore(i + 1) for i in range(N)]
for g in tutti:
    g.start()
for g in tutti:
    g.join(max(0, SCADENZA - time.time()))
print("GIOCATORI %d, risposte entro %.1f s" % (N, MAX))
print("entrati %d, arrivati alla classifica finale %d, domande %d" % (len(entrati), len(finiti), len(arrivi)))
print("risposte confermate %d su %d, perse %d, errori di rete %d" % (len(conferme), len(arrivi) * N, sum(perse.values()), len(errori)))
print("messaggio più grande a ogni telefono: %.1f KB" % (peso[0] / 1024))
riga("entrata nel quiz", entrati)
riga("domanda: ritardo tra primo e ultimo telefono", [max(a) - min(a) for a in arrivi.values()])
riga("risposta: dal tocco alla conferma", conferme)
riga("invio al server", posti)
for e in sorted(set(errori))[:5]:
    print("  ", errori.count(e), "x", e)
print("conferme oltre 0,8 s: %d" % len(lente))
for x in lente[:6]:
    print("  ", x)
