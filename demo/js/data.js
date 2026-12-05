/* ============================================================
   Vlogger Go Life — demo
   Obsah: GEORGE, ZAVER, ROUTING a DNY (scény, volby, komentáře).
   Vlastní člen 1 (viz UKOLY-TYM.md).

   STRUKTURA:
   - window.DNY = { <internalID>: denObjekt }
       denObjekt = { id, den (zobrazené číslo), nazev?, sceny: [...] }
   - window.ROUTING.poDni[denID] = (stav) => dalšíDenID | undefined
   - window.GEORGE, window.ZAVER — globální configy

   FORMÁT SCÉNNY (čte js/engine.js):
   {
     id, cas, nazev, ukol,
     text: string | (stav) => string,   // stav = { jmeno, sledujici, stopa, footprint[], volby[] }
     volby: [{
       id, text, popis,
       sledujici,                        // delta sledujících (lze záporné)
       laiky,                            // lajky u příspěvku ve Sparkgramu
       stopa,                            // přírůstek digitální stopy (demo škála 0–2)
       footprint: null | { typ, popis }, // položka digitální stopy
       vysledek,                         // 1 věta story následku
       komentar: [{ uzivatel, text }],   // krátké komentáře
       post: { emoji, caption }          // příspěvek pro Sparkgram (nepovinné)
     }]
   }
   Texty drž krátké: max 1–2 věty na repliku.
   ============================================================ */

// ---------- GEORGE: peníze se zobrazují jen v aplikaci George ----------
window.GEORGE = {
  pocatecniZustatek: 50,
  transakce: [
    { popis: "Bonus při registraci", castka: 50, den: "Den 1" }
  ],
  // engine se zeptá po každé volbě: vznikly nějaké další transakce?
  udalosti: [
    {
      // odemkne se, jakmile má hráč aspoň 10 sledujících (jednorázově)
      podminka: (stav) => stav.sledujici >= 10 && !stav._sponzor,
      transakce: [{ popis: "První sponzor: Levandule o.s.", castka: 200, den: "Den 1" }],
      oznac: "_sponzor"
    }
  ]
};

// ---------- ZÁVĚR DNÍ ----------
window.ZAVER = {
  stopaCista: "Žádné osobní detaily — čistá stopa.",
  georgeRadek: (stav) => `V George: ${stav.georgeZustatek} Kč`,
  dalsiDen: "Den 3 — brzy…"
};

// ---------- ROUTING ----------
/* Plná hra (příběh/přehled.txt): FANOUŠCI ≥ 40 × přírůstek stopy BĚHEM
   DNE ≥ 10 → 4 verze každého dne (v1–v4).
   Demo má nižší čísla a škálu stopy 0–2, takže prahy jsou přizpůsobené:
     velká stopa  = stopa >= 2 (hráč zveřejnil odhalující obsah)
     velká popularita = sledující >= 20 (max cesta dema ~26)
   Verze v1/v2 (hvězda) zatím v demu nenastanou — doplní se, až porostou čísla. */
const PRAH_STOPA_DEMO = 2;
const PRAH_FANOUSCI_DEMO = 20;

window.ROUTING = {
  prahStopa: PRAH_STOPA_DEMO,
  prahFanousci: PRAH_FANOUSCI_DEMO,
  // po dni 1: velká stopa → id 2 („Zrcadlo"), jinak → id 3 („Ticho")
  poDni: {
    1: (stav) =>
      stav.stopa >= PRAH_STOPA_DEMO ? 2 : 3
  }
};

