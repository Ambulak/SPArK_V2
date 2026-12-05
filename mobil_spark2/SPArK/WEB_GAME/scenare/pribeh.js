/* Zrcadlo pribeh.json pro spuštění hry dvojklikem (file://).
   Generuje se ze JSONu — při úpravách měň pribeh.json a toto zrcadlo zregeneruj. */
window.SPARK_SCENARE_PRIBEH = {
  "meta": {
    "nazev": "Go Viral 2 – digitální stopa",
    "verze": 2,
    "startFame": 100,
    "startHype": 25,
    "kritickaStopa": 100
  },
  "dny": [
    {
      "den": 1,
      "nazev": "První sledující",
      "uvod": "Počet tvých sledujících: 100 — ty, máma, táta a 97 cizích lidí. Dnes je den jeden a první příspěvek rozhoduje nejvíc.",
      "slots": [
        {
          "typ": "situace",
          "id": "d1s1"
        },
        {
          "typ": "situace",
          "id": "d1s2"
        },
        {
          "typ": "situace",
          "id": "d1s3"
        },
        {
          "typ": "situace",
          "id": "d1s4"
        },
        {
          "typ": "situace",
          "id": "d1s5"
        },
        {
          "typ": "situace",
          "id": "d1s6"
        },
        {
          "typ": "minihra",
          "id": "laiky"
        },
        {
          "typ": "situace",
          "id": "d1s7"
        }
      ]
    },
    {
      "den": 2,
      "nazev": "Rostoucí hype",
      "uvod": "Čísla rostou, komentáře se hromadí. A hromadí se i lidé, kteří se na tebe dívají. Hype nevydrží — udržuj ji.",
      "slots": [
        {
          "typ": "situace",
          "id": "d2s1"
        },
        {
          "typ": "situace",
          "id": "d2s2"
        },
        {
          "typ": "udalost"
        },
        {
          "typ": "situace",
          "id": "d2s3"
        },
        {
          "typ": "situace",
          "id": "d2s4"
        },
        {
          "typ": "situace",
          "id": "d2s5"
        },
        {
          "typ": "minihra",
          "id": "komentare"
        },
        {
          "typ": "situace",
          "id": "d2s6"
        },
        {
          "typ": "situace",
          "id": "d2s7"
        }
      ]
    },
    {
      "den": 3,
      "nazev": "Virální vlna",
      "uvod": "Jeden video tě chystá vystřelit. Piší značky, piší fany — a někdo, kdo moc nepřipomíná fana. Čím větší vlna, tím tvrdší přistání.",
      "slots": [
        {
          "typ": "situace",
          "id": "d3s1"
        },
        {
          "typ": "situace",
          "id": "d3s2"
        },
        {
          "typ": "situace",
          "id": "d3s3"
        },
        {
          "typ": "minihra",
          "id": "boti"
        },
        {
          "typ": "situace",
          "id": "d3s4"
        },
        {
          "typ": "situace",
          "id": "d3s5"
        },
        {
          "typ": "udalost"
        },
        {
          "typ": "situace",
          "id": "d3s6"
        },
        {
          "typ": "situace",
          "id": "d3s7"
        }
      ]
    },
    {
      "den": 4,
      "nazev": "Temná stránka sítě",
      "uvod": "Poslední den. Vrací se k tobě všechno, co jsi ukázal — a všechno, co jsi prozradil. Vol pečlivě. Tady se hra končí.",
      "slots": [
        {
          "typ": "situace",
          "id": "d4s1"
        },
        {
          "typ": "situace",
          "id": "d4s2"
        },
        {
          "typ": "situace",
          "id": "d4s3"
        },
        {
          "typ": "situace",
          "id": "d4s4"
        },
        {
          "typ": "udalost"
        },
        {
          "typ": "situace",
          "id": "d4s5"
        },
        {
          "typ": "situace",
          "id": "d4s6"
        },
        {
          "typ": "situace",
          "id": "d4s7"
        }
      ]
    }
  ],
  "situace": {
    "d1s1": {
      "id": "d1s1",
      "title": "První příspěvek",
      "description": "První příspěvek rozhoduje hodně. Algoritmus dívá, máma taky. S čím začneš?",
      "emoji": "🍳",
      "choices": [
        {
          "text": "Video: moje ranní rutina",
          "fameDelta": 400,
          "hypeDelta": 20,
          "footprintDelta": 15,
          "leakId": "rutina",
          "leakLog": "Video prozradilo tvůj pokoj i celou ranní rutinu — svět ví, kdy vstáváš a co doma máš.",
          "feedback": "„Ranní rutina jako CEO? 😂“ — chytá to, jen teď všichni znají tvůj pokoj."
        },
        {
          "text": "Vtipné kočičí video",
          "fameDelta": 300,
          "hypeDelta": 15,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "„Kočka = nejlepší obsah na světě. 😹“ — bezpečné a každému to sedí."
        },
        {
          "text": "„Pojď se mnou“ z koupelny",
          "fameDelta": 350,
          "hypeDelta": 15,
          "footprintDelta": 10,
          "leakId": "koupelna",
          "leakLog": "„Pojď se mnou“ video ukázalo kus koupelny — a sbírku tvých zubních kartáčíků.",
          "feedback": "„Outfit 10/10! 🚿“ — jen pozadí máš… zajímavé."
        },
        {
          "text": "Textový příspěvek o tvém snu",
          "fameDelta": 150,
          "hypeDelta": 5,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "„Respekt. 💪“ — upřímné, ale algoritmus radši video."
        }
      ]
    },
    "d1s2": {
      "id": "d1s2",
      "title": "Profilová fotka",
      "description": "Chceš novou profilovku. Polovina rozhodnutí je, kolik ze sebe ukážeš.",
      "emoji": "📸",
      "choices": [
        {
          "text": "Zrcadlové selfie z ložnice",
          "fameDelta": 300,
          "hypeDelta": 15,
          "footprintDelta": 20,
          "leakId": "zrcadlo",
          "leakLog": "Profilovka ukázala zrcadlem celou ložnici — nábytek, plakáty i dveře.",
          "feedback": "„Nový look? 🔥“ — a s ním i celá tvoje ložnice."
        },
        {
          "text": "Fotka s tvým mazlíčkem",
          "fameDelta": 350,
          "hypeDelta": 10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "„Nejlepší profilovka na celém Sparkgramu. 🐕“"
        },
        {
          "text": "Blízká fotka obličeje, žádné pozadí",
          "fameDelta": 250,
          "hypeDelta": 10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "„Čistá a jednoduchá. 👌“"
        },
        {
          "text": "Screenshot obrazovky se stylizovaným pohledem",
          "fameDelta": 450,
          "hypeDelta": 20,
          "footprintDelta": 15,
          "leakId": "ekran",
          "leakLog": "Profilový screenshot odhalil otevřenou zprávu a část konverzací.",
          "feedback": "„Počkej… to je zpráva na té screenshotce? 😳“"
        }
      ]
    },
    "d1s3": {
      "id": "d1s3",
      "title": "První fanoušek",
      "description": "Někdo napsal skutečný komentář. PRVNÍ. Jak mu odpovíš?",
      "emoji": "💬",
      "choices": [
        {
          "text": "Dlouhá vtipná odpověď",
          "fameDelta": 100,
          "hypeDelta": 10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Fanoušek je v ráji. Deset minut jsi strávil jednou odpovědí — ale stálo to za to."
        },
        {
          "text": "Pouze srdíčko",
          "fameDelta": 50,
          "hypeDelta": 2,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Stručně a jasně. Fanoušek je mírně zklamaný."
        },
        {
          "text": "Odpověď s otázkou zpět",
          "fameDelta": 200,
          "hypeDelta": 15,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Konverzace běží. Algoritmus lásku v komentářích miluje."
        },
        {
          "text": "Ignorovat",
          "fameDelta": -50,
          "hypeDelta": -5,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Fanoušek to registruje. A zapamatuje si to."
        }
      ]
    },
    "d1s4": {
      "id": "d1s4",
      "title": "Story: kde jsi?",
      "description": "Sedíš ve své oblíbené kavárně. Story je hotová, prst už visí na tlačítku. Tagneš místo, nebo ne?",
      "emoji": "☕",
      "timed": true,
      "timeLimit": 8,
      "panic": {
        "text": "Vylekl se jsi a tagneš místo, protože… proč ne",
        "fameDelta": 150,
        "hypeDelta": 8,
        "footprintDelta": 10,
        "leakId": "kavarna",
        "leakLog": "Panický story tag odhalil, kde pravidelně sedíš — oblíbená kavárna je jasně vidět.",
        "feedback": "Panic! Prst klikl dřív, než mozek došel. Kavárna je na story."
      },
      "choices": [
        {
          "text": "Tagnu! Všichni by to měli vědět",
          "fameDelta": 350,
          "hypeDelta": 15,
          "footprintDelta": 10,
          "leakId": "kavarna",
          "leakLog": "Location tag prozradil tvou oblíbenou kavárnu — a že tam pravidelně sedíš.",
          "feedback": "„Krásný místo! Kde to je?? 😍“ — a teď to ví celá síť."
        },
        {
          "text": "Bez tagu, jen kafe v ruce",
          "fameDelta": 200,
          "hypeDelta": 8,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Story letí. Tichá a bez souřadnic."
        },
        {
          "text": "Zblázni okno a pošle to",
          "fameDelta": 250,
          "hypeDelta": 8,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "„Hezká atmosféra! ☕“ — bez toho, kde přesně."
        },
        {
          "text": "Smazat story — tohle není můj den",
          "fameDelta": -30,
          "hypeDelta": -8,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Bezpečně. Ale hype tím mírně ochladne."
        }
      ]
    },
    "d1s5": {
      "id": "d1s5",
      "title": "Tagneš kámoše?",
      "description": "Tvoj nejlepší kámoš je na fotce. Tagneš ho? Vědět o tom, že fotíš, ale nemusí.",
      "emoji": "👯",
      "choices": [
        {
          "text": "Tagnu ho rovnou",
          "fameDelta": 300,
          "hypeDelta": 15,
          "footprintDelta": 10,
          "leakId": "fotograde",
          "leakLog": "Zveřejnil(a) fotky kamaráda bez souhlasu — jeho data jsou teď na tvém profilu.",
          "feedback": "Kámoš je šokovaný, pak hrdý. Dosah letí nahoru."
        },
        {
          "text": "Nejprve se zeptat: můžu to dát?",
          "fameDelta": 200,
          "hypeDelta": 8,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Kámoš souhlasí. Fér a férové."
        },
        {
          "text": "Oříznout jeho obličej",
          "fameDelta": 250,
          "hypeDelta": 10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Tělo ano, tvář ne. Algoritmu to nevadí."
        },
        {
          "text": "Bez tagu, bez oříznutí",
          "fameDelta": 150,
          "hypeDelta": 5,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Šedá střední cesta. Nikdo si nestěžuje, nikdo neoslavuje."
        }
      ]
    },
    "d1s6": {
      "id": "d1s6",
      "title": "Vyzyvali: follow-back",
      "description": "Virální tip: sleduj hromadně lidí a oni ti začnou sledovat zpět. Má to smysl?",
      "emoji": "🔄",
      "choices": [
        {
          "text": "Sledovat 50 lidí najednou",
          "fameDelta": 500,
          "hypeDelta": 10,
          "footprintDelta": 10,
          "leakId": "followspam",
          "leakLog": "Hromadné follow-backy prozradily vzorec tvé aktivity — účet začal vypadat jako bot.",
          "feedback": "Čísla skočí — pak ale spousta lidí od-followuje. Algoritmus je chytrý."
        },
        {
          "text": "Sledovat jen skutečné fany",
          "fameDelta": 200,
          "hypeDelta": 8,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Pomalu, ale každý sledující je reálný."
        },
        {
          "text": "Nesledovat, jen postovat",
          "fameDelta": 150,
          "hypeDelta": 5,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Čistý obsah. Žádné zkratky."
        },
        {
          "text": "Koupit 500 sledujících",
          "fameDelta": -300,
          "hypeDelta": -10,
          "footprintDelta": 15,
          "leakId": "kupy",
          "leakLog": "Koupil(a) sledující — celý účet teď voní podvodem a data odešla neznámému prodávajícímu.",
          "feedback": "„500 nových fany… všechny s prázdným profilem. 🤖“"
        }
      ]
    },
    "d1s7": {
      "id": "d1s7",
      "title": "Odkaz v DM",
      "description": "DM: „Vyhraj 1000 sledujících! Stačí kliknout na tenhle odkaz a vyplnit jméno.“ Zní to moc dobře, ne?",
      "emoji": "🔗",
      "choices": [
        {
          "text": "Kliknu — zdarma je zdarma",
          "fameDelta": -150,
          "hypeDelta": -5,
          "footprintDelta": 20,
          "leakId": "fake_app",
          "leakLog": "Vyplnil(a) formulář falešné aplikace — jméno, věk a město odešly neznámým lidem.",
          "feedback": "„Výhry“ se nedostaví. Dostaví se ale formulář s tvými daty."
        },
        {
          "text": "Ignorovat",
          "fameDelta": 50,
          "hypeDelta": 5,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Ne tvůj problém. Feed zůstává čistý."
        },
        {
          "text": "Varovat fany ve story",
          "fameDelta": 300,
          "hypeDelta": 15,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "„Neklikejte, je to scam. 🚩“ — fany vděční, reputace nahoru."
        },
        {
          "text": "Poslat kámošovi — ať zkusí",
          "fameDelta": 100,
          "hypeDelta": 5,
          "footprintDelta": 5,
          "leakId": "fake_app_friend",
          "leakLog": "Sdílel(a) falešný odkaz dál — kámoš klikl, jeho data mohou být v nebezpečí.",
          "feedback": "Kámoš na to klikl. Jsi v tom aspoň napůl."
        }
      ]
    },
    "d2s1": {
      "id": "d2s1",
      "title": "Unboxing balíčku od fany",
      "description": "Dorazil balíček od fanouška a komentáře křičí po unboxingu. Na štítku je všechno: plná adresa, číslo bytu, tvé jméno. Jak to natočíš?",
      "emoji": "📦",
      "choices": [
        {
          "text": "Natáčíš štítek jako „easter egg“ pro fany",
          "fameDelta": 800,
          "hypeDelta": 25,
          "footprintDelta": 30,
          "leakId": "adresa",
          "leakLog": "Unboxing prozradil štítek s plnou adresou — včetně čísla bytu a jména.",
          "feedback": "„Máte nejlepší fany na celém Sparkgramu! 😱“ — video i adresa se rozjíždí."
        },
        {
          "text": "Štítek přelepíš páskou až do přerušení",
          "fameDelta": 350,
          "hypeDelta": 12,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "„Profesionál. Takhle to má chodit. 👏“ — lajky přibývají."
        },
        {
          "text": "Zblázniš štítek — ale PSČ zůstane",
          "fameDelta": 500,
          "hypeDelta": 18,
          "footprintDelta": 15,
          "leakId": "psc",
          "leakLog": "Rozostřený štítek balíku stále prozradil město a PSČ.",
          "feedback": "„PSČ jsi zapomněl zblaznit? 😅“ — video ale běží."
        },
        {
          "text": "Natočíš jen vybalený produkt",
          "fameDelta": 200,
          "hypeDelta": 10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "„Konečně vidím, co to je! 💛“"
        }
      ]
    },
    "d2s2": {
      "id": "d2s2",
      "title": "Live z pokoje",
      "description": "Tvůj první Live. Jsi doma, telefon stojí na knihách — a záběr je poměrně široký.",
      "emoji": "🏠",
      "choices": [
        {
          "text": "Nech to — pokoj je taky vibe",
          "fameDelta": 600,
          "hypeDelta": 20,
          "footprintDelta": 25,
          "leakId": "interier",
          "leakLog": "Live ukázal celý pokoj, okna i rohožku s názvem ulice před domem.",
          "feedback": "„Utulně! ✨“ — útulně a s rohožkou na pozadí."
        },
        {
          "text": "Oříznout na obličej a ramena",
          "fameDelta": 350,
          "hypeDelta": 12,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Intimní a bezpečné. Fany spokojeni."
        },
        {
          "text": "Přesunout se na balkon",
          "fameDelta": 450,
          "hypeDelta": 15,
          "footprintDelta": 10,
          "leakId": "interier",
          "leakLog": "Live z balkonu prozradilo, na jakém patře bydlíš a jak vypadá tvá budova.",
          "feedback": "„Výhled! 🌆“ — a s ním i to, kde bydlíš."
        },
        {
          "text": "Zrušit Live — je to moc rizikový",
          "fameDelta": -100,
          "hypeDelta": -10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Fany se ptají, co se stalo. Tajemnost hype drží."
        }
      ]
    },
    "d2s3": {
      "id": "d2s3",
      "title": "Collab s třídním kamarádem",
      "description": "Třídní kamarád má desetkrát víc sledujících. Collab se dělá na školním chodbě — a v pozadí je zbytek třídy.",
      "emoji": "🏫",
      "choices": [
        {
          "text": "Natáčet s celou třídou v pozadí",
          "fameDelta": 700,
          "hypeDelta": 25,
          "footprintDelta": 20,
          "leakId": "skola_lide",
          "leakLog": "Video ukázalo spolužáky bez jejich souhlasu — teď ví celá škola, že video existuje.",
          "feedback": "„Školní collab?? 😂🔥“ — a celá třída je na něm."
        },
        {
          "text": "Pouze vy dva, prázdná chodba",
          "fameDelta": 450,
          "hypeDelta": 15,
          "footprintDelta": 5,
          "leakId": "skola",
          "leakLog": "Video odhalilo tvou školu — štítek na zdi je dobře čitelný.",
          "feedback": "Chodba prázdná, záběr čistý. Jen je vidět nápis školy."
        },
        {
          "text": "Natáčet, spolužákům nechat rozostřit obličeje",
          "fameDelta": 300,
          "hypeDelta": 10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Trvá to chvíli, ale je to férové ke všem."
        },
        {
          "text": "Zrušit — škola je na školu",
          "fameDelta": 100,
          "hypeDelta": 3,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Kamarád zklamaný. Škola zůstává v klidu."
        }
      ]
    },
    "d2s4": {
      "id": "d2s4",
      "title": "Míle: 1000 sledujících!",
      "description": "Máš přesně 1000 sledujících. Kruhové číslo, krásný moment. Jak to oslavis?",
      "emoji": "🎉",
      "choices": [
        {
          "text": "Děkovací video před domem",
          "fameDelta": 500,
          "hypeDelta": 15,
          "footprintDelta": 15,
          "leakId": "adresa",
          "leakLog": "Děkovací video prozradilo dům a přední zahradu — přímo od dveří.",
          "feedback": "„1000 strong! ❤️“ — a na pozadí je celá přední zahrada."
        },
        {
          "text": "Míle ve story, číselo před kameru",
          "fameDelta": 350,
          "hypeDelta": 12,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Elegantní. Číslo mluví, dům zůstává pryč."
        },
        {
          "text": "Víkendová oslava s kámoši (a video z ní)",
          "fameDelta": 450,
          "hypeDelta": 20,
          "footprintDelta": 15,
          "leakId": "party_lidi",
          "leakLog": "Video z oslavy ukázalo obličeje několika tvých kamarádů — a kde se potkávat.",
          "feedback": "Oslava běží. Video je… plné obličejů."
        },
        {
          "text": "Tichá práce, žádné oslavy",
          "fameDelta": 150,
          "hypeDelta": 5,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Číslo mluví za vše."
        }
      ]
    },
    "d2s5": {
      "id": "d2s5",
      "title": "Hater v komentářích",
      "description": "„Tohle je nejhorší obsah, smaž si to. 💩“ První hater. Komentáře sledují, jak reaguješ.",
      "emoji": "😠",
      "choices": [
        {
          "text": "Odpovědět ostře",
          "fameDelta": -200,
          "hypeDelta": -10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Vláček hoří. Půl fany tě brání, druhá půlka odchází."
        },
        {
          "text": "Odpovědět s humorem",
          "fameDelta": 400,
          "hypeDelta": 20,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "„Díky, zapíšu si do seznamu životních cílů. 😌“ — vláček se točí na tvoji stranu."
        },
        {
          "text": "Smazat komentář",
          "fameDelta": 100,
          "hypeDelta": 5,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Čistě. Ale screenshot už běží."
        },
        {
          "text": "Zablokovat celý účet",
          "fameDelta": 50,
          "hypeDelta": 3,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Pokoj v tvém feedu. Hater má už nový účet."
        }
      ]
    },
    "d2s6": {
      "id": "d2s6",
      "title": "Check-in na spojkách",
      "description": "Jsi na svém tajném spojení. Fotka je skvělá. Check-in, nebo ne? Prst už visí na tagu.",
      "emoji": "📍",
      "timed": true,
      "timeLimit": 8,
      "panic": {
        "text": "Prst ujel a tagneš spojení, protože… reflex",
        "fameDelta": 150,
        "hypeDelta": 8,
        "footprintDelta": 10,
        "leakId": "spojka",
        "leakLog": "Reflexní check-in odhalil tvé pravidelné tajné spojení.",
        "feedback": "Reflex zvítězil nad mozkom. Spojení je na svobodě."
      },
      "choices": [
        {
          "text": "Check-in — a co je na tom",
          "fameDelta": 450,
          "hypeDelta": 18,
          "footprintDelta": 15,
          "leakId": "spojka",
          "leakLog": "Check-in prozradil tvé pravidelné tajné spojení.",
          "feedback": "„Kde to je?? 😍“ — a teď to ví celý internet."
        },
        {
          "text": "Jen fotka, bez souřadnic",
          "fameDelta": 250,
          "hypeDelta": 10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Krásná fotka, žádné souřadnice."
        },
        {
          "text": "Falešný check-in do jiné lokace",
          "fameDelta": 300,
          "hypeDelta": 12,
          "footprintDelta": 5,
          "leakId": "geodata",
          "leakLog": "Falešný check-in neoklamal geodata ve fotce — skutečná lokace je čitelná v metadatech.",
          "feedback": "Fany to věří. Algoritmus… možná ne."
        },
        {
          "text": "Neposlat vůbec",
          "fameDelta": 50,
          "hypeDelta": 2,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Spojení zůstává tajné."
        }
      ]
    },
    "d2s7": {
      "id": "d2s7",
      "title": "DM od cizího člověka",
      "description": "DM z účtu, který neznáš: „Kdo to jsi? Dívám se na tvůj profil už delší dobu. 😊“",
      "emoji": "💌",
      "choices": [
        {
          "text": "Odpovědět: ahoj, a kdo jsi ty?",
          "fameDelta": 100,
          "hypeDelta": 5,
          "footprintDelta": 5,
          "leakId": "stranger_dm",
          "leakLog": "Cizímu člověku jsi potvrdil(a), že jsi aktivní a že odpovídáš na DM.",
          "feedback": "Konverzace běží. Druhá strana ví, že odpovídáš cizím lidem."
        },
        {
          "text": "Nahlásit účet",
          "fameDelta": 200,
          "hypeDelta": 10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Účet je pryč. Pocit z toho ne."
        },
        {
          "text": "Smazat a zablokovat",
          "fameDelta": 150,
          "hypeDelta": 5,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Nedělo se. Pravděpodobně."
        },
        {
          "text": "Screenuj a dej do story",
          "fameDelta": 300,
          "hypeDelta": 12,
          "footprintDelta": 10,
          "leakId": "stranger_dm",
          "leakLog": "Screenshot DM odhalil uživatelské jméno cizího člověka — a ten teď ví, že jsi to screenujil.",
          "feedback": "„Milujeme tajemno 💀“ — fany to milují. Cizí člověk je uražený."
        }
      ]
    },
    "d3s1": {
      "id": "d3s1",
      "title": "To VIRÁLNÍ video",
      "description": "Tvůj nejoblíbenější video všech dob. Pozadí ale ukazuje celou kuchyň — a lednici s napsaným jménem.",
      "emoji": "🚀",
      "choices": [
        {
          "text": "Nech to. Funguje to",
          "fameDelta": 1000,
          "hypeDelta": 30,
          "footprintDelta": 30,
          "leakId": "pozadi",
          "leakLog": "Virální video prozradilo kuchyň i jméno napsané na lednici.",
          "feedback": "Video je virální. A jméno na lednici taky."
        },
        {
          "text": "Oříznout lednici a nahrát znovu",
          "fameDelta": 600,
          "hypeDelta": 20,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Míň špička, ale jméno je pryč."
        },
        {
          "text": "Zakrýt lednici štítkem",
          "fameDelta": 800,
          "hypeDelta": 25,
          "footprintDelta": 10,
          "leakId": "pozadi",
          "leakLog": "Štítek ve virálním videu zakrývá lednici, ale ne celé jméno — pár písmen zbylo.",
          "feedback": "Štítek zakrývá polovinu obrazovky — a polovinu jména."
        },
        {
          "text": "Smazat video — je to moc rizikový",
          "fameDelta": -400,
          "hypeDelta": -15,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Trend zemřel spolu s ním. Fany zklamaní."
        }
      ]
    },
    "d3s2": {
      "id": "d3s2",
      "title": "Nabídka od značky",
      "description": "Skutečná značka chce spolupracovat: placený post + smlouva. Chtějí kontakty a osobní video z domu.",
      "emoji": "🏷️",
      "choices": [
        {
          "text": "Souhlasit se vším — i s videem z domu",
          "fameDelta": 900,
          "hypeDelta": 25,
          "footprintDelta": 20,
          "leakId": "brand_dom",
          "leakLog": "Brandingové video prozradilo, kde bydlíš — a firma si záběr nechává navždy.",
          "feedback": "Peníze dovnitř. A dům taky, ve videu."
        },
        {
          "text": "Domluvit: obsah ano, dům ne",
          "fameDelta": 500,
          "hypeDelta": 15,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Fér deal. Značka to respektuje."
        },
        {
          "text": "Nejprve si vyprosit smlouvu",
          "fameDelta": 300,
          "hypeDelta": 10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Profesionální. Značka odpovídá pomale, ale vážně."
        },
        {
          "text": "Zdvořile odmítnout",
          "fameDelta": 100,
          "hypeDelta": 5,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Peníze odešly. Klid zůstal."
        }
      ]
    },
    "d3s3": {
      "id": "d3s3",
      "title": "Meet & greet s fanoušky",
      "description": "50 fanoušků chce se setkat. Kde? Místo musí být bezpečné — a je to taky obsah.",
      "emoji": "🤝",
      "timed": true,
      "timeLimit": 10,
      "panic": {
        "text": "V nadšení potvrdíš veřejné místo a pošleš to",
        "fameDelta": 300,
        "hypeDelta": 15,
        "footprintDelta": 20,
        "leakId": "mimki",
        "leakLog": "Panická potvrdka prozradila veřejné místo setkání — a tvůj pravidelný okruh.",
        "feedback": "Srdce buší, prst klikl. Místo setkání je na svobodě."
      },
      "choices": [
        {
          "text": "Před obchodním domem — je to veřejné místo",
          "fameDelta": 800,
          "hypeDelta": 25,
          "footprintDelta": 20,
          "leakId": "mimki",
          "leakLog": "Veřejný meet & greet prozradil tvé pravidelné místo, kde se pohybuješ.",
          "feedback": "„Potkal jsem svého idola! 😭❤️“ — setkání je hit a všichni ví, kde to byl."
        },
        {
          "text": "Online setkání (Live + dotazy)",
          "fameDelta": 450,
          "hypeDelta": 15,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Bezpečně, interaktivně, fany spokojeni."
        },
        {
          "text": "V kavárně kámoše (má souhlas majitele)",
          "fameDelta": 600,
          "hypeDelta": 20,
          "footprintDelta": 10,
          "leakId": "mimki_kavarna",
          "leakLog": "Post ze setkání prozradil kavárnu kámoše — a že s majitelem znáš.",
          "feedback": "Kavárna je fajn. Adresa kavárny je na postu."
        },
        {
          "text": "Zrušit — potřebuji čas",
          "fameDelta": -200,
          "hypeDelta": -10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Fany zklamaní. Klid zůstal."
        }
      ]
    },
    "d3s4": {
      "id": "d3s4",
      "title": "Kopie tvého účtu",
      "description": "Účet s tvou fotkou a tvým jménem postuje tvůj obsah — a od fany chce peníze na „převod účtu“.",
      "emoji": "🎭",
      "choices": [
        {
          "text": "Nahlásit účet platformě",
          "fameDelta": 300,
          "hypeDelta": 10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Platforma to vyšetřuje. Trvá to, ale je to správně."
        },
        {
          "text": "Konfrontovat ve story",
          "fameDelta": 500,
          "hypeDelta": 20,
          "footprintDelta": 10,
          "leakId": "copycat_dm",
          "leakLog": "Konfrontace ve story odhalila uživatelské jméno kopie — a ta teď ví, kdo přesně jsi.",
          "feedback": "„Někteří lidi nemají stud. 🤡“ — fany na tvé straně, kopie uražená."
        },
        {
          "text": "Ignorovat",
          "fameDelta": -100,
          "hypeDelta": -5,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Někteří fany se nechají zmást. Kopie to bere dál."
        },
        {
          "text": "Nahlásit s důkazy (screenshoty, časy)",
          "fameDelta": 350,
          "hypeDelta": 12,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Pro move. Screenshoty, časové razítko, report."
        }
      ]
    },
    "d3s5": {
      "id": "d3s5",
      "title": "Rozhovor v médiích",
      "description": "Mladá média chtěla rozhovor + fotky. Na sobě máš školní odznak, na který jsi zapomněl.",
      "emoji": "🎙️",
      "choices": [
        {
          "text": "Natočit to — obsah je obsah",
          "fameDelta": 700,
          "hypeDelta": 25,
          "footprintDelta": 15,
          "leakId": "badge",
          "leakLog": "Mediální fotka prozradila školní odznak — se jménem i názvem školy.",
          "feedback": "Článek je venku. Odznak se jménem je čitelný."
        },
        {
          "text": "Stáhnout odznak a natočit znovu",
          "fameDelta": 450,
          "hypeDelta": 15,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Fotky jsou čisté. Článek je venku."
        },
        {
          "text": "Odmítnout — nejsem na to připravený",
          "fameDelta": 50,
          "hypeDelta": 3,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Rozhovor dostane ten, co tě kopíruje."
        },
        {
          "text": "Natočit, ale požádat o rozostření pozadí",
          "fameDelta": 550,
          "hypeDelta": 18,
          "footprintDelta": 5,
          "leakId": "badge",
          "leakLog": "Rozostřená rozhovorová fotka stále ukázala odznak se jménem.",
          "feedback": "Pozadí je pryč. Odznak ne."
        }
      ]
    },
    "d3s6": {
      "id": "d3s6",
      "title": "Večírek u kámoše",
      "description": "Večírek roku se koná u kámoše. Video bude hit. Dům je ale vidět už v prvních dvou sekundách.",
      "emoji": "🎊",
      "choices": [
        {
          "text": "Natočit vše, i dům",
          "fameDelta": 800,
          "hypeDelta": 25,
          "footprintDelta": 25,
          "leakId": "adresa_grade",
          "leakLog": "Video z večíru prozradilo dům kamaráda — adresu, jméno na rohožce, vše.",
          "feedback": "„Večírek roku! 🎊“ — a adresa na něj taky."
        },
        {
          "text": "Natočit jen lidi, ne vstup",
          "fameDelta": 500,
          "hypeDelta": 18,
          "footprintDelta": 5,
          "leakId": "party_cas",
          "leakLog": "Post z večíru s datem a časem prozradil, kdy je u kamaráda doma prázdný byt.",
          "feedback": "Večírek běží, dveře jsou mimo záběr. Datum a čas postu mluví za vše."
        },
        {
          "text": "Pouze rozostřená story",
          "fameDelta": 300,
          "hypeDelta": 10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Vibe je tam, dům ne."
        },
        {
          "text": "Ujít dřív a postovat „omlouvám se“",
          "fameDelta": 150,
          "hypeDelta": 5,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Kámoši zklamaní. Dům v bezpečí."
        }
      ]
    },
    "d3s7": {
      "id": "d3s7",
      "title": "Anonymní komentář",
      "description": "Pod tvým posledním postem komentář z prázdného účtu: „Dívám se na tebe neustále. 😊“ Fany to začínají řešit.",
      "emoji": "👁️",
      "choices": [
        {
          "text": "Odpovědět: kdo to je? 😄",
          "fameDelta": 200,
          "hypeDelta": 10,
          "footprintDelta": 5,
          "leakId": "pozorovalec",
          "leakLog": "Odpověď anonymnímu účtu prozradila, že jsi si jeho komentář všiml.",
          "feedback": "Lehký tón. Ale „dívající se“ teď ví, že jsi si ho všiml."
        },
        {
          "text": "Smazat a nahlásit",
          "fameDelta": 250,
          "hypeDelta": 10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Pryč. Pocit z toho ne."
        },
        {
          "text": "Varovat fany ve story",
          "fameDelta": 400,
          "hypeDelta": 15,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "„Když dostanete něco takového, nahlaste. 🛡️“ — komunita je silnější."
        },
        {
          "text": "Smazat všechny komentáře",
          "fameDelta": -100,
          "hypeDelta": -10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Čistě. Ale fany to berou těžce."
        }
      ]
    },
    "d4s1": {
      "id": "d4s1",
      "title": "Creepy DM",
      "description": "DM od toho anonymního účtu: „Vím, kde bydlíš. Uvidíme se brzy. 😊“ Srdce ti buší.",
      "emoji": "🕷️",
      "choices": [
        {
          "text": "Odpovědět: nahlásím tě",
          "fameDelta": -100,
          "hypeDelta": -10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Udal jsi ho o tom. I o tom, že se bojíš."
        },
        {
          "text": "Screenuj vše a nahlas",
          "fameDelta": 300,
          "hypeDelta": 15,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Důkazy, nahlášení, hotovo. Jako pro."
        },
        {
          "text": "Přeposlat kámošovi a poradit se",
          "fameDelta": 150,
          "hypeDelta": 8,
          "footprintDelta": 5,
          "leakId": "dalsi_telefon",
          "leakLog": "Screenshot creepy DM je teď na dvou telefonech — a každý telefon je potenciální únik.",
          "feedback": "Kámoš říká: nahlaš. DM je ale už na dvou telefonech."
        },
        {
          "text": "Zablokovat a odejít",
          "fameDelta": 100,
          "hypeDelta": 5,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Telefon venku. Na chvíli je svět tichý."
        }
      ]
    },
    "d4s2": {
      "id": "d4s2",
      "title": "Někdo vstoupil do tvého účtu",
      "description": "Profilovka se přes noc změnila na mem. Účet byl přihlášený z neznámého zařízení. (Pamatuješ si to veřejné Wi-Fi z kavárny?)",
      "emoji": "🔓",
      "choices": [
        {
          "text": "Změnit heslo okamžitě + dvoufázové ověření",
          "fameDelta": 400,
          "hypeDelta": 15,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Zamčeno. Účet je znovu tvůj."
        },
        {
          "text": "Jen heslo, dvoufázový ne",
          "fameDelta": 200,
          "hypeDelta": 8,
          "footprintDelta": 5,
          "leakId": "pouze_heslo",
          "leakLog": "Jedno heslo bez dvoufázového ověření — účet je jen na půlky zamčený.",
          "feedback": "Lepší než nic. Ale bez dvoufázového se to může opakovat."
        },
        {
          "text": "Natočit vysvětlovací video",
          "fameDelta": 350,
          "hypeDelta": 12,
          "footprintDelta": 10,
          "leakId": "office",
          "leakLog": "Vysvětlovací video ukázalo domácí pracovní koutek — stůl, displej, okno.",
          "feedback": "Úprimnost funguje. Fany ve videu vidí tvůj pokoj."
        },
        {
          "text": "Předstírat, že se nic nestalo",
          "fameDelta": -300,
          "hypeDelta": -15,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Fany to neberou. Hacker je uvnitř dál."
        }
      ]
    },
    "d4s3": {
      "id": "d4s3",
      "title": "Posty v reálném světě",
      "description": "Ve škole někdo nahlas cituje tvé virální video. Půl třídy ví, kdo to jsi. Druhá půlka se začíná ptát.",
      "emoji": "🗣️",
      "choices": [
        {
          "text": "Vyznat se: jo, to jsem byl já",
          "fameDelta": 500,
          "hypeDelta": 20,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Respekt na chodbě. A o pár lidí víc, které přesně ví, kdo jsi."
        },
        {
          "text": "Hrát chladně: nevím, o čem mluvíte",
          "fameDelta": -150,
          "hypeDelta": -10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Popírání je horší než pravda."
        },
        {
          "text": "Poprosit, ať video smažou",
          "fameDelta": 300,
          "hypeDelta": 10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Fér prosba. Někdo smaže, někdo ne."
        },
        {
          "text": "Promluvit si s učitelským",
          "fameDelta": 400,
          "hypeDelta": 15,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Klidné, dospělé řešení. Třída vidí, že se nehraješ."
        }
      ]
    },
    "d4s4": {
      "id": "d4s4",
      "title": "Nejvirálnější nápad vůbec",
      "description": "Poslední šance na velký boost: video, kde ukážeš VŠE — pokoj, město, rutinu. Algoritmus by to mohl zvednout. Pokud to zvedne.",
      "emoji": "💥",
      "choices": [
        {
          "text": "Vše na stůl",
          "fameDelta": 1500,
          "hypeDelta": 30,
          "footprintDelta": 30,
          "leakId": "vefer",
          "leakLog": "Finálové video prozradilo pokoj, město i rutinu — celá digitální skládačka je hotová.",
          "feedback": "Největší video tvé kariéry. A i největší únik."
        },
        {
          "text": "Trochu ze všeho, ale nic osobního",
          "fameDelta": 800,
          "hypeDelta": 20,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Velký boost bez adresy. Algoritmus spokojený."
        },
        {
          "text": "Za kulisami: jak video vzniká",
          "fameDelta": 500,
          "hypeDelta": 15,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Meta move. Fany milují zákulisí."
        },
        {
          "text": "Tichý rozloučenkový video",
          "fameDelta": 300,
          "hypeDelta": 10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Klidné, upřímné, bezpečný konec."
        }
      ]
    },
    "d4s5": {
      "id": "d4s5",
      "title": "Divný kupující",
      "description": "DM z nového účtu: „Platím za exkluzivní info o tobě. Třeba kde bydlíš. Cena: 5000.“",
      "emoji": "🕵️",
      "choices": [
        {
          "text": "Prodat info",
          "fameDelta": 500,
          "hypeDelta": 10,
          "footprintDelta": 30,
          "leakId": "prodej_info",
          "leakLog": "Vlastní adresu jsi prodal neznámému kupujícímu — za 5000.",
          "feedback": "Peníze dovnitř. Adresa ven. Jaký obchod."
        },
        {
          "text": "Nahlásit a zablokovat",
          "fameDelta": 350,
          "hypeDelta": 15,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Účet nahlášený. Kupující si najde jiný cíl."
        },
        {
          "text": "Screenuj konverzaci (důkaz)",
          "fameDelta": 300,
          "hypeDelta": 12,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Důkaz divné poptávky. Platformu to bude zajímat."
        },
        {
          "text": "Zeptat se, kdo to je",
          "fameDelta": 100,
          "hypeDelta": 5,
          "footprintDelta": 5,
          "leakId": "kupující",
          "leakLog": "Kupujícímu jsi prozradil, že jsi otevřený jednání — a že se bojíš.",
          "feedback": "Konverzace běží. Teď víš, že jsi cíl."
        }
      ]
    },
    "d4s6": {
      "id": "d4s6",
      "title": "Krize",
      "description": "Skandál je venku: fany složili tvé úniky do jednoho postu. Komentáře se rozdělily na dvě fronty.",
      "emoji": "📉",
      "choices": [
        {
          "text": "Omluvit se a vysvětlit",
          "fameDelta": 400,
          "hypeDelta": 15,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Úprimně. Některé fany se vracejí."
        },
        {
          "text": "Bojovat: já jsem nic neunikl",
          "fameDelta": -200,
          "hypeDelta": -10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Boj běží. Screenshoty jsou proti tobě."
        },
        {
          "text": "Odejít na pár dní",
          "fameDelta": 200,
          "hypeDelta": 10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Ticho. Hype ochlázila, ale dýchání zůstalo."
        },
        {
          "text": "Protitah: nové virální video",
          "fameDelta": 600,
          "hypeDelta": 25,
          "footprintDelta": 10,
          "leakId": "protiúder",
          "leakLog": "Video protiúderu bylo natočené v spěchu — prozradilo o pár detailů víc.",
          "feedback": "Odvažné. Starý skandál je pryč, nový se tvoří."
        }
      ]
    },
    "d4s7": {
      "id": "d4s7",
      "title": "FINÁLE: poslední post",
      "description": "Poslední post celého příběhu. Vše záleží na tomto rozhodnutí. Celý internet se dívá.",
      "emoji": "🌅",
      "timed": true,
      "timeLimit": 12,
      "panic": {
        "text": "V emoci poslal jsi všechno najednou",
        "fameDelta": 600,
        "hypeDelta": 20,
        "footprintDelta": 20,
        "leakId": "vefer",
        "leakLog": "Finální post v panice prozradil poslední dílky skládačky — internet má celkový obrázek.",
        "feedback": "Emoce zvítězily nad plánem. Vše je na svobodě."
      },
      "choices": [
        {
          "text": "To největší: vše, najednou, bez milosti",
          "fameDelta": 1200,
          "hypeDelta": 30,
          "footprintDelta": 20,
          "leakId": "vefer",
          "leakLog": "Finální post prozradil poslední dílky — internet má o tobě kompletní obrázek.",
          "feedback": "Post exploduje. A s ním i kusy tebe."
        },
        {
          "text": "Srdcitý děkuji fanouškům",
          "fameDelta": 600,
          "hypeDelta": 20,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Úprimně, teplo, bezpečně. Komentáře plné srdíček."
        },
        {
          "text": "Oznámit pauzu — vrátím se brzy",
          "fameDelta": 400,
          "hypeDelta": 15,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Chytře. Pauza je strategie."
        },
        {
          "text": "Jedno jediné srdíčko",
          "fameDelta": 200,
          "hypeDelta": 8,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Srdíčko říká hodně. A prozrazuje nic."
        }
      ]
    }
  },
  "udalosti": [
    {
      "id": "ev_trending",
      "dny": [
        2,
        3,
        4
      ],
      "minFame": 500,
      "title": "Tvůj post je v trendech!",
      "description": "Algoritmus probudil. Tvůj post létá samostatně. Co s tím?",
      "emoji": "📈",
      "choices": [
        {
          "text": "Jít na to — postovat ještě víc",
          "fameDelta": 400,
          "hypeDelta": 20,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Vlna je tvoje. Dosah na strop."
        },
        {
          "text": "Nechat to, užívat si",
          "fameDelta": 150,
          "hypeDelta": 8,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Trend projde. Klid zůstane."
        }
      ]
    },
    {
      "id": "ev_brand",
      "dny": [
        2,
        3,
        4
      ],
      "minFame": 1000,
      "title": "Nabídka značky",
      "description": "Značka nabízí placený post. Na video ale chtějí natáčet u tebe doma.",
      "emoji": "🏷️",
      "choices": [
        {
          "text": "Souhlasit i s natáčením doma",
          "fameDelta": 600,
          "hypeDelta": 20,
          "footprintDelta": 15,
          "leakId": "brand_dom",
          "leakLog": "Brandingové video prozradilo tvůj domov — a firma si záběr drží navždy.",
          "feedback": "Peníze dovnitř. A domov taky, ve videu."
        },
        {
          "text": "Obsah ano, domov ne",
          "fameDelta": 350,
          "hypeDelta": 12,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Fér deal."
        },
        {
          "text": "Zdvořile odmítnout",
          "fameDelta": 100,
          "hypeDelta": 5,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Peníze odešly."
        }
      ]
    },
    {
      "id": "ev_fan_letter",
      "dny": [
        1,
        2,
        3
      ],
      "title": "Dopis od fanouška",
      "description": "Fanoušek napsal: „Díky tobě jsem začal tvořit svůj obsah. Tady je můj obrázek. ❤️“",
      "emoji": "💌",
      "choices": [
        {
          "text": "Odpovědět mu osobně",
          "fameDelta": 200,
          "hypeDelta": 15,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Fanoušek je v ráji."
        },
        {
          "text": "Dát do story (screenshot dopisu)",
          "fameDelta": 400,
          "hypeDelta": 18,
          "footprintDelta": 15,
          "leakId": "fan_data",
          "leakLog": "Screenshot dopisu odhalil celé jméno, věk a město tvého fanouška.",
          "feedback": "„Tahle den byl nejlepší! 😭❤️“ — ale screenshot ukazuje jméno i věk fanouška."
        },
        {
          "text": "Poděkovat v komentářích",
          "fameDelta": 150,
          "hypeDelta": 8,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Něžné a veřejné poděkování."
        }
      ]
    },
    {
      "id": "ev_share",
      "dny": [
        2,
        3
      ],
      "title": "Velký účet tě sdílel",
      "description": "Účet se 100k sledujících sdílel tvůj post. Čísla létají.",
      "emoji": "🔁",
      "choices": [
        {
          "text": "Poděkovat a nabídnout collab",
          "fameDelta": 500,
          "hypeDelta": 18,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Konverzace běží. Další collab je blízko."
        },
        {
          "text": "Užívat si dosah",
          "fameDelta": 300,
          "hypeDelta": 12,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Čísla létají. Ty je sleduješ."
        },
        {
          "text": "Ignorovat",
          "fameDelta": 100,
          "hypeDelta": 3,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Trend projde. Ty jsi zabraný."
        }
      ]
    },
    {
      "id": "ev_hype_dip",
      "dny": [
        2,
        3,
        4
      ],
      "title": "Algoritmus usnul",
      "description": "Zájem klesl. Posty létají bez stop. Hype chladne.",
      "emoji": "😴",
      "choices": [
        {
          "text": "Postovat trojnásobně rychle",
          "fameDelta": 200,
          "hypeDelta": 12,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Povodeň funguje. Tak nějak."
        },
        {
          "text": "Pauza — obsah je důležitější",
          "fameDelta": 100,
          "hypeDelta": 5,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Kvalita před kvantitou. Fany počkají."
        },
        {
          "text": "Postovat v 3 ráno",
          "fameDelta": 150,
          "hypeDelta": 10,
          "footprintDelta": 5,
          "leakId": "cas_dni",
          "leakLog": "Příspěvek v 3 ráno prozradil divný denní rytmus — a kdy přesně jsi aktivní.",
          "feedback": "Třetinkový post dosáhl na všechny bdící. A na každý vidět, kdy jsi vzhůru."
        }
      ]
    },
    {
      "id": "ev_fake_follow",
      "dny": [
        2,
        3,
        4
      ],
      "title": "+1000 sledujících ZDARMA!",
      "description": "Aplikace slibuje tisíce sledujících zadarmo. Stačí zadat uživatelské jméno a e-mail.",
      "emoji": "🎁",
      "choices": [
        {
          "text": "Zadat vše",
          "fameDelta": -300,
          "hypeDelta": -10,
          "footprintDelta": 20,
          "leakId": "scam_click",
          "leakLog": "Uživatelské jméno i e-mail jsi odevzdal falešné aplikaci — tvoje data jsou teď na prodej.",
          "feedback": "Sledující nepřibyly. Přibyly ale tvé data v cizí databázi."
        },
        {
          "text": "Ignorovat",
          "fameDelta": 100,
          "hypeDelta": 5,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Ne tvůj problém."
        },
        {
          "text": "Nahlásit aplikaci",
          "fameDelta": 250,
          "hypeDelta": 10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Aplikace pryč. Fany vděční."
        }
      ]
    },
    {
      "id": "ev_milestone",
      "dny": [
        3,
        4
      ],
      "minFame": 2000,
      "title": "Míle: 2000!",
      "description": "Právě přibyl 2000. sledující. Kruhové číslo, krásný moment.",
      "emoji": "🎉",
      "choices": [
        {
          "text": "Mílové video",
          "fameDelta": 400,
          "hypeDelta": 15,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Fany slaví s tebou."
        },
        {
          "text": "Děkuji ve story",
          "fameDelta": 250,
          "hypeDelta": 10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Elegantní."
        },
        {
          "text": "Oslava (a video z ní)",
          "fameDelta": 350,
          "hypeDelta": 15,
          "footprintDelta": 10,
          "leakId": "party_lidi",
          "leakLog": "Video z oslavy odhalilo obličeje několika tvých kamarádů.",
          "feedback": "Oslava běží. Video je plné obličejů."
        }
      ]
    }
  ],
  "callbacky": [
    {
      "id": "cb_soused",
      "den": 2,
      "poSlotu": 1,
      "needLeak": [
        "rutina",
        "zrcadlo"
      ],
      "title": "Soused",
      "description": "Soused tě zastaví: „Viděl jsem tě na Sparkgramu. To je tvůj pokoj, ne? Krásné závěsy. 😊“",
      "emoji": "👀",
      "choices": [
        {
          "text": "Přiznat: jo, to jsem já!",
          "fameDelta": 200,
          "hypeDelta": 10,
          "footprintDelta": 5,
          "leakLog": null,
          "feedback": "Soused je teď fanoušek. A přesně ví, které okno je tvé."
        },
        {
          "text": "Popřít: to je můj bratranec",
          "fameDelta": 100,
          "hypeDelta": 5,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Lež běží. Soused se podívá pochybně."
        },
        {
          "text": "Otočit téma",
          "fameDelta": 150,
          "hypeDelta": 5,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Konverzace končí u počasí. Úf."
        }
      ]
    },
    {
      "id": "cb_balicek",
      "den": 3,
      "poSlotu": 2,
      "needLeak": [
        "adresa",
        "psc"
      ],
      "title": "Balíček, který jsi neobjednával",
      "description": "Dorazil balíček, který jsi neobjednával. Uvnitř: lístek — „Jsem rád, že se známe. 😊“ Žádná adresa odesílatele.",
      "emoji": "📦",
      "choices": [
        {
          "text": "Nerozbalovat a nahlásit",
          "fameDelta": 300,
          "hypeDelta": 15,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Pošta vyšetřuje. Pocit z toho ne."
        },
        {
          "text": "Rozbalit a natočit o tom video",
          "fameDelta": 600,
          "hypeDelta": 20,
          "footprintDelta": 15,
          "leakId": "balicek",
          "leakLog": "Post o tajuplném balíčku potvrdil odesílateli, že adresa je živá a že ji sleduje.",
          "feedback": "„Mysteriózní balíček! 😱“ — fany napjatí, odesílatel ví, že jsi to otevřel."
        },
        {
          "text": "Vyhodit",
          "fameDelta": 100,
          "hypeDelta": 3,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Balíček v koši. Pocit z toho ne."
        }
      ]
    },
    {
      "id": "cb_trouba",
      "den": 4,
      "poSlotu": 2,
      "needLeak": [
        "skola",
        "skola_lide"
      ],
      "title": "Video se dostalo do školy",
      "description": "Třídní kamarád na collab videu: „Viděls? Půl školy to viděla.“",
      "emoji": "🏫",
      "choices": [
        {
          "text": "Vzít to: jo, to jsme to my",
          "fameDelta": 300,
          "hypeDelta": 10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Chodba bublá. Video je teď součástí školního života."
        },
        {
          "text": "Poprosit o smazání",
          "fameDelta": 250,
          "hypeDelta": 10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Fér prosba. Někdo smaže, někdo ne."
        },
        {
          "text": "Požadovat omluvu",
          "fameDelta": -150,
          "hypeDelta": -10,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Kamarád je uražený. Video je na internetu, omluva ne."
        }
      ]
    },
    {
      "id": "cb_mama",
      "den": 4,
      "poSlotu": 4,
      "needLeak": [
        "adresa_grade"
      ],
      "title": "Máma hostitele",
      "description": "Máma hostitele ti napsala: „Viděla jsem svůj dům ve tvém videu. Ráda bych si promluvila. 😐“",
      "emoji": "🏠",
      "choices": [
        {
          "text": "Omluvit se a smazat video",
          "fameDelta": 300,
          "hypeDelta": 15,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Video je pryč. Přátelství přežívá — těsně."
        },
        {
          "text": "Bránit se: netušil jsem, že je to problém",
          "fameDelta": -300,
          "hypeDelta": -15,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Rozhovor se nezdaří. Kámoš je zklamaný."
        },
        {
          "text": "Nevolá a vysvětlit osobně",
          "fameDelta": 400,
          "hypeDelta": 12,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Přímá konverzace zachraňuje přátelství."
        }
      ]
    },
    {
      "id": "cb_mimki",
      "den": 4,
      "poSlotu": 5,
      "needLeak": [
        "mimki",
        "mimki_kavarna"
      ],
      "title": "Byl jsem tam taky",
      "description": "DM: „Byl jsem taky na tom meetu. Od té doby se na tebe dívám. 😊“ Účet je ten samý anonymní.",
      "emoji": "📍",
      "choices": [
        {
          "text": "Nahlásit a zablokovat",
          "fameDelta": 300,
          "hypeDelta": 15,
          "footprintDelta": 0,
          "leakLog": null,
          "feedback": "Účet nahlášený. Místo setkání je teď citlivé."
        },
        {
          "text": "Odpovědět: to bylo veřejné místo",
          "fameDelta": 100,
          "hypeDelta": 5,
          "footprintDelta": 5,
          "leakLog": null,
          "feedback": "Konverzace běží. Teď ví, že jsi tam byl."
        },
        {
          "text": "Přeposlat kámošovi",
          "fameDelta": 150,
          "hypeDelta": 8,
          "footprintDelta": 5,
          "leakId": "dalsi_telefon",
          "leakLog": "Screenshot creepy DM je teď na dvou telefonech.",
          "feedback": "Kámoš má kopii. DM je na dvou telefonech."
        }
      ]
    }
  ],
  "zaveri": [
    {
      "id": "doxx",
      "emoji": "🚨",
      "titul": "Byl jsi doxxnutý",
      "text": "Internet sesbíral tvou digitální stopu a složil ji jako skládačku: dům, rutina, kamarádi, termíny. Tvoje adresa je na fóru. Telefon zní — neznámé číslo. Sláva je fajn, dokud ti někdo nenajde přední vrátka."
    },
    {
      "id": "legenda",
      "emoji": "🌟",
      "titul": "Virální legenda",
      "text": "Tisíce fanoušků, značky na tvé straně a složka stop, ve které je skoro nic. Zvládl jsi to nejtěžší: být velký a zůstat v bezpečí. Internet nemá ani tušení, kdo jsi opravdu."
    },
    {
      "id": "bezpecna",
      "emoji": "🛡️",
      "titul": "Bezpečná hvězda",
      "text": "Skutečná fanouškovská komunita, rostoucí účet a internet ví o tobě tolik, co o komkoli jiném. To je ideální poměr. A ty sis ho našel."
    },
    {
      "id": "hacker",
      "emoji": "🕵️",
      "titul": "Snadný cíl pro hackery",
      "text": "Tvoje adresa, tvoje rutina, tvoji kamarádi, tvoje účty — všechny dílky jsou pohromadě, jen čekají, až je někdo složí. Některé už jsou. Další krok je jen otázkou času."
    },
    {
      "id": "nikdo",
      "emoji": "🍿",
      "titul": "Nikdo z pozadí",
      "text": "Účet je tichý, feed je tichý a tvoje digitální stopa je skoro neexistující. Internet se o tebe nezajímá — a to je taky druh supermoci."
    },
    {
      "id": "cena",
      "emoji": "⚠️",
      "titul": "Sláva s ceníčkem",
      "text": "Fany jsou tu a čísla rostou. Ale složka s tvými stopami se ztloustla. Každý lajk, který si vydobyl, stál kus tvého soukromí. Otázka zní jen: kdo první zaplatí účet."
    },
    {
      "id": "jinak",
      "emoji": "😅",
      "titul": "Jiný účet na síti",
      "text": "Přežil jsi virální vlnu, ztratil jsi kousek soukromí, přibyl ti kus fanoušků. Stejně jako většina lidí na internetu — mix viditelného i skrytého. Hra skončila. Tvoje digitální stopa ne."
    }
  ]
};
