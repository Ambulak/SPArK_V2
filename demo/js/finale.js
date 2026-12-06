/* ============================================================
   SPArK — finale.js
   Závěrečný zážitek hry: jedna obrazovka (#finale), která hráči poprvé
   ukáže, co po sobě za sedm dní zanechal.
     1) časová osa dnů s konkrétními stopami a volbami, které je způsobily
     2) vývoj sledujících (SVG graf) vedle počtu prozrazených věcí
     3) jak se drobnosti z různých dní spojují do většího obrazu
     4) epilog (jeden ze čtyř, routing a prahy jsou v data.js / data-zaver.js)
     5) krátká reflexe a otázky pro společný rozbor
   Čte skrytý stav (stav.footprint, stav.denniHistorie, stav.volby);
   nic z toho se před závěrem nezobrazuje. Bez knihoven a bez sítě.
   window.FINALE.otevri(stav, { instant }) · window.FINALE.zavri()
   ============================================================ */
(function () {
  "use strict";

  // krátké názvy druhů stopy (do vět o spojování)
  const KRATKY = {
    pokoj: "pokoj", domov: "domov", skola: "škola", mesto: "město", poloha: "poloha",
    rutina: "zvyky a rozvrh", kamarad: "kamarád", parta: "spolužáci", rodina: "rodina",
    jmeno: "osobní údaje", ucet: "účet", tvar: "obličej", kontakty: "cizí lidé na profilu"
  };
  // čtyři „kousky skládačky“: které druhy stopy do nich patří
  const SKUPINY = [
    { id: "kdo", nazev: "Kdo jsi", klice: ["jmeno", "tvar", "ucet"] },
    { id: "kde", nazev: "Kde tě najít", klice: ["skola", "mesto", "domov", "pokoj", "poloha"] },
    { id: "kdy", nazev: "Kdy a jak žiješ", klice: ["rutina"] },
    { id: "kolem", nazev: "Kdo je kolem", klice: ["kamarad", "parta", "rodina", "kontakty"] }
  ];

  const OTAZKY = [
    "Která drobnost z tvé časové osy ti připadala nevinná, když šla do sítě, a po spojení s dalšími už tak nevinně nepůsobí?",
    "Co všechno by o tobě zjistil cizí člověk, který by měl čas projít celý profil po dnech? A co člověk, který tě zná?",
    "Kdo další se v příspěvcích objevil (kamarád, rodina, spolužák)? Měl šanci o tom rozhodnout?",
    "Na kterém místě časové osy by pomohla jedna věta „Počkej, než to zveřejním“? Jak by ta věta zněla?",
    "Co uděláš, když už je něco venku? Komu to můžeš říct a jaké kroky jdou udělat (nahlásit, požádat o odstranění, změnit nastavení)?"
  ];
  const PRO_TEBE = [
    "Najdi na časové ose jednu věc, která by dnes šla ven jinak. Stačí v hlavě.",
    "Zkus si představit, že všechny tvoje příspěvky leží na jednom stole. Co by z nich poznal někdo cizí?",
    "Sdílení samo o sobě není problém. Dobré je vědět, co se sdílí, s kým a kdy."
  ];

  let koren = null;
  let casovace = [];
  let kroky = [];
  let krokIdx = 0;
  let uzivatelScroll = false;

  const redukovany = () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  function h(tag, cls, text, deti) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined && text !== null) e.textContent = text;
    (deti || []).forEach((d) => d && e.appendChild(d));
    return e;
  }
  const SVGNS = "http://www.w3.org/2000/svg";
  function s(tag, attr, text) {
    const e = document.createElementNS(SVGNS, tag);
    Object.keys(attr || {}).forEach((k) => e.setAttribute(k, attr[k]));
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function sklon(n, jedna, dve, pet) { return n === 1 ? jedna : n >= 2 && n <= 4 ? dve : pet; }

  function epilogPro(stav) {
    const F = window.ZAVER.finale;
    return F.epilogy.find((ep) => ep.podminka(stav)) || F.epilogy[2];
  }

  // sledující po dnech 1–7 (chybějící den převezme předchozí hodnotu)
  function sledujiciPoDnech(stav) {
    const hist = (stav.denniHistorie || []).filter((x) => x.denId !== 10);
    const out = [];
    let posl = 0;
    for (let d = 1; d <= 7; d++) {
      const x = hist.find((y) => y.den === d);
      if (x) posl = x.sledujici;
      out.push({ den: d, sledujici: x ? x.sledujici : posl, znamo: !!x });
    }
    return out;
  }

  // ---------- jednotlivé části ----------
  function uvod(stav) {
    return h("section", "fin-sekce fin-uvod", null, [
      h("div", "fin-hvezda", "★"),
      h("h2", "", "Sedm dní zpátky"),
      h("p", "fin-jmeno", stav.jmeno),
      h("p", "", "Tady je všechno, co po tobě zůstalo. Nejdřív den po dni, potom celek."),
      h("p", "fin-male", "Digitální stopa je to, co o tobě jde zjistit z příspěvků, fotek, zpráv, polohy a označení. Něco tvoříš sám, něco vzniká bokem, třeba v pozadí fotky.")
    ]);
  }

  function dny(stav, r) {
    const hist = sledujiciPoDnech(stav);
    const sekce = h("section", "fin-sekce fin-osa-sekce", null, [
      h("h3", "", "Časová osa"),
      h("p", "fin-male", "U každého dne vidíš, co ve světě zůstalo a které rozhodnutí k tomu vedlo.")
    ]);
    const osa = h("ol", "fin-osa");
    for (let d = 1; d <= 7; d++) {
      const polozky = r.polozky.filter((p) => p.den === d);
      const li = h("li", "fin-den fin-krok");
      const hl = h("div", "fin-den-hlavicka", null, [
        h("span", "fin-den-cislo", "Den " + d),
        h("span", "fin-den-pocet", polozky.length
          ? `${polozky.length} ${sklon(polozky.length, "stopa", "stopy", "stop")}`
          : "bez stopy")
      ]);
      li.appendChild(hl);
      if (!polozky.length) {
        li.appendChild(h("p", "fin-prazdny", "Tenhle den po sobě nenechal nic osobního."));
      }
      polozky.forEach((p) => {
        const det = h("details", "fin-stopa");
        det.appendChild(h("summary", "", null, [
          h("span", "fin-stopa-volba", p.volba ? "„" + p.volba + "“" : "Příspěvek"),
          h("span", "fin-stopa-typ", p.kategorie)
        ]));
        det.appendChild(h("p", "fin-stopa-popis", null, [h("b", "", "Co z toho zbylo: "), document.createTextNode(p.popis)]));
        det.appendChild(h("p", "", null, [h("b", "", "Proč to záleží: "), document.createTextNode(p.proc)]));
        det.appendChild(h("p", "fin-tip", null, [h("b", "", "Příště: "), document.createTextNode(p.tip)]));
        li.appendChild(det);
      });
      osa.appendChild(li);
    }
    sekce.appendChild(osa);
    return { sekce, hist };
  }

  function graf(stav, r) {
    const hist = sledujiciPoDnech(stav);
    const W = 320, H = 170, L = 30, R = 12, T = 18, B = 34;
    const maxS = Math.max(10, ...hist.map((x) => x.sledujici));
    const maxP = Math.max(3, ...[1, 2, 3, 4, 5, 6, 7].map((d) => r.polozky.filter((p) => p.den === d).length));
    const x = (i) => L + (i * (W - L - R)) / 6;
    const y = (v) => T + (1 - v / maxS) * (H - T - B);
    const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, class: "fin-graf", role: "img", "aria-label":
      "Vývoj sledujících po dnech: " + hist.map((q) => `den ${q.den} ${q.sledujici}`).join(", ") });
    // vodorovné pomocné čáry
    [0, 0.5, 1].forEach((t) => {
      const yy = T + (1 - t) * (H - T - B);
      svg.appendChild(s("line", { x1: L, x2: W - R, y1: yy, y2: yy, class: "fin-g-mrizka" }));
      svg.appendChild(s("text", { x: L - 5, y: yy + 3, class: "fin-g-popis", "text-anchor": "end" }, String(Math.round(maxS * t))));
    });
    // sloupce: počet prozrazených věcí v dni
    hist.forEach((q, i) => {
      const n = r.polozky.filter((p) => p.den === q.den).length;
      const vyska = (n / maxP) * (H - T - B) * 0.55;
      const sirka = 16;
      const rect = s("rect", { x: x(i) - sirka / 2, y: H - B - vyska, width: sirka, height: Math.max(vyska, 0), rx: 3, class: "fin-g-sloupec" });
      rect.appendChild(s("title", {}, `Den ${q.den}: ${n} ${sklon(n, "prozrazená věc", "prozrazené věci", "prozrazených věcí")}`));
      svg.appendChild(rect);
      svg.appendChild(s("text", { x: x(i), y: H - B + 15, class: "fin-g-osa", "text-anchor": "middle" }, String(q.den)));
    });
    svg.appendChild(s("text", { x: (L + W - R) / 2, y: H - 3, class: "fin-g-popis", "text-anchor": "middle" }, "den"));
    // čára sledujících
    const body = hist.map((q, i) => `${x(i).toFixed(1)},${y(q.sledujici).toFixed(1)}`).join(" ");
    svg.appendChild(s("polyline", { points: body, class: "fin-g-cara", pathLength: "1" }));
    hist.forEach((q, i) => {
      const k = s("circle", { cx: x(i), cy: y(q.sledujici), r: 3.6, class: "fin-g-bod", style: `--zpozdeni:${(0.15 * i).toFixed(2)}s` });
      k.appendChild(s("title", {}, `Den ${q.den}: ${q.sledujici} sledujících`));
      svg.appendChild(k);
    });
    // popisek konečné hodnoty
    const posl = hist[6];
    svg.appendChild(s("text", { x: x(6), y: Math.max(11, y(posl.sledujici) - 8), class: "fin-g-hodnota", "text-anchor": "end" }, `${posl.sledujici} sledujících`));

    const sekce = h("section", "fin-sekce fin-krok", null, [
      h("h3", "", "Dosah a stopa po dnech"),
      h("p", "fin-male", "Čára ukazuje, kolik lidí tě sledovalo na konci každého dne. Sloupce ukazují, kolik osobních věcí se ten den dostalo ven."),
      svg,
      h("div", "fin-legenda", null, [
        h("span", "fin-leg fin-leg-cara", "sledující"),
        h("span", "fin-leg fin-leg-sloupec", "prozrazené věci")
      ]),
      h("p", "", "Větší publikum samo o sobě nic neříká. Důležité je, kolik z osobního života je pro to publikum vidět.")
    ]);
    return sekce;
  }

  // jak se drobnosti spojují
  function skladacka(stav, r) {
    const pol = r.polozky;
    const klice = {};
    pol.forEach((p) => { (klice[p.klic] = klice[p.klic] || []).push(p); });
    const maKlic = (arr) => arr.some((k) => klice[k]);
    const sekce = h("section", "fin-sekce fin-krok fin-spoj", null, [h("h3", "", "Jak se drobnosti spojují")]);
    if (!pol.length) {
      sekce.appendChild(h("p", "", "Z tvých příspěvků se nedá poskládat nic osobního. Každý příspěvek zvlášť i všechny dohromady vypadají nevinně. Takhle vypadá profil, který nic neprozrazuje."));
      return sekce;
    }
    const dnyS = {};
    pol.forEach((p) => { dnyS[p.den] = true; });
    const pocetDni = Object.keys(dnyS).length;
    sekce.appendChild(h("p", "", "Jedna drobnost většinou nic neznamená. Jméno, škola, místo nebo fotka každá zvlášť působí nevinně. Zajímavé je, co vznikne, když někdo položí příspěvky vedle sebe. " +
      (pocetDni > 1
        ? `Tvoje stopy se rozprostřely do ${pocetDni} dní, takže žádný jednotlivý den neukázal celek. Ten vzniká až spojením.`
        : "Tvoje stopy jsou z jednoho dne, ale i tak jdou spojit dohromady.")));

    const mrizka = h("div", "fin-skupiny");
    SKUPINY.forEach((g) => {
      const kus = pol.filter((p) => g.klice.indexOf(p.klic) !== -1);
      const box = h("div", "fin-skupina" + (kus.length ? " ma" : ""), null, [h("div", "fin-skupina-nadpis", g.nazev)]);
      if (kus.length) {
        kus.forEach((p) => box.appendChild(h("div", "fin-kousek", null, [
          h("b", "", "Den " + p.den + " · " + (KRATKY[p.klic] || p.kategorie)),
          h("span", "", p.popis)
        ])));
      } else {
        box.appendChild(h("div", "fin-kousek fin-kousek-prazdny", "nic z tohoto"));
      }
      mrizka.appendChild(box);
    });
    sekce.appendChild(mrizka);

    // které kombinace z toho vyplývají
    const kdo = maKlic(SKUPINY[0].klice), kde = maKlic(SKUPINY[1].klice),
      kdy = maKlic(SKUPINY[2].klice), kolem = maKlic(SKUPINY[3].klice);
    const vety = [];
    if (kdo && kde) vety.push("Jméno nebo obličej spojené s místem prozradí, komu patří tohle místo a kde se pohybuješ.");
    if (klice.skola && (klice.mesto || klice.poloha || klice.domov)) vety.push("Škola spojená s městem nebo polohou zúží hledání na pár ulic.");
    if ((klice.domov || klice.pokoj) && (klice.mesto || klice.poloha || klice.ulice)) vety.push("Domov a pokoj spojené s okolím naznačí, kde bydlíš a jak to u vás vypadá.");
    if (kde && kdy) vety.push("Místo spojené se zvyky ukáže, kdy tam bývá nejspíš někdo k nalezení.");
    if (kolem && (kdo || kde)) vety.push("Kamarádi, spolužáci a rodina na fotkách vedou k dalším lidem a k dalším místům, i když o tom sami nevěděli.");
    if (klice.ucet || klice.jmeno) vety.push("Údaje z formuláře nebo zprávy se dají spojit s ostatními příspěvky a pomáhají zakládat falešné účty.");
    if (!vety.length) vety.push("Z toho, co je venku, zatím nejde poskládat konkrétní osobu ani místo. Stačí ale pár dalších příspěvků a obraz se zaostří.");
    sekce.appendChild(h("h4", "", "Co z toho jde poskládat"));
    const ul = h("ul", "fin-vety");
    vety.forEach((v) => ul.appendChild(h("li", "", v)));
    sekce.appendChild(ul);

    sekce.appendChild(h("h4", "", "Co s tím jde dělat"));
    const ul2 = h("ul", "fin-vety fin-delat");
    window.REPORT.PRAVIDLA.forEach((t) => ul2.appendChild(h("li", "", t)));
    ul2.appendChild(h("li", "", "Když už je něco venku: schovej nebo smaž příspěvek, požádej o odstranění, nahlas ho a řekni to dospělému, kterému věříš. Nic z toho nemusí vrátit všechno zpátky, ale každý krok zmenší dosah."));
    sekce.appendChild(ul2);
    if (r.dobre.length) {
      sekce.appendChild(h("h4", "", "Co se povedlo"));
      const ul3 = h("ul", "fin-vety fin-dobre");
      r.dobre.forEach((t) => ul3.appendChild(h("li", "", t)));
      sekce.appendChild(ul3);
    }
    return sekce;
  }

  function epilog(stav) {
    const e = epilogPro(stav);
    return h("section", "fin-sekce fin-krok fin-epilog", null, [
      h("div", "fin-epilog-stitek", "Epilog"),
      h("h3", "", e.nadpis),
      h("p", "fin-epilog-text", e.text),
      h("div", "fin-karta-konec", window.ZAVER.finale.endKarta.logo + " · " + window.ZAVER.finale.endKarta.text)
    ]);
  }

  function reflexe(stav) {
    const sekce = h("section", "fin-sekce fin-krok fin-reflexe", null, [h("h3", "", "Pro tebe")]);
    const ul = h("ul", "fin-vety");
    PRO_TEBE.forEach((t) => ul.appendChild(h("li", "", t)));
    sekce.appendChild(ul);
    sekce.appendChild(h("h3", "", "Otázky pro společný rozbor"));
    sekce.appendChild(h("p", "fin-male", "Pro lektora nebo učitele: vhodné k diskusi ve dvojicích nebo ve skupině. Tady se nehodnotí, jen se hledá, co jde příště udělat jinak."));
    const ol = h("ol", "fin-vety");
    OTAZKY.forEach((t) => ol.appendChild(h("li", "", t)));
    sekce.appendChild(ol);
    return sekce;
  }

  function tlacitka() {
    const tisk = h("button", "tlacitko-seda fin-tl", "🖨️ Vytisknout nebo uložit jako PDF");
    tisk.type = "button";
    tisk.addEventListener("click", () => window.print());
    const znovu = h("button", "tlacitko-seda fin-tl", "Hrát znovu");
    znovu.type = "button";
    let ceka = null;
    znovu.addEventListener("click", () => {
      if (znovu.dataset.ceka === "1") { clearTimeout(ceka); window.HRA.restart(); return; }
      znovu.dataset.ceka = "1";
      znovu.textContent = "Opravdu smazat postup a začít znovu?";
      ceka = setTimeout(() => { znovu.dataset.ceka = "0"; znovu.textContent = "Hrát znovu"; }, 4000);
    });
    return h("div", "fin-tlacitka fin-krok", null, [tisk, znovu]);
  }

  // ---------- přehrávání ----------
  function vsechnyKroky() {
    return Array.prototype.slice.call(koren.querySelectorAll(".fin-krok"));
  }
  function odkryj(el, plynule) {
    el.classList.add("fin-vidi");
    if (plynule && !uzivatelScroll) {
      const sc = koren.querySelector("#finale-scroll");
      sc.scrollTo({ top: sc.scrollHeight, behavior: "smooth" });
    }
  }
  function dokonci() {
    casovace.forEach(clearTimeout);
    casovace = [];
    koren.classList.add("fin-hotovo");
    vsechnyKroky().forEach((e) => e.classList.add("fin-vidi"));
    const sk = koren.querySelector("#finale-preskocit");
    if (sk) sk.classList.add("skryto");
  }
  function dalsiKrok() {
    if (krokIdx >= kroky.length) { dokonci(); return; }
    const e = kroky[krokIdx++];
    odkryj(e, true);
    const prodleva = e.classList.contains("fin-den") ? 650 : 1100;
    casovace.push(setTimeout(dalsiKrok, prodleva));
  }

  function otevri(stav) {
    zavri();
    if (!window.REPORT || !window.ZAVER) return;
    const r = window.REPORT.sestav(stav);
    const stage = document.getElementById("stage") || document.body;
    koren = h("div", "");
    koren.id = "finale";
    koren.setAttribute("role", "dialog");
    koren.setAttribute("aria-modal", "true");
    koren.setAttribute("aria-label", "Závěr: tvoje digitální stopa");
    const scroll = h("div", "");
    scroll.id = "finale-scroll";
    const obal = h("div", "fin-obal");
    scroll.appendChild(obal);
    obal.appendChild(uvod(stav));
    const d = dny(stav, r);
    obal.appendChild(d.sekce);
    obal.appendChild(graf(stav, r));
    obal.appendChild(skladacka(stav, r));
    obal.appendChild(epilog(stav));
    obal.appendChild(reflexe(stav));
    obal.appendChild(tlacitka());
    koren.appendChild(scroll);
    const skip = h("button", "tlacitko-seda", "Přeskočit animaci");
    skip.id = "finale-preskocit";
    skip.type = "button";
    skip.addEventListener("click", dokonci);
    koren.appendChild(skip);
    stage.appendChild(koren);

    uzivatelScroll = false;
    ["wheel", "touchstart", "keydown"].forEach((ev) => scroll.addEventListener(ev, () => { uzivatelScroll = true; }, { passive: true }));
    kroky = vsechnyKroky();
    krokIdx = 0;
    if (redukovany()) { dokonci(); skip.classList.add("skryto"); return; }
    koren.classList.add("fin-animuje");
    casovace.push(setTimeout(dalsiKrok, 1400));
  }

  function zavri() {
    casovace.forEach(clearTimeout);
    casovace = [];
    const e = document.getElementById("finale");
    if (e) e.remove();
    koren = null;
  }

  // při tisku se rozbalí všechna vysvětlení („Proč to záleží“)
  let rozbalene = [];
  window.addEventListener("beforeprint", () => {
    if (!koren) return;
    rozbalene = Array.prototype.filter.call(koren.querySelectorAll("details:not([open])"), (d) => { d.open = true; return true; });
  });
  window.addEventListener("afterprint", () => { rozbalene.forEach((d) => { d.open = false; }); rozbalene = []; });

  window.FINALE = { otevri, zavri, dokonci: () => koren && dokonci() };
})();
