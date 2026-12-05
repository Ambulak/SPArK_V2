# TEAM_TASKS.md — rozdělení práce pro 4 členy (fáze 2)

Projekt: **Vlogger Go Life** (demo v `demo/`, repozitář
https://github.com/Ambulak/SPArK_V2.git). Hra: portrait dioramata pokoje
+ telefon s aplikacemi; hráč roste jako vlogger a rozhoduje, co zveřejní —
osobní obsah = víc sledujících, ale skrytá digitální stopa.

**Aktuální stav na `main` (81e5af7)** — na čem tento plán staví:
- `js/data.js` — Den 1–3 + finále (interní ID 1–10), 4 verze dne 2 i dne 3,
  routing (`ROUTING.poDni`), `ZAVER.finale` (4 epilogy), `POMOCNA` (index stopy),
  Zprávy, Hudba, MINIGRA, GEORGE (milníky 10/25/50/75/100/150).
- `css/style.css` + `js/room.js` — den/večer/noc, výrazy postavy
  (`.nadsene`, `.prekwapeni`), interaktivní pokoj (kočka/rostlina/plakát/monitor),
  konfety, `.zaver-*` styly, responzivita <620px.
- `js/zvuk.js` — `window.ZVUK = { init, play(jmeno), vypniZapni(zap), jeZaply(), podnebi(p) }`,
  WebAudio SFX + ambient, bez side-effects, vypnuto defaultně.
- `js/minihry.js` — `window.MINIHRA2` („Troll lovec"), odměna +1 za 50 bodů, max +3.
- `js/engine.js` + `index.html` — smyčka Den 1→3→finále (fallback `DNY[10]`),
  localStorage, mini-aplikace, notifikace, debug kontrakt `window.HRA`.
- **Ještě neexistuje:** script tagy pro `zvuk.js`/`minihry.js` v `index.html`,
  finální overlay z `ZAVER.finale`, napojení `.nadsene`/`.prekwapeni`/`.noc`
  v enginu, živé komentáře. To je práce člena 4 (integrace).

---

## Společná pravidla (platí pro všechny)

1. **Nikdo nemění `main` přímo.** Každý pracuje ve své větvi
   (`git checkout -b <svuj-branch>` z aktuálního `main`).
   *(Pokud se tým namísto větví dohodne na přímé práci na `main` jako
   dosud, vynechá se tento bod a platí bod 2 pro předávání změny.)*
2. Změny se předávají **pull requestem** do `main`; merguje pouze
   **integrátor (člen 4)**, v pořadí dole v tomto dokumentu.
3. **Nemaže cizí práci** — žádný cizí soubor, ID, třídu nebo kontrakt
   nemá mazat ani přepisovat bez domluvy.
4. Před změnou **sdíleného souboru** (`README.md`, `UKOLY-*.md`,
   `příběh/`, contracty `window.*`, CSS třídy, DOM ID) se nejdřív domluv
   s integrátorem (PR popis + zpráva týmu).
5. Hra musí **běžet po otevření přímo z disku** (`file://`, dvojité
   kliknutí na `index.html`): žádný build, žádné npm, žádná síť, žádné
   dependency.
6. Veškerý text hry je **česky**, krátký: max 1–2 věty na řádek.
7. Před pushem: `git pull --rebase origin main` (kdyby integrátor
   něco sloučil). Commity malé, jeden commit = jedna věc.
8. Vlastnictví souborů je **exkluzivní** — kdo soubor vlastní, ten do něj
   píše; ostatní ho jen čtou a požádají vlastníka o změnu.

---

## Člen 1 — Grafika: místnost, postava, prostředí

**Cíl a výstup:** výrazně kvalitnější a propracovanější vzhled pokoje,
postavy a prostředí podle vizuální reference (link/obrázek vloží integrátor
do zadání PR). Výstup =yleslené SVG + CSS animace v existujících souborech.

**Soubory, které upravuje:**
- `demo/css/style.css`
- `demo/js/room.js`
- `demo/assets/` (nová grafika — obrázky, CC0 packy)

**Soubory, kterým se vyhýbá:** `demo/index.html`, `demo/js/engine.js`,
`demo/js/data.js`, `demo/js/zvuk.js`, `demo/js/minihry.js`, `README.md`.

**Podúkoly:**
1. Prokreslit SVG pokoje podle reference — proporce, vrstvy, hloubka, stíny.
2. Postava: doladit tvary + přidat další výrazy nad stávající
   `.nadsene`/`.prekwapeni` (např. `.smutny`, `.unaveny`, `.decidovany`).
3. Podnebí: den / večer / **noc** (`.noc` už v CSS existuje — doladit
   přechody, hvězdy, noční overlay) + ranní varianta podle `cas` scény.
4. Animace „juice": reakce postavy (skok + jiskry), kočka (ocas, klik),
   konfety, přechody scén — plynulé, bez blikání.
5. Responzivita: velmi úzké/nízké okno, landscape hint; otestovat na
   360px, 768px a desktopu.

**Hotovo když:** pokoj vypadá „premiérově" podle reference na mobilu i
desktopu; noc/ranní přechod funguje; žádný rozpad layoutu; CSS je
balancní clean (žádné rozbité bloky); výrazy postavy se dají zapnout
třídou na `#mistnost`.

**Git větev:** `grafika-mistnost`

**Prompt pro člena 1 (vložit do své Claude instance):**
> Pracuješ na repozitáři https://github.com/Ambulak/SPArK_V2.git (složka
> `demo/`) — česká webová hra „Vlogger Go Life" (portrait: diorama pokoje
> + telefon s aplikacemi). Hra běží z `file://` — žádný build, npm, síť.
> Tvůj úkol: **grafika pokoje, postavy a prostředí** podle vizuální
> reference, kterou ti dodá integrátor (vlož ji do zadání). Uprav POUZE
> `demo/css/style.css`, `demo/js/room.js` a novou grafiku v `demo/assets/`.
> NESMÍŠ měnit `index.html`, `js/engine.js`, `js/data.js`, `js/zvuk.js`,
> `js/minihry.js`, `README.md`. Pracuj na větvi `grafika-mistnost`
> (z aktuálního `main`), nemazej cizí práci, existující contracty zachovej:
> SVG ID (`#postava`, `#postava-hlava`, `#postava-oci`, `#postava-jiskry`,
> `#monitor-displej`, `#kruzovkova-svetla`, `#kocka-ocas`), stavové třídy
> na `#mistnost` (`.vecer`, `.noc`, `.react`, `.sad`, `.nadsene`,
> `.prekwapeni`) a `window.HRA` debug kontrakt. Podúkoly: (1) prekreslit
> SVG pokoje podle reference, (2) přidat výrazy postavy (`.smutny`,
> `.unaveny`, `.decidovany`), (3) doladit den/večer/noc + ranní variantu,
> (4) animace — reakce postavy, kočka, konfety, přechody, (5) responzivita
> 360/768/desktop + landscape hint. Hotovo když: vzhled odpovídá referenci,
> přechody podnebí fungují, layout se nerozpadá, CSS je balancní clean.
> Komituj po menších krocích, před pushem `git pull --rebase origin main`,
> commit messages ukonči trailerem `Co-Authored-By: Claude Code
> <noreply@anthropic.com>`. Na konci vytvoř pull request do `main`
> s popisem, co jsi změnil a které třídy/ID si engine může volat.

