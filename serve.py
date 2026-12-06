#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Spuští hlavní web (složku demo) lokálně a vypíše IP adresu,
na kterou se můžou připojit ostatní."""

import http.server
import os
import re
import socket
import subprocess
import sys
import threading

try:
    import mdns  # volitelné: jméno spark.local; bez něj stačí IP adresa
except ImportError:
    mdns = None

CILENY_PORT = 8000
WEB_SLOZKA = "demo"
VSTUPNI_STRANKA = "/spark.html"  # hra nemá index.html; adresa / se přesměruje sem
MDNS_JMENO = "spark"


class Obsluha(http.server.SimpleHTTPRequestHandler):
    """Statický server; kořen „/“ otevře spark.html."""

    def do_GET(self):
        if self.path in ("/", "") or self.path.startswith("/?"):
            self.path = VSTUPNI_STRANKA + self.path[1:] if self.path.startswith("/?") else VSTUPNI_STRANKA
        super().do_GET()

    def do_HEAD(self):
        if self.path in ("/", ""):
            self.path = VSTUPNI_STRANKA
        super().do_HEAD()


def najdi_ip():
    """Hlavní LAN IP — podle toho, kudy by šel packet ven (nic se nepošle)."""
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.settimeout(2)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except OSError:
        pass
    try:
        return socket.gethostbyname(socket.gethostname())
    except OSError:
        return "127.0.0.1"


def vse_ip():
    """Všechny IPv4 adresy počítače (případ VPN + WiFi, více adaptérů)."""
    ips = []
    try:
        out = subprocess.run(
            ["ipconfig"], capture_output=True, text=True, errors="replace", timeout=6
        ).stdout
        for line in out.splitlines():
            if "IPv4" in line:
                m = re.search(r"(\d{1,3}(?:\.\d{1,3}){3})", line)
                if m:
                    ip = m.group(1)
                    # 169.254.* = APIPA, žádné připojení; 127.* = localhost
                    if not ip.startswith(("169.254", "127.")) and ip not in ips:
                        ips.append(ip)
    except Exception:
        pass
    return ips


def volny_port(cil):
    """Najde volný port od `cil` výš."""
    for port in range(cil, cil + 200):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
            try:
                s.bind(("0.0.0.0", port))
                return port
            except OSError:
                continue
    return None


def main():
    # konzole s českou kódovou stránkou nesmí shodit výpis diakritiky
    try:
        sys.stdout.reconfigure(errors="replace")
    except Exception:
        pass
    # Sloužíme složku demo (hlavní web) — leží vedle tohoto skriptu
    web = os.path.join(os.path.dirname(os.path.abspath(__file__)), WEB_SLOZKA)
    if not os.path.isdir(web):
        print(f"Chyba: složka '{WEB_SLOZKA}' nenalezena vedle skriptu serve.py.")
        print("Přesuneš-li soubory, drž je pohromadě.")
        sys.exit(1)
    os.chdir(web)

    ip = najdi_ip()
    port = volny_port(CILENY_PORT)
    if port is None:
        print("Chyba: nenašel se žádný volný port (8000–999).")
        print("Zavři jiný běžící server a zkus to znovu.")
        sys.exit(1)

    server = http.server.ThreadingHTTPServer(("0.0.0.0", port), Obsluha)

    # mDNS: hru najdou i jako http://spark.local:port (Windows/Mac/iPhone)
    mdns_jde = False
    if mdns is not None and ip != "127.0.0.1" and "BEZ_MDNS" not in os.environ:
        try:
            odp = mdns.Odpoved(ip, port, MDNS_JMENO)
            threading.Thread(target=odp.spustit, daemon=True).start()
            mdns_jde = True
        except OSError as e:
            print(f"  Pozn.: jméno {MDNS_JMENO}.local se nespustilo ({e}). Použij IP.")

    print("=" * 62)
    print("  SPArK běží!  (Ctrl+C pro ukončení)")
    print("-" * 62)
    if ip == "127.0.0.1":
        print("  Hlavní IP se nepodařilo zjistit (offline?).")
        print("  Zkus jednu z adres níže.")
    else:
        print(f"  Ostatní se připojí na:   http://{ip}:{port}")
    print(f"  Na tomto počítači:       http://127.0.0.1:{port}")

    if mdns_jde:
        print(f"  Místo IP lze napsat:        http://{MDNS_JMENO}.local:{port}")
        print("  (funguje na Windows/Mac/iPhone; na Androidu někdy IP)")

    jine = [i for i in vse_ip() if i != ip and i != "127.0.0.1"]
    if jine:
        print("-" * 62)
        print(f"  Další IP v počítači:    {', '.join(jine)}")
        print("  (např. VPN + WiFi — použij tu ze stejné sítě)")
    print("-" * 62)
    print("  Pozn.: ostatní zařízení musí být ve stejné síti (stejná WiFi).")
    print("  Pokud se ostatní nedostanou: zkontroluj, že Windows firewall")
    print("  má povolen Python (start.bat to obvykle ošetří sám).")
    print("=" * 62)
    sys.stdout.flush()

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nUkončeno.")
        server.server_close()


if __name__ == "__main__":
    main()
