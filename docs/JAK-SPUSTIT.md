# SPArK — lokální start (start.bat)

Spustí hlavní web (složku `demo/`, vstup `spark.html`) na počítači tak, aby se k němu mohli
připojit i ostatní zařízení ve stejné síti (telefony, tablety, jiná PC).

**Vše, co je potřeba, udělá sám — stačí dvojklik na `start.bat`.**

## Soubory

| Soubor       | Účel                                                                 |
|--------------|----------------------------------------------------------------------|
| `start.bat`  | Vstupní bod. Najde/instaluje Python, ošetří firewall, spustí server. |
| `serve.py`   | Web server (čistý Python, bez závislostí). Slouží složku `demo`.     |

## Jak použít

1. Dvojklik na **`start.bat`** (nebo v terminálu `start.bat`).
2. Okno vypíše, na jaké adrese web běží:
   ```
   Ostatní se připojí na:   http://192.168.1.42:8000
   Na tomto počítači:       http://127.0.0.1:8000
   ```
3. Tuhle adresu (`http://IP:PORT`) pošleš ostatním — v prohlížeči se jim
   otevře hra.
4. K ukončení: **Ctrl+C** v okně (nebo okno zavřít).

## Co start.bat dělá za tebe

Krok za krokem — vždy vyzve jen ve výjimečných případech:

1. **Najde Python.**
   - Vyzkouší `py` launcher, pak `python` v PATH (Store-stub z
     `WindowsApps` vědomě přeskočí — ten by spustil obchod).
   - Python je nainstalovaný, ale ne v PATH? Prohledá známé instalace
     (`%LOCALAPPDATA%\Programs\Python\Python3*`, `C:\Python3*`, `C:\Windows`).
2. **Není Python? Stáhne a nainstaluje ho sám.**
   - Stáhne oficiální instalátor 3.12.7 z python.org (podle 32/64 bitu
     systému), ticho nainstaluje bez admina (jen pro uživatele).
   - Při selhání stahování to jednou zopakuje; pak napíše jasnou chybu
     s odkazem, kam nainstalovat ručně.
3. **Ošetří Windows firewall.**
   - Pokud pravidlo `SPArK-Web` neexistuje, přidá ho (vstup, TCP
     8000–8099, soukromé a doménové sítě) přes UAC — v okně oprávnění
     jen potvrď.
   - UAC zamítnete? Půjde dál a dá varování; web pak funguje aspoň
     lokálně.
4. **Spustí server** na portu 8000 (je-li zabraný, zkusí 8001, 8002…).
   - Adresu `http://IP:PORT` vypíše do okna.
   - Po zastavení serveru okno zůstane otevřené (`pause`), aby se
     nestalo, že se chyba "ztratí" v zavíraném okně.

## Když se ostatní nedostanou

Většinou je to jedna z věcí níže:

| Příznak                              | Řešení                                                                  |
|--------------------------------------|-------------------------------------------------------------------------|
| Adresa se na telefonu nenačte        | Oba zařízení musí být ve **stejné síti** (stejná WiFi / stejný router). |
| Více IP ve výstupu (např. VPN + WiFi)| Pošli adresu ze **stejné sítě** — obvykle `192.168…` / `10.0…`, **ne** tu z VPN. |
| Připojení se roztočí a visí         | Firewall: v okně UAC se potvrzeno neukázalo, nebo jsi ho zamítl → povol `python.exe` v *Windows Defender Firewall → Vstupní pravidla*, nebo spusť `start.bat` znovu a potvrď UAC. |
| „Připojení je omezené“ / veřejná síť| Síť označ jako soukromou: *Nastavení → Síť → Vlastní WiFi → Soukromá*. Pravidlo se netýká veřejných sítí. |
| Port 8000 je zabraný                 | Žádný problém — `serve.py` sám přejde na 8001+ a vypíše správnou adresu. |
| Python se nedaří stáhnout            | Antivir / proxy? Stáhni instalátor ručně ze zobrazeného odkazu a nainstaluj (zaškrtни **Add Python to PATH**), pak spusť `start.bat` znovu. |
| Antivir hlásí `start.bat`            | Falešné upozornění — script jen spouští python a `netsh`. Povol výjimku. |

## Technické detaily

- **Žádné závislosti** — jen standardní Python (`http.server`). Instalátor
  se stáhne s příznakem `Include_tcltk=0`, takže je menší.
- **Porty 8000–8099** — rozsah, který firewall pravidlo pokrývá;
  `serve.py` si v něm hledá volný port.
- **Výstup IP** — hlavní IP se určí podle výchozí cesty do sítě;
  `serve.py` navíc vypíše všechny IPv4 adresy počítače (VPN, WiFi,
  virtuální adaptéry), takže si vybereš správnou.
- **Zastavení** — `Ctrl+C` v okně; okno pak potvrdí klávesou a zavře se.
- `start.bat` funguje z libovolné cesty (přepne se do vlastní složky);
  `serve.py` slouží vždy složku `demo` vedle sebe.

## Co start.bat NEudělá

- Neotvírá porty do internetu (jen do lokální sítě).
- Nemění nic jiného ve firewallu — jen pravidlo `SPArK-Web`
  (přesně ho lze smazat příkazem:
  `netsh advfirewall firewall delete rule name=SPArK-Web`).
- Nesmaže žádný soubor; dočasný instalátor Pythonu smaže po instalaci.