---

## Člen 2 — Herní rozhraní: lišta, ikony, telefon, aplikace

**Cíl a výstup:** propracované UI hry — horní lišta (den · úkol · čísla),
spodní dok s 3 kulatými ikonami, telefon se 6 aplikacemi (Sparkgram feed,
George transkace, Zprávy, Hudba, Hry, Nastavení) a script tagy pro nové
moduly. Výstup = `index.html` + nový `demo/css/ui.css`.

**Soubory, které upravuje:**
- `demo/index.html`
- `demo/css/ui.css` (NOVÝ soubor — solely yours)

**Soubory, kterým se vyhýbá:** `demo/css/style.css` (člen 1),
`demo/js/room.js` (člen 1), `demo/js/data.js` (člen 3),
`demo/js/engine.js` (člen 4), `demo/js/zvuk.js`, `demo/js/minihry.js`
(člen 4 — jen je načte), `README.md`.

**Podúkoly:**
1. Horní lišta: den · název · úkol + chip pro sledující/stopu (animace
   +/− při volbě — engine volá `animujChip`, ty dodáš CSS).
2. Dolní dok: 3 kulatá tlačítka (`.ikona[data-dok="telefon|ukol|menu"]`)
   + mřížka aplikací v telefonu (`.ap-btn[data-app="…"]`) — doladit
   design, stíny, aktivní stav.
3. Sparkgram: feed příspěvků (emoji + caption +laiky), komentáře pod
   posty, placeholdery pro živé komentáře (engine je napojí).
