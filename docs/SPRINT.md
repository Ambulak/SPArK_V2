> # ⚠️ POZOR: V KÓDU JSOU DEV CHEATY (`devskip`, `?den=`, `?konec`) — PŘED FINÁLNÍ VERZÍ ODSTRANIT!
> Podrobnosti: [DEV-CHEATS-ODSTRANIT.md](DEV-CHEATS-ODSTRANIT.md)

# SPArK V2 — ultimátní zapřáhnutí týmu 3 lidí

> **AKTUÁLNÍ STAV (větev `integrace-7-dni`, 5. 12. 2026) — má přednost před starším textem níže.**
> Hra má sedm dní a závěr (den 1 z kolegovy verze `mobil_spark2`, dny 2–3 naše, dny 4–7
> ze scénáře). **Dopady voleb se hráči před závěrem NEZOBRAZUJÍ** — body níže, které
> požadovaly viditelné delty, pilulky u voleb nebo stopu v souhrnu dne, jsou zrušeny
> (viz `demo/README.md`). Trasování: `demo/js/data-routing.js`; závěr po dnech:
> `demo/js/data-zaver.js`. Ověřeno: headless průchod dnů 1–7 + závěr (3 různé cesty,
> bez chyb v konzoli, bez zobrazených dopadů), simulace 12 000 her: všech 24 verzí dnů 2–7
> a všechny 4 epilogy dosažitelné (každá verze dne nejméně ~8 % her).


**Cíl:** do neděle 6. 12. 2026 předat soudržné, krátké a hratelné demo Vlogger Go Life. Každý člen pracuje ve svém klonu repozitáře a se svou Claude/Copilot instancí. Nejdřív se spojí základní změny, pak běží tři jasně oddělené úkoly.

> **Poznámka k revizi (3 místo 4):** Role 4 (integrace) neexistuje jako samostatná role — koordinace a merge právo přechází na člena 1, kontrolní práce si členové 2 a 3 rozdělí podle svých souborů. Rozdělení Role 4 je níže, v sekci „Role 4 — integrace, funkčnost a předání → rozdělení mezi 3 členy".

Tento dokument je pracovní rozkaz, ne další zadání pro AI, aby „vymyslela plán“. Každá instance má číst svou roli, upravit přidělené soubory a připravit výsledek ke sloučení.

## Stav, ze kterého vycházíme

Hlavní hra je v demo/. Starší hra/ zůstává mimo tento sprint. V aktuálním zdrojovém základu už jsou:

- první tři herní dny, varianty Dne 2 a Dne 3 a závěrečný den DNY[10];
- Sparkgram, George, Zprávy, Hudba, Hry a Nastavení;
- volby, sledující, digitální stopa, ukládání a první minihra;
- telefon s ikonami aplikací a vlastní pokoj vykreslený jako SVG.

Připravený implementační balíček navíc obsahuje:

- vycentrování postavy a první ambientní vrstvu místnosti;
- nové vrstvy room-art.css a apps.css;
- náhled změny sledujících a digitální stopy přímo ve volbách;
- zapojení Troll lovce, ukládání jeho skóre a opravu úklidu minihry;
- opravený text úvodu, závěru dne a dokumentace.

### Jediný správný start

Archiv, který jsme kontrolovali, ukazuje větev grafika-mistnost jako aktivní. To nepotvrzuje, že odpovídá aktuálnímu GitHubu. Nikdo nesmí začít práci z archivu ani naslepo z této větve.

Nejdřív musí koordinátor přenést implementační balíček do kontrolní větve ve skutečném klonu repozitáře, zkontrolovat změny a dostat je do dohodnutého společného základu. Pokud už je balíček v GitHubu sloučený, tento krok se přeskočí.

Balíček změn: SPArK_V2_IMPLEMENTACNI_PATCH_v1.zip  
Plán a pokyny k jeho importu jsou uvnitř balíčku.

## Pravidla sprintu

