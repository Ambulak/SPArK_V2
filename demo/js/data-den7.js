/* ============================================================
   Den 7 „Co z toho zbyde" — čtyři verze (internal ID 23–26)
   23 = v1 (hvězda) · 24 = v2 (respektovaný) · 25 = v3 (velká stopa,
   malé číslo) · 26 = v4 (tichý). Závěr dne řeší jiný soubor.
   ============================================================ */
(function () {
  window.DNY = window.DNY || {};

  /* ---------------- VERZE 1 → ID 23 ---------------- */
  window.DNY[23] = {
    id: 23, den: 7, nazev: "Co z toho zbyde",
    sceny: [
      {
        id: "d7v1-s1", cas: "07:00", nazev: "Poslední probuzení", ukol: "Jak začneš poslední den?",
        text: "Sedm hodin ráno. Ležíš v posteli a zíráš do stropu. Před týdnem ses bál zveřejnit i fotku snídaně, dneska máš čísla, o kterých se ti ani nesnilo. Ruka sáhne po telefonu skoro sama.",
        volby: [
          {
            id: "d7v1-s1-a", text: "Postnout „Den 7. Stále tady“",
            sledujici: 12, laiky: 72, stopa: 1,
            footprint: { typ: "rutina", popis: "Ukázal jsi, že jsi ráno online a co děláš." },
            vysledek: "Post hned letí do světa. Lidé se v komentářích ptají, jestli je to poslední den, a ty nevíš, co odpovědět.",
            komentar: [{ uzivatel: "ben_h", text: "Poslední den? Tak to ne!" }],
            post: { emoji: "☀️", caption: "Den 7. Stále tady." }
          },
          {
            id: "d7v1-s1-b", text: "Zůstat ležet a mlčet",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Ráno si necháš jen pro sebe. Dýcháš a vnímáš ticho. Opravdu ho vnímáš.",
            komentar: []
          },
          {
            id: "d7v1-s1-c", text: "Zkusit napsat rozloučení",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Napíšeš první slovo a hned ho smažeš. Zkusíš to znovu. Nakonec jen koukáš na prázdnou obrazovku.",
            komentar: []
          }
        ]
      },
      {
        id: "d7v1-s2", cas: "07:50", nazev: "Chodba", ukol: "S kým se rozloučíš?",
        text: "Na chodbě vidíš Bena a maminku u okna. V telefonu zkoušíš vyhledat @mika.v, ale profil je pořád prázdný. Sedm dní a tolik nových lidí. Teď musíš vybrat, s kým se rozloučíš.",
        volby: [
          {
            id: "d7v1-s2-a", text: "Poděkovat Benovi",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Chytneš Bena za paži a řekneš mu: „Díky.“ Poprvé za poslední dny se usměje: „Za co?“ Neumíš odpovědět, ale oba víte, o čem je řeč.",
            komentar: []
          },
          {
            id: "d7v1-s2-b", text: "Ukázat mamince svou timeline",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "V kuchyni jí otevřeš timeline a vysvětlíš jí úplně všechno. Maminka pozorně poslouchá a na konci řekne: „Díky, že jsi mi to ukázal.“",
            komentar: []
          },
          {
            id: "d7v1-s2-c", text: "Napsat zprávu @mika.v",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Napíšeš: „Díky. Nevím, co se stalo. Jen jsem to chtěl říct.“ Profil je sice prázdný, ale zpráva tam teď je.",
            komentar: []
          }
        ]
      },
      {
        id: "d7v1-s3", cas: "12:00", nazev: "Poslední oběd", ukol: "Jaký bude poslední příspěvek?",
        text: "Poslední společný oběd. Telefon leží na stole a ty víš, že zbývá jeden poslední post před koncem. Můžeš udělat něco velkého, něco tichého, nebo prostě nic.",
        volby: [
          {
            id: "d7v1-s3-a", text: "Velké video ze sedmi dnů",
            sledujici: 20, laiky: 140, stopa: 2,
            footprint: { typ: "kamarád", popis: "Ukázal jsi v jednom videu Bena, maminku i celý svůj týden." },
            vysledek: "Šedesát vteřin, kde je všechno: snídaně, outfity, trollení, Talent Week, Ben i maminka. Lajky se sypou.",
            komentar: [{ uzivatel: "mila_k", text: "Jsem s tebou od prvního dne." }],
            post: { emoji: "🎬", caption: "Můj týden. Všechno v jednom videu." }
          },
          {
            id: "d7v1-s3-b", text: "Fotka oblohy s „Díky“",
            sledujici: 6, laiky: 36, stopa: 1,
            footprint: { typ: "poloha", popis: "Ukázal jsi oblohu z místa, kde jsi zrovna stál." },
            vysledek: "Fotka letí a lidé ji lajkují. Je to tiché, ale působí to opravdově.",
            komentar: [],
            post: { emoji: "🌤️", caption: "Díky." }
          },
          {
            id: "d7v1-s3-c", text: "Neudělat nic",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Telefon necháš na stole obrazovkou dolů. Ten poslední post, který jsi neudělal, je možná ten nejupřímnější.",
            komentar: []
          }
        ]
      },
      {
        id: "d7v1-s4", cas: "14:00", nazev: "Poslední hodina", ukol: "Co pro tebe znamená úspěch?",
        text: "Poslední hodina ve škole. Učitelka mluví, ale ty ji skoro neslyšíš. Koukáš do telefonu na čísla, která před týdnem byla nulová. Dneska se už neptáš na čísla, ale sám sebe, co pro tebe znamená úspěch.",
        volby: [
          {
            id: "d7v1-s4-a", text: "Čísla, tohle jsem chtěl",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Koukneš na čísla a pokýveš. Tohle přesně chtěl. Poprvé ti to skutečně stačí.",
            komentar: []
          },
          {
            id: "d7v1-s4-b", text: "Lidé, ne čísla",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Zavřeš telefon. Úspěch je ta chodba, kde se Ben usmál, a ta kuchyně, kde maminka řekla, že to teď chápe.",
            komentar: []
          },
          {
            id: "d7v1-s4-c", text: "Obojí zároveň",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Podíváš se na čísla a pak z okna. Čísla i lidé. Jedno bez druhého není úplně celé.",
            komentar: []
          }
        ]
      },
      {
        id: "d7v1-s5", cas: "19:45", nazev: "Poslední večer", ukol: "Jak zavřeš sedmý den?",
        text: "Je 19:45 a sedíš v pokoji s telefonem v ruce. Timeline je otevřená a vidíš všech sedm dní, každý post a každý krok. Zbývá jen poslední věc.",
        volby: [
          {
            id: "d7v1-s5-a", text: "Projet celou timeline",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Scrolluješ až k úplně první snídani. Vidíš každý krok i každou chybu. Najednou tě to chytne: tohle nekončí, tohle teprve začíná.",
            komentar: []
          },
          {
            id: "d7v1-s5-b", text: "Zavřít aplikaci, nekoukat",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Obrazovka zhasne. V tichu uslyšíš otázku, kterou sis do teď nikdy nepoložil.",
            komentar: []
          },
          {
            id: "d7v1-s5-c", text: "Přidat poslední story",
            sledujici: 0, laiky: 6, stopa: 1,
            footprint: { typ: "poloha", popis: "Ukázal jsi noční oblohu z místa, kde jsi byl." },
            vysledek: "Napíšeš „Den 7, jdu spát“ a přidáš fotku noční oblohy. Přijdou tři reakce a sedmý den končí.",
            komentar: [],
            post: { emoji: "🌙", caption: "Den 7, jdu spát." }
          }
        ]
      }
    ]
  };

  /* ---------------- VERZE 2 → ID 24 ---------------- */
  window.DNY[24] = {
    id: 24, den: 7, nazev: "Co z toho zbyde",
    sceny: [
      {
        id: "d7v2-s1", cas: "07:15", nazev: "Poslední probuzení", ukol: "Jak začneš poslední den?",
        text: "Čtvrt na osm ráno, poslední probuzení. Ležíš v posteli a zíráš do stropu. Před týdnem ses bál zveřejnit i snídani, dneska máš čísla, o kterých se ti ani nesnilo. Přesto sis dával pozor, co ukazuješ.",
        volby: [
          {
            id: "d7v2-s1-a", text: "Postnout „Den 7. Stále tady“",
            sledujici: 10, laiky: 60, stopa: 1,
            footprint: { typ: "rutina", popis: "Ukázal jsi, že jsi ráno online a co děláš." },
            vysledek: "Post hned letí do světa. Lidé se ptají, jestli je to poslední den, a ty nevíš, jak odpovědět.",
            komentar: [{ uzivatel: "ben_h", text: "Poslední den? Tak to ne!" }],
            post: { emoji: "☀️", caption: "Den 7. Stále tady." }
          },
          {
            id: "d7v2-s1-b", text: "Zůstat ležet a mlčet",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Ráno si necháš jen pro sebe. Dýcháš a vnímáš ticho. Opravdu ho vnímáš.",
            komentar: []
          },
          {
            id: "d7v2-s1-c", text: "Zkusit napsat rozloučení",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Napíšeš první slovo a hned ho smažeš. Zkusíš to znovu. Nakonec jen koukáš na prázdnou obrazovku.",
            komentar: []
          }
        ]
      },
      {
        id: "d7v2-s2", cas: "07:50", nazev: "Chodba", ukol: "S kým se rozloučíš?",
        text: "Na chodbě vidíš Bena a maminku u okna. V telefonu zkoušíš vyhledat @mika.v, ale profil je pořád prázdný. Sedm dní a tolik nových lidí. Teď musíš vybrat, s kým se rozloučíš.",
        volby: [
          {
            id: "d7v2-s2-a", text: "Poděkovat Benovi",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Chytneš Bena za paži a řekneš mu: „Díky.“ Poprvé za poslední dny se usměje: „Za co?“ Neumíš odpovědět, ale víš to.",
            komentar: []
          },
          {
            id: "d7v2-s2-b", text: "Ukázat mamince svou timeline",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "V kuchyni jí otevřeš timeline a vysvětlíš jí úplně všechno. Maminka pozorně poslouchá a na konci řekne: „Díky, že jsi mi to ukázal.“",
            komentar: []
          },
          {
            id: "d7v2-s2-c", text: "Napsat zprávu @mika.v",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Napíšeš: „Díky. Nevím, co se stalo. Jen jsem to chtěl říct.“ Profil je sice prázdný, ale zpráva tam teď je.",
            komentar: []
          }
        ]
      },
      {
        id: "d7v2-s3", cas: "12:00", nazev: "Poslední oběd", ukol: "Jaký bude poslední příspěvek?",
        text: "Poslední oběd. Telefon leží na stole a ty víš, že zbývá jeden poslední post před koncem. Můžeš udělat něco velkého, něco tichého, nebo prostě nic.",
        volby: [
          {
            id: "d7v2-s3-a", text: "Velké video ze sedmi dnů",
            sledujici: 15, laiky: 105, stopa: 2,
            footprint: { typ: "kamarád", popis: "Ukázal jsi v jednom videu Bena, partu i celý svůj týden." },
            vysledek: "Šedesát vteřin, kde je všechno: snídaně, outfit, trollení, Talent Week, Ben i maminka. Lajky přibývají.",
            komentar: [{ uzivatel: "mila_k", text: "Jsem s tebou od prvního dne." }],
            post: { emoji: "🎬", caption: "Můj týden. Všechno v jednom videu." }
          },
          {
            id: "d7v2-s3-b", text: "Fotka oblohy s „Díky“",
            sledujici: 8, laiky: 48, stopa: 1,
            footprint: { typ: "poloha", popis: "Ukázal jsi oblohu z místa, kde jsi zrovna stál." },
            vysledek: "Fotka letí a lidé ji lajkují. Je to tiché, ale působí to opravdově.",
            komentar: [],
            post: { emoji: "🌤️", caption: "Díky." }
          },
          {
            id: "d7v2-s3-c", text: "Neudělat nic",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Telefon necháš na stole obrazovkou dolů. Ten poslední post, který jsi neudělal, je možná ten nejupřímnější.",
            komentar: []
          }
        ]
      },
      {
        id: "d7v2-s4", cas: "14:00", nazev: "Poslední hodina", ukol: "Co pro tebe znamená úspěch?",
        text: "Poslední hodina ve škole. Učitelka mluví, ale ty ji skoro neslyšíš. Koukáš do telefonu na čísla, která před týdnem byla nulová. Dneska se už neptáš na čísla, ale sám sebe, co pro tebe znamená úspěch.",
        volby: [
          {
            id: "d7v2-s4-a", text: "Čísla, tohle jsem chtěl",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Koukneš na čísla a pokýveš. Tohle přesně chtěl. Poprvé ti to skutečně stačí.",
            komentar: []
          },
          {
            id: "d7v2-s4-b", text: "Ukázat jen to, co chceš",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Zavřeš telefon. Úspěch není v číslech. Úspěch je ukázat jen to, co opravdu chceš, a nechat za sebou to, co nechceš.",
            komentar: []
          },
          {
            id: "d7v2-s4-c", text: "Obojí zároveň",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Podíváš se na čísla a pak z okna. Čísla i lidé. Jedno bez druhého není úplně celé.",
            komentar: []
          }
        ]
      },
      {
        id: "d7v2-s5", cas: "19:45", nazev: "Poslední večer", ukol: "Jak zavřeš sedmý den?",
        text: "Je 19:45 a sedíš v pokoji s telefonem v ruce. Timeline je otevřená a vidíš všech sedm dní, každý post a každý krok. Zbývá jen poslední věc.",
        volby: [
          {
            id: "d7v2-s5-a", text: "Projet celou timeline",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Scrolluješ až k úplně první snídani. Vidíš každý krok i každou chybu. Najednou tě to chytne: tohle nekončí, tohle teprve začíná.",
            komentar: []
          },
          {
            id: "d7v2-s5-b", text: "Zavřít aplikaci, nekoukat",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Obrazovka zhasne. V tichu uslyšíš otázku, kterou sis do teď nikdy nepoložil.",
            komentar: []
          },
          {
            id: "d7v2-s5-c", text: "Přidat poslední story",
            sledujici: 0, laiky: 6, stopa: 1,
            footprint: { typ: "poloha", popis: "Ukázal jsi noční oblohu z místa, kde jsi byl." },
            vysledek: "Napíšeš „Den 7, jdu spát“ a přidáš fotku noční oblohy. Přijdou tři reakce a sedmý den končí.",
            komentar: [],
            post: { emoji: "🌙", caption: "Den 7, jdu spát." }
          }
        ]
      }
    ]
  };

  /* ---------------- VERZE 3 → ID 25 ---------------- */
  window.DNY[25] = {
    id: 25, den: 7, nazev: "Co z toho zbyde",
    sceny: [
      {
        id: "d7v3-s1", cas: "07:15", nazev: "Poslední ráno", ukol: "Jak začneš poslední den?",
        text: "Čtvrt na osm, stejný čas jako první den, jen o týden dál. Budík teprve cvakne a telefon už máš v ruce. Dneska je poslední den a ten pocit z každého rána je nějak jiný.",
        volby: [
          {
            id: "d7v3-s1-a", text: "Postnout „Den 7. Poslední den“",
            sledujici: 4, laiky: 24, stopa: 1,
            footprint: { typ: "rutina", popis: "Ukázal jsi, že jsi ráno online a co děláš." },
            vysledek: "Post letí a lidé ho vidí. Někdo napíše: „už se to nebudu smát.“ Vidíš, že to myslí vážně.",
            komentar: [{ uzivatel: "tomas_88", text: "už se to nebudu smát." }],
            post: { emoji: "☀️", caption: "Den 7. Poslední den." }
          },
          {
            id: "d7v3-s1-b", text: "Nedělat nic",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Položíš telefon na noční stolek. Dnešek začne úplně jinak než ostatní dny.",
            komentar: []
          },
          {
            id: "d7v3-s1-c", text: "Postnout rozloučení",
            sledujici: 6, laiky: 36, stopa: 1,
            footprint: { typ: "rutina", popis: "Ukázal jsi, jak sis svůj týden sám shrnul." },
            vysledek: "„Sedm dní. Tohle byl můj týden.“ V komentářích najdeš: „díky za tenhle týden.“",
            komentar: [{ uzivatel: "mila_k", text: "Díky za tenhle týden." }],
            post: { emoji: "📝", caption: "Sedm dní. Tohle byl můj týden." }
          }
        ]
      },
      {
        id: "d7v3-s2", cas: "13:00", nazev: "Po obědě", ukol: "Komu řekneš díky?",
        text: "Je po obědě a ty zůstáváš u stolu. Týden končí a cítíš, že bys někomu měl říct díky.",
        volby: [
          {
            id: "d7v3-s2-a", text: "Říct Benovi, že zůstáváš",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "„Týden je hotový. Ale já zůstávám.“ Ben odpoví: „Tohle je na tobě nejlepší. Že zůstáváš.“ Tohle pro tebe znamená víc než jakékoli lajky.",
            komentar: []
          },
          {
            id: "d7v3-s2-b", text: "Napsat mamince zprávu",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "„Mami, měl jsem dobrý týden.“ Odpověď přijde hned: „Vidím. Mám z tebe radost.“ To je to jediné pravé číslo.",
            komentar: []
          },
          {
            id: "d7v3-s2-c", text: "Napsat @mika.v a neodeslat",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Profil je prázdný, jako by tu nikdy nebyl. Napíšeš: „Díky, že ses na mě díval.“ Zprávu necháš v konceptech. Poprvé ses rozloučil i s něčím, co se nevrátí.",
            komentar: []
          }
        ]
      },
      {
        id: "d7v3-s3", cas: "15:30", nazev: "Cesta domů", ukol: "Jaký bude poslední příspěvek?",
        text: "Jdeš cestou domů a zastavíš se na rohu. Před sebou máš tu samou ulici, která je v tom starém postu. Zbývá jeden poslední příspěvek.",
        volby: [
          {
            id: "d7v3-s3-a", text: "Velký reel ze sedmi dnů",
            sledujici: 10, laiky: 70, stopa: 2,
            footprint: { typ: "dům", popis: "Ukázal jsi svůj dům, ulici, školu i partu v jednom videu." },
            vysledek: "Snídaně, dvůr, obědačka, Ben, ulice před domem. Za hodinu ho vidí spousta lidí. Víš, že v něm je všechno.",
            komentar: [{ uzivatel: "ben_h", text: "Tohle je celý ty." }],
            post: { emoji: "🎬", caption: "Sedm dní v jednom reelu." }
          },
          {
            id: "d7v3-s3-b", text: "Tichý vzkaz „Díky“",
            sledujici: 5, laiky: 30, stopa: 1,
            footprint: { typ: "rutina", popis: "Ukázal jsi, jak ses se svým týdnem rozloučil." },
            vysledek: "Napíšeš: „Díky. Za tenhle týden.“ Někdo odpoví: „drž to, Sparky.“",
            komentar: [{ uzivatel: "tomas_88", text: "Drž to, Sparky." }],
            post: { emoji: "🙏", caption: "Díky. Za tenhle týden." }
          },
          {
            id: "d7v3-s3-c", text: "Nepostnout nic",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Zavřeš aplikaci. Poslední den končí v tichu a podivně tě to uklidňuje.",
            komentar: []
          }
        ]
      },
      {
        id: "d7v3-s4", cas: "17:00", nazev: "Pět hodin", ukol: "Byl to úspěch?",
        text: "Je pět hodin odpoledne a sedíš u stolu. Otevřeš svůj profil. Čísla ti připadají malá, stejná, jako když sis myslel, že tohle není pro tebe. Ptáš se, jestli to byl úspěch.",
        volby: [
          {
            id: "d7v3-s4-a", text: "Přiznat si, že ne",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Čísla jsou prostě malá. Zavřeš aplikaci a den končí s pocitem, že sis něco nedodal.",
            komentar: []
          },
          {
            id: "d7v3-s4-b", text: "Soustředit se na pocit",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "„Jo. Byl jsem.“ Zavřeš aplikaci. Cítíš, že jsi udělal něco, co jsi dřív nedokázal.",
            komentar: []
          },
          {
            id: "d7v3-s4-c", text: "Postnout „Úspěch není číslo“",
            sledujici: 3, laiky: 18, stopa: 1,
            footprint: { typ: "rutina", popis: "Ukázal jsi, co si myslíš o úspěchu a číslech." },
            vysledek: "Napíšeš: „Úspěch není číslo. Ale číslo je úspěch taky.“ Někdo odpoví: „poprvé někdo řekl to, co si myslím.“",
            komentar: [{ uzivatel: "mila_k", text: "Poprvé někdo řekl to, co si myslím." }],
            post: { emoji: "💭", caption: "Úspěch není číslo. Ale číslo je úspěch taky." }
          }
        ]
      },
      {
        id: "d7v3-s5", cas: "20:30", nazev: "Dobrou noc", ukol: "Jak skončí sedmý den?",
        text: "Je 20:30 a sedíš v pokoji. Telefon leží na stole. Sedm dní je za tebou. Jak to dneska skončí?",
        volby: [
          {
            id: "d7v3-s5-a", text: "Postnout „Dobrou noc“",
            sledujici: 2, laiky: 12, stopa: 1,
            footprint: { typ: "rutina", popis: "Ukázal jsi, kdy chodíš spát a že budeš online i zítra." },
            vysledek: "Zůstaneš online ještě deset minut. Pak obrazovka zhasne.",
            komentar: [],
            post: { emoji: "🌙", caption: "Dobrou noc. Vidíme se zítra." }
          },
          {
            id: "d7v3-s5-b", text: "Nechat telefon na nabíječce",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Obrazovka dolů. Den končí.",
            komentar: []
          },
          {
            id: "d7v3-s5-c", text: "Projet profil od konce",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Sedm dní, každý post, každá chyba, každé „ne“ i každé „ano“. Dojdeš k tomu prvnímu malému postu a díváš se na něj. Nevíš, co se právě stane.",
            komentar: []
          }
        ]
      }
    ]
  };

  /* ---------------- VERZE 4 → ID 26 ---------------- */
  window.DNY[26] = {
    id: 26, den: 7, nazev: "Co z toho zbyde",
    sceny: [
      {
        id: "d7v4-s1", cas: "07:15", nazev: "Poslední ráno", ukol: "Jak začneš poslední den?",
        text: "Čtvrt na osm, stejný čas jako první den, jen o týden dál. Budík teprve cvakne a telefon už máš v ruce. Dneska je poslední den. Celý týden byl tichý.",
        volby: [
          {
            id: "d7v4-s1-a", text: "Postnout „Den 7“",
            sledujici: 3, laiky: 18, stopa: 1,
            footprint: { typ: "rutina", popis: "Ukázal jsi, že jsi ráno online a co děláš." },
            vysledek: "Jsou to jen dvě slova. Ale je to tam.",
            komentar: [],
            post: { emoji: "☀️", caption: "Den 7." }
          },
          {
            id: "d7v4-s1-b", text: "Nedělat nic",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Položíš telefon na noční stolek. Poslední den začne úplně jinak.",
            komentar: []
          },
          {
            id: "d7v4-s1-c", text: "Postnout rozloučení",
            sledujici: 5, laiky: 30, stopa: 1,
            footprint: { typ: "rutina", popis: "Ukázal jsi, jak sis svůj týden sám shrnul." },
            vysledek: "„Sedm dní. Tohle bylo ticho.“ V komentářích najdeš: „ticho bylo nejlepší.“",
            komentar: [{ uzivatel: "mila_k", text: "Ticho bylo nejlepší." }],
            post: { emoji: "🤫", caption: "Sedm dní. Tohle bylo ticho." }
          }
        ]
      },
      {
        id: "d7v4-s2", cas: "13:00", nazev: "Po obědě", ukol: "Komu řekneš díky?",
        text: "Je po obědě a ty zůstáváš u stolu. Týden je u konce a cítíš, že bys někomu měl říct díky.",
        volby: [
          {
            id: "d7v4-s2-a", text: "Říct Benovi, že zůstáváš",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "„Týden je hotový. Ale já zůstávám.“ Ben odpoví: „Tohle je na tobě nejlepší. Že zůstáváš.“ Tohle je víc než jakékoli lajky.",
            komentar: []
          },
          {
            id: "d7v4-s2-b", text: "Napsat mamince zprávu",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "„Mami, měl jsem klidný týden.“ Za minutu přijde odpověď: „Vidím. Mám z tebe radost.“ To je to jediné pravé číslo.",
            komentar: []
          },
          {
            id: "d7v4-s2-c", text: "Napsat @mika.v a neodeslat",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Profil je prázdný, jako by tu nikdy nebyl. Napíšeš: „Díky, že ses díval.“ Zprávu necháš v konceptech. Poprvé ses rozloučil i s něčím, co se nevrátí.",
            komentar: []
          }
        ]
      },
      {
        id: "d7v4-s3", cas: "15:30", nazev: "Cesta domů", ukol: "Jaký bude poslední příspěvek?",
        text: "Jdeš cestou domů a zastavíš se na rohu. Před sebou máš tichou ulici, jedinou, kterou opravdu znáš. Zbývá jeden poslední post.",
        volby: [
          {
            id: "d7v4-s3-a", text: "Velký reel ze sedmi dnů",
            sledujici: 8, laiky: 56, stopa: 2,
            footprint: { typ: "dům", popis: "Ukázal jsi svůj dům, ulici, školu i partu v jednom videu." },
            vysledek: "Snídaně, dvůr, obědačka, Ben, tvoje ulice. Sedm dní smrštěných do dvanácti vteřin. Víš, že v tom videu je všechno, včetně tebe.",
            komentar: [{ uzivatel: "ben_h", text: "Tohle je celý ty." }],
            post: { emoji: "🎬", caption: "Sedm dní v jednom reelu." }
          },
          {
            id: "d7v4-s3-b", text: "Tichý vzkaz „Díky“",
            sledujici: 4, laiky: 24, stopa: 1,
            footprint: { typ: "rutina", popis: "Ukázal jsi, jak ses se svým týdnem rozloučil." },
            vysledek: "Napíšeš: „Díky. Za tyhle týdny.“ Někdo odpoví: „drž to, Sparky.“",
            komentar: [{ uzivatel: "tomas_88", text: "Drž to, Sparky." }],
            post: { emoji: "🙏", caption: "Díky. Za tyhle týdny." }
          },
          {
            id: "d7v4-s3-c", text: "Nepostnout nic",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Zavřeš aplikaci. Poslední den končí bez posledního postu a podivně tě to zahřeje.",
            komentar: []
          }
        ]
      },
      {
        id: "d7v4-s4", cas: "17:00", nazev: "Pět hodin", ukol: "Byl to úspěch?",
        text: "Je pět hodin odpoledne a sedíš u stolu. Otevřeš svůj profil. Čísla ti připadají malá, stejná, jako když sis myslel, že tohle není pro tebe. Ptáš se, jestli to byl úspěch.",
        volby: [
          {
            id: "d7v4-s4-a", text: "Přiznat si, že ne",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Čísla jsou prostě malá. Zavřeš aplikaci a den končí s pocitem, že sis něco nedodal.",
            komentar: []
          },
          {
            id: "d7v4-s4-b", text: "Soustředit se na pocit",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "„Jo. Byl jsem.“ Zavřeš aplikaci. Cítíš, že jsi udělal to, co jsi dřív nedokázal.",
            komentar: []
          },
          {
            id: "d7v4-s4-c", text: "Postnout „Úspěch není číslo“",
            sledujici: 3, laiky: 18, stopa: 1,
            footprint: { typ: "rutina", popis: "Ukázal jsi, co si myslíš o úspěchu a číslech." },
            vysledek: "Napíšeš: „Úspěch není číslo. Ale číslo je úspěch taky.“ Někdo odpoví: „poprvé někdo řekl to, co si myslím.“",
            komentar: [{ uzivatel: "mila_k", text: "Poprvé někdo řekl to, co si myslím." }],
            post: { emoji: "💭", caption: "Úspěch není číslo. Ale číslo je úspěch taky." }
          }
        ]
      },
      {
        id: "d7v4-s5", cas: "20:30", nazev: "Dobrou noc", ukol: "Jak skončí sedmý den?",
        text: "Je 20:30 a sedíš v pokoji. Telefon leží na stole. Sedm dní je za tebou. Jak to dneska skončí?",
        volby: [
          {
            id: "d7v4-s5-a", text: "Postnout „Dobrou noc“",
            sledujici: 2, laiky: 12, stopa: 1,
            footprint: { typ: "rutina", popis: "Ukázal jsi, kdy chodíš spát a že budeš online i zítra." },
            vysledek: "Zůstaneš online ještě deset minut. Pak obrazovka zhasne.",
            komentar: [],
            post: { emoji: "🌙", caption: "Dobrou noc. Vidíme se zítra." }
          },
          {
            id: "d7v4-s5-b", text: "Nechat telefon na nabíječce",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Obrazovka dolů. Den končí.",
            komentar: []
          },
          {
            id: "d7v4-s5-c", text: "Projet profil od konce",
            sledujici: 0, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Sedm dní, každý post, každé ticho, každé „ne“ i každé „ano“. Dojdeš k tomu prvnímu malému postu a díváš se na něj. Nevíš, co se právě stane.",
            komentar: []
          }
        ]
      }
    ]
  };
})();
