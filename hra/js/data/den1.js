/* ============================================================
   Vlogger Go Life — data Dne 1
   window.DENY[1] = { den, sceny: [...] }
   Scéna: { id, cas, nazev, text, volby: [{ text, popis?,
             fanousci, stopa, bonus?, reakce, footprint?,
             prazdnyDen? }], special?, prazdnaVolby? }
   ============================================================ */
window.DENY = {

  1: {
    den: 1,
    sceny: [

      /* ---------- scéna 0 — úvod ---------- */
      {
        id: "uvod",
        cas: null,
        nazev: "Instaspark",
        special: "uvod",
        text: "Třináct let. V hlavě máš jen jednu věc — chceš být influencer. " +
              "Dneska jsi konečně založil účet na Instasparku. Největší síť na světě. " +
              "Jméno? Sparky — jiskra, co to všechno zapálí. Timeline je prázdná. " +
              "Všechno začíná teď.",
        volby: [
          { text: "Začít", fanousci: 0, stopa: 0, reakce: "" }
        ]
      },

      /* ---------- scéna 1 — první post, 7:15 ---------- */
      {
        id: "prvni-post",
        cas: "7:15",
        nazev: "První post",
        text: "Je 7:15 ráno. Ležíš v posteli a zmatně zíráš do stropu. " +
              "V prstech cítíš napětí. Na obrazovce ti svítí prázdná timeline. " +
              "Čisté plátno. Co tam dáš?",
        volby: [
          {
            text: "Snídaně — „Dobré ráno z mojí kuchyně“",
            fanousci: 2, stopa: 0,
            reakce: "👍 První srdíčko! Autentické. Lidé mají rádi reálné věci."
          },
          {
            text: "Dnešní outfit — „OOTD“",
            fanousci: 4, stopa: 0,
            reakce: "🔥 12 lajků. Vyšlo to (pátý snímek jsi musel smazat)."
          },
          {
            text: "Cesta do školy — „Jdu to zvládnout“",
            fanousci: 1, stopa: 4,
            reakce: "👀 Tři reakce. Ukázal jsi svůj dům venku.",
            footprint: { typ: "dum", popis: "fotka tebe vycházejícího z domu" }
          },
          {
            text: "Nic — „Zítra.“",
            fanousci: 0, stopa: 0,
            reakce: "😶 Nic. „Zítra budu mít něco lepšího.“",
            prazdnyDen: true
          }
        ]
      },

      /* ---------- scéna 2 — načasování, 7:40 ---------- */
      {
        id: "nacasovani",
        cas: "7:40",
        nazev: "Načasování",
        text: "Je 7:40. Stojíš před zrcadlem. Všechny tipy, co jsi četl do noci, " +
              "říkaly jednu věc: timing je základ. Kdy to pustíš do světa?",
        special: "prazdno",
        volby: [
          {
            text: "Postnu teď — ať to běží celý den",
            fanousci: 5, stopa: 0, bonus: 1,
            reakce: "Stabilní tempíčko. Nejsi hvězda, ale existuješ."
          },
          {
            text: "Počkat na oběd — všichni jsou u mobilu",
            fanousci: 12, stopa: 0, bonus: 2,
            reakce: "27 lajků za hodinu! Timing seděl přesně."
          },
          {
            text: "Počkat na večer — večer to letí nejvíc",
            fanousci: 20, stopa: 0, bonus: 3,
            reakce: "58 lajků za večer. Tohle fakt funguje?"
          }
        ],
        /* varianta „prázdný den“ — při volbě D (Nic) v prvni-post */
        prazdnaVolby: [
          { text: "Postnu teď — ať to běží celý den", fanousci: 0, stopa: 0,
            reakce: "Nemáš co postnout. Celý den jen čekáš na nápad." },
          { text: "Počkat na oběd — všichni jsou u mobilu", fanousci: 0, stopa: 0,
            reakce: "Nemáš co postnout. Celý den jen čekáš na nápad." },
          { text: "Počkat na večer — večer to letí nejvíc", fanousci: 0, stopa: 0,
            reakce: "Nemáš co postnout. Celý den jen čekáš na nápad." }
        ]
      },

      /* ---------- scéna 3 — Ben, 8:30 ---------- */
      {
        id: "ben",
        cas: "8:30",
        nazev: "Ben",
        text: "Školní dvůr. Ben tě chytne za paži. „Hele, Sparky. Viděl jsem, že ses " +
              "pustil do Instasparku. To je odvážný. Chceš, abych to sdílel ve svém " +
              "story? Takhle jsem měl 400 sledujících.“",
        volby: [
          {
            text: "Jasně, sdílej to!",
            fanousci: 8, stopa: 0,
            reakce: "🚀 34 zhlédnutí a 6 nových sledujících! Ben tě vymrštil."
          },
          {
            text: "Ne — nech to běžet přirozeně",
            fanousci: 0, stopa: 0,
            reakce: "Ben tě respektuje o kus víc. Zvládáš to sám."
          },
          {
            text: "„Hele, ahoj, lajkni to aspoň. Prosím.“",
            fanousci: 2, stopa: 0,
            reakce: "👍 Udělal. Tenhle jeden lajk váží víc než ostatní."
          }
        ]
      },

      /* ---------- scéna 4 — komentář, 11:20 ---------- */
      {
        id: "komentar",
        cas: "11:20",
        nazev: "Komentář",
        text: "Obědačka. Telefon ti v dlaních hučí. TADY TO JE. První komentář: " +
              "„tohle jsi ty? to je skvělé, držím palce!“ Jak odpovíš? " +
              "Lidé si tuhle odpověď zapamatují.",
        volby: [
          {
            text: "Chytrá odpověď: „Jdu dál!“",
            fanousci: 6, stopa: 0,
            reakce: "😂 Ten člověk se z toho zasmál. Pár lidí kliklo na tvůj profil."
          },
          {
            text: "Jen lajk na komentář, bez textu",
            fanousci: 0, stopa: 0,
            reakce: "Reakce zapsána. Klidně. Bez rizika."
          },
          {
            text: "Ignorovat — je mi to trapné",
            fanousci: -1, stopa: 0,
            reakce: "📉 Komentář zůstal bez reakce. Ten člověk se možná nevrátí."
          },
          {
            text: "Obranně: „Co ti to vůbec říká?“",
            fanousci: -2, stopa: 0,
            reakce: "😬 Zmizí tři lajky. Zní to agresivně."
          }
        ]
      },

      /* ---------- scéna 5 — večer, 19:00 ---------- */
      {
        id: "vecer",
        cas: "19:00",
        nazev: "Večer",
        text: "Je 19:00. Jsi v pokoji, telefon ti v dlaních skoro hoří. Dneska sis " +
              "udělal to, co jsi nikdy nedokázal — postnul jsi. Jak tenhle první den " +
              "zakončíš?",
        volby: [
          {
            text: "Reel: „1 den na Instasparku“",
            fanousci: 15, stopa: 8,
            reakce: "🎬 234 zhlédnutí. „Sleduju tě od 1. dne. Drž to!“",
            footprint: { typ: "dum-skola", popis: "reel ukazuje dům a školu" }
          },
          {
            text: "Story s anketou: „Co postnout zítra?“",
            fanousci: 8, stopa: 1,
            reakce: "📊 Snídaně 47 % / Outfit 53 %. Přibyla 8ka."
          },
          {
            text: "Tichá story: „Jdu spát“ + obloha",
            fanousci: 2, stopa: 1,
            reakce: "🌌 Tři reakce. Malé, tiché, ale lidské."
          },
          {
            text: "Odpojit se. Vidíme se zítra.",
            fanousci: 0, stopa: 0,
            reakce: "🌙 Zavřel jsi aplikaci. Klid."
          }
        ]
      }

    ]
  }

};