# QA — větev feat/overnight-experience-polish

Automatizovaný průchod hrou (headless Edge, kopie `demo/` + testovací skript, zdrojové soubory beze změny).
Výsledek: **žádná závažná chyba, v kódu hry nebyla provedena žádná oprava.**

## Co se v této větvi změnilo

- **Hudba podle části dne** — hudba se přepíná podle času scény (`hudbaPodleCasti`, `js/hudba.js`).
- **Panel a pokoj v nízkých oknech** — kompaktnější panel a pokoj výš, postava zůstává viditelná (`css/vylepseni-webu.css`).
- **Nové finále** (`js/finale.js`, `css/finale.css`, `#finale`) místo karty závěru:
  - časová osa dnů 1–7 se všemi stopami a volbami, které je způsobily (rozbalitelné „Proč to záleží“),
  - graf sledujících po dnech + sloupce prozrazených věcí,
  - propojení stop do čtyř skupin (Kdo jsi / Kde tě najít / Kdy a jak žiješ / Kdo je kolem) a věty o tom, co jde poskládat,
  - epilog (jeden ze čtyř), krátká reflexe „Pro tebe“ a 5 otázek pro společný rozbor,
  - tlačítko „Přeskočit animaci“, `prefers-reduced-motion` (hotovo hned, tlačítko skryté), tisk/PDF (rozbalí detaily), „Hrát znovu“ s potvrzením.
- **Oprava `?konec`** (DEV zkratka s ukázkovou stopou), **neutrální texty epilogů** (bez moralizování).
- **Přejmenování** `demo/index.html` → `demo/spark.html`.

## Jak se testovalo

