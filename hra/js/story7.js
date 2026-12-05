"use strict";

/* ============================================================
   DEN 7 – „Co z toho zbyde" (poslední den)
   Varianty v1–v4 podle statistik z dne 6.
   ============================================================ */

const DEN7 = {

  /* ================= V1 – hvězda, popularita, stopa se neřeší ================= */
  v1: {
    title: "Co z toho zbyde",
    intro:
      "Sedm dní je pryč. Sparky sedí na posteli s telefonem v ruce a dívá se na svůj profil " +
      "– a na všechny lidi, kteří se za tu dobu připojili. Dnes se rozloučí, napíše poslední post " +
      "a večer zůstane jen s otázkou, co si z toho celého odnáší.",

    decisions: [
      /* ---- R1 – poslední ráno (7:00) ---- */
      {
        time: "7:00",
        scene:
          "Ranní světlo v pokoji. Poslední ráno celého týdne. Sparky drží telefon " +
          "a přemýšlí, jestli ten den otevřít postem, nebo ho nechat v tichu.",
        prompt: "Jak otevře poslední den?",
        options: [
          {
            text: "Postnout „Den 7. Stále tady“",
            fans: 12, trace: 1,
            out: "Post letí do světa. Za deset minut má šedesát lajků a lidé se ptají, jestli je to poslední den. Sparky neví, co odpovědět."
          },
          {
            text: "Nechat ráno pro sebe",
            fans: 0, trace: 0,
            out: "Žádný post. Sparky si jen přečte notifikace a jde do školy. Některá ráno nepatří na profil."
          },
          {
            text: "Napsat rozloučení a smazat ho",
            fans: 0, trace: 0,
            out: "Napiše první slovo a hned ho smaže. Zkusí to znovu. Nakonec jen tak kouká na prázdnou obrazovku."
          }
        ]
      },

      /* ---- R2 – rozloučení (8:30) ---- */
      {
        time: "8:30",
        scene:
          "Přestávka. Ben sedí na schodišti, maminka volá z kuchyně a v telefonu svítí prázdný profil @mika.v. " +
          "Za sedm dní se Sparky s nikým pořádně nebyl rozloučen.",
        prompt: "S kým se rozloučí?",
        options: [
          {
            text: "S Benem",
            fans: 0, trace: 0,
            out: "„Ben. Díky.“ Ben se podívá a poprvé za poslední dny se usměje: „Za co?“ Sparky neumí odpovědět. Oba vědí, o čem je řeč."
          },
          {
            text: "Mamince ukázat timeline",
            fans: 0, trace: 0,
            out: "Sparky jí vysvětlí úplně všechno. Maminka pozorně naslouchá a na konci jen řekne: „Díky, že jsi mi to ukázal.“"
          },
          {
            text: "DM na prázdný profil @mika.v",
            fans: 0, trace: 0,
            out: "Napíše krátký řádek – „Díky. Nevím, co se stalo. Jen jsem to chtěl říct.“ – a odešle ho. Profil je prázdný, ale zpráva tam teď je."
          }
        ]
      },

      /* ---- R3 – poslední post (12:00) ---- */
      {
        time: "12:00",
        scene:
          "Oběd. V telefonu má material ze sedmi dní – Talent Week, Ben, obloha nad ulicí. " +
          "Poslední post může být celý týden v jednom, nebo vůbec žádný.",
        prompt: "Co zveřejní jako poslední post?",
        options: [
          {
            text: "Velké video ze sedmi dní",
            fans: 20, trace: 8,
            out: "Šedesát vteřin, kde je všechno: snídaně, outfity, trolli, Talent Week, Ben a maminka. Komentář: „Jsem s tebou od prvního dne.“"
          },
          {
            text: "Tichá fotka oblohy",
            fans: 6, trace: 1,
            out: "Vyfotí oblohu a napíše k tomu jen „Díky“. Je to tiché, ale působí to reálně."
          },
          {
            text: "Žádný post",
            fans: 0, trace: 0,
            out: "Možná je to ten nejupřímnější post za celý týden. Sparky telefon odloží a dnes nepostuje nic."
          }
        ]
      },

      /* ---- R4 – úspěch (16:00) ---- */
      {
        time: "16:00",
        scene:
          "Odpoledne. Sparky si počítá, co za sedm dní vůbec znamená úspěch. " +
          "Čísla? Benův úsměv? Maminka, která konečně ví, co dělá?",
        prompt: "Co si o svém týdnu řekne?",
        options: [
          {
            text: "Úspěch jsou čísla",
            fans: 0, trace: 0,
            out: "Sparky koukne na ta čísla a pokývne. Před sedmi dny tam byla nula. Poprvé mu to skutečně stačí."
          },
          {
            text: "Úspěch je pocit",
            fans: 0, trace: 0,
            out: "Úspěch není čísla. Je to ta chodba, kde se Ben usmál, a ta kuchyně, kde maminka řekla, že to teď chápe."
          },
          {
            text: "Úspěch je obojí",
            fans: 0, trace: 0,
            out: "Čísla a lidé. Obojí zároveň. Sparky rozumí tomu, že jedno bez druhého není úplně celé."
          }
        ]
      },

      /* ---- R5 – večer (19:45) ---- */
      {
        time: "19:45",
        scene:
          "Večer. Poslední hodina týdne na Instasparku. Sparky leží v posteli " +
          "a přemýšlí, jak ten den a ten týden uzavřít.",
        prompt: "Jak uzavře poslední den?",
        options: [
          {
            text: "Scrollovat timeline",
            fans: 0, trace: 0,
            out: "Sparky scrolluje až k té úplně první snídaně. Vidí každý krok i každou chybu – a najednou ho to chytne. Tohle teprve začíná."
          },
          {
            text: "Zavřít aplikaci",
            fans: 0, trace: 0,
            out: "Sparky aplikaci zavře, aniž by koukal na profil. Obrazovka zhasne. V tichu na něj promluví otázka, kterou se nikdy neptal."
          },
          {
            text: "Story s oblohou",
            fans: 2, trace: 1,
            out: "„Den 7, jdu spát.“ a fotka noční oblohy. Přijedou tři reakce. Tím končí sedmý den."
          }
        ]
      }
    ],

    end:
      "Den 7 je pryč. Celý týden má Sparky za sebou a poprvé sedí s telefonem v dlani a nic v něm nekontroluje. " +
      "Večer v pokoji ho čeká poslední scéna týdne."
  },

  /* ================= V2 – populární, hlídá si hranice ================= */
  v2: {
    title: "Co z toho zbyde",
    intro:
      "Poslední den. Sparky ví, co celý týden udělal: ukázal hodně a přitom si nechal víc. " +
      "Dnes se rozloučí s Benem, s maminkou a napíše poslední post – a pak si poprvé položí otázku, " +
      "jestli hranice byly správná věc, nebo jen strach.",

    decisions: [
      /* ---- R1 – poslední ráno (7:15) ---- */
      {
        time: "7:15",
        scene:
          "Ranní světlo v pokoji. Poslední ráno týdne. Sparky přemýšlí, jestli ho otevřít postem, " +
          "anebo nechat jen pro sebe.",
        prompt: "Jak otevře poslední den?",
        options: [
          {
            text: "Postnout „Den 7. Stále tady“",
            fans: 10, trace: 1,
            out: "Jednoduchý post, který nic neodhaluje. Lajky přibývají a Sparky ví, že vybral bezpečně – a přesto upřímně."
          },
          {
            text: "Tichá story s kávou",
            fans: 2, trace: 1,
            out: "Šálek, okno, žádné slova. Sparky si přečte pár reakcí a jde do školy."
          },
          {
            text: "Nechat ráno pro sebe",
            fans: 0, trace: 0,
            out: "Dnes žádný post. Poslední ráno Sparky prožil bez jediné publikace – a nepřišlo mu to divné."
          }
        ]
      },

      /* ---- R2 – rozloučení (8:30) ---- */
      {
        time: "8:30",
        scene:
          "Přestávka. Ben na schodišti, maminka z kuchyně a prázdný profil @mika.v v telefonu. " +
          "Poslední dopoledne týdne a nikam se nespěchá.",
        prompt: "S kým se rozloučí?",
        options: [
          {
            text: "S Benem",
            fans: 0, trace: 0,
            out: "Ben se poprvé za dny usměje. „Tak dobrou, Sparky.“ Nemluví o číslech. Jen sedí vedle něj."
          },
          {
            text: "Mamince ukázat timeline",
            fans: 0, trace: 0,
            out: "Maminka si proscrolluje celý týden a řekne: „Díky, že jsi mi to ukázal.“ Pak ho objetí."
          },
          {
            text: "DM na prázdný profil @mika.v",
            fans: 0, trace: 0,
            out: "Napíše jeden krátký řádek a odešle ho. Profil je prázdný – ale zpráva tam teď je."
          }
        ]
      },

      /* ---- R3 – poslední post (12:00) ---- */
      {
        time: "12:00",
        scene:
          "Oběd. Poslední post týdne. Sparky má vybrané video i fotku oblohy a přemýšlí, " +
          "kolik z toho ukázat – a jestli vůbec něco.",
        prompt: "Co zveřejní jako poslední post?",
        options: [
          {
            text: "Video ze sedmi dní",
            fans: 15, trace: 6,
            out: "Týden v jednom videu, ale vybraný: Ben, jídlo, Talent Week, obloha. Žádný dům, žádná ulice. Zhlédnutí jdou nahoru."
          },
          {
            text: "Tichá fotka oblohy",
            fans: 8, trace: 1,
            out: "Žádný text, žádná ulice. Jen obloha. Lidé napíšou, že se na ni dívali u sebe doma – a to je přesně to, co Sparky chtěl."
          },
          {
            text: "Nic nepostovat",
            fans: 0, trace: 0,
            out: "Poslední den bez posledního postu. Sparky telefon odloží a má z toho divnou – ale dobrou – úlevu."
          }
        ]
      },

      /* ---- R4 – úspěch / hranice (16:00) ---- */
      {
        time: "16:00",
        scene:
          "Odpoledne. Sparky si bere v hlavě celý týden a hledá jednu větu, která ho shrne. " +
          "Ne čísla – něco, co si odnáší.",
        prompt: "Co je pro něj úspěch?",
        options: [
          {
            text: "Ukázat jen to, co chtěl",
            fans: 0, trace: 0,
            out: "Sparky si řekne, že úspěch je ukázat jen to, co chtěl, a nechat ostatní stranou. Sedm dní to zvládl – skoro vždy."
          },
          {
            text: "Říct ne i něčemu velkému",
            fans: 0, trace: 0,
            out: "Sparky si uvědomí, že kolikrát řekl ne i něčemu, co mu slibovalo čísla. Bylo to těžké – a stálo to za to."
          },
          {
            text: "Úspěch jsou lidé, kteří chápou",
            fans: 0, trace: 0,
            out: "Komentáře děkují za to, co Sparky neukázal. Nikdo ho za to nesoudí. To je ten úspěch, který si odnáší."
          }
        ]
      },

      /* ---- R5 – večer (19:45) ---- */
      {
        time: "19:45",
        scene:
          "Večer. Poslední hodina týdne. Sparky leží v posteli a rozhoduje, jak ten den ukončit.",
        prompt: "Jak uzavře poslední den?",
        options: [
          {
            text: "Scrollovat timeline",
            fans: 0, trace: 0,
            out: "Sparky projde celý týden a přemýšlí, kolik toho ukázal záměrně. Tohle teprve začíná – aspoň tak to teď cítí."
          },
          {
            text: "Zavřít aplikaci",
            fans: 0, trace: 0,
            out: "Aplikaci zavře a telefon položí obrazovkou dolů. Poslední den bez kontroly čísel."
          },
          {
            text: "Story s oblohou",
            fans: 2, trace: 1,
            out: "Obloha a žádné slova. Poslední story týdne. Nikdo ji nekomentuje – a je to v pořádku."
          }
        ]
      }
    ],

    end:
      "Den 7 je pryč. Sparky má za sebou celý týden a všechno, co si o sobě myslel, stojí na jedné otázce. " +
      "Večer v pokoji na něj čeká poslední scéna."
  },

  /* ================= V3 – velká stopa, malá čísla ================= */
  v3: {
    title: "Co z toho zbyde",
    intro:
      "Poslední den. Sparky je Partner a jeho čísla jsou pořád malá. Celý týden postoval hodně " +
      "a skoro nikdo ho nesledoval. Dnes se rozloučí, dá poslední post venku a poprvé si položí otázku, " +
      "jestli šlo o čísla, nebo o to, že vůbec byl.",

    decisions: [
      /* ---- R1 – poslední ráno (7:15) ---- */
      {
        time: "7:15",
        scene:
          "Ranní světlo v pokoji. Poslední ráno týdne. Sparky přemýšlí, jestli ho otevřít postem, " +
          "anebo nechat v tichu.",
        prompt: "Jak otevře poslední den?",
        options: [
          {
            text: "Postnout „Den 7. Poslední den.“",
            fans: 4, trace: 1,
            out: "Post má pár lajků a jeden komentář. Sparky si ho přečte a jde do školy – dnes tohle stačí."
          },
          {
            text: "Postnout „Sedm dní. Tohle byl můj týden.“",
            fans: 6, trace: 1,
            out: "Text bez fotky, jen slova. Přijde mu, že tohle napsal poprvé pravdivě za celý týden."
          },
          {
            text: "Nechat ráno v tichu",
            fans: 0, trace: 0,
            out: "Žádný post. Poslední ráno Sparky prožil jen u okna a s telefonem v dlani."
          }
        ]
      },

      /* ---- R2 – rozloučení, collab se konal (10:30) ---- */
      {
        if: "collabAccepted",
        time: "10:30",
        scene:
          "Přestávka. Ben na schodišti, maminka z kuchyně a prázdný profil @mika.v, se kterým měli collab. " +
          "Poslední dopoledne týdne.",
        prompt: "S kým se rozloučí?",
        options: [
          {
            text: "S Benem",
            fans: 0, trace: 0,
            out: "Ben: „Nejlepší je, že zůstáváš.“ Řekne to jednoduše, bez počítání. Sparky si tu větu odnese s sebou."
          },
          {
            text: "Mamince ukázat timeline",
            fans: 0, trace: 0,
            out: "Maminka si ho proscrolluje a řekne: „Mám z tebe radost.“ To je jediné číslo, které Sparky něco váží."
          },
          {
            text: "DM @mika.v – rozloučení po collabu",
            fans: 0, trace: 0,
            out: "Napíše profilu, se kterým ten týden dělal collab: „Díky za ten společný den.“ Uloží to do konceptů a nepošle."
          }
        ]
      },

      /* ---- R2 – rozloučení, collab se nekonal (10:30) ---- */
      {
        unless: "collabAccepted",
        time: "10:30",
        scene:
          "Přestávka. Ben na schodišti, maminka z kuchyně a prázdný profil @mika.v, který v půlce týdne zmizel. " +
          "Poslední dopoledne týdne.",
        prompt: "S kým se rozloučí?",
        options: [
          {
            text: "S Benem",
            fans: 0, trace: 0,
            out: "Ben: „Nejlepší je, že zůstáváš.“ Řekne to bez počítání. Sparky si tu větu odnese s sebou."
          },
          {
            text: "Mamince ukázat timeline",
            fans: 0, trace: 0,
            out: "Maminka si ho proscrolluje a řekne: „Mám z tebe radost.“ To je jediné číslo, které Sparky něco váží."
          },
          {
            text: "DM @mika.v – rozloučení do konceptů",
            fans: 0, trace: 0,
            out: "Napíše profilu, se kterým ten týden žádný collab nedostal: „Byl jsem rád, že jsi mě sledoval.“ Uloží to a nepošle."
          }
        ]
      },

      /* ---- R3 – poslední post (15:00) ---- */
      {
        time: "15:00",
        scene:
          "Odpoledne. Poslední post týdne. V telefonu má material ze sedmi dní a ví, že kdyby ho dal ven, " +
          "bude v něm skoro všechno.",
        prompt: "Co zveřejní jako poslední post?",
        options: [
          {
            text: "Reel ze sedmi dní",
            fans: 10, trace: 10,
            out: "V tom je všechno: dům, škola, ulice, Ben, Talent Week. Zhlédnutí jsou malá čísla, ale video je celý týden na jednom místě."
          },
          {
            text: "Tichý post",
            fans: 5, trace: 1,
            out: "Jen obloha a jeden řádek. Sparky ví, že tohle je nejméně, co mohl ukázat – a nejvíc, co chtěl."
          },
          {
            text: "Žádný post",
            fans: 0, trace: 0,
            out: "Poslední den bez posledního postu. Sparky telefon odloží a necítí se vinit."
          }
        ]
      },

      /* ---- R4 – úspěch (17:00) ---- */
      {
        time: "17:00",
        scene:
          "Podvečer. Sparky si počítá svá čísla a hledá odpověď na otázku, jestli vůbec něco zvládl. " +
          "Sedm dní, malá čísla.",
        prompt: "Co si o tom tygodnu řekne?",
        options: [
          {
            text: "„Ne, nedodělal jsem to.“",
            fans: 0, trace: 0,
            out: "Sparky si přizná, že čísla nedohnal. Je z toho bolavé – a upřímné."
          },
          {
            text: "„Jo, byl jsem.“",
            fans: 0, trace: 0,
            out: "Sparky si řekne, že byl. Že se ukázal, že to zkusil a že to nevzdal. To je dnes všechno."
          },
          {
            text: "Post „Úspěch není číslo. Ale číslo je úspěch taky.“",
            fans: 3, trace: 1,
            out: "Post jde ven a dostane tři srdíčka. Jedno z nich napíše: „Přesně tohle jsem potřeboval slyšet.“"
          }
        ]
      },

      /* ---- R5 – večer (20:30) ---- */
      {
        time: "20:30",
        scene:
          "Večer. Poslední hodina týdne. Sparky sedí v pokoji a rozhoduje, jak ten den ukončit.",
        prompt: "Jak uzavře poslední den?",
        options: [
          {
            text: "Postnout „Dobrou noc“",
            fans: 2, trace: 1,
            out: "Krátké slova na konec týdne. Sparky je pošle a telefon odloží."
          },
          {
            text: "Ticho",
            fans: 0, trace: 0,
            out: "Sparky telefon položí obrazovkou dolů a nic už nedělá. Poslední večer týdne bez jediné obrazovky."
          },
          {
            text: "Scrollovat od konce na začátek",
            fans: 0, trace: 0,
            out: "Sparky scrolluje svůj profil od posledního postu směrem k tomu prvnímu. Dojde na úplný začátek týdne a zastaví se."
          }
        ]
      }
    ],

    end:
      "Den 7 je pryč. Sparky má za sebou sedm dní, malá čísla a hodně toho, co o sobě ukázal. " +
      "Večer v pokoji na něj čeká poslední scéna."
  },

  /* ================= V4 – ticho a minimum ================= */
  v4: {
    title: "Co z toho zbyde",
    intro:
      "Poslední den. Sparky celý týden zveřejňoval minimum a zůstal tichý. Dnes se rozloučí s Benem, " +
      "s maminkou a rozhodne, jestli napíše poslední post. Otázka dne zní jinak než jindy: " +
      "šlo o to, co ukázal, nebo o to, kdo byl.",

    decisions: [
      /* ---- R1 – poslední ráno (7:15) ---- */
      {
        time: "7:15",
        scene:
          "Ranní světlo v pokoji. Poslední ráno týdne. Sparky má v ruce telefon a dva krátké nápady. " +
          "Žádný z nich není velký.",
        prompt: "Jak otevře poslední den?",
        options: [
          {
            text: "Postnout „Den 7.“",
            fans: 3, trace: 1,
            out: "Tři slova a tečka. Sparky ví, že to nikomu jinému nic neřekne – a jemu nejspíš ano."
          },
          {
            text: "Postnout „Sedm dní. Tohle bylo ticho.“",
            fans: 5, trace: 1,
            out: "Pod postem přibude komentář „ticho bylo nejlepší“. Sparky si ho přečte třikrát a usměje se."
          },
          {
            text: "Žádné ráno",
            fans: 0, trace: 0,
            out: "Sparky telefon odloží a jde pryč. Poslední ráno týdne prožil bez jediného klepnutí."
          }
        ]
      },

      /* ---- R2 – rozloučení, post v den 6 proběhl (10:30) ---- */
      {
        if: "mikaStory",
        time: "10:30",
        scene:
          "Přestávka. Ben na schodišti, maminka z kuchyně. Včerejší post o někom, kdo se díval, " +
          "uzavřel linii za @mika.v sám za sebe.",
        prompt: "S kým se rozloučí?",
        options: [
          {
            text: "S Benem",
            fans: 0, trace: 0,
            out: "Ben: „Já zůstávám.“ Řekne to prostě a Sparky ví, že to myslí vážně. Nic víc k tomu nepotřebuje."
          },
          {
            text: "Mamince ukázat timeline",
            fans: 0, trace: 0,
            out: "Maminka si ho proscrolluje a řekne: „Mám z tebe radost.“ To je jediné číslo, které Sparky něco váží."
          },
          {
            text: "Uvědomit si, že „Bylo to ono.“",
            fans: 0, trace: 0,
            out: "Sparky si uvědomí, že včerejší post byl vlastně rozloučením. Nic už nemusí psát – ani do konceptů."
          }
        ]
      },

      /* ---- R2 – rozloučení, DM do konceptů (10:30) ---- */
      {
        unless: "mikaStory",
        time: "10:30",
        scene:
          "Přestávka. Ben na schodišti, maminka z kuchyně a prázdný profil @mika.v, který zmizel v půlce týdne.",
        prompt: "S kým se rozloučí?",
        options: [
          {
            text: "S Benem",
            fans: 0, trace: 0,
            out: "Ben: „Já zůstávám.“ Řekne to prostě a Sparky ví, že to myslí vážně."
          },
          {
            text: "Mamince ukázat timeline",
            fans: 0, trace: 0,
            out: "Maminka si ho proscrolluje a řekne: „Mám z tebe radost.“ To je jediné číslo, které Sparky něco váží."
          },
          {
            text: "DM @mika.v do konceptů",
            fans: 0, trace: 0,
            out: "Sparky napíše: „Díky, že jsi mě sledoval, když mě nikdo nesledoval.“ Uloží to do konceptů a nepošle."
          }
        ]
      },

      /* ---- R3 – poslední post (15:00) ---- */
      {
        time: "15:00",
        scene:
          "Odpoledne. Poslední post týdne. Sparky má klidné video ze sedmi dní i tichý nápad a přemýšlí, " +
          "jestli vůbec něco měnit na konci týdne.",
        prompt: "Co zveřejní jako poslední post?",
        options: [
          {
            text: "Reel ze sedmi dní",
            fans: 8, trace: 8,
            out: "Klidný týden v jednom videu: obloha, jídlo, lavička v parku, Ben. Devadesát zhlédnutí – a Sparky je spokojený."
          },
          {
            text: "Tichý post",
            fans: 4, trace: 1,
            out: "Jeden snímek, jeden řádek. Sparky ví, že to je přesně on – i když to nikdo jiný nepotvrdí."
          },
          {
            text: "Žádný post",
            fans: 0, trace: 0,
            out: "Poslední den bez posledního postu. Pro Sparkyho to není ztráta. Spíš vydechnutí."
          }
        ]
      },

      /* ---- R4 – úspěch (17:00) ---- */
      {
        time: "17:00",
        scene:
          "Podvečer. Sparky sedí na posteli a přemýšlí, jestli celý týden byl něco platného. " +
          "Čísla jsou malá. Deník v sešitu taky.",
        prompt: "Co si o tom týdnu řekne?",
        options: [
          {
            text: "„Ne, nedodělal jsem to.“",
            fans: 0, trace: 0,
            out: "Sparky si přizná, že nic velkého nesplnil. A že mu z toho není tak zle, jak čekal."
          },
          {
            text: "„Jo, byl jsem.“",
            fans: 0, trace: 0,
            out: "Sparky si řekne, že byl. Že se ukázal a že to nevzdal. To je dnes pro něj všechno."
          },
          {
            text: "Post „Úspěch není číslo. Ale číslo je úspěch taky.“",
            fans: 3, trace: 1,
            out: "Post jde ven a dostane tři srdíčka. Pod jedním je napsané: „Přesně tohle jsem potřeboval slyšet.“"
          }
        ]
      },

      /* ---- R5 – večer (20:30) ---- */
      {
        time: "20:30",
        scene:
          "Večer. Poslední hodina týdne. Sparky sedí v pokoji a rozhoduje, jak ten den ukončit.",
        prompt: "Jak uzavře poslední den?",
        options: [
          {
            text: "Postnout „Dobrou noc“",
            fans: 2, trace: 1,
            out: "Krátke slova na konec týdne. Sparky je pošle a telefon odloží."
          },
          {
            text: "Ticho",
            fans: 0, trace: 0,
            out: "Sparky telefon položí obrazovkou dolů a nic už nedělá. Poslední večer týdne v tichu."
          },
          {
            text: "Scrollovat timeline od konce na začátek",
            fans: 0, trace: 0,
            out: "Sparky scrolluje od posledního postu směrem k prvnímu rannímu. Dojde na úplný začátek a nezastaví se hned."
          }
        ]
      }
    ],

    end:
      "Den 7 je pryč. Sparky má za sebou týden, který ukázal jen málo – a přesto v něm byl. " +
      "Večer v pokoji na něj čeká poslední scéna."
  }
};