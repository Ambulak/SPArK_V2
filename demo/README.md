# Vlogger Go Life — demo

Hratelný webový demo začátek hry: úvodní obrazovka se zadáním jména, první
scéna v pokoji, první příspěvek se třemi varianty (bezpečná / osobní /
odhalující), odlišné reakce publika, večerní připomínka zveřejněného a
funkční aplikace **Sparkgram** a **George**.

## Spuštění

Dvojklik na `index.html` — čistý HTML/CSS/JS, bez buildu, závislostí,
sítě i serveru (funguje z `file://`).

Volitelně přes server (např. na mobilu):
```bash
python -m http.server 8000
# pak http://localhost:8000/demo/
```

## Hra

- **Nahoře**: jméno, aktuální úkol/den a počet sledujících (žádné skóre popularity).
- **Panel uprostřed dole**: úkol a tlačítka rozhodnutí; po volbě komentáře,
  změna sledujících a příběhový následek.
- **Dole 6 ikon**: Sparkgram (profil + příspěvky + komentáře), George
  (zůstatek + transakce — peníze jen tady), Hudba (playlist), Zprávy
  (chat), Hry (dvě minihry — viz níže) a Nastavení (zvuk, „Vždy večer“).
- Osobnější obsah = víc sledujících, ale **digitální stopa**, která se večer
  vrátí v připomínce a zobrazí se v závěru dne.
- **Den 2** přichází po dni 1 automaticky — verzi vybírá routing podle
  digitální stopy (`js/data.js` → `window.ROUTING`, pravidla v
  `příběh/přehled.txt`). Postup se ukládá do prohlížeče (localStorage).

## Nové aplikace a zvuk

- **Zvuk (WebAudio, žádné soubory)**: aplikace **Nastavení** → přepínač
  „Zvukové efekty" zapíná syntetické SFX (klik, výhra, prohra, platba,
  zpráva, srdíčko, noc) a tichý ambient, který se pomalu přizpůsobuje
  podnebí místnosti — **den / večer / noc**. Hlasitost je záměrně nízká
  (gain ≤ 0,05); výchozí stav je **vypnuto**. Implementace: `js/zvuk.js`
  (`window.ZVUK = { init, play, vypniZapni, jeZaply, podnebi }`).
- **Mini-hry ve dvou**: aplikace **Hry** nabízí obě minihry —
  - *Lajky déšť* (15 s): chyť srdíčka, +1 ♥ za 40 bodů, max +3;
  - *Troll lovec* (20 s): 👺👹💀 vyskakují ze spodní hranice, klepni je,
    než zmizí; +1 ♥ za 50 bodů, max +3 (cap, aby mini-hra nepřehodila
    routingu). Nejlepší skóre se ukládá do stavu. Implementace:
    `js/minihry.js` (`window.MINIHRA2`, DOM + Web Animations, bez
    obrázků i CSS souborů).

## Struktura

```
index.html      # kostra: pódium, lišta, panel, dok, aplikce, overlay (kontrakt)
css/style.css   # paleta, layout, animace            (tým C)
js/room.js      # SVG místnost + postava             (tým C)
js/data.js      # scény, volby, komentáře, George    (tým B)
js/engine.js    # stavový automat + aplikace         (tým A)
js/zvuk.js      # WebAudio SFX + ambient (window.ZVUK)     (tým D)
js/minihry.js   # mini-hra „Troll lovec" (window.MINIHRA2) (tým D)
```

Rozdělení úkolů pro tým: viz [UKOLY-TYM.md](UKOLY-TYM.md).