/* ============================================================
   SPArK — report.js
   Report digitální stopy na konci hry: co je digitální stopa,
   co po sobě hráč za sedm dní zanechal a proč na tom záleží.
   Čte skrytý stav (stav.footprint, stav.volby, stav.denniHistorie);
   nic z toho se před závěrem hráči neukazuje.
   window.REPORT.sestav(stav) → { uvod, hodnoceni, kategorie, polozky, dobre, dnyBezStopy, pravidla }
   ============================================================ */
(function () {
  "use strict";

  // co je digitální stopa (úvod reportu)
  const UVOD = [
    "Digitální stopa je všechno, co po sobě zanecháš na internetu: příspěvky, fotky, zprávy, lajky, označení i místa, kde jsi byl.",
    "Část stopy tvoříš sám tím, co zveřejníš. Další část vzniká bokem: v pozadí fotky, v poloze nebo v čase, kdy něco posíláš.",
    "Co jednou odejde do sítě, může někdo uložit, vyfotit obrazovku nebo poslat dál, i když příspěvek později smažeš."
  ];

  // druhy stopy: proč na nich záleží a co příště
  const TYPY = {
    pokoj: {
      nazev: "Tvůj pokoj",
      proc: "Pozadí fotky nebo videa vypráví víc, než čekáš. Postel, okno, plakáty i drobnosti poznají lidé, kteří tě znají, a cizí lidé je porovnají s dalšími příspěvky.",
      tip: "Před focením se podívej do pozadí. Stačí neutrální zeď nebo rozostřené pozadí."
    },
    domov: {
      nazev: "Tvůj domov",
      proc: "Dům, dveře nebo okolí ukazují, kde bydlíš. Z jedné fotky se dá dohledat adresa a z ní zvyky rodiny i to, kdy nikdo není doma.",
      tip: "Neukazuj číslo domu, vchod ani ulici. Fotky z domova zveřejňuj, až když tam už nejsi."
    },
    skola: {
      nazev: "Tvoje škola",
      proc: "Interiér, uniforma nebo název školy prozradí, kde trávíš dny. Cizí člověk tak ví, kde a kdy tě najde.",
      tip: "Škola do příspěvků nepatří. Foť jen věci, které ji nepoznat."
    },
    mesto: {
      nazev: "Město, kde žiješ",
      proc: "Samotné město vypadá nevinně. Spojené s dalšími drobnostmi z jiných příspěvků ale zúží hledání na pár ulic.",
      tip: "Městu se vyhýbej, pokud to není nutné. Neodpovídej na otázku „kde bydlíš“ cizím lidem."
    },
    poloha: {
      nazev: "Tvoje poloha",
      proc: "Označené místo nebo poznatelný výhled ukazuje, kde právě jsi. Příspěvky s polohou využijí i lidé, kteří tě chtějí sledovat.",
      tip: "Polohu přidávej až poté, co odejdeš z místa. Nebo ji nepřidávej vůbec."
    },
    rutina: {
      nazev: "Tvoje zvyky a rozvrh",
      proc: "Opakující se zvyky, třeba kdy vstáváš, kde snídáš nebo kdy jdeš ze školy, tvoří předvídatelný rozvrh. Dá se podle něj odhadnout, kdy a kde tě najdou. Osobní myšlenky zase zůstanou veřejné a někdo je může použít proti tobě.",
      tip: "Zveřejňuj věci se zpožděním a nesdílej, co se děje právě teď."
    },
    kamarad: {
      nazev: "Tvoji kamarádi",
      proc: "Označením nebo fotkou kamaráda zveřejníš i jeho obličej a jméno, aniž by o tom věděl. Jeho digitální stopa se tak zvětší bez jeho souhlasu.",
      tip: "Nejdřív se zeptej, potom označ. A respektuj odpověď."
    },
    parta: {
      nazev: "Spolužáci a parta",
      proc: "Na společné fotce jsou lidé, kteří nevybírali, že budou na tvém profilu. Může jim to vadit i později.",
      tip: "Zveřejňuj fotky skupiny jen se souhlasem všech, kdo na nich jsou."
    },
    rodina: {
      nazev: "Tvoje rodina",
      proc: "Rodina nevybírala, že bude na internetu. Fotky blízkých prozradí, jak vypadají a kde se pohybují.",
      tip: "Fotky rodiny sdílej jen se soukromou skupinou, ne veřejně."
    },
    jmeno: {
      nazev: "Osobní údaje a zprávy",
      proc: "Soukromé zprávy a osobní údaje se po odeslání těžko vracejí. Snímek obrazovky, formulář nebo odkaz už má uložený někdo jiný.",
      tip: "Než něco pošleš nebo vyplníš, zeptej se: Komu to půjde do rukou?"
    },
    ucet: {
      nazev: "Tvůj účet a údaje",
      proc: "Zadáním údajů do cizího formuláře nebo nákupem sledujících dáš cizím lidem přístup k datům, někdy i k celému účtu.",
      tip: "Sledující nekupuj a údaje nikam nepiš, pokud nevíš, kdo formulář sbírá."
    },
    tvar: {
      nazev: "Tvůj obličej",
      proc: "Obličej je jedinečný údaj. Dá se podle něj dohledat, spárovat s dalšími fotkami i zneužít, třeba pro falešné účty.",
      tip: "Veřejně zveřejňuj obličej opatrně. Profilovka nemusí být tvoje tvář."
    },
    kontakty: {
      nazev: "Cizí lidé na profilu",
      proc: "Hromadné sledování otevírá tvůj profil neznámým účtům. Mezi nimi jsou i falešné.",
      tip: "Sleduj a přijímej hlavně lidi, které znáš."
    }
  };

  // konkrétní volby: vysvětlení, proč byla právě tahle volba stopa
  const VOLBY = {
    "d1-zrcadlo": {
      proc: "Zrcadlové selfie ukazuje celý pokoj za tebou: postel, okno, dveře i věci na stole. V odrazu bývá vidět i telefon nebo plakáty. Na profilovce, kterou vidí kdokoli, tak zůstávají tvoje soukromé prostory.",
      tip: "Ořízni záběr, nebo se vyfoť před neutrální zdí. Zrcadlo je vždy dvojitý záběr."
    },
    "d1-ekran": {
      proc: "Na snímku obrazovky byla vidět zpráva. Zveřejnil se tak i cizí text a jméno někoho dalšího.",
      tip: "Než zveřejníš snímek obrazovky, zakryj jména a zprávy."
    },
    "d1-rutina": {
      proc: "Ranní video ukázalo pokoj i každodenní pořádek. Z jednoho videa se dá poznat, jak bydlíš a kdy vstáváš.",
      tip: "Foť rutinu bez záběru na vlastní pokoj, nebo video zveřejni později."
    },
    "d1-koupelna": {
      proc: "V pozadí videa byl vidět tvůj domov. Do záběru se dostaly dveře, zdi a další části bytu.",
      tip: "Před nahráváním zkontroluj, co všechno je za tebou."
    },
    "d1-tag": {
      proc: "Označené místo ukazuje přesně, kde právě sedíš. Kdokoli tak ví, kde tě najde, a může sledovat, jak často tam chodíš.",
      tip: "Místo označ až po odchodu, nebo ho neoznačuj."
    },
    "d1-tagrovnou": {
      proc: "Ben byl označený bez zeptání. Jeho jméno a obličej se objevily na tvém profilu bez jeho souhlasu.",
      tip: "Nejdřív se zeptej: „Můžu tě označit?“ Ben bude rád, že jsi ho respektoval."
    },
    "d1-hromadne": {
      proc: "Hromadné sledování otevřelo tvůj profil cizím účtům. Jsou mezi nimi i falešné a ty sbírají informace o tobě.",
      tip: "Sleduj jen lidi, které opravdu znáš."
    },
    "d1-koupit": {
      proc: "Koupení sledující jsou falešné účty. K nákupu navíc patřil formulář, do kterého šly tvoje údaje.",
      tip: "Sledující nekupuj. Nepomáhá to a ohrožuje tě to."
    },
    "d1-klik": {
      proc: "Odkaz sliboval výhru, ale místo ní se objevil formulář a tvoje údaje skončily u cizích lidí.",
      tip: "Výhra, která přijde sama od neznámého účtu, je skoro vždy podvod. Neklikej a nahlas ho."
    },
    "d1-poslat": {
      proc: "Podezřelý odkaz byl přeposlaný Benovi. Problém se tak týká i jeho a ohrožuje i kamaráda.",
      tip: "Podvodné zprávy nepřeposílej. Upozorni na ně a smaž je."
    }
  };

  // dobré volby: co se hráči povedlo
  const DOBRE = {
    "d1-blok": "Zablokování podezřelého odesílatele",
    "d1-varovat": "Varování ostatních před podvodem",
    "d1-ignor-dm": "Ignorování podezřelého odkazu",
    "d1-zeptat": "Dotaz na Benův souhlas před zveřejněním",
    "d1-oriznout": "Oříznutí obličeje kamaráda",
    "d1-blazeni": "Rozostření pozadí před zveřejněním",
    "d1-beztagu": "Zveřejnění bez označení místa",
    "d1-realni": "Sledování jen lidí, které znáš",
    "d1-smazat": "Smazání příspěvku, který nebyl v pořádku"
  };

  const PRAVIDLA = [
    "Před zveřejněním se podívej na pozadí: co všechno ukazuje?",
    "Polohu a čas přidávej až poté, co z místa odejdeš.",
    "Označ jen toho, kdo s tím souhlasí. Nejdřív se zeptej.",
    "Neklikej na odkazy o výhrách a nikam nepiš osobní údaje.",
    "Smazání nepomůže vždycky. Co jednou odejde, mohl někdo uložit."
  ];

  // „kamarád", „škola", „dům", „mesto-w"… → klíč v TYPY
  function klic(typ) {
    let t = String(typ || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    t = t.split("-")[0];
    const mapa = {
      pokoj: "pokoj", dum: "domov", domov: "domov", skola: "skola", mesto: "mesto",
      poloha: "poloha", ulice: "poloha", rutina: "rutina", kamarad: "kamarad", parta: "parta",
      rodina: "rodina", jmeno: "jmeno", ucet: "ucet", tvar: "tvar", oblicej: "tvar", kontakty: "kontakty"
    };
    return mapa[t] || "rutina";
  }

  function hodnoceni(pocet) {
    if (pocet === 0) return { uroven: "Minimální", text: "Po sedmi dnech je tvoje digitální stopa velmi malá. Z osobního života je veřejně vidět jen málo." };
    if (pocet <= 3) return { uroven: "Malá", text: "Něco z osobního života je veřejně vidět, ale většinu máš pod kontrolou." };
    if (pocet <= 8) return { uroven: "Střední", text: "Z tvých příspěvků jde poskládat docela hodně o tobě, o rodině a o kamarádech. Ještě se to dá zlepšit." };
    return { uroven: "Velká", text: "Na síti po tobě zůstalo hodně osobního. Dá se z toho poznat, kde bydlíš, kdo jsi a jak trávíš dny." };
  }

  function sestav(stav) {
    const fp = stav.footprint || [];
    const volby = stav.volby || [];
    const kategorie = {};
    const polozky = fp.map((f) => {
      const k = klic(f.typ);
      kategorie[k] = (kategorie[k] || 0) + 1;
      const t = TYPY[k];
      const v = f.volbaId && VOLBY[f.volbaId];
      return {
        den: f.den || 0,
        klic: k,
        volba: f.volba || "",
        popis: f.popis || "",
        kategorie: t.nazev,
        proc: (v && v.proc) || t.proc,
        tip: (v && v.tip) || t.tip
      };
    }).sort((a, b) => a.den - b.den);

    const dnyS = {};
    fp.forEach((f) => { dnyS[f.den || 0] = true; });
    const dnyBez = [];
    for (let d = 1; d <= 7; d++) if (!dnyS[d]) dnyBez.push(d);

    return {
      uvod: UVOD,
      hodnoceni: Object.assign({ pocet: fp.length }, hodnoceni(fp.length)),
      kategorie: Object.keys(kategorie).map((k) => ({ nazev: TYPY[k].nazev, pocet: kategorie[k] })),
      polozky,
      dobre: volby.filter((id) => DOBRE[id]).map((id) => DOBRE[id]),
      dnyBezStopy: fp.length ? dnyBez : [],
      pravidla: PRAVIDLA
    };
  }

  window.REPORT = { sestav, TYPY, VOLBY, DOBRE, PRAVIDLA };
})();