1. Nikdo nepracuje přímo na main.
2. Všichni začínají z totožného, koordinátorem potvrzeného origin/main.
3. Každý upravuje pouze své soubory. Potřebná změna mimo vlastní roli jde přes požadavek koordinátorovi (člen 1).
4. Nejdřív přečti současný kód; nepřepisuj funkce, které už fungují.
5. Nepřidávej React, Three.js, balíčky ani build. Demo musí zůstat spustitelné otevřením demo/spark.html.
6. Používej vlastní kresby a grafické prvky. Vizuální reference je inspirace pro kompozici a energii, ne zdroj cizích assetů.
7. Herní texty česky, stručně: nejvýše dvě krátké věty v jedné replice.
8. Každá role odevzdá změnu v malé větvi a popíše: co změnila, jak se to ověřilo, co zbývá.
9. Koordinátor (člen 1) jako jediný slučuje pull requesty. Žádné force pushování, hromadné přepisování ani mazání cizích změn.

## Role 1 — hlavní scéna a postava

**Mise:** změnit pokoj z pracovní SVG skici na zapamatovatelnou herní scénu. Postava je střed obrazu, čitelná a viditelná během hraní.

**Vlastní soubory:**

- demo/js/room.js
- demo/css/room-art.css
- nové originální soubory v demo/assets/room/

**Nedotýkej se:** index.html, style.css, apps.css, engine.js, data.js, README.md.

**Konkrétní práce:**

1. Zachovej SVG viewBox 0 0 430 932 a ID používaná styly nebo enginem: postava, postava-hlava, postava-oci, postava-jiskry, monitor-displej, kruzovkova-svetla, kocka-ocas.
2. Propracuj perspektivu a vrstvy místnosti: světlo z okna, hloubku stěny a podlahy, pracovní stůl, kameru, plakáty a drobné osobní předměty. Každý detail musí podporovat příběh vloggera.
3. Postavu udrž uprostřed kompozice. Otestuj, že ji nepřekrývají obrazovky, rozhodovací panel ani dok.
4. Dotáhni rozdíl den/večer/noc a reakce postavy. Animace mají být jemné a krátké; respektuj nastavení omezeného pohybu.
5. Nech interaktivní prvky pokoje klikatelnými. Dekorativní SVG vrstva nesmí blokovat dotyk.
6. Přilož před/po snímky v rozměru 390×844 a širokém desktopovém okně.

**Hotovo, když:** pokoj působí jako propracovaná mobilní hra, postava je snadno rozpoznatelná a vycentrovaná, původní ID a klikací prvky fungují, layout se nerozbije při 390×844, 768×1024 ani 1920×1080.

**Větev:** feat/room-art

**Zadání pro Claude:**

> Pracuj přímo v projektu SPArK_V2, hlavní demo je ve složce demo/. Udělej vizuální práci, ne další návrh. Uprav jen demo/js/room.js, demo/css/room-art.css a případně nové vlastní soubory v demo/assets/room/. Zachovej viewBox 430×932 a existující SVG ID postava, postava-hlava, postava-oci, postava-jiskry, monitor-displej, kruzovkova-svetla, kocka-ocas. Postavu udrž vycentrovanou a viditelnou, scénu výrazně propracuj vlastními SVG/CSS detaily, dotáhni světlo a den/večer/noc. Nesahej do jiných souborů; případné požadavky na HTML/engine pošli koordinátorovi (člen 1). Připrav malý PR se screenshoty 390×844 a 1920×1080, popisem změn a ručního ověření.

## Role 2 — telefon, aplikace a vizuální rozhraní

**Mise:** telefon a obrazovky aplikací mají vypadat jako jedna skutečná herní sada, ne jako výchozí webové panely.

**Vlastní soubory:**

- demo/css/apps.css
- případné vlastní ikony v demo/assets/ui/

**Nedotýkej se:** index.html, style.css, room-art.css, room.js, engine.js, data.js, README.md.

**Konkrétní práce:**