4. George: zůstatek, seznam transakcí, badge notifikace
   (`#ap-george-badge`, `#ap-zpravy-badge`) — styly + animace.
5. Zprávy / Hudba / Hry / Nastavení: jednotný design mini-obrazovek
   (sekce `.msg-*`, `.hud-*`, `.hry-*`, `.nst-*` už v `style.css` jsou —
   nepřepisuj je, jen je v `ui.css` doplň).
6. **Script tagy**: přidat do `index.html` `<script src="js/zvuk.js">`
   a `<script src="js/minihry.js">` (za `room.js`, před `engine.js`)
   + `<link>` na `ui.css` (až po `style.css`).

**Hotovo když:** všech 6 aplikací se otevírá z `file://`; `zvuk.js` a
`minihry.js` se v `index.html` načítají (pořadí: room → data → zvuk →
minihry → engine); `ui.css` se načte po `style.css`; badge a chip animace
mají CSS; na 360px i desktopu nic nepřetéká.

**Git větev:** `ui-rozhrani`

**Prompt pro člena 2 (vložit do své Claude instance):**
> Pracuješ na repozitáři https://github.com/Ambulak/SPArK_V2.git (složka
> `demo/`) — česká webová hra „Vlogger Go Life" (portrait: pokoj + telefon
> s 6 aplikacemi). Běh z `file://`, žádný build/npm/síť. Tvůj úkol:
> **herní rozhraní** — horní lišta, dok, telefon, Sparkgram, George a
> mini-aplikace. Uprav POUZE `demo/index.html` a vytvoř/ns `demo/css/ui.css`.
> NESMÍŠ měnit `css/style.css`, `js/room.js`, `js/data.js`, `js/engine.js`,
> `js/zvuk.js`, `js/minihry.js`, `README.md`. Větev: `ui-rozhrani` z
> aktuálního `main`. Zachovej stávající ID/třídy, na které sáhl engine:
> `#mistnost`, `#telefon`, `.ap-btn[data-app="…"]`, `.ikona[data-dok="…"]`,
> `#ap-george-badge`, `#ap-zpravy-badge`, `#app-obsah`, `#panel`,
> `#postava*`, `#monitor-displej`. Podúkoly: (1) horní lišta + chip
> sledující/stopa, (2) dok + mřížka aplikací, (3) Sparkgram feed
> (příspěvky,laiky, komentáře), (4) George (zůstatek, transakce, badge),
> (5) design Zpráv/Hudby/Hry/Nastavení (doplň existující `.msg-*`,
> `.hud-*`, `.hry-*`, `.nst-*` sectionly, nepřepisuj), (6) přidej do
> `index.html` script tagy `js/zvuk.js` a `js/minihry.js` (po `room.js`,
> před `engine.js`) a `<link>` na `ui.css` až po `style.css`. Hotovo
> když: všech 6 aplikací funguje z `file://`, moduly se načítají, nic
> nepřetéká na 360px. Commit messages ukonči `Co-Authored-By: Claude Code
> <noreply@anthropic.com>`, před pushem `git pull --rebase origin main`,
> nakonec pull request do `main`.

---

## Člen 3 — Herní logika a krátký příběh

**Cíl a výstup:** kompletní příběh od Dne 1 po finále — rozhodnutí o
zveřejňování, počet sledujících, komentáře a následky digitální stopy.
Výstup = vylepšený `demo/js/data.js` (scénáře, routing, epilogy, zprávy,
George, hudba, minihra).

**Soubory, které upravuje:**
- `demo/js/data.js` (JEN tento)

**Soubory, kterým se vyhýbá:** cokoli jiného — `index.html`, `engine.js`,
`style.css`, `room.js`, `zvuk.js`, `minihry.js`, `README.md`.

**Podúkoly:**
1. Doladit stávající scénáře (Dny 1–3, finále, ID 1–10): texty (max
   1–2 věty), čísla, vyvážení — všech 8 her (4 verze dne 2 + 4 dne 3).
2. Ověřit dosažitelnost: všechny 4 verze dne 3 i všech 4 epilogů
   (Zlatý úsvit / Zrcadlo / Tichý proud / Stále tam) — Python simulace
   všech cest (skript v temp adresáři, spuštění `python -I`).
3. Nové Zprávy a notifikace (podmínkové podle dne/stopy/fanoušků).
4. George: milníky + provize z lajků (`castkaZaLajky`), transakce.
5. Routing zdokumentovaný v hlavičce `data.js` (mapa ID, prahy,
   kontrakt finále pro člena 4).
