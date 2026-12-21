#!/usr/bin/env python3
"""BIBLE BUZZ - server per la rete Wi-Fi di casa/sala.

Avvio:   python server.py          (porta 8000)
         python server.py 8080     (altra porta)

Serve le pagine del gioco e collega tra loro:
  - il conduttore (index.html, su tablet o PC)
  - la TV         (index.html?tv=1)
  - i telefoni dei capisquadra (buzzer.html, oppure l'indirizzo breve /b)

Usa solo la libreria standard di Python: non serve installare nulla.
"""
import json
import os
import queue
import socket
import sys
import threading
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

CARTELLA = os.path.dirname(os.path.abspath(__file__))
PORTA = int(sys.argv[1]) if len(sys.argv) > 1 else 8000

SQUADRE = ("A", "B", "C", "D")  # fino a 4 squadre
blocco = threading.Lock()
clienti = []  # (ruolo, squadra, coda)
mem = {
    "stato": None,  # stato completo del gioco (inviato dal conduttore) -> TV
    "pub": None,  # vista pubblica per i telefoni (niente risposte)
    "buzz": {"id": 0, "aperto": False, "escluse": [], "primo": None, "t": 0},
}

# quali eventi riceve ciascun ruolo
RICEVE = {
    "cond": {"buzz", "cmd"},
    "tv": {"stato", "buzz"},
    "cap": {"pub", "buzz"},
}


def ora_ms():
    return int(time.time() * 1000)


def invia(tipo, dati):
    msg = "event: %s\ndata: %s\n\n" % (tipo, json.dumps(dati, ensure_ascii=False))
    with blocco:
        for ruolo, _sq, coda in list(clienti):
            if tipo in RICEVE.get(ruolo, ()):
                coda.put(msg)


def indirizzi_lan():
    ips = set()
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("10.255.255.255", 1))
        ips.add(s.getsockname()[0])
        s.close()
    except OSError:
        pass
    try:
        for info in socket.getaddrinfo(socket.gethostname(), None, socket.AF_INET):
            ips.add(info[4][0])
    except OSError:
        pass
    def priorita(ip):
        # prima le reti di casa (192.168), poi 10.x, poi 172.x (spesso VPN); in fondo le 169.254 (senza rete)
        if ip.startswith("192.168."): return 0
        if ip.startswith("10."): return 1
        if ip.startswith("172."): return 2
        if ip.startswith("169.254."): return 4
        return 3
    return sorted((ip for ip in ips if not ip.startswith("127.")), key=lambda ip: (priorita(ip), ip))