Skripty jsou ve scratchpadu (`...\scratchpad\qa2\`: `common.js`, `run_play.js`, `run_ui.js`, `gen.py`, `batch.py`, `persist.py`); po vyčištění temp zmizí.
Kopie `demo/` dostane na konec `spark.html` testovací skript, Edge běží s `--allow-file-access-from-files`, aby šel číst DOM telefonu v iframe.

- **Den 1**: skutečné klikání v telefonu v iframe (odemknout, banner, foto/komentář/zprávy, formulář, závěr dne) → skutečná zpráva `den1-hotovo`.
- **Dny 2–7**: skutečné klikání v telefonu (banner → aplikace → volba → „Pokračovat“), hra pak dostane skutečné `scena-volba` / `scena-dal`.
  Všech 30 telefonních scén v každém běhu prošlo reálným UI, fallback na syntetickou zprávu nebyl potřeba ani jednou.
  Večerní scéna dne 1 a závěr (den 10) jdou přes `#panel-volby > *` a `#btn-dalsi`.
- Volby se řídí cílem pro každý den (H/L sledující × H/L stopa, nebo náhodně), aby se vynutily všechny varianty dnů a epilogy.
- Hlídáno: `window.onerror`, `unhandledrejection` (host i telefon), `console.error`; viditelný text po každé volbě
  (hledá změny počtu sledujících, slova o stopě, „Kč“); změna čísla sledujících v horní liště po volbě.

## Projité cesty (26 kompletních běhů, 1 144 voleb, od dne 1 po finále)

Sloupce: cíl pro dny 1–7 (první písmeno sledující, druhé stopa, R = náhodně) · interní ID dnů 2–7 · epilog · sledující / kumulativní stopa na konci.

| Běh | Cíl dne 1–7 | Dny 2 · 3 · 4 · 5 · 6 · 7 (ID) | Epilog | Sled. / stopa |
|---|---|---|---|---|
| uHH | HH HH HH HH HH HH HH | 2 · 6 · 11 · 15 · 19 · 23 | Zrcadlo | 322 / 32 |
| uHL | HL HL HL HL HL HL HL | 5 · 7 · 12 · 18 · 22 · 26 | Tichý proud | 87 / 0 |
| uLH | LH LH LH LH LH LH LH | 2 · 8 · 13 · 17 · 21 · 25 | Zrcadlo | 127 / 34 |
| uLL | LL LL LL LL LL LL LL | 3 · 9 · 14 · 18 · 22 · 26 | Tichý proud | 10 / 0 |
| alt0 | HH HL LH LL HH HL LH | 2 · 7 · 11 · 18 · 19 · 24 | Zrcadlo | 144 / 24 |
| alt1 | HL LH LL HH HL LH LL | 5 · 6 · 12 · 15 · 20 · 23 | Zrcadlo | 165 / 15 |
| alt2 | LH LL HH HL LH LL HH | 2 · 9 · 13 · 18 · 21 · 26 | Stále tam | 76 / 21 |
| alt3 | LL HH HL LH LL HH HL | 3 · 8 · 12 · 15 · 20 · 23 | Zlatý úsvit | 140 / 10 |
| r0 | LL R LL LL R R HL | 3 · 9 · 14 · 18 · 21 · 26 | Tichý proud | 40 / 4 |
| r1 | HL R LL R HL HH LL | 5 · 7 · 12 · 15 · 20 · 23 | Zlatý úsvit | 149 / 6 |
| r2 | LH HL HH R HH R LL | 2 · 9 · 11 · 18 · 21 · 26 | Stále tam | 83 / 17 |
| r3 | LL R HL R HH R HH | 3 · 8 · 12 · 15 · 19 · 23 | Zrcadlo | 217 / 17 |
| r4 | HH HH HL HL R HH LL | 2 · 6 · 12 · 16 · 19 · 23 | Zrcadlo | 189 / 18 |
| r5 | LH LL R HL R HL LH | 2 · 9 · 13 · 18 · 21 · 26 | Stále tam | 71 / 20 |
| r6 | LL HH HH LL LH LL R | 3 · 8 · 11 · 18 · 21 · 26 | Zlatý úsvit | 99 / 10 |
| r7 | HH LH LH HL R LH HH | 2 · 8 · 13 · 18 · 21 · 25 | Zrcadlo | 99 / 26 |
| r8 | HH R HH LL HH LH LL | 2 · 6 · 11 · 16 · 19 · 23 | Zrcadlo | 199 / 23 |
| r9 | HH HH HH HL HL HH LL | 2 · 6 · 11 · 16 · 20 · 23 | Zrcadlo | 181 / 19 |
| r10 | LL LL LL HH R HL LH | 3 · 9 · 14 · 17 · 21 · 26 | Tichý proud | 64 / 12 |
| r11 | LH HH LH LH HH LL HH | 2 · 8 · 13 · 17 · 19 · 26 | Zrcadlo | 121 / 29 |
| r12 | HL HL HH HH HH LL LL | 5 · 7 · 11 · 15 · 19 · 24 | Zrcadlo | 213 / 14 |
| r13 | HL R HL LL R HL HL | 5 · 6 · 12 · 16 · 19 · 24 | Zlatý úsvit | 146 / 5 |
| r14 | LL LL HH LL LL HL HH | 3 · 9 · 13 · 18 · 22 · 26 | Tichý proud | 46 / 6 |
| r15 | LH R LH HH HL HL LL | 2 · 9 · 13 · 17 · 22 · 26 | Stále tam | 66 / 17 |
| rand1 | R R R R R R R | 4 · 6 · 11 · 15 · 19 · 23 | Zrcadlo | 277 / 20 |
| rand2 | R R R R R R R | 3 · 9 · 13 · 17 · 22 · 25 | Tichý proud | 74 / 11 |

**Pokrytí variant:** všech 24 variant dnů 2–7 (ID 2–5, 6–9, 11–14, 15–18, 19–22, 23–26) bylo hrou dosaženo aspoň jednou; den 10 (závěr) vždy, všech 26 běhů bez výjimky.
**Epilogy dosažené skutečnou hrou:** Zlatý úsvit 4×, Zrcadlo 12×, Tichý proud 6×, Stále tam 4× — všechny čtyři jsou dosažitelné.
Zobrazený epilog se ve všech 26 bězích shoduje s podmínkou ze stavu (`ZAVER.finale.epilogy`; práh 90 sledujících, kumulativní stopa 13).
Ve finále: 7 položek osy, 1 graf, 4 skupiny (u čistého profilu 0 — je tam věta „nic osobního“), 5 otázek, žádné `undefined`/`NaN`; po „Přeskočit“ jsou všechny kroky viditelné.

## Další ověření

| Oblast | Výsledek |
|---|---|
| Uložení uprostřed dne (den 4, scéna 3) → úvod „Pokračovat · jméno, Den 4“ → stejný stav → dohráno do finále | OK |
| Uložení po volbě (režim „reakce“, den 3) → Pokračovat přeskočí na další scénu → dohráno | OK (výsledek předchozí volby se už neukáže znovu — záměr) |
| Uložení na začátku dne 1 → Pokračovat | OK |
| Uložení v závěru → Pokračovat → rovnou se otevře finále | OK |
| Úvod: výběr zařízení, Nastavení, Jak hrát, Pro lektory, Nová hra (jméno, vzhled), prolog (4 kroky), návod se šipkami (5 kroků včetně zkušebního oznámení), Menu → Návod se šipkami | OK |
| Telefon: Sparkgram, Zprávy, Fotoaparát, Galerie, Kalendář, SparkBook, SnapSpark, tutorial (Jak to funguje) | OK |
| Host aplikace: George (obsahuje Kč, obchod), Hudba (3 skladby), Nastavení (přepínače), Hry | OK |
| Minihry Lajky déšť a Troll lovec: spuštění, hra do konce (obrazovka s výsledkem), přerušení zavřením aplikace / přepnutím aplikace | OK, nic nezůstalo běžet |
| `window.onerror` / `unhandledrejection` / `console.error` | 0 zachycených ve všech během (hra, aplikace, persistence) |
| Pravidlo: sledující a stopa po jednotlivých volbách | Po žádné volbě se neukázal přírůstek sledujících ani slovo o stopě; číslo v horní liště se po volbě nemění (zpožděné, mění se při startu dne) |
| Pravidlo: peníze jen v George | „Kč“ se mimo George neobjevilo |
| DEV cheaty | `devskip` panel, `?den=2/7`, `?konec` fungují a jsou označené „DEV CHEAT — ODSTRANIT“; `HRA.dev.skokNaDen` zvládne všech 24 variant dnů |
| `prefers-reduced-motion` ve finále | OK (hotovo okamžitě, „Přeskočit“ skryté) |

## Nalezené chyby

Žádné závažné. Nic nebylo opraveno.

## Zůstává otevřené (kosmetické / úklid)

- **1920×1080:** vedle pokoje je prázdný přerušovaný panel „Telefon leží na stole. Klikni na ikonu telefonu.“; hlavní menu na úvodu je vlevo od středu (panel pro telefon se na úvodní obrazovce nezobrazuje, ale pódium stojí na stejném místě). Funkčně v pořádku.
- **DEV cheaty před finálem odstranit** (`devskip`, `?den=N`, `?konec` v `demo/js/engine.js`). Poznámka: `DEV-CHEATS-ODSTRANIT.md` pořád uvádí `index.html?den=3` / `index.html?konec`, soubor se po přejmenování jmenuje `spark.html`.
- Cheat `devskip` → „Další scéna“ při každém volání schová `#overlay-zaver`, takže po posledním dni karta závěru zmizí (jen DEV).
- **Starý kód karty závěru** (`#overlay-zaver`, `#report`, `js/report.js` — `otevriReport` se přesměruje na finále, ale samostatný report zůstává jako záloha; `report.js` dodává i `REPORT.PRAVIDLA` pro finále, takže ho nelze jen tak smazat).
- Před finálem odstranit i zálohu staré karty, až se potvrdí, že finále stačí.
- Minihra Troll lovec: můj syntetický `pointerdown` na „trollech“ dal z 25 pokusů 1 bod — pravděpodobně se počítají jen trollové, kteří jsou právě „venku“; nejde o chybu, jen se to nedalo ověřit automaticky (hra se spustí, doběhne a ukončí správně).
- Pokračování z uloženého režimu „reakce“ nezobrazí znovu text výsledku poslední volby (záměr v kódu).

## Snímky obrazovky

Začátek hry (úvod s menu, první scéna dne 1 s postavou a panelem):

| 390×844 | 1920×1080 |
|---|---|
| ![úvod 390](docs/qa-overnight/start-390x844-uvod.png) | ![úvod 1920](docs/qa-overnight/start-1920x1080-uvod.png) |
| ![hra 390](docs/qa-overnight/start-390x844-hra.png) | ![hra 1920](docs/qa-overnight/start-1920x1080-hra.png) |

Finále:

- 390×844: [horní část](docs/qa-overnight/finale-390x844-top.png), [osa s otevřeným dnem](docs/qa-overnight/finale-390x844-osa-otevrena.png), [graf](docs/qa-overnight/finale-390x844-graf.png), [spojování stop](docs/qa-overnight/finale-390x844-spojovani.png), [spojování 2](docs/qa-overnight/finale-390x844-spojovani2.png), [reflexe a otázky](docs/qa-overnight/finale-390x844-reflexe.png)
- Epilogy 390×844: [Zlatý úsvit](docs/qa-overnight/finale-390x844-epilog1.png), [Zrcadlo](docs/qa-overnight/finale-390x844-epilog2.png), [Tichý proud](docs/qa-overnight/finale-390x844-epilog3.png), [Stále tam](docs/qa-overnight/finale-390x844-epilog4.png)
- 1920×1080: [horní část](docs/qa-overnight/finale-1920x1080-top.png), epilogy [1](docs/qa-overnight/finale-1920x1080-epilog1.png), [2](docs/qa-overnight/finale-1920x1080-epilog2.png), [3](docs/qa-overnight/finale-1920x1080-epilog3.png), [4](docs/qa-overnight/finale-1920x1080-epilog4.png)

Postava v nízkých oknech: [390×844](docs/qa-overnight/postava-390x844.png), [390×664 před](docs/qa-overnight/postava-390x664-pred.png) / [po](docs/qa-overnight/postava-390x664-po.png), [390×560 po](docs/qa-overnight/postava-390x560-po.png), [1920×1080](docs/qa-overnight/postava-1920x1080.png).