6. Sken rozbitých řetězců (C1 znaky, anglická slova v českých větách)
   a jejich oprava.

**Hotovo když:** Python QA projde (balance 0, C1 znaků 0, duplicitní ID 0);
simulace ukáže všech 4 verze + 4 epilogy dosažitelné; hra je prožitelná
Den 1→2→3→finále; hlavička `data.js` obsahuje aktuální tabulku routingu
a kontrakt `ZAVER.finale`.

**Git větev:** `logika-pribeh`

**Prompt pro člena 3 (vložit do své Claude instance):**
> Pracuješ na repozitáři https://github.com/Ambulak/SPArK_V2.git (složka
> `demo/`) — česká webová hra „Vlogger Go Life". Běh z `file://`, žádný
> build/npm/síť. Tvůj úkol: **herní logika a příběh**. Uprav POUZE
> `demo/js/data.js`. NESMÍŠ měnit nic jiného (žádný `index.html`,
> `engine.js`, CSS, `zvuk.js`, `minihry.js`, README). Větev:
> `logika-pribeh` z aktuálního `main`. Contracty, které MUSÍŠ zachovat:
> `window.DNY` (scény: `{id, cas, nazev, ukol, text: string|(stav)=>string,
> volby:[{id, text, popis, sledujici, laiky, stopa, footprint, vysledek,
> komentar:[{uzivatel,text}], post:{emoji,caption}|null}]}`),
> `window.ROUTING.poDni`, `window.ZAVER` (+`.finale` s `kroky` a `epilogy`
> s `podminka(stav)`), `window.POMOCNA` (index stopy — `denniStopa`,
> `kumulativniStopa`), `window.ZPRAVY`, `window.GEORGE`, `window.HUDBA`,
> `window.MINIGRA`. Interní ID: 1=Den 1, 2–5=Den 2 (Zrcadlo/Ticho/Horečka/
> Rámec), 6–9=Den 3 (hvězda/Rámec/Zrcadlo/Ticho), 10=finále „Stopa".
> Podúkoly: (1) doladit texty a čísla všech scén, (2) Python simulace
> dokaž dosažitelnost 4 verzí dne 3 a 4 epilogů, (3) přidat podmínkové
> Zprávy, (4) doladit George milníky/provize, (5) aktualizovat hlavičku
> (mapa ID, prahy, kontrakt finále), (6) scan + oprava rozbitých
> řetězců (C1 znaky U+0080–U+009F, anglictina v ceskych vetach).
> QA skript piš do temp adresáře a poustej `python -I`. Commit messages
> ukonči `Co-Authored-By: Claude Code <noreply@anthropic.com>`, před
> pushem `git pull --rebase origin main`, pak pull request do `main`.

---

## Člen 4 — Integrace (INTEGRÁTOR)

**Cíl a výstup:** propojení všech částí, spuštění hry, ukládání postupu,
kontrola zobrazení a finální spojení práce. Výstup = `engine.js` +
udržované `zvuk.js`/`minihry.js` + aktuální `README.md` + sloučené PR.

**Soubory, které upravuje:**
- `demo/js/engine.js`
- `demo/js/zvuk.js`, `demo/js/minihry.js` (údržba/napojení)
- `demo/README.md`, `UKOLY-TYM.md`, `UKOLY-4-AGENTU.md` (dokumentace)

**Soubory, kterým se vyhýbá:** `demo/css/style.css`, `demo/js/room.js`
(člen 1), `demo/index.html`, `demo/css/ui.css` (člen 2),
`demo/js/data.js` (člen 3) — změny v nich zadává přes PR popis / domluvu.

**Podúkoly:**
1. **Finální overlay „Stopa"** z `window.ZAVER.finale` (kroky: timeline
   scroll → odhalení stopy → zpráva → epilog → end karta); v
   `ROUTING.poDni[6..9]` přepnout návratovou hodnotu na `"zaver"`.
2. Napojit výrazy postavy: `.nadsene`/`.prekwapeni` podle typu volby,
   `.noc` podle `cas` scény (h ≥ 21), stávající `.react`/`.sad`/`.vecer`.
3. Živé komentáře Sparkgramu (`LIVE_KOMENTARE`) — engine je vsune do
   placeholdedu v feedu (contract s členem 2).
4. Napojit `window.ZVUK`: `init()` na první klik, přepínač zvuku v
   Nastavení (`_nastaveni.zvuk`), ambient podle podnebí; napojit
   `window.MINIHRA2` v aplikaci Hry (druhé tlačítko vedle „Lajky déšť",
   odměna do stavu).