1. Projdi skutečné DOM třídy enginu: #lihta, #panel, #dock, #telefon, #app-prekryti; Sparkgram .sg-*, George .gc-*, Hudba .hud-*, Zprávy .msg-*, Hry .hry-* a Nastavení .nst-*.
2. Dotáhni hlavní herní HUD, dok, ikony a všech šest obrazovek aplikací. Rozliš aplikace barvou, kartami a ikonografií; drž jednotné rozestupy, typografii a stav tlačítek.
3. Sparkgram musí přehledně ukazovat profil, příspěvky, lajky a komentáře. George ukazuje peníze a transakce. Žádný jiný prvek hry nesmí zobrazovat peněžní zůstatek.
4. Nech nahoře pouze počet sledujících. Nevytvářej popularitu ani druhý ukazatel skóre.
5. Zachovej čitelnost rozhodnutí a nových štítků „sledující“ / „digitální stopa“. Nepřekrývej postavu, nezmenšuj klikací plochy.
6. Ověř mobilní portrét, nízký viewport a desktop. Připrav screenshoty pro PR.

**Hotovo, když:** šest aplikací má jasně rozdílnou, kvalitní a sjednocenou podobu; text nepřetéká; veškerá tlačítka se dají pohodlně ovládat; postava zůstává ve scéně čitelná.

**Větev:** feat/apps-ui

**Zadání pro Claude:**

> Dokonči vizuální vrstvu telefonu a aplikací v SPArK_V2. Pracuj pouze v demo/css/apps.css a případně demo/assets/ui/. Kód enginu čti, ale neupravuj. Vylaď HUD, telefon, dok a obrazovky Sparkgramu, George, Zpráv, Hudby, Her a Nastavení. Hra zobrazuje jen sledující; peníze patří pouze do George. Zachovej postavu viditelnou, štítky změny sledujících a digitální stopy čitelné a všechna tlačítka ovladatelná. Použij vlastní grafické prvky. Odevzdej změnu a snímky 390×844 / 1920×1080; chybějící DOM nebo chování napiš koordinátorovi (člen 1) místo editace jeho souborů.

## Role 3 — krátký příběh, volby a důsledky

**Mise:** zkrátit a zostřit hratelný příběh. Hráč si má pamatovat konkrétní rozhodnutí a jejich cenu, ne dlouhé vysvětlování.

**Vlastní soubor:**

- demo/js/data.js

**Pouze ke čtení:** příběh/shrnuti.md, příběh/přehled.txt, příběh/den1.txt, příběh/den2_v1.txt až den2_v4.txt, příběh/den3_v1.txt až den3_v4.txt, příběh/zaver.txt.

**Nedotýkej se:** engine.js, index.html, CSS, room.js a zdrojových textů v příběh/.

**Konkrétní práce:**

1. Přečti celý současný data.js. Den 1, čtyři varianty Dne 2, čtyři varianty Dne 3 a DNY[10] už existují. Nezakládej je znovu.
2. Projdi demo od začátku do konce. Vyškrtni opakované vysvětlování, obecné AI fráze a dlouhé monology. Každá replika má znít jako konkrétní postava v konkrétní situaci.
3. U každé důležité volby zajisti srozumitelný trade-off: více sledujících znamená osobnější obsah a větší stopu; bezpečnější volba chrání soukromí, může ale zpomalit růst.
4. Zachovej český jazyk, krátké věty a následky. Každá stopa musí později ovlivnit komentář, zprávu, routing nebo finále.
5. Zachovej schéma scén a voleb používané enginem: id, cas, nazev, ukol, text, volby; v každé volbě id, text, popis, sledujici, laiky, stopa, footprint, vysledek, komentar a případně post.
6. Zachovej globály window.DNY, window.ROUTING, window.GEORGE, window.ZAVER a window.POMOCNA. Nezvyšuj rozsah na Dny 4–7.
7. Do popisu PR přilož stručnou route tabulku: které počty fanoušků a stopy vedou do jednotlivých verzí Dne 2 a Dne 3; potvrď dosažitelnost všech čtyř finálních epilogů.