// ============================================================
window.DNY = {

  // ----------------------------------------------------------
  // DEN 1 — „První krok" (společný úvodní den dema)
  // ----------------------------------------------------------
  1: {
    id: 1,
    den: 1,
    sceny: [
      {
        id: "prvni-post",
        cas: "9:00",
        nazev: "První příspěvek",
        ukol: "Zverejni první příspěvek",
        text: "Účet je hotový a timeline je prázdná. Co zveřejníš jako první?",
        volby: [
          {
            id: "setup",
            text: "Fotka setupu",
            popis: "Stůl a monitor — bez obličeje, bez osobních údajů.",
            sledujici: 3,
            laiky: 12,
            stopa: 0,
            footprint: null,
            vysledek: "Setup vypadá čistě. Příjemné, ale nikdo tě zatím nevidí.",
            komentar: [
              { uzivatel: "ben_h", text: "Pekný setup! Odkud máš monitor?" },
              { uzivatel: "lucka_f", text: "Hele, to je stejný monitor jako můj!" }
            ],
            post: { emoji: "📸", caption: "Nový den, nový setup ✨ #prvnipost" }
          },
          {
            id: "selfi",
            text: "Selfí s úsměvem",
            popis: "Je na ní vidět tvář — profil už není anonymní.",
            sledujici: 9,
            laiky: 87,
            stopa: 1,
            footprint: { typ: "oblicej", popis: "Tvůj obličej je na profilu vidět." },
            vysledek: "Selfí se lapilo okamžitě. Tvůj profil ale už není anonymní.",
            komentar: [
              { uzivatel: "nina_k", text: "Ahoj! Super úsměv, follow!" },
              { uzivatel: "tom_r", text: "To je přece spolužák ze třídy B?" }
            ],
            post: { emoji: "🤳", caption: "Na začátku je vždycky strach. Ale jde se na to!" }
          },
          {
            id: "video-okno",
            text: "Video po pokoji",
            popis: "Ukážeš okno, celou ulici a prozradíš, kam chodíš do školy.",
            sledujici: 24,
            laiky: 240,
            stopa: 2,
            footprint: { typ: "poloha", popis: "Ulice a škola prozrazené ve videu." },
            vysledek: "Video letí! Ale celá ulice teď ví, kde bydlíš — a kam chodíš do školy.",
            komentar: [
              { uzivatel: "cizi_ucet_882", text: "Znám tuhle ulici… Vždyť ty bydlíš kousek ode mě?" },
              { uzivatel: "nina_k", text: "Skvělé video! (jen tak napovídám to oknem :)" }
            ],
            post: { emoji: "🎬", caption: "Prohlídka mého koutku + výhled z okna!" }
          }
        ]
      },
      {
        id: "pripominka",
        cas: "20:00",
        nazev: "Připomínka",
        ukol: "Zavři den",
        // text se odvíjí od toho, CO hráč zveřejnil
        text: (stav) => {
          if (stav.stopa >= 2) {
            return "Večer ti napíše cizí účet: „Viděl jsem video. Vždyť bydlíš v té ulici s tou pekárnou, že?“ Zima ti doběhla po zádech.";
          }
          if (stav.stopa === 1) {
            return "Večer tě poznal kluk ze třídy B: „Ahoj, my jsme spolu ze ZŠ!“ Tvůj obličej má teď svůj vlastní život.";
          }
          return "Večer ti Ben napíše: „Ten setup… prodával jsi ho někdy?“ Aspoň jsi nikomu nedal vodítko.";
        },
        volby: [
          {
            id: "odpoved",
            text: "Odpovědět v klidu",
            popis: "Rovná odpověď bez hádky.",
            sledujici: 2,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Zvládl jsi to klidně. Kdo se ptá, ten uvidí, že nemá co schovávat.",
            komentar: [
              { uzivatel: "ben_h", text: "To jsi zvládl líp, než já." },
              { uzivatel: "nina_k", text: "Respekt. Klid je dobrá reakce." }
            ],
            post: null
          },
          {
            id: "ignorovat",
            text: "Ignorovat a jít spát",
            popis: "Zavřeš Sparkgram a telefon zhasneš.",
            sledujici: -1,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Zhasnul jsi telefon. Ticho — ale zpráva zůstala viset i bez tvé odpovědi.",
            komentar: [
              { uzivatel: "cizi_ucet_882", text: "Hele, aspoň odpověz…?" }
            ],
            post: null
          }
        ]
      }
    ]
  },

  // ----------------------------------------------------------
  // DEN 2, verze v3 — „Zrcadlo"
  // routing: FANOUŠCI < práh A VELKÁ STOPA
  // (Sparky postuje hodně, ale skoro nikoho nesleduje)
  // ----------------------------------------------------------
  2: {
    id: 2,
    den: 2,
    nazev: "Zrcadlo",
    sceny: [
      {
        id: "v3-ranni",
        cas: "8:00",
        nazev: "Druhý den",
        ukol: "Zvol, jak dnešek začne",
        text: "Včerejší video mělo sto zhlédnutí a osm lajků. Počítáš je a nic se neděje. Jak dnes začneš?",
        volby: [
          {
            id: "v3-dalsi-video",
            text: "Opět video z okna",
            popis: "Ulice, střechy, ptáci — funguje na zhlédnutí.",
            sledujici: 4,
            laiky: 34,
            stopa: 1,
            footprint: { typ: "poloha", popis: "Další video prozradilo další úsek ulice." },
            vysledek: "Zhlédnutí přibývají, lajky ne. Ulice tě vidí častěji než lidi.",
            komentar: [
              { uzivatel: "cizi_ucet_882", text: "To je přece ta moje ulice!" }
            ],
            post: { emoji: "🎬", caption: "Ranní kousek mého města ✨" }
          },
          {
            id: "v3-text",
            text: "Textový post",
            popis: "„Den 2. Jdu do toho.“ — bez fotek.",
            sledujici: 5,
            laiky: 21,
            stopa: 0,
            footprint: null,
            vysledek: "Slova nesledují tvoje ulice. Někdy fungujou líp.",
            komentar: [
              { uzivatel: "nina_k", text: "Držím palce! 💪" }
            ],
            post: { emoji: "📝", caption: "Den 2. Jdu do toho." }
          },
          {
            id: "v3-bez-postu",
            text: "Dnešek bez postování",
            popis: "Telefon do kapsy. Dnes jen žít.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Den bez postu. Zvláštní, ale čerstvý vzduch.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v3-chodba",
        cas: "10:30",
        nazev: "Chodba",
        ukol: "Vypořádej se se spolužákem",
        text: "Spolužák tě poznal podle včerejšího videa: „Hele, to jsi ty z toho okna! Jo, a co?“ Celá chodba se dívá.",
        volby: [
          {
            id: "v3-a-co",
            text: "„Jo, a co?“",
            popis: "Hlavu vztyčit.",
            sledujici: 2,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Nechal jsi hlavu zvednutou. V chodbě po tobě dva pokývali.",
            komentar: [
              { uzivatel: "tom_r", text: "Respekt." }
            ],
            post: null
          },
          {
            id: "v3-popreni",
            text: "Popřít, že bydlíš tam",
            popis: "„To nemyslím vážně, was fake…“",
            sledujici: -1,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Popření tě stálo sympatie. Chodba si to pamatuje.",
            komentar: [],
            post: null
          },
          {
            id: "v3-smich",
            text: "Smát se s ním",
            popis: "Trapnost sdílet = poloviční trapnost.",
            sledujici: 3,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Společný smích spojenců. Aspoň dnes nikdo nekřičel.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v3-ben",
        cas: "13:00",
        nazev: "Ben",
        ukol: "Poslouchej Bena",
        text: "Ben si sedá naproti: „Je to jako křičet do prázdna. Proč to vlastně děláš?“",
        volby: [
          {
            id: "v3-prorazi",
            text: "„Jednou to prorazí.“",
            popis: "Optimismus jako zbraň.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Ben pokrčí rameny, ale nesouhlasí. „Doufám.“",
            komentar: [],
            post: null
          },
          {
            id: "v3-pro-sebe",
            text: "„Dělám to pro sebe.“",
            popis: "Poprvé to říkáš nahlas.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Poprvé to říkáš nahlas. A poprvé to zní jako pravda.",
            komentar: [],
            post: null
          },
          {
            id: "v3-mlceni",
            text: "Mlčet",
            popis: "Některé otázky odpověď nepotřebují.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Ben si toho nechal dojit. Některé otázky zrají samy.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v3-mika",
        cas: "17:00",
        nazev: "@mika.v",
        ukol: "Rozhodni o followu",
        text: "Účet s desítkami tisíc sledujících tě právě začal sledovat. @mika.v: „Zajímavý profil. Co postuješ?“",
        volby: [
          {
            id: "v3-follow-back",
            text: "Follow back",
            popis: "Šance z „velké ligy“. Hold follow back.",
            sledujici: 10,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Desítky tisíc očí najednou na tvém profilu. Tohle je velká liga.",
            komentar: [
              { uzivatel: "nina_k", text: "POČKÁJ, SLEDUJE TĚ MIKA.V?!" }
            ],
            post: null
          },
          {
            id: "v3-analyza",
            text: "Jen profil prozkoumat",
            popis: "Kdo to vlastně je?",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Profil @mika.v: fotka oblohy a nic víc. Někdo tě sleduje už dlouho.",
            komentar: [],
            post: null
          },
          {
            id: "v3-mika-ignore",
            text: "Ignorovat",
            popis: "Nechceš cizí oko v profilu.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Zpráva zůstala nepřečtená. Někde se účet ztratil v tichu.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v3-vecer",
        cas: "20:00",
        nazev: "Staré posty",
        ukol: "Uzavři den",
        text: "Večer poprvé listuješ vlastními starými posty. Má to tam vůbec co dělat?",
        volby: [
          {
            id: "v3-smazat",
            text: "Smazat polovinu",
            popis: "Mazání straší.",
            sledujici: -2,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Polovice zmizela. Prázdný profil je těžší, než byl plný.",
            komentar: [],
            post: null
          },
          {
            id: "v3-nechat",
            text: "Nechat všechno",
            popis: "Historie je historie.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Necháváš to být. Každý post je důkaz, že jsi tu byl.",
            komentar: [],
            post: null
          },
          {
            id: "v3-stale-tady",
            text: "Upřímný post: „Stále tady“",
            popis: "Bez filtrů.",
            sledujici: 5,
            laiky: 23,
            stopa: 1,
            footprint: null,
            vysledek: "23 lajků za hodinu. Malé číslo — ale reálné.",
            komentar: [
              { uzivatel: "lucka_f", text: "Tohle drž! 💛" }
            ],
            post: { emoji: "📝", caption: "Stále tady." }
          }
        ]
      }
    ]
  },

  // ----------------------------------------------------------
  // DEN 2, verze v4 — „Ticho"
  // routing: FANOUŠCI < práh A MALÁ STOPA
  // (Sparky ukazuje minimum a sleduje ho minimum)
  // ----------------------------------------------------------
  3: {
    id: 3,
    den: 2,
    nazev: "Ticho",
    sceny: [
      {
        id: "v4-rano",
        cas: "8:30",
        nazev: "Tiché ráno",
        ukol: "Zvol, jak dnešek začne",
        text: "Pět sledujících. Káva paruje nad hrnkem. Den 2 může začít jakkoli.",
        volby: [
          {
            id: "v4-kava",
            text: "Story s kávou",
            popis: "Rutina jako obsah.",
            sledujici: 2,
            laiky: 9,
            stopa: 1,
            footprint: null,
            vysledek: "Devět zhlédnutí. Malé, ale tvoje.",
            komentar: [],
            post: { emoji: "☕", caption: "Dobré ráno." }
          },
          {
            id: "v4-croissant",
            text: "Fotka croissantu",
            popis: "Bez obličeje, bez města.",
            sledujici: 3,
            laiky: 14,
            stopa: 1,
            footprint: null,
            vysledek: "Croissant hezky zafotil. I tohle je obsah.",
            komentar: [],
            post: { emoji: "🥐", caption: "Snídaně." }
          },
          {
            id: "v4-den-pro-sebe",
            text: "Den pro sebe",
            popis: "Dnes nic nezveřejníš.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Dnes nic nezveřejníš. Poprvé to není strach, ale volba.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v4-ben-otazka",
        cas: "10:00",
        nazev: "Co se stalo?",
        ukol: "Odpověz Benovi",
        text: "Ben ti píše: „Co se stalo? Včera jsi byl celý den v tom a dnes nic.“",
        volby: [
          {
            id: "v4-pomalu",
            text: "„Jde to pomalu.“",
            popis: "Čestně.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Ben: „Pomalu jede i auto. Drž to.“",
            komentar: [],
            post: null
          },
          {
            id: "v4-nejsem-pro-to",
            text: "„Možná to není pro mě.“",
            popis: "Pojmenuj pochybnost.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Ben mlčí. Pak: „To nevíš ani ty, ani já. Ale víš to jen dnes.“",
            komentar: [],
            post: null
          },
          {
            id: "v4-uvidime",
            text: "„Uvidíme.“",
            popis: "Odpověď sobě samému.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Některé odpovědi jsou sliby sobě samému.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v4-mika",
        cas: "14:00",
        nazev: "@mika.v",
        ukol: "Odpověz @mika.v",
        text: "Účet s desítkami tisíc sledujících tě sleduje. Pět proti stotisícům. @mika.v: „Tichý profil. To je vzácné.“",
        volby: [
          {
            id: "v4-dik",
            text: "„Díky, že jsi tady.“",
            popis: "Odpověď lidsky.",
            sledujici: 8,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Osm nových sledujících z jedné věty. Někdo tě opravdu vidí.",
            komentar: [
              { uzivatel: "nina_k", text: "KDO JE MIKA.V??" }
            ],
            post: null
          },
          {
            id: "v4-ticha-radost",
            text: "Tichá radost",
            popis: "Bez odpovědi.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Neodpovíš. Ale usměješ se k obrazovce.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v4-ben-sdileni",
        cas: "16:30",
        nazev: "Nabídka",
        ukol: "Rozhodni o Benově nabídce",
        text: "Ben: „Mám čtyři sta sledujících. Sdílím tvůj profil — zvedne ti to čísla.“",
        volby: [
          {
            id: "v4-prijmout",
            text: "Přijmout",
            popis: "Pomoc není hanba.",
            sledujici: 9,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Devět sledujících z Benových story. Zasloužil jsi si to? Pochybuješ — ale bereš to.",
            komentar: [],
            post: null
          },
          {
            id: "v4-odmitnout",
            text: "Odmítnout",
            popis: "Poprvé odmítnout pomoc.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Poprvé jsi odmítl pomoc. Zní to hůř, než ve skutečnosti je.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v4-vecer-krize",
        cas: "19:30",
        nazev: "Krize",
        ukol: "Uzavři den",
        text: "Má tohle smysl? Telefon ti v dlaních chladne. Pět sledujících a ticho.",
        volby: [
          {
            id: "v4-stale-tady",
            text: "Upřímný post: „Stále tady“",
            popis: "Jedna věta na rozloučenou.",
            sledujici: 7,
            laiky: 23,
            stopa: 1,
            footprint: null,
            vysledek: "23 lajků a komentář „i tohle je obsah“. Více, než jsi čekal.",
            komentar: [
              { uzivatel: "lucka_f", text: "i tohle je obsah. 💛" }
            ],
            post: { emoji: "📝", caption: "Stále tady." }
          },
          {
            id: "v4-odpojit",
            text: "Odpojit se",
            popis: "Ticho dnes zní dobře.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Zavřeš aplikaci. Ticho dnes zní dobře.",
            komentar: [],
            post: null
          }
        ]
      }
    ]
  }
};