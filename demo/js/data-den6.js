/* ============================================================
   Den 6 „Denní svítání" — čtyři verze (ID 19–22)
   19 = v1 (nejpopulárnější) · 20 = v2 (populární, hranice)
   21 = v3 (aktivní, bez úspěchu) · 22 = v4 (tichý a malý)
   Formát scény viz data.js. Texty neobsahují žádné dopady voleb.
   ============================================================ */
(function () {
  window.DNY = window.DNY || {};

  // ----------------------------------------------------------
  // v1 → 19
  // ----------------------------------------------------------
  window.DNY[19] = {
    id: 19,
    den: 6,
    nazev: "Denní svítání",
    sceny: [
      {
        id: "d6v1-s1",
        cas: "8:00",
        nazev: "Vítěz týdne",
        ukol: "Zareaguj na výsledky",
        text: "Sedíš v kuchyni u snídaně a telefon na stole pořád svítí. Přišlo oznámení ze Sparkgramu: Talent Week skončil a ty jsi vítězem týdne. Ve dveřích stojí máma a všechno to viděla. Tichým hlasem řekne, že je to výhra.",
        volby: [
          {
            id: "d6v1-s1-a",
            text: "Oslavit to velkým nápisem VÝHRA",
            sledujici: 30,
            laiky: 180,
            stopa: 1,
            footprint: { typ: "rutina", popis: "Veřejně sdílené, co zrovna prožíváš." },
            vysledek: "Post letí jako nic jiného a lidé ti posílají srdíčka. Máma pořád stojí ve dveřích se sklenicí v ruce a jen kouká.",
            komentar: [{ uzivatel: "nina_k", text: "Gratulace, ty vítězi! 🏆" }],
            post: { emoji: "🏆", caption: "VÝHRA!" }
          },
          {
            id: "d6v1-s1-b",
            text: "Skromně napsat, že to bylo super",
            sledujici: 8,
            laiky: 48,
            stopa: 1,
            footprint: { typ: "rutina", popis: "Veřejný příspěvek o tom, jak se cítíš po výsledcích." },
            vysledek: "Máma jen pokývne, jako by to čekala. Něco v tobě je z toho spokojenější.",
            komentar: [{ uzivatel: "tom_r", text: "Super, klobouk dolů." }],
            post: { emoji: "📝", caption: "Talent Week byl super." }
          },
          {
            id: "d6v1-s1-c",
            text: "Nic nepostovat, mlčet",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Dosnídáš a telefon odložíš. Máma se na tebe divně podívá a zeptá se, proč k tomu nic neřekneš.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "d6v1-s2",
        cas: "11:00",
        nazev: "První poděkování",
        ukol: "Zareaguj na komentář",
        text: "Při svačině ti v kapse pípne telefon. Nový komentář: někdo píše, že díky tobě začal postovat taky, a že to bylo první, co kdy udělal pro sebe. Přečteš si to třikrát. Přesně kvůli tomuhle to celé stálo za to.",
        volby: [
          {
            id: "d6v1-s2-a",
            text: "Odpovědět, že je to nejlepší komentář",
            sledujici: 12,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Člověk ti odpoví, že to cítí stejně. V diskuzi se ozývají další a píšou o tom, jak těžký byl první krok.",
            komentar: [{ uzivatel: "tichy_ctenar", text: "Taky jsem se bál začít." }],
            post: null
          },
          {
            id: "d6v1-s2-b",
            text: "Dát komentáři jen srdíčko",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Žádná slova. Některé věci jsou na slova moc velké.",
            komentar: [],
            post: null
          },
          {
            id: "d6v1-s2-c",
            text: "Ignorovat to a zavřít aplikaci",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Cestou do školy si to přečteš znovu. A zase. A ještě jednou.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "d6v1-s3",
        cas: "13:00",
        nazev: "Prázdný profil",
        ukol: "Odpověz Benovi",
        text: "Na obědě ti Ben předloží telefon s vyhledáváním @mika.v. Profil je pořád prázdný. Ben chce dát story, jen fotku a jednu větu, protože si @mika.v nezasloužil zmizet jen tak. Díváš se na vyhledávání a pak na Bena.",
        volby: [
          {
            id: "d6v1-s3-a",
            text: "Souhlasit a večer dát story",
            sledujici: 6,
            laiky: 36,
            stopa: 1,
            footprint: { typ: "kamarád", popis: "Veřejná zmínka o Benovi a účtu @mika.v." },
            vysledek: "Přijde komentář, kdo to vlastně je. Ben ztichne. Je mu to líto, ale zároveň se mu uleví. Obojí najednou.",
            komentar: [{ uzivatel: "ben_h", text: "Díky, že v tom nejsem sám." }],
            post: { emoji: "📖", caption: "Pro @mika.v. Někdo se díval." }
          },
          {
            id: "d6v1-s3-b",
            text: "Odmítnout, ať si to dá sám",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Ben jen pokyvne a odloží telefon. Mezi vámi zůstane něco nevyřčeného.",
            komentar: [],
            post: null
          },
          {
            id: "d6v1-s3-c",
            text: "Říct, že si to musíš promyslet",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Večer Ben přijde, ale ty pořád nevíš. Vyhledávání zůstává dole v telefonu.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "d6v1-s4",
        cas: "16:30",
        nazev: "Máma ve dveřích",
        ukol: "Reaguj na Mámu",
        text: "Máma stojí ve dveřích tvého pokoje. Nevchází, jen tam stojí. Řekne, že by se chtěla podívat, co přesně děláš, a zeptá se, co je tvoje práce. Slovo práce vysloví divně, jako by ho slyšela poprvé.",
        volby: [
          {
            id: "d6v1-s4-a",
            text: "Pustit ji dovnitř",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Sednete si vedle sebe a máma si prohlíží tvůj profil — od první snídaně až po dnešek. Nakonec řekne, že teď už to chápe.",
            komentar: [],
            post: null
          },
          {
            id: "d6v1-s4-b",
            text: "Říct, že se není na co koukat",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Máma na chvíli ztichne, řekne jen „jasně“ a tiše zavře dveře. To ticho zní nejhlasitěji.",
            komentar: [],
            post: null
          },
          {
            id: "d6v1-s4-c",
            text: "Ukázat jí jen čísla",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Máma se podívá na čísla a pak na tebe. Zeptá se, jestli jsou tohle ta důležitá. Neumíš jí odpovědět.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "d6v1-s5",
        cas: "19:30",
        nazev: "Konec dne",
        ukol: "Zakonči den",
        text: "Sedíš v pokoji s telefonem v ruce. Dnes šlo všechno podle plánu: čísla, výhra, máma. Najednou ti dojde, že dneska nemusíš nic postovat. Ne z únavy, ale protože nechceš.",
        volby: [
          {
            id: "d6v1-s5-a",
            text: "Postnout, že dnešek byl dobrý",
            sledujici: 5,
            laiky: 30,
            stopa: 1,
            footprint: { typ: "rutina", popis: "Veřejné shrnutí toho, jaký byl tvůj den." },
            vysledek: "Je to jednoduchý post. Cítíš, že to vlastně nebylo potřeba. Ale je to tam.",
            komentar: [{ uzivatel: "nina_k", text: "Dobrá noc! 🌙" }],
            post: { emoji: "📝", caption: "Dnešek byl dobrý." }
          },
          {
            id: "d6v1-s5-b",
            text: "Nepostovat a zavřít aplikaci",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Profil tam pořád je, ale dnešek patří jen tobě.",
            komentar: [],
            post: null
          }
        ]
      }
    ]
  };

  // ----------------------------------------------------------
  // v2 → 20
  // ----------------------------------------------------------
  window.DNY[20] = {
    id: 20,
    den: 6,
    nazev: "Denní svítání",
    sceny: [
      {
        id: "d6v2-s1",
        cas: "8:00",
        nazev: "Druhé místo",
        ukol: "Odpověz Mámě",
        text: "Sedíš v kuchyni u snídaně. Přišlo oznámení ze Sparkgramu: Talent Week skončil a tvoje místo je druhé. Ve dveřích stojí máma a právě to viděla. Zeptá se tě, proč to není první místo.",
        volby: [
          {
            id: "d6v2-s1-a",
            text: "Říct pravdu: víc ukazovat nechceš",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Máma ztichne a pak řekne, že to je správně. Sedíš tam a víš, že je to pravda.",
            komentar: [],
            post: null
          },
          {
            id: "d6v2-s1-b",
            text: "Postnout, že druhé místo tě těší",
            sledujici: 10,
            laiky: 60,
            stopa: 1,
            footprint: { typ: "rutina", popis: "Veřejný příspěvek o tom, jak se cítíš po výsledcích." },
            vysledek: "Post letí. Máma ve dveřích jen přikývne.",
            komentar: [{ uzivatel: "tom_r", text: "Tohle je jiný level." }],
            post: { emoji: "🥈", caption: "Druhé místo a mám radost!" }
          },
          {
            id: "d6v2-s1-c",
            text: "Nic nepostovat, mlčet",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Dosnídáš a telefon odložíš. Máma se na tebe podívá, zopakuje druhé místo a zeptá se, proč k tomu nic neřekneš.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "d6v2-s2",
        cas: "11:00",
        nazev: "Respekt",
        ukol: "Zareaguj na komentář",
        text: "Při svačině ti pípne telefon. Někdo ve Sparkgramu píše, že respektuje, že tvůj profil neukazuje všechno. Prý to nikdo jiný neudělal tak jako ty, a děkuje ti, že zůstáváš sebou. Přečteš si to třikrát.",
        volby: [
          {
            id: "d6v2-s2-a",
            text: "Poděkovat, že to vidí",
            sledujici: 12,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Člověk ti odpoví, že to cítí stejně. Pak se přidají další a píšou o hranicích a o tom, co si nechávají jen pro sebe.",
            komentar: [{ uzivatel: "tichy_ctenar", text: "Některé věci patří jen mně." }],
            post: null
          },
          {
            id: "d6v2-s2-b",
            text: "Dát komentáři jen srdíčko",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Bez slov. Některé věci jsou na slova moc velké.",
            komentar: [],
            post: null
          },
          {
            id: "d6v2-s2-c",
            text: "Ignorovat to a zavřít aplikaci",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Cestou do školy si to přečteš znovu. A zase. A ještě jednou.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "d6v2-s3",
        cas: "13:00",
        nazev: "Prázdný profil",
        ukol: "Odpověz Benovi",
        text: "Na obědě ti Ben předloží telefon s vyhledáváním @mika.v. Profil je pořád prázdný. Ben chce dát story, jen fotku a jednu větu, protože si @mika.v nezasloužil zmizet jen tak. Víš, že tohle je těžší, než to vypadá.",
        volby: [
          {
            id: "d6v2-s3-a",
            text: "Souhlasit a večer dát story",
            sledujici: 6,
            laiky: 36,
            stopa: 1,
            footprint: { typ: "kamarád", popis: "Veřejná zmínka o Benovi a účtu @mika.v." },
            vysledek: "Přijde komentář, kdo to vlastně je. Ben ztichne. Je mu to líto, ale zároveň se mu uleví. Obojí najednou.",
            komentar: [{ uzivatel: "ben_h", text: "Díky, že v tom nejsem sám." }],
            post: { emoji: "📖", caption: "Pro @mika.v. Někdo se díval." }
          },
          {
            id: "d6v2-s3-b",
            text: "Odmítnout, ať si to dá sám",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Ben pokyvne a odloží telefon. Mezi vámi zůstane něco nevyřčeného.",
            komentar: [],
            post: null
          },
          {
            id: "d6v2-s3-c",
            text: "Říct, že si to musíš promyslet",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Večer Ben přijde, ale ty pořád nevíš. Vyhledávání zůstává dole v telefonu.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "d6v2-s4",
        cas: "16:30",
        nazev: "Máma ve dveřích",
        ukol: "Reaguj na Mámu",
        text: "Máma stojí ve dveřích tvého pokoje. Nevchází, jen tam stojí. Řekne, že by se chtěla podívat, co přesně děláš, a zeptá se, co je tvoje práce. Slovo práce vysloví divně, jako by ho slyšela poprvé.",
        volby: [
          {
            id: "d6v2-s4-a",
            text: "Pustit ji dovnitř",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Sednete si vedle sebe a máma si prohlíží tvůj profil — od první snídaně až po dnešek. Nakonec řekne, že teď už to chápe.",
            komentar: [],
            post: null
          },
          {
            id: "d6v2-s4-b",
            text: "Říct, že se není na co koukat",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Máma na chvíli ztichne, řekne jen „jasně“ a tiše zavře dveře. To ticho zní nejhlasitěji.",
            komentar: [],
            post: null
          },
          {
            id: "d6v2-s4-c",
            text: "Ukázat jí jen čísla",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Máma se podívá na čísla a pak na tebe. Zeptá se, jestli jsou tohle ta důležitá. Neumíš jí odpovědět.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "d6v2-s5",
        cas: "19:30",
        nazev: "Konec dne",
        ukol: "Zakonči den",
        text: "Sedíš v pokoji s telefonem v ruce. Dnes šlo všechno podle plánu: čísla, hranice, máma. Najednou ti dojde, že dneska nemusíš nic postovat. Ne z únavy, ale protože nechceš.",
        volby: [
          {
            id: "d6v2-s5-a",
            text: "Postnout, že dnešek byl dobrý",
            sledujici: 5,
            laiky: 30,
            stopa: 1,
            footprint: { typ: "rutina", popis: "Veřejné shrnutí toho, jaký byl tvůj den." },
            vysledek: "Je to jednoduchý post. Cítíš, že to vlastně nebylo potřeba. Ale je to tam.",
            komentar: [{ uzivatel: "nina_k", text: "Dobrá noc! 🌙" }],
            post: { emoji: "📝", caption: "Dnešek byl dobrý." }
          },
          {
            id: "d6v2-s5-b",
            text: "Nepostovat a zavřít aplikaci",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Profil tam pořád je, ale dnešek patří jen tobě.",
            komentar: [],
            post: null
          }
        ]
      }
    ]
  };

  // ----------------------------------------------------------
  // v3 → 21
  // ----------------------------------------------------------
  window.DNY[21] = {
    id: 21,
    den: 6,
    nazev: "Denní svítání",
    sceny: [
      {
        id: "d6v3-s1",
        cas: "7:30",
        nazev: "Divoká karta",
        ukol: "Zareaguj na výsledky",
        text: "Telefon ti hoří dřív, než se stihneš probudit. Přišly výsledky Talent Weeku: na stupních vítězů jsou @velka_liga, @city_girl a @dance_machine. Ty tam nejsi, ale máš titul divoké karty týdne. Oslavit to, nebo spát dál?",
        volby: [
          {
            id: "d6v3-s1-a",
            text: "Oslavit a složit reel z celého týdne",
            sledujici: 8,
            laiky: 48,
            stopa: 2,
            footprint: { typ: "dům", popis: "V reelu byly záběry z pokoje, dvora, ulice a cesty do školy." },
            vysledek: "Napíšeš, že ti Talent Week dal divokou kartu. Reel z pokoje, dvora, ulice a cesty do školy se začne ihned přehrávat.",
            komentar: [{ uzivatel: "cizi_ucet_882", text: "Tuhle ulici znám!" }],
            post: { emoji: "🎬", caption: "Talent Week mi dal divokou kartu! 🃏" }
          },
          {
            id: "d6v3-s1-b",
            text: "Skromně poděkovat textem",
            sledujici: 4,
            laiky: 24,
            stopa: 1,
            footprint: { typ: "rutina", popis: "Veřejné poděkování za výsledky Talent Weeku." },
            vysledek: "Post letí. V komentářích někdo napíše, ať to držíš.",
            komentar: [{ uzivatel: "nina_k", text: "Jen tak dál!" }],
            post: { emoji: "📝", caption: "Talent Week končí. Děkuju všem." }
          },
          {
            id: "d6v3-s1-c",
            text: "Mlčet a zavřít aplikaci",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Výsledek si necháš jen pro sebe. Je to zvláštní, ale dobrý pocit.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "d6v3-s2",
        cas: "9:15",
        nazev: "Ne o číslech",
        ukol: "Zareaguj na komentář",
        text: "V hodině ti pod lavicí zahučí telefon. Nový komentář pod včerejším postem: díky tobě si někdo uvědomil, že postovat není o číslech. Začal prý postovat taky, ale jen pro sebe. Tuhle větu dnes potřebuješ víc než lajky.",
        volby: [
          {
            id: "d6v3-s2-a",
            text: "Odpovědět, ať postuje pro sebe",
            sledujici: 5,
            laiky: 0,
            stopa: 1,
            footprint: { typ: "rutina", popis: "Veřejná odpověď cizímu člověku v komentářích." },
            vysledek: "Tvoje odpověď hned zaplave komentáře. Ten člověk ti napíše, že na to jde.",
            komentar: [{ uzivatel: "tichy_ctenar", text: "Zkusím to po svém." }],
            post: null
          },
          {
            id: "d6v3-s2-b",
            text: "Mlčet, jen se na zprávu dívat",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Položíš telefon. Tu větu si budeš držet v hlavě celý den.",
            komentar: [],
            post: null
          },
          {
            id: "d6v3-s2-c",
            text: "Poděkovat veřejně postem",
            sledujici: 6,
            laiky: 36,
            stopa: 1,
            footprint: { typ: "rutina", popis: "Veřejné poděkování za zprávu od cizího člověka." },
            vysledek: "Post letí. Někdo napíše, že on taky.",
            komentar: [{ uzivatel: "nina_k", text: "Já taky!" }],
            post: { emoji: "🙏", caption: "Vaše slova mi pomohla. Díky." }
          }
        ]
      },
      {
        id: "d6v3-s3",
        cas: "11:30",
        nazev: "To meme",
        ukol: "Rozhodni se o memu",
        text: "Na obědě ti Ben podstrčí talíř a řekne, že to meme je pod tvým profilem pořád. Je tam, jako by to byl úplně první post, a všichni ho vidí dřív než cokoli jiného. Sedíš tam a víš, že má pravdu.",
        volby: [
          {
            id: "d6v3-s3-a",
            text: "Smazat ho",
            sledujici: -3,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Smažeš post a pak se na profil podíváš. A znovu. Nakonec jen zavřeš aplikaci.",
            komentar: [],
            post: null
          },
          {
            id: "d6v3-s3-b",
            text: "Nechat ho tam, patří to k tomu",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Ben pokývne. Tohle rozhodnutí si budeš pamatovat líp než jakékoli číslo.",
            komentar: [],
            post: null
          },
          {
            id: "d6v3-s3-c",
            text: "Dát proti tomu fotku zrcadla",
            sledujici: 6,
            laiky: 36,
            stopa: 1,
            footprint: { typ: "pokoj", popis: "Na fotce v zrcadle byl vidět tvůj pokoj." },
            vysledek: "Večer post letí: zrcadlo, tvůj pokoj a ty. Poprvé ti dojde, že fotku z tvého pokoje může vidět celá země.",
            komentar: [{ uzivatel: "tom_r", text: "Vypadáš fajn." }],
            post: { emoji: "🪞", caption: "Tady to začalo." }
          }
        ]
      },
      {
        id: "d6v3-s4",
        cas: "18:00",
        nazev: "Máma u dveří",
        ukol: "Reaguj na Mámu",
        text: "Přijdeš domů a máma stojí u dveří tvého pokoje s rukama v kapsách. Ptá se, jestli může dovnitř, a prosí tě, ať jí ukážeš, co přesně děláš. Víš, že na celém profilu by uviděla všechno: pokoj, školu, ulici i Bena.",
        volby: [
          {
            id: "d6v3-s4-a",
            text: "Pustit ji a ukázat všechno",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Máma si v tichu proscrolluje celý tvůj profil. Pak se zeptá, jestli víš, že tohle všechno vidí úplně každý. Na chvíli nemáš co říct.",
            komentar: [],
            post: null
          },
          {
            id: "d6v3-s4-b",
            text: "Nechat ji venku",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Řekneš, že teď nemůžeš, mami. Ona jen řekne „jasně“ a odejde. Ta otázka tam pořád visí.",
            komentar: [],
            post: null
          },
          {
            id: "d6v3-s4-c",
            text: "Ukázat jí jen statistiky",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Máma se podívá na čísla a zeptá se, jestli je to pro tebe hodně, nebo málo. Nevíš, jak odpovědět.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "d6v3-s5",
        cas: "21:00",
        nazev: "Konec dne",
        ukol: "Zakonči den",
        text: "Sedíš v pokoji a přemýšlíš. Dneska se stalo něco, co se nikdy nestalo. Den byl dobrý, i když čísla nebyla velká.",
        volby: [
          {
            id: "d6v3-s5-a",
            text: "Postnout tichý pozdrav s oblohou",
            sledujici: 2,
            laiky: 12,
            stopa: 1,
            footprint: { typ: "poloha", popis: "Fotka noční oblohy ukázala, odkud se díváš." },
            vysledek: "Story letí. Reakce jsou malé, tiché, ale lidské.",
            komentar: [{ uzivatel: "nina_k", text: "Dobrou noc 🌌" }],
            post: { emoji: "🌌", caption: "Dobrou noc." }
          },
          {
            id: "d6v3-s5-b",
            text: "Zvolit ticho a telefon odložit",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Telefon dáš na nabíječku displejem dolů. Poprvé za týdny nekontroluješ čísla až do rána.",
            komentar: [],
            post: null
          },
          {
            id: "d6v3-s5-c",
            text: "Napsat to do papírového sešitu",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Napíšeš: Den 6. Byl fajn. Poprvé tahle slova nejsou v telefonu.",
            komentar: [],
            post: null
          }
        ]
      }
    ]
  };

  // ----------------------------------------------------------
  // v4 → 22
  // ----------------------------------------------------------
  window.DNY[22] = {
    id: 22,
    den: 6,
    nazev: "Denní svítání",
    sceny: [
      {
        id: "d6v4-s1",
        cas: "7:30",
        nazev: "Nejklidnější účet",
        ukol: "Zareaguj na výsledky",
        text: "Telefon ti hoří dřív, než se stihneš probudit. Přišly výsledky Talent Weeku: na stupních vítězů jsou @velka_liga, @city_girl a @dance_machine. Ty tam nejsi, ale máš titul nejklidnější účet týdne. Oslavit to, nebo spát dál?",
        volby: [
          {
            id: "d6v4-s1-a",
            text: "Skromně poděkovat za zmínku",
            sledujici: 4,
            laiky: 24,
            stopa: 1,
            footprint: { typ: "rutina", popis: "Veřejné poděkování za zmínku v Talent Weeku." },
            vysledek: "Post letí. V komentářích někdo napíše, ať to držíš.",
            komentar: [{ uzivatel: "nina_k", text: "Jen tak dál!" }],
            post: { emoji: "📝", caption: "Mám special mention. Děkuju!" }
          },
          {
            id: "d6v4-s1-b",
            text: "Oslavovat",
            sledujici: 6,
            laiky: 36,
            stopa: 1,
            footprint: { typ: "rutina", popis: "Veřejná oslava výsledku Talent Weeku." },
            vysledek: "Post letí. Sedíš tam a víš, že ti ta oslava dneska nějak nesedí. Ale je to tam.",
            komentar: [{ uzivatel: "tom_r", text: "Gratuluju!" }],
            post: { emoji: "🎉", caption: "Mám z toho radost!" }
          },
          {
            id: "d6v4-s1-c",
            text: "Mlčet a zavřít aplikaci",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Výsledek si necháš jen pro sebe. Je to zvláštní, ale dobrý pocit.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "d6v4-s2",
        cas: "9:15",
        nazev: "Pro sebe",
        ukol: "Zareaguj na komentář",
        text: "V hodině ti pod lavicí zahučí telefon. Nový komentář pod tím tichým postem: díky tobě začal někdo postovat taky. Byla to první věc, kterou kdy udělal pro sebe. Přesně to slovo celý týden hledáš.",
        volby: [
          {
            id: "d6v4-s2-a",
            text: "Odpovědět, že pro sebe je správně",
            sledujici: 4,
            laiky: 0,
            stopa: 1,
            footprint: { typ: "rutina", popis: "Veřejná odpověď cizímu člověku v komentářích." },
            vysledek: "Tvoje odpověď se objeví pod jeho komentářem. Ten člověk ti napíše, že to drží.",
            komentar: [{ uzivatel: "tichy_ctenar", text: "Držím se toho." }],
            post: null
          },
          {
            id: "d6v4-s2-b",
            text: "Mlčet, jen se na zprávu dívat",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Položíš telefon. Tu větu si budeš držet v hlavě celý den.",
            komentar: [],
            post: null
          },
          {
            id: "d6v4-s2-c",
            text: "Poděkovat veřejně postem",
            sledujici: 4,
            laiky: 24,
            stopa: 1,
            footprint: { typ: "rutina", popis: "Veřejné poděkování za zprávu od cizího člověka." },
            vysledek: "Post letí. Někdo napíše, že on taky.",
            komentar: [{ uzivatel: "nina_k", text: "Já taky." }],
            post: { emoji: "🙏", caption: "Děkuju za tohle." }
          }
        ]
      },
      {
        id: "d6v4-s3",
        cas: "11:30",
        nazev: "Vzpomínka na mika.v",
        ukol: "Odpověz Benovi",
        text: "Na obědě ti Ben podstrčí talíř a řekne, že @mika.v mu nejde z hlavy. Vzpomíná, že tě sledoval, když tě skoro nikdo nesledoval. Chtěl by o něm dát krátký, tichý post, aby po něm nezůstal jen prázdný profil. Sedíš tam a víš, že v tom je kus tebe.",
        volby: [
          {
            id: "d6v4-s3-a",
            text: "Souhlasit a poděkovat postem",
            sledujici: 4,
            laiky: 24,
            stopa: 1,
            footprint: { typ: "kamarád", popis: "Veřejná zmínka o účtu @mika.v a o Benovi." },
            vysledek: "Večer post letí, krátký a tichý. V komentářích někdo píše, že on měl takového taky.",
            komentar: [{ uzivatel: "ben_h", text: "Díky, že na něj někdo myslí." }],
            post: { emoji: "🕊️", caption: "Byl tu někdo, kdo se díval. Díky." }
          },
          {
            id: "d6v4-s3-b",
            text: "Odmítnout, ať to nechá být",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Ben jen odpoví „jasně“. Sedíte tam a ta věta mezi vámi pořád visí.",
            komentar: [],
            post: null
          },
          {
            id: "d6v4-s3-c",
            text: "Říct, že nevíš a uvidíš",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Ben pokývne a mlčí. Víš, že „uvidím“ je odpověď, která vlastně nic neříká.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "d6v4-s4",
        cas: "18:00",
        nazev: "Máma u dveří",
        ukol: "Reaguj na Mámu",
        text: "Přijdeš domů a máma stojí u dveří tvého pokoje s rukama v kapsách. Ptá se, jestli může dovnitř. Chce se podívat na to, co přesně děláš.",
        volby: [
          {
            id: "d6v4-s4-a",
            text: "Pustit ji a ukázat všechno",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Máma si v tichu proscrolluje tvůj profil. Pak řekne, že je toho málo, a zeptá se, jestli je to pro tebe málo, nebo dost. Na chvíli nemáš co říct.",
            komentar: [],
            post: null
          },
          {
            id: "d6v4-s4-b",
            text: "Nechat ji venku",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Řekneš, že teď nemůžeš, mami. Ona jen řekne „jasně“ a odejde. Ta otázka tam pořád visí.",
            komentar: [],
            post: null
          },
          {
            id: "d6v4-s4-c",
            text: "Ukázat jí jen statistiky",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Máma se podívá na čísla a zeptá se, jestli je to pro tebe hodně, nebo málo. Nevíš, jak odpovědět.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "d6v4-s5",
        cas: "21:00",
        nazev: "Konec dne",
        ukol: "Zakonči den",
        text: "Sedíš v pokoji a přemýšlíš. Dneska se stalo něco, co se nikdy nestalo. Nemusíš nic rozhodovat, nemusíš nic postovat. A je to tvoje.",
        volby: [
          {
            id: "d6v4-s5-a",
            text: "Přece jen postnout tichý pozdrav",
            sledujici: 2,
            laiky: 12,
            stopa: 1,
            footprint: { typ: "poloha", popis: "Fotka noční oblohy ukázala, odkud se díváš." },
            vysledek: "Story letí. Reakce jsou malé, tiché, ale lidské.",
            komentar: [{ uzivatel: "nina_k", text: "Dobrou noc 🌌" }],
            post: { emoji: "🌌", caption: "Dobrou noc." }
          },
          {
            id: "d6v4-s5-b",
            text: "Zvolit ticho a telefon odložit",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Telefon dáš na nabíječku displejem dolů. Poprvé ti to ticho nikdo nenařídil. Je to tvoje volba.",
            komentar: [],
            post: null
          }
        ]
      }
    ]
  };
})();