**Hotovo, když:** průchod je výrazně kratší, všechny větve dávají smysl, žádná klíčová volba není bez následku, názvy/postavy se nemění náhodně a routing i epilogy zůstávají dosažitelné.

**Větev:** feat/story-demo

**Zadání pro Claude:**

> Zkrať a zostři skutečný demo příběh v SPArK_V2. Uprav pouze demo/js/data.js. Nezakládej znovu části, které už existují. Čti příběh/shrnuti.md, pravidla a současný data.js. Uprav dialogy tak, aby byly konkrétní, česky přirozené a nejvýše dvě krátké věty na repliku. Každá důležitá volba musí ukázat trade-off mezi růstem sledujících a digitální stopou a její důsledek se musí vrátit později. Zachovej datové schéma, všechna ID, routing, ukládání kompatibilní s enginem, zprávy, George a čtyři epilogy. Dny 4–7 do dema nepřidávej. Odevzdej jen data.js a route tabulku; žádné jiné soubory neupravuj.

## Role 4 — integrace, funkčnost a předání (rozdělena mezi 3 členy)

**Mise:** zajistit, že všechny hotové části tvoří jednu hru, kterou tým dokáže spustit a předvést. Protože v týmu nejsou 4 lidé, Role 4 neexistuje jako samostatná; rozchází se na koordinaci (člen 1) a kontrolní práce (členové 2 a 3 podle níže).

**Rozdělení mezi 3 členy:**

| Práce Role 4 | Koho se týká | Jak |
|---|---|---|
| Fáze 0: kontrolní větev, patch, společný baseline | **Člen 1 (koordinátor + merge právo)** | Koordinátor zakládá kontrolní větev, sjednotí origin/main a je jediný, kdo merguje PR (řídí se pravidly Role 4 níže). |
| Bod 2: průchod D1 → D2 → D3 → DNY[10], save/load, restart, návrat z aplikací | **Člen 2** | Ruční QA po sloučení na main; chyby v enginu hlásí koordinátorovi, neopravuje je přímo. |
| Body 3 + 6: obě minihry, HUD (jen sledující), peníze jen v George | **Člen 3** | Ověří minihry a datový kontrakt; data.js drží, takže kontrakt ověřuje nejlépe. |
| Bod 8: README + finální kontrolní checklist | **Člen 2** | Aktualizuje README.md; checklist shromažďuje od všech. |
| Bod 5: pořadí skriptů, připojení CSS v index.html | **Člen 1** | Drží index.html jako součást koordinace baseline. |

**Vlastní soubory:**

- demo/js/engine.js, demo/spark.html, demo/README.md — **jen koordinátor (člen 1)**

**Nedotýkej se:** data.js, room.js, room-art.css, apps.css, style.css, cizích assetů. (Člen 2 a 3 neupravují ani engine/index/README — ty posílají koordinátorovi.)

**Konkrétní práce (kontrolní body, rozdělené podle tabulky výše):**

1. Zajisti kontrolní větev pro první patch a rozeslání přes pull request; nikdo nezačne z neověřené grafika-mistnost.
2. Po sloučení prvního patch baselinu ověř celé demo na společném main. Zkontroluj start, pojmenování, pokračování, restart, trasu D1 → D2 → D3 → DNY[10], ukládání a návrat z aplikací.
3. Zkontroluj všech šest aplikací a obě minihry. Troll lovec se musí zastavit při zavření nebo změně aplikace; odměna a skóre se připíší jen po dokončení.
4. Udržuj herní data kompatibilní. Když je potřeba změna datové struktury, požádej člověka 3.
5. Udržuj obrazové kontrakty. Připojení CSS a modulů řeší koordinátor (člen 1) v index.html. Aktuální pořadí skriptů: room.js, data.js, minihry.js, engine.js. Samostatný zvuk.js zůstává nenačtený, protože engine má vlastní zvuk.
6. Zkontroluj, že v horní liště je jen počet sledujících a že peníze jsou pouze v George.
7. Oprav jen skutečné chyby. Nepřepisuj CSS nebo SVG; pošli přesnou reprodukci jejich vlastníkovi.
8. Aktualizuj README podle skutečného stavu a připrav finální kontrolní checklist pro předvádějícího.

**Hotovo, když:** lze otevřít demo/spark.html přímo v prohlížeči a bez chyby projít celý demo průchod; save/load a restart fungují; šest aplikací a dvě minihry se otevřou a zavřou; README odpovídá buildu; PR obsahuje screenshoty a kontrolní výsledek.

**Větev:** feat/demo-integration — **není samostatná**; koordinátorem je člen 1, kontrolní body plní člen 2 a 3 podle tabulky rozdělení. Člen 1 při mergingu drží větev feat/demo-integration jen pokud někdo potřebuje oddělené integrační změny v engine/index/README.

**Zadání pro Claude (člen 1 — koordinátor + integrace):**

> Jsi koordinátor a integrátor dema SPArK_V2 (tým mají tři lidé, nikdo samostatný integrátor). Nejdřív ověř živý GitHub stav a přenes startovací patch na kontrolní větev. Pak integruj práci členů 2 a 3 přes jejich PR. Upravuj pouze demo/js/engine.js, demo/spark.html a demo/README.md. Zajisti průchod D1 → D2 → D3 → DNY[10], start/continue/restart, všech šest aplikací, obě minihry, ukládání a správné zobrazení sledujících / peněz — nebo nech člena 2 a 3 ať tyto kontrolní body ručně ověří a ty výsledky zapracuješ. Zachovej datové a SVG kontrakty; cizí soubory neopravuj přímo. Proveď ruční průchod v prohlížeči na výsledné společné větvi a přilož seznam ověřených kroků. Ty jediný slučuješ PR do main.

## Git a pořadí slučování

### Fáze 0 — předání společného základu

Koordinátor (člen 1; původně role 4) v existujícím klonu:

1. Zkontroluje nezcommitnuté změny a aktuální větev.
2. Zjistí nejnovější origin/main v živém GitHub repozitáři.
3. Založí kontrolní větev, přenese implementační patch a zkontroluje celý diff.
4. Spustí ruční první průchod a otevře PR.
5. Po schválení sloučí patch do main a oznámí týmu přesný společný commit.

Když patch už tým přenesl a sloučil, koordinátor jen ověří commit a pokračuje.

### Fáze 1 — tři souběžné větve

Každý po potvrzení nového společného main vytvoří právě svou větev:

- feat/room-art (člen 1, který je zároveň koordinátor)
- feat/apps-ui (člen 2)
- feat/story-demo (člen 3)

Role 1–3 pracují paralelně. Člen 1 (koordinátor) drží vlastní změny v engine/index/README odděleně (feat/demo-integration, jen pokud jsou potřeba) a provádí kontrolu kontraktů. Člen 2 a 3 plní kontrolní body z rozdělení Role 4. Žádný člověk nezačne na jiné větvi kvůli „rychlé opravě“.

### Fáze 2 — PR a pořadí merge

Merge právo má koordinátor (člen 1). Sjednocuje:

1. feat/story-demo — první, protože engine závisí na schématu a obsahu.
2. feat/room-art — po kontrole SVG ID a screenshotů.
3. feat/apps-ui — po kontrole všech aplikací a rozložení.
4. feat/demo-integration (pokud existuje) — poslední, znovu založená/aktualizovaná proti hlavní větvi po předchozích mergech.

Každý PR obsahuje jen soubory vlastníka. Po každém sloučení koordinátor aktualizuje své větve a kontroluje konflikty. Změny na main jsou výsledkem review; nikdo neprovádí force push.

## Časový plán do předání

