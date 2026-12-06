/* ============================================================
   SPArK — data-zaver.js
   Závěr hry (interní den 10) — jediné místo, kde se hráči odhalí
   digitální stopa. Načítá se po data.js a data-den4..7.js.
   Čte skrytý stav: stav.denniHistorie (sledující po dnech) a
   stav.footprint (položky stopy s dnem a volbou, která je způsobila).
   ============================================================ */
(function () {
  const F = window.ZAVER.finale;
  F.prahFanousci = 90;   // sledující na konci sedmi dnů
  F.prahStopa = 13;      // kumulativní stopa za sedm dní (škála dema)

  function pocetDni(stav) { return (stav.denniHistorie || []).length; }

  // sedm dní v číslech: vývoj sledujících po dnech
  function vyvojPoDnech(stav) {
    const h = (stav.denniHistorie || []).filter((x) => x.denId !== 10);
    if (!h.length) return "Sedm dní. Počet sledujících se měnil jen pomalu.";
    let predtim = 0;
    return h.map((x) => {
      const rozdil = x.sledujici - predtim;
      predtim = x.sledujici;
      return `Den ${x.den}: ${x.sledujici} sledujících (${rozdil >= 0 ? "+" : ""}${rozdil})`;
    }).join("\n");
  }

  // co jsi prozradil: položky stopy po dnech, s volbou, která je způsobila
  function prozrazeno(stav) {
    const fp = stav.footprint || [];
    if (!fp.length) {
      return "Tvůj profil je čistý: žádné osobní detaily, jen pár příspěvků a nic navíc.";
    }
    const poDnech = {};
    fp.forEach((f) => { (poDnech[f.den || 0] = poDnech[f.den || 0] || []).push(f); });
    const radky = Object.keys(poDnech).map(Number).sort((a, b) => a - b).map((den) => {
      const a = poDnech[den];
      const prvni = a[0];
      const navic = a.length > 1 ? ` (a ${a.length - 1} ${a.length - 1 <= 4 ? "další" : "dalších"})` : "";
      const kdyz = prvni.volba ? `„${prvni.volba}“ → ` : "";
      return `Den ${den}: ${kdyz}${prvni.popis}${navic}`;
    });
    return radky.join("\n");
  }

  const neutralni = (id, text, vysledek) => ({
    id, text, sledujici: 0, laiky: 0, stopa: 0, footprint: null,
    vysledek, komentar: [], post: null
  });

  window.DNY[10] = {
    id: 10, den: 8, nazev: "Stopa",
    sceny: [
      {
        id: "zav-1", cas: "21:47", nazev: "Stopa", ukol: "Projdi svůj profil",
        text: "V pokoji je skoro tma. Jen modré světlo displeje. Palcem pomalu posouváš profil nahoru.",
        volby: [
          neutralni("zav-1-scroll", "Jet až úplně nahoru", "Sedm dní. Ben, @mika.v, Talent Week, každý příspěvek. Všechno tam je."),
          neutralni("zav-1-strop", "Podívat se na strop", "Chvíli nic. Pak palec stejně pokračuje.")
        ]
      },
      {
        id: "zav-2", cas: "21:52", nazev: "Zpráva", ukol: "Přečti zprávu",
        text: (stav) => `Na obrazovce vyskočí zpráva: „Tvoje cesta nekončí tady, ${stav.jmeno}. Všechno, co se dostalo do sítě, tam zůstává. Podívej se, co z toho je vidět.“`,
        volby: [
          neutralni("zav-2-citaj", "Číst dál", "Pomalu posouváš sedm dní zpátky."),
          neutralni("zav-2-oci", "Zavřít oči", "Nepomůže to. Displej svítí dál.")
        ]
      },
      {
        id: "zav-3", cas: "21:55", nazev: "Sedm dní", ukol: "Podívej se na čísla",
        text: "Den po dni. Příspěvky, komentáře, lidé, kteří se objevili a zase zmizeli. Dohromady dávají jiný obraz než každá věc zvlášť.",
        volby: [
          neutralni("zav-3-dal", "Co z toho zbylo?", "Čísla jsou jedna věc. Teď to, co za nimi stojí."),
          neutralni("zav-3-pockat", "Ještě chvilku", "Čísla se nemění. Změnit se dá jen to, co přijde.")
        ]
      },
      {
        id: "zav-4", cas: "21:58", nazev: "Co je vidět", ukol: "Projdi, co bylo prozrazeno",
        text: "Za každým příspěvkem stálo rozhodnutí. Některá byla rychlá, jiná promyšlená. Teď je uvidíš vedle sebe.",
        volby: [
          neutralni("zav-4-dal", "Dočíst závěr", "Většina z toho nepřipadala důležitá. Dávalo to smysl, než se čas zastavil."),
          neutralni("zav-4-zpet", "Vrátit se na začátek", "Vrátit se nejde. Jde jen jít dál.")
        ]
      },
      {
        id: "zav-5", cas: "22:03", nazev: "Epilog", ukol: "Odlož telefon",
        text: "Palec se zastaví. Pod ním leží celý týden, poskládaný do jednoho obrazu.",
        volby: [
          neutralni("zav-5-odlozit", "Odložit telefon", "Pomalu ho odložíš na noční stolek. Obraz se ale otevře dál."),
          neutralni("zav-5-zustat", "Ještě chvíli se dívat", "Dívat se můžeš dlouho. Obraz se stejně otevře dál.")
        ]
      }
    ]
  };
})();
