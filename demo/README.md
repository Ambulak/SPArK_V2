# Vlogger Go Life — demo (v1.0.1)

Hratelné demo české life-sim hry o mladém vloggerovi: úvodní obrazovka
se zadáním jména, pokoj vykreslený jako SVG dioramata (den / ráno / večer /
noc), telefon se šesti aplikacemi a krátký příběh **Den 1 → Den 2 (4 varianty)
→ Den 3 (4 varianty) → finále „Stopa"** se čtyřmi epilogy. Každá volba mění
počet sledujících a **digitální stopu**, která se později vrací v obsahu,
zprávách i finále.

## Spuštění

Dvojklik na `index.html` — čistý HTML/CSS/JS, bez buildu, závislostí,
sítě i serveru (funguje z `file://`).

Volitelně přes server (např. na mobilu):
```bash
python -m http.server 8000
# pak http://localhost:8000/demo/
```

## Hra

- **Nahoře**: jméno, aktuální úkol/den a počet sledujících (♥). Žádné druhé
  skóre ani popularita — peníze se zobrazují **jen v aplikaci George**.
- **Panel uprostřed dole**: úkol a tlačítka rozhodnutí; po volbě komentáře
  publika, delta sledujících a příběhový následek. U důležitých voleb je
  vidět trade-off: osobnější obsah = víc sledujících, ale větší stopa.
- **Dole 3 ikony** (dok): Telefon (šest aplikací), Úkol (panel zpět),
  Menu (pokračovat / hrát znovu / zavřít).
- **Digitální stopa** z dřívějších rozhodnutí se vrací v pozdějším obsahu,
  ve zprávách a v závěru dne; routing verzí dne 2/3 i epilog finále ji
  čte (`js/data.js` → `window.ROUTING`, pravidla v `příběh/přehled.txt`).
- Postava reaguje výrazy (`.nadsene`, `.sad`, `.decidovany`, `.unaveny`)
  a podnebí místnosti se mění podle času scény (`.rano`, `.vecer`, `.noc`).
- Postup se ukládá do prohlížeče (localStorage): **Pokračovat** načte
  rozehranou hru, **Hrát znovu** v Menu ji restartuje.

## Aplikace

- **Sparkgram** — profil, příspěvky (emoji + caption), lajky a komentáře.
- **George** — zůstatek, transakce a milníky; provize z lajků příspěvků.
  Peníze jsou jen tady.
- **Zprávy** — chat od Ben a dalších; podmíněné zprávy podle dne, stopy
  a počtu fanoušků; badge nepřečtených.
- **Hudba** — playlist laděný ke dnešní atmosféře.
- **Hry** — dvě minihry (viz níže).
- **Nastavení** — přepínač zvukových efektů a „Vždy večer".

## Zvuk a minihry

- **Zvuk (WebAudio, žádné soubory)**: engine má vlastní syntetické SFX
  (`pip()` — kliky, volby, notifikace, výhra); přepínač v **Nastavení**
  (`_nastaveni.zvuk`, výchozí stav **vypnuto**). Samostatný modul
  `js/zvuk.js` (`window.ZVUK` — SFX + ambient den/večer/noc) v demu
  **záměrně zůstává nenačtený**; existuje pro plnou verzi hry.
- **Mini-hry** — aplikace **Hry** nabízí obě:
  - *Lajky déšť* (15 s): chyť srdíčka, +1 ♥ za 40 bodů, max +3;
  - *Troll lovec* (20 s): 👺👹💀 vyskakují ze spodní hranice, klepni je,
    než zmizí; +1 ♥ za 50 bodů, max +3. Odměna a skóre se připíší **jen
    po dokončení běhu** — zavření aplikace uprostřed minihry její timery
    i prvky uklidí (`window.MINIHRA2.ukonci()`). Nejlepší skóre se ukládá
    do stavu (`_nejlepsiSkore`, `_nejlepsiSkore2`).
  - Implementace: `js/minihry.js` (`window.MINIHRA2`, DOM + Web Animations,
    bez obrázků).

## Struktura

```
index.html        # kostra: pódium, lišta, panel, dok, telefon, overlaye
css/style.css     # paleta, layout, animace, výrazy postavy, podnebí
css/room-art.css  # ambientní vrstvy scény pokoje (světlo, hloubka, juice)
css/apps.css      # UI telefonu, doku a šesti aplikací
js/room.js        # SVG místnost + postava (viewBox 430×932)
js/data.js        # DNY, ROUTING, GEORGE, ZAVER, ZPRAVY, HUDBA, MINIGRA, POMOCNA
js/minihry.js     # minihra „Troll lovec" (window.MINIHRA2)
js/engine.js      # stavový automat, aplikace, ukládání, debug kontrakt window.HRA
js/zvuk.js        # (nenačtený modul pro plnou verzi — window.ZVUK)
```

Pořadí skriptů v `index.html`: `room.js` → `data.js` → `minihry.js` →
`engine.js`. CSS: `style.css` → `room-art.css` → `apps.css`.

## Datové kontrakty (pro AI/tým)

- `window.DNY` — dny s interními ID: 1 = Den 1, 2–5 = varianty Dne 2,
  6–9 = varianty Dne 3, 10 = finále „Stopa". Scéna: `{id, cas, nazev, ukol,
  text, volby:[{id, text, popis, sledujici, laiky, stopa, footprint,
  vysledek, komentar, post}]}`.
- `window.ROUTING.poDni[denID](stav)` — další denID; po dni 3 vrací 10
  (fallback finále). Tabulka pražů a simulace všech cest: hlavička `data.js`.
- `window.ZAVER` (+`.finale`) — závěr dne a kontrakt finálního overlaye
  (v demu jej obsluhuje scény DNY[10] fallback).
- `window.POMOCNA` — `denniStopa(stav)`, `kumulativniStopa(stav)`.
- `window.HRA` — debug kontrakt enginu.

Týmový plán sprintu: viz [SPRINT.md](../SPRINT.md) v kořenu repozitáře.