- **T+0 až T+20 min:** ověřit Git základ, přenést patch a rozdat role.
- **T+20 až T+100 min:** tři paralelní práce; první použitelná verze každé části, žádné dlouhé návrhové dokumenty.
- **T+100 až T+130 min:** PR review, opravy kontraktů a vizuální screenshoty.
- **T+130 až T+180 min:** merge v daném pořadí, koordinátor (člen 1) s členy 2 a 3 řeší skutečné integrační chyby.
- **T+180 až T+240 min:** společný průchod, opravy P0, označení verze demo 1.0.1.
- **Po T+240 min:** feature freeze. Jen opravy, které brání spuštění nebo dokončení dema.

Pokud máte méně času, zachovejte stejné pořadí. Vyřaďte nové funkce a ponechte jen P0.

## Předváděcí checklist

- [x] Demo se otevře dvojklikem na demo/spark.html.
- [x] Hráč zadá jméno a může pokračovat v uloženém průběhu.
- [x] Postava je ve scéně vycentrovaná a rozpoznatelná.
- [x] Všechny volby zobrazují, jak mění sledující a digitální stopu.
- [x] Peníze se zobrazí pouze v George.
- [x] Sparkgram ukáže profil, příspěvky, lajky a komentáře.
- [ ] Jdou otevřít a zavřít Sparkgram, George, Zprávy, Hudba, Hry a Nastavení.
- [ ] Jdou spustit obě minihry; odměna a nejlepší skóre se ukládají.
- [ ] Zavření aplikace uprostřed minihry odstraní její timery a prvky.
- [ ] Jde dokončit D1, vybraná varianta D2, vybraná varianta D3 a DNY[10].
- [ ] Digitální stopa z dřívějších rozhodnutí se vrací v pozdějším obsahu a finále.
- [x] Čtyři varianty D2, čtyři varianty D3 a všechny epilogy jsou dosažitelné.
- [ ] Rozhraní se nerozbije v 390×844 a 1920×1080.
- [x] Po restartu lze začít novou hru; pokračování načte předchozí stav.
- [x] V konzoli není chyba, která blokuje hru.
- [ ] README a týmový plán popisují přesně sloučenou verzi.

## Stav QA — 5. 12. 2026 (po sloučení Role 1–4 do main)

Sloučeno do main koordinátorem: `feat/room-art` (room-art.css), `feat/apps-ui`
(apps.css), `feat/demo-integration` (engine/index/README v1.0.1).
Společný commit: **2518596**.

**Statická QA** (python -I, skript v temp adresáři): **47/47 PASS**

- index.html: všechny reference existují; pořadí CSS `style → room-art → apps`;
  skriptů `room → data → minihry → engine`; `zvuk.js` záměrně nenačtený
  (Role 4 bod 5 — engine má vlastní zvuk).
- CSS: style/room-art/apps vyvážené závorky; room-art.css cílí jen na
  `#mistnost` a SVG pokoje, je pod UI a neblokuje dotyk.
- data.js: dny 1–10, 122 voleb, ID unikátní, `cas` platný, žádné C1 znaky,
  žádná anglictina v českých řetězcích.
- Kontrakty: engine (MINIHRA2 `spust`/`ukonci`, `_nejlepsiSkore2`, `.rano`/
  `.noc`, výrazy `.nadsene`/`.decidovany`/`.unaveny`), room.js (SVG ID +
  viewBox 430×932), minihry.js (`window.MINIHRA2`) — OK.
- **Simulace routingu** (Python, přesná logika ROUTING + POMOCNA): po dni 1
  dosažitelné všechny 4 verze D2 (2–5), po dni 2 všechny 4 verze D3 (6–9),
  ve finále všechny 4 epilogy (prahy 40 fanoušků / 5 stopy).

**Headless smoke** (Edge headless, harness v temp, hra z `file://`): start →
scéna dne 1, Sparkgram i noc/večer se vykreslí; konzole bez chyb; probe
neměřil žádný prvek přes viewport (0 overflow).

