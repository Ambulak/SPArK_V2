# Rozdělení úkolů — tým 3 členů

Cíl: každý pracuje **ve svých souborech**, při slučování nevznikají konflikty.
Větev: `vlogger-demo` (demo je v složce `demo/`).

## Vlastnictví souborů (dohoda)

| Soubor | Vlastník | Kdo smí měnit |
|---|---|---|
| `index.html` | **A** (integrace) | jen A; ostatní žádají THROUGH A |
| `js/engine.js` | **A** | jen A |
| `js/data.js` | **B** | jen B |
| `css/style.css` | **C** | jen C |
| `js/room.js` | **C** | jen C |
| `README.md`, `UKOLY-TYM.md` | kdokoliv | libovolná úprava, ale malými commity |

Pravidlo: **nikdo nemění soubor cizího vlastníka.** Potřebuješ-li změnit
kontrakt (nové ID, nová datová položka), napsaně domluv s vlastníkem a on
změní svůj soubor. Tím se předejde konfliktům při mergování.

## Kontrakty mezi soubory

- **A čte data z `js/data.js`** — formát scény je zdokumentovaný v hlavičce
  `data.js` (text může být řetězec nebo funkce `(stav) => string`).
- **C vidí ID/třídy v `index.html`** — animace postavy běží na ID
  `#postava`, `#postava-hlava`, `#postava-oci`, `#postava-jiskry`,
  `#monitor-displej`, `#kruzovkova-svetla`, `#kocka-ocas`; stavové třídy
  `[react]` / `[sad]` / `[vecer]` přidává engine na `#mistnost`.
- **Dok (3 kulatá tlačítka)**: `.ikona[data-dok="telefon|ukol|menu"]`;
  aplikace jsou uvnitř `#telefon` jako `.ap-btn[data-app="…"]`.
- **Podnebí**: engine podle času scény (≥ 18:00) přidá na `#mistnost`
  třídu `vecer` → CSS překreslí okno (slunce→měsic), rozsvítí světélka
  a přidá noční overlay. Nové scény stačí mít `cas: "HH:MM"`.
- **Debug kontrakt**: `window.HRA` (stav, startHry, zvol, dalsi, otevriApp,
  otevriTelefon, otevriMenu, prepinUkol…) — A jej udržuje; ostatní ho
  můžou použít v konzoli.

## Hotovo (stávající demo)

- [x] Portrait pódium + SVG místnost + postava (C)
- [x] 3 kulatá tlačítka dole: Telefon / Úkol / Menu (C + A)
- [x] Telefon s 6 aplikacemi: Sparkgram, George fungují; 4 placeholdery (A)
- [x] Smyčka: úvodní jméno → 2 scény → volby → komentáře/delta/následek
      → připomínka podle stopy → závěr dne s digitální stopou (A + B)
- [x] Den ↔ večer atmosféra podle času scény (C)
- [x] Reakce postavy: idle, blikání, react (skok+jiskry), sad (chmouř) (C)

## Další úkoly

### Člen A — engine a logika (`js/engine.js`, integrace `index.html`)
1. **DEN 2**: routování více dnů — `data.js` rozšířit o `DEN2` stejným
   formátem; engine projde dny za sebou (`window.DENY[den]`).
2. Ukládání postupu do `localStorage` + obnovení po reloadu.
3. Rozšíření George o více transakcí a událostí (formát `udalosti` už je).
4. Notifikace: badge na tlačítku Úkol/Telefon, když dojde nová událost.
5. Zvukové efekty (volitelné, přepínač v Nastavení).
6. Revize `index.html`, když B/C potřebují změnu kontraktu.

### Člen B — příběh a obsah (`js/data.js`)
1. **DEN 2**: scény dle `příběh/den2*.txt` ve formátu `data.js`
   (krátké repliky — max 1–2 věty!).
2. Více variant připomínek odhalujícího obsahu (starý příspěvek se vrátí).
3. Komentáře a lajky doladit, aby reakce publika byly zřetelně rozlišitelné
   mezi bezpečnou / osobní / odhalující volbou.
4. Koncovky dne (více variant závěru podle digitální stopy).
5. Obsah placeholder aplikací (Hudba / Zprávy / Hry / Nastavení) —
   mini-obrazovky místo „Již brzy".

### Člen C — vizuál a assety (`css/style.css`, `js/room.js`)
1. Doladění místnosti a postavy (proporce, stíny, barvy) — den/večer hotové.
2. Výrazy postavy navíc: „překvapení", „nadšené oči" přes CSS třídy.
3. Noc jako třetí podnebí (třída `noc` vedle `vecer`) + plynulé přechody.
4. Výměna placeholder ikon za CC0 pack (Kenney UI Pack / Emotes Pack) —
   struktura `demo/assets/` na to bude připravená.
5. Responzivita: velmi úzké/nízké okno, landscape hint.

## Workflow bez konfliktů

1. Každý větev ze `vlogger-demo`: `feat/a-…`, `feat/b-…`, `feat/c-…`.
2. Commit jen ve svých souborech → pull → merge do `vlogger-demo`.
3. Merge konflikt může vzniknout jen v `README.md`/`UKOLY-TYM.md`
   (řeší ten, kdo mergeuje).