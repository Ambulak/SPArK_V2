/* ============================================================
   Vlogger Go Life — demo
   Obsah: scény, volby, komentáře, George.
   Vlastní člen týmu B (viz UKOLY-TYM.md).

   FORMÁT SCÉNNY (čte js/engine.js):
   {
     id, cas, nazev, ukol,
     text: string | (stav) => string,   // stav = { jmeno, sledujici, stopa, footprint[], volby[] }
     volby: [{
       id, text, popis,
       sledujici,                        // delta sledujících (lze záporné)
       laiky,                            // lajky u příspěvku ve Sparkgramu
       stopa,                            // 0 = čistá, 1 = osobní, 2 = odhalující
       footprint: null | { typ, popis }, // položka digitální stopy
       vysledek,                         // 1 věta story následku
       komentar: [{ uzivatel, text }],   // 2–3 krátké komentáře
       post: { emoji, caption }          // příspěvek pro Sparkgram (nepovinné)
     }]
   }
   Texty drž krátké: max 1–2 věty na repliku.
   ============================================================ */

window.DEN1 = {
  den: 1,

  sceny: [
    // ---------- SCÉNA 1: první příspěvek ----------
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

    // ---------- SCÉNA 2: připomínka zveřejněného ----------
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
  ],

  // ---------- GEORGE: peníze se zobrazují jen v aplikaci George ----------
  george: {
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
  },

  // ---------- ZÁVĚR DNÍ ----------
  zaver: {
    nadpis: "Den 1 skončil",
    stopaCista: "Žádné osobní detaily — čistá stopa.",
    georgeRadek: (stav) => `V George: ${stav.georgeZustatek} Kč`,
    dalsiDen: "Den 2 — brzy…"
  }
};