"use strict";

/* ============================================================
   DEN 2 – čtyři verze podle statistik konce dne 1:
   v1 „Horečka"  (fanoušků hodně, velká stopa)
   v2 „Rámec"    (fanoušků hodně, malá stopa)
   v3 „Zrcadlo"  (fanoušků málo, velká stopa)
   v4 „Ticho"    (fanoušků málo, malá stopa)
   Den 2 používá žádné flagy – všech pět rozhodnutí je vždy
   viditelných. Schéma podle story1.js, ale bez scale a
   traceFrom (ty jsou povolené jen v dni 1).
   ============================================================ */

const DEN2 = {

  /* ==========================================================
     v1 – „Horečka": Sparky je hvězda a stopu neřeší.
     ========================================================== */
  v1: {
    title: "Horečka",

    intro:
      "Den 2 a Sparkyho profil má spád. Ranní video má zhlédnutí dřív, " +
      "než stihne donít snídaně. Dnes přicházejí zprávy od velkých účtů " +
      "– a Sparky z toho není schlaplý.",

    decisions: [
      /* ---- R1 – ranní video ---- */
      {
        time: "Ráno",
        scene:
          "Ranní světlo, telefon v ruce a hotové video se startem dne. " +
          "Sparky točil svůj pokoj, snídani a cestu do školy. " +
          "Teď na něm je, jestli to pustí ven.",
        prompt: "Co s ranním videem?",
        options: [
          {
            text: "Publikovat ranní video",
            fans: 10, trace: 5,
            out: "Za hodinu má 48 zhlédnutí. Pokoj, snídaně, ranní rutina – " +
              "lidé chtějí vidět, jak Sparky začíná den."
          },
          {
            text: "Jen story s kávou, video nechat v úložišti",
            fans: 4, trace: 1,
            out: "Pár lajků, ale ráno zůstává převážně pro Sparkyho samotného."
          },
          {
            text: "Dnes ráno nic nepostovat",
            fans: 0, trace: 0,
            out: "Telefon do kapsy. Sparky jde do školy bez postu a celý den " +
              "přemýšlí, jestli to byla dobrá věc."
          }
        ]
      },

      /* ---- R2 – selfie s Benem ---- */
      {
        time: "Dopoledne",
        scene:
          "Před školou stojí Ben s telefonem v ruce. „Dvojka do školy,” " +
          "řekne a Sparky ví, že z toho bude dnešní post.",
        prompt: "Jak naloží se společným selfiem?",
        options: [
          {
            text: "Postnout selfie s Benem",
            fans: 8, trace: 6,
            out: "Fotka letí a lajky přibývají. Ben od dneška bere Sparkyho " +
              "jako partnera, ne kamaráda – a Sparky si toho vůbec nevšiml."
          },
          {
            text: "Fotka večer, až bude světlo lepší",
            fans: 5, trace: 6,
            out: "Post dorazí večer a lajky přibývají pomaleji, ale jistě."
          },
          {
            text: "Poslat fotku Benovi, ale nepostovat",
            fans: 2, trace: 0,
            out: "Ben si fotku nechá pro sebe a poví „škoda”."
          }
        ]
      },

      /* ---- R3 – @mika.v ---- */
      {
        time: "Odpoledne",
        scene:
          "V hodině mu bleskne notifikace. DM od @mika.v: „follow back?”" +
          "Sparky ztuhne.",
        prompt: "Jak odpoví?",
        options: [
          {
            text: "Follow back",
            fans: 15, trace: 0,
            out: "Sparky klikl follow back. Velká liga se otevřela – " +
              "a Sparky v ní je."
          },
          {
            text: "Poděkovat a váhat",
            fans: 3, trace: 0,
            out: "„Díky, uvidím.” @mika.v neodpoví – a Sparky dlouho " +
              "přemýšlí, proč ho tahle věta tolik otáčí."
          },
          {
            text: "Ignorovat a scrollovat dál",
            fans: 0, trace: 0,
            out: "Notifikace zmizí. Sparky si řekne, že ať to vyřeší později."
          }
        ]
      },

      /* ---- R4 – oběd a Benova výstraha ---- */
      {
        time: "Odpoledne",
        scene:
          "K obědu si Ben sedl naproti a řekl tiše: „tuhle jsi toho možná " +
          "trochu moc.” Vedle něj bzučí telefon a lajky pořád přibývají.",
        prompt: "Co odpoví a co udělá s obědem?",
        options: [
          {
            text: "„Tohle je práce, bro” + fotka celého stolu",
            fans: 12, trace: 6,
            out: "Fotka stolu letí – prozrazuje celou partu spolužáků, která " +
              "o tom vůbec neví."
          },
          {
            text: "Vyslechnout Bena a hodinu nepostovat",
            fans: 3, trace: 0,
            out: "Hodina bez postu a lajky kapou i tak. „Možná má trochu " +
              "pravdu,” poví Sparky."
          },
          {
            text: "Odpovědět vtipem a postnout oběd",
            fans: 6, trace: 1,
            out: "Vtip a fotka oběda. Bez rizika a s úsměvem – a lajky " +
              "přibývají dál."
          }
        ]
      },

      /* ---- R5 – večerní nabídka @studio.sedm ---- */
      {
        time: "Večer",
        scene:
          "Večer přichází zpráva, kterou si přečte třikrát. Nabídka od " +
          "@studio.sedm – účtu se 400 tisíci sledujících. Chtějí s Sparkym " +
          "spolupracovat.",
        prompt: "Co s nabídkou?",
        options: [
          {
            text: "Přijmout hned",
            fans: 25, trace: 0,
            out: "Odpověď je venku za deset vteřin. A studio potvrdí " +
              "spolupráci dřív, než Sparky stihne odložit telefon."
          },
          {
            text: "Vyjednat si podmínky",
            fans: 10, trace: 0,
            out: "„Závazky si přečtu a ozvu se.” Studio odpoví trpělivě. " +
              "Sparky si poprvé zkusil vyjednávat – a přišlo mu to jako práce."
          },
          {
            text: "Odmítnout",
            fans: 0, trace: 0,
            out: "„Děkuji, zatím ne.” Odpověď zní vysoko – a Sparky " +
              "zůstává sám."
          }
        ]
      }
    ],

    end:
      "Den 2 je u konce. Sparky je hvězda, které velký účet chce podat " +
      "ruku – a poprvé v životě jedná s někým, kdo je od něj o řády výš."
  },

  /* ==========================================================
     v2 – „Rámec": hranice jako značka.
     ========================================================== */
  v2: {
    title: "Rámec",

    intro:
      "Sparky je oblíbený, ale před každým postem si klade jednu otázku: " +
      "ukážu tím něco soukromého? Dnes je den o hranicích. Croissant anebo " +
      "výhled z okna. Škola anebo ticho.",

    decisions: [
      /* ---- R1 – croissant vs. výhled ---- */
      {
        time: "Ráno",
        scene:
          "Snídaně na stole a telefon v ruce. Sparky fotí croissant – anebo " +
          "okno, za kterým je jeho ulice. Obojí vypadá dobře. Ne obojí je " +
          "bez rizika.",
        prompt: "Co vyfotí?",
        options: [
          {
            text: "Croissant – bezpečná klasika",
            fans: 6, trace: 1,
            out: "Jídlo, nic osobního. Lajky jsou tady a Sparky ví, že si " +
              "hlídá půdu."
          },
          {
            text: "Výhled z okna na svou ulici",
            fans: 10, trace: 8,
            out: "Fotka letí – ale večer se Sparky ptá sám sebe, jestli to " +
              "nebylo o kus víc, než chtěl."
          },
          {
            text: "Textové story: „Den 2. Zdravím.”",
            fans: 2, trace: 1,
            out: "Žádná fotka, jen slova. Sparky si zvyká, že i ticho " +
              "může být obsah."
          }
        ]
      },

      /* ---- R2 – spolužačka a bydlení ---- */
      {
        time: "Dopoledne",
        scene:
          "Přestávka a spolužačka se ho ptá, kde bydlí. Zeptala se nezávazně " +
          "– ale jeho odpověď by prozradila víc, než chce.",
        prompt: "Jak odpoví?",
        options: [
          {
            text: "Odmítnout s úsměvem",
            fans: 3, trace: 0,
            out: "„Tohle nepovím.” Spolužačka pokrčí rameny a je z toho " +
              "krátké ticho – ale Sparky si od dneška hlídá hranici."
          },
          {
            text: "Zmínit aspoň město",
            fans: 2, trace: 3,
            out: "„Někde poblíž.” Město je přece jen věc velká. Nebo ne? " +
              "Sparky na to tehdy ještě neuměl odpovědět."
          },
          {
            text: "Útěk – scrollování bez odpovědi",
            fans: -2, trace: 0,
            out: "Sparky se zadívá do telefonu a odejde. „Divný,” poví " +
              "spolužačka. Odpoledne si představuje, že mohl odpovědět " +
              "naprosto normálně."
          }
        ]
      },

      /* ---- R3 – Benův tlak na dům ---- */
      {
        time: "Odpoledne",
        scene:
          "Ben mu napíše: „Reálný obsah z domu. Lidé chtějí vidět, kde " +
          "žiješ. Nic osobního fotit nemusíš.” Sparky poprvé musí říct " +
          "Benovi ne.",
        prompt: "Co s Benovým nápadem?",
        options: [
          {
            text: "Kompromis: dveře bez čísla",
            fans: 5, trace: 8,
            out: "Fotka dveří bez čísla dorazí do story. Vyjde najevo, že " +
              "Sparky bydlí v domě – ale adresu nikdo nezná."
          },
          {
            text: "Celý dům – vchod, zahrada, vše",
            fans: 8, trace: 8,
            out: "Video domu letí a lajky přibývají. Večer ho ale přepadne " +
              "myšlenka, jestli to náhodou nebylo víc, než plánoval."
          },
          {
            text: "Říct Benovi ne",
            fans: 0, trace: 0,
            out: "„Promiň, tohle ne.” Ben to bere bez uraženosti, ale " +
              "Sparky ucítí něco nového: poprvé v životě řekl kamarádovi ne " +
              "a svět se zbořil."
          }
        ]
      },

      /* ---- R4 – @mika.v a škola ---- */
      {
        time: "Večer",
        scene:
          "V DM mu napíše @mika.v – účet se sledujícími jako město. " +
          "„Do jaké chodíš školy?” Zeptal se to tak jednoduše, že to skoro " +
          "nevypadá jako past.",
        prompt: "Co odpoví?",
        options: [
          {
            text: "Jmenovat školu",
            fans: 0, trace: 10,
            out: "Odpověď dorazí. Odezva: nulová. @mika.v ani na vteřinu " +
              "nezareagoval – a jméno školy je teď věc, kterou Sparky " +
              "nikdy předtím nikomu neřekl."
          },
          {
            text: "Odpovědět otázkou: „Proč se ptáš?”",
            fans: 2, trace: 0,
            out: "@mika.v odpoví jen smajlíkem. Otázka zůstala v DM a " +
              "Sparky z toho měl divný pocit – jako by ho někdo zkoušel."
          },
          {
            text: "„Tohle neříkám lidem, které teprve znám.”",
            fans: 3, trace: 0,
            out: "Sparky odpověděl a nechal u toho. Hranice držela – " +
              "poprvé i vůči velkému účtu."
          }
        ]
      },

      /* ---- R5 – rodinná fotka ---- */
      {
        time: "Večer",
        scene:
          "Večer leží v posteli a listuje fotkami. Najde tu rodinnou – " +
          "maminčina a tatínkova tvář jsou v ní v pozadí. Mohla by být " +
          "dnešní story. Může?",
        prompt: "Jak večer uzavře?",
        options: [
          {
            text: "Postnout rodinnou fotku",
            fans: 7, trace: 6,
            out: "Story má vzkaz: „Krásná rodina!” Rodiče netuší, že jejich " +
              "tváře uvidí celý Instaspark."
          },
          {
            text: "Story se stropem, fotku nechat v pokoji",
            fans: 1, trace: 0,
            out: "Strop, tma a žádná tvář. Sparky si večer řekne, že rodina " +
              "patří do rodiny."
          },
          {
            text: "Uzavřít den bez postu",
            fans: 0, trace: 0,
            out: "Telefon zhasne. Fotku nikam nepostoval – a večer mu bylo " +
              "dobře."
          }
        ]
      }
    ],

    end:
      "Den 2 skončil. Sparky dnes držel hranice – a poprvé si uvědomil, " +
      "že hranice něco stojí. Někdy fanoušky, někdy jen klid."
  },

  /* ==========================================================
     v3 – „Zrcadlo": postuje hodně, nikdo ho nesleduje.
     ========================================================== */
  v3: {
    title: "Zrcadlo",

    intro:
      "Sparky postuje hodně – ale skoro nikdo ho nesleduje. Ranní post mu " +
      "přinesl osm lajků a on je počítal dvakrát. Den je to tichý uvnitř: " +
      "křičet do prázdna bolí, i když křičíš do telefonu.",

    decisions: [
      /* ---- R1 – ranní post ---- */
      {
        time: "Ráno",
        scene:
          "Sparky chystá ranní post „Den 2. Jdu do toho”. Telefon v ruce " +
          "a celé ráno čeká, co přijde.",
        prompt: "Co s ránem?",
        options: [
          {
            text: "Postnout a počítat lajky",
            fans: 2, trace: 1,
            out: "Po půl hodině osm lajků. Sparky je přepočítá. Svět se na " +
              "něj nedívá – ale aspoň to venku je."
          },
          {
            text: "Postnout a přidat story s otázkou",
            fans: 3, trace: 1,
            out: "Do oběda odpoví dva: „Víc o tobě” a „nic, klid”. Sparky " +
              "si to přečte znovu a znovu – a nic s tím neudělá."
          },
          {
            text: "Nepostovat – den si nechat pro sebe",
            fans: 0, trace: 0,
            out: "Telefon do kapsy. Poprvé za dva dny Sparky začne den bez " +
              "postu. Zvláštní – je z toho lehkost i kus bolesti."
          }
        ]
      },

      /* ---- R2 – spolužák na chodbě ---- */
      {
        time: "Dopoledne",
        scene:
          "Na chodbě ho spolužák nahlas pozná podle fotek cesty do školy. " +
          "„Hele, ty, že? Ty cesty.” Parta se zadívá a čeká reakci.",
        prompt: "Jak zareaguje?",
        options: [
          {
            text: "„Jo, a co?”",
            fans: 2, trace: 0,
            out: "Odpověď zní tvrději, než Sparky cítil. Parta odejde a on " +
              "zůstane stát s pocitem, že se hájil – před čím, sám neví."
          },
          {
            text: "Popřít, že by to byl on",
            fans: -1, trace: 0,
            out: "„To není pravda.” Slova zůstala viset. Fotky cesty do " +
              "školy jsou přece jeho – a Sparky si poprvé přiznal, že ho " +
              "to bolí."
          },
          {
            text: "Smát se s nimi",
            fans: 0, trace: 0,
            out: "Sparky se připojí ke smíchu. Venku je v pohodě. Uvnitř " +
              "z toho zůstává kus těžkého – a nikam se nezbaví."
          }
        ]
      },

      /* ---- R3 – Ben: křičet do prázdna ---- */
      {
        time: "Odpoledne",
        scene:
          "Ben ho najde o přestávce a sedne si vedle. „Je to jako křičet " +
          "do prázdna,” řekne tiše. Sparky ví, že to nemyslel proti němu – " +
          "ale vedle něj.",
        prompt: "Co odpoví?",
        options: [
          {
            text: "„Jednou to prorazí.”",
            fans: 0, trace: 0,
            out: "Ben jen pokrčí rameny. „Doufám.” Pauza mezi nimi je " +
              "dlouhá, ale ne nepříjemná."
          },
          {
            text: "„Dělám to pro sebe.”",
            fans: 0, trace: 0,
            out: "Věta padla poprvé nahlas – a Sparkyho překvapila víc než " +
              "Bena. „To zní líp,” poví Ben a ani nemrhne."
          },
          {
            text: "Zůstat v tichu",
            fans: 0, trace: 0,
            out: "Sparky jen hledí do telefonu. Ben nic dalšího neříká a " +
              "nezůstává. Některé otázky potřebují čas, ne odpověď."
          }
        ]
      },

      /* ---- R4 – @mika.v začne sledovat ---- */
      {
        time: "Odpoledne",
        scene:
          "Odpoledne Sparkyho telefon pípne. @mika.v – účet, který sleduje " +
          "půl Instasparku – začal sledovat jeho profil. Sparky se dívá na " +
          "jméno a nevěří svým očím.",
        prompt: "Co s tím?",
        options: [
          {
            text: "Follow back",
            fans: 10, trace: 0,
            out: "Sparkyho srdce bije rychleji. Velký účet sleduje malý " +
              "účet a nikdo neví, proč. Možná se to nikdy nedoví. Ale teď " +
              "to tady je."
          },
          {
            text: "Jen analyzovat jeho profil",
            fans: 2, trace: 0,
            out: "Sparky scrolluje profil @mika.v. Žádné zprávy, žádné " +
              "komentáře. Jen cizí život, který se na něj podíval."
          },
          {
            text: "Nic – nechat follow viset",
            fans: 0, trace: 0,
            out: "Follow zůstává a Sparky k ničemu nepřihlíží. Někdy je " +
              "jednodušší nic neříkat, než vysvětlovat, proč se ho to tolik " +
              "dotklo."
          }
        ]
      },

      /* ---- R5 – večer: staré posty ---- */
      {
        time: "Večer",
        scene:
          "Před spaním Sparky poprvé listuje vlastními starými posty. Cesty " +
          "do školy, snídaně, outfit. Dívá se na ně jako na cizí – a " +
          "přemýšlí, jestli tam vůbec mají být.",
        prompt: "Jak naloží se starými posty?",
        options: [
          {
            text: "Smazat polovinu",
            fans: -2, trace: 0,
            out: "Mazání straší. Každý smazaný post mu připadá jako chyba, " +
              "kterou musí nahradit. Sparky usnul pozdě a ráno vstal " +
              "unavený."
          },
          {
            text: "Nechat všechno",
            fans: 0, trace: 0,
            out: "Profil zůstává tak, jak je. Sparky zavřel oči s pocitem, " +
              "že tohle byla jeho volba – poprvé za dva dny něco nechal " +
              "být."
          },
          {
            text: "Upřímný post: „Stále tady”",
            fans: 5, trace: 1,
            out: "Post má pár lajků. Málo – ale je upřímný. „Stále tady” " +
              "zní jako slib, který dal sám sobě."
          }
        ]
      }
    ],

    end:
      "Den 2 skončil tichou obrazovkou. Sparky postoval hodně a nikdo to " +
      "nesledoval – a přesto dnes něco pochopil: křičet do prázdna bolí, " +
      "ale mlčení bolí jinak."
  },

  /* ==========================================================
     v4 – „Ticho": nejtišší den, minimum akcí.
     ========================================================== */
  v4: {
    title: "Ticho",

    intro:
      "Den 2 je nejtišší den týdne. Sparky se celý den ptá, jestli jeho " +
      "účet vůbec něco znamená. Ne nahlas – dovnitř. A dnes poprvé slyší " +
      "hlas, který na tu otázku něco odpovídá.",

    decisions: [
      /* ---- R1 – ranní story ---- */
      {
        time: "Ráno",
        scene:
          "Ráno voní kávou a ticho. Sparky drží telefon a přemýšlí, jestli " +
          "dnes vůbec něco postnout.",
        prompt: "Co s ránem?",
        options: [
          {
            text: "Malá story s kávou",
            fans: 2, trace: 1,
            out: "Šálek a žádná slova. Pár zhlédnutí a klid. Někdy stačí " +
              "málo."
          },
          {
            text: "Fotka croissantu",
            fans: 3, trace: 1,
            out: "Na fotce není nic osobního. Croissant je prostě croissant " +
              "– a dnes to stačí."
          },
          {
            text: "Den čistě pro sebe",
            fans: 0, trace: 0,
            out: "Telefon zůstane v kapse. Ráno bez postu – a poprvé za dva " +
              "dny má Sparky pocit, že den patří jemu."
          }
        ]
      },

      /* ---- R2 – Benova otázka ---- */
      {
        time: "Dopoledne",
        scene:
          "Ben si ho najde v přestávce a dívá se mu do očí. „Co se stalo? " +
          "Včera jsi byl úplně v tom. Dneska jsi jiný.” Ptá se upřímně – a " +
          "Sparkyho to zarazí.",
        prompt: "Co odpoví?",
        options: [
          {
            text: "„Jde to pomalu.”",
            fans: 0, trace: 0,
            out: "„Jasně,” poví Ben a nic víc. Není to rozčarování, jen " +
              "porozumění. A to je najednou horší i lehčí."
          },
          {
            text: "„Možná to není pro mě.”",
            fans: 0, trace: 0,
            out: "Slova padla a visí ve vzduchu. Ben neargumentuje. Jen " +
              "sedne vedle a nechá je viset. Sparky z toho má divno – a " +
              "není to zlé."
          },
          {
            text: "„Uvidíme.”",
            fans: 0, trace: 0,
            out: "Nejkratší odpověď dne. Ben přikývl. Někdy „uvidíme” " +
              "znamená naději a někdy jen strach z odpovědi."
          }
        ]
      },

      /* ---- R3 – @mika.v sleduje ---- */
      {
        time: "Odpoledne",
        scene:
          "Odpoledne Sparkyho telefon pípne. @mika.v – cizí účet, který " +
          "sleduje půl Instasparku – ho začal sledovat. Sparky se dívá na " +
          "jméno a nevěří svým očím.",
        prompt: "Co s tím udělá?",
        options: [
          {
            text: "„Díky, že jsi tady.”",
            fans: 8, trace: 0,
            out: "Sparky odpoví upřímně a bez přemýšlení. Zpráva od cizího, " +
              "která nic nechce – a přesto hodně znamená."
          },
          {
            text: "Odpovědět jen srdíčkem",
            fans: 3, trace: 0,
            out: "Jedno klepnutí a srdíčko. Sparky neví, jestli to stačí. " +
              "Ale někdy stačí málo."
          },
          {
            text: "Nepsat nic – jen si to zapamatovat",
            fans: 0, trace: 0,
            out: "Sparky nic nenapisuje. Jen si potichu uvědomí, že na " +
              "světě je někdo, kdo ho vidí – i když je jeho účet malý."
          }
        ]
      },

      /* ---- R4 – Benova nabídka sdílení ---- */
      {
        time: "Večer",
        scene:
          "Večer mu Ben napíše: „Poslouchej – můžu sdílet tvůj profil ve " +
          "svém story. Mám 400 sledujících. Řekni a je to tam.” Nabídka je " +
          "upřímná.",
        prompt: "Jak odpoví?",
        options: [
          {
            text: "Přijmout Benovu nabídku",
            fans: 9, trace: 0,
            out: "Benův post zabere a na Sparkyho profil se přijdou podívat " +
              "noví lidé. Ale večer leží a přemýšlí, jestli si to zasloužil " +
              "– nebo jestli mu jen přišlo."
          },
          {
            text: "Odmítnout Benovu nabídku",
            fans: 0, trace: 0,
            out: "„Díky, zvládnu to.” Ben to bere bez uraženosti. Ale " +
              "Sparky z toho má divný pocit: poprvé v životě odmítl pomoc – " +
              "a nezní to jako vítězství."
          },
          {
            text: "Nechat si to přeběhnout hlavou",
            fans: 0, trace: 0,
            out: "Sparky neodpoví hned. Zpráva zůstane přečtená a " +
              "nedopsaná – a večer je z toho zvláštní ticho."
          }
        ]
      },

      /* ---- R5 – večerní krize ---- */
      {
        time: "Večer",
        scene:
          "Před spaním se vrátí otázka, která ho provázela celý den: má to " +
          "vůbec smysl? Malá čísla, málo lajků, ticho. Sparky drží telefon " +
          "a čeká na odpověď.",
        prompt: "Jak den uzavře?",
        options: [
          {
            text: "Upřímný post: „Stále tady”",
            fans: 7, trace: 1,
            out: "Post má 23 lajků. Víc, než čekal. A poprvé za dva dny " +
              "odpověď nepřijde z čísel – přijde zvnitř."
          },
          {
            text: "Odpojit se bez postu",
            fans: 0, trace: 0,
            out: "Telefon zhasne. Otázka zůstane bez odpovědi – ale dnes " +
              "večer to stačí. Některé odpovědi potřebují spánek, ne post."
          },
          {
            text: "Napsat to do poznámek",
            fans: 0, trace: 0,
            out: "Sparky napíše otázku do poznámek a nikam ji nepostuje. " +
              "Neuvidí ji nikdo. A to je na tom zvláštní uklidnění."
          }
        ]
      }
    ],

    end:
      "Den 2 skončil v tichu. A třeba je to ten správný konec – dnes."
  }
};