5. localStorage: uložit/načíst/postoupovat (stávající `ulozHru`/
   `pokracovat` rozšířit o finále), restart hry.
6. **Merge všech PR** v pořadí níže + finální smoke test: celá hra
   Den 1→2→3→finále z `file://`, všech 8 her, všech 4 epilogů, se
   zvukem i bez, s oběma minihrami; aktuální `README.md`.

**Hotovo když:** hra je kompletně hratelná z `file://` (finální overlay,
zvuk, 2 minihry, live komentáře, uložení); všech 4 epilogů dosažitelných;
README aktuální; všechny PR sloučené v pořadí.

**Git větev:** `integrace`

**Prompt pro člena 4 (vložit do své Claude instance):**
> Pracuješ na repozitáři https://github.com/Ambulak/SPArK_V2.git (složka
> `demo/`) — česká webová hra „Vlogger Go Life". Běh z `file://`, žádný
> build/npm/síť. Jsi **integrátor**. Tvůj úkol: propojit graphics (člen 1:
> `style.css`+`room.js`), UI (člen 2: `index.html`+`ui.css`), data
> (člen 3: `data.js`) a moduly zvuk/hry (`zvuk.js`, `minihry.js` —
> contracty `window.ZVUK = {init, play, vypniZapni, jeZaply, podnebi}` a
> `window.MINIHRA2`). Upravuj POUZE `demo/js/engine.js`, `demo/js/zvuk.js`,
> `demo/js/minihry.js`, `README.md` a `UKOLY-*.md`; ostatní soubory
> nemazej ani nepřepisuj — potřebné změny zadávej vlastníkům. Větev:
> `integrace` z aktuálního `main`. Podúkoly: (1) finální overlay z
> `ZAVER.finale` (kroky + epilogy podle `podminka(stav)`; v `poDni[6..9]`
> vrátit `"zaver"`), (2) výrazy postavy `.nadsene`/`.prekwapeni`/`.noc`
> (h ≥ 21) podle voleb a času scény, (3) live komentáře Sparkgramu
> (`LIVE_KOMENTARE`) do placeholdedu členem 2, (4) napojit `ZVUK`
> (init na první klik, přepínač v Nastavení, ambient podle podnebí) a
> `MINIHRA2` v aplikaci Hry, (5) localStorage rozšířit o finále + restart,
> (6) sloučit PR členů 1–3 (pořadí: data → grafika → UI → integrace) a
> projet smoke test: Den 1→2→3→finále, všech 8 her, 4 epilogy, zvuk zap/
> vyp. Zachovej debug kontrakt `window.HRA`. Commit messages ukonči
> `Co-Authored-By: Claude Code <noreply@anthropic.com>`, před pushem
> `git pull --rebase origin main`.

---

## Pořadí slučování a závislosti

```
PR #1  logika-pribeh   (člen 3)  ── žádná závislost, merguje se první
PR #2  grafika-mistnost (člen 1) ── nezávislé na #1
PR #3  ui-rozhrani      (člen 2) ── až po #1 a #2 (ui.css navazuje na
                                    style.css; script tagy čekají na moduly)
PR #4  integrace        (člen 4) ── POSLEDNÍ, závisí na všech předchozích
```

**Závislosti:**
- Člen 4 potřebuje od člena 2 script tagy (`zvuk.js`, `minihry.js`) a
  placeholdery pro live komentáře; od člena 3 contract `ZAVER.finale`
  a `POMOCNA`; od člena 1 nové výrazy (`.smutny`, `.unaveny`,
  `.decidovany`, `.noc`).
- Člen 2 potřebuje po členem 1 sloučeném `style.css`, aby `ui.css`
  navazoval na finální vizuál.
- Člen 1 a člen 3 jsou na sobě nezávislí — mohou začít a mergovat
  souběžně.

**Integrátor: člen 4.** Pouze on merguje do `main`, pouze on řeší
konflikty (sdílené dokumenty) a pouze on dělá finální smoke test.

**Kontrolní body:**
- Po PR #1: QA skript (balance, C1, simulace cest) projde na `main`.
- Po PR #2: hra se otevře z `file://`, pokoj odpovídá referenci.
- Po PR #3: všech 6 aplikací + zvuk/minihry se načtou (console bez chyb).
- Po PR #4: kompletní hra Den 1→finále, 4 epilogy, 8 her, uložení.