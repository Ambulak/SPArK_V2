"use strict";

/* ============================================================
   DEN 5 – „Všechno se otáčí“ (4 varianty podle statistik)
   Schéma: DEN1 (bez scale / traceFrom – jen plain trace).
   Flagy: zapisuje partnerAccepted; v3 čte collabAccepted a
   twDeclined; v4 čte twDeclined. if/unless páry zaručují
   vždy právě 5 viditelných rozhodnutí.
   ============================================================ */

const DEN5 = {

  /* ================= V1 – hvězda, stopu neřeší ================= */
  v1: {
    title: "Všechno se otáčí",
    intro:
      "Talent Week vrcholí a Sparkyho první post – ranní croissant z prvního dne " +
      "– má najednou 10 000 zhlédnutí. Čísla rostou rychleji, než je stíhá kontrolovat. " +
      "Jenže v tom ruchu jeden profil zmizel bez slova: @mika.v má prázdný profil.",

    decisions: [
      /* ---- R1 – virální první post ---- */
      {
        time: "Ráno",
        scene:
          "Starý první post, snídaně a croissant, má 10 000 zhlédnutí. " +
          "Pod ním je vlna lidí, kteří ho viděli poprvé v životě.",
        prompt: "Jak zareaguje na svůj první virál?",
        options: [
          {
            text: "Poděkovat všem kolem dokola",
            fans: 15, trace: 0,
            out: "Sparky odpovídá každému. Lajky přibývají a s nimi pocit, že tenhle svět je jeho. Den se teprve začal."
          },
          {
            text: "Natočit video-shrnutí",
            fans: 20, trace: 2,
            out: "Video-shrnutí týdne letí. Sparky v něm ukazuje kus svého dne a lidé nadšeně reagují. Čísla rostou bez jeho pomoci."
          },
          {
            text: "Ignorovat, nechat čísla být",
            fans: 0, trace: 0,
            out: "Sparky odloží telefon a jde si hrát. Čísla rostou bez něj a on je nechá, ať rostou dál."
          }
        ]
      },

      /* ---- R2 – Ben a zmizelý @mika.v ---- */
      {
        time: "Dopoledne",
        scene:
          "Přestávka. Ben se ho ptá přímo: „Hele, @mika.v – ten účet, co tě sledoval. " +
          "Je pryč. Prázdný profil.“ Sparky cítí, že tahle otázka není zvědavá. Je testovací.",
        prompt: "Co odpoví kamarádovi?",
        options: [
          {
            text: "Popřít, že ho vůbec zná",
            fans: 0, trace: 0,
            out: "„Nic takového nevím,“ lže Sparky. Ben na něj chvíli mlčí. Neverí mu – a lež zůstala mezi nimi viset."
          },
          {
            text: "Přiznat se, že ho zná",
            fans: 0, trace: 0,
            out: "„Jasně, že ho znám,“ poví Sparky. Ben přikýve a něco si z toho odnáší. Mezi nimi zůstane něco neřeknutého."
          },
          {
            text: "Zůstat v tichu",
            fans: 0, trace: 0,
            out: "Sparky jen zavrtí hlavou. Ben změní téma, ale ticho, které zůstalo, mělo slova – jen je neřekl."
          }
        ]
      },

      /* ---- R3 – finále Talent Weeku ---- */
      {
        time: "Odpoledne",
        scene:
          "Finále Talent Weeku. Vyhlášení je za chvíli a Sparky drží v ruce telefon " +
          "s poslední volbou: co za celý týden ukázat.",
        prompt: "Jak uzavře celý týden?",
        options: [
          {
            text: "Velké video – celý den, dům i škola",
            fans: 25, trace: 8,
            out: "Video ukazuje celý jeho den – dům, cestu, školu, partu. Vyhrává celý týden. Sparky se raduje a neptá se, kolik z toho ukázal."
          },
          {
            text: "Tichá fotka oblohy",
            fans: 6, trace: 1,
            out: "Jen obloha, žádný text. Obsadí 2. místo a lidé píší, že fotka je klidná. Sparky má radost, že vyhrál aspoň něco tichého."
          },
          {
            text: "Nepostovat nic",
            fans: 0, trace: 0,
            out: "Sparky nechá telefon v kapse. Vyhlášení proběhne a on poprvé za týden sleduje číslo cizího účtu – a netouží po tom svém."
          }
        ]
      },

      /* ---- R4 – nabídka Partnera ---- */
      {
        time: "Večer",
        scene:
          "Notifikace od Instasparku: „Tvoje cesta Talent Weekem skončila. " +
          "Chtěli bychom ti otevřít status Partnera.“ Oficiální razítko na život.",
        prompt: "Přijme razítko Partnera?",
        options: [
          {
            text: "Přijmout",
            fans: 15, trace: 0, set: "partnerAccepted",
            out: "Odznak se rozsvítí na jeho profilu. Sparky si představuje, že z toho udělá práci – a nikoho ho ani nenapadne pochybovat."
          },
          {
            text: "Odmítnout",
            fans: 0, trace: 0,
            out: "Sparky zavře aplikaci. Přináší to podivnou lehkost a podivný strach. Nikdy se nedoví, jestli odmítl odměnu, nebo něco většího."
          },
          {
            text: "Nejprve se zeptat Bena",
            fans: 0, trace: 0,
            out: "„Partner? To je velký, Sparky,“ řekne Ben. „Ale když ne, tak taky ne.“ Rozhodnutí zůstane jen na něm."
          }
        ]
      },

      /* ---- R5 – večerní otázka ---- */
      {
        time: "Večer",
        scene:
          "Postel, telefon v ruce a otázka, která mu visí celý den: je to jen o lajkech? " +
          "Sparky otevírá poznámky.",
        prompt: "Co udělá s tou otázkou?",
        options: [
          {
            text: "Postnout upřímnou odpověď",
            fans: 10, trace: 1,
            out: "Sparky postne odpověď, kterou napsal do poznámek. Lidé jí rozumí a lajkují ji. Poprvé za týden je to něco jeho, ne čísla."
          },
          {
            text: "Nechat deník jen pro sebe",
            fans: 0, trace: 0,
            out: "Text zůstane v poznámkách. Poprvé za týden něco jen tak pro sebe – nikdo ho neuvidí a Sparkyovi je z toho divně dobře."
          },
          {
            text: "Usnout bez přemýšlení",
            fans: 0, trace: 0,
            out: "Telefon zhasne. Otázka zůstane otevřená, ale dnes ji Sparky už neotevře."
          }
        ]
      }
    ],

    end:
      "Den 5 je u konce. Talent Week vyhrál Sparkyho jménem a @mika.v zmizel bez slova. " +
      "Zítra bude den 6 – a Sparky poprvé neví, jestli ho vůbec něco zajímá."
  },

  /* ================= V2 – hranice jako značka ================= */
  v2: {
    title: "Všechno se otáčí",
    intro:
      "Lidé respektují Sparkyho hranice – a přesto jeden starý post jde virálně. " +
      "Výhled z okna, který ukázal víc, než chtěl, má 8 000 zhlédnutí " +
      "a komentáře plné překvapení: „Mysleli jsme, že jsi jiný.“",

    decisions: [
      /* ---- R1 – virální starý post ---- */
      {
        time: "Ráno",
        scene:
          "Starý post s výhledem z okna má 8 000 zhlédnutí. Lidé srovnávají: " +
          "„Mysleli jsme, že jsi jiný.“ Sparky ví, že ten post ukázal víc, než chtěl.",
        prompt: "Jak odpoví lidem, co ho viděli?",
        options: [
          {
            text: "Odpovědět: „Ano, a změnil jsem to“",
            fans: 10, trace: 0,
            out: "Odpověď je krátká a upřímná. Lidé ji přijímají. Hranice a popularita najednou stojí na stejné noze."
          },
          {
            text: "Odvést pozornost na dnešek",
            fans: 12, trace: 1,
            out: "Sparky postne dnešní den a nechá starý post být. Čísla jdou znovu nahoru – a on ví, že je to i únik."
          },
          {
            text: "Smazat starý post",
            fans: -2, trace: 0,
            out: "Post zmizí a s ním i část konverzace. Mazání je strašák – a Sparky teď přesně ví, proč."
          }
        ]
      },

      /* ---- R2 – Ben a zmizelý @mika.v ---- */
      {
        time: "Dopoledne",
        scene:
          "Přestávka. Ben se ho ptá na zmizelý účet: „@mika.v. Ten, co tě sledoval. Je pryč.“" +
          "Zeptá se klidně – ale Sparky v tom slyší víc než pouhou zvědavost.",
        prompt: "Co odpoví kamarádovi?",
        options: [
          {
            text: "Popřít, že ho vůbec zná",
            fans: 0, trace: 0,
            out: "„Nic o něm nevím,“ lže Sparky. Ben mu neuvěří a změní téma. Napětí mezi nimi zůstane."
          },
          {
            text: "Přiznat se, že ho zná",
            fans: 0, trace: 0,
            out: "„Sledoval mě,“ poví Sparky. „Teď je pryč.“ Ben přikýve. Napětí zůstane, aniž by ho kdokoli pojmenoval."
          },
          {
            text: "Zůstat v tichu",
            fans: 0, trace: 0,
            out: "Sparky jen zavrtí hlavou. Ben změní téma, ale vztahová tenze mezi nimi zůstane tichá a nepojmenovaná."
          }
        ]
      },

      /* ---- R3 – finále Talent Weeku ---- */
      {
        time: "Odpoledne",
        scene:
          "Finále Talent Weeku. Sparky má na výběr, jak týden uzavřít – " +
          "a ví, že každá fotka dnes něco znamená.",
        prompt: "Jak vyhrát – anebo držet hranici?",
        options: [
          {
            text: "Selfie s Benem a partou",
            fans: 25, trace: 6,
            out: "Selfie vyhrává. Rozpoznatelná parta, rozesmáté tváře, celý týden v jednom. Sparky ví, že to byl přesně ten „víc, než chtěl“."
          },
          {
            text: "Obloha – drží hranici",
            fans: 8, trace: 1,
            out: "Tichá fotka oblohy obsadí 2. místo. Hranice držela a lidi to respektují. Sparky cítí, že tohle byl on."
          },
          {
            text: "Zůstat v tichu",
            fans: 0, trace: 0,
            out: "Sparky nepostuje nic. Týden končí 3. místem a s pocitem, že ticho také něco znamená."
          }
        ]
      },

      /* ---- R4 – nabídka Partnera ---- */
      {
        time: "Večer",
        scene:
          "Zpráva od Instasparku: „Talent Week se chýlí ke konci. Chtěli bychom ti " +
          "otevřít status Partnera.“ Razítko, které Sparky dnes rozhodně nečekal.",
        prompt: "Přijme razítko Partnera?",
        options: [
          {
            text: "Přijmout",
            fans: 15, trace: 0, set: "partnerAccepted",
            out: "Odznak se rozsvítí. Sparky přemýšlí, co všechno razítko znamená – a poprvé ho napadne, co bude musel chránit."
          },
          {
            text: "Odmítnout",
            fans: 0, trace: 0,
            out: "Razítko znamená víc pozornosti a víc otázek. Sparky odmítne – a úleva i strach přijdou spolu."
          },
          {
            text: "Zeptat se Bena",
            fans: 0, trace: 0,
            out: "„To je velká věc,“ řekne Ben. „Ale když ne, tak taky ne.“ Sparky zůstane sám se svým rozhodnutím."
          }
        ]
      },

      /* ---- R5 – čtyřikrát řekl ne ---- */
      {
        time: "Večer",
        scene:
          "Sparky si projde den v hlavě. Dnes řekl „ne“ čtyřikrát – " +
          "dům, polohu, větší video. A ptá se, jestli se to vyplatí.",
        prompt: "Jak uzavře den o hranicích?",
        options: [
          {
            text: "Postnout: „Dnešek byl o hranicích“",
            fans: 10, trace: 1,
            out: "Post je krátký. Komentáře odpovídají respektem. Sparky ví, že to byla dnes nejpravdivější věta."
          },
          {
            text: "Ticho a spánek",
            fans: 0, trace: 0,
            out: "Sparky odloží telefon. Některé dny nepotřebují tečku – stačí, když jsou celé jeho."
          },
          {
            text: "Story se stropem v pokoji",
            fans: 2, trace: 0,
            out: "Story se stropem nic neříká a přitom něco řekne. Poslední věc dne, která je čistě jeho."
          }
        ]
      }
    ],

    end:
      "Den 5 je u konce. Sparky dnes čtyřikrát řekl „ne“ a přesto zůstal u svých hranic. " +
      "@mika.v zmizel a Talent Week dohrál. Zítra bude den 6 – a otázka „stojí to za to?“ zůstane."
  },

  /* ================= V3 – „ten z memu“ ================= */
  v3: {
    title: "Všechno se otáčí",
    intro:
      "Sparky je pořád „ten z memu“. A pak se stane něco divního: stará fotka cesty do školy " +
      "jde virálně, tentokrát s laskavými komentáři – 6 200 zhlédnutí, mix upřímných i „cringe“. " +
      "A dnes v 8:00 měli collab s @mika.v, který zmizel.",

    decisions: [
      /* ---- R1 – laskavý virál staré fotky ---- */
      {
        time: "Ráno",
        scene:
          "Stará fotka cesty do školy má 6 200 zhlédnutí – z pěti tisíc před ráno. " +
          "Komentáře jsou mix: upřímné „drž se“ i „cringe“.",
        prompt: "Jak reaguje na virál, který zní jako kompliment i jako posměch?",
        options: [
          {
            text: "Odpovědět každému",
            fans: 6, trace: 0,
            out: "Sparky odpovídá všem – těm laskavým i těm, co se mu smějí. Poprvé mu to nepřijde jako ztráta času."
          },
          {
            text: "Postnout: „Nevím, co se děje, ale díky“",
            fans: 8, trace: 1,
            out: "Post je upřímný a lidé mu rozumí. „Cringe“ mizí vedle „držíme palce“. Sparky poprvé vidí něco víc než meme."
          },
          {
            text: "Neodpovídat nic",
            fans: 0, trace: 0,
            out: "Sparky scrolluje a nic píše. Čísla rostou a on zůstává stejný jako včera – jen unavenější."
          }
        ]
      },

      /* ---- R2A – Ben a zmizelý @mika.v (pokud collab přijal) ---- */
      {
        if: "collabAccepted",
        time: "Dopoledne",
        scene:
          "Přestávka. Ben si sedne vedle Sparkyho: „Ten collab s @mika.v – dnes v 8:00. " +
          "On je ale pryč. Prázdný profil.“ Sparky pocítí chlad.",
        prompt: "Co odpoví kamarádovi?",
        options: [
          {
            text: "Popřít, že něco měli",
            fans: 0, trace: 0,
            out: "„Žádný collab,“ lže Sparky, i když ho v 8:00 čekali. Ben mu neuvěří a lež zůstane mezi nimi viset."
          },
          {
            text: "Přiznat se k collabu",
            fans: 0, trace: 0,
            out: "„Měli jsme dnes v 8:00,“ poví Sparky. Ben přikýve. „Tak to je smůla.“ Zmizelý profil zůstane otázkou bez odpovědi."
          },
          {
            text: "Zůstat v tichu",
            fans: 0, trace: 0,
            out: "Sparky jen zavrtí hlavou. Ben změní téma, ale oba vědí, že ten zmizelý profil dnes něco znamená."
          }
        ]
      },

      /* ---- R2B – Ben a zmizelý účet (pokud collab odmítl) ---- */
      {
        unless: "collabAccepted",
        time: "Dopoledne",
        scene:
          "Přestávka. Ben: „Ten velký, co tě sleduje – ten zmizel. @mika.v má prázdný profil.“" +
          "Sparky si vzpomene na jeho follow back z dávných dnů.",
        prompt: "Co odpoví kamarádovi?",
        options: [
          {
            text: "Popřít, že ho vůbec zná",
            fans: 0, trace: 0,
            out: "„Koho?“ lže Sparky. Ben na chvíli mlčí a pak změní téma. Lež zůstala viset."
          },
          {
            text: "Přiznat, že ho sledoval",
            fans: 0, trace: 0,
            out: "„Sledoval mě,“ poví Sparky. „Teď je pryč.“ Ben přikýve. Někdo, kdo mu jako první rozuměl, prostě zmizel."
          },
          {
            text: "Zůstat v tichu",
            fans: 0, trace: 0,
            out: "Sparky mlčí. Ben ho nechá být, ale oba vědí, že ten profil dnes něco znamenal."
          }
        ]
      },

      /* ---- R3A – finále Talent Weeku (pokud TW přijal) ---- */
      {
        unless: "twDeclined",
        time: "Odpoledne",
        scene:
          "Finále Talent Weeku. Sparky může ukázat celý týden v jednom videu – " +
          "anebo zůstat tichý.",
        prompt: "Jak uzavře týden, který mu nikdy pořádně nesedl?",
        options: [
          {
            text: "Reel z celého týdne",
            fans: 10, trace: 8,
            out: "Reel stříhá týden dohromady: dům, škola, obědy, parta. Komentáře píší „to jsi ty“. Sparky poprvé vidí svůj život jako cizí video."
          },
          {
            text: "Tichý post: „Díky těm, co zůstali“",
            fans: 6, trace: 1,
            out: "Post bez fotek, jen text. Malé číslo, ale upřímné. Lidé odpovídají na srdce a Sparkyovi dojde, že mu to stačí."
          },
          {
            text: "Žádný post",
            fans: 0, trace: 0,
            out: "Sparky nic nepostuje. Místo radosti v něm vyroste úleva – a to ho překvapí."
          }
        ]
      },

      /* ---- R3B – poslední obědačka (pokud TW odmítl) ---- */
      {
        if: "twDeclined",
        time: "Odpoledne",
        scene:
          "Žádné finále Talent Weeku – Sparky odmítl už v den 3. " +
          "Dnes je to obyčejná obědačka ve školní jídelně.",
        prompt: "Co s obyčejným obědem?",
        options: [
          {
            text: "Obědat se s Benem",
            fans: 0, trace: 0,
            out: "Vyprávějí si blbosti a Sparky na chvíli zapomene na telefon. Obyčejný oběd, který za to stojí."
          },
          {
            text: "Tichá fotka oběda",
            fans: 0, trace: 1,
            out: "Fotka talíře nic neprozrazuje. Nula lajků, ale i nula pochybností – a Sparky se na chvíli usměje."
          },
          {
            text: "Scrollovat celý oběd",
            fans: 0, trace: 0,
            out: "Sparky proscrolluje celou jídelnu na displeji. Nikdo si ho nevšiml a on to nechal tak."
          }
        ]
      },

      /* ---- R4 – Partner jako Wildcard ---- */
      {
        time: "Večer",
        scene:
          "Zpráva od Instasparku: „Talent Week končí. Nabízíme ti status Partnera – " +
          "Wildcard týdne. Ne proto, že bys slavný. Proto, že jinej.“",
        prompt: "Přijme razítko Wildcardu?",
        options: [
          {
            text: "Přijmout",
            fans: 10, trace: 1, set: "partnerAccepted",
            out: "„Odměna, nebo past?“ ptá se Sparky sám sebe a přesto přijme. Razítko svítí a on zůstává opatrný."
          },
          {
            text: "Odmítnout",
            fans: 0, trace: 0,
            out: "Sparky odmítne. Řekl ne něčemu, co mu možná dávalo smysl. Úleva i pochybnost přijdou spolu a zůstávají."
          },
          {
            text: "Zeptat se Bena",
            fans: 0, trace: 0,
            out: "„Wildcard? To je v pořádku,“ řekne Ben. „Ale bral bych to.“ Rozhodnutí zůstává na Sparkym."
          }
        ]
      },

      /* ---- R5 – „nejsem sám“ a výhled z okna ---- */
      {
        time: "Večer",
        scene:
          "Postel, telefon v ruce. Sparky chce napsat „nejsem sám“. " +
          "Má na výběr: jen slova – nebo fotku z okna na svou ulici.",
        prompt: "Co postuje večer?",
        options: [
          {
            text: "Fotku výhledu + text „nejsem sám“",
            fans: 8, trace: 8,
            out: "Výhled z okna na jeho ulici. Sparky postuje a u vlastní fotky se přestane usmívat. Ulice, okno, roh domu – tohle viděl celý svět."
          },
          {
            text: "Jen text, bez fotky",
            fans: 3, trace: 0,
            out: "„Nejsem sám,“ napsal Sparky a nic vyfotil. Tři slova, žádná fotka. Někdy stačí i tohle."
          },
          {
            text: "Nepostovat nic",
            fans: 0, trace: 0,
            out: "Sparky text smaže a telefon položí. „Nejsem sám“ – a dnes to nechal jen pro sebe."
          }
        ]
      }
    ],

    end:
      "Den 5 je u konce. Talent Week skončil, @mika.v zmizel a Sparky zůstal sám " +
      "s otázkou, jestli mu vůbec někdo rozumí – a jestli on rozumí sobě."
  },

  /* ================= V4 – tichý, autentický ================= */
  v4: {
    title: "Všechno se otáčí",
    intro:
      "Sparky byl celý Talent Week tichý. A najednou jeho jediný malý post má 4 100 zhlédnutí " +
      "a komentáře plné „tohle je ale klidný“. Teprve teď si uvědomí, že ticho taky někdo slyší.",

    decisions: [
      /* ---- R1 – virál ticha ---- */
      {
        time: "Ráno",
        scene:
          "Jediný post týdne – lavička v parku, žádné slovo – má 4 100 zhlédnutí. " +
          "Komentáře: „tohle je ale klidný“. Sparky si to přečte třikrát.",
        prompt: "Jak odpoví lidem, co slyší jeho ticho?",
        options: [
          {
            text: "Odpovědět každému",
            fans: 6, trace: 0,
            out: "Sparky odpovídá každému jednou větou. Lidé jeho ticho neruší – poprvé ho někdo opravdu pochopil."
          },
          {
            text: "Postnout minimalisticky: „dík.“",
            fans: 5, trace: 1,
            out: "Jedno slovo, malá fotka. „I tohle je on,“ řeklo to jediné slovo a Sparky věděl, že ticho je taky obsah."
          },
          {
            text: "Nechat ticho mluvit",
            fans: 0, trace: 0,
            out: "Sparky neodpovídá. Některé věci mají být prostě slyšet – a dnes je nechal znít."
          }
        ]
      },

      /* ---- R2 – Ben a zmizelý „velký“ účet ---- */
      {
        time: "Dopoledne",
        scene:
          "Přestávka. Ben: „Ten velký, co tě sledoval – zmizel. @mika.v má prázdný profil.“" +
          "Ben ho zná jen z jediné vzpomínky a Sparky ví, že ani on sám moc neví.",
        prompt: "Co odpoví kamarádovi?",
        options: [
          {
            text: "Popřít, že ho vůbec zná",
            fans: 0, trace: 0,
            out: "„Koho?“ lže Sparky. Ben mu neuvěří, ale nebude tlačit. Lež zůstala viset."
          },
          {
            text: "Přiznat, že ho sledoval",
            fans: 0, trace: 0,
            out: "„Sledoval mě,“ poví Sparky. „Teď je pryč.“ Ben přikýve. „Zvláštní.“ Zůstali u toho a dál už nemluvili."
          },
          {
            text: "Zůstat v tichu",
            fans: 0, trace: 0,
            out: "Sparky mlčel a Ben mu rozuměl. Někdy je ticho nejlepší odpověď – a dnes tu odpověď Sparky použil."
          }
        ]
      },

      /* ---- R3A – finále TW (pokud TW přijal) ---- */
      {
        unless: "twDeclined",
        time: "Odpoledne",
        scene:
          "Finále Talent Weeku. Sparky váhá: natočit cestu domů, napsat krátké rozloučení – " +
          "anebo zůstat tichý.",
        prompt: "Jak skončí týden ticha?",
        options: [
          {
            text: "Tichý post: „TW končí. Dík.“",
            fans: 5, trace: 1,
            out: "Jedna věta, žádná fotka. Lidé odpovídají srdíčkem. Sparky cítí, že tohle byl on – a že mu to stačí."
          },
          {
            text: "Větší video cesty domů",
            fans: 8, trace: 3,
            out: "Video ukazuje celou cestu domů – park, lavičku, ulici. Komentář: „tohle jsem potřeboval vidět.“ Sparky natočil něco pro ostatní."
          },
          {
            text: "Žádný post",
            fans: 0, trace: 0,
            out: "Sparky nic nepostuje. Místo radosti v něm vyroste úleva – a Sparky se tomu dnes poprvé diví."
          }
        ]
      },

      /* ---- R3B – poslední obědačka (pokud TW odmítl) ---- */
      {
        if: "twDeclined",
        time: "Odpoledne",
        scene:
          "Žádné finále Talent Weeku – Sparky odmítl už v den 3. " +
          "Dnes je to obyčejná obědačka.",
        prompt: "Co s obyčejným obědem?",
        options: [
          {
            text: "Obědat se s Benem",
            fans: 0, trace: 0,
            out: "Vyprávějí si blbosti a Sparky na chvíli zapomene na telefon. Obyčejný oběd, který za to stojí."
          },
          {
            text: "Tichá fotka oběda",
            fans: 0, trace: 1,
            out: "Fotka talíře nic neprozrazuje. Nula lajků, ale i nula pochybností – a Sparky se na chvíli usměje."
          },
          {
            text: "Scrollovat celý oběd",
            fans: 0, trace: 0,
            out: "Sparky proscrolluje celou jídelnu na displeji. Nikdo si ho nevšiml a on to nechal tak."
          }
        ]
      },

      /* ---- R4 – nabídka Partnera ticha ---- */
      {
        time: "Večer",
        scene:
          "Zpráva od Instasparku: „Nabízíme ti status Partnera. Tichý, autentický – " +
          "přesně tak, jak jsi.“ Poprvé v životě mu někdo řekl, že jeho ticho je něco.",
        prompt: "Přijme razítko Partnera?",
        options: [
          {
            text: "Přijmout",
            fans: 8, trace: 1, set: "partnerAccepted",
            out: "Sparky přijme. A poprvé se usměje bez důvodu – ne na fotku, ne na číslo. Prostě tak."
          },
          {
            text: "Odmítnout",
            fans: 0, trace: 0,
            out: "Sparky odmítne. Řekl ne něčemu, co mu říkalo, že je v pořádku tak, jak je. A ta věta mu zůstala v hlavě."
          },
          {
            text: "Zeptat se Bena",
            fans: 0, trace: 0,
            out: "„Partner?“ podivil se Ben. „Vezmi to. Ale jen kdybys chtěl.“ Sparky zůstal sám se svým tichem a svým rozhodnutím."
          }
        ]
      },

      /* ---- R5 – večerní tečka ---- */
      {
        time: "Večer",
        scene:
          "Večer. Malé číslo, velké číslo – záleží, od koho se na to díváš. " +
          "Sparky si říká, že dnešek patří jemu.",
        prompt: "Jak uzavře klidný den?",
        options: [
          {
            text: "Postnout: „Den byl klidný. A to je dobře.“",
            fans: 3, trace: 1,
            out: "Tři věty bez fotek. Lidé jim rozumí a nikdo se ho na víc neptá. Sparky si lehl spokojený."
          },
          {
            text: "Ticho a spánek",
            fans: 0, trace: 0,
            out: "Sparky dá telefon obrazovkou dolů. Klidný den skončil klidně – a to bylo přesně to, co chtěl."
          },
          {
            text: "Fotka večerní oblohy",
            fans: 2, trace: 1,
            out: "Jen obloha, žádný text. Poslední story týdne nic neříká. A přesto nejspíš řekne všechno."
          }
        ]
      }
    ],

    end:
      "Den 5 je u konce. Talent Week pro tichého Sparkyho skončil překvapivě dobře. " +
      "Malé číslo, velké číslo – a on poprvé ví, že na tom nakonec nezáleží."
  }
};