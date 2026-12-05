"use strict";

/* ============================================================
   DEN 6 – „Denní svítání”
   Čtyři verze podle statistik z dne 5. Maminka se vrací,
   Talent Week končí a Ben vede ke vzpomínce na @mika.v.
   ============================================================ */

const DEN6 = {

  /* ---- v1: Sparky je hvězda a vyhrál Talent Week ---- */
  v1: {
    title: "Denní svítání",
    intro:
      "Talent Week skončil a Instaspark vyhlašuje vítěze týdne: @sparky. " +
      "Maminka si výsledek přečetla v kuchyni a poprvé řekla slovo „práce”. " +
      "Ben sedí na schodišti s telefonem a dívá se na prázdný profil @mika.v.",

    decisions: [
      /* ---- R1 – výsledek Talent Weeku ---- */
      {
        time: "Ráno",
        scene:
          "Výsledek je vyvěšený na profilu: 1. místo v Talent Weeku. " +
          "Komentáře pod postem přibývají rychleji, než Sparky stíhá číst.",
        prompt: "Jak oslaví výhru?",
        options: [
          {
            text: "Slavit to postem „VÝHRA”",
            fans: 30, trace: 1,
            out: "Post je venku dřív, než ho stačil rozmyslet. Lajky i komentáři přicházejí ve vlnách a Sparky má z toho přesně ten pocit, kvůli kterému u toho celý týden byl."
          },
          {
            text: "Skromný post: „Díky. Jsem tady.”",
            fans: 8, trace: 1,
            out: "Málo slov a hodně lidí. Komentáři odpovídají klidně a Sparky cítí, že výhra nepotřebuje reproduktor."
          },
          {
            text: "Nepostovat o tom vůbec",
            fans: 0, trace: 0,
            out: "Výsledek mu zůstává v hlavě a v telefonu. Poprvé za týden neslevil z ticha a nikdo mu za to nic nedá."
          }
        ]
      },

      /* ---- R2 – komentář fanouška ---- */
      {
        time: "Dopoledne",
        scene:
          "Pod postem leží komentář, který Sparky čte třikrát: " +
          "„Díky tobě jsem začala postovat. Byla to první věc, co jsem udělala pro sebe.”",
        prompt: "Odpoví na něj?",
        options: [
          {
            text: "Odpovědět upřímně",
            fans: 12, trace: 0,
            out: "Odpověď spustí vlnu dalších komentářů – lidi, kteří se ptají, kde vůbec začít. Sparky odpovídá všem a večer je z toho unavený a spokojenej."
          },
          {
            text: "Lajk bez textu",
            fans: 0, trace: 0,
            out: "Jedno klepnutí a komentář zůstane bez odpovědi. Sparky na něj myslí celý dopoledne."
          },
          {
            text: "Nechat ho bez povšimnutí",
            fans: -1, trace: 0,
            out: "Scrolluje dál. Komentář, který pro někoho vážil hodně, mu ujede pod palcem – a on si toho vůbec nevšiml."
          }
        ]
      },

      /* ---- R3 – Ben a zmizelý @mika.v ---- */
      {
        time: "Odpoledne",
        scene:
          "Ben přisedne vedle něj na schodiště. „Hele. @mika.v je pryč. " +
          "Prázdný profil. Můžem dát story na tu chvíli, než zmizel?”",
        prompt: "Souhlasí se story?",
        options: [
          {
            text: "Ano – story „Den 1 s mika”",
            fans: 6, trace: 1, set: "mikaStory",
            out: "Story jde do světa a komentáři se ptají, jestli si @mika.v někdo pamatuje taky. Sparky poprvé za týden nepočítá zhlédnutí."
          },
          {
            text: "Nechat to být",
            fans: 0, trace: 0,
            out: "Ben pokýve a telefon mu zmizí v kapse. Nebude se o tom bavit – ale Sparky ví, že tu větu napsat mohl."
          },
          {
            text: "„Uvidím.”",
            fans: 0, trace: 0,
            out: "„Uvidím” zní jako ano a přitom jako nic. Ben neodpoví a odjede na kole."
          }
        ]
      },

      /* ---- R4 – Maminka chce vidět „tvoji práci” ---- */
      {
        time: "Večer",
        scene:
          "Maminka sedí na posteli a v ruce drží jeho telefon. " +
          "„Ukaž mi to. Chtěla bych vidět tvou práci. Celou.”",
        prompt: "Pustí ji k timeline?",
        options: [
          {
            text: "Pustit ji a nechat ji scrollovat",
            fans: 2, trace: 6,
            out: "Proscrolluje celý timeline od první snídaně po dnešní večer. „Teď to chápu,” řekne a telefon mu podá bez jediné otázky."
          },
          {
            text: "Ukázat jen poslední post",
            fans: 1, trace: 1,
            out: "Maminka se podívá na jeden post a usměje se. Chtěla víc, ale neříká to – a Sparky z toho má divný pocit."
          },
          {
            text: "Říct, že tohle není na show",
            fans: 0, trace: 0,
            out: "Maminka kývne, jako by to chápala. „Jen jsem chtěla vědět, co děláš.” Zůstane mezi nimi ticho, které Sparky nedokáže pojmenovat."
          }
        ]
      },

      /* ---- R5 – poprvé úmyslně nepostovat ---- */
      {
        time: "Večer",
        scene:
          "Den se chýlí ke konci. Výhra je vyhlášená, komentáře přečtené " +
          "a maminka ví, co dělá. Sparky drží telefon s otevřenou obrazovkou " +
          "a vůbec nic ho nenapadá.",
        prompt: "Postne ještě cokoli?",
        options: [
          {
            text: "Nepostovat – poprvé úmyslně",
            fans: 0, trace: 0,
            out: "Odloží telefon. Poprvé za týden si vybral nic sám a není to ze strachu. Je to úleva."
          },
          {
            text: "Krátký text bez fotky",
            fans: 4, trace: 1,
            out: "„Dobrou noc.” Lajky přibývají a Sparky cítí, že to nebylo potřeba – a přesto to udělal."
          },
          {
            text: "Tiché story s oblohou",
            fans: 2, trace: 1,
            out: "Žádný text, jen obloha nad střechou. Kdo se na to podívá, uvidí stejné nebe, jako Sparky z okna."
          }
        ]
      }
    ],

    end:
      "Talent Week je za Sparkyhem a maminka konečně ví, co celý týden dělal. " +
      "A večer poprvé sám vybral ticho – a nepřipadalo mu, že by chybělo."
  },

  /* ---- v2: 2. místo a hranice jako značka ---- */
  v2: {
    title: "Denní svítání",
    intro:
      "Talent Week skončil a Sparky obsadil 2. místo. Maminka si výsledek " +
      "přečetla a ptá se, proč ne první. Kolem poledne mu pod postem přijde " +
      "komentář, který mu zamotá hlavu.",

    decisions: [
      /* ---- R1 – post o štěstí ---- */
      {
        time: "Ráno",
        scene:
          "Výsledek je venku: 2. místo v Talent Weeku. Kolem postu jsou lidi, " +
          "kteří ho celý týden sledovali. Sparky přemýšlí, jak na to odpovědět.",
        prompt: "Co napíše?",
        options: [
          {
            text: "Post o štěstí: 2. místo a jsem v pohodě",
            fans: 10, trace: 1,
            out: "Napsal to jednoduše a upřímně. Komentáře odpovídají rychleji, než stíhají lajky – a nikdo ho za to nesoudí."
          },
          {
            text: "Stručně: Druhé místo. Dík.",
            fans: 5, trace: 1,
            out: "Pět slov a point. Kdo chce, ať si dočte zbytek sám."
          },
          {
            text: "Nepostovat o tom vůbec",
            fans: 0, trace: 0,
            out: "Výsledek mu nechá v hlavě. Poprvé za týden ho nic netlačí do obrazovky a nikdo mu za to nic nedá."
          }
        ]
      },

      /* ---- R2 – maminka: „proč ne první?” ---- */
      {
        time: "Dopoledne",
        scene:
          "Maminka sedí u stolu s jeho telefonem. „Byl jsi druhý. Proč ne první?” " +
          "Neptá se ostře – spíš chce porozumět.",
        prompt: "Co jí odpoví?",
        options: [
          {
            text: "Protože jsem neukázal víc",
            fans: 4, trace: 0,
            out: "Maminka na to chvíli mlčí. „A to je správně,” řekne a telefon mu podá."
          },
          {
            text: "Čísla přece nic neznamenají",
            fans: 2, trace: 0,
            out: "Maminka kývne. „Jasně,” řekne – a Sparky ví, že to nebyla pravda, jen obrana."
          },
          {
            text: "Mlčet",
            fans: 0, trace: 0,
            out: "Odpověď mu zůstane v krku. Maminka se dále neptá a odejde s telefonem."
          }
        ]
      },

      /* ---- R3 – klíčový komentář ---- */
      {
        time: "Odpoledne",
        scene:
          "Pod postem leží komentář: „Respektuju, že jsi si neukázal všechno. " +
          "Děkuju, že jsi ty.” A pod ním další lidé píšou totéž – děkují mu " +
          "za to, co neudělal.",
        prompt: "Odpoví na to?",
        options: [
          {
            text: "Odpovědět o hranicích",
            fans: 12, trace: 0,
            out: "Odpověď otevře diskusi o hranicích. Kdo tam píše, má svůj důvod – a Sparky mu poprvé rozumí víc, než mu je jedenáct."
          },
          {
            text: "Lajk bez textu",
            fans: 0, trace: 0,
            out: "Jedno klepnutí. Komentář zůstane viset a Sparky ho čte celý večer."
          },
          {
            text: "Nechat ho bez odpovědi",
            fans: -1, trace: 0,
            out: "Scrolluje pryč. Přijde mu to divné – děkovat mu za to, co neudělal, a on na to neodpoví."
          }
        ]
      },

      /* ---- R4 – Benův nápad na story k @mika.v ---- */
      {
        time: "Večer",
        scene:
          "Ben přijde na schodiště a sedne si vedle něj. „Ten @mika.v. Prázdný. " +
          "Můžem dát story na tu chvíli, než zmizel?” Dívá se na Sparkyho, ne do telefonu.",
        prompt: "Souhlasí?",
        options: [
          {
            text: "Ano – story k prázdnému profilu",
            fans: 6, trace: 1, set: "mikaStory",
            out: "Story vyjde bez jediné fotky: text a prázdný profil. Komentáři odpovídají smutečně a Ben nic dalšího neříká."
          },
          {
            text: "Nechat to být",
            fans: 0, trace: 0,
            out: "Ben kývne a nevadí si to. Zůstane mezi nimi něco, co nikdo neuřekl."
          },
          {
            text: "„Uvidím.”",
            fans: 0, trace: 0,
            out: "„Uvidím” zní jako ano a přitom jako nic. Ben neodpoví a telefon mu zmizí v kapse."
          }
        ]
      },

      /* ---- R5 – maminka chce vidět práci; večerní volba ---- */
      {
        time: "Večer",
        scene:
          "Maminka chce vidět „tvoji práci”. A vedle ní leží večer, který " +
          "Sparky ještě nikým nevyplnil. Poprvé může vybrat, jestli večer něco postuje.",
        prompt: "Co ukáže – a postne ještě něco?",
        options: [
          {
            text: "Ukázat vše a dnes nepostovat",
            fans: 2, trace: 6,
            out: "Proscrolluje mu celý timeline, dům i školní dvůr, a pak telefon podá. Sparky zůstane u telefonu, který dnes nic neznamená – a je to v pohodě."
          },
          {
            text: "Ukázat jen čísla",
            fans: 0, trace: 1,
            out: "Maminka se podívá na čísla a neví, co má odpovědět. „Tohle jsou přece jen čísla,” řekne. Nemá na to nic jiného."
          },
          {
            text: "Odmítnout a dnes zůstat ticho",
            fans: 0, trace: 0,
            out: "„Ne dnes,” řekne. Maminka to přijme. Poprvé za týden si Sparky vybral nic sám a nikdo ho za to nesoudí."
          },
          {
            text: "Ukázat vše a přece postnout story",
            fans: 5, trace: 6,
            out: "Maminka uvidí dům, školní dvůr i Benův reel. Večer přibude tiché story s oblohou – a část dne Sparky nechá jen sobě."
          }
        ]
      }
    ],

    end:
      "Druhé místo v Talent Weeku, maminkino „a to je správně” a večer, " +
      "kdy Sparky poprvé sám vybral ticho. Lidé mu děkují za to, co neukázal."
  },

  /* ---- v3: WILDCARD týdne, meme pod profilem, žádná popularita ---- */
  v3: {
    title: "Denní svítání",
    intro:
      "Talent Week skončil. Pódium bere @velka_liga a Sparkymu zůstala zmínka: " +
      "WILDCARD týdne. Ben mu ukazuje, že meme pod jeho profilem má největší " +
      "zhlédnutí ze všeho. Maminka chce vidět, jak vypadá jeho „práce”.",

    decisions: [
      /* ---- R1 – výsledek TW (s Partnerem i bez něj) ---- */
      {
        if: "partnerAccepted",
        time: "Ráno",
        scene:
          "Výsledek Talent Weeku je venku: 1. místo bere @velka_liga. " +
          "Sparkymu připsali WILDCARD týdne a na profilu mu svítí odznak Partnera.",
        prompt: "Jak na to zareaguje?",
        options: [
          {
            text: "Oslavový reel: dům, škola, ulice",
            fans: 8, trace: 8,
            out: "Reel ukáže dům, školní dvůr i ulici, po které chodí do školy. Zhlédnutí stoupá – a Sparky ví, že tohle bylo nejvíc z celého dne."
          },
          {
            text: "Tichý post: „Díky. WILDCARD.”",
            fans: 2, trace: 1,
            out: "Text bez jediné fotky. Zhlédnutí je malá a přesto mu z toho je dobře."
          },
          {
            text: "Nepostovat o tom vůbec",
            fans: 0, trace: 0,
            out: "Odznak Partnera mu svítí na profilu celý den a Sparky na něj ani nepohlédne."
          }
        ]
      },
      {
        unless: "partnerAccepted",
        time: "Ráno",
        scene:
          "Výsledek Talent Weeku je venku: 1. místo bere @velka_liga. " +
          "Sparkymu připsali WILDCARD týdne – bez odznaku, jen větu o special mention.",
        prompt: "Jak na to zareaguje?",
        options: [
          {
            text: "Oslavový reel: dům, škola, ulice",
            fans: 8, trace: 8,
            out: "Reel ukáže dům, školní dvůr i ulici, po které chodí do školy. Zhlédnutí stoupá – ale Sparky ví, že tohle bylo nejvíc z celého dne."
          },
          {
            text: "Post ke special mention: „Beru to.”",
            fans: 2, trace: 1,
            out: "Žádný odznak, jen jeden řádek. A přesto mu z toho je dobře."
          },
          {
            text: "Nepostovat o tom vůbec",
            fans: 0, trace: 0,
            out: "Zmínka na konci týdne utone mezi tisícema jinýma a nikdo si jí nevšimne."
          }
        ]
      },

      /* ---- R2 – komentář: postovat není o číslech ---- */
      {
        time: "Dopoledne",
        scene:
          "Pod postem přijde komentář: „Postovat není o číslech. " +
          "Začal jsem postovat pro sebe.” Sparky ho čte a potom znovu.",
        prompt: "Odpoví?",
        options: [
          {
            text: "„Postuj pro sebe.”",
            fans: 5, trace: 0,
            out: "Odpověď je krátká. Pod ní se objeví lidi, kteří potřebujou slyšet tutéž větu."
          },
          {
            text: "Lajk bez textu",
            fans: 0, trace: 0,
            out: "Komentář zůstane bez odpovědi a Sparky k němu vrátí večer."
          },
          {
            text: "Nechat ho bez povšimnutí",
            fans: -1, trace: 0,
            out: "Scrolluje pryč. Slovo „pro sebe” v něm zůstane viset a dnes mu nerozumí."
          }
        ]
      },

      /* ---- R3 – Ben a meme pod profilem ---- */
      {
        time: "Odpoledne",
        scene:
          "Ben mu ukáže do telefonu: meme pod Sparkyho profilem má největší " +
          "zhlédnutí ze všeho. „Lidé tě nejdřív uviděj tady. Smazat, nebo naopak?”",
        prompt: "Co s tím udělá?",
        options: [
          {
            text: "Smazat meme",
            fans: -3, trace: 0,
            out: "Meme zmizí a zhlédnutí padnou rychleji, než stihne cokoliv napsat. Sparky z toho nemá pocit vítězství."
          },
          {
            text: "Fotka zrcadla: „Tady jsem začal”",
            fans: 6, trace: 5,
            out: "Poprvé si uvědomí, že fotku z vlastního pokoje vidí celá země. A nikdo z těch lidí ho nezná jménem."
          },
          {
            text: "Nechat meme být",
            fans: 0, trace: 0,
            out: "Meme zůstane dole pod profilem a Sparky se na něj dívá jako na cizího."
          }
        ]
      },

      /* ---- R4 – Maminka chce vidět profil ---- */
      {
        time: "Večer",
        scene:
          "Maminka chce vidět „tvoji práci”. Kdyby pustil telefon a nechal ji " +
          "scrollovat, uviděla by pokoj, školní dvůr, ulici i Bena.",
        prompt: "Pustí ji k profilu?",
        options: [
          {
            text: "Pustit ji a nechat ji scrollovat",
            fans: 2, trace: 6,
            out: "Maminka uvidí pokoj, školní dvůr, ulici i fotku s Benem. „Tohle je všechno tvoje práce?” zeptá se a Sparky neví, co odpovědět."
          },
          {
            text: "Ukázat jen poslední post",
            fans: 1, trace: 1,
            out: "Jeden post, žádný pokoj, žádná ulice. Maminka se usměje a telefon mu podá."
          },
          {
            text: "Odmítnout",
            fans: 0, trace: 0,
            out: "„Teprve až budu chtít,” řekne. Maminka kývne – a Sparky ví, že tou otázkou to nevyřeší."
          }
        ]
      },

      /* ---- R5 – večer mimo Instaspark ---- */
      {
        time: "Večer",
        scene:
          "Večer. Na stole leží sešit, který tam byl už před týdnem, " +
          "a telefon leží vedle obrazovkou dolů.",
        prompt: "Jak den uzavře?",
        options: [
          {
            text: "Zapsat do sešitu: „Den 6. Byl fajn.”",
            fans: 0, trace: 0,
            out: "Poprvé mimo telefon. Písmo je škrábanej, nikdo to neuvidí – a Sparky u toho zůstane mnohem déle, než chtěl."
          },
          {
            text: "Ticho bez kontroly čísel",
            fans: 0, trace: 0,
            out: "Telefon leží a Sparky ho dnes ani neobejde. Nikdo mu dnes neměřil den počtem zhlédnutí."
          },
          {
            text: "Tiché story s oblohou",
            fans: 2, trace: 1,
            out: "Jen obloha nad střechou, žádný text. Poslední věc, kterou dnes ukázal, a byla skoro nic."
          }
        ]
      }
    ],

    end:
      "Talent Week skončil mimo pódium – a přesto je to jeden z mála dnů, " +
      "o kterých chce Sparky přemýšlet i bez čísel."
  },

  /* ---- v4: ocenění klidu místo popularity ---- */
  v4: {
    title: "Denní svítání",
    intro:
      "Talent Week skončil. Pódium bere @velka_liga a Sparkymu připsali zmínku: " +
      "nejklidnější účet týdne. Maminka si přečetla výsledek a sedá vedle něj " +
      "na postel. Ben mlčí a dívá se do telefonu.",

    decisions: [
      /* ---- R1 – zmínka o klidu (s Partnerem i bez něj) ---- */
      {
        if: "partnerAccepted",
        time: "Ráno",
        scene:
          "Výsledek Talent Weeku: 1. místo @velka_liga. Sparkymu připsali zmínku " +
          "nejklidnější účet týdne a na profilu mu svítí odznak Partnera.",
        prompt: "Jak na to odpoví?",
        options: [
          {
            text: "Skromná odpověď: „Díky.”",
            fans: 4, trace: 1,
            out: "Jeden řádek, žádná oslava. Komentáře pod tím jsou tichý jako on."
          },
          {
            text: "Oslava: „Jsem Partner!”",
            fans: 6, trace: 1,
            out: "Text s velkými písmeny a odznak, který mu konečně svítí. Usměje se bez jediného důvodu."
          },
          {
            text: "Ticho",
            fans: 0, trace: 0,
            out: "Odznak mu svítí na profilu a Sparky na něj dnes ani nepohlédne."
          }
        ]
      },
      {
        unless: "partnerAccepted",
        time: "Ráno",
        scene:
          "Výsledek Talent Weeku: 1. místo @velka_liga. Sparkymu připsali zmínku " +
          "nejklidnější účet týdne a jednu větu: special mention. Odznak na profilu nesvítí.",
        prompt: "Jak na to odpoví?",
        options: [
          {
            text: "Skromná odpověď: „Díky.”",
            fans: 4, trace: 1,
            out: "Jeden řádek, žádná oslava. Komentáře pod tím jsou tichý jako on."
          },
          {
            text: "Post ke special mention",
            fans: 6, trace: 1,
            out: "Odznak nesvítí, ale zmínka je tam. Sparky to napíše jednou větou a zůstane u toho déle, než potřeboval."
          },
          {
            text: "Ticho",
            fans: 0, trace: 0,
            out: "Zmínka utone mezi ostatními a Sparky si jí dnes vůbec nevšimne."
          }
        ]
      },

      /* ---- R2 – komentář: první věc pro sebe ---- */
      {
        time: "Dopoledne",
        scene:
          "Pod postem leží komentář: „Díky tvým tichým postům jsem udělal první " +
          "věc pro sebe.” Slovo „pro sebe” je přesně to, co Sparky celý týden hledal.",
        prompt: "Odpoví?",
        options: [
          {
            text: "„Pro sebe je to všechno. Drž to.”",
            fans: 4, trace: 0,
            out: "Odpověď je jedna věta a Sparky u ní zůstane dlouho. Přijde mu, že ji psal celý týden."
          },
          {
            text: "Lajk bez textu",
            fans: 0, trace: 0,
            out: "Komentář zůstane bez odpovědi a Sparky si ho přečte ještě před spaním."
          },
          {
            text: "Nechat ho bez povšimnutí",
            fans: -1, trace: 0,
            out: "Scrolluje pryč. Slovo „pro sebe” v něm zůstane viset a dnes mu nerozumí."
          }
        ]
      },

      /* ---- R3 – Ben: tichý vzpomínkový post na @mika.v ---- */
      {
        time: "Odpoledne",
        scene:
          "Ben sedí vedle něj a dívá se do telefonu. „@mika.v je pryč. " +
          "Můžem dát tichý post? Ten, kdo ho sledoval, když ho nikdo nesledoval.”",
        prompt: "Souhlasí?",
        options: [
          {
            text: "Ano – tichý vzpomínkový post",
            fans: 4, trace: 1, set: "mikaStory",
            out: "Post je jeden řádek a žádná fotka. Profil @mika.v zůstává prázdný a Sparky u toho sedí dřív, než potřeboval."
          },
          {
            text: "„Nechat to být.”",
            fans: 0, trace: 0,
            out: "Ben kývne a nevadí si to. Zůstane mezi nimi věta, kterou nikdo nenapsal."
          },
          {
            text: "„Uvidím.”",
            fans: 0, trace: 0,
            out: "„Uvidím” zní jako ano a přitom jako nic. Ben neodpoví a telefon mu zmizí v kapse."
          }
        ]
      },

      /* ---- R4 – Maminka: „je to málo, nebo dost?” ---- */
      {
        time: "Večer",
        scene:
          "Maminka chce vidět „tvoji práci”. Otevře poslední posty a dívá se dlouze. " +
          "„Ticho. A v tom tichu ty.” Pak se zeptá: „Je to pro tebe málo, nebo dost?”",
        prompt: "Odpoví na tu otázku?",
        options: [
          {
            text: "„Nevím.”",
            fans: 0, trace: 0,
            out: "Maminka na to kývne, jako by to byla správná odpověď, a nechá ho u ní."
          },
          {
            text: "Zeptat se jí zpátky",
            fans: 2, trace: 0,
            out: "„A podle tebe?” Maminka se zamyslí a řekne něco, co Sparky uschoval pro sebe."
          },
          {
            text: "Odmítnout ukázat cokoliv",
            fans: 0, trace: 0,
            out: "„Teprve až budu chtít,” řekne. Maminka telefon podá a už se dále neptá."
          }
        ]
      },

      /* ---- R5 – večerní závěr ---- */
      {
        time: "Večer",
        scene:
          "Poslední hodina dne. Sparky drží telefon s otevřenou obrazovkou. " +
          "Může zůstat ticho – anebo obloha nad střechou.",
        prompt: "Jak den uzavře?",
        options: [
          {
            text: "Tichý post s oblohou",
            fans: 2, trace: 1,
            out: "Žádný text, jen obloha. Poslední věc, kterou dnes ukázal, a byla skoro nic."
          },
          {
            text: "Ticho vyžádané sám sebou",
            fans: 0, trace: 0,
            out: "Odloží telefon obrazovkou dolů. Poprvé si nic nevymýšlel, aby někoho dostal. Prostě mu stačilo."
          },
          {
            text: "Dívat se z okna",
            fans: 0, trace: 0,
            out: "Sedne na parapet a dívá se, jak za hodinou tma. Telefon leží vedle a ani ho neobejde."
          }
        ]
      }
    ],

    end:
      "Talent Week skončil zmínkou o klidu a maminka v tom klidu uviděla Sparkyho. " +
      "A večer poprvé sám vybral nic."
  }
};