class Gestore(SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=CARTELLA, **k)

    def log_message(self, fmt, *args):
        pass  # niente log di ogni richiesta

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def json(self, dati, codice=200):
        corpo = json.dumps(dati, ensure_ascii=False).encode("utf-8")
        self.send_response(codice)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(corpo)))
        self.end_headers()
        self.wfile.write(corpo)

    def locale(self):
        """True se la richiesta arriva dallo stesso PC del server (lo schermo del gioco)."""
        return self.client_address[0] in ("127.0.0.1", "::1", "::ffff:127.0.0.1")

    def leggi(self):
        n = int(self.headers.get("Content-Length") or 0)
        try:
            return json.loads(self.rfile.read(n) or b"{}")
        except ValueError:
            return {}

    # ---------------- GET ----------------
    def do_GET(self):
        percorso = self.path.split("?")[0]
        if percorso in ("/b", "/b/", "/buzz", "/buzzer"):
            self.send_response(302)
            self.send_header("Location", "/buzzer.html")
            self.end_headers()
            return
        if percorso in ("/p", "/p/"):  # Quiz per tutti: il telefono di ogni giocatore
            self.send_response(302)
            self.send_header("Location", "/giocatore.html")
            self.end_headers()
            return
        if percorso in ("/r", "/r/"):
            self.send_response(302)
            self.send_header("Location", "/index.html?sugg=1")
            self.end_headers()
            return
        if percorso == "/tv":
            self.send_response(302)
            self.send_header("Location", "/index.html?tv=1")
            self.end_headers()
            return
        if percorso == "/api/ora":
            return self.json({"t": ora_ms()})
        if percorso == "/api/info":
            with blocco:
                cap = {q: 0 for q in SQUADRE}
                for r, sq, _c in clienti:
                    if r == "cap" and sq in cap:
                        cap[sq] += 1
            return self.json({"ip": indirizzi_lan(), "porta": PORTA, "cap": cap})
        if percorso == "/api/eventi":
            return self.eventi()
        return super().do_GET()

    def eventi(self):
        q = self.path.split("?", 1)[1] if "?" in self.path else ""
        ruolo, sq, pid = "cap", "", ""
        for parte in q.split("&"):
            if parte.startswith("ruolo="):
                ruolo = parte[6:]
            if parte.startswith("sq="):
                sq = parte[3:]
            if parte.startswith("id="):
                pid = parte[3:]
        if ruolo == "cond" and not self.locale():
            # lo schermo del gioco è solo quello del PC dove gira il server (un telefono non può farlo)
            self.send_response(403)
            self.end_headers()
            return
        # per il conduttore "sq" contiene l'id della pagina: ci può essere un solo schermo del gioco
        voce = (ruolo, pid if ruolo == "cond" else sq, queue.Queue())
        coda = voce[2]
        self.send_response(200)
        self.send_header("Content-Type", "text/event-stream; charset=utf-8")
        self.send_header("Connection", "keep-alive")
        self.end_headers()
        with blocco:
            if ruolo == "cond":
                # l'ultimo schermo del gioco aperto vince: gli altri (schede vecchie, altri dispositivi) si scollegano
                for r, altro, c in list(clienti):
                    if r == "cond" and altro != pid:
                        c.put("event: sostituito\ndata: {}\n\n")
            clienti.append(voce)
            iniziali = [("buzz", mem["buzz"])]
            if ruolo == "tv" and mem["stato"] is not None:
                iniziali.append(("stato", mem["stato"]))
            if ruolo == "cap" and mem["pub"] is not None:
                iniziali.append(("pub", mem["pub"]))
        try:
            self.wfile.write(b"retry: 1500\n\n")
            for tipo, dati in iniziali:
                coda.put("event: %s\ndata: %s\n\n" % (tipo, json.dumps(dati, ensure_ascii=False)))
            while True:
                try:
                    msg = coda.get(timeout=15)
                except queue.Empty:
                    msg = "event: ping\ndata: {}\n\n"  # i telefoni capiscono così di essere ancora collegati
                self.wfile.write(msg.encode("utf-8"))
                self.wfile.flush()
        except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError, OSError):
            pass
        finally:
            with blocco:
                if voce in clienti:
                    clienti.remove(voce)

    # ---------------- POST ----------------
    def do_POST(self):
        percorso = self.path.split("?")[0]
        d = self.leggi()
        if percorso in ("/api/stato", "/api/buzz") and not self.locale():
            return self.json({"errore": "solo dal PC del gioco"}, 403)
        if percorso == "/api/stato":  # dal conduttore
            with blocco:
                if "stato" in d:
                    mem["stato"] = d["stato"]
                if "pub" in d:
                    mem["pub"] = d["pub"]
            if "stato" in d:
                invia("stato", d["stato"])
            if "pub" in d:
                invia("pub", d["pub"])
            return self.json({"ok": True})

        if percorso == "/api/buzz":  # il conduttore apre/chiude la prenotazione
            with blocco:
                b = mem["buzz"]
                b["id"] = d.get("id", b["id"])
                b["aperto"] = bool(d.get("aperto"))
                b["escluse"] = list(d.get("escluse") or [])
                b["primo"] = d.get("primo")
                b["t"] = ora_ms()
                copia = dict(b)
            invia("buzz", copia)
            return self.json(copia)

        if percorso == "/api/premi":  # un caposquadra preme il pulsante
            sq = d.get("sq")
            vinto = False
            with blocco:
                b = mem["buzz"]
                if b["aperto"] and sq in SQUADRE and sq not in b["escluse"] and d.get("id") == b["id"]:
                    b["aperto"] = False
                    b["primo"] = sq
                    b["t"] = ora_ms()
                    vinto = True
                copia = dict(b)
            if vinto:
                invia("buzz", copia)
            return self.json({"vinto": vinto, "buzz": copia})

        if percorso == "/api/cmd":  # GIRA, risposta segreta, puntata, scelta finale, telecomando del presentatore
            if (d.get("sq") in SQUADRE or (d.get("tipo") == "az" and isinstance(d.get("a"), str))
                    or (d.get("tipo") in ("qtEntra", "qtRisp") and isinstance(d.get("pid"), str))):
                d["t"] = ora_ms()
                invia("cmd", d)
                return self.json({"ok": True})
            return self.json({"ok": False}, 400)

        self.json({"errore": "sconosciuto"}, 404)


class ServerUnico(ThreadingHTTPServer):
    """Su Windows tiene la porta in esclusiva: un secondo BIBLE BUZZ non può aprirla."""

    def server_bind(self):
        if hasattr(socket, "SO_EXCLUSIVEADDRUSE"):
            self.socket.setsockopt(socket.SOL_SOCKET, socket.SO_EXCLUSIVEADDRUSE, 1)
        super().server_bind()


def main():
    ThreadingHTTPServer.daemon_threads = True
    # Su Windows "reuse" permetterebbe a più server di aprire la stessa porta insieme:
    # i telefoni finirebbero su server diversi e i comandi si perderebbero.
    ThreadingHTTPServer.allow_reuse_address = os.name != "nt"
    try:
        srv = ServerUnico(("0.0.0.0", PORTA), Gestore)
    except OSError:
        print("\n  La porta %d è già occupata: forse BIBLE BUZZ è già acceso." % PORTA)
        print("  Chiudi l'altra finestra oppure avvia con un'altra porta:  python server.py 8080\n")
        input("  Premi Invio per chiudere...")
        return
    ips = indirizzi_lan()
    riga = "=" * 62
    print(riga)
    print("  BIBLE BUZZ è acceso. NON chiudere questa finestra.")
    print(riga)
    print("  Su questo PC (schermo del gioco)")
    print("    Gioco:  http://localhost:%d/" % PORTA)
    print("    TV:     http://localhost:%d/tv" % PORTA)
    if ips:
        print("\n  Sui telefoni (stessa rete Wi-Fi)")
        for ip in ips:
            print("    Telefono del PRESENTATORE: http://%s:%d/r" % (ip, PORTA))
            print("    Telefoni dei CAPISQUADRA:  http://%s:%d/b" % (ip, PORTA))
            print("    TV o altro schermo:        http://%s:%d/tv" % (ip, PORTA))
            print("    Quiz per tutti (giocatori): http://%s:%d/p" % (ip, PORTA))
    else:
        print("\n  Attenzione: non trovo la rete Wi-Fi. I telefoni non potranno collegarsi.")
    print("\n  Se Windows chiede il permesso del firewall, consenti l'accesso")
    print("  alle reti PRIVATE. Per spegnere: chiudi questa finestra (o Ctrl+C).")
    print(riga)
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
