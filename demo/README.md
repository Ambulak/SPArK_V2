# SPArK — sedm dní (demo)

Hratelná česká hra o chlapci Sparkym, který chce být na síti slavný.
Všechno se odehrává v jeho pokoji (SVG diorama s dnem, večerem a nocí),
telefon se šesti aplikacemi je po ruce. Hráč rozhoduje, co zveřejní.
Příběh má **sedm dní**: den 1 (z kolegovy verze `mobil_spark2`) → dny 2–7
(každý ve 4 verzích podle toho, jak se hráči dařilo) → **závěr**, kde se
poprvé ukáže, co o sobě za sedm dní prozradil.

**Skryté dopady:** hra počítá sledující a digitální stopu, ale **hráč je
během hry nikdy neuvidí** — žádná delta, žádná pilulka u voleb, žádné
procento ani upozornění po volbě. Ve Sparkgramu je jen celkový počet
sledujících a ten se obnovuje až na začátku dalšího dne. Digitální stopa
(včetně volby, která ji způsobila) a vývoj po dnech se ukážou až v závěru.

## Spuštění

Dvojklik na `spark.html` — čistý HTML/CSS/JS, bez buildu, závislostí,
sítě i serveru (funguje z `file://`).

Volitelně přes server (např. na mobilu):
```bash
python -m http.server 8000
# pak http://localhost:8000/demo/
```

Pro celou třídu: **`start.bat`** v kořenu repozitáře. Učitel zadá počet
žáků — každý žák dostane vlastní port (a tím vlastní uložení průběhu,
uložení běží v `localStorage`, který je vázaný na adresu), hlavní port
podá tabuli třídy s QR kódy. Detaily v `docs/JAK-SPUSTIT.md`.

## Hra

- **Nahoře**: jméno a aktuální úkol/den. Žádný počet sledujících, skóre
  ani popularita — peníze jsou **jen v aplikaci George**.
- **Panel uprostřed dole**: situace a tlačítka rozhodnutí. Po volbě se
  ukáže jen příběhový následek a komentáře, bez čísel.
- **Dole 3 ikony** (dok): Telefon (šest aplikací), Úkol (panel zpět),
  Menu (pokračovat / hrát znovu / zavřít).
- **Trasování**: po každém dni se podle (skrytého) počtu sledujících a
  stopy dne vybere jedna ze 4 verzí dalšího dne (`js/data-routing.js`,
  pravidla ve scénáři `příběh/přehled.txt`). Název verze dne se hráči
  nezobrazuje.
- **Reakce postavy** na volbu je pro všechny volby stejná, aby výraz
  neprozrazoval dopad; podnebí místnosti se mění podle času scény
  (`.rano`, `.vecer`, `.noc`).
- Postup se ukládá do prohlížeče (localStorage): **Pokračovat** načte
  rozehranou hru, **Hrát znovu** v Menu ji restartuje.

## Aplikace

- **Sparkgram** — profil, příspěvky (emoji + popisek) a komentáře; počet sledujících se zobrazuje se zpožděním (aktualizace na začátku dne).
- **George** — zůstatek, transakce a milníky; provize z příspěvků.
  Peníze jsou jen tady, bez upozornění po volbě.
- **Zprávy** — chat od Bena a dalších; podmíněné zprávy; nové zprávy se
  kontrolují až na konci dne, ne hned po volbě.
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
spark.html        # kostra: pódium, lišta, panel, dok, telefon, overlaye
css/style.css     # paleta, layout, animace, výrazy postavy, podnebí
css/room-art.css  # ambientní vrstvy scény pokoje (světlo, hloubka, juice)
css/apps.css      # UI telefonu, doku a šesti aplikací
css/telefon-tema.css # tmavé téma telefonu a aplikací (paleta kolegovy verze)
js/room.js        # SVG místnost + postava (viewBox 430×932)
js/data.js        # den 1–3, GEORGE, ZAVER (epilogy), ZPRAVY, HUDBA, MINIGRA, POMOCNA
js/data-den4.js … data-den7.js  # dny 4–7 (4 verze každého), převedeno ze scénáře
js/data-routing.js # trasování po dnech (prahy laděné simulací)
js/data-zaver.js  # závěr: vývoj po dnech a odhalení stopy (interní den 10)
js/minihry.js     # minihra „Troll lovec" (window.MINIHRA2)
js/engine.js      # stavový automat, aplikace, ukládání, debug kontrakt window.HRA
js/zvuk.js        # (nenačtený modul pro plnou verzi — window.ZVUK)
```

Pořadí skriptů v `spark.html`: `room.js` → `data.js` → `data-den4…7.js` →
`data-routing.js` → `data-zaver.js` → `minihry.js` → `engine.js`.
CSS: `style.css` → `room-art.css` → `apps.css` → `telefon-tema.css`.

## Datové kontrakty (pro AI/tým)

- `window.DNY` — dny s interními ID: 1 = den 1 · 2–5 = den 2 · 6–9 = den 3 ·
  11–14 = den 4 · 15–18 = den 5 · 19–22 = den 6 · 23–26 = den 7 ·
  10 = závěr. Scéna: `{id, cas, nazev, ukol, text, volby:[{id, text,
  sledujici, laiky, stopa (0–2), footprint:{typ,popis}|null, vysledek,
  komentar, post}]}`. `popis` u voleb se nevykresluje.
- `window.ROUTING.poDni[denID](stav)` — další denID; po dni 7 vrací 10.
  Prahy: `ROUTING.prahy`, verze dnů: `ROUTING.verze` (`data-routing.js`).
- `window.ZAVER` (+`.finale`) — závěr dne a kontrakt finálního overlaye
  (v demu jej obsluhuje scény DNY[10] fallback).
- `window.POMOCNA` — `denniStopa(stav)`, `kumulativniStopa(stav)`.
- Skrytý stav: `stav.sledujici`, `stav.stopa`, `stav.footprint[]` (s dnem
  a volbou), `stav.denniHistorie[]` — zobrazí je jen závěr.
- `window.HRA` — debug kontrakt enginu.

Týmový plán sprintu: viz [SPRINT.md](../SPRINT.md) v kořenu repozitáře.
## Telefon (demo/telefon/)

Den 1 se hraje celý v kolegově telefonu (kopie `mobil_spark2/SPArK/PHONE_DEMO`, upravená: bez cíle dne, bez viditelných dopadů, Sparkgram místo Instasparku). Je vložený jako `<iframe id="telefon-okno">` a se hrou mluví přes `postMessage`:

- telefon → hra: `ready`, `zavrit`, `otevriApp` (george/hudba/hry/nastaveni), `den1-hotovo` {picks, snapshot}
- hra → telefon: `sync` {mode: "den1" | "volny", jméno, sledující (zobrazení), čas, posty, zprávy, snapshot}

Dopady voleb dne 1 počítá hra z `DEN1_KATALOG` v `js/data.js`, telefon žádná čísla neukazuje. Ve dnech 2–7 je telefon v režimu „volny“ (Sparkgram, Zprávy, Galerie z telefonu; George, Hudba, Hry a Nastavení otevírá hra).
Telefon v iframu vyžaduje běh přes `file://` s povoleným přístupem k souborům jen pro automatické testy; hra samotná funguje normálně.
