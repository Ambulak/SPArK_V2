# Rozdělení úkolů — tým 2 členů

> **Novinka:** práce se rozděluje i mezi 4 agenty (každý na svém PC) —
> viz [UKOLY-4-AGENTU.md](UKOLY-4-AGENTU.md). Tenhle dokument zůstává
> platný pro práci ve dvou.

Cíl: dva lidé dělají **celou aplikaci**, každý ve svých souborech,
při slučování nevznikají konflikty.
Větev: `main` (demo je v složce `demo/`).

## Vlastnictví souborů (dohoda)

| Soubor | Vlastník | Kdo smí měnit |
|---|---|---|
| `index.html` | **1** (logik) | jen 1; druhý žádá změny |
| `js/engine.js` | **1** (logik) | jen 1 |
| `js/data.js` | **1** (logik) | jen 1 |
| `css/style.css` | **2** (vizuál) | jen 2 |
| `js/room.js` | **2** (vizuál) | jen 2 |
| `README.md`, `UKOLY-TYM.md` | kdokoliv | libovolná úprava, malými commity |

Rozdělení rolí:
- **Člen 1 — logika a obsah**: jak hra FUNGUJE a co ŘÍKÁ
  (engine, data/scénáře, Sparkgram, George, ukládání).
- **Člen 2 — vizuál a pocit**: jak hra VYPADÁ a jak SE HRÁ
  (místnost, postava, animace, CSS, responzivita, ikony).

Pravidlo: **nikdo nemění soubor cizího vlastníka.** Potřebuješ-li změnu
v cizím souboru (nové ID, třída, datová položka), domluv se s druhým
a on ji provede. Tím se předejde konfliktům při mergování.

## Kontrakty mezi soubory

- **1 čte data z `js/data.js`** — formát scény je zdokumentovaný v hlavičce
  `data.js` (text může být řetězec nebo funkce `(stav) => string`).
- **2 vidí ID/třídy v `index.html`** — animace postavy běží na ID
  `#postava`, `#postava-hlava`, `#postava-oci`, `#postava-jiskry`,
  `#monitor-displej`, `#kruzovkova-svetla`, `#kocka-ocas`; stavové třídy
  `[react]` / `[sad]` / `[vecer]` přidává engine na `#mistnost`.
- **Dok (3 kulatá tlačítka)**: `.ikona[data-dok="telefon|ukol|menu"]`;
  aplikace jsou uvnitř `#telefon` jako `.ap-btn[data-app="…"]`.
- **Podnebí**: engine podle času scény (≥ 18:00) přidá na `#mistnost`
  třídu `vecer` → CSS překreslí okno (slunce→měsic), rozsvítí světélka
  a přidá noční overlay. Nové scény stačí mít `cas: "HH:MM"`.
- **Debug kontrakt**: `window.HRA` (stav, startHry, zvol, dalsi, otevriApp,
  otevriTelefon, otevriMenu, prepinUkol…) — člen 1 jej udržuje; člen 2 ho
  můžou použít v konzoli.

## Hotovo (stávající demo)

- [x] Portrait pódium + SVG místnost + postava (2)
- [x] 3 kulatá tlačítka dole: Telefon / Úkol / Menu (2 + 1)
- [x] Telefon s 6 aplikacemi: Sparkgram, George fungují; 4 placeholdery (1)
- [x] Smyčka: úvodní jméno → 2 scény → volby → komentáře/delta/následek
      → připomínka podle stopy → závěr dne s digitální stopou (1)
- [x] Den ↔ večer atmosféra podle času scény (2)
- [x] Reakce postavy: idle, blikání, react (skok+jiskry), sad (chmouř) (2)
- [x] Multi-day engine: `window.DNY` + routing po dni (`window.ROUTING`) (1)
- [x] DEN 2 obsažen ve dvou verzích: „Zrcadlo" (velká stopa) a
      „Ticho" (malá stopa) — podle `příběh/shrnuti.md` (1)
- [x] Ukládání/postup do `localStorage` + tlačítko „Pokračovat ve hře" (1)

## Další úkoly

### Člen 1 — logika a obsah (`js/engine.js`, `js/data.js`, `index.html`)
1. ~~**DEN 2 routing**~~ ✓ hotovo (`window.DNY` + `window.ROUTING.poDni`).
2. ~~**DEN 2 obsah**~~ ✓ hotovo (verze „Zrcadlo" + „Ticho"); zbývá napsat
   verze „Horečka" (v1) a „Rámec" (v2) pro vyšší čísla.
3. ~~Ukládání do `localStorage`~~ ✓ hotovo (+ „Pokračovat ve hře").
4. Více transakcí/událostí v George + notifikace (badge na Úkol/Telefon).
5. Obsah placeholder aplikací (Hudba / Zprávy / Hry / Nastavení) —
   mini-obrazovky místo „Již brzy".
6. Zvukové efekty (volitelné, přepínač v Nastavení).
7. Revize `index.html`, když člen 2 potřebuje změnu kontraktu.

### Člen 2 — vizuál a pocit (`css/style.css`, `js/room.js`)
1. Doladění místnosti a postavy (proporce, stíny, barvy) — den/večer hotové.
2. Výrazy postavy navíc: „překvapení", „nadšené oči" přes CSS třídy.
3. Noc jako třetí podnebí (třída `noc` vedle `vecer`) + plynulé přechody.
4. Výměna placeholder ikon za CC0 pack (Kenney UI Pack / Emotes Pack) —
   struktura `demo/assets/` na to bude připravená.
5. Responzivita: velmi úzké/nízké okno, landscape hint.
6. „Juice": přechody scén, toasty, count-up doladit rytmus.

## Workflow — pracujeme přímo na `main`

1. Před začátkem práce: `git checkout main && git pull`.
2. Commit **jen svých souborů** (člen 1: engine/data/index.html,
   člen 2: style.css/room.js) → `git pull` znovu (kdyby druhý
   stihl pushnout) → `git push`.
3. Málo malých commitů = žádné konflikty. Ke konci dne vždy push.
4. Konflikt nastane jen ve `README.md`/`UKOLY-TYM.md` — solve ten,
   kdo pushuje poslední.