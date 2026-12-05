"use strict";

/* ============================================================
   DEN 4 – „Za kamerou" (4 varianty podle statistik z dne 3)
   Schéma dle story1.js. Den 4 se odehrává v době, kdy běží
   Talent Week (pokud hráč nepřijal TW v den 3, scéna TW se
   v v1 a v4 nahrazuje obyčejným školním dnem – flag twDeclined).
   ============================================================ */

const DEN4 = {

  /* ================= V1 – hvězda, stopu neřeší ================= */
  v1: {
    title: "Za kamerou",
    intro:
      "Talent Week je v plném proudu a Sparky v něm je celé, co kdy chtěl. " +
      "Čísla rostou a telefon mu hučí v kapse celý den. Ale Maminka si poprvé " +
      "všimla, že je jiný. Ben se dívá divně. A @mika.v se vrací s nabídkou, " +
      "kterou málokdo dostane.",

    decisions: [
      /* ---- Maminka: „Kdy jsi naposledy koukl z okna?" ---- */
      {
        time: "Ráno",
        scene:
          "Ráno před školou. Maminka stojí v kuchyni se sklenicí vody a dívá se " +
          "na Sparkyho tak, že se jí skoro nedaří najít slova. Ptá se ho, kdy " +
          "naposledy vůbec koukl z okna. A proč je najednou jiný.",
        prompt: "Co odpoví Mamince?",
        options: [
          {
            text: "Řekne jí pravdu",
            fans: 0, trace: 0,
            out: "Sparky jí řekne, že je v Talent Weeku a že postuje obsah, který prostě funguje. Maminka odpovědí, že to vidí. On se cítí jako hodně malý člověk."
          },
          {
            text: "Zamaskovat to půlpravdou",
            fans: 0, trace: 0,
            out: "Řekne, že si jen tak povídá s kámoši na Instasparku. Maminka odpoví, že jasně, a nebude tlačit. Ale ten zvláštní pohled z její tváře nezmizí."
          },
          {
            text: "Prostě zavře dveře do pokoje",
            fans: 0, trace: 0,
            out: "Sundá boty a rychle zmizí. Dveře za sebou cvaknou. Skrz dřevo uslyší maminku zakašlat. Na druhé straně zůstává otázka, kterou nakonec neřekla."
          }
        ]
      },

      /* ---- Ben žárlí na dívku z TW ---- */
      {
        time: "9:45",
        scene:
          "Cesta do školy. Ben čeká jako obvykle, ale dneska se vůbec nesměje. " +
          "Drží telefon s jeho profilem na obrazovce – včerejší post z Talent " +
          "Weeku a v pozadí dívka z akce. Tiše se ptá, jestli teď postuje s ní.",
        prompt: "Otázka zní tak tiše, že to bolí víc. Co Sparky udělá?",
        options: [
          {
            text: "Zklidní ho",
            fans: 0, trace: 0,
            out: "Řekne, že ta dívka je jen z Talent Weeku a že Ben je jeho pravý kámoš. Ben odpoví, že jasně. Ale něco mezi nimi je teď zřetelně křivé – a Sparky to přesně ví."
          },
          {
            text: "Ignorovat to",
            fans: 0, trace: 0,
            out: "Řekne mu, ať si to dá na starosti, a jdou. Ben ztichne. Odteď už nechodí vedle něj. Chodí dva kroky za ním."
          },
          {
            text: "Společné selfie s Benem",
            fans: 10, trace: 6,
            out: "Postnou selfie – vyjde to lépe než osmdesát lajků. Někdo se ptá, odkud ten druhý kluk je. Ben si to přečte a podívá se na Sparkyho divně. Možná to zhoršilo."
          }
        ]
      },

      /* ---- @mika.v nabízí collab ---- */
      {
        time: "11:30",
        scene:
          "Obědačka. Telefon mu pípne: zpráva od @mika.v. Píše, že Sparkyho čísla " +
          "jsou šikovná, a ptá se, jestli by neudělali společný collab post. " +
          "Je to ten účet, co ho sledoval od druhého dne.",
        prompt: "Jak odpoví @mika.v?",
        options: [
          {
            text: "Přijme hned",
            fans: 25, trace: 1, set: "collabAccepted",
            out: "Odpověď přijde za tři sekundy: sraz v osm večer. Srdce mu buší. Neví ale, že na konci týdne tenhle účet zmizí."
          },
          {
            text: "Váží se a ptá se, co z toho má on",
            fans: 5, trace: 0,
            out: "Deset minut ticho. Pak jen krátké: z toho? A zpráva zmizí. V něm zůstává směs úlevy a strachu."
          },
          {
            text: "Neodpoví",
            fans: 0, trace: 0,
            out: "Zpráva zůstane nečtená a do večera zmizí. Neví, jestli se vyhnul něčemu špatnému, nebo právě ztratil šanci."
          }
        ]
      },

      /* ---- Třetí den TW (nebo obyčejný den, když TW odmítl) ---- */
      {
        unless: "twDeclined",
        time: "15:30",
        scene:
          "Hodina. Třetí den Talent Weeku – Sparky spal jen čtyři hodiny a má " +
          "rudé oči. Celé dopoledne mu telefon hučí kvůli kontrole čísel. Ben " +
          "mu před obličej položí sešit: celou hodinu neřekl ani slovo.",
        prompt: "Co s vyčerpáním udělá?",
        options: [
          {
            text: "Pojede na maximum",
            fans: 12, trace: 2,
            out: "Večer postne shrnutí dne. Sbere 60 lajků, ruce se mu třesou. Ale dotáhl to. Nebo možná ne."
          },
          {
            text: "Potřebuje přestávku",
            fans: 0, trace: 0,
            out: "Smaže plánovaný post a timeline ztichne. Na chvíli ztichne i jeho hlava."
          },
          {
            text: "Selfie z vyčerpání",
            fans: 6, trace: 5,
            out: "V čtyři odpoledne postne selfie z učebny. Na fotce vypadá, jako by nespal několik dní. Někdo napíše: Jsi v pohodě? Odpovědět neumí."
          }
        ]
      },
      {
        if: "twDeclined",
        time: "15:30",
        scene:
          "Obyčejný školní den. Žádný Talent Week, žádné výzvy – jen hodiny, " +
          "oběd a telefon, který leží obrácený na lavici. Poprvé za týden je " +
          "Sparkyho den úplně normální.",
        prompt: "Jak dnešek prožije?",
        options: [
          {
            text: "Postne fotku školního dvora",
            fans: 3, trace: 3,
            out: "Odpoledne postne dvůr školy. Sbere pár lajků a nikdo se ho na nic neptá. Den uteče jako každý jiný."
          },
          {
            text: "Nepostuje nic",
            fans: 0, trace: 0,
            out: "Den uteče bez jediného postu. A poprvé za týden ho to vůbec nevadí."
          },
          {
            text: "Ponechá den pro sebe",
            fans: 0, trace: 0,
            out: "Všechno nechá na sobě. Ben si toho nevšimne, telefon zůstává ticho. Sparky si poprvé řekne, že takhle taky jde žít."
          }
        ]
      },

      /* ---- Večer: čísla, nebo spánek ---- */
      {
        time: "19:45",
        scene:
          "Konec dne. Čísla jsou dobrá – opravdu dobrá. Ale dneska se jim " +
          "poprvé zdají nějak těžká. Sparky sedí v pokoji a dívá se na telefon.",
        prompt: "Jak dnešek zakončí?",
        options: [
          {
            text: "Bude ještě kontrolovat čísla",
            fans: 0, trace: 0,
            out: "Profil. Čísla. Profil znovu. Je dvě ráno, oči ho pálí. Ale zná už každé jediné číslo."
          },
          {
            text: "Půjde spát – telefon obrazovkou dolů",
            fans: 0, trace: 0,
            out: "Nastaví budík na šest ráno. Poprvé za tři dny spí s telefonem obrazovkou dolů. Ráno je ticho. Možná to tak má být."
          },
          {
            text: "Story: Jdu spát",
            fans: 2, trace: 1,
            out: "Do story napíše, že jde spát a že zítra bude pokračovat. Přijde čtrnáct reakcí. A jedno srdíčko od @mika.v."
          }
        ]
      }
    ],

    end:
      "Den 4 je pryč. Čísla jsou skvělá a Maminka zůstala s otázkou, kterou " +
      "nakonec neřekla. Zítra Talent Week pokračuje – a Sparky poprvé neví, " +
      "jestli ho čísla živila, nebo požrala."
  },

  /* ================= V2 – hranice jako značka ================= */
  v2: {
    title: "Za kamerou",
    intro:
      "Sparky je oblíbený – a právě proto, že ukazuje málo. Jeho hranice jsou " +
      "jeho značka. Ale dneska na něj Talent Week tlačí, aby ukázal víc, " +
      "a Maminka si všimla změny. Ne v telefonu. V něm.",

    decisions: [
      /* ---- Maminka: změna v něm, ne v telefonu ---- */
      {
        time: "Ráno",
        scene:
          "Ráno. Maminka ho čeká u stolu. Nemá v ruce telefon, jen sklenici " +
          "vody. Říká, že si všimla, že je dneska jiný – ne v tom, co dělá, " +
          "ale v tom, jak se na to dívá.",
        prompt: "Řekne jí něco o Talent Weeku?",
        options: [
          {
            text: "Řekne jí pravdu",
            fans: 0, trace: 0,
            out: "Řekne, že je v Talent Weeku a že je to pro něj hodně. Maminka ho nechá mluvit. Sedne si k ní a řekne víc, než kdy řekl. Ona jen tichounce naslouchá."
          },
          {
            text: "Ztlumí to",
            fans: 0, trace: 0,
            out: "Řekne, že se jen tak učí nové věci. Maminka odpoví, že jasně, a nebude tlačit. Ale ten pohled z její tváře nezmizí."
          },
          {
            text: "Změní téma",
            fans: 0, trace: 0,
            out: "Začne vyprávět o matematice. Maminka ztichne. V tu chvíli ví, že tohle není správný moment na změnu tématu."
          }
        ]
      },

      /* ---- TW: „Co ti brání?" ---- */
      {
        time: "9:45",
        scene:
          "V hodině mu pípne telefon. Talent Week: druhý den, čísla jsou skvělá " +
          "a Instaspark se ptá, co mu brání ukázat víc. V hlavě mu běží obraz " +
          "domu, Maminky a jeho pokoje. Odpověď si musí napsat sám.",
        prompt: "Co ti brání? Co odpoví?",
        options: [
          {
            text: "Drží hranici: dům ne",
            fans: 0, trace: 0,
            out: "Napíše, že dům ukazovat nebude. Následuje ticho a pak úleva – řekl ne něčemu, co mu mohlo přinést víc lajků. Cítí se líp, než čekal."
          },
          {
            text: "Ustoupí a postne vchod",
            fans: 15, trace: 8,
            out: "Večer postne fotku vchodu do domu – bez čísla. Sbere 120 lajků. Ale sedí a přemýšlí, co tím lidem právě ukázal. Víc, než chtěl."
          },
          {
            text: "Kompromis: jen dveře",
            fans: 10, trace: 8,
            out: "Postne detail dveří. Sbere 80 lajků. Říká si, že to byl správný kompromis. Ale možná ne."
          }
        ]
      },

      /* ---- @mika.v: jak vypadá tvůj pokoj? ---- */
      {
        time: "11:30",
        scene:
          "Obědačka. Zpráva od @mika.v ptá se, jak vypadá Sparkyho pokoj. " +
          "Dívá se na tu větu třikrát. Není to lajk ani follow – je to přímá " +
          "osobní otázka.",
        prompt: "Odpoví?",
        options: [
          {
            text: "Neodpoví",
            fans: 0, trace: 0,
            out: "Zpráva zůstane nečtená. Sedí si v obědačně jako dosud. Právě tohle je jeho obrana."
          },
          {
            text: "Napíše: Nemám pokoj",
            fans: 0, trace: 0,
            out: "Odpověď odešle a pak následuje ticho. Uvědomí si, že napsal něco, co není pravda. Je to první lež, kterou kdy napsal."
          },
          {
            text: "Odpoví vágně",
            fans: 0, trace: 0,
            out: "Napíše něco neurčitého a odešle. Není to lež ani pravda. Neví, co je z toho horší."
          }
        ]
      },

      /* ---- Ben: postni něco lidského ---- */
      {
        time: "13:30",
        scene:
          "Stále obědačka. Ben mu přiloží telefon k obličeji – Sparkyho profil. " +
          "Říká, že je příliš dokonalý, a navrhuje postnout něco lidského. " +
          "Přesně to profilu chybí. A přesně to, čeho se nejvíc bojí.",
        prompt: "Co s Benovým nápadem?",
        options: [
          {
            text: "Souhlasí: selfie s Benem",
            fans: 15, trace: 6,
            out: "Večer postne společné selfie. Sbere 90 lajků a někdo napíše, že konečně něco ví o něm. Sparky ví, že tohle bylo to pravé."
          },
          {
            text: "Váhá",
            fans: 0, trace: 0,
            out: "Řekne, že si o tom musí nejdřív přemýšlet. Ben ztichne. Ví, že to chybí – ale pořád se toho bojí."
          },
          {
            text: "Odmítne",
            fans: 0, trace: 0,
            out: "Řekne, že nechce ukazovat víc. Ben jen přikývne – je to tak, jak chce. Ale Sparky ví, že tohle mu profil sebere."
          }
        ]
      },

      /* ---- Večer: dnešek byl o hranicích ---- */
      {
        time: "19:45",
        scene:
          "Večer v pokoji. Dneska řekl ne už třikrát. Poprvé v životě se ptá, " +
          "jestli to všechno stojí za to. Odpověď přichází pomalu.",
        prompt: "Jak dnešek zakončí?",
        options: [
          {
            text: "Postne: Dnešek byl o hranicích",
            fans: 10, trace: 1,
            out: "Post letí a sbere 60 lajků. Někdo napíše, že mu to respektuje – protože to nikdo jiný nedělá. A je to pravda."
          },
          {
            text: "Volí ticho",
            fans: 0, trace: 0,
            out: "Dá telefon do nabíječky a kouká na měsíc za oknem. Ticho. A pak spánek. Ráno se znovu podívá na čísla."
          },
          {
            text: "Půjde rovnou spát",
            fans: 0, trace: 0,
            out: "Oči se mu zavírají. Vlastně se těší na to, co bude dál. A pak spánek."
          }
        ]
      }
    ],

    end:
      "Den 4 je pryč. Tři „ne” dneska zněly – a přesto se mu ulevilo. " +
      "Zítra bude den 5 a hranice se začnou lámat."
  },

  /* ================= V3 – hodně postuje, nikdo nesleduje ================= */
  v3: {
    title: "Za kamerou",
    intro:
      "Sparky v Talent Weeku postuje hodně – ale lidi ho znají jen jako ten " +
      "z memu. Nikdo nevidí obsah, všichni vtipkují. Jen jeden účet mu dneska " +
      "píše něco, co myslí vážně. A Maminka už ví, že je celý den v telefonu.",

    decisions: [
      /* ---- Ranní post z pokoje ---- */
      {
        time: "7:45",
        scene:
          "Ráno v pokoji. Včera postnul oznámení, dneska je první oficiální " +
          "post Talent Weeku. Sparky stojí před zrcadlem a snaží se vypadat " +
          "jako někdo, komu to všechno vyjde.",
        prompt: "Co postne?",
        options: [
          {
            text: "Fotka z pokoje",
            fans: 3, trace: 5,
            out: "Post letí a sbere 28 zhlédnutí. Dívá se na to. Sleduje to. Sleduje to pořád dál."
          },
          {
            text: "Jen text",
            fans: 5, trace: 1,
            out: "Napíše, že je první den a že je v tom. Dvanáct zhlédnutí. Malé. Ale je v tom."
          },
          {
            text: "Nic – radši komentáře",
            fans: 0, trace: 0,
            out: "Otevře ten starý post před domem. Nový komentář: cringe king vstoupil do TW, haha. Sparky to čte a neví, co na to."
          }
        ]
      },

      /* ---- Komentáře: nikdo nevidí obsah ---- */
      {
        time: "9:45",
        scene:
          "V hodině mu pod stolem zahučí telefon. Fotku školního dvora někdo " +
          "bral jako meme. Komentáři: je to on, ten kluk ze školy? cringe king, " +
          "den dva. Nikdo nemluví o samotném obsahu.",
        prompt: "Jak zareaguje?",
        options: [
          {
            text: "Pojede v tom dál",
            fans: 6, trace: 3,
            out: "Do oběda postne selfie před školní bránou. Sbere 9 lajků. A všechny komentáře jsou pořád jen o tom memu."
          },
          {
            text: "Udělá si přestávku",
            fans: 0, trace: 0,
            out: "Smaže plánovaný post a schová telefon hluboko na dně tašky. Hodina běží a telefon zůstává ticho."
          },
          {
            text: "Změní tón",
            fans: 8, trace: 5,
            out: "Postne text a patnáctisekundové video, jak čte verš na dvoře. 40 zhlédnutí. Poprvé někdo napíše, že je to vlastně docela něco."
          }
        ]
      },

      /* ---- @mika.v: collab „jen pro tebe" ---- */
      {
        time: "11:30",
        scene:
          "Obědačka. Zpráva od @mika.v: společný collab na Talent Weeku. A pak " +
          "věta, kterou si přečte čtyřikrát: dělám to jen pro tebe – s nováčiky " +
          "to nikdy nedělám.",
        prompt: "Přijme?",
        options: [
          {
            text: "Přijme hned",
            fans: 12, trace: 1, set: "collabAccepted",
            out: "Odpoví, že jasně, a ptá se, kdy. Hned: dneska v osm. Položí talíř a předstírá klid. Klidný absolutně není."
          },
          {
            text: "Váhá se",
            fans: 5, trace: 0,
            out: "Ptá se, co z toho má on. Pět minut ticho, pak jen: z toho? Více už neodpoví. Měl prostě jen říct jasně."
          },
          {
            text: "Odmítne",
            fans: 0, trace: 0,
            out: "Napíše, že díky, ale ne. Odpoví: jak chceš. Zpráva je ukončená. V něm zůstává směs úlevy a pocitu ztráty."
          }
        ]
      },

      /* ---- Ben: smazat tu trapnou fotku ---- */
      {
        time: "14:45",
        scene:
          "Cesta domů s Benem. Ulice je tichá. Ben to řekne tiše: ta fotka, jak " +
          "vychází z domu, už není vtipná. „Lidé se nesmějí tobě. Smějí se " +
          "z tebe. Možná bys ji měl smazat.” Jeho hlas to říká jasně.",
        prompt: "Co s tou fotkou?",
        options: [
          {
            text: "Smaže ji",
            fans: -3, trace: 0,
            out: "Profil je teď čistší. Stojí na rohu ulice a neví, jestli smazal ránu, nebo jizvu."
          },
          {
            text: "Nechá ji tam",
            fans: 0, trace: 0,
            out: "Řekne, že je to tak, jak je. Ben jen pokývne. Chodí dál a telefon mu v kapse hřeje."
          },
          {
            text: "Postne proti tomu",
            fans: 6, trace: 1,
            out: "Večer postne text, že není jen meme, a ať se lidi podívají na profil. 21 lajků. Někdo komentuje, že má pravdu."
          }
        ]
      },

      /* ---- Maminka: „Jsi celý den v telefonu." ---- */
      {
        time: "18:00",
        scene:
          "Šest hodin večer, doma. Maminka stojí u dveří se sklenicí vody. " +
          "Říká, že viděla, kolik dneska postoval – a že je celý den v telefonu. " +
          "Sparky mlčí. Ví, že má pravdu.",
        prompt: "Co odpoví?",
        options: [
          {
            text: "Řekne jí pravdu",
            fans: 0, trace: 0,
            out: "Že je v Talent Weeku, že postuje – ale nikdo ho nesleduje. Maminka odpoví, že to ví, a že je to přesně to, co ji trápe. Ta věta zůstane viset ve chodbě."
          },
          {
            text: "Půlpravda",
            fans: 0, trace: 0,
            out: "Řekne, že jen tak postuje snídani. Maminka: jasně. Nebude tlačit. Ale ten pohled na něj nezmizí."
          },
          {
            text: "Zavře se do pokoje",
            fans: 0, trace: 0,
            out: "Dveře za sebou cvaknou. Skrz dřevo uslyší maminku zakašlat. Na druhé straně zůstává otázka, kterou nakonec neřekla."
          }
        ]
      }
    ],

    end:
      "Den 4 je pryč. Postů hodně, ohlasů málo a Mamčina věta visí ve chodbě. " +
      "Zítra to bude ještě divnější – ale dneska Sparky poprvé postoval " +
      "něco, co bylo vlastně jeho."
  },

  /* ================= V4 – ticho a minimum ================= */
  v4: {
    title: "Za kamerou",
    intro:
      "Talent Week je pro Sparkyho cizí rétorika: postuj, postuj. Dneska ho " +
      "nechá běžet po svém – potichu. Maminka si všimne, že je najednou úplně " +
      "klidný. A @mika.v se ho konečně na něco ptá.",

    decisions: [
      /* ---- První den TW (nebo rozhodnutí, jestli dnešek vůbec začne) ---- */
      {
        unless: "twDeclined",
        time: "7:45",
        scene:
          "Ráno v pokoji. První den Talent Weeku. Instaspark píše, ať ukáže, " +
          "co umí. Připravený post leží v úložné od včerejška. Sparky otevírá " +
          "kameru. Zavírá ji. Otevírá znovu.",
        prompt: "Postovat, nebo ne?",
        options: [
          {
            text: "Malý post: lavička v parku",
            fans: 4, trace: 1,
            out: "Post letí a sbere 31 zhlédnutí. V komentářích se někdo ptá, jestli takhle vypadá klid."
          },
          {
            text: "Přestávka – smaže plánovaný post",
            fans: 0, trace: 0,
            out: "Post zmizí z úložné. Ví, že dneska nic nepostne. Podivně mu je z toho fajn."
          },
          {
            text: "Úplné ticho",
            fans: 0, trace: 0,
            out: "Den proběhne bez telefonu v ruce. Večer se podívá – a je tam ticho. Jeho i zbytek."
          }
        ]
      },
      {
        if: "twDeclined",
        time: "7:45",
        scene:
          "Ráno. Žádný Talent Week, žádná výzva – obyčejný den jako dřív. " +
          "Sparky sedí v posteli a přemýšlí, jestli dnešek vůbec něco začne.",
        prompt: "Jak dnešek otevře?",
        options: [
          {
            text: "Malý post bez důvodu",
            fans: 2, trace: 1,
            out: "Postne fotku oblohy nad střechami. Letí potichu a sbere pár zhlédnutí. Poprvé postuje bez záměru – a nikdo nic nechce."
          },
          {
            text: "Nechá den běžet",
            fans: 0, trace: 0,
            out: "Den uteče bez jediného klepnutí. A poprvé za týden mu z toho není zle."
          },
          {
            text: "Zapíše si větu do sešitu",
            fans: 0, trace: 0,
            out: "Do sešitu napíše jednu větu, kterou nikdo neuvidí. A přece to něco je."
          }
        ]
      },

      /* ---- @mika.v: proč postuješ tak málo? ---- */
      {
        time: "10:00",
        scene:
          "Deset dopoledne, svačina. Pod stolem mu zahučí telefon – zpráva od " +
          "@mika.v. Proč postuješ tak málo? Jedna věta bez zbytečných otazníků. " +
          "Ten účet se konečně ptá na něco vážného.",
        prompt: "Odpoví?",
        options: [
          {
            text: "Ticho mi sluší",
            fans: 3, trace: 0,
            out: "Napíše, že neví – ale že mu ticho sluší. Za minutu odpověď: ticho ti sluší. Neví, co se mění, ale cítí, že se něco děje."
          },
          {
            text: "Neodpoví",
            fans: 0, trace: 0,
            out: "Zpráva zůstane nečtená a do večera ztmavne. Neví, jestli si ulevil, nebo ztratil."
          },
          {
            text: "Pevná hranice",
            fans: 3, trace: 0,
            out: "Napíše, že nepostuje málo – jen přesně tolik, kolik chce. Žádná odpověď nepřijde. Ví, že to byla správná cesta."
          }
        ]
      },

      /* ---- Ben: „Možná tohle není pro tebe." ---- */
      {
        time: "14:45",
        scene:
          "Cesta domů. Ben kráčí vedle a řekne to tiše: postuješ tak málo, až " +
          "to vypadá, jako bys to chtěl nechat. Možná tohle prostě není pro " +
          "tebe. V té větě je kus pravdy.",
        prompt: "Co odpoví?",
        options: [
          {
            text: "Souhlasí",
            fans: 0, trace: 0,
            out: "Řekne, že může být. Ben: to je v pohodě, nejde o to postovat. Jdou dál a Sparky se cítí o kus lehčí."
          },
          {
            text: "Nesouhlasí",
            fans: 0, trace: 0,
            out: "Řekne, že v tom jde – i když pomalu. Ben se podívá a pokývne: to pomalé je na tobě nejvíc."
          },
          {
            text: "Mlčí",
            fans: 0, trace: 0,
            out: "Jdou a mlčí. Cesta domů je dneska o kus delší než obvykle."
          }
        ]
      },

      /* ---- Maminka: klid jako nechtěná odpověď ---- */
      {
        time: "18:00",
        scene:
          "Šest hodin večer, doma. Maminka stojí u dveří se sklenicí vody. " +
          "Říká, že si všimla, že je dneska klidný. Úplně klidný. Ptá se, co " +
          "se děje. Klid je dneska ta pravá odpověď – ale zároveň nechtěná.",
        prompt: "Co odpoví?",
        options: [
          {
            text: "Řekne jí pravdu",
            fans: 0, trace: 0,
            out: "Že je v jakémsi týmu na Instasparku, že postuje málo – ale že to funguje. Maminka se usměje, jako by mu věřila. A on se poprvé usměje taky."
          },
          {
            text: "Půlpravda",
            fans: 0, trace: 0,
            out: "Řekne, že má klidný týden a že je všechno v pohodě. Maminka: jasně. Nebude tlačit. Ale ten pohled na něj nezmizí."
          },
          {
            text: "Zavře se do pokoje",
            fans: 0, trace: 0,
            out: "Dveře za sebou cvaknou. Skrz dřevo uslyší maminku zakašlat. Na druhé straně zůstává otázka, kterou nakonec neřekla."
          }
        ]
      },

      /* ---- Večer: „Klidný den." ---- */
      {
        time: "19:45",
        scene:
          "Večer v pokoji. Profil je klidný, čísla malá. Ale dneska mu v hlavě " +
          "nebylo zle. Přemýšlí, jak dnešek zakončit.",
        prompt: "Jak dnešek zakončí?",
        options: [
          {
            text: "Post: Klidný den.",
            fans: 3, trace: 1,
            out: "Post letí a sbere 19 zhlédnutí. Někdo napíše: i tohle je obsah."
          },
          {
            text: "Ticho a nabíječka",
            fans: 0, trace: 0,
            out: "Otočí telefon obrazovkou dolů. Kouká na měsíc za oknem. A pak spánek."
          },
          {
            text: "Půjde spát dřív",
            fans: 0, trace: 0,
            out: "Nastaví budík na půl šesté. Poprvé za celý týden spí dřív, než se stihne podívat na čísla."
          }
        ]
      }
    ],

    end:
      "Den 4 je pryč. Nestalo se nic velkého – a přece to byl jeden z " +
      "nejklidnějších dní. Zítra bude den 5 a Sparky je poprvé zvědavý, " +
      "co přijde."
  }
};