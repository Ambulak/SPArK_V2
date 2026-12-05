"use strict";

/* ============================================================
   DEN 1 – „První krok” (společný den pro všechny hráče)
   Schéma: vzor pro story2.js … story7.js
   ============================================================ */

const DEN1 = {
  title: "První krok",

  intro:
    "Sparky je mu třináct. Od devěti let snil, že bude jednou influencer – " +
    "a dnes to konečně dělá. Zakládá si účet na Instasparku: <b>@sparky</b>. " +
    "Prázdný profil, cero sledujících a celý Instaspark před ním. " +
    "Den 1 (7:15–19:00). Ještě netuší, že každý post je něco začít.",

  decisions: [
    /* ---- R1 – první post (7:15) ---- */
    {
      time: "7:15",
      scene:
        "Ranní světlo, snídaně a telefon v ruce. První post v životě. " +
        "Sparky přemýšlí, co světlo ukáže – a jestli to vůbec má ukázat něco pravdivého.",
      prompt: "Co vyfotí jako svůj první příspěvek?",
      options: [
        {
          text: "Fotka snídaně – croissant a čaj",
          fans: 2, trace: 1, scale: 1,
          out: "Jednoduché, bezpečné. První lajk přiběhne do pěti minut. Kdo by čekal, že croissant má tuhle sílu."
        },
        {
          text: "Outfit dne (OOTD) do zrcadla",
          fans: 4, trace: 5, scale: 5,
          out: "Uniforma, parádní outfit, sebevědomý postoj. Lajky jsou jiné než u snídaně – lidé si ho začali všímat."
        },
        {
          text: "Fotka cesty do školy",
          fans: 1, trace: 4, scale: 8,
          out: "Cesta, kterou chodí každé ráno. Na fotce je víc, než si myslel – první riziková volba dne."
        },
        {
          text: "Nenatáčet nic",
          fans: 0, trace: 0, scale: 0, set: "bezPostu",
          out: "Palce v kapse. Výmluva, která ho brala od devěti let. Profil zůstává prázdný – zatím."
        }
      ]
    },

    /* ---- R2 – načasování (jen když post existuje) ---- */
    {
      unless: "bezPostu",
      time: "8:45",
      scene:
        "Post je hotový a čeká na publikaci. Čas je přece věc – kdy ho nechat světlo uvidět?",
      prompt: "Kdy post zveřejní?",
      options: [
        {
          text: "Publikovat hned teď",
          fans: 5, traceFrom: "obsahStupnice",
          out: "Post je venku dřív, než ten den pořádně začal. Ranní scrollování má své výhody – a první, koho si lidé všimnou, může být Sparky."
        },
        {
          text: "Počkat na oběd",
          fans: 12, traceFrom: "obsahStupnice",
          out: "Post dorazí přesně v čase, kdy scrollování vrcholí – v polední pauze, kdy má mobil v ruce každý."
        },
        {
          text: "Vyčkat do večera",
          fans: 20, traceFrom: "obsahStupnice",
          out: "Večer má Instaspark nejvíc lidí. Sparky ale celý den myslel jen na to, jestli je post venku – a každou hodinu kontroloval, jak mu přibývají lajky."
        }
      ]
    },

    /* ---- R2 alternativa – den bez postu ---- */
    {
      if: "bezPostu",
      time: "8:45",
      scene:
        "Profil je prázdný a Sparky se na něj dívá jako na cizí. Den se jen tak vále, aniž by cokoli začalo.",
      prompt: "Co s dneškem bez postu?",
      options: [
        {
          text: "Dívat se, jak ostatní postují",
          fans: 0, trace: 0,
          out: "Scrolluje cizí profily a představuje si, že jednoho dne bude mezi nimi. Zatím jen díval z okna."
        },
        {
          text: "Napsat první post do poznámek",
          fans: 0, trace: 0,
          out: "Rozepsaný text, který nikdo neuvidí. Ale Sparky ví, že by to uměl."
        },
        {
          text: "Nechat den běžet",
          fans: 0, trace: 0,
          out: "Den uteče bez jediného klepnutí. Zítra bude jinak – dnes tohle už je pryč."
        }
      ]
    },

    /* ---- R3 – Ben ---- */
    {
      time: "10:00",
      scene:
        "Ve škole si ho Ben všechny hodiny připomíná. „Hele, ten Instaspark – já mám 400 sledujících. Můžu to sdílet?”" +
        "Nabídka je upřímná a Sparky tuší, že tahle pomoc znamená víc než čísla.",
      prompt: "Jak zareaguje na Benovu nabídku?",
      options: [
        {
          text: "Ano, poď mu",
          fans: 8, trace: 0,
          out: "Benův post putuje mezi jeho 400 sledujícími. Kolem poledne má Sparky první skutečné fanoušky – lidi, kteří chtějí uvidět znovu."
        },
        {
          text: "Díky, ale zvládnu to sám",
          fans: 0, trace: 0,
          out: "Ben pokýve hlavou bez uraženosti. „Jasně, tvoje tempo.” Od dneška ho má víc než dřív na srdci."
        },
        {
          text: "Prosit ho, ať lajkne post",
          fans: 2, trace: 0,
          out: "Ben lajkne. Je z toho nepříjemné ticho ve škole – Sparkyovi z toho je taky nepříjemně, ale to už je pozdě."
        }
      ]
    },

    /* ---- R4 – první komentář ---- */
    {
      time: "12:30",
      scene:
        "Pod prvním postem přijde notifikace. Komentář od cizího účtu: " +
        "„Hmm. Nový účet. A už influencer? 😏” Sparky se na něj dívá a přemýšlí, jestli odpovědět.",
      prompt: "Co s prvním komentářem?",
      options: [
        {
          text: "Chytrá odpověď s emotikonem",
          fans: 6, trace: 0,
          out: "„Zatím jen croissant 😄” Odpověď projde v dobrém a lajky u postu začnou přibývat. První interakce s cizím člověkem na internetu – a zvládnutá."
        },
        {
          text: "Lajk bez textu",
          fans: 0, trace: 0,
          out: "Jedno klepnutí a komentář zůstane bez odpovědi. Bez rizika, ale i bez osobnosti."
        },
        {
          text: "Ignorovat",
          fans: -1, trace: 0,
          out: "Sparky scrolluje dál. Někde na internetu jeden člověk zůstane sám – a Sparky si toho vůbec nevšiml."
        },
        {
          text: "Obranná odpověď",
          fans: -2, trace: 0,
          out: "„To sis myslel, že je v pohodě?” Odpověď znělo agresivně, jak ji cizí účet uchopil. A Sparky z toho měl divný pocit – celý den na to myslel."
        }
      ]
    },

    /* ---- R5 – večer ---- */
    {
      time: "19:00",
      scene:
        "Večer. Den 1 se chýlí ke konci a Sparky přemýšlí, jak ho uzavřít. " +
        "Mohl by to být tiché story, anketa – nebo něco, co ukáže celý jeho den.",
      prompt: "Jak den uzavře?",
      options: [
        {
          text: "Reel „1 den na Instasparku” – dům, škola, den",
          fans: 15, trace: 8,
          out: "Video letí: ukazuje dům, cestu, školu, den od rána do večera. Čísla rostou – ale Sparky neví, kolik z toho ukázal sám sobě."
        },
        {
          text: "Anketa ve story: „Postovat vůbec?”",
          fans: 8, trace: 1,
          out: "Hlasy se sejdou. Anketa je prostá – a přesto to něco znamená: lidé odpovídají, jako by mu skutečně drželi palce."
        },
        {
          text: "Tiché story s oblohou",
          fans: 2, trace: 1,
          out: "Žádný text, žádná rétorika. Jen obloha a den, který skončil. Některé věci patří jen tomu, kdo se na ni díval."
        },
        {
          text: "Odpojit se, nekontrolovat",
          fans: 0, trace: 0,
          out: "Telefon leží na stole obrazovkou dolů. První den bez kontroly čísel – a Sparky si poprvé řekne, že zítřek zvládne."
        }
      ]
    }
  ],

  end:
    "Den 1 je pryč. Profil má první post, první lajky a první lidi, kteří vědí, že @sparky existuje. " +
    "Zítra svět začne reagovat – a Sparky poprvé zjistí, že internet nemá vypínač."
};