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
/* Příjmy:
   1) PROVIZE Z PŘÍSPĚVKŮ — engine je počítá automaticky: 1 Kč za každých
      10 lajků příspěvku (Math.floor(laiky/10), minimum 0). Neumožňuje se.
   2) MILNÍKY — jednorázové odměny za počty sledujících (udalosti níže).
   Kdykoli přijde platba, engine rozsvítí badge na George + toast. */
window.GEORGE = {
  pocatecniZustatek: 50,
  castkaZaLajky: 10,   // tolik lajků = 1 Kč provize
  transakce: [
    { popis: "Bonus při registraci", castka: 50, den: "Den 1" }
  ],
  // engine se zeptá po každé volbě: vznikly nějaké další transakce?
  udalosti: [
    {
      // 10 sledujících — první malý sponzor (jednorázově)
      podminka: (stav) => stav.sledujici >= 10 && !stav._sponzor10,
      transakce: [{ popis: "První sponzor: Levandule o.s.", castka: 200, den: "Den 1" }],
      oznac: "_sponzor10"
    },
    {
      // 25 sledujících — první kampaň
      podminka: (stav) => stav.sledujici >= 25 && !stav._sponzor25,
      transakce: [{ popis: "Kampaň: Kavárna U Robína", castka: 350, den: "Den 1" }],
      oznac: "_sponzor25"
    },
    {
      // 50 sledujících — agentura
      podminka: (stav) => stav.sledujici >= 50 && !stav._sponzor50,
      transakce: [{ popis: "Milestone 50: agentura Spark&Co", castka: 500, den: "Den 2" }],
      oznac: "_sponzor50"
    },
    {
      // 100 sledujících — velký partner (v demu dosáhnutejné jen přes hvězdnou větev)
      podminka: (stav) => stav.sledujici >= 100 && !stav._sponzor100,
      transakce: [{ popis: "Milestone 100: velký partner", castka: 1000, den: "Den 2" }],
      oznac: "_sponzor100"
    }
  ]
};

// ---------- ZÁVĚR DNÍ ----------
window.ZAVER = {
  stopaCista: "Žádné osobní detaily — čistá stopa.",
  georgeRadek: (stav) => `V George: ${stav.georgeZustatek} Kč`,
  dalsiDen: "Den 3 — brzy…"
};

// ---------- ZPRÁVY (aplikace Zprávy v telefonu) ----------
/* Každá zpráva se ukáže, když platí její podminka(stav).
   Engine hlídá nepřečtené (badge) a nové zprávy (toast).
   Stav "_zpravyPrectene" vede engine v stavu hry. */
window.ZPRAVY = [
  { id: "z-ben-uvod", od: "Ben",
    podminka: (s) => s.posty.length === 0,
    text: "Ahoj! Zakládáš ten profil? Já jsem svůj založil… mentálně." },
  { id: "z-ben-post", od: "Ben",
    podminka: (s) => s.posty.length >= 1 && s.posty.length < 3,
    text: "Ten první post! Má hezká čísla. Držím palce. 💪" },
  { id: "z-ben-rostes", od: "Ben",
    podminka: (s) => s.sledujici >= 15,
    text: "Hele, ty už máš víc sledujících než já. To je vážně něco." },
  { id: "z-ben-stopa", od: "Ben",
    podminka: (s) => s.stopa >= 2,
    text: "Jsi si jistý, že jsi to chtěl ukázat? Ptám se, protože ti rozumím." },
  { id: "z-ben-cisla", od: "Ben",
    podminka: (s) => s.den !== 1 && s.sledujici >= 30,
    text: "Dnešní čísla? Rostou to. Máš z toho dobrý pocit, že?" },
  { id: "z-mika-velky", od: "@mika.v",
    podminka: (s) => s.den !== 1 && s.sledujici >= 10,
    text: "Zajímavý profil. Sleduju ho už dlouho." },
  { id: "z-mika-tychy", od: "@mika.v",
    podminka: (s) => s.den !== 1 && s.sledujici < 10,
    text: "Tichý profil. To je vzácné." },
  { id: "z-studio", od: "@studio.sedm",
    podminka: (s) => s.sledujici >= 25,
    text: "Líbí se nám tvůj obsah. Až budeš chtít víc — ozvi se." },
  { id: "z-levandule", od: "Levandule o.s.",
    podminka: (s) => !!s._sponzor10,
    text: "Děkujeme za spolupráci! Ať se daří. 🌿" }
];

// ---------- HUDBA (playlist v aplikaci Hudba) ----------
window.HUDBA = [
  { id: "h1", title: "Ranní káva", autor: "Lo-Fi Spark", doba: "2:14", emoji: "☕" },
  { id: "h2", title: "Setup tone", autor: "Bedroom Beats", doba: "3:02", emoji: "🎧" },
  { id: "h3", title: "Dvojka do školy", autor: "MC Benefit", doba: "2:41", emoji: "🎤" },
  { id: "h4", title: "Horečka", autor: "DJ Stopa", doba: "3:33", emoji: "🔥" },
  { id: "h5", title: "Ticho", autor: "Ambient Club", doba: "4:05", emoji: "🌙" },
  { id: "h6", title: "Rámec", autor: "Frame & Co.", doba: "2:58", emoji: "🖼️" }
];

// ---------- MINIGRA „Lajky déšť" (aplikace Hry) ----------
/* Srdíčka létají zdola nahoru — hráč je klepe/unere, než zmizí.
   15 sekund, skóre = chytená srdíčka.
   Odměna: +1 sledující za MINIGRA.odmenaNaBod bodů, max MINIGRA.maxOdmena
   (cap je kvůli routingu dema — mini-hra nesmí přehodit hráče do jiné větve). */
window.MINIGRA = {
  nazev: "Lajky déšť",
  popis: "Srdíčka létají nahoru — chyť je, než zmizí!",
  trvaSekund: 15,
  odmenaNaBod: 40,
  maxOdmena: 3
};

// ---------- ROUTING ----------
/* Plná hra (příběh/přehled.txt): FANOUŠCI ≥ 40 × přírůstek stopy BĚHEM
   DNE ≥ 10 → 4 verze každého dne (v1–v4).
   Demo má škálu stopy 0–2 a nižší čísla, prahy jsou přizpůsobené:
     velká stopa      = přírůstek stopy >= 2 (odhalující obsah)
     velká popularita = sledující >= 15
   Matic 2×2 po dni 1 (interní ID dnů):
     velká stopa + velká popularita → 4 „Horečka"  (v1 — hvězda)
     velká stopa + malá popularita  → 2 „Zrcadlo"  (v3 — postuje hodně, nikdo nesleduje)
     malá stopa  + velká popularita → 5 „Rámec"    (v2 — populární, ale hlídá hranice)
     malá stopa  + malá popularita  → 3 „Ticho"    (v4 — minimum obojího)
   Cesty dnem 1 (max zisky + večerní+bonus):
     video-okno 24+2=26 → Horečka · selfi 14+2=16 → Rámec
     geotag 3+2=5 (stopa 2) → Zrcadlo · setup 3+2=5 → Ticho */
const PRAH_STOPA_DEMO = 2;
const PRAH_FANOUSCI_DEMO = 15;

