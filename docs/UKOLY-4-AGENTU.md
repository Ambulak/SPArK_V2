# 4 lidi — úkoly, které hru zlepší o ~50 %

Čtyři workstreamy, soubory se **nepřekrývají** → lze pracovat paralelně.
Každý brief je samostatný: zkopíruj celý prompt do svého agenta na svém PC.

Repo: https://github.com/Ambulak/SPArK_V2.git · větev: `main` · hra: `demo/`
(stačí double-klik na `demo/spark.html`, běží z `file://`).

## Co už hra umí (nebourat)

Den 1 + Den 2 ve 4 verzích (Horečka/Rámec/Zrcadlo/Ticho), routing 2×2,
6 funkčních aplikací (Sparkgram, George s provizemi a milníky, Zprávy,
Hudba, Hry „Lajky déšť", Nastavení), localStorage, den/večer atmosféra,
reakce postavy (react/sad/nadsene/prekwapeni — CSS+SVG hotové, engine
je ještě nenapojil!), WebAudio pipy.

## Společná pravidla

1. `git pull` před prací i před pushem. Commituj **jen své soubory**,
   málo malých commitů.
2. Žádná síť, build, npm, externí assety — jen HTML/CSS/JS/SVG/emoji.
3. Windows + Git Bash: node/jq/gh nemáš; Python 3.13 ano — skripty piš
   do dočasné složky a spouštěj `python -I` (heredoc do bashu ničí
   češtinu a backspacy).
4. Herní texty česky, max 1–2 věty na repliku.
5. Větev `Hokus_pokus_ai` = starý experiment, nemazat ani nemergovat.
6. Kontrolní skripty piš do dočasné složky, ne do repo.

---

## Osoba 1 — Příběh: Den 3 + FINÁLE hry

**Dělá hru dokončitelskou.** Hra dnes končí u dne 2 — po tvém úkolu bude
mít Den 3 (4 verze) a závěr „Stopa" s 4 epilogy.

**Soubory (smíš měnit):** `demo/js/data.js`

**Úkoly:**
1. **Den 3 „Sedm minut slávy"** — 4 verze podle `příběh/shrnuti.md`
   (den3_v1..v4): v1 hvězda (virál, troll „cringe", Talent Week),
   v2 Rámec (opatrnost = značka, troll DM, TW s podmínkou „dům ne"),
   v3 Zrcadlo (meme „cringe king", WILDCARD), v4 Ticho (tichý virál,
   TW „nemusíš nic dokazovat"). 5 scén každá, interní ID 6–9, `den: 3`.
2. **Routing** — `window.ROUTING.poDni` rozšířit: den 1→2 (hotovo),
   2→3 (nové: ID 6–9 podle větve, ze které hráč přišel — stav si pamatuj
   např. `stav._deny`/`stav._v2`…), 3→**finále** (nový klíč „zaver").
   Čísla: den 2 končí ~15–90 sledujících; delty +2..+25; laiky
   desítky–stovky (provize George 1 Kč/10 lajků); stopa 0/1/2 na volbu.
3. **Finále „Stopa"** — `window.ZAVER.finale` config: postupný text
   (timeline scroll → odhalení digitální stopy → epilog), 4 epilogy podle
   `příběh/zaver.txt` (ZLATÝ ÚSVIT / ZRCADLO / TICHÝ PROUD / STÁLE TAM)
   s podmínkami `podminka: (stav) => …` — demo prahy navrhni ty
   (např. fanoušci ≥ 40 × stopa ≥ 3; stopa = kumulativní za 3 dny).
4. **Nové Zprávy** (4–6 do `window.ZPRAVY`): Ben, @mika.v (zmizí v dni 3
   podle příběhu!), @studio.sedm, troll, Levdandule — podmínkové.
5. **George milník** pro čísla dne 3 (návrh: 75 a 150 sledujících).
6. **QA svého souboru**: syntaxe (balance závorek), mojibake sken
   (C1 znaky, rozbitá česká slova), simulace všech cest routem
   (tabulka do commit message nebo report).

**Hotovo když:** hra projde Den 1→2→3→finále, všech 4 epilogů je
dosažitelný, žádný rozbitý řetězec, routing tabulka existuje.

**Prompt pro agenta:**

```
Jsi scenárista + datový vývojář hry „Vlogger Go Life" (demo), repozitář
na tvém PC (Windows + Git Bash). Hra běží z file:// — žádná síť/build/
závislosti. Nemáš node/jq/gh; Python 3.13 ano — kontrolní skripty piš
do dočasné složky a spouštěj `python -I` (heredoc do bashu ničí češtinu).
Smíš měnit JEN: demo/js/data.js. Commituj jen tento soubor, malé
commity, před pushnutím `git pull`. Veškerý text česky, max 1–2 věty.

Čti: příběh/shrnuti.md (Den 3 v1–v4 + zaver.txt shrnutí epilogů),
příběh/zaver.txt (plné epilogy), příběh/přehled.txt (pravidla),
demo/js/data.js (celý — formát scény v hlavičce, stávající DNY id 1–5,
ROUTING, GEORGE, ZPRAVY, ZAVER).

Úkol — dokonči příběh hry v data.js:
1) Den 3 „Sedm minut slávy": 4 verze (v1 hvězda: virální video, troll
   „cringe", Talent Week; v2 Rámec: opatrnost jako značka, troll DM o
   soukromí, TW s podmínkou „dům ne"; v3 Zrcadlo: meme „cringe king",
   WILDCARD do TW; v4 Ticho: tichý virál „kdo je tohle?", TW s větou
   „nemusíš nic dokazovat"). Každá 5 scén, interní ID 6–9, den: 3,
   formát scény přesně podle hlavičky data.js.
2) Routing: window.ROUTING.poDni rozšíř — z každého dne 2 (ID 2–5) do
   příslušné verze dne 3 (6–9) podle fanoušků × stopy (stejná 2×2
   matice jako po dni 1); z dne 3 do finále (navrhni konvenci, např.
   routing vrací „zaver" nebo special ID — a zdokumentuj ji komentářem,
   engine.js napojí osoba 2 podle tvého kontraktu). Čísla: den 2 končí
   ~15–90 sledujících; delty +2..+25; laiky desítky–stovky; stopa 0/1/2.
3) Finále „Stopa": window.ZAVER.finale = { prahFanousci, prahStopa,
   kroky: [postupné texty: timeline scroll → odhalení stopy (footprint
   položky) → epilog], epilogy: [{ id, nadpis, text, podminka: (stav)=>…
   }] } podle příběh/zaver.txt (ZLATÝ ÚSVIT / ZRCADLO / TICHÝ PROUD /
   STÁLE TAM). Navrhni demo prahy (kumulativní stopa za 3 dny, max ~6).
4) window.ZPRAVY: 4–6 nových podmínkových zpráv (Ben, @mika.v — v dni 3
   podle příběhu MIZÍ, @studio.sedm, troll, Levandule).
5) GEORGE.udalosti: milník pro 75 a 150 sledujících (popis + castka).
6) QA: ověř syntaxi (vlastní Python skript), projdi soubor proti
   mojibake (C1 znaky U+0080–U+009F, rozbitá česká slova) a oprav;
   simuluj všech 8+ cest routem a ověř, že všech 4 epilogů je
   dosažitelný — tabulku dej do reportu.

Report: routing tabulka (všechny cesty), navrhované finální prahy,
kontrakt pro enginu (jak finále startuje), seznam oprav.
```

---

## Osoba 2 — Engine: finále + živé Sparkgram + napojení výrazů

**Dělá z hry zážitek.** Finální obrazovka, reakce postavy, Sparkgram
který „žije".

**Soubory (smíš měnit):** `demo/js/engine.js`, `demo/spark.html`

**Úkoly:**
1. **Finální flow**: po dni 3 (routing vrací finále dle kontraktu od
   osoby 1 — `window.ZAVER.finale`) zobraz finální overlay: postupné
   kroky (timeline scroll přes `stav.posty` → odhalení `stav.footprint`
   → epilog vybraný `podminka`), na konci „Hrát znovu" s krátkým
   shrnutím (dny, sledující, Kč, stopy).
2. **Napoj výrazy postavy**: ve `zvol()` přidat na `#mistnost` `nadsene`
   při delte sledujících ≥ 8, `prekwapeni` při záporné delte nebo when
   volba přidá `footprint`; odebrat po ~1,2 s (pattern .react/.sad).
   CSS+SVG jsou hotové (style.css ~ř. 110–145, room.js).
3. **Živý Sparkgram**: po každé volbě se k příspěvkům postupně přidávají
   nové komentáře z `window.ZPRAVY`-style configu (osoba 1 může přidat
   `window.LIVE_KOMENTARE`; engine je řadí k příspěvkům po 1–2 scénách,
   pokud neexistují, nic se neděje).
4. **Notifikace a badge**: doladit Zprávy/George badge + toasty;
   new-day summary (krátký toast „Den X: +Y sledujících, +Z Kč").
5. **Kontrakty ostatních**: do `spark.html` přidej `<script>` tagy
   `js/zvuk.js` a `js/minihry.js` (osoba 4); engine je volá opatrně
   (`if (window.ZVUK) …`, `if (window.MINIHRA2) …`) — bez nich hra
   běží dál. Volitelně: `h >= 21 → #mistnost.classList.add("noc")`
   (CSS od osoby 3).
6. **QA svého souboru**: syntaxe engine.js, mojibake sken, každé
   `$("id")` existuje v index.html, save/load round-trip s novými poli.

**Hotovo když:** celá hra projde od titulkovky po epilog bez console
chyby; postava reaguje nadsene/prekwapeni; Sparkgram ukazuje živé
komentáře; bez zvuk.js/minihry.js/hry.js hra stále běží.

**Prompt pro agenta:**

```
Jsi engine vývojář hry „Vlogger Go Life" (demo), repozitář na tvém PC
(Windows + Git Bash). Hra běží z file:// — žádná síť/build/závislosti.
Nemáš node/jq/gh; Python 3.13 ano — skripty piš do dočasné složky,
spouštěj `python -I` (heredoc ničí češtinu). Smíš měnit JEN:
demo/js/engine.js a demo/spark.html. Commituj jen tyto soubory, malé
commity, před pushnutím `git pull`.

Čti celý: demo/js/engine.js, demo/spark.html, demo/js/data.js (hlavička
formátu + ZAVER/ROUTING — osoba 1 právě přidává Den 3 id 6–9 a
ZAVER.finale; když ještě nejsou v main, napoj genericky podle kontraktu
níže), demo/css/style.css (~ř. 110–145: třídy .nadsene/.prekwapeni).

Úkoly:
1) Finální flow: po dni 3 (routing dle data.js kontraktu — payload
   „zaver" nebo shodné ID; napiš si to do komentáře) zobraz finální
   overlay podle window.ZAVER.finale: kroky (timeline scroll přes
   stav.posty → odhalení stav.footprint → epilog podle podminka),
   tlačítko „Hrát znovu" + shrnutí (dny, sledující, Kč, položky stopy).
2) Napoj výrazy: v zvol() přidej na #mistnost .nadsene když
   v.sledujici >= 8; .prekwapeni když v.sledujici < 0 nebo když
   v.footprint; odeber po ~1200 ms (stejný timeout pattern jako
   .react/.sad).
3) Živý Sparkgram: pokud window.LIVE_KOMENTARE existuje (config od
   osoby 1: [{ id, postMatch?, text, od, podminka }]), rozevírej comment
   k příspěvkům po 1–2 scénách; bez configu funkce mlčí.
4) Notifikace: badge Zprávy/George doladit; při novém dni toast
   „Den X: +Y ♥, +Z Kč".
5) index.html: přidej <script src="js/zvuk.js"> a <script
   src="js/minihry.js"> za engine.js; engine je volá opatrně:
   if (window.ZVUK) ZVUK.play("jmeno") na stávajících pip() místech;
   if (window.MINIHRA2) v renderHry přidej druhé tlačítko hry.
   Bez těchto souborů MUSÍ hra běžet (guardovaně).
6) Volitelně: nastavPodne() — h >= 21 → .noc vedle .vecer.
7) QA: syntaxe, mojibake sken engine.js, všechny $("id") vs index.html,
   save/load round-trip (nová pole stavu), žádný ReferenceError v
   strict mode.

Report: jak jsi napojil finále (kontrakt od osoby 1), pravidla výrazů,
seznam oprav, potvrzení že hra běží bez zvuk.js/minihry.js.
```

---

## Osoba 3 — Vizuál: noc, interaktivní pokoj, finální obrazovka, juice

**Dělá hru náladovou.** Místnost, která reaguje na hráče + noc + finále.

**Soubory (smíš měnit):** `demo/css/style.css`, `demo/js/room.js`

**Úkoly:**
1. **Noc = třetí podnebí**: třída `.noc` na `#mistnost` (overlay ≈0.45,
   silnější `#svetlky-zari`, hvězdy, plynulé přechody z `.vecer`).
   Engine napojí `h >= 21` (osoba 2) — ty dodáš CSS + contract snippet.
2. **Interaktivní pokoj**: klikatelné objekty v room.js — kočka (probudí
   se, `#kocka-ocas` zrychlí), rostlina (zavlní se), plakát (zableskne),
   monitor (react animace). Čistě CSS animace + vlastní click listenery
   v room.js (bez zásahu do enginu; window.HRA je stabilní kontrakt).
3. **Finální obrazovka**: styly pro finální overlay od osoby 2
   (tmavé pozadí, pomalý „scroll" timeline, záře u footprint položek,
   epilog karta) — navrhi CSS třídy `.zaver-*` + napiš do reportu
   přesný seznam tříd, ať osoba 2 použije tvé.
4. **Juice**: konfety/blikání při milníku George a při +10 sledujících
   (CSS-only efekt, engine jen přidá třídu — kontrakt do reportu),
   rytmus přechodů panelu/toastů.
5. **Responzivita + landscape hint**: okna <340px/<620px (dock, telefon,
   panel, appky, .hry-platno); landscape hint čistě CSS, pokud to jde.
6. **Kontrola mini-app CSS** (.msg-/.hud-/.hry-/.nst-/.prepinac):
   paleta, rozestupy, let srdíček (bottom −44px + translateY −480px na
   420px plátně), interference hry-stoupat vs .pryc.

**Hotovo když:** scény po 21:00 mají noc; klik na kočku/rostlinu/
plakát/monitor reaguje; finální overlay má styly; <340px vše sedí.

**Prompt pro agenta:**

```
Jsi vizuální vývojář hry „Vlogger Go Life" (demo), repozitář na tvém PC
(Windows + Git Bash). Hra běží z file:// — žádná síť, build, npm ani
externí obrázky (žádné icon packy — inline SVG/CSS/emoji). Nemáš
node/jq/gh; Python 3.13 ano (skripty do dočasné složky, `python -I`;
heredoc nepoužívej). Smíš měnit JEN: demo/css/style.css, demo/js/room.js.
Commituj jen tyto soubory, malé commity, před pushnutím `git pull`.

Kontext (nebourat): výrazy postavy .nadsene/.prekwapeni + SVG
(oci-nadsene, oci-prekwap, oboci-hore, postava-smich, postava-oceko)
jsou HOTOWÉ; mini-app CSS sekce .msg-/.hud-/.hry-/.nst-/prepinac na
konci souboru; kontrakt ID: #postava, #postava-hlava, #postava-oci,
#postava-jiskry, #monitor-displej, #kruzovkova-svetla, #kocka-ocas,
#okno-nebe-den, #okno-nebe-vecer, #okno-den, #okno-mesic, #svetlky-zari,
#noce-overlay, #mistnost.

Úkoly:
1) Noc: CSS třída .noc na #mistnost — overlay ≈0.45, silnější záře
   #svetlky-zari, výraznější hvězdy, plynulé přechody z .vecer. Do
   reportu přesný snippet pro engine (h >= 21 → toggle .noc).
2) Interaktivní pokoj: click listenery přímo v room.js (engine neměň):
   kočka → zamňouká a #kocka-ocas zrychlí (add/remove vlastní třídu
   .mrceni na SVG skupině), rostlina → zavlná listy, plakát → blesk,
   monitor → react animace. Efekty čistě CSS (keyframes), žádné
   závislosti.
3) Finální overlay: navrhni CSS třídy .zaver-* (tmavé pozadí, pomalý
   scroll timeline, záře .stopa-polozka, epilog karta) — seznam tříd do
   reportu (osoba 2 je použije v enginu).
4) Juice: konfety/blikání při milníku (+10 sledujících, platba George)
   — CSS-only efekt (.konfety overlay s keyframes), kontrakt: engine
   jen přidá/odebere třídu na #stage. Rytmus .prechod/toastů doladit.
5) Responzivita: media queries <340px a <620px (dock, #telefon-mrezka,
   #panel, #app-prekryti, .hry-platno); landscape hint čistě CSS pokud
   to jde (#stage::after přes @media orientation:landscape), jinak
   snippet v reportu.
6) Projdi .msg-/.hud-/.hry-/.nst-/prepinac: konzistence s paletou
   (--spark #ff7a00, --srdce #ff4d6d, --zelena #2fa36b); ověř že
   .hry-srdcko proteče celým plátnem a .pryc nenabourává hry-stoupat.
7) room.js SMÍ změnit jen aditivně (nové SVG skupiny/třídy); žádná
   stávající ID nesmí zmizet.

Report: změny (soubor:co), snippet .noc pro engine, seznam .zaver-*
tříd, kontrakt .konfety, cokoli potřebuje index.html/engine (snippet).
```

---

## Osoba 4 — Zvuk + druhá mini-hra + README

**Dělá hru slyšet a hravnou.** Ambient + SFX přes WebAudio (bez souborů!)
a nová mini-hra ve stylu „Vlogger Go Viral".

**Soubory (smíš měnit):** NOVÉ `demo/js/zvuk.js`, NOVÉ `demo/js/minihry.js`,
`demo/README.md`

**Úkoly:**
1. **`js/zvuk.js`** — `window.ZVUK = { init(), play(jmeno), vypniZapni(zap) }`:
   WebAudio syntéza (žádné mp3): SFX `klik`, `vyhra`, `prohra`, `platba`,
   `zprava`, `srdce`, `noc`; ambient `den`/`vecer`/`noc` (tiché
   polynomialní pady, gain 0.03–0.05). Default VYPNUTO (zapíná se
   Nastavením — engine už má přepínač `zvuk`). Pravidla: `typeof`
   guard, try/catch, žádný crash při absenci AudioContext.
2. **`js/minihry.js`** — `window.MINIHRA2 = { nazev, popis, spust(platno, stav, onKonec) }`:
   druhá mini-hra do Hry — např. „Troll lovec": trollí hlavičky vyskakují
   ze spodní hranice, klepneš je dřív, než zmizí; 20 s; skóre → odměna
   +1 sledující za 50 bodů, max +3 (stejný cap reasoning jako Lajky
   déšť). Vlastní canvas-free DOM implementace, vlastní timery, úklid
   při onKonec/zavření.
3. **README.md** — sekce „Nové aplikace a zvuk": obě mini-hry, zapínání
   zvuku v Nastavení, ambient den/večer/noc; aktualizuj strukturu
   souborů (zvuk.js, minihry.js).
4. **QA**: syntaxe obou nových souborů; hra MUSÍ bělet i když engine
   zavolá ZVUK.play dřív, než je zvuk.js načtený (osoba 2 guarduje,
   ty tampoco); žádný globální side-effect při načtení kromě window.ZVUK
   / window.MINIHRA2.

**Hotovo když:** po zapnutí zvuku v Nastavení slyšet kliky/platby/ambient;
„Troll lovec" hratelný z Hry; README popisuje nový stav.

**Prompt pro agenta:**

```
Jsi zvukový + mini-hrový vývojář hry „Vlogger Go Life" (demo),
repozitář na tvém PC (Windows + Git Bash). Hra běží z file:// — ŽÁDNÁ
síť, build, npm, žádné audio soubory (vnitřní WebAudio syntéza).
Nemáš node/jq/gh; Python 3.13 ano (skripty do dočasné složky,
`python -I`; heredoc ničí češtinu). Smíš VYTVOŘIT A MĚNIT JEN:
demo/js/zvuk.js (nový), demo/js/minihry.js (nový), demo/README.md.
Commituj jen tyto soubory, malé commity, před pushnutím `git pull`.

Čti (read-only): demo/js/engine.js (jak se aplikace otevírají —
otevriApp/renderHry, přepínač zvuku v renderNastaveni, pip() funkce),
demo/js/data.js (window.MINIGRA — vzor konfigurace mini-hry, ZAVER),
demo/spark.html (kde budou tvé script tagy — přidá je osoba 2).

Vytvoř:
1) demo/js/zvuk.js — window.ZVUK = { init, play(jmeno), vypniZapni(zap),
   jeZaply() }: WebAudio OscillatorNode/GainNode syntéza SFX (klik,
   vyhra, prohra, platba, zprava, srdce, noc — krátké obálky, různé
   typy vln) + ambient den/vecer/noc (tiché pady, gain ≤0.05,
   pomalu se měnící při střídání .vecer/.noc tříd — MutationObserver na
   #mistnost nebo expose ZVUK.podnebí("den"|"vecer"|"noc")). Výchozí
   stav: VYPNUTO. Vše guardované (typeof AudioContext, try/catch,
   suspend/resume). Žádný side-effect při načtení kromě window.ZVUK.
2) demo/js/minihry.js — window.MINIHRA2 = { nazev: "Troll lovec",
   popis, spust(platnoEl, stav, onKonec(skore)) }: DOM-only hra —
   trollí emoji (👺👹💀) vyskakují zdola nahoru v platnu, hráč je klepe
   přes pointerdown, 20 sekund, vlastní timery + úklid (clearInterval
   při onKonec i při znovu zavolání spust). Odměna: +1 sledující za 50
   bodů, max +3 (stejné cap pravidlo jako MINIGRA „Lajky déšť" —
   nesmí přehodit routingu). Stav: stav._nejlepsiSkore2. Vzor:
   window.MINIGRA v data.js.
3) demo/README.md — přidej sekci o zvuku (zapnutí v Nastavení, ambient
   den/večer/noc) a druhé mini-hře; aktualizuj strom souborů
   (+ js/zvuk.js, js/minihry.js).
4) QA: syntaxe obou souborů (Python skript), ověř že hra běží i bez
   enginu který je nezná (žádné padání při načtení), žádné globální
   proměnné kromě window.ZVUK/window.MINIHRA2.

Report: seznam SFX + ambient vrstev, pravidla Trollovce, kontrakt pro
enginu (jak má renderHry přidat druhé tlačítko: window.MINIHRA2
existence check), co jsi měnil v README.
```

---

## Kontrakty mezi osobami (paralelní práce)

| Kontrakt | Dodává | Spotřebovává |
|---|---|---|
| `ZAVER.finale` + routing do finále | O1 (data.js) | O2 (engine.js) |
| `LIVE_KOMENTARE` (nepovinné) | O1 | O2 |
| `.nadsene`/`.prekwapeni` (hotové CSS) | člen 2 | O2 (napojení) |
| `.noc` CSS + snippet napojení | O3 | O2 |
| `.zaver-*` třídy finální obrazovky | O3 | O2 |
| `.konfety` efekt + kontrakt třídy | O3 | O2 |
| `window.ZVUK` | O4 (zvuk.js) | O2 (guardované volání) |
| `window.MINIHRA2` | O4 (minihry.js) | O2 (tlačítko v Hry) |
| `<script>` tagy zvuk.js/minihry.js | O2 (index.html) | O4 (soubory) |

Pravidlo: kdo potřebuje cizí soubor upravit → nenakupčuje to, napíše
kontrakt do reportu a informuje druhou osobu (commit message nebo zpráva).

## Pořadí merge

Spouštět paralelně. Doporučené: **O1 + O4** (data/nové soubory, nic
se nekoliduje) → **O3** (vizuál) → **O2** (engine nakonec — vidí
finální data i kontrakty). Konflikt řeší ten, kdo pushuje poslední.