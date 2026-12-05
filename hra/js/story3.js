"use strict";

/* ============================================================
   DEN 3 – „Sedm minut slávy”
   Čtyři varianty (v1–v4) podle statistik z dne 2.
   Schéma jako DEN1; den 3 nečte žádné flagy,
   jen nastavuje twDeclined (odmítnutý Talent Week).
   ============================================================ */

const DEN3 = {
  v1: {
    title: "Sedm minut slávy",

    intro:
      "Včerejší video „start dne” virálně letí a čísla rostou bleskurychle. " +
      "Sparky je hvězda a stopu vůbec neřeší. " +
      "Dnes ho čeká první troll, nabídka do Talent Weeku a téma týdne.",

    decisions: [
      /* ---- R1 – ranní volba ---- */
      {
        time: "7:00",
        scene:
          "Ráno. Sparky leží v posteli a telefon mu v ruce hoří. " +
          "Včerejší video má přes dvě stě zhlédnutí a lajky letí jako o závod.",
        prompt: "Jak zvládne ranní vlnu?",
        options: [
          {
            text: "Oslavovací post: „Díky všem, kdo jste se připojili!”",
            fans: 12, trace: 1,
            out: "Post letí, za hodinu má desítky lajků a lidé se ptají, co se vlastně stalo. Sparky se cítí jako hvězda – s telefonem místo mikrofonu."
          },
          {
            text: "Selfie s poděkováním: „Díky, že jste tady”",
            fans: 15, trace: 5,
            out: "Fotka sama sebe s textem „Díky, že jste tady” sbírá lajky jeden po druhém. Tenhle pocit chtěl Sparky od devíti let – a je tady."
          },
          {
            text: "Nechat to běžet samo",
            fans: 0, trace: 0,
            out: "Sparky jen sedí a usmívá se nad čísly. Za hodinu má video přes 300 zhlédnutí i bez něj. Možná to byl správný pocit. Možná ne."
          }
        ]
      },

      /* ---- R2 – první troll ---- */
      {
        time: "10:00",
        scene:
          "Ve škole, na chodbě, telefon v kapse zahučí. Nový komentář pod včerejším videem: " +
          "„Kdo si myslíš, že jsi? Cringe.” Je to první troll.",
        prompt: "Jak zareaguje?",
        options: [
          {
            text: "Obranná odpověď: „Aspoň já něco dokážu.”",
            fans: -4, trace: 0,
            out: "Odpověď letí, pak ticho – a lajky pryč. Sparky vidí, jak to vypadá. Je mu to líto, ale slova už jsou venku."
          },
          {
            text: "Smazat trolla",
            fans: 2, trace: 0,
            out: "Komentář zmizí. Někteří to neschvalují, ale aspoň to slovo v jeho timeline není."
          },
          {
            text: "Ignorovat",
            fans: 0, trace: 0,
            out: "Telefon jde dolů. Chodba, škola, den. Po obědě je troll tam, ale nikdo na něj neupozorňuje. Tohle ticho je tichá výhra."
          },
          {
            text: "Chytrá odpověď se smajlíkem",
            fans: 6, trace: 0,
            out: "„Myslím si, že jsem ten, co se snaží.” A smajlík k tomu. Lajky přibývají jeden po druhém a troll zmizel."
          }
        ]
      },

      /* ---- R3 – Talent Week ---- */
      {
        time: "11:30",
        scene:
          "Ve škole, v lavici, pod stolem zahučí Instaspark. Sparky je vybrán do Talent Weeku – " +
          "týdenní akce pro nové tváře. Začíná zítra.",
        prompt: "Přijímá nabídku?",
        options: [
          {
            text: "Přijmout hned",
            fans: 20, trace: 1,
            out: "„Jasně!” a story „Jsem v Talent Weeku!” sbírá desítky lajků. Ben se na něj podívá: „To je velký, Sparky. Velký.”"
          },
          {
            text: "Přijmout večer po zjištění podmínek",
            fans: 5, trace: 0,
            out: "„Co přesně mě čeká?” Odpověď přijde za hodinu: denní posty, hlasování fanoušků, vítěz v neděli. Sparky přijme večer – s obavou, kterou nikomu neukáže."
          },
          {
            text: "Odmítnout: „Díky, ale zatím ne.”",
            fans: 0, trace: 0,
            set: "twDeclined",
            out: "Zpráva pryč, pak ticho. Sparky právě řekl ne něčemu, o čem snil celý život. Zítra bude možná litovat."
          }
        ]
      },

      /* ---- R4 – téma Talent Weeku ---- */
      {
        time: "12:30",
        scene:
          "Oběd. Ben se na Sparkyho podívá: „Tak co to bude, hvězdo?” " +
          "Talent Week začíná zítra a Sparky si vybírá téma týdne.",
        prompt: "Jaké téma si vybere?",
        options: [
          {
            text: "Ukázat sebe – celý den od rána do večera",
            fans: 18, trace: 8,
            out: "Večer postne den ze svého života: dům, školu, partu. Post letí. Ben se podívá a mlčí – ví, že tohle je obsah, který lidi sledují."
          },
          {
            text: "Zaměřit se na školu",
            fans: 12, trace: 3,
            out: "Hodiny, spolužáci, dvůr. Zítra se spolužáci chtějí do postů taky – Sparky bude muset rozhodovat, komu dá prostor."
          },
          {
            text: "Zkusit město – ulice, kafe, obchody",
            fans: 9, trace: 3,
            out: "Večer postne procházku městem. Lidé se ptají, kde byl. Sparky si uvědomí, že na to ani nepomyslel."
          },
          {
            text: "Mysteriózní teaser: „Zítra se stane něco”",
            fans: 14, trace: 1,
            out: "Večer jen text. Šedesát zhlédnutí za hodinu, všichni se ptají, nikdo neví. Sparky se usmívá – tohle je mocná věc."
          }
        ]
      },

      /* ---- R5 – večer ---- */
      {
        time: "19:45",
        scene:
          "Večer, pokoj. Sparky sedí s telefonem v dlaních. " +
          "Za jeden den jich získal víc než za celou dobu předtím dohromady.",
        prompt: "Jak uzavře den?",
        options: [
          {
            text: "Shrnutí dne: „Den 3 – čísla mluví za mě”",
            fans: 10, trace: 1,
            out: "Post letí, lidé se ptají na víc. Jenže Sparky sedí a přemýšlí, jestli jsou čísla to, co vlastně chce. Nebo jsou to jen čísla?"
          },
          {
            text: "Ticho – dnes už stačilo",
            fans: 0, trace: 0,
            out: "Telefon na nabíječku. Měsíc svítí za oknem. Ticho."
          },
          {
            text: "Jít spát – zítra je Talent Week",
            fans: 0, trace: 0,
            out: "Oči se mu zavírají. Pak si uvědomí, že se na zítřek opravdu těší. A pak spánek."
          }
        ]
      }
    ],

    end:
      "Den 3 je pryč. První virál, první troll a nabídka, která mu změní celý týden. " +
      "Čísla rostou – a otázky taky."
  },

  v2: {
    title: "Sedm minut slávy",

    intro:
      "Sparky je oblíbený právě proto, že ukazuje málo. Jeho opatrnost se stala značkou. " +
      "Dnes ho čeká virál, troll mířící na soukromí a Talent Week " +
      "s otázkou, která bolí: „Ukáž nám, kdo jsi.”",

    decisions: [
      /* ---- R1 – croissantový post ---- */
      {
        time: "7:10",
        scene:
          "Ráno. Včerejší croissantový post má přes 300 lajků a komentáře, které Sparky nečekal: " +
          "„Tohle je vkusný. Konečně někdo, kdo ukazuje jen to, co je potřeba.”",
        prompt: "Jak zareaguje na vlnu?",
        options: [
          {
            text: "Poděkovat s humorem",
            fans: 10, trace: 1,
            out: "„Vkusný? Tohle jsem si nedal.” Post letí, lidé se smějí. Někdo napíše: „Tenhle je jiný.” Sparky ví, že je to pravda."
          },
          {
            text: "Nechat to běžet v tichu",
            fans: 0, trace: 0,
            out: "Nic nepostuje. Za hodinu má post přes 400 lajků i bez něj. Jen kouká, jak mu lidé fandí."
          },
          {
            text: "Stručné: „Díky. Víc neřeknu.”",
            fans: 6, trace: 1,
            out: "Třicet lajků. Někteří to ocenili přesně kvůli těm třem slovům."
          }
        ]
      },

      /* ---- R2 – troll v DM ---- */
      {
        time: "10:00",
        scene:
          "Ve škole, v lavici, pod stolem zahučí telefon. Nové DM od neznámého účtu: " +
          "„Kde bydlíš? Pokaž tu dokonalou masku. Víme, že existuješ.”",
        prompt: "Co s tou zprávou udělá?",
        options: [
          {
            text: "Neodpovídat",
            fans: 0, trace: 0,
            out: "Zpráva zůstává nepřečtená. Sparky dál sedí v hodině jako nikdo. Tohle je právě ta jeho obrana."
          },
          {
            text: "Odpovědět ostře: „Nikdo mi nic dokazovat nemusí”",
            fans: -3, trace: 0,
            out: "Odpověď letí – a pak Sparky uvědomí, že mu dal přesně to, co chtěl. Reakci."
          },
          {
            text: "Smazat a nahlásit",
            fans: 0, trace: 0,
            out: "Zpráva zmizí. Sparky sedí s podivným pocitem – ne proto, že reagoval, ale proto, že se vůbec bál."
          }
        ]
      },

      /* ---- R3 – Talent Week s podmínkou ---- */
      {
        time: "11:30",
        scene:
          "Oběd. Instaspark mu píše: „Jsi vybrán do Talent Weeku. Ukáž nám, kdo jsi.” " +
          "Sparky větu čte dvakrát. Kolik toho vůbec bude chtít ukázat?",
        prompt: "Jak odpoví?",
        options: [
          {
            text: "Přijmout s podmínkou: dům ne",
            fans: 12, trace: 1,
            out: "„Přijímám, ale s jednou podmínkou. Dům ne.” Dohodnuto. Sparky právě řekl ne něčemu velkýmu – poprvé v životě."
          },
          {
            text: "Váhat a zeptat se, co ho čeká",
            fans: 5, trace: 0,
            out: "„Co budu muset ukázat?” Odpověď: vše, co chce. Ale lidi chtějí víc. Sparky přemýšlí, jestli „vše” neznamená fakt všechno."
          },
          {
            text: "Přijmout nahoru",
            fans: 15, trace: 1,
            out: "„Jasně.” Story „Jsem v Talent Weeku” sbírá za hodinu desítky lajků. Ukáž nám, kdo jsi – a Sparky zatím neví, kdo je."
          }
        ]
      },

      /* ---- R4 – téma v rámci podmínek ---- */
      {
        time: "12:30",
        scene:
          "Oběd. Talent Week začíná zítra a Ben se ptá: „Tak co to bude?” " +
          "Sparky už ví, co ukáže – a co rozhodně ne.",
        prompt: "Jaké téma si vybere?",
        options: [
          {
            text: "Školní dvůr – bez jména školy",
            fans: 10, trace: 3,
            out: "Večer fotka dvora. Padesát lajků, spolužáci si to všimli – ale nikdo neví, kde to je. Ten správný kompromis."
          },
          {
            text: "Město – ulice, kafe, obchody",
            fans: 8, trace: 3,
            out: "Večer procházka městem. Lidé se ptají, kde Sparky je. On se usmívá, protože neřekne."
          },
          {
            text: "Mysteriózní teaser: „Zítra začne něco”",
            fans: 12, trace: 1,
            out: "Večer jen text. Sedmdesát zhlédnutí za hodinu, všichni se ptají. Sparky ví, že tajemství je silnější než fotka."
          }
        ]
      },

      /* ---- R5 – Benova výčitka ---- */
      {
        time: "19:30",
        scene:
          "Večer, doma. Ben sedí na Sparkyho posteli a drží jeho telefon. " +
          "„Sparky. Jsi příliš dokonalý. Každý post… a nic o tobě. Absolutně nic.”",
        prompt: "Jak na to zareaguje?",
        options: [
          {
            text: "Říct mu, jak se cítí",
            fans: 0, trace: 0,
            out: "Ben ztichne a pak řekne: „Rozumím. Ale někdy je to o lidech.” Sparky ví, že tohle je pravda."
          },
          {
            text: "Mlčet",
            fans: 0, trace: 0,
            out: "Ben se podívá na Sparkyho, odloží telefon. Mezi nimi zůstane neřeknutá věta."
          },
          {
            text: "Postnout něco lidského – selfie s Benem",
            fans: 15, trace: 6,
            out: "Večer selfie s Benem. Komentář: „Konečně něco o něm!” Sparky si uvědomí, že tohle tam chybělo."
          }
        ]
      }
    ],

    end:
      "Den 3 je pryč. Lidé ho mají rádi za to, co neukázal. " +
      "Benova věta o „příliš dokonalé” tváři mu ale zůstala v hlavě."
  },

  v3: {
    title: "Sedm minut slávy",

    intro:
      "Starý post „cesta do školy” virálně exploduje – ale ne tak, jak Sparky čekal. Jako meme. " +
      "„Cringe king.” Tisíce zhlédnutí, minimum lidí a dnes přichází WILDCARD do Talent Weeku.",

    decisions: [
      /* ---- R1 – meme vir ---- */
      {
        time: "7:10",
        scene:
          "Ráno. Starý post s fotkou cesty z domu má najednou dvě tisíce zhlédnutí. " +
          "Komentáře: „tohle je ten chlap, co chodí do školy pěšky?” „cringe king, no?”",
        prompt: "Jak se postavit k memu?",
        options: [
          {
            text: "Smát se s nimi: „Jo, chodím pěšky. A?”",
            fans: 5, trace: 0,
            out: "Post letí, lidé se smějí – a Sparky se směje taky. Pak si uvědomí, že tohle není vítězství."
          },
          {
            text: "Být zraněný a neodpovídat",
            fans: 0, trace: 0,
            out: "Sparky telefon položí. Na oběd se podívá znovu – tři tisíce zhlédnutí. Srdce mu klesá."
          },
          {
            text: "Prostě to ignorovat",
            fans: 0, trace: 0,
            out: "Telefon dolů. Škola. Den. Ve svačince se podívá – a zase. Někdy je ignorace jediná zbraň."
          }
        ]
      },

      /* ---- R2 – troll „smaz si to” ---- */
      {
        time: "10:00",
        scene:
          "Ve škole, v lavici, pod stolem zahučí telefon. Nový komentář: „cringe king, smaz si to.” " +
          "Tentokrát to Sparkyho bolí.",
        prompt: "Jak zareaguje?",
        options: [
          {
            text: "Obranná odpověď: „Aspoň já se snažím”",
            fans: -3, trace: 0,
            out: "Odpověď letí, pak ticho – a lajky pryč. Sparky ví, že tohle bylo špatně."
          },
          {
            text: "Smazat trolla",
            fans: 0, trace: 0,
            out: "Komentář zmizí. Sparky sedí s podivným pocitem – ne proto, že reagoval, ale proto, že se vůbec bál."
          },
          {
            text: "Ignorovat",
            fans: 0, trace: 0,
            out: "Telefon dolů. Hodina proběhne. Po obědě je troll tam, ale nikdo na něj už neupíná pozornost."
          }
        ]
      },

      /* ---- R3 – WILDCARD do Talent Weeku ---- */
      {
        time: "11:30",
        scene:
          "Oběd. Instaspark píše: „Jsi vybrán jako WILDCARD do Talent Weeku. " +
          "Důvod: tvůj obsah má duši.” Sparky to čte třikrát. Kompliment, nebo vtip na jeho účet?",
        prompt: "Přijímá?",
        options: [
          {
            text: "Přijmout",
            fans: 10, trace: 1,
            out: "„Jasně.” Story „Jsem v Talent Weeku. Jako wildcard” sbírá lajky za hodinu. Ne proto, že je slavný – ale proto, že je jiný."
          },
          {
            text: "Váhat: co to vlastně znamená?",
            fans: 5, trace: 0,
            out: "„Co to znamená?” Odpověď: že mu věří. I když ho nikdo nezná. Sparky neví, jestli je to laskavé, nebo bolavé."
          },
          {
            text: "Odmítnout: „Díky, ale ne.”",
            fans: 0, trace: 0,
            set: "twDeclined",
            out: "Zpráva pryč. Pak si Sparky uvědomí, že řekl ne něčemu, co mu možná dávalo smysl."
          }
        ]
      },

      /* ---- R4 – téma ---- */
      {
        time: "12:30",
        scene:
          "Oběd. Ben je po boku: „Tak co to bude?” " +
          "Sparky musí ukázat, že není ten z memu.",
        prompt: "Jaké téma si vybere?",
        options: [
          {
            text: "Odhalit se: „Jsem jen kluk, který se snaží”",
            fans: 10, trace: 1,
            out: "Večer text. Padesát lajků a komentář: „Konečně něco lidského.”"
          },
          {
            text: "Mysteriózní teaser: „Zítra se stane něco”",
            fans: 8, trace: 1,
            out: "Večer jen text. Čtyřicet zhlédnutí za hodinu, všichni se ptají. Sparky ví, že tajemství je silnější než fotka."
          },
          {
            text: "Město – ulice, kafe, obchody",
            fans: 6, trace: 3,
            out: "Večer procházka městem. Lidé se ptají, kde byl. Sparky neřekne a usměje se."
          }
        ]
      },

      /* ---- R5 – večer, frustrace ---- */
      {
        time: "19:30",
        scene:
          "Večer, pokoj. Dvě tisíce zhlédnutí a málo lidí, kteří ho skutečně sledují. " +
          "Sparky ví, že tohle není vítězství. Ani porážka.",
        prompt: "Jak uzavře den?",
        options: [
          {
            text: "Upřímný post: „Dnešek nebyl nejlepší, ale jdu dál”",
            fans: 6, trace: 1,
            out: "Post letí. Komentář: „Drž to.” Sparky ví, že tohle je pravda."
          },
          {
            text: "Ticho – dnes už stačilo",
            fans: 0, trace: 0,
            out: "Telefon na nabíječku. Měsíc za oknem. Ticho. A pak spánek."
          },
          {
            text: "Smazat staré posty",
            fans: -2, trace: 0,
            out: "Smaže je. Pak se podívá. Pak se podívá znovu. Pak zavře telefon – to mazání mu straší hlavou."
          }
        ]
      }
    ],

    end:
      "Den 3 je pryč. Tisíce zhlédnutí, minimum lidí a pocit, který Sparky neumí pojmenovat. " +
      "Možná tohle je přesně ten obsah, který od devíti let chtěl."
  },

  v4: {
    title: "Sedm minut slávy",

    intro:
      "Sparky ukazuje minimum – a právě proto si ho Instaspark všiml. „Tichý, autentický.” " +
      "Jeho tichá story s kávou má najednou stovky zhlédnutí a někdo se ptá: „kdo je tohle?”",

    decisions: [
      /* ---- R1 – story s kávou ---- */
      {
        time: "7:15",
        scene:
          "Ráno. Včerejší tichá story s kávou, na kterou Sparky vůbec nemyslel, " +
          "má 300 zhlédnutí. A odpověď: „kdo je tohle?”",
        prompt: "Co odpoví?",
        options: [
          {
            text: "Tiché představení: „Jsem Sparky. Postuju málo.”",
            fans: 4, trace: 1,
            out: "Odpověď letí. Ráno uvidí, že zhlédnutí je ještě víc. „Jsem tady” zní jednoduše – a platí to."
          },
          {
            text: "Ticho – jen se podívat",
            fans: 0, trace: 0,
            out: "Položí telefon. Na obědě se podívá znovu: 410 zhlédnutí. Sedí a neví, jestli je to sen, nebo realita."
          },
          {
            text: "Poděkovat: „Díky, že ses podíval.”",
            fans: 3, trace: 1,
            out: "Odpověď letí. Malá. Tichá. Ale je tam."
          }
        ]
      },

      /* ---- R2 – troll ---- */
      {
        time: "10:00",
        scene:
          "Ve škole, v lavici, pod stolem zahučí telefon. Komentář pod story: " +
          "„proč tenhle účet vůbec existuje? nic tam není.” Sparky ví, že to není pravda. Jen to není nahlas.",
        prompt: "Jak zareaguje?",
        options: [
          {
            text: "Odpovědět: „Jsem tady. To je důvod.”",
            fans: 3, trace: 1,
            out: "Odpověď letí. Pod ní se objeví jedna další: „…jasné, klid.” Troll ustoupil."
          },
          {
            text: "Smazat trolla",
            fans: 0, trace: 0,
            out: "Komentář zmizí. Podivný pocit – ne z reakce, ale ze strachu, který v něm ten účet zanechal."
          },
          {
            text: "Ignorovat",
            fans: 0, trace: 0,
            out: "Telefon dolů. Po obědě je komentář tam, ale nikdo na něj už neupíná pozornost. Ticho ho nakonec vyhrálo samo."
          }
        ]
      },

      /* ---- R3 – Talent Week s důrazem na ticho ---- */
      {
        time: "11:30",
        scene:
          "Oběd. Instaspark píše: „Jsi vybrán do Talent Weeku. " +
          "Všimli jsme si tvé tichosti. Nemusíš nic dokazovat.” Tohle mu ještě nikdo neřekl.",
        prompt: "Přijímá?",
        options: [
          {
            text: "Přijmout bez oznámení",
            fans: 6, trace: 1,
            out: "„Jasně.” Žádný velký post, žádné oznámení. Jen ví, že je v tom – a to mu stačí."
          },
          {
            text: "Váhat: „Co to vlastně znamená?”",
            fans: 3, trace: 0,
            out: "Odpověď přijde za hodinu: že mu věří. I když ho nikdo nezná. Sparky neví, jestli je to laskavé, nebo bolavé."
          },
          {
            text: "Odmítnout: „Díky, ale ne.”",
            fans: 0, trace: 0,
            set: "twDeclined",
            out: "Zpráva pryč. Sparky řekl ne něčemu, co se ptalo přesně na to, co je v něm."
          }
        ]
      },

      /* ---- R4 – téma ---- */
      {
        time: "12:30",
        scene:
          "Oběd. Talent Week začíná zítra a Sparky přemýšlí, co vůbec ukáže. " +
          "Je přece ten tichý člověk.",
        prompt: "Jakou cestu si vybere?",
        options: [
          {
            text: "Zůstat tichý – dnes nic nepostovat",
            fans: 0, trace: 0,
            out: "Telefon do kapsy, den proběhne. Ví, že ticho je taky odpověď."
          },
          {
            text: "Ukázat víc: procházka po ulici",
            fans: 4, trace: 3,
            out: "Večer fotky z procházky: prázdná ulice, lavička, strom. Někdo píše: „kde tohle je?” Sparky neřekne a usměje se."
          },
          {
            text: "Něco mezi – text: „Ticho je taky obsah”",
            fans: 5, trace: 1,
            out: "„Tady budu. Ticho je taky obsah.” Sedmnáct zhlédnutí. Někdo odpoví: „poprvé.”"
          }
        ]
      },

      /* ---- R5 – večer ---- */
      {
        time: "19:30",
        scene:
          "Večer, doma. Pokoj, telefon v dlaních, čtyři stovky zhlédnutí. " +
          "Není to žádný velký úspěch. Ale je to něco.",
        prompt: "Jak uzavře den?",
        options: [
          {
            text: "Postnout: „Den 3. Stále tady.”",
            fans: 4, trace: 1,
            out: "Post letí. Dvacet dva zhlédnutí. Malé, ale upřímné."
          },
          {
            text: "Ticho",
            fans: 0, trace: 0,
            out: "Telefon na nabíječku. Měsíc za oknem. Ticho."
          },
          {
            text: "Spánek – telefon obrazovkou dolů",
            fans: 0, trace: 0,
            out: "Postaví budík. Odloží telefon. Žádné kontroly – dnes už jich bylo dost."
          }
        ]
      }
    ],

    end:
      "Den 3 je pryč. Sparky zůstal tichý – a poprvé mu někdo řekl, že v tom tichu je něco. " +
      "Možná je to začátek čehosi nového."
  }
};