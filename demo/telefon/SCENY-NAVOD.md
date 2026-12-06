# Návrhy telefonních scén (dny 2–7)

Každá scéna dnů 2–7 se hraje v telefonu jako den 1: přijde oznámení → otevře se aplikace →
hráč vybere. Pro každou scénu (podle `id` ze `js/data*.js`) je tu jeden návrh v
`telefon/sceny-denN.js`: `Object.assign(window.TSCENY, { "<id scény>": {...}, ... })`.
Texty scén, voleb, výsledků ani dopady se NEMĚNÍ. Měníš jen to, jak se volba v telefonu odehraje.

## Společné
- `typ`: `"kamera"` | `"chat"` | `"komentar"` | `"panel"` — vyber podle toho, co scéna je
  (focení / zpráva od člověka / komentář pod postem / nabídka, upozornění, seznam).
  Mix: kamera aspoň u ~40 % scén, jinak chat / komentář / panel.
- `banner`: `{ icon: "📸", text: "…" }` — krátké oznámení (do 80 znaků, česky, přívětivě,
  druhá osoba; začíná kdo píše, např. „Ben: …", „Sparkgram: …"). Banner NESMÍ prozradit dopad volby
  (žádná čísla sledujících, žádné slovo o stopě, rizicích ani „bezpečné/nebezpečné").
- Texty v přívětivém, srozumitelném jazyce pro mladé hráče, česky, bez anglicismů, s diakritikou.
- Přesně 1 návrh na scénu. Žádná scéna nesmí chybět.

## kamera
```js
"id-sceny": { typ: "kamera", mist: "kuchyn",
  banner: { icon: "📸", text: "…" },
  hint: "Krátká věta nad scénou, co má hráč udělat.",
  objekty: [ { volba: "id-volby", emoji: "🥐", label: "croissant na talíři", x: "26%", y: "70%" }, … ] }
```
- `mist`: pokoj, kuchyn, skola, chodba, autobus, ulice, park, kavarna, studio, jidelna, hriste, vecer
  (vyber podle děje scény a času; scény v jednom dni ať nejsou všechny stejné).
- `objekty`: PŘESNĚ jeden předmět pro každou volbu scény (2–5), `volba` = id volby. Každý předmět je klikací a
  má `emoji` (právě jedno emoji) a `label` (text 3–40 znaků, nahlas popisuje, co hráč dělá/fotí;
  je vždy vidět). ŽÁDNÉ ozdobné emoji bez textu a žádná `decor`.
- Předmět musí odpovídat volbě (čti `text`, `vysledek`, `post` volby). I volba bez fotky (např. „Neodpovíš",
  „Smazat") má předmět (např. „vypnutý telefon", „tlačítko Smazat").
- Souřadnice `x` 14–86 %, `y` 30–82 %; předměty se nesmí překrývat: mezi dvěma musí být rozdíl
  ve `x` aspoň 24 % nebo v `y` aspoň 20 %. Rozlož je přirozeně (stůl dole, okno nahoře…).
- U voleb s `post` se po poklepání ukáže náhled fotky s popiskem a tlačítko „Zveřejnit".

## chat
```js
"id-sceny": { typ: "chat", od: "Ben", podtitul: "kamarád",
  banner: {…},
  zpravy: ["První bublina", "Druhá bublina"],          // 1–3 krátké příchozí zprávy (do 90 znaků)
  odpoved: { "id-volby": "Moje věta jako bublina" },   // volitelné: první osoba, do 70 znaků
  reakce:  { "id-volby": "Odpověď druhé strany" } }    // volitelné, krátké
```
- `od` je jméno kontaktu: Ben, Máma, Táta, Terka, Dan, Nela, @mika.v, @studio.sedm, troll_kringe,
  Levandule o.s., Upozornění … (jména ze scény; neznámé jméno dostane vygenerovaný avatar).
- Zprávy vycházejí z `text` scény (přeformuluj do krátkých bublin; nezměň smysl a fakta).
- Volby (`text` z dat) se hráči ukážou jako tlačítka pod chatem — `odpoved` jen zpestří bublinu.

## komentar
```js
"id-sceny": { typ: "komentar", od: "@cizi_ucet_882", text: "Poznávám tuhle ulici…",
  post: { emoji: "🪟", caption: "Výhled z okna" },   // volitelné: o jaký příspěvek jde
  banner: {…}, odpoved: { "id-volby": "Moje odpověď pod komentářem" } }
```

## panel
```js
"id-sceny": { typ: "panel", app: "instaspark", nadpis: "Sledující pro tebe", uvod: "Krátký text.",
  radky: [ { emoji: "🙂", text: "@user_8f3k", tag: "nový" }, … ],   // volitelné, max 5 řádků
  banner: {…} }
```
- `app`: instaspark | sparkbook | snapspark | zpravy. Karta s volbami (jako ve dni 1 „Sledovat zpět").

## Kontrola
`python -X utf8 -I <scratchpad>/qa_validate.py` (cesta v zadání) vypíše chyby: chybějící scény, špatné
objekty/souřadnice, překryvy, neznámé `mist`/`typ`, prázdné texty. Musí skončit „OK".
