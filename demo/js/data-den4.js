/* Den 4 „Za kamerou“ — čtyři verze (interní ID 11–14). Formát viz data.js. */
(function () {
  window.DNY = window.DNY || {};

  // ---------- v1 → 11: nejpopulárnější ----------
  window.DNY[11] = {
    id: 11, den: 4, nazev: "Za kamerou",
    sceny: [
      {
        id: "d4v1-s1", cas: "18:30", nazev: "Maminka u dveří", ukol: "Odpověz mamince",
        text: "Jsi doma v půl sedmé večer a ani nestihneš sundat boty. Maminka stojí u dveří se sklenicí vody. Ptá se, kdy jsi naposledy koukl z okna. Pak se zeptá, co s tím telefonem děláš celý den a proč jsi najednou jiný.",
        volby: [
          { id: "d4v1-s1-a", text: "Řekneš jí pravdu", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Řekneš jí o Talent Weeku. Maminka chce vědět, jestli se na tebe lidi opravdu dívají. Pokývneš a na chvíli se cítíš hodně malý.", komentar: [] },
          { id: "d4v1-s1-b", text: "Zkusíš to zamaskovat", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Řekneš, že si jen povídáš s kámoši na SPARKGRAMU. Maminka odpoví, že jasně a nebude tlačit. Ten zvláštní pohled ale z její tváře nezmizí.", komentar: [] },
          { id: "d4v1-s1-c", text: "Zavřeš dveře do pokoje", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Rychle zmizíš a dveře za tebou cvaknou. Skrz dřevo uslyšíš maminku zakašlat. Otázka, kterou nakonec neřekla, zůstává za dveřmi.", komentar: [] }
        ]
      },
      {
        id: "d4v1-s2", cas: "09:15", nazev: "Ben a ta dívka", ukol: "Uklidni Bena",
        text: "Je čtvrt na deset ráno a jsi na cestě do školy. Ben se dneska vůbec nesměje. Drží telefon s tvým profilem a včerejším postem z Talent Weeku, kde je vidět dívka z akce. Tiše se zeptá, jestli teď postuješ s ní.",
        volby: [
          { id: "d4v1-s2-a", text: "Uklidníš ho slovy", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Řekneš mu, že ta dívka je jen z Talent Weeku a že on je ten pravý kámoš. Ben odpoví, že jasně. Cítíš ale, že je mezi vámi něco křivé.", komentar: [] },
          { id: "d4v1-s2-b", text: "Ignoruješ to", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Řekneš mu, ať to nechá být a jde. Ben ztichne. Odteď nechodí vedle tebe, ale dva kroky za tebou.", komentar: [] },
          { id: "d4v1-s2-c", text: "Vyřešíš to novým postem", sledujici: 10, laiky: 70, stopa: 2,
            footprint: { typ: "kamarád", popis: "Ukázal jsi na fotce svého kamaráda Bena." },
            vysledek: "Večer postneš společné selfie s Benem. V komentářích se někdo ptá, odkud je ten druhý kluk. Ben to přečte a podívá se na tebe divně.",
            komentar: [{ uzivatel: "tereza_k", text: "Kdo je ten druhý kluk?" }],
            post: { emoji: "🤳", caption: "Jsme tým. Ben a já." } }
        ]
      },
      {
        id: "d4v1-s3", cas: "11:00", nazev: "Collab s @mika.v", ukol: "Odpověz @mika.v",
        text: "Je jedenáct a jsi na obědačce. Telefon pípne a píše ti @mika.v, který má obrovské publikum. Říká, že tvoje čísla jsou šikovná, a ptá se na společný collab post. Je to ten, kdo tě sleduje od druhého dne a na konci týdne zmizel.",
        volby: [
          { id: "d4v1-s3-a", text: "Přijmeš hned", sledujici: 25, laiky: 150, stopa: 1,
            footprint: { typ: "rutina", popis: "Oznámil jsi, kdy budeš postovat s @mika.v." },
            vysledek: "Odpovíš, že jasně. Odpověď přijde za tři sekundy: sraz v osm večer. Srdce ti buší.",
            komentar: [{ uzivatel: "mika.v", text: "Dneska v osm. Nezapomeň." }],
            post: { emoji: "📣", caption: "Dneska večer v osm collab s @mika.v. Jste u toho?" } },
          { id: "d4v1-s3-b", text: "Zeptáš se, co chce", sledujici: 5, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Zeptáš se, co z toho má on. Deset minut ticho, pak jen krátké „z toho?“ a zpráva zmizí. Cítíš směs úlevy a strachu.", komentar: [] },
          { id: "d4v1-s3-c", text: "Neodpovíš", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Zpráva zůstane nečtená a do večera zmizí ze zobrazení. Nevíš, jestli ses vyhnul něčemu špatnému, nebo ztratil šanci.", komentar: [] }
        ]
      },
      {
        id: "d4v1-s4", cas: "15:30", nazev: "Čtyři hodiny spánku", ukol: "Zvládni třetí den",
        text: "Je půl čtvrté a sedíš v hodině. Telefon ti celé dopoledne hučí a oči máš červené, protože jsi spal jen čtyři hodiny. Ben ti položí před obličej sešit. Říká, že jsi celou hodinu neřekl ani slovo.",
        volby: [
          { id: "d4v1-s4-a", text: "Dotáhneš to na maximum", sledujici: 12, laiky: 72, stopa: 1,
            footprint: { typ: "rutina", popis: "Ukázal jsi shrnutí celého svého dne." },
            vysledek: "V šest večer letí poslední post dne. Ruce se ti třesou, ale dotáhl jsi to. Nebo možná ne.",
            komentar: [],
            post: { emoji: "📊", caption: "Dnešek v číslech. Dotaženo do konce." } },
          { id: "d4v1-s4-b", text: "Dáš si přestávku", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Smažeš plánovaný post a SPARKGRAM se zeptá, jestli jsi si jistý. Timeline ztichne. Na chvíli ztichne i tvoje hlava.", komentar: [] },
          { id: "d4v1-s4-c", text: "Postneš selfie z únavy", sledujici: 6, laiky: 36, stopa: 1,
            footprint: { typ: "obličej", popis: "Ukázal jsi svůj vyčerpaný obličej z učebny." },
            vysledek: "Ve čtyři odpoledne postneš selfie z učebny. Vypadáš, jako bys nespal několik dní. Někdo se ptá, jestli jsi v pohodě, a ty nevíš, co odpovědět.",
            komentar: [{ uzivatel: "tereza_k", text: "Jsi v pohodě?" }],
            post: { emoji: "🥱", caption: "Učebna, čtvrtá hodina. Bez komentáře." } }
        ]
      },
      {
        id: "d4v1-s5", cas: "19:45", nazev: "Těžká čísla", ukol: "Zakonči den",
        text: "Je čtvrt k osmé večer a jsi ve svém pokoji. Telefon leží na stole a ty se na něj jen díváš. Čísla jsou dobrá, ale dneska se ti poprvé zdají nějak těžká. Přemýšlíš, jak dnešek zakončit.",
        volby: [
          { id: "d4v1-s5-a", text: "Znovu koukneš do čísel", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Profil, čísla, profil. Je dvě ráno a oči tě pálí. Znáš ale každé jediné číslo.", komentar: [] },
          { id: "d4v1-s5-b", text: "Půjdeš spát", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Nastavíš budík na šest. Poprvé za tři dny spíš s telefonem obrazovkou dolů. Možná to tak má být.", komentar: [] },
          { id: "d4v1-s5-c", text: "Postneš, že jsi unavený", sledujici: 2, laiky: 10, stopa: 1,
            footprint: { typ: "rutina", popis: "Napsal jsi, že jdeš spát a co tě čeká zítra." },
            vysledek: "Do story napíšeš, že jdeš spát a zítra je čtvrtý den Talent Weeku. Přijde pár reakcí a jedna z nich je srdíčko od @mika.v.",
            komentar: [{ uzivatel: "mika.v", text: "❤️" }],
            post: { emoji: "🌙", caption: "Jdu spát. Zítra je čtvrtý den Talent Weeku." } }
        ]
      }
    ]
  };

  // ---------- v2 → 12: populární, opatrný ----------
  window.DNY[12] = {
    id: 12, den: 4, nazev: "Za kamerou",
    sceny: [
      {
        id: "d4v2-s1", cas: "18:30", nazev: "Maminka u stolu", ukol: "Odpověz mamince",
        text: "Jsi doma v půl sedmé večer. Maminka na tebe čeká u stolu a drží sklenici vody. Říká, že sis všimla, že jsi dneska jiný. Nejde prý o to, co děláš, ale jak se na to díváš.",
        volby: [
          { id: "d4v2-s1-a", text: "Řekneš jí pravdu", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Řekneš jí o Talent Weeku a že je to pro tebe hodně. Maminka tě požádá, ať mluvíš. Řekneš jí víc, než jsi kdy řekl, a ona jen tiše naslouchá.", komentar: [] },
          { id: "d4v2-s1-b", text: "Zkusíš to ztlumit", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Řekneš, že se jen učíš nové věci. Maminka odpoví, že jasně a nebude tlačit. Ten pohled z její tváře ale nezmizí.", komentar: [] },
          { id: "d4v2-s1-c", text: "Změníš téma", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Začneš vyprávět o matematice. Maminka ztichne. Víš, že tohle nebyl správný moment na změnu tématu.", komentar: [] }
        ]
      },
      {
        id: "d4v2-s2", cas: "09:15", nazev: "Co ti brání?", ukol: "Rozhodni, co ukážeš",
        text: "Je čtvrt na deset a sedíš v hodině. Telefon pípne a SPARKGRAM píše, že je druhý den Talent Weeku. Tvoje čísla jsou skvělá a chtějí, abys ukázal víc. Ptají se, co ti brání.",
        volby: [
          { id: "d4v2-s2-a", text: "Držíš hranici", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Napíšeš, že dům ukazovat nebudeš, a následuje ticho. Řekl jsi ne něčemu, co ti mohlo přinést víc pozornosti. Paradoxně se cítíš líp, než jsi čekal.", komentar: [] },
          { id: "d4v2-s2-b", text: "Postneš vchod do domu", sledujici: 15, laiky: 90, stopa: 2,
            footprint: { typ: "dům", popis: "Ukázal jsi vchod do svého domu." },
            vysledek: "Večer postneš fotku vchodu, ale bez čísla domu. Sedíš a přemýšlíš, co jsi právě lidem ukázal. Je to víc, než jsi původně chtěl.",
            komentar: [{ uzivatel: "tereza_k", text: "Hezký vchod!" }],
            post: { emoji: "🏠", caption: "Tady to všechno začíná." } },
          { id: "d4v2-s2-c", text: "Postneš jen dveře", sledujici: 10, laiky: 60, stopa: 2,
            footprint: { typ: "dům", popis: "Ukázal jsi detail dveří svého domu." },
            vysledek: "Večer postneš detail dveří. Říkáš si, že je to správný kompromis. Ale možná ne.",
            komentar: [],
            post: { emoji: "🚪", caption: "Jen dveře. Víc neukážu." } }
        ]
      },
      {
        id: "d4v2-s3", cas: "11:30", nazev: "Otázka od @mika.v", ukol: "Odpověz @mika.v",
        text: "Je půl dvanácté a jsi na obědačce. Telefon pípne a píše ti @mika.v. Ptá se, jak vypadá tvůj pokoj. Díváš se na tu větu třikrát. Není to lajk ani follow, je to přímá otázka.",
        volby: [
          { id: "d4v2-s3-a", text: "Neodpovíš", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Zpráva zůstane nečtená. Sedíš v obědačce jako nikdo a právě tohle je tvoje obrana.", komentar: [] },
          { id: "d4v2-s3-b", text: "Popřeš to", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Napíšeš, že žádný pokoj nemáš. Následuje ticho. Je to první lež, kterou jsi někdy napsal.", komentar: [] },
          { id: "d4v2-s3-c", text: "Odpovíš vágně", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Napíšeš, že je to tady. Není to lež, ale ani pravda. Nevíš, co je z toho horší.", komentar: [] }
        ]
      },
      {
        id: "d4v2-s4", cas: "13:30", nazev: "Příliš dokonalý", ukol: "Odpověz Benovi",
        text: "Je půl druhé a pořád jsi na obědačce. Ben ti přiloží telefon k obličeji s tvým profilem. Říká, že jsi příliš dokonalý. Navrhuje, ať postneš něco lidského, co ukáže, že jsi normální. Přesně to tvému profilu chybí, ale zároveň se toho nejvíc bojíš.",
        volby: [
          { id: "d4v2-s4-a", text: "Postneš selfie s Benem", sledujici: 15, laiky: 90, stopa: 2,
            footprint: { typ: "kamarád", popis: "Ukázal jsi, jak vypadá tvůj kamarád Ben." },
            vysledek: "Večer postneš společné selfie. Někdo napíše, že o tobě konečně něco ví. Cítíš, že tohle bylo správné.",
            komentar: [{ uzivatel: "ben_h", text: "Konečně normální fotka." }],
            post: { emoji: "🤳", caption: "Já a Ben. Tak vypadáme doopravdy." } },
          { id: "d4v2-s4-b", text: "Váháš", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Řekneš mu, že si to musíš promyslet. Ben ztichne. Víš, že tohle chybí, ale pořád se toho bojíš.", komentar: [] },
          { id: "d4v2-s4-c", text: "Odmítneš", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Řekneš, že nechceš ukazovat víc. Ben jen odpoví, že jasně a že je to tak, jak chceš. Víš, že tohle chybí a že je to tvoje největší obava.", komentar: [] }
        ]
      },
      {
        id: "d4v2-s5", cas: "19:45", nazev: "Třikrát ne", ukol: "Zakonči den",
        text: "Je čtvrt k osmé večer a sedíš ve svém pokoji. Dneska ses už několikrát ohradil. Poprvé v životě se ptáš, jestli to všechno stojí za to. Odpověď přichází pomalu.",
        volby: [
          { id: "d4v2-s5-a", text: "Postneš myšlenku", sledujici: 10, laiky: 60, stopa: 1,
            footprint: { typ: "rutina", popis: "Napsal jsi veřejně o svých hranicích." },
            vysledek: "Napíšeš, že dnešek byl o hranicích. Někdo ti napíše, že to respektuje, protože to nikdo jiný nedělá. Víš, že je to pravda.",
            komentar: [{ uzivatel: "tereza_k", text: "Respekt. Tohle nedělá skoro nikdo." }],
            post: { emoji: "💭", caption: "Dnešek byl o hranicích." } },
          { id: "d4v2-s5-b", text: "Zvolíš ticho", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Říkáš si, že dneska už stačilo. Dáš telefon do nabíječky a koukáš na měsíc za oknem. Ráno se znovu podíváš na čísla.", komentar: [] },
          { id: "d4v2-s5-c", text: "Půjdeš spát", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Oči se ti zavírají. Uvědomíš si, že se vlastně těšíš na to, co bude dál.", komentar: [] }
        ]
      }
    ]
  };

  // ---------- v3 → 13: aktivní, bez úspěchu ----------
  window.DNY[13] = {
    id: 13, den: 4, nazev: "Za kamerou",
    sceny: [
      {
        id: "d4v3-s1", cas: "07:15", nazev: "První oficiální post", ukol: "Vyber první post",
        text: "Je čtvrt na osm ráno a jsi ve svém pokoji. Včera jsi postnul oznámení a dnes je první oficiální post. Stojíš před zrcadlem s telefonem v ruce. Snažíš se vypadat jako někdo, komu to všechno vyjde.",
        volby: [
          { id: "d4v3-s1-a", text: "Zkusíš fotku z pokoje", sledujici: 3, laiky: 18, stopa: 1,
            footprint: { typ: "pokoj", popis: "Ukázal jsi svůj pokoj." },
            vysledek: "Napíšeš, že je první den a všechno právě začíná. Post odletí a ty ho sleduješ. Pořád dál.",
            komentar: [],
            post: { emoji: "📸", caption: "První den. Tak jdeme na to." } },
          { id: "d4v3-s1-b", text: "Zvolíš jen text", sledujici: 5, laiky: 30, stopa: 1,
            footprint: { typ: "rutina", popis: "Napsal jsi, že začal tvůj první den Talent Weeku." },
            vysledek: "Napíšeš, že je první den a že jsi v tom. Je to málo, ale jsi v tom.",
            komentar: [],
            post: { emoji: "✍️", caption: "První den. Jsem v tom." } },
          { id: "d4v3-s1-c", text: "Nic nepostneš", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Nejdřív se chceš podívat, co o tobě lidi píšou. Pod starým postem před domem najdeš nový komentář.",
            komentar: [{ uzivatel: "kuba_88", text: "Cringe king vstoupil do TW, haha." }] }
        ]
      },
      {
        id: "d4v3-s2", cas: "09:15", nazev: "Komentáře", ukol: "Reaguj na komentáře",
        text: "Je čtvrt na deset a sedíš v hodině. Pod stolem ti zahučí telefon. Pod fotkou ze školního dvora se někdo ptá, jestli jsi ten kluk, co chodí do školy pěšky. Další píše, že jsi cringe king. Nikdo nepíše o samotném obsahu.",
        volby: [
          { id: "d4v3-s2-a", text: "Pojedeš v tom dál", sledujici: 6, laiky: 36, stopa: 1,
            footprint: { typ: "škola", popis: "Ukázal jsi, před jakou školou stojíš." },
            vysledek: "V jedenáct dopoledne letí selfie před školní bránou. Komentáře jsou ale pořád jen o tom memu.",
            komentar: [{ uzivatel: "kuba_88", text: "Meme je meme." }],
            post: { emoji: "🏫", caption: "Před školou. Další den, další post." } },
          { id: "d4v3-s2-b", text: "Uděláš si přestávku", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Smažeš plánovaný post a schováš telefon na dno tašky. Hodina běží a telefon mlčí.", komentar: [] },
          { id: "d4v3-s2-c", text: "Zkusíš změnit tón", sledujici: 8, laiky: 48, stopa: 1,
            footprint: { typ: "škola", popis: "Ukázal jsi video ze svého školního dvora." },
            vysledek: "Napíšeš, že nejsi jen meme, a postneš krátké video, jak na dvoře čteš verš. Poprvé někdo napíše, že je to vlastně docela něco.",
            komentar: [{ uzivatel: "tereza_k", text: "Tohle je vlastně docela něco." }],
            post: { emoji: "🎤", caption: "Nejsem jen meme. Tady je verš." } }
        ]
      },
      {
        id: "d4v3-s3", cas: "11:30", nazev: "Collab jen pro tebe", ukol: "Odpověz @mika.v",
        text: "Je půl dvanácté a jsi na obědačce. Píše ti @mika.v, že byste mohli udělat společný collab na Talent Weeku. Dodává, že to dělá jen pro tebe, protože s nováčky to nikdy nedělá. Je to ten s obrovským publikem, co tě sleduje od druhého dne.",
        volby: [
          { id: "d4v3-s3-a", text: "Hned přijmeš", sledujici: 12, laiky: 72, stopa: 1,
            footprint: { typ: "rutina", popis: "Oznámil jsi společný collab na dnešní večer." },
            vysledek: "Odpovíš, že jasně, a odpověď přijde hned: dneska v osm. Položíš talíř a předstíráš klid. Klidný absolutně nejsi.",
            komentar: [],
            post: { emoji: "📣", caption: "Dneska v osm collab s @mika.v. Přijďte!" } },
          { id: "d4v3-s3-b", text: "Zeptáš se, co chce", sledujici: 5, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Zeptáš se, co z toho má on. Pět minut ticho, pak jen krátké „z toho?“. Cítíš, že jsi měl prostě říct jasně.", komentar: [] },
          { id: "d4v3-s3-c", text: "Odmítneš", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Napíšeš, že díky, ale ne. Odpoví, že jako chceš, a konverzace končí. Cítíš směs úlevy a pocitu ztráty.", komentar: [] }
        ]
      },
      {
        id: "d4v3-s4", cas: "14:15", nazev: "Fotka z domu", ukol: "Rozhodni o fotce",
        text: "Je čtvrt na třetí a jdeš s Benem domů. Ulice je tichá. Ben říká, že ta fotka, jak vycházíš z domu, už není vtipná. Lidi se prý nesmějí s tebou, ale z tebe. Možná bys ji měl smazat.",
        volby: [
          { id: "d4v3-s4-a", text: "Smažeš ji", sledujici: -3, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Profil je teď čistší. Stojíš na rohu ulice a nevíš, jestli jsi smazal ránu, nebo jizvu.", komentar: [] },
          { id: "d4v3-s4-b", text: "Necháš ji tam", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Řekneš, že je to, jak to je. Ben jen pokývne. Jdete dál a telefon ti v kapse hřeje.", komentar: [] },
          { id: "d4v3-s4-c", text: "Postneš proti tomu", sledujici: 6, laiky: 36, stopa: 1,
            footprint: { typ: "rutina", popis: "Napsal jsi veřejně, že nejsi jen meme." },
            vysledek: "Večer postneš text, že nejsi jen meme, a ať se lidi podívají na tvůj profil. Někdo v komentářích napíše, že máš pravdu.",
            komentar: [{ uzivatel: "tereza_k", text: "Máš pravdu." }],
            post: { emoji: "💬", caption: "Nejsem jen meme. Podívejte se na můj profil." } }
        ]
      },
      {
        id: "d4v3-s5", cas: "18:00", nazev: "Celý den v telefonu", ukol: "Odpověz mamince",
        text: "Je šest hodin večer a jsi doma. Maminka stojí u dveří se sklenicí vody. Říká, že viděla, že jsi dneska postoval. Je to prý už hodně a jsi celý den v telefonu. Mlčíš, protože víš, že má pravdu.",
        volby: [
          { id: "d4v3-s5-a", text: "Řekneš jí pravdu", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Řekneš jí o Talent Weeku a že tě nikdo nesleduje. Maminka odpoví, že to ví a že ji právě to trápí. Odejde a ta věta zůstane viset v chodbě.", komentar: [] },
          { id: "d4v3-s5-b", text: "Zkusíš půlpravdu", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Řekneš, že jen postuješ snídani. Maminka odpoví, že jasně a nebude tlačit. Ten pohled ale nezmizí.", komentar: [] },
          { id: "d4v3-s5-c", text: "Zavřeš se do pokoje", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Zmizíš v pokoji a dveře za tebou cvaknou. Skrz dřevo uslyšíš maminku zakašlat. Otázka, kterou nakonec neřekla, zůstává za dveřmi.", komentar: [] }
        ]
      }
    ]
  };

  // ---------- v4 → 14: tichý a malý ----------
  window.DNY[14] = {
    id: 14, den: 4, nazev: "Za kamerou",
    sceny: [
      {
        id: "d4v4-s1", cas: "07:15", nazev: "První den", ukol: "Rozhodni, zda postnout",
        text: "Je čtvrt na osm ráno a jsi ve svém pokoji. Včera jsi přijal výzvu a dnes je první den Talent Weeku. SPARKGRAM ti píše, ať ukážeš, co umíš. Otevřeš kameru, zavřeš ji a otevřeš znovu. Ptáš se sám sebe, jestli vůbec postovat.",
        volby: [
          { id: "d4v4-s1-a", text: "Jeden malý post", sledujici: 4, laiky: 24, stopa: 1,
            footprint: { typ: "poloha", popis: "Ukázal jsi lavičku v parku, kam chodíš." },
            vysledek: "Vyfotíš lavičku v parku. Někdo se v komentářích ptá, jestli takhle vypadá klid.",
            komentar: [{ uzivatel: "tereza_k", text: "Takhle vypadá klid?" }],
            post: { emoji: "🌳", caption: "Lavička v parku." } },
          { id: "d4v4-s1-b", text: "Smažeš post a odpočineš si", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Plánovaný post zmizí z konceptů. Víš, že dneska nic nepostneš. Podivně ti je z toho fajn.", komentar: [] },
          { id: "d4v4-s1-c", text: "Úplné ticho", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Dneska se ani nepřihlásíš. Den proběhne bez telefonu v ruce. Večer se podíváš a je tam ticho, tvoje i to ostatní.", komentar: [] }
        ]
      },
      {
        id: "d4v4-s2", cas: "10:00", nazev: "Otázka od @mika.v", ukol: "Odpověz @mika.v",
        text: "Je deset dopoledne a jsi na svačině. Pod stolem ti zahučí telefon. Není to zpráva ze SPARKGRAMU, ale od někoho konkrétního. @mika.v, který tě sleduje od druhého dne, se tě konečně na něco ptá: proč postuješ tak málo.",
        volby: [
          { id: "d4v4-s2-a", text: "Odpovíš", sledujici: 3, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Napíšeš, že nevíš, ale že ti ticho sluší. Za minutu přijde: „Ticho ti sluší.“ Nevíš, co to mění, ale něco se děje.",
            komentar: [{ uzivatel: "mika.v", text: "Ticho ti sluší." }] },
          { id: "d4v4-s2-b", text: "Neodpovíš", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Zpráva zůstane nečtená a do večera ztmavne. Nevíš, jestli ses ulevil, nebo něco ztratil.", komentar: [] },
          { id: "d4v4-s2-c", text: "Popřeš to", sledujici: 3, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Napíšeš, že nepostuješ málo, ale přesně tolik, kolik chceš. Žádná odpověď nepřijde. Víš, že to byla správná cesta.", komentar: [] }
        ]
      },
      {
        id: "d4v4-s3", cas: "14:15", nazev: "Pomalu, ale jdeš", ukol: "Odpověz Benovi",
        text: "Je čtvrt na třetí a jdeš s Benem domů. Ulice je tichá. Ben říká, že postuješ tak málo, až to vypadá, jako bys to chtěl nechat. Možná to prostě není pro tebe. Víš, že je v té větě kus pravdy.",
        volby: [
          { id: "d4v4-s3-a", text: "Souhlasíš s ním", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Řekneš, že to tak může být. Ben odpoví, že je to v pohodě a že nejde o to postovat. Jdeš dál a cítíš se o kus lehčí.", komentar: [] },
          { id: "d4v4-s3-b", text: "Nesouhlasíš", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Řekneš, že v tom jdeš, i když pomalu. Ben se podívá a pokývne. Říká, že to pomalé je na tobě nejvíc.", komentar: [] },
          { id: "d4v4-s3-c", text: "Mlčíš", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Jdete a mlčíte. Cesta domů je dneska o kus delší než obvykle.", komentar: [] }
        ]
      },
      {
        id: "d4v4-s4", cas: "18:00", nazev: "Úplně klidný", ukol: "Odpověz mamince",
        text: "Je šest hodin večer a jsi doma. Maminka stojí u dveří se sklenicí vody. Říká, že sis všimla, že jsi dneska úplně klidný, a ptá se, co se děje. Víš, že klid je dneska pravá odpověď, ale zároveň nechtěná.",
        volby: [
          { id: "d4v4-s4-a", text: "Řekneš jí pravdu", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Řekneš, že jsi v týmu na SPARKGRAMU, postuješ málo, ale funguje to. Maminka se ptá, jestli opravdu. Pokývneš a ona se na chvíli usměje, jako by ti věřila.", komentar: [] },
          { id: "d4v4-s4-b", text: "Zkusíš půlpravdu", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Řekneš, že máš klidný týden a všechno je v pohodě. Maminka odpoví, že jasně a nebude tlačit. Ten pohled ale nezmizí.", komentar: [] },
          { id: "d4v4-s4-c", text: "Zavřeš se do pokoje", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Zmizíš v pokoji a dveře za tebou cvaknou. Skrz dřevo uslyšíš maminku zakašlat. Otázka, kterou nakonec neřekla, zůstává za dveřmi.", komentar: [] }
        ]
      },
      {
        id: "d4v4-s5", cas: "19:45", nazev: "Klidný profil", ukol: "Zakonči den",
        text: "Je čtvrt k osmé večer a sedíš v pokoji. Profil je klidný a čísla jsou malá. Přitom ti v hlavě dneska nebylo zle. Přemýšlíš, jak dnešek zakončit.",
        volby: [
          { id: "d4v4-s5-a", text: "Postneš „Klidný den“", sledujici: 3, laiky: 18, stopa: 1,
            footprint: { typ: "rutina", popis: "Napsal jsi, že byl klidný den." },
            vysledek: "Post odletí. Někdo napíše, že i tohle je obsah.",
            komentar: [{ uzivatel: "kuba_88", text: "I tohle je obsah." }],
            post: { emoji: "🌙", caption: "Klidný den." } },
          { id: "d4v4-s5-b", text: "Telefon na nabíječku", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Obrazovku otočíš dolů a koukáš na měsíc za oknem. A pak spánek.", komentar: [] },
          { id: "d4v4-s5-c", text: "Půjdeš spát", sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Nastavíš budík na půl sedmou. Poprvé za týden usneš dřív, než se stihneš podívat na čísla.", komentar: [] }
        ]
      }
    ]
  };
})();
