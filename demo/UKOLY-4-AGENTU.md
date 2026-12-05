# Rozdělení práce pro 4 agenty — každý na svém počítači

Každý člen vezme své UKOLY, naklonuje repo a pustí do toho svého agenta
(brief níže je samostatný — zkopíruj ho celého do agenta na svém PC).
Soubory agentů se **nepřekrývají**, takže mohou pracovat paralelně.

Repo: https://github.com/Ambulak/SPArK_V2.git · větev: `main`
Hra: `demo/` · spouští se double-klikem na `demo/index.html` (file://).

## Společná pravidla (pro každého)

1. Před prací: `git pull origin main`. Před pushnutím: `git pull` znovu.
2. Commituj **jen své soubory** (majitel je u každého ukolu níže).
   Málo malých commitů = žádné konflikty.
3. Hra musí zůstat čistá: **žádná síť, build, npm, externí assety**.
   Jen HTML/CSS/JS/SVG/emoji, vše z `file://`.
4. Prostředí: Windows + Git Bash. **Nic node/jq/gh** — Python 3.13 ano,
   skripty piš do dočasné složky (ne heredocem do bashu, ten ničí češtinu
   a backspacy) a spouštěj `python -I soubor.py`.
5. Herní texty česky, max 1–2 věty na repliku.
6. Větev `Hokus_pokus_ai` je starý experiment — nemazat, nemergovat.
7. Hotové a nekopat: Den 1 + Den 2 ve 4 verzích (Horečka/Rámec/Zrcadlo/
   Ticho), George provize+milníky, Zprávy/Hudba/Hry/Nastavení appky,
   localStorage, den/večer atmosféra, výrazy postavy `nadsene`/`prekwapeni`
   (CSS+SVG hotové od člena 2 — engine je ještě nenapojil!).

---

## Agent 1 — Logika a engine (QA + napojení)

**Soubory (smí měnit):** `demo/js/engine.js`, `demo/js/data.js`, `demo/index.html`

**Úkoly:**
1. Ověřit syntaxi data.js + engine.js (balance závorek/řetězců).
2. Sken + oprava mojibake (C1 řídící znaky, rozbitá česká slova).
3. Simulace routingu dne 1: všech 8 cest (setup/selfi/video-okno/geotag ×
   odpoved/ignorovat) → ověřit, že router vrací správný den
   (video→Horečka 4, selfi→Rámec 5, geotag→Zrcadlo 2, setup→Ticho 3).
4. Křížová kontrola: každé `$("id")` v enginu existuje v index.html;
   `data-app` ↔ `NAZWY_APP`; badge ID (#ap-zpravy-badge atd.).
5. **Napojit výrazy postavy do enginu**: ve `zvol()` přidat na `#mistnost`
   třídu `nadsene` při delte sledujících ≥ 8, `prekwapeni` při záporné
   delte nebo když volba přidá `footprint`; odebrat po ~1,2 s
   (pattern stávajících `.react`/`.sad`). CSS už je hotové (style.css ~ř. 110–145).
6. Logický review: George flagy `_sponzor10/25/50/100`, provize z lajků,
   timery mini-hry (`stopHry`), `vecerForce`, round-trip localStorage.

**Prompt pro agenta:**

```
Jsi vývojář logiky hry „Vlogger Go Life" (demo) v repozitáři (naklonovaném
na tvém PC), Windows + Git Bash. Hra běží z file:// — žádná síť/build/
závislosti. Nemáš node/jq/gh; Python 3.13 ano — skripty piš do dočasné
složky a spouštěj `python -I` (heredoc do bashu nepoužívej, ničí češtinu).
Smíš měnit JEN: demo/js/engine.js, demo/js/data.js, demo/index.html.
Commituj jen tyto soubory, malé commity, před pushnutím `git pull`.

Úkoly:
1) Ověř syntaxi (balance závorek/řetězců) data.js a engine.js vlastním
   Python skriptem.
2) Najdi a oprav mojibake: C1 znaky (U+0080–U+009F), rozbité diakritiky,
   zkažená cizí slova v českých větách. Nezasahuj do legitimního textu.
3) Simuluj routing dne 1: scény prvni-post (setup +3 / selfi +14 /
   video-okno +24 / geotag +3) a pripominka (odpoved +2 / ignorovat −1);
   sledujici = součet (floor 0), stopa = maximum. Ověř cíle routeru
   window.ROUTING.poDni[1]: video→4, selfi→5 (když ≥15), geotag→2,
   setup→3. Vypiš tabulku 8 cest do reportu. Když větev nesedí, oprav
   minimálně čísla v data.js.
4) Křížová kontrola ID: každé $("…") v engine.js vs index.html;
   data-app hodnoty vs NAZWY_APP; badge elementy (#telefon-badge,
   #ap-george-badge, #ukol-badge, #ap-zpravy-badge).
5) Napojení výrazů postavy: v engine.js zvol() přidej na #mistnost třídu
   `nadsene` když v.sledujici >= 8, a `prekwapeni` když v.sledujici < 0
   nebo když v.footprint; odeber je po ~1200 ms stejným timeoutem jako
   stávající .react/.sad. Nesmí rozbít .react/.sad/.vecer. (CSS kontrakt
   je hotový ve style.css, čti ho.)
6) Review: George milníky (_sponzor10/25/50/100 vs novyStav/opravStav,
   zbytky starého _sponzor), provizeZPostu, zpravyViditelne, stopHry
   timery, nastavPodne+vecerForce, save/load round-trip.

Report: seznam oprav (soubor:co), tabulka routingu, pravidla pro
.nadsene/.prekwapeni, zbývající rizika.
```

---

## Agent 2 — Vizuál a pocit

**Soubory (smí měnit):** `demo/css/style.css`, `demo/js/room.js`

**Úkoly:**
1. **Noc = třetí podnebí**: CSS třída `.noc` na `#mistnost` (tmavší overlay
   ≈0.45, silnější záře `#svetlky-zari`, výraznější hvězdy, plynulé
   přechody na `.vecer`). Engine `.noc` nepřidává — v reportu přesný
   snippet pro napojení (např. `h >= 21`).
2. **Responzivita**: okna <340px široká a <620px vysoká (dock, telefon,
   panel, appky, hlavně `.hry-platno` 420px); landscape hint čistě CSS
   pokud to jde, jinak snippet v reportu.
3. **Juice**: rytmus přechodů panelu/toastů/count-up (jen drobné).
4. **Kontrola mini-app CSS** (`.msg-`, `.hud-`, `.hry-`, `.nst-`,
   `.prepinac`): paleta, rozestupy; ověř let srdíček (`.hry-srdcko`:
   bottom −44px + translateY −480px na 420px plátně) a interferenci
   `hry-stoupat` vs `.pryc`.
5. `room.js` jen aditivní změny (nové SVG skupiny pro noc); ID kontrakt
   (#postava, #postava-hlava, #postava-oci, #okno-*, #svetlky-zari,
   #noce-overlay…) nesmí zmizet.

**Prompt pro agenta:**

```
Jsi vizuální vývojář hry „Vlogger Go Life" (demo), repozitář na tvém PC,
Windows + Git Bash. Hra běží z file:// — žádná síť, build, npm ani
externí obrázky; jen CSS/inline SVG/emoji — žádné stahování icon packů.
Nemáš node/jq/gh; Python 3.13 ano (skripty do dočasné složky,
`python -I`; heredoc nepoužívej).
Smíš měnit JEN: demo/css/style.css, demo/js/room.js. Commituj jen tyto
soubory, malé commity, před pushnutím `git pull`.

Kontext: výrazy postavy (.nadsene/.prekwapeni + SVG oci-nadsene,
oci-prekwap, oboci-hore, postava-smich, postava-oceko) jsou HOTOWÉ —
nebourat je. Na konci style.css jsou mini-app sekce .msg-/.hud-/.hry-/
.nst-/prepinac.

Úkoly:
1) Noc jako třetí podnebí: CSS třída .noc na #mistnost — tmavší overlay
   (≈0.45), silnější záře #svetlky-zari, výraznější hvězdy v okně,
   plynulé přechody navazující na .vecer. Engine .noc zatím nepřidává;
   do reportu napiš přesný snippet + kam (engine.js → nastavPodne()).
2) Responzivita: media queries pro velmi úzká (<340px) a nízká (<620px)
   okna — dock, #telefon-mrezka, #panel, #app-prekryti, hlavně
   .hry-platno (420px) na nízkých displejích. Landscape hint: čistě CSS,
   pokud to jde (např. #stage::after přes @media (orientation: landscape)
   and (max-height: 520px)); pokud potřebuje HTML prvek, do reportu
   snippet + umístění (neimplementuj — soubor patří jinému agentovi).
3) Juice: doladit rytmus .prechod, toastů, count-up — jen drobnosti.
4) Projdi .msg-/.hud-/.hry-/.nst-/.prepinac sekce: konzistence s paletou
   (--spark #ff7a00, --srdce #ff4d6d, --zelena #2fa36b), rozestupy;
   ověř, že .hry-srdcko proteče celým plátnem a že .pryc
   nenabourává @keyframes hry-stoupat.
5) room.js jen ADITIVNÍ změny (nové SVG prvky/třídy pro noc). Kontrakt
   ID musí zůstat: #postava, #postava-hlava, #postava-oci,
   #postava-jiskry, #monitor-displej, #kruzovkova-svetla, #kocka-ocas,
   #okno-nebe-den, #okno-nebe-vecer, #okno-den, #okno-mesic,
   #svetlky-zari, #noce-overlay.

Report: co jsi změnil, přesný návod na napojení .noc do enginu, a cokoli
co potřebuje změnu v index.html/engine.js (snippet, ne implementace).
```

---

## Agent 3 — Obsah: Den 3 „Sedm minut slávy"

**Soubory (smí měnit):** jen nový `příběh/den3-demo.md` (draft; do `data.js`
ho až později integruje Agent 1)

**Úkoly:**
1. Přečti `příběh/shrnuti.md` (sekce Den 3 v1–v4), `příběh/přehled.txt`
   a `demo/js/data.js` (formát scény v hlavičce + existující dny 1–5).
2. Navrhni routing po dni 3 (2×2 matice; demo čísla) — buď Den 4 jako
   placeholder „brzy…", nebo navržená ID.
3. Napiš 4 verze dne 3 (v1 hvězda, v2 Rámec, v3 Zrcadlo, v4 Ticho),
   5 scén každá, jako hotový kopírovatelný JS ve formátu `window.DNY`
   (návrh ID 6–9), volby s plnýma poliemi (sledujici/laiky/stopa/
   footprint/vysledek/komentar/post).
4. Čísla dema: Den 2 končí ~15–90 sledujících; laiky v desítkách–stovkách
   (provize George 1 Kč/10 lajků); stopa 0/1/2.
5. Přidej návrh: 2–4 nové Zprávy (Ben, @mika.v, @studio.sedm, troll),
   George milník pro čísla dne 3, poznámky k liniím (Ben, Maminka,
   Talent Week, @studio.sedm) pro den 4+.

**Prompt pro agenta:**

```
Jsi scénárista hry „Vlogger Go Life" (demo), repozitář na tvém PC.
Píšeš VÝHRADNĚ nový soubor příběh/den3-demo.md — žádný kód neměníš,
žádné git příkazy kromě commitu tohoto jednoho souboru (malý commit,
před pushnutím `git pull`). Veškerý text česky, max 1–2 věty na repliku.

Čti (read-only): příběh/shrnuti.md (sekce „Den 3 – Sedm minut slávy",
den3_v1..v4), příběh/přehled.txt (pravidla, škála stopy, routování),
demo/js/data.js (formát scény v hlavičce; Den 1 id 1 a Den 2 id 2–5
jako reference tónu a čísel; configy GEORGE/ZPRAVY/ZAVER).

Vytvoř příběh/den3-demo.md s:
1) navrženým routovacím pravidlem po dni 3 (2×2: fanoušci × stopa,
   demo škála; Den 4 buď placeholder „brzy…", nebo navržená ID);
2) čtyřmi verzemi dne 3 — v1 hvězda (virální video, troll „cringe",
   Talent Week), v2 Rámec (opatrnost jako značka, troll DM o soukromí,
   TW s podmínkou „dům ne"), v3 Zrcadlo (meme „cringe king", WILDCARD
   do TW), v4 Ticho (tichý virál, TW „nemusíš nic dokazovat") — každá
   jako HOTOVÝ JS blok ve formátu window.DNY (návrh interních ID
   6/7/8/9, den: 3, nazev), 5 scén, pole podle formátu z hlavičky
   data.js: {id, cas, nazev, ukol, text, volby:[{id, text, popis,
   sledujici, laiky, stopa, footprint, vysledek, komentar, post}]};
3) čísla dema: Den 2 končí ~15–90 sledujících podle větve; delty
   sledujících +2..+8 (malé) až +12..+25 (velké); laiky desítky–stovky
   (kvůli provizím v George); stopa 0/1/2 na volbu;
4) návrh 2–4 nových Zprávy do window.ZPRAVY s podmínkovými funkcemi
   (Ben, @mika.v, @studio.sedm, popř. troll účet);
5) návrh George milníku pro čísla dne 3 (popis + castka);
6) poznámky: kde se v dni 3 objevují linie (Ben, @mika.v, Maminka,
   Talent Week, @studio.sedm) a co z toho plyne pro den 4+.

Report: shrnutí draftu (počet scén/voleb), navržená ID + routovací
matice, odhad čísel dne 3 (min/max na větev).
```

---

## Agent 4 — Dokumentace + audit kontraktů

**Soubory (smí měnit):** `demo/README.md`, `demo/UKOLY-TYM.md`

**Úkoly:**
1. Aktualizovat README: 6 funkčních aplikací (Sparkgram, George s provizemi
   a milníky, Zprávy chat, Hudba playlist, Hry mini-hra „Lajky déšť",
   Nastavení přepínače), tabulka routingu 4 verzí dne 2, zvuk (WebAudio,
   výchozí vypnuto).
2. Aktualizovat UKOLY-TYM: odškrtnout hotové úkoly člena 1 (George,
   mini-aplikace, 4 verze dne 2, zvuk) a člena 2 (výrazy postavy —
   commit f05dc1f); zapsat zbývající (napojení .nadsene/.prekwapeni,
   .noc, responzivita, Den 3 draft → integrace).
3. Audit kontraktů (read-only, jen report): `$("id")` engine↔index.html;
   třídy enginu↔style.css; data-app↔NAZWY_APP; data-dok↔handler;
   badge ID↔HTML. Nálezy s file:line do reportu — neopravovat.

**Prompt pro agenta:**

```
Jsi dokumentar a auditór kontraktů hry „Vlogger Go Life" (demo),
repozitář na tvém PC, Windows + Git Bash. Smíš měnit JEN demo/README.md
a demo/UKOLY-TYM.md — vše ostatní jen číst. Žádné git příkazy kromě commitu
svých dvou souborů (malý commit, před pushnutím `git pull`). Python 3.13
ano (skripty do dočasné složky, `python -I`); node/jq/gh nemáš.

1) Přečti aktuální stav: demo/index.html, demo/js/engine.js
   (renderSparkgram/George/Zpravy/Hudba/Hry/Nastaveni, provize, ROUTING,
   pip zvuk), demo/js/data.js (hlavička + configy + DNY id 1–5).
2) Aktualizuj README.md (stručně, zachovej strukturu): telefon má 6
   funkčních aplikací — Sparkgram; George (provize 1 Kč/10 lajků,
   milníky 10/25/50/100 sledujících, badge+toast); Zprávy (podmínkový
   chat, badge nepřečtených); Hudba (playlist); Hry (mini-hra „Lajky
   déšť", 15 s, odměna +1 sledující za 40 bodů, max +3); Nastavení
   (přepínače zvuk + vždy večer). Přidej tabulku routingu dne 2
   (sledující ≥15 × stopa ≥2 → Horečka/Zrcadlo/Rámec/Ticho) a poznámku
   že zvuk je výchozí vypnutý.
3) Aktualizuj UKOLY-TYM.md: do „Hotovo" přidej George výdělek +
   notifikace, mini-aplikace, Den 2 ve 4 verzích, WebAudio zvuk, výrazy
   postavy nadsene/prekwapeni (člen 2, commit f05dc1f). Do „Další
   úkoly" zapiš: napojení .nadsene/.prekwapeni do enginu, noc .noc
   (CSS + napojení), responzivita + landscape hint, juice, Den 3 draft
   (příběh/den3-demo.md) a jeho integraci do data.js. Do sekce Kontrakty
   přidej třídy .nadsene/.prekwapeni/.noc a ID #ap-zpravy-badge.
4) Audit kontraktů (read-only — NIC neopravuj): a) každé $("id")
   v engine.js vs index.html; b) třídy které engine přidává (skryto,
   vecer, react, sad, pop, minus, nadsene, prekwapeni, vybrana,
   ztlumena…) vs style.css; c) data-app vs NAZWY_APP; d) data-dok vs
   handler v init(); e) badge/CSS id vs HTML. Seznam nálezů s file:line.

Report: [Dokumentace: změny] + [Audit: nálezy file:line] + [Doporučení].
```

---

## Pořadí a merge

- Soubory se nepřekrývají → všichni mohou začít najednou.
- Doporučené pořadí merge: **Agent 1 (logika) → Agent 4 (docs) →
  Agent 2 (vizuál) → Agent 3 (draft)**; konflikt jen když dva pushnou
  README/UKOLY současně (řeší ten poslední).
- Po merge Agent 3: draft `příběh/den3-demo.md` integruje do `data.js`
  Agent 1 (sám, nebo hlavní agent).