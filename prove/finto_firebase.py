#!/usr/bin/env python3
"""Finto Firebase per provare la VERSIONE ONLINE sul PC, senza account e senza internet.

    python\\python.exe prove\\finto_firebase.py 8768
    poi apri http://localhost:8768/

Fa due cose:
  - serve le pagine del gioco come farebbe GitHub Pages (senza /api/...: quindi il gioco
    sceglie il modo online), con js/firebase-config.js che punta a questo stesso server;
  - imita il REST di Firebase Realtime Database: GET/PUT/POST/PATCH/DELETE su "*.json",
    x-http-method-override, {".sv": "timestamp"}, chiavi di POST in ordine di tempo,
    e lo streaming (EventSource) con eventi put/patch/keep-alive.
Le regole di sicurezza NON sono imitate. Solo per prove: i dati restano in memoria.
"""
import json
import os
import queue
import sys
import threading
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlsplit

CARTELLA = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORTA = int(sys.argv[1]) if len(sys.argv) > 1 else 8768
blocco = threading.Lock()
albero = {}
ascolti = []  # (percorso come lista, coda)
contatore = [0]


def ora_ms():
    return int(time.time() * 1000)


def risolvi(v):
    if isinstance(v, dict):
        if v == {".sv": "timestamp"}:
            return ora_ms()
        return {k: risolvi(x) for k, x in v.items()}
    if isinstance(v, list):
        return [risolvi(x) for x in v]
    return v


def prendi(parti):
    n = albero
    for p in parti:
        if not isinstance(n, dict) or p not in n:
            return None
        n = n[p]
    return n


def metti(parti, v):
    global albero
    if not parti:
        albero = v if isinstance(v, dict) else {}
        return
    n = albero
    catena = []
    for p in parti[:-1]:
        if not isinstance(n.get(p), dict):
            n[p] = {}
        catena.append((n, p))
        n = n[p]
    if v is None or v == {}:
        n.pop(parti[-1], None)
    else:
        n[parti[-1]] = v
    for genitore, p in reversed(catena):  # niente nodi vuoti, come Firebase
        if genitore.get(p) == {}:
            genitore.pop(p)


def avvisa(parti):
    for ascolto, coda in list(ascolti):
        if parti[: len(ascolto)] == ascolto:
            rel = parti[len(ascolto):]
            coda.put(("put", {"path": "/" + "/".join(rel), "data": prendi(parti)}))
        elif ascolto[: len(parti)] == parti:
            coda.put(("put", {"path": "/", "data": prendi(ascolto)}))


class Gestore(SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=CARTELLA, **k)

    def log_message(self, fmt, *args):
        pass

    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def risposta(self, dati, codice=200):
        corpo = json.dumps(dati).encode("utf-8")
        self.send_response(codice)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(corpo)))
        self.end_headers()
        self.wfile.write(corpo)

    def parti(self):
        u = urlsplit(self.path)
        p = u.path[: -len(".json")] if u.path.endswith(".json") else u.path
        return [x for x in p.split("/") if x], parse_qs(u.query)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Methods", "GET,PUT,POST,PATCH,DELETE")
        self.send_header("Access-Control-Allow-Headers", "*")
        self.end_headers()

    def do_GET(self):
        u = urlsplit(self.path)
        if u.path == "/js/firebase-config.js":
            corpo = ('window.BB_FIREBASE = "http://localhost:%d";\n' % PORTA).encode()
            self.send_response(200)
            self.send_header("Content-Type", "text/javascript")
            self.send_header("Content-Length", str(len(corpo)))
            self.end_headers()
            self.wfile.write(corpo)
            return
        if u.path.startswith("/api/"):
            self.send_response(404)
            self.end_headers()
            return
        if not u.path.endswith(".json"):
            return super().do_GET()
        parti, _q = self.parti()
        if "text/event-stream" in (self.headers.get("Accept") or ""):
            return self.flusso(parti)
        with blocco:
            v = prendi(parti)
        self.risposta(v)

    def flusso(self, parti):
        coda = queue.Queue()
        self.send_response(200)
        self.send_header("Content-Type", "text/event-stream")
        self.end_headers()
        with blocco:
            ascolti.append((parti, coda))
            coda.put(("put", {"path": "/", "data": prendi(parti)}))
        try:
            while True:
                try:
                    tipo, dati = coda.get(timeout=10)
                except queue.Empty:
                    tipo, dati = "keep-alive", None
                self.wfile.write(("event: %s\ndata: %s\n\n" % (tipo, json.dumps(dati))).encode("utf-8"))
                self.wfile.flush()
        except OSError:
            pass
        finally:
            with blocco:
                ascolti[:] = [a for a in ascolti if a[1] is not coda]

    def scrittura(self, metodo):
        parti, q = self.parti()
        metodo = (q.get("x-http-method-override") or [self.headers.get("X-HTTP-Method-Override") or metodo])[0].upper()
        n = int(self.headers.get("Content-Length") or 0)
        corpo = self.rfile.read(n) if n else b""
        try:
            v = risolvi(json.loads(corpo)) if corpo else None
        except ValueError:
            return self.risposta({"error": "Invalid data; couldn't parse JSON object."}, 400)
        with blocco:
            if metodo == "PUT":
                metti(parti, v)
                avvisa(parti)
                return self.risposta(v)
            if metodo == "DELETE":
                metti(parti, None)
                avvisa(parti)
                return self.risposta(None)
            if metodo == "PATCH":
                for k, x in (v or {}).items():
                    metti(parti + k.split("/"), x)
                    avvisa(parti + k.split("/"))
                return self.risposta(v)
            if metodo == "POST":
                contatore[0] += 1
                chiave = "-%013d%05d" % (ora_ms(), contatore[0])
                metti(parti + [chiave], v)
                avvisa(parti + [chiave])
                return self.risposta({"name": chiave})
        self.risposta({"error": "metodo"}, 405)

    def do_POST(self):
        self.scrittura("POST")

    def do_PUT(self):
        self.scrittura("PUT")

    def do_PATCH(self):
        self.scrittura("PATCH")

    def do_DELETE(self):
        self.scrittura("DELETE")


if __name__ == "__main__":
    ThreadingHTTPServer.daemon_threads = True
    srv = ThreadingHTTPServer(("127.0.0.1", PORTA), Gestore)
    print("Finto Firebase + pagine del gioco: http://localhost:%d/" % PORTA)
    srv.serve_forever()
