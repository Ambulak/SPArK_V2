/* ============================================================
   Den 5 „Všechno se otáčí“ — čtyři verze (DNY 15–18)
   v1→15 · v2→16 · v3→17 · v4→18
   Formát scén viz data.js. Dopady voleb (sledujici, stopa) jsou skryté.
   ============================================================ */
(function () {
  window.DNY = window.DNY || {};

  /* ---------- VERZE 1 (id 15): nejpopulárnější ---------- */
  window.DNY[15] = {
    id: 15, den: 5, nazev: "Všechno se otáčí",
    sceny: [
      {
        id: "d5v1-s1", cas: "7:30", nazev: "Starý post letí", ukol: "Zareaguj na starý post",
        text: "Ležíš v posteli a hned sáhneš po mobilu. Tvůj úplně první post, ta snídaně z prvního rána, má najednou 10 000 zhlédnutí. V komentářích se píše: „Tak tady to začalo? Byl jsi už tehdy!“ Lidé se ptají, kde jsi byl všechny ty dny.",
        volby: [
          {
            id: "d5v1-s1-a", text: "Poděkovat: „Tady to začalo“",
            sledujici: 15, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Odpovíš na komentáře a post znovu nabere rychlost. Lidé začnou procházet tvůj profil od začátku.",
            komentar: [{ uzivatel: "tereza_k", text: "Tu snídani si pamatuju!" }],
            post: null
          },
          {
            id: "d5v1-s1-b", text: "Ignorovat a odložit telefon",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Na oběd se podíváš znovu a zhlédnutí jsou ještě výš. Srdce ti buší z postu, na který jsi skoro zapomněl.",
            komentar: [],
            post: null
          },
          {
            id: "d5v1-s1-c", text: "Postnout video „Od croissantu až sem“",
            sledujici: 20, laiky: 120, stopa: 1,
            footprint: { typ: "rutina", popis: "Sestříhal jsi video ze svého prvního dne i z dneška." },
            vysledek: "Večer sestříháš záběry z prvního dne a z dneška. Pod videem je komentář, který si přečteš desetkrát.",
            komentar: [{ uzivatel: "tereza_k", text: "Jsem s tebou od prvního dne." }],
            post: { emoji: "🎬", caption: "Od croissantu až sem." }
          }
        ]
      },
      {
        id: "d5v1-s2", cas: "9:00", nazev: "Prázdný profil", ukol: "Odpověz Benovi",
        text: "V hlučné školní chodbě tě dohoní Ben. Mluví skoro šeptem: „Co je s @mika.v?“ Ukáže ti jeho profil, je úplně prázdný. „Prostě zmizel. Bez slova. Nevíš nic?“ Ty víš, že ti ten účet napsal poslední zprávu.",
        volby: [
          {
            id: "d5v1-s2-a", text: "Popřít: „Nevím nic“",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Podíváš se jinam. Ben řekne „Jasně“, ale v jeho hlase je znát, že ti nevěří.",
            komentar: [], post: null
          },
          {
            id: "d5v1-s2-b", text: "Přiznat: „Mluvili jsme, nevím, co se stalo“",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Ben ztichne a zeptá se, jestli se tě na něco divného ptal. Nevíš, jestli ses mu právě ulevil, nebo se máš začít bát.",
            komentar: [], post: null
          },
          {
            id: "d5v1-s2-c", text: "Mlčet",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Ben se podívá na telefon, pak na tebe. „Okay, tady to nechám.“ Ale vidíš, že na to nezapomene.",
            komentar: [], post: null
          }
        ]
      },
      {
        id: "d5v1-s3", cas: "12:30", nazev: "Finále Talent Weeku", ukol: "Vyber finální post",
        text: "Sedíš na obědě a Talent Week vrcholí. Dnešní poslední post rozhodne o vítězi celého týdne. Všichni kolem chystají něco velkolepého. Máš nejlepší čísla, ale to nic nezaručuje.",
        volby: [
          {
            id: "d5v1-s3-a", text: "Velké finále: video z celého dne",
            sledujici: 25, laiky: 150, stopa: 2,
            footprint: { typ: "rutina", popis: "Ukázal jsi celý svůj den: ráno, školu, Bena i cestu domů." },
            vysledek: "V 18:00 pustíš 60vteřinové video z celého dne. Lajky se sypou a týden vyhráváš.",
            komentar: [{ uzivatel: "ben_h", text: "Tohle jsem tam fakt nečekal!" }],
            post: { emoji: "🎥", caption: "Můj den: ráno, škola, Ben, oběd, cesta domů." }
          },
          {
            id: "d5v1-s3-b", text: "Tiché finále: fotka oblohy a „Díky“",
            sledujici: 8, laiky: 48, stopa: 1,
            footprint: { typ: "poloha", popis: "Ukázal jsi, jak vypadá obloha nad tvým městem." },
            vysledek: "V 18:00 postneš fotku oblohy s krátkým textem. Je to míň než ostatní, ale každé srdíčko působí opravdově.",
            komentar: [{ uzivatel: "tereza_k", text: "Kdo tohle vlastně je?" }],
            post: { emoji: "🌤️", caption: "Díky." }
          },
          {
            id: "d5v1-s3-c", text: "Žádný post",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Díváš se z boku, jak ostatní bojují. Končíš druhý, ale tvůj profil zůstává v klidu.",
            komentar: [], post: null
          }
        ]
      },
      {
        id: "d5v1-s4", cas: "16:00", nazev: "Nabídka Partnera", ukol: "Rozhodni o nabídce",
        text: "V hodině ti v kapse zahučí telefon. SPARKGRAM: „Gratulujeme! Na základě tvých čísel ti nabízíme status SPARKGRAM Partner. Přijímáš?“ To slovo zní nějak těžce, jako oficiální razítko na tvém životě.",
        volby: [
          {
            id: "d5v1-s4-a", text: "Přijmout",
            sledujici: 15, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Na profilu se objeví oficiální odznak. Ben si hned vyfotí tvoji obrazovku a pošle ji do party.",
            komentar: [{ uzivatel: "ben_h", text: "Kámo, ty seš partner!" }],
            post: null
          },
          {
            id: "d5v1-s4-b", text: "Váhat: „Přemyslím si to do zítra“",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Zpráva tam zůstává a ty se na ni díváš pořád dokola. Zní jako otázka, na kterou nejsi připravený.",
            komentar: [], post: null
          },
          {
            id: "d5v1-s4-c", text: "Odmítnout: „Nepotřebuju razítko“",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "„Díky, ale ne.“ Je ticho a pak přijde podivná lehkost smíšená se strachem. Obojí zároveň.",
            komentar: [], post: null
          }
        ]
      },
      {
        id: "d5v1-s5", cas: "19:45", nazev: "Jen o lajcích?", ukol: "Odpověz na otázku",
        text: "Jsi ve svém pokoji a na obrazovce svítí čísla. Díváš se na svůj profil. Sedm dní postů: croissant, outfit, škola, Ben, maminka, @mika.v. A poprvé se ptáš, jestli je tohle celé jen o lajcích.",
        volby: [
          {
            id: "d5v1-s5-a", text: "Postnout: „Jo, je to o lajcích“",
            sledujici: 10, laiky: 60, stopa: 1,
            footprint: { typ: "rutina", popis: "Veřejně jsi napsal, jak přemýšlíš o sdílení." },
            vysledek: "Post letí. Nevíš, jestli to byla odpověď, nebo jen únik.",
            komentar: [{ uzivatel: "tereza_k", text: "Upřímný. Respekt." }],
            post: { emoji: "💬", caption: "Jo, je to o lajcích." }
          },
          {
            id: "d5v1-s5-b", text: "Odpověď nepostovat",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Otázka v tobě zůstane. Některé otázky prostě musí zůstat jen v tobě.",
            komentar: [], post: null
          },
          {
            id: "d5v1-s5-c", text: "Napsat si do deníku",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Vezmeš pero a papír a napíšeš tři řádky. Poprvé máš pocit, že děláš něco, co nikdo jiný neuvidí.",
            komentar: [], post: null
          }
        ]
      }
    ]
  };

  /* ---------- VERZE 2 (id 16): populární, hlídá hranice ---------- */
  window.DNY[16] = {
    id: 16, den: 5, nazev: "Všechno se otáčí",
    sceny: [
      {
        id: "d5v2-s1", cas: "7:15", nazev: "Starý výhled z okna", ukol: "Zareaguj na starý post",
        text: "Probudíš se a ruka sama sáhne po telefonu. Tvůj starý post s výhledem z okna z druhého dne má 8 000 zhlédnutí. Někdo píše: „Tohle jsi ty? Mysleli jsme, že jsi jiný.“ Okno, ulice, dům naproti. Tohle je víc, než jsi chtěl ukázat.",
        volby: [
          {
            id: "d5v2-s1-a", text: "Odpovědět: „Ano. A už bych to nepostoval“",
            sledujici: 10, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Komentáře se pomalu mění. Někdo napíše: „Respekt, že to říkáš.“",
            komentar: [{ uzivatel: "tereza_k", text: "Respekt, že to říkáš." }],
            post: null
          },
          {
            id: "d5v2-s1-b", text: "Nechat ticho",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Odložíš telefon. Na oběd se podíváš znovu a zhlédnutí jsou ještě výš. Srdce ti buší z postu, na který jsi zapomněl.",
            komentar: [], post: null
          },
          {
            id: "d5v2-s1-c", text: "Poděkovat a odvést pozornost jinam",
            sledujici: 12, laiky: 72, stopa: 1,
            footprint: { typ: "rutina", popis: "Veřejně jsi odpověděl lidem pod svým starým postem." },
            vysledek: "Post nabere rychlost a pozornost se přesune od starého k novému.",
            komentar: [{ uzivatel: "ben_h", text: "Chytrý tah." }],
            post: { emoji: "💬", caption: "Díky, že jste to viděli. Teď koukněte na dnešek." }
          }
        ]
      },
      {
        id: "d5v2-s2", cas: "9:00", nazev: "Prázdný profil", ukol: "Odpověz Benovi",
        text: "V hlučné školní chodbě tě dohoní Ben a mluví tiše: „Co je s @mika.v?“ Ukáže ti jeho prázdný profil. „Prostě zmizel. Bez slova. Nevíš nic?“ Ty víš, že ti ten účet napsal poslední zprávu.",
        volby: [
          {
            id: "d5v2-s2-a", text: "Popřít: „Nevím nic“",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Ben se na tebe chvíli dívá a řekne „Jasně“. V jeho hlase je znát, že ti nevěří.",
            komentar: [], post: null
          },
          {
            id: "d5v2-s2-b", text: "Přiznat: „Mluvili jsme, nevím, co se stalo“",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Ben na dlouhou chvíli ztichne a zeptá se, jestli se tě na něco divného ptal. Nevíš, jestli ses mu právě ulevil, nebo se máš začít bát.",
            komentar: [], post: null
          },
          {
            id: "d5v2-s2-c", text: "Mlčet",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Ben se podívá na telefon, pak na tebe. „Okay, tady to nechám.“ Ale vidíš, že na to nezapomene.",
            komentar: [], post: null
          }
        ]
      },
      {
        id: "d5v2-s3", cas: "12:30", nazev: "Finále Talent Weeku", ukol: "Vyber finální post",
        text: "Sedíš na obědě. Talent Week má poslední den a poslední post rozhodne o vítězi týdne. Všichni kolem chystají něco velkolepého. A ty víš, co uděláš. Nebo ne.",
        volby: [
          {
            id: "d5v2-s3-a", text: "Ukázat víc: selfie s Benem a partou",
            sledujici: 25, laiky: 150, stopa: 2,
            footprint: { typ: "kamarád", popis: "Ukázal jsi sebe, Bena a celou partu na jedné fotce." },
            vysledek: "V 18:00 postneš fotku a lajky se sypou. Týden vyhráváš, ale něco ti říká, že jsi ukázal víc, než jsi chtěl.",
            komentar: [{ uzivatel: "ben_h", text: "Ta parta! Vyhráli jsme!" }],
            post: { emoji: "🤳", caption: "Parta v plné sestavě." }
          },
          {
            id: "d5v2-s3-b", text: "Držet hranici: fotka oblohy a „Díky“",
            sledujici: 8, laiky: 48, stopa: 1,
            footprint: { typ: "poloha", popis: "Ukázal jsi, jak vypadá obloha nad tvým městem." },
            vysledek: "V 18:00 postneš fotku oblohy. Je to míň než ostatní a končíš druhý, ale tvůj profil zůstává čistý.",
            komentar: [{ uzivatel: "tereza_k", text: "Klid a krása." }],
            post: { emoji: "🌤️", caption: "Díky." }
          },
          {
            id: "d5v2-s3-c", text: "Ticho: žádný post",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Končíš na třetím místě. Díváš se z boku a víš, že tohle je tvoje hra.",
            komentar: [], post: null
          }
        ]
      },
      {
        id: "d5v2-s4", cas: "16:00", nazev: "Nabídka Partnera", ukol: "Rozhodni o nabídce",
        text: "V hodině ti v kapse zahučí telefon. SPARKGRAM: „Gratulujeme! Na základě tvých čísel ti nabízíme status SPARKGRAM Partner. Přijímáš?“ Zní to jako razítko. A razítko znamená víc pozornosti, tedy i víc otázek.",
        volby: [
          {
            id: "d5v2-s4-a", text: "Přijmout",
            sledujici: 15, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Na profilu se objeví oficiální odznak. Sedíš a víš, že tohle je start něčeho nového.",
            komentar: [], post: null
          },
          {
            id: "d5v2-s4-b", text: "Váhat: „Přemyslím si to do zítra“",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Zpráva tam zůstává a ty se na ni díváš pořád dokola. Zní jako otázka, na kterou nejsi připravený.",
            komentar: [], post: null
          },
          {
            id: "d5v2-s4-c", text: "Odmítnout: „Nepotřebuju razítko“",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "„Díky, ale ne.“ Je ticho a pak přijde podivná lehkost smíšená se strachem. Obojí zároveň.",
            komentar: [], post: null
          }
        ]
      },
      {
        id: "d5v2-s5", cas: "19:30", nazev: "Čtyřikrát ne", ukol: "Zakonči den",
        text: "Jsi ve svém pokoji a díváš se na telefon. Dnes jsi řekl „ne“ čtyřikrát. A poprvé v životě se ptáš, jestli to za to stojí. Odpověď přichází pomalu.",
        volby: [
          {
            id: "d5v2-s5-a", text: "Postnout: „Dnešek byl o hranicích“",
            sledujici: 10, laiky: 60, stopa: 1,
            footprint: { typ: "rutina", popis: "Veřejně jsi napsal, jak dnes řešíš hranice." },
            vysledek: "Post nabere rychlost a ty víš, že je to pravda.",
            komentar: [{ uzivatel: "tereza_k", text: "Respekt. Nikdo to nedělá." }],
            post: { emoji: "✋", caption: "Dnešek byl o hranicích." }
          },
          {
            id: "d5v2-s5-b", text: "Ticho, dnes už stačilo",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Telefon do nabíječky, měsíc za oknem a ticho. Pak přijde spánek.",
            komentar: [], post: null
          },
          {
            id: "d5v2-s5-c", text: "Jít spát",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Oči se ti zavírají a uvědomíš si, že se těšíš na to, co přijde.",
            komentar: [], post: null
          }
        ]
      }
    ]
  };

  /* ---------- VERZE 3 (id 17): aktivní, bez úspěchu ---------- */
  window.DNY[17] = {
    id: 17, den: 5, nazev: "Všechno se otáčí",
    sceny: [
      {
        id: "d5v3-s1", cas: "7:15", nazev: "Cesta do školy", ukol: "Zareaguj na starý post",
        text: "Ležíš v posteli a ruka sama sáhne po telefonu. Starý post, kde vycházíš z domu, má 5 000 zhlédnutí. Komentáře jsou úplně jiné než dřív: „tohle je ale upřímný“, „já taky chodím pěšky, tak to chápu“. Stejná fotka, ale lidé najednou vidí někoho jiného.",
        volby: [
          {
            id: "d5v3-s1-a", text: "Poděkovat každému zvlášť",
            sledujici: 6, laiky: 0, stopa: 1,
            footprint: { typ: "rutina", popis: "Veřejně jsi odpovídal lidem pod svým starým postem." },
            vysledek: "Odpovídáš jednomu po druhém. Pak sedíš s teplým pocitem, který si neumíš vysvětlit.",
            komentar: [{ uzivatel: "tereza_k", text: "Tohle je fakt milé." }],
            post: null
          },
          {
            id: "d5v3-s1-b", text: "Nechat ticho a jen se dívat",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Odložíš telefon. Na oběd se podíváš znovu a zhlédnutí přibylo. Srdce ti buší, ale tentokrát jinak.",
            komentar: [], post: null
          },
          {
            id: "d5v3-s1-c", text: "Postnout: „Nevím, co se děje, ale díky“",
            sledujici: 8, laiky: 48, stopa: 1,
            footprint: { typ: "rutina", popis: "Napsal jsi veřejný vzkaz lidem, kteří se vrátili k tvému starému postu." },
            vysledek: "Post letí a pod ním se objeví krátký komentář. Zahřeje tě.",
            komentar: [{ uzivatel: "ben_h", text: "Drž to." }],
            post: { emoji: "🙏", caption: "Nevím, co se děje, ale díky." }
          }
        ]
      },
      {
        id: "d5v3-s2", cas: "10:00", nazev: "Prázdný profil", ukol: "Odpověz Benovi",
        text: "Na svačině se Ben podívá do telefonu a tvář mu ztuhne. „Ten @mika.v, co ti psal o collabu. Pojď se podívat.“ Profil je prázdný, žádné posty ani story. Jen jméno a šedá obrazovka tam, kde ještě včera byl velký účet. „Co to s ním je?“",
        volby: [
          {
            id: "d5v3-s2-a", text: "Popřít: „Kdo to je? Já ho neznám“",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Ben se podívá a mlčí. A ty víš, že to nebyla pravda.",
            komentar: [], post: null
          },
          {
            id: "d5v3-s2-b", text: "Přiznat: „Včera jsme se domluvili, dneska nic“",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Ben řekne: „Tak to je divný.“ Sedíte spolu a díváte se na profil, který ráno ještě existoval.",
            komentar: [], post: null
          },
          {
            id: "d5v3-s2-c", text: "Mlčet",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Ben to nechá být. Ale ten pohled si odnesete oba.",
            komentar: [], post: null
          }
        ]
      },
      {
        id: "d5v3-s3", cas: "15:00", nazev: "Konec Talent Weeku", ukol: "Vyber závěrečný post",
        text: "Stojíš na školním dvoře. Talent Week má poslední hodinu a poslední post. Pět dní za tebou: meme, ticho a dnešní velký ohlas. Co poletí na závěr?",
        volby: [
          {
            id: "d5v3-s3-a", text: "Velký reel z celého týdne",
            sledujici: 10, laiky: 60, stopa: 2,
            footprint: { typ: "pokoj", popis: "Ukázal jsi svůj pokoj, školu i denní rutinu v jednom reelu." },
            vysledek: "Pět dní na dvanáct vteřin: pokoj, dvůr, oběd, cesta domů. Reel si lidé rychle začnou pouštět.",
            komentar: [{ uzivatel: "tereza_k", text: "Tohle jsem nečekala." }],
            post: { emoji: "🎞️", caption: "Pět dní za dvanáct vteřin." }
          },
          {
            id: "d5v3-s3-b", text: "Tichý: „TW končí. Díky těm, co zůstali“",
            sledujici: 6, laiky: 36, stopa: 1,
            footprint: { typ: "rutina", popis: "Veřejně jsi poděkoval lidem, kteří tě sledují." },
            vysledek: "Post letí a v komentářích se objeví: „už se na to těším.“ Nevíš, co se tím mění, ale něco ano.",
            komentar: [{ uzivatel: "ben_h", text: "Už se na to těším." }],
            post: { emoji: "🙌", caption: "TW končí. Díky těm, co zůstali." }
          },
          {
            id: "d5v3-s3-c", text: "Žádný post",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Zavřeš aplikaci a Talent Week skončí bez tebe. A podivně je to lehký pocit.",
            komentar: [], post: null
          }
        ]
      },
      {
        id: "d5v3-s4", cas: "17:00", nazev: "Wildcard", ukol: "Rozhodni o nabídce",
        text: "Cestou domů ti zahučí telefon. Žádný lajk, ale oznámení. SPARKGRAM: „Blahopřejeme. Na základě tvého příběhu jsi vybrán do programu SPARKGRAM Partner jako wildcard Talent Weeku. Přijímáš?“ Přečteš si to dvakrát. Ne proto, že jsi slavný, ale proto, že jsi jiný.",
        volby: [
          {
            id: "d5v3-s4-a", text: "Přijmout",
            sledujici: 10, laiky: 60, stopa: 1,
            footprint: { typ: "rutina", popis: "Oznámil jsi veřejně, že jsi se stal partnerem sítě." },
            vysledek: "Na profilu se rozsvítí malý zlatý odznak. Nevíš, jestli je to odměna, nebo past.",
            komentar: [{ uzivatel: "ben_h", text: "Zlatý odznak, no teda." }],
            post: { emoji: "🏅", caption: "Jsem SPARKGRAM Partner." }
          },
          {
            id: "d5v3-s4-b", text: "Váhat: nejdřív přečíst podmínky",
            sledujici: 5, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Přečteš je a přečteš znovu. Odpověď chceš poslat až ráno a tušíš, že ji nepošleš.",
            komentar: [], post: null
          },
          {
            id: "d5v3-s4-c", text: "Odmítnout",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "„Díky, ale ne.“ Zpráva odejde. Pak tě napadne, že jsi možná odmítl něco, co ti dávalo smysl.",
            komentar: [], post: null
          }
        ]
      },
      {
        id: "d5v3-s5", cas: "20:00", nazev: "Konec dne", ukol: "Zakonči den",
        text: "Jsi ve svém pokoji a sedíš nad číslem 7 400 zhlédnutí. Nevíš, jestli je to vítězství, nebo obyčejný den. Poprvé za tyhle týdny ti to v hlavě nesedí zle. Jak dnešek skončí?",
        volby: [
          {
            id: "d5v3-s5-a", text: "Postnout text a výhled z okna",
            sledujici: 8, laiky: 48, stopa: 2,
            footprint: { typ: "dům", popis: "Ukázal jsi výhled z okna na svou ulici." },
            vysledek: "Post letí a ty se usmíváš. Pak se na tu fotku podíváš znovu a úsměv ti zmizí.",
            komentar: [{ uzivatel: "tereza_k", text: "Krásná ulice." }],
            post: { emoji: "🪟", caption: "Tento týden mi ukázal, že nejsem sám." }
          },
          {
            id: "d5v3-s5-b", text: "Nechat ticho",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Telefon do nabíječky, měsíc za oknem a ticho. Pak přijde spánek.",
            komentar: [], post: null
          },
          {
            id: "d5v3-s5-c", text: "Jít spát",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Nastavíš budík na 6:30 a usneš s telefonem displejem dolů. Ráno je klidné.",
            komentar: [], post: null
          }
        ]
      }
    ]
  };

  /* ---------- VERZE 4 (id 18): tichý a malý ---------- */
  window.DNY[18] = {
    id: 18, den: 5, nazev: "Všechno se otáčí",
    sceny: [
      {
        id: "d5v4-s1", cas: "7:15", nazev: "Tichý post letí", ukol: "Zareaguj na komentáře",
        text: "Ležíš v posteli a ruka sama sáhne po telefonu. Tvůj jediný post z týdne, ta malá tichá fotka, má 3 000 zhlédnutí. V komentářích: „tohle je ale klidný“, „já takhle chci vypadat“, „kdo tohle vlastně je?“ Nevíš, jestli se smát, nebo si lehnout zpátky.",
        volby: [
          {
            id: "d5v4-s1-a", text: "Poděkovat každému zvlášť",
            sledujici: 6, laiky: 0, stopa: 1,
            footprint: { typ: "rutina", popis: "Veřejně jsi odpovídal lidem pod svým postem." },
            vysledek: "Odpovídáš jednomu po druhém. Pak sedíš s teplým pocitem, který si neumíš vysvětlit.",
            komentar: [{ uzivatel: "tereza_k", text: "Dík, že odpovídáš!" }],
            post: null
          },
          {
            id: "d5v4-s1-b", text: "Nechat ticho a jen se dívat",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Odložíš telefon. Na oběd se podíváš znovu a zhlédnutí přibylo. Srdce ti buší, ale klidně.",
            komentar: [], post: null
          },
          {
            id: "d5v4-s1-c", text: "Postnout jedno slovo: „dík.“",
            sledujici: 5, laiky: 30, stopa: 1,
            footprint: { typ: "rutina", popis: "Veřejně jsi poděkoval lidem pod svým postem." },
            vysledek: "Jeden post a jedno slovo. V komentářích se objeví: „i tohle je on.“",
            komentar: [{ uzivatel: "ben_h", text: "I tohle je on." }],
            post: { emoji: "🙂", caption: "dík." }
          }
        ]
      },
      {
        id: "d5v4-s2", cas: "10:00", nazev: "Prázdný profil", ukol: "Odpověz Benovi",
        text: "Na svačině se Ben podívá do telefonu a tvář mu ztuhne. „Ten @mika.v, ten velký, co tě sledoval. Pojď se podívat.“ Profil je prázdný, žádné posty ani story. Jen jméno a šedá obrazovka tam, kde ještě včera byl velký účet. „Co to s ním je?“",
        volby: [
          {
            id: "d5v4-s2-a", text: "Popřít: „Kdo to je? Já ho neznám“",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Ben se podívá a mlčí. A ty víš, že to nebyla pravda.",
            komentar: [], post: null
          },
          {
            id: "d5v4-s2-b", text: "Přiznat: „Včera mi psal, dneska nic“",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Ben řekne: „Tak to je divný.“ Sedíte spolu a díváte se na profil, který ráno ještě existoval.",
            komentar: [], post: null
          },
          {
            id: "d5v4-s2-c", text: "Mlčet",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Ben to nechá být. Ale ten pohled si odnesete oba.",
            komentar: [], post: null
          }
        ]
      },
      {
        id: "d5v4-s3", cas: "15:00", nazev: "Konec Talent Weeku", ukol: "Vyber závěrečný post",
        text: "Stojíš na školním dvoře. Talent Week má poslední hodinu. Všude kolem je hluk, videa a poslední šance. A ty máš za celý týden jediný tichý post. Co poletí na závěr?",
        volby: [
          {
            id: "d5v4-s3-a", text: "Tichý: „TW končí. Dík.“",
            sledujici: 5, laiky: 30, stopa: 1,
            footprint: { typ: "rutina", popis: "Veřejně jsi poděkoval na konci Talent Weeku." },
            vysledek: "Post letí a v komentářích se objeví: „už se na to těším.“ Nevíš, co se tím mění, ale něco ano.",
            komentar: [{ uzivatel: "tereza_k", text: "Už se na to těším." }],
            post: { emoji: "🙌", caption: "TW končí. Dík." }
          },
          {
            id: "d5v4-s3-b", text: "Větší: video cesty domů",
            sledujici: 8, laiky: 48, stopa: 1,
            footprint: { typ: "poloha", popis: "Ukázal jsi ulice na své cestě domů." },
            vysledek: "Tichá cesta, ulice, ty a tvůj stín. Někdo napíše: „tohle jsem potřeboval vidět.“",
            komentar: [{ uzivatel: "ben_h", text: "Tohle jsem potřeboval vidět." }],
            post: { emoji: "🚶", caption: "Cesta domů." }
          },
          {
            id: "d5v4-s3-c", text: "Žádný post",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Zavřeš aplikaci a Talent Week skončí bez tebe. A podivně je to lehký pocit.",
            komentar: [], post: null
          }
        ]
      },
      {
        id: "d5v4-s4", cas: "17:00", nazev: "Tichý a autentický", ukol: "Rozhodni o nabídce",
        text: "Cestou domů ti zahučí telefon. Žádný lajk, ale oznámení. SPARKGRAM: „Na základě tvého příběhu jsi vybrán do programu SPARKGRAM Partner. Důvod: tichý a autentický. Přijímáš?“ Poprvé ti někdo říká, že tvoje ticho něco znamená.",
        volby: [
          {
            id: "d5v4-s4-a", text: "Přijmout",
            sledujici: 8, laiky: 48, stopa: 1,
            footprint: { typ: "rutina", popis: "Oznámil jsi veřejně, že jsi se stal partnerem sítě." },
            vysledek: "Na profilu se rozsvítí malý zlatý odznak. Poprvé za týden se bez důvodu usměješ.",
            komentar: [{ uzivatel: "tereza_k", text: "Gratulace!" }],
            post: { emoji: "🏅", caption: "Jsem SPARKGRAM Partner." }
          },
          {
            id: "d5v4-s4-b", text: "Váhat: nejdřív přečíst podmínky",
            sledujici: 4, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Přečteš je a přečteš znovu. Odpověď chceš poslat až ráno a tušíš, že ji nepošleš.",
            komentar: [], post: null
          },
          {
            id: "d5v4-s4-c", text: "Odmítnout",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "„Díky, ale ne.“ Zpráva odejde. Pak tě napadne, že jsi odmítl něco, co ti říkalo, že jsi v pořádku, jaký jsi.",
            komentar: [], post: null
          }
        ]
      },
      {
        id: "d5v4-s5", cas: "20:00", nazev: "Konec dne", ukol: "Zakonči den",
        text: "Jsi ve svém pokoji a sedíš nad číslem 4 100 zhlédnutí. Malé číslo, nebo velké? Záleží, odkud se díváš. Poprvé za tyhle týdny ti to v hlavě nesedí zle. Jak dnešek skončí?",
        volby: [
          {
            id: "d5v4-s5-a", text: "Postnout: „den byl klidný. a to je dobře.“",
            sledujici: 3, laiky: 18, stopa: 1,
            footprint: { typ: "rutina", popis: "Veřejně jsi napsal, jaký pro tebe byl dnešní den." },
            vysledek: "Post letí a někdo napíše: „tak tohle je tenhle týden.“",
            komentar: [{ uzivatel: "ben_h", text: "Tak tohle je tenhle týden." }],
            post: { emoji: "🌙", caption: "den byl klidný. a to je dobře." }
          },
          {
            id: "d5v4-s5-b", text: "Nechat ticho",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Telefon do nabíječky, měsíc za oknem a ticho.",
            komentar: [], post: null
          },
          {
            id: "d5v4-s5-c", text: "Jít spát",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Nastavíš budík na 6:30 a usneš s telefonem displejem dolů.",
            komentar: [], post: null
          }
        ]
      }
    ]
  };
})();