window.ROUTING = {
  prahStopa: PRAH_STOPA_DEMO,
  prahFanousci: PRAH_FANOUSCI_DEMO,
  // po dni 1: vybere jednu ze 4 verzí dne 2 podle fanoušků × stopy
  poDni: {
    1: (stav) => {
      const velkaStopa = stav.stopa - stav.stopaZacatekDne >= PRAH_STOPA_DEMO;
      const velciFanousci = stav.sledujici >= PRAH_FANOUSCI_DEMO;
      if (velkaStopa) return velciFanousci ? 4 : 2;
      return velciFanousci ? 5 : 3;
    }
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
            sledujici: 14,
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
          },
          {
            id: "geotag",
            text: "Story s geolokací",
            popis: "Krátké story z ulice + poloha štítkem. Nikdo se na to ani nepodívá.",
            sledujici: 3,
            laiky: 8,
            stopa: 2,
            footprint: { typ: "poloha", popis: "Poloha prozrazená ve story (zmizí za 24 h — internet ne)." },
            vysledek: "Story zmizí za 24 hodin. Ale ulice už zná tvoji polohu — a internet nezapomíná.",
            komentar: [
              { uzivatel: "cizi_ucet_882", text: "Ahoj sousede! 👋" }
            ],
            post: { emoji: "📍", caption: "Čtvrť čtvrtí." }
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
  },

  // ----------------------------------------------------------
  // DEN 2, verze v1 — „Horečka"
  // routing: FANOUŠCI ≥ práh A VELKÁ STOPA
  // (Sparky je hvězda — popularita hurá, stopu neřeší)
  // ----------------------------------------------------------
  4: {
    id: 4,
    den: 2,
    nazev: "Horečka",
    sceny: [
      {
        id: "v1-ranni",
        cas: "8:30",
        nazev: "Start dne",
        ukol: "Zvol, jak dnešek začne",
        text: (stav) => `${stav.sledujici} sledujících a včerejší video má sto zhlédnutí za hodinu. Den 2 vypadá na něco velkýho.`,
        volby: [
          {
            id: "v1-video-rutina",
            text: "Video: ranní rutina",
            popis: "Pokoj, snídane, zrcadlo — celý start dne.",
            sledujici: 10,
            laiky: 96,
            stopa: 1,
            footprint: { typ: "pokoj", popis: "Ranní rutina prozradila pokoj i každodenní pořádek." },
            vysledek: "48 zhlédnutí za hodinu. Popularita má vlastní tempo — a tvůj pokoj teď znají všechny.",
            komentar: [
              { uzivatel: "nina_k", text: "Rutina! Tohle si uložím. 💛" }
            ],
            post: { emoji: "🎬", caption: "Start dne. Pojďme na to." }
          },
          {
            id: "v1-text",
            text: "Text: „Dnes naplno“",
            popis: "Bez fotek, bez pokoje — jen slova.",
            sledujici: 6,
            laiky: 31,
            stopa: 0,
            footprint: null,
            vysledek: "Slova fungujou. Žádná okna, žádná dveře — přece jen text.",
            komentar: [],
            post: { emoji: "📝", caption: "Dnes naplno." }
          },
          {
            id: "v1-rano-pro-sebe",
            text: "Ráno pro sebe",
            popis: "Hvězda občas ztlumí světla.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Nepostuješ. Čísla porostou i bez tebe — aspoň tak tvrdí Ben.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v1-ben-selfi",
        cas: "10:00",
        nazev: "Dvojka do školy",
        ukol: "Rozhodni o selfie s Benem",
        text: "Ben zastavuje u brány: „Fotka. Dvojka do školy. Dnes pózujem spolu.“",
        volby: [
          {
            id: "v1-selfi-ben",
            text: "Selfie s Benem",
            popis: "On má 400 sledujících. A ty máš dnes horečku.",
            sledujici: 8,
            laiky: 54,
            stopa: 1,
            footprint: { typ: "kamarad", popis: "Benova tvář je na tvém profilu rozeznatelně — a natrvalo." },
            vysledek: "Ben od dneška bere Sparkyho jako partnera, ne kamaráda. Někde se to změnilo.",
            komentar: [
              { uzivatel: "ben_h", text: "Dvojka do školy! 😎" },
              { uzivatel: "lucka_f", text: "PARTA! 💛" }
            ],
            post: { emoji: "🤳", caption: "Dvojka do školy." }
          },
          {
            id: "v1-bez-selfi",
            text: "„Dnes ne, Bro.“",
            popis: "Selfie do kapsy.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Ben pokrčí rameny, ale usměje se. Některá „ne“ zní jako „později“.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v1-mika",
        cas: "13:00",
        nazev: "@mika.v",
        ukol: "Follow back?",
        text: "Účet s desítkami tisíc sledujících tě právě začal sledovat. @mika.v: „Follow back?“",
        volby: [
          {
            id: "v1-follow-back",
            text: "Follow back",
            popis: "Chycen šance z „velké ligy“.",
            sledujici: 15,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Desítky tisíc očí najednou na tvém profilu. Horečka dostala nové palivo.",
            komentar: [
              { uzivatel: "nina_k", text: "SLEDUJE TĚ MIKA.V?! 😱" },
              { uzivatel: "tom_r", text: "To je LEGENDA." }
            ],
            post: null
          },
          {
            id: "v1-prozkoumat",
            text: "Nejdřív profil prozkoumat",
            popis: "Kdo to vlastně je?",
            sledujici: 2,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Profil @mika.v: fotka oblohy a nic víc. Odběr zprávy: „Zajímavý profil.“",
            komentar: [],
            post: null
          },
          {
            id: "v1-ignorovat-mika",
            text: "Ignorovat",
            popis: "Velcí hráči nečekají.",
            sledujici: -2,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Zpráva zmizela bez odpovědi. Někde se velký účet vrátil do ticha.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v1-obed-ben",
        cas: "14:30",
        nazev: "Oběd",
        ukol: "Vypořádej se s Benem",
        text: "Ben u oběda kroutí hlavou: „Tuhle jsi toho možná trochu moc postoval. Jen ať víš.“",
        volby: [
          {
            id: "v1-prace-bro",
            text: "„Tohle je práce, bro.“ + fotka stolu",
            popis: "Celá parta u stolu — všichni rozpoznatelni.",
            sledujici: 12,
            laiky: 77,
            stopa: 1,
            footprint: { typ: "parta", popis: "Celá parta spolužáků prozrazená na fotce stolu — oni o tom nevědí." },
            vysledek: "Fotka stolu letí. Parta je teď součástí tvoje značky — i když ses jich neptal.",
            komentar: [
              { uzivatel: "tom_r", text: "To je FOTKA NÁS?! 😅" }
            ],
            post: { emoji: "🍝", caption: "Parta. Práce. Bro." }
          },
          {
            id: "v1-hodina-bez",
            text: "Hodina bez postování",
            popis: "Lajky ať kapou samy.",
            sledujici: 3,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Čísla rostou i bez tebe. Zvláštní pocit — volnost, kterou sis právě odřízl.",
            komentar: [
              { uzivatel: "ben_h", text: "Vidíš? Taky to jde." }
            ],
            post: null
          }
        ]
      },
      {
        id: "v1-studio",
        cas: "20:00",
        nazev: "@studio.sedm",
        ukol: "Uzavři den",
        text: "Večer přichází zpráva z účtu se 400 tisíci sledujících: @studio.sedm: „Líbí se nám tvůj obsah. Máme nabídku. Ozvi se.“",
        volby: [
          {
            id: "v1-prijmout",
            text: "Přijmout hned",
            popis: "Bez otázek. Teď.",
            sledujici: 25,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Studio s 400 tisíci sledujícími ti psalo první zprávu. Horečka neskončí — přesouvá se.",
            komentar: [
              { uzivatel: "ben_h", text: "Sparky… to je VELKÉ. 💛" }
            ],
            post: null
          },
          {
            id: "v1-vyjednat",
            text: "Vyjednat podmínky",
            popis: "Nejdřív se zeptat, co přesně chtějí.",
            sledujici: 10,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "„Zajímavé. Jdeš o to.“ Studio odpoví za tři hodiny. Trpělivost = měna.",
            komentar: [],
            post: null
          },
          {
            id: "v1-odmitnout",
            text: "Odmítnout",
            popis: "Ještě jsi neřekl, kdo jsi.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Odmítl jsi studio. Zpráva zůstala viset — jako otázka, na kterou jsi zatím neodpověděl.",
            komentar: [],
            post: null
          }
        ]
      }
    ]
  },

  // ----------------------------------------------------------
  // DEN 2, verze v2 — „Rámec"
  // routing: FANOUŠCI ≥ práh A MALÁ STOPA
  // (Sparky je populární, ale před každým postem si klade filtr;
  //  hranice jsou jeho značka)
  // ----------------------------------------------------------
  5: {
    id: 5,
    den: 2,
    nazev: "Rámec",
    sceny: [
      {
        id: "v2-ranni",
        cas: "8:00",
        nazev: "Ranní filtr",
        ukol: "Zvol, jak dnešek začne",
        text: "Šestnáct sledujících a filtr před každým postem: „Ukážu tím něco soukromého?“ Den 2 má svůj rámec.",
        volby: [
          {
            id: "v2-croissant",
            text: "Fotka croissantu",
            popis: "Bez obličeje, bez města, bez čehokoliv.",
            sledujici: 6,
            laiky: 42,
            stopa: 0,
            footprint: null,
            vysledek: "Croissant hezky zafotil. Nic navíc — a přitom to funguje líp než včera.",
            komentar: [
              { uzivatel: "lucka_f", text: "Tohle bych dala lajk i bez důvodu. 🥐" }
            ],
            post: { emoji: "🥐", caption: "Snídaně." }
          },
          {
            id: "v2-okno",
            text: "Výhled z okna",
            popis: "Ulice, střechy — bez štítku, ale ulici poznáš.",
            sledujici: 10,
            laiky: 68,
            stopa: 1,
            footprint: { typ: "poloha", popis: "Výhled prozradil ulici — i když bez jediného slova." },
            vysledek: "Letí to. Ale Sparky přemýšlí, jestli to bylo o kus víc, než chtěl.",
            komentar: [
              { uzivatel: "cizi_ucet_882", text: "Poznáv tuhle ulici…" }
            ],
            post: { emoji: "🌆", caption: "Dobré ráno." }
          },
          {
            id: "v2-text",
            text: "Text: „Hraju na jistotu“",
            popis: "Rámec jako značka.",
            sledujici: 5,
            laiky: 25,
            stopa: 0,
            footprint: null,
            vysledek: "Slova nesdílejí nic soukromého — a přece fungujou. Rámec drží.",
            komentar: [],
            post: { emoji: "📝", caption: "Den 2. Hraju na jistotu." }
          }
        ]
      },
      {
        id: "v2-spoluzacka",
        cas: "10:30",
        nazev: "Kde bydlíš?",
        ukol: "Odpověz spolužačce",
        text: "Spolužačka z vedlejší třídy: „Hele, ty postuješ město… ale kde vlastně bydlíš?“ Třída mlčí a čeká.",
        volby: [
          {
            id: "v2-hranice",
            text: "Odmítnout s úsměvem",
            popis: "„Prozradím, až se budeme znát líp.“",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Pevné hranice. Třída to slyšela — a respektuje to. Rámec se neztratil.",
            komentar: [
              { uzivatel: "tom_r", text: "Respekt. 💛" }
            ],
            post: null
          },
          {
            id: "v2-mesto",
            text: "Zmínit město",
            popis: "Město prozradit — ulici ne.",
            sledujici: 2,
            laiky: 0,
            stopa: 1,
            footprint: { typ: "mesto", popis: "Město prozrazené v odpovědi — zpětně z toho jde dohledat skoro cokoliv." },
            vysledek: "Město padlo. Malý krok — ale je z něj už jen krůček k ulici.",
            komentar: [],
            post: null
          },
          {
            id: "v2-utek",
            text: "Odběhnout",
            popis: "„No… uvidíme.“ a zmiznout.",
            sledujici: -2,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Odběhl jsi. Chodba si to pamatuje — útěk je taky odpověď.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v2-ben-dum",
        cas: "13:00",
        nazev: "Benův tlak",
        ukol: "Rozhodni o Bencově nápadu",
        text: "Ben: „Reálný obsah z domu! Lidi milují autentický pozadí. Jen fotka dveří, nic víc, slibuju.“",
        volby: [
          {
            id: "v2-dvere",
            text: "Kompromis: dveře bez čísla",
            popis: "Dveře ano, číslo ne.",
            sledujici: 5,
            laiky: 33,
            stopa: 1,
            footprint: { typ: "domov", popis: "Dveře do domu prozrazeny — číslo schované, ale přece jen." },
            vysledek: "„Neříct Benovi ano“ jsi dnes prožil poprvé. Zní to divně — a správně.",
            komentar: [
              { uzivatel: "ben_h", text: "Dveře akorát. Rámec drží. 💛" }
            ],
            post: { emoji: "🚪", caption: "Dnes jen fragmenty." }
          },
          {
            id: "v2-cely-dum",
            text: "Celý dům",
            popis: "Benova verze. včetně číslovky.",
            sledujici: 8,
            laiky: 51,
            stopa: 2,
            footprint: { typ: "domov", popis: "Celý dům i s číslem — domov prozrazený každému na profilu." },
            vysledek: "Celý dům teď má každé cizí konto ve svém telefonu. Rámec se ohne, ale nejspíš praskl.",
            komentar: [
              { uzivatel: "cizi_ucet_882", text: "Hele, to je přece ten dům… 😮" }
            ],
            post: { emoji: "🏠", caption: "Doma." }
          },
          {
            id: "v2-ne",
            text: "„Dnes ne.“",
            popis: "Jedno slovo, celá hranice.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Poprvé jsi řekl Benovi ne. Zní to hůř, než ve skutečnosti je.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v2-mika-skola",
        cas: "17:00",
        nazev: "@mika.v",
        ukol: "Odpověz @mika.v",
        text: "DM od účtu s desítkami tisíci sledujících: @mika.v: „Zajímavý profil. Do jaké chodíš školy?“",
        volby: [
          {
            id: "v2-rec-skolu",
            text: "Říct školu",
            popis: "Jen jméno. Přece se nic nestane.",
            sledujici: 1,
            laiky: 0,
            stopa: 2,
            footprint: { typ: "skola", popis: "Škola prozrazená v DM — osobní údaj, který zpětně najde kdokoli." },
            vysledek: "Zpráva odeslána. Odpověď: null. Škola je teď ve tvé stopě natrvalo — a ty jsi to chtěl?",
            komentar: [],
            post: null
          },
          {
            id: "v2-humor",
            text: "„To ti nevím, pane.“",
            popis: "Humor jako obrana.",
            sledujici: 3,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Odpověděl jsi vtipem. Velký účet si toho nechal přemýšlet. Rámec drží — s úsměvem.",
            komentar: [],
            post: null
          },
          {
            id: "v2-neodpoved",
            text: "Neodpovědět",
            popis: "Některé otázky odpověď nepotřebují.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Zpráva visí. Ticho je taky hranice — jen tichší.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v2-vecer-fotka",
        cas: "20:00",
        nazev: "Rodinná fotka",
        ukol: "Uzavři den",
        text: "Večer najdeš ve svém telefonu rodinnou fotku. V pozadí jsou maminčina a tatínkova tvář. Ukázat ji?",
        volby: [
          {
            id: "v2-postnout",
            text: "Postnout rodinnou fotku",
            popis: "Všichni ji znají. Přece neškodí.",
            sledujici: 7,
            laiky: 39,
            stopa: 1,
            footprint: { typ: "rodina", popis: "Maminka a tatínek v pozadí — rodina prozrazena bez jejich svolení." },
            vysledek: "Komentář „Krásná rodina!“ sbírá lajky. Rámec kolem tvých nejbližších má teď prasklinu.",
            komentar: [
              { uzivatel: "lucka_f", text: "Krásná rodina! 💛" }
            ],
            post: { emoji: "🖼", caption: "Doma." }
          },
          {
            id: "v2-strop",
            text: "Fotka stropu",
            popis: "Bezpečná. A přece vzpurná.",
            sledujici: 2,
            laiky: 11,
            stopa: 0,
            footprint: null,
            vysledek: "Strop je bezpečný. Někdy je bezpečí ta nejvzpurnější volba dne.",
            komentar: [],
            post: { emoji: "📷", caption: "Dnes ne." }
          },
          {
            id: "v2-bez-fotky",
            text: "Story bez ní",
            popis: "Fotka zůstane v telefonu.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Fotka zůstala v telefonu. Rodina zůstala v obraze. Některé věci si chráníš — a je to v pořádku.",
            komentar: [],
            post: null
          }
        ]
      }
    ]
  }
};