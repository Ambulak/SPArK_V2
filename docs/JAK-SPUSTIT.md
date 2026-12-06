# SPArK — lokální start (start.bat)

Spustí hlavní web (složku `demo/`, vstup `spark.html`) na počítači tak, aby se k němu mohli
připojit i ostatní zařízení ve stejné síti (telefony, tablety, jiná PC).

**Vše, co je potřeba, udělá sám — stačí dvojklik na `start.bat`.**

## Soubory

| Soubor       | Účel                                                                 |
|--------------|----------------------------------------------------------------------|
| `start.bat`  | Vstupní bod. Zepte se na počet žáků, najde/instaluje Python, ošetří firewall, spustí server. |
| `serve.py`   | Web server (čistý Python, bez závislostí). Slouží složku `demo`.    |
| `qr.js`      | Generátor QR kódu (MIT licence) — vložený do tabule třídy, bez internetu. |

## Jak použít

1. Dvojklik na **`start.bat`** (nebo v terminálu `start.bat`, případně
   `start.bat 30` — číslo = počet žáků, prompt přeskočí).
2. Okno se zeptá: **„Kolik žáků bude hrát?“**
   - **počet (1–99)** → režim třídy: každý žák dostane vlastní port a tím i
     vlastní uložení průběhu hry.
   - **Enter (0)** → režim jako dříve: jedna adresa pro všechny.
3. **Režim třídy** — okno otevře *tabuli třídy* a vypíše adresy žáků:
   ```
   Tabule třídy (projektor / tisk):
       http://192.168.1.42:8000/
   Adresy žáků (každý má vlastní průběh hry):
      1  http://192.168.1.42:8001     16  http://192.168.1.42:8016
      2  http://192.168.1.42:8002     17  http://192.168.1.42:8017
      ...
   ```
   Tabuli (mřížka čísel s QR kódy) předvedeš na projektoru nebo vytiskneš
   (A4 krajina). Každý žák naskenuje QR svého čísla — hra se mu otevře na
   jeho adrese.
4. **Režim jedné adresy** — okno vypíše, na jaké adrese web běží:
   ```
   Ostatní se připojí na:   http://192.168.1.42:8000
   Na tomto počítači:       http://127.0.0.1:8000
   ```
   Tuhle adresu (`http://IP:PORT`) pošleš ostatním — v prohlížeči se jim
   otevře hra.
5. K ukončení: **Ctrl+C** v okně (nebo okno zavřít).

## Co start.bat dělá za tebe

Krok za krokem — vždy vyzve jen ve výjimečných případech:

1. **Zepte se na počet žáků** (0–99; prázdný vstup = 0). Neplatný vstup
   vyzve znovu, až přijde číslo.
2. **Najde Python.**
   - Vyzkouší `py` launcher, pak `python` v PATH (Store-stub z
     `WindowsApps` vědomě přeskočí — ten by spustil obchod).
   - Python je nainstalovaný, ale ne v PATH? Prohledá známé instalace
     (`%LOCALAPPDATA%\Programs\Python\Python3*`, `C:\Python3*`, `C:\Windows`).
3. **Není Python? Stáhne a nainstaluje ho sám.**
   - Stáhne oficiální instalátor 3.12.7 z python.org (podle 32/64 bitu
     systému), ticho nainstaluje bez admina (jen pro uživatele).
   - Při selhání stahování to jednou zopakuje; pak napíše jasnou chybu
     s odkazem, kam nainstalovat ručně.
4. **Ošetří Windows firewall.**
   - Pokud pravidlo `SPArK-Web` neexistuje, přidá ho (vstup, TCP
     8000–8099, soukromé a doménové sítě) přes UAC — v okně oprávnění
     jen potvrď.
   - UAC zamítnete? Půjde dál a dá varování; web pak funguje aspoň
     lokálně.
5. **Spustí server.**
   - Počet žáků 0: jeden server na portu 8000 (je-li zabraný, zkusí
     8001, 8002…), adresu `http://IP:PORT` vypíše do okna.
   - Počet žáků N: server na hlavním portu (tabule třídy) + N serverů
     na portech za ním (každý žák svůj). Adresy vypíše do okna a tabule
     je otevřená na `http://IP:HLAVNI_PORT/`.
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
| Port 8000 je zabraný                 | Žádný problém — `serve.py` sám najde volné porty a vypíše správné adresy. |
| Žák si naskenoval QR, ale hra se nenačte | Žákův telefon musí být ve **stejné WiFi** jako počítač. Ověř i adresu pod QR — QR je jen zkratka pro ní. |
| Tabule bez QR kódů                   | Chybí soubor `qr.js` vedle `serve.py`. Adresy v tabuli fungují dál, žáci si je napíšou ručně. |
| Python se nedaří stáhnout            | Antivir / proxy? Stáhni instalátor ručně ze zobrazeného odkazu a nainstaluj (zaškrtни **Add Python to PATH**), pak spusť `start.bat` znovu. |
| Antivir hlásí `start.bat`            | Falešné upozornění — script jen spouští python a `netsh`. Povol výjimku. |

## Technické detaily

- **Žádné závislosti** — jen standardní Python (`http.server`). Instalátor
  se stáhne s příznakem `Include_tcltk=0`, takže je menší. `qr.js` je
  jediný třetí soubor (MIT licence) a Python ho ani nepotřebuje — jen ho
  vloží do tabule třídy.
- **Porty 8000–8099** — rozsah, který firewall pravidlo pokrývá;
  `serve.py` si v něm hledá volné porty. Režim třídy spotřebuje
  1 + počet žáků portů (max. 99 žáků), hlavním je první volný — na něm
  běží tabule třídy, žáci dostanou porty za ním.
- **Oddělení uložení** — hra se ukládá do `localStorage` prohlížeče,
  který patří k adrese (origin). Každý žák má vlastní port = vlastní
  origin = vlastní uložení, i kdyby si sdíleli tablet.
- **Tabule třídy** — HTML generuje `serve.py` a QR kódy se kreslí v
  prohlížeči (`qr.js`), nikde se neodešlou; funguje i bez internetu.
  V tisku (A4 krajina) se automaticky zmenší, aby se vešla na stránky.
- **Výstup IP** — hlavní IP se určí podle výchozí cesty do sítě;
  `serve.py` navíc vypíše všechny IPv4 adresy počítače (VPN, WiFi,
  virtuální adaptéry), takže si vybereš správnou.
- **Zastavení** — `Ctrl+C` v okně; okno pak potvrdí klávesou a zavře se.
- `start.bat` funguje z libovolné cesty (přepne se do vlastní složky);
  `serve.py` slouží vždy složku `demo` vedle sebe. Počet žáků lze
  předat i bez okna: `python serve.py --zaci 30`.

## Co start.bat NEudělá

- Neotvírá porty do internetu (jen do lokální sítě).
- Nemění nic jiného ve firewallu — jen pravidlo `SPArK-Web`
  (přesně ho lze smazat příkazem:
  `netsh advfirewall firewall delete rule name=SPArK-Web`).
- Nesmaže žádný soubor; dočasný instalátor Pythonu smaže po instalaci.