**Důkazy k zaškrtnutým bodům checklistu** (5. 12., po mergech Role 1–4):

- Otevření z `file://`: headless Edge načte `demo/spark.html` přímo bez
  serveru, hra naběhne na úvodní obrazovku — stejná cesta jako dvojklik.
- Jméno + pokračování: test „s8" — při existující save je tlačítko
  „Pokračovat ve hře" viditelné, po kliknutí mizí `#uvod`, `#panel` je
  viditelný a save obsahuje `{jmeno: Misa, den: 1}`; zadání jména ověřeno
  flow `#input-jmeno` → `#btn-start` na všech harness stránkách.
- Postava vycentrovaná: `qa-shots/qa-den1-pokoje.png` a `story-s0-volby` —
  obličej postavy nad `#panel` (posun `translate(-65,-240)` v `room.js`).
- Dopad voleb: `engine.js` přidává u každé volby pilulku `.volba-delta`
  (`+N ♥`, `stopa +N`, nebo „bez dopadu"); `apps.css` ji umisťuje absolutně
  vpravo nahoře tlačítka, takže panel nepřidává výšku a postava nezůstává
  schovaná; na snímku s0 vidět u všech 4 voleb dne 1.
- Peníze jen v George: `Kč` se renderuje jen v kartě `.gc-zustatek`
  (George) a v toastu provize; HUD nahoře zobrazuje jen ♥ sledující.
- Sparkgram: `qa-shots/qa-sparkgram.png` — profil, příspěvky, lajky,
  komentáře.
- 4×D2 / 4×D3 / epilogy: simulace routingu výše (Python, přesná logika
  `ROUTING` + `POMOCNA`).
- Restart / pokračování: test „s8" (výše) a test „s9" — start hry →
  `HRA.restart()` → reload → save smazán, `#uvod` viditelný, `#panel`
  skrytý. (Pozor pro budoucí QA: `restart()` volá `location.reload()`,
  pod `--virtual-time-budget` se musí test psát jako dva přechody (flag v
  `sessionStorage`), jinak se smyčka reloadů nekonečně opakuje.)
- Konzole: žádné chyby v žádném z headless běhů (smoke, s0–s9, noc).

**Otevřené body (předvedení / manualně):**

1. ~~**Postava za rozhodovacím panelem.**~~ **VYŘEŠENO 5. 12.** Celá
   pracovní zóna (kroužkovka, stůl, monitor, klávesnice, postava, kamera)
   je v `room.js` zabalená do `<g id="pracovni-zona" transform="translate(-65,-240)">`
   — postava, obličej i monitor jsou nad `#panel` i na nejtěsnějším
   viewportu (headless 496×704; snímky v `qa-shots/`). Kompozice u stolu
   se nezměnila, jen je posunutá výš a doleva vedle police (x ≥ 236);
   okno a police zůstávají nedotčené.
2. **Snímky 390×844 a 1920×1080.** Headless Edge tohoto buildu ignoruje
   `--window-size` (layout 496×704, screenshot ořezaný) — pixelové mobilní/
   desktop snímky doplnit v pravém prohlížeči; checklistový bod „rozhraní se
   nerozbije v 390×844 a 1920×1080" zatím ručně neověřen.
3. Položky checklistu vyžadující člověka v prohlížeči (zvuk zap/vyp, minihry
   za běhu, ukládání nejlepšího skóre, návrat z aplikací uprostřed minihry,
   plný průchod D1→D10 klikáním) projít před předvedením. Save/load a
   restart headless ověřeny 5. 12. (testy s8/s9, viděte důkazy výše).

## Definice hotového dema

Demo je hotové, když nový člověk bez vysvětlování otevře hru, pochopí základní volbu, zahraje si krátký příběh, uvidí následky digitální stopy, otevře aplikace v telefonu a dostane jeden smysluplný závěr. Vizuální kvalita, krátký obsah a stabilní průchod mají přednost před přidáváním dalšího rozsahu.