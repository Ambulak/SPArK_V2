# SPArK – shrnutí všech verzí příběhu

> Souhrn každého scénáře ve složce `příběh/`: podmínka, dějové shrnutí, klíčové body a průběžné linie.
> Parametry her, škála digitální stopy a pravidla routingu: viz `přehled.txt`.

**Struktura:** `den1.txt` je společný pro všechny hráče. Dny 2–7 mají každé 4 verze (v1–v4), které vybírá routing podle dvou statistik: **FANOUŠCI** (práh 40) × **přírůstek DIGITÁLNÍ STOPY během dne** (práh 10). Stopa je před hráčem skryta a odhalí se až v `zaver.txt`, kde **kumulativní** stopa (práh 50) a fanoušci (práh 40) vybírají epilog.

**Charakter verzí:**
- **v1** – Sparky je hvězda; popularity je hodně a stopu vůbec neřeší.
- **v2** – Sparky je populární, ale přemýšlí, co ukázal; hranice jsou jeho značka.
- **v3** – Sparky postuje hodně, ale skoro nikdo ho nesleduje.
- **v4** – Sparky ukazuje minimum a sleduje ho minimum.

---

## Den 1 – „První krok" (společný den)

### den1.txt
**Podmínka:** společný den pro všechny hráče (úvod + den 1).
**Shrnutí:** 13letý Sparky, který od 9 let snil o tom, že bude influencer, dnes zakládá účet „Sparky" na Instasparku. Den 1 (7:15–19:00) obsahuje pět rozhodnutí: první post, načasování, pomoc kamaráda Bena, reakce na první komentář a večerní zakončení. Na konci dne se podle statistik větví hra do čtyř verzí dne 2.
**Klíčové body:**
- **R1 – první post (7:15):** snídane (+2 fanoušky), outfit/OOTD (+4), fotka cesty do školy (+1 fanoušek, ale +4 stopa – první riziková volba), nebo nenatáčení („výmluva, která ho brala od 9 let").
- **R2 – timing:** postnout hned (+5), v oběd (+12) nebo večer (+20 – nejvíc lajků, ale celý den upnul jen na postování). Stopa roste podle obsahu z R1 (škála 1–8).
- **R3 – Ben:** Ben nabízí sdílet post se svými 400 sledujícími – souhlas (+8 fanoušků), odmítnutí (Ben ho víc respektuje) nebo prosba o lajk (+2, nepříjemné ticho ve škole).
- **R4 – první komentář:** chytrá odpověď s emotikonem (+6), lajk bez textu (bez rizika i osobnosti), ignorace (−1) nebo obranná odpověď (−2 – „znělo to agresivně").
- **R5 – večer:** reel „1 den na Instasparku" (+15, ale +8 stopa – ukazuje dům a školu, nejrizikovější volba dne), anketa ve story (+8), tiché story s oblohou (+2) nebo odpojení (bez efektu).
- Skrytá stopa se hráči nikdy nezobrazuje; den končí obrazovkou „DEN SKONČEN" a routováním do dne 2.
**Linie/postavy:** Sparky a kamarád Ben (400 sledujících, nabídka pomoci); Instaspark je hlas aplikace. Den 1 je čistý úvod bez konfliktů – stopa se teprve „nabaluje".

---

## Den 2

### den2_v1.txt – „Horečka"
**Podmínka:** FANOUŠCI ≥ 40 a velká stopa (den 1 narostl o 10 nebo více).
**Shrnutí:** Sparky je hvězda a den mu letí – každé rozhodnutí je post a lajků přibývá. Poprvé se ozve @mika.v (desítky tisíc sledujících, chce follow back) a večer přichází nabídka velkého účtu @studio.sedm. V pozadí pochybuje Ben, jestli toho Sparky nepostuje moc.
**Klíčové body:**
- Ranní video „start dne" letí (48 zhlédnutí za hodinu, +10 fanoušků, +5 stopa – prozrazuje ranní rutinu a pokoj).
- Společné selfie s Benem „Dvojka do školy" (+8/+6) – Ben od dneška bere Sparkyho jako partnera, ne kamaráda.
- @mika.v v hodině píše „follow back?"; follow back = +15 fanoušků (šance z „velké ligy"), ignorování Sparkyho dál otáčí.
- Oběd: Ben varuje („tuhle jsi toho možná trochu moc"); odpověď „Tohle je práce, bro" + fotka celého stolu (+12/+6 – prozradí celou partu spolužáků), nebo hodina bez postování, kdy lajky kapou i tak.
- Večer nabídka od @studio.sedm (400 tis. sledujících): přijmout hned (+25), vyjednat podmínky, nebo odmítnout.
- Zvrat: popularita přitahuje poprvé cizí lidi – velké účty i studio, kterým Sparky moc neříká, kdo je.
**Linie/postavy:** @mika.v se poprvé objevuje a komentuje včerejší post; Ben přechází z kamarádství na „partnerství" (v tichosti pochybuje); @studio.sedm otevírá novou obchodní linii.

### den2_v2.txt – „Rámec"
**Podmínka:** FANOUŠCI ≥ 40 a malá stopa (den 1 narostl o méně než 10).
**Shrnutí:** Sparky je oblíbený, ale před každým postem si klade filtr „ukážu tím něco soukromého?". Den je o hranicích: vyfocené okénko, otázka spolužačky po bydlišti, Benův tlak na „reálný obsah z domu" a DM od @mika.v s dotazem na školu. Večer volí, jestli v story ukáže rodinnou fotku, na které jsou v pozadí maminčina a tatínkova tvář.
**Klíčové body:**
- Ranní volba: vyfocený croissant (+6/+1, bezpečné) vs. výhled z okna prozrazující ulici (+10/+8) – letí, ale Sparky pochybuje, jestli to bylo moc.
- Spolužačka se ptá, kde bydlí: odmítnutí s úsměvem (= pevné hranice, respekt), zmiňování města (+2/+3) nebo útěk (−2 fanoušci).
- Ben navrhuje obsah z domu; kompromis „dveře bez čísla" (+5/+8) nebo celý dům (+8/+8) – „neříct Benovi ano" je tu poprvé prožito jako nová věc.
- @mika.v v DM: „Do jaké chodíš školy?" – jmenování školy znamená +10 stopa (osobní údaj) a nulovou odezvu.
- Večer rodinná fotka v pozadí: postnout ji (+7/+6, komentář „Krásná rodina!") nebo vyfocený strop / story bez ní.
- Zvrat: poprvé padá jméno města a potenciálně školy i rodina – linie Maminky (fotka) se připravuje.
**Linie/postavy:** @mika.v útočí konkrétní otázkou na soukromí; Ben tlačí k „reálnému obsahu z domu"; rodinná fotka (maminka, táta) vstupuje do hry poprvé.

### den2_v3.txt – „Zrcadlo"
**Podmínka:** FANOUŠCI < 40 a velká stopa (den 1 narostl o 10 nebo více).
**Shrnutí:** Sparky postuje hodně, ale má jen 9 fanoušků a 14 lajků – frustrace z „křičení do prázdna" roste. Den je introspektivní: spolužák ho na chodbě nahlas identifikuje podle fotek cesty do školy, Ben se ho ptá, proč tolik postuje nikým nesledován, a @mika.v nečekaně sleduje Sparkyho s 9 fanoušky. Večer poprvé listuje vlastními starými posty a pochybuje, jestli tam vůbec mají být.
**Klíčové body:**
- Ranní post „Den 2. Jdu do toho" přinese jen 8 lajků – počítání a nic; možnost dne bez postování.
- Story s otázkou „Co byste chtěli vidět?" odpoví dva („Víc o tobě", „nic, klid") – Sparky si to přečte znovu a znovu.
- Spolužákova veřejná narážka na fotky cesty do školy: „Jo, a co?", popření (nebyla to pravda) nebo smích – bolí to.
- Ben: „Je to jako křičet do prázdna"; odpovědi „jednou to prorazí", „dělám to pro sebe" (prvníkrát řečeno nahlas) nebo mlčení – žádná nezmění statistiky.
- @mika.v (desítky tisíc sledujících) začne sledovat Sparkyho s 9 fanoušky – follow back = +10, nebo jen analyzování jeho profilu.
- Večer staré posty: smazat polovinu (−2 fanoušci, mazání straší), nechat všechno, nebo upřímný post „Stále tady" (+5/+1).
**Linie/postavy:** @mika.v se objevuje a jeho follow je tu paradoxem (hvězda sleduje „menší"); Ben se stává hlasem pochybností, který Sparkyho nutí přehodnotit, proč vůbec postuje.

### den2_v4.txt – „Ticho"
**Podmínka:** FANOUŠCI < 40 a malá stopa (den 1 narostl o méně než 10).
**Shrnutí:** Nejtichší den: Sparky má 5 fanoušků a po celý den se ptá, jestli má jeho účet vůbec smysl. Ben se ho ptá, co se stalo a proč včera „byl úplně v tom", a večer přichází krize z pohledu malého účtu. Jediné světlo je @mika.v, který ho sleduje i s 5 fanoušky, a Benova nabídka sdílení, která by mu zvedla čísla.
**Klíčové body:**
- Ráno: malá story „káva" (+2/+1) nebo fotka croissantu (+3/+1), nebo den čistě pro sebe.
- Benova otázka „Co se stalo?": odpovědi „jde to pomalu", „možná to není pro mě", „uvidíme" – žádná bez mechanického efektu, čistě charakterní.
- @mika.v sleduje Sparkyho (desítky tisíc sledujících vs. 5 fanoušků); poděkování „Díky, že jsi tady" = +8 fanoušků, nebo jen tiché těšení se.
- Ben nabízí sdílení svého story (400 sledujících, slibuje ~30 fanoušků): přijetí = +9 fanoušků, ale Sparky pochybuje, jestli si to zasloužil; odmítnutí = poprvé zažije, že pomoc odmítl.
- Večer krize „Má tohle smysl?": jeden upřímný post „Stále tady" (+7/+1, 23 lajků) nebo odpojení bez postu.
- Zvrat: nejméně akce ze všech verzí – den je postavený na pochybnostech, ne na rozhodnutích o obsahu.
**Linie/postavy:** @mika.v sleduje i Sparkyho s 5 fanoušky (tajemný zájem potvrzen); Ben se tu stará aktivně (ptá se, nabízí sdílení) a je jediný, kdo si všiml, že to neklape.

---

## Den 3 – „Sedm minut slávy"

### den3_v1.txt
**Podmínka:** FANOUŠCI ≥ 40 a velká stopa (den 2 narostl o 10+).
**Shrnutí:** Sparkyho včerejší video virálně letí a fanoušci přibývají bleskurychle. Zažije prvního trola, dostane nabídku do Talent Weeku a volí téma týdne. Tón: je to hvězda a stopu vůbec neřeší.
**Klíčové body:**
- Ranní volba: oslavovací post (+12/+1), selfie s poděkováním (+15/+5 – rozeznatelná tvář a rutina) nebo ticho.
- První troll („cringe"): obranná odpověď = −4, smazání +2, chytrá odpověď se smajlíkem +6 (troll zmizí).
- Talent Week: přijmout hned (+20/+1, Ben: „To je velký, Sparky."), přijmout večer po zjištění podmínek, nebo odmítnout – odmítnutí přeskočí scénu TW v den 4 (nahradí ji obyčejný školní den).
- Téma TW: celý den sám (+18/+8 – dům, škola, parta), škola (+12/+3), město (+9/+3), mysteriózní teaser (+14/+1).
- Večer: shrnutí dne (+10/+1) nebo ticho/spánek; přemýšlí, jestli čísla jsou to, co chce.
- Mechanika dne: celodenní obsah + selfie + story mohou lehce vytáhnout stopu nad práh 10.
**Linie/postavy:** Poprvé přichází nabídka Talent Weeku (začíná zítra); Ben podpírá („hvězdo", obdivuje větší věci).

### den3_v2.txt
**Podmínka:** FANOUŠCI ≥ 40 a malá stopa (den 2 narostl o < 10).
**Shrnutí:** Sparky je oblíbený právě proto, že ukazuje málo – jeho opatrnost se stala značkou. Dostane DM od trola útočícího na soukromí a nabídku Talent Weeku s výzvou „ukáž nám, kdo jsi". Klíčový večer: Ben mu vyčítá, že je „příliš dokonalý".
**Klíčové body:**
- Croissantový post má 300+ lajků; poděkování s humorem (+10/+1) nebo stručné „Díky. Víc neřeknu." (+6).
- Troll v DM žádá o polohu/bydlení: odpověď = −3 (dal mu přesně to, co chtěl), smazání + nahlášení zanechává nepříjemný pocit, že se vůbec bál.
- Talent Week s podmínkou: přijmout s podmínkou „dům ne" (+12/+1) – poprvé v životě řekne „ne" něčemu velkému; váhat (+5) anebo přijmout nahoru (+15/+1).
- Téma v rámci podmínek: školní dvůr bez jména školy (+10/+3), město (+8/+3), teaser (+12/+1 – „tajemství je silnější než fotka").
- Benova výčitka: lidský post – selfie s Benem (+15, ale +6, rozeznatelný kamarád) nebo mlčení / otevřený dialog.
**Linie/postavy:** Benova linie vrcholí – konfrontace o „dokonalé" tváři Sparkyho; Talent Week se ptá na kompromis mezi soukromím a show.

### den3_v3.txt
**Podmínka:** FANOUŠCI < 40 a velká stopa (den 2 narostl o 10+).
**Shrnutí:** Starý post „cesta do školy" virálně exploduje (2000–3000 zhlédnutí), ale jako meme – „cringe king". Sparky má hodně zhlédnutí a málo fanoušků (15) a musí dokázat, že není ten z memu. Dostane nabídku do Talent Weeku jako WILDCARD.
**Klíčové body:**
- Meme vir: smát se s nimi (+5, ale uvědomí si, že to není vítězství), nebo se bolí a ignoruje.
- Troll „smaz si to": obranná odpověď = −3 a ví, že bylo špatně.
- WILDCARD do Talent Weeku: „tvůj obsah má duši" – není si jistý, jestli je to kompliment, nebo vtip na jeho účet; přijmout (+10/+1), váhat (+5) nebo odmítnout.
- Téma: odhalit se jako „jen kluk, který se snaží" (+10/+1 – „konečně něco lidského"), teaser (+8/+1) nebo město (+6/+3).
- Večer: frustrace ze 2000 zhlédnutí při 15 fanoušcích; upřímný post „dnešek nebyl nejlepší, ale jdu dál" (+6/+1) nebo mazání starých postů (−2 – „mazání straší").
**Linie/postavy:** Talent Week přichází jako WILDCARD (jiný důvod než v jiných verzích); Ben je po boku při volbě tématu.

### den3_v4.txt
**Podmínka:** FANOUŠCI < 40 a malá stopa (den 2 narostl o < 10).
**Shrnutí:** Sparky ukazuje minimum a právě proto si ho Instaspark všiml – „tichý, autentický". Malý virál: odpověď „kdo je tohle?" na tichou story. Troll se ptá, proč účet vůbec existuje. Talent Week mu nabízí místo s větou „nemusíš nic dokazovat" – nikdy předtím mu tohle nikdo neřekl.
**Klíčové body:**
- Story s kávou má 300–410 zhlédnutí; tiché představení („Jsem Sparky. Postuju málo.") +4/+1.
- Troll „proč tenhle účet vůbec existuje?": odpověď „Jsem tady. To je důvod." +3/+1, troll ustoupí („…jasné, klid").
- Talent Week s důrazem na ticho: přijmout bez oznámení (+6/+1); odmítnutí = v dnech 4–5 se scény TW nahradí obyčejnými školními dny.
- Téma: zůstat tichý (0/0 – „ticho je taky odpověď"), procházka ulicí (+4/+3) nebo text „Ticho je taky obsah" (+5/+1).
- Večer: „Den 3. Stále tady." (+4/+1) nebo ticho/spánek s telefonem obrazovkou dolů.
**Linie/postavy:** @mika.v ani Maminka zatím nevystupují; Talent Week je zde nabízen jako ocenění autenticity, ne popularity.

---

## Den 4 – „Za kamerou"

### den4_v1.txt
**Podmínka:** FANOUŠCI ≥ 40 a velká stopa (den 3 narostl o 10 nebo více).
**Shrnutí:** Sparky je hvězdou Talent Weeku, ale začíná cítit, že popularita mění vztahy. Maminka si všimne, že je „jiný", Ben žárlí na dívku z TW a @mika.v se vrací s nabídkou collabu. Den končí otázkou, jestli večer vyhrají čísla, nebo spánek.
**Klíčové body:**
- Maminka se ptá „kdy jsi naposledy koukl z okna?" – pravda, půlpravda nebo útěk do pokoje (bez statových efektů, čistě emoční).
- Ben žárlí na dívku z TW; post selfie s Benem vynese +10 fanoušků, ale +6 stopy (rozeznatelný kamarád) a Ben se divně podívá.
- @mika.v nabízí collab: přijetí = +25 fanoušků za 1 stopu (nejvýhodnější obchod dne); vážení skončí zmizením zprávy.
- Třetí den TW: Sparky spí 4 hodiny; push post +12/+2, vyčerpání selfie +6/+5 a komentář „Jsi v pohodě?"
- Mechanika: pokud hráč odmítl TW v den 3, scéna TW se nahradí obyčejným školním dnem.
- Večer: kontrola čísel do 2 ráno vs. poprvé za tři dny spát telefonem obrazovkou dolů.
**Linie/postavy:** Maminka poprvé explicitně vidí změnu; Benova linie přechází z kamarádství do žárlivosti a distanc („chodí dva kroky za tebou"); @mika.v se vrací a nabízí collab (jeho zmizení na konci týdne je naznačeno).

### den4_v2.txt
**Podmínka:** FANOUŠCI ≥ 40 a malá stopa (den 3 narostl o méně než 10).
**Shrnutí:** Sparky je respektovaný opatrnec – jeho hranice jsou jeho značka. Talent Week na něj tlačí „ukázat víc" a maminka si všimla změny v něm, ne v telefonu. Den je o třech vyslovených „ne" a otázce, jestli to stojí za to.
**Klíčové body:**
- TW se ptá „Co ti brání?"; držet hranici („nebudu ukazovat dům") je bez statů, ale emocionálně silné; ustoupit vchodem = +15/+8, kompromis dveřmi = +10/+8 – obě varianty těsně pod prahem routingu.
- @mika.v se ptá „jak vypadá tvůj pokoj?"; neochota odpovědět je obrana, odpověď „Nemám pokoj" = první napsaná lež.
- Ben navrhuje postnout něco lidského; selfie s Benem = +15/+6 (kamarád na fotce).
- Večer: post „dnešek byl o hranicích" +10/+1, komentář „Respekt. Nikdo to nedělá."
- Témata: integrita vs. růst, první lež, cena hranic.
**Linie/postavy:** Maminkina linie hloubí důvěru (naslouchá, když ji Sparky pustí blíž); Ben jako hlas „lidskosti" na profilu; @mika.v klade osobní otázky (od dne 2, zmizí v den 5).

### den4_v3.txt
**Podmínka:** FANOUŠCI < 40 a velká stopa (den 3 narostl o 10 nebo více).
**Shrnutí:** Sparky v TW postuje hodně, ale lidi ho vnímají jako „ten z memu" – nikdo nevidí obsah, jen vtipkují. @mika.v je jediný, kdo na něj myslí, Ben mu radí smazat trapnou fotku a maminka ho obviňuje z toho, že je celý den v telefonu.
**Klíčové body:**
- Ranní post z pokoje = +3/+5 (dokonce i „neúspěšný" post žene stopu nahoru); čistý text jen +5/+1.
- Cesta „změnit tón" (video s rapem na dvoře): +8/+5 a poprvé „hmm, to je něco".
- @mika.v nabízí collab „jen pro tebe – s nováčiky to nikdy nedělám": přijetí +12/+1.
- Benova žádost o smazání memu; smazat = −3 fanoušci (jediný záporný efekt dne), postnout proti = +6/+1.
- Maminka: „Jsi celý den v telefonu." – pravda, že nikdo nesleduje, visí mu ve chodbě.
- Statistiky drobné, ale stopa roste z každodenní rutiny (pokoj, škola).
**Linie/postavy:** @mika.v jako jediná pozornost („jen pro tebe" jako návnada); Ben zastává stranu ochrany („lidé se na tebe nesmějí dívat"); maminka potvrzuje izolaci; TW běží bez ohlasu.

### den4_v4.txt
**Podmínka:** FANOUŠCI < 40 a malá stopa (den 3 narostl o méně než 10).
**Shrnutí:** Sparky je tichý a TW mu nesedí – „postuj, postuj" je cizí rétorika. Den je o tom, že klid a minimum mohou být správně; maminka si všimne, že je „uplně klidný". @mika.v se znovu ptá a něco se mezi nimi poprvé mění.
**Klíčové body:**
- První den TW: malý post (lavička v parku) +4/+1; přestávka nebo úplné ticho bez statistické ztráty – den bez postů je „podivně fajn".
- @mika.v píše „proč postuješ tak málo?"; odpověď „ticho mi sluší" nebo pevná hranice = +3 fanoušci, stopa 0 – první smysluplná výměna s touto linií.
- Ben: „Možná tohle není pro tebe." – souhlas i nesouhlas („pomalu, ale v tom") jsou obě bez trestu; mlčení prodlužuje cestu domů.
- Maminka: klid jako nechtěná odpověď; pravda o „týmu na Instasparku" ji přiměje usmát se, jako by věřila.
- Večer: post „Klidný den." +3/+1 a komentář „i tohle je obsah."
- Mechanika: pokud hráč odmítl TW v den 3, scénu nahrazuje rozhodnutí, jestli dnešek vůbec něco začne.
**Linie/postavy:** @mika.v se zbližuje (jediný, kdo ho „vidí"); Ben přijímá Sparkyho pomalý rytmus; maminkina linie smířlivá; TW jako cizí prostředí, které Sparky opatrně obchází.

---

## Den 5 – „Všechno se otáčí"

### den5_v1.txt
**Podmínka:** FANOUŠCI ≥ 40 a velká stopa (den 4 narostl o 10+).
**Shrnutí:** Vrchol Talent Weeku, první Sparkyho post virálně letí (10 000 zhlédnutí) a @mika.v při tom zmizí bez slova. Den končí nabídkou partnerství a večerní otázkou, jestli jde jen o lajky.
**Klíčové body:**
- R1: starý první post (snídaně/croissant) má 10 000 zhlédnutí; poděkování +15 fanoušků, video-shrnutí +20/+2, ignorování bez změn.
- R2: Ben se ptá na zmizelý profil @mika.v; popření / přiznání / mlčení – Ben neverí nebo si to pamatuje, vždy bez vlivu na statistiky.
- R3: finále Talent Weeku – velké video vyhrává týden (+25/+8, ukáže celý den včetně domu a školy), tichá fotka oblohy 2. místo, žádný post = nic.
- R4: Instaspark nabízí status Partnera; přijetí +15, odmítnutí přináší „podivnou lehkost a podivný strach".
- R5: večerní otázka „je to jen o lajkech?" – postnout odpověď +10/+1, nebo nechat deník jen pro sebe (poprvé něco pro sebe, nikdo neuvidí).
- Maminka je zmíněna jen v retro-přehledu timeline (den 5 ji jako linii neřeší).
**Linie/postavy:** @mika.v mizí (prázdný profil, Ben Sparkyho laskavě testuje); Talent Week vrcholí a Sparky vyhrává; Benova linie vyústi v nepříjemnou konfrontaci; partnerství = „oficiální razítko na život".

### den5_v2.txt
**Podmínka:** FANOUŠCI ≥ 40 a malá stopa (den 4 nárůst < 10).
**Shrnutí:** Lidé respektují Sparkyho hranice, ale starý post s výhledem z okna (který ukázal víc, než chtěl) jde virálně. Den je o rovnováze mezi hranicemi a popularitou; @mika.v zmizí.
**Klíčové body:**
- R1: post má 8000 zhlédnutí, lidé srovnávají „mysleli jsme, že jsi jiný"; odpověď „ano, a změnil jsem to" +10, odvedení pozornosti na dnešek +12/+1.
- R2: Ben se ptá na @mika.v – stejné tři odpovědi jako v dalších verzích, stopa nemění, ale vztahová tenze zůstává.
- R3: finále TW – selfie s Benem a partou vyhrává (+25/+6, rozeznatelná parta – Sparky ví, že to byl přesně ten „víc, než chtěl"), obloha drží hranici (2. místo, +8/+1), ticho = 3. místo.
- R4: nabídka Partnera; přijetí +15, odmítnutí = „razítko znamená víc pozornosti a víc otázek".
- R5: Sparky dnes řekl „ne" čtyřikrát a ptá se, jestli se to vyplatí; postnout „dnešek byl o hranicích" +10/+1, jinak ticho a spánek.
- Maminka v souboru není (jen v úvodní retrospektivě) – linie dne je čistě hranice vs. popularita.
**Linie/postavy:** @mika.v zmizel (Benova konfrontace); Talent Week vyhrává buď „víc", nebo drží hranici; téma dne: udržitelnost odmítání – „stojí tohle za to?"

### den5_v3.txt
**Podmínka:** FANOUŠCI < 40 a velká stopa (den 4 nárůst ≥ 10).
**Shrnutí:** Talent Week vrcholí, ale Sparky je pořád „ten z memu" – a pak jeho stará fotka cesty do školy jde virálně, tentokrát s laskavými komentáři. @mika.v zmizel; zřejmě dnes měli collab.
**Klíčové body:**
- R1: stejná fotka, jiní lidé – 5000→6200 zhlédnutí, mix upřímných i „cringe" komentářů; odpověď každému +6, post „nevím, co se děje, ale díky" +8/+1.
- R2: @mika.v zmizel – Ben ví o plánovaném collabu v 8:00; herní poznámka: pokud hráč collab v den 4 odmítl, nahradit formulací „ten velký, co tě sleduje – ten zmizel".
- R3: finále TW – reel z celého týdne +10/+8 (nejrizikovější na stopu), tichý post „díky těm, co zůstali" +6/+1, žádný post = úleva; poznámka: při odmítnutí TW v den 3 scénu nahradit poslední obědačkou.
- R4: Partner jako „Wildcard Talent Weeku" – ne proto, že je slavný, ale proto, že je „jinej"; přijetí +10/+1 („odměna, nebo past?"), odmítnutí = „řekl ne něčemu, co mu možná dávalo smysl".
- R5: večer – postnout „nejsem sám" + výhled z okna na svou ulici = +8 fanoušků, ale +8 stopa: Sparky se u vlastní fotky přestane usmívat (zvratem končící momentka).
- Maminka vystupuje jen jako vzpomínka na timeline; vlastní linie dne 5 ji neřeší.
**Linie/postavy:** @mika.v mizí za dneška collabu (Ben prožívá zmizelý profil po boku Sparkyho); Talent Week pro Sparkyho znamená pomalé, bolavé otevírání se – poprvé „něco v hlavě zle nesedí".

### den5_v4.txt
**Podmínka:** FANOUŠCI < 40 a malá stopa (den 4 nárůst < 10).
**Shrnutí:** Sparky je celý týden tichý, ale jeho jediný malý post jde virálně s komentáři „tohle je ale klidný". Instaspark mu nabídne partnerství s důvodem „tichý, autentický" – poprvé mu někdo řekne, že jeho ticho je něco.
**Klíčové body:**
- R1: jediný post týdne má 3000→4100 zhlédnutí; odpověď každému +6, minimalistický post „dík." +5/+1 („i tohle je on").
- R2: @mika.v zmizel – tentokrát ho Ben zná jen jako „ten velký, co tě sledoval"; popření/mlčení i přiznání, žádné statistické dopady.
- R3: finále TW – tichý post „TW končí. Dík." +5/+1, větší video cesty domů +8/+3 („tohle jsem potřeboval vidět"), žádný post = úleva; stejná herní poznámka o odmítnutí TW v den 3.
- R4: nabídka Partnera s důrazem na autentické ticho; přijetí +8/+1 a Sparky se poprvé usměje „bez důvodu", odmítnutí = „řekl ne něčemu, co ti říkalo, že jsi v pořádku tak, jak jsi".
- R5: večerní post „den byl klidný. a to je dobře." +3/+1, nebo ticho/spánek; téma „malé číslo, velké číslo – záleží, od koho se na to díváš".
- Maminka není přítomna; emoční dění nese sám Sparkyho vztah k vlastnímu tichu.
**Linie/postavy:** @mika.v mizí (Benova scéna u svačiny); TW pro tichého Sparkyho končí překvapivě dobře – v4 je jediná verze, kde volba „mlčet" dává stabilní, pozitivní výsledek.

---

## Den 6 – „Denní svítání"

### den6_v1.txt
**Podmínka:** FANOUŠCI ≥ 40 a velká stopa (den 5 narostl o 10+).
**Shrnutí:** Sparky vyhrává Talent Week a Instaspark ho vyhlašuje vítězem týdne; maminka výsledek vidí a poprvé řekne slovo „práce". Den vrcholí prvním poděkováním fanouška a otázkou, zda Sparky postuje, když už nemusí.
**Klíčové body:**
- Výsledek Talent Weeku: 1. místo; rozhodnutí slavit postem „VÝHRA" (+30 fanoušků, +1 stopa) vs. skromný post (+8/+1) vs. ticho (+0).
- Komentář fanouška („Díky tobě jsem začala postovat… první, co jsem udělala pro sebe") – odpověď spustí vlnu dalších komentářů (+12 fanoušků).
- Ben navrhne story na zmizelý @mika.v; souhlas = story „Den 1 s mika" (+6/+1), nesouhlas nechá mezi nimi něco neřeknuté.
- Maminka chce vidět „tvoji práci"; pustit ji = proscrolluje celý timeline a řekne „teď to chápu".
- Poslední rozhodnutí: poprvé může úmyslně nepostovat – postnout znamená cítit, že to nebylo potřeba.
**Linie/postavy:** Maminka (návrat) aktivně prožívá výhru a chce porozumět Sparkyho „práci"; Talent Week končí vítězstvím; Ben vede ke vzpomínce na @mika.v – profil je prázdný.

### den6_v2.txt
**Podmínka:** FANOUŠCI ≥ 40 a malá stopa (den 5 nárůst < 10).
**Shrnutí:** Sparky obsazuje 2. místo v Talent Weeku a maminka se ho ptá „proč?" – odpověď zní, že neukázal víc. Fanoušci mu děkují za to, co neudělal; hranice se stávají jeho značkou.
**Klíčové body:**
- 2. místo v Talent Weeku; říct mamince pravdu („protože jsem neukázal víc") → „a to je správně"; post o štěstí = +10/+1.
- Klíčový komentář: „Respektuju, že jsi si neukázal všechno… děkuju, že jsi ty" – lidé děkují za to, co Sparky „neudělal".
- Odpověď na komentář otevře diskusi o hranicích (+12 fanoušků).
- Benův nápad na story k prázdnému profilu @mika.v: souhlas +6/+1, nesouhlas zanechá ticho mezi nimi.
- Maminka chce vidět Sparkyho „práci"; tři varianty (ukázat vše / odmítnout / ukázat jen čísla – na tu neví, co odpovědět).
- Večer volba nepostovat poprvé z vlastní vůle.
**Linie/postavy:** Maminka (návrat) potvrzuje Sparkyho hranice jako správné; Talent Week končí 2. místem a respektem; linie @mika.v přes Benův návrh vzpomínky.

### den6_v3.txt
**Podmínka:** FANOUŠCI < 40 a velká stopa (den 5 narostl o 10+).
**Shrnutí:** Sparky nezískává pódium, ale zvláštní zmínku „WILDCARD týdne" a status Partnera (divoká karta). Meme pod profilem podle slov Bena stále přitahuje největší pozornost. Den končí prvním pocitem dobrého dne bez velkých čísel.
**Klíčové body:**
- Výsledek TW: 1. místo @velka_liga, Sparky jen WILDCARD; oslavový reel ukáže dům, školu, ulici (+8 fanoušků, ale +8 stopa) – největší riziko dne.
- Komentář „postovat není o číslech… začal jsem postovat pro sebe" – odpověď „postuj pro sebe" +5/+1.
- Ben upozorní, že meme pod profilem je vidět dřív než cokoliv jiného; smazat = −3 fanoušci; postnout fotku zrcadla „Tady jsem začal" = +6/+5 (poprvé si uvědomí, že fotku z pokoje vidí celá země).
- Maminka chce vidět profil – kdyby jí ukázal vše, uviděla by pokoj, školu, ulici, Bena (herní pozn.: maminka „ví o všem" pro závěrečnou scénu).
- Večer varianta mimo Instaspark: zápis do sešitu („Den 6. Byl fajn.") poprvé mimo telefon, nebo ticho bez kontroly čísel.
- Pozn.: pokud hráč v den 5 odmítl status Partnera, nahradit ho „special mention" a odznak nesvítí.
**Linie/postavy:** Talent Week končí mimo pódium, ale s partnerským odznakem; maminka (návrat) naráží na kompletní digitální stopu; Ben řeší meme i vzpomínku; linie @mika.v tu není zmíněna.

### den6_v4.txt
**Podmínka:** FANOUŠCI < 40 a malá stopa (den 5 nárůst < 10).
**Shrnutí:** Sparky dostává místo pódia zvláštní zmínku „nejklidnější účet týdne". Klíčové slovo dne je „pro sebe" – fanoušek píše, že díky Sparkyho tichým postům začal postovat první věc pro sebe. Den končí prvním dnem, kdy si Sparky sám vybere nic.
**Klíčové body:**
- TW: 1. místo @velka_liga; Sparky „nejklidnější účet týdne" – skromná odpověď +4/+1, oslava „Jsem Partner!" +6/+1, ticho +0.
- Komentář o „první věci, co udělal pro sebe" – přesně to slovo, které Sparky celý týden hledal; odpověď „Pro sebe je to všechno. Drž to." +4/+1.
- Ben navrhne tichý vzpomínkový post na @mika.v (kdo ho sledoval, když ho nikdo nesledoval); souhlas +4/+1, odmítnutí / „uvidím" nechá viset nenapsanou větu.
- Maminka chce vidět profil – uvidí „ticho a v tom tichu tebe"; otázka „je to pro tebe málo, nebo dost?" nechá Sparky bez odpovědi.
- Večer dvovariantový závěr: tichý post s oblohou (+2/+1) nebo ticho vyžádané sám sebou (jen 2 možnosti).
- Pozn.: při odmítnutí Partnera v den 5 se odznak nerozsvítí a „Partner" se nahradí „special mention".
**Linie/postavy:** Talent Week končí oceněním klidu místo popularity; maminka (návrat) potvrzuje hodnotu ticha; Ben zastupuje vzpomínku na @mika.v; linie směřuje k autonomní volbě „nic".

---

## Den 7 – „Co z toho zbyde"

### den7_v1.txt
**Podmínka:** FANOUŠCI ≥ 40 a velká stopa (den 6 narostl o 10 nebo více).
**Shrnutí:** Poslední den jako hvězda. Sparky reflektuje sedm dní, rozlučuje se s lidmi kolem sebe, píše poslední post a večer uzavírá den před finální scénou. Tón: popularita je tady, otázkou je, co si Sparky z toho odnáší.
**Klíčové body:**
- Ráno (7:00): postnout „Den 7. Stále tady" (+12 fanoušků, +1 stopa) vs. tiché ráno nebo smazané rozloučení (bez změn).
- Rozloučení (8:30): Ben (poprvé za dny se usměje), maminka (ukáže timeline, řekne „díky, že jsi mi to ukázal") nebo DM na prázdný profil @mika.v – vše bez dopadu na stopu.
- Poslední post (12:00): velké video ze 7 dní (+20 fanoušků, +8 stopa – celý týden v jednom) nebo tichá fotka oblohy (+6, +1) nebo žádný post („možná je to ten nejupřímnější").
- Úspěch (16:00): čísla, pocit (Benův úsměv, maminka), nebo obojí – jedna z nejdůležitějších reflexí, bez mechanického dopadu.
- Večer (19:45): scrollovat timeline („tohle teprve začíná"), zavřít aplikaci, nebo story s oblohou (+1 stopa); vše vede do `zaver.txt`.
- @mika.v zůstává prázdný celý týden; rozloučení s ním je jen symbolické.
**Linie/postavy:** Ben, maminka i @mika.v se v rozloučení uzavírají; Talent Week zmíněn jen vzpomínkou ve videu ze 7 dní; linie končí předáním do `zaver.txt`.

### den7_v2.txt
**Podmínka:** FANOUŠCI ≥ 40 a malá stopa (den 6 narostl o méně než 10).
**Shrnutí:** Struktura je téměř identická s v1, ale Sparky je „respektovaný" – vědomě si hlídá, co ukázal, a stopa je malá záměrně. Reflexe směřuje k hranicím sdílení, ne k počtům.
**Klíčové body:**
- Ráno (7:15): postnout „Den 7. Stále tady" (+10/+1) nebo nechat ráno pro sebe.
- Rozloučení (8:30): stejně jako v1 – Ben, maminka nebo DM @mika.v, bez dopadu na statistiky.
- Poslední post (12:00): video ze 7 dní (+15/+6 – méně osobní než v1) nebo tichá fotka oblohy (+8, +1) nebo nic.
- Úspěch (16:00): místo „pocitu" (v1) varianta „Hranice" – úspěch je ukázat jen to, co chtěl, a nechat ostatní stranou; to je jádro verze 2.
- Večer (19:45): scrollování timeline, zavření aplikace nebo story s oblohou (+1) – vše do `zaver.txt`.
- Rozdíl oproti v1: menší zisky (+10 vs. +12, +15 vs. +20 fanoušků), menší přírůstek stopy u velkého videa (6 vs. 8).
**Linie/postavy:** Stejné uzavření jako v1 – Ben, maminka, @mika.v; Talent Week jen ve vzpomínce; končí předáním do `zaver.txt`.

### den7_v3.txt
**Podmínka:** FANOUŠCI < 40 a velká stopa (den 6 narostl o 10 nebo více).
**Shrnutí:** Sparky je „Partner", ale čísla jsou malá – celý týden postoval hodně, nikdo nesledoval. Den 7 klade otázku, jestli šlo o čísla, nebo o to, že vůbec byl. Hraje se s kontrastem mezi velkou stopou a malým úspěchem.
**Klíčové body:**
- Ráno (7:15): „Den 7. Poslední den." (+4, +1) nebo rozloučení „Sedm dní. Tohle byl můj týden." (+6, +1) nebo ticho.
- Rozloučení (10:30): Ben („nejlepší je, že zůstáváš"), maminka („Mám z tebe radost" – to je „pravé číslo"), nebo DM @mika.v zůstane v úložné, neposlána; varianta textu podle odmítnutí collabu v den 4.
- Poslední post (15:00): reel ze 7 dní (+10 fanoušků, +10 stopa – „v tom je všechno") nebo tichý post (+5, +1) nebo žádný.
- Úspěch (17:00): malá čísla – „ne, nedodělal jsem to" vs. „jo, byl jsem" vs. post „Úspěch není číslo. Ale číslo je úspěch taky." (+3, +1).
- Večer (20:30): post „Dobrou noc" (+2, +1), ticho, nebo scrollování od konce na začátek – u poslední volby herní poznámka: scéna se napojí na finální scénu „Stopa" v `zaver.txt`.
**Linie/postavy:** Ben a maminka se rozloučí přesně; @mika.v zůstává prázdný a rozloučení je neposlaná zpráva v úložné; finální scéna „Stopa" navazuje na scrollování timeline.

### den7_v4.txt
**Podmínka:** FANOUŠCI < 40 a malá stopa (den 6 narostl o méně než 10).
**Shrnutí:** Sparky celý týden zveřejňoval minimum a zůstal tichý; čísla i stopa jsou malé. Den 7 je dotazem, jestli šlo o to, co ukázal, nebo o to, kdo byl. Nejtichší a nejcitlivější varianta.
**Klíčové body:**
- Ráno (7:15): minimalistické posty – „Den 7." (+3, +1) nebo „Sedm dní. Tohle bylo ticho." (+5, +1, komentář „ticho bylo nejlepší"), nebo žádné ráno.
- Rozloučení (10:30): Ben („já zůstávám"), maminka („Mami, měl jsem klidný týden." → „Mám z tebe radost"), nebo DM @mika.v do úložné; herní poznámka: pokud hráč v den 6 souhlasil s postem „někdo, kdo se díval", rozloučení už proběhlo v timeline („Bylo to ono.").
- Poslední post (15:00): reel ze 7 dní (+8 fanoušků, +8 stopa, 90 zhlédnutí) nebo tichý post (+4, +1) nebo žádný – menší čísla než v3.
- Úspěch (17:00): shodná struktura jako v3 (čísla/ne, pocit/ano, oba/post).
- Večer (20:30): „Dobrou noc" (+2, +1), ticho, nebo scrollování timeline od konce na začátek s napojením na finální scénu „Stopa" (herní poznámka).
**Linie/postavy:** Ben a maminka uzavírají vzkazy; @mika.v zůstává prázdný s možnou variantou rozloučení podle volby z dne 6; scrollování finále navazuje na „Stopa" v `zaver.txt`.

---

## Závěr

### zaver.txt – „Závěr hry"
**Podmínka:** hra se sem dostane po dni 7 bez ohledu na verzi. Finální scéna „Stopa" je společná pro všechna prožití; epilog se vybírá podle kombinace dvou skrytých statů – FANOUŠCI (práh 40) a KUMULATIVNÍ DIGITÁLNÍ STOPA za celou hru (práh 50).
**Shrnutí:** Sparky sedí ve svém pokoji v 21:47 a scrolluje svou timeline od začátku až po první post. Poprvé (a naposledy) hra řekne, že posty neztrácí – Instaspark mu ukáže, že všech sedm dní, každý post a rozhodnutí tvoří trvalou digitální stopu. Hráč tak vůbec poprvé vidí statistiku, kterou hra celou dobu skrývala. Následně se podle fanoušků a stopy vybere jeden ze čtyř epilogů a hra končí titulkovou obrazovkou s tlačítkem „Hrát znovu".
**Klíčové body:**
- Čas a místo: pokoj, 21:47, Sparky v dlaních drží telefon a dívá se na vlastní profil.
- Rekapitulace obsahu za sedm dní: snídaně, outfit, cesta do školy, obědačka, Ben, maminka, @mika.v – „všechno".
- Sparky scrolluje nahoru na úplný začátek timeline a najde svůj první post (7:15, první ráno, prázdná obrazovka).
- Zpráva Instaspark: „Tvoje cesta není hotová… Všechno, co jsi postnul, zůstává. Tohle je tvoje digitální stopa – sedm dní, každý post, každé rozhodnutí. Nikdy se nezmizí."
- Ticho, pak druhý pohled: „Každý krok. Každá chyba. Každé „ne". Každé „ano"." Otázka Sparkyho „Co z toho zbyde?" dostává odpověď: „Tohle už musíš rozhodnout sám."
- Mechanika odhalení: epilog volí matice 2×2 – FANOUŠCI ≥/​< 40 a STOPA (celkem) ≥/​< 50.
- **„ZLATÝ ÚSVIT"** (fanoušků ≥ 40, stopa < 50): slavný a přitom čistý; lidé neznají jeho dům, školu ani rodinu. Usměje se: „Tohle jsem byl já. A tohle jsem si nechal."
- **„ZRCADLO"** (fanoušků ≥ 40, stopa ≥ 50): slavný a stopa obrovská. Zavře oči: „Tohle všechno jsem o sobě věděl celý čas. Jen jsem to nikomu nechtěl ukázat."
- **„TICHÝ PROUD"** (fanoušků < 40, stopa < 50): není slavný, stopa malá – pár story, pár snímků. Odloží telefon: „Tohle stačí."
- **„STÁLE TAM"** (fanoušků < 40, stopa ≥ 50): není slavný, ale stopa velká (dům, škola, obědačka, Ben, maminka). Odloží telefon: „Stále tam. I když mě nikdo nesleduje."
- Konec hry na obrazovce: „SPArK" / „Tvoje stopa zůstává. Tvoje cesta pokračuje." / [Hrát znovu].
**Linie/postavy:** Závěr uzavírá timeline retrospektivou – zmíní Benovi i mamičiny posty a @mika.v, ale nepřidává žádné nové dialogy; jediná „mluvící" postava je Instaspark (dvě sdělení); Talent Week se v souboru přímo neobjevuje.
