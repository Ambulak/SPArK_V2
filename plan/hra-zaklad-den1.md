# Vlogger Go Life — základní hra (konstrukce, Den 1)

## Kontext
Repo má v `příběh/` kompletní textové skripty (SPArK, vlogger „Sparky", platforma Instaspark), ale žánrovou hru zatím ne. Cíl: postavit **hratelný základ** hry — jednu místnost (pokojíček) se stále viditelnou postavou uprostřed, rozhraním ve stylu *Vlogger Go Viral* a rozhodovací smyčkou. Příběh se teď neřeší — Den 1 z `příběh/den1.txt` poslouží jako vzorový obsah pro ověření mechanismů (5 rozhodnutí, sledující, skrytá digitální stopa připravená pro budoucí dny).

## Technologie
- Čistý **HTML/CSS/JS, žádný build, žádné závislosti** — `hra/index.html` se spustí dvojklikem (file://, bez sítě i serveru).
- Místnost a postava kreslené v **stylizovaném inline SVG**, UI v HTML/CSS vrstvě nad SVG.
- Soubory v nové složce `hra/`.

## Struktura souborů
```
hra/
  index.html          # SVG místnost + postava inline, UI kostry, odkazy na css/js
  css/style.css       # paleta (custom properties), místnost, postava, UI, keyframes
  js/engine.js        # stavový automat + rendering + animace čítače/toastů
  js/data/den1.js     # window.DENY[1] — scény a volby Dnu 1
```

---

## 1. Data — `js/data/den1.js` (kompletně)

Formát: `window.DENY = { 1: { den: 1, sceny: [ … ] } }`, scéna:
`{ id, cas, nazev, text, volby: [{ text, popis?, fanousci, stopa, bonus?, reakce, footprint? }], special? }`

### Scéna 0 — `uvod` (bez času)
- text: „Třináct let. V hlavě máš jen jednu věc — chceš být influencer. Dneska jsi konečně založil účet na Instasparku. Největší síť na světě. Jméno? Sparky — jiskra, co to všechno zapálí. Timeline je prázdná. Všechno začíná teď."
- jediné tlačítko: **„Začít"** (bez delta) → `prvni-post`

### Scéna 1 — `prvni-post`, 7:15
- text: „Je 7:15 ráno. Ležíš v posteli a zmatně zíráš do stropu. V prstech cítíš napětí. Na obrazovce ti svítí prázdná timeline. Čisté plátno. Co tam dáš?"
- volby:
  | # | text | fanoušci | stopa | reakce (toast) | footprint |
  |---|------|---------|-------|----------------|-----------|
  | A | Snídaně — „Dobré ráno z mojí kuchyně" | +2 | 0 | „👍 První srdíčko! Autentické. Lidé mají rádi reálné věci." | — |
  | B | Dnešní outfit — „OOTD" | +4 | 0 | „🔥 12 lajků. Vyšlo to (pátý snímek jsi musel smazat)." | — |
  | C | Cesta do školy — „Jdu to zvládnout" | +1 | +4 | „👀 Tři reakce. Ukázal jsi svůj dům venku." | `{ typ:'dum', popis:'fotka tebe vycházejícího z domu' }` |
  | D | Nic — „Zítra." | 0 | 0 | „😶 Nic. 'Zítra budu mít něco lepšího.'" | — |
- **special**: při D se ve scéně `nacasovani` zobrazí varianta bez obsahu (viz níže).

### Scéna 2 — `nacasovani`, 7:40
- text: „Je 7:40. Stojíš před zrcadlem. Všechny tipy, co jsi četl do noci, říkaly jednu věc: timing je základ. Kdy to pustíš do světa?"
- volby (stopa = **bonus × stopa z prvni-post**; A→×1, B→×2, C→×3):
  | # | text | fanoušci | stopa | reakce |
  |---|------|---------|-------|--------|
  | A | Postnu teď — ať to běží celý den | +5 | ×1 | „Stabilní tempíčko. Nejsi hvězda, ale existuješ." |
  | B | Počkat na oběd — všichni jsou u mobilu | +12 | ×2 | „27 lajků za hodinu! Timing seděl přesně." |
  | C | Počkat na večer — večer to letí nejvíc | +20 | ×3 | „58 lajků za večer. Tohle fakt funguje?" |
- **varianta „prázdná"** (při R1=D): stejné 3 volby, fanoušci 0, stopa 0, společná reakce „Nemáš co postnout. Celý den jen čekáš na nápad."

### Scéna 3 — `ben`, 8:30
- text: „Školní dvůr. Ben tě chytne za paži. „Hele, Sparky. Viděl jsem, že ses pustil do Instasparku. To je odvážný. Chceš, abych to sdílel ve svém story? Takhle jsem měl 400 sledujících.""
- volby:
  | # | text | fanoušci | stopa | reakce |
  |---|------|---------|-------|--------|
  | A | Jasně, sdílej to! | +8 | 0 | „🚀 34 zhlédnutí a 6 nových sledujících! Ben tě vymrštil." |
  | B | Ne — nech to běžet přirozeně | 0 | 0 | „Ben tě respektuje o kus víc. Zvládáš to sám." |
  | C | „Hele, ahoj, lajkni to aspoň. Prosím." | +2 | 0 | „👍 Udělal. Tenhle jeden lajk váží víc než ostatní." |

### Scéna 4 — `komentar`, 11:20
- text: „Obědačka. Telefon ti v dlaních hučí. TADY TO JE. První komentář: „tohle jsi ty? to je skvělé, držím palce!" Jak odpovíš? Lidé si tuhle odpověď zapamatují."
- volby:
  | # | text | fanoušci | stopa | reakce |
  |---|------|---------|-------|--------|
  | A | Chytrá odpověď: „Jdu dál!" | +6 | 0 | „😂 Ten člověk se z toho zasmál. Pár lidí kliklo na tvůj profil." |
  | B | Jen lajk na komentář, bez textu | 0 | 0 | „Reakce zapsána. Klidně. Bez rizika." |
  | C | Ignorovat — je mi to trapné | −1 | 0 | „📉 Komentář zůstal bez reakce. Ten člověk se možná nevrátí." |
  | D | Obranně: „Co ti to vůbec říká?" | −2 | 0 | „😬 Zmizí tři lajky. Zní to agresivně." |

### Scéna 5 — `vecer`, 19:00
- text: „Je 19:00. Jsi v pokoji, telefon ti v dlaních skoro hoří. Dneska sis udělal to, co jsi nikdy nedokázal — postnul jsi. Jak tenhle první den zakončíš?"
- volby:
  | # | text | fanoušci | stopa | reakce | footprint |
  |---|------|---------|-------|--------|-----------|
  | A | Reel: „1 den na Instasparku" | +15 | +8 | „🎬 234 zhlédnutí. „Sleduju tě od 1. dne. Drž to!"" | `{ typ:'dum-skola', popis:'reel ukazuje dům a školu' }` |
  | B | Story s anketou: „Co postnout zítra?" | +8 | +1 | „📊 Snídaně 47 % / Outfit 53 %. Přibyla 8ka." | — |
  | C | Tichá story: „Jdu spát" + obloha | +2 | +1 | „🌌 Tři reakce. Malé, tiché, ale lidské." | — |
  | D | Odpojit se. Vidíme se zítra. | 0 | 0 | „🌙 Zavřel jsi aplikaci. Klid." | — |

- Po `vecer` → `zaver`.
- Příklad celkového rozptylu: max cesta (C,C,A,A,A) = fanoušci **50**, stopa **24**; min cesta (D, prázdná, B, C, D) = fanoušci **−1 → clamp 0**, stopa **0**. Pravidlo: **fanoušci nikdy < 0** (engine clampuje).

---

## 2. Engine — `js/engine.js`

### Stav
```
state = { den:1, scenaIdx:0, fanousci:0, stopa:0, footprint:[], mode:'scena'|'reakce'|'zaver' }
```

### Stavový automat
```
uvod → [Začít] → scéna 1 … scéna 5 → reakce → scéna → … → zaverDne()
```
- `startHry()` — reset state, `zobrazScenu(0)`.
- `zobrazScenu(i)` — mode='scena'; naplní panel (název, čas, text, volby); aktualizuje lištu (`Den 1 · 7:15`); animace postavy 'idle'.
- `zvol(i)` — mode='reakce'; aplikace delta:
  - `fanousci = max(0, fanousci + v.fanoušci)`;
  - `stopa += v.stopa + (v.bonus ? v.bonus * stopaZPrvniPostu : 0)` — bonus se počítá jen v `nacasovani` (multiplicator ×1/×2/×3 × stopa volby `prvni-post`);
  - `v.footprint && footprint.push(v.footprint)`;
  - vizuál: zvýrazní vybrané tlačítko, ostatní ztlumí (40 %), postava 'react' (při záporné změně 'sad'); toast `reakce`; count-up čítače.
- `_dalsi()` (po ~1400 ms) — `scenaIdx++`; pokud konec → `zaverDne()`, jinak `zobrazScenu(scenaIdx)`.
- `zaverDne()` — mode='zaver'; overlay: „Den 1 skončil", fanoušci, **sekce Digitální stopa** (číslo + seznam `footprint` nebo „Žádné osobní detaily — čistá stopa."), řádek „Den 2 — brzy…", tlačítko **Hrát znovu** → `startHry()`.

### DOM vrstvy a id
```
body
 ├─ #místnost (inline SVG, viz §3)
 ├─ #lihta  (→ #lihta-cas „Den 1 · 7:15", #lihta-fanousci)
 ├─ #toasty (→ .toast, fronta)
 ├─ #panel  (→ #panel-nazev, #panel-cas, #panel-text, #panel-volby → button.volba[data-i])
 └─ #overlay-zaver (→ #zaver-fanousci, #zaver-stopa, #zaver-footprint, #btn-restart)
```

### Micro-interakce
- **Toast fronta**: max 2 naráz; vjezd slide-down+fade 200 ms, zůstane 2200 ms, výjezd fade 250 ms; ikona = emoji z `reakce`.
- **Count-up fanoušků**: 600 ms; srdíčko pop (scale 1→1.25→1); Δ > 0 zeleně `#2fa36b`, Δ < 0 červeně `#d64550` + otřes lišty (shake 300 ms).
- **Přechod panelu**: fade-out 200 ms → výměna → fade-in (translateY 8 px → 0).
- Znění textu volby v tlačítku: tučný `text` + menší `popis` (2 řádky max, ellipsis).

---

## 3. Grafika — SVG místnost a postava

### 3.1 Rámec
- Jeden inline SVG: `viewBox="0 0 1600 900"`, `preserveAspectRatio="xMidYMid meet"`, `width/height 100%`; letterbox barva = `--stena2`.
- UI je HTML nad SVG (texty ostré, přístupné).

### 3.2 Místnost (souřadnice ve viewBox)
Teplý noční pokojíček, Vlogger-Go-Viral vibe: postel vlevo, monitor vpravo, postava dominantně uprostřed.

| Prvek | Umístění | Detail |
|---|---|---|
| Zadní stěna | 0,0 → 1600×620 | Gradient `#2b2f55 → #1f2244`; boiserie 470–620 tmavší `#262a4d` |
| Podlaha | 0,620 → 1600×280 | Dřevěná prkna `#6b4f3a`, spoje `#5d4433`; koberček elipsa `cx 800, cy 820, rx 330, ry 70`, `#3d4270` + světlý lem |
| LED pásky | y≈14 (nahoře) a y≈470 (pod boiserie) | `feGaussianBlur` glow; animace barvy `#ff5e62 → #7b5cff → #3ad0ff` (12 s) |
| Okno | 90–390 × 110–420 | Noční výhled `#10132e`, měsíček `#ffe9a8`, hvězdičky; rámeček; zavinovačky `#41467c` po bocích |
| Postel | 60–470 × 560–810 | Postroj `#8a5a3b`, přikrývka `#5a63c7` s vlnkou, polštář, plyšová hvězda (motív Sparky) |
| Stůl | 1150–1560 × 540–810 | Deska `#7a5a3e` + nohy |
| Monitor | 1240–1470 × 330–540 | Displej `#3ad0ff` (glow puls 6 s), logo hvězda + 3 „posty" jako sloupečky; modrý odlesk na stole |
| Mikrofon | 1080–1140 × 420–540 | Na stojanu, led dioda (vloger) |
| Regál | 1180–1420 × 170–320 | 2 pulty: květináč, 2 knihy, trofejka |
| Plakáty | 520–660 × 150–310 a 950–1090 × 140–300 | Rámy: rakieta+hvězda, „#1" štít |
| Stropní světlo | kruh x≈800, y≈40 | Jemný svítící kruh — zdroj světla nad postavou |

### 3.3 Postava (skupina `#postava`, chibi 1:3,5)
- Původ transformace na **patách**: `translate(800,810)`; výška ~480 px (hlava v y≈−410).
- Struktura SVG:
```
<g id="postava">
  <ellipse .postava__stin/>                       <!-- pod nohama, rgba(0,0,0,.25) -->
  <g class="postava__teles"> nohy, kalhoty, mikina s kapucí </g>
  <g class="postava__hlava">
     kruh tváře, vlasy (polygon — vztyčené „jiskry" #ff7a00),
     <g class="postava__oci"> 2 tečky + lesk </g>, úsměv
  </g>
  <g class="postava__ruka"> rameno, ruka,
     <g class="postava__telefon"> tělo 36×64, displej #3ad0ff (glow) </g>
  </g>
  <g class="postava__sparkly" (skryté)> 2 hvězdičky u hlavy </g>
</g>
```
- Vzhled: oranžové vztyčené vlasy, oranžovo-žlutá mikina `#ffb347`/`#ff8c1a`, tmavomodré kalhoty, tenisky.
- **Animace (CSS keyframes na SVG groupech):**
  - `idle`: `translateY 0 → −6px`, 3 s ease-in-out alternate infinite (na `#postava`);
  - `blink`: oči `scaleY 1 → 0.1 → 1`, 4 s cyklus (transform-origin střed očí);
  - `telefon-glow`: puls opacity 5 s;
  - `react`: 600 ms — ruka s telefonem zvedne ~20 px + `sparkly` fade-in/out; spouští se při každé volbě s Δ fanoušků > 0;
  - `sad`: 500 ms — hlava skloní ~8°, oči do půlměsíce; spouští se při Δ < 0.

### 3.4 Paleta (CSS custom properties)
```
--stena1:#2b2f55; --stena2:#1f2244; --boiserie:#262a4d
--podlaha:#6b4f3a; --kobercek:#3d4270; --noe:#10132e; --mesic:#ffe9a8
--led-a:#ff5e62; --led-b:#7b5cff; --led-c:#3ad0ff; --monitor:#3ad0ff
--spark:#ff7a00; --spark-svetla:#ffb347; --srdce:#ff4d6d
--ui-karta:#ffffff; --ui-text:#22254a; --ui-ramecek:#5a63c7
--pozitiv:#2fa36b; --negativ:#d64550
```

### 3.5 Mockup (jedna obrazovka)
```
┌──────────────────────────────────────────────────────────┐
│ 🔶 Sparky      Den 1 · 7:15                 ♥ 12         │  horní lišta
│ [toast: 👍 +3 sledující]                                  │
│      🪟okno   🛏postel      🧍postava(SVG, idle)  🖥stůl │  SVG pokojíček
│ ─────────────────── podlaha ────────────────────────      │
│ ┌──────────────────────────────────────────────────────┐ │
│ │ ⭐ Instaspark · První post (7:15)                    │ │
│ │ „Ležíš v posteli… Co tam dáš?"                       │ │
│ │ [A Snídaně][B OOTD][C Cesta do školy][D Nic]        │ │  spodní panel
│ └──────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────┘
```

### 3.6 UI vrstva (detail)
- **`#lihta`**: fixed, 64 px, `rgba(18,20,46,.72)` + blur, dolní stín. Vlevo: avatar 36 px (hvězda na oranžovém kruhu) + „Sparky" + chip `Den 1 · 7:15`. Vpravo: bílý chip se srdcem `#ff4d6d` + číslo (tabular-nums).
- **`#toasty`**: vlevo pod lištou, karta 300 px, ikona + text `reakce`.
- **`#panel`**: `min(760px, 94vw)`, bottom-center, 20 px od spodu; bílá karta radius 16. Záhlaví: hvězda + název scény + čas | vpravo chip „Instaspark". Text (max ~4 řádky). Tlačítka: `flex-wrap`, pilule min 150 px, rámeček `--ui-ramecek`, hover lift −2 px; vybrané = plné barvy, ostatní 40 %.
- **`#overlay-zaver`**: `rgba(12,14,34,.72)` + blur 4 px (místnost za ním viditelná), karta 540 px: „Den 1 skončil", velké fanoušci, **Digitální stopa** (odhalení + seznam), „Den 2 — brzy…", **Hrát znovu**.

---

## 4. Fáze buildu (s kontrolními body)
1. **Kostra**: `index.html` + paleta + SVG místnost (staticky). ✔ místnost se vykreslí na celou obrazovku, letterbox OK.
2. **Engine + data**: `den1.js` + `engine.js` + minimální UI. ✔ celý Den 1 hrátelný (5 rozhodnutí, správné sumy, clamp, prázdná varianta při R1=D).
3. **Postava**: SVG postava + animace (idle, blink, react, sad, sparkly, telefon-glow). ✔ animace běží, `transform-origin` sedí.
4. **Polish**: toast fronta, count-up, shake lišty, přechody panelu, zaver overlay, responzivita (úzké okno). ✔ checklist z §6.
5. **Kontrola**: ruční test matrix z §6.

## 5. Co záměrně NENÍ (nyní)
- Žádné další dny, routování variant, koncovky, save/localStorage — jen struktura `window.DENY`, aby se `den2.js` dalo přidat bez zásahů do engine.
- Žádný příběhový návrat starého příspěvku — `footprint` log je jen mechanika (v zaveru se jen vypíše).

## 6. Assety (výsledek vyhledávání)
- **UI**: Kenney **UI Pack** ([kenney.nl/assets/ui-pack](https://kenney.nl/assets/ui-pack), CC0, 430 assetů — tlačítka, panely, slidery); pro toasty **Emotes Pack** (CC0). Stáhnout a uložit do `hra/assets/ui/`.
- **Pokoj + postava**: hotový free pack v bočním kresleném stylu neexistuje (itch.io = jen top-down/3D; OpenGameArt a SVGRepo nedostupné z tohoto prostředí) → **ručně kreslený SVG podle §3**. Struktura `hra/assets/` (`room.svg`, `character.svg`, `ui/`) umožňuje pozdější výměnu za vlastní/vygenerované assety bez zásahu do engine.
- Licence: Kenney CC0 — žádná zmiňování; uvést odkaz v `hra/README.md` jako good practice.

## 7. Verifikace (ruční checklist)
1. `hra/index.html` dvojklikem — bez sítě, bez serveru, bez chyb v konzoli.
2. Plná cesta max (C, C, A, A, A): fanoušci **50**, stopa **24** (4×3 + 8), v závěru stopa 24 a 2 položky footprintu (dům; dům+škola).
3. Cesta s negativy (D, prázdná, B, C, D): fanoušci **0** (clamp z −1), stopa 0, v závěru „čistá stopa".
4. Toasty nikdy nepřesáhnou 2 naráz; count-up a pop/fade sedí; čas v liště se mění se scénou (7:15 → 7:40 → 8:30 → 11:20 → 19:00).
5. Postava: idle bob po celou hru; react u kladných, sad u záporných; restart vrací vše na začátek (fanoušci 0, stopa 0, footprint prázdné).
6. Úzké okno (~400 px): panel zabalené tlačítka, lišta nepřesahuje.
