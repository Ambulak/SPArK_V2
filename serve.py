#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Spuští hlavní web (složku demo) lokálně a vypíše IP adresu,
na kterou se můžou připojit ostatní.

S přepínačem --zaci N se navíc vytvoří N adres pro žáky — každý žák
má VLASTNÍ port (http://IP:8001, http://IP:8002, …), takže má i vlastní
uložení průběhu hry (prohlížeč je odděluje podle adresy). Hlavní adresa
se pak stane „tabulí třídy" — mřížka čísel s QR kódy, kterou učitel
předvede na projektoru nebo vytiskne. Žák naskenuje QR svého čísla a
hra se mu otevře na jeho adrese.

Bez --zaci (nebo --zaci 0) běží režim jako dříve: jedna adresa pro všechny.
"""

import functools
import http.server
import os
import re
import socket
import subprocess
import sys
import threading
import time
from urllib.parse import urlsplit

CILENY_PORT = 8000
PORT_DO = 8099          # rozsah, který pokrývá pravidlo SPArK-Web ve firewallu (start.bat)
WEB_SLOZKA = "demo"
VSTUPNI_STRANKA = "/spark.html"  # hra nemá index.html; adresa / se přesměruje sem
QR_SOUBOR = "qr.js"     # generátor QR kódu (MIT) — serve.py ho vloží do tabule třídy
MAK_ZAKU = 99           # maximální počet žáků (porty 8001–8099, hlavní port zvlášť)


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


# ---------- síť ----------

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


def je_volny_port(port):
    """Lze se na port vázat (nic se neposílá, jen se zkusí bind)."""
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        try:
            s.bind(("0.0.0.0", port))
            return True
        except OSError:
            return False


def najdi_volne_porty(kolik, od=CILENY_PORT, do_=PORT_DO):
    """`kolik` volných portů od `od` výš (pokud jde, po sobě)."""
    porty = []
    for port in range(od, do_ + 1):
        if je_volny_port(port):
            porty.append(port)
        if len(porty) == kolik:
            return porty
    return porty


# ---------- tabule třídy (QR mřížka) ----------

def vytvor_tabuli(ip, port_base, porty_zaku):
    """Tabule třídy: mřížka čísel s QR kódy.

    QR se vykreslí v prohlížeči (vložený qr.js) — funguje i bez internetu,
    lokální IP se nikam neodešle.
    """
    baz = os.path.dirname(os.path.abspath(__file__))
    try:
        with open(os.path.join(baz, QR_SOUBOR), encoding="utf-8") as f:
            qr_kod = f.read()
    except OSError:
        qr_kod = "/* QR generátor (qr.js) nenalezen — tabule bez QR kódů */"

    bunky = []
    for i, port in enumerate(porty_zaku, start=1):
        url = f"http://{ip}:{port}"
        bunky.append(
            '<section class="bunka">'
            f'<div class="qr" data-url="{url}"></div>'
            f'<div class="cislo">{i}</div>'
            f'<code>{url}</code>'
            "</section>"
        )

    return f"""<!DOCTYPE html>
<html lang="cs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>SPArK — tabule třídy</title>
<style>
* {{ box-sizing: border-box; }}
body {{ margin: 0; font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
       background: #f4f5fb; color: #1c1e2a; }}
header {{ text-align: center; padding: 18px 12px 4px; }}
h1 {{ margin: 0 0 6px; font-size: clamp(22px, 4vw, 40px); }}
header p {{ margin: 0 auto; max-width: 720px; color: #4a4e6a;
           font-size: clamp(14px, 2vw, 18px); }}
header .uciteli {{ margin-top: 10px; font-size: 13px; color: #8a8fae; }}
#mrizka {{ display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
         gap: 12px; padding: 16px; max-width: 1400px; margin: 0 auto; }}
.bunka {{ background: #fff; border-radius: 14px; box-shadow: 0 1px 4px rgba(20,22,40,.08);
        display: flex; flex-direction: column; align-items: center; gap: 8px;
        padding: 14px 10px; }}
.qr {{ width: min(130px, 72%); aspect-ratio: 1; background: #fff; }}
.qr svg {{ width: 100%; height: 100%; display: block; }}
.cislo {{ font-size: 34px; font-weight: 800; line-height: 1; }}
code {{ font-size: 11.5px; color: #5a5f80; word-break: break-all;
      font-family: Consolas, "Courier New", monospace; }}
@media print {{
  body {{ background: #fff; }}
  header .uciteli {{ display: none; }}
  #mrizka {{ grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
           gap: 8px; padding: 0; max-width: none; }}
  .bunka {{ box-shadow: none; border: 1px solid #bbb; padding: 8px 6px;
          break-inside: avoid; page-break-inside: avoid; }}
  .qr {{ width: 78px; }}
  .cislo {{ font-size: 22px; }}
  code {{ font-size: 9px; }}
  @page {{ size: A4 landscape; margin: 10mm; }}
}}
</style>
</head>
<body>
<header>
  <h1>SPArK — spust si hru</h1>
  <p>Najdi svoje číslo, naskenuj QR kód kamerou telefonu (nebo si napiš adresu
     pod ním). Každý žák má vlastní průběh hry.</p>
  <p class="uciteli">Učitel: tabuli předveď na projektor nebo vytiskni (v tisku A4 krajina).</p>
</header>
<main id="mrizka">
{chr(10).join(bunky)}
</main>
<script>
{qr_kod}
</script>
<script>
(function () {{
  if (typeof qrcode !== "function") return;
  function qrSvg(url) {{
    var q = qrcode(0, "L");
    q.addData(url);
    q.make();
    var n = q.getModuleCount(), s = "";
    for (var r = 0; r < n; r++)
      for (var c = 0; c < n; c++)
        if (q.isDark(r, c)) s += '<rect x="' + c + '" y="' + r + '" width="1" height="1"/>';
    return '<svg viewBox="-2 -2 ' + (n + 4) + ' ' + (n + 4) + '" ' +
           'shape-rendering="crispEdges" fill="#111">' + s + "</svg>";
  }}
  var polia = document.querySelectorAll(".qr");
  for (var i = 0; i < polia.length; i++)
    polia[i].innerHTML = qrSvg(polia[i].getAttribute("data-url"));
}})();
</script>
</body>
</html>
"""


# ---------- server ----------

class HandlerTabule(http.server.SimpleHTTPRequestHandler):
    """Hlavní port: na / a /tabule podá tabuli třídy, jinak běžné soubory."""

    tabule = b""

    def do_GET(self):
        cesta = urlsplit(self.path).path
        if cesta in ("/", "/tabule"):
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(self.tabule)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(self.tabule)
            return
        super().do_GET()


def parsuj_zaci(args):
    """(pocet, chyba) — vyčte --zaci N ze zbytků argv."""
    if "--zaci" not in args:
        return 0, None
    i = args.index("--zaci")
    if i + 1 >= len(args):
        return None, "po --zaci chybí číslo (např. --zaci 30)"
    try:
        n = int(args[i + 1])
    except ValueError:
        return None, f"'{args[i + 1]}' není číslo (např. --zaci 30)"
    if not 0 <= n <= MAK_ZAKU:
        return None, f"počet žáků musí být 0–{MAK_ZAKU}"
    return n, None


def spust_servr(port, handler):
    srv = http.server.ThreadingHTTPServer(("0.0.0.0", port), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


def main():
    pocet, chyba = parsuj_zaci(sys.argv[1:])
    if chyba:
        print(f"Chyba: {chyba}")
        print("Použití: python serve.py [--zaci N]   (N = počet žáků, 0–99)")
        sys.exit(1)

    # konzole s českou kódovou stránkou nesmí shodit výpis diakritiky
    try:
        sys.stdout.reconfigure(errors="replace")
    except Exception:
        pass

    baz = os.path.dirname(os.path.abspath(__file__))
    web = os.path.join(baz, WEB_SLOZKA)
    if not os.path.isdir(web):
        print(f"Chyba: složka '{WEB_SLOZKA}' nenalezena vedle skriptu serve.py.")
        print("Přesuneš-li soubory, drž je pohromadě.")
        sys.exit(1)

    handler_hra = functools.partial(Obsluha, directory=web)
    ip = najdi_ip()
    serwery = []

    if pocet:
        # --- režim třídy: hlavní port = tabule, každý žák má vlastní port ---
        porty = najdi_volne_porty(pocet + 1)
        if len(porty) < pocet + 1:
            print(f"Chyba: nenašel se dostatek volných portů ({CILENY_PORT}–{PORT_DO}).")
            print("Zavři jiné běžící servery a zkus to znovu.")
            sys.exit(1)
        port_base, porty_zaku = porty[0], porty[1:]

        HandlerTabule.tabule = vytvor_tabuli(ip, port_base, porty_zaku).encode("utf-8")
        serwery.append(spust_servr(port_base, functools.partial(HandlerTabule, directory=web)))
        for port in porty_zaku:
            serwery.append(spust_servr(port, handler_hra))

        print("=" * 62)
        print(f"  SPArK běží pro třídu — {pocet} žáků!  (Ctrl+C pro ukončení)")
        print("-" * 62)
        if ip == "127.0.0.1":
            print("  Hlavní IP se nepodařilo zjistit (offline?).")
            print("  Zkus jednu z adres níže.")
        else:
            print("  Tabule třídy (projektor / tisk):")
            print(f"      http://{ip}:{port_base}/")
        print(f"  Na tomto počítači:      http://127.0.0.1:{port_base}/")
        print("-" * 62)
        print("  Adresy žáků (každý má vlastní průběh hry):")
        polovina = (pocet + 1) // 2
        for i in range(polovina):
            levo = f"   {i + 1:>3}  http://{ip}:{porty_zaku[i]}"
            pravo = ""
            if i + polovina < pocet:
                pravo = f"   {i + 1 + polovina:>3}  http://{ip}:{porty_zaku[i + polovina]}"
            print(levo + pravo)
        print("-" * 62)
    else:
        # --- starý režim: jedna adresa pro všechny ---
        porty = najdi_volne_porty(1)
        if not porty:
            print(f"Chyba: nenašel se žádný volný port ({CILENY_PORT}–{PORT_DO}).")
            print("Zavři jiný běžící server a zkus to znovu.")
            sys.exit(1)
        port = porty[0]
        serwery.append(spust_servr(port, handler_hra))

        print("=" * 62)
        print("  SPArK běží!  (Ctrl+C pro ukončení)")
        print("-" * 62)
        if ip == "127.0.0.1":
            print("  Hlavní IP se nepodařilo zjistit (offline?).")
            print("  Zkus jednu z adres níže.")
        else:
            print(f"  Ostatní se připojí na:   http://{ip}:{port}")
        print(f"  Na tomto počítači:       http://127.0.0.1:{port}")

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
        while True:
            time.sleep(3600)
    except KeyboardInterrupt:
        print("\nUkončeno.")
        for srv in serwery:
            srv.server_close()


if __name__ == "__main__":
    